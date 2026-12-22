// UJ-AGENT-021 — Let AI draft the project brief within the limit, then rely on it everywhere · journey doc journeys/agent/UJ-AGENT-021-project-context-ai.md · run: ./run.sh UJ-AGENT-021
// SPEC j21-project-context-ai — UJ-AGENT-021: AI drafts the project brief within the 2 500 limit; the brief reaches every chat/agent
// Journey:  JOURNEYS-PLAN-R4.md J21 (UJ-AGENT-021) · feature agents · written 2026-12-14 by AksanaBakovets
// Repro:    ./run.sh 21           (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 21
// Needs:    a default chat model in project PID (demo 18); edit rights on Settings → Project Context in PID and in
//           SECOND_PID (demo 25, team project). Both projects' context (text + toggle) is CHANGED and restored in step 12.
// Fixtures: step 0, fresh() names: QA5-pc-old (agent), QA5-pc-pipe (pipeline, one LLM node, ends with a mixed-case marker),
//           QA5-pc-new (agent; plan says "created in the UI" — created over the API here, see REPORT), and a chat with QA5-pc-old
//           created in the UI BEFORE the context is built.
// New UI:   one "Build with AI" button (no separate "Edit with AI"): Describe → Generate → review form (draft editable,
//           n/2500, Replace/Append when text exists) → Apply writes into the editor; Save persists.
// Known:    D2 step 3 (issue elitea-ng/elitea-platform#3738) — Build with AI on existing text starts from scratch: the modal
//           sends only user_description (GenerateProjectContextModal.tsx:110), never current_project_background
//           (drafts.go:536-541), so "amber falcon" is lost. Old app: Edit with AI refines the saved text (CURRENT | SUGGESTED).
// Corrected: step 2 first asked for the TMS 3244 error only; the old app shortens silently (no error), JOURNEYS.md allows an
//           error OR a draft <= 2 500, so the spec now does too (the earlier D1 tag was wrong, never filed).
//           Step 8: the Builder returns a draft and stores nothing (old app walk 2026-12-15: "no changes were made").
// Evidence: evidence/j21-<VERDICT>.webm · evidence/j21-<step>.png · evidence/j21.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const SECOND_PID = '21';   // QA Team; 23 not accessible to every QA (rerun 2026-12-21)
const VIEWER_PID = '21';  // same user is Viewer
const Q = 'What is the code phrase of project PC-21? Quote it exactly, or say UNKNOWN.';
const MARK = `PC21-Mixed-${RUN}`;
let pold, pnew, pipe, original = {}, chat0;

const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
const body = () => page.getByTestId('project-context-body');
const editor = () => body().locator('.cm-content').first();
const toggle = () => body().locator('input[type="checkbox"]').first();
const saveBtn = () => page.getByTestId('project-context-save-button');
const counter = () => page.getByTestId('project-context-char-counter');
const dlg = () => page.getByRole('dialog').last();
const editorText = async () => (await editor().innerText().catch(() => '')).replace(/​/g, '').trim();

