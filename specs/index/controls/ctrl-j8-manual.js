// CTRL j8-manual — control for J8: does a MANUAL Reindex pick up qa5-sched.txt on the index the schedule failed to run?
// Needs: toolkit 50 / index qa5-sch-12161305 from the J8 run 12161305 (read-only reuse of this round's fixture)
const IDX = 'qa5-sch-12161305';
const MARK = 'Schedulemarker zebra quartz lantern';
const toggler = () => page.getByRole('group', { name: 'Edit Index Toggler' });
const counter = async () => (await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
const chatText = async () => (await page.getByTestId('chat-message-list').innerText().catch(() => '')).replace(/\s+/g, ' ');
await step(1, 'Before: still no scheduled run (13:10 target is long past)', async () => {
  await openApp('toolkits/all/50', page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByText(IDX, { exact: true }).first().click();
  await toggler().waitFor({ timeout: 20000 });
  await toggler().getByRole('button', { name: 'History' }).click();
  await wait(2000);
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('now / counter / history', [new Date().toString(), await counter(), t.slice(0, 400)]);
  await expect('history still has only the first run (no 2nd Reindexed row)', (t.match(/Reindexed/g) || []).length === 1, t.slice(0, 300));
});
await step(2, 'Manual Reindex picks up the new file', async () => {
  await toggler().getByRole('button', { name: 'Configuration' }).click();
  await wait(1000);
  await page.getByRole('button', { name: 'Reindex', exact: true }).click();
  await wait(1500);
  const dlg = page.getByRole('dialog');
  if (await dlg.count()) { info('dialog', (await dlg.innerText()).replace(/\s+/g, ' ')); await dlg.getByRole('button', { name: /Reindex|Confirm|Yes|OK/i }).last().click(); }
  await poll(() => pageText(/In Progress/), n => n === 0, 240000, 1500).catch(() => {});
  await wait(4000);
  info('counter', await counter());
  await expect('counter shows 2 files', /\/\s*2\b/.test(await counter()), await counter());
});
await step(3, 'Search finds the marker from qa5-sched.txt', async () => {
  await toggler().getByRole('button', { name: 'Run' }).click();
  await page.getByRole('textbox', { name: 'Query' }).fill(MARK);
  const co = page.locator('input[value="0.1"]').first();
  if (await co.count()) await co.fill('0');
  const before = await page.getByTestId('chat-message-item').count();
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(async () => await page.getByTestId('chat-message-item').count(), n => n > before, 90000, 1000).catch(() => {});
  await wait(5000);
  const res = (await chatText()).split('Assistant').pop();
  info('result', res.slice(0, 500));
  await expect('marker found from qa5-sched.txt (index CAN pick it up)', /qa5-sched\.txt/.test(res) && /Schedulemarker/.test(res), res.slice(0, 300));
});
