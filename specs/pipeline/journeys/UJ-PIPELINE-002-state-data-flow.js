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
// Known:    D1 reserved/invalid/duplicate state name is dropped with no message (same on old app); D2 typing a reserved name flips that system switch ON (same on old app)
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
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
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
