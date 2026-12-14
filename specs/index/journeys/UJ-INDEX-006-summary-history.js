// UJ-INDEX-006 — Read the indexing summary and history · journey doc journeys/index/UJ-INDEX-006-summary-history.md · run: ./run.sh UJ-INDEX-006
// SPEC j6-summary-history — Read the indexing summary and history
// Journey:  JOURNEYS.md J6 (UJ-INDEX-006) · feature indexes · written 2026-12-14 by Sshchornyi
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-hs-<stamp> with alpha/beta/broken, artifact toolkit with index tools, index built via the form
// Known:    D5 (summary omits the skipped file name), D6 (raw JSON + 'by schedule' wording in the run message; first run labelled Reindexed)
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

const BUCKET = fresh('qa5-hs');
const IDX = fresh('qa5-j6').slice(0, 32);
let tk;
async function upload(name, content, type) {
  return page.evaluate(async ([p, b, n, c, t]) => {
    const fd = new FormData(); fd.append('file', new Blob([c], { type: t }), n);
    const r = await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd });
    return r.status;
  }, [PID, BUCKET, name, content, type]);
}
const counter = async () => (await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
async function waitDone(ms = 180000) {
  await poll(() => pageText(/In Progress/), n => n === 0, ms, 1500);
  await wait(1500);
}
const toggler = () => page.getByRole('group', { name: 'Edit Index Toggler' });
// the toolkit header has its own (disabled) Save: only count enabled buttons
const btn = (n) => page.locator('button:not([disabled])').filter({ hasText: new RegExp('^' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') });
const stepField = () => page.getByRole('slider', { name: 'Progress Step' });
async function openConfig() {
  await toggler().getByRole('button', { name: 'Configuration' }).click();
  await stepField().waitFor({ timeout: 20000 });
}
async function openIndex() {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByText(IDX, { exact: true }).first().click();
  await toggler().waitFor({ timeout: 20000 });
}
async function setStep(v) {
  const f = stepField();
  await f.focus();
  const cur = Number(await f.inputValue());
  const key = v > cur ? 'ArrowRight' : 'ArrowLeft';
  for (let i = 0; i < Math.abs(v - cur); i++) await page.keyboard.press(key);
  await wait(500);
}
async function historyRows() {
  await toggler().getByRole('button', { name: 'History' }).click();
  await wait(2500);
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  return { text: t, reindexed: (t.match(/Reindexed|Indexed/g) || []).length };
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
  await waitDone();
  const total = await counter();
  await expect('index built: 2 files indexed', /\/\s*2\b/.test(total), `counter="${total}"`);
  await page.getByText(IDX, { exact: true }).first().click();
  await toggler().waitFor({ timeout: 20000 });
});


await step(1, 'Open Run History: the runs are listed', async () => {
  const h = await historyRows();
  info('history text', h.text.slice(0, 900));
  await expect('History view lists the runs (Event + Date columns, a Created row)', /Event/.test(h.text) && /Date/.test(h.text) && /Created/.test(h.text), h.text.slice(0, 300));
  await expect('first indexing run is labelled Indexed (not Reindexed)', /\bIndexed\b/.test(h.text), h.text.slice(0, 300), { defect: 'D6' });
  await expect('history shows a duration or date column', /Duration|Date|\d{2}[.\/]\d{2}[.\/]\d{4}|\d+\s*s\b/i.test(h.text), h.text.slice(0, 300));
});

await step(2, 'Open latest entry: categorised summary, no raw JSON', async () => {
  const main = page.locator('main');
  const rows = main.getByText(/^(Indexed|Reindexed)$/);  // newest first
  info('row labels', await rows.count());
  await rows.first().click({ timeout: 10000 }).catch(() => info('first row not clickable'));
  await wait(2500);
  await shot('2-detail');
  const t = (await main.innerText()).replace(/\s+/g, ' ');
  info('detail text', t.slice(0, 1200));
  await expect('summary names the skipped file qa5-broken.bin', /qa5-broken\.bin/.test(t), t.slice(0, 400), { defect: 'D5' });
  await expect('skip reason is human-readable (Unsupported format / not indexed)', /unsupported|not indexed|skipped/i.test(t), t.slice(0, 400));
  await expect('indexed count is shown (2 files)', /\b2\b[^.]{0,40}(file|indexed)|indexed[^.]{0,40}\b2\b/i.test(t), t.slice(0, 400));
  await expect('categorised text present (documents indexed / not indexed / Unsupported format)', /2 documents? (indexed|unchanged)/i.test(t) && /not indexed/i.test(t) && /Unsupported format/i.test(t), t.slice(0, 400));
  await expect('no raw JSON and no "undefined" in the run message', !/"reindexed"\s*:|"report"\s*:|"categories"|undefined/.test(t), t.slice(0, 500), { defect: 'D6' });
  await expect('manual run is not described as "by schedule"', !/by schedule/i.test(t), t.slice(0, 500), { defect: 'D6' });
});

await step(3, 'Control: reindex adds a second entry', async () => {
  const before = (await historyRows()).reindexed;
  await openConfig();
  await btn('Reindex').first().click();
  const dlg = page.getByRole('dialog').filter({ hasText: /reindex/i });
  await dlg.waitFor({ timeout: 10000 });
  await dlg.getByRole('button', { name: /Reindex/ }).last().click();
  await waitText(/In Progress/, 30000).catch(() => info('fast run'));
  await waitDone();
  const h = await historyRows();
  await expect('history gained a row', h.reindexed > before, `before ${before}, after ${h.reindexed}`);
  await expect('new row labelled Reindexed', /Reindexed/.test(h.text), h.text.slice(0, 300));
});
