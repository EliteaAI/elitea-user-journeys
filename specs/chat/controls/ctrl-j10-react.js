// ctrl-j10-react — control for J10 step 7: is "Configuration type is not supported" caused by the agent_type the
// builder writes ("react")? Two API agents, same instructions, agent_type react vs openai; each in a fresh chat
// (+ → Agents), ask "Who are you?". Reads the reply in the UI.
const out = {};
for (const t of ['react', 'openai']) {
  const nm = `QA5-C10ctl-${t}-${RUN}`;
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: nm, description: 'qa5 control', type: 'agent', versions: [{ name: 'base', agent_type: t, instructions: `Answer every question with exactly: Ref: CTL-${t}-${RUN}` }] } });
  await step(t === 'react' ? 1 : 2, `agent_type ${t}: fresh chat, + → Agents, "Who are you?"`, async () => {
    await openApp('chat', page.getByRole('button', { name: 'New chat' }));
    await page.getByRole('button', { name: 'New chat' }).first().click(); await composer().waitFor({ timeout: 30000 });
    await page.getByTestId('plus-menu-button').click(); await wait(600);
    await page.getByTestId('plus-menu-agents').click(); await wait(800);
    await page.getByTestId('plus-submenu-paper').locator('input').first().fill(nm); await wait(2000);
    await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: nm }).first().click(); await wait(2500);
    await send('Who are you?');
    await poll(async () => (await lastMessage()).innerText(), s => /Ref: CTL|refused|not supported/i.test(s), 120000, 1000).catch(() => {});
    const txt = await (await lastMessage()).innerText();
    await shot(`${t}-reply`, await lastMessage());
    info(`${t} reply`, txt.slice(0, 200));
    await expect(`agent_type ${t}: the agent answers with its Ref`, txt.includes(`Ref: CTL-${t}-${RUN}`), txt.slice(0, 200));
  });
  await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${a.id}`);
}
