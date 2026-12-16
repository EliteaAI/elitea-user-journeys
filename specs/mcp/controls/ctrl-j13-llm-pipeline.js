// CTRL j13: does a pipeline WITHOUT an MCP run from the NG pipeline page? (isolates INVALID_INPUT of J13: MCP-related or every pipeline)
cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const Y = "state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: Answer\nnodes:\n  - id: Answer\n    type: llm\n    input: [input]\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: fstring\n        value: '{input}'\n      chat_history:\n        type: fixed\n        value: []\n    output: [messages]\n    transition: END\n";
let p;
await step(0, 'ctrl: LLM-only pipeline, same fixture shape as J13', async () => {
  p = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-J13-ctrl'), description: 'QA5 J13 control', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: Y, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: LLM }] } });
  await note('fixtures', fixtures);
});
await step(1, 'ctrl: run it from the pipeline page', async () => {
  await openApp(`pipelines/all/${p.id}`, page.getByRole('button', { name: 'Test Pipeline' })); await wait(2500);
  await page.getByRole('button', { name: 'Test Pipeline' }).click(); await wait(2500);
  await send('Say hello');
  await poll(async () => /Request refused|INVALID_INPUT|hello/i.test((await page.locator('main').innerText()).slice(-500)), Boolean, 60000, 1500); await wait(1500);
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ').slice(-300); await shot('ctrl-run');
  await expect('a pipeline with no MCP runs and answers (no INVALID_INPUT)', !/INVALID_INPUT|Request refused/.test(t), t);
});
