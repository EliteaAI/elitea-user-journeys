// UJ-PIPELINE-016 — Use an agent inside a pipeline, and create agents and pipelines from chat · journey doc journeys/pipeline/UJ-PIPELINE-016-agent-node-regression.md · run: ./run.sh UJ-PIPELINE-016
// SPEC j16-agent-node-regression — Agent node (NG side) and create/chat regression (UJ-PIPELINE-016)
// Journey:  JOURNEYS.md J16 · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj16 RUN_PID=20 ./run.sh 16     (./envcheck.sh first: the browser session must be logged in)
// Needs:    a Private project where the QA user can create agents and pipelines; model global.anthropic.claude-haiku-5-5 (project 1)
// Fixtures: step 0 over the API, fresh() names QA5-J16-*: sub-agent, sub-pipeline, parent pipelines (nodes bound in the UI),
//           a 4-tier chain T1..T4 with a shallow version of T1, three pipelines with broken Agent-node input_mapping.
// Cases (NG steps only, plan order): 1 ELITEA-0805 · 2 ELITEA-0818 · 3 ELITEA-0823 · 4 ELITEA-4830 · 5 ELITEA-4832 · 6 ELITEA-0925 · 7 ELITEA-0927
// Not in the spec: none NOT RUN. 0805 is the one-level delegation (Agent node -> sub-pipeline) only; the 3-level UI-linked
//           chain of the manual run is not rebuilt here, an API-linked chain hits KNOWN BLOCKER #2020.
// Known:    D1 = #3550 (closed, reproduces) chat_history blocks Save · D2 = #3542 / #3541 (closed, reproduce) 4-tier agent not greyed
//           with tooltip, picker lists only attached tools · D3 = #3789 Agent node has no Version field
//           D4 = #3395 (closed, reproduces) agent/pipeline created from the chat does not become a participant
//           D5 (user-call row 46, QA: dropped, not a bug) missing input_mapping: dev saves it and the run errors, NG blocks Save
// Evidence: evidence/j16-<VERDICT>.webm · evidence/j16-<step>.png · evidence/j16.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = plan cases, every expect() reads the UI; a known defect is asserted
// as the CORRECT (dev) behaviour and tagged { defect: 'Dn' }.

await page.context().addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => t === 'beforeunload' ? undefined : a(t, ...r); try { Object.defineProperty(window, 'onbeforeunload', { get: () => null, set: () => {}, configurable: true }); } catch (_) {} });
page.on('dialog', d => d.accept().catch(() => {}));
const noBU = () => page.evaluate(() => { window.onbeforeunload = null; window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), true); }).catch(() => {});
const sstep = async (n, t, fn) => { try { await step(n, t, fn); } catch (e) { info('step ' + n + ' stopped', String(e.message).split('\n')[0]); try { await noBU(); await page.goto(BASE + '/app'); } catch (_) {} } };   // unsaved-editor beforeunload when leaving a pipeline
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

