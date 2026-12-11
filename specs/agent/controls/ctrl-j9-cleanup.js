// CTRL ctrl-j9-cleanup — unpublish the versions left published by failed J9 tries 2–3 (runs 12102300, 12102307).
// Authorised by the user (2026-12-10): agent 261 QA5-ver-pub-12102300-v1; agent 262 QA5-ver-pub-12102307-v2 and -v3.
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const sel = () => page.getByTestId('version-selector-trigger');
const LEFT = [['261', 'QA5-ver-pub-12102300-v1'], ['262', 'QA5-ver-pub-12102307-v2'], ['262', 'QA5-ver-pub-12102307-v3']];
const statusOf = async (app) => {
  const r = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${app}`);
  return Object.fromEntries((r.json?.versions || []).map(v => [v.name, v.status]));
};
await step(1, 'Unpublish the leftover J9 versions', async () => {
  for (const [app, label] of LEFT) {
    if ((await statusOf(app))[label] !== 'published') continue;
    await openApp(`agents/all/${app}`, lifecycle()); await wait(1200);
    await sel().click(); await wait(700);
    await page.getByRole('menuitem', { name: new RegExp('^' + label + ' – ') }).first().click(); await wait(1800);
    await lifecycle().click(); await wait(800);
    await page.getByTestId('agent-unpublish-menuitem').click();
    await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
    await wait(2500);
  }
  for (const app of ['261', '262']) {
    const st = await statusOf(app);
    await expect(`agent ${app} has no published version`, !Object.values(st).includes('published'), JSON.stringify(st));
  }
});
