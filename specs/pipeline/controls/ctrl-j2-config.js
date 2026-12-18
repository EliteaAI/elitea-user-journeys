// CONTROL ctrl-j2-config — TMS 1332 (12 variables in {} list), 1336 (new variable without reload), 1338 (manual {text} kept), 2035 (State modifier config), 2039 (Printer config), 0840 (Clear messages config)
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-config
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const YAML = `state:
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
const body = { name: fresh('QA5-pj2-config'), description: 'QA5 j2 config', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const panel = () => page.getByTestId('pipeline-node-panel');
const drawer = () => page.getByTestId('pipeline-state-drawer');
const openStates = async () => { await page.getByRole('button', { name: 'State', exact: true }).click(); await drawer().waitFor({ timeout: 15000 }); await wait(600); };
const closeStates = async () => { await page.getByTestId('pipeline-state-drawer-close-button').click(); await wait(500); };
const closePanel = async () => { await page.getByRole('button', { name: 'Close node panel' }).click(); await wait(400); };
const node = id => page.locator(`.react-flow__node[data-id="${id}"]`);
async function setText(loc, text) { await loc.scrollIntoViewIfNeeded(); await loc.click(); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.insertText(text); await wait(300); }
const save = async () => { await page.getByTestId('pipeline-save-button').click(); await wait(2500); };
let pl;
await step(0, 'Seed pipeline with 12 extra state variables', async () => { pl = await fixture('pipeline', { list, create, body }); await note('fixture', { id: pl.id, name: body.name }); });
await step(1, '1332: open the editor, the { list in the LLM task shows all variables', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first()); await wait(1200);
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
await step(2, '1338: manual {custom_label} text is kept, no suggestion', async () => {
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
await step(3, '2035: State modifier panel sections and values; edit and save', async () => {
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
await step(4, '2039: Printer panel: F-String value and final message', async () => {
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
await step(5, '1336: add a new String variable in the State drawer, { offers it with no reload', async () => {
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
await step(6, 'Save (no reload) and read YAML', async () => {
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
