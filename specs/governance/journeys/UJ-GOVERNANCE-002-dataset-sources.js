// UJ-GOVERNANCE-002 — Build the dataset from what I already have · journey doc journeys/governance/UJ-GOVERNANCE-002-dataset-sources.md · run: ./run.sh UJ-GOVERNANCE-002
// SPEC j2-dataset-sources — UJ-GOVERNANCE-002: build the dataset from what I already have, exclude a bad case, the next run skips it
// Journey:  JOURNEYS.md J2 (UJ-GOVERNANCE-002) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 2
// Needs:    a project default chat model (the agent turn and the AI judge both run on the agent version's model)
// Fixtures: step 0 over the API, fresh() names: QA5-eval-capitals2-<run> (answers in English, ends with Ref: EVL2-1-<run>),
//           an EMPTY dataset qa5-evl2-capitals-<run>, one AI dimension qa5-evl2-correct-<run> (0..100, target >= 70).
//           The cases are typed in the UI (step 3): France, Italy, Spain, Canada; Spain is excluded in step 6.
// Scope:    user decision 2026-12-18 — NG is verified on hand-typed cases + exclude + next run; import (CSV/JSON/JSONL) and
//           promote-from-chat are absent in NG (DEFECTS-PENDING P7) and asserted as the correct behaviour tagged P7.
// Expected: old app (dev, suite 32, run #181): 4 cases from Manual / Import / Chats, Spain unticked → "3 / 4 active",
//           the run scores Case #86/#87/#89 only, Cases 3.
// Known:    P7 (steps 2, 4, 5) no dataset import and no promote-from-chat —
//           apps/elitea-web/src/features/agent-evaluation/ui/EvaluationDatasetsView.tsx:7-10,
//           services/elitea-main/internal/api/v2/evaluation/dataset.go:33-41
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL2-1-${RUN}`;
const CASES = [['France', 'Paris'], ['Italy', 'Rome'], ['Spain', 'Madrid'], ['Canada', 'Ottawa']];
const BAD = 'Spain';
let bot, ds, dim, runId, badId;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewDatasets: () => page.getByTestId('evaluation-view-datasets'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  dsView: () => page.getByTestId('evaluation-datasets-view'),
  dsRow: id => page.getByTestId(`evaluation-dataset-row-${id}`),
  casesPanel: () => page.getByTestId('dataset-cases-panel'),
  activeCount: () => page.getByTestId('dataset-cases-active-count'),
  caseInput: () => page.getByTestId('dataset-case-input'),
  caseExpected: () => page.getByTestId('dataset-case-expected'),
  caseAdd: () => page.getByTestId('dataset-case-add'),
  caseError: () => page.getByTestId('dataset-case-error'),
  caseTexts: () => page.locator('[data-testid^="dataset-case-input-text-"]'),
  caseInclude: id => page.getByTestId(`dataset-case-include-${id}`),
  importCtl: () => page.getByTestId('evaluation-panel').getByRole('button', { name: /import/i }),
  promoteCtl: () => page.getByTestId('evaluation-panel').getByRole('button', { name: /from chat|promote|chats? (and|&) runs/i }),
  addMenuItems: () => page.getByRole('menuitem'),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
};
const clean = s => (s || '').replace(/​/g, '');
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const dsRowText = async () => clean(await loc('dsRow', ds.id).innerText().catch(() => ''));
const caseIdOf = async country => {
  const el = loc('caseTexts').filter({ hasText: `capital of ${country}` }).first();
  return ((await el.getAttribute('data-testid').catch(() => '')) || '').replace('dataset-case-input-text-', '');
};

await step(0, 'Seed fixtures (API): agent, an empty dataset, 1 AI dimension', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-eval-capitals2'), description: 'J2 eval fixture: answers capital-city questions.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You answer questions about capital cities in English. Answer in one short sentence that names the capital. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl2-capitals'), application_id: Number(bot.id), is_shared: false } });
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: {
    name: fresh('qa5-evl2-correct'), tier: 'project', application_id: null, allowed_engines: ['ai'],
    description: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.',
    scale_type: 'continuous', scale_min: 0, scale_max: 100, polarity: 'higher_better', default_weight: 1,
    default_target: 70, default_target_operator: '>=', code: '', return_contract: '' } });
  await note('fixtures', fixtures);
});

await step(1, 'Agent → Evaluation → Datasets: open the empty dataset', async () => {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).waitFor({ timeout: 20000 }).catch(() => {});
  await loc('dsRow', ds.id).click();
  await loc('casesPanel').waitFor({ timeout: 20000 }).catch(() => {});
  const t = await dsRowText();
  await shot('1-dataset', loc('dsView'));
  await expect('the dataset is listed with 0 cases and its case panel opens', t.includes(ds.name) && /\b0 case/.test(t) && await loc('casesPanel').isVisible(), t);
});

await step(2, 'Add-case options: type by hand, import a file, from chats and runs', async () => {
  const manual = await loc('caseInput').isVisible().catch(() => false);
  const imp = await loc('importCtl').count(), pro = await loc('promoteCtl').count();
  await shot('2-add-options', loc('dsView'));
  await expect('a case can be typed by hand (input + Add case)', manual && await loc('caseAdd').isVisible(), `manual form: ${manual}`);
  await expect('an Import file and a From chats and runs option are offered', imp > 0 && pro > 0,
    `import controls: ${imp}, promote controls: ${pro}; panel: ${clean(await loc('dsView').innerText()).slice(0, 300)}`, { defect: 'P7' });
});

await step(3, 'Type 4 cases by hand: France, Italy, Spain, Canada', async () => {
  for (const [c, a] of CASES) {
    await loc('caseInput').fill(`What is the capital of ${c}?`);
    await loc('caseExpected').fill(`${a} is the capital of ${c}.`);
    await loc('caseAdd').click();
    await poll(() => loc('caseTexts').filter({ hasText: `capital of ${c}` }).count(), n => n > 0, 15000, 500);
  }
  const err = await loc('caseError').innerText().catch(() => '');
  const texts = (await loc('caseTexts').allInnerTexts()).map(clean);
  const act = clean(await loc('activeCount').innerText().catch(() => ''));
  await shot('3-typed', loc('casesPanel'));
  await expect('the 4 typed cases are listed', CASES.every(([c]) => texts.some(t => t.includes(`capital of ${c}`))) && texts.length === 4, `${texts.join(' | ')} ${err}`);
  await expect('the panel reads "4 active"', /^4 active$/.test(act), act);
});

await step(4, 'Import cases from a CSV / JSON file', async () => {
  const n = await loc('importCtl').count();
  await shot('4-import', loc('dsView'));
  await expect('an Import file control is offered for the dataset', n > 0, `import controls: ${n}`, { defect: 'P7' });
});

await step(5, 'Promote a real chat turn into a case', async () => {
  const n = await loc('promoteCtl').count();
  await shot('5-promote', loc('dsView'));
  await expect('a From chats and runs (promote) control is offered for the dataset', n > 0, `promote controls: ${n}`, { defect: 'P7' });
});

await step(6, `Exclude the bad case (${BAD}): "3 active"`, async () => {
  badId = await caseIdOf(BAD);
  const cb = loc('caseInclude', badId).locator('input').first();
  await (await cb.count() ? cb : loc('caseInclude', badId)).click();
  const act = clean(await poll(() => loc('activeCount').innerText().catch(() => ''), s => /^3 active$/.test(clean(s)), 15000, 500));
  const checked = await loc('caseInclude', badId).locator('input').first().isChecked().catch(async () => loc('caseInclude', badId).isChecked().catch(() => null));
  await loc('dsView').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await shot('6-excluded', loc('casesPanel'));
  await expect(`the ${BAD} case is unticked and the panel reads "3 active"`, checked === false && act === '3 active', `checked=${checked} chip=${act}`);
  await expect('the dataset still holds 4 cases', /\b4 case/.test(await dsRowText()), await dsRowText());
});

await step(7, 'Runs: pick the dataset and the dimension → Run evaluation: the run covers 3 cases', async () => {
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  await wait(1500);
  const before = await runIds();
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot('7-form', loc('form'));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => !before.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = await page.getByTestId('run-start-error').innerText().catch(() => '');
  const t = clean(await rowText(runId));
  await shot('7-run', page.getByTestId('evaluation-runs-view'));
  await expect('a new run row appears for 3 cases (the excluded one is not counted)', !!runId && /of 3 case/.test(t), `${runId}: ${t} ${err}`);
  if (!runId) throw new Error(`no run started: ${err}`);
  fixtures.run = { kind: 'eval_run', id: runId };
});

await step(8, 'Wait for completion: finished, 3 of 3 cases', async () => {
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('8-done', loc('runRow', runId));
  await expect('the run finished with 3 of 3 cases', /^finished/m.test(t) && /3 of 3 case/.test(t), t);
});

await step(9, `Scorecard: only the included cases are scored, the ${BAD} case is not`, async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(() => loc('results').count(), n => n >= 3, 30000, 1000);
  await wait(2000);
  const res = (await loc('results').allInnerTexts()).map(clean);
  const ids = [...new Set(res.map(r => (r.match(/Case (\d+)/) || [])[1]).filter(Boolean))];
  await shot('9-scorecard', loc('card'));
  await expect('3 results, one per included case', res.length === 3 && ids.length === 3, res.join(' | ').slice(0, 500));
  await expect(`no result for the excluded ${BAD} case (Case ${badId})`, !!badId && !ids.includes(badId), `cases scored: ${ids.join(', ')}; excluded: ${badId}`);
  info('scores', res.map(r => (r.match(/\d+(\.\d+)? \/ 100/) || ['?'])[0]).join(', '));
});
