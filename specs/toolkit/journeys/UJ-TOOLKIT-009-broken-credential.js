// UJ-TOOLKIT-009 — Notice and fix a broken credential · journey doc journeys/toolkit/UJ-TOOLKIT-009-broken-credential.md · run: ./run.sh UJ-TOOLKIT-009
// SPEC j9-broken-credential — Notice and fix a broken credential (toolkit page + agent card warnings, Reload, Save warned not blocked)
// Journey:  JOURNEYS.md J9 (UJ-TOOLKIT-009) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 9            (from the round folder; the browser session must be logged in)
// Needs:    SPEC_VARS REPO, CRED_SECRET (the working project secret)
// Fixtures: seeded via API: a GitHub credential that points to a missing project secret (broken), a toolkit with it, an agent with
//           the toolkit. The fix = the credential is pointed at CRED_SECRET over the API (as if fixed in another tab). Kept (test data).
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred-bad'), TK = fresh('qa5-tk-j9'), AG = fresh('qa5-tk-j9-ag');
let credId, tkId, agId;
page.on('dialog', d => d.accept().catch(() => {}));

var L = {   // var: see the template note
  topWarn: () => page.getByTestId('toolkit-save-credential-warning').first(),
  credValue: () => page.getByText(CRED, { exact: true }).first(),
  row: () => page.getByRole('option').filter({ hasText: CRED }).first(),
  indicator: () => loc('row').getByTestId('credential-status-indicator'),
  openTab: () => loc('row').getByTestId('credential-open-in-new-tab-button'),
  reload: () => loc('row').getByTestId('credential-reload-button'),
  card: name => page.getByTestId('agent-toolkit-card').filter({ hasText: name }),
  refresh: () => page.getByTestId('agent-toolkit-refresh-button').first(),
  saveBtn: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true })).first(),
  descField: () => page.getByRole('textbox', { name: 'Description' }).first(),
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
const vis = async l => l.isVisible().catch(() => false);
// the indicator, Open in new tab and Reload sit on the credential's row in the open credential list
const openList = async () => { if (!(await vis(loc('row')))) { await loc('credValue').click(); await loc('row').waitFor({ timeout: 15000 }).catch(() => {}); } };
const setToken = secret => api('PUT', `/configurations/configuration/${PID}/${credId}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${secret}}}` } });

try {
await step(0, 'Seed (API): a credential pointing to a missing secret (broken), a toolkit with it, an agent with the toolkit', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: '{{secret.qa5_tk_missing_secret}}' } });
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const chk = await api('POST', `/configurations/check_stored_connection/${PID}/${credId}`, {});
  info('connection check of the broken credential', chk.json);
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: false }, repository: REPO, active_branch: 'main', base_branch: 'main', selected_tools: ['read_file'] } });
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 J9', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a concise assistant.' }] });
  agId = String(a.json.id); fixtures[AG] = { kind: 'agent', id: agId };
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { entity_id: Number(agId), entity_version_id: Number(a.json.version_details.id), entity_type: 'agent', has_relation: true });
  await expect('fixtures exist and the credential check fails', c.status < 300 && t.status < 300 && a.status < 300 && chk.json?.success === false, `${c.status}/${t.status}/${a.status} check ${JSON.stringify(chk.json).slice(0, 120)}`);
});

