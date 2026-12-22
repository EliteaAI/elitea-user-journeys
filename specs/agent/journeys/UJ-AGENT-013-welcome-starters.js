// UJ-AGENT-013 — Welcome first-time users: a welcome message and chat starters lead them into a working conversation · journey doc journeys/agent/UJ-AGENT-013-welcome-starters.md · run: ./run.sh UJ-AGENT-013
// SPEC j13-welcome-starters — UJ-AGENT-013: welcome message and chat starters lead first-time users into a working conversation.
// Journey:  JOURNEYS-PLAN-NEXT5.md J13 (UJ-AGENT-013) · feature agents · written 2026-12-11 by AksanaBakovets
// Repro:    ./run.sh 13           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18)
// Fixtures: step 0 over the API, fresh() names: QA5-greeter-<run> (instructions end with `Ref: GREET-<run>`, no starters),
//           QA5-greeter-legacy-<run> (two string starters; the new API rejects non-string ones with 400, so step 6 cannot seed them).
// Known:    D1 — the new chat page shows neither the welcome message nor the starters (ChatConversationStarters has no caller). Parity note: old limit is admin-configurable 1–10 (default 5); new app has a fixed
//           MAX_CONVERSATION_STARTERS = 4 (shared/lib/limits.ts:24).
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const REF = `Ref: GREET-${RUN}`;
const WELCOME = `Hi from qa5 greeter ${RUN}`;
const STARTERS = [`Say hello ${RUN}`, `Tell me a fact ${RUN}`, `Give me a tip ${RUN}`, `Summarise yourself ${RUN}`];
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const llm = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna', model_project_id: 1 };
const ver = (instructions, extra = {}) => ({
  name: 'base', agent_type: 'openai', instructions, tags: [], variables: [], tools: [],
  llm_settings: llm, conversation_starters: [], welcome_message: '', meta: { step_limit: 25 }, ...extra,
});

let greeter, legacy;
const welcomeInput = () => page.getByTestId('agent-welcome-message-input').first();
const starterInputs = () => page.getByTestId('agent-conversation-starter-input');
const addBtn = () => page.getByTestId('agent-conversation-starter-add');
const saveBtn = () => page.getByTestId('agent-save-button');

// The Chat starters / Welcome message panels are accordions: open them if collapsed.
async function openPanels() {
  const sec = page.getByTestId('agent-conversation-starters-section');
  await sec.waitFor({ timeout: 20000 });
  if (!(await addBtn().isVisible().catch(() => false))) { await sec.getByRole('button').first().click(); await wait(600); }
  if (!(await welcomeInput().isVisible().catch(() => false))) {
    await page.getByText('Welcome message', { exact: true }).first().click().catch(() => {}); await wait(600);
  }
}

// A starter click fills the composer with its text (old app ChatBox.onSendConversationStarter does the same:
// reset + setValue, no submit); the user then sends it. Press Enter once the text is in and wait for the message.
async function clickStarterAndSend(tile) {
  await tile.click();
  const v = await poll(() => composer().inputValue().catch(() => ''), s => s.trim().length > 0, 10000, 300);
  info('composer after the starter click (old app: the starter fills the input, the user sends it)', v);
  const before = await messages().count();
  await composer().press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}

await step(0,'Seed fixtures (API): QA5-greeter (no starters) and QA5-greeter-legacy (non-string starter)', async () => {
  const mk = async (name, v, desc) => (await api('POST', createUrl, { name, description: desc, type: 'interface', versions: [v] })).json;
  greeter = await mk(fresh('QA5-greeter'), ver(`You are a friendly greeter. Always end every answer with: ${REF}`), 'QA5 welcome/starters journey (UJ-AGENT-013)');
  legacy = await mk(fresh('QA5-greeter-legacy'),
    ver('You are a bot. Ref: LEGACY-' + RUN, { welcome_message: 'legacy welcome', conversation_starters: ['plain starter', 'second starter'] }),
    'QA5 legacy-style agent (UJ-AGENT-013 step 6)');
  const bad = await api('POST', createUrl, { name: fresh('QA5-greeter-bad'), description: 'probe', type: 'interface',
    versions: [ver('x', { conversation_starters: ['ok', 12345] })] });
  info('new API on a non-string starter (old app accepted it, bug 0092)', { status: bad.status, body: JSON.stringify(bad.json).slice(0, 200) });
  await note('fixtures', { greeter: greeter?.id, legacy: legacy?.id });
  await expect('both fixtures were created (API)', !!greeter?.id && !!legacy?.id, JSON.stringify({ g: greeter?.id, l: legacy?.id }));
  fixtures[greeter.name] = { kind: 'agent', id: String(greeter.id), versions: [] };
  fixtures[legacy.name] = { kind: 'agent', id: String(legacy.id), versions: [] };
});

