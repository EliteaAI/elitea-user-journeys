// UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar · journey doc journeys/fork/UJ-FORK-008-fork-keeps-settings.md · run: ./run.sh UJ-FORK-008
// SPEC fk8-fork-keeps-settings — UJ-FORK-008: the settings that are easy to lose when an agent is forked
// Journey:  JOURNEYS.md J8 (UJ-FORK-008) · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    RUN_PID=<your project> ./run.sh UJ-FORK-008     (./envcheck.sh first: the browser session must be logged in)
//           cross-project verdict: a second project you can write to, by NAME: RUN_VARS="TARGET:'<project name>'" (picked by name in the Fork dialog, never by id);
//           without TARGET the fork goes into the project the dialog preselects (the run's own project) and the notes say so.
// Needs:    a project you can edit; a chat model is NOT needed for the source (its model is deliberately one that no project lists).
// Fixtures: step 0 over the API, fresh() name: qa5-fk8-src-<run> — 8 chat starters, editor notes, welcome message, instructions
//           ending `Ref: FK8-SRC-<run>`, llm_settings.model_name = a model no project lists (stands for "model missing in the target":
//           a second project with a different model list needs admin rights). The Avatar still is uploaded in step 1 (UI).
//           Forks and copies are named like the source. Step 10 deletes them (source project and target project) by the exact run name.
// Old app:  dev.elitea.ai: fork falls back to the FIRST model of the target's list, keeps starters (limit 4 there, so 4/4), editor notes,
//           welcome and Auto-discovery OFF, opens the copy after "Fork Complete" → "Got it"; no Avatar tab (old agents have an icon only).
// Known:    D1 steps 1/6 — NG has no Auto-discovery switch on the agent editor (old app: General section, per version) (#4955)
//           D2 step 3 — no "Fork Complete" dialog, the app stays on the source agent (#4951; old app: "Fork Complete" → Got it opens the fork; NG docs say it takes you to the copy)
//           D3 step 9 — the Fork dialog's Editor notes preview shows the notes as loaded, not as just saved, until the page is reloaded (the fork itself gets the saved notes) (#4956)
//           D0 step 2 — the Fork dialog's PROJECT field is blank / Fork enabled without a project (#4950; re-checked here with a real target in the list)
//           D5 step 8 — NEW, not filed: the fork keeps the stored missing model name; the editor shows the project default, but chat answers MODEL_REQUEST_REJECTED (old app: the fork falls back to the first model of the target's list and answers)
//           Not judged in the UI: the stored model name after the fork (step 5 is info); the reply of step 8 is NOT RUN when the project usage budget is exhausted.
// Evidence: evidence/UJ-FORK-008-<VERDICT>.webm · evidence/UJ-FORK-008-<step>.png · evidence/UJ-FORK-008.json

cleanShots();
page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });   // the editor asks "leave page?" when a field is dirty
const GHOST = 'qa5-ghost-model-not-in-any-project';
const SRC_REF = `Ref: FK8-SRC-${RUN}`;
const NOTES_A = `FK8 editor notes original ${RUN}`, NOTES_B = `FK8 editor notes MODIFIED IN B ${RUN}`;
const STARTERS = Array.from({ length: 8 }, (_, i) => `Starter ${i + 1} FK8-${RUN}`);
const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
let TPID = String(PID), SRCPROJ = '', forkOpts = [], projNames = {};
let src, forkB, forkC, srcName;
const png64 = 'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAUElEQVR42u3PQQkAAAgEsAtqBHtbwwi+hcEKLF3zWgQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQErsAClgTxh7PHoLAAAAAASUVORK5CYII=';

