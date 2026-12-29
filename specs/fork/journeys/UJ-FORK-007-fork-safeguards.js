// UJ-FORK-007 — Fork safeguards: cancel leaves nothing, repeated forks of my own agent, forking at the skill limit · journey doc journeys/fork/UJ-FORK-007-fork-safeguards.md · run: ./run.sh UJ-FORK-007
// SPEC UJ-FORK-007-fork-safeguards — cancel / X before Fork creates nothing; the same agent forked twice into one project gives two independent copies; a 50-skill agent forks at the skill limit
// Journey:  UJ-FORK-007 · feature forking · written 2026-12-28
// Repro:    RUN_PID=<your own editable project> RUN_SESSION=<logged-in session> ./run.sh UJ-FORK-007   (./envcheck.sh first)
// Needs:    a project you can edit (RUN_PID) and, for the cross-project verdict, a second one you can write to, named by
//           RUN_VARS="TARGET:'<project name>'" (picked by NAME in the Fork dialog, never by id). Without TARGET the spec keeps the
//           old same-project behaviour (the dialog's preselected project = the source) and says so in its notes.
// Fixtures: step 0 over the API, fresh() names: qa5-fk007-<run> (Ref FK007-<run>), qa5-fk007-full-<run> with 50 skills
//           qa5-fk007-full-<run>-s01…s50 attached (the skill limit is 50 per agent). Step 7 deletes them in the source AND the
//           copies / forked skill records in the target (by exact run name only).
// New UI:   editor ⋮ (agent-lifecycle-menu-button) → Fork (agent-fork-menuitem) → fork-entity-dialog ("Fork parameters":
//           PROJECT, MAIN ENTITY, Cancel / Close X / Fork); Agents list cards (entity-card-name), search agent-summary-search
// Known:    D1 step 1 — the PROJECT field is blank (the current project is preselected but is not in the option list: ForkEntityDialog defaultProjectId vs useForkTargetProjects, #954)
//           D2 step 3 — no "Fork Complete" dialog, no navigation to the copy: a one-line toast only (EntityLifecycleControls.tsx:260-274)
//           D3 step 5 — the dialog has no Skills section / "n of 50 skills selected" (ForkEntityDialog.tsx)
// Evidence: evidence/UJ-FORK-007-<VERDICT>.webm · evidence/UJ-FORK-007-<step>.png · evidence/UJ-FORK-007.json
cleanShots();

const A = fresh('qa5-fk007');
const S = fresh('qa5-fk007-full');
const REF = `FK007-${RUN}`;
const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';   // target project NAME (never an id); empty = same project as the source
let agentA, agentS, copiesA = [], copiesS = [], TPID = String(PID), targetName = '', forkOpts = [];

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  menu: () => page.getByTestId('agent-lifecycle-menu-button'),
  forkItem: () => page.getByTestId('agent-fork-menuitem'),
  dlg: () => page.getByTestId('fork-entity-dialog'),
  cancel: () => page.getByTestId('fork-entity-dialog').getByRole('button', { name: 'Cancel', exact: true }),
  closeX: () => page.getByTestId('fork-entity-dialog').getByRole('button', { name: 'Close', exact: true }),
  forkBtn: () => page.getByTestId('fork-entity-dialog').getByRole('button', { name: 'Fork', exact: true }),
  projectSel: () => page.getByTestId('fork-entity-dialog').getByRole('combobox').first(),
  searchBtn: () => page.getByTestId('agent-summary-search'),
  search: () => page.getByRole('textbox', { name: 'Search agents' }),
  cardNames: () => page.getByTestId('entity-card-name'),
  counter: () => page.getByTestId('agent-skills-counter'),
  targetSel: () => page.getByTestId('fork-target-project'),
  cardForkedFrom: () => page.getByTestId('entity-card-forked-from'),
  rowForkedFrom: () => page.getByTestId('entity-row-forked-from'),
  rows: () => page.getByTestId('entity-list-row'),
};

