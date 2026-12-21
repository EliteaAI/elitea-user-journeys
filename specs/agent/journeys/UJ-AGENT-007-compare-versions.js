// UJ-AGENT-007 — Review changes: compare versions side by side, fix one in place, check a fork against its public original · journey doc journeys/agent/UJ-AGENT-007-compare-versions.md · run: ./run.sh UJ-AGENT-007
// SPEC j7-compare-versions — UJ-AGENT-007: compare versions side by side, fix one, check a fork against its public original
// Journey:  JOURNEYS.md J7 (UJ-AGENT-007) · feature agents · written 2026-12-09 by AksanaBakovets
// Repro:    ./run.sh 7            (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) with an artifact toolkit; Viewer project VIEWER_PID (demo 21) with an agent that has 2+ versions
// Fixtures: step 0 over the API, fresh() names: QA5-cmp-solo-<run> (1 version), QA5-cmp-sub-<run>, QA5-cmp-<run> (base, v2, v3)
// Decision D-A (user 2026-12-09): the new Compare is a read-only port. No Sub-agents tab, no Save, no unsaved-changes
//           guard, no "Compare to public version", Compare shown to a Viewer = parity differences: the spec asserts
//           the new behaviour and REPORT.md names old vs new.
// Known:    D12 step 5 — a version's toolkit is labelled "agent" (compareVersions.ts:57-59 reads the relation's entity_type)
//           D11 step 12 — Publish is offered to a Viewer without models.applications.publish.post (EntityLifecycleControls.tsx:112)
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const VIEWER_PID = '21';
const BASE_REF = `CMP-BASE-1-${RUN}`, FIX_REF = `CMP-BASE-9-${RUN}`, V2_REF = `CMP-V2-2-${RUN}`, V3_REF = `CMP-V3-3-${RUN}`;
const BULLETS = 'Always answer in bullet points.';
const FIRST = 'You are a helpful assistant for version comparison.';
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`, createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
let solo, sub, cmp, baseVid, v2Vid, v3Vid, toolkitId, toolkitName;

const modal = () => page.getByTestId('compare-versions-modal');
const tab = name => modal().getByRole('tab', { name, exact: true });
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const instrEd = () => page.locator('.cm-content[aria-label="Instructions"]').first();
// A saved agent opens Instructions in a read-only preview; the code editor exists only after "Edit mode".
const instrPreview = () => page.getByTestId('agent-instructions-preview');
const instrReady = () => instrEd().or(instrPreview()).first();
const editInstr = async () => { if (!(await instrEd().isVisible())) { await page.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' }).click(); await instrEd().waitFor({ state: 'visible' }); } };
// Marked (tinted) word segments inside one diff pane: spans with a background colour.
const marked = pane => pane.evaluate(el => [...el.querySelectorAll('span')]
  .filter(s => { const bg = getComputedStyle(s).backgroundColor; return bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent'; })
  .map(s => s.textContent).join(' | '));
const panes = () => modal().getByTestId('text-diff-modified');

// The menu fades in: wait until it and its ancestors are fully opaque, so a screenshot shows it.
async function openMenu() {
  await lifecycle().click();
  const m = page.locator('[role=menu]').last();
  await m.waitFor({ timeout: 10000 }).catch(() => {});
  await poll(() => m.evaluate(el => { let o = 1; for (let n = el; n && n !== document.body; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return o; }).catch(() => 0), o => o === 1, 10000, 300);
  await wait(400);
  return m;
}
async function closeMenu() { await page.keyboard.press('Escape'); await wait(500); }
// Picker → Compare with <name> → Compare. Assumes the modal shows the picker.
async function compareWith(name) {
  const combo = modal().getByRole('combobox').first();
  await combo.click(); await wait(600);
  await page.getByRole('option', { name, exact: true }).click();
  await wait(400);
  await btn('Compare', modal()).click();
  await tab('Instructions').waitFor({ timeout: 20000 });
  await wait(1200);
}
async function mkVersion(appId, base, name, instructions, extra = {}) {
  const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${appId}`, { ...base, id: undefined, name, instructions, ...extra });
  if (r.status >= 300) throw new Error(`version ${name}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
  return String(r.json.id);
}

await step(0, 'Seed fixtures (API)', async () => {
  const tk = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`);
  const tkRow = (tk.json?.rows || []).find(r => r.type === 'artifact');
  toolkitId = tkRow?.id; toolkitName = tkRow?.name;
  info('artifact toolkit', toolkitId ? `${toolkitId} ${toolkitName}` : 'none');
  const mk = (name, instructions, extra = {}) => fixture('agent', { list: listUrl, create: createUrl,
    body: { name, description: 'QA5 compare-versions parity fixture', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, ...extra }] } });
  solo = await mk(fresh('QA5-cmp-solo'), 'Single-version fixture. Ref: CMP-SOLO-1');
  sub = await mk(fresh('QA5-cmp-sub'), 'You are a sub-agent for comparison. Ref: CMP-SUB-1');
  cmp = await mk(fresh('QA5-cmp'), `${FIRST}\nAlways end every answer with: Ref: ${BASE_REF}`,
    { welcome_message: 'Hi v1', conversation_starters: ['Start A', 'Start B'] });
  const bd = cmp.version_details || {};
  baseVid = String(bd.id || fixtures[cmp.name].versions[0].id);
  v2Vid = await mkVersion(cmp.id, bd, 'v2', `${FIRST}\n${BULLETS}\nAlways end every answer with: Ref: ${V2_REF}`,
    { welcome_message: 'Hello v2', conversation_starters: ['Start A2', 'Start B'] });
  if (toolkitId) {
    const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkitId}`, { entity_version_id: Number(v2Vid), entity_id: Number(cmp.id), entity_type: 'agent', has_relation: true, selected_tools: ['list_files'] });
    info('v2 + artifact toolkit', `HTTP ${r.status}`);
  }
  const sv = String(sub.version_details?.id || fixtures[sub.name].versions[0].id);
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${sub.id}/${sv}`, { application_id: Number(cmp.id), version_id: Number(v2Vid), has_relation: true });
  info('v2 + sub-agent', `HTTP ${rel.status}`);
  v3Vid = await mkVersion(cmp.id, bd, 'v3', `${FIRST} v3.\nAlways end every answer with: Ref: ${V3_REF}`, { welcome_message: 'Hey v3' });
  fixtures[cmp.name].versions = [{ name: 'base', id: baseVid }, { name: 'v2', id: v2Vid }, { name: 'v3', id: v3Vid }];
  await note('fixtures', fixtures);
});

