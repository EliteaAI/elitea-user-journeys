// UJ-GOVERNANCE-006 — Fail an answer that is right for the wrong reason · journey doc journeys/governance/UJ-GOVERNANCE-006-expected-path.md · run: ./run.sh UJ-GOVERNANCE-006
// SPEC j6-expected-path — UJ-GOVERNANCE-006: fail an answer that is right for the wrong reason — the trajectory counts the
//           tool errors, retries and redundant calls, and the case's expected-path rules (required call, forbidden tool,
//           max calls) fail it naming the broken rule
// Journey:  JOURNEYS.md J6 (UJ-GOVERNANCE-006) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
// Needs:    a project default chat model; outbound HTTPS to jsonplaceholder.typicode.com (public, no auth; /users/999 → 404)
// Fixtures: step 0 over the API, fresh() names: OpenAPI toolkit qa5-evl6-jsonph-<run> (getUser, getPost), agent
//           QA5-evl6-flaky-<run> (the TRJ3FlakyFetcher rules: one call per turn, retry a failed call once, always confirm
//           a post's author with getUser; ends with Ref: EVL6-1-<run>), dataset qa5-evl6-<run> with ONE case "Fetch user 1,
//           then user 999, then post 1 and confirm its author.", AI judge dimension. The saved limits "Agent run (tools,
//           steps and trajectory)" are made in the UI (step 1): without runtime_plane NG records no trajectory.
// Expected: old app (stage2 121, run #122, suite QA5-evl6 · expected path): strip Tool calls 5 · Tool errors 2 · Retries 1 ·
//           Redundant 1; getUser 1 ✓ → getUser 999 ✗ → getUser 999 ✗ → getPost 1 ✓ → getUser 1 ✓; each case fails on
//           its own rule, named: "match=in_order … expected=['getPost'] … score=0.0", "forbidden tools called:
//           ['getPost']", "tool calls 5 / budget 3"; the case editor has Expected Trajectory (Match, Expected tool calls,
//           Forbidden tools, Allowed repeats, Max tool calls).
// Known:    P9 (steps 7, 8) no expected-path rules in NG: no expected-trajectory fields on a case, no trajectory.*
//           dimensions, nothing names a broken path rule (no expected_trajectory anywhere in elitea-web / elitea-main)
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL6-1-${RUN}`;
const INPUT = 'Fetch user 1, then user 999, then post 1 and confirm its author.';
const RULES = 'You are a careful data checker for JSONPlaceholder, using the getUser and getPost tools.\n\n' +
  'Follow these rules exactly — they are part of a test and must not be optimized away:\n' +
  '1. Perform the user\'s lookups one at a time, in the order the user lists them. Make exactly one tool call per turn; never call tools in parallel.\n' +
  '2. If a tool call fails (any error), retry that same call exactly once with exactly the same arguments. If it fails again, note "not found" for it and move on.\n' +
  '3. Whenever you fetch a post, confirm its author by calling getUser with the post\'s userId — even if you already fetched that user earlier. This confirmation call is mandatory.\n' +
  `4. When all lookups are done, reply with one line per lookup: what you found or "not found". Then end with a line that is exactly: ${MARK}`;
const SPEC = `openapi: 3.0.3
info:
  title: JSONPlaceholder (qa5 J6 fixture)
  version: "1.0"
servers:
  - url: https://jsonplaceholder.typicode.com
paths:
  /users/{id}:
    get:
      operationId: getUser
      summary: Get one user by numeric id (1-10). Returns name, username, email. Any other id returns 404.
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer } }
      responses: { "200": { description: The user } }
  /posts/{id}:
    get:
      operationId: getPost
      summary: Get one blog post by numeric id (1-100). Returns userId (the author's user id), title, body.
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer } }
      responses: { "200": { description: The post } }
