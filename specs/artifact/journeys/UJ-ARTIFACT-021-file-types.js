// UJ-ARTIFACT-021 — Open every supported kind of file · journey doc journeys/artifact/UJ-ARTIFACT-021-file-types.md · run: ./run.sh UJ-ARTIFACT-021
// SPEC j21-file-types — Open every supported kind of file: how each type is listed, previewed and taken out
// Journey:  JOURNEYS.md J21 (UJ-ARTIFACT-021) · feature artifacts · written 2026-12-07 by dzianisslava
// Repro:    ./run.sh 21           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 21
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; personal or team project both work
// Fixtures: bucket qa5-kinds-<run> with 37 small files, one per type (created over the API, deleted at the end)
// Known:    D7 (step 0): the demo gateway answers 403 to a small HTML, XML or SVG file (tags in the body); the old app stores them.
//           D4 (step 3): Mermaid Rendered shows only the source. D15 (steps 8, 9): rows of types that cannot be previewed (xlsx, zip, mp3, mp4, pptx, a file over 2 MB) still show a preview icon.
//           D16 (step 7): a .docx opens as "Preview unavailable" (the old app shows its text). D17 (step 1): a file named README opens as code (the old app renders it).
// Evidence: evidence/j21-<VERDICT>.webm · evidence/j21-<step>.png · evidence/j21.json

