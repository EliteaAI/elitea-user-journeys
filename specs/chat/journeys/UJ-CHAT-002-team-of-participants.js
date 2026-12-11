// UJ-CHAT-002 — Bring a team of AI participants into one chat · journey doc journeys/chat/UJ-CHAT-002-team-of-participants.md · run: ./run.sh UJ-CHAT-002
// SPEC j2-team-of-participants — Bring a team of AI participants into one chat: two agents, a pipeline, a toolkit and
//                                 an MCP in one conversation; address each; a lead agent hands a task to a sub-agent
// Journey:  JOURNEYS.md J2 (UJ-CHAT-002) · feature chat · written 2026-12-10 by marara-h
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 2
// Needs:    a project with a default chat model; outbound access to https://mcp.deepwiki.com/mcp (public, no auth)
// Fixtures: step 0 over the API, all run-stamped: agents QA5-Scout-<run>, QA5-Scribe-<run>, QA5-Lead-<run> (Scribe is
//           Lead's sub-agent), pipeline QA5-Relay-<run>, artifact toolkit qa5-files-<run>, MCP qa5-wiki-<run>,
//           skill qa5-haiku-<run>. Adding them to the chat is the journey and is done in the UI (+ menu); agent
//           QA5-Maker-<run> and MCP qa5-wiki-ui-<run> are created inline from the + submenu (steps 11, 12).
// Known:    D4 (step 11): an agent created from + in a chat that already has an active agent does not become active.
//           D5 (step 12): the inline Create MCP form never enables Load Tools, so the new MCP has no tools.
//           D6 (steps 12, 13): Create in that form crashes the chat page ("reading 'startsWith'"), also on reopen; step 13
//           then removes that MCP participant over the API (a workaround, not a check) to read the transcript.
//           Bugs: D3 #3535 · D6 #3536 · D4 #3537 · D5 #3538 (elitea-ng/elitea-platform).
//           D3 asserted at steps 3, 4, 5, 6, 8, 9, 10, 11, 13: once a toolkit (or MCP) is a participant, every agent/pipeline turn of
//           the conversation is refused ("This agent turn cannot start: a toolkit is a participant…")
// Evidence: evidence/j2-<VERDICT>.webm (whole journey) · evidence/j2-<step>.png (one per step) · evidence/j2.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const N = {
  scout: `QA5-Scout-${RUN}`, scribe: `QA5-Scribe-${RUN}`, lead: `QA5-Lead-${RUN}`,
  relay: `QA5-Relay-${RUN}`, files: `qa5-files-${RUN}`, wiki: `qa5-wiki-${RUN}`,
  skill: `qa5-haiku-${RUN}`, maker: `QA5-Maker-${RUN}`, wiki2: `qa5-wiki-ui-${RUN}`,
};
const M = { scout: `Ref: QA5-C2A-${RUN}`, scribe: `Ref: QA5-C2S-${RUN}`, relay: `Ref: QA5-C2P-${RUN}`, tool: `Ref: QA5-C2T-${RUN}`,
  skill: `Ref: QA5-C2K-${RUN}`, maker: `Ref: QA5-C2M-${RUN}` };
const WIKI_TOOLS = ['ask_wiki_question', 'read_wiki_contents', 'read_wiki_structure'];
// The inline editors (steps 11, 12) arm a beforeunload prompt; a leftover one blocks every later command (reload).
page.on('dialog', d => d.accept().catch(() => {}));
const ids = {};
let convId = null;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),          // agents | pipelines | toolkits | mcps
  submenu: () => page.getByTestId('plus-submenu-paper').first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
  panelTab: () => page.getByTestId('side-panel-chip-conversation').first(),
  panel: () => page.getByTestId('participants-container').first(),
  panelRow: name => page.getByTestId('participants-container').getByText(name, { exact: true }).first(),
  agentList: () => page.getByTestId('chat-agent-mention-list').first(),
  messages: () => page.getByTestId('chat-message-item'),
  floor: () => page.getByTestId('chat-floor-target').first(),
  // The two / popups carry no data-testid (ToolkitMentionList / MentionToolList are rendered without one): scope by heading.
  slashToolkits: () => page.locator('div').filter({ has: page.getByText(/^Mention toolkit or MCP$/i) }).filter({ has: page.locator('button') }).last(),
  // header Typography → sticky header Box → list container (MentionToolList / ToolsLoadingPlaceholder)
  slashTools: name => page.getByText(new RegExp(`^${name} available tools$`, 'i')).first().locator('xpath=../..'),
  shareStart: () => page.getByTestId('share-history-start').first(),
  atList: () => page.getByTestId('chat-user-mention-list').first(),
  skillsRow: () => page.getByTestId('plus-menu-skills').first(),
  createRow: () => page.getByTestId('plus-submenu-create-new').first(),
  editor: () => page.getByTestId('chat-editor-panel').first(),
  editorField: label => page.getByTestId('chat-editor-panel').locator('.MuiFormControl-root').filter({ hasText: label }).locator('input, textarea').first(),
  nestedAgent: name => page.getByTestId(`chat-answer-nested-agent-accordion-summary-${name}`).last(),
};

