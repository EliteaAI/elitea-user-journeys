// ctrl-playback (J11 step 3 control): a fresh 1-turn chat made in the UI → Playback → is Forward enabled?
// Separates "Playback broken" from "the 2-turn/renamed fixture". Expected (old app): Forward shows the messages.
const MARK = `Ref: QA5-C11P-${RUN}`;
await step(1, 'Fresh 1-turn chat → ⋯ Playback → Forward', async () => {
  await newChat(); await send(`Say hi in three words, then a last line that is exactly: ${MARK}`); await waitReply(/Ref: QA5-C11P/);
  const id = chatId(); fixtures.chat = id; await wait(2500);
  const r = page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first();
  await r.hover(); await r.getByTestId('shell-conversation-more').click(); await wait(800);
  await page.getByRole('menuitem', { name: 'Playback', exact: true }).click();
  const pb = page.getByTestId('chat-playback'); await pb.waitFor({ timeout: 20000 }); await wait(5000);
  const f = pb.getByRole('button', { name: 'Forward' });
  await shot('1');
  await expect('Forward is enabled in playback of a chat with 2 messages', !(await f.isDisabled()), await f.isDisabled());
  if (!(await f.isDisabled())) { await f.click(); await wait(1500); await f.click(); await wait(1500); }
  await shot('1-after');
  await expect('the reply with the marker is shown after Forward', (await pb.innerText()).includes(MARK), (await pb.innerText()).slice(0, 200));
});
