// SPEC ctrl-d2-project-pin — control for J6 D2: a skill of this project pinned in an ordinary model chat ("~" list →
// "Pin to this conversation") shows NO Untrusted badge, while the same project's Marketplace listing pinned by Try it does.
// Repro:    ./run.sh ctrl-d2-project-pin     (other env: RUN_BASE=… RUN_PID=… RUN_SESSION=…)
// Fixtures: step 0 (API) skill qa5-pinctl-<run>; cleanup deletes the chat and the skill.

let skill, chat;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const vis = async l => l.isVisible().catch(() => false);
try {
  await step(0, 'Seed a project skill (API)', async () => {
    skill = await skillFixture(fresh('qa5-pinctl'),
      'QA5 parity fixture: reviews a short piece of code and lists concrete issues with a fix for each.',
      '## Code review\nWhen the user gives you code, review it and list concrete issues with a fix for each one.');
  });
  await step(1, 'Open a model chat and send a first message', async () => {
    await newChat();
    await send('Hello');
    await poll(lastReply, r => !r.user && !!r.text && r.done, 150000, 1000).catch(() => {});
    chat = chatId(); info('chat', chat);
    await expect('the chat has an id', !!chat, page.url());
  });
  await step(2, 'Pin the project skill from the ~ list', async () => {
    const box = composer();
    await box.click();
    await box.pressSequentially('~' + skill.name.slice(0, 12), { delay: 40 });
    const row = page.getByRole('option').filter({ hasText: skill.name }).first();
    await row.waitFor({ timeout: 15000 }).catch(() => {});
    await shot('2-list', page.locator('body'));
    await row.getByRole('button', { name: 'Pin to this conversation' }).click({ timeout: 10000 })
      .catch(async () => page.getByRole('button', { name: 'Pin to this conversation' }).first().click({ timeout: 5000 }));
    await wait(1500);
    await page.keyboard.press('Escape');
    await box.fill('');
  });
  await step(3, 'See the pinned skill in the side panel', async () => {
    const open = page.getByRole('button', { name: 'Show side panel' });
    if (await vis(open)) { await open.click(); await wait(1500); }
    const sec = page.getByTestId('conversation-skills');
    await poll(async () => (await sec.innerText().catch(() => '')).includes(skill.name), Boolean, 15000).catch(() => false);
    const txt = (await sec.innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('3-skills', (await vis(sec)) ? sec : page.locator('body'));
    info('pinned row', txt.slice(0, 200));
    await expect('the project skill is pinned', new RegExp(esc(skill.name)).test(txt), txt.slice(0, 160) || 'no skills section');
    await expect('the project skill has no Untrusted badge', !/Untrusted/i.test(txt), txt.slice(0, 160));
  });
} finally {
  const del = async (p, what) => { try { const r = await api('DELETE', p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del(`/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill) await del(`/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
