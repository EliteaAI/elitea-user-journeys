// SPEC ctrl-pipeline-gate — Gate for J8: can a simple pipeline with one tool node run at all on this environment?
// Journey:  JOURNEYS.md J8 (UJ-GUARDRAIL-008) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh ctrl-pipeline-gate          (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh ctrl-pipeline-gate
// Needs:    permission to create buckets, toolkits and pipelines in the project; no chat model (the only node is a toolkit node)
// Fixtures: a bucket with one file, an Artifact toolkit (list_files, a tool that is NOT sensitive) and a pipeline with one toolkit
//           node over it, all created over the API in step 0 (the toolkit is attached the way the web app does it,
//           entity_type 'agent') and deleted at the end
// Known:    none
// Evidence: evidence/ctrl-pipeline-gate-<step>.png · evidence/ctrl-pipeline-gate.json

// Privacy: the frames go to a public repo, so full-page frames are clipped to the chat area (no sidebar, user name, avatar, project)
const hideUserName = () => page.evaluate(() => {
  const me = [...document.querySelectorAll('div,span,p')].filter(e => { const r = e.getBoundingClientRect(); return r.x < 248 && r.y > innerHeight * 0.9 && !e.children.length && e.textContent.trim().length > 3; }).map(e => e.textContent.trim())[0];
  if (me) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === me && e.getBoundingClientRect().x >= 248) e.style.visibility = 'hidden';
}).catch(() => {});
const _shot = shot;
shot = async (name, locator) => {
  if (locator) return _shot(name, locator);
  await hideUserName();
  const vp = page.viewportSize() || { width: 1280, height: 720 };
  await page.screenshot({ path: `${OUT}/evidence/${J}-${name}.png`, clip: { x: 548, y: 0, width: vp.width - 548, height: vp.height }, timeout: 15000 }).catch(() => {});
  return `evidence/${J}-${name}.png`;
};

// The pipeline editor raises a beforeunload dialog when the page is left; it would block every later command
page.on('dialog', d => d.accept().catch(() => {}));

const BUCKET = fresh('qa5-gate');
const TK = fresh('QA5-gate-tk');
const PIPE = fresh('QA5-gate-pipe');
const FILE = `qa5-gate-${RUN}.txt`;
const YAML = `state:
  input:
    type: str
  messages:
    type: list
entry_point: ListFiles
nodes:
  - id: ListFiles
    type: toolkit
    toolkit_name: ${TK}
    tool: list_files
    input: [input]
    output: [messages]
    structured_output: false
    transition: END
`;
let toolkit, pipeline, chat, reply = '';

try {
  await step(0, 'Seed a bucket, an Artifact toolkit and a pipeline with one list_files node (API)', async () => {
    await openApp('pipelines', page.getByRole('heading', { name: 'Pipelines', level: 1 }));
    const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const up = await page.evaluate(async ([pid, bk, name]) => { const f = new FormData(); f.append('file', new Blob([`gate ${name}\n`], { type: 'text/plain' }), name); return (await fetch(`/api/v2/artifacts/objects/${pid}/${bk}?overwrite=true`, { method: 'POST', body: f })).status; }, [PID, BUCKET, FILE]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files'] } });
    toolkit = t.json;
    const p = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PIPE, versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML }] });
    pipeline = { id: String(p.json.id), versionId: String(p.json.version_details.id) };
    const a = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(pipeline.id), entity_version_id: Number(pipeline.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, pipeline: pipeline.id, statuses: [b.status, up, t.status, p.status, a.status] });
    await expect('bucket, file, toolkit and pipeline exist', [b.status, up, t.status, p.status, a.status].every(s => s < 300), [b.status, up, t.status, p.status, a.status].join(','));
  });

  await step(1, 'Open the pipeline: the Flow shows the toolkit node', async () => {
    await openApp(`pipelines/all/${pipeline.id}`, page.getByRole('heading', { name: PIPE, level: 1 }));
    const card = page.getByText('ListFiles', { exact: true }).first();
    const ok = await poll(async () => (await card.isVisible().catch(() => false)), Boolean, 20000, 1000).catch(() => false);
    await shot('1-node', page.locator('main'));
    await expect('the Flow shows the node ListFiles (Toolkit) as the entry point', !!ok, ok ? 'node' : 'not found');
  });

  await step(2, 'Chat with the pipeline and send "run": the toolkit node executes and the pipeline answers', async () => {
    await chatWithPipeline(pipeline.id);
    chat = chatId();
    await send('run');
    const r = await poll(lastReply, x => !x.user && x.done, 120000, 1500).catch(() => null);
    reply = r ? r.text.replace(/\s+/g, ' ') : '';
    await shot('2-reply');
    await expect('the pipeline finishes with a reply', !!r && !!reply, reply.slice(-300) || '(no reply within the wait window)');
    await expect('the reply is not an error (INTERNAL, not attached, failed)', !!reply && !/(INTERNAL|not attached|failed|error)/i.test(reply), reply.slice(-300));
    await expect('the tool ran: the reply lists the file from the bucket', reply.includes(FILE), reply.slice(-300));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (pipeline) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pipeline.id}`, 'pipeline');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
