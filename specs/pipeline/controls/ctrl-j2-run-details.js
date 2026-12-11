// CONTROL ctrl-j2-run-details — Run details of a State-modifier/Printer run: timeline steps and per-variable Before/After.
// Dev equivalent: old/j2-old-9-rundetails*.png (Run 2 details: timeline Prep, Bump, Show, Show_reset, Answer; STATES INPUT/MESSAGES/TOPIC/COUNTER Before/After).
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-run-details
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
const body = { name: fresh('QA5-pj2-rd'), description: 'QA5 UJ-PIPELINE-002 run details', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
await step(0, 'Seed pipeline', async () => { pl = await fixture('pipeline', { list, create, body }); });
await step(1, 'Run it in the editor chat panel', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await page.getByRole('button', { name: 'Expand the chat panel' }).click();
  await wait(1500);
  await composer().waitFor({ timeout: 20000 });
  await send('detail probe');
  const r = await waitReply(/-PRINT/, 150000);
  await expect('printer shows topic and counter', r.text.includes('Topic=QA5 DETAIL PROBE') && r.text.includes('Count=2'), r.text.slice(-200));
});
await step(2, 'Run details while paused at the Printer: In progress, timeline up to Bump, STATES Before/After', async () => {
  await page.getByText(/Run \d+ details/).first().click();
  await wait(2500);
  const dlg = page.getByRole('dialog').first();
  await expect('a run-details dialog opens', (await dlg.count()) > 0, await dlg.count());
  const t = await dlg.innerText();
  await shot('2-details-paused');
  info('paused details', t.replace(/\n+/g, ' | ').slice(0, 500));
  await expect('status is In progress while the Printer waits (as on dev)', /In progress/i.test(t), t.slice(0, 200));
  await expect('timeline names Prep and Bump', ['Prep', 'Bump'].every(n => t.includes(n)), t.slice(0, 300));
  await expect('STATES section lists INPUT, MESSAGES, TOPIC and COUNTER', ['INPUT', 'MESSAGES', 'TOPIC', 'COUNTER'].every(n => t.toUpperCase().includes(n)), t.slice(0, 400));
  await page.keyboard.press('Escape'); await wait(600);
});
await step(3, 'Resume; run details after completion: Completed, timeline names Show and Answer', async () => {
  await send('continue');
  await waitReply(/-LLM/, 150000);
  await wait(3000);
  await page.getByText(/Run \d+ details/).first().click();
  await wait(2500);
  const dlg = page.getByRole('dialog').first();
  const t = await dlg.innerText();
  await shot('3-details-done');
  info('final details', t.replace(/\n+/g, ' | ').slice(0, 700));
  await expect('status is Completed after resume', /Completed/i.test(t) && !/In progress/i.test(t), t.slice(0, 200));
  await expect('timeline names Prep, Bump and Answer', ['Prep', 'Bump', 'Answer'].every(n => t.includes(n)), t.slice(0, 400));
  await expect('timeline also names the Printer step Show (dev lists Prep, Bump, Show, Show_reset, Answer)', t.includes('Show'), t.slice(0, 400), { defect: 'D3' });
  info('label difference: dev says "After", NG says "Final state" once the run is completed', /Final state/.test(t));
});
