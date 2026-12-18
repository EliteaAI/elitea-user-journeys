// UJ-TOOLKIT-008 — Find answers in the indexed data, from tools and from an agent · journey doc journeys/toolkit/UJ-TOOLKIT-008-index-search.md · run: ./run.sh UJ-TOOLKIT-008
// SPEC j8-index-search — Find answers in the indexed data: the 3 search tools on 2 indexes, an agent answers from the index, remove an index
// Journey:  JOURNEYS.md J8 (UJ-TOOLKIT-008) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 8            (from the round folder; the browser session must be logged in)
// Needs:    SPEC_VARS REPO, CRED_SECRET; GitHub branch qa5-tk-j7 with qa5-tk-idx/ (alpha.md, beta.md, gamma.txt); an embedding model
// Fixtures: seeded via API: credential, a GitHub toolkit with index + search tools; 2 indexes made in the UI (all files, *.md); an agent
//           with search_index/stepback_* only (not index_data). Kept (test data).
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j8'), AG = fresh('qa5-tk-j8-ag');
const IDX_ALL = `qa5a${RUN}`.slice(0, 32), IDX_MD = `qa5m${RUN}`.slice(0, 32);
const BR = 'qa5-tk-j7';
const GAMMA = 'QA5-TK-7-GAMMA';
let credId, tkId, agId, ALPHA;
page.on('dialog', d => d.accept().catch(() => {}));
const vis = async l => l.isVisible().catch(() => false);

var L = {   // var: see the template note
  indexesTab: () => page.getByRole('tab', { name: 'Indexes' }),
  addIndex: () => page.getByRole('button', { name: 'Add index' }).first(),
  name: () => page.getByRole('textbox', { name: 'Index Name' }),
  branch: () => page.getByRole('textbox', { name: 'Branch' }),
  editorOf: label => page.locator('main').getByText(label, { exact: true }).locator('xpath=following::*[contains(@class,"cm-content") or contains(@class,"view-lines") or @contenteditable="true"][1]').first(),
  indexBtn: () => page.getByRole('button', { name: 'Index', exact: true }),
  card: name => page.getByText(name, { exact: true }).first(),
  counter: name => page.locator('main').locator(`xpath=(.//*[normalize-space(text())="${name}"])[1]/ancestor::*[.//*[@aria-label="reindexed / total indexed"]][1]`).getByLabel('reindexed / total indexed').first(),
  skipped: name => page.locator('main').locator(`xpath=(.//*[normalize-space(text())="${name}"])[1]/ancestor::*[.//*[@aria-label="total skipped during indexing"]][1]`).getByLabel('total skipped during indexing').first(),
  toggler: tab => page.getByRole('group', { name: 'Edit Index Toggler' }).getByRole('button', { name: tab }),
  reindexBtn: () => page.getByRole('button', { name: 'Reindex', exact: true }).first(),
  reindexDlg: () => page.getByRole('dialog').filter({ hasText: /Reindex confirmation/ }),
  summary: () => page.getByTestId('indexing-report-summary').first(),
  query: () => page.getByRole('textbox', { name: 'Query' }),
  toolCombo: () => page.getByRole('combobox').filter({ hasText: /Search Index|Stepback/ }).first(),
  deleteBtn: () => page.getByRole('button', { name: 'Delete', exact: true }).first(),
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
async function setJson(label, value) {
  const ed = loc('editorOf', label);
  await ed.click();
  await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.press('Delete');
  await page.keyboard.insertText(value);
  await wait(400);
}
async function waitDone(ms = 240000) { await poll(() => pageText(/In Progress/), n => n === 0, ms, 2000); await wait(2000); }
async function openIndexes() { await openApp(`toolkits/all/${tkId}`, loc('indexesTab')); await loc('indexesTab').click(); await wait(1500); }
async function createIndex(name, { whitelist } = {}) {
  await loc('addIndex').click();
  await loc('name').waitFor({ timeout: 20000 });
  await loc('name').fill(name);
  await loc('branch').fill(BR);
  await setJson('Whitelist', JSON.stringify(whitelist || ['qa5-tk-idx/*']));
  await shot(`form-${name}`);
  await loc('indexBtn').click({ timeout: 15000 });
  await waitText(/In Progress/, 30000).catch(() => info(`In Progress not caught for ${name} (fast run)`));
  await waitDone();
}
const counts = async name => ({ total: (await loc('counter', name).innerText().catch(() => '')).replace(/\s+/g, ' '), skipped: (await loc('skipped', name).innerText().catch(() => '')).trim() });
const indexed = c => Number((c.total.match(/\/\s*(\d+)/) || [])[1] ?? -1);

async function search(name, q) {
  await loc('card', name).click(); await loc('query').waitFor({ timeout: 20000 });
  const before = await page.getByTestId('chat-message-item').count();
  await loc('query').fill(q);
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(() => page.getByTestId('chat-message-item').count(), n => n > before + 1, 90000, 1000).catch(() => {});
  await wait(4000);
  return (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
}

async function runTool(name, tool, q) {
  await openIndexes();   // a fresh page per run: reusing the panel ran the query on the previous index state
  await loc('card', name).click(); await wait(1500);
  await loc('toggler', 'Run').click().catch(() => {}); await wait(800);
  await loc('toolCombo').click(); await page.getByRole('option', { name: tool, exact: true }).click(); await wait(800);
  await loc('query').waitFor({ timeout: 20000 });
  const before = await page.getByTestId('chat-message-item').count();
  const prev = await page.getByTestId('chat-message-item').last().evaluate(e => e.textContent).catch(() => '');
  await loc('query').fill(q);
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(() => page.getByTestId('chat-message-item').count(), n => n > before + 1, 120000, 1000).catch(() => {});
  // wait for a new, finished result: the last item differs from the one before the run and stops growing
  let last = '';
  await poll(async () => { const t = await page.getByTestId('chat-message-item').last().evaluate(e => e.textContent).catch(() => ''); const done = t.length > 60 && t !== prev && t === last; last = t; return done; }, Boolean, 90000, 2000).catch(() => {});
  await wait(3000);
  return (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
}
const allTools = ['index_data', 'list_indexes', 'search_index', 'stepback_search_index', 'stepback_summary_index', 'remove_index', 'read_file'];

try {
await step(0, 'Seed (API): credential, GitHub toolkit with index and search tools on branch qa5-tk-j7; read the live alpha marker', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: BR, base_branch: 'main', embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'list_indexes', 'search_index', 'stepback_search_index', 'stepback_summary_index', 'remove_index', 'read_file'] } });
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  const rf = await api('POST', `/elitea_core/test_tool/prompt_lib/${PID}/${tkId}`, { tool_name: 'read_file', tool_params: { file_path: 'qa5-tk-idx/alpha.md', branch: BR } });
  ALPHA = (String(rf.json?.result || '').match(/Ref: (\S+)/) || [])[1];
  info('alpha.md marker on the branch', ALPHA);
  await expect('credential, toolkit and alpha marker', c.status < 300 && t.status < 300 && !!ALPHA, `${c.status}/${t.status}/${ALPHA}`);
});