await step(1, 'One-version agent: no Compare versions', async () => {
  await openApp(`agents/all/${solo.id}`, lifecycle());
  await wait(1500);
  await expect('no compare icon on a one-version agent', (await page.getByTestId('compare-versions-button').count()) === 0,
    `compare-versions-button count ${await page.getByTestId('compare-versions-button').count()}`);
  const m = await openMenu();
  const items = await m.getByRole('menuitem').allInnerTexts();
  await expect('the ⋮ menu has no "Compare versions"', !items.some(t => /Compare versions/i.test(t)), items.join(' · '));
  await shot('1-menu');
  await closeMenu();
});

await step(2, 'Three-version agent: ⋮ → Compare versions → Compare with v2', async () => {
  await openApp(`agents/all/${cmp.id}`, lifecycle());
  await wait(1500);
  const m = await openMenu();
  const item = page.getByTestId('agent-compare-versions-menuitem');
  await expect('the ⋮ menu offers "Compare versions"', await item.isVisible().catch(() => false), (await m.getByRole('menuitem').allInnerTexts()).join(' · '));
  await item.click();
  await modal().waitFor({ timeout: 15000 });
  const picker = await modal().innerText();
  info('picker text', picker.slice(0, 300));
  await expect('the picker shows Base version and Compare with', /Base version/.test(picker) && /Compare with/.test(picker), picker.slice(0, 200));
  await compareWith('v2');
  const txt = await modal().innerText();
  await expect('the result names both versions (base / v2)', /\bbase\b/i.test(txt) && /\bv2\b/.test(txt), txt.slice(0, 300));
  await expect('D-A: the result has no per-column Save button (read-only port)', (await modal().getByRole('button', { name: /^Save/ }).count()) === 0,
    (await modal().getByRole('button').allInnerTexts()).join(' · '));
});

await step(3, 'Instructions: the added line and the changed marker are marked, the shared first line is not', async () => {
  await tab('Instructions').click(); await wait(800);
  const n = await panes().count();
  await expect('two Instructions panes', n >= 2, `text-diff-modified count ${n}`);
  const right = await marked(panes().nth(1));
  const left = await marked(panes().nth(0));
  info('marked segments', { base: left, v2: right });
  await expect('v2 marks the added "bullet points" line', /bullet/i.test(right), right);
  await expect('v2 marks its changed Ref marker', /V2/.test(right), right);
  await expect('base marks its own Ref marker as the difference', /BASE/.test(left), left);
  await expect('the shared first line is not marked', !/helpful assistant for version comparison/.test(right + left), right + ' || ' + left);
  await shot('3', modal());
});