// ---- small journey helpers ----------------------------------------------------------------------
const answers = () => page.getByTestId('answer-text-item');
const openPlus = async () => {
  for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); }
  await loc('plusMenu').waitFor({ timeout: 10000 });
};
const closePlus = async () => {
  for (let i = 0; i < 2 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.mouse.click(5, 300); await wait(500); }
};
const addFromPlus = async (key, name) => {
  await closePlus(); await openPlus();
  await loc('category', key).click();
  await loc('submenu').waitFor({ timeout: 10000 });
  await loc('submenuSearch').fill(name.slice(0, 16));
  const item = loc('submenuItem', name);
  await item.waitFor({ timeout: 20000 });
  await item.click();
  await wait(1500);
  await answerShareHistory();
  await closePlus();
};
const openPanel = async () => {
  if (await loc('panel').isVisible().catch(() => false)) return;
  const tab = loc('panelTab');
  if (!(await tab.isVisible().catch(() => false))) {
    const t = loc('panelToggle');
    if ((await t.getAttribute('aria-pressed').catch(() => null)) !== 'true') await t.click();
  }
  await tab.waitFor({ timeout: 15000 });
  if ((await tab.getAttribute('aria-selected')) !== 'true') await tab.click();
  await loc('panel').waitFor({ timeout: 15000 });
};
const panelText = async () => ((await loc('panel').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
// The reply that answers the n-th message I typed: the newest assistant item after it, with its author line.
const replyAfterSend = async (rx, timeout = 150000) => {
  const r = await waitReply(rx, timeout);
  const last = await lastMessage();
  const author = ((await last.getByTestId('chat-message-author').first().innerText().catch(() => '')) || '').trim();
  return { ...r, author, el: last };
};
const sendTyped = async text => { await send(text); };
// D3: in a chat that has a toolkit participant, every agent/pipeline turn is refused with this text.
const ANY = /turn cannot start|Ref: QA5-/;
const refusalInfo = r => info('turn refused because a toolkit is a participant (D3)', /turn cannot start: a toolkit is a participant/.test(r.text));
// NG asks whether a newly added agent may read the earlier messages ("Share history from"): answer "The start".
const answerShareHistory = async () => { if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(800); } };

// ---- 0 ------------------------------------------------------------------------------------------
await step(0, 'Setup: agents, sub-agent link, pipeline, toolkit and MCP with run markers', async () => {
  const agent = async (key, instructions) => {
    const row = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: N[key], description: 'qa5 J2 fixture',
      type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, conversation_starters: [] }] } });
    ids[key] = { id: String(row.id), version: String((row.version_details || {}).id || (row.versions || [])[0]?.id || '') };
  };
  await agent('scout', `You are Scout. Answer in one or two sentences. Then end with a line that is exactly: ${M.scout}`);
  await agent('scribe', `You are Scribe. Write what you are asked in at most four lines. Then end with a line that is exactly: ${M.scribe}`);
  await agent('lead', 'You are Lead. When the user asks you to use the Scribe agent, call the Scribe agent tool with a self-contained task and return its answer unchanged, including its Ref line.');
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${ids.scribe.id}/${ids.scribe.version}`,
    { application_id: Number(ids.lead.id), version_id: Number(ids.lead.version), has_relation: true });
  const yaml = ['state:', '  input:', '    type: str', '  messages:', '    type: list', 'entry_point: LLM_1', 'nodes:', '  - id: LLM_1', '    type: llm',
    '    input:', '      - input', '    input_mapping:', '      system:', '        type: fixed',
    `        value: 'You are a pipeline. Answer the task in one sentence. Then end with a line that is exactly: ${M.relay}'`,
    '      task:', '        type: variable', '        value: input', '    output:', '      - messages', '    transition: END', ''].join('\n');
  const p = await fixture('pipeline', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: N.relay, description: 'qa5 J2 fixture', type: 'interface',
    versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] } }] } });
  ids.relay = { id: String(p.id) };
  const t = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name: N.files, type: 'artifact', description: 'qa5 J2 fixture',
    settings: { bucket: `qa5-j2-${RUN}`, selected_tools: ['list_files', 'create_file', 'read_file'] } } });
  const w = await fixture('mcp', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name: N.wiki, type: 'mcp', description: 'qa5 J2 fixture: public DeepWiki MCP, no auth',
    settings: { url: 'https://mcp.deepwiki.com/mcp' } } });
  ids.files = String(t.id); ids.wiki = String(w.id);
  const k = await skillFixture(N.skill, 'Use when the user asks for a haiku.', `Write a haiku (3 lines, 5-7-5). Then end with a line that is exactly: ${M.skill}`);
  ids.skill = String(k.id);
  await note('fixtures', { ids, subAgentLink: rel.status, markers: M });
  if (rel.status >= 300) throw new Error(`sub-agent link: HTTP ${rel.status} ${JSON.stringify(rel.json).slice(0, 200)}`);
});

// ---- 1 ------------------------------------------------------------------------------------------
await step(1, 'New chat, + → Agents → search → pick Scout', async () => {
  await openApp('chat', loc('composer'));
  await loc('newChat').click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000);
  await loc('composer').waitFor({ timeout: 30000 });
  await openPlus();
  const cats = {};
  for (const k of ['agents', 'pipelines', 'toolkits', 'mcps']) cats[k] = await loc('category', k).isVisible().catch(() => false);
  await shot('1-plus-menu', loc('plusMenu'));
  await expect('the + menu offers Agents, Pipelines, Toolkits and MCPs', Object.values(cats).every(Boolean), JSON.stringify(cats));
  await addFromPlus('agents', N.scout);
  // With the side panel closed NG shows the active agent as a composer chip; with it open, as the panel's Agents row
  // (the chip is not rendered then: run 12101519). Either is the UI saying "Scout is in and active".
  const composerArea = (await loc('composer').locator('xpath=ancestor::*[4]').innerText().catch(() => '')) || '';
  const inPanel = await loc('panelRow', N.scout).isVisible().catch(() => false);
  await expect('Scout is added: shown in the composer chip or the Participants panel', composerArea.includes(N.scout) || inPanel,
    `chip area "${composerArea.replace(/\s+/g, ' ').slice(0, 120)}" · panel row ${inPanel}`);
});

// ---- 2 ------------------------------------------------------------------------------------------
await step(2, 'Add Scribe, Relay, the toolkit and the MCP; the Participants panel lists all of them', async () => {
  await addFromPlus('agents', N.scribe);
  await addFromPlus('pipelines', N.relay);
  await addFromPlus('toolkits', N.files);
  await addFromPlus('mcps', N.wiki);
  convId = await poll(() => chatId(), Boolean, 20000);
  await openPanel();
  await wait(1500);
  const txt = await panelText();
  await shot('2-panel', loc('panel'));
  for (const k of ['scout', 'scribe', 'relay', 'files', 'wiki'])
    await expect(`the Participants panel lists ${N[k]}`, txt.includes(N[k]), txt.slice(0, 400));
  info('conversation', { id: convId, url: page.url() });
});

// ---- 3 ------------------------------------------------------------------------------------------
await step(3, 'Select Scout in the panel, send: Scout answers with its marker', async () => {
  await openPanel();
  await loc('panelRow', N.scout).click();
  await wait(1200);
  const to = (await loc('floor').innerText().catch(() => '(none)')).trim();
  await expect('the To: chip names Scout as the one who answers an unaddressed message', to.includes(N.scout), to);
  await sendTyped('In one sentence, what does a lighthouse do?');
  const r = await replyAfterSend(ANY);
  await shot('3-reply', r.el);
  await expect('the reply ends with Scout\'s marker', r.text.includes(M.scout), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
  await expect('the reply is authored by Scout', r.author.includes(N.scout), r.author);
});

// ---- 4 ------------------------------------------------------------------------------------------
await step(4, 'Address Scribe with #: the pick is highlighted and Scribe answers', async () => {
  const box = loc('composer');
  await box.click();
  await box.pressSequentially(`#${N.scribe.slice(0, 9)}`, { delay: 40 });
  const list = loc('agentList');
  const shown = await list.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  await shot('4-hash', shown ? list : undefined);
  const listTxt = shown ? (await list.innerText()).replace(/\s+/g, ' ') : '';
  await expect('# lists the conversation\'s agent Scribe', shown && listTxt.includes(N.scribe), listTxt || 'no agent list');
  if (shown) await list.getByText(N.scribe, { exact: true }).first().click();
  await wait(600);
  const v = await box.inputValue();
  await expect('the pick inserts #Scribe into the message', v.includes(`#${N.scribe}`), v);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText('Write a two-line rhyme about the sea.');
  await box.press('Enter');
  const r = await replyAfterSend(ANY);
  await shot('4-reply', r.el);
  await expect('the reply ends with Scribe\'s marker', r.text.includes(M.scribe), r.text.slice(-250), { defect: 'D3' });
  // While D3 refuses the turn, the refusal is attributed to the previously selected agent, so the author can't be judged.
  await expect('the reply is authored by Scribe (# addresses it)', r.author.includes(N.scribe), r.author, { defect: 'D3' });
  refusalInfo(r);
});

