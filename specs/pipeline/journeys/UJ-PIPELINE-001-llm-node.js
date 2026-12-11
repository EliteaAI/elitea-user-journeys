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
// Known:    none yet
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect()
// reads the UI, never an api() response. api() is used once, to read the new pipeline's id for cleanup/notes.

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
  await page.getByRole('textbox', { name: 'Name' }).fill(NAME);
  await page.getByRole('textbox', { name: 'Description' }).fill('QA5 UJ-PIPELINE-001 build/save/run an LLM node');
});

await step(2, 'Save: the pipeline is created and opens in the editor (Flow + node)', async () => {
  await page.getByTestId('pipeline-save-button').click();
  await poll(() => page.url(), u => /pipelines\/(latest|all)\/\d+/.test(u) || /name=/.test(u), 30000);
  await page.locator('.react-flow__node').first().waitFor({ timeout: 30000 });
  await wait(1500);
  const heading = await page.getByRole('heading', { level: 1 }).first().innerText();
  await expect('breadcrumb shows the new pipeline name', heading.includes(NAME), heading);
  await expect('canvas shows the LLM node and the End node', (await page.locator('.react-flow__node').count()) === 2, await page.locator('.react-flow__node').allInnerTexts());
  const row = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);
  plId = (JSON.parse(typeof row === 'string' ? row : JSON.stringify(row.body ?? row)).rows || []).find(r => r.name === NAME)?.id;
  info('pipeline id', plId);
});

await step(3, 'Open the LLM node: System, Task, Chat history and Output are editable', async () => {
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
  await page.getByTestId('model-selector-button').click();
  await page.getByTestId('model-selector-listbox').getByText('Claude Haiku 5.5', { exact: true }).click();
  await wait(500);
  await expect('model selector shows Claude Haiku 5.5', (await page.getByTestId('model-selector-name').innerText()).includes('Haiku'), await page.getByTestId('model-selector-name').innerText());
  await page.getByRole('button', { name: 'YAML', exact: true }).click();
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
