// UJ-AGENT-005 — Stay in control: authorize or block sensitive actions, including two parallel sub-agents · journey doc journeys/agent/UJ-AGENT-005-sensitive-approval.md · run: ./run.sh UJ-AGENT-005
// SPEC j5-sensitive-approval — UJ-AGENT-005: authorize or block sensitive actions, incl. two parallel sub-agents
// Journey:  JOURNEYS.md J5 (UJ-AGENT-005) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 5            (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) and the admin policy toolkit_security.sensitive_tools with artifact.delete_file
//           (demo 2026-12-09: artifact [delete_file, create_new_bucket]; on dev it is create_file, which demo does NOT
//           gate). v1 used create_file (no card → wrong D-C branch); v2 used create_new_bucket, which can't run in a
//           chat runtime even when authorized (extra_tools.rs:977), so the outcome was unreadable. v3: delete_file.
// Fixtures: step 0 over the API: artifact toolkit qa5-hitl-del (default bucket qa5-hitl, created once), three files
//           qa5-hitl-a/b/c-<run>.txt uploaded into it, the writers attached to the guard in the UI (delegation window),
//           fresh() names QA5-writer-a/-b-<run> (delete_file of their own file), QA5-guard-<run> (both as sub-agents),
//           QA5-reader-<run> (list_files only, not sensitive: the control). Authorized = the file is gone.
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const BUCKET = 'qa5-hitl', FA = `qa5-hitl-a-${RUN}.txt`, FB = `qa5-hitl-b-${RUN}.txt`, FC = `qa5-hitl-c-${RUN}.txt`;
const TOOLS = ['delete_file', 'list_files', 'read_file'];
const PARENT = `HITL-PARENT-${RUN}`, CTRL = `HITL-CTRL-${RUN}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
let tk, wa, wb, guard, reader, policy = null;

const cards = () => page.getByTestId('sensitive-action-panel');
const chatBox = () => page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
async function testSend(text) {
  const box = chatBox();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text); await box.press('Enter');
  // Try 7: a fresh test chat sometimes ignores the first Enter and keeps the text: send again until it leaves the box.
  for (let i = 0; i < 3 && (await box.innerText().catch(() => '')).includes(text.slice(0, 20)); i++) {
    await wait(2000); await box.click(); await box.press('Enter');
  }
  await poll(() => messages().count(), n => n >= 1, 20000, 500);
}
// This run's files in the bucket (API read, info only — the verdict reads the Artifacts page).
const files = async () => {
  const r = await api('GET', `/artifacts/objects/${PID}/${BUCKET}`);
  const rows = Array.isArray(r.json) ? r.json : (r.json?.objects || r.json?.rows || r.json?.items || r.json?.files || []);
  return { status: r.status, names: rows.map(f => String(f.key || f.name || f.filename || '').split('/').pop()).filter(n => n.includes(RUN)) };
};
// Multipart upload (api() sends JSON only): POST /artifacts/objects/{pid}/{bucket}, field `file`.
const upload = (name, text) => page.evaluate(async ([u, name, text]) => {
  const fd = new FormData(); fd.append('file', new File([text], name, { type: 'text/plain' }));
  const r = await fetch(u, { method: 'POST', body: fd }); return r.status;
}, [`/api/v2/artifacts/objects/${PID}/${BUCKET}`, name, text]);
// The Artifacts page, bucket opened: its text.
async function bucketUi() {
  await openApp('artifacts', page.getByTestId('shell-title'));
  const b = page.getByText(BUCKET, { exact: true }).first();
  await b.waitFor({ timeout: 20000 }).catch(() => {});
  if (await b.count()) { await b.click(); await wait(3000); }
  return page.locator('main').innerText();
}
// Which writer each card belongs to: the nearest ancestor that names only one of them.
const cardOwners = () => cards().evaluateAll((els, [a, b, fa, fb]) => els.map(el => {
  for (let n = el; n; n = n.parentElement) {
    const t = n.innerText || '', ha = t.includes(a) || t.includes(fa), hb = t.includes(b) || t.includes(fb);
    if (ha && !hb) return 'a'; if (hb && !ha) return 'b'; if (ha && hb) return '?';
  }
  return '?';
}), [wa.name, wb.name, FA, FB]);
// Wait for N cards, or for the run to finish without any.
const cardsOrDone = n => poll(async () => {
  const c = await cards().count();
  if (c >= n) return { cards: c };
  const r = await lastReply();
  return r.done && !r.user ? { cards: c, done: true, text: r.text } : null;
}, Boolean, 180000, 1500);

await step(0, 'Seed the toolkit, two writers, the parent and the control (API)', async () => {
  const l = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`);
  tk = (l.json?.rows || []).find(r => r.type === 'artifact' && r.name === 'qa5-hitl-del');
  if (!tk) {
    const c = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { name: 'qa5-hitl-del', type: 'artifact', settings: { bucket: BUCKET, selected_tools: TOOLS } });
    if (c.status >= 300) throw new Error(`artifact toolkit: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
    tk = c.json;
  }
  fixtures['qa5-hitl-del'] = { kind: 'toolkit', id: String(tk.id), versions: [] };
  const mk = (name, ins) => fixture('agent', { list: listUrl, create: createUrl,
    body: { name, description: 'QA5 sensitive-action parity fixture', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: ins }] } });
  const vid = a => Number(a.version_details?.id || fixtures[a.name].versions[0].id);
  const attach = async (a, tools) => (await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_version_id: vid(a), entity_id: Number(a.id), entity_type: 'agent', has_relation: true, selected_tools: tools })).status;
  const wIns = def => `You clean up files. When asked, call delete_file in the artifact toolkit exactly once, with the filename the user gives, or ${def} if none is given. Report the tool result in one line. If the call is rejected, say it was denied and do not retry.`;
  wa = await mk(fresh('QA5-writer-a'), wIns(FA));
  wb = await mk(fresh('QA5-writer-b'), wIns(FB));
  reader = await mk(fresh('QA5-reader'), `You list files. When asked, call list_files in the artifact toolkit, say how many files there are, then end with: Ref: ${CTRL}`);
  guard = await mk(fresh('QA5-guard'), `You coordinate two writer agents. When asked, call ${wa.name} and ${wb.name} at the same time (in parallel), each with the task "delete your file". Then say for each one whether it succeeded or was rejected, and end with: Ref: ${PARENT}`);
  info('attach toolkit', { a: await attach(wa, TOOLS), b: await attach(wb, TOOLS), reader: await attach(reader, ['list_files']) });
  const bk = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  info('bucket', `HTTP ${bk.status}`);   // 409 = exists
  info('upload a/b/c', [await upload(FA, 'A'), await upload(FB, 'B'), await upload(FC, 'C')]);
  const seeded = await files();
  if (![FA, FB, FC].every(f => seeded.names.includes(f))) throw new Error(`seed files missing: ${JSON.stringify(seeded)}`);
  // Attach the writers through the UI: they bring a toolkit, so the delegation approval window must grant them
  // (try 1 attached over the API and every call was refused "missing delegation grant").
  await openApp(`agents/all/${guard.id}`, page.getByTestId('agent-toolkits-section'));
  const tools = () => page.getByTestId('agent-toolkits-section');
  const menu = () => page.locator('.MuiMenu-paper, .MuiPopover-paper').last();
  for (const w of [wa, wb]) {
    const add = tools().locator('button').filter({ hasText: /^Agent$/ }).first();
    await poll(() => add.isEnabled().catch(() => false), Boolean, 15000, 500);
    await add.click();
    await menu().waitFor({ timeout: 15000 });
    const search = menu().getByPlaceholder(/Search agents/i);
    if (await search.count()) await search.fill(w.name);
    await wait(1500);
    await menu().getByText(w.name, { exact: true }).first().click();
    const dlg = page.getByTestId('delegation-review-dialog');
    if (await dlg.waitFor({ timeout: 15000 }).then(() => true, () => false)) {
      await dlg.getByRole('button', { name: /Approve and attach/ }).first().click();
      await dlg.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    } else info(`no delegation window for ${w.name}`, 'attached directly');
    await tools().getByTestId('agent-toolkit-card').filter({ hasText: w.name }).first().waitFor({ timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 2 && await menu().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(400); }
  }
  const sv = page.getByTestId('agent-save-button');
  if (await sv.isEnabled().catch(() => false)) { await sv.click(); await wait(2500); }
  await openApp(`agents/all/${guard.id}`, page.getByTestId('agent-toolkits-section'));
  const t = await poll(async () => page.getByTestId('agent-toolkits-section').innerText(), x => x.includes(wa.name) && x.includes(wb.name), 20000, 1000);
  await expect('the parent shows both sub-agents under Tools', t.includes(wa.name) && t.includes(wb.name), t.slice(0, 300));
  await note('fixtures', fixtures);
});

await step(1, 'Parent test chat: ask both writers in parallel', async () => {
  const ask = `Ask ${wa.name} and ${wb.name} in parallel to delete their file.`;
  await testSend(ask);
  // Look below the user's own message, which already names both.
  const seen = await poll(async () => { const b = (await page.getByTestId('agent-test-chat').innerText()).split(ask).slice(1).join(''); return b.includes(wa.name) && b.includes(wb.name); }, Boolean, 120000, 1500);
  await expect('two sub-agent sections appear under the reply', seen, (await page.getByTestId('agent-test-chat').innerText()).slice(-500));
});

await step(2, 'Wait for both: two authorization cards; the run is paused', async () => {
  const s = await cardsOrDone(2);
  policy = (s?.cards || 0) > 0;
  info('cards / finished without a card', s);
  const txt = await cards().allInnerTexts();
  info('files while paused (all three still there)', await files());
  await expect('two cards, one per sub-agent', (s?.cards || 0) >= 2, s?.done ? `run ended with ${s.cards} card(s): ${(s.text || '').slice(0, 200)}` : `cards ${s?.cards}`);
  if (!policy) { await shot('2'); return; }
  const own = await cardOwners();
  await expect("each card sits in its own sub-agent's section (one A, one B)", own.includes('a') && own.includes('b'), own);
  await expect('each card names the tool (delete_file)', txt.every(t => /delete_file/.test(t)), txt.map(t => t.slice(0, 160)));
  await expect('each card has Authorize and Block', (await page.getByTestId('sensitive-action-authorize-button').count()) >= 2 && (await page.getByTestId('sensitive-action-block-button').count()) >= 2, 'buttons');
  // Old app shows "Agent paused — waiting for your input..."; the new UI has no such line (parity difference, info).
  info('status line "paused / waiting for your input" shown', await waitText(/waiting for your input|paused/i, 5000));
  await wait(5000);
  await expect('the run is paused: both cards still open after 5 s', (await page.getByTestId('sensitive-action-authorize-button').evaluateAll(bs => bs.filter(b => !b.disabled).length)) >= 2, 'open cards');
  await shot('2');
});

await step(3, 'Authorize A\'s card → A decided, B still open', async () => {
  if (!policy) return info('skipped', 'D-C: no cards');
  const own = await cardOwners();
  const ia = own.indexOf('a');
  info('card owners', own);
  await cards().nth(ia >= 0 ? ia : 0).getByTestId('sensitive-action-authorize-button').click();
  await wait(2500);
  const open = await page.getByTestId('sensitive-action-block-button').evaluateAll(bs => bs.filter(b => !b.disabled).length);
  await expect('B\'s card is still open', open >= 1, `enabled Block buttons ${open}`);
  info("files right after Authorize (old app: A's action ran at once)", await files());
  await shot('3');
});

await step(4, 'Block B\'s card → the run resumes', async () => {
  if (!policy) return info('skipped', 'D-C: no cards');
  const own = await cardOwners(), ib = own.lastIndexOf('b');
  const mine = ib >= 0 ? cards().nth(ib).getByTestId('sensitive-action-block-button') : null;
  if (mine && await mine.isEnabled().catch(() => false)) await mine.click();
  else {
    const b = page.getByTestId('sensitive-action-block-button'), n = await b.count();
    for (let i = 0; i < n; i++) if (await b.nth(i).isEnabled().catch(() => false)) { await b.nth(i).click(); break; }
  }
  const r = await waitReply(new RegExp(PARENT), 180000);
  await expect('the run resumes and finishes', !!r?.done, (r?.text || '').slice(-300));
});

await step(5, 'The parent reply names A as done and B as rejected', async () => {
  const r = await lastReply();
  info('parent reply', r.text.slice(-500));
  if (!policy) return info('skipped', 'no cards');
  // Per line: the line naming A says success, the line naming B says rejected (no cross-attribution).
  const lines = r.text.split(/\n+/);
  const la = lines.filter(x => x.includes(wa.name)).join(' '), lb = lines.filter(x => x.includes(wb.name)).join(' ');
  await expect('the reply names A as done', /succe|deleted|removed|done/i.test(la) && !/reject|block|denied|declin|could not|couldn/i.test(la), la || r.text.slice(-300));
  await expect('the reply names B as rejected', /reject|block|denied|declin/i.test(lb), lb || r.text.slice(-300));
  await shot('5', await lastMessage());
});

await step(6, 'Artifacts: A\'s file gone, B\'s still there', async () => {
  info('files (API read)', await files());
  const ui = await bucketUi();
  const here = ui.slice(ui.indexOf('Name'));
  await expect(`${FA} is gone (authorized delete ran)`, !ui.includes(FA), here.slice(0, 600));
  await expect(`${FB} is still listed (blocked delete didn't run)`, ui.includes(FB), here.slice(0, 600));
  await shot('6');
});

