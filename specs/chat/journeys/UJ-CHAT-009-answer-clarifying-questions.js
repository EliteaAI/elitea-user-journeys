// UJ-CHAT-009 — Answer the model's clarifying questions · journey doc journeys/chat/UJ-CHAT-009-answer-clarifying-questions.md · run: ./run.sh UJ-CHAT-009
// SPEC j9-answer-clarifying-questions — Answer the model's clarifying questions: Ask User on for chats, a 3-question
//                          card (single / multi / optional free text), a required question blocks Next, Back keeps
//                          answers, Send answer resumes with the exact answers, reload keeps the summary, a chat left
//                          while it waits shows "needs you", and with Ask User off there is no card
// Journey:  JOURNEYS.md J9 (UJ-CHAT-009) · feature chat · written 2026-12-14 by marara-h
// Repro:    ./run.sh 9            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 9
// Needs:    a project with a default chat model that calls tools (plain model chat, no agent)
// Fixtures: none seeded. The chats are the journey (UI). Step 1 turns Settings › General › Default Modules › Ask User
//           (Chats) on (NG has the section since #3716); step 15 puts it back to the state it had before step 1.
//           NG's composer chip "To completion" (Run to completion, on by default) is turned off in every chat before
//           the trip prompt, so the run stops at the card and waits (user, 2026-12-19).
// Known:    D23 closed (#3716: Default Modules is in NG Settings › General)
//           D47 asserted at step 14 (#4109: Ask User off in Settings and in + → Modules, the chat still shows a card)
//           D24 asserted at step 3 (a new chat does not start with Ask User on although the Chats default is on, #3935)
//           D25 asserted at step 10 (live answer: the answers summary appears only after a reload; 4/4 live runs;
//           control diag-j9e — a waiting chat opened from its link shows it at once)
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI; no ids or names from earlier runs.

const MARK = `Ref: QA5-C9-${RUN}`, MARKW = `Ref: QA5-C9W-${RUN}`, MARKC = `Ref: QA5-C9C-${RUN}`, NOTE = `QA5-NOTE-${RUN}`;
const PROMPT = (tag, mark) => `Plan my trip. Before you answer, call the ask_user tool exactly once with these 3 questions: `
  + `id city - single choice Oslo / Tromso / Bergen, required; id topics - multiple choice Food / Museums / Hiking; `
  + `id note - free text, optional. After my answers reply on one line: ${tag} city=<city> topics=<comma list> note=<note> `
  + `and end with a line that is exactly: ${mark}`;
let chatA = null, chatW = null;

let askDefaultBefore = null, askDefaultNow = null;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  general: () => page.getByTestId('project-general-body'),
  plus: () => page.getByTestId('plus-menu-button'),
  modules: () => page.getByTestId('plus-menu-tools'),
  moduleRow: name => page.getByTestId('plus-submenu-item').filter({ hasText: new RegExp(`^${name}$`) }),
  composer: () => page.getByTestId('chat-message-input').first(),
  progress: () => page.getByTestId('hitl-answer-progress').last(),
  question: i => page.getByTestId(`hitl-answer-question-${i}`).last(),
  option: (q, o) => page.getByTestId(`hitl-answer-option-${q}-${o}`).last(),
  optional: i => page.getByTestId(`hitl-answer-optional-${i}`).last(),
  other: i => page.getByTestId(`hitl-answer-other-${i}`).last(),
  next: () => page.getByTestId('hitl-answer-next').last(),
  back: () => page.getByTestId('hitl-answer-back').last(),
  submit: () => page.getByTestId('hitl-answer-submit').last(),
  summary: () => page.getByTestId('ask-user-answer-summary').last(),
  anyCard: () => page.locator('[data-testid^="hitl-answer-question-"]'),
  rowGlyph: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"] [data-testid="conversation-activity-glyph"]`).first(),
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
  needsYou: () => page.getByTestId('activity-needs-you').first(),
  newChat: () => page.getByTestId('shell-chats-new'),
  askDefault: () => page.getByTestId('default-module-ask_user-chat').locator('input').first(),
  completion: () => page.getByTestId('chat-run-to-completion-toggle').first(),
};
const pressed = async (q, o) => /MuiButton-contained/.test((await loc('option', q, o).getAttribute('class')) || '');   // picked = contained variant
const picks = async (q, n = 3) => { const r = []; for (let o = 0; o < n; o++) r.push(await pressed(q, o) ? 1 : 0); return r.join(''); };
const openModules = async () => { await loc('plus').click(); await wait(600); await loc('modules').click(); await loc('moduleRow', 'Ask User').waitFor({ timeout: 10000 }); };
const closeMenus = async () => { for (let i = 0; i < 4 && await page.getByTestId('plus-menu-paper').isVisible().catch(() => false); i++) { await page.keyboard.press('Escape'); await wait(300); }
  if (await page.getByTestId('plus-menu-paper').isVisible().catch(() => false)) { await page.mouse.click(5, 300); await wait(400); } };
