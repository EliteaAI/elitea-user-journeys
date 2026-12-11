// UJ-PIPELINE-003 — Branch the flow with Router and Decision nodes · journey doc journeys/pipeline/UJ-PIPELINE-003-router-decision.md · run: ./run.sh UJ-PIPELINE-003
// SPEC j3-router-decision — Branch the flow with Router and Decision nodes (UJ-PIPELINE-003)
// Journey:  JOURNEYS.md J3 · feature pipelines · written 2026-12-09 by bhargavipatel22
// Repro:    RUN_SESSION=pj3 RUN_PID=20 ./run.sh 3     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
// Needs:    a project where the QA user can create pipelines, and the model global.anthropic.claude-haiku-5-5
//           (published in project 1); dev run used the QA user's Private project (id 20) because project 15 gave 403.
// Fixtures: two pipelines created in step 0 with fresh() names:
//             QA5-pj3-router-<stamp>   Router on the text of `input`: contains "refund" -> Refund, else -> General
//             QA5-pj3-decision-<stamp> Decision (LLM picks): billing topics -> Billing, anything else -> Support
//           every branch is an llm node that must answer with its own marker `Ref: QA5-<RUN>-<BRANCH>`
// Known:    none yet
// Evidence: evidence/j3-<VERDICT>.webm (whole journey) · evidence/j3-<step>.png (one per step) · evidence/j3.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response.

const M = b => `Ref: QA5-${RUN}-${b}`;
const llmNode = (id, branch) => `  - id: ${id}
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M(branch)}'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
const HEAD = `state:
  input:
    type: str
  messages:
    type: list
`;
const ROUTER_YAML = `${HEAD}entry_point: Route
nodes:
  - id: Route
    type: router
    input: [input]
    condition: |
      {% if 'refund' in input|lower %}
      Refund
      {% else %}
      General
      {% endif %}
    routes:
      - Refund
      - General
    default_output: General
${llmNode('Refund', 'REFUND')}${llmNode('General', 'GENERAL')}`;
const DECISION_YAML = `${HEAD}entry_point: Pick
nodes:
  - id: Pick
    type: decision
    input: [input]
    description: |
      Choose the next step from the user's message.
      Billing: anything about invoices, payments, charges, prices or money.
      Support: anything else (passwords, bugs, how-to questions).
    nodes:
      - Billing
      - Support
    default_output: Support
${llmNode('Billing', 'BILLING')}${llmNode('Support', 'SUPPORT')}`;

const body = (name, yaml) => ({
  name, description: 'QA5 UJ-PIPELINE-003 branching fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let router, decision;

// Open the pipeline's own chat, send one message, return the finished reply text.
async function runInChat(pl, text, marker, shotName) {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const r = await waitReply(/Ref: QA5-/, 150000);
  await shot(shotName, await lastMessage());
  return r.text;
}

await step(0, 'Seed fixtures (API)', async () => {
  router = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj3-router'), ROUTER_YAML) });
  decision = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj3-decision'), DECISION_YAML) });
  await note('fixtures', fixtures);
});

await step(1, 'Open the Router pipeline: the canvas shows the router and both branches', async () => {
  await openApp(`pipelines/all/${router.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await expect('canvas shows Route, Refund, General plus the End node', (await page.locator('.react-flow__node').count()) === 4,
    await page.locator('.react-flow__node').allInnerTexts());
  await expect('the Route node is a Router', (await page.locator('.react-flow__node[data-id="Route"]').innerText()).toLowerCase().includes('router'),
    await page.locator('.react-flow__node[data-id="Route"]').innerText());
  await expect('Route is connected to both branches (>=2 edges)', (await page.locator('.react-flow__edge').count()) >= 2,
    await page.locator('.react-flow__edge').count());
});

await step(2, 'Router: input containing "refund" takes only the Refund branch', async () => {
  const t = await runInChat(router, 'I want a refund for my order', 'REFUND', '2-reply');
  await expect('reply carries the Refund marker', t.includes(M('REFUND')), t.slice(-200));
  await expect('reply does not carry the General marker', !t.includes(M('GENERAL')), t.slice(-200));
});

await step(3, 'Router: any other input takes the default General branch', async () => {
  const t = await runInChat(router, 'What are your opening hours?', 'GENERAL', '3-reply');
  await expect('reply carries the General marker', t.includes(M('GENERAL')), t.slice(-200));
  await expect('reply does not carry the Refund marker', !t.includes(M('REFUND')), t.slice(-200));
});

await step(4, 'Open the Decision pipeline: the canvas shows the decision and both branches', async () => {
  await openApp(`pipelines/all/${decision.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await expect('canvas shows Pick, Billing, Support plus the End node', (await page.locator('.react-flow__node').count()) === 4,
    await page.locator('.react-flow__node').allInnerTexts());
  await expect('the Pick node is a Decision', (await page.locator('.react-flow__node[data-id="Pick"]').innerText()).toLowerCase().includes('decision'),
    await page.locator('.react-flow__node[data-id="Pick"]').innerText());
  await expect('Pick is connected to both branches (>=2 edges)', (await page.locator('.react-flow__edge').count()) >= 2,
    await page.locator('.react-flow__edge').count());
});

await step(5, 'Decision: a billing question is routed to Billing', async () => {
  const t = await runInChat(decision, 'I was charged twice on my invoice this month', 'BILLING', '5-reply');
  await expect('reply carries the Billing marker', t.includes(M('BILLING')), t.slice(-200));
  await expect('reply does not carry the Support marker', !t.includes(M('SUPPORT')), t.slice(-200));
});

await step(6, 'Decision: any other question is routed to Support', async () => {
  const t = await runInChat(decision, 'How do I reset my password?', 'SUPPORT', '6-reply');
  await expect('reply carries the Support marker', t.includes(M('SUPPORT')), t.slice(-200));
  await expect('reply does not carry the Billing marker', !t.includes(M('BILLING')), t.slice(-200));
});

