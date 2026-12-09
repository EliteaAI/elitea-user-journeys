// CTRL ctrl-pipeline-direct — control for UJ-AGENT-002 step 7 (D2): does the summarizer pipeline answer when run
// on its own, outside the parent agent? Same YAML and marker as the J2 fixture.
// Repro: ./run.sh ctrl-pipeline-direct · a fresh pipeline every run (fresh()).
page.on('dialog', d => d.accept().catch(() => {}));
const PIPE = `Ref: DLG-PIPE-${RUN}`;
let p;

await step(0, 'Seed the same summarizer pipeline (API)', async () => {
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: say\nnodes:\n  - id: say\n    type: printer\n    input_mapping:\n      printer:\n        type: fixed\n        value: "Summary ready. ${PIPE}"\n    transition: END\n`;
  p = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-ctrl-summarizer'), description: 'QA5 control: the J2 summarizer run directly.', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  await note('fixtures', fixtures);
});

await step(1, 'Open the pipeline and send a message in its own test chat', async () => {
  await openApp(`pipelines/all/${p.id}`, page.getByTestId('chat-message-input').first(), 90000);
  await send('Summarize: "The launch has three phases: beta, GA and review."');
  const r = await waitReply(/Ref: DLG-PIPE-|unavailable|failed|error/i, 180000).catch(() => null) || await lastReply();
  await shot('1-reply', await lastMessage());
  await expect('the pipeline run on its own prints its marker', r.text.includes(PIPE), r.text.slice(-400));
});
