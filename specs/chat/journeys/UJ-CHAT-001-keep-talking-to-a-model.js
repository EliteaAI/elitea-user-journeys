// UJ-CHAT-001 — Ask a model and keep talking · journey doc journeys/chat/UJ-CHAT-001-keep-talking-to-a-model.md · run: ./run.sh UJ-CHAT-001
// SPEC j1-keep-talking-to-a-model — Ask a model and keep talking: new chat, default model, streamed reply, a follow-up
//                                  that uses earlier context, auto-name, reload, reopen from the list
// Journey:  JOURNEYS.md J1 (UJ-CHAT-001) · feature chat · written 2026-12-10 by marara-h
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a project with a default chat model (Settings › Models); nothing else
// Fixtures: none over the API: the conversation itself is the journey and is created in the UI (step 2). Its name
//           and the code word carry this run's stamp, so every run starts clean.
// Known:    D1 asserted at step 4 (no model retitle); D2 at step 3, only when the platform adds an automatic
//           continuation turn (raw <run_brief> prompt shown as the person's message)
// Evidence: evidence/j1-<VERDICT>.webm (whole journey) · evidence/j1-<step>.png (one per step) · evidence/j1.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

// Context, not memory: the code is written by the MODEL in its first reply (spelled out by us only as parts), so the
// follow-up can only answer it from the conversation history. No "remember" wording (it triggers the memory module
// and a goal-check continuation, both seen in run 12101307).
const CODE = `LYNX${RUN}`;               // what the follow-up must recall from turn 1's reply
const MARK = `Ref: QA5-C1-${RUN}`;       // proves the first reply answered this run's message
const Q1 = `Write an eight-line poem about a lighthouse. Name the lighthouse by joining the word LYNX and the number ${RUN} with no space, and use that name in line 3. Then end with a line that is exactly: ${MARK}`;
const Q2 = 'What name did you give the lighthouse in your poem? Answer with only the name.';
let defaultModel = '', convId = null;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new'),
  newChatAny: () => page.getByRole('button', { name: 'New chat' }).first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  modelName: () => page.getByTestId('model-selector-name').first(),
  userMsgs: () => page.getByTestId('user-message'),
  // messages the person typed: user bubbles without the platform's "Continued automatically" mark
  typedMsgs: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ hasNot: page.getByTestId('chat-message-continued-automatically') }),
  autoTurns: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') })
    .filter({ has: page.getByTestId('chat-message-continued-automatically') }),
  answers: () => page.getByTestId('answer-text-item'),
  stop: () => page.getByRole('button', { name: 'Stop generating' }),
  rail: () => page.getByTestId('shell-chats'),
  todayCaption: () => page.getByTestId('shell-chats-group')
    .filter({ has: page.locator('.shell-group-caption', { hasText: /^Today$/ }) }).locator('.shell-row-main').first(),
  row: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`).first(),
};
const clickNewChat = async () => {
  const b = (await loc('newChat').count()) ? loc('newChat').first() : loc('newChatAny');
  await b.click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000);
  await loc('composer').waitFor({ timeout: 30000 });
};
const openToday = async () => {
  await loc('rail').waitFor({ timeout: 20000 });
  const t = loc('todayCaption');
  if (await t.count() && (await t.getAttribute('aria-expanded')) === 'false') await t.click();
};
const rowName = async id => ((await loc('row', id).innerText().catch(() => '')) || '').split('\n')[0].trim();
// An automatic continuation (ADR-0045 goal check) is documented; its bubble must not show the platform's internal
// prompt markup as if the person had typed it. Passes trivially when the run needed no continuation.
const autoTurnCheck = async tag => {
  const n = await loc('autoTurns').count();
  const texts = []; for (let i = 0; i < n; i++) texts.push((await loc('autoTurns').nth(i).innerText()).replace(/\s+/g, ' ').slice(0, 300));
  if (n) await shot(`${tag}-auto-turn`, loc('autoTurns').first());
  info('automatic continuation turns', { count: n });
  if (n) await expect('an automatic continuation does not show raw <run_brief> prompt markup in a user bubble',
    texts.every(t => !/<\s*\/?\s*run_brief\s*>/.test(t)), texts[0], { defect: 'D2' });
};
// Assistant answer texts only (the question also contains the marker, so the transcript as a whole proves nothing).
const CUT = Q1.slice(0, 50).trim();   // the client's automatic name (the rail trims it)
const answerTexts = async () => { const n = await loc('answers').count(); const out = []; for (let i = 0; i < n; i++) out.push(await loc('answers').nth(i).innerText()); return out; };
const transcript = async () => (await page.getByTestId('chat-message-list').first().innerText().catch(() => '')) || '';

await step(0, 'Setup: the project default model (reference value only)', async () => {
  const r = await api('GET', `/configurations/models/${PID}?include_shared=true`);
  const items = (r.json && r.json.items) || [];
  const m = items.find(x => x.default === true) || items[0] || {};
  defaultModel = m.display_name || m.name || '';
  await note('reference', { defaultModel, models: items.length, code: CODE, marker: MARK });
});

await step(1, 'New chat: blank conversation with the default model', async () => {
  await openApp('chat', loc('composer'));
  await clickNewChat();
  await expect('composer is empty', (await loc('composer').inputValue()) === '', await loc('composer').inputValue());
  await expect('no messages in the new chat', (await loc('userMsgs').count()) === 0, String(await loc('userMsgs').count()));
  const shown = (await loc('modelName').innerText().catch(() => '')).trim();
  await expect('model chip shows the project default model', !!shown && shown !== 'None' && (!defaultModel || shown === defaultModel),
    `chip "${shown}" · project default "${defaultModel}"`);
});

await step(2, 'Send the first message: the reply streams in and ends with the marker', async () => {
  const box = loc('composer');
  await box.click(); await box.fill(Q1); await box.press('Enter');
  // Streaming: while the run is live the Stop button is shown and the answer text grows between samples.
  const lens = []; let sawStop = false;
  const t0 = Date.now();
  while (Date.now() - t0 < 120000) {
    const running = await loc('stop').isVisible().catch(() => false);
    sawStop = sawStop || running;
    const n = await loc('answers').count();
    const len = n ? (await loc('answers').last().innerText().catch(() => '')).length : 0;
    lens.push(len);
    if (lens.length === 4) await shot('2-streaming');
    if (!running && len > 0 && lens.length > 2 && (await lastReply()).done) break;
    await wait(400);
  }
  const grew = new Set(lens.filter(x => x > 0)).size >= 2;
  await expect('a live run is shown while the reply is produced (Stop button)', sawStop, `stop seen: ${sawStop}`);
  await expect('the reply text appears progressively (streamed)', grew, `answer lengths: ${lens.filter(x => x > 0).slice(0, 12).join(',')}… (${lens.length} samples)`);
  const r = await waitReply(/Ref: QA5-C1-/, 60000);
  await shot('2-reply', await lastMessage());
  await expect('the reply ends with this run\'s marker', r.text.includes(MARK), r.text.slice(-300));
  convId = await poll(() => chatId(), Boolean, 20000);
  await expect('the chat is saved: URL is /chat/<id>', !!convId, page.url());
  await expect('the composer is empty and usable again', (await loc('composer').inputValue()) === '' && await loc('composer').isEditable(), '');
});

await step(3, 'Follow-up: the answer uses the earlier context', async () => {
  await send(Q2);
  const r = await waitReply(null, 120000);
  await shot('3-reply', await lastMessage());
  await expect('the follow-up reply recalls the name from the first reply (conversation context)', r.text.includes(CODE), r.text.slice(-300));
  await expect('both of my messages are in the transcript', (await loc('typedMsgs').count()) === 2, String(await loc('typedMsgs').count()));
  await autoTurnCheck('3');
});

await step(4, 'Auto-name: the conversation appears in the Chats list with a name taken from the exchange', async () => {
  await openToday();
  const row = loc('row', convId);
  await row.waitFor({ timeout: 20000 }).catch(() => {});
  await expect('the conversation has a row in the Chats list (Today)', await row.isVisible().catch(() => false), `row ${convId}`);
  // The client names it from the first message (≤50 chars); once the first answer is in, the server may retitle it.
  const name = await poll(() => rowName(convId), n => !!n && n !== 'New Chat', 30000, 1000);
  await shot('4-row', row);
  await expect('the row has an automatic name (not empty, not "New Chat")', !!name && name !== 'New Chat', name);
  // Client contract 1.24 (useAutoConversationName): once the first answer is in, the default model retitles the chat;
  // the old app shortens it too, by a keyword rule ("Write eight-line poem about lighthouse."). Wait up to 45 s.
  const titled = await poll(() => rowName(convId), n => !!n && n !== CUT && n !== 'New Chat', 45000, 1500);
  await shot('4-row-titled', row);
  await expect('the chat is retitled from its first exchange (not left as the cut of the first message)',
    !!titled && titled !== CUT, `first "${name}" · after 45 s "${titled}"`, { defect: 'D1' });
});

let nameBefore = '';
await step(5, 'Reload: the whole conversation is still there', async () => {
  nameBefore = await rowName(convId);
  await page.reload({ timeout: 60000 });
  await loc('composer').waitFor({ timeout: 60000 });
  await poll(() => loc('answers').count(), n => n >= 2, 30000);
  await expect('URL still points at the same chat', chatId() === convId, page.url());
  await expect('both of my messages are shown after reload', (await loc('typedMsgs').count()) === 2, String(await loc('typedMsgs').count()));
  const a = await answerTexts();
  await expect('the first reply with its marker is shown after reload', a.some(t => t.includes(MARK)), a.map(t => t.slice(-120)).join(' | '));
  await expect('the follow-up reply is shown after reload', (a[a.length - 1] || '').includes(CODE), (a[a.length - 1] || '').slice(-200));
});

await step(6, 'Reopen from the Chats list: leave for a new chat, select the row, the history is back', async () => {
  await clickNewChat();
  await expect('left the conversation (blank new chat)', (await loc('userMsgs').count()) === 0, page.url());
  await openToday();
  const row = loc('row', convId);
  const name = await rowName(convId);
  await expect('the row keeps its name', !!name && name === nameBefore, `before "${nameBefore}" · now "${name}"`);
  await row.click();
  await poll(() => chatId(), id => id === convId, 20000);
  await poll(() => loc('answers').count(), n => n >= 2, 30000);
  const a = await answerTexts();
  await expect('the selected row opens the same chat', chatId() === convId, page.url());
  await expect('the history is back: first reply with marker, follow-up with the name', a.some(t => t.includes(MARK)) && (a[a.length - 1] || '').includes(CODE), a.map(t => t.slice(-120)).join(' | '));
});
