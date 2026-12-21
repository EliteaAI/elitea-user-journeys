// UJ-TOOLKIT-010 — Automate with a toolkit in a pipeline · journey doc journeys/toolkit/UJ-TOOLKIT-010-pipeline-toolkit.md · run: ./run.sh UJ-TOOLKIT-010
// SPEC j10-pipeline-toolkit — Automate with a toolkit in a pipeline (toolkit node read_file mapped from state; a search_index node)
// Journey:  JOURNEYS.md J10 (UJ-TOOLKIT-010) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 10           (from the round folder; the browser session must be logged in)
// Needs:    SPEC_VARS REPO, CRED_SECRET, MARKER_PATH, MARKER (names only, never the token)
// Fixtures: seeded via API: a GitHub credential + toolkit (read_file, search_index on branch qa5-tk-j7 with index from J8 if present),
//           a pipeline with a toolkit node "Read marker" (file_path from state, branch fixed). Kept (test data).
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
const MPATH = V.MARKER_PATH || 'qa5-tk/marker.md', MARKER = V.MARKER || 'QA5-TK-4101';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j10'), PIPE = fresh('qa5-tk-j10-pipe');
let credId, tkId, pipe, chat;
page.on('dialog', d => d.accept().catch(() => {}));

const YAML = `entry_point: Read_marker
state:
  input:
    type: str
  messages:
    type: list
  file_path:
    type: str
    value: ${MPATH}
nodes:
  - id: Read_marker
    type: toolkit
    toolkit_name: ${TK}
    tool: read_file
    input:
      - file_path
    output:
      - messages
    structured_output: false
    transition: END
    input_mapping:
      file_path:
        type: variable
        value: file_path
      branch:
        type: fixed
        value: main
`;

var L = {   // var: see the template note
  node: () => page.locator('.react-flow__node').filter({ hasText: 'Read_marker' }).first(),
  heading: () => page.getByRole('heading', { name: PIPE, level: 1 }),
  addToolkit: () => page.getByTestId('agent-add-toolkit-button'),
  menuItem: name => page.getByRole('menuitem', { name: new RegExp(name) }),
  card: () => page.getByTestId('agent-toolkit-card').filter({ hasText: TK }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }).first(),
};
const vis = async l => l.isVisible().catch(() => false);
const bodyText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');

try {
await step(0, 'Seed (API): credential, GitHub toolkit (read_file), pipeline with a toolkit node mapped from state', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: false }, repository: REPO, active_branch: 'main', base_branch: 'main', selected_tools: ['read_file', 'list_branches_in_repo'] } });
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  const p = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PIPE, description: 'QA5 J10', versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML }] });
  pipe = { id: String(p.json.id), versionId: String(p.json.version_details?.id) }; fixtures[PIPE] = { kind: 'pipeline', id: pipe.id };
  await expect('credential, toolkit and pipeline exist', [c.status, t.status, p.status].every(s => s < 300), [c.status, t.status, p.status].join(','));
});

// the toolkit is attached in the UI (pipeline → TOOLS → + Toolkit). An API PATCH with entity_type 'pipeline' is stored
// but not seen by the run ("not attached to this pipeline", see #3349); the UI stores the canonical relation.
await step(1, 'Pipeline → TOOLS → + Toolkit → pick the toolkit → Save', async () => {
  // The new app has no "+ Toolkit" under TOOLS: the section is filled from the nodes. Picking the toolkit in the node
  // resets its tool and mapping, so keep the seeded node and attach the toolkit over the API (entity_type 'agent', the type
  // the runtime reads, #3349); the TOOLS entry and "Used by" then follow from the relation.
  const att = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { entity_id: Number(pipe.id), entity_version_id: Number(pipe.versionId), entity_type: 'agent', has_relation: true });
  info('attach the toolkit to the pipeline (API)', att.status);
  await openApp(`pipelines/all/${pipe.id}`, page.getByTestId('agent-toolkits-section'));
  info('"+ Toolkit" button under TOOLS (removed in the new app)', await vis(loc('addToolkit')));
  await wait(2000);
  if (await loc('save').isEnabled().catch(() => false)) { await loc('save').click(); await wait(3000); }
  await shot('1-attached', page.locator('main'));
  const tools = ((await api('GET', `/elitea_core/application/prompt_lib/${PID}/${pipe.id}`)).json?.version_details?.tools || []).map(x => x.name);
  const shown = await bodyText();
  await expect('the toolkit card is in the pipeline\'s TOOLS ("Used by Read_marker") and stored on the version', new RegExp(TK + '.{0,40}Used by\\s*Read_marker').test(shown) && tools.includes(TK), `${(shown.match(new RegExp('.{0,30}' + TK + '.{0,60}')) || ['(no card)'])[0]} | version tools: ${tools.join(', ')}`);
});