await step(1, `Indexes: "${IDX_ALL}" (qa5-tk-idx/*) and "${IDX_MD}" (qa5-tk-idx/*.md)`, async () => {
  await openIndexes();
  await createIndex(IDX_ALL, { whitelist: ['qa5-tk-idx/*'] });
  await openIndexes();
  await createIndex(IDX_MD, { whitelist: ['qa5-tk-idx/*.md'] });
  await openIndexes();
  const a = await counts(IDX_ALL), m = await counts(IDX_MD);
  await shot('1-indexes');
  await expect('the two indexes count 3 and 2 documents', indexed(a) === 3 && indexed(m) === 2, `${a.total} · ${m.total}`);
});

const stepbackOf = t => /Stepback/.test(t);
const TOOLS = ['Search Index', 'Stepback Search Index', 'Stepback Summary Index'];
let n = 2;
for (const tool of TOOLS) {
  await step(n++, `${tool} on both indexes: alpha's marker found; the *.md index does not return gamma.txt`, async () => {
    const ra = await runTool(IDX_ALL, tool, `alpha notes ${ALPHA}`);
    await shot(`${n - 1}-all`, page.getByTestId('chat-message-item').last());
    const rg = await runTool(IDX_ALL, tool, `gamma plain text ${GAMMA}`);
    const rgFull = await page.getByTestId('chat-message-item').last().evaluate(e => e.textContent).catch(() => rg);
    info(`${tool}: index shown in the panel for the gamma run`, await page.locator('main').getByText(/^qa5[am]\d+$/).allInnerTexts().catch(() => []));
    const rgApi = stepbackOf(tool) ? '' : JSON.stringify((await api('POST', `/elitea_core/test_tool/prompt_lib/${PID}/${tkId}`, { tool_name: 'search_index', tool_params: { query: `gamma plain text ${GAMMA}`, index_name: IDX_ALL } })).json).match(/qa5-tk-idx\/gamma\.txt/g)?.length || 0;
    info(`${tool}: gamma.txt hits in the same search over the API`, rgApi);
    const rm0 = await runTool(IDX_MD, tool, `gamma plain text ${GAMMA}`);
    const rm = await page.getByTestId('chat-message-item').last().evaluate(e => e.textContent).catch(() => rm0);
    await shot(`${n - 1}-md`, page.getByTestId('chat-message-item').last());
    const stepback = /Stepback/.test(tool);
    const tag = stepback ? { defect: 'D6' } : {};
    await expect(`${tool}: the all-files index returns alpha.md / its marker`, stepback ? /alpha/i.test(ra) : ra.includes(ALPHA), ra.slice(0, 300), tag);
    await expect(`${tool}: the all-files index can return gamma.txt`, /gamma\.txt|QA5-TK-7-GAMMA/i.test(rgFull), (rgFull.match(/qa5-tk-idx\/\w+\.\w+/g) || [rg.slice(0, 200)]).join(' · '), tag);
    await expect(`${tool}: the *.md index never returns gamma.txt`, !/qa5-tk-idx\/gamma\.txt|QA5-TK-7-GAMMA/i.test(rm.split('## Explanation')[0]), (rm.match(/qa5-tk-idx\/\w+\.\w+/g) || [rm.slice(0, 200)]).join(' · '));
  });
}

