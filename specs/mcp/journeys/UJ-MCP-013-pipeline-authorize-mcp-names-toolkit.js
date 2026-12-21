// UJ-MCP-013 — A pipeline run asks me to authorize an MCP and names it · journey doc journeys/mcp/UJ-MCP-013-pipeline-authorize-mcp-names-toolkit.md · run: ./run.sh UJ-MCP-013
// SPEC j13-pipeline-authorize-mcp-names-toolkit — a pipeline run asks me to authorize an MCP and names it (UJ-MCP-013)
// Journey:  JOURNEYS.md J13 (UJ-MCP-013) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    RUN_SESSION=pj13 ./run.sh 13      (./envcheck.sh first: the browser session must be logged in)
// Needs:    model global.anthropic.claude-haiku-5-5 and the secret git_secret in the project
// Fixtures: step 0 (API, fresh names): OAuth MCP (GitHub Copilot), pipeline with an MCP node (MCP attached), agent with the MCP,
//           inner pipeline (agent node -> agent), outer pipeline (agent node -> inner pipeline)
// Channel:  UI for every check; fixtures over the API. The GitHub authorise click is NOT part of this spec (manual step): all MCPs unauthorised.
// Known:    #3960 (steps 1,2: unauthorised OAuth MCP node refused PIPELINE_NODE_TYPE_NOT_AVAILABLE), #3959 (step 1: no Log in), #3960 (steps 3,4: Delegation refused). (fixture YAML has no top-level `name:` line; control ctrl-j13-llm-pipeline)
// TMS:      2749 steps 1-5 -> step 1, 6-11 -> step 2, 12-17 -> step 3, 18-23 -> step 4; NO CASE FILE (e) authorise then resume -> step 5 (NOT RUN)
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json
// Expected = dev.elitea.ai (old/j13-dev-*.png).

cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1, temperature: 0.5, max_tokens: 512 };
let mcp, pipe, agent, inner, outer;
var L = {
  testPipeline: () => page.getByRole('button', { name: 'Test Pipeline' }),
  composer: () => page.getByTestId('chat-message-input').first(),
};
const app = (name, type, at, ins) => fixture(type === 'agent' ? 'agent' : 'pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
  body: { name, description: 'QA5 J13 fixture', type: type === 'pipeline' ? 'interface' : type, versions: [{ name: 'base', agent_type: at, instructions: ins, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: LLM }] } });
const vid = a => +a.versions[0].id;
const yamlMcp = tk => `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: MCP_1\nnodes:\n  - id: MCP_1\n    type: mcp\n    input: [input]\n    output: [messages]\n    structured_output: false\n    toolkit_name: ${tk}\n    tool: get_me\n    input_mapping: {}\n    transition: END\n`;
const yamlAgent = (child, name) => `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: Agent_1\nnodes:\n  - id: Agent_1\n    type: agent\n    input: [input]\n    output: [messages]\n    input_mapping:\n      task:\n        type: fstring\n        value: "{input}"\n      chat_history:\n        type: fixed\n        value: []\n    tool: ${child}\n    transition: END\n`;
const card = () => page.getByText('Toolkit Authorization Required').last();
const cardText = async () => (await card().locator('xpath=ancestor::*[.//button[normalize-space()="Authorize"]][1]').innerText().catch(() => '')).replace(/\s+/g, ' ');
const lastReply = async () => (await page.locator('main').innerText()).replace(/\s+/g, ' ');
const ask = async msg => {
  await send(msg);
  await poll(async () => (await card().isVisible().catch(() => false)) || /Exception|error occurred|MODEL_RESPONSE_INVALID|Delegation refused|Request refused|INVALID_INPUT/i.test((await lastReply()).slice(-400)), Boolean, 120000, 1500);
  await wait(1500);
};
const testPanel = async p => {
  await openApp(`pipelines/all/${p.id}`, loc('testPipeline')); await wait(2500);
  await loc('testPipeline').click(); await wait(2500);
};

