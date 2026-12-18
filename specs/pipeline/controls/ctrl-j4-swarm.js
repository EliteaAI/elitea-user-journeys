// SPEC ctrl-j4-swarm — HITL pipeline used as a tool by a Swarm Mode agent: 1363-1367 (UJ-PIPELINE-004)
// Known: D5 = #2020 (closed as fixed 12-17): the Swarm agent turn is refused with the generic text
// Repro: RUN_SESSION=pj4 RUN_PID=20 ./run.sh ctrl-j4-swarm
const M = b => `Ref: QA5-${RUN}-${b}`;
const YAML = `state:
  input:
    type: str
  reviewer_feedback:
    type: str
  messages:
    type: list
entry_point: Review
nodes:
  - id: Review
    type: hitl
    input: [input]
    user_message:
      type: fstring
      value: 'Review: {input}'
    routes:
      approve: Approved
      edit: Edited
      reject: Rejected
    edit_state_key: reviewer_feedback
  - id: Approved
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${M('APPROVE')}'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
  - id: Edited
    type: llm
    input: [reviewer_feedback]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${M('EDIT')}'
      task:
        type: variable
        value: reviewer_feedback
    output: [messages]
    transition: END
  - id: Rejected
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${M('REJECT')}'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pipe, agent;
await step(0, 'Seed a HITL pipeline and a Swarm agent that has it as a tool (API)', async () => {
  pipe = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj4-swarm-pipe'), description: 'QA5 UJ-PIPELINE-004 swarm', type: 'interface',
    versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }] } });
  agent = await fixture('agent', { list, create, body: { name: fresh('QA5-pj4-swarm-agent'), description: 'QA5 UJ-PIPELINE-004 swarm agent', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a reviewer assistant. When the user gives you a document or a request to review, always call the attached pipeline tool with that text as input, then report what it returned.',
      conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: ['swarm'] }, llm_settings: MODEL }] } });
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: 'QA5_pj4_review_pipeline', settings: { variables: [], application_id: Number(pipe.id), application_version_id: Number(pipe.versions[0].id) } });
  const link = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json?.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versions[0].id), entity_type: 'agent', has_relation: true });
  info('tool create / link status', [t.status, link.status]);
  await note('fixtures', fixtures);
});
await step(1, '1363-1367: chat with the Swarm agent; the pipeline pauses at HITL with three buttons; Approve resumes it', async () => {
  await chatWithAgent(agent.id);
  await send('Please review this document: Refund order 3001 for 20 EUR');
  const card = page.getByTestId('chat-hitl-actions').first();
  await card.waitFor({ timeout: 150000 }).catch(() => {});
  if (!(await card.count())) {
    const det = page.getByText('Details for support').last();
    if (await det.count()) { await det.click().catch(() => {}); await wait(800); }
    info('#2020 refusal text and support details', (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).slice(0, 900));
  }
  await shot('1-paused');
  await expect('the Swarm agent run pauses at the HITL node with a card (dev does; NG: #2020 refusal)', (await card.count()) > 0, (await page.locator('main').innerText()).slice(-300), { defect: 'D5' });
  if ((await card.count()) > 0) {
    await expect('Approve is offered', await card.getByTestId('chat-hitl-approve-button').isVisible(), 'approve');
    await expect('Edit is offered', await card.getByTestId('chat-hitl-edit-button').isVisible(), 'edit');
    await expect('Reject is offered', await card.getByTestId('chat-hitl-reject-button').isVisible(), 'reject');
    await card.getByTestId('chat-hitl-approve-button').click();
    const ok = await poll(async () => (await page.locator('main').innerText()).includes(M('APPROVE')), v => v, 150000, 2000);
    await shot('1-after-approve');
    await expect('after Approve the pipeline reply carries the Approve marker', ok === true, (await page.locator('main').innerText()).slice(-300));
  }
});
