// UJ-FORK-007 — Fork safeguards: cancel leaves nothing, repeated forks of my own agent, forking at the skill limit · journey doc journeys/fork/UJ-FORK-007-fork-safeguards.md · run: ./run.sh UJ-FORK-007
// SPEC UJ-FORK-007-fork-safeguards — cancel / X before Fork creates nothing; the same agent forked twice into one project gives two independent copies; a 50-skill agent forks at the skill limit
// Journey:  UJ-FORK-007 · feature forking · written 2026-12-28
// Repro:    RUN_PID=<your own editable project> RUN_SESSION=<logged-in session> ./run.sh UJ-FORK-007   (./envcheck.sh first)
// Needs:    a project you can edit (RUN_PID). The fork target is the Fork dialog's own project choice: the old app lists only
//           OTHER projects; the new app preselects the current one. A second project is not required.
// Fixtures: step 0 over the API, fresh() names: qa5-fk007-<run> (Ref FK007-<run>), qa5-fk007-full-<run> with 50 skills
//           qa5-fk007-full-<run>-s01…s50 attached (the skill limit is 50 per agent)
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
let agentA, agentS, copiesA = [], copiesS = [];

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
};

const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const idsByName = async name => ((await api('GET', `${listUrl}&query=${encodeURIComponent(name)}`)).json?.rows || [])
  .filter(r => r.name === name).map(r => String(r.id)).sort((a, b) => a - b);

// UI count: the Agents list filtered by the exact name.
async function uiCount(name) {
  // the search box lives in the side panel: closed → the "Search and filter" button opens it; open (kept across loads) → the box is there
  await openApp('agents/all', async () => (await loc('search').isVisible()) || (await loc('searchBtn').isVisible()));
  if (!(await loc('search').isVisible())) await loc('searchBtn').click();
  await loc('search').fill(name);
  await wait(2500);
  const names = await poll(async () => (await loc('cardNames').allInnerTexts()).map(s => s.trim()).filter(s => s === name).length, n => n >= 0, 6000, 1000);
  return names;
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
  await shot('1-dialog', loc('dlg'));
  await loc('cancel').click();
  await loc('dlg').waitFor({ state: 'hidden', timeout: 10000 });
  await expect('Cancel closes the dialog', (await loc('dlg').count()) === 0, 'fork-entity-dialog gone');
  await expect('the user stays on the source agent', page.url().includes(`/agents/all/${agentA.id}`), page.url().replace(BASE, ''));
  await expect('exactly one agent with this name is in the Agents list', (await uiCount(A)) === 1, `cards named ${A}`);
});

await step(2, 'Open Fork, close with X → nothing is created', async () => {
  await openFork(agentA.id);
  await loc('closeX').click();
  await loc('dlg').waitFor({ state: 'hidden', timeout: 10000 });
  await expect('X closes the dialog', (await loc('dlg').count()) === 0, 'fork-entity-dialog gone');
  await expect('the user stays on the source agent', page.url().includes(`/agents/all/${agentA.id}`), page.url().replace(BASE, ''));
  await expect('still exactly one agent with this name', (await uiCount(A)) === 1, `cards named ${A}`);
});

await step(3, 'Fork my agent into the project → a second copy, with a confirmation', async () => {
  await openFork(agentA.id);
  await loc('forkBtn').click();
  const seen = await poll(async () => (await page.getByText(/Fork Complete|A copy was created|Forked/i).count()) > 0, Boolean, 20000, 500);
  const txt = await page.evaluate(() => document.body.innerText.slice(0, 1500));
  await shot('3-confirm');
  await expect('a "Fork Complete" confirmation names the forked agent (as the old app: "1 agents: <name>", Got it)', /Fork Complete/.test(txt) && txt.includes(A), seen ? 'a notice appeared, no Fork Complete dialog' : 'no confirmation', { defect: 'D2' });
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  await wait(1500);
  copiesA = (await idsByName(A)).filter(i => i !== String(agentA.id));
  info('copy ids', copiesA);
  await expect('the Agents list now shows two agents with this name', (await uiCount(A)) === 2, `cards named ${A}`);
  await expect('the copy shows "Forked from" its source', (await page.getByTestId('entity-card-forked-from').count()) >= 1, 'entity-card-forked-from');
});

await step(4, 'Fork the same agent again → a third copy, no "already exists" refusal', async () => {
  await openFork(agentA.id);
  await loc('forkBtn').click();
  await wait(2500);
  const txt = await page.evaluate(() => document.body.innerText.slice(0, 2000));
  await expect('no "already exist" / error message appears', !/already exist|Some items|Some fields|error|failed/i.test(txt.replace(/error reports?/ig, '')), txt.slice(0, 300));
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  copiesA = (await idsByName(A)).filter(i => i !== String(agentA.id));
  await expect('the Agents list shows three agents with this name', (await uiCount(A)) === 3, `cards named ${A}`);
  await expect('the two copies are different agents', copiesA.length === 2 && copiesA[0] !== copiesA[1], copiesA.join(', '));
  await openApp(`agents/all/${copiesA[1]}`, loc('menu'));
  await expect('the second copy opens as its own agent and keeps the instructions marker', await poll(async () => (await page.getByText(REF, { exact: false }).count()) > 0, Boolean, 15000), copiesA[1]);
});

await step(5, 'Fork the agent that has 50 skills (at the limit) → the copy keeps all 50', async () => {
  await openApp(`agents/all/${agentS.id}`, loc('counter'));
  const c0 = (await loc('counter').innerText()).trim();
  await expect('the source agent shows 50/50 skills', /50\s*\/\s*50/.test(c0), c0);
  await openFork(agentS.id);
  const txt = await loc('dlg').innerText();
  info('dialog text', txt.slice(0, 600));
  await shot('5-dialog', loc('dlg'));
  await expect('the dialog has a Skills section saying "50 of 50 skills selected (the target project allows at most 50 per agent)"', /50 of 50 skills selected/.test(txt), txt.slice(0, 400), { defect: 'D3' });
  await loc('forkBtn').click();
  await wait(8000);
  if (await page.getByRole('button', { name: 'Got it', exact: true }).count()) await page.getByRole('button', { name: 'Got it', exact: true }).first().click().catch(() => {});
  copiesS = (await idsByName(S)).filter(i => i !== String(agentS.id));
  await expect('a copy of the 50-skill agent exists', copiesS.length === 1, copiesS.join(', '));
  if (copiesS[0]) {
    await openApp(`agents/all/${copiesS[0]}`, loc('counter'));
    const c1 = await poll(async () => (await loc('counter').innerText()).trim(), s => /\d+\s*\/\s*50/.test(s), 15000);
    await expect('the copy shows 50/50 skills, none dropped', /50\s*\/\s*50/.test(c1), c1);
    await shot('5-copy');
  }
});

await step(6, 'Fork into a project that already holds the maximum — over the limit', async () => {
  // Needs the admin setting max_skills_per_agent lowered below 50 (TMS ELITEA-4141 uses 10); a QA must not change shared admin settings.
  info('NOT RUN', 'the over-limit message (#7233) needs max_skills_per_agent < 50 set by an admin; the env limit is 50 and a 50-skill agent is the maximum');
});
