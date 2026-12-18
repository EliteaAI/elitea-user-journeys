// ctrl-j13-reader: control for J13 — Reader alone in its own chat (no delegation). Does the agent apply its own
// instructions (the end line Ref: QA5-C13A-<run>) and show one read_file step? Then the same Reader delegated by Hub.
// Separates "the toolkit / the agent is broken" from "a delegated agent's own instructions are not applied".
const U = String(RUN).toUpperCase(), T = String(RUN).toLowerCase();
const LLM = { model_name: 'global.openai.gpt-5.6-terra', model_project_id: 1, max_tokens: -1, temperature: 0.6 };
const mk = async (name, instructions) => { const r = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name, description: 'qa5 J13 control', type: 'agent',
  versions: [{ name: 'base', agent_type: 'openai', instructions, llm_settings: LLM, conversation_starters: [], meta: { step_limit: 25 } }] } });
  return { id: String(r.id), version: String((r.version_details || {}).id || (r.versions || [])[0]?.id || ''), name }; };
const items = () => page.getByTestId('chat-message-item');
const stopVisible = () => page.getByRole('button', { name: /^stop/i }).first().isVisible().catch(() => false);
async function waitDone() { await wait(5000); let q = 0; const t0 = Date.now(); while (Date.now() - t0 < 240000) { if (await stopVisible()) q = 0; else if (++q >= 4) return; await wait(2000); } }
async function add(name) {
  await page.getByTestId('plus-menu-button').first().click(); await wait(800);
  await page.getByTestId('plus-menu-agents').first().click(); await wait(1000);
  await page.getByTestId('plus-submenu-paper').locator('input').first().fill(name.slice(0, 16)); await wait(1200);
  await page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first().click(); await wait(1500);
  if (await page.getByTestId('share-history-start').isVisible().catch(() => false)) await page.getByTestId('share-history-start').click();
  await page.mouse.click(5, 300); await wait(500);
}
async function ask(text) { const b = page.getByTestId('chat-message-input').first(); await b.click(); await b.fill(text); await page.keyboard.press('Enter'); await waitDone(); await wait(2000);
  return (await page.locator('main').innerText().catch(() => '')) || ''; }

await step(0, 'Setup: a toolkit-free agent QA5-Echo-<run> with an end-line instruction, and Hub-like QA5-Boss-<run> with Echo as sub-agent', async () => {
  const echo = await mk(`QA5-Echo-${U}`, `You are Echo. Answer the task in one short sentence. Always end your reply with a line that is exactly: Ref: QA5-C13E-${T}`);
  const boss = await mk(`QA5-Boss-${U}`, 'You are Boss. When the user names an agent, call it with the task and return its answer with its Ref lines unchanged.');
  info('agents', { echo, boss });
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${echo.id}/${echo.version}`, { application_id: Number(boss.id), version_id: Number(boss.version), has_relation: true });
  const g = await api('GET', `/elitea_core/delegation_grants/prompt_lib/${PID}/${boss.id}`);
  const ap = [];
  for (const gr of (g.json?.grants || []).filter(x => x.state === 'pending')) ap.push((await api('POST', `/elitea_core/delegation_grant/prompt_lib/${PID}/${boss.id}/${gr.id}/approve`, {})).status);
  info('relation / grants', { rel: rel.status, grants: ap });
  globalThis.__echo = echo; globalThis.__boss = boss;
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp('chat', page.getByTestId('chat-message-input'));
});
await step(1, 'Echo alone in its own chat: its reply ends with its own Ref line', async () => {
  await add(globalThis.__echo.name);
  const txt = await ask('Say hello.');
  await expect('Echo alone applies its own instructions (Ref: QA5-C13E)', txt.includes(`QA5-C13E-${T}`), txt.slice(-300));
});
await step(2, 'Boss delegates to Echo: Echo\'s section ends with Echo\'s Ref line', async () => {
  await openApp('chat', page.getByTestId('chat-message-input'));
  await add(globalThis.__boss.name);
  const txt = await ask(`Ask the ${globalThis.__echo.name} agent to say hello, and return its answer unchanged.`);
  const sec = await page.locator(`[data-testid="chat-answer-nested-agent-accordion-details-${globalThis.__echo.name}"]`).last().textContent().catch(() => '');
  info('Echo section', (sec || '').slice(0, 400));
  await expect('a delegated Echo applies its own instructions (its section or the reply has Ref: QA5-C13E)', txt.includes(`QA5-C13E-${T}`), txt.slice(-500));
});
