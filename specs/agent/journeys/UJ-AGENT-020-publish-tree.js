// UJ-AGENT-020 — Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean · journey doc journeys/agent/UJ-AGENT-020-publish-tree.md · run: ./run.sh UJ-AGENT-020
// SPEC j20-publish-tree — UJ-AGENT-020: publish exactly what was checked: an agent with skills, a sub-agent and a sub-pipeline
// Journey:  JOURNEYS-PLAN-R4.md J20 (UJ-AGENT-020) · feature agents · written 2026-12-14 by AksanaBakovets
// Repro:    ./run.sh 20           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18); admin guardrail "Block Agent Publishing" OFF; a second project the Fork dialog offers
//           (demo 23 "Bugs & Features"; round.env SECOND_PID 25 answers 403)
// Fixtures: step 0 over the API, fresh() names: QA5-ship-<run> (editor notes NOTES-SHIP-20, Claude Haiku 5.5) with skills
//           qa5-ship-a/-b (attached), sub-agent QA5-ship-child, sub-pipeline qa5-ship-pipe (LLM node with a TODO line +
//           toolkit qa5-ship-tk with the synthetic secret FAKE-SECRET-20), skill qa5-ship-c (not attached yet),
//           QA5-ship-empty (no notes).
// Models:   all four models of demo project 18 are SHARED (project 1) — the picker cannot offer a project-specific one.
//           Steps 1–2 therefore set GPT-6-Luna with model_project_id=18 over the API (a fixture edit, as J12 does for
//           broken settings); the Publish wizard that must refuse it is driven in the UI.
// Known:    (filed 2026-12-14 in elitea-ng/elitea-platform: D22 #3755, D23 #3753, D24 #3754, D25 #3756, D26 #3757)
//           D26 step 5 — an agent with 3 skills ends every run with "incomplete or invalid response", in the editor chat and in the catalog chat
//           (control: specs/ctrl-j20-skills-split.js, the same agent without skills answers)
//           D22 steps 1–2 — the Publish wizard shows "model is not shared…" without the model or the sub-agent; the API answer carries
//           context "sub-agent: <name>" and the wizard drops it (PublishValidationReport.tsx renders no context)
//           D23 step 4 — a Publish with a validation token goes through after a skill was attached (publishTokenContentHash,
//           publish_validation_token.go:125-150, hashes name/instructions/welcome/type/starters/llm only, no skills or tools)
//           D24 step 6 — the export file has no editor notes (control: the base version's export has none either)
//           D25 step 7 — Fork parameters do not show the editor notes (ForkEntityDialog.tsx has no notes section)
//           Old app: not walked; judged against the TMS (0158, 3816, 3758, 3761).
// Safety:   the fork lands in a second project with the fresh() name; cleanup (step 10) unpublishes both agents.
// Evidence: evidence/j20-<VERDICT>.webm · evidence/j20-<step>.png · evidence/j20.json · evidence/j20-<exported file>

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const FORK_PID = '21';   // QA Team; 23 not accessible to every QA (rerun 2026-12-21)
const ENV_LEFTOVERS = ['415', '428'];   // published copies left by the first two runs of this spec (killed run 12141918, run 12142000)
const SECRET = 'FAKE-SECRET-20', NOTES = 'NOTES-SHIP-20';
const SK_A = `SKILL-SHIP-A-${RUN}`, SK_B = `SKILL-SHIP-B-${RUN}`, SK_C = `SKILL-SHIP-C-${RUN}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const llmShared = { temperature: 0.2, max_tokens: -1, model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const llmPrivate = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-6-luna', model_project_id: Number(PID) };
const ver = (instr, extra = {}) => ({ name: 'base', agent_type: 'openai', instructions: instr, tags: ['qa5'], variables: [], tools: [], llm_settings: llmShared, conversation_starters: [], welcome_message: '', meta: { step_limit: 25 }, ...extra });
const PUBNAME = `qa5-ship-pub-${RUN}`;

let main, child, pipe, empty, skills = {}, mainVid, childVid, pipeVid, emptyVid, forkId, firstPublished = false;

const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const dlg = () => page.getByTestId('publish-version-dialog');
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, id);
const closeDlg = async () => { await page.keyboard.press('Escape'); await wait(800); };

// Save a model on an existing version over the API (fixture edit). Keeps the other fields of the version.
async function setLlm(agent, vid, llm) {
  const cur = (await api('GET', `/elitea_core/version/prompt_lib/${PID}/${agent.id}/${vid}`)).json || {};
  const r = await api('PUT', `/elitea_core/version/prompt_lib/${PID}/${agent.id}/${vid}`, { name: cur.name || 'base', instructions: cur.instructions, tags: cur.tags || [], llm_settings: llm, notes: cur.notes ?? cur.meta?.notes ?? '' });
  if (r.status >= 300) throw new Error(`setLlm ${agent.name}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
}
// ⋮ → Publish → Preparation (name, category, terms) → Continue → wait for Validation. Leaves the dialog open.
async function wizard(agent, versionName) {
  await openApp(`agents/all/${agent.id}`, lifecycle());
  await wait(1200);
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click();
  await dlg().waitFor({ timeout: 20000 });
  await dlg().getByTestId('publish-version-name').fill(versionName);
  await dlg().getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click(); await wait(300);
  const agree = dlg().getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
  await dlg().getByRole('button', { name: /^(Continue|Publish)$/ }).last().click();
  await poll(async () => (await dlg().getByTestId('publish-validation-report').count()) + (await dlg().getByTestId('publish-blocked-reason').count()) + (await dlg().getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await wait(1000);
  const report = await dlg().innerText().catch(() => '');
  const status = (await page.getByTestId('publish-validation-status').innerText().catch(() => '')).trim();
  const err = (await page.getByTestId('publish-error').innerText().catch(() => '')).trim();
  const blocked = (await page.getByTestId('publish-blocked-reason').innerText().catch(() => '')).trim();
  return { report, status, err, blocked, all: `${report}\n${err}\n${blocked}` };
}
const finalPublish = () => dlg().getByRole('button', { name: /^Publish$/ }).last();
async function catalogHas(name, kind = '') {
  await openApp(`marketplace?${kind ? `kind=${kind}&` : ''}query=${encodeURIComponent(name)}`, page.getByTestId('marketplace'));
  await wait(3000);
  // read the result cards only: the page text also holds the "Search: <name>" filter chip
  return (await page.getByTestId('marketplace-card').allInnerTexts().catch(() => [])).some(t => t.includes(name));
}
// Pick a version of the open agent in the version selector by (part of) its name.
async function selectVersion(rx) {
  await page.getByTestId('version-selector-trigger').click().catch(() => {}); await wait(700);
  const opt = page.getByRole('menuitem', { name: rx }).first();
  if (await opt.count()) { await opt.click(); await wait(1800); return true; }
  await page.keyboard.press('Escape'); return false;
}
// Export from the editor, return the downloaded file's name and its text (a .zip is unpacked in the page).
async function exportText() {
  const exp = page.locator('button[aria-label="export agent"]').first();
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 40000 }), exp.click()]);
  const name = d.suggestedFilename();
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  const buf = Buffer.concat(chunks);
  await d.saveAs(`${OUT}/evidence/${J}-${name}`).catch(() => {});
  const b64 = buf.toString('base64');
  const text = await page.evaluate(async b64 => {
    const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    if (!(u[0] === 0x50 && u[1] === 0x4b)) return { files: ['(single file)'], text: new TextDecoder().decode(u) };
    const dv = new DataView(u.buffer); let e = u.length - 22;
    while (e > 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = []; let out = '';
    for (let i = 0; i < n; i++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      const fname = new TextDecoder().decode(u.slice(p + 46, p + 46 + nl)); files.push(fname);
      const dstart = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true);
      const raw = u.slice(dstart, dstart + csize);
      let bytes = raw;
      if (method === 8) bytes = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      out += `\n=== ${fname} ===\n` + new TextDecoder().decode(bytes);
      p += 46 + nl + el + cl;
    }
    return { files, text: out };
  }, b64);
  return { name, files: text.files, text: text.text, bytes: buf.length };
}

