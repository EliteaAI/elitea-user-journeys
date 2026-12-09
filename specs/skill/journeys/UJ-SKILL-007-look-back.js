// UJ-SKILL-007 — Look back at what a skill did · journey doc journeys/skill/UJ-SKILL-007-look-back.md · run: ./run.sh UJ-SKILL-007
// SPEC j7-look-back — Look back at what a skill did: run it, find the run again, reopen and continue it, look for its history and analytics
// Journey:  JOURNEYS.md J7 (UJ-SKILL-007) · feature skills · written 2026-12-09 by maryna-apanasik
// Repro:    ./run.sh 7            (./envcheck.sh first: the browser session must be logged in)
//           other env/project:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 7
// Needs:    a project where you may create skills and chat with the default model (a personal project works); English UI
// Fixtures: step 0 (API) skill qa5-hist-<run>, base instructions end with `Seal: HIST-BASE-<run>`.
//           Step 2 (UI) creates the chat `Try: qa5-hist-<run>`; step 11 deletes it. Cleanup (finally): the skill, and
//           the chat if step 11 did not delete it.
// Known:    D1 (steps 2, 5, 6) = elitea-ng/elitea-platform#3360: every turn in a Try chat fails with "This agent turn
//           requires the current execution path." (shared hook pages/marketplace/useTrySkill.ts, also behind the editor's
//           Test skill); failed turns are not stored, so the reopened chat is empty. Control: specs/ctrl-j7-tilde.js.
//           Steps 1, 3, 7, 8 assert the ABSENCE of Run History / run filters / per-run analytics / per-run Excel
//           (by design, ng issue #2110 + docs menus/skills.mdx "tried in a chat, not run on its own"). Steps 9–10 assert
//           the absence of the Analytics "Skills" tab (no decision found). They are parity differences, not defects:
//           when NG adds them, the check fails and the journey must be re-documented.
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json

const SEAL = `Seal: HIST-BASE-${RUN}`;
const TAG = `qa5Ask1-${RUN}`;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const vis = async l => l.isVisible().catch(() => false);
const listItem = () => page.getByRole('listitem').getByRole('button', { name: new RegExp(`^${esc(chatName)}( Finished| Running)?$`) });
const ERR = /requires the current execution path|Details for support/;
const answer = async () => poll(lastReply, r => !r.user && !!r.text && (r.done || ERR.test(r.text)), 150000, 1000).catch(() => lastReply());
const HIST = /run history|^history$|view run history/i;
let skill, chat, chatName;

