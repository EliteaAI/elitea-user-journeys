// UJ-PIPELINE-008 — Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills · journey doc journeys/pipeline/UJ-PIPELINE-008-versions-selector.md · run: ./run.sh UJ-PIPELINE-008
// SPEC j8-versions-selector — Save versions of a pipeline, switch between them and use the version selector (UJ-PIPELINE-008)
// Journey:  UJ-PIPELINE-008 (J8) · feature pipelines · written 2026-12-15 by bhargavipatel22 · NG only (expectations = dev behaviour)
// Repro:    RUN_SESSION=pj8 RUN_PID=20 ./run.sh 8     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 8
// Needs:    a project where the QA user can create pipelines, agents and skills, and the model
//           global.anthropic.claude-haiku-5-5 (published in project 1). Dev walk and TMS table: work/J8/table.md.
// Fixtures: created in step 0 with fresh() names (API), versions made in the UI (Save As Version):
//             QA5-pj8-versions-<stamp>   pipeline, base (1 LLM node) + Production-v1, staging-v2, dev-test, feature/update-v1
//             QA5-pj8-agent-<stamp>      agent, base + v2          (only for ELITEA-3281)
//             qa5-pj8-skill-<stamp>      skill, base + v2          (only for ELITEA-3281)
//           later steps add: test-v2, v1_test, ver_to_delete (deleted), v2-qa-desc-<stamp>, v2-qa-name-<stamp>
// Cases:    steps follow work/J8/plan.md in order, one step per case: 1=0812 2=2002 3=2003 4=2063 5=3274 6=3275 7=3276
//           8=3277 9=3278 10=3279 11=3280 12=3281 13=0833 14=0834. No case was NOT RUN or BLOCKED.
//           3278 is PARTLY RUN: one account = one creator, so the "different creators" and the e-mail search are not run.
// Known:    D1 = #3789: the default version has no
//                pin icon or "Default version" tooltip, "Set as default" is a list item (not a row button), and the default
//                moves to the top of the list (dev keeps newest-first)
//           D2 = #3790: Save is enabled with no change, and no
//                "has been updated" notice appears after Save
//           D3 = elitea-ng/elitea-platform#900 (closed, reproduces): rows read "<name> – DD.MM.YYYY", the base row has no
//                date or creator, the search placeholder is "Search versions"
//           D4 = elitea-ng/elitea-platform#917 (closed, reproduces): the selectors of Agents, Pipelines and Skills differ in width
//           U1 = #3789 (user-call row 3): the "VERSION:" label before the selector is missing
//           U2 = minor difference, no bug (QA decision): the delete dialog asks to type the version name (dev: plain confirm)
// Evidence: evidence/j8-<VERDICT>.webm (whole journey) · evidence/j8-<step>.png (one per step) · evidence/j8.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = plan steps, every expect() reads the UI (text, control, row);
// the API only seeds fixtures. A known deviation is asserted as the dev behaviour and tagged { defect: 'Dn' }.

page.on('dialog', d => d.accept().catch(() => {}));   // unsaved-editor beforeunload when leaving a pipeline
const esc = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
const V = { v2: 'test-v2', v1t: 'v1_test', del: 'ver_to_delete', desc: `v2-qa-desc-${RUN}`, name: `v2-qa-name-${RUN}` };
const BASEVERS = ['Production-v1', 'staging-v2', 'dev-test', 'feature/update-v1'];   // created in this order in step 0
const NAMES = ['base', ...BASEVERS, V.v2, V.v1t, V.del, V.desc, V.name, 'v2'];
const TRIG = new RegExp('^(' + NAMES.map(esc).join('|') + ')( – .*)?$');
const trig = () => page.getByText(TRIG).first();
const vmenu = () => page.getByRole('menu').filter({ hasText: /Versions/i }).first();
const nodes = () => page.locator('.react-flow__node').count();
const edges = () => page.locator('.react-flow__edge').count();
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true });
const nm = r => r.label.replace(/ – \d\d\.\d\d\.\d{4}$/, '');
const curName = async () => ((await trig().innerText().catch(() => '')) || '').replace(/ – .*$/, '').trim();
const versionId = async () => { const x = page.getByTestId('pipeline-config-collapse-button'); if (await x.count() && /Expand/i.test(await x.first().getAttribute('aria-label').catch(() => ''))) { await x.first().click().catch(() => {}); await wait(1200); }   // re-run 1217: NG collapses the config panel (Information lives there)
  return (await page.getByText(/Version ID/i).first().locator('xpath=..').textContent().catch(() => '')).replace(/\D+/g, ' ').trim(); };

