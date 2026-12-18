// SPEC ctrl-j4-editor — HITL editor cases: 1340, 1344, 1345, 1349, 1351, 1352, 1354, 1356, 1358, 1359, 1361, 1362, 2014 (UJ-PIPELINE-004)
// Known: D6 = #3790 (closed): Save stays enabled after a save; D2 = NG panel has 1 info icon, dev 9 (1362); D3 = NG card shows no Approve/Edit/Reject handles at default zoom (1340/1358)
// Repro: RUN_SESSION=pj4 RUN_PID=20 ./run.sh ctrl-j4-editor
const YAML0 = `state:
  input:
    type: str
  reviewer_feedback:
    type: str
  messages:
    type: list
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
        type: variable
        value: input
    output: [messages]
    transition: END
  - id: LLM_2
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one word: ok2'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
const body = name => ({ name, description: 'QA5 UJ-PIPELINE-004 editor fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML0, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] });
let pl;
const dialogs = [];
page.on('dialog', async d => { dialogs.push(`${d.type()}: ${d.message()}`); await d.accept().catch(() => {}); });
const panel = id => page.locator(`[data-testid="pipeline-node-panel"][data-node-id="${id}"]`);
const txt = async l => (await l.innerText()).replace(/\n/g, ' | ');

await step(0, 'Seed a pipeline with two LLM nodes (API)', async () => {
  pl = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`, body: body(fresh('QA5-pj4-editor')) });
  await note('fixtures', fixtures);
});

await step(1, '1340 + 1358: add a HITL node from the Add node menu; defaults and layout', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await page.getByRole('button', { name: 'Add node' }).click();
  const items = await page.getByRole('menuitem').allInnerTexts();
  info('Add node menu items', items);
  await expect('the Add node menu lists Human-in-the-loop', items.some(i => /human-in-the-loop/i.test(i)), items.join(', '));
  await page.getByRole('menuitem', { name: 'Human-in-the-loop', exact: true }).click();
  const card = page.locator('.react-flow__node[data-id="HITL_1"]');
  await card.waitFor({ timeout: 15000 });
  if (!(await panel('HITL_1').isVisible().catch(() => false))) await card.click();
  await panel('HITL_1').waitFor({ timeout: 10000 });
  const t = await txt(panel('HITL_1'));
  info('new HITL panel text', t);
  await expect('the panel has Input, USER MESSAGE, ROUTER MAPPING and EDIT STATE KEY sections', /USER MESSAGE/.test(t) && /ROUTER MAPPING/.test(t) && /EDIT STATE KEY/i.test(t), t.slice(0, 300));
  info('Input field (NG puts it under the collapsed ADVANCED section; dev shows it at the top)', await panel('HITL_1').getByLabel('More information about Input').count());
  await expect('the panel has an Input field (dev: Input = input), found under ADVANCED', (await panel('HITL_1').getByLabel('More information about Input').count()) > 0, t.slice(0, 300));
  await expect('the card shows three route handles Approve, Edit, Reject', (await card.innerText()).match(/Approve/) && (await card.innerText()).match(/Edit/) && (await card.innerText()).match(/Reject/), await txt(card), { defect: 'D3' });
  await shot('1-new-hitl', panel('HITL_1'));
});

await step(2, '1349 + 1344 + 1345: USER MESSAGE type options; switching type clears the value; Variable gives a dropdown', async () => {
  const p = panel('HITL_1');
  const type = p.getByRole('combobox', { name: 'Type' });
  await type.click();
  const opts = await page.getByRole('option').allInnerTexts();
  info('USER MESSAGE type options', opts);
  await expect('type dropdown shows exactly F-String, Variable, Fixed', ['F-String', 'Variable', 'Fixed'].every(o => opts.includes(o)) && opts.length === 3, opts.join(', '));
  await page.getByRole('option', { name: 'F-String', exact: true }).click();
  const valueIn = () => p.locator('input[type=text], textarea').last();
  const ta = p.locator('textarea:visible').first();
  const field = (await ta.count()) ? ta : valueIn();
  await field.click(); await page.keyboard.insertText('Hello {input}');
  await expect('F-String value is typed', (await txt(p)).includes('Hello {input}') || (await field.inputValue().catch(() => '')).includes('Hello'), await txt(p));
  await type.click(); await page.getByRole('option', { name: 'Fixed', exact: true }).click(); await wait(600);
  const afterFixed = await txt(p);
  info('panel after switching to Fixed', afterFixed);
  await expect('1344: after switching F-String -> Fixed the old text is gone', !afterFixed.includes('Hello {input}'), afterFixed.slice(0, 300));
  await type.click(); await page.getByRole('option', { name: 'Variable', exact: true }).click(); await wait(600);
  const combos = await p.getByRole('combobox').allInnerTexts();
  info('comboboxes after switching to Variable', combos);
  await expect('1345: Variable type shows a state-variable dropdown', (await p.getByRole('combobox').count()) >= 3, `comboboxes: ${await p.getByRole('combobox').count()}`);
  await shot('2-variable', p);
  await type.click(); await page.getByRole('option', { name: 'Fixed', exact: true }).click(); await wait(500);
  const fx = p.getByPlaceholder('The message the user will see'); await fx.click(); await page.keyboard.insertText('Please review this'); await wait(500);
});

