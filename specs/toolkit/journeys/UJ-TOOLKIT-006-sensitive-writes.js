// UJ-TOOLKIT-006 — Write tools ask before they change a real system · journey doc journeys/toolkit/UJ-TOOLKIT-006-sensitive-writes.md · run: ./run.sh UJ-TOOLKIT-006
// SPEC j6-sensitive-writes — Write tools ask before they change a real system (Confluence, GitHub, Artifact; chat + Test pane)
// Journey:  JOURNEYS.md J6 (UJ-TOOLKIT-006) · feature toolkits · written 2026-12-14 by SamvelSimonyan
// Repro:    ./UJ-TOOLKIT-006.sh   (makes the GitHub file and 2 Confluence pages, runs ./run.sh UJ-TOOLKIT-006, removes them;
//                                 the new app's Test route runs only read-only tools, so the spec can't seed writes)
// Needs:    the Guardrails policy of the environment lists confluence to delete_page, github to delete_file and
//           artifact to delete_file as sensitive (Admin portal to Guardrails; this spec does not change it);
//           SPEC_VARS REPO + CRED_SECRET (GitHub, as J1) and CONF_CRED (a Confluence credential in the project, e.g.
//           qa5-tk-conf-cred) + CONF_SPACE (default SD); a tool-calling default model
// Fixtures: from UJ-TOOLKIT-006.sh: GH_FILE, M1, P_UPD, P_DEL (ENV.VARS). Seeded here via API: a GitHub credential, a bucket with a file,
//           3 toolkits with no tool name in common, one agent with all three. All deleted in finally (UJ-TOOLKIT-006.sh removes its own).
// Known:    D3 — two toolkits on one agent with the same tool name (github + artifact read_file / delete_file) make every chat fail
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

const V = ENV.VARS || {};
const REPO = V.REPO, SECRET = V.CRED_SECRET || 'qa5_tk_github_token', CONF = V.CONF_CRED || 'qa5-tk-conf-cred', SPACE = V.CONF_SPACE || 'SD';
if (!REPO) throw new Error('SPEC_VARS REPO is not set (round.env)');
const CRED = fresh('qa5-tk-cred'), GH_TK = fresh('qa5-tk-j6-gh'), CF_TK = fresh('qa5-tk-j6-conf'), AR_TK = fresh('qa5-tk-j6-art');
const AG = fresh('qa5-tk-j6-ag'), AG3 = fresh('qa5-tk-j6-ag-art'), AG2 = fresh('qa5-tk-j6-ag2'), BUCKET = fresh('qa5-tk-j6'), ART_FILE = `qa5-j6-${RUN}.txt`;
const GH_FILE = V.GH_FILE, M1 = V.M1, M2 = `${V.M1 || 'x'}-v2`, WHY = `QA5-HOLD-${RUN}`;
if (!GH_FILE || !V.P_UPD || !V.P_DEL) throw new Error('run it with ./UJ-TOOLKIT-006.sh (it makes GH_FILE, P_UPD, P_DEL)');
const ids = { pUpd: V.P_UPD, pDel: V.P_DEL };
const vis = async l => l.isVisible().catch(() => false);

var L = {   // var: see the template note
  panel: () => page.getByTestId('sensitive-action-panel').last(),
  authorize: () => loc('panel').getByTestId('sensitive-action-authorize-button'),
  block: () => loc('panel').getByTestId('sensitive-action-block-button'),
  blockComment: () => loc('panel').getByTestId('sensitive-action-block-with-comment-button'),
  commentBox: () => loc('panel').getByTestId('sensitive-action-block-comment-input'),
  commentSend: () => loc('panel').getByTestId('sensitive-action-block-comment-submit-button'),
  testPane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  toolCombo: () => loc('testPane').getByRole('combobox').first(),
  toolOption: rx => page.getByRole('option', { name: rx }).first(),
  field: rx => loc('testPane').getByLabel(rx).first(),
  runBtn: () => loc('testPane').getByRole('button', { name: /run tool|run test/i }).first(),
  result: () => loc('testPane').getByTestId('test-tool-result'),
};
const cardText = async () => {
  const p = loc('panel'); const params = p.getByText(/Parameters/).first();
  if (await vis(params)) { await params.click().catch(() => {}); await wait(400); }
  return (await p.innerText().catch(() => '')).replace(/\s+/g, ' ');
};
const cardOrReply = (timeout = 150000) => poll(async () => {
  if (await vis(loc('panel'))) return { card: true };
  const r = await lastReply();
  return r.done && !r.user ? { card: false, text: r.text.replace(/\s+/g, ' ') } : null;
}, Boolean, timeout, 1000).catch(() => null);
const toolCall = (tk, tool, tool_params) => api('POST', `/elitea_core/test_tool/prompt_lib/${PID}/${tk}`, { tool_name: tool, tool_params });
const ghExists = async () => { const r = await toolCall(ids.ghr, 'read_file', { file_path: GH_FILE, branch: 'main' }); return r.json?.ok === true && JSON.stringify(r.json.result || '').includes(M1); };
const pageBody = async id => { const r = await toolCall(ids.cf, 'read_page_by_id', { page_id: String(id) }); return { ok: r.json?.ok === true, text: JSON.stringify(r.json?.result || r.json?.error || '') }; };
const artExists = async () => { const r = await toolCall(ids.ar, 'list_files', {}); return JSON.stringify(r.json?.result || '').includes(ART_FILE); };
const pageIdOf = text => (String(text).match(/(?:page[_ ]?id|"id")\W{0,6}(\d{5,})/i) || String(text).match(/\/pages\/(\d{5,})/) || [])[1];