async function openVersions() {
  if (await vmenu().isVisible().catch(() => false)) return;
  await trig().click(); await vmenu().waitFor({ timeout: 15000 }); await wait(1800);   // wait for the fade-in
}
async function closeVersions() {
  await page.keyboard.press('Escape'); await wait(500);
  if (await vmenu().isVisible().catch(() => false)) { await page.getByText('General', { exact: false }).first().click().catch(() => {}); await wait(500); }
}
const readRows = () => vmenu().getByRole('menuitem').evaluateAll(els => els.filter(e => e.getAttribute('aria-label')).map(e => ({
  label: e.getAttribute('aria-label'), text: e.innerText.replace(/\n/g, ' | '), svgs: e.querySelectorAll('svg').length,
  check: !!e.querySelector('svg path[d^="M9 16.17"]'), bg: getComputedStyle(e).backgroundColor })));
async function switchTo(name) {
  await openVersions();
  await vmenu().getByRole('menuitem', { name: new RegExp('^' + esc(name) + '( – .*)?$') }).click();
  await poll(curName, n => n === name, 15000); await wait(3000);
}
async function saveAs(name) {
  const before = page.url();
  await page.getByRole('button', { name: 'Save As Version' }).click();
  const dlg = page.getByRole('dialog'); await dlg.waitFor({ timeout: 10000 });
  await dlg.getByRole('textbox').first().fill(name);
  await dlg.getByRole('button', { name: 'Save' }).click();
  await poll(async () => page.url() !== before && (await page.getByRole('dialog').count()) === 0, Boolean, 20000);
  await wait(2500);
}
async function addNode(type) {
  await page.getByRole('button', { name: 'Node' }).first().click();
  await page.getByRole('menuitem', { name: new RegExp('^' + type) }).click(); await wait(1500);
}
// Watch for notices that appear in the DOM (toasts vanish before a screenshot).
const watchNotices = () => page.evaluate(() => { window.__n = []; new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(n => { if (n.innerText) window.__n.push(n.innerText.slice(0, 120)); }))).observe(document.body, { childList: true, subtree: true }); });
const notices = () => page.evaluate(() => window.__n || []);
const openPipeline = (id, ready) => openApp(`pipelines/latest/${id}`, ready || page.getByRole('button', { name: 'Save As Version' }));
let pl, ag, sk;

