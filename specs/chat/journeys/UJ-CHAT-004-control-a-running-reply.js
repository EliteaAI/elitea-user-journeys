// UJ-CHAT-004 — Stay in control of a running reply · journey doc journeys/chat/UJ-CHAT-004-control-a-running-reply.md · run: ./run.sh UJ-CHAT-004
// SPEC j4-control-a-running-reply — Stay in control of a running reply: queue messages while it runs, edit/remove
//                                   them, stop the reply (button, Esc Esc, Send now), decide what the waiting ones do
// Journey:  JOURNEYS.md J4 (UJ-CHAT-004) · feature chat · written 2026-12-11 by marara-h
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4
// Needs:    a project with a default chat model that streams for >40 s on a 250-line poem; nothing else
// Fixtures: none over the API: the conversations are the journey (UI). Markers carry this run's stamp.
// Known:    D8 asserted at step 9 (Esc Esc does not stop the reply; the Stop button does — ctrl-esc-stop)
// Evidence: evidence/j4-<VERDICT>.webm (whole journey) · evidence/j4-<step>.png (one per step) · evidence/j4.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const long = code => `Write a detailed 250-line poem about ${code.topic}, one short numbered line each, do not skip or shorten any line. Then end with a line that is exactly: Ref: QA5-${code.tag}-${RUN}`;
const P1 = long({ topic: 'a river', tag: 'C4A' }), PS = long({ topic: 'mountains', tag: 'C4S' });
const PX = long({ topic: 'the desert', tag: 'C4X' }), PN = long({ topic: 'the ocean', tag: 'C4N' });
const Q1 = `QA5-Q1-${RUN} also name one fish`, Q2 = `QA5-Q2-${RUN} also name one bird`, Q2E = `QA5-Q2E-${RUN} also name one tree`;
const Q3 = `QA5-Q3-${RUN} also name one insect`;
const S1 = `QA5-S1-${RUN} name one peak`, S2 = `QA5-S2-${RUN} name one valley`, N1 = `QA5-N1-${RUN} answer only: N1 done`;
let chat1 = null;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  queue: () => page.getByTestId('chat-queued-messages'),
  qRows: () => page.getByTestId('chat-queued-messages').locator('[data-testid="chat-steering-item"], [data-testid="queued-message"]'),
  qRow: text => page.getByTestId('chat-queued-messages').locator('[data-testid="chat-steering-item"], [data-testid="queued-message"]').filter({ hasText: text }).first(),
  sendNow: row => row.getByTestId('queued-send-now'),
  edit: row => row.getByTestId('queued-edit'),
  remove: row => row.getByTestId('queued-remove'),
  plus: () => page.getByTestId('plus-menu-button'),
  attach: () => page.getByTestId('plus-menu-attachments'),
  offer: () => page.getByTestId('chat-steering-offer'),
  offerText: () => page.getByTestId('chat-steering-offer-text'),
  offerSend: () => page.getByTestId('chat-steering-offer-send'),
  userBodies: () => page.getByTestId('user-message'),
  list: () => page.getByTestId('chat-message-list').first(),
};
const running = () => stopBtn().isVisible().catch(() => false);
const qTexts = async () => (await loc('qRows').allInnerTexts().catch(() => [])).map(t => t.trim().split('\n')[0]);
const qCount = () => loc('qRows').count();
const userTexts = async () => (await loc('userBodies').allInnerTexts().catch(() => [])).map(t => t.replace(/\s+/g, ' ').trim());
const firstReply = async () => (await page.getByTestId('chat-message-item').filter({ has: page.getByTestId('application-answer') }).first().getByTestId('answer-text-item').last().innerText().catch(() => '')) || '';
const listText = async () => (await loc('list').innerText().catch(() => '')) || '';
const order = (hay, parts) => { let i = -1; for (const p of parts) { const j = hay.indexOf(p, i + 1); if (j < 0) return false; i = j; } return true; };
// Type into the composer and press Enter WITHOUT send()'s "a new message row appeared" wait (a queued message adds none).
async function queueMsg(text) {
  const box = composer(); await box.click(); await box.fill(text); await box.press('Enter');
  await poll(async () => (await qTexts()).some(t => t.includes(text.slice(0, 14))), Boolean, 10000, 250);
}
// Start a long reply in a fresh chat and wait until it is running.
async function startLong(prompt) {
  await newChat(); await send(prompt);
  return poll(running, Boolean, 30000, 200);
}
const growing = async (ms = 2500) => { const a = (await lastReply()).text; await wait(ms); return (await lastReply()).text !== a; };

await step(0, 'Setup: none (the chats are the journey, created in the UI)', async () => {
  await note('markers', { run: RUN, P1: 'C4A', PS: 'C4S', PX: 'C4X', PN: 'C4N', Q1, Q2, Q2E, Q3, S1, S2, N1 });
});

await step(1, 'New chat, send a long request: Stop shows, the message box stays editable', async () => {
  const live = await startLong(P1);
  chat1 = chatId();
  await expect('Stop generating is shown while the reply runs', live, `running=${live}`);
  await expect('the message box stays editable during the run', await composer().isEditable(), '');
});

