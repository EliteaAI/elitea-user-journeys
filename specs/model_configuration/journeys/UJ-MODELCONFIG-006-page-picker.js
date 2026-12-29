// UJ-MODELCONFIG-006 — See the page and pick a model · journey doc journeys/model_configuration/UJ-MODELCONFIG-006-page-picker.md · run: ./run.sh UJ-MODELCONFIG-006
// SPEC j6-page-picker — AI Providers page: what it shows, the OpenAI template, and the model I pick stays picked
// Journey:  JOURNEYS.md J6 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    at least two usable shared LLMs in the catalogue (default GPT-6.1-Terra, SPEC_VARS PICK = GPT-6.1-Sol)
// Fixtures: none; changes no saved setting unless the product saves the pick — then step 3 puts the Default back
// Known:    #4833 — the "Model" selector above Model Capabilities sends no request and is lost on reload (D4, step 2)
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

const V = (ENV.VARS || {});
const PICK = V.PICK || 'GPT-6.1-Sol';
var L = {
  tab: n => page.getByRole('tab', { name: n }),
  section: t => page.getByRole('button', { name: new RegExp(`^${t}\\b`) }).first(),
  tier: label => page.getByText(label, { exact: true }).first().locator('xpath=following::*[@role="combobox"][1]'),
  picker: () => page.getByTestId('model-capabilities-panel').getByRole('combobox').first(),
  chips: () => page.getByTestId('model-capabilities-panel'),
  option: t => page.getByRole('option', { name: t, exact: true }),
};
const reqs = [];
page.on('request', q => { if (/\/api\/v2\/configurations/.test(q.url()) && q.method() !== 'GET') reqs.push(q.method() + ' ' + q.url().replace(/\/\d+(?=\/|$|\?)/g, '/<pid>')); });
const main = async () => (await page.locator('main').innerText()).replace(/\s+/g, ' ');
const reload = async () => { await openApp('settings/model-configuration', loc('tab', 'Configurations')); await wait(2000); };
let before = {};

await step(0, 'Seed: none; the page opens with its tabs and model sections', async () => {
  await reload();
  const t = await main();
  const sections = ['LLMs', 'Embedding', 'Image Generation', 'Speech Recognition', 'Text to Speech', 'AI Credentials'].filter(s => t.includes(s));
  before = { def: (await loc('tier', 'Default').innerText()).trim(), pick: (await loc('picker').innerText().catch(() => '')).trim() };
  await shot('0');
  info('sections shown (old app: all seven, shared models listed in each)', sections.join(' | '));
  await note('before', before);
  await expect('the LLMs section and the Default selector are shown', sections.includes('LLMs') && !!before.def, JSON.stringify(before));
});

await step(1, 'OpenAI Template tab: base URL, server URL, project and a code sample for a model', async () => {
  await loc('tab', 'OpenAI Template').click(); await wait(2000);
  const t = await main();
  await shot('1');
  const ok = /OpenAI-BaseURL:\s*https?:\/\/\S+/.test(t) && /Server URL:\s*https?:\/\/\S+/.test(t) && /Project ID:\s*\d+/.test(t) && /from openai import OpenAI|OpenAI\(/.test(t);
  info('template fields', (t.match(/OpenAI-BaseURL:\s*\S+|Server URL:\s*\S+|Model:\s*\S+/g) || []).join(' | ').replace(/\b\d{2,}\b/g, '<n>'));
  await expect('the template shows non-empty base URL, server URL, project and code', ok, ok ? 'all present' : t.slice(0, 160));
  await loc('tab', 'Configurations').click(); await wait(1500);
});

await step(2, `Pick ${PICK} in the "Model" selector; reload: the pick stays (or is saved)`, async () => {
  reqs.length = 0;
  await loc('picker').click(); await wait(800);
  await loc('option', PICK).click(); await wait(2500);
  const shownNow = (await loc('picker').innerText()).trim();
  const sent = [...reqs];
  await shot('2a', loc('chips'));
  await reload();
  const after = (await loc('picker').innerText().catch(() => '')).trim();
  await shot('2b', loc('chips'));
  await note('picker', { shownNow, sent, after });
  await expect(`the selector shows ${PICK} right after the pick`, shownNow.includes(PICK), shownNow);
  await expect('changing the model sends a save request (#4833 expects an auto-save or a Save button)', sent.length > 0, sent.join(' ; ') || 'no request', { defect: 'D4' });
  await expect(`after reload the selector still shows ${PICK}`, after.includes(PICK), after, { defect: 'D4' });
});

await step(3, 'Restore: the project Default is what it was', async () => {
  await reload();
  let def = (await loc('tier', 'Default').innerText()).trim();
  if (def !== before.def) { await loc('tier', 'Default').click(); await loc('option', before.def).click(); await wait(2500); await reload(); def = (await loc('tier', 'Default').innerText()).trim(); }
  await shot('3');
  await expect('Default is back to what it was', def === before.def, JSON.stringify({ before: before.def, now: def }));
});
