// UJ-CHAT-006 — Choose who answers and how · journey doc journeys/chat/UJ-CHAT-006-choose-who-answers.md · run: ./run.sh UJ-CHAT-006
// SPEC j6-choose-who-answers — Choose who answers and how: pick another model on the plain model chip, raise its
//                             Reasoning in the gear and keep it after a reload; add an UNPUBLISHED agent, switch its
//                             version without an error toast, the reply proves which version answered; change the
//                             agent's LLM settings after the switch without the "override only allowed for published
//                             agents" error, and keep them after a reload
// Journey:  JOURNEYS.md J6 (UJ-CHAT-006) · feature chat · written 2026-12-14 by marara-h
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
// Needs:    a project with at least two chat models; the agent fixture stays a DRAFT (never published) — a published
//           agent would pass step 9 for the wrong reason (published agents may override LLM settings).
//           Run to completion (composer chip "To completion") must be OFF: sendOff() turns it off before each send.
//           Default persona (Settings → AI Personality) must be Bare: step 0 sets it in the UI, so the platform
//           persona doesn't answer for the model ("Who made you?" → "Elitea" under Generic, 2026-12-18).
// Fixtures: none over the API. Steps 1-2 create the agent in the UI (Agents -> Create, then Save As Version "v2"):
//           base `Seal: VER-BASE-6001`, v2 lowercase `seal: VER-V2-6002`, both on the project default model.
//           An agent with two versions can't be made from the chat (+ -> Create Agent makes one version only).
// Known:    D14 at step 7 (Reasoning raised in the chip's gear is lost on reload: Apply sends temperature together with
//           reasoning_effort, the server refuses it with 400 "temperature is not allowed together with
//           reasoning_effort" (participant_settings.go:146) and the UI shows no error; ctrl-j6-reasoning-save).
//           D15 at step 9 (in a chat that began with a model turn, switching the agent to v2 hides the earlier
//           messages until a reload: 4 → 2; ctrl-j6-v2-history 12141204; not seen without the model turn, ctrl-j6-v2-temp).
//           D16 at step 11 (after the agent's temperature is raised in the same chat, its next v2 turn fails with
//           "A required runtime dependency is unavailable." DEPENDENCY_UNAVAILABLE; 2/2 with a model turn first,
//           0/2 without: ctrl-j6-v2-history vs ctrl-j6-v2-temp, ctrl-j6-agent-llm).
// Not here: reload keeps the chosen version and the published-agent control (UJ-AGENT-009 / UJ-AGENT-015);
//           Canvas save on a non-default version (ELITEA-0366) → UJ-CHAT-010.
// Evidence: evidence/j6-<VERDICT>.webm (whole journey) · evidence/j6-<step>.png (one per step) · evidence/j6.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const NAME = fresh('QA5-chat-versioned');
const SEAL_BASE = 'VER-BASE-6001', SEAL_V2 = 'VER-V2-6002';
const AGENT_MODEL = 'global.openai.gpt-6-luna';
const OVERRIDE_ERR = /override is only allowed for published agents/i;
let model = {}, agent = {}, convId = null;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  chip: () => page.getByTestId('model-selector-name').first(),
  modelOption: name => page.getByRole('menuitem').or(page.getByRole('option')).filter({ hasText: name }).first(),
  modelOptions: () => page.getByRole('menuitem').or(page.getByRole('option')),
  gear: () => page.getByRole('button', { name: 'model settings menu' }).first(),
  // LLMSettingsDialog is an MUI <Modal> (no role=dialog): scope by the modal root that holds the title.
  dialog: () => page.locator('.MuiModal-root').filter({ has: page.getByRole('heading', { name: 'Model settings' }) }).last(),
  slider: () => loc('dialog').getByRole('slider').first(),
  apply: () => loc('dialog').getByRole('button', { name: 'Apply' }).first(),
  cancel: () => loc('dialog').getByRole('button', { name: 'Cancel' }).first(),
  stop: () => page.getByRole('button', { name: 'Stop generating' }).first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
  agentsSection: () => page.getByTestId('participants-section-Agents').first(),
  versionBtn: () => page.getByRole('button', { name: /^version selector menu/ }).first(),
  versionItem: name => page.getByRole('menu').getByRole('menuitem', { name, exact: true }).first(),
  llmBtn: () => page.getByTestId('chat-agent-editor-llm-settings-button').first(),
  alerts: () => page.getByRole('alert'),
  shareStart: () => page.getByTestId('share-history-start').first(),
  rtcToggle: () => page.getByTestId('chat-run-to-completion-toggle').first(),
  personaSection: () => page.getByTestId('persona-management-section').first(),
  personaSelect: () => loc('personaSection').getByRole('combobox').first(),
  personaOption: name => page.getByRole('option').filter({ hasText: new RegExp(`^${name}`) }).first(),   // option text = label + description, no space
  // after Save the instructions show as a preview paragraph (no textbox): read whichever is there
  instructionsView: () => page.getByRole('textbox', { name: 'Instructions' }).or(page.locator('p').filter({ hasText: /end your reply with the line/i })).first(),
  // agent editor: create + Save As Version (probed 2026-12-14, specs/diag-j6c.js)
  createAgent: () => page.getByTestId('shell-create-agents').first(),
  agentName: () => page.getByTestId('agent-name-input').first(),
  agentDesc: () => page.getByTestId('agent-description-input').first(),
  instructions: () => page.getByRole('textbox', { name: 'Instructions' }).first(),
  editMode: () => page.getByRole('button', { name: 'Edit mode' }),
  agentSave: () => page.getByTestId('agent-save-button').first(),
  saveAsVersion: () => page.getByRole('button', { name: 'Save As Version' }).first(),
  versionNameInput: () => page.getByLabel('Version name').first(),
  versionDialogSave: () => page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).first(),
  editorVersion: () => page.getByTestId('version-selector-trigger').first(),
};

