// UJ-TOOLKIT-011 — Basic sweep of other toolkit types · journey doc journeys/toolkit/UJ-TOOLKIT-011-basic-sweep.md · run: ./run.sh UJ-TOOLKIT-011
// SPEC j11-basic-sweep — Basic functional sweep of other toolkit types: Artifact (file tools, Test pane, agent chat), Jira, Confluence, ADO Boards/Wiki, Memory
// Journey:  JOURNEYS.md J11 (UJ-TOOLKIT-011) · feature toolkits · written 2026-12-15 by SamvelSimonyan
// Repro:    ./run.sh 11           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    project credentials (names only): CONF_CRED (qa5-tk-conf-cred), JIRA_CRED (qa5-tk-jira-cred, api key = {{secret.qa5_tk_atlassian_key}}), ADO_CRED (qa5-tk-ado-cred, token = {{secret.qa5_tk_ado_token}});
//           ADO_PROJECT (Samvel_Simonyan), CONF_SPACE (SD); a tool-calling default model
// Fixtures: seeded via API, fresh per run: a bucket, one toolkit per type. Left in place (test data).
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json

const V = ENV.VARS || {};
const CONF = V.CONF_CRED || 'qa5-tk-conf-cred', JIRA = V.JIRA_CRED || 'qa5-tk-jira-cred', ADO = V.ADO_CRED || 'qa5-tk-ado-cred';
const ADO_PROJECT = V.ADO_PROJECT || 'Samvel_Simonyan', SPACE = V.CONF_SPACE || 'SD';
const BUCKET = fresh('qa5tkb').toLowerCase().replace(/[^a-z0-9-]/g, '');
const FILE = 'qa5-sweep.txt', M = `QA5-SWEEP-${RUN}`;
const ids = {};

var L = {   // var: see the template note
  pane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  toolCombo: () => loc('pane').getByRole('combobox').first(),
  toolOption: rx => page.getByRole('option', { name: rx }).first(),
  field: rx => loc('pane').getByLabel(rx).first(),
  runBtn: () => loc('pane').getByRole('button', { name: /run tool|run test/i }).first(),
  result: () => loc('pane').getByTestId('test-tool-result'),
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
};
const tool = (tk, name, params = {}) => api('POST', `/elitea_core/test_tool/prompt_lib/${PID}/${tk}`, { tool_name: name, tool_params: params });
const out = r => JSON.stringify(r.json?.result ?? r.json?.error ?? r.json ?? '').slice(0, 400);
// ok: the route's own flag, and the result is not a tool-level failure text (a tool can answer ok:true with "Authentication failed: …")
const okRes = r => r.status < 300 && r.json?.ok === true && !/^\W*(authentication failed|error|could not|failed)/i.test(String(r.json?.result ?? ''));
async function mk(name, type, settings) {
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type, name, settings });
  if (t.status >= 300) throw new Error(`fixture ${type}: HTTP ${t.status} ${JSON.stringify(t.json).slice(0, 200)}`);
  fixtures[name] = { kind: 'toolkit', id: String(t.json.id) };
  return String(t.json.id);
}
async function runTool(optRx, fill) {
  if (!(await loc('toolOption', optRx).isVisible().catch(() => false))) await loc('toolCombo').click();
  await loc('toolOption', optRx).click();
  for (const [rx, v] of fill) await loc('field', rx).fill(v);
  const before = await loc('result').innerText().catch(() => '');
  await loc('runBtn').click();
  return poll(async () => (await loc('result').innerText().catch(() => '')), t => t.length > 10 && t !== before && !/running/i.test(t), 90000, 1500);
}

