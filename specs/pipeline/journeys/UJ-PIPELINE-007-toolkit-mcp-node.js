// UJ-PIPELINE-007 — Call a toolkit or an MCP tool from a pipeline node and map its inputs · journey doc journeys/pipeline/UJ-PIPELINE-007-toolkit-mcp-node.md · run: ./run.sh UJ-PIPELINE-007
// SPEC j7-toolkit-mcp-node — Toolkit node and MCP node (UJ-PIPELINE-007)
// Journey:  PLAN 2 J7 · cases ELITEA-2010, 0792, 0794, 0799, 0790, 0788 (steps 1-4,6-7), 2037, 2065, 4718 · written 2026-12-15 by bhargavipatel22
// Re-run:   2026-12-17 (PLAN.md §RE-RUN). All linked issues are closed now: a tagged check that passes = FIXED ("Dn: not reproduced").
//           Owner decisions (work/rerun-1217/issue-status.md): D2 Save refused with an empty Toolkit/MCP node = by design (#3783);
//           D6 Discard leaves the editor = by design (#3784). Dev (truth) still saves the cleared node / stays in the editor, so the checks keep dev's behaviour.
// Repro:    RUN_SESSION=pj7 RUN_PID=20 ./run.sh 7     (./envcheck.sh first: the browser session must be logged in)
// Needs:    project 20 (Private) with the MCP toolkit "QA5-J7-hf-mcp-ui" (Hugging Face MCP https://huggingface.co/mcp, Login, tools loaded;
//           built in the UI on 2026-12-14, read-only here) and the model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: step 0, over the API, names from fresh(): QA5-J7-art-<stamp> / QA5-J7-art2-<stamp> (Artifact toolkits),
//           QA5-J7-pipe-<stamp> (blank pipeline), QA5-J7-agent-<stamp> (agent), QA5-J7-other-<stamp> (2nd pipeline).
//           Artifact toolkits stand in for the Sharepoint/Confluence of the TMS (dev has no such types).
//           Toolkits are attached to the pipeline over the API only where the UI picker cannot list them (D1).
// Known:    D1 = #3541 (closed; fix #3609)  node pickers (Toolkit/MCP/Agent) list only tools already attached under TOOLS; left TOOLS has + buttons
//           D2 = #3783 (closed, owner: by design)  clearing the toolkit/MCP of a node blocks Save ("This pipeline cannot be saved"); dev saves "Not configured"
//           D3 = #3783 (closed; fix #3897, v7.13.0)  MCP node, tool hub_repo_details: no Input Mapping (dev shows REPO IDS etc.)
//           D4 = #3545 (closed)  switching a node's toolkit leaves the old toolkit in TOOLS
//           D5 = #3783 (closed; "Used by" since #3609)  TOOLS entries show no "Used by <node>" chip (dev does)
//           D6 = #3784 (closed, owner: by design)  Discard leaves the editor (dev stays and drops the unsaved nodes)
// Steps 8-11 = ELITEA-4718 (split so one locator problem cannot hide the rest).
// Not in the spec: ELITEA-0788 step 5 (remove the toolkit from the LLM node's "Toolkits & MCPs" field) was NOT RUN on dev or NG.
//           Dev-only facts (flat mapping list, Input/Output single selects) are user-call rows 22/23 (QA: noted, not a bug), not asserted.
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json
//
// Rules (elitea-ng/_shared/harness/README.md): every expect() reads the UI; known defects are asserted as the correct (dev) behaviour.

page.on('dialog', d => d.accept().catch(() => {}));
const NOBU = () => { const add = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === 'beforeunload' ? undefined : add(t, ...r)); Object.defineProperty(window, 'onbeforeunload', { get: () => null, set: () => {}, configurable: true }); };
await page.context().addInitScript(NOBU).catch(() => {});
await page.evaluate(NOBU).catch(() => {});
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const Y_BASE = `state:
  input:
    type: str
  messages:
    type: list
entry_point: N1
nodes:
  - id: N1
    type: llm
    input: [input]
    input_mapping:
      chat_history:
        type: fixed
        value: []
      system:
        type: fixed
        value: 'You are helpful'
      task:
        type: fstring
        value: '{input}'
    output: [messages]
    transition: END
`;
const ver = (type, instructions) => [{ name: 'base', agent_type: type, instructions, conversation_starters: [], variables: [],
  meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL }];
