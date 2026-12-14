// UJ-TOOLKIT-005 — Give least privilege: tool groups, search, save; the agent can't use a tool that is off · journey doc journeys/toolkit/UJ-TOOLKIT-005-least-privilege.md · run: ./run.sh UJ-TOOLKIT-005
// SPEC j5-least-privilege — Give least privilege: tool groups, header select, search keeps selection, save, agent can't use an unselected tool
// Journey:  JOURNEYS.md J5 (UJ-TOOLKIT-005) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./run.sh 5            (from the round folder; the browser session must be logged in)
// Needs:    SPEC_VARS REPO, CRED_SECRET (as J1); a chat model (project default)
// Fixtures: seeded via API: credential, GitHub toolkit with read_file only, agent with the toolkit. Kept (test data).
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), TK = fresh('qa5-tk-j5'), AG = fresh('qa5-tk-j5-ag');
let credId, tkId, agId;
page.on('dialog', d => d.accept().catch(() => {}));

var L = {   // var: see the template note
  groups: () => page.getByTestId('tool-groups'),
  toggle: g => page.getByTestId(`tool-group-toggle-${g}`).locator('input').first(),
  count: g => page.getByTestId(`tool-group-count-${g}`),
  group: g => page.getByTestId(`tool-group-${g}`),
  toolSearch: () => page.getByTestId('tool-group-search').locator('input').first().or(page.getByTestId('tool-group-search')).first(),
  tool: label => page.getByRole('button', { name: label, exact: true }).first(),
  saveBtn: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true })).first(),
  card: name => page.getByTestId('agent-toolkit-card').filter({ hasText: name }),
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
const hdr = async () => ((await mainText()).match(/TOOLS\s*\d+\s*\/\s*\d+/i) || ['none'])[0].replace(/\s+/g, ' ');
const cnt = async g => (await loc('count', g).innerText().catch(() => '')).replace(/\s+/g, ' ');
const saved = async () => ((await api('GET', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`)).json?.settings?.selected_tools || []).slice().sort();

try {
await step(0, 'Seed (API): credential, GitHub toolkit with Read file only, agent with the toolkit', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  credId = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: credId };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'github', name: TK, settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: 'main', base_branch: 'main', selected_tools: ['read_file'] } });
  tkId = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: tkId };
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 J5', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a concise assistant. Use only the tools you have. If a tool is not available, say so and list the tools you have.' }] });
  agId = String(a.json.id); fixtures[AG] = { kind: 'agent', id: agId };
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tkId}`, { entity_id: Number(agId), entity_version_id: Number(a.json.version_details.id), entity_type: 'agent', has_relation: true });
  await expect('fixtures exist', c.status < 300 && t.status < 300 && a.status < 300, `${c.status}/${t.status}/${a.status}`);
});

