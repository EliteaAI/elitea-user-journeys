// UJ-CHAT-011 — Take a chat elsewhere · journey doc journeys/chat/UJ-CHAT-011-take-a-chat-elsewhere.md · run: ./run.sh UJ-CHAT-011
// SPEC j11-take-a-chat-elsewhere — reuse, save or show a chat: duplicate, export, replay, share by link, archive
// Journey:  JOURNEYS.md J11 (UJ-CHAT-011) · feature chat · written 2026-12-14 by marara-h
// Repro:    ./run.sh 11            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
// Needs:    a default chat model in the project
// Fixtures: step 0 makes the chat in the UI (2 turns, renamed QA5-C11-<run>); the duplicate is deleted at the end
// Known:    D26 (#3741) at step 3 — Playback Forward stays disabled (ChatPlayback.tsx:80 passes details without chat_history/messages_count)
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json · evidence/j11-export.md/.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row) or a file the UI downloaded, never an api() response.

const NM = `QA5-C11-${RUN}`;
const MARK = `Ref: ${NM}`;
const P1 = `Reply with one short sentence about rivers, then a last line that is exactly: ${MARK}`;
const P2 = `Now one short sentence about mountains, then the same last line: ${MARK}`;
let id, dupId, shareUrl;
var L = {
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
  rowByName: name => page.locator('[data-testid="shell-chats"] [data-conversation-id]').filter({ hasText: name }),
  rowMore: id => L.row(id).getByTestId('shell-conversation-more'),
  menuItem: name => page.getByRole('menuitem', { name, exact: true }),
  renameInput: () => page.getByTestId('shell-conversation-rename'),
  playback: () => page.getByTestId('chat-playback'),
  forward: () => page.getByTestId('chat-playback').getByRole('button', { name: 'Forward' }),
  shareDialog: () => page.getByTestId('share-link-dialog'),
  expiry: () => page.getByTestId('share-link-expiry').getByRole('combobox'),
  create: () => page.getByTestId('share-link-create'),
  createdUrl: () => page.getByTestId('share-link-created-url'),
  revoke: () => page.getByTestId('share-link-revoke'),
  linkRow: () => page.getByTestId('share-link-row'),
  archived: () => page.getByTestId('shell-chats-archived').getByRole('button'),
  archivedRow: name => page.getByTestId('archived-conversation').filter({ hasText: name }),
  dialog: () => page.getByRole('dialog').last(),
  rtc: () => page.getByTestId('chat-run-to-completion-toggle').first(),   // ∞ To completion chip (on by default in a new chat)
};
const rtcOn = async () => (await loc('rtc').getAttribute('aria-pressed').catch(() => null)) === 'true';
const markers = t => t.split(MARK).length - 1;
const openMenu = async cid => { const r = L.row(cid); await r.scrollIntoViewIfNeeded(); await r.hover(); await loc('rowMore', cid).click(); await wait(800); };
const transcript = async () => { await poll(() => messages().count(), n => n > 0, 20000); const n = await messages().count();
  const t = []; for (let i = 0; i < n; i++) t.push(await messages().nth(i).innerText()); return t; };
// Read a download into text (Playwright Download stream; no fs needed).
async function grab(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  await d.saveAs(`${OUT}/evidence/${J}-${name}`);
  const s = await d.createReadStream(); const parts = [];
  for await (const c of s) parts.push(Buffer.from(c));
  return { file: `evidence/${J}-${name}`, suggested: d.suggestedFilename(), text: Buffer.concat(parts).toString('utf8') };
}

