// UJ-SKILL-014 — Author a skill as a SKILL.md · journey doc journeys/skill/UJ-SKILL-014-author-skill-md.md · run: ./run.sh UJ-SKILL-014
// SPEC j14-author-skill-md — Author a skill as a SKILL.md: header block in the Instructions editor, header ⇄ Name/Description
//                            sync, broken header, paste a whole SKILL.md, Preview hides the header, Export writes one header
// Journey:  JOURNEYS.md J14 (UJ-SKILL-014) · feature skills · written 2026-12-14 by maryna-apanasik
// Repro:    ./run.sh 14           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
// Needs:    permission to create skills in the project (RUN_PID); nothing else. Works in the Chromium that playwright-cli drives
//           (downloads are read from the stream, no file dialog).
// Fixtures: none to seed. The journey creates one skill, qa5-fm-<run>, in the UI (step 2), renames it through the Name field
//           (step 3) and replaces its Instructions with a pasted SKILL.md (step 5). Not deleted: list it from
//           evidence/j14.json (notes "created skill") and delete it in the UI (Skills → trash).
// Known:    D1 (elitea-ng/elitea-platform#3697) — the Instructions editor has no header block (`---` / `name:` / `description:`), so the header and the
//                Name/Description fields are two independent places (features/skills/ui/SkillForm.tsx:261-290,
//                origin/main 5d280bc8). Steps 1, 2, 3 assert the OLD behaviour (the header exists and syncs) and tag D1.
//           D2 (elitea-ng/elitea-platform#3698) — pasting a whole SKILL.md leaves Name/Description untouched and saves the header inside Instructions.
//           D3 (elitea-ng/elitea-platform#3699) — Preview renders the pasted header as text (`name: … description: …`, the `---` as rules).
//           D4 (elitea-ng/elitea-platform#3700) — Export writes a fresh header and then Instructions unchanged: a pasted header gives two `---` blocks.
//           D2–D4 follow from D1 (they name it as the cause). Step 4 (broken header freezes the fields) passes in the new build only because nothing is synced; it is kept so
//           the journey stays one-to-one with the old app. If D1 is accepted as by design, D1–D3 become parity differences.
// Not asserted (wording / layout): the placement of the counter, the quoting style the old editor uses for special characters.
// Evidence: evidence/j14-<VERDICT>.webm · evidence/j14-<step>.png · evidence/j14.json · evidence/j14-<exported>.md
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

let RUN, NAME, DESC, skillUrl, skillId, exported = '';
const instr = () => page.getByTestId('skill-instructions-input');
const nameIn = () => page.getByTestId('skill-name-input');
const descIn = () => page.getByTestId('skill-description-input');
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true });
const val = l => l.inputValue().catch(() => '');
// Open the saved skill and make sure the Instructions text area (Edit mode) is showing.
const openSkillEdit = async () => {
  await openApp(`skills/all/${skillId}`, nameIn());
  await wait(1500);
  if (!(await instr().isVisible().catch(() => false))) await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await instr().waitFor({ timeout: 15000 });
};

await step(0, 'Pick a unique name and check it is free', async () => {
  RUN = stamp(); NAME = `qa5-fm-${RUN}`; DESC = `Header walk ${RUN}`;
  await note('names', { skill: NAME });
  await openApp('skills/all', page.getByText('Skills').first());
  await shot('0-skills-list');
  const rows = await page.getByText(NAME, { exact: true }).count();
  await expect(`no skill ${NAME} in the Skills list yet`, rows === 0, `matches: ${rows}`);
});

await step(1, 'New skill: look at Instructions', async () => {
  await openApp('skills/create', nameIn());
  await wait(1000);
  await shot('1-create');
  const text = await val(instr());
  info('instructions on a new skill', JSON.stringify(text.slice(0, 80)));
  await expect('the Instructions editor shows an empty header (`---`, `name:`, `description:`, `---`)',
    /^---\s*\nname:\s*\ndescription:/.test(text), JSON.stringify(text.slice(0, 80)) + ' (empty editor, no header)', { defect: 'D1' });
  await expect('no validation error is shown before typing', (await page.locator('.Mui-error').count()) === 0, 'errors: ' + await page.locator('.Mui-error').count());
});

await step(2, 'Fill the header, add a body, Save', async () => {
  // old behaviour: typing the header fills Name and Description
  await instr().fill(`---\nname: ${NAME}\ndescription: ${DESC}\n---\n\n# Walk body\n- one`);
  await wait(800);
  await shot('2-header-typed');
  await expect('the Name field shows the name typed into the header', (await val(nameIn())) === NAME, `Name field: "${await val(nameIn())}"`, { defect: 'D1' });
  await expect('the Description field shows the description typed into the header', (await val(descIn())) === DESC, `Description field: "${await val(descIn())}"`, { defect: 'D1' });
  // workaround so the later steps can run: fill the fields by hand
  if ((await val(nameIn())) !== NAME) await nameIn().fill(NAME);
  if ((await val(descIn())) !== DESC) await descIn().fill(DESC);
  await saveBtn().click();
  await page.waitForURL(/\/app\/skills\/all\/\d+/, { timeout: 30000 });
  skillUrl = page.url(); skillId = skillUrl.match(/\/all\/(\d+)/)[1];
  await wait(1500);
  await shot('2-saved');
  await note('created skill', { id: skillId, name: NAME, url: skillUrl });
  await openApp('skills/all', page.getByText('Skills').first());
  await expect('the new skill is in the Skills list with its name and description',
    (await page.getByText(NAME, { exact: true }).count()) > 0, `rows named ${NAME}: ${await page.getByText(NAME, { exact: true }).count()}`);
  await openSkillEdit();
  const stored = await val(instr());
  await expect('the saved Instructions hold only the body (no header block)', !/^---/.test(stored), JSON.stringify(stored.slice(0, 80)), { defect: 'D1' });
});