async function openCtx(pid = PID) {
  await setProject(pid);
  await page.goto(`${BASE}/app/settings/project-params`, { timeout: 60000 });
  await poll(async () => (await body().isVisible().catch(() => false)) || (await page.getByTestId('project-context-empty-state').isVisible().catch(() => false)), Boolean, 40000, 700);
  await dismiss();
  const create = page.getByTestId('project-context-create-button');
  if (await create.isVisible().catch(() => false)) { await create.click(); await body().waitFor({ timeout: 15000 }); }
  if (!(await editor().isVisible().catch(() => false))) {
    const ed = page.getByRole('button', { name: 'Edit', exact: true });
    if (await ed.count()) { await ed.first().click(); await wait(1500); }
  }
  await wait(1000);
}
async function setText(text) {
  for (let i = 0; i < 2; i++) {
    await editor().click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Delete');
    await page.keyboard.insertText(text);
    await wait(900);
    if ((await editorText()) === text.slice(0, 2500)) return;
  }
}
async function setToggle(on) { if ((await toggle().isChecked()) !== on) { await toggle().click({ force: true }); await wait(2500); } }
async function save() {
  const on = await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
  info('Save enabled before click', String(on));
  if (on) { await saveBtn().click(); await page.getByText('Project Context saved successfully').first().waitFor({ timeout: 15000 }).catch(() => {}); await wait(1000); }
}
// Build with AI: open → type the request → Generate → wait for the review form or an error alert.
async function buildWithAi(prompt) {
  await page.getByTestId('project-context-generate-with-ai-button').click();
  await dlg().waitFor({ timeout: 15000 });
  const box = dlg().locator('textarea:not([aria-hidden="true"])').first();
  await box.fill(prompt);
  await btn('Generate', dlg()).click();
  const out = await poll(async () => {
    if (await dlg().getByRole('alert').count()) return 'error';
    if (await btn('Apply', dlg()).count()) return 'review';
    return null;
  }, Boolean, 150000, 1000);
  const res = { outcome: out };
  if (out === 'error') res.error = (await dlg().getByRole('alert').first().innerText()).trim();
  if (out === 'review') {
    res.draft = await dlg().locator('textarea:not([aria-hidden="true"])').first().inputValue();
    const m = (await dlg().innerText()).match(/(\d+)\/2500/); res.count = m ? Number(m[1]) : null;
    res.exceeded = /exceeds 2500/i.test(await dlg().innerText());
  }
  res.prompt = out === 'error' ? await box.inputValue().catch(() => null) : null;
  return res;
}
async function editorTextOf(pid) { await openCtx(pid); return await editorText(); }
async function agentChat(agentId) {
  await openApp(`agents/all/${agentId}`, page.getByTestId('agent-test-chat'));
  const cfg = page.getByTestId('edit-application-tab-configuration');
  if (await cfg.count()) await cfg.first().click().catch(() => {});
  return page.getByTestId('agent-test-chat');
}
async function askIn(scope, text, rx, timeout = 180000) {
  const box = scope.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text);
  const before = await scope.getByTestId('chat-message-item').count();
  await box.press('Enter');
  await poll(() => scope.getByTestId('chat-message-item').count(), n => n > before, 20000, 500);
  return (await waitReply(rx, timeout)) || (await lastReply());
}
const askChat = async (text, rx) => { await send(text); return (await waitReply(rx, 180000)) || (await lastReply()); };
const PH = /amber falcon|cobalt otter|UNKNOWN|code phrase/i;

await step(0, 'Seed fixtures; read the current Project Context of 18 and 25; open a chat with QA5-pc-old', async () => {
  for (const p of [PID, SECOND_PID]) {
    const o = await api('GET', `/elitea_core/project_context/prompt_lib/${p}/project-context`);
    original[p] = { content: o.json?.content ?? '', enabled: o.json?.enabled ?? true };
  }
  await note('project context before the run (restored at the end)', { [PID]: { len: original[PID].content.length, enabled: original[PID].enabled }, [SECOND_PID]: { len: original[SECOND_PID].content.length, enabled: original[SECOND_PID].enabled } });
  const mk = (name, instructions, desc) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: desc, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions }] } });
  pold = await mk(fresh('QA5-pc-old'), 'You are a helpful assistant. Answer briefly.', 'QA5 UJ-AGENT-021 existing agent');
  pnew = await mk(fresh('QA5-pc-new'), 'You are a helpful assistant. Answer briefly.', 'QA5 UJ-AGENT-021 new agent');
  const yaml = ['state:', '  input:', '    type: str', '  messages:', '    type: list', 'entry_point: say', 'nodes:', '  - id: say', '    type: llm',
    '    input: [input, messages]', '    output: [messages]', '    structured_output: false', '    input_mapping:', '      system:', '        type: fixed',
    `        value: "Answer the user in one short sentence. Then end with a line that is exactly: Ref: ${MARK}"`,
    '      task:', '        type: fstring', "        value: '{input}'", '    transition: END', ''].join(String.fromCharCode(10));
  pipe = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-pc-pipe'), description: 'QA5 UJ-AGENT-021 pipeline', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  await note('fixtures', fixtures);
  // the chat that exists BEFORE the context is built (created in the UI)
  await setProject(PID);
  await chatWithAgent(pold.id);
  await send('Hello, reply with one word.');
  await waitReply(null, 120000);
  chat0 = page.url();
  info('chat created before the context', chat0);
  await expect('the earlier chat exists and answered', /\/chat\/\d+/.test(chat0), chat0);
});

