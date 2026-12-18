// UJ-PIPELINE-009 — Edit a pipeline in YAML and keep the Flow view in sync · journey doc journeys/pipeline/UJ-PIPELINE-009-yaml-view-sync.md · run: ./run.sh UJ-PIPELINE-009
// SPEC j9-yaml-view-sync — YAML view and two-way sync of the pipeline editor (UJ-PIPELINE-009)
// Journey:  JOURNEYS.md J9 · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj9 RUN_PID=20 ./run.sh 9     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
// Needs:    a project where the QA user can create pipelines and the model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: five pipelines created in step 0 with fresh() names, node ids WITHOUT spaces (NG refuses spaces, #2930):
//             QA5-J9-yaml-<stamp>  Step1 (llm) -> Step2 (llm), state has out2      (cases 2026-2029, 0860, 2067, 2068)
//             QA5-J9-int-<stamp>   Code_1 -> Printer_1                              (2047, Code node)
//             QA5-J9-int2-<stamp>  Prep_1 (state modifier) -> Printer_1             (2047, resume after interrupt)
//             QA5-J9-hist-<stamp>  one LLM node                                     (0825)
//             QA5-J9-node-<stamp>  LLM_1 -> Printer_1 -> Printer_2                   (4716, 4717; a Code node cannot be created on NG now, 422 no code sandbox)
// Cases covered, in plan order (each expectation = dev's behaviour, from work/J9/table.md):
//   1 ELITEA-2026  2 ELITEA-2027  3 ELITEA-2028  4 ELITEA-2029  5 ELITEA-0860  6 ELITEA-2067
//   7 ELITEA-2068  8 ELITEA-2047  9 ELITEA-0825  10 ELITEA-4716  11 ELITEA-4717
// Not run / not in the spec: none (all 11 ran on NG). Not asserted on purpose: YAML key order and quoting, the
//   toggle label "YAML" vs "Yaml", NG's pre-seeded starter node, NG-only node types (user-call rows 11-16).
// Known (filed in elitea-ng/elitea-platform 2026-12-15):
//   D1 = #3780  a pipeline with a Code node is refused at run ("Configuration type is not supported")
//   D2 = #3781  Continue after a static interrupt is refused
//   D3 = #3784  Discard leaves the editor (and the footer button is "Cancel", dev "Discard")
//   D4 = #3784  no in-editor run chip / history icon
//   D5 = #3785  invalid node YAML: no "Invalid node YAML" dialog, other messages, Save enabled, no Ctrl+H
//   D6 = #3785  Copy YAML shows no "copied" notice
//   D7 = #3790  Save enabled on a clean pipeline (also journey 8)
//   D8 = #3785 (user-call row 9)  no `structured_output: false` line in the YAML
//   D9 = #2930  node ids with a space (TMS "Code 1" / "Printer 1") are refused (closed 2026; re-run 2026-12-17 checks it with fixture `sp`)
//   RE-RUN 2026-12-17: D1/D2 fixed by #3848 (expect not reproduced); D3 = owner by design (stays tagged, accepted); D4 = open #3894.
//   Step 8 now also resumes with Continue and runs the TMS interrupt_before half (see work/J9/rerun-notes.md).
// Evidence: evidence/j9-<VERDICT>.webm (whole journey) · evidence/j9-<step>.png (one per step) · evidence/j9.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = plan cases, same order; every expect() reads the UI (text,
// control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged { defect: 'Dn' }.

