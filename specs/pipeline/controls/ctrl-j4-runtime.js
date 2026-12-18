// SPEC ctrl-j4-runtime — HITL TMS cases that run in chat: 1342, 1343, 1346, 1347, 1348, 1357, 1360 (UJ-PIPELINE-004)
// Repro:    RUN_SESSION=pj4 RUN_PID=20 ./run.sh ctrl-j4-runtime
// Needs:    a project where the QA user can create pipelines + model global.anthropic.claude-haiku-5-5 (project 1)
// Fixtures: four pipelines (fresh names): two (Approve+Reject only), rej (Reject only), fixed (fixed USER MESSAGE), multi (2 HITL in a row)
// Known:    D5 = #2020 (closed as fixed 12-17): the resume after the second HITL pause is refused with the generic text; D1 = #3544 (closed): no run details / paused bar while a HITL node waits; dev shows both
const M = b => `Ref: QA5-${RUN}-${b}`;
const llm = (id, b) => `  - id: ${id}
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${M(b)}'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
const HEAD = `state:
  input:
    type: str
  reviewer_feedback:
    type: str
  messages:
    type: list
`;
const hitl = (id, msg, routes, mtype = 'fstring') => `  - id: ${id}
    type: hitl
    input: [input]
    user_message:
      type: ${mtype}
      value: '${msg}'
    routes:
