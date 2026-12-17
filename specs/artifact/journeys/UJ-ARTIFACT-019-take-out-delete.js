// UJ-ARTIFACT-019 — Take files out and delete them (every route) · journey doc journeys/artifact/UJ-ARTIFACT-019-take-out-delete.md · run: ./run.sh UJ-ARTIFACT-019
// SPEC j19-take-out-delete — Take files out (one file, all files as a ZIP, editor menu) and delete them (row, selection, folder, editor)
// Journey:  JOURNEYS.md J19 (UJ-ARTIFACT-019) · feature artifacts · written 2026-12-07 by dzianisslava
// Repro:    ./run.sh 19           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 19
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; personal or team project both work
// Fixtures: bucket qa5-out-<run> with qa5-a.txt … qa5-d.txt and docs/qa5-x.txt, docs/qa5-y.txt (created over the API, deleted at the end)
// Known:    D13 (step 3): the editor has no Copy Content action (the old app has it in the editor menu);
//           D14 (step 4): the delete dialog of a table row does not name the file (the editor dialog does) (old: "Are you sure to delete the b.txt? It can't be restored.")
// Evidence: evidence/j19-<VERDICT>.webm · evidence/j19-<step>.png · evidence/j19.json

const BUCKET = fresh('qa5-out');
const FILES = ['qa5-a.txt', 'qa5-b.txt', 'qa5-c.txt', 'qa5-d.txt', 'docs/qa5-x.txt', 'docs/qa5-y.txt'];
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const confirm = () => page.getByRole('dialog').filter({ hasText: /Delete [^?\n]+\?|Delete confirmation/i }); // since #3384 a row's dialog is titled "Delete <file name>?"
const confirmWith = async label => {
  const d = confirm(); await d.waitFor({ timeout: 10000 });
  await d.getByRole('button', { name: label, exact: true }).click(); await wait(1500);
};
const openBucket = () => openApp(`artifacts?bucket=${BUCKET}`, cell('qa5-a.txt'));
// Downloads: save the file as evidence and keep its bytes to check the content (no fs access inside run-code)
async function grab(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  await d.saveAs(`${OUT}/evidence/${J}-${name}`);
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  return { file: d.suggestedFilename(), buf: Buffer.concat(chunks) };
}
function zipNames(buf) {
  let e = buf.length - 22; while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  const n = buf.readUInt16LE(e + 10); let o = buf.readUInt32LE(e + 16); const out = [];
  for (let i = 0; i < n; i++) { const len = buf.readUInt16LE(o + 28); out.push(buf.toString('utf8', o + 46, o + 46 + len)); o += 46 + len + buf.readUInt16LE(o + 30) + buf.readUInt16LE(o + 32); }
  return out;
}