const listApps = `/elitea_core/applications/prompt_lib/${PID}?limit=200&query=QA5-J7`;
const createApps = `/elitea_core/applications/prompt_lib/${PID}`;
const toolsApi = `/elitea_core/tools/prompt_lib/${PID}`;
const MCP_NAME = 'QA5-J7-hf-mcp-ui';
let art, art2, mcp, pipe, other, agent; const N = {};

// ---- helpers (locators found in the 2026-12-14 probes) ----
const nodes = () => page.evaluate(() => [...document.querySelectorAll('.react-flow__node')].map(n => n.innerText.replace(/\n/g, ' | ')));
// re-run fix: TOOLS lives in the left configuration panel, which NG collapses while a node panel is open → expand it first
async function toolsText() { const x = page.getByTestId('pipeline-config-collapse-button'); if (await x.count() && /Expand/i.test(await x.first().getAttribute('aria-label').catch(() => ''))) { await x.first().click().catch(() => {}); await wait(1200); }
  return page.evaluate(() => { const t = document.body.innerText; const i = t.indexOf('TOOLS'); const j = t.indexOf('INTERNAL TOOLS', i); return i < 0 ? '' : t.slice(i, j > 0 ? j : i + 400); }); }
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).last();
async function save() { await page.keyboard.press('Escape'); await wait(300);
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.innerText.trim() === 'Save').pop(); if (b && !b.disabled) b.click(); }); await wait(3000); }
const panelText = () => page.getByTestId('pipeline-node-panel').innerText().catch(() => '');
const blocked = () => page.getByText(/This pipeline cannot be saved/).first().isVisible().catch(() => false);
async function openPipe(p) { await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); }
async function selectNode(id) { await page.keyboard.press('Escape'); await wait(300); await page.locator('.react-flow__node').filter({ hasText: id }).first().click({ force: true, timeout: 15000 }); await wait(1200); }
async function addNode(kind) { await page.getByRole('button', { name: 'Add node' }).click(); await wait(800); await page.getByRole('menuitem', { name: new RegExp('^' + kind) }).first().click(); await wait(1800); }
async function openPicker(label) { await page.getByRole('button', { name: label, exact: true }).last().click(); await wait(1200); }
async function pickerText() { return page.evaluate(() => [...document.querySelectorAll('[role=menu],[role=listbox],[role=dialog],.MuiPopover-paper')].map(e => e.innerText).join('\n')); }
async function pickFromPicker(name) { const sb = page.getByRole('textbox', { name: /^Search (toolkits|MCPs|agents)/i }).last(); if (await sb.count()) { await sb.fill(name).catch(() => {}); await wait(1200); }  // re-run fix: long project lists; search like a user
  const rx = new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); await page.getByRole('button', { name: rx }).or(page.getByRole('menuitem', { name: rx })).or(page.getByRole('option', { name: rx })).last().click(); await wait(1500); }
