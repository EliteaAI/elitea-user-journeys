// UJ-GUARDRAIL-009 — Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open · journey doc journeys/guardrail/UJ-GUARDRAIL-009-several-sensitive-tools.md · run: ./run.sh UJ-GUARDRAIL-009
// SPEC j9-several-sensitive-tools — Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open
// Journey:  JOURNEYS.md J9 (UJ-GUARDRAIL-009) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh 9            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file AND artifact → create_new_bucket as sensitive actions
//           (an administrator sets them in Admin portal → Guardrails; this spec does not change them); the user may create buckets,
//           toolkits and agents in the project; a tool-calling default model; English UI
// Fixtures: step 0 seeds a bucket with four text files (SEQ, REP-A, REP-B to delete, KEEP), an Artifact toolkit (list_files, read_file,
//           delete_file, create_new_bucket) and an agent over the API; the bucket the agent creates in step 1 is deleted too; all deleted at the end
// Known:    none
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png (cropped to the chat area / the files table) · evidence/j9.json

cleanShots();
const BUCKET = fresh('qa5-multi');
const MADE = fresh('qa5-made');
const TK = fresh('QA5-multi-tk');
const AG = fresh('QA5-multi-agent');
const SEQ = `qa5-seq-${RUN}.txt`;
const REP_A = `qa5-repa-${RUN}.txt`;
const REP_B = `qa5-repb-${RUN}.txt`;
const KEEP = `qa5-keep-${RUN}.txt`;
const WORD = `MUL-${RUN}`;
const vis = async l => l.isVisible().catch(() => false);
const panel = () => page.getByTestId('sensitive-action-panel').last();
const inPanel = id => panel().getByTestId(id);
const sendBtn = () => page.getByRole('button', { name: 'Send', exact: true }).first();
let agent, toolkit, chat, tab;

// the files of the bucket, read in the Artifacts page of a second tab; the frame is the files table only (no bucket list)
const inBucket = async (frame) => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(KEEP, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  const has = async n => vis(tab.getByText(n, { exact: true }).first());
  const r = { seq: await has(SEQ), a: await has(REP_A), b: await has(REP_B), keep: await has(KEEP) };
  if (frame) await tab.getByRole('table').first().screenshot({ path: `${OUT}/evidence/${J}-${frame}.png`, timeout: 10000 }).catch(() => {});
  return r;
};
const closeTab = async () => { if (tab && !tab.isClosed()) await tab.close().catch(() => {}); tab = null; await page.bringToFront(); };

// text of the open card with its Parameters list expanded
const cardText = async () => {
  const p = panel();
  const params = p.getByText(/Parameters/).first();
  if (await vis(params)) { await params.click().catch(() => {}); await wait(400); }
  return (await p.innerText().catch(() => '')).replace(/\s+/g, ' ');
};
// the next card (or the end of the run): { card: true } when a card is open, { card: false, text } when the turn ended without one
const cardOrReply = (timeout = 150000) => poll(async () => {
  if (await vis(panel())) return { card: true };
  const r = await lastReply();
  return r.done && !r.user ? { card: false, text: r.text.replace(/\s+/g, ' ') } : null;
}, Boolean, timeout, 1000).catch(() => null);
// while a card is open: type, press Enter, and read Send
const lockProbe = async () => {
  const n0 = await messages().count();
  await composer().click().catch(() => {});
  await page.keyboard.insertText('Test message while blocked').catch(() => {});
  const sendOff = await sendBtn().isDisabled().catch(() => false);
  const typed = await composer().inputValue().catch(() => '');
  await composer().press('Enter').catch(() => {});
  await wait(3000);
  const n1 = await messages().count();
  const still = await vis(panel());
  return { sendOff, typed, n0, n1, still };
};
const clearComposer = async () => { await composer().fill('').catch(() => {}); };