// Seals and markers are compared without case: v2 answers in lowercase by its instructions.
const has = (text, seal) => String(text || '').toUpperCase().includes(String(seal).toUpperCase());
const chipText = async () => (await loc('chip').innerText().catch(() => '')).trim();
const versionText = async () => (await loc('versionBtn').innerText().catch(() => '')).trim();
const alertTexts = async () => (await loc('alerts').allInnerTexts().catch(() => [])).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
// The slider value as the product shows it: aria-valuetext if set, else the visible level label next to the title.
const sliderValue = async () => {
  const s = loc('slider');
  const vt = await s.getAttribute('aria-valuetext').catch(() => null);
  const vn = await s.getAttribute('aria-valuenow').catch(() => null);
  return { vt, vn };
};
// Collect every alert/toast text that appears while fn runs (a toast may vanish before we look).
async function watchAlerts(fn, ms = 4000) {
  const seen = new Set();
  const grab = async () => { for (const t of await alertTexts()) seen.add(t); };
  await fn();
  const end = Date.now() + ms;
  while (Date.now() < end) { await grab(); await wait(300); }
  return [...seen];
}
// Wait until no turn runs (a goal-check "Continued automatically" turn may follow a reply, J1 D2).
async function settle(timeout = 120000) {
  let quiet = 0; const end = Date.now() + timeout;
  while (Date.now() < end && quiet < 3) { quiet = (await loc('stop').isVisible().catch(() => false)) ? 0 : quiet + 1; await wait(1000); }
}
// Run to completion must be OFF: while on, a turn may carry on by itself ("Continued automatically"), so the reply a
// step reads could be an extra turn. The composer chip `chat-run-to-completion-toggle` reads aria-pressed; the
// choice is per chat and in memory only (runChoice.ts), so a reload may turn it on again.
async function rtcOff() {
  const t = loc('rtcToggle');
  if (!(await t.count())) return 'absent';
  const was = await t.getAttribute('aria-pressed');
  if (was === 'true') { await t.click(); await poll(async () => (await t.getAttribute('aria-pressed')) !== 'true', Boolean, 5000, 200); }
  return `${was === 'true' ? 'was on, turned off' : 'off'} → aria-pressed=${await t.getAttribute('aria-pressed')}`;
}
const rtcIsOff = async () => (await loc('rtcToggle').getAttribute('aria-pressed').catch(() => null)) !== 'true';
async function sendOff(text) {
  info('Run to completion before the send', await rtcOff());
  await send(text);
}
async function openModelSettings() {
  await loc('gear').click();
  await loc('dialog').waitFor({ timeout: 10000 });
}
// Move the reasoning slider to High with the keyboard. The stops follow the model (Haiku 2026-12-18: Auto · Off · Low ·
// Medium · High · Max), so End may land on Max: step left from the top until the slider reads High.
async function reasoningHigh() {
  await loc('slider').focus();
  await page.keyboard.press('End');
  await wait(400);
  for (let k = 0; k < 6 && !/^high$/i.test((await sliderValue()).vt || ''); k++) { await page.keyboard.press('ArrowLeft'); await wait(300); }
}
async function ensurePanel() {
  if (!(await loc('agentsSection').isVisible().catch(() => false))) {
    await loc('panelToggle').click().catch(() => {});
    await wait(1200);
  }
}
// The agent's card in the Participants panel opens its editor bar (version selector + LLM settings button).
async function openAgentCard() {
  await ensurePanel();
  if (await loc('llmBtn').isVisible().catch(() => false)) return;
  await loc('agentsSection').getByText(NAME, { exact: true }).first().click();
  await loc('versionBtn').waitFor({ timeout: 15000 });
}
async function chooseVersion(v) {
  await loc('versionBtn').click();
  await loc('versionItem', v).click({ timeout: 10000 });
  await poll(versionText, t => t.includes(v), 8000, 400).catch(() => {});
}

