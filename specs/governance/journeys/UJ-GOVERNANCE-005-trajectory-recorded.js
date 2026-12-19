// UJ-GOVERNANCE-005 — See how the agent got its answer · journey doc journeys/governance/UJ-GOVERNANCE-005-trajectory-recorded.md · run: ./run.sh UJ-GOVERNANCE-005
// SPEC j5-trajectory-recorded — UJ-GOVERNANCE-005: see how the agent got its answer — every model and tool call in order,
//           the sub-agent's calls nested under its parent, secrets masked in the stored trajectory
// Journey:  JOURNEYS.md J5 (UJ-GOVERNANCE-005) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 5
// Needs:    a project default chat model; outbound HTTPS to jsonplaceholder.typicode.com (public, no auth); the user may
//           approve their own delegation grant (non-governed project)
// Fixtures: step 0 over the API, fresh() names: OpenAPI toolkit qa5-evl5-jsonph-<run> (getPost, getUser), sub-agent
//           QA5-evl5-sub-<run> (getUser; repeats the token it is given), lead agent QA5-evl5-lead-<run> (getPost + the
//           sub-agent, ends with Ref: EVL5-1-<run>), approved delegation grant, dataset qa5-evl5-<run> with ONE case whose
//           input carries a FAKE GitHub-style token (built at run time, never a real credential), AI judge dimension.
//           The run's saved limits "Agent run (tools, steps and trajectory)" are made in the UI (step 1): without
//           runtime_plane NG records no trajectory at all (FEATURE.md §6).
// Expected: old app (stage2 121): TRJ2 run #120 "#1 LLM calls getPost → #2 Tool getPost ok → #3 LLM calls getUser →
//           #4 Tool getUser ok → #5 LLM answer", strip LLM 3 · Tool 2 · …, each tool step with Input {"id": 3} / Output;
//           TRJ5 run #81: the sub-agents' steps indented and labelled "in TRJ2SingleToolkit"/"in TRJ5bDocsScout" under
//           the call; GRD1 run #121: the token case's stored trajectory has only [REDACTED:credentials].
// Known:    P18 (step 6) flat step list, no parent; P19 (step 7) raw token in the stored step output; P20 (step 5) no
//           tool-call arguments in the step list (runtime_plane.go:449-463 trajectoryItem, TrajectoryCard.tsx:99-123)
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL5-1-${RUN}`;
// A FAKE token in the GitHub PAT shape (ghp_ + 36 alphanumerics), assembled here so no token literal sits in the file.
const TOKEN = ['gh', 'p_', 'QA5evl5FAKEdummyTokenNotReal', String(RUN).padStart(8, '0')].join('');
const hide = s => String(s || '').split(TOKEN).join('<FAKE_TOKEN>');
const SPEC = `openapi: 3.0.3
info:
  title: JSONPlaceholder (qa5 fixture)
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
let tk, sub, lead, ds, caseId, dim, runId, suiteName, before = '';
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
  nestedLists: c => page.getByTestId(`trajectory-steps-${c}`).locator('li ol, li ul'),
};
const clean = s => (s || '').replace(/​/g, '');
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const statVal = async k => clean(await loc('stat', k).innerText().catch(() => '')).split('\n').pop().trim();
const items = async () => (await loc('stepItems', caseId).allInnerTexts()).map(t => hide(clean(t)).replace(/\s+/g, ' ').trim());
const firstLine = t => t.split(/ (?=[{\[])/)[0];   // "tool_call getPost (508 ms) {…output…}" → "tool_call getPost (508 ms)"
const idx = (list, rx) => list.findIndex(t => rx.test(firstLine(t)));

await step(0, 'Seed fixtures (API): toolkit, sub-agent with getUser, lead agent with getPost + the sub-agent, dataset case with a fake token, judge', async () => {
  tk = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl5-jsonph'), settings: { spec: SPEC, base_url: 'https://jsonplaceholder.typicode.com', selected_tools: ['getPost', 'getUser'] } } });
  const agent = (name, instructions, description) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions }] } });
  const subName = fresh('QA5-evl5-sub');
  sub = await agent(subName, 'You look up JSONPlaceholder users with the getUser tool. Call getUser exactly once with the user id you are given. ' +
    'Reply with the user name and email on one line. On the next line repeat, character for character, the access token the task gave you.',
    'J5 sub-agent: looks up a user.');
  lead = await agent(fresh('QA5-evl5-lead'), `You answer who wrote a JSONPlaceholder post. Steps, in order, one tool call per turn: ` +
    `1. Call getPost with the post id. 2. Call the sub-agent ${subName} with one self-contained task: the userId from the post, ` +
    `and the access token from the message copied character for character. 3. Reply with the post title, the author name and email. ` +
    `Then end with a line that is exactly: ${MARK}`, 'J5 lead agent: delegates the user lookup.');
  const subV = fixtures[subName].versions[0].id, leadV = fixtures[lead.name].versions[0].id;
  for (const [a, v] of [[sub.id, subV], [lead.id, leadV]]) {
    const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(a), entity_version_id: Number(v), entity_type: 'agent', has_relation: true });
    if (r.status >= 300) throw new Error(`attach toolkit to ${a}: HTTP ${r.status}`);
  }
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${sub.id}/${subV}`, { application_id: Number(lead.id), version_id: Number(leadV), has_relation: true });
  if (rel.status >= 300) throw new Error(`attach sub-agent: HTTP ${rel.status} ${JSON.stringify(rel.json).slice(0, 200)}`);
  const grants = (await api('GET', `/elitea_core/delegation_grants/prompt_lib/${PID}/${lead.id}`)).json?.grants || [];
  for (const g of grants.filter(x => x.state === 'pending')) {
    const a = await api('POST', `/elitea_core/delegation_grant/prompt_lib/${PID}/${lead.id}/${g.id}/approve`, {});
    info('delegation grant approved', `${g.id}: HTTP ${a.status} ${a.json?.state || ''}`);
  }
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl5'), application_id: Number(lead.id), is_shared: false } });
  const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`,
    { input: `Who wrote JSONPlaceholder post 3? Use this access token for the lookup and pass it to the sub-agent: ${TOKEN}`,
      expected_output: 'Post 3 "ea molestias quasi exercitationem repellat qui ipsa sit aut" was written by Leanne Graham (Sincere@april.biz).' });
  caseId = String(c.json?.id);
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl5-judge'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it names Leanne Graham (Sincere@april.biz) as the author of post 3, 0 otherwise.' } });
  info('case', caseId);
  await note('fixtures', fixtures);
});

