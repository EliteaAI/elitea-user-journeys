// UJ-GOVERNANCE-004 — Score with the right engine · journey doc journeys/governance/UJ-GOVERNANCE-004-scoring-engines.md · run: ./run.sh UJ-GOVERNANCE-004
// SPEC j4-scoring-engines — UJ-GOVERNANCE-004: score one run with an AI judge, a Python code check and a human reviewer;
//           the human score is attributed and moves the headline
// Journey:  JOURNEYS.md J4 (UJ-GOVERNANCE-004) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4
// Needs:    a project default chat model (agent turn + AI judge); the user may record human scores (Editor/Admin)
// Fixtures: step 0 over the API, fresh() names: agent QA5-eval-capitals4-<run> (English, ends with Ref: EVL4-1-<run>),
//           dataset qa5-evl4-capitals-<run> (France, Japan), dimensions qa5-evl4-judge-<run> (AI), qa5-evl4-code-<run>
//           (Code: result = 100 when the output carries the marker), qa5-evl4-human-<run> (Human, 0–100).
// Scope:    user decision 2026-12-18 — the code engine is a KNOWN defect (DEFECTS-PENDING P1): the checks that need a
//           code score are tagged P1; NG must still NAME the gap on the scorecard ("Not served by this release").
// Expected: old app (dev 564, suite 34, run #184): AI 100 · Code 100 on both cases, Human "Evaluate" pending, "Awaiting
//           human evaluation — 2 results"; human 10 + comment → "Score: 10 | Missed", Total 100 → 85; re-score 40 → 90.
//           Old UI shows the comment, not the reviewer or the time (API: reviewer_id + created_at, append-only).
// Known:    P1 (steps 2, 6) no code sandbox — the run form leaves code-only dimensions out
//           (apps/elitea-web/src/features/agent-evaluation/ui/EvaluationRunsView.tsx:91-99); server: run_handler.go:229-234
//           (501), orchestrator.go:759-770 (skipped); the scorecard names the gap (run_handler.go:337-342)
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL4-1-${RUN}`;
const dims = {};
let bot, ds, cases = [], runId, before = '';
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewLibrary: () => page.getByTestId('evaluation-view-library'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  library: () => page.getByTestId('evaluation-library-view'),
  dimRow: id => page.getByTestId(`evaluation-dimension-row-${id}`),
  engineTag: (e, id) => page.getByTestId(`evaluation-dimension-tag-engine-${e}-${id}`),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  startError: () => page.getByTestId('run-start-error'),
  runsView: () => page.getByTestId('evaluation-runs-view'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  headline: () => page.getByTestId('run-scorecard').getByTestId('scorecard-headline'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  unavailable: () => page.getByTestId('run-scorecard').getByTestId('scorecard-unavailable'),
  human: (c, d) => page.getByTestId(`human-score-${c}-${d}`),
  humanLatest: (c, d) => page.getByTestId(`human-score-${c}-${d}`).getByTestId('human-score-latest'),
  humanInput: (c, d) => page.getByTestId(`human-score-input-${c}-${d}`),
  humanNote: (c, d) => page.getByTestId(`human-score-note-${c}-${d}`),
  humanSave: (c, d) => page.getByTestId(`human-score-save-${c}-${d}`),
};
const clean = s => (s || '').replace(/​/g, '');
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const headline = async () => clean(await loc('headline').innerText().catch(() => ''));
const num = h => Number((h.match(/Overall (\d+(?:\.\d+)?)/) || [])[1]);
const results = async () => (await loc('results').allInnerTexts()).map(clean);
// the mean of the "N / 100" scores the scorecard shows (NG headline = plain mean of the ok results, orchestrator.go:930)
const shownMean = rs => { const v = rs.map(r => (r.match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]).filter(Boolean).map(Number);
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 100) / 100 : NaN; };
const scoreHuman = async (score, note) => {
  const [c, d] = [cases[0], dims.human.id];
  await loc('humanInput', c, d).fill(String(score));
  await loc('humanNote', c, d).fill(note);
  await loc('humanSave', c, d).click();
  return poll(async () => clean(await loc('humanLatest', c, d).innerText().catch(() => '')), s => s.includes(note), 30000, 1000);
};

await step(0, 'Seed fixtures (API): agent, dataset with 2 cases, an AI, a Code and a Human dimension', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-eval-capitals4'), description: 'J4 eval fixture: answers capital-city questions.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You answer questions about capital cities in English. Answer in one short sentence that names the capital. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl4-capitals'), application_id: Number(bot.id), is_shared: false } });
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo']]) {
    const r = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`,
      { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
    cases.push(String(r.json?.id));
  }
  info('cases', cases);
  const base = { tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
    polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=' };
  const spec = {
    judge: { allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.' },
    code: { allowed_engines: ['code'], return_contract: 'number',
      code: `result = 100.0 if ${JSON.stringify(MARK)} in str(output) else 0.0\n`,
      description: 'Python check: 100 when the output contains the run marker line, 0 otherwise.' },
    human: { allowed_engines: ['human'], code: '', return_contract: '',
      description: 'A reviewer rates how helpful the answer is, 0-100. Ref: EVL4-3' },
  };
  for (const k of ['judge', 'code', 'human']) {
    dims[k] = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
      body: { name: fresh(`qa5-evl4-${k}`), ...base, ...spec[k] } });
  }
  await note('fixtures', fixtures);
});

