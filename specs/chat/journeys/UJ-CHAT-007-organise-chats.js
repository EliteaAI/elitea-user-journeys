// UJ-CHAT-007 — Keep many chats organised and find one fast · journey doc journeys/chat/UJ-CHAT-007-organise-chats.md · run: ./run.sh UJ-CHAT-007
// SPEC j7-organise-chats — Keep many chats organised and find one fast: date groups + Show more, search finds an older
//                          chat, pin/unpin a chat and a folder, rename, folders (menu move, drag in/out), reload keeps
//                          it all, delete a chat, a toolkit run adds no Chats row (NG #3432), delete the folders
// Journey:  JOURNEYS.md J7 (UJ-CHAT-007) · feature chat · written 2026-12-14 by marara-h
// Repro:    RUN_PID=21 ./run.sh 7     (a project that ALREADY has many chats in several date groups; ./envcheck.sh first)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 7
// Needs:    a project with chats older than this week (Previous 7 days / Previous 30 days / Older) and a group bigger
//           than one page; the user may create conversations, folders and toolkits there
// Fixtures: step 0 over the API: 5 empty chats QA5-C7-A…E-<run> (they land in Today) and an artifact toolkit
//           qa5-c7-tk-<run>. Everything the journey does to them (pin, rename, folders, move, delete) is done in the UI.
// Known:    D17 asserted at step 11 (a chat folder's pin is not saved: lost on reload; PATCH folder ignores is_pinned,
//           services/elitea-main/internal/api/v2/folders/handler.go:854-861; control specs/ctrl-folder-pin.js);
//           D18 at step 16 (deleting a folder that holds a chat answers 500, the folder stays: FK chat_conversations.folder_id,
//           infra/db/repos/folders.go:179; an empty folder deletes with 204)
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI; api() only seeds fixtures and reads reference values; no ids or names from earlier runs.

const NM = k => `QA5-C7-${k}-${RUN}`;
const REN = `QA5-C7-REN-${RUN}`, F1 = `qa5-f7-${RUN}`, F1R = `qa5-f7-ren-${RUN}`, F2 = `qa5-f7b-${RUN}`, TK = `qa5-c7-tk-${RUN}`;
const ids = {}; let older = null, tkId = null;

