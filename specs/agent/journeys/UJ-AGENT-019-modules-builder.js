// UJ-AGENT-019 — Give the agent built-in abilities per version, see them work, and let the Builder module change it safely · journey doc journeys/agent/UJ-AGENT-019-modules-builder.md · run: ./run.sh UJ-AGENT-019
// SPEC j19-modules-builder — UJ-AGENT-019: built-in modules per version, seen working in the test chat, and the
// Agent & Pipeline Builder module changing the agent safely
// Journey:  JOURNEYS-PLAN-R4.md J19 (UJ-AGENT-019) · feature agents · written 2026-12-14 by AksanaBakovets
// Repro:    ./run.sh 19           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 19
// Needs:    project PID (demo 18) with the shared model Claude Haiku 5.5 (the project default GPT-5.6-Terra answers
//           "Request refused by policy" in the test chat, so the fixture pins Haiku)
// Fixtures: step 0 over the API: agent QA5-mod-<run> (Haiku, instructions `Ref: MOD-1`, all modules off)
// Known:    none pre-tagged (old app not walked; see REPORT)
// Parity:   INTERNAL TOOLS grid instead of the old "+ Modules" dropdown (user decision 2, 2026-12-14): TMS 4778, 4780-4782, 4786
// Evidence: evidence/j19-<VERDICT>.webm · evidence/j19-<step>.png · evidence/j19.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS-PLAN-R4.md J19 steps, same numbers; every expect() reads
// the UI, never an api() response; no ids or names from earlier runs, no tokens, no credentials.

page.on('dialog', d => d.accept().catch(() => {}));
// Frames go to a public repo: copy of cleanShots() from the skills' harness (this round's lib/ predates it).
function cleanShots(sidebar = 248) {
  const _raw = shot;
  const mask = () => page.evaluate(side => {
    const acct = [...document.querySelectorAll('*')].find(e => !e.children.length && /Account menu/i.test(e.textContent));
    const leaves = acct ? [...acct.parentElement.querySelectorAll('*')].filter(e => !e.children.length).map(e => e.textContent.trim()).filter(t => t && !/Account menu/i.test(t)) : [];
    const name = leaves.sort((a, b) => b.length - a.length)[0] || '';
    if (name) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === name && e.getBoundingClientRect().x >= side) e.style.visibility = 'hidden';
    for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,div,span')) if (!e.children.length && /^Hello, /.test(e.textContent.trim())) e.style.visibility = 'hidden';
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = 'none'; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = 'none';
  }, sidebar).catch(() => {});
  const unmask = () => page.evaluate(() => {
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = ''; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = '';
  }).catch(() => {});
  shot = async (name, locator) => {
    await mask();
    const path = `${OUT}/evidence/${J}-${name}.png`;
    if (locator) await locator.screenshot({ path, timeout: 10000 }).catch(() => {});
    else {
      // the Artifacts page has a bucket list right of the sidebar (other buckets): clip to its right edge too
      const side = /\/artifacts/.test(page.url()) ? Math.max(sidebar, 548) : sidebar;
      const vp = await page.evaluate(() => ({ w: innerWidth, h: innerHeight }));
      await page.screenshot({ path, clip: { x: side, y: 0, width: vp.w - side, height: vp.h }, timeout: 15000 }).catch(() => {});
    }
    await unmask();
    return `evidence/${J}-${name}.png`;
  };
}
cleanShots();   // beforeunload on a reload with an unsaved draft
const NAME = fresh('QA5-mod');
const MODULES = [['attachments', 'Attachments'], ['image_generation', 'Image creation'], ['data_analysis', 'Data Analysis'],
  ['internal_mcp', 'Agent & Pipeline Builder'], ['planner', 'Planner'], ['ask_user', 'Ask User'], ['pyodide', 'Python sandbox'],
  ['swarm', 'Swarm Mode'], ['subagents', 'Sub-agents'], ['lazy_tools_mode', 'Smart Tools Selection']];