await step(5, 'An agent with a search-only toolkit (no Index data) answers from the index in chat', async () => {
  // the plan: the chat agent's toolkit must not have Index data (D19 in an earlier round)
  const g = (await api('GET', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).json;
  const pu = await api('PUT', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { name: g.name, description: g.description || '', type: g.type, settings: { ...g.settings, selected_tools: ['search_index', 'stepback_search_index', 'stepback_summary_index'] } });
  info('the toolkit keeps only the search tools for the agent (Index data off)', pu.status);
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 J8', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: `Answer from the index with search_index. The index name is ${IDX_ALL}. Quote Ref lines exactly.` }] });
  agId = String(a.json.id); fixtures[AG] = { kind: 'agent', id: agId };
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { entity_id: Number(agId), entity_version_id: Number(a.json.version_details.id), entity_type: 'agent', has_relation: true });
  await chatWithAgent(agId);
  await send(`Search the index ${IDX_ALL} for "alpha notes" and quote the Ref line of qa5-tk-idx/alpha.md exactly.`);
  const r = await waitReply(new RegExp(ALPHA + '|refused|error|cannot', 'i'), 180000).catch(() => lastReply());
  const m = await lastMessage();
  const txt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('5-agent', m);
  await expect('the agent reply quotes the alpha marker from the index', (r.text || '').includes(ALPHA), (r.text || '').slice(0, 300));
  info('tool calls seen in the reply', (txt.match(/search_index|stepback_\w+|index_data/g) || []));
});

await step(6, `Delete "${IDX_MD}": it leaves the Indexes panel; "${IDX_ALL}" stays`, async () => {
  const g = (await api('GET', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).json;   // Delete needs the Remove index tool (step 5 turned it off)
  await api('PUT', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { name: g.name, description: g.description || '', type: g.type, settings: { ...g.settings, selected_tools: allTools } });
  await openIndexes();
  await loc('card', IDX_MD).click(); await wait(1200);
  info('Delete is enabled with Remove index on', await loc('deleteBtn').isEnabled().catch(() => false));
  await loc('deleteBtn').click(); await wait(800);
  const dlg = page.getByRole('dialog');
  if (await dlg.count()) {
    // the confirmation asks for the index name before Delete is enabled
    await dlg.first().getByRole('textbox').first().fill(IDX_MD).catch(() => {});
    await wait(500);
    await shot('6-confirm', dlg.first());
    await dlg.getByRole('button', { name: /^(Delete|Confirm|Yes)$/ }).first().click();
  }
  await wait(4000);
  await openIndexes();
  const t = await mainText();
  await shot('6-after');
  await expect('the deleted index is gone and the other stays', !t.includes(IDX_MD) && t.includes(IDX_ALL), t.slice(0, 200));
  const li = await api('GET', `/elitea_core/index_meta/prompt_lib/${PID}/${tkId}`);
  info('index_meta after delete', JSON.stringify(li.json).match(/qa5[am]\d+/g));
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId, agent: agId });
}
