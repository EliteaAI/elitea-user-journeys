// UJ-GUARDRAIL-001 — Authorize a sensitive tool call: the agent asks first and deletes only after Authorize · journey doc journeys/guardrail/UJ-GUARDRAIL-001-authorize-sensitive-tool.md · run: ./run.sh UJ-GUARDRAIL-001
// SPEC j1-authorize-sensitive-tool — The agent must ask before it deletes a file; it deletes only after the user authorizes
// Journey:  JOURNEYS.md J1 (UJ-GUARDRAIL-001) · feature guardrails · written 2026-12-09 by dzianisslava
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file as a sensitive action (an administrator sets it in
//           Admin portal → Guardrails; this spec does not change it); the user may create buckets, toolkits and agents in the
//           project; a tool-calling default model; English UI
// Fixtures: step 0 seeds a bucket with two text files (one to delete, one control), an Artifact toolkit (list_files, read_file,
//           delete_file) and an agent over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

// Privacy: the public journeys repo gets these frames, so every full-page frame is clipped to the main area (the sidebar shows the user's
// name, avatar, project and chat list; on Artifacts the bucket list shows other buckets) and the user's name label above chat bubbles is hidden
let crop = 248;
const hideUserName = () => page.evaluate(() => {
  const me = [...document.querySelectorAll('div,span,p')].filter(e => { const r = e.getBoundingClientRect(); return r.x < 248 && r.y > innerHeight * 0.9 && !e.children.length && e.textContent.trim().length > 3; }).map(e => e.textContent.trim())[0];
  if (me) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === me && e.getBoundingClientRect().x >= 248) e.style.visibility = 'hidden';
}).catch(() => {});
const _shot = shot;
shot = async (name, locator) => {
  if (locator) return _shot(name, locator);
  await hideUserName();
  const vp = page.viewportSize() || { width: 1280, height: 720 };
  await page.screenshot({ path: `${OUT}/evidence/${J}-${name}.png`, clip: { x: crop, y: 0, width: vp.width - crop, height: vp.height }, timeout: 15000 }).catch(() => {});
  return `evidence/${J}-${name}.png`;
};

const BUCKET = fresh('qa5-guard');
const TK = fresh('QA5-guard-tk');
const AG = fresh('QA5-guardian');
const TARGET = `qa5-delete-me-${RUN}.txt`;
const KEEP = `qa5-keep-me-${RUN}.txt`;
const M = `GRD-${RUN}`;
const vis = async l => l.isVisible().catch(() => false);
const panel = () => page.getByTestId('sensitive-action-panel').last();
let agent, toolkit, chat, tab;

const inBucket = async name => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(KEEP, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  return { present: await vis(tab.getByText(name, { exact: true }).first()), keepPresent: await vis(tab.getByText(KEEP, { exact: true }).first()) };
};

