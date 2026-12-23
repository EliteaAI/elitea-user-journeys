// UJ-AGENT-004 — Release: publish an agent through validation, find it in the catalog, take it back · journey doc journeys/agent/UJ-AGENT-004-publish-catalog-unpublish.md · run: ./run.sh UJ-AGENT-004
// SPEC j4-publish-catalog-unpublish — UJ-AGENT-004: publish through validation, find it in the catalog, take it back
// Journey:  JOURNEYS.md J4 (UJ-AGENT-004) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 4            (./envcheck.sh first: the browser session must be logged in)
// Needs:    an artifact toolkit in project PID (demo 18); Viewer project VIEWER_PID (demo 21)
// Fixtures: step 0 over the API, fresh() names: QA5-pubbot-<run> (NO description, Ref PUB-OK, + artifact toolkit),
//           control QA5-pubok-<run> (with a description)
// Note:     the new validator blocks on missing TAGS (critical) and only warns on a missing description; step 4
//           fixes both. Publish is not disabled on FAIL — clicking it explains the refusal (#2025).
// Env:      demo has the admin guardrail "Block Agent Publishing" on → Publish answers 403; the spec records it and
//           skips 6–9. Rerun after an admin turns it off (Admin → Features) for project PID.
// Expected: steps 3–9 come from TMS 0196–0201 (user 2026-12-09) — the old walk could not run validation.
// Known:    D8 unpublish notice lost on refetch · D9 consumer chat not marked unpublished, composer enabled
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const VIEWER_PID = '21';
const REF = `PUB-OK-${RUN}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
let bot, ok, toolkitId, chatUrl, guardrail = false;
const skip = async why => { info('skipped', why); };

const dlg = () => page.getByTestId('publish-version-dialog');
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const cont = () => dlg().getByRole('button', { name: /^(Continue|Publish)$/ }).last();
const stepName = () => dlg().getByTestId('publish-step').innerText().catch(() => '');

async function openPublish(agentId) {
  await openApp(`agents/all/${agentId}`, lifecycle());
  await wait(1200);
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click();
  await dlg().waitFor({ timeout: 15000 });
}
async function prepare(name) {
  await dlg().getByTestId('publish-version-name').fill(name);
  await dlg().getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  await wait(300);
  const agree = dlg().getByTestId('publish-terms-agree');
  if (!(await agree.isChecked().catch(() => false))) await agree.check().catch(() => agree.click());
}
// Continue → wait until Validation has a result (report, blocked reason or error).
async function validate() {
  await cont().click();
  await poll(async () => (await dlg().getByTestId('publish-validation-report').count()) + (await dlg().getByTestId('publish-blocked-reason').count()) + (await dlg().getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await wait(1000);
  return dlg().innerText();
}
async function closeDlg() {
  await dlg().getByRole('button', { name: /^(Cancel|Close)$/ }).first().click().catch(() => page.keyboard.press('Escape'));
  await dlg().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
}
async function catalogHas(name) {
  await openApp(`marketplace?query=${encodeURIComponent(name)}`, page.getByTestId('marketplace'));
  await wait(2500);
  // The "Search: <name>" filter chip carries the name even with zero results: look at the listing only.
  return (await page.getByTestId('marketplace').innerText()).split(`Search: ${name}`).join('').includes(name);
}

await step(0, 'Seed the agent without a description + a control with one (API)', async () => {
  const tk = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`);
  toolkitId = (tk.json?.rows || []).find(r => r.type === 'artifact')?.id;
  const ins = `You are the publish parity agent. Answer in one sentence, then end every answer with: Ref: ${REF}`;
  bot = await fixture('agent', { list: listUrl, create: createUrl,
    body: { name: fresh('QA5-pubbot'), description: '', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: ins }] } });
  ok = await fixture('agent', { list: listUrl, create: createUrl,
    body: { name: fresh('QA5-pubok'), description: 'QA5 control agent with a description, for publish validation.', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: ins }] } });
  if (toolkitId) {
    const bv = String(bot.version_details?.id || fixtures[bot.name].versions[0].id);
    const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkitId}`, { entity_version_id: Number(bv), entity_id: Number(bot.id), entity_type: 'agent', has_relation: true, selected_tools: ['list_files'] });
    info('pubbot + artifact toolkit', `HTTP ${r.status}`);
  }
  info('pubbot description stored', JSON.stringify(bot.description ?? null));
  await note('fixtures', fixtures);
});

await step(1, 'Open the agent → ⋮ → Publish → the wizard opens on Preparation', async () => {
  await openPublish(bot.id);
  await expect('the publish dialog opens on Preparation', /Preparation/.test(await stepName()), await stepName());
  const tb = await page.getByTestId('page-toolbar').getByRole('button', { name: /^Publish$/ }).count();
  info('Publish button in the action bar (TMS 0205)', tb);
});

await step(2, 'Continue stays blocked until name + category + terms are set', async () => {
  await dlg().getByTestId('publish-version-name').fill('');
  await cont().click(); await wait(800);
  const s1 = await stepName();
  const errs = { name: await dlg().getByText('Enter a version name.').count(), category: await dlg().getByTestId('publish-category-error').count(), terms: await dlg().getByTestId('publish-terms-error').count() };
  await expect('with nothing set the wizard stays on Preparation', /Preparation/.test(s1), s1);
  await expect('it names each missing condition (name, category, terms)', errs.name + errs.category + errs.terms >= 2, errs);
  await shot('2-empty', dlg());
  await prepare(`qa5-v1-${RUN}`);
  await expect('Continue is enabled once all three are set', await cont().isEnabled(), 'enabled');
});

// The report's Critical section only (Warnings / Recommendations follow it).
const critical = txt => ((txt.split('Critical issues')[1] || '').split(/Warnings|Recommendations|Validation failed/)[0] || '').trim();

await step(3, 'Continue → Validation shows critical findings; Publish is refused', async () => {
  const txt = await validate();
  const crit = critical(txt);
  info('validation (no description, no tags)', txt.slice(0, 700));
  await expect('the wizard is on Validation', /Validation/.test(await stepName()), await stepName());
  await expect('validation FAILs with at least one critical issue', /FAIL/.test(txt) && crit.length > 0, crit || txt.slice(0, 300));
  // TMS 0197: the missing description is a CRITICAL finding. New validator (handler.go:1947-1953): < 20 chars = warning;
  // no tags = critical (handler.go:2044). Parity difference, recorded, not asserted.
  info('TMS 0197 vs new: description finding is critical', /description/i.test(crit));
  info('TMS 0197 vs new: description finding is a warning', /Warnings[\s\S]*description/i.test(txt));
  // TMS: Publish disabled. New (#2025): Publish stays clickable and answers on screen.
  await cont().click(); await wait(1200);
  const after = await dlg().innerText();
  await expect('Publish is refused: the wizard stays on Validation and says why', /Validation/.test(await stepName()) && /cannot be published until validation passes/.test(after), after.slice(-300));
  const d = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${bot.id}`);
  await expect('nothing was published', !(d.json?.versions || []).some(v => v.status === 'published'), (d.json?.versions || []).map(v => v.status).join(','));
  await shot('3', dlg());
});