try {
  await step(0, 'Seed the bucket and open it', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const codes = await page.evaluate(async ([pid, b, files, run]) => {
      const out = [];
      out.push((await fetch(`/api/v2/artifacts/buckets/${pid}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: b }) })).status);
      for (const n of files) {
        const f = new FormData(); f.append('file', new Blob([`Ref: ART-${run} file ${n.split('/').pop()}\n`], { type: 'text/plain' }), n);
        out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status);
      }
      return out;
    }, [PID, BUCKET, FILES, RUN]);
    await expect('the bucket and six files are created', codes.every(c => c < 300), codes.join(','));
    await openBucket();
    await shot('0-bucket', page.locator('main'));
    await expect('the bucket lists docs, qa5-a.txt, qa5-b.txt, qa5-c.txt, qa5-d.txt', (await vis(cell('docs'))) && (await vis(cell('qa5-d.txt'))), 'rows');
  });

  await step(1, 'Download one file from its row', async () => {
    const g = await grab(() => page.getByRole('button', { name: 'Download qa5-a.txt' }).click(), 'single-qa5-a.txt');
    await shot('1-single', page.locator('body'));
    await expect('the file is saved under its own name, not as a ZIP', g.file === 'qa5-a.txt', g.file);
    await expect('the saved file has the original text', g.buf.toString().includes(`Ref: ART-${RUN} file qa5-a.txt`), g.buf.toString());
    await expect('no packaging dialog is shown for one file', (await page.getByRole('dialog').count()) === 0, String(await page.getByRole('dialog').count()));
  });

  await step(2, 'Download all files as a ZIP with the header checkbox', async () => {
    await page.getByRole('checkbox', { name: /^select all/i }).first().check().catch(async () => { await page.getByRole('checkbox').first().check(); });
    await wait(500);
    const g = await grab(() => page.getByRole('button', { name: /^Download (selected|files)/i }).click(), 'all.zip');
    await shot('2-zip', page.locator('body'));
    await expect('a .zip is saved', /\.zip$/i.test(g.file), g.file);
    const names = zipNames(g.buf);
    await info('zip content', names.join(' | '));
    for (const n of FILES) await expect(`the ZIP contains ${n}`, names.some(x => x.endsWith(n)), names.join(','));
    await page.getByRole('checkbox', { name: /^select all/i }).first().uncheck().catch(async () => { await page.getByRole('checkbox').first().uncheck().catch(() => {}); });
  });

  await step(3, 'Editor header: Copy Content and Download', async () => {
    await page.getByRole('button', { name: 'Preview qa5-a.txt' }).click().catch(async () => { await page.getByRole('row').filter({ hasText: 'qa5-a.txt' }).first().getByRole('button').first().click(); });
    await page.getByRole('button', { name: 'Download file' }).waitFor({ timeout: 20000 });
    await wait(1500);
    await shot('3-editor', page.locator('body'));
    const labels = await page.getByRole('button').evaluateAll(b => b.map(x => (x.getAttribute('aria-label') || x.innerText || '').trim()).filter(Boolean));
    await info('editor buttons', labels.join(' | '));
    const copy = page.getByRole('button', { name: /copy (content|file)/i });
    const hasCopy = await vis(copy);
    await expect('the editor offers Copy Content', hasCopy, hasCopy ? 'Copy Content' : 'no Copy Content in the editor header', { defect: 'D13' });
    if (hasCopy) {
      await copy.click(); await wait(800);
      const clip = await page.evaluate(() => navigator.clipboard.readText().catch(e => 'ERR ' + e.message));
      await expect('the copied text is the file content', clip.includes(`Ref: ART-${RUN} file qa5-a.txt`), clip);
    }
    const g = await grab(() => page.getByRole('button', { name: 'Download file' }).click(), 'editor-qa5-a.txt');
    await expect('the editor download keeps the file name', g.file === 'qa5-a.txt', g.file);
    await expect('and the text', g.buf.toString().includes('file qa5-a.txt'), g.buf.toString());
    await page.getByRole('button', { name: 'Close preview' }).click(); await wait(1000);
  });

  await step(4, 'Delete one file from its row: Cancel and close keep it, Delete removes it', async () => {
    await openBucket();
    await page.getByRole('button', { name: 'Delete qa5-b.txt' }).click();
    const d = confirm(); await d.waitFor({ timeout: 10000 });
    await shot('4-confirm', page.locator('body'));
    const text = await d.innerText();
    await expect('the dialog names qa5-b.txt', /qa5-b\.txt/.test(text), text.replace(/\s+/g, ' '), { defect: 'D14' });
    await confirmWith('Cancel');
    await expect('Cancel keeps qa5-b.txt', await vis(cell('qa5-b.txt')), 'qa5-b.txt');
    await page.getByRole('button', { name: 'Delete qa5-b.txt' }).click();
    const x = confirm().getByRole('button', { name: /^close$/i }).first();
    if (await vis(x)) { await x.click(); await wait(1200); } else { await page.keyboard.press('Escape'); await wait(1200); info('no X in the delete dialog', 'closed with Escape'); }
    await expect('closing the dialog keeps qa5-b.txt', await vis(cell('qa5-b.txt')), 'qa5-b.txt');
    await page.getByRole('button', { name: 'Delete qa5-b.txt' }).click();
    await confirmWith('Delete');
    await shot('4-after', page.locator('main'));
    await expect('qa5-b.txt is removed from the table', !(await vis(cell('qa5-b.txt'))), 'qa5-b.txt');
    await expect('qa5-a.txt is still there', await vis(cell('qa5-a.txt')), 'qa5-a.txt');
  });

  await step(5, 'Delete two selected files', async () => {
    await page.getByRole('checkbox', { name: 'Select qa5-c.txt' }).check();
    await page.getByRole('checkbox', { name: 'Select qa5-d.txt' }).check();
    await shot('5-selected', page.locator('main'));
    await page.getByRole('button', { name: /^Delete (selected|files)/i }).click();
    const d = confirm(); await d.waitFor({ timeout: 10000 });
    const text = await d.innerText();
    await expect('the dialog speaks about the selected files (by count or by name)', /selected|\b2 items\b|qa5-d\.txt.*qa5-c\.txt|qa5-c\.txt.*qa5-d\.txt/i.test(text), text.replace(/\s+/g, ' '));
    await confirmWith('Delete');
    await shot('5-after', page.locator('main'));
    await expect('qa5-c.txt and qa5-d.txt are gone', !(await vis(cell('qa5-c.txt'))) && !(await vis(cell('qa5-d.txt'))), 'c, d');
    await expect('docs and qa5-a.txt remain', (await vis(cell('docs'))) && (await vis(cell('qa5-a.txt'))), 'docs, a');
  });

  await step(6, 'Delete a folder with its checkbox', async () => {
    await page.getByRole('checkbox', { name: 'Select docs' }).check();
    await page.getByRole('button', { name: /^Delete (selected|files)/i }).click();
    await confirmWith('Delete');
    await shot('6-after', page.locator('main'));
    await expect('the docs folder is gone from the table', !(await vis(cell('docs'))), 'docs');
    const left = await page.evaluate(async ([pid, b]) => (await (await fetch(`/api/v2/artifacts/objects/${pid}/${b}`)).text()).slice(0, 400), [PID, BUCKET]);
    await expect('its files are gone as well (only qa5-a.txt is left in the bucket)', !/qa5-x\.txt|qa5-y\.txt/.test(left) && /qa5-a\.txt/.test(left), left);
  });

  await step(7, 'Delete the last file from the editor', async () => {
    await page.getByRole('button', { name: 'Preview qa5-a.txt' }).click().catch(async () => { await page.getByRole('row').filter({ hasText: 'qa5-a.txt' }).first().getByRole('button').first().click(); });
    await wait(2500);
    await page.getByRole('button', { name: 'Delete file' }).click();
    const d = confirm(); await d.waitFor({ timeout: 10000 });
    await expect('the dialog names qa5-a.txt', /qa5-a\.txt/.test(await d.innerText()), (await d.innerText()).replace(/\s+/g, ' '));
    await confirmWith('Delete');
    await shot('7-empty', page.locator('body'));
    await expect('the bucket shows its empty state', await waitText(/No files in this bucket/i, 15000), 'No files in this bucket');
    await expect('the bucket itself is still listed', await vis(page.getByText(BUCKET).first()), BUCKET);
  });

} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
