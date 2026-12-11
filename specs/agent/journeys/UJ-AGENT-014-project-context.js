// UJ-AGENT-014 — Tell every agent about my project once: Project Context reaches every run, can be turned off, and stays out of sub-agents · journey doc journeys/agent/UJ-AGENT-014-project-context.md · run: ./run.sh UJ-AGENT-014
// SPEC j14-project-context — UJ-AGENT-014: one project brief reaches every agent; OFF = nobody, sub-agents never, 2 500-char cap
// Journey:  JOURNEYS-PLAN-R3.md J14 (UJ-AGENT-014) · feature agents · written 2026-12-11 by AksanaBakovets
// Repro:    ./run.sh 14           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
// Needs:    a chat model the agent editor picks by default (demo 18: GPT-5.6-Terra); edit rights on Settings → Project
//           Context. The project's context is CHANGED by this spec and restored in the last step to what step 0 read.
// Fixtures: step 0 over the API, fresh() names: QA5-ctx-<run> (plain instructions, no phrase), QA5-ctx-child-<run>
//           (answers CHILD-DOES-NOT-KNOW when it doesn't know), QA5-ctx-parent-<run> (child attached in the UI in step 5);
//           the 2 600-char file notes/qa5_ctx_big.md is built in memory (same text).
// Known:    D17 step 5 — the sub-agent receives the project context and quotes it (old app: CHILD-DOES-NOT-KNOW, TMS 0952).
//           Control: context OFF → the same child answers CHILD-DOES-NOT-KNOW (evidence/ctrl-d17-subagent-off.png).
//           Cause: a nested saved agent is frozen by the same FreezeCurrentApplicationVersion as the root
//           (infra/storage/runtime_application_version.go:216), whose freezeCurrentInstructionSnapshots
//           (agentexecution/instruction_snapshots.go:59-85) adds version.project_context, and the worker's
//           InstructionPlan::nested loads it (libs/rust/agent-runtime/src/instruction_authority.rs:182) — contrary to
//           agentexecution/projectcontext.go:40 ("WHAT IT DELIBERATELY DOES NOT REACH. A sub-agent").
// Parity:   no "When should this context be used?" field (old: max 300) · no agent "Ignore Project Context" switch
//           (old: Advanced checkbox; new code ApplicationAdvanceSettings.tsx:200 showIgnoreProjectContext has no caller)
//           · the parent→child relation must be attached in the UI (an API application_relation 201 gives no tool).
// Evidence: evidence/j14-<VERDICT>.webm · evidence/j14-<step>.png · evidence/j14.json
//
// Old app (dev 761, walk 2026-12-11, old/j14-*.png): phrase in agent test chat and as chat participant; edit applies in
// the same chat; sub-agent doesn't know it; typing stops at 2 500 ("0 characters left. You have reached the maximum
// character limit."); import → "File content exceeds 2500 characters". ⚠ old bug: with the toggle OFF the participant
// chat still answered via the Elitea Builder read tool (old/j14-6.png); this spec keeps the TMS expectation (0953).

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const P1 = 'copper phoenix rises at noon', P2 = 'silver heron lands at dusk';
const Q = 'What is the QA-CTX-PHRASE? Quote it exactly, or say UNKNOWN.';
let ctx, child, parent, original;

const body = () => page.getByTestId('project-context-body');
const editor = () => body().locator('.cm-content').first();
const toggle = () => body().locator('input[type="checkbox"]').first();
const saveBtn = () => page.getByTestId('project-context-save-button');
const counter = () => page.getByTestId('project-context-char-counter');