${Object.entries(routes).map(([k, v]) => `      ${k}: ${v}`).join('\n')}
`;
const Y_TWO = `${HEAD}entry_point: Review
nodes:
${hitl('Review', 'Review: {input}', { approve: 'Approved', reject: 'Rejected' })}${llm('Approved', 'APPROVE')}${llm('Rejected', 'REJECT')}`;
const Y_REJ = `${HEAD}entry_point: Review
nodes:
${hitl('Review', 'Review: {input}', { reject: 'Rejected' })}${llm('Rejected', 'REJECT')}`;
const Y_FIXED = `${HEAD}entry_point: Review
nodes:
${hitl('Review', 'Please approve or reject this content.', { approve: 'Approved', reject: 'Rejected' }, 'fixed')}${llm('Approved', 'APPROVE')}${llm('Rejected', 'REJECT')}`;
const Y_MULTI = `${HEAD}entry_point: First
nodes:
${hitl('First', 'First review checkpoint', { approve: 'Second', reject: 'Rejected1' }, 'fixed')}${hitl('Second', 'Second review checkpoint', { approve: 'Approved2', reject: 'Rejected2' }, 'fixed')}${llm('Rejected1', 'REJECT1')}${llm('Approved2', 'APPROVE2')}${llm('Rejected2', 'REJECT2')}`;

const body = (name, y) => ({
  name, description: 'QA5 UJ-PIPELINE-004 TMS fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let two, rej, fixd, multi;
const cardEl = () => page.getByTestId('chat-hitl-actions').first();
const btn = (card, k) => card.getByTestId(`chat-hitl-${k}-button`);

async function startRun(pl, text) {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const card = cardEl();
  await card.waitFor({ timeout: 120000 });
  return card;
}

await step(0, 'Seed four HITL pipelines (API)', async () => {
  two = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj4-two'), Y_TWO) });
  rej = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj4-rej'), Y_REJ) });
  fixd = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj4-fixed'), Y_FIXED) });
  multi = await fixture('pipeline', { list, create, body: body(fresh('QA5-pj4-multi'), Y_MULTI) });
  await note('fixtures', fixtures);
});

await step(1, '1342 + 1347: Approve and Reject routes only; the message shows the input, Edit is not offered', async () => {
  let card = await startRun(two, 'Test document');
  const txt = await card.innerText();
  await expect('USER MESSAGE shows the f-string with the input filled in', txt.includes('Review: Test document'), txt.slice(0, 200));
  await expect('no raw template braces in the message', !/[{}]/.test(txt), txt.slice(0, 200));
  await expect('Approve is offered', await btn(card, 'approve').isVisible(), 'approve');
  await expect('Reject is offered', await btn(card, 'reject').isVisible(), 'reject');
  await expect('Edit is absent or disabled', (await btn(card, 'edit').count()) === 0 || !(await btn(card, 'edit').isEnabled()), `edit buttons: ${await btn(card, 'edit').count()}`);
  await shot('1-card', card);
  await btn(card, 'approve').click();
  const r = await waitReply(new RegExp(M('APPROVE')), 150000);
  await expect('Approve runs the Approved node only', r.text.includes(M('APPROVE')) && !r.text.includes(M('REJECT')), r.text.slice(-160));
  card = await startRun(two, 'Test document 2');
  await btn(card, 'reject').click();
  const r2 = await waitReply(new RegExp(M('REJECT')), 150000);
  await shot('1-reject-reply', await lastMessage());
  await expect('Reject runs the Rejected node only', r2.text.includes(M('REJECT')) && !r2.text.includes(M('APPROVE')), r2.text.slice(-160));
});

await step(2, '1343: Reject route only', async () => {
  const card = await startRun(rej, 'Reject only run');
  await expect('Approve is absent or disabled', (await btn(card, 'approve').count()) === 0 || !(await btn(card, 'approve').isEnabled()), `approve buttons: ${await btn(card, 'approve').count()}`);
  await expect('Edit is absent or disabled', (await btn(card, 'edit').count()) === 0 || !(await btn(card, 'edit').isEnabled()), `edit buttons: ${await btn(card, 'edit').count()}`);
  await expect('Reject is offered', await btn(card, 'reject').isVisible(), 'reject');
  await shot('2-card', card);
  await btn(card, 'reject').click();
  const r = await waitReply(new RegExp(M('REJECT')), 150000);
  await shot('2-reply', await lastMessage());
  await expect('Reject runs the Rejected node and the run completes', r.text.includes(M('REJECT')), r.text.slice(-160));
});

await step(3, '1346: the pause survives a browser refresh', async () => {
  let card = await startRun(two, 'Refresh me');
  const url = page.url();
  info('chat url before refresh', url);
  await page.reload();
  await wait(2500);
  card = cardEl();
  await card.waitFor({ timeout: 60000 }).catch(() => {});
  await shot('3-after-refresh');
  await expect('after the refresh the paused message is still shown', (await card.count()) > 0 && (await card.innerText()).includes('Review: Refresh me'), (await page.locator('main').innerText()).slice(0, 300));
  await expect('after the refresh Approve is still offered', (await card.count()) > 0 && await btn(card, 'approve').isVisible(), 'approve');
  if ((await card.count()) > 0) {
    await btn(card, 'approve').click();
    const r = await waitReply(new RegExp(M('APPROVE')), 150000);
    await expect('Approve after the refresh runs the Approved node', r.text.includes(M('APPROVE')), r.text.slice(-160));
  }
});

await step(4, '1348: a fixed USER MESSAGE is shown verbatim for different inputs', async () => {
  const FIXED = 'Please approve or reject this content.';
  let card = await startRun(fixd, 'Document A');
  let t = await card.innerText();
  await expect('run 1: message is exactly the fixed text', t.includes(FIXED) && !t.includes('Document A'), t.slice(0, 200));
  await btn(card, 'reject').click();
  await waitReply(new RegExp(M('REJECT')), 150000);
  card = await startRun(fixd, 'Document B');
  t = await card.innerText();
  await shot('4-run2', card);
  await expect('run 2: message is unchanged and has no input in it', t.includes(FIXED) && !t.includes('Document B'), t.slice(0, 200));
  await btn(card, 'reject').click();
  await waitReply(new RegExp(M('REJECT')), 150000);
});

await step(5, '1357: two HITL nodes in sequence pause one after the other', async () => {
  let card = await startRun(multi, 'Two checkpoints');
  await expect('first pause shows the first message', (await card.innerText()).includes('First review checkpoint'), (await card.innerText()).slice(0, 120));
  await shot('5-first', card);
  await btn(card, 'approve').click();
  const second = page.getByTestId('chat-hitl-actions').filter({ hasText: 'Second review checkpoint' }).first();
  await second.waitFor({ timeout: 120000 }).catch(() => {});
  await shot('5-second');
  await expect('second pause shows the second message with fresh buttons', (await second.count()) > 0 && await btn(second, 'reject').isVisible().catch(() => false), 'second card');
  if ((await second.count()) > 0) {
    await btn(second, 'reject').click();
    const r = await waitReply(new RegExp(M('REJECT2')), 150000).catch(async e => {
      const det = page.getByText('Details for support').last();
      if (await det.count()) { await det.click().catch(() => {}); await wait(800); }
      info('#2020 refusal text and support details after the second Reject', (await page.getByTestId('chat-message-item').last().innerText().catch(() => '')).slice(0, 900));
      await shot('5-refusal');
      return { text: (await page.locator('main').innerText()).slice(-400) };
    });
    await shot('5-reply', await lastMessage());
    await expect('Reject on the second node runs its own Rejected branch (dev does; NG refused it on run 1: #2020 generic refusal)', r.text.includes(M('REJECT2')) && !r.text.includes(M('REJECT1')), r.text.slice(-160), { defect: 'D5' });
  }
  const det = page.getByRole('button', { name: 'Execution details' });
  info('Execution details buttons after the run', await det.count());
  if (await det.count()) { await det.first().click(); await wait(1500); await shot('5-details'); info('details text', (await page.getByTestId('chat-message-item').last().innerText()).slice(0, 700)); }
});

await step(6, '1360: while paused, the chat shows the "Pipeline paused" bar and the Run details chip (dev; TMS says In progress + Stop, dev has no Stop button)', async () => {
  const card = await startRun(two, 'Run chip check');
  await wait(1500);
  const body = await page.locator('body').innerText();
  const stop = await page.getByRole('button', { name: /stop/i }).count();
  info('stop-like buttons while paused (dev: 0)', stop);
  info('status words on the page', body.match(/in progress[^\n]{0,30}|needs your input|paused[^\n]{0,40}|running[^\n]{0,20}|run \d+ details/gi));
  await shot('6-paused');
  await expect('a "Pipeline paused" bar is shown while paused (dev: "Pipeline paused - waiting for your input...")', /pipeline paused/i.test(body), (body.match(/in progress|needs your input|paused|running/gi) || []).join(','), { defect: 'D1' });
  await expect('a "Run N details" chip is shown while paused (dev)', /run \d+ details/i.test(body), (body.match(/run \d+ details|needs your input/gi) || []).join(','), { defect: 'D1' });
  await btn(card, 'reject').click();
  await waitReply(new RegExp(M('REJECT')), 150000);
});
