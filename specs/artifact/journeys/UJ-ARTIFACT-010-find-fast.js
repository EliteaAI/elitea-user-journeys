// UJ-ARTIFACT-010 — Find and open things fast in a bucket with many files · journey doc journeys/artifact/UJ-ARTIFACT-010-find-fast.md · run: ./run.sh UJ-ARTIFACT-010
// SPEC j10-find-fast — Find and open things fast in a bucket with many files (paging, search, empty states, deep links)
// Journey:  JOURNEYS.md J10 (UJ-ARTIFACT-010) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 10           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; no chat model, no second user
// Fixtures: step 0 seeds bucket qa5-many-<run> (f01.txt … f12.txt at the root, docs/d1.txt and docs/d2.txt) and an empty
//           bucket qa5-empty-<run> over the API; both deleted at the end
// Known:    D1 (step 4): a file search with no match shows the empty-bucket state "No files in this bucket" (the old app shows an empty table and no message); elitea-ng/elitea-platform#4075
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json

const MANY = fresh('qa5-many');
const EMPTY = fresh('qa5-empty');
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const pager = () => page.getByText(/^\d+ - \d+ of \d+$/).first().innerText().catch(() => '(no pager)');
const bodyRows = async () => Math.max(0, (await page.getByRole('table').getByRole('row').count()) - 1);
const tableSearch = () => page.getByRole('textbox', { name: 'Search' }).last();
const bucketSearch = () => page.getByRole('textbox', { name: 'Search' }).first();
const pins = () => page.getByRole('button', { name: /^Pin / }).evaluateAll(e => e.map(x => x.getAttribute('aria-label').replace(/^Pin /, '')));
const names = Array.from({ length: 12 }, (_, i) => `f${String(i + 1).padStart(2, '0')}.txt`).concat(['docs/d1.txt', 'docs/d2.txt']);

