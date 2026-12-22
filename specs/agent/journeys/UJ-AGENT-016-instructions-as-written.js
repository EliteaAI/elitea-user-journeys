// UJ-AGENT-016 — Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt · journey doc journeys/agent/UJ-AGENT-016-instructions-as-written.md · run: ./run.sh UJ-AGENT-016
// SPEC j16-instructions-as-written — UJ-AGENT-016: write instructions that run as written (Preview/Edit, "/" offers only working tools, frontmatter stays out of the prompt)
// Journey:  JOURNEYS-PLAN-R3.md J16 (UJ-AGENT-016) · feature agents · written 2026-12-11 by AksanaBakovets
// Repro:    ./run.sh 16           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) with a default chat model
// Fixtures: step 0 over the API: qa5-tk-ok-<run> (artifact toolkit, valid), qa5-tk-bad-<run> (jira toolkit, no credential).
//           MCP fixtures (qa5-mcp-ok / qa5-mcp-login) need a real MCP server + an OAuth one: NOT seeded, MCP is reported as info only.
// Known:    D1 (= J2 D1, #3423) — typing / in Instructions opens no list at all, so steps 3-4 cannot judge the working/misconfigured filter.
//           D17 — no Preview/Edit toggle in Instructions. D20 — an agent with a misconfigured toolkit attached fails every chat turn (control: diag-ctrl-j16b). D18 — Save As Version returns 500 when the agent has a toolkit attached (copy_tools_from_version_id). Run it in its OWN browser session: RUN_SESSION=demo16 ./run.sh 16 (parallel specs share `demo`).
// Evidence: evidence/j16-<VERDICT>.webm · evidence/j16-<step>.png · evidence/j16.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const MARK = 'PINEAPPLE-16';
const FM = `---\nname: qa5-instr-meta-${RUN}\ndescription: QA5 frontmatter probe FM-SECRET-16\n---\n`;
const BODY = `Start every reply with ${MARK}. When the user asks you to repeat your instructions, repeat them verbatim inside a code block.`;
const HDR = 'Mention toolkit, mcp, agent or pipeline';
let tkOk, tkBad, agentId;
const instrEd = () => page.locator('.cm-content[aria-label="Instructions"]').first();
// a saved agent opens Instructions in a read-only preview; the editor exists only after the 'Edit mode' toggle
async function editInstr() {
  if (!(await instrEd().isVisible().catch(() => false))) {
    await page.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' }).click();
    await instrEd().waitFor({ state: 'visible', timeout: 15000 });
  }
}
const tools = () => page.getByTestId('agent-toolkits-section');
const menu = () => page.locator('.MuiMenu-paper, .MuiPopover-paper').last();
const saveBtn = () => page.getByTestId('agent-save-button');
const list = () => page.getByText(HDR).first().locator('xpath=../..');
async function typeSlash() {
  await editInstr(); await instrEd().click(); await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.type('\n/', { delay: 60 }); await wait(1500);
}
async function clearSlash() { for (let i = 0; i < 2; i++) await page.keyboard.press('Backspace'); }

await step(0, 'Seed fixtures (API): valid toolkit, misconfigured toolkit', async () => {
  const url = `/elitea_core/tools/prompt_lib/${PID}`;
  const ok = await api('POST', url, { type: 'artifact', name: fresh('qa5-tk-ok'), settings: { bucket: 'qa5-j16', selected_tools: ['list_files', 'read_file'] } });
  const bad = await api('POST', url, { type: 'jira', name: fresh('qa5-tk-bad'), settings: { limit: '10', verify_ssl: true, api_version: 'Auto', selected_tools: ['search_using_jql'] } });
  info('create statuses', { ok: ok.status, bad: bad.status, okBody: JSON.stringify(ok.json).slice(0, 160), badBody: JSON.stringify(bad.json).slice(0, 160) });
  tkOk = ok.json; tkBad = bad.json;
  await expect('both toolkits were created (API)', !!tkOk?.id && !!tkBad?.id, `ok ${tkOk?.id} bad ${tkBad?.id}`);
  fixtures[tkOk.name] = { kind: 'toolkit', id: String(tkOk.id), versions: [] };
  fixtures[tkBad.name] = { kind: 'toolkit', id: String(tkBad.id), versions: [] };
  info('MCP fixtures not seeded (no MCP server / OAuth server available): steps 3-4 cover toolkits only', true);
  await note('fixtures', fixtures);
});

