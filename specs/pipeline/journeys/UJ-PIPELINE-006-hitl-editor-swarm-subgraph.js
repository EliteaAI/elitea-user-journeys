// UJ-PIPELINE-006 — Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1 · journey doc journeys/pipeline/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.md · run: ./run.sh UJ-PIPELINE-006
// SPEC j6-hitl-editor-swarm-subgraph — Carry-over: HITL editor tail, Swarm+HITL, subgraph state (UJ-PIPELINE-006)
// Journey:  work/J6/plan.md (PLAN 2, wave 1) · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj6 RUN_PID=20 ./run.sh 6     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
// Needs:    a project where the QA user can create pipelines and agents (Private project, id 20) and the model
//           global.anthropic.claude-haiku-5-5 (published in project 1). No toolkit, no external account.
// Fixtures: created in step 0 with fresh() names (QA5-J6-…-<stamp>), every run starts clean:
//             hitl      HITL entry point: approve -> node_a, edit -> node_b, reject -> node_c (markers Ref: QA5-<RUN>-…)
//             notentry  LLM Start -> HITL Gate (Gate is not the entry point)
//             two       two HITL nodes in a row
//             nomatch / toend / decnofit   Router with no matching route, Router route to END, Decision with no fitting step
//             child / parent  child pipeline bumps state_2 (1 -> 11); parent has an Agent node that calls the child
//             swarm / swarm2  Swarm-mode agents that have the hitl / two pipeline attached as a tool
// Covers (NG steps, plan order): 1352 · 1354 · 1344 · 1345 · 1359 · 1361 · 2014 · 1356 · 1331 · (no ID) Router no match,
//           Router route to END, Decision no fit · 1363 · 1364 · 1367 · 1365 · 2443
// Known:    D1 = #2020 (open): every Swarm agent chat and every Agent-node run stops with "This agent turn requires the
//             current execution path." (steps 8-10, 1363/1364/1365/1367/2443 and the 1366 attempt without model change)
//           D2 = #3788: Delete node of an added node
//             keeps it on the canvas and shows "…nodes[n].transition has no YAML form" (step 1, 1352)
//           D3 = user-call row 8 (QA: difference noted, not a bug): route to END, dev shows a reply `END`, NG shows "Pipeline completed." (step 6)
// Not run:  1366 (three LLM models: only Haiku 5.5 was used on dev; NG stops at #2020 before the pause, so no model is varied);
//           1363 Edit branch and 1364 second pause are asserted only as far as NG gets (blocked by D1).
// Evidence: evidence/j6-<VERDICT>.webm (whole journey) · evidence/j6-<step>.png (one per step) · evidence/j6.json
//
// Rules (elitea-ng/_shared/harness/README.md): every expect() reads the UI (text, control, row), never an api() response.
// The editor raises a leave-page dialog when it holds edits: every step leaves it through Cancel -> Discard (leave()).