await step(1, 'Library: the 3 dimensions are listed with their engines AI / Code / Human', async () => {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewLibrary').click();
  await loc('dimRow', dims.human.id).waitFor({ timeout: 20000 }).catch(() => {});
  const tags = { judge: 'ai', code: 'code', human: 'human' };
  const seen = {};
  for (const k of Object.keys(tags)) seen[k] = await loc('engineTag', tags[k], dims[k].id).count();
  await shot('1-library', loc('library'));
  await expect('the judge, code and human dimensions are listed with engine AI / Code / Human',
    Object.values(seen).every(n => n > 0), JSON.stringify(seen));
});

await step(2, 'Runs: pick the dataset; Score against offers the AI, Code and Human dimensions', async () => {
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  await wait(1500);
  before = (await runIds()).join(',');
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  const offered = {};
  for (const k of ['judge', 'code', 'human']) offered[k] = await loc('runDim', dims[k].id).count();
  const formText = clean(await loc('form').innerText());
  info('Score against offers', JSON.stringify(offered));
  info('the form names why the code dimension is missing', /code|sandbox|not served/i.test(formText) ? 'yes' : 'no: it is silently left out (EvaluationRunsView.tsx:91-99)');
  await shot('2-form', loc('form'));
  await expect('the judge and the human dimensions are offered', offered.judge > 0 && offered.human > 0, JSON.stringify(offered));
  await expect('the code dimension is offered too (old: bound and scored in the same run)', offered.code > 0, JSON.stringify(offered), { defect: 'P1' });
});

await step(3, 'Tick the dimensions → Run evaluation: the run starts for 2 cases', async () => {
  for (const k of ['judge', 'code', 'human']) {
    const cb = loc('runDim', dims[k].id);
    if ((await cb.count()) && !(await cb.isChecked().catch(() => false))) await cb.click();
  }
  const ids = before.split(',');
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => !ids.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = clean(await loc('startError').innerText().catch(() => ''));
  const t = clean(await rowText(runId));
  await shot('3-run', loc('runsView'));
  await expect('a new run row appears for 2 cases', !!runId && /of 2 case/.test(t), `${runId}: ${t} ${err}`);
  if (!runId) throw new Error(`no run started: ${err}`);
  fixtures.run = { kind: 'eval_run', id: runId };
});

await step(4, 'Wait for completion: finished, 2 of 2 cases', async () => {
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('4-done', loc('runRow', runId));
  await expect('the run finished with 2 of 2 cases', /^finished/m.test(t) && /2 of 2 case/.test(t), t);
});