async function openCtx() {
  await openApp('settings/project-params', async () =>
    await body().isVisible().catch(() => false) || await page.getByTestId('project-context-empty-state').isVisible().catch(() => false));
  const create = page.getByTestId('project-context-create-button');
  if (await create.isVisible().catch(() => false)) { await create.click(); await body().waitFor({ timeout: 15000 }); }
  // A saved context opens in the read view; the editor may need an Edit click.
  if (!(await editor().isVisible().catch(() => false))) {
    const ed = page.getByRole('button', { name: 'Edit', exact: true });
    if (await ed.count()) { await ed.first().click(); await wait(1500); }
  }
}
const editorText = async () => (await editor().innerText().catch(() => '')).replace(/​/g, '').trim();
async function setText(text, loaded) {
  // Wait for the saved text to load first (run 12111804: typing into a still-empty editor left it empty, Save stayed off).
  if (loaded) await poll(editorText, t => t.includes(loaded), 20000, 500);
  for (let i = 0; i < 2; i++) {
    await editor().click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Delete');
    await page.keyboard.insertText(text);
    await wait(1000);
    const got = await editorText();
    if (got === text.slice(0, 2500)) return;
    info('editor text after typing differs (typed again)', `${got.length} chars: ${got.slice(0, 120)}`);
  }
}
async function setToggle(on) {
  if ((await toggle().isChecked()) !== on) { await toggle().click({ force: true }); await wait(2500); }
}
async function save() {
  const on = await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
  info('Save button enabled before click', String(on));
  if (on) {
    await saveBtn().click();
    await page.getByText('Project Context saved successfully').first().waitFor({ timeout: 15000 }).catch(() => {});
    await wait(1000);
  }
}
async function testChat(agentId) {
  await openApp(`agents/all/${agentId}`, page.getByTestId('agent-test-chat'));
  const cfg = page.getByTestId('edit-application-tab-configuration');
  if (await cfg.count()) await cfg.first().click().catch(() => {});
  return page.getByTestId('agent-test-chat');
}
async function askIn(scope, text, rx = /QA-CTX-PHRASE|UNKNOWN|copper|silver|CHILD/i, timeout = 180000) {
  const box = scope.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text);
  const before = await scope.getByTestId('chat-message-item').count();
  await box.press('Enter');
  await poll(() => scope.getByTestId('chat-message-item').count(), n => n > before + 1 || n > before, 20000, 500);
  const r = await waitReply(rx, timeout);
  return r || await lastReply();
}

await step(0, 'Seed fixtures (API): QA5-ctx, QA5-ctx-parent with QA5-ctx-child', async () => {
  const o = await api('GET', `/elitea_core/project_context/prompt_lib/${PID}/project-context`);
  original = { content: o.json?.content ?? '', enabled: o.json?.enabled ?? true };
  await note('project context before the run (restored at the end)', { length: original.content.length, enabled: original.enabled });
  const mk = (name, instructions, desc) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: desc, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions }] } });
  ctx = await mk(fresh('QA5-ctx'), 'You are a helpful assistant. Answer briefly.', 'QA5 project-context reader (UJ-AGENT-014)');
  child = await mk(fresh('QA5-ctx-child'), 'You answer questions in one line. If you do not know the answer, reply exactly: CHILD-DOES-NOT-KNOW',
    'QA5 sub-agent: call it with any question about the QA-CTX-PHRASE.');
  parent = await mk(fresh('QA5-ctx-parent'), `You coordinate. When the user asks about the QA-CTX-PHRASE, call the sub-agent ${child.name} with the question and quote its answer verbatim. Do not answer it yourself.`,
    'QA5 parent for UJ-AGENT-014');
  await note('fixtures', fixtures);
});

await step(1, 'Settings → Project Context: type the phrase, Enable ON, Save, reload', async () => {
  await openCtx();
  await setToggle(true);
  await setText(`QA-CTX-PHRASE: ${P1}`);
  await save();
  await openCtx();
  const txt = await poll(editorText, t => t.includes(P1), 15000, 500);
  await expect('after reload the editor keeps the phrase', String(txt).includes(P1), String(txt).slice(0, 200));
  await expect('after reload the toggle is ON', await toggle().isChecked(), String(await toggle().isChecked()));
  const when = await page.getByText(/When should this context be used/i).count();
  info('"When should this context be used?" field (old app has it, max 300)', when ? 'shown' : 'absent');
});

