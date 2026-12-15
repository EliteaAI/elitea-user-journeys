// UJ-CHAT-015 — Recover from a reply I stopped or don't want · journey doc journeys/chat/UJ-CHAT-015-stop-regenerate-delete.md · run: ./run.sh UJ-CHAT-015
// SPEC j3-stop-regenerate-delete — Recover from a reply I stopped or don't want
// Journey:  JOURNEYS.md J3 (UJ-CHAT-015) · feature chat · written 2026-12-15 by factory
// Repro:    ./run.sh 3
// Needs:    a project with a default chat model; nothing else
// Fixtures: none: the conversation is the journey (UI)
// Known:    none
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const C = `Ref: QA5-C15A-${RUN}`;
const Q = `Write a very long story, at least 700 words, about a lighthouse keeper. Then end with a line that is exactly: ${C}`;
var L = {
  userItems: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ hasNot: page.getByTestId('chat-message-continued-automatically') }),
  replyItems: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]'
    + '[not(preceding-sibling::*[@data-testid="chat-message-item"][1][.//*[@data-testid="chat-message-continued-automatically"]])]'),
  regen: scope => scope.getByRole('button', { name: 'Regenerate' }),
  more: scope => scope.getByTestId('answer-more-actions'),
  menuDelete: () => page.getByRole('menu').getByTestId('answer-delete'),
  delDialog: () => page.getByTestId('chat-delete-confirm-dialog'),
};
const counts = async () => ({ user: await loc('userItems').count(), reply: await loc('replyItems').count() });
const replyText = async i => (await loc('replyItems').nth(i).innerText().catch(() => '')) || '';
const idle = () => poll(() => stopBtn().isVisible().catch(() => false), v => !v, 180000, 1000);
const chatText = () => page.getByTestId('chat-message-list').first().innerText().catch(() => '');
const openDelete = async () => { const r = loc('replyItems').nth(0); await r.hover(); await loc('more', r).first().click(); await loc('menuDelete').first().click(); await loc('delDialog').waitFor({ timeout: 10000 }); };
let partial = '';

await step(0, 'Setup: none (the chat is the journey)', async () => { await note('markers', { C }); });

await step(1, 'New chat; long story; Stop while it streams: partial text stays', async () => {
  await newChat(); await send(Q);
  const running = await poll(() => stopBtn().isVisible().catch(() => false), Boolean, 20000, 200);
  await expect('the reply is streaming', running, String(running));
  await poll(async () => (await replyText(0)).length, n => n > 200, 60000, 500);
  await stopBtn().click(); await idle(); await wait(1000);
  partial = await replyText(0);
  await shot('1-stopped', loc('replyItems').nth(0));
  await expect('the stopped reply keeps its partial text', partial.length > 200, `length ${partial.length}`);
  await expect('the stopped reply did not reach the marker', !partial.includes(C), partial.slice(-120));
  await expect('the composer is usable again (send button, no stop)', !(await stopBtn().isVisible().catch(() => false)), '');
});

await step(2, 'Regenerate the stopped reply: a full reply, same question', async () => {
  const r = loc('replyItems').nth(0); await r.hover();
  await expect('the stopped reply offers Regenerate', (await loc('regen', r).count()) > 0, String(await loc('regen', r).count()));
  await loc('regen', r).first().click();
  const nr = await waitReply(/QA5-C15A-/, 240000); await idle();
  await shot('2-regenerated', await lastMessage());
  const c = await counts();
  await expect('the regenerated reply reaches the marker', nr.text.includes(C), nr.text.slice(-200));
  await expect('still 1 turn: the question is unchanged', c.user === 1 && c.reply === 1, JSON.stringify(c));
});

await step(3, 'Delete → dialog → Cancel: everything stays', async () => {
  await openDelete();
  const dt = (await loc('delDialog').innerText()).replace(/\s+/g, ' ');
  await shot('3-dialog', loc('delDialog'));
  await expect('the confirmation dialog asks about deleting the message', /Delete/i.test(dt), dt.slice(0, 200));
  await loc('delDialog').getByRole('button', { name: 'Cancel', exact: true }).click(); await wait(1000);
  const c = await counts(); const all = await chatText();
  await expect('the dialog is closed', (await loc('delDialog').count()) === 0, '');
  await expect('the question and the reply are still there', c.user === 1 && c.reply === 1 && all.includes(C), JSON.stringify(c));
});

await step(4, 'Delete → confirm: the reply and its question are gone', async () => {
  await openDelete();
  await loc('delDialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await poll(() => loc('replyItems').count(), n => n === 0, 20000);
  const c = await counts(); const all = await chatText();
  await shot('4-deleted');
  await expect('the reply is gone', c.reply === 0 && !all.includes(C), JSON.stringify(c));
  await expect('its question is gone too', c.user === 0 && !all.includes('lighthouse'), JSON.stringify(c));
});

await step(5, 'Reload: the chat agrees', async () => {
  await page.reload({ timeout: 60000 }); await wait(4000);
  const c = await counts(); const all = await chatText();
  await shot('5-reloaded');
  await expect('after reload no turn and no marker are shown', c.user === 0 && c.reply === 0 && !all.includes(C), JSON.stringify(c));
});