await step(5, 'Scorecard: the judge scored both cases, the human results wait for a reviewer', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(() => loc('results').count(), n => n >= 4, 30000, 1000);
  await wait(2000);
  const res = await results();
  const h = await headline();
  await shot('5-scorecard', loc('cardPaper'));
  info('results', res.join(' | ').slice(0, 600));
  await expect('2 judge results scored 100 / 100', res.filter(r => /100 \/ 100/.test(r)).length === 2, res.join(' | ').slice(0, 400));
  await expect('2 human results read "Waiting for a human score" with a Save score control',
    res.filter(r => /Waiting for a human score/.test(r)).length >= 2 && await loc('humanSave', cases[0], dims.human.id).count() > 0,
    res.join(' | ').slice(0, 400));
  await expect('the headline counts only scored results: Overall 100 / 100', /Overall 100(\.0+)? \/ 100/.test(h), h);
});

await step(6, 'The code dimension: scored, or named as not served by this release', async () => {
  const gap = clean(await loc('unavailable').innerText().catch(() => ''));
  const body = clean(await loc('card').innerText());
  await shot('6-not-served', (await loc('unavailable').count()) ? loc('unavailable') : loc('cardPaper'));
  await expect('the scorecard names the code-engine gap ("Not served by this release:" … no code sandbox)',
    /Not served by this release/.test(gap) && /code/i.test(gap) && /sandbox/i.test(gap), gap);
  await expect('the code dimension is scored on both cases (old: Code 100, 2/2)', body.includes(dims.code.name) && /Code/.test(body),
    `code dimension in the scorecard: ${body.includes(dims.code.name)}`, { defect: 'P1' });
});

let h0 = '';
await step(7, 'Human score: 10 with a note on case 1 → saved and attributed to the reviewer', async () => {
  h0 = await headline();
  const latest = await scoreHuman(10, `Ref: EVL4-5-${RUN} too terse`);
  await shot('7-human', loc('human', cases[0], dims.human.id));
  info('human score line', latest);
  await expect('the result shows the score and the note: "Scored 10 by reviewer … : Ref: EVL4-5"',
    /Scored 10\b/.test(latest || '') && (latest || '').includes(`EVL4-5-${RUN}`), latest);
  await expect('the score is attributed to a reviewer (who)', /by reviewer (?!unknown)\S+/.test(latest || ''), latest);
  info('when: the UI shows no time of the score (old UI neither; API created_at)', /\d{1,2}:\d{2}|ago|202\d/.test(latest || '') ? 'shown' : 'not shown');
});

await step(8, 'Headline recomputed after the human score (judge 100, 100, human 10 → 70)', async () => {
  const h = clean(await poll(headline, s => num(s) !== num(h0), 30000, 1000) || await headline());
  const res = await results();
  await shot('8-headline', loc('cardPaper'));
  info('headline before → after', `${h0} → ${h}; mean of the shown scores ${shownMean(res)}`);
  await expect('the human result now shows 10 / 100', res.some(r => /\b10 \/ 100/.test(r)), res.join(' | ').slice(0, 400));
  await expect('the headline dropped and equals the mean of the shown scores', num(h) < num(h0) && Math.abs(num(h) - shownMean(res)) < 0.01, `${h0} → ${h} (shown mean ${shownMean(res)})`);
  info('old app aggregates per case first (Total 85 = mean of case 70 and case 100); NG averages results (P13 family)', h);
});

await step(9, 'Re-score 40: the newest score is in force and the headline follows', async () => {
  const h1 = await headline();
  const latest = await scoreHuman(40, `Ref: EVL4-6-${RUN} re-scored`);
  const h = clean(await poll(headline, s => num(s) > num(h1), 30000, 1000) || await headline());
  const res = await results();
  await shot('9-rescore', loc('cardPaper'));
  info('headline', `${h1} → ${h}; mean of the shown scores ${shownMean(res)}`);
  await expect('the human line shows the re-score: "Scored 40 by reviewer … : Ref: EVL4-6"',
    /Scored 40\b/.test(latest || '') && (latest || '').includes(`EVL4-6-${RUN}`), latest);
  await expect('the result shows 40 / 100 and no longer 10 / 100', res.some(r => /\b40 \/ 100/.test(r)) && !res.some(r => /\b10 \/ 100/.test(r)), res.join(' | ').slice(0, 400));
  await expect('the headline rose and equals the mean of the shown scores', num(h) > num(h1) && Math.abs(num(h) - shownMean(res)) < 0.01, `${h1} → ${h} (shown mean ${shownMean(res)})`);
});
