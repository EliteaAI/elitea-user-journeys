// UJ-ARTIFACT-017 — Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat) · journey doc journeys/artifact/UJ-ARTIFACT-017-index-search.md · run: ./run.sh UJ-ARTIFACT-017
// SPEC j17-index-search — Index a bucket from the toolkit, search the index, reindex after a new file, search from an agent chat
// Journey:  JOURNEYS.md J17 (UJ-ARTIFACT-017) · feature artifacts · written 2026-12-08 by dzianisslava
// Repro:    ./run.sh 17           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 17
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete buckets, toolkits and agents; an embedding model (text-embedding-3-small)
//           and a vector store for the project; a tool-calling default model; English UI
// Fixtures: bucket qa5-idx-<run> with subfolder/file1.txt, subfolder/file2.txt and qa5-root.txt, an Artifact toolkit with the
//           index tools and an agent over the API; step 3 adds subfolder/deep/qa5-late.txt; all deleted at the end
// Known:    D19 (step 5): an Artifact toolkit with Index data ticked makes every chat of its agent end with "Request refused by policy" (the tool is not a chat tool on this worker); without Index data the agent works
// Evidence: evidence/j17-<VERDICT>.webm · evidence/j17-<step>.png · evidence/j17.json

const BUCKET = fresh('qa5-idx');
const TK = fresh('QA5-idx-tk');
const AG = fresh('QA5-idx-agent');
const IDX = 'idx1';
const M = `IDX-${RUN}`;
const FILES = [['subfolder/file1.txt', `hello from subfolder\nSeal: ${M}-A\n`], ['subfolder/file2.txt', `index test content\nSeal: ${M}-B\n`], ['qa5-root.txt', `pineapple pizza\nSeal: ${M}-R\n`]];
const LATE = ['subfolder/deep/qa5-late.txt', `late file\nSeal: ${M}-L\n`];
const TOOLS = ['list_files', 'read_file', 'list_indexes', 'search_index', 'remove_index', 'index_data']; // index_data: since 2026-12-11 (#3474) the Indexes tab refuses to index a toolkit whose tool selection lacks it
const vis = async l => l.isVisible().catch(() => false);
let agent, toolkit, chat, agent2, toolkit2, chat2;

