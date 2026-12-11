// UJ-CHAT-003 — Fix a reply I don't like · journey doc journeys/chat/UJ-CHAT-003-fix-a-reply.md · run: ./run.sh UJ-CHAT-003
// SPEC j3-fix-a-reply — Fix a reply I don't like: edit my last message, regenerate, copy, delete the last reply;
//                       NG only: fork from an older reply into a new chat and continue there
// Journey:  JOURNEYS.md J3 (UJ-CHAT-003) · feature chat · written 2026-12-11 by marara-h
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
// Needs:    a project with a default chat model; nothing else
// Fixtures: none over the API: the conversation is the journey (UI). Markers carry this run's stamp.
// Known:    none
// Evidence: evidence/j3-<VERDICT>.webm (whole journey) · evidence/j3-<step>.png (one per step) · evidence/j3.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const A = `Ref: QA5-C3A-${RUN}`, B = `Ref: QA5-C3B-${RUN}`, E = `Ref: QA5-C3E-${RUN}`;
// Two poem lines plus a Ref line: say so, or the goal check reads "two lines" literally and adds an automatic turn.
const Q1 = `Write a short poem about the sea: two poem lines, then a third line that is exactly: ${A}`;
// Turn 2 is long on purpose: step 2 must catch it while it streams.
const Q2 = `Now write a sixteen-line poem about the moon, one short line each. Then end with a line that is exactly: ${B}`;
const QE = `Now write a short poem about the stars: two poem lines, then a third line that is exactly: ${E}`;
const QF = 'What was the exact last line (the Ref line) of your first poem in this chat? Answer with only that line.';
let srcId = null, forkId = null, srcName = '';

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  items: () => page.getByTestId('chat-message-item'),
  // My typed turns only: an automatic goal-check turn ("Continued automatically") and its reply are the platform's.
  userItems: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ hasNot: page.getByTestId('chat-message-continued-automatically') }),
  replyItems: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]'
    + '[not(preceding-sibling::*[@data-testid="chat-message-item"][1][.//*[@data-testid="chat-message-continued-automatically"]])]'),
  autoTurns: () => page.getByTestId('chat-message-continued-automatically'),
  edit: scope => scope.getByRole('button', { name: 'Edit the message and regenerate answer' }),
  regen: scope => scope.getByRole('button', { name: 'Regenerate' }),
  copy: scope => scope.getByRole('button', { name: 'Copy to clipboard' }),
  more: scope => scope.getByTestId('answer-more-actions'),
  menuFork: () => page.getByRole('menu').getByTestId('message-fork'),
  menuDelete: () => page.getByRole('menu').getByTestId('answer-delete'),
  userDelete: scope => scope.getByRole('button', { name: 'Delete', exact: true }),
  editBox: scope => scope.locator('textarea').first(),
  saveApply: scope => scope.getByRole('button', { name: 'Save and apply' }),
  delDialog: () => page.getByTestId('chat-delete-confirm-dialog'),
  forkedFrom: () => page.getByTestId('chat-forked-from'),
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
};
const rowName = async id => ((await loc('row', id).innerText().catch(() => '')) || '').split('\n')[0].trim();
const counts = async () => ({ user: await loc('userItems').count(), reply: await loc('replyItems').count() });
const replyText = async i => (await loc('replyItems').nth(i).getByTestId('answer-text-item').last().innerText().catch(() => '')) || '';
const userText = async i => (await loc('userItems').nth(i).getByTestId('chat-message-body').innerText().catch(() => '')) || '';
// Hover a row and say which of the given actions it shows.
async function actionsOf(item) {
  await item.hover(); await wait(300);
  const has = async l => (await l.count()) > 0 && await l.first().isVisible().catch(() => false);
  return { edit: await has(loc('edit', item)), regen: await has(loc('regen', item)), more: await has(loc('more', item)) };
}
async function menuHas(item, key) {
  await item.hover(); await loc('more', item).first().click(); await wait(400);
  const ok = (await loc(key).count()) > 0;
  await page.keyboard.press('Escape'); await wait(300);
  return ok;
}

await step(0, 'Setup: none (the chat is the journey, created in the UI)', async () => {
  await note('markers', { A, B, E });
});

await step(1, 'New chat; turn 1 (sea) then turn 2 (moon), both with markers', async () => {
  await newChat();
  await send(Q1);
  const r1 = await waitReply(/QA5-C3A-/, 120000);
  await expect('turn 1 reply ends with its marker', r1.text.includes(A), r1.text.slice(-200));
  srcId = await poll(() => chatId(), Boolean, 20000);
  // Let an automatic continuation finish, so turn 2 is a normal message (not "Sent while running").
  await wait(4000); await poll(() => stopBtn().isVisible().catch(() => false), r => !r, 120000, 1000);
  info('automatic continuation turns after turn 1', await loc('autoTurns').count());
  await send(Q2);
});