await step(3, '1362: tooltip on the Input field info icon', async () => {
  const p = panel('HITL_1');
  const icons = p.getByTestId('pipeline-node-field-info');
  info('info icons in the panel', await icons.count());
  const tips = [];
  for (let i = 0; i < Math.min(await icons.count(), 6); i++) { await icons.nth(i).hover(); await wait(700); tips.push((await page.locator('[role=tooltip]:visible').allInnerTexts()).join(' / ')); }
  info('tooltips', tips);
  await expect('hovering an info icon shows a tooltip with real text (no TODO)', tips.some(t => t.length > 10) && !tips.some(t => /todo|lorem/i.test(t)), tips.join(' || '));
  await expect('the HITL panel has 9 info icons like dev (Name, Trigger, Input, USER MESSAGE, Type, Approve, Edit, Edit state key, Reject)', (await icons.count()) >= 9, `${await icons.count()} icons`, { defect: 'D2' });
  await shot('3-tooltip');
});

await step(4, '1351: End is not offered when dragging from the Edit handle', async () => {
  const p = panel('HITL_1');
  const edit = p.getByRole('combobox', { name: 'Route' });
  info('route combobox count', await edit.count());
  const editRoute = edit.nth(1);
  const disabled = await editRoute.isDisabled().catch(() => 'n/a');
  info('Edit route disabled before a state key is chosen', disabled);
  await p.getByRole('combobox', { name: 'Value' }).last().click();
  await page.getByRole('option', { name: 'reviewer_feedback', exact: true }).click().catch(async () => { await page.getByRole('option').first().click(); });
  await wait(500);
  await editRoute.click();
  const opts = await page.getByRole('option').allInnerTexts();
  info('Edit route options', opts);
  await expect('End is not among the Edit route options', !opts.some(o => /^end$/i.test(o.trim())), opts.join(', '));
  await page.getByRole('option', { name: 'LLM_2', exact: true }).click();
  await editRoute.click(); const approveOpts = await (async () => { await page.keyboard.press('Escape'); await edit.nth(0).click(); const o = await page.getByRole('option').allInnerTexts(); await page.keyboard.press('Escape'); return o; })();
  info('Approve route options', approveOpts);
  await expect('Approve route still offers End', approveOpts.some(o => /^end$/i.test(o.trim())), approveOpts.join(', '));
});

