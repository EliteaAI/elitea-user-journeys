// CTRL ctrl-subagent-no-toolkit — control for J2 steps 3–5 and 8 without D3: the same participants, minus the toolkit and
//   the MCP. Lead with Scribe as its sub-agent answers a natural-language request with Scribe's marker; a second agent
//   addressed with # answers; the pipeline answers. Separates "the multi-agent flow is broken" from "a toolkit blocks it".
// Repro: ./run.sh ctrl-subagent-no-toolkit · written 2026-12-10 by marara-h
const N = { scout: `QA5-CtlScout-${RUN}`, scribe: `QA5-CtlScribe-${RUN}`, lead: `QA5-CtlLead-${RUN}`, relay: `QA5-CtlRelay-${RUN}` };
const M = { scout: `Ref: QA5-CSA-${RUN}`, scribe: `Ref: QA5-CSS-${RUN}`, relay: `Ref: QA5-CSP-${RUN}` };
const ids = {};
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenu: () => page.getByTestId('plus-submenu-paper').first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
  panelTab: () => page.getByTestId('side-panel-chip-conversation').first(),
  panel: () => page.getByTestId('participants-container').first(),
  panelRow: name => page.getByTestId('participants-container').getByText(name, { exact: true }).first(),
  agentList: () => page.getByTestId('chat-agent-mention-list').first(),
  shareStart: () => page.getByTestId('share-history-start').first(),
};
const openPlus = async () => { for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); } };
const closePlus = async () => { for (let i = 0; i < 2 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.mouse.click(5, 300); await wait(500); } };
const addFromPlus = async (key, name) => {
  await closePlus(); await openPlus(); await loc('category', key).click(); await loc('submenu').waitFor({ timeout: 10000 });
  await loc('submenuSearch').fill(name.slice(0, 16)); await loc('submenuItem', name).waitFor({ timeout: 20000 });
  await loc('submenuItem', name).click(); await wait(1500);
  if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(800); }
  await closePlus();
};
const openPanel = async () => {
  if (await loc('panel').isVisible().catch(() => false)) return;
  if (!(await loc('panelTab').isVisible().catch(() => false))) await loc('panelToggle').click();
  await loc('panelTab').waitFor({ timeout: 15000 });
  if ((await loc('panelTab').getAttribute('aria-selected')) !== 'true') await loc('panelTab').click();
  await loc('panel').waitFor({ timeout: 15000 });
};
const reply = async () => { const r = await waitReply(/turn cannot start|Ref: QA5-/, 180000); const el = await lastMessage();
  return { ...r, el, author: ((await el.getByTestId('chat-message-author').first().innerText().catch(() => '')) || '').trim() }; };

await step(0, 'Setup: Scout, Scribe, Lead (Scribe as its sub-agent) and Relay; no toolkit, no MCP', async () => {
  const agent = async (k, instructions) => { const row = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: N[k], description: 'qa5 ctrl', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, conversation_starters: [] }] } });
    ids[k] = { id: String(row.id), version: String((row.version_details || {}).id || '') }; };
  await agent('scout', `You are Scout. Answer in one or two sentences. Then end with a line that is exactly: ${M.scout}`);
  await agent('scribe', `You are Scribe. Write what you are asked in at most four lines. Then end with a line that is exactly: ${M.scribe}`);
  await agent('lead', 'You are Lead. When the user asks you to use the Scribe agent, call the Scribe agent tool with a self-contained task and return its answer unchanged, including its Ref line.');
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${ids.scribe.id}/${ids.scribe.version}`,
    { application_id: Number(ids.lead.id), version_id: Number(ids.lead.version), has_relation: true });
  const yaml = ['state:', '  input:', '    type: str', '  messages:', '    type: list', 'entry_point: LLM_1', 'nodes:', '  - id: LLM_1', '    type: llm',
    '    input:', '      - input', '    input_mapping:', '      system:', '        type: fixed',
    `        value: 'You are a pipeline. Answer the task in one sentence. Then end with a line that is exactly: ${M.relay}'`,
    '      task:', '        type: variable', '        value: input', '    output:', '      - messages', '    transition: END', ''].join('\n');
  await fixture('pipeline', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: N.relay, description: 'qa5 ctrl', type: 'interface',
    versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] } }] } });
  await note('fixtures', { ids, subAgentLink: rel.status });
});

await step(1, 'Scout, Scribe, Relay in one chat (no toolkit): Scout answers', async () => {
  await openApp('chat', loc('composer')); await loc('newChat').click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000); await loc('composer').waitFor({ timeout: 30000 });
  await addFromPlus('agents', N.scout); await addFromPlus('agents', N.scribe); await addFromPlus('pipelines', N.relay);
  await openPanel(); await loc('panelRow', N.scout).click(); await wait(1000);
  await send('In one sentence, what does a lighthouse do?');
  const r = await reply(); await shot('1-reply', r.el);
  await expect('Scout answers with its marker', r.text.includes(M.scout), r.text.slice(-250));
  await expect('the reply is authored by Scout', r.author.includes(N.scout), r.author);
});

await step(2, '# addresses Scribe: Scribe answers', async () => {
  const box = loc('composer'); await box.click(); await box.pressSequentially(`#${N.scribe.slice(0, 12)}`, { delay: 40 });
  await loc('agentList').waitFor({ timeout: 10000 }); await loc('agentList').getByText(N.scribe, { exact: true }).first().click(); await wait(600);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText('Write a two-line rhyme about the sea.'); await box.press('Enter');
  const r = await reply(); await shot('2-reply', r.el);
  await expect('Scribe answers with its marker', r.text.includes(M.scribe), r.text.slice(-250));
  await expect('the reply is authored by Scribe', r.author.includes(N.scribe), r.author);
});

await step(3, 'Relay (pipeline) selected: the pipeline answers', async () => {
  await openPanel(); await loc('panelRow', N.relay).click(); await wait(1000);
  await send('Explain in one sentence why the sky is blue.');
  const r = await reply(); await shot('3-reply', r.el);
  await expect('the pipeline answers with its marker', r.text.includes(M.relay), r.text.slice(-250));
});

await step(4, 'Lead added and selected: a plain-language request runs the Scribe sub-agent', async () => {
  await addFromPlus('agents', N.lead); await openPanel(); await loc('panelRow', N.lead).click(); await wait(1000);
  await send('Use the Scribe agent to write a two-line poem about a harbour.');
  const r = await reply(); await shot('4-reply', r.el);
  const all = ((await r.el.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  info('the run names the sub-agent', { mentionsScribe: all.includes(N.scribe), excerpt: all.slice(0, 400) });
  await expect('the reply is authored by Lead', r.author.includes(N.lead), r.author);
  await expect('the reply carries Scribe\'s marker (the sub-agent ran)', r.text.includes(M.scribe), r.text.slice(-250));
});
