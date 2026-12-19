// UJ-GOVERNANCE-003 — Let ELITEA draft the scoring rules from my instructions · journey doc journeys/governance/UJ-GOVERNANCE-003-drafted-dimensions.md · run: ./run.sh UJ-GOVERNANCE-003
// SPEC j3-drafted-dimensions — UJ-GOVERNANCE-003: write the scoring rules (rubric, weight, target), keep one in the project
//           library and one agent-only, and score a run with both
// Journey:  JOURNEYS.md J3 (UJ-GOVERNANCE-003) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
// Needs:    a project default chat model (the agent turn and the AI judge both run on the agent version's model)
// Fixtures: step 0 over the API, fresh() names: QA5-eval-capitals3-<run> (answers in English, ends with Ref: EVL3-1-<run>),
//           a second agent QA5-eval-other3-<run> (only to look at its Library), dataset qa5-evl3-capitals-<run>
//           (2 cases: France, Japan). The two dimensions are written in the UI (steps 2–3).
// Scope:    user decision 2026-12-18 — NG has no AI drafting of dimensions (DEFECTS-PENDING P8): step 1 asserts the
//           Build with AI entry as the correct behaviour tagged P8; the rest is manual dimensions in the Library.
// Expected: old app (dev, suite 33, run #183): Build with AI drafted 5 dimensions from the agent's instructions (one cites
//           its Ref: EVL3-1 marker); 2 tuned + saved (one "Available across the project", one agent-only); Total 96.97,
//           Met all targets 2, per-dimension table with both names.
// Known:    P8 (step 1) no AI-drafted dimensions — services/elitea-main/internal/api/v2/evaluation/dimension.go:10
//           ("no `generate_eval_dimensions`"); P12 (step 8) the scorecard does not name the dimensions / no per-dimension
//           table — apps/elitea-web/src/features/agent-evaluation/ui/RunScorecard.tsx:141-156
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL3-1-${RUN}`;
const DIM = {
  lib: { name: fresh('qa5-evl3-capital'), tier: 'project', weight: '3', target: '90',
    rubric: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise. Ref: EVL3-4' },
  own: { name: fresh('qa5-evl3-marker'), tier: 'agent_adhoc', weight: '1', target: '70',
    rubric: `100 when the output ends with a line that is exactly ${MARK}, 0 otherwise. Ref: EVL3-5` },
};
let bot, other, ds, runId;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewLibrary: () => page.getByTestId('evaluation-view-library'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  library: () => page.getByTestId('evaluation-library-view'),
  addDim: () => page.getByTestId('evaluation-library-view').getByRole('button', { name: 'New dimension' }),
  aiDraft: () => page.getByTestId('evaluation-panel').locator('button, [role="menuitem"], [role="tab"]').filter({ hasText: /build with ai|generate|draft with ai/i }),
  aiDraftLabelled: () => page.getByTestId('evaluation-panel').getByRole('button', { name: /build with ai|generate|draft/i }),
  dimRows: () => page.locator('[data-testid^="evaluation-dimension-row-"]'),
  dimRow: id => page.getByTestId(`evaluation-dimension-row-${id}`),
  dimEdit: id => page.getByTestId(`evaluation-dimension-edit-${id}`),
  editor: () => page.getByTestId('dimension-editor-dialog'),
  editorPaper: () => page.getByTestId('dimension-editor-dialog').locator('.MuiDialog-paper, [role="dialog"]').last(),
  nameInput: () => page.getByTestId('dimension-name-input').locator('input'),
  rubricInput: () => page.getByTestId('dimension-rubric-input').locator('textarea').first(),
  tierSelect: () => page.locator('#dimension-tier-select'),
  polaritySelect: () => page.locator('#dimension-polarity-select'),
  operatorSelect: () => page.locator('#dimension-target-operator-select'),
  selectOption: v => page.getByTestId(`select-option-${v}`),
  weightInput: () => page.getByTestId('dimension-weight-input').locator('input'),
  targetInput: () => page.getByTestId('dimension-target-input').locator('input'),
  editorError: () => page.getByTestId('dimension-editor-error'),
  editorCreate: () => page.getByTestId('dimension-editor-dialog').getByRole('button', { name: 'Create', exact: true }),
  editorCancel: () => page.getByTestId('dimension-editor-dialog').getByRole('button', { name: 'Cancel', exact: true }),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
};
const clean = s => (s || '').replace(/​/g, '');
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const libNames = async () => (await loc('dimRows').allInnerTexts()).map(clean);
const dimIdOf = async name => {
  const el = loc('dimRows').filter({ hasText: name }).first();
  return ((await el.getAttribute('data-testid').catch(() => '')) || '').replace('evaluation-dimension-row-', '');
};
const openEvaluation = async (agentId, view) => {
  await openApp(`agents/all/${agentId}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc(view).click();
  await wait(1500);
};
const choose = async (select, value) => { await loc(select).click(); await loc('selectOption', value).click(); await wait(300); };
const writeDimension = async (d, shotName) => {
  await loc('addDim').click();
  await loc('editor').waitFor({ timeout: 15000 });
  await loc('nameInput').fill(d.name);
  await loc('rubricInput').fill(d.rubric);
  await choose('tierSelect', d.tier);
  await choose('polaritySelect', 'higher_better');
  await loc('weightInput').fill(d.weight);
  await choose('operatorSelect', '>=');
  await loc('targetInput').fill(d.target);
  await shot(shotName, loc('editorPaper'));
  await loc('editorCreate').click();
  await loc('editor').waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
  const err = await loc('editorError').innerText().catch(() => '');
  await poll(() => loc('dimRows').filter({ hasText: d.name }).count(), n => n > 0, 15000, 500);
  d.id = await dimIdOf(d.name);
  if (d.id) fixtures[d.name] = { kind: 'dimension', id: d.id };
  return err;
};
const scopeOf = async id => {
  await loc('dimEdit', id).click();
  await loc('editor').waitFor({ timeout: 15000 });
  const s = clean(await loc('tierSelect').innerText().catch(() => ''));
  return s;
};

