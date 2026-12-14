// ctrl-j6-v2-temp (variant of ctrl-j6-v2-history): no model turn first; v2 on temperature 0.61 vs 2.
// orig: the J6 shape — a model turn first, then the unpublished agent joins ("The start"), base turn,
// switch to v2 (do earlier messages stay visible?), v2 turn, then temperature 2 on v2 → does the next v2 turn fail?
const NAME = fresh('QA5-ctrl-v2t');
const dlg = () => page.locator('.MuiModal-root').filter({ has: page.getByRole('heading', { name: 'Model settings' }) }).last();
const vbtn = () => page.getByRole('button', { name: /^version selector menu/ }).first();
const pick = async v => { await vbtn().click(); await page.getByRole('menu').getByRole('menuitem', { name: v, exact: true }).click(); await wait(3000); };
const stored = async () => { const c = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chatId()}`); return ((c.json && c.json.participants) || []).filter(p => p.entity_name === 'application').map(p => JSON.stringify(p.entity_settings)); };
await step(0, 'Seed an unpublished agent (base + v2)', async () => {
  const llm = { model_name: 'global.openai.gpt-6-luna', model_project_id: 1, max_tokens: -1, reasoning_effort: 'medium' };
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 control for UJ-CHAT-006', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', llm_settings: llm, instructions: 'Answer in one short sentence and always end with the line: Seal: VER-BASE-6001' }] } });
  await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${a.id}`, { name: 'v2', agent_type: 'openai', llm_settings: llm, instructions: 'answer in lowercase and always end with: seal: VER-V2-6002' });
});
await step(1, 'Model turn, add the agent (The start), base turn, switch to v2: history stays', async () => {
  await openApp('chat', page.getByTestId('chat-message-input'));
  await page.getByTestId('shell-chats-new').first().click(); await wait(2000);
  await page.getByTestId('plus-menu-button').first().click(); await page.getByTestId('plus-menu-agents').first().click();
  const s = page.getByTestId('plus-submenu-paper').locator('input').first();
  if (await s.isVisible().catch(() => false)) { await s.fill(NAME); await wait(1500); }
  await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: NAME }).first().click(); await wait(1500);
  if (await page.getByTestId('share-history-start').isVisible().catch(() => false)) await page.getByTestId('share-history-start').click();
  await vbtn().waitFor({ timeout: 15000 });
  await send('Say your seal'); await waitReply(/seal/i, 120000); await wait(5000);
  const before = await messages().count();
  await shot('1-before');
  await pick('v2');
  const after = await messages().count();
  await shot('1-after');
  await expect('switching to v2 keeps every visible message', after === before, `messages ${before} → ${after}`);
  await page.reload(); await page.getByTestId('chat-message-input').waitFor(); await wait(4000);
  info('messages after reload', await messages().count());
});
await step(2, 'v2 turn, then temperature 2 on v2 → next v2 turn', async () => {
  await send('Say your seal'); const r1 = await waitReply(/seal/i, 120000); await wait(3000);
  await expect('v2 answers before the change', !!r1 && r1.text.includes('VER-V2-6002'), r1 && r1.text.slice(-120));
  await page.getByTestId('chat-agent-editor-llm-settings-button').first().click(); await dlg().waitFor();
  let sl = dlg().getByRole('slider').first(); await sl.focus(); await page.keyboard.press('ArrowRight'); await wait(300);
  await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(3000);
  info('stored (0.61)', await stored());
  await send('Say your seal'); const r0 = await waitReply(null, 120000); await wait(2000);
  await expect('v2 answers on temperature 0.61', !!r0 && r0.text.includes('VER-V2-6002'), r0 && r0.text.slice(-200));
  await page.getByTestId('chat-agent-editor-llm-settings-button').first().click(); await dlg().waitFor();
  sl = dlg().getByRole('slider').first(); await sl.focus(); await page.keyboard.press('End'); await wait(300);
  await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(3000);
  info('stored (2)', await stored());
  await send('Say your seal'); const r = await waitReply(null, 120000); await wait(2000);
  const last = await lastMessage();
  const det = last.getByText('Details for support'); if (await det.count()) { await det.first().click(); await wait(800); }
  await shot('2', last);
  info('reply text incl. support details', (await last.innerText()).replace(/\s+/g, ' ').slice(0, 600));
  await expect('v2 still answers after temperature 2', !!r && r.text.includes('VER-V2-6002'), r && r.text.slice(-200));
});