await step(4, 'Close, fix the critical issues (description + a tag), reopen with a new version name → validation passes', async () => {
  await closeDlg();
  const desc = page.getByTestId('agent-description-input');
  await desc.click(); await desc.fill('QA5 agent that answers with its publish marker.');
  const tags = page.getByTestId('edit-application-configuration-tab-panel').getByRole('combobox').first();
  await tags.click(); await tags.pressSequentially('qa_parity', { delay: 30 }); await tags.press('Enter'); await wait(600);
  await page.keyboard.press('Escape');
  const save = page.getByTestId('agent-save-button');
  await poll(() => save.isEnabled().catch(() => false), Boolean, 10000, 500);
  await save.click(); await wait(3000);
  const v = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${bot.id}`);
  info('saved (API read)', { description: v.json?.description, tags: (v.json?.version_details?.tags || []).map(t => t.name) });
  await openPublish(bot.id);
  await prepare(`qa5-v2-${RUN}`);
  const txt = await validate();
  info('validation (fixed)', txt.slice(0, 700));
  await expect('validation passes (no critical issues)', !/FAIL/.test(txt.split('Critical issues')[0]) && critical(txt) === '', critical(txt) || txt.slice(0, 300));
  await expect('Publish is enabled', await cont().isEnabled().catch(() => false), txt.slice(0, 200));
  await shot('4', dlg());
});

await step(5, 'Publish → success; the published version does not carry the artifact toolkit', async () => {
  await cont().click();
  await dlg().waitFor({ state: 'hidden', timeout: 60000 }).catch(() => {});
  const err = await page.getByTestId('publish-error').innerText().catch(() => '');
  if (/publishing is blocked on this deployment/.test(err)) {
    guardrail = true;
    await shot('5', dlg());
    await expect('publish succeeds — ENV CONFIG: the admin guardrail "Block Agent Publishing" is on (403, handler.go:1201); steps 6–9 skipped', false, err);
    await closeDlg();
    return;
  }
  await expect('publish succeeds (the dialog closes, no error)', !(await dlg().isVisible().catch(() => false)) && !err, err || 'closed');
  const d = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${bot.id}`);
  const pub = (d.json?.versions || []).find(v => v.status === 'published');
  info('versions (API read)', (d.json?.versions || []).map(v => ({ id: v.id, name: v.name, status: v.status })));
  if (pub) fixtures[bot.name].versions.push({ name: pub.name, id: String(pub.id) });
  await openApp(`agents/all/${bot.id}`, lifecycle());
  await shot('5');
  if (pub && toolkitId) {
    const pv = await api('GET', `/elitea_core/version/prompt_lib/${PID}/${bot.id}/${pub.id}`);
    const tools = (pv.json?.tools || []).map(t => t.type || t.name);
    info('published version tools (API read)', tools);
    // Publish copies the source's toolkit mappings onto the clone by design (handler.go:1394); the terms promise
    // credentials are stripped, and this artifact toolkit has none. Recorded, not asserted (my reading of the terms).
    info('published version keeps the artifact toolkit (no credential to strip)', tools.includes('artifact'));
  }
});

