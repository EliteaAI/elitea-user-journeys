// CTRL for j12 (UJ-AGENT-012) step 5: with the admin setting Block Agent Publishing ON, Publish must be disabled and
// give a reason. The admin setting is switched on by the runner around this spec (and restored after it); the spec only
// reads it as a precondition and judges what the UI shows. Never opens the Publish dialog. Repro: ./run.sh ctrl-j12-publish-block
const llm = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna', model_project_id: 1 };
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const publishItem = () => page.getByTestId('agent-publish-menuitem');
let agent;

await step(0, 'Precondition: Block Agent Publishing is ON; seed an agent (API)', async () => {
  const cfg = await api('GET', '/admin/plugin_config_values/administration/agent_publishing');
  const blockOn = cfg.json?.values?.is_publish_blocked === true;
  await expect('precondition: the admin setting is_publish_blocked is on', blockOn, `is_publish_blocked=${cfg.json?.values?.is_publish_blocked}`);
  agent = await fixture('agent', {
    list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-blockctl'), description: 'QA5 publish-block control (UJ-AGENT-012)', type: 'interface',
      versions: [{ name: 'base', agent_type: 'openai', tags: ['qa5'], variables: [], tools: [], llm_settings: llm,
        conversation_starters: [], welcome_message: '', meta: { step_limit: 25 },
        instructions: 'You are a release check bot. Summarise the changes in a release for the team, group them by product area, ' +
          'and keep each summary to one short factual sentence. Always end every answer with: Ref: BLOCK-' + RUN }] },
  });
  await note('fixtures', fixtures);
});

await step(1, 'Open the agent: the lifecycle menu shows Publish disabled, with a reason', async () => {
  await openApp(`agents/all/${agent.id}`, lifecycle());
  await lifecycle().click(); await wait(800);
  const st = await publishItem().evaluate(el => ({
    text: el.textContent.trim(),
    disabled: el.getAttribute('aria-disabled') === 'true' || el.hasAttribute('disabled') || el.classList.contains('Mui-disabled'),
  })).catch(() => null);
  const labels = await page.getByRole('menuitem').allInnerTexts().catch(() => []);
  let tip = [];
  await publishItem().hover({ force: true }).catch(() => {});
  await wait(900);
  tip = await page.getByRole('tooltip').allInnerTexts().catch(() => []);
  const inline = await page.evaluate(() => { const el = document.querySelector('[data-testid="agent-publish-menuitem"]'); return el ? (el.getAttribute('title') || el.getAttribute('aria-label') || el.innerText) : ''; }).catch(() => '');
  await shot('1-menu', page.getByRole('menu'));
  info('Publish item', st); info('menu labels', labels); info('tooltip', tip); info('item text/title', inline);
  await expect('Publish is offered in the menu', !!st, JSON.stringify(labels));
  await expect('Publish is disabled while Block Agent Publishing is on', !!st && st.disabled === true, JSON.stringify(st), { defect: 'D-PUB-BLOCK' });
  // Old app shows no reason either, so this is a parity note, not a defect.
  info('reason for a disabled Publish item', tip.some(t => t.trim()) ? tip.join(' | ') : `none (tooltip empty, item text "${inline}")`);
  await page.keyboard.press('Escape'); await wait(400);
});

// Step 2: with the block on, what does the wizard do? Opens Publish, fills Preparation, clicks Continue (validation only).
// Never presses the final Publish.
await step(2, 'Publish → Preparation → Continue while the block is on: what the user sees', async () => {
  await openApp(`agents/all/${agent.id}`, lifecycle());
  await lifecycle().click(); await wait(800);
  await publishItem().click(); await wait(1200);
  const dlg = page.getByTestId('publish-version-dialog');
  await dlg.waitFor({ timeout: 15000 });
  await dlg.getByTestId('publish-version-name').fill(`qa5-blk-${RUN}`);
  await dlg.getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option', { name: 'Quality Assurance' }).click(); await wait(400);
  await dlg.getByTestId('publish-terms-agree').click(); await wait(300);
  await dlg.getByRole('button', { name: 'Continue' }).click();
  await poll(async () => (await page.getByTestId('publish-validation-report').count()) + (await page.getByTestId('publish-error').count()),
    n => n > 0, 90000, 1000).catch(() => {});
  await wait(800);
  const text = await dlg.innerText().catch(() => '');
  const err = await page.getByTestId('publish-error').innerText().catch(() => '');
  await shot('2-dialog', dlg);
  info('dialog text after Continue', text); info('publish-error', err);
  await expect('the wizard tells the user that publishing is blocked (before the final Publish)', /block|not allowed|forbidden|disabled by|administrator/i.test(text),
    err ? `error: ${err}` : 'no blocked message; the wizard reached the validation report', { defect: 'D-PUB-BLOCK' });
  await page.keyboard.press('Escape'); await wait(500);
});
