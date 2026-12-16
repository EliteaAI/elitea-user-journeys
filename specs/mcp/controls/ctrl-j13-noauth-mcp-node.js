// CTRL j13: does an MCP node of the same shape run from the NG pipeline page when the MCP needs NO login (Context7)?
// Isolates PIPELINE_NODE_TYPE_NOT_AVAILABLE of J13 step 1: OAuth-unauthorised MCP only, or every MCP node.
cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
let mcp, p;
const Y = tk => `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: MCP_1\nnodes:\n  - id: MCP_1\n    type: mcp\n    input: [input]\n    output: [messages]\n    structured_output: false\n    toolkit_name: ${tk}\n    tool: resolve-library-id\n    input_mapping:\n      libraryName:\n        type: fixed\n        value: react\n    transition: END\n`;
await step(0, 'ctrl: Context7 MCP (tools selected) + pipeline with an MCP node', async () => {
  mcp = await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-J13-c7'), description: 'QA5 J13 control', settings: { url: 'https://mcp.context7.com/mcp', timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } } });
  p = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-J13-cpipe'), description: 'QA5 J13 control', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: Y(mcp.name), conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: LLM }] } });
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${mcp.id}`, { entity_id: +p.id, entity_version_id: +p.versions[0].id, entity_type: 'agent', has_relation: true });
  await note('fixtures', fixtures);
});
await step(1, 'ctrl: run it from the pipeline page', async () => {
  await openApp(`pipelines/all/${p.id}`, page.getByRole('button', { name: 'Test Pipeline' })); await wait(2500);
  await page.getByRole('button', { name: 'Test Pipeline' }).click(); await wait(2500);
  await send('Look up react');
  await poll(async () => /NOT_AVAILABLE|INVALID_INPUT|Request refused|react/i.test((await page.locator('main').innerText()).slice(-500)), Boolean, 90000, 1500); await wait(2500);
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ').slice(-350); await shot('ctrl-run');
  await expect('a pipeline with a no-auth MCP node runs (no NODE_TYPE_NOT_AVAILABLE / INVALID_INPUT)', !/NOT_AVAILABLE|INVALID_INPUT|Request refused/.test(t), t);
});