const HEAD = `state:
  input:
    type: str
  messages:
    type: list
`;
const llm = (id, nxt, out = 'messages') => `  - id: ${id}
    type: llm
    input:
      - input
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one short line.'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output:
      - ${out}
    transition: ${nxt}
`;
const printer = (id, nxt, txt = 'done') => `  - id: ${id}
    type: printer
    input_mapping:
      printer:
        type: fixed
        value: '${txt}'
    transition: ${nxt}
`;
const code = (id, nxt) => `  - id: ${id}
    type: code
    code:
      type: fixed
      value: |-
        print('code ran')
    transition: ${nxt}
`;
const YAMLS = {
  yaml: HEAD + '  out2:\n    type: str\nentry_point: Step1\nnodes:\n' + llm('Step1', 'Step2') + llm('Step2', 'END', 'out2'),
  int: HEAD + 'entry_point: Code_1\nnodes:\n' + code('Code_1', 'Printer_1') + printer('Printer_1', 'END', 'printer ran'),
  int2: 'state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\ninterrupt_after:\n  - Prep_1\nentry_point: Prep_1\nnodes:\n' +
    "  - id: Prep_1\n    type: state_modifier\n    template: 'QA5 {{ input|trim|upper }}'\n    input: [input]\n    output: [topic]\n    transition: Printer_1\n" +
    printer('Printer_1', 'END', 'printer ran'),
  hist: HEAD + 'entry_point: Step1\nnodes:\n' + llm('Step1', 'END'),
  node: HEAD + 'entry_point: LLM_1\nnodes:\n' + llm('LLM_1', 'Printer_1') + printer('Printer_1', 'Printer_2') + printer('Printer_2', 'END', 'second'),
  sp: 'state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\ninterrupt_after:\n  - Prep 1\nentry_point: Prep 1\nnodes:\n' +
    "  - id: Prep 1\n    type: state_modifier\n    template: 'QA5 {{ input|trim|upper }}'\n    input: [input]\n    output: [topic]\n    transition: Printer 1\n" +
    printer('Printer 1', 'END', 'printer ran'),
};
const body = (name, y) => ({
  name, description: 'QA5 UJ-PIPELINE-009 fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const P = {};
page.on('dialog', async d => { await d.accept().catch(() => {}); });
// NG asks "leave site?" on navigation with unsaved edits: block its beforeunload listener on every new document
await page.addInitScript(() => { window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), true); });

