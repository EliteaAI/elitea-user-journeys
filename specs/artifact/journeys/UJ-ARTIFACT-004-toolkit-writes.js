// UJ-ARTIFACT-004 — Agent or pipeline produces files, user downloads them · journey doc journeys/artifact/UJ-ARTIFACT-004-toolkit-writes.md · run: ./run.sh UJ-ARTIFACT-004
// SPEC j4-toolkit-writes — An agent with the Artifact toolkit produces files; the user sees and takes them
// Journey:  JOURNEYS.md J4 (UJ-ARTIFACT-004) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J1, plus permission to create toolkits and agents, the Artifact toolkit type, and a project default chat model that can call tools (no model is pinned: the project default is used)
// Fixtures: step 0 seeds bucket qa5-out-<run>, an Artifact toolkit on it and an agent QA5-art-writer-<run> over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

const BUCKET = fresh('qa5-out');
const TK = fresh('QA5-art-tk');
const AG = fresh('QA5-art-writer');
const MARK = `Ref: ART-${RUN}`;
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
let agent, toolkit, chat;

try {
  await step(0, 'Seed bucket, Artifact toolkit and agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'create_file', 'read_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 artifacts walk agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a file assistant. To create a file use the artifact toolkit create_file tool with the exact filename and content given. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [b.status, t.status, a.status, p.status] });
    await openApp(`agents/all/${agent.id}`, page.getByTestId('chat-with-agent-button'));
    await expect('the agent opens', await waitText(new RegExp(AG)), AG);
    await expect('its Artifact toolkit is attached', await waitText(new RegExp(TK), 15000), TK);
  });

  await step(1, 'Ask the agent to create two files', async () => {
    await chatWithAgent(agent.id);
    chat = chatId();
    await send(`Create a file QA5-r1.txt containing exactly: ${MARK}. Also create QA5-r2.txt in the folder reports containing: ${MARK} r2. Then say Done.`);
    let approvals = 0, done = null;
    const end = Date.now() + 170000;
    while (Date.now() < end) {
      const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
      if (await vis(ok)) { approvals++; if (approvals === 1) await shot('1-approval', page.locator('body')); await ok.click().catch(() => {}); await wait(1500); continue; }
      const r = await lastReply();
      if (!r.user && r.done && /done/i.test(r.text)) { done = r; break; }
      await wait(1500);
    }
    info('approval prompts clicked', String(approvals));
    await shot('1-reply', await lastMessage());
    await expect('the agent answers Done', !!done, done ? done.text.slice(-120) : 'no reply');
  });

  await step(2, 'Both files are in the bucket', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await expect('QA5-r1.txt is at the bucket root', await poll(() => vis(cell('QA5-r1.txt')), Boolean, 20000).catch(() => false), 'QA5-r1.txt');
    await expect('a reports folder is listed', await vis(cell('reports')), 'reports');
    await cell('reports').click();
    await expect('reports contains QA5-r2.txt', await poll(() => vis(cell('QA5-r2.txt')), Boolean, 15000).catch(() => false), 'QA5-r2.txt');
    await shot('2-reports', page.locator('main'));
  });

  await step(3, 'The file content matches', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, cell('QA5-r1.txt'));
    await page.getByRole('button', { name: 'Preview QA5-r1.txt' }).click();
    await expect('the preview shows the marker', await waitText(new RegExp(MARK), 20000), MARK);
  });

  await step(4, 'Download both as a ZIP', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, cell('QA5-r1.txt'));
    await page.getByRole('checkbox', { name: 'Select QA5-r1.txt' }).check();
    await page.getByRole('checkbox', { name: 'Select reports' }).check();
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Download selected' }).click()]);
    await expect('the browser receives a .zip', /\.zip$/i.test(dl.suggestedFilename()), dl.suggestedFilename());
  });

} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