await step(2, 'Open the pipeline: the toolkit node shows its toolkit and tool; its input mapping is file_path from state', async () => {
  await openApp(`pipelines/all/${pipe.id}`, loc('heading'));
  await loc('node').waitFor({ timeout: 30000 });
  const nt = (await loc('node').innerText()).replace(/\s+/g, ' ');
  await shot('2-flow', page.locator('main'));
  info('node card text', nt.slice(0, 250));
  await loc('node').click(); await wait(1500);
  const panel = await bodyText();
  await expect('the node editor reports no error for the node', !/not a legal node id|stops the pipeline from running/i.test(panel), (panel.match(/This node stops.{0,160}/) || ['no error'])[0]);
  await expect('the node editor shows the toolkit and the read_file tool', panel.includes(TK) && /read_file/.test(panel), (panel.match(new RegExp('.{0,60}' + TK + '.{0,80}')) || ['(toolkit not in the panel)'])[0]);
  info('node panel text', panel.slice(Math.max(0, panel.indexOf('Read_marker')), panel.indexOf('Read_marker') + 600));
  await shot('2-node', page.locator('main'));
  await expect('the node editor maps File Path from the state variable file_path', /FILE PATH\s*Type\s*Variable.{0,40}file_path/i.test(panel), (panel.match(/.{0,60}FILE PATH.{0,120}/i) || [''])[0]);
});

await step(3, 'Run from chat: the node calls read_file and the reply carries the marker', async () => {
  await openApp(`pipelines/all/${pipe.id}`, page.getByTestId('chat-with-pipeline-button'));
  await page.getByTestId('chat-with-pipeline-button').click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  chat = (page.url().match(/\/chat\/(\d+)/) || [])[1];
  await composer().waitFor({ timeout: 30000 });
  await send('run');
  const r = await poll(async () => { const x = await lastReply(); return x.user ? null : x; }, x => !!x && new RegExp(MARKER).test(x.text || ''), 150000, 2000);
  await shot('3-reply', await lastMessage());
  const text = r?.text || (await lastReply()).text || '';
  await expect(`the run's output shows "${MARKER}"`, text.includes(MARKER), text.slice(-300));
  const tt = (await (await lastMessage()).innerText().catch(() => '')).replace(/\s+/g, ' ');
  info('tool call line in the reply', (tt.match(/.{0,40}read_file.{0,80}/) || ['(none)'])[0]);
});

await step(4, 'Change the node\'s tool in the editor: the old input mapping is reset', async () => {
  await openApp(`pipelines/all/${pipe.id}`, loc('heading'));
  await loc('node').waitFor({ timeout: 30000 }); await loc('node').click(); await wait(1500);
  const toolCombo = page.getByRole('combobox', { name: /^Tool$/ }).or(page.getByTestId(/toolkit-node-tool/)).first();
  const found = await vis(toolCombo);
  info('tool picker in the node editor', found ? await toolCombo.innerText().catch(() => '') : '(not found)');
  if (!found) { await shot('4-editor', page.locator('main')); return expect('a tool picker exists in the node editor', false, 'not found'); }
  const pickTool = async name => { await toolCombo.click(); await wait(800); await page.getByRole('option', { name, exact: true }).first().click(); await wait(1500); await page.getByText(/^INPUT MAPPING/i).first().click().catch(() => {}); await wait(1000); };
  const mapping = async () => { const t = await bodyText(); const i = t.indexOf('Tool '); return t.slice(t.indexOf('BASIC'), t.indexOf('ADVANCED', t.indexOf('BASIC'))); };
  // old app: list_branches_in_repo shows no mapping; back to read_file, FILE PATH is back as an empty "Fixed" value (old/j10-4-*)
  await pickTool('list_branches_in_repo');
  const m1 = await mapping();
  await shot('4-tool-changed', page.locator('main'));
  await expect('with list_branches_in_repo the read_file mapping (File Path variable file_path) is gone', !/FILE PATH/i.test(m1) && !/Variable\s*Select one option\s*file_path/i.test(m1), m1.slice(0, 250));
  await pickTool('read_file');
  const m2 = await mapping();
  await shot('4-back', page.locator('main'));
  await expect('back on read_file, File Path is offered again without the old variable mapping', /FILE PATH|REQUIRED 1/i.test(m2) && !/Variable\s*Select one option\s*file_path/i.test(m2), m2.slice(0, 250));
  // do not save the change: leave the pipeline as seeded
  await page.getByRole('button', { name: /^(Discard|Cancel)$/ }).first().click().catch(() => {});
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId, pipeline: pipe?.id, chat });
}
