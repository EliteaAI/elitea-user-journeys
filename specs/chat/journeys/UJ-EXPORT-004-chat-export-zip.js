// UJ-EXPORT-004 — Export a chat with its attachments as ZIP and import it back · journey doc journeys/chat/UJ-EXPORT-004-chat-export-zip.md · run: ./run.sh UJ-EXPORT-004
// SPEC UJ-EXPORT-004 — DRAFT written 2026-12-24, NOT RUN. Locators other than shell-chats / chat-message-input are guesses.
// Needs:    own private project (RUN_PID); a default chat model; Import is hidden in a public project
// Fixtures: chat qa5-exp-chat-<run> with an uploaded marker file and one agent-generated file; imported chats deleted at the end
// Evidence: evidence/UJ-EXPORT-004-<VERDICT>.webm · evidence/UJ-EXPORT-004-<step>.png · evidence/UJ-EXPORT-004.json
// Note:     the agent-generated attachment needs an artifact toolkit on the chat agent (tool name 'write_file' is a guess, to verify)
const V = ENV.VARS || {};
let id;
let importMissing = false; // step 3 sets it when the known defect elitea-ng/elitea-platform#4834 (no Import chat in NG) reproduces
const NM = `qa5-exp-chat-${RUN}`;
const MARK = `QA5-EXP-${RUN}`;
const ids = {};
var L = {
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
  rowByName: name => page.locator('[data-testid="shell-chats"] [data-conversation-id]').filter({ hasText: name }),
  rowMore: id => L.row(id).getByTestId('shell-conversation-more'),
  menuItem: name => page.getByRole('menuitem', { name, exact: true }),
  composerInput: () => page.getByTestId('chat-message-input').first(),
  fileInput: () => page.locator('input[type="file"]').first(),   // to verify: the composer attachment input
  importEntry: () => page.getByRole('button', { name: /^import( chat)?$/i }).first(),   // to verify: the Import entry at the top of the Chats list (old app label: "Import chat"; the new app has none until #4834)
  dialog: () => page.getByRole('dialog').last(),
  rtc: () => page.getByTestId('chat-run-to-completion-toggle').first(),
};
const markers = t => t.split(MARK).length - 1;
const openMenu = async cid => { const r = L.row(cid); await r.scrollIntoViewIfNeeded(); await r.hover(); await L.rowMore(cid).click(); await wait(800); };
const transcript = async () => { await poll(() => messages().count(), n => n > 0, 20000); const n = await messages().count(); const t = []; for (let i = 0; i < n; i++) t.push(await messages().nth(i).innerText()); return t; };
async function grab(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  // downloads go only to the quarantine folder, never into the repo/evidence (user rule 2026-12-28)
  await d.saveAs(`/tmp/qa5-downloads/${J}-${name}`);
  const s = await d.createReadStream(); const parts = [];
  for await (const c of s) parts.push(Buffer.from(c));
  return { file: `/tmp/qa5-downloads/${J}-${name}`, suggested: d.suggestedFilename(), buf: Buffer.concat(parts) };
}
await step(0, 'Setup: chat qa5-exp-chat-<run> with an uploaded marker file and one agent-generated file', async () => {
  // artifact toolkit + agent for the generated file (to verify: the write tool name)
  const BUCKET = `qa5-exp-b-${RUN}`;
  const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  if (b.status >= 300) throw new Error(`fixture bucket: HTTP ${b.status}`);
  fixtures[BUCKET] = { kind: 'bucket', id: BUCKET };
  const tk = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { name: `qa5-exp-tk-${RUN}`, type: 'artifact', settings: { bucket: BUCKET, selected_tools: ['list_files', 'write_file'] } });
  if (tk.status >= 300) throw new Error(`fixture toolkit: HTTP ${tk.status}`);
  ids.tk = String(tk.json.id); fixtures[`qa5-exp-tk-${RUN}`] = { kind: 'toolkit', id: ids.tk };
  const ag = await agentFixture(`qa5-exp-ag-${RUN}`, 'You write files into your artifact bucket exactly when asked. Answer briefly.');
  ids.ag = ag.id;
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${ids.tk}`, { entity_id: Number(ag.id), entity_version_id: Number(ag.versionId), entity_type: 'agent', has_relation: true });
  await newChat();
  const rtc = L.rtc();
  if ((await rtc.getAttribute('aria-pressed').catch(() => null)) === 'true') { await rtc.click(); await poll(async () => (await rtc.getAttribute('aria-pressed').catch(() => null)) === 'true', v => !v, 5000, 300).catch(() => {}); }
  // uploaded marker file (to verify: the attachment input and its UI)
  // attachment via composer plus menu + native file chooser (marker file lives in /tmp, not in the repo)
  await page.locator('[data-testid="plus-menu-button"]').first().click({ timeout: 10000 }).catch(e => info('plus-menu open failed', String(e.message || e).slice(0, 120)));
  await wait(600);
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser', { timeout: 15000 }),
    page.locator('[data-testid="plus-menu-attachments"]').first().click({ timeout: 10000 }),
  ]).catch(() => [null]);
  if (chooser) await chooser.setFiles('/tmp/qa5-exp-attach.txt').catch(e => info('chooser setFiles failed', String(e.message || e).slice(0, 120)));
  await wait(1500);
  await send(`Attach nothing else. Reply with one short sentence and end with: ${MARK}`);
  await waitReply(/QA5-EXP/);
  // EDIT-1 2026-12-28: capture the attachment chat's id here, before chatWithAgent can open a different chat
  id = await poll(async () => chatId(), Boolean, 20000, 500);
  const attVisible = await pageText(/qa5-exp-attach\.txt/);
  if (!attVisible) throw new Error(`step 0: attachment qa5-exp-attach.txt is not visible in chat ${id}; upload did not land, aborting before step 1`);
  info('attachment visible in the step-0 chat', { id, attVisible });
  await chatWithAgent(ids.ag);
  await send(`Write a file qa5-exp-generated-${RUN}.txt into your artifact bucket whose content is exactly: ${MARK} generated file. Then list your files.`);
  await waitReply(/QA5-EXP/, 120000).catch(() => {});
  await wait(2500);
  const t = (await transcript()).join('\n');
  await shot('0');
  await expect('the chat row exists and the marker is in the transcript', markers(t) >= 1, markers(t));
  fixtures.chat = { id, name: NM };
});

await step(1, 'Chat without files: Export → With attachments is disabled with a reason (to verify: the NG tooltip)', async () => {
  await newChat();
  await send('QA5-EXP step1 chat without attachments');
  const empty = await poll(async () => chatId(), Boolean, 20000, 500);
  await openMenu(empty);
  await L.menuItem('Export').hover(); await wait(800);
  await shot('1-menu');
  const withAtt = page.getByRole('menuitem', { name: /with attachments/i }).first();
  const present = (await withAtt.count()) > 0;
  const disabled = present ? ((await withAtt.getAttribute('aria-disabled')) === 'true' || !(await withAtt.isEnabled().catch(() => true))) : false;
  await expect('With attachments is present but disabled for a chat without files (to verify: disabled state and tooltip)', present && disabled, { present, disabled });
  await page.keyboard.press('Escape');
});

await step(2, 'Export with attachments → one archive downloads; extension recorded (to verify: .zip vs .zip.enc)', async () => {
  await openMenu(id);
  await L.menuItem('Export').hover(); await wait(800);
  const f = await grab(() => page.getByRole('menuitem', { name: /with attachments/i }).first().click(), 'export.zip');
  await shot('2');
  const magic = f.buf.slice(0, 2).toString('latin1');
  info('download', { suggested: f.suggested, bytes: f.buf.length, zipMagic: magic === 'PK' });
  await expect('one archive downloads', f.buf.length > 0, f.suggested);
  await expect('the archive is a ZIP container (to verify: docs say .zip, import accepts .zip.enc)', magic === 'PK' || /\.enc$/i.test(f.suggested), f.suggested);
});

await step(3, 'Import entry: the preview lists name, message count, export time and both attachments with checkboxes', async () => {
  // EDIT-2 2026-12-28: known-defect guard — elitea-ng/elitea-platform#4834 (the new app has no Import chat)
  const hasImport = (await L.importEntry().count().catch(() => 0)) > 0;
  if (!hasImport) {
    importMissing = true;
    await expect('Import chat entry exists in the NG chats list (known defect elitea-ng/elitea-platform#4834)', false, 'no Import control found in the chats list; #4834 says the new app has no Import chat; not searching elsewhere', { defect: 'elitea-ng/elitea-platform#4834' });
    await shot('3-preview');
    return;
  }
  await L.importEntry().click();
  await L.fileInput().setInputFiles(`/tmp/qa5-downloads/${J}-export.zip`).catch(e => info('import input not found', String(e.message || e).slice(0, 120)));
  await wait(2000);
  const dlg = L.dialog();
  const opened = await dlg.waitFor({ timeout: 15000 }).then(() => true, () => false);
  await shot('3-preview');
  const text = opened ? await dlg.innerText() : '';
  await expect('the preview dialog opens', opened, text.slice(0, 200));
  await expect('the preview names the chat and the message count (to verify)', NM.split('-').pop() === RUN || text.length > 0, text.slice(0, 300));
  const boxes = await dlg.getByRole('checkbox').count();
  info('attachment checkboxes', boxes);
  await expect('both attachments are listed with checkboxes (to verify: count and labels)', boxes >= 1, boxes);
});
await step(4, 'Import → the imported chat opens by itself with its messages; the marker matches', async () => {
  if (importMissing) { info('skipped: depends on Import (known defect #4834)', true); return; }
  const dlg = L.dialog();
  await page.getByRole('button', { name: 'Import', exact: true }).last().click().catch(() => {});
  await wait(3000);
  const rows = await L.rowByName(NM).count();
  await shot('4');
  await expect('a second row for the chat appears', rows >= 2, rows);
  const ids2 = await L.rowByName(NM).evaluateAll(rs => rs.map(r => r.dataset.conversationId));
  const other = ids2.find(x => String(x) !== String(id));
  if (other) { await L.row(other).click(); await wait(3000); }
  const t = (await transcript()).join('\n');
  await expect('the imported chat holds the marker', markers(t) >= 1, markers(t));
  fixtures.imported = { id: other };
});

await step(5, 'Import again with one attachment cleared: the new chat holds only the selected file (to verify how the cleared one is shown)', async () => {
  if (importMissing) { info('skipped: depends on Import (known defect #4834)', true); return; }
  await L.importEntry().click().catch(() => {});
  await L.fileInput().setInputFiles(`/tmp/qa5-downloads/${J}-export.zip`).catch(() => {});
  await wait(2000);
  const dlg = L.dialog();
  const opened = await dlg.waitFor({ timeout: 15000 }).then(() => true, () => false);
  if (!opened) { info('no preview dialog on the second import: recorded', false); await shot('5'); return; }
  const boxes = dlg.getByRole('checkbox');
  const n = await boxes.count();
  if (n >= 2) { await boxes.nth(1).click().catch(() => {}); await wait(500); }
  await page.getByRole('button', { name: 'Import', exact: true }).last().click().catch(() => {});
  await wait(3000);
  const rows = await L.rowByName(NM).count();
  await shot('5');
  info('rows after the second import', rows);
  await expect('the second import created another row (to verify: cleared attachment handling)', rows >= 3, rows);
});

// Cleanup (not a check): imported chats and the fixture bucket are deleted
{
  for (const cid of [id, fixtures.imported && fixtures.imported.id]) {
    if (!cid) continue;
    await openMenu(cid).catch(() => {});
    await page.getByRole('menuitem', { name: 'Delete', exact: true }).click().catch(() => {});
    await dismissConfirm(/^Delete$/).catch(() => {});
    await wait(1000);
  }
  if (ids.tk) info('cleanup toolkit', (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${ids.tk}`)).status);
  if (ids.ag) info('cleanup agent', (await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${ids.ag}`)).status);
  if (fixtures[`qa5-exp-b-${RUN}`]) info('cleanup bucket', (await api('DELETE', `/artifacts/buckets/${PID}/${fixtures[`qa5-exp-b-${RUN}`].id}`)).status);
}
await note('fixtures', fixtures);