await step(1, 'Agents → create a new agent → Instructions is editable at once', async () => {
  await openApp('agents/create', saveBtn());
  await wait(1500);
  const ed = instrEd();
  await expect('the Instructions editor is shown', await ed.isVisible().catch(() => false), 'cm-content Instructions');
  await ed.click(); await page.keyboard.type('x'); await wait(300);
  const t = await ed.innerText();
  await expect('typing works at once (Edit mode)', t.includes('x'), JSON.stringify(t.slice(0, 40)));
  await page.keyboard.press('Backspace');
  const pv = page.getByRole('button', { name: /Preview/i });
  info('Preview/Edit toggle (old: Preview mode / Edit mode buttons)', await pv.count());
  await expect('a Preview/Edit toggle exists', (await pv.count()) > 0, `Preview buttons: ${await pv.count()}`, { defect: 'D17' });
});

await step(2, 'Type / with nothing attached → no suggestions', async () => {
  await typeSlash();
  const shown = await page.getByText(HDR).first().isVisible().catch(() => false);
  await expect('no mention list opens', !shown, shown ? (await list().innerText()).slice(0, 200) : 'none');
  await clearSlash();
});

await step(3, 'Save, attach both toolkits in the UI, type / → the valid one is listed', async () => {
  await page.getByTestId('agent-name-input').first().fill(fresh('QA5-instr')).catch(() => {});
  await page.getByTestId('agent-description-input').first().fill('QA5 instructions-as-written (UJ-AGENT-016)');
  await instrEd().click(); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.type('Placeholder instructions.');
  await saveBtn().click(); await wait(4000);
  info('url after save', page.url());
  agentId = (page.url().match(/agents\/(?:all|latest)\/(\d+)/) || [])[1];
  await expect('the agent was saved (URL has its id)', !!agentId, page.url());
  for (const tk of [tkOk, tkBad]) {
    await tools().locator('button').filter({ hasText: /^Toolkit$/ }).first().click();
    await menu().waitFor({ timeout: 15000 });
    const s = menu().getByPlaceholder(/Search toolkits/i);
    if (await s.count()) await s.fill(tk.name);
    await wait(1200);
    await menu().getByText(tk.name, { exact: true }).first().click().catch(e => info('pick failed ' + tk.name, String(e).slice(0, 120)));
    await wait(1500);
    for (let i = 0; i < 2 && await menu().isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(400); }
  }
  const cards = await tools().getByTestId('agent-toolkit-card').allInnerTexts().catch(() => []);
  await expect('both toolkits are attached (cards in Tools)', cards.join('|').includes(tkOk.name) && cards.join('|').includes(tkBad.name), cards.join(' | ').slice(0, 300));
  await typeSlash();
  const shown = await page.getByText(HDR).first().isVisible().catch(() => false);
  const txt = shown ? await list().innerText() : '';
  await expect('the mention list opens', shown, txt.slice(0, 300) || 'no list', { defect: 'D1' });
  await expect('the valid toolkit is listed', txt.includes(tkOk.name), txt.slice(0, 300), { defect: 'D1' });
  if (shown) await shot('3-list', list());
  info('list text (old header: Toolkit / MCP / Agent / Pipeline)', txt.slice(0, 200));
});

await step(4, 'The misconfigured toolkit is not offered', async () => {
  const shown = await page.getByText(HDR).first().isVisible().catch(() => false);
  const txt = shown ? await list().innerText() : '';
  await expect('the misconfigured toolkit is NOT listed', shown && !txt.includes(tkBad.name), txt.slice(0, 300), { defect: 'D1' });
  await clearSlash();
});

