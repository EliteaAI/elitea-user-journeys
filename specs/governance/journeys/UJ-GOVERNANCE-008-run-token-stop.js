// UJ-GOVERNANCE-008 — Stop a run before it overspends · journey doc journeys/governance/UJ-GOVERNANCE-008-run-token-stop.md · run: ./run.sh UJ-GOVERNANCE-008
// SPEC j8-run-token-stop — UJ-GOVERNANCE-008: stop a run before it overspends — saved run limits "Tokens per run" + "Stop
//           the run" on a 5-case dataset: the run stops after the case whose AGENT tokens crossed the limit, says why
//           and after how many of 5 cases, scores only those cases (the crossing case included), the later cases have
//           no score, the headline covers only the scored cases, the judge is shown apart and not counted
// Journey:  JOURNEYS.md J8 (UJ-GOVERNANCE-008) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 8            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 8
// Needs:    a project default chat model (agent and judge); nothing else
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl8-plain-<run> (the LMT1PlainResponder prompt: one plain
//           answer, no tools, Ref: EVL8-1-<run>), dataset qa5-evl8-<run> with the 5 LMT1 questions, AI judge dimension.
//           The saved limits (Tokens per run 300 + Stop the run), the run and the clearing of the limit are UI.
// Expected: old app (stage2 121, LMT1 · budget, Limits smoke 1 / scenario A, run #127 on 2026-12-18): status Cancelled,
//           banner "Run stopped when the agent reached the suite's 300 token budget with 2 of 5 cases scored. The
//           scores below cover only those cases."; cases #23/#24 scored, #25–#27 "—"; Total score 97 = mean of the 2;
//           Consumption Agent 300 / Judge 1,712 apart; PER RUN · TOKENS "300 tokens · Used 300 tokens" (Agent only).
//           NG: the agent answers ≈ 120–130 tokens per case and the judge ≈ 300, so a limit of 300 on the agent alone is
//           crossed on case 3 (3 of 5), as in the doc's scenario A; counted with the judge it is crossed on case 1.
// Known:    P26 (steps 6, 10) the per-run token limit counts the judge's tokens too (run usage = prefix eval:<run>:,
//           agent and judge — services/elitea-main/internal/infra/db/repos/eval_usage.go:69-71), so the run stops
//           after case 1, before the agent itself has used the limit
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL8-1-${RUN}`;
const LIMIT = 300, TOTAL = 5;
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
  tokensPerRun: () => page.getByTestId('suite-tokens-per-run'),
  stopRadio: () => page.getByTestId('run-suites-panel').getByRole('radio', { name: 'Stop the run' }),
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
  headline: () => page.getByTestId('scorecard-headline'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  consumption: () => page.getByTestId('run-consumption'),
  consAgent: () => page.getByTestId('run-consumption-agent'),
  consJudge: () => page.getByTestId('run-consumption-judge'),
};
let bot, ds, dim, caseIds = [], suiteName, runId, rowT = '', errT = '', scored = 0, scores = [], agentTok = NaN, judgeTok = NaN;
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const num = s => { const m = String(s).match(/([\d,]+)\s*tokens/); return m ? Number(m[1].replace(/,/g, '')) : NaN; };
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');

async function openRuns() {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}

await step(0, 'Seed fixtures (API): plain agent (no tools), dataset with the 5 LMT1 questions, AI judge', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl8-plain'), description: 'J8 agent: one plain answer per case, no tools (LMT1PlainResponder).', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You are a concise assistant. Answer the user's question from your own knowledge in one sentence. You have no tools; never claim to look anything up. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl8'), application_id: Number(bot.id), is_shared: false } });
  for (const [q, a] of QUESTIONS) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: `In one sentence, ${q}?`, expected_output: a });
    if (c.status >= 300) throw new Error(`case: HTTP ${c.status}`);
    caseIds.push(String(c.json?.id));
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl8-correct'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it gives the same meaning in one sentence, 0 when it is wrong or missing.' } });
  info('cases', caseIds.join(','));
  await note('fixtures', fixtures);
});

await step(1, 'Run limits → New limits: Tokens per run 300, Stop the run → Save limits', async () => {
  await openRuns();
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  suiteName = fresh('qa5-evl8-stop');
  await loc('suiteName').fill(suiteName);
  await loc('tokensPerRun').fill(String(LIMIT));
  await loc('stopRadio').check();
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  const stopOn = await loc('stopRadio').isChecked().catch(() => false);
  const val = await loc('tokensPerRun').inputValue().catch(() => '');
  await shot('1-limits', loc('suitesPanel'));
  await expect(`the limits are saved with Tokens per run ${LIMIT} and "Stop the run", no error`, err === '' && stopOn && val === String(LIMIT), `${val} · stop ${stopOn} · ${err || 'saved'}`);
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
  await loc('limitsToggle').click();
});

await step(2, 'Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts', async () => {
  await loc('runRows').first().waitFor({ timeout: 5000 }).catch(() => {});
  const before = await runIds();
  const floor = Math.max(0, ...before.map(Number));
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-suite-select').click();
  await loc('option', suiteName).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot('2-form', loc('form'));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!runId) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  fixtures.run = { kind: 'eval_run', id: runId };
  const t = clean(await rowText(runId));
  await shot('2-run', loc('runRow', runId));
  await expect(`a new run row for the ${TOTAL} cases appears`, new RegExp(`of ${TOTAL} case`).test(t), flat(t));
});

await step(3, 'The run ends: it stops early with a reason', async () => {
  rowT = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled|failed)/m.test(s), 600000, 4000) || await rowText(runId));
  errT = flat(await loc('runAlert', runId).innerText().catch(() => ''));
  await shot('3-done', loc('runRow', runId));
  info('run row', flat(rowT));
  info('status label (old: Cancelled; NG docs: errored)', rowT.split('\n')[0]);
  await expect('the run did not finish all cases: it stopped (errored or cancelled), not "finished"', /^(errored|cancelled)/m.test(rowT), rowT.split('\n')[0]);
  await expect(`the stop reason names the run token limit of ${LIMIT}`, new RegExp(`token limit.*\\b${LIMIT}\\b`, 'i').test(errT), errT || 'no reason shown');
});

await step(4, 'The banner says after how many of the 5 cases it stopped', async () => {
  const m = errT.match(/after (\d+) of (\d+) case/i) || flat(rowT).match(/(\d+) of (\d+) case/);
  scored = m ? Number(m[1]) : NaN;
  await expect(`the reason says "… after K of ${TOTAL} cases" (old: "with 2 of 5 cases scored")`, !!m && Number(m[2]) === TOTAL && scored >= 1 && scored < TOTAL, errT || flat(rowT));
  await expect('it stopped after case 3 of 5, where the agent\'s own tokens cross 300 (doc scenario A: "3 of 5")', scored === 3, `after ${scored} of ${TOTAL}`, { defect: 'P26' });
});

await step(5, 'Scorecard: only the cases up to the crossing one are scored, the later ones have no score', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => loc('results').count(), n => n > 0, 30000, 1000);
  await wait(1500);
  const rows = (await loc('results').allInnerTexts()).map(flat);
  const ids = rows.map(r => (r.match(/Case (\d+)/) || [])[1]).filter(Boolean);
  scores = rows.map(r => (r.match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]).filter(Boolean).map(Number);
  const prog = flat(await loc('progress').innerText().catch(() => ''));
  info('scorecard results', rows.join(' | ').slice(0, 400));
  await shot('5-scorecard', loc('cardPaper'));
  await expect(`the scorecard progress reads "${scored} of ${TOTAL} case(s)"`, new RegExp(`^${scored} of ${TOTAL} case`).test(prog), prog);
  await expect(`exactly the first ${scored} case(s) have a score, the crossing case included`,
    scores.length === scored && ids.join(',') === caseIds.slice(0, scored).join(','), `scored ${ids.join(',')} (${scores.join(',')})`);
  await expect('the cases after the stop have no result and no score', caseIds.slice(scored).every(c => !ids.includes(c)), `not run: ${caseIds.slice(scored).join(',')}`);
});

await step(6, 'The run stopped on the case where the AGENT\'s own tokens reached the limit', async () => {
  await loc('consumption').scrollIntoViewIfNeeded().catch(() => {});
  await poll(async () => loc('consAgent').count(), n => n > 0, 20000, 1000);
  agentTok = num(flat(await loc('consAgent').innerText().catch(() => '')));
  judgeTok = num(flat(await loc('consJudge').innerText().catch(() => '')));
  info('Consumption: agent / judge tokens', `${agentTok} / ${judgeTok}`);
  await shot('6-consumption', loc('consumption'));
  await expect(`the agent used at least the ${LIMIT}-token limit before the run stopped (old: Agent 300 at the 300 limit)`,
    agentTok >= LIMIT, `agent ${agentTok} tokens after ${scored} case(s)`, { defect: 'P26' });
});

await step(7, 'The headline covers only the scored cases', async () => {
  const head = flat(await loc('headline').innerText().catch(() => ''));
  const h = Number((head.match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]);
  const mean = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : NaN;
  await loc('headline').scrollIntoViewIfNeeded().catch(() => {});
  await shot('7-headline', loc('cardPaper'));
  await expect(`the headline equals the mean of the ${scored} scored case(s) (old: Total score 97 = mean of 98 and 96)`,
    !isNaN(h) && Math.abs(h - mean) <= 0.6, `${head} · mean ${mean.toFixed(2)}`);
});

await step(8, 'Per-run token verdict: the limit and the used tokens, breached', async () => {
  await page.keyboard.press('Escape').catch(() => {});
  await wait(800);
  const note = flat(await loc('runLimitNote', runId).innerText().catch(() => ''));
  const used = Number((errT.match(/\((\d+) of (\d+) tokens\)/) || [])[1]);
  await shot('8-verdict', loc('runRow', runId));
  await expect('the run row says "Token limit reached"', /Token limit reached/.test(note), note || 'no note');
  await expect(`the reason gives the used tokens over the limit ("X of ${LIMIT} tokens", X ≥ ${LIMIT})`, used >= LIMIT, errT);
});

await step(9, 'Consumption: Judge shown apart from the Agent', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await loc('consumption').scrollIntoViewIfNeeded().catch(() => {});
  await wait(1000);
  await shot('9-consumption', loc('consumption'));
  await expect('Consumption lists the Agent and the Judge rows separately, each with its tokens', !isNaN(agentTok) && !isNaN(judgeTok), `agent ${agentTok} · judge ${judgeTok}`);
});

await step(10, 'The value the limit was judged on is the Agent total only (judge excluded)', async () => {
  const used = Number((errT.match(/\((\d+) of (\d+) tokens\)/) || [])[1]);
  info('stop value vs agent / agent + judge', `${used} vs ${agentTok} / ${agentTok + judgeTok}`);
  await expect('the used tokens in the stop reason are the agent\'s, not the agent\'s plus the judge\'s (old: "Used 300 tokens" = Agent 300)',
    !isNaN(used) && used <= agentTok + 10 && used < agentTok + judgeTok * 0.5, `stop value ${used} · agent ${agentTok} · judge ${judgeTok}`, { defect: 'P26' });
  await page.keyboard.press('Escape').catch(() => {});
  await wait(600);
});

await step(11, 'Clear Tokens per run on the saved limits and save: the limits are empty', async () => {
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  await loc('suiteSelect').click();
  await loc('option', suiteName).click();
  await wait(800);
  await loc('tokensPerRun').fill('');
  await loc('suiteSave').click();
  await wait(2500);
  await loc('limitsToggle').click();
  await openRuns();
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  await loc('suiteSelect').click();
  await loc('option', suiteName).click();
  await wait(800);
  const val = await loc('tokensPerRun').inputValue().catch(() => 'n/a');
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  await shot('11-cleared', loc('suitesPanel'));
  await expect('after a reload the saved limits have no Tokens per run', val === '' && err === '', `"${val}" ${err}`);
});
