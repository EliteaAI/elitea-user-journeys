// UJ-SKILL-006 — Run a Catalog skill and keep talking · journey doc journeys/skill/UJ-SKILL-006-catalog-run.md · run: ./run.sh UJ-SKILL-006
// SPEC j6-catalog-run — Run a published (catalog) skill and keep talking: find → open → Try → answer in the skill's format → follow-up → other model → reload → delete
// Journey:  JOURNEYS.md J6 (UJ-SKILL-006) · feature skills · written 2026-12-07 by maryna-apanasik
// Repro:    ./run.sh 6            (./envcheck.sh first: the browser session must be logged in)
//           other env/project:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
// Needs:    a project where you may create, publish and unpublish skills and chat with a model (a personal project
//           works); at least two chat models in the project's model list (step 7 switches to a second one); English UI
// Fixtures: step 0 (API) skill qa5-reviewer-<run> whose instructions fix the answer format (Summary / Issues / Suggestions,
//           first line `Seal: SK6-<run>`); step 0 (UI, UJ-SKILL-005's publish steps) publishes version qa5-pub-<run>.
//           Cleanup (finally): unpublish, delete the skill, delete the Try chat if step 9 did not.
// Known:    D1 (steps 5–8) = round 12-01 D2: the Try chat answers "This agent turn requires the current execution path." on
//           every turn, so no reply carries the skill's format and nothing is kept after a reload ·
//           D2 (step 4): the skill published from this very project is pinned with an "Untrusted" badge
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

const SEAL = `Seal: SK6-${RUN}`;
const FN = `qa5Seal${RUN}`;
const FN2 = `qa5Turn${RUN}`;
const PUB = `qa5-pub-${RUN}`;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const vis = async l => l.isVisible().catch(() => false);
const listItem = () => page.getByRole('listitem').getByRole('button', { name: new RegExp(`^${esc(chatName)}( Finished| Running)?$`) });
// An error bubble never gets answer-text-item, so waitReply() would time out on it (FEEDBACK F19): stop on either.
const ERR = /requires the current execution path|Details for support/;
const answer = async () => poll(lastReply, r => !r.user && !!r.text && (r.done || ERR.test(r.text)), 150000, 1000).catch(() => lastReply());
const formatOk = t => /Summary/i.test(t) && /Issues/i.test(t) && /Suggestions/i.test(t);
let skill, pubVersionId, chat, chatName, firstModel = '';

