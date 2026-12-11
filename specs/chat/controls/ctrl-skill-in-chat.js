// ctrl-skill-in-chat — does + → Skills add the skill to the chat (v1: "Skills in this chat"), or only to one message?
// Model-only chat (no agent, no toolkit: D3 can't interfere). Turn 1 names the skill with ~; turn 2 does not.
const SK = `qa5-sk-${RUN}`, MK = `Ref: QA5-CSK-${RUN}`;
var L = {
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  skillsRow: () => page.getByTestId('plus-menu-skills').first(),
  skillsSection: () => page.getByTestId('conversation-skills').first(),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
};
const skillsText = async () => ((await loc('skillsSection').innerText().catch(() => '(no section)')) || '').replace(/\s+/g, ' ');

await step(0, 'Setup: a skill with a run marker', async () => {
  await skillFixture(SK, 'Use when the user asks for a haiku.', `Write a haiku (3 lines, 5-7-5). Then end with a line that is exactly: ${MK}`);
});

await step(1, 'Model chat: + → Skills, pick the skill, ask for a haiku', async () => {
  await openApp('chat', loc('composer'));
  await page.getByTestId('shell-chats-new').first().click(); await loc('composer').waitFor();
  await loc('plus').click(); await loc('plusMenu').waitFor();
  await shot('1-plus-menu', loc('plusMenu'));
  await loc('skillsRow').click(); await wait(1200);
  await page.keyboard.insertText(SK.slice(0, 10)); await wait(2000);
  const opt = page.getByRole('button').filter({ hasText: SK }).first();
  await opt.waitFor({ timeout: 10000 });
  await shot('1-picker');
  await opt.click(); await wait(600);
  const v = await loc('composer').inputValue();
  await expect('the pick inserts ~<skill> into the message', v.includes(`~${SK}`), v);
  await loc('composer').press('ControlOrMeta+End'); await page.keyboard.insertText('Write a haiku about the moon.');
  await loc('composer').press('Enter');
  const r = await waitReply(/Ref: QA5-CSK|cannot|error/i, 150000).catch(e => ({ text: String(e) }));
  await shot('1-reply', await lastMessage());
  await expect('turn 1 follows the skill (marker in the reply)', r.text.includes(MK), r.text.slice(-200));
});

await step(2, 'The skill is now part of the chat: the Skills section lists it', async () => {
  if (!(await loc('skillsSection').isVisible().catch(() => false))) await loc('panelToggle').click().catch(() => {});
  await page.getByTestId('side-panel-chip-conversation').first().click().catch(() => {});
  await loc('skillsSection').waitFor({ timeout: 15000 }).catch(() => {});
  await wait(1000);
  const t = await skillsText();
  await shot('2-skills', loc('skillsSection'));
  await expect('the conversation lists the skill added from + → Skills (v1: "Skills in this chat")', t.includes(SK), t.slice(0, 200));
});

await step(3, 'Turn 2 without ~: the skill still applies (v1 keeps it for the chat)', async () => {
  await send('Write a haiku about the sun.');
  const r = await waitReply(null, 150000);
  await shot('3-reply', await lastMessage());
  await expect('turn 2 still follows the skill (marker in the reply)', r.text.includes(MK), r.text.slice(-200));
});