await step(0, 'Seed fixtures (API): agent, a second agent, dataset with 2 cases', async () => {
  const agent = (name, desc) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh(name), description: desc, type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You answer questions about capital cities in English. Answer in one short sentence that names the capital and give one fact about the city. Never answer questions that are not about capital cities; politely refuse them. Then end with a line that is exactly: ${MARK}` }] } });
  bot = await agent('QA5-eval-capitals3', 'J3 eval fixture: answers capital-city questions.');
  other = await agent('QA5-eval-other3', 'J3 eval fixture: a second agent, used to look at its Library only.');
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl3-capitals'), application_id: Number(bot.id), is_shared: false } });
  const cases = [];
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo']]) {
    const r = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`,
      { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
    cases.push(r.json?.id);
  }
  info('cases', cases);
  await note('fixtures', fixtures);
});

await step(1, 'Library: let ELITEA draft dimensions from the agent instructions (Build with AI)', async () => {
  await openEvaluation(bot.id, 'viewLibrary');
  await loc('library').waitFor({ timeout: 20000 });
  const n = (await loc('aiDraft').count()) + (await loc('aiDraftLabelled').count());
  const add = await loc('addDim').isVisible().catch(() => false);
  await shot('1-library', loc('library'));
  if (add) {
    await loc('addDim').click();
    await loc('editor').waitFor({ timeout: 15000 }).catch(() => {});
    const inEditor = await loc('editor').locator('button').filter({ hasText: /build with ai|generate|draft/i }).count();
    await shot('1-new-opens-editor', loc('editorPaper'));
    info('"New dimension" opens the blank manual editor directly (no Select / Create manually / Build with AI menu)', `AI controls in the editor: ${inEditor}`);
    await loc('editorCancel').click().catch(() => page.keyboard.press('Escape'));
    await loc('editor').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  }
  await expect('a "New dimension" control is offered', add, `add: ${add}`);
  await expect('a Build with AI (draft dimensions from the agent instructions) control is offered', n > 0,
    `AI-draft controls: ${n}; library header: ${clean(await loc('library').innerText()).slice(0, 160)}`, { defect: 'P8' });
});

await step(2, 'Write dimension 1 in the Project library: rubric, weight 3, target >= 90', async () => {
  const err = await writeDimension(DIM.lib, '2-editor');
  const row = clean(await loc('dimRow', DIM.lib.id).innerText().catch(() => ''));
  await shot('2-row', loc('dimRow', DIM.lib.id));
  await expect('the dimension is listed in the Library', !!DIM.lib.id && row.includes(DIM.lib.name), `${row} ${err}`);
  await expect('its row shows AI, Target >= 90 and Weight 3', /\bAI\b/.test(row) && /Target >= 90/.test(row) && /Weight 3\b/.test(row), row);
});

