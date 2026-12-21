// UJ-MCP-008 — Use an MCP in an agent and in chat · journey doc journeys/mcp/UJ-MCP-008-use-mcp-in-agent-and-chat.md · run: ./run.sh UJ-MCP-008
// SPEC j8-use-mcp-in-agent-and-chat — Use an MCP in an agent and in chat: attach under Tools, ask, tool is called, nested agent, secret field in chat
// Journey:  JOURNEYS.md J8 (UJ-MCP-008) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 8            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj8 ./run.sh 8
// Needs:    Context7 https://mcp.context7.com/mcp reachable from both apps; model global.anthropic.claude-haiku-5-5
// Fixtures: step 0, over the API, fresh() names: MCPs QA5-J8-ctx / QA5-J8-ctx2 (same URL, so the same tool names), agents
//           QA5-J8-agent (attach target), QA5-J8-sub (has the MCP) and QA5-J8-parent (gets the sub agent in the UI). Left behind.
// Known:    minor-secret-dropdown-labels (step 7 secret dropdown labels), #3959 (step 2 no Log in on the MCP card), minor-subagent-approve-step (step 5 approval dialog), minor-subagent-no-version-selector (step 5 no version selector)
// Status:   recorded run = KNOWN: all four defects reproduce, no other check fails
// TMS:      1950 (steps 1-4, 8) · 1951 (steps 5-6) · 0725 (step 7) · NO CASE FILE: tool call in chat (step 3), tool reply marker (step 3),
//           same-name tools (step 4)
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json
// Expected = what dev.elitea.ai does (source of truth), see old/j8-*.png.

cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));   // "unsaved changes" beforeunload of the create-MCP panel
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1, temperature: 0.5, max_tokens: 512 };
const URL_OK = 'https://mcp.context7.com/mcp';
const ASK = 'Use your Context7 tool resolve-library-id to find the library id of React. Answer in one line.';
let mcp1, mcp2, agent, sub, parent;

var L = {
  addMcp: () => page.getByTestId('agent-add-mcp-button'),
  addAgent: () => page.getByRole('button', { name: 'Agent', exact: true }),
  card: () => page.getByTestId('agent-toolkit-card'),
  del: () => page.getByTestId('agent-toolkit-delete-button'),
  section: () => page.getByTestId('agent-toolkits-section'),
  toolAction: () => page.getByTestId('chat-tool-action'),
  worked: () => page.getByText(/Worked for|Thought for/).first(),
  plus: () => page.getByTestId('plus-menu-button'),
  mcpsItem: () => page.getByRole('menuitem', { name: /MCPs/ }),
  createMcp: () => page.getByText('Create MCP', { exact: true }).first(),
  remoteMcp: () => page.getByText('Remote MCP', { exact: true }),
  secretToggle: () => page.getByRole('button', { name: 'Secret', exact: true }),
};
const sectionText = () => L.section().innerText();
const open = async id => { await openApp(`agents/all/${id}`, L.addMcp()); await wait(2500); };
const mkAgent = (name, instructions) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
  body: { name, description: 'QA5 J8 ' + name, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', llm_settings: LLM, instructions }] } });
const mkMcp = name => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
  body: { type: 'mcp', name, description: 'QA5 J8 fixture', settings: { url: URL_OK, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: ['resolve-library-id', 'query-docs'] } } });
