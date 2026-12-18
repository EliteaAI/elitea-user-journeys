// UJ-CHAT-024 — Add an agent to a chat and get its reply, with Orchestrator and To completion on or off · journey doc journeys/chat/UJ-CHAT-024-agent-in-chat-modes.md · run: ./run.sh UJ-CHAT-024
// SPEC j15-agent-in-chat-modes — UJ-CHAT-024 Add an agent to a chat and get its reply, with Orchestrator and
//           To completion on or off: `#` adds an agent to a new chat, the composer names it, its starters show; the
//           agent answers with its marker and keeps context; X ("Switch to model") hands the next message back to the
//           model while the agent stays a participant; Remove takes it out. Each send is made once with the composer's
//           Orchestrator / Direct LLM chip and its ∞ To completion chip on, and once off, and the agent answers the same.
// Journey:  JOURNEYS.md J15 (UJ-CHAT-024) · feature chat · written 2026-12-17 by marara-h
// Repro:    ./run.sh 15           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 15
// Needs:    a project with a default chat model
// Fixtures: step 0 over the API, fresh() names: agents QA5-J15-A-<run> and QA5-J15-B-<run>, each with 2 starters and
//           instructions that end every reply with its marker `Ref: QA5-C15A-<run>` / `Ref: QA5-C15B-<run>`
// Known:    D43 (new here): the placeholder stays "Type your message..." after an agent is picked (dev: "Reply to <agent>…").
//           Parity: NG has no `&` private-agent trigger (dev ELITEA-3603) — `#` is the only trigger (asserted as info).
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json
// Old app (dev, 2026-12-17): old/j15-*.png, work/J15/notes.md
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const N = { a: `QA5-J15-A-${RUN}`, b: `QA5-J15-B-${RUN}` };
const M = { a: `Ref: QA5-C15A-${RUN}`, b: `Ref: QA5-C15B-${RUN}` };
const STARTERS = ['What is your marker?', 'Say hello in one line'];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RX = { a: new RegExp(esc(M.a)), b: new RegExp(esc(M.b)) };
// the marker id alone: an orchestrating model may relay it without the "Ref: " prefix; the id comes only from agent A
const RXID = { a: new RegExp(esc(M.a.replace(/^Ref: /, ''))) };

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new').first(),
  composer: () => page.getByTestId('chat-message-input').first(),
  hashPopup: () => page.getByTestId('chat-hash-participant-popup').first(),
  hashItem: name => page.getByTestId('chat-hash-participant-popup').getByText(name, { exact: true }).first(),
  starter: text => page.getByText(text, { exact: true }).first(),
  agentChip: name => page.getByRole('group', { name: 'Model Selector Menu' }).getByText(name, { exact: true }).first(),
  switchToModel: () => page.getByRole('button', { name: 'Switch to model' }).first(),
  modelPicker: () => page.getByTestId('model-selector-button').first(),
  orch: () => page.getByTestId('chat-orchestrator-toggle').first(),
  rtc: () => page.getByTestId('chat-run-to-completion-toggle').first(),
  rtcOpen: () => page.getByTestId('chat-run-to-completion-open').first(),
  rtcDialog: () => page.getByRole('dialog').filter({ hasText: 'Run to completion' }).first(),
  continued: () => page.getByTestId('chat-message-continued-automatically'),
  brief: () => page.getByTestId('chat-transcript-task-brief-toggle'),
  panelToggle: () => page.getByTestId('shell-side-panel-toggle').first(),
  panelTab: () => page.getByTestId('side-panel-chip-conversation').first(),
  panel: () => page.getByTestId('participants-container').first(),
  agentsSection: () => page.getByTestId('participants-section-Agents').first(),
  agentRow: name => page.getByTestId('participants-section-Agents').getByText(name, { exact: true }).first(),
  removeBtn: () => page.getByTestId('participants-section-Agents').locator('[aria-label="Remove agent"], [aria-label="Remove participant"]').first(),
  dialog: () => page.getByRole('dialog').first(),
  replies: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]'),
};

// ---- privacy-safe frames (copy of _shared/harness/lib/_ng.js cleanShots; the round lib predates it) ------------
if (typeof cleanShots !== 'function') {
  var cleanShots = function (sidebar = 248) {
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
        const vp = await page.evaluate(() => ({ w: innerWidth, h: innerHeight }));
        await page.screenshot({ path, clip: { x: sidebar, y: 0, width: vp.w - sidebar, height: vp.h }, timeout: 15000 }).catch(() => {});
      }
      await unmask();
      return `evidence/${J}-${name}.png`;
    };
  };
}
cleanShots();