await step(3, 'Edit the Name and Description fields: the header follows', async () => {
  await nameIn().click(); await page.keyboard.press('End'); await page.keyboard.type('-b');
  await descIn().click(); await page.keyboard.press('Control+End'); await page.keyboard.type(': a "q" #1');
  await wait(800);
  await shot('3-fields-edited');
  const text = await val(instr());
  await expect('the `name:` line of the header shows the new name', new RegExp(`^name: ${NAME}-b$`, 'm').test(text), JSON.stringify(text.slice(0, 120)), { defect: 'D1' });
  await expect('the `description:` line of the header shows the new description', /description: .*a "?q"? #1/.test(text) && /^---/.test(text), JSON.stringify(text.slice(0, 160)), { defect: 'D1' });
  await expect('the body below the header is unchanged', /# Walk body/.test(text), 'body present: ' + /# Walk body/.test(text));
});

await step(4, 'Break the header: the fields keep their last values', async () => {
  const nameBefore = await val(nameIn());
  await instr().fill('---\nname: "oops\ndescription: broken\n---\n\n# Walk body\n- one');
  await wait(600);
  await expect('the Name field keeps its last value while the header is broken', (await val(nameIn())) === nameBefore, `Name: "${await val(nameIn())}" (before: "${nameBefore}")`);
  const editorBefore = await val(instr());
  await descIn().click(); await page.keyboard.press('Control+End'); await page.keyboard.type(' ZZ');
  await wait(600);
  await shot('4-broken-header');
  await expect('editing the Description field leaves the broken editor text untouched', (await val(instr())) === editorBefore, JSON.stringify((await val(instr())).slice(0, 80)));
});

await step(5, 'Paste a whole SKILL.md over Instructions', async () => {
  const PNAME = `qa5-fm-pasted-${RUN}`;
  const md = `---\nname: ${PNAME}\ndescription: Skill pasted from a full SKILL.md file\nlicense: MIT\nversion: 1.0.0\n---\n\n# Pasted body\n- one\n- two`;
  await instr().click(); await page.keyboard.press('Control+a');
  await instr().fill(md);
  await wait(800);
  await shot('5-pasted');
  await expect('the Name field is filled from the pasted header', (await val(nameIn())) === PNAME, `Name field: "${await val(nameIn())}"`, { defect: 'D2' });
  await expect('the Description field is filled from the pasted header', (await val(descIn())) === 'Skill pasted from a full SKILL.md file', `Description field: "${await val(descIn())}"`, { defect: 'D2' });
  await expect('no warning about the extra keys (license, version) is shown', (await page.getByText(/unrecognized|unsupported|ignored/i).count()) === 0, 'warnings: ' + await page.getByText(/unrecognized|unsupported|ignored/i).count());
  // workaround: make the names valid and save, so Preview and Export run on a saved skill
  await nameIn().fill(NAME); await descIn().fill(DESC);
  await saveBtn().click(); await wait(2500);
  await openSkillEdit();
  const stored = await val(instr());
  await expect('the saved Instructions hold only the pasted body', !/^---/.test(stored) && /# Pasted body/.test(stored), JSON.stringify(stored.slice(0, 80)), { defect: 'D2' });
});

await step(6, 'Preview hides the header; the draft survives the switch', async () => {
  await instr().click(); await page.keyboard.press('Control+End'); await page.keyboard.type('\n- unsaved-marker');
  await wait(500);
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  const prev = page.getByTestId('skill-instructions-preview');
  await prev.waitFor({ timeout: 10000 });
  const t = await prev.innerText();
  await shot('6-preview');
  await expect('Preview shows the body', /Pasted body/.test(t), JSON.stringify(t.slice(0, 80)));
  await expect('Preview shows no header text (`name:`, `description:`, `license:`)', !/(^|\n)\s*(name|description|license):/.test(t), JSON.stringify(t.slice(0, 160)), { defect: 'D3' });
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await instr().waitFor({ timeout: 10000 });
  await expect('the unsaved edit is still in the editor after Preview → Edit', /unsaved-marker/.test(await val(instr())), JSON.stringify((await val(instr())).slice(-40)));
  await expect('Save is still enabled (nothing was saved by switching)', await saveBtn().isEnabled(), 'Save enabled: ' + await saveBtn().isEnabled());
});

await step(7, 'Export the skill', async () => {
  await openSkillEdit();   // reload drops the unsaved marker
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Export', exact: true }).click()]);
  const file = `evidence/j14-${d.suggestedFilename()}`;
  await d.saveAs(`${OUT}/${file}`);
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  exported = Buffer.concat(chunks).toString('utf8');
  info('exported file', file);
  await note('exported .md', exported.slice(0, 400));
  const delims = exported.split('\n').filter(l => l.trim() === '---').length;
  await expect('the file starts with a header that names the skill', new RegExp(`^---\\nname: ${NAME}\\n`).test(exported), JSON.stringify(exported.slice(0, 80)));
  await expect('the file has exactly one header block (two `---` lines)', delims === 2, `lines that are \`---\`: ${delims}`, { defect: 'D4' });
  await expect('the body appears once', exported.split('# Pasted body').length - 1 === 1, `occurrences: ${exported.split('# Pasted body').length - 1}`);
});