try {
  await step(0, 'Seed a bucket with 12 files and a folder, and an empty bucket (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const codes = await page.evaluate(async ([pid, many, empty, files]) => {
      const out = [];
      for (const b of [many, empty]) out.push((await fetch(`/api/v2/artifacts/buckets/${pid}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: b }) })).status);
      for (const n of files) { const f = new FormData(); f.append('file', new Blob([`x ${n}`], { type: 'text/plain' }), n); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${many}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, MANY, EMPTY, names]);
    await note('fixtures', { many: MANY, empty: EMPTY, statuses: codes.join(',') });
    await expect('both buckets and all 14 files were created', codes.every(s => s < 300) && codes.length === 16, codes.join(','));
  });

  await step(1, 'Open the big bucket: the first page shows 10 of 13 rows', async () => {
    await openApp(`artifacts?bucket=${MANY}`, page.getByRole('heading', { name: MANY }).first());
    await poll(() => bodyRows(), n => n > 0, 20000).catch(() => {});
    await expect('the pager reads "1 - 10 of 13" (12 files + the docs folder)', (await pager()) === '1 - 10 of 13', await pager());
    await expect('exactly 10 rows are listed', (await bodyRows()) === 10, String(await bodyRows()));
    await expect('Previous page is disabled, Next page is enabled', (await page.getByRole('button', { name: 'Go to previous page' }).isDisabled()) && (await page.getByRole('button', { name: 'Go to next page' }).isEnabled()), 'prev disabled, next enabled');
    await expect('the default page size is 10', await vis(page.getByRole('button', { name: 'Rows per page: 10' })), 'Rows per page: 10');
  });

  await step(2, 'Go to the next page and back', async () => {
    await page.getByRole('button', { name: 'Go to next page' }).click();
    await poll(pager, t => t === '11 - 13 of 13', 10000).catch(() => {});
    await expect('page 2 reads "11 - 13 of 13" with 3 rows', (await pager()) === '11 - 13 of 13' && (await bodyRows()) === 3, `${await pager()} / ${await bodyRows()} rows`);
    await expect('on the last page Next is disabled and Previous is enabled', (await page.getByRole('button', { name: 'Go to next page' }).isDisabled()) && (await page.getByRole('button', { name: 'Go to previous page' }).isEnabled()), 'next disabled, prev enabled');
    await shot('2-page2', page.locator('main'));
    await page.getByRole('button', { name: 'Go to previous page' }).click();
    await poll(pager, t => t === '1 - 10 of 13', 10000).catch(() => {});
    await expect('Previous returns to "1 - 10 of 13"', (await pager()) === '1 - 10 of 13', await pager());
  });

  await step(3, 'Show more rows per page', async () => {
    await page.getByRole('button', { name: 'Rows per page: 10' }).click();
    const opts = await page.getByRole('menuitem').allInnerTexts();
    await expect('the page-size menu offers 10, 25, 50 and 100', ['10', '25', '50', '100'].every(o => opts.includes(o)), opts.join(', '));
    await page.getByRole('menuitem', { name: '25', exact: true }).click();
    await poll(pager, t => t === '1 - 13 of 13', 10000).catch(() => {});
    await expect('with 25 rows per page everything fits: "1 - 13 of 13", 13 rows', (await pager()) === '1 - 13 of 13' && (await bodyRows()) === 13, `${await pager()} / ${await bodyRows()} rows`);
    await shot('3-25rows', page.locator('main'));
  });

  await step(4, 'Search inside the bucket', async () => {
    await tableSearch().fill('f1');
    await poll(pager, t => t === '1 - 3 of 3', 10000).catch(() => {});
    await expect('searching "f1" leaves f10, f11 and f12', (await pager()) === '1 - 3 of 3' && (await vis(cell('f10.txt'))) && (await vis(cell('f11.txt'))) && (await vis(cell('f12.txt'))), `${await pager()}`);
    await shot('4-search', page.locator('main'));
    await tableSearch().fill('zzz-nothing');
    await page.waitForTimeout(3000);
    const emptyState = await vis(page.getByText('No files in this bucket'));
    await expect('a search with no match leaves an empty table and does not say the bucket is empty', !emptyState, emptyState ? 'No files in this bucket' : 'empty table', { defect: 'D1' });
    await tableSearch().fill('');
    await poll(pager, t => /of 13$/.test(t), 10000).catch(() => {});
    await expect('clearing the search brings all 13 rows back', /of 13$/.test(await pager()), await pager());
  });

  await step(5, 'Search the bucket list', async () => {
    await page.getByRole('button', { name: 'Search buckets' }).click();
    await bucketSearch().fill(`empty-${RUN}`);
    await poll(pins, l => l.length === 1, 8000).catch(() => {});
    const only = await pins();
    await expect('the list narrows to the one matching bucket', only.length === 1 && only[0] === EMPTY, only.join(', '));
    await bucketSearch().fill('zzzz-nothing');
    await expect('a bucket search with no match says so', await waitText(/No buckets found/, 8000), 'No buckets found');
    await shot('5-bucket-search', page.locator('body'));
  });

  await step(6, 'Open the empty bucket', async () => {
    await openApp(`artifacts?bucket=${EMPTY}`, page.getByRole('heading', { name: EMPTY }).first());
    await expect('an empty bucket says "No files in this bucket"', await waitText(/No files in this bucket/, 15000), 'No files in this bucket');
    await shot('6-empty', page.locator('main'));
  });

  await step(7, 'Open a folder, a file and a missing bucket straight from a link', async () => {
    await openApp(`artifacts?bucket=${MANY}&folder=docs`, cell('d1.txt'));
    await expect('?folder=docs lists the files of that folder', (await vis(cell('d1.txt'))) && (await vis(cell('d2.txt'))), 'd1.txt, d2.txt');
    await shot('7-folder-link', page.locator('main'));
    await openApp(`artifacts?bucket=${MANY}&file=docs/d1.txt`, page.getByRole('button', { name: 'Close preview' }));
    await expect('?file=… opens that file in the preview', await waitText(/x docs\/d1\.txt/, 15000), 'x docs/d1.txt');
    await shot('7-file-link', page.locator('body'));
    await openApp('artifacts?bucket=qa5-no-such-bucket', page.getByText('Bucket not found'));
    await expect('a link to a missing bucket says "Bucket not found"', await vis(page.getByText('Bucket not found').first()), 'Bucket not found');
  });

} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  await del('DELETE', `/artifacts/buckets/${PID}/${MANY}`, 'many bucket');
  await del('DELETE', `/artifacts/buckets/${PID}/${EMPTY}`, 'empty bucket');
}
