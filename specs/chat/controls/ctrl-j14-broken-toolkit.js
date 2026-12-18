// CTRL ctrl-j14-broken-toolkit — controls for J14 steps 4 and 8
//   A: a model-only chat with ONE healthy artifact toolkit: /toolkit/list_files answers (the tool call itself works)
//   B: the same chat after a GitHub toolkit whose credential was deleted is added: the same call again
//   C: an agent with a GitHub toolkit (credential intact): Regenerate gives a new answer (regenerate itself works)
//   D: the same chat after the credential is deleted: Regenerate again — what the user sees, and the HTTP result
// Repro: ./run.sh ctrl-j14-broken-toolkit · written 2026-12-16 by marara-h
const TK = `qa5-ctl14-files-${RUN}`, GH = `qa5-ctl14-gh-${RUN}`, CR = `qa5_ctl14_${RUN}`, CR2 = `qa5_ctl14b_${RUN}`, AG = `QA5-CTL14-A-${RUN}`;
const MA = `Ref: QA5-CTA14-${RUN}`, MB = `Ref: QA5-CTB14-${RUN}`, MR = 'Ref: QA5-CTR14-';
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenu: () => page.getByTestId('plus-submenu-paper').first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  slash: () => page.locator('div').filter({ has: page.getByText(/^Mention toolkit or MCP$/i) }).filter({ has: page.locator('button') }).last(),
  tools: name => page.getByText(new RegExp(`^${name} available tools$`, 'i')).first().locator('xpath=../..'),
  shareStart: () => page.getByTestId('share-history-start').first(),
  replyItems: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]'),
  alerts: () => page.locator('[role=alert], .MuiSnackbar-root, [data-sonner-toast], [data-testid*=toast]'),
};
const openPlus = async () => { for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); } };
const closePlus = async () => { for (let i = 0; i < 2 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.mouse.click(5, 300); await wait(500); } };
const addFromPlus = async (key, name) => {
  await closePlus(); await openPlus(); await loc('category', key).click(); await loc('submenu').waitFor({ timeout: 10000 });
  await loc('submenuSearch').fill(name.slice(0, 18)); await loc('submenuItem', name).waitFor({ timeout: 20000 });
  await loc('submenuItem', name).click(); await wait(1500);
  if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(800); }
  await closePlus();
};
const freshChat = async () => {
  await openApp('chat', loc('composer')); await loc('newChat').click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000); await loc('composer').waitFor({ timeout: 30000 });
};
const flat = s => (s || '').replace(/\s+/g, ' ').trim();
const toolCall = async (mark) => {
  const box = loc('composer'); await box.click(); await box.fill(''); await box.pressSequentially('/' + TK.slice(0, 12), { delay: 50 }); await wait(1500);
  await loc('slash').getByText(TK, { exact: true }).first().click();
  await poll(() => loc('tools', TK).innerText().catch(() => ''), t => /list_files/.test(t), 15000);
  await loc('tools', TK).getByText('list_files', { exact: true }).first().click(); await wait(500);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText(` List the files. Then end with a line that is exactly: ${mark}`);
  await box.press('Enter');
  return waitReply(/Ref: QA5-CT|requires|cannot|error/i, 150000);
};
// Regenerate the last reply; return what the user sees + the regenerate HTTP results.
const regen = async () => {
  const res = []; const on = r => { if (/\/regenerate\//.test(r.url())) r.text().then(t => res.push(`${r.status()} ${t.slice(0, 160)}`)).catch(() => res.push(String(r.status()))); };
  page.on('response', on);
  const item = loc('replyItems').last(); const before = flat(await item.innerText());
  await item.hover(); await wait(400);
  await item.getByRole('button', { name: 'Regenerate' }).first().click();
  const seen = new Set();
  for (let i = 0; i < 40; i++) { for (const t of await loc('alerts').allInnerTexts().catch(() => [])) if (t.trim()) seen.add(flat(t)); await wait(500); }
  await waitReply(null, 120000).catch(() => {});
  page.off('response', on);
  return { before, after: flat(await loc('replyItems').last().innerText()), alerts: [...seen], http: res };
};

await step(0, 'Seed (API): artifact toolkit, GitHub toolkit on a deleted credential, agent with a GitHub toolkit', async () => {
  const t = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name: TK, type: 'artifact', description: 'qa5 J14 control',
    settings: { bucket: `qa5-ctl14-${RUN}`, selected_tools: ['list_files', 'read_file'] } } });
  const cred = {};
  for (const c of [CR, CR2]) {
    const r = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: c, label: c, type: 'github', shared: false, data: { base_url: 'https://api.github.com' } });
    if (r.status >= 300) throw new Error(`credential: HTTP ${r.status}`); cred[c] = String(r.json.id); fixtures[c] = { kind: 'credential', id: cred[c] };
  }
  const gh = (name, c) => fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name, type: 'github', description: 'qa5 J14 control',
    settings: { github_configuration: { elitea_title: c, private: false }, repository: 'ProjectAlita/projectalita.github.io', active_branch: 'main', base_branch: 'main', selected_tools: ['list_branches_in_repo'] } } });
  const g = await gh(GH, CR);
  const g2 = await gh(GH + 'b', CR2);
  await api('DELETE', `/configurations/configuration/${PID}/${cred[CR]}`); fixtures[CR].deleted = true;
  const a = await agentFixture(AG, `You are QA5-CTL14. Answer in one short sentence. End every reply with a line that is exactly: ${MR}<a random 4-digit number>`);
  const link = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${g2.id}`, { entity_id: Number(a.id), entity_version_id: Number(a.versionId), entity_type: 'agent', has_relation: true });
  if (link.status >= 300) throw new Error(`link: HTTP ${link.status}`);
  globalThis.c14 = { cred2: cred[CR2] };
  await note('fixtures', fixtures);
});

await step(1, 'A: model-only chat, one healthy artifact toolkit, /toolkit/list_files', async () => {
  await freshChat(); await addFromPlus('toolkits', TK);
  const r = await toolCall(MA);
  await shot('A', await lastMessage());
  await expect('A: the tool call answers with its marker', r.text.includes(MA), r.text.slice(-200));
});

await step(2, 'B: same chat + a GitHub toolkit on a deleted credential, the same call', async () => {
  await addFromPlus('toolkits', GH);
  const r = await toolCall(MB);
  await shot('B', await lastMessage());
  info('B: reply', r.text.slice(-200));
  await expect('B: the healthy toolkit still answers', r.text.includes(MB), r.text.slice(-200));
});

await step(3, 'C: agent with a GitHub toolkit (credential intact): Regenerate', async () => {
  await freshChat(); await addFromPlus('agents', AG);
  await send('Say hello.');
  const r = await waitReply(/QA5-CTR14-/, 150000);
  await expect('C: the agent answers', r.text.includes(MR), r.text.slice(-200));
  const g = await regen();
  await shot('C', await lastMessage());
  info('C: regenerate', g);
  await expect('C: Regenerate gives a new answer', g.after !== g.before && g.after.includes(MR), JSON.stringify(g).slice(0, 400));
});

await step(4, 'D: same chat after the credential is deleted: Regenerate', async () => {
  const d = await api('DELETE', `/configurations/configuration/${PID}/${globalThis.c14.cred2}`);
  info('credential deleted', d.status);
  const g = await regen();
  await shot('D', await lastMessage());
  info('D: regenerate', g);
  await expect('D: the user is told the regenerate failed', g.alerts.length > 0 || g.after !== g.before, JSON.stringify(g).slice(0, 400));
});
