// UJ-SKILL-020 — Import a skill file: what is accepted, what is refused, what a clash does · journey doc journeys/skill/UJ-SKILL-020-import-rules.md · run: ./run.sh UJ-SKILL-020
// SPEC UJ-SKILL-020 — DRAFT written 2026-12-22, NOT RUN. Locators other than skill-import-input / Import skill dialog are guesses.
// Needs:    own private project (RUN_PID)
// Fixtures: files are built in memory; imported skills are listed in `fixtures` for cleanup
// Evidence: evidence/UJ-SKILL-020-<VERDICT>.webm · evidence/UJ-SKILL-020-<step>.png · evidence/UJ-SKILL-020.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const SK = `qa5-imp-${RUN}`;
const skillMd = (name, desc) => `---\nname: ${name}\n${desc === null ? '' : `description: ${desc}\n`}---\n\nAnswer in one short sentence and end with: Seal: IMP-${RUN}\n`;

const importBtn = () => page.getByTestId('skill-import-button');

async function openSkills() {
  await openApp('skills', () => page.locator('body'));
  if (!(await importBtn().isVisible().catch(() => false))) {
    await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {});
    await importBtn().waitFor({ timeout: 10000 }).catch(() => {});
  }
}

// Sets the hidden input (no native chooser) and returns what the UI shows: the dialog text or the alert text.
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

const skillsNamed = async () => {
  const r = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=skill`);
  return (r.json?.rows || []).filter(x => x.name === SK);
};

await step(0, 'Open Skills; the Import button is visible', async () => {
  await openSkills();
  await expect('the Import button is visible', await importBtn().isVisible().catch(() => false), 'skill-import-button');
});

await step(1, 'Import a valid .md → the dialog shows the skill', async () => {
  const r = await tryImport({ name: `${SK}.md`, mimeType: 'text/markdown', buffer: Buffer.from(skillMd(SK, 'QA5 import rules check')) }, '1');
  await expect('the Import skill dialog opens', r.opened, r.text.slice(0, 200));
  await expect('the dialog shows the skill name', r.text.includes(SK), r.text.slice(0, 300));
  await expect('the dialog shows the instructions', /Seal: IMP/.test(r.text), r.text.slice(0, 400));
  await expect('no toolkits, credentials or model settings are offered', !/credential|toolkit|model/i.test(r.text), r.text.slice(0, 300));
});

await step(2, 'Import → success message, dialog closes, one version base', async () => {
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
  await btn('Import', dlg).click();
  const closed = await dlg.waitFor({ state: 'hidden', timeout: 30000 }).then(() => true, () => false);
  await expect('the dialog closes after the import', closed, 'dialog still open');
  const rows = await skillsNamed();
  rows.forEach(x => { fixtures[`skill ${x.id}`] = { kind: 'skill', id: String(x.id) }; });
  await expect('the skill exists once', rows.length === 1, `${rows.length} rows`);
  const versions = rows[0]?.versions?.map(v => v.name) || [];
  info('versions', versions);
  await expect('the only version is base', versions.length === 1 && versions[0] === 'base', JSON.stringify(versions));
});

await step(3, 'A .txt file is refused with the file-type message', async () => {
  await openSkills();
  const r = await tryImport({ name: `${SK}.txt`, mimeType: 'text/plain', buffer: Buffer.from('not a skill') }, '3');
  await expect('no import dialog opens for a .txt file', !r.opened, r.text.slice(0, 200));
  await expect('the message says only .md, .zip or .skill can be imported', /Only \.md, \.zip or \.skill/i.test(r.text), r.text.slice(0, 300));
});

await step(4, 'An .md without description is refused or flagged', async () => {
  await openSkills();
  const r = await tryImport({ name: `${SK}-nodesc.md`, mimeType: 'text/markdown', buffer: Buffer.from(skillMd(`${SK}-nodesc`, null)) }, '4');
  info('missing description: opened / text', { opened: r.opened, text: r.text.slice(0, 400) });
  await expect('the message names the missing description (or the dialog blocks Import)', /description/i.test(r.text) || (r.opened && !(await btn('Import', r.dlg).isEnabled().catch(() => true))), r.text.slice(0, 300));
  if (r.opened) await page.keyboard.press('Escape');
});

await step(5, 'An uppercase name of 65 characters is refused or flagged', async () => {
  await openSkills();
  const bad = 'Bad' + 'X'.repeat(62);
  const r = await tryImport({ name: `${SK}-badname.md`, mimeType: 'text/markdown', buffer: Buffer.from(skillMd(bad, 'QA5 name rule')) }, '5');
  info('bad name: opened / text', { opened: r.opened, length: bad.length, text: r.text.slice(0, 400) });
  const blocked = !r.opened || /name|64|lowercase/i.test(r.text) || !(await btn('Import', r.dlg).isEnabled().catch(() => true));
  await expect('the name rule is enforced (refusal, message or disabled Import)', blocked, r.text.slice(0, 300));
  if (r.opened) await page.keyboard.press('Escape');
});

await step(6, 'Import the step 1 file again → a second skill with the same name', async () => {
  await openSkills();
  const r = await tryImport({ name: `${SK}.md`, mimeType: 'text/markdown', buffer: Buffer.from(skillMd(SK, 'QA5 import rules check')) }, '6');
  await expect('the dialog opens again', r.opened, r.text.slice(0, 200));
  await btn('Import', r.dlg).click();
  await r.dlg.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  await wait(1500);
  const rows = await skillsNamed();
  rows.forEach(x => { fixtures[`skill ${x.id}`] = { kind: 'skill', id: String(x.id) }; });
  await expect('a second skill with the same name exists (docs: not replaced, no warning)', rows.length === 2, `${rows.length} rows`);
});

await step(7, 'Skills list shows both skills, each with one version', async () => {
  await openSkills();
  await wait(1500);
  const rows = await skillsNamed();
  const ok = rows.length === 2 && rows.every(x => (x.versions || []).length === 1);
  await expect('two skills of the same name, one version each', ok, JSON.stringify(rows.map(x => ({ id: x.id, versions: (x.versions || []).length }))));
  await shot('7');
});