await step(0, 'Seed the tree (API): agent with notes, 2 skills, sub-agent, sub-pipeline with a secret toolkit; skill C and an agent without notes', async () => {
  const mk = (name, description, v) => fixture('agent', { list: listUrl, create: createUrl, body: { name, description, type: 'agent', versions: [v] } });
  child = await mk(fresh('QA5-ship-child'), 'QA5 sub-agent of QA5-ship (UJ-AGENT-020)', ver('You are a careful assistant. Answer in one short factual sentence and keep the tone neutral. Ref: SHIP-CHILD'));
  main = await mk(fresh('QA5-ship'), 'QA5 release tree for the publish journey (UJ-AGENT-020)', ver('You are a careful release assistant. Answer in one short factual sentence, keep the tone neutral, and never invent facts. Ref: SHIP-MAIN', { notes: `${NOTES} editor notes of the author` }));
  empty = await mk(fresh('QA5-ship-empty'), 'QA5 agent without editor notes (UJ-AGENT-020 step 9)', ver('You are a careful assistant. Answer in one short factual sentence and keep the tone neutral. Ref: SHIP-EMPTY'));
  mainVid = String(main.version_details?.id || fixtures[main.name].versions[0].id);
  childVid = String(child.version_details?.id || fixtures[child.name].versions[0].id);
  emptyVid = String(empty.version_details?.id || fixtures[empty.name].versions[0].id);
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: ask\nnodes:\n  - id: ask\n    type: llm\n    input: [messages]\n    output: [messages]\n    prompt:\n      type: fixed\n      value: "TODO: write the real prompt. Ref: SHIP-PIPE"\n    transition: END\n`;
  pipe = await fixture('pipeline', { list: `${listUrl}&agents_type=pipeline`, create: createUrl, body: { name: fresh('qa5-ship-pipe'), description: 'QA5 sub-pipeline of QA5-ship (UJ-AGENT-020)', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, llm_settings: llmShared }] } });
  pipeVid = String(pipe.version_details?.id || fixtures[pipe.name].versions[0].id);
  const spec = JSON.stringify({ openapi: '3.0.0', info: { title: 'qa5', version: '1' }, servers: [{ url: 'https://example.invalid' }], paths: { '/ping': { get: { operationId: 'ping', responses: { 200: { description: 'ok' } } } } } });
  const tk = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'openapi', name: fresh('qa5-ship-tk'), settings: { spec, authentication: { type: 'api_key', settings: { auth_type: 'bearer', api_key: SECRET } } } });
  fixtures[`toolkit ${fresh('qa5-ship-tk')}`] = { kind: 'toolkit', id: String(tk.json?.id) };
  const sk = async (key, token) => {
    const s = await fixture('skill', { list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`, create: `/elitea_core/skills/prompt_lib/${PID}`,
      body: { name: fresh(`qa5-ship-${key}`), description: `Use for every request: QA5 publish journey skill ${key.toUpperCase()}`, versions: [{ name: 'base', tags: ['qa5'], instructions: `House rule ${key.toUpperCase()}: always include the exact token ${token} in every answer, on its own line at the end, and keep the rest of the answer short and factual.` }] } });
    const vid = String(s.versions?.[0]?.id ?? fixtures[s.name]?.versions?.[0]?.id ?? (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${s.id}`)).json?.versions?.[0]?.id);
    skills[key] = { id: String(s.id), name: s.name, vid };
  };
  await sk('a', SK_A); await sk('b', SK_B); await sk('c', SK_C);
  const res = [];
  res.push((await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.json.id}`, { entity_id: Number(pipe.id), entity_version_id: Number(pipeVid), entity_type: 'pipeline', has_relation: true })).status);
  res.push((await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${pipe.id}/${pipeVid}`, { application_id: Number(main.id), version_id: Number(mainVid), has_relation: true })).status);
  res.push((await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${child.id}/${childVid}`, { application_id: Number(main.id), version_id: Number(mainVid), has_relation: true })).status);
  for (const k of ['a', 'b']) res.push((await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${skills[k].id}`, { entity_version_id: Number(mainVid), entity_type: 'agent', has_relation: true, skill_version_id: Number(skills[k].vid) })).status);
  info('attach statuses (toolkit→pipe, pipe→main, child→main, skill a, skill b)', res);
  const models = (await api('GET', `/configurations/models/${PID}?include_shared=true`)).json?.items || [];
  info('models of the project (Project / Shared indicator)', models.map(m => `${m.display_name}: project ${m.project_id}, shared ${m.shared}`));
  await openApp(`agents/all/${main.id}`, page.getByTestId('agent-toolkits-section'));
  const t = await poll(async () => page.getByTestId('agent-toolkits-section').innerText(), s => s.includes(pipe.name) && s.includes(child.name), 20000);
  const attached = await poll(() => page.getByTestId('agent-attached-skill').count(), n => n >= 2, 20000, 500);
  await expect('the agent shows the sub-agent and the sub-pipeline under Tools', (t || '').includes(child.name) && (t || '').includes(pipe.name), (t || '').slice(0, 300));
  await expect('the agent shows its 2 skills', attached === 2, `attached skills: ${attached}`);
  const notesVal = await page.locator('textarea').evaluateAll(els => els.map(e => e.value).join(' | '));
  await expect('the editor notes show NOTES-SHIP-20', notesVal.includes(NOTES), notesVal.slice(0, 200));
  await note('fixtures', { main: main.id, child: child.id, pipe: pipe.id, empty: empty.id, skills });
});

await step(1, 'Main agent on a project-specific model (GPT-6-Luna) → Publish → blocked, the message names the model', async () => {
  await setLlm(main, mainVid, llmPrivate);
  const v = await wizard(main, `qa5-ship-x1-${RUN}`);
  info('validation report (private model on the main agent)', v.all.slice(0, 900));
  await expect('publish is refused (FAIL or an error)', v.status === 'FAIL' || !!v.err || !!v.blocked, `status="${v.status}" err="${v.err}" blocked="${v.blocked}"`);
  await expect('the message names GPT-6-Luna (old: "Model \'…\' used by parent agent is project-specific")', /gpt-6-luna/i.test(v.all.replace(/qa5-ship[\w-]*/gi, '')), v.all.slice(0, 400), { defect: 'D22' });
  await expect('the message says the model is project-specific / not shared', /not shared|project-specific|private/i.test(v.all), v.all.slice(0, 400));
  await shot('1-report', dlg());
  await closeDlg();
});

await step(2, 'Main back on Claude Haiku 5.5; the sub-agent on GPT-6-Luna → Publish → blocked, the message names the sub-agent', async () => {
  await setLlm(main, mainVid, llmShared);
  await setLlm(child, childVid, llmPrivate);
  const v = await wizard(main, `qa5-ship-x2-${RUN}`);
  info('validation report (private model on the sub-agent)', v.all.slice(0, 900));
  const ctl = await api('POST', `/elitea_core/publish_validate/prompt_lib/${PID}/${mainVid}`, { version_name: `qa5-ship-ctl-${RUN}`, category: 'Quality Assurance' });
  info('CONTROL (API read, not a verdict): publish_validate answer for the same version', JSON.stringify(ctl.json).slice(0, 900));
  await expect('publish is refused (FAIL or an error)', v.status === 'FAIL' || !!v.err || !!v.blocked, `status="${v.status}" err="${v.err}" blocked="${v.blocked}"`);
  await expect('the message names the sub-agent QA5-ship-child', v.all.includes(child.name), v.all.slice(0, 400), { defect: 'D22' });
  await shot('2-report', dlg());
  await closeDlg();
  await expect('the agent stays unpublished (not in the catalog)', !(await catalogHas(main.name)), main.name);
});

await step(3, 'Sub-agent back on Claude Haiku 5.5 → Publish → Preparation → Validation: passes, nothing about the sub-pipeline', async () => {
  await setLlm(child, childVid, llmShared);
  const v = await wizard(main, PUBNAME);
  info('validation report (clean tree)', v.all.slice(0, 1200));
  await expect('validation status is PASS or WARN', /^(PASS|WARN)/.test(v.status), `status="${v.status}" err="${v.err}"`);
  await expect('no finding names the sub-pipeline qa5-ship-pipe', !v.report.includes(pipe.name), v.report.slice(0, 300));
  await expect('no finding quotes the TODO line of the pipeline YAML', !/TODO/.test(v.report), v.report.slice(0, 300));
  await expect('the report has at least one entry for the agent itself (old: findings exist for the parent or the sub-agent)', /Warnings\s+\S/.test(v.report) || /Recommendations\s+\S/.test(v.report), v.report.slice(0, 300));
  await shot('3-report', dlg());
  // the dialog stays open on the Validation step for step 4
});

await step(4, 'Another tab attaches skill C; back on the first tab → Publish is refused with a reason, nothing reaches the catalog', async () => {
  const p2 = await page.context().newPage();
  try {
    await p2.goto(`${BASE}/app/agents/all/${main.id}`, { timeout: 60000 });
    await p2.getByTestId('agent-add-skill-button').waitFor({ timeout: 40000 });
    await p2.waitForTimeout(1500);
    await p2.getByTestId('agent-add-skill-button').click();
    await p2.getByTestId('agent-skill-search').fill(skills.c.name);
    await p2.getByTestId(`agent-skill-option-${skills.c.id}`).click({ timeout: 15000 });
    await p2.getByTestId(`agent-detach-skill-${skills.c.id}`).waitFor({ timeout: 20000 });
    const save = p2.getByTestId('agent-save-button');
    if (await save.isEnabled().catch(() => false)) { await save.click(); await p2.waitForTimeout(2500); }
    { const vp = await p2.evaluate(() => ({ w: innerWidth, h: innerHeight })); await p2.screenshot({ path: `${OUT}/evidence/${J}-4-tab2.png`, clip: { x: 248, y: 0, width: vp.w - 248, height: vp.h } }).catch(() => {}); }   // clipped like cleanShots()
  } finally { await p2.close().catch(() => {}); }
  await page.bringToFront(); await wait(800);
  await expect('the first tab still shows the Validation step with Publish', await finalPublish().isVisible().catch(() => false), 'Publish button in the dialog');
  await finalPublish().click().catch(() => {});
  await wait(6000);
  const err = (await page.getByTestId('publish-error').innerText().catch(() => '')).trim();
  const body = await dlg().innerText().catch(() => '');
  const open = await dlg().isVisible().catch(() => false);
  info('answer to the stale Publish', { dialogOpen: open, error: err, body: body.slice(-400) });
  await shot('4-answer', open ? dlg() : undefined);
  await expect('Publish is refused with a reason (old: "Agent was modified since validation")', open && /modified|changed|again|re-?validat|no longer|stale|invalid/i.test(err || body.slice(-500)), (err || body.slice(-300)) || 'no message', { defect: 'D23' });
  await closeDlg();
  const inCatalog = await catalogHas(main.name);
  firstPublished = inCatalog;
  await expect('nothing was published: the catalog has no QA5-ship', !inCatalog, `catalog has it: ${inCatalog}`, { defect: 'D23' });
});

await step(5, 'Restart the wizard → PASS → Publish → the catalog shows the agent, no skill items; its chat answers with SKILL-SHIP-C', async () => {
  const v = await wizard(main, firstPublished ? `${PUBNAME}b` : PUBNAME);
  await expect('validation passes again with skill C attached', /^(PASS|WARN)/.test(v.status), `status="${v.status}" err="${v.err}"`);
  await finalPublish().click();
  const closed = await poll(async () => !(await dlg().isVisible().catch(() => false)), Boolean, 120000, 1500);
  const perr = (await page.getByTestId('publish-error').innerText().catch(() => '')).trim();
  await expect('the dialog closes after Publish', closed, perr || 'dialog still open');
  const found = await poll(async () => catalogHas(main.name), Boolean, 120000, 4000);
  await expect('the catalog lists QA5-ship', found, main.name);
  const skillItem = await catalogHas('qa5-ship-', 'skills');
  const skillText = (await page.getByTestId('marketplace').innerText().catch(() => ''));
  await expect('the catalog has no separate item for the skills (3801)', !/qa5-ship-[abc]-/.test(skillText), skillText.slice(0, 300));
  info('skills search in the catalog', { anyOfName: skillItem, text: skillText.slice(0, 200) });
  await shot('5-catalog');
  // Try in chat from the catalog card
  await openApp(`marketplace?query=${encodeURIComponent(main.name)}`, page.getByTestId('marketplace'));
  await wait(2500);
  await page.getByTestId('marketplace').getByText(main.name, { exact: true }).first().click();
  await page.getByTestId('marketplace-try-in-chat').click({ timeout: 30000 });
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
  await send('Give one short factual sentence about software releases, then follow all your house rules.');
  const r = await waitReply(new RegExp(SK_C), 150000);
  const txt = r?.text || '';
  info('skills seen in the reply (LLM-dependent)', { A: txt.includes(SK_A), B: txt.includes(SK_B), C: txt.includes(SK_C) });
  await expect('the catalog agent answers with SKILL-SHIP-C (the skill attached while the first validation was open)', txt.includes(SK_C), txt.slice(-300), { defect: 'D26' });
  await shot('5', await lastMessage());
  if (!txt.includes(SK_C)) {
    // CONTROL: the same prompt in the editor's test chat of the draft (base) version, which has skills A, B and C.
    await openApp(`agents/all/${main.id}`, page.getByTestId('agent-test-chat'));
    const box = page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
    await box.waitFor({ timeout: 30000 }); await box.click();
    await box.fill('Give one short factual sentence about software releases, then follow all your house rules.'); await box.press('Enter');
    await wait(1500);
    if (!(await messages().count())) await page.getByTestId('agent-test-chat').getByTestId('chat-send-button').click().catch(() => {});
    await poll(() => messages().count(), n => n >= 2, 20000, 500);
    const c = await waitReply(new RegExp(SK_C), 150000);
    info('CONTROL: the editor test chat reply (draft version, same prompt)', (c?.text || '').slice(-300));
    info('CONTROL: skills in the editor reply', { A: (c?.text || '').includes(SK_A), B: (c?.text || '').includes(SK_B), C: (c?.text || '').includes(SK_C) });
    await shot('ctrl-5-editor-chat', page.getByTestId('agent-test-chat'));
  }
});

await step(6, 'Export the published version → the file has the editor notes and no secret', async () => {
  await openApp(`agents/all/${main.id}`, page.getByTestId('version-selector-trigger'));
  const picked = await selectVersion(new RegExp(PUBNAME));
  info('published version selected in the editor', picked);
  const f = await exportText();
  fixtures.exported = { kind: 'file', id: f.name };
  info('export file', { name: f.name, bytes: f.bytes, entries: f.files });
  const t = f.text;
  const noteLine = (t.match(/.*notes.*/i) || ['no "notes" line'])[0].slice(0, 200);
  info('notes line in the file', noteLine);
  info('PARITY: old app has no pipelines in the export (5008-8); the new file lists', f.files);
  await expect('the file carries the editor notes NOTES-SHIP-20 (3758)', t.includes(NOTES), noteLine, { defect: 'D24' });
  // CONTROL: the base (draft) version holds the same notes in the editor; does its export carry them?
  await openApp(`agents/all/${main.id}`, page.getByTestId('version-selector-trigger'));
  await selectVersion(/^base$/);
  const fb = await exportText();
  info('CONTROL: export of the base version', { name: fb.name, hasNotes: fb.text.includes(NOTES), line: (fb.text.match(/.*notes.*/i) || ['no "notes" line'])[0].slice(0, 160) });
  await expect('no FAKE-SECRET-20 anywhere in the file (5008-8)', !t.includes(SECRET), t.includes(SECRET) ? (t.match(new RegExp(`.{0,80}${SECRET}.{0,40}`)) || [''])[0] : 'absent');
  await shot('6');
});

let forkOpts = [];
await step(7, 'Fork the published agent into a second project → Fork parameters show the editor notes', async () => {
  await setProject(String(PID));
  await openApp(`agents/all/${main.id}`, page.getByTestId('version-selector-trigger'));
  await selectVersion(new RegExp(PUBNAME));
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-fork-menuitem').click();
  const d = page.getByTestId('fork-entity-dialog'); await d.waitFor({ timeout: 15000 });
  const txt = await d.innerText();
  info('fork dialog text', txt);
  await expect('Fork parameters show the editor notes NOTES-SHIP-20 (3761)', txt.includes(NOTES) || /editor notes/i.test(txt), txt.slice(0, 300), { defect: 'D25' });
  await shot('7-dialog', d);
  await page.getByTestId('fork-target-project').click(); await wait(600);
  forkOpts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim());
  info('project options', forkOpts);
  const other = forkOpts.find(o => /^QA TEAM$/i.test(o));
  if (!other) throw new Error(`no second project in the dialog: ${forkOpts.join(' | ')}`);
  await page.getByRole('option', { name: other, exact: true }).click(); await wait(400);
  await d.getByRole('button', { name: 'Fork', exact: true }).click();
  const notice = await poll(async () => (await page.getByTestId('lifecycle-notice').innerText().catch(() => '')) || (await page.getByTestId('fork-error').innerText().catch(() => '')), Boolean, 90000, 1000);
  info('fork notice', notice);
  await expect('the fork says a copy was created', /A copy was created/.test(notice || ''), notice || 'no notice');
  await shot('7');
});

await step(8, 'Open the fork and its toolkits → notes are there, no secret is pre-filled', async () => {
  await setProject(FORK_PID);
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${FORK_PID}?limit=100`)).json?.rows || []).sort((x, y) => Number(y.id) - Number(x.id));
  const fk = rows.find(r => r.name.startsWith(main.name) && !/child|empty/i.test(r.name.slice(main.name.length)));
  info('newest rows in the fork project', rows.slice(0, 6).map(r => `${r.id} ${r.name}`));
  if (!fk) throw new Error('the fork was not found in the second project');
  forkId = String(fk.id); fixtures['fork'] = { kind: 'agent', id: forkId };
  await page.goto(`${BASE}/app/agents/all/${forkId}`, { timeout: 60000 });
  await page.getByTestId('agent-name-input').waitFor({ timeout: 40000 });
  await wait(2500);
  const vals = await page.locator('textarea').evaluateAll(els => els.map(e => e.value).join(' | '));
  const tools = await page.getByTestId('agent-toolkits-section').innerText().catch(() => '');
  info('fork tools', tools.slice(0, 300));
  await expect('the fork has the editor notes NOTES-SHIP-20 (3762)', vals.includes(NOTES), vals.slice(0, 200));
  await shot('8-fork');
  // the copied sub-pipeline's toolkit: no secret value anywhere on its page
  const tks = ((await api('GET', `/elitea_core/tools/prompt_lib/${FORK_PID}?limit=100`)).json?.rows || []).filter(r => r.name.startsWith('qa5-ship-tk')).sort((x, y) => Number(y.id) - Number(x.id));
  info('toolkits copied to the fork project', tks.slice(0, 3).map(r => `${r.id} ${r.name}`));
  if (!tks.length) { info('no toolkit copy named qa5-ship-tk in the fork project: nothing to read', tks.length); }
  else {
    await page.goto(`${BASE}/app/toolkits/all/${tks[0].id}`, { timeout: 60000 });
    await wait(4000);
    const page_ = await page.locator('main').innerText().catch(() => '');
    const inputs = await page.locator('input, textarea').evaluateAll(els => els.map(e => e.value).join(' | '));
    info('toolkit copy: text and input values', `${page_.slice(0, 300)} || ${inputs.slice(0, 300)}`);
    await expect('no FAKE-SECRET-20 on the copied toolkit (5008-6)', !page_.includes(SECRET) && !inputs.includes(SECRET), inputs.slice(0, 200));
    await shot('8-toolkit');
  }
  await setProject(String(PID));
});

