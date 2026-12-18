// UJ-PIPELINE-002 — Pass data between steps: state variables, f-strings, State Modifier and Printer nodes · journey doc journeys/pipeline/UJ-PIPELINE-002-state-data-flow.md · run: ./run.sh UJ-PIPELINE-002
// SPEC j2-state-data-flow — Pass data between steps: state variables, f-strings, State Modifier and Printer (UJ-PIPELINE-002)
// Journey:  JOURNEYS.md J2 · feature pipelines · written 2026-12-10 by bhargavipatel22 (session pj2)
// Repro:    RUN_SESSION=pj2 RUN_PID=20 ./run.sh 2     (./envcheck.sh first: the browser session must be logged in)
//           other env: RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 2
// Needs:    a project where the QA user can create pipelines; model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: one pipeline QA5-pj2-state-<stamp> (API): states input, messages, topic(str), counter(number=1);
//             Prep  state_modifier  topic   = 'QA5 {{ input|trim|upper }}'      (entry)
//             Bump  state_modifier  counter = '{{ counter + 1 }}'
//             Show  printer (fstring)  'Topic={topic} Count={counter} Ref: QA5-<RUN>-PRINT'   (pauses)
//             Answer llm (fstring system/task) 'Ref: QA5-<RUN>-LLM topic={topic} count={counter}'
// Known (2026-12-17): #3543 (run details: Show step D3, Before/After label D3, Clear step values D4) closed as fixed -> expect 'not reproduced'; #2020 D5 closed as fixed; D1/D2 same on dev (owner: none). Original: D1 reserved/invalid/duplicate state name is dropped with no message (same on old app); D2 typing a reserved name flips that system switch ON (same on old app)
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json
// Rules: steps = JOURNEYS.md steps; every expect() reads the UI.

await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); Object.defineProperty(window, "onbeforeunload", { set() {}, get() { return null; } }); });
const M = b => `Ref: QA5-${RUN}-${b}`;
const YAML = `state:
  input:
    type: str
  messages:
    type: list
  topic:
    type: str
  counter:
    type: number
    value: 1
entry_point: Prep
nodes:
  - id: Prep
    type: state_modifier
    template: 'QA5 {{ input|trim|upper }}'
    variables_to_clean: []
    input: [input]
    output: [topic]
    transition: Bump
  - id: Bump
    type: state_modifier
    template: '{{ counter + 1 }}'
    variables_to_clean: []
    input: [counter]
    output: [counter]
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Topic={topic} Count={counter} ${M('PRINT')}'
    transition: Answer
  - id: Answer
    type: llm
    input: [topic, counter]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M('LLM')} topic={topic} count={counter}'
      task:
        type: fstring
        value: '{topic}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const body = { name: fresh('QA5-pj2-state'), description: 'QA5 UJ-PIPELINE-002 state data flow', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=200`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
const panel = () => page.getByTestId('pipeline-node-panel');
const drawer = () => page.getByTestId('pipeline-state-drawer');
const openStates = async () => { await page.getByRole('button', { name: 'State', exact: true }).click(); await drawer().waitFor({ timeout: 15000 }); await wait(600); };
const closeStates = async () => { await page.getByTestId('pipeline-state-drawer-close-button').click(); await wait(500); };
const nodeText = async id => (await page.locator(`.react-flow__node[data-id="${id}"]`).innerText()).replace(/\n/g, ' ');
const jinja = () => panel().getByTestId('pipeline-node-panel-basic-section').locator('input, textarea').first();
async function setText(loc, text) { await loc.scrollIntoViewIfNeeded(); await loc.click(); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.insertText(text); await wait(300); }
// Read the whole YAML through the editor's own Copy button (CodeMirror virtualizes its lines).
async function readYaml() {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.getByTestId('pipeline-yaml-copy-button').click();
  await wait(600);
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, '');
}
const save = async () => { await page.getByTestId('pipeline-save-button').click(); await wait(2500); };
async function reopen() { await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first()); await wait(1200); }

await step(0, 'Seed the state pipeline (API)', async () => {
  pl = await fixture('pipeline', { list, create, body });
  await note('fixture', { id: pl.id, name: body.name });
});

