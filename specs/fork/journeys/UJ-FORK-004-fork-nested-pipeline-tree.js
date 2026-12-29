// UJ-FORK-004 — Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source · journey doc journeys/fork/UJ-FORK-004-fork-nested-pipeline-tree.md · run: ./run.sh UJ-FORK-004
// SPEC j4-fork-nested-pipeline-tree — UJ-FORK-004: fork the selected version of a pipeline that nests a pipeline and agents
// Journey:  JOURNEYS.md J4 (UJ-FORK-004) · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    RUN_PID=<source project> ./run.sh UJ-FORK-004        (./run.sh check first; the browser session must be logged in)
//           Target project: the Fork dialog's own list. Name it with RUN_VARS="TARGET:'<project name>'"; default = the first project offered.
// Needs:    (cross-project) TWO projects the account can write to: RUN_PID (source) and one more (target). Without a second project the Fork
//           dialog's list is empty and steps 3-7 are BLOCKED (the spec stops there and says so; it does not pass around it).
//           The model global.anthropic.claude-haiku-5-5 (published in project 1).
// Fixtures: step 0 over the API, fresh() names, a three-level tree (every entity has base + v2, only v2 is linked and forked):
//             qa5-fk4-main  pipeline: v2 = Sub (agent node → qa5-fk4-a1) → Nest (agent node → qa5-fk4-p2) → Show (printer)
//             qa5-fk4-p2    nested pipeline: v2 = Deep (agent node → qa5-fk4-a2) → Say (llm node; a printer here pauses the whole run: "How to proceed? To resume the pipeline - type anything")
//             qa5-fk4-a1, qa5-fk4-a2   agents, base says …-A1BASE / …-A2BASE, v2 says …-A1V2 / …-A2V2
//           Markers: main v2 prints `Ref: QA5-<run>-MAINV2` (base: …-MAINBASE); the source edit in step 7 makes it …-MAINV2-EDITED.
//           The forks land in the target project and are deleted in step 8.
// Known:    D1 = #4953 the Fork dialog has no Nested entities section (step 2); D2 = #4950 Fork stays enabled and the PROJECT field is blank before a project is picked
//           (step 2); D3 = #4951 no "Fork Complete" dialog and no navigation to the copy: a one-line notice, the page stays on the source (step 3).
//           Running (steps 1, 6, 7 run parts): an exhausted project usage budget ("The usage budget for this work is used up", general env bug) or
//           "This agent turn requires the current execution path." make the reply impossible; the spec then logs NOT RUN with the exact message and does not
//           fail on it. Fork contents (steps 3-7) are then judged over the API (copies, links, versions, instructions), which does not need a run.
//           Old app (dev, walked 2026-12-28, old/j4-*.png): the dialog lists the main entity and a NESTED ENTITIES section (a1, p2, a2), the success view is
//           "Fork Complete" (2 Pipelines, 2 Agents) + Got it, the copies carry "Forked from" on the list card and each fork has ONE version (the forked one,
//           named base); the copies' run prints the same marker as the source.
// Evidence: evidence/UJ-FORK-004-<VERDICT>.webm · evidence/UJ-FORK-004-<step>.png · evidence/UJ-FORK-004.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
const MODEL = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const ref = t => `Ref: QA5-${RUN}-${t}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const head = 'state:\n  input:\n    type: str\n  messages:\n    type: list\n';
const ver = (name, type, instructions, extra = {}) => ({ name, agent_type: type, instructions, conversation_starters: [], variables: [], tools: [],
  meta: { step_limit: 25, internal_tools: [] }, llm_settings: MODEL, ...extra });
const agentNode = (id, tool, next) => `  - id: ${id}\n    type: agent\n    input: [input]\n    output: [messages]\n    tool: ${tool}\n    input_mapping:\n      task:\n        type: fstring\n        value: 'Reply to this request: {input}'\n    transition: ${next}\n`;
const printer = (id, marker) => `  - id: ${id}\n    type: printer\n    input_mapping:\n      printer:\n        type: fixed\n        value: '${marker}'\n    transition: END\n`;
const llm = (id, marker) => `  - id: ${id}\n    type: llm\n    input: [input]\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with exactly one line and nothing else: ${marker}'\n      task:\n        type: variable\n        value: input\n      chat_history:\n        type: fixed\n        value: []\n    output: [messages]\n    transition: END\n`;
const mainV2 = () => `${head}entry_point: Sub\nnodes:\n${agentNode('Sub', N.a1, 'Nest')}${agentNode('Nest', N.p2, 'Show')}${printer('Show', ref('MAINV2'))}`;

