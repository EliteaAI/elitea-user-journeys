// UJ-ARTIFACT-007 — Open files of different kinds in a suitable view · journey doc journeys/artifact/UJ-ARTIFACT-007-preview-types.md · run: ./run.sh UJ-ARTIFACT-007
// SPEC j7-preview-types — Open files of different kinds and see each one in a suitable view
// Journey:  JOURNEYS.md J7 (UJ-ARTIFACT-007) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 7            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 7
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI. Files are uploaded over the API: some
//           deployments put a WAF in front (demo.elitea.ai refuses request bodies with HTML tags, so no .html/.svg fixtures here)
// Fixtures: step 0 seeds bucket qa5-types-<run> with a.csv, a.tsv, a.mmd, a.mdx, a.json, a.png, a.pdf and an empty e.md; deleted at the end
// Known:    D15 (step 10): an archive row has a preview icon (the old app and TMS 1863 show only the actions menu); D3 (step 4): a .mdx file shows "Preview unavailable" (the old app rendered MDX with its JSX callouts; the new docs list MDX).
//           D4 (step 3): Rendered mode of a Mermaid file prints "Live Mermaid rendering is not enabled" and only the source (the old app drew the
//           diagram); the diagram is available through Open in canvas, which this step also checks.
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json

const BUCKET = fresh('qa5-types');
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const mode = (...names) => ({ click: async () => { for (const n of names) { const b = page.getByRole('button', { name: n, exact: true }); if (await vis(b)) return b.click(); } throw new Error('no mode button: ' + names.join('/')); }, any: async () => { for (const n of names) if (await vis(page.getByRole('button', { name: n, exact: true }))) return n; return null; } });
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const FILES = [
  ['a.csv', 'text/csv', 'name,qty\napple,3\npear,5\n'],
  ['a.tsv', 'text/tab-separated-values', 'name\tqty\napple\t3\n'],
  ['a.mmd', 'text/plain', 'graph TD\n  A-->B\n'],
  ['a.mdx', 'text/plain', '# Title\n\nplain mdx **bold**\n\nimport Foo from "./x"\n\n<Note>jsx note</Note>\n'],
  ['a.json', 'application/json', '{"a":1}'],
  ['e.md', 'text/markdown', ''],
  ['a.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'PK qa5 not a real workbook'],
  ['a.zip', 'application/zip', 'PK qa5 not a real archive'],
];
async function openFile(name) {
  const close = page.getByRole('button', { name: 'Close preview' });
  if (await vis(close)) { await close.click(); await wait(600); const d = page.getByRole('dialog').first(); if (await vis(d)) await d.getByRole('button', { name: /^(Discard|Confirm)$/ }).first().click().catch(() => {}); }
  await page.getByRole('button', { name: `Preview ${name}` }).click();
  await wait(2500);
}

try {
  await step(0, 'Seed a bucket with one file of each kind (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files, png]) => {
      const out = [];
      for (const [n, t, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: t }), n); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      const bin = Uint8Array.from(atob(png), ch => ch.charCodeAt(0));
      let f = new FormData(); f.append('file', new Blob([bin], { type: 'image/png' }), 'a.png'); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status);
      f = new FormData(); f.append('file', new Blob(['%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj\ntrailer<</Root 1 0 R/Size 4>>\nstartxref\n0\n%%EOF'], { type: 'application/pdf' }), 'a.pdf'); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status);
      return out;
    }, [PID, BUCKET, FILES, PNG]);
    await note('fixtures', { bucket: BUCKET, bucketStatus: c.status, uploads: codes });
    await openApp(`artifacts?bucket=${BUCKET}`, cell('a.csv'));
    await expect('all ten files are listed', (await Promise.all(['a.csv', 'a.tsv', 'a.mmd', 'a.mdx', 'a.json', 'a.png', 'a.pdf', 'e.md', 'a.xlsx', 'a.zip'].map(n => vis(cell(n))))).every(Boolean), codes.join(','));
  });

  await step(1, 'CSV opens as a table, Code shows the source', async () => {
    await openFile('a.csv');
    await expect('a table shows the header and the rows', (await vis(page.getByRole('cell', { name: 'apple', exact: true }).last())) && (await vis(page.getByRole('columnheader', { name: 'qty' }).or(page.getByText('qty', { exact: true })).first())), 'name qty apple pear');
    await shot('1-table', page.locator('body'));
    await mode('Code', 'Raw').click(); await wait(800);
    await expect('Code shows the comma separated source', await waitText(/name,qty/, 8000), 'name,qty');
  });

  await step(2, 'TSV opens as a table too', async () => {
    await openFile('a.tsv');
    await expect('the table shows apple and 3', (await vis(page.getByRole('cell', { name: 'apple', exact: true }).last())) && (await vis(page.getByRole('cell', { name: '3', exact: true }).last())), 'apple 3');
  });

  await step(3, 'Mermaid opens as a diagram, Code shows the source', async () => {
    await openFile('a.mmd');
    const drawn = () => vis(page.locator('svg:has(text), svg:has(foreignObject)').first());
    const inPreview = await poll(drawn, Boolean, 8000).catch(() => false);
    await shot('3-rendered', page.locator('body'));
    await expect('the Rendered mode draws the diagram (an SVG with the nodes), not only the source', inPreview, inPreview ? 'svg' : 'source only: ' + ((await page.getByText(/Live Mermaid rendering/).first().innerText().catch(() => '')) || 'no svg'), { defect: 'D4' });
    await mode('Code', 'Raw').click(); await wait(800);
    await expect('Code shows graph TD', await waitText(/graph TD/, 8000), 'graph TD');
    await page.getByRole('button', { name: 'Open in canvas' }).click();
    const root = page.getByTestId('canvas-editor-root');
    await root.waitFor({ timeout: 20000 });
    const inCanvas = await poll(() => vis(root.locator('svg:has(text), svg:has(foreignObject)').first()), Boolean, 15000).catch(() => false);
    await shot('3-canvas', page.locator('body'));
    await expect('Open in canvas draws the diagram', inCanvas, inCanvas ? 'svg in canvas' : 'no svg in canvas');
    await page.getByTestId('canvas-edit-close').click().catch(() => {});
    await wait(800);
  });

  await step(4, 'MDX renders; its import line does not run', async () => {
    await openFile('a.mdx');
    const unavailable = await vis(page.getByText('Preview unavailable'));
    await shot('4-mdx', page.locator('body'));
    await expect('the MDX file can be previewed (no "Preview unavailable")', !unavailable, unavailable ? 'Preview unavailable: This file type cannot be previewed' : 'preview', { defect: 'D3' });
    if (unavailable) { info('rest of step 4 skipped', 'no MDX preview (D3)'); return; }
    await expect('the heading Title and the text are rendered', (await vis(page.getByRole('heading', { name: 'Title' }))) && (await waitText(/plain mdx/, 8000)), 'Title / plain mdx');
    await expect('the Note component content is shown', await waitText(/jsx note/, 8000), 'jsx note');
    await expect('the import statement is not shown as content or executed', !(await waitText(/import Foo from/, 1500)), 'import Foo');
  });

  await step(5, 'JSON opens as code', async () => {
    await openFile('a.json');
    await expect('the JSON source is shown in the editor', await waitText(/"a"\s*:\s*1/, 8000), '{"a":1}');
  });

  await step(6, 'PNG opens as an image', async () => {
    await openFile('a.png');
    await expect('an image is shown', await poll(() => vis(page.getByRole('img', { name: /a\.png/ }).or(page.locator('img[src^="blob:"], img[src*="artifacts"]')).first()), Boolean, 15000).catch(() => false), 'a.png');
    await expect('the editor controls are not offered for an image', !(await vis(page.getByRole('button', { name: 'Save', exact: true }).and(page.locator(':enabled')))), 'Save');
    await shot('6-image', page.locator('body'));
  });

  await step(7, 'PDF opens as pages', async () => {
    await openFile('a.pdf');
    await expect('the PDF viewer shows a page indicator or canvas', await poll(async () => (await vis(page.getByTestId('artifacts-pdf-page-indicator'))) || (await vis(page.getByTestId('artifacts-pdf-canvas'))), Boolean, 20000).catch(() => false), 'pdf viewer');
    await shot('7-pdf', page.locator('body'));
  });

  await step(8, 'An empty file opens without an error', async () => {
    await openFile('e.md');
    await expect('the preview opens (header with the file name)', await vis(page.getByRole('heading', { name: 'e.md' })), 'e.md');
    await expect('no error text is shown', !(await waitText(/error|failed|could not/i, 1500)), 'no error');
  });

  await step(9, 'A spreadsheet has no preview: no preview icon (or a "Preview not available" page with a Download button)', async () => {
    // since the fix of the preview-icon bug (#3385) the row of a file the viewer cannot show has no Preview icon, as in the old app
    const close = page.getByRole('button', { name: 'Close preview' });
    if (await vis(close)) { await close.click(); await wait(800); }
    const hasPreview = await vis(page.getByRole('button', { name: 'Preview a.xlsx' }));
    if (!hasPreview) {
      await shot('9-xlsx', page.locator('main'));
      await expect('the xlsx row has no preview icon (as in the old app)', true, 'no Preview a.xlsx');
      await expect('the xlsx row offers Download', await vis(page.getByRole('button', { name: 'Download a.xlsx' })), 'Download a.xlsx');
      await expect('the xlsx row offers Delete', await vis(page.getByRole('button', { name: 'Delete a.xlsx' })), 'Delete a.xlsx');
    } else {
      await openFile('a.xlsx');
      await shot('9-xlsx', page.locator('body'));
      await expect('a message says the preview is not available', await vis(page.getByText(/preview (is )?(not available|unavailable)/i).first()), 'Preview unavailable');
      await expect('a Download button is offered', await vis(page.getByRole('button', { name: /^download/i }).last()), 'Download');
      await expect('no Preview/Raw tabs are shown', !(await vis(page.getByRole('button', { name: /^(Raw|Code)$/ }).first())), 'no tabs');
    }
  });

  await step(10, 'An archive has no preview, only Download and Delete', async () => {
    const close = page.getByRole('button', { name: 'Close preview' });
    if (await vis(close)) { await close.click(); await wait(800); }
    await shot('10-zip', page.locator('main'));
    const zipPreview = await vis(page.getByRole('button', { name: 'Preview a.zip' }));
    await expect('the zip row has no preview icon', !zipPreview, zipPreview ? 'the row has a Preview a.zip icon' : 'no Preview a.zip', { defect: 'D15' });
    await expect('the zip row offers Download', await vis(page.getByRole('button', { name: 'Download a.zip' })), 'Download a.zip');
    await expect('the zip row offers Delete', await vis(page.getByRole('button', { name: 'Delete a.zip' })), 'Delete a.zip');
  });
} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
