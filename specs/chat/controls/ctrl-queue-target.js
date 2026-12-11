// CONTROL ctrl-queue-target — J4, found by ctrl-attach-followup 12111310 and diag-queue-newchat 12111313:
// (A) a message queued while a SHORT first turn runs: does it reach the same chat, or a new conversation?
// (B) the turn that DELIVERS a queued message (J4 run 12111304 step 5: Attach Files aria-disabled=false with Stop shown):
//     is Attach Files disabled during it, as during a typed turn (ChatBox.tsx:294, NG e2e ELITEA-2867)?
// Repro: ./run.sh ctrl-queue-target
var L = {
  rows: () => page.locator('[data-testid="chat-steering-item"], [data-testid="queued-message"]'),
  list: () => page.getByTestId('chat-message-list').first(),
  rail: () => page.getByTestId('shell-chats'),
  plus: () => page.getByTestId('plus-menu-button'), attach: () => page.getByTestId('plus-menu-attachments'),
};
const running = () => stopBtn().isVisible().catch(() => false);
const idle = () => poll(async () => !(await running()) && (await loc('rows').count()) === 0, Boolean, 240000, 1000);

for (const trial of [1, 2]) await step(`A${trial}`, `Short first turn, queue one message: it stays in this chat (try ${trial})`, async () => {
  const QA = `QA5-QT${trial}-${RUN} name one cloud`;
  await newChat();
  await send(`Write a 40-line poem about rain, numbered. Then end with: Ref: QA5-QTA${trial}-${RUN}`);
  await poll(running, Boolean, 30000, 200);
  const id0 = chatId();
  const box = composer(); await box.fill(QA); await box.press('Enter');
  await poll(() => loc('rows').count(), n => n > 0, 5000, 200);
  await idle(); await wait(6000);
  const here = chatId(), text = await loc('list').innerText().catch(() => '');
  const railRow = (await loc('rail').innerText().catch(() => '')).split('\n').find(x => x.includes(`QT${trial}-${RUN}`)) || null;
  await shot(`A${trial}-after`, null);
  await expect('the page stays on the chat the message was queued in', here === id0, { id0, here, url: page.url().replace(BASE, '') });
  await expect('the queued message is delivered into that chat', text.includes(`QT${trial}-${RUN}`), text.slice(-200));
  await expect('no new chat is created for the queued message', !railRow, railRow);
});

await step('B', 'Long turn, queue a long follow-up: Attach Files disabled during the delivered turn', async () => {
  await newChat();
  await send(`Write a 150-line poem about wind, numbered, no shortening. Then end with: Ref: QA5-QTB-${RUN}`);
  await poll(running, Boolean, 30000, 200);
  const box = composer(); await box.fill(`QA5-QTBQ-${RUN} now write a 150-line poem about snow, numbered, no shortening. Then end with: Ref: QA5-QTBE-${RUN}`); await box.press('Enter');
  await poll(() => loc('rows').count(), n => n > 0, 5000, 200);
  await poll(async () => (await loc('list').innerText().catch(() => '')).includes(`QA5-QTB-${RUN}\n`) || (await loc('rows').count()) === 0, Boolean, 240000, 500);
  await poll(async () => (await running()) && (await loc('rows').count()) === 0, Boolean, 60000, 300);
  const samples = [];
  for (let i = 0; i < 3 && (await running()); i++) {
    await loc('plus').click(); await loc('attach').waitFor({ timeout: 10000 });
    samples.push({ ariaDisabled: await loc('attach').getAttribute('aria-disabled'), stop: await running(), chat: chatId() });
    if (i === 0) await shot('B-plus', null);
    await page.keyboard.press('Escape'); await wait(1500);
  }
  const live = samples.filter(x => x.stop);
  await expect('Attach Files is disabled while the delivered turn runs', live.length > 0 && live.every(x => x.ariaDisabled === 'true'), samples);
  if (await running()) await stopBtn().click();
});