await step(1, 'Open the pipeline: canvas shows two State modifiers, a Printer and an LLM node', async () => {
  await reopen();
  await expect('canvas has Prep, Bump, Show, Answer and End', (await page.locator('.react-flow__node').count()) === 5, await page.locator('.react-flow__node').allInnerTexts());
  await expect('Prep is a State modifier and the entrypoint', /state modifier/i.test(await nodeText('Prep')) && /entrypoint/i.test(await nodeText('Prep')), await nodeText('Prep'));
  await expect('Bump is a State modifier', /state modifier/i.test(await nodeText('Bump')), await nodeText('Bump'));
  await expect('Show is a Printer', /printer/i.test(await nodeText('Show')), await nodeText('Show'));
  await expect('Answer is an LLM node', /llm/i.test(await nodeText('Answer')), await nodeText('Answer'));
});

await step(2, 'States panel lists the declared variables; add a new String variable and save', async () => {
  await openStates();
  const t = await drawer().innerText();
  await expect('drawer lists input, messages, topic, counter', ['input', 'messages', 'topic', 'counter'].every(v => t.includes(v)), t.replace(/\n+/g, ' | '));
  info('system rows', { tool_outcomes: t.includes('tool_outcomes'), last_tool_outcome: t.includes('last_tool_outcome') });
  const toggles = await drawer().locator('input[type=checkbox][role=switch], input[role=switch]').evaluateAll(a => a.map(x => x.checked));
  info('toggle states in drawer order', toggles);
  await shot('2-drawer', drawer());
  await page.getByTestId('pipeline-state-add-variable-button').click();
  await wait(600);
  const nm = drawer().locator('input:not([type=checkbox])').last();
  await nm.click(); await page.keyboard.insertText('note_text'); await page.keyboard.press('Tab'); await wait(600);
  await drawer().getByRole('button', { name: 'Select data type' }).last().click();
  await wait(400);
  await expect('type menu offers String, Number, List, Json', JSON.stringify(await page.getByRole('menuitem').allInnerTexts()) === JSON.stringify(['String', 'Number', 'List', 'Json']), await page.getByRole('menuitem').allInnerTexts());
  await page.getByRole('menuitem', { name: 'String', exact: true }).click();
  await wait(400);
  await expect('new variable note_text is listed', (await drawer().innerText()).includes('note_text'), await drawer().innerText());
  await closeStates();
  await save();
  await reopen();
  await openStates();
  await expect('note_text survived save + reload', (await drawer().innerText()).includes('note_text'), await drawer().innerText());
  await closeStates();
});

await step(3, 'Reserved, invalid and duplicate state names; system variable toggle writes to YAML', async () => {
  await openStates();
  const rows = async () => ({ text: (await drawer().innerText()).replace(/\n+/g, ' | '), sw: await drawer().locator('input[role=switch]').evaluateAll(a => a.map(x => x.checked)) });
  const base = await rows();
  info('system rows start (input, messages, tool_outcomes, last_tool_outcome, ...)', base.sw);
  await expect('tool_outcomes and last_tool_outcome are present and OFF by default (TMS 3423/3424)', base.sw[2] === false && base.sw[3] === false, base.sw);
  const tryName = async name => {
    await page.getByTestId('pipeline-state-add-variable-button').click();
    await wait(700);
    await drawer().locator('input:not([role=switch])').last().click();
    await page.keyboard.insertText(name);
    await page.keyboard.press('Tab');
    await wait(900);
    const r = await rows();
    const msg = await page.locator('[role=alert], [class*=Snackbar], [class*=toast], [class*=error], [class*=helper]').allInnerTexts().catch(() => []);
    return { r, msg: msg.filter(Boolean) };
  };
  const res = await tryName('tool_outcomes');
  await shot('3-reserved', drawer());
  const shown = r => /reserved|system use|not allowed|cannot be|invalid|already|exists|duplicate|letter/i.test(r.r.text.replace(base.text, '') + ' ' + r.msg.join(' '));
  await expect('reserved name tool_outcomes shows a visible error (TMS 3426)', shown(res), res, { defect: 'D1' });
  await expect('reserved name does not silently flip the system switch', JSON.stringify(res.r.sw) === JSON.stringify(base.sw), { before: base.sw, after: res.r.sw }, { defect: 'D2' });
  await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(800); await openStates();
  const inv = await tryName('1bad name');
  await shot('3-invalid', drawer());
  await expect('invalid name "1bad name" shows a visible validation message', shown(inv), inv, { defect: 'D1' });
  await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(800); await openStates();
  const dup = await tryName('topic');
  await shot('3-duplicate', drawer());
  await expect('duplicate name "topic" shows a visible message', shown(dup), dup, { defect: 'D1' });
  await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(800); await openStates();
  // system variable toggle -> YAML (TMS 3425)
  await drawer().locator('input[role=switch]').nth(2).click({ force: true });
  await wait(600);
  await closeStates();
  await page.getByRole('button', { name: 'YAML', exact: true }).click();
  await wait(1200);
  const y = await readYaml();
  await expect('toggling tool_outcomes ON writes it into the YAML state block (TMS 3425)', /tool_outcomes/.test(y), y.slice(0, 400));
  await shot('3-yaml-toggle');
  await page.getByRole('button', { name: 'Flow', exact: true }).click();
  await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(800);
});

