// CONTROL ctrl-j2-filters — State modifier Jinja filters (length, default, from_json, split_by_words, upper) and an
// f-string that references an UNDECLARED variable ({nope}). Same YAML on dev via notes/pj2-old-seed3.py.
// Repro: RUN_SESSION=pj2 RUN_PID=20 ./run.sh ctrl-j2-filters
await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === "beforeunload" ? undefined : a(t, ...r)); });
const M = b => `Ref: QA5-${RUN}-${b}`;
const YAML = `state:
  input:
    type: str
  messages:
    type: list
  n:
    type: number
  words:
    type: str
  js:
    type: str
  dflt:
    type: str
entry_point: Calc
nodes:
  - id: Calc
    type: state_modifier
    template: '{{ input|length }}'
    variables_to_clean: []
    input: [input]
    output: [n]
    transition: Words
  - id: Words
    type: state_modifier
    template: '{{ input|split_by_words(2) }}'
    variables_to_clean: []
    input: [input]
    output: [words]
    transition: Json
  - id: Json
    type: state_modifier
    template: '{{ ("{\\"k\\": \\"v1\\"}"|from_json).k }}'
    variables_to_clean: []
    input: [input]
    output: [js]
    transition: Dflt
  - id: Dflt
    type: state_modifier
    template: '{{ dflt|default("FALLBACK", true) }}'
    variables_to_clean: []
    input: [dflt]
    output: [dflt]
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'n={n} words={words} js={js} dflt={dflt} nope={nope} ${M('F')}'
    transition: END
`;
const body = { name: fresh('QA5-pj2-filters'), description: 'QA5 UJ-PIPELINE-002 jinja filters', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] };
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
await step(0, 'Seed filters pipeline', async () => { pl = await fixture('pipeline', { list, create, body }); });
await step(1, 'Open: four State modifiers and a Printer', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await wait(1200);
  await expect('canvas has 5 nodes plus End', (await page.locator('.react-flow__node').count()) === 6, await page.locator('.react-flow__node').allInnerTexts());
});
await step(2, 'Chat: filters are applied; an undeclared {nope} is reported or left visible', async () => {
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send('one two three four');
  const r = await poll(lastReply, x => !x.user && x.done, 120000);
  await shot('2-result', await lastMessage());
  info('reply', r.text.slice(-400));
  await expect('length filter: n=18', /n=18\b/.test(r.text), r.text.slice(-300));
  await expect('from_json filter: js=v1', r.text.includes('js=v1'), r.text.slice(-300));
  await expect('default filter: dflt=FALLBACK', r.text.includes('dflt=FALLBACK'), r.text.slice(-300));
  await expect('split_by_words filter produced a value', /words=\S/.test(r.text) && !/words=\s/.test(r.text), r.text.slice(-300));
  await expect('undeclared {nope} does not crash the run (reply present)', r.text.length > 0, r.text.slice(-300));
});
