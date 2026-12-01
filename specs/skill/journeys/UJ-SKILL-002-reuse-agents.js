// UJ-SKILL-002 — Reuse across agents, single source of truth · journey doc journeys/skill/UJ-SKILL-002-reuse-agents.md · run: ./run.sh UJ-SKILL-002
// SPEC j2-reuse-agents — Attach one skill to two agents, use it, edit it once and see both agents change
// Journey:  JOURNEYS.md J2 · feature skills · written 2026-12-01 by aliaksandr-valadzko
// Repro:    ./run.sh 2            (./envcheck.sh first)
// Needs:    a default chat model in the project
// Fixtures: step 0 (API): skills qa5-release-notes-<run> (Ref: REL-<run>1), qa5-haiku-reply-<run> (Seal: HK-BASE-1);
//           agents QA5-Skills-A-<run>, QA5-Skills-B-<run>. Attaching and editing are UI steps.
// Known:    none
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const M1 = `Ref: REL-${RUN}1`, M2 = `Ref: REL-${RUN}2`;
let rel, hk, A, B;

await step(0, 'Seed fixtures (API)', async () => {
  rel = await skillFixture(fresh('qa5-release-notes'), 'Use when the user asks for release notes or a changelog.',
    `Write release notes for what the user describes. Start with a heading "What changed", then 2-3 bullets.\nEnd with a line that is exactly: ${M1}`);
  hk = await skillFixture(fresh('qa5-haiku-reply'), 'Use when the user asks for a haiku or a short poem.',
    'Reply with one haiku (5-7-5) in Title Case about the topic.\nEnd with a line that is exactly: Seal: HK-BASE-1');
  A = await agentFixture(fresh('QA5-Skills-A'));
  B = await agentFixture(fresh('QA5-Skills-B'));
  await note('fixtures', fixtures);
});

await step(1, 'Agent A: attach both skills', async () => {
  await attachSkill(A.id, hk.id, hk.name);
  await attachSkill(A.id, rel.id, rel.name);
  await openApp(`agents/all/${A.id}`, page.getByTestId('agent-skills-counter'));
  const c = await skillsCounter();
  await expect('both cards show on agent A', await page.getByTestId('agent-attached-skill').count() === 2, c);
  await expect('counter reads 2/50 skills added', /2\/50/.test(c), c);
});

await step(2, 'Agent B: attach both skills', async () => {
  await attachSkill(B.id, hk.id, hk.name);
  await attachSkill(B.id, rel.id, rel.name);
  await openApp(`agents/all/${B.id}`, page.getByTestId('agent-skills-counter'));
  const c = await skillsCounter();
  await expect('counter reads 2/50 on agent B', /2\/50/.test(c), c);
});

await step(3, 'Agent B uses the haiku skill on its own', async () => {
  await chatWithAgent(B.id);
  await send('Write a short haiku about autumn.');
  const r = await waitReply(/Seal: HK-|error|requires/i, 150000);
  await shot('3-reply', await lastMessage());
  await expect('reply contains Seal: HK-BASE-1', r.text.includes('Seal: HK-BASE-1'), r.text.slice(-300));
});

await step(4, 'Agent A: ~ picks the release-notes skill explicitly', async () => {
  await chatWithAgent(A.id);
  const box = composer(); await box.click(); await box.pressSequentially('~', { delay: 40 });
  await wait(1200);
  const both = (await pageText(new RegExp(rel.name))) > 0 && (await pageText(new RegExp(hk.name))) > 0;
  await shot('4-picker');
  await expect('the ~ picker lists both attached skills', both, `${rel.name} / ${hk.name}`);
  await box.pressSequentially(rel.name.slice(0, 14), { delay: 30 });
  await page.getByText(rel.name, { exact: true }).last().click({ timeout: 15000 });
  await send('Changes: fixed login timeout; added dark mode.');
  const r = await waitReply(/Ref: REL-|error|requires/i, 150000);
  await shot('4-reply', await lastMessage());
  await expect('reply contains this run\'s marker REL-…1', r.text.includes(M1), r.text.slice(-300));
});

await step(5, 'Edit the skill once (marker → REL-…2) and Save', async () => {
  await openApp(`skills/all/${rel.id}`, page.getByRole('textbox', { name: 'Instructions' }));
  const ta = page.getByRole('textbox', { name: 'Instructions' });
  await ta.fill((await ta.inputValue()).replace(M1, M2));
  await page.getByRole('button', { name: 'Save', exact: true }).first().click();
  await poll(() => page.getByRole('button', { name: 'Save', exact: true }).first().isDisabled(), Boolean, 20000);
  await openApp(`skills/all/${rel.id}`, page.getByRole('textbox', { name: 'Instructions' }));
  const v = await page.getByRole('textbox', { name: 'Instructions' }).inputValue();
  await expect('reopened skill shows the edited marker', v.includes(M2), v.slice(-80));
});

await step(6, 'Agent B picks up the edit without any change to the agent', async () => {
  await chatWithAgent(B.id);
  await send('Write release notes: fixed login timeout; added dark mode.');
  const r = await waitReply(/Ref: REL-|error|requires/i, 150000);
  await shot('6-reply', await lastMessage());
  await expect('reply contains the edited marker REL-…2', r.text.includes(M2), r.text.slice(-300));
});
