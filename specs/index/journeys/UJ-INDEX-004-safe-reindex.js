// UJ-INDEX-004 — Reindex safely · journey doc journeys/index/UJ-INDEX-004-safe-reindex.md · run: ./run.sh UJ-INDEX-004
// SPEC j4-safe-reindex — Reindex safely (active index stays usable)
// Journey:  JOURNEYS.md J4 (UJ-INDEX-004) · feature indexes · written 2026-12-11 by Sshchornyi
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-rei-<stamp> with alpha/beta/broken files, artifact toolkit with index + search tools,
//           index built through the New Index form (2 indexed, 1 skipped), control search before the reindex
// Known:    none
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

const BUCKET = fresh('qa5-rei');
const IDX = fresh('qa5-j4').slice(0, 32);
let tk;
async function upload(name, content, type) {
  return page.evaluate(async ([p, b, n, c, t]) => {
    const fd = new FormData(); fd.append('file', new Blob([c], { type: t }), n);
    const r = await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd });
    return r.status;
  }, [PID, BUCKET, name, content, type]);
}
const chatText = async () => (await page.getByTestId('chat-message-list').innerText().catch(() => '')).replace(/\s+/g, ' ');
async function runSearch(query) {
  const before = (await page.getByTestId('chat-message-item').count());
  const q = page.getByRole('textbox', { name: 'Query' });
  await q.fill(query);
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(async () => await page.getByTestId('chat-message-item').count(), n => n > before, 60000, 1000).catch(() => {});
  await wait(4000);
  return chatText();
}
async function counter() {
  return (await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
}
async function waitDone(ms = 180000) {
  await poll(() => pageText(/In Progress/), n => n === 0, ms, 1500);
  await wait(1500);
}
async function openIndex() {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByText(IDX, { exact: true }).first().click();
  await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
}
async function reindex() {
  await page.getByRole('group', { name: 'Edit Index Toggler' }).getByRole('button', { name: 'Configuration' }).click();
  const btn = page.getByRole('button', { name: 'Reindex', exact: true }).first();
  await btn.waitFor({ timeout: 15000 });
  await btn.click();
  const dlg = page.getByRole('dialog').filter({ hasText: /Reindex confirmation/ });
  await dlg.waitFor({ timeout: 10000 });
  await shot('dialog', dlg);
  await dlg.getByRole('button', { name: 'Reindex', exact: true }).click();
}

await step(0, 'Seed fixtures, build the index, control search before reindex', async () => {
  await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const s = [
    await upload('qa5-alpha.txt', `# QA5 alpha\nRef: IDX-1001\nAlpha document about indexing.`, 'text/plain'),
    await upload('qa5-beta.md', `# QA5 beta\nRef: IDX-1002\nBeta document about vector search.`, 'text/markdown'),
    await upload('qa5-broken.bin', 'Ref: IDX-1003 broken\x00\x01\x02\xff\xfe', 'application/octet-stream'),
  ];
  info('upload statuses', s);
  tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: fresh('QA5-idx-tk'), type: 'artifact', description: '',
      settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index', 'stepback_search_index', 'stepback_summary_index'] } } });
  await note('fixtures', fixtures, 1500);
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  await page.getByRole('button', { name: 'Index', exact: true }).click({ timeout: 15000 });
  await waitText(/In Progress/, 30000);
  await waitDone();
  const total = await counter();
  await expect('index built: 2 files indexed', /\/\s*2\b/.test(total), `counter="${total}"`);
  await page.getByText(IDX, { exact: true }).first().click();
  await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
  const t = await runSearch('IDX-1002 beta vector search');
  await expect('control: marker IDX-1002 found before reindex', /IDX-1002/.test(t), t.slice(0, 300));
});

await step(1, 'Reindex the existing index', async () => {
  await reindex();
  await waitText(/In Progress/, 30000).catch(() => info('In Progress not caught (fast run)'));
  await waitDone();
  const total = await counter();
  info('counter after reindex', total);
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('run finished, no In Progress / Failed text', !/In Progress|Failed/i.test(txt), txt.slice(0, 250));
  await expect('index again shows 2 indexed', /\/\s*2\b/.test(total), `counter="${total}"`);
  await expect('Reindex button available again', await page.getByRole('button', { name: 'Reindex', exact: true }).first().isVisible().catch(() => false), 'Reindex');
});

await step(2, 'Search after reindex', async () => {
  await page.getByRole('group', { name: 'Edit Index Toggler' }).getByRole('button', { name: 'Run' }).click();
  await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
  const t = await runSearch('IDX-1002 beta vector search');
  info('chat', t.slice(-400));
  const after = t.split('IDX-1002 beta vector search').pop();
  await expect('marker IDX-1002 still found after reindex', /IDX-1002/.test(after), after.slice(0, 300));
  await expect('result names qa5-beta.md', /qa5-beta\.md/.test(after), after.slice(0, 300));
});

await step(3, 'Failed reindex keeps the old content searchable', async () => {
  // Break the source: delete the bucket (fixture of this run only), then reindex.
  const st = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`);
  info('bucket delete', st);
  await reindex();
  await wait(5000);
  await waitDone(120000).catch(() => info('still In Progress after 120 s'));
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('main after failed reindex', txt.slice(0, 500));
  await expect('failed reindex is visible (Failed / error status)', /Failed|Error|failed/.test(txt), txt.slice(0, 300));
  await expect('failure reason names the missing bucket', /bucket .* not found|not readable/i.test(await page.locator('main').innerText()), txt.slice(0, 200));
  await shot('3-failed');
  const runBtn = page.getByRole('group', { name: 'Edit Index Toggler' }).getByRole('button', { name: 'Run' });
  const runOn = await runBtn.isEnabled().catch(() => false);
  // D3: a failed reindex disables the Run tab ("Not valid index state for running tools"), so the old data cannot be searched
  await expect('Run (search) stays available after a failed reindex', runOn, 'Run tab disabled', { defect: 'D3' });
  if (runOn) {
    await runBtn.click();
    await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
    const t = await runSearch('IDX-1002 beta vector search');
    const after = t.split('IDX-1002 beta vector search').pop();
    await expect('old content still searchable after failed reindex', /Ref:\s*IDX-1002/.test(after), after.slice(0, 300), { defect: 'D3' });
  } else {
    await runBtn.hover({ force: true }).catch(() => {});
    await wait(1000);
    info('Run tooltip', await page.getByRole('tooltip').allInnerTexts().catch(() => []));
    await shot('3-run-disabled');
  }
});
