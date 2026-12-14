// CONTROL ctrl-d1 — D1 of UJ-SKILL-014 (elitea-ng/elitea-platform#3697): is there a SKILL.md header (`---` name/description `---`) in the skill editor,
//                   and does it sync with the Name/Description fields? Independent of the journey spec: the skill is
//                   seeded over the API (not created in the UI), opened as an EXISTING skill, and every place that could
//                   hold a header is looked at (Instructions in Edit, Preview, the Agent Skills spec accordion, the page text).
// Repro:    ./run.sh ctrl-d1      (RUN_BASE / RUN_PID / RUN_SESSION as for journeys)
// Old app:  EliteaUI useSkillFrontmatterEditor.hooks.js (EL-7125 #1300, R-2.0.8; EL-7183 #1373) — header in Edit mode,
//           synced both ways; observed on dev.elitea.ai 2.0.8 (old/j14-3, j14-4, j14-11).
// Checks assert the OLD behaviour and are tagged D1; info() rows record what the new app offers instead.

let sk, NAME, DESC;
const instr = () => page.getByTestId('skill-instructions-input');
const nameIn = () => page.getByTestId('skill-name-input');
const descIn = () => page.getByTestId('skill-description-input');
const val = l => l.inputValue().catch(() => '');

await step(0, 'Seed an existing skill over the API (plain body, no header)', async () => {
  const r = stamp(); NAME = `qa5-d1-${r}`; DESC = `D1 control ${r}`;
  sk = await fixture('skill', { list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`, create: `/elitea_core/skills/prompt_lib/${PID}`,
    body: { name: NAME, description: DESC, versions: [{ name: 'base', instructions: '# D1 body\n- line one', tags: [] }] } });
  await note('seeded skill', { id: sk.id, name: NAME });
  await openApp(`skills/all/${sk.id}`, nameIn());
  await wait(1500);
  await shot('0-open');
  await expect('the skill opens with its Name and Description', (await val(nameIn())) === NAME && (await val(descIn())) === DESC, `${await val(nameIn())} | ${await val(descIn())}`);
});

await step(1, 'Where is the header? Edit, Preview, accordion, page text', async () => {
  const startsInPreview = await page.getByTestId('skill-instructions-preview').isVisible().catch(() => false);
  info('saved skill opens in', startsInPreview ? 'Preview' : 'Edit');
  if (!(await instr().isVisible().catch(() => false))) await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await instr().waitFor({ timeout: 10000 });
  const text = await val(instr());
  await shot('1-edit');
  await expect('Instructions (Edit) of an existing skill show a header with its name and description',
    new RegExp(`^---\\s*\\nname: ${NAME}\\s*\\ndescription: ${DESC}`).test(text), JSON.stringify(text.slice(0, 80)), { defect: 'D1' });
  const sec = page.getByTestId('skill-settings-section');
  if (await sec.isVisible().catch(() => false)) {
    await sec.getByRole('button').first().click().catch(() => {});
    await wait(800);
    await shot('1-accordion');
    const t = (await sec.innerText()).replace(/\s+/g, ' ');
    info('Agent Skills spec accordion offers', t.slice(0, 300));
    await expect('the accordion has a name/description header editor', /name:|description:|SKILL\.md/i.test(t), t.slice(0, 160), { defect: 'D1' });
  } else info('Agent Skills spec accordion', 'not visible');
  const hits = await pageText(/^---$|^name:\s/m);
  info('page elements that look like a YAML header', String(hits));
  await expect('a "SKILL.md" label or toggle is offered on the skill page', (await page.getByText(/SKILL\.md/).count()) > 0, 'SKILL.md labels: ' + await page.getByText(/SKILL\.md/).count(), { defect: 'D1' });
});

await step(2, 'Field → header: edit Name and Description', async () => {
  const before = await val(instr());
  await nameIn().click(); await page.keyboard.press('End'); await page.keyboard.type('-x');
  await descIn().click(); await page.keyboard.press('Control+End'); await page.keyboard.type(' edited');
  await wait(800);
  const after = await val(instr());
  await shot('2-fields');
  await expect('the Instructions text changes to carry the new name/description', after !== before && new RegExp(`name: ${NAME}-x`).test(after),
    `Instructions unchanged: ${after === before}`, { defect: 'D1' });
});

await step(3, 'Header → field: type a header into Instructions', async () => {
  const nameBefore = await val(nameIn()), descBefore = await val(descIn());
  await instr().fill(`---\nname: ${NAME}-hdr\ndescription: From the header\n---\n\n# D1 body\n- line one`);
  await wait(800);
  await shot('3-header');
  await expect('the Name field takes the name from the header', (await val(nameIn())) === `${NAME}-hdr`, `Name: "${await val(nameIn())}" (before "${nameBefore}")`, { defect: 'D1' });
  await expect('the Description field takes the description from the header', (await val(descIn())) === 'From the header', `Description: "${await val(descIn())}" (before "${descBefore}")`, { defect: 'D1' });
});

await step(4, 'Leave without saving (Discard)', async () => {
  const discard = page.getByRole('button', { name: 'Discard', exact: true });
  if (await discard.isEnabled().catch(() => false)) await discard.click();
  await wait(800);
  await openApp(`skills/all/${sk.id}`, nameIn());
  await expect('the seeded skill is unchanged after Discard', (await val(nameIn())) === NAME, await val(nameIn()));
});