const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const idsByNameIn = async (pid, name) => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100&query=${encodeURIComponent(name)}`)).json?.rows || [])
  .filter(r => r.name === name).map(r => String(r.id)).sort((a, b) => a - b);
const idsByName = name => idsByNameIn(PID, name);
const skillsIn = async (pid, prefix) => ((await api('GET', `/elitea_core/skills/prompt_lib/${pid}?limit=500&query=${encodeURIComponent(prefix)}`)).json?.items || [])
  .filter(r => r.name === prefix || r.name.startsWith(prefix + '-s'));
// the skills list returns 20 per page whatever limit says: the count is its `total`
const skillTotal = async (pid, prefix) => Number((await api('GET', `/elitea_core/skills/prompt_lib/${pid}?limit=20&query=${encodeURIComponent(prefix)}`)).json?.total || 0);
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
// openApp() always switches back to RUN_PID: a page of ANOTHER project (the fork's) is opened by setting the project first.
async function openAt(pid, route, ready) {
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}

// UI count of agents with this exact name in project pid. View-agnostic: card view (entity-card-name) or table view
// (entity-list-row, the name is a cell of the row); the Agents list remembers the view (?view=table).
async function uiCount(name, pid = PID) {
  const ready = async () => (await loc('search').isVisible()) || (await loc('searchBtn').isVisible());
  if (String(pid) === String(PID)) await openApp('agents/all', ready);
  else { await setProject(pid); await page.goto(`${BASE}/app/agents/all`, { timeout: 60000 }); await poll(ready, Boolean, 60000, 1000); await wait(1500); await dismiss(); }
  if (!(await loc('search').isVisible())) await loc('searchBtn').click();
  await loc('search').fill(name);
  await wait(2500);
  return poll(async () => {
    const cards = (await loc('cardNames').allInnerTexts()).map(x => x.trim()).filter(x => x === name).length;
    const rows = (await loc('rows').allInnerTexts()).filter(x => x.split('\n').map(y => y.trim()).includes(name)).length;
    return cards + rows;
  }, n => n >= 0, 6000, 1000);
}
const forkedFromCount = async () => (await loc('cardForkedFrom').count()) + (await loc('rowForkedFrom').count());
// the Fork dialog's PROJECT select: pick the TARGET by NAME (no TARGET: leave the preselection, as before)
async function pickTarget() {
  if (!TARGET) { targetName = '(source project, preselected)'; return; }
  const sel = (await loc('targetSel').count()) ? loc('targetSel') : loc('projectSel');
  await sel.click(); await wait(700);
  forkOpts = (await page.getByRole('option').allInnerTexts()).map(x => x.replace(/\u200b/g, '').trim()).filter(Boolean);
  info('project options', forkOpts);
  const own = await page.evaluate(() => localStorage.getItem('el.project.name') || '');
  if (!forkOpts.includes(TARGET)) throw new Error(`BLOCKED: the Fork dialog does not offer the project "${TARGET}" (options: ${forkOpts.join(' | ')})`);
  await expect('the source project is not offered as a target', !own || !forkOpts.includes(own), `options: ${forkOpts.join(' | ')}; source: ${own}`);
  await page.getByRole('option', { name: TARGET, exact: true }).click(); await wait(500);
  targetName = TARGET;
}
async function openFork(id) {
  await openApp(`agents/all/${id}`, loc('menu'));
  await resetUi();
  await loc('menu').click();
  await loc('forkItem').click();
  await loc('dlg').waitFor({ timeout: 15000 });
  await dismiss().catch(() => {});
}

await step(0, 'Seed the agent and the 50-skill agent (API)', async () => {
  agentA = await fixture('agent', { list: listUrl, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: A, description: `QA5 fork safeguards fixture. Ref: ${REF}`, type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are a fork fixture. When asked who you are, answer: Ref: ${REF}` }] } });
  agentS = await fixture('agent', { list: listUrl, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: S, description: `QA5 fork skill-limit fixture. Ref: ${REF}-FULL`, type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are the full agent. Ref: ${REF}-FULL` }] } });
  const av = String(fixtures[S].versions[0]?.id || agentS.version_details?.id);
  let ok = 0;
  for (let i = 1; i <= 50; i++) {
    const nm = `${S}-s${String(i).padStart(2, '0')}`;
    const sk = await api('POST', `/elitea_core/skills/prompt_lib/${PID}`, { name: nm, description: `QA5 fork skill ${i}. Use when asked for ${nm}.`, versions: [{ name: 'base', instructions: `Reply with ${nm}.`, tags: ['qa5'] }] });
    if (sk.status >= 300) throw new Error(`skill ${nm}: HTTP ${sk.status} ${JSON.stringify(sk.json).slice(0, 160)}`);
    const svid = String(sk.json.versions?.[0]?.id || sk.json.version_details?.id);
    const at = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${sk.json.id}`, { entity_version_id: Number(av), entity_type: 'agent', has_relation: true, skill_version_id: Number(svid) });
    if (at.status >= 300) throw new Error(`attach ${nm}: HTTP ${at.status} ${JSON.stringify(at.json).slice(0, 160)}`);
    ok++;
  }
  info('skills seeded and attached', ok);
  if (TARGET) {
    const pl = ((await api('GET', '/projects/project/default/1')).json || []);
    const t = (Array.isArray(pl) ? pl : pl.rows || []).find(p => p.name === TARGET);
    if (!t) throw new Error(`BLOCKED: the account has no project named "${TARGET}"`);
    TPID = String(t.id);
    info('target project resolved by name', TARGET);
  } else info('no TARGET given', 'same-project behaviour: the fork lands in the source project');
  await openApp(`agents/all/${agentA.id}`, loc('menu'));
  await expect('the fixture agent opens in the editor', (await page.getByRole('heading', { name: A }).count()) + (await page.getByText(A).count()) > 0, A);
  await note('fixtures', fixtures);
});

