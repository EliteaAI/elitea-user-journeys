// UJ-AGENT-008 — Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text · journey doc journeys/agent/UJ-AGENT-008-edit-with-ai-runtime.md · run: ./run.sh UJ-AGENT-008
// SPEC j8-edit-with-ai-runtime — UJ-AGENT-008: AI rewrites the instructions, keep what you want, every runtime follows
// Journey:  JOURNEYS.md J8 (UJ-AGENT-008) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 8            (./envcheck.sh first: the browser session must be logged in)
// Needs:    a default chat model in project PID (demo 18: GPT-5.6-Terra)
// Fixtures: step 0 over the API, fresh() names: QA5-aiedit-<run> (PINEAPPLE, Ref AIE-1) + qa5-aiedit-pipe-<run>
//           (pipeline with one agent node calling it; task mapped as a variable like the worker tests —
//           try 1 mapped chat_history too and the run was refused: "The execution input is invalid.")
// New UI:   the Edit with AI modal is one review form (Name, Description, Instructions with diff, Welcome, Starters,
//           each pre-filled and editable) with Apply / Cancel — the old 3-step wizard with per-field "Apply changes"
//           ticks is gone. "Keep only what you want" = restore the Description in the form before Apply. Apply
//           writes into the editor; the editor's Save persists it.
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const REF = `AIE-1-${RUN}`, DESC = 'QA5 agent for Edit with AI';
const ASK = 'Change the instructions so the answer starts with the word MANGO instead of PINEAPPLE, keep the Ref line. Also write a new short description.';
let agent, pipe;

const modal = () => page.getByTestId('ai-edit-instructions-modal');
const aiBtn = () => page.getByTestId('ai-edit-instructions-button');
const instrEd = () => page.locator('.cm-content[aria-label="Instructions"]').first();
// a saved agent opens Instructions in a read-only preview; the editor exists only after the 'Edit mode' toggle
const instrView = () => page.getByRole('group', { name: 'Instructions view' });
async function editInstr() {
  if (!(await instrEd().isVisible())) { await instrView().getByRole('button', { name: 'Edit mode' }).click(); await instrEd().waitFor({ timeout: 15000 }); }
}
const field = label => modal().getByLabel(label, { exact: true }).first();
const startsWith = (txt, word) => new RegExp(`^\\W*${word}\\b`, 'i').test((txt || '').trim());

async function generate() {
  await aiBtn().click();
  await modal().waitFor({ timeout: 15000 });
  const gen = btn('Generate draft', modal());
  info('Generate draft enabled before typing', await gen.isEnabled().catch(() => null));
  await modal().getByLabel('What should change?').fill(ASK);
  await gen.click();
  const ok = await poll(async () => (await modal().getByText('Proposed changes').count()) > 0 || (await modal().getByText(/Failed to generate/).count()) > 0, Boolean, 150000, 1500);
  return ok && (await modal().getByText('Proposed changes').count()) > 0;
}

await step(0, 'Seed fixtures (API)', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-aiedit'), description: DESC, type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `Always start your answer with the word PINEAPPLE.\nRef: ${REF}` }] } });
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: ask\nnodes:\n  - id: ask\n    type: agent\n    tool: ${agent.name}\n    input_mapping:\n      task:\n        type: variable\n        value: input\n    output: [messages]\n    transition: END\n`;
  pipe = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-aiedit-pipe'), description: 'QA5 pipeline running QA5-aiedit', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  const av = String(agent.version_details?.id || fixtures[agent.name].versions[0].id);
  const pv = String(pipe.version_details?.id || fixtures[pipe.name].versions[0].id);
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${agent.id}/${av}`, { application_id: Number(pipe.id), version_id: Number(pv), has_relation: true });
  info('pipeline ← agent relation', `HTTP ${rel.status}`);
  await note('fixtures', fixtures);
});

await step(1, 'Open the agent: Instructions shown', async () => {
  await openApp(`agents/all/${agent.id}`, instrView());
  await editInstr();
  const txt = await instrEd().innerText();
  await expect('Instructions show PINEAPPLE and the Ref line', /PINEAPPLE/.test(txt) && txt.includes(REF), txt.slice(0, 200));
  await expect('the Edit with AI button is shown', await aiBtn().isVisible().catch(() => false), 'ai-edit-instructions-button');
});

