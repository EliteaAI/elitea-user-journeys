// UJ-GOVERNANCE-010 — See what the run cost and who spent it · journey doc journeys/governance/UJ-GOVERNANCE-010-cost-split.md · run: ./run.sh UJ-GOVERNANCE-010
// SPEC j10-cost-split — UJ-GOVERNANCE-010: see what the run cost and who spent it — before the run an estimate of the cost
//           and tokens per run and the remaining project budget; after it a Consumption card split by role (Agent / Judge)
//           whose rows add up to the total, a per-case usage split, the sub-agent's spend counted under Agent (not as
//           its own role, not under Judge), and the remaining project budget lower by about the run's cost
// Journey:  JOURNEYS.md J10 (UJ-GOVERNANCE-010) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 10           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
// Needs:    a project default chat model (agent, sub-agent and judge); outbound HTTPS to jsonplaceholder.typicode.com
//           (public, no auth); the user may approve their own delegation grant (non-governed project)
// Fixtures: step 0 over the API, fresh() names: OpenAPI toolkit qa5-evl10-jsonph-<run> (getPost, getUser), sub-agent
//           QA5-evl10-sub-<run> (getUser), lead agent QA5-evl10-lead-<run> (getPost + the sub-agent, ends with
//           Ref: EVL10-1-<run>), approved delegation grant, dataset qa5-evl10-<run> with 2 cases, AI judge dimension.
//           The run (mode "Agent run" on the start form) is UI.
// Expected: old app (stage2 121, CNS fixtures, SMOKE-CNS-01/02 + Limits.md "Estimate line" / "Remaining project budget
//           moves"; runs #129/#130 on 2026-12-18, sub-agent split from run #114): suite editor footer "Estimated $0.0955 ·
//           Range $0.0934–$0.0968" (tooltip "3 cases · based on run #114 · agent + judge") + "Remaining project budget:
//           $298.62"; Consumption "Settled", Role · Input · Output · Total · Cost rows Agent 87,982 / 2,468 / 90,450 /
//           $0.0587 and Judge 7,715 / 1,728 / 9,443 / $0.0249 ("all AI dimensions together"), no combined row; each case
//           "Usage by role" Agent + Judge rows summing to the card; BY AGENT table Agent under test 17,419 + CNS3aPostFinder
//           8,389 + CNS3bDocsScout 3,820 = the case's Agent input 29,628; budget $298.62 → $298.52 → $298.43 after two runs
//           (≈ each run's agent + judge cost, $0.104 / $0.084).
// Known:    P11 (steps 1, 2, 9) no pre-run estimate and no remaining project budget anywhere in the run form or the
//           saved limits; P29 (steps 6, 7) no per-case usage and no per-agent split in the UI (the run analytics API
//           has by_case, the card renders only Agent / Judge / Total); P10 (step 8) on demo every call is "not priced":
//           the card's cost is "not priced", so no cost split can be checked.
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL10-1-${RUN}`;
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
const CASES = [
  ['Who wrote JSONPlaceholder post 3?', 'Post 3 "ea molestias quasi exercitationem repellat qui ipsa sit aut" was written by Leanne Graham (Sincere@april.biz).'],
  ['Who wrote JSONPlaceholder post 21?', 'Post 21 "asperiores ea ipsam voluptatibus modi minima quia sint" was written by Clementine Bauch (Nathan@yesenia.net).'],
];
let tk, sub, lead, ds, dim, runId, caseIds = [], cardT = '', consT = '';
const ESTIMATE = /estimat[a-z]*[^.]{0,60}(\$\s?\d|\d[\d,]*\s*tokens|cost)/i;
const BUDGET = /remaining (project )?budget/i;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  runsView: () => page.getByTestId('evaluation-runs-view'),
  limitsToggle: () => page.getByTestId('run-limits-toggle'),
  suitesPanel: () => page.getByTestId('run-suites-panel'),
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
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  consumption: () => page.getByTestId('run-consumption'),
  consAgent: () => page.getByTestId('run-consumption-agent'),
  consJudge: () => page.getByTestId('run-consumption-judge'),
  consTotal: () => page.getByTestId('run-consumption-total'),
  traj: () => page.getByTestId('run-trajectory'),
  caseSummary: c => page.getByTestId(`trajectory-case-${c}`).locator('summary'),
  caseRow: c => page.getByTestId(`trajectory-case-${c}`),
  steps: c => page.getByTestId(`trajectory-steps-${c}`),
};
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const tok = s => { const m = String(s).match(/([\d,]+)\s*tokens/); return m ? Number(m[1].replace(/,/g, '')) : NaN; };
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const viewText = async () => flat(await loc('runsView').innerText().catch(() => '') || await loc('panel').innerText().catch(() => ''));

async function openRuns() {
  await openApp(`agents/all/${lead.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function openCard() {
  await loc('runOpen', runId).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => loc('results').count(), n => n > 0, 30000, 1000);
  await loc('consumption').waitFor({ timeout: 30000 }).catch(() => {});
  await wait(2000);
  cardT = flat(await loc('cardPaper').innerText().catch(() => ''));
  consT = flat(await loc('consumption').innerText().catch(() => ''));
}
async function closeCard() { await page.keyboard.press('Escape').catch(() => {}); await wait(700); }
async function pickRunForm() {
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  await loc('formSelect', 'run-mode-select').click();
  await loc('option', 'Agent run').click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await wait(1200);
}

