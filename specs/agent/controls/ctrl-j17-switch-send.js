// CTRL ctrl-j17-switch-send — control for UJ-AGENT-017 step 4: is a message sent right after a version switch dropped?
// Run 12111353 saw "And once more." stay in the test-chat composer after base → v2 (no error, nothing sent); run
// 12111348 and a manual probe sent fine. Here: one fresh agent with base + v2, then 5 cycles of
// "switch version → type → Enter at once (no wait)". Each cycle records whether the composer emptied and a user message
// appeared, and whether the reply carries the selected version's marker. A control cycle waits 5 s before sending.
// Repro: ./run.sh ctrl-j17-switch-send · fresh agent every run.
page.on('dialog', d => d.accept().catch(() => {}));
const MB = `Ref: SWB-${RUN}`, MV = `Ref: SWV2-${RUN}`;
const I = m => `You are a concise assistant. Answer in one short sentence, then end every reply with the line: ${m}`;
const trigger = () => page.getByTestId('version-selector-trigger');
const vname = async () => (await trigger().innerText().catch(() => '')).trim().split(' – ')[0];
const chat = () => page.getByTestId('agent-test-chat');
const box = () => chat().getByTestId('chat-message-input').first();
const userMsgs = () => chat().getByTestId('user-message');
let agent;

async function switchTo(label) {
  await trigger().click();
  await page.getByRole('menuitem', { name: label === 'base' ? 'base' : /^v2/ }).first().click({ timeout: 15000 });
  await poll(vname, v => v === label, 30000, 300);
}
// Type and press Enter; returns whether the message left the composer and showed up as a user message within 10 s.
async function sendNow(text) {
  const before = await userMsgs().count();
  await box().click(); await box().fill(text); await box().press('Enter');
  const sent = await poll(async () => (await userMsgs().count()) > before && !(await box().inputValue()).trim(), Boolean, 10000, 300).catch(() => false);
  return { sent: !!sent, composer: (await box().inputValue().catch(() => '')).trim() };
}

await step(0, 'Seed: agent with base (SWB) and v2 (SWV2)', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-swsend'), description: 'QA5 control: send right after a version switch', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: I(MB) }] } });
  const r = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${agent.id}`, { name: 'v2', agent_type: 'openai', instructions: I(MV) });
  if (r.status >= 300) throw new Error(`v2: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
  await openApp(`agents/all/${agent.id}`, trigger());
  await expect('the agent opens with a version selector', (await vname()).length > 0, await vname());
});

const results = [];
for (let c = 1; c <= 5; c++) {
  await step(c, `Cycle ${c}: switch → send at once`, async () => {
    const target = c % 2 ? 'v2' : 'base';
    if ((await vname()) === target) await switchTo(target === 'v2' ? 'base' : 'v2');
    await switchTo(target);
    const s = await sendNow(`Cycle ${c}: say hi.`);
    let reply = '';
    if (s.sent) reply = (await waitReply(/SW(B|V2)-/, 180000).catch(() => ({ text: '' }))).text;
    const want = target === 'v2' ? `SWV2-${RUN}` : `SWB-${RUN}`;
    results.push({ c, target, sent: s.sent, composer: s.composer, marker: reply.includes(want) });
    if (!s.sent) await shot(`${c}-dropped`, chat());
    await expect(`cycle ${c} (${target}): the message is sent right after the switch`, s.sent, s.sent ? 'sent' : `composer still holds "${s.composer}"`);
    if (s.sent) await expect(`cycle ${c}: the reply carries ${target}'s marker`, reply.includes(want), reply.slice(-160));
    if (!s.sent) { await box().fill(''); await wait(500); }
  });
}

// Exact J17 run-12111353 sequence: reply on base → switch to v2 → open the version menu → Escape → send at once.
for (let c = 7; c <= 9; c++) {
  await step(c, `Cycle ${c}: base reply → v2 → menu + Escape → send`, async () => {
    if ((await vname()) !== 'base') await switchTo('base');
    const b = await sendNow(`Cycle ${c} base: say hi.`);
    if (b.sent) await waitReply(/SWB-/, 180000).catch(() => {});
    await switchTo('v2');
    await trigger().click(); await wait(800); await page.keyboard.press('Escape'); await wait(500);
    const s = await sendNow(`Cycle ${c} v2: and once more.`);
    const reply = s.sent ? (await waitReply(/SWV2-/, 180000).catch(() => ({ text: '' }))).text : '';
    results.push({ c, target: 'v2+menu', sent: s.sent, composer: s.composer, marker: reply.includes(`SWV2-${RUN}`) });
    if (!s.sent) { await shot(`${c}-dropped`, chat()); await box().fill(''); }
    await expect(`cycle ${c}: the message is sent after menu + Escape`, s.sent, s.sent ? 'sent' : `composer still holds "${s.composer}"`);
    if (s.sent) await expect(`cycle ${c}: the reply carries v2's marker`, reply.includes(`SWV2-${RUN}`), reply.slice(-160));
  });
}

await step(6, 'Control: switch → wait 5 s → send', async () => {
  await switchTo((await vname()) === 'v2' ? 'base' : 'v2');
  const target = await vname();
  await wait(5000);
  const s = await sendNow('Control: say hi.');
  const reply = s.sent ? (await waitReply(/SW(B|V2)-/, 180000).catch(() => ({ text: '' }))).text : '';
  await expect('after a 5 s wait the message is sent', s.sent, s.composer || 'sent');
  await expect(`the reply carries ${target}'s marker`, reply.includes(target === 'v2' ? `SWV2-${RUN}` : `SWB-${RUN}`), reply.slice(-160));
  info('cycles', results);
  info('dropped', `${results.filter(r => !r.sent).length}/${results.length}`);
});