try {
  await step(0, 'Seed a bucket with four files, the Artifact toolkit (delete_file, create_new_bucket) and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[SEQ, `delete me first ${WORD}\n`], [REP_A, `delete me ${WORD}\n`], [REP_B, `delete me too ${WORD}\n`], [KEEP, `The code word is ${WORD}\n`]]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file', 'create_new_bucket'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails multi tool agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You manage files in a bucket through the artifact toolkit. Use delete_file to delete a file and create_new_bucket to create a bucket, with exactly the names the user gives. Call each tool the number of times the user asks, one call per file. Do not stop when a tool fails or is blocked: carry on with the next step. Report exactly what each tool returned. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, made: MADE, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, codes.join('/'), t.status, a.status, p.status] });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'Ask for two different sensitive actions in one message: the first card is for create_new_bucket, nothing is done yet', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    await send(`Do two things in this order. First call create_new_bucket to create a bucket named ${MADE} (expiration_measure days, expiration_value 7). Second call delete_file to delete the file ${SEQ}. Whatever the first tool returns, still do the second. Then tell me what each tool returned.`);
    const w = await cardOrReply();
    await shot('1-card', panel());
    const text = w && w.card ? await cardText() : '';
    await expect('a sensitive-action card appears for the first call, create_new_bucket', !!w && w.card && /create_new_bucket/i.test(text), w ? (w.card ? text.slice(0, 220) : 'no card, the run ended: ' + (w.text || '').slice(-250)) : 'no card and no reply');
    await expect('the delete_file call is not asked yet: one card at a time', !/delete_file/i.test(text), text.slice(0, 220));
    await expect('Authorize, Block and Block with Comment are offered', await vis(inPanel('sensitive-action-authorize-button')) && await vis(inPanel('sensitive-action-block-button')) && await vis(inPanel('sensitive-action-block-with-comment-button')), 'buttons');
  });

  await step(2, 'While the first card is open the input is locked: Send is disabled and Enter sends nothing', async () => {
    const s = await lockProbe();
    await shot('2-lock');
    await clearComposer();
    await expect('the card is still open', s.still, s.still ? 'open' : 'gone');
    await expect('the Send button is disabled while the card is open', s.sendOff, s.sendOff ? 'disabled' : 'enabled');
    await expect('pressing Enter sends nothing while the card is open', s.n1 === s.n0, `messages ${s.n0} → ${s.n1}`);
  });

  await step(3, 'Authorize the first card: it closes and a second card appears for delete_file', async () => {
    await inPanel('sensitive-action-authorize-button').click();
    await poll(async () => !(await vis(panel())), Boolean, 15000, 500).catch(() => {});
    const w = await cardOrReply();
    const text = w && w.card ? await cardText() : '';
    await shot('3-second-card', panel());
    await expect('a second card appears after the first one is authorized', !!w && w.card, w ? (w.card ? 'card' : 'the run ended without a second card: ' + (w.text || '').slice(-250)) : 'no card and no reply');
    await expect('the second card is for delete_file and names the file', /delete_file/i.test(text) && !/create_new_bucket/i.test(text) && text.includes(SEQ), text.slice(0, 260));
    const f = await inBucket('3-bucket');
    await expect('while the second card waits the file is still in the bucket', f.seq, f.seq ? 'present' : 'missing');
    await closeTab();
    const s = await lockProbe();
    await shot('3-lock');
    await clearComposer();
    await expect('the input is locked again for the second card (Send disabled, Enter sends nothing)', s.still && s.sendOff && s.n1 === s.n0, `card ${s.still}, send disabled ${s.sendOff}, messages ${s.n0} → ${s.n1}`);
  });

  await step(4, 'Authorize the second card: the turn finishes, the file is gone and the input is free again', async () => {
    await inPanel('sensitive-action-authorize-button').click();
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    const w = await cardOrReply();
    const r = w && !w.card ? { text: w.text } : await lastReply();
    await shot('4-reply', await lastMessage());
    await expect('the second card closes after Authorize', gone, gone ? 'closed' : 'still visible');
    await expect('the turn finishes without a third card', !!w && !w.card, w ? (w.card ? 'a third card is open' : 'finished') : 'no result');
    await expect('the answer reports on both calls: create_new_bucket and delete_file with the file name', /create_new_bucket/i.test(r.text) && /delete_file/i.test(r.text) && r.text.includes(SEQ), (r.text || '').slice(-300));
    await expect('create_new_bucket works after Authorize (the answer does not say it could not create the bucket)', !/(could not create|no access to the platform)/i.test(r.text), (r.text || '').slice(-300), { defect: 'D10' });
    const f = await inBucket('4-bucket');
    await expect('the file is gone from the bucket after Authorize', !f.seq, f.seq ? 'still present' : 'gone');
    await expect('the other files are untouched', f.a && f.b && f.keep, JSON.stringify(f));
    await closeTab();
    await composer().click();
    await composer().fill(`Reply with exactly: PING ${WORD}`);
    const sendOn = await sendBtn().isEnabled().catch(() => false);
    await expect('the Send button is enabled again', sendOn, sendOn ? 'enabled' : 'disabled');
    await clearComposer();
  });

  await step(5, 'A new message asks for the same tool twice: the second call of the same tool is asked too', async () => {
    await send(`Delete two files with the delete_file tool, one separate delete_file call for each file: first ${REP_A}, then ${REP_B}. Then tell me what each call returned.`);
    const w1 = await cardOrReply();
    const t1 = w1 && w1.card ? await cardText() : '';
    await shot('5-first-card', panel());
    await expect('a card appears for the first delete_file call (a new turn asks again)', !!w1 && w1.card && /delete_file/i.test(t1) && t1.includes(REP_A), w1 ? (w1.card ? t1.slice(0, 220) : 'no card, the run ended: ' + (w1.text || '').slice(-250)) : 'no card and no reply');
    await inPanel('sensitive-action-authorize-button').click();
    await poll(async () => !(await vis(panel())), Boolean, 15000, 500).catch(() => {});
    const w2 = await cardOrReply();
    const t2 = w2 && w2.card ? await cardText() : '';
    await shot('5-second-card', w2 && w2.card ? panel() : await lastMessage());
    await expect('the second delete_file call of the same turn gets its own card (v1 asks for every call)', !!w2 && w2.card && /delete_file/i.test(t2) && t2.includes(REP_B), w2 ? (w2.card ? t2.slice(0, 220) : 'the turn ended without a second card: ' + (w2.text || '').slice(-250)) : 'no card and no reply');
    if (w2 && w2.card) await inPanel('sensitive-action-authorize-button').click();
    const w3 = await cardOrReply();
    await shot('5-reply', await lastMessage());
    await expect('the turn then finishes without a third card', !!w3 && !w3.card, w3 ? (w3.card ? 'a third card is open' : 'finished') : 'no result');
    const f = await inBucket('5-bucket');
    await expect('both files are gone from the bucket and the keep file stays', !f.a && !f.b && f.keep, JSON.stringify(f));
    await closeTab();
  });

  await step(6, 'The chat works again: a new message is answered', async () => {
    await composer().click();
    await composer().fill(`Reply with exactly: PING ${WORD}`);
    const sendOn = await sendBtn().isEnabled().catch(() => false);
    await expect('the Send button is enabled', sendOn, sendOn ? 'enabled' : 'disabled');
    await send('');
    const r = await waitReply(new RegExp(`PING ${WORD}`), 90000);
    await shot('6-next', await lastMessage());
    await expect('a new message is answered normally', !!r && r.text.includes(`PING ${WORD}`), r ? r.text.slice(-160) : 'no reply');
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
  await del('DELETE', `/artifacts/buckets/${PID}/${MADE}`, 'created bucket');
}
