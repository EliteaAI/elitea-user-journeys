// UJ-INDEX-003 — Search an index · journey doc journeys/index/UJ-INDEX-003-search-index.md · run: ./run.sh UJ-INDEX-003
// SPEC j3-search-index — Search an index
// Journey:  JOURNEYS.md J3 (UJ-INDEX-003) · feature indexes · written 2026-12-10 by Sshchornyi
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-srch-<stamp> with alpha/beta/broken files, artifact toolkit with index + search tools,
//           index built through the New Index form (ends with 0/2 indexed, 1 skipped)
// Known:    none
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const BUCKET = fresh('qa5-srch');
const IDX = fresh('qa5-j3').slice(0, 32);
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
  await wait(4000);   // let the answer stream in
  return chatText();
}

await step(0, 'Seed fixtures and build the index', async () => {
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
  await poll(() => pageText(/In Progress/), n => n === 0, 180000, 1500);
  await wait(1500);
  const total = await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '');
  await expect('index built: 2 files indexed', /\/\s*2\b/.test(total), `counter="${total}"`);
});

await step(1, 'Open index → Search', async () => {
  await page.getByText(IDX, { exact: true }).first().click();
  await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
  await expect('Run tab with a Query field is shown', await page.getByRole('textbox', { name: 'Query' }).isVisible(), 'Query');
  await expect('search chat pane is shown', (await chatText()).includes('Configure search parameters'), (await chatText()).slice(0, 150));
});

await step(2, 'Pick Search Index, enter the query', async () => {
  const tool = page.locator('input[value="search_index"]');
  info('tool input value', await tool.inputValue().catch(() => ''));
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('tool Search Index is selected', /Search Index/.test(txt), txt.slice(0, 160));
  await page.getByRole('textbox', { name: 'Query' }).fill('IDX-1002 beta vector search');
  await expect('Cut Off 0.1 present', (await page.locator('input[value="0.1"]').count()) > 0, 'Cut Off');
  await expect('Search Top 10 present', (await page.locator('input[value="10"]').count()) > 0, 'Search Top');
  await expect('Filter parameter present', /Filter/.test(txt), 'Filter');
  const opts = await page.getByText(/Stepback Search Index|Stepback Summary Index/).count();
  info('stepback labels visible', opts);
});

await step(3, 'Run the search', async () => {
  const t = await runSearch('IDX-1002 beta vector search');
  info('chat', t.slice(0, 500));
  await expect('result contains Ref: IDX-1002', /IDX-1002/.test(t), t.slice(0, 300));
  await expect('result names qa5-beta.md', /qa5-beta\.md/.test(t), t.slice(0, 300));
});

await step(4, 'Control: marker of a never-indexed file', async () => {
  const t = await runSearch('IDX-1003 broken');
  info('chat', t.slice(-300));
  const after = t.split('IDX-1002 beta vector search').pop();
  await expect('no hit for the file that was skipped (Ref: IDX-1003)', !/Ref:\s*IDX-1003/.test(after), after.slice(0, 300));
});