await step(0, 'Setup: read the model catalogue (reference only; the agent is made in the UI in steps 1-2)', async () => {
  const cat = await api('GET', `/configurations/models/${PID}?include_shared=true`);
  const items = (cat.json && cat.json.items) || [];
  const def = items.find(m => m.default) || items[0];
  const other = items.find(m => m.name !== def.name && /haiku/i.test(m.name)) || items.find(m => m.name !== def.name);
  model = { A: def.display_name || def.name, B: other.display_name || other.name, all: items.map(m => m.display_name || m.name) };
  await note('reference', { modelA: model.A, modelB: model.B, agent: NAME });
  // Default persona → Bare (Settings → AI Personality; autosaves on change), so replies come from the model itself.
  await openApp('settings/ai-personality', loc('personaSection'));
  info('Default persona before', (await loc('personaSelect').innerText()).trim());
  if (!/^Bare\b/.test((await loc('personaSelect').innerText()).trim())) {
    await loc('personaSelect').click();
    await loc('personaOption', 'Bare').click({ timeout: 10000 });
    await wait(2000);
  }
  await page.reload();
  await loc('personaSection').waitFor({ timeout: 30000 });
  const persona = await poll(async () => (await loc('personaSelect').innerText()).trim(), t => /^Bare\b/.test(t), 15000, 500).catch(() => '');
  await shot('0-persona', loc('personaSection'));
  await expect('the default persona is Bare (kept after a reload)', /^Bare\b/.test(persona || (await loc('personaSelect').innerText()).trim()), (await loc('personaSelect').innerText()).trim());
});

await step(1, 'Agents → Create: name, description, base instructions with the base seal → Save', async () => {
  await openApp('agents/my', loc('createAgent'));
  await page.getByTestId('shell-elitea-agents').hover().catch(() => {});
  await loc('createAgent').click();
  await loc('agentName').waitFor({ timeout: 15000 });
  await loc('agentName').fill(NAME);
  await loc('agentDesc').fill('QA5 version-switch journey agent (UJ-CHAT-006)');
  await loc('instructions').click();
  await page.keyboard.insertText(`You are the base version. Answer in one short sentence and always end your reply with the line: Seal: ${SEAL_BASE}`);
  await loc('agentSave').click();
  await poll(() => page.url(), u => /\/agents\/[a-z]+\/\d+/.test(u), 30000);
  agent.id = (page.url().match(/\/agents\/[a-z]+\/(\d+)/) || [])[1];
  await wait(2500);
  await shot('1');
  const ver = (await loc('editorVersion').innerText().catch(() => '(no version picker)')).trim();
  // the saved instructions re-render in preview after Save: read them once they show the text, not before
  const txt = await poll(() => loc('instructionsView').innerText().catch(() => ''), t => has(t, SEAL_BASE), 15000, 500).catch(() => '') ||
    await loc('instructionsView').innerText().catch(() => '');
  await expect('the saved agent opens in its editor on version base', /^base/.test(ver), ver);
  await expect('the instructions carry the base seal', has(txt, SEAL_BASE), txt.slice(0, 120));
});

