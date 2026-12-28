// UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar · journey doc journeys/fork/UJ-FORK-008-fork-keeps-settings.md · run: ./run.sh UJ-FORK-008
// SPEC fk8-fork-keeps-settings — UJ-FORK-008: the settings that are easy to lose when an agent is forked
// Journey:  JOURNEYS.md J8 (UJ-FORK-008) · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    RUN_PID=<your project> ./run.sh UJ-FORK-008     (./envcheck.sh first: the browser session must be logged in)
//           optional second project as the fork target: SPEC_VARS="TARGET:'<project name>',TARGET_PID:'<id>'" (a project you can edit);
//           without it the fork goes into the project the dialog preselects (the run's own project).
// Needs:    a project you can edit; a chat model is NOT needed for the source (its model is deliberately one that no project lists).
// Fixtures: step 0 over the API, fresh() name: qa5-fk8-src-<run> — 8 chat starters, editor notes, welcome message, instructions
//           ending `Ref: FK8-SRC-<run>`, llm_settings.model_name = a model no project lists (stands for "model missing in the target":
//           a second project with a different model list needs admin rights). The Avatar still is uploaded in step 1 (UI).
//           Forks and copies are named like the source and stay in the project: delete them by name prefix qa5-fk8-.
// Old app:  dev.elitea.ai: fork falls back to the FIRST model of the target's list, keeps starters (limit 4 there, so 4/4), editor notes,
//           welcome and Auto-discovery OFF, opens the copy after "Fork Complete" → "Got it"; no Avatar tab (old agents have an icon only).
// Known:    D1 steps 1/6 — NG has no Auto-discovery switch on the agent editor (old app: General section, per version)
//           D2 step 3 — after Fork the app stays on the source agent (old app: "Fork Complete" → Got it opens the fork; NG docs say it takes you to the copy)
//           D3 step 9 — the Fork dialog's Editor notes preview shows the notes as loaded, not as just saved, until the page is reloaded (the fork itself gets the saved notes)
//           Not judged in the UI: the model fallback (the editor shows the project default for a missing model while the stored name stays, step 5 is info) and the reply of step 8 (project usage budget exhausted on the run day).
// Evidence: evidence/UJ-FORK-008-<VERDICT>.webm · evidence/UJ-FORK-008-<step>.png · evidence/UJ-FORK-008.json

cleanShots();
page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });   // the editor asks "leave page?" when a field is dirty
const GHOST = 'qa5-ghost-model-not-in-any-project';
const SRC_REF = `Ref: FK8-SRC-${RUN}`;
const NOTES_A = `FK8 editor notes original ${RUN}`, NOTES_B = `FK8 editor notes MODIFIED IN B ${RUN}`;
const STARTERS = Array.from({ length: 8 }, (_, i) => `Starter ${i + 1} FK8-${RUN}`);
const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
const TPID = String((ENV.VARS && ENV.VARS.TARGET_PID) || PID);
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
  discovery: () => page.getByText(/auto-discovery/i).first(),
  avatarTab: () => page.getByRole('tab', { name: 'Avatar' }),
  stillSource: () => page.getByTestId('avatar-slot-still-source'),
  stillUpload: () => page.getByTestId('avatar-slot-still-upload'),
  save: () => page.getByTestId('agent-save-button'),
  testChat: () => page.getByTestId('agent-test-chat'),
};

