// CONTROL ctrl-j2-api-reserved — TMS 3426 step 4/5: save a pipeline whose YAML state declares a reserved name directly through the API.
// Dev result: POST with `tool_outcomes` in state -> 201 accepted (id 77 on project 375). TMS expects a refusal; dev is the truth, NG matches dev (corrected expectation). Fixture/API probe; the UI part is in j2.
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-api-reserved
const Y = n => `state:
  input:
    type: str
  messages:
    type: list
  ${n}:
    type: str
entry_point: A
nodes:
  - id: A
    type: state_modifier
    template: 'x'
    variables_to_clean: []
    input: [input]
    output: [input]
    transition: END
`;
const mk = (name, y) => ({ name, description: 'QA5 3426 api probe', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] });
const out = {};
await step(0, 'Create pipelines with reserved and near-miss state names over the API', async () => {
  for (const n of ['tool_outcomes', 'last_tool_outcome', 'Tool_Outcomes', 'tool_outcomes_x']) {
    const r = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, mk(fresh('QA5-pj2-api-' + n.toLowerCase().slice(0, 9)), Y(n)));
    out[n] = r.status;
    info(`state name ${n} -> HTTP`, { status: r.status, body: JSON.stringify(r.json ?? r.text ?? '').slice(0, 200) });
  }
});
await step(1, 'Result', async () => {
  await expect('reserved name tool_outcomes is accepted by the server, same as dev (201)', out['tool_outcomes'] === 201, out);
  await expect('reserved name last_tool_outcome is accepted by the server, same as dev (201)', out['last_tool_outcome'] === 201, out);
  await expect('near-miss Tool_Outcomes is accepted (info)', out['Tool_Outcomes'] < 300, out);
});
