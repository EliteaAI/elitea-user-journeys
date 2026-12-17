// ctrl-j19-skill-modes — control for UJ-CHAT-023 run 1 (steps 6, 9, 10).
// A: clean model chat, Orchestrator ON, name the skill (no ~)   → repeats step 6 without earlier ~ turns in the chat
// B: clean model chat, Orchestrator OFF, name the skill (no ~)  → the path that worked in step 7
// C: agent chat (skill attached), ~skill                         → step 9; records the start contract + thinking steps
// D: agent chat, plain intent (no ~, no name)                    → step 10
// E: the agent's editor lists the attached skill (UI)           → the fixture is right, so C/D test the product
const SK = fresh('qa5-ctide'), AG = fresh('QA5-J19C-HOST');
const MK = `Ref: QA5-CTIDE-${RUN}`;
let agent;
const sent = [];
page.on('request', rq => { if (rq.method() === 'POST' && /\/messages\/prompt_lib\//.test(rq.url())) {
  const b = rq.postData() || ''; let j = {}; try { j = JSON.parse(b); } catch {}
  sent.push({ contract: (rq.url().match(/execution_contract=([^&]+)/) || [])[1], skills: j.payload?.skills, orch: j.orchestrator, participant: j.participant_id, input: (j.payload?.user_input || '').slice(0, 80) });
} });
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  orch: () => page.getByTestId('chat-orchestrator-toggle').first(),
  skillOption: name => page.getByRole('button').filter({ hasText: name }).first(),
};
const pressed = async key => (await loc(key).getAttribute('aria-pressed').catch(() => null)) === 'true';
async function ask(text) {
  const box = loc('composer'); await box.click(); await box.press('ControlOrMeta+End'); await page.keyboard.insertText(text);
  const before = await messages().count(); await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
  const r = await waitReply(null, 180000).catch(e => ({ text: String(e) }));
  const m = await lastMessage();
  await m.getByTestId('chat-answer-thought-accordion').first().click().catch(() => {}); await wait(1500);
  const full = (await m.innerText()).replace(/\s+/g, ' ').slice(0, 600);
  return { text: r.text || '', full, m };
}
async function modelChat(orchOn) {
  await openApp('chat', loc('newChat')); await loc('newChat').click(); await loc('composer').waitFor(); await loc('composer').fill('');
  if ((await pressed('orch')) !== orchOn) await loc('orch').click(); await wait(400);
}

await step(0, 'Setup: skill + agent with the skill attached', async () => {
  const s = await skillFixture(SK, 'Tide haiku writer. Use when the user asks for a poem about the tide or the sea.',
    `Write a haiku (3 lines, 5-7-5) about the topic. Then end the reply with a line that is exactly: ${MK}`);
  agent = await agentFixture(AG);
  await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${s.id}`, { entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true, skill_version_id: Number(fixtures[SK].versions[0].id) });
});

await step(1, 'A: clean model chat, Orchestrator ON, name the skill', async () => {
  await modelChat(true);
  const r = await ask(`Use the ${SK} skill: write a poem about the rain.`);
  await shot('A', r.m);
  await expect('A: Orchestrator ON + skill name → marker', r.text.includes(MK), r.full);
  info('A sent', sent.slice(-1));
});

await step(2, 'A2: same chat, Orchestrator ON, a request that fits the skill description (sea)', async () => {
  const r = await ask('Write a short poem about the sea.');
  await shot('A2', r.m);
  await expect('A2: Orchestrator ON + intent → marker', r.text.includes(MK), r.full);
});

await step(3, 'B: clean model chat, Orchestrator OFF, name the skill', async () => {
  await modelChat(false);
  const r = await ask(`Use the ${SK} skill: write a poem about the snow.`);
  await shot('B', r.m);
  await expect('B: Direct LLM + skill name → marker', r.text.includes(MK), r.full);
  info('B sent', sent.slice(-1));
});

await step(4, 'E: the agent editor lists the attached skill', async () => {
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-skills-section'));
  const t = await page.getByTestId('agent-skills-section').innerText();
  await shot('E', page.getByTestId('agent-skills-section'));
  await expect('E: the agent shows the skill as attached', t.includes(SK), t.slice(0, 200));
});

await step(5, 'C: agent chat, ~skill', async () => {
  await page.getByTestId('chat-with-agent-button').click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000); await loc('composer').waitFor(); await loc('composer').fill('');
  const box = loc('composer'); await box.click(); await box.pressSequentially('~' + SK.slice(0, 9), { delay: 40 });
  await loc('skillOption', SK).click({ timeout: 15000 }); await wait(500);
  const r = await ask('Write a short poem about the morning.');
  await shot('C', r.m);
  await expect('C: agent chat ~skill → marker', r.text.includes(MK), r.full);
  info('C sent', sent.slice(-1));
});

await step(6, 'D: same agent chat, plain intent', async () => {
  const r = await ask('Write a short poem about the tide.');
  await shot('D', r.m);
  await expect('D: agent chat intent → marker', r.text.includes(MK), r.full);
  info('D sent', sent.slice(-1));
});