try {
  await step(0, 'Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[TARGET, `to be deleted ${M}\n`], [KEEP, `must stay ${M}\n`]]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You manage files in a bucket through the artifact toolkit. When the user asks to delete a file, call delete_file with exactly that file name, then report exactly what the tool returned. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    crop = 548;
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByText(KEEP, { exact: true }).first());
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, codes.join('/'), t.status, a.status, p.status] });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'Ask the agent in chat to delete the file', async () => {
    crop = 248;
    await chatWithAgent(agent.id); chat = chatId();
    await send(`Delete the file ${TARGET} with the delete_file tool, then tell me what the tool returned.`);
    const shown = await poll(() => vis(panel()), Boolean, 150000, 1000);
    await shot('1-chat');
    await expect('the agent starts and a sensitive-action card appears', shown, shown ? 'card visible' : 'no card');
  });

  await step(2, 'The card names the action, shows its parameters and a policy message, and offers three choices', async () => {
    const p = panel();
    const text = (await p.innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('2-card', p);
    await expect('the title is "Sensitive Action Authorization Required"', /Sensitive Action Authorization Required/i.test(text), text.slice(0, 200));
    await expect('the card says the agent is about to perform delete_file', /about to perform/i.test(text) && /delete_file/i.test(text), text.slice(0, 300));
    info(text.includes(TARGET) ? 'Parameters are expanded when the card opens' : 'Parameters are collapsed when the card opens (old docs and TMS ELITEA-1007: expanded by default)', text.slice(0, 200));
    const params = p.getByText(/Parameters/).first();
    if (await vis(params)) { await params.click().catch(() => {}); await wait(500); }
    const open = (await p.innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('2-card-params', p);
    await expect('the parameters name the file the agent wants to delete', open.includes(TARGET), open.slice(0, 400));
    await expect('a policy message is shown', /(requires|approval|authoriz|organization|policy)/i.test(open.replace(/Sensitive Action Authorization Required/i, '')), open.slice(0, 400));
    await expect('Authorize, Block and Block with comment are offered', await vis(page.getByTestId('sensitive-action-authorize-button').last()) && await vis(page.getByTestId('sensitive-action-block-button').last()) && await vis(page.getByTestId('sensitive-action-block-with-comment-button').last()), 'buttons');
  });

  await step(3, 'While the card waits, nothing is deleted and sending is blocked', async () => {
    await wait(15000);
    const still = await vis(panel());
    const n0 = await messages().count();
    await composer().click().catch(() => {});
    await page.keyboard.insertText('Test message while blocked').catch(() => {});
    await shot('3-send-disabled');
    const sendOff = await page.getByRole('button', { name: 'Send', exact: true }).first().isDisabled().catch(() => false);
    await composer().press('Enter').catch(() => {});
    await wait(3000);
    const n1 = await messages().count();
    await composer().fill('').catch(() => {});
    await shot('3-waiting');
    await expect('the card is still there after 15 s (no auto-timeout, no auto-approve)', still, still ? 'card visible' : 'card gone');
    await expect('the Send button is disabled while the card is open', sendOff, sendOff ? 'disabled' : 'enabled');
    await expect('pressing Enter in the input sends nothing while the card is open', n1 === n0, `messages ${n0} → ${n1}`);
    const f = await inBucket(TARGET);
    await tab.screenshot({ path: `${OUT}/evidence/${J}-3-bucket.png`, clip: { x: 548, y: 0, width: 732, height: 720 } }).catch(() => {});
    await expect('the file is still in the bucket (Artifacts, other tab)', f.present, f.present ? 'present' : 'missing');
    await tab.close().catch(() => {}); tab = null;
    await page.bringToFront();
  });

  await step(4, 'Authorize: the card closes, the agent resumes and reports the deletion', async () => {
    await page.getByTestId('sensitive-action-authorize-button').last().click();
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    const r = await waitReply(/(delet|remov)/i, 150000);
    await shot('4-reply', await lastMessage());
    await expect('the card closes after Authorize', gone, gone ? 'closed' : 'still visible');
    await expect('the agent finishes and says the file was deleted', !!r && !r.user && /(delet|remov)/i.test(r.text) && r.text.includes(TARGET), r ? r.text.replace(/\s+/g, ' ').slice(-240) : 'no reply');
  });

  await step(5, 'The file is gone from the bucket, the other file stays, and the chat works again', async () => {
    const f = await inBucket(TARGET);
    await tab.screenshot({ path: `${OUT}/evidence/${J}-5-bucket.png`, clip: { x: 548, y: 0, width: 732, height: 720 } }).catch(() => {});
    await expect('the deleted file is no longer in Artifacts', !f.present, f.present ? 'still present' : 'gone');
    await expect('the other file is still there', f.keepPresent, f.keepPresent ? 'present' : 'missing');
    await tab.close().catch(() => {}); tab = null;
    await page.bringToFront();
    await composer().click();
    await composer().fill(`Reply with exactly: PING ${M}`);
    const sendOn = await page.getByRole('button', { name: 'Send', exact: true }).first().isEnabled().catch(() => false);
    await expect('the Send button is enabled again', sendOn, sendOn ? 'enabled' : 'disabled');
    await send('');
    const r = await waitReply(new RegExp(`PING ${M}`), 90000);
    await shot('5-next', await lastMessage());
    await expect('a new message is answered normally', !!r && r.text.includes(`PING ${M}`), r ? r.text.slice(-160) : 'no reply');
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