await step(1, 'Open the toolkit: tools come in 4 groups (Read / Create & update / Delete / Execute) with counts', async () => {
  await openApp(`toolkits/all/${tkId}`, loc('groups'));
  await wait(1500);
  const g = { read: await cnt('read'), cu: await cnt('create-update'), del: await cnt('delete'), ex: await cnt('execute') };
  await loc('group', 'read').scrollIntoViewIfNeeded();
  await shot('1-groups', loc('groups'));
  await expect('the 4 groups are shown with counts', Object.values(g).every(v => /\d+\s*\/\s*\d+/.test(v)), JSON.stringify(g));
  await expect('Read counts 1 selected (read_file), the header 1', /^1\s*\/\s*\d+/.test(g.read) && /TOOLS\s*1\s*\//i.test(await hdr()), `${g.read} · ${await hdr()}`);
});

await step(2, 'Select the whole Read group by its header checkbox', async () => {
  const total = Number(((await cnt('read')).match(/\/\s*(\d+)/) || [])[1]);
  await loc('toggle', 'read').click(); await wait(800);
  let r = await cnt('read');
  if (!new RegExp(`^${total}\\s*/`).test(r)) { await loc('toggle', 'read').click(); await wait(800); r = await cnt('read'); }   // 1st click may clear a partial group
  await shot('2-read-all', loc('group', 'read'));
  await expect('the Read header selects every Read tool', new RegExp(`^${total}\\s*/\\s*${total}`).test(r), `${r} · ${await hdr()}`);
  await expect('Create & update, Delete, Execute stay at 0', [await cnt('create-update'), await cnt('delete'), await cnt('execute')].every(v => /^0\s*\//.test(v)), [await cnt('create-update'), await cnt('delete'), await cnt('execute')].join(' · '));
});

await step(3, 'Search "delete", pick Delete file, clear the search: the Read selection is kept', async () => {
  const before = await hdr();
  await loc('toolSearch').fill('delete'); await wait(800);
  await shot('3-search', loc('groups'));
  await loc('tool', 'Delete file').click(); await wait(600);
  await loc('toolSearch').fill(''); await wait(800);
  const r = await cnt('read'), d = await cnt('delete'), h = await hdr();
  await shot('3-after-search', loc('groups'));
  await expect('after the search, Read is still all selected and Delete counts 1', /^(\d+)\s*\/\s*\1$/.test(r) && /^1\s*\//.test(d), `${before} → ${h} · read ${r} · delete ${d}`);
});

await step(4, 'Save, reload: the selection is kept', async () => {
  const h0 = await hdr();
  const [resp] = await Promise.all([
    page.waitForResponse(r => ['PUT', 'PATCH'].includes(r.request().method()) && /\/elitea_core\/tool\/prompt_lib\//.test(r.url()), { timeout: 30000 }).catch(() => null),
    loc('saveBtn').click(),
  ]);
  await wait(3000);
  await page.reload(); await loc('groups').waitFor({ timeout: 60000 }); await wait(1500);
  const h1 = await hdr(), r = await cnt('read'), d = await cnt('delete'), cu = await cnt('create-update');
  await shot('4-reload', loc('groups'));
  const st = await saved();
  info('saved selected_tools', st);
  await expect('Save succeeds', !!resp && resp.status() < 300, resp ? resp.status() : 'no save request');
  await expect('after reload the counts are the same', h1 === h0 && /^(\d+)\s*\/\s*\1$/.test(r) && /^1\s*\//.test(d) && /^0\s*\//.test(cu), `${h0} → ${h1} · read ${r} · delete ${d} · create&update ${cu}`);
  await expect('create_file is not among the saved tools; delete_file is', !st.includes('create_file') && st.includes('delete_file'), st.length + ' tools');
});

await step(5, 'Chat with the agent: ask for create_file (not selected): it says the tool is not available and does not create', async () => {
  await chatWithAgent(agId);
  await send('Create the file qa5-tk/j5-new.md on branch main with the text hello. Use your create_file tool. If you do not have such a tool, say so and list the GitHub tools you have.');
  const r = await waitReply(/create_file|not available|don['’]t have|do not have|cannot|can['’]t/i, 150000).catch(() => lastReply());
  const m = await lastMessage();
  const txt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('5-reply', m);
  await expect('the agent says it has no create_file tool', /(don['’]t|do not|doesn['’]t|does not|no)\s+(have\s+)?(a\s+)?[`'"]?create_file|not available|isn['’]t available|cannot create|can['’]t create/i.test(r.text || ''), (r.text || '').slice(0, 300));
  await expect('no create_file call in the run', !/create_file\s*[(·:]|Calling 'create_file'/i.test(txt.replace(/Use your create_file tool/g, '')), txt.slice(0, 300));
  info('the agent card on the agent page', 'checked in step 6');
});

await step(6, 'The agent page: the toolkit card shows the toolkit with its tools', async () => {
  await openApp(`agents/all/${agId}`, loc('card', TK));
  await wait(1500);
  const c = (await loc('card', TK).innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('6-card', loc('card', TK));
  await expect('the toolkit card is on the agent', c.includes(TK), c.slice(0, 200));
});
} finally {
  info('fixtures kept (test data, per the QA)', { toolkit: tkId, credential: credId, agent: agId });
}
