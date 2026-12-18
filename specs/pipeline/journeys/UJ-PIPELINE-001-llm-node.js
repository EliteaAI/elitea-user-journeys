// UJ-PIPELINE-001 — Build, save and run a pipeline with an LLM node · journey doc journeys/pipeline/UJ-PIPELINE-001-llm-node.md · run: ./run.sh UJ-PIPELINE-001
// SPEC j1-llm-node — Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001)
// Journey:  JOURNEYS.md J1 · feature pipelines · written 2026-12-09 by bhargavipatel22 (session pj1)
// Repro:    RUN_SESSION=pj1 RUN_PID=20 ./run.sh 1     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a project where the QA user can create pipelines; the models Claude Haiku 5.5 and GPT-6-Luna listed in
//           the model selector (published in project 1). Dev walk used project 20 (Private) because 15 gave 403.
// Fixtures: NONE seeded. The journey IS the build: the spec creates `QA5-pj1-llm-<stamp>` through the UI
//           (New pipeline -> name, description, YAML with one LLM node -> Save), then edits the LLM node in the
//           canvas panel: System (fixed) with marker `Ref: QA5-<RUN>-SYS`, Task (fstring) `{input}`,
//           Chat history (fixed) `[]`, Output `messages`, model Claude Haiku 5.5. Save, reload, chat.
// Known:    re-run 2026-12-18, issues now CLOSED, kept as the correct (dev) expectation, tagged:
//           D1 = #3541 node pickers list toolkits not attached under TOOLS · D2 = #3545 clearing a toolkit leaves it in TOOLS
//           D3 = #3547 Editor notes section · D4 = #3548 Create form needs only a Name · D5 = #3549 json state type saves
//           D6 = #2930 node id with a space (dev allows `LLM 1`; NG says "no spaces")
//           D7 = NEW (no issue yet): Save is enabled when Name holds only spaces (dev keeps it disabled); control evidence/j1-ctrl-spaces-name.png
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect()
// reads the UI, never an api() response. api() is used once, to read the new pipeline's id for cleanup/notes.

// re-run fix (run 2): a reload with pending edits raised a "beforeunload" dialog that aborted the whole run (same guard as J14)
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === 'beforeunload' ? undefined : a(t, ...r)); Object.defineProperty(window, 'onbeforeunload', { set() {}, get() { return null; } }); });
page.on('dialog', d => { info('dialog', d.type() + ': ' + d.message().slice(0, 100)); d.accept().catch(() => {}); });
const MARK = `Ref: QA5-${RUN}-SYS`;
const NAME = fresh('QA5-pj1-llm');
let plId = null;

// the node panel (right drawer of the editor)
const panel = () => page.getByTestId('pipeline-node-panel');
// The Basic section has three blocks in a fixed order: System, Task, Chat history. Each has a "Type" combobox.
// "Value" is a textbox, except Task while its type is Variable (then it is a combobox). Locate by order.
const FIELD = { 'System': 0, 'Task': 1, 'Chat history': 2 };
let taskIsVariable = true;
const typeBox = label => panel().getByRole('combobox', { name: 'Type' }).nth(FIELD[label]);
const valueBox = label => panel().getByRole('textbox', { name: 'Value' }).nth(
  label === 'System' ? 0 : label === 'Task' ? 1 : (taskIsVariable ? 1 : 2));
async function setValue(label, text) {
  const box = valueBox(label);
  await box.scrollIntoViewIfNeeded();
  await box.click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.insertText(text);
  await wait(300);
}
async function chooseType(label, optionName) {
  await typeBox(label).scrollIntoViewIfNeeded();
  await typeBox(label).click();
  await page.getByRole('option', { name: optionName, exact: true }).click();
  await wait(400);
  if (label === 'Task') taskIsVariable = optionName === 'Variable';
}
const valueText = label => valueBox(label).evaluate(e => (e.value !== undefined && e.value !== '' ? e.value : e.textContent) || '');

await step(0, 'Open Pipelines and start a new pipeline (no fixtures needed)', async () => {
  await openApp('pipelines/all', page.getByTestId('shell-create-pipelines'));
  info('project', PID);
  await note('pipeline name', NAME);
});

