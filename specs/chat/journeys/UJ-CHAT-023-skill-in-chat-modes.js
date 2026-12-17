// UJ-CHAT-023 — Add a skill to a chat and get its answer, with Orchestrator and To completion on or off · journey doc journeys/chat/UJ-CHAT-023-skill-in-chat-modes.md · run: ./run.sh UJ-CHAT-023
// SPEC j19-skill-in-chat-modes — Add a skill to a chat and get its answer, whatever the composer modes are: in a model
//           chat the user calls a project skill with ~ (picker) and by naming it, and the reply follows the skill, with
//           Orchestrator on and off (Direct LLM) and with To completion on and off; then in an agent chat the agent's
//           own skill answers on ~ and on a plain request; the modes are per chat and come back on in a new chat.
// Journey:  JOURNEYS.md J19 · ID UJ-CHAT-023 · feature chat · written 2026-12-17 by marara-h
// Repro:    ./run.sh 19           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 19
// Needs:    a project with a default chat model; nothing else
// Fixtures: step 0 over the API, fresh() names: skill qa5-tide-<run> (description "Tide haiku writer…", reply ends
//           with Ref: QA5-TIDE-<run>); agent QA5-J19-HOST-<run> with that skill attached
// Known:    D44 = #3966 (agent's own skill loaded untrusted, not applied; fix 6a0d8efe9 not in 7.13.0), D45 = Orchestrator on: a named skill is not found (new)
// Evidence: evidence/j19-<VERDICT>.webm · evidence/j19-<step>.png · evidence/j19.json
// Old app (dev, 2026-12-17): old/j19-*.png, work/J19/notes.md. dev has no Orchestrator / To completion controls: the
//           old cells are the plain model chat and agent chat.
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const SK = fresh('qa5-tide'), AG = fresh('QA5-J19-HOST');
const MK = `Ref: QA5-TIDE-${RUN}`;
const SK_DESC = 'Tide haiku writer. Use when the user asks for a poem about the tide or the sea.';
const SK_INSTR = `Write a haiku (3 lines, 5-7-5) about the topic. Then end the reply with a line that is exactly: ${MK}`;
let agent;

// cleanShots: copied from _shared/harness/lib/_ng.js (this round's specs/lib predates it); frames go to a public repo.
function cleanShots(sidebar = 248) {
  const _raw = shot;
  const mask = () => page.evaluate(side => {
    const acct = [...document.querySelectorAll('*')].find(e => !e.children.length && /Account menu/i.test(e.textContent));
    const leaves = acct ? [...acct.parentElement.querySelectorAll('*')].filter(e => !e.children.length).map(e => e.textContent.trim()).filter(t => t && !/Account menu/i.test(t)) : [];
    const name = leaves.sort((a, b) => b.length - a.length)[0] || '';
    if (name) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === name && e.getBoundingClientRect().x >= side) e.style.visibility = 'hidden';
    for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,div,span')) if (!e.children.length && /^Hello, /.test(e.textContent.trim())) e.style.visibility = 'hidden';
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = 'none'; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = 'none';
  }, sidebar).catch(() => {});
  const unmask = () => page.evaluate(() => {
    for (const id of ['qa-caption', 'qa-note']) { const d = document.getElementById(id); if (d) d.style.display = ''; }
    for (const d of document.querySelectorAll('.qa-toast')) d.style.display = '';
  }).catch(() => {});
  shot = async (name, locator) => {
    await mask();
    const path = `${OUT}/evidence/${J}-${name}.png`;
    if (locator) await locator.screenshot({ path, timeout: 10000 }).catch(() => {});
    else {
      // the Artifacts page has a bucket list right of the sidebar (other buckets): clip to its right edge too
      const side = /\/artifacts/.test(page.url()) ? Math.max(sidebar, 548) : sidebar;
      const vp = await page.evaluate(() => ({ w: innerWidth, h: innerHeight }));
      await page.screenshot({ path, clip: { x: side, y: 0, width: vp.w - side, height: vp.h }, timeout: 15000 }).catch(() => {});
    }
    await unmask();
    return `evidence/${J}-${name}.png`;
  };
}

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  orch: () => page.getByTestId('chat-orchestrator-toggle').first(),
  rtc: () => page.getByTestId('chat-run-to-completion').first(),
  rtcToggle: () => page.getByTestId('chat-run-to-completion-toggle').first(),
  rtcOpen: () => page.getByTestId('chat-run-to-completion-open').first(),
  rtcPopover: () => page.locator('.MuiPopover-paper').filter({ hasText: 'Run to completion' }).first(),
  goalCheck: () => page.getByTestId('run-to-completion-goal-check').first(),
  skillOption: name => page.getByRole('button').filter({ hasText: name }).first(),
  tildeHeader: () => page.getByText(/SKILL AVAILABLE TOOLS|Project skills|Attached skills/i).first(),
  modelSkills: () => page.getByTestId('conversation-model-skills-switch').first(),
  thought: () => page.getByTestId('chat-answer-thought-accordion'),
};