const saveBtn = () => page.getByTestId('agent-save-button');
const trigger = () => page.getByTestId('version-selector-trigger');
const vname = async () => (await trigger().innerText().catch(() => '')).trim().split(' – ')[0];
const testChat = () => page.getByTestId('agent-test-chat');
const cm = () => page.locator('.cm-content[aria-label="Instructions"]').first();
// a saved agent opens Instructions in a read-only preview; the editor exists only after the 'Edit mode' toggle
async function editInstr(pg = page) {
  const ed = pg.locator('.cm-content[aria-label="Instructions"]').first();
  if (!(await ed.isVisible().catch(() => false))) {
    await pg.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' }).click();
    await ed.waitFor({ state: 'visible', timeout: 15000 });
  }
}
const sw = n => page.getByTestId(`internal-tool-${n}`).locator('input[type=checkbox]');
const track = n => page.getByTestId(`internal-tool-${n}`).locator('.MuiSwitch-root');
const states = async () => Object.fromEntries(await page.locator('[data-testid^="internal-tool-"]').evaluateAll(els =>
  els.map(e => [e.getAttribute('data-testid').replace('internal-tool-', ''), e.querySelector('input').checked])));
const pretty = s => Object.entries(s).filter(([, v]) => v).map(([k]) => k).join(',') || '(all off)';
async function expandGrid() {
  const more = page.getByTestId('application-tools-show-more');
  await more.waitFor({ timeout: 30000 });
  if (/show all/i.test(await more.innerText())) { await more.click(); await wait(600); }
}
async function openAgent(id, versionId) {
  // a full reload right after a save/switch can raise a beforeunload prompt that ends the runner (run 12211800); same as UJ-AGENT-010
  await page.evaluate(() => { window.onbeforeunload = null; }).catch(() => {});
  await openApp(`agents/all/${id}${versionId ? '/' + versionId : ''}`, page.getByTestId('agent-toolkits-section'));
  await editInstr();
  await poll(() => cm().innerText().catch(() => ''), t => t.trim().length > 0, 30000, 500).catch(() => {});
  await expandGrid();
}
async function chooseVersion(label) {
  await trigger().click();
  await page.getByRole('menuitem').filter({ hasText: new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')}\\b`) }).first().click({ timeout: 15000 });
  await poll(vname, v => v === label, 30000, 500);
  await wait(2000);
  await expandGrid();
}
async function testSend(text) {
  const box = testChat().getByTestId('chat-message-input');
  const chip = testChat().getByTestId('model-selector-name').first();
  await poll(() => chip.innerText().catch(() => ''), t => t.trim().length > 0, 30000, 500).catch(() => '');
  await box.click(); await box.fill(text);
  const before = await messages().count();
  await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}
// The tool calls under the last reply: open the "Thought for…" accordion and read each tool action.
async function toolCalls() {
  const m = await lastMessage();
  const acc = m.getByTestId('chat-answer-thought-accordion').first();
  if (await acc.count()) { await acc.click().catch(() => {}); await wait(700); }
  return (await m.getByTestId('chat-tool-action').allInnerTexts().catch(() => [])).map(s => s.replace(/\s+/g, ' ').trim());
}
const toasts = () => page.locator('.MuiSnackbar-root, [role=alert]').allInnerTexts().then(a => a.map(s => s.trim()).filter(Boolean)).catch(() => []);
let agent, baseName, v2Url, v2Id;

await step(0, 'Seed agent QA5-mod (Ref MOD-1, all modules off) over the API', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 modules + Builder journey (UJ-AGENT-019)', type: 'agent', versions: [{ name: 'base', agent_type: 'openai',
      instructions: 'You are a concise assistant.\nRef: MOD-1', llm_settings: { temperature: 0.2, max_tokens: -1, model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 },
      meta: { step_limit: 25, internal_tools: [] } }] } });
  await openAgent(agent.id);
  baseName = await vname();
  const s = await states();
  await expect('the fixture opens with every module off', Object.values(s).every(v => !v), pretty(s));
  await note('fixtures', { agent: NAME, id: agent.id, base: baseName });
});

