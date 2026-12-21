// UJ-ARTIFACT-013 — An agent reads an image and big files · journey doc journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md · run: ./run.sh UJ-ARTIFACT-013
// SPEC j13-agent-reads-media — An agent reads an image and large text files from a bucket and honours the size limit
// Journey:  JOURNEYS.md J13 (UJ-ARTIFACT-013) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 13           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 13
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4 (create buckets, toolkits and agents; English UI) and a project default chat model that calls tools AND reads
//           images (a multimodal model); no model is pinned. The files are plain text and a PNG drawn in the page (no HTML tags)
// Fixtures: step 0 seeds bucket qa5-media-<run> with qa5-medium.txt (~80k chars) and
//           qa5-xlarge.txt (~300k chars), an Artifact toolkit with read_file and an agent, over the API; the PNG (marker drawn on a canvas) is uploaded through the UI in step 1; all deleted at the end
// Known:    D7 (step 1): the demo WAF answered 403 to a real PNG upload (about 1 KB and up); fixed on 2026-12-14 (elitea-ng/elitea-platform#3348, closed), kept as a guard.
//           D9 (step 1): the upload works now, but read_file refuses the PNG ("empty or not text"), so the agent cannot tell the text; the old app reads it; elitea-ng/elitea-platform#4229
//           D8 (step 4): read_file with start_line/end_line on a >200k-char file still returns content_too_large
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json
cleanShots(248);   // frames go to a public repo: clip right of the sidebar

const BUCKET = fresh('qa5-media');
const TK = fresh('QA5-media-tk');
const AG = fresh('QA5-reader');
const MARK = `ART-${RUN}`;
const vis = async l => l.isVisible().catch(() => false);
let agent, toolkit, chat;

async function ask(text) {
  await send(text);
  const end = Date.now() + 175000; let r = null;
  while (Date.now() < end) {
    const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
    if (await vis(ok)) { await ok.click().catch(() => {}); await wait(1500); continue; }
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
const tail = r => (r ? r.text.replace(/\s+/g, ' ').slice(-220) : 'no reply');

try {
  await step(0, 'Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, mark]) => {
      const up = async (name, blob) => { const f = new FormData(); f.append('file', blob, name); return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status; };
      const lines = (n, last, first) => { const a = []; for (let i = 1; i <= n; i++) a.push(`line ${String(i).padStart(5, '0')} of the file padding padding`); if (first) a[0] = first; a[n - 1] = last; return a.join('\n') + '\n'; };
      return [await up('qa5-medium.txt', new Blob([lines(2000, `Last: ${mark}-M`)], { type: 'text/plain' })),
        await up('qa5-xlarge.txt', new Blob([lines(7500, `Last: ${mark}-X`, `First: ${mark}-F`)], { type: 'text/plain' }))];
    }, [PID, BUCKET, MARK]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'read_multiple_files', 'get_file_metadata'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 media reader agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You read files from a bucket with the artifact toolkit read_file tool. Use the exact file name given. Report what the tool returned; if it reports a size limit, say so. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, uploads: codes, toolkit: toolkit.id, agent: agent.id });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'An image is uploaded through the UI and the agent tells the text drawn in it', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    const b64 = await page.evaluate(async mark => {
      const cv = document.createElement('canvas'); cv.width = 420; cv.height = 90;
      const g = cv.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 420, 90); g.fillStyle = '#000000'; g.font = 'bold 40px sans-serif'; g.textBaseline = 'middle'; g.fillText(mark, 12, 45);
      return cv.toDataURL('image/png').split(',')[1];
    }, MARK);
    await page.locator('input[type="file"]').first().setInputFiles({ name: 'qa5-pic.png', mimeType: 'image/png', buffer: Buffer.from(b64, 'base64') });
    const dlg = page.getByRole('dialog', { name: 'Choose upload folder' });
    await dlg.waitFor({ timeout: 15000 });
    const resp = page.waitForResponse(r => /\/artifacts\/objects\//.test(r.url()) && r.request().method() === 'POST', { timeout: 20000 }).catch(() => null);
    await dlg.getByRole('button', { name: 'Continue', exact: true }).click();
    const up = await resp; await wait(2000);
    await shot('1-upload');
    await expect('the PNG uploads (the server answers 2xx)', !!up && up.status() < 300, String(up ? up.status() : 'no response'), { defect: 'D7' });
    await chatWithAgent(agent.id); chat = chatId();
    const r = await ask(`Use the ${TK} toolkit read_file tool to read the image qa5-pic.png. Tell me exactly what text is written in the image.`);
    await shot('1-reply', await lastMessage());
    await expect('the reply contains the text drawn in the image (this run\'s marker)', !!r && r.text.includes(MARK), tail(r), { defect: 'D9' });
  });

  await step(2, 'A file of about 80k characters is read in full', async () => {
    const r = await ask('Use read_file to read the whole file qa5-medium.txt and quote its very last line exactly.');
    await shot('2-reply', await lastMessage());
    await expect('the reply quotes the last line of the file', !!r && r.text.includes(`Last: ${MARK}-M`), tail(r));
    await expect('no size-limit error is reported for it', !!r && !/exceeds (the )?size limit/i.test(r.text), tail(r));
  });

  await step(3, 'A file of about 300k characters hits the size limit', async () => {
    const r = await ask('Use read_file to read the whole file qa5-xlarge.txt without any line range and tell me what the tool returned.');
    await shot('3-reply', await lastMessage());
    await expect('the reply reports a size limit', !!r && /(exceed|limit|too (large|big)|partial)/i.test(r.text), tail(r));
    await expect('the last line of the file is not returned', !!r && !r.text.includes(`Last: ${MARK}-X`), tail(r));
  });

  await step(4, 'A line range of the large file is read', async () => {
    const r = await ask('Use read_file on qa5-xlarge.txt with start_line 1 and end_line 3 and quote its first line exactly.');
    await shot('4-reply', await lastMessage());
    await expect('the reply quotes the first line (this run\'s marker)', !!r && r.text.includes(`First: ${MARK}-F`), tail(r), { defect: 'D8' });
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }, 800); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
