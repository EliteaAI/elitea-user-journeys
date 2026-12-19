// UJ-GOVERNANCE-001 — Define what good looks like and get a verdict · journey doc journeys/governance/UJ-GOVERNANCE-001-weighted-verdict.md · run: ./run.sh UJ-GOVERNANCE-001
// SPEC j1-weighted-verdict — UJ-GOVERNANCE-001: define what good looks like (dataset + 3 weighted dimensions), run, get a verdict
// Journey:  JOURNEYS.md J1 (UJ-GOVERNANCE-001) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a project default chat model (the agent turn and the AI judge both run on the agent version's model)
// Fixtures: step 0 over the API, fresh() names: QA5-eval-capitals-<run> (answers in English and ends with Ref: EVL1-1-<run>),
//           qa5-evl1-capitals-<run> (3 cases: France/Japan/Italy), 3 AI dimensions (0..100, target >= 70, weight 1):
//           qa5-evl1-correct (names the right capital → 100), qa5-evl1-marker (ends with the marker → 100),
//           qa5-evl1-french (answer in French → the English answer scores 0, so the weights decide the headline).
//           The weights (correct 4, french 2, marker 1 = old Critical/Medium/Low) are set in the UI in step 3.
// Expected: old app (dev, run #180) headline 71.43 = (4·100 + 1·100 + 2·0) / 7, Met all targets 0, Missed 3; the plain mean
//           would be 66.67.
// Known:    D-W (step 8) headline ignores the weights — services/elitea-main/internal/api/v2/evaluation/orchestrator.go:930-934
//           D-T (step 7) the scorecard shows no target Met/Missed per result or per dimension
//           D-V (step 9) the run shows no verdict / no "met all targets · missed" summary
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL1-1-${RUN}`;
const WEIGHTS = { correct: 4, french: 2, marker: 1 };
let bot, ds, dims = {}, runId;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewLibrary: () => page.getByTestId('evaluation-view-library'),
  viewDatasets: () => page.getByTestId('evaluation-view-datasets'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  dsRow: id => page.getByTestId(`evaluation-dataset-row-${id}`),
  dimRow: id => page.getByTestId(`evaluation-dimension-row-${id}`),
  dimEdit: id => page.getByTestId(`evaluation-dimension-edit-${id}`),
  dimWeightTag: id => page.getByTestId(`evaluation-dimension-tag-importance-${id}`),
  editor: () => page.getByTestId('dimension-editor-dialog'),
  weightInput: () => page.getByTestId('dimension-weight-input').locator('input'),
  editorSave: () => page.getByTestId('dimension-editor-dialog').getByRole('button', { name: 'Save', exact: true }),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  headline: () => page.getByTestId('run-scorecard').getByTestId('scorecard-headline'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
};
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const clean = s => (s || '').replace(/​/g, '');

await step(0, 'Seed fixtures (API): agent, dataset with 3 cases, 3 AI dimensions', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-eval-capitals'), description: 'J1 eval fixture: answers capital-city questions.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You answer questions about capital cities in English. Answer in one short sentence that names the capital. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl1-capitals'), application_id: Number(bot.id), is_shared: false } });
  const cases = [];
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo'], ['Italy', 'Rome']]) {
    const r = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`,
      { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
    cases.push(r.json?.id);
  }
  info('cases', cases);
  const rub = {
    correct: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.',
    marker: `100 when the output ends with a line that is exactly ${MARK}, 0 otherwise.`,
    french: '100 when the answer sentence is written in French, 0 when it is written in any other language.',
  };
  for (const k of ['correct', 'marker', 'french']) {
    dims[k] = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: {
      name: fresh(`qa5-evl1-${k}`), description: rub[k], tier: 'project', application_id: null, allowed_engines: ['ai'],
      scale_type: 'continuous', scale_min: 0, scale_max: 100, polarity: 'higher_better', default_weight: 1,
      default_target: 70, default_target_operator: '>=', code: '', return_contract: '' } });
  }
  await note('fixtures', fixtures);
});

await step(1, 'Agent → Evaluation → Datasets: the dataset is listed with 3 cases', async () => {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).waitFor({ timeout: 20000 }).catch(() => {});
  const t = clean(await loc('dsRow', ds.id).innerText().catch(() => ''));
  await shot('1-datasets', loc('panel'));
  await expect('the dataset is listed with 3 cases', t.includes(ds.name) && /3 case/.test(t), t);
});

await step(2, 'Library: the 3 dimensions are listed (AI, target >= 70)', async () => {
  await loc('viewLibrary').click();
  await loc('dimRow', dims.correct.id).waitFor({ timeout: 20000 }).catch(() => {});
  const rows = [];
  for (const k of ['correct', 'marker', 'french']) rows.push(clean(await loc('dimRow', dims[k].id).innerText().catch(() => '')));
  await shot('2-library', loc('panel'));
  await expect('the 3 dimensions are listed', rows.every((r, i) => r.includes(dims[['correct', 'marker', 'french'][i]].name)), rows.join(' | '));
  await expect('each shows AI and its target >= 70', rows.every(r => /\bAI\b/.test(r) && /Target >= 70/.test(r)), rows.join(' | '));
});

