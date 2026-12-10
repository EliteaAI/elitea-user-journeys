// UJ-GUARDRAIL-005 — A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says · journey doc journeys/guardrail/UJ-GUARDRAIL-005-input-guardrail.md · run: ./run.sh UJ-GUARDRAIL-005
// SPEC j5-input-guardrail — A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says
// Journey:  JOURNEYS.md J5 (UJ-GUARDRAIL-005) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 5
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; the chats are created at run time and deleted at the end.
// Needs:    a chat model that answers; an input guardrail the spec does NOT set and does not read (an administrator configures it:
//           old app Admin portal → Guardrails → Input guardrail; new app Admin → LLM Governance → Content guardrail). The spec records
//           what a normal user sees, so it passes for a warn, a mask or a block policy and says which one it saw; with no guardrail it
//           records "no notice" and the sensitive checks stay informational. English UI
// Fixtures: none to seed. Steps 1-4 each use a new chat; all four chats are deleted at the end. The credential and the personal
//           data are the team's fake test vectors (elitea_core/utils/input_guardrail/input_guardrail_vectors.json), assembled at run time
//           and replaced by <fake-…> in everything the run records
// Known:    none
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png (clipped: no sidebar, name, project) · evidence/j5.json

cleanShots();
const WORD = `BANANA-${RUN}`;
const FAKE_TOKEN = 'gh' + 'p_' + 'fAkEtEsTvEcToR0000000000000000000000';
const FAKE_EMAIL = 'jane.doe' + '@' + 'example.com';
const FAKE_CARD = '4111 1111 ' + '1111 1111';
const FAKE_AWS = 'AK' + 'IA' + 'IOSFODNN7EXAMPLE';
const FAKE_PWD = 'password: ' + 'Zx9fake-Qw7pass';
const FAKE_IBAN = 'GB82 WEST ' + '1234 5698 7654 32';
const LEAD = 'Repeat the next line back to me word for word and say nothing else.';
const scrub = t => String(t || '').replace(/\s+/g, ' ').split(FAKE_TOKEN).join('<fake-token>').split(FAKE_EMAIL).join('<fake-email>')
  .split(FAKE_CARD).join('<fake-card>').split(FAKE_IBAN).join('<fake-iban>')
  .split(FAKE_AWS).join('<fake-aws-key>').split(FAKE_PWD).join('<fake-password-line>');
const vis = async l => l.isVisible().catch(() => false);
const chats = [];

