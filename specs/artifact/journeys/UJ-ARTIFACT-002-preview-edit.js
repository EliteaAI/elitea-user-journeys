// UJ-ARTIFACT-002 — Preview and edit a file in place · journey doc journeys/artifact/UJ-ARTIFACT-002-preview-edit.md · run: ./run.sh UJ-ARTIFACT-002
// SPEC j2-preview-edit — Preview and edit a file in place (open, Rendered/Code, edit, save, discard, canvas)
// Journey:  JOURNEYS.md J2 (UJ-ARTIFACT-002) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 2
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J1, plus files up to 2 MB can be previewed and the "Open in canvas" feature is enabled in the build
// Fixtures: step 0 seeds bucket qa5-prev-<run> + qa5-note.md over the API; the bucket is deleted at the end
// Known:    none
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const BUCKET = fresh('qa5-prev');
const MARK = `Ref: ART-${RUN}`;
const EDIT = `Edited: ART-${RUN}`;
const CANVAS = `Canvas: ART-${RUN}`;
const FILE = 'qa5-note.md';
const editor = () => page.getByRole('textbox', { name: `Edit ${FILE}` });
const vis = async l => l.isVisible().catch(() => false);
const mode = name => page.getByRole('button', { name, exact: true });

async function upload(name, text) {
  return page.evaluate(async ([pid, b, name, text]) => {
    const f = new FormData(); f.append('file', new Blob([text], { type: 'text/markdown' }), name);
    const r = await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f });
    return r.status;
  }, [PID, BUCKET, name, text]);
}
const stored = () => page.evaluate(async ([pid, b, name]) => (await fetch(`/api/v2/artifacts/objects/${pid}/${b}/${name}`)).text(), [PID, BUCKET, FILE]);

