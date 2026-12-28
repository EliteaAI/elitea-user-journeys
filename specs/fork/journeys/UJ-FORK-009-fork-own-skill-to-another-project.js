// UJ-FORK-009 — Fork my own skill (a non-base version) into another project · journey doc journeys/fork/UJ-FORK-009-fork-own-skill-to-another-project.md · run: ./run.sh UJ-FORK-009
// SPEC j9-fork-own-skill — Dev lets you fork your own skill version into ANOTHER project: Fork parameters (project list without the current
//                          project, MAIN ENTITY), Fork Complete / Got it (switches to the target), a copy named base with the forked version's
//                          text, tags, licence and extra frontmatter, a "Forked from" link back, the icon kept, and independent copies.
//                          The new app has no Fork on a skill (D1). This spec asserts the dev behaviour on the closest NG path (publish, Add to an
//                          agent in the same project) and fails clearly on every step that needs the missing Fork item.
// Journey:  UJ-FORK-009 · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    ./run.sh UJ-FORK-009      (./harness/envcheck.sh first: the browser session must be logged in)
//           other env/project:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh UJ-FORK-009
// Needs:    a project where you may create, publish and unpublish skills and create agents; permission to fork
//           (`models.applications.fork.post`); English UI. A SECOND writable project is NOT needed: NG has no project picker for a skill
//           (that is what step 2 reports).
// Fixtures: step 0: agents QA5-Fork9-A-<run> and QA5-Fork9-B-<run> (API); skill qa5-fk9-<run> imported from an in-memory ZIP (UI import) with
//           licence MIT, compatibility, a custom frontmatter key, tags qa5 / fk9-a / fk9-b; an icon picked in the UI; version v2 (seal
//           FORK9-V2-<run>, licence Apache-2.0, extra tag fk9-v2). Step 3 publishes v2 as qa5-fk9-pub-<run>.
//           Cleanup (finally): unpublish, delete both agents, the copy and the original skill.
// Known:    D1 — a skill has no Fork item (no project picker, no Fork parameters, no Fork Complete); the copy path is Add to an agent · steps 1, 2
//           D2 — a skill copy shows no "Forked from" link and its card has no fork mark; dev has both (Information → Forked from, card icon) · step 6
//           D3 — a Marketplace skill listing has no Export; dev's Discover preview has ⋮ → Export (ELITEA-4918 step 3) · step 8
//           (D1–D3 are not filed; they are the parity gap this journey documents.)
// Evidence: evidence/UJ-FORK-009-<VERDICT>.webm · evidence/UJ-FORK-009-<step>.png · evidence/UJ-FORK-009.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = journey doc steps; every expect() reads the UI, never an api() response;
// a known defect is asserted as the CORRECT behaviour and tagged { defect: 'Dn' }; no ids or names from earlier runs.

page.on('dialog', d => d.accept().catch(() => {}));   // a "leave page?" dialog after an edit must not crash the run
const SEAL_BASE = `FORK9-BASE-${RUN}`, SEAL_V2 = `FORK9-V2-${RUN}`, SEAL_EDIT = `FORK9-EDIT-${RUN}`;
const PUB = `qa5-fk9-pub-${RUN}`, LIC_BASE = 'MIT', LIC_V2 = 'Apache-2.0', EXTRA = `fk9-extra`, EXTRA_VAL = `kept-${RUN}`;
const TAGS_BASE = ['qa5', 'fk9-a', 'fk9-b'], TAG_V2 = 'fk9-v2';
let SKILL, agentA, agentB, zip, skill, v2Id, pubVersionId, copyId, iconSrc = null;

