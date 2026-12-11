// New-app UI helpers (elitea-platform web, proven on demo.elitea.ai 2026-11-30). Locators come from data-testid /
// aria-label in apps/elitea-web/src; add a helper here (not in a spec) when two journeys need the same control.

// ---- chat -------------------------------------------------------------------------------------
const composer = () => page.getByTestId('chat-message-input').first();
const messages = () => page.getByTestId('chat-message-item');
const stopBtn = () => page.getByRole('button', { name: 'Stop generating' });
// A new model chat: Chats → "New chat". Returns the conversation id from the URL once the first message is sent
// (call chatId() after send()).
async function newChat() {
  await openApp('chat', page.getByRole('button', { name: 'New chat' }));
  await page.getByRole('button', { name: 'New chat' }).first().click();
  await composer().waitFor({ timeout: 30000 });
}
const chatId = () => (page.url().match(/\/chat\/(\d+)/) || [])[1] || null;
// Type and send (plain Enter sends; Shift+Enter is a newline). `~name` / `#agent` pickers: use pick() first; send()
// then appends, because fill() would replace the composer and silently drop the picked chip.
async function send(text) {
  const box = composer();
  await box.click();
  if ((await box.inputValue()).trim()) { await box.press('ControlOrMeta+End'); await page.keyboard.insertText(' ' + text); }
  else await box.fill(text);
  const before = await messages().count();
  await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}
// Type a trigger (`~qa5-x`, `#agent`) and choose the matching entry from the popup list.
async function pick(trigger, label) {
  const box = composer();
  await box.click();
  await box.pressSequentially(trigger, { delay: 40 });
  await page.getByText(label, { exact: true }).last().click({ timeout: 15000 });
  await wait(600);
}
// Last assistant reply's text. A run is done when the Stop button is gone and the reply has answer text.
async function lastReply() {
  const n = await messages().count();
  if (!n) return { text: '', done: false };
  const last = messages().nth(n - 1);
  const ans = last.getByTestId('answer-text-item');
  const text = (await ans.count()) ? await ans.last().innerText() : await last.innerText();
  const running = await stopBtn().isVisible().catch(() => false);
  return { text: text.slice(-1500), done: !running && (await ans.count()) > 0, user: (await last.getByTestId('user-message').count()) > 0 };
}
// Wait until the reply is done (and, if rx is given, matches it). Returns the reply; expect() decides.
const waitReply = (rx, timeout = 120000) => poll(lastReply, r => !r.user && r.done && (!rx || rx.test(r.text)), timeout, 1000);
// The reply message element (for shot(name, locator)).
const lastMessage = async () => messages().nth((await messages().count()) - 1);
const clearChat = async () => { await page.getByTestId('chat-clear-history').click(); await wait(800); await dismissConfirm(); };
async function dismissConfirm(name = /^(Clear|Confirm|Delete|Yes)$/) {
  const b = page.getByRole('dialog').getByRole('button', { name });
  if (await b.count()) { await b.first().click(); await wait(800); }
}

// ---- generic ----------------------------------------------------------------------------------
// Click a button by accessible name (exact), optionally inside a scope locator.
const btn = (name, scope = page) => scope.getByRole('button', { name, exact: true }).first();
// Icon-only buttons have no name in this app (D8 of the Skills round): find them by data-testid, or by the
// tooltip text that MUI puts on the wrapper — pass the tooltip text.
const iconBtn = tip => page.locator(`[aria-label="${tip}"] button, button[aria-label="${tip}"]`).first();
// Downloads land in evidence/<J>-<name> (the exported file is evidence too).
async function download(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  const path = `${OUT}/evidence/${J}-${name || d.suggestedFilename()}`;
  await d.saveAs(path);
  return path.replace(OUT + '/', '');
}