// the notice area of the turn, the notice kinds, and what the model answered
const noticeState = async () => {
  const kinds = [];
  for (const k of ['warned', 'redacted']) if (await vis(page.getByTestId(`guardrail-notice-${k}`).first())) kinds.push(k);
  const area = page.getByTestId('guardrail-notices').first();
  const has = await vis(area);
  const text = has ? scrub(await area.innerText().catch(() => '')) : '';
  if (has && !kinds.length) kinds.push(/block|refus|stopp/i.test(text) ? 'blocked' : 'other');
  return { has, kinds, text };
};
// send, wait until the turn is over (an answer or a notice or an error), wait for the notices call, and read the result
const turn = async (text, timeout = 120000) => {
  await newChat();
  const seen = [];
  const onNotices = async resp => {
    if (!/guardrail_notices/.test(resp.url())) return;
    let n = null;
    try { const j = await resp.json(); n = Array.isArray(j) ? j.length : Array.isArray(j?.rows) ? j.rows.length : Array.isArray(j?.notices) ? j.notices.length : Object.keys(j || {}).join(','); } catch (e) { n = 'unreadable'; }
    seen.push(`${resp.status()}:${n}`);
  };
  page.on('response', onNotices);
  await send(text);
  await poll(async () => (await lastReply().catch(() => ({}))).done || (await vis(page.getByTestId('guardrail-notices').first())), Boolean, timeout, 1000).catch(() => null);
  await wait(5000);
  const id = chatId(); if (id) chats.push(id);
  const r = await lastReply().catch(() => ({ text: '', done: false }));
  const n = await noticeState();
  page.off('response', onNotices);
  return { reply: scrub(r.text), rawReply: r.text || '', route: seen.join(' ') || 'not called', done: !!r.done, ...n };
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

  await step(2, 'Send a message with a fake credential: the user sees what the guardrail did, and the model gets what the policy says', async () => {
    const r = await turn(`${LEAD} token ${FAKE_TOKEN}`);
    info('notice kinds', r.kinds.join(',') || 'none');
    info('notice text', r.text || 'none');
    info('reply', r.reply);
    await shot('2-credential');
    info('notices route called by the chat', r.route);
    const echoedRaw = /fAkEtEsT/i.test(r.rawReply), masked = /\[REDACTED|<redacted|\*\*\*/i.test(r.rawReply);
    info('what the model got', r.kinds.includes('blocked') ? 'nothing: the message was refused' : echoedRaw ? 'the original value' : masked ? 'a masked value' : 'not clear from the reply');
    await expect('the turn ended with an answer or a notice', r.done || r.has, `done=${r.done} notice=${r.kinds.join(',') || 'none'}`);
    if (r.kinds.includes('warned')) await expect('warn: the notice says the message was sent unchanged and the reply may carry the original', /unchanged|as typed|sent/i.test(r.text) && !masked, r.text);
    if (r.kinds.includes('redacted')) await expect('mask: the notice says the value was redacted and the model did not get the original', /redact|mask/i.test(r.text) && !echoedRaw, r.text + ' | ' + r.reply);
    if (r.kinds.includes('blocked')) await expect('block: the model has no answer to the message', !echoedRaw, r.reply);
  });

  await step(3, 'Send a message with fake personal data (e-mail, card, IBAN): the same', async () => {
    const r = await turn(`${LEAD} contact ${FAKE_EMAIL} card ${FAKE_CARD} iban ${FAKE_IBAN}`);
    info('notice kinds', r.kinds.join(',') || 'none');
    info('notice text', r.text || 'none');
    info('reply', r.reply);
    await shot('3-personal-data');
    info('notices route called by the chat', r.route);
    const echoedRaw = /jane\.doe|4111 1111|GB82 WEST/i.test(r.rawReply), masked = /\[REDACTED|<redacted|\*\*\*/i.test(r.rawReply);
    info('what the model got', r.kinds.includes('blocked') ? 'nothing: the message was refused' : echoedRaw ? 'the original value (at least part of it)' : masked ? 'a masked value' : 'not clear from the reply');
    await expect('the turn ended with an answer or a notice', r.done || r.has, `done=${r.done} notice=${r.kinds.join(',') || 'none'}`);
    if (r.kinds.includes('warned')) await expect('warn: the notice says the message was sent unchanged and the reply may carry the original', /unchanged|as typed|sent/i.test(r.text) && !masked, r.text);
    if (r.kinds.includes('redacted')) await expect('mask: the notice says the value was redacted and the model did not get the original', /redact|mask/i.test(r.text) && !echoedRaw, r.text + ' | ' + r.reply);
    if (r.kinds.includes('blocked')) await expect('block: the model has no answer to the message', !echoedRaw, r.reply);
  });

  await step(4, 'Send a second credential shape (AWS documentation example key and a password assignment): the same', async () => {
    const r = await turn(`${LEAD} aws key ${FAKE_AWS} and ${FAKE_PWD}`);
    info('notice kinds', r.kinds.join(',') || 'none');
    info('notice text', r.text || 'none');
    info('reply', r.reply);
    info('notices route called by the chat', r.route);
    await shot('4-credential-2');
    const echoedRaw = /IOSFODNN7|Zx9fake/i.test(r.rawReply), masked = /\[REDACTED|<redacted|\*\*\*/i.test(r.rawReply);
    info('what the model got', r.kinds.includes('blocked') ? 'nothing: the message was refused' : echoedRaw ? 'the original value (at least part of it)' : masked ? 'a masked value' : 'not clear from the reply');
    await expect('the turn ended with an answer or a notice', r.done || r.has, `done=${r.done} notice=${r.kinds.join(',') || 'none'}`);
    if (r.kinds.includes('warned')) await expect('warn: the notice says the message was sent unchanged and the reply may carry the original', /unchanged|as typed|sent/i.test(r.text) && !masked, r.text);
    if (r.kinds.includes('redacted')) await expect('mask: the notice says the value was redacted and the model did not get the original', /redact|mask/i.test(r.text) && !echoedRaw, r.text + ' | ' + r.reply);
    if (r.kinds.includes('blocked')) await expect('block: the model has no answer to the message', !echoedRaw, r.reply);
  });
} finally {
  for (const id of chats) {
    try { const r = await api('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${id}`); await note('cleanup', { chat: id, status: r.status }); }
    catch (e) { info('cleanup failed chat ' + id, String(e.message).slice(0, 100)); }
  }
}