const listAgents = async pid => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100`)).json?.rows || []);
const forksOf = async (name, notIds) => (await listAgents(TPID)).filter(r => r.name === name && !notIds.includes(String(r.id)));
const bodyText = () => page.locator('body').innerText();
async function openEditor(id, pid = PID) {
  await openApp(`agents/all/${id}`, loc('name'));
  await dismiss();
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
async function chooseTarget() {
  if (!TARGET) return (await loc('target').innerText().catch(() => '')).replace(/​/g, '').trim();
  await loc('target').click(); await wait(500);
  await page.getByRole('option', { name: TARGET, exact: true }).click(); await wait(400);
  return TARGET;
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
  await note('fixtures', fixtures);
  await openEditor(src.id);
  await expect('the source opens with its name', (await loc('name').inputValue()) === srcName, srcName);
});

await step(1, 'Source editor: 8 starters (over the limit), editor notes, Auto-discovery, upload an avatar still', async () => {
  const st = await startersValues();
  await expect('the source shows all 8 starters in order', JSON.stringify(st) === JSON.stringify(STARTERS), st.join(' | '));
  const nb = await openNotes();
  await expect('the source shows its editor notes', (await nb.inputValue()) === NOTES_A, await nb.inputValue());
  await expect('the editor has an Auto-discovery switch (old app: General, under the description)', await loc('discovery').isVisible().catch(() => false), 'Auto-discovery text on the editor', { defect: 'D1' });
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
  await expect('one fork exists next to the source', forks.length === 1, `rows named ${srcName} besides the source: ${forks.length}`);
  forkB = forks[0];
  fixtures.forkB = { kind: 'agent', id: String(forkB?.id) };
});

await step(4, 'The fork keeps the 8 starters in order, the welcome and the editor notes', async () => {
  await openEditor(forkB.id);
  const st = await startersValues();
  await expect('the fork shows all 8 starters in source order', JSON.stringify(st) === JSON.stringify(STARTERS), st.join(' | '));
  const nb = await openNotes();
  await expect('the fork shows the source\'s editor notes', (await nb.inputValue()) === NOTES_A, await nb.inputValue());
  const t = await bodyText();
  await expect('the fork is not labelled as forked from an unrelated Marketplace listing (old: no banner for a fork of a private agent)', !/Forked from QA5-/.test(t) && !/Listing withdrawn/.test(t), (t.match(/Forked from[^\n]*/) || ['no "Forked from" banner'])[0]);
  await shot('4-fork');
});

await step(5, 'The fork\'s model is one the project lists (the source\'s model is missing)', async () => {
  await openEditor(forkB.id);
  const m = (await loc('model').innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
  info('model selector text', m);
  // The editor shows the project's default model for a model that is missing, so the UI cannot tell a stored fallback from a stored missing name.
  info('PARITY: old app stores the first model of the list on the fork; NG editor shows a model name', m);
  await expect('the fork\'s editor shows a model the project lists', m !== '' && !m.includes(GHOST), m || 'empty model selector');
  await shot('5-model', loc('model'));
});

await step(6, 'Auto-discovery stays OFF on the fork', async () => {
  await openEditor(forkB.id);
  const vis = await loc('discovery').isVisible().catch(() => false);
  await expect('the fork\'s editor has an Auto-discovery switch', vis, 'Auto-discovery text', { defect: 'D1' });
  if (vis) {
    const sw = page.getByRole('switch', { name: /auto-discovery/i }).first();
    await expect('the Auto-discovery switch is OFF', (await sw.isChecked().catch(() => null)) === false, String(await sw.isChecked().catch(() => 'no switch role')));
  }
  await shot('6-discovery');
});

await step(7, 'The avatar still travels with the fork', async () => {
  await openEditor(forkB.id);
  await loc('avatarTab').click(); await wait(1200);
  const s = await loc('stillSource').innerText().catch(() => '');
  await expect('the fork\'s Still slot shows "Own file"', /Own file/.test(s), s || 'no Still slot');
  await shot('7-avatar', page.getByTestId('edit-application-avatar-panel'));
});

await step(8, 'The fork answers with the source\'s marker', async () => {
  await openEditor(forkB.id);
  let r;
  try { r = await testChat('Who are you?', /Ref: FK8-SRC-/); } catch (e) { r = { text: `no reply: ${String(e.message || e).slice(0, 120)}` }; }
  await shot('8-reply', loc('testChat'));
  if (/usage budget/i.test(r.text || '') || /usage budget/i.test(await loc('testChat').innerText().catch(() => ''))) info('NOT RUN: the project usage budget is exhausted, the agent cannot answer', (r.text || '').slice(0, 200));
  else await expect('the reply carries the source\'s marker (the fork runs on a model that exists)', (r.text || '').includes(SRC_REF), (r.text || '').slice(-200));
});

await step(9, 'Editor notes over two forks: A → B (edited) → C; A stays', async () => {
  await openEditor(forkB.id);
  const nb = await openNotes();
  await nb.click(); await page.keyboard.press('Control+A'); await page.keyboard.type(NOTES_B);
  await loc('save').click(); await wait(3000);
  await openForkDialog();
  const live = await loc('dialog').innerText();
  await expect('right after Save the fork dialog already shows B\'s new notes (TMS 3767 step 21)', live.includes(NOTES_B), live.slice(0, 300), { defect: 'D3' });
  await loc('dialog').getByRole('button', { name: 'Cancel' }).click(); await wait(500);
  await openEditor(forkB.id);
  await expect('B shows the edited notes after a reload', (await (await openNotes()).inputValue()) === NOTES_B, await (await openNotes()).inputValue());
  await openForkDialog();
  const txt = await loc('dialog').innerText();
  await expect('the fork dialog of B shows B\'s current notes', txt.includes(NOTES_B) && !txt.includes(NOTES_A), txt.slice(0, 300));
  await chooseTarget();
  const notice = await confirmFork();
  info('second fork notice', notice);
  await wait(2000);
  const forks = await forksOf(srcName, [String(src.id), String(forkB.id)]);
  await expect('a second fork C exists', forks.length === 1, `rows: ${forks.length}`);
  forkC = forks[0];
  fixtures.forkC = { kind: 'agent', id: String(forkC?.id) };
  await openEditor(forkC.id);
  await expect('C carries B\'s edited notes', (await (await openNotes()).inputValue()) === NOTES_B, await (await openNotes()).inputValue());
  await shot('9-C');
  await openEditor(src.id);
  await expect('A still has the original notes', (await (await openNotes()).inputValue()) === NOTES_A, await (await openNotes()).inputValue());
});