await step(5, '2014 + 1359: set routes and state key, collapse and expand ROUTER MAPPING, save and reload', async () => {
  const p = panel('HITL_1');
  const routes = p.getByRole('combobox', { name: 'Route' });
  await routes.nth(0).click(); await page.getByRole('option', { name: 'LLM_1', exact: true }).click();
  await routes.nth(2).click(); await page.getByRole('option', { name: 'LLM_2', exact: true }).click();
  const before = await routes.allInnerTexts();
  info('routes set', before);
  const head = p.getByRole('button', { name: 'ROUTER MAPPING' });
  await head.click(); await wait(500); await head.click(); await wait(500);
  const after = await routes.allInnerTexts();
  await expect('1359: route values are kept after collapse and expand', JSON.stringify(before) === JSON.stringify(after), `${before} -> ${after}`);
  const persisted = page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/version/prompt_lib/') && r.status() < 400, { timeout: 30000 });
  await page.getByTestId('pipeline-save-button').click(); await persisted;
  await wait(1500);
  const saveDisabled = await page.getByTestId('pipeline-save-button').isDisabled().catch(() => 'n/a');
  await expect('after Save the editor is clean again (Save disabled, as on dev)', saveDisabled === true, `save disabled: ${saveDisabled}`, { defect: 'D6' });
  // leave the editor through the app's own navigation (no page reload), then open the pipeline again from the list
  await page.getByRole('link', { name: 'Pipelines' }).first().click().catch(async () => { await page.getByText('Pipelines', { exact: true }).first().click(); });
  await wait(1500);
  const leave = page.getByTestId('nav-blocker-dialog');
  const leaveShown = await leave.isVisible().catch(() => false);
  info('leave-page dialog after Save', leaveShown);
  await expect('no "unsaved changes" dialog after Save (dev: none)', !leaveShown, `dialog shown: ${leaveShown}`);
  if (leaveShown) { await leave.getByRole('button', { name: 'Confirm' }).click(); }
  await wait(2500);
  await page.getByText(pl.name, { exact: true }).first().click(); 
  await page.locator('.react-flow__node[data-id="HITL_1"]').waitFor({ timeout: 30000 }); await wait(1500);
  await page.locator('.react-flow__node[data-id="HITL_1"]').click({ force: true });
  await panel('HITL_1').waitFor({ timeout: 10000 });
  const r2 = await panel('HITL_1').getByRole('combobox', { name: 'Route' }).allInnerTexts();
  const t2 = await txt(panel('HITL_1'));
  info('after reload', t2);
  await expect('2014: all three routes persist after save and reload', JSON.stringify(r2) === JSON.stringify(before), `${before} -> ${r2}`);
  await expect('2014: the edit state key persists', /reviewer_feedback/.test(t2), t2.slice(0, 400));
  await shot('5-after-reload', panel('HITL_1'));
});

await step(6, '1354 + 1361: YAML shows the HITL fields; a YAML edit shows in Flow', async () => {
  await page.getByRole('button', { name: 'YAML', exact: true }).click(); await wait(2000);
  await shot('6-yaml');
  // CodeMirror renders only the visible lines: read and write the whole document through the editor view
  const readYaml = () => page.evaluate(() => { const c = document.querySelector('.cm-content'); const v = c && (c.cmView?.view || c.cmTile?.view); return v ? v.state.doc.toString() : ''; });
  const yaml = await readYaml();
  info('yaml text', yaml.slice(-400));
  await expect('YAML has the hitl node with routes and edit_state_key', /type:\s*hitl/.test(yaml) && /edit_state_key/.test(yaml) && /approve/.test(yaml) && /reject/.test(yaml), yaml.slice(-300));
  await expect('YAML has user_message', /user_message/.test(yaml), yaml.slice(-300));
  await page.evaluate(t => { const c = document.querySelector('.cm-content'); const v = c.cmView?.view || c.cmTile?.view; v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: t } }); }, yaml.replace('Please review this', 'Please verify'));
  await wait(800);
  await page.getByRole('button', { name: 'Flow', exact: true }).click(); await wait(1500);
  await page.locator('.react-flow__node[data-id="HITL_1"]').click({ force: true });
  await panel('HITL_1').waitFor({ timeout: 10000 });
  const ft = await txt(panel('HITL_1'));
  info('panel after the YAML edit', ft.slice(0, 300));
  await expect('1361: the YAML edit (Please verify) shows in the Flow panel', ft.includes('Please verify') || (await panel('HITL_1').locator('textarea, input').evaluateAll(a => a.map(x => x.value).join('|'))).includes('Please verify'), ft.slice(0, 300));
});

await step(7, '1352: node panel has Make entrypoint, Duplicate and Delete; 1356: HITL as entry point', async () => {
  const p = panel('HITL_1');
  const mk = p.getByTestId('pipeline-node-panel-make-entrypoint');
  info('footer controls', [await mk.count(), await p.getByTestId('pipeline-node-panel-duplicate').count(), await p.getByTestId('pipeline-node-panel-delete').count()]);
  await expect('the panel offers Make Entrypoint, Duplicate and Delete', (await mk.count()) === 1 && (await p.getByTestId('pipeline-node-panel-duplicate').count()) === 1 && (await p.getByTestId('pipeline-node-panel-delete').count()) === 1, 'footer');
  await shot('7-menu');
  await mk.click(); await wait(1000);
  const card = page.locator('.react-flow__node[data-id="HITL_1"]');
  await expect('the HITL card now shows the Entrypoint badge', /entrypoint/i.test(await card.innerText()), await txt(card));
  await expect('Make Entrypoint is no longer offered on the entry node', (await p.getByTestId('pipeline-node-panel-make-entrypoint').count()) === 0, `make-entrypoint buttons: ${await p.getByTestId('pipeline-node-panel-make-entrypoint').count()}`);
  await shot('7-entry');
});