await step(1, 'Write the welcome message and add starters until the limit', async () => {
  await openApp(`agents/all/${greeter.id}`, saveBtn());
  await openPanels();
  await welcomeInput().fill(WELCOME);
  for (let i = 0; i < STARTERS.length; i++) {
    await addBtn().click(); await wait(400);
    await starterInputs().nth(i).fill(STARTERS[i]);
  }
  await expect('four starter rows exist', (await starterInputs().count()) === 4, `rows: ${await starterInputs().count()}`);
  await expect('"+ Starter" is disabled at the limit', await addBtn().isDisabled(), 'disabled=' + await addBtn().isDisabled());
  const bodyText = await page.locator('body').innerText();
  info('visible counter text (old: "4/5 starters added.")', (bodyText.match(/\d+\s*\/\s*\d+\s*starters? added\.?/i) || ['none'])[0]);
  info('parity: old app shows a "4/5 starters added." counter; new app shows it', /\d+\s*\/\s*\d+\s*starters? added/i.test(bodyText));
  await addBtn().hover({ force: true }).catch(() => {}); await wait(700);
  const tip = await page.getByRole('tooltip').allInnerTexts().catch(() => []);
  await expect('a tooltip explains the limit on the disabled add control', tip.some(t => /limit/i.test(t)), tip.join(' | ') || 'no tooltip');
  await shot('1-starters', page.getByTestId('agent-conversation-starters-section'));
});

await step(2, 'Save → reload: welcome and all starters are kept', async () => {
  await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
  await saveBtn().click(); await wait(3000);
  await openApp(`agents/all/${greeter.id}`, saveBtn());
  await openPanels();
  const w = await welcomeInput().inputValue();
  const vals = await starterInputs().evaluateAll(els => els.map(e => e.value));
  await expect('the welcome message is kept', w === WELCOME, w);
  await expect('all four starters are kept, in order', JSON.stringify(vals) === JSON.stringify(STARTERS), JSON.stringify(vals));
});

await step(3, 'Chat with the agent in a new chat: welcome text and starters are visible', async () => {
  await chatWithAgent(greeter.id);
  await wait(1500);
  const txt = await page.locator('body').innerText();
  await expect('the welcome message is shown', txt.includes(WELCOME), WELCOME, { defect: 'D1' });
  const seen = STARTERS.filter(s => txt.includes(s));
  await expect('the starters are shown', seen.length === STARTERS.length, `seen ${seen.length}/${STARTERS.length}`, { defect: 'D1' });
});

await step(4, 'Click a starter: it is sent and the reply carries the marker', async () => {
  const tile = page.getByText(STARTERS[0], { exact: true });
  const visible = await tile.count() > 0;
  await expect('a starter tile can be clicked', visible, visible ? 'tile found' : 'no starter tile in the chat', { defect: 'D1' });
  // Control: the same text typed by hand must reach the agent and carry the marker (isolates the click path from the agent).
  if (visible) await clickStarterAndSend(tile.last()); else await send(STARTERS[0]);
  const first = await messages().first().innerText();
  await expect('the starter text was sent as the user message', first.includes(STARTERS[0]), first.slice(0, 200));
  const r = await waitReply(new RegExp(`GREET-${RUN}`));
  await expect('the reply contains the marker (no LLM override error)', new RegExp(`GREET-${RUN}`).test(r.text), r.text.slice(-300));
  await shot('4-reply', await lastMessage());
});

await step(5, 'Add the agent as a participant in an existing chat: starters are offered', async () => {
  await newChat();
  await send('Hello, plain model chat ' + RUN);
  await waitReply(null, 90000);
  // The sidebar also lists chats named like the agent: click the entry inside the "Agents and pipelines" popup only.
  const box = composer(); await box.click(); await box.pressSequentially('#' + greeter.name, { delay: 40 });
  await page.getByText('Agents and pipelines', { exact: false }).first().waitFor({ timeout: 15000 });
  const popup = page.locator('div').filter({ hasText: /Agents and pipelines/i }).filter({ hasText: greeter.name }).last();
  await popup.getByText(greeter.name, { exact: true }).last().click({ timeout: 15000 });
  await wait(1500);
  const share = page.getByRole('dialog').filter({ hasText: /Share history/i });
  if (await share.count()) { info('Share history dialog shown on adding a participant to a chat with messages'); await share.getByRole('button', { name: 'Now' }).click(); await wait(1500); }
  await shot('5-after-add');
  const txt = await page.locator('main').first().innerText().catch(() => '');
  const seen = STARTERS.filter(s => txt.includes(s));
  info('starters visible after adding the participant', seen);
  await expect('starters of the agent are offered in the participant chat', seen.length > 0, `seen ${seen.length}/${STARTERS.length}`, { defect: 'D1' });
});

await step(6, 'Open QA5-greeter-legacy: the editor opens, no error page (non-string starters are rejected by the new API)', async () => {
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await openApp(`agents/all/${legacy.id}`, saveBtn());
  await openPanels();
  const vals = await starterInputs().evaluateAll(els => els.map(e => e.value));
  info('starter rows shown', vals);
  await expect('the editor opens (Save button present)', await saveBtn().isVisible(), 'editor visible');
  await expect('no error boundary / error page', (await page.getByText(/something went wrong|unexpected error/i).count()) === 0, 'no error text');
  await expect('the plain starter is shown', vals.includes('plain starter'), JSON.stringify(vals));
  await expect('no uncaught page errors', errs.length === 0, errs.join(' | ') || 'none');
});