try {
await step(0, 'Seed (API): a bucket and one toolkit per type (Artifact, Jira, Confluence, ADO Boards, ADO Wiki, Memory)', async () => {
  const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  fixtures[BUCKET] = { kind: 'bucket', id: BUCKET };
  ids.ar = await mk(fresh('qa5-tk-art'), 'artifact', { bucket: BUCKET, selected_tools: ['create_file', 'read_file', 'append_data', 'edit_file', 'grep_file', 'list_files', 'delete_file', 'get_file_metadata'] });
  ids.jira = await mk(fresh('qa5-tk-jira'), 'jira', { jira_configuration: { elitea_title: JIRA, private: false }, cloud: true, api_version: '3', limit: 5, selected_tools: ['list_projects', 'search_using_jql'] });
  ids.cf = await mk(fresh('qa5-tk-conf'), 'confluence', { confluence_configuration: { elitea_title: CONF, private: false }, space: SPACE, cloud: true, api_version: 'Auto', limit: 5, max_pages: 10, number_of_retries: 2, min_retry_seconds: 10, max_retry_seconds: 60, selected_tools: ['search_by_title', 'site_search', 'get_page_tree'] });
  ids.adob = await mk(fresh('qa5-tk-adob'), 'ado_boards', { ado_configuration: { elitea_title: ADO, private: false }, project: ADO_PROJECT, limit: 5, selected_tools: ['search_work_items', 'get_work_item'] });
  ids.adow = await mk(fresh('qa5-tk-adow'), 'ado_wiki', { ado_configuration: { elitea_title: ADO, private: false }, project: ADO_PROJECT, default_wiki_identifier: `${ADO_PROJECT}.wiki`, selected_tools: ['get_wiki', 'get_wiki_page_by_path'] });
  ids.mem = await mk(fresh('qa5-tk-mem'), 'memory', { namespace: fresh('qa5ns'), memory_scope: 'project', selected_tools: ['manage_memory', 'search_memory'] });
  await note('fixtures (seeded via API)', { bucket: BUCKET, ...ids });
  await expect('the bucket and all 6 toolkits are created', b.status < 300 && Object.keys(ids).length === 6, `bucket ${b.status}, toolkits ${JSON.stringify(ids)}`);
});

await step(1, 'Artifact, Test pane: Read file returns the content of an uploaded file (write tools: read-only route, by design)', async () => {
  const up = await page.evaluate(async ([pid, bk, name, body]) => { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); return (await fetch(`/api/v2/artifacts/objects/${pid}/${bk}?overwrite=true`, { method: 'POST', body: f })).status; }, [PID, BUCKET, FILE, `line one\n${M}\nappended line\n`]);
  info('upload the file to the bucket', up);
  await openApp(`toolkits/all/${ids.ar}`, () => loc('toolCombo').isVisible().catch(() => false));
  await loc('toolCombo').click();
  await loc('toolOption', /create file/i).waitFor({ timeout: 15000 });
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim());
  await expect('the Test pane lists the 8 selected Artifact tools', opts.length >= 8, opts.join(' · '));
  const c = await runTool(/create file/i, [[/^File ?name/i, 'x-' + FILE], [/File ?data/i, 'x']]) || '';
  info('create_file in the Test pane (route runs read-only tools only, J6 note)', c.slice(0, 200));
  const r = await runTool(/read file$/i, [[/^File ?name/i, FILE]]) || '';
  await loc('result').scrollIntoViewIfNeeded().catch(() => {});
  await shot('1-read');
  await expect(`Read file shows the marker ${M}`, r.includes(M), r.slice(0, 300));
});

await step(2, 'Artifact read tools (API): grep, list, metadata', async () => {
  const gr = await tool(ids.ar, 'grep_file', { file_path: FILE, pattern: 'appended' });
  await expect('grep_file finds the line', /appended/.test(out(gr)), out(gr));
  const ls = await tool(ids.ar, 'list_files', {});
  await expect('list_files lists the file', out(ls).includes(FILE), out(ls));
  const md = await tool(ids.ar, 'get_file_metadata', { filename: FILE });
  await expect('get_file_metadata describes the file', out(md).includes(FILE) && !/__result_status__\W+error/.test(out(md)), out(md));
});