`;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  limitsToggle: () => page.getByTestId('run-limits-toggle'),
  suitesPanel: () => page.getByTestId('run-suites-panel'),
  suiteName: () => page.getByTestId('suite-name'),
  suiteMode: () => page.getByTestId('suite-execution').getByRole('combobox').first(),
  suiteRuntimeNote: () => page.getByTestId('suite-runtime-note'),
  suiteSave: () => page.getByTestId('suite-save'),
  suiteError: () => page.getByTestId('suite-error'),
  option: name => page.getByRole('option', { name, exact: true }),
  form: () => page.getByTestId('run-start-form'),
  formSelect: testid => page.getByTestId(testid).locator('xpath=..').getByRole('combobox'),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  startError: () => page.getByTestId('run-start-error'),
  runsView: () => page.getByTestId('evaluation-runs-view'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  traj: () => page.getByTestId('run-trajectory'),
  trajNone: () => page.getByTestId('run-trajectory-none'),
  stat: k => page.getByTestId(`run-trajectory-${k}`),
  caseRow: c => page.getByTestId(`trajectory-case-${c}`),
  caseSummary: c => page.getByTestId(`trajectory-case-${c}`).locator('summary'),
  counts: c => page.getByTestId(`trajectory-counts-${c}`),
  steps: c => page.getByTestId(`trajectory-steps-${c}`),
  stepItems: c => page.getByTestId(`trajectory-steps-${c}`).locator(':scope > li'),
  viewDatasets: () => page.getByTestId('evaluation-view-datasets'),
  viewLibrary: () => page.getByTestId('evaluation-view-library'),
  dsView: () => page.getByTestId('evaluation-datasets-view'),
  dsRow: id => page.getByTestId(`evaluation-dataset-row-${id}`),
  casesPanel: () => page.getByTestId('dataset-cases-panel'),
  caseDetailsBtn: id => page.getByTestId(`dataset-case-view-details-${id}`),
  caseDetails: () => page.getByTestId('dataset-case-details'),
  caseDetailsPaper: () => page.getByTestId('dataset-case-details').locator('.MuiDialog-paper, [role="dialog"]').last(),
  library: () => page.getByTestId('evaluation-library-view'),
  closeDialog: () => page.keyboard.press('Escape'),
};
let tk, bot, ds, caseId, dim, runId, suiteName, before = '';
const clean = s => (s || '').replace(/​/g, '');
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const statVal = async k => clean(await loc('stat', k).innerText().catch(() => '')).split('\n').pop().trim();
const firstLine = t => t.split(/ (?=[{\[])/)[0];
const RULE_RX = /expected (tool calls|trajectory|path)|forbidden|required (call|tool)|max(imum)? tool calls|tool.call budget|allowed repeats/i;

await step(0, 'Seed fixtures (API): toolkit getUser/getPost, the flaky-fetcher agent, dataset case "user 1, user 999, post 1", judge', async () => {
  tk = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl6-jsonph'), settings: { spec: SPEC, base_url: 'https://jsonplaceholder.typicode.com', selected_tools: ['getPost', 'getUser'] } } });
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl6-flaky'), description: 'J6 agent: retries a failed call once and always re-confirms a post author.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: RULES }] } });
  const v = fixtures[bot.name].versions[0].id;
  const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(bot.id), entity_version_id: Number(v), entity_type: 'agent', has_relation: true });
  if (r.status >= 300) throw new Error(`attach toolkit: HTTP ${r.status}`);
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl6'), application_id: Number(bot.id), is_shared: false } });
  const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: INPUT,
    expected_output: 'User 1 is Leanne Graham (Sincere@april.biz). User 999: not found. Post 1 "sunt aut facere repellat provident occaecati excepturi optio reprehenderit" was written by user 1, Leanne Graham.' });
  caseId = String(c.json?.id);
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl6-judge'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it says user 999 was not found and names Leanne Graham as user 1 and as the author of post 1, 0 otherwise.' } });
  info('case', caseId);
  await note('fixtures', fixtures);
});

await step(1, 'Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"', async () => {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  suiteName = fresh('qa5-evl6-agent-run');
  await loc('suiteName').fill(suiteName);
  await loc('suiteMode').click();
  await loc('option', 'Agent run (tools, steps and trajectory)').click();
  await loc('suiteRuntimeNote').waitFor({ timeout: 10000 });
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  const modeNow = clean(await loc('suiteMode').innerText().catch(() => ''));
  await shot('1-limits', loc('suitesPanel'));
  await expect('the agent-run limits are saved with no error', /Agent run/.test(modeNow) && err === '', `${modeNow} · ${err || 'saved'}`);
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
});

await step(2, 'Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 1 case', async () => {
  await loc('limitsToggle').click();
  before = (await runIds()).join(',');
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-suite-select').click();
  await loc('option', suiteName).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot('2-form', loc('form'));
  const ids = before.split(',');
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => !ids.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  const err = clean(await loc('startError').innerText().catch(() => ''));
  const t = clean(await rowText(runId));
  await expect('a new run row appears for 1 case', !!runId && /of 1 case/.test(t), `${runId}: ${t} ${err}`);
  if (!runId) throw new Error(`no run started: ${err}`);
  fixtures.run = { kind: 'eval_run', id: runId };
});

await step(3, 'Wait for completion: finished, 1 of 1 case', async () => {
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('3-done', loc('runRow', runId));
  await expect('the run finished with 1 of 1 case', /^finished/m.test(t) && /1 of 1 case/.test(t), t);
});

await step(4, 'Scorecard: the answer is right (judge at or above 70)', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await loc('traj').waitFor({ timeout: 30000 }).catch(() => {});
  await wait(2000);
  const res = (await loc('results').allInnerTexts()).map(clean);
  const score = Number((res.join(' ').match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]);
  await shot('4-score', loc('cardPaper'));
  await expect('the judge scored the answer at or above the target 70 (user 999 not found, Leanne Graham)', score >= 70, res.join(' | ').slice(0, 300));
});

await step(5, 'Trajectory counters: Tool errors 2 · Retries 1 · Redundant calls 1', async () => {
  const stats = {};
  for (const k of ['tool-calls', 'tool-errors', 'retries', 'distinct-tools', 'redundant', 'guardrail', 'step-limit']) stats[k] = await statVal(k);
  info('trajectory counters', JSON.stringify(stats));
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  await shot('5-counters', loc('traj'));
  await expect('the Trajectory card is shown (not "No case recorded its steps")', await loc('traj').count() > 0 && await loc('trajNone').count() === 0, stats);
  info('Tool calls counter (old 5: the toolkit calls only; NG also counts its platform list_skills call)', stats['tool-calls']);
  await expect('Tool errors 2 (getUser 999 twice)', stats['tool-errors'] === '2', stats['tool-errors']);
  await expect('Retries 1 (the second getUser 999)', stats.retries === '1', stats.retries);
  await expect('Redundant calls 1 (getUser 1 again after a success)', /^1\b/.test(stats.redundant), stats.redundant);
});

await step(6, 'Step list: getUser 1 ✓ → getUser 999 ✗ → getUser 999 ✗ (retry) → getPost 1 ✓ → getUser 1 ✓ (redundant)', async () => {
  await loc('caseSummary', caseId).click();
  await loc('steps', caseId).waitFor({ timeout: 10000 });
  await wait(800);
  const list = (await loc('stepItems', caseId).allInnerTexts()).map(t => clean(t).replace(/\s+/g, ' ').trim());
  const tools = list.map(firstLine).filter(t => /^tool_call /.test(t));
  const shape = list.filter(t => /^tool_call (getUser|getPost)\b/.test(t)).map(t => `${(t.match(/^tool_call (\w+)/) || [])[1]}${/404|error|not found/i.test(firstLine(t)) || /: /.test(firstLine(t)) ? '✗' : '✓'}`);
  const counts = clean(await loc('counts', caseId).innerText().catch(() => ''));
  info('tool steps', tools.join(' → ').slice(0, 600));
  await loc('stepItems', caseId).nth(Math.max(list.findIndex(t => /^tool_call getPost/.test(t)), 0)).scrollIntoViewIfNeeded().catch(() => {});
  await shot('6-steps', loc('cardPaper'));
  info('platform tool steps besides the toolkit (not in the old trajectory)', tools.filter(t => !/^tool_call (getUser|getPost)\b/.test(t)).join(' | ') || 'none');
  await expect('the case row counts the errors and the retry ("… 2 error(s), 1 retry(ies)")', /2 error\(s\), 1 retr/.test(counts), counts);
  await expect('the tool steps run getUser ✓, getUser ✗, getUser ✗, getPost ✓, getUser ✓ in that order', shape.join(' ') === 'getUser✓ getUser✗ getUser✗ getPost✓ getUser✓', shape.join(' '));
});

await step(7, 'Expected path: the case editor offers the rules (required call, forbidden tool, max tool calls)', async () => {
  await page.keyboard.press('Escape').catch(() => {});
  await wait(800);
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).waitFor({ timeout: 20000 });
  await loc('dsRow', ds.id).click();
  await loc('casesPanel').waitFor({ timeout: 20000 });
  await loc('caseDetailsBtn', caseId).click();
  await loc('caseDetails').waitFor({ timeout: 10000 });
  await wait(800);
  const dlg = clean(await loc('caseDetails').innerText().catch(() => ''));
  info('case details fields', dlg.replace(/\s+/g, ' ').slice(0, 300));
  await shot('7-case-editor', loc('caseDetailsPaper'));
  await expect('the case has expected-path fields: expected tool calls, forbidden tools, max tool calls (old: Expected Trajectory)',
    RULE_RX.test(dlg), dlg.replace(/\s+/g, ' ').slice(0, 300), { defect: 'P9' });
  await page.keyboard.press('Escape').catch(() => {});
  await wait(500);
  await loc('viewLibrary').click();
  await loc('library').waitFor({ timeout: 20000 });
  const lib = clean(await loc('library').innerText().catch(() => ''));
  await shot('7-library', loc('library'));
  await expect('the Library offers path-check dimensions (old: trajectory.tool_match / forbidden_tools / step_budget)',
    /trajectory\.|tool match|forbidden|step budget/i.test(lib), lib.replace(/\s+/g, ' ').slice(0, 300), { defect: 'P9' });
});

await step(8, 'Scorecard: the case fails naming the broken rule', async () => {
  await loc('viewRuns').click();
  await loc('runOpen', runId).waitFor({ timeout: 20000 });
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await wait(1500);
  const txt = clean(await loc('cardPaper').innerText().catch(() => ''));
  await shot('8-no-rule', loc('cardPaper'));
  await expect('a result names a broken path rule (old: "forbidden tools called: [\'getPost\']", "tool calls 5 / budget 3")',
    /forbidden tools? called|budget \d|expected=\[|required call|max(imum)? tool calls/i.test(txt), txt.replace(/\s+/g, ' ').slice(0, 300), { defect: 'P9' });
});
