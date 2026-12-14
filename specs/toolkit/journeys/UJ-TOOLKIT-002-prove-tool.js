// UJ-TOOLKIT-002 — Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history · journey doc journeys/toolkit/UJ-TOOLKIT-002-prove-tool.md · run: ./run.sh UJ-TOOLKIT-002
// SPEC j2-prove-tool — Prove a tool works before anyone relies on it: Test pane read tool, copy the result, Run history
// Journey:  JOURNEYS.md J2 (UJ-TOOLKIT-002) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    the same SPEC_VARS as J1 (REPO, CRED_SECRET, MARKER_PATH, MARKER) in round.env (names only, never the token)
// Fixtures: seeded via API, fresh per run: a GitHub credential (token = {{secret.CRED_SECRET}}) and a GitHub toolkit
//           with read_file + list_branches_in_repo. Both are deleted in finally.
// Known:    D1 — the Test pane result has no copy control (old app: Copy markdown / Copy text + toast)
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
const MPATH = V.MARKER_PATH || 'qa5-tk/marker.md', MARKER = V.MARKER || 'QA5-TK-4101';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j2');
let tkId, credId;

var L = {   // var: see the template note
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  pane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  toolCombo: () => loc('pane').getByRole('combobox').first(),
  toolOption: rx => page.getByRole('option', { name: rx }).first(),
  field: rx => loc('pane').getByLabel(rx).first(),
  runBtn: () => loc('pane').getByRole('button', { name: /run tool|run test/i }).first(),
  result: () => loc('pane').getByTestId('test-tool-result'),
  copyBtn: () => loc('pane').getByRole('button', { name: /copy/i }).or(loc('pane').locator('[data-testid*="copy" i]')),
  historyBtn: () => page.getByTestId('pipeline-history-tab'),
  historyPanel: () => page.getByTestId('run-history-panel'),
  historyRows: () => page.getByTestId('run-history-row'),
};

async function runTool(optRx, fill) {
  if (!(await loc('toolOption', optRx).isVisible().catch(() => false))) await loc('toolCombo').click();
  await loc('toolOption', optRx).click();
  for (const [rx, v] of fill) await loc('field', rx).fill(v);
  await loc('runBtn').click();
  return poll(async () => (await loc('result').innerText().catch(() => '')), t => t.length > 20 && !/running/i.test(t), 90000, 1500);
}

try {
await step(0, 'Seed (API): GitHub credential from the project secret + toolkit with Read file and List branches', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, {
    elitea_title: CRED, label: CRED, type: 'github', shared: false,
    data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  if (c.status >= 300) throw new Error(`fixture credential: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, {
    type: 'github', name: TK, settings: {
      github_configuration: { elitea_title: CRED, private: true }, repository: REPO,
      active_branch: 'main', base_branch: 'main', selected_tools: ['read_file', 'list_branches_in_repo'] } });
  if (t.status >= 300) throw new Error(`fixture toolkit: HTTP ${t.status} ${JSON.stringify(t.json).slice(0, 200)}`);
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  await note('fixtures (seeded via API)', { credential: CRED, toolkit: TK, repo: REPO, secret: SECRET });
});

await step(1, 'Open the toolkit: the Test pane offers its tools', async () => {
  await openApp(`toolkits/all/${tkId}`, () => loc('toolCombo').isVisible().catch(() => false));
  await loc('toolCombo').click();
  await loc('toolOption', /read file$/i).waitFor({ timeout: 15000 });
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim());
  await shot('1-tools', page.getByRole('listbox'));
  await expect('the tool picker lists Read file and List branches in repo',
    opts.some(o => /read file$/i.test(o)) && opts.some(o => /list branches/i.test(o)), opts.join(' · '));
  // the menu stays open (Escape does not close it); step 2 picks from it
});

let txt = '';
await step(2, 'Read file, File Path = marker file, Run: the marker comes back', async () => {
  txt = await runTool(/read file$/i, [[/File ?path/i, MPATH]]) || '';
  await loc('result').scrollIntoViewIfNeeded().catch(() => {});
  await shot('2-result');
  await expect(`the result shows "Marker: ${MARKER}"`, txt.includes(MARKER), txt.slice(0, 300));
});

await step(3, 'Copy the result', async () => {
  const n = await loc('copyBtn').count();
  await loc('result').scrollIntoViewIfNeeded().catch(() => {});
  await shot('3-copy');
  await expect('a copy control is offered on the result (old app: Copy markdown / Copy text)', n > 0, `copy controls in the Test pane: ${n}`, { defect: 'D1' });
  if (n > 0) {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
    await loc('copyBtn').first().click();
    const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    await expect('the clipboard holds the marker', clip.includes(MARKER), clip.slice(0, 120));
  }
});

await step(4, 'Run a second tool: List branches in repo returns main', async () => {
  const t2 = await runTool(/list branches/i, []) || '';
  await loc('result').scrollIntoViewIfNeeded().catch(() => {});
  await shot('4-branches');
  await expect('the result lists the main branch', /\bmain\b/.test(t2), t2.slice(0, 300));
});

await step(5, 'Open Run history', async () => {
  await loc('historyBtn').click();
  await loc('historyPanel').waitFor({ timeout: 20000 });
  await wait(2000);
  const rows = await loc('historyRows').allInnerTexts();
  await shot('5-history');
  await expect('the Run history panel opens', await loc('historyPanel').isVisible(), `${rows.length} rows`);
  info('Test-pane runs listed in Run history (old app: yes; new docs: Test runs are not kept, history = conversations only)',
    { rows: rows.map(r => r.replace(/\s+/g, ' ').slice(0, 80)), test_runs_listed: rows.some(r => /read file|read_file/i.test(r)) });
});
} finally {
  if (tkId) info('cleanup toolkit', (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).status);
  if (credId) info('cleanup credential', (await api('DELETE', `/configurations/configuration/${PID}/${credId}`)).status);
}