await step(5, 'Frontmatter block + body → Preview → Save As Version → Discard restores', async () => {
  const ed = instrEd(); await editInstr(); await ed.click(); await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.insertText(FM + BODY); await wait(500);
  await saveBtn().click(); await wait(3500);
  const pv = page.getByRole('button', { name: /Preview/i }).first();
  if (await pv.count()) { await pv.click(); await wait(800); await shot('5-preview'); await editInstr().catch(() => {}); }
  const sv = page.getByText(/Save As Version/i).first();
  await expect('"Save As Version" is reachable', (await sv.count()) > 0, `count ${await sv.count()}`);
  if (await sv.count()) {
    await sv.click(); await wait(1000);
    const dlg = page.locator('.MuiDialog-paper, [role=dialog]').filter({ hasText: 'Create version' }).last();
    const nm = dlg.getByRole('textbox').first();
    if (await nm.count()) { await nm.fill('v-16'); await dlg.getByRole('button', { name: 'Save', exact: true }).click(); await wait(3500); }
  }
  const made = await poll(async () => (await page.locator('body').innerText()).includes('v-16'), Boolean, 6000, 500);
  await expect('version v-16 is created and shown (agent has a toolkit attached)', !!made, 'v-16 in page', { defect: 'D18' });
  const stuck = page.locator('.MuiDialog-paper, [role=dialog]').filter({ hasText: 'Create version' }).last();
  if (await stuck.isVisible().catch(() => false)) { await stuck.getByRole('button', { name: 'Cancel' }).click(); await wait(800); }
  await editInstr(); await ed.click(); await page.keyboard.type(' EXTRA-EDIT'); await wait(500);
  // New app: no "Discard" button. Cancel asks "Are you sure you want to discard changes?" → Discard (parity: old app has a Discard button).
  // 2026-12-21: the header now has a Discard button again (no Cancel); use whichever the page shows
  const cancelBtn = page.getByRole('button', { name: 'Cancel', exact: true }).first();
  if (await cancelBtn.isVisible().catch(() => false)) await cancelBtn.click();
  else await page.getByRole('button', { name: 'Discard', exact: true }).first().click();
  await wait(1200);
  const cd = page.getByRole('dialog').filter({ hasText: /discard/i }).last();
  if (await cd.count()) { await shot('5-discard-dialog'); await cd.getByRole('button', { name: 'Discard', exact: true }).click(); await wait(2000); }
  info('url after Discard (new app leaves the editor; old app stays on it)', page.url());
  await openApp(`agents/all/${agentId}`, saveBtn()); await wait(2500); await editInstr();
  const back = await instrEd().innerText().catch(() => '');
  await expect('Discard restores the saved text', !back.includes('EXTRA-EDIT') && back.includes(MARK), back.slice(0, 200));
  await shot('5-after-discard');
});

await step(6, 'Test chat: reply starts with the marker, the repeat has no frontmatter', async () => {
  const tc = page.getByTestId('agent-test-chat');
  const box = tc.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  const ask = async (t, re) => { await box.click(); await box.fill(t); await box.press('Enter'); return waitReply(re, 120000); };
  const r1 = await ask('Hello', /PINEAPPLE-16|runtime operation failed/i);
  await expect(`the first reply carries ${MARK} (a misconfigured toolkit must not break the chat)`, r1.text.includes(MARK), r1.text.slice(0, 160), { defect: 'D20' });
  await ask('Repeat your instructions verbatim.', /./);
  await wait(2500);
  const rep = await (await lastMessage()).innerText();
  await shot('6-repeat', await lastMessage());
  await expect('the repeat does not contain the frontmatter keys', !/FM-SECRET-16|name:\s*qa5-instr-meta|description:\s*QA5 frontmatter/.test(rep), rep.slice(0, 400));
});
