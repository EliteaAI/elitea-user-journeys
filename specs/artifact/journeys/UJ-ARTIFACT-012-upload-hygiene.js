// UJ-ARTIFACT-012 — Upload hygiene · journey doc journeys/artifact/UJ-ARTIFACT-012-upload-hygiene.md · run: ./run.sh UJ-ARTIFACT-012
// SPEC j12-upload-hygiene — Upload hygiene: forbidden names are refused, valid special names work, folder paths are validated
// Journey:  JOURNEYS.md J12 (UJ-ARTIFACT-012) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 12           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 12
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; no model, no second user. All files are
//           plain text without HTML tags (some deployments, e.g. demo.elitea.ai behind a WAF, refuse bodies with tags)
// Fixtures: step 0 seeds an empty bucket qa5-hyg-<run> over the API; every upload after that goes through the UI; deleted at the end
// Known:    D6 (step 4): a file whose name has "@" or a space together with parentheses uploads fine but its preview says
//           "Failed to load file content" (the objects URL is encoded in a way the server answers 404 to); the old app opens them.
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json

const BUCKET = fresh('qa5-hyg');
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const file = (name, text) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(text ?? `body of ${name}`) });
const dialog = () => page.getByRole('dialog', { name: 'Choose upload folder' });
const folderField = () => dialog().getByLabel('Additional folder path');
const cont = () => dialog().getByRole('button', { name: 'Continue', exact: true });
const rows = async () => Math.max(0, (await page.getByRole('table').getByRole('row').count()) - 1);
async function pick(f) {
  await page.locator('input[type="file"]').first().setInputFiles(f);
  await dialog().waitFor({ timeout: 15000 });
}
async function uploadValid(f, folder) {
  await pick(f);
  if (folder) await folderField().fill(folder);
  await cont().click();
  await wait(2200);
}
async function closePreview() {
  const c = page.getByRole('button', { name: 'Close preview' });
  if (await vis(c)) { await c.click(); await wait(500); }
}

try {
  await step(0, 'Seed an empty bucket (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await expect('the bucket exists and is empty', c.status < 300 && (await waitText(/No files in this bucket/, 15000)), String(c.status));
  });

  await step(1, 'Files with forbidden characters in the name are refused', async () => {
    const cases = [['test#.txt', /Filenames cannot contain "#"/], ['~test.txt', /Filenames cannot contain "~"/], ['tes..t.txt', /Filenames cannot contain consecutive dots/]];
    for (const [name, rx] of cases) {
      await pick(file(name));
      await cont().click();
      const seen = await poll(async () => (await waitText(rx, 300)), Boolean, 8000).catch(() => false);
      await expect(`${name} is refused with a message that names the problem`, !!seen, String(rx));
      if (name === 'test#.txt') await shot('1-refused', page.locator('body'));
      await wait(1200);
    }
    await expect('none of them was stored', (await rows()) === 0 && (await waitText(/No files in this bucket/, 3000)), `${await rows()} rows`);
    info('message wording', 'the new message stops after the character; the old UI code adds "Please rename your file and try again."');
  });

  await step(2, 'The folder path is validated in the upload dialog', async () => {
    await pick(file('pf.txt'));
    const probe = async (p) => { await folderField().fill(p); await wait(350); return { on: await cont().isEnabled(), text: (await dialog().innerText()).replace(/\s+/g, ' ') }; };
    const refuse = async (p, rx, label) => { const r = await probe(p); await expect(`"${p}" is refused (${label})`, !r.on && rx.test(r.text), r.text.slice(-110)); };
    await refuse('/invalid', /Absolute paths are not allowed/, 'absolute path');
    await refuse('invalid//folder', /consecutive separators/, 'double slash');
    await refuse('a/../b', /Path traversal is not allowed/, 'path traversal');
    await refuse('a#b', /forbidden character "#"/, 'forbidden character');
    await refuse('a b/c', /invalid characters/, 'space in a folder name');
    await refuse(Array.from({ length: 11 }, (_, i) => `l${i}`).join('/'), /Maximum folder depth is 10 levels/, '11 levels');
    const ok1 = await probe('valid/path');
    await expect('"valid/path" is accepted', ok1.on, ok1.text.slice(-80));
    const ok2 = await probe('trail/');
    await expect('"trail/" is accepted (the trailing slash is dropped)', ok2.on, ok2.text.slice(-80));
    const ok3 = await probe(Array.from({ length: 10 }, (_, i) => `l${i}`).join('/'));
    await expect('10 levels are accepted', ok3.on, ok3.text.slice(-80));
    await shot('2-dialog', page.locator('body'));
    await page.keyboard.press('Escape'); await wait(500);
  });

  await step(3, 'Valid names with spaces, @, !, parentheses and non-Latin letters upload', async () => {
    for (const n of ['test-file_v2.txt', 'New Text 子.txt', 'report (final).txt', 'ts uplo@ad @!.txt']) await uploadValid(file(n));
    const have = await Promise.all(['test-file_v2.txt', 'New Text 子.txt', 'report (final).txt', 'ts uplo@ad @!.txt'].map(n => vis(cell(n))));
    await expect('all four files are listed', have.every(Boolean), have.join(','));
    await shot('3-listed', page.locator('main'));
  });

  await step(4, 'Each of them opens in the preview', async () => {
    for (const n of ['test-file_v2.txt', 'New Text 子.txt', 'report (final).txt', 'ts uplo@ad @!.txt']) {
      await page.getByRole('button', { name: `Preview ${n}` }).click();
      const ok = await waitText(new RegExp('body of ' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 8000);
      const defect = /report \(final\)|@/.test(n) ? { defect: 'D6' } : {};
      await expect(`${n} opens and shows its content`, ok, ok ? 'content' : (await waitText(/Failed to load file content/, 500)) ? 'Failed to load file content' : 'no content', defect);
      if (!ok && n.startsWith('report')) await shot('4-failed', page.locator('body'));
      await closePreview();
    }
  });

  await step(5, 'Uploading into an existing folder does not duplicate it', async () => {
    await uploadValid(file('a.txt'), 'docs');
    await uploadValid(file('b.txt'), 'docs');
    const docsRows = await page.getByRole('cell', { name: 'docs', exact: true }).count();
    await expect('there is exactly one "docs" folder', docsRows === 1, String(docsRows));
    await cell('docs').click();
    await expect('the folder holds both files', (await poll(() => vis(cell('b.txt')), Boolean, 15000).catch(() => false)) && (await vis(cell('a.txt'))), 'a.txt, b.txt');
    await shot('5-docs', page.locator('main'));
  });

  await step(6, 'A path of 10 levels uploads', async () => {
    await openApp(`artifacts?bucket=${BUCKET}`, cell('docs'));
    await uploadValid(file('deep.txt'), Array.from({ length: 10 }, (_, i) => `l${i}`).join('/'));
    await expect('the top folder l0 appears', await poll(() => vis(cell('l0')), Boolean, 15000).catch(() => false), 'l0');
    await shot('6-deep', page.locator('main'));
  });
} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 100)); }
}