await step(0, 'Setup (UI): chat QA5-C11-<run> with 2 turns, To completion off, renamed', async () => {
  await newChat();
  // The user turns ∞ To completion off before the first send: one reply per prompt, no goal check adding
  // "Continued automatically" turns, so the chat holds exactly 2 turns for Duplicate / Export / Playback to check.
  await loc('rtc').waitFor({ timeout: 15000 });
  if (await rtcOn()) { await loc('rtc').click(); await poll(rtcOn, v => !v, 5000, 300).catch(() => {}); }
  await shot('0-rtc-off');
  await expect('To completion is off after the user turns it off', !(await rtcOn()), await loc('rtc').getAttribute('aria-pressed').catch(() => null));
  await send(P1); await waitReply(/Ref: QA5-C11/);
  id = await poll(async () => chatId(), Boolean, 20000, 500);   // the URL gets /chat/<id> a moment after the first reply
  await send(P2); await poll(async () => markers((await transcript()).join('\n')), n => n >= 4, 120000, 1500);
  await waitReply(/Ref: QA5-C11/);
  await wait(2500);
  // the composer takes focus back after a reply and blurs the rename field: reload first, then type into the focused field
  await openApp(`chat/${id}`, L.row(id)); await wait(2000);
  await openMenu(id); await loc('menuItem', 'Rename').waitFor({ timeout: 10000 }); await loc('menuItem', 'Rename').click();
  await loc('renameInput').waitFor({ timeout: 10000 });
  await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(NM); await page.keyboard.press('Enter'); await wait(2500);
  const t = (await transcript()).join('\n');
  await shot('0');
  await expect('the chat row shows the new name', (await L.row(id).innerText()).includes(NM), await L.row(id).innerText());
  await expect('both replies carry the marker (4 = 2 prompts + 2 replies)', markers(t) >= 4, markers(t));
  fixtures.chat = { id, name: NM };
});

await step(1, 'Duplicate: a new row opens with no messages; the source is unchanged', async () => {
  await openMenu(id); await loc('menuItem', 'Duplicate').click();
  await poll(() => L.rowByName(NM).count(), n => n >= 2, 20000);
  await wait(2500);
  const ids = await L.rowByName(NM).evaluateAll(rs => rs.map(r => [r.dataset.conversationId, r.innerText.trim().split('\n')[0].trim()]));   // row text = name + status line
  const dup = ids.find(([i]) => i !== String(id)); dupId = dup && dup[0]; fixtures.duplicate = { id: dupId, name: dup && dup[1] };
  await expect('a second row for the chat appears', !!dupId, ids);
  info('duplicate name', dup && dup[1]);
  if (String(chatId()) !== String(dupId)) { await L.row(dupId).click(); await wait(2500); }
  const dupMsgs = await messages().count();
  await shot('1');
  await expect('the duplicate opens with no messages (participants and settings only, as in the old app)', dupMsgs === 0, dupMsgs);
  await L.row(id).click(); await wait(3000);
  const src = (await transcript()).join('\n');
  await shot('1-source');
  await expect('the source still has both turns with the marker', markers(src) >= 4, markers(src));
});

let md, js;
await step(2, 'Export: Markdown and JSON hold both turns and the marker, JSON in order', async () => {
  await openMenu(id); await loc('menuItem', 'Export').hover(); await wait(800);
  await shot('2-menu');
  md = await grab(() => loc('menuItem', 'Markdown (.md)').click(), 'export.md');
  await page.keyboard.press('Escape'); await wait(500);
  await openMenu(id); await loc('menuItem', 'Export').hover(); await wait(800);
  js = await grab(() => loc('menuItem', 'JSON (.json)').click(), 'export.json');
  await page.keyboard.press('Escape'); await wait(500);
  await shot('2');
  info('files', { md: md.suggested, json: js.suggested, mdBytes: md.text.length, jsonBytes: js.text.length });
  await expect('the .md file holds both prompts', md.text.includes('rivers') && md.text.includes('mountains'), md.text.slice(0, 300));
  await expect('the .md file holds the marker of both replies (≥4)', markers(md.text) >= 4, markers(md.text));
  let parsed = null; try { parsed = JSON.parse(js.text); } catch (e) { /* not JSON */ }
  await expect('the .json file is plain JSON', !!parsed, js.text.slice(0, 120));
  const flat = JSON.stringify(parsed || '');
  await expect('the .json file holds the marker of both replies (≥4)', markers(flat) >= 4, markers(flat));
  const order = ['rivers', 'Rivers', 'mountains'].map(w => flat.indexOf(w));
  const iRiv = flat.indexOf('about rivers'), iMnt = flat.indexOf('about mountains');
  await expect('in the JSON the first prompt comes before the second', iRiv >= 0 && iMnt > iRiv, { iRiv, iMnt, order });
});

