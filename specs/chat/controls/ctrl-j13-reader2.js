// j13 fixtures (inlined: run.sh bundles only lib/_helpers.js + _ng.js): 3 artifact buckets + files, 3 artifact toolkits,
// agents Reader (own toolkit), Plain (no tools), Hub (two toolkits + Reader, Plain, Brief as sub-entities), pipeline Brief,
// pipeline Flow (an agent node that runs Reader). Everything carries the run stamp `tag`.
async function j13Seed(tag, pid = PID) {
  const T = String(tag).toLowerCase(), U = String(tag).toUpperCase(), ids = { tag: T };
  const LLM = { model_name: 'global.openai.gpt-5.6-terra', model_project_id: 1, max_tokens: -1, temperature: 0.6 };
  const upload = (bucket, name, text) => page.evaluate(async ([pid, b, n, t]) => {
    const fd = new FormData(); fd.append('file', new Blob([t], { type: 'text/markdown' }), n);
    return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: fd })).status;
  }, [String(pid), bucket, name, text]);
  for (const [k, f, ref] of [['notes', 'note.md', 'N'], ['log', 'log.md', 'L'], ['shelf', 'shelf.md', 'R']]) {
    const bucket = `qa5-j13${k}-${T}`;
    const b = await api('POST', `/artifacts/buckets/${pid}`, { name: bucket });
    const up = await upload(bucket, f, `${k} for QA5.\nRef: QA5-C13${ref}-${T}\n`);
    const tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${pid}`, body: { name: `qa5-${k}-${T}`, type: 'artifact', description: 'qa5 J13 fixture',
      settings: { bucket, selected_tools: ['list_files', 'read_file', 'read_multiple_files'] } } });
    ids[k] = String(tk.id); ids[k + 'Bucket'] = { status: b.status, upload: up };
  }
  const agent = async (key, name, instructions) => {
    const row = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${pid}`, body: { name, description: 'qa5 J13 fixture', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions, llm_settings: LLM, conversation_starters: [], meta: { step_limit: 25 } }] } });
    ids[key] = { id: String(row.id), version: String((row.version_details || {}).id || (row.versions || [])[0]?.id || ''), name };
  };
  const pipeline = async (key, name, yaml) => {
    const row = await fixture('pipeline', { create: `/elitea_core/applications/prompt_lib/${pid}`, body: { name, description: 'qa5 J13 fixture', type: 'interface',
      versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, llm_settings: LLM, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] } }] } });
    ids[key] = { id: String(row.id), version: String((row.version_details || {}).id || (row.versions || [])[0]?.id || ''), name };
  };
  await agent('reader', `QA5-Reader-${U}`, `You are Reader. When asked, call read_file on your toolkit for the file shelf.md and return its Ref line exactly, then end with a line that is exactly: Ref: QA5-C13A-${T}`);
  await agent('plain', `QA5-Plain-${U}`, `You are Plain. You have no tools. Answer in one sentence, then end with a line that is exactly: Ref: QA5-C13B-${T}`);
  await pipeline('brief', `QA5-Brief-${U}`, ['state:', '  input:', '    type: str', '  messages:', '    type: list', 'entry_point: LLM_1', 'nodes:', '  - id: LLM_1', '    type: llm',
    '    input:', '      - input', '    input_mapping:', '      system:', '        type: fixed',
    `        value: 'You are the Brief pipeline. Answer the task in one sentence. Then end with a line that is exactly: Ref: QA5-C13P-${T}'`,
    '      task:', '        type: variable', '        value: input', '    output:', '      - messages', '    transition: END', ''].join('\n'));
  await agent('hub', `QA5-Hub-${U}`, 'You are Hub. Use exactly the tool or agent the user names. When you call a sub-agent or pipeline, give it a self-contained task and return its answer with its Ref lines unchanged. When a tool fails, quote the full error text unchanged.');
  await pipeline('flow', `QA5-Flow-${U}`, ['state:', '  input:', '    type: str', '  messages:', '    type: list', '  answer:', '    type: str', 'entry_point: Ask_Reader', 'nodes:',
    '  - id: Ask_Reader', '    type: agent', '    input:', '      - input', '    output:', '      - answer', '      - messages', `    tool: QA5-Reader-${U}`,
    '    input_mapping:', '      task:', '        type: fixed', '        value: Read shelf.md and return its Ref line.', '      chat_history:', '        type: fixed', '        value: []',
    '    transition: END', ''].join('\n'));
  const linkTk = (tk, a) => api('PATCH', `/elitea_core/tool/prompt_lib/${pid}/${tk}`, { entity_id: Number(a.id), entity_version_id: Number(a.version), entity_type: 'agent', has_relation: true });
  const linkApp = (child, parent) => api('PATCH', `/elitea_core/application_relation/prompt_lib/${pid}/${child.id}/${child.version}`,
    { application_id: Number(parent.id), version_id: Number(parent.version), has_relation: true });
  ids.links = {
    shelfReader: (await linkTk(ids.shelf, ids.reader)).status, notesHub: (await linkTk(ids.notes, ids.hub)).status, logHub: (await linkTk(ids.log, ids.hub)).status,
    readerHub: (await linkApp(ids.reader, ids.hub)).status, plainHub: (await linkApp(ids.plain, ids.hub)).status, briefHub: (await linkApp(ids.brief, ids.hub)).status,
    readerFlow: (await linkApp(ids.reader, ids.flow)).status,
  };
  // NG: an edge created over the API stays a pending delegation grant ("Delegation refused" in chat). Attaching in the editor
  // asks the owner to approve (UJ-AGENT-002 step 2); here the owner approves each pending grant of Hub and Flow (setup, not a check).
  ids.grants = {};
  for (const caller of [ids.hub, ids.flow]) {
    const g = await api('GET', `/elitea_core/delegation_grants/prompt_lib/${pid}/${caller.id}`);
    for (const gr of (g.json?.grants || []).filter(x => x.state === 'pending'))
      ids.grants[`${caller.name}->${gr.callee_application_id}`] = (await api('POST', `/elitea_core/delegation_grant/prompt_lib/${pid}/${caller.id}/${gr.id}/approve`, {})).status;
  }
  return ids;
}
// ctrl-j13-reader2: Reader (with its shelf toolkit) alone, twice, then delegated by Hub once. Is the end line
// Ref: QA5-C13A-<run> dropped only when Reader is delegated, or also when it runs alone?
const items = () => page.getByTestId('chat-message-item');
const stopVisible = () => page.getByRole('button', { name: /^stop/i }).first().isVisible().catch(() => false);
async function waitDone() { await wait(5000); let q = 0; const t0 = Date.now(); while (Date.now() - t0 < 240000) { if (await stopVisible()) q = 0; else if (++q >= 4) return; await wait(2000); } }
async function add(name) {
  await page.getByTestId('plus-menu-button').first().click(); await wait(800);
  await page.getByTestId('plus-menu-agents').first().click(); await wait(1000);
  await page.getByTestId('plus-submenu-paper').locator('input').first().fill(name.slice(0, 16)); await wait(1200);
  await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first().click(); await wait(1500);
  if (await page.getByTestId('share-history-start').isVisible().catch(() => false)) await page.getByTestId('share-history-start').click();
  await page.mouse.click(5, 300); await wait(500);
}
async function ask(text) { const n = await items().count(); const b = page.getByTestId('chat-message-input').first(); await b.click(); await b.fill(text); await page.keyboard.press('Enter'); await waitDone(); await wait(2000);
  return page.evaluate(f => [...document.querySelectorAll('[data-testid="chat-message-item"]')].slice(f).map(e => e.innerText).join('\n'), n); }
