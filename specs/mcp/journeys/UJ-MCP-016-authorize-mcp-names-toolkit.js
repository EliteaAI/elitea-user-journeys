// UJ-MCP-016 — An agent asks me to authorize an MCP and names the right toolkit · journey doc journeys/mcp/UJ-MCP-016-authorize-mcp-names-toolkit.md · run: ./run.sh UJ-MCP-016
// SPEC j9-authorize-mcp-names-toolkit — the agent / chat asks me to authorize an MCP and names the right toolkit
// Journey:  JOURNEYS.md J9 (UJ-MCP-016) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 9            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
// Needs:    a writable project with the model global.anthropic.claude-haiku-5-5 and the secret git_secret
// Fixtures: step 0, over the API, fresh() names: 2 OAuth MCP toolkits (GitHub Copilot URL, client id Ov23li9kUc0pwGujNoxh,
//           secret git_secret), agent one (MCP 1), agent multi (MCP 1+2), nested agent (MCP 1), orchestrator (nested attached)
// Channel:  UI (agent editor chat panel and the Chat page); fixtures over the API. The GitHub authorise click is NOT part of
//           this spec (manual step): 2744-2748 all run with the MCP NOT authorised.
// Known:    #3959 (steps 1,2: no Log in button on the MCP row in Tools; dev has one), #3949 (step 1: details Scopes show only offline_access, dev lists the GitHub scopes),
//           #3960 (step 2: agent with 2 OAuth MCPs answers MODEL_RESPONSE_INVALID, dev shows the card), #3960 (steps 4,5: nested agent refused DELEGATION_GRANT_MISSING until approved, dev shows the card at once)
// Not run:  Local MCP and Preconfigured MCP halves of 2744/2745 (no Local MCP client set up yet)
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json

const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1, temperature: 0.5, max_tokens: 512 };
const INS = 'You are a test agent. When the user asks about GitHub, always call a tool of your attached MCP toolkit first. Never answer from memory.';
let mcp1, mcp2, one, multi, nested, orch;

var L = {
  testAgent: () => page.getByTestId('chat-message-input').first(),   // NG: the agent chat panel is always open (dev: Test Agent button)
  toolsLogin: () => page.getByRole('button', { name: /^Log in$/i }),
};

const mkMcp = (name, d) => fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
  body: { type: 'mcp', name, description: d, settings: { url: 'https://api.githubcopilot.com/mcp', timeout: 300, cache_ttl: 300, ssl_verify: true,
    enable_caching: true, selected_tools: [], client_id: 'Ov23li9kUc0pwGujNoxh', client_secret: '{{secret.git_secret}}' } } });
const mkAgent = (name, d, ins) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
  body: { name, description: d, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: ins, llm_settings: LLM }] } });
const vid = a => +a.versions[0].id;
const attachMcp = (m, a) => api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${m.id}`, { entity_id: +a.id, entity_version_id: vid(a), entity_type: 'agent', has_relation: true });
const card = () => page.getByText('Toolkit Authorization Required').last();
const cardText = async () => (await card().locator('xpath=ancestor::*[.//button[normalize-space()="Authorize"]][1]').innerText().catch(() => '')).replace(/\s+/g, ' ');
const nestedAsk = async () => {
  await send('Use the nested agent to get my GitHub repositories');
  await poll(async () => (await card().isVisible().catch(() => false)) || (await page.getByText('Delegation refused').last().isVisible().catch(() => false)), Boolean, 120000, 1000);
  await wait(1000);
  const refused = await page.getByText('Delegation refused').last().isVisible().catch(() => false);
  await expect('the nested agent is not refused for a missing delegation approval (dev shows the card at once)', !refused, refused ? 'Delegation refused / DELEGATION_GRANT_MISSING' : 'no refusal', { defect: '#3960' });
  if (refused) {   // remedy in the product: Review delegation → Approve, then ask again
    await page.getByText('Review delegation').last().click();
    await btn('Approve', page.getByRole('dialog')).click(); await wait(2500);
    await send('Use the nested agent to get my GitHub repositories');
    await poll(() => card().isVisible().catch(() => false), Boolean, 120000, 1000); await wait(1000);
  }
};
const agentChat = async (a, msg) => {
  await openApp(`agents/all/${a.id}?name=${encodeURIComponent(a.name)}`, loc('testAgent'));
  await send(msg);
  await poll(() => card().isVisible().catch(() => false), Boolean, 90000, 1000);
  await wait(1500);
};

await step(0, 'Seed fixtures (API): 2 OAuth MCPs, agent with 1 MCP, agent with 2 MCPs, nested agent and orchestrator', async () => {
  mcp1 = await mkMcp(fresh('QA5-J9-gh-one'), 'QA5 J9 GitHub Copilot MCP (OAuth) one');
  mcp2 = await mkMcp(fresh('QA5-J9-gh-two'), 'QA5 J9 GitHub Copilot MCP (OAuth) two');
  one = await mkAgent(fresh('QA5-J9-agent-one'), 'QA5 J9 agent with one OAuth MCP', INS);
  multi = await mkAgent(fresh('QA5-J9-agent-multi'), 'QA5 J9 agent with two OAuth MCPs', INS);
  nested = await mkAgent(fresh('QA5-J9-nested'), 'QA5 J9 nested agent with an OAuth MCP', INS);
  orch = await mkAgent(fresh('QA5-J9-orch'), 'QA5 J9 orchestrator', `You orchestrate. For anything about GitHub, call the nested agent ${nested.name} and relay its answer verbatim.`);
  await attachMcp(mcp1, one); await attachMcp(mcp1, multi); await attachMcp(mcp2, multi); await attachMcp(mcp1, nested);
  await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${nested.id}/${vid(nested)}`, { application_id: +orch.id, version_id: vid(orch), has_relation: true });
  await note('fixtures', fixtures);
});

