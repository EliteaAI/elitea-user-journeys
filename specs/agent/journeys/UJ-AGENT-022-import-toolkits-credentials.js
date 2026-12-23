// UJ-AGENT-022 — Import an agent with toolkits: reuse, no credentials, clear next step · journey doc journeys/agent/UJ-AGENT-022-import-toolkits-credentials.md · run: ./run.sh UJ-AGENT-022
// SPEC UJ-AGENT-022 — DRAFT written 2026-12-22, NOT RUN. Locators that are not taken from UJ-AGENT-006 are guesses: heal after the first run.
// Needs:    own private project (RUN_PID); no Marketplace agent needed
// Fixtures: the import file is built here (docs format); imported agents and the toolkit are created by the import itself
// New UI:   same import dialog as UJ-AGENT-006 (agents-import-*); toolkit details are read from the dialog text
// Evidence: evidence/UJ-AGENT-022-<VERDICT>.webm · evidence/UJ-AGENT-022-<step>.png · evidence/UJ-AGENT-022.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const AG = `QA5-tkimp-${RUN}`, TK = `QA5-tk-${RUN}`;
const newestUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=50&sort_by=created_at&sort_order=desc`;
const dlg = () => page.getByTestId('agents-import-dialog');

const agentFile = (name, toolkitType) => `---
name: ${name}
description: QA5 agent with a toolkit, import check
model: gpt-4o-2024-11-20
temperature: 0.2
max_tokens: 2048
agent_type: openai
step_limit: 25
toolkits:
- toolkit: ${TK}
  type: ${toolkitType}
  settings:
    cloud: true
    limit: 5
    space: DOCS
    max_pages: 10
  tools:
  - search_index
  - get_page_id_by_title
---

# Agent Instructions