await step(1, 'Open Fork, then Cancel → nothing is created', async () => {
  await openFork(agentA.id);
  const txt = await loc('dlg').innerText();
  info('dialog text', txt.slice(0, 400));
  await expect('the dialog is titled "Fork parameters"', /Fork parameters/.test(txt), txt.slice(0, 200));
  await expect('it names the agent being forked (MAIN ENTITY) and its type', txt.includes(A) && /Type:\s*agent/.test(txt), txt.slice(0, 300));
  const sel = (await loc('projectSel').innerText().catch(() => '')).replace(/[\u200b\s]/g, '');
  info('PROJECT field shows', sel || '(blank)');
  await expect('the PROJECT field shows a project name or a "Select project" prompt, never a blank', sel.length > 0, JSON.stringify(sel), { defect: 'D1' });
  await pickTarget();
  await shot('1-dialog', loc('dlg'));
  await loc('cancel').click();
  await loc('dlg').waitFor({ state: 'hidden', timeout: 10000 });
  await expect('Cancel closes the dialog', (await loc('dlg').count()) === 0, 'fork-entity-dialog gone');
  await expect('the user stays on the source agent', page.url().includes(`/agents/all/${agentA.id}`), page.url().replace(BASE, ''));
  await expect('exactly one agent with this name is in the Agents list', (await uiCount(A)) === 1, `agents named ${A}`);
  if (TARGET) await expect('Cancel left nothing in the target project (API)', (await idsByNameIn(TPID, A)).length === 0, `agents named ${A} in ${TARGET}`);
});

await step(2, 'Open Fork, close with X → nothing is created', async () => {
  await openFork(agentA.id);
  await pickTarget();
  await loc('closeX').click();
  await loc('dlg').waitFor({ state: 'hidden', timeout: 10000 });
  await expect('X closes the dialog', (await loc('dlg').count()) === 0, 'fork-entity-dialog gone');
  await expect('the user stays on the source agent', page.url().includes(`/agents/all/${agentA.id}`), page.url().replace(BASE, ''));
  await expect('still exactly one agent with this name', (await uiCount(A)) === 1, `agents named ${A}`);
  if (TARGET) await expect('X left nothing in the target project (API)', (await idsByNameIn(TPID, A)).length === 0, `agents named ${A} in ${TARGET}`);
});

await step(3, 'Fork my agent into the project → a copy there, with a confirmation', async () => {
  await openFork(agentA.id);
  await pickTarget();
  await loc('forkBtn').click();
  const seen = await poll(async () => (await page.getByText(/Fork Complete|A copy was created|Forked/i).count()) > 0, Boolean, 20000, 500);
  const txt = await page.evaluate(() => document.body.innerText.slice(0, 1500));
  await shot('3-confirm');
  await expect('a "Fork Complete" confirmation names the forked agent (as the old app: "1 agents: <name>", Got it)', /Fork Complete/.test(txt) && txt.includes(A), seen ? 'a notice appeared, no Fork Complete dialog' : 'no confirmation', { defect: 'D2' });
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  await wait(1500);
  copiesA = (await idsByNameIn(TPID, A)).filter(i => i !== String(agentA.id));
  info('copy ids', copiesA);
  const exp = TARGET ? 1 : 2;   // cross-project: the target list shows the copy alone; same project: source + copy
  await expect(`the Agents list of the target project shows ${exp} agent(s) with this name`, (await uiCount(A, TPID)) === exp, `agents named ${A} in ${targetName}`);
  await expect('the copy shows "Forked from" its source (card or table view)', (await forkedFromCount()) >= 1, 'entity-card-forked-from / entity-row-forked-from');
  await shot('3-target-list', page.locator('main'));
  if (TARGET) await expect('the source project still has exactly one such agent', (await uiCount(A)) === 1, `agents named ${A} in the source`);
});

