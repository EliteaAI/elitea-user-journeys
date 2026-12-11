// CTRL for j11 (UJ-AGENT-011): the same agent editor as OWNER in project 18 — Save must be enabled and save must work,
// so a read-only state missing for the Viewer is role-driven, not a broken editor. Repro: ./run.sh ctrl-viewer-owner
const NAME = fresh('qa5-viewctl');
let agent;
await step(0, 'Seed an owner agent (API)', async () => {
  agent = await fixture('agent', {
    list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 viewer control', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: `Answer briefly. End with: Ref: VIEW-CTRL-${RUN}` }] },
  });
  await note('fixtures', fixtures);
});
await step(1, 'Owner edits the name and saves', async () => {
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-name-input'));
  const box = page.getByTestId('agent-name-input');
  await box.click(); await page.keyboard.press('End'); await page.keyboard.type(' ok');
  await expect('Save becomes enabled for the owner', await page.getByTestId('agent-save-button').isEnabled(), 'enabled');
  await page.getByTestId('agent-save-button').click();
  await wait(2500);
  await shot('1-saved');
  const fails = await page.getByText('Failed to save your changes.').count();
  await expect('no "Failed to save" for the owner', fails === 0, `fail notices: ${fails}`);
  const v = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`);
  info('name after save (API, info only)', v.json?.name);
});
