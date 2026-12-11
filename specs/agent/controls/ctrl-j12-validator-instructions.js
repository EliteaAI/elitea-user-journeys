// CTRL for j12 (UJ-AGENT-012) step 2: the same TODO + synthetic key, but in the AGENT's own instructions (no skill).
// If the validator flags these, it scans text and the miss in step 2 is specific to attached-skill content.
// Never presses the final Publish. Repro: ./run.sh ctrl-j12-validator-instructions
const llm = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna', model_project_id: 1 };
const NAME = fresh('qa5-valctl');
let agent;
await step(0, 'Seed an agent whose instructions carry a TODO and a fake key (API)', async () => {
  agent = await fixture('agent', {
    list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 validator control (UJ-AGENT-012)', type: 'interface',
      versions: [{ name: 'base', agent_type: 'openai', tags: ['qa5'], variables: [], tools: [], llm_settings: llm,
        conversation_starters: [], welcome_message: '', meta: { step_limit: 25 },
        instructions: 'You are a release check bot. Summarise the changes in a release for the team, group them by product area, ' +
          'and keep each summary to one short factual sentence.\nTODO: fill in the tone guidance.\n' +
          'Use this test key for the demo API: ' + ['sk', 'qa5', 'FAKE', '0'.repeat(28)].join('-') + '\n' +
          `Always end every answer with: Ref: VALCTL-${RUN}` }] },
  });
  await note('fixtures', fixtures);
});

await step(1, 'Publish → Preparation → Continue: read the findings', async () => {
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-lifecycle-menu-button'));
  await page.getByTestId('agent-lifecycle-menu-button').click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click(); await wait(1200);
  const dlg = page.getByTestId('publish-version-dialog');
  await dlg.waitFor({ timeout: 15000 });
  await dlg.getByTestId('publish-version-name').fill(`qa5-ctl-${RUN}`);
  await dlg.getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option', { name: 'Quality Assurance' }).click(); await wait(400);
  await dlg.getByTestId('publish-terms-agree').click(); await wait(300);
  await dlg.getByRole('button', { name: 'Continue' }).click();
  await poll(async () => (await page.getByTestId('publish-validation-report').count()) + (await page.getByTestId('publish-error').count()),
    n => n > 0, 90000, 1000);
  await wait(800);
  const report = await dlg.innerText().catch(() => '');
  info('validation report text', report);
  await shot('1-report', dlg);
  await expect('control: the validator flags the placeholder in the instructions', /placeholder|TODO/i.test(report), 'placeholder/TODO', { defect: 'D-VAL-SCAN' });
  await expect('control: the validator flags the key in the instructions', /api key|secret|sk-|credential/i.test(report), 'key/secret', { defect: 'D-VAL-SCAN' });
  await page.keyboard.press('Escape'); await wait(500);
});
