// UJ-AGENT-001 — Build an agent, prove it, evolve it safely · journey doc journeys/agent/UJ-AGENT-001-build-prove-version.md · run: ./run.sh UJ-AGENT-001
// SPEC j1-build-prove-version — Build an agent, prove it in the test chat, evolve it as a new version safely
// Journey:  JOURNEYS.md J1 (UJ-AGENT-001) · feature agents · written 2026-12-08 by aliaksandr-valadzko
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a project default chat model (the agent keeps the default)
// Fixtures: none seeded; the agent is created in the UI at step 3 with a fresh() name (QA5-release-scribe-<run>)
// Known:    D1 (step 8) — a new agent has no default version: no 'Default' marker in the selector (meta.default_version_id empty)
// Evidence: evidence/j1-<VERDICT>.webm (whole journey) · evidence/j1-<step>.png (one per step) · evidence/j1.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const M1 = `Ref: SCRIBE1-${RUN}`, M2 = `Ref: SCRIBE2-${RUN}`;
const NAME = fresh('QA5-release-scribe');
const MSG = 'We fixed login timeouts and added dark mode.';
const I1 = `You write release notes. Start every reply with the line: ${M1}. Then give a heading 'What changed' and one bullet per change.`;
const I2 = `You write release notes. Start every reply with the line: ${M2}. Then give a heading 'WHAT CHANGED' in capitals and one bullet per change.`;
const saveBtn = () => page.getByTestId('agent-save-button');
const instr = () => page.getByRole('textbox', { name: 'Instructions' }).first();
// a saved agent opens Instructions in a read-only preview; the editor exists only after the 'Edit mode' toggle
const instrEditMode = () => page.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' });
async function editInstr() {
  if (!(await instr().isVisible())) { await instrEditMode().click(); await instr().waitFor({ timeout: 15000 }); }
}
const trigger = () => page.getByTestId('version-selector-trigger');
// the trigger reads '<name>' for base and '<name> – <date>' for later versions
const vname = async () => (await trigger().innerText()).trim().split(' – ')[0];
const testChat = () => page.getByTestId('agent-test-chat');
async function testSend(text) {
  const box = testChat().getByTestId('chat-message-input');
  await box.click(); await box.fill(text);
  const before = await messages().count();
  await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}

await step(0, 'Seed: nothing (J1 creates in the UI)', async () => {
  await note('fixtures', { agent: NAME, markers: [M1, M2] });
});

await step(1, 'Agents → New agent: form opens, Save disabled', async () => {
  await openApp('agents/latest', page.getByTestId('shell-create-agents'));
  await page.getByTestId('shell-create-agents').click();
  await page.getByTestId('agent-name-input').waitFor({ timeout: 30000 });
  await expect('create form shows Name and Description', await page.getByTestId('agent-description-input').isVisible(), page.url());
  await expect('Save is disabled on the empty form', await saveBtn().isDisabled(), await saveBtn().getAttribute('disabled'));
});

await step(2, 'Fill Name, Description, Instructions with SCRIBE-1', async () => {
  await page.getByTestId('agent-name-input').fill(NAME);
  await page.getByTestId('agent-description-input').fill('Turns change lists into short release notes.');
  await instr().click(); await page.keyboard.insertText(I1);
  await wait(500);
  await expect('Save becomes enabled', await saveBtn().isEnabled(), 'enabled=' + await saveBtn().isEnabled());
});

await step(3, 'Save', async () => {
  await saveBtn().click();
  await poll(() => page.url(), u => /\/agents\/[^/]+\/\d+/.test(u), 30000);
  await trigger().waitFor({ timeout: 30000 });
  const title = await page.getByTestId('shell-title').innerText();
  await expect('agent page opens with the name in the header', title.includes(NAME), title);
  const v = await vname();
  await expect('version selector shows the first version', v.length > 0, v);
  fixtures.agent = { name: NAME, id: (page.url().match(/\/agents\/[^/]+\/(\d+)/) || [])[1], firstVersion: v };
});

await step(4, 'Test chat: send the release message (expect SCRIBE-1)', async () => {
  await testSend(MSG);
  const r = await waitReply(/SCRIBE1-/, 180000);
  await shot('4-reply', await lastMessage());
  await expect('reply contains this run\'s SCRIBE-1 marker', r.text.includes(`SCRIBE1-${RUN}`), r.text.slice(0, 300));
});

await step(5, 'Instructions → replace with SCRIBE-2', async () => {
  await editInstr();
  await instr().click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.insertText(I2);
  await wait(800);
  const t = await instr().innerText();
  await expect('instructions now carry SCRIBE-2', t.includes(`SCRIBE2-${RUN}`) && !t.includes(`SCRIBE1-${RUN}`), t.slice(0, 200));
  await expect('Save becomes enabled', await saveBtn().isEnabled(), 'enabled=' + await saveBtn().isEnabled());
});

await step(6, 'Save As Version → v2-caps', async () => {
  await btn('Save As Version').click();
  const dlg = page.getByRole('dialog');
  const name = dlg.getByLabel('Version name');
  await name.waitFor({ timeout: 15000 });
  await name.fill('v2-caps');
  await dlg.getByRole('button', { name: /^(Save|Create|Confirm)$/ }).click();
  await poll(vname, v => v === 'v2-caps', 30000);
  const v = await vname();
  await expect('version selector shows v2-caps', v === 'v2-caps', v + ' · ' + page.url());
  fixtures.agent.v2Url = page.url();
});

await step(7, 'Test chat on v2-caps: same message (expect SCRIBE-2)', async () => {
  await testSend(MSG);
  const r = await waitReply(/SCRIBE[12]-/, 180000);
  await shot('7-reply', await lastMessage());
  await expect('reply contains this run\'s SCRIBE-2 marker', r.text.includes(`SCRIBE2-${RUN}`), r.text.slice(0, 300));
});

await step(8, 'Open version selector: both versions listed, first is default', async () => {
  await trigger().click();
  const opts = page.locator('[role="option"], [role="menuitem"]');
  await opts.first().waitFor({ timeout: 15000 });
  const labels = await opts.allInnerTexts();
  const first = fixtures.agent.firstVersion;
  await expect('both versions are listed', labels.some(l => l.includes('v2-caps')) && labels.some(l => l.includes(first)), labels.join(' | '));
  const def = opts.filter({ has: page.getByTestId('agent-version-default-marker') });
  const defText = (await def.count()) ? await def.first().innerText() : '(no default marker)';
  await expect('the first version carries the default marker', defText.includes(first) && !defText.includes('v2-caps'), defText, { defect: 'D1' });
});

await step(9, 'Select the first version: instructions show SCRIBE-1', async () => {
  const first = fixtures.agent.firstVersion;
  await page.locator('[role="option"], [role="menuitem"]').filter({ hasText: first }).filter({ hasNotText: 'v2-caps' }).first().click();
  await poll(vname, v => v === first, 30000);
  await wait(1500);
  await editInstr();
  const t = await instr().innerText();
  await expect('instructions show SCRIBE-1, not SCRIBE-2', t.includes(`SCRIBE1-${RUN}`) && !t.includes(`SCRIBE2-${RUN}`), t.slice(0, 200));
});
