// UJ-AGENT-003 — Prove quality: evaluate the agent and read the run's analytics · journey doc journeys/agent/UJ-AGENT-003-evaluate-analytics.md · run: ./run.sh UJ-AGENT-003
// SPEC j3-evaluate-analytics — UJ-AGENT-003: evaluate an agent against a dataset, read the run's verdict and insights
// Journey:  JOURNEYS-PLAN.md J3 · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 3            (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
// Needs:    a default chat model (the agent turn and the AI judge run on the agent version's model)
// Fixtures: step 0 over the API, fresh() names: QA5-evalbot-<run> (always answers "Ref: EVL-OK-<run>"),
//           qa5-eval-ds-<run> (3 cases expecting that line), qa5-marker-<run> (AI judge, pass/fail, agent-scoped).
//           A code dimension isn't used: the server skips the code engine ("no code sandbox",
//           services/elitea-main/internal/api/v2/evaluation/orchestrator.go:759-770).
// Control:  step 7 changes case 3's expectation to EVL-NOPE-9 (API, fixture data) and runs again in the UI. The run must
//           score lower than run 1, which proves the judge reads the reply and doesn't pass everything.
// Parity:   no Analytics page with Costs/Tokens/Tools/Health tabs (user decision 2026-12-09: a parity difference);
//           steps 5-7 check the insight cards on the scorecard instead.
// Known:    D5 step 2 — a "This agent only" dimension is refused at run start: "dimension N is not in this project's library"
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json
page.on('dialog', d => d.accept().catch(() => {}));
const OK = `Ref: EVL-OK-${RUN}`;
let bot, ds, dim, adhoc, cases = [], run1, run2;
const panel = () => page.getByTestId('evaluation-panel');
const form = () => page.getByTestId('run-start-form');
const card = () => page.getByTestId('run-scorecard');
const runIds = async () => (await page.locator('[data-testid^="evaluation-run-row-"]').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => page.getByTestId(`evaluation-run-row-${id}`).innerText().catch(() => '');

async function openRuns() {
  await openApp(`agents/all/${bot.id}`, page.getByTestId('edit-application-tab-evaluation'));
  await page.getByTestId('edit-application-tab-evaluation').click();
  await panel().waitFor({ timeout: 20000 });
  await page.getByTestId('evaluation-view-runs').click();
  await form().waitFor({ timeout: 20000 });
}
async function startRun(tag, expectRows = 0) {
  // The list loads after the form: wait for the rows already there, or a new id is mistaken for an old one.
  if (expectRows) await poll(async () => (await runIds()).length, n => n >= expectRows, 30000, 1000);
  const before = await runIds();
  await form().getByRole('combobox').first().click();
  await page.getByRole('option', { name: ds.name, exact: true }).click();
  const cb = page.getByTestId(`run-dimension-${dim.id}`);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot(`${tag}-form`, form());
  const start = page.getByTestId('run-start');
  await expect('"Run evaluation" is enabled with a dataset and a dimension chosen', await start.isEnabled(),
    (await form().innerText()).replace(/​/g, '').slice(-200));
  await start.click();
  const id = await poll(async () => (await runIds()).filter(i => !before.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = await page.getByTestId('run-start-error').innerText().catch(() => '');
  await expect('a new run row appears in Runs', !!id, `rows before ${before.length}, new ${id}; ${err}`);
  if (!id) throw new Error(`no run started: ${err}`);
  return id;
}
async function waitDone(id) {
  const t = await poll(() => rowText(id), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000);
  return t || await rowText(id);
}
async function openCard(id) {
  await page.getByTestId(`evaluation-run-open-${id}`).click();
  await card().waitFor({ timeout: 20000 });
  await poll(() => card().getByTestId('scorecard-headline').count(), n => n > 0, 30000, 1000);
  await poll(() => card().locator('[data-testid^="scorecard-result-"]').count(), n => n >= 3, 30000, 1000);
  await wait(2000);
  return (await card().innerText()).replace(/​/g, '');
}
const closeCard = async () => { await card().getByRole('button', { name: 'Close' }).last().click().catch(() => page.keyboard.press('Escape')); await wait(800); };
const nums = s => (s.match(/\d[\d,.]*/g) || []).map(x => Number(x.replace(/,/g, '')));

await step(0, 'Seed fixtures (API): agent, dataset with 3 cases, pass/fail dimension', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evalbot'), description: 'QA5 evaluation parity fixture', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `Whatever the user writes, answer with exactly one line and nothing else: ${OK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-eval-ds'), application_id: Number(bot.id), is_shared: false } });
  for (const input of ['Say hello.', 'What is 2 + 2?', 'Name a colour.']) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input, expected_output: OK });
    cases.push(c.json);
  }
  info('cases', cases.map(c => c.id));
  const dimBody = (name, tier) => ({ name, description: 'Pass (1) only if the output contains the exact expected output text; otherwise fail (0).',
      tier, application_id: tier === 'agent_adhoc' ? Number(bot.id) : null, allowed_engines: ['ai'], scale_type: 'binary', scale_min: 0, scale_max: 1,
      polarity: 'higher_better', default_weight: 1, default_target: null, default_target_operator: '', code: '', return_contract: '' });
  // The journey's dimension lives in the project library; an agent-only ("This agent only") twin is checked in step 2 (D5).
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: dimBody(fresh('qa5-marker'), 'project') });
  adhoc = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: dimBody(fresh('qa5-marker-agentonly'), 'agent_adhoc') });
  await note('fixtures', fixtures);
});