const BUCKET = fresh('qa5-kinds');
const vis = async l => l.isVisible().catch(() => false);
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const GIF = 'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const JPG = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';
const WEBP = 'UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';
const BMP = 'Qk06AAAAAAAAADYAAAAoAAAAAQAAAAEAAAABABgAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAA////AA==';
const DOCX = 'UEsDBBQAAAAIAByNh115bjPX6AAAAK0BAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbH1QyU7DMBD9FWuuKHHggBCK0wPLETiUDxjZk8SqN3nc0v49Tlt6QIXjzFv1+tXeO7GjzDYGBbdtB4KCjsaGScHn+rV5AMEFg0EXAyk4EMNq6NeHRCyqNrCCuZT0KCXrmTxyGxOFiowxeyz1zJNMqDc4kbzrunupYygUSlMWDxj6Zxpx64p42df3qUcmxyCeTsQlSwGm5KzGUnG5C+ZXSnNOaKvyyOHZJr6pBJBXExbk74Cz7r0Ok60h8YG5vKGvLPkVs5Em6q2vyvZ/mys94zhaTRf94pZy1MRcF/euvSAebfjpL49zD99QSwMEFAAAAAgAHI2HXZv9N+qtAAAAKQEAAAsAAABfcmVscy8ucmVsc43POw7CMAwG4KtE3mlaBoRQ0y4IqSsqB7ASN61oHkrCo7cnAwNFDIy2f3+W6/ZpZnanECdnBVRFCYysdGqyWsClP232wGJCq3B2lgQsFKFt6jPNmPJKHCcfWTZsFDCm5A+cRzmSwVg4TzZPBhcMplwGzT3KK2ri27Lc8fBpwNpknRIQOlUB6xdP/9huGCZJRydvhmz6ceIrkWUMmpKAhwuKq3e7yCzwpuarF5sXUEsDBBQAAAAIAByNh13uTI7gogAAANgAAAARAAAAd29yZC9kb2N1bWVudC54bWxFjsEOgjAMhl9l2V2GJhpDGMSLdxN9gMkqElm7dFPg7d3w4OVr+jf92rqd3Sg+wGEg1HJblFIAdmQH7LW8Xc+boxQhGrRmJAQtFwiybeqpstS9HWAUSYChmrR8xugrpUL3BGdCQR4wzR7EzsTUcq8mYuuZOggh+d2odmV5UM4MKLPyTnbJ1WdwRmwup71Ip2bhDL+Aa5XDTF7pV/4W1f+p5gtQSwECFAMUAAAACAAcjYddeW4z1+gAAACtAQAAEwAAAAAAAAAAAAAAgAEAAAAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLAQIUAxQAAAAIAByNh12b/TfqrQAAACkBAAALAAAAAAAAAAAAAACAARkBAABfcmVscy8ucmVsc1BLAQIUAxQAAAAIAByNh13uTI7gogAAANgAAAARAAAAAAAAAAAAAACAAe8BAAB3b3JkL2RvY3VtZW50LnhtbFBLBQYAAAAAAwADALkAAADAAgAAAAA=';
const PDF = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj\ntrailer<</Root 1 0 R/Size 4>>\nstartxref\n0\n%%EOF';
const T = (n, body, mime = 'text/plain') => [n, mime, body];
const B = (n, b64, mime) => [n, mime, b64, true];
// name, mime, body (text or base64), isBase64
const FILES = [
  T('a.md', '# Title\n\nbold **x**\n', 'text/markdown'), T('a.csv', 'name,qty\napple,3\n', 'text/csv'), T('a.tsv', 'name\tqty\napple\t3\n'), T('a.mmd', 'graph TD\n  A-->B\n'),
  T('a.txt', 'plain qa5 text\n'), T('a.json', '{"a":1}', 'application/json'), T('a.py', "print('qa5')\n"), T('a.js', "console.log('qa5')\n"), T('a.ts', 'const a: number = 1\n'),
  T('a.java', 'class A {}\n'), T('a.go', 'package main\n'), T('a.sh', 'echo qa5\n'), T('a.yaml', 'a: 1\n'), T('a.sql', 'select 1;\n'), T('a.log', '2026 INFO qa5\n'),
  T('a.css', 'body{color:red}\n'), T('a.toml', 'a = 1\n'), T('a.ini', '[a]\nb=1\n'), T('Dockerfile', 'FROM scratch\n'), T('README', 'readme qa5\n'),
  T('a.html', '<p>qa5 html</p>', 'text/html'), T('a.xml', '<a>1</a>', 'text/xml'), T('a.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>', 'image/svg+xml'),
  B('a.png', PNG, 'image/png'), B('a.gif', GIF, 'image/gif'), B('a.jpg', JPG, 'image/jpeg'), B('a.webp', WEBP, 'image/webp'), B('a.bmp', BMP, 'image/bmp'),
  T('a.pdf', PDF, 'application/pdf'), B('a.docx', DOCX, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
  T('a.xlsx', 'PK qa5 not a real workbook', 'application/octet-stream'), T('a.zip', 'PK qa5 not a real archive', 'application/zip'), T('a.mp3', 'ID3 qa5 not real', 'audio/mpeg'),
  T('a.mp4', 'qa5 not a real video', 'video/mp4'), T('a.pptx', 'PK qa5 not a real deck', 'application/octet-stream'),
  T('e.md', '', 'text/markdown'), T('big.txt', ('qa5 line of text\n').repeat(140000), 'text/plain'),
];
let refused = [];

// What each kind of file should do (v1 is the reference): list the preview mode, then check it.
const search = () => page.getByRole('textbox', { name: 'Search', exact: true }).first();
async function filter(name) { await search().fill(name); await wait(900); }
async function hasPreviewIcon(name) { await filter(name); return vis(page.getByRole('button', { name: `Preview ${name}` }).first()); }
async function openPreview(name) {
  await filter(name);
  await page.getByRole('button', { name: `Preview ${name}` }).first().click();
  await wait(2800);
}
async function closePreview() {
  const c = page.getByRole('button', { name: 'Close preview' });
  if (await vis(c)) { await c.click(); await wait(700); const d = page.getByRole('dialog').first(); if (await vis(d)) await d.getByRole('button', { name: /^(Discard|Confirm)$/ }).first().click().catch(() => {}); }
}
const describe = () => page.evaluate(() => {
  const t = document.body.innerText;
  const btns = [...document.querySelectorAll('button')].map(b => (b.getAttribute('aria-label') || b.innerText || '').trim()).filter(Boolean);
  return {
    unavailable: (t.match(/preview (is )?(not available|unavailable)[^\n]*/i) || [''])[0].slice(0, 80),
    images: [...document.images].filter(i => /blob:|data:|artifacts/.test(i.src)).length,
    canvas: document.querySelectorAll('canvas').length,
    pdfIndicator: /\bpage\s*\d+\s*(of|\/)\s*\d+/i.test(t),
    columnHeaders: document.querySelectorAll('[role=columnheader],th').length,
    diagram: !!document.querySelector('.mermaid svg, svg[id^="mermaid"], [class*="mermaid"] svg, [data-testid*="mermaid"] svg'),
    editor: !!document.querySelector('.cm-editor,.monaco-editor,textarea,[contenteditable=true],[role=textbox][aria-label^=Edit]'),
    modes: btns.filter(b => /^(Code|Raw|Rendered|Preview|Table|Diagram|Source)$/i.test(b)),
    markers: ['QA5 docx marker', 'bold', 'apple', 'qa5 line of text'].filter(m => t.includes(m)),
  };
});
const skipRefused = n => { if (refused.some(r => r.startsWith(n + ':'))) { info(`${n} was refused by the server`, refused.find(r => r.startsWith(n + ':'))); return true; } return false; };

// One check per file: the view the preview must show.
const CHECKS = {
  rendered: (d, n) => d.modes.length === 2 && !d.editor || d.modes.some(m => /rendered|preview/i.test(m)),
  table: d => d.columnHeaders >= 2 && d.markers.includes('apple'),
  diagram: d => d.diagram,
  code: d => d.editor && !d.images && d.columnHeaders < 2,
  image: d => d.images >= 1,
  docx: d => d.markers.includes('QA5 docx marker'),
};

async function previewGroup(kind, names, label, defects = {}) {
  for (const n of names) {
    if (skipRefused(n)) continue;
    if (!(await hasPreviewIcon(n))) { await expect(`${n}: ${label}`, false, 'no preview icon', { defect: defects[n] }); continue; }
    await openPreview(n);
    const d = await describe();
    await info(`${n} observed`, JSON.stringify(d));
    await expect(`${n}: ${label}`, !!CHECKS[kind](d, n), JSON.stringify(d).slice(0, 220), { defect: defects[n] });
    await shot(`g-${n.replace(/[^a-z0-9]/gi, '_')}`, page.locator('body'));
    await closePreview();
  }
}
async function rowOnly(names, label, defect) {
  for (const n of names) {
    if (skipRefused(n)) continue;
    const icon = await hasPreviewIcon(n);
    await expect(`${n}: ${label}`, !icon, icon ? 'the row has a preview icon' : 'no preview icon', { defect });
    await expect(`${n}: the row offers Download and Delete`, (await vis(page.getByRole('button', { name: `Download ${n}` }).first())) && (await vis(page.getByRole('button', { name: `Delete ${n}` }).first())), n);
  }
}

try {
  await step(0, 'Seed the bucket with one file of each type and open it', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    refused = await page.evaluate(async ([pid, b, files]) => {
      const bad = [];
      for (const [n, t, body, b64] of files) {
        const data = b64 ? Uint8Array.from(atob(body), ch => ch.charCodeAt(0)) : body;
        const f = new FormData(); f.append('file', new Blob([data], { type: t }), n);
        const r = await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f });
        if (r.status >= 300) bad.push(`${n}:${r.status}`);
      }
      return bad;
    }, [PID, BUCKET, FILES]);
    await note('fixtures', { bucket: BUCKET, bucketStatus: c.status, refused });
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByRole('heading', { name: BUCKET }).first());
    await shot('0-bucket', page.locator('main'));
    await expect('the bucket is created', c.status < 300, String(c.status));
    for (const n of ['a.html', 'a.xml', 'a.svg']) await expect(`the server stores ${n}`, !refused.some(r => r.startsWith(n + ':')), refused.find(r => r.startsWith(n + ':')) || 'stored', { defect: 'D7' });
  });

  await step(1, 'Markdown and README open rendered, with a way to see the source', async () => { await previewGroup('rendered', ['a.md', 'README'], 'a rendered view with two modes', { README: 'D17' }); });
  await step(2, 'CSV and TSV open as a table', async () => { await previewGroup('table', ['a.csv', 'a.tsv'], 'a table with the data'); });
  await step(3, 'A Mermaid file opens as a diagram', async () => { await previewGroup('diagram', ['a.mmd'], 'a drawn diagram', { 'a.mmd': 'D4' }); });
  await step(4, 'Text and code files open in the editor', async () => {
    await previewGroup('code', ['a.txt', 'a.json', 'a.py', 'a.js', 'a.ts', 'a.java', 'a.go', 'a.sh', 'a.yaml', 'a.sql', 'a.log', 'a.css', 'a.toml', 'a.ini', 'Dockerfile', 'a.xml'], 'the source in an editor');
  });
  await step(5, 'HTML opens rendered', async () => { await previewGroup('rendered', ['a.html'], 'a rendered view with two modes'); });
  await step(6, 'Images open as pictures', async () => { await previewGroup('image', ['a.png', 'a.gif', 'a.jpg', 'a.webp', 'a.bmp', 'a.svg'], 'the picture'); });
  await step(7, 'A Word document shows its text', async () => { await previewGroup('docx', ['a.docx'], 'the text of the document', { 'a.docx': 'D16' }); });
  await step(8, 'PDF, spreadsheet, archive, audio, video and slides have no preview, only Download and Delete', async () => {
    await rowOnly(['a.xlsx', 'a.zip', 'a.mp3', 'a.mp4', 'a.pptx'], 'no preview icon in the row', 'D15');
    // PDF: the old app has no preview; the new app opens a paged viewer (an improvement, not checked as a defect)
    if (!skipRefused('a.pdf') && await hasPreviewIcon('a.pdf')) {
      await openPreview('a.pdf');
      await expect('a.pdf: the new app opens a paged viewer', await poll(async () => (await vis(page.getByTestId('artifacts-pdf-page-indicator'))) || (await vis(page.getByTestId('artifacts-pdf-canvas'))), Boolean, 15000).catch(() => false), 'viewer');
      await closePreview();
    }
  });
  await step(9, 'An empty file opens, a file over 2 MB is not previewed', async () => {
    await openPreview('a.md'); await closePreview();
    await openPreview('e.md');
    await shot('9-empty', page.locator('body'));
    await expect('the empty file opens without an error', !(await waitText(/error|failed|could not/i, 1500)), 'e.md');
    await closePreview();
    const icon = await hasPreviewIcon('big.txt');
    await expect('big.txt (over 2 MB) has no preview icon', !icon, icon ? 'the row has a preview icon' : 'no preview icon', { defect: 'D15' });
    await shot('9-big', page.locator('main'));
  });

} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
