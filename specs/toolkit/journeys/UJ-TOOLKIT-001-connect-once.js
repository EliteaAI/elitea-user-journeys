// UJ-TOOLKIT-001 — Connect a system once: a GitHub toolkit with its credential, tools, save, reopen · journey doc journeys/toolkit/UJ-TOOLKIT-001-connect-once.md · run: ./run.sh UJ-TOOLKIT-001
// SPEC j1-connect-once — Connect a system once: a GitHub toolkit with its own credential, tools, save, reopen, prove it reads
// Journey:  JOURNEYS.md J1 (UJ-TOOLKIT-001) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a project secret holding a GitHub token that can read the repo (ENV.VARS.CRED_SECRET, default qa5_tk_github_token);
//           a GitHub repo (ENV.VARS.REPO, "owner/name") whose main branch has ENV.VARS.MARKER_PATH containing the line
//           "Marker: <ENV.VARS.MARKER>". Set them in round.env: SPEC_VARS="REPO:'o/r', CRED_SECRET:'…', MARKER_PATH:'…', MARKER:'…'"
//           (names only, never the token). An embedding model in the project (the form preselects one).
// Fixtures: none seeded: the credential and the toolkit ARE the journey (created in the UI, names fresh() per run)
// Known:    none
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
const MPATH = V.MARKER_PATH || 'qa5-tk/marker.md', MARKER = V.MARKER || 'QA5-TK-4101';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env): the journey needs a readable GitHub repo');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j1'), DESC = `qa5 unsaved edit ${RUN}`;
let tkId, credTab;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  addBtn: () => page.getByRole('button', { name: /^(\+ ?)?(New toolkit|Add)$/ }).first(),   // UI: "+ New toolkit" (docs: "+ Add")
  typeSearch: () => page.getByPlaceholder('Search toolkits'),
  githubTile: () => page.getByRole('button', { name: 'GitHub', exact: true }).first(),
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  descField: () => page.getByRole('textbox', { name: 'Description' }),
  credCombo: () => page.getByRole('combobox').filter({ hasText: /github|qa5-tk-cred|^​?$/i }).first(),   // NG preselects an existing credential, so its name can be shown instead of "Github"
  credCreatePrivate: () => page.getByRole('option', { name: /New private github credentials/i }),
  credOption: name => page.getByRole('option', { name: new RegExp(`^${name}`) }).first(),
  credRefresh: () => page.getByTestId('credentials-select-refresh'),
  repoField: () => page.getByRole('textbox', { name: /Repository/ }),
  toolSearch: () => page.getByTestId('tool-group-search'),
  tool: label => page.getByRole('button', { name: label, exact: true }).first(),
  toolsHeader: () => page.getByRole('button', { name: /TOOLS\s*\d+\s*\/\s*\d+/i }).first(),
  saveBtn: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true })).first(),
  cancelBtn: () => page.getByTestId('toolkit-cancel-button'),
  rawBtn: () => page.getByRole('button', { name: 'Raw Json' }),
  formBtn: () => page.getByRole('button', { name: 'Form' }),
  card: name => page.getByTestId('toolkit-card').filter({ hasText: name }).first(),
  testPane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  // credential tab
  cName: t => t.getByRole('textbox', { name: 'Name' }).first(),
  cToken: t => t.getByLabel('Token', { exact: true }),
  cSecretMode: t => t.getByRole('button', { name: 'Secret', exact: true }),
  cSecretCombo: t => t.locator('main').getByRole('combobox').last(),
  cSecretOption: (t, n) => t.getByRole('option', { name: n, exact: true }),
  cTest: t => t.getByTestId('credential-test-connection'),
  cSave: t => t.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true }),
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');

