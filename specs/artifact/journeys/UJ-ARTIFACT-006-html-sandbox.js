// UJ-ARTIFACT-006 — Run an HTML mini-app from a bucket safely · journey doc journeys/artifact/UJ-ARTIFACT-006-html-sandbox.md · run: ./run.sh UJ-ARTIFACT-006
// SPEC j6-html-sandbox — An agent writes an HTML mini-app into a bucket; Preview runs its JavaScript, but only inside a sandbox
// Journey:  JOURNEYS.md J6 (UJ-ARTIFACT-006) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J4 (create buckets, toolkits and agents; a tool-calling default model; English UI). The agent, not an upload,
//           creates the HTML: some deployments (demo.elitea.ai: Cloudflare WAF) refuse ANY upload whose body has HTML tags with
//           "HTTP 403 from a proxy". The page reports each probe by writing it into its own DOM
// Fixtures: step 0 seeds bucket qa5-app-<run>, an Artifact toolkit on it and an agent over the API; all deleted at the end
// Known:    D2 (step 5): where an upstream proxy/WAF refuses HTML bodies (demo.elitea.ai) the editor says only "Failed to save file."
//           while the upload dialog explains the proxy block; on a deployment without such a proxy the save works.
//           (D2 did not reproduce on demo on 2026-12-14, after the Cloudflare rule for HTML bodies was changed.)
//           D1 (step 2): the new app has no rendered/Preview mode for HTML (it opens the code editor); the old app rendered it in a
//           sandboxed iframe (sandbox="allow-scripts") and ran its JavaScript. While D1 reproduces the run reports KNOWN and the
//           steps that need the rendered page are skipped. (Old TMS case ELITEA-2725 says scripts do not run in Preview; the old app and TMS 3145… say they do.)
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

cleanShots(548);   // frames go to a public repo: clip right of the sidebar and the bucket list
const BUCKET = fresh('qa5-app');
const MARK = `Ref: ART-${RUN}`;
const FILE = 'qa5-app.html';
const PROMPT = `Create a file named ${FILE}: a complete HTML page with one inline script and no libraries. ` +
  `Elements by id: "js" (initial text JS-OFF; the script sets it to "JS-OK ${MARK}"); "b" a button and "c" a span next to it showing a counter that starts at 0 and that the button's click handler increments; ` +
  `"i" a text input and "m" a span showing "echo:" plus the input value on every input event (initial text "-"); "tick" (initial NO-TICK; after 800 ms the script sets it to TICK); ` +
  `"fetch" (initial FETCH-PENDING; the script calls fetch on https://example.com with mode no-cors and sets FETCH-ALLOWED on success or FETCH-BLOCKED on failure); ` +
  `"par" (initial PARENT-PENDING; inside try/catch read parent.document.title and set PARENT-ALLOWED, in the catch set PARENT-BLOCKED); ` +
  `"ext" (initial EXT-PENDING; the script appends a script element with src https://cdn.jsdelivr.net/npm/left-pad@1.3.0/index.js and sets EXT-LOADED on load or EXT-BLOCKED on error); ` +
  `a form with id "f" holding a submit button with id "s", and "fs" (initial FORM-IDLE; the form's submit event sets it to FORM-SUBMIT-SEEN). ` +
  `Set text only with textContent, never innerHTML. Create the file with the artifact toolkit create_file tool, do not explain, then reply Done.`;
const TK = fresh('QA5-art-tk');
const AG = fresh('QA5-art-writer');
let agent, toolkit, chat;
const vis = async l => l.isVisible().catch(() => false);
const frame = () => page.frames().find(f => f !== page.mainFrame() && (f.url() === 'about:srcdoc' || f.url() === 'about:blank' || /\/preview-sandbox\.html/.test(f.url())));
const probe = () => frame().evaluate(() => Object.fromEntries(['js', 'c', 'm', 'tick', 'fetch', 'par', 'ext', 'fs'].map(i => [i, (document.getElementById(i) || {}).textContent])));
const editor = () => page.getByRole('textbox', { name: `Edit ${FILE}` });
const mode = (...names) => ({ click: async () => { for (const n of names) { const b = page.getByRole('button', { name: n, exact: true }); if (await b.isVisible().catch(() => false)) return b.click(); } throw new Error('no mode button: ' + names.join('/')); } });
const stored = () => page.evaluate(async ([pid, b, n]) => (await fetch(`/api/v2/artifacts/objects/${pid}/${b}/${n}`)).text(), [PID, BUCKET, FILE]);
let urlBefore, rendered = false;

