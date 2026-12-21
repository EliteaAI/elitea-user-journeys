// UJ-TOOLKIT-004 — Use a toolkit in chat without an agent · journey doc journeys/toolkit/UJ-TOOLKIT-004-chat-toolkit.md · run: ./run.sh UJ-TOOLKIT-004
// SPEC j4-chat-toolkit — Use a toolkit in chat without an agent (chat + → Toolkits → Create Toolkit, then ask)
// Journey:  JOURNEYS.md J4 (UJ-TOOLKIT-004) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 4            (from the round folder; the browser session must be logged in)
// Needs:    SPEC_VARS REPO, CRED_SECRET, MARKER_PATH, MARKER (as J1); a chat model (project default)
// Fixtures: a GitHub credential (token = {{secret.CRED_SECRET}}) seeded via API; the toolkit is made in the chat UI. Kept (test data).
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
const MPATH = V.MARKER_PATH || 'qa5-tk/marker.md', MARKER = V.MARKER || 'QA5-TK-4101';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j4');
let credId, tkId, convUrl;

var L = {   // var: see the template note
  plus: () => page.getByTestId('plus-menu-button'),
  toolkitsItem: () => page.getByRole('menuitem', { name: /^Toolkits/ }).first(),
  createItem: () => page.getByText('Create Toolkit', { exact: true }).locator('visible=true').last(),
  editor: () => page.getByText('New Toolkit', { exact: true }).first(),
  githubTile: () => page.getByRole('button', { name: 'GitHub', exact: true }).last(),
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }).last(),
  repoField: () => page.getByRole('textbox', { name: /Repository/ }).last(),
  toolSearch: () => page.getByTestId('tool-group-search').last(),
  tool: label => page.getByRole('button', { name: label, exact: true }).last(),
  createBtn: () => page.getByRole('button', { name: 'Create', exact: true }).last(),
  participants: () => page.getByTestId('chat-participants-badge-button').or(page.getByRole('button', { name: /participants/i })).first(),
  thought: () => page.getByTestId('chat-answer-thought-accordion').last(),
};
let leaveDialogs = 0;   // a 'leave page?' (beforeunload) dialog blocks the run; accept it and count it
page.on('dialog', d => { leaveDialogs++; d.accept().catch(() => {}); });
const bodyText = async () => (await page.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ');

try {
await step(0, 'Seed (API): a GitHub credential from the project secret', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false,
    data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  if (c.status >= 300) throw new Error(`fixture credential: HTTP ${c.status}`);
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  await expect('credential exists', true, c.status);
});

await step(1, 'New chat to + to Toolkits: the menu offers Create Toolkit', async () => {
  await newChat();
  await loc('plus').click();
  await loc('toolkitsItem').hover(); await wait(800);
  if (!(await loc('createItem').isVisible().catch(() => false))) { await loc('toolkitsItem').click().catch(() => {}); await wait(1200); }
  await loc('createItem').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  await shot('1-menu');
  const offered = await loc('createItem').isVisible().catch(() => false);
  await expect('Create Toolkit is offered under + to Toolkits', offered, 'Create Toolkit');
  if (!offered) throw new Error('Create Toolkit not visible');
});

await step(2, 'Create Toolkit to GitHub to name, credential, repository, Read file to Create (side editor)', async () => {
  await loc('createItem').click();
  await loc('editor').waitFor({ timeout: 20000 });
  await shot('2-editor');
  await expect('a "New Toolkit" side editor opens and the page stays on the chat', /\/chat/.test(page.url()), page.url().replace(BASE, ''));
  await loc('githubTile').click();
  await loc('nameField').waitFor({ timeout: 20000 });
  await loc('nameField').fill(TK);
  await wait(3000);
  const credField = page.getByText(/^Github Configuration|^Credential/i).locator('visible=true');
  info('credential-like texts', await credField.allInnerTexts());
  const hasCred = (await credField.count()) > 0;
  await expect('the side editor offers the GitHub credential field (the full-page form and the old chat editor have it)', hasCred,
    hasCred ? 'shown' : 'no credential field: Toolkit Name, Description, Embedding Model, Active/Base Branch, Repository, TOOLS', { defect: 'D5' });
  if (hasCred && !(await bodyText()).includes(CRED)) {
    await page.getByRole('combobox').filter({ hasText: /qa5-tk-cred|github|^​?$/i }).last().click();
    await page.getByRole('option', { name: new RegExp(`^${CRED}`) }).first().click({ timeout: 20000 });
  }
  await loc('repoField').fill(REPO);
  if (await loc('toolSearch').count()) { await loc('toolSearch').fill('Read file'); await loc('tool', 'Read file').click(); await loc('toolSearch').fill(''); }
  else info('no tool search in the side editor', true);
  await shot('2-form');
  const posts = [];
  const onResp = r => { if (r.request().method() === 'POST' && /\/elitea_core\/tools\/prompt_lib\//.test(r.url())) posts.push(r.status()); };
  page.on('response', onResp);
  await loc('createBtn').click();
  await wait(6000);
  page.off('response', onResp);
  await shot('2-created');
  const stillOpen = await loc('editor').isVisible().catch(() => false);
  const errs = await page.locator('.Mui-error:visible, [role=alert]:visible').allInnerTexts().catch(() => []);
  info('after Create: POSTs, editor open, visible errors', { posts, stillOpen, errs });
  await expect('Create saves the toolkit (old app: created and added to the chat)', posts.some(x => x < 300), `POSTs ${JSON.stringify(posts)}; editor open ${stillOpen}; errors ${JSON.stringify(errs)}`, { defect: 'D5' });
  if (stillOpen) {
    await page.getByRole('button', { name: 'Discard' }).last().click().catch(() => {}); await wait(800);
    await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click().catch(() => {}); await wait(800);
  }
  // workaround for the chat part (D5): the same toolkit made over the API, then switched on from + to Toolkits.
  // Only when Create did not save it: a second toolkit with the same name makes the + list ambiguous.
  const createSaved = posts.some(x => x < 300);
  info('Create saved the toolkit, no API workaround needed', createSaved);
  if (!createSaved) {
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: 'main', base_branch: 'main', selected_tools: ['read_file'] } });
    tkId = String(t.json?.id || ''); if (tkId) fixtures[TK] = { kind: 'toolkit', id: tkId };
    info('workaround toolkit (API)', t.status);
  }
});