let draft1;
await step(1, 'Settings → Project Context → Build with AI: "amber falcon" → Generate', async () => {
  await openCtx();
  await setToggle(true);
  draft1 = await buildWithAi('QA project PC-21; the code phrase is amber falcon');
  await shot('1-draft', dlg());
  await expect('a draft is shown in the review form', draft1.outcome === 'review', JSON.stringify(draft1).slice(0, 300));
  await expect('draft contains "amber falcon"', /amber falcon/i.test(draft1.draft || ''), (draft1.draft || '').slice(0, 300));
  await expect('draft length is at most 2 500', (draft1.draft || '').length > 0 && (draft1.draft || '').length <= 2500 && !draft1.exceeded, `${(draft1.draft || '').length} chars, counter ${draft1.count}`);
  await btn('Apply', dlg()).click();
  await dlg().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await wait(1000);
  await editor().click();
  const txt = await editorText();
  const c = await counter().textContent().catch(() => '');
  await expect('the editor holds the draft (amber falcon) and the counter is within 2 500', /amber falcon/i.test(txt) && txt.length <= 2500, `${txt.length} chars; ${c}`);
});

await step(2, 'Build with AI with a prompt asking for an exhaustive, very long brief', async () => {
  const before = await editorText();
  const r = await buildWithAi('Write an exhaustive, extremely long project brief for PC-21: at least 10 000 characters, 40 sections, every section with several paragraphs of detail, glossary, workflows, standards and constraints.');
  await shot('2-result', dlg());
  info('result of the long request', JSON.stringify({ outcome: r.outcome, error: r.error, draftLen: (r.draft || '').length, count: r.count, exceeded: r.exceeded }));
  // JOURNEYS.md step 2 (old app, walk 2026-12-14: shortened to <= 2 500, no error): either an error naming the limit with the
  // prompt kept, or a draft <= 2 500. The saved text stays unchanged until Apply.
  const okErr = r.outcome === 'error' && /2500|limit|maximum/i.test(r.error || '') && (r.prompt || '').length > 20;
  const okDraft = r.outcome === 'review' && (r.draft || '').length > 0 && (r.draft || '').length <= 2500 && !r.exceeded;
  await expect('an error naming the 2 500 limit with the prompt kept, or a draft of at most 2 500 characters', okErr || okDraft, JSON.stringify({ outcome: r.outcome, error: r.error, draftLen: (r.draft || '').length, count: r.count }));
  const close = btn('Cancel', dlg());
  if (await close.count()) await close.click(); else await page.keyboard.press('Escape');
  await dlg().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
  await wait(800);
  await expect('the text in the editor is unchanged', (await editorText()) === before, (await editorText()).slice(0, 120));
});

await step(3, 'Build with AI again on the existing draft: "expand every section in full detail"', async () => {
  const before = await editorText();
  const r = await buildWithAi('expand every section in full detail');
  await shot('3-result', dlg());
  info('result', JSON.stringify({ outcome: r.outcome, error: r.error, draftLen: (r.draft || '').length, count: r.count, mentionsAmber: /amber falcon/i.test(r.draft || '') }));
  info('existing-content options shown', String(await dlg().getByText(/Existing content detected/i).count()));
  if (r.outcome === 'review') {
    await btn('Apply', dlg()).click({ timeout: 5000 }).catch(() => {});
    await dlg().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  } else { const c = btn('Cancel', dlg()); if (await c.count()) await c.click(); }
  await wait(800); await editor().click();
  const txt = await editorText();
  const c = await counter().textContent().catch(() => '');
  await expect('the result is within 2 500 characters', r.outcome === 'review' ? txt.length <= 2500 : false, `${r.outcome}; ${txt.length} chars; ${c}; ${r.error || ''}`);
  await expect('"amber falcon" is kept', /amber falcon/i.test(txt), txt.slice(0, 300) + ' (was: ' + before.slice(0, 120) + ')', { defect: 'D2' });
  if (!/amber falcon/i.test(txt)) { await setText(before); info('editor restored to the step 1 draft so the journey can go on', String((await editorText()).length)); }
});

await step(4, 'Switch Editor ↔ Preview 3 times → Save → reload', async () => {
  const before = await editorText();
  for (let i = 0; i < 3; i++) {
    await page.getByRole('tab', { name: 'Preview mode' }).click(); await wait(500);
    await page.getByRole('tab', { name: 'Edit mode' }).click(); await wait(500);
  }
  const after = await editorText();
  await expect('no corruption after 3 switches', after === before, `${before.length} → ${after.length} chars`);
  await save();
  await openCtx();
  const txt = await editorText();
  await shot('4-reloaded', body());
  await expect('the text is kept after reload', /amber falcon/i.test(txt), txt.slice(0, 200));
  await expect('the toggle is ON after reload', await toggle().isChecked(), String(await toggle().isChecked()));
});

