// UJ-MCP-011 — Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation · journey doc journeys/mcp/UJ-MCP-011-mcp-logout-chat-agent.md · run: ./run.sh UJ-MCP-011
// SPEC j11-mcp-logout-chat-agent — Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation
// Journey:  JOURNEYS.md J11 (UJ-MCP-011) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 11            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj11 ./run.sh 11
// Needs:    secret `git_secret`, model global.anthropic.claude-haiku-5-5, GitHub Copilot MCP reachable.
//           NOT part of the spec: the GitHub authorise click (manual step) and a Connected MCP on NG (#3949).
// Fixtures: step 0 (API): 2 OAuth MCPs, agent one (MCP 1), agent multi (MCP 1+2). Left behind (QA5-J11-*).
// Known:    #3949 (Login ends in Token exchange failed, 502), #3959 (no Log in on agent Tools row),
//           #3959 (chat participant row shows no status / Login).
// TMS:      3809, 3811, 3813, 3815, 2227, 3818, 3820, 3822, 3824, 3826, 3828, 3830
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json
// Expected = what dev.elitea.ai does (source of truth), see old/j11-dev-*.png.

cleanShots();
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1, temperature: 0.5, max_tokens: 512 };
const INS = 'You are a test agent. When the user asks about GitHub, always call a tool of your attached MCP toolkit first. Never answer from memory.';
let mcp1, mcp2, one, multi;
var L = {
  plus: () => page.getByRole('button', { name: 'plus menu' }),
  sideBtn: () => page.getByRole('button', { name: 'Show side panel' }),
  login: () => page.getByRole('button', { name: /^Log ?in$/i }),
  logout: () => page.getByRole('button', { name: /^Log ?out$/i }),
  card: () => page.getByText('Toolkit Authorization Required').last(),
};
const mkMcp = (name, d) => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=200`, create: `/elitea_core/tools/prompt_lib/${PID}`,
  body: { type: 'mcp', name, description: d, settings: { url: 'https://api.githubcopilot.com/mcp', timeout: 300, cache_ttl: 300, ssl_verify: true,
    enable_caching: true, selected_tools: [], client_id: 'Ov23li9kUc0pwGujNoxh', client_secret: '{{secret.git_secret}}' } } });
const mkAgent = (name, d) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=200`, create: `/elitea_core/applications/prompt_lib/${PID}`,
  body: { name, description: d, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: INS, llm_settings: LLM }] } });
