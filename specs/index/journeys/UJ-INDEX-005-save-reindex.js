// UJ-INDEX-005 — Save vs Save & Reindex · journey doc journeys/index/UJ-INDEX-005-save-reindex.md · run: ./run.sh UJ-INDEX-005
// SPEC j5-save-reindex — Save vs Save & Reindex
// Journey:  JOURNEYS.md J5 (UJ-INDEX-005) · feature indexes · written 2026-12-11 by Sshchornyi
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-sr-<stamp> with alpha/beta/broken, artifact toolkit with index tools, index built via the form
// Known:    D4 (step 4: Save & Reindex has no confirmation)
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

const BUCKET = fresh('qa5-sr');
const IDX = fresh('qa5-j5').slice(0, 32);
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

await step(1, 'Configuration tab, form clean: only Reindex', async () => {
  await openConfig();
    await expect('Reindex button visible', await btn('Reindex').first().isVisible().catch(() => false), 'Reindex');
  await expect('Save not shown while form is clean', !(await btn('Save').first().isVisible().catch(() => false)), 'Save');
  await expect('Save & Reindex not shown while form is clean', !(await btn('Save & Reindex').first().isVisible().catch(() => false)), 'Save & Reindex');
});

let hist0;
await step(2, 'Change Progress Step 10 → 20: Save and Save & Reindex appear', async () => {
  hist0 = await historyRows();
  info('history before', hist0.text.slice(0, 300));
  await openConfig();
  info('progress step initial', await stepField().inputValue());
  await setStep(20);
  await expect('Save appears', await btn('Save').first().isVisible().catch(() => false), 'Save');
  await expect('Save & Reindex appears', await btn('Save & Reindex').first().isVisible().catch(() => false), 'Save & Reindex');
});

await step(3, 'Click Save: saved, no run started', async () => {
  await btn('Save').first().click();
  await wait(3000);
  await shot('3-after-save');
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('no run started (no In Progress)', !/In Progress/.test(txt), txt.slice(0, 200));
  await expect('Save buttons gone once saved', !(await btn('Save').first().isVisible().catch(() => false)), 'Save');
  const h = await historyRows();
  info('history after save', h.text.slice(0, 300));
  await expect('history unchanged (no new run)', h.reindexed === hist0.reindexed, `before ${hist0.reindexed}, after ${h.reindexed}`);
  await openIndex();
  await openConfig();
  const v = await stepField().inputValue();
  await expect('control: Progress Step is 20 after reload', v === '20', `value=${v}`);
});

await step(4, 'Change to 30, Save & Reindex, confirm', async () => {
  await setStep(30);
  await btn('Save & Reindex').first().click();
  const dlg = page.getByRole('dialog').filter({ hasText: /Reindex confirmation|reindex/i });
  const asked = await dlg.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  if (asked) await shot('4-dialog', dlg);
  await expect('confirmation dialog shown (old app has one)', asked, asked ? (await dlg.innerText()).replace(/\s+/g, ' ').slice(0, 250) : 'no dialog: run started at once', { defect: 'D4' });
  if (asked) await dlg.getByRole('button', { name: /Save & Reindex|Reindex/ }).last().click();
  await waitText(/In Progress/, 30000).catch(() => info('In Progress not caught (fast run)'));
  await waitDone();
  const total = await counter();
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('run finished without Failed', !/Failed/i.test(txt), txt.slice(0, 250));
  await expect('index shows 2 indexed again', /\/\s*2\b/.test(total), `counter="${total}"`);
  const h = await historyRows();
  info('history after save&reindex', h.text.slice(0, 300));
  await expect('history gained a run', h.reindexed > hist0.reindexed, `before ${hist0.reindexed}, after ${h.reindexed}`);
  await openIndex();
  await openConfig();
  const v = await stepField().inputValue();
  await expect('Progress Step 30 persisted', v === '30', `value=${v}`);
});