await step(0, 'Seed fixtures (API): OAuth MCP, pipeline with an MCP node, agent with the MCP, nested pipelines', async () => {
  mcp = await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-J13-gh'), description: 'QA5 J13 GitHub Copilot MCP (OAuth)', settings: { url: 'https://api.githubcopilot.com/mcp', timeout: 300, cache_ttl: 300, ssl_verify: true,
      enable_caching: true, selected_tools: [], client_id: 'Ov23li9kUc0pwGujNoxh', client_secret: '{{secret.git_secret}}' } } });
  pipe = await app(fresh('QA5-J13-pipe'), 'pipeline', 'pipeline', yamlMcp(mcp.name));
  agent = await app(fresh('QA5-J13-agent'), 'agent', 'openai', 'You are a test agent. For GitHub questions always call a tool of your MCP toolkit first.');
  const att = (a) => api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${mcp.id}`, { entity_id: +a.id, entity_version_id: vid(a), entity_type: 'agent', has_relation: true });
  await att(pipe); await att(agent);
  inner = await app(fresh('QA5-J13-inner'), 'pipeline', 'pipeline', yamlAgent(agent.name, 'QA5 J13 inner'));
  await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${agent.id}/${vid(agent)}`, { application_id: +inner.id, version_id: vid(inner), has_relation: true });
  outer = await app(fresh('QA5-J13-outer'), 'pipeline', 'pipeline', yamlAgent(inner.name, 'QA5 J13 outer'));
  await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${inner.id}/${vid(inner)}`, { application_id: +outer.id, version_id: vid(outer), has_relation: true });
  await note('fixtures', fixtures);
});

await step(1, '2749 steps 1-5: pipeline page: MCP shows Log in; chat names the toolkit', async () => {
  await testPanel(pipe);
  const t0 = (await lastReply());
  await expect('TOOLS lists the MCP', t0.includes(mcp.name), mcp.name);
  await expect('the MCP shows a Log in button (not authorised)', await page.getByRole('button', { name: /^Log in$/i }).count() > 0, 'Log in buttons=' + await page.getByRole('button', { name: /^Log in$/i }).count(), { defect: '#3959' });
  await shot('1-tools');
  await ask('Get my GitHub repositories');
  const t = await cardText(); await note('card-pipe', { t }); await shot('1-card');
  await expect('the pipeline answers with an authorization card', t.length > 0, (await lastReply()).slice(-250), { defect: '#3960' });
  await expect('the card names the toolkit', t.includes(mcp.name), t.slice(0, 220), { defect: '#3960' });
  await expect('the card has Authorize, Skip and Authorization details', /Authorize/.test(t) && /Skip/.test(t) && /Authorization details/.test(t), t.slice(-100), { defect: '#3960' });
  await expect('the run step names the MCP authorize call', new RegExp(mcp.name + '.*mcp_authorize').test(await lastReply()), (await lastReply()).slice(-300), { defect: '#3960' });
});

await step(2, '2749 steps 6-11: the same pipeline from the Chat page', async () => {
  await newChat();
  await pick('#' + pipe.name.slice(0, 14), pipe.name);
  await ask('Run pipeline to get GitHub data');
  const t = await cardText(); await note('card-chat', { t }); await shot('2-card');
  await expect('the chat shows an authorization card', t.length > 0, (await lastReply()).slice(-250), { defect: '#3960' });
  await expect('the card names the toolkit', t.includes(mcp.name), t.slice(0, 220), { defect: '#3960' });
  await expect('the card is readable: Authorize and Skip', /Authorize/.test(t) && /Skip/.test(t), t.slice(-100), { defect: '#3960' });
});

await step(3, '2749 steps 12-17: nested pipeline on the pipeline page', async () => {
  await testPanel(outer);
  await ask('Run the main workflow: get my GitHub repositories');
  const t = await cardText(); const all = await lastReply(); await note('card-nested', { t, tail: all.slice(-400) }); await shot('3-card');
  await expect('an authorization card appears for the nested agent\'s MCP', t.length > 0, all.slice(-300), { defect: '#3960' });
  await expect('the card names the toolkit', t.includes(mcp.name), t.slice(0, 220), { defect: '#3960' });
  await expect('the nested context is clear: the run shows inner pipeline > agent', all.includes(inner.name) && all.includes(agent.name), all.slice(-400), { defect: '#3960' });
});

await step(4, '2749 steps 18-23: nested pipeline from the Chat page', async () => {
  await newChat();
  await pick('#' + outer.name.slice(0, 14), outer.name);
  await ask('Run the main workflow: get my GitHub repositories');
  const t = await cardText(); const all = await lastReply(); await note('card-nested-chat', { t, tail: all.slice(-400) }); await shot('4-card');
  await expect('the chat shows an authorization card for the nested MCP', t.length > 0, all.slice(-300), { defect: '#3960' });
  await expect('the card names the toolkit', t.includes(mcp.name), t.slice(0, 220), { defect: '#3960' });
  await expect('the nested context is clear: the run shows inner pipeline > agent', all.includes(inner.name) && all.includes(agent.name), all.slice(-400), { defect: '#3960' });
});

await step(5, 'NO CASE FILE (e): authorise, then the pipeline resumes and the MCP tool runs', async () => {
  info('authorise then resume', 'NOT RUN: needs a manual GitHub authorise click');
});