function crc32(buf) {
  let c, crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) { c = (crc ^ buf[i]) & 0xFF; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; crc = (crc >>> 8) ^ c; }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function makeZip(entries) {   // a stored (uncompressed) ZIP built here: run-code has no fs, setInputFiles takes a buffer
  const locals = [], centrals = []; let offset = 0;
  for (const [name, text] of entries) {
    const n = Buffer.from(name, 'utf8'), d = Buffer.from(text, 'utf8'), crc = crc32(d);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6);
    c.writeUInt32LE(crc, 16); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(d.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(offset, 42);
    locals.push(h, n, d); centrals.push(c, n); offset += 30 + n.length + d.length;
  }
  const cd = Buffer.concat(centrals), e = Buffer.alloc(22);
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(entries.length, 8); e.writeUInt16LE(entries.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, e]);
}
const skillPackage = name => [[`${name}/SKILL.md`,
  `---\nname: ${name}\ndescription: QA5 fork-009 source skill. Use when the user asks for the QA5 fork check; reply with the seal.\nlicense: ${LIC_BASE}\ncompatibility: qa5-only\nmetadata:\n  elitea-tags: '${JSON.stringify(TAGS_BASE)}'\n  ${EXTRA}: ${EXTRA_VAL}\n---\n\nReply with the seal ${SEAL_BASE}.\n`]];

const instr = () => page.getByRole('textbox', { name: 'Instructions' });
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).first();
const licenseInput = () => page.getByTestId('skill-license-input');
const iconBtn9 = () => page.getByTestId('skill-icon-button');
async function openSettings() {   // accordion "Agent Skills spec & run settings"
  if (!(await licenseInput().isVisible().catch(() => false))) { await page.getByRole('button', { name: /Agent Skills spec & run settings/ }).first().click().catch(() => {}); await wait(600); }
  await licenseInput().waitFor({ timeout: 15000 });
}
async function saveSkill() { await saveBtn().click(); await poll(() => saveBtn().isDisabled(), Boolean, 20000); }
const skillByName = async n => ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?page_size=100&query=${encodeURIComponent(n)}`)).json.items || []).find(r => r.name === n);
const skillsNamed = async n => ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?page_size=100&query=${encodeURIComponent(n)}`)).json.items || []).filter(r => r.name === n);
const shown = async txt => (await pageText(new RegExp(txt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))) > 0;   // text visible anywhere on the page
const iconUrl = async () => iconBtn9().locator('img').first().getAttribute('src').catch(() => null);

