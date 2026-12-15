// UJ-TOOLKIT-007 — Turn a toolkit's data into an index and keep it fresh · journey doc journeys/toolkit/UJ-TOOLKIT-007-index-reindex.md · run: ./run.sh UJ-TOOLKIT-007
// SPEC j7-index-reindex — Turn a toolkit's data into an index, keep it fresh: 2 indexes with different configs, reindex
// Journey:  JOURNEYS.md J7 (UJ-TOOLKIT-007) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 7            (from the round folder). The source change (v1 to v2) is made by an agent with the GitHub
//                                 update_file tool in chat (the Test route is read-only); step 0 resets alpha.md to v1 the same way
// Needs:    SPEC_VARS REPO + CRED_SECRET (as J1); the repo folder qa5-tk-idx/ with alpha.md, beta.md, gamma.txt; an embedding
//           model text-embedding-3-small and PgVector in the project
// Fixtures: API: a GitHub credential and a GitHub toolkit with the index tools. The indexes are the journey (UI).
// Known:    none
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j7');
const IDX_ALL = `qa5all${RUN}`.slice(0, 32), IDX_MD = `qa5md${RUN}`.slice(0, 32);
const ALPHA_V1 = `QA5-TK-7-${RUN}-v1`, ALPHA_V2 = `QA5-TK-7-${RUN}-v2`;
let agId, edId;
const BR = 'qa5-tk-j7';   // work branch made from main once (the toolkit refuses commits to main); the indexes read it
let tkId, credId;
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
const readAlpha = async () => String((await api('POST', `/elitea_core/test_tool/prompt_lib/${PID}/${tkId}`, { tool_name: 'read_file', tool_params: { file_path: 'qa5-tk-idx/alpha.md', branch: BR } })).json?.result || '');
async function setAlpha(_old, marker) {
  const cur = await readAlpha();
  const old = (cur.match(/Ref: (\S+)/) || [])[1];
  if (old === marker) return true;
  await chatWithAgent(agId);
  await send(`Call update_file once for qa5-tk-idx/alpha.md on branch ${BR} and replace the text "Ref: ${old}" with "Ref: ${marker}". Then tell me what the tool returned.`);
  await waitReply(null, 150000).catch(() => {});
  return (await poll(readAlpha, t => t.includes(marker), 60000, 4000)).includes(marker);   // poll returns the last value on timeout
}
async function search(name, q) {
  await loc('card', name).click(); await loc('query').waitFor({ timeout: 20000 });
  const before = await page.getByTestId('chat-message-item').count();
  await loc('query').fill(q);
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(() => page.getByTestId('chat-message-item').count(), n => n > before + 1, 90000, 1000).catch(() => {});
  await wait(4000);
  return (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
}

try {
await step(0, 'Seed (API): GitHub credential + toolkit with index_data, search tools, embedding model', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  credId = String(c.json.id);
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: BR, base_branch: 'main', embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'list_indexes', 'search_index', 'stepback_search_index', 'stepback_summary_index', 'remove_index', 'read_file'] } });
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId }; fixtures[CRED] = { kind: 'credential', id: credId };
  // an editor toolkit + agent that writes alpha.md (update_file is not sensitive in the policy)
  edId = String((await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: fresh('qa5-tk-j7-ed'), settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: BR, base_branch: 'main', selected_tools: ['update_file'] } })).json.id);
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: fresh('qa5-tk-j7-ag'), description: 'QA5 J7 source editor', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You edit files in the GitHub repository with update_file, exactly as asked. update_file takes file_query: the file path on the first line, then OLD <<<< old text >>>> OLD and NEW <<<< new text >>>> NEW. Answer briefly with what the tool returned.' }] });
  agId = String(a.json.id);
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${edId}`, { entity_id: Number(agId), entity_version_id: Number(a.json.version_details.id), entity_type: 'agent', has_relation: true });
  const ok = await setAlpha(/QA5-TK-7-[A-Za-z0-9-]+/, ALPHA_V1);
  info('alpha.md reset to v1 through the agent', ok);
  await note('fixtures', { toolkit: TK, repo: REPO, folder: 'qa5-tk-idx/ (alpha.md, beta.md, gamma.txt)', indexes: [IDX_ALL, IDX_MD] });
  await expect('credential and toolkit exist', c.status < 300 && t.status < 300, `${c.status}/${t.status}`);
});

await step(1, `Index 1 "${IDX_ALL}": branch ${BR}, whitelist qa5-tk-idx/* (all 3 files)`, async () => {
  await openIndexes();
  await createIndex(IDX_ALL, { whitelist: ['qa5-tk-idx/*'] });
  const c = await counts(IDX_ALL);
  await shot('1-all');
  const txt = await mainText();
  await expect('the run finishes (no In Progress, no Failed)', !/In Progress|Failed/i.test(txt), txt.slice(0, 200));
  await expect('the card counts 3 indexed documents', indexed(c) === 3, JSON.stringify(c));
});

await step(2, `Index 2 "${IDX_MD}": whitelist *.md only (alpha.md, beta.md)`, async () => {
  await openIndexes();
  await createIndex(IDX_MD, { whitelist: ['qa5-tk-idx/*.md'] });
  const a = await counts(IDX_ALL), m = await counts(IDX_MD);
  await shot('2-both');
  await expect('both index cards are listed', await vis(loc('card', IDX_ALL)) && await vis(loc('card', IDX_MD)), `${IDX_ALL} · ${IDX_MD}`);
  await expect('the .md index counts 2 documents (gamma.txt excluded)', indexed(m) === 2, JSON.stringify(m));
  await expect('the first index still counts 3', indexed(a) === 3, JSON.stringify(a));
});

await step(3, 'The run summary is readable (categories, not raw JSON)', async () => {
  await loc('card', IDX_MD).click(); await wait(1500);
  await loc('toggler', 'History').click().catch(() => {}); await wait(2000);
  const sum = loc('summary');
  const has = await vis(sum);
  const st = has ? (await sum.innerText()).replace(/\s+/g, ' ') : (await mainText());
  await shot('3-summary');
  await expect('a formatted indexing summary is shown', has && !/^\s*[{[]/.test(st), st.slice(0, 300));
  info('summary categories', await page.locator('[data-testid^="indexing-report-category-"]').allInnerTexts().catch(() => []));
});

await step(4, `Change the source (alpha.md v1 to v2 on GitHub branch ${BR}) and Reindex "${IDX_ALL}"`, async () => {
  const changed = await setAlpha(null, ALPHA_V2);
  await shot('4-source-change', await lastMessage());
  await expect('the source file now carries the v2 marker (changed by the agent with update_file)', changed, ALPHA_V2);
  await openIndexes();
  await loc('card', IDX_ALL).click(); await wait(1500);
  await loc('toggler', 'Configuration').click();
  await loc('reindexBtn').click();
  await loc('reindexDlg').waitFor({ timeout: 10000 });
  await shot('4-dialog', loc('reindexDlg'));
  await loc('reindexDlg').getByRole('button', { name: 'Reindex', exact: true }).click();
  await waitText(/In Progress/, 30000).catch(() => info('In Progress not caught (fast run)'));
  await waitDone();
  const c = await counts(IDX_ALL);
  await shot('4-after');
  const txt = await mainText();
  await expect('the reindex finishes (no In Progress, no Failed)', !/In Progress|Failed/i.test(txt), txt.slice(0, 200));
  await expect('the card still counts 3 documents', indexed(c) === 3, JSON.stringify(c));
  info('counter after reindex (reindexed / total)', c.total);
});

await step(5, 'History records the reindex run; a search finds the v2 marker', async () => {
  await loc('toggler', 'History').click(); await wait(2000);
  const h = await mainText();
  await shot('5-history');
  const runs = (h.match(/\b(completed|success|finished)\b/gi) || []).length;
  await expect('the History tab lists more than one run', runs >= 2 || (h.match(/\d{1,2}:\d{2}/g) || []).length >= 2, h.slice(0, 400));
  const hmsg = (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
  info('History message for the manual reindex (Schedule is off)', hmsg.slice(0, 200));
  await expect('the History run message has no raw "undefined" and no "by schedule" for a manual reindex', !/undefined|by schedule/i.test(hmsg), hmsg.slice(0, 200), { defect: 'D4' });
  await loc('toggler', 'Run').click();
  const r = await search(IDX_ALL, `${ALPHA_V2} alpha notes`);
  await shot('5-search', page.getByTestId('chat-message-item').last());
  await expect(`a search of "${IDX_ALL}" returns the v2 marker`, r.includes(ALPHA_V2), r.slice(0, 300));
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId });
}