var L = {
  rail: () => page.getByTestId('shell-chats'),
  group: name => page.getByTestId('shell-chats').getByTestId('shell-chats-group').filter({ hasText: new RegExp(`^${name}`) }).first(),
  groupLi: name => L.group(name).locator('xpath=ancestor::li[1]'),
  folder: name => page.getByTestId('shell-chats').getByTestId('shell-chats-folder').filter({ has: page.getByText(name, { exact: true }) }).first(),
  folderLi: name => L.folder(name).locator('xpath=ancestor::li[1]'),
  row: id => page.locator(`[data-testid="shell-chats"] [data-testid="shell-conversation"][data-conversation-id="${id}"]`),
  rowAny: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`),
  rowMore: id => L.rowAny(id).first().getByTestId('shell-conversation-more'),
  menuItem: name => page.getByRole('menuitem', { name, exact: true }),
  renameInput: () => page.getByTestId('shell-conversation-rename'),
  moveDialog: () => page.getByTestId('shell-move-to-folder'),
  searchBtn: () => page.getByTestId('shell-chats-search'),
  searchInput: () => page.getByTestId('shell-chats-search-input'),
  newFolder: () => page.getByTestId('shell-chats-new-folder'),
  newFolderName: () => page.getByTestId('shell-chats-new-folder-name'),
  folderName: () => page.getByTestId('shell-chats-folder-name'),
  folderMore: name => L.folder(name).getByTestId('shell-chats-folder-more'),
  dropOut: () => page.getByTestId('shell-chats-drop-out'),
  more: () => page.getByTestId('shell-chats-more'),
  dialog: () => page.getByRole('dialog').last(),
  tkPane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  tkResult: () => page.getByTestId('test-tool-result'),
};
const rowsVisible = async id => { const r = L.rowAny(id); const n = await r.count(); let v = 0; for (let i = 0; i < n; i++) if (await r.nth(i).isVisible().catch(() => false)) v++; return v; };
const inside = async (li, id) => (await li.locator(`[data-conversation-id="${id}"]`).count()) > 0;
const expand = async caption => { if (!(await caption.count())) return; const b = caption.locator('button').first();
  const ex = await b.getAttribute('aria-expanded').catch(() => null) ?? await caption.getAttribute('aria-expanded').catch(() => null);
  if (ex === 'false') { await b.click(); await wait(800); } };
const openFolder = async name => { await L.folder(name).waitFor({ timeout: 15000 }); await expand(L.folder(name)); };
const railReady = async () => { await loc('rail').waitFor({ timeout: 30000 }); await wait(1500); };
const reload = async () => { await page.reload({ timeout: 60000 }); await railReady(); await expand(loc('group', 'Today')); await expand(loc('group', 'Pinned')); };
const rowMenu = async (id, item) => { const r = loc('rowAny', id).first(); await r.scrollIntoViewIfNeeded(); await r.hover(); await loc('rowMore', id).click(); await loc('menuItem', item).waitFor({ timeout: 10000 }); };
const folderMenu = async (name, item) => { await loc('folder', name).hover(); await loc('folderMore', name).click(); await loc('menuItem', item).waitFor({ timeout: 10000 }); };
const search = async q => { if (!(await loc('searchInput').isVisible().catch(() => false))) await loc('searchBtn').click();
  await loc('searchInput').fill(q); await wait(2500); };
const clearSearch = async () => { if (await loc('searchInput').isVisible().catch(() => false)) { await loc('searchInput').fill(''); await page.keyboard.press('Escape'); await wait(1500); } };
const rowName = async id => ((await loc('rowAny', id).first().innerText().catch(() => '')) || '').split('\n')[0].trim();
const drag = async (from, to) => {
  const a = await from.boundingBox(), b = await to.boundingBox();
  if (!a || !b) throw new Error(`drag: no box (from ${!!a}, to ${!!b})`);
  await page.mouse.move(a.x + a.width / 3, a.y + a.height / 2); await page.mouse.down();
  await page.mouse.move(a.x + a.width / 3 + 12, a.y + a.height / 2 + 4, { steps: 4 }); await wait(300);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 15 }); await wait(700);
  await page.mouse.move(b.x + b.width / 2 + 2, b.y + b.height / 2 + 1, { steps: 2 }); await wait(400);
  await page.mouse.up(); await wait(2000);
};
const todayOrder = async () => { const li = loc('groupLi', 'Today'); const out = [];
  const r = li.locator('[data-conversation-id]'); const n = await r.count();
  for (let i = 0; i < n; i++) { const id = await r.nth(i).getAttribute('data-conversation-id'); if (Object.values(ids).includes(id)) out.push(id); }
  return out; };

await step(0, 'Setup: chats A–E and a toolkit over the API; an older chat as the search target', async () => {
  for (const k of ['A', 'B', 'C', 'D', 'E']) {
    const r = await api('POST', `/elitea_core/conversations/prompt_lib/${PID}`, { name: NM(k), is_private: true, participants: [] });
    if (r.status >= 300) throw new Error(`create chat ${k}: HTTP ${r.status}`);
    ids[k] = String(r.json.id); fixtures[NM(k)] = { kind: 'conversation', id: ids[k] };
  }
  const tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: TK, type: 'artifact', settings: { bucket: `qa5-c7-${RUN}`, selected_tools: ['list_files'] } } });
  tkId = String(tk.id);
  // Reference only: the oldest named chat of the project, the one the list does not load at first.
  // Read from the rail's own listing (the conversations API also returns other users' private chats, the rail does not).
  const l = await api('GET', `/elitea_core/folder/prompt_lib/${PID}?grouped=true&limit=200`);
  const groups = (l.json && l.json.date_groups) || [];
  const all = []; groups.forEach(g => (g.conversations || []).forEach(c => all.push({ ...c, group: g.name })));
  ((l.json && l.json.folders) || []).forEach(f => (f.conversations || []).forEach(c => all.push({ ...c, group: 'folder' })));
  const counts = {}; all.forEach(r => { const k = (r.name || '').toLowerCase(); counts[k] = (counts[k] || 0) + 1; });
  const uniq = r => r.name && r.name.length >= 5 && !/^(New Chat|Toolkit conversation)/.test(r.name) && !/^QA5-C7-/.test(r.name)
    && all.filter(o => (o.name || '').toLowerCase().includes(r.name.toLowerCase())).length === 1;
  older = all.filter(r => r.group !== 'folder' && r.group !== 'Today' && uniq(r)).sort((a, b) => a.created_at.localeCompare(b.created_at))[0] || null;
  if (older) older.id = String(older.id);
  await note('fixtures', { ids, toolkit: tkId, older: older && { id: older.id, name: older.name, created: older.created_at }, listed: all.length });
  await openApp('chat', loc('rail')); await railReady(); await expand(loc('group', 'Today'));
  let seen = 0; for (const k in ids) seen += (await rowsVisible(ids[k])) > 0 ? 1 : 0;
  await expect('the five new chats are listed under Today', seen === 5 && await inside(loc('groupLi', 'Today'), ids.A), `${seen}/5 visible`);
  if (older) info('older chat is not on screen before searching', { visible: await rowsVisible(older.id) });
});

await step(1, 'The Chats list: date groups, and Show more loads the rest of a long group', async () => {
  const caps = [];
  for (const g of ['Pinned', 'Today', 'Previous 7 days', 'Previous 30 days', 'Older']) if (await loc('group', g).count()) caps.push(g);
  await expect('the list is grouped by date (Today plus older groups)', caps.includes('Today') && caps.some(g => /Previous|Older/.test(g)), caps.join(', '));
  let showMore = null;
  for (const g of ['Previous 7 days', 'Previous 30 days', 'Older']) {
    if (!(await loc('group', g).count())) continue;
    await expand(loc('group', g));
    const m = loc('groupLi', g).getByTestId('shell-chats-more');
    if (await m.count()) { showMore = g; break; }
  }
  if (!showMore) { info('no group is bigger than one page here', caps); return; }
  const li = loc('groupLi', showMore);
  const before = await li.locator('[data-testid="shell-conversation"]').count();
  await li.getByTestId('shell-chats-more').scrollIntoViewIfNeeded(); await shot('1-show-more', li);
  await li.getByTestId('shell-chats-more').click();
  const after = await poll(() => li.locator('[data-testid="shell-conversation"]').count(), n => n > before, 20000);
  await expect(`Show more in "${showMore}" loads more rows`, after > before, `${before} → ${after}`);
});

await step(2, 'Search finds an older chat that is not on screen; clearing brings the list back', async () => {
  if (!older) { info('no unique older chat to search for', null); return; }
  await search(older.name);
  // The match comes back inside its date group; the group may be collapsed (count only) while searching.
  await poll(() => page.locator('[data-testid="shell-chats"] [data-testid="shell-chats-group"]').count(), n => n > 0, 15000);
  const gs = page.locator('[data-testid="shell-chats"] [data-testid="shell-chats-group"]'); const gn = await gs.count(); const groupsShown = [];
  for (let i = 0; i < gn; i++) groupsShown.push({ text: (await gs.nth(i).innerText()).replace(/\s+/g, ' '), expanded: await gs.nth(i).locator('button').first().getAttribute('aria-expanded') });
  await shot('2-search');
  info('search result groups as shown (UX: a match inside a collapsed group shows only a count)', groupsShown);
  for (let i = 0; i < gn; i++) await expand(gs.nth(i));
  const v = await poll(() => rowsVisible(older.id), n => n > 0, 20000);
  await shot('2-search-open');
  await expect('search shows the older chat', v > 0, `"${older.name}" (id ${older.id}, ${older.created_at.slice(0, 10)}): ${v} row(s)`);
  await expect('search hides chats that do not match', (await rowsVisible(ids.A)) === 0, `A visible: ${await rowsVisible(ids.A)}`);
  await clearSearch();
  await expect('clearing the search brings the full list back', (await poll(() => rowsVisible(ids.A), n => n > 0, 15000)) > 0, '');
});

await step(3, 'Pin chat A: shown once, in Pinned only; the menu offers Unpin', async () => {
  await rowMenu(ids.A, 'Pin'); await loc('menuItem', 'Pin').click(); await wait(2000);
  await expand(loc('group', 'Pinned'));
  await expect('A is in the Pinned group', await inside(loc('groupLi', 'Pinned'), ids.A), '');
  await expect('A is no longer in Today', !(await inside(loc('groupLi', 'Today'), ids.A)), '');
  await expect('A is shown only once', (await rowsVisible(ids.A)) === 1, String(await rowsVisible(ids.A)));
  await rowMenu(ids.A, 'Unpin'); await shot('3-menu'); await page.keyboard.press('Escape');
  await expect('the menu now offers Unpin', true, 'Unpin menu item shown');
});

await step(4, 'Reload keeps A pinned once; Unpin returns it to Today', async () => {
  await reload();
  await expect('after reload A is still in Pinned', await inside(loc('groupLi', 'Pinned'), ids.A), '');
  await expect('after reload A is shown only once (not duplicated)', (await rowsVisible(ids.A)) === 1, String(await rowsVisible(ids.A)));
  await shot('4');
  await rowMenu(ids.A, 'Unpin'); await loc('menuItem', 'Unpin').click(); await wait(2000);
  await shot('4-unpinned');
  await expect('after Unpin A is back in Today', await inside(loc('groupLi', 'Today'), ids.A), '');
  await expect('after Unpin A is gone from Pinned', !(await loc('group', 'Pinned').count()) || !(await inside(loc('groupLi', 'Pinned'), ids.A)), '');
});

await step(5, 'Rename chat B; the name stays after reload and search finds it', async () => {
  await rowMenu(ids.B, 'Rename'); await loc('menuItem', 'Rename').click();
  await loc('renameInput').waitFor({ timeout: 10000 }); await loc('renameInput').fill(REN); await loc('renameInput').press('Enter'); await wait(2000);
  await expect('the row shows the new name', (await rowName(ids.B)) === REN, await rowName(ids.B));
  await reload();
  await expect('the new name is kept after reload', (await rowName(ids.B)) === REN, await rowName(ids.B));
  await search(REN);
  await expect('search finds the renamed chat', (await poll(() => rowsVisible(ids.B), n => n > 0, 15000)) > 0, '');
  await shot('5'); await clearSearch();
});

await step(6, 'New folder from the Chats header', async () => {
  await loc('newFolder').click(); await loc('newFolderName').waitFor({ timeout: 10000 });
  await loc('newFolderName').fill(F1); await loc('newFolderName').press('Enter');
  await loc('folder', F1).waitFor({ timeout: 15000 }).catch(() => {});
  await shot('6');
  await expect('the folder row appears', await loc('folder', F1).isVisible().catch(() => false), F1);
});

await step(7, 'Move chat C into the folder from its menu (Move to folder…)', async () => {
  await rowMenu(ids.C, 'Move to folder…'); await loc('menuItem', 'Move to folder…').click();
  await loc('moveDialog').waitFor({ timeout: 10000 });
  const opts = (await loc('moveDialog').innerText()).split('\n').map(s => s.trim()).filter(Boolean);
  await shot('7-dialog');
  await expect('the dialog lists the folder and "No folder"', opts.includes(F1) && opts.includes('No folder'), opts.join(' | '));
  info('Move to dialog offers "Create folder"', { present: opts.some(o => /create folder/i.test(o)) });
  await loc('moveDialog').getByText(F1, { exact: true }).click(); await wait(2500);
  await openFolder(F1);
  await shot('7');
  await expect('C sits under the folder', await inside(loc('folderLi', F1), ids.C), '');
  await expect('C has left Today', !(await inside(loc('groupLi', 'Today'), ids.C)), '');
});

await step(8, 'Create a folder while moving chat D (old: Move to › Create folder)', async () => {
  await rowMenu(ids.D, 'Move to folder…'); await loc('menuItem', 'Move to folder…').click();
  await loc('moveDialog').waitFor({ timeout: 10000 });
  const opts = (await loc('moveDialog').innerText()).split('\n').map(s => s.trim()).filter(Boolean);
  const create = opts.find(o => /create folder|new folder/i.test(o));
  await shot('8-dialog');
  info('parity: the Move to dialog offers Create folder (old app does)', { present: !!create, options: opts });
  await page.keyboard.press('Escape'); await wait(600);
  // NG has no create-from-move: create it from the header, then move D with the menu
  await wait(800);
  for (let i = 0; i < 2 && !(await loc('newFolderName').isVisible().catch(() => false)); i++) { await loc('newFolder').click(); await wait(800); }
  await loc('newFolderName').fill(F2); await loc('newFolderName').press('Enter');
  await loc('folder', F2).waitFor({ timeout: 15000 });
  await rowMenu(ids.D, 'Move to folder…'); await loc('menuItem', 'Move to folder…').click();
  await loc('moveDialog').getByText(F2, { exact: true }).click(); await wait(2500);
  await openFolder(F2); await shot('8');
  await expect('the second folder holds D', await inside(loc('folderLi', F2), ids.D), '');
});

await step(9, 'Drag chat E onto the (closed) folder', async () => {
  // close F1 so the drop target is a closed folder
  const b = loc('folder', F1).locator('button').first();
  if ((await b.getAttribute('aria-expanded').catch(() => null)) === 'true') { await b.click(); await wait(600); }
  await drag(loc('rowAny', ids.E).first(), loc('folder', F1));
  await openFolder(F1); await shot('9');
  await expect('E is in the folder after the drop', await inside(loc('folderLi', F1), ids.E), '');
  await expect('E has left Today', !(await inside(loc('groupLi', 'Today'), ids.E)), '');
});

await step(10, 'Move C out of the folder: (a) drag to the drop-out area, (b) menu → No folder', async () => {
  await openFolder(F1);
  const a = await loc('rowAny', ids.C).first().boundingBox();
  await page.mouse.move(a.x + a.width / 3, a.y + a.height / 2); await page.mouse.down();
  await page.mouse.move(a.x + a.width / 3 + 12, a.y + a.height / 2 + 6, { steps: 4 }); await wait(500);
  const zone = loc('dropOut');
  const shown = await zone.isVisible().catch(() => false);
  if (shown) { const z = await zone.boundingBox(); await page.mouse.move(z.x + z.width / 2, z.y + z.height / 2, { steps: 15 }); await wait(600); await page.mouse.move(z.x + z.width / 2 + 2, z.y + z.height / 2, { steps: 2 }); }
  await shot('10a-dragging');
  await page.mouse.up(); await wait(2500);
  await expect('a drop-out area appears while dragging a chat out of a folder', shown, '');
  await expect('(a) after the drag C is back in Today', await inside(loc('groupLi', 'Today'), ids.C), '');
  await shot('10a');
  await rowMenu(ids.C, 'Move to folder…'); await loc('menuItem', 'Move to folder…').click();
  await loc('moveDialog').getByText(F1, { exact: true }).click(); await wait(2500);
  await openFolder(F1);
  await rowMenu(ids.C, 'Move to folder…'); await loc('menuItem', 'Move to folder…').click();
  await loc('moveDialog').getByText('No folder', { exact: true }).click(); await wait(2500);
  await shot('10b');
  await expect('(b) after Move to → No folder C is back in Today', await inside(loc('groupLi', 'Today'), ids.C), '');
  await expect('the folder still holds E', await inside(loc('folderLi', F1), ids.E), '');
});

await step(11, 'Pin the folder, reload, unpin it', async () => {
  await folderMenu(F1, 'Pin'); await loc('menuItem', 'Pin').click(); await wait(2000);
  await shot('11');
  const pinMark = async () => (await loc('folder', F1).getByTestId('shell-pin-mark').count()) > 0;
  const menuText = async () => { await folderMenu(F1, 'Rename'); const t = (await page.getByRole('menu').innerText()).split(/\n/).map(x => x.trim()).filter(Boolean); await page.keyboard.press('Escape'); await wait(300); return t; };
  const m1 = await menuText();
  await expect('the folder shows the pin mark after Pin', await pinMark(), '');
  await expect('the folder menu now offers Unpin (folder is pinned)', m1.includes('Unpin'), m1.join(' | '));
  info('pinned folder placement: above the other folders, not inside the Pinned group', { top: (await page.getByTestId('shell-chats-folder').first().innerText()).split(/\n/)[0] });
  await reload();
  const m2 = await menuText(); await shot('11-reload');
  await expect('after reload the folder is still pinned (menu offers Unpin)', m2.includes('Unpin'), m2.join(' | '), { defect: 'D17' });
  if (m2.includes('Unpin')) { await folderMenu(F1, 'Unpin'); await loc('menuItem', 'Unpin').click(); await wait(2000); }
  else { await folderMenu(F1, 'Pin'); await loc('menuItem', 'Pin').click(); await wait(1500); await folderMenu(F1, 'Unpin'); await loc('menuItem', 'Unpin').click(); await wait(2000); }
  const m3 = await menuText(); await shot('11-unpinned');
  await expect('after Unpin the folder menu offers Pin again and the pin mark is gone', m3.includes('Pin') && !(await pinMark()), m3.join(' | '));
  await openFolder(F1);
  await expect('the folder still holds E', await inside(loc('folderLi', F1), ids.E), '');
});

await step(12, 'Rename the folder; the name stays after reload and E stays inside', async () => {
  await folderMenu(F1, 'Rename'); await loc('menuItem', 'Rename').click(); await wait(600);
  const input = loc('folderName'); await input.waitFor({ timeout: 10000 });
  await input.fill(F1R); await input.press('Enter'); await wait(2000);
  await reload();
  await expect('the folder shows the new name after reload', await loc('folder', F1R).isVisible().catch(() => false), F1R);
  await openFolder(F1R); await shot('12');
  await expect('E is still inside the renamed folder', await inside(loc('folderLi', F1R), ids.E), '');
});

await step(13, 'Reload: everything is kept and the order is unchanged', async () => {
  const before = await todayOrder();
  await reload(); await openFolder(F1R); await openFolder(F2);
  const after = await todayOrder();
  await shot('13');
  await expect('the folder holds E, the second folder holds D', await inside(loc('folderLi', F1R), ids.E) && await inside(loc('folderLi', F2), ids.D), '');
  await expect('C, A and B are in Today, A is not pinned', await inside(loc('groupLi', 'Today'), ids.C) && await inside(loc('groupLi', 'Today'), ids.A) && await inside(loc('groupLi', 'Today'), ids.B), '');
  await expect('the order of the run\'s chats in Today is unchanged', JSON.stringify(before) === JSON.stringify(after), `${before} → ${after}`);
});

await step(14, 'Delete chat A: confirm, gone from the list, from search and after reload', async () => {
  await rowMenu(ids.A, 'Delete…'); await loc('menuItem', 'Delete…').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  const txt = (await loc('dialog').innerText()).replace(/\s+/g, ' ');
  await shot('14-confirm', loc('dialog'));
  await expect('a confirm dialog names the chat', txt.includes(NM('A')), txt.slice(0, 200));
  await loc('dialog').getByRole('button', { name: /^Delete$/ }).click(); await wait(2500);
  await expect('A is gone from the list', (await rowsVisible(ids.A)) === 0, '');
  await search(NM('A'));
  await expect('search finds no match for A', (await rowsVisible(ids.A)) === 0, '');
  await shot('14'); await clearSearch();
  await reload();
  await expect('A is still gone after reload', (await rowsVisible(ids.A)) === 0, '');
});

await step(15, 'A toolkit run adds no "Toolkit conversation" row (NG #3432)', async () => {
  await openApp(`toolkits/all/${tkId}`, loc('tkPane'));
  const pick = loc('tkPane').getByRole('combobox').first(); await pick.waitFor({ timeout: 60000 }); await pick.click();
  await page.getByRole('option', { name: /list files/i }).click();
  await loc('tkPane').getByRole('button', { name: /run tool/i }).click();
  await loc('tkResult').waitFor({ timeout: 60000 });
  const st = await poll(() => loc('tkResult').getAttribute('data-status'), s => s && s !== 'running', 60000);
  await shot('15-run');
  info('toolkit run result', { status: st });
  await openApp('chat', loc('rail')); await railReady();
  await search(`Toolkit conversation: ${tkId}`);
  const rows = await page.locator('[data-testid="shell-chats"] [data-testid="shell-conversation"]').filter({ hasText: `Toolkit conversation: ${tkId}` }).count();
  await shot('15');
  await expect(`no "Toolkit conversation: ${tkId}" row in the list or in search`, rows === 0, `${rows} row(s)`);
  await clearSearch();
});

await step(16, 'Cleanup: delete both folders; what happens to their chats', async () => {
  await expand(loc('group', 'Today'));
  for (const f of [F1R, F2]) {
    await folderMenu(f, 'Delete…'); await loc('menuItem', 'Delete…').click();
    await loc('dialog').waitFor({ timeout: 10000 });
    const txt = (await loc('dialog').innerText()).replace(/\s+/g, ' ');
    info(`folder delete dialog (${f})`, txt.slice(0, 300));
    await shot(`16-confirm-${f === F2 ? 'b' : 'a'}`, loc('dialog'));
    await loc('dialog').getByRole('button', { name: /^Delete/ }).last().click(); await wait(2500);
  }
  await reload(); await shot('16');
  // negative check: wait until the list has loaded (Today shown), then give the folders time to render
  await loc('group', 'Today').waitFor({ timeout: 20000 }).catch(() => {});
  const left = await poll(async () => (await loc('folder', F1R).count()) + (await loc('folder', F2).count()), n => n > 0, 10000);
  await expect('deleting a folder that holds a chat removes the folder', left === 0, `folders left after reload: ${left}`, { defect: 'D18' });
  info('chats of the deleted folders', { E_inToday: await inside(loc('groupLi', 'Today'), ids.E), E_rows: await rowsVisible(ids.E), D_inToday: await inside(loc('groupLi', 'Today'), ids.D), D_rows: await rowsVisible(ids.D) });
  // fixture cleanup (not a verification)
  for (const k of ['B', 'C', 'D', 'E']) await api('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${ids[k]}`);
  await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`);
  // D2 leaves the folders behind: delete them (empty now) over the API, by this run's names only
  const fl = await api('GET', `/elitea_core/folder/prompt_lib/${PID}?grouped=true&limit=5`);
  for (const f of ((fl.json && fl.json.folders) || []).filter(f => f.name === F1R || f.name === F2)) await api('DELETE', `/elitea_core/folder/prompt_lib/${PID}/${f.id}`);
});