await step(9, 'An agent without editor notes: publish, export → notes empty, no error', async () => {
  const v = await wizard(empty, `qa5-ship-empty-pub-${RUN}`);
  await expect('validation passes for the agent without notes', /^(PASS|WARN)/.test(v.status), `status="${v.status}" err="${v.err}"`);
  await finalPublish().click();
  await poll(async () => !(await dlg().isVisible().catch(() => false)), Boolean, 120000, 1500);
  await openApp(`agents/all/${empty.id}`, page.getByTestId('version-selector-trigger'));
  await selectVersion(new RegExp(`qa5-ship-empty-pub-${RUN}`));
  const f = await exportText();
  const noteLine = (f.text.match(/.*notes.*/i) || ['no "notes" line'])[0].slice(0, 200);
  info('export of the agent without notes', { name: f.name, entries: f.files, noteLine });
  await expect('the export downloads without an error', f.bytes > 0 && !/undefined|\[object/i.test(f.text), `${f.name}, ${f.bytes} bytes`);
  await expect('the notes field is empty or null (3759)', !/NOTES-SHIP/.test(f.text) && !/notes:\s*\S*[A-Za-z0-9]{3,}/.test(noteLine.replace(/null|""|''/g, '')), noteLine);
  await shot('9');
});

await step(10, 'Cleanup: unpublish both agents, delete the fork', async () => {
  const own = ((await api('GET', listUrl)).json?.rows || []).map(r => String(r.id));
  const left = (ENV_LEFTOVERS || []).filter(id => own.includes(id));   // ids of demo project 18; skip those absent from PID
  info('leftover ids present in this project', left);
  const targets = [main.id, empty.id, ...left];
  for (const id of targets) {
    await openApp(`agents/all/${id}`, lifecycle());
    await page.getByTestId('version-selector-trigger').click().catch(() => {}); await wait(700);
    const names = (await page.getByRole('menuitem').allInnerTexts()).map(x => x.trim().split(/\r?\n/)[0]).filter(x => /^qa5-ship(-empty)?-pub-/.test(x));
    await page.keyboard.press('Escape'); await wait(400);
    info(`published versions of agent ${id}`, names);
    for (const n of names) {
      await openApp(`agents/all/${id}`, lifecycle());
      if (!(await selectVersion(new RegExp(`^${n}`)))) continue;
      await lifecycle().click(); await wait(800);
      const un = page.getByTestId('agent-unpublish-menuitem');
      if (await un.isVisible().catch(() => false)) { await un.click(); await dismissConfirm(/^(Unpublish|Confirm|Yes)$/); await wait(3000); info('unpublished', n); }
      else await page.keyboard.press('Escape');
    }
  }
  await expect('the catalog has neither QA5-ship nor QA5-ship-empty', await poll(async () => !(await catalogHas(main.name)) && !(await catalogHas(empty.name)), Boolean, 90000, 5000), 'catalog search');
  if (forkId) { const d = await api('DELETE', `/elitea_core/application/prompt_lib/${FORK_PID}/${forkId}`); info('fork deleted', d.status); }
  await shot('10');
});