const M = b => `Ref: QA5-${RUN}-${b}`;
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const llm = (id, branch, src = 'input') => `  - id: ${id}
    type: llm
    input: [input, hitl_edit]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${M(branch)}'
      task:
        type: fstring
        value: '{${src}}'
    output: [messages]
    transition: END
`;
const prt = (id, branch) => `  - id: ${id}
    type: printer
    input_mapping:
      printer:
        type: fixed
        value: '${M(branch)}'
    transition: END
`;
const HEAD = 'state:\n  input:\n    type: str\n  hitl_edit:\n    type: str\n  messages:\n    type: list\n';
const hitl = (id, routes, edit = true) => `  - id: ${id}
    type: hitl
    input: [input]
    user_message:
      type: fstring
      value: 'Review: {input}'
    routes:
${Object.entries(routes).map(([k, v]) => `      ${k}: ${v}\n`).join('')}${edit ? '    edit_state_key: hitl_edit\n' : ''}`;
const Y = {
  hitl: HEAD + 'entry_point: Review\nnodes:\n' + hitl('Review', { approve: 'node_a', edit: 'node_b', reject: 'node_c' }) + llm('node_a', 'APPROVE') + llm('node_b', 'EDIT', 'hitl_edit') + llm('node_c', 'REJECT'),
  notentry: HEAD + 'entry_point: Start\nnodes:\n' + llm('Start', 'START').replace('transition: END', 'transition: Gate') + hitl('Gate', { approve: 'node_a', reject: 'node_c' }, false) + llm('node_a', 'APPROVE') + llm('node_c', 'REJECT'),
  two: HEAD + 'entry_point: First\nnodes:\n' + hitl('First', { approve: 'Second', reject: 'node_c' }, false) + hitl('Second', { approve: 'node_a', reject: 'node_c' }, false) + llm('node_a', 'DONE') + llm('node_c', 'REJECT'),
  nomatch: HEAD + `entry_point: Route
nodes:
  - id: Route
    type: router
    input: [input]
    condition: |
      {% if 'refund' in input|lower %}
      Nowhere
      {% else %}
      Nowhere
      {% endif %}
    routes:
      - Refund
      - General
    default_output: General
` + prt('Refund', 'REFUND') + prt('General', 'GENERAL'),
  toend: HEAD + `entry_point: Route
nodes:
  - id: Route
    type: router
    input: [input]
    condition: |
      {% if 'refund' in input|lower %}
      Refund
      {% else %}
      END
      {% endif %}
    routes:
      - Refund
      - END
    default_output: END
` + llm('Refund', 'REFUND'),
  decnofit: HEAD + `entry_point: Pick
nodes:
  - id: Pick
    type: decision
    input: [input]
    description: 'Choose Refund only when the text is about a refund; otherwise nothing fits.'
    nodes:
      - Refund
      - General
    default_output: General
` + llm('Refund', 'REFUND') + llm('General', 'GENERAL'),
};
const CHILD = `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Bump
nodes:
  - id: Bump
    type: state_modifier
    template: '{{ state_2 + 10 }}'
    variables_to_clean: []
    input: [state_2]
    output: [state_2]
    transition: Say
  - id: Say
    type: llm
    input: [state_1, state_2]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with exactly one line and nothing else: ${M('CHILD')} s1={state_1} s2={state_2}'
      task:
        type: fstring
        value: 'go'
    output: [messages]
    transition: END
`;
const parentYaml = tool => `state:
  input:
    type: str
  messages:
    type: list
  state_1:
    type: str
  state_2:
    type: number
    value: 1
entry_point: Init
nodes:
  - id: Init
    type: state_modifier
    template: 'from-parent'
    variables_to_clean: []
    input: [input]
    output: [state_1]
    transition: CallChild
  - id: CallChild
    type: agent
    input: [input, state_1, state_2]
    output: [messages]
    tool: ${tool}
    input_mapping:
      task:
        type: fstring
        value: 'run child'
    transition: Show
  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fstring
        value: 'Parent after child: state_1={state_1} state_2={state_2} ${M('PARENT')}'
    transition: END
`;