await step(1, 'New pipeline form: name, description, default LLM node YAML, model', async () => {
  await page.getByTestId('shell-create-pipelines').click();
  await page.getByRole('textbox', { name: 'Name' }).waitFor({ timeout: 30000 });
  await expect('form is titled New Pipeline', await page.getByRole('heading', { name: 'New Pipeline' }).count() > 0, 'heading');
  await expect('Save is disabled while name/description are empty', await page.getByTestId('pipeline-save-button').isDisabled().catch(() => true), 'save button');
  const yaml = await page.getByRole('textbox', { name: 'Instructions' }).innerText();
  await expect('default YAML holds one LLM node with a system and a task', /type: llm/.test(yaml) && /system:/.test(yaml) && /task:/.test(yaml), yaml.slice(0, 300));
  await page.getByRole('textbox', { name: 'Name' }).fill('   '); await wait(400);
  await expect('0915 D7: Save stays disabled when Name holds only spaces, as on dev', await page.getByTestId('pipeline-save-button').isDisabled().catch(() => true), 'spaces', { defect: 'D7' });
  await page.getByRole('textbox', { name: 'Name' }).fill(NAME); await wait(500);
  await expect('0915 D4: Save is enabled with a Name and no Description, as on dev', await page.getByTestId('pipeline-save-button').isEnabled().catch(() => false), 'name only', { defect: 'D4' });
  await page.getByRole('textbox', { name: 'Description' }).fill('QA5 UJ-PIPELINE-001 build/save/run an LLM node');
});

await step(2, 'Save: the pipeline is created and opens in the editor (Flow + node)', async () => {
  await page.getByTestId('pipeline-save-button').click();
  await poll(() => page.url(), u => /pipelines\/(latest|all)\/\d+/.test(u) || /name=/.test(u), 30000);
  await page.locator('.react-flow__node').first().waitFor({ timeout: 30000 });
  await wait(1500);
  const heading = await page.getByTestId('page-toolbar').innerText().catch(() => '') || await page.locator('main').innerText();
  await expect('the toolbar/breadcrumb shows the new pipeline name', heading.includes(NAME) || (await page.locator('body').innerText()).includes(NAME), heading.slice(0, 120));
  await expect('canvas shows the LLM node and the End node', (await page.locator('.react-flow__node').count()) === 2, await page.locator('.react-flow__node').allInnerTexts());
  info('url after save', page.url());
  await page.locator('.react-flow__node').first().waitFor({ timeout: 15000 });
  const bodyTxt = await page.evaluate(() => document.body.innerText);
  await expect('0917 D3: the editor has an Editor notes section, as on dev', /editor notes/i.test(bodyTxt), 'EDITOR NOTES');
  const row = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);
  plId = (JSON.parse(typeof row === 'string' ? row : JSON.stringify(row.body ?? row)).rows || []).find(r => r.name === NAME)?.id;
  info('pipeline id', plId);
});

await step(3, 'Open the LLM node: System, Task, Chat history and Output are editable', async () => {
  info('url at step 3', page.url());
  await page.getByTestId('pipeline-node-v2-card-llm-1').click();
  await panel().waitFor({ timeout: 20000 });
  await expect('panel type is LLM', (await page.getByTestId('pipeline-node-panel-type').innerText()).trim() === 'LLM', 'type');
  for (const l of ['System', 'Task', 'Chat history']) {
    await expect(`${l} field is present`, (await panel().getByText(l, { exact: true }).count()) > 0, l);
  }
  await page.getByTestId('pipeline-node-panel-advanced-section').click().catch(() => {});
  await wait(600);
  await expect('Output contract control is present (None by default)', await page.getByTestId('llm-node-output-contract').count() > 0, 'llm-node-output-contract');
});

await step(4, 'Set System (fixed + marker), Task (f-string {input}), Chat history []', async () => {
  await chooseType('System', 'Fixed');
  await setValue('System', `Reply with exactly one line and nothing else: ${MARK}`);
  await chooseType('Task', 'F-String');
  await setValue('Task', '{input}');
  await setValue('Chat history', '[]');
  const sys = await valueText('System');
  await expect('System value shows the marker', sys.includes(MARK), sys);
  const task = await valueText('Task');
  await expect('Task value is {input}', task.trim() === '{input}', task);
});