var L = {
  name: () => page.getByTestId('agent-name-input'),
  menu: () => page.getByTestId('agent-lifecycle-menu-button'),
  forkItem: () => page.getByTestId('agent-fork-menuitem'),
  dialog: () => page.getByTestId('fork-entity-dialog'),
  target: () => page.getByTestId('fork-target-project'),
  notice: () => page.getByTestId('lifecycle-notice'),
  starters: () => page.getByTestId('agent-conversation-starter-input'),
  startersSection: () => page.getByTestId('agent-conversation-starters-section'),
  notesHeader: () => page.getByRole('button', { name: 'EDITOR NOTES' }),
  notesBox: () => page.getByRole('textbox', { name: 'Notes' }),
  model: () => page.getByRole('group', { name: 'Model Selector Menu' }).first(),
  discovery: () => page.getByText(/auto-discovery/i).filter({ hasNotText: /UJ-FORK-008/ }).first(),   // not the run's own step banner
  avatarTab: () => page.getByRole('tab', { name: 'Avatar' }),
  stillSource: () => page.getByTestId('avatar-slot-still-source'),
  stillUpload: () => page.getByTestId('avatar-slot-still-upload'),
  save: () => page.getByTestId('agent-save-button'),
  testChat: () => page.getByTestId('agent-test-chat'),
};

const listAgents = async pid => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100`)).json?.rows || []);
const forksOf = async (name, notIds, pid = TPID) => (await listAgents(pid)).filter(r => r.name === name && !notIds.includes(String(r.id)));
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
// openApp() always switches back to RUN_PID: a page of ANOTHER project (the fork's) is opened by setting the project first.
async function openAt(pid, route, ready) {
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}
const bodyText = () => page.locator('body').innerText();
async function openEditor(id, pid = PID) {
  if (String(pid) === String(PID)) { await openApp(`agents/all/${id}`, loc('name')); await dismiss(); }
  else await openAt(pid, `agents/all/${id}`, loc('name'));
}
async function openNotes() {
  const box = loc('notesBox');
  if (!(await box.isVisible().catch(() => false))) { await loc('notesHeader').click(); await wait(600); }
  await box.waitFor({ timeout: 15000 });
  return box;
}
async function startersValues() {
  const sec = loc('startersSection');
  if ((await loc('starters').count()) === 0 && (await sec.count())) { await sec.click().catch(() => {}); await wait(500); }
  const n = await loc('starters').count();
  const out = [];
  for (let i = 0; i < n; i++) out.push(await loc('starters').nth(i).inputValue());
  return out;
}
async function openForkDialog() {
  await loc('menu').click(); await wait(400);
  await loc('forkItem').click();
  await loc('dialog').waitFor({ timeout: 15000 });
  await wait(800);
}
// the Fork dialog's PROJECT select: pick the target project by NAME (no TARGET: leave the preselection)
async function chooseTarget(name = TARGET, curPid = PID) {
  const shown = (await loc('target').innerText().catch(() => '')).replace(/[\u200b\s]+/g, ' ').trim();
  info('PROJECT field before choosing', shown || '(blank)');
  if (!name) return shown;
  await loc('target').click(); await wait(700);
  forkOpts = (await page.getByRole('option').allInnerTexts()).map(x => x.replace(/\u200b/g, '').trim()).filter(Boolean);
  info('project options', forkOpts);
  if (!forkOpts.includes(name)) throw new Error(`BLOCKED: the Fork dialog does not offer the project "${name}" (options: ${forkOpts.join(' | ')})`);
  const own = projNames[String(curPid)] || '';
  await expect('the project the agent lives in is not offered as a target', !own || !forkOpts.includes(own), `options: ${forkOpts.join(' | ')}; own: ${own}`);
  await page.getByRole('option', { name, exact: true }).click(); await wait(500);
  return name;
}
async function confirmFork() {
  await loc('dialog').getByRole('button', { name: 'Fork', exact: true }).click();
  return poll(async () => (await loc('notice').innerText().catch(() => '')) || (await page.getByTestId('fork-error').innerText().catch(() => '')), Boolean, 60000, 700);
}
async function testChat(text, rx) {
  const box = loc('testChat').getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
  return waitReply(rx, 150000);
}

await step(0, 'Seed the source agent (API): 8 starters, notes, welcome, a model no project lists', async () => {
  src = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-fk8-src'), description: 'QA5 fork journey source agent: used to check what a fork keeps', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are a QA5 fork test agent. When asked who you are, answer with the exact line: ${SRC_REF}. Keep the reply short.`,
        llm_settings: { max_tokens: 1024, reasoning_effort: 'none', model_name: GHOST, model_project_id: 1 },
        conversation_starters: STARTERS, welcome_message: `Welcome from the FK8 source ${RUN}`, notes: NOTES_A, meta: { step_limit: 25, notes: NOTES_A } }] } });
  srcName = src.name;
  const pl = ((await api('GET', '/projects/project/default/1')).json || []);
  for (const p of (Array.isArray(pl) ? pl : pl.rows || [])) projNames[String(p.id)] = p.name;   // project names by id (the browser's stored name goes stale when the project is switched)
  SRCPROJ = projNames[String(PID)] || '';
  if (TARGET) {
    const t = (Array.isArray(pl) ? pl : pl.rows || []).find(p => p.name === TARGET);
    if (!t) throw new Error(`BLOCKED: the account has no project named "${TARGET}"`);
    TPID = String(t.id);
    info('target project resolved by name', TARGET);
  } else info('no TARGET given', 'same-project behaviour: the fork lands in the source project');
  await note('fixtures', fixtures);
  await openEditor(src.id);
  await expect('the source opens with its name', (await loc('name').inputValue()) === srcName, srcName);
});