await step(1, '2744: agent with one unauthorized Remote MCP: Tools shows Log in; chat names the toolkit', async () => {
  await openApp(`agents/all/${one.id}?name=${encodeURIComponent(one.name)}`, loc('testAgent'));
  await expect('the MCP is listed in Tools', await page.getByText(mcp1.name).first().isVisible(), mcp1.name);
  await expect('it has a Log in button (not authorised)', await loc('toolsLogin').count() > 0, 'Log in buttons=' + await loc('toolsLogin').count(), { defect: '#3959' });
  await shot('1-tools');
    await send('Get my GitHub repositories');
  await poll(() => card().isVisible().catch(() => false), Boolean, 90000, 1000); await wait(1500);
  const t = await cardText(); await note('2744-card', { t });
  await shot('1-card');
  await expect('a "Toolkit Authorization Required" card appears', t.length > 0, t.slice(0, 200));
  await expect('the card names the toolkit', t.includes(mcp1.name), t.slice(0, 200));
  await expect('the card has Authorize and Skip', /Authorize/.test(t) && /Skip/.test(t), t.slice(-80));
  await expect('the card has an "Authorization details" panel', /Authorization details/.test(t), t.slice(0, 200));
  await page.getByText('Authorization details').last().click(); await wait(800);
  const d = await cardText(); await shot('1-details');
  await expect('details show the toolkit server', /(^|\s)https:\/\/api\.githubcopilot\.com\/mcp(\/|\s|$)/.test(d), d.slice(0, 300));
  await expect('details show the authorization server', /github\.com\/login\/oauth/.test(d), d.slice(0, 300));
  await expect('details show the scopes', /Scopes/.test(d) && /read:user/.test(d), d.slice(0, 300), { defect: '#3949' });
  info('Local MCP and Preconfigured MCP halves of 2744 (steps 6-7)', 'NOT RUN: Local MCP client not set up yet');
});

await step(2, '2745: agent with 2 unauthorized MCPs: each message names its own toolkit', async () => {
  await openApp(`agents/all/${multi.id}?name=${encodeURIComponent(multi.name)}`, loc('testAgent'));
  await expect('both MCPs are listed with Log in', await loc('toolsLogin').count() >= 2, 'Log in buttons=' + await loc('toolsLogin').count(), { defect: '#3959' });
  await shot('2-tools');
    await send('Get my GitHub repositories');
  await poll(() => card().isVisible().catch(() => false), Boolean, 45000, 1000); await wait(1500);
  const t = await cardText(); await note('2745-card', { t }); await shot('2-card');
  await expect('the card names one of the agent\'s MCPs', t.includes(mcp1.name) || t.includes(mcp2.name), t.slice(0, 200) || (await page.getByTestId('chat-message-item').last().innerText()).replace(/\s+/g, ' ').slice(0, 200), { defect: '#3960' });
  await expect('the card does not name an MCP the agent does not have', !/QA5-J9-gh-(one|two)/.test(t.replace(mcp1.name, '').replace(mcp2.name, '')), t.slice(0, 200));
  info('2745 second/third MCP prompts (steps 6-9): a second prompt cannot be aimed at a named MCP here: both MCPs hit the same server; third is a Local MCP', 'NOT RUN for the 3rd (Local MCP)');
});

await step(3, '2746: agent added in the Chat page: the card names the toolkit', async () => {
  await newChat();
  await pick('#' + one.name.slice(0, 14), one.name);
  await send('Get my GitHub repositories');
  await poll(() => card().isVisible().catch(() => false), Boolean, 90000, 1000); await wait(1500);
  const t = await cardText(); await note('2746-card', { t }); await shot('3-card');
  await expect('chat shows the Authorization card', t.length > 0, t.slice(0, 200));
  await expect('chat card names the toolkit', t.includes(mcp1.name), t.slice(0, 200));
  await expect('chat card is readable: has Authorize and Skip', /Authorize/.test(t) && /Skip/.test(t), t.slice(-80));
});

await step(4, '2747: nested agent called from the orchestrator on the Agent page: the card names the nested MCP', async () => {
  await openApp(`agents/all/${orch.id}?name=${encodeURIComponent(orch.name)}`, loc('testAgent'));
  await expect('the nested agent is listed in Tools', await page.getByText(nested.name).first().isVisible(), nested.name);
    await nestedAsk();
  const t = await cardText(); await note('2747-card', { t }); await shot('4-card');
  await expect('the card appears for the nested agent\'s MCP', t.length > 0, t.slice(0, 200));
  await expect('the card names the nested agent\'s toolkit', t.includes(mcp1.name), t.slice(0, 200));
});

await step(5, '2748: orchestrator added in the Chat page: the card names the nested MCP', async () => {
  await newChat();
  await pick('#' + orch.name.slice(0, 14), orch.name);
  await nestedAsk();
  const t = await cardText(); await note('2748-card', { t }); await shot('5-card');
  await expect('chat shows the Authorization card for the nested MCP', t.length > 0, t.slice(0, 200));
  await expect('chat card names the nested agent\'s toolkit', t.includes(mcp1.name), t.slice(0, 200));
});
