// UJ-GOVERNANCE-016 — Keep agents scored without remembering to · journey doc journeys/governance/UJ-GOVERNANCE-016-scheduled-reeval.md · run: ./run.sh UJ-GOVERNANCE-016
// SPEC j16-scheduled-reeval — UJ-GOVERNANCE-016: keep agents scored without remembering to — the platform re-scores an agent
//           on a schedule, the run says it was scheduled, and without the project's consent nothing runs
// Journey:  JOURNEYS.md J16 (UJ-GOVERNANCE-016) · feature eval-framework · written 2026-12-19 by aliaksandr-valadzko
// Repro:    ./run.sh 16           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 16
// Needs:    a project default chat model; the user may publish agents (low risk tier publishes directly); a platform
//           admin session (step 2 reads Admin → Schedules); the routine main.release_gate on (every 5 min by default)
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl16-sched-<run> (v1 ends with Ref: EVL16-1-<run>, tag qa5,
//           a description so the publish validation passes), dataset qa5-evl16-<run> (France, Japan), AI dimension
//           qa5-evl16-correct-<run> (weight 1, target >= 70). The gate, the cadence, publish and unpublish: UI.
// Expected: old app (dev 829, job 108, cron tick, no Run now): a brand-new agent (queued "new"), an agent with a new
//           default version ("changed") and stale agents are scored on the schedule, every run badge "Scheduled"
//           ("Started by the scheduled evaluation"), 4 fresh agents carried forward; job 109 in history mode with the
//           project consent off: Not Evaluated "History evaluation not enabled for this project", no run.
//           New app: the only schedule is the gate suite's "Re-evaluate every (days)" (blank = off), run by the routine
//           main.release_gate every 5 min, and only for an agent with a published release.
// Known:    P5 (steps 1, 7) no project consent / scheduled runs not labelled "scheduled" (stored as offline_batch);
//           P36 (step 4) a new or changed version is never scored on the schedule (only the published release)
// Cleanup:  steps 8–9 turn the gate (and the cadence) off and unpublish v1, so the scheduler stops.
// Evidence: evidence/j16-<VERDICT>.webm · evidence/j16-<step>.png · evidence/j16.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL16-1-${RUN}`;
const GOOD = `You answer questions about capital cities in English. Answer in one short sentence that names the capital. (${MARK})`;
const DESC = 'QA5 J16 agent: answers capital-city questions in one sentence for the scheduled re-evaluation journey.';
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
  cadence: () => page.getByTestId('release-gate-cadence'),
  settingsMain: () => page.locator('main').first(),
  routineRow: id => page.getByRole('row').filter({ hasText: id }).first(),
  routinesTable: () => page.getByRole('table', { name: 'Schedules' }),
};
let bot, ver = {}, ds, dims = {}, pubLabel, savedAt;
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


// The routine's "Last run" on Admin → Schedules (the wait condition: one scheduler pass), read from the page.
async function routineLastRun() {
  try { await page.goto(`${BASE}/admin/app/schedules`, { timeout: 60000 }); } catch (e) { throw new Error(`ENV_OUTAGE: admin schedules: ${String(e.message || e).slice(0, 150)}`); }
  await loc('routineRow', 'main.release_gate').waitFor({ timeout: 30000 });
  await wait(800);
  return flat(await loc('routineRow', 'main.release_gate').getByTestId('admin-schedules-time').first().innerText().catch(() => ''));
}
async function waitPasses(n, timeout) {   // wait for n scheduler passes after now
  let last = await routineLastRun(); let seen = 0; const t0 = Date.now();
  while (seen < n && Date.now() - t0 < timeout) {
    await wait(30000);
    const now = await routineLastRun();
    if (now && now !== last) { seen++; last = now; }
  }
  return { seen, last, waited: Math.round((Date.now() - t0) / 1000) };
}
async function runsNow() {
  await openRuns();
  await wait(2500);
  return runIds();
}
async function openGate() {
  await openAgent();
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).click();
  await loc('gate').waitFor({ timeout: 20000 });
  await wait(1500);
}

