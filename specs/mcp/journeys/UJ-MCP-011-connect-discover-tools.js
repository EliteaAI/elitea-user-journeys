// UJ-MCP-011 — Connect to the server and discover its tools · journey doc journeys/mcp/UJ-MCP-011-connect-discover-tools.md · run: ./run.sh UJ-MCP-011
// SPEC j4-connect-discover-tools — Connect to a Remote MCP and discover tools: load tools, bad URL, pick tools, status, description cap
// Journey:  JOURNEYS.md J4 (UJ-MCP-011) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj4 ./run.sh 4
// Needs:    Context7 https://mcp.context7.com/mcp reachable (2 tools, descriptions 1864 and 1055 chars); an unresolvable host
// Fixtures: step 0 creates QA5-J4-ctx-<stamp> and QA5-J4-bad-<stamp> over the API (left behind).
// Known:    see the per-check defect tags
// TMS:      1933 (step 1) · 1934 (step 2) · 1935 (step 3) · 1936 (step 4) · 0728 (step 5, UI half) · 3183/3184/3185/3189 (step 6)
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json
// Expected = what dev.elitea.ai does (source of truth), see old/j4-*.png.

cleanShots();
const URL_OK = 'https://mcp.context7.com/mcp';
let ctx, bad;
var L = {
  loadTools: () => page.getByText('Load Tools', { exact: true }).first(),
  chip: n => page.getByText(new RegExp('^' + n + '$', 'i')).first(),
  save: () => page.getByTestId('toolkit-save-button'),
  rawBtn: () => page.getByRole('button', { name: 'Raw Json' }),
  formBtn: () => page.getByRole('button', { name: 'Form', exact: true }),
  maxField: () => page.getByLabel(/max.*tool.*description/i).first(),
};
const main = () => page.locator('main').innerText();
const count0 = async () => (((await main()).match(/TOOLS\s*(\d+)\s*\/\s*(\d+)/)) || []).slice(1).join('/');
const count = async () => { await poll(count0, c => c !== '', 20000, 500).catch(() => {}); await wait(6000); return count0(); };  // NG fills the list ~5 s after open (#3954)
const openMcp = async id => { await openApp(`mcps/all/${id}`, page.getByText('Load Tools', { exact: true }).first()); await wait(1500); };
const raw = async () => {
  await loc('rawBtn').click(); await wait(1500);
  const t = await page.evaluate(() => [...document.querySelectorAll('.cm-content')].map(c => c.innerText).join('\n'));
  await loc('formBtn').click(); await wait(800); return t;
};

