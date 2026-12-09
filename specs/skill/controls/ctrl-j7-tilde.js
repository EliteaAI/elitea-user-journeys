// SPEC ctrl-j7-tilde — control for J7 D1: the same qa5-hist skill, picked with ~ in an ordinary model chat (UJ-SKILL-004's
// path, no Test skill / Try). If this answers with the tag and the seal while the Try chat fails, the Try conversation is the fault.
// Repro:    ./run.sh ctrl-j7-tilde     (other env: RUN_BASE=… RUN_PID=… RUN_SESSION=…)
// Fixtures: step 0 (API) skill qa5-hist-<run> (same instructions as j7); cleanup deletes it and the chat.

const SEAL = `Seal: HIST-BASE-${RUN}`;
const TAG = `qa5Ask1-${RUN}`;
let skill, chat;
try {
  await step(0, 'Seed the qa5-hist skill (API)', async () => {
    skill = await skillFixture(fresh('qa5-hist'),
      'QA5 parity fixture for UJ-SKILL-007: answers in one short sentence and ends with a seal line.',
      `Answer in one short sentence. Repeat any tag the user gives you. End every reply with a line that is exactly: ${SEAL}`);
  });
  await step(1, 'Pick the skill with ~ in a new model chat and ask with the tag', async () => {
    await newChat();
    await pick('~' + skill.name.slice(0, 10), skill.name);
    await send(`Name one planet. Tag ${TAG}`);
    const r = await poll(lastReply, x => !x.user && !!x.text && (x.done || /Details for support/.test(x.text)), 150000, 1000).catch(() => lastReply());
    chat = chatId(); info('chat', chat);
    await shot('1-reply', await lastMessage());
    await expect('the reply has the tag and the skill seal', !!r && r.text.includes(TAG) && r.text.includes(SEAL), String(r && r.text).slice(0, 200));
  });
} finally {
  const del = async (p, what) => { try { const r = await api('DELETE', p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del(`/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill) await del(`/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