await step(3, 'Switch the toolkit on from + to Toolkits: it becomes a participant of the chat', async () => {
  // The toolkit editor stays "dirty" after Create, so the full page load inside newChat() raises a native "leave page?"
  // dialog. The CLI run-code aborts on a pending native dialog (FAIL, truncated error, script keeps running unseen).
  // Neutralise beforeunload (a listener-order trick does not work: the app's listener runs first).
  await page.evaluate(() => {
    const pd = Event.prototype.preventDefault;
    Event.prototype.preventDefault = function () { if (this.type === 'beforeunload') return; return pd.apply(this, arguments); };
    try { Object.defineProperty(BeforeUnloadEvent.prototype, 'returnValue', { configurable: true, get() { return ''; }, set() {} }); } catch (e) {}
    window.onbeforeunload = null;
  }).catch(() => {});
  await newChat();   // the + list is loaded with the page; reopen so the new toolkit is listed
  await loc('plus').click();
  await loc('toolkitsItem').hover(); await wait(800);
  const sub = page.getByPlaceholder('Search...').locator('visible=true').last();
  if (await sub.count()) await sub.fill(TK);
  await wait(1500);
  const row = page.getByText(TK, { exact: true }).locator('visible=true').last();
  await row.click({ timeout: 15000 });
  await wait(1500);
  await shot('3-switch');
  await page.keyboard.press('Escape'); await wait(500);
  // the + menu stays open after Escape: close it with a click in the chat header area (not at the bottom left: that is the account menu)
  if (await loc('toolkitsItem').isVisible().catch(() => false)) { await page.locator('body').click({ position: { x: 900, y: 150 } }); await wait(500); }
  await wait(1000);
  info('+ menu closed', !(await loc('toolkitsItem').isVisible().catch(() => false)));
  // the participants live in the side panel, closed by default in the new app (old app: a button with a count badge)
  const showPanel = page.getByRole('button', { name: 'Show side panel' });
  if (await showPanel.isVisible().catch(() => false)) { await showPanel.click(); await wait(1000); }
  const t = await bodyText();
  await shot('3-participants');
  await expect('the chat lists the toolkit as a participant', t.includes(TK), t.slice(0, 200));
});

await step(4, 'Ask in the chat: the reply reads the file through the toolkit', async () => {
  await send(`Use the GitHub toolkit to read the file ${MPATH} on branch main and quote its Marker line exactly.`);
  const r = await waitReply(new RegExp(MARKER + '|error|refused|cannot', 'i'), 150000).catch(() => lastReply());
  convUrl = page.url();
  if (await loc('thought').count()) { await loc('thought').getByRole('button').first().click().catch(() => {}); await wait(1500); }
  const m = await lastMessage();
  const txt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('4-reply', m);
  await expect('the reply has the marker', (r.text || '').includes(MARKER), (r.text || '').slice(0, 300));
  await expect('the run shows the toolkit tool call (read_file)', /read_file|Read file/i.test(txt), txt.slice(0, 300));
});

await step(5, 'Reload: the toolkit is still a participant of the conversation', async () => {
  const d0 = leaveDialogs;
  await page.reload(); await wait(5000);
  info('a "leave page?" dialog came up on reload after Create', leaveDialogs > d0);
  const showPanel = page.getByRole('button', { name: 'Show side panel' });
  if (await showPanel.isVisible().catch(() => false)) { await showPanel.click(); await wait(1000); }
  const t = await bodyText();
  await shot('5-reload');
  await expect('after reload the chat still lists the toolkit', t.includes(TK), page.url().replace(BASE, ''));
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId });
}