const pressed = async key => (await loc(key).getAttribute('aria-pressed').catch(() => null)) === 'true';
async function setOrch(on) {
  if ((await pressed('orch')) !== on) { await loc('orch').click(); await wait(500); }
  return pressed('orch');
}
async function setRtc(on) {
  if ((await pressed('rtcToggle')) !== on) { await loc('rtcToggle').click(); await wait(500); }
  return pressed('rtcToggle');
}
async function freshChat() {
  await loc('newChat').click();
  await loc('composer').waitFor({ timeout: 30000 });
  await loc('composer').fill(''); await wait(300);
}
// ~ picker: type ~ + the start of the name, click the row; returns the composer text after the pick
async function tildePick(name) {
  const box = loc('composer');
  await box.click();
  await box.pressSequentially('~' + name.slice(0, 9), { delay: 40 });
  await loc('skillOption', name).waitFor({ timeout: 15000 });
  await loc('skillOption', name).click(); await wait(600);
  return box.inputValue();
}
async function sendNow(text) {
  const box = loc('composer');
  await box.click(); await box.press('ControlOrMeta+End');
  await page.keyboard.insertText(text);
  const before = await messages().count();
  await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}
const replyOf = async () => {
  const r = await waitReply(null, 180000).catch(e => ({ text: String(e) }));
  const m = await lastMessage();
  const thought = (await m.getByTestId('chat-answer-thought-accordion').count()) > 0;
  return { text: r.text || '', thought, m };
};