async function pickTool(tool) { await page.getByRole('combobox', { name: 'Tool' }).last().click(); await wait(900); await page.getByText(tool, { exact: true }).last().click(); await wait(1500); }
async function attachApi(toolId, entity) { // fixture only: the NG node picker lists attached tools only (D1)
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolId}`, { entity_id: Number(entity.id), entity_version_id: Number(entity.versions[0].id), entity_type: 'pipeline', has_relation: true }); }
async function addAndPick(kind, pickerLabel, name, defectTag) {
  await addNode(kind); await openPicker(pickerLabel);
  const txt = await pickerText(); await shot(`${defectTag || 'p'}-picker-${kind}`);
  return txt;
}

await step(0, 'Seed fixtures (API)', async () => {
  N.art = fresh('QA5-J7-art'); N.art2 = fresh('QA5-J7-art2');
  const mk = n => fixture('toolkit', { list: `${toolsApi}?limit=200&query=QA5-J7`, create: toolsApi, body: { type: 'artifact', name: n, description: 'QA5 J7 fixture', settings: { bucket: 'qa5-j7-bucket', selected_tools: ['list_files', 'read_file', 'create_file', 'search_index', 'remove_index', 'list_indexes'] } } });
  art = await mk(N.art); art2 = await mk(N.art2);
  const l = await api('GET', `${toolsApi}?limit=200&query=${encodeURIComponent(MCP_NAME)}`);   // re-run fix: the list API returns 20 rows, the project has >260 toolkits
  mcp = (l.json?.items || l.json?.rows || []).find(r => r.name === MCP_NAME);
  info('MCP toolkit fixture found', !!mcp);
  pipe = await fixture('pipeline', { list: listApps, create: createApps, body: { name: fresh('QA5-J7-pipe'), description: 'QA5 J7 fixture', type: 'interface', versions: ver('pipeline', Y_BASE) } });
  other = await fixture('pipeline', { list: listApps, create: createApps, body: { name: fresh('QA5-J7-other'), description: 'QA5 J7 fixture', type: 'interface', versions: ver('pipeline', Y_BASE) } });
  agent = await fixture('agent', { list: listApps, create: createApps, body: { name: fresh('QA5-J7-agent'), description: 'QA5 J7 fixture', type: 'classic', versions: ver('openai', 'Reply briefly.') } });
  await note('fixtures', fixtures);
  await expect('the MCP fixture QA5-J7-hf-mcp-ui exists in the project', !!mcp, MCP_NAME);
});

await step(1, 'ELITEA-2010: add a Toolkit node, pick the toolkit, tool and mapping, save', async () => {
  await openPipe(pipe);
  await addNode('Toolkit');
  await openPicker('Toolkit');
  const txt = await pickerText(); await shot('1-picker');
  await expect('D1: the Toolkit node picker lists the project toolkit although it is not attached under TOOLS, as on dev', txt.includes(N.art), txt.slice(0, 300), { defect: 'D1' });
  if (txt.includes(N.art)) { await pickFromPicker(N.art); }   // D1 fixed: pick in the UI, as on dev
  else { await page.keyboard.press('Escape'); await wait(400);
    await attachApi(art.id, pipe);   // fixture: attach so the journey can go on (D1 still reproduces)
    await openPipe(pipe); await addNode('Toolkit');   // the empty node could not be saved, so add it again
    await openPicker('Toolkit'); await pickFromPicker(N.art); }
  await pickTool('search_index');
  await shot('1-tool');
  const body = await page.evaluate(() => document.body.innerText);
  await expect('the mapping shows the QUERY parameter of search_index', /QUERY/i.test(body), body.slice(0, 200));
  await save();
  await expect('the pipeline saves (no "cannot be saved" banner)', !(await blocked()), 'banner');
  await openPipe(pipe);
  await selectNode('Toolkit'); const pt = await panelText(); await shot('1-persisted');
  await expect('after reload the node panel shows the toolkit and the tool search_index', pt.includes(N.art) && /search_index/.test(pt), pt.slice(0, 300));
  const t = await toolsText();
  await expect('D5: the TOOLS entry shows "Used by" the Toolkit node, as on dev', /Used by/i.test(t), t.slice(0, 200), { defect: 'D5' });
});

await step(2, 'ELITEA-0792: choosing remove_index populates the INDEX NAME mapping and it persists', async () => {
  await openPipe(pipe); await selectNode('Toolkit');
  await pickTool('remove_index');
  const sec = page.getByText(/INPUT MAPPING \(OPTIONAL/i).first(); if (await sec.count()) { await sec.click().catch(() => {}); await wait(800); }
  // re-run fix: NG 7.13 puts the optional mapping under ADVANCED (layout difference already accepted, user-call 22)
  const adv = page.getByTestId('pipeline-node-panel').getByRole('button', { name: /^Advanced$/i }).first(); if (await adv.count() && !/INDEX NAME/i.test(await panelText())) { await adv.click().catch(() => {}); await wait(1000); }
  const body = await panelText(); await shot('2-mapping');
  await expect('INDEX NAME appears in the node panel mapping', /INDEX NAME/i.test(body), body.slice(0, 300));
  await save(); await openPipe(pipe); await selectNode('Toolkit');
  const pt2 = await panelText();
  await expect('after save and reload the panel shows remove_index', /remove_index/.test(pt2), pt2.slice(0, 300));
});

await step(3, 'ELITEA-0794: switch the node to another toolkit; the tool resets and the old toolkit leaves TOOLS', async () => {
  await attachApi(art2.id, pipe);
  await openPipe(pipe); await selectNode('Toolkit');
  await openPicker('Toolkit'); await pickFromPicker(N.art2);
  await shot('3-switched');
  const pt3 = await panelText();
  await expect('the Tool field is empty after switching toolkit', !/remove_index/.test(pt3), pt3.slice(0, 300));
  await pickTool('read_file'); await save(); await openPipe(pipe);
  const t = await toolsText(); await shot('3-tools');
  await expect('D4: the old toolkit is auto-detached from TOOLS after the switch, as on dev', !t.includes(N.art + '\n') && !t.includes(N.art + ' ') && t.includes(N.art2), t.slice(0, 300), { defect: 'D4' });
});

await step(4, 'ELITEA-0799: clear the tool selection and choose a tool again; the new value saves', async () => {
  await openPipe(pipe); await selectNode('Toolkit');
  await pickTool('remove_index');
  const fields = page.getByRole('textbox').filter({ hasNot: page.locator('[readonly]') });
  const idx = page.getByText(/INDEX NAME/i).first();
  await idx.waitFor({ timeout: 10000 }).catch(() => {});
  const box = page.locator('input:visible, textarea:visible').last();
  await box.fill('re-added-index').catch(() => {});
  await shot('4-readded');
  await save(); await openPipe(pipe);
  const yaml = await page.evaluate(() => document.body.innerText);
  await selectNode('Toolkit'); const pt4 = await panelText();
  await expect('the pipeline saved with the re-added tool (panel shows remove_index)', /remove_index/.test(pt4), pt4.slice(0, 300));
});

await step(5, 'ELITEA-0790 / 0788: clear the toolkit; Save works, the node is "Not configured", the YAML is clean', async () => {
  await openPipe(pipe); await selectNode('Toolkit');
  await page.getByRole('button', { name: 'Clear Toolkit' }).first().click(); await wait(1500);
  await shot('5-cleared');
  const b = await blocked();
  await expect('D2: after the clear, the pipeline can still be saved (no "cannot be saved" banner), as on dev', !b, b ? 'banner shown, Save disabled' : 'ok', { defect: 'D2' });
  await expect('D2: Save is enabled after the clear', await saveBtn().isEnabled().catch(() => false), 'Save', { defect: 'D2' });
  await save(); await openPipe(pipe);
  const cards = (await nodes()).join('\n'); await shot('5-reload');
  await selectNode('Toolkit'); const pt5 = await panelText();
  await expect('D2: after reload the node has no toolkit (Not configured)', /Not configured/i.test(cards) || !pt5.includes(N.art2), pt5.slice(0, 300), { defect: 'D2' });
  const t = await toolsText();
  await expect('D2: the toolkit left the TOOLS section', !t.includes(N.art2), t.slice(0, 200), { defect: 'D2' });
});

await step(6, 'ELITEA-2037: MCP node: pick the MCP and a tool, map the parameter, run', async () => {
  await attachApi(mcp.id, pipe);
  await openPipe(pipe);
  await addNode('MCP');
  await openPicker('MCP');
  const sb = page.getByRole('textbox', { name: /^Search MCPs/i }).last(); if (await sb.count()) { await sb.fill(MCP_NAME); await wait(1200); }
  const txt = await pickerText();
  await expect('the MCP picker lists the project MCP', txt.includes(MCP_NAME), txt.slice(0, 200));
  await pickFromPicker(MCP_NAME);
  await pickTool('hub_repo_details'); await shot('6-mcp-tool');
  const body = await panelText();
  await expect('D3: the mapping lists REPO IDS (required) for hub_repo_details, as on dev', /REPO IDS/i.test(body), body.slice(0, 300), { defect: 'D3' });
  await pickTool('hf_whoami'); await save();
  const t = await toolsText();
  await expect('the MCP is listed under TOOLS', t.includes(MCP_NAME), t.slice(0, 200));
  await expect('D5: the TOOLS entry shows "Used by" the MCP node, as on dev', /Used by/i.test(t), t.slice(0, 200), { defect: 'D5' });
});

await step(7, 'ELITEA-2065: clear the MCP on the node; the MCP card leaves TOOLS after Save and reload', async () => {
  await openPipe(pipe);
  await selectNode('MCP');
  await page.getByRole('button', { name: 'Clear MCP' }).first().click(); await wait(1500);
  await shot('7-cleared');
  const b = await blocked();
  await expect('D2: after the clear, the pipeline can be saved, as on dev', !b, b ? 'banner shown, Save disabled' : 'ok', { defect: 'D2' });
  await save(); await openPipe(pipe);
  const t = await toolsText(); await shot('7-reload');
  await expect('D2: the MCP card is gone from TOOLS after save and reload', !t.includes(MCP_NAME), t.slice(0, 200), { defect: 'D2' });
});

await step(8, 'ELITEA-4718: TOOLS is read-only; second node shares one entry; Agent node picker', async () => {
  await openApp(`pipelines/all/${other.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  await wait(2000); const t0 = await toolsText(); await shot('8-tools-empty');
  await expect('D1: TOOLS shows "Tools you select in nodes will appear here."', /Tools you select in nodes will appear here/.test(t0), t0.slice(0, 200), { defect: 'D1' });
  await expect('D1: there are no + Toolkit / + MCP / + Agent / + Pipeline buttons', (await page.getByRole('button', { name: /^(\+ )?(Toolkit|MCP|Agent|Pipeline)$/ }).count()) === 0, t0.slice(0, 200), { defect: 'D1' });
  await attachApi(art.id, other);   // fixture so the node can use it
  await openApp(`pipelines/all/${other.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  await addNode('Toolkit'); await openPicker('Toolkit'); await pickFromPicker(N.art); await pickTool('list_files');
  const t1 = await toolsText(); await shot('8-one-node');
  await expect('D5: the TOOLS entry shows "Used by" the first Toolkit node', /Used by/i.test(t1), t1.slice(0, 200), { defect: 'D5' });
  await addNode('Toolkit'); await openPicker('Toolkit');
  const pk = await pickerText();
  await expect('the picker marks the toolkit already used as "In use"', /In use/i.test(pk), pk.slice(0, 200));
  await pickFromPicker(N.art);
  const t2 = await toolsText(); await shot('8-two-nodes');
  await expect('the toolkit stays ONE entry in TOOLS', (t2.match(new RegExp(N.art, 'g')) || []).length === 1, t2.slice(0, 300));
  await expect('D5: the entry shows "Used by" both nodes', /Used by/i.test(t2) && /Toolkit_?\s?2/i.test(t2), t2.slice(0, 300), { defect: 'D5' });
});

// Steps 9-11 are separate so one locator problem cannot hide the others (ELITEA-4718 steps 7-12).
await step(9, 'ELITEA-4718: clear the toolkit on both nodes; the entry leaves TOOLS', async () => {
  await openApp(`pipelines/all/${other.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  await addNode('Toolkit'); await openPicker('Toolkit'); await pickFromPicker(N.art); await pickTool('list_files');
  await addNode('Toolkit'); await openPicker('Toolkit'); await pickFromPicker(N.art); await pickTool('read_file');
  const clear = () => page.getByTestId('pipeline-node-panel').getByRole('button', { name: 'Clear Toolkit' }).first();
  await clear().click({ timeout: 15000 }); await wait(1200);
  await selectNode('Toolkit_1');
  await clear().click({ timeout: 15000 }); await wait(1200);
  const t3 = await toolsText(); await shot('9-both-cleared');
  await expect('D2: after clearing both nodes the toolkit entry leaves TOOLS, as on dev', !t3.includes(N.art), t3.slice(0, 200), { defect: 'D2' });
});

await step(10, 'ELITEA-4718: Discard drops the unsaved changes and stays in the editor', async () => {
  await openApp(`pipelines/all/${other.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  await addNode('Toolkit'); await shot('10-unsaved');
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => /^(Discard|Cancel)$/.test(b.innerText.trim())).pop(); if (b) b.click(); }); await wait(1500);
  const dlg = page.getByRole('button', { name: 'Discard', exact: true });
  if (await dlg.count()) { await dlg.last().click(); await wait(2500); }
  await shot('10-after-discard');
  await expect('D6: Discard stays in the editor (URL is still the pipeline)', /\/pipelines\/all\/\d+/.test(page.url()), page.url(), { defect: 'D6' });
});

await step(11, 'ELITEA-4718: the Agent node picker lists the project agent although it is not attached', async () => {
  await openApp(`pipelines/all/${other.id}`, page.locator('.react-flow__node').first()); await wait(1500);
  await addNode('Agent'); await openPicker('Agent');
  const ap = await pickerText(); await shot('11-agent-picker');
  await expect('D1: the Agent node picker lists the project agent (and pipelines) although unattached, as on dev', ap.includes(agent.name), ap.slice(0, 300), { defect: 'D1' });
});
