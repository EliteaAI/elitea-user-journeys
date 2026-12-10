// CTRL ctrl-authorize-single — control for UJ-AGENT-005 step 3/5: does Authorize run the sensitive tool when ONE agent
// asks (no parallel sub-agents)? Same artifact toolkit qa5-hitl-bkt and create_new_bucket as j5.
// Then the same request with the toolkit's non-sensitive twin (create_file) to show the toolkit itself works.
// Repro: ./run.sh ctrl-authorize-single · fresh agents every run.
page.on('dialog', d => d.accept().catch(() => {}));
const BK = `qa5-hitl-s-${RUN}`, FILE = `qa5-hitl-s-${RUN}.txt`, BUCKET = 'qa5-hitl';
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const cards = () => page.getByTestId('sensitive-action-panel');
const chatBox = () => page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
let tk, w;
async function testSend(text) {
  const box = chatBox();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
}
const cardsOrDone = n => poll(async () => {
  const c = await cards().count();
  if (c >= n) return { cards: c };
  const r = await lastReply();
  return r.done && !r.user ? { cards: c, done: true, text: r.text } : null;
}, Boolean, 180000, 1500);
async function thoughts(name) {
  const t = page.getByTestId('agent-test-chat').getByText(/^Thought for/).last();
  if (await t.count()) { await t.click().catch(() => {}); await wait(1200); }
  await shot(name);
  return (await page.getByTestId('agent-test-chat').innerText()).slice(-1500);
}

await step(0, 'Seed one writer with the sensitive create_new_bucket and the plain create_file (API)', async () => {
  const l = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`);
  tk = (l.json?.rows || []).find(r => r.type === 'artifact' && r.name === 'qa5-hitl-bkt');
  if (!tk) throw new Error('toolkit qa5-hitl-bkt missing: run ./run.sh 5 first');
  w = await fixture('agent', { list: listUrl, create: createUrl, body: { name: fresh('QA5-solo'), description: 'QA5 control', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: `Call exactly the one tool the user names, once, with the arguments the user gives. Then quote the tool result verbatim on one line. If the call is rejected, say it was denied.` }] } });
  const vid = Number(w.version_details?.id || fixtures[w.name].versions[0].id);
  const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_version_id: vid, entity_id: Number(w.id), entity_type: 'agent', has_relation: true, selected_tools: ['create_new_bucket', 'create_file', 'list_files'] });
  info('attach', r.status);
  await note('fixtures', fixtures);
});

await step(1, 'One agent, one sensitive call → Authorize → the bucket is created', async () => {
  await openApp(`agents/all/${w.id}`, chatBox());
  await testSend(`Call create_new_bucket with bucket_name ${BK}.`);
  const s = await cardsOrDone(1);
  await expect('one card', (s?.cards || 0) >= 1, s);
  if (!s?.cards) return;
  await cards().first().getByTestId('sensitive-action-authorize-button').click();
  const r = await waitReply(null, 150000);
  info('reply', (r?.text || '').slice(-400));
  info('thoughts', await thoughts('1-thoughts'));
  await expect('the reply does not say denied/rejected', !/denied|reject|block/i.test(r?.text || ''), (r?.text || '').slice(-300));
  await openApp('artifacts', page.getByTestId('shell-title'));
  const ui = (await poll(async () => { const t = await page.locator('main').innerText(); return t.includes(BK) ? t : null; }, Boolean, 20000, 1000)) || await page.locator('main').innerText();
  await expect(`bucket ${BK} is listed on Artifacts`, ui.includes(BK), ui.slice(0, 500));
});

await step(2, 'Same agent, non-sensitive create_file → no card, the file is written', async () => {
  await openApp(`agents/all/${w.id}`, chatBox());
  await testSend(`Call create_file with filename ${FILE} and filedata 'S'.`);
  const s = await cardsOrDone(1);
  await expect('no card for create_file', !s?.cards, s);
  info('reply', (s?.text || '').slice(-300));
  await openApp('artifacts', page.getByTestId('shell-title'));
  const b = page.getByText(BUCKET, { exact: true }).first();
  if (await b.count()) { await b.click(); await wait(2500); }
  const ui = await page.locator('main').innerText();
  await expect(`${FILE} is listed in ${BUCKET}`, ui.includes(FILE), ui.slice(0, 500));
});