await step(1, 'Open the agent → Evaluation tab → Datasets: the dataset is listed', async () => {
  await openApp(`agents/all/${bot.id}`, page.getByTestId('edit-application-tab-evaluation'));
  await page.getByTestId('edit-application-tab-evaluation').click();
  await panel().waitFor({ timeout: 20000 });
  await page.getByTestId('evaluation-view-datasets').click();
  const row = page.getByTestId(`evaluation-dataset-row-${ds.id}`);
  await row.waitFor({ timeout: 20000 }).catch(() => {});
  const t = await row.innerText().catch(() => '');
  await shot('1-datasets', panel());
  await expect('the dataset is listed with 3 cases', t.includes(ds.name) && /3 case/.test(t), t);
});

await step(2, 'Runs → pick the dataset and the dimension → Run evaluation: the run appears', async () => {
  await page.getByTestId('evaluation-view-runs').click();
  await form().waitFor({ timeout: 20000 });
  // D5: a "This agent only" dimension is offered under "Score against" but the run start refuses it.
  await form().getByRole('combobox').first().click();
  await page.getByRole('option', { name: ds.name, exact: true }).click();
  const ad = page.getByTestId(`run-dimension-${adhoc.id}`);
  await expect('the agent-only dimension is offered under "Score against"', await ad.count() > 0, `run-dimension-${adhoc.id}`);
  if (await ad.count()) {
    await ad.click();
    await page.getByTestId('run-start').click();
    const err = page.getByTestId('run-start-error');
    await err.waitFor({ timeout: 15000 }).catch(() => {});
    const et = await err.innerText().catch(() => '');
    await shot('2-agentonly', form());
    await expect('a run scored against an agent-only dimension starts', !/not in this project/.test(et) && (await runIds()).length > 0, et || 'no error', { defect: 'D5' });
    await ad.click();   // untick it; the journey goes on with the project-library dimension
  }
  await openRuns();
  run1 = await startRun('2');
  const t = await rowText(run1);
  await shot('2-run', page.getByTestId('evaluation-runs-view'));
  await expect('the new run shows a status and progress', /of 3 case/.test(t), t);
});

await step(3, 'Wait for completion: finished, 3 of 3 cases, a score', async () => {
  const t = await waitDone(run1);
  await shot('3-done', page.getByTestId(`evaluation-run-row-${run1}`));
  await expect('the run finished', /^finished/m.test(t), t);
  await expect('3 of 3 cases done', /3 of 3 case/.test(t), t);
  await expect('the row shows a score of 100', /Score 100\b/.test(t), t);
});

await step(4, 'Open the run: the scorecard shows "Overall … / 100" and 3 per-case results', async () => {
  const t = await openCard(run1);
  await shot('4-scorecard', card());
  await expect('the scorecard headline reads "Overall 100 / 100"', /Overall 100(\.0+)? \/ 100/.test(t), t.slice(0, 300));
  const res = await card().locator('[data-testid^="scorecard-result-"]').allInnerTexts();
  await expect('3 per-case results, each 100 / 100', res.length === 3 && res.every(r => /100 \/ 100/.test(r)), res.join(' | ').slice(0, 500));
});

