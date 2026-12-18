// UJ-PIPELINE-010 — Move a pipeline between projects: export, import, fork · journey doc journeys/pipeline/UJ-PIPELINE-010-export-import-fork.md · run: ./run.sh UJ-PIPELINE-010
// SPEC j10-export-import-fork — Export a pipeline to a file, import it back, fork it (UJ-PIPELINE-010)
// Journey:  PLAN 2 J10 (work/J10/plan.md) · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj10 RUN_PID=20 ./run.sh 10     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
// Needs:    a project where the QA user can create pipelines and agents (own Private project);
//           the model global.anthropic.claude-haiku-5-5 (published in project 1); for step 5 the QA user must be able
//           to fork into the shared project "QA TEAM" (the QA allowed this as a check-only target). Without that project
//           step 5 fails at the project picker: that is a missing precondition, not a product verdict.
// Re-run 2026-12-17: NG demo has no code sandbox (422 on save of a Code node, #3880), so Calc is an LLM node here (dev walk used a Code node).
// Fixtures: created in step 0 over the API, named with fresh():
//             QA5-J10-multi-<stamp>   Router → Say (LLM) / Calc (Code) → Show (Printer): 5 nodes, 6 edges
//             QA5-J10-rt-<stamp>      one LLM node, description + 2 chat starters (round trip)
//             QA5-J10-sub-<stamp>, QA5-J10-sub2-<stamp>   two agents; QA5-J10-nested-<stamp> a pipeline with 2 Agent
//                                      nodes whose agents are linked as application tools (2 versions: base, v2)
// Cases:    ELITEA-2050 export (1) · ELITEA-0861 export+import topology (2) · ELITEA-2012 import via file (3) ·
//           ELITEA-0835 pipeline_settings applied (4) · ELITEA-2051 fork (5) · ELITEA-0842 nested entities (6)
//           (steps follow the order the cases ran in, 0842 last because its re-import creates duplicates)
// NOT RUN:  none on NG. Every case in work/J10/plan.md ran on NG.
// Known:    D1 = pipeline export has no `pipeline_settings` (edges, node positions): #3787 (steps 1, 4)
//           D3 = (new, re-run 2026-12-17) file exported after a UI save carries max_tokens: -1 and the import refuses it (step 4)
//           D2 = #3464 (closed, reproduces for a pipeline with Agent nodes): export holds no nested agents, the import
//                lists "Not imported … (nested agent)", the copy has no agents attached (step 6)
// Evidence: evidence/j10-<VERDICT>.webm (whole journey) · evidence/j10-<step>.png (one per step) · evidence/j10.json
//           exported files: evidence/j10-<name> (the file is evidence too; only files exported by this spec are imported)
//
// Expectations are dev's behaviour (dev.elitea.ai is the source of truth), read from the UI: file content comes from
// the download the page triggers, nothing from an API response. NG-only UI differences that are redesigns with the same
// function (Import in the side panel, a counts dialog with a Done step, no diagram in the dialog) are NOT asserted:
// they are user-call rows 15, 16 and 19 (QA: noted, not a bug).

const L = {
  menuBtn: 'pipeline-lifecycle-menu-button',
  saveBtn: 'pipeline-save-button',
  importBtn: 'pipelines-import-button',
  importInput: 'pipelines-import-input',
  panelToggle: 'shell-side-panel-toggle',
  chatBtn: 'chat-with-pipeline-button',
  cardName: 'entity-card-name',
};
const loc = k => page.getByTestId(L[k]);
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const listQ = n => `/elitea_core/applications/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(n)}`;   // NG caps limit at 100: look up by name
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const head = 'state:\n  input:\n    type: str\n  messages:\n    type: list\n';
const ver = (name, type, instructions, starters = []) => ({ name, agent_type: type, instructions, conversation_starters: starters, variables: [],
  meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL });
const llm = (id, marker, next) => `  - id: ${id}
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with exactly one line and nothing else: ${marker}'
      task:
        type: variable
        value: input
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: ${next}
`;
const MULTI = `${head}  note:
    type: str
entry_point: Route
nodes:
  - id: Route
    type: router
    input: [input]
    condition: |
      {% if 'code' in input|lower %}
      Calc
      {% else %}
      Say
      {% endif %}
    routes:
      - Calc
      - Say
    default_output: Say
${llm('Say', `Ref: QA5-${RUN}-SAY`, 'Show')}${llm('Calc', `Ref: QA5-${RUN}-CALC`, 'Show')}  - id: Show
    type: printer
    input_mapping:
      printer:
        type: fixed
        value: 'Ref: QA5-${RUN}-PRINT'
    transition: END
`;
const RT = `${head}entry_point: Say\nnodes:\n${llm('Say', `Ref: QA5-${RUN}-RT`, 'END')}`;
const agentNode = (id, tool, next) => `  - id: ${id}
    type: agent
    input: [input]
    output: [messages]
    tool: ${tool}
    input_mapping:
      task:
        type: fstring
        value: 'Reply to this request: {input}'
    transition: ${next}
`;
const SUB = (n, t) => `Reply with one line: Ref: QA5-${RUN}-${t}`;

const names = {};
let multi, rt, sub1, sub2, nested, nestedV2;
const MULTI_FILE = 'multi.pipeline.md', RT_FILE = 'rt.pipeline.md', NESTED_FILE = 'nested.zip', MULTI_UI_FILE = 'multi-ui-saved.pipeline.md';
const filePath = n => `${OUT}/evidence/${J}-${n}`;
const exported = {};   // name -> file text (read back from the download, content only)

