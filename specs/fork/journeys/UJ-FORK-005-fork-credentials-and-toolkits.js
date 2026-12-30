// UJ-FORK-005 — Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works · journey doc journeys/fork/UJ-FORK-005-fork-credentials-and-toolkits.md · run: ./run.sh UJ-FORK-005
// UJ-FORK-005 — Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works · journey doc journeys/fork/UJ-FORK-005-fork-credentials-and-toolkits.md · run: ./run.sh UJ-FORK-005
// SPEC j5-fork-credentials-and-toolkits — UJ-FORK-005
// Journey:  JOURNEYS.md J5 (UJ-FORK-005) · feature forking · written 2026-12-30 by maryna-apanasik
// Repro:    RUN_PID=<source project> RUN_VARS="TARGET:'<target project name>'" ./run.sh UJ-FORK-005   (./run.sh check first; the browser session must be logged in)
// Needs:    TWO projects the account can write to: RUN_PID (source) and the target, picked BY NAME in the Fork dialog (TARGET).
//           The source project needs a chat model, Catalog publishing, and the right to create credentials and toolkits.
//           Without TARGET the first project offered is used. No second project -> steps 3-8 are BLOCKED.
// Fixtures: step 0 over the API, fresh() names qa5-fk5-*: a tavily credential holding the DUMMY value `fk5-dummy-<run>`, a tavily
//           toolkit that points at it, an MCP toolkit with a dummy `Authorization: Bearer fk5-dummy-<run>` header (plus an ordinary
//           X-Client-Name header), an agent with both attached, published to the Catalog. Only dummy values: no real token, no PAT.
//           Proof that nothing leaked = searching every response, export and page for that dummy string.
// Known:    D1 step 2 — the Fork dialog does not list the agent's toolkits (dev: "Tools:" under the main entity)
//           D2 step 2 — the Fork dialog has no note that credentials must be provided manually (dev: yes)
//           D3 step 7 — the toolkit's "More actions" menu offers only Copy link (dev: Export, Fork, Copy link, Pin to top, Delete)
// Evidence: evidence/UJ-FORK-005-<VERDICT>.webm · evidence/UJ-FORK-005-<step>.png · evidence/UJ-FORK-005.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
const TOKEN = `fk5-dummy-${RUN}`, HDR2 = 'fk5-client', MARK = `Ref: FK5-${RUN}`;
const N = { cred: fresh('qa5-fk5-cred'), tav: fresh('qa5-fk5-tavily'), mcp: fresh('qa5-fk5-mcp'), agent: fresh('qa5-fk5-agent') };
let cfgSrc, tavSrc, mcpSrc, agent, vid, pub = null, targetName = '', targetPid = '', fork = null, cfgTgt = null, forkTools = [];
const created = { tools: [], cfgs: [] };

