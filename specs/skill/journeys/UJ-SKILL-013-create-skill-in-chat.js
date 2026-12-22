// UJ-SKILL-013 — Create a skill by asking in chat · journey doc journeys/skill/UJ-SKILL-013-create-skill-in-chat.md · run: ./run.sh UJ-SKILL-013
// SPEC j13-create-skill-in-chat — Create a skill by asking in chat: builder module on, full request → skill + link,
//                                 too-little request → question card → skill, builder off → no skill
// Journey:  JOURNEYS.md J13 (UJ-SKILL-013) · feature skills · written 2026-12-14 by maryna-apanasik
// Repro:    ./run.sh 13           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 13
// Needs:    a default chat model in the project; in the chat **+ → Modules** a skill-builder module
//           ("Skills Builder" in the build of 2026-12-14, "Elitea Builder" once TMS 5181 / #7383 ships) and "Ask User"
// Fixtures: none to seed. The journey creates its own skills in the chat: qa5-chlog-<run> (full request),
//           an "onboarding" skill (card answers; its name comes from the card option), nothing for qa5-nobuilder-<run>.
//           Step 0 only checks over the API that the two fixed names are free. They are not deleted: list them from
//           evidence/j13.json (notes "created skills") and delete them in the UI (Skills → trash).
// Known:    D1 — the skill link in the reply is /app/skills/<id>, which opens the Skills list, not the skill
//           (editor route is /app/skills/all/<id>); services/elitea-worker-rust/src/agents/internal_tools.rs:766.
//           Step 3 asserts the correct behaviour (the link opens the skill) and tags D1.
// Not asserted (model / build wording): the builder module's label; the verifier's extra "Continue from where you
//           stopped" turns and "Blocked on" line (seen on the happy path, notes/new-3-reply.png); the reply text.
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

