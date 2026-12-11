// CONTROL ctrl-esc-stop — J4 step 9: does Esc Esc stop a running reply (docs menus/chat.mdx:170 "press Esc twice
// quickly anywhere on the page"; code shared/lib/useDoubleEscape.ts, 500 ms window, window keydown listener)?
// Three fresh chats with the same long prompt: (a) Esc Esc with focus in the message box, (b) Esc Esc after a click
// on empty page space, (c) the Stop button (baseline: the turn can be stopped at all).
// Repro: ./run.sh ctrl-esc-stop
const P = tag => `Write a detailed 250-line poem about glaciers, one short numbered line each, do not skip or shorten any line. Then end with a line that is exactly: Ref: QA5-${tag}-${RUN}`;
var L = { list: () => page.getByTestId('chat-message-list').first() };
const running = () => stopBtn().isVisible().catch(() => false);
async function start(tag) {
  await newChat(); await send(P(tag));
  await poll(running, Boolean, 30000, 200);
  await poll(async () => (await lastReply()).text.length > 40, Boolean, 60000, 300);
}
async function verdict(tag) {
  const stopped = await poll(async () => !(await running()), Boolean, 15000, 300);
  const a = (await lastReply()).text; await wait(3000); const b = (await lastReply()).text;
  return { stopped, grewAfter: b !== a, tail: b.slice(-60) };
}

await step(1, 'Esc Esc with focus in the message box', async () => {
  await start('CE1');
  await composer().click();
  info('popup open before the keys', await page.locator('[role="menu"], [role="listbox"], [role="dialog"][aria-modal="true"]').count());
  await page.keyboard.press('Escape'); await wait(120); await page.keyboard.press('Escape');
  const v = await verdict('CE1');
  await shot('1-after', null);
  await expect('Esc Esc in the message box stops the reply', v.stopped && !v.grewAfter, v);
  if (await running()) { await stopBtn().click(); await poll(async () => !(await running()), Boolean, 20000); }
});

await step(2, 'Esc Esc after a click on empty page space', async () => {
  await start('CE2');
  await page.mouse.click(860, 400);   // empty strip right of the transcript, away from controls
  await page.keyboard.press('Escape'); await wait(120); await page.keyboard.press('Escape');
  const v = await verdict('CE2');
  await shot('2-after', null);
  await expect('Esc Esc on the page stops the reply', v.stopped && !v.grewAfter, v);
  if (await running()) { await stopBtn().click(); await poll(async () => !(await running()), Boolean, 20000); }
});

await step(3, 'Baseline: the Stop button', async () => {
  await start('CE3');
  await stopBtn().click();
  const v = await verdict('CE3');
  await expect('Stop button stops the reply', v.stopped && !v.grewAfter, v);
});
