// UJ-AGENT-023 — Move work from the old app to the new one: a file exported by dev opens in NG · journey doc journeys/agent/UJ-AGENT-023-old-app-file-into-ng.md · run: ./run.sh UJ-AGENT-023
// SPEC UJ-AGENT-023 — DRAFT written 2026-12-22, NOT RUN. Locators are those of UJ-AGENT-006 (import dialog, test chat, toolkits section); other locators are guesses.
// Needs:    own private project (RUN_PID). Optional real old-app file: SPEC_VARS="OLD_FILE:'/path/to/file'" in round.env (run-code has no require/process)
// Fixtures: imported copies are listed in `fixtures` for cleanup
// Evidence: evidence/UJ-AGENT-023-<VERDICT>.webm · evidence/UJ-AGENT-023-<step>.png · evidence/UJ-AGENT-023.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const V = ENV.VARS || {};
const MARK = `QA5-OLD-${RUN}`, AG = `QA5-oldfile-${RUN}`;
const newestUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=50&sort_by=created_at&sort_order=desc`;
const dlg = () => page.getByTestId('agents-import-dialog');
const tools = () => page.getByTestId('agent-toolkits-section');

// The old-app shape as the docs show it (frontmatter + Markdown body).
const synthetic = `---
name: ${AG}
description: QA5 agent in the old app format
model: gpt-4o-2024-11-20
temperature: 0.2
max_tokens: 2048
agent_type: openai
step_limit: 25
internal_tools:
- data_analysis
---

# Agent Instructions

You are the old-app agent. Answer in one short sentence, then end every answer with: Ref: ${MARK}
`;

let file, synthetic_used = false, copy, exported;

async function importFile(f, label) {
  await openApp('agents', page.getByTestId('agents-import-button'));
  try {
    await page.getByTestId('agents-import-input').setInputFiles(f);
  } catch (e) {
    if (typeof f !== 'string') throw e;   // a bad real path falls back to the synthetic file once
    info('old file', { source: 'real path not usable, falling back to synthetic', err: String(e.message || e).slice(0, 120) });
    synthetic_used = true;
    f = file = { name: `${AG}.agent.md`, mimeType: 'text/markdown', buffer: Buffer.from(synthetic) };
    await page.getByTestId('agents-import-input').setInputFiles(f);
  }
  const opened = await dlg().waitFor({ timeout: 20000 }).then(() => true, () => false);
  await wait(1500);
  const txt = opened ? await dlg().innerText() : '';
  if (opened) await shot(label, dlg());
  return { opened, txt };
}

async function confirmImport(label) {
  await page.getByTestId('agents-import-confirm').click();
  const done = await page.getByTestId('agents-import-done').waitFor({ timeout: 60000 }).then(() => true, () => false);
  const txt = await dlg().innerText().catch(() => '');
  await shot(label, dlg());
  await btn('Done', dlg()).click().catch(() => page.keyboard.press('Escape'));
  return { done, txt };
}

await step(0, 'Choose the old file (real or synthetic)', async () => {
  const real = V.OLD_FILE || null;
  if (real) {
    file = real;   // path string; setInputFiles validates it at upload time (importFile falls back to synthetic)
    info('old file', { source: 'real (SPEC_VARS OLD_FILE)', name: String(real).split('/').pop() });
  }
  if (!file) {
    synthetic_used = true;
    file = { name: `${AG}.agent.md`, mimeType: 'text/markdown', buffer: Buffer.from(synthetic) };
    info('old file', { source: 'synthetic: docs format, NOT a real export from dev', name: file.name });
  }
  await expect('an old file is chosen', !!file, 'no file');
  await note('old file', { synthetic: synthetic_used });
});

await step(1, 'Agents → Import → the dialog lists the agent', async () => {
  const r = await importFile(file, '1');
  await expect('the import dialog opens', r.opened, 'agents-import-dialog');
  info('import preview', r.txt.slice(0, 1200));
  await expect('no refusal is shown', (await page.getByTestId('agents-import-refusal').count()) === 0, r.txt.slice(0, 200));
  await expect('the dialog lists an agent', /agent/i.test(r.txt), r.txt.slice(0, 300));
  info('model line (look for the model or the project fallback)', (r.txt.match(/.{0,40}(gpt|model|claude).{0,60}/i) || ['no model text'])[0]);
});

await step(2, 'Import → done view', async () => {
  const before = new Set(((await api('GET', newestUrl)).json?.rows || []).map(r => String(r.id)));
  const d = await confirmImport('2');
  await expect('the import finishes with the done view', d.done, d.txt.slice(0, 300));
  await expect('no "The import failed" message', !/The import failed/.test(d.txt), d.txt.slice(0, 300));
  const rows = ((await api('GET', newestUrl)).json?.rows || []).filter(r => !before.has(String(r.id)));
  copy = rows.find(r => r.type !== 'pipeline') || rows[0];
  await expect('a new agent exists', !!copy, rows.map(r => r.name).join(', ') || 'no new rows');
  rows.forEach(r => { fixtures[`imported ${r.name}`] = { kind: r.type === 'pipeline' ? 'pipeline' : 'agent', id: String(r.id) }; });
});

await step(3, 'Open the copy → instructions and toolkits', async () => {
  if (!copy) throw new Error('no imported copy to open');
  await openApp(`agents/all/${copy.id}`, tools());
  const body = await page.locator('main').innerText();
  info('copy page (first 600 chars)', body.slice(0, 600));
  if (synthetic_used) await expect('the instructions of the file are in the copy', body.includes(MARK), body.slice(0, 300));
  await shot('3');
});

await step(4, 'Test chat → the reply carries the marker', async () => {
  const box = page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill('Who are you?'); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
  const r = await waitReply(synthetic_used ? new RegExp(MARK) : null, 150000);
  await expect('the copy replies without an error', !!r?.done && !/error|failed|refused/i.test(r.text || ''), (r?.text || '').slice(0, 300));
  if (synthetic_used) await expect('the reply carries the marker from the file', (r?.text || '').includes(MARK), (r?.text || '').slice(-300));
});

await step(5, 'Export the copy from NG → the header keeps the main keys', async () => {
  const exp = page.locator('button[aria-label="export agent"]').first();
  await expect('the export icon is shown', await exp.isVisible().catch(() => false), 'export agent');
  exported = await download(() => exp.click(), null);
  info('exported', exported);
  await expect('a file downloads', /\.(md|zip)$/i.test(exported), exported);
  if (/\.md$/i.test(exported)) {
    // run-code has no fs: read the downloaded file through a file:// navigation, then leave it.
    await page.goto(`file://${OUT}/${exported}`).catch(() => {});
    const bodyText = await page.evaluate(() => document.body?.innerText || '').catch(() => '');
    const head = bodyText.split('\n').slice(0, 40).join('\n');
    info('NG export header', head);
    await expect('the NG file keeps name, description and agent_type', /^name:/m.test(head) && /^description:/m.test(head) && /^agent_type:/m.test(head), head.slice(0, 400));
  }
});

await step(6, 'Import the NG file again (round trip)', async () => {
  if (!exported) throw new Error('no exported file');
  const r = await importFile(`${OUT}/${exported}`, '6');
  await expect('the NG file opens in the import dialog', r.opened, 'agents-import-dialog');
  await expect('no refusal is shown', (await page.getByTestId('agents-import-refusal').count()) === 0, r.txt.slice(0, 200));
  await page.keyboard.press('Escape').catch(() => {});
});
