// UJ-MCP-006 — Find an MCP in a busy list: search, type filter, card / table view, pin · journey doc journeys/mcp/UJ-MCP-006-find-mcp-in-list.md · run: ./run.sh UJ-MCP-006
// SPEC j6-find-mcp-in-list — Find an MCP in a busy list: search, type filter (Local/Remote), card/table view, pin
// Journey:  JOURNEYS.md J6 (UJ-MCP-006) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
// Needs:    nothing (3 no-auth Remote MCPs are created in step 0: Context7, Microsoft Learn, DeepWiki URLs)
// Fixtures: 3 MCP toolkits named QA5-J6-<x>-<run stamp>, created over the NG API (/elitea_core/tools/prompt_lib/PID)
// Known:    #3956 (type filter has no Local/Remote, badge "mcp") steps 2,3,5 · minor-no-table-view (no Card/Table toggle) step 4
//           · #3957 (pin does not move to top) step 6
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json
// Dev reference (source of truth, old/j6-*.png): search box "Search MCPs", filters on Enter; Types = Local + Remote;
// Card/Table toggle (Card default); "Pin to top" moves the card first, "Unpin from top" returns it.
// Local-MCP filtering (ELITEA-1943) is NOT RUN: the Local MCP client is not set up; only the Local option is checked.

cleanShots();
const NAMES = { ctx: fresh('QA5-J6-context7'), ms: fresh('QA5-J6-mslearn'), dw: fresh('QA5-J6-deepwiki') };
const URLS = { ctx: 'https://mcp.context7.com/mcp', ms: 'https://learn.microsoft.com/api/mcp', dw: 'https://mcp.deepwiki.com/mcp' };
var L = {
  openFilter: () => page.getByRole('button', { name: 'Search and filter' }),
  showPanel: () => page.getByRole('button', { name: 'Show side panel' }),
  search: () => page.getByRole('textbox', { name: 'Search MCPs' }),
  cards: () => page.getByRole('checkbox', { name: /^Select / }),
  typeBtn: name => page.getByRole('complementary').getByRole('button', { name, exact: true }),
  pin: n => page.getByRole('button', { name: `Pin ${n}`, exact: true }),
  unpin: n => page.getByRole('button', { name: `Unpin ${n}`, exact: true }),
  pinnedFolder: () => page.getByRole('button', { name: /^Pinned/ }),
  allFolder: () => page.getByRole('button', { name: 'All', exact: true }),
  emptyState: () => page.getByText('No MCPs yet'),
};
const cardNames = async () => L.cards().evaluateAll(c => c.map(x => x.getAttribute('aria-label').replace('Select ', '').trim()));
const cardText = n => page.evaluate(name => {
  const cb = document.querySelector(`[aria-label="Select ${name}"]`); let e = cb;
  while (e && !e.querySelector('[aria-label^="Pin "],[aria-label^="Unpin "]')) e = e.parentElement;
  return e ? e.innerText : '';
}, n);
async function openPanel() {
  if (await L.search().isVisible().catch(() => false)) return;
  if (await L.openFilter().isVisible().catch(() => false)) await L.openFilter().click();
  else await L.showPanel().click();
  await L.search().waitFor({ timeout: 15000 });
}
async function search(text) {
  await openPanel(); await L.search().fill(''); await L.search().click();
  if (text) { await page.keyboard.type(text, { delay: 40 }); await page.keyboard.press('Enter'); }
  await wait(2000);
}

await step(0, 'Seed fixtures (API)', async () => {
  for (const k of ['ctx', 'ms', 'dw']) {
    await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
      body: { type: 'mcp', name: NAMES[k], description: 'QA5 J6 fixture',
              settings: { url: URLS[k], timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } } });
  }
  await note('fixtures', fixtures);
});

await step(1, 'Search by name (ELITEA-1941)', async () => {
  await openApp('mcps/all', L.cards().first());
  await openPanel();
  await expect('search box has the dev placeholder "Search MCPs"', (await L.search().getAttribute('placeholder')) === 'Search MCPs', await L.search().getAttribute('placeholder'));
  await search(NAMES.dw);
  let n = await cardNames();
  await expect('searching the DeepWiki fixture name shows only that MCP', n.length === 1 && n[0] === NAMES.dw, n.join('|'));
  await search('nonexistent_xyz_mcp');
  await expect('a name that matches nothing shows the empty state', await L.emptyState().isVisible().catch(() => false), (await cardNames()).length + ' cards');
  await search('');
  n = await cardNames();
  await expect('clearing the search brings all MCPs back (all three fixtures listed)', Object.values(NAMES).every(x => n.includes(x)), n.length + ' cards');
});

await step(2, 'Type filter: Remote (ELITEA-1942)', async () => {
  await openPanel();
  const hasRemote = await L.typeBtn('Remote').count() > 0, hasLocal = await L.typeBtn('Local').count() > 0;
  await expect('the Types filter offers a Remote option', hasRemote, `Local=${hasLocal} Remote=${hasRemote}`, { defect: '#3956' });
  if (hasRemote) {
    await L.typeBtn('Remote').click(); await wait(1500);
    const n = await cardNames();
    await expect('Remote filter keeps the Remote fixtures', Object.values(NAMES).every(x => n.includes(x)), n.length + ' cards', { defect: '#3956' });
    await L.typeBtn('Remote').click(); await wait(1000);
  }
  info('Types chips present', await page.getByRole('complementary').innerText().then(t => t.replace(/\n+/g, ' / ').slice(0, 300)));
});

await step(3, 'Type filter: Local option (ELITEA-1943)', async () => {
  const hasLocal = await L.typeBtn('Local').count() > 0;
  await expect('the Types filter offers a Local option', hasLocal, hasLocal ? 'Local present' : 'no Local option', { defect: '#3956' });
  info('Local filtering', 'NOT RUN: Local MCP client not set up (only the option is checked)');
});

await step(4, 'Card / Table view toggle (ELITEA-1944)', async () => {
  const table = page.getByRole('button', { name: /table view/i }), card = page.getByRole('button', { name: /card (list )?view/i });
  const t = await table.count(), c = await card.count();
  await expect('a Table view and a Card view button exist', t > 0 && c > 0, `table=${t} card=${c}`, { defect: 'minor-no-table-view' });
  if (t > 0) {
    await table.first().click(); await wait(1500);
    await expect('Table view shows a column header row (Name, Authors, Created, Status)', await page.getByText(/^Authors$/).first().isVisible().catch(() => false), 'after Table click');
    if (c > 0) await card.first().click();
  }
});

await step(5, 'Mixed types: badge matches the type (ELITEA-1958)', async () => {
  await L.allFolder().click().catch(() => {});
  await wait(800);
  const txt = await cardText(NAMES.ctx);
  await expect('each Remote MCP card shows the type badge "Remote"', /\bRemote\b/.test(txt), txt.replace(/\n+/g, ' / '), { defect: '#3956' });
});

await step(6, 'Pin and unpin (ELITEA-1945)', async () => {
  const T = NAMES.ctx;
  const before = await cardNames();
  await expect('the MCP is not first before pinning (precondition)', before[0] !== T, before.slice(0, 3).join('|'));
  const pc = async () => +((await L.pinnedFolder().innerText()).match(/\d+/) || [0])[0];
  const pc0 = await pc();
  await L.pin(T).click(); await wait(2000);
  const pinned = await cardNames();
  await expect('pinning moves the MCP to the top of the list', pinned[0] === T, pinned.slice(0, 3).join('|'), { defect: '#3957' });
  await expect('the pin button now says Unpin', await L.unpin(T).isVisible().catch(() => false), 'Unpin ' + T);
  await expect('the Pinned folder count goes up by 1', (await pc()) === pc0 + 1, `before=${pc0} after=${await pc()}`);
  await L.unpin(T).click(); await wait(2000);
  const after = await cardNames();
  await expect('unpinning returns the MCP to its place', after.indexOf(T) === before.indexOf(T), `before=${before.indexOf(T)} after=${after.indexOf(T)}`);
});