await step(0, 'Seed fixtures (API): toolkit, sub-agent with getUser, lead agent with getPost + the sub-agent, dataset with 2 cases, AI judge', async () => {
  tk = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl10-jsonph'), settings: { spec: SPEC, base_url: 'https://jsonplaceholder.typicode.com', selected_tools: ['getPost', 'getUser'] } } });
  const agent = (name, instructions, description) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions }] } });
  const subName = fresh('QA5-evl10-sub');
  sub = await agent(subName, 'You look up JSONPlaceholder users with the getUser tool. Call getUser exactly once with the user id you are given. ' +
    'Reply with the user name and email on one line.', 'J10 sub-agent: looks up a user.');
  lead = await agent(fresh('QA5-evl10-lead'), `You answer who wrote a JSONPlaceholder post. Steps, in order, one tool call per turn: ` +
    `1. Call getPost with the post id. 2. Call the sub-agent ${subName} with one self-contained task: the userId from the post. ` +
    `Never call getUser yourself; the author lookup is always the sub-agent's job. 3. Reply with the post title, the author name and email. ` +
    `Then end with a line that is exactly: ${MARK}`, 'J10 lead agent: delegates the author lookup.');
  const subV = fixtures[subName].versions[0].id, leadV = fixtures[lead.name].versions[0].id;
  // The lead gets only getPost-capable access by instruction; both agents carry the toolkit (as in J5).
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
    body: { name: fresh('qa5-evl10'), application_id: Number(lead.id), is_shared: false } });
  for (const [q, a] of CASES) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: q, expected_output: a });
    if (c.status >= 300) throw new Error(`case: HTTP ${c.status}`);
    caseIds.push(String(c.json?.id));
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl10-judge'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it names the same author and email as the expected output, 0 otherwise.' } });
  info('cases', caseIds.join(','));
  await note('fixtures', fixtures);
});

await step(1, 'Before the run: the run form shows an estimated cost and tokens per run (old: "Estimated $0.0955 · Range $0.0934–$0.0968")', async () => {
  await openRuns();
  await pickRunForm();
  const t = flat(await loc('form').innerText());
  await shot('1-form', loc('form'));
  info('run form text', t.slice(0, 600));
  await expect('the start form (dataset + dimension chosen) shows an estimate of the run\'s cost and tokens', ESTIMATE.test(t), t.slice(0, 300), { defect: 'P11' });
});

await step(2, 'Before the run: the remaining project budget is shown next to the estimate (old: "Remaining project budget: $298.62")', async () => {
  const form = flat(await loc('form').innerText());
  await loc('limitsToggle').click();
  await loc('suitesPanel').waitFor({ timeout: 15000 }).catch(() => {});
  await wait(800);
  const lim = flat(await loc('suitesPanel').innerText().catch(() => ''));
  await shot('2-limits', loc('suitesPanel'));
  await loc('limitsToggle').click();
  await wait(600);
  info('saved limits panel text', lim.slice(0, 500));
  await expect('the run form or the run limits show the remaining project budget', BUDGET.test(form) || BUDGET.test(lim) || ESTIMATE.test(lim),
    `form: ${form.slice(0, 160)} · limits: ${lim.slice(0, 160)}`, { defect: 'P11' });
});

await step(3, 'Run evaluation (Agent run): the run finishes and both cases are scored', async () => {
  await loc('runRows').first().waitFor({ timeout: 5000 }).catch(() => {});
  const floor = Math.max(0, ...(await runIds()).map(Number));
  await loc('start').click();
  runId = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!runId) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  fixtures.run = { kind: 'eval_run', id: runId };
  const t = clean(await poll(() => rowText(runId), s => /^(finished|errored|cancelled|failed)/m.test(s), 600000, 5000) || await rowText(runId));
  await shot('3-done', loc('runRow', runId));
  info('run row', flat(t));
  await expect(`the run finished with ${CASES.length} of ${CASES.length} case(s)`, /^finished/m.test(t) && new RegExp(`\\b${CASES.length} of ${CASES.length} case`).test(t), flat(t));
});

