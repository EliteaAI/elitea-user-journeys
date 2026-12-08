// CTRL set-default — D1 control: does the Default marker render once a default is set explicitly in the UI?
// Repro: ./run.sh ctrl set-default (or as a spec) · creates its own agent over the API (fixture, not the journey)
let a;
await step(0, 'Seed agent (API)', async () => {
  a = await agentFixture(fresh('QA5-ctrl-default'), 'Reply with: Ref: CTRL-1');
  await note('fixtures', fixtures);
});
const opts = () => page.locator('[role="option"], [role="menuitem"]');
await step(1, 'Open the agent: selector has no Default marker yet', async () => {
  await openApp(`agents/latest/${a.id}`, page.getByTestId('version-selector-trigger'));
  await page.getByTestId('version-selector-trigger').click();
  await opts().first().waitFor({ timeout: 15000 });
  const n = await page.getByTestId('agent-version-default-marker').count();
  info('marker count before set-default', n);
  info('menu items', await opts().allInnerTexts());
});
await step(2, 'Set as default on base: offered but disabled (UI treats base as implicit default)', async () => {
  const set = page.getByTestId('agent-version-set-default');
  const disabled = (await set.getAttribute('aria-disabled')) === 'true' || (await set.isDisabled().catch(() => false));
  info('Set as default disabled on base', disabled);
  await shot('2-set-default', set);
  await expect('UI is consistent: either base shows Default, or Set as default is allowed on it',
    (await page.getByTestId('agent-version-default-marker').count()) > 0 || !disabled,
    `marker=${await page.getByTestId('agent-version-default-marker').count()} setDefaultDisabled=${disabled}`, { defect: 'D1' });
  await page.keyboard.press('Escape');
});