await step(0, 'Setup (API): a skill with a run marker; an agent with that skill attached', async () => {
  cleanShots();
  const s = await skillFixture(SK, SK_DESC, SK_INSTR);
  agent = await agentFixture(AG);
  const sv = fixtures[SK].versions[0]?.id;
  await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${s.id}`,
    { entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true, skill_version_id: Number(sv) });
  await note('fixtures', fixtures);
});

await step(1, 'New chat: the composer shows Orchestrator on and To completion on', async () => {
  await openApp('chat', loc('newChat'));
  await freshChat();
  await shot('1-composer', page.getByTestId('chat-input').first());
  await expect('Orchestrator toggle is on by default (aria-pressed=true)', await pressed('orch'), await loc('orch').getAttribute('aria-label'));
  await expect('To completion chip is on by default', await pressed('rtcToggle'), await loc('rtc').innerText());
  await loc('rtcOpen').click(); await loc('rtcPopover').waitFor({ timeout: 10000 });
  const pop = await loc('rtcPopover').innerText();
  await shot('1-rtc-popover', loc('rtcPopover'));
  await expect('the To completion popover explains "Continue until the goal is met" and "Check the goal before finishing"',
    /Continue until the goal is met/.test(pop) && /Check the goal before finishing/.test(pop), pop.slice(0, 300));
  await page.keyboard.press('Escape'); await wait(400);
});

await step(2, 'Orchestrator on, To completion on: ~ lists the project skill; the pick inserts ~<skill>', async () => {
  const box = loc('composer');
  await box.click(); await box.pressSequentially('~', { delay: 40 }); await wait(1500);
  await expect('typing ~ opens the skill list', await loc('tildeHeader').isVisible().catch(() => false), (await page.locator('body').innerText()).match(/SKILL[^\n]{0,60}/)?.[0] || '');
  await box.pressSequentially(SK.slice(0, 9), { delay: 40 });
  await loc('skillOption', SK).waitFor({ timeout: 15000 });
  const row = await loc('skillOption', SK).innerText();
  await shot('2-tilde', loc('skillOption', SK));
  await expect('the row shows the skill name and its description', row.includes(SK) && row.includes('Tide haiku writer'), row.slice(0, 200));
  await loc('skillOption', SK).click(); await wait(600);
  const v = await box.inputValue();
  await expect('the pick inserts ~<skill> into the message', v.includes(`~${SK}`), v);
});

await step(3, 'Send "Write a short poem about the morning.": the reply follows the skill (marker)', async () => {
  await sendNow('Write a short poem about the morning.');
  const r = await replyOf();
  await shot('3-reply', r.m);
  await expect('the reply ends with the skill marker', r.text.includes(MK), r.text.slice(-200));
});

await step(4, 'Same chat, turn Orchestrator off (Direct LLM): ~skill still answers', async () => {
  const off = await setOrch(false);
  const lbl = await loc('orch').getAttribute('aria-label');
  await shot('4-direct', page.getByTestId('chat-input').first());
  await expect('the toggle now reads Direct LLM (raw plain-LLM chat)', !off && /raw plain-LLM chat/.test(lbl || ''), lbl);
  await tildePick(SK);
  await sendNow('Write a short poem about the evening.');
  const r = await replyOf();
  await shot('4-reply', r.m);
  await expect('the reply in Direct LLM mode ends with the skill marker', r.text.includes(MK), r.text.slice(-200));
});

await step(5, 'Orchestrator off, To completion off: ~skill still answers; the chip reads off', async () => {
  const on = await setRtc(false);
  await shot('5-rtc-off', loc('rtc'));
  await expect('the To completion chip is off (aria-pressed=false)', !on, await loc('rtc').getAttribute('data-tone'));
  await tildePick(SK);
  await sendNow('Write a short poem about the night.');
  const r = await replyOf();
  await shot('5-reply', r.m);
  await expect('the reply with both modes off ends with the skill marker', r.text.includes(MK), r.text.slice(-200));
});

await step(6, 'Orchestrator on, To completion off: name the skill without ~', async () => {
  await setOrch(true);
  await expect('Orchestrator is back on', await pressed('orch'), await loc('orch').getAttribute('aria-pressed'));
  await expect('To completion stays off in this chat', !(await pressed('rtcToggle')), await loc('rtc').getAttribute('data-tone'));
  await sendNow(`Use the ${SK} skill: write a poem about the rain.`);
  const r = await replyOf();
  await shot('6-reply', r.m);
  await expect('naming the skill (no ~) makes the reply follow it (marker)', r.text.includes(MK), r.text.slice(-200), { defect: 'D45' });
});

await step(7, 'Orchestrator off, To completion off: name the skill without ~', async () => {
  await setOrch(false);
  await expect('Orchestrator is off (Direct LLM)', !(await pressed('orch')), await loc('orch').getAttribute('aria-pressed'));
  await sendNow(`Use the ${SK} skill: write a poem about the snow.`);
  const r = await replyOf();
  await shot('7-reply', r.m);
  await expect('naming the skill in Direct LLM mode makes the reply follow it (marker)', r.text.includes(MK), r.text.slice(-200));
});

await step(8, 'New chat: both modes are on again (per-chat choices)', async () => {
  await freshChat();
  await shot('8-composer', page.getByTestId('chat-input').first());
  await expect('a new chat starts with Orchestrator on', await pressed('orch'), await loc('orch').getAttribute('aria-pressed'));
  await expect('a new chat starts with To completion on', await pressed('rtcToggle'), await loc('rtc').getAttribute('data-tone'));
});

await step(9, 'Agent chat (agent has the skill): ~ lists it; ~skill answers with the marker', async () => {
  await chatWithAgent(agent.id);
  await loc('composer').fill('');
  const orchShown = await loc('orch').isVisible().catch(() => false);
  info('Orchestrator toggle in an agent chat', orchShown ? 'shown' : 'not shown (it is offered only when no agent is pinned)');
  const v = await tildePick(SK);
  await shot('9-tilde-agent', page.getByTestId('chat-input').first());
  await expect('the agent chat ~ list offers the attached skill', v.includes(`~${SK}`), v);
  await sendNow('Write a short poem about the morning.');
  const r = await replyOf();
  await shot('9-reply', r.m);
  await expect('the agent reply ends with the skill marker', r.text.includes(MK), r.text.slice(-200), { defect: 'D44' });
});

await step(10, 'Agent chat, To completion off, plain request (no ~, no name): the agent uses its skill', async () => {
  await setRtc(false);
  await expect('To completion is off in the agent chat', !(await pressed('rtcToggle')), await loc('rtc').getAttribute('data-tone'));
  await sendNow('Write a short poem about the tide.');
  const r = await replyOf();
  await shot('10-reply', r.m);
  await expect('the agent applies its attached skill on intent (marker)', r.text.includes(MK), r.text.slice(-200), { defect: 'D44' });
});

await step(11, 'Reload the agent chat: the history keeps both marked replies', async () => {
  await page.reload(); await loc('composer').waitFor({ timeout: 60000 }); await wait(3000);
  const txt = await page.getByTestId('chat-message-item').allInnerTexts().catch(() => []);
  const n = txt.filter(t => t.includes(MK)).length;
  await shot('11-reload', page.getByTestId('chat-message-item').last());
  await expect('after reload both agent replies still show the marker', n >= 2, `${n} replies with the marker`, { defect: 'D44' });
});