// ---- helpers ------------------------------------------------------------------------------------
const pressed = async key => (await loc(key).getAttribute('aria-pressed').catch(() => null)) === 'true';
const visible = async key => loc(key).isVisible().catch(() => false);
const setChip = async (key, on) => { if ((await visible(key)) && (await pressed(key)) !== on) { await loc(key).click(); await wait(700); } };
const openNewChat = async () => {
  await openApp('chat', loc('newChat'));
  await loc('newChat').click();
  await loc('composer').waitFor({ timeout: 30000 });
  await wait(1200);
};
const pickAgent = async name => {
  await loc('composer').click();
  await loc('composer').pressSequentially(`#${name.slice(0, 12)}`, { delay: 60 });
  await loc('hashPopup').waitFor({ timeout: 15000 });
  await loc('hashItem', name).click();
  await wait(1200);
  // NG asks "Share history from" (Now / The start) when an agent joins a chat that already has messages
  const share = page.getByRole('dialog').filter({ hasText: 'Share history from' });
  shareDialogSeen = await share.isVisible().catch(() => false);
  if (shareDialogSeen) {
    await share.getByRole('button', { name: 'The start' }).click();
    await share.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  }
  await wait(1200);
};
let shareDialogSeen = false;
const sendText = async text => {
  const box = loc('composer');
  await box.click();
  if ((await box.inputValue()).trim()) await box.fill('');
  await box.fill(text);
  await box.press('Enter');
};
// the newest reply by the agent (or the model) once it's done; a continuation may follow when To completion is on
const replyCount = () => loc('replies').count();
const waitNewReply = async (before, rx, timeout = 120000) => {
  await poll(replyCount, n => n > before, 60000, 800);
  return waitReply(rx, timeout);
};
const openPanel = async () => {
  if (!(await loc('panel').isVisible().catch(() => false))) {
    if (await loc('panelTab').isVisible().catch(() => false)) await loc('panelTab').click();
    else { await loc('panelToggle').click(); await wait(800); if (await loc('panelTab').isVisible().catch(() => false)) await loc('panelTab').click(); }
    await wait(1200);
  }
};

// ---- steps --------------------------------------------------------------------------------------
await step(0, 'Setup (API): agents A and B, each with 2 starters and a marker in every reply', async () => {
  const mk = (name, ref) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: 'QA5 UJ-CHAT-024 agent in chat', type: 'agent', versions: [{ name: 'base', agent_type: 'openai',
      instructions: `You are a concise assistant. Answer in one or two short lines. End every reply with a line that is exactly: ${ref}`,
      conversation_starters: STARTERS }] } });
  await mk(N.a, M.a); await mk(N.b, M.b);
  note('fixtures', { a: N.a, b: N.b });
});

