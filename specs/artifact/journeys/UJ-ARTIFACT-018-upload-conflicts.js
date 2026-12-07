// UJ-ARTIFACT-018 — Resolve upload conflicts (cancel, close, Skip, Keep both) · journey doc journeys/artifact/UJ-ARTIFACT-018-upload-conflicts.md · run: ./run.sh UJ-ARTIFACT-018
// SPEC j18-upload-conflicts — Resolve upload conflicts (cancel the upload modal, close / Cancel / Skip / Keep both in the duplicate dialog)
// Journey:  JOURNEYS.md J18 (UJ-ARTIFACT-018) · feature artifacts · written 2026-12-07 by dzianisslava
// Repro:    ./run.sh 18           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 18
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; personal or team project both work
// Fixtures: bucket qa5-dup-<run> with qa5-a.txt (created over the API, deleted at the end)
// Known:    D12 (the duplicate dialog has no close X; the old app and TMS 1825 have one)
// Evidence: evidence/j18-<VERDICT>.webm · evidence/j18-<step>.png · evidence/j18.json

const BUCKET = fresh('qa5-dup');
const ORIG = `Ref: ART-${RUN} original\n`;
const DUP2 = `Ref: ART-${RUN} dup-v2\n`;
const DUP3 = `Ref: ART-${RUN} dup-v3\n`;
const NEW = `Ref: ART-${RUN} new\n`;
const file = (name, text) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(text) });
const row = name => page.getByText(name, { exact: true }).first();
const dupDialog = () => page.getByRole('dialog').filter({ hasText: 'Files already exist' });
const names = async () => (await page.getByRole('row').allInnerTexts()).filter(t => /qa5-/.test(t));

async function openBucket() {
  await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
  await row('qa5-a.txt').waitFor({ timeout: 20000 });
}
async function pickFiles(files) {
  await page.locator('input[type="file"]').first().setInputFiles(files);
  const dlg = page.getByRole('dialog', { name: 'Choose upload folder' });
  await dlg.waitFor({ timeout: 15000 });
  return dlg;
}
async function startDuplicateUpload(files) {
  const dlg = await pickFiles(files);
  await dlg.getByRole('button', { name: 'Continue', exact: true }).click();
  await dupDialog().waitFor({ timeout: 15000 });
}
const fileCount = async () => await page.getByRole('row').filter({ hasText: /qa5-.*\.txt/ }).count();
const modifiedOf = async name => (await page.getByRole('row').filter({ hasText: name }).first().innerText());

try {
  await step(0, 'Seed the bucket and open it', async () => {
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const u = await page.evaluate(async ({ pid, b, text }) => {
      const f = new FormData(); f.append('file', new Blob([text], { type: 'text/plain' }), 'qa5-a.txt');
      const r = await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f });
      return r.status;
    }, { pid: PID, b: BUCKET, text: ORIG });
    await expect('bucket and qa5-a.txt are created', c.status < 300 && u < 300, `${c.status}/${u}`);
    await openBucket();
    await shot('0-bucket', page.locator('main'));
    await expect('the bucket shows only qa5-a.txt', (await fileCount()) === 1, String(await fileCount()));
  });

  await step(1, 'Cancel in the upload dialog uploads nothing', async () => {
    const dlg = await pickFiles([file('qa5-new.txt', NEW)]);
    await shot('1-upload-dialog', page.locator('body'));
    await dlg.getByRole('button', { name: 'Cancel', exact: true }).click(); await wait(1500);
    await expect('the dialog is closed', (await page.getByRole('dialog').count()) === 0, String(await page.getByRole('dialog').count()));
    await expect('qa5-new.txt is not in the table', !(await row('qa5-new.txt').isVisible().catch(() => false)), 'qa5-new.txt');
    await expect('no success message', (await page.getByText(/success/i).count()) === 0, String(await page.getByText(/success/i).count()));
  });

  await step(2, 'Closing the duplicate dialog with X uploads nothing', async () => {
    await startDuplicateUpload([file('qa5-a.txt', DUP2), file('qa5-new.txt', NEW)]);
    const dup = dupDialog();
    await expect('only the colliding file is listed', await dup.getByText('qa5-a.txt').first().isVisible().catch(() => false) && !(await dup.getByText('qa5-new.txt').isVisible().catch(() => false)), 'qa5-a.txt');
    await shot('2-duplicate-dialog', page.locator('body'));
    const x = dup.getByRole('button', { name: /^close$/i }).first();
    const hasX = await x.isVisible().catch(() => false);
    await expect('the dialog has a close (X) control', hasX, hasX ? 'Close' : 'no X in the dialog', { defect: 'D12' });
    if (hasX) await x.click(); else await page.keyboard.press('Escape');
    await wait(1500);
    await expect('the dialog is closed', (await page.getByRole('dialog').count()) === 0, String(await page.getByRole('dialog').count()));
    await expect('qa5-new.txt was not uploaded', !(await row('qa5-new.txt').isVisible().catch(() => false)), 'qa5-new.txt');
    await expect('still one qa5-a.txt row', (await fileCount()) === 1, String(await fileCount()));
  });

  await step(3, 'Cancel in the duplicate dialog stops the whole upload', async () => {
    await startDuplicateUpload([file('qa5-a.txt', DUP2), file('qa5-new.txt', NEW)]);
    await dupDialog().getByRole('button', { name: 'Cancel', exact: true }).click(); await wait(1500);
    await shot('3-after-cancel', page.locator('main'));
    await expect('the dialog is closed', (await page.getByRole('dialog').count()) === 0, String(await page.getByRole('dialog').count()));
    await expect('qa5-new.txt was not uploaded', !(await row('qa5-new.txt').isVisible().catch(() => false)), 'qa5-new.txt');
    await expect('the bucket still has one file', (await fileCount()) === 1, String(await fileCount()));
  });

  await step(4, 'Skip uploads only the new file and leaves the original', async () => {
    await startDuplicateUpload([file('qa5-a.txt', DUP2), file('qa5-new.txt', NEW)]);
    await dupDialog().getByRole('button', { name: /^Skip/ }).click();
    await expect('qa5-new.txt appears', await row('qa5-new.txt').waitFor({ timeout: 20000 }).then(() => true, () => false), 'qa5-new.txt');
    await shot('4-after-skip', page.locator('main'));
    await expect('exactly two files', (await fileCount()) === 2, String(await fileCount()));
    await page.getByRole('row').filter({ hasText: 'qa5-a.txt' }).first().getByRole('button').first().click();
    const orig = await waitText(/original/, 20000);
    await shot('4-original-kept', page.locator('body'));
    await expect('qa5-a.txt still holds the original content', orig && !(await page.getByText(/dup-v2/).count()), 'original');
  });

  await step(5, 'Keep both stores a copy next to the original', async () => {
    await openBucket();
    await startDuplicateUpload([file('qa5-a.txt', DUP3)]);
    await dupDialog().getByRole('button', { name: 'Keep both', exact: true }).click(); await wait(3000);
    await shot('5-keep-both', page.locator('main'));
    const list = await names();
    const copy = list.find(t => /qa5-a.*copy/i.test(t));
    info('files after Keep both', list.map(t => t.split('\n')[0]).join(' | '));
    await expect('a copy of qa5-a.txt exists next to the original (name contains "copy")', !!copy, String(list.length));
    await expect('three files in the bucket', (await fileCount()) === 3, String(await fileCount()));
    await expect('the original qa5-a.txt is still there', await row('qa5-a.txt').isVisible().catch(() => false), 'qa5-a.txt');
  });

} finally {
  // cleanup (not a journey step): remove the bucket so the project stays clean
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