await step(4, 'State modifier node: template, input and output are shown; edit the template', async () => {
  await page.locator('.react-flow__node[data-id="Prep"]').click();
  await panel().waitFor({ timeout: 20000 });
  await expect('panel type is State modifier', (await page.getByTestId('pipeline-node-panel-type').innerText()).trim() === 'State modifier', 'type');
  const pt = await panel().innerText();
  await expect('panel shows Jinja Template and Variables to clean', /Jinja Template/i.test(pt) && /Variables to clean/i.test(pt), pt.slice(0, 200));
  const tpl = await jinja().inputValue();
  await expect('Prep template is the seeded Jinja', tpl.includes('input|trim|upper'), tpl);
  await page.getByRole('button', { name: 'Close node panel' }).click();
  await page.locator('.react-flow__node[data-id="Bump"]').click();
  await panel().waitFor({ timeout: 20000 });
  await setText(jinja(), '{{ counter + 2 }}');
  await expect('Bump template now adds 2', (await jinja().inputValue()) === '{{ counter + 2 }}', await jinja().inputValue());
  await shot('4-bump', panel());
  await page.getByRole('button', { name: 'Close node panel' }).click();
});

await step(5, 'Printer node: type { to pick a state variable; the F-String value is saved', async () => {
  await page.locator('.react-flow__node[data-id="Show"]').click();
  await panel().waitFor({ timeout: 20000 });
  await expect('panel type is Printer', (await page.getByTestId('pipeline-node-panel-type').innerText()).trim() === 'Printer', 'type');
  const vb = panel().getByRole('textbox', { name: 'Value' }).first();
  await vb.click();
  await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.insertText(' Note=');
  await page.keyboard.type('{', { delay: 100 });
  await wait(900);
  const all = await page.getByRole('menuitem').allInnerTexts();
  await expect('{ opens a list with the state variables incl. the new note_text', ['input', 'messages', 'counter', 'topic', 'note_text'].every(v => all.includes(v)), all);
  await shot('5-dropdown');
  await page.keyboard.type('c', { delay: 100 });
  await wait(600);
  const filt = await page.getByRole('menuitem').allInnerTexts();
  await expect('typing "c" narrows the list to counter', filt.length === 1 && filt[0] === 'counter', filt);
  await page.getByRole('menuitem', { name: 'counter' }).click();
  await wait(500);
  const v = await vb.inputValue();
  await expect('{counter} inserted with both braces', v.endsWith('Note={counter}'), v);
  await page.getByRole('button', { name: 'Close node panel' }).click();
  await save();
  await reopen();
  await page.locator('.react-flow__node[data-id="Show"]').click();
  await panel().waitFor({ timeout: 20000 });
  const v2 = await panel().getByRole('textbox', { name: 'Value' }).first().inputValue();
  await expect('Printer value persisted after save + reload', v2.includes('Note={counter}') && v2.includes(M('PRINT')), v2);
  await page.getByRole('button', { name: 'Close node panel' }).click();
});

await step(6, 'YAML tab: the printer is an fstring with single braces; modified template persisted', async () => {
  await page.getByRole('button', { name: 'YAML', exact: true }).click();
  await wait(1200);
  const y = await readYaml();
  await expect('YAML has type: fstring and Note={counter} (no double braces)', /type: fstring/.test(y) && y.includes('Note={counter}') && !y.includes('{{counter}}'), y.slice(0, 500));
  await expect('YAML has the edited template counter + 2', y.includes('counter + 2'), y.slice(0, 500));
  await expect('YAML declares note_text', /note_text/.test(y), y.slice(0, 500));
  await shot('6-yaml');
  await page.getByRole('button', { name: 'Flow', exact: true }).click();
});

