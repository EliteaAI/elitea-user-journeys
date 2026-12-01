// UJ-SKILL-005 — Share & distribute · journey doc journeys/skill/UJ-SKILL-005-share.md · run: ./run.sh UJ-SKILL-005
// SPEC j5-share — Share a skill: export → import elsewhere; publish → Marketplace → add to another agent → unpublish
// Journey:  JOURNEYS.md J5 · feature skills · written 2026-12-01 by aliaksandr-valadzko
// Repro:    ./run.sh 5            (./envcheck.sh first)
// Needs:    publish + fork permissions in the project (owner of demo project 15 has both)
// Fixtures: step 0 (API): skill qa5-release-notes-<run> (description ≥50 chars and instructions ≥100 chars: the publish
//           checks block shorter ones), agent QA5-Skills-C-<run>. Export, import, publish, add, unpublish are UI steps.
// Known:    none
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5-<exported>.md · evidence/j5.json

const MARK = `Ref: REL-${RUN}`;
const PUB = `qa5-pub-${RUN}`;
let skill, C, CNAME, file, imported, listingUrl, exported = '', pubVersionId;

await step(0, 'Seed fixtures (API)', async () => {
  skill = await skillFixture(fresh('qa5-release-notes'),
    'Helps the team write release notes and changelogs from a short list of changes the user describes.',
    `## Release notes\nWrite release notes for what the user describes. Start with a heading "What changed", then 2-3 short bullets, one per change, in plain language for end users.\nEnd with a line that is exactly: ${MARK}`);
  CNAME = fresh('QA5-Skills-C'); C = await agentFixture(CNAME);
  await note('fixtures', fixtures);
});

await step(1, 'Export the skill as .md', async () => {
  await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Export', exact: true }));
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Export', exact: true }).click()]);
  file = `evidence/j5-${d.suggestedFilename()}`;
  await d.saveAs(`${OUT}/${file}`);
  // run-code has no fs: read the download's stream (its blob URL can't be fetched again)
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  const txt = Buffer.concat(chunks).toString('utf8');
  exported = txt;
  info('exported file', file);
  await note('exported .md', txt.slice(0, 400));
  await expect('the file has the name in frontmatter and the marker in the body',
    new RegExp(`name:\\s*${skill.name}`).test(txt) && txt.includes(MARK), txt.slice(0, 300));
});

await step(2, 'Import the renamed file from the Skills list', async () => {
  imported = skill.name.replace('qa5-release-notes', 'qa5-imported');
  const body = exported.replace(new RegExp(`name:\\s*${skill.name}`), `name: ${imported}`);
  await openApp('skills/all', page.getByRole('button', { name: 'Import', exact: true }));
  // The Import button clicks a hidden <input type=file accept=".md">; setting it directly opens the same dialog
  // without a native chooser (a chooser left open blocks every playwright-cli command).
  await page.locator('input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${imported}.md`, mimeType: 'text/markdown', buffer: Buffer.from(body, 'utf8') });
  const dlg = page.getByRole('dialog');
  await dlg.waitFor({ timeout: 15000 });
  await shot('2-dialog');
  await dlg.getByRole('button', { name: 'Import', exact: true }).click();
  // New app stays on the list after Import (old app opened the imported skill): the card appearing is the result.
  const card = page.getByText(imported, { exact: true }).first();
  const listed = await card.waitFor({ timeout: 30000 }).then(() => true).catch(() => false);
  await shot('2-listed');
  await expect('the imported skill appears in the Skills list', listed, imported);
  const row = ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`)).json.items || []).find(r => r.name === imported);
  fixtures[imported] = { kind: 'skill', id: row && String(row.id), created: 'UI import' };
  await openApp(`skills/all/${row.id}`, page.getByRole('textbox', { name: 'Instructions' }));
  const n = await page.getByRole('textbox', { name: 'Name' }).inputValue();
  const ins = await page.getByRole('textbox', { name: 'Instructions' }).inputValue();
  const tag = await pageText(/^qa5$/);
  await expect('the imported skill opens with the new name and the marker', n === imported && ins.includes(MARK), `${n} | ${ins.slice(-60)}`);
  await expect('the tag qa5 survived the round trip', tag > 0, `qa5 chips: ${tag}`);
});

await step(3, 'Publish the original skill', async () => {
  await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Publish', exact: true }));
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
  await m.getByLabel('Published version name').fill(PUB);
  await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
  await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 parity round ${RUN}`);
  await m.getByRole('button', { name: 'Continue' }).click();
  const pub = m.getByRole('button', { name: 'Publish', exact: true });
  await pub.waitFor({ timeout: 60000 });
  await shot('3-checks', m);
  const kept = await m.getByTestId('skill-publish-release-notes').locator('textarea').first().inputValue().catch(() => '');
  await expect('release notes are kept after Continue', kept.includes(RUN), kept);
  await pub.click();
  await poll(() => m.isVisible(), v => !v, 60000);
  // Publishing snapshots the version as a NEW version named PUB (status published); base stays a draft.
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  const listed = (await pageText(new RegExp(PUB))) > 0;
  await shot('3-versions');
  await page.keyboard.press('Escape');
  const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`)).json.versions.find(v => v.name === PUB);
  pubVersionId = row && String(row.id); fixtures[skill.name].versions.push({ name: PUB, id: pubVersionId });
  await expect('the version dropdown lists the published version', listed, PUB);
});

await step(4, 'Find the listing in the Marketplace', async () => {
  await openApp(`marketplace?kind=skills&query=${encodeURIComponent(skill.name)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
  const link = page.locator(`[data-testid^="marketplace-card-link-"]`).filter({ hasText: skill.name }).first();
  const found = await link.waitFor({ timeout: 30000 }).then(() => true).catch(() => false);
  await expect('the published skill is listed under Kind=Skills', found, skill.name);
  if (found) { await link.click(); await poll(() => page.url(), u => /\/marketplace\/[^/]+\/\d+/.test(u), 20000); listingUrl = page.url(); info('listing', listingUrl); }
});

await step(5, 'From the listing: add it to agent C', async () => {
  await page.getByTestId('marketplace-add-skill').click();
  const d = page.getByTestId('attach-public-skill-modal'); await d.waitFor({ timeout: 15000 });
  await d.getByLabel('Agent', { exact: true }).click(); await page.getByRole('option', { name: CNAME }).click();
  await d.getByLabel('Agent version').click(); await page.getByRole('option').first().click();
  await d.getByRole('button', { name: 'Attach', exact: true }).click();
  await poll(() => d.isVisible(), v => !v, 30000);
  await openApp(`agents/all/${C.id}`, page.getByTestId('agent-skills-section'));
  await wait(1500);
  const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
  await expect('agent C shows the skill on its Skills card', cards.some(c => c.includes(skill.name)), cards.join(' | '));
});

await step(6, 'Unpublish; the listing disappears from Marketplace search', async () => {
  await openApp(`skills/all/${skill.id}/${pubVersionId}`, page.getByRole('button', { name: 'Unpublish', exact: true }));
  await page.getByRole('button', { name: 'Unpublish', exact: true }).first().click();
  await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
  await page.getByRole('button', { name: 'Publish', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
  await openApp(`marketplace?kind=skills&query=${encodeURIComponent(skill.name)}`, () => waitText(/No listings match|Skills:/, 5000), 60000).catch(() => {});
  await wait(2000);
  const still = await page.locator(`[data-testid^="marketplace-card-link-"]`).filter({ hasText: skill.name }).count();
  await expect('the listing is gone after Unpublish', still === 0, `cards: ${still}`);
});
