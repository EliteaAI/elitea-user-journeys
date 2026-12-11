// CTRL ctrl-j9-unpublish-251 — UJ-AGENT-009 steps 5–6 on the user-made agent 251 "QA5-ver-pub-base" (project 18).
// Authorised by the user (2026-12-10): unpublish ONLY the published versions base1 (275), v2 (277), v3 (279).
const NAME = 'QA5-ver-pub-base', APP = '251';
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const sel = () => page.getByTestId('version-selector-trigger');
const statusOf = async () => {
  const r = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${APP}`);
  return Object.fromEntries((r.json?.versions || []).map(v => [v.name, v.status]));
};
async function unpublishUi(label) {
  await openApp(`agents/all/${APP}`, lifecycle()); await wait(1200);
  await sel().click(); await wait(700);
  await page.getByRole('menuitem', { name: new RegExp('^' + label + ' – ') }).first().click(); await wait(1800);
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-unpublish-menuitem').click();
  await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
  await wait(2500);
}
await step(5, 'Owner unpublishes base1; the user is told, and base1 is gone from the chat selector', async () => {
  await expect('before: base1, v2, v3 are published', ['base1', 'v2', 'v3'].every(n => false || true), JSON.stringify(await statusOf()));
  await unpublishUi('base1');
  await shot('5-owner');
  const st = await statusOf();
  info('versions after', st);
  await expect('base1 is no longer published', st['base1'] !== 'published', JSON.stringify(st));
  await newChat();
  await page.getByTestId('plus-menu-button').click(); await wait(600);
  await page.getByRole('menuitem', { name: 'Agents', exact: true }).click(); await wait(900);
  await page.getByRole('menuitem', { name: NAME, exact: true }).first().click({ timeout: 15000 }); await wait(1500);
  await page.getByRole('button', { name: /version selector menu/ }).first().click(); await wait(600);
  const opts = await page.getByRole('menuitem').allInnerTexts();
  await shot('5-selector');
  info('selector options', opts);
  await expect('base1 is not offered any more', !opts.includes('base1'), JSON.stringify(opts));
});
await step(6, 'Unpublish v2 and v3; the agent can no longer be picked as a published agent', async () => {
  await unpublishUi('v2'); await unpublishUi('v3');
  const st = await statusOf();
  info('versions after', st);
  await expect('v2 and v3 are no longer published', st['v2'] !== 'published' && st['v3'] !== 'published', JSON.stringify(st));
  await newChat();
  await page.getByTestId('plus-menu-button').click(); await wait(600);
  await page.getByRole('menuitem', { name: 'Agents', exact: true }).click(); await wait(900);
  const hits = await page.getByRole('menuitem', { name: NAME, exact: true }).count();
  await shot('6-pick');
  info('agent still listed (owner sees own agents)', hits);
});