await step(2, 'While turn 2 streams: no Edit and no Regenerate', async () => {
  const running = await poll(() => stopBtn().isVisible().catch(() => false), Boolean, 10000, 200);
  if (running) await loc('userItems').nth(1).hover().catch(() => {});
  info('turn 2 still streaming when sampled', running);
  if (running) {
    const anyEdit = await loc('edit', page).count(), anyRegen = await loc('regen', page).count();
    await expect('no Edit button on any message while a reply streams', anyEdit === 0, `edit buttons: ${anyEdit}`);
    await expect('no Regenerate button while a reply streams', anyRegen === 0, `regenerate buttons: ${anyRegen}`);
  }
  const r2 = await waitReply(/QA5-C3B-/, 120000);
  await expect('turn 2 reply ends with its marker', r2.text.includes(B), r2.text.slice(-200));
});

await step(3, 'Settled: Edit only on my last message; Regenerate and Delete only on the last reply', async () => {
  const u0 = await actionsOf(loc('userItems').nth(0)), u1 = await actionsOf(loc('userItems').nth(1));
  const r0 = await actionsOf(loc('replyItems').nth(0)), r1 = await actionsOf(loc('replyItems').nth(1));
  await expect('my older message has no Edit', !u0.edit, JSON.stringify(u0));
  await expect('my last message has Edit', u1.edit, JSON.stringify(u1));
  await expect('the older reply has no Regenerate', !r0.regen, JSON.stringify(r0));
  await expect('the last reply has Regenerate', r1.regen, JSON.stringify(r1));
  await expect('the older reply has no Delete under ⋯', !(await menuHas(loc('replyItems').nth(0), 'menuDelete')), '');
  await expect('the last reply has Delete under ⋯', await menuHas(loc('replyItems').nth(1), 'menuDelete'), '');
  // NG docs menus/chat.mdx:158 list Delete on your own messages too; the code wires no user-message delete in chat.
  info('Delete on my own message (docs: Copy, Edit, Fork and Delete)', await loc('userDelete', loc('userItems').nth(1)).count());
  await shot('3-last-turn', loc('replyItems').nth(1));
});

await step(4, 'Edit my last message → Save and apply: new answer, old turn replaced', async () => {
  const u = loc('userItems').nth(1);
  await u.hover(); await loc('edit', u).first().click();
  const box = loc('editBox', u); await box.waitFor({ timeout: 10000 });
  await box.fill(QE);
  await loc('saveApply', u).first().click();
  const r = await waitReply(/QA5-C3E-/, 120000);
  await shot('4-reply', await lastMessage());
  await expect('the new reply answers the edited message (marker C3E)', r.text.includes(E), r.text.slice(-200));
  await expect('my last message now shows the edited text', (await userText(1)).includes('stars'), await userText(1));
  const c = await counts();
  await expect('still 2 turns: the edit replaced the turn', c.user === 2 && c.reply === 2, JSON.stringify(c));
  const all = await page.getByTestId('chat-message-list').first().innerText();
  await expect('the moon question and its reply are gone', !all.includes(B), all.includes(B) ? 'C3B still shown' : 'gone');
});

let beforeRegen = '';
await step(5, 'Regenerate the last reply: a new reply to the same question, no extra turn', async () => {
  beforeRegen = await replyText(1);
  const r = loc('replyItems').nth(1);
  await r.hover(); await loc('regen', r).first().click();
  await poll(() => stopBtn().isVisible().catch(() => false), Boolean, 15000, 300);
  const nr = await waitReply(/QA5-C3E-/, 120000);
  await shot('5-reply', await lastMessage());
  const c = await counts();
  await expect('still 2 turns after regenerate', c.user === 2 && c.reply === 2, JSON.stringify(c));
  await expect('the regenerated reply still answers the same question (marker C3E)', nr.text.includes(E), nr.text.slice(-200));
  info('reply text changed', { changed: nr.text.trim() !== beforeRegen.trim(), before: beforeRegen.slice(0, 120), after: nr.text.slice(0, 120) });
});

await step(6, 'Copy the last reply: clipboard holds its text', async () => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  const r = loc('replyItems').nth(1);
  await r.hover(); await loc('copy', r).first().click(); await wait(800);
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(e => 'ERR ' + e);
  await expect('the clipboard holds the reply with its marker', String(clip).includes(E), String(clip).slice(-200));
});