await step(3, 'Playback: opens empty and Forward shows the messages one by one; the source is unchanged', async () => {
  await openMenu(id); await loc('menuItem', 'Playback').click();
  await loc('playback').waitFor({ timeout: 20000 }); await wait(2000);
  const start = markers(await loc('playback').innerText());
  await shot('3-start');
  await expect('playback starts before the first reply (no marker shown in replies yet)', start <= 1, start);
  const fwdOn = !(await loc('forward').isDisabled());
  await expect('Forward is enabled', fwdOn, { disabled: !fwdOn }, { defect: 'D26' });
  const seen = [];
  for (let i = 0; i < 4 && fwdOn; i++) { await loc('forward').click(); await wait(1500); seen.push(markers(await loc('playback').innerText())); }
  await shot('3');
  const t = await loc('playback').innerText();
  await expect('after 4 forward steps all 4 messages are shown (marker ×4)', markers(t) >= 4, seen, { defect: 'D26' });
  await expect('the messages come in order (rivers before mountains)', t.indexOf('rivers') >= 0 && t.indexOf('mountains') > t.indexOf('rivers'), t.slice(0, 300), { defect: 'D26' });
  await expect('each Forward step adds content (non-decreasing)', seen.length === 4 && seen.every((v, i) => i === 0 || v >= seen[i - 1]), seen, { defect: 'D26' });
  await openApp(`chat/${id}`, messages().first());
  const src = await transcript();
  await expect('the source still has 4 messages, no new reply', src.length === 4 && markers(src.join('\n')) >= 4, src.length);
});

await step(4, 'Share by link: expiry 1 hour, no password; logged out the link opens read-only', async () => {
  await openMenu(id); await loc('menuItem', 'Share by link').click();
  await loc('shareDialog').waitFor({ timeout: 15000 });
  await loc('expiry').click(); await wait(600);
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim());
  await shot('4-expiry');
  await expect('expiry offers 1 hour, 1 day, 7 days, 30 days', ['1 hour', '1 day', '7 days', '30 days'].every(o => opts.includes(o)), opts);
  info('no "Never expires" option (NG by design; the old app has it)', { hasNever: opts.some(o => /never/i.test(o)) });
  await page.getByRole('option', { name: '1 hour', exact: true }).click(); await wait(500);
  await loc('create').click();
  await loc('createdUrl').waitFor({ timeout: 15000 });
  shareUrl = (await loc('createdUrl').innerText()).trim();
  await shot('4');
  await expect('the dialog shows the new link once', /^https?:\/\/\S+/.test(shareUrl), shareUrl.replace(/[^/]+$/, '<token>'));
  await expect('the link list shows one active link', /Active/.test(await loc('linkRow').first().innerText()), await loc('linkRow').first().innerText());
  const b = page.context().browser();
  let v, anon = !!b;
  if (b) { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); v = await ctx.newPage(); fixtures._ctx = 'anon'; globalThis.__j11ctx = ctx; }
  else { v = await page.context().newPage(); }
  await v.goto(shareUrl).catch(() => {}); await v.waitForTimeout(7000);
  globalThis.__j11view = v;
  const vt = await v.locator('body').innerText();
  await v.screenshot({ path: `${OUT}/evidence/${J}-4-open.png` });
  info('viewer', anon ? 'logged out (new browser context)' : 'same user, new tab (no separate context available)');
  await expect('the link opens the chat with both replies\' marker', markers(vt) >= 2, markers(vt));
  await expect('the shared view has no composer (read-only)', (await v.locator('textarea, [contenteditable=true]').count()) === 0, await v.locator('textarea, [contenteditable=true]').count());
});

