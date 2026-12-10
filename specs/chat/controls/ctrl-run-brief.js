// CONTROL ctrl-run-brief — D2: replays the prompt of J1 try 3 (run 12101307), which made the goal check start an
// automatic continuation turn, and records how that turn is shown. Runs up to 3 chats; stops at the first continuation.
// Repro: ./run.sh ctrl-run-brief
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  auto: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ has: page.getByTestId('chat-message-continued-automatically') }),
};
const tries = [];
for (let k = 1; k <= 3; k++) {
  let found = false;
  await step(k, `Chat ${k}: "Remember my code word" prompt, wait for the run chain to end`, async () => {
    const code = `QA5-LYNX-${RUN}${k}`;
    await openApp('chat', loc('composer'));
    await loc('newChat').click();
    await loc('composer').waitFor({ timeout: 30000 });
    await loc('composer').fill(`Remember my code word: ${code}. Write an eight-line poem about a lighthouse, then end with a line that is exactly: Ref: QA5-RB-${RUN}${k}`);
    await loc('composer').press('Enter');
    await waitReply(/Ref: QA5-RB-/, 120000);
    await wait(25000);                                  // a continuation starts within a minute after the turn is saved
    await waitReply(null, 120000);
    const n = await loc('auto').count();
    const t = n ? (await loc('auto').first().innerText()).replace(/\s+/g, ' ').slice(0, 400) : '';
    tries.push({ chat: chatId(), continuations: n });
    if (n) { await loc('auto').first().scrollIntoViewIfNeeded(); await shot(`${k}-auto-turn`, loc('auto').first()); found = true;
      await expect('the automatic turn does not show raw <run_brief> markup as the person\'s message', !/<\s*\/?\s*run_brief\s*>/.test(t), t, { defect: 'D2' }); }
    else info('no continuation in this chat', { chat: chatId() });
  });
  if (found) break;
}
await note('tries', tries);
