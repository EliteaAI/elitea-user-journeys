// UJ-PIPELINE-005 — Call a sub-agent or sub-pipeline (Agent node) · journey doc journeys/pipeline/UJ-PIPELINE-005-agent-node.md · run: ./run.sh UJ-PIPELINE-005
// SPEC j5-agent-node — Call a sub-agent or sub-pipeline (Agent node) (UJ-PIPELINE-005)
// Journey:  JOURNEYS.md J5 · feature pipelines · written 2026-12-09 by bhargavipatel22
// Repro:    RUN_SESSION=pj3 RUN_PID=20 ./run.sh 5     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 5
// Needs:    a project where the QA user can create agents and pipelines, and the model global.anthropic.claude-haiku-5-5
//           (published in project 1); dev run used the QA user's Private project (id 20) because project 15 gives 403.
// Fixtures: created in step 0 with fresh() names, markers `Ref: QA5-<RUN>-<X>`:
//             QA5-pj5-subagent-<stamp>   agent: line 1 marker AGENT, line 2 repeats the task text verbatim
//             QA5-pj5-subpipe-<stamp>    pipeline (1 llm node): same, marker PIPE
//             QA5-pj5-parent-a-<stamp>   pipeline: Agent node "AskAgent" -> sub-agent (tool attached in the UI, step 1)
//             QA5-pj5-parent-b-<stamp>   pipeline: Agent node "AskPipe"  -> sub-pipeline (tool attached in the UI, step 3)
// Known:    D1 (known gap, addressed in another journey): the Agent node's "Agents & Pipelines" picker offers only tools that
//           are already attached under TOOLS; dev lists every project agent/pipeline and binds the pick. The spec attaches
//           under TOOLS ("+ Agent" / "+ Pipeline") first so the other checks are not blocked, and records D1 in step 1.
//           D2 (suspected): a 4-tier agent can be attached and is offered enabled in NG; dev greys it out with the nesting tooltip.
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response.

page.on('dialog', d => d.accept().catch(() => {}));   // unsaved-editor beforeunload when leaving a pipeline
const M = b => `Ref: QA5-${RUN}-${b}`;
const CODE = `QA5T${RUN}`;
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const SUB_SYS = b => `Reply with exactly two lines and nothing else. Line 1: ${M(b)}  Line 2: repeat the task text you were given, verbatim.`;
const parentYaml = (id, tool) => `state:
  input:
    type: str
  messages:
    type: list
entry_point: ${id}
nodes:
  - id: ${id}
    type: agent
    input: [input]
    output: [messages]
    tool: ${tool}
    input_mapping:
      task:
        type: fstring
        value: 'Reply to this request: {input}'
    transition: END
`;
const subPipeYaml = `state:
  input:
    type: str
  messages:
    type: list
entry_point: Say
nodes:
  - id: Say
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fstring
        value: '${SUB_SYS('PIPE')}'
      task:
        type: variable
        value: input
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const ver = (type, instructions) => [{ name: 'base', agent_type: type, instructions, conversation_starters: [], variables: [],
  meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }];
let subAgent, subPipe, swarm, parentA, parentB, parentC;
const names = {};
const SWARM_RX = /has Swarm Mode enabled and can(?:'|no)t be added as a tool\. Swarm agents are only supported in direct chat\./;
const NEST = n => `The default version of ${n} nests agents too deeply: agent nesting is limited to 3 tiers (orchestrator → sub-orchestrator → leaf). Make a shallower version its default to add it.`;
const menu = () => page.getByTestId('pipeline-agent-node-picker-menu');
const toolsText = () => page.getByTestId('agent-toolkits-section').innerText();
const alerts = () => page.locator('[role="alert"]').allInnerTexts().catch(() => []);

async function openParent(p) { await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); }
async function openNodePicker(nodeId) {
  await page.keyboard.press('Escape'); await wait(400);
  await page.locator(`.react-flow__node[data-id="${nodeId}"]`).click({ force: true }); await wait(1200);
  await page.getByTestId('pipeline-agent-node-picker').click({ force: true }); await wait(3500);
  return menu().innerText().catch(() => '');
}
// Attach under TOOLS: "+ Agent" / "+ Pipeline" → pick by name (attaching saves at once). Returns the alerts that showed up.
async function attach(kind, name) {
  await page.keyboard.press('Escape'); await wait(400);
  await page.getByRole('button', { name: kind, exact: true }).first().click(); await wait(1500);
  await page.locator('.MuiPopover-paper, [role="menu"], [role="listbox"]').last().getByText(name, { exact: true }).first().click(); await wait(2500);
  await page.keyboard.press('Escape'); await wait(500);
  return alerts();
}
async function runInChat(pl, text) {
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const r = await waitReply(/Ref: QA5-/, 150000);
  return r.text;
}
async function thinking(marker) {   // expand "Thought for N secs" and the child step of the FIRST reply carrying the marker
  const m = messages().filter({ hasText: marker }).first();
  const turns = await messages().count();
  info('chat turns after the run (user + replies; NG may append "Continue from where you stopped" turns)', turns);
  const t = m.getByText(/Thought for/).first();
  if (await t.count()) { await t.click(); await wait(1200); }
  const inner = m.getByText(/subagent|subpipe/i).first();
  if (await inner.count()) { await inner.click().catch(() => {}); await wait(1200); }
  return m.innerText();
}
// Fixture only (not a verdict): wrap an agent as an application tool and link it to another agent version.
async function wrapAndLink(parentFx, childFx) {
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: childFx.name, settings: { variables: [], application_id: Number(childFx.id), application_version_id: Number(childFx.versions[0].id) } });
  const tid = t.json?.id;
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tid}`, { entity_id: Number(parentFx.id), entity_version_id: Number(parentFx.versions[0].id), entity_type: 'agent', has_relation: true });
}