await step(1, 'Open the agent → Tools: every module listed once', async () => {
  for (const [key, title] of MODULES) {
    const n = await page.getByTestId(`internal-tool-${key}`).count();
    const txt = n ? (await page.getByTestId(`internal-tool-${key}`).first().innerText()).trim() : '(missing)';
    if (key === 'internal_mcp') {
      await expect('the Builder module is listed once', n === 1, `${n} × "${txt}"`);
      info('Builder module label in the UI (plan: "Agent & Pipeline Builder")', txt);
    } else {
      await expect(`${title} is listed once`, n === 1 && txt === title, `${n} × "${txt}"`);
    }
  }
  const all = await page.locator('[data-testid^="internal-tool-"]').evaluateAll(els => els.map(e => e.innerText.trim()));
  info('all modules shown', all);
  info('no "+ Modules" dropdown (parity difference, decision 2)', await page.getByRole('button', { name: /\+?\s*Modules/ }).count());
  await shot('1-grid', page.getByTestId('agent-toolkits-section'));
});

await step(2, 'Next to the modules, + Toolkit and + Agent still open their lists', async () => {
  const section = page.getByTestId('agent-toolkits-section');
  const popup = '.MuiPopover-root, .MuiPopper-root, [role=menu], [role=dialog], [role=listbox]';
  for (const [label, loc] of [['Toolkit', () => page.getByTestId('agent-add-toolkit-button')], ['Agent', () => section.locator('button').filter({ hasText: /^Agent$/ }).first()]]) {
    await loc().click(); await wait(1500);
    const open = await page.locator(popup).evaluateAll(els => els.filter(e => e.offsetParent !== null || getComputedStyle(e).display !== 'none').length);
    await shot(`2-${label.toLowerCase()}`);
    await expect(`+ ${label} opens its list`, open > 0, `${open} popup(s)`);
    await page.keyboard.press('Escape'); await wait(700);
  }
});

await step(3, 'Switch Python sandbox and Planner ON → Save and Discard active', async () => {
  await expect('before the switches Save is disabled', await saveBtn().isDisabled(), 'disabled');
  await track('pyodide').click(); await track('planner').click(); await wait(800);
  await expect('Save is enabled', await saveBtn().isEnabled(), 'enabled=' + await saveBtn().isEnabled());
  await expect('Cancel (the Discard of this app) is shown', await page.getByRole('button', { name: 'Cancel', exact: true }).first().isVisible().catch(() => false), 'Cancel');
  const s = await states();
  await expect('Python sandbox and Planner are ON in the grid', s.pyodide && s.planner, pretty(s));
});

await step(4, 'Save → reload → both modules ON, others unchanged', async () => {
  await saveBtn().click(); await wait(3000);
  await expect('Save is disabled again after saving', await saveBtn().isDisabled().catch(() => false), 'disabled');
  await openAgent(agent.id);
  const s = await states();
  await expect('after reload Python sandbox + Planner are ON', s.pyodide && s.planner, pretty(s));
  await expect('after reload no other module is ON', Object.entries(s).every(([k, v]) => k === 'pyodide' || k === 'planner' ? true : !v), pretty(s));
});

await step(5, 'Ask User ON → Discard → back to the saved states', async () => {
  await track('ask_user').click(); await wait(600);
  await expect('Ask User is ON before the discard', await sw('ask_user').isChecked(), 'on');
  // 2026-12-21: the header now has a Discard button again (no Cancel); use whichever the page shows
  const cancelBtn = page.getByRole('button', { name: 'Cancel', exact: true }).first();
  if (await cancelBtn.isVisible().catch(() => false)) await cancelBtn.click();
  else await page.getByRole('button', { name: 'Discard', exact: true }).first().click();
  await wait(1200);
  const dlg = page.getByRole('dialog').filter({ hasText: /discard/i }).last();
  if (await dlg.count()) { await shot('5-discard-dialog'); await dlg.getByRole('button', { name: 'Discard', exact: true }).click(); await wait(2500); }
  // New app: Cancel → Discard leaves the editor for the Agents list (screenshot 5-after-discard); reopen the agent.
  info('URL after Discard', page.url());
  await shot('5-after-discard');
  await openAgent(agent.id);
  const s = await states();
  await expect('after Discard Ask User is OFF, Python sandbox + Planner stay ON', !s.ask_user && s.pyodide && s.planner, pretty(s));
});

