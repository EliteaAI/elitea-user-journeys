// UJ-AGENT-002 — Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline · journey doc journeys/agent/UJ-AGENT-002-delegate-subagent.md · run: ./run.sh UJ-AGENT-002
// SPEC j2-delegate-subagent — UJ-AGENT-002: one agent delegates work to a sub-agent and a sub-pipeline
// Journey:  JOURNEYS-PLAN.md J2 (UJ-AGENT-002) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 2
// Needs:    a chat model the agent editor picks by default (demo project 18: GPT-5.6-Terra); one GitHub toolkit in the
//           project (December_ab / Git_demo_AB) — attached to the sub-agent so the delegation approval window appears.
// Fixtures: step 0 over the API, fresh() names: QA5-planner-<run> (agent + 1 toolkit, marker DLG-PLAN), qa5-summarizer-<run>
//           (pipeline, printer node prints DLG-PIPE), QA5-orch-<run> (parent agent, no tools), QA5-swarm-<run> (Swarm Mode on)
// Known:    D1 step 3 — the / list never opens in Instructions (CreateAgentForm.tsx:341 passes no tools to InstructionsInput)
//           D2 step 7 — the printer sub-pipeline pauses for a reply; the call fails with "agent.unavailable: the nested agent execution failed" (an LLM-node pipeline works: specs/ctrl-d2-llm-pipeline.js)
//           D3 step 8 — the Swarm Mode agent is selectable in the list (blocked only after the click, inline message)
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json
//
// Decisions (user 2026-12-09): the new app must have the same + Agent / + Pipeline quick-add (missing = defect);
// go through the delegation approval window ("Approve and attach"); add the Swarm Mode step.

// A page left with unsaved edits opens a "leave page?" dialog that blocks the session: accept it.
page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const PLAN = `Ref: DLG-PLAN-${RUN}`, PIPE = `Ref: DLG-PIPE-${RUN}`;
let planner, summarizer, orch, swarm, toolkitId;
const tools = () => page.getByTestId('agent-toolkits-section');
const addBtn = label => tools().locator('button').filter({ hasText: new RegExp(`^${label}$`) }).first();
const menu = () => page.locator('.MuiMenu-paper, .MuiPopover-paper').last();
const card = name => tools().getByTestId('agent-toolkit-card').filter({ hasText: name }).first();
const instrEd = () => page.locator('.cm-content[aria-label="Instructions"]').first();
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).first();
// Instructions opens in Preview mode (agent-instructions-preview); the editor exists only after the </> Edit toggle (heal 2026-12-21).
async function editMode() {
  if (await instrEd().count()) return;
  await page.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' }).click();
  await instrEd().waitFor({ timeout: 15000 });
}

async function openPicker(label, query) {
  await addBtn(label).click();
  await menu().waitFor({ timeout: 15000 });
  const search = menu().getByPlaceholder(new RegExp(`Search ${label.toLowerCase()}s`, 'i'));
  if (await search.count()) await search.fill(query);
  await wait(1500);
}
// The dropdown stays open after an attach (observed 2026-12-09): close it like a user would.
async function closeMenu() {
  info('dropdown still open after attach', await menu().isVisible().catch(() => false));
  for (let i = 0; i < 2 && await menu().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(500); }
}
async function save() {
  if (await saveBtn().isEnabled().catch(() => false)) { await saveBtn().click(); await wait(2500); }
}

