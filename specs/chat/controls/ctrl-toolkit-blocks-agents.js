// CTRL ctrl-toolkit-blocks-agents — control for J2 D3: does a toolkit participant block agent turns?
//   A: a fresh agent alone in a new chat answers with its marker (the agent itself works);
//   B: the same chat, after the toolkit is added from + → Toolkits, the same agent's next turn is refused;
//   C: a model-only chat with the toolkit and a /toolkit/tool mention (is the toolkit itself usable from chat?)
// Repro: ./run.sh ctrl-toolkit-blocks-agents · written 2026-12-10 by marara-h
const AG = `QA5-CtlAgent-${RUN}`, TK = `qa5-ctl-files-${RUN}`;
const MA = `Ref: QA5-CTA-${RUN}`, MB = `Ref: QA5-CTB-${RUN}`, MT = `Ref: QA5-CTT-${RUN}`;
var L = {
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenu: () => page.getByTestId('plus-submenu-paper').first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  slash: () => page.locator('div').filter({ has: page.getByText(/^Mention toolkit or MCP$/i) }).last(),
};
const openPlus = async () => { for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); } };
const closePlus = async () => { for (let i = 0; i < 2 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.mouse.click(5, 300); await wait(500); } };
const addFromPlus = async (key, name) => {
  await closePlus(); await openPlus(); await loc('category', key).click(); await loc('submenu').waitFor({ timeout: 10000 });
  await loc('submenuSearch').fill(name.slice(0, 16)); await loc('submenuItem', name).waitFor({ timeout: 20000 });
  await loc('submenuItem', name).click(); await wait(1500); await closePlus();
};
const freshChat = async () => {
  await openApp('chat', loc('composer')); await loc('newChat').click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000); await loc('composer').waitFor({ timeout: 30000 });
};

await step(0, 'Setup: one agent with a marker, one artifact toolkit', async () => {
  await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: AG, description: 'qa5 ctrl', type: 'agent',
    versions: [{ name: 'base', agent_type: 'openai', instructions: 'Answer in one sentence. Then end with a line that is exactly: Ref: QA5-CT<letter>-' + RUN + ', where <letter> is the letter the user gives you.', conversation_starters: [] }] } });
  await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name: TK, type: 'artifact', description: 'qa5 ctrl',
    settings: { bucket: `qa5-ctl-${RUN}`, selected_tools: ['list_files'] } } });
});

await step(1, 'A: the agent alone in a new chat answers with its marker', async () => {
  await freshChat(); await addFromPlus('agents', AG);
  await send('Letter A. What does a lighthouse do?');
  const r = await waitReply(null, 150000); await shot('1-reply', await lastMessage());
  await expect('the agent answers with its marker (no toolkit in the chat)', r.text.includes(MA), r.text.slice(-250));
});

await step(2, 'B: add the toolkit to the same chat; the same agent answers again', async () => {
  await addFromPlus('toolkits', TK);
  await send('Letter B. What does a harbour do?');
  const r = await waitReply(null, 150000); await shot('2-reply', await lastMessage());
  info('reply after the toolkit was added', r.text.slice(-300));
  await expect('the agent still answers once a toolkit is a participant', r.text.includes(MB), r.text.slice(-250));
});

await step(3, 'C: model-only chat with the toolkit: /toolkit/list_files runs', async () => {
  await freshChat(); await addFromPlus('toolkits', TK);
  const box = loc('composer'); await box.click(); await box.pressSequentially('/', { delay: 40 }); await wait(1500);
  const sl = loc('slash'); const open = await sl.isVisible().catch(() => false);
  await shot('3-slash');
  info('/ popup', open ? (await sl.innerText()).replace(/\s+/g, ' ').slice(0, 200) : 'not open');
  await page.getByText(TK, { exact: true }).last().click().catch(() => {}); await wait(1500);
  await shot('3-tools');
  await page.getByText('list_files', { exact: true }).last().click().catch(() => {}); await wait(600);
  const v = await box.inputValue(); info('composer', v);
  await box.press('ControlOrMeta+End');
  await page.keyboard.insertText(` List the files in the bucket and say how many there are. Then end with a line that is exactly: ${MT}`);
  await box.press('Enter');
  const r = await waitReply(null, 150000); await shot('3-reply', await lastMessage());
  await expect('the model runs the toolkit tool and answers with the marker', r.text.includes(MT), r.text.slice(-250));
});
