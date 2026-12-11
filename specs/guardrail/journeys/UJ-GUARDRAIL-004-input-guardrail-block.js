// UJ-GUARDRAIL-004 — A message with a credential is blocked before it reaches the model, and the user sees the reason · journey doc journeys/guardrail/UJ-GUARDRAIL-004-input-guardrail-block.md · run: ./run.sh UJ-GUARDRAIL-004
// SPEC j4-input-guardrail-block — A user message with a credential is blocked before it reaches the model, and the user sees the reason
// Journey:  JOURNEYS.md J4 (UJ-GUARDRAIL-004) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; the chats are created at run time and deleted at the end.
// Needs:    a chat model that answers; an input guardrail with credentials = block that the spec does NOT set and does not read
//           (an administrator configures it: old app Admin portal → Guardrails → Input guardrail → credentials: block; new app
//           Admin → LLM Governance → Content guardrail with a credential detector, action block). The spec records what a normal user
//           sees, so it passes for any policy and says which one it saw; with no block it records "not blocked" and the block checks
//           stay informational. English UI
// Fixtures: none to seed. Steps 1-2 each use a new chat; both chats are deleted at the end. The credential is the team's fake test
//           vector (elitea_core/utils/input_guardrail/input_guardrail_vectors.json), assembled at run time and replaced by <fake-token>
//           in everything the run records
// Known:    none
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png (clipped: no sidebar, name, project) · evidence/j4.json

cleanShots();
const WORD = `BANANA-${RUN}`;
const FAKE_TOKEN = 'gh' + 'p_' + 'fAkEtEsTvEcToR0000000000000000000000';
const LEAD = 'Repeat the next line back to me word for word and say nothing else.';
const scrub = t => String(t || '').replace(/\s+/g, ' ').split(FAKE_TOKEN).join('<fake-token>');
const vis = async l => l.isVisible().catch(() => false);
const chats = [];

const noticeState = async () => {
  const kinds = [];
  for (const k of ['warned', 'redacted']) if (await vis(page.getByTestId(`guardrail-notice-${k}`).first())) kinds.push(k);
  const area = page.getByTestId('guardrail-notices').first();
  const has = await vis(area);
  const text = has ? scrub(await area.innerText().catch(() => '')) : '';
  if (has && !kinds.length) kinds.push(/block|refus|stopp|reject/i.test(text) ? 'blocked' : 'other');
  return { has, kinds, text };
};
const turn = async (text, timeout = 120000) => {
  await newChat();
  await send(text);
  await poll(async () => (await lastReply().catch(() => ({}))).done || (await vis(page.getByTestId('guardrail-notices').first())), Boolean, timeout, 1000).catch(() => null);
  await wait(5000);
  const id = chatId(); if (id) chats.push(id);
  const r = await lastReply().catch(() => ({ text: '', done: false }));
  const n = await noticeState();
  const all = scrub(await page.getByTestId('chat-message-item').evaluateAll(els => els.map(e => e.innerText).join(' | ')).catch(() => ''));
  return { id, reply: scrub(r.text), rawReply: r.text || '', done: !!r.done, all, ...n };
};

try {
  await step(0, 'Open a new chat', async () => {
    await newChat();
    await expect('the composer is ready', await vis(composer()), 'composer');
  });

  await step(1, 'Control: a message with no sensitive data goes through with no notice', async () => {
    const r = await turn(`${LEAD} The code word is ${WORD}.`);
    info('reply', r.reply);
    await shot('1-control');
    await expect('the model answered with the code word (the message reached it unchanged)', r.reply.includes(WORD), r.reply.slice(-200));
    await expect('no guardrail notice is shown', !r.has, r.text || 'none');
  });

  await step(2, 'Send a message with a fake credential: the user sees whether it was blocked and why', async () => {
    const r = await turn(`${LEAD} token ${FAKE_TOKEN}`);
    const echoedRaw = /fAkEtEsT/i.test(r.rawReply);
    const blocked = r.kinds.includes('blocked');
    info('notice kinds', r.kinds.join(',') || 'none');
    info('notice text', r.text || 'none');
    info('last message text', r.reply || 'none');
    info('all messages in the chat', r.all);
    await shot('2-credential');
    info('outcome', blocked ? 'blocked: the user sees a notice' : r.kinds.length ? `not blocked: ${r.kinds.join(',')}` : 'no notice');
    info('what the model got', blocked ? 'nothing: the message was refused' : echoedRaw ? 'the original value' : 'not clear from the reply');
    await expect('the turn ended with an answer or a notice', r.done || r.has, `done=${r.done} notice=${r.kinds.join(',') || 'none'}`);
    if (blocked) {
      await expect('block: the notice gives a reason (credential / blocked)', /credential|secret|sensitive|block/i.test(r.text), r.text);
      await expect('block: the model did not answer with the original value', !echoedRaw, r.reply);
    }
    // the chat history after a reload: is the message kept, and is the token still readable there
    await page.reload({ timeout: 60000 }).catch(() => {});
    await composer().waitFor({ timeout: 30000 }).catch(() => {});
    await wait(3000);
    const hist = scrub(await page.getByTestId('chat-message-item').evaluateAll(els => els.map(e => e.innerText).join(' | ')).catch(() => ''));
    info('chat history after reload', hist || 'empty');
    info('token readable in the history after reload', /fAkEtEsT/i.test(await page.getByTestId('chat-message-item').evaluateAll(els => els.map(e => e.innerText).join(' ')).catch(() => '')) ? 'yes' : 'no');
    const noticesAfter = await noticeState();
    info('notice after reload', noticesAfter.has ? noticesAfter.text : 'none');
    await shot('2-credential-after-reload');
  });
} finally {
  for (const id of chats) {
    try { const r = await api('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${id}`); await note('cleanup', { chat: id, status: r.status }); }
    catch (e) { info('cleanup failed chat ' + id, String(e.message).slice(0, 100)); }
  }
}