const listP = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const createP = `/elitea_core/applications/prompt_lib/${PID}`;
const pipeBody = (name, yaml) => ({ name, description: 'QA5 J6 fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }] });
const P = {};   // fixtures by key: { id, name }
let swarm, swarm2;

page.on('dialog', d => d.accept().catch(() => {}));
// Leave the editor through the app's own Cancel -> Discard, so no leave-page dialog opens.
async function leave() {
  // 12-18: NG 7.14 leaves on one Discard click; a stray Cancel/second pass left the editor dirty and the next goto raised beforeunload.
  await page.getByRole('button', { name: 'Discard', exact: true }).first().click({ timeout: 2500 }).catch(() => {});
  await wait(1000);
  await page.getByRole('button', { name: 'Discard', exact: true }).first().click({ timeout: 1000 }).catch(() => {});
  await page.evaluate(() => { window.onbeforeunload = null; window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), true); }).catch(() => {});
  await wait(800);
}
const nodeNames = async () => (await page.locator('.react-flow__node').allInnerTexts()).map(t => t.split('\n')[0]);
const openPipe = async key => { await openApp(`pipelines/all/${P[key].id}`, page.locator('.react-flow__node').first()); await wait(1500); };
// Type into the composer and press the send button (Enter does not send in agent chats).
async function sendBtn(text) {
  const box = composer(); await box.click(); await box.fill(text);
  await page.getByTestId('chat-send-button').click();
}
async function chatPipe(key, text) {
  await openApp(`pipelines/all/${P[key].id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await sendBtn(text);
}
const hitlCard = () => page.getByTestId('chat-hitl-actions').first();
const SWARM_ERR = /requires the current execution path/;

await step(0, 'Seed fixtures (API)', async () => {
  for (const k of Object.keys(Y)) P[k] = await fixture('pipeline', { list: listP, create: createP, body: pipeBody(fresh(`QA5-J6-${k}`), Y[k]) });
  P.child = await fixture('pipeline', { list: listP, create: createP, body: pipeBody(fresh('QA5-J6-child'), CHILD) });
  P.parent = await fixture('pipeline', { list: listP, create: createP, body: pipeBody(fresh('QA5-J6-parent'), parentYaml(P.child.name)) });
  const link = async (child, parent, toolName) => {
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: toolName, settings: { variables: [], application_id: Number(child.id), application_version_id: Number(child.versions[0].id) } });
    await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json?.id}`, { entity_id: Number(parent.id), entity_version_id: Number(parent.versions[0].id), entity_type: 'agent', has_relation: true });
  };
  await link(P.child, P.parent, P.child.name);
  const agent = (name, pipe) => ({ name, description: 'QA5 J6 fixture', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a reviewer assistant. For any user text, call the attached pipeline tool exactly once with that text as input, then report its output.',
      conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: ['swarm'] }, llm_settings: MODEL }] });
  swarm = await fixture('agent', { list: listP, create: createP, body: agent(fresh('QA5-J6-swarm')) });
  swarm2 = await fixture('agent', { list: listP, create: createP, body: agent(fresh('QA5-J6-swarm2')) });
  await link(P.hitl, swarm, fresh('QA5_J6_hitl'));
  await link(P.two, swarm2, fresh('QA5_J6_two'));
  await note('fixtures', fixtures);
});

await step(1, 'ELITEA-1352: HITL node panel offers Entrypoint, Duplicate and Delete; Delete removes an added node', async () => {
  await openPipe('notentry');
  await page.locator('.react-flow__node[data-id="Gate"]').click({ force: true }); await wait(1500);
  for (const n of ['Make Entrypoint', 'Duplicate node', 'Delete node']) await expect(`panel has the "${n}" button`, await page.getByRole('button', { name: n }).count() > 0, n);
  await page.getByRole('button', { name: 'Make Entrypoint' }).click(); await wait(1200);
  const badge = (await page.locator('.react-flow__node').allInnerTexts()).filter(t => /Entrypoint/.test(t)).map(t => t.split('\n')[0]);
  await expect('Gate is the entrypoint after Make Entrypoint (Start loses the badge)', badge.length === 1 && badge[0] === 'Gate', badge);
  const n0 = (await nodeNames()).length;
  await page.getByRole('button', { name: 'Duplicate node' }).click(); await wait(1500);
  await expect('Duplicate adds one node (Gate_copy)', (await nodeNames()).includes('Gate_copy'), await nodeNames());
  await page.getByRole('button', { name: 'Delete node' }).click(); await wait(800);
  await page.getByRole('button', { name: /^(Remove|Delete)$/ }).last().click(); await wait(2000);
  await shot('1-after-delete');
  await expect('Delete removes the added node from the canvas', (await nodeNames()).length === n0, await nodeNames(), { defect: 'D2' });
  await leave();
});