const askUserOn = async () => loc('moduleRow', 'Ask User').locator('input').isChecked();
const setAskUser = async on => { await openModules(); if ((await askUserOn()) !== on) { await loc('moduleRow', 'Ask User').click(); await wait(1200); } const s = await askUserOn(); await closeMenus(); return s; };
const sendText = async t => { await loc('composer').fill(t); await page.keyboard.press('Enter'); };
const waitCard = (t = 150000) => poll(() => loc('anyCard').count(), n => n > 0, t, 1500);
const bodyAfter = async marker => ((await page.locator('main').innerText().catch(() => '')).split(marker).pop() || '');
const completionOn = async () => (await loc('completion').getAttribute('aria-pressed').catch(() => null)) === 'true';
const completionOff = async () => {   // the "To completion" chip in the composer toolbar; on by default in NG
  if (!(await loc('completion').isVisible().catch(() => false))) return 'no chip';
  if (await completionOn()) { await loc('completion').click(); await wait(600); }
  return await completionOn() ? 'still on' : 'off';
};
const setAskDefault = async on => { if ((await loc('askDefault').isChecked()) !== on) { await loc('askDefault').click({ force: true }); await wait(1500); } return loc('askDefault').isChecked(); };
const newChat2 = async () => { await loc('newChat').click(); await loc('composer').waitFor({ timeout: 30000 }); await wait(1500); };

await step(0, 'Setup: none (nothing seeded); markers carry the run stamp', async () => {
  await openApp('chat', loc('composer'));
  info('markers', { MARK, MARKW, MARKC, NOTE });
});

await step(1, 'Settings › General › Default Modules › Ask User on under Chats', async () => {
  await openApp('settings/project-general', loc('general'));
  await wait(2000);
  const text = await loc('general').innerText();
  info('Settings › General sections', text.split('\n').filter(l => /^[A-Z &()]{6,}$/.test(l.trim())));
  await expect('Settings › General has a Default Modules section with an Ask User row (Chats / Agents switches), as in the old app',
    /DEFAULT MODULES/i.test(text) && /Ask User/.test(text), text.slice(0, 400));
  askDefaultBefore = await loc('askDefault').isChecked();
  info('Ask User / Chats before the journey', askDefaultBefore);
  await expect('the Ask User switch under Chats is on', await setAskDefault(true), await loc('askDefault').isChecked());
  await shot('1-default', page.getByTestId('default-module-ask_user'));
});

await step(2, 'Reload Settings › General', async () => {
  await page.reload(); await loc('general').waitFor({ timeout: 30000 }); await wait(1500);
  const text = await loc('general').innerText();
  askDefaultNow = await loc('askDefault').isChecked();
  await expect('after a reload the Ask User (Chats) default is still on', /Ask User/.test(text) && askDefaultNow, text.slice(0, 200));
});

await step(3, 'New chat → + → Modules: Ask User state; To completion off', async () => {
  await openApp('chat', loc('composer'));
  await openModules();
  const on = await askUserOn();
  await shot('3-modules', page.getByTestId('plus-submenu-paper'));
  // Ask User in a new chat follows Settings › General › Default Modules › Ask User / Chats: on there → on here, off there → off here.
  await expect('a new chat starts with Ask User as the Chats default in Settings › General says (on after step 1)', on === (askDefaultNow === true), { askUser: on, chatsDefault: askDefaultNow }, { defect: 'D24' });
  // NG way to turn it on for this chat (the flow the rest of the journey uses)
  if (!on) { await loc('moduleRow', 'Ask User').click(); await wait(1200); }
  await expect('+ → Modules → Ask User can be switched on for the chat', await askUserOn(), await askUserOn());
  await closeMenus();
  const c = await completionOff();
  await shot('3-completion', loc('completion'));
  await expect('the To completion chip is off, so the run waits for the card', c === 'off', c);
});

await step(4, 'Send the trip prompt', async () => {
  await sendText(PROMPT(`ASK-${RUN}`, MARK));
  const n = await waitCard();
  chatA = (page.url().match(/\/chat\/(\d+)/) || [])[1] || null;
  info('chat', chatA);
  await expect('the run pauses and a question card appears under the reply', n > 0, { cards: n, url: page.url() });
  await shot('4-card', loc('question', 0).locator('xpath=ancestor::div[2]'));
});

