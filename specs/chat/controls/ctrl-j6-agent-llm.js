// ctrl-j6-agent-llm: unpublished agent participant → its LLM settings dialog. Which change breaks the agent's next turn?
// (a) Apply with no change, (b) temperature one step up, (c) temperature to max. Also: does the version switch hide history?
const NAME = fresh('QA5-ctrl-llm');
const dlg = () => page.locator('.MuiModal-root').filter({ has: page.getByRole('heading', { name: 'Model settings' }) }).last();
const vbtn = () => page.getByRole('button', { name: /^version selector menu/ }).first();
let appId;
async function chatWithAgent() {
  await openApp('chat', page.getByTestId('chat-message-input'));
  await page.getByTestId('shell-chats-new').first().click(); await wait(2000);
  await page.getByTestId('plus-menu-button').first().click();
  await page.getByTestId('plus-menu-agents').first().click();
  const s = page.getByTestId('plus-submenu-paper').locator('input').first();
  if (await s.isVisible().catch(() => false)) { await s.fill(NAME); await wait(1500); }
  await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: NAME }).first().click();
  await wait(1500);
  await vbtn().waitFor({ timeout: 15000 });
}
const stored = async () => { const c = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chatId()}`); return ((c.json && c.json.participants) || []).filter(p => p.entity_name === 'application').map(p => JSON.stringify(p.entity_settings)); };
async function tryCase(n, label, keys) {
  await step(n, label, async () => {
    await chatWithAgent();
    await send('Say your seal'); const r0 = await waitReply(/seal/i, 120000); await wait(3000);
    await expect('baseline reply has the seal', !!r0 && /VER-BASE-6001/.test(r0.text), r0 && r0.text.slice(-120));
    if (n === 1) {   // history check on the version switch
      const before = await messages().count();
      await vbtn().click(); await page.getByRole('menu').getByRole('menuitem', { name: 'v2', exact: true }).click(); await wait(3000);
      const after = await messages().count();
      await shot(`${n}-switch`);
      await expect('the version switch keeps the visible history', after >= before, `messages ${before} → ${after}`);
      await page.reload(); await page.getByTestId('chat-message-input').waitFor(); await wait(3000);
      info('messages after a reload', await messages().count());
      await vbtn().click(); await page.getByRole('menu').getByRole('menuitem', { name: 'base', exact: true }).click(); await wait(2000);
    }
    await page.getByTestId('chat-agent-editor-llm-settings-button').first().click(); await dlg().waitFor();
    info('dialog', (await dlg().innerText()).replace(/\s+/g, ' ').slice(0, 160));
    const sl = dlg().getByRole('slider').first();
    for (const k of keys) { await sl.focus(); await page.keyboard.press(k); await wait(200); }
    info('slider after', await sl.getAttribute('aria-valuenow'));
    await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(3000);
    info('stored entity_settings (root-cause read)', await stored());
    await send('Say your seal'); const r = await waitReply(null, 120000); await wait(2000);
    await shot(`${n}`, await lastMessage());
    await expect('the agent still answers with its seal after Apply', !!r && /VER-BASE-6001/.test(r.text), r && r.text.slice(-160));
  });
}
await step(0, 'Seed an unpublished agent (base + v2)', async () => {
  const llm = { model_name: 'global.openai.gpt-6-luna', model_project_id: 1, max_tokens: -1, reasoning_effort: 'medium' };
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 control for UJ-CHAT-006', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', llm_settings: llm, instructions: 'Answer in one short sentence and always end with the line: Seal: VER-BASE-6001' }] } });
  appId = String(a.id);
  await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${appId}`, { name: 'v2', agent_type: 'openai', llm_settings: llm, instructions: 'answer in lowercase and always end with: seal: VER-V2-6002' });
});
await tryCase(1, '(a) Apply with no change', []);
await tryCase(2, '(b) temperature one step up', ['ArrowRight']);
await tryCase(3, '(c) temperature to max', ['End']);
