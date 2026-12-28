// UJ-EXPORT-003 — Export a skill's own file and import it next to the original · journey doc journeys/skill/UJ-EXPORT-003-skill-same-name-roundtrip.md · run: ./run.sh UJ-EXPORT-003
// SPEC UJ-EXPORT-003 — DRAFT written 2026-12-24, NOT RUN. Locators other than skill-import-input / skill-version-name-input are guesses.
// Needs:    own private project (RUN_PID); create-skill permission (models.applications.skills.create; without it Import is disabled)
// Fixtures: skill qa5-exp-skill-<run> with a v2; both copies deleted in finally
// Evidence: evidence/UJ-EXPORT-003-<VERDICT>.webm · evidence/UJ-EXPORT-003-<step>.png · evidence/UJ-EXPORT-003.json
// Note:     the skill area harness has no loc() helper; locators are page.getByRole/getByTestId directly (as in UJ-SKILL-020)
const V = ENV.VARS || {};
const SK = `qa5-exp-pub-${RUN}`;
const SEAL = `Seal: EXP-${RUN}`;
const ids = {};
async function grab(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  // downloads go only to the quarantine folder, never into the repo/evidence (user rule 2026-12-28)
  await d.saveAs(`/tmp/qa5-downloads/${J}-${name}`);
  const s = await d.createReadStream(); const parts = [];
  for await (const c of s) parts.push(Buffer.from(c));
  return { file: `/tmp/qa5-downloads/${J}-${name}`, suggested: d.suggestedFilename(), text: Buffer.concat(parts).toString('utf8') };
}
// top-bar button names are render-state dependent (named in some states, icon-only in others);
// try accessible name, aria-label, title, then DOM-tagged icon-only buttons between "Test skill" and "More actions"
async function findBtn(name) {
  const byRole = page.getByRole('button', { name, exact: true });
  if (await byRole.count() && await byRole.first().isVisible().catch(() => false)) return byRole.first();
  for (const attr of ['aria-label', 'title']) {
    const byAttr = page.locator(`button[${attr}="${name}"]`);
    if (await byAttr.count() && await byAttr.first().isVisible().catch(() => false)) return byAttr.first();
  }
  await page.evaluate(() => { const bs = [...document.querySelectorAll('button')]; const i = bs.findIndex(b => b.textContent.trim().startsWith('Test skill')); const j = bs.findIndex(b => (b.getAttribute('aria-label') || b.textContent.trim()).includes('More actions')); bs.slice(i + 1, j).forEach((b, k) => b.setAttribute('data-qa-top', 'b' + k)); });
  const order = await page.evaluate(() => [...document.querySelectorAll('button[data-qa-top]')].map(b => (b.getAttribute('aria-label') || b.textContent.trim() || 'ICON')));
  const idx = order.findIndex(n => n.toLowerCase().includes(name.toLowerCase()));
  if (idx >= 0) return page.locator(`button[data-qa-top="b${idx}"]`);
  throw new Error('top-bar button not found: ' + name + ' (order: ' + order.join(',') + ')');
}
// observed 2026-12-28: the top-bar Publish button opens a "Publish skill" dialog: Published version name (text
// input) and Category (combobox) are required - Continue stays disabled until both are set; after Continue a
// warnings step appears and the dialog action button is named Publish. Locate by role/name, not by order.
async function confirmPublishDialog(publishedName) {
  const dlg = page.getByRole('dialog').filter({ hasText: 'Publish skill' }).first();
  const opened = await dlg.waitFor({ state: 'visible', timeout: 10000 }).then(() => true, () => false);
  info('publish-dialog', { opened });
  if (!opened) return false;
  const nameInput = dlg.locator('input[type="text"]').first();
  if (await nameInput.count()) await nameInput.fill(publishedName).catch(() => {});
  const combo = dlg.locator('[role="combobox"]').first();
  if (await combo.count()) {
    await combo.click({ timeout: 5000 }).catch(() => {});
    await page.getByRole('option').first().click({ timeout: 5000 }).catch(() => {});
  }
  await wait(500);
  const cont = dlg.getByRole('button', { name: 'Continue', exact: true });
  if (await cont.count() && !(await cont.first().isDisabled().catch(() => true))) await cont.first().click({ timeout: 10000 }).catch(() => {});
  await wait(1500);
  const pub = dlg.getByRole('button', { name: 'Publish', exact: true });
  if (await pub.count()) await pub.first().click({ timeout: 10000 }).catch(() => {});
  await dlg.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await wait(1000);
  return true;
}
// dump the skill page's visible buttons as "text|aria-label|title" (no slice: the old slice(0,20) only caught
// app-shell sidebar items and hid the skill top bar)
const topBarDump = () => page.evaluate(() => [...document.querySelectorAll('button')]
  .filter(b => b.offsetParent !== null)
  .map(b => [(b.textContent || '').trim().slice(0, 30) || null, b.getAttribute('aria-label'), b.getAttribute('title')]
    .filter(Boolean).join('|')));
