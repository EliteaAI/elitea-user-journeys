// ctrl-create-in-chat — control for J2 steps 11–12 (no toolkit/MCP in the chat, so D3 can't interfere):
// (1) a chat with agent A selected → + → Agents → Create Agent B, Save: is B active (To: chip) and does B answer?
// (2) + → MCPs → Create MCP → Remote, name + URL: is Load Tools enabled, does it list tools, does Create add it?
page.on('dialog', d => d.accept().catch(() => {}));
const A = `QA5-CtlA-${RUN}`, B = `QA5-CtlMk-${RUN}`, W = `qa5-ctl-wiki-${RUN}`, MB = `Ref: QA5-CMK-${RUN}`;
const TOOLS = ['ask_wiki_question', 'read_wiki_contents', 'read_wiki_structure'];
var L = {
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  category: k => page.getByTestId(`plus-menu-${k}`).first(),
  submenu: () => page.getByTestId('plus-submenu-paper').first(),
  createRow: () => page.getByTestId('plus-submenu-create-new').first(),
  editor: () => page.getByTestId('chat-editor-panel').first(),
  field: label => page.getByTestId('chat-editor-panel').locator('.MuiFormControl-root').filter({ hasText: label }).locator('input, textarea').first(),
  floor: () => page.getByTestId('chat-floor-target').first(),
  panel: () => page.getByTestId('participants-container').first(),
};
const openPlus = async () => { for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); } };
const closePlus = async () => { for (let i = 0; i < 2 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.mouse.click(5, 300); await wait(500); } };

await step(0, 'Setup: agent A', async () => {
  await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: A, description: 'qa5 ctrl', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are A. Answer in one short sentence.', conversation_starters: [] }] } });
});

await step(1, 'Chat with A answering; Create Agent B from + → Agents: is B active and does it answer?', async () => {
  await openApp('chat', loc('composer'));
  await page.getByTestId('shell-chats-new').first().click(); await loc('composer').waitFor();
  await openPlus(); await loc('category', 'agents').click(); await loc('submenu').waitFor();
  await page.getByTestId('plus-submenu-paper').locator('input').first().fill(A.slice(0, 14));
  await page.getByTestId('plus-submenu-item').filter({ hasText: A }).first().click(); await wait(1500); await closePlus();
  await send('Say hello.');
  const r0 = await waitReply(null, 120000);
  info('A answered first', r0.text.slice(0, 120));
  await openPlus(); await loc('category', 'agents').click(); await loc('submenu').waitFor();
  await loc('createRow').click(); await loc('editor').waitFor({ timeout: 20000 });
  await page.getByTestId('agent-name-input').fill(B);
  await page.getByTestId('agent-description-input').fill('qa5 ctrl created in chat');
  await loc('editor').getByRole('textbox', { name: 'Instructions' }).first().click();
  await page.keyboard.insertText(`You are Maker. Answer in one sentence. Then end with a line that is exactly: ${MB}`);
  await page.getByTestId('agent-save-button').click();
  await poll(() => loc('editor').isVisible().catch(() => false), v => !v, 30000);
  await wait(2000);
  const share = page.getByTestId('share-history-start').first();
  if (await share.isVisible().catch(() => false)) { await share.click(); await wait(800); }
  const to = (await loc('floor').innerText().catch(() => '(none)')).trim();
  await shot('1-created');
  await expect('the created agent B is the active one (To: chip)', to.includes(B), to);
  await send('Who are you?');
  const r = await waitReply(null, 150000);
  await shot('1-reply', await lastMessage());
  await expect('B answers with its marker', r.text.includes(MB), r.text.slice(-200));
});

await step(2, 'Create MCP (Remote) from + → MCPs: Load Tools lists tools, Create adds it', async () => {
  await closePlus(); await openPlus(); await loc('category', 'mcps').click(); await loc('submenu').waitFor();
  await loc('createRow').click(); await loc('editor').waitFor({ timeout: 20000 });
  await loc('editor').getByTestId('category-item-card').filter({ hasText: 'Remote MCP' }).first().click();
  await loc('field', 'Toolkit Name').waitFor({ timeout: 15000 });
  await loc('field', 'Toolkit Name').fill(W);
  await loc('field', 'URL').fill('https://mcp.deepwiki.com/mcp');
  await page.keyboard.press('Tab'); await wait(1000);
  const lt = loc('editor').getByRole('button', { name: /load tools/i }).first();
  await lt.scrollIntoViewIfNeeded().catch(() => {});
  const st = { count: await loc('editor').getByRole('button', { name: /load tools/i }).count(), enabled: await lt.isEnabled().catch(() => null),
    text: await lt.innerText().catch(() => null) };
  await shot('2-before-load', loc('editor'));
  info('Load Tools button state', st);
  await expect('Load Tools is enabled once name and URL are filled', st.enabled === true, JSON.stringify(st));
  if (st.enabled) await lt.click();
  const ed = async () => ((await loc('editor').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await poll(ed, t => TOOLS.some(w => t.includes(w)), 45000).catch(() => {});
  const et = await ed();
  await shot('2-tools', loc('editor'));
  await expect('Load Tools lists the DeepWiki tools', TOOLS.some(w => et.includes(w)), et.slice(Math.max(0, et.indexOf('TOOLS')), et.indexOf('TOOLS') + 200));
  const cr = loc('editor').getByRole('button', { name: 'Create', exact: true }).first();
  info('Create button enabled', await cr.isEnabled().catch(() => null));
  await cr.click({ timeout: 10000 }).catch(e => info('create click', String(e).slice(0, 120)));
  await poll(() => loc('editor').isVisible().catch(() => false), v => !v, 30000).catch(() => {});
  await wait(1500);
  const panelTxt = ((await loc('panel').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await shot('2-panel');
  await expect('the created MCP is a participant', panelTxt.includes(W), panelTxt.slice(0, 400));
});