await step(1, 'New chat: the composer shows the Orchestrator chip and ∞ To completion, both on by default', async () => {
  await openNewChat();
  await expect('Orchestrator chip is shown next to the model picker', await visible('orch'), await loc('orch').getAttribute('aria-label').catch(() => 'none'));
  await expect('Orchestrator is on by default', await pressed('orch'), await loc('orch').getAttribute('aria-pressed').catch(() => null));
  await expect('To completion chip is shown and on by default', await pressed('rtc'), await loc('rtc').getAttribute('aria-pressed').catch(() => null));
  await loc('rtcOpen').click(); await wait(900);
  const dlg = (await loc('rtcDialog').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('1-rtc-settings');
  await expect('To completion settings: Continue until the goal is met, Change limits, Check the goal before finishing',
    /Continue until the goal is met/.test(dlg) && /Change limits/.test(dlg) && /Check the goal before finishing/.test(dlg), dlg.slice(0, 300));
  await page.keyboard.press('Escape'); await wait(500);
});

await step(2, 'Type # and the start of agent A\'s name, pick it from the list', async () => {
  await loc('composer').click();
  await loc('composer').pressSequentially(`#${N.a.slice(0, 12)}`, { delay: 60 });
  await loc('hashPopup').waitFor({ timeout: 15000 });
  // the list fills in after the header: wait for the agent's row before reading it
  await loc('hashItem', N.a).waitFor({ timeout: 15000 }).catch(() => {});
  const list = (await loc('hashPopup').innerText()).replace(/\s+/g, ' ');
  await shot('2-hash');
  await expect('# opens the agents list and it offers agent A', list.includes(N.a), list.slice(0, 300));
  await loc('hashItem', N.a).click(); await wait(1800);
  const chip = await loc('agentChip', N.a).isVisible().catch(() => false);
  await expect('the agent panel under the field names agent A, with Switch to model (X)', chip && (await visible('switchToModel')), { chip });
  const ph = await loc('composer').getAttribute('placeholder');
  await expect('the empty field says "Reply to <agent A>…"', new RegExp(`Reply to ${esc(N.a)}`).test(ph || ''), ph, { defect: 'D43' });
  await expect('the agent\'s 2 starters are offered', (await loc('starter', STARTERS[0]).isVisible().catch(() => false)) && (await loc('starter', STARTERS[1]).isVisible().catch(() => false)), STARTERS);
  info('Orchestrator chip once an agent answers', { shown: await visible('orch') });
  info('To completion chip once an agent answers', { shown: await visible('rtc'), pressed: await pressed('rtc') });
});

await step(3, 'Click the starter "What is your marker?", send it: agent A answers with its marker (Orchestrator and To completion on)', async () => {
  await loc('starter', STARTERS[0]).click(); await wait(1200);
  const val = await loc('composer').inputValue();
  info('starter click: what the field holds', val);
  const before = await replyCount();
  if (val.trim()) await loc('composer').press('Enter');
  const r = await waitNewReply(before, RX.a);
  await shot('3-reply');
  await expect('agent A answers with its marker', RX.a.test(r.text), r.text.slice(-300));
  const last = await lastMessage();
  const head = (await last.innerText()).replace(/\s+/g, ' ').slice(0, 160);
  await expect('the reply is signed by agent A', head.includes(N.a), head);
  await openPanel();
  await expect('Participants › Agents lists agent A', await loc('agentRow', N.a).isVisible().catch(() => false), (await loc('panel').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200));
  await shot('3-panel');
});

await step(4, 'Turn To completion off, ask a follow-up: agent A answers from the earlier turn, no automatic continuation', async () => {
  await setChip('rtc', false);
  await expect('To completion is off after a click', !(await pressed('rtc')), await loc('rtc').getAttribute('aria-pressed').catch(() => null));
  const autoBefore = await loc('continued').count();
  const before = await replyCount();
  await sendText('Repeat my previous question in one line.');
  const r = await waitNewReply(before, RX.a);
  await wait(20000);                                     // a continuation would start within ~20 s of the saved turn
  await waitReply(null, 120000);
  await shot('4-followup');
  await expect('the follow-up reply names the earlier question and has the marker', /marker/i.test(r.text) && RX.a.test(r.text), r.text.slice(-300));
  await expect('no "Continued automatically" turn with To completion off', (await loc('continued').count()) === autoBefore, { before: autoBefore, after: await loc('continued').count() });
});

await step(5, 'Turn To completion back on, send a task: agent A answers; any automatic turns are marked and still agent A', async () => {
  await setChip('rtc', true);
  await expect('To completion is on again', await pressed('rtc'), await loc('rtc').getAttribute('aria-pressed').catch(() => null));
  const before = await replyCount();
  await sendText('List three colours, one per line.');
  const r = await waitNewReply(before, RX.a);
  await wait(20000); await waitReply(null, 180000);
  await shot('5-rtc-on');
  await expect('agent A answers the task with its marker', RX.a.test(r.text), r.text.slice(-300));
  const n = await loc('continued').count();
  info('automatic continuations after this send (0 is fine: the goal was met)', n);
  const lastHead = (await (await lastMessage()).innerText()).replace(/\s+/g, ' ').slice(0, 160);
  await expect('the last answer is still from agent A, not the model', lastHead.includes(N.a) || RX.a.test(lastHead), lastHead);
});

await step(6, 'X (Switch to model): the model picker and the Orchestrator chip come back; Direct LLM: the model answers, the agent stays a participant', async () => {
  await loc('switchToModel').click(); await wait(1500);
  await expect('the model picker is back under the field', await visible('modelPicker'), await loc('modelPicker').innerText().catch(() => ''));
  await expect('the Orchestrator chip is back', await visible('orch'), { shown: await visible('orch') });
  await setChip('orch', false);
  await expect('Orchestrator off: the chip reads Direct LLM', !(await pressed('orch')) && /Direct LLM|raw/i.test((await loc('orch').getAttribute('aria-label')) || ''), await loc('orch').getAttribute('aria-label'));
  const before = await replyCount();
  await sendText('Reply with exactly one word: kiwi');
  const r = await waitNewReply(before, /kiwi/i);
  await shot('6-direct');
  await expect('the model answers "kiwi" without agent A\'s marker', /kiwi/i.test(r.text) && !RX.a.test(r.text), r.text.slice(-200));
  await openPanel();
  await expect('agent A is still in Participants', await loc('agentRow', N.a).isVisible().catch(() => false), 'row');
});

await step(7, 'Orchestrator on, ask by name for agent A in plain words: the reply carries agent A\'s marker', async () => {
  await setChip('orch', true);
  await expect('Orchestrator is on', await pressed('orch'), await loc('orch').getAttribute('aria-label'));
  const before = await replyCount();
  await sendText(`Ask the agent ${N.a} what its marker is and give me its answer word for word.`);
  const r = await waitNewReply(before, null, 180000);
  await poll(lastReply, x => x.done && RXID.a.test(x.text), 60000, 1500).catch(() => {});
  const fin = await lastReply();
  await shot('7-orchestrator');
  await expect('the orchestrated reply carries agent A\'s marker', RXID.a.test(fin.text) || RXID.a.test(r.text), fin.text.slice(-300));
  info('the relayed marker keeps the "Ref: " prefix', { kept: RX.a.test(fin.text) || RX.a.test(r.text) });
});

await step(8, 'Pick agent B with #, then send: B answers with its marker; Participants lists A and B', async () => {
  await pickAgent(N.b);
  info('NG asked "Share history from" (Now / The start) when B joined a chat with messages; chose The start', { shown: shareDialogSeen });
  await expect('the agent panel now names agent B', await loc('agentChip', N.b).isVisible().catch(() => false), 'chip');
  const before = await replyCount();
  await sendText('Say hello in one line');
  const r = await waitNewReply(before, RX.b);
  await shot('8-agent-b');
  await expect('agent B answers with its marker', RX.b.test(r.text), r.text.slice(-200));
  await openPanel();
  await expect('Participants › Agents lists A and B', (await loc('agentRow', N.a).isVisible().catch(() => false)) && (await loc('agentRow', N.b).isVisible().catch(() => false)), 'rows');
  // parity check: the old app's `&` (private agents) trigger
  await loc('composer').click(); await loc('composer').fill(''); await loc('composer').pressSequentially('&QA5', { delay: 60 }); await wait(1500);
  info('& opens a private-agents list (dev ELITEA-3603; NG has no & trigger)', { popup: await loc('hashPopup').isVisible().catch(() => false) });
  await loc('composer').fill('');
});

await step(9, 'Remove agent B (confirm): it leaves Participants, its replies stay, the next message goes to the model', async () => {
  await openPanel();
  await loc('agentRow', N.b).hover(); await wait(800);
  await loc('removeBtn').click({ timeout: 10000 }).catch(async () => {
    // NG: the row menu may hold Remove
    await loc('agentRow', N.b).click({ button: 'right' }).catch(() => {});
  });
  await wait(1000);
  const dlg = (await loc('dialog').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot('9-confirm');
  await expect('a confirm names agent B and asks to remove it', new RegExp(`remove.*${esc(N.b)}`, 'i').test(dlg), dlg.slice(0, 200));
  await loc('dialog').getByRole('button', { name: /^Remove$/ }).click().catch(() => {});
  await wait(2500);
  await shot('9-removed');
  await expect('agent B is gone from Participants', !(await loc('agentRow', N.b).isVisible().catch(() => false)), 'row');
  await expect('agent B\'s earlier reply stays in the chat', (await page.getByText(M.b).count()) > 0, M.b);
  await expect('the composer is back on the model picker', await visible('modelPicker'), await loc('modelPicker').innerText().catch(() => ''));
});

await step(10, 'Reload: agent A is still a participant and all replies with their markers are still there', async () => {
  await page.reload(); await loc('composer').waitFor({ timeout: 60000 }); await wait(3000);
  await openPanel();
  await shot('10-reload');
  await expect('agent A is still in Participants after reload', await loc('agentRow', N.a).isVisible().catch(() => false), 'row');
  await expect('agent B stays removed after reload', !(await loc('agentRow', N.b).isVisible().catch(() => false)), 'row');
  await expect('agent A\'s and B\'s replies are still in the chat', (await page.getByText(M.a).count()) > 0 && (await page.getByText(M.b).count()) > 0, { a: await page.getByText(M.a).count(), b: await page.getByText(M.b).count() });
});