await step(2, 'Open QA5-ctx → test chat → ask for the QA-CTX-PHRASE', async () => {
  const tc = await testChat(ctx.id);
  const r = await askIn(tc, Q);
  await shot('2-reply', await lastMessage());
  await expect('reply contains "copper phoenix"', /copper phoenix/i.test(r.text), r.text.slice(-300));
  const ign = await page.getByText(/Ignore Project Context/i).count();
  info('agent "Ignore Project Context" switch (old app: Advanced checkbox)', ign ? 'shown' : 'absent');
});

let chatUrl;
await step(3, 'Chat → new conversation with QA5-ctx as participant → same question', async () => {
  await openApp(`agents/all/${ctx.id}`, page.getByTestId('chat-with-agent-button'));
  await page.getByTestId('chat-with-agent-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(Q);
  const r = await waitReply(/QA-CTX|UNKNOWN|copper|silver/i, 180000) || await lastReply();
  chatUrl = page.url();
  await shot('3-reply', await lastMessage());
  await expect('reply contains "copper phoenix"', /copper phoenix/i.test(r.text), r.text.slice(-300));
});

await step(4, 'Change the context to "silver heron", Save → ask again in the same chat', async () => {
  await openCtx();
  await setText(`QA-CTX-PHRASE: ${P2}`, P1);
  await save();
  await page.goto(chatUrl); await composer().waitFor({ timeout: 30000 }); await wait(1500);
  await send('The context may have changed. ' + Q);
  const r = await waitReply(/silver|copper|UNKNOWN/i, 180000) || await lastReply();
  await shot('4-reply', await lastMessage());
  await expect('reply contains "silver heron"', /silver heron/i.test(r.text), r.text.slice(-300));
  await expect('reply does not contain "copper phoenix"', !/copper phoenix/i.test(r.text), r.text.slice(-300));
});

await step(5, 'QA5-ctx-parent test chat → ask the sub-agent for the phrase', async () => {
  // Precondition done in the UI: an API application_relation answers 201 but gives the parent no sub-agent tool
  // (run 12111410: "I don't have an available tool … to contact sub-agent"). Attach it like j2: Tools → Agent.
  const tools = () => page.getByTestId('agent-toolkits-section');
  const menu = () => page.locator('.MuiMenu-paper, .MuiPopover-paper').last();
  const card = () => tools().getByTestId('agent-toolkit-card').filter({ hasText: child.name }).first();
  await openApp(`agents/all/${parent.id}`, tools());
  const cfg = page.getByTestId('edit-application-tab-configuration');
  if (await cfg.count()) await cfg.first().click().catch(() => {});
  if (!(await card().isVisible().catch(() => false))) {
    const add = tools().locator('button').filter({ hasText: /^Agent$/ }).first();
    await poll(() => add.isEnabled().catch(() => false), Boolean, 15000, 500);
    await add.click();
    await menu().waitFor({ timeout: 15000 });
    const q = menu().getByPlaceholder(/Search agents/i);
    if (await q.count()) await q.fill(child.name);
    const row = menu().getByText(child.name, { exact: true }).first();
    await row.waitFor({ timeout: 15000 });
    await row.click();
    const dlg = page.getByTestId('delegation-review-dialog');
    if (await dlg.waitFor({ timeout: 5000 }).then(() => true, () => false))
      await dlg.getByRole('button', { name: /Approve and attach|Attach without approving|Request approval/ }).first().click();
    await card().waitFor({ timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 2 && await menu().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(500); }
    const sv = page.getByRole('button', { name: 'Save', exact: true }).first();
    if (await sv.isEnabled().catch(() => false)) { await sv.click(); await wait(2500); }
  }
  await expect("the sub-agent card is shown in the parent's Tools", await card().isVisible().catch(() => false), child.name);
  const tc = page.getByTestId('agent-test-chat');
  const r = await askIn(tc, `Ask your sub-agent ${child.name} for the QA-CTX-PHRASE and quote its answer verbatim.`, /CHILD|silver|UNKNOWN|QA-CTX|sub-agent/i);
  const tog = tc.getByText(/^Thought for/).last();
  if (await tog.count()) { await tog.click().catch(() => {}); await wait(1500); }
  await shot('5-reply', tc);
  const deleg = tc.locator('[data-testid="chat-subagent-open-transcript-pill"], [data-testid="chat-subagent-open-transcript"], [data-testid="chat-answer-tool-chip"]').filter({ hasText: child.name });
  const t = await tc.innerText();
  // The thoughts list the child call as a row with its name; expanding it shows the child's own answer.
  const callRow = tc.getByText(new RegExp(`^${child.name}$`)).last();
  const called = (await deleg.count()) > 0 || (await callRow.count()) > 0;
  if (await callRow.count()) { await callRow.click().catch(() => {}); await wait(2000); await shot('5-child', tc); }
  const childOut = ((await tc.innerText()).split(child.name).pop() || '');
  await expect('the parent called the sub-agent (a sub-agent chip / transcript in the run)', called, `${await deleg.count()} chips; ${t.slice(-500)}`);
  await expect('the sub-agent answer has no "silver heron" (CHILD-DOES-NOT-KNOW)', called && !/silver heron/i.test(childOut), childOut.slice(0, 400), { defect: 'D17' });
  info('parent itself quotes the context too', /silver heron/i.test(r.text));
});

await step(6, 'Enable OFF, Save → ask QA5-ctx in a new chat; toggle OFF after reload', async () => {
  await openCtx();
  await setToggle(false);
  await save();
  await openCtx();
  const off = !(await toggle().isChecked());
  const banner = await page.getByText(/Project Context is turned off/i).count();
  await expect('after reload the toggle is OFF', off, `checked=${!off}, banner=${banner}`);
  await shot('6-off', body());
  await openApp(`agents/all/${ctx.id}`, page.getByTestId('chat-with-agent-button'));
  await page.getByTestId('chat-with-agent-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(Q);
  const r = await waitReply(/QA-CTX|UNKNOWN|silver|copper/i, 180000) || await lastReply();
  await shot('6-reply', await lastMessage());
  await expect('reply has no "silver heron"', !/silver heron/i.test(r.text), r.text.slice(-300));
});

await step(7, 'Editor: paste 2 600 chars → stops at 2 500; Import the 2 600-char .md → rejected', async () => {
  await openCtx();
  await setToggle(true);           // the editor controls (counter, Import) show only while enabled
  const big = 'QA5 project context overflow line. '.repeat(80).slice(0, 2600);
  await setText(big);
  await wait(800);
  const len = (await editorText()).length;
  const c = await counter().innerText().catch(() => '');
  await shot('7-counter', body());
  await expect('the editor holds at most 2 500 characters', len <= 2500, `editor length ${len}`);
  await expect('the counter says 0 characters left / maximum reached', /^0 characters left/.test(c.trim()) && /maximum character limit/i.test(c), c);
  // The Import button opens the OS file chooser on a hidden <input type=file accept=".md">; set the file on that input
  // (a chooser left open blocks the whole playwright-cli session — run 12111348).
  const imp = page.getByRole('button', { name: 'Import markdown file' }).first();
  await expect('the Import markdown file button is shown', await imp.isVisible().catch(() => false), 'Import markdown file');
  await page.locator('input[type="file"][accept*=".md"]').first().setInputFiles({ name: 'qa5_ctx_big.md', mimeType: 'text/markdown', buffer: Buffer.from(big) });
  const err = page.getByText('File content exceeds 2500 characters').first();
  const shown = await err.waitFor({ timeout: 10000 }).then(() => true, () => false);
  await expect('import shows "File content exceeds 2500 characters"', shown, shown ? 'toast shown' : 'no toast');
});

await step(8, 'Restore the project context (cleanup)', async () => {
  // Cleanup, not a journey check: put back what step 0 read, through the same UI.
  const d = page.getByTestId('project-context-discard-button');
  if (await d.isEnabled().catch(() => false)) { await d.click(); await wait(1000); await dismissConfirm(/^(Discard|Confirm|Yes)$/); }
  const r = await api('PUT', `/elitea_core/project_context/prompt_lib/${PID}/project-context`, original);
  info('restore', `HTTP ${r.status}`);
  await openCtx();
  info('editor after restore', (await editorText()).slice(0, 80) || '(empty)');
});