// ---- agents (added 2026-12-01, skills round) ----------------------------------------------------
// Agent editor → SKILLS → "+ Skill" → pick by skill id (agent-skill-option-<id>). Waits for the attached card.
async function attachSkill(agentId, skillId, query) {
  await openApp(`agents/all/${agentId}`, page.getByTestId('agent-add-skill-button'));
  await page.getByTestId('agent-add-skill-button').click();
  if (query) await page.getByTestId('agent-skill-search').fill(query);
  await page.getByTestId(`agent-skill-option-${skillId}`).click({ timeout: 15000 });
  await page.getByTestId(`agent-detach-skill-${skillId}`).waitFor({ timeout: 20000 });
}
const skillsCounter = () => page.getByTestId('agent-skills-counter').innerText();
// Agent editor → "Chat with agent" opens a new conversation with that agent (URL /chat/<id>).
async function chatWithAgent(agentId) {
  await openApp(`agents/all/${agentId}`, page.getByTestId('chat-with-agent-button'));
  await page.getByTestId('chat-with-agent-button').click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
}
// Pipeline editor → "Chat" opens a new conversation with that pipeline (URL /chat/<id>). Mirrors chatWithAgent:
// both agents and pipelines are `application` entities, only the route and testid differ.
// The pipeline editor raises a beforeunload dialog on a full page load, and an open dialog ends run-code at once
// (✔ 2026-12-10 dzianisslava): when the editor is already open, click Chat there instead of reloading it.
async function chatWithPipeline(pipelineId) {
  const chatBtn = page.getByTestId('chat-with-pipeline-button');
  if (!page.url().includes(`/pipelines/all/${pipelineId}`) || !(await chatBtn.isVisible().catch(() => false))) {
    await openApp(`pipelines/all/${pipelineId}`, chatBtn);
  }
  await chatBtn.click();
  // an API-seeded pipeline opens as "changed" in the editor: Chat then asks to confirm leaving it
  const leave = page.getByRole('dialog').getByRole('button', { name: 'Confirm', exact: true });
  if (await leave.waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) await leave.click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
}
// Create an agent fixture; returns { id, versionId } (version id = attach target).
async function agentFixture(name, instructions = 'You are a concise assistant. Use your skills when they fit the request.', tags) {
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: 'QA5 skills parity agent', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, ...(tags ? { tags } : {}) }] } });
  return { id: String(a.id), versionId: String(fixtures[name].versions[0]?.id) };
}
const skillFixture = (name, description, instructions) => fixture('skill', { list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`,
  create: `/elitea_core/skills/prompt_lib/${PID}`, body: { name, description, versions: [{ name: 'base', instructions, tags: ['qa5'] }] } });

// ---- privacy-safe frames (added 2026-12-10, guardrails J8) ----------------------------------------
// The frames go to a public repo. After cleanShots() every full-page shot() is clipped to the area right of the sidebar (no avatar,
// name, project, chat list) with the user's name label above chat bubbles hidden and the video overlays (caption, toast, note) off.
// Pass an element locator (never body) for tighter frames, e.g. the files table, so other buckets stay out.
function cleanShots(sidebar = 248) {
  const _raw = shot;
  const mask = () => page.evaluate(side => {
    const acct = [...document.querySelectorAll('*')].find(e => !e.children.length && /Account menu/i.test(e.textContent));
    const leaves = acct ? [...acct.parentElement.querySelectorAll('*')].filter(e => !e.children.length).map(e => e.textContent.trim()).filter(t => t && !/Account menu/i.test(t)) : [];
    const name = leaves.sort((a, b) => b.length - a.length)[0] || '';
    if (name) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === name && e.getBoundingClientRect().x >= side) e.style.visibility = 'hidden';
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = 'none'; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = 'none';
  }, sidebar).catch(() => {});
  const unmask = () => page.evaluate(() => {
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = ''; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = '';
  }).catch(() => {});
  shot = async (name, locator) => {
    await mask();
    const path = `${OUT}/evidence/${J}-${name}.png`;
    if (locator) await locator.screenshot({ path, timeout: 10000 }).catch(() => {});
    else { const vp = await page.evaluate(() => ({ w: innerWidth, h: innerHeight })); await page.screenshot({ path, clip: { x: sidebar, y: 0, width: vp.w - sidebar, height: vp.h }, timeout: 15000 }).catch(() => {}); }
    await unmask();
    return `evidence/${J}-${name}.png`;
  };
}
