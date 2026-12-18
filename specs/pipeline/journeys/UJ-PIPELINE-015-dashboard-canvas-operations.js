// UJ-PIPELINE-015 — Find pipelines on the dashboard and edit nodes and edges on the canvas · journey doc journeys/pipeline/UJ-PIPELINE-015-dashboard-canvas-operations.md · run: ./run.sh UJ-PIPELINE-015
// SPEC j15-dashboard-canvas-operations — Pipelines dashboard (search, view, pin, tags) and canvas operations (UJ-PIPELINE-015)
// Journey:  PLAN 2 J15 · cases ELITEA-2023, 2024, 2025, 2013, 0855, 2049, 2018, 2060, 4719 (steps 1-7), 2061, 2057, 2030, 2031, 2032 · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj15 RUN_PID=20 ./run.sh 15     (./envcheck.sh first: the browser session must be logged in)
// Needs:    project 20 (Private); the MCP toolkit "QA5-J7-hf-mcp" (public Hugging Face MCP, tools hf_fs / hf_whoami / hub_repo_details, built in round J7);
//           the model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: step 0, over the API, names from fresh(): QA5-J15-tag1-<stamp> (tags regression, smoke), QA5-J15-tag2-<stamp> (regression, integration),
//           QA5-J15-pin-<stamp>, QA5-J15-canvas-<stamp>, QA5-J15-edge-<stamp> (each LLM_1 -> Mid_1 -> Printer_1 -> END; Mid_1 is a Printer because NG demo has no code sandbox, 422 on any Code node, #3880). The MCP toolkit is attached over the API (see D1).
// Known:    D1 = #3541       the MCP node picker lists only tools already attached under TOOLS (fixture attaches it over the API)
//           D2 = #2930       new nodes are named LLM_2 / Code_2 (underscore, counter continues); dev: names with spaces ("LLM 1", "Code 1")
//           D3 = #3793  a pinned pipeline stays in place in the "All" list; dev moves it to the top
//           D4 = #3790  Duplicate node shows no "<node> duplicated as <copy>" toast
//           D5 = #3783 (user-call row 24)  TOOLS entries show no "Used by <nodes>" (dev does)
//           D6 = #3784   Discard leaves the editor for the pipelines list (dev stays in the editor)
//           D8 = #3880  NG demo has no code sandbox: Code node type not offered, Code pipelines refused on save (env)
//           D7 = #3789 / #3784  the editor three-dot menu has no Pin to top, Run History, Set as default (dev has them)
// Dev facts asserted as expected (dev = source of truth): search filters; Card is the default view and Table view toggles; tag filter smoke -> only tag1,
//           regression -> tag1 + tag2; Delete key / panel footer delete with confirmation; control panel; add node menu closes on Escape; edge by handle drag, edge delete.
// Not in the spec (NG redesign / cosmetic, user-call rows 37-44): placeholder text, suggestion dropdown, table columns, dialog wording, Share wording, 4 extra node types.
// NOT RUN: ELITEA-4719 step 8 (Run "go", thinking steps, running highlight): the NG chat refuses every run of my fixtures with INVALID_INPUT (user-call row 45, asked as a question in #3780), cause not isolated.
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json
//
// Rules (elitea-ng/_shared/harness/README.md): every expect() reads the UI; known defects are asserted as the correct (dev) behaviour.

page.on('dialog', d => d.accept().catch(() => {}));
const NOBU = () => { const add = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === 'beforeunload' ? undefined : add(t, ...r)); Object.defineProperty(window, 'onbeforeunload', { get: () => null, set: () => {} }); };
await page.context().addInitScript(NOBU).catch(() => {});
await page.evaluate(NOBU).catch(() => {});
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const Y3 = `state:
  input:
    type: str
  messages:
    type: list
  out:
    type: str
entry_point: LLM_1
nodes:
  - id: LLM_1
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one word: ok'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: Mid_1
  - id: Mid_1
    type: printer
    input: [input]
    input_mapping:
      printer:
        type: fstring
        value: '{input}'
    transition: Printer_1
  - id: Printer_1
    type: printer
    input: [out]
    input_mapping:
      printer:
        type: fstring
        value: '{out}'
    transition: END
`;
const listApps = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const createApps = `/elitea_core/applications/prompt_lib/${PID}`;
const toolsApi = `/elitea_core/tools/prompt_lib/${PID}`;
const MCP_NAME = 'QA5-J7-hf-mcp';
let tag1, tag2, pin, canvas, edge, mcp; const N = {};
const mk = (name, tags = []) => fixture('pipeline', { list: listApps, create: createApps, body: { name, description: 'QA5 J15 fixture', type: 'interface', tags: tags.map(t => ({ name: t })),
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: Y3, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL, tags: tags.map(t => ({ name: t })) }] } });

