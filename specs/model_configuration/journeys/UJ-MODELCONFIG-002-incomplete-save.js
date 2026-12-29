// UJ-MODELCONFIG-002 — A wrong form tells me what is wrong · journey doc journeys/model_configuration/UJ-MODELCONFIG-002-incomplete-save.md · run: ./run.sh UJ-MODELCONFIG-002
// SPEC j2-incomplete-save — A wrong form tells me what is wrong (save an LLM model with required fields empty)
// Journey:  JOURNEYS.md J2 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    nothing (the create form of an LLM model)
// Fixtures: none seeded; if the product saves the incomplete model, it stays as test data (qa5-mc-inc-<run stamp>)
// Known:    #4825 — Save with required fields empty shows no message (D2, steps 2 and 3)
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const NAME = fresh('qa5-mc-inc');
var L = {
  testConn: () => page.getByRole('button', { name: 'Test connection' }),
  displayName: () => page.locator('input').first(),
  save: () => page.getByTestId('page-toolbar').getByRole('button', { name: 'Save' }),
  card: name => page.getByText(name, { exact: true }).first(),
  section: t => page.getByRole('button', { name: new RegExp(`^${t}\\b`) }).first(),
};
// What the user can read as an error: field helper texts in error state, alerts, snackbars.
const errorsShown = () => page.evaluate(() => [...document.querySelectorAll('.Mui-error.MuiFormHelperText-root, [role=alert], .MuiAlert-message, #notistack-snackbar')]
  .map(e => e.innerText.trim()).filter(t => t && !/^\*?$/.test(t)));
const REQUIRED = /required|must|missing|empty|invalid/i;

await step(0, 'Seed: none; the create form opens', async () => {
  await openApp('settings/create-configuration/llm_model', loc('testConn'));
  await shot('0');
  await expect('the LLM model create form opens', await loc('displayName').isVisible(), page.url());
});

await step(1, 'Type only the display name: Save is enabled or says why not', async () => {
  await loc('displayName').fill(NAME);
  await wait(600);
  const enabled = await loc('save').isEnabled();
  await shot('1');
  info('Save enabled with only the display name', String(enabled));
  await expect('Save is enabled (old app) or disabled with a visible reason', enabled || (await errorsShown()).length > 0, `enabled=${enabled}`);
});

let after = { url: '', errs: [] };
await step(2, 'Save: a message names the missing required field and the form stays open', async () => {
  await loc('save').click();
  await wait(3500);
  after = { url: page.url(), errs: await errorsShown() };
  await shot('2');
  await note('after Save', after);
  await expect('a message says which required field is missing (old app: "Model name is required." …)',
    after.errs.some(t => REQUIRED.test(t)), JSON.stringify(after.errs).slice(0, 200) || 'no message', { defect: 'D2' });
  await expect('the form stays open (nothing saved)', /create-configuration/.test(after.url), after.url, { defect: 'D2' });
});

await step(3, 'AI Providers: no new incomplete card, or the card says why it is not usable', async () => {
  await openApp('settings/model-configuration', loc('section', 'LLMs'));
  await wait(1500);
  const listed = await loc('card', NAME).isVisible().catch(() => false);
  const st = listed ? await page.evaluate(n => { const el = [...document.querySelectorAll('main *')].find(e => e.childElementCount === 0 && e.textContent.trim() === n); let c = el; for (let i = 0; i < 4 && c; i++) c = c.parentElement; return c ? c.innerText.replace(/\s+/g, ' ').slice(0, 160) : ''; }, NAME) : '';
  await shot('3', listed ? loc('card', NAME) : undefined);
  info('incomplete model card', listed ? st : 'not listed');
  await expect('nothing incomplete was saved (old app), or its card says why it is not usable',
    !listed || REQUIRED.test(st), listed ? st : 'not listed', { defect: 'D2' });
});