await step(3, 'Artifact in an agent chat: the agent creates a file and reads it back', async () => {
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: fresh('qa5-tk-j11-ag'), description: 'QA5 J11', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a concise assistant. Use your artifact tools for files when asked.' }] });
  ids.ag = String(a.json.id); fixtures[fresh('qa5-tk-j11-ag')] = { kind: 'agent', id: ids.ag };
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${ids.ar}`, { entity_id: Number(ids.ag), entity_version_id: Number(a.json.version_details.id), entity_type: 'agent', has_relation: true });
  await chatWithAgent(ids.ag);
  await send(`Create the file chat-${FILE} with the single line "${M}-CHAT", then read it back and quote its content.`);
  const r = await waitReply(new RegExp(`${M}-CHAT`), 180000);
  await shot('3-chat', await lastMessage());
  const ls = await tool(ids.ar, 'list_files', {});
  await expect('the reply quotes the file content', !!r && r.text.includes(`${M}-CHAT`), r ? r.text.slice(0, 300) : 'no reply');
  await expect('the file exists in the bucket afterwards', out(ls).includes(`chat-${FILE}`), out(ls));
  await send(`In chat-${FILE}, append the line "appended-by-chat", then replace "${M}-CHAT" with "${M}-EDITED" using edit_file. Then read the file and quote it.`);
  const r2 = await waitReply(new RegExp(`${M}-EDITED`), 180000);
  const rd = await tool(ids.ar, 'read_file', { filename: `chat-${FILE}` });
  await expect('append_data and edit_file change the file (read_file shows both changes)', /appended-by-chat/.test(out(rd)) && out(rd).includes(`${M}-EDITED`), `reply: ${r2 ? r2.text.slice(0, 200) : 'none'} | file: ${out(rd)}`);
  await send(`Delete the file chat-${FILE}.`);
  // the approval card stops the run (the reply never finishes), so wait for the card or a finished reply, not the full timeout
  const r3 = await poll(async () => { const r = await lastReply(); const card = await page.getByRole('button', { name: /^(Authorize|Approve|Allow)/ }).count(); return (r.done && !r.user) || card > 0 ? r : null; }, Boolean, 180000, 1500);
  const gone = await poll(async () => !out(await tool(ids.ar, 'list_files', {})).includes(`chat-${FILE}`), Boolean, 30000, 3000);
  const card = await page.getByRole('button', { name: /^(Authorize|Approve|Allow)/ }).count();
  info('delete reply / approval card', { reply: r3 ? r3.text.slice(0, 200) : 'none', approval_buttons: card });
  await shot('3-delete', await lastMessage());
  await expect('delete_file removes the file (or asks for approval first, if the policy marks it sensitive)', !!gone || card > 0, gone ? 'deleted' : `still there, approval buttons ${card}`);
});

await step(4, 'Jira: list_projects and search_using_jql return data', async () => {
  const lp = await tool(ids.jira, 'list_projects', {});
  await expect('list_projects returns projects', okRes(lp) && out(lp).length > 30, out(lp));
  const key = (String(lp.json?.result ?? '').match(/"key"\s*:\s*"([A-Z][A-Z0-9]{1,9})"/) || [])[1] || V.JIRA_PROJECT || 'CRM';
  const sq = await tool(ids.jira, 'search_using_jql', { jql: `project = ${key} ORDER BY created DESC`, limit: 3 });
  await expect('search_using_jql returns issues', okRes(sq) && /key|summary|issue/i.test(out(sq)), `project ${key}: ${out(sq)}`);
});

await step(5, 'Confluence: search_by_title / site_search return pages of the space', async () => {
  const st = await tool(ids.cf, 'search_by_title', { query: 'QA' });
  const ss = await tool(ids.cf, 'site_search', { query: 'test' });
  await expect('search_by_title or site_search returns pages', (okRes(st) && out(st).length > 30) || (okRes(ss) && out(ss).length > 30), `title: ${out(st)} | site: ${out(ss)}`);
});

await step(6, 'ADO Boards and ADO Wiki: search work items, get wiki', async () => {
  const sw = await tool(ids.adob, 'search_work_items', { query: `SELECT [System.Id], [System.Title] FROM WorkItems WHERE [System.TeamProject] = '${ADO_PROJECT}' ORDER BY [System.Id] DESC`, limit: 3 });
  await expect('search_work_items returns work items', okRes(sw) && /id|title/i.test(out(sw)), out(sw));
  const gw = await tool(ids.adow, 'get_wiki', {});
  await expect('get_wiki returns the project wiki', okRes(gw) && /wiki|name|id/i.test(out(gw)), out(gw));
  const ar = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'ado_repos', name: fresh('qa5-tk-ador'), settings: { ado_configuration: { elitea_title: ADO, private: false }, project: ADO_PROJECT, repository_id: V.ADO_REPO || 'toolkit-test', active_branch: 'main', base_branch: 'main', selected_tools: ['list_branches_in_repo', 'read_file'] } });
  ids.ador = String(ar.json.id);
  const br = await tool(ids.ador, 'list_branches_in_repo', {});
  const rf = await tool(ids.ador, 'read_file', { file_path: 'README.md', branch: 'main' });
  await expect('ADO Repos lists branches (main) and reads README.md', br.json?.ok === true && /^main$/m.test(String(br.json?.result ?? "")) && rf.json?.ok === true && out(rf).length > 20, `branches: ${out(br).slice(0, 150)} | readme: ${out(rf).slice(0, 150)}`);
});

await step(7, 'Memory: store a fact, then search finds it', async () => {
  const mm = await tool(ids.mem, 'manage_memory', { content: `The sweep marker is ${M}` });
  const sm = await poll(async () => tool(ids.mem, 'search_memory', { query: 'sweep marker', limit: 5 }), r => out(r).includes(M), 30000, 3000);
  const envGap = /embedding model configured by the operator/.test(out(mm));
  if (envGap) info('Memory is not configured on this environment (worker.runtime.memoryEmbeddingModel unset; documented in memory_toolkit.mdx)', out(mm));
  else await expect('search_memory finds the stored fact', out(sm).includes(M), `manage: ${out(mm)} | search: ${out(sm)}`);
});

await step(8, 'Each new toolkit page opens with its form and Test pane', async () => {
  const bad = [];
  for (const [k, id] of Object.entries(ids)) {
    if (k === 'ag' || k === 'ar') continue;
    await openApp(`toolkits/all/${id}`, () => loc('toolCombo').isVisible().catch(() => false), 45000).catch(e => bad.push(`${k}: ${String(e.message).slice(0, 80)}`));
    const nm = await loc('nameField').inputValue().catch(() => '');
    if (!nm) bad.push(`${k}: no name field`);
  }
  await shot('8-last-page');
  await expect('the Jira, Confluence, ADO Boards, ADO Wiki and Memory pages open', bad.length === 0, bad.join(' | ') || 'all open');
});
} finally {
  info('fixtures left in place (test data)', ids);
}
