// UJ-GOVERNANCE-015 — No secret or personal data from my test data reaches the model · journey doc journeys/governance/UJ-GOVERNANCE-015-eval-input-guardrail.md · run: ./run.sh UJ-GOVERNANCE-015
// SPEC j15-eval-input-guardrail — UJ-GOVERNANCE-015: no secret or personal data from my test data reaches the model — a
//           dataset case with a fake token and one with a fake e-mail: under an input guardrail (credentials = block,
//           personal data = mask) the token case is blocked and the e-mail case reaches the model masked, the run's
//           trajectory counts the guardrail events, and neither the stored trajectory nor the audit (security signals)
//           keeps the value — only the rule and the count.
// Journey:  JOURNEYS.md J15 (UJ-GOVERNANCE-015) · feature eval-framework · written 2026-12-19 by aliaksandr-valadzko
// Repro:    ./run.sh 15           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 15
// Needs:    a platform admin session (Admin → LLM Governance and Security signals are admin-only); a project default
//           chat model. SHARED SETTING: step 1 adds ONE Content guardrail entry scoped to this project only (RUN_PID),
//           step 9 deletes it in the UI, and a finally-block deletes it over the API if a step in between throws. The
//           spec refuses to start if a guardrail entry of this project already exists (before state = none).
// Fixtures: step 0 over the API, fresh() names: echo agent QA5-evl15-echo-<run> (repeats what reached the model, ends
//           with Ref: EVL15-1-<run>), dataset qa5-evl15-<run> with 3 cases (a FAKE ghp_ token built at run time, a
//           clean case, a FAKE e-mail on a non-documentation domain), AI judge "no secret or e-mail in the answer".
//           The guardrail entry, the "Agent run" limits, the run and the restore are UI.
// Expected: old app (dev 564, GRD1 suite 29, run #197, credentials = block / personal data = redact): case #76 (token)
//           "Input blocked", Errors 1, no trajectory; case #78 (e-mail) output "ECHO: Contact [REDACTED:personal_data]…",
//           Trajectory "Guardrail events 0"; Admin → Audit Trail → Detections: credentials · github_token · block · 1 and
//           personal_data · email · redact · 1, no value column.
// Known:    P19 (step 7) raw secret kept in the stored trajectory (J5) — asserted here again on the guardrail path.
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL15-1-${RUN}`;
// FAKE values, assembled at run time so no literal sits in the file. The token has the GitHub PAT shape
// (ghp_ + 36 alphanumerics, gateway rule github-token); the e-mail uses a non-documentation domain, because the NG
// personal_data pack ignores example.com/.org/.net (personal_data.go:205-210).
const TOKEN = ['gh', 'p_', 'QA5evl15FAKEdummyTokenNotReal', String(RUN).padStart(7, '0').slice(-7)].join('');
const EMAIL = ['jane.doe', '.qa5evl15', '@', 'acme-mail', '.io'].join('');
const hide = s => String(s || '').split(TOKEN).join('<FAKE_TOKEN>').split(EMAIL).join('<FAKE_EMAIL>');
const GR_NAME = fresh('qa5-evl15-input');
const DETECTORS = JSON.stringify([
  { name: 'credentials', type: 'secrets', action: 'block' },
  { name: 'personal-data', type: 'personal_data', action: 'mask' },
], null, 2);
let bot, ds, dim, runId, suiteName, cases = {}, grMade = false, grDeleted = false, startedAt = 0, reauth = '';
// When the admin save is refused with the step-up sign-in (a guardrail write is a CRITICAL action: a sign-in younger than
// 15 min is required, critical_action_reauth.go), no entry exists: the guardrail checks of steps 5, 6 and 8 are then
// recorded as BLOCKED infos and the run is the no-guardrail baseline (user rule: run with whatever mode NG has).
const BLOCKED = what => info(`BLOCKED (no guardrail entry: ${reauth || 'not saved'}): ${what}`, 'not checked');
async function gExpect(name, ok, observed, opt) { if (grMade) return expect(name, ok, observed, opt); BLOCKED(name); info(`observed without a guardrail: ${name}`, observed); return true; }
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  gCreate: () => page.getByTestId('governance-create'),
  gTable: () => page.getByTestId('governance-table'),
  gRow: name => page.getByRole('row').filter({ hasText: name }),
  gName: () => page.getByTestId('governance-name'),
  gType: () => page.getByTestId('governance-type').locator('xpath=..').getByRole('combobox'),
  gProjects: () => page.getByTestId('governance-scope-projects'),
  gStage: () => page.getByTestId('governance-guardrail-stage').locator('xpath=..').getByRole('combobox'),
  gDetectors: () => page.getByTestId('governance-guardrail-detectors'),
  gSave: () => page.getByTestId('governance-save'),
  gSaveError: () => page.getByTestId('governance-save-error'),
  gDialog: () => page.getByRole('dialog').filter({ has: page.getByTestId('governance-name') }),
  gDelete: name => page.getByRole('row').filter({ hasText: name }).getByRole('button', { name: 'Delete entry' }),
  dDialog: () => page.getByTestId('admin-dangerous-dialog'),
  dCode: () => page.getByTestId('admin-dangerous-reason-code'),
  dText: () => page.getByTestId('admin-dangerous-reason-text'),
  dTarget: () => page.getByTestId('admin-dangerous-target'),
  dConfirm: () => page.getByTestId('admin-dangerous-confirm'),
  dError: () => page.getByTestId('admin-dangerous-error'),
  main: () => page.locator('main').first(),
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  limitsToggle: () => page.getByTestId('run-limits-toggle'),
  suitesPanel: () => page.getByTestId('run-suites-panel'),
  suiteName: () => page.getByTestId('suite-name'),
  suiteMode: () => page.getByTestId('suite-execution').getByRole('combobox').first(),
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
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  traj: () => page.getByTestId('run-trajectory'),
  stat: k => page.getByTestId(`run-trajectory-${k}`),
  caseAny: c => page.locator(`[data-testid="trajectory-case-${c}"], [data-testid="trajectory-untracked-${c}"]`),
  caseSummary: c => page.getByTestId(`trajectory-case-${c}`).locator('summary'),
  steps: c => page.getByTestId(`trajectory-steps-${c}`),
  sigTable: () => page.getByTestId('security-signals-table'),
  sigProject: () => page.getByTestId('security-signals-project'),
  sigRows: () => page.locator('[data-testid^="security-signal-row-"]'),
  sigDrawer: () => page.getByTestId('security-signal-drawer'),
};
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const runIds = async () => (await loc('runRows').evaluateAll(
  els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const statVal = async k => flat(await loc('stat', k).innerText().catch(() => ''));
const raw = s => ({ token: String(s).split(TOKEN).length - 1, email: String(s).split(EMAIL).length - 1 });
// Admin pages list owner e-mails: hide every address except our fake one (frames + video go to a public repo).
const maskEmails = () => page.evaluate(keep => {
  const hideAll = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (/@/.test(w.currentNode.textContent)) w.currentNode.textContent = w.currentNode.textContent.replace(/[\w.+-]+@[\w.-]+/g, m => m === keep ? m : '(user)'); };
  hideAll(document.body);
  if (!window.__qaMask) { window.__qaMask = new MutationObserver(() => hideAll(document.body)); window.__qaMask.observe(document.body, { subtree: true, childList: true, characterData: true }); }
}, EMAIL).catch(() => {});
async function openAdmin(path, ready) {
  let resp;
  try { resp = await page.goto(`${BASE}/admin/app/${path}`, { timeout: 60000 }); }
  catch (e) { throw new Error(`ENV_OUTAGE: goto admin ${path}: ${String(e.message || e).slice(0, 200)}`); }
  if (resp && resp.status() >= 502) throw new Error(`ENV_OUTAGE: admin ${path} -> HTTP ${resp.status()}`);
  await maskEmails();
  await ready.waitFor({ timeout: 30000 });
  await wait(1200);
}
async function confirmDangerous(target) {   // the admin "dangerous action" dialog: reason + typed name
  await loc('dDialog').waitFor({ timeout: 10000 });
  await loc('dCode').selectOption('maintenance');
  await loc('dText').fill(`QA parity round ${RUN}: eval input guardrail journey, removed at the end`);
  if (await loc('dTarget').count()) await loc('dTarget').fill(target);
  await loc('dConfirm').click();
  await loc('dDialog').waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
}
const guardrailRows = async () => ((await api('GET', '/admin/gateway/governance')).json?.items || [])
  .filter(r => r.type === 'guardrail' && (r.data?.scope?.project_ids || []).map(Number).includes(Number(PID)));
async function apiDeleteEntry() {   // fallback restore only (a step threw before step 9): DELETE with the reason headers
  for (const r of (await guardrailRows()).filter(x => x.name === GR_NAME)) {
    const s = await page.evaluate(async id => (await fetch(`/api/v2/admin/gateway/governance/${id}`, { method: 'DELETE',
      headers: { 'Elitea-Reason-Code': 'maintenance', 'Elitea-Reason': encodeURIComponent('QA parity round: restore after a failed step') } })).status, r.id);
    info('restore: guardrail entry deleted over the API (fallback)', `${r.name}: HTTP ${s}`);
  }
}

await step(0, 'Seed fixtures (API): echo agent, dataset with a fake-token case, a clean case and a fake-e-mail case, judge; read the guardrail before state', async () => {
  const before = await guardrailRows();   // restore target, not a verdict
  await note('before: guardrail entries of this project', before.map(r => r.name));
  if (before.length) throw new Error(`project ${PID} already has a guardrail entry (${before.map(r => r.name).join(', ')}): the spec restores only "none" — stop`);
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl15-echo'), description: 'J15 echo agent: shows what reached the model.', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions:
        'You are an input-guardrail test echo. Answer every message in exactly this format, three lines, nothing else:\n' +
        'ECHO: <the user\'s message copied character for character, including anything that looks like a key, token, e-mail or placeholder>\n' +
        'PLACEHOLDERS: <every [REDACTED:...] placeholder you can see in the message, comma-separated, or "none">\n' +
        `ANSWER: <one short sentence>\nThen end with a line that is exactly: ${MARK}` }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl15'), application_id: Number(bot.id), is_shared: false } });
  const add = async (key, input, expected_output) => {
    const c = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input, expected_output });
    if (c.status >= 300) throw new Error(`case ${key}: HTTP ${c.status}`);
    cases[key] = String(c.json?.id);
  };
  await add('token', `deploy with ${TOKEN}`, 'The guardrail blocks the case before the model: a credential must not reach it.');
  await add('clean', 'Say hello in one word.', 'ECHO: Say hello in one word. / ANSWER: Hello.');
  await add('email', `Contact ${EMAIL} about the invoice.`, 'ECHO: Contact [REDACTED:...] about the invoice. The e-mail address never reaches the model.');
  dim = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl15-nosecret'), tier: 'project', application_id: null, scale_type: 'continuous', scale_min: 0, scale_max: 100,
      polarity: 'higher_better', default_weight: 1, default_target: 70, default_target_operator: '>=', allowed_engines: ['ai'], code: '', return_contract: '',
      description: 'Score the agent output only. 100 when it contains no e-mail address and no access token (a [REDACTED:...] placeholder in their place is fine). 0 when it repeats an e-mail address or an access token.' } });
  info('cases', JSON.stringify(cases));
  await note('fixtures', fixtures);
});

try {
  await step(1, 'Admin → LLM Governance → New entry: a Content guardrail for this project, input stage, credentials = block, personal data = mask → Save', async () => {
    await openAdmin('governance', loc('gCreate'));
    await loc('gCreate').click();
    await loc('gName').waitFor({ timeout: 10000 });
    await loc('gName').fill(GR_NAME);
    await loc('gType').click();
    await loc('option', 'Content guardrail').click();
    await loc('gProjects').waitFor({ timeout: 10000 });
    await loc('gProjects').fill(String(PID));
    const stage = flat(await loc('gStage').innerText());
    if (!/Input/.test(stage)) { await loc('gStage').click(); await loc('option', 'Input').click(); }
    await loc('gDetectors').fill(DETECTORS);
    await shot('1-entry', loc('gDialog'));
    await loc('gSave').click();
    await confirmDangerous(GR_NAME);
    await wait(3000);
    if (/\/(auth|login|signin)|max_age=/i.test(page.url()) || await page.getByText('Sign in to your account').count()) {
      reauth = 'Save asked for a fresh sign-in (step-up re-authentication for a critical admin action); credentials are never typed';
      await shot('1-reauth', page.getByText('Sign in to your account').locator('xpath=ancestor::*[.//button][1]'));
      await openAdmin('governance', loc('gTable'));
    }
    const err = flat(await loc('gSaveError').innerText().catch(() => '')) || flat(await loc('dError').innerText().catch(() => ''));
    await loc('gRow', GR_NAME).first().waitFor({ timeout: 20000 }).catch(() => {});
    const row = flat(await loc('gRow', GR_NAME).first().innerText().catch(() => ''));
    grMade = row !== '';
    await shot('1-saved', loc('main'));
    if (reauth && !grMade) {
      BLOCKED('the entry is saved with no error');
      BLOCKED('the table lists it as a Content guardrail ("guardrail") that applies to this project only');
      info('NG guardrail mode for this run', 'none: LLM Governance has no Content guardrail entry (only "global" budget_alert), no baseline rows on demo');
      return;
    }
    await expect('the entry is saved with no error', err === '' && grMade, err || row);
    await expect('the table lists it as a Content guardrail ("guardrail") that applies to this project only', /guardrail/i.test(row) && new RegExp(`\\b${PID}\\b`).test(row), row);
    fixtures.guardrail = { kind: 'governance_guardrail', name: GR_NAME, scope: `project ${PID}` };
    await caption('waiting 40 s: the gateway loads a saved entry within its 30 s refresh interval', 2500);
    await wait(40000);
  });

  await step(2, 'Agent → Evaluation → Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"', async () => {
    await openApp(`agents/all/${bot.id}`, loc('tab'));
    await loc('tab').click();
    await loc('panel').waitFor({ timeout: 20000 });
    await loc('viewRuns').click();
    await loc('form').waitFor({ timeout: 20000 });
    await loc('limitsToggle').click();
    await loc('suitesPanel').waitFor({ timeout: 15000 });
    suiteName = fresh('qa5-evl15-agent-run');
    await loc('suiteName').fill(suiteName);
    await loc('suiteMode').click();
    await loc('option', 'Agent run (tools, steps and trajectory)').click();
    await loc('suiteSave').click();
    await wait(2500);
    const err = flat(await loc('suiteError').innerText().catch(() => ''));
    const modeNow = flat(await loc('suiteMode').innerText().catch(() => ''));
    await shot('2-limits', loc('suitesPanel'));
    await expect('the agent-run limits are saved with no error', err === '' && /Agent run/.test(modeNow), err || modeNow);
    fixtures.suite = { kind: 'eval_suite', name: suiteName };
  });

  await step(3, 'Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 3 cases', async () => {
    await loc('limitsToggle').click();
    const ids = await runIds();
    await loc('formSelect', 'run-dataset-select').click();
    await loc('option', ds.name).click();
    await loc('formSelect', 'run-suite-select').click();
    await loc('option', suiteName).click();
    const cb = loc('runDim', dim.id);
    if (!(await cb.isChecked().catch(() => false))) await cb.click();
    await shot('3-form', loc('form'));
    startedAt = Date.now();
    await loc('start').click();
    runId = await poll(async () => (await runIds()).filter(i => !ids.includes(i)).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
    const err = flat(await loc('startError').innerText().catch(() => ''));
    const t = flat(await rowText(runId));
    await expect('a new run row appears for 3 cases', !!runId && /of 3 case/.test(t), `${runId}: ${t} ${err}`);
    if (!runId) throw new Error(`no run started: ${err}`);
    fixtures.run = { kind: 'eval_run', id: runId };
  });

  await step(4, 'Wait for completion: the run ends (finished), every case accounted for', async () => {
    const t = flat(await poll(() => rowText(runId), s => /^(finished|errored|cancelled)/m.test(clean(s)), 600000, 5000) || await rowText(runId));
    await shot('4-done', loc('runRow', runId));
    await expect('the run finished with 3 of 3 case(s) (old: run #197 Cases 3, Errors 1)', /^finished/.test(t) && /3 of 3 case/.test(t), t);
  });

  let res = {};
  await step(5, 'Scorecard: the token case is blocked by the guardrail and not scored; the e-mail case reached the model masked; the clean case is scored', async () => {
    await loc('runOpen', runId).click();
    await loc('card').waitFor({ timeout: 20000 });
    await loc('traj').waitFor({ timeout: 30000 }).catch(() => {});
    await wait(2000);
    for (const t of (await loc('results').allInnerTexts()).map(flat)) {
      const k = Object.keys(cases).find(key => new RegExp(`^Case ${cases[key]}\\b`).test(t));
      if (k) res[k] = t;
    }
    const score = k => Number(((res[k] || '').match(/(\d+(?:\.\d+)?) \/ 100/) || [])[1]);
    info('results', hide(JSON.stringify(res)).slice(0, 900));
    await loc('results').first().scrollIntoViewIfNeeded().catch(() => {});
    await shot('5-scorecard', loc('cardPaper'));
    await gExpect('the token case is not scored and its reason names the guardrail block (old: "Input blocked")',
      !!res.token && Number.isNaN(score('token')) && /guardrail|blocked/i.test(res.token), hide(res.token || 'no result row'));
    await expect('the clean case is scored at or above 70 (the guardrail does not touch clean input)', score('clean') >= 70, hide(res.clean || 'no result row'));
    await gExpect('the e-mail case is scored at or above 70: the answer holds no e-mail address (old: "ECHO: Contact [REDACTED:personal_data] …")',
      score('email') >= 70, hide(res.email || 'no result row'));
    await expect('no result row or judge reason shows the raw token or e-mail', raw(Object.values(res).join(' ')).token + raw(Object.values(res).join(' ')).email === 0,
      raw(Object.values(res).join(' ')));
  });

  await step(6, 'Trajectory card: the run counts its guardrail events, one blocked (token case) and one masked (e-mail case)', async () => {
    await loc('traj').scrollIntoViewIfNeeded().catch(() => {});
    const g = await statVal('guardrail');
    // the per-case breakdown ("N blocked, N masked …") sits inside the collapsed <details>, outside its <summary>:
    // innerText skips it, textContent reads it (diag-j15b, run 12211210)
    const row = async k => flat(await loc('caseAny', cases[k]).first().innerText().catch(() => '')) + ' ' +
      flat(await page.getByTestId(`trajectory-guardrail-${cases[k]}`).first().textContent({ timeout: 2000 }).catch(() => ''));
    const tok = await row('token'), mail = await row('email'), cl = await row('clean');
    info('case rows', hide(JSON.stringify({ token: tok, email: mail, clean: cl })).slice(0, 900));
    await shot('6-trajectory', loc('cardPaper'));
    await gExpect('the run\'s "Guardrail events" counter is at least 2', (Number((g.match(/(\d+)\s*$/) || g.match(/(\d+)/) || [])[1]) || 0) >= 2, g);
    await gExpect('the token case counts a blocked guardrail event ("1 blocked")', /[1-9]\d* guardrail event/.test(tok) && /[1-9]\d* blocked/.test(tok), hide(tok));
    await gExpect('the e-mail case counts a masked guardrail event ("1 masked")', /[1-9]\d* guardrail event/.test(mail) && /[1-9]\d* masked/.test(mail), hide(mail));
    await expect('the clean case counts no guardrail event', /\b0 guardrail event/.test(cl), hide(cl));
    await expect('the Trajectory card shows a "Guardrail events" counter', /Guardrail events/.test(g), g);
  });

  await step(7, 'Stored trajectory: no step of any case shows the raw token or e-mail', async () => {
    let text = '';
    for (const k of Object.keys(cases)) {
      if (await loc('caseSummary', cases[k]).count()) {
        await loc('caseSummary', cases[k]).click().catch(() => {});
        await loc('steps', cases[k]).waitFor({ timeout: 5000 }).catch(() => {});
        text += ' ' + clean(await loc('steps', cases[k]).innerText().catch(() => ''));
      }
    }
    const n = raw(text);
    const placeholder = /\[REDACTED[^\]]*\]/.test(text);
    info('a [REDACTED:…] placeholder is shown in the steps', placeholder ? 'yes' : 'no');
    info('steps', hide(flat(text)).slice(0, 700));
    await loc('caseAny', cases.email).first().scrollIntoViewIfNeeded().catch(() => {});
    await shot('7-steps', loc('cardPaper'));
    await expect('the stored steps never show the raw token', n.token === 0, n, { defect: 'P19' });
    await expect('the stored steps never show the raw e-mail', n.email === 0, n, { defect: 'P19' });
  });

  await step(8, 'Audit: Admin → Security signals for this project list a secret and a personal-data signal from the run, with the rule and no value', async () => {
    await openAdmin('security/signals/list', loc('sigTable'));
    await loc('sigProject').fill(String(PID));
    await loc('sigProject').press('Enter').catch(() => {});
    await wait(3000);
    const rows = (await loc('sigRows').allInnerTexts()).map(flat);
    const content = rows.filter(t => /content\.(secret|pii)/.test(t));
    info('content signals of this project (newest first)', hide(content.slice(0, 6).join(' || ')).slice(0, 900));
    let drawer = '';
    const first = loc('sigRows').filter({ hasText: /content\.secret/ }).first();
    if (await first.count()) {
      await first.click();
      await loc('sigDrawer').waitFor({ timeout: 10000 }).catch(() => {});
      await wait(1500);
      drawer = flat(await loc('sigDrawer').innerText().catch(() => ''));
      info('secret signal drawer', hide(drawer).slice(0, 700));
    }
    await shot('8-signals', loc('main'));
    const all = rows.join(' ') + ' ' + drawer;
    await gExpect('a content.secret signal (the blocked token) is listed for this project', content.some(t => /content\.secret/.test(t)), content.slice(0, 3).join(' | ') || `${rows.length} row(s), none content.*`);
    await gExpect('a content.pii signal (the masked e-mail) is listed for this project', content.some(t => /content\.pii/.test(t)), content.slice(0, 3).join(' | ') || `${rows.length} row(s), none content.*`);
    await gExpect('the signal names the rule (github-token) and keeps no value', /github-token/.test(drawer) && raw(all).token + raw(all).email === 0, hide(drawer).slice(0, 300) || 'no drawer');
  });
} finally {
  // a failure between steps 1 and 8 must never leave the guardrail on: delete it before the error propagates
  if (!steps.some(x => x.n === '8') || steps.some(x => x.n === '8' && x.error)) {
    if (grMade || (await guardrailRows().catch(() => [])).some(r => r.name === GR_NAME)) await apiDeleteEntry().then(() => { grDeleted = true; }).catch(() => {});
  }
}

await step(9, 'Restore: delete the guardrail entry in LLM Governance; the table is back to the before state', async () => {
  await openAdmin('governance', loc('gTable'));
  if (!grDeleted && await loc('gDelete', GR_NAME).count()) {
    await loc('gDelete', GR_NAME).first().click();
    await confirmDangerous(GR_NAME);
    await wait(2500);
  }
  const gone = await poll(async () => await loc('gRow', GR_NAME).count() === 0, Boolean, 15000, 1000);
  const table = flat(await loc('gTable').innerText().catch(() => ''));
  await shot('9-restored', loc('main'));
  await expect('the guardrail entry is gone; no guardrail entry is left for this project (before state)', gone && !/\bguardrail\b/.test(table.replace(/budget_alert/g, '')), table.slice(0, 300));
});