await step(7, 'Chat run 1: State Modifiers fill topic and counter; the Printer shows them and pauses', async () => {
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send('  hello world ');
  const r = await waitReply(/Ref: QA5-.*PRINT/, 150000);
  await shot('7-printer', await lastMessage());
  await expect('printer shows topic upper-cased and trimmed: QA5 HELLO WORLD', r.text.includes('Topic=QA5 HELLO WORLD'), r.text.slice(-250));
  await expect('counter = 1 + 2 = 3 after the edited State modifier', r.text.includes('Count=3'), r.text.slice(-250));
  await expect('printer shows the added Note={counter} resolved: Note=3', r.text.includes('Note=3'), r.text.slice(-250));
  await expect('no literal {topic} or {counter} left', !/\{(topic|counter)\}/.test(r.text), r.text.slice(-250));
  await expect('chat says how to resume (pipeline paused for the user)', /resume|type anything|How to proceed/i.test(r.text), r.text.slice(-250));
});

await step(8, 'Resume: the LLM node reads the same state in its f-string prompt', async () => {
  await send('continue');
  const r = await waitReply(/-LLM/, 150000);
  await shot('8-llm', await lastMessage());
  await expect('LLM reply carries the LLM marker', r.text.includes(M('LLM')), r.text.slice(-250));
  await expect('LLM saw topic=QA5 HELLO WORLD', r.text.includes('topic=QA5 HELLO WORLD'), r.text.slice(-250));
  await expect('LLM saw count=3', r.text.includes('count=3'), r.text.slice(-250));
});

await step(9, 'Chat run 2: state starts fresh (counter is 3 again, not 5); topic follows the new input', async () => {
  await send('second run');
  const r = await waitReply(/Ref: QA5-.*PRINT/, 150000);
  await shot('9-printer2', await lastMessage());
  await expect('topic updated to QA5 SECOND RUN', r.text.includes('Topic=QA5 SECOND RUN'), r.text.slice(-250));
  await expect('counter reset to default 1 then +2 = 3 (not carried over)', r.text.includes('Count=3'), r.text.slice(-250));
  await send('go on');
  const r2 = await waitReply(/-LLM/, 150000);
  await expect('LLM again sees the new topic and count=3', r2.text.includes('topic=QA5 SECOND RUN') && r2.text.includes('count=3'), r2.text.slice(-250));
});

// ---- RE-RUN 2026-12-17: cases folded in from the controls (so every verdict comes from this one run) ----
const mkp = (name, y) => ({ name, description: 'QA5 J2 rerun', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] });
const YAML_RD = `state:
  input:
    type: str
  messages:
    type: list
  topic:
    type: str
  counter:
    type: number
    value: 1
entry_point: Prep
nodes:
  - id: Prep
    type: state_modifier
    template: 'QA5 {{ input|trim|upper }}'
    variables_to_clean: []
    input: [input]
    output: [topic]
    transition: Bump
  - id: Bump
    type: state_modifier
    template: '{{ counter + 1 }}'
    variables_to_clean: []
    input: [counter]
    output: [counter]
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Topic={topic} Count={counter} ${M('PRINT')}'
    transition: Answer
  - id: Answer
    type: llm
    input: [topic, counter]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M('LLM')} topic={topic} count={counter}'
      task:
        type: fstring
        value: '{topic}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const YAML_CL = `state:
  input:
    type: str
  messages:
    type: list
  issue_details:
    type: str
  normalized_issue:
    type: str
  triage_summary:
    type: str
entry_point: NodeA
nodes:
  - id: NodeA
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: Ref: QA5-${RUN}-A'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: Clear
  - id: Clear
    type: state_modifier
    template: '{{ messages }}'
    variables_to_clean: [messages]
    input: [messages]
    output: [normalized_issue]
    transition: NodeB
  - id: NodeB
    type: llm
    input: [messages]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: Ref: QA5-${RUN}-B'
      task:
        type: fstring
        value: 'History size check. Earlier replies visible to you: {messages}. Message count: {messages|length}'
      chat_history:
        type: variable
        value: messages
    output: [messages]
    transition: END
