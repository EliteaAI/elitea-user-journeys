// CTRL ctrl-j17-slow-create — root-cause control for D18 (UJ-AGENT-017 step 4): the first message of an agent's test
// chat is dropped without a word when Enter comes while the test conversation is still being created.
// Code (elitea-platform@152a0a25e): a pointer/focus/key on the pane calls ensure() (pages/agents/ui/AgentTestChat.tsx:111-113)
// → isCreating: true (pages/agents/lib/useAgentTestConversation.ts:139) → ChatBox conversation.isLoading → disabledSend
// (widgets/chat-box/ui/ChatBox.helpers.ts:178-182) → sendQuestion returns, no message, no notice
// (features/chat-input/lib/hooks/useUserInputSendQuestion.hooks.ts:27).
// Here the create request (POST /conversations/prompt_lib/<pid>) is held for 4 s, so a normal "click, type, Enter" lands
// in that window every time. Control: the same with the request not held. Repro: ./run.sh ctrl-j17-slow-create
page.on('dialog', d => d.accept().catch(() => {}));
const I = m => `You are a concise assistant. Answer in one short sentence, then end every reply with the line: Ref: ${m}`;
const trigger = () => page.getByTestId('version-selector-trigger');
const chat = () => page.getByTestId('agent-test-chat');
const box = () => chat().getByTestId('chat-message-input').first();
const users = () => chat().getByTestId('user-message').count();
const CREATE = /\/elitea_core\/conversations\/prompt_lib\/\d+(\?|$)/;
let hold = 0;
await page.route(CREATE, async route => {
  if (route.request().method() === 'POST' && hold) await new Promise(r => setTimeout(r, hold));
  await route.continue();
});
let A;
const rows = [];

async function attempt(label, holdMs) {
  await openApp(`agents/all/${A.id}`, trigger());   // a reload: no test conversation in memory
  await wait(2500);
  hold = holdMs;
  const u0 = await users();
  await box().click();
  await box().fill(`${label}: say hi.`);
  await box().press('Enter');
  await wait(600);
  const atOnce = (await users()) > u0, leftAtOnce = (await box().inputValue()).trim();
  await shot(`${label}-after-enter`, chat());
  const later = !!(await poll(async () => (await users()) > u0, Boolean, 8000, 300).catch(() => false));
  const left = (await box().inputValue()).trim();
  const notice = (await chat().locator('[role="alert"], [data-testid="agent-test-chat-error"]').allInnerTexts().catch(() => [])).join(' | ');
  hold = 0;
  let enterAgain = null;
  if (!later && left) {               // what a user does next: press Enter again once the chat is ready
    await wait(3000);
    await box().press('Enter');
    enterAgain = !!(await poll(async () => (await users()) > u0, Boolean, 10000, 300).catch(() => false));
    if (enterAgain) await waitReply(/FIRST-/, 180000).catch(() => {});
  } else if (later) await waitReply(/FIRST-/, 180000).catch(() => {});
  const row = { label, holdMs, sent: later, composerAfter: left, notice: notice || '(none)', enterAgainSends: enterAgain };
  rows.push(row);
  return row;
}

await step(0, 'Seed a fresh agent', async () => {
  A = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-slowcreate'), description: 'QA5 control: Enter while the test conversation is created', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: I(`FIRST-${RUN}`) }] } });
  await expect('agent created', !!A.id, A.id);
});

await step(1, 'Create held 4 s: click → type → Enter (×3)', async () => {
  for (const k of [1, 2, 3]) await attempt(`held-${k}`, 4000);
  const h = rows.filter(r => r.holdMs);
  info('held rows', h);
  await expect(`the first message is sent even while the chat is being created (${h.filter(r => !r.sent).length}/3 dropped)`, h.every(r => r.sent),
    h.map(r => `${r.label}: ${r.sent ? 'sent' : `DROPPED, composer "${r.composerAfter}", notice ${r.notice}`}`).join(' · '), { defect: 'D18' });
  const dropped = h.filter(r => !r.sent);
  if (dropped.length) await expect('a dropped message is announced (or Send looks disabled)', dropped.every(r => r.notice !== '(none)'),
    dropped.map(r => r.notice).join(' · '), { defect: 'D18' });
  if (dropped.length) info('Enter again after the chat is ready', dropped.map(r => `${r.label}: ${r.enterAgainSends ? 'sends' : 'still nothing'}`).join(' · '));
});

await step(2, 'Control: create not held: click → type → Enter (×3)', async () => {
  for (const k of [1, 2, 3]) await attempt(`free-${k}`, 0);
  const f = rows.filter(r => !r.holdMs);
  info('free rows', f);
  await expect(`with a fast create every first message is sent (${f.filter(r => !r.sent).length}/3 dropped)`, f.every(r => r.sent),
    f.map(r => `${r.label}: ${r.sent ? 'sent' : 'DROPPED'}`).join(' · '));
});