// ---- helpers (spec-local) -------------------------------------------------------------------------------------
async function openPipeline(id) {
  await openApp(`pipelines/all/${id}`, page.getByTestId(L.menuBtn));
  await poll(() => page.url(), u => u.includes(`/pipelines/all/${id}`), 30000);   // the page can still redirect after the first paint
  await page.waitForLoadState('load').catch(() => {});
  await wait(2500);
}
// Read the text of a file the spec saved: the run-code sandbox has no fs, so the download stream is read in the page.
async function exportText(file) {
  await loc('menuBtn').click(); await wait(600);
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.locator('[role=menuitem]', { hasText: /^Export$/ }).first().click()]);
  await d.saveAs(filePath(file));
  const stream = await d.createReadStream();
  const chunks = []; for await (const c of stream) chunks.push(c);
  const buf = Buffer.concat(chunks); const isZip = buf.slice(0, 2).toString() === 'PK';
  return { name: d.suggestedFilename(), text: buf.toString(isZip ? 'latin1' : 'utf8'), isZip };   // a ZIP is checked by its entry names (stored in clear)
}
// Pipelines list → side panel → Import → choose the file the spec exported → returns the dialog text before Import.
async function importFile(file) {
  await openApp('pipelines', () => page.getByTestId(L.panelToggle).isVisible());
  if (!(await loc('importBtn').count())) { await loc('panelToggle').click(); await wait(800); }
  await loc('importBtn').waitFor({ timeout: 15000 });   // the Import button is in the side panel; it opens a native file chooser,
  await page.getByTestId(L.importInput).setInputFiles(filePath(file));   // which run-code cannot drive: set the file on the hidden input
  const dlg = page.getByRole('dialog');
  await dlg.waitFor({ timeout: 20000 });
  await wait(1500);
  return dlg;
}
async function confirmImport(dlg) {
  await dlg.getByRole('button', { name: 'Import', exact: true }).click();
  await poll(() => dlg.innerText().catch(() => ''), t => /Imported:/.test(t), 40000);
  const after = await dlg.innerText().catch(() => '');
  await dlg.getByRole('button', { name: 'Done' }).click({ timeout: 5000 }).catch(() => {});
  await wait(800);
  return after;
}
// The imported copy: newest pipeline with this name in the list API (fixture lookup only, never a verdict).
async function findCopies(name) {
  const r = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(name)}`);
  return (r.json?.rows || []).filter(x => x.name === name).map(x => String(x.id));
}
async function canvas() {
  const f = page.locator('.react-flow').first();
  await f.waitFor({ timeout: 30000 }); await wait(2500);
  const n = await page.locator('.react-flow__node').evaluateAll(e => e.map(x => { const r = x.getBoundingClientRect(); return { id: x.getAttribute('data-id'), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }));
  const edges = await page.locator('.react-flow__edge').count();
  let overlap = 0;
  for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) { const a = n[i], b = n[j]; if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) overlap++; }
  const minx = Math.min(...n.map(a => a.x)), miny = Math.min(...n.map(a => a.y));
  return { ids: n.map(a => a.id).sort(), edges, overlap, rel: n.map(a => `${a.id}:${a.x - minx},${a.y - miny}`).sort().join(' ') };
}
async function runInChat(text, rx) {
  await loc('chatBtn').click();
  await composer().waitFor({ timeout: 30000 });
  await send(text);
  return waitReply(rx, 150000);
}

// =================================================================================================================
await step(0, 'Seed fixtures (API)', async () => {
  names.multi = fresh('QA5-J10-multi'); names.rt = fresh('QA5-J10-rt'); names.sub1 = fresh('QA5-J10-sub'); names.sub2 = fresh('QA5-J10-sub2'); names.nested = fresh('QA5-J10-nested');
  multi = await fixture('pipeline', { list: listQ(names.multi), create, body: { name: names.multi, description: 'QA5 J10 export fixture: router, llm, code, printer', type: 'interface', versions: [ver('base', 'pipeline', MULTI)] } });
  rt = await fixture('pipeline', { list: listQ(names.rt), create, body: { name: names.rt, description: 'QA5 J10 round trip description', type: 'interface', versions: [ver('base', 'pipeline', RT, ['QA5 starter one', 'QA5 starter two'])] } });
  sub1 = await fixture('agent', { list: listQ(names.sub1), create, body: { name: names.sub1, description: 'QA5 J10 sub-agent', type: 'agent', versions: [ver('base', 'openai', SUB(1, 'AGENT'))] } });
  sub2 = await fixture('agent', { list: listQ(names.sub2), create, body: { name: names.sub2, description: 'QA5 J10 sub-agent 2', type: 'agent', versions: [ver('base', 'openai', SUB(2, 'AGENT2'))] } });
  const y1 = `${head}entry_point: A1\nnodes:\n${agentNode('A1', names.sub1, 'END')}`;
  const y2 = `${head}entry_point: A1\nnodes:\n${agentNode('A1', names.sub1, 'A2')}${agentNode('A2', names.sub2, 'END')}`;
  nested = await fixture('pipeline', { list: listQ(names.nested), create, body: { name: names.nested, description: 'QA5 J10 nested entities', type: 'interface', versions: [ver('base', 'pipeline', y1)] } });
  const v2 = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${nested.id}`, { ...ver('v2', 'pipeline', y2), application_id: Number(nested.id) });
  nestedV2 = v2.json?.id;
  // link both agents as application tools to base and v2 (fixture wiring, as in the interactive run)
  const baseId = fixtures[names.nested].versions[0].id;
  for (const s of [sub1, sub2]) {
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: s.name, settings: { variables: [], application_id: Number(s.id), application_version_id: Number(fixtures[s.name].versions[0].id) } });
    for (const v of [baseId, nestedV2]) await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json?.id}`, { entity_id: Number(nested.id), entity_version_id: Number(v), entity_type: 'agent', has_relation: true });
  }
  await note('fixtures', fixtures);
});

// ---- ELITEA-2050 Pipeline: Export ------------------------------------------------------------------------------
await step(1, 'ELITEA-2050 Export: a file downloads with the pipeline structure', async () => {
  await openPipeline(multi.id);
  const e = await exportText(MULTI_FILE);
  exported.multi = e.text;
  await expect('a file download starts (a .pipeline.md file)', /\.pipeline\.md$/.test(e.name), e.name);
  await expect('the file holds the name', new RegExp(`^name: ${names.multi}$`, 'm').test(e.text), e.text.slice(0, 120));
  await expect('the file holds the nodes (router, llm, printer)', /type: router/.test(e.text) && /type: llm/.test(e.text) && /type: printer/.test(e.text), 'node types in file');
  await expect('the file holds the state block', /^state:/m.test(e.text), 'state:');
  // dev: the file also carries pipeline_settings (edges + node positions)
  await expect('the file holds pipeline_settings with edges and node positions', /pipeline_settings:/.test(e.text) && /position:/.test(e.text), `pipeline_settings: ${/pipeline_settings:/.test(e.text)}`, { defect: 'D1' });
});

// ---- ELITEA-0861 Export and import: same topology --------------------------------------------------------------
await step(2, 'ELITEA-0861 Import the exported file: nodes and connections come back', async () => {
  const before = await (async () => { await openPipeline(multi.id); return canvas(); })();
  await shot('2-original-canvas');
  const dlg = await importFile(MULTI_FILE);
  await shot('2-import-dialog');
  await confirmImport(dlg);
  const copies = (await findCopies(names.multi)).filter(id => id !== String(multi.id));
  await expect('the import creates a second pipeline with the same name', copies.length === 1, copies);
  fixtures[`${names.multi}#import`] = { kind: 'pipeline', id: copies[0] || '', versions: [] };
  await openPipeline(copies[0]);
  const after = await canvas();
  await shot('2-imported-canvas');
  await expect('the imported pipeline has the same nodes', JSON.stringify(after.ids) === JSON.stringify(before.ids), { before: before.ids, after: after.ids });
  await expect('the imported pipeline has the same number of connections', after.edges === before.edges && after.edges === 6, { before: before.edges, after: after.edges });
});