await step(0, 'Seed fixtures (API)', async () => {
  names.agent = fresh('QA5-pj5-subagent'); names.pipe = fresh('QA5-pj5-subpipe'); names.swarm = fresh('QA5-pj5-swarm');
  names.t = k => fresh(`QA5-pj5-ng-${k}`);
  const ag = (n, d, sys, meta) => fixture('agent', { list, create, body: { name: n, description: d, type: 'agent', versions: (() => { const v = ver('openai', sys); if (meta) v[0].meta = meta; return v; })() } });
  subAgent = await ag(names.agent, 'QA5 UJ-PIPELINE-005 sub-agent', SUB_SYS('AGENT'));
  subPipe = await fixture('pipeline', { list, create, body: { name: names.pipe, description: 'QA5 UJ-PIPELINE-005 sub-pipeline', type: 'interface', versions: ver('pipeline', subPipeYaml) } });
  swarm = await ag(names.swarm, 'QA5 UJ-PIPELINE-005 swarm agent', SUB_SYS('SWARM'), { step_limit: 25, internal_tools: ['swarm'] });
  const T = {};
  for (const k of ['T4', 'T3', 'T2', 'T1']) T[k] = await ag(names.t(k), 'QA5 UJ-PIPELINE-005 nesting chain', `Reply with one line: ${M(k)}`);
  await wrapAndLink(T.T3, T.T4); await wrapAndLink(T.T2, T.T3); await wrapAndLink(T.T1, T.T2);   // T1 → T2 → T3 → T4 = 4 tiers
  parentA = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-parent-a'), description: 'QA5 UJ-PIPELINE-005 parent (sub-agent)', type: 'interface', versions: ver('pipeline', parentYaml('AskAgent', names.agent)) } });
  parentB = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-parent-b'), description: 'QA5 UJ-PIPELINE-005 parent (sub-pipeline)', type: 'interface', versions: ver('pipeline', parentYaml('AskPipe', names.pipe)) } });
  await note('fixtures', fixtures);
});

await step(1, 'Parent A: the node picker before and after attaching the sub-agent under TOOLS (D1 known gap)', async () => {
  await openParent(parentA);
  const before = await openNodePicker('AskAgent');
  await shot('1-picker-before', menu());
  await expect('D1 (known gap, other journey): the node picker offers the unattached sub-agent, as on dev', before.includes(names.agent), before, { defect: 'D1' });
  const al = await attach('Agent', names.agent);
  await expect('the sub-agent is listed under TOOLS', (await toolsText()).includes(names.agent), await toolsText());
  await expect('no alert after attaching a normal agent', al.length === 0, al);
  const after = await openNodePicker('AskAgent');
  await shot('1-picker-after', menu());
  await expect('after attaching, the node picker lists the sub-agent', after.includes(names.agent), after);
  await page.keyboard.press('Escape'); await wait(400);
  const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
  await expect('the AskAgent node has no validation error', issues.length === 0, issues);
});

await step(2, 'Run parent A: the sub-agent answers with its marker, the task reaches it, and the thinking steps show the delegation', async () => {
  const t = await runInChat(parentA, `say hello code ${CODE}`);
  await expect('reply carries the sub-agent marker', t.includes(M('AGENT')), t.slice(-250));
  await expect('the delegated task reached the sub-agent (code echoed)', t.includes(CODE), t.slice(-250));
  const th = await thinking(M('AGENT'));
  await shot('2-thinking', messages().filter({ hasText: M('AGENT') }).first());
  await expect('the thinking steps name the sub-agent step', th.includes(names.agent), th.slice(0, 500));
  await expect('no chat_history is passed to the sub-agent', !/chat_history/i.test(th), th.slice(0, 500));
});

