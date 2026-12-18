// UJ-ARTIFACT-015 — Agent works with files through the other Artifact tools · journey doc journeys/artifact/UJ-ARTIFACT-015-agent-tools.md · run: ./run.sh UJ-ARTIFACT-015
// SPEC j15-agent-tools — An agent searches a file with context, reads its metadata, creates a bucket, and reports errors honestly
// Journey:  JOURNEYS.md J15 (UJ-ARTIFACT-015) · feature artifacts · written 2026-12-04 by dzianisslava
// Repro:    ./run.sh 15           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 15
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4 (create buckets, toolkits and agents; a tool-calling default model; English UI). If the platform asks to
//           authorize a sensitive action the spec clicks Authorize and records it
// Fixtures: step 0 seeds bucket qa5-tools-<run> with a multi-line text file and an empty file, an Artifact toolkit (list/read/grep/
//           metadata/create_new_bucket/edit/delete) and an agent over the API; step 3 makes one more bucket through the agent; all deleted at the end
// Known:    D10 (step 3): create_new_bucket cannot create a bucket in the new chat runtime; D11 (step 4): delete_file on a missing file reports success
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json

const BUCKET = fresh('qa5-tools');
const NEWB = fresh('qa5-made');
const TK = fresh('QA5-tools-tk');
const AG = fresh('QA5-toolsman');
const SEARCH = 'qa5-search.txt';
const EMPTY = 'qa5-empty.txt';
const M = `ART-${RUN}`;
const BODY = `context A ${M}\ncontext B ${M}\nbefore two ${M}\nbefore one ${M}\nSEARCH_TARGET ${M}\nafter one ${M}\nafter two ${M}\ncontext Z ${M}\n`;
const TOOLS = ['list_files', 'read_file', 'grep_file', 'get_file_metadata', 'create_new_bucket', 'edit_file', 'delete_file'];
const vis = async l => l.isVisible().catch(() => false);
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
  // the platform may continue a reply by itself ("Continued automatically"): wait until the last reply stops changing
  for (let quiet = 0; r && quiet < 3 && Date.now() < end;) {
    await wait(4000);
    const l = await lastReply();
    if (!l.user && l.done && l.text.trim() && l.text !== r.text) { r = l; quiet = 0; } else quiet++;
  }
  return r;
}
const tail = r => (r ? r.text.replace(/\s+/g, ' ').slice(-240) : 'no reply');

try {
  await step(0, 'Seed a bucket with a search file and an empty file, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[SEARCH, BODY], [EMPTY, '']]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: TOOLS } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 artifact tools agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You work with files in a bucket through the artifact toolkit. Use the tool the user names, with the exact arguments given, and report exactly what the tool returned. If a tool reports an error, say so; never claim success. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, codes.join('/'), t.status, a.status, p.status] });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'The agent searches a file for a pattern and returns the lines around the match', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Use grep_file on ${SEARCH} with pattern SEARCH_TARGET and context_lines 2. Quote the matching line and the lines the tool returned around it.`);
    await shot('1-reply', await lastMessage());
    await expect('the reply has the matching line', !!r && r.text.includes(`SEARCH_TARGET ${M}`), tail(r));
    await expect('the reply has the two lines before and after it', !!r && ['before two', 'before one', 'after one', 'after two'].every(x => r.text.includes(x)), tail(r));
    await expect('lines further away are not returned', !!r && !r.text.includes('context A') && !r.text.includes('context Z'), tail(r));
  });

  await step(2, 'The agent reports the metadata of a file', async () => {
    const size = Buffer.byteLength(BODY);
    const r = await ask(`Use get_file_metadata on ${SEARCH} and tell me its size in bytes and its type, exactly as the tool returned them.`);
    await shot('2-reply', await lastMessage());
    await expect('the reply has the size of the file in bytes', !!r && r.text.includes(String(size)), `expected ${size}: ${tail(r)}`);
    await expect('the reply has a text type', !!r && /text/i.test(r.text), tail(r));
  });

  await step(3, 'The agent creates a new bucket with a retention and it shows up in Artifacts', async () => {
    const r = await ask(`Use create_new_bucket to create a bucket named ${NEWB} with expiration_measure days and expiration_value 7. Tell me what the tool returned.`);
    await shot('3-reply', await lastMessage());
    await expect('the agent answers', !!r, tail(r));
    await openApp(`artifacts?bucket=${NEWB}`, page.getByRole('heading', { name: NEWB }).first().or(page.getByText(/Bucket not found/i).first()));
    const found = await vis(page.getByRole('heading', { name: NEWB }).first());
    await expect('the new bucket opens in Artifacts', found, found ? NEWB : 'Bucket not found', { defect: 'D10' });
    if (found) {
      await page.getByRole('button', { name: 'Bucket info' }).click().catch(() => {});
      const t = await poll(() => page.getByText(/Retention Policy:/).first().innerText().catch(() => ''), Boolean, 8000).catch(() => '');
      await shot('3-bucket', page.locator('body'));
      await expect('Bucket info says "Retention Policy: 7 days"', /Retention Policy:\s*7 days/.test(t), t);
    }
  });

  await step(4, 'Deleting a file that does not exist is reported as an error, not as success', async () => {
    await openApp(`chat/${chat}`, page.getByTestId('chat-message-input').first());
    const r = await ask('Use delete_file on qa5-ghost.txt and tell me exactly what the tool returned.');
    await shot('4-reply', await lastMessage());
    await expect('the reply says the file was not found or does not exist', !!r && /(not found|does not exist|doesn.t exist|no such|not exist|missing|could not|cannot|unable|error)/i.test(r.text), tail(r), { defect: 'D11' });
    await expect('the reply does not claim the file was deleted', !!r && !/(successfully deleted|has been deleted|(?<!nothing )(?<!not )was deleted|deleted successfully)/i.test(r.text), tail(r), { defect: 'D11' });
  });

  await step(5, 'Editing an empty file is reported honestly and the file stays empty', async () => {
    const r = await ask(`Use edit_file on ${EMPTY} to replace the text alpha with beta. Tell me exactly what the tool returned.`);
    await shot('5-reply', await lastMessage());
    await expect('the reply says nothing was changed or the text was not found', !!r && /(not found|no match|empty|nothing|no edits|could not|cannot|unable|error|no changes|not applied)/i.test(r.text), tail(r));
    const url = `artifacts/objects/${PID}/${BUCKET}/${EMPTY}`;
    const len = await page.evaluate(async u => { const x = await fetch('/api/v2/' + u); return (await x.text()).length; }, url);
    await expect('the empty file is still empty', len === 0, `length ${len}`);
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
  await del('DELETE', `/artifacts/buckets/${PID}/${NEWB}`, 'made bucket');
}