await step(4, 'User Interaction: welcome messages and starters, differences marked', async () => {
  await tab('User Interaction').click(); await wait(800);
  const txt = await modal().innerText();
  await expect('both welcome messages shown', /Hi v1/.test(txt) && /Hello v2/.test(txt), txt.slice(0, 400));
  await expect('both starter lists shown', /Start A2/.test(txt) && /Start B/.test(txt), txt.slice(0, 400));
  const all = [];
  for (let i = 0; i < await panes().count(); i++) all.push(await marked(panes().nth(i)));
  await expect('the differing words are marked', all.some(s => /Hello|v2|A2/.test(s)), all.join(' || '));
  await shot('4', modal());
});

await step(5, 'Tools & Skills: v2 lists the toolkit and the sub-agent', async () => {
  await tab('Tools & Skills').click(); await wait(800);
  const txt = await modal().innerText();
  info('tools text', txt.slice(0, 600));
  await expect('v2 lists the sub-agent', txt.includes(sub.name), txt.slice(0, 400));
  if (toolkitId) {
    // The dialog shows the toolkit by name + a type label (no toolkit type), so match the seeded toolkit's name.
    await expect('v2 lists the artifact toolkit', txt.includes(toolkitName), txt.slice(0, 400));
    const label = await modal().getByText(toolkitName, { exact: true }).first().locator('..').innerText().catch(() => '');
    info('toolkit row', label);
    await expect('the toolkit is labelled as a toolkit, not as an agent', !/agent\s*$/i.test(label.trim()), label, { defect: 'D12' });
  }
  await shot('5', modal());
});

await step(6, 'D-A: no Sub-agents section (parity difference)', async () => {
  const tabs = await modal().getByRole('tab').allInnerTexts();
  await expect('D-A: the sections are Instructions / User Interaction / Tools & Skills only (no Sub-agents)',
    !tabs.some(t => /Sub-?agents/i.test(t)) && tabs.length === 3, tabs.join(' · '));
  await shot('6', modal());
});

await step(7, 'Change versions → Compare with v3', async () => {
  await btn('Change versions', modal()).click(); await wait(1000);
  await compareWith('v3');
  await tab('Instructions').click(); await wait(800);
  const txt = await modal().innerText();
  await expect('the right column now shows v3', txt.includes(V3_REF) && /\bv3\b/.test(txt), txt.slice(0, 400));
  await shot('7', modal());
});