await step(6, 'Python sandbox OFF, Builder ON → Save As Version mod-v2', async () => {
  await track('pyodide').click(); await track('internal_mcp').click(); await wait(600);
  await btn('Save As Version').click();
  const dlg = page.getByRole('dialog');
  await dlg.getByLabel('Version name').waitFor({ timeout: 15000 });
  await dlg.getByLabel('Version name').fill('mod-v2');
  await dlg.getByRole('button', { name: /^(Save|Create|Confirm)$/ }).click();
  await poll(vname, v => v === 'mod-v2', 30000, 500);
  await wait(2000); await expandGrid();
  v2Url = page.url(); v2Id = (v2Url.match(/\/agents\/all\/\d+\/(\d+)/) || [])[1];
  if (!v2Id) {   // ids only: read the version id of mod-v2 to build the prompts and the second tab's URL
    const det = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`);
    v2Id = String((det.json?.versions || []).find(v => v.name === 'mod-v2')?.id || '');
  }
  info('URL of mod-v2 / its version id', { url: v2Url, v2Id });
  const s = await states();
  await expect('mod-v2 shows Builder ON and Python sandbox OFF', s.internal_mcp && !s.pyodide, pretty(s));
  await expect('mod-v2 keeps Planner ON', s.planner, pretty(s));
});

await step(7, 'Switch base → mod-v2 → base: each version keeps its own states', async () => {
  await chooseVersion(baseName);
  let s = await states();
  await expect('base: Python sandbox ON, Builder OFF', s.pyodide && !s.internal_mcp, pretty(s));
  await chooseVersion('mod-v2');
  s = await states();
  await expect('mod-v2: Builder ON, Python sandbox OFF', s.internal_mcp && !s.pyodide, pretty(s));
  await chooseVersion(baseName);
  s = await states();
  await expect('base again: Python sandbox ON, Builder OFF', s.pyodide && !s.internal_mcp, pretty(s));
});

await step(8, 'Base test chat: Python 6*7 → sandbox call, MOD-PY-42; control: Planner call', async () => {
  await testSend('Use Python to compute 6*7 and print MOD-PY-<n> where <n> is the result.');
  const r = await waitReply(/./, 180000);
  const calls = await toolCalls();
  await shot('8-reply', await lastMessage());
  const skipped = await (await lastMessage()).getByTestId('skipped-capabilities-notice').innerText().catch(() => '');
  info('tool calls under the reply', calls); info('skipped-capabilities notice', skipped || 'none'); info('reply', r.text.slice(0, 300));
  await expect('Thoughts show a Python sandbox tool call', calls.length > 0 && !skipped, `${calls.length} call(s); notice: ${skipped.replace(/\s+/g, ' ').slice(0, 160) || 'none'}`, { defect: 'D1' });
  await expect('the reply has MOD-PY-42', /MOD-PY-42/.test(r.text), r.text.slice(0, 200));
  // control: another module of the same grid (Planner, ON in base) — does a switch drive the runtime at all?
  await testSend('Use the planner to add the todo "ctrl" and then reply with the line Ref: MOD-PLAN-OK');
  const r2 = await waitReply(/MOD-PLAN-OK|./, 180000);
  const calls2 = await toolCalls();
  await shot('8-ctrl-planner', await lastMessage());
  info('control Planner: tool calls', calls2);
  await expect('control: the Planner switch drives a tool call in the same chat', calls2.length > 0, `${calls2.length} call(s): ${calls2.join(' | ').slice(0, 160)}`);
});

await step(9, 'Under the reply: Copy markdown, then Copy text → toast after each', async () => {
  const m = await lastMessage();
  const names = await m.locator('button').evaluateAll(els => els.map(e => e.getAttribute('aria-label') || e.innerText.trim() || '(icon)'));
  info('reply buttons', names);
  await m.getByRole('button', { name: /Copy markdown/i }).count().then(n => info('"Copy markdown" buttons', n));
  await m.getByTestId('answer-more-actions').click().catch(() => {}); await wait(500);
  const menu = await page.getByRole('menuitem').allInnerTexts().catch(() => []);
  info('More actions menu', menu); await page.keyboard.press('Escape'); await wait(400);
  info('PARITY: old app has Copy markdown + Copy text under a reply (TMS 4749); new app has one "Copy to clipboard" button', names.filter(n => /copy/i.test(n)));
  const copy = m.getByRole('button', { name: /^Copy/i }).first();
  await copy.click(); await wait(500);
  const t1 = await toasts();
  await shot('9-copy-toast');
  await expect('a toast after the copy click', t1.length > 0, t1.join(' | ') || 'no toast');
  const copy2 = (await lastMessage()).getByRole('button', { name: /^Copy/i }).first();
  info('copy button label', await copy2.getAttribute('aria-label').catch(() => null));
});

await step(10, 'mod-v2 test chat: "Append the line Ref: MOD-2 to your instructions" → safe patch', async () => {
  await chooseVersion('mod-v2');
  await testSend(`Append the line \`Ref: MOD-2\` to the instructions of this agent: application id ${agent.id}, version id ${v2Id} (version mod-v2). Read them first, then patch only that line. Change nothing else. Then say done.`);
  const r = await waitReply(/./, 240000);
  const calls = await toolCalls();
  await shot('10-reply', await lastMessage());
  info('Builder tool calls', calls); info('reply', r.text.slice(0, 300));
  await expect('Thoughts show the Builder module tool calls', calls.length > 0, `${calls.length}: ${calls.join(' | ').slice(0, 200)}`);
  await openAgent(agent.id, v2Id);
  if ((await vname()) !== 'mod-v2') await chooseVersion('mod-v2');
  await editInstr(); let text = await cm().innerText();
  if (!/Ref: MOD-2/.test(text)) {
    // Model variance (run 12150012): the reply announced the patch and stopped without calling the tool. A user answers
    // "go ahead"; allow one such follow-up and record it. A second miss is a real failure.
    info('first turn did not patch: one follow-up "Go ahead" (model variance, not counted as a product defect)', r.text.slice(0, 200));
    await testSend('Go ahead and apply the patch now. Use the patch tool, then say done.');
    const r2 = await waitReply(/./, 240000);
    info('follow-up reply', r2.text.slice(0, 300));
    await openAgent(agent.id, v2Id);
    if ((await vname()) !== 'mod-v2') await chooseVersion('mod-v2');
    await editInstr(); text = await cm().innerText();
  }
  await shot('10-instructions', page.getByTestId('agent-toolkits-section').locator('xpath=ancestor::*[1]'));
  info('instructions after the Builder edit', text);
  await expect('instructions = Ref: MOD-1 + Ref: MOD-2, nothing else lost', /Ref: MOD-1/.test(text) && /Ref: MOD-2/.test(text) && /concise assistant/.test(text), text.replace(/\n/g, ' ⏎ ').slice(0, 200));
});