// ---- 5 ------------------------------------------------------------------------------------------
await step(5, 'Select Relay (pipeline) in the panel, send a task: the pipeline answers with its marker', async () => {
  await openPanel();
  await loc('panelRow', N.relay).click();
  await wait(1200);
  info('To: chip with the pipeline selected', (await loc('floor').innerText().catch(() => '(none)')).trim());
  await sendTyped('Explain in one sentence why the sky is blue.');
  const r = await replyAfterSend(ANY);
  await shot('5-reply', r.el);
  await expect('the reply ends with the pipeline\'s marker', r.text.includes(M.relay), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
  await expect('the reply is authored by Relay', r.author.includes(N.relay), r.author);
});

// ---- 6 ------------------------------------------------------------------------------------------
await step(6, 'Mention a toolkit tool with /toolkit/tool and send: the tool runs and the reply has the marker', async () => {
  const box = loc('composer');
  await box.click(); await box.fill('');
  await box.pressSequentially('/', { delay: 40 });
  await wait(1500);
  const popup = loc('slashToolkits');
  const open = await popup.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  const t1 = open ? (await popup.innerText()).replace(/\s+/g, ' ') : '';
  await shot('6-slash', open ? popup : undefined);
  await expect('/ lists the toolkit of the conversation', t1.includes(N.files), t1 || 'no / list');
  await expect('/ lists the MCP of the conversation', t1.includes(N.wiki), t1 || 'no / list');
  if (open) await popup.getByText(N.files, { exact: true }).first().click();
  const tl = loc('slashTools', N.files);
  await tl.waitFor({ timeout: 15000 }).catch(() => {});
  await poll(() => tl.innerText().catch(() => ''), t => /list_files/.test(t), 15000);
  const toolTxt = ((await tl.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await shot('6-tools');
  await expect('the second phase lists the toolkit\'s tools (list_files)', /list_files/.test(toolTxt), toolTxt.slice(0, 300));
  await tl.getByText('list_files', { exact: true }).first().click().catch(() => {});
  await wait(600);
  const v = await box.inputValue();
  await expect('the message carries /<toolkit>/list_files', v.includes(`/${N.files}/list_files`), v);
  await box.press('ControlOrMeta+End');
  await page.keyboard.insertText(`List the files in the bucket, then say how many there are. Then end with a line that is exactly: ${M.tool}`);
  await box.press('Enter');
  const r = await replyAfterSend(ANY, 150000);
  await shot('6-reply', r.el);
  // NG never answers with the plain model in a chat with agents (menus/chat.mdx), so the selected agent runs the tool.
  await expect('the reply ends with the tool-call marker', r.text.includes(M.tool), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
  const runTxt = ((await r.el.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  info('reply shows the tool call', { mentionsListFiles: /list_files/.test(runTxt), excerpt: runTxt.slice(0, 300) });
});

// ---- 7 ------------------------------------------------------------------------------------------
await step(7, 'Mention the MCP with /: its tools are listed', async () => {
  const box = loc('composer');
  await box.click(); await box.fill('');
  await box.pressSequentially('/', { delay: 40 });
  const popup = loc('slashToolkits');
  await popup.waitFor({ timeout: 10000 }).catch(() => {});
  await popup.getByText(N.wiki, { exact: true }).first().click().catch(() => {});
  const tl = loc('slashTools', N.wiki);
  await tl.waitFor({ timeout: 15000 }).catch(() => {});
  await poll(() => tl.innerText().catch(() => ''), t => WIKI_TOOLS.some(w => t.includes(w)), 20000);
  const toolTxt = ((await tl.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await shot('7-mcp-tools');
  const found = WIKI_TOOLS.filter(t => toolTxt.includes(t));
  await expect('the MCP\'s tools are listed after /<mcp>/', found.length >= 1, `${found.join(', ') || 'none'} · "${toolTxt.slice(0, 250)}"`);
  await box.fill(''); await page.keyboard.press('Escape');
});

// ---- 8 ------------------------------------------------------------------------------------------
await step(8, 'Add Lead and ask in plain language to use Scribe: the sub-agent runs and its marker comes back', async () => {
  await addFromPlus('agents', N.lead);
  await openPanel();
  await loc('panelRow', N.lead).click();
  await wait(1200);
  info('To: chip', (await loc('floor').innerText().catch(() => '(none)')).trim());
  await sendTyped('Use the Scribe agent to write a two-line poem about a harbour.');
  const r = await replyAfterSend(ANY, 180000);
  await shot('8-reply', r.el);
  await expect('the reply is authored by Lead', r.author.includes(N.lead), r.author);
  await expect('the reply carries Scribe\'s marker (the sub-agent ran)', r.text.includes(M.scribe), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
  const all = ((await r.el.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  const nested = await loc('nestedAgent', N.scribe).isVisible().catch(() => false);
  await expect('the reply shows the sub-agent call (Called saved … Scribe)', nested || all.includes(N.scribe), all.slice(0, 300), { defect: 'D3' });
});

// ---- 9 ------------------------------------------------------------------------------------------
await step(9, 'Address Scribe with @: the Participants list offers the agents, the pick is addressed and Scribe answers', async () => {
  const box = loc('composer');
  await box.click(); await box.fill('');
  await box.pressSequentially(`@${N.scribe.slice(0, 9)}`, { delay: 40 });
  const list = loc('atList');
  const shown = await list.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  const listTxt = shown ? (await list.innerText()).replace(/\s+/g, ' ') : '';
  await shot('9-at', shown ? list : undefined);
  await expect('@ lists the conversation\'s agents (Scribe among them)', shown && listTxt.includes(N.scribe), listTxt || 'no @ list');
  if (shown) await list.getByText(N.scribe, { exact: true }).first().click();
  await wait(600);
  const v = await box.inputValue();
  await expect('the pick inserts @Scribe into the message', v.includes(`@${N.scribe}`), v);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText('Write a two-line rhyme about the wind.');
  await box.press('Enter');
  const r = await replyAfterSend(ANY);
  await shot('9-reply', r.el);
  await expect('the reply ends with Scribe\'s marker', r.text.includes(M.scribe), r.text.slice(-250), { defect: 'D3' });
  await expect('the reply is authored by Scribe (@ addresses it)', r.author.includes(N.scribe), r.author, { defect: 'D3' });
  refusalInfo(r);
});

// ---- 10 -----------------------------------------------------------------------------------------
await step(10, 'Name a skill: + → Skills puts ~ in the message, pick the skill, send: the reply follows the skill', async () => {
  const box = loc('composer');
  await box.click(); await box.fill('');
  await closePlus(); await openPlus();
  const hasRow = await loc('skillsRow').isVisible().catch(() => false);
  await expect('the + menu has a Skills row', hasRow, String(hasRow));
  if (hasRow) await loc('skillsRow').click(); else await box.pressSequentially('~', { delay: 40 });
  await wait(1200);
  await expect('the Skills row puts ~ in the message', (await box.inputValue()).includes('~'), await box.inputValue());
  await page.keyboard.insertText(N.skill.slice(0, 9)); await wait(2000);
  const opt = page.getByRole('button').filter({ hasText: N.skill }).filter({ hasText: 'haiku' }).first();
  const listed = await opt.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  await shot('10-tilde');
  await expect('~ lists the project skill', listed, listed ? N.skill : 'skill not offered');
  if (listed) await opt.click();
  await wait(600);
  const v = await box.inputValue();
  await expect('the pick inserts ~<skill> into the message', v.includes(`~${N.skill}`), v);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText('Write a haiku about the moon.');
  await box.press('Enter');
  const r = await replyAfterSend(/turn cannot start|Ref: QA5-C2K/);
  await shot('10-reply', r.el);
  await expect('the reply follows the skill (ends with the skill\'s marker)', r.text.includes(M.skill), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
});

// ---- 11 -----------------------------------------------------------------------------------------
await step(11, 'Create an agent on the spot: + → Agents → Create Agent, save: it joins the chat, becomes active and answers', async () => {
  await closePlus(); await openPlus();
  const creates = {};
  for (const k of ['agents', 'pipelines', 'toolkits', 'mcps']) {
    await loc('category', k).click(); await loc('submenu').waitFor({ timeout: 10000 }); await wait(500);
    creates[k] = ((await loc('createRow').innerText().catch(() => '')) || '').trim();
  }
  await expect('each + submenu offers Create (Agent, Pipeline, Toolkit, MCP)',
    creates.agents === 'Create Agent' && creates.pipelines === 'Create Pipeline' && creates.toolkits === 'Create Toolkit' && creates.mcps === 'Create MCP',
    JSON.stringify(creates));
  info('Create Skill in the + menu (old app: Skills submenu has "Create Skill"; NG: Skills row is the ~ picker)', 'no Skills submenu');
  await loc('category', 'agents').click(); await loc('submenu').waitFor({ timeout: 10000 });
  await loc('createRow').click();
  await loc('editor').waitFor({ timeout: 20000 });
  await shot('11-editor', loc('editor'));
  await page.getByTestId('agent-name-input').fill(N.maker);
  await page.getByTestId('agent-description-input').fill('qa5 J2 created in chat');
  const instr = loc('editor').getByRole('textbox', { name: 'Instructions' }).first();
  await instr.click(); await page.keyboard.insertText(`You are Maker. Answer in one sentence. Then end with a line that is exactly: ${M.maker}`);
  await page.getByTestId('agent-save-button').click();
  await poll(() => loc('editor').isVisible().catch(() => false), v => !v, 30000);
  await wait(1500); await answerShareHistory();
  await openPanel(); await wait(1000);
  const txt = await panelText();
  const to = (await loc('floor').innerText().catch(() => '(none)')).trim();
  await shot('11-created', loc('panel'));
  await expect('the created agent is listed in the Participants panel', txt.includes(N.maker), txt.slice(0, 400));
  await expect('the created agent is the active one (To: chip)', to.includes(N.maker), to, { defect: 'D4' });
  await sendTyped('Who are you?');
  const r = await replyAfterSend(/turn cannot start|Ref: QA5-C2M/);
  await shot('11-reply', r.el);
  await expect('the created agent answers with its marker', r.text.includes(M.maker), r.text.slice(-250), { defect: 'D3' });
  refusalInfo(r);
});

// ---- 12 -----------------------------------------------------------------------------------------
await step(12, 'Create an MCP on the spot: + → MCPs → Create MCP (Remote), load its tools, create: it joins the chat and / lists its tools', async () => {
  await closePlus(); await openPlus();
  await loc('category', 'mcps').click(); await loc('submenu').waitFor({ timeout: 10000 });
  await loc('createRow').click();
  await loc('editor').waitFor({ timeout: 20000 });
  await loc('editor').getByTestId('category-item-card').filter({ hasText: 'Remote MCP' }).first().click();
  await loc('editorField', 'Toolkit Name').waitFor({ timeout: 15000 });
  await loc('editorField', 'Toolkit Name').fill(N.wiki2);
  await loc('editorField', 'URL').fill('https://mcp.deepwiki.com/mcp');
  await page.keyboard.press('Tab'); await wait(1000);
  const lt = loc('editor').getByRole('button', { name: /load tools/i }).first();
  await lt.scrollIntoViewIfNeeded().catch(() => {});
  const ltOn = await lt.isEnabled().catch(() => false);
  await shot('12-form', loc('editor'));
  await expect('Load Tools is enabled once the URL is filled', ltOn, String(ltOn), { defect: 'D5' });
  if (ltOn) await lt.click();
  const ed = async () => ((await loc('editor').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  if (ltOn) await poll(ed, t => WIKI_TOOLS.some(w => t.includes(w)), 45000).catch(() => {});
  const et = await ed();
  await shot('12-tools', loc('editor'));
  await expect('Load Tools lists the MCP\'s tools in the form', WIKI_TOOLS.some(w => et.includes(w)), et.slice(Math.max(0, et.indexOf('TOOLS')), et.indexOf('TOOLS') + 200), { defect: 'D5' });
  await btn('Create', loc('editor')).click();
  await poll(() => loc('editor').isVisible().catch(() => false), v => !v, 30000).catch(() => {});
  await wait(2500);
  // D6: after Create the chat page is replaced by an error boundary ("…reading 'startsWith'").
  const crashed = await page.getByText(/reading 'startsWith'/).first().isVisible().catch(() => false);
  const left = chatId() !== convId;
  await shot('12-after-create');
  await expect('the chat page stays usable after Create (no "Something went wrong")', !crashed, crashed ? 'error boundary: reading startsWith' : 'chat ok', { defect: 'D6' });
  info('the journey chat is still the open one after Create', { same: !left, url: page.url() });
  if (crashed || left) return;   // the rest of the step needs the chat; step 13 reopens it by URL
  await openPanel(); await wait(1000);
  const txt = await panelText();
  await expect('the created MCP is listed in the Participants panel', txt.includes(N.wiki2), txt.slice(0, 500));
  const box = loc('composer');
  await box.click(); await box.fill('');
  await box.pressSequentially('/', { delay: 40 });
  const popup = loc('slashToolkits');
  await popup.waitFor({ timeout: 10000 }).catch(() => {});
  await popup.getByText(N.wiki2, { exact: true }).first().click().catch(() => {});
  const tl = loc('slashTools', N.wiki2);
  await tl.waitFor({ timeout: 15000 }).catch(() => {});
  await poll(() => tl.innerText().catch(() => ''), t => WIKI_TOOLS.some(w => t.includes(w)), 20000).catch(() => {});
  const toolTxt = ((await tl.innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await shot('12-mcp-tools');
  const found = WIKI_TOOLS.filter(t => toolTxt.includes(t));
  await expect('/ lists the tools of the MCP created in the chat', found.length >= 1, `${found.join(', ') || 'none'} · "${toolTxt.slice(0, 250)}"`, { defect: 'D5' });
  await box.fill(''); await page.keyboard.press('Escape');
});

// ---- 13 -----------------------------------------------------------------------------------------
await step(13, 'Reload: every participant and every marked reply is still there', async () => {
  // After Create the app may leave the journey chat for a blank one (run 12111115), so open the journey chat by URL.
  const jUrl = `${BASE}/app/chat/${convId}`;
  if (chatId() === convId) await page.reload({ timeout: 60000 }); else await page.goto(jUrl, { timeout: 60000 });
  await poll(async () => (await loc('composer').isVisible().catch(() => false)) || (await page.getByText(/reading 'startsWith'/).first().isVisible().catch(() => false)), Boolean, 60000).catch(() => {});
  // The error boundary replaces the page only after the participants load (run 12111219: composer first, crash ~5 s later).
  await poll(() => page.getByText(/reading 'startsWith'/).first().isVisible().catch(() => false), Boolean, 15000).catch(() => {});
  const crashed = await page.getByText(/reading 'startsWith'/).first().isVisible().catch(() => false);
  await shot('13-reopen');
  await expect('the reopened chat loads (no "Something went wrong")', !crashed, crashed ? 'error boundary: reading startsWith' : 'chat ok', { defect: 'D6' });
  if (crashed) {
    // Read the rest past D6: remove the MCP created in the chat (the participant that crashes the panel), reload.
    const conv = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${convId}`);
    const bad = ((conv.json && conv.json.participants) || []).find(p => p.entity_name === 'toolkit' && ((p.entity_meta || {}).name === N.wiki2));
    if (bad) await api('DELETE', `/elitea_core/participant/prompt_lib/${PID}/${convId}/${bad.id}`).then(r => info('workaround: removed the crashing MCP participant', r.status));
    await page.reload({ timeout: 60000 });
    await loc('composer').waitFor({ timeout: 60000 });
  }
  await poll(() => answers().count(), n => n >= 8, 30000).catch(() => {});
  await expect('URL still points at the same chat', chatId() === convId, page.url());
  await openPanel(); await wait(1200);
  const txt = await panelText();
  await shot('13-panel', loc('panel'));
  const missing = ['scout', 'scribe', 'lead', 'maker', 'relay', 'files', 'wiki'].filter(k => !txt.includes(N[k]));
  await expect('the panel still lists every participant added before the reload', missing.length === 0, missing.length ? `missing: ${missing.join(', ')}` : 'all 7');
  info('MCP created in the chat still listed (removed by the D6 workaround when the page crashed)', txt.includes(N.wiki2));
  const a = []; const n = await answers().count(); for (let i = 0; i < n; i++) a.push(await answers().nth(i).innerText());
  const lost = Object.entries(M).filter(([, m]) => !a.some(t => t.includes(m))).map(([k]) => k);
  await expect('every marked reply is still in the transcript', lost.length === 0, lost.length ? `missing markers: ${lost.join(', ')}` : `${n} answers, all ${Object.keys(M).length} markers`, { defect: 'D3' });
});