// ---- helpers (locators found in work/J9/s/*.js probes) ----------------------------------------
const L = {
  save: () => page.getByTestId('pipeline-save-button'),
  flowBtn: () => page.getByRole('button', { name: 'Flow', exact: true }),
  yamlBtn: () => page.getByRole('button', { name: 'YAML', exact: true }),
  card: id => page.getByTestId(`pipeline-node-v2-card-${id.toLowerCase().replace(/_/g, '-')}`),
  cm: () => page.locator('[data-testid="pipeline-yaml-editor"] .cm-content').first(),
  panel: () => page.getByTestId('pipeline-node-panel'),
  ptoggle: n => page.getByTestId('pipeline-node-panel-view-toggle').locator('button').nth(n),
  pcm: () => page.getByTestId('pipeline-node-panel').locator('.cm-content'),
};
const open = async (key, ready) => {
  await page.evaluate(() => { window.onbeforeunload = null; window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), true); }).catch(() => {});
  await openApp(`pipelines/all/${P[key].id}`, ready || page.locator('.react-flow__node').first());
  await page.getByRole('button', { name: 'Got it' }).click({ timeout: 800 }).catch(() => {});
  await page.getByTestId('platform-banner-close').click({ timeout: 800 }).catch(() => {});
  await wait(1500);
};
const toYaml = async () => { await L.yamlBtn().click(); await L.cm().waitFor({ timeout: 15000 }); await wait(800); };
const toFlow = async () => { await L.flowBtn().click(); await wait(1500); };
// whole page YAML through the editor's own Copy button (CodeMirror virtualises its lines)
async function readYaml() {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.getByTestId('pipeline-yaml-copy-button').first().click();
  await wait(600);
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, '');
}
// replace the whole text of the CodeMirror line that matches rx
async function editLine(cm, rx, text) {
  const l = cm.locator('.cm-line', { hasText: rx }).first();
  await l.click({ force: true });
  await page.keyboard.press('End'); await page.keyboard.down('Shift'); await page.keyboard.press('Home'); await page.keyboard.press('Home'); await page.keyboard.up('Shift');
  await page.keyboard.type(text); await wait(1500);
}
const nodeCount = () => page.locator('.react-flow__node').count();
const errs = () => page.locator('[role=alert],.Mui-error,.MuiFormHelperText-root,.MuiAlert-message').allInnerTexts();
const openNode = async id => { await L.card(id).click({ force: true }); await L.panel().waitFor({ timeout: 15000 }); await wait(800); };
const closePanel = async () => { await page.locator('[data-testid="pipeline-node-panel-header"] button').last().click({ timeout: 5000 }).catch(() => {}); await wait(800); };
const chatOf = async key => {
  await open(key, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
};

await step(0, 'Seed fixtures (API)', async () => {
  for (const k of Object.keys(YAMLS)) {
    try { P[k] = await fixture('pipeline', { list: list + `&query=QA5-J9-${k}`, create, body: body(fresh(`QA5-J9-${k}`), YAMLS[k]) }); }
    catch (e) { if (!['sp', 'int'].includes(k)) throw e; await note(`${k}-fixture-refused`, String(e).slice(0, 400)); }
  }
  await note('fixtures', fixtures);
  await expect('a pipeline with a Code node can be created (dev: yes, Python sandbox)', !!P.int, P.int ? 'created' : 'refused: no code sandbox on this deployment', { defect: 'D1' });
  await expect('a pipeline whose node ids contain a space ("Prep 1") can be created', !!P.sp, P.sp ? 'created' : 'refused', { defect: 'D9' });
});

await step(1, 'ELITEA-2026 YAML editor view: line numbers, keywords, copy button', async () => {
  await open('yaml');
  await expect('Flow view is the default and shows the nodes', (await nodeCount()) >= 2, await nodeCount());
  await expect('Save is disabled on a clean pipeline', await L.save().isDisabled().catch(() => false), 'save button', { defect: 'D7' });
  await toYaml();
  await expect('the YAML editor shows line numbers', (await page.locator('.cm-lineNumbers').count()) > 0, 'cm-lineNumbers');
  const t = await L.cm().innerText();
  await expect('YAML shows state, entry_point and nodes', ['state', 'entry_point', 'nodes'].every(k => t.includes(k)), t.slice(0, 200));
  await expect('a copy button is visible', await page.getByTestId('pipeline-yaml-copy-button').first().isVisible(), 'copy button');
  const y = await readYaml();
  await expect('the clipboard holds the YAML', /entry_point: Step1/.test(y), y.slice(0, 120));
  await expect('a "copied" notice appears', await waitText(/cop(ied|y).*clipboard|^copied/i, 2500), await page.evaluate(() => document.body.innerText.slice(0, 0)), { defect: 'D6' });
  await shot('1-yaml', page.locator('main'));
});

await step(2, 'ELITEA-2027 node configuration via YAML', async () => {
  await open('yaml');
  await toYaml();
  const y = await readYaml();
  await expect('the LLM node has system and task', /system:\s*\n\s*type: fixed/.test(y) && /task:\s*\n\s*type: fstring/.test(y), y.slice(0, 300));
  await expect('chat_history is fixed []', /chat_history:\s*\n\s*type: fixed\s*\n\s*value: \[\]/.test(y), y.slice(0, 300));
  await expect('the output is listed', /output:\s*\n\s*- messages/.test(y), y.slice(0, 300));
  await expect('the node carries structured_output: false', /structured_output: false/.test(y), y.slice(0, 300), { defect: 'D8' });
});

await step(3, 'ELITEA-2028 YAML to Flow sync', async () => {
  await open('yaml');
  await toYaml();
  const before = await nodeCount();
  await editLine(L.cm(), /transition: Step2/, '    transition: END');
  await toFlow();
  await expect('Flow still shows both nodes', (await nodeCount()) >= before, await nodeCount());
  await toYaml();
  const y = await readYaml();
  await expect('Step1 now transitions to END after the round trip', /id: Step1[\s\S]*?transition: END/.test(y), y.slice(0, 400));
  await expect('Save is enabled after the edit', !(await L.save().isDisabled()), 'save button');
});

await step(4, 'ELITEA-2029 Flow to YAML sync', async () => {
  await open('yaml');
  const before = await nodeCount();
  await page.getByRole('button', { name: 'Add node' }).click();
  await wait(600);
  await page.getByRole('menuitem', { name: /^LLM$/ }).first().click();
  await wait(1500);
  await expect('a new node appears on the canvas', (await nodeCount()) === before + 1, await nodeCount());
  await toYaml();
  const y = await readYaml();
  await expect('the new LLM node is in the YAML', (y.match(/type: llm/g) || []).length === 3, (y.match(/type: llm/g) || []).length);
  await toFlow();
  await expect('the node is still on the canvas after switching back', (await nodeCount()) === before + 1, await nodeCount());
});

await step(5, 'ELITEA-0860 YAML view round-trip, rename, Discard', async () => {
  await open('yaml');
  const n0 = await nodeCount();
  for (let i = 0; i < 2; i++) { await toYaml(); await toFlow(); }
  await expect('two round trips keep the node count', (await nodeCount()) === n0, await nodeCount());
  const nm = page.getByTestId('agent-name-input');
  const inp = (await nm.first().evaluate(x => x.tagName === 'INPUT')) ? nm.first() : nm.locator('input,textarea').first();
  const orig = await inp.inputValue();
  await inp.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('autotest_changed_name'); await wait(500);
  await expect('the footer has a Discard button', (await page.getByRole('button', { name: 'Discard', exact: true }).count()) > 0, await page.getByRole('button').allInnerTexts(), { defect: 'D3' });
  await page.getByRole('button', { name: /^(Discard|Cancel)$/ }).last().click();
  await wait(800);
  const dlg = page.locator('[role=dialog]').first();
  await expect('a dialog asks to confirm the discard', /discard/i.test(await dlg.innerText().catch(() => '')), await dlg.innerText().catch(() => 'no dialog'));
  await dlg.getByRole('button', { name: 'Discard', exact: true }).click();
  await wait(2500);
  await expect('the editor stays open after Discard', page.url().includes(`/pipelines/all/${P.yaml.id}`), page.url(), { defect: 'D3' });
  const back = await inp.inputValue({ timeout: 4000 }).catch(() => '(editor closed)');
  await expect('the name is back to the saved value', back === orig, back, { defect: 'D3' });
});

await step(6, 'ELITEA-2067 YAML edit and save', async () => {
  await open('yaml');
  await toYaml();
  const l = L.cm().locator('.cm-line', { hasText: '- messages' }).first();
  await l.click({ force: true }); await page.keyboard.press('End');
  for (let i = 0; i < 8; i++) await page.keyboard.press('Backspace');
  await page.keyboard.type('out2'); await wait(1500);
  await toFlow();
  await expect('Flow still shows both nodes after the YAML edit', (await nodeCount()) >= 2, await nodeCount());
  await toYaml();
  await expect('the YAML keeps the edited output name', /output:\s*\n\s*- out2/.test(await readYaml()), 'yaml');
  await toFlow();
  await L.save().click(); await wait(4000);
  await open('yaml');
  await toYaml();
  await expect('the edit persists after reload', /output:\s*\n\s*- out2/.test(await readYaml()), 'yaml after reload');
  await expect('Save is disabled after saving', await L.save().isDisabled().catch(() => false), 'save button', { defect: 'D7' });
});

await step(7, 'ELITEA-2068 YAML invalid syntax', async () => {
  await open('yaml');
  await toYaml();
  const l = L.cm().locator('.cm-line', { hasText: 'entry_point:' }).first();
  await l.click({ force: true }); await page.keyboard.press('Home'); await page.keyboard.type('bad: [unclosed\n'); await wait(1500);
  const e = await errs();
  await expect('an error about the YAML is shown', e.length > 0 || (await waitText(/yaml|parse|cannot be saved/i, 3000)), e.join(' | '));
  await toFlow();
  await expect('Flow still shows the two nodes', (await nodeCount()) >= 2, await nodeCount());
  await shot('7-flow', page.locator('main'));
});

await step(8, 'ELITEA-2047 interrupt before/after in YAML', async () => {
  if (P.int) {
    // (a) interrupt_after typed into the page YAML of the Code pipeline: edge label, pause after Code_1
    await open('int');
    await toYaml();
    await editLine(L.cm(), /entry_point:/, 'entry_point: Code_1\ninterrupt_after: [Code_1]');
    await L.save().click(); await wait(4000);
    await toFlow();
    await expect('the edge after Code_1 is labelled "interrupt"', await waitText(/interrupt/i, 8000), 'edge label');
    await chatOf('int');
    await send('go');
    const ok = await waitText(/pipeline paused|paused at/i, 90000);
    await expect('the run pauses after Code_1', ok, (await lastReply()).text.slice(0, 200), { defect: 'D1' });
    await expect('the run is not refused', !/Request refused|not supported/i.test((await lastReply()).text), (await lastReply()).text.slice(0, 200), { defect: 'D1' });
    await shot('8-code-run', await lastMessage());
  }
  // (b) the same interrupt on a graph without a Code node: pause works, resume must run the Printer
  await chatOf('int2');
  await send('go');
  await expect('the run pauses at the interrupt', await waitText(/pipeline paused|paused at/i, 90000), (await lastReply()).text.slice(0, 200));
  await page.getByRole('button', { name: 'Continue' }).first().click();
  await expect('Continue runs the Printer', await waitText(/printer ran/i, 60000), (await lastReply()).text.slice(0, 200), { defect: 'D2' });
  await shot('8-resume', await lastMessage());
  // (c) TMS steps 7-11 on the Code-free graph: replace interrupt_after by interrupt_before: [Printer_1]
  await open('int2');
  await toYaml();
  { // NG saves interrupt_after as a block list: delete the item line (typing '' removes nothing, so Backspace)
    const it = L.cm().locator('.cm-line', { hasText: /^\s*- Prep_1\s*$/ }).first();
    await it.click({ force: true });
    await page.keyboard.press('End'); await page.keyboard.down('Shift'); await page.keyboard.press('Home'); await page.keyboard.press('Home'); await page.keyboard.up('Shift');
    await page.keyboard.press('Backspace'); await page.keyboard.press('Backspace'); await wait(800);
  }
  await editLine(L.cm(), /interrupt_after/, 'interrupt_before: [Printer_1]');
  await L.save().click(); await wait(4000);
  await chatOf('int2');
  await send('go');
  await expect('the run pauses before Printer_1', await waitText(/pipeline paused|paused at/i, 90000), (await lastReply()).text.slice(0, 200));
  await expect('Printer_1 has not run yet', !/printer ran/i.test((await lastReply()).text), (await lastReply()).text.slice(0, 200));
  await page.getByRole('button', { name: 'Continue' }).first().click().catch(() => {});
  await expect('Continue runs Printer_1', await waitText(/printer ran/i, 60000), (await lastReply()).text.slice(0, 200), { defect: 'D2' });
  await shot('8-before-resume', await lastMessage());
  await open('int2');
  await toYaml();
  await expect('interrupt_before persists after reload', /interrupt_before/.test(await readYaml()), 'yaml after reload');
  // (d) #2930: the TMS ids with a space ("Prep 1", "Printer 1") must be accepted and run
  if (P.sp) {
    await open('sp');
    await toYaml();
    const bad = await waitText(/legal node id|cannot be saved|legal node identifier/i, 3000);
    await expect('node ids with a space are accepted (no "cannot be saved" banner)', !bad, bad ? 'refusal banner shown' : 'no banner', { defect: 'D9' });
    await shot('8-space-ids', page.locator('main'));
  }
});

await step(9, 'ELITEA-0825 run chip and History icon in Flow and YAML', async () => {
  await open('hist');
  await expect('a canvas History icon is visible in Flow', await page.getByTestId('pipeline-history-tab').isVisible().catch(() => false), 'pipeline-history-tab', { defect: 'D4' });
  await expect('a "Run N details" chip is visible in Flow', await page.getByText(/Run \d+ details/).first().isVisible().catch(() => false), 'run chip', { defect: 'D4' });
  await expect('the editor has an in-page test panel button', await page.getByRole('button', { name: /Test Pipeline/ }).first().isVisible().catch(() => false), await page.getByRole('button').allInnerTexts(), { defect: 'D4' });
  await shot('9-flow', page.locator('main'));
});

await step(10, 'ELITEA-4716 node YAML view: scope and two-way sync', async () => {
  await open('node');
  await openNode('LLM_1');
  await expect('the panel header offers Flow view and YAML view', (await page.getByTestId('pipeline-node-panel-view-toggle').locator('button').count()) === 2, 'toggle');
  await L.ptoggle(1).click(); await wait(1200);
  const n = await L.pcm().innerText();
  await expect('the node YAML holds only LLM_1 (no state, entry_point, other nodes)', /id: LLM_1/.test(n) && !/entry_point|Printer_1\s*\n\s*type/.test(n) && !/^state:/m.test(n), n.slice(0, 300));
  await editLine(L.pcm(), /value: '\{input\}'/, "    value: Summarize the input");
  await editLine(L.pcm(), /^transition:/, 'transition: Printer_2');
  await L.ptoggle(0).click(); await wait(1200);
  const vals = await L.panel().locator('input,textarea').evaluateAll(e => e.map(x => x.value));
  await expect('Flow shows the new task value', vals.includes('Summarize the input'), vals.join(' | ').slice(0, 300));
  await vals.length;
  const sys = L.panel().locator('input[value="Reply with one short line."],textarea').first();
  await sys.fill('Be terse QA5'); await wait(800);
  await L.ptoggle(1).click(); await wait(1200);
  await expect('the System edit shows in the node YAML', /Be terse QA5/.test(await L.pcm().innerText()), (await L.pcm().innerText()).slice(0, 300));
  await editLine(L.pcm(), /^transition:/, 'transition: Printer_2\ncustom_note: keep_me');
  await closePanel();
  await toYaml();
  const y = await readYaml();
  await expect('the page YAML has the edits: task, transition Printer_2, custom_note', /Summarize the input/.test(y) && /id: LLM_1[\s\S]*?transition: Printer_2/.test(y) && /custom_note: keep_me/.test(y), y.slice(0, 500));
  await toFlow();
  await L.save().click(); await wait(4000);
  await open('node');
  await openNode('LLM_1');
  await L.ptoggle(1).click(); await wait(1200);
  await expect('custom_note and the edits persist after save and reload', /custom_note: keep_me/.test(await L.pcm().innerText()) && /Summarize the input/.test(await L.pcm().innerText()), (await L.pcm().innerText()).slice(0, 300));
});

await step(11, 'ELITEA-4717 node YAML view: validation and invalid YAML', async () => {
  await open('node');
  await openNode('LLM_1');
  await L.ptoggle(1).click(); await wait(1200);
  await editLine(L.pcm(), /^id:/, 'id: Printer_1');
  await expect('a duplicate id shows "The name has been used by other nodes"', (await errs()).some(m => /name has been used by other nodes/i.test(m)), (await errs()).join(' | '));
  await editLine(L.pcm(), /^id:/, 'id: ');
  await expect('an empty id shows "Name is required"', (await errs()).some(m => /^Name is required/i.test(m)), (await errs()).join(' | '), { defect: 'D5' });
  await editLine(L.pcm(), /^id:/, 'id: LLM_1');
  await editLine(L.pcm(), /^type:/, 'type: code');
  await expect('changing the type shows "Node type can\'t be changed in the node YAML."', (await errs()).some(m => /Node type can't be changed in the node YAML/i.test(m)), (await errs()).join(' | '), { defect: 'D5' });
  await editLine(L.pcm(), /^type:/, 'type: llm');
  await editLine(L.pcm(), /^type:/, 'type: llm: : [');
  await expect('broken syntax shows an inline "Invalid YAML:" error', (await errs()).some(m => /^Invalid YAML:/i.test(m)), (await errs()).join(' | ').slice(0, 200), { defect: 'D5' });
  await expect('Save is disabled while the node YAML is invalid', await L.save().isDisabled().catch(() => false), 'save button', { defect: 'D5' });
  await L.ptoggle(0).click().catch(() => {}); await wait(1200);
  const dlg = page.locator('[role=dialog]').filter({ hasText: /Invalid node YAML/ });
  await expect('clicking Flow while invalid opens the "Invalid node YAML" dialog (Fix / Discard YAML Changes)', (await dlg.count()) === 1, await page.locator('[role=dialog]').allInnerTexts(), { defect: 'D5' });
  if ((await dlg.count()) === 1) {
    await dlg.getByRole('button', { name: 'Fix' }).click(); await wait(800);
    await expect('Fix closes the dialog and the error stays', (await dlg.count()) === 0 && (await errs()).length > 0, (await errs()).join(' | ').slice(0, 120), { defect: 'D5' });
    await closePanel();
    await dlg.getByRole('button', { name: /Discard YAML/i }).click(); await wait(1000);
    await expect('Discard YAML Changes reverts to the last valid YAML', (await dlg.count()) === 0, 'dialog closed', { defect: 'D5' });
  }
  await shot('11-invalid', page.locator('main'));
  // search / replace / copy, on a fresh valid panel
  await open('node');
  await openNode('LLM_1');
  await L.ptoggle(1).click(); await wait(1200);
  await L.pcm().locator('.cm-line').first().click({ force: true });
  await page.keyboard.press('Control+f'); await wait(600);
  await expect('Ctrl+F opens find in the node YAML', (await L.panel().locator('.cm-search').count()) > 0, 'cm-search');
  await page.keyboard.press('Escape'); await wait(300);
  await page.keyboard.press('Control+h'); await wait(600);
  await expect('Ctrl+H opens replace in the node YAML', (await L.panel().locator('.cm-search input[name=replace]').count()) > 0, 'cm-search replace', { defect: 'D5' });
  await page.keyboard.press('Escape'); await wait(300);
  await L.panel().getByTestId('pipeline-yaml-copy-button').click();
  await expect('Copy shows a "Copied" notice', await waitText(/^Copied$/m, 2500), 'toast', { defect: 'D6' });
});
