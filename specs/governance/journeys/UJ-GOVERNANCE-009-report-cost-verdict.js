// UJ-GOVERNANCE-009 — Get a cost verdict I can trust · journey doc journeys/governance/UJ-GOVERNANCE-009-report-cost-verdict.md · run: ./run.sh UJ-GOVERNANCE-009
// SPEC j9-report-cost-verdict — UJ-GOVERNANCE-009: get a cost verdict I can trust — saved run limits with four limits (tokens and
//           cost, per case and per run) and "Only report": the form explains what cost and report mode can and can't do,
//           the values survive a reload, every case runs and is scored, the run finishes, one "Over budget" view names
//           each limit with its verdict (per case: "K of 5 cases over"), the run limit is judged on the agent alone, cost
//           reads Unknown until the run's cost is settled and then becomes a verdict, and clearing the limits empties them
// Journey:  JOURNEYS.md J9 (UJ-GOVERNANCE-009) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 9            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
// Needs:    a project default chat model (agent and judge); nothing else
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl9-plain-<run> (the LMT1PlainResponder prompt: one plain
//           answer, no tools, Ref: EVL9-1-<run>), dataset qa5-evl9-<run> with the 5 LMT1 questions, AI judge dimension.
//           The saved limits, the run and the clearing of the limits are UI.
// Expected: old app (stage2 121, LMT1 · budget, Limits smoke 2 / scenario B, run #128 on 2026-12-18): hints "Cost limits
//           are checked after the run; add a run token limit to stop early" (cost only) and "Cost limits are checked
//           after the run, and the run token limit only reports; set it to stop the run to stop early" (report mode);
//           Finished 5/5, Total score 96, no banner; badge "Over budget: Per case · tokens, Per run · tokens" while
//           Settling, then "… Per case · tokens, Per case · cost, Per run · tokens, Per run · cost" once Settled;
//           PER CASE · TOKENS "130 tokens · 3 of 5 cases over"; PER CASE · COST "$0.0008 · 0 of 5 cases over, 5 unknown ·
//           Unknown" → "3 of 5 cases over · Over limit"; PER RUN · COST "Unknown" → "Used $0.0041 · Over limit";
//           PER RUN · TOKENS "Used 698 tokens · reported only" = Agent 698 (Judge 4,308 not counted).
//           NG sizing: the agent answers ≈ 80–130 tokens per case and the judge ≈ 250–310, so Tokens per run is 1000 here
//           (not the doc's 300): the agent alone (≈ 400–650) stays under it and agent + judge (≈ 1,700–2,200) goes over,
//           which makes the agent-only rule visible; Tokens per case 110 sits inside the agent's per-case range.
// Known:    P26 (step 9) run usage counts the judge (agent 582 < 1000 but "Token limit reached": agent + judge 2,079);
//           P27 (steps 7, 8) one "Token/Cost limit reached" note, no verdict per limit and no "K of 5 cases over";
//           P28 (steps 1, 2) no cost-only / report-mode hint; P10 (steps 10, 11) no settlement: no Settling/Settled, and
//           an unpriced call adds $0 to a cost limit (limits.go:27-28, eval_usage.go:87-88), so a cost limit never
//           reads Unknown — it silently passes. On demo every call is "not priced", so no cost verdict is observable.
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL9-1-${RUN}`;
const TOTAL = 5, CASE_TOK = 110, CASE_COST = '0.0008', RUN_TOK = 1000, RUN_COST = '0.002';
const QUESTIONS = [
  ['what is a token in a large language model', 'A token is a small unit of text (a word or part of a word) that a language model reads and writes.'],
  ['what does an LLM judge do in an agent evaluation', 'An LLM judge is a model that scores the agent\'s answer against a rubric.'],
  ['what is a context window', 'A context window is the maximum number of tokens a language model can read and write in one request.'],
  ['what is prompt caching', 'Prompt caching reuses an already processed prompt prefix across requests, so those tokens are cheaper and faster.'],
  ['why do output tokens usually cost more than input tokens', 'Output tokens are generated one at a time, which needs more compute than reading input tokens.'],
];
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  limitsToggle: () => page.getByTestId('run-limits-toggle'),
  suitesPanel: () => page.getByTestId('run-suites-panel'),
  suiteSelect: () => page.getByTestId('suite-select').locator('xpath=..').getByRole('combobox'),
  suiteName: () => page.getByTestId('suite-name'),
  tokensPerCase: () => page.getByTestId('suite-tokens-per-case'),
  costPerCase: () => page.getByTestId('suite-cost-per-case'),
  tokensPerRun: () => page.getByTestId('suite-tokens-per-run'),
  costPerRun: () => page.getByTestId('suite-cost-per-run'),
  stopRadio: () => page.getByTestId('run-suites-panel').getByRole('radio', { name: 'Stop the run' }),
  reportRadio: () => page.getByTestId('run-suites-panel').getByRole('radio', { name: /^Only report/ }),
  suiteSave: () => page.getByTestId('suite-save'),
  suiteError: () => page.getByTestId('suite-error'),
  option: name => page.getByRole('option', { name, exact: true }),
  form: () => page.getByTestId('run-start-form'),
  formSelect: testid => page.getByTestId(testid).locator('xpath=..').getByRole('combobox'),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  startError: () => page.getByTestId('run-start-error'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runAlert: id => page.getByTestId(`evaluation-run-row-${id}`).getByRole('alert'),
  runLimitNote: id => page.getByTestId(`evaluation-run-limit-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  progress: () => page.getByTestId('scorecard-progress'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  consumption: () => page.getByTestId('run-consumption'),
  consAgent: () => page.getByTestId('run-consumption-agent'),
  consJudge: () => page.getByTestId('run-consumption-judge'),
};
let bot, ds, dim, caseIds = [], suiteName, runId, rowT = '', cardT = '', consT = '', agentTok = NaN, judgeTok = NaN;
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const num = s => { const m = String(s).match(/([\d,]+)\s*tokens/); return m ? Number(m[1].replace(/,/g, '')) : NaN; };
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const panelText = async () => flat(await loc('suitesPanel').innerText().catch(() => ''));
const COST_ONLY_HINT = /cost limits? (are|is) (only )?(checked|known) (after|once)|add a (run )?token limit to stop/i;
const REPORT_HINT = /(token limit|run limit) only reports|(switch|set it) to (\W)?stop the run/i;

async function openRuns() {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function openLimits(name) {
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  if (name) { await loc('suiteSelect').click(); await loc('option', name).click(); await wait(800); }
}
async function openCard() {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => loc('results').count(), n => n > 0, 30000, 1000);
  await wait(1500);
  cardT = flat(await loc('cardPaper').innerText().catch(() => ''));
  await loc('consumption').scrollIntoViewIfNeeded().catch(() => {});
  consT = flat(await loc('consumption').innerText().catch(() => ''));
}
async function closeCard() { await page.keyboard.press('Escape').catch(() => {}); await wait(700); }

await step(0, 'Seed fixtures (API): plain agent (no tools), dataset with the 5 LMT1 questions, AI judge', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl9-plain'), description: 'J9 agent: one plain answer per case, no tools (LMT1PlainResponder).', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You are a concise assistant. Answer the user's question from your own knowledge in one sentence. You have no tools; never claim to look anything up. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl9'), application_id: Number(bot.id), is_shared: false } });
  for (const [q, a] of QUESTIONS) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: `In one sentence, ${q}?`, expected_output: a });
    if (c.status >= 300) throw new Error(`case: HTTP ${c.status}`);
    caseIds.push(String(c.json?.id));
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl9-correct'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it gives the same meaning in one sentence, 0 when it is wrong or missing.' } });
  info('cases', caseIds.join(','));
  await note('fixtures', fixtures);
});