await step(5, 'Output: state variable and output type', async () => {
  const out = panel().getByRole('combobox', { name: 'Output', exact: true });
  const t = await out.innerText();
  await expect('Output variable is messages', /messages/.test(t), t);
  await panel().getByRole('combobox', { name: 'Output contract' }).click();
  const opts = await page.getByRole('option').allInnerTexts();
  info('output contract options', opts);
  await expect('Output contract offers None, JSON Schema, Regular expression, Format',
    ['None', 'JSON Schema', 'Regular expression', 'Format'].every(o => opts.some(x => x.trim() === o)), opts);
  await page.keyboard.press('Escape');
  const so = panel().getByRole('switch', { name: 'Structured output' });
  await expect('Structured output switch exists and is off by default', (await so.count()) > 0 && !(await so.isChecked()), 'switch');
});

await step(6, 'Pick the model; the YAML tab shows the same node', async () => {
  await panel().getByRole('button', { name: 'Close node panel' }).click().catch(() => {});
  await wait(500);
  { const x = page.getByTestId('pipeline-config-collapse-button'); if (await x.count() && /Expand/i.test(await x.first().getAttribute('aria-label').catch(() => ''))) { await x.first().click().catch(() => {}); await wait(1200); } }   // re-run fix: NG collapses the left configuration panel while a node panel is open (model selector lives there)
  await page.getByTestId('model-selector-button').click();
  await page.getByTestId('model-selector-listbox').getByText('Claude Haiku 5.5', { exact: true }).click();
  await wait(500);
  await expect('model selector shows Claude Haiku 5.5', (await page.getByTestId('model-selector-name').innerText()).includes('Haiku'), await page.getByTestId('model-selector-name').innerText());
  await page.getByRole('button', { name: 'YAML', exact: true }).first().click();
  await wait(1000);
  const yaml = await page.locator('main').evaluate(e => e.innerText + ' ' + [...e.querySelectorAll('textarea,input')].map(x => x.value).join(' '));
  await expect('YAML carries the marker, the {input} task and output messages', yaml.includes(MARK) && /\{input\}/.test(yaml) && /messages/.test(yaml), yaml.slice(0, 400));
  await page.getByRole('button', { name: 'Flow', exact: true }).click();
});

await step(7, 'Save, reload: the edits are still there (persisted)', async () => {
  await page.getByTestId('pipeline-save-button').click();
  await wait(2500);
  await page.reload();
  await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 });
  await wait(1500);
  await page.getByTestId('pipeline-node-v2-card-llm-1').click();
  await panel().waitFor({ timeout: 20000 });
  const sys = await valueText('System');
  await expect('System marker survived save + reload', sys.includes(MARK), sys);
  await expect('model survived reload', (await page.getByTestId('model-selector-name').innerText()).includes('Haiku'), await page.getByTestId('model-selector-name').innerText());
});

await step(8, 'Chat with the pipeline: the reply carries the System marker', async () => {
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send('Hello pipeline, please answer.');
  const r = await waitReply(/Ref: QA5-/, 150000);
  await shot('8-reply', await lastMessage());
  await expect('reply carries the System marker', r.text.includes(MARK), r.text.slice(-200));
});

await step(9, 'The run is shown as finished in the chat (no error)', async () => {
  const txt = await page.getByTestId('chat-message-item').last().innerText();
  await expect('no error text in the reply', !/error|failed|exception/i.test(txt), txt.slice(-200));
});