try {
await step(0, 'Preconditions: secret, repo and marker named in round.env', async () => {
  await note('fixtures (not created by this spec)', { repo: REPO, secret: SECRET, marker_file: MPATH, marker: MARKER });
  info('names for this run', { credential: CRED, toolkit: TK });
});

await step(1, 'Toolkits & Indexes → New toolkit → GitHub type', async () => {
  await openApp('toolkits/all', () => loc('addBtn').isVisible().catch(() => false).then(v => v || page.url().includes('/create')));
  if (!page.url().includes('/create')) await loc('addBtn').click();
  await loc('typeSearch').waitFor({ timeout: 20000 });
  await loc('typeSearch').fill('GitHub');
  await loc('githubTile').click();
  await loc('nameField').waitFor({ timeout: 20000 });
  const t = await mainText();
  await expect('the GitHub form shows Toolkit Name, Description, Github Configuration, Embedding Model, Repository and branches',
    ['Toolkit Name', 'Description', 'Github Configuration', 'Embedding Model', 'Repository', 'Active Branch'].every(x => t.includes(x)), t.slice(0, 400));
  await expect('a TOOLS section with a count is shown', /TOOLS\s*\d+\s*\/\s*\d+/i.test(t), (t.match(/TOOLS\s*\d+\s*\/\s*\d+/i) || ['none'])[0]);
});

await step(2, 'Credential menu → New private github credentials opens the credential form in a new tab', async () => {
  await loc('credCombo').click();
  await loc('credCreatePrivate').waitFor({ timeout: 15000 });
  await shot('2-menu');
  await expect('the menu offers "New private github credentials"', await loc('credCreatePrivate').isVisible(), 'create row');
  [credTab] = await Promise.all([page.context().waitForEvent('page', { timeout: 20000 }), loc('credCreatePrivate').click()]);
  await credTab.waitForLoadState();
  await loc('cTest', credTab).waitFor({ timeout: 30000 });
  await expect('a new tab opens the GitHub credential form', /\/credentials\/create-credential\/github/.test(credTab.url()), credTab.url());
});

await step(3, 'Create the credential in the new tab: token from a project secret, Test connection, Save', async () => {
  await credTab.bringToFront();
  await loc('cName', credTab).fill(CRED);
  await loc('cToken', credTab).check();
  await loc('cSecretMode', credTab).click();
  await loc('cSecretCombo', credTab).click();
  await loc('cSecretOption', credTab, SECRET).click({ timeout: 15000 });
  await loc('cTest', credTab).click();
  const ok = await poll(async () => (await credTab.locator('body').innerText()).match(/Connection successful|connected|success/i)?.[0] || '', Boolean, 45000);
  await credTab.screenshot({ path: `${OUT}/evidence/${J}-3-test.png` }).catch(() => {});
  await expect('Test connection reports success', !!ok, ok || (await credTab.locator('body').innerText()).slice(0, 300));
  await loc('cSave', credTab).click();
  const saved = await poll(async () => !/create-credential/.test(credTab.url()) || /saved|created/i.test(await credTab.locator('body').innerText()), Boolean, 30000);
  await credTab.screenshot({ path: `${OUT}/evidence/${J}-3-saved.png` }).catch(() => {});
  await expect('Save creates the credential', !!saved, credTab.url());
  await credTab.close(); await page.bringToFront();
});

await step(4, 'Back in the toolkit: pick the new credential, name, repository, two tools, Save', async () => {
  await loc('credRefresh').click(); await wait(2500);
  await loc('credCombo').click();
  await loc('credOption', CRED).waitFor({ timeout: 20000 });
  await shot('4-cred-list', page.getByRole('listbox'));
  const warn = await loc('credOption', CRED).getByTestId('credential-status-indicator').count();
  await expect('the new credential is offered and carries no warning', warn === 0, `warning icons: ${warn}`);
  await loc('credOption', CRED).click();
  await loc('nameField').fill(TK);
  await loc('repoField').fill(REPO);
  await loc('toolSearch').fill('Read file'); await loc('tool', 'Read file').click();
  await loc('toolSearch').fill('List branches'); await loc('tool', 'List branches in repo').click();
  await loc('toolSearch').fill('');
  const hdr = ((await mainText()).match(/TOOLS\s*\d+\s*\/\s*\d+/i) || ['none'])[0];
  await expect('the Tools header counts 2 selected', /TOOLS\s*2\s*\/\s*\d+/i.test(hdr), hdr);
  const [resp] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && /\/elitea_core\/tools\/prompt_lib\//.test(r.url()), { timeout: 30000 }).catch(() => null),
    loc('saveBtn').click(),
  ]);
  if (resp) { try { tkId = String((await resp.json()).id || ''); } catch {} }
  fixtures[TK] = { kind: 'toolkit', id: tkId || null };
  const opened = await poll(() => page.url(), u => /\/toolkits\/all\/\d+/.test(u), 30000);
  tkId = tkId || (opened.match(/\/toolkits\/all\/(\d+)/) || [])[1];
  fixtures[TK].id = tkId || null;
  await expect('the toolkit saves and its detail page opens', /\/toolkits\/all\/\d+/.test(opened), opened);
});

