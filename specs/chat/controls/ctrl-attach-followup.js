// CONTROL ctrl-attach-followup — J4 step 5 (run 12111304): Attach Files read aria-disabled=false while Stop was shown,
// during the turn that DELIVERS the queued messages. Is the attach block (ChatBox.tsx:294, NG e2e ELITEA-2867) only on
// the first turn? (a) + during a typed turn, (b) + during the turn started by the queue delivery.
// Repro: ./run.sh ctrl-attach-followup
var L = { plus: () => page.getByTestId('plus-menu-button'), attach: () => page.getByTestId('plus-menu-attachments'),
          rows: () => page.locator('[data-testid="chat-steering-item"], [data-testid="queued-message"]') };
const running = () => stopBtn().isVisible().catch(() => false);
async function attachState() {
  await loc('plus').click(); await loc('attach').waitFor({ timeout: 10000 });
  const d = await loc('attach').getAttribute('aria-disabled'); const r = await running();
  await page.keyboard.press('Escape'); await wait(300);
  return { ariaDisabled: d, stopShown: r };
}
await step(1, 'Typed turn: + while the reply runs', async () => {
  await newChat();
  await send(`Write a 60-line poem about rain, numbered. Then end with: Ref: QA5-CA1-${RUN}`);
  await poll(running, Boolean, 30000, 200);
  const v = await attachState();
  await expect('Attach Files disabled during a typed turn', v.ariaDisabled === 'true' || !v.stopShown, v);
  const box = composer(); await box.fill(`QA5-CA2-${RUN} now write a 150-line poem about snow, numbered, no shortening. Then end with: Ref: QA5-CA2E-${RUN}`); await box.press('Enter');
  await poll(() => loc('rows').count(), n => n > 0, 10000, 200);
});
await step(2, 'Queue-delivered turn: + while its answer runs', async () => {
  await poll(async () => (await loc('rows').count()) === 0 && (await running()), Boolean, 240000, 300);
  await poll(async () => (await lastReply()).text.includes('1.') || (await lastReply()).text.length > 60, Boolean, 60000, 300);
  const samples = [];
  for (let i = 0; i < 3 && (await running()); i++) { samples.push(await attachState()); await wait(1500); }
  await shot('2-plus', null);
  const live = samples.filter(x => x.stopShown);
  await expect('Attach Files disabled during the queue-delivered turn', live.length > 0 && live.every(x => x.ariaDisabled === 'true'), samples);
  if (await running()) await stopBtn().click();
});
