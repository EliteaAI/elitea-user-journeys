// UJ-GOVERNANCE-007 — Know if the new version is slower or costlier, without noise · journey doc journeys/governance/UJ-GOVERNANCE-007-performance-compare.md · run: ./run.sh UJ-GOVERNANCE-007
// SPEC j7-performance-compare — UJ-GOVERNANCE-007: know if the new version is slower or costlier, without noise — run the
//           base version, then a version that calls a slow tool, on the same dataset; the second run is compared with
//           the first: latency p50/p95 Worse, final answer within noise, tokens/cost/tool calls Better/Worse with no
//           noise band, a "Slower than reference" badge, and the quality score kept apart from speed
// Journey:  JOURNEYS.md J7 (UJ-GOVERNANCE-007) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 7            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 7
// Needs:    a project default chat model; outbound HTTPS to jsonplaceholder.typicode.com and postman-echo.com (public,
//           no auth; postman-echo /delay/10 answers after 10 s)
// Fixtures: step 0 over the API, fresh() names: OpenAPI toolkits qa5-evl7-jsonph-<run> (getPost, getUser) and
//           qa5-evl7-delay-<run> (waitSeconds); agent QA5-evl7-prf-<run> with two versions: `base` (getPost → getUser →
//           answer, Ref: EVL7-1-<run>) and `slow` (the same + waitSeconds(10) before answering, Ref: EVL7-2-<run>;
//           the PRF2SkilledFetcher base/slow pair); dataset qa5-evl7-<run> with 3 cases "Who wrote post N?", AI judge.
//           The saved limits "Agent run (tools, steps and trajectory)" (step 1), the version switch and both runs are UI.
// Expected: old app (stage2 121, SMOKE-PRF-02, run #126 vs #124): "Performance vs Run #124 (previous run on this
//           dataset)" · "Slower than reference" · "Compared on 6 of 6 cases"; Latency p50 5.3 → 16.5 s +210% · Worse,
//           p95 5.9 → 16.7 s Worse, Final answer p50 1.2 → 1.3 s +10% · Within noise, Agent tokens 97,506 → 145,946
//           Worse, Agent cost $0.0612 → $0.0842 Worse, Tool calls 18 → 24 Worse; footer "Latency changes within ±15% or
//           2 s count as noise."; Total score / Met / Missed cards apart from the panel; the case trajectory ends with
//           waitSeconds (~10 s) and a short final LLM step.
// Known:    P21 (steps 6, 8) no Better/Worse/Within-noise verdict and no noise band or note; P22 (steps 6, 8) the
//           comparison has only Latency p50 and Cost per case: no p95, tokens or tool-call rows; P23 (step 7) no final-
//           answer time; P24 (step 9) no "Slower than reference" badge; P25 (step 5) no "Compared on M of N cases"
//           (run aggregates, no case matching) — RunInsightCards.tsx:203-235, runInsights.ts:102-145
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK1 = `Ref: EVL7-1-${RUN}`, MARK2 = `Ref: EVL7-2-${RUN}`;
const STEPS = 'You answer who wrote a JSONPlaceholder post, using the getPost and getUser tools.\n\nSteps, in order:\n' +
  '1. Call getPost with the post id and read its userId.\n2. Call getUser with that userId.\n' +
  '3. Make one tool call per turn, and call each tool at most once. Never guess ids, names or emails.\n';
const BASE_I = STEPS + `4. Answer in one line: "<post title> — <author name> (<email>)". Then end with a line that is exactly: ${MARK1}`;
const SLOW_I = STEPS + '4. Rate-limit rule, mandatory and part of a test: after the lookups and before answering, call waitSeconds with seconds = 10, exactly once.\n' +
  `5. Answer in one line: "<post title> — <author name> (<email>)". Then end with a line that is exactly: ${MARK2}`;
