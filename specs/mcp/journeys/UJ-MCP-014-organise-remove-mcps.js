// UJ-MCP-014 — Organise and remove MCPs: copy link, pin, delete, folders · journey doc journeys/mcp/UJ-MCP-014-organise-remove-mcps.md · run: ./run.sh UJ-MCP-014
// SPEC j7-organise-remove-mcps — Organise and remove MCPs: 3-dot menu, copy link, pin, delete, folders (UJ-MCP-014)
// Journey:  JOURNEYS.md J7 (UJ-MCP-014) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    RUN_SESSION=pj7 ./run.sh 7     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 7
// Needs:    a project where the user can create MCPs; https://learn.microsoft.com/api/mcp and
//           https://mcp.deepwiki.com/mcp need not be reachable (no tool call is made).
// Fixtures: step 0, over the API, fresh() names:
//             QA5-j7-keep-<stamp>   Remote MCP (MS Learn URL): menu, copy link, pin, folder moves
//             QA5-j7-del-<stamp>    Remote MCP (DeepWiki URL): deleted in step 3
//             folder QA5-j7-folder-<stamp> created in the UI (step 4)
// Known:    #3957 (step 1), #3958 (step 3),
//           #3958 (steps 4-6). Menu layout and link format: info only.
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json
//
// Cases: step 1 = ELITEA-1946, step 2 = ELITEA-1959, step 3 = ELITEA-1947, steps 4-6 = NO CASE FILE (docs: Organize MCPs with Folders).
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps; expect() reads the UI; defects asserted as correct behaviour.

var L = {
  card: name => page.getByText(name, { exact: true }).first(),
  more: () => page.getByRole('button', { name: 'More actions' }),
  menuItem: name => page.getByRole('menuitem', { name }),
  pinBtn: name => page.getByRole('button', { name: `Pin ${name}`, exact: true }),
  unpinBtn: name => page.getByRole('button', { name: `Unpin ${name}`, exact: true }),
  moveBtn: name => page.getByRole('button', { name: `Move ${name} to a folder`, exact: true }),
  trash: () => page.getByRole('button', { name: 'delete entity' }),
  dialog: () => page.getByRole('dialog'),
  filterPanel: () => page.getByText('Search and filter').first(),
  newFolder: () => page.getByRole('button', { name: 'New folder' }).last(),
};
const KEEP = fresh('QA5-j7-keep'), DEL = fresh('QA5-j7-del'), FOLDER = fresh('QA5-j7-folder');
let keep, del, copied;
const mcpBody = (name, url) => ({ type: 'mcp', name, description: 'QA5 J7 fixture',
  settings: { url, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } });
const mcpFx = (name, url) => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`,
  create: `/elitea_core/tools/prompt_lib/${PID}`, body: mcpBody(name, url) });
const listNames = () => page.locator('button[aria-label^="Move "]').evaluateAll(b => b.map(x => x.getAttribute('aria-label').replace(/^Move | to a folder$/g, '')));
const seen = async (rx, ms = 4000) => (await poll(() => pageText(rx), n => n > 0, ms, 200).catch(() => 0)) > 0;
const openList = async () => { await openApp('mcps/all', () => L.card(KEEP).isVisible()); };
const openFolderPanel = async () => { if (!(await page.getByText('Folders', { exact: true }).first().isVisible().catch(() => false))) await L.filterPanel().click(); await page.getByText('Folders', { exact: true }).first().waitFor(); };

await step(0, 'Seed fixtures (API)', async () => {
  keep = await mcpFx(KEEP, 'https://learn.microsoft.com/api/mcp');
  del = await mcpFx(DEL, 'https://mcp.deepwiki.com/mcp');
  await note('fixtures', fixtures);
});

await step(1, 'ELITEA-1946: open an MCP, three-dot menu, copy link, pin and see it first in the list', async () => {
  await openList();
  await L.card(KEEP).click();
  await L.more().waitFor();
  await L.more().click();
  const items = await page.getByRole('menuitem').allInnerTexts();
  await shot('1-menu');
  await expect('menu offers Copy link', items.some(t => /copy link/i.test(t)), items.join(' | '));
  info('menu items on NG (dev: Export (disabled), Fork (disabled), Copy link, Pin to top, Delete)', items.join(' | '));
  await page.keyboard.press('Escape');
  await openList();
  await L.pinBtn(KEEP).click();
  await L.unpinBtn(KEEP).waitFor();
  await expect('pin button becomes Unpin', await L.unpinBtn(KEEP).isVisible(), 'Unpin ' + KEEP);
  await page.reload(); await L.card(KEEP).waitFor();
  const names = await listNames();
  await expect('pin persists after reload', await L.unpinBtn(KEEP).isVisible(), 'Unpin visible');
  await expect('pinned MCP is first in the list', names[0] === KEEP, names.slice(0, 3).join(' | '), { defect: '#3957' });
});

await step(2, 'ELITEA-1959: copy link and open it in a new tab', async () => {
  await openList();
  await L.card(KEEP).click();
  await L.more().waitFor();
  await page.evaluate(() => { window.__c = null; const o = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = t => { window.__c = t; return o(t).catch(() => {}); }; });
  await L.more().click();
  await L.menuItem(/copy link/i).click();
  const toastSeen = await seen(/Copied!|copied to the clipboard/i);
  copied = await page.evaluate(() => window.__c);
  await expect('a copy confirmation is shown', toastSeen, 'Copied!');
  await expect('the copied link points at this MCP', !!copied && copied.includes(`/mcps/all/${keep.id}`), String(copied));
  info('copied link on NG (dev adds ?viewMode=owner&name=<name>)', String(copied));
  const p2 = await page.context().newPage();
  await p2.goto(copied);
  const ok = await poll(() => p2.getByText(KEEP).first().isVisible().catch(() => false), Boolean, 30000, 800);
  await p2.screenshot({ path: `${OUT}/evidence/${J}-2-newtab.png` }).catch(() => {});
  await expect('the link opens the same MCP in a new tab', ok, p2.url());
  await p2.close();
});

await step(3, 'ELITEA-1947: delete an MCP from its page and confirm it is gone', async () => {
  await openApp('mcps/all', () => L.card(DEL).isVisible());
  await L.card(DEL).click();
  await L.trash().waitFor();
  await L.trash().click();
  const dlg = L.dialog();
  await dlg.waitFor();
  const delBtn = dlg.getByRole('button', { name: 'Delete', exact: true });
  await shot('3-dialog');
  await expect('confirmation dialog asks for the name', /Enter the name/i.test(await dlg.innerText()), (await dlg.innerText()).replace(/\n+/g, ' / '));
  await expect('Delete is disabled until the name is typed', !(await delBtn.isEnabled()), 'disabled');
  await dlg.getByRole('textbox').fill(DEL);
  await expect('Delete is enabled after the name is typed', await delBtn.isEnabled(), 'enabled');
  await delBtn.click();
  const redirected = await poll(() => /\/mcps\/all\/?$/.test(page.url()), Boolean, 8000, 300);
  await expect('user is redirected to the MCP list', redirected, page.url(), { defect: '#3958' });
  await expect('a "successfully deleted" message is shown', await seen(/successfully deleted/i, 3000), 'toast', { defect: '#3958' });
  await openList();
  await page.reload(); await L.card(KEEP).waitFor();
  await expect('deleted MCP is absent from the list after reload', !(await L.card(DEL).isVisible().catch(() => false)), (await listNames()).slice(0, 3).join(' | '));
});

await step(4, 'Folders: create a folder', async () => {
  await openList();
  await openFolderPanel();
  await L.newFolder().click();
  const dlg = L.dialog(); await dlg.waitFor();
  await dlg.getByRole('textbox').fill(FOLDER);
  await dlg.getByRole('button', { name: /^(Create|Save)$/ }).click();
  await expect('the folder appears in the Folders panel', await seen(new RegExp(FOLDER)), FOLDER);
  await expect('a "folder created" message is shown', await seen(/has been created/i, 2500), 'toast', { defect: '#3958' });
});

await step(5, 'Folders: move an MCP into the folder', async () => {
  await L.moveBtn(KEEP).click();
  const items = await page.getByRole('menuitem').allInnerTexts();
  await expect('move menu lists the folder', items.some(t => t.includes(FOLDER)), items.join(' | '));
  await expect('move menu offers Create Folder', items.some(t => /create folder/i.test(t)), items.join(' | '), { defect: '#3958' });
  await L.menuItem(new RegExp(FOLDER)).click();
  await expect('a "moved" message is shown', await seen(/has been moved/i, 2500), 'toast', { defect: '#3958' });
  await page.getByText(FOLDER).first().click();
  await expect('the folder view shows the MCP', await poll(() => L.card(KEEP).isVisible().catch(() => false), Boolean, 15000, 500), KEEP);
  await expect('only that MCP is in the folder', (await listNames()).join('|') === KEEP, (await listNames()).join('|'));
});

await step(6, 'Folders: remove the MCP from the folder', async () => {
  await L.moveBtn(KEEP).click();
  const items = await page.getByRole('menuitem').allInnerTexts();
  await expect('menu offers Remove from folder', items.some(t => /remove from folder/i.test(t)), items.join(' | '));
  await L.menuItem(/remove from folder/i).click();
  await expect('a "removed" message is shown', await seen(/has been removed/i, 2500), 'toast', { defect: '#3958' });
  await expect('the folder is now empty', await seen(/folder is empty|No items in this folder/i, 10000), 'empty folder');
  await page.getByText('All', { exact: true }).first().click();
  await expect('the MCP is back in the main list', await poll(() => L.card(KEEP).isVisible().catch(() => false), Boolean, 15000, 500), KEEP);
});
