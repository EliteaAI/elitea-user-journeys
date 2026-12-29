// UJ-MODELCONFIG-003 — Set the project's Default / High / Low model · journey doc journeys/model_configuration/UJ-MODELCONFIG-003-tier-defaults.md · run: ./run.sh UJ-MODELCONFIG-003
// SPEC j3-tier-defaults — Set the project's Default / High / Low model (own models listed by tier, choice stays)
// Journey:  JOURNEYS.md J3 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    at least one project-own LLM model with High tier + Low tier checked (J1 makes one; default gpt-6-astra-2026-09-03
//           title, SPEC_VARS OWN_MODEL); shared models LOW_SHARED (GPT-6-Luna) and DEFAULT_PICK (Claude Haiku 5.5)
// Fixtures: none; the spec changes the project's Low-tier (kept: the UI has no way back to None, dev neither) and Default model (restored in step 5)
// Known:    #4826 — project-own models are missing from the tier dropdowns (D1, steps 1 and 2)
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const V = (ENV.VARS || {});
const OWN = V.OWN_MODEL || 'gpt-6-astra-2026-09-03', LOW = V.LOW_SHARED || 'GPT-6-Luna', PICK = V.DEFAULT_PICK || 'Claude Haiku 5.5';
var L = {
  section: t => page.getByRole('button', { name: new RegExp(`^${t}\\b`) }).first(),
  tier: label => page.getByText(label, { exact: true }).first().locator('xpath=following::*[@role="combobox"][1]'),
  option: t => page.getByRole('option', { name: t, exact: true }),

};
const options = async label => {
  await loc('tier', label).click(); await wait(900);
  const o = await page.evaluate(() => [...document.querySelectorAll('[role=option]')].map(x => x.innerText.trim()).filter(Boolean));
  return o;
};
// Escape does not close this select's list (it stayed open over the page, run 12281621): click the page heading instead.
const close = async () => { await page.keyboard.press('Escape'); await wait(300);
  if (await page.getByRole('option').first().isVisible().catch(() => false)) await page.getByTestId('shell-title').click({ force: true }).catch(() => page.mouse.click(5, 5));
  await wait(400); };
const value = async label => (await loc('tier', label).innerText()).trim();
const reload = async () => { await openApp('settings/model-configuration', loc('tier', 'Default')); await wait(1500); };
let before = {};

await step(0, 'Seed: none; the three dropdowns show', async () => {
  await reload();
  before = { def: await value('Default'), high: await value('High-tier'), low: await value('Low-tier') };
  await shot('0');
  await note('current defaults', before);
  await expect('Default, High-tier and Low-tier dropdowns are shown', !!before.def, JSON.stringify(before));
});

await step(1, 'Low-tier dropdown: shared low-tier models plus the project\'s own low-tier model', async () => {
  const o = await options('Low-tier');
  await shot('1'); await close();
  info('Low-tier options', o.join(' | '));
  await expect(`Low-tier lists the shared low-tier model ${LOW}`, o.includes(LOW), o.join(' | '));
  await expect(`Low-tier lists the project's own low-tier model ${OWN} (old app lists its own model)`, o.includes(OWN), o.join(' | '), { defect: 'D1' });
});

await step(2, 'High-tier dropdown: the same rule for high tier', async () => {
  const o = await options('High-tier');
  await shot('2'); await close();
  info('High-tier options', o.join(' | '));
  await expect(`High-tier lists the project's own high-tier model ${OWN}`, o.includes(OWN), o.join(' | '), { defect: 'D1' });
});

await step(3, `Pick Low-tier = ${LOW}; reload: the choice stays`, async () => {
  await loc('tier', 'Low-tier').click(); await loc('option', LOW).click(); await wait(2500);
  await reload();
  const v = await value('Low-tier');
  await shot('3', loc('tier', 'Low-tier'));
  await expect(`Low-tier shows ${LOW} after reload`, v === LOW, v);
});

await step(4, `Pick Default = ${PICK}; reload; a new chat starts on it`, async () => {
  await loc('tier', 'Default').click(); await loc('option', PICK).click(); await wait(2500);
  await reload();
  const v = await value('Default');
  await expect(`Default shows ${PICK} after reload`, v === PICK, v);
  await newChat();
  const on = page.getByRole('button', { name: /Click to switch to raw LLM chat/ });
  if (await on.isVisible().catch(() => false)) { await on.click(); await wait(800); }
  const chatModel = (await page.getByLabel('Select LLM Model').innerText().catch(() => '')).trim();
  await shot('4');
  const off = page.getByRole('button', { name: /Click to enable Orchestrator mode/ });
  if (await off.isVisible().catch(() => false)) await off.click();
  await expect(`a new chat's model is ${PICK}`, chatModel.includes(PICK), chatModel);
});

await step(5, 'Restore the project Default model (a tier, once set, has no "None" to go back to — same on dev)', async () => {
  await reload();
  if (before.def && before.def !== PICK) { await loc('tier', 'Default').click(); await loc('option', before.def).click(); await wait(2500); }
  await reload();
  const now = { def: await value('Default'), low: await value('Low-tier') };
  await shot('5');
  info('Low-tier after the journey (cannot be cleared in the UI, dev neither)', now.low);
  await expect('Default is back to what it was', now.def === before.def, JSON.stringify({ before, now }));
});