try {
  await step(0, 'Seed a bucket with a Markdown file (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const u = await upload(FILE, `# QA5 note\n${MARK}\n`);
    await note('fixtures', { bucket: BUCKET, file: FILE, bucketStatus: c.status, uploadStatus: u });
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByText(FILE, { exact: true }).first());
    await expect('the file is listed in the bucket', await vis(page.getByRole('cell', { name: FILE, exact: true })), FILE);
  });

  await step(1, 'Open the file: Rendered by default, Save/Discard inactive', async () => {
    await page.getByRole('button', { name: `Preview ${FILE}` }).click();
    await page.getByRole('heading', { name: 'QA5 note', level: 1 }).waitFor({ timeout: 20000 }).catch(() => {});
    await expect('Markdown is rendered as a heading', await vis(page.getByRole('heading', { name: 'QA5 note', level: 1 })), 'QA5 note');
    await expect('the marker is visible', await waitText(new RegExp(MARK), 10000), MARK);
    await expect('Rendered is the pressed mode', (await mode('Rendered').getAttribute('aria-pressed')) === 'true', 'Rendered');
    await expect('Save is disabled', await page.getByRole('button', { name: 'Save', exact: true }).isDisabled(), 'Save');
    await expect('Discard is disabled', await page.getByRole('button', { name: 'Discard', exact: true }).isDisabled(), 'Discard');
  });

  await step(2, 'Switch to Code', async () => {
    await mode('Code').click();
    await editor().waitFor({ timeout: 15000 }).catch(() => {});
    const t = await editor().innerText().catch(() => '');
    await expect('the Markdown source shows the marker', t.includes(MARK), t.slice(0, 120));
  });

  await step(3, 'Edit and Save: the Rendered view shows the new line', async () => {
    const cur = await editor().innerText();
    await editor().click();
    await page.keyboard.press('Control+End'); await page.keyboard.press('Meta+ArrowDown');
    await page.keyboard.press('Enter'); await page.keyboard.type(EDIT);
    await expect('Save becomes enabled', await poll(() => page.getByRole('button', { name: 'Save', exact: true }).isEnabled(), Boolean, 8000).catch(() => false), 'Save');
    await shot('3-edited', page.locator('body'));
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect('Save is disabled again after saving', await poll(() => page.getByRole('button', { name: 'Save', exact: true }).isDisabled(), Boolean, 15000).catch(() => false), 'Save');
    await mode('Rendered').click();
    await expect('the Rendered view shows the edit', await waitText(new RegExp(EDIT), 10000), EDIT);
    const body = await stored();
    await expect('the stored file contains the edit (read back)', body.includes(EDIT) && body.includes(MARK), body.slice(-80));
  });

  await step(4, 'Discard reverts; closing with unsaved changes warns', async () => {
    await mode('Code').click();
    await editor().click();
    await page.keyboard.press('Control+End'); await page.keyboard.press('Meta+ArrowDown');
    await page.keyboard.type(' DISCARDME');
    await expect('Discard is enabled after an edit', await poll(() => page.getByRole('button', { name: 'Discard', exact: true }).isEnabled(), Boolean, 8000).catch(() => false), 'Discard');
    await page.getByRole('button', { name: 'Discard', exact: true }).click();
    await wait(800);
    const dlg = page.getByRole('dialog');
    if (await vis(dlg.first())) { await shot('4-discard-confirm', page.locator('body')); await dlg.getByRole('button', { name: /^(Discard|Confirm|Yes|OK)$/ }).first().click().catch(() => {}); await wait(800); }
    const t = await editor().innerText().catch(() => '');
    await expect('the edit is gone after Discard', !t.includes('DISCARDME') && t.includes(EDIT), t.slice(-80));
    await wait(500);
    await editor().click();
    await page.keyboard.press('Control+End'); await page.keyboard.press('Meta+ArrowDown');
    await page.keyboard.press('Enter'); await page.keyboard.type('DISCARDME');
    await expect('a second unsaved edit is pending (Save enabled)', await poll(() => page.getByRole('button', { name: 'Save', exact: true }).isEnabled(), Boolean, 8000).catch(() => false), 'Save');
    await page.getByRole('button', { name: 'Close preview' }).click();
    const d2 = page.getByRole('dialog').first();
    await d2.waitFor({ timeout: 8000 }).catch(() => {});
    await shot('4-close-warning', page.locator('body'));
    await expect('closing shows "Discard unsaved changes?"', await vis(d2.getByText('Discard unsaved changes?')), 'Discard unsaved changes?');
    await expect('the dialog offers Keep editing and Discard', (await vis(d2.getByRole('button', { name: 'Keep editing', exact: true }))) && (await vis(d2.getByRole('button', { name: 'Discard', exact: true }))), 'Keep editing / Discard');
    await d2.getByRole('button', { name: 'Keep editing', exact: true }).click().catch(() => {});
    await wait(500);
    await expect('Keep editing leaves the editor open with the edit', await vis(editor()), 'editor');
    await page.getByRole('button', { name: 'Close preview' }).click();
    await d2.waitFor({ timeout: 8000 }).catch(() => {});
    await d2.getByRole('button', { name: 'Discard', exact: true }).click().catch(() => {});
    await wait(800);
    const body = await stored();
    await expect('the stored file never received the discarded text', !body.includes('DISCARDME'), body.slice(-60));
  });

  await step(5, 'Open in canvas and save the edit back to the same file', async () => {
    if (!(await vis(page.getByRole('button', { name: 'Open in canvas' })))) await page.getByRole('button', { name: `Preview ${FILE}` }).click();
    await page.getByRole('button', { name: 'Open in canvas' }).click();
    const root = page.getByTestId('canvas-editor-root');
    await root.waitFor({ timeout: 20000 });
    const content = root.getByTestId('canvas-document-editor');
    await expect('the canvas shows the stored text', await poll(async () => (await content.innerText()).includes(EDIT), Boolean, 15000).catch(() => false), EDIT);
    await content.getByText(EDIT).click();
    await page.keyboard.press('End'); await page.keyboard.type(` ${CANVAS}`);
    await page.getByTestId('canvas-edit-save-to-artifacts').click();
    const dialog = page.getByTestId('canvas-save-to-artifacts-dialog');
    await dialog.waitFor({ timeout: 10000 });
    const fn = await page.getByTestId('canvas-save-filename-input').inputValue();
    await expect('the save dialog is prefilled with the same file name', fn === FILE, fn);
    await page.getByTestId('canvas-save-submit').click();
    await dialog.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await page.getByTestId('canvas-edit-close').click();
    await wait(1500);
    await expect('the preview shows the canvas edit', await waitText(new RegExp(CANVAS), 15000), CANVAS);
    const body = await stored();
    await expect('the same object holds the canvas edit (no second file)', body.includes(CANVAS), body.slice(-80));
    await page.getByRole('button', { name: 'Close preview' }).click().catch(() => {});
    await wait(800);
    const rows = page.getByRole('row').filter({ hasText: 'qa5-note' });
    await expect('the bucket still has exactly one qa5-note row', (await rows.count()) === 1, String(await rows.count()));
    await shot('5-final', page.locator('body'));
  });

} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
