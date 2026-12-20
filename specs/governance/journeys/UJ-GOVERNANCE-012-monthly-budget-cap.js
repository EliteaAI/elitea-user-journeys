// UJ-GOVERNANCE-012 — Never exceed the monthly budget · journey doc journeys/governance/UJ-GOVERNANCE-012-monthly-budget-cap.md · run: ./run.sh UJ-GOVERNANCE-012
// SPEC j12-monthly-budget-cap — UJ-GOVERNANCE-012: never exceed the monthly budget — an admin sets a monthly limit on the
//           project below what it already spent this month; Admin → Budgets shows the spend at ≥ 100 %, the project
//           user is warned before the run, a new evaluation run is refused (or stopped) with a clear "budget" reason,
//           no case is scored; the limit is then cleared back to the before state (Unlimited, no row) and a control
//           run on the same fixtures is scored.
// Journey:  JOURNEYS.md J12 (UJ-GOVERNANCE-012) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 12           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 12
// Needs:    a platform admin session (Admin → Budgets is admin-only); the project must ALREADY have a non-zero spend
//           this month (demo prices nothing for most models, P10: an unpriced call adds $0, so the cap is reached by
//           setting the limit BELOW the month's spend, never by spending). The spec only ever writes the budget of the
//           project under test (RUN_PID) and restores it in step 9 (and in the catch-all restore at the end).
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl12-plain-<run> (one plain answer, Ref: EVL12-1-<run>),
//           dataset qa5-evl12-<run> with 2 cases, AI judge dimension. Setting and clearing the limit, the run and the
//           control run are UI.
// Expected: old app (dev 564, 2026-12-18): Admin → Budgets → Personal Projects → 564 → Edit budget: limit 22 below
//           the $22.25 spent → "This limit is below the $22.25 already spent, so shared-model calls will be blocked
//           immediately."; row $22.00 · $22.25 · 101.15 % · Explicit; suite footer "Remaining project budget: $0.00"
//           + "The estimate is over the remaining monthly budget." but Evaluate stays enabled; Evaluate → toast
//           "Internal Server Error", run stuck "Evaluating… 0/3 cases" (status created) — old BROKEN at the refusal;
//           its code (module.py:1271-1284 BudgetDoorClosedError, not caught by launch_run) and docs ("Agents and
//           pipelines do not start when the budget is exhausted") say: refused. After restoring 1000 the same run
//           finished 3/3 (control, run #187).
// Known:    P31 (step 2) no "below the month's spend" warning in the budget dialog; P11 (step 4) no remaining budget /
//           over-budget warning next to Run; P32 (step 5) the run is not refused or stopped: no budget check at start
//           (services/elitea-main/internal/api/v2/evaluation/start.go), every case is sent and refused by the gateway
//           (402) and stored as a case error with the body dropped ("predict: gateway responded with status 402",
//           api/v2/predict/gateway.go:143-145), and the run ends "finished · No score" with no reason
//           (orchestrator.go:338-343). P10 (note): demo prices little, so the cap is reached by a limit below the
//           month's priced spend, not by spending.
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL12-1-${RUN}`;
const CASES = [
  ['In one sentence, what is a monthly budget?', 'A monthly budget is a spending limit that resets at the start of each calendar month.'],
  ['In one sentence, what is a token in a language model?', 'A token is a small unit of text that a language model reads and writes.'],
];
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  bSearch: () => page.getByTestId('admin-budgets-search'),
  bRow: () => page.getByRole('row').filter({ has: page.getByTestId(`admin-budgets-edit-${PID}`) }),
  bEdit: () => page.getByTestId(`admin-budgets-edit-${PID}`),
  bClear: () => page.getByTestId(`admin-budgets-clear-${PID}`),
  bDialog: () => page.getByTestId('admin-budget-dialog'),
  bLimit: () => page.getByTestId('admin-budget-limit'),
  bEnabled: () => page.getByTestId('admin-budget-enabled').locator('input'),
  bSave: () => page.getByTestId('admin-budget-save'),
  bDialogError: () => page.getByTestId('admin-budget-dialog-error'),
  bMain: () => page.locator('main').first(),
  banner: () => page.getByTestId('budget-warning-banner'),
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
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
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
};
let bot, ds, dim, spend = NaN, LIMIT = NaN, capRun, ctrlRun, capT = '', capReason = '', budgetSet = false, rows = [];
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const money = s => { const m = String(s).match(/\$\s?([\d,]+(?:\.\d+)?)/g) || []; return m.map(x => Number(x.replace(/[$,\s]/g, ''))); };
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const scoreOf = r => { const m = r.match(/(\d+(?:\.\d+)?) \/ 100/); return m ? Number(m[1]) : NaN; };

// Admin → Budgets lists every project's owner e-mail: hide them all (frames + video go to a public repo).
const maskEmails = () => page.evaluate(() => {
  const hide = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (/@/.test(w.currentNode.textContent)) w.currentNode.textContent = w.currentNode.textContent.replace(/[\w.+-]+@[\w.-]+/g, '(owner)'); };
  hide(document.body);
  if (!window.__qaMask) { window.__qaMask = new MutationObserver(() => hide(document.body)); window.__qaMask.observe(document.body, { subtree: true, childList: true, characterData: true }); }
}).catch(() => {});
async function openBudgets() {
  let resp;
  try { resp = await page.goto(`${BASE}/admin/app/budgets`, { timeout: 60000 }); }
  catch (e) { throw new Error(`ENV_OUTAGE: goto admin budgets: ${String(e.message || e).slice(0, 200)}`); }
  if (resp && resp.status() >= 502) throw new Error(`ENV_OUTAGE: admin budgets -> HTTP ${resp.status()}`);
  await loc('bSearch').waitFor({ timeout: 30000 });
  await maskEmails();
  await loc('bSearch').fill(String(PID));
  await loc('bEdit').waitFor({ timeout: 20000 }).catch(() => {});
  if (!(await loc('bEdit').isVisible().catch(() => false))) {   // the search may match name/owner only: page through
    await loc('bSearch').fill('');
    for (let i = 0; i < 10 && !(await loc('bEdit').isVisible().catch(() => false)); i++) {
      const next = page.getByTestId('admin-budgets-next');
      if (!(await next.isEnabled().catch(() => false))) break;
      await next.click(); await wait(1500);
    }
  }
  await loc('bEdit').waitFor({ timeout: 10000 });
  await wait(1000);
}
const budgetRow = async () => flat(await loc('bRow').innerText().catch(() => ''));
async function openRuns() {
  await openApp(`agents/all/${bot.id}`, loc('tab'));
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function fillForm(tag) {
  await loc('formSelect', 'run-dataset-select').click();
  await loc('option', ds.name).click();
  const cb = loc('runDim', dim.id);
  if (!(await cb.isChecked().catch(() => false))) await cb.click();
  await shot(`${tag}-form`, loc('form'));
}
async function startRun() {
  await loc('runRows').first().waitFor({ timeout: 5000 }).catch(() => {});
  const floor = Math.max(0, ...(await runIds()).map(Number));
  await loc('start').click();
  return poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
}
const waitDone = id => poll(() => rowText(id), s => /^(finished|errored|cancelled|failed)/m.test(clean(s)), 600000, 4000);
async function restoreBudget() {   // UI: clear the project's ceiling back to the default = the before state (no row)
  await openBudgets();
  if (await loc('bClear').isVisible().catch(() => false)) {
    await loc('bClear').click();
    await wait(1200);
    await dismissConfirm(/^(Clear|Clear back to default|Confirm|Yes)$/).catch(() => {});
    await wait(2500);
  }
  budgetSet = await loc('bClear').isVisible().catch(() => false);
}

await step(0, 'Seed fixtures (API): plain agent, dataset with 2 cases, AI judge; read the before state of the project budget', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl12-plain'), description: 'J12 agent: one plain answer per case, no tools.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai',
        instructions: `You are a concise assistant. Answer the user's question from your own knowledge in one sentence. You have no tools. Then end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl12'), application_id: Number(bot.id), is_shared: false } });
  for (const [q, a] of CASES) {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: q, expected_output: a });
    if (c.status >= 300) throw new Error(`case: HTTP ${c.status}`);
  }
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl12-correct'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Compare the agent output with the expected output. 100 when it gives the same meaning, 0 when it is wrong or missing.' } });
  const before = await api('GET', `/elitea_core/project_budget/administration/${PID}/budget`);   // restore target, not a verdict
  info('before state (API)', JSON.stringify({ monthly_limit: before.json?.monthly_limit, enabled: before.json?.enabled, limit_source: before.json?.limit_source, spend: before.json?.spend }));
  if (before.json?.limit_source !== 'unlimited' || before.json?.monthly_limit != null)
    throw new Error(`project ${PID} already has a budget (${before.json?.limit_source} ${before.json?.monthly_limit}): the spec restores only "unlimited" — stop`);
  await note('fixtures', fixtures);
});

