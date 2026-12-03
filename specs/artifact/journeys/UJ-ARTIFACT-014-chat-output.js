// UJ-ARTIFACT-014 — Chat output becomes an artifact · journey doc journeys/artifact/UJ-ARTIFACT-014-chat-output.md · run: ./run.sh UJ-ARTIFACT-014
// SPEC j14-chat-output — A file an agent creates in chat is shown as a file item that opens in the canvas, and can be edited and saved
// Journey:  JOURNEYS.md J14 (UJ-ARTIFACT-014) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 14           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4 (create buckets, toolkits and agents; a tool-calling default model; English UI). If the platform asks to
//           authorize a sensitive action the spec clicks Authorize and records it
// Fixtures: step 0 seeds an empty bucket qa5-out-<run>, an Artifact toolkit (create/read/list/edit/append) and an agent over the API; all deleted at the end
// Known:    D9 (steps 2-4): the new app shows no file item for the file the agent created, so there is no View/Edit to open it from the chat
// Evidence: evidence/j14-<VERDICT>.webm · evidence/j14-<step>.png · evidence/j14.json

const BUCKET = fresh('qa5-out');
const TK = fresh('QA5-out-tk');
const AG = fresh('QA5-outputter');
const FILE = 'qa5-note.md';
const REF = `Ref: ART-${RUN}`;
const EDITED = `Edited: ART-${RUN}`;
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const card = () => page.getByTestId('chat-artifact-file-card');
let agent, toolkit, chat, approvals = 0;

async function ask(text) {
  await send(text);
  const end = Date.now() + 170000; let r = null;
  while (Date.now() < end) {
    const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
    if (await vis(ok)) { approvals++; await ok.click().catch(() => {}); await wait(1500); continue; }
    const l = await lastReply();
    if (!l.user && l.done && l.text.trim()) { r = l; break; }
    await wait(1500);
  }
  return r;
}
async function fileText() {   // what the user sees when opening the file from the bucket
  await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
  if (!(await poll(() => vis(cell(FILE)), Boolean, 15000).catch(() => false))) return null;
  await page.getByRole('button', { name: `Preview ${FILE}` }).click();
  const ed = page.getByRole('textbox', { name: `Edit ${FILE}` });
  const code = page.getByRole('button', { name: 'Code', exact: true });
  await code.waitFor({ timeout: 20000 });
  await code.click();
  await ed.waitFor({ timeout: 20000 });
  return ed.innerText();
}

try {
  await step(0, 'Seed an empty bucket, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'create_file', 'edit_file', 'append_data'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 chat output agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You create and edit files in the bucket with the artifact toolkit. When asked for a file, create it with create_file using the exact file name given and the exact content requested, then say which file you created. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, t.status, a.status, p.status] });
    await expect('bucket, toolkit and agent exist', c.status < 300 && t.status < 300 && a.status < 300 && p.status < 300, [c.status, t.status, a.status, p.status].join(','));
  });

  await step(1, 'The agent creates a markdown file in chat', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Create a file named ${FILE} with this content: a heading '# QA5 note' and the line '${REF}'. Then tell me the file name.`);
    await shot('1-reply', await lastMessage());
    await expect('the reply names the file', !!r && r.text.includes(FILE), r ? r.text.slice(-120) : 'no reply');
    const text = await fileText();
    await expect('the file is in the bucket with the requested content', !!text && text.includes(REF), String(text).slice(0, 100));
    await openApp(`chat/${chat}`, page.getByTestId('chat-message-input').first());
  });

  await step(2, 'The chat shows the created file as a file item with the file name', async () => {
    await expect('a file item with the file name is shown under the reply', await poll(async () => (await card().filter({ hasText: FILE }).count()) > 0, Boolean, 8000).catch(() => false), `file items: ${await card().count()}`);
    await shot('2-chat', page.locator('body'));
  });

  await step(3, 'View/Edit on the file item opens the file in the canvas', async () => {
    const c = card().filter({ hasText: FILE }).first();
    await c.hover({ timeout: 3000 }).catch(() => {});
    const btn = c.getByRole('button', { name: /Preview attachment|View\/Edit|Open in canvas/i }).first();
    const has = await vis(btn);
    await expect('the file item has a View/Edit action', has, 'no file item, so no action');
    if (!has) return;
    await btn.click({ timeout: 5000 });
    await expect('the canvas shows the file content', await waitText(new RegExp(REF.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 20000), 'content not shown');
    await shot('3-canvas', page.locator('body'));
  });

  await step(4, 'The file can still be edited and saved in its bucket (the way around when the chat has no item)', async () => {
    await fileText();
    const ed = page.getByRole('textbox', { name: `Edit ${FILE}` });
    await ed.click();
    await page.keyboard.press('Control+End'); await page.keyboard.press('Meta+ArrowDown');
    await page.keyboard.press('Enter'); await page.keyboard.type(EDITED);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await poll(() => page.getByRole('button', { name: 'Save', exact: true }).isDisabled(), Boolean, 15000).catch(() => false);
    const text = await fileText();
    await expect('the bucket file holds the edit and the original line', !!text && text.includes(EDITED) && text.includes(REF), String(text).slice(-120));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