await step(2, 'While it runs, send Q1, Q2, Q3: a Queued list with Send now / Edit / Remove', async () => {
  const usersBefore = (await userTexts()).length;
  for (const q of [Q1, Q2, Q3]) await queueMsg(q);
  const t = await qTexts(), uNow = await userTexts(), lNow = await listText();   // read at once: the turn may settle soon
  info('reply still running after queueing', await running());
  await shot('2-queue', loc('queue'));
  await expect('the Queued list holds Q1, Q2, Q3 in that order', t.length === 3 && order(t.join('|'), [`Q1-${RUN}`, `Q2-${RUN}`, `Q3-${RUN}`]), t);
  await expect('the list is captioned "Queued"', /^Queued/.test((await loc('queue').innerText().catch(() => '')).trim()), '');
  const r = loc('qRow', `Q1-${RUN}`);
  await expect('each row has Send now, Edit and Remove', (await loc('sendNow', r).count()) === 1 && (await loc('edit', r).count()) === 1 && (await loc('remove', r).count()) === 1, '');
  await expect('the message box is empty again', (await composer().inputValue()) === '', await composer().inputValue());
  await expect('nothing queued reached the transcript yet', uNow.length === usersBefore && !lNow.includes(`Q1-${RUN}`), uNow.map(x => x.slice(0, 60)));
});

await step(3, 'Edit Q2 → change it to Q2E and send: list reads Q1, Q3, Q2E', async () => {
  const r = loc('qRow', `Q2-${RUN}`);
  await r.hover(); await loc('edit', r).click();
  const val = await poll(() => composer().inputValue(), v => v.includes(`Q2-${RUN}`), 5000, 200);
  await expect('Edit puts Q2 back into the message box', val.includes(`Q2-${RUN}`), val);
  await expect('Q2 leaves the list', !(await qTexts()).some(t => t.includes(`Q2-${RUN}`)), await qTexts());
  await composer().fill(Q2E); await composer().press('Enter');
  const t = await poll(qTexts, x => x.some(y => y.includes(`Q2E-${RUN}`)), 10000, 250);
  await expect('after the send the list reads Q1, Q3, Q2E', t.length === 3 && order(t.join('|'), [`Q1-${RUN}`, `Q3-${RUN}`, `Q2E-${RUN}`]), t);
});

await step(4, 'Remove Q3: list reads Q1, Q2E', async () => {
  const r = loc('qRow', `Q3-${RUN}`);
  await r.hover(); await loc('remove', r).click();
  const t = await poll(qTexts, x => !x.some(y => y.includes(`Q3-${RUN}`)), 10000, 250);
  await expect('the list reads Q1, Q2E', t.length === 2 && order(t.join('|'), [`Q1-${RUN}`, `Q2E-${RUN}`]), t);
});

await step(5, 'While it runs, open +: Attach Files is disabled', async () => {
  const live = (await running()) && !(await firstReply()).includes(`QA5-C4A-${RUN}`);
  info('first reply still running when + was opened', live);
  await loc('plus').click(); await loc('attach').waitFor({ timeout: 10000 });
  const dis = await loc('attach').getAttribute('aria-disabled');
  await shot('5-plus', page.getByTestId('plus-menu-paper'));
  if (live) await expect('Attach Files is disabled while the reply runs', dis === 'true', `aria-disabled=${dis}`);
  await page.keyboard.press('Escape'); await wait(400);
});

await step(6, 'Let the reply finish: the queue is delivered in order, Q3 never appears', async () => {
  await poll(async () => (await firstReply()).includes(`QA5-C4A-${RUN}`) || (await qCount()) === 0, Boolean, 240000, 1000);
  const r1 = await firstReply();
  await expect('the first reply ends with its marker', r1.includes(`QA5-C4A-${RUN}`), r1.slice(-160));
  await poll(qCount, n => n === 0, 180000, 1000);
  await expect('the Queued list is empty', (await qCount()) === 0, await qTexts());
  await poll(async () => (await listText()).includes(`Q2E-${RUN}`), Boolean, 60000, 1000);
  await poll(async () => !(await running()) && (await lastReply()).done && !(await lastReply()).user, Boolean, 240000, 1500);
  const all = await listText(), u = await userTexts();
  await shot('6-transcript', loc('list'));
  await expect('Q1 then Q2E reach the transcript, in that order', order(all, [`QA5-C4A-${RUN}`, `Q1-${RUN}`, `Q2E-${RUN}`]), u);
  await expect('the removed Q3 and the edited-away Q2 text never appear', !all.includes(`Q3-${RUN}`) && !all.includes(`Q2-${RUN} also name one bird`), '');
  info('how the queue was delivered (user bubbles)', u.map(x => x.slice(0, 80)));
  const last = await lastReply();
  await expect('the delivered messages get an answer', !last.user && last.done && last.text.trim().length > 0, last.text.slice(-160));
});

