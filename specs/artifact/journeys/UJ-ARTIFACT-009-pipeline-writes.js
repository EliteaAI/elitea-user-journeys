// UJ-ARTIFACT-009 — A pipeline with an Artifact node produces files · journey doc journeys/artifact/UJ-ARTIFACT-009-pipeline-writes.md · run: ./run.sh UJ-ARTIFACT-009
// SPEC j9-pipeline-writes — A pipeline (not an agent) with a `toolkit` node over the Artifact toolkit writes a file
// Journey:  JOURNEYS.md J9 (UJ-ARTIFACT-009) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 9            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    permission to create buckets, toolkits and pipelines; no chat model is required (the pipeline's one node is a
//           toolkit node, no llm node)
// Fixtures: step 0 seeds bucket qa5-pipe-<run>, an Artifact toolkit on it (create_file only) and a pipeline QA5-pipe-<run>
//           with one toolkit node, over the API; the toolkit is attached to the pipeline the same way J4/J8 attach it to an
//           agent (PATCH .../tool/.../{id} with entity_type:'pipeline'); all deleted at the end
// Known:    none now. D5 (step 2; elitea-ng/elitea-platform#3349, fixed, run 12181220 PASS): the pipeline's chat run answers with "… toolkit, which is not attached to this pipeline …" even
//           though step 0/1 show the toolkit genuinely attached (GET application, the Flow node's own Toolkit dropdown, the
//           Tools panel). No file is ever written, so step 3 is skipped while D5 reproduces.
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json

const BUCKET = fresh('qa5-pipe');
const TK = fresh('QA5-pipe-tk');
const PIPE = fresh('QA5-pipe');
const FILE = 'QA5-pipe-out.txt';
const MARK = `Ref: ART-${RUN}`;
const PIPELINE_YAML = `state:
  input:
    type: str
  messages:
    type: list
entry_point: WriteFile
nodes:
  - id: WriteFile
    type: toolkit
    toolkit_name: ${TK}
    tool: create_file
    input: [input]
    output: [messages]
    structured_output: false
    transition: END
    input_mapping:
      filename:
        type: fixed
        value: ${FILE}
      filedata:
        type: fixed
        value: '${MARK}'
`;
const vis = async l => l.isVisible().catch(() => false);
let toolkit, pipeline, chat, blocked = true;

try {
  await step(0, 'Seed a bucket, an Artifact toolkit and a pipeline with one toolkit node (API)', async () => {
    await openApp('pipelines', page.getByRole('heading', { name: 'Pipelines', level: 1 }));
    const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['create_file', 'list_files'] } });
    toolkit = t.json;
    const p = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PIPE, versions: [{ name: 'base', agent_type: 'pipeline', instructions: PIPELINE_YAML }] });
    pipeline = { id: String(p.json.id), versionId: String(p.json.version_details.id) };
    const a = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(pipeline.id), entity_version_id: Number(pipeline.versionId), entity_type: 'pipeline', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, pipeline: pipeline.id, statuses: [b.status, t.status, p.status, a.status] });
    await expect('bucket, toolkit and pipeline exist', [b.status, t.status, p.status, a.status].every(s => s < 300), [b.status, t.status, p.status, a.status].join(','));
  });

  await step(1, 'Open the pipeline: its Flow node and Tools panel both show the toolkit attached', async () => {
    await openApp(`pipelines/all/${pipeline.id}`, page.getByRole('heading', { name: PIPE, level: 1 }));
    // the node shows its toolkit either in a Toolkit combobox (older UI) or as a card line "<toolkit> > <tool>" (current UI)
    const nodeToolkit = page.getByRole('combobox', { name: 'Toolkit' });
    const nodeText = await poll(async () => {
      const c = await nodeToolkit.innerText({ timeout: 1500 }).catch(() => '');
      if (c.includes(TK)) return c;
      const card = page.getByText(new RegExp(TK + '\\s*[>›]\\s*create_file')).first();
      return (await vis(card)) ? await card.innerText().catch(() => '') : '';
    }, Boolean, 15000).catch(() => '');
    await expect('the WriteFile node already shows the attached toolkit', nodeText.includes(TK), nodeText || '(not found)');
    const expandBtn = page.getByRole('button', { name: 'Expand the configuration panel' });
    if (await vis(expandBtn)) await expandBtn.click();
    await expect('the Tools panel lists the same toolkit as attached', await vis(page.getByText(TK, { exact: true }).last()), TK);
    await shot('1-attached', page.locator('main'));
  });

  await step(2, 'Chat: trigger the pipeline (one unattended toolkit node, no input needed)', async () => {
    await chatWithPipeline(pipeline.id);
    chat = chatId();
    await send('run');
    const r = await poll(lastReply, x => !x.user && !!x.text, 90000, 1500);
    await shot('2-reply', await lastMessage());
    await expect('the pipeline finishes and replies (not a silent timeout)', !!r.text, r.text ? r.text.slice(-300) : '(no reply within the wait window)');
    blocked = /not attached to this pipeline/i.test(r.text);
    await expect('the pipeline writes the file instead of answering with a toolkit-attachment error', !blocked, r.text.slice(-300), { defect: 'D5' });
    if (blocked) info('step 3 skipped', 'no file was written (D5)');
  });

  await step(3, 'Open the bucket: the file exists with this run\'s marker', async () => {
    if (blocked) return info('skipped', 'no file was written (D5)');
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('cell', { name: FILE, exact: true }));
    await expect('the file is in the bucket', await vis(page.getByRole('cell', { name: FILE, exact: true })), FILE);
    await page.getByRole('cell', { name: FILE, exact: true }).click();
    await page.getByRole('button', { name: `Preview ${FILE}` }).click();
    await expect('the file content matches this run\'s marker', await waitText(new RegExp(MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 15000), MARK);
    await shot('3-preview', page.locator('main'));
  });

} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (pipeline) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pipeline.id}`, 'pipeline');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