await step(4, 'Fork the same agent again → a third copy, no "already exists" refusal', async () => {
  await openFork(agentA.id);
  await pickTarget();
  await loc('forkBtn').click();
  await wait(2500);
  const txt = await page.evaluate(() => document.body.innerText.slice(0, 2000));
  await expect('no "already exist" / error message appears', !/already exist|Some items|Some fields|error|failed/i.test(txt.replace(/error reports?/ig, '')), txt.slice(0, 300));
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  copiesA = (await idsByNameIn(TPID, A)).filter(i => i !== String(agentA.id));
  const exp = TARGET ? 2 : 3;
  await expect(`the Agents list of the target project shows ${exp} agents with this name`, (await uiCount(A, TPID)) === exp, `agents named ${A} in ${targetName}`);
  await expect('the two copies are different agents', copiesA.length === 2 && copiesA[0] !== copiesA[1], copiesA.join(', '));
  await openAt(TPID, `agents/all/${copiesA[1]}`, loc('menu'));
  await expect('the second copy opens as its own agent and keeps the instructions marker', await poll(async () => (await page.getByText(REF, { exact: false }).count()) > 0, Boolean, 15000), copiesA[1]);
});

await step(5, 'Fork the agent that has 50 skills (at the limit) → the copy keeps all 50', async () => {
  await openApp(`agents/all/${agentS.id}`, loc('counter'));
  const c0 = (await loc('counter').innerText()).trim();
  await expect('the source agent shows 50/50 skills', /50\s*\/\s*50/.test(c0), c0);
  await openFork(agentS.id);
  const txt = await loc('dlg').innerText();
  info('dialog text', txt.slice(0, 600));
  await pickTarget();
  await shot('5-dialog', loc('dlg'));
  await expect('the dialog has a Skills section saying "50 of 50 skills selected (the target project allows at most 50 per agent)"', /50 of 50 skills selected/.test(txt), txt.slice(0, 400), { defect: 'D3' });
  await loc('forkBtn').click();
  await wait(8000);
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  copiesS = (await idsByNameIn(TPID, S)).filter(i => i !== String(agentS.id));
  await expect('a copy of the 50-skill agent exists in the target project', copiesS.length === 1, copiesS.join(', '));
  const srcSk = await skillTotal(PID, S), tgtSk = TARGET ? await skillTotal(TPID, S) : srcSk;
  info('skill records named like the fixture skills: source / target project', `${srcSk} / ${tgtSk} (the fork creates NEW skill records for the copy; same project: ${srcSk} = 50 + 50 new)`);
  if (copiesS[0]) {
    await openAt(TPID, `agents/all/${copiesS[0]}`, loc('counter'));
    const c1 = await poll(async () => (await loc('counter').innerText()).trim(), s => /\d+\s*\/\s*50/.test(s), 15000);
    await expect('the copy shows 50/50 skills, none dropped', /50\s*\/\s*50/.test(c1), c1);
    await shot('5-copy');
  }
});

await step(6, 'Fork into a project that already holds the maximum — over the limit', async () => {
  // Needs the admin setting max_skills_per_agent lowered below 50 (TMS ELITEA-4141 uses 10); a QA must not change shared admin settings.
  info('NOT RUN', 'the over-limit message (#7233) needs max_skills_per_agent < 50 set by an admin; the env limit is 50 and a 50-skill agent is the maximum');
});

await step(7, 'Clean up the fixtures: copies and forked skills in the target, sources in the source project (API)', async () => {
  // only names that carry THIS run's id (fresh() suffix): A, S and S-sNN; each id is printed before its DELETE
  const own = n => n === A || n === S || n.startsWith(S + '-s');
  let gone = 0;
  for (const pid of [...new Set([String(TPID), String(PID)])]) {
    for (const name of [A, S]) for (const id of await idsByNameIn(pid, name)) {
      if (!own(name)) continue;
      const r = await api('DELETE', `/elitea_core/application/prompt_lib/${pid}/${id}`); info(`delete agent ${name} #${id} in ${pid}`, `HTTP ${r.status}`); gone++;
    }
    for (let round = 0; round < 12; round++) {   // 20 per page: delete the page, list again
      const page1 = (await skillsIn(pid, S)).filter(sk => own(sk.name));
      if (!page1.length) break;
      for (const sk of page1) {
        const r = await api('DELETE', `/elitea_core/skill/prompt_lib/${pid}/${sk.id}`); if (r.status >= 300) info(`delete skill ${sk.name} #${sk.id} in ${pid}`, `HTTP ${r.status}`); gone++;
      }
    }
  }
  const left = (await idsByNameIn(PID, A)).length + (await idsByNameIn(TPID, A)).length + await skillTotal(PID, S) + (TARGET ? await skillTotal(TPID, S) : 0);
  await expect('nothing of this run is left in the source and target projects', left === 0, `${gone} deleted, ${left} left`);
});
