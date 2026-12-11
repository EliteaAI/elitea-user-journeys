// CONTROL ctrl-j2-clean-printer — extra J2 coverage: Printer value types (fixed / variable / fstring), State modifier
// `variables_to_clean`, state default value. Same fixture on dev (project 375) via notes/pj2-old-seed2.py.
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-clean-printer
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const M = b => `Ref: QA5-${RUN}-${b}`;
const YAML = `state:
  input:
    type: str
  messages:
    type: list
  topic:
    type: str
  scratch:
    type: str
    value: KEEP
entry_point: Prep
nodes:
  - id: Prep
    type: state_modifier
    template: 'QA5 {{ input|trim|upper }}'
    variables_to_clean: [scratch]
    input: [input]
    output: [topic]
    transition: ShowF
  - id: ShowF
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'FSTR scratch=[{scratch}] topic={topic} ${M('P1')}'
    transition: ShowV
  - id: ShowV
    type: printer
    input_mapping:
      printer:
        type: variable
        value: topic
    transition: ShowX
  - id: ShowX
    type: printer
    input_mapping:
      printer:
        type: fixed
        value: 'FIXED literal {topic} ${M('P3')}'
    transition: END
`;
const body = { name: fresh('QA5-pj2-clean'), description: 'QA5 UJ-PIPELINE-002 printer types + variables_to_clean', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
await step(0, 'Seed printer-types pipeline', async () => { pl = await fixture('pipeline', { list, create, body }); });
await step(1, 'Open: three Printers and a State modifier on the canvas', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await wait(1200);
  await expect('canvas has Prep, ShowF, ShowV, ShowX and End', (await page.locator('.react-flow__node').count()) === 5, await page.locator('.react-flow__node').allInnerTexts());
  await page.locator('.react-flow__node[data-id="Prep"]').click();
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 20000 });
  const t = await page.getByTestId('pipeline-node-panel').innerText();
  await shot('1-prep', page.getByTestId('pipeline-node-panel'));
  info('Prep panel text', t.replace(/\n+/g, ' | ').slice(0, 300));
  await expect('Variables to clean shows scratch', /scratch/.test(t), t.slice(0, 300));
  await page.getByRole('button', { name: 'Close node panel' }).click();
  await page.locator('.react-flow__node[data-id="ShowV"]').click();
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 20000 });
  const tv = await page.getByTestId('pipeline-node-panel').innerText();
  await shot('1-showv', page.getByTestId('pipeline-node-panel'));
  await expect('ShowV panel shows type Variable', /Variable/.test(tv), tv.replace(/\n+/g, ' | ').slice(0, 300));
  await page.getByRole('button', { name: 'Close node panel' }).click();
});
await step(2, 'Chat: f-string Printer shows the cleaned state variable as empty', async () => {
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(' alpha beta ');
  const r = await waitReply(/-P1/, 150000);
  await shot('2-fstr', await lastMessage());
  await expect('topic upper-cased and trimmed', r.text.includes('topic=QA5 ALPHA BETA'), r.text.slice(-200));
  await expect('scratch (default KEEP) was cleaned by the State modifier: scratch=[]', r.text.includes('scratch=[]'), r.text.slice(-200));
});
await step(3, 'Resume: Printer of type Variable prints the raw state value', async () => {
  await send('next');
  await poll(async () => (await lastReply()).text, t => /QA5 ALPHA BETA/.test(t) && !/FSTR/.test(t), 90000);
  const r = await lastReply();
  await shot('3-variable', await lastMessage());
  await expect('variable Printer shows QA5 ALPHA BETA', r.text.includes('QA5 ALPHA BETA'), r.text.slice(-200));
});
await step(4, 'Resume: Printer of type Fixed prints the literal text, braces untouched', async () => {
  await send('next');
  const r = await waitReply(/-P3/, 90000);
  await shot('4-fixed', await lastMessage());
  await expect('fixed Printer prints literal {topic} (no substitution)', r.text.includes('FIXED literal {topic}'), r.text.slice(-200));
});
