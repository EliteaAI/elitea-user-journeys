// CONTROL ctrl-j2-clear — TMS 0840: State modifier clears `messages`; NodeB starts with empty history.
// Dev: Run details for Clear: messages Before = 2 items, After = []. Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-clear
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const YAML = `state:
  input:
    type: str
  messages:
    type: list
  issue_details:
    type: str
  normalized_issue:
    type: str
  triage_summary:
    type: str
entry_point: NodeA
nodes:
  - id: NodeA
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: Ref: QA5-12101900-A'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: Clear
  - id: Clear
    type: state_modifier
    template: '{{ messages }}'
    variables_to_clean: [messages]
    input: [messages]
    output: [normalized_issue]
    transition: NodeB
  - id: NodeB
    type: llm
    input: [messages]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: Ref: QA5-12101900-B'
      task:
        type: fstring
        value: 'History size check. Earlier replies visible to you: {messages}. Message count: {messages|length}'
      chat_history:
        type: variable
        value: messages
    output: [messages]
    transition: END
`;
const body = { name: fresh('QA5-pj2-clearmsg'), description: 'QA5 0840 clear messages', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
await step(0, 'Seed pipeline NodeA -> Clear (variables_to_clean messages) -> NodeB', async () => { pl = await fixture('pipeline', { list, create, body }); });
await step(1, 'Run in the editor chat', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await page.getByRole('button', { name: 'Expand the chat panel' }).click(); await wait(1500);
  await composer().waitFor({ timeout: 20000 });
  await send('start');
  const r = await waitReply(/QA5-12101900-B/, 150000);
  await expect('NodeB replied after Clear', r.text.includes('QA5-12101900-B'), r.text.slice(-200));
  await wait(3000);
});
await step(2, 'Run details: Clear step shows messages Before with items and After empty', async () => {
  await page.getByText(/Run \d+ details/).first().click(); await wait(2500);
  const dlg = page.getByRole('dialog').first();
  const t = await dlg.innerText();
  info('details', t.replace(/\n+/g, ' | ').slice(0, 600));
  await shot('2-details');
  await expect('timeline lists NodeA, Clear and NodeB', ['NodeA', 'Clear', 'NodeB'].every(n => t.includes(n)), t.slice(0, 300));
  const bb = await dlg.getByText('Clear', { exact: true }).first().boundingBox();
  await page.mouse.click(bb.x + bb.width / 2 + 28, bb.y + 42); await wait(1000);
  info('timeline step after click', (await dlg.innerText()).split('\n').slice(0,6).join(' | '));
  const msg = dlg.getByText('MESSAGES', { exact: true }).first();
  await msg.click().catch(() => {}); await wait(1000);
  await shot('2-clear-step');
  const t2 = (await dlg.innerText()).replace(/\n+/g, ' | ');
  info('clear step text', t2.slice(0, 900));
  await expect('messages After is empty []', /(After|Final state)[^]*\[\]/.test(t2), t2.slice(0, 900));
});