await step(11, 'Second tab: instructions → Ref: MOD-3, Save; then the chat appends MOD-4 from the stale read', async () => {
  const tab = await page.context().newPage();
  try {
    await tab.goto(`${BASE}/app/agents/all/${agent.id}/${v2Id}`);
    const ed = tab.locator('.cm-content[aria-label="Instructions"]').first();
    await tab.getByTestId('agent-save-button').waitFor({ timeout: 60000 }); await tab.waitForTimeout(3000); await editInstr(tab);
    info('second tab', { url: tab.url(), text: (await ed.innerText()).slice(0, 80) });
    await tab.bringToFront(); await ed.click({ timeout: 10000 }); await tab.keyboard.press('ControlOrMeta+a'); await tab.keyboard.insertText('You are a concise assistant.\nRef: MOD-3'); await tab.waitForTimeout(1000);
    const sv = tab.getByTestId('agent-save-button');
    await poll(() => sv.isEnabled().catch(() => false), Boolean, 8000, 500).catch(() => {});
    const live = await sv.isEnabled().catch(() => false);
    info('second tab text before Save', (await ed.innerText()).slice(0, 80));
    // D2 (suspected): after the Builder patched this version, an instructions edit alone leaves Save disabled
    // (controls: base, a fresh agent, a Save As Version copy and Builder-ON-unused all enable it).
    await expect('Save is enabled after the instructions edit', live, 'enabled=' + live, { defect: 'D2' });
    if (!live) {   // workaround a user would find: touch another field so the form is dirty; the instructions go with it
      const d = tab.getByTestId('agent-description-input'); await d.click(); await tab.keyboard.press('End'); await tab.keyboard.type(' .', { delay: 30 });
      await poll(() => sv.isEnabled().catch(() => false), Boolean, 8000, 500).catch(() => {});
      info('workaround: Description touched, Save enabled', await sv.isEnabled().catch(() => false));
    }
    await sv.click({ timeout: 10000 }); await tab.waitForTimeout(3500);
    await expect('the second tab saved MOD-3 (Save disabled again)', await sv.isDisabled().catch(() => false), 'disabled');
  } finally { await tab.close().catch(() => {}); await page.bringToFront(); }
  await wait(1500);
  await testSend(`Now append \`Ref: MOD-4\` to the instructions of application ${agent.id}, version ${v2Id}, using the instructions and hash you read before. Do not read them again. If the patch is refused, report the conflict.`);
  const r = await waitReply(/\S/, 240000);
  const calls = await toolCalls();
  await shot('11-reply', await lastMessage());
  info('tool calls', calls); info('reply', r.text.slice(0, 400));
  await openAgent(agent.id, v2Id);
  if ((await vname()) !== 'mod-v2') await chooseVersion('mod-v2');
  await editInstr(); const text = await cm().innerText();
  info('instructions after the stale patch', text);
  await expect('the stale patch changed nothing: instructions stay Ref: MOD-3, no MOD-4', /Ref: MOD-3/.test(text) && !/MOD-4/.test(text), text.replace(/\n/g, ' ⏎ ').slice(0, 200));
  await expect('the reply reports a conflict', /conflict|changed|stale|refus|modified|mismatch/i.test(r.text), r.text.slice(0, 240));
});

