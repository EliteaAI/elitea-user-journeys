// CTRL ctrl-j9-existing-agent — UJ-AGENT-009 steps 1–4 on the user-made agent 251 "QA5-ver-pub-base" (project 18).
// No fixtures, no publish, no unpublish. Versions: base 274 (draft), base1 275, v2 277, v3 279 (published); no VPUB markers
// in any version, so reply markers cannot prove WHICH version answered (recorded as info).
const NAME = 'QA5-ver-pub-base';
const selector = () => page.getByRole('button', { name: /version selector menu/ }).first();
const selText = async () => (await selector().innerText().catch(() => '')).trim();
const choose = async (label) => {
  await selector().click(); await wait(600);
  await page.getByRole('menuitem', { name: label, exact: true }).click({ timeout: 15000 }); await wait(900);
};
async function addAgent() {
  await page.getByTestId('plus-menu-button').click(); await wait(600);
  await page.getByRole('menuitem', { name: 'Agents', exact: true }).click(); await wait(900);
  await page.getByRole('menuitem', { name: NAME, exact: true }).first().click({ timeout: 15000 }); await wait(1500);
}
await step(1, 'New chat → add the published agent; selector shows which version', async () => {
  await newChat(); await addAgent(); await shot('1-added');
  await expect('a version selector is shown for the agent', (await selector().count()) > 0, 'none');
  await expect('selector defaults to the latest published version (v3)', /^v3$/.test(await selText()), await selText());
  await selector().click(); await wait(600);
  info('options', await page.getByRole('menuitem').allInnerTexts());
  await page.keyboard.press('Escape'); await wait(400);
});
await step(2, 'Switch to v2, then base1 (V1); each choice sticks', async () => {
  await choose('v2');
  await expect('selector shows v2', (await selText()) === 'v2', await selText());
  await choose('base1');
  await expect('selector shows base1 (no revert)', (await selText()) === 'base1', await selText());
  await shot('2-base1');
});
await step(3, 'Send "Who are you?" with base1 — a reply arrives, selector stays', async () => {
  await send('Who are you?');
  const r = await waitReply(null, 120000);
  await shot('3-reply', await lastMessage());
  await expect('the agent replied', r.text.length > 20, r.text.slice(0, 120));
  await expect('selector still shows base1', (await selText()) === 'base1', await selText());
  info('marker proof (agent 251 has no VPUB markers)', 'not possible');
});
await step(4, 'New chat → add agent → v2 → two messages; selector stays v2', async () => {
  await newChat(); await addAgent(); await choose('v2');
  await send('First question.'); await waitReply(null, 120000);
  await send('Second question.'); const r2 = await waitReply(null, 120000);
  await shot('4-reply2', await lastMessage());
  await expect('2nd reply arrived', r2.text.length > 10, r2.text.slice(0, 120));
  await expect('selector stays v2 after two requests (no revert, bug 0161)', (await selText()) === 'v2', await selText());
});
