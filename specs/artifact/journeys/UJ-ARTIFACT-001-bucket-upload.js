// UJ-ARTIFACT-001 — Create a bucket and get files into it · journey doc journeys/artifact/UJ-ARTIFACT-001-bucket-upload.md · run: ./run.sh UJ-ARTIFACT-001
// SPEC j1-bucket-upload — Create a bucket and get files into it (valid name, upload one/many, nested folder, duplicates)
// Journey:  JOURNEYS.md J1 (UJ-ARTIFACT-001) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets (artifacts create/delete permissions); English UI; personal or team project both work
// Fixtures: none seeded; the bucket is named with fresh() and deleted over the API at the end
// Known:    none
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const BUCKET = fresh('qa5-art');
const MARK = `Ref: ART-${RUN}`;
const buf = s => Buffer.from(s);
const file = (name, text) => ({ name, mimeType: 'text/plain', buffer: buf(text) });
const V1 = `${MARK}\n`;
const V2 = `${MARK} v2 replaced\n`;
const row = name => page.getByText(name, { exact: true }).first();

async function createBucket(name) {
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
  const form = page.getByRole('textbox', { name: 'Retention', exact: true });
  for (let i = 0; i < 3 && await form.isVisible().catch(() => false); i++) {
    await btn('Create bucket').click(); await wait(1500);
  }
}
async function pickFiles(files, folder) {
  await page.locator('input[type="file"]').first().setInputFiles(files);
  const dlg = page.getByRole('dialog', { name: 'Choose upload folder' });
  await dlg.waitFor({ timeout: 15000 });
  if (folder) await dlg.getByLabel('Additional folder path').fill(folder);
  await dlg.getByRole('button', { name: 'Continue', exact: true }).click();
}

try {
  await step(0, 'Open the Artifacts page', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    await expect('the Artifacts page shows the bucket sidebar', await page.getByText('Buckets', { exact: true }).first().isVisible(), 'Buckets');
  });

  await step(1, 'Invalid bucket names are refused', async () => {
    await btn('Create bucket').click();
    const name = page.getByRole('textbox', { name: 'Name', exact: true });
    await name.waitFor({ timeout: 15000 });
    await expect('the form is prefilled with new-bucket', (await name.inputValue()) === 'new-bucket', await name.inputValue());
    for (const bad of ['1bad', 'qa5_bad']) {
      await name.fill(bad); await wait(500);
      await expect(`the submit button is disabled for "${bad}"`, await btn('Create bucket').isDisabled(), bad);
    }
    await shot('1-invalid', page.locator('main'));
  });

  await step(2, 'Create the bucket', async () => {
    await createBucket(BUCKET);
    await expect('the new bucket is listed and selected', await waitText(new RegExp(BUCKET)), BUCKET);
    await expect('its heading shows the name', await page.getByRole('heading', { name: BUCKET }).first().isVisible().catch(() => false), BUCKET);
  });

  await step(3, 'The same name is refused', async () => {
    await page.getByRole('button', { name: 'Create bucket', exact: true }).first().click();
    await page.getByRole('textbox', { name: 'Name', exact: true }).waitFor({ timeout: 15000 });
    await createBucket(BUCKET);
    const seen = await waitText(/already exists/i, 15000);
    await shot('3-duplicate', page.locator('body'));
    await expect('an "already exists" message is shown', seen, 'already exists');
    const cancel = page.getByRole('button', { name: 'Cancel', exact: true }).first();
    if (await cancel.isVisible().catch(() => false)) await cancel.click();
  });

  await step(4, 'Upload one file to the bucket root', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await pickFiles([file('qa5-a.txt', V1)], '');
    await expect('qa5-a.txt is a row of the file table', await row('qa5-a.txt').waitFor({ timeout: 20000 }).then(() => true, () => false), 'qa5-a.txt');
  });

  await step(5, 'Upload two files into docs/sub', async () => {
    await pickFiles([file('qa5-b.txt', V1 + 'b\n'), file('qa5-d.txt', V1 + 'd\n')], 'docs/sub');
    await expect('a docs folder row appears', await row('docs').waitFor({ timeout: 20000 }).then(() => true, () => false), 'docs');
    await row('docs').click(); await wait(800);
    await row('sub').click(); await wait(800);
    await shot('5-sub', page.locator('main'));
    await expect('docs/sub lists both files', (await row('qa5-b.txt').isVisible().catch(() => false)) && (await row('qa5-d.txt').isVisible().catch(() => false)), 'qa5-b.txt qa5-d.txt');
  });

  await step(6, 'Uploading a colliding file shows the duplicate dialog', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await pickFiles([file('qa5-a.txt', V2)], '');
    const dup = page.getByRole('dialog').filter({ hasText: 'Files already exist' });
    await dup.waitFor({ timeout: 15000 }).catch(() => {});
    await shot('6-duplicate-dialog', page.locator('body'));
    await expect('the "Files already exist" dialog lists qa5-a.txt', await dup.getByText('qa5-a.txt').first().isVisible().catch(() => false), 'qa5-a.txt');
    for (const b of ['Cancel', 'Skip duplicates', 'Keep both', 'Replace'])
      await expect(`the dialog offers ${b}`, await dup.getByRole('button', { name: b, exact: true }).isVisible().catch(() => false), b);
  });

  await step(7, 'Replace overwrites the file', async () => {
    await page.getByRole('dialog').filter({ hasText: 'Files already exist' }).getByRole('button', { name: 'Replace', exact: true }).click();
    await wait(2500);
    await expect('both dialogs are gone', (await page.getByRole('dialog').count()) === 0, String(await page.getByRole('dialog').count()));
    const rows = page.getByRole('row').filter({ hasText: 'qa5-a.txt' });
    await expect('exactly one qa5-a.txt row in the file table', (await rows.count()) === 1, String(await rows.count()));
    await rows.first().getByRole('button').first().click();
    const seen = await waitText(/v2 replaced/, 20000);
    await shot('7-preview', page.locator('body'));
    await expect('the preview shows the replaced content (v2 marker)', seen, 'v2 replaced');
  });

} finally {
  // cleanup (not a journey step): remove the bucket so the project stays clean
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