await step(0, 'Seed fixtures (API) and the named versions (UI)', async () => {
  const yaml = `state:
  input:
    type: str
  messages:
    type: list
entry_point: Ask
nodes:
  - id: Ask
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fstring
        value: 'Reply with one word'
      task:
        type: variable
        value: input
    output: [messages]
    transition: END
`;
  pl = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-pj8-versions'), description: 'QA5 J8 version fixture', type: 'interface',
      versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] },
        llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] } });
  ag = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-pj8-agent'), description: 'QA5 J8 fixture', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are concise.' }] } });
  sk = await fixture('skill', { list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`, create: `/elitea_core/skills/prompt_lib/${PID}`,
    body: { name: fresh('qa5-pj8-skill'), description: 'Use when testing versions', versions: [{ name: 'base', instructions: 'Say hi', tags: [] }] } });
  await api('POST', `/elitea_core/skill/prompt_lib/${PID}/${sk.id}`, { name: 'v2', instructions: 'Say hello', tags: [] });
  await openPipeline(pl.id);
  for (const n of BASEVERS) await saveAs(n);           // each Save As Version is a UI step; they are the fixture here
  await openApp(`agents/latest/${ag.id}`, page.getByRole('button', { name: 'Save As Version' }));
  await saveAs('v2');
  await note('fixtures', fixtures);
});

await step(1, 'ELITEA-0812: Save as new version redirects to the new version', async () => {
  await openPipeline(pl.id);
  await expect('the page opens on the base version and the selector shows it', (await curName()) === 'base', await curName());
  const n0 = await nodes();
  await addNode('Printer');
  await expect('a node was added (Save becomes usable)', (await nodes()) === n0 + 1 && await saveBtn().isEnabled(), `${n0} -> ${await nodes()}`);
  await saveAs(V.v2);
  await expect('dialog closed, no error notice', (await page.getByRole('dialog').count()) === 0 && !(await page.getByRole('alert').allInnerTexts()).some(t => /error|fail/i.test(t)), page.url());
  await expect('redirected to the new version: selector shows test-v2', (await curName()) === V.v2, await curName());
  await expect('the page is functional: the added node is on the canvas', (await nodes()) === n0 + 1, String(await nodes()));
});

await step(2, 'ELITEA-2002: Create a pipeline version, switch back and forth', async () => {
  await switchTo('base');
  const n0 = await nodes();
  await addNode('LLM');
  await saveAs(V.v1t);
  await openVersions();
  const names = (await readRows()).map(nm);
  await expect('v1_test is listed in the version dropdown', names.includes(V.v1t), names.join(', '));
  await closeVersions();
  await switchTo('base');
  await expect('base keeps the original topology (no added node)', (await nodes()) === n0, `${n0} -> ${await nodes()}`);
  await switchTo(V.v1t);
  await expect('v1_test shows the added LLM node', (await nodes()) === n0 + 1, `${n0 + 1} expected, got ${await nodes()}`);
});

await step(3, 'ELITEA-2003: Delete a pipeline version', async () => {
  await saveAs(V.del);
  await expect('ver_to_delete is selected', (await curName()) === V.del, await curName());
  await openVersions();
  await vmenu().getByRole('menuitem', { name: 'Delete version' }).click(); await wait(1000);
  const dlg = page.getByRole('dialog');
  await expect('the delete dialog names the version', (await dlg.innerText()).includes(V.del), (await dlg.innerText()).slice(0, 160));
  const ask = await dlg.getByRole('textbox').count();
  await expect('the dialog asks only to confirm (dev: Cancel / Delete, no name to type)', ask === 0, `${ask} text field(s)`, { defect: 'U2' });
  if (ask) await dlg.getByRole('textbox').fill(V.del);
  await dlg.getByRole('button', { name: /^Delete$/ }).click(); await wait(4500);
  await openVersions();
  const names = (await readRows()).map(nm);
  await expect('ver_to_delete is gone from the dropdown', !names.includes(V.del), names.join(', '));
  await closeVersions();
  await expect('the page falls back to the default version (base)', (await curName()) === 'base', await curName());
});

await step(4, 'ELITEA-2063: Version dropdown and switch', async () => {
  await expect('a "VERSION:" label sits before the selector', (await page.getByText(/^VERSION:?$/i).count()) > 0, 'label count ' + await page.getByText(/^VERSION:?$/i).count(), { defect: 'U1' });
  await expect('the selector shows base', (await curName()) === 'base', await curName());
  const id0 = await versionId(), n0 = await nodes();
  await openVersions();
  const names = (await readRows()).map(nm);
  await expect('the dropdown lists every version', ['base', ...BASEVERS, V.v2, V.v1t].every(n => names.includes(n)), names.join(', '));
  await closeVersions();
  await switchTo(V.v2);
  await expect('selected version name appears in the selector', (await curName()) === V.v2, await curName());
  await expect('canvas shows the topology of test-v2 (one more node)', (await nodes()) === n0 + 1, `${n0} -> ${await nodes()}`);
  await expect('the Version ID in Information changes', (await versionId()) !== id0, `${id0} -> ${await versionId()}`);
  await switchTo('base');
  await expect('base restores the original topology and Version ID', (await nodes()) === n0 && (await versionId()) === id0, `${await nodes()} nodes, id ${await versionId()}`);
});

await step(5, 'ELITEA-3274: The selector opens and lists all versions', async () => {
  const errs0 = pageErrors.length;
  await openVersions();
  const rows = await readRows();
  await expect('the dropdown opens and lists all 7 versions', rows.length === 7, rows.map(nm).join(', '));
  await shot('5-dropdown', vmenu());
  await closeVersions();
  await expect('no JavaScript error was logged', pageErrors.length === errs0, pageErrors.slice(errs0).join(' | '));
});

await step(6, 'ELITEA-3275: Selected indicator (checkmark and row highlight)', async () => {
  await openVersions();
  let rows = await readRows(); let sel = rows.find(r => r.check);
  await expect('the selected row (base) shows a checkmark', sel && nm(sel) === 'base', sel ? nm(sel) : 'none');
  await expect('the selected row is highlighted', !!sel && sel.bg !== 'rgba(0, 0, 0, 0)', sel ? sel.bg : '');
  await closeVersions();
  await switchTo('Production-v1');
  await openVersions();
  rows = await readRows(); sel = rows.find(r => r.check);
  await expect('the new selection (Production-v1) has checkmark and highlight', sel && nm(sel) === 'Production-v1' && sel.bg !== 'rgba(0, 0, 0, 0)', sel ? `${nm(sel)} ${sel.bg}` : 'none');
  await expect('the previous version has no checkmark', rows.filter(r => r.check).length === 1 && !rows.find(r => nm(r) === 'base').check, rows.filter(r => r.check).map(nm).join(', '));
  await closeVersions();
});

await step(7, 'ELITEA-3276: Default version pin icon and tooltip', async () => {
  await openVersions();
  const rows = await readRows(); const def = rows.find(r => nm(r) === 'base');
  await expect('the default row (base, not selected) shows a pin icon', def.svgs - (def.check ? 1 : 0) > 0, `svg ${def.svgs}, text "${def.text}"`, { defect: 'D1' });
  await expect('the pin carries the tooltip "Default version"', (await page.getByLabel('Default version').count()) > 0, 'label count ' + await page.getByLabel('Default version').count(), { defect: 'D1' });
  const perRow = await vmenu().getByRole('menuitem', { name: /^staging-v2/ }).getByLabel('Set as default').count();
  await expect('every non-default row has its own "Set as default" control', perRow > 0, `${perRow} on the staging-v2 row`, { defect: 'D1' });
  await shot('7-default-row', vmenu());
  // set Production-v1 (selected) as the default: NG menu item + confirm dialog
  await vmenu().getByRole('menuitem', { name: 'Set as default' }).click(); await wait(1000);
  await page.getByRole('dialog').getByRole('button', { name: /Set as a default/ }).click(); await wait(3500);
  await openVersions();
  const r2 = await readRows(); const prod = r2.find(r => nm(r) === 'Production-v1');
  await expect('Production-v1 is marked as the default and still shows the checkmark (both indicators coexist)', /default/i.test(prod.text) && prod.check, prod.text + ' check=' + prod.check);
  await closeVersions();
  await switchTo('staging-v2');
  await openVersions();
  const r3 = await readRows(); const prod3 = r3.find(r => nm(r) === 'Production-v1');
  await expect('the default stays marked when another version is selected; the checkmark follows the selection', /default/i.test(prod3.text) && !prod3.check && r3.find(r => nm(r) === 'staging-v2').check, `${prod3.text} check=${prod3.check}`);
  await closeVersions();
});

await step(8, 'ELITEA-3277: Switching version updates the canvas topology', async () => {
  await switchTo('base');
  const nB = await nodes(), eB = await edges();
  await switchTo(V.v2);
  await expect('the selector shows the new version', (await curName()) === V.v2, await curName());
  await expect('the canvas has the extra node and its connections', (await nodes()) === nB + 1 && (await edges()) > eB, `nodes ${nB} -> ${await nodes()}, edges ${eB} -> ${await edges()}`);
  await expect('all nodes are rendered with labels', (await page.locator('.react-flow__node').allInnerTexts()).every(t => t.trim().length > 0), (await page.locator('.react-flow__node').allInnerTexts()).map(t => t.replace(/\n/g, ' ')).join(' | '));
  await switchTo('base');
  await expect('back on base the original topology returns', (await nodes()) === nB && (await edges()) === eB, `nodes ${await nodes()}, edges ${await edges()}`);
});

await step(9, 'ELITEA-3278: Version search by name (PARTLY RUN: one creator only)', async () => {
  const errs0 = pageErrors.length;
  await openVersions();
  const box = vmenu().getByRole('textbox');
  await expect('the search field is visible and says "Search by version or author"', (await box.getAttribute('placeholder')) === 'Search by version or author', await box.getAttribute('placeholder'), { defect: 'D3' });
  const q = async t => { await box.fill(t); await wait(700); return (await readRows()).map(nm); };
  const creator = ((await readRows()).map(r => r.text).find(t => t.includes(' · ')) || '').split(' · ')[0].split(' | ').pop().trim().split(/\s+/)[0].toLowerCase();
  const prod = await q('prod'), PROD = await q('PROD');
  await expect('"prod" finds only Production-v1, "PROD" does the same (case-insensitive)', prod.join() === 'Production-v1' && PROD.join() === 'Production-v1', `${prod} / ${PROD}`);
  const v = await q('v');
  await expect('"v" lists every version whose name contains v', ['Production-v1', 'staging-v2', 'feature/update-v1', V.v2, V.v1t].every(n => v.includes(n)), v.join(', '));
  const all = await q('');
  await expect('clearing the field returns every version', all.length === 7, all.join(', '));
  const byCreator = creator ? await q(creator) : [];
  await expect('the creator name finds the versions that account created', byCreator.length >= 6, `"${creator}" -> ${byCreator.join(', ')}`);
  const slash = await q('feature/update'), dash = await q('-');
  await expect('"feature/update" finds feature/update-v1', slash.join() === 'feature/update-v1', slash.join(', '));
  await expect('"-" finds the names with a hyphen', ['Production-v1', 'staging-v2', 'dev-test', 'feature/update-v1', V.v2].every(n => dash.includes(n)), dash.join(', '));
  info('"_" and "." matched through the creator e-mail in dev; not asserted', { under: (await q('_')).join(', '), dot: (await q('.')).join(', ') });
  const none = await q('nonexistent-xyz-123');
  await expect('an unknown text shows "No versions found"', none.length === 0 && /No versions found/i.test(await vmenu().innerText()), (await vmenu().innerText()).slice(0, 80));
  await shot('9-no-result', vmenu());
  await q('');
  await closeVersions();
  await expect('no JavaScript error was logged', pageErrors.length === errs0, pageErrors.slice(errs0).join(' | '));
});

await step(10, 'ELITEA-3279: Version metadata', async () => {
  await openVersions();
  const rows = await readRows();
  const dt = /[A-Z][a-z]{2} \d{1,2}, \d{4},? \d{1,2}:\d{2}/, by = /·\s*by\s+\S+/;
  for (const r of rows) await expect(`${nm(r)}: date and time in "Mon DD, YYYY, hh:mm" format`, dt.test(r.text), r.text, nm(r) === 'base' ? { defect: 'D3' } : {});
  for (const r of rows) await expect(`${nm(r)}: the creator is shown ("· by <creator>")`, by.test(r.text) || /·\s*\S+ \S+/.test(r.text), r.text, nm(r) === 'base' ? { defect: 'D3' } : {});
  await expect('the version name is shown without a "– DD.MM.YYYY" suffix', rows.every(r => !/ – \d\d\.\d\d\.\d{4}/.test(r.label)), rows.map(r => r.label).join(', '), { defect: 'D3' });
  await shot('10-rows', vmenu());
  await closeVersions();
});

await step(11, 'ELITEA-3280: Sorting by timestamp is kept during search', async () => {
  const exp = [V.v1t, V.v2, 'feature/update-v1', 'dev-test', 'staging-v2', 'Production-v1', 'base'];   // newest first, creation order reversed
  await openVersions();
  const box = vmenu().getByRole('textbox');
  const list = async () => (await readRows()).map(nm);
  const l0 = await list();
  await expect('the full list is newest first, base last (the default is not moved)', l0.join() === exp.join(), l0.join(', '), { defect: 'D1' });
  const rest = l => l.filter(n => n !== 'Production-v1');
  await expect('without the default, the rest is newest first', rest(l0).join() === rest(exp).join(), rest(l0).join(', '));
  await box.fill('v'); await wait(700);
  const l1 = await list();
  await expect('a search keeps the order of the matching versions ("v" also matches base through the creator name, as in dev)', rest(l1).join() === rest(exp).join(), l1.join(', '));
  await box.fill(''); await wait(700);
  const l2 = await list();
  await expect('after clearing the search the order is the same as before', l2.join() === l0.join(), l2.join(', '));
  await box.fill('-'); await wait(700);
  const l3 = await list();
  await expect('another search keeps the order too', rest(l3).join() === rest(exp.filter(n => /-/.test(n))).join(), l3.join(', '));
  await box.fill(''); await closeVersions();
});

await step(12, 'ELITEA-3281: The selector looks the same in Agents, Pipelines and Skills', async () => {
  const measure = async (key, route) => {
    await openApp(route, page.getByText(TRIG).first());
    await openVersions();
    const b = await vmenu().boundingBox();
    const m = await vmenu().evaluate(el => { const o = [...el.querySelectorAll('[role=menuitem]')].filter(e => e.getAttribute('aria-label')); const inp = el.querySelector('input');
      return { rowH: o[0] && Math.round(o[0].getBoundingClientRect().height), font: o[0] && getComputedStyle(o[0]).fontSize, ph: inp && inp.placeholder, hasSearch: !!inp }; });
    await shot(`12-${key}`, vmenu());
    await closeVersions();
    return { w: Math.round(b.width), ...m };
  };
  const a = await measure('agent', `agents/latest/${ag.id}`), p = await measure('pipeline', `pipelines/latest/${pl.id}`), s = await measure('skill', `skills/latest/${sk.id}`);
  info('measures', { agent: a, pipeline: p, skill: s });
  await expect('the dropdown has the same width in all three', a.w === p.w && p.w === s.w, `agent ${a.w}, pipeline ${p.w}, skill ${s.w}`, { defect: 'D4' });
  await expect('the row height is the same in all three', a.rowH === p.rowH && p.rowH === s.rowH, `${a.rowH} / ${p.rowH} / ${s.rowH}`, { defect: 'D4' });
  await expect('the font size is the same in all three', a.font === p.font && p.font === s.font, `${a.font} / ${p.font} / ${s.font}`);
  await expect('all three have a search field with the same placeholder', a.hasSearch && p.hasSearch && s.hasSearch && a.ph === p.ph && p.ph === s.ph, `${a.ph} / ${p.ph} / ${s.ph}`);
});

for (const [no, id, what, label, field, val] of [[13, '0833', 'description', V.desc, /^Description/, 'Updated pipeline description v2'], [14, '0834', 'name', V.name, /^Name/, `Updated name ${RUN}`]]) {
  await step(no, `ELITEA-${id}: Edit the ${what} in a non-latest version`, async () => {
    await openPipeline(pl.id);
    await saveAs(label);
    await expect(`the new version ${label} opens`, (await curName()) === label, await curName());
    const box = () => page.getByRole('textbox', { name: field }).first();
    await expect('Save is disabled while nothing is changed', await saveBtn().isDisabled(), 'disabled=' + await saveBtn().isDisabled(), { defect: 'D2' });
    await box().fill(val);
    await watchNotices();
    await saveBtn().click(); await wait(2500);
    const n = await notices();
    await expect('a success notice appears', n.some(t => /has been updated|updated successfully|saved successfully|successfully/i.test(t)), n.join(' | ').slice(0, 200), { defect: 'D2' });
    await expect('Save shows the saved state (disabled again)', await saveBtn().isDisabled(), 'disabled=' + await saveBtn().isDisabled(), { defect: 'D2' });
    await page.reload(); await box().waitFor({ timeout: 30000 }); await wait(3000);
    await expect(`the edited ${what} persists in this version after a reload`, (await box().inputValue()) === val, await box().inputValue());
    await switchTo('base');
    await expect(`the ${what} is updated in the other versions (base)`, (await box().inputValue()) === val, await box().inputValue());
  });
}
