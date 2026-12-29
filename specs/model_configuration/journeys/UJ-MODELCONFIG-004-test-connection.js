// UJ-MODELCONFIG-004 — Prove a model works before relying on it · journey doc journeys/model_configuration/UJ-MODELCONFIG-004-test-connection.md · run: ./run.sh UJ-MODELCONFIG-004
// SPEC j4-test-connection — Prove a model works before relying on it (Test connection good / broken, no side effects, page status agrees)
// Journey:  JOURNEYS.md J4 · feature model_configuration · written 2026-12-28 by SamvelSimonyan
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
// Needs:    a project-own LLM model whose provider serves it (default title gpt-6-astra-2026-09-03, SPEC_VARS OWN_MODEL)
// Fixtures: none; the form is edited without saving (Cancel), so nothing changes
// Known:    #4826 — the page calls a model "Not usable" that Test connection reaches (D1, step 4)
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

const V = (ENV.VARS || {});
const OWN = V.OWN_MODEL || 'gpt-6-astra-2026-09-03';
const BAD = 'qa5-no-such-model';
var L = {
  card: name => page.getByText(name, { exact: true }).first(),
  section: t => page.getByRole('button', { name: new RegExp(`^${t}\\b`) }).first(),
  testConn: () => page.getByRole('button', { name: 'Test connection' }),
  modelName: () => page.getByRole('textbox', { name: 'Name', exact: true }).last(),
  cancel: () => page.getByTestId('page-toolbar').getByRole('button', { name: /^(Cancel|Discard)$/ }),
  checkAll: () => page.getByRole('button', { name: 'Check connections' }),
};
const resultText = () => page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(x => /Test connection/.test(x.innerText));
  return (b?.parentElement?.parentElement?.innerText || '').replace('Test connection', '').trim().slice(0, 240);
});
const cardStatus = name => page.evaluate(n => {
  const el = [...document.querySelectorAll('main *')].find(e => e.childElementCount === 0 && e.textContent.trim() === n);
  let c = el; for (let i = 0; i < 4 && c; i++) c = c.parentElement;
  return c ? c.innerText.replace(/\s+/g, ' ').slice(0, 200) : '';
}, name);
const leave = async () => {   // Cancel; accept the "unsaved changes" dialog if one shows
  page.once('dialog', d => d.accept().catch(() => {}));
  await loc('cancel').click().catch(() => {});
  const ok = page.getByRole('button', { name: /^(Discard|Leave|Yes|OK)$/ });
  if (await ok.isVisible().catch(() => false)) await ok.click();
  await wait(1200);
};
let editUrl = '';

await step(0, `Seed: none; the edit form of ${OWN} opens`, async () => {
  await openApp('settings/model-configuration', loc('card', OWN));
  await loc('card', OWN).click();
  await loc('testConn').waitFor({ timeout: 30000 });
  editUrl = page.url().replace(/^.*\/app\//, '');
  await shot('0');
  await expect(`the edit form of ${OWN} opens`, /edit-configuration/.test(page.url()) && (await loc('modelName').inputValue()) === OWN, page.url());
});

await step(1, 'Test connection on the saved model: success with its duration', async () => {
  await loc('testConn').click();
  const ok = await waitText(/Connected in [\d.]+ ?s/, 60000);
  await shot('1');
  await expect('Test connection says "Connected in N s"', ok, await resultText());
});

await step(2, `Model name ${BAD} (not saved) → Test connection: a failure that names the model / "not found"`, async () => {
  await loc('modelName').fill(BAD);
  await wait(500);
  const cleared = !/Connected in/.test(await resultText());
  info('the earlier result is cleared after the change (ELITEA-4168)', String(cleared));
  await loc('testConn').click();
  const t = await poll(resultText, x => !!x && !/Testing|Checking/i.test(x) && !/Connected in/.test(x), 60000, 1000);
  await shot('2');
  await expect('Test connection fails and says the model was not found', /not found|no such|does not exist|unknown model|404/i.test(t), t);
});

await step(3, 'Cancel; reopen the model: nothing was changed', async () => {
  await leave();
  await openApp(editUrl, loc('testConn'));
  const v = await loc('modelName').inputValue();
  await shot('3');
  await expect(`Model name is still ${OWN}`, v === OWN, v);
});

await step(4, 'AI Providers → Check connections: the card result agrees with Test connection', async () => {
  await leave();
  await openApp('settings/model-configuration', loc('checkAll'));
  await loc('checkAll').click();
  await wait(8000);
  const st = await cardStatus(OWN);
  await shot('4', loc('card', OWN));
  info('card after Check connections', st);
  await expect('the card does not call the model unusable after it connected (step 1)', !/Not usable/i.test(st), st, { defect: 'D1' });
});