await step(5, 'Reopen it from the Toolkits list', async () => {
  await openApp('toolkits/all', () => loc('card', TK).isVisible());
  await expect('the card is in the list', await loc('card', TK).isVisible(), TK);
  await loc('card', TK).click();
  await poll(() => page.url(), u => /\/toolkits\/all\/\d+/.test(u), 20000);
  await loc('nameField').waitFor({ timeout: 20000 });
  await poll(async () => (await loc('nameField').inputValue()) === TK, Boolean, 20000);
  const t = await mainText();
  await expect('the same name comes back', (await loc('nameField').inputValue()) === TK, await loc('nameField').inputValue());
  await expect('the same credential comes back', t.includes(CRED), (t.match(/Github Configuration \*? ?(\S+)/) || [])[1] || t.slice(0, 200));
  await expect('the same repository comes back', (await loc('repoField').inputValue()) === REPO, await loc('repoField').inputValue());
  const hdr = ((await mainText()).match(/TOOLS\s*\d+\s*\/\s*\d+/i) || ['none'])[0];
  await expect('the same two tools are selected', /TOOLS\s*2\s*\/\s*\d+/i.test(hdr), hdr);
});

await step(6, 'Raw JSON shows the same configuration', async () => {
  await loc('rawBtn').click(); await wait(1500);
  const t = await mainText();
  await expect('the JSON has the name, repository, the credential and both tools',
    [TK, REPO, CRED, 'read_file', 'list_branches_in_repo'].every(x => t.includes(x)), t.slice(0, 500));
  await loc('formBtn').click(); await loc('descField').waitFor({ timeout: 15000 });
});

await step(7, 'Unsaved edit → Cancel reverts it', async () => {
  const before = await loc('descField').inputValue();
  await loc('descField').fill(DESC); await wait(500);
  await expect('Save becomes active while the form is dirty', await loc('saveBtn').isEnabled(), 'save enabled');
  await loc('cancelBtn').click(); await wait(800);
  await dismissConfirm(/^(Discard|Confirm|Yes|Leave|OK)$/);
  const after = await loc('descField').inputValue();
  await expect('Cancel reverts the description to the saved value', after === before, `before "${before}" · after "${after}"`);
});

await step(8, 'Test → Read file of the marker file → the marker comes back', async () => {
  const pane = loc('testPane');
  if (!(await pane.getByRole('combobox').first().isVisible().catch(() => false))) {
    await page.getByRole('button', { name: /^Test$|Test toolkit|Test settings/ }).first().click().catch(() => {});
  }
  await pane.getByRole('combobox').first().click();
  await page.getByRole('option', { name: /read file$/i }).first().click();
  const fp = pane.getByLabel(/File ?path/i).first();
  await fp.fill(MPATH);
  const br = pane.getByLabel(/Branch/i).first();
  if (await br.isVisible().catch(() => false)) await br.fill('main');
  await pane.getByRole('button', { name: /run tool|run test/i }).first().click();
  const res = pane.getByTestId('test-tool-result');
  const txt = await poll(async () => (await res.innerText().catch(() => '')), t => t.includes(MARKER) || /error|failed/i.test(t), 90000, 1500);
  await shot('8-result', res);
  await expect(`the result shows "Marker: ${MARKER}"`, (txt || '').includes(MARKER), (txt || '').slice(0, 400));
});
} finally {
  // cleanup: the toolkit and the credential this run created (secret and repo file stay: shared preconditions)
  if (credTab && !credTab.isClosed()) await credTab.close().catch(() => {});
  if (tkId) info('cleanup toolkit', (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).status);
  const cl = await api('GET', `/configurations/configurations/${PID}?limit=500`);
  const cr = (cl.json?.rows || cl.json?.items || []).find(r => (r.elitea_title || '').trim() === CRED);
  if (cr) { fixtures[CRED] = { kind: 'credential', id: String(cr.id) }; info('cleanup credential', (await api('DELETE', `/configurations/configuration/${PID}/${cr.id}`)).status); }
}
