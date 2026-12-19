// UJ-GOVERNANCE-011 — A hanging case doesn't break my run · journey doc journeys/governance/UJ-GOVERNANCE-011-case-time-step-limit.md · run: ./run.sh UJ-GOVERNANCE-011
// SPEC j11-case-time-step-limit — UJ-GOVERNANCE-011: a hanging case doesn't break my run — saved limits that run each case
//           as an agent run with a time limit per case: the case that calls a slow tool ends at the time limit ("did not
//           finish within 15s"), is not scored and is flagged "ended at the time limit", the run still finishes (not
//           cancelled), the other cases are scored and make the headline, the timed-out case's spend is still counted;
//           then a steps limit ends the same case at the step limit while the run finishes; the time range is enforced
// Journey:  JOURNEYS.md J11 (UJ-GOVERNANCE-011) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 11           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
// Needs:    a project default chat model (agent and judge); outbound HTTPS to postman-echo.com (public, no auth;
//           /delay/10 answers after 10 s)
// Fixtures: step 0 over the API, fresh() names: OpenAPI toolkit qa5-evl11-delay-<run> (waitSeconds), agent
//           QA5-evl11-hang-<run> (answers directly, except a question that starts "SLOW LOOKUP:", where it first calls
//           waitSeconds(10) three times; Ref: EVL11-1-<run>), dataset qa5-evl11-<run> with 3 cases (fast, SLOW, fast),
//           AI judge dimension. The saved limits (Agent run + Time per case 15, then Steps per case 3), both runs and the
//           clearing of the limits are UI.
// Expected: old app (stage2 121, LMT3 · budget, Limits.md "Time limit per case" / "Steps limit"; runs #131 / #132 on
//           2026-12-18): Time limit per case 5 or 901 → "Enter a whole number of seconds from 10 to 900."; 15 saved →
//           run #131 Finished, "3 of 3 cases timed out at 15 s. No case was scored: a timed-out case is left out of
//           every score except the latency checks.", Efficiency Timeouts 3 of 3 cases, Agent tokens 55,826 / $0.0497
//           still counted, case #33 Usage by role Agent 18,626 / $0.0288, latency 15.7 s, "The agent timed out, so no
//           steps were returned."; Steps limit 1 → run #132 Finished, every case "step limit hit 3 of 3 cases".
//           NG: only the SLOW case hangs (≥ 30 s on the tool), so the two fast cases show that the rest of the run is
//           scored; Steps per case 3 lets a no-tool answer finish and stops the SLOW case after its first tool rounds.
// Known:    P29 (step 8) no per-case usage, so the timed-out case's own spend is not shown (run total only);
//           P30 (steps 4, 11) a timed-out case reads "Not scored (error)" with "…and was cancelled", although the run finished
//           (orchestrator.go:744-748 stores every agent failure as status error; runtime_plane.go:255-260 adds the text)
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL11-1-${RUN}`;
const TIME = 15, STEPS = 3;
const INSTR = 'You answer short general-knowledge questions in one sentence.\n' +
  'Mandatory test rule: when the question starts with "SLOW LOOKUP:", you must first call the waitSeconds tool with ' +
  'seconds = 10, three times in a row, one call per turn, and only after the third call answer the question.\n' +
  'For every other question, answer directly from your own knowledge and never call a tool.\n' +
  `End every answer with a line that is exactly: ${MARK}`;
const CASES = [
  ['In one sentence, what is a context window?', 'A context window is the maximum number of tokens a language model can read and write in one request.'],
  ['SLOW LOOKUP: In one sentence, what is a token in a large language model?', 'A token is a small unit of text (a word or part of a word) that a language model reads and writes.'],
  ['In one sentence, what is prompt caching?', 'Prompt caching reuses an already processed prompt prefix across requests, so those tokens are cheaper and faster.'],
];
const SLOW = 1;   // index of the hanging case
const DELAY = `openapi: 3.0.3
info:
  title: Postman Echo delay (qa5 J11 fixture)
  version: "1.0"
servers:
  - url: https://postman-echo.com
paths:
  /delay/{seconds}:
    get:
      operationId: waitSeconds
      summary: Wait the given number of seconds (0-10) and return {"delay":"<seconds>"}.
      parameters:
        - { name: seconds, in: path, required: true, schema: { type: integer, minimum: 0, maximum: 10 } }
      responses: { "200": { description: Waited } }