await step(2, 'Edit with AI → ask for MANGO + new description → Generate draft', async () => {
  const ok = await generate();
  await expect('a review form with proposed changes appears', ok, (await modal().innerText()).slice(0, 300));
  const ins = await field('Instructions').inputValue().catch(() => '');
  const desc = await field('Description').inputValue().catch(() => '');
  info('proposed', { instructions: ins.slice(0, 200), description: desc.slice(0, 200) });
  await expect('the proposed Instructions use MANGO and keep the Ref line', /MANGO/.test(ins) && ins.includes(REF), ins.slice(0, 300));
  await expect('a new Description is proposed', desc.trim() && desc.trim() !== DESC, desc.slice(0, 200));
  await shot('2', modal());
});

await step(3, 'Keep only the Instructions: restore the Description in the form', async () => {
  await field('Description').fill(DESC);
  await wait(400);
  await expect('the Description field holds the old text again', (await field('Description').inputValue()) === DESC, await field('Description').inputValue());
  await expect('the Instructions still propose MANGO', /MANGO/.test(await field('Instructions').inputValue()), (await field('Instructions').inputValue()).slice(0, 200));
  await shot('3', modal());
});

await step(4, 'Cancel path: Cancel the review → nothing changes', async () => {
  await btn('Cancel', modal()).click();
  await modal().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await expect('the dialog closes', !(await modal().isVisible().catch(() => false)), 'hidden');
  await editInstr();
  const txt = await instrEd().innerText();
  await expect('Instructions still say PINEAPPLE', /PINEAPPLE/.test(txt) && !/MANGO/.test(txt), txt.slice(0, 200));
  const save = page.getByTestId('agent-save-button');
  info('Save enabled after Cancel (nothing to save)', await save.isEnabled().catch(() => null));
});

await step(5, 'Repeat → Apply → Save → reload', async () => {
  const ok = await generate();
  await expect('the second draft is generated', ok, ok ? 'review shown' : (await modal().innerText()).slice(0, 200));
  await field('Description').fill(DESC);
  const ins = await field('Instructions').inputValue();
  await btn('Apply', modal()).click();
  await modal().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await editInstr();
  const inEditor = await instrEd().innerText();
  await expect('Apply writes the proposed Instructions into the editor', /MANGO/.test(inEditor), inEditor.slice(0, 200));
  const save = page.getByTestId('agent-save-button');
  await poll(() => save.isEnabled().catch(() => false), Boolean, 10000, 500);
  await save.click(); await wait(3000);
  await openApp(`agents/all/${agent.id}`, instrView());
  await editInstr();
  const after = await instrEd().innerText();
  const desc = await page.getByLabel('Description').first().inputValue().catch(async () => (await page.getByText(DESC).count()) ? DESC : '');
  info('saved instructions', { proposed: ins.slice(0, 200), after: after.slice(0, 200) });
  await expect('after reload the Instructions say MANGO and keep the Ref line', /MANGO/.test(after) && after.includes(REF), after.slice(0, 300));
  await expect('the Description is unchanged', desc === DESC, desc);
});

await step(6, 'Test chat: "Hello" → the reply starts with MANGO', async () => {
  const chat = page.getByTestId('agent-test-chat');
  const box = chat.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 20000 });
  await box.click(); await box.fill('Hello'); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
  const r = await waitReply(null, 150000);
  await expect('the test-chat reply starts with MANGO', startsWith(r?.text, 'MANGO'), (r?.text || '').slice(0, 300));
});

await step(7, 'A normal chat with the agent: "Hello" → MANGO', async () => {
  await chatWithAgent(agent.id);
  await send('Hello');
  const r = await waitReply(null, 150000);
  info('chat id', chatId());
  await expect('the chat reply starts with MANGO', startsWith(r?.text, 'MANGO'), (r?.text || '').slice(0, 300));
  await shot('7-reply', await lastMessage());
});

await step(8, 'Run the pipeline with "Hello" → MANGO', async () => {
  // the pipeline editor no longer shows a chat composer: 'Chat' (chat-with-pipeline-button) opens the run chat
  await openApp(`pipelines/all/${pipe.id}`, page.getByTestId('chat-with-pipeline-button'), 90000);
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send('Hello');
  const r = await waitReply(/MANGO|PINEAPPLE|unavailable|failed|error/i, 180000).catch(() => null) || await lastReply();
  await expect('the pipeline output starts with MANGO', /MANGO/.test(r?.text || '') && !/PINEAPPLE/.test(r?.text || ''), (r?.text || '').slice(0, 300));
  await shot('8-reply', await lastMessage());
});
