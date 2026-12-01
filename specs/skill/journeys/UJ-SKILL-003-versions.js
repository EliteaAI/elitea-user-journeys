// UJ-SKILL-003 — Evolve safely with versions · journey doc journeys/skill/UJ-SKILL-003-versions.md · run: ./run.sh UJ-SKILL-003
// SPEC j3-versions — Evolve a skill with a v2 and keep agent A on v2 while agent B stays on base
// Journey:  JOURNEYS.md J3 · feature skills · written 2026-12-01 by aliaksandr-valadzko
// Repro:    ./run.sh 3            (./envcheck.sh first)
// Needs:    a default chat model in the project
// Fixtures: step 0 (API): skill qa5-haiku-reply-<run> (base: Title Case + Seal: HK-BASE-1); agents QA5-Ver-A/B-<run>
//           with the skill attached at base (precondition). v2, compare, version switch, set default are UI steps.
// Known:    D3 (no per-agent version switch on the attached card) asserted at steps 3–4
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const V2 = 'lowercase only. reply with one haiku (5-7-5) in all lowercase about the topic.\nend with a line that is exactly: Seal: HK-V2-2';
let hk, A, B, v2Id;

await step(0, 'Seed fixtures (API)', async () => {
  hk = await skillFixture(fresh('qa5-haiku-reply'), 'Use when the user asks for a haiku or a short poem.',
    'Reply with one haiku (5-7-5) in Title Case about the topic.\nEnd with a line that is exactly: Seal: HK-BASE-1');
  A = await agentFixture(fresh('QA5-Ver-A'));
  B = await agentFixture(fresh('QA5-Ver-B'));
  const baseId = Number(fixtures[hk.name].versions[0].id);
  for (const ag of [A, B]) {
    const r = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${hk.id}`,
      { entity_version_id: Number(ag.versionId), entity_type: 'agent', has_relation: true, skill_version_id: baseId });
    if (r.status >= 300) throw new Error(`attach precondition: HTTP ${r.status}`);
  }
  await note('fixtures', fixtures);
});

await step(1, 'Create v2 with different text and save it', async () => {
  await openApp(`skills/all/${hk.id}`, page.getByRole('button', { name: 'New version', exact: true }));
  await page.getByRole('button', { name: 'New version', exact: true }).click();
  await page.getByTestId('skill-version-name-input').fill('v2');
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  await poll(() => page.url(), u => new RegExp(`/skills/all/${hk.id}/\\d+`).test(u), 20000);
  v2Id = (page.url().match(/\/(\d+)$/) || [])[1];
  fixtures[hk.name].versions.push({ name: 'v2', id: v2Id });
  const ta = page.getByRole('textbox', { name: 'Instructions' });
  await ta.fill(V2);
  await page.getByRole('button', { name: 'Save', exact: true }).first().click();
  await poll(() => page.getByRole('button', { name: 'Save', exact: true }).first().isDisabled(), Boolean, 20000);
  await page.getByTestId('version-selector-trigger').click();
  await wait(800);
  const listed = (await pageText(/^\s*base\b/)) > 0 && (await pageText(/\bv2\b/)) > 0;
  await shot('1-dropdown');
  await page.keyboard.press('Escape');
  await expect('the version dropdown lists base and v2', listed, page.url());
});

await step(2, 'Compare versions shows both markers', async () => {
  await page.getByTestId('skill-compare-versions-button').click();
  const modal = page.getByTestId('skill-compare-versions-modal');
  await modal.waitFor({ timeout: 15000 });
  await wait(1500);
  const t = await modal.innerText();
  await expect('the diff shows HK-BASE-1 and HK-V2-2', t.includes('HK-BASE-1') && t.includes('HK-V2-2'), t.slice(0, 400));
  await page.keyboard.press('Escape');
});

await step(3, 'Agent A: switch the attached skill to v2 on its card', async () => {
  await openApp(`agents/all/${A.id}`, page.getByTestId('agent-attached-skill'));
  const card = page.getByTestId('agent-attached-skill').first();
  const cardText = await card.innerText();
  info('card text', cardText);
  const label = card.getByText(/^(base|v2)$/);
  const hasSwitch = (await label.count()) > 0;
  if (hasSwitch) { await label.first().click(); await page.getByRole('menuitem', { name: 'v2' }).click({ timeout: 10000 }).catch(() => {}); await wait(1500); }
  await shot('3-card', card);
  const after = await card.innerText();
  await expect('the card shows a version name that opens a version list', hasSwitch, cardText, { defect: 'D3' });
  await expect('the card shows v2 after the switch', /\bv2\b/.test(after), after, { defect: 'D3' });
});

await step(4, 'Agent A answers with v2', async () => {
  await chatWithAgent(A.id);
  await send('Write a short haiku about autumn.');
  const r = await waitReply(/Seal: HK-|error|requires/i, 150000);
  await shot('4-reply', await lastMessage());
  info('agent A applied', (r.text.match(/Seal: HK-[A-Z0-9-]+/) || ['none'])[0]);
  await expect('reply contains Seal: HK-V2-2', r.text.includes('Seal: HK-V2-2'), r.text.slice(-300), { defect: 'D3' });
});

await step(5, 'Agent B still answers with base', async () => {
  await chatWithAgent(B.id);
  await send('Write a short haiku about autumn.');
  const r = await waitReply(/Seal: HK-|error|requires/i, 150000);
  await shot('5-reply', await lastMessage());
  await expect('reply contains Seal: HK-BASE-1', r.text.includes('Seal: HK-BASE-1'), r.text.slice(-300));
});

await step(6, 'Set v2 as default; agent B keeps base', async () => {
  await openApp(`skills/all/${hk.id}/${v2Id}`, page.getByRole('button', { name: 'Set default', exact: true }));
  await page.getByRole('button', { name: 'Set default', exact: true }).click();
  await dismissConfirm(/^(Set default|Set as default|Confirm|Yes)$/);
  await wait(1500);
  await page.getByTestId('version-selector-trigger').click(); await wait(800);
  await shot('6-default');
  await page.keyboard.press('Escape');
  await chatWithAgent(B.id);
  await send('Write a short haiku about winter.');
  const r = await waitReply(/Seal: HK-|error|requires/i, 150000);
  await shot('6-reply', await lastMessage());
  await expect('agent B still answers with Seal: HK-BASE-1 after Set default', r.text.includes('Seal: HK-BASE-1'), r.text.slice(-300));
});
