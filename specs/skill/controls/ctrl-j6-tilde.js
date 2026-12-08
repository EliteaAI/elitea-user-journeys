// SPEC ctrl-j6-tilde — control for J6 D1: the same reviewer skill, picked with ~ in an ordinary model chat (UJ-SKILL-004's
// path, no Try). If this answers in the skill's format while the Try chat fails, the Try conversation is the fault.
// Repro:    ./run.sh ctrl-j6-tilde     (other env: RUN_BASE=… RUN_PID=… RUN_SESSION=…)
// Fixtures: step 0 (API) skill qa5-reviewer-<run> (same instructions as j6); cleanup deletes it and the chat.

const SEAL = `Seal: SK6-${RUN}`;
const FN = `qa5Seal${RUN}`;
let skill, chat;
try {
  await step(0, 'Seed the reviewer skill (API)', async () => {
    skill = await skillFixture(fresh('qa5-reviewer'),
      'QA5 parity fixture: reviews a short piece of code for quality issues and suggests concrete improvements.',
      `## Code review\nWhen the user gives you code, review it.\nStart every reply with this exact first line: ${SEAL}\n` +
      'Then format your response as:\n1. **Summary** — one sentence verdict.\n2. **Issues** — bulleted list that names the function.\n' +
      '3. **Suggestions** — a concrete fix for each issue.');
  });
  await step(1, 'Pick the skill with ~ in a new model chat and ask for a review', async () => {
    await newChat();
    await pick('~' + skill.name.slice(0, 10), skill.name);
    await send(`Review this code: function ${FN}(a, b) { return a + b; }`);
    const r = await poll(lastReply, x => !x.user && !!x.text && (x.done || /Details for support/.test(x.text)), 150000, 1000).catch(() => lastReply());
    chat = chatId(); info('chat', chat);   // the URL gets the id only after the first reply
    await shot('1-reply', await lastMessage());
    await expect('the reply starts with the skill seal and names the function', !!r && r.text.includes(SEAL) && r.text.includes(FN), String(r && r.text).slice(0, 200));
  });
} finally {
  const del = async (p, what) => { try { const r = await api('DELETE', p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del(`/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill) await del(`/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