// ===================== RE-RUN 2026-12-18: the remaining plan cases (work/J1/rerun-notes.md) =====================
const listApps = `/elitea_core/applications/prompt_lib/${PID}?limit=200&query=QA5-J1-R`;
const createApps = `/elitea_core/applications/prompt_lib/${PID}`;
const toolsApi = `/elitea_core/tools/prompt_lib/${PID}`;
const MODELS = { claude: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 }, gpt: { model_name: 'global.openai.gpt-6-luna', model_project_id: 1 } };
const BASE_STATE = 'state:\n  input:\n    type: str\n  messages:\n    type: list\n';
const llmNode = (id, next, sys, out = 'messages') => `  - id: ${id}\n    type: llm\n    input: [input]\n    input_mapping:\n      system:\n        type: fixed\n        value: '${sys}'\n      task:\n        type: fstring\n        value: '{input}'\n      chat_history:\n        type: fixed\n        value: []\n    output: [${out}]\n    transition: ${next}\n`;
const seedBody = (name, yaml, model) => ({ name: fresh(name), description: 'QA5 UJ-PIPELINE-001 re-run', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODELS[model] }] });
const seed = (name, yaml, model = 'claude') => fixture('pipeline', { list: listApps, create: createApps, body: seedBody(name, yaml, model) });
const chips = () => page.evaluate(() => document.body.innerText.match(/Run \d+ details/g) || []);
async function openEditor(row) {
  await openApp(`pipelines/all/${row.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  const ex = page.getByRole('button', { name: /expand the chat panel/i }).first();
  if (await ex.count()) { await ex.click({ force: true }); await wait(2000); }
  if (!(await page.getByTestId('chat-message-input').first().isVisible().catch(() => false))) { await page.getByTestId('pipeline-test-button').click({ force: true }); await wait(2500); }   // re-run fix (run 4): the test panel starts closed, Test Pipeline opens it
}
async function sendTest(text) {
  const inp = page.getByTestId('chat-message-input').first(); await inp.click({ force: true });
  await page.keyboard.insertText(text); await wait(800);
  const sb = page.getByTestId('chat-send-button'); if (await sb.count()) await sb.first().click({ force: true }); else await page.keyboard.press('Enter');   // the send button only exists once there is text
}
const chatText = () => page.getByTestId('pipeline-chat-content').innerText().catch(() => '');
async function settle(n, max = 120000) {   // run n finished: the chip exists and the chat text stopped changing
  await poll(chips, c => c.includes(`Run ${n} details`), max, 1000);
  let last = '', same = 0;
  for (let i = 0; i < 40 && same < 3; i++) { await wait(1500); const t = await chatText(); same = t === last ? same + 1 : 0; last = t; }
  return last;
}
const toolsText = async () => { const x = page.getByTestId('pipeline-config-collapse-button');
  if (await x.count() && /Expand/i.test(await x.first().getAttribute('aria-label').catch(() => ''))) { await x.first().click().catch(() => {}); await wait(1200); }
  return page.evaluate(() => { const t = document.body.innerText; const i = t.indexOf('TOOLS'); const j = t.indexOf('INTERNAL TOOLS', i); return i < 0 ? '' : t.slice(i, j > 0 ? j : i + 400); }); };
const pickToolkit = async name => {
  const picker = page.getByTestId('pipeline-llm-toolkits-picker');
  const bb = await picker.boundingBox(); await page.mouse.click(bb.x + bb.width - 14, bb.y + bb.height / 2); await wait(900);
  const sb = page.getByPlaceholder(/search/i).first(); await sb.fill(name); await wait(1200);
  await page.getByText(name, { exact: true }).first().click(); await wait(1500);
};
const saveNow = async () => { await page.keyboard.press('Escape'); await wait(300); await page.getByTestId('pipeline-save-button').click(); await wait(3000); };
const R = {};

await step(10, 'Seed the re-run fixtures (API): Claude, GPT, two-node and toolkit pipelines', async () => {
  const sysU = 'You are a helpful assistant. Return Response in UPPERCASE';
  R.e785 = await seed('QA5-J1-R-0785', BASE_STATE + 'entry_point: N1\nnodes:\n' + llmNode('N1', 'END', ''));
  R.e786 = await seed('QA5-J1-R-0786', BASE_STATE + 'entry_point: N1\nnodes:\n' + llmNode('N1', 'END', sysU));
  R.e787 = await seed('QA5-J1-R-0787', BASE_STATE + 'entry_point: N1\nnodes:\n' + llmNode('N1', 'END', ''), 'gpt');
  R.e784 = await seed('QA5-J1-R-0784', BASE_STATE + 'entry_point: N1\nnodes:\n' + llmNode('N1', 'N2', 'Reply with exactly: Ref: QA5-' + RUN + '-MIX1') + llmNode('N2', 'END', ''));
  R.tk = await seed('QA5-J1-R-tk', BASE_STATE + 'entry_point: LLM_1\nnodes:\n' + llmNode('LLM_1', 'END', 'Reply briefly.'));
  const mk = n => fixture('toolkit', { list: `${toolsApi}?limit=200&query=${encodeURIComponent(n)}`, create: toolsApi, body: { type: 'artifact', name: n, description: 'QA5 J1 re-run fixture', settings: { bucket: 'qa5-j1-r-bucket', selected_tools: ['list_files', 'read_file', 'create_file'] } } });
  R.artA = (await mk(fresh('QA5-J1-R-art'))).name; R.artB = (await mk(fresh('QA5-J1-R-artb'))).name;
  await note('fixtures', fixtures);
  await expect('all re-run fixtures exist', [R.e785, R.e786, R.e787, R.e784, R.tk].every(r => r && r.id) && !!R.artA && !!R.artB, Object.keys(fixtures));
});

await step(11, '0829/0830: run chip after a run, "Run 2 details" after a second run, history icon', async () => {
  await openEditor(R.e785);
  await expect('0829: no run chip before the first run', (await chips()).length === 0, await chips());
  await sendTest('run'); await settle(1);
  await expect('0829: chip "Run 1 details" after the first run', (await chips()).includes('Run 1 details'), await chips());
  await sendTest('run again'); await settle(2);
  await expect('0830: chip "Run 2 details" after the second run, no refresh', (await chips()).includes('Run 2 details'), await chips());
  await expect('0829: the history icon is there', (await page.getByTestId('pipeline-history-tab').count()) > 0, 'pipeline-history-tab');
});

for (const [n, key, label, rx] of [['12', 'e785', '0785: empty System, Claude', /\S/], ['13', 'e786', '0786: non-empty System, Claude (UPPERCASE)', /HELLO/], ['14', 'e787', '0787: empty System, GPT', /\S/], ['15', 'e784', '0784: two LLM nodes (one empty System)', /\S{5}/]]) {
  await step(n, `${label}: the pipeline runs without error`, async () => {
    await openEditor(R[key]);
    await sendTest('Hello pipeline'); const t = await settle(1);
    await expect(`${label}: run finished with a reply`, rx.test(t.split('Hello pipeline').pop() || ''), (t.split('Hello pipeline').pop() || '').slice(0, 200));
    await expect(`${label}: no error text`, !/error|exception|failed/i.test(t.split('Hello pipeline').pop() || ''), (t.split('Hello pipeline').pop() || '').slice(0, 200));
  });
}

await step(16, '0795/0797/0798/0788: toolkits on the LLM node (pick, two toolkits, remove one, YAML)', async () => {
  await openEditor(R.tk);
  await page.getByTestId('pipeline-test-panel-close').click({ force: true }).catch(() => {}); await wait(800);   // re-run fix (run 5): the open test panel covered the node card
  await page.getByTestId('pipeline-node-v2-card-llm-1').click(); await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 20000 });
  await pickToolkit(R.artA);
  let pt = await page.getByTestId('pipeline-node-panel').innerText();
  await expect('0797 D1: the node picker lists a project toolkit that is not attached under TOOLS, and selecting it shows its tools', pt.includes(R.artA.toUpperCase()) || pt.includes(R.artA), pt.slice(0, 300), { defect: 'D1' });
  await expect('0797: the selected toolkit shows its tools count (3/3)', /\(3\/3\)/.test(pt), pt.slice(0, 300));
  await pickToolkit(R.artB);
  pt = await page.getByTestId('pipeline-node-panel').innerText();
  await expect('0798: two toolkits are on the node', pt.includes(R.artA) && pt.includes(R.artB), pt.slice(0, 300));
  await saveNow(); await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(1500);
  let tt = await toolsText();
  await expect('0797: both toolkits are listed under TOOLS after save + reload', tt.includes(R.artA) && tt.includes(R.artB), tt.slice(0, 300));
  await page.getByTestId('pipeline-test-panel-close').click({ force: true }).catch(() => {}); await wait(500);
  await page.getByTestId('pipeline-node-v2-card-llm-1').click(); await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 20000 });
  await page.getByTestId('pipeline-llm-toolkits-picker').locator('.MuiChip-root').filter({ hasText: R.artB }).locator('svg').first().click(); await wait(1200);
  pt = await page.getByTestId('pipeline-node-panel').innerText();
  await expect('0798: removing artB leaves artA on the node', pt.includes(R.artA) && !pt.includes(R.artB), pt.slice(0, 300));
  await saveNow(); await page.reload(); await page.locator('.react-flow__node').first().waitFor({ timeout: 40000 }); await wait(1500);
  tt = await toolsText(); await shot('16-tools-after-remove');
  await expect('0798 D2: TOOLS no longer lists the removed toolkit after save + reload, as on dev', !tt.includes(R.artB) && tt.includes(R.artA), tt.slice(0, 300), { defect: 'D2' });
  await page.getByRole('button', { name: 'YAML', exact: true }).click(); await wait(1500);
  const y = await page.locator('main').evaluate(e => e.innerText + ' ' + [...e.querySelectorAll('textarea,input')].map(x => x.value).join(' '));
  await expect('0788: the YAML keeps artA and has no trace of the removed artB', y.includes(R.artA) && !y.includes(R.artB), y.slice(0, 400));
  await page.getByRole('button', { name: 'Flow', exact: true }).click();
});

await step(17, '0803/2045: structured output into 4 state variables, a json state variable saves', async () => {
  const y2045 = 'state:\n  input:\n    type: str\n  messages:\n    type: list\n  name:\n    type: str\n  age:\n    type: number\n  hobbies:\n    type: list\n  metadata:\n    type: dict\nentry_point: N1\nnodes:\n  - id: N1\n    type: llm\n    input: [input]\n    input_mapping:\n      system:\n        type: fixed\n        value: \'Reply with raw JSON only, keys name, age, hobbies, metadata. Use name Ann, age 30, hobbies [a,b], metadata {k: v}.\'\n      task:\n        type: fstring\n        value: \'{input}\'\n      chat_history:\n        type: fixed\n        value: []\n    output: [name, age, hobbies, metadata]\n    structured_output: true\n    transition: END\n';
  R.so = await seed('QA5-J1-R-2045', y2045);
  await openEditor(R.so);
  await sendTest('My name is Ann, I am 30, I like chess and hiking'); const t = await settle(1);
  const reply = t.split('chess and hiking').pop() || '';
  await expect('2045: structured output run finishes without an error and mentions Ann', /Ann/.test(reply) && !/error|exception|failed/i.test(reply), reply.slice(0, 250));
  // 0803: a json state variable can be added and the pipeline can still be saved
  await page.getByTestId('pipeline-test-panel-close').click({ force: true }).catch(() => {}); await wait(800);
  await page.getByTestId('pipeline-state-toggle-wrapper').click({ force: true }); await wait(1000);
  await page.getByTestId('pipeline-state-add-variable-button').click(); await wait(500);
  const d = page.getByTestId('pipeline-state-drawer');
  await d.locator('input:not([type=checkbox])').last().click(); await page.keyboard.insertText('jv'); await page.keyboard.press('Tab');
  await d.getByRole('button', { name: 'Select data type' }).last().click(); await wait(500);
  await page.getByRole('menuitem', { name: 'Json', exact: true }).click(); await wait(800);
  await page.getByTestId('pipeline-state-drawer-close-button').click(); await wait(600);
  const banner = await page.getByText(/cannot be saved/i).first().isVisible().catch(() => false);
  await expect('0803 D5: a json state variable is accepted and Save stays enabled, as on dev', !banner && await page.getByTestId('pipeline-save-button').isEnabled().catch(() => false), banner ? 'banner: cannot be saved' : 'ok', { defect: 'D5' });
  await page.getByTestId('discard-button').click().catch(() => {}); await wait(800);
});

await step(18, 'extra: Build with AI on the node, node id with a space', async () => {
  await openEditor(R.tk);
  await page.getByTestId('pipeline-test-panel-close').click({ force: true }).catch(() => {}); await wait(800);
  await page.getByTestId('pipeline-node-v2-card-llm-1').click(); await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 20000 });
  const ai = page.getByTestId('pipeline-node-panel-build-with-ai').first();
  await expect('extra: Build with AI on the node is enabled, as on dev', await ai.isEnabled().catch(() => false), 'pipeline-node-panel-build-with-ai');
  const nm = page.getByTestId('pipeline-node-panel-name-input'); await nm.fill('LLM 1'); await wait(700);
  const err = await page.evaluate(() => document.body.innerText.match(/.{0,40}no spaces.{0,20}/i)?.[0] || '');
  await expect('known D6: a node id with a space is accepted, as on dev', !err, err || 'accepted', { defect: 'D6' });
  await page.getByTestId('discard-button').click().catch(() => {}); await wait(800);
});
