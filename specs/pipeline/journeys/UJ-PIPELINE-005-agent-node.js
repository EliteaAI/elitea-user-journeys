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
${tool ? `    tool: ${tool}\n` : ''}    input_mapping:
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
async function ag_(n, sys) { return fixture('agent', { list, create, body: { name: fresh(n), description: 'QA5 UJ-PIPELINE-005 nested', type: 'agent', versions: ver('openai', sys) } }); }
let subAgent, subPipe, swarm, parentA, parentB, parentC, probeA, probeB;
const names = {};
const SWARM_RX = /has Swarm Mode enabled and can(?:'|no)t be added as a tool\. Swarm agents are only supported in direct chat\./;
const NEST = n => `The default version of ${n} nests agents too deeply: agent nesting is limited to 3 tiers (orchestrator → sub-orchestrator → leaf). Make a shallower version its default to add it.`;
const menu = () => page.getByTestId('pipeline-agent-node-picker-menu');
const toolsText = async () => {   // NG collapses the left config panel while a node panel is open: expand it first (lesson 0b)
  const c = page.getByTestId('pipeline-config-collapse-button');
  if (await c.count() && /Expand/.test(await c.getAttribute('aria-label') || '')) { await c.click(); await wait(800); }
  return page.getByTestId('agent-toolkits-section').innerText();
};
// Pick a child in the Agent node's picker (dev behaviour: binds at once, no attach under TOOLS first). Returns alerts.
async function leave() {   // dirty editor + navigation = beforeunload, which aborts the whole run-code call (runs 5-9): Discard first
  await page.keyboard.press('Escape'); await wait(300);
  const d = page.getByRole('button', { name: 'Discard', exact: true }).first();
  if (await d.isEnabled().catch(() => false)) {
    await d.click(); await wait(1000);
    const c = page.getByRole('button', { name: /^(Discard|Confirm|Yes|OK)$/ }).last();
    if (await c.isVisible().catch(() => false)) { await c.click().catch(() => {}); await wait(800); }
  }
}
// Node-picker pick + Save on a PROBE pipeline (dev: binds at once and Save keeps it). D4 / D5 are judged here; the real parents are linked by API (fixture).
async function probePick(nodeId, probe, name) {
  await openParent(probe);
  const al0 = await pickInNode(nodeId, name);
  const t0 = await toolsText();
  await expect('D4: the picked child is bound at once and listed under TOOLS before Save, as on dev', t0.includes(name), t0, { defect: 'D4' });
  const sv = await saveEditor();
  await shot('save-after-pick');
  await expect('D5: Save after picking a child in the node picker succeeds (no "Failed to add ..." alert), as on dev', !sv.concat(al0).some(a => /Failed to add/i.test(a)), sv.concat(al0), { defect: 'D5' });
  await leave();
}
async function saveEditor() {   // #3609 "Save applies tools": Save, then wait for the toast/idle
  await page.keyboard.press('Escape'); await wait(400);
  const b = page.getByRole('button', { name: 'Save', exact: true }).first();
  if (await b.isEnabled().catch(() => false)) { await b.click(); await wait(3500); }
  return alerts();
}
async function pickInNode(nodeId, name) {
  await openNodePicker(nodeId);
  const box = menu().getByRole('textbox').first();
  if (await box.count()) { await box.fill(name); await wait(2000); }
  await menu().getByRole('button').filter({ hasText: name }).first().click(); await wait(3000);
  return alerts();
}
const alerts = () => page.locator('[role="alert"]').allInnerTexts().catch(() => []);

// Row state in the open node picker (RR 2026-12-17): type the name into the picker's search box, read the option's disabled flag + tooltip.
async function pickerRow(name) {
  const box = menu().getByRole('textbox').first();
  if (await box.count()) { await box.fill(name); await wait(2000); }
  const o = menu().getByRole('button').filter({ hasText: name }).first();
  if (!(await o.count())) return { listed: false, disabled: false, tip: '' };
  const disabled = (await o.getAttribute('aria-disabled')) === 'true' || (await o.isDisabled().catch(() => false)) || /disabled/i.test(await o.getAttribute('class') || '');
  const tip = await o.locator('xpath=ancestor-or-self::*[@aria-label][1]').getAttribute('aria-label', { timeout: 1500 }).catch(() => null)
    || await o.locator('[aria-label]').first().getAttribute('aria-label', { timeout: 1500 }).catch(() => '') || '';
  return { listed: true, disabled, tip };
}
async function openParent(p) { await leave(); await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); }
async function openNodePicker(nodeId) {
  await page.keyboard.press('Escape'); await wait(400);
  await page.locator(`.react-flow__node[data-id="${nodeId}"]`).click({ force: true }); await wait(1200);
  await page.getByTestId('pipeline-agent-node-picker').click({ force: true }); await wait(3500);
  for (let i = 0; i < 6; i++) { const t = await menu().innerText().catch(() => ''); if (/QA5-|No agents/.test(t)) return t; await wait(2000); }   // rows load late on the first open (run 14 read "")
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
  await leave();
  await openApp(`pipelines/all/${pl.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  const r = await waitReply(/Ref: QA5-/, 150000);
  return r.text;
}
async function thinking(marker) {   // expand "Thought for N secs" and the child step; never throws (a refused run has no marker)
  const m = messages().filter({ hasText: marker }).first();
  if (!(await m.count())) { info('no reply carries the marker: thinking steps not read', marker); return ''; }
  info('chat turns after the run (user + replies)', await messages().count());
  const t = m.getByText(/Thought for/).first();
  if (await t.count()) { await t.click().catch(() => {}); await wait(1200); }
  const inner = m.getByText(/subagent|subpipe/i).first();
  if (await inner.count()) { await inner.click().catch(() => {}); await wait(1200); }
  return m.innerText({ timeout: 8000 }).catch(() => '');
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
  probeA = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-probe-a'), description: 'QA5 UJ-PIPELINE-005 picker probe (agent)', type: 'interface', versions: ver('pipeline', parentYaml('AskAgent', '')) } });
  probeB = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-probe-b'), description: 'QA5 UJ-PIPELINE-005 picker probe (pipeline)', type: 'interface', versions: ver('pipeline', parentYaml('AskPipe', '')) } });
  await wrapAndLink(parentA, subAgent);   // fixture: the relation the node picker should create on Save (D5)
  parentB = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-parent-b'), description: 'QA5 UJ-PIPELINE-005 parent (sub-pipeline)', type: 'interface', versions: ver('pipeline', parentYaml('AskPipe', names.pipe)) } });
  await wrapAndLink(parentB, subPipe);
  await note('fixtures', fixtures);
});

await step(1, 'Parent A: the node picker before and after attaching the sub-agent under TOOLS (D1 known gap)', async () => {
  await openParent(parentA);
  const before = await openNodePicker('AskAgent');
  await shot('1-picker-before', menu());
  await expect('D1 (known gap, other journey): the node picker offers the unattached sub-agent, as on dev', before.includes(names.agent), before, { defect: 'D1' });
  await page.keyboard.press('Escape'); await wait(400);
  await probePick('AskAgent', probeA, names.agent);
  await openParent(parentA);
  await expect('the sub-agent is listed under TOOLS (parent A, linked by API fixture)', (await toolsText()).includes(names.agent), await toolsText());
  const after = await openNodePicker('AskAgent');
  await expect('after picking, the node picker lists the sub-agent', after.includes(names.agent), after);
  await page.keyboard.press('Escape'); await wait(400);
  const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
  await expect('the AskAgent node has no validation error', issues.length === 0, issues);
});

await step(2, 'Run parent A: the sub-agent answers with its marker, the task reaches it, and the thinking steps show the delegation', async () => {
  const t = await runInChat(parentA, `say hello code ${CODE}`);
  await expect('reply carries the sub-agent marker', t.includes(M('AGENT')), t.slice(-250), { defect: 'D5' });
  await expect('the delegated task reached the sub-agent (code echoed)', t.includes(CODE), t.slice(-250), { defect: 'D5' });
  const th = await thinking(M('AGENT'));
  await shot('2-thinking');
  await expect('the thinking steps name the sub-agent step', th.includes(names.agent), th.slice(0, 500), { defect: 'D5' });
  await expect('no chat_history is passed to the sub-agent', !/chat_history/i.test(th), th.slice(0, 500));
});

await step(3, 'Parent B: attach the sub-pipeline under TOOLS; the node picker lists it and the node is valid', async () => {
  await openParent(parentB);
  await probePick('AskPipe', probeB, names.pipe);
  await openParent(parentB);
  await expect('the sub-pipeline is listed under TOOLS (parent B, linked by API fixture)', (await toolsText()).includes(names.pipe), await toolsText());
  const m = await openNodePicker('AskPipe');
  await shot('3-picker', menu());
  await expect('the node picker lists the sub-pipeline', m.includes(names.pipe), m);
  await page.keyboard.press('Escape'); await wait(400);
  const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
  await expect('the AskPipe node has no validation error', issues.length === 0, issues);
});

await step(4, 'Run parent B: the sub-pipeline answers with its marker, the task reaches it, and the thinking steps show the delegation', async () => {
  const t = await runInChat(parentB, `say hello code ${CODE}`);
  await expect('reply carries the sub-pipeline marker', t.includes(M('PIPE')), t.slice(-250), { defect: 'D5' });
  await expect('the delegated task reached the sub-pipeline (code echoed)', t.includes(CODE), t.slice(-250), { defect: 'D5' });
  const th = await thinking(M('PIPE'));
  await shot('4-thinking');
  await expect('the thinking steps name the sub-pipeline step', th.includes(names.pipe), th.slice(0, 500), { defect: 'D5' });
  await expect('no chat_history is passed to the sub-pipeline', !/chat_history/i.test(th), th.slice(0, 500));
});

await step(5, 'Swarm agent: attaching it under TOOLS is refused with the swarm message and the node picker does not offer it', async () => {
  await openParent(parentA);
  const al = [];
  const m = await openNodePicker('AskAgent');
  await shot('5-picker', menu());
  const sw = await pickerRow(names.swarm);
  await shot('5-picker-search', menu());
  await expect('D3 (4828/4829): the node picker lists the Swarm agent greyed out (search by name finds it), as on dev', sw.listed && sw.disabled, sw, { defect: 'D3' });
  await expect('D3: the Swarm row carries the exact tooltip (has Swarm Mode enabled ... only supported in direct chat)', SWARM_RX.test(sw.tip), sw, { defect: 'D3' });
  const part = await pickerRow('sw');   // 4829 step 3: partial name, list filtered, Swarm row still greyed
  await expect('4829: partial search "sw" still shows the Swarm agent greyed out (not "No agents found")', part.listed && part.disabled, part);
  await menu().getByRole('textbox').first().fill(''); await wait(2000);
  const cleared = await menu().innerText();
  await shot('5-search-cleared', menu());
  await expect('4829: clearing the search brings the full list back, Swarm row still greyed', cleared.includes(names.t('T2')) && (await pickerRow(names.swarm)).disabled, cleared.slice(0, 300));
  info('observed on NG vs dev', 'dev greys the Swarm row out in the node picker with the tooltip "The <name> agent has Swarm Mode enabled and can\'t be added as a tool. Swarm agents are only supported in direct chat."; NG shows an alert in TOOLS with "cannot" and does not list the row');
});

await step(6, 'Nesting depth: a 3-tier agent attaches; a 4-tier agent is disabled with the nesting tooltip (dev) — what NG does', async () => {
  await openParent(parentA);
  const a1 = [];
  const m = await openNodePicker('AskAgent');
  const r1 = await pickerRow(names.t('T1'));
  await shot('6-picker', menu());
  const r2 = await pickerRow(names.t('T2'));
  await expect('the 3-tier agent T2 is selectable in the picker (dev)', r2.listed && !r2.disabled, r2);
  await expect('D2 (4830/4832; owner: limit now 6 tiers, picker disabled reason still open #3542): the 4-tier agent T1 is greyed out in the node picker with the exact nesting tooltip, as on dev', r1.disabled && r1.tip.includes(NEST(names.t('T1'))), { row: r1, alerts: a1 }, { defect: 'D2' });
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
  await expect('D7 (was BUG-pj5-4): the editor does not flag or block chat_history on an Agent node, as on dev', !issues.join(' ').includes('chat_history'), issues, { defect: 'D7' });
});


// ---- re-run 2026-12-18 additions: TMS 4832, 4833, 0818, 0823, 0805 (dev walked first, old/rr5-*.png) ----
const SWARM_TIP = n => `The ${n} agent has Swarm Mode enabled and can't be added as a tool. Swarm agents are only supported in direct chat.`;
const T1 = () => fixtures[names.t('T1')];
async function versionsOf(id) { const r = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${id}`); return r.json; }
async function setDefaultVersion(id, versionName) {   // NG (as J8): open the version menu, switch to the version, then the menu item "Set as default" + confirm
  await leave();
  await openApp(`agents/latest/${id}`, page.getByRole('button', { name: 'Save As Version' }));
  const vm = () => page.getByRole('menu').filter({ hasText: /Versions/i }).first();
  await page.getByTestId('version-selector-trigger').click(); await vm().waitFor({ timeout: 15000 }); await wait(1500);
  await vm().getByRole('menuitem', { name: new RegExp('^' + versionName) }).click(); await wait(3500);
  await page.getByTestId('version-selector-trigger').click(); await vm().waitFor({ timeout: 15000 }); await wait(1500);
  await vm().getByRole('menuitem', { name: 'Set as default' }).click(); await wait(1000);
  await page.getByRole('dialog').getByRole('button', { name: /Set as a default/ }).click(); await wait(3500);
  await page.keyboard.press('Escape'); await wait(500);
  info(`default version of agent ${id} set to ${versionName}`, (await versionsOf(id)).meta);
}
async function setSwarm(agentId, on) {   // fixture write (API), the toggle UI itself is not the subject
  const d = (await versionsOf(agentId)); const vd = d.version_details;
  const r = await api('PUT', `/elitea_core/version/prompt_lib/${PID}/${agentId}/${vd.id}`, { name: vd.name, instructions: vd.instructions, tags: [], llm_settings: vd.llm_settings, meta: { ...vd.meta, internal_tools: on ? ['swarm'] : [] }, conversation_starters: [], variables: [], tools: vd.tools || [], agent_type: vd.agent_type || 'openai' });
  info(`swarm ${on ? 'on' : 'off'} for agent ${agentId}`, r.status);
}
const rowOf = async (name) => { await openParent(probeA); await openNodePicker('AskAgent'); return pickerRow(name); };

await step(8, 'ELITEA-4832: the nesting state follows the default version (base -> v-shallow -> base)', async () => {
  const t1 = T1(); const base = await rowOf(names.t('T1'));
  await shot('8-base', menu());
  await expect('4832 step 1: with base as default the 4-tier agent T1 is greyed out with the nesting tooltip (dev)', base.disabled && base.tip.includes(NEST(names.t('T1'))), base, { defect: 'D2' });
  const vs = (await versionsOf(t1.id)).versions.find(v => v.name === 'v-shallow');
  info('T1 has a shallow version', !!vs);
  if (!vs) { await openApp(`agents/latest/${t1.id}`, page.getByRole('button', { name: 'Save As Version' })); await page.getByRole('button', { name: 'Save As Version' }).click(); const dlg = page.getByRole('dialog'); await dlg.getByRole('textbox').first().fill('v-shallow'); await dlg.getByRole('button', { name: 'Save' }).click(); await wait(4000); }
  await setDefaultVersion(t1.id, 'v-shallow');
  const sh = await rowOf(names.t('T1'));
  await shot('8-shallow', menu());
  await expect('4832 step 3: with v-shallow as default T1 is enabled, no tooltip (dev)', sh.listed && !sh.disabled, sh);
  await setDefaultVersion(t1.id, 'base');
  const b2 = await rowOf(names.t('T1'));
  await shot('8-base-again', menu());
  await expect('4832 step 5: with base as default again T1 is greyed out with the nesting tooltip (dev)', b2.disabled && b2.tip.includes(NEST(names.t('T1'))), b2, { defect: 'D2' });
});

await step(9, 'ELITEA-4833: toggling Swarm Mode changes availability; the Swarm reason wins over nesting', async () => {
  const tg = fixtures[names.swarm]; const t1 = T1();
  const on1 = await rowOf(names.swarm);
  await expect('4833 step 1: Swarm on -> row greyed with the Swarm tooltip', on1.disabled && on1.tip.includes(SWARM_TIP(names.swarm)), on1);
  await setSwarm(tg.id, false); const off = await rowOf(names.swarm);
  await shot('9-off', menu());
  await expect('4833 step 2: Swarm off -> row enabled, no tooltip', off.listed && !off.disabled, off);
  await setSwarm(tg.id, true); const on2 = await rowOf(names.swarm);
  await expect('4833 step 3: Swarm on again -> greyed with the Swarm tooltip', on2.disabled && on2.tip.includes(SWARM_TIP(names.swarm)), on2);
  await setSwarm(t1.id, true); const both = await rowOf(names.t('T1'));
  await shot('9-swarm-wins', menu());
  await expect('4833 step 4: Swarm on for the 4-tier T1 -> the Swarm tooltip, not the nesting tooltip', both.disabled && both.tip.includes(SWARM_TIP(names.t('T1'))) && !both.tip.includes('nests agents too deeply'), both, { defect: 'D2' });
  await setSwarm(t1.id, false); await setSwarm(tg.id, false);   // clean up (step 5)
  info('4833 step 5 clean-up done (both agents Swarm off)', true);
});

const mapYaml = (mapping) => `state:
  input:
    type: str
  messages:
    type: list
entry_point: AskAgent
nodes:
  - id: AskAgent
    type: agent
    input: [input]
    output: [messages]
    tool: ${names.agent}
    input_mapping:
${mapping}    transition: END
`;
await step(10, 'ELITEA-0818: chat_history cleared shows empty, not [], and is absent from the YAML', async () => {
  const pl = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-o818'), description: 'QA5 UJ-PIPELINE-005 TMS 0818', type: 'interface', versions: ver('pipeline', mapYaml("      task:\n        type: fixed\n        value: Run\n      chat_history:\n        type: fixed\n        value: []\n")) } });
  await wrapAndLink(pl, subAgent);
  await openParent(pl);
  await page.locator('.react-flow__node[data-id="AskAgent"]').click({ force: true }); await wait(1500);
  const panel = await page.locator('body').innerText();
  await shot('10-panel');
  await expect('0818 step 1: saved with chat_history [] (editor shows no error, node is configured)', !/Not configured/.test(panel), panel.slice(0, 200));
  await page.getByRole('tab', { name: /YAML/i }).click().catch(() => page.getByText('YAML', { exact: true }).first().click()); await wait(2000);
  const y = await page.locator('.monaco-editor, .cm-content, textarea').first().innerText().catch(() => '');
  await shot('10-yaml');
  await expect('0818 step 2: the YAML keeps chat_history: [] on the Agent node', /chat_history/.test(y), y.slice(0, 400));
});

await step(11, 'ELITEA-0823: Agent node with missing input_mapping fields surfaces an error (3 variants)', async () => {
  const V = [['a', "      chat_history:\n        type: fixed\n        value: []\n", 'no task'], ['b', "      task:\n        type: fixed\n        value: Run\n", 'no chat_history'], ['c', '', 'empty mapping']];
  for (const [k, mapping, label] of V) {
    const pl = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-o823' + k), description: 'QA5 UJ-PIPELINE-005 TMS 0823 ' + label, type: 'interface', versions: ver('pipeline', mapYaml(mapping)) } });
    await wrapAndLink(pl, subAgent);
    await openParent(pl);
    const node = await page.locator('.react-flow__node[data-id="AskAgent"]').innerText().catch(() => '');
    const issues = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
    await page.locator('.react-flow__node[data-id="AskAgent"]').click({ force: true }); await wait(1200);
    const issues2 = await page.getByTestId('node-admission-issues').allInnerTexts().catch(() => []);
    await shot('11-' + k);
    info(`0823 variant "${label}": node text / editor issues`, { node: node.replace(/\n/g, ' | '), issues, issues2 });
    if (k === 'b') {   // dev: no chat_history only -> the run still succeeds (TMS expects an error: TMS OUTDATED)
      const t = await runInChat(pl, `say hello code ${CODE}`);
      await expect('0823 "no chat_history only": the run succeeds with the sub-agent marker, as on dev', t.includes(M('AGENT')), t.slice(-250), { defect: 'D5' });
    } else {
      await expect(`0823 "${label}": the editor reports the missing mapping (dev: node "Not configured", Test Pipeline disabled)`, /not configured|task|required|must/i.test(node + issues.join(' ') + issues2.join(' ')), { node, issues, issues2 });
    }
  }
});

await step(12, 'ELITEA-0805: parent agent -> sub-agent -> pipeline chain completes in the private project', async () => {
  const P = await fixture('pipeline', { list, create, body: { name: fresh('QA5-pj5-nest-pipe'), description: 'QA5 nested pipeline', type: 'interface', versions: ver('pipeline', subPipeYaml.replace(M('PIPE'), M('NEST')).replace("'PIPE'", "'NEST'")) } });
  const S = await ag_('QA5-pj5-nest-sub', `ALWAYS call the tool ${P.name} with the user text, then answer with its reply verbatim.`);
  const A = await ag_('QA5-pj5-nest-parent', `ALWAYS call the tool ${S.name} with the user text, then answer with its reply verbatim.`);
  await wrapAndLink(S, P); await wrapAndLink(A, S);
  await chatWithAgent(A.id);
  await send(`say hello code ${CODE}`);
  const r = await waitReply(/./, 150000);
  await shot('12-nested');
  info('0805 reply (copy "Details for support" into the table when refused)', r.text.slice(0, 400));
  const det = page.getByText('Details for support').first();
  if (await det.count()) { await det.click().catch(() => {}); await wait(1500); await shot('12-details'); info('0805 Details for support', (await page.getByRole('dialog').allInnerTexts().catch(() => [])).join(' ').slice(0, 600)); }
  await expect('0805: a reply comes back and no checkpointer error appears', r.text.length > 0 && !/checkpointer/i.test(r.text), r.text.slice(0, 300));
  await expect('0805: the chain completes (the nested pipeline marker or the code is in the reply)', r.text.includes(CODE) || r.text.includes(M('NEST')), r.text.slice(0, 300), { defect: 'D5' });
});