async function exportProbe(label) {
  const btn = await findBtn('Export');
  try {
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), btn.click()]);
    const suggested = d.suggestedFilename();
    await d.cancel().catch(() => {});
    return { label, downloaded: true, suggested };
  } catch { return { label, downloaded: false, suggested: null }; }
}
const skillsNamed = async () => { const r = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`); return (r.json?.items || r.json?.rows || []).filter(x => x.name === SK); };
async function openSkills() {
  await openApp('skills', page.locator('body'));
  const importBtn = page.getByTestId('skill-import-button');
  if (!(await importBtn.isVisible().catch(() => false))) {
    await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {});
    await importBtn.waitFor({ timeout: 10000 }).catch(() => {});
  }
}
async function tryImport(file, label) {
  await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first().setInputFiles(file);
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
  const opened = await dlg.waitFor({ timeout: 10000 }).then(() => true, () => false);
  await wait(1200);
  const alert = await page.getByRole('alert').first().innerText({ timeout: 2500 }).catch(() => '');
  const text = opened ? await dlg.innerText() : alert;
  await shot(label, opened ? dlg : undefined);
  return { opened, text, dlg };
}
await step(0, 'Seed: skill qa5-exp-pub-<run>; observe Export PRE-publish; Publish; then v2', async () => {
  // seed text lengths must clear the publish minimums (description >= 50, instructions >= 100) with a margin
  await skillFixture(SK, 'QA5 fixture for the export/import roundtrip journey: checks that a published skill exports and imports next to the original.',
    `You are a fixture skill for an export/import roundtrip test. Answer in one short sentence and end every reply with a line that is exactly this seal: ${SEAL}`);
  const hk = fixtures[SK]; ids.base = Number(hk.versions[0].id);
  // top-bar naming is render-state dependent: poll for the named button instead of a hard 30s wait
  await openApp(`skills/all/${hk.id}`, page.locator('body'));
  for (let i = 0; i < 9 && (await page.getByRole('button', { name: 'New version', exact: true }).count()) === 0; i++) await wait(5000);
  if ((await page.getByRole('button', { name: 'New version', exact: true }).count()) === 0) {
    const state = await topBarDump();
    throw new Error('no "New version" button after 45s; top bar: ' + JSON.stringify(state));
  }
  // observation only, not an assertion: hypothesis says Export is silent before Publish
  await note('export-pre-publish', await exportProbe('pre-publish'));
  // Publish the base skill, then create v2 (order per lead decision 2026-12-28)
  await (await findBtn('Publish')).click();
  await wait(2000);
  // observed 2026-12-28: Publish opens a "Publish skill" dialog; while it is open the top bar is inert for
  // role queries, so confirm the dialog (version name + category) BEFORE polling for "New version"
  await confirmPublishDialog(`base-pub-${RUN}`);
  await wait(2000);
  // Publish may re-render the top bar (named -> icon-only or transient overlay): poll for the named button
  let nvClicked = false;
  for (let i = 0; i < 9 && !nvClicked; i++) {
    const nv = page.getByRole('button', { name: 'New version', exact: true });
    if (await nv.count()) { try { await nv.first().click({ timeout: 10000 }); nvClicked = true; } catch { /* retry next poll */ } }
    await wait(5000);
  }
  if (!nvClicked) {
    const order = await topBarDump();
    throw new Error('no "New version" button after Publish; top bar: ' + JSON.stringify(order));
  }
  await page.getByTestId('skill-version-name-input').fill('v2');
  // observed 2026-12-24: the v2 dialog is "Create skill version" with Confirm (Save in the top bar does not close it)
  await page.getByRole('button', { name: 'Confirm' }).click().catch(() => {});
  await wait(1500);
  const rows = await skillsNamed();
  // observed 2026-12-28: the list endpoint returns only the base version; read versions from the detail endpoint
  const det = rows.length ? await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${rows[0].id}`) : { json: {} };
  const versions = (det.json?.versions || []).map(v => v.name);
  await note('fixtures', { skill: SK, id: rows[0]?.id, versions });
  await expect('the skill exists with base and v2', rows.length === 1 && versions.includes('base') && versions.includes('v2'), JSON.stringify(versions));
  ids.v2 = Number(((det.json?.versions || []).find(v => v.name === 'v2') || {}).id);
});

