// SPEC ctrl-j6-renamed — renamed files in History
// Journey:  JOURNEYS.md J6 (UJ-INDEX-006) · feature indexes · written 2026-12-14 by Sshchornyi
// Repro:    ./run.sh ctrl-j6-renamed            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-rn-<stamp> with alpha/beta/broken, artifact toolkit with index tools, index built via the form
// Known:    D5 (summary omits the skipped file name), D6 (raw JSON + 'by schedule' wording in the run message; first run labelled Reindexed)
// Evidence: evidence/ctrl-j6-renamed-<VERDICT>.webm · evidence/ctrl-j6-renamed-<step>.png · evidence/j6.json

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


const PNG = [137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,13,73,68,65,84,120,156,99,248,15,4,0,9,251,3,253,227,85,242,156,0,0,0,0,73,69,78,68,174,66,96,130];
const enc = (t) => Array.from(new TextEncoder().encode(t));
const CASES = [
  { key: 'a', file: 'qa5-text-as-png.png', body: enc('Ref: IDX-7002 this is plain text renamed to png'), type: 'image/png' },
  { key: 'b', file: 'qa5-png-as-text.txt', body: PNG, type: 'text/plain' },
  { key: 'c', file: 'qa5-real.png', body: PNG, type: 'image/png' },
];
const states = {};
for (const [i, c] of CASES.entries()) {
  await step(i, `Index only ${c.file} (+ one good txt)`, async () => {
    const bucket = fresh('qa5-rn' + c.key), idx = fresh('qa5-rn' + c.key).slice(0, 32);
    await api('POST', `/artifacts/buckets/${PID}`, { name: bucket });
    const up = (n, b, t) => page.evaluate(async ([p, bk, n, b, t]) => { const fd = new FormData(); fd.append('file', new Blob([new Uint8Array(b)], { type: t }), n); return (await fetch(`/api/v2/artifacts/objects/${p}/${bk}?overwrite=true`, { method: 'POST', body: fd })).status; }, [PID, bucket, n, b, t]);
    info('uploads', [await up('qa5-good.txt', enc('# QA5 good\nRef: IDX-7001\nGood text.'), 'text/plain'), await up(c.file, c.body, c.type)]);
    const tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`, body: { name: fresh('QA5-idx-tk' + c.key), type: 'artifact', description: '', settings: { bucket, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index'] } } });
    await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
    await page.getByRole('tab', { name: 'Indexes' }).click();
    await page.getByRole('button', { name: 'Add index' }).click();
    await page.getByRole('textbox', { name: 'Index Name' }).fill(idx);
    await page.getByRole('button', { name: 'Index', exact: true }).click({ timeout: 15000 });
    await waitText(/In Progress/, 30000);
    const done = await poll(() => pageText(/In Progress/), n => n === 0, 120000, 2000).then(() => true).catch(() => false);
    await wait(1500);
    const total = await counter();
    states[c.key] = { done, total };
    await expect(`${c.file}: run ends within 2 min`, done, `counter="${total}"`);
    if (done) {
      const h = await historyRows();
      await page.locator('main').getByText(/^(Indexed|Reindexed)$/).first().click().catch(() => {});
      await wait(2000); await shot(`${c.key}-detail`);
      const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
      info('history', t.slice(t.indexOf('Event'), t.indexOf('Event') + 700));
      await expect(`${c.file}: reported as failed / not indexed`, /failed|not indexed/i.test(t.slice(t.indexOf('Event'))), t.slice(t.indexOf('Event'), t.indexOf('Event') + 400));
    }
  });
}
info('states', states);