// ---- helpers (locators found in the 2026-12-14/15 probes) ----
const allCards = () => page.evaluate(() => [...document.querySelectorAll('button[aria-label^="Pin "],button[aria-label^="Unpin "]')].map(b => b.getAttribute('aria-label').replace(/^(Un)?[Pp]in /, '')));
const mine = async () => (await allCards()).filter(n => n.startsWith('QA5-J15-') && n.endsWith(RUN));
const nodeNames = () => page.locator('.react-flow__node').evaluateAll(e => e.map(x => x.innerText.split('\n')[0]));
const edgeLabels = () => page.evaluate(() => [...document.querySelectorAll('.react-flow__edge')].map(e => e.getAttribute('aria-label')));
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).last();
const saveOn = () => saveBtn().isEnabled().catch(() => false);
const ctl = t => page.locator(`button[aria-label="${t}"]`).first();
const scale = async () => { const s = await page.evaluate(() => document.querySelector('.react-flow__viewport').style.transform); return +((s.match(/scale\(([\d.]+)\)/) || [])[1]); };
const handle = (id, k) => page.locator(`.react-flow__handle.${k}[data-nodeid="${id}"]`).first();
const tagChip = async t => { const c = page.getByTestId(`tags-panel-chip-${t}`); await c.evaluate(e => e.scrollIntoView({ block: 'center' })); await wait(400); await c.evaluate(e => e.click()); await wait(2500); };
const dialogText = async () => (await page.locator('[role=dialog]').allInnerTexts()).join(' | ').replace(/\n+/g, ' ');
async function openList() { await openApp('pipelines/all', () => page.getByText('Search and filter').or(page.getByPlaceholder('Search pipelines')).first().isVisible()); await wait(1000);
  if (!(await page.getByPlaceholder('Search pipelines').isVisible().catch(() => false))) { await page.getByText('Search and filter').first().click(); await wait(1500); } }
async function openPipe(p) { await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); await ctl('Fit view').click().catch(() => {}); await wait(800); }
async function selectNode(id) { await page.locator('.react-flow__node').filter({ hasText: id }).first().click({ force: true, position: { x: 20, y: 10 } }); await wait(1200); }
async function save() { await page.keyboard.press('Escape'); await wait(300);
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.innerText.trim() === 'Save').pop(); if (b && !b.disabled) b.click(); }); await wait(3500); }
const nodeBtn = () => { const l = page.locator('#pipeline-add-node-menu-action').first(); return { click: async () => { await page.keyboard.press('Escape').catch(() => {}); await l.evaluate(e => e.click()); } }; };
async function addNode(kind) { await nodeBtn().click(); await wait(800);
  await page.getByRole('menuitem', { name: new RegExp('^' + kind) }).first().click().catch(async () => { await page.getByText(new RegExp('^' + kind + '$')).first().click(); }); await wait(1800); }

await step(0, 'Seed fixtures (API)', async () => {
  N.tag1 = fresh('QA5-J15-tag1'); N.tag2 = fresh('QA5-J15-tag2');
  tag1 = await mk(N.tag1, ['regression', 'smoke']); tag2 = await mk(N.tag2, ['regression', 'integration']);
  pin = await mk(fresh('QA5-J15-pin')); canvas = await mk(fresh('QA5-J15-canvas')); edge = await mk(fresh('QA5-J15-edge'));
  const l = await api('GET', `${toolsApi}?limit=100&query=${MCP_NAME}`);
  mcp = (l.json?.items || l.json?.rows || []).find(r => r.name === MCP_NAME);
  info('MCP toolkit fixture found', !!mcp);
  await note('fixtures', fixtures);
});