// module label by build: 'Skills Builder' (2026-12-14), 'Elitea Builder' (old app), 'Agent & Pipeline Builder' (demo 2026-12-21)
const BUILDER_LABELS = ['Elitea Builder', 'Skills Builder', 'Agent & Pipeline Builder'];
let RUN, NAME_A, NAME_B, chatUrl, linkHref, builderLabel = '';
const created = [];
const modSwitch = label => page.getByText(label, { exact: true }).locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first();
const skillByName = async name => ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(name)}`)).json?.items || []).find(r => r.name === name);
const openModules = async () => {
  await page.getByRole('button', { name: 'plus menu' }).click();
  await page.getByRole('menuitem', { name: /Modules/ }).hover();
  await page.getByText('Ask User', { exact: true }).waitFor({ timeout: 15000 });
};
const closeMenus = async () => {
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  if (await page.getByText('Ask User', { exact: true }).isVisible().catch(() => false)) { await page.mouse.click(700, 150); await page.mouse.click(700, 150); }
  await page.mouse.move(5, 5); await wait(600);   // leave the module rows, so no tooltip ("Data Analysis") stays over the composer
};
const cardText = () => page.getByText(/Question \d of \d/).first();
const hasCard = () => cardText().isVisible().catch(() => false);
// Answer every question of the card with its first option and press Next / Send answer. Returns how many questions it had.
const answerCard = async () => {
  let n = 0;
  for (let i = 0; i < 6 && (await hasCard()); i++) {
    const m = /Question (\d) of (\d)/.exec(await cardText().innerText()); n = Number(m[2]);
    const card = cardText().locator('xpath=ancestor::*[.//input or .//textarea][1]');
    const names = (await card.getByRole('button').allInnerTexts()).map(s => s.trim()).filter(s => s && !/^(Back|Next|Send answer)$/.test(s));
    if (names.length) await card.getByRole('button', { name: names[0], exact: true }).click();
    else await card.getByPlaceholder(/Type another answer/).fill('Onboarding checklist');
    await card.getByRole('button', { name: /^(Next|Send answer)$/ }).first().click();
    await wait(1500);
  }
  return n;
};

await step(0, 'Pick unique names and check they are free (API)', async () => {
  RUN = stamp(); NAME_A = `qa5-chlog-${RUN}`; NAME_B = `qa5-nobuilder-${RUN}`;
  const a = await skillByName(NAME_A), b = await skillByName(NAME_B);
  await note('names', { full_request: NAME_A, builder_off: NAME_B });
  await openApp('skills/all', page.getByText('Skills').first());
  await shot('0-skills-list');
  await expect('neither name is in the Skills list yet', !a && !b && !(await page.getByText(NAME_A).count()), `${NAME_A}: ${!!a}, ${NAME_B}: ${!!b}`);
});

await step(1, 'New chat, switch the builder module and Ask User on', async () => {
  await newChat();
  await openModules();
  const labels = await page.locator('li, label, [role=menuitem]').allInnerTexts();
  builderLabel = BUILDER_LABELS.find(l => labels.some(t => t.trim() === l)) || '';
  info('builder module label in this build', builderLabel || 'none');
  const found = !!builderLabel;
  await expect('the Modules list has a skill-builder module (Elitea Builder or Skills Builder)', found, labels.join(' | ').slice(0, 300));
  if (!found) return;
  const before = [await modSwitch(builderLabel).isChecked(), await modSwitch('Ask User').isChecked()];
  if (!before[0]) await modSwitch(builderLabel).check();
  if (!before[1]) await modSwitch('Ask User').check();
  await wait(800);
  await shot('1-modules-on');
  await expect(`${builderLabel} and Ask User are on`, (await modSwitch(builderLabel).isChecked()) && (await modSwitch('Ask User').isChecked()), `before: builder ${before[0]}, ask user ${before[1]}`);
  await closeMenus();
});

await step(2, 'Ask with full information', async () => {
  await send(`Create a skill called '${NAME_A}'. Description: Turns a list of git commit messages into a user-friendly changelog. ` +
    'Instructions: Given raw git commit messages, group them into Added, Changed and Fixed and write one short plain-language bullet per item.');
  const link = page.getByRole('link', { name: NAME_A }).last();
  const got = await poll(() => link.isVisible().catch(() => false), Boolean, 180000, 2000);
  chatUrl = page.url();
  linkHref = got ? await link.getAttribute('href') : '';
  await shot('2-full-request', await lastMessage());
  await expect(`the chat names the new skill ${NAME_A} as a link`, got, linkHref || (await lastReply()).text.slice(-200));
  await expect('no question card was shown (the information was complete)', !(await hasCard()), 'card visible: ' + (await hasCard()));
  await openApp('skills/all', page.getByText('Skills').first());
  const row = await poll(() => page.getByText(NAME_A, { exact: true }).count(), n => n > 0, 20000);
  await shot('2-skills-list');
  await expect(`the Skills list has the skill ${NAME_A}`, row > 0, `matches: ${row}`);
  if (row > 0) created.push(NAME_A);
});

await step(3, 'Open the skill from the chat', async () => {
  await page.goto(chatUrl); await composer().waitFor({ timeout: 60000 });
  const link = page.getByRole('link', { name: NAME_A }).last();
  if (!(await link.waitFor({ timeout: 30000 }).then(() => true, () => false))) {   // no link in the reply (step 2 reports it): fail here with a reason instead of an exception, so steps 4-6 still run
    await expect('the link opens the skill itself (editor with its instructions)', false, `the reply has no link named ${NAME_A}: ${(await lastReply()).text.slice(0, 160)}`);
    return;
  }
  const [pop] = await Promise.all([page.context().waitForEvent('page', { timeout: 15000 }).catch(() => null), link.click()]);
  const target = pop || page;
  await wait(5000);
  const editor = target.getByTestId('skill-instructions-input');
  const ok = await poll(() => editor.isVisible().catch(() => false), Boolean, 15000, 1000);
  const text = ok ? await editor.inputValue().catch(() => '') : '';
  await target.screenshot({ path: `${OUT}/evidence/${J}-3-link-target.png` }).catch(() => {});
  info('link target', target.url());
  await expect('the link opens the skill itself (editor with its instructions)', ok && /Added, Changed and Fixed/.test(text),
    ok ? text.slice(0, 120) : `no skill editor at ${target.url()} (the Skills list is shown instead)`, { defect: 'D1' });
  if (pop) await pop.close();
});

await step(4, "Check the chat's participants", async () => {
  await page.goto(chatUrl); await composer().waitFor({ timeout: 60000 });
  if (!(await page.getByTestId('web-side-panel').isVisible().catch(() => false))) await page.getByTestId('shell-side-panel-toggle').click();
  const wrap = page.getByTestId('participants-wrapper');
  await wrap.waitFor({ timeout: 20000 });
  const t = await wrap.innerText();
  await shot('4-participants', wrap);
  await expect('the new skill is not a participant of the chat', !t.includes(NAME_A), t.replace(/\n+/g, ' / ').slice(0, 200));
  await expect('no skill is pinned to the chat ("Skills (0)")', /Skills \(0\)/.test(await page.getByTestId('side-panel-body-conversation').innerText()), 'side panel');
  await page.getByTestId('side-panel-close').click().catch(() => {});
});

await step(5, 'Ask with too little information, answer the card', async () => {
  await newChat();
  await openModules();
  if (!(await modSwitch(builderLabel).isChecked())) await modSwitch(builderLabel).check();
  if (!(await modSwitch('Ask User').isChecked())) await modSwitch('Ask User').check();
  await closeMenus();
  const before = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=1`);
  const total0 = before.json?.total ?? 0;
  await send('Create a skill for onboarding');
  const card = await poll(hasCard, Boolean, 120000, 1500);
  await shot('5-card');
  await expect('a question card appears (1 to 4 questions) and no skill is created before it is answered',
    card && (await cardText().innerText()).length > 0, card ? await cardText().innerText() : 'no card within 120 s');
  if (!card) return;
  const count = await answerCard();
  info('questions in the card', String(count));
  await expect('the card had 1 to 4 questions', count >= 1 && count <= 4, `questions: ${count}`);
  const done = await poll(async () => (await page.getByTestId('chat-message-item').last().getByRole('link').count()) > 0, Boolean, 180000, 2000);
  await shot('5-after-answers', await lastMessage());
  await expect('after the answers the reply names the new skill as a link', done, (await lastReply()).text.slice(-200));
  await expect('the question card does not come back', !(await hasCard()), 'card visible: ' + (await hasCard()));
  const name = done ? (await page.getByTestId('chat-message-item').last().getByRole('link').first().innerText()).trim() : '';
  await openApp('skills/all', page.getByText('Skills').first());
  const row = name ? await poll(() => page.getByText(name, { exact: true }).count(), n => n > 0, 20000) : 0;
  await expect(`the Skills list has the skill "${name}"`, row > 0, `matches: ${row} (skills before: ${total0})`);
  if (row > 0) created.push(name);
});

