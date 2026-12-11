// CTRL ctrl-j17-first-send — control for UJ-AGENT-017 step 4 / D18: is the FIRST message to a version with no test
// conversation yet dropped when Enter comes while that conversation is being created?
// Code (elitea-platform@152a0a25e): focusing the composer calls ensure() (AgentTestChat.tsx:111-113), which sets
// isCreating (useAgentTestConversation.ts:139) → conversation.isLoading → disabledSend (ChatBox.helpers.ts:178-182);
// sendQuestion then returns without a word (useUserInputSendQuestion.hooks.ts:27) and the text stays in the composer.
// Run: one fresh agent with 4 versions. A: each version gets its first message with click → fill → Enter at once.
// B (control): a second fresh agent with 4 versions, click → wait 3 s → fill → Enter. Repro: ./run.sh ctrl-j17-first-send
page.on('dialog', d => d.accept().catch(() => {}));
const VERS = ['base', 'v2', 'v3', 'v4'];
const I = m => `You are a concise assistant. Answer in one short sentence, then end every reply with the line: Ref: ${m}`;
const trigger = () => page.getByTestId('version-selector-trigger');
const vname = async () => (await trigger().innerText().catch(() => '')).trim().split(' – ')[0];
const chat = () => page.getByTestId('agent-test-chat');
const box = () => chat().getByTestId('chat-message-input').first();
const users = () => chat().getByTestId('user-message').count();
const creates = [];
page.on('request', r => { if (r.method() === 'POST' && /\/elitea_core\/conversations\/prompt_lib\//.test(r.url())) creates.push(Date.now()); });

async function mkAgent(tag) {
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh(`QA5-first-${tag}`), description: 'QA5 control: first message per version', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: I(`FS-${tag}-base-${RUN}`) }] } });
  for (const v of VERS.slice(1)) {
    const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${a.id}`, { name: v, agent_type: 'openai', instructions: I(`FS-${tag}-${v}-${RUN}`) });
    if (r.status >= 300) throw new Error(`${v}: HTTP ${r.status}`);
  }
  return a;
}
async function switchTo(v) {
  if ((await vname()) === v) return;
  await trigger().click();
  await page.getByRole('menuitem', { name: v === 'base' ? 'base' : new RegExp(`^${v}\\b`) }).first().click({ timeout: 15000 });
  await poll(vname, x => x === v, 30000, 300);
  await wait(1500);
}
// First message to the selected version; delay = ms between the click into the composer and Enter.
async function firstSend(tag, v, delay) {
  const u0 = await users(), c0 = creates.length;
  await box().click();
  if (delay) await wait(delay);
  await box().fill(`First message to ${v}.`);
  const tEnter = Date.now();
  await box().press('Enter');
  const sent = await poll(async () => (await users()) > u0, Boolean, 8000, 300).catch(() => false);
  const left = (await box().inputValue().catch(() => '')).trim();
  const createdBeforeEnter = creates.slice(c0).some(t => t <= tEnter);
  const row = { tag, v, delay, sent: !!sent, composer: left, createInFlightAtEnter: createdBeforeEnter };
  if (!sent) { await shot(`${tag}-${v}-dropped`, chat()); await box().fill(''); await wait(2500); }
  else await waitReply(new RegExp(`FS-${tag}-${v}-`), 180000).catch(() => {});
  return row;
}

let A, B;
const rows = [];
await step(0, 'Seed two agents with base, v2, v3, v4', async () => {
  A = await mkAgent('a'); B = await mkAgent('b');
  await expect('two 4-version agents created', !!(A.id && B.id), `${A.id}, ${B.id}`);
});

await step(1, 'A: first message to each version, Enter at once after the click', async () => {
  await openApp(`agents/all/${A.id}`, trigger());
  for (const v of VERS) { await switchTo(v); rows.push(await firstSend('a', v, 0)); }
  const a = rows.filter(r => r.tag === 'a');
  info('A rows', a);
  await expect(`A: every first message is sent (${a.filter(r => !r.sent).length}/${a.length} dropped)`, a.every(r => r.sent),
    a.map(r => `${r.v}:${r.sent ? 'sent' : 'DROPPED'}`).join(' · '), { defect: 'D18' });
});

await step(2, 'B (control): first message to each version, 3 s after the click', async () => {
  await openApp(`agents/all/${B.id}`, trigger());
  for (const v of VERS) { await switchTo(v); rows.push(await firstSend('b', v, 3000)); }
  const b = rows.filter(r => r.tag === 'b');
  info('B rows', b);
  await expect(`B: every first message is sent after a 3 s wait (${b.filter(r => !r.sent).length}/${b.length} dropped)`, b.every(r => r.sent),
    b.map(r => `${r.v}:${r.sent ? 'sent' : 'DROPPED'}`).join(' · '));
});