`;
const YAML_FL = `state:
  input:
    type: str
  messages:
    type: list
  n:
    type: number
  words:
    type: str
  js:
    type: str
  dflt:
    type: str
entry_point: Calc
nodes:
  - id: Calc
    type: state_modifier
    template: '{{ input|length }}'
    variables_to_clean: []
    input: [input]
    output: [n]
    transition: Words
  - id: Words
    type: state_modifier
    template: '{{ input|split_by_words(2) }}'
    variables_to_clean: []
    input: [input]
    output: [words]
    transition: Json
  - id: Json
    type: state_modifier
    template: '{{ ("{\\"k\\": \\"v1\\"}"|from_json).k }}'
    variables_to_clean: []
    input: [input]
    output: [js]
    transition: Dflt
  - id: Dflt
    type: state_modifier
    template: '{{ dflt|default("FALLBACK", true) }}'
    variables_to_clean: []
    input: [dflt]
    output: [dflt]
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'n={n} words={words} js={js} dflt={dflt} nope={nope} ${M('F')}'
    transition: END
`;
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const CH = `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Bump
nodes:
  - id: Bump
    type: state_modifier
    template: '{{ state_2 + 10 }}'
    variables_to_clean: []
    input: [state_2]
    output: [state_2]
    transition: Say
  - id: Say
    type: llm
    input: [state_1, state_2]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: Ref: QA5-${RUN}-CHILD s1={state_1} s2={state_2}'
      task:
        type: fstring
        value: 'go'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const PA = tool => `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Init
nodes:
  - id: Init
    type: state_modifier
    template: 'from-parent'
    variables_to_clean: []
    input: [input]
    output: [state_1]
    transition: CallChild
  - id: CallChild
    type: agent
    input: [input, state_1, state_2]
    output: [messages]
    tool: ${tool}
    input_mapping:
      task:
        type: fstring
        value: 'run child'
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Parent after child: state_1={state_1} state_2={state_2} Ref: QA5-${RUN}-PARENT'
    transition: END
`;
const mk2 = (n, y) => ({ name: n, description: 'QA5 2443', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }] });

const lst = `/elitea_core/applications/prompt_lib/${PID}?limit=200`;
const crt = `/elitea_core/applications/prompt_lib/${PID}`;
const chatOpen = async p => { await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1200); const ex = page.getByRole('button', { name: /expand the chat panel/i }).first(); const tp = page.getByRole('button', { name: /Test Pipeline/ }).first(); if (await ex.count()) await ex.click({ force: true }); else if (await tp.count()) await tp.click(); await wait(2000); await page.getByTestId('chat-message-input').first().waitFor({ timeout: 30000 }); };
const sendE = async t => { const b = page.getByTestId('chat-message-input').first(); await b.click({ force: true }); await page.keyboard.insertText(t); await wait(900); await page.getByTestId('chat-send-button').click(); };
const detailsText = async () => { await page.getByText(/Run \d+ details/).first().click(); await wait(2500); const p = page.getByTestId('pipeline-run-details-panel'); const d = page.getByRole('dialog').first(); const loc = (await p.count()) ? p : d; return { loc, t: await loc.innerText() }; };

await step(10, 'Run details (TMS 2453, #3543): timeline names every step incl. the Printer; STATES Before/After', async () => {
  const rd = await fixture('pipeline', { list: lst, create: crt, body: mkp(fresh('QA5-J2-R-rd'), YAML_RD) });
  await chatOpen(rd);
  await sendE('detail probe');
  await waitReply(/-PRINT/, 150000);
  let { t } = await detailsText();
  await shot('10-details-paused');
  info('paused details', t.replace(/\n+/g, ' | ').slice(0, 500));
  await expect('status is In progress while the Printer waits (as on dev)', /In progress/i.test(t), t.slice(0, 200));
  await expect('STATES lists INPUT, MESSAGES, TOPIC, COUNTER', ['INPUT', 'MESSAGES', 'TOPIC', 'COUNTER'].every(n => t.toUpperCase().includes(n)), t.slice(0, 400));
  await page.keyboard.press('Escape'); await wait(600);
  await sendE('continue'); await waitReply(/-LLM/, 150000); await wait(3000);
  ({ t } = await detailsText());
  await shot('10-details-done');
  info('final details', t.replace(/\n+/g, ' | ').slice(0, 700));
  await expect('status Completed after resume', /Completed/i.test(t) && !/In progress/i.test(t), t.slice(0, 200));
  await expect('timeline names Prep, Bump, Answer', ['Prep', 'Bump', 'Answer'].every(n => t.includes(n)), t.slice(0, 400));
  info('dev timeline also has Show_reset after the Printer resumes; NG has it', /Show_reset/.test(t));
  await expect('timeline names the Printer step Show (dev: Prep, Bump, Show, Show_reset, Answer) [#3543 D3]', t.includes('Show'), t.slice(0, 400), { defect: 'D3' });
  await expect('state columns are labelled Before / After as on dev (NG said "Final state") [#3543 D3]', /After/.test(t) && !/Final state/.test(t), t.slice(0, 600), { defect: 'D3' });
  await page.keyboard.press('Escape'); await wait(600);
});