await step(8, 'D-A: no editable field in the dialog → fix base in the editor instead (control)', async () => {
  const editable = await modal().locator('[contenteditable="true"], textarea, input:not([type=hidden])').count();
  await expect('D-A: the comparison panes are read-only (no editable field)', editable === 0, `editable fields ${editable}`);
  await btn('Close', modal()).click();
  await modal().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await expect('D-A: Close with nothing unsaved closes at once (no guard to answer)', !(await modal().isVisible().catch(() => false)), 'modal hidden');
  // Control: edit base in the editor, like a user would after reading the diff.
  await openApp(`agents/all/${cmp.id}`, instrReady());
  await editInstr();
  const sel = page.getByTestId('version-selector-trigger');
  info('version shown in the editor', (await sel.innerText().catch(() => '')).trim());
  await instrEd().click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.insertText(`${FIRST}\nAlways end every answer with: Ref: ${FIX_REF}`);
  await wait(600);
  const save = page.getByTestId('agent-save-button');
  await poll(() => save.isEnabled().catch(() => false), Boolean, 10000, 500);
  await save.click(); await wait(3000);
  const v = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${cmp.id}`);
  const vers = v.json?.version_details || {};
  info('saved version (API read)', { id: vers.id, name: vers.name, has_fix: String(vers.instructions || '').includes(FIX_REF) });
  await openApp(`agents/all/${cmp.id}`, instrReady());
  await editInstr();
  // CodeMirror mounts empty and fills a moment later: wait for content before reading it.
  const after = await poll(() => instrEd().innerText().catch(() => ''), t => t.includes(FIX_REF), 20000, 500) || await instrEd().innerText();
  await expect('after reload the base Instructions hold the fixed marker', after.includes(FIX_REF), after.slice(0, 300));
});

await step(9, 'Test the base version: reply carries the fixed marker', async () => {
  const chat = page.getByTestId('agent-test-chat');
  await chat.getByTestId('chat-message-input').first().waitFor({ timeout: 20000 });
  const box = chat.getByTestId('chat-message-input').first();
  await box.click(); await box.fill('Who are you?'); await box.press('Enter');
  const r = await waitReply(new RegExp(FIX_REF.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')), 150000);
  await expect('the reply ends with the fixed Ref marker', (r?.text || '').includes(FIX_REF), (r?.text || '').slice(-300));
});

await step(10, 'Close both ways: Cancel on the picker, X on the result', async () => {
  await page.getByTestId('compare-versions-button').click();
  await modal().waitFor({ timeout: 15000 });
  await btn('Cancel', modal()).click();
  await expect('Cancel on the picker closes the dialog', await modal().waitFor({ state: 'hidden', timeout: 8000 }).then(() => true, () => false), 'hidden');
  await page.getByTestId('compare-versions-button').click();
  await modal().waitFor({ timeout: 15000 });
  await compareWith('v2');
  await modal().getByRole('button', { name: 'Close' }).first().click();
  await expect('X on the result closes the dialog (no guard)', await modal().waitFor({ state: 'hidden', timeout: 8000 }).then(() => true, () => false), 'hidden');
  await shot('10');
});

await step(11, 'D-A: no "Compare to public version" item (parity difference)', async () => {
  const m = await openMenu();
  const items = await m.getByRole('menuitem').allInnerTexts();
  await expect('D-A: the ⋮ menu has no "Compare to public version"', !items.some(t => /public version/i.test(t)), items.join(' · '));
  await shot('11');
  await closeMenu();
  // A fork, if the project has one, is the place the old app offers it.
  const l = await api('GET', listUrl);
  const fork = (l.json?.rows || []).find(r => r.meta?.parent_entity_id || r.forked_from || /fork/i.test(JSON.stringify(r.meta || {})));
  if (fork) {
    await openApp(`agents/all/${fork.id}`, lifecycle());
    const fm = await openMenu();
    const fi = await fm.getByRole('menuitem').allInnerTexts();
    await expect('D-A: a fork has no "Compare to public version" either', !fi.some(t => /public version/i.test(t)), `${fork.name}: ${fi.join(' · ')}`);
    await shot('11-fork');
    await closeMenu();
  } else info('no fork in the project to check', 'skipped');
});

await step(12, 'Viewer project: an agent with 2+ versions → what Compare shows', async () => {
  const l = await api('GET', `/elitea_core/applications/prompt_lib/${VIEWER_PID}?limit=100`);
  const rows = l.json?.rows || [];
  info('viewer project agents', rows.length);
  let target;
  for (const r of rows.slice(0, 30)) {
    const d = await api('GET', `/elitea_core/application/prompt_lib/${VIEWER_PID}/${r.id}`);
    if ((d.json?.versions || []).length >= 2) { target = { id: r.id, name: r.name, versions: d.json.versions.length }; break; }
  }
  await expect('the Viewer project has an agent with 2+ versions', !!target, target || `${rows.length} agents checked`);
  if (!target) return;
  info('viewer agent', target);
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, VIEWER_PID);
  await page.goto(`${BASE}/app/agents/all/${target.id}`, { timeout: 60000 });
  await poll(() => lifecycle().isVisible().catch(() => false), Boolean, 40000, 1000);
  await wait(1500);
  const icon = await page.getByTestId('compare-versions-button').count();
  const m = await openMenu();
  const items = await m.getByRole('menuitem').allInnerTexts().catch(() => []);
  info('viewer ⋮ items', items.join(' · '));
  await shot('12-menu');
  await closeMenu();
  // D-A: the new code offers a read-only Compare to any reader; the old app hid it from a Viewer. Record what is seen.
  await expect('D-A: a Viewer is offered Compare (new behaviour: read-only compare for any reader)', icon > 0 || items.some(t => /Compare versions/i.test(t)),
    `icon ${icon}; menu: ${items.join(' · ')}`);
  // The Viewer role holds models.applications.fork.post (Fork is allowed) but not models.applications.publish.post.
  const perms = await api('GET', `/auth/permissions/prompt_lib/${VIEWER_PID}`);
  const names = (Array.isArray(perms.json) ? perms.json : []).map(x => x.name || x);
  info('viewer holds fork / publish permission', { fork: names.includes('models.applications.fork.post'), publish: names.includes('models.applications.publish.post') });
  const tb = await page.getByTestId('page-toolbar').getByRole('button').allInnerTexts().catch(() => []);
  info('viewer toolbar buttons', tb.filter(Boolean).join(' · '));
  await expect('a Viewer (no publish permission) is not offered Publish', !items.some(t => /^Publish$/i.test(t.trim())), items.join(' · '), { defect: 'D11' });
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});