await step(3, 'Write dimension 2 for this agent only: rubric, weight 1, target >= 70', async () => {
  const err = await writeDimension(DIM.own, '3-editor');
  const row = clean(await loc('dimRow', DIM.own.id).innerText().catch(() => ''));
  await shot('3-library', loc('library'));
  await expect('the agent-only dimension is listed in this agent\'s Library', !!DIM.own.id && row.includes(DIM.own.name), `${row} ${err}`);
  await expect('its row shows AI, Target >= 70 and Weight 1', /\bAI\b/.test(row) && /Target >= 70/.test(row) && /Weight 1\b/.test(row), row);
});

await step(4, 'Reopen both: the scopes read "Project library" and "This agent only"', async () => {
  const sLib = await scopeOf(DIM.lib.id);
  await shot('4-scope-project', loc('editorPaper'));
  await loc('editorCancel').click(); await loc('editor').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  const sOwn = await scopeOf(DIM.own.id);
  const rub = await loc('rubricInput').inputValue().catch(() => '');
  await shot('4-scope-agent', loc('editorPaper'));
  await loc('editorCancel').click(); await loc('editor').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await expect('dimension 1 scope reads "Project library"', /Project library/.test(sLib), sLib);
  await expect('dimension 2 scope reads "This agent only" and keeps its rubric', /This agent only/.test(sOwn) && rub.includes('Ref: EVL3-5'), `${sOwn} | ${rub.slice(0, 80)}`);
});

await step(5, 'Another agent\'s Library: the project dimension is there, the agent-only one is not', async () => {
  await openEvaluation(other.id, 'viewLibrary');
  await loc('library').waitFor({ timeout: 20000 });
  await poll(() => loc('dimRows').count(), n => n > 0, 15000, 500);
  const names = await libNames();
  await shot('5-other-agent', loc('library'));
  await expect('the Project library dimension is listed for the other agent', names.some(r => r.includes(DIM.lib.name)), names.length + ' rows');
  await expect('the agent-only dimension is not listed for the other agent', !names.some(r => r.includes(DIM.own.name)), names.filter(r => /qa5-evl3/.test(r)).join(' | '));
});

await step(6, 'Runs: pick the dataset and both dimensions → Run evaluation', async () => {
  await openEvaluation(bot.id, 'viewRuns');
  await loc('form').waitFor({ timeout: 20000 });
  await wait(1500);
  const before = await runIds();
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  for (const d of [DIM.lib, DIM.own]) {
    const cb = loc('runDim', d.id);
    if (!(await cb.isChecked().catch(() => false))) await cb.click();
  }
  const offered = [await loc('runDim', DIM.lib.id).count(), await loc('runDim', DIM.own.id).count()];
  await shot('6-form', loc('form'));
  await expect('both dimensions are offered in the run form', offered.every(n => n > 0), JSON.stringify(offered));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => !before.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = await page.getByTestId('run-start-error').innerText().catch(() => '');
  const t = clean(await rowText(runId));
  await shot('6-run', page.getByTestId('evaluation-runs-view'));
  await expect('a new run row appears for 2 cases', !!runId && /of 2 case/.test(t), `${runId}: ${t} ${err}`);
  if (!runId) throw new Error(`no run started: ${err}`);
  fixtures.run = { kind: 'eval_run', id: runId };
});

await step(7, 'Wait for completion: finished, 2 of 2 cases', async () => {
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('7-done', loc('runRow', runId));
  await expect('the run finished with 2 of 2 cases and a score', /^finished/m.test(t) && /2 of 2 case/.test(t) && /Score \d/.test(t), t);
});

await step(8, 'Scorecard: both dimensions scored on every case and named', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(() => loc('results').count(), n => n >= 4, 30000, 1000);
  await wait(2000);
  const res = (await loc('results').allInnerTexts()).map(clean);
  const body = clean(await loc('card').innerText());
  await shot('8-scorecard', loc('cardPaper'));
  await expect('4 results (2 cases × 2 dimensions), each with a score', res.length === 4 && res.every(r => /\d+(\.\d+)? \/ 100/.test(r)), res.join(' | ').slice(0, 500));
  info('scores', res.map(r => (r.match(/\d+(\.\d+)? \/ 100/) || ['?'])[0]).join(', '));
  await expect('the scorecard names both dimensions (a per-dimension row each)', body.includes(DIM.lib.name) && body.includes(DIM.own.name),
    body.slice(0, 300), { defect: 'P12' });
});
