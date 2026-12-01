// UJ-SKILL-004 — Use a skill in chat without an agent · journey doc journeys/skill/UJ-SKILL-004-model-chat-skill.md · run: ./run.sh UJ-SKILL-004
// SPEC j4-model-chat-skill — Use a project skill directly in a model chat (no agent), invoked with `~`
// Journey:  JOURNEYS.md J4 · feature skills · written 2026-12-01 by aliaksandr-valadzko
// Repro:    ./run.sh 4            (./envcheck.sh first: the browser session must be logged in)
// Needs:    a default chat model in the project (a new chat answers without picking one)
// Fixtures: skill qa5-release-notes-<run> (base), created in step 0, marker Ref: REL-<run>
// Known:    none. Also the control for D2 (Try chat): same skill, same model, ordinary model chat.
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4-3-reply.png · evidence/j4.json

const MARK = `Ref: REL-${RUN}`;
let skill;

await step(0, 'Seed the skill (API)', async () => {
  skill = await skillFixture(fresh('qa5-release-notes'), 'Use when the user asks for release notes.',
    `Write release notes for what the user describes. Start with a heading "What changed", then 2-3 bullets.\nThen end with a line that is exactly: ${MARK}`);
  await note('fixtures', fixtures);
});

await step(1, 'Open a new model chat', async () => {
  await newChat();
  await expect('the composer is shown, no agent in the chat', await composer().isVisible(), page.url().replace(BASE, ''));
});

await step(2, 'Type ~ and pick the skill', async () => {
  await pick('~' + skill.name.slice(0, 10), skill.name);
  await expect('the picked skill shows in the composer', await pageText(new RegExp(skill.name)) > 0, skill.name);
});

await step(3, 'Send and read the reply', async () => {
  await send('We fixed login timeouts and added dark mode.');
  const r = await waitReply(/Ref: REL-|requires|error/i, 150000);
  await shot('3-reply', await lastMessage());
  info('chat', { id: chatId() });
  await expect('the reply follows the skill: "What changed" heading', /What changed/i.test(r.text), r.text.slice(0, 200));
  await expect(`the reply ends with this run's marker`, r.text.includes(MARK), r.text.slice(-200));
});
