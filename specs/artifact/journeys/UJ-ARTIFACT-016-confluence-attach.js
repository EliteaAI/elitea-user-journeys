// UJ-ARTIFACT-016 — Send a stored file to Confluence · journey doc journeys/artifact/UJ-ARTIFACT-016-confluence-attach.md · run: ./run.sh UJ-ARTIFACT-016
// SPEC j16-confluence-attach — An agent pushes a file stored in a bucket to a Confluence page and the page lists it as an attachment
// Journey:  JOURNEYS.md J16 (UJ-ARTIFACT-016) · feature artifacts · written 2026-12-04 by dzianisslava
// Repro:    RUN_CONF_PAGE=<page id> RUN_CONF_SPACE=<space key> ./run.sh 16   (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 16
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end (except the attachment, see Known). The session must be logged in (./envcheck.sh).
// Needs:    as J4 (create buckets, toolkits and agents; a tool-calling default model; English UI) PLUS a saved Confluence credential in
//           the project (Credentials → New credential → Confluence; Base URL and token; "Test connection" may be refused by the
//           platform's egress policy, saving still works) and a Confluence page you may attach files to. Pass them when you run:
//           RUN_CONF_CRED=<credential name> RUN_CONF_PAGE=<page id> RUN_CONF_SPACE=<space key> ./run.sh 16
// Fixtures: step 0 seeds bucket qa5-conf-<run> with one text file, a Confluence toolkit (add_file_to_page, get_page_attachments)
//           and an agent over the API; all deleted at the end. The attachment on the Confluence page is NOT removed: no tool
//           of the toolkit deletes an attachment; its name is qa5-conf-<run>.txt, delete it from the page by hand
// Known:    none
// Evidence: evidence/j16-<VERDICT>.webm · evidence/j16-<step>.png · evidence/j16.json

// ---- prerequisites, passed as environment variables to ./run.sh 16 ---------------------------------------------------
const CONF_CRED = ENV.CONF.CRED;      // RUN_CONF_CRED  name of the saved Confluence credential in the project (default qa5-kb-epam)
const CONF_PAGE = ENV.CONF.PAGE;      // RUN_CONF_PAGE  id of a page you may attach files to
const CONF_SPACE = ENV.CONF.SPACE;    // RUN_CONF_SPACE key of the space that holds the page
// ---------------------------------------------------------------------------------------------------------------------

if (!CONF_PAGE || !CONF_SPACE) throw new Error('ENV_OUTAGE: prerequisite missing - set RUN_CONF_PAGE and RUN_CONF_SPACE (and RUN_CONF_CRED if your credential is not named qa5-kb-epam); the journey was not run');
const BUCKET = fresh('qa5-conf');
const TK = fresh('QA5-conf-tk');
const AG = fresh('QA5-confluencer');
const FILE = `${BUCKET}.txt`;
const MARK = `Ref: ART-${RUN}`;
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
const tail = r => (r ? r.text.replace(/\s+/g, ' ').slice(-260) : 'no reply');

try {
  await step(0, 'Seed a bucket with a text file, a Confluence toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const u = await page.evaluate(async ([pid, b, name, body]) => {
      const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name);
      return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status;
    }, [PID, BUCKET, FILE, `QA5 journey file\n${MARK}\n`]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'confluence', name: TK,
      settings: { confluence_configuration: { elitea_title: CONF_CRED, private: false }, space: CONF_SPACE, selected_tools: ['add_file_to_page', 'get_page_attachments'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 confluence agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You attach files from a bucket to Confluence pages with the Confluence toolkit. Use the tool the user names with the exact arguments given and report exactly what the tool returned. If a tool reports an error, say so; never claim success. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit && toolkit.id, agent: agent.id, statuses: [c.status, u, t.status, a.status, p.status] });
    await expect('bucket, file, Confluence toolkit and agent exist', c.status < 300 && u < 300 && t.status < 300 && a.status < 300 && p.status < 300, [c.status, u, t.status, a.status, p.status].join(','));
  });

  await step(1, 'The agent attaches the stored file to the Confluence page', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Use add_file_to_page with page_id ${CONF_PAGE} and filepath /${BUCKET}/${FILE}. Tell me exactly what the tool returned.`);
    await shot('1-reply', await lastMessage());
    await expect('the agent answers', !!r, tail(r));
    await expect('the reply reports the file as added', !!r && /(added|attached|uploaded|success)/i.test(r.text) && !/(error|failed|unable|cannot|could not|not supported|denied|refused)/i.test(r.text), tail(r));
  });

  await step(2, 'The page lists the file as an attachment', async () => {
    const r = await ask(`Use get_page_attachments with page_id ${CONF_PAGE} and name_pattern ${FILE}. List the attachment names the tool returned.`);
    await shot('2-reply', await lastMessage());
    await expect('the reply lists the file name', !!r && r.text.includes(FILE), tail(r));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
  info('left on the Confluence page', `attachment ${FILE} on page ${CONF_PAGE}: delete it by hand`);
}