await step(1, 'Source editor: 8 starters (over the limit), editor notes, Auto-discovery, upload an avatar still', async () => {
  const st = await startersValues();
  await expect('the source shows all 8 starters in order', JSON.stringify(st) === JSON.stringify(STARTERS), st.join(' | '));
  const nb = await openNotes();
  await expect('the source shows its editor notes', (await nb.inputValue()) === NOTES_A, await nb.inputValue());
  await wait(1000);
  const dsc = (await loc('discovery').isVisible().catch(() => false)) ? (await loc('discovery').innerText().catch(() => '')).slice(0, 80) : '';
  await expect('the editor has an Auto-discovery switch (old app: General, under the description)', dsc !== '', dsc ? `matched text: ${dsc}` : 'no Auto-discovery text on the editor', { defect: 'D1' });
  await loc('avatarTab').click(); await wait(1000);
  // The Upload button opens a native chooser, which blocks playwright-cli: skip input.click() in the page, then set the hidden input.
  await page.evaluate(() => { const o = HTMLInputElement.prototype.click; HTMLInputElement.prototype.click = function () { if (this.type === 'file') return; return o.call(this); }; });
  await loc('stillUpload').click(); await wait(500);
  await page.getByTestId('avatar-file-input').setInputFiles({ name: 'fk8-still.png', mimeType: 'image/png', buffer: Buffer.from(png64, 'base64') });
  await poll(() => loc('stillSource').innerText().catch(() => ''), t => /Own file/.test(t), 30000, 700);
  await expect('the Still slot shows "Own file" after the upload', /Own file/.test(await loc('stillSource').innerText()), await loc('stillSource').innerText());
  await loc('save').click(); await wait(3000);
  await shot('1-avatar', page.getByTestId('edit-application-avatar-panel'));
});

await step(2, 'Open ⋮ → Fork: the dialog names the agent and shows its editor notes', async () => {
  await openEditor(src.id);
  await openForkDialog();
  const txt = await loc('dialog').innerText();
  info('fork dialog', txt.slice(0, 500));
  await expect('the dialog is titled Fork parameters', /Fork parameters/.test(txt), txt.slice(0, 80));
  await expect('the dialog names the agent and its type', txt.includes(srcName) && /Type: agent/.test(txt), txt.slice(0, 200));
  await expect('the dialog shows the open version\'s editor notes', txt.includes(NOTES_A), txt.slice(0, 400));
  const sel0 = (await loc('target').innerText().catch(() => '')).replace(/[\u200b\s]/g, '');
  await expect('the PROJECT field shows a project name or a "Select project" prompt, never a blank', sel0.length > 0, JSON.stringify(sel0), { defect: 'D0' });
  const t = await chooseTarget();
  info('target project', t);
  await shot('2-dialog', loc('dialog'));
});

