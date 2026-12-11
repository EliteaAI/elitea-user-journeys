// UJ-PIPELINE-004 — Pause for a human: HITL approve / edit / reject · journey doc journeys/pipeline/UJ-PIPELINE-004-hitl-approve-edit-reject.md · run: ./run.sh UJ-PIPELINE-004
// SPEC j4-hitl-approve-edit-reject — Pause for a human: HITL approve / edit / reject (UJ-PIPELINE-004)
// Journey:  JOURNEYS.md J4 · feature pipelines · written 2026-12-09 by bhargavipatel22
// Repro:    RUN_SESSION=pj3 RUN_PID=20 ./run.sh 4     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4
// Needs:    a project where the QA user can create pipelines, and the model global.anthropic.claude-haiku-5-5
//           (published in project 1); run in the QA user's Private project (id 20) because project 15 gives 403.
// Fixtures: one pipeline created in step 0 with a fresh() name: QA5-pj4-hitl-<stamp>
//             Review (hitl, message "Review: {input}") -> approve: Approved · edit: Edited (edit_state_key reviewer_feedback) · reject: Rejected
//           every branch is an llm node that answers with its own marker `Ref: QA5-<RUN>-<BRANCH>`;
//           the Edited node also repeats the reviewer's text, so the reply proves the edit was captured
// Known:    none yet
// Evidence: evidence/j4-<VERDICT>.webm (whole journey) · evidence/j4-<step>.png (one per step) · evidence/j4.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response.

const M = b => `Ref: QA5-${RUN}-${b}`;
const EDIT_TEXT = `use refund code QA5E${RUN}`;
const llm = (id, branch, task) => `  - id: ${id}
    type: llm
    input: [input, reviewer_feedback]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly two lines and nothing else. Line 1: ${M(branch)}  Line 2: repeat the user text verbatim.'
      task:
        type: variable
        value: ${task}
    output: [messages]
    transition: END
`;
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
${llm('Approved', 'APPROVE', 'input')}${llm('Edited', 'EDIT', 'reviewer_feedback')}${llm('Rejected', 'REJECT', 'input')}`;

const body = name => ({
  name, description: 'QA5 UJ-PIPELINE-004 HITL fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pl;
const dialogs = [];
page.on('dialog', async d => { dialogs.push(`${d.type()}: ${d.message()}`); await d.accept().catch(() => {}); });

// Open the pipeline's own chat and send the input; return once the HITL card is on screen.
async function startRun(text) {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const card = page.getByTestId('chat-hitl-actions').first();
  await card.waitFor({ timeout: 120000 });
  return card;
}

await step(0, 'Seed fixture (API)', async () => {
  pl = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj4-hitl')) });
  await note('fixtures', fixtures);
});

await step(1, 'Open the pipeline: the canvas shows the HITL node and its three routes', async () => {
  await openApp(`pipelines/all/${pl.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  const txt = await page.locator('.react-flow__node').allInnerTexts();
  info('editor opened without edits; leave-page dialogs so far', dialogs.length);
  await expect('canvas shows Review, Approved, Edited, Rejected plus the End node', (await page.locator('.react-flow__node').count()) === 5, txt);
  const review = (await page.locator('.react-flow__node[data-id="Review"]').innerText()).toLowerCase();
  await expect('the Review node is a human-in-the-loop node', /human|hitl/.test(review), review);
  await expect('Review is connected to all three routes (>=3 edges)', (await page.locator('.react-flow__edge').count()) >= 3,
    await page.locator('.react-flow__edge').count());
});

await step(2, 'Run: the pipeline pauses and shows the review message with Approve, Edit and Reject', async () => {
  const card = await startRun('Refund order 1042 for 30 EUR');
  info('leave-page dialogs seen after leaving the editor', dialogs.join(' | ') || 'none');
  await expect('the pause card shows the templated message', (await card.innerText()).includes('Review: Refund order 1042'), (await card.innerText()).slice(0, 200));
  await expect('Approve button is offered', await card.getByTestId('chat-hitl-approve-button').isVisible(), 'approve');
  await expect('Edit button is offered', await card.getByTestId('chat-hitl-edit-button').isVisible(), 'edit');
  await expect('Reject button is offered', await card.getByTestId('chat-hitl-reject-button').isVisible(), 'reject');
  await expect('no branch has answered yet (no marker before the decision)', !(await page.locator('body').innerText()).includes('Ref: QA5-' + RUN), 'paused');
  await shot('2-card', card);
});

await step(3, 'Approve: the Approved branch runs and the run completes', async () => {
  const card = page.getByTestId('chat-hitl-actions').first();
  await card.getByTestId('chat-hitl-approve-button').click();
  const r = await waitReply(new RegExp(M('APPROVE')), 150000);
  await shot('3-reply', await lastMessage());
  await expect('reply carries the Approve marker', r.text.includes(M('APPROVE')), r.text.slice(-200));
  await expect('reply carries no Edit or Reject marker', !r.text.includes(M('EDIT')) && !r.text.includes(M('REJECT')), r.text.slice(-200));
});

await step(4, 'Edit: type feedback, submit, the Edited branch runs with the feedback', async () => {
  const card = await startRun('Refund order 1043 for 55 EUR');
  await card.getByTestId('chat-hitl-edit-button').click();
  const box = page.getByPlaceholder(/Enter your edited message/);
  await box.waitFor({ timeout: 15000 });
  await box.fill(EDIT_TEXT);
  await shot('4-edit-form', card);
  await page.getByRole('button', { name: 'Submit Edit' }).click();
  const r = await waitReply(new RegExp(M('EDIT')), 150000);
  await shot('4-reply', await lastMessage());
  await expect('reply carries the Edit marker', r.text.includes(M('EDIT')), r.text.slice(-250));
  await expect('reply repeats the reviewer text: the edit was captured in reviewer_feedback', r.text.includes(EDIT_TEXT), r.text.slice(-250));
  await expect('reply carries no Approve or Reject marker', !r.text.includes(M('APPROVE')) && !r.text.includes(M('REJECT')), r.text.slice(-250));
});

await step(5, 'Reject: the Rejected branch runs and the run completes', async () => {
  const card = await startRun('Refund order 1044 for 80 EUR');
  await card.getByTestId('chat-hitl-reject-button').click();
  const r = await waitReply(new RegExp(M('REJECT')), 150000);
  await shot('5-reply', await lastMessage());
  await expect('reply carries the Reject marker', r.text.includes(M('REJECT')), r.text.slice(-200));
  await expect('reply carries no Approve or Edit marker', !r.text.includes(M('APPROVE')) && !r.text.includes(M('EDIT')), r.text.slice(-200));
});
