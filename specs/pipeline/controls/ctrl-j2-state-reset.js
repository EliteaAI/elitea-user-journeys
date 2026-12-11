// CONTROL ctrl-j2-state-reset — same UNEDITED pipeline as the dev walk (Bump = counter + 1), run twice in one chat.
// Question: does state (counter) start fresh on every run, or carry over?  Dev showed 2 then 3 (carried over).
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-state-reset
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const M = b => `Ref: QA5-${RUN}-${b}`;
const YAML = `state:
  input:
    type: str
  messages:
    type: list
  topic:
    type: str
  counter:
    type: number
    value: 1
entry_point: Prep
nodes:
  - id: Prep
    type: state_modifier
    template: 'QA5 {{ input|trim|upper }}'
    variables_to_clean: []
    input: [input]
    output: [topic]
    transition: Bump
  - id: Bump
    type: state_modifier
    template: '{{ counter + 1 }}'
    variables_to_clean: []
    input: [counter]
    output: [counter]
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Topic={topic} Count={counter} ${M('PRINT')}'
    transition: Answer
  - id: Answer
    type: llm
    input: [topic, counter]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M('LLM')} topic={topic} count={counter}'
      task:
        type: fstring
        value: '{topic}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const body = { name: fresh('QA5-pj2-state'), description: 'QA5 UJ-PIPELINE-002 state data flow', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
await step(0, 'Seed unedited pipeline', async () => { pl = await fixture('pipeline', { list, create, body }); });
await step(1, 'Run 1 then resume', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send('  hello world ');
  const r = await waitReply(/Ref: QA5-.*PRINT/, 150000);
  info('run1 printer', r.text.slice(-200));
  await expect('run 1 counter is 2 (default 1 + 1)', r.text.includes('Count=2'), r.text.slice(-200));
  await send('continue');
  await waitReply(/-LLM/, 150000);
});
await step(2, 'Run 2 in the same chat', async () => {
  await send('second run');
  const r = await waitReply(/Ref: QA5-.*PRINT/, 150000);
  await shot('2-printer', await lastMessage());
  info('run2 printer', r.text.slice(-200));
  await expect('run 2 counter is 2 again (state reset between runs, TMS 0847)', r.text.includes('Count=2'), r.text.slice(-200));
  await expect('run 2 topic follows the new input', r.text.includes('Topic=QA5 SECOND RUN'), r.text.slice(-200));
});
