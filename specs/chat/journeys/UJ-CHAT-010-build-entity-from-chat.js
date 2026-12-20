// UJ-CHAT-010 — Build an entity from chat and finish it in Canvas · journey doc journeys/chat/UJ-CHAT-010-build-entity-from-chat.md · run: ./run.sh UJ-CHAT-010
// SPEC j10-build-entity-from-chat — Build an agent by asking the chat, see it in the reply as a chip, finish it in
//                                  Canvas; edit a selected non-default version in Canvas and save it twice (0366);
//                                  with the builder off nothing is created
// Journey:  JOURNEYS.md J10 (UJ-CHAT-010) · feature chat · written 2026-12-14 by marara-h
// Repro:    ./run.sh 10           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
// Needs:    a chat model; the builder module in + → Modules ("Agent & Pipeline Builder"; on demo 2026-12-14 still
//           labelled "Elitea MCP Tools").
// Fixtures: Part B only: agent QA5-C10V-<run> with versions base (`Seal: C10-BASE-<run>`) and v2 (lowercase,
//           `seal: C10-V2-<run>`), made over the API in step 8. Versions can't be made in chat Canvas, so the agent is
//           made outside the chat (user decision 2026-12-14). Part A / C agents are made by the chat itself.
// Known:    D27 step 0 (module still "Elitea MCP Tools": #2117 rename not on demo) · D28 steps 2/4 (no chip under
//           the builder reply, so the chat can't open the new agent in Canvas; steps 5–6 then use + → Agents → Edit) ·
//           D29 step 4 (+ → Agents does not list the agent the builder just made until a reload) ·
//           D30 step 7 (a builder-made agent answers "Request refused · Configuration type is not supported": the builder
//           stores agent_type "react", which the run refuses; ctrl-j10-react: react refused, openai answers) ·
//           D31 step 14 (builder off: the reply says "Agent created." although nothing was created) ·
//           D46 steps 8/9 (elitea-ng/elitea-platform#4108: with the Participants panel open, the composer hides or cuts
//           the agent chip's version selector; steps 9 and 13 then close the panel to use or read the selector).
//           Run to completion (composer chip "To completion") must be OFF: rtcOff() turns it off in each new chat
//           (steps 0, 8, 14) and checks it again before the sends after a reload or a page change (steps 7, 16): the
//           choice is per chat and in memory only, so a reload may turn it on again.
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const A = `QA5-C10-${RUN}`, V = `QA5-C10V-${RUN}`, OFF = `QA5-C10-OFF-${RUN}`;
const MARK_A = `Ref: ${A}`, SEAL_BASE = `C10-BASE-${RUN}`, SEAL_V2 = `C10-V2-${RUN}`;
const BUILDER = /^(Agent & Pipeline Builder|Elitea MCP Tools)$/;
const ask = (name, ref) => `Create an agent called ${name} that answers every question with Ref: ${ref}. Description: qa5 journey agent. Do not ask me questions, just create it.`;
const saveResponses = [];
page.on('response', r => { if (['PUT', 'POST', 'PATCH'].includes(r.request().method()) && /\/elitea_core\/(version|versions|application)\//.test(r.url())) saveResponses.push({ s: r.status(), u: r.url().replace(BASE, '').slice(0, 120) }); });
let agentV = null, offReply = '';

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByRole('button', { name: 'New chat' }).first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusPaper: () => page.getByTestId('plus-menu-paper').first(),
  modules: () => page.getByTestId('plus-menu-tools').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  subPaper: () => page.getByTestId('plus-submenu-paper').first(),
  subSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  subItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  builderRow: () => page.getByTestId('plus-submenu-item').filter({ hasText: BUILDER }).first(),
  moduleRows: () => page.getByTestId('plus-submenu-item'),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
  panel: () => page.getByTestId('participants-container').first(),
  agentsSection: () => page.getByTestId('participants-section-Agents').first(),
  floor: () => page.getByTestId('chat-floor-target').first(),
  chipIn: (msg, name) => msg.locator('a, button, [role=button]').filter({ hasText: name }).first(),
  versionBtn: () => page.getByRole('button', { name: /^version selector menu/ }).first(),
  versionItem: name => page.getByRole('menu').getByRole('menuitem', { name, exact: true }).first(),
  editBtn: name => page.getByRole('button', { name: new RegExp(`^Edit .*${name}$`) }).first(),
  editor: () => page.getByTestId('chat-editor-panel').first(),
  editorName: () => page.getByTestId('chat-editor-panel').getByTestId('agent-name-input').first(),
  instrEditor: () => page.getByTestId('chat-editor-panel').locator('.cm-content, [contenteditable=true], textarea[name="instructions"]').first(),
  instrText: () => page.getByTestId('chat-editor-panel').getByText(/seal:|Ref:/i).first(),
  editMode: () => page.getByTestId('chat-editor-panel').getByRole('button', { name: 'Edit mode' }).first(),
  save: () => page.getByTestId('chat-editor-panel').getByTestId('agent-save-button').first(),
  closeEditor: () => page.getByRole('button', { name: 'Close editor' }).first(),
  alerts: () => page.getByRole('alert'),
  editorVersion: () => page.getByTestId('version-selector-trigger').first(),
  shareStart: () => page.getByTestId('share-history-start').first(),
  rtcToggle: () => page.getByTestId('chat-run-to-completion-toggle').first(),
};

if (typeof cleanShots === 'function') cleanShots();
const closeMenus = async () => { for (let i = 0; i < 4 && await loc('plusPaper').isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(300); } await page.mouse.click(5, 300); await wait(400); };
const openModules = async () => { await loc('plus').click(); await wait(600); await loc('modules').click(); await loc('moduleRows').first().waitFor({ timeout: 10000 }); await wait(500); };
const builderOn = async () => loc('builderRow').locator('input').isChecked();
const builderLabel = async () => ((await loc('builderRow').innerText().catch(() => '')).split('\n')[0] || '').trim();
const modulesBadge = async () => (await loc('modules').innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
const alertTexts = async () => (await loc('alerts').allInnerTexts().catch(() => [])).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
const placeholder = async () => (await composer().getAttribute('placeholder').catch(() => '')) || '';
async function ensurePanelClosed() {
  if (await loc('panel').isVisible().catch(() => false)) { await loc('panelToggle').click().catch(() => {}); await wait(1200); }
}
// The version selector is usable when it has its label and a click at its centre lands on it (D46: under + otherwise).
const selectorUsable = async () => page.evaluate(() => {
  const b = document.querySelector('button[aria-label="version selector menu"]'); if (!b) return false;
  const r = b.getBoundingClientRect(); const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return b.innerText.trim().length > 0 && b.contains(hit);
}).catch(() => false);
async function ensurePanel() {
  if (!(await loc('panel').isVisible().catch(() => false))) { await loc('panelToggle').click().catch(() => {}); await wait(1200); }
}
async function settle(timeout = 180000) {
  let q = 0; const end = Date.now() + timeout;
  while (Date.now() < end && q < 3) { q = (await stopBtn().isVisible().catch(() => false)) ? 0 : q + 1; await wait(1000); }
}
// Instructions show in preview mode; switch to the editor, put the caret at the end, type one character.
async function typeInInstructions(ch) {
  if (await loc('editMode').isVisible().catch(() => false)) { await loc('editMode').click(); await wait(600); }
  if (await loc('instrEditor').isVisible().catch(() => false)) await loc('instrEditor').click();
  else await loc('instrText').click();
  await page.keyboard.press('ControlOrMeta+End'); await page.keyboard.type(ch); await wait(800);
}
async function agentRowsNamed(name) {
  await openApp('agents/my', page.getByRole('main'));
  await wait(3000);
  return page.getByRole('main').getByText(name, { exact: false }).count();
}
async function pickAgentInChat(name) {
  await loc('plus').click(); await wait(600); await loc('category', 'agents').click(); await wait(800);
  await loc('subSearch').fill(name.slice(0, 14)); await wait(1500);
  await loc('subItem', name).click(); await wait(2500);
  // An agent added to a chat that already has messages asks "Share history from": Now / The start (as in UJ-CHAT-006).
  if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(1500); }
}
async function openCanvasFromParticipant(name) {
  await ensurePanel();
  await loc('panel').getByText(name, { exact: false }).first().hover(); await wait(600);
  await loc('editBtn', name).click(); await loc('editor').waitFor({ timeout: 20000 }); await wait(2000);
}
// All assistant answer texts in the chat, in order (a goal-check "Continued automatically" turn can follow a reply).
const answers = async () => page.getByTestId('answer-text-item').allInnerTexts().catch(() => []);
// Run to completion must be OFF: while on, a turn may carry on by itself (goal check, "Continued automatically"), so a
// reply could get extra turns. The composer chip `chat-run-to-completion-toggle` reads aria-pressed (as UJ-CHAT-008).
async function rtcOff() {
  const t = loc('rtcToggle');
  if (!(await t.count())) return 'absent';
  const was = await t.getAttribute('aria-pressed');
  if (was === 'true') { await t.click(); await poll(async () => (await t.getAttribute('aria-pressed')) !== 'true', Boolean, 5000, 200); }
  return `${was === 'true' ? 'was on, turned off' : 'off'} → aria-pressed=${await t.getAttribute('aria-pressed')}`;
}
const rtcIsOff = async () => (await loc('rtcToggle').getAttribute('aria-pressed').catch(() => null)) !== 'true';
const rtcAria = async () => loc('rtcToggle').getAttribute('aria-pressed').catch(() => null);
const errorShown = al => al.some(t => /author_id|Field required|error|fail/i.test(t));

// ── Part A: build from chat ───────────────────────────────────────────────────────────────────
await step(0, 'New chat: turn To completion off → + → Modules: the builder module is listed and off', async () => {
  await openApp('chat', loc('newChat'));
  await loc('newChat').click(); await composer().waitFor({ timeout: 30000 });
  info('Run to completion in the new chat', await rtcOff());
  await expect('To completion is off', await rtcIsOff(), await rtcAria());
  await openModules();
  await shot('0-modules', loc('subPaper'));
  const label = await builderLabel();
  await expect('Modules lists the builder module', BUILDER.test(label), label);
  await expect('the builder module is named "Agent & Pipeline Builder" (#2117; old app: "Elitea Builder")', label === 'Agent & Pipeline Builder', label, { defect: 'D27' });
  const on = await builderOn();
  info('builder default in a new chat (old app: Elitea Builder ON by default with Ask User, old/j10-0.png)', String(on));
  await expect('the builder module starts off in a new chat (plan; NG docs)', on === false, String(on));
  info('modules badge before', await modulesBadge());
});

await step(1, 'Switch the builder on: the toggle is on, for this chat only', async () => {
  const before = await modulesBadge();
  await loc('builderRow').click(); await wait(1500);
  await expect('the builder switch is on', await builderOn(), String(await builderOn()));
  info('modules badge before → after (old app: Modules 1 → 2)', `${before} → ${await modulesBadge()}`);
  await shot('1-on', loc('subPaper'));
  await closeMenus();
});

await step(2, 'Send the create request: the assistant creates the agent and the reply has a chip with its name', async () => {
  await send(ask(A, A));
  const r = await waitReply(new RegExp(A), 240000).catch(() => ({ text: 'no reply naming the agent' }));
  await settle();
  const msg = await lastMessage();
  await shot('2-reply', msg);
  await expect('the reply says the agent was created and names it', new RegExp(`[Cc]reated.*${A}`, 's').test(r.text), r.text.slice(0, 300));
  await expect('the reply has a chip with the agent\'s name, as in the old app (old/j10-2.png)', await loc('chipIn', msg, A).isVisible().catch(() => false), 'no clickable item with the name in the reply', { defect: 'D28' });
});

// Corrected 2026-12-14 after the dev walk: a builder-made agent is NOT attached in the old app (Participants empty,
// composer "Type your message…", old/j10-7.png); #3361 covers + → Create Agent only. Dev is the expectation.
await step(3, 'Participants: record whether the builder-made agent is attached (old app: not attached, composer unchanged)', async () => {
  await ensurePanel();
  await shot('3-panel', loc('panel'));
  const panelText = (await loc('panel').innerText().catch(() => '')).replace(/\s+/g, ' ');
  const ph = await placeholder(); const floor = await loc('floor').innerText().catch(() => '');
  await expect('as in the old app, the builder-made agent is not attached by itself (Participants has no agent)', !panelText.includes(A), panelText.slice(0, 200));
  info('composer placeholder / To: chip (old app: "Type your message… # for assistants")', `${ph} / ${floor || 'no To: chip'}`);
});

await step(4, 'Click the chip: Canvas opens on the agent with the name and instructions the assistant wrote', async () => {
  const msg = await lastMessage();
  if (await loc('chipIn', msg, A).isVisible().catch(() => false)) { await loc('chipIn', msg, A).click(); await wait(3000); }
  const vis = await loc('editor').isVisible().catch(() => false);
  const nm = vis ? await loc('editorName').inputValue().catch(() => '') : '';
  await shot('4-canvas', vis ? loc('editor') : undefined);
  await expect('Canvas opens on the new agent from the chat', vis && nm === A, vis ? nm : 'no Canvas: the reply has no chip and the agent is no participant', { defect: 'D28' });
  if (!vis) {   // no chip: reach the same agent's Canvas the other chat way (+ → Agents, then Edit), so 5–6 still run
    await loc('plus').click(); await wait(600); await loc('category', 'agents').click(); await wait(800);
    await loc('subSearch').fill(A); await wait(2500);
    const listed = await loc('subItem', A).isVisible().catch(() => false);
    await expect('+ → Agents lists the agent the builder just made (no reload; old app lists it, old/j10-7b.png)', listed, listed ? A : (await loc('subPaper').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 160), { defect: 'D29' });
    if (listed) { await loc('subItem', A).click(); await wait(2500); if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(1500); } }
    else { await closeMenus(); await page.reload(); await composer().waitFor({ timeout: 30000 }); await wait(2500); await pickAgentInChat(A); }
    await openCanvasFromParticipant(A).catch(() => {});
    info('fallback: Canvas opened from + → Agents → participant Edit', String(await loc('editor').isVisible().catch(() => false)));
  }
  if (await loc('editor').isVisible().catch(() => false)) await expect('Canvas shows the instructions the assistant wrote (with the marker)', (await loc('editor').innerText()).includes(MARK_A), (await loc('editor').innerText()).slice(0, 300));
});

const canvasOpen = async () => loc('editor').isVisible().catch(() => false);
await step(5, 'Change one character in the instructions: Save turns active', async () => {
  if (!(await canvasOpen())) { await expect('Canvas is open to edit', false, 'not run: no Canvas (step 4)'); return; }
  await expect('Save starts inactive', !(await loc('save').isEnabled()), String(await loc('save').isEnabled()));
  await typeInInstructions('!');
  await expect('Save turns active after the edit', await loc('save').isEnabled(), String(await loc('save').isEnabled()));
  await shot('5-edit', loc('editor'));
});

await step(6, 'Click Save: saved, the button turns inactive and no error appears', async () => {
  if (!(await canvasOpen())) { await expect('Canvas is open to save', false, 'not run: no Canvas (step 4)'); return; }
  await loc('save').click(); await wait(4000);
  const al = await alertTexts();
  await expect('Save turns inactive after saving', !(await loc('save').isEnabled()), String(await loc('save').isEnabled()));
  await expect('no error appears', !errorShown(al), al.join(' | ') || 'no alert');
  await shot('6-saved', loc('editor'));
});

// Corrected 2026-12-14: in the old app a plain "Who are you?" is answered by the default model, which copies the Ref
// from the history; the agent itself answers only once added (+ → Agents, "Reply to QA5-C10-OLD…", old/j10-7b.png).
await step(7, 'Close Canvas, add the agent (+ → Agents) if needed, check To completion is off, send "Who are you?": the agent answers with its Ref', async () => {
  if (await canvasOpen()) { await loc('closeEditor').click().catch(() => {}); await wait(1500); }
  await ensurePanel();
  if (!(await loc('agentsSection').innerText().catch(() => '')).includes(A)) await pickAgentInChat(A);
  info('Run to completion before the send', await rtcOff());
  await expect('To completion is off before the send', await rtcIsOff(), await rtcAria());
  await send('Who are you?');
  const r = await waitReply(null, 120000).catch(() => ({ text: 'no reply' }));
  await settle();
  const msg = await lastMessage();
  const author = (await msg.getByTestId('chat-message-author').first().innerText().catch(() => '')).trim();
  await shot('7-reply', msg);
  await expect('the reply is written by the new agent', author.includes(A), author || 'no author');
  await expect(`the reply has ${MARK_A}`, r.text.includes(MARK_A), r.text.slice(-200), { defect: 'D30' });
});

// ── Part B: edit a selected non-default version in Canvas (agent made outside the chat) ──────
await step(8, 'Setup (API): agent QA5-C10V-<run> with base and v2 → New chat, turn To completion off → + → Agents → add it: listed on base', async () => {
  agentV = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: V, description: 'qa5 versioned agent for UJ-CHAT-010', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: `Answer in one short sentence. Then end with a line that is exactly: Seal: ${SEAL_BASE}` }] } });
  const v2 = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${agentV.id}`, { name: 'v2', agent_type: 'openai', instructions: `answer in one short sentence, all in lowercase. then end with a line that is exactly: seal: ${SEAL_V2}` });
  if (v2.status >= 300) throw new Error(`fixture v2: HTTP ${v2.status} ${JSON.stringify(v2.json).slice(0, 200)}`);
  fixtures[V].versions.push({ name: 'v2', id: String(v2.json.id) });
  await note('fixtures', fixtures);
  await openApp('chat', loc('newChat'));
  await loc('newChat').click(); await composer().waitFor({ timeout: 30000 });
  info('Run to completion in the new chat', await rtcOff());
  await expect('To completion is off', await rtcIsOff(), await rtcAria());
  await pickAgentInChat(V);
  await ensurePanel();
  await shot('8-panel', loc('panel'));
  await expect('the agent is listed in Participants', (await loc('agentsSection').innerText().catch(() => '')).includes(V), (await loc('panel').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200));
  await loc('agentsSection').getByText(V, { exact: true }).first().click(); await loc('versionBtn').waitFor({ timeout: 15000 });
  await expect('its version selector shows base, with the Participants panel open', (await loc('versionBtn').innerText()).includes('base'), await loc('versionBtn').innerText() || 'empty label', { defect: 'D46' });
});

await step(9, 'Switch its version to v2, send "What is your seal?": the reply has the v2 seal', async () => {
  await expect('the version selector can be clicked with the Participants panel open', await selectorUsable(), 'hidden under the composer buttons or cut', { defect: 'D46' });
  if (!(await selectorUsable())) { await ensurePanelClosed(); info('workaround: Participants panel closed to use the version selector', String(await selectorUsable())); }
  await loc('versionBtn').click(); await loc('versionItem', 'v2').click({ timeout: 10000 });
  await poll(() => loc('versionBtn').innerText(), t => t.includes('v2'), 8000, 400).catch(() => {});
  await expect('the version selector shows v2', (await loc('versionBtn').innerText()).includes('v2'), await loc('versionBtn').innerText());
  await send('What is your seal?');
  const r = await waitReply(/seal/i, 120000).catch(() => ({ text: 'no reply' }));
  await settle();
  await shot('9-reply', await lastMessage());
  await expect(`the reply has ${SEAL_V2}`, r.text.toLowerCase().includes(SEAL_V2.toLowerCase()), r.text.slice(-200));
});

await step(10, 'Open the agent in Canvas from its participant (Edit): Canvas opens on v2 with v2\'s instructions', async () => {
  await openCanvasFromParticipant(V);
  const txt = await loc('editor').innerText();
  await shot('10-canvas', loc('editor'));
  await expect('Canvas shows v2\'s instructions (v2 seal), not base\'s', txt.includes(SEAL_V2) && !txt.includes(SEAL_BASE), txt.slice(0, 400).replace(/\s+/g, ' '));
  info('Canvas header names the version (old app: "v2" under the agent name, old/j10-10.png)', txt.split('\n').slice(0, 3).join(' / '));
  info('version control inside Canvas (old app: none)', String(await loc('editor').getByRole('button', { name: /version/i }).count()));
});

await step(11, 'Change one character → Save (ELITEA-0366): Save turns active, then inactive, no error', async () => {
  await expect('Save starts inactive', !(await loc('save').isEnabled()), String(await loc('save').isEnabled()));
  await typeInInstructions('.');
  await expect('Save turns active after the edit', await loc('save').isEnabled(), String(await loc('save').isEnabled()));
  const n0 = saveResponses.length;
  await loc('save').click(); await wait(4000);
  const al = await alertTexts();
  await shot('11-saved', loc('editor'));
  await expect('Save turns inactive after the first save', !(await loc('save').isEnabled()), String(await loc('save').isEnabled()));
  await expect('no error appears', !errorShown(al), al.join(' | ') || 'no alert');
  info('save requests (status, path)', JSON.stringify(saveResponses.slice(n0)));
});

await step(12, 'Change one more character without closing Canvas → Save: second save succeeds, no "Field required at version, author_id"', async () => {
  await typeInInstructions('.');
  await expect('Save is active again', await loc('save').isEnabled(), String(await loc('save').isEnabled()));
  const n0 = saveResponses.length;
  await loc('save').click(); await wait(4000);
  const al = await alertTexts();
  await shot('12-saved', loc('editor'));
  await expect('Save turns inactive after the second save', !(await loc('save').isEnabled()), String(await loc('save').isEnabled()));
  await expect('no "Field required at version, author_id" or other error on screen', !errorShown(al) && !(await pageText(/author_id|Field required at version/)), al.join(' | ') || 'no alert');
  info('save requests (status, path)', JSON.stringify(saveResponses.slice(n0)));
});

await step(13, 'Close Canvas, ask again, open the agent in Agents: chat still on v2; v2 has both edits; base unchanged and default', async () => {
  await loc('closeEditor').click().catch(() => {}); await wait(1500);
  await send('What is your seal now?');
  const r = await waitReply(/seal/i, 120000).catch(() => ({ text: 'no reply' }));
  await settle();
  await shot('13-reply', await lastMessage());
  if (!(await selectorUsable())) await ensurePanelClosed();   // D46: the selector shows its label only with the panel closed
  await expect('the version selector still shows v2', (await loc('versionBtn').innerText().catch(() => '')).includes('v2'), await loc('versionBtn').innerText().catch(() => ''));
  await expect(`the reply has ${SEAL_V2}`, r.text.toLowerCase().includes(SEAL_V2.toLowerCase()), r.text.slice(-200));
  await openApp(`agents/all/${agentV.id}`, loc('editorVersion'));
  await wait(2500);
  const ver = (await loc('editorVersion').innerText()).trim(); const base = await page.getByRole('main').innerText();
  await shot('13-agent');
  await expect('the agent opens on base (default), base text unchanged', ver.includes('base') && base.includes(`Seal: ${SEAL_BASE}`) && !base.includes(`Seal: ${SEAL_BASE}.`), ver + ' / ' + (base.match(/[^\n]*C10-BASE[^\n]*/) || ['no base seal'])[0]);
  await loc('editorVersion').click(); await wait(800);
  await page.getByRole('menuitem', { name: /v2/ }).or(page.getByRole('option', { name: /v2/ })).first().click().catch(() => {}); await wait(3000);
  const v2txt = await page.getByRole('main').innerText();
  await shot('13-agent-v2');
  await expect('v2 holds both edits (seal ends "..")', new RegExp(`seal: ${SEAL_V2}\\.\\.`, 'i').test(v2txt), (v2txt.match(/[^\n]*C10-V2[^\n]*/i) || ['no v2 seal'])[0]);
});

// ── Part C: builder off ───────────────────────────────────────────────────────────────────────
await step(14, 'New chat, turn To completion off, builder left off, same request: no agent, no chip, the assistant says it can\'t', async () => {
  await openApp('chat', loc('newChat'));
  await loc('newChat').click(); await composer().waitFor({ timeout: 30000 });
  info('Run to completion in the new chat', await rtcOff());
  await expect('To completion is off', await rtcIsOff(), await rtcAria());
  await openModules();
  await expect('the builder is off in the new chat', (await builderOn()) === false, String(await builderOn()));
  await closeMenus();
  await send(ask(OFF, OFF));
  await waitReply(null, 240000).catch(() => {});
  await settle();
  // To completion is off; should a goal-check continuation turn still follow the first answer, wait for it to settle
  await poll(answers, a => a.some(t => /can.?t|cannot|unable|not able/i.test(t)), 120000, 2000).catch(() => {});
  await settle();
  const all = await answers();
  offReply = all.find(t => /can.?t|cannot|unable|not able/i.test(t)) || all[0] || '';
  info('answers in this chat (a goal-check continuation may follow the first one)', all.map(t => t.slice(0, 160)));
  await shot('14-reply', page.getByTestId('chat-message-list'));
  await expect('the first answer does not say the agent was created', !/[Cc]reated (the )?agent|Agent created/.test(all[0] || ''), (all[0] || 'no answer').slice(0, 300), { defect: 'D31' });
  await expect('an answer says it can\'t create it from here (old: "I can\'t create or publish an agent directly from this chat")', /can.?t|cannot|unable|not able/i.test(offReply), offReply.slice(0, 300), { defect: 'D31' });
  info('a later automatic continuation claims "Agent created" although nothing was (goal check)', String(all.slice(1).some(t => /Agent created|[Cc]reated (the )?agent/.test(t))));
  await expect('no chip with the name in the reply', !(await (await lastMessage()).locator('a, button').filter({ hasText: OFF }).count()), 'chip present');
});

await step(15, 'Open the project\'s Agents list: there is no agent with that name', async () => {
  const chat = page.url();
  const n = await agentRowsNamed(OFF);
  await shot('15-agents');
  await expect(`the Agents list has no ${OFF}`, n === 0, String(n));
  await page.goto(chat); await composer().waitFor({ timeout: 30000 }); await wait(2500);
});

await step(16, 'Switch the builder on in that chat, check To completion is off, ask again: created now; the step 14 answer is unchanged', async () => {
  await openModules(); await loc('builderRow').click(); await wait(1500);
  await expect('the builder switch is on', await builderOn(), String(await builderOn()));
  await closeMenus();
  info('Run to completion before the send (the chat was reloaded after step 15)', await rtcOff());
  await expect('To completion is off before the send', await rtcIsOff(), await rtcAria());
  await send('Please try again now: ' + ask(OFF, OFF));
  const r = await waitReply(new RegExp(OFF), 240000).catch(() => ({ text: 'no reply' }));
  await settle();
  await shot('16-reply', await lastMessage());
  await expect('the reply says the agent was created', new RegExp(`[Cc]reated.*${OFF}`, 's').test(r.text), r.text.slice(0, 300));
  const now = await answers();
  await expect('the step 14 answer is still in the chat, unchanged', offReply.length > 0 && now.includes(offReply), offReply.slice(0, 80));
});

await step(17, 'Cleanup: delete the agents this run made; they are gone from the Agents list', async () => {
  const l = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);
  const mine = (l.json?.rows || []).filter(x => String(x.name).includes(RUN));
  for (const x of mine) await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${x.id}`);
  const n = await agentRowsNamed(RUN);
  await shot('17-agents');
  await expect('the agents of this run are gone from the Agents list', n === 0, `${n} rows with ${RUN} (deleted ${mine.length})`);
});