async function openParent(p) { await noBU(); await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); }
async function openNodePicker(nodeId) {
  await page.keyboard.press('Escape'); await wait(400);
  await page.locator(`.react-flow__node[data-id="${nodeId}"]`).click({ force: true }); await wait(1200);
  await page.getByTestId('pipeline-agent-node-picker').click({ force: true }); await wait(2500);
  await page.getByTestId('pipeline-agent-node-picker-menu-search').locator('input').or(page.getByTestId('pipeline-agent-node-picker-menu-search')).first().fill(RUN).catch(() => {}); await wait(2500);   // rerun 1218: >40 rows, filter by run id
  return menu().innerText().catch(() => '');
}
// Attach under TOOLS: "+ Agent" / "+ Pipeline" → pick by name (attaching saves at once). Returns the alerts that showed up.
async function attach(kind, name) {   // rerun 1218: NG 7.14 has no "+ Agent"/"+ Pipeline" under TOOLS (#3541 fixed: the node picker lists every project agent); nothing to attach
  return alerts();
}
// rerun 1218 (run 3): NG 7.14 Agent node Version select starts at "None"; a node without a version refuses at run (INVALID_INPUT). Pick `base` like a user must.
async function pickVersion(v = 'base') {
  const sel = page.getByText('None', { exact: true }).first();
  if (await sel.count()) { await sel.click(); await wait(800); await page.getByRole('option', { name: v, exact: true }).first().click().catch(() => {}); await wait(800); }
}
async function runInChat(pl, text) {
  await noBU();
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const body = async () => { try { return await messages().last().innerText({ timeout: 4000 }); } catch (_) { return ''; } };
  const txt = await poll(body, t => /Ref: QA5-|rror|refused/.test(t) && !/^\s*say hello/i.test(t), 150000, 2000);
  await wait(2000);
  return (await body()) || txt;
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


const cardOf = id => page.locator(`.react-flow__node[data-id="${id}"]`);
const ymlWith = (extra, noMap) => parentYaml('AskAgent', names.agent).replace(/    input_mapping:[\s\S]*?    transition: END\n/, noMap ? '    transition: END\n' : `    input_mapping:\n${extra}    transition: END\n`);
const TASK = "      task:\n        type: fstring\n        value: 'Reply to this request: {input}'\n";
const CH = "      chat_history:\n        type: fixed\n        value: []\n";
const saveBtn = () => page.getByTestId('pipeline-save-button');
const adm = () => page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
const T = {};
let shallowId;

await step(0, 'Seed fixtures (API)', async () => {
  names.agent = fresh('QA5-J16-subagent'); names.pipe = fresh('QA5-J16-subpipe');
  const ag = (n, sys) => fixture('agent', { list, create, body: { name: n, description: 'QA5 UJ-PIPELINE-016', type: 'agent', versions: ver('openai', sys) } });
  subAgent = await ag(names.agent, SUB_SYS('AGENT'));
  subPipe = await fixture('pipeline', { list, create, body: { name: names.pipe, description: 'QA5 UJ-PIPELINE-016', type: 'interface', versions: ver('pipeline', subPipeYaml) } });
  for (const k of ['T4', 'T3', 'T2', 'T1']) { names['t' + k] = fresh(`QA5-J16-${k}`); T[k] = await ag(names['t' + k], `Reply with one line: ${M(k)}`); }
  await wrapAndLink(T.T3, T.T4); await wrapAndLink(T.T2, T.T3); await wrapAndLink(T.T1, T.T2);
  const sv = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${T.T1.id}`, { ...ver('openai', `Reply with one line: ${M('T1S')}`)[0], name: 'v-shallow', application_id: Number(T.T1.id) });
  shallowId = sv.json?.id;
  const pp = (n, y) => fixture('pipeline', { list, create, body: { name: fresh(n), description: 'QA5 UJ-PIPELINE-016', type: 'interface', versions: ver('pipeline', y) } });
  parentA = await pp('QA5-J16-parent', parentYaml('AskAgent', names.agent));
  parentB = await pp('QA5-J16-nest-pipe', parentYaml('AskAgent', names.agent));
  parentC = await pp('QA5-J16-chathist', ymlWith(TASK + CH));
  names.v = [await pp('QA5-J16-miss-a', ymlWith(CH)), await pp('QA5-J16-miss-b', ymlWith(TASK)), await pp('QA5-J16-miss-c', ymlWith('', true))];
  await note('fixtures', fixtures);
});

await sstep(1, 'ELITEA-0805: the Agent node delegates to a sub-pipeline and the reply carries its marker', async () => {
  await openParent(parentA);
  await attach('Pipeline', names.pipe);
  const m = await openNodePicker('AskAgent');
  await expect('the node picker lists the sub-pipeline', m.includes(names.pipe), m);
  await menu().getByText(names.pipe, { exact: true }).first().click(); await wait(1200); await pickVersion();
  await saveBtn().click({ timeout: 8000 }).catch(() => {}); await wait(2500);
  let t; try { t = await runInChat(parentA, `say hello code ${CODE}`); } catch (e) { throw new Error('runInChat: ' + String(e.message).split('\n')[0]); }
  await shot('1-reply', await lastMessage());
  await expect('reply carries the sub-pipeline marker, no checkpointer error', t.includes(M('PIPE')) && !/checkpointer/i.test(t), t.slice(-250));
});

await sstep(2, 'ELITEA-0818: chat_history on an Agent node does not block the pipeline (dev keeps it in the YAML)', async () => {
  await noBU(); await openApp(`pipelines/all/${parentC.id}`, page.locator('.react-flow__node').first()); await wait(2000); await noBU();
  await cardOf('AskAgent').click({ force: true }); await wait(1200);
  const txt = (await adm()).join(' ') + ' ' + await page.locator('body').innerText();
  await shot('2-panel');
  await expect('D1: no "chat_history is not an allowed child variable name" error', !/chat_history[^\n]*not an allowed/i.test(txt), txt.slice(0, 300), { defect: 'D1' });
  await expect('D1: Save is enabled', await saveBtn().isEnabled().catch(() => false), 'save', { defect: 'D1' });
});

await sstep(3, 'ELITEA-0823: missing input_mapping fields: saved, and the run shows an error (no task, no map) or succeeds (task only)', async () => {
  const [a, b, c] = names.v;
  for (const [k, p, bad] of [['a', a, true], ['c', c, true]]) {
    await noBU(); await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(2000); await noBU();
    await cardOf('AskAgent').click({ force: true }); await wait(1200);
    await shot(`3-${k}-editor`);
    await expect(`D5: variant ${k.toUpperCase()} can be saved (dev saves it)`, await saveBtn().isEnabled().catch(() => false), 'save', { defect: 'D5' });
  }
  // rerun 1218 spec fix: an API-built pipeline has no tool binding ("execution input is invalid"); bind the sub-agent in the UI like the manual run did
  await openParent(b);
  await attach('Agent', names.agent);
  await page.keyboard.press('Escape'); await wait(300);
  await cardOf('AskAgent').click({ force: true }); await wait(1200);
  const clr = page.getByTestId('pipeline-agent-node-picker-clear'); if (await clr.count()) { await clr.first().click({ force: true }); await wait(1000); }   // rerun 1218 run 4: YAML already names this agent, so re-picking it is a no-op and never creates the tool binding: clear first
  const mb = await openNodePicker('AskAgent');
  const rowB = menu().getByText(names.agent, { exact: true }).first();
  if (await rowB.count()) { await rowB.click(); await wait(1200); await pickVersion(); }
  { const tv = page.getByRole('textbox', { name: /^Value/ }).first(); if (await tv.count()) { await tv.fill('Reply to this request: {input}'); await wait(600); } }   // run 5: clearing the node empties TASK; variant B = task only, so refill it
  info('variant B picker', mb.slice(0, 200));
  await saveBtn().click({ timeout: 8000 }).catch(() => {}); await wait(2500);
  const tb = await runInChat(b, `say hello code ${CODE}`);
  await shot('3-b-reply', await lastMessage());
  await expect('variant B (task only) runs and answers like dev', /Ref: QA5-/.test(tb), tb.slice(-250));
});

await sstep(4, 'ELITEA-4830: a 4-tier agent is disabled with the nesting tooltip; 3 tiers can be selected', async () => {
  await openParent(parentB);
  await attach('Agent', names.tT1); await attach('Agent', names.tT3);
  const m = await openNodePicker('AskAgent');
  const row = menu().getByText(names.tT1, { exact: true }).first();
  let tip = [];
  if (await row.count()) { await row.hover(); await wait(900); tip = await page.getByRole('tooltip').allInnerTexts().catch(() => []); }
  await shot('4-picker', menu());
  await expect('D2: T1 (4 tiers) is greyed with the exact nesting tooltip', tip.join(' ').includes(NEST(names.tT1)), { listed: m.includes(names.tT1), tooltip: tip }, { defect: 'D2' });
  await menu().getByText(names.tT3, { exact: true }).first().click(); await wait(1200); await pickVersion();
  await saveBtn().click().catch(() => {}); await wait(2500);
  const al = (await alerts()).join(' ');
  await expect('the 3-tier agent T3 saves with no nesting refusal', !/nested more than/i.test(al), al);
});

await sstep(5, 'ELITEA-4832: the nesting state follows the default version; the node shows the chosen Version', async () => {
  await noBU(); await openApp(`agents/all/${T.T1.id}`, page.getByRole('button', { name: 'Agent', exact: true }).first()); await wait(1500);
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  await page.getByRole('menuitem', { name: /v-shallow/ }).first().click(); await wait(1500);
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  await page.getByTestId('agent-version-set-default').click({ force: true }); await wait(800);
  await page.getByRole('button', { name: /Set as a default/ }).click(); await wait(2000);
  await shot('5-default');
  await openParent(parentB);
  const m = await openNodePicker('AskAgent');
  const row = menu().getByText(names.tT1, { exact: true }).first();
  await shot('5-picker', menu());
  await expect('T1 is listed and selectable once its default is the shallow version', await row.count() > 0, m);
  await row.click(); await wait(1500);
  const txt = await page.locator('body').innerText();
  await shot('5-selected');
  await expect('D3: the Agent node shows a Version field with v-shallow', /Version/.test(txt) && txt.includes('v-shallow'), txt.slice(0, 300), { defect: 'D3' });
  // restore base as default (fixture hygiene)
  await noBU(); await openApp(`agents/all/${T.T1.id}`, page.getByRole('button', { name: 'Agent', exact: true }).first()); await wait(1500);
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  await page.getByRole('menuitem', { name: /^base/ }).first().click(); await wait(1500);
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  await page.getByTestId('agent-version-set-default').click({ force: true }).catch(() => {}); await wait(800);
  await page.getByRole('button', { name: /Set as a default/ }).click().catch(() => {}); await wait(1500);
});

await sstep(6, 'ELITEA-0925: create an agent and edit it, regression after the pipeline UX refactor', async () => {
  const nm = fresh('QA5-J16-0925-agent');
  await openApp('agents/all', page.getByTestId('agent-create-button').or(page.getByRole('button', { name: /New agent|Add/ })).first());
  await page.getByTestId('agent-create-button').or(page.getByRole('button', { name: /New agent|Add/ })).first().click(); await wait(800);
  const mi = page.getByRole('menuitem', { name: /Agent/ }).first(); if (await mi.count()) await mi.click();
  await page.getByTestId('agent-name-input').fill(nm);
  await page.getByTestId('agent-description-input').fill('QA5 0925');
  await shot('6-form');
  await page.getByTestId('agent-save-button').click(); await wait(3000);
  await expect('the agent is created and opens', (await page.getByTestId('agent-name-input').inputValue().catch(() => '')) === nm, nm);
  await expect('Toolkit and MCP buttons are enabled', await page.getByRole('button', { name: /^Toolkit/ }).first().isEnabled().catch(() => false), 'toolkit');
  await page.getByTestId('agent-description-input').fill('QA5 0925 edited');
  await page.getByTestId('agent-save-button').click(); await wait(2500);
  await shot('6-edited');
  await expect('the edit is saved (description persists after reload)', (await (async () => { await page.reload(); await page.getByTestId('agent-description-input').waitFor({ timeout: 20000 }); await wait(3000); return page.getByTestId('agent-description-input').inputValue(); })()) === 'QA5 0925 edited', 'description');
});

await sstep(7, 'ELITEA-0927: create an agent from the chat and it joins the chat as a participant', async () => {
  const nm = fresh('QA5-J16-0927-agent');
  await newChat();
  await page.getByTestId('plus-menu-button').click(); await wait(500);
  await page.getByTestId('plus-menu-agents').click(); await wait(800);
  await page.getByTestId('plus-submenu-create-new').click(); await wait(1500);
  await page.getByTestId('agent-name-input').fill(nm);
  await page.getByTestId('agent-description-input').fill('QA5 0927');
  await page.getByTestId('agent-save-button').click(); await wait(5000);
  await shot('7-saved');
  const txt = await page.locator('body').innerText();
  await expect('D4: the new agent is a participant of the chat (chip with its name, not "No participants")', txt.includes(nm) && !/No participants/.test(txt), txt.slice(0, 300), { defect: 'D4' });
});
