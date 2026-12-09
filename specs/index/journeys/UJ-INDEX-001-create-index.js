// UJ-INDEX-001 — Create an index and see it complete · journey doc journeys/index/UJ-INDEX-001-create-index.md · run: ./run.sh UJ-INDEX-001
// SPEC j1-create-index — Create an index and see it complete
// Journey:  JOURNEYS.md J1 (UJ-INDEX-001) · feature indexes · written 2026-12-09 by Sshchornyi
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first)
// Needs:    project with an embedding model (text-embedding-3-small) and PgVector
// Fixtures: step 0 over the API: bucket qa5-idx-<stamp> with 3 files, artifact toolkit with index_data + search_index
// Known:    none
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const BUCKET = fresh('qa5-idx');
const IDX = fresh('qa5-j1').slice(0, 32);
let tk;
async function upload(name, content, type) {
  return page.evaluate(async ([p, b, n, c, t]) => {
    const fd = new FormData(); fd.append('file', new Blob([c], { type: t }), n);
    const r = await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd });
    return r.status;
  }, [PID, BUCKET, name, content, type]);
}

await step(0, 'Seed fixtures (API)', async () => {
  await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const s = [
    await upload('qa5-alpha.txt', `# QA5 alpha\nRef: IDX-1001\nAlpha document about indexing.`, 'text/plain'),
    await upload('qa5-beta.md', `# QA5 beta\nRef: IDX-1002\nBeta document about vector search.`, 'text/markdown'),
    await upload('qa5-broken.bin', 'BIN\x00\x01\x02\xff\xfe', 'application/octet-stream'),
  ];
  info('upload statuses', s);
  tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: fresh('QA5-idx-tk'), type: 'artifact', description: '',
      settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index', 'stepback_search_index', 'stepback_summary_index'] } } });
  await note('fixtures', fixtures, 1500);
});

await step(1, 'Toolkit → Indexes → Add index', async () => {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).waitFor({ timeout: 20000 });
  await expect('New Index form is shown', await page.getByRole('heading', { name: 'New Index' }).isVisible(), 'heading New Index');
  await expect('Index button disabled until a name is entered', await page.getByRole('button', { name: 'Index', exact: true }).isDisabled(), 'Index disabled');
});

await step(2, 'Type name, click Index', async () => {
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  const b = page.getByRole('button', { name: 'Index', exact: true });
  await b.waitFor({ state: 'visible', timeout: 15000 });
  await expect('Index button enabled after name', await b.isEnabled(), IDX);
  await b.click({ timeout: 15000 });
  const inProg = await waitText(/In Progress/, 30000);
  const card = page.getByText(IDX, { exact: true }).first();
  await expect('index card appears with its name', await card.isVisible().catch(() => false), IDX);
  await expect('an in-progress state is shown', inProg, 'In Progress');
});

await step(3, 'Wait for completion', async () => {
  // new app: no "Index is ready" banner; the card shows "<reindexed> / <total indexed>" and a skipped counter
  const gone = await poll(() => pageText(/In Progress/), n => n === 0, 180000, 1500);
  await wait(1500);
  const total = await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '');
  const skipped = await page.getByLabel('total skipped during indexing').first().innerText().catch(() => '');
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('run left the In Progress state', gone === 0, `In Progress nodes: ${gone}`);
  await expect('card shows 2 files indexed', /\/\s*2\b/.test(total), `counter="${total}"`);
  await expect('card shows 1 file skipped', skipped.trim() === '1', `skipped="${skipped}"`);
  info('page text', txt.slice(0, 400));
});

await step(4, 'Name length: type 40 chars', async () => {
  await page.getByRole('button', { name: 'Add index' }).first().click({ timeout: 15000 });
  const f = page.getByRole('textbox', { name: 'Index Name' });
  await f.waitFor({ timeout: 20000 });
  await f.fill('x'.repeat(40));
  const v = await f.inputValue();
  await expect('field stops at 32 characters', v.length === 32, `length ${v.length}`);
});
