// UJ-ARTIFACT-008 — Have an agent maintain a file · journey doc journeys/artifact/UJ-ARTIFACT-008-agent-keeps-file.md · run: ./run.sh UJ-ARTIFACT-008
// SPEC j8-agent-keeps-file — An agent maintains an existing file: append a line, replace text, report a failed edit, delete the file
// Journey:  JOURNEYS.md J8 (UJ-ARTIFACT-008) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 8            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 8
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4 (create buckets, toolkits and agents; a tool-calling default model; English UI). If the platform asks to
//           authorize a sensitive action (the old app did for delete_file) the spec clicks Authorize and records it
// Fixtures: step 0 seeds bucket qa5-keep-<run> with qa5-notes.txt, an Artifact toolkit (list/create/read/append/edit/delete/metadata/read_multiple)
//           and an agent over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json

const BUCKET = fresh('qa5-keep');
const TK = fresh('QA5-keep-tk');
const AG = fresh('QA5-keeper');
const FILE = 'qa5-notes.txt';
const ADDED = `Added: ART-${RUN}`;
const SEAL = `Seal: ART-${RUN}`;
const TOOLS = ['list_files', 'create_file', 'read_file', 'append_data', 'edit_file', 'delete_file', 'get_file_metadata', 'read_multiple_files'];
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
let agent, toolkit, chat, approvals = 0;

async function ask(text) {
  await send(text);
  const end = Date.now() + 170000; let r = null;
  while (Date.now() < end) {
    const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
    if (await vis(ok)) { approvals++; await ok.click().catch(() => {}); await wait(1500); continue; }
    const l = await lastReply();
    if (!l.user && l.done && l.text.trim()) {
      await wait(3000); // the approval card can arrive just after the reply text; look once more before stopping
      if (await vis(ok)) continue;
      r = l; break;
    }
    await wait(1500);
  }
  return r;
}
async function fileText() {   // what the user sees when opening the file
  await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
  if (!(await poll(() => vis(cell(FILE)), Boolean, 15000).catch(() => false))) return null;
  await page.getByRole('button', { name: `Preview ${FILE}` }).click();
  const ed = page.getByRole('textbox', { name: `Edit ${FILE}` });
  await ed.waitFor({ timeout: 20000 });
  return ed.innerText();
}
async function backToChat() { await openApp(`chat/${chat}`, page.getByTestId('chat-message-input').first()); await wait(8000); } // right after a reply the server may still be finalising it: "This agent turn cannot start: the previous answer … is still being written"

try {
  await step(0, 'Seed a bucket with a notes file, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const u = await page.evaluate(async ([pid, b, name, body]) => {
      const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name);
      return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status;
    }, [PID, BUCKET, FILE, `Title: QA5 notes\nStatus: draft\n${SEAL}\n`]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: TOOLS } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 file keeper agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You maintain text files in a bucket with the artifact toolkit. Use append_data to add lines, edit_file to replace text, delete_file to remove a file, read_file to read. Use the exact file name given. If a tool reports a problem, tell the user exactly what it reported. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, u, t.status, a.status, p.status] });
    await expect('bucket, file, toolkit and agent exist', c.status < 300 && u < 300 && t.status < 300 && a.status < 300 && p.status < 300, [c.status, u, t.status, a.status, p.status].join(','));
    const text = await fileText();
    await expect('the notes file shows its Status: draft line', !!text && /Status: draft/.test(text), String(text).slice(0, 80));
  });

  await step(1, 'The agent appends a line', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Append one line to ${FILE}: ${ADDED}. Use append_data.`);
    await shot('1-reply', await lastMessage());
    await expect('the agent answers', !!r, r ? r.text.slice(-120) : 'no reply');
    const text = await fileText();
    await expect('the file now ends with the added line and keeps the old ones', !!text && text.includes(ADDED) && text.includes(SEAL) && /Status: draft/.test(text), String(text).slice(-120));
  });

  await step(2, 'The agent replaces a piece of text', async () => {
    await backToChat();
    const r = await ask(`In ${FILE} replace the text 'Status: draft' with 'Status: final' using edit_file.`);
    await shot('2-reply', await lastMessage());
    const text = await fileText();
    await expect('the file says Status: final and no longer Status: draft', !!text && /Status: final/.test(text) && !/Status: draft/.test(text), String(text).slice(0, 100));
    await expect('the other lines are unchanged', !!text && text.includes(SEAL) && text.includes(ADDED), String(text).slice(-100));
  });

  await step(3, 'A failed edit is reported accurately and changes nothing', async () => {
    await backToChat();
    const r = await ask(`In ${FILE} replace the text 'no-such-text' with 'x' using edit_file and tell me exactly what the tool reported.`);
    await shot('3-reply', await lastMessage());
    await expect('the reply says the text was not found / no edits applied', !!r && /not found|no edits|could not find|no match|does not (exist|contain)|isn.t (present|found)/i.test(r.text), r ? r.text.slice(-200) : 'no reply');
    const text = await fileText();
    await expect('the file is unchanged by the failed edit', !!text && /Status: final/.test(text) && !text.includes('no-such-text') && !/\bx\b\s*$/m.test(text.replace(/[^\n]*Title[^\n]*\n/, '')), String(text).slice(0, 100));
  });

  await step(4, 'The agent deletes the file', async () => {
    await backToChat();
    let r = await ask(`Delete ${FILE} using delete_file.`);
    // diagnosis: the server may refuse a new turn while the previous one is still finishing; measure how long, then resend once
    const busy = t => /still being written/i.test(t || '');
    if (r && busy(r.text)) {
      const t0 = Date.now();
      info('turn refused: previous answer still being written (first send)', String(r.text).slice(-160));
      await wait(60000);
      info('waited before resending (s)', String(Math.round((Date.now() - t0) / 1000)));
      r = await ask(`Delete ${FILE} using delete_file.`);
      info('second send refused again', String(busy(r && r.text)));
    }
    await shot('4-reply', await lastMessage());
    info('approval prompts clicked in the whole journey', String(approvals));
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await wait(1500);
    await expect('the file is gone from the bucket list', await poll(async () => !(await vis(cell(FILE))), Boolean, 20000).catch(() => false), FILE);
    await shot('4-bucket', page.locator('main'));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