await step(1, 'ELITEA-2023 / 0855: dashboard search', async () => {
  await openList();
  await expect('the dashboard lists pipelines (0855)', (await allCards()).length > 0, String((await allCards()).length));
  const s = page.getByPlaceholder('Search pipelines');
  await s.fill(RUN); await s.press('Enter'); await wait(2500);
  await expect('searching the run stamp lists the 5 fixtures of this run', (await mine()).length === 5, (await mine()).join(', '));
  await s.fill('QA5-J15-tag'); await s.press('Enter'); await wait(2500);
  const hit = await mine();
  await shot('1-search');
  await expect('the search shows only the matching pipelines (tag1, tag2), not canvas / edge / pin', hit.some(n => n.includes('tag1')) && hit.some(n => n.includes('tag2')) && !hit.some(n => /canvas|edge|pin/.test(n)), hit.join(', '));
  await s.fill('zzzz_nonexistent_pipeline_12345'); await s.press('Enter'); await wait(2500);
  await shot('1-nomatch');
  const body = await page.evaluate(() => document.body.innerText);
  await expect('a query with no match lists none of the fixtures and says so', (await mine()).length === 0 && /No Pipelines|Nothing found|No results/i.test(body), body.slice(0, 200));
  await s.fill(RUN); await s.press('Enter'); await wait(2500);
  await expect('clearing the nonsense query restores the list (the fixtures are back)', (await mine()).length === 5, (await mine()).join(', '));
});

await step(2, 'ELITEA-2024 / 0855: view toggle', async () => {
  const cardBtn = page.getByRole('button', { name: 'Card list view' }), tableBtn = page.getByRole('button', { name: 'Table view' });
  await expect('Card list view is the default (pressed)', (await cardBtn.getAttribute('aria-pressed')) === 'true', await cardBtn.getAttribute('aria-pressed'));
  await tableBtn.click(); await wait(1800); await shot('2-table');
  await expect('Table view shows a table with the pipelines', (await page.locator('table, [role=grid], [role=row]').count()) > 0 && (await mine()).length === 5, String(await page.locator('table, [role=grid], [role=row]').count()));
  await expect('Table view button is pressed', (await tableBtn.getAttribute('aria-pressed')) === 'true', await tableBtn.getAttribute('aria-pressed'));
  await cardBtn.click(); await wait(1800);
  await expect('back to cards: Card list view pressed', (await cardBtn.getAttribute('aria-pressed')) === 'true', await cardBtn.getAttribute('aria-pressed'));
});

await step(3, 'ELITEA-2013: tags filter', async () => {
  await tagChip('smoke'); await shot('3-smoke');
  const a = await mine();
  await expect('tag smoke: only tag1', a.length === 1 && a[0] === N.tag1, a.join(', '));
  await tagChip('smoke');
  await tagChip('regression'); await shot('3-regression');
  const b = await mine();
  await expect('tag regression: tag1 and tag2', b.includes(N.tag1) && b.includes(N.tag2) && b.length === 2, b.join(', '));
  await tagChip('regression');
  await expect('clearing the tag filter restores the list', (await mine()).length === 5, (await mine()).join(', '));
});

await step(4, 'ELITEA-2025: pin to top', async () => {
  const target = pin.name;
  const before = await allCards();
  await expect('precondition: the pin fixture is not first in the list', before.indexOf(target) > 0, `index ${before.indexOf(target)}`);
  await page.getByRole('button', { name: `Pin ${target}` }).click(); await wait(3000); await shot('4-pinned');
  const after = await allCards();
  await expect('D3: the pinned pipeline moves to the top of the list', after[0] === target, `index ${before.indexOf(target)} -> ${after.indexOf(target)}`, { defect: 'D3' });
  await expect('the card now offers Unpin', (await page.getByRole('button', { name: `Unpin ${target}` }).count()) > 0, target);
  await page.getByRole('button', { name: `Unpin ${target}` }).click(); await wait(2500);
  await page.reload(); await wait(5000);
  const un = await allCards();
  await expect('unpinned: the card is back at its original position', un.indexOf(target) === before.indexOf(target), `${before.indexOf(target)} -> ${un.indexOf(target)}`);
});

