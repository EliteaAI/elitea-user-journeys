// CONTROL ctrl-autoname — J1 step 4: does the web app retitle a chat after its first answer (client contract 1.24,
// useAutoConversationName → POST /conversation_name/…)? One message, no follow-up, then watch the row name for 60 s
// and record the calls the page makes to the naming route (network = root-cause data, the verdict is the row name).
// Repro: ./run.sh ctrl-autoname
const RUNMARK = `Ref: QA5-AN-${RUN}`;
const Q = `Write a two-line poem about autumn rain. Then end with a line that is exactly: ${RUNMARK}`;
const calls = [];
page.on('response', r => { if (r.url().includes('/conversation_name/')) calls.push({ at: stamp(), status: r.status(), method: r.request().method() }); });
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
};
let id = null;
await step(1, 'One message in a new chat', async () => {
  await openApp('chat', loc('composer'));
  await loc('newChat').click();
  await loc('composer').waitFor({ timeout: 30000 });
  await loc('composer').fill(Q); await loc('composer').press('Enter');
  const r = await waitReply(/Ref: QA5-AN-/, 120000);
  id = await poll(() => chatId(), Boolean, 20000);
  await expect('reply with marker', r.text.includes(RUNMARK), r.text.slice(-120));
});
await step(2, 'Watch the row name for 60 s (no follow-up)', async () => {
  const first = ((await loc('row', id).innerText().catch(() => '')) || '').split('\n')[0].trim();
  const last = await poll(async () => ((await loc('row', id).innerText().catch(() => '')) || '').split('\n')[0].trim(), n => n && n !== first, 60000, 2000);
  await shot('2-row', loc('row', id));
  info('naming calls made by the page', calls);
  await expect('the row is retitled from the first exchange (not the cut of the first message)', last !== Q.slice(0, 50),
    `first "${first}" · after 60 s "${last}" · calls ${JSON.stringify(calls)}`);
});