await step(2, 'ELITEA-1354 / 1344 / 1345 / 1359: HITL YAML, user message type switch and router mapping', async () => {
  await openPipe('hitl');
  await page.getByRole('button', { name: 'YAML' }).click(); await wait(2500);
  const y = (await page.locator('.cm-content').allInnerTexts()).join(' ').replace(/\s+/g, ' ');
  await expect('YAML has the hitl node with the fstring user_message', /type: hitl/.test(y) && /type: fstring/.test(y) && /Review: \{input\}/.test(y), y.slice(0, 300));
  await expect('YAML has the three routes', /approve: node_a/.test(y) && /edit: node_b/.test(y) && /reject: node_c/.test(y), y.slice(0, 400));
  await expect('YAML has edit_state_key: hitl_edit', /edit_state_key: hitl_edit/.test(y), y.slice(0, 400));
  await page.getByRole('button', { name: 'Flow' }).click(); await wait(1500);
  await page.locator('.react-flow__node[data-id="Review"]').click({ force: true }); await wait(1500);
  const vals = () => page.locator('textarea:visible, input:visible').evaluateAll(els => els.map(e => e.value).filter(v => v && /Review|Static|\{/.test(v)));
  const typeBtn = () => page.getByText(/^(F-String|Fixed|Variable)$/).first();
  await expect('USER MESSAGE starts as F-String with the fstring text', (await vals()).some(v => /Review: \{input\}/.test(v)), await vals());
  await typeBtn().click(); await wait(600);
  await expect('type options are F-String, Variable and Fixed', (await page.getByRole('option').allInnerTexts()).join('|').replace(/\s/g, '') === 'F-String|Variable|Fixed', await page.getByRole('option').allInnerTexts());
  await page.getByRole('option', { name: 'Fixed' }).click(); await wait(800);
  await expect('F-String to Fixed keeps the text (dev behaviour)', (await vals()).some(v => /Review: \{input\}/.test(v)), await vals());
  await typeBtn().click(); await wait(600);
  await page.getByRole('option', { name: 'Variable' }).click(); await wait(900);
  await shot('2-variable');
  await expect('Fixed to Variable clears the text (dev behaviour)', !(await vals()).some(v => /Review: \{input\}/.test(v)), await vals());
  await expect('Variable shows a Value picker (combobox)', await page.getByRole('combobox').count() > 0, await page.getByRole('combobox').count());
  // ROUTER MAPPING collapse / expand keeps the three routes
  const routes = () => page.locator('[role=combobox]:visible, input:visible').evaluateAll(els => els.map(e => (e.value || e.innerText || '').trim()).filter(v => /^node_/.test(v)));
  const before = await routes();
  await page.getByText(/^ROUTER MAPPING$/i).first().click({ force: true }); await wait(600);
  await page.getByText(/^ROUTER MAPPING$/i).first().click({ force: true }); await wait(600);
  await expect('route values are the same after collapse and expand', JSON.stringify(await routes()) === JSON.stringify(before) && before.length >= 3, { before, after: await routes() });
  await leave();
});

await step(3, 'ELITEA-1361 / 2014: edit USER MESSAGE in YAML, Flow shows it, Save and reload keep the HITL configuration', async () => {
  await openPipe('hitl');
  await page.getByRole('button', { name: 'YAML' }).click(); await wait(2000);
  const ed = page.locator('.cm-content').first(); await ed.click(); await page.keyboard.press('Control+A');
  const y2 = Y.hitl.replace("type: fstring\n      value: 'Review: {input}'", "type: fixed\n      value: 'Please verify'");
  await page.keyboard.insertText(y2); await wait(1200);
  await page.getByRole('button', { name: 'Flow' }).click(); await wait(1800);
  await page.locator('.react-flow__node[data-id="Review"]').click({ force: true }); await wait(1500);
  const val = () => page.locator('textarea:visible, input:visible').evaluateAll(els => els.map(e => e.value).filter(v => v && /verify|node_|hitl_edit/.test(v)));
  await expect('Flow shows "Please verify" after the YAML edit', (await val()).includes('Please verify'), await val());
  await page.getByRole('button', { name: 'Save', exact: true }).click(); await wait(4000);
  await openPipe('hitl');
  await page.locator('.react-flow__node[data-id="Review"]').click({ force: true }); await wait(1500);
  await shot('3-reloaded');
  const after = await val();
  await expect('after Save and reload: user message, three routes and edit state key are restored',
    after.includes('Please verify') && ['node_a', 'node_b', 'node_c', 'hitl_edit'].every(v => after.includes(v)), after);
  info('Input field location (dev: top of the panel; NG: ADVANCED section, user-call row 9)', await page.getByText(/^Input$/).count());
  await leave();
});

await step(4, 'ELITEA-1356: HITL as entry point pauses at once and Approve runs the Approve node', async () => {
  await openPipe('hitl');
  await page.locator('.react-flow__node[data-id="Review"]').click({ force: true }).catch(() => {});
  const nodes = await page.locator('.react-flow__node').allInnerTexts();
  await expect('Review carries the Entrypoint badge', nodes.some(t => /^Review[\s\S]*Entrypoint/.test(t)), nodes.map(t => t.split('\n').slice(0, 3).join('/')));
  await leave();
  await chatPipe('hitl', 'Refund order 77');
  await hitlCard().waitFor({ timeout: 120000 }).catch(() => {});
  await expect('the run pauses with the review message (the Fixed text saved in step 3) and three buttons', await hitlCard().count() > 0 && /Please verify/.test(await hitlCard().innerText().catch(() => '')), await hitlCard().innerText().catch(() => ''));
  await shot('4-paused', hitlCard());
  await hitlCard().getByTestId('chat-hitl-approve-button').click();
  const r = await waitReply(new RegExp(M('APPROVE')), 150000);
  await expect('Approve runs node_a (marker APPROVE only)', r.text.includes(M('APPROVE')) && !r.text.includes(M('REJECT')), r.text.slice(-200));
});

await step(5, 'ELITEA-1331: "{" in the State Modifier template and the Router condition opens no dropdown', async () => {
  const popup = async () => (await page.locator('[role=listbox]:visible, .MuiAutocomplete-popper:visible, .cm-tooltip:visible').allInnerTexts()).join('|');
  await openPipe('child');
  await page.locator('.react-flow__node[data-id="Bump"]').click({ force: true }); await wait(1500);
  const tpl = page.getByText('Jinja Template').locator('xpath=following::*[@contenteditable or self::textarea or self::input or contains(@class,"cm-content")][1]').first();
  await tpl.click(); await page.keyboard.press('Control+End'); await page.keyboard.type('{'); await wait(800);
  await expect('State Modifier: "{" shows no state-variable dropdown', (await popup()) === '', await popup());
  await page.keyboard.type('{ project_id }}'); await wait(600);
  await expect('State Modifier: "{{ project_id }}" is accepted literally', /\{\{ project_id \}\}$/.test(await tpl.evaluate(e => (e.innerText || e.value || '').trim())), await tpl.evaluate(e => (e.innerText || e.value || '').slice(-40)));
  await shot('5-state-modifier');
  await leave();
  await openPipe('nomatch');
  await page.locator('.react-flow__node[data-id="Route"]').click({ force: true }); await wait(1500);
  const cond = page.getByText('Condition', { exact: true }).locator('xpath=following::*[@contenteditable or self::textarea or self::input or contains(@class,"cm-content")][1]').first();
  await cond.click(); await page.keyboard.press('Control+End'); await page.keyboard.type('{'); await wait(800);
  await expect('Router: "{" shows no dropdown and is typed literally', (await popup()) === '' && /\{$/.test(await cond.evaluate(e => (e.innerText || e.value || '').trim())), await popup());
  await shot('5-router');
  await leave();
});

await step(6, '(no ID) Router and Decision fallbacks: no route matches, route to END, no fitting step', async () => {
  await chatPipe('nomatch', 'please help me');
  const a = await waitReply(new RegExp(M('GENERAL')), 90000);
  await expect('Router with no matching route goes to the default node (General)', a.text.includes(M('GENERAL')), a.text.slice(-160));
  await shot('6-nomatch', await lastMessage());
  await chatPipe('toend', 'hello there');
  await wait(25000);
  const t = await page.locator('main').innerText();
  await expect('Router route to END ends the run with no node reply', !t.includes(M('REFUND')), t.slice(-160));
  await expect('dev shows a reply bubble "END" for the route to END (NG shows "Pipeline completed.")', /(^|\n)END(\n|$)/.test(t), t.slice(-160), { defect: 'D3' });
  await shot('6-toend');
  await chatPipe('decnofit', 'what is the weather');
  const c = await waitReply(new RegExp(M('GENERAL')), 90000);
  await expect('Decision with no fitting step goes to the default output (General)', c.text.includes(M('GENERAL')), c.text.slice(-160));
  await shot('6-decnofit', await lastMessage());
});

await step(7, 'ELITEA-1363 / 1367: Swarm agent runs the HITL pipeline, pauses with Approve / Edit / Reject and Approve completes', async () => {
  await chatWithAgent(swarm.id);
  await sendBtn('Please review this document: Refund order 5001 for 20 EUR');
  await hitlCard().waitFor({ timeout: 90000 }).catch(() => {});
  const txt = (await page.locator('main').innerText()).slice(-300);
  await shot('7-swarm');
  await expect('the Swarm agent turn does not stop with the "current execution path" error (#2020)', !SWARM_ERR.test(txt), txt, { defect: 'D1' });
  await expect('the run pauses at the HITL node with Approve, Edit and Reject', await hitlCard().count() > 0 && await hitlCard().getByTestId('chat-hitl-edit-button').count() > 0, txt, { defect: 'D1' });
  if (await hitlCard().count() > 0) {
    await hitlCard().getByTestId('chat-hitl-approve-button').click();
    await wait(45000);
    await expect('after Approve the pipeline marker APPROVE appears', (await page.locator('main').innerText()).includes(M('APPROVE')), 'approve', { defect: 'D1' });
  }
});

await step(8, 'ELITEA-1364: Swarm agent with two HITL nodes pauses twice and completes', async () => {
  await chatWithAgent(swarm2.id);
  await sendBtn('Please review this document: Refund order 6001 for 30 EUR');
  await hitlCard().waitFor({ timeout: 90000 }).catch(() => {});
  const txt = (await page.locator('main').innerText()).slice(-300);
  await shot('8-swarm2');
  await expect('the first HITL pause shows Approve and Reject (#2020 stops it on NG)', await hitlCard().count() > 0 && !SWARM_ERR.test(txt), txt, { defect: 'D1' });
  if (await hitlCard().count() > 0) {
    await hitlCard().getByTestId('chat-hitl-approve-button').click();
    await wait(30000);
    const again = await hitlCard().count() > 0;
    await shot('8-second-pause');
    await expect('after the first Approve the pipeline pauses a second time with Approve and Reject (1364)', again && await hitlCard().getByTestId('chat-hitl-approve-button').count() > 0, (await page.locator('main').innerText()).slice(-300), { defect: 'D1' });
    if (again) {
      await hitlCard().getByTestId('chat-hitl-approve-button').click();
      await wait(40000);
      await expect('after the second Approve the pipeline completes with the DONE marker (1364)', (await page.locator('main').innerText()).includes(M('DONE')), 'second approve', { defect: 'D1' });
    }
  }
});

await step(9, 'ELITEA-1365: from the Chat page, pick the Swarm agent with # and reach the HITL pause', async () => {
  await newChat();
  await composer().click(); await page.keyboard.type('#' + swarm.name.slice(0, 14)); await wait(2500);
  const opt = page.getByText(swarm.name, { exact: true }).first();
  await expect('the # picker lists the Swarm agent', await opt.count() > 0, await page.locator('main').innerText().then(t => t.slice(-200)));
  if (await opt.count() > 0) {
    await opt.click(); await wait(800);
    await page.keyboard.insertText(' Please review this document: Refund order 9001 for 70 EUR');
    await page.getByTestId('chat-send-button').click();
    await hitlCard().waitFor({ timeout: 90000 }).catch(() => {});
    const txt = (await page.locator('main').innerText()).slice(-300);
    await shot('9-chat');
    await expect('the Chat page run pauses at the HITL node instead of the "current execution path" error', await hitlCard().count() > 0 && !SWARM_ERR.test(txt), txt, { defect: 'D1' });
  }
});

await step(10, 'ELITEA-2443: parent pipeline with an Agent node shares state_1 and state_2 with the child pipeline', async () => {
  await chatPipe('parent', 'start');
  await wait(45000);
  const t = await page.locator('main').innerText();
  await shot('10-parent');
  await expect('the run is not stopped by the "current execution path" error (#2020)', !SWARM_ERR.test(t), t.slice(-200), { defect: 'D1' });
  await expect('parent prints state_1=from-parent and state_2=11 after the child ran', /state_1=from-parent state_2=11/.test(t), t.slice(-200), { defect: 'D1' });
});
