// UJ-MCP-019 — Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run · journey doc journeys/mcp/UJ-MCP-019-add-mcp-node-to-pipeline.md · run: ./run.sh UJ-MCP-019
// SPEC j12-add-mcp-node-to-pipeline — Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run (UJ-MCP-019)
// Journey:  JOURNEYS.md J12 (UJ-MCP-019) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    RUN_SESSION=pj12 ./run.sh 12      (./envcheck.sh first: the browser session must be logged in)
// Needs:    Context7 https://mcp.context7.com/mcp reachable (tools resolve-library-id, query-docs); model global.anthropic.claude-haiku-5-5
// Fixtures: step 0 creates QA5-J12-ctx-<stamp> (Remote MCP, tools loaded through the UI Load Tools + Save) and QA5-J12-pipe-<stamp> (empty pipeline) (left behind)
// Known:    D1 = #3783 (open; fix #3897 merged, not deployed on demo): an MCP tool with parameters shows no INPUT MAPPING, YAML input_mapping: {}
//           D2 = #3783 part 3: TOOLS entries show no "Used by <node>" (dev does)
// TMS:      1955 (steps 1-4 -> step 1, 5-8 -> step 2, 9 -> step 6) · 1954 (steps 5-8 -> step 5, 9-11 -> step 6) · 2037 (1952/1953 merged into it; 7-10 -> steps 3-4, 14-15 -> step 7)
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json
// Expected = what dev.elitea.ai does (source of truth), see old/j12-dev-*.png.

cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));
const NOBU = () => { const add = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === 'beforeunload' ? undefined : add(t, ...r)); Object.defineProperty(window, 'onbeforeunload', { get: () => null, set: () => {} }); };
await page.context().addInitScript(NOBU).catch(() => {});
await page.evaluate(NOBU).catch(() => {});