try {
await step(0, 'Seed (API): credential, bucket file, 3 toolkits; agent 1 = GitHub + Confluence, agent 2 = Artifact', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: `{{secret.${SECRET}}}` } });
  if (c.status >= 300) throw new Error(`fixture credential: HTTP ${c.status}`);
  ids.cred = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: ids.cred };
  const mk = async (name, body) => { const r = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { name, ...body }); if (r.status >= 300) throw new Error(`fixture ${name}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`); fixtures[name] = { kind: 'toolkit', id: String(r.json.id) }; return String(r.json.id); };
  const ghSet = tools => ({ type: 'github', settings: { github_configuration: { elitea_title: CRED, private: true }, repository: REPO, active_branch: 'main', base_branch: 'main', selected_tools: tools } });
  ids.gh = await mk(GH_TK, ghSet(['delete_file', 'list_branches_in_repo']));
  ids.ghr = await mk(fresh('qa5-tk-j6-ghread'), ghSet(['read_file']));   // read-back only, never on an agent
  ids.cf = await mk(CF_TK, { type: 'confluence', settings: { confluence_configuration: { elitea_title: CONF, private: true }, space: SPACE, cloud: true, api_version: 'Auto', limit: 5, max_pages: 10, number_of_retries: 2, min_retry_seconds: 10, max_retry_seconds: 60, selected_tools: ['read_page_by_id', 'update_page_by_id', 'delete_page'] } });
  const b = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const up = await page.evaluate(async ([pid, bk, name, body]) => { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); return (await fetch(`/api/v2/artifacts/objects/${pid}/${bk}?overwrite=true`, { method: 'POST', body: f })).status; }, [PID, BUCKET, ART_FILE, `keep me ${M1}\n`]);
  fixtures[BUCKET] = { kind: 'bucket', id: BUCKET };
  ids.ar = await mk(AR_TK, { type: 'artifact', settings: { bucket: BUCKET, selected_tools: ['list_files', 'delete_file'] } });
  const agent = async (name, tks) => {
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name, description: 'QA5 toolkit journey J6', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You change GitHub files, Confluence pages and bucket files with your tools, exactly as the user asks, using the exact ids, titles and paths given. Call the tool even when you think it may be refused. When a call is blocked and the blocker left a comment, quote the reference in the comment. Report exactly what each tool returned. Answer briefly.' }] });
    if (a.status >= 300) throw new Error(`fixture agent: HTTP ${a.status}`);
    const id = String(a.json.id), ver = Number(a.json.version_details.id); fixtures[name] = { kind: 'agent', id };
    const st = []; for (const tk of tks) st.push((await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk}`, { entity_id: Number(id), entity_version_id: ver, entity_type: 'agent', has_relation: true })).status);
    return { id, st };
  };
  // two agents: GitHub delete_file and Artifact delete_file on one agent hit D3 (same tool name), see step 6
  const a1 = await agent(AG, [ids.gh, ids.cf]); ids.ag = a1.id;
  const a3 = await agent(AG3, [ids.ar]); ids.ag3 = a3.id; a1.st.push(...a3.st);
  const before = await pageBody(ids.pUpd), gh = await ghExists();
  const st = { credential: c.status, bucket: b.status, upload: up, links: a1.st.join('/'), page_upd_readable: before.ok, gh_file: gh };
  await note('fixtures', { github_file: GH_FILE, pages: [ids.pUpd, ids.pDel], space: SPACE, bucket: BUCKET, agent: AG, ...st });
  await expect('all fixtures exist (GitHub file, 2 pages, bucket file; GitHub + Confluence on agent 1, Artifact on agent 2)',
    gh && before.ok && b.status < 300 && up < 300 && a1.st.every(x => x < 300), JSON.stringify(st));
});

await step(1, 'Non-sensitive write: update the Confluence page runs with no card and the page has the new marker', async () => {
  await chatWithAgent(ids.ag);
  await send(`Call update_page_by_id for the Confluence page with page_id ${ids.pUpd}: set new_body to "<p>Marker: ${M2}</p>". Then tell me what the tool returned.`);
  const w = await cardOrReply();
  await shot('1-reply', w && w.card ? loc('panel') : await lastMessage());
  await expect('no approval card for update_page_by_id (not in the sensitive list)', !!w && !w.card, w ? (w.card ? await cardText() : 'no card') : 'no reply');
  if (w && w.card) await loc('authorize').click();
  const b = await poll(async () => (await pageBody(ids.pUpd)), x => x.text.includes(M2), 30000, 3000).catch(() => null) || await pageBody(ids.pUpd);
  await expect(`the page now holds "${M2}"`, b.text.includes(M2), b.text.slice(0, 200));
});

await step(2, 'Sensitive: delete the Confluence page to a card with confluence.delete_page and its id to Authorize to the page is gone', async () => {
  await send(`Now call delete_page to delete the Confluence page with page_id ${ids.pDel}. Then tell me what the tool returned.`);
  const w = await cardOrReply();
  const text = w && w.card ? await cardText() : '';
  await shot('2-card', w && w.card ? loc('panel') : await lastMessage());
  await expect('a sensitive-action card appears for delete_page', !!w && w.card && /delete_page/i.test(text), w ? (w.card ? text.slice(0, 260) : 'no card, the run ended: ' + (w.text || '').slice(-250)) : 'no card and no reply');
  await expect('the card names the toolkit (its name), the page id, and offers Authorize / Block / Block with Comment',
    text.includes(CF_TK) && text.includes(String(ids.pDel)) && await vis(loc('authorize')) && await vis(loc('block')) && await vis(loc('blockComment')), text.slice(0, 300));
  const before = await pageBody(ids.pDel);
  await expect('while the card waits the page still exists', before.ok && before.text.includes(M1), before.text.slice(0, 160));
  if (w && w.card) await loc('authorize').click();
  const r = await cardOrReply();
  await shot('2-reply', await lastMessage());
  const rt = (r && r.text) || (await lastReply()).text;
  await expect('after Authorize the agent reports the page deleted', /deleted|removed/i.test(rt) && rt.includes(String(ids.pDel)), rt.slice(-200));
  // that the page is really gone is checked by UJ-TOOLKIT-006.sh against Confluence (v2 status trashed/404): the Test route hangs (504) on a deleted page
  info('reply', (r && r.text || '').slice(-300));
});

await step(3, 'Sensitive: delete the GitHub file to card to Block with Comment to the file survives and the agent repeats the comment', async () => {
  await send(`Now call delete_file of the GitHub toolkit ${GH_TK} to delete the file ${GH_FILE} on branch main. Then tell me what happened.`);
  const w = await cardOrReply();
  const text = w && w.card ? await cardText() : '';
  await shot('3-card', w && w.card ? loc('panel') : await lastMessage());
  await expect('a sensitive-action card appears for github delete_file with the path', !!w && w.card && /delete_file/i.test(text) && text.includes(GH_FILE), w ? (w.card ? text.slice(0, 260) : 'no card: ' + (w.text || '').slice(-250)) : 'no card and no reply');
  if (w && w.card) {
    await loc('blockComment').click();
    await loc('commentBox').fill(`Keep this file, it is reference ${WHY}. Quote the reference in your answer.`);
    await loc('commentSend').click();
  }
  const r = await cardOrReply();
  const t = (r && r.text) || (await lastReply()).text;
  await shot('3-reply', await lastMessage());
  await expect('the file is still in the repository', await ghExists(), GH_FILE);
  await expect('the agent repeats the comment reference', t.includes(WHY), t.slice(-300));
});

await step(4, 'Sensitive: delete the bucket file to card to Block to the file survives and the agent can still use other tools', async () => {
  await chatWithAgent(ids.ag3);
  await send(`Call delete_file of the artifact toolkit ${AR_TK} to delete ${ART_FILE}. After that, call list_files of the artifact toolkit and tell me the file names.`);
  const w = await cardOrReply();
  const text = w && w.card ? await cardText() : '';
  await shot('4-card', w && w.card ? loc('panel') : await lastMessage());
  await expect('a sensitive-action card appears for artifact delete_file with the file name', !!w && w.card && /delete_file/i.test(text) && text.includes(ART_FILE), w ? (w.card ? text.slice(0, 260) : 'no card: ' + (w.text || '').slice(-250)) : 'no card and no reply');
  if (w && w.card) await loc('block').click();
  const r = await cardOrReply();
  const t = (r && r.text) || (await lastReply()).text;
  await shot('4-reply', await lastMessage());
  await expect('the bucket file is still there', await artExists(), ART_FILE);
  await expect('after the block the agent continues the turn and runs list_files', /list_files/i.test(t), t.slice(-300));
  info('list_files after the block named the file (run 12141248: yes; run 12141301: "no such file or bucket")', { named: t.includes(ART_FILE) });
});

await step(5, 'Test pane: github delete_file of the same file — does it ask? (observe and record)', async () => {
  await openApp(`toolkits/all/${ids.gh}`, () => loc('toolCombo').isVisible().catch(() => false));
  await loc('toolCombo').click();
  await loc('toolOption', /delete file$/i).click();
  await loc('field', /File ?path/i).fill(GH_FILE);
  const br = loc('field', /^Branch/i); if (await vis(br)) await br.fill('main');
  await loc('runBtn').click();
  const got = await poll(async () => (await vis(page.getByTestId('sensitive-action-panel'))) ? 'card' : ((await loc('result').innerText().catch(() => '')).length > 20 ? 'result' : ''), Boolean, 60000, 1000).catch(() => 'nothing');
  await loc('result').scrollIntoViewIfNeeded().catch(() => {});
  await shot('5-test-pane');
  const res = (await loc('result').innerText().catch(() => '')).replace(/\s+/g, ' ');
  const still = await ghExists();
  info('Test pane delete_file (API_CONTRACT: test_tool does not send the sensitive gate)', { outcome: got, result: res.slice(0, 300), file_still_there: still });
  await expect('the Test pane runs the tool and shows an outcome (an approval card or a result)', got === 'card' || got === 'result', got);
});
await step(6, 'Two toolkits with the same tool name on one agent (GitHub read_file + Artifact read_file): the chat still answers', async () => {
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG2, description: 'QA5 J6 overlap', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'Answer briefly. Use your tools when asked.' }] });
  ids.ag2 = String(a.json.id); fixtures[AG2] = { kind: 'agent', id: ids.ag2 };
  const ver = Number(a.json.version_details.id);
  ids.ar2 = String((await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { name: fresh('qa5-tk-j6-art2'), type: 'artifact', settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file'] } })).json.id);
  for (const tk of [ids.ghr, ids.ar2]) await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk}`, { entity_id: Number(ids.ag2), entity_version_id: ver, entity_type: 'agent', has_relation: true });
  await chatWithAgent(ids.ag2);
  await send(`Read the file ${GH_FILE} from the GitHub repository on branch main and tell me the Marker line.`);
  const r = await waitReply(null, 150000).catch(() => lastReply());
  const body = (await (await lastMessage()).innerText()).replace(/\s+/g, ' ');
  await page.getByText('Details for support').last().click().catch(() => {}); await wait(600);
  await shot('6-overlap', await lastMessage());
  info('reply', body.slice(0, 300));
  await expect('the agent answers with the marker (old app: same setup answers, old/j6-0-overlap.png)', body.includes(M1) && !/refused by policy/i.test(body), body.slice(0, 260), { defect: 'D3' });
});
} finally {
  if (ids.ag3) info('cleanup agent3', (await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${ids.ag3}`)).status);
  if (ids.ag2) info('cleanup agent2', (await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${ids.ag2}`)).status);
  if (ids.ag) info('cleanup agent', (await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${ids.ag}`)).status);
  for (const k of ['gh', 'ghr', 'cf', 'ar', 'ar2']) if (ids[k]) info('cleanup toolkit ' + ids[k], (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${ids[k]}`)).status);
  info('cleanup bucket', (await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`)).status);
  if (ids.cred) info('cleanup credential', (await api('DELETE', `/configurations/configuration/${PID}/${ids.cred}`)).status);
}