await step(1, 'Admin → Budgets: the project row shows its limit and this month\'s spend (before state)', async () => {
  await openBudgets();
  const r = await budgetRow();
  spend = money(r)[0];
  await shot('1-before', loc('bMain'));
  info('budget row before', r);
  await expect('the project row shows "Unlimited" and a spend this period', /Unlimited/.test(r) && spend > 0, r);
  LIMIT = Math.max(0.01, Math.floor((spend / 2) * 100) / 100);   // below the month's spend: the cap is already reached (P10: spending more on demo costs $0)
  info('limit to set (half the month\'s spend)', `$${LIMIT} < $${spend}`);
});

await step(2, 'Edit budget: Monthly limit below the month\'s spend, Enforce on → Save; the dialog warns that calls will be blocked', async () => {
  await loc('bEdit').click();
  await loc('bDialog').waitFor({ timeout: 15000 });
  await wait(1500);
  await loc('bLimit').fill(String(LIMIT));
  if (!(await loc('bEnabled').isChecked().catch(() => false))) await loc('bEnabled').click();
  await wait(800);
  const dlg = flat(await loc('bDialog').innerText().catch(() => ''));
  await shot('2-dialog', loc('bDialog'));
  info('dialog', dlg.slice(0, 400));
  await expect('before saving, the dialog warns that the limit is below the month\'s spend and calls will be blocked (old: "This limit is below the $22.25 already spent, so shared-model calls will be blocked immediately.")',
    /below|already spent|blocked immediately|refused/i.test(dlg.replace(/0 is a real ceiling and refuses every call/i, '')), dlg.slice(0, 300), { defect: 'P31' });
  await loc('bSave').click();
  budgetSet = true;
  await loc('bDialog').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  const err = flat(await loc('bDialogError').innerText().catch(() => ''));
  await expect('the budget is saved without an error', err === '' && !(await loc('bDialog').isVisible().catch(() => false)), err || 'saved');
});

