// UJ-PIPELINE-003 — Branch the flow with Router and Decision nodes · journey doc journeys/pipeline/UJ-PIPELINE-003-router-decision.md · run: ./run.sh UJ-PIPELINE-003
// SPEC j3-router-decision — Branch the flow with Router and Decision nodes (UJ-PIPELINE-003)
// Journey:  JOURNEYS.md J3 · feature pipelines · written 2026-12-09 by bhargavipatel22
// Repro:    RUN_SESSION=pj3 RUN_PID=20 ./run.sh 3     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
// Needs:    a project where the QA user can create pipelines, and the model global.anthropic.claude-haiku-5-5
//           (published in project 1); dev run used the QA user's Private project (id 20) because project 15 gave 403.
// Fixtures: two pipelines created in step 0 with fresh() names:
//             QA5-pj3-router-<stamp>   Router on the text of `input`: contains "refund" -> Refund, else -> General
//             QA5-pj3-decision-<stamp> Decision (LLM picks): billing topics -> Billing, anything else -> Support
//           every branch is an llm node that must answer with its own marker `Ref: QA5-<RUN>-<BRANCH>`
// Known:    D2 = #3540 Decision panel has no Default output (closed 12-16, fix PRs unlisted; this run decides: tagged check passes => FIXED).
//           #3541-family n/a. BUG-pj3-1 (cards hide body at default zoom) = not filed, no check.
//           D3 = NEW 2026-12-18: Add node menu has no Code entry on NG (dev has it); draft BUG-rr3-1.
// Re-run 2026-12-17: steps 7-12 added (TMS 2033, 2034, 2030, 2031, 2032, 1331), see work/J3/rerun-notes.md
// Evidence: evidence/j3-<VERDICT>.webm (whole journey) · evidence/j3-<step>.png (one per step) · evidence/j3.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response.

const M = b => `Ref: QA5-${RUN}-${b}`;
const llmNode = (id, branch) => `  - id: ${id}
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M(branch)}'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
const HEAD = `state:
  input:
    type: str
  messages:
    type: list
`;
const ROUTER_YAML = `${HEAD}entry_point: Route
nodes:
  - id: Route
    type: router
    input: [input]
    condition: |
      {% if 'refund' in input|lower %}
      Refund
      {% else %}
      General
      {% endif %}
    routes:
      - Refund
      - General
    default_output: General
${llmNode('Refund', 'REFUND')}${llmNode('General', 'GENERAL')}`;
const DECISION_YAML = `${HEAD}entry_point: Pick
nodes:
  - id: Pick
    type: decision
    input: [input]
    description: |
      Choose the next step from the user's message.
      Billing: anything about invoices, payments, charges, prices or money.
      Support: anything else (passwords, bugs, how-to questions).
    nodes:
      - Billing
      - Support
    default_output: Support
${llmNode('Billing', 'BILLING')}${llmNode('Support', 'SUPPORT')}`;

const body = (name, yaml) => ({
  name, description: 'QA5 UJ-PIPELINE-003 branching fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=200&query=QA5-pj3`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let router, decision, canvas, ids0 = [];
page.on('dialog', d => d.accept().catch(() => {}));

// Open the pipeline's own chat, send one message, return the finished reply text.
async function runInChat(pl, text, marker, shotName) {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const r = await waitReply(/Ref: QA5-/, 150000);
  await shot(shotName, await lastMessage());
  return r.text;
}

await step(0, 'Seed fixtures (API)', async () => {
  router = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj3-router'), ROUTER_YAML) });
  decision = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj3-decision'), DECISION_YAML) });
  canvas = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj3-canvas'), ROUTER_YAML) });
  await note('fixtures', fixtures);
});

