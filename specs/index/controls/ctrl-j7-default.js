// CONTROL for j7: same bucket/toolkit, default Chunking Config (untouched). Do docx/xlsx index at all?
const IDX = fresh('qa5-chunkdef').slice(0, 32);
await step(1, 'Index the same bucket with the default config', async () => {
  await openApp('toolkits/all/40', page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  await page.getByRole('button', { name: 'Index', exact: true }).click({ timeout: 15000 });
  await waitText(/In Progress/, 30000).catch(() => {});
  await poll(() => pageText(/In Progress/), n => n === 0, 240000, 1500);
  await wait(1500);
  const cards = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('cards', cards.slice(0, 300));
  await page.getByText(IDX, { exact: true }).first().click();
  await page.getByRole('group', { name: 'Edit Index Toggler' }).getByRole('button', { name: 'History' }).click();
  await wait(2500);
  await page.locator('main').getByText('Reindexed', { exact: true }).first().click().catch(() => {});
  await wait(1500);
  await shot('1-history');
  const h = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('history', h.slice(0, 700));
  await expect('control: default config indexes all 3 files', /3 documents? indexed/.test(h), h.slice(0, 400));
});