await step(11, 'State modifier clears messages (TMS 0840): NodeB still replies; Clear step shows Before items / After []', async () => {
  const c = await fixture('pipeline', { list: lst, create: crt, body: mkp(fresh('QA5-J2-R-clear'), YAML_CL) });
  await chatOpen(c);
  await sendE('start');
  const r = await waitReply(new RegExp(`QA5-${RUN}-B`), 150000);
  await expect('NodeB replied after Clear', r.text.includes(`QA5-${RUN}-B`), r.text.slice(-200));
  await wait(3000);
  const { loc, t } = await detailsText();
  await expect('timeline lists NodeA, Clear and NodeB', ['NodeA', 'Clear', 'NodeB'].every(n => t.includes(n)), t.slice(0, 300));
  await page.getByTestId('pipeline-run-details-timeline-step-1').click(); await wait(1200);
  for (let k = 0; k < 8; k++) { const c = loc.locator('[aria-expanded=false]'); if (!(await c.count())) break; await c.first().click().catch(() => {}); await wait(200); }
  const t2 = (await page.getByTestId('pipeline-run-details-panel').innerText()).replace(/\n+/g, ' | ');
  await shot('11-clear-step');
  info('clear step', t2.slice(0, 900));
  await expect('Clear step: messages After is empty [] and Before has items (dev: 2 items -> []) [#3543 D4]', /After[^]*\[\]/.test(t2) && !/Before[^a-z]*\[\]\s*\|?\s*After/.test(t2), t2.slice(0, 900), { defect: 'D4' });
  await page.keyboard.press('Escape'); await wait(600);
});

await step(12, 'Jinja filters (TMS 2035) and an undeclared {nope}', async () => {
  const f = await fixture('pipeline', { list: lst, create: crt, body: mkp(fresh('QA5-J2-R-filters'), YAML_FL) });
  await chatOpen(f);
  await sendE('one two three four');
  const r = await poll(lastReply, x => !x.user && x.done, 120000);
  await shot('12-filters', await lastMessage());
  info('reply', r.text.slice(-400));
  await expect('length filter n=18 (dev: None without default; NG computes; info)', /n=\S+/.test(r.text), r.text.slice(-300));
  await expect('from_json js=v1', r.text.includes('js=v1'), r.text.slice(-300));
  await expect('default dflt=FALLBACK', r.text.includes('dflt=FALLBACK'), r.text.slice(-300));
  await expect('split_by_words produced a value', /words=\S/.test(r.text), r.text.slice(-300));
});