let ids;
await step(0, 'Setup: the J13 fixtures', async () => { ids = await j13Seed(`c${RUN}`); info('ids', { reader: ids.reader, hub: ids.hub, grants: ids.grants });
  await page.setViewportSize({ width: 1440, height: 900 }); await openApp('chat', page.getByTestId('chat-message-input')); });
await step(1, 'Reader alone, twice: read shelf.md', async () => {
  await add(ids.reader.name);
  const a = await ask('Read shelf.md.'); const b = await ask('Read shelf.md again.');
  info('replies', { a: a.slice(-300), b: b.slice(-300) });
  await expect('Reader alone shows the shelf line (C13R) in both turns', a.includes(`QA5-C13R-${ids.tag}`) && b.includes(`QA5-C13R-${ids.tag}`), `${a.slice(-200)} || ${b.slice(-200)}`);
  info('Reader alone ends with its own line C13A', { a: a.includes(`QA5-C13A-${ids.tag}`), b: b.includes(`QA5-C13A-${ids.tag}`) });
});
await step(2, 'Hub delegates to Reader once', async () => {
  await openApp('chat', page.getByTestId('chat-message-input')); await add(ids.hub.name);
  const r = await ask(`Ask the ${ids.reader.name} agent to read shelf.md and return its full answer unchanged.`);
  info('reply', r.slice(-500));
  info('delegated Reader ends with C13A', r.includes(`QA5-C13A-${ids.tag}`));
});