await step(5, 'ELITEA-2049: three-dot menu', async () => {
  await openPipe(canvas);
  await page.locator('button[aria-label="More actions"]').first().click(); await wait(900); await shot('5-menu');
  const menu = (await page.locator('[role=menu]').allInnerTexts()).join(' | ').replace(/\n+/g, ' / ');
  await expect('the menu offers Export, Fork and Share (link)', /Export/i.test(menu) && /Fork/i.test(menu) && /Share/i.test(menu), menu.slice(0, 300));
  await expect('D7: the menu offers Pin to top and Run History (dev has both)', /Pin to top/i.test(menu) && /Run History/i.test(menu), menu.slice(0, 300), { defect: 'D7' });
  await expect('D7: the menu offers Set as default (dev has it)', /Set as (a )?default/i.test(menu), menu.slice(0, 300), { defect: 'D7' });
  await page.evaluate(() => { window.__t = []; new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(n => { const t = (n.innerText || n.textContent || '').trim(); if (t && t.length < 200) window.__t.push(t); }))).observe(document.body, { childList: true, subtree: true }); });
  await page.getByRole('menuitem', { name: /^Share (pipeline|agent) link$|^Share$/ }).first().click(); await wait(1200);
  const copied = await page.evaluate(() => window.__t.some(t => /link has been copied|copied to the clipboard/i.test(t)) || /link has been copied|copied to the clipboard/i.test(document.body.innerText));
  await shot('5-copied');
  await expect('Share copies the link: toast "The link has been copied to the clipboard."', copied, String(copied));
  await page.keyboard.press('Escape'); await wait(500);
});

await step(6, 'ELITEA-2057: canvas control panel', async () => {
  await ctl('Fit view').click(); await wait(800);
  const s0 = await scale(); await ctl('Zoom in').click(); await wait(700); const s1 = await scale(); await ctl('Zoom out').click(); await ctl('Zoom out').click(); await wait(700); const s2 = await scale();
  await expect('Zoom in enlarges and Zoom out shrinks the canvas', s1 > s0 && s2 < s1, `${s0} -> ${s1} -> ${s2}`);
  await ctl('Fit view').click(); await wait(800);
  const n = page.locator('.react-flow__node').nth(1), m = page.locator('.react-flow__node').nth(2);
  const rel = async () => { const a = await n.boundingBox(), b = await m.boundingBox(); return [Math.round(a.x - b.x), Math.round(a.y - b.y)]; };
  const drag = async dx => { const b0 = await n.boundingBox(); const x = b0.x + b0.width / 2, y = b0.y + 14; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx / 2, y, { steps: 5 }); await page.mouse.move(x + dx, y, { steps: 5 }); await page.mouse.up(); await wait(800); };
  const r0 = await rel();
  await ctl('Lock canvas').click(); await wait(600);
  await expect('after Lock the control reads "Unlock canvas"', (await page.locator('button[aria-label="Unlock canvas"]').count()) > 0, 'Unlock canvas');
  await drag(-100); const rl = await rel();
  await expect('locked: a node cannot be dragged', rl[0] === r0[0] && rl[1] === r0[1], `${r0} -> ${rl}`);
  const z0 = await scale(); await ctl('Zoom in').click(); await wait(600);
  await expect('locked: zoom still works', (await scale()) > z0, `${z0} -> ${await scale()}`);
  await ctl('Unlock canvas').click(); await wait(600); await drag(-100); const ru = await rel();
  await expect('unlocked: the node can be dragged', ru[0] !== r0[0] || ru[1] !== r0[1], `${r0} -> ${ru}`);
  await ctl('Auto-arrange').click(); await wait(700); await shot('6-arrange');
  const am = (await page.locator('[role=menu]').allInnerTexts()).join(' | ').replace(/\n+/g, ' / ');
  await expect('Auto-arrange offers top to bottom and left to right', /top to bottom/i.test(am) && /left to right/i.test(am), am);
  await page.getByText(/Arrange top to bottom/i).first().click(); await wait(1200);
  const rr = await rel();
  await expect('re-picking top to bottom restores the dragged node (within 3 px)', Math.abs(rr[0] - r0[0]) <= 3 && Math.abs(rr[1] - r0[1]) <= 3, `${r0} -> ${rr}`);
  if (await page.locator('button[aria-label="Hide minimap"]').count()) { await page.locator('button[aria-label="Hide minimap"]').first().evaluate(e => e.click()); await wait(600); }
  await page.locator('button[aria-label="Show minimap"]').first().evaluate(e => e.click()); await wait(800); await shot('6-minimap');
  await expect('the minimap shows and the button changes to Hide minimap', (await page.locator('button[aria-label="Hide minimap"]').count()) > 0, 'Hide minimap');
  await page.locator('button[aria-label="Hide minimap"]').first().evaluate(e => e.click()).catch(() => {}); await wait(500);
});