const NORUN = /usage budget|requires the current execution path/i;
const N = {};            // fixture names
const S = {};            // source ids: { a1, a2, p2, main } each { id, base, v2 }
let forkOpts = [], targetName = '', targetPid = '', forks = {}, srcDlgText = '';

var L = {   // var, not const: run.sh wraps the spec in try {}
  lifecycle: () => page.getByTestId('pipeline-lifecycle-menu-button'),
  dialog: () => page.getByTestId('fork-entity-dialog'),
  targetSelect: () => page.getByTestId('fork-target-project'),
  chatBtn: () => page.getByTestId('chat-with-pipeline-button'),
  notice: () => page.getByTestId('lifecycle-notice'),
};
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
const notRun = (what, text) => info(`NOT RUN: ${what}`, String(text || '').slice(0, 200));
const blocked = async why => { await expect(`BLOCKED: ${why}`, false, why); };   // a failing check, not a crash: later steps and the cleanup still run
// openApp() always switches back to RUN_PID: a page of ANOTHER project (the fork's) is opened by setting the project first and navigating directly.
async function openAt(pid, route, ready) {
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}
const openPipeline = (pid, id, vid) => String(pid) === String(PID) ? setProject(pid).then(() => openApp(`pipelines/all/${id}${vid ? '/' + vid : ''}`, L.lifecycle())) : openAt(pid, `pipelines/all/${id}${vid ? '/' + vid : ''}`, L.lifecycle());
async function runInChat(rx) {
  await L.chatBtn().click();
  await composer().waitFor({ timeout: 30000 });
  await send('hello run');
  const r = await waitReply(new RegExp(`${rx.source}|${NORUN.source}`, 'i'), 90000).catch(e => ({ text: `NO REPLY ${e.message}` }));
  r.notRun = NORUN.test(r.text || '') || NORUN.test(await page.locator('main').innerText().catch(() => ''));
  return r;
}
async function create(kind, name, description, versions, type) {
  const row = await fixture(kind, { list: `${listUrl}&query=${encodeURIComponent(name)}`, create: createUrl, body: { name, description, type, versions: [versions[0]] } });
  const out = { id: String(row.id), base: String(fixtures[name].versions[0].id), name };
  if (versions[1]) {
    const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${row.id}`, { ...versions[1], application_id: Number(row.id) });
    if (r.status >= 300) throw new Error(`version v2 of ${name}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
    out.v2 = String(r.json.id);
  }
  return out;
}
async function link(parent, child) {   // fixture wiring: the child's v2 becomes a tool of the parent's v2
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: child.name, settings: { variables: [], application_id: Number(child.id), application_version_id: Number(child.v2) } });
  if (t.status >= 300) throw new Error(`tool ${child.name}: HTTP ${t.status}`);
  const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${t.json.id}`, { entity_id: Number(parent.id), entity_version_id: Number(parent.v2), entity_type: 'agent', has_relation: true });
  if (p.status >= 300) throw new Error(`link ${child.name} → ${parent.name}: HTTP ${p.status}`);
}
const idsByNameSafe = async (pid, name) => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100&query=${encodeURIComponent(name)}`)).json?.rows || []).filter(r => r.name === name).map(r => String(r.id));
const copiesOf = async name => ((await api('GET', `/elitea_core/applications/prompt_lib/${targetPid}?limit=100&query=${encodeURIComponent(name)}`)).json?.rows || []).filter(r => r.name === name);