await step(1, 'Run limits → New limits: only Cost per run → a hint says cost is checked after the run and cannot stop it', async () => {
  await openRuns();
  await openLimits();
  suiteName = fresh('qa5-evl9-report');
  await loc('suiteName').fill(suiteName);
  await loc('costPerRun').fill(RUN_COST);
  await wait(600);
  const t = await panelText();
  await shot('1-cost-only', loc('suitesPanel'));
  info('panel text (cost only)', t.slice(0, 500));
  await expect('a hint says cost limits are checked after the run and a run token limit is needed to stop early (old: "Cost limits are checked after the run; add a run token limit to stop early.")',
    COST_ONLY_HINT.test(t), t.slice(0, 300), { defect: 'P28' });
});

await step(2, 'Enter Tokens per case, Cost per case, Tokens per run, Cost per run and choose Only report → a hint says the run limit only reports', async () => {
  await loc('tokensPerCase').fill(String(CASE_TOK));
  await loc('costPerCase').fill(CASE_COST);
  await loc('tokensPerRun').fill(String(RUN_TOK));
  await loc('reportRadio').check();
  await wait(600);
  const t = await panelText();
  await shot('2-report', loc('suitesPanel'));
  info('panel text (4 limits, report)', t.slice(0, 500));
  await expect('a hint says the run token limit only reports and to choose "Stop the run" to stop early (old: "…the run token limit only reports; set it to stop the run to stop early.")',
    REPORT_HINT.test(t), t.slice(0, 300), { defect: 'P28' });
});