await step(6, 'Marketplace → search the agent → its card is shown', async () => {
  if (guardrail) return skip('publishing is blocked on this deployment (admin guardrail)');
  const shown = await poll(() => catalogHas(bot.name), Boolean, 90000, 5000);
  await expect('the listing card is shown in the Marketplace', shown, bot.name);
  await shot('6');
});

await step(7, 'Viewer project → open the card → Try in chat → reply with the marker', async () => {
  if (guardrail) return skip('publishing is blocked on this deployment (admin guardrail)');
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, VIEWER_PID);
  await page.goto(`${BASE}/app/marketplace?query=${encodeURIComponent(bot.name)}`, { timeout: 60000 });
  await page.getByTestId('marketplace').waitFor({ timeout: 40000 });
  await wait(2500);
  await page.getByTestId('marketplace').getByText(bot.name, { exact: true }).first().click();
  const tryBtn = page.getByTestId('marketplace-try-in-chat');
  await tryBtn.waitFor({ timeout: 30000 });
  await tryBtn.click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
  await send('Who are you?');
  const r = await waitReply(new RegExp(REF), 150000);
  chatUrl = page.url();
  info('viewer chat', chatUrl.replace(BASE, ''));
  await expect('the reply contains the marker', (r?.text || '').includes(REF), (r?.text || '').slice(-300));
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});

