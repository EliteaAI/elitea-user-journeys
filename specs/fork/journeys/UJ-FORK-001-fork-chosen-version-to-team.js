// UJ-FORK-001 — Copy my agent's chosen version into a team project and keep working on it there · journey doc journeys/fork/UJ-FORK-001-fork-chosen-version-to-team.md · run: ./run.sh UJ-FORK-001
// SPEC j1-fork-chosen-version-to-team — UJ-FORK-001: fork a non-latest version of my own agent into a second project
// Journey:  JOURNEYS.md J1 (UJ-FORK-001) · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    RUN_PID=<source project> ./run.sh UJ-FORK-001        (./run.sh check first; the browser session must be logged in)
//           Target project: the Fork dialog's own list. Name it with RUN_VARS="TARGET:'<project name>'"; default = the first project offered.
// Needs:    TWO projects the account can write to: RUN_PID (source) and one more (target). Without a second project the Fork
//           dialog's list is empty and steps 3-6 are BLOCKED (the spec stops at step 3 and says so; it does not pass around it).
// Fixtures: step 0 over the API, fresh() names: qa5-fork-<run> with versions base (FORK-V1), v2 (FORK-V2 + Editor notes FORK-NOTE,
//           the version that is forked) and v3 (FORK-V3, the latest). The fork lands in the target project and is deleted in step 7.
// Known:    D1 step 2 — Fork is enabled with no project picked: the dialog preselects the SOURCE project invisibly (the select
//           shows blank), so Fork copies into the source project (ForkEntityDialog.tsx defaultProjectId; old app: no preselection, Fork disabled)
//           D2 steps 3/4 — no "Fork Complete" view and no "Got it": the dialog closes with the notice "A copy was created in the chosen
//           project." and the browser stays on the source (EntityLifecycleControls.tsx:259-275); old app lands on the fork
//           Control: controls/ctrl-fork-same-project.js (the same journey into the preselected source project: isolates "no second project"
//           from "fork broken").
// Evidence: evidence/UJ-FORK-001-<VERDICT>.webm · evidence/UJ-FORK-001-<step>.png · evidence/UJ-FORK-001.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
const SAME = !!(ENV.VARS && ENV.VARS.SAME);   // control only: fork into the preselected source project
const V1_REF = `Ref: FORK-V1-${RUN}`, V2_REF = `Ref: FORK-V2-${RUN}`, V3_REF = `Ref: FORK-V3-${RUN}`;
const NOTE = `Editor note FORK-NOTE-${RUN}: keep v2 for the team`, WELCOME2 = `Welcome v2 FORK-WELCOME-${RUN}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
let src, v1Vid, v2Vid, v3Vid, forkOpts = [], targetName = '', targetPid = '', copy = null, srcName = '', renamed = '';

const L = {
  lifecycle: () => page.getByTestId('agent-lifecycle-menu-button'),
  forkItem: () => page.getByTestId('agent-fork-menuitem'),
  dialog: () => page.getByTestId('fork-entity-dialog'),
  targetSelect: () => page.getByTestId('fork-target-project'),
  nameInput: () => page.getByTestId('agent-name-input'),
  save: () => page.getByTestId('agent-save-button'),
  notice: () => page.getByTestId('lifecycle-notice'),
};
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
async function cleanup() {   // fixtures are qa5- names of this run: remove the copy and the source (API)
  if (copy) { const r = await api('DELETE', `/elitea_core/application/prompt_lib/${targetPid}/${copy.id}`); info('delete fork', `HTTP ${r.status}`); copy = null; }
  if (src) { const r = await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${src.id}`); info('delete source', `HTTP ${r.status}`); src = null; }
}
const blocked = async why => { await cleanup().catch(() => {}); throw new Error(`BLOCKED: ${why}`); };

async function mkVersion(base, name, instructions, extra = {}) {
  const b = { ...base, id: undefined, name, instructions, ...extra };
  const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${src.id}`, b);
  if (r.status >= 300) throw new Error(`version ${name}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
  return String(r.json.id);
}
// openApp() always switches back to RUN_PID: open a page of ANOTHER project (the fork's) by setting the project first.
async function openAt(pid, route, ready) {
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}
async function openFork() {
  await setProject(PID);
  await openApp(`agents/all/${src.id}/${v2Vid}`, L.lifecycle());
  await L.lifecycle().click(); await wait(800);
  await L.forkItem().click();
  await L.dialog().waitFor({ timeout: 15000 });
}

