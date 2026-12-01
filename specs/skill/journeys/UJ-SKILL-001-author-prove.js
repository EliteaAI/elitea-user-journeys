// UJ-SKILL-001 — Author & prove a skill · journey doc journeys/skill/UJ-SKILL-001-author-prove.md · run: ./run.sh UJ-SKILL-001
// SPEC j1-author-prove — Author a skill under the name rules and prove it works before sharing it
// Journey:  JOURNEYS.md J1 · feature skills · written 2026-12-01 by aliaksandr-valadzko
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a default chat model in the project (Try uses it)
// Fixtures: none seeded; the skill qa5-release-notes-<run> is created in the UI in step 2
// Known:    D1 (name rule not enforced) asserted at step 1; Try chat at step 4 (D2 if it fails)
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const MARK = `Ref: REL-${RUN}`;
const NAME = fresh('qa5-release-notes');
let skillId;

await step(0, 'Seed fixtures (none: the skill is authored in the UI)', async () => {
  await note('fixtures', { created_in_ui: NAME, marker: MARK });
});

const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).first();

await step(1, 'Invalid name is rejected on the create form', async () => {
  await openApp('skills/create', page.getByTestId('skill-name-input'));
  await page.getByRole('textbox', { name: 'Name' }).fill('QA5 Bad_Name!');
  await page.getByRole('textbox', { name: 'Description' }).fill('Bad name probe');
  await page.getByRole('textbox', { name: 'Instructions' }).fill('probe');
  await wait(800);
  const err = await pageText(/lowercase|letters, digits|hyphen/i);
  const disabled = await saveBtn().isDisabled();
  await expect('a name-rule error is shown under Name', err > 0, `error texts found: ${err}`, { defect: 'D1' });
  await expect('Save stays disabled for an invalid name', disabled, `Save disabled=${disabled}`, { defect: 'D1' });
});

await step(2, 'Fix the name, fill the form and Save', async () => {
  await page.getByRole('textbox', { name: 'Name' }).fill(NAME);
  await page.getByRole('textbox', { name: 'Description' }).fill('Use when the user asks for release notes or a changelog.');
  const tags = page.getByRole('combobox', { name: 'Tags' });
  await tags.click(); await tags.pressSequentially('qa5'); await tags.press('Enter');
  await page.getByRole('textbox', { name: 'Instructions' }).fill(
    `## Release notes skill\nWrite release notes for what the user describes. Start with a heading "What changed", then 2-3 bullets.\nEnd with a line that is exactly: ${MARK}`);
  await saveBtn().click();
  await poll(() => page.url(), u => /\/skills\/[^/]+\/\d+/.test(u), 30000);
  skillId = (page.url().match(/\/skills\/[^/]+\/(\d+)/) || [])[1];
  fixtures[NAME] = { kind: 'skill', id: skillId, created: 'UI' };
  await page.getByTestId('skill-test-button').waitFor({ timeout: 20000 });
  const nameVal = await page.getByRole('textbox', { name: 'Name' }).inputValue().catch(() => '');
  await expect('the saved skill page opens with its name', !!skillId && nameVal === NAME, `${page.url()} name=${nameVal}`);
});

await step(3, 'Instructions preview renders Markdown', async () => {
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  const h = page.getByRole('heading', { name: 'Release notes skill' });
  await h.first().waitFor({ timeout: 10000 }).catch(() => {});
  await expect('the Markdown heading is rendered', await h.count() > 0, `headings: ${await h.count()}`);
});

let tryReply;
await step(4, 'Test skill opens a Try chat that answers with the skill', async () => {
  await page.getByTestId('skill-test-button').click();
  await poll(() => page.url(), u => /\/chat/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
  const title = await pageText(new RegExp(`Try: ${NAME}`));
  await expect('a "Try: <name>" chat opens', title > 0, page.url());
  info('chat', { id: chatId(), url: page.url() });
  await send('We fixed login timeouts and added dark mode.');
  tryReply = await waitReply(/Ref: REL-|error|requires|failed/i, 150000);
  await shot('4-reply', await lastMessage());
  await expect('Try reply ends with this run\'s marker', tryReply.text.includes(MARK), tryReply.text.slice(-300), { defect: 'D2' });
});

await step(5, 'The skill is found by name in the Skills list', async () => {
  await openApp('skills/all', page.getByRole('textbox').first());
  const search = page.getByRole('textbox', { name: /search/i }).first();
  await search.fill(NAME);
  const found = await waitText(new RegExp(NAME), 20000);
  await expect('search returns the new skill', found, NAME);
});