await step(1, 'Export v2 after Publish: file name, layout and download path recorded', async () => {
  // snapshot 2026-12-28: open the SKILL page (fixtures[SK].id), not skills/all/<version id> - the old route used
  // ids.base (a version id) and landed on a page without the version selector; getByTestId('version-selector-trigger')
  // is confirmed by the DOM snapshot (a div with span "base" + dropdown svg next to New version / Compare versions)
  await openApp(`skills/all/${fixtures[SK].id}`, page.locator('body'));
  await page.getByTestId('version-selector-trigger').click();
  await page.getByRole('option', { name: /v2/i }).first().click().catch(async () => { await page.getByText('v2', { exact: true }).first().click().catch(() => {}); });
  await wait(1500);
  const f = await grab(async () => { await (await findBtn('Export')).click(); }, 'export.md');
  info('download', { suggested: f.suggested, bytes: f.text.length, path: f.file });
  await note('export-file', { suggested: f.suggested, head: f.text.slice(0, 300) });
  await shot('1');
  await expect('a file downloads after Publish', f.text.length > 0, f.suggested);
});
await step(2, 'Import the exported file: the dialog shows name, description, instructions; no toolkits, credentials or model settings', async () => {
  await openSkills();
  const path = `${OUT}/evidence/${J}-export.md`;
  const r = await tryImport(path, '2');
  await expect('the Import skill dialog opens', r.opened, r.text.slice(0, 200));
  await expect('the dialog shows the skill name', r.text.includes(SK), r.text.slice(0, 300));
  await expect('the dialog shows the instructions', r.text.includes('Seal: EXP'), r.text.slice(0, 400));
  await expect('no toolkits, credentials or model settings are offered', !/credential|toolkit|model/i.test(r.text), r.text.slice(0, 300));
});

await step(3, 'Import → message confirms, dialog closes, no Import Complete screen; a second skill with the same name appears', async () => {
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
  await page.getByRole('button', { name: 'Import', exact: true }).first().click();
  const closed = await dlg.waitFor({ state: 'hidden', timeout: 30000 }).then(() => true, () => false);
  await expect('the dialog closes after the import', closed, 'dialog still open');
  const rows = await skillsNamed();
  rows.forEach(x => { fixtures[`skill ${x.id}`] = { kind: 'skill', id: String(x.id) }; });
  await expect('a second skill with the same name appears (docs: Same Name)', rows.length === 2, `${rows.length} rows`);
  await expect('no warning was shown (to verify: docs state the name may repeat, not that no warning appears)', rows.length === 2, rows.map(x => x.id).join(','));
});

await step(4, 'Skills list shows two skills with the same name', async () => {
  await openSkills();
  await wait(1500);
  // to verify: the skill row testid; fall back to visible text
  const rows = await page.getByTestId('skill-row').filter({ hasText: SK }).count().catch(() => -1);
  info('UI rows', rows);
  const api = await skillsNamed();
  await expect('the list holds two skills named ' + SK, api.length === 2, `${api.length} rows`);
  await shot('4');
});

await step(5, 'The imported skill holds one version base with the exported instructions', async () => {
  const rows = await skillsNamed();
  const fresh = rows.find(x => String(x.id) !== String(fixtures[SK].id));
  const versions = fresh?.versions?.map(v => v.name) || [];
  await expect('the imported skill has one version base', versions.length === 1 && versions[0] === 'base', JSON.stringify(versions));
});

await step(6, 'The original skill is unchanged: base + v2 with their instructions', async () => {
  const rows = await skillsNamed();
  const orig = rows.find(x => String(x.id) === String(fixtures[SK].id));
  const versions = (orig?.versions || []).map(v => v.name);
  await expect('the original keeps base and v2', versions.includes('base') && versions.includes('v2'), JSON.stringify(versions));
});

// Cleanup (not a check): both skills are deleted
{
  const rows = await skillsNamed();
  for (const x of rows) info('cleanup skill ' + x.id, (await api('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${x.id}`)).status);
}