try {
  await step(0, 'Seed the skill (fixture, API)', async () => {
    skill = await skillFixture(fresh('qa5-hist'),
      'QA5 parity fixture for UJ-SKILL-007: answers in one short sentence and ends with a seal line.',
      `Answer in one short sentence. Repeat any tag the user gives you. End every reply with a line that is exactly: ${SEAL}`);
    await note('fixtures', fixtures);
    await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Test skill' }));
    await expect('the skill editor opens with its name', await waitText(new RegExp(esc(skill.name)), 20000), skill.name);
  });

  await step(1, "Look for the skill's Run History (editor header, row menu)", async () => {
    const header = (await page.getByRole('button').allInnerTexts()).map(s => s.trim()).filter(Boolean);
    info('editor buttons', header.slice(0, 40).join(' | '));
    await expect('NOT PRESENT by design: the editor has no Run History control',
      !header.some(t => HIST.test(t)) && (await page.getByRole('button', { name: HIST }).count()) === 0, header.filter(t => HIST.test(t)).join(', ') || 'none');
    // The list row shows its actions inline on hover: Try <name>, Export, Delete, Drag/Pin/Move.
    await openApp('skills/all', page.getByRole('button', { name: `Try ${skill.name}` }), 60000);
    const row = page.locator('div').filter({ has: page.getByRole('checkbox', { name: `Select ${skill.name}` }) })
      .filter({ has: page.getByRole('button', { name: `Try ${skill.name}` }) }).last();
    await row.hover();
    const names = (await row.getByRole('button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label') || b.innerText.trim()))).filter(Boolean);
    info('row actions', names.join(' | '));
    await shot('1-row-actions', row);
    await expect('the row offers Try', names.includes(`Try ${skill.name}`), names.join(', '));
    await expect('NOT PRESENT by design: the row has no Run History action', !names.some(n => HIST.test(n)), names.join(', '));
    // The old route /skills/all/:id/history has no NG counterpart.
    await openApp(`skills/all/${skill.id}/history`, page.locator('body'));
    await wait(2500);
    const body = (await page.locator('body').innerText().catch(() => '')).slice(0, 200);
    info('/history route', body.replace(/\s+/g, ' '));
    await shot('1-history-route');
  });

  await step(2, `Run the skill (Test skill → Try chat) and ask for ${TAG}`, async () => {
    await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Test skill' }));
    await page.getByRole('button', { name: 'Test skill' }).click();
    await poll(() => chatId(), Boolean, 30000).catch(() => {});
    chat = chatId(); info('chat', chat);
    chatName = `Try: ${skill.name}`;
    await composer().waitFor({ timeout: 30000 }).catch(() => {});
    await expect(`a chat "${chatName}" opens`, !!chat && await waitText(new RegExp(esc(chatName)), 15000), page.url());
    await send(`Name one planet. Tag ${TAG}`);
    const r = await answer();
    await shot('2-reply', await lastMessage());
    // D1 = elitea-ng/elitea-platform#3360: every Try turn fails with "This agent turn requires the current execution path."
    await expect('the reply has the tag', !!r && r.text.includes(TAG), String(r && r.text).slice(0, 200), { defect: 'D1' });
    await expect('the reply has the skill seal', !!r && r.text.includes(SEAL), String(r && r.text).slice(0, 200), { defect: 'D1' });
  });

  await step(3, 'Sort and filter the runs', async () => {
    // No list of runs → no Status/Version filter, no sortable Date/Event/Status/Version/Duration columns.
    await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Test skill' }));
    const t = await page.locator('main').innerText().catch(() => '');
    const cols = ['Event', 'Duration'].filter(c => new RegExp(`\\b${c}\\b`).test(t));
    await expect('NOT PRESENT by design: no run list with Status/Version filters or run columns',
      !/Status:\s*All/.test(t) && !/Version:\s*All/.test(t) && cols.length === 0 && (await page.getByRole('button', { name: /^Sort by (Date|Duration)/ }).count()) === 0,
      cols.join(', ') || 'none');
    // Nearest equivalent: the chat list search finds the Try chat by name.
    await page.getByRole('button', { name: 'Search chats' }).click();
    const box = page.getByRole('searchbox').or(page.getByRole('textbox', { name: /search/i })).or(page.getByPlaceholder(/search/i)).first();
    await box.waitFor({ timeout: 10000 });
    await box.fill(skill.name);
    const hit = await waitText(new RegExp(esc(chatName)), 15000);
    await shot('3-search');
    await expect('nearest equivalent: chat search finds the Try chat', hit, chatName);
    await page.keyboard.press('Escape');
  });

  await step(4, 'Look back: find the run among past runs', async () => {
    await openApp('skills/all', page.getByRole('button', { name: `Try ${skill.name}` }), 60000);
    await poll(async () => (await listItem().count()) > 0, Boolean, 20000).catch(() => false);
    const n = await listItem().count();
    if (n) await shot('4-list', listItem().first());
    await expect(`the Chats list has "${chatName}"`, n > 0, `items: ${n}`);
  });

  await step(5, "Restore the run's chat", async () => {
    await listItem().first().click();
    await poll(() => chatId(), c => c === chat, 20000).catch(() => {});
    await wait(2500);
    const t = await page.locator('main').innerText().catch(() => '');
    await shot('5-reopened');
    await expect('the Try chat opens', chatId() === chat, page.url());
    // A failed turn is not stored (D1), so the reopened thread has neither the question nor the reply.
    await expect('the question with the tag is shown', t.includes(`Tag ${TAG}`), t.slice(0, 200), { defect: 'D1' });
    await expect('the reply with the seal is shown', t.includes(SEAL), t.slice(0, 200), { defect: 'D1' });
  });

  await step(6, 'Continue it: which tag did I use?', async () => {
    await send('Which tag did I use in my previous message? Answer with the tag only.');
    const r = await answer();
    await shot('6-reply', await lastMessage());
    await expect('the reply names the tag', !!r && r.text.includes(TAG), String(r && r.text).slice(0, 200), { defect: 'D1' });
  });

  await step(7, "Open the run's analytics", async () => {
    await listItem().first().hover().catch(() => {});
    await page.getByRole('button', { name: `More for ${chatName}` }).click({ timeout: 10000 });
    const items = page.getByRole('menuitem');
    await items.first().waitFor({ timeout: 10000 });
    const names = (await items.allInnerTexts()).map(s => s.trim());
    info('chat menu', names.join(' | '));
    await shot('7-chat-menu', page.getByRole('menu').first());
    await page.keyboard.press('Escape');
    const tabs = (await page.getByRole('tab').allInnerTexts()).map(s => s.trim());
    info('chat tabs', tabs.join(' | ') || 'none');
    await expect('NOT PRESENT by design: the run has no Analytics action', !names.some(n => /analytic/i.test(n)), names.join(', '));
    await expect('NOT PRESENT by design: no Costs/Tokens/Health tabs for the run', !tabs.some(t => /^(Costs|Tokens|Health)$/.test(t)), tabs.join(', ') || 'none');
  });

  await step(8, "Export the run's figures", async () => {
    const n = await page.getByRole('button', { name: /Export to Excel/i }).count();
    await expect('NOT PRESENT by design: no per-run Export to Excel', n === 0, `buttons: ${n}`);
    await openApp('settings/analytics', page.getByRole('tab', { name: 'Overview' }), 60000);
    const ex = await vis(page.getByRole('button', { name: /Export to Excel/i }).first());
    // ng docs analytics-and-usage.mdx:26 promises "Export to Excel"; the page and features/analytics have none (docs drift, P1 in REPORT).
    info('nearest equivalent: project Analytics Export to Excel visible (docs promise it)', String(ex));
    await shot('8-analytics');
  });

  await step(9, 'Settings → Analytics → Skills', async () => {
    const tabs = (await page.getByRole('tab').allInnerTexts()).map(s => s.trim()).filter(Boolean);
    info('analytics tabs', tabs.join(' | '));
    await expect('control: the Agents tab exists', tabs.some(t => /^Agents/.test(t)), tabs.join(', '));
    await expect('NOT PRESENT (no decision found): no Skills tab', !tabs.includes('Skills'), tabs.join(', '));
    await page.getByRole('tab', { name: /^Agents/ }).click();
    await wait(3000);
    await shot('9-agents-tab');
  });

  await step(10, "Open the skill's details in Analytics", async () => {
    await page.getByRole('tab', { name: 'Costs' }).click();
    await wait(4000);
    const t = await page.locator('main').innerText().catch(() => '');
    info('costs mentions the skill', String(t.includes(skill.name)));
    await expect('NOT PRESENT: no per-skill row or details in Analytics', !t.includes(skill.name), skill.name);
    await expect('control: the Costs tab renders (figures or its no-price notice)', /\$\d|Not available on this deployment/.test(t), t.slice(0, 160));
  });

  await step(11, 'Clean up: delete the Try chat from the chat list', async () => {
    await listItem().first().hover().catch(() => {});
    await page.getByRole('button', { name: `More for ${chatName}` }).click({ timeout: 10000 });
    await page.getByRole('menuitem', { name: /^Delete/ }).click({ timeout: 5000 });
    const dlg = page.getByRole('dialog').filter({ hasText: /can't be undone/i }).first();
    await dlg.waitFor({ timeout: 10000 });
    await dlg.getByRole('button', { name: 'Delete', exact: true }).click();
    await poll(async () => (await listItem().count()) === 0, Boolean, 15000).catch(() => false);
    const left = await listItem().count();
    if (!left) chat = null;
    await expect('the chat disappears from the list', left === 0, `items: ${left}`);
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