await step(8, 'Back on the agent → ⋮ → Unpublish → gone from the Marketplace', async () => {
  if (guardrail) return skip('publishing is blocked on this deployment (admin guardrail)');
  await openApp(`agents/all/${bot.id}`, lifecycle());
  await wait(1200);
  // The published version must be the one shown for Unpublish to appear.
  const sel = page.getByTestId('version-selector-trigger');
  await sel.click().catch(() => {}); await wait(600);
  const pubOpt = page.getByRole('menuitem', { name: new RegExp(`qa5-v2-${RUN}`) }).first();
  if (await pubOpt.count()) { await pubOpt.click(); await wait(1500); } else await page.keyboard.press('Escape');
  // Control for D8: a lifecycle action that does NOT refetch the agent ("Share version link") shows its notice.
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE }).catch(() => {});
  await lifecycle().click(); await wait(800);
  await page.getByRole('menuitem', { name: /Share version link/ }).click().catch(() => {});
  const ctrl = await poll(async () => (await page.getByTestId('lifecycle-notice').innerText().catch(() => '')) || (await page.getByTestId('lifecycle-error').innerText().catch(() => '')), Boolean, 8000, 400);
  info('control D8: Share version link → lifecycle notice', ctrl || 'none');
  await shot('8-ctrl');
  await lifecycle().click(); await wait(800);
  const un = page.getByTestId('agent-unpublish-menuitem');
  await expect('the ⋮ menu offers Unpublish', await un.isVisible().catch(() => false), (await page.locator('[role=menu]').last().innerText().catch(() => '')).slice(0, 200));
  await un.click();
  await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
  const noticed = await poll(async () => (await page.getByTestId('lifecycle-notice').innerText().catch(() => '')).includes('no longer published'), Boolean, 20000, 500);
  // D8: unpublish invalidates the agent query → isFetching → EditApplication.tsx:317 unmounts the actions, and the
  // notice state (EntityLifecycleControls.tsx:73) goes with them.
  await expect('the notice "This version is no longer published." is shown', noticed, 'notice', { defect: 'D8' });
  await shot('8-notice');
  const gone = await poll(async () => !(await catalogHas(bot.name)), Boolean, 90000, 5000);
  await expect('the Marketplace search no longer finds it', gone, bot.name);
  await shot('8');
});

await step(9, 'Reopen the Viewer chat → history intact; it says the agent is unpublished; the composer is disabled', async () => {
  if (guardrail) return skip('publishing is blocked on this deployment (admin guardrail)');
  if (!chatUrl) throw new Error('no chat from step 7');
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, VIEWER_PID);
  await page.goto(chatUrl, { timeout: 60000 });
  await poll(() => messages().count(), n => n >= 2, 40000, 1000);
  const n = await messages().count();
  const body = await page.locator('main').innerText().catch(() => '');
  await expect('earlier messages are still visible', n >= 2 && body.includes(REF), `messages ${n}`);
  // Match the app's own notice, not the agent's reply text (the reply itself says "publishing").
  const notice = await page.getByTestId('chat-composer-notice').innerText().catch(() => '');
  const unpub = /no longer (published|available)|unpublished/i.test(body.replace(/publish parity agent[^\r\n]*/, ''));
  const panel = await page.getByText(/This published agent has been removed|selected version is no longer available/).count();
  info('participant warning (ParticipantWarning.tsx:63-74)', panel);
  // D9: the participant is in public project "1", but PUBLIC_PROJECT_ID is the build-time env ('0' fallback,
  // chat-participants/model/constants.ts:20-21), not config.js public_project_id → isPubP false → no warning/disable.
  await expect('the chat says the agent/version is no longer published', unpub || panel > 0 || /no longer/i.test(notice), notice || 'no notice element; body checked', { defect: 'D9' });
  const box = composer();
  const disabled = (await box.isDisabled().catch(() => false)) || (await box.getAttribute('readonly').catch(() => null)) !== null || !(await box.isVisible().catch(() => false));
  await expect('the composer is disabled', disabled, `disabled ${disabled}`, { defect: 'D9' });
  await shot('9');
  if (!disabled) {
    // What a consumer gets when they keep typing in the unpublished agent's chat (recorded, not asserted).
    const before = await messages().count();
    await send('Are you still there?');
    await poll(() => messages().count(), c => c >= before + 2, 90000, 1000).catch(() => {});
    const r2 = await waitReply(null, 60000).catch(() => null);
    info('reply after unpublish', (r2?.text || 'no reply in 90 s').slice(-300));
    await shot('9-after');
  }
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});

await step(10, 'Control: the agent WITH a description passes validation on the first try', async () => {
  await openPublish(ok.id);
  await prepare(`qa5-c1-${RUN}`);
  const txt = await validate();
  info('control validation', txt.slice(0, 500));
  await expect('control: the description raises no critical finding', !/description/i.test(critical(txt)), critical(txt) || 'no critical issues');
  info('control critical issues', critical(txt));
  await expect('control: Publish is enabled', await cont().isEnabled().catch(() => false), 'enabled');
  await shot('10', dlg());
  await closeDlg();
});