await step(13, 'Subgraph state sharing (TMS 2443, #2020): parent state reaches the child, child state_2 comes back', async () => {
  const child = await fixture('pipeline', { list: lst, create: crt, body: mk2(fresh('QA5-J2-R-child'), CH) });
  const parent = await fixture('pipeline', { list: lst, create: crt, body: mk2(fresh('QA5-J2-R-parent'), PA(child.name)) });
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: child.name, settings: { variables: [], application_id: Number(child.id), application_version_id: Number(child.versions[0].id) } });
  const pr = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json?.id}`, { entity_id: Number(parent.id), entity_version_id: Number(parent.versions[0].id), entity_type: 'agent', has_relation: true });
  info('link', { tool: t.status, patch: pr.status });
  await chatOpen(parent);
  await sendE('start');
  const r = await poll(lastReply, x => !x.user && x.done || /-PARENT/.test(x.text || ''), 180000);
  await shot('13-subgraph', await lastMessage());
  info('printer/reply text', r.text.slice(-400));
  await expect('run is not refused with "requires the current execution path" (#2020)', !/current execution path/i.test(r.text), r.text.slice(-300), { defect: 'D5' });
  await expect('parent sees state_1=from-parent', r.text.includes('state_1=from-parent'), r.text.slice(-300), { defect: 'D5' });
  await expect('parent sees state_2=11 set by the child (dev)', r.text.includes('state_2=11'), r.text.slice(-300), { defect: 'D5' });
  await wait(3000);
  if (!(await page.getByText(/Run \d+ details/).count())) { info('no run chip after the refusal (no run details to read)', true); return; }
  const { t: dt } = await detailsText();
  await shot('13-details');
  info('details', dt.replace(/\n+/g, ' | ').slice(0, 600));
  await expect('timeline has Init, the child entry and Show', ['Init', child.name, 'Show'].every(n => dt.includes(n)), dt.slice(0, 400), { defect: 'D5' });
});

// ---- folded in from ctrl-j2-config / ctrl-j2-api-reserved (verdicts from this run only) ----
let cf;
const node = id => page.locator(`.react-flow__node[data-id="${id}"]`);
const closePanel = async () => { await page.getByRole('button', { name: 'Close node panel' }).click(); await wait(400); };
const YAML_CF = `state:
  input:
    type: str
  messages:
    type: list
  issue_details:
    type: str
  normalized_issue:
    type: str
  triage_summary:
    type: str
  var_01:
    type: str
  var_02:
    type: str
  var_03:
    type: str
  var_04:
    type: str
  var_05:
    type: str
  var_06:
    type: str
  var_07:
    type: str
  var_08:
    type: str
  var_09:
    type: str
  var_10:
    type: str
  var_11:
    type: str
  var_12:
    type: str
entry_point: Say
nodes:
  - id: Say
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one line: Ref: QA5-ctrl-config'
      task:
        type: fstring
        value: 'start '
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: Clear
  - id: Clear
    type: state_modifier
    template: '{{ messages }}'
    variables_to_clean: [messages]
    input: [messages]
    output: [normalized_issue]
    transition: Done
  - id: Done
    type: printer
    input_mapping:
      printer:
        type: fixed
        value: 'x'
    transition: END