try {
  await step(0, 'Seed the agents (API); import the skill ZIP; pick an icon; create v2 with its own licence and tag', async () => {
    agentA = await agentFixture(fresh('QA5-Fork9-A'), 'You are a QA5 helper.');
    agentB = await agentFixture(fresh('QA5-Fork9-B'), 'You are a QA5 helper.');
    SKILL = fresh('qa5-fk9'); zip = makeZip(skillPackage(SKILL));
    await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
    const importBtn = page.getByRole('button', { name: 'Import', exact: true });
    if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {}); await importBtn.waitFor({ timeout: 10000 }); }
    await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${SKILL}.zip`, mimeType: 'application/zip', buffer: zip });
    const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' }); await dlg.waitFor({ timeout: 15000 });
    await dlg.getByRole('button', { name: 'Import', exact: true }).click();
    await poll(() => dlg.isVisible().catch(() => false), v => !v, 30000);
    const row = await poll(() => skillByName(SKILL), Boolean, 30000);
    skill = { id: row && String(row.id) };
    fixtures[SKILL] = { kind: 'skill', id: skill.id, created: 'UI import', versions: [] };
    await openApp(`skills/all/${skill.id}`, instr()); await openSettings();
    // the import fills licence and tags from the SKILL.md header; if it did not, set them by hand so the fork has something to keep
    if (!(await licenseInput().inputValue())) { await licenseInput().fill(LIC_BASE); }
    const tagsIn = page.getByTestId('skill-tags-input');
    for (const t of TAGS_BASE) if (!(await shown(t))) { await tagsIn.click(); await tagsIn.fill(t); await page.keyboard.press('Enter'); }
    await iconBtn9().click(); const dlgI = page.getByRole('dialog').last(); await dlgI.waitFor({ timeout: 10000 });
    await dlgI.locator('img').first().click(); await wait(1500);
    if (await dlgI.isVisible().catch(() => false)) await page.keyboard.press('Escape');
    if (!(await saveBtn().isDisabled())) await saveSkill();
    iconSrc = await iconUrl();
    await page.getByRole('button', { name: 'New version', exact: true }).click();
    await page.getByTestId('skill-version-name-input').fill('v2');
    await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
    await poll(() => page.url(), u => new RegExp(`/skills/all/${skill.id}/\\d+`).test(u), 20000);
    v2Id = (page.url().match(/\/(\d+)$/) || [])[1]; fixtures[SKILL].versions.push({ name: 'v2', id: v2Id });
    await instr().waitFor({ timeout: 15000 });
    await instr().fill((await instr().inputValue()).replace(SEAL_BASE, SEAL_V2));
    await openSettings(); await licenseInput().fill(LIC_V2);
    await tagsIn.click(); await tagsIn.fill(TAG_V2); await page.keyboard.press('Enter');
    await saveSkill();
    await openApp(`skills/all/${skill.id}/${v2Id}`, instr()); await openSettings();
    const ok = (await licenseInput().inputValue()) === LIC_V2 && (await shown(TAG_V2)) && (await instr().inputValue()).includes(SEAL_V2);
    await expect('the source v2 holds the v2 text, licence ' + LIC_V2 + ' and tag ' + TAG_V2 + '; the skill has an icon', ok && !!iconSrc,
      `licence ${await licenseInput().inputValue()} · icon ${iconSrc} · extra key chip ${await shown(EXTRA)}`);
    await note('fixtures', fixtures);
  });

  await step(1, 'Open the menu of the source v2: there is a Fork item', async () => {
    const bar = (await page.getByRole('button').allInnerTexts()).map(t => t.trim()).filter(Boolean);
    const kebab = page.getByRole('button', { name: 'More actions' }).first(); let kmenu = [];
    if (await kebab.isVisible().catch(() => false)) { await kebab.click(); await wait(500); kmenu = (await page.getByRole('menuitem').allInnerTexts()).map(t => t.trim()); await shot('1-editor-menu'); await page.keyboard.press('Escape'); }
    await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
    await page.getByPlaceholder(/Search/).first().fill(SKILL).catch(() => {}); await page.keyboard.press('Enter'); await wait(2000);
    const card = page.getByText(SKILL, { exact: true }).first().locator('xpath=ancestor::*[self::li or self::div][.//button][1]');
    const menu = await card.locator('button').evaluateAll(e => e.map(x => x.getAttribute('aria-label')).filter(Boolean)).catch(() => []);
    await shot('1-card');
    info('editor buttons (toolbar)', bar.join(' | ')); info('editor ⋮ menu items', kmenu.join(' | ')); info('list card actions', menu.join(' | '));
    await expect('the skill has a Fork item (editor menu or list row menu)', [...bar, ...kmenu, ...menu].some(t => /Fork\b/i.test(t)), `toolbar: ${bar.slice(-14).join(' | ')} · ⋮ menu: ${kmenu.join(' | ')} · card actions: ${menu.join(' | ')}`, { defect: 'D1' });
  });

  await step(2, 'Fork v2 into another project: Fork parameters (no current project in the list), Fork Complete, Got it', async () => {
    const dlgSel = page.getByRole('dialog').filter({ hasText: /Fork parameters/ });
    const opened = await dlgSel.isVisible().catch(() => false);   // no Fork item was clicked: a Fork dialog can only be open if the app opened it itself
    await expect('a "Fork parameters" dialog offers a PROJECT picker that does not list the current project, and a MAIN ENTITY card with the v2 text under Show details', opened, opened ? 'dialog open' : 'no Fork item, so no dialog', { defect: 'D1' });
    await expect('"Fork Complete" lists the skill, and Got it opens the copy in the target project', opened, 'not reachable without the Fork item', { defect: 'D1' });
  });

  await step(3, 'Closest NG path: publish v2 to the Marketplace', async () => {
    await openApp(`skills/all/${skill.id}/${v2Id}`, instr());
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
    await m.getByLabel('Published version name').fill(PUB);
    await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
    await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 fork-009 round ${RUN}`);
    if (await m.getByRole('button', { name: 'Continue' }).count()) await m.getByRole('button', { name: 'Continue' }).click();
    const pub = m.getByRole('button', { name: 'Publish', exact: true }); await pub.waitFor({ timeout: 60000 }); await pub.click();
    await poll(() => m.isVisible(), v => !v, 60000);
    const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`)).json.versions.find(v => v.name === PUB);
    pubVersionId = row && String(row.id); fixtures[SKILL].versions.push({ name: PUB, id: pubVersionId });
    await page.getByTestId('version-selector-trigger').click(); await wait(800);
    const listed = await shown(PUB); await page.keyboard.press('Escape');
    await expect('the version dropdown lists the published version', listed, PUB);
  });

  await step(4, 'Add to an agent from the listing: this makes the copy in the project', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(SKILL)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    const link = page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: SKILL }).first();
    await link.waitFor({ timeout: 30000 }); await link.click();
    await poll(() => page.url(), u => /\/marketplace\/skills\/\d+/.test(u), 20000);
    await page.getByTestId('marketplace-skill-instructions').waitFor({ timeout: 20000 });
    await page.getByTestId('marketplace-add-skill').click();
    const d = page.getByTestId('attach-public-skill-modal'); await d.waitFor({ timeout: 15000 });
    await d.getByLabel('Agent', { exact: true }).click(); await page.getByRole('option', { name: new RegExp('QA5-Fork9-A-' + RUN) }).click();
    await d.getByLabel('Agent version').click(); await page.getByRole('option').first().click();
    await shot('4-dialog', d);
    await d.getByRole('button', { name: 'Attach', exact: true }).click();
    await poll(() => d.isVisible(), v => !v, 30000);
    await openApp(`agents/all/${agentA.id}`, page.getByTestId('agent-skills-section')); await wait(1500);
    const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
    const att = (await api('GET', `/elitea_core/application_skills/prompt_lib/${PID}/${agentA.versionId}`)).json.skills || [];
    copyId = att[0] && String(att[0].skill_id ?? att[0].id);
    if (copyId) fixtures[`copy-of-${SKILL}`] = { kind: 'skill', id: copyId };
    await expect('the agent shows the skill, and it is a new copy, not the original', cards.some(c => c.includes(SKILL)) && !!copyId && copyId !== skill.id, `cards ${cards.join(' | ')} · copy ${copyId} · original ${skill.id}`);
  });

  await step(5, 'Open the copy: one version base with the v2 text, the v2 tags, the v2 licence and extra key, the icon', async () => {
    await openApp(`skills/all/${copyId}`, instr()); await openSettings();
    const txt = await instr().inputValue(), lic = await licenseInput().inputValue();
    const vs = await page.getByTestId('version-selector-trigger').innerText();
    const tagsOk = (await shown(TAG_V2)) && (await shown('qa5'));
    const extra = await shown(EXTRA);
    const icon = await iconUrl();
    await expect('the copy has one version, named base, with the v2 text and not the base text', /^\s*base\b/.test(vs) && txt.includes(SEAL_V2) && !txt.includes(SEAL_BASE), `${vs.trim()} · ${txt.slice(-60)}`);
    await expect('the copy keeps the v2 tags (qa5 and ' + TAG_V2 + ')', tagsOk, `tags visible: qa5 ${await shown('qa5')}, ${TAG_V2} ${await shown(TAG_V2)}`);
    await expect('the copy keeps the v2 licence ' + LIC_V2, lic === LIC_V2, `licence "${lic}"`);
    await expect('the copy keeps the extra frontmatter key ' + EXTRA, extra, `preserved-keys chip visible: ${extra}`);
    await expect('the copy keeps the icon of the source', !!iconSrc && icon === iconSrc, `source ${iconSrc} · copy ${icon}`);
    await expect('the copy is editable: the instructions box is enabled', await instr().isEditable(), `editable ${await instr().isEditable()}`);
  });

  await step(6, 'Lineage: the copy says where it was forked from and the card has a fork mark', async () => {
    const link = await shown('Forked from');
    await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
    await page.getByPlaceholder(/Search/).first().fill(SKILL).catch(() => {}); await page.keyboard.press('Enter'); await wait(1800);
    const cards = await page.locator('[data-testid^="skill-card"], [data-testid="skill-list-item"], [data-testid^="skill-row"]').count();
    const mark = await page.locator('[data-testid*="fork" i], [aria-label*="fork" i], [title*="fork" i]').count();
    await shot('6-list');
    info('cards on the list', String(cards));
    await expect('the copy page names the original ("Forked from <name>") with a link to it', link, `"Forked from" on the copy page: ${link}`, { defect: 'D2' });
    await expect('the copy card on the Skills list carries a fork mark', mark > 0, `fork-marked elements on the list: ${mark}`, { defect: 'D2' });
  });

  await step(7, 'Add the same listing to a second agent: no second copy is made', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(SKILL)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    const link = page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: SKILL }).first();
    await link.waitFor({ timeout: 30000 }); await link.click();
    await page.getByTestId('marketplace-add-skill').click();
    const d = page.getByTestId('attach-public-skill-modal'); await d.waitFor({ timeout: 15000 });
    await d.getByLabel('Agent', { exact: true }).click(); await page.getByRole('option', { name: new RegExp('QA5-Fork9-B-' + RUN) }).click();
    await d.getByLabel('Agent version').click(); await page.getByRole('option').first().click();
    await d.getByRole('button', { name: 'Attach', exact: true }).click();
    await poll(() => d.isVisible(), v => !v, 30000);
    const att = (await api('GET', `/elitea_core/application_skills/prompt_lib/${PID}/${agentB.versionId}`)).json.skills || [];
    const second = att[0] && String(att[0].skill_id ?? att[0].id);
    const named = await skillsNamed(SKILL);
    await openApp(`agents/all/${agentB.id}`, page.getByTestId('agent-skills-section')); await wait(1200);
    const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
    await expect('the second agent carries the skill', cards.some(c => c.includes(SKILL)), cards.join(' | '));
    await expect('the project still holds one copy next to the original (dev "Add to Agent" reuses the copy the project already has)', named.length === 2 && second === copyId, `skills named ${SKILL}: ${named.length} · second agent skill ${second} · first copy ${copyId}`);
  });

  await step(8, 'Export from the listing', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(SKILL)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    const link = page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: SKILL }).first();
    await link.waitFor({ timeout: 30000 }); await link.click();
    await page.getByTestId('marketplace-skill-instructions').waitFor({ timeout: 20000 });
    const names = (await page.getByRole('button').allInnerTexts()).map(t => t.trim()).filter(Boolean);
    const more = page.getByRole('button', { name: /more|actions|options/i }).first();
    let menu = []; if (await more.isVisible().catch(() => false)) { await more.click(); await wait(500); menu = (await page.getByRole('menuitem').allInnerTexts()).map(t => t.trim()); await page.keyboard.press('Escape'); }
    info('listing buttons', names.join(' | ')); info('listing menu', menu.join(' | '));
    await expect('the published listing offers Export (ELITEA-4918 step 3: the file holds the skill)', [...names, ...menu].some(t => /^Export\b/i.test(t)), `buttons: ${names.join(' | ')} · menu: ${menu.join(' | ')}`, { defect: 'D3' });
  });

  await step(9, 'Edit the copy: the original v2 stays as it was', async () => {
    await openApp(`skills/all/${copyId}`, instr());
    await instr().fill((await instr().inputValue()).replace(SEAL_V2, SEAL_EDIT)); await saveSkill();
    await openApp(`skills/all/${copyId}`, instr()); const mine = await instr().inputValue();
    await openApp(`skills/all/${skill.id}/${v2Id}`, instr()); const orig = await instr().inputValue();
    await expect('the copy shows your edit after a reload', mine.includes(SEAL_EDIT), mine.slice(-80));
    await expect('the original v2 still has the v2 text', orig.includes(SEAL_V2) && !orig.includes(SEAL_EDIT), orig.slice(-80));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (skill && pubVersionId) {
    try {
      await openApp(`skills/all/${skill.id}/${pubVersionId}`, page.getByRole('button', { name: 'Unpublish', exact: true }));
      await page.getByRole('button', { name: 'Unpublish', exact: true }).first().click();
      await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
      await page.getByRole('button', { name: 'Publish', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
      await note('cleanup', { what: 'unpublish', ok: true });
    } catch (e) { info('cleanup failed unpublish', String(e.message).slice(0, 100)); }
  }
  for (const a of [agentA, agentB]) if (a) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${a.id}`, 'agent');
  if (copyId) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${copyId}`, 'copy');
  if (skill) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