await step(0, 'Seed fixtures (API)', async () => {
  // Filter by type: an unfiltered page of 50 misses the toolkit once the project holds more (run 12092303).
  const tk = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=50&type=github`);
  toolkitId = (tk.json?.rows || []).find(r => r.type === 'github')?.id;
  await expect('the project has a toolkit for the sub-agent', !!toolkitId, `github toolkit id ${toolkitId}`);
  const mk = (name, instructions, extra = {}) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: 'QA5 delegation parity fixture', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, ...extra }] } });
  planner = await mk(fresh('QA5-planner'), `You are a planner. Answer any planning request with a numbered plan of at most 3 short steps. Then end with a line that is exactly: ${PLAN}`);
  const pv = String(planner.version_details?.id || fixtures[planner.name]?.versions[0]?.id);
  const rel = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkitId}`, { entity_version_id: Number(pv), entity_id: Number(planner.id), entity_type: 'agent', has_relation: true });
  info('planner toolkit relation', `HTTP ${rel.status}`);
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: say\nnodes:\n  - id: say\n    type: printer\n    input_mapping:\n      printer:\n        type: fixed\n        value: "Summary ready. ${PIPE}"\n    transition: END\n`;
  summarizer = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-summarizer'), description: 'QA5 summarizer pipeline: call it to summarize a text.', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  orch = await mk(fresh('QA5-orch'), 'You are an orchestrator. Delegate work to the tools you have and report their result word for word, including any Ref line.');
  swarm = await mk(fresh('QA5-swarm'), 'Swarm parity fixture.', { meta: { internal_tools: ['swarm'] } });
  await note('fixtures', fixtures);
});

await step(1, 'Open the parent → Tools: the quick-add row is visible', async () => {
  await openApp(`agents/all/${orch.id}`, tools());
  // The page reopens on the last-used tab (Evaluation after a J3 run, run 12091915): go to Configuration like a user.
  const cfg = page.getByTestId('edit-application-tab-configuration');
  if (await cfg.count()) { await cfg.first().click(); await tools().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {}); }
  await expect('the Tools section is visible', await tools().isVisible().catch(() => false), 'agent-toolkits-section');
  for (const l of ['Toolkit', 'MCP', 'Agent', 'Pipeline']) {
    const b = addBtn(l);
    // The buttons enable once the saved version has loaded: wait for that, like a user would.
    const on = await poll(() => b.isEnabled().catch(() => false), Boolean, 15000, 500);
    await expect(`"${l}" quick-add button is shown and enabled`, (await b.count()) > 0 && on, `${l}: count ${await b.count()}, enabled ${on}`);
  }
  await shot('1-tools', tools());
});

await step(2, 'Click Agent → search the planner → pick it → Approve and attach', async () => {
  await openPicker('Agent', planner.name);
  const row = menu().getByText(planner.name, { exact: true }).first();
  // The search result renders after the query: wait for it like a user would (run 12091732 read it too early).
  await row.waitFor({ timeout: 15000 }).catch(() => {});
  await expect('the planner is listed in the Agent dropdown', await row.isVisible().catch(() => false), planner.name);
  await shot('2-menu', menu());
  await row.click();
  const dlg = page.getByTestId('delegation-review-dialog');
  const opened = await dlg.waitFor({ timeout: 15000 }).then(() => true, () => false);
  await expect('the delegation approval window opens (sub-agent brings a toolkit)', opened, opened ? (await dlg.innerText()).slice(0, 300) : 'no dialog');
  if (opened) {
    await shot('2-dialog', dlg);
    await dlg.getByRole('button', { name: /Approve and attach|Request approval/ }).first().click();
    await dlg.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
  }
  await card(planner.name).waitFor({ timeout: 20000 }).catch(() => {});
  await closeMenu();
  await expect('a card for the planner is shown in Tools', await card(planner.name).isVisible().catch(() => false), planner.name);
  const st = card(planner.name).getByTestId('delegation-grant-status');
  const readStatus = async () => (await st.count()) ? await st.innerText() : (await tools().innerText()).match(/Delegation[^\n]*/)?.[0] || '';
  const stText = await poll(readStatus, t => /Delegation approved/i.test(t), 15000, 500) || await readStatus();
  await expect('the row says "Delegation approved"', /Delegation approved/i.test(stText), stText);
});

await step('2b', 'Click Pipeline → search the summarizer → pick it', async () => {
  await openPicker('Pipeline', summarizer.name);
  const row = menu().getByText(summarizer.name, { exact: true }).first();
  await expect('the summarizer is listed in the Pipeline dropdown', await row.isVisible().catch(() => false), summarizer.name);
  await row.click();
  const dlg = page.getByTestId('delegation-review-dialog');
  if (await dlg.waitFor({ timeout: 4000 }).then(() => true, () => false)) {
    info('pipeline attach opened the delegation window', (await dlg.innerText()).slice(0, 200));
    await dlg.getByRole('button', { name: /Approve and attach|Attach without approving|Request approval/ }).first().click();
  }
  await card(summarizer.name).waitFor({ timeout: 20000 }).catch(() => {});
  await closeMenu();
  await expect('a card for the summarizer is shown in Tools', await card(summarizer.name).isVisible().catch(() => false), summarizer.name);
});

await step(3, 'In Instructions type / → both are listed', async () => {
  await editMode();
  info('parity: Instructions opens in Preview, click Edit mode to type', 'Instructions view toggle');
  const ed = instrEd();
  await ed.scrollIntoViewIfNeeded();
  await ed.click();
  await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.type('\n/', { delay: 60 });
  const hdr = page.getByText('Mention toolkit, mcp, agent or pipeline').first();
  const shown = await hdr.waitFor({ timeout: 10000 }).then(() => true, () => false);
  const list = shown ? hdr.locator('xpath=../..') : null;
  const txt = list ? await list.innerText() : '';
  await expect('the / list opens', shown, shown ? txt.slice(0, 300) : 'no "Mention toolkit, mcp, agent or pipeline" list after typing /', { defect: 'D1' });
  await expect('the / list has the planner', txt.includes(planner.name), txt.slice(0, 300), { defect: 'D1' });
  await expect('the / list has the summarizer', txt.includes(summarizer.name), txt.slice(0, 300), { defect: 'D1' });
  if (!shown) await page.keyboard.press('Backspace');
  if (list) await shot('3-mentions', list);
});

await step(4, 'Pick the planner, add the delegation line, Save → reload keeps it', async () => {
  // With D1 the mention can't be picked; type the instruction line by name, so the rest of the journey still runs.
  const hdr = page.getByText('Mention toolkit, mcp, agent or pipeline').first();
  if (await hdr.isVisible().catch(() => false)) {
    await hdr.locator('xpath=../..').getByText(planner.name, { exact: true }).first().click();
    await page.keyboard.type(' — for any planning request, call it. For summaries, call the summarizer.', { delay: 10 });
  } else {
    await instrEd().click(); await page.keyboard.press('ControlOrMeta+End');
    await page.keyboard.type(`
For any planning request, call ${planner.name}. For summaries, call ${summarizer.name}.`, { delay: 5 });
    info('mention typed by name (D1)', planner.name);
  }
  await save();
  await openApp(`agents/all/${orch.id}`, tools());
  // The editor fills in after the version loads (run 12091732 read an empty editor).
  await editMode();
  const instr = await poll(() => instrEd().innerText().catch(() => ''), t => t.includes(planner.name), 20000, 500) || await instrEd().innerText();
  await expect('after reload the instructions keep the planner mention', instr.includes(planner.name), instr.slice(-300));
  await expect('after reload both tool cards remain', await card(planner.name).isVisible() && await card(summarizer.name).isVisible(), 'cards');
});

async function testChat(text) {
  const tc = page.getByTestId('agent-test-chat');
  const box = tc.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text);
  const before = await tc.getByTestId('chat-message-item').count();
  await box.press('Enter');
  await poll(() => tc.getByTestId('chat-message-item').count(), n => n > before, 20000, 500);
  return tc;
}

await step(5, 'Test chat: ask for a plan → the planner answers through the parent', async () => {
  const tc = await testChat('Plan a 3-step product launch. Use the planner.');
  const r = await waitReply(/Ref: DLG-PLAN-/, 180000);
  await shot('5-reply', await lastMessage());
  await expect('the reply carries this run\'s planner marker', r.text.includes(PLAN), r.text.slice(-400));
  const deleg = tc.locator('[data-testid="chat-subagent-open-transcript-pill"], [data-testid="chat-subagent-open-transcript"], [data-testid="chat-answer-tool-chip"], [data-testid="chat-answer-thought-accordion"]');
  await expect('a sub-agent chip / transcript pill is shown', (await deleg.count()) > 0, `${await deleg.count()} delegation elements`);
});

await step(6, 'Open the sub-agent transcript → only the delegated task, no chat history', async () => {
  const tc = page.getByTestId('agent-test-chat');
  const pill = tc.locator('[data-testid="chat-subagent-open-transcript-pill"], [data-testid="chat-subagent-open-transcript"]').last();
  // The pill sits inside the collapsed "Worked for Ns" accordion: open it like a user would (heal 2026-12-21).
  const worked = tc.getByTestId('chat-answer-thought-accordion').last().getByRole('button', { name: /Worked for|Thought for/ }).first();
  if (await worked.count() && (await worked.getAttribute('aria-expanded')) === 'false') { await worked.click(); await wait(800); }
  info('parity: transcript pill is inside the "Worked for" accordion', 'chat answer');
  if (await pill.count()) {
    await pill.click(); await wait(2500);
    // The transcript is a side panel (chat-transcript-viewer); the delegated task sits under a collapsed "Task brief" (heal 2026-12-21).
    const view = page.getByTestId('chat-transcript-viewer');
    await view.waitFor({ timeout: 15000 });
    const brief = view.getByTestId('chat-transcript-task-brief-toggle');
    if (await brief.count() && (await brief.getAttribute('aria-expanded')) === 'false') { await brief.click(); await wait(600); }
    info('parity: the delegated task is under a "Task brief" toggle', 'transcript panel');
    const t = await view.innerText().catch(() => '');
    await shot('6-transcript', view);
    await expect('the transcript shows the delegated task', /plan|launch/i.test(t), t.slice(0, 400));
    await expect('the transcript has no earlier chat turns (no chat_history)', !/Use the planner\./.test(t) || (t.match(/Plan a 3-step/g) || []).length <= 1, t.slice(0, 400));
    await page.keyboard.press('Escape');
  } else {
    const tog = tc.getByText(/^Thought for/).last();
    if (await tog.count()) { await tog.click().catch(() => {}); await wait(1500); }
    info('no transcript pill: the delegation is read from the expanded thoughts', await tog.count());
    const t = await tc.innerText();
    await shot('6-thoughts', tc);
    await expect('the expanded thoughts name the planner call', t.includes(planner.name), t.slice(0, 600));
  }
});

await step(7, 'Test chat: ask for a summary → the pipeline answers through the parent', async () => {
  await testChat('Summarize this text with the summarizer: "The launch has three phases: beta, GA and review."');
  const r = await waitReply(/Ref: DLG-PIPE-|Ref: DLG-PLAN-/, 180000);
  await shot('7-reply', await lastMessage());
  await expect('the reply carries this run\'s pipeline marker', r.text.includes(PIPE), r.text.slice(-400), { defect: 'D2' });
});

await step(8, 'Click Agent → search the Swarm Mode agent → it is listed but not selectable', async () => {
  await openApp(`agents/all/${orch.id}`, tools());
  await openPicker('Agent', swarm.name);
  const row = menu().locator('li').filter({ hasText: swarm.name }).first();
  const listed = await row.isVisible().catch(() => false);
  await expect('the Swarm Mode agent is listed', listed, swarm.name);
  await shot('8-menu', menu());
  const disabled = listed && ((await row.getAttribute('aria-disabled')) === 'true' || /Mui-disabled/.test(await row.getAttribute('class') || ''));
  const why = listed ? (await row.getAttribute('title')) || '' : '';
  await expect('the Swarm Mode agent cannot be selected (disabled, with a reason)', disabled, `aria-disabled=${await row.getAttribute('aria-disabled').catch(() => null)} title="${why}"`, { defect: 'D3' });
  if (listed && !disabled) {
    await row.click();
    const dlg = page.getByTestId('delegation-review-dialog');
    if (await dlg.waitFor({ timeout: 5000 }).then(() => true, () => false)) await dlg.getByRole('button', { name: /Approve and attach|Attach without approving/ }).first().click();
    await wait(3000);
    const attached = await card(swarm.name).isVisible().catch(() => false);
    await shot('8-attached', tools());
    const msg = (await tools().innerText()).split(String.fromCharCode(10)).find(l => l.includes('Swarm Mode')) || '';
    await expect('the click is refused with a reason', /cannot be added/i.test(msg), msg);
    await expect('no card for the Swarm Mode agent appears', !attached, attached ? 'Swarm Mode agent was attached' : 'not attached');
  } else await page.keyboard.press('Escape');
});