await step(0, 'Seed the tree: main pipeline → agent + nested pipeline → agent (API)', async () => {
  N.a1 = fresh('qa5-fk4-a1'); N.a2 = fresh('qa5-fk4-a2'); N.p2 = fresh('qa5-fk4-p2'); N.main = fresh('qa5-fk4-main');
  S.a1 = await create('agent', N.a1, 'QA5 FK4 sub-agent', [ver('base', 'openai', `Reply with one line: ${ref('A1BASE')}`), ver('v2', 'openai', `Reply with one line: ${ref('A1V2')}`)], 'agent');
  S.a2 = await create('agent', N.a2, 'QA5 FK4 deep sub-agent', [ver('base', 'openai', `Reply with one line: ${ref('A2BASE')}`), ver('v2', 'openai', `Reply with one line: ${ref('A2V2')}`)], 'agent');
  S.p2 = await create('pipeline', N.p2, 'QA5 FK4 nested pipeline', [
    ver('base', 'pipeline', `${head}entry_point: Say\nnodes:\n${llm('Say', ref('P2BASE'))}`),
    ver('v2', 'pipeline', `${head}entry_point: Deep\nnodes:\n${agentNode('Deep', N.a2, 'Say')}${llm('Say', ref('P2V2'))}`)], 'interface');
  S.main = await create('pipeline', N.main, 'QA5 FK4 main pipeline with nested pipeline and agents', [
    ver('base', 'pipeline', `${head}entry_point: Say\nnodes:\n${llm('Say', ref('MAINBASE'))}`),
    ver('v2', 'pipeline', mainV2(), { conversation_starters: ['QA5 FK4 starter'] })], 'interface');
  await link(S.p2, S.a2); await link(S.main, S.a1); await link(S.main, S.p2);
  await note('fixtures', { S, N });
});

await step(1, 'Run the main pipeline v2 in the source project: the marker and the nested calls', async () => {
  await openPipeline(PID, S.main.id, S.main.v2);
  await expect('the pipeline opens on v2 (route carries the v2 id)', page.url().includes(`/${S.main.v2}`), page.url().replace(BASE, ''));
  const r = await runInChat(new RegExp(ref('MAINV2')));
  if (r.notRun) { notRun('the source run cannot answer in this project', r.text); return; }
  await expect('the source run prints the v2 marker', r.text.includes(ref('MAINV2')), r.text.slice(0, 160));
  await expect('the base marker is not in the reply', !r.text.includes(ref('MAINBASE')), r.text.slice(0, 80));
});