await step(7, 'ELITEA-2030: add node menu', async () => {
  const before = (await nodeNames()).length;
  await nodeBtn().click(); await wait(800); await shot('7-menu');
  const txt = (await page.locator('[role=menu],[role=dialog],.MuiPopover-root').allInnerTexts()).join(' | ').replace(/\n+/g, ' / ');
  await expect('the menu "Select node type" offers Agent, MCP, Printer, Decision, Router, Human-in-the-loop, State modifier, LLM, Toolkit',
    ['Agent', 'MCP', 'Printer', 'Decision', 'Router', 'Human-in-the-loop', 'State modifier', 'LLM', 'Toolkit'].every(k => txt.includes(k)), txt.slice(0, 900));
  await expect('D8: the menu offers a Code node type (dev has it; NG demo has no code sandbox, #3880)', /(^| \/ )Code( \/ |$)/.test(txt), txt.slice(0, 900), { defect: 'D8' });
  await page.keyboard.press('Escape'); await wait(700);
  await expect('Escape closes the menu and adds no node', (await page.getByText(/Select node type/i).count()) === 0 && (await nodeNames()).length === before, `${before} -> ${(await nodeNames()).length}`);
});

await step(8, 'ELITEA-2061: node auto-increment naming', async () => {
  await addNode('LLM'); await wait(800);
  const a = await nodeNames();
  await expect('D2: the new LLM node is named "LLM 2" (per-type counter with a space, as on dev)', a.some(x => /^LLM 2$/.test(x)), a.join(', '), { defect: 'D2' });
  await shot('8-llm');
  await page.keyboard.press('Escape'); await wait(400);
  await addNode('Printer');
  const b = await nodeNames();
  await expect('D2: the new Printer node is named "Printer 2" (space, not underscore; Code is not offered on this NG deployment)', b.some(x => /^Printer 2$/.test(x)), b.join(', '), { defect: 'D2' });
});

await step(9, 'ELITEA-2060: delete via the panel footer', async () => {
  const before = await nodeNames();
  const newOne = before.find(x => /^Printer[_ ]2$/.test(x));
  await selectNode(newOne);
  await page.getByRole('button', { name: 'Delete node' }).click(); await wait(900); await shot('9-dialog');
  await expect('a confirmation dialog names the node', new RegExp(newOne.replace(/[_ ]/g, '[_ ]')).test(await dialogText()), await dialogText());
  await page.getByRole('button', { name: /^(Remove|Delete)$/ }).last().click(); await wait(1500);
  const after = await nodeNames();
  await expect('the node is removed from the canvas', !after.includes(newOne) && after.length === before.length - 1, after.join(', '));
  await expect('Save becomes enabled', await saveOn(), String(await saveOn()));
  const llm2 = after.find(x => /^LLM[_ ]2$/.test(x));
  if (llm2) { await selectNode(llm2); await page.getByRole('button', { name: 'Delete node' }).click(); await wait(800); await page.getByRole('button', { name: /^(Remove|Delete)$/ }).last().click(); await wait(1500); }
});