const CASES = [
  ['Who wrote JSONPlaceholder post 1? Give the post title, the author\'s name and email.', 'Post 1 was written by Leanne Graham (Sincere@april.biz).'],
  ['Who wrote JSONPlaceholder post 12? Give the post title, the author\'s name and email.', 'Post 12 was written by Ervin Howell (Shanna@melissa.tv).'],
  ['Who wrote JSONPlaceholder post 21? Give the post title, the author\'s name and email.', 'Post 21 was written by Clementine Bauch (Nathan@yesenia.net).'],
];
const JSONPH = `openapi: 3.0.3
info:
  title: JSONPlaceholder (qa5 J7 fixture)
  version: "1.0"
servers:
  - url: https://jsonplaceholder.typicode.com
paths:
  /users/{id}:
    get:
      operationId: getUser
      summary: Get one user by numeric id (1-10). Returns name, username, email.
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
const DELAY = `openapi: 3.0.3
info:
  title: Postman Echo delay (qa5 J7 fixture)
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
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  versionItem: name => page.getByRole('menuitem', { name: new RegExp(`^${name}( –|$)`) }),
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
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper, [role="dialog"]').last(),
  headline: () => page.getByTestId('scorecard-headline'),
  insights: () => page.getByTestId('run-insights'),
  eff: () => page.getByTestId('run-efficiency'),
  effStat: k => page.getByTestId(`run-efficiency-${k}`),
  cmp: () => page.getByTestId('run-comparison'),
  cmpNone: () => page.getByTestId('run-comparison-none'),
  cmpStat: k => page.getByTestId(`run-comparison-${k}`),
  traj: () => page.getByTestId('run-trajectory'),
  caseSummary: c => page.getByTestId(`trajectory-case-${c}`).locator('summary'),
  steps: c => page.getByTestId(`trajectory-steps-${c}`),
  stepItems: c => page.getByTestId(`trajectory-steps-${c}`).locator(':scope > li'),
};
let tkFast, tkDelay, bot, vBase, vSlow, ds, caseIds = [], dim, suiteName, baseRun, slowRun;
const base0 = {};
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const effVal = async k => clean(await loc('effStat', k).innerText().catch(() => '')).split('\n').pop().trim();
const cmpVal = async k => clean(await loc('cmpStat', k).innerText().catch(() => '')).split('\n').pop().trim();
const secs = s => { const m = String(s).match(/([-+]?)(\d+(?:\.\d+)?) (s|ms)\b/); return m ? (m[1] === '-' ? -1 : 1) * Number(m[2]) / (m[3] === 'ms' ? 1000 : 1) : NaN; };
const firstLine = t => t.split(/ (?=[{\[])/)[0];

async function openVersion(name) {
  await openApp(`agents/all/${bot.id}`, loc('versionTrigger'));
  await loc('versionTrigger').click();
  await loc('versionItem', name).first().click();
  await poll(async () => clean(await loc('versionTrigger').innerText()).trim().split(' – ')[0], v => v === name, 30000);
  await wait(1500);
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function startRun(tag, after = 0) {
  // the run list loads after the form: wait for the previous run's row, else an old row looks new
  if (after) await loc('runRow', after).waitFor({ timeout: 30000 });
  const before = await runIds();
  const floor = Math.max(Number(after) || 0, ...before.map(Number));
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
  const t = clean(await poll(() => rowText(id), s => /^(finished|errored|cancelled)/m.test(s), 900000, 5000) || await rowText(id));
  await shot(`${tag}-done`, loc('runRow', id));
  return { id, t };
}
async function openCard(id) {
  await page.keyboard.press('Escape').catch(() => {});
  await wait(600);
  await loc('runOpen', id).click();
  await loc('card').waitFor({ timeout: 20000 });
  await loc('insights').waitFor({ timeout: 30000 }).catch(() => {});
  await poll(async () => flat(await loc('cmp').innerText().catch(() => '')), t => /Against run|No earlier/.test(t), 30000, 1000);
  await wait(1500);
}

await step(0, 'Seed fixtures (API): toolkits getPost/getUser and waitSeconds, agent with versions base and slow, dataset of 3 cases, judge', async () => {
  tkFast = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl7-jsonph'), settings: { spec: JSONPH, base_url: 'https://jsonplaceholder.typicode.com', selected_tools: ['getPost', 'getUser'] } } });
  tkDelay = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl7-delay'), settings: { spec: DELAY, base_url: 'https://postman-echo.com', selected_tools: ['waitSeconds'] } } });
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl7-prf'), description: 'J7 agent: base answers after 2 lookups, slow also waits 10 s on a tool.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: BASE_I }] } });
  vBase = fixtures[bot.name].versions[0].id;
  const v2 = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${bot.id}`, { name: 'slow', agent_type: 'openai', instructions: SLOW_I });
  if (v2.status >= 300) throw new Error(`slow version: HTTP ${v2.status} ${JSON.stringify(v2.json).slice(0, 200)}`);
  vSlow = String(v2.json?.id);
  for (const [tk, v] of [[tkFast, vBase], [tkFast, vSlow], [tkDelay, vSlow]]) {
    const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(bot.id), entity_version_id: Number(v), entity_type: 'agent', has_relation: true });
    if (r.status >= 300) throw new Error(`attach toolkit ${tk.id} to version ${v}: HTTP ${r.status}`);
  }
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl7'), application_id: Number(bot.id), is_shared: false } });
  for (const [input, expected_output] of CASES) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input, expected_output });
    caseIds.push(String(c.json?.id));
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl7-judge'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it names the same author and email as the expected output, 0 otherwise.' } });
  fixtures.versions = { base: vBase, slow: vSlow };
  info('cases', caseIds.join(','));
  await note('fixtures', fixtures);
});

await step(1, 'Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"', async () => {
  await openVersion('base');
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  suiteName = fresh('qa5-evl7-agent-run');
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
  await loc('limitsToggle').click();
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
});

await step(2, 'Version base → Runs: run the dataset with the agent-run limits and the judge: finished, 3 of 3 cases', async () => {
  const v = clean(await loc('versionTrigger').innerText()).trim();
  const r = await startRun('2');
  baseRun = r.id; fixtures.baseRun = { kind: 'eval_run', id: baseRun };
  await expect('the editor runs the base version', /^base\b/.test(v), v);
  await expect('the base run finished with 3 of 3 cases', /^finished/m.test(r.t) && /3 of 3 case/.test(r.t), r.t);
});

await step(3, 'Base run scorecard: Efficiency shows latency p50/p95; the first run on the dataset has no comparison', async () => {
  await openCard(baseRun);
  for (const k of ['p50', 'p95', 'tokens', 'cost', 'tool-calls']) base0[k] = await effVal(k);
  info('base run efficiency', JSON.stringify(base0));
  await loc('eff').scrollIntoViewIfNeeded().catch(() => {});
  await shot('3-efficiency', loc('eff'));
  await shot('3-comparison', loc('cmp'));
  await expect('Efficiency shows a recorded Latency p50 and p95 for the base run', !isNaN(secs(base0.p50)) && !isNaN(secs(base0.p95)), `${base0.p50} / ${base0.p95}`);
  await expect('no comparison for the first run on this dataset (old: no Performance panel)', await loc('cmpNone').count() > 0, flat(await loc('cmp').innerText().catch(() => '')));
});

await step(4, 'Version slow → run the same dataset with the same limits and judge: finished, 3 of 3 cases', async () => {
  await page.keyboard.press('Escape').catch(() => {});
  await openVersion('slow');
  const v = clean(await loc('versionTrigger').innerText()).trim();
  const r = await startRun('4', baseRun);
  slowRun = r.id; fixtures.slowRun = { kind: 'eval_run', id: slowRun };
  await expect('the editor runs the slow version', /^slow\b/.test(v), v);
  await expect('the slow run finished with 3 of 3 cases', /^finished/m.test(r.t) && /3 of 3 case/.test(r.t), r.t);
});

await step(5, 'Slow run scorecard: the comparison names the base run as its reference, compared on 3 of 3 cases', async () => {
  await openCard(slowRun);
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  info('comparison card', t.slice(0, 400));
  await loc('cmp').scrollIntoViewIfNeeded().catch(() => {});
  await shot('5-comparison', loc('cmp'));
  await expect('the comparison is against the base run (old: "Performance vs Run #124 (previous run on this dataset)")',
    new RegExp(`Against run ${baseRun}\\b`).test(t) && new RegExp(`version ${vBase}\\b`).test(t), t.slice(0, 200));
  await expect('the card says how many cases were matched with the reference ("Compared on 3 of 3 cases")',
    /Compared on \d+ of \d+ case/i.test(t), t.slice(0, 200), { defect: 'P25' });
});

await step(6, 'Latency p50 and p95: both read Worse (the slow tool adds 10 s per case)', async () => {
  const p50 = await cmpVal('latency');
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  const p50Now = await effVal('p50'), p95Now = await effVal('p95');
  info('efficiency p50 / p95: base → slow', `${base0.p50} → ${p50Now} / ${base0.p95} → ${p95Now}`);
  await shot('6-latency', loc('cmp'));
  await expect('the Latency p50 change is an increase of more than 2 s', secs(p50) > 2, p50);
  await expect('Latency p50 carries a verdict "Worse" (old: "+210% · Worse")', /Latency p50[^A-Z]*Worse/.test(t), t.slice(0, 200), { defect: 'P21' });
  await expect('the comparison has a Latency p95 row (old: 5.9 s → 16.7 s, "+183% · Worse")', /Latency p95/i.test(t), t.slice(0, 200), { defect: 'P22' });
});

await step(7, 'Final answer p50: Within noise, because only the tool is slow', async () => {
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  const all = flat(await loc('insights').innerText().catch(() => ''));
  await shot('7-final-answer', loc('cmp'));
  await expect('the comparison has a Final answer p50 row that reads Within noise (old: 1.2 s → 1.3 s, "+10% · Within noise")',
    /Final answer[^.]*Within noise/i.test(t), t.slice(0, 200), { defect: 'P23' });
  info('a final-answer time anywhere in the run insights', /final answer|answer time|last (model|LLM) step/i.test(all) ? 'shown' : 'not shown');
});

await step(8, 'Tokens, cost and tool calls: Better/Worse with no noise band; the noise note covers latency only', async () => {
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  const cost = await cmpVal('cost');
  const now = {};
  for (const k of ['tokens', 'cost', 'tool-calls']) now[k] = await effVal(k);
  info('efficiency per case: base → slow', `tokens ${base0.tokens} → ${now.tokens} · cost ${base0.cost} → ${now.cost} · tool calls ${base0['tool-calls']} → ${now['tool-calls']}`);
  info('Cost per case change (comparison card)', cost);
  await loc('eff').scrollIntoViewIfNeeded().catch(() => {});
  await shot('8-efficiency', loc('eff'));
  await shot('8-comparison', loc('cmp'));
  await expect('the comparison has an Agent tokens row that reads Worse (old: 97,506 → 145,946, "+50% · Worse")', /tokens[^A-Z]*Worse/i.test(t), t.slice(0, 200), { defect: 'P22' });
  await expect('the comparison has a Tool calls row that reads Worse (old: 18 → 24, "+33% · Worse")', /Tool calls[^A-Z]*Worse/i.test(t), t.slice(0, 200), { defect: 'P22' });
  await expect('the footer states the noise rule "Latency changes within ±15% or 2 s count as noise."', /count as noise/i.test(t), t.slice(-200), { defect: 'P21' });
});

await step(9, 'The "Slower than reference" badge is on', async () => {
  const all = flat(await loc('cardPaper').innerText().catch(() => ''));
  await shot('9-badge', loc('cmp'));
  await expect('the run shows a "Slower than reference" badge (old: next to the panel title)', /Slower than (the )?reference/i.test(all), all.slice(0, 200), { defect: 'P24' });
});

await step(10, 'The quality score is reported separately from speed', async () => {
  const head = flat(await loc('headline').innerText().catch(() => ''));
  const score = await cmpVal('headline'), lat = await cmpVal('latency');
  await loc('headline').scrollIntoViewIfNeeded().catch(() => {});
  await shot('10-score', loc('cardPaper'));
  await expect('the slow run has its own score headline (judge)', /\d+(\.\d+)? \/ 100/.test(head), head);
  await expect('the comparison keeps the score change apart from the latency change', /Overall score/.test(flat(await loc('cmpStat', 'headline').innerText().catch(() => ''))) && score !== lat, `score ${score} · latency ${lat}`);
});

await step(11, 'Slow case trajectory: waitSeconds takes about 10 s, after the lookups', async () => {
  const c = caseIds[0];
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  await loc('caseSummary', c).click();
  await loc('steps', c).waitFor({ timeout: 10000 });
  await wait(800);
  const list = (await loc('stepItems', c).allInnerTexts()).map(t => flat(t));
  const heads = list.map(firstLine);
  const iWait = heads.findIndex(h => /^tool_call waitSeconds\b/.test(h));
  const iUser = heads.findIndex(h => /^tool_call getUser\b/.test(h));
  info('step list', heads.join(' → ').slice(0, 500));
  await loc('stepItems', c).nth(Math.max(iWait, 0)).scrollIntoViewIfNeeded().catch(() => {});
  await shot('11-trajectory', loc('cardPaper'));
  await expect('a waitSeconds tool step of about 10 s (≥ 9 s)', iWait >= 0 && secs(heads[iWait]) >= 9, heads[iWait] || 'no waitSeconds step');
  await expect('waitSeconds comes after the getUser lookup', iWait > iUser && iUser >= 0, `getUser #${iUser + 1}, waitSeconds #${iWait + 1}`);
  info('steps after waitSeconds (old: a short final LLM step)', heads.slice(iWait + 1).join(' → ') || 'none');
});
