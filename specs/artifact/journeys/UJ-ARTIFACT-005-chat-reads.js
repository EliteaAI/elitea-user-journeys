// UJ-ARTIFACT-005 — Use bucket content in chat · journey doc journeys/artifact/UJ-ARTIFACT-005-chat-reads.md · run: ./run.sh UJ-ARTIFACT-005
// SPEC j5-chat-reads — Use bucket content in chat (agent reads a stored file; a chat attachment lands in a bucket)
// Journey:  JOURNEYS.md J5 (UJ-ARTIFACT-005) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 5
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4, plus chat attachments enabled. Chat attachments land in bucket `chat-attachments` under a folder named by the conversation uuid (the new docs call it `attachments`; docs drift)
// Fixtures: step 0 seeds bucket qa5-facts-<run> (qa5-facts.txt), an Artifact toolkit and an agent over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

const BUCKET = fresh('qa5-facts');
const TK = fresh('QA5-art-tk');
const AG = fresh('QA5-art-reader');
const SEAL = `Seal: ART-${RUN}`;
const ATT = `Seal: ART-${RUN} attached`;
const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const vis = async l => l.isVisible().catch(() => false);
let agent, toolkit, chat;

async function upload(bucket, name, text) {
  return page.evaluate(async ([pid, b, name, text]) => {
    const f = new FormData(); f.append('file', new Blob([text], { type: 'text/plain' }), name);
    return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status;
  }, [PID, bucket, name, text]);
}
async function answer(rx, ms = 170000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
    if (await vis(ok)) { info('approval prompt clicked', 'yes'); await ok.click().catch(() => {}); await wait(1500); continue; }
    const r = await lastReply();
    if (!r.user && r.done && rx.test(r.text)) return r;
    await wait(1500);
  }
  return null;
}

try {
  await step(0, 'Seed bucket, file, Artifact toolkit and agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const u = await upload(BUCKET, 'qa5-facts.txt', `${SEAL}\n`);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'create_file', 'read_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 artifacts reader agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You answer questions about files. Read files with the artifact toolkit read_file tool. Quote requested lines exactly. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [b.status, u, t.status, a.status, p.status] });
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('cell', { name: 'qa5-facts.txt', exact: true }));
    await expect('the file is in the bucket', await vis(page.getByRole('cell', { name: 'qa5-facts.txt', exact: true })), 'qa5-facts.txt');
  });

  await step(1, 'The agent reads the stored file and quotes its Seal line', async () => {
    await chatWithAgent(agent.id);
    chat = chatId();
    await send(`Use the ${TK} toolkit read_file tool to read qa5-facts.txt and quote its Seal line exactly.`);
    const r = await answer(new RegExp(esc(SEAL)));
    await shot('1-reply', await lastMessage());
    await expect('the reply quotes this run\'s Seal line', !!r, r ? r.text.slice(-150) : 'no matching reply');
  });

  await step(2, 'Attach a file to a chat message', async () => {
    await page.getByRole('button', { name: 'plus menu' }).first().click();
    await page.locator('input[type="file"]').first().waitFor({ state: 'attached', timeout: 10000 });
    await page.locator('input[type="file"]').first().setInputFiles({ name: 'qa5-d.txt', mimeType: 'text/plain', buffer: Buffer.from(`${ATT}\n`) });
    await page.keyboard.press('Escape').catch(() => {});
    await expect('the attachment chip shows the file name', await waitText(/qa5-d\.txt/, 20000), 'qa5-d.txt');
    await send('I attached qa5-d.txt. Quote its Seal line exactly.');
    const r = await answer(new RegExp(esc(ATT)));
    await shot('2-reply', await lastMessage());
    await expect('the reply quotes the attached file\'s Seal line', !!r, r ? r.text.slice(-150) : 'no matching reply');
  });

  await step(3, 'The attachment is listed in the chat-attachments bucket', async () => {
    const list = await api('GET', `/elitea_core/conversations/prompt_lib/${PID}?limit=200`);
    const conv = (list.json.rows || []).find(r => String(r.id) === String(chat));
    await note('conversation', { id: chat, uuid: conv && conv.uuid });
    await openApp('artifacts?bucket=chat-attachments', page.getByRole('heading', { name: 'chat-attachments' }).first());
    const folder = page.getByRole('cell', { name: conv ? conv.uuid : 'no-uuid', exact: true });
    await expect('the conversation has its own folder (named by its uuid)', await folder.waitFor({ timeout: 20000 }).then(() => true, () => false), conv ? conv.uuid : 'uuid not found');
    await folder.click();
    await shot('3-attachments', page.locator('main'));
    await expect('qa5-d.txt is inside it', await page.getByRole('cell', { name: 'qa5-d.txt', exact: true }).waitFor({ timeout: 15000 }).then(() => true, () => false), 'qa5-d.txt');
  });

} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