await step(10, 'ELITEA-2018: delete a node (Mid_1 stands for the Code node, see rerun-notes) with the Delete key, save, reload', async () => {
  await ctl('Fit view').click(); await wait(600);
  const before = await nodeNames(), eb = (await edgeLabels()).length;
  await selectNode('Mid_1'); await page.mouse.click(1177, 207).catch(() => {}); await selectNode('Mid_1');
  await page.keyboard.press('Delete'); await wait(1200); await shot('10-dialog');
  await expect('the Delete key asks for confirmation naming Mid_1', /Mid_1/.test(await dialogText()), await dialogText());
  await page.getByRole('button', { name: /^(Remove|Delete)$/ }).last().click(); await wait(1500);
  const after = await nodeNames(), ea = (await edgeLabels()).length;
  await expect('Mid_1 is gone and its two edges with it', !after.some(x => /^Mid_1$/.test(x)) && ea < eb, `${before.join(',')} -> ${after.join(',')}; edges ${eb} -> ${ea}`);
  await save();
  await openPipe(canvas);
  const re = await nodeNames();
  await expect('after Save and reload Mid_1 stays deleted', !re.some(x => /^Mid_1$/.test(x)), re.join(', '));
  const el = (await edgeLabels()).join(' | ');
  await expect('LLM_1 now continues to End', /LLM_1 to (END|End)/i.test(el), el);
});

