// UJ-MODELCONFIG-005 — When a model refuses, the message says why · journey doc journeys/model_configuration/UJ-MODELCONFIG-005-refusal-message.md · run: ./run.sh UJ-MODELCONFIG-005
// SPEC j5-refusal-message — When a model refuses, the message says why (never "project budget" while the budget is Unlimited)
// Journey:  JOURNEYS.md J5 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    nothing; the result depends on the providers' state that day: when a model answers, the step only records it
// Fixtures: none (one chat per model, stays as test data)
// Known:    #4824 — a provider refusal is shown as "The usage budget for this work is used up" / MODEL_BUDGET_EXHAUSTED
//           although the project budget is Unlimited (D3, step 1)
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

const V = (ENV.VARS || {});
const MODELS = (V.MODELS || 'Claude Haiku 5.5,GPT-5.6-Terra').split(',');
var L = {
  limit: () => page.getByText('Limit', { exact: true }).first(),
  rawOn: () => page.getByRole('button', { name: /Click to switch to raw LLM chat/ }),
  rawOff: () => page.getByRole('button', { name: /Click to enable Orchestrator mode/ }),
  modelPicker: () => page.getByLabel('Select LLM Model').getByRole('button').first(),
  pickerOption: t => page.getByRole('menuitem', { name: new RegExp(`^${t}\\b`) }).or(page.getByRole('option', { name: new RegExp(`^${t}\\b`) })).first(),
  details: () => page.locator('summary', { hasText: 'Details for support' }).last(),
};
let budget = '';

await step(0, 'Seed: none; Usage shows the project budget', async () => {
  await openApp('settings/usage', loc('limit'));
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  budget = (t.match(/Limit (\S+)/) || [])[1] || '';
  await shot('0');
  await expect('Usage shows the project budget limit', !!budget, budget || t.slice(0, 200));
});

await step(1, 'Chat on each model → "hi": a reply, or a refusal that names the real cause', async () => {
  const seen = {};
  for (const m of MODELS) {
    await newChat();
    if (await loc('rawOn').isVisible().catch(() => false)) { await loc('rawOn').click(); await wait(800); }
    await loc('modelPicker').click(); await wait(800); await loc('pickerOption', m).click();
    await send('hi');
    const r = await poll(lastReply, x => !x.user && (x.done || /used up|refus|error/i.test(x.text)), 120000, 1500);
    let code = '';
    if (await loc('details').isVisible().catch(() => false)) { await loc('details').click(); await wait(500); code = (((await page.locator('main').innerText()).match(/Error code: (\w+)/g) || []).pop() || '').replace('Error code: ', ''); }
    seen[m] = { code, text: r.text.replace(/\s+/g, ' ').slice(0, 160) };
    await shot(`1-${MODELS.indexOf(m) + 1}`, await lastMessage());
    if (await loc('rawOff').isVisible().catch(() => false)) await loc('rawOff').click();
  }
  await note('replies', { budget, ...seen });
  const budgetWording = Object.entries(seen).filter(([, v]) => /usage budget for this work is used up|budget is exhausted/i.test(v.text) || v.code === 'MODEL_BUDGET_EXHAUSTED');
  for (const [m, v] of Object.entries(seen)) info(`${m}`, v.code ? `${v.code}: ${v.text}` : v.text);
  await expect(`no refusal blames the budget while the project budget is ${budget}`,
    !(/unlimited/i.test(budget) && budgetWording.length), budgetWording.map(([m, v]) => `${m}: ${v.code}`).join('; ') || 'no budget refusal', { defect: 'D3' });
});
