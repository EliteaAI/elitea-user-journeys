// UJ-MODELCONFIG-001 — Add our own model and use it · journey doc journeys/model_configuration/UJ-MODELCONFIG-001-add-model-use.md · run: ./run.sh UJ-MODELCONFIG-001
// SPEC j1-add-model-use — Add our own model and use it (add an LLM on the project credential, see it ready, pick it in chat, get an answer)
// Journey:  JOURNEYS.md J1 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    an AI credential in the project (default title `Dial`, SPEC_VARS CRED_TITLE) whose provider serves the model
//           MODEL_NAME (default gpt-6-astra-2026-09-03); a shared model for the control (CONTROL_MODEL, default GPT-5.6-Terra)
// Fixtures: the model is made IN THE UI (it is the journey), name qa5-mc-<run stamp>; it stays as test data
// Known:    #4826 — an added model is "Not usable" and missing from the chat model list (steps 2, 3, 4)
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const V = (ENV.VARS || {});
const CRED = V.CRED_TITLE || 'Dial', MODEL = V.MODEL_NAME || 'gpt-6-astra-2026-09-03', CONTROL = V.CONTROL_MODEL || 'GPT-5.6-Terra';
const MARK = `Ref: MC-${RUN}`;
const NAME = fresh('qa5-mc');
var L = {
  addModel: () => page.getByRole('button', { name: /^(Add model|Create configuration)$/ }).first(),
  section: t => page.getByRole('button', { name: new RegExp(`^${t}\\b`) }).first(),
  card: name => page.getByText(name, { exact: true }).first(),
  displayName: () => page.locator('input').first(),                 // the form's first input = display name (no label)
  credCombo: () => page.getByRole('combobox', { name: 'ai_credentials' }),
  option: t => page.getByRole('option', { name: t, exact: true }),
  modelName: () => page.getByRole('textbox', { name: 'Name', exact: true }).last(),
  maxOut: () => page.getByRole('textbox', { name: 'Max Output Tokens' }),
  testConn: () => page.getByRole('button', { name: 'Test connection' }),
  save: () => page.getByTestId('page-toolbar').getByRole('button', { name: 'Save' }),
  orchestratorOn: () => page.getByRole('button', { name: /Click to switch to raw LLM chat/ }),
  orchestratorOff: () => page.getByRole('button', { name: /Click to enable Orchestrator mode/ }),
  modelPicker: () => page.getByLabel('Select LLM Model').getByRole('button').first(),
  pickerOption: t => page.getByRole('menuitem', { name: new RegExp(`^${t}\\b`) }).or(page.getByRole('option', { name: new RegExp(`^${t}\\b`) })).first(),
};
const cardStatus = name => page.evaluate(n => {
  const el = [...document.querySelectorAll('main *')].find(e => e.childElementCount === 0 && e.textContent.trim() === n);
  let c = el; for (let i = 0; i < 4 && c; i++) c = c.parentElement;
  return c ? c.innerText.replace(/\s+/g, ' ').slice(0, 160) : '';
}, name);
const pickerList = async () => {
  await loc('modelPicker').click(); await wait(1200);
  const items = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem],[role=option]')].map(o => o.innerText.split('\n')[0].trim()).filter(Boolean));
  return items;
};
const toRawChat = async () => { if (await loc('orchestratorOn').isVisible().catch(() => false)) { await loc('orchestratorOn').click(); await wait(800); } };
const restoreOrchestrator = async () => { if (await loc('orchestratorOff').isVisible().catch(() => false)) await loc('orchestratorOff').click(); };

await step(0, 'Seed: none (credential already in project); the credential is listed under AI Credentials', async () => {
  await openApp('settings/model-configuration', loc('section', 'AI Credentials'));
  await loc('section', 'AI Credentials').click(); await wait(800);
  await shot('0');
  await expect(`the AI credential "${CRED}" is listed`, await loc('card', CRED).isVisible().catch(() => false), CRED);
});

await step(1, 'Add an LLM model on the credential and Test connection', async () => {
  await openApp('settings/create-configuration/llm_model', loc('testConn'));
  await loc('displayName').fill(NAME);
  await loc('credCombo').click(); await loc('option', CRED).click();
  await loc('modelName').fill(MODEL);
  await loc('maxOut').fill('16000');
  await loc('testConn').click();
  const ok = await waitText(/Connected in [\d.]+ ?s/, 60000);
  await shot('1');
  await expect('Test connection says the model is reachable ("Connected in N s")', ok,
    ok ? 'Connected' : (await page.locator('main').innerText()).match(/Test connection[\s\S]{0,160}/)?.[0]);
});

await step(2, 'Save: the new card is listed and is not "Not usable"', async () => {
  await loc('save').click();
  await poll(() => page.url(), u => /model-configuration/.test(u), 30000);
  await openApp('settings/model-configuration', loc('card', NAME));
  const st = await cardStatus(NAME);
  await shot('2', loc('card', NAME));
  await expect('the new model card is listed', !!st, st || 'no card');
  await expect('the new model is ready (old app: "OK • Local"), not "Not usable"', !!st && !/Not usable/i.test(st), st, { defect: 'D1' });
});

let list = [];
await step(3, 'Chat (Orchestrator off): the new model is in "Select LLM Model"', async () => {
  await newChat();
  await toRawChat();
  list = await pickerList();
  await shot('3');
  await note('chat model list', { items: list });
  await expect(`the chat model list offers the new model ${NAME}`, list.includes(NAME), list.join(', '), { defect: 'D1' });
});

await step(4, 'Pick it and send: the reply carries the marker', async () => {
  const has = list.includes(NAME);
  if (has) { await loc('pickerOption', NAME).click(); }
  else { await page.keyboard.press('Escape'); }
  info('picked', has ? NAME : `not in the list — control: sending on ${CONTROL}`);
  if (!has) { await loc('modelPicker').click(); await loc('pickerOption', CONTROL).click(); }
  await send(`Reply with exactly one line: ${MARK}`);
  const r = await waitReply(/Ref: MC-/, 150000);
  await shot('4', await lastMessage());
  await restoreOrchestrator();
  if (has) await expect('the new model answers with this run\'s marker', r.text.includes(MARK), r.text.slice(-200), { defect: 'D1' });
  else {
    await expect('the new model answers with this run\'s marker', false, 'model not selectable (step 3)', { defect: 'D1' });
    info(`control: ${CONTROL} answers with the marker`, r.text.includes(MARK) ? 'yes' : r.text.slice(-200));
  }
});
