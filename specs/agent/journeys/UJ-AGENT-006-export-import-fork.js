// UJ-AGENT-006 — Reuse elsewhere: export an agent, import it into a project, fork a published one · journey doc journeys/agent/UJ-AGENT-006-export-import-fork.md · run: ./run.sh UJ-AGENT-006
// SPEC j6-export-import-fork — UJ-AGENT-006: export an agent, import it into a project, fork a published one
// Journey:  JOURNEYS.md J6 (UJ-AGENT-006) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 6            (./envcheck.sh first: the browser session must be logged in)
// Needs:    a published agent in the Marketplace (demo: any card); Viewer project VIEWER_PID (demo 21)
// Fixtures: step 0 over the API, fresh() names: QA5-porter-<run> (Ref MOV-ORIG) + qa5-porter-pipe-<run> attached to it
// New UI:   Export = the editor's "export agent" icon (no dialog); Import = the Agents list's Import button
//           (agents-import-input) → agents-import-dialog → agents-import-confirm → agents-import-done; Fork = the
//           Marketplace listing's Hire ▾ → Fork → hire wizard (Version / Mode / Bindings / Review) → Hire.
// Known:    D6 steps 1/2/4 — the export is one .md without the sub-pipeline (export_markdown.go:38-41 exports ONE
//           application), so the import brings the agent alone
//           D7 step 8 — Import is shown and enabled for a Viewer (AgentsWorkshop.tsx:69 renders it without canCreate)
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json · evidence/j6-<exported file>

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const VIEWER_PID = '21';
const ORIG = `MOV-ORIG-${RUN}`, PIPE = `MOV-PIPE-${RUN}`;
// limit=200 answers 200 with no rows (try 1); newest-first with limit=50 finds the imported copy.
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const newestUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=50&sort_by=created_at&sort_order=desc`;
let porter, pipe, file, copy;

const tools = () => page.getByTestId('agent-toolkits-section');
const dlg = () => page.getByTestId('agents-import-dialog');
// The Agents list's Import button moved into the shell side panel (list tab), collapsed by default: open it first.
const panelToggle = () => page.getByTestId('shell-side-panel-toggle');
const openPanel = async () => {
  await panelToggle().waitFor({ timeout: 30000 });
  if ((await panelToggle().getAttribute('aria-label')) === 'Show side panel') { await panelToggle().click(); await wait(1000); }
};

async function testChat(text, rx) {
  const box = page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
  return waitReply(rx, 150000);
}

await step(0, 'Seed the agent and its sub-pipeline (API)', async () => {
  porter = await fixture('agent', { list: listUrl, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-porter'), description: 'QA5 agent to export / import', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are the porter agent. Answer in one short sentence, then end every answer with: Ref: ${ORIG}` }] } });
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: say\nnodes:\n  - id: say\n    type: printer\n    input_mapping:\n      printer:\n        type: fixed\n        value: "Summary ready. Ref: ${PIPE}"\n    transition: END\n`;
  pipe = await fixture('pipeline', { list: `${listUrl}&agents_type=pipeline`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-porter-pipe'), description: 'QA5 sub-pipeline of QA5-porter', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  const pv = String(pipe.version_details?.id || fixtures[pipe.name].versions[0].id);
  const av = String(porter.version_details?.id || fixtures[porter.name].versions[0].id);
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${pipe.id}/${pv}`, { application_id: Number(porter.id), version_id: Number(av), has_relation: true });
  info('porter ← pipeline relation', `HTTP ${rel.status}`);
  await openApp(`agents/all/${porter.id}`, tools());
  await expect('the agent shows the pipeline under Tools', await poll(async () => (await tools().innerText()).includes(pipe.name), Boolean, 15000), (await tools().innerText()).slice(0, 300));
  await note('fixtures', fixtures);
});