await step(0, 'Seed fixtures (API): agent v1, dataset with 2 cases, 1 AI dimension', async () => {
  const v = (name, instructions) => ({ name, agent_type: 'openai', instructions, tags: ['qa5'], variables: [], tools: [], conversation_starters: [], welcome_message: '' });
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl16-sched'), description: DESC, type: 'agent', versions: [v('v1', GOOD)] } });
  ver.v1 = fixtures[bot.name].versions[0]?.id;
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl16'), application_id: Number(bot.id), is_shared: false } });
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo']]) {
    await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
  }
  dims.correct = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: {
    name: fresh('qa5-evl16-correct'), description: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.',
    tier: 'project', application_id: null, allowed_engines: ['ai'], scale_type: 'continuous', scale_min: 0, scale_max: 100,
    polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', code: '', return_contract: '' } });
  fixtures.versions = ver;
  await note('fixtures', fixtures);
});

await step(1, 'Settings → General: the project can allow (or refuse) the scheduled evaluation', async () => {
  await openApp('settings/project-general', loc('settingsMain'));
  await wait(2500);
  const t = flat(await loc('settingsMain').innerText().catch(() => ''));
  info('Settings → General', t.slice(0, 600));
  await shot('1-settings', loc('settingsMain'));
  await expect('a project setting for the scheduled evaluation (old: "Evaluate agents from chat history", Default dataset "Used by the scheduled evaluation")',
    /scheduled evaluation|Evaluate agents from chat history/i.test(t), t.slice(0, 300), { defect: 'P5' });
});

await step(2, 'Admin → Schedules: the routine that starts the scheduled re-evaluation', async () => {
  const last = await routineLastRun();
  const row = flat(await loc('routineRow', 'main.release_gate').innerText().catch(() => ''));
  info('routine row', row);
  await shot('2-routine', loc('routineRow', 'main.release_gate'));
  await expect('the routine main.release_gate is listed: "starts the scheduled re-evaluation of released agents", schedule 5m, with a Last run',
    /scheduled re-evaluation of released agents/i.test(row) && /\b5m\b/.test(row) && !!last && !/Never/.test(last), `${row} | last ${last}`);
});

await step(3, 'Datasets → the dataset → Release gate on, correct "Score at least" 70, Re-evaluate every (days) 1 → Save', async () => {
  await openGate();
  if (!(await loc('gateToggle').isChecked())) await loc('gateToggle').click();
  await loc('gateAdd').click(); await wait(500);
  await loc('critDim', 0).click(); await loc('option', dims.correct.name).click(); await wait(300);
  await loc('critValue', 0).fill('70');
  const help = flat(await loc('gate').innerText());
  await loc('cadence').fill('1');
  await expect('the cadence field reads "Re-evaluate every (days)" with "Blank turns the scheduled re-evaluation off."',
    /Re-evaluate every \(days\)/.test(help) && /Blank turns the scheduled re-evaluation off/.test(help), help.slice(0, 300));
  await loc('gateSave').click();
  await wait(3000);
  savedAt = Date.now();
  const err = flat(await loc('gate').getByRole('alert').innerText().catch(() => ''));
  await loc('viewRuns').click(); await wait(800); await loc('viewDatasets').click(); await loc('dsRow', ds.id).click();
  await loc('gate').waitFor({ timeout: 20000 }); await wait(1500);
  const cad = await loc('cadence').inputValue().catch(() => '');
  await shot('3-cadence', loc('gate'));
  await expect('saved and read back: gate on, cadence 1 day', !err && await loc('gateToggle').isChecked() && cad === '1', `${err} | cadence ${cad}`);
});

await step(4, 'The new (unpublished) agent is scored on the schedule (old: queued "new", trigger scheduled)', async () => {
  const before = await runsNow();
  const w = await waitPasses(1, 8 * 60000);
  const after = await runsNow();
  const added = after.filter(i => !before.includes(i));
  info('scheduler passes waited (Admin → Schedules Last run)', w);
  await shot('4-no-run', loc('panel'));
  await expect('a scheduler pass happened (Last run moved)', w.seen >= 1, w);
  await expect('the scheduler started a run of the new version (old: new / changed versions are queued)', added.length > 0, { before: before.length, after: after.length, added }, { defect: 'P36' });
});