const upload = (pid, b, files) => page.evaluate(async ([p, bk, fl]) => {
  const out = [];
  for (const [name, body] of fl) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${p}/${bk}?overwrite=true`, { method: 'POST', body: f })).status); }
  return out;
}, [pid, b, files]);
const counter = () => page.getByText(/^\d+\s*\/\s*\d+$/).first().innerText().catch(() => '');
const waitCounter = async re => { const end = Date.now() + 150000; let t = ''; while (Date.now() < end) { t = (await counter()).trim(); if (re.test(t)) return t; await wait(3000); } return t; };
const openIndexes = async () => { await openApp(`toolkits/all/${toolkit.id}`, page.getByRole('tab', { name: 'Indexes' })); await page.getByRole('tab', { name: 'Indexes' }).click(); await wait(1500); };

async function ask(text) {
  await send(text);
  const end = Date.now() + 170000; let r = null;
  while (Date.now() < end) {
    const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
    if (await vis(ok)) { await ok.click().catch(() => {}); await wait(1500); continue; }
    const l = await lastReply();
    if (!l.user && l.done && l.text.trim()) { r = l; break; }
    await wait(1500);
  }
  for (let quiet = 0; r && quiet < 3 && Date.now() < end;) {
    await wait(4000);
    const l = await lastReply();
    if (!l.user && l.done && l.text.trim() && l.text !== r.text) { r = l; quiet = 0; } else quiet++;
  }
  return r;
}
const tail = r => (r ? r.text.replace(/\s+/g, ' ').slice(-240) : 'no reply');

try {
  await step(0, 'Seed a bucket with three files, the Artifact toolkit with an embedding model and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await upload(PID, BUCKET, FILES);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: TOOLS } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 index agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You search an index through the artifact toolkit. Use the tool the user names, with the exact arguments given, and report exactly what the tool returned. If a tool reports an error, say so; never claim success.', tags: [] }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, codes.join('/'), t.status, a.status, p.status] });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'Open the toolkit, the Indexes tab, create the index idx1: the three files are indexed', async () => {
    await openIndexes();
    await shot('1-indexes', page.locator('body'));
    await expect('the Indexes tab offers Add index', await vis(page.getByRole('button', { name: 'Add index' })), 'Add index');
    await page.getByRole('button', { name: 'Add index' }).click(); await wait(1500);
    for (const f of ['Index Name', 'Folder', 'Chunking Config']) await expect(`the index form has ${f}`, await vis(page.getByText(f, { exact: false }).first()), f);
    await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
    await shot('1-form', page.locator('body'));
    await page.getByRole('button', { name: 'Index', exact: true }).click();
    const t = await waitCounter(/\/\s*3$/);
    await shot('1-indexed', page.locator('body'));
    await expect('the index row says 3 files indexed (reindexed / total: 0 / 3)', /\/\s*3$/.test(t), t || 'no counter');
  });

  await step(2, 'Search the index on the index page: the file with the matching text comes first', async () => {
    await page.getByRole('button', { name: /^run$/i }).first().click().catch(() => {}); await wait(800);
    await page.getByRole('textbox', { name: 'Query' }).fill('hello from subfolder');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    const code = page.locator('code').last();
    const out = await poll(() => code.innerText().catch(() => ''), t => t.includes('object_key'), 60000).catch(() => '');
    await shot('2-search', page.locator('body'));
    const first = (out.match(/"object_key":\s*"([^"]+)"/) || [])[1] || '';
    await expect('the best hit is subfolder/file1.txt', first === 'subfolder/file1.txt', first || out.slice(0, 160));
    await expect('the hit carries the text of the file', out.includes(`${M}-A`), out.slice(0, 160));
    await expect('every hit is a file, none is a folder', !/"object_key":\s*"[^"]*\/"/.test(out), out.slice(0, 160));
  });

  await step(3, 'Upload a new file, Reindex from the Configuration view and confirm: four files in the index', async () => {
    const codes = await upload(PID, BUCKET, [LATE]);
    await expect('the new file uploads', codes.every(s => s < 300), codes.join(','));
    await page.getByRole('button', { name: /^configuration$/i }).first().click(); await wait(1500);
    await page.getByRole('button', { name: 'Reindex', exact: true }).first().click();
    const dlg = page.getByRole('dialog', { name: /Reindex confirmation/i });
    await shot('3-confirm', page.locator('body'));
    await expect('a confirmation dialog opens', await vis(dlg), 'Reindex confirmation');
    await dlg.getByRole('button', { name: 'Reindex', exact: true }).click();
    const t = await waitCounter(/\/\s*4$/);
    await shot('3-reindexed', page.locator('body'));
    await expect('the index now counts 4 files', /\/\s*4$/.test(t), t || 'no counter');
  });

  await step(4, 'Ask the agent to search the index from a chat: the reply names the file and quotes the Seal', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Use search_index on the index ${IDX} with the query "hello from subfolder". Quote the file name and the Seal line of the best hit.`);
    await shot('4-reply', await lastMessage());
    await expect('the agent answers', !!r, tail(r));
    await expect('the reply names file1.txt', !!r && /file1\.txt/.test(r.text), tail(r));
    await expect('the reply quotes the Seal of file1', !!r && r.text.includes(`${M}-A`), tail(r));
  });

  await step(5, 'A toolkit with Index data ticked still lets the agent answer a plain question', async () => {
    // The form offers Index data among the 16 tools; a user may tick it. The agent then has to answer as before.
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: `${TK}-b`, settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['list_files', 'read_file', 'index_data'] } });
    toolkit2 = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: `${AG}-b`, description: 'QA5 index agent with Index data', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You work with files in a bucket through the artifact toolkit. Use the tool the user names and report what it returned.', tags: [] }] });
    agent2 = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit2.id}`, { entity_id: Number(agent2.id), entity_version_id: Number(agent2.versionId), entity_type: 'agent', has_relation: true });
    await chatWithAgent(agent2.id); chat2 = chatId();
    const r = await ask('Use list_files and tell me the names of the files in the bucket.');
    await shot('5-reply', await lastMessage());
    const refused = await vis(page.getByText(/Request refused by policy/i).first());
    if (refused) {
      await page.getByText('Details for support').first().click().catch(() => {}); await wait(1000);
      const d = await page.locator('details').last().innerText().catch(() => '');
      await shot('5-details', page.locator('body'));
      await note('support details', { text: d.replace(/\s+/g, ' ').slice(0, 600) });
    }
    await expect('the agent answers with the file names', !!r && /qa5-root\.txt/.test(r.text), refused ? 'Request refused by policy' : tail(r), { defect: 'D19' });
    await expect('the chat does not end with "Request refused by policy"', !refused, refused ? 'Request refused by policy' : tail(r), { defect: 'D19' });
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat2) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat2}`, 'chat 2');
  if (agent2) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent2.id}`, 'agent 2');
  if (toolkit2) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit2.id}`, 'toolkit 2');
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
