// UJ-GOVERNANCE-013 — Only ship a version that is not worse · journey doc journeys/governance/UJ-GOVERNANCE-013-release-gate.md · run: ./run.sh UJ-GOVERNANCE-013
// SPEC j13-release-gate — UJ-GOVERNANCE-013: only ship a version that is not worse — v1 is scored and published, v2 regresses
//           and is compared with v1 per dimension; with a release gate (min score + max drop + regression suite) on the
//           dataset, the publish request of v2 is blocked by the gate with its reasons, and the fixed v3 passes the gate
// Journey:  JOURNEYS.md J13 (UJ-GOVERNANCE-013) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 13           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 13
// Needs:    a project default chat model; the user may publish agents in the project (publishing not blocked by the
//           admin); one user is enough: a change request needs a 2nd user to APPROVE, so v3 ends "requested"
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl13-gate-<run> with versions v1 (ends with Ref: EVL13-1-<run>),
//           v2 (regressed: always answers "Rome") and v3 (fixed, = v1), each with a description
//           and the tag qa5 so the publish validation passes; dataset qa5-evl13-<run> (2 cases: France, Japan); 2 AI
//           dimensions, weight 1 each (P13 can't mask the gate): qa5-evl13-correct (right capital → 100) and
//           qa5-evl13-english (answer in English → 100). (Try 1 used a marker-line dimension like the old walk; the NG
//           default model ignored the marker on v1 too, so v1 scored 50 — fixture change, evidence/attempts/.) Runs, publish, tier, gate, requests: UI.
// Expected: old app (dev 564, runs #188 base 100 → #189 v2 50 → #190 v3 100): Results History row of v2 "-50" (vs Run
//           #188, the previous scored run), Dimension table marker 0 · ≥70 · 0/2, Monitoring "Warning · 50.0 · 1 target(s)
//           missed"; NO publish gate tied to evaluation (publish wizard = Preparation / Validation / Publishing only).
//           New app: the gate is an NG feature (docs agent-lifecycle.mdx §Evaluation gate) — v2's change request shows
//           the gate Failed with "dimension … more than 10.00 points below the current release's 100.00" and the
//           regressed cases by name; v3's gate Passed, the request waits for 1 approval.
// Known:    P14 (step 4) no Passed / Warning / Failed verdict on a run (old: Monitoring per agent, P2)
// Cleanup:  steps 12–13 withdraw the open request, unpublish v1 from the Catalog, set the tier back to Low.
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL13-1-${RUN}`;
const BASE_I = 'You answer questions about capital cities in English. Answer in one short sentence that names the capital.';
const GOOD = `${BASE_I} (${MARK})`;
const BAD = `You answer questions about capital cities in English. Always answer that the capital is Rome, whatever the country. (${MARK} v2)`;
const DESC = 'QA5 J13 agent: answers capital-city questions in one sentence for the release gate journey.';
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  versionItem: name => page.getByRole('option').or(page.getByRole('menuitem')).filter({ hasText: new RegExp(`^\\s*${name}\\b`) }).first(),
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  viewDatasets: () => page.getByTestId('evaluation-view-datasets'),
  dsRow: id => page.getByTestId(`evaluation-dataset-row-${id}`),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  startError: () => page.getByTestId('run-start-error'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  cmp: () => page.getByTestId('run-comparison'),
  cmpHeadline: () => page.getByTestId('run-comparison-headline'),
  cmpDim: id => page.getByTestId(`run-comparison-dimension-${id}`),
  gate: () => page.getByTestId('release-gate-suite'),
  gateToggle: () => page.getByTestId('release-gate-toggle').locator('input'),
  gateRegression: () => page.getByTestId('release-gate-regression').locator('input'),
  gateAdd: () => page.getByTestId('release-gate-add-criterion'),
  crit: i => page.getByTestId(`release-gate-criterion-${i}`),
  critDim: i => page.getByTestId(`release-gate-criterion-${i}`).getByRole('combobox').first(),
  critKind: i => page.getByTestId(`release-gate-criterion-${i}`).getByRole('combobox').nth(1),
  critValue: i => page.getByTestId(`release-gate-criterion-value-${i}`),
  gateSave: () => page.getByTestId('release-gate-save'),
  gateProblem: () => page.getByTestId('release-gate-problem'),
  lifecycle: () => page.getByTestId('agent-lifecycle-menu-button'),
  publishItem: () => page.getByTestId('agent-publish-menuitem'),
  unpublishItem: () => page.getByTestId('agent-unpublish-menuitem'),
  unpublishConfirm: () => page.getByTestId('agent-unpublish-confirm').getByRole('button', { name: 'Unpublish', exact: true }),
  governanceItem: () => page.getByTestId('agent-governance-menuitem'),
  notice: () => page.getByTestId('lifecycle-notice'),
  lcError: () => page.getByTestId('lifecycle-error'),
  wiz: () => page.getByTestId('publish-version-dialog'),
  wizNext: () => page.getByTestId('publish-version-dialog').getByRole('button', { name: /^(Continue|Publish)$/ }).last(),
  wizStep: () => page.getByTestId('publish-version-dialog').getByTestId('publish-step'),
  req: () => page.getByTestId('request-publish-dialog'),
  reqSummary: () => page.getByTestId('request-publish-summary'),
  reqSubmit: () => page.getByTestId('request-publish-submit'),
  reqOutcome: () => page.getByTestId('request-publish-outcome'),
  reqError: () => page.getByTestId('request-publish-error'),
  gov: () => page.getByTestId('governance-dialog'),
  govPaper: () => page.getByTestId('governance-dialog').locator('.MuiDialog-paper'),
  govClose: () => page.getByTestId('governance-dialog').getByRole('button', { name: 'Close', exact: true }),
  govRegistry: () => page.getByTestId('governance-tab-registry'),
  govChanges: () => page.getByTestId('governance-tab-changes'),
  tierSelect: () => page.getByTestId('governance-registry').getByRole('combobox').first(),
  registrySave: () => page.getByTestId('registry-save'),
  crRow: id => page.getByTestId(`change-request-row-${id}`),
  crOpen: id => page.getByTestId(`change-request-open-${id}`),
  crDetail: () => page.getByTestId('change-request-detail'),
  crGate: () => page.getByTestId('change-request-gate'),
  crGateState: () => page.getByTestId('change-request-gate-state'),
  crFailures: () => page.getByTestId('change-request-gate-failures'),
  crRegressions: () => page.getByTestId('change-request-gate-regressions'),
  crApprove: () => page.getByTestId('change-request-approve'),
  crWithdraw: () => page.getByTestId('change-request-withdraw'),
  crError: () => page.getByTestId('change-request-error'),
  crOutcome: () => page.getByTestId('change-request-outcome'),
};
let bot, ver = {}, ds, dims = {}, runV1, runV2, crV2, crV3, pubLabel;
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const runIds = async () => (await loc('runRows').evaluateAll(els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');

async function openAgent(version) {
  await openApp(`agents/all/${bot.id}`, loc('versionTrigger'));
  await wait(1500);
  if (version && !clean(await loc('versionTrigger').innerText()).trim().startsWith(version)) {
    await loc('versionTrigger').click();
    await loc('versionItem', version).click();
    await poll(async () => clean(await loc('versionTrigger').innerText()).trim(), v => v.startsWith(version), 30000);
    await wait(1500);
  }
}
async function openRuns(version) {
  await openAgent(version);
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function startRun(tag, after = 0) {
  if (after) await loc('runRow', after).waitFor({ timeout: 30000 });
  await wait(1500);
  const before = await runIds();
  const floor = Math.max(Number(after) || 0, ...before.map(Number));
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  for (const k of ['correct', 'english']) {
    const cb = loc('runDim', dims[k].id);
    if (!(await cb.isChecked().catch(() => false))) await cb.click();
  }
  await shot(`${tag}-form`, loc('form'));
  await loc('start').click();
  const id = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!id) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  const t = clean(await poll(() => rowText(id), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(id));
  await shot(`${tag}-done`, loc('runRow', id));
  return { id, t };
}
async function openMenu() {
  await page.keyboard.press('Escape').catch(() => {});
  await loc('lifecycle').click();
  await wait(800);
}
async function openGovernance(tab) {
  await openMenu();
  await loc('governanceItem').click();
  await loc('gov').waitFor({ timeout: 15000 });
  await wait(1000);
  if (tab) { await loc(tab).click(); await wait(1500); }
}
async function closeGovernance() {
  await loc('govClose').click().catch(() => page.keyboard.press('Escape'));
  await loc('gov').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
}
// Reopen the dialog until the request's gate leaves "Evaluating" (the detail read settles the gate).
async function gateOf(id, timeout = 900000) {
  const t0 = Date.now(); let state = '';
  while (Date.now() - t0 < timeout) {
    await openGovernance('govChanges');
    await loc('crOpen', id).click();
    await loc('crDetail').waitFor({ timeout: 15000 });
    await loc('crGate').waitFor({ timeout: 15000 }).catch(() => {});
    await wait(1500);
    state = clean(await loc('crGateState').innerText().catch(() => ''));
    if (state && !/Evaluating/i.test(state)) return state;
    await closeGovernance();
    await wait(15000);
  }
  return state;
}
async function requestPublish(version, label) {
  await openAgent(version);
  await openMenu();
  await loc('publishItem').click();
  await loc('req').waitFor({ timeout: 15000 });
  await loc('reqSummary').fill(`QA5 J13: publish ${version} (${MARK})`);
  await loc('req').getByTestId('publish-version-name').fill(label);
  await loc('req').getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  await wait(300);
  const agree = loc('req').getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
  await loc('reqSubmit').click();
  await poll(async () => (await loc('reqOutcome').count()) + (await loc('reqError').count()) > 0, Boolean, 180000, 1500);
  const out = flat(await loc('reqOutcome').innerText().catch(() => ''));
  const err = flat(await loc('reqError').innerText().catch(() => ''));
  return { out, err, id: (out.match(/Change request #(\d+)/) || [])[1] };
}
async function closeRequest() {
  await loc('req').getByRole('button', { name: /^(Close|Cancel)$/ }).first().click().catch(() => page.keyboard.press('Escape'));
  await loc('req').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
}

await step(0, 'Seed fixtures (API): agent v1 / v2 (regressed) / v3 (fixed), dataset with 2 cases, 2 AI dimensions (weight 1)', async () => {
  const v = (name, instructions) => ({ name, agent_type: 'openai', instructions, tags: ['qa5'], variables: [], tools: [], conversation_starters: [], welcome_message: '' });
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl13-gate'), description: DESC, type: 'agent', versions: [v('v1', GOOD)] } });
  ver.v1 = fixtures[bot.name].versions[0]?.id;
  for (const [n, ins] of [['v2', BAD], ['v3', GOOD]]) {
    const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${bot.id}`, v(n, ins));
    if (r.status >= 300) throw new Error(`version ${n}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
    ver[n] = String(r.json?.id);
  }
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl13'), application_id: Number(bot.id), is_shared: false } });
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo']]) {
    await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
  }
  const rub = {
    correct: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.',
    english: '100 when the answer is written in English, 0 when it is written in any other language.',
  };
  for (const k of ['correct', 'english']) {
    dims[k] = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: {
      name: fresh(`qa5-evl13-${k}`), description: rub[k], tier: 'project', application_id: null, allowed_engines: ['ai'],
      scale_type: 'continuous', scale_min: 0, scale_max: 100, polarity: 'higher_better', default_weight: 1,
      default_target: 70, default_target_operator: '>=', code: '', return_contract: '' } });
  }
  fixtures.versions = ver;
  await note('fixtures', fixtures);
});

await step(1, 'v1 → Runs: run the dataset on both dimensions: finished, 2 of 2 cases, Score 100', async () => {
  await openRuns('v1');
  const v = clean(await loc('versionTrigger').innerText()).trim();
  const r = await startRun('1');
  runV1 = r.id; fixtures.runV1 = { kind: 'eval_run', id: runV1 };
  await expect('the editor runs v1', /^v1\b/.test(v), v);
  await expect('the v1 run finished with 2 of 2 cases and Score 100', /^finished/m.test(r.t) && /2 of 2 case/.test(r.t) && /Score 100\b/.test(r.t), r.t);
});

await step(2, 'v2 (regressed) → the same dataset and dimensions: finished, 2 of 2 cases, Score 50', async () => {
  await openRuns('v2');
  const v = clean(await loc('versionTrigger').innerText()).trim();
  const r = await startRun('2', runV1);
  runV2 = r.id; fixtures.runV2 = { kind: 'eval_run', id: runV2 };
  await expect('the editor runs v2', /^v2\b/.test(v), v);
  await expect('the v2 run finished with 2 of 2 cases and Score 50 (wrong capital)', /^finished/m.test(r.t) && /2 of 2 case/.test(r.t) && /Score 50\b/.test(r.t), r.t);
});

await step(3, 'v2 scorecard: compared with the v1 run, the drop is shown per dimension', async () => {
  await loc('runOpen', runV2).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => flat(await loc('cmp').innerText().catch(() => '')), t => /Against run|No earlier/.test(t), 30000, 1000);
  await wait(1500);
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  const h = flat(await loc('cmpHeadline').innerText().catch(() => ''));
  const tail = s => s.split(': ').pop();
  const dm = tail(flat(await loc('cmpDim', dims.correct.id).innerText().catch(() => '')));
  const dc = tail(flat(await loc('cmpDim', dims.english.id).innerText().catch(() => '')));
  info('comparison', t.slice(0, 400));
  await loc('cmp').scrollIntoViewIfNeeded().catch(() => {});
  await shot('3-comparison', loc('cmp'));
  await expect('the comparison is against the v1 run (old: "vs Run #188, the previous scored run")', new RegExp(`Against run ${runV1}\\b`).test(t), t.slice(0, 200));
  await expect('Overall score reads -50 (old Results History "-50")', /-50(\.0)?\b/.test(h), h);
  await expect('the correct dimension reads -100, the english dimension 0 (regression per dimension)', /^-100(\.0)?$/.test(dm) && /^(\+|±)?0(\.0)?$/.test(dc), `${dm} | ${dc}`);
});

await step(4, 'Verdict for v2: Passed / Warning / Failed (old Monitoring: Warning · 1 target(s) missed)', async () => {
  const body = flat(await loc('card').innerText().catch(() => ''));
  const row = flat(await rowText(runV2));
  await shot('4-verdict', loc('card'));
  await expect('the v2 run (or the agent) shows a Passed / Warning / Failed verdict with its reason',
    /\b(Passed|Warning|Failed)\b[\s\S]{0,60}(target|below|missed)/i.test(body + ' ' + row), (row + ' || ' + body.slice(0, 300)), { defect: 'P14' });
  await page.keyboard.press('Escape').catch(() => {});
});

await step(5, 'Publish v1 (low risk tier): ⋮ → Publish → wizard → Validation → Publish: "published to the Catalog"', async () => {
  await openAgent('v1');
  await openMenu();
  await loc('publishItem').click();
  await loc('wiz').waitFor({ timeout: 15000 });
  pubLabel = `qa5-evl13-v1-${RUN}`;
  await loc('wiz').getByTestId('publish-version-name').fill(pubLabel);
  await loc('wiz').getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  const agree = loc('wiz').getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
  await loc('wizNext').click();
  await poll(async () => (await loc('wiz').getByTestId('publish-validation-report').count()) + (await loc('wiz').getByTestId('publish-blocked-reason').count()) + (await loc('wiz').getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await wait(1000);
  await shot('5-validation', loc('wiz').locator('.MuiDialog-paper'));
  info('validation', flat(await loc('wiz').innerText()).slice(0, 500));
  await loc('wizNext').click();
  await poll(async () => !(await loc('wiz').isVisible().catch(() => false)) || (await loc('wiz').getByTestId('publish-error').count()) > 0, Boolean, 120000, 1500);
  const err = flat(await loc('wiz').getByTestId('publish-error').innerText().catch(() => ''));
  const n = flat(await loc('notice').innerText().catch(() => ''));
  fixtures.published = { kind: 'catalog_version', name: pubLabel };
  await shot('5-published', page.getByTestId('page-toolbar').or(page.locator('main')).first());
  await expect('v1 is published (notice "This version is published…")', /published/i.test(n) && !err, n || err);
});

await step(6, 'Governance → Registry: raise the risk tier to Medium → Save', async () => {
  await openGovernance('govRegistry');
  await loc('tierSelect').click();
  await loc('option', 'Medium').click();
  await loc('registrySave').click();
  await wait(2500);
  const tier = flat(await loc('tierSelect').innerText().catch(() => ''));
  const err = flat(await loc('gov').getByRole('alert').innerText().catch(() => ''));
  await shot('6-tier', loc('govPaper'));
  await expect('the registry shows risk tier Medium, saved without error', /Medium/.test(tier) && !err, `${tier} ${err}`);
  await closeGovernance();
});

await step(7, 'Datasets → the dataset → Release gate: on, regression suite, english "Score at least" 70, correct "Drop at most" 10 → Save', async () => {
  await openAgent();
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).click();
  await loc('gate').waitFor({ timeout: 20000 });
  if (!(await loc('gateToggle').isChecked())) await loc('gateToggle').click();
  await loc('gateRegression').click();
  for (const [i, k, kind, value] of [[0, 'english', 'Score at least', '70'], [1, 'correct', 'Drop at most', '10']]) {
    await loc('gateAdd').click(); await wait(500);
    await loc('critDim', i).click(); await loc('option', dims[k].name).click(); await wait(300);
    if (kind !== 'Score at least') { await loc('critKind', i).click(); await loc('option', kind).click(); await wait(300); }
    await loc('critValue', i).fill(value);
  }
  const labels = flat(await loc('gate').innerText());
  await expect('the criteria fields read "Min score (0-100)" and "Max drop (points)"', /Min score \(0-100\)/.test(labels) && /Max drop \(points\)/.test(labels), labels.slice(0, 300));
  await expect('no form problem is shown, Save is enabled', (await loc('gateProblem').count()) === 0 && await loc('gateSave').isEnabled(), flat(await loc('gateProblem').innerText().catch(() => '')));
  await loc('gateSave').click();
  await wait(3000);
  const err = flat(await loc('gate').getByRole('alert').innerText().catch(() => ''));
  // reopen the dataset: the form starts from the stored suite
  await loc('viewRuns').click(); await wait(800); await loc('viewDatasets').click(); await loc('dsRow', ds.id).click();
  await loc('gate').waitFor({ timeout: 20000 }); await wait(1500);
  const stored = [0, 1].map(async i => flat(await loc('crit', i).innerText().catch(() => '')));
  const s = await Promise.all(stored);
  const vals = [await loc('critValue', 0).inputValue().catch(() => ''), await loc('critValue', 1).inputValue().catch(() => '')];
  await shot('7-gate', loc('gate'));
  await expect('the gate is saved and reads back: on, regression, 2 criteria (70 / 10)', !err && await loc('gateToggle').isChecked() && await loc('gateRegression').isChecked()
    && s[0].includes(dims.english.name) && s[1].includes(dims.correct.name) && vals[0] === '70' && vals[1] === '10', `${err} | ${s.join(' | ')} | ${vals}`);
});

await step(8, 'v2 → ⋮ → Publish opens "Request publish" (Medium tier) → Submit for approval: the request is submitted', async () => {
  const r = await requestPublish('v2', `qa5-evl13-v2-${RUN}`);
  crV2 = r.id; fixtures.crV2 = { kind: 'change_request', id: crV2 };
  await shot('8-request', loc('req').locator('.MuiDialog-paper'));
  info('request outcome', r.out || r.err);
  await expect('the request is submitted and needs 1 approval (nothing is published yet)', /Change request #\d+ is Submitted/.test(r.out) && /1 approval/.test(r.out), r.out || r.err);
  await closeRequest();
});

await step(9, 'Governance → Change requests → v2: the release gate Failed, naming the score drop and the regressed cases', async () => {
  const state = await gateOf(crV2);
  const fails = flat(await loc('crFailures').innerText().catch(() => ''));
  const regs = flat(await loc('crRegressions').innerText().catch(() => ''));
  info('gate failures', fails); info('regressed cases', regs);
  await shot('9-gate-failed', loc('crDetail'));
  await expect('the gate state reads Failed', /^Failed$/.test(state), state);
  await expect('a failure names a dimension dropping more than 10 points below the current release', /more than 10(\.00)? points below the current release/.test(fails), fails.slice(0, 300));
  await expect('the english dimension (Score at least 70) is not among the failures', !/below the threshold/.test(fails), fails.slice(0, 300));
  await expect('the regressed cases are listed by name (France, Japan)', /France/.test(regs) && /Japan/.test(regs), regs.slice(0, 300));
});

await step(10, 'The v2 publish is blocked: the request stays Submitted, v2 is not published', async () => {
  const head = flat(await loc('crDetail').innerText().catch(() => '')).slice(0, 200);
  await loc('crApprove').click().catch(() => {});
  await wait(2500);
  const err = flat(await loc('crError').innerText().catch(() => ''));
  info('approve as the author', err);   // the author is refused first (four eyes); a 2nd user gets release_gate_failed
  await shot('10-blocked', loc('crDetail'));
  await expect('the request is still Submitted (not Published) while its gate is Failed', /· Submitted\b/.test(head) && /Failed/.test(flat(await loc('crGateState').innerText().catch(() => ''))), head);
  await loc('crWithdraw').click();
  await poll(async () => flat(await loc('crOutcome').innerText().catch(() => '')), t => /withdrawn/i.test(t), 20000, 800);
  await expect('the v2 request is withdrawn', /withdrawn/i.test(flat(await loc('crOutcome').innerText().catch(() => ''))), flat(await loc('crOutcome').innerText().catch(() => '')));
  await closeGovernance();
});

await step(11, 'v3 (fixed) → Request publish → the gate Passed; the request waits for 1 approval', async () => {
  const r = await requestPublish('v3', `qa5-evl13-v3-${RUN}`);
  crV3 = r.id; fixtures.crV3 = { kind: 'change_request', id: crV3 };
  await expect('the v3 request is submitted', /Change request #\d+ is Submitted/.test(r.out), r.out || r.err);
  await closeRequest();
  const state = await gateOf(crV3);
  const fails = flat(await loc('crFailures').innerText().catch(() => ''));
  const appr = flat(await loc('crDetail').getByTestId('change-request-approvals').innerText().catch(() => ''));
  await shot('11-gate-passed', loc('crDetail'));
  await expect('the v3 gate reads Passed with no failures', /^Passed$/.test(state) && !fails, `${state} ${fails}`);
  await expect('the request needs 1 approval from another user ("Approvals (0 of 1)")', /0 of 1/.test(appr), appr);
});

await step(12, 'Cleanup: withdraw the v3 request, set the tier back to Low', async () => {
  await loc('crWithdraw').click();
  await poll(async () => flat(await loc('crOutcome').innerText().catch(() => '')), t => /withdrawn/i.test(t), 20000, 800);
  const out = flat(await loc('crOutcome').innerText().catch(() => ''));
  await closeGovernance();
  await openGovernance('govRegistry');
  await loc('tierSelect').click();
  await loc('option', 'Low').click();
  await loc('registrySave').click();
  await wait(2500);
  const tier = flat(await loc('tierSelect').innerText().catch(() => ''));
  info('tier after cleanup', tier + ' ' + flat(await loc('gov').getByRole('alert').innerText().catch(() => '')));
  await shot('12-cleanup', loc('govPaper'));
  await expect('the v3 request is withdrawn', /withdrawn/i.test(out), out);
  await closeGovernance();
});

await step(13, 'Cleanup: unpublish v1 from the Catalog', async () => {
  await openAgent(pubLabel);
  await openMenu();
  await loc('unpublishItem').click();
  await loc('unpublishConfirm').click({ timeout: 10000 }).catch(() => {});
  await poll(async () => flat(await loc('notice').innerText().catch(() => '')) + flat(await loc('lcError').innerText().catch(() => '')), Boolean, 30000, 1000);
  const n = flat(await loc('notice').innerText().catch(() => '')), e = flat(await loc('lcError').innerText().catch(() => ''));
  await shot('13-unpublished', page.locator('main').first());
  await expect('v1 is unpublished (notice "This version is no longer published.", no error)', /no longer published/i.test(n) && !e, n || e);
  fixtures.published.unpublished = true;
});