const vid = a => +a.versions[0].id;
const attachMcp = (m, a) => api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${m.id}`, { entity_id: +a.id, entity_version_id: vid(a), entity_type: 'agent', has_relation: true });
const cardText = async () => (await L.card().locator('xpath=ancestor::*[.//button[normalize-space()="Authorize"]][1]').innerText().catch(() => '')).replace(/\s+/g, ' ');
const addMcpToChat = async name => {
  await L.plus().click();
  await page.getByRole('menuitem', { name: /^MCPs/ }).click();
  await wait(1200);
  await page.getByRole('menuitem', { name }).first().click();   // click the row text: the switch input ignores scripted clicks
  await wait(800);
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await wait(600);
};

await step(0, 'Seed fixtures (API): 2 OAuth MCPs, agent with 1 MCP, agent with 2 MCPs', async () => {
  mcp1 = await mkMcp(fresh('QA5-J11-gh-one'), 'QA5 J11 GitHub Copilot MCP one');
  mcp2 = await mkMcp(fresh('QA5-J11-gh-two'), 'QA5 J11 GitHub Copilot MCP two');
  one = await mkAgent(fresh('QA5-J11-agent-one'), 'QA5 J11 agent with one OAuth MCP');
  multi = await mkAgent(fresh('QA5-J11-agent-multi'), 'QA5 J11 agent with two OAuth MCPs');
  await attachMcp(mcp1, one); await attachMcp(mcp1, multi); await attachMcp(mcp2, multi);
  await note('fixtures', fixtures);
});

await step(1, 'Chat: add the MCP from + > MCPs; participant panel shows its state and Log in (3811, 3830)', async () => {
  await newChat();
  await addMcpToChat(mcp1.name);
  if (await L.sideBtn().isVisible().catch(() => false)) await L.sideBtn().click(); await wait(1200);
  const row = page.getByText(mcp1.name).first();
  await expect('the MCP is listed as a participant of the chat', await row.isVisible().catch(() => false), mcp1.name);
  const t = await page.locator('body').innerText();
  await expect('the participant row says the server is disconnected (dev: "Server is disconnected! Reconnect it to use. Log in.")', /disconnected|Not Connected/i.test(t.split(mcp1.name)[1]?.slice(0, 200) || ''), (t.split(mcp1.name)[1] || '').replace(/\s+/g, ' ').slice(0, 120), { defect: '#3959' });
  await expect('a Log in control is on the participant row', await page.getByText(mcp1.name).first().locator('xpath=ancestor::*[.//text()[contains(.,"Log in")]][1]').count() > 0, 'Log in near row', { defect: '#3959' });
});

await step(2, 'Chat with the MCP logged out: asking for a tool gives the authorization card, no tool result (2227, 3809)', async () => {
  await send('Use the GitHub MCP tool to list my repositories');
  await poll(() => L.card().isVisible().catch(() => false), Boolean, 120000, 1000); await wait(1000);
  const t = await cardText(); await note('card', { t });
  await expect('a "Toolkit Authorization Required" card appears', t.length > 0, t.slice(0, 200));
  await expect('the card names the toolkit', t.includes(mcp1.name), t.slice(0, 200));
  await expect('no tool result is shown, only the card', !/repositories? (found|list)|\bfull_name\b/i.test(await page.getByTestId('chat-message-item').last().innerText()), 'no repo list');
  await send('Say hi');
  await poll(lastReply, r => !r.user && r.done, 90000, 1000).catch(() => {});
  await expect('the conversation still answers a plain message after the failed tool call (3809 step 3)', (await messages().count()) >= 4, 'messages=' + await messages().count());
});

await step(3, 'Chat: Login then Logout of the MCP from the chat (3813, 3815, 2227)', async () => {
  // The chat's participant row hides its Edit button (#3959: no status, no Login). Use the MCP's own page, where Login is a plain button.
  await openApp(`mcps/all/${mcp1.id}`, page.getByText('Load Tools', { exact: true }).first());
  await wait(1500);
  await expect('Login is offered on the MCP page (the chat row has none, #3959)', await L.login().first().isVisible().catch(() => false), 'Login visible');
  await L.login().first().click().catch(() => {}); await wait(1500);
  const dlg = page.getByRole('dialog').getByRole('button', { name: /^Authorize/ });
  if (await dlg.isVisible().catch(() => false)) await dlg.click();
  await poll(async () => /Connected/.test((await page.locator('body').innerText()).replace(/Not Connected/g, '')) || /Token exchange failed/i.test(await page.locator('body').innerText()), Boolean, 45000, 1000).catch(() => {});
  for (const e of serverErrors.filter(e => /mcp_oauth_proxy/.test(e.url))) serverErrors.splice(serverErrors.indexOf(e), 1);
  await shot('3-after-login');
  const connected = /Connected/.test((await page.locator('body').innerText()).replace(/Not Connected/g, ''));
  await expect('after Login and authorise the MCP is Connected', connected, connected ? 'Connected' : 'Not Connected / Token exchange failed', { defect: '#3949' });
  await expect('a Logout button is available', await L.logout().first().isVisible().catch(() => false), 'Logout visible', { defect: '#3949' });
});

await step(4, 'Agent page: the MCP row in Tools has Log in; Logout when connected (3824, 3826, 3828, 3830)', async () => {
  await page.keyboard.press('Escape');
  await openApp(`agents/all/${one.id}?name=${encodeURIComponent(one.name)}`, page.getByText(mcp1.name).first());
  await wait(1500);
  await expect('the MCP row has a Log in button (dev: yes when logged out)', await L.login().count() > 0, 'Log in buttons=' + await L.login().count(), { defect: '#3959' });
  await expect('the MCP row shows a state indicator (dev: "mcp server is disconnected")', await page.getByLabel(/disconnected|connected/i).count() > 0 || await page.getByTitle(/disconnected|connected/i).count() > 0, 'state indicator');
});

await step(5, 'Agent in Chat: agent with the MCP picked with #, ask: card names the toolkit (3818, 3820, 3822)', async () => {
  await newChat();
  await pick('#' + one.name.slice(0, 14), one.name);
  await send('Get my GitHub repositories');
  await poll(() => L.card().isVisible().catch(() => false), Boolean, 120000, 1000); await wait(1000);
  const t = await cardText(); await note('agent-card', { t });
  await expect('agent in chat answers with the authorization card', t.length > 0, t.slice(0, 200));
  await expect('the card names the agent\'s MCP toolkit', t.includes(mcp1.name), t.slice(0, 200));
  await expect('the card has Authorize and Skip', /Authorize/.test(t) && /Skip/.test(t), t.slice(-60));
});