const INS = 'You are a docs helper. For library questions call the Context7 tools. Ref: J8-' + RUN;
async function pickMenu(trigger, name) {   // Tools → + MCP / + Agent: search, then choose the entry
  await trigger().click(); await wait(1200);
  const s = page.getByPlaceholder(/^Search/); if (await s.count()) await s.first().fill(name.slice(0, 20));
  await wait(1200);
  await page.getByRole('menuitem', { name: new RegExp(name.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')) }).first().click({ timeout: 20000 });
  await wait(2500);
}
async function ask(text, rx) {   // in the agent's chat: send, wait for the answer, open the "Worked for" block
  await send(text);
  const r = await waitReply(rx, 150000).catch(() => lastReply());
  await L.worked().click().catch(() => {}); await wait(1200);
  return r;
}
const actions = async () => (await L.toolAction().allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim());

await step(0, 'Seed fixtures (API): two MCPs with the same tools, agents QA5-J8-agent / -sub / -parent', async () => {
  mcp1 = await mkMcp(fresh('QA5-J8-ctx')); mcp2 = await mkMcp(fresh('QA5-J8-ctx2'));
  agent = await mkAgent(fresh('QA5-J8-agent'), INS);
  sub = await mkAgent(fresh('QA5-J8-sub'), INS);
  parent = await mkAgent(fresh('QA5-J8-parent'), 'You delegate library questions to your sub agent and report its answer. Ref: J8-' + RUN);
  const subRow = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${sub.id}`)).json;
  const att = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${mcp1.id}`, { entity_id: Number(sub.id), entity_version_id: Number(subRow.versions[0].id), entity_type: 'agent', has_relation: true });
  info('sub agent gets the MCP over the API', 'HTTP ' + att.status);
  await note('fixtures', fixtures);
});

await step(1, 'Agent editor → Tools: the MCP button opens the list of project MCPs (1950)', async () => {
  await open(agent.id);
  const t = await sectionText();
  await expect('Tools section shows the Toolkit, MCP, Agent and Pipeline buttons', ['Toolkit', 'MCP', 'Agent', 'Pipeline'].every(w => new RegExp('\\b' + w + '\\b').test(t)), t.slice(0, 120));
  await L.addMcp().click(); await wait(1500);
  const menu = (await page.locator('[role=menu]').allInnerTexts()).join('|');
  await expect('the MCP list opens with a search box, a Create new entry and the project MCPs', /Create new/.test(menu) && menu.includes(mcp1.name), menu.slice(0, 160));
  await shot('mcp-menu');
  await page.keyboard.press('Escape'); await wait(500);
});

await step(2, 'Pick the MCP: it shows in the Tools list and is still there after a reload (1950)', async () => {
  await pickMenu(() => L.addMcp(), mcp1.name);
  await expect('the picked MCP appears as a card under Tools', (await sectionText()).includes(mcp1.name), (await sectionText()).slice(0, 160));
  await open(agent.id);
  await expect('after a reload the MCP is still attached', (await sectionText()).includes(mcp1.name), (await sectionText()).slice(0, 160));
  await expect('the MCP card offers a "Log in" action (dev shows it on a not-yet-connected MCP)', /Log in/i.test(await L.card().first().innerText()), (await L.card().first().innerText()).replace(/\n/g, ' | '), { defect: '#3959' });
});

await step(3, 'Ask the agent to use the MCP: the tool is called, the call is marked in the reply (tool call in chat, tool reply marker)', async () => {
  await chatWithAgent(agent.id);
  const r = await ask(ASK, /react/i);
  const a = await actions();
  await expect('the reply answers with a React library id', /react/i.test(r.text) && /\//.test(r.text), r.text.slice(0, 160));
  await expect('the reply shows a tool call marker naming the MCP and resolve-library-id', a.some(x => x.includes(mcp1.name) && /resolve-library-id/.test(x)), JSON.stringify(a));
  await shot('chat-toolcall', await lastMessage());
});

await step(4, 'A second MCP with the same tool names on the same agent: chat still calls a tool and answers (same-name tools)', async () => {
  await open(agent.id);
  await pickMenu(() => L.addMcp(), mcp2.name);
  await expect('both MCPs are attached', (await sectionText()).includes(mcp1.name) && (await sectionText()).includes(mcp2.name), (await sectionText()).slice(0, 200));
  await chatWithAgent(agent.id);
  const r = await ask('Call resolve-library-id for the library name "vue" and tell me the id, one line.', /vue/i);
  const a = await actions();
  await expect('with two MCPs exposing the same tool names the chat answers, no error', /vue/i.test(r.text) && !/error|failed|unable/i.test(r.text.slice(0, 120)), r.text.slice(0, 160));
  await expect('a tool call marker from one of the two MCPs is shown', a.some(x => /QA5-J8-ctx/.test(x) && /resolve-library-id/.test(x)), JSON.stringify(a));
  await shot('same-name', await lastMessage());
});

await step(5, 'Nested agent: attach QA5-J8-sub (which has the MCP) to the parent agent under Tools → Agent (1951)', async () => {
  await open(parent.id);
  await L.addAgent().click(); await wait(1200);
  await page.getByPlaceholder(/^Search/).first().fill(sub.name.slice(0, 20)); await wait(1200);
  await page.getByRole('menuitem', { name: new RegExp(sub.name) }).first().click({ timeout: 20000 }); await wait(2500);
  const appr = page.getByRole('button', { name: 'Approve and attach' });
  const asked = await appr.isVisible().catch(() => false);
  await expect('the sub agent is added at once, with no extra approval step (dev)', !asked, asked ? 'NG shows "What <agent> will be able to use" with Approve and attach' : 'added directly', { defect: 'minor-subagent-approve-step' });
  if (asked) { await shot('approve-dialog'); await appr.click(); await wait(3000); }
  await expect('the sub agent appears under Tools', (await sectionText()).includes(sub.name), (await sectionText()).slice(0, 200));
  await expect('the sub agent card shows a version selector (base), as on dev', /\bbase\b/.test(await sectionText()), (await sectionText()).replace(/\n/g, ' | ').slice(0, 200), { defect: 'minor-subagent-no-version-selector' });
  await open(parent.id);
  await expect('after a reload the sub agent is still attached', (await sectionText()).includes(sub.name), (await sectionText()).slice(0, 200));
});

await step(6, 'Run the parent: it invokes the sub agent and the answer carries the MCP tool result (1951)', async () => {
  await chatWithAgent(parent.id);
  const r = await ask(`Ask your sub agent ${sub.name} to use its Context7 tool resolve-library-id for React and tell me the library id in one line.`, /react/i);
  const a = await actions();
  await expect('the parent answer contains the React library id from the MCP', /\/react/i.test(r.text), r.text.slice(0, 200));
  const msg = await (await lastMessage()).innerText();
  await expect('the reply shows the sub agent being called (dev: a call line naming it; NG: "Called saved <agent>")', a.some(x => x.includes(sub.name)) || msg.includes(sub.name), JSON.stringify(a) + ' | ' + msg.replace(/\n/g, ' ').slice(0, 160));
  await shot('nested-run', await lastMessage());
});

await step(7, 'Chat: + → MCPs → Create MCP → Remote MCP → Client Secret in Secret mode → CREATE shows the new-secret shortcut (0725)', async () => {
  await newChat(); await wait(1000);
  await L.plus().click(); await wait(700);
  await L.mcpsItem().click(); await wait(1200);
  await expect('the MCPs submenu has a Create MCP entry', await L.createMcp().isVisible().catch(() => false), 'submenu');
  await L.createMcp().click(); await wait(1800);
  await L.remoteMcp().click(); await wait(2500);
  const body = await page.locator('body').innerText();
  await expect('the Remote MCP form opens inside the chat page with a Client Secret field', /Client Secret/.test(body) && /Toolkit Name/.test(body), body.slice(-300));
  await L.secretToggle().click(); await wait(800);
  const combo = page.getByRole('combobox').last(); await combo.click(); await wait(1500);
  await shot('secret-dropdown');
  const pop = (await page.locator('[role=listbox]').allInnerTexts()).join('|');
  await expect('the dropdown has a CREATE section whose entry is labelled "New Private Secret" (private project)', /New Private Secret/i.test(pop), pop.replace(/\n/g, ' | ').slice(0, 200), { defect: 'minor-secret-dropdown-labels' });
  await expect('the dropdown has a SAVED SECRETS section listing the project secrets', /SAVED SECRETS/i.test(pop) && /git_secret/.test(pop), pop.replace(/\n/g, ' | ').slice(0, 260));
  const np = page.context().waitForEvent('page', { timeout: 10000 }).catch(() => null);
  await page.getByRole('option', { name: /New (Private|Project) Secret|Create new secret/i }).first().click();
  const tab = await np;
  await expect('Settings → Secrets opens in a new tab with ?createSecret=1', !!tab && /settings\/secrets\?createSecret=1/.test(tab.url()), tab ? tab.url() : 'no new tab');
  await expect('the chat tab stays on the chat page', /\/chat/.test(page.url()) && /Client Secret/.test(await page.locator('body').innerText()), page.url());
  if (tab) { await wait(1500); await tab.close().catch(() => {}); }
  // leave nothing unsaved: an open create form blocks the next navigation with a beforeunload prompt
  await page.keyboard.press('Escape').catch(() => {});
  const disc = page.getByRole('button', { name: 'Discard', exact: true }).first();
  if (await disc.isVisible().catch(() => false)) { await disc.click(); await wait(800); const d2 = page.getByRole('dialog').getByRole('button', { name: /Discard|Yes|Confirm/ }); if (await d2.count()) { await d2.first().click(); await wait(800); } }
  await page.evaluate(() => { window.onbeforeunload = null; }).catch(() => {});
});

await step(8, 'Remove the MCP from the agent: confirm dialog, gone after reload (1950)', async () => {
  await open(agent.id);
  await L.del().first().click(); await wait(1200);
  const dlg = (await page.getByRole('dialog').allInnerTexts()).join('|');
  await expect('a "Remove MCP?" confirm names the MCP', /Remove/.test(dlg) && /QA5-J8-ctx/.test(dlg), dlg.slice(0, 160));
  await shot('remove-confirm');
  await page.getByRole('dialog').getByRole('button', { name: /^Remove$/ }).click(); await wait(2500);
  await open(agent.id);
  const t = await sectionText();
  await expect('after reload one MCP is left (the removed one is gone)', (t.match(/QA5-J8-ctx/g) || []).length === 1, t.slice(0, 200));
});