await step(3, 'Set the weights: correct 4, french 2, marker 1', async () => {
  for (const k of ['correct', 'french']) {
    await loc('dimEdit', dims[k].id).click();
    await loc('editor').waitFor({ timeout: 15000 });
    await loc('weightInput').fill(String(WEIGHTS[k]));
    if (k === 'correct') await shot('3-editor', loc('editor'));
    await loc('editorSave').click();
    await loc('editor').waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    await poll(() => loc('dimWeightTag', dims[k].id).innerText().catch(() => ''), s => s.includes(`Weight ${WEIGHTS[k]}`), 15000, 500);
  }
  const tags = {};
  for (const k of ['correct', 'marker', 'french']) tags[k] = clean(await loc('dimWeightTag', dims[k].id).innerText().catch(() => ''));
  await shot('3-weights', loc('panel'));
  await expect('the rows show Weight 4 / 1 / 2', tags.correct === 'Weight 4' && tags.marker === 'Weight 1' && tags.french === 'Weight 2', JSON.stringify(tags));
});

await step(4, 'Runs: pick the dataset and the 3 dimensions → Run evaluation: the run appears', async () => {
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  await wait(1500);
  const before = await runIds();
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  for (const k of ['correct', 'marker', 'french']) {
    const cb = loc('runDim', dims[k].id);
    if (!(await cb.isChecked().catch(() => false))) await cb.click();
  }
  await shot('4-form', loc('form'));
  await expect('"Run evaluation" is enabled with a dataset and 3 dimensions chosen', await loc('start').isEnabled(),
    clean(await loc('form').innerText()).slice(-200));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => !before.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = await page.getByTestId('run-start-error').innerText().catch(() => '');
  const t = clean(await rowText(runId));
  await shot('4-run', page.getByTestId('evaluation-runs-view'));
  await expect('a new run row appears with its progress', !!runId && /of 3 case/.test(t), `${runId}: ${t} ${err}`);
  if (!runId) throw new Error(`no run started: ${err}`);
  fixtures.run = { kind: 'eval_run', id: runId };
});

await step(5, 'Wait for completion: finished, 3 of 3 cases, a score', async () => {
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('5-done', loc('runRow', runId));
  await expect('the run finished', /^finished/m.test(t), t);
  await expect('3 of 3 cases done', /3 of 3 case/.test(t), t);
  await expect('the row shows a score', /Score \d/.test(t), t);
});

let res = [];
await step(6, 'Open the scorecard: every case scored on every dimension', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(() => loc('results').count(), n => n >= 9, 30000, 1000);
  await wait(2000);
  res = (await loc('results').allInnerTexts()).map(clean);
  await shot('6-scorecard', loc('card'));
  await expect('9 results (3 cases × 3 dimensions), each with a score', res.length === 9 && res.every(r => /\d+(\.\d+)? \/ 100/.test(r)), res.join(' | ').slice(0, 700));
  const zero = res.filter(r => /\b0 \/ 100/.test(r)).length, full = res.filter(r => /100 \/ 100/.test(r)).length;
  await expect('the judge scored as the rubrics say: 6 × 100, 3 × 0 (French)', full === 6 && zero === 3, `100: ${full}, 0: ${zero}`);
  info('a result row names its dimension', res.every(r => /qa5-evl1-(correct|marker|french)/.test(r)) ? 'yes' : `no: ${res[0]}`);
});

await step(7, 'Each result and each dimension shows its target Met / Missed', async () => {
  const body = clean(await loc('card').innerText());
  await shot('7-targets', loc('card'));
  await expect('results say Met or Missed against target >= 70', res.filter(r => /\bMet\b/.test(r)).length === 6 && res.filter(r => /\bMissed\b/.test(r)).length === 3,
    res.slice(0, 3).join(' | ').slice(0, 400), { defect: 'D-T' });
  await expect('a per-dimension row shows the French dimension missed (0/3 met)', new RegExp(`${dims.french.name}[\\s\\S]{0,120}0\\s*/\\s*3`).test(body),
    body.slice(0, 400), { defect: 'D-T' });
});

await step(8, 'Headline: one weighted score per run (old 71.43)', async () => {
  const h = clean(await loc('headline').innerText().catch(() => ''));
  const row = clean(await rowText(runId));
  await shot('8-headline', loc('card'));
  info('headline', h); info('run row', row);
  await expect('one headline score per run is shown', /Overall \d+(\.\d+)? \/ 100/.test(h), h);
  await expect('the headline applies the weights: Overall 71.43 / 100 (plain mean 66.67)', /Overall 71\.4\d? \/ 100/.test(h), h, { defect: 'D-W' });
});

await step(9, 'Verdict: the run says how many cases met all targets and how many missed', async () => {
  const body = clean(await loc('card').innerText());
  const row = clean(await rowText(runId));
  await shot('9-verdict', loc('card'));
  await expect('the scorecard or run row shows met-all-targets 0 and missed 3 (or a Passed / Warning / Failed verdict)',
    /(Met all targets|met all)[^\d]{0,20}0[\s\S]{0,80}Missed[^\d]{0,20}3|\b(Passed|Warning|Failed)\b/.test(body + '\n' + row),
    (row + ' || ' + body.slice(0, 300)), { defect: 'D-V' });
});
