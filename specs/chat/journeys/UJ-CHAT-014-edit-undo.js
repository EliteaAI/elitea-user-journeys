// UJ-CHAT-014 — Change my mind while editing a sent message · journey doc journeys/chat/UJ-CHAT-014-edit-undo.md · run: ./run.sh UJ-CHAT-014
// SPEC j2-edit-undo — Change my mind while editing a sent message (Cancel, empty text, Save and apply, reload)
// Journey:  JOURNEYS.md J2 (UJ-CHAT-014) · feature chat · written 2026-12-15 by factory
// Repro:    ./run.sh 2
// Needs:    a project with a default chat model; nothing else
// Fixtures: none: the conversation is the journey (UI)
// Known:    none
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const A = `Ref: QA5-C14A-${RUN}`, E = `Ref: QA5-C14E-${RUN}`;
const Q1 = `Write a short poem about the sea: two poem lines, then a third line that is exactly: ${A}`;
const QE = `Write a short poem about the stars: two poem lines, then a third line that is exactly: ${E}`;
var L = {
  userItems: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ hasNot: page.getByTestId('chat-message-continued-automatically') }),
  replyItems: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]'
    + '[not(preceding-sibling::*[@data-testid="chat-message-item"][1][.//*[@data-testid="chat-message-continued-automatically"]])]'),
  edit: scope => scope.getByRole('button', { name: 'Edit the message and regenerate answer' }),
  editBox: scope => scope.locator('textarea').first(),
  saveApply: scope => scope.getByRole('button', { name: 'Save and apply' }),
  cancel: scope => scope.getByRole('button', { name: 'Cancel', exact: true }),
};
const counts = async () => ({ user: await loc('userItems').count(), reply: await loc('replyItems').count() });
const userText = async i => (await loc('userItems').nth(i).innerText().catch(() => '')) || '';
const idle = () => poll(() => stopBtn().isVisible().catch(() => false), v => !v, 120000, 1000);
const openEdit = async () => { const u = loc('userItems').nth(0); await u.hover(); await loc('edit', u).first().click(); await loc('editBox', u).waitFor({ timeout: 10000 }); return u; };

await step(0, 'Setup: none (the chat is the journey)', async () => { await note('markers', { A, E }); });

await step(1, 'New chat; turn 1 with its marker', async () => {
  await newChat(); await send(Q1);
  const r = await waitReply(/QA5-C14A-/, 120000); await idle();
  await expect('the reply ends with its marker', r.text.includes(A), r.text.slice(-200));
});

await step(2, 'Edit → other text → Cancel: the original is back, no new reply', async () => {
  const u = await openEdit();
  await loc('editBox', u).fill('this text should be discarded');
  await loc('cancel', u).first().click(); await wait(1500);
  const c = await counts(); const t = await userText(0); const all = await page.getByTestId('chat-message-list').first().innerText();
  await shot('2-cancelled', loc('userItems').nth(0));
  await expect('the original question is shown again', t.includes(A) && !t.includes('discarded'), t.slice(-150));
  await expect('still 1 turn and no new reply', c.user === 1 && c.reply === 1, JSON.stringify(c));
  await expect('the discarded text appears nowhere', !all.includes('this text should be discarded'), '');
});

await step(3, 'Edit → clear the text: Save and apply is disabled', async () => {
  const u = await openEdit();
  await loc('editBox', u).fill('');
  await wait(400);
  const disabled = await loc('saveApply', u).first().isDisabled().catch(() => false);
  await shot('3-empty', u);
  await expect('Save and apply is disabled for empty text', disabled, String(disabled));
});

await step(4, 'Edit → new text → Save and apply: the question and its reply are replaced', async () => {
  const u = loc('userItems').nth(0);
  await loc('editBox', u).fill(QE);
  await loc('saveApply', u).first().click();
  const r = await waitReply(/QA5-C14E-/, 120000); await idle();
  await shot('4-edited', await lastMessage());
  const c = await counts(); const all = await page.getByTestId('chat-message-list').first().innerText();
  await expect('the new reply carries the edited marker', r.text.includes(E), r.text.slice(-200));
  await expect('my message shows the edited text', (await userText(0)).includes('stars'), await userText(0));
  await expect('still 1 turn', c.user === 1 && c.reply === 1, JSON.stringify(c));
  await expect('the first poem question and reply are gone', !all.includes(A), all.includes(A) ? 'C14A still shown' : 'gone');
});

await step(5, 'Reload: the edited question and its reply are still there', async () => {
  await page.reload({ timeout: 60000 });
  await poll(() => loc('replyItems').count(), n => n >= 1, 30000); await wait(1500);
  const c = await counts(); const all = await page.getByTestId('chat-message-list').first().innerText();
  await expect('after reload: 1 turn', c.user === 1 && c.reply === 1, JSON.stringify(c));
  await expect('after reload the edited marker is shown and the original one is not', all.includes(E) && !all.includes(A), all.slice(-200));
});