You are a test agent. Answer in one short sentence and end with: Ref: ${AG}
`;

async function importFile(fileName, text, stepNo) {
  await openApp('agents', page.getByTestId('agents-import-button'));
  await page.getByTestId('agents-import-input').setInputFiles({ name: fileName, mimeType: 'text/markdown', buffer: Buffer.from(text) });
  const opened = await dlg().waitFor({ timeout: 20000 }).then(() => true, () => false);
  await wait(1500);
  const txt = opened ? await dlg().innerText() : '';
  if (opened) await shot(`${stepNo}-dialog`, dlg());
  return { opened, txt };
}

async function confirmImport(stepNo) {
  await page.getByTestId('agents-import-confirm').click();
  const done = await page.getByTestId('agents-import-done').waitFor({ timeout: 60000 }).then(() => true, () => false);
  const txt = await dlg().innerText().catch(() => '');
  await shot(`${stepNo}-done`, dlg());
  await btn('Done', dlg()).click().catch(() => page.keyboard.press('Escape'));
  return { done, txt };
}

const countRows = async (rx) => {
  const rows = (await api('GET', newestUrl)).json?.rows || [];
  return rows.filter(r => rx.test(r.name));
};

await step(0, 'Build the import file (no credentials)', async () => {
  const text = agentFile(AG, 'confluence');
  await expect('the file has a toolkit and no credentials block', /toolkits:/.test(text) && !/confluence_configuration/.test(text), text.slice(0, 200));
  fixtures['import file'] = { kind: 'file', id: `${AG}.agent.md` };
});

let first;
await step(1, 'Agents → Import → the dialog lists the agent and its toolkit', async () => {
  const r = await importFile(`${AG}.agent.md`, agentFile(AG, 'confluence'), 1);
  await expect('the import dialog opens', r.opened, 'agents-import-dialog');
  info('import preview', r.txt.slice(0, 1200));
  await expect('the dialog lists the agent', r.txt.includes(AG), r.txt.slice(0, 300));
  const details = page.getByText(/Show details/i).first();
  if (await details.isVisible().catch(() => false)) { await details.click(); await wait(800); await shot('1-details', dlg()); }
  const t2 = await dlg().innerText();
  await expect('the details name the toolkit', t2.includes(TK), t2.slice(0, 600));
  await expect('the details list the selected tools', /search_index/.test(t2) && /get_page_id_by_title/.test(t2), t2.slice(0, 600));
  await expect('no refusal is shown', (await page.getByTestId('agents-import-refusal').count()) === 0, 'agents-import-refusal');
});

await step(2, 'Import → the done view lists the agent and the toolkit that needs setup', async () => {
  first = await confirmImport(2);
  info('done view', first.txt.slice(0, 1200));
  await expect('the import finishes with the done view', first.done, first.txt.slice(0, 300));
  await expect('no "The import failed" message', !/The import failed/.test(first.txt), first.txt.slice(0, 300));
  await expect('the done view names the toolkit', first.txt.includes(TK), first.txt.slice(0, 500));
  await expect('the done view says the toolkit needs configuration', /configur|credential/i.test(first.txt), first.txt.slice(0, 500));
});

let copy1;
await step(3, 'Open the imported agent → the toolkit is attached, credentials are empty', async () => {
  const rows = await countRows(new RegExp(AG));
  copy1 = rows[0];
  await expect('an imported agent copy exists', !!copy1, rows.map(r => r.name).join(', ') || 'no rows');
  if (!copy1) return;
  fixtures[`imported ${copy1.name}`] = { kind: 'agent', id: String(copy1.id) };
  await openApp(`agents/all/${copy1.id}`, page.getByTestId('agent-toolkits-section'));
  const t = await page.getByTestId('agent-toolkits-section').innerText();
  await expect('the agent shows the toolkit', t.includes(TK), t.slice(0, 400));
  await shot('3', page.getByTestId('agent-toolkits-section'));
  info('toolkit section text (look for an empty / missing credential state)', t.slice(0, 600));
});

await step(4, 'Toolkits list → exactly one toolkit with this name', async () => {
  await openApp('toolkits/all', page.getByTestId('toolkit-card').first());
  await wait(1500);
  const n = await page.getByTestId('toolkit-card').filter({ hasText: TK }).count();
  await expect('exactly one toolkit named like the import', n === 1, `${n} cards`);
  await shot('4');
});

await step(5, 'Import the same file again → the toolkit is reused, not duplicated', async () => {
  const r = await importFile(`${AG}-2.agent.md`, agentFile(`${AG}-2`, 'confluence'), 5);
  await expect('the import dialog opens', r.opened, 'agents-import-dialog');
  const d = await confirmImport(5);
  await expect('the second import finishes', d.done, d.txt.slice(0, 300));
  await openApp('toolkits/all', page.getByTestId('toolkit-card').first());
  await wait(1500);
  const n = await page.getByTestId('toolkit-card').filter({ hasText: TK }).count();
  await expect('still one toolkit with this name (reused)', n === 1, `${n} cards`);
  const rows = await countRows(new RegExp(`${AG}`));
  rows.forEach(r => { fixtures[`imported ${r.name}`] = { kind: 'agent', id: String(r.id) }; });
  await expect('two agent copies exist', rows.length >= 2, rows.map(r => r.name).join(', '));
});

await step(6, 'Unknown toolkit type → record what the import does', async () => {
  const r = await importFile(`${AG}-3.agent.md`, agentFile(`${AG}-3`, 'qa5_unknown_type'), 6);
  info('unknown toolkit type: dialog opened', r.opened);
  info('unknown toolkit type: preview', r.txt.slice(0, 800));
  if (r.opened && (await page.getByTestId('agents-import-confirm').isEnabled().catch(() => false))) {
    const d = await confirmImport('6');
    info('unknown toolkit type: done view', d.txt.slice(0, 800));
    await expect('a message names the skipped toolkit (docs: deprecated types are skipped and named)', d.txt.includes(TK) || /skipped|not supported|deprecated/i.test(d.txt), d.txt.slice(0, 400));
  } else {
    const refusal = await page.getByTestId('agents-import-refusal').innerText().catch(() => '');
    info('unknown toolkit type: refused with', refusal.slice(0, 300));
  }
});