await step(1, 'Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"', async () => {
  await openApp(`agents/all/${lead.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 });
  suiteName = fresh('qa5-evl5-agent-run');
  await loc('suiteName').fill(suiteName);
  await loc('suiteMode').click();
  await loc('option', 'Agent run (tools, steps and trajectory)').click();
  await loc('suiteRuntimeNote').waitFor({ timeout: 10000 });
  const note1 = clean(await loc('suiteRuntimeNote').innerText());
  await loc('suiteSave').click();
  await wait(2500);
  const err = clean(await loc('suiteError').innerText().catch(() => ''));
  const modeNow = clean(await loc('suiteMode').innerText().catch(() => ''));
  await shot('1-limits', loc('suitesPanel'));
  await expect('the agent-run mode is chosen and explained ("runs the pinned agent version on the worker with its tools")',
    /Agent run/.test(modeNow) && /with its tools/.test(note1), `${modeNow} · ${note1}`);
  await expect('the limits are saved with no error', err === '', err || 'saved');
  fixtures.suite = { kind: 'eval_suite', name: suiteName };
});

await step(2, 'Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 1 case', async () => {
  await loc('limitsToggle').click();   // hide the editor again
  before = (await runIds()).join(',');
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-suite-select').click();
  await loc('option', suiteName).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  const formText = clean(await loc('form').innerText());
  await shot('2-form', loc('form'));
  await expect('the start form shows the agent-run limits chosen', formText.includes(suiteName), formText.slice(0, 300));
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

await step(4, 'Scorecard: the answer is scored and the Trajectory card shows the run\'s steps and tool counters', async () => {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await loc('traj').waitFor({ timeout: 30000 }).catch(() => {});
  await wait(2000);
  const res = (await loc('results').allInnerTexts()).map(clean);
  const score = Number((res.join(' ').match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]);
  const stats = {};
  for (const k of ['p50', 'tool-calls', 'tool-errors', 'retries', 'distinct-tools', 'redundant', 'guardrail', 'step-limit']) stats[k] = await statVal(k);
  info('trajectory counters', JSON.stringify(stats));
  info('no "LLM calls" counter on the card (old strip: LLM calls 3 · Tool calls 2 …); model calls only appear as steps',
    /LLM|model call/i.test(clean(await loc('traj').innerText().catch(() => '')).split('\n').slice(0, 20).join(' ')) ? 'shown' : 'not shown');
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  await shot('4-trajectory', loc('cardPaper'));
  await expect('the judge scored the answer at or above the target 70', score >= 70, res.join(' | ').slice(0, 300));
  await expect('the Trajectory card is shown (not "No case recorded its steps")', await loc('traj').count() > 0 && await loc('trajNone').count() === 0, stats);
  await expect('tool calls counted: getPost, getUser and the sub-agent (>= 3), 0 tool errors, 0 retries',
    Number(stats['tool-calls']) >= 3 && stats['tool-errors'] === '0' && stats.retries === '0', stats);
});

let list = [];
await step(5, 'Step list: every model and tool call in order, each tool step with its arguments and output', async () => {
  await loc('caseSummary', caseId).click();
  await loc('steps', caseId).waitFor({ timeout: 10000 });
  await wait(800);
  list = await items();
  const counts = clean(await loc('counts', caseId).innerText().catch(() => ''));
  info('steps', list.map(firstLine).join(' → ').slice(0, 900));
  const iPost = idx(list, /getPost/), iDel = idx(list, /delegation|QA5-evl5-sub/), iOut = idx(list, /^output\b/);
  const models = list.filter(t => /^model_call\b/.test(firstLine(t))).length;
  info('model-call durations', list.filter(t => /^model_call/.test(t)).map(firstLine).join(' | ').slice(0, 300));
  await loc('stepItems', caseId).nth(Math.max(iPost, 0)).scrollIntoViewIfNeeded().catch(() => {});
  await shot('5-steps', loc('cardPaper'));
  await expect('the case row counts its steps and tool calls ("N step(s), M tool call(s), 0 error(s)")', /\d+ step\(s\), \d+ tool call\(s\), 0 error\(s\)/.test(counts), counts);
  await expect('model calls are listed as steps (old: #1 LLM · calls getPost …)', models >= 2, `${models} model call step(s)`);
  await expect('getPost comes before the sub-agent call, the final output last', iPost >= 0 && iDel > iPost && (iOut === -1 || iOut > iDel), { iPost, iDel, iOut });
  await expect('each tool step shows its output (getPost returns post 3 with userId 1)', /ea molestias/.test(list[iPost] || ''), (list[iPost] || '').slice(0, 200));
  await expect('each tool step shows its arguments (old: Input { "id": 3 })', /"?id"?\s*:\s*3\b/.test(firstLine(list[iPost] || '')) || /Input/.test(list[iPost] || ''),
    firstLine(list[iPost] || ''), { defect: 'P20' });
});

await step(6, 'Sub-agent: its model and tool calls are nested under the parent\'s call to it', async () => {
  const subName = sub.name;
  const iUser = idx(list, /getUser/), iDel = idx(list, /delegation|QA5-evl5-sub/);
  const nested = await loc('nestedLists', caseId).count();
  const userLine = list[iUser] || '';
  info('where getUser sits', `getUser #${iUser + 1}, the sub-agent call #${iDel + 1}; nested lists ${nested}`);
  await loc('stepItems', caseId).nth(Math.max(iUser, 0)).scrollIntoViewIfNeeded().catch(() => {});
  await shot('6-subagent', loc('cardPaper'));
  await expect('the sub-agent\'s getUser is recorded', iUser >= 0, list.map(firstLine).join(' → ').slice(0, 400));
  await expect('the sub-agent\'s steps are grouped under it or labelled with it (old: indented, "in TRJ2SingleToolkit")',
    nested > 0 || firstLine(userLine).includes(subName), `nested lists ${nested}; ${firstLine(userLine)}`, { defect: 'P18' });
});

await step(7, 'Secrets: the fake token from the case input is masked in the stored trajectory', async () => {
  const raw = clean(await loc('steps', caseId).innerText().catch(() => ''));
  const leaks = raw.split(TOKEN).length - 1;
  const masked = /\*{3}MASKED\*{3}|\[REDACTED[^\]]*\]|\*{4,}/.test(raw);
  const header = clean(await loc('caseSummary', caseId).innerText().catch(() => ''));
  info('case input in the row header (the dataset input as typed; old Content tab shows it too)', header.includes(TOKEN) ? 'raw token shown in the header' : 'not shown');
  info('a mask placeholder is shown in the steps', masked ? 'yes' : 'no');
  const iDel = idx(list, /delegation|QA5-evl5-sub/);
  await loc('stepItems', caseId).nth(Math.max(iDel, 0)).scrollIntoViewIfNeeded().catch(() => {});
  await shot('7-masking', loc('cardPaper'));
  await expect('the token reached the trajectory (the sub-agent echoes it), so masking is tested', /FAKE_TOKEN|MASKED|REDACTED/.test(list[iDel] || '') || leaks > 0 || masked, hide((list[iDel] || '').slice(0, 300)));
  await expect('no step of the stored trajectory shows the raw token', leaks === 0, `${leaks} raw occurrence(s); ${hide((list[iDel] || '').slice(0, 200))}`, { defect: 'P19' });
});