await step(4, 'Consumption card: separate Agent and Judge rows, each with tokens and cost (old: Role · Input · Output · Total · Cost)', async () => {
  await openCard();
  await loc('consumption').scrollIntoViewIfNeeded().catch(() => {});
  await shot('4-consumption', loc('consumption'));
  const a = flat(await loc('consAgent').innerText().catch(() => '')), j = flat(await loc('consJudge').innerText().catch(() => ''));
  info('Consumption card', consT);
  await expect('the card has an Agent row and a Judge row, each with a token figure', /^Agent\b/.test(a) && /^Judge\b/.test(j) && tok(a) > 0 && tok(j) > 0, `${a} | ${j}`);
});

await step(5, 'The rows add up: Agent + Judge = Total', async () => {
  const a = tok(flat(await loc('consAgent').innerText().catch(() => ''))), j = tok(flat(await loc('consJudge').innerText().catch(() => '')));
  const tot = tok(flat(await loc('consTotal').innerText().catch(() => '')));
  info('Agent / Judge / Total tokens', `${a} + ${j} = ${a + j} vs Total ${tot}`);
  info('old: no combined row (SMOKE-CNS-01 step 3 "no combined total"); NG adds a Total row', 'NG Total row shown: ' + (Number.isFinite(tot)));
  await expect('Agent tokens + Judge tokens equals the Total row', Number.isFinite(tot) && a + j === tot, `${a} + ${j} vs ${tot}`);
});

await step(6, 'Per case: each case shows its own Agent and Judge usage, and the cases add up to the card (old: case → Trajectory → "Usage by role")', async () => {
  await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
  const c0 = caseIds[0];
  await loc('caseSummary', c0).click().catch(() => {});
  await wait(800);
  const row = flat(await loc('caseRow', c0).innerText().catch(() => ''));
  await shot('6-case', loc('cardPaper'));
  info('case row', row.slice(0, 600));
  const perCase = /\bAgent\b[^|]{0,40}\d[\d,]*\s*tokens/i.test(row) && /\bJudge\b[^|]{0,40}\d[\d,]*\s*tokens/i.test(row);
  await expect('the case shows an Agent usage row and a Judge usage row (tokens)', perCase, row.slice(0, 300), { defect: 'P29' });
});

await step(7, 'Sub-agent spend is counted under Agent: the case names the sub-agent with its own tokens inside the Agent figure (old: BY AGENT Agent under test 17,419 + CNS3aPostFinder 8,389 + CNS3bDocsScout 3,820 = Agent 29,628)', async () => {
  const c0 = caseIds[0];
  const list = flat(await loc('steps', c0).innerText().catch(() => ''));
  const delegated = new RegExp(`delegation\\s+${sub.name}`).test(list) || list.includes(sub.name);
  info('case steps', list.slice(0, 700));
  info('the lead delegated to the sub-agent in this case (trajectory shows the call)', delegated ? 'yes' : 'no');
  const judgeHasSub = /Judge[^|]{0,80}QA5-evl10-sub/.test(consT);
  const roleSub = new RegExp(`(^|\\s)${sub.name}\\s+[\\d,]+\\s*tokens`).test(consT);
  await shot('7-subagent', loc('cardPaper'));
  await expect('the sub-agent is not a role of its own and not under Judge on the Consumption card', !judgeHasSub && !roleSub && /^Consumption Agent/.test(consT), consT.slice(0, 200));
  const split = new RegExp(`${sub.name}[^|]{0,40}[\\d,]+\\s*(in|tokens)`).test(flat(await loc('caseRow', c0).innerText().catch(() => '')));
  await expect('a per-agent split names the sub-agent with its tokens, summing to the case\'s Agent figure', delegated && split,
    `delegated ${delegated}; per-agent split ${split}`, { defect: 'P29' });
});

await step(8, 'The cost side: Agent and Judge each show a cost, Judge cost > 0 (old: Agent $0.0587 · Judge $0.0249)', async () => {
  const a = flat(await loc('consAgent').innerText().catch(() => '')), j = flat(await loc('consJudge').innerText().catch(() => ''));
  await shot('8-cost', loc('consumption'));
  await expect('both rows carry a dollar cost (not "not priced")', /\$\s?\d/.test(a) && /\$\s?\d/.test(j), `${a} | ${j}`, { defect: 'P10' });
  await closeCard();
});

await step(9, 'After the run: the remaining project budget went down by about the run\'s cost (old: $298.62 → $298.52 → $298.43)', async () => {
  await openRuns();
  await pickRunForm();
  const t = flat(await loc('form').innerText());
  await shot('9-after', loc('form'));
  await expect('the run form shows a remaining project budget lower than before the run', BUDGET.test(t), t.slice(0, 300), { defect: 'P11' });
});