await step(5, 'Question 1 (required, single choice)', async () => {
  const prog = await loc('progress').innerText().catch(() => '');
  await expect('the card shows "Question 1 of 3"', /Question 1 of 3/.test(prog), prog);
  const q = await loc('question', 0).innerText();
  await expect('the options are Oslo / Tromso / Bergen', ['Oslo', 'Tromso', 'Bergen'].every(o => q.includes(o)), q);
  await expect('no Back on the first question', !(await loc('back').isVisible().catch(() => false)), 'back hidden');
  await expect('Next is disabled until the required question is answered', await loc('next').isDisabled(), 'next disabled');
  info('a free-text "Type another answer…" field on question 1 (shown when the model sends allow_other)', await loc('other', 0).isVisible().catch(() => false));
  info('old app: Skip button and a "1/3" stepper with arrows; NG: no Skip (parity difference)', { skip: await page.getByRole('button', { name: /^Skip$/ }).count() });
});

await step(6, 'Pick Tromso, pick it again, then pick Bergen', async () => {
  await loc('option', 0, 1).click(); await wait(400);
  const a = await picks(0); const nextA = !(await loc('next').isDisabled());
  await loc('option', 0, 1).click(); await wait(400);
  const b = await picks(0); const nextB = await loc('next').isDisabled();
  await loc('option', 0, 2).click(); await wait(400);
  const c = await picks(0);
  await expect('Tromso picked → Next enabled', a === '010' && nextA, { picks: a, nextEnabled: nextA });
  await expect('a second click on Tromso clears it → Next disabled again', b === '000' && nextB, { picks: b, nextDisabled: nextB });
  await expect('Bergen picked: only one option at a time, Next enabled', c === '001' && !(await loc('next').isDisabled()), c);
  info('old app: a pick moves straight to the next question; a second click does not clear it (parity difference)', c);
});

await step(7, 'Next → question 2 (multiple choice): Food and Hiking', async () => {
  await loc('next').click(); await wait(600);
  const prog = await loc('progress').innerText().catch(() => '');
  await expect('the card shows "Question 2 of 3"', /Question 2 of 3/.test(prog), prog);
  for (const o of [0, 2, 2, 2]) { await loc('option', 1, o).click(); await wait(300); }
  const p = await picks(1);
  await expect('Food and Hiking end up ticked (multi-select keeps both, untick/tick works)', p === '101', p);
});

await step(8, 'Back → question 1, then Next', async () => {
  await loc('back').click(); await wait(600);
  const q1 = await picks(0);
  await shot('8-back', loc('question', 0));
  await loc('next').click(); await wait(600);
  const q2 = await picks(1);
  await expect('Back keeps Bergen on question 1', q1 === '001', q1);
  await expect('Next keeps Food and Hiking on question 2', q2 === '101', q2);
});

await step(9, 'Next → question 3 (optional free text): type the note', async () => {
  await loc('next').click(); await wait(600);
  const prog = await loc('progress').innerText().catch(() => '');
  await expect('the card shows "Question 3 of 3"', /Question 3 of 3/.test(prog), prog);
  const opt = await loc('optional', 2).isVisible().catch(() => false);
  if (opt) await expect('question 3 is marked "(optional)"', opt, 'optional');
  else info('question 3 is not marked optional (the model did not send optional: true)', await loc('question', 2).innerText());
  await expect('Send answer is offered only on the last step (no Next)', await loc('submit').isVisible() && !(await loc('next').isVisible().catch(() => false)), 'submit visible');
  if (opt) await expect('with the optional note empty, Send answer is enabled', !(await loc('submit').isDisabled()), 'submit enabled');
  await loc('other', 2).fill(NOTE); await wait(400);
});

await step(10, 'Send answer', async () => {
  await loc('submit').click();
  const r = await waitReply(new RegExp(MARK), 150000);
  const sum = await poll(() => loc('summary').count(), n => n > 0, 30000, 1000);
  await shot('10-reply', await lastMessage());
  await expect('the card is gone after Send answer', !(await loc('submit').isVisible().catch(() => false)) && (await loc('anyCard').count()) === 0, await loc('anyCard').count());
  await expect('the answers summary (each question with its answer) shows under the reply without a reload', sum > 0, (await loc('summary').innerText().catch(() => '')).slice(0, 300), { defect: 'D25' });
  await expect('the reply uses the exact answers (city=Bergen, topics=Food,Hiking, note)', /city=Bergen/.test(r.text) && /topics=Food, ?Hiking/.test(r.text) && r.text.includes(NOTE), r.text.slice(-400));
  await expect("the reply ends with this run's marker", r.text.includes(MARK), r.text.slice(-200));
});