await step(3, 'Parent B: attach the sub-pipeline under TOOLS; the node picker lists it and the node is valid', async () => {
  await openParent(parentB);
  const al = await attach('Pipeline', names.pipe);
  await expect('the sub-pipeline is listed under TOOLS', (await toolsText()).includes(names.pipe), await toolsText());
  await expect('no alert after attaching a normal pipeline', al.length === 0, al);
  const m = await openNodePicker('AskPipe');
  await shot('3-picker', menu());
  await expect('the node picker lists the sub-pipeline', m.includes(names.pipe), m);
  await page.keyboard.press('Escape'); await wait(400);
  const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
  await expect('the AskPipe node has no validation error', issues.length === 0, issues);
});

await step(4, 'Run parent B: the sub-pipeline answers with its marker, the task reaches it, and the thinking steps show the delegation', async () => {
  const t = await runInChat(parentB, `say hello code ${CODE}`);
  await expect('reply carries the sub-pipeline marker', t.includes(M('PIPE')), t.slice(-250));
  await expect('the delegated task reached the sub-pipeline (code echoed)', t.includes(CODE), t.slice(-250));
  const th = await thinking(M('PIPE'));
  await shot('4-thinking', messages().filter({ hasText: M('PIPE') }).first());
  await expect('the thinking steps name the sub-pipeline step', th.includes(names.pipe), th.slice(0, 500));
  await expect('no chat_history is passed to the sub-pipeline', !/chat_history/i.test(th), th.slice(0, 500));
});

await step(5, 'Swarm agent: attaching it under TOOLS is refused with the swarm message and the node picker does not offer it', async () => {
  await openParent(parentA);
  const al = await attach('Agent', names.swarm);
  await shot('5-swarm-alert');
  await expect('an alert says the Swarm agent cannot be added as a tool (swarm / direct chat wording)', al.some(a => SWARM_RX.test(a)), al);
  const m = await openNodePicker('AskAgent');
  await shot('5-picker', menu());
  await expect('the node picker does not offer the Swarm agent as selectable', !m.includes(names.swarm), m);
  info('observed on NG vs dev', 'dev greys the Swarm row out in the node picker with the tooltip "The <name> agent has Swarm Mode enabled and can\'t be added as a tool. Swarm agents are only supported in direct chat."; NG shows an alert in TOOLS with "cannot" and does not list the row');
});

await step(6, 'Nesting depth: a 3-tier agent attaches; a 4-tier agent is disabled with the nesting tooltip (dev) — what NG does', async () => {
  await openParent(parentA);
  const a2 = await attach('Agent', names.t('T2'));
  await expect('the 3-tier agent T2 attaches with no alert', a2.length === 0 && (await toolsText()).includes(names.t('T2')), a2);
  const a1 = await attach('Agent', names.t('T1'));
  await shot('6-attach-t1');
  info('alerts after attaching the 4-tier agent T1', a1);
  const m = await openNodePicker('AskAgent');
  const row = menu().getByText(names.t('T1'), { exact: true }).first();
  let tip = [];
  if (await row.count()) { await row.hover(); await wait(900); tip = await page.getByRole('tooltip').allInnerTexts().catch(() => []); }
  await shot('6-picker', menu());
  await expect('D2 (suspected): the 4-tier agent T1 is greyed out in the node picker with the exact nesting tooltip, as on dev', tip.join(' ').includes(NEST(names.t('T1'))), { listed: m.includes(names.t('T1')), tooltip: tip, alerts: a1 }, { defect: 'D2' });
  await openApp(`agents/all/${fixtures[names.t('T1')].id}`, page.getByRole('button', { name: 'Agent', exact: true }).first());
  await wait(1500);
  const warn = await page.getByText(/nested more than/i).first().innerText().catch(() => '');
  await shot('6-editor');
  info('agent editor of T1 on open: nesting warning text (the 3-level refusal only shows when a link is saved, see diag-j5-t1save)', warn || '(none)');
});

await step(7, 'A task input_mapping with chat_history on an Agent node: the editor reports it (EliteaSkills documents it)', async () => {
  const bad = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-chathist'), description: 'QA5 UJ-PIPELINE-005 chat_history probe', type: 'interface',
    versions: ver('pipeline', parentYaml('AskAgent', names.agent).replace("        value: 'Reply to this request: {input}'\n", "        value: 'Reply to this request: {input}'\n      chat_history:\n        type: fixed\n        value: []\n")) } });
  await openApp(`pipelines/all/${bad.id}`, page.locator('.react-flow__node').first());
  await wait(2500);
  await page.locator('.react-flow__node[data-id="AskAgent"]').click({ force: true }); await wait(1200);
  const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
  await expect('info: the editor flags chat_history on an Agent node', issues.join(' ').includes('chat_history'), issues);
});