await step(1, 'Export the agent → a file downloads with the agent and the pipeline', async () => {
  const exp = page.locator('button[aria-label="export agent"]').first();
  await expect('the export icon is shown', await exp.isVisible().catch(() => false), 'export agent');
  file = await download(() => exp.click(), null);
  info('downloaded', file);
  await expect('a file downloads (.md / .zip / .json)', /\.(md|zip|json)$/i.test(file), file);
  fixtures.exported = { kind: 'file', id: file };
  // The file is read back in step 2's preview (the UI); its name already tells single .md vs .zip.
  await expect('the export carries the nested pipeline (a .zip with both, as the old app)', /\.zip$/i.test(file), file, { defect: 'D6' });
});

await step(2, 'Agents → Import → choose the file → the dialog lists the agent and the pipeline', async () => {
  await openApp('agents', panelToggle());
  await openPanel();
  await page.getByTestId('agents-import-button').waitFor({ timeout: 20000 });
  await page.getByTestId('agents-import-input').setInputFiles(`${OUT}/${file}`);
  await dlg().waitFor({ timeout: 20000 });
  await wait(1500);
  const txt = await dlg().innerText();
  info('import preview', txt.slice(0, 800));
  await expect('the dialog lists the agent', txt.includes(porter.name), txt.slice(0, 400));
  await expect('the dialog lists the nested pipeline', txt.includes(pipe.name), txt.slice(0, 400), { defect: 'D6' });
  await expect('no refusal is shown', (await page.getByTestId('agents-import-refusal').count()) === 0, 'agents-import-refusal');
  await shot('2', dlg());
});

await step(3, 'Import → success state', async () => {
  const before = new Set(((await api('GET', newestUrl)).json?.rows || []).map(r => String(r.id)));
  await page.getByTestId('agents-import-confirm').click();
  const done = await page.getByTestId('agents-import-done').waitFor({ timeout: 60000 }).then(() => true, () => false);
  const txt = await dlg().innerText().catch(() => '');
  await expect('the import finishes with the done view', done, txt.slice(0, 400));
  await expect('no "The import failed" message', !/The import failed/.test(txt), txt.slice(0, 300));
  await shot('3', dlg());
  await btn('Done', dlg()).click().catch(() => page.keyboard.press('Escape'));
  const rows = (await api('GET', newestUrl)).json?.rows || [];
  const fresh_ = rows.filter(r => !before.has(String(r.id)));
  info('new rows after import', fresh_.map(r => ({ id: r.id, name: r.name })));
  copy = fresh_.find(r => r.name.startsWith(porter.name) && String(r.id) !== String(porter.id)) || fresh_.find(r => /porter/i.test(r.name) && !/pipe/i.test(r.name));
  await expect('a new copy of the agent exists', !!copy, fresh_.map(r => r.name).join(', ') || 'no new rows');
  if (copy) fixtures[`imported ${copy.name}`] = { kind: 'agent', id: String(copy.id) };
});

await step(4, 'Open the copy → the pipeline is attached → the reply carries the original marker', async () => {
  if (!copy) throw new Error('no imported copy to open');
  await openApp(`agents/all/${copy.id}`, tools());
  const t = await poll(async () => tools().innerText(), s => /porter-pipe/i.test(s), 15000);
  await expect('the copy shows the pipeline under Tools', /porter-pipe/i.test(t), t.slice(0, 300), { defect: 'D6' });
  const r = await testChat('Who are you?', new RegExp(ORIG));
  await expect('the copy answers with the original marker', (r?.text || '').includes(ORIG), (r?.text || '').slice(-300));
});

let listing;
await step(5, 'Marketplace → a published agent → Hire ▾ → Fork → the wizard', async () => {
  await openApp('marketplace', page.getByTestId('marketplace-card').first());
  const link = page.locator('[data-testid^="marketplace-card-link-agents-"]').first();
  listing = await link.innerText().then(s => s.split('\n').find(x => x.trim().length > 2) || s);
  info('listing', listing);
  await link.click();
  await page.getByTestId('marketplace-hire-menu').waitFor({ timeout: 30000 });
  await shot('5-listing');
  await page.getByTestId('marketplace-hire-menu').click();
  await page.getByTestId('marketplace-hire-fork').click();
  await page.getByTestId('hire-wizard').waitFor({ timeout: 15000 });
  const txt = await page.getByTestId('hire-wizard').innerText();
  await expect('the hire wizard opens', /Version|Choose a version/.test(txt), txt.slice(0, 300));
  await shot('5', page.getByTestId('hire-wizard'));
});