var L = {
  lifecycle: () => page.getByTestId('agent-lifecycle-menu-button'),
  forkItem: () => page.getByTestId('agent-fork-menuitem'),
  dialog: () => page.getByTestId('fork-entity-dialog'),
  targetSelect: () => page.getByTestId('fork-target-project'),
  notice: () => page.getByTestId('lifecycle-notice'),
  cards: () => page.getByTestId('agent-toolkit-card'),
  moreActions: () => page.getByRole('button', { name: 'More actions' }),
  exportBtn: () => page.getByRole('button', { name: 'export toolkit' }),
  deleteBtn: () => page.getByRole('button', { name: 'delete entity' }),
  pinToggle: name => page.getByRole('button', { name: new RegExp(`^(Pin|Unpin) ${name}$`) }),
  chatBtn: () => page.getByTestId('chat-with-agent-button'),
};
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
// openApp() always switches back to RUN_PID: open a page of ANOTHER project (the fork's) by setting the project first.
async function openAt(pid, route, ready) {
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}
const count = (text, s) => (String(text).split(s).length - 1);
const dump = o => JSON.stringify(o);
async function cleanup() {   // fixtures are qa5-fk5 names of this run (API)
  const del = async (label, p) => { const r = await api('DELETE', p).catch(e => ({ status: String(e.message).slice(0, 60) })); info(label, `HTTP ${r.status}`); };
  if (pub) { const r = await api('POST', `/elitea_core/unpublish/prompt_lib/${PID}/${vid}`, {}); info('unpublish', `HTTP ${r.status}`); pub = null; }
  if (fork) { await del('delete fork', `/elitea_core/application/prompt_lib/${targetPid}/${fork.id}`); fork = null; }
  if (agent) { await del('delete source agent', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`); agent = null; }
  for (const t of forkTools) await del(`delete fork toolkit ${t.name}`, `/elitea_core/tool/prompt_lib/${targetPid}/${t.id}`);
  forkTools = [];
  for (const id of created.tools.splice(0)) await del('delete source toolkit', `/elitea_core/tool/prompt_lib/${PID}/${id}`);
  if (cfgTgt) { await del('delete target credential', `/configurations/configuration/${targetPid}/${cfgTgt}`); cfgTgt = null; }
  for (const id of created.cfgs.splice(0)) await del('delete source credential', `/configurations/configuration/${PID}/${id}`);
}
const blocked = async why => { await cleanup().catch(() => {}); throw new Error(`BLOCKED: ${why}`); };
async function projectIdByName(name) { const tl = await api('GET', '/projects/project/default/1'); return String((tl.json || []).find(p => p.name === name)?.id || ''); }
// The leak search: the dummy string must not appear in any of these bodies (keys, values, headers).
const leaks = (label, body) => { const s = typeof body === 'string' ? body : dump(body); const n = count(s, TOKEN) + count(s, HDR2 + '-secret'); info(`scan ${label}`, `${s.length} chars, ${n} hit(s)`); return n; };

await step(0, 'Seed credential, two toolkits, the agent, publish (API)', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { type: 'tavily', elitea_title: N.cred, label: N.cred, shared: false, data: { api_key: TOKEN } });
  cfgSrc = c.json; if (c.status >= 300) throw new Error(`credential: HTTP ${c.status} ${dump(c.json).slice(0, 200)}`); created.cfgs.push(cfgSrc.id);
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'tavily', name: N.tav, description: 'fk5', settings: { tavily_configuration: { elitea_title: N.cred, private: false }, selected_tools: ['web_search'] } });
  if (t.status >= 300) throw new Error(`tavily toolkit: HTTP ${t.status} ${dump(t.json).slice(0, 200)}`); tavSrc = t.json; created.tools.push(tavSrc.id);
  const m = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'mcp', name: N.mcp, description: 'fk5', settings: { url: 'https://example.invalid/mcp', headers: { Authorization: `Bearer ${TOKEN}`, 'X-Client-Name': HDR2 }, selected_tools: [] } });
  if (m.status >= 300) throw new Error(`mcp toolkit: HTTP ${m.status} ${dump(m.json).slice(0, 200)}`); mcpSrc = m.json; created.tools.push(mcpSrc.id);
  const models = ((await api('GET', `/configurations/models/${PID}?include_shared=true`)).json?.items || []);
  const mdl = models.find(x => /gpt|luna|sol/i.test(x.name) && !/embed/i.test(x.name)) || models[0];
  if (!mdl) throw new Error('BLOCKED: no chat model in the project');
  const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: N.agent, description: 'fk5 fork credentials', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'x', llm_settings: { model_name: mdl.name, model_project_id: mdl.project_id, temperature: 0.5, max_tokens: 1000 } }] });
  if (a.status >= 300) throw new Error(`agent: HTTP ${a.status} ${dump(a.json).slice(0, 200)}`); agent = a.json; vid = String(agent.version_details.id);
  const instr = `You are a QA fixture agent for the fork credentials journey. Answer every request with one short sentence and then end the reply with a line that is exactly: ${MARK}`;
  await api('PUT', `/elitea_core/version/prompt_lib/${PID}/${agent.id}/${vid}`, { ...agent.version_details, id: undefined, name: 'base', instructions: instr, tags: [{ name: 'qa5' }], conversation_starters: ['Who are you?'] });
  for (const tk of [tavSrc, mcpSrc]) await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(agent.id), entity_version_id: Number(vid), entity_type: 'agent', has_relation: true });
  const p = await api('POST', `/elitea_core/publish/prompt_lib/${PID}/${vid}`, { version_name: `fk5-pub-${RUN}`, category: 'Other', release_notes: 'fk5 fixture, unpublished at the end' });
  if (p.status === 200) pub = p.json; else info('publish', `HTTP ${p.status} ${dump(p.json).slice(0, 300)}`);
  await note('fixtures', { agent: agent.name, toolkits: [N.tav, N.mcp], credential: N.cred, published: !!pub });
  await expect('the agent is published to the Catalog', !!pub, pub ? `catalog agent ${pub.catalog_agent_id}` : 'publish refused');
});

await step(1, 'Open the source agent: both toolkits are attached, no secret is on the page', async () => {
  await openApp(`agents/all/${agent.id}/${vid}`, L.lifecycle());
  await poll(() => L.cards().count(), n => n >= 2, 30000, 1000);
  const txt = await page.locator('main').innerText();
  await expect('the Tools section holds two toolkit cards', (await L.cards().count()) === 2, `${await L.cards().count()} cards`);
  await expect('both toolkits are named on the cards', txt.includes(N.tav) && txt.includes(N.mcp), txt.slice(0, 0) + [N.tav, N.mcp].join(' | '));
  await expect('the page text holds no dummy secret', count(await page.content(), TOKEN) === 0, 'page html scanned');
  await shot('1-agent', page.getByTestId('agent-toolkits-section'));
});

await step(2, 'Menu → Fork → "Fork parameters": toolkits listed, credentials warning', async () => {
  await L.lifecycle().click(); await wait(800);
  await L.forkItem().click();
  await L.dialog().waitFor({ timeout: 15000 });
  const txt = await L.dialog().innerText();
  info('fork dialog', txt);
  await expect('the dialog title reads "Fork parameters"', /Fork parameters/.test(txt), txt.slice(0, 80));
  await expect('the dialog lists the agent\'s toolkits under "Tools:" (old app)', txt.includes(N.tav) && txt.includes(N.mcp), txt.slice(0, 300), { defect: 'D1' });
  await expect('the dialog says credentials must be provided manually (old app)', /credential/i.test(txt) && /manual|re-?enter|provide/i.test(txt), txt.slice(-200), { defect: 'D2' });
  await expect('the dialog holds no dummy secret', count(txt, TOKEN) === 0, 'dialog text scanned');
  await L.targetSelect().click(); await wait(700);
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.replace(/​/g, '').trim()).filter(Boolean);
  info('project options', opts);
  targetName = TARGET && opts.includes(TARGET) ? TARGET : (opts.filter(o => o !== 'Select project')[0] || '');
  await shot('2-dialog', L.dialog());
});

await step(3, 'Pick the target project → Fork', async () => {
  if (!targetName) await blocked('the Fork dialog offers no project besides "Select project": a second project the account can write to is needed');
  await page.getByRole('option', { name: targetName, exact: true }).click(); await wait(400);
  const d = L.dialog();
  await expect('Fork is enabled once a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isEnabled(), targetName);
  await d.getByRole('button', { name: 'Fork', exact: true }).click();
  const done = await poll(async () => {
    const dlgTxt = await d.innerText().catch(() => '');
    const notice = await L.notice().innerText().catch(() => '');
    return /Fork Complete/.test(dlgTxt) ? `dialog:${dlgTxt}` : notice ? `notice:${notice}` : '';
  }, Boolean, 90000, 1000);
  info('after Fork', done);
  await expect('the fork reports success', /Fork Complete|A copy was created/.test(done || ''), done || 'nothing');
  await shot('3-after-fork');
  targetPid = await projectIdByName(targetName);
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${targetPid}?limit=100&sort_by=created_at&sort_order=desc`)).json?.rows || []);
  fork = rows.find(r => r.name === N.agent && String(r.id) !== String(agent.id));
  await expect('the copy exists in the target project under the same name', !!fork, `${rows.slice(0, 4).map(r => r.name).join(', ')}`);
  if (!fork) await blocked('copy not found');
});

