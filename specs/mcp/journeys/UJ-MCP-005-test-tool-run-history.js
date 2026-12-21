// UJ-MCP-005 — Try a tool from the Test panel and read the run history · journey doc journeys/mcp/UJ-MCP-005-test-tool-run-history.md · run: ./run.sh UJ-MCP-005
// SPEC j5-test-tool-run-history — Try a tool from the Test panel and read the run history
// Journey:  JOURNEYS.md J5 (UJ-MCP-005) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=5 ./run.sh 5
// Needs:    Context7 https://mcp.context7.com/mcp reachable (tools resolve-library-id, query-docs, ~4 s per call)
// Fixtures: step 0 creates QA5-J5-ctx-<stamp> (timeout 300) and QA5-J5-slow-<stamp> (timeout 1), over the API (left behind)
// Known:    #3955 (no Model selector), #3955 (no Results list / clear chat, raw JSON), #3955 (run history empty after a test run)
// TMS:      1937 (steps 1-2) · 1938 (step 3) · 1939 (step 4) · 1940 (step 5) · 0727 (step 6) · 2803 (step 7, NOT RUN)
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json
// Expected = what dev.elitea.ai does (source of truth), see old/j5-dev-*.png.

cleanShots();
const URL_OK = 'https://mcp.context7.com/mcp';
let ctx, slow;
var L = {
  tool: () => page.getByRole('combobox', { name: 'Tool' }),
  option: n => page.getByRole('option', { name: new RegExp(n, 'i') }).first(),
  libName: () => page.getByRole('textbox', { name: 'libraryName' }),
  query: () => page.getByRole('textbox', { name: 'query' }),
  run: () => page.getByRole('button', { name: /^RUN TOOL$/i }),
  clear: () => page.getByRole('button', { name: /clear the chat/i }),
  history: () => page.getByRole('button', { name: /view run history/i }),
  model: () => page.getByText(/^Model$/).first(),
  timeout: () => page.getByRole('textbox', { name: /^Timeout/ }).first(),
};
const body = () => page.locator('body').innerText();
const openMcp = async id => { await openApp(`mcps/all/${id}`, page.getByText('Test Settings').first()); await dismiss().catch(() => {}); await wait(1500); };
const runTool = async () => {
  await loc('tool').click(); await loc('option', 'resolve-library-id').click(); await wait(1000);
  await loc('libName').fill('react'); await loc('query').fill('react hooks');
  await loc('run').click();
};

await step(0, 'Seed fixtures (API): a reachable Remote MCP and one with Timeout 1', async () => {
  const mk = (name, timeout) => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=200`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name, description: 'QA5 J5 fixture', settings: { url: URL_OK, timeout, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: ['resolve-library-id', 'query-docs'] } } });
  ctx = await mk(fresh('QA5-J5-ctx'), 300);
  slow = await mk(fresh('QA5-J5-slow'), 1);
  await note('fixtures', fixtures);
});

await step(1, 'Open the MCP: Test Settings with Tool dropdown and Model selector (1937)', async () => {
  await openMcp(ctx.id);
  await expect('the Test Settings area shows a Tool dropdown', await loc('tool').isVisible().catch(() => false), 'tool combobox');
  await loc('tool').click(); await wait(800);
  const opts = await page.getByRole('option').allInnerTexts();
  await expect('the dropdown lists both tools of the MCP', /Resolve-library-id/i.test(opts.join()) && /Query-docs/i.test(opts.join()), opts.join(' | '));
  await loc('option', 'resolve-library-id').click(); await wait(1000);
  await expect('the Test Settings show a Model selector (default model) and a settings button', await loc('model').isVisible().catch(() => false), (await body()).includes('Model') ? 'Model text' : 'no Model selector', { defect: '#3955' });
  await expect('one input per tool argument (libraryName, query)', await loc('libName').isVisible().catch(() => false) && await loc('query').isVisible().catch(() => false), 'inputs');
});

await step(2, 'Fill the arguments and run the tool; the reply appears in Results (1937)', async () => {
  await openMcp(ctx.id);
  await runTool();
  await poll(body, t => /Available Libraries/.test(t), 40000, 800);
  await expect('the tool reply is shown (Available Libraries)', /Available Libraries/.test(await body()), (await body()).slice(-120));
  await shot('2-reply');
  await expect('the reply sits in a Results list with the tool name and duration (e.g. "resolve-library-id (3.859s)")', /resolve-library-id\s*\(\d+(\.\d+)?s\)/.test(await body()), (await body()).match(/The tool ran and returned/) ? 'raw JSON "The tool ran and returned"' : 'other', { defect: '#3955' });
});

await step(3, 'Clear the chat empties the results (1938)', async () => {
  const has = await loc('clear').isVisible().catch(() => false);
  await expect('a "clear the chat" button exists next to Results', has, has ? 'present' : 'no clear button', { defect: '#3955' });
  if (has) { await loc('clear').click(); await wait(1500); await expect('the results are gone after clearing', !/Available Libraries/.test(await body()), 'cleared'); }
});

await step(4, 'Fullscreen toggle of the test panel (1939)', async () => {
  info('1939 fullscreen button of the test panel', 'dev has none either (its Test view is already a full page): TMS OUTDATED, nothing to compare');
});

await step(5, 'Run History lists the run with date, event, status, duration (1940)', async () => {
  await openMcp(ctx.id);
  await loc('history').click(); await wait(3000);
  const t = await body();
  await shot('5-history');
  await expect('Run History lists the run just made: event resolve-library-id, status Success, a duration', /resolve-library-id/.test(t) && /Success/i.test(t), /No runs yet/.test(t) ? '"No runs yet"' : t.slice(-160), { defect: '#3955' });
});

await step(6, 'Timeout is shown, saved, and enforced (0727)', async () => {
  await openMcp(slow.id);
  const v = await loc('timeout').inputValue().catch(() => '?');
  await expect('the Timeout field shows the saved value 1', v === '1', v);
  await runTool();
  await poll(body, t => /fail|error|timed? ?out/i.test(t) || /Available Libraries/.test(t), 40000, 800);
  await expect('with Timeout 1 the 4 s tool call is stopped with an error', !/Available Libraries/.test(await body()) && /fail|error|timed? ?out/i.test(await body()), (await body()).slice(-160));
  await openMcp(ctx.id);
  info('0727 steps 4, 6, 8 (invalid values, longer timeout, per-tool override)', 'dev has no validation on Timeout (0, -5, 999999 accepted) and no per-tool timeout: nothing to compare; the 120 s rerun was not repeated');
});

await step(7, 'delete_project_context twice is idempotent (2803)', async () => {
  info('2803', 'NOT RUN: an internal project-context tool with no UI in the MCP Test panel, needs project_id 13 which is not our project');
});