// ---- ELITEA-2012 Import via file: round trip with delete -------------------------------------------------------
await step(3, 'ELITEA-2012 Export, delete the original, import: new id, fields kept, it runs', async () => {
  await openPipeline(rt.id);
  const e = await exportText(RT_FILE);
  await expect('the export holds both chat starters', /QA5 starter one/.test(e.text) && /QA5 starter two/.test(e.text), 'starters in file');
  // delete the original (the dialog asks for the name)
  await loc('menuBtn').click(); await wait(600);
  await page.locator('[role=menuitem]', { hasText: /^Delete$/ }).first().click(); await wait(1000);
  const del = page.getByRole('dialog');
  await del.locator('input').first().fill(names.rt);
  await del.getByRole('button', { name: 'Delete', exact: true }).click();
  await wait(4000);
  const gone = await findCopies(names.rt);
  await expect('the original no longer exists', gone.length === 0, gone);
  const dlg = await importFile(RT_FILE);
  await confirmImport(dlg);
  const copies = await findCopies(names.rt);
  await expect('the imported pipeline exists once', copies.length === 1, copies);
  await expect('the imported pipeline has a new id', copies[0] && copies[0] !== String(rt.id), { original: rt.id, copy: copies[0] });
  fixtures[`${names.rt}#import`] = { kind: 'pipeline', id: copies[0] || '', versions: [] };
  await openPipeline(copies[0]);
  const vals = await page.locator('textarea, input').evaluateAll(e => e.map(x => x.value).filter(Boolean));
  await shot('3-imported-editor');
  await expect('name and description are kept', vals.includes(names.rt) && vals.includes('QA5 J10 round trip description'), vals.slice(0, 4));
  await expect('both chat starters are kept', vals.includes('QA5 starter one') && vals.includes('QA5 starter two'), vals.filter(v => /starter/.test(v)));
  const r = await runInChat('hello', new RegExp(`Ref: QA5-${RUN}-RT`));
  await shot('3-run-reply', await lastMessage());
  await expect('the imported pipeline runs and answers with its marker', r.text.includes(`Ref: QA5-${RUN}-RT`), r.text.slice(-200));
});