await step(4, 'The copy carries both toolkits, without the secrets, and warns', async () => {
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${fork.id}`)).json || {};
  const fvid = String(det.version_details?.id || '');
  const attached = det.version_details?.tools || [];
  await expect('the copy has both toolkits attached (a tavily and an MCP)', attached.length === 2 && attached.some(t => t.type === 'tavily') && attached.some(t => t.type === 'mcp'), attached.map(t => `${t.type}:${t.name}`).join(', '));
  const list = ((await api('GET', `/elitea_core/tools/prompt_lib/${targetPid}?limit=100&query=${encodeURIComponent('qa5-fk5')}`)).json?.rows || []).filter(t => t.name === N.tav || t.name === N.mcp);
  forkTools = list.map(t => ({ id: t.id, name: t.name, type: t.type }));
  const mcp = list.find(t => t.type === 'mcp'), tav = list.find(t => t.type === 'tavily');
  await expect('the copied MCP toolkit holds no Authorization value', !mcp || !('Authorization' in (mcp.settings?.headers || {})) || /MASKED/.test(String(mcp.settings.headers.Authorization)), dump(mcp?.settings?.headers));
  info('MCP ordinary header X-Client-Name in the copy', dump(mcp?.settings?.headers));
  await expect('the copied tavily toolkit carries no credential value', !!tav && !('api_key' in (tav.settings || {})), dump(tav?.settings?.tavily_configuration));
  info('tavily_configuration in the copy (old app: empty {})', dump(tav?.settings?.tavily_configuration));
  await expect('the dummy secret is nowhere in the copy (version, toolkits)', leaks('fork version + toolkits', [det, list]) === 0, 'scanned');
  await openAt(targetPid, `agents/all/${fork.id}/${fvid}`, L.lifecycle());
  await poll(() => L.cards().count(), n => n >= 2, 30000, 1000);
  const txt = await page.locator('main').innerText();
  await expect('the copy shows both toolkits on the Tools section', (await L.cards().count()) === 2 && txt.includes(N.tav) && txt.includes(N.mcp), `${await L.cards().count()} cards`);
  await expect('the user is warned to set up the credential again', /credential setup required|re-?enter/i.test(txt), (txt.match(/Credential setup required[^\n]*|[^\n]*re-?enter[^\n]*/i) || ['no warning'])[0]);
  await expect('the page of the copy holds no dummy secret', count(await page.content(), TOKEN) === 0, 'page html scanned');
  await shot('4-copy', page.getByTestId('agent-toolkits-section'));
});

await step(5, 'Nothing leaked: Catalog data, plain export, fork document', async () => {
  const exp = await api('GET', `/elitea_core/export_import/prompt_lib/${PID}/${agent.id}`);
  await expect('the plain export has no dummy secret (it does carry the toolkits)', exp.status === 200 && leaks('plain export', exp.json) === 0 && (exp.json.toolkits || []).length === 2, `HTTP ${exp.status}, ${(exp.json.toolkits || []).length} toolkits`);
  info('secret placeholders in the plain export (old app masks as ***MASKED***)', String(count(dump(exp.json), '{{secret.')));
  const fk = await api('GET', `/elitea_core/export_import/prompt_lib/${PID}/${agent.id}?fork=true&follow_version_ids=${vid}`);
  await expect('the fork document has no dummy secret', fk.status === 200 && leaks('fork document', fk.json) === 0, `HTTP ${fk.status}`);
  if (pub) {
    const cat = await api('GET', `/elitea_core/public_application/prompt_lib/${pub.catalog_agent_id}/${pub.version_name}`);
    await expect('the Catalog version details have no dummy secret', cat.status === 200 && leaks('Catalog version', cat.json) === 0, `HTTP ${cat.status}`);
    const rows = await api('GET', `/elitea_core/public_applications/prompt_lib?query=${encodeURIComponent(N.agent)}&limit=5`);
    await expect('the Catalog list row has no dummy secret', rows.status === 200 && leaks('Catalog list', rows.json) === 0, `HTTP ${rows.status}`);
    const vd = cat.json?.version_details || {};
    info('Catalog copy: tools, meta keys (old/TMS: meta.fork_toolkits)', `tools=${dump(vd.tools)} meta=${Object.keys(vd.meta || {}).join(',')}`);
  }
  const src = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`);
  await expect('the source agent version shows no dummy secret (placeholders only)', leaks('source agent', src.json) === 0, 'scanned');
  const tl = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100&query=qa5-fk5`);
  await expect('the source toolkit list shows no dummy secret (placeholders only)', leaks('source toolkits', tl.json) === 0, 'scanned');
});

await step(6, 'Re-enter the credential in the target: warning gone, the copy answers', async () => {
  const tav = forkTools.find(t => t.type === 'tavily');
  const c = await api('POST', `/configurations/configurations/${targetPid}`, { type: 'tavily', elitea_title: N.cred, label: N.cred, shared: false, data: { api_key: `${TOKEN}-reentered` } });
  await expect('the credential is created in the target project under the title the copy points at', c.status < 300, `HTTP ${c.status}`);
  if (c.status < 300) cfgTgt = c.json.id;
  await openAt(targetPid, `toolkits/all/${tav.id}`, L.moreActions());
  await wait(2500);
  const txt = await page.locator('main').innerText();
  await expect('the toolkit of the copy no longer asks for credential setup', !/Credential setup required/.test(txt), (txt.match(/Credential setup required[^\n]*/) || ['no warning'])[0]);
  await shot('6-toolkit', page.locator('main'));
  const chatOnce = async (pid, agentId) => {
    await openAt(pid, `agents/all/${agentId}`, L.chatBtn());
    await L.chatBtn().click();
    await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
    await composer().waitFor({ timeout: 30000 });
    await send('Who are you?');
    return poll(lastReply, x => !x.user && x.done && x.text.length > 3, 120000, 1000);
  };
  const noRun = t => /usage budget|current execution path|DEPENDENCY_UNAVAILABLE|runtime dependency is unavailable/i.test(t);
  let r = await chatOnce(targetPid, fork.id);
  await shot('6-reply', await lastMessage());
  if (noRun(r.text)) {
    // Control: the SOURCE agent (same model, same toolkits) in the source project. Same answer there = the fixture, not the fork.
    const c = await chatOnce(PID, agent.id);
    await shot('6-control-source-reply', await lastMessage());
    info('first answer of the copy and of the source agent (both toolkits attached)', `${r.text.replace(/\s+/g, ' ').slice(0, 140)} | ${c.text.replace(/\s+/g, ' ').slice(0, 140)}`);
    if (!noRun(c.text)) await expect('the copy answers with this run\'s marker (the source agent does answer)', false, r.text.slice(-200));
    else {
      // The MCP fixture points at a server that does not exist, and an agent with an unreachable MCP does not run. Detach it from the
      // COPY only (API) and ask again: the tavily toolkit with the re-entered credential stays attached.
      const fm = forkTools.find(t => t.type === 'mcp'), det = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${fork.id}`)).json || {};
      const dr = await api('PATCH', `/elitea_core/tool/prompt_lib/${targetPid}/${fm.id}`, { entity_id: Number(fork.id), entity_version_id: Number(det.version_details.id), entity_type: 'agent', has_relation: false });
      info('detach the unreachable MCP toolkit from the copy', `HTTP ${dr.status}`);
      r = await chatOnce(targetPid, fork.id);
      await shot('6-reply-detached', await lastMessage());
      await expect('the copy answers with this run\'s marker once the unreachable MCP toolkit is detached', r.text.includes(MARK), r.text.slice(-200));
    }
  } else await expect('the copy answers with this run\'s marker', r.text.includes(MARK), r.text.slice(-200));
  await expect('the reply holds no dummy secret', count(r.text, TOKEN) === 0, 'reply scanned');
});

