// CONTROL ctrl-j2-subgraph — TMS 2443: sub-pipeline shares state with the parent through an Agent node.
// Dev: parent Init sets state_1; child Bump state_2 1 -> 11; parent Show prints state_1=from-parent state_2=11; Run details timeline: Init, one collapsed child entry, Show.
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-subgraph
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const CH = `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Bump
nodes:
  - id: Bump
    type: state_modifier
    template: '{{ state_2 + 10 }}'
    variables_to_clean: []
    input: [state_2]
    output: [state_2]
    transition: Say
  - id: Say
    type: llm
    input: [state_1, state_2]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: Ref: QA5-${RUN}-CHILD s1={state_1} s2={state_2}'
      task:
        type: fstring
        value: 'go'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const PA = tool => `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Init
nodes:
  - id: Init
    type: state_modifier
    template: 'from-parent'
    variables_to_clean: []
    input: [input]
    output: [state_1]
    transition: CallChild
  - id: CallChild
    type: agent
    input: [input, state_1, state_2]
    output: [messages]
    tool: ${tool}
    input_mapping:
      task:
        type: fstring
        value: 'run child'
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Parent after child: state_1={state_1} state_2={state_2} Ref: QA5-${RUN}-PARENT'
    transition: END
`;
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const mk = (n, y) => ({ name: n, description: 'QA5 2443', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }] });
let child, parent;
await step(0, 'Seed child and parent pipelines and link the child as a tool of the parent', async () => {
  child = await fixture('pipeline', { list, create, body: mk(fresh('QA5-pj2-child'), CH) });
  parent = await fixture('pipeline', { list, create, body: mk(fresh('QA5-pj2-parent'), PA(child.name)) });
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: child.name, settings: { variables: [], application_id: Number(child.id), application_version_id: Number(child.versions[0].id) } });
  const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json?.id}`, { entity_id: Number(parent.id), entity_version_id: Number(parent.versions[0].id), entity_type: 'agent', has_relation: true });
  info('link', { tool: t.status, patch: r.status });
});
await step(1, 'Run the parent in the editor chat: parent state_1 reaches the child, child state_2 comes back', async () => {
  await openApp(`pipelines/all/${parent.id}`, page.locator('.react-flow__node').first());
  const ex = page.getByRole('button', { name: 'Expand the chat panel' }); if (await ex.count()) { await ex.click(); await wait(1500); }
  await composer().waitFor({ timeout: 20000 });
  await send('start');
  const r = await waitReply(/-PARENT/, 180000);
  info('printer text', r.text.slice(-300));
  await expect('parent sees its own state_1 unchanged', r.text.includes('state_1=from-parent'), r.text.slice(-300));
  await expect('parent sees state_2 changed by the child (11), as on dev', r.text.includes('state_2=11'), r.text.slice(-300));
  await wait(3000);
});
await step(2, 'Run details: parent timeline shows Init, ONE collapsed child entry, Show', async () => {
  await page.getByText(/Run \d+ details/).first().click(); await wait(2500);
  const p = page.getByTestId('pipeline-run-details-panel');
  const t = await p.innerText();
  info('details', t.replace(/\n+/g, ' | ').slice(0, 700));
  await shot('2-details', p);
  await expect('timeline has Init', t.includes('Init'), t.slice(0, 300));
  await expect('timeline has the child entry', t.includes(child.name), t.slice(0, 300));
  await expect('timeline has Show', t.includes('Show'), t.slice(0, 300));
  const buttons = await page.locator('[data-testid^="pipeline-run-details-timeline-step-"]').count();
  info('timeline step buttons', buttons);
  await expect('exactly 3 top-level timeline steps (child collapsed)', buttons === 3, buttons);
});