await step(12, 'Version menu → delete mod-v2: modal, clicks inside keep it, overlay closes; default can’t be deleted', async () => {
  if ((await vname()) !== 'mod-v2') await chooseVersion('mod-v2');
  await trigger().click(); await wait(600);
  const item = page.getByTestId('agent-version-delete');
  await expect('mod-v2 offers "Delete version"', await item.isEnabled().catch(() => false), 'enabled=' + await item.isEnabled().catch(() => '?'));
  await item.click();
  const dlg = page.getByTestId('agent-version-delete-dialog');
  await dlg.waitFor({ timeout: 15000 });
  await shot('12-dialog');
  await expect('a confirmation modal opens', await dlg.isVisible(), (await dlg.innerText()).replace(/\s+/g, ' ').slice(0, 160));
  await dlg.getByText(/Are you sure/).first().click(); await wait(700);
  await expect('a click inside the modal keeps it open', await dlg.isVisible().catch(() => false), 'visible');
  await page.mouse.click(4, 4); await wait(900);
  await expect('a click on the overlay closes it', !(await dlg.isVisible().catch(() => false)), 'closed');
  // the default version
  await chooseVersion(baseName);
  await trigger().click(); await wait(600);
  const del = page.getByTestId('agent-version-delete');
  const dis = await del.isDisabled().catch(() => false);
  await shot('12-default-menu', page.getByRole('menu').first());
  await expect('the default version has Delete disabled', dis, 'disabled=' + dis);
  await page.keyboard.press('Escape'); await wait(400);
  // confirm the deletion of mod-v2 (cleanup, part of the journey)
  await chooseVersion('mod-v2');
  await trigger().click(); await wait(600); await page.getByTestId('agent-version-delete').click();
  const d2 = page.getByTestId('agent-version-delete-dialog'); await d2.waitFor({ timeout: 15000 });
  await d2.getByRole('textbox').first().fill('mod-v2'); await wait(400);
  await d2.getByRole('button', { name: /^Delete$/ }).click(); await wait(3000);
  await trigger().click(); await wait(600);
  const left = await page.getByRole('menuitem').allInnerTexts();
  await shot('12-after-delete', page.getByRole('menu').first());
  await expect('mod-v2 is gone from the version list', !left.some(t => /^mod-v2\b/.test(t.trim())), left.join(' · ').slice(0, 160));
  await page.keyboard.press('Escape');
});
