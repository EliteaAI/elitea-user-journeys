// CONTROL for UJ-FORK-002 step 4 (D1) — "Forked from" link of a fork of a NON-published agent
// Question: is the broken table link specific to forks of Agent Hub (Catalog) agents? Fork an ordinary agent of the second project
// (not published) into my project with the Fork dialog and click its table "Forked from" link.
// Result:  the link opens /app/agents/all/<source id> in the CURRENT project, so a source in another project is "Agent not found" (D1 is not Catalog-specific)
// Repro:   RUN_PID=<my project> RUN_VARS="TPID:'<second project>'" ./run.sh ctrl-forked-from-team-agent
cleanShots();
page.on('dialog', d => { d.accept().catch(() => {}); });
const TPID = (ENV.VARS && ENV.VARS.TPID) || ENV.TARGET_PID;   // second project: RUN_VARS="TPID:'<id>'"
let src, copy, copyPid = String(PID);
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
async function cleanup() {
  if (copy) { const r = await api('DELETE', `/elitea_core/application/prompt_lib/${PID}/${copy.id}`); info('delete fork', `HTTP ${r.status}`); copy = null; }
  if (src) { const r = await api('DELETE', `/elitea_core/application/prompt_lib/${TPID}/${src.id}`); info('delete source', `HTTP ${r.status}`); src = null; }
}
await step(0, 'Seed a plain agent in the second project (API)', async () => {
  if (!TPID) throw new Error('BLOCKED: RUN_VARS="TPID:'<id>'" is not set');
  src = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${TPID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${TPID}`,
    body: { name: fresh('qa5-fk2-ctrl'), description: 'QA5 fork2 control agent', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are a control agent. Answer in one sentence.' }] } });
  await note('fixtures', fixtures);
});
await step(1, 'Fork it into my project with the Fork dialog', async () => {
  await setProject(TPID);
  await page.goto(`${BASE}/app/agents/all/${src.id}`, { timeout: 60000 });
  await page.getByTestId('agent-lifecycle-menu-button').waitFor({ timeout: 60000 }); await wait(1500); await dismiss();
  await page.getByTestId('agent-lifecycle-menu-button').click(); await wait(800);
  await page.getByTestId('agent-fork-menuitem').click();
  const d = page.getByTestId('fork-entity-dialog'); await d.waitFor({ timeout: 15000 });
  await page.getByTestId('fork-target-project').click(); await wait(600);
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim());
  const own = await page.evaluate(() => localStorage.getItem('el.project.name') || '');
  info('project options', opts);
  const mine = opts.find(o => o && o !== 'Select project');
  if (!mine) throw new Error('BLOCKED: the Fork dialog offers no project');
  await page.getByRole('option', { name: mine, exact: true }).click(); await wait(400);
  await d.getByRole('button', { name: 'Fork', exact: true }).click();
  const notice = await poll(async () => (await page.getByTestId('lifecycle-notice').innerText().catch(() => '')) || (await page.getByTestId('fork-error').innerText().catch(() => '')), Boolean, 90000, 1000);
  info('fork notice', notice);
  await expect('the fork says a copy was created', /A copy was created/.test(notice || ''), notice || 'nothing');
  const tl = await api('GET', `/projects/project/default/1`);
  copyPid = String((tl.json || []).find(p => p.name === mine)?.id || PID);
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${copyPid}?limit=100&sort_by=created_at&sort_order=desc`)).json?.rows || []);
  copy = rows.find(r => r.name === src.name && String(r.id) !== String(src.id));
  await expect('the copy is in the chosen project', !!copy, `${rows.slice(0, 3).map(r => r.name).join(', ')}`);
  if (copy) fixtures.copy = { kind: 'agent', id: String(copy.id) };
});
await step(2, 'Table view: click "Forked from"', async () => {
  await setProject(copyPid);
  await page.goto(`${BASE}/app/agents/all`, { timeout: 60000 });
  await page.locator('main').waitFor({ timeout: 60000 }); await wait(2500); await dismiss();
  const tblBtn = page.getByRole('button', { name: 'Table view' });
  if (await tblBtn.isVisible().catch(() => false)) { await tblBtn.click(); await wait(2000); }
  const link = page.locator('tr', { hasText: src.name }).first().getByTestId('entity-row-forked-from');
  await expect('the row shows a "Forked from" link', await link.isVisible().catch(() => false), src.name);
  await link.click().catch(() => {}); await wait(3500);
  const txt = await page.locator('main').innerText().catch(() => '');
  info('the link opens', page.url().replace(BASE, ''));
  await expect('the link opens the source agent, not an error page', !/Agent not found|no longer exists/i.test(txt) && page.url().includes(`/${src.id}`), page.url().replace(BASE, '') + ' | ' + txt.slice(0, 80), { defect: 'D1' });
  await shot('2-link-result');
});
await step(3, 'Clean up (API)', async () => { await cleanup(); await expect('cleanup requests were sent', true, 'see info rows'); });