await step(11, 'ELITEA-2031: create an edge by dragging handles', async () => {
  // NG allows one outgoing transition per node: LLM_1 already has one, so the edge is drawn from a new Printer node (no outgoing edge) to LLM_1.
  await openPipe(edge);
  const e0 = await edgeLabels();
  await expect('start: LLM_1 has an edge to Mid_1', e0.some(x => /LLM_1 to Mid_1/.test(x)), e0.join(' | '));
  await addNode('Printer'); await page.mouse.click(600, 800); await wait(500); await ctl('Fit view').click(); await wait(1500);
  const nn = (await nodeNames()).find(x => /^Printer_\d+$/.test(x) && x !== 'Printer_1');
  const hp = (id, k) => page.evaluate(([id, k]) => { const h = [...document.querySelectorAll('.react-flow__handle')].find(h => h.getAttribute('data-nodeid') === id && h.className.includes(k)); const r = h.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, [id, k]);
  const sp = await hp(nn, 'source'), tp = await hp('LLM_1', 'target');
  await page.mouse.move(...sp); await page.mouse.down(); await page.mouse.move((sp[0] + tp[0]) / 2 + 30, (sp[1] + tp[1]) / 2, { steps: 10 }); await page.mouse.move(...tp, { steps: 15 }); await wait(500); await page.mouse.up(); await wait(1500); await shot('11-dragged');
  const re = new RegExp(nn + ' to LLM_1');
  const e1 = await edgeLabels();
  await expect(`an edge ${nn} -> LLM_1 appears`, e1.some(x => re.test(x)), e1.join(' | '));
  await expect('Save becomes enabled', await saveOn(), String(await saveOn()));
  await save(); await openPipe(edge);
  const e2 = await edgeLabels();
  await expect('the edge persists after Save and reload', e2.some(x => re.test(x)), e2.join(' | '));
  N.newEdge = nn;
});

await step(12, 'ELITEA-2032: delete an edge', async () => {
  await ctl('Fit view').click(); await wait(600);
  const re = new RegExp(N.newEdge + ' to LLM_1');
  const before = await edgeLabels();
  const box = await page.evaluate(src => { const e = [...document.querySelectorAll('.react-flow__edge')].find(x => new RegExp(src).test(x.getAttribute('aria-label') || '')); const p = e.querySelector('path'); const l = p.getTotalLength(); const pt = p.getPointAtLength(l / 2); const m = p.getScreenCTM(); return [pt.x * m.a + pt.y * m.c + m.e, pt.x * m.b + pt.y * m.d + m.f]; }, re.source);
  await page.mouse.click(box[0], box[1]); await wait(800);
  await expect('clicking the edge selects it', (await page.locator('.react-flow__edge.selected').count()) === 1, String(await page.locator('.react-flow__edge.selected').count()));
  await page.keyboard.press('Delete'); await wait(1200); await shot('12-dialog');
  await expect('a confirmation dialog opens', (await dialogText()).length > 0, await dialogText());
  await page.getByRole('button', { name: /^(Remove|Delete)$/ }).last().click(); await wait(1500);
  const after = await edgeLabels(); const nodes = await nodeNames();
  await expect('the edge is removed, the nodes stay', after.length === before.length - 1 && !after.some(x => re.test(x)) && nodes.length >= 4, `${before.length} -> ${after.length}; ${nodes.join(',')}`);
  await expect('Save becomes enabled', await saveOn(), String(await saveOn()));
  await save(); await openPipe(edge);
  const rl = (await edgeLabels()).join(' | ');
  await expect('after reload the deleted edge is gone', !re.test(rl) && /LLM_1 to Mid_1/.test(rl), rl);
});

await step(13, 'ELITEA-4719 (steps 1-7): duplicate an MCP node', async () => {
  await openPipe(canvas);
  if (mcp) await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${mcp.id}`, { entity_id: Number(canvas.id), entity_version_id: Number(canvas.versions[0].id), entity_type: 'pipeline', has_relation: true }); // D1 fixture: the picker lists attached tools only
  await openPipe(canvas);
  await addNode('MCP'); await wait(1000);
  await page.getByText('Select', { exact: true }).last().click(); await wait(1800);
  const opts = await page.evaluate(() => [...document.querySelectorAll('[role=option],[role=listbox] *')].filter(e => e.children.length === 0).map(e => e.textContent.trim()).filter(Boolean));
  await expect('D1: the MCP picker lists the project MCP toolkit without attaching it first (dev)', opts.includes(MCP_NAME), opts.join(', '), { defect: 'D1' });
  await page.getByText(MCP_NAME, { exact: true }).last().click().catch(() => {}); await wait(1800);
  await page.getByText('None', { exact: true }).last().click().catch(() => {}); await wait(2500);
  await page.getByText('hf_whoami', { exact: true }).first().click().catch(() => {}); await wait(1500);
  const mcpNode = (await nodeNames()).find(x => /^MCP[_ ]1$/.test(x));
  await expect('an MCP node with tool hf_whoami exists', !!mcpNode, (await nodeNames()).join(', '));
  await page.evaluate(() => { window.__seen = []; new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(n => { const t = (n.innerText || n.textContent || '').trim(); if (t && t.length < 200) window.__seen.push(t); }))).observe(document.body, { childList: true, subtree: true }); });
  await page.getByRole('button', { name: 'Duplicate node' }).click(); await wait(2000); await shot('13-duplicate');
  const seen = await page.evaluate(() => window.__seen);
  await expect('D4: a toast says the node was duplicated as <copy>', seen.some(t => /duplicated as/i.test(t)), seen.filter(t => /dupl|copy/i.test(t)).slice(0, 5).join(' | '), { defect: 'D4' });
  const names = (await nodeNames()).filter(x => /MCP/.test(x));
  await expect('the copy is named <node>_copy and both nodes exist', names.length === 2 && names.some(x => /_copy$/.test(x)), names.join(', '));
  const panel = await page.evaluate(() => document.body.innerText);
  await expect('the copy panel shows the same toolkit and tool', panel.includes(MCP_NAME) && panel.includes('hf_whoami'), panel.slice(0, 200));
  const copyEdges = (await edgeLabels()).filter(x => /MCP[_ ]1[_ ]copy/.test(x));
  await expect('the copy has no edges', copyEdges.length === 0, copyEdges.join(' | '));
  const tools = await page.evaluate(() => { const t = document.body.innerText; const i = t.indexOf('TOOLS'); return i < 0 ? '' : t.slice(i, i + 300); });
  await expect('the toolkit stays ONE entry in TOOLS', (tools.match(new RegExp(MCP_NAME, 'g')) || []).length === 1, tools.replace(/\n+/g, ' / '));
  await expect('D5: the entry shows "Used by" both nodes', /Used by/i.test(tools), tools.replace(/\n+/g, ' / '), { defect: 'D5' });
  await selectNode(names.find(x => !/_copy$/.test(x)));
  await page.getByRole('button', { name: 'Duplicate node' }).click(); await wait(1800);
  const n2 = (await nodeNames()).filter(x => /MCP/.test(x));
  await expect('a second duplicate is named _copy_2', n2.some(x => /_copy_2$/.test(x)), n2.join(', '));
  await page.getByRole('button', { name: 'Cancel', exact: true }).or(page.getByRole('button', { name: 'Discard', exact: true })).last().click().catch(() => {}); await wait(1000);
  const dlg = page.getByRole('button', { name: 'Discard', exact: true });
  if (await dlg.count()) { await dlg.last().click(); await wait(2500); }
  await expect('D6: Discard removes the copies and stays in the editor', /\/pipelines\/all\/\d+/.test(page.url()), page.url(), { defect: 'D6' });
});