await step(2, 'Menu → Fork → "Fork parameters": main entity, nested entities, Fork disabled, project list', async () => {
  await openPipeline(PID, S.main.id, S.main.v2);
  await L.lifecycle().click(); await wait(800);
  const item = page.getByTestId('pipeline-fork-menuitem');
  if (await item.count()) await item.click(); else await page.getByRole('menuitem', { name: /^Fork$/ }).first().click();
  await L.dialog().waitFor({ timeout: 15000 });
  const d = L.dialog();
  srcDlgText = await d.innerText();
  info('fork dialog', srcDlgText);
  await expect('the dialog title reads "Fork parameters"', /Fork parameters/.test(srcDlgText), srcDlgText.slice(0, 80));
  await expect('the main entity is the pipeline, type pipeline', srcDlgText.includes(N.main) && /Type:\s*pipeline/i.test(srcDlgText), srcDlgText.slice(0, 200));
  await expect('Fork is disabled until a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isDisabled().catch(() => false), 'Fork button', { defect: 'D2' });
  const projSel = (await L.targetSelect().innerText().catch(() => '')).replace(/[\u200b\s]/g, '');
  info('PROJECT field shows', projSel || '(blank)');
  await expect('the PROJECT field shows a prompt or a project, never a blank', projSel.length > 0, JSON.stringify(projSel), { defect: 'D2' });
  // old app: a NESTED ENTITIES section lists every sub-agent and nested pipeline that will be forked with it
  await expect('a "Nested entities" section lists the nested pipeline and both agents',
    /nested entities/i.test(srcDlgText) && srcDlgText.includes(N.a1) && srcDlgText.includes(N.p2) && srcDlgText.includes(N.a2), srcDlgText.slice(0, 400), { defect: 'D1' });
  await L.targetSelect().click(); await wait(700);
  forkOpts = (await page.getByRole('option').allInnerTexts()).map(s => s.replace(/​/g, '').trim()).filter(Boolean);
  info('project options', forkOpts);
  await shot('2-options', page.getByRole('listbox'));
});

await step(3, 'Pick the target project → Fork → the copies are created', async () => {
  const cand = forkOpts.filter(o => o !== 'Select project');
  if (!cand.length) return blocked(`the Fork dialog offers no project besides "Select project" (the account has only the source project ${PID}); a second project the account can write to is needed`);
  if (TARGET && !cand.includes(TARGET)) return blocked(`the Fork dialog does not offer the project "${TARGET}" (options: ${cand.join(' | ')})`);
  targetName = TARGET || cand[0];
  await page.getByRole('option', { name: targetName, exact: true }).click(); await wait(400);
  const d = L.dialog();
  await expect('Fork becomes enabled once a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isEnabled(), targetName);
  await d.getByRole('button', { name: 'Fork', exact: true }).click();
  const done = await poll(async () => {
    const dlgTxt = await d.innerText().catch(() => '');
    const notice = await L.notice().innerText().catch(() => '');
    return /Fork Complete/.test(dlgTxt) ? `dialog:${dlgTxt}` : notice ? `notice:${notice}` : (await page.getByTestId('fork-error').innerText().catch(() => '')) ? 'error' : '';
  }, Boolean, 120000, 1000);
  info('after Fork', done);
  await expect('the fork reports success (any success message)', /Fork Complete|A copy was created|created/i.test(done || ''), done || 'nothing');
  await expect('a "Fork Complete" view names 2 Pipelines and 2 Agents (old app)', /Fork Complete/.test(done || '') && /2 Pipelines/.test(done || '') && /2 Agents/.test(done || ''), done || 'nothing', { defect: 'D3' });
  const got = page.getByRole('button', { name: 'Got it' });
  if (await got.isVisible().catch(() => false)) { await got.click(); await wait(2500); }
});

await step(4, 'The target project holds copies of the main pipeline, the nested pipeline and both agents', async () => {
  if (!targetName) return blocked('no fork (step 3)');
  const tl = await api('GET', `/projects/project/default/1`);   // lookup only
  targetPid = String((tl.json || []).find(p => p.name === targetName)?.id || '');
  for (const k of ['main', 'p2', 'a1', 'a2']) {
    const rows = await copiesOf(N[k]);
    forks[k] = rows[0];
    fixtures[`copy-${k}`] = { kind: k === 'main' || k === 'p2' ? 'pipeline' : 'agent', id: String(rows[0]?.id || '') };
    await expect(`the target project has "${N[k]}" exactly once`, rows.length === 1, `${rows.length} found`);
  }
  await expect('the copies are not the source entities (new ids)', ['main', 'p2', 'a1', 'a2'].every(k => forks[k] && String(forks[k].id) !== S[k].id), Object.values(forks).map(r => r?.id).join(','));
  await expect('the nested pipeline copy is a pipeline, the agent copies are not',
    forks.p2?.agent_type === 'pipeline' && forks.a1?.agent_type !== 'pipeline' && forks.a2?.agent_type !== 'pipeline', `${forks.p2?.agent_type} / ${forks.a1?.agent_type} / ${forks.a2?.agent_type}`);
});

await step(5, 'The fork of the main pipeline has one version and is linked to the copies of its sub-entities', async () => {
  if (!forks.main) return blocked('no fork (step 3-4)');
  await openPipeline(targetPid, forks.main.id);
  const txt = await page.locator('main').innerText();
  await shot('5-fork-tools', page.locator('main'));
  await expect('the fork page lists the agent tool and the nested pipeline tool by name', txt.includes(N.a1) && txt.includes(N.p2), txt.slice(0, 200));
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${forks.main.id}`)).json || {};
  if (false) info('fork detail keys', `${Object.keys(det).join(',')} | version_details: ${Object.keys(det.version_details || {}).join(',')} | tools: ${JSON.stringify(det.version_details?.tools || det.tools || []).slice(0, 400)}`);
  await expect('exactly one version (the forked one)', (det.versions || []).length === 1, `versions: ${(det.versions || []).map(v => v.name).join(',')}`);
  const tools = (det.version_details?.tools || []);
  const linked = k => tools.some(t => String((t.config || t.settings)?.application_id) === String(forks[k].id));
  await expect('the version is linked to the TARGET copies of a1 and p2, not to the source ones', linked('a1') && linked('p2'), tools.map(t => (t.config || t.settings)?.application_id).join(','));
  const verOf = async k => ((await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${forks[k].id}`)).json?.versions || []).map(v => String(v.id));
  const okVer = async k => { const t = tools.find(x => String((x.config || x.settings)?.application_id) === String(forks[k].id)); return !!t && (await verOf(k)).includes(String((t.config || t.settings)?.application_version_id)); };
  await expect('each link points to the copy\'s own (only) version, the selected one', (await okVer('a1')) && (await okVer('p2')), tools.map(t => (t.config || t.settings)?.application_version_id).join(','));
  await expect('no link points to a source entity', !tools.some(t => [S.a1.id, S.p2.id].includes(String((t.config || t.settings)?.application_id))), 'links checked');
  const p2d = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${forks.p2.id}`)).json || {};
  await expect('the nested pipeline copy is linked to the target copy of a2', (p2d.version_details?.tools || []).some(t => String((t.config || t.settings)?.application_id) === String(forks.a2.id)), 'p2 → a2');
  const mv = (det.version_details?.instructions || '');
  await expect('the main copy keeps the selected version (v2 content: its marker, not the base one)', mv.includes(ref('MAINV2')) && !mv.includes(ref('MAINBASE')), mv.slice(0, 120));
  for (const [k, m] of [['a1', 'A1V2'], ['a2', 'A2V2']]) {
    const d = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${forks[k].id}`)).json || {};
    const ins = d.version_details?.instructions || '';
    await expect(`the ${k} copy has one version and it is the selected one (${m}, not the base)`, (d.versions || []).length === 1 && ins.includes(ref(m)) && !ins.includes(ref(k.toUpperCase() + 'BASE')), `${(d.versions || []).length} version(s): ${ins.slice(0, 80)}`);
  }
  const pi = (p2d.version_details?.instructions || '');
  await expect('the nested pipeline copy keeps the selected version (v2: Deep → agent a2)', (p2d.versions || []).length === 1 && pi.includes(ref('P2V2')) && !pi.includes(ref('P2BASE')), pi.slice(0, 120));
  await openAt(targetPid, 'pipelines/all', page.getByTestId('entity-card-name').or(page.getByTestId('entity-list-row')));
  await wait(2000);
  const ff = (await page.getByTestId('entity-card-forked-from').count()) + (await page.getByTestId('entity-row-forked-from').count());
  info('Forked from marks on the target pipelines list (card + table)', ff);
  await expect('the target pipelines list marks the copies as "Forked from" (main and nested pipeline: at least 2)', ff >= 2, String(ff));
});