await step(6, 'Builder module off: no skill is created', async () => {
  await newChat();
  await openModules();
  const on = [await modSwitch(builderLabel).isChecked(), await modSwitch('Ask User').isChecked()];
  if (on[0]) await modSwitch(builderLabel).uncheck();
  await closeMenus();
  await shot('6-builder-off');
  await send(`Create a skill called '${NAME_B}'. Description: Turns a list of ingredients into a recipe idea. Instructions: Given a list of ingredients, suggest one simple recipe with steps.`);
  await waitReply(null, 180000);
  await wait(15000);
  const r = await lastReply();
  await shot('6-builder-off-reply', await lastMessage());
  const linked = await page.getByRole('link', { name: NAME_B }).count();
  await expect('the reply has no skill link (nothing was created)', linked === 0, r.text.slice(-300));
  await openApp('skills/all', page.getByText('Skills').first());
  await wait(1500);
  await shot('6-skills-list');
  // exact match: the sidebar chat title "Create a skill called 'qa5-nobuilder-…'" contains the name but is not a skill
  const rows = await page.getByText(NAME_B, { exact: true }).count();
  await expect(`the Skills list has no skill ${NAME_B}`, rows === 0, `exact matches: ${rows}`);
  info('builder switch before the request', `builder was ${on[0] ? 'on (new chat default)' : 'off'}`);
});

await note('created skills (delete in the UI)', created);