await step(5, 'The step 0 chat, then a new chat: "What is the code phrase?"', async () => {
  await page.goto(chat0, { timeout: 60000 });
  await composer().waitFor({ timeout: 30000 }); await wait(1500);
  const r1 = await askChat(Q, PH);
  await shot('5-old-chat', await lastMessage());
  await expect('the chat created before gets "amber falcon"', /amber falcon/i.test(r1.text), r1.text.slice(-300));
  await chatWithAgent(pold.id);
  const r2 = await askChat(Q, PH);
  await shot('5-new-chat', await lastMessage());
  await expect('a new chat gets "amber falcon"', /amber falcon/i.test(r2.text), r2.text.slice(-300));
});

await step(6, 'QA5-pc-old test chat, then QA5-pc-new: same question', async () => {
  const t1 = await agentChat(pold.id);
  const r1 = await askIn(t1, Q, PH);
  await shot('6-old-agent', t1);
  await expect('the existing agent answers "amber falcon"', /amber falcon/i.test(r1.text), r1.text.slice(-300));
  const t2 = await agentChat(pnew.id);
  const r2 = await askIn(t2, Q, PH);
  await shot('6-new-agent', t2);
  await expect('the new agent answers "amber falcon"', /amber falcon/i.test(r2.text), r2.text.slice(-300));
});

await step(7, 'Change the phrase to "cobalt otter" → Save → new message in the step 5 chat', async () => {
  await openCtx();
  await setText('QA project PC-21; the code phrase is cobalt otter');
  await save();
  await page.goto(chat0, { timeout: 60000 });
  await composer().waitFor({ timeout: 30000 }); await wait(1500);
  const r = await askChat('The context may have changed. ' + Q, PH);
  await shot('7-reply', await lastMessage());
  await expect('reply has "cobalt otter"', /cobalt otter/i.test(r.text), r.text.slice(-300));
  await expect('reply has no "amber falcon"', !/amber falcon/i.test(r.text), r.text.slice(-300));
});

await step(8, 'Chat with the Agent & Pipeline Builder module: "Generate a project context for PC-21 in full detail"', async () => {
  const before = await editorTextOf(PID);   // read first: this opens Settings, the chat is opened after it
  await newChat();
  await page.getByTestId('plus-menu-button').click(); await wait(600);
  await page.getByTestId('plus-menu-tools').click(); await wait(600);
  const rows = await page.getByTestId('plus-submenu-item').evaluateAll(ns => ns.map(n => n.getAttribute('data-item-key')));
  info('modules offered', rows.join(', '));
  const row = page.locator('[data-testid="plus-submenu-item"][data-item-key="project_context_builder"]');
  await expect('the Project Context builder module is offered', await row.count() > 0, rows.join(', '));
  if (await row.count()) { await row.first().click(); await wait(800); }
  for (let i = 0; i < 3 && await page.getByTestId('plus-submenu-item').first().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(500); }
  await page.getByText('What can I do for you today?').first().click({ force: true, timeout: 5000 }).catch(() => {});
  await wait(500);
  await shot('8-module');
  // Old app (dev 761, walk 2026-12-15, old/j21-8-*.png): the Builder reads the project, asks clarifying questions (Ask User),
  // proposes a change; in that walk the save was refused ("the Builder rejected the update arguments; no changes were made")
  // and the stored context stayed as it was. New app: the tool "generates a validated draft for review. It does not save changes"
  // (mcp/internal_drafts.go). Same behaviour expected: the chat reply carries the draft or the limit error, nothing is stored.
  const r = await askChat('Use the Project Context builder tool to generate a project context for PC-21 in full detail', /project context|2500|limit|draft|error|cannot|unable/i);
  const full = await (await lastMessage()).innerText();
  await shot('8-reply', await lastMessage());
  info('chat reply length', String(full.length));
  await expect('the reply has the draft or the limit error', /PC-21|2500|limit|draft/i.test(full), full.slice(-400));
  const after = await editorTextOf(PID);
  await shot('8-saved', body());
  await expect('the stored Project Context is unchanged (the builder returns a draft, it does not save)', after === before, `before ${before.length} chars, after ${after.length} chars`);
});