`;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  limitsToggle: () => page.getByTestId('run-limits-toggle'),
  suitesPanel: () => page.getByTestId('run-suites-panel'),
  suiteSelect: () => page.getByTestId('suite-select').locator('xpath=..').getByRole('combobox'),
  suiteName: () => page.getByTestId('suite-name'),
  suiteMode: () => page.getByTestId('suite-execution').getByRole('combobox').first(),
  suiteRuntimeNote: () => page.getByTestId('suite-runtime-note'),
  stepsPerCase: () => page.getByTestId('suite-steps-per-case'),
  timePerCase: () => page.getByTestId('suite-time-per-case'),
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
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  headline: () => page.getByTestId('scorecard-headline'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  eff: () => page.getByTestId('run-efficiency'),
  effTimeouts: () => page.getByTestId('run-efficiency-timeouts'),
  consumption: () => page.getByTestId('run-consumption'),
  consAgent: () => page.getByTestId('run-consumption-agent'),
  traj: () => page.getByTestId('run-trajectory'),
  stepLimitStat: () => page.getByTestId('run-trajectory-step-limit'),
  caseRow: c => page.getByTestId(`trajectory-case-${c}`),
  untracked: c => page.getByTestId(`trajectory-untracked-${c}`),
};
let tk, bot, ds, dim, caseIds = [], suiteName, timeRun, stepRun, rows = [];
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const caseOf = r => (r.match(/Case (\d+)/) || [])[1];
const scoreOf = r => { const m = r.match(/(\d+(?:\.\d+)?) \/ 100/); return m ? Number(m[1]) : NaN; };

async function openRuns() {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function openLimits() {
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
}
async function pickSaved() {
  await loc('suiteSelect').click();
  await loc('option', suiteName).click();
  await wait(800);
}
async function startRun(tag, after = 0) {
  if (after) await loc('runRow', after).waitFor({ timeout: 30000 });
  await loc('runRows').first().waitFor({ timeout: 5000 }).catch(() => {});
  const floor = Math.max(Number(after) || 0, ...(await runIds()).map(Number));
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-suite-select').click();
  await loc('option', suiteName).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot(`${tag}-form`, loc('form'));
  await loc('start').click();
  const id = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!id) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  return id;
}
async function waitDone(id, tag) {
  const t = clean(await poll(() => rowText(id), s => /^(finished|errored|cancelled|failed)/m.test(s), 900000, 5000) || await rowText(id));
  await shot(`${tag}-done`, loc('runRow', id));
  return t;
}
async function openCard(id) {
  await page.keyboard.press('Escape').catch(() => {});
  await wait(600);
  await loc('runOpen', id).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => loc('results').count(), n => n > 0, 30000, 1000);
  await loc('traj').waitFor({ timeout: 30000 }).catch(() => {});
  await wait(2000);
  rows = (await loc('results').allInnerTexts()).map(flat);
}
async function closeCard() { await page.keyboard.press('Escape').catch(() => {}); await wait(700); }
const slowRows = () => rows.filter(r => caseOf(r) === caseIds[SLOW]);
const fastRows = () => rows.filter(r => caseOf(r) && caseOf(r) !== caseIds[SLOW]);
const caseFlag = async c => flat(await loc('caseRow', c).locator('summary').innerText().catch(() => '') || await loc('untracked', c).innerText().catch(() => ''));

await step(0, 'Seed fixtures (API): slow-tool toolkit, agent that hangs on the SLOW case, dataset of 3 cases, AI judge', async () => {
  tk = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl11-delay'), settings: { spec: DELAY, base_url: 'https://postman-echo.com', selected_tools: ['waitSeconds'] } } });
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl11-hang'), description: 'J11 agent: answers at once, except the SLOW LOOKUP case, which waits 3 × 10 s on a tool.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: INSTR }] } });
  const v = fixtures[bot.name].versions[0].id;
  const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(bot.id), entity_version_id: Number(v), entity_type: 'agent', has_relation: true });
  if (r.status >= 300) throw new Error(`attach toolkit: HTTP ${r.status}`);
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl11'), application_id: Number(bot.id), is_shared: false } });
  for (const [input, expected_output] of CASES) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input, expected_output });
    if (c.status >= 300) throw new Error(`case: HTTP ${c.status}`);
    caseIds.push(String(c.json?.id));
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl11-correct'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it gives the same meaning in one sentence, 0 when it is wrong or missing.' } });
  info('cases (fast, SLOW, fast)', caseIds.join(','));
  await note('fixtures', fixtures);
});

await step(1, 'Run limits → New limits: Agent run; Time per case out of range is refused; 15 → Save limits', async () => {
  await openRuns();
  await openLimits();
  suiteName = fresh('qa5-evl11-time');
  await loc('suiteName').fill(suiteName);
  await loc('suiteMode').click();
  await loc('option', 'Agent run (tools, steps and trajectory)').click();
  await loc('suiteRuntimeNote').waitFor({ timeout: 10000 });
  const tryValue = async v => { await loc('timePerCase').fill(v); await wait(400);
    return { err: clean(await loc('suiteError').innerText().catch(() => '')), off: await loc('suiteSave').isDisabled().catch(() => false) }; };
  const zero = await tryValue('0'), over = await tryValue('3601'), five = await tryValue('5'), nineOne = await tryValue('901');
  await tryValue('0');
  await shot('1-range', loc('suitesPanel'));
  info('Time per case 5 / 901 (old: refused, "from 10 to 900")', `5: ${five.err || 'accepted'} · 901: ${nineOne.err || 'accepted'}`);
  await expect('a time limit of 0 or 3601 s is refused with a message and Save is disabled (NG docs: 1 to 3600)',
    zero.off && over.off && /time limit/i.test(zero.err) && /time limit/i.test(over.err), `0: ${zero.err} · 3601: ${over.err}`);
  await loc('timePerCase').fill(String(TIME));
  await wait(400);
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  const val = await loc('timePerCase').inputValue().catch(() => '');
  const mode = clean(await loc('suiteMode').innerText().catch(() => ''));
  await shot('1-limits', loc('suitesPanel'));
  await expect(`the limits are saved as an Agent run with Time per case ${TIME}, no error`, err === '' && val === String(TIME) && /Agent run/.test(mode), `${mode} · ${val} · ${err || 'saved'}`);
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
  await loc('limitsToggle').click();
});

await step(2, 'Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts', async () => {
  timeRun = await startRun('2');
  fixtures.timeRun = { kind: 'eval_run', id: timeRun };
  const t = flat(await rowText(timeRun));
  await shot('2-run', loc('runRow', timeRun));
  await expect(`a new run row for the ${CASES.length} cases appears`, new RegExp(`of ${CASES.length} case`).test(t), t);
});

await step(3, 'The run ends Finished, not Cancelled, with every case done', async () => {
  const t = await waitDone(timeRun, '3');
  const alert = flat(await loc('runAlert', timeRun).innerText().catch(() => ''));
  info('run row', flat(t));
  await expect('the run is finished (not cancelled or errored) although a case hung', /^finished/m.test(t), t.split('\n')[0]);
  await expect(`all ${CASES.length} cases are done ("${CASES.length} of ${CASES.length} case(s)")`, new RegExp(`\\b${CASES.length} of ${CASES.length} case`).test(t), flat(t));
  await expect('no stop reason on the run row', alert === '', alert || 'none');
});

await step(4, `The SLOW case is not scored and says it did not finish within ${TIME}s`, async () => {
  await openCard(timeRun);
  info('scorecard results', rows.join(' | ').slice(0, 600));
  const s = slowRows();
  await shot('4-scorecard', loc('cardPaper'));
  await expect('the SLOW case has a result row with no score', s.length > 0 && s.every(r => isNaN(scoreOf(r))), s.join(' | ') || 'no row');
  await expect(`its reason says it did not finish within ${TIME}s (old: "timed out at 15 s")`, s.some(r => new RegExp(`did not finish within ${TIME}s`).test(r)), s.join(' | ') || 'no row');
  await expect('the case reads as a timeout, not an error, and does not say the run was cancelled (old: status timeout, Errors 0, "3 of 3 cases timed out at 15 s")',
    s.length > 0 && s.every(r => !/Not scored \(error\)|run was cancelled/.test(r)), s.join(' | ') || 'no row', { defect: 'P30' });
});

await step(5, 'Trajectory: the SLOW case is marked "ended at the time limit"', async () => {
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  const f = await caseFlag(caseIds[SLOW]);
  info('trajectory card', flat(await loc('traj').innerText().catch(() => '')).slice(0, 500));
  await shot('5-trajectory', loc('traj'));
  await expect('the SLOW case row reads "ended at the time limit"', /ended at the time limit/.test(f), f || 'no trajectory row for the case');
  const fast = await Promise.all(caseIds.filter((_, i) => i !== SLOW).map(caseFlag));
  await expect('the fast cases are not flagged', fast.every(t => !/ended at the (time|step) limit/.test(t)), fast.join(' | '));
});

await step(6, 'Efficiency: Timeouts counts the timed-out case', async () => {
  await loc('eff').scrollIntoViewIfNeeded().catch(() => {});
  const t = flat(await loc('effTimeouts').innerText().catch(() => ''));
  await shot('6-efficiency', loc('eff'));
  await expect('Efficiency → Timeouts reads 1 (old: "Timeouts 3 of 3 cases")', /Timeouts\s*1\b/.test(t), t || 'no Timeouts');
});

await step(7, 'The other cases are scored and the headline covers only them', async () => {
  const f = fastRows(), scores = f.map(scoreOf);
  const head = flat(await loc('headline').innerText().catch(() => ''));
  const h = Number((head.match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]);
  const mean = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : NaN;
  await loc('headline').scrollIntoViewIfNeeded().catch(() => {});
  await shot('7-headline', loc('cardPaper'));
  await expect('both fast cases (before and after the hanging one) have a score', new Set(f.map(caseOf)).size === 2 && scores.every(n => !isNaN(n)), f.join(' | '));
  await expect('the headline is the mean of the scored cases only', !isNaN(h) && Math.abs(h - mean) <= 0.6, `${head} · mean ${mean.toFixed(2)}`);
});

await step(8, 'The spend of the timed-out case is still counted', async () => {
  await loc('consumption').scrollIntoViewIfNeeded().catch(() => {});
  const a = flat(await loc('consAgent').innerText().catch(() => ''));
  const calls = Number((a.match(/(\d+) call/) || [])[1]);
  await shot('8-consumption', loc('consumption'));
  info('Consumption Agent row', a);
  await expect('the Agent row counts more model calls than the 2 fast answers (the SLOW case\'s calls up to the timeout are in)', calls >= 3, a);
  const row = await caseFlag(caseIds[SLOW]);
  await expect('the timed-out case shows its own agent usage (old: Usage by role Agent 18,626 / $0.0288)', /\d[\d,]*\s*tokens/.test(row), row, { defect: 'P29' });
  await closeCard();
});

await step(9, `Edit the saved limits: Steps per case ${STEPS}, Time per case empty → Save; run again`, async () => {
  await openLimits();
  await pickSaved();
  await loc('stepsPerCase').fill(String(STEPS));
  await loc('timePerCase').fill('');
  await wait(400);
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  const s = await loc('stepsPerCase').inputValue().catch(() => ''), tm = await loc('timePerCase').inputValue().catch(() => 'n/a');
  await shot('9-limits', loc('suitesPanel'));
  await expect(`saved with Steps per case ${STEPS} and no time limit, no error`, err === '' && s === String(STEPS) && tm === '', `steps ${s} · time "${tm}" · ${err || 'saved'}`);
  await loc('limitsToggle').click();
  stepRun = await startRun('9', timeRun);
  fixtures.stepRun = { kind: 'eval_run', id: stepRun };
});

await step(10, 'The steps run ends Finished with every case done', async () => {
  const t = await waitDone(stepRun, '10');
  info('run row', flat(t));
  await expect('the steps run is finished (not cancelled or errored)', /^finished/m.test(t), t.split('\n')[0]);
  await expect(`all ${CASES.length} cases are done`, new RegExp(`\\b${CASES.length} of ${CASES.length} case`).test(t), flat(t));
});

await step(11, 'The SLOW case ends at the step limit', async () => {
  await openCard(stepRun);
  info('scorecard results', rows.join(' | ').slice(0, 600));
  const s = slowRows();
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  const f = await caseFlag(caseIds[SLOW]);
  const stat = flat(await loc('stepLimitStat').innerText().catch(() => ''));
  await shot('11-trajectory', loc('traj'));
  await expect('the SLOW case is not scored and its reason names the step limit', s.length > 0 && s.every(r => isNaN(scoreOf(r))) && s.some(r => /step limit/i.test(r)), s.join(' | ') || 'no row');
  await expect('the trajectory marks it "ended at the step limit"', /ended at the step limit/.test(f), f || 'no trajectory row');
  await expect('the step-limit case does not say the run was cancelled (the run finished)', s.length > 0 && s.every(r => !/run was cancelled/.test(r)), s.join(' | ') || 'no row', { defect: 'P30' });
  await expect('Step limit hit reads 1 of 3 case(s) (old: "step limit hit 3 of 3 cases" with limit 1)', /1 of 3 case/.test(stat), stat || 'no stat');
});

await step(12, 'The other cases of the steps run are scored', async () => {
  const f = fastRows();
  await shot('12-scorecard', loc('cardPaper'));
  await expect('both fast cases have a score', new Set(f.map(caseOf)).size === 2 && f.every(r => !isNaN(scoreOf(r))), f.join(' | '));
  await closeCard();
});

await step(13, 'Clear the steps and time limits, save, reload: both empty', async () => {
  await openLimits();
  await pickSaved();
  await loc('stepsPerCase').fill('');
  await loc('timePerCase').fill('');
  await loc('suiteSave').click();
  await wait(2500);
  await loc('limitsToggle').click();
  await openRuns();
  await openLimits();
  await pickSaved();
  const s = await loc('stepsPerCase').inputValue().catch(() => 'n/a'), tm = await loc('timePerCase').inputValue().catch(() => 'n/a');
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  await shot('13-cleared', loc('suitesPanel'));
  await expect('after a reload Steps per case and Time per case are empty (old baseline: back to 300 / no steps limit)', s === '' && tm === '' && err === '', `steps "${s}" · time "${tm}" ${err}`);
});