await step(3, 'Fork → a copy is created and the app opens it', async () => {
  const before = page.url();
  const notice = await confirmFork();
  info('fork notice', notice);
  await expect('the fork reports a created copy (old: "Fork Complete")', /A copy was created|Fork Complete|forked/i.test(notice || ''), notice || 'no notice');
  await wait(2500);
  await expect('the app opens the copy (NG docs: "takes you to it"; old: Got it opens the fork)', page.url() !== before && !new RegExp(`/agents/all/${src.id}(\\?|$)`).test(page.url()), page.url(), { defect: 'D2' });
  const forks = await forksOf(srcName, [String(src.id)]);
  await expect(TARGET ? 'one fork exists in the target project' : 'one fork exists next to the source', forks.length === 1, `rows named ${srcName} besides the source: ${forks.length}`);
  if (TARGET) await expect('the source project got no extra copy', (await forksOf(srcName, [String(src.id)], PID)).length === 0, 'no extra row in the source project');
  forkB = forks[0];
  fixtures.forkB = { kind: 'agent', id: String(forkB?.id) };
});

await step(4, 'The fork keeps the 8 starters in order, the welcome and the editor notes', async () => {
  await openEditor(forkB.id, TPID);
  const st = await startersValues();
  await expect('the fork shows all 8 starters in source order', JSON.stringify(st) === JSON.stringify(STARTERS), st.join(' | '));
  const nb = await openNotes();
  await expect('the fork shows the source\'s editor notes', (await nb.inputValue()) === NOTES_A, await nb.inputValue());
  const t = await bodyText();
  await expect('the fork is not labelled as forked from an unrelated Marketplace listing (old: no banner for a fork of a private agent)', !/Forked from QA5-/.test(t) && !/Listing withdrawn/.test(t), (t.match(/Forked from[^\n]*/) || ['no "Forked from" banner'])[0]);
  await shot('4-fork', loc('testChat'));
});