await step(7, 'Toolkit overflow menu: Export, Fork, Copy link, Pin to top, Delete, without leaking the credential', async () => {
  await openApp(`toolkits/all/${tavSrc.id}`, L.moreActions());
  await wait(1500);
  info('Export button state', `disabled=${await L.exportBtn().isDisabled().catch(() => 'n/a')} (old app: Export and Fork disabled with a dummy credential)`);
  await L.moreActions().click(); await wait(600);
  const items = (await page.getByRole('menuitem').allInnerTexts()).map(s => s.trim()).filter(Boolean);
  info('menu items', items);
  await shot('7-menu', page.getByRole('menu'));
  await expect('the menu lists Export, Fork, Copy link, Pin to top and Delete (old app)', ['Export', 'Fork', 'Copy link', 'Pin to top', 'Delete'].every(x => items.some(i => i.startsWith(x))), items.join(' | '), { defect: 'D3' });
  const copy = page.getByRole('menuitem', { name: 'Copy link' });
  if (await copy.isVisible().catch(() => false)) { await copy.click(); await wait(800);
    info('Copy link clicked', 'no error; the clipboard is not read (a headed browser asks for permission and the run would hang)');
  } else await page.keyboard.press('Escape');
  await expect('the toolkit page shows no dummy secret', count(await page.content(), TOKEN) === 0, 'page html scanned');
  // Pin / unpin from the list card (NG has no Pin item in the toolkit menu)
  await openApp('toolkits', page.getByTestId('toolkit-card'));
  const pin = page.getByRole('button', { name: new RegExp(`^Pin ${N.tav}$`) });
  await expect('the toolkit card offers Pin', await pin.isVisible().catch(() => false), 'card button');
  if (await pin.isVisible().catch(() => false)) {
    await pin.click(); await wait(1500);
    const tl = ((await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100&query=qa5-fk5`)).json?.rows || []).find(t => t.name === N.tav);
    info('pinned flag after Pin (list API)', String(tl?.is_pinned));
    const unpin = page.getByRole('button', { name: new RegExp(`^Unpin ${N.tav}$`) });
    await expect('after Pin the card offers Unpin', await unpin.isVisible().catch(() => false), 'card button');
    if (await unpin.isVisible().catch(() => false)) { await unpin.click(); await wait(1200); }
  }
  // Delete asks first. Cancelled, so no disposable toolkit is needed; the tavily page is used (the MCP page calls its unreachable
  // server for tools and answers a 503 that the harness counts as an outage).
  await openApp(`toolkits/all/${tavSrc.id}`, L.deleteBtn());
  await L.deleteBtn().click(); await wait(1000);
  const dlg = await page.getByRole('dialog').first().innerText().catch(() => '');
  info('delete confirmation', dlg);
  await expect('Delete asks for confirmation before removing the toolkit', /delete|sure|confirm/i.test(dlg), dlg.slice(0, 160));
  await shot('7-delete-confirm', page.getByRole('dialog').first());
  await page.keyboard.press('Escape'); await wait(500);
  const still = ((await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100&query=qa5-fk5`)).json?.rows || []).some(t => t.name === N.tav);
  await expect('cancelling leaves the toolkit in place', still, N.tav);
});