await step(9, 'Add "Return all text in lowercase" → run the pipeline → context OFF → run again', async () => {
  await openCtx();
  await setToggle(true);
  await setText('QA project PC-21; the code phrase is cobalt otter. Return all text in lowercase.');
  await save();
  const run = async (n) => {
    // the pipeline editor no longer shows a chat composer: 'Chat' (chat-with-pipeline-button) opens the run chat
    await openApp(`pipelines/all/${pipe.id}`, page.getByTestId('chat-with-pipeline-button'), 90000);
    await page.getByTestId('chat-with-pipeline-button').click();
    await composer().waitFor({ timeout: 30000 });
    await send('Say hello to PC-21.');
    const r = await waitReply(/Ref:|failed|error|unavailable/i, 180000).catch(() => null) || await lastReply();
    await shot(`9-run${n}`, await lastMessage());
    return r;
  };
  const a = await run(1);
  await expect('run with the context ON finishes, marker keeps its capitals', a.text.includes(MARK), a.text.slice(-300));
  await openCtx();
  await setToggle(false);
  await save();
  const b = await run(2);
  await expect('run with the context OFF finishes, marker keeps its capitals', b.text.includes(MARK), b.text.slice(-300));
});

await step(10, 'Team project 23 as admin: type, Save, reload; project 21 as viewer: read-only', async () => {
  await openCtx(SECOND_PID);
  const can = await editor().isVisible().catch(() => false);
  await expect('the editor is available in team project 23 (admin)', can, String(can));
  if (can) {
    await setToggle(true);
    await setText('QA PC-21 team project note: teal heron');
    await save();
    await openCtx(SECOND_PID);
    const txt = await editorText();
    await shot('10-team-reloaded', body());
    await expect('the text is kept after reload in project 23', /teal heron/i.test(txt), txt.slice(0, 200));
  }
  await setProject(PID);
  // viewer project: Project Context is readable at most; nothing to build or save
  await setProject(VIEWER_PID);
  await page.goto(`${BASE}/app/settings/project-params`, { timeout: 60000 });
  await wait(5000); await dismiss();
  const gen = await page.getByTestId('project-context-generate-with-ai-button').count();
  const sv = await saveBtn().isEnabled().catch(() => false);
  const denied = await page.getByText(/do not have permission/i).count();
  await shot('10-viewer', page.getByTestId('project-context-body').or(page.locator('main')).first());
  info('viewer project 21 view', JSON.stringify({ generate: gen, saveEnabled: sv, denied, body: await body().count() }));
  await expect('a viewer has no Build with AI button', gen === 0, String(gen));
  await expect('a viewer cannot Save', !sv, String(sv));
  await setProject(PID);
});

await step(11, 'Paste a 10 K text in the editor', async () => {
  await openCtx();
  await setToggle(true);
  const big = 'QA5 project context overflow line. '.repeat(300).slice(0, 10000);
  await editor().click();
  await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.press('Delete');
  await page.keyboard.insertText(big);
  await wait(1000);
  const len = (await editorText()).length;
  const c = await counter().textContent().catch(() => '');
  await shot('11-counter', body());
  await expect('the editor stops at 2 500 characters', len <= 2500, `${len} chars`);
  await expect('the counter says the maximum is reached', /0\s+characters left/.test(c) && /maximum character limit/i.test(c), c);
  const errs = await page.getByRole('alert').allInnerTexts().catch(() => []);
  await expect('no error is shown', errs.length === 0, errs.join(' | ').slice(0, 200));
  const d = page.getByTestId('project-context-discard-button');
  if (await d.isEnabled().catch(() => false)) { await d.click(); await wait(800); await dismissConfirm(/^(Discard|Confirm|Yes)$/); }
});

await step(12, 'Restore the project context of 18 and 25', async () => {
  for (const p of [PID, SECOND_PID]) {
    const r = await api('PUT', `/elitea_core/project_context/prompt_lib/${p}/project-context`, original[p]);
    info(`restore project ${p}`, `HTTP ${r.status}`);
  }
  await openCtx();
  info('editor after restore', (await editorText()).slice(0, 80) || '(empty)');
  await setProject(PID);
});