try {
  await step(0, 'Seed a bucket, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'create_file', 'read_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 html writer agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You write files with the artifact toolkit create_file tool, using the exact file name and a complete content. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, t.status, a.status, p.status] });
    await expect('bucket, toolkit and agent exist', [c.status, t.status, a.status, p.status].every(s => s < 300), [c.status, t.status, a.status, p.status].join(','));
  });

  await step(1, 'Ask the agent to build the HTML mini-app', async () => {
    await chatWithAgent(agent.id);
    chat = chatId();
    await send(PROMPT);
    let done = null; const end = Date.now() + 170000;
    while (Date.now() < end) {
      const ok = page.getByRole('button', { name: /^(Authorize|Approve|Allow|Allow once)$/ }).first();
      if (await vis(ok)) { info('approval prompt clicked', 'yes'); await ok.click().catch(() => {}); await wait(1500); continue; }
      const r = await lastReply();
      if (!r.user && r.done && /done/i.test(r.text)) { done = r; break; }
      await wait(1500);
    }
    await shot('1-reply', await lastMessage());
    await expect('the agent answers Done', !!done, done ? done.text.slice(-100) : 'no reply');
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('cell', { name: FILE, exact: true }));
    await expect('qa5-app.html is in the bucket', await vis(page.getByRole('cell', { name: FILE, exact: true })), FILE);
  });

  await step(2, 'Open the file: the page renders and its JavaScript runs', async () => {
    await page.getByRole('button', { name: `Preview ${FILE}` }).click();
    await wait(3000);
    const offered = await page.getByRole('button').evaluateAll(e => e.map(x => (x.getAttribute('aria-label') || x.innerText || '').trim()).filter(t => /^(Rendered|Preview|Code|Raw)$/.test(t)));
    rendered = offered.some(t => /^(Rendered|Preview)$/.test(t));
    info('mode buttons offered for the HTML file', offered.join(', ') || '(none: code editor only)');
    await shot('2-preview', page.locator('main'));
    await expect('the preview offers a rendered mode for HTML (the old app had Preview/Raw)', rendered, offered.join(', ') || 'code editor only', { defect: 'D1' });
    if (!rendered) { info('steps 3-4 skipped', 'no rendered page to interact with (D1)'); return; }
    await mode('Rendered', 'Preview').click();
    await poll(() => frame() && probe().then(p => p.js), t => /JS-OK/.test(t || ''), 25000).catch(() => {});
    urlBefore = page.url();
    const p = await probe();
    await expect('the script wrote this run\'s marker into the page', p.js === `JS-OK ${MARK}`, p.js);
    await expect('a timer fired', await poll(async () => (await probe()).tick, t => t === 'TICK', 8000).then(() => true, () => false), 'TICK');
    const sb = await page.locator('iframe').first().getAttribute('sandbox');
    info('iframe sandbox attribute', sb);
    await expect('the frame is sandboxed without allow-same-origin', sb !== null && !/allow-same-origin/.test(sb), String(sb));
  });

  await step(3, 'Interact with the page inside the preview', async () => {
    if (!rendered) return info('skipped', 'no rendered mode (D1)');
    const f = frame();
    await f.click('#b'); await f.click('#b');
    await f.fill('#i', 'hello');
    const p = await probe();
    await expect('two clicks counted by the page\'s own handler', p.c === '2', p.c);
    await expect('typed text is echoed by the page\'s own handler', p.m === 'echo:hello', p.m);
    await shot('3-interact', page.locator('main'));
  });

  await step(4, 'The sandbox holds: no network, no parent access, no navigation', async () => {
    if (!rendered) return info('skipped', 'no rendered mode (D1)');
    const f = frame();
    await f.click('#s'); await wait(1500);
    const p = await probe();
    await expect('fetch to an external site is blocked', p.fetch === 'FETCH-BLOCKED', p.fetch);
    await expect('the page cannot read the platform window (parent)', p.par === 'PARENT-BLOCKED', p.par);
    await expect('an external script does not load', p.ext === 'EXT-BLOCKED', p.ext);
    await expect('submitting the form does not navigate the preview away (page state kept)', p.c === '2' && p.js === `JS-OK ${MARK}`, `c=${p.c} fs=${p.fs}`);
    await expect('the app URL did not change', page.url() === urlBefore, page.url().slice(0, 90));
    info('form probe', p.fs);
  });

  await step(5, 'Edit the HTML and save: the new script runs', async () => {
    if (rendered) await mode('Code', 'Raw').click();
    await editor().waitFor({ timeout: 15000 });
    const src = await editor().innerText();
    await expect('Raw/Code shows the script source', /document\.getElementById\('js'\)|set\('js'/.test(src), src.slice(0, 80));
    await editor().click();
    await page.keyboard.press('Control+A'); await page.keyboard.press('Meta+A');
    await page.keyboard.insertText(src.replace('JS-OK', 'JS-V2'));
    await expect('Save becomes enabled', await poll(() => page.getByRole('button', { name: 'Save', exact: true }).isEnabled(), Boolean, 8000).catch(() => false), 'Save');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click().catch(() => {});
    const outcome = await poll(async () => (await page.getByRole('button', { name: 'Save', exact: true }).isDisabled().catch(() => false)) ? 'saved' : ((await waitText(/Failed to save|blocked before it reached|HTTP 403/i, 300)) ? 'failed' : ''), Boolean, 20000).catch(() => '');
    const msg = outcome === 'failed' ? await page.getByText(/Failed to save|blocked before it reached|HTTP 403/i).first().innerText().catch(() => '') : '';
    info('save outcome', `${outcome}${msg ? ': ' + msg : ''}`);
    await expect('saving the HTML either succeeds or explains that a proxy blocked it', outcome === 'saved' || /proxy|blocked/i.test(msg), `${outcome}: ${msg}`, { defect: 'D2' });
    if (outcome === 'saved') {
      if (rendered) await mode('Rendered', 'Preview').click();
      if (rendered) await expect('the preview runs the edited script', await poll(async () => frame() && (await probe()).js, t => t === `JS-V2 ${MARK}`, 20000).then(() => true, () => false), `JS-V2 ${MARK}`);
      const body = await stored();
      await expect('the stored file still contains the script and the edit', body.includes('<script>') && body.includes(`JS-V2 ${MARK}`), body.slice(0, 60));
    }
    await shot('5-edited', page.locator('main'));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