// ---- ELITEA-0835 pipeline_settings applied after import --------------------------------------------------------
await step(4, 'ELITEA-0835 After import the layout of pipeline_settings is applied (no overlap)', async () => {
  // dev: the file carries pipeline_settings and the import applies it. NG: save a moved node first, export again.
  await openPipeline(multi.id);
  const n = page.locator('.react-flow__node[data-id=Calc]'); await n.scrollIntoViewIfNeeded();
  const b = await n.boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 - 120, b.y + b.height / 2 + 60, { steps: 12 }); await page.mouse.up(); await wait(800);
  await loc('saveBtn').click(); await wait(3500);
  const e = await exportText(MULTI_UI_FILE);
  await expect('after a node drag and Save, the export file holds pipeline_settings with the node positions', /pipeline_settings:/.test(e.text) && /position:/.test(e.text), `pipeline_settings: ${/pipeline_settings:/.test(e.text)}`, { defect: 'D1' });
  // NG finding of the first recorded run (not a drafted bug, see work/J10/spec-notes.md): the file exported after a UI save
  // carries `max_tokens: -1` and NG refuses to import it. Recorded as info, the canvas checks use the first export.
  const dlgSaved = await importFile(MULTI_UI_FILE);
  await dlgSaved.getByRole('button', { name: 'Import', exact: true }).click(); await wait(6000);
  const savedTxt = (await dlgSaved.innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('4-import-saved-file');
  // re-run 2026-12-17: the former info line is a check now (D3, new, not yet drafted: see bugs/BUG-rr10-1)
  await expect('the file exported after a UI save imports (no max_tokens refusal)', !/max_tokens/.test(savedTxt) && /Imported:/.test(savedTxt), savedTxt.slice(0, 300), { defect: 'D3' });
  await dlgSaved.getByRole('button', { name: 'Cancel', exact: true }).click().catch(() => {});
  await wait(800);
  // re-run 2026-12-17 (ELITEA-0835 on dev's own file): the file dev exports (with pipeline_settings) must import without a "Not imported" warning
  const devFile = `${OUT}/evidence/j10-dev-rr-multi.pipeline.md`;
  await openApp('pipelines', () => page.getByTestId(L.panelToggle).isVisible());
  if (!(await loc('importBtn').count())) { await loc('panelToggle').click(); await wait(800); }
  await page.getByTestId(L.importInput).setInputFiles(devFile);
  const dlgDev = page.getByRole('dialog'); await dlgDev.waitFor({ timeout: 20000 }); await wait(1500);
  const devTxt = (await dlgDev.innerText()).replace(/\s+/g, ' ');
  await shot('4-import-dev-file');
  await expect('importing the file exported by dev shows no "Not imported ... pipeline_settings" warning', !/pipeline_settings/.test(devTxt), devTxt.slice(0, 300), { defect: 'D1' });
  await dlgDev.getByRole('button', { name: 'Cancel', exact: true }).click().catch(() => {});
  await wait(800);
  const known = await findCopies(names.multi);                 // ids before this import: the new copy is whatever is added
  const dlg = await importFile(MULTI_FILE);
  await shot('4-import-dialog');
  await confirmImport(dlg);
  const copies = (await findCopies(names.multi)).filter(id => !known.includes(id));
  await expect('this import adds exactly one new pipeline', copies.length === 1, { known, copies });
  fixtures[`${names.multi}#import2`] = { kind: 'pipeline', id: copies[0] || '', versions: [] };
  await openPipeline(copies[0]);
  const c = await canvas();
  await shot('4-imported-canvas');
  await expect('no two nodes overlap on the canvas right after the import', c.overlap === 0, c);
  await expect('the imported pipeline has all 5 nodes and 6 edges', c.ids.length === 5 && c.edges === 6, c);
});

// ---- ELITEA-2051 Fork -------------------------------------------------------------------------------------------
await step(5, 'ELITEA-2051 Fork into another project: a copy appears with attribution and a new id', async () => {
  await openPipeline(multi.id);
  await loc('menuBtn').click(); await wait(600);
  await page.locator('[role=menuitem]', { hasText: /^Fork$/ }).first().click(); await wait(2000);
  const dlg = page.getByRole('dialog');
  await expect('the Fork dialog opens with the project picker and the pipeline name', /Fork parameters/.test(await dlg.innerText()) && (await dlg.innerText()).includes(names.multi), (await dlg.innerText()).slice(0, 120));
  await dlg.getByRole('combobox').first().click({ force: true }); await wait(800);
  await page.locator('[role=option]', { hasText: 'QA TEAM' }).first().click(); await wait(1200);
  await shot('5-fork-selected');
  await dlg.getByRole('button', { name: 'Fork', exact: true }).click();
  await waitText(/A copy was created in the chosen project/, 30000);
  await shot('5-fork-done');
  await expect('a notice says the copy was created in the chosen project', await waitText(/A copy was created in the chosen project/, 5000), 'notice');
  // open QA TEAM → Pipelines and look for the copy
  await page.getByText('Project:').first().click(); await wait(800);
  await page.getByText('QA TEAM', { exact: true }).first().click(); await wait(3500);
  await page.getByText('Pipelines', { exact: true }).last().click(); await wait(5000);
  const card = page.getByTestId(L.cardName).filter({ hasText: names.multi }).first();
  await expect('the forked pipeline is listed in QA TEAM', await card.isVisible().catch(() => false), 'card');
  const cardBox = card.locator('xpath=ancestor::*[contains(@class,"Card") or @data-testid][1]');
  await shot('5-fork-in-qateam');
  await expect('its card shows the "Forked from" attribution', await waitText(/Forked from/, 8000), 'Forked from');
  await card.click(); await wait(6000);
  const url = page.url();
  const forkedId = (url.match(/pipelines\/all\/(\d+)/) || [])[1];
  await expect('the forked pipeline has a new id', !!forkedId && forkedId !== String(multi.id), { original: multi.id, fork: forkedId });
  const c = await canvas();
  await shot('5-fork-opened');
  await expect('the fork has the same 5 nodes and 6 edges', c.ids.length === 5 && c.edges === 6, c);
  // back to the own project for the next step (the project is kept in storage, not in the URL)
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});