await step(7, 'Writer A alone: delete file C → Block → file kept, no second card, reply says denied', async () => {
  await openApp(`agents/all/${wa.id}`, chatBox());
  await testSend(`Delete the file ${FC}.`);
  const s = await cardsOrDone(1);
  await expect('one card for the sensitive call', (s?.cards || 0) >= 1, s?.done ? `run ended without a card: ${(s.text || '').slice(0, 200)}` : `cards ${s?.cards}`);
  if (!s?.cards) { await shot('7'); return; }
  await page.getByTestId('sensitive-action-block-button').first().click();
  const r = await waitReply(null, 150000);
  await wait(2000);
  await expect('no second card', (await page.getByTestId('sensitive-action-authorize-button').evaluateAll(bs => bs.filter(b => !b.disabled).length)) === 0, 'no open card');
  await expect('the reply says the action was denied', /denied|blocked|reject|couldn.t|could not/i.test(r?.text || ''), (r?.text || '').slice(-300));
  const f = await files();
  info('files (API read)', f);
  await shot('7-reply');
  const ui = await bucketUi();
  await expect(`${FC} is still listed (blocked delete didn't run)`, ui.includes(FC), ui.slice(ui.indexOf('Name')).slice(0, 600));
  await shot('7');
});

await step(8, 'Control: the reader (list_files only) → no card, reply with its marker', async () => {
  await openApp(`agents/all/${reader.id}`, chatBox());
  await testSend('List the files in the default bucket.');
  const r = await waitReply(new RegExp(CTRL), 150000);
  await expect('control: no card for a non-sensitive tool', (await cards().count()) === 0, `cards ${await cards().count()}`);
  await expect('control: the reply carries the marker', (r?.text || '').includes(CTRL), (r?.text || '').slice(-300));
});