await step(0, 'Seed the agent with three versions (API)', async () => {
  src = await fixture('agent', { list: listUrl, create: createUrl,
    body: { name: fresh('qa5-fork'), description: 'QA5 fork journey source agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are the fork agent. Answer in one short sentence, then end with: ${V1_REF}` }] } });
  srcName = src.name;
  const bd = src.version_details || {};
  v1Vid = String(bd.id || fixtures[src.name].versions[0].id);
  const meta = bd.meta || {};
  v2Vid = await mkVersion(bd, 'v2', `You are the fork agent version two. Answer in one short sentence, then end with: ${V2_REF}`,
    { welcome_message: WELCOME2, conversation_starters: ['Who are you?'], meta: { ...meta, notes: NOTE }, notes: NOTE });
  v3Vid = await mkVersion(bd, 'v3', `You are the fork agent version three. Answer in one short sentence, then end with: ${V3_REF}`,
    { welcome_message: 'Welcome v3', meta: { ...meta, notes: 'Editor note v3' }, notes: 'Editor note v3' });
  // The first PUT of a version after POST carries the notes (POST alone left them empty on demo)
  for (const [vid, nm, ins, w, n] of [[v2Vid, 'v2', `You are the fork agent version two. Answer in one short sentence, then end with: ${V2_REF}`, WELCOME2, NOTE]]) {
    await api('PUT', `/elitea_core/version/prompt_lib/${PID}/${src.id}/${vid}`, { ...bd, id: undefined, name: nm, instructions: ins, welcome_message: w, conversation_starters: ['Who are you?'], meta: { ...meta, notes: n }, notes: n });
  }
  await note('fixtures', fixtures);
  await openApp(`agents/all/${src.id}/${v2Vid}`, L.lifecycle());
  await expect('the agent opens on version v2 (route carries the v2 id)', page.url().includes(`/${v2Vid}`), page.url().replace(BASE, ''));
});

await step(1, 'Open the agent on its non-latest version v2', async () => {
  const txt = await page.locator('main').innerText();
  await expect('the open version is v2, not the latest v3 (the route carries the v2 id)', page.url().includes(`/${v2Vid}`) && !page.url().includes(`/${v3Vid}`), page.url().replace(BASE, ''));
  await expect('the v2 instructions carry the v2 marker', txt.includes(V2_REF) || (await page.content()).includes(V2_REF), V2_REF);
});

await step(2, 'Menu → Fork → "Fork parameters": source project excluded, Fork disabled, Editor notes read-only', async () => {
  await openFork();
  const d = L.dialog();
  const txt = await d.innerText();
  info('fork dialog', txt);
  await expect('the dialog title reads "Fork parameters"', /Fork parameters/.test(txt), txt.slice(0, 80));
  await expect('the main entity is the agent, type agent', txt.includes(srcName) && /Type:\s*agent/i.test(txt), txt.slice(0, 200));
  await expect('Fork is disabled until a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isDisabled().catch(() => false), 'Fork button', { defect: 'D1' });
  await expect('the Editor notes of v2 are shown', txt.includes(NOTE), txt.slice(0, 300));
  await expect('the Editor notes are read-only (no input holds them)', (await d.locator('input,textarea').evaluateAll((els, n) => els.filter(e => (e.value || '').includes(n)).length, NOTE)) === 0, 'no field with the note');
  await L.targetSelect().click(); await wait(700);
  forkOpts = (await page.getByRole('option').allInnerTexts()).map(s => s.replace(/​/g, '').trim()).filter(Boolean);
  info('project options', forkOpts);
  const own = await page.evaluate(() => localStorage.getItem('el.project.name') || '');
  const others = forkOpts.filter(o => o !== 'Select project');
  if (others.length) await expect('the source project is not offered as a target', !forkOpts.includes(own), `options: ${forkOpts.join(' | ')}; source: ${own}`);
  else info('source exclusion not decidable: the dialog offers no project at all', `options: ${forkOpts.join(' | ')}; source: ${own}`);
  await shot('2-options', page.getByRole('listbox'));
});

await step(3, 'Pick the target project → Fork → the copy is created', async () => {
  const cand = forkOpts.filter(o => o !== 'Select project');
  if (SAME) { targetName = '(source project, preselected)'; targetPid = String(PID); }
  else if (!cand.length) await blocked(`the Fork dialog offers no project besides "Select project" (account has only the source project ${PID}); a second project the account can write to is needed`);
  const d = L.dialog();
  if (!SAME) {
    targetName = TARGET && cand.includes(TARGET) ? TARGET : cand[0];
    await page.getByRole('option', { name: targetName, exact: true }).click(); await wait(400);
  } else await page.keyboard.press('Escape');   // control: leave the select as the dialog set it
  await expect('Fork is enabled once a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isEnabled(), targetName);
  await d.getByRole('button', { name: 'Fork', exact: true }).click();
  const done = await poll(async () => {
    const dlgTxt = await d.innerText().catch(() => '');
    const notice = await L.notice().innerText().catch(() => '');
    return /Fork Complete/.test(dlgTxt) ? `dialog:${dlgTxt}` : notice ? `notice:${notice}` : (await page.getByTestId('fork-error').innerText().catch(() => '')) ? `error` : '';
  }, Boolean, 90000, 1000);
  info('after Fork', done);
  await expect('the fork reports success ("Fork Complete" in old app; notice "A copy was created" in NG)', /Fork Complete|A copy was created/.test(done || ''), done || 'nothing');
  await expect('a "Fork Complete" view with a Got it button is shown (old app)', /Fork Complete/.test(done || '') && await page.getByRole('button', { name: 'Got it' }).isVisible().catch(() => false), done || 'nothing', { defect: 'D2' });
});

await step(4, 'Got it → the fork opens in the target project: one version, configuration preserved', async () => {
  if (!targetName) await blocked('no fork (step 3)');
  const got = page.getByRole('button', { name: 'Got it' });
  if (await got.isVisible().catch(() => false)) { await got.click(); await wait(2500); }
  const landed = page.url();
  if (!SAME) { const tl = await api('GET', `/projects/project/default/1`); targetPid = String((tl.json || []).find(p => p.name === targetName)?.id || ''); }
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${targetPid}?limit=100&sort_by=created_at&sort_order=desc`)).json?.rows || []);
  copy = rows.find(r => r.name === srcName && String(r.id) !== String(src.id));
  await expect('the copy exists in the target project under the same name', !!copy, `target ${targetName}: ${rows.slice(0, 5).map(r => r.name).join(', ')}`);
  if (!copy) await blocked('copy not found');
  fixtures.copy = { kind: 'agent', id: String(copy.id) };
  await expect('after Got it the browser is on the fork', landed.includes(`/agents/all/${copy.id}`), landed.replace(BASE, ''), { defect: 'D2' });
  if (!page.url().includes(`/${copy.id}`)) await openAt(targetPid, `agents/all/${copy.id}`, L.nameInput());   // NG stays on the source: open the copy
  const txt = await page.locator('main').innerText();
  await expect('the page shows the v2 instructions marker', txt.includes(V2_REF) || (await page.content()).includes(V2_REF), V2_REF);
  await expect('the page shows the v2 welcome message', txt.includes(WELCOME2) || (await page.content()).includes(WELCOME2), WELCOME2);
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${copy.id}`)).json || {};
  await expect('exactly one version', (det.versions || []).length === 1, `versions: ${(det.versions || []).map(v => v.name).join(',')}`);
  const vd = det.version_details || {};
  await expect('the Editor notes of v2 travelled with the fork', (vd.notes || vd.meta?.notes || '') === NOTE, String(vd.notes || vd.meta?.notes));
  info('the single version is named', (det.versions || []).map(v => v.name).join(',') + ' (old app: "base")');
  await expect('the fork is marked as forked', copy.is_forked === true, String(copy.is_forked) + ' (list row)');
});

await step(5, '"Forked from": card and table view', async () => {
  if (!copy) await blocked('no fork (step 3)');
  await openAt(targetPid, 'agents/all', page.locator('main'));
  await wait(2500);
  const has = async () => (await page.locator('main').innerText()).includes('Forked from') || (await page.locator('[data-testid*="fork" i],[aria-label*="Forked from"]').count()) > 0;
  await expect('card view: the fork shows a "Forked from" indicator', await has(), 'list text');
  await shot('5-card', page.locator('main'));
  const tbl = page.getByRole('button', { name: /table view|list view/i }).first();
  if (await tbl.isVisible().catch(() => false)) { await tbl.click(); await wait(1500); }
  await expect('table view: the fork shows a "Forked from" indicator', await has(), 'list text');
  const link = page.locator('[data-testid="entity-row-forked-from"]').first();
  if (await link.isVisible().catch(() => false)) { await link.click(); await wait(2500); info('NG: clicking "Forked from" in the table opens', page.url().replace(BASE, '') + (page.url().includes(`/${src.id}`) ? ' (the source)' : '') + ' (old app: the icon is not clickable, its tooltip names the source)'); }
});

await step(6, 'Rename the fork → the source keeps its name', async () => {
  if (!copy) await blocked('no fork (step 3)');
  renamed = `${srcName}-renamed`;
  await openAt(targetPid, `agents/all/${copy.id}`, L.nameInput());
  await L.nameInput().click(); await L.nameInput().fill(renamed);
  await poll(() => L.save().isEnabled().catch(() => false), Boolean, 10000, 500);
  await L.save().click(); await wait(2500);
  await openAt(PID, `agents/all/${src.id}`, L.nameInput());
  const nm = await L.nameInput().inputValue();
  await expect('the source agent still has its own name', nm === srcName, `"${nm}" vs "${srcName}"`);
  const fk = (await api('GET', `/elitea_core/application/prompt_lib/${targetPid}/${copy.id}`)).json || {};
  await expect('the fork carries the new name', fk.name === renamed, String(fk.name));
});

await step(7, 'Clean up the fixtures (API)', async () => {
  await cleanup();
  await expect('cleanup requests were sent', true, 'see info rows');
});