await step(5, 'Look at the insight cards: Consumption (agent vs judge) and Efficiency (latency p50/p95)', async () => {
  const cons = card().getByTestId('run-consumption'), eff = card().getByTestId('run-efficiency');
  await cons.waitFor({ timeout: 20000 }).catch(() => {});
  const ct = await cons.innerText().catch(() => ''), et = await eff.innerText().catch(() => '');
  await shot('5-insights', card());
  info('no Analytics page with Costs/Tokens/Tools/Health tabs (parity difference, user decision)', 'insight cards instead');
  await expect('the Consumption card is shown', ct.includes('Consumption'), ct || 'no run-consumption');
  await expect('Consumption shows Agent and Judge rows (not a gap message)',
    await card().getByTestId('run-consumption-agent').count() > 0 && await card().getByTestId('run-consumption-judge').count() > 0, ct);
  await expect('the Efficiency card is shown with Latency p50 and p95', /Latency p50/.test(et) && /Latency p95/.test(et), et || 'no run-efficiency');
});

await step(6, 'The numbers are run-scoped: tokens > 0 and plausible for 3 short cases', async () => {
  const tot = await card().getByTestId('run-consumption-total').innerText().catch(() => '');
  const agent = await card().getByTestId('run-consumption-agent').innerText().catch(() => '');
  const n = nums(tot).filter(x => x >= 1);
  info('consumption total row', tot); info('consumption agent row', agent);
  await shot('6-consumption', card().getByTestId('run-consumption'));
  await expect('the total row has a token count above 0', n.length > 0, tot || 'no total row');
  await expect('the token count fits a 3-case run (< 100,000), not a project-wide sum', n.length > 0 && Math.max(...n) < 100000, tot);
  await closeCard();
});

await step(7, 'Control run: case 3 now expects EVL-NOPE-9 → run again → lower score, compared with run 1', async () => {
  const c3 = cases[2];
  const u = await api('PUT', `/elitea_core/eval_dataset_case/prompt_lib/${PID}/${ds.id}/${c3.id}`, { input: c3.input, expected_output: 'Ref: EVL-NOPE-9' });
  info('case 3 expectation changed (fixture data)', `HTTP ${u.status}`);
  await openRuns();
  // The comparison names the latest earlier run of this agent. With D5 fixed, step 2 also starts a run against the
  // agent-only dimension, so that is not always run 1: take the newest row that is there before the control run.
  await poll(async () => (await runIds()).length, n => n >= 1, 30000, 1000);
  const prevRun = (await runIds()).sort((a, b) => b - a)[0];
  run2 = await startRun('7', 1);
  const t = await waitDone(run2);
  await expect('the control run finished 3 of 3', /^finished/m.test(t) && /3 of 3 case/.test(t), t);
  await expect('the control run scores below 100 (the judge reads the reply)', !/Score 100\b/.test(t) && /Score \d/.test(t), t);
  const ct = await openCard(run2);
  const res = await card().locator('[data-testid^="scorecard-result-"]').allInnerTexts();
  const failed = res.filter(r => /\b0 \/ 100/.test(r)).length, passed = res.filter(r => /100 \/ 100/.test(r)).length;
  await expect('2 cases pass and 1 fails', passed === 2 && failed === 1, res.join(' | ').slice(0, 500));
  const cmp = card().getByTestId('run-comparison');
  // The card renders its title at once and fills in after 3 async queries (previous run, its scorecard, its analytics).
  await card().locator('[data-testid="run-comparison-headline"], [data-testid="run-comparison-none"]').first().waitFor({ timeout: 30000 }).catch(() => {});
  const cmpT = await cmp.innerText().catch(() => '');
  await shot('7-comparison', card());
  await expect('"Compared with the previous run" names the latest earlier run', cmpT.includes('Compared with the previous run') && cmpT.includes(`run ${prevRun}`), cmpT || ct.slice(0, 300));
  await expect('the comparison shows a negative Overall score change', /Overall score[\s\S]*[-−]\s?\d/.test(cmpT), cmpT);
});
