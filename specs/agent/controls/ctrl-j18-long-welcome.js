// CTRL j18 — a welcome long enough to exceed the 8-line clamp (one paragraph) DOES get Show more in the Agent Hub listing.
// Separates "Show more is broken" from "newlines are collapsed so a multi-line welcome never overflows" (UJ-AGENT-018 step 3, D19).
// Publishes one listing (project PID). Repro: ./run.sh ctrl-j18-long-welcome
const llm = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna', model_project_id: 1 };
const END = `CTRL-WELCOME-END-${RUN}`;
const LONG = Array.from({ length: 30 }, (_, i) => `Sentence ${i + 1} of the long QA5 welcome message.`).join(' ') + ' ' + END;
let agent;
await step(0, 'Seed an agent with a long single-paragraph welcome (API)', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-longwelcome'), description: 'QA5 control agent with a long welcome message (UJ-AGENT-018).', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', tags: ['qa5'], variables: [], tools: [], llm_settings: llm, conversation_starters: [], welcome_message: LONG, meta: { step_limit: 25 },
        instructions: 'You are a careful assistant of the QA5 team. Answer in one short factual sentence, never invent facts, and keep the tone neutral and professional.' }] } });
});
await step(1, 'Publish through the wizard', async () => {
  const dlg = () => page.getByTestId('publish-version-dialog');
  const lc = page.getByTestId('agent-lifecycle-menu-button');
  await openApp(`agents/all/${agent.id}`, lc); await wait(1200);
  await lc.click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click(); await dlg().waitFor({ timeout: 15000 });
  await dlg().getByTestId('publish-version-name').fill(`qa5-ctrl-${RUN}`);
  await dlg().getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click(); await wait(300);
  const agree = dlg().getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
  await dlg().getByRole('button', { name: /^Continue$/ }).last().click();
  await poll(async () => (await dlg().getByTestId('publish-validation-report').count()) + (await dlg().getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await dlg().getByRole('button', { name: /^Publish$/ }).last().click();
  await dlg().waitFor({ state: 'hidden', timeout: 60000 }).catch(() => {});
  await expect('the dialog closes (published)', !(await dlg().isVisible().catch(() => false)), await page.getByTestId('publish-error').innerText().catch(() => 'closed'));
});
await step(2, 'Agent Hub listing → Show more → full text → Show less', async () => {
  await openApp(`marketplace?query=${encodeURIComponent(agent.name)}`, page.getByTestId('marketplace'));
  await wait(2500);
  await page.getByTestId('marketplace').getByText(agent.name, { exact: true }).first().click();
  await page.locator('main').getByText('Welcome message', { exact: true }).first().waitFor({ timeout: 40000 });
  await wait(1500);
  const more = page.getByTestId('agent-welcome-message-show-more');
  await expect('the long welcome is clamped and offers Show more', await more.isVisible().catch(() => false), 'Show more');
  await shot('2-clamped');
  await more.click().catch(() => {}); await wait(600);
  await expect('Show more reveals the full text', (await page.locator('main').innerText()).includes(END), END);
  await expect('the button becomes Show less', /Show less/i.test(await more.innerText().catch(() => '')), await more.innerText().catch(() => ''));
  await shot('2-expanded');
});