await step(1, 'Toolkit page: the credential shows a warning; its list row offers Open in new tab and Reload', async () => {
  await openApp(`toolkits/all/${tkId}`, page.getByRole('textbox', { name: 'Toolkit Name' }));
  await poll(() => vis(loc('topWarn')), Boolean, 30000, 1000);
  const top = (await loc('topWarn').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await expect('a credential warning is shown on the toolkit page', await vis(loc('topWarn')), top);
  await openList();
  await poll(() => vis(loc('indicator')), Boolean, 20000, 1000);
  const tip = await loc('indicator').getAttribute('aria-label').catch(() => '');
  await shot('1-toolkit');
  await expect('the credential row is marked invalid', await vis(loc('indicator')), tip);
  await expect('Open in new tab and Reload are offered', (await vis(loc('openTab'))) && (await vis(loc('reload'))), `${await loc('openTab').count()} / ${await loc('reload').count()}`);
  await page.keyboard.press('Escape'); await wait(500);
});

await step(2, 'Save is warned, never blocked', async () => {
  await loc('descField').fill(`QA5 J9 ${RUN}`);
  const [resp] = await Promise.all([
    page.waitForResponse(r => ['PUT', 'PATCH'].includes(r.request().method()) && /\/elitea_core\/tool\/prompt_lib\//.test(r.url()), { timeout: 20000 }).catch(() => null),
    loc('saveBtn').click(),
  ]);
  let r = resp;
  const dlg = page.getByRole('dialog');
  let warned = '';
  if (!r && await dlg.count()) {
    warned = (await dlg.first().innerText()).replace(/\s+/g, ' ');
    await shot('2-warning', dlg.first());
    const go = dlg.getByRole('button', { name: /Save|Continue|Proceed|Yes|Confirm/ }).last();
    [r] = await Promise.all([
      page.waitForResponse(x => ['PUT', 'PATCH'].includes(x.request().method()) && /\/elitea_core\/tool\/prompt_lib\//.test(x.url()), { timeout: 20000 }).catch(() => null),
      go.click(),
    ]);
  }
  await wait(2000);
  await shot('2-saved');
  info('warning before save', warned || 'no dialog');
  const d = (await api('GET', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).json?.description;
  await expect('the toolkit is saved despite the broken credential', !!r && r.status() < 300 && String(d).includes(RUN), `${r ? r.status() : 'no save'} · ${d}`);
});

await step(3, 'Agent page: the toolkit card shows the credential warning', async () => {
  await openApp(`agents/all/${agId}`, loc('card', TK));
  await wait(2000);
  const c = loc('card', TK);
  const txt = (await c.innerText().catch(() => '')).replace(/\s+/g, ' ');
  const warn = await c.locator('[data-testid*="warning" i], [data-testid*="invalid" i], [data-testid="credential-status-indicator"], [aria-label*="redential" i]').count();
  await shot('3-card', c);
  const vd = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agId}`)).json?.version_details?.id;
  const vv = await api('GET', `/elitea_core/version_validator/prompt_lib/${PID}/${agId}/${vd}`);
  info('version validator of the agent (the card warning comes from its toolkit_errors)', { status: vv.status, body: JSON.stringify(vv.json).slice(0, 300) });
  await expect('the agent toolkit card warns about the credential', warn > 0 || /credential|unavailable|misconfigured|auth/i.test(txt), `${warn} marks · ${txt.slice(0, 200)}`, { defect: 'D7' });
});

await step(4, 'Fix the credential (another tab, here API) and press Reload on the toolkit page: the warning clears without a page reload', async () => {
  await openApp(`toolkits/all/${tkId}`, page.getByRole('textbox', { name: 'Toolkit Name' }));
  await poll(() => vis(loc('topWarn')), Boolean, 30000, 1000);
  await openList();
  await poll(() => vis(loc('reload')), Boolean, 20000, 1000);
  const fix = await setToken(SECRET);
  const chk = await api('POST', `/configurations/check_stored_connection/${PID}/${credId}`, {});
  info('fix: credential now uses the working secret', { put: fix.status, check: chk.json?.success });
  const nav0 = await page.evaluate(() => performance.getEntriesByType('navigation').length + ':' + performance.timeOrigin);
  await loc('reload').click();
  const gone = await poll(async () => !(await vis(loc('indicator'))), Boolean, 30000, 1000);
  await shot('4-after-reload');
  await page.keyboard.press('Escape'); await wait(500);
  const topGone = await poll(async () => !(await vis(loc('topWarn'))), Boolean, 15000, 1000);
  const nav1 = await page.evaluate(() => performance.getEntriesByType('navigation').length + ':' + performance.timeOrigin);
  await shot('4-page');
  await expect('after Reload the row warning is gone', !!gone, gone ? 'gone' : await loc('indicator').getAttribute('aria-label'));
  await expect('after Reload the page warning is gone', !!topGone, topGone ? 'gone' : await loc('topWarn').innerText().catch(() => ''));
  await expect('no page reload happened', nav0 === nav1, `${nav0} → ${nav1}`);
});

await step(5, 'Agent page after the fix: the card warning is gone', async () => {
  await openApp(`agents/all/${agId}`, loc('card', TK));
  await wait(2000);
  if (await vis(loc('refresh'))) { await loc('refresh').click(); await wait(2000); }
  const c = loc('card', TK);
  const warn = await c.locator('[data-testid*="warning" i], [data-testid*="invalid" i], [data-testid="credential-status-indicator"]').count();
  await shot('5-card', c);
  await expect('no credential warning on the agent card', warn === 0, `${warn} marks`);
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId, agent: agId });
}