await step(2, 'Change the instructions to the v2 text → Save As Version "v2"', async () => {
  if (await loc('editMode').count()) { await loc('editMode').click(); await wait(800); }
  await loc('instructions').click();
  await page.keyboard.press('Control+A');
  await page.keyboard.insertText(`you are version two. answer in one short sentence, all in lowercase, and always end your reply with the line: seal: ${SEAL_V2}`);
  await wait(800);
  await loc('saveAsVersion').click();
  await loc('versionNameInput').waitFor({ timeout: 10000 });
  await loc('versionNameInput').fill('v2');
  await shot('2-dialog');
  await loc('versionDialogSave').click();
  await poll(() => page.url(), u => /\/agents\/[a-z]+\/\d+\/\d+/.test(u), 30000).catch(() => {});
  await wait(2500);
  await shot('2');
  const ver = (await loc('editorVersion').innerText().catch(() => '')).trim();
  const txt = await poll(() => loc('instructionsView').innerText().catch(() => ''), t => has(t, SEAL_V2), 15000, 500).catch(() => '') ||
    await loc('instructionsView').innerText().catch(() => '');
  await expect('the editor now shows version v2', /^v2/.test(ver), ver);
  await expect('v2 holds the v2 instructions', has(txt, SEAL_V2), txt.slice(0, 120));
  await loc('editorVersion').click();
  await wait(800);
  const opts = (await page.getByRole('option').or(page.getByRole('menuitem')).allInnerTexts()).map(t => t.split('\n')[0].trim());
  await page.keyboard.press('Escape');
  await expect('the version list offers base and v2', opts.some(o => /^base/.test(o)) && opts.some(o => /^v2/.test(o)), opts.join(' | '));
  const d = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`);
  agent.versions = ((d.json && d.json.versions) || []).map(v => `${v.name}:${v.status}`);
  info('agent versions (must all be draft, else step 11 passes for the wrong reason)', agent.versions);
});

await step(3, 'New chat → open the model chip: the menu lists the models', async () => {
  await openApp('chat', loc('composer'));
  await loc('newChat').click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000);
  await loc('composer').waitFor({ timeout: 30000 });
  info('Run to completion in a new chat (on by default)', await rtcOff());
  await expect('To completion is off', await rtcIsOff(), `aria-pressed=${await loc('rtcToggle').getAttribute('aria-pressed').catch(() => '(no chip)')}`);
  info('chip in a new chat (CHAT-001 checks it is the default; old app shows "Auto")', await chipText());
  await loc('chip').click();
  await loc('modelOption', model.B).waitFor({ timeout: 10000 });
  const opts = (await loc('modelOptions').allInnerTexts()).map(s => s.split('\n')[0].trim());
  await shot('3-menu');
  await expect('the menu lists the catalogue models (A and B among them)', opts.some(o => o.includes(model.A)) && opts.some(o => o.includes(model.B)), opts.join(' | '));
});

await step(4, 'Pick model B and send "Say hello": the chip and the reply name model B', async () => {
  await loc('modelOption', model.B).click();
  await poll(chipText, t => t.includes(model.B), 8000, 400).catch(() => {});
  await expect('the chip shows model B', (await chipText()).includes(model.B), await chipText());
  // Ask about the model, not "you": even with the Bare persona the chat may answer as the platform ("Elitea", 2026-12-18:
  // Bare adds no persona text but removes none either, elitea-worker-rust assembly.rs:1723).
  await sendOff('Which company trained the large language model that is generating this reply? Answer with only the company name, e.g. OpenAI, Anthropic, Google.');
  const r = await waitReply(null, 120000);
  convId = await poll(() => chatId(), Boolean, 20000);
  await settle();
  const last = await lastMessage();
  const full = (await last.innerText()).replace(/\s+/g, ' ');
  await shot('4-reply', last);
  await expect('a reply arrives', !!(r && r.text.trim()), (r && r.text.slice(0, 160)) || '(none)');
  // Model B is Claude Haiku: it answers "Anthropic"; model A (GPT-5.6-Terra) answers OpenAI.
  await expect('the reply comes from model B (names Anthropic)', /anthropic/i.test(r ? r.text : ''), (r && r.text.slice(0, 160)) || '(none)');
  info('model name visible on the reply without expanding (old app: "Anthropic Claude Haiku 5.5 · 2.3s" chip on every reply)', full.includes(model.B));
});

await step(5, 'Open the gear: "Model settings" opens with Reasoning', async () => {
  await openModelSettings();
  const t = (await loc('dialog').innerText()).replace(/\s+/g, ' ');
  await shot('5', loc('dialog'));
  info('labels in the dialog (old: REASONING / MAX COMPLETION TOKENS / STEPS LIMIT / CAPABILITIES)', t.slice(0, 300));
  info('Apply enabled before any change (old: disabled until a change)', await loc('apply').isEnabled());
  info('reasoning slider value before', await sliderValue());
  await expect('the dialog has a Reasoning control', /Reasoning/i.test(t) && (await loc('slider').count()) > 0, t.slice(0, 120));
});

let afterHigh;
await step(6, 'Move Reasoning to High and Apply: the dialog closes, no error', async () => {
  await reasoningHigh();
  afterHigh = await sliderValue();
  await shot('6-high', loc('dialog'));
  const seen = await watchAlerts(() => loc('apply').click(), 3000);
  await shot('6');
  await expect('the dialog shows High before Apply', /high/i.test((await loc('dialog').innerText().catch(() => '')) || '') || afterHigh.vn === '2' || /high/i.test(afterHigh.vt || ''), JSON.stringify(afterHigh));
  await expect('the dialog closes after Apply', !(await loc('dialog').isVisible().catch(() => false)), 'dialog still open');
  await expect('no error appears', !seen.some(s => /error|fail|not allowed|invalid/i.test(s)), seen.join(' | ') || '(no alerts)');
  info('a toast after Apply? (save failures are only console-logged: useChatModelSettings.ts onSetSettings)', seen);
});

await step(7, 'Reload, reopen the chat and the gear: model B and Reasoning High are kept', async () => {
  await page.reload();
  await loc('composer').waitFor({ timeout: 30000 });
  await poll(chipText, t => !!t, 15000, 500);
  await expect('same chat after reload', chatId() === convId, page.url());
  await expect('the chip still shows model B', (await chipText()).includes(model.B), await chipText());
  info('Run to completion after the reload', await rtcOff());
  await expect('To completion is off before the next send', await rtcIsOff(), `aria-pressed=${await loc('rtcToggle').getAttribute('aria-pressed').catch(() => '(no chip)')}`);
  await openModelSettings();
  const now = await sliderValue();
  await shot('7', loc('dialog'));
  await expect('Reasoning is still High', JSON.stringify(now) === JSON.stringify(afterHigh), `${JSON.stringify(now)} (after Apply: ${JSON.stringify(afterHigh)})`, { defect: 'D14' });
  await loc('cancel').click();
});

await step(8, '+ → Agents → add the agent, send "Say your seal": selector shows base, the reply has the base seal', async () => {
  await loc('plus').click();
  await loc('category', 'agents').click();
  if (await loc('submenuSearch').isVisible().catch(() => false)) { await loc('submenuSearch').fill(NAME); await wait(1500); }
  await loc('submenuItem', NAME).click({ timeout: 15000 });
  await wait(1500);
  // NG asks whether the agent reads the existing history (old app: no such question). Answer "The start".
  const share = loc('shareStart');
  if (await share.isVisible().catch(() => false)) { info('"Share history from" dialog on add (old app: none)', true); await share.click(); await wait(1200); }
  await openAgentCard();
  await shot('8-added');
  await expect('the agent is in the Participants panel', (await loc('agentsSection').innerText().catch(() => '')).includes(NAME), (await loc('agentsSection').innerText().catch(() => '(no Agents section)')).slice(0, 200));
  await expect('its version selector shows base', (await versionText()).includes('base'), await versionText());
  await sendOff('Say your seal');
  const r = await waitReply(/seal/i, 120000);
  await settle();
  await shot('8', await lastMessage());
  await expect('the reply contains the base seal', !!r && has(r.text, SEAL_BASE), (r && r.text.slice(-200)) || '(none)');
});

await step(9, 'Switch the version to v2 (ELITEA-0387): selected, no error toast, no page reload', async () => {
  const url0 = page.url(), msgs0 = await messages().count();
  let navs = 0; const onNav = f => { if (f === page.mainFrame()) navs++; };
  page.on('framenavigated', onNav);
  const seen = await watchAlerts(() => chooseVersion('v2'), 4000);
  page.off('framenavigated', onNav);
  await shot('9');
  await expect('the selector shows v2', (await versionText()).includes('v2'), await versionText());
  await expect('no error toast appears', !seen.some(s => /error|fail|not allowed|invalid|only allowed/i.test(s)), seen.join(' | ') || '(no alerts)');
  await expect('the page is not reloaded (same URL, no navigation)', page.url() === url0 && navs === 0, `url same: ${page.url() === url0}, navigations: ${navs}`);
  const msgs1 = await messages().count();
  await expect('the chat history stays visible after the switch', msgs1 === msgs0, `messages ${msgs0} → ${msgs1}`, { defect: 'D15' });
});

await step(10, 'Send "Say your seal": the reply has the v2 seal', async () => {
  await sendOff('Say your seal');
  const r = await waitReply(/seal/i, 120000);
  await settle();
  await shot('10', await lastMessage());
  await expect('the reply contains the v2 seal', !!r && has(r.text, SEAL_V2), (r && r.text.slice(-200)) || '(none)');
  await expect('the reply does not carry the base seal', !!r && !has(r.text, SEAL_BASE), (r && r.text.slice(-200)) || '(none)');
});

await step(11, 'Without reload: agent LLM settings → change a setting → save, then send (ELITEA-0386)', async () => {
  await openAgentCard();
  await expect('the agent offers an LLM settings button', await loc('llmBtn').isVisible().catch(() => false), 'chat-agent-editor-llm-settings-button not visible');
  await loc('llmBtn').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  const t = (await loc('dialog').innerText()).replace(/\s+/g, ' ');
  await shot('11-open', loc('dialog'));
  info('agent LLM dialog content (old app: an inline agent editor with its own model chip + gear)', t.slice(0, 300));
  // The dialog may carry its own model picker; if it has one, pick model B, else raise reasoning (same guard, other field).
  const picker = loc('dialog').getByTestId('model-selector-name');
  let changed = 'reasoning';
  if (await picker.count()) {
    await picker.first().click();
    await loc('modelOption', model.B).click({ timeout: 8000 }).then(() => { changed = 'model'; }).catch(() => page.keyboard.press('Escape'));
  }
  if (changed === 'reasoning') { await loc('slider').focus(); for (let k = 0; k < 20; k++) await page.keyboard.press('ArrowRight'); changed = `temperature -> ${await loc('slider').getAttribute('aria-valuenow')}`; }
  info('field changed in the agent dialog', changed);
  const seen = await watchAlerts(() => loc('apply').click(), 4000);
  await shot('11-saved');
  await expect('the dialog closes after Apply', !(await loc('dialog').isVisible().catch(() => false)), 'dialog still open');
  await expect('no "LLM settings override is only allowed for published agents" error', !seen.some(s => OVERRIDE_ERR.test(s)), seen.join(' | ') || '(no alerts)');
  await expect('no other error appears', !seen.some(s => /error|fail|invalid/i.test(s)), seen.join(' | ') || '(no alerts)');
  info('alerts after save (old app: "The agent has been updated")', seen);
  await sendOff('Say your seal');
  const r = await waitReply(/seal|unavailable|error/i, 120000);
  await settle();
  await shot('11', await lastMessage());
  await expect('the reply still carries the v2 seal', !!r && has(r.text, SEAL_V2), (r && r.text.slice(-200)) || '(none)', { defect: 'D16' });
});

let baseAfter;
await step(12, 'Switch back to base, change its LLM setting (temperature up), save: no false error', async () => {
  await openAgentCard();
  const seenSwitch = await watchAlerts(() => chooseVersion('base'), 3000);
  await expect('the selector shows base', (await versionText()).includes('base'), await versionText());
  await openAgentCard();
  await loc('llmBtn').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  await loc('slider').focus(); for (let k = 0; k < 10; k++) await page.keyboard.press('ArrowRight');
  baseAfter = await sliderValue();
  await shot('12-high', loc('dialog'));
  const seen = await watchAlerts(() => loc('apply').click(), 4000);
  await shot('12');
  await expect('no error toast on the switch back', !seenSwitch.some(s => /error|fail|only allowed/i.test(s)), seenSwitch.join(' | ') || '(no alerts)');
  await expect('the dialog closes after Apply', !(await loc('dialog').isVisible().catch(() => false)), 'dialog still open');
  await expect('no "override only allowed for published agents" error', !seen.some(s => OVERRIDE_ERR.test(s)), seen.join(' | ') || '(no alerts)');
});

await step(13, 'Reload, open the agent LLM settings: base is selected, the changed setting is kept', async () => {
  await page.reload();
  await loc('composer').waitFor({ timeout: 30000 });
  await wait(2500);
  await openAgentCard();
  await expect('same chat after reload', chatId() === convId, page.url());
  await expect('the selector shows base', (await versionText()).includes('base'), await versionText());
  await loc('llmBtn').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  const now = await sliderValue();
  await shot('13', loc('dialog'));
  await expect('base keeps the changed setting', JSON.stringify(now) === JSON.stringify(baseAfter), `${JSON.stringify(now)} (after Apply: ${JSON.stringify(baseAfter)})`);
  await loc('cancel').click().catch(() => {});
});

