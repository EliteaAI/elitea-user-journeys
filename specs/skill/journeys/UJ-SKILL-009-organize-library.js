// UJ-SKILL-009 — Find and organize a growing skill library · journey doc journeys/skill/UJ-SKILL-009-organize-library.md · run: ./run.sh UJ-SKILL-009
// SPEC j4-organize-library — Find and organize a growing skill library: search, tags, folders, pin, table view, share link
// Journey:  JOURNEYS.md J4 (UJ-SKILL-009) · feature skills · written 2026-12-04 by maryna-apanasik
// Repro:    ./run.sh UJ-SKILL-009  (from specs/skill/; harness/envcheck.sh first: the browser session must be logged in)
//           other env or project:  RUN_BASE=https://… RUN_PID=<your project> RUN_SESSION=… ./run.sh UJ-SKILL-009
//           Nothing here is tied to one user, project or machine: URL, project id and browser session come from round.env
//           or RUN_BASE / RUN_PID / RUN_SESSION; every name is made at run time with fresh() and deleted at the end.
// Needs:    a team or personal project (not Public) where the user can create skills and folders; English UI. Nothing else.
// Fixtures: step 0 creates 4 skills over the API, qa5-lib-<n>-<run> (1 = oldest), with run-stamped tags
//           (1: red · 2: blue · 3: red + blue · 4: none), so a re-run never sees an earlier run's rows or tags. Every
//           list check counts only this run's cards. The folder is created in the UI (it is part of the journey).
//           Cleanup: the skills over the API, the folder in the UI (Folders → More → Delete…).
// Known:    D6 (step 7): the skill page has no Share / Copy link; the run reports KNOWN while it is missing.
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json
// Old app:  walked on dev.elitea.ai 2026-12-04 (search after Enter, pin moves the card to the top, SKILL ⋮ → Share + toast).
// Last run: 12041235 (2026-12-04, maryna-apanasik) → KNOWN, D6 reproduced; every other check passed.

const RED = fresh('qa5red'), BLUE = fresh('qa5blue');
const FOLDER = fresh('qa5-folder');
const NAMES = [1, 2, 3, 4].map(n => fresh(`qa5-lib-${n}`));
const TAGS = [[RED], [BLUE], [RED, BLUE], []];
const skills = [];
let folderMade = false;

const panel = () => page.getByRole('complementary', { name: 'Side panel' });
const search = () => panel().getByRole('textbox', { name: 'Search skills' });
const cardNames = () => page.getByTestId('entity-card-name').filter({ hasText: `-${RUN}` });
const shown = async () => (await cardNames().allInnerTexts()).map(t => t.trim().split('\n')[0]).filter(t => t.endsWith(`-${RUN}`));
const shownSorted = async () => (await shown()).sort();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const vis = l => l.isVisible().catch(() => false);
const waitShown = (want, timeout = 15000) => poll(shownSorted, v => same(v, [...want].sort()), timeout);
const folderBtn = () => panel().getByRole('region', { name: 'Folders' }).getByRole('button', { name: new RegExp(`^${FOLDER}( \\d+)?$`) });
const allBtn = () => panel().getByRole('region', { name: 'Folders' }).getByRole('button', { name: 'All', exact: true });
const pinnedBtn = () => panel().getByRole('region', { name: 'Folders' }).getByRole('button', { name: /^Pinned( \d+)?$/ });
const tagBtn = t => panel().getByRole('button', { name: t, exact: true });

async function openList(min = 4) {
  await openApp('skills', page.getByRole('heading', { name: 'Skills', level: 1 }));
  const show = page.getByRole('button', { name: 'Show side panel' });
  if (await vis(show)) await show.click();
  await search().waitFor({ timeout: 20000 });
  await poll(async () => (await shown()).length, n => n >= min, 20000);
}