await step(11, 'Reload', async () => {
  await page.reload(); await loc('composer').waitFor({ timeout: 60000 }); await wait(3000);
  const r = await waitReply(null, 30000);
  await expect('the answers summary is there after the reload', await loc('summary').isVisible().catch(() => false), (await loc('summary').innerText().catch(() => '')).slice(0, 200));
  await expect('the card does not come back', (await loc('anyCard').count()) === 0, await loc('anyCard').count());
  await expect('the reply and its marker are kept', r.text.includes(MARK) && /city=Bergen/.test(r.text), r.text.slice(-200));
});

await step(12, 'Follow-up: "Repeat my city in one word"', async () => {
  await sendText(`Repeat my city in one word. End with a line that is exactly: Ref: QA5-C9F-${RUN}`);
  const r = await waitReply(new RegExp(`QA5-C9F-${RUN}`), 120000);
  await expect('the follow-up is answered with Bergen (the chat still works after the resume)', /Bergen/.test(r.text), r.text.slice(0, 200));
  await expect('no new question card', (await loc('anyCard').count()) === 0, await loc('anyCard').count());
});

await step(13, 'New chat, same prompt, leave it while it waits, come back and answer', async () => {
  await newChat2();
  await setAskUser(true);
  await expect('To completion is off in this chat', (await completionOff()) === 'off', await completionOn());
  await sendText(PROMPT(`ASKW-${RUN}`, MARKW));
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  chatW = (page.url().match(/\/chat\/(\d+)/) || [])[1];
  await page.goto(`${BASE}/app/chat/${chatA}`); await loc('composer').waitFor({ timeout: 60000 });
  const kind = await poll(() => loc('rowGlyph', chatW).getAttribute('data-kind').catch(() => null), k => k === 'needs_you', 150000, 2000);
  await shot('13-row', loc('row', chatW));
  const title = await loc('rowGlyph', chatW).getAttribute('title').catch(() => null);
  await expect('while it waits, the chat row shows the "needs you" mark', kind === 'needs_you', { kind, title });
  info('group caption', await loc('needsYou').innerText().catch(() => null));
  await loc('row', chatW).click(); await wait(2500);
  await expect('on return the card can still be answered', (await loc('anyCard').count()) > 0 && !(await loc('option', 0, 0).isDisabled()), await loc('anyCard').count());
  await loc('option', 0, 0).click(); await wait(300); await loc('next').click(); await wait(400);
  await loc('option', 1, 1).click(); await wait(300); await loc('next').click(); await wait(400);
  await loc('submit').click();
  const r = await waitReply(new RegExp(MARKW), 150000);
  await expect('answering produces the reply with the marker (city=Oslo)', /city=Oslo/.test(r.text) && r.text.includes(MARKW), r.text.slice(-250));
});

await step(14, 'Control: Ask User off → new chat → same prompt', async () => {
  // As in the old app: the Chats default in Settings › General goes off first, then a new chat is opened.
  await openApp('settings/project-general', loc('general'));
  await loc('askDefault').waitFor({ timeout: 30000 });
  await expect('Settings › General › Default Modules › Ask User / Chats is off', (await setAskDefault(false)) === false, await loc('askDefault').isChecked());
  await openApp('chat', loc('composer'));
  await newChat2();
  const s = await setAskUser(false);
  await expect('+ → Modules shows Ask User off', s === false, s);
  await expect('To completion is off in this chat', (await completionOff()) === 'off', await completionOn());
  await sendText(PROMPT(`ASKC-${RUN}`, MARKC));
  const r = await poll(async () => (await loc('anyCard').count()) ? { card: true } : await lastReply(), x => x.card || (!x.user && x.done), 150000, 1500);
  await wait(3000);
  await shot('14-reply', await lastMessage());
  await expect('no question card without Ask User', (await loc('anyCard').count()) === 0, r.card ? 'CARD' : (r.text || '').slice(0, 300), { defect: 'D47' });
  await expect('the model answers in plain text and the chat does not hang', !r.card && r.done && (r.text || '').trim().length > 0, (r.text || '').slice(0, 300), { defect: 'D47' });
});

await step(15, 'Clean-up: the project default back to its first state', async () => {
  await openApp('settings/project-general', loc('general'));
  await loc('askDefault').waitFor({ timeout: 30000 });
  const back = askDefaultBefore ?? true;
  await expect('Ask User / Chats is back to its state before step 1', (await setAskDefault(back)) === back, { before: askDefaultBefore, now: await loc('askDefault').isChecked() });
  info('chats of the run', { chats: [chatA, chatW] });
});
