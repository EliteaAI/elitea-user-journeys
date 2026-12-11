// CTRL ctrl-j17-model-switch-send — control for UJ-AGENT-017 step 4 / D18. Every dropped message so far (runs 12111353,
// 12111445, notes/probe-j17b, probe-j17c cycle 2) was on an agent whose model was picked in the UI (J17 step 1);
// none in 21 sends on agents seeded without a model (ctrl-j17-switch-send, ctrl-j17-first-send).
// Here, the same sequence on two fresh agents per round, side by side:
//   M = model picked in the editor UI (GPT-6-Luna, Save) before v2 is made — exactly as J17 steps 1–3;
//   N = no model picked (project default).
// Each round reloads the page (the test conversations live in memory per page), sends the first message on the
// version the page opens, switches to the other version and sends at once. Repro: ./run.sh ctrl-j17-model-switch-send
page.on('dialog', d => d.accept().catch(() => {}));
const MODEL = 'GPT-6-Luna', ROUNDS = 3;
const I = m => `You are a concise assistant. Answer in one short sentence, then end every reply with the line: Ref: ${m}`;
const trigger = () => page.getByTestId('version-selector-trigger');
const vname = async () => (await trigger().innerText().catch(() => '')).trim().split(' – ')[0];
const chat = () => page.getByTestId('agent-test-chat');
const box = () => chat().getByTestId('chat-message-input').first();
const users = () => chat().getByTestId('user-message').count();
const saveBtn = () => page.getByTestId('agent-save-button');
const agents = {};

async function mkAgent(tag, pickModel) {
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh(`QA5-msw-${tag}`), description: 'QA5 control: model pick + version switch + send', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: I(`MSW-${tag}-base-${RUN}`) }] } });
  await openApp(`agents/all/${a.id}`, trigger());
  if (pickModel) {
    await page.getByTestId('model-selector-name').first().click();
    await page.getByRole('option').filter({ hasText: MODEL }).first().click(); await wait(800);
    await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
    await saveBtn().click(); await wait(3000);
  }
  const instr = page.getByRole('textbox', { name: 'Instructions' }).first();
  await instr.click(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(I(`MSW-${tag}-v2-${RUN}`)); await wait(600);
  await btn('Save As Version').click();
  const dlg = page.getByRole('dialog');
  await dlg.getByLabel('Version name').fill('v2');
  await dlg.getByRole('button', { name: /^(Save|Create|Confirm)$/ }).click();
  await poll(vname, v => v === 'v2', 30000, 500);
  agents[tag] = a;
}
async function switchTo(v) {
  await trigger().click();
  await page.getByRole('menuitem', { name: v === 'base' ? 'base' : /^v2\b/ }).first().click({ timeout: 15000 });
  await poll(vname, x => x === v, 30000, 300);
}
async function sendAt(text) {
  const u0 = await users();
  await box().click(); await box().fill(text); await box().press('Enter');
  const sent = !!(await poll(async () => (await users()) > u0, Boolean, 8000, 300).catch(() => false));
  const left = (await box().inputValue().catch(() => '')).trim();
  return { sent, left };
}

const rows = [];
await step(0, 'Seed: agent M (model picked in UI) and agent N (no model), each with base + v2 made in the UI', async () => {
  await mkAgent('m', true); await mkAgent('n', false);
  await expect('both agents have v2', !!(agents.m && agents.n), `${agents.m?.id}, ${agents.n?.id}`);
});

for (let r = 1; r <= ROUNDS; r++) {
  await step(r, `Round ${r}: reload → first send on the opened version → switch → send at once (M, then N)`, async () => {
    for (const tag of ['m', 'n']) {
      await openApp(`agents/all/${agents[tag].id}`, trigger());
      await wait(3000);
      const v0 = await vname();
      const first = await sendAt(`Round ${r} first on ${v0}.`);
      if (first.sent) await waitReply(/MSW-/, 180000).catch(() => {});
      const v1 = v0 === 'v2' ? 'base' : 'v2';
      await switchTo(v1); await wait(1500);
      const second = await sendAt(`Round ${r} after switch to ${v1}.`);
      if (!second.sent) await shot(`${r}-${tag}-dropped`, chat());
      rows.push({ r, agent: tag === 'm' ? 'M (model picked)' : 'N (no model)', opened: v0, firstSent: first.sent, switchedTo: v1, sentAfterSwitch: second.sent, composer: second.left });
      if (second.sent) await waitReply(/MSW-/, 180000).catch(() => {});
      else { await box().fill(''); }
    }
    const mine = rows.filter(x => x.r === r);
    for (const x of mine) await expect(`round ${r} ${x.agent}: the message after the switch is sent`, x.sentAfterSwitch && x.firstSent,
      `first ${x.firstSent ? 'sent' : 'DROPPED'} on ${x.opened} · after switch to ${x.switchedTo}: ${x.sentAfterSwitch ? 'sent' : `DROPPED ("${x.composer}")`}`, { defect: 'D18' });
  });
}

await step(ROUNDS + 1, 'Summary', async () => {
  const m = rows.filter(x => x.agent.startsWith('M')), n = rows.filter(x => x.agent.startsWith('N'));
  const d = xs => xs.filter(x => !x.sentAfterSwitch || !x.firstSent).length;
  info('rows', rows);
  info('dropped', { 'M (model picked)': `${d(m)}/${m.length}`, 'N (no model)': `${d(n)}/${n.length}` });
});