await step(0, 'Seed fixtures (API): a reachable and an unresolvable Remote MCP', async () => {
  const mk = (name, url) => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=200`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name, description: 'QA5 J4 fixture', settings: { url, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } } });
  ctx = await mk(fresh('QA5-J4-ctx'), URL_OK);
  bad = await mk(fresh('QA5-J4-bad'), 'https://nonexistent.invalid/mcp');
  await note('fixtures', fixtures);
});

await step(1, 'Load Tools: empty state, tools appear, status Connected, Raw JSON (1933)', async () => {
  await openMcp(ctx.id);
  await expect('before loading the Tools section says "No tools to display for now"', /No tools to display for now/.test(await main()), (await count()) + ' | ' + (await main()).slice(-160), { defect: '#3954' });
  await poll(main, t => /Not Connected/.test(t), 15000, 500);
  await expect('the status before loading is "Not Connected" with a Login button', /Not Connected/.test(await main()) && /\bLogin\b/.test(await main()), (await main()).match(/Not Connected|Connected/g)?.join(','), { defect: '#3954' });
  await loc('loadTools').click();
  await poll(count, c => c === '2/2', 30000, 800);
  await expect('Load Tools finds 2 tools, both selected (2/2)', (await count()) === '2/2', await count());
  await expect('both tool names show as chips', await loc('chip', 'resolve-library-id').isVisible().catch(() => false), 'chips');
  await expect('status becomes Connected', /Connected/.test((await main()).replace(/Not Connected/g, '')), (await main()).match(/Not Connected|Connected/g)?.join(','));
  const t = await raw();
  await expect('Raw JSON has available_mcp_tools objects with label, value and args_schema', /"label"/.test(t) && /"value"/.test(t) && /"args_schema"/.test(t), 'keys: ' + [...t.matchAll(/^\s{0,4}"(\w+)":/gm)].map(m => m[1]).join(','), { defect: '#3953' });
  await expect('Raw JSON selected_tools lists both tools', /"selected_tools":\s*\[\s*"resolve-library-id",\s*"query-docs"\s*\]/.test(t), 'selected');
});

await step(2, 'Load Tools on an unresolvable URL: DNS error toast, status stays Not Connected (1934)', async () => {
  await openMcp(bad.id);
  await loc('loadTools').click();
  await poll(async () => (await page.locator('body').innerText()), t => /DNS resolution failed/.test(t) || /tool discovery failed/i.test(t), 15000, 500);
  const body = await page.locator('body').innerText();
  await expect('the toast says "Failed to sync MCP tools: DNS resolution failed. Please check the server hostname in the URL."', /Failed to sync MCP tools: DNS resolution failed\. Please check the server hostname in the URL\./.test(body), (body.split('\n').filter(l => /fail|dns|discovery/i.test(l)).join(' | ')).slice(0, 220), { defect: '#3954' });
  await wait(2500);
  await expect('status stays "Not Connected"', /Not Connected/.test(await main()), (await main()).match(/Not Connected|Connected/g)?.join(','));
});

await step(3, 'Deselect a tool, save, reload, then select it again (1935)', async () => {
  await openMcp(ctx.id);
  if ((await count()) !== '2/2') { await loc('loadTools').click(); await poll(count, c => c === '2/2', 30000, 800); await loc('save').click(); await wait(3000); await page.reload(); await wait(5000); }
  await expect('start: 2/2 selected', (await count()) === '2/2', await count());
  await loc('chip', 'query-docs').click();
  await wait(500);
  await expect('after the click the counter is 1/2', (await count()) === '1/2', await count());
  await loc('save').click(); await wait(3000);
  await page.reload(); await wait(5000);
  await expect('after save and reload the tool is still deselected (1/2)', (await count()) === '1/2', await count());
  await loc('chip', 'query-docs').click();
  await loc('save').click(); await wait(3000);
  await page.reload(); await wait(5000);
  await expect('after re-selecting, saving and reloading it is 2/2 again', (await count()) === '2/2', await count());
});

await step(4, 'Connection status in the list and on the detail page (1936)', async () => {
  await openApp('mcps/all', page.getByRole('heading', { name: 'MCPs', exact: true }));
  await wait(3000);
  const t = await main();
  info('list status words (dev shows none; TMS 1936 expects "Disconnected" badges)', (t.match(/Disconnected|Not Connected|Connected/g) || []).join(',') || 'none');
  await openMcp(bad.id);
  await expect('detail page shows "Not Connected" and a Login button', /Not Connected/.test(await main()) && /\bLogin\b/.test(await main()), 'detail');
  info('Login flow (1936 steps 5-7)', 'NOT RUN here: needs an OAuth MCP and a manual authorise, covered by J10');
});

await step(5, 'Status is accurate after a reload (0728, UI half)', async () => {
  await openMcp(ctx.id);
  await expect('a connected MCP is still Connected after a page reload', /Connected/.test((await main()).replace(/Not Connected/g, '')), (await main()).match(/Not Connected|Connected/g)?.join(','));
  info('0728 steps 3-4, 9, 11-12 (disconnect/reconnect, rapid toggling, agent section, chat)', 'NOT RUN: no Disconnect control on a no-auth MCP; agent/chat part needs a callable tool (J8)');
});

await step(6, 'Max Tool Description Length: field exists, accepts 240, persists, clears (3183, 3184, 3185, 3189)', async () => {
  await openMcp(ctx.id);
  const present = await loc('maxField').isVisible().catch(() => false);
  await expect('the form has a "Max Tool Description Length" field, empty by default', present, present ? 'present' : 'field not on the form', { defect: '#3952' });
  if (present) {
    await expect('default is empty (3183)', (await loc('maxField').inputValue()) === '', await loc('maxField').inputValue());
    await loc('maxField').fill('240'); await loc('save').click(); await wait(3000);
    await page.reload(); await wait(5000);
    await expect('240 is saved and shows after reload (3184, 3185, 3189)', (await loc('maxField').inputValue()) === '240', await loc('maxField').inputValue());
    await loc('maxField').fill(''); await loc('save').click(); await wait(3000);
  }
  info('3183/3184/3185/3189 effect on tool descriptions', 'NOT RUN: the cap applies when an agent/chat discovers tools (Load Tools list is not capped on dev); needs an agent chat reciting descriptions');
});