await step(7, 'NG only: ⋯ › Fork from here on the first reply opens a new chat with "Forked from"', async () => {
  srcName = await rowName(srcId);
  const r = loc('replyItems').nth(0);
  await r.hover(); await loc('more', r).first().click();
  await loc('menuFork').first().click();
  forkId = await poll(() => chatId(), id => !!id && id !== srcId, 30000);
  await expect('a new chat opens (different URL)', !!forkId && forkId !== srcId, page.url());
  await loc('forkedFrom').waitFor({ timeout: 20000 }).catch(() => {});
  const ff = (await loc('forkedFrom').innerText().catch(() => '')).trim();
  await expect('the fork shows "Forked from <source>"', /^Forked from\s+\S/.test(ff), ff);
  await poll(() => loc('replyItems').count(), n => n >= 1, 20000);
  const c = await counts(); const t = await replyText(0);
  await expect('the fork holds only turn 1 (up to the forked reply)', c.user === 1 && c.reply === 1 && t.includes(A), `${JSON.stringify(c)} · ${t.slice(-80)}`);
});

await step(8, 'NG only: the Chats list has the fork row "<source> (fork)"', async () => {
  const row = loc('row', forkId);
  await row.waitFor({ timeout: 20000 }).catch(() => {});
  const name = await poll(() => rowName(forkId), Boolean, 20000);
  await shot('8-row', row);
  await expect('the fork row is named "<source name> (fork)"', !!name && name.endsWith('(fork)') && (!srcName || name.startsWith(srcName.slice(0, 15))), `source "${srcName}" · fork "${name}"`);
});

await step(9, 'NG only: continue in the fork, the reply uses the copied history', async () => {
  await send(QF);
  const r = await waitReply(null, 120000);
  await shot('9-reply', await lastMessage());
  await expect('the fork answers from the copied turn 1 (marker C3A)', r.text.includes(`QA5-C3A-${RUN}`), r.text.slice(-200));
});

await step(10, 'NG only: "Forked from" opens the source, unchanged', async () => {
  await loc('forkedFrom').getByRole('button').first().click();
  await poll(() => chatId(), id => id === srcId, 20000);
  await poll(() => loc('replyItems').count(), n => n >= 2, 30000);
  // Run 12111301: the fork's reply showed up in the source a few seconds AFTER landing (client only: the server and a
  // reload show 2 turns). Settle, then check what the user sees.
  await wait(8000);
  const c = await counts();
  const all = await page.getByTestId('chat-message-list').first().innerText();
  await expect('the source opens', chatId() === srcId, page.url());
  await expect('the source still has its 2 turns', c.user === 2 && c.reply === 2, JSON.stringify(c), { defect: 'D13' });
  await expect('the fork\'s follow-up is not in the source', !all.includes('exact last line'), '');
  await expect('no reply from the fork shows up in the source', c.reply === c.user, JSON.stringify(c), { defect: 'D13' });
  // The data is right on the server; reload so step 11 acts on the real last reply even when D13 (#3556) reproduces.
  await page.reload({ timeout: 60000 });
  await poll(() => loc('replyItems').count(), n => n >= 2, 30000); await wait(1500);
  const c2 = await counts();
  await expect('after reload the source has its 2 turns', c2.user === 2 && c2.reply === 2, JSON.stringify(c2));
});

await step(11, 'Delete the last reply → confirm: the reply and its question are gone', async () => {
  const r = loc('replyItems').nth(1);
  await r.hover(); await loc('more', r).first().click();
  await loc('menuDelete').first().click();
  await loc('delDialog').waitFor({ timeout: 10000 });
  const dt = (await loc('delDialog').innerText()).replace(/\s+/g, ' ');
  await shot('11-dialog', loc('delDialog'));
  await expect('the confirmation is titled "Delete message"', /Delete message/.test(dt), dt.slice(0, 200));
  await loc('delDialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await poll(() => loc('replyItems').count(), n => n === 1, 20000);
  const c = await counts(); const all = await page.getByTestId('chat-message-list').first().innerText();
  await expect('the deleted reply is gone', !all.includes(E), all.includes(E) ? 'C3E still shown' : 'gone');
  // ELITEA-0418 (old app, observed in chat 1141): deleting a reply also deletes the question it answers.
  await expect('its question is gone too (ELITEA-0418, as in the old app)', c.user === 1 && !all.includes('about the stars'), JSON.stringify(c));
});

await step(12, 'Reload the source: still 1 turn', async () => {
  await page.reload({ timeout: 60000 });
  await poll(() => loc('replyItems').count(), n => n >= 1, 30000);
  await wait(1500);
  const c = await counts(); const t = await replyText(0);
  await expect('after reload: 1 turn, the first reply with its marker', c.user === 1 && c.reply === 1 && t.includes(A), `${JSON.stringify(c)} · ${t.slice(-80)}`);
});