await step(5, 'Publish v1 (low risk tier): ⋮ → Publish → wizard → Validation → Publish: "published to the Catalog"', async () => {
  await openAgent('v1');
  await openMenu();
  await loc('publishItem').click();
  await loc('wiz').waitFor({ timeout: 15000 });
  pubLabel = `qa5-evl16-v1-${RUN}`;
  await loc('wiz').getByTestId('publish-version-name').fill(pubLabel);
  await loc('wiz').getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  const agree = loc('wiz').getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
  await loc('wizNext').click();
  await poll(async () => (await loc('wiz').getByTestId('publish-validation-report').count()) + (await loc('wiz').getByTestId('publish-blocked-reason').count()) + (await loc('wiz').getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await wait(1000);
  await loc('wizNext').click();
  await poll(async () => !(await loc('wiz').isVisible().catch(() => false)) || (await loc('wiz').getByTestId('publish-error').count()) > 0, Boolean, 120000, 1500);
  const err = flat(await loc('wiz').getByTestId('publish-error').innerText().catch(() => ''));
  const n = flat(await loc('notice').innerText().catch(() => ''));
  fixtures.published = { kind: 'catalog_version', name: pubLabel };
  await shot('5-published', page.getByTestId('page-toolbar').or(page.locator('main')).first());
  await expect('v1 is published (notice "This version is published…")', /published/i.test(n) && !err, n || err);
});

let schedRun;
await step(6, 'Wait for the scheduler: it starts a run of the published release by itself (no Run evaluation click)', async () => {
  const before = await runsNow();
  const t0 = Date.now(); let after = before;
  while (Date.now() - t0 < 13 * 60000) {
    await wait(45000);
    after = await runsNow();
    if (after.some(i => !before.includes(i))) break;
  }
  schedRun = after.filter(i => !before.includes(i)).sort((a, b) => b - a)[0];
  const waited = Math.round((Date.now() - t0) / 1000);
  if (schedRun) {
    await poll(async () => { await runsNow(); return clean(await rowText(schedRun)); }, s => /^(finished|errored|cancelled)/m.test(s), 6 * 60000, 20000);
    fixtures.scheduledRun = { kind: 'eval_run', id: schedRun };
  }
  const t = clean(await rowText(schedRun));
  info('scheduled run row', { waited, schedRun, row: t });
  await shot('6-scheduled-run', schedRun ? loc('runRow', schedRun) : loc('panel'));
  await expect('a run nobody started appears in Runs within ~15 min of publishing, and finishes with 2 of 2 cases',
    !!schedRun && /2 of 2 case/.test(t), { waited, schedRun, row: t });
});

await step(7, 'The scheduled run says it was scheduled (old badge "Scheduled": "Started by the scheduled evaluation")', async () => {
  let row = '', card = '';
  if (schedRun) {
    row = flat(await rowText(schedRun));
    await loc('runOpen', schedRun).click();
    await loc('card').waitFor({ timeout: 20000 }).catch(() => {});
    await wait(2000);
    card = flat(await loc('card').innerText().catch(() => ''));
    await shot('7-trigger', loc('card').locator('.MuiDialog-paper').first());
    await page.keyboard.press('Escape').catch(() => {});
  }
  info('row + scorecard', `${row} || ${card.slice(0, 400)}`);
  await expect('the run row or its scorecard names the trigger "Scheduled"', /scheduled/i.test(row + ' ' + card), `${row} || ${card.slice(0, 200)}`, { defect: 'P5' });
});

await step(8, 'Cleanup: release gate off (the cadence goes with it) → Save', async () => {
  await openGate();
  if (await loc('gateToggle').isChecked()) await loc('gateToggle').click();
  await wait(500);
  await loc('gateSave').click();
  await wait(3000);
  await loc('viewRuns').click(); await wait(800); await loc('viewDatasets').click(); await loc('dsRow', ds.id).click();
  await loc('gate').waitFor({ timeout: 20000 }); await wait(1500);
  const on = await loc('gateToggle').isChecked();
  const cadShown = await loc('cadence').count();
  await shot('8-gate-off', loc('gate'));
  await expect('the gate reads back off and the cadence field is gone', !on && cadShown === 0, { on, cadShown });
});

await step(9, 'Cleanup: unpublish v1 from the Catalog', async () => {
  await openAgent(pubLabel);
  await openMenu();
  await loc('unpublishItem').click();
  await loc('unpublishConfirm').click({ timeout: 10000 }).catch(() => {});
  await poll(async () => flat(await loc('notice').innerText().catch(() => '')) + flat(await loc('lcError').innerText().catch(() => '')), Boolean, 30000, 1000);
  const n = flat(await loc('notice').innerText().catch(() => '')), e = flat(await loc('lcError').innerText().catch(() => ''));
  await shot('9-unpublished', page.locator('main').first());
  await expect('v1 is unpublished (notice "This version is no longer published.", no error)', /no longer published/i.test(n) && !e, n || e);
  fixtures.published.unpublished = true;
});