try {
  await step(0, 'Seed a skill with a fixed answer format and publish it (fixture)', async () => {
    skill = await skillFixture(fresh('qa5-reviewer'),
      'QA5 parity fixture: reviews a short piece of code for quality issues and suggests concrete improvements.',
      `## Code review\nWhen the user gives you code, review it.\nStart every reply with this exact first line: ${SEAL}\n` +
      'Then format your response as:\n1. **Summary** — one sentence verdict.\n2. **Issues** — bulleted list that names the function.\n' +
      '3. **Suggestions** — a concrete fix for each issue.\nWhen the user asks a follow-up question, answer it briefly after the seal line.');
    await openApp(`skills/all/${skill.id}`, page.getByRole('button', { name: 'Publish', exact: true }));
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
    await m.getByLabel('Published version name').fill(PUB);
    await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
    await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 parity round ${RUN}`);
    await m.getByRole('button', { name: 'Continue' }).click();
    const pub = m.getByRole('button', { name: 'Publish', exact: true });
    await pub.waitFor({ timeout: 60000 });
    await pub.click();
    await poll(() => m.isVisible(), v => !v, 60000);
    const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`)).json.versions.find(v => v.name === PUB);
    pubVersionId = row && String(row.id); if (pubVersionId) fixtures[skill.name].versions.push({ name: PUB, id: pubVersionId });
    await note('fixtures', fixtures);
    await expect('the skill has a published version', !!pubVersionId, PUB);
  });

  await step(1, 'Find the skill in the catalog by name', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(skill.name)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    await poll(async () => (await page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: skill.name }).count()) > 0, Boolean, 60000).catch(() => false);
    const cards = page.getByTestId('marketplace-card').filter({ hasText: skill.name });
    const n = await cards.count();
    await expect('exactly one card of the skill', n === 1, `cards: ${n}`);
    await expect('the card has Try it', n > 0 && await vis(cards.first().getByTestId('marketplace-card-try')), 'no Try on the card');
  });

  await step(2, "Open the skill's details", async () => {
    await page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: skill.name }).first().click();
    await poll(() => page.url(), u => /\/marketplace\/[^/]+\/\d+/.test(u), 20000).catch(() => {});
    info('listing', page.url());
    await expect('the listing shows the instructions', await waitText(new RegExp(esc(SEAL)), 20000), 'instructions not shown');
    await expect('the listing has Try it', await vis(page.getByTestId('marketplace-try-skill')), 'no Try it');
  });

  await step(3, 'Run it (Try it)', async () => {
    await page.getByTestId('marketplace-try-skill').click();
    await poll(() => chatId(), Boolean, 30000).catch(() => {});
    chat = chatId(); info('chat', chat);
    await composer().waitFor({ timeout: 30000 }).catch(() => {});
    chatName = `Try: ${skill.name}`;
    await expect('a chat opens', !!chat, page.url());
    await expect(`the chat is named "${chatName}"`, await waitText(new RegExp(esc(chatName)), 15000), 'name not shown');
    await expect('the thread is empty', (await messages().count()) === 0, `messages: ${await messages().count()}`);
  });

  await step(4, 'See what the chat runs', async () => {
    // The pinned skills are a "Skills (n)" region in the chat's side panel (header "Show side panel"), closed by default.
    const open = page.getByRole('button', { name: 'Show side panel' });
    if (await vis(open)) { await open.click(); await wait(1500); }
    const sec = page.getByTestId('conversation-skills');
    const shown = await vis(sec);
    const txt = shown ? await sec.innerText() : '';
    await shot('4-skills', shown ? sec : page.locator('body'));
    const ms = page.getByTestId('model-selector-name').first();
    firstModel = (await ms.innerText().catch(() => '')).trim();
    info('pinned row', txt.replace(/\s+/g, ' ').slice(0, 160)); info('model', firstModel);
    info('untrusted badge', String(/Untrusted/i.test(txt)));
    await expect('the chat shows the skill as pinned', shown && txt.includes(skill.name), txt.slice(0, 120) || 'no skills section');
    // ng docs menus/skills.mdx:80: "A skill you made yourself, imported, or published from your project is never untrusted".
    await expect('the own published skill is not marked Untrusted', shown && !/Untrusted/i.test(txt), txt.replace(/\s+/g, ' ').slice(0, 160), { defect: 'D2' });
    // An open side panel narrows the composer and hides its model chip (step 7): close it again.
    const hide = page.getByRole('button', { name: /^(Hide|Close) side panel$/ });
    if (await vis(hide)) await hide.first().click();
    else if (await vis(page.getByRole('button', { name: 'Show side panel' }))) {} else await page.getByRole('button', { name: /side panel/i }).first().click().catch(() => {});
    await wait(800);
  });

  await step(5, `Ask it to review ${FN}`, async () => {
    await send(`Review this code: function ${FN}(a, b) { return a + b; }`);
    const r = await answer();
    await shot('5-reply', await lastMessage());
    await expect('the reply starts with the skill seal', !!r && r.text.includes(SEAL), String(r && r.text).slice(0, 200), { defect: 'D1' });
    await expect('the reply has Summary, Issues and Suggestions', !!r && formatOk(r.text), String(r && r.text).slice(0, 200), { defect: 'D1' });
    await expect('the reply names the function', !!r && r.text.includes(FN), String(r && r.text).slice(0, 200), { defect: 'D1' });
  });

  await step(6, 'Follow-up: the function name', async () => {
    await send('What was the exact name of the function I asked you to review? Answer with the name only.');
    const r = await answer();
    await shot('6-reply', await lastMessage());
    await expect('the reply names the function', !!r && r.text.includes(FN), String(r && r.text).slice(0, 200), { defect: 'D1' });
  });

  await step(7, 'Switch the model for this chat and ask for one more review', async () => {
    await page.getByTestId('model-selector-button').first().click();
    const opts = page.getByRole('option');
    await opts.first().waitFor({ timeout: 10000 });
    const names = (await opts.allInnerTexts()).map(s => s.split('\n')[0].trim());
    const target = names.find(n => n && !/^auto/i.test(n) && !firstModel.startsWith(n) && !n.startsWith(firstModel));
    info('models', names.slice(0, 8).join(' | ')); info('switch to', target || 'none');
    if (target) await opts.filter({ hasText: target }).first().click(); else await page.keyboard.press('Escape');
    await wait(1000);
    const now = (await page.getByTestId('model-selector-name').first().innerText().catch(() => '')).trim();
    await expect('the chat shows the chosen model', !!target && now.includes(target.slice(0, 12)), `${firstModel} → ${now}`);
    await send(`Review this code: function ${FN2}(x) { return x * 2; }`);
    const r = await answer();
    await shot('7-reply', await lastMessage());
    await expect('the reply keeps the skill format and names the function', !!r && formatOk(r.text) && r.text.includes(FN2), String(r && r.text).slice(0, 200), { defect: 'D1' });
  });

  await step(8, 'Reload the chat', async () => {
    await openApp(`chat/${chat}`, composer());
    await wait(3000);
    const t = await page.locator('main').innerText().catch(() => '');
    await expect('earlier replies are shown', t.includes(FN) && t.includes(FN2), `has ${FN}: ${t.includes(FN)}, ${FN2}: ${t.includes(FN2)}`, { defect: 'D1' });
    await expect('the chat is in the chat list', (await listItem().count()) > 0, chatName);
  });

  await step(9, 'Delete the chat from the chat list', async () => {
    // Sidebar item = button "<chat name>" (+ status); hovering shows "More for <chat name>" → menu "Delete…" → dialog.
    await listItem().first().hover().catch(() => {});
    await page.getByRole('button', { name: `More for ${chatName}` }).click({ timeout: 10000 });
    await page.getByRole('menuitem', { name: /^Delete/ }).click({ timeout: 5000 });
    const dlg = page.getByRole('dialog').filter({ hasText: /can't be undone/i }).first();
    await dlg.waitFor({ timeout: 10000 });
    await shot('9-confirm', dlg);
    await dlg.getByRole('button', { name: 'Delete', exact: true }).click();
    await poll(async () => (await listItem().count()) === 0, Boolean, 15000).catch(() => false);
    const left = await listItem().count();
    if (!left) chat = null;
    await expect('the chat disappears from the list', left === 0, `items: ${left}`);
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill && pubVersionId) {
    try {
      await openApp(`skills/all/${skill.id}/${pubVersionId}`, page.getByRole('button', { name: 'Unpublish', exact: true }));
      await page.getByRole('button', { name: 'Unpublish', exact: true }).first().click();
      await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
      await page.getByRole('button', { name: 'Publish', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
      await note('cleanup', { what: 'unpublish', ok: true });
    } catch (e) { info('cleanup failed unpublish', String(e.message).slice(0, 100)); }
  }
  if (skill) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