await step(6, 'Run the fork in the target project: same output as the source, nested copies called', async () => {
  if (!forks.main) return blocked('no fork (step 3-4)');
  await openPipeline(targetPid, forks.main.id);
  const r = await runInChat(new RegExp(ref('MAINV2')));
  if (r.notRun) { notRun('the fork run cannot answer in the target project', r.text); return; }
  await expect('the fork run prints the same marker as the source (…-MAINV2)', r.text.includes(ref('MAINV2')), r.text.slice(0, 160));
  await expect('the base marker is not in the reply (the selected version was forked)', !r.text.includes(ref('MAINBASE')), r.text.slice(0, 80));
  const wk = page.getByRole('button', { name: /Worked for/ }).first();
  if (await wk.isVisible().catch(() => false)) { await wk.click(); await wait(1500); }
  const body = await page.locator('main').innerText();
  await shot('6-steps', page.locator('main'));
  await expect('the run called the nested agent and the nested pipeline', body.includes(N.a1) && body.includes(N.p2), 'steps in the reply');
});

await step(7, 'Edit the source afterwards: the source changes, the fork stays as forked', async () => {
  if (!forks.main) return blocked('no fork (step 3-4)');
  const v = (await api('GET', `/elitea_core/version/prompt_lib/${PID}/${S.main.id}/${S.main.v2}`)).json || {};
  const edited = { ...v, instructions: (v.instructions || mainV2()).replace(ref('MAINV2'), ref('MAINV2-EDITED')) };
  for (const k of ['author', 'created_at', 'is_forked', 'instructions_sha256', 'status']) delete edited[k];
  const put = await api('PUT', `/elitea_core/version/prompt_lib/${PID}/${S.main.id}/${S.main.v2}`, edited);   // the stimulus, not a verdict
  await expect('the source edit was accepted', put.status < 300, `HTTP ${put.status}`);
  // judged over the API (a run is not always possible): the stored content of the source and of the fork
  const sv = (await api('GET', `/elitea_core/version/prompt_lib/${PID}/${S.main.id}/${S.main.v2}`)).json || {};
  const sIns = sv.instructions || '';
  await expect('the source now stores …-MAINV2-EDITED', sIns.includes(ref('MAINV2-EDITED')), sIns.slice(0, 120));
  const fd = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${forks.main.id}`)).json || {};
  const fIns = fd.version_details?.instructions || '';
  await expect('the fork still stores …-MAINV2 (unchanged, no EDITED)', fIns.includes(ref('MAINV2')) && !fIns.includes('EDITED'), fIns.slice(0, 120));
  await openPipeline(PID, S.main.id, S.main.v2);
  const s2 = await runInChat(new RegExp(ref('MAINV2-EDITED')));
  if (s2.notRun) { notRun('the source run after the edit cannot answer', s2.text); return; }
  await expect('the source run now prints …-MAINV2-EDITED', s2.text.includes(ref('MAINV2-EDITED')), s2.text.slice(0, 160));
  await openPipeline(targetPid, forks.main.id);
  const f = await runInChat(new RegExp(ref('MAINV2')));
  if (f.notRun) { notRun('the fork run after the source edit cannot answer', f.text); return; }
  await expect('the fork run still prints …-MAINV2 (unchanged)', f.text.includes(ref('MAINV2')) && !f.text.includes('EDITED'), f.text.slice(0, 160));
});

await step(8, 'Clean up the fixtures (API, by exact run name)', async () => {
  let n = 0;
  if (targetPid) for (const k of ['main', 'p2', 'a1', 'a2']) if (N[k]) for (const r of await copiesOf(N[k])) {
    const d = await api('DELETE', `/elitea_core/application/prompt_lib/${targetPid}/${r.id}`); n++; info(`delete fork ${k} ${r.name}`, `HTTP ${d.status}`);
  }
  for (const k of ['main', 'p2', 'a1', 'a2']) if (S[k] && N[k]) {
    const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(N[k])}`)).json?.rows || []).filter(r => r.name === N[k]);
    for (const r of rows) { const d = await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${r.id}`); n++; info(`delete source ${k} ${r.name}`, `HTTP ${d.status}`); }
  }
  const left = [];
  for (const k of ['main', 'p2', 'a1', 'a2']) if (N[k]) { left.push(...(await idsByNameSafe(PID, N[k])), ...(targetPid ? await idsByNameSafe(targetPid, N[k]) : [])); }
  await expect('nothing of this run remains in the source or the target project', left.length === 0, `${n} deleted; left: ${left.join(',') || 'none'}`);
});