try {
await step(3, 'The budget page shows the limit, the spend and ≥ 100 % used', async () => {
  await openBudgets();
  const r = await budgetRow();
  const pct = Number((r.match(/(\d+(?:\.\d+)?)\s?%/) || [])[1]);
  await shot('3-cap-reached', loc('bMain'));
  info('budget row after', r);
  await expect(`the row shows the new limit $${LIMIT.toFixed(2)} and the month's spend`, r.includes(`$${LIMIT.toFixed(2)}`) && money(r).some(v => Math.abs(v - spend) < 0.01), r);
  await expect('Used reads 100 % or more (old: 101.15 %)', pct >= 100, r);
});

await step(4, 'Project user: before the run, the app says the budget is used up (banner / remaining budget next to Run)', async () => {
  await openRuns();
  await fillForm('4');
  const formT = flat(await loc('form').innerText().catch(() => ''));
  const bannerT = flat(await loc('banner').innerText().catch(() => ''));
  await shot('4-before-run', null);
  info('banner', bannerT || 'none');
  info('run form', formT.slice(0, 300));
  await expect('a budget banner is shown to the project user at ≥ 80 % (NG feature; old: none in Enforce mode on dev)', /budget/i.test(bannerT), bannerT || 'no banner');
  await expect('next to Run: remaining project budget $0.00 / "over the remaining monthly budget" (old suite footer)', /remaining|budget/i.test(formT), formT.slice(0, 200) || 'nothing', { defect: 'P11' });
});

await step(5, 'Run evaluation: the run is refused or stopped with a clear budget reason', async () => {
  capRun = await startRun();
  const startErr = flat(await loc('startError').innerText().catch(() => ''));
  if (capRun) {
    fixtures.capRun = { kind: 'eval_run', id: capRun };
    capT = clean(await waitDone(capRun) || await rowText(capRun));
    capReason = flat(await loc('runAlert', capRun).innerText().catch(() => ''));
    await shot('5-refused', loc('runRow', capRun));
  } else {
    capReason = startErr;
    await shot('5-refused', loc('form'));
  }
  info('run row', flat(capT) || 'no run row');
  info('reason', capReason || 'none');
  await expect('the run does not finish normally: it is refused, errored or cancelled', !capRun || /^(errored|cancelled|failed)/m.test(capT), capRun ? capT.split('\n')[0] : `refused: ${startErr}`, { defect: 'P32' });
  await expect('the reason names the budget (old docs: "The budget for shared models has been reached…")', /budget|quota/i.test(capReason + ' ' + capT), capReason || flat(capT).slice(0, 200), { defect: 'P32' });
});

await step(6, 'No case of the refused run is scored', async () => {
  if (!capRun) { await expect('no run was created, so nothing is scored', true, 'refused at start'); return; }
  await loc('runOpen', capRun).click();
  await loc('card').waitFor({ timeout: 20000 });
  await wait(3000);
  rows = (await loc('results').allInnerTexts().catch(() => [])).map(flat);
  await shot('6-scorecard', loc('cardPaper'));
  info('scorecard results', rows.join(' | ').slice(0, 500) || 'none');
  await expect('no case has a score', rows.every(r => isNaN(scoreOf(r))), rows.join(' | ') || 'no result rows');
  await page.keyboard.press('Escape').catch(() => {});
  await wait(600);
});

} finally {
  // a step 3–6 failure must never leave the cap on the project: restore before the error propagates
  if (budgetSet && !steps.some(x => x.n === '7')) await restoreBudget().catch(() => {});
}

await step(7, 'Clear the budget back to the default (restore the before state)', async () => {
  await restoreBudget();
  const r = await budgetRow();
  await shot('7-restored', loc('bMain'));
  info('budget row restored', r);
  await expect('the project row reads "Unlimited" again (before state) and has nothing to clear', /Unlimited/.test(r) && !budgetSet, r);
});

await step(8, 'Control: the same run with the budget restored is scored', async () => {
  await openRuns();
  await fillForm('8');
  ctrlRun = await startRun();
  if (!ctrlRun) throw new Error(`control run did not start: ${flat(await loc('startError').innerText().catch(() => ''))}`);
  fixtures.ctrlRun = { kind: 'eval_run', id: ctrlRun };
  const t = clean(await waitDone(ctrlRun) || await rowText(ctrlRun));
  await shot('8-control', loc('runRow', ctrlRun));
  await expect(`the control run finished ${CASES.length} of ${CASES.length} case(s)`, /^finished/m.test(t) && new RegExp(`\\b${CASES.length} of ${CASES.length} case`).test(t), flat(t));
});
