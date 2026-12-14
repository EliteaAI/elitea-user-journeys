// UJ-TOOLKIT-003 — Give an agent the toolkit and get real data in chat · journey doc journeys/toolkit/UJ-TOOLKIT-003-agent-chat.md · run: ./run.sh UJ-TOOLKIT-003
// SPEC j3-agent-chat — Give an agent the toolkit and get real data in chat (pick existing + Create new round trip)
// Journey:  JOURNEYS.md J3 (UJ-TOOLKIT-003) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    the same SPEC_VARS as J1 (REPO, CRED_SECRET, MARKER_PATH, MARKER) in round.env; a chat model (project default)
// Fixtures: seeded via API, fresh per run: a GitHub credential (token = {{secret.CRED_SECRET}}), a GitHub toolkit with
//           read_file + list_branches_in_repo, an agent with no tools. All (and the toolkit made by Create new) deleted in finally.
// Known:    D2 — Create new from the agent's Tools does not return to the agent and does not attach the new toolkit
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
const MPATH = V.MARKER_PATH || 'qa5-tk/marker.md', MARKER = V.MARKER || 'QA5-TK-4101';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j3'), TK2 = fresh('qa5-tk-j3-new'), AG = fresh('qa5-tk-j3-ag');
let credId, tkId, tk2Id, agId;

var L = {   // var: see the template note
  addToolkit: () => page.getByTestId('agent-add-toolkit-button'),
  menu: () => page.locator('.MuiMenu-paper').first(),
  menuSearch: () => page.getByPlaceholder(/Search toolkits/),
  menuItem: name => page.getByRole('menuitem', { name: new RegExp(name) }),
  createNew: () => page.getByRole('menuitem', { name: /Create new/ }).first(),
  card: name => page.getByTestId('agent-toolkit-card').filter({ hasText: name }),
  typeSearch: () => page.getByPlaceholder('Search toolkits'),
  githubTile: () => page.getByRole('button', { name: 'GitHub', exact: true }).first(),
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  credCombo: () => page.getByRole('combobox').filter({ hasText: /github|^​?$/i }).first(),
  credOption: name => page.getByRole('option', { name: new RegExp(`^${name}`) }).first(),
  repoField: () => page.getByRole('textbox', { name: /Repository/ }),
  toolSearch: () => page.getByTestId('tool-group-search'),
  tool: label => page.getByRole('button', { name: label, exact: true }).first(),
  saveBtn: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true })).first(),
  thought: () => page.getByTestId('chat-answer-thought-accordion').last(),
};

async function pickFromMenu(name) {
  await loc('addToolkit').click();
  await loc('menu').waitFor({ timeout: 15000 });
  if (await loc('menuSearch').count()) await loc('menuSearch').fill(name);
  await poll(async () => { const n = await loc('menuItem', name).count(); if (!n) await loc('menu').evaluate(e => { e.scrollTop = e.scrollHeight; }).catch(() => {}); return n; }, n => n > 0, 40000, 1000);
}

try {
await step(0, 'Seed (API): credential, GitHub toolkit with Read file + List branches, agent without tools', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false,
    data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  if (c.status >= 300) throw new Error(`fixture credential: HTTP ${c.status}`);
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: {
    github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: 'main', base_branch: 'main',
    selected_tools: ['read_file', 'list_branches_in_repo'] } });
  if (t.status >= 300) throw new Error(`fixture toolkit: HTTP ${t.status}`);
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 toolkit journey J3', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a concise assistant. Use your GitHub tools to read files when asked.' }] });
  if (a.status >= 300) throw new Error(`fixture agent: HTTP ${a.status}`);
  agId = String(a.json.id); fixtures[AG] = { kind: 'agent', id: agId };
  await note('fixtures (seeded via API)', { credential: CRED, toolkit: TK, agent: AG, repo: REPO });
});

await step(1, 'Agent to Tools to + Toolkit lists Create new and the project toolkits; pick the seeded one', async () => {
  await openApp(`agents/all/${agId}`, loc('addToolkit'));
  await pickFromMenu(TK);
  const txt = await loc('menu').innerText();
  await shot('1-menu', loc('menu'));
  await expect('the picker offers "Create new" and the seeded toolkit', /Create new/.test(txt) && txt.includes(TK), txt.replace(/\s+/g, ' ').slice(0, 300));
  const [resp] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'PATCH' && /\/elitea_core\/tool\/prompt_lib\/\d+\/\d+$/.test(new URL(r.url()).pathname), { timeout: 45000 }).catch(() => null),
    loc('menuItem', TK).first().click(),
  ]);
  await loc('card', TK).waitFor({ timeout: 30000 });
  await expect('the toolkit card appears in the agent Tools', await loc('card', TK).isVisible(), `attach ${resp ? resp.status() : 'no PATCH seen'}`);
});