try {
  await step(0, 'Seed 4 tagged skills (API)', async () => {
    for (let i = 0; i < 4; i++) {
      const row = await fixture('skill', {
        list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`,
        create: `/elitea_core/skills/prompt_lib/${PID}`,
        body: { name: NAMES[i], description: `QA5 library fixture ${NAMES[i]}`,
                versions: [{ name: 'base', instructions: `Answer briefly. Ref: LIB-${RUN}-${i + 1}`, tags: TAGS[i] }] },
      });
      skills.push({ id: String(row.id), name: NAMES[i] });
      await wait(1200);   // distinct created times: skill 1 is the oldest
    }
    await note('fixtures', fixtures);
    await openList();
    const v = await shownSorted();
    await expect('all 4 run skills are listed', same(v, [...NAMES].sort()), v.join(', '));
  });

  await step(1, 'Search by name narrows the list', async () => {
    await search().click();
    await search().fill(NAMES[1]);
    const live = await waitShown([NAMES[1]], 6000);
    if (!same(live, [NAMES[1]])) await search().press('Enter');
    const v = await waitShown([NAMES[1]]);
    info('search applies', same(live, [NAMES[1]]) ? 'as you type' : 'after Enter');
    await expect('only the searched skill is shown', same(v, [NAMES[1]]), v.join(', '));
    await search().fill('');
    const all = await waitShown(NAMES);
    await expect('clearing the search lists all 4 again', same(all, [...NAMES].sort()), all.join(', '));
  });

  await step(2, 'Tag filter: one tag, then two tags (AND)', async () => {
    await tagBtn(RED).click();
    const red = await waitShown([NAMES[0], NAMES[2]]);
    await shot('2-red', page.locator('body'));
    await expect(`tag ${RED} shows skills 1 and 3`, same(red, [NAMES[0], NAMES[2]].sort()), red.join(', '));
    await tagBtn(BLUE).click();
    const both = await waitShown([NAMES[2]]);
    await expect('red + blue shows only skill 3 (tags combine with AND)', same(both, [NAMES[2]]), both.join(', '));
    await tagBtn(BLUE).click(); await tagBtn(RED).click();
    const all = await waitShown(NAMES);
    await expect('clearing the tags lists all 4 again', same(all, [...NAMES].sort()), all.join(', '));
  });

  await step(3, 'Create a folder, move skill 1 into it, open the folder', async () => {
    await panel().getByRole('region', { name: 'Folders' }).getByRole('button', { name: 'New folder' }).click();
    const box = page.getByRole('textbox', { name: 'Folder name' });
    await box.waitFor({ timeout: 10000 });
    await box.fill(FOLDER);
    await page.getByRole('button', { name: 'Create', exact: true }).click();
    await expect('the new folder is listed in Folders', await poll(() => vis(folderBtn()), Boolean, 15000), FOLDER);
    folderMade = true;
    await page.getByRole('button', { name: `Move ${NAMES[0]} to a folder` }).click();
    await page.getByRole('menu', { name: `Move ${NAMES[0]} to a folder` }).getByRole('menuitem', { name: FOLDER, exact: true }).click();
    await wait(1500);
    await folderBtn().click();
    const v = await waitShown([NAMES[0]]);
    await expect('the folder shows only skill 1', same(v, [NAMES[0]]), v.join(', '));
    await expect('the open folder is kept in the page address', /[?&](entity_)?folder=/.test(page.url()), page.url().replace(BASE, ''));
  });

  await step(4, 'Remove skill 1 from the folder', async () => {
    await page.getByRole('button', { name: `Move ${NAMES[0]} to a folder` }).click();
    await page.getByRole('menuitem', { name: /^Remove from folder$/i }).click();
    const gone = await poll(async () => (await shown()).length, n => n === 0, 15000);
    await expect('the folder no longer shows skill 1', gone === 0, `cards in folder: ${gone}`);
    info('empty folder view', (await waitText(/No skills yet/i, 3000)) ? '"No skills yet"' : 'no empty-state text');
    await allBtn().click();
    const all = await waitShown(NAMES);
    await expect('All lists the 4 skills again', same(all, [...NAMES].sort()), all.join(', '));
    await expect('the emptied folder stays in Folders', await vis(folderBtn()), FOLDER);
  });

  await step(5, 'Pin the oldest skill (1)', async () => {
    await page.getByRole('button', { name: `Pin ${NAMES[0]}`, exact: true }).click();
    const un = page.getByRole('button', { name: `Unpin ${NAMES[0]}`, exact: true });
    await expect('the card shows it as pinned (Unpin)', await poll(() => vis(un), Boolean, 10000), `Unpin ${NAMES[0]}`);
    const order = await shown();
    info('position of skill 1 in All after pinning', `${order.indexOf(NAMES[0]) + 1} of ${order.length}`);
    await pinnedBtn().click();
    const pinned = await waitShown([NAMES[0]]);
    await expect('the Pinned group lists skill 1 (and no other run skill)', same(pinned, [NAMES[0]]), pinned.join(', '));
    await allBtn().click();
    await waitShown(NAMES);
  });

  await step(6, 'Switch to the table view', async () => {
    await panel().getByRole('button', { name: 'Table view' }).click();
    const head = page.getByRole('columnheader');
    await head.first().waitFor({ timeout: 15000 });
    const cols = (await head.allInnerTexts()).map(s => s.trim()).filter(Boolean);
    const allCols = await page.getByRole('columnheader').evaluateAll(hs => hs.map(h => h.getAttribute('aria-label') || h.innerText.trim()));
    info('table columns', allCols.join(' | '));
    await expect('the table has Name & Description, Authors and Created', ['Name & Description', 'Authors', 'Created'].every(c => cols.some(x => x.includes(c))), cols.join(' | '));
    const rows = await poll(async () => { let n = 0; for (const nm of NAMES) n += await page.getByRole('row').filter({ hasText: nm }).count(); return n; }, n => n === 4, 15000);
    await expect('the table has a row for each of the 4 run skills', rows === 4, `rows: ${rows}`);
    await panel().getByRole('button', { name: 'Card list view' }).click();
  });

  await step(7, 'Share a skill: copy its link from the skill page', async () => {
    await openApp(`skills/all/${skills[0].id}`, page.getByRole('heading', { name: NAMES[0], level: 1 }));
    const share = page.getByRole('button', { name: /^(Share( skill link)?|Copy link)$/i }).or(page.getByRole('menuitem', { name: /^(Share( skill link)?|Copy link)$/i }));
    let has = await vis(share.first());
    if (!has) {   // the action may sit in a ⋮ menu
      const more = page.getByRole('main').getByRole('button', { name: /^(More|More actions|Actions)$/i }).first();
      if (await vis(more)) { await more.click(); await wait(600); has = await vis(share.first()); if (!has) await page.keyboard.press('Escape'); }   // keep the menu open when the action is in it: it is clicked below
    }
    const header = (await page.getByRole('main').getByRole('button').allInnerTexts()).map(s => s.trim()).filter(Boolean).slice(0, 12);
    await expect('the skill page has a Share / Copy link action', has, `header buttons: ${header.join(', ')}`, { defect: 'D6' });
    if (has) {
      await share.first().click();
      await expect('a toast confirms the link was copied', await waitText(/link.*copied|copied.*link/i, 8000), 'no toast');
    }
  });
} finally {
  for (const s of skills) {
    try { const r = await api('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${s.id}`); await note('cleanup', { skill: s.name, status: r.status }); }
    catch (e) { info('cleanup failed ' + s.name, String(e.message).slice(0, 100)); }
  }
  if (folderMade) {
    try {
      await openList(0).catch(() => {});
      await panel().getByRole('button', { name: `More for folder ${FOLDER}` }).click({ timeout: 8000 });
      await page.getByRole('menuitem', { name: /^Delete/ }).click({ timeout: 5000 });
      await dismissConfirm(/^(Delete|Confirm|Yes)$/);
      info('cleanup folder', FOLDER);
    } catch (e) { info('cleanup failed folder ' + FOLDER, String(e.message).slice(0, 100)); }
  }
}