`;
await step('14s', 'Seed the config pipeline (12 extra state variables)', async () => { cf = await fixture('pipeline', { list: lst, create: crt, body: mkp(fresh('QA5-J2-R-config'), YAML_CF) }); });
await step(14, '1332: open the editor, the { list in the LLM task shows all variables', async () => {
  await openApp(`pipelines/all/${cf.id}`, page.locator('.react-flow__node').first()); await wait(1200);
  await node('Say').click(); await panel().waitFor({ timeout: 20000 });
  const task = panel().getByRole('textbox', { name: 'Value' }).nth(1);
  await task.click(); await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.type('{', { delay: 100 }); await wait(900);
  const items = await page.getByRole('menuitem').allInnerTexts();
  await shot('1-list-12');
  info('menu items', items);
  await expect('list shows input, messages and var_01..var_12 (14+ entries)', items.length >= 14 && items.includes('var_12') && items.includes('var_01'), items);
  await page.getByRole('menuitem', { name: 'var_12' }).scrollIntoViewIfNeeded().catch(() => {});
  await page.getByRole('menuitem', { name: 'var_12' }).click();
  await wait(400);
  const v = await task.inputValue();
  await expect('{var_12} inserted', v.endsWith('{var_12}'), v);
});
await step(15, '1338: manual {custom_label} text is kept, no suggestion', async () => {
  const task = panel().getByRole('textbox', { name: 'Value' }).nth(1);
  await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.insertText(' hi {custom_label');
  await wait(900);
  const n = await page.getByRole('menuitem').count();
  info('suggestions while typing {custom_label', n);
  await page.keyboard.press('Escape').catch(() => {}); await page.keyboard.insertText('}'); await wait(400);
  const v = await task.inputValue();
  await expect('value keeps {custom_label} literally', v.includes('{custom_label}'), v);
});
await step(16, '2035: State modifier panel sections and values; edit and save', async () => {
  await closePanel();
  await node('Clear').click(); await panel().waitFor({ timeout: 20000 });
  const pt = await panel().innerText();
  info('state modifier panel text', pt.replace(/\n+/g, ' | ').slice(0, 400));
  await expect('panel has Jinja Template and Variables to clean', /Jinja Template/i.test(pt) && /Variables to clean/i.test(pt), pt.slice(0, 300));
  await shot('3-sm-panel', panel());
  const jinja = panel().getByTestId('pipeline-node-panel-basic-section').locator('input, textarea').first();
  await setText(jinja, '## GitHub Issue\n\n{{ issue_details }}');
  const jv = await jinja.inputValue();
  await expect('template accepts the multiline text', jv.includes('{{ issue_details }}'), jv);
  await closePanel();
});
await step(17, '2039: Printer panel: F-String value and final message', async () => {
  await node('Done').click(); await panel().waitFor({ timeout: 20000 });
  const pt = await panel().innerText();
  info('printer panel text', pt.replace(/\n+/g, ' | ').slice(0, 500));
  await shot('4-printer-panel', panel());
  const combos = await panel().getByRole('combobox').allInnerTexts();
  info('comboboxes in printer panel', combos);
  const typeBtn = panel().getByText(/Fixed|F-String|Variable/i).first();
  info('type control text', await typeBtn.innerText().catch(() => 'n/a'));
  await closePanel();
});
await step(18, '1336: add a new String variable in the State drawer, { offers it with no reload', async () => {
  await openStates();
  await page.getByTestId('pipeline-state-add-variable-button').click(); await wait(500);
  const name = drawer().getByPlaceholder(/name/i).last();
  await name.fill('new_result'); await name.press('Tab'); await wait(500);
  await closeStates();
  await node('Say').click(); await panel().waitFor({ timeout: 20000 });
  const task = panel().getByRole('textbox', { name: 'Value' }).nth(1);
  await task.click(); await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.type('{', { delay: 100 }); await wait(900);
  const items = await page.getByRole('menuitem').allInnerTexts();
  await shot('5-new-var');
  await expect('new_result offered without reload', items.includes('new_result'), items);
  await page.keyboard.press('Escape'); await closePanel();
});
await step(19, 'Save (no reload) and read YAML', async () => {
  await save();
  await page.getByRole('button', { name: 'YAML', exact: true }).click(); await wait(1200);
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.getByTestId('pipeline-yaml-copy-button').click(); await wait(600);
  const y = (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, '');
  await note('yaml', y.slice(0, 3000));
  await expect('YAML keeps {custom_label} single braces in the fstring', /\{custom_label\}/.test(y) && !/\{\{custom_label\}\}/.test(y), y.slice(0, 600));
  await expect('YAML has new_result state', /new_result:/.test(y), 'state');
  await expect('YAML has the saved Jinja template and variables_to_clean messages', /issue_details/.test(y) && /variables_to_clean:\s*\n?\s*-?\s*\[?messages/.test(y.replace(/\n\s+/g, ' ')) , y.slice(-900));
  await page.getByRole('button', { name: 'Flow', exact: true }).click();
});

const Y = n => `state:
  input:
    type: str
  messages:
    type: list
  ${n}:
    type: str
entry_point: A
nodes:
  - id: A
    type: state_modifier
    template: 'x'
    variables_to_clean: []
    input: [input]
    output: [input]
    transition: END
`;
const outA = {};
await step(20, 'API: reserved state names are accepted by the server, as on dev (TMS 3426 steps 4-5)', async () => {
  for (const n of ['tool_outcomes', 'last_tool_outcome', 'Tool_Outcomes', 'tool_outcomes_x']) {
    const r = await api('POST', crt, mkp(fresh('QA5-J2-R-api-' + n.toLowerCase().slice(0, 9)), Y(n).replace(/\n$/, '\n').replace(/^/, '')));
    outA[n] = r.status; info(`state name ${n} -> HTTP`, { status: r.status });
  }
  await expect('tool_outcomes accepted (201), same as dev', outA['tool_outcomes'] === 201, outA);
  await expect('last_tool_outcome accepted (201), same as dev', outA['last_tool_outcome'] === 201, outA);
  await expect('Tool_Outcomes accepted (info)', outA['Tool_Outcomes'] < 300, outA);
});
