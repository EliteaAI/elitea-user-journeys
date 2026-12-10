// CTRL ctrl-d2-llm-pipeline — D2 re-test for UJ-AGENT-002 step 7. The J2 summarizer used a printer node, and a printer
// node always pauses for a user reply ("The pipeline pauses until the user replies"), which an agent caller cannot give.
// Here the summarizer is one LLM node that ends without pausing. Step 1 = control (pipeline on its own), steps 2-3 = the
// J2 path (attach via "+ Pipeline", ask in the parent's test chat). D2 stands only if step 3 still fails.
page.on('dialog', d => d.accept().catch(() => {}));
const PIPE = `Ref: DLG-PIPE-${RUN}`;
let p, orch;
const tools = () => page.getByTestId('agent-toolkits-section');
const addBtn = label => tools().locator('button').filter({ hasText: new RegExp(`^${label}$`) }).first();
const menu = () => page.locator('.MuiMenu-paper, .MuiPopover-paper').last();
const card = name => tools().getByTestId('agent-toolkit-card').filter({ hasText: name }).first();

await step(0, 'Seed an LLM-node summarizer and a parent agent (API)', async () => {
  const yaml = [
    'state:', '  input:', '    type: str', '  messages:', '    type: list',
    'entry_point: summarize', 'nodes:', '  - id: summarize', '    type: llm', '    input: [input, messages]',
    '    output: [messages]', '    structured_output: false', '    input_mapping:',
    '      system:', '        type: fixed',
    `        value: "Summarize the user's text in one sentence. Then end with a line that is exactly: ${PIPE}"`,
    '      task:', '        type: fstring', "        value: '{input}'", '    transition: END', ''].join(String.fromCharCode(10));
  p = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-llm-summarizer'), description: 'QA5 summarizer pipeline: call it to summarize a text.', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  orch = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-orch-d2'), description: 'QA5 D2 re-test parent', type: 'agent', versions: [{ name: 'base', agent_type: 'openai',
      instructions: 'You are an orchestrator. For any summary request, call the summarizer pipeline tool and report its result word for word, including any Ref line.' }] } });
  await note('fixtures', fixtures);
});

await step(1, 'Control: run the LLM summarizer on its own → it prints the marker and does not pause', async () => {
  await openApp(`pipelines/all/${p.id}`, page.getByTestId('chat-message-input').first(), 90000);
  await send('Summarize: "The launch has three phases: beta, GA and review."');
  const r = await waitReply(/Ref: DLG-PIPE-|unavailable|failed|error/i, 180000).catch(() => null) || await lastReply();
  await shot('1-reply', await lastMessage());
  await expect('the pipeline on its own prints its marker', r.text.includes(PIPE), r.text.slice(-400));
  await expect('the pipeline does not pause for a user reply', !/How to proceed|resume the pipeline/i.test(r.text), r.text.slice(-200));
});

await step(2, 'Parent → Tools → Pipeline → pick the LLM summarizer', async () => {
  await openApp(`agents/all/${orch.id}`, tools());
  const b = addBtn('Pipeline');
  await poll(() => b.isEnabled().catch(() => false), Boolean, 15000, 500);
  await b.click();
  await menu().waitFor({ timeout: 15000 });
  const search = menu().getByPlaceholder(/Search pipelines/i);
  if (await search.count()) await search.fill(p.name);
  await wait(1500);
  await menu().getByText(p.name, { exact: true }).first().click();
  const dlg = page.getByTestId('delegation-review-dialog');
  if (await dlg.waitFor({ timeout: 4000 }).then(() => true, () => false))
    await dlg.getByRole('button', { name: /Approve and attach|Attach without approving|Request approval/ }).first().click();
  await card(p.name).waitFor({ timeout: 20000 }).catch(() => {});
  for (let i = 0; i < 2 && await menu().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(500); }
  const save = page.getByRole('button', { name: 'Save', exact: true }).first();
  if (await save.isEnabled().catch(() => false)) { await save.click(); await wait(2500); }
  await shot('2-tools', tools());
  await expect('a card for the summarizer is shown in Tools', await card(p.name).isVisible().catch(() => false), p.name);
});

await step(3, 'Parent test chat: ask for a summary → the pipeline answers through the parent', async () => {
  const tc = page.getByTestId('agent-test-chat');
  const box = tc.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill('Summarize this text with the summarizer: "The launch has three phases: beta, GA and review."');
  const before = await tc.getByTestId('chat-message-item').count();
  await box.press('Enter');
  await poll(() => tc.getByTestId('chat-message-item').count(), n => n > before, 20000, 500);
  const r = await waitReply(/Ref: DLG-PIPE-|unavailable|failed/i, 180000).catch(() => null) || await lastReply();
  await shot('3-reply', await lastMessage());
  await expect('the reply carries this run\'s pipeline marker', r.text.includes(PIPE), r.text.slice(-400), { defect: 'D2' });
});