await step(1, 'Open the Router pipeline: the canvas shows the router and both branches', async () => {
  await openApp(`pipelines/all/${router.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await expect('canvas shows Route, Refund, General plus the End node', (await page.locator('.react-flow__node').count()) === 4,
    await page.locator('.react-flow__node').allInnerTexts());
  await expect('the Route node is a Router', (await page.locator('.react-flow__node[data-id="Route"]').innerText()).toLowerCase().includes('router'),
    await page.locator('.react-flow__node[data-id="Route"]').innerText());
  await expect('Route is connected to both branches (>=2 edges)', (await page.locator('.react-flow__edge').count()) >= 2,
    await page.locator('.react-flow__edge').count());
});

await step(2, 'Router: input containing "refund" takes only the Refund branch', async () => {
  const t = await runInChat(router, 'I want a refund for my order', 'REFUND', '2-reply');
  await expect('reply carries the Refund marker', t.includes(M('REFUND')), t.slice(-200));
  await expect('reply does not carry the General marker', !t.includes(M('GENERAL')), t.slice(-200));
});

await step(3, 'Router: any other input takes the default General branch', async () => {
  const t = await runInChat(router, 'What are your opening hours?', 'GENERAL', '3-reply');
  await expect('reply carries the General marker', t.includes(M('GENERAL')), t.slice(-200));
  await expect('reply does not carry the Refund marker', !t.includes(M('REFUND')), t.slice(-200));
});

await step(4, 'Open the Decision pipeline: the canvas shows the decision and both branches', async () => {
  await openApp(`pipelines/all/${decision.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await expect('canvas shows Pick, Billing, Support plus the End node', (await page.locator('.react-flow__node').count()) === 4,
    await page.locator('.react-flow__node').allInnerTexts());
  await expect('the Pick node is a Decision', (await page.locator('.react-flow__node[data-id="Pick"]').innerText()).toLowerCase().includes('decision'),
    await page.locator('.react-flow__node[data-id="Pick"]').innerText());
  await expect('Pick is connected to both branches (>=2 edges)', (await page.locator('.react-flow__edge').count()) >= 2,
    await page.locator('.react-flow__edge').count());
});

await step(5, 'Decision: a billing question is routed to Billing', async () => {
  const t = await runInChat(decision, 'I was charged twice on my invoice this month', 'BILLING', '5-reply');
  await expect('reply carries the Billing marker', t.includes(M('BILLING')), t.slice(-200));
  await expect('reply does not carry the Support marker', !t.includes(M('SUPPORT')), t.slice(-200));
});

await step(6, 'Decision: any other question is routed to Support', async () => {
  const t = await runInChat(decision, 'How do I reset my password?', 'SUPPORT', '6-reply');
  await expect('reply carries the Support marker', t.includes(M('SUPPORT')), t.slice(-200));
  await expect('reply does not carry the Billing marker', !t.includes(M('BILLING')), t.slice(-200));
});


const nodes = () => page.locator('.react-flow__node');
const edges = () => page.locator('.react-flow__edge');
const openNode = async id => { await page.locator(`.react-flow__node[data-id="${id}"]`).click({ force: true }); await wait(1500); };
const fieldText = async name => (await page.getByRole('textbox', { name, exact: true }).first().inputValue().catch(() => '')) || '';

await step(7, 'TMS 2033: Router panel shows Condition, Routes and Default output, and keeps them after reload', async () => {
  await openApp(`pipelines/all/${router.id}`, nodes().first());
  await wait(1500);
  await openNode('Route');
  const panel = await page.locator('body').innerText();
  await expect('panel has Condition, Routes and Default output', /Condition/.test(panel) && /Routes/.test(panel) && /Default output/.test(panel), panel.slice(-400));
  const cond = await fieldText('Condition');
  await expect('Condition holds the Jinja template', /refund/.test(cond) && /\{%/.test(cond), cond);
  await expect('both routes are chips', /Refund/.test(panel) && /General/.test(panel), panel.slice(-300));
  await shot('7-router-panel');
  await openApp(`pipelines/all/${router.id}`, nodes().first());
  await wait(1500);
  await openNode('Route');
  await expect('after reload Condition is restored', /refund/.test(await fieldText('Condition')), await fieldText('Condition'));
  await expect('after reload edges join Route to both branches', (await edges().count()) >= 2, await edges().count());
});

await step(8, 'TMS 2034: Decision panel shows Decision criteria, outputs and a Default output', async () => {
  await openApp(`pipelines/all/${decision.id}`, nodes().first());
  await wait(1500);
  await openNode('Pick');
  const panel = await page.locator('body').innerText();
  await expect('panel has Decision criteria and Decision outputs', /Decision criteria/i.test(panel) && /Decision outputs/i.test(panel), panel.slice(-400));
  await expect('panel has a Default output field', /Default output/.test(panel), panel.slice(-300), { defect: 'D2' });
  await shot('8-decision-panel');
});

await step(9, 'TMS 2030: Add node menu lists the node types, Escape closes it, LLM adds a node', async () => {
  await openApp(`pipelines/all/${canvas.id}`, nodes().first());
  await wait(1500);
  const n0 = await nodes().count();
  ids0 = await nodes().evaluateAll(e => e.map(x => x.getAttribute('data-id')));
  await page.getByRole('button', { name: 'Add node' }).click();
  await wait(800);
  const items = await page.getByRole('menuitem').allInnerTexts();
  info('menu items', items.map(t => t.split('\n')[0]));
  await expect('menu offers Agent, Decision, Human-in-the-loop, LLM, MCP, Printer, Router, State modifier, Toolkit',
    ['Agent', 'Decision', 'Human-in-the-loop', 'LLM', 'MCP', 'Printer', 'Router', 'State modifier', 'Toolkit'].every(t => items.some(i => i.startsWith(t))), items);
  await expect('menu offers Code (dev lists it; TMS 2030 lists it; NG listed it on 12-15 in J15)', items.some(i => i.startsWith('Code')), items, { defect: 'D3' });
  await shot('9-add-menu');
  await page.keyboard.press('Escape'); await wait(700);
  await expect('Escape closes the menu and adds no node', (await page.getByRole('menuitem').count()) === 0 && (await nodes().count()) === n0, await nodes().count());
  await page.getByRole('button', { name: 'Add node' }).click(); await wait(600);
  await page.getByRole('menuitem', { name: /^LLM/ }).click(); await wait(1500);
  await expect('a new LLM node is on the canvas', (await nodes().count()) === n0 + 1, await nodes().count());
  await expect('its configuration panel is open', (await page.getByRole('textbox', { name: 'Name', exact: true }).count()) > 0, await page.getByRole('textbox', { name: 'Name', exact: true }).count());
  await shot('9-llm-added');
});

const ctr = async loc => { const b = await loc.first().boundingBox(); return b && { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
const edgeIds = () => edges().evaluateAll(e => e.map(x => x.getAttribute('data-id')));
let newId;
await step(10, 'TMS 2031: draw an edge from the new node to General, save, reload: edge persists', async () => {
  // Refund -> General: both exist in the fixture, so the drag always starts and ends on real handles. (A node added in
  // step 9 sits at a different spot on every load and its drag ended on empty canvas in 2 of 3 runs.)
  newId = 'Refund';
  // stay on this page: step 9 left an unsaved LLM node, and reloading would raise the browser's leave-page prompt
  await page.getByRole('button', { name: /Close node panel/ }).click({ timeout: 5000 }).catch(() => {}); await wait(600);
  const src = await ctr(page.locator(`.react-flow__node[data-id="${newId}"] .react-flow__handle.source`));
  const tgt = await ctr(page.locator('.react-flow__node[data-id="General"] .react-flow__handle.target'));
  await page.mouse.move(src.x, src.y); await page.mouse.down();
  await page.mouse.move((src.x + tgt.x) / 2, (src.y + tgt.y) / 2, { steps: 10 }); await page.mouse.move(tgt.x, tgt.y, { steps: 10 }); await page.mouse.up();
  await wait(1200);
  let ids = await edgeIds();
  info('edges after drag', ids);
  await expect(`an edge ${newId} -> General is drawn`, ids.some(i => i.startsWith(`xy-edge__${newId}`) && /General/.test(i)), ids);
  await shot('10-edge-added');
  await page.getByRole('button', { name: 'Save', exact: true }).click(); await wait(3000);
  await openApp(`pipelines/all/${canvas.id}`, nodes().first()); await wait(1500);
  ids = await edgeIds();
  await expect('after save and reload the edge to General is still there', ids.some(i => i === `xy-edge__${newId}---General`), ids);
});

await step(11, 'TMS 2032: select the edge, delete it, confirm, save, reload: edge gone', async () => {
  const pt = await page.evaluate(id => { const e = [...document.querySelectorAll('.react-flow__edge')].find(x => x.getAttribute('data-id') === `xy-edge__${id}---General`); const p = e.querySelector('path'); const L = p.getTotalLength(); const q = p.getPointAtLength(L * 0.3); const m = p.getScreenCTM(); return { x: q.x * m.a + q.y * m.c + m.e, y: q.x * m.b + q.y * m.d + m.f }; }, newId);
  await page.mouse.click(pt.x, pt.y); await wait(600);
  await shot('11-edge-selected');
  await page.keyboard.press('Delete'); await wait(900);
  const dlg = (await page.locator('[role=dialog]').allInnerTexts()).join(' | ');
  info('delete dialog', dlg);
  await expect('a delete confirmation appears', dlg.length > 0, dlg);
  await page.getByRole('button', { name: /^(Remove|Delete)$/ }).first().click(); await wait(1000);
  let ids = await edgeIds();
  await expect('the edge to General is removed from the canvas', !ids.includes(`xy-edge__${newId}---General`), ids);
  await page.getByRole('button', { name: 'Save', exact: true }).click(); await wait(3000);
  await openApp(`pipelines/all/${canvas.id}`, nodes().first()); await wait(1500);
  ids = await edgeIds();
  await expect('after save and reload the edge to General stays removed', !ids.includes(`xy-edge__${newId}---General`), ids);
});

await step(12, 'TMS 1331: typing { in the Router condition shows no variable dropdown', async () => {
  await openNode('Route');
  const f = page.getByRole('textbox', { name: 'Condition', exact: true }).first();
  await f.click(); await page.keyboard.press('Control+End'); await page.keyboard.type('{', { delay: 80 }); await wait(1200);
  const pop = await page.locator('[role=listbox],[role=menu],[role=option],.MuiAutocomplete-popper').count();
  await expect('no dropdown appears', pop === 0, pop);
  await expect('the brace is typed literally', (await f.inputValue()).endsWith('{'), (await f.inputValue()).slice(-20));
  await shot('12-router-brace');
  await page.keyboard.press('Backspace');
});