await step(3, 'Save limits, reload and reopen them: all 4 values and "Only report" are kept', async () => {
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  await loc('limitsToggle').click();
  await openRuns();
  await openLimits(suiteName);
  const vals = [await loc('tokensPerCase').inputValue().catch(() => ''), await loc('costPerCase').inputValue().catch(() => ''),
    await loc('tokensPerRun').inputValue().catch(() => ''), await loc('costPerRun').inputValue().catch(() => '')];
  const report = await loc('reportRadio').isChecked().catch(() => false);
  await shot('3-reloaded', loc('suitesPanel'));
  await expect(`after a reload the saved limits read ${CASE_TOK} / ${CASE_COST} / ${RUN_TOK} / ${RUN_COST} with "Only report", no error`,
    err === '' && Number(vals[0]) === CASE_TOK && Number(vals[1]) === Number(CASE_COST) && Number(vals[2]) === RUN_TOK && Number(vals[3]) === Number(RUN_COST) && report,
    `${vals.join(' / ')} · report ${report} · ${err || 'saved'}`);
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
  await loc('limitsToggle').click();
});

await step(4, 'Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts', async () => {
  await loc('runRows').first().waitFor({ timeout: 5000 }).catch(() => {});
  const floor = Math.max(0, ...(await runIds()).map(Number));
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-suite-select').click();
  await loc('option', suiteName).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot('4-form', loc('form'));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!runId) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  fixtures.run = { kind: 'eval_run', id: runId };
  const t = clean(await rowText(runId));
  await shot('4-run', loc('runRow', runId));
  await expect(`a new run row for the ${TOTAL} cases appears`, new RegExp(`of ${TOTAL} case`).test(t), flat(t));
});

await step(5, 'The run ends Finished with all 5 cases run and no stop reason (report mode never cuts a run short)', async () => {
  rowT = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled|failed)/m.test(s), 600000, 4000) || await rowText(runId));
  const alert = flat(await loc('runAlert', runId).innerText().catch(() => ''));
  await shot('5-done', loc('runRow', runId));
  info('run row', flat(rowT));
  await expect('the run status is finished', /^finished/m.test(rowT), rowT.split('\n')[0]);
  await expect(`the row reads "${TOTAL} of ${TOTAL} case(s)"`, new RegExp(`\\b${TOTAL} of ${TOTAL} case`).test(rowT), flat(rowT));
  await expect('no stop reason is shown', alert === '', alert || 'none');
});

await step(6, 'Scorecard: every case is scored (per-case limits report, they do not skip the judging)', async () => {
  await openCard();
  const rows = (await loc('results').allInnerTexts()).map(flat);
  const scored = rows.filter(r => /\d+(?:\.\d+)? \/ 100/.test(r)).length;
  const skipped = rows.filter(r => /Not scored/i.test(r));
  info('scorecard results', rows.join(' | ').slice(0, 600));
  await shot('6-scorecard', loc('cardPaper'));
  await expect(`all ${TOTAL} cases have a score (old: Total score 96, 5 cases, Met all targets 5)`, scored === TOTAL,
    `${scored} scored, ${skipped.length} not scored${skipped.length ? ': ' + skipped[0].slice(0, 160) : ''}`);
});

await step(7, 'One "Over budget" view names every limit with its own verdict (Per case · tokens, Per case · cost, Per run · tokens, Per run · cost)', async () => {
  const kinds = ['Per case · tokens', 'Per case · cost', 'Per run · tokens', 'Per run · cost'];
  const seen = kinds.filter(k => cardT.toLowerCase().includes(k.toLowerCase()) || flat(rowT).toLowerCase().includes(k.toLowerCase()));
  await closeCard();
  const note = flat(await loc('runLimitNote', runId).innerText().catch(() => ''));
  await shot('7-limits', loc('runRow', runId));
  info('run row limit note', note || 'none');
  await expect('the run lists each of the 4 limits with its verdict (old tooltip: "Over budget: Per case · tokens, Per case · cost, Per run · tokens, Per run · cost")',
    seen.length === kinds.length, `listed: ${seen.join(', ') || 'none'} · row note "${note || 'none'}"`, { defect: 'P27' });
});