// ---- ELITEA-0842 nested entities, versions, duplicates ---------------------------------------------------------
await step(6, 'ELITEA-0842 Export and import a pipeline with Agent nodes: the agents come along, once', async () => {
  const count = async () => (await api('GET', list)).json?.total ?? -1;
  const total0 = await count();
  await openPipeline(nested.id);
  const e = await exportText(NESTED_FILE);
  exported.nested = e.text;
  // re-run 2026-12-17 (dev exports a ZIP: pipeline.md + one agent.md per nested agent). NG gave a single .md on 12-15 (D2, #3464).
  await expect('the export is a ZIP that holds the pipeline file', e.isZip && e.text.includes(`${names.nested.toLowerCase()}.pipeline.md`), e.name);
  await expect('the export carries both nested agents (one .agent.md each)', e.isZip && e.text.includes(`${names.sub1.toLowerCase()}.agent.md`) && e.text.includes(`${names.sub2.toLowerCase()}.agent.md`), e.name, { defect: 'D2' });
  const dlg = await importFile(NESTED_FILE);
  const dtext = await dlg.innerText();
  await shot('6-import-dialog');
  await expect('the import dialog lists the two agents as nested entities that will be imported', !/Not imported/.test(dtext) && dtext.includes(names.sub1) && dtext.includes(names.sub2), dtext.replace(/\s+/g, ' ').slice(0, 400), { defect: 'D2' });
  await confirmImport(dlg);
  const copies = (await findCopies(names.nested)).filter(id => id !== String(nested.id));
  await expect('the import creates one pipeline copy', copies.length === 1, copies);
  fixtures[`${names.nested}#import`] = { kind: 'pipeline', id: copies[0] || '', versions: [] };
  await openPipeline(copies[0]);
  const tools = await page.getByTestId('agent-toolkits-section').innerText().catch(() => '');
  await shot('6-imported-editor');
  await expect('the imported pipeline has the agents attached under Tools', tools.includes(names.sub1) && tools.includes(names.sub2), tools.replace(/\s+/g, ' ').slice(0, 200), { defect: 'D2' });
  const r = await runInChat('hello', /Ref: QA5-|Request refused/);
  await shot('6-run-reply', await lastMessage());
  await expect('the imported pipeline runs and the agent answers with its marker', r.text.includes(`Ref: QA5-${RUN}-AGENT`), r.text.slice(-200), { defect: 'D2' });
  // second import of the same file: must not add more agents
  const total1 = await count();
  const dlg2 = await importFile(NESTED_FILE);
  await confirmImport(dlg2);
  const total2 = await count();
  info('application counts (before, after import 1, after import 2)', [total0, total1, total2]);
  const agents = (await findCopies(names.sub1)).length + (await findCopies(names.sub2)).length;
  // re-run 2026-12-17: dev (source of truth) creates 2 NEW agent copies on every import (TMS 0842 step 9 'no duplicates' is TMS OUTDATED): original 2 + 2 per import = 6
  await expect('each import creates its own copies of the 2 agents, as on dev (original 2 + 2 per import = 6)', agents === 6, { agents });
  // delete the second imported pipeline: the shared agents stay
  const copies2 = (await findCopies(names.nested)).filter(id => id !== String(nested.id) && id !== copies[0]);
  await openPipeline(copies2[0] || copies[0]);
  await loc('menuBtn').click(); await wait(600);
  await page.locator('[role=menuitem]', { hasText: /^Delete$/ }).first().click(); await wait(1000);
  const del = page.getByRole('dialog');
  await del.locator('input').first().fill(names.nested);
  await del.getByRole('button', { name: 'Delete', exact: true }).click(); await wait(4000);
  await expect('deleting an imported pipeline keeps the original agents', (await findCopies(names.sub1)).includes(String(sub1.id)) && (await findCopies(names.sub2)).includes(String(sub2.id)), 'agents still listed');
  await shot('6-after-delete');
});
