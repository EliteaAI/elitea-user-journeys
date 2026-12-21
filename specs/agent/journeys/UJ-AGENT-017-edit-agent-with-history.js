// UJ-AGENT-017 — Keep improving an agent people already chat with: save, version and switch without errors, keep its model · journey doc journeys/agent/UJ-AGENT-017-edit-agent-with-history.md · run: ./run.sh UJ-AGENT-017
// SPEC j17-edit-agent-with-history — UJ-AGENT-017: keep improving an agent people already chat with: save, version and
// switch without errors, keep its model
// Journey:  JOURNEYS.md J17 (UJ-AGENT-017) · feature agents · written 2026-12-11 by AksanaBakovets
// Repro:    ./run.sh 17           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 17
// Needs:    project PID (demo 18) with the shared model GPT-6-Luna in its catalogue (shared from project 1)
// Fixtures: step 0 — agent QA5-hist-<run> over the API (base: Ref HIST1), then 3 test-chat messages sent in the UI
//           (the history the journey is about)
// Known:    D18 step 4 — the first message to a version is dropped without a notice while the test conversation is
//           being created (ChatBox.helpers.ts:178-182 disabledSend, useUserInputSendQuestion.hooks.ts:27). Intermittent.
//           Earlier note: D1 (#3423, a new agent has no default version) may show at step 5 — the spec asserts
//           the marker only after "Set as default", so it is not involved.
// Evidence: evidence/j17-<VERDICT>.webm (whole journey) · evidence/j17-<step>.png (one per step) · evidence/j17.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

// A reload while the editor holds a draft raises a beforeunload prompt; accept it (run 12111445 aborted on it).
page.on('dialog', d => d.accept().catch(() => {}));
const M1 = `Ref: HIST1-${RUN}`, M2 = `Ref: HIST2-${RUN}`, MV2 = `Ref: HISTV2-${RUN}`;
const NAME = fresh('QA5-hist');
const MODEL = 'GPT-6-Luna';
const I = m => `You are a concise assistant. Answer in one short sentence, then end every reply with the line: ${m}`;
const saveBtn = () => page.getByTestId('agent-save-button');
const instr = () => page.getByRole('textbox', { name: 'Instructions' }).first();
// Saved agents open Instructions in a read-only preview; switch to the editor first (same as UJ-AGENT-001).
const editInstr = async () => { if (!(await instr().isVisible().catch(() => false))) { await page.getByRole('group', { name: 'Instructions view' }).getByRole('button', { name: 'Edit mode' }).click(); await instr().waitFor({ state: 'visible' }); } };
const trigger = () => page.getByTestId('version-selector-trigger');
const vname = async () => (await trigger().innerText().catch(() => '')).trim().split(' – ')[0];
const testChat = () => page.getByTestId('agent-test-chat');
const modelName = () => page.getByTestId('model-selector-name').first();
let agent, baseName;