await step(2, 'Reload: the attached toolkit is still on the agent', async () => {
  await page.reload({ waitUntil: 'domcontentloaded' });
  await loc('addToolkit').waitFor({ timeout: 30000 });
  const ok = await poll(() => loc('card', TK).isVisible().catch(() => false), Boolean, 30000);
  await shot('2-reloaded');
  await expect('the card survives a reload', !!ok, TK);
});

await step(3, 'Chat with the agent: ask for the marker line to the reply has it and shows the tool call', async () => {
  await chatWithAgent(agId);
  await send(`Read the file ${MPATH} from the repository and tell me the Marker line exactly.`);
  const r = await waitReply(new RegExp(MARKER + '|error|refused|cannot', 'i'), 150000).catch(() => lastReply());
  await shot('3-reply', await lastMessage());
  await expect(`the reply contains "Marker: ${MARKER}"`, (r?.text || '').includes(MARKER), (r?.text || '').slice(0, 300));
  if (await loc('thought').count()) { await loc('thought').getByRole('button').first().click().catch(() => {}); await wait(1500); }
  const msg = (await (await lastMessage()).innerText()).replace(/\s+/g, ' ');
  await shot('3-tool-call', await lastMessage());
  await expect('the reply shows the tool call (read_file of the toolkit)', /read[_ ]file/i.test(msg), msg.slice(0, 400));
  const goal = (msg.match(/Goal:\s*(.{0,160})/) || [])[1] || '';
  info('the reply header "Goal" line (the prompt was in English)', goal || 'no Goal line');
});

await step(4, 'Agent to + Toolkit to Create new to GitHub to name, credential, repo, Read file to Save', async () => {
  await openApp(`agents/all/${agId}`, loc('addToolkit'));
  await loc('addToolkit').click();
  await loc('createNew').click();
  await poll(() => page.url(), u => /\/toolkits\/create/.test(u), 20000);
  await expect('Create new opens the toolkit creation page with a return link to the agent',
    /\/toolkits\/create/.test(page.url()) && /return_url=/.test(page.url()), page.url().replace(BASE, ''));
  await loc('typeSearch').fill('GitHub'); await loc('githubTile').click();
  await loc('nameField').waitFor({ timeout: 20000 });
  await loc('nameField').fill(TK2);
  const pre = (await page.locator('main').innerText()).includes(CRED);   // the form may preselect the newest credential
  if (!pre) { await page.getByRole('combobox').filter({ hasText: /qa5-tk-cred|github|^​?$/i }).first().click(); await loc('credOption', CRED).click({ timeout: 20000 }); }
  await loc('repoField').fill(REPO);
  await loc('toolSearch').fill('Read file'); await loc('tool', 'Read file').click(); await loc('toolSearch').fill('');
  const [resp] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && /\/elitea_core\/tools\/prompt_lib\//.test(r.url()), { timeout: 30000 }).catch(() => null),
    loc('saveBtn').click(),
  ]);
  if (resp) { try { tk2Id = String((await resp.json()).id || ''); } catch {} }
  if (tk2Id) fixtures[TK2] = { kind: 'toolkit', id: tk2Id };
  await wait(5000);
  await shot('4-after-save');
  await expect('the new toolkit is saved', !!tk2Id, resp ? `POST ${resp.status()}` : 'no POST seen');
});

await step(5, 'After Save the user is back on the agent and the new toolkit is attached', async () => {
  const url = page.url().replace(BASE, '');
  const back = new RegExp(`/agents/[^/]+/${agId}`).test(url);
  await expect('Save returns to the agent editor (old app: back to the agent, destTab=Configuration)', back, url, { defect: 'D2' });
  if (!back) await openApp(`agents/all/${agId}`, loc('addToolkit'));
  const attached = await poll(() => loc('card', TK2).isVisible().catch(() => false), Boolean, 15000);
  await shot('5-agent');
  await expect('the new toolkit is attached to the agent (old app: attached on return)', !!attached,
    (await page.getByTestId('agent-toolkit-card').allInnerTexts()).map(s => s.replace(/\s+/g, ' ')).join(' · '), { defect: 'D2' });
});
} finally {
  if (agId) info('cleanup agent', (await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agId}`)).status);
  if (!tk2Id) {
    const l = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=200`);
    tk2Id = String(((l.json?.rows || []).find(r => r.name === TK2) || {}).id || '') || undefined;
  }
  for (const id of [tk2Id, tkId]) if (id) info('cleanup toolkit ' + id, (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${id}`)).status);
  if (credId) info('cleanup credential', (await api('DELETE', `/configurations/configuration/${PID}/${credId}`)).status);
}