await step(5, 'The fork\'s model is one the project lists (the source\'s model is missing)', async () => {
  await openEditor(forkB.id, TPID);
  const m = (await loc('model').innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
  info('model selector text', m);
  // The editor shows the project's default model for a model that is missing, so the UI cannot tell a stored fallback from a stored missing name.
  info('PARITY: old app stores the first model of the list on the fork; NG editor shows a model name', m);
  try {
    const d = (await api('GET', `/elitea_core/application/prompt_lib/${TPID}/${forkB.id}`)).json || {};
    const ls = (d.version_details || (d.versions || [])[0] || {}).llm_settings || {};
    info('INFO stored model on the fork (API): the stored name is kept, the editor shows the project default', ls.model_name || '(none)');
  } catch (e) { info('stored model (API)', 'not readable'); }
  await expect('the fork\'s editor shows a model the project lists', m !== '' && !m.includes(GHOST), m || 'empty model selector');
  await shot('5-model', loc('model'));
});

await step(6, 'Auto-discovery stays OFF on the fork', async () => {
  await openEditor(forkB.id, TPID);
  const vis = await loc('discovery').isVisible().catch(() => false);
  await expect('the fork\'s editor has an Auto-discovery switch', vis, 'Auto-discovery text', { defect: 'D1' });
  if (vis) {
    const sw = page.getByRole('switch', { name: /auto-discovery/i }).first();
    await expect('the Auto-discovery switch is OFF', (await sw.isChecked().catch(() => null)) === false, String(await sw.isChecked().catch(() => 'no switch role')));
  }
  // the area where the old app has the switch (General, under the name / description): frame the editor form, not the whole page
  await loc('name').scrollIntoViewIfNeeded().catch(() => {});
  await shot('6-discovery', loc('name').locator('xpath=ancestor::*[8]'));
});

await step(7, 'The avatar still travels with the fork', async () => {
  await openEditor(forkB.id, TPID);
  await loc('avatarTab').click(); await wait(1200);
  const s = await loc('stillSource').innerText().catch(() => '');
  await expect('the fork\'s Still slot shows "Own file"', /Own file/.test(s), s || 'no Still slot');
  await shot('7-avatar', page.getByTestId('edit-application-avatar-panel'));
});

await step(8, 'The fork answers with the source\'s marker', async () => {
  await openEditor(forkB.id, TPID);
  let r;
  try { r = await testChat('Who are you?', /Ref: FK8-SRC-/); } catch (e) { r = { text: `no reply: ${String(e.message || e).slice(0, 120)}` }; }
  await shot('8-reply', loc('testChat'));
  if (/usage budget/i.test(r.text || '') || /usage budget/i.test(await loc('testChat').innerText().catch(() => ''))) info('NOT RUN: the project usage budget is exhausted, the agent cannot answer', (r.text || '').slice(0, 200));
  else await expect('the reply carries the source\'s marker (the fork runs on a model that exists)', (r.text || '').includes(SRC_REF), (r.text || '').slice(-200), { defect: 'D5' });
});

await step(9, 'Editor notes over two forks: A → B (edited) → C; A stays', async () => {
  await openEditor(forkB.id, TPID);
  const nb = await openNotes();
  await nb.click(); await page.keyboard.press('Control+A'); await page.keyboard.type(NOTES_B);
  await loc('save').click(); await wait(3000);
  await openForkDialog();
  const live = await loc('dialog').innerText();
  await shot('9-dialog-after-save', loc('dialog'));
  await expect('right after Save the fork dialog already shows B\'s new notes (TMS 3767 step 21)', live.includes(NOTES_B), live.slice(0, 300), { defect: 'D3' });
  await loc('dialog').getByRole('button', { name: 'Cancel' }).click(); await wait(500);
  await openEditor(forkB.id, TPID);
  await expect('B shows the edited notes after a reload', (await (await openNotes()).inputValue()) === NOTES_B, await (await openNotes()).inputValue());
  await openForkDialog();
  const txt = await loc('dialog').innerText();
  await expect('the fork dialog of B shows B\'s current notes', txt.includes(NOTES_B) && !txt.includes(NOTES_A), txt.slice(0, 300));
  // B lives in the target project, which the dialog does not offer: C goes back to the source project (no TARGET: the same project)
  await chooseTarget(TARGET ? SRCPROJ : '', TPID);
  const notice = await confirmFork();
  info('second fork notice', notice);
  await wait(2000);
  const CPID = TARGET ? PID : TPID;
  const forks = await forksOf(srcName, [String(src.id), String(forkB.id)], CPID);
  await expect(TARGET ? 'a second fork C exists in the source project' : 'a second fork C exists', forks.length === 1, `rows: ${forks.length}`);
  forkC = forks[0];
  fixtures.forkC = { kind: 'agent', id: String(forkC?.id) };
  await openEditor(forkC.id, CPID);
  await expect('C carries B\'s edited notes', (await (await openNotes()).inputValue()) === NOTES_B, await (await openNotes()).inputValue());
  await shot('9-C');
  await openEditor(src.id);
  await expect('A still has the original notes', (await (await openNotes()).inputValue()) === NOTES_A, await (await openNotes()).inputValue());
});

await step(10, 'Clean up: the source and the forks in both projects (API, exact run name only)', async () => {
  const own = n => n === srcName && /^qa5-fk8-src-/.test(n) && n.endsWith(`-${RUN}`);
  const pids = [...new Set([String(TPID), String(PID)])];
  const find = async pid => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100&query=${encodeURIComponent(srcName)}`)).json?.rows || []).filter(r => own(r.name));
  let gone = 0;
  for (const pid of pids) for (const r of await find(pid)) { const d = await api('DELETE', `/elitea_core/application/prompt_lib/${pid}/${r.id}`); info(`delete agent ${r.name} #${r.id} in ${pid}`, `HTTP ${d.status}`); gone++; }
  let left = 0;
  for (const pid of pids) left += (await find(pid)).length;
  await expect('nothing of this run is left in the source and target projects', left === 0, `${gone} deleted, ${left} left`);
});