// Every error the user could see: alerts, snackbars, toasts. "LLM settings override" is the old bug of 0148/0095/0096.
const errorsShown = async () => {
  const t = await page.locator('[role="alert"], .MuiSnackbar-root, .MuiAlert-standardError, .MuiAlert-filledError')
    .allInnerTexts().catch(() => []);
  return t.map(s => s.trim()).filter(s => s && /error|fail|override|could not|unable/i.test(s));
};
// After a version switch the test chat remounts and its model chip is blank for a moment; Enter is ignored until the
// chip shows a model, so wait for it (and record how long it stayed blank).
async function testSend(text) {
  const box = testChat().getByTestId('chat-message-input');
  const chip = testChat().getByTestId('model-selector-name').first();
  const t0 = Date.now();
  const m = await poll(() => chip.innerText().catch(() => ''), t => t.trim().length > 0, 30000, 500).catch(() => '');
  if (Date.now() - t0 > 1500 || !String(m).trim()) info('test-chat model chip was blank before send', { ms: Date.now() - t0, now: String(m).trim() || '(blank)' });
  await box.click(); await box.fill(text);
  const before = await messages().count();
  await box.press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
}
async function chooseVersion(label) {
  await trigger().click();
  await page.getByRole('menuitem').filter({ hasText: new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')}\\b`) })
    .first().click({ timeout: 15000 });
  await poll(vname, v => v === label, 30000, 500);
  await wait(1500);
}
// The production build strips MUI icon testids: recognise the icons by their SVG path (PublicIcon = globe ⇒ Shared model,
// BusinessIcon = building ⇒ project model; CheckIcon = the selected version row).
const GLOBE = 'svg path[d*="17.93"]', CHECK = 'svg path[d^="M9 16.17"]';
const isShared = async () => (await modelName().locator(GLOBE).count()) > 0;

await step(0, 'Seed: agent QA5-hist (Ref HIST1) + 3 test-chat messages', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 edit-with-history journey', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: I(M1) }] } });
  await openApp(`agents/all/${agent.id}`, trigger());
  baseName = await vname();
  for (const q of ['What is 2+2?', 'Name a colour.', 'Say hello.']) { await testSend(q); await waitReply(/HIST1-/, 180000); }
  const n = await testChat().getByTestId('chat-message-item').count();
  await expect('the test chat holds the 3 seeded exchanges', n >= 6, `${n} messages`);
  await note('fixtures', { agent: NAME, id: agent.id, base: baseName });
});

await step(1, `Model selector → pick the Shared model ${MODEL}, Save, reload`, async () => {
  await modelName().click();
  const opt = page.getByRole('option').filter({ hasText: MODEL }).first();
  await opt.waitFor({ timeout: 15000 });
  await shot('1-menu', page.getByRole('listbox').first());
  await expect(`the option ${MODEL} carries the Shared (globe) icon`, (await opt.locator(GLOBE).count()) > 0,
    (await opt.locator('svg path').first().getAttribute('d').catch(() => '') || 'no icon').slice(0, 40));
  await opt.click(); await wait(800);
  await expect('the toolbar shows the picked model at once', (await modelName().innerText()).includes(MODEL), await modelName().innerText());
  await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
  await saveBtn().click(); await wait(3000);
  await openApp(`agents/all/${agent.id}`, modelName());
  const label = await poll(() => modelName().innerText(), t => t.includes(MODEL), 20000, 500) || await modelName().innerText();
  await expect(`after reload the model is still ${MODEL}`, label.includes(MODEL), label);
  await expect('after reload the Shared indicator (globe icon) is still shown', await isShared(), label);
});

await step(2, 'Change the instructions to Ref HIST2, Save — no override error', async () => {
  await editInstr(); await instr().click(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(I(M2)); await wait(600);
  await poll(() => saveBtn().isEnabled().catch(() => false), Boolean, 10000, 500);
  await saveBtn().click(); await wait(3000);
  const errs = await errorsShown();
  await expect('Save raises no error / LLM-override toast', errs.length === 0, errs.join(' | ') || 'none');
  await expect('the Save button is disabled again (nothing unsaved)', await saveBtn().isDisabled().catch(() => false), 'disabled=' + await saveBtn().isDisabled().catch(() => '?'));
  await testSend('Say hi.');
  const r = await waitReply(/HIST[12]-/, 180000);
  await shot('2-reply', await lastMessage());
  await expect('the test chat (with history) answers with HIST2', r.text.includes(`HIST2-${RUN}`), r.text.slice(-200));
});

await step(3, 'Save As Version v2 (Ref HISTV2) — no override error', async () => {
  await editInstr(); await instr().click(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(I(MV2)); await wait(600);
  await btn('Save As Version').click();
  const dlg = page.getByRole('dialog');
  await dlg.getByLabel('Version name').waitFor({ timeout: 15000 });
  await dlg.getByLabel('Version name').fill('v2');
  await dlg.getByRole('button', { name: /^(Save|Create|Confirm)$/ }).click();
  await poll(vname, v => v === 'v2', 30000, 500);
  const errs = await errorsShown();
  await expect('Save As Version raises no error / LLM-override toast', errs.length === 0, errs.join(' | ') || 'none');
  await expect('the version selector shows v2', (await vname()) === 'v2', await trigger().innerText());
  await expect(`v2 keeps the model ${MODEL}`, (await modelName().innerText()).includes(MODEL), await modelName().innerText());
});

await step(4, 'Switch to base, then to v2 — selected version marked, each answers with its own Ref', async () => {
  await chooseVersion(baseName);
  let errs = await errorsShown();
  await expect('switching to base raises no error', errs.length === 0, errs.join(' | ') || 'none');
  await expect('the selector shows base', (await vname()) === baseName, await trigger().innerText());
  await testSend('Say hi again.');
  let r = await waitReply(/HIST(2|V2)-/, 180000);
  await shot('4-base-reply', await lastMessage());
  await expect('base answers with HIST2', r.text.includes(`HIST2-${RUN}`), r.text.slice(-200));
  await chooseVersion('v2');
  errs = await errorsShown();
  await expect('switching to v2 raises no error', errs.length === 0, errs.join(' | ') || 'none');
  await trigger().click();
  const sel = page.getByRole('menuitem').filter({ has: page.locator(CHECK) });
  const selText = (await sel.count()) ? (await sel.first().innerText()).trim() : '(no check mark)';
  await shot('4-menu', page.getByRole('menu').first());
  await expect('the version list marks v2 as selected (check mark)', /^v2\b/.test(selText), selText);
  await page.keyboard.press('Escape'); await wait(500);
  await testSend('And once more.');
  r = await waitReply(/HIST(2|V2)-/, 180000);
  await shot('4-v2-reply', await lastMessage());
  await expect('v2 answers with HISTV2', r.text.includes(`HISTV2-${RUN}`), r.text.slice(-200), { defect: 'D18' });
});

await step(5, 'Set v2 as default — default marker on v2', async () => {
  await trigger().click();
  const item = page.getByTestId('agent-version-set-default');
  await expect('the version menu offers "Set as default"', await item.isVisible().catch(() => false),
    (await page.getByRole('menuitem').allInnerTexts().catch(() => [])).join(' · '));
  await item.click();
  const dlg = page.getByTestId('agent-version-set-default-dialog');
  await dlg.waitFor({ timeout: 15000 });
  const named = await dlg.getByTestId('agent-version-set-default-name').innerText().catch(() => '');
  await expect('the "Set as default?" dialog names v2', /\bv2\b/.test(named), named);
  await dlg.getByRole('button', { name: /Set as a default/i }).click();
  await dlg.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
  await wait(1500);
  const errs = await errorsShown();
  await expect('Set as default raises no error', errs.length === 0, errs.join(' | ') || 'none');
  await openApp(`agents/all/${agent.id}`, trigger());
  await trigger().click();
  const def = page.getByRole('menuitem').filter({ has: page.getByTestId('agent-version-default-marker') });
  const defText = (await def.count()) ? (await def.first().innerText()).trim() : '(no default marker)';
  await shot('5-menu', page.getByRole('menu').first());
  await expect('after reload the Default marker is on v2', /^v2\b/.test(defText), defText);
  await expect('only one version carries the Default marker', (await def.count()) === 1, `${await def.count()} marked`);
  await page.keyboard.press('Escape'); await wait(500);
});

await step(6, 'Open Model settings for v2 — modal opens, Apply closes it, model kept', async () => {
  if ((await vname()) !== 'v2') await chooseVersion('v2');
  await page.getByRole('button', { name: 'model settings menu' }).first().click();
  const modal = page.getByRole('dialog').filter({ hasText: 'Model settings' }).or(page.locator('.MuiModal-root').filter({ hasText: 'Model settings' })).first();
  await modal.waitFor({ timeout: 15000 });
  const txt = await modal.innerText();
  await shot('6-modal', modal);
  await expect('the Model settings modal opens with Cancel and Apply', /Cancel/.test(txt) && /Apply/.test(txt), txt.slice(0, 300));
  info('settings shown', txt.replace(/\s+/g, ' ').slice(0, 300));
  await modal.getByRole('button', { name: 'Apply', exact: true }).click();
  await modal.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await expect('Apply closes the modal', !(await modal.isVisible().catch(() => false)), 'hidden');
  if (await saveBtn().isEnabled().catch(() => false)) { await saveBtn().click(); await wait(3000); }
  const errs = await errorsShown();
  await expect('Apply / Save raise no error', errs.length === 0, errs.join(' | ') || 'none');
  await openApp(`agents/all/${agent.id}`, modelName());
  const label = await poll(() => modelName().innerText(), t => t.includes(MODEL), 20000, 500) || await modelName().innerText();
  await expect(`after reload v2 still runs on ${MODEL}`, label.includes(MODEL), `${await vname()} · ${label}`);
});