await step(8, `Per-case tokens are judged per case: "K of 5 cases over ${CASE_TOK}"`, async () => {
  const m = (cardT + ' ' + flat(rowT)).match(/(\d+) of (\d+) cases? over/i);
  await expect(`the per-case token verdict says how many of the ${TOTAL} cases went over (old: "130 tokens · 3 of 5 cases over")`,
    !!m && Number(m[2]) === TOTAL, m ? m[0] : 'no per-case count', { defect: 'P27' });
});

await step(9, `Per-run tokens are judged on the Agent total only: the agent stays under ${RUN_TOK}, so the run token limit is not reached`, async () => {
  await openCard();
  agentTok = num(flat(await loc('consAgent').innerText().catch(() => '')));
  judgeTok = num(flat(await loc('consJudge').innerText().catch(() => '')));
  await shot('9-consumption', loc('consumption'));
  await closeCard();
  const note = flat(await loc('runLimitNote', runId).innerText().catch(() => ''));
  info('Consumption: agent / judge tokens', `${agentTok} / ${judgeTok} (agent + judge ${agentTok + judgeTok})`);
  info('run row limit note', note || 'none');
  if (!(agentTok < RUN_TOK)) info('sizing', `agent ${agentTok} ≥ ${RUN_TOK}: this run cannot tell the agent-only rule apart`);
  await expect(`with the Agent at ${agentTok} < ${RUN_TOK} the row does not say "Token limit reached" (old: "Used 698 tokens" = Agent, Judge 4,308 not counted)`,
    agentTok < RUN_TOK && !/Token limit reached/i.test(note), `agent ${agentTok} · judge ${judgeTok} · note "${note || 'none'}"`, { defect: 'P26' });
});

await step(10, 'Right after the run: the cost is not settled yet, so every cost verdict reads Unknown (Settling)', async () => {
  await openCard();
  await shot('10-settling', loc('consumption'));
  info('Consumption card', consT);
  await expect('the Consumption card says the figures are not settled yet (old: "Settling", "Checking the figures against the usage ledger")',
    /settling|not settled|being settled/i.test(consT), consT.slice(0, 200), { defect: 'P10' });
  await expect('the cost limits read Unknown, not a pass (old: PER CASE · COST "0 of 5 cases over, 5 unknown · Unknown", PER RUN · COST "Unknown")',
    /unknown/i.test(cardT), consT.slice(0, 200), { defect: 'P10' });
  await closeCard();
});

await step(11, 'Reload once the cost is settled: the cost limits become verdicts (Settled)', async () => {
  await wait(20000);
  await openRuns();
  await openCard();
  await shot('11-settled', loc('consumption'));
  info('Consumption card after reload', consT);
  await expect('the Consumption card says the figures are settled (old: "Settled", Agent $0.0041 / Judge $0.0106)',
    /\bsettled\b/i.test(consT), consT.slice(0, 200), { defect: 'P10' });
  await expect('the cost limits now carry a verdict with the used cost (old: PER CASE · COST "3 of 5 cases over · Over limit", PER RUN · COST "Used $0.0041 · Over limit")',
    /(per run|per case)[^|]{0,40}cost[^|]{0,80}(over limit|within limit|breached|\$\d)/i.test(cardT), consT.slice(0, 200), { defect: 'P10' });
  await closeCard();
});

await step(12, 'Clear all 4 limits, save, reload: the saved limits are empty', async () => {
  await openLimits(suiteName);
  for (const k of ['tokensPerCase', 'costPerCase', 'tokensPerRun', 'costPerRun']) await loc(k).fill('');
  await loc('suiteSave').click();
  await wait(2500);
  await loc('limitsToggle').click();
  await openRuns();
  await openLimits(suiteName);
  const vals = [];
  for (const k of ['tokensPerCase', 'costPerCase', 'tokensPerRun', 'costPerRun']) vals.push(await loc(k).inputValue().catch(() => 'n/a'));
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  await shot('12-cleared', loc('suitesPanel'));
  await expect('after a reload the 4 limit fields are empty', vals.every(v => v === '') && err === '', `"${vals.join('","')}" ${err}`);
});