await step(5, 'Revoke the link; the open tab shows the link is unavailable', async () => {
  await page.bringToFront();
  await loc('revoke').first().click();
  // NG asks first: "Revoke link — Revoke this link? …" (Cancel / Revoke). It may open after a moment, so wait for it
  // (run 12181420 checked after 1.2 s, found none, and left the link active).
  const confirm = page.getByRole('dialog').filter({ hasText: /Revoke this link\?/ });
  await confirm.first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  if (await confirm.count()) { await confirm.last().getByRole('button', { name: /^Revoke$/ }).click(); await confirm.first().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {}); }
  await poll(async () => /Revoked or expired/.test(await loc('linkRow').first().innerText().catch(() => '')), Boolean, 15000, 500).catch(() => {});
  await shot('5-dialog');
  await expect('the link row now reads revoked or expired', /Revoked or expired/.test(await loc('linkRow').first().innerText()), await loc('linkRow').first().innerText());
  const v = globalThis.__j11view; await v.reload().catch(() => {}); await v.waitForTimeout(7000);
  const vt = await v.locator('body').innerText();
  await v.screenshot({ path: `${OUT}/evidence/${J}-5.png` });
  await expect('the shared view no longer shows the chat', markers(vt) === 0, vt.replace(/\s+/g, ' ').slice(0, 200));
  await expect('the shared view says the link is unavailable', /unavailable|not available|no longer|not found|invalid/i.test(vt), vt.replace(/\s+/g, ' ').slice(0, 200));
  if (globalThis.__j11ctx) await globalThis.__j11ctx.close(); else await v.close();
  await page.keyboard.press('Escape'); await wait(500);
  const close = page.getByRole('button', { name: 'Close', exact: true }); if (await close.count()) await close.first().click().catch(() => {});
});

await step(6, 'Archive the duplicate; it leaves the list and shows under Archived', async () => {
  await openMenu(dupId);
  const item = loc('menuItem', 'Archive');
  const disabled = (await item.getAttribute('aria-disabled')) === 'true';
  if (disabled) { await shot('6'); info('Archive is disabled here (canArchive = false): recorded, not a failure', true); await page.keyboard.press('Escape'); return; }
  await item.click(); await wait(800);
  await shot('6-confirm');
  await btn('Archive', loc('dialog')).click(); await wait(2500);
  await expect('the duplicate left the chat list', (await L.row(dupId).count()) === 0, await L.row(dupId).count());
  await loc('archived').click(); await page.getByTestId('archived-chats-page').waitFor({ timeout: 20000 }); await wait(2500);
  const ar = page.getByTestId('archived-conversation').filter({ has: page.locator(`[data-conversation-id="${dupId}"]`) });
  const byId = await ar.count(), byName = await loc('archivedRow', fixtures.duplicate.name).count();
  await shot('6');
  await expect('the duplicate shows under Archived', byId + byName > 0, { byId, byName });
  info('restore offered (Unarchive)', await page.getByTestId('archived-conversation-unarchive').count() > 0);
});

// Cleanup (not a check): delete the archived duplicate from the Archived page, else from the list.
try {
  const row = page.getByTestId('archived-conversation').filter({ hasText: fixtures.duplicate.name }).first();
  if (await row.count()) { await row.getByTestId('archived-conversation-delete').click(); await wait(800); await dismissConfirm(/^Delete$/); fixtures.duplicate.deleted = true; }
} catch (e) { fixtures.duplicate.cleanup = String(e.message || e).slice(0, 120); }
await note('fixtures', fixtures);