await step(6, 'Walk the wizard with Fork → Hire → the forked agent opens and shows it was forked', async () => {
  const wz = page.getByTestId('hire-wizard');
  const steps = [];
  for (let i = 0; i < 6; i++) {
    const label = (await page.getByTestId('hire-step-label').innerText().catch(() => '')).trim();
    steps.push(label);
    const fork = page.getByTestId('hire-mode-fork');
    if (await fork.isVisible().catch(() => false)) await fork.check().catch(() => fork.click());
    if (await page.getByTestId('hire-confirm').isVisible().catch(() => false)) break;
    const next = page.getByTestId('hire-next');
    if (!(await next.isEnabled().catch(() => false))) {
      // Bindings: choose the first option of each required binding, or "Disable for now".
      for (const b of await wz.locator('[data-testid^="hire-binding-"]').all()) {
        await b.click().catch(() => {}); await wait(400);
        const opt = page.getByRole('option').filter({ hasNotText: /^Choose$/ }).first();
        if (await opt.count()) await opt.click();
        await wait(300);
      }
    }
    await next.click({ timeout: 10000 });
    await wait(1000);
  }
  info('wizard steps', steps);
  const review = await wz.innerText();
  await expect('the review says Fork', /Fork/.test(review), review.slice(0, 300));
  await shot('6-review', wz);
  await page.getByTestId('hire-confirm').click();
  const done = await page.getByTestId('hire-done').waitFor({ timeout: 60000 }).then(() => true, () => false);
  const dtxt = done ? await page.getByTestId('hire-done').innerText() : (await page.getByTestId('hire-error').innerText().catch(() => '')) || review.slice(0, 200);
  await expect('the fork completes', done, dtxt);
  if (!done) return;
  await page.getByTestId('hire-open-agent').click();
  await poll(() => page.url(), u => /\/agents\/[^/]+\/\d+/.test(u), 30000);
  const forkId = (page.url().match(/\/agents\/[^/]+\/(\d+)/) || [])[1];
  fixtures['fork (marketplace)'] = { kind: 'agent', id: forkId, from: listing };
  await wait(2500);
  const d = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${forkId}`);
  info('fork meta (API read)', { name: d.json?.name, is_forked: d.json?.is_forked, meta: JSON.stringify(d.json?.meta || {}).slice(0, 200) });
  const body = await page.locator('main').innerText().catch(() => '');
  await expect('the forked agent shows it was forked', /fork/i.test(body), (body.match(/.{0,60}fork.{0,60}/i) || ['no "fork" text'])[0]);
  await shot('6');
});

await step(7, 'Chat with the fork → a reply without error', async () => {
  const r = await testChat('Hello, who are you? Answer in one sentence.', null);
  await expect('the fork replies without an error', !!r?.done && !/error|failed|refused/i.test(r.text || ''), (r?.text || '').slice(0, 300));
});

await step(8, 'Viewer project → Agents: no Import entry, or it is disabled', async () => {
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, VIEWER_PID);
  await page.goto(`${BASE}/app/agents`, { timeout: 60000 });
  await poll(() => page.getByTestId('entity-card').first().isVisible().catch(() => false), Boolean, 40000, 1000);
  await wait(1500);
  await openPanel();
  const imp = page.getByTestId('agents-import-button');
  const shown = await imp.isVisible().catch(() => false);
  const enabled = shown && await imp.isEnabled().catch(() => false);
  const perms = await api('GET', `/auth/permissions/prompt_lib/${VIEWER_PID}`);
  const names = (Array.isArray(perms.json) ? perms.json : []).map(x => x.name || x);
  info('viewer holds import / create permission', { import: names.filter(n => /import/.test(n)), create: names.includes('models.applications.applications.create') });
  await expect('a Viewer has no usable Import', !shown || !enabled, `import button shown ${shown}, enabled ${enabled}`, { defect: 'D7' });
  await shot('8');
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});