const URL_OK = 'https://mcp.context7.com/mcp';
let mcp, pipe;
var L = {
  addNode: () => page.getByTestId('pipeline-add-node-button'),
  menuMcp: () => page.getByRole('menuitem', { name: /^MCP/ }).first(),
  search: () => page.getByPlaceholder(/search mcps/i),
  save: () => page.getByRole('button', { name: 'Save', exact: true }).last(),
  yamlTab: () => page.getByText('YAML', { exact: true }).first(),
  flowTab: () => page.getByText('Flow', { exact: true }).first(),
  entry: () => page.getByRole('button', { name: 'Make Entrypoint' }),
  test: () => page.getByRole('button', { name: 'Test Pipeline' }),
  composer: () => page.getByTestId('chat-message-input').first(),
};
const body = () => page.locator('body').innerText();
const flat = async () => (await body()).replace(/\n+/g, ' | ');
// click the visible leaf element with this text (the page keeps several hidden copies of "Tool"/"None"/"Select")
const clickText = async (text, which = 'last') => {
  const pts = await page.evaluate(t => [...document.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim() === t)
    .map(e => e.getBoundingClientRect()).filter(r => r.width > 0 && r.y > 60 && r.y < innerHeight - 10).map(r => [r.x + r.width / 2, r.y + r.height / 2]), text);
  if (!pts.length) throw new Error('no visible "' + text + '"');
  const p = which === 'last' ? pts[pts.length - 1] : pts[0];
  await page.mouse.click(p[0], p[1]); await wait(900);
};
const yaml = async () => { await loc('yamlTab').click(); await wait(1500); const y = await page.evaluate(() => [...document.querySelectorAll('.cm-content')].map(c => c.innerText).join('\n')); await loc('flowTab').click(); await wait(1200); return y; };
const openPipe = async () => { await openApp(`pipelines/all/${pipe.id}`, page.getByTestId('pipeline-add-node-button')); await wait(2000); };
const saveNow = async () => { await page.keyboard.press('Escape'); await wait(300); await loc('save').click({ timeout: 8000 }).catch(() => {}); await wait(3500); };
const pickMcp = async () => {
  await clickText('Select'); await wait(1000);
  await loc('search').fill('QA5-J12'); await wait(1000);
  await page.getByText(mcp.name, { exact: true }).last().click(); await wait(3500);
};
const pickTool = async name => {
  await clickText('None', 'first'); await wait(900);   // the Tool field is the first visible "None" (the second is Input under Advanced)
  await page.getByRole('option', { name }).click(); await wait(3500);
};
// NG collapses the left panel while a node is open: expand it first. TOOLS(?! \() skips the step caption "...in TOOLS (1955 ...".
const toolsSection = async () => {
  const ex = page.locator('button[aria-label="Expand the configuration panel"]');
  if (await ex.count()) { await ex.first().click({ timeout: 5000 }).catch(() => {}); await wait(1200); }
  const t = await flat(); const m = t.match(/TOOLS(?! \()/); return m ? t.slice(m.index, m.index + 260) : '';
};

await step(0, 'Seed fixtures: a Remote MCP with tools loaded (UI), an empty pipeline (API)', async () => {
  mcp = await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=200`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-J12-ctx'), description: 'QA5 J12 fixture', settings: { url: URL_OK, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } } });
  pipe = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-J12-pipe'), description: 'QA5 J12 fixture', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: 'name: QA5 J12\nstate:\n  input:\n    type: str\nentry_point: End\nnodes: []\n', conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] } });
  await openApp(`mcps/all/${mcp.id}`, page.getByText('Load Tools', { exact: true }).first()); await wait(2000);
  await page.getByText('Load Tools', { exact: true }).first().click();
  await poll(async () => (await page.locator('main').innerText()).match(/TOOLS\s*(\d+)\s*\/\s*(\d+)/)?.slice(1).join('/') || '', c => c === '2/2', 40000, 1000);
  await page.getByTestId('toolkit-save-button').click(); await wait(3500);
  await note('fixtures', fixtures);
});

await step(1, 'Open the pipeline, add an MCP node, open the picker (1955 steps 1-4)', async () => {
  await openPipe();
  const t0 = await flat();
  await expect('before the node, TOOLS has no attached MCP', !t0.includes(mcp.name), (await toolsSection()).slice(0, 160));
  await loc('addNode').click(); await wait(1000);
  await loc('menuMcp').click(); await wait(2500);
  await expect('an MCP node is added: it shows "Not configured" or an empty MCP field', /Not configured|MCP\s*\|\s*Select/.test(await flat()), (await flat()).slice(0, 200));
  await clickText('Select'); await wait(1200);
  await shot('1-picker');
  const t = await flat();
  await expect('the picker has a search box, "Create new" and the project MCPs (nothing attached first)', (await loc('search').count()) > 0 && /Create new/.test(t) && t.includes(mcp.name), t.slice(0, 220));
});

await step(2, 'Search, pick the MCP: it is the node value and appears in TOOLS (1955 steps 5-8, 2037 4-6)', async () => {
  await loc('search').fill('QA5-J12'); await wait(1000);
  const rows = await page.getByText(/^QA5-J12-ctx/).count();
  await expect('searching "QA5-J12" leaves only matching MCPs', rows >= 1 && !(await flat()).includes('QA5-J8-ctx'), 'matches: ' + rows);
  await page.getByText(mcp.name, { exact: true }).last().click(); await wait(3500);
  await shot('2-picked');
  await expect('the MCP is the node\'s selected value', (await flat()).includes(mcp.name), (await flat()).slice(0, 200));
  const ts = await toolsSection();
  await expect('the MCP appears in the left TOOLS section without any "+ MCP" click (auto-attach)', ts.includes(mcp.name), ts);
  await expect('the TOOLS card says "Used by MCP 1"', /Used by[^|]*\|?\s*MCP[ _]1/.test(ts) || /Used by.*MCP[ _]1/.test(ts), ts, { defect: 'D2' });
});

await step(3, 'Select a tool: INPUT MAPPING shows one block per parameter (2037 steps 7-8, 1953)', async () => {
  await pickTool('resolve-library-id');
  await shot('3-tool');
  const t = await flat();
  await expect('the node card shows <MCP> > resolve-library-id', /resolve-library-id/.test(t), t.slice(0, 200));
  await expect('INPUT MAPPING lists the tool parameters (LIBRARYNAME, QUERY), each with Type and Value', /LIBRARYNAME/i.test(t) && /QUERY/i.test(t), t.slice(t.indexOf('BASIC'), t.indexOf('BASIC') + 300), { defect: 'D1' });
  const y = await yaml();
  await expect('the YAML node has tool, toolkit_name and a non-empty input_mapping', /tool: resolve-library-id/.test(y) && /toolkit_name: /.test(y) && !/input_mapping: \{\}/.test(y), y.slice(y.indexOf('nodes:'), y.indexOf('nodes:') + 300), { defect: 'D1' });
});

await step(4, 'Fill a mapping and change a Fixed parameter to Variable `input` (2037 steps 8-10)', async () => {
  const boxes = page.getByRole('textbox', { name: /value/i });
  const n = await boxes.count();
  await expect('there are Value fields to fill (one per parameter)', n >= 2, 'value fields: ' + n, { defect: 'D1' });
  if (n >= 2) {
    await boxes.nth(0).fill('react'); await boxes.nth(1).fill('hooks'); await wait(500);
    await clickText('Fixed'); await wait(800);
    const opts = await page.getByRole('option').allInnerTexts();
    await expect('the Type offers Fixed, F-String and Variable', ['Fixed', 'F-String', 'Variable'].every(k => opts.some(o => o.includes(k))), opts.join(','), { defect: 'D1' });
    await page.getByRole('option', { name: /Variable/ }).click().catch(() => {}); await wait(1500);
    await expect('after choosing Variable the value is the state variable `input`', /Variable[\s\S]{0,40}input/.test(await body()), (await flat()).slice(0, 200), { defect: 'D1' });
  }
  await shot('4-mapping');
});

await step(5, 'Change the tool: the mapping follows the new tool (1954 steps 5-8)', async () => {
  await clickText('resolve-library-id', 'first'); await wait(900);
  await page.getByRole('option', { name: 'query-docs' }).click(); await wait(3500);
  await shot('5-changed');
  const t = await flat();
  await expect('the Tool field now shows query-docs', /Tool\s*\|?\s*(Tool\s*\|)?\s*query-docs/.test(t) || /query-docs/.test(t.slice(t.indexOf('BASIC'), t.indexOf('BASIC') + 300)), t.slice(t.indexOf('BASIC'), t.indexOf('BASIC') + 300));
  await expect('INPUT MAPPING now lists the new tool\'s parameters (LIBRARYID, QUERY)', /LIBRARYID/i.test(t), t.slice(t.indexOf('BASIC'), t.indexOf('BASIC') + 300), { defect: 'D1' });
});

await step(6, 'Save, reload: MCP, tool and mapping persist; TOOLS still lists the MCP (2037 11-13, 1954 9-11, 1955 9)', async () => {
  const sv = await loc('save').isEnabled().catch(() => false);
  await expect('Save is enabled after configuring the node, without setting an entry point first (dev saves it)', sv, 'enabled=' + sv, { defect: 'minor-save-needs-entry-point' });
  if (!sv) { await loc('entry').first().scrollIntoViewIfNeeded().catch(() => {}); await loc('entry').first().click({ timeout: 8000 }).catch(() => {}); await wait(1200); }
  await saveNow();
  await openPipe();
  await page.locator('.react-flow__node').filter({ hasText: /MCP[ _]1/ }).first().click({ force: true, position: { x: 20, y: 10 } }); await wait(2500);
  await shot('6-reloaded');
  const t = await flat();
  await expect('after reload the node still has the MCP and tool query-docs', t.includes(mcp.name) && /query-docs/.test(t), t.slice(t.indexOf('BASIC'), t.indexOf('BASIC') + 250));
  const ts = await toolsSection();
  await expect('TOOLS still lists the MCP', ts.includes(mcp.name), ts);
  await expect('TOOLS says "Used by MCP 1" and offers "Show tools"', /Used by/.test(ts) && /Show tools/.test(ts), ts, { defect: 'D2' });
  const y = await yaml();
  await expect('the saved YAML keeps input_mapping with the parameters', !/input_mapping: \{\}/.test(y), y.slice(y.indexOf('nodes:'), y.indexOf('nodes:') + 300), { defect: 'D1' });
});

await step(7, 'Run the pipeline: the MCP tool is called and its output comes back (2037 14-15; no case file: run, output reaches next node)', async () => {
  await page.locator('.react-flow__node').filter({ hasText: /MCP[ _]1/ }).first().click({ force: true, position: { x: 20, y: 10 } }); await wait(1500);
  if (await loc('entry').count()) { await loc('entry').first().scrollIntoViewIfNeeded().catch(() => {}); await loc('entry').first().click({ timeout: 8000 }).catch(() => {}); await wait(1200); }
  await saveNow();
  await loc('test').first().click({ timeout: 10000 }).catch(() => {}); await wait(3500);
  const c = loc('composer');
  const hasChat = await c.isVisible().catch(() => false);
  await expect('Test Pipeline opens a chat to send a message to', hasChat, hasChat ? 'chat open' : 'no chat input');
  if (hasChat) {
    await c.click(); await c.fill('react hooks'); await page.keyboard.press('Enter');
    await poll(body, t => /useEffect|PIPELINE_TOOL_FAILED|INVALID_INPUT|error/i.test(t.split('react hooks').pop() || ''), 60000, 1500).catch(() => {});
    await wait(2000);
    await shot('7-run');
    const after = ((await body()).split('react hooks').pop() || '').replace(/\n+/g, ' | ');
    await expect('the thinking steps show the MCP tool call (query-docs)', /query-docs/.test(after), after.slice(0, 260));
    await expect('the MCP node returns its output (documentation text) and the run has no error', /useEffect|React|hook/i.test(after) && !/PIPELINE_TOOL_FAILED|INVALID_INPUT/.test(after), after.slice(0, 300), { defect: 'D1' });
  }
});