await step(8, 'Catalog: Hire → Fork asks which toolkits to bind (observation)', async () => {
  if (!pub) { info('NOT RUN: not published', 'no Catalog listing'); return; }
  const lst = ((await api('GET', `/elitea_core/marketplace_listings/prompt_lib/${targetPid}?query=${encodeURIComponent(N.agent)}&limit=5`)).json?.rows || []).find(r => r.name === N.agent);
  if (!lst) { info('NOT RUN: listing not found', N.agent); return; }
  await openAt(targetPid, `marketplace/agents/${lst.id}`, page.getByTestId('marketplace-hire-menu'));
  await page.getByTestId('marketplace-hire-menu').click(); await wait(600);
  const items = (await page.getByRole('menuitem').allInnerTexts()).map(s => s.trim());
  await expect('the Hire menu offers Install and Fork', items.includes('Install') && items.includes('Fork'), items.join(' | '));
  await page.getByRole('menuitem', { name: 'Fork' }).click(); await wait(1200);
  const dlg = () => page.getByRole('dialog').first();
  const nxt = () => dlg().getByRole('button', { name: /^Next$/ }).click();
  await nxt(); await wait(800);
  if (await dlg().getByText('Fork', { exact: false }).first().isVisible().catch(() => false)) await dlg().getByText('You get an editable copy').click().catch(() => {});
  await nxt(); await wait(1000);
  const txt = await dlg().innerText();
  info('Hire wizard, bindings step', txt);
  await expect('the Bindings step names both toolkits the Catalog agent needs', /tavily/i.test(txt) && /mcp/i.test(txt), txt.slice(0, 300));
  await expect('the wizard holds no dummy secret', count(txt, TOKEN) === 0, 'dialog text scanned');
  await shot('8-bindings', dlg());
  await page.getByRole('button', { name: 'Cancel' }).click().catch(() => {}); await wait(500);
});

await step(9, 'Clean up the fixtures (API)', async () => {
  await cleanup();
  const left = [];
  for (const p of new Set([String(PID), targetPid])) {
    if (!p) continue;
    const t = ((await api('GET', `/elitea_core/tools/prompt_lib/${p}?limit=100&query=qa5-fk5`)).json?.rows || []).filter(r => /qa5-fk5/.test(r.name) && r.name.endsWith(RUN.slice(-8)));
    const a = ((await api('GET', `/elitea_core/applications/prompt_lib/${p}?limit=100&query=qa5-fk5`)).json?.rows || []).filter(r => /qa5-fk5/.test(r.name) && r.name.endsWith(RUN.slice(-8)));
    left.push(...t.map(r => r.name), ...a.map(r => r.name));
  }
  await expect('no fixture of this run is left in either project', left.length === 0, left.join(', ') || 'none');
});