await step(7, 'New long request, queue S1 and S2, click Stop: the app asks before sending them', async () => {
  const live = await startLong(PS);
  await expect('the reply runs', live, '');
  await queueMsg(S1); await queueMsg(S2);
  await stopBtn().click();
  const stopped = await poll(async () => !(await running()), Boolean, 30000, 300);
  await expect('Stop ends the reply (Stop generating gone)', stopped, '');
  await loc('offer').waitFor({ timeout: 60000 }).catch(() => {});
  const ot = (await loc('offer').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('7-offer', loc('offer'));
  await expect('the app asks before sending the waiting messages', /Send them as the next message\?/.test(ot), ot.slice(0, 300));
  await expect('the offer lists S1 and S2', ot.includes(`S1-${RUN}`) && ot.includes(`S2-${RUN}`), ot.slice(0, 300));
  await wait(3000);
  await expect('nothing was sent by itself', !(await userTexts()).some(t => t.includes(`S1-${RUN}`)), await userTexts());
  info('partial reply kept after Stop (chars)', (await lastReply()).text.length);
});

await step(8, 'Send in the offer: S1 and S2 go as the next message and get an answer', async () => {
  await loc('offerSend').click();
  await poll(async () => (await userTexts()).some(t => t.includes(`S1-${RUN}`)), Boolean, 30000, 500);
  await poll(async () => (await loc('offer').count()) === 0, Boolean, 60000, 500);
  await poll(async () => !(await running()) && (await lastReply()).done && !(await lastReply()).user, Boolean, 240000, 1500);
  const all = await listText();
  await expect('S1 then S2 are in the transcript after the stopped reply', order(all, [`QA5-C4S-${RUN}`, `S1-${RUN}`, `S2-${RUN}`]), (await userTexts()).map(x => x.slice(0, 60)));
  await expect('the offer is gone', (await loc('offer').count()) === 0, '');
  const last = await lastReply();
  await expect('they get an answer', !last.user && last.done && last.text.trim().length > 0, last.text.slice(-160));
});

await step(9, 'New long request, press Esc twice: the reply stops', async () => {
  const live = await startLong(PX);
  await expect('the reply runs', live, '');
  await poll(async () => (await lastReply()).text.length > 40, Boolean, 60000, 300);
  await composer().click();   // not a page click: (5,5) is the logo, which opens a new chat (false 'stopped' in run 12111304)
  await page.keyboard.press('Escape'); await wait(150); await page.keyboard.press('Escape');
  const at = chatId();
  const stopped = await poll(async () => !(await running()), Boolean, 30000, 300);
  await expect('still on the same chat (Esc Esc did not navigate)', chatId() === at, page.url());
  await expect('Esc Esc ends the reply (Stop generating gone)', stopped, '', { defect: 'D8' });
  await wait(1500);
  await expect('the reply stops growing', !(await growing(4000)), (await lastReply()).text.slice(-120), { defect: 'D8' });
  if (await running()) { await stopBtn().click(); await poll(async () => !(await running()), Boolean, 30000, 300); }   // D8: leave no run behind
});

await step(10, 'New long request, queue N1, Send now: the reply stops and N1 is sent next', async () => {
  const live = await startLong(PN);
  await expect('the reply runs', live, '');
  await queueMsg(N1);
  const r = loc('qRow', `N1-${RUN}`);
  await r.hover(); await loc('sendNow', r).click();
  await poll(async () => (await userTexts()).some(t => t.includes(`N1-${RUN}`)), Boolean, 60000, 500);
  await expect('N1 is sent as the next message', (await userTexts()).some(t => t.includes(`N1-${RUN}`)), (await userTexts()).map(x => x.slice(0, 60)));
  await poll(async () => !(await running()) && (await lastReply()).done && !(await lastReply()).user, Boolean, 240000, 1500);
  const all = await listText();
  const before = all.slice(0, all.indexOf(`N1-${RUN}`));   // the prompt itself holds the marker once
  await expect('the ocean reply was cut short (its marker only in the prompt, not in a reply before N1)', before.split(`QA5-C4N-${RUN}`).length - 1 === 1, before.slice(-160));
  const last = await lastReply();
  await expect('N1 gets an answer', !last.user && last.done && last.text.trim().length > 0, last.text.slice(-160));
  await expect('the queue is empty', (await qCount()) === 0, await qTexts());
});

await step(11, 'Reload the first chat: its history is intact', async () => {
  await openApp(`chat/${chat1}`, page.getByTestId('chat-message-item').first());
  await poll(async () => (await listText()).includes(`Q2E-${RUN}`), Boolean, 30000, 800);
  await wait(1500);
  const all = await listText();
  await expect('C4A, Q1, Q2E are there in order after reload', order(all, [`QA5-C4A-${RUN}`, `Q1-${RUN}`, `Q2E-${RUN}`]), (await userTexts()).map(x => x.slice(0, 60)));
  const u = await userTexts(), n = k => u.filter(x => x.includes(k)).length;
  await expect('each typed message appears once (user messages)', n(`QA5-C4A-${RUN}`) === 1 && n(`Q1-${RUN}`) === 1 && n(`Q2E-${RUN}`) === 1, u.map(x => x.slice(0, 60)));
  await expect('Q3 and the original Q2 are absent', !all.includes(`Q3-${RUN}`) && !all.includes(`Q2-${RUN} also`), '');
});
