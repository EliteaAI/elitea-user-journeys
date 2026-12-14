// ctrl-j6-dep: is D16 caused by the agent LLM change? Model turn first (A: default model, B: Haiku picked), add the
// unpublished agent, 3 agent turns, NO agent LLM change. Counts DEPENDENCY_UNAVAILABLE replies.
const NAME = fresh('QA5-ctrl-dep');
const vbtn = () => page.getByRole('button', { name: /^version selector menu/ }).first();
const bad = async () => (await page.getByText('A required runtime dependency is unavailable.').count());
async function run(n, pickHaiku) {
  await step(n, `model turn first${pickHaiku ? ' on Claude Haiku' : ' on the default model'}, add the agent, 3 agent turns, no LLM change`, async () => {
    await openApp('chat', page.getByTestId('chat-message-input'));
    await page.getByTestId('shell-chats-new').first().click(); await wait(2000);
    if (pickHaiku) { await page.getByTestId('model-selector-name').first().click(); await page.getByRole('menuitem').or(page.getByRole('option')).filter({ hasText: 'Claude Haiku 5.5' }).first().click(); await wait(800); }
    await send('Who made you? Answer with only the company name.'); await waitReply(null, 90000); await wait(8000);
    await page.getByTestId('plus-menu-button').first().click(); await page.getByTestId('plus-menu-agents').first().click();
    const s = page.getByTestId('plus-submenu-paper').locator('input').first();
    if (await s.isVisible().catch(() => false)) { await s.fill(NAME); await wait(1500); }
    await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: NAME }).first().click(); await wait(1500);
    if (await page.getByTestId('share-history-start').isVisible().catch(() => false)) await page.getByTestId('share-history-start').click();
    await vbtn().waitFor({ timeout: 15000 });
    const out = [];
    for (const q of ['Say your seal', 'Say your seal again', 'One more time: your seal']) {
      await send(q); await waitReply(/seal|unavailable/i, 120000).catch(() => {}); await wait(12000);
      out.push(`${q} → bad replies so far: ${await bad()}`);
    }
    await shot(`${n}`);
    info('turns', out);
    const c = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chatId()}`);
    info('stored participants', ((c.json && c.json.participants) || []).map(p => `${p.entity_name}: ${JSON.stringify(p.entity_settings).slice(0, 180)}`));
    await expect('no agent turn fails with DEPENDENCY_UNAVAILABLE', (await bad()) === 0, `${await bad()} failed replies`);
  });
}
await step(0, 'Seed an unpublished agent (base only)', async () => {
  await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 control for UJ-CHAT-006 D16', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'Answer in one short sentence and always end with the line: Seal: VER-BASE-6001' }] } });
});
await run(1, false);
await run(2, true);
