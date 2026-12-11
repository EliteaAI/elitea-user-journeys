// UJ-ARTIFACT-021 — Open every supported kind of file · journey doc journeys/artifact/UJ-ARTIFACT-021-file-types.md · run: ./run.sh UJ-ARTIFACT-021
// SPEC j21-file-types — Open every supported kind of file: how each type is listed, previewed and taken out
// Journey:  JOURNEYS.md J21 (UJ-ARTIFACT-021) · feature artifacts · written 2026-12-07 by dzianisslava
// Repro:    ./run.sh 21           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 21
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create and delete artifact buckets; English UI; personal or team project both work
// Fixtures: bucket qa5-kinds-<run> with 68 files (small ones, one or two per type, and big ones of about 2.2 MB) (created over the API, deleted at the end)
// Known:    D1 (step 5): an .html file opens in the code editor with no Rendered mode (the old app renders it in a sandboxed frame).
//           D7 (step 0): the demo gateway answered 403 to a small HTML, XML or SVG file (tags in the body); fixed in Cloudflare on 2026-12-11 (not reproduced since).
//           D4 (step 3): Mermaid Rendered shows only the source. D16 (steps 7, 9): .docx, .doc and a big .docx open as "Preview unavailable" (the old app shows the text).
//           D15 (steps 8, 9): rows of types that cannot be previewed (xlsx, zip, tar, gz, rar, 7z, mp3, mp4, pptx, a file over 2 MB) still show a preview icon.
//           D17 (step 1): a file named README opens as code (the old app renders it). D18 (step 4): the Type of a file that starts with a dot (.gitignore, .env, .dockerignore, .editorconfig, .npmrc) is "Unknown" (the old app names each: Git Ignore, Environment, Docker Ignore, Editor Config, NPM Config).
// Evidence: evidence/j21-<VERDICT>.webm · evidence/j21-<step>.png · evidence/j21.json
cleanShots(548);   // frames go to a public repo: clip right of the sidebar and the bucket list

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
const B = (n, b64, mime, pad = 0) => [n, mime, b64, true, pad];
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
  B('a.ico', GIF, 'image/x-icon'), B('a.tiff', GIF, 'image/tiff'), B('a.avif', GIF, 'image/avif'), B('a.apng', PNG, 'image/apng'), B('a.jpeg', JPG, 'image/jpeg'),
  T('a.markdown', '# Title\n\nbold **x**\n', 'text/markdown'), T('a.mermaid', 'graph TD\n  A-->B\n'), B('a.doc', DOCX, 'application/msword'),
  T('a.jsonl', '{"a":1}\n'), T('a.ndjson', '{"a":1}\n'), T('a.rst', 'Title\n=====\n'), T('a.proto', 'syntax = "proto3";\n'), T('a.diff', '--- a\n+++ b\n'),
  T('A.TXT', 'upper qa5\n'), T('my.notes.v2.md', '# Notes\n\nbold **x**\n', 'text/markdown'), T('Makefile', 'all:\n\techo qa5\n'), T('LICENSE', 'MIT qa5\n'), T('.gitignore', 'node_modules\n'), T('.env', 'QA5=1\n'), T('.dockerignore', 'node_modules\n'), T('.editorconfig', 'root = true\n'), T('.npmrc', 'save-exact=true\n'),
  T('a.tar', 'qa5 not a tar', 'application/x-tar'), T('a.gz', 'qa5 not a gz', 'application/gzip'), T('a.rar', 'qa5 not a rar', 'application/vnd.rar'), T('a.7z', 'qa5 not a 7z', 'application/x-7z-compressed'),
  T('big.csv', 'name,qty\n' + ('apple,3\n').repeat(300000), 'text/csv'), T('big.md', ('# qa5 big line\n').repeat(150000), 'text/markdown'),
  B('big.png', PNG, 'image/png', 2300000), T('big.pdf', PDF + ' '.repeat(2200000), 'application/pdf'), B('big.docx', DOCX, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 2300000),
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

// The Type column text of each file in v1 (the file name for a name without an extension is "Unknown").
const TYPE = {
  'a.md': 'Markdown', 'a.markdown': 'Markdown', 'my.notes.v2.md': 'Markdown', 'e.md': '', README: 'Unknown', 'a.csv': 'CSV', 'a.tsv': 'TSV', 'a.mmd': 'Mermaid Diagram', 'a.mermaid': 'Mermaid Diagram',
  'a.txt': 'Text', 'A.TXT': 'Text', 'a.json': 'JSON', 'a.py': 'Python', 'a.js': 'JavaScript', 'a.ts': 'TypeScript', 'a.java': 'Java', 'a.go': 'Go', 'a.sh': 'Shell Script', 'a.yaml': 'YAML', 'a.sql': 'SQL',
  'a.log': 'Log File', 'a.css': 'CSS', 'a.toml': 'TOML', 'a.ini': 'INI', Dockerfile: 'Unknown', Makefile: 'Unknown', LICENSE: 'Unknown', '.gitignore': 'Git Ignore', '.env': 'Environment', '.dockerignore': 'Docker Ignore', '.editorconfig': 'Editor Config', '.npmrc': 'NPM Config', 'a.jsonl': 'JSON Lines', 'a.ndjson': 'Newline Delimited JSON',
  'a.rst': 'reStructuredText', 'a.proto': 'Protocol Buffer', 'a.diff': 'Diff File', 'a.html': 'HTML', 'a.xml': 'XML', 'a.svg': 'SVG',
  'a.png': 'PNG Image', 'a.gif': 'GIF Image', 'a.jpg': 'JPEG Image', 'a.jpeg': 'JPEG Image', 'a.webp': 'WebP Image', 'a.bmp': 'BMP Image', 'a.ico': 'Icon', 'a.tiff': 'TIFF', 'a.avif': 'AVIF', 'a.apng': 'APNG',
  'a.pdf': 'PDF Document', 'a.docx': 'Word Document', 'a.doc': 'Word Document', 'a.xlsx': 'Excel Spreadsheet', 'a.zip': 'ZIP Archive', 'a.mp3': 'MP3 Audio', 'a.mp4': 'MP4 Video', 'a.pptx': 'PowerPoint',
  'a.tar': 'TAR Archive', 'a.gz': 'Gzip Archive', 'a.rar': 'RAR Archive', 'a.7z': '7-Zip Archive',
  'big.txt': 'Text', 'big.csv': 'CSV', 'big.md': 'Markdown', 'big.png': 'PNG Image', 'big.pdf': 'PDF Document', 'big.docx': 'Word Document',
};
const typeOf = name => page.evaluate(nm => { const L = document.body.innerText.split('\n').map(x => x.trim()); for (let i = 0; i < L.length - 2; i++) if (L[i] === nm && /^\d+(\.\d+)? ?(B|KB|MB|GB)$/.test(L[i + 2])) return L[i + 1]; return ''; }, name);
async function checkType(n) { if (n in TYPE) await expect(`${n}: the Type column says "${TYPE[n] || '(empty)'}"`, (await typeOf(n)) === TYPE[n], await typeOf(n), { defect: n.startsWith('.') ? 'D18' : undefined }); }

const CHECKS = {
  rendered: d => d.modes.length === 2 && !d.editor || d.modes.some(m => /rendered|preview/i.test(m)),
  table: d => d.columnHeaders >= 2 && d.markers.includes('apple'),
  diagram: d => d.diagram,
  code: d => d.editor && !d.images && d.columnHeaders < 2,
  image: d => d.images >= 1,
  docx: d => d.markers.includes('QA5 docx marker'),
};

async function previewGroup(kind, names, label, defects = {}) {
  for (const n of names) {
    if (skipRefused(n)) continue;
    const icon = await hasPreviewIcon(n);
    await checkType(n);
    if (!icon) { await expect(`${n}: ${label}`, false, 'no preview icon', { defect: defects[n] }); continue; }
    await openPreview(n);
    const d = await describe();
    await info(`${n} observed`, JSON.stringify(d));
    await expect(`${n}: ${label}`, !!CHECKS[kind](d), JSON.stringify(d).slice(0, 220), { defect: defects[n] });
    await shot(`g-${n.replace(/[^a-z0-9]/gi, '_')}`, page.locator('main'));
    await closePreview();
  }
}
async function rowOnly(names, label, defect) {
  for (const n of names) {
    if (skipRefused(n)) continue;
    const icon = await hasPreviewIcon(n);
    await checkType(n);
    await expect(`${n}: ${label}`, !icon, icon ? 'the row has a preview icon' : 'no preview icon', { defect });
    await expect(`${n}: the row offers Download and Delete`, (await vis(page.getByRole('button', { name: `Download ${n}` }).first())) && (await vis(page.getByRole('button', { name: `Delete ${n}` }).first())), n);
  }
}

try {
  await step(0, 'Seed the bucket with the files of every type and open it', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    refused = await page.evaluate(async ([pid, b, files]) => {
      const bad = [];
      for (const [n, t, body, b64, pad] of files) {
        const data = b64 ? Uint8Array.from(atob(body), ch => ch.charCodeAt(0)) : body;
        const f = new FormData(); f.append('file', new Blob([data, pad ? new Uint8Array(pad) : ''], { type: t }), n);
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

  await step(1, 'Markdown files and README open rendered, with a way to see the source', async () => { await previewGroup('rendered', ['a.md', 'a.markdown', 'my.notes.v2.md', 'README'], 'a rendered view with two modes', { README: 'D17' }); });
  await step(2, 'CSV and TSV open as a table', async () => { await previewGroup('table', ['a.csv', 'a.tsv'], 'a table with the data'); });
  await step(3, 'Mermaid files open as a diagram', async () => { await previewGroup('diagram', ['a.mmd', 'a.mermaid'], 'a drawn diagram', { 'a.mmd': 'D4', 'a.mermaid': 'D4' }); });
  await step(4, 'Text and code files open in the editor', async () => {
    await previewGroup('code', ['a.txt', 'A.TXT', 'a.json', 'a.jsonl', 'a.ndjson', 'a.py', 'a.js', 'a.ts', 'a.java', 'a.go', 'a.sh', 'a.yaml', 'a.sql', 'a.log', 'a.css', 'a.toml', 'a.ini', 'a.rst', 'a.proto', 'a.diff', 'Dockerfile', 'Makefile', 'LICENSE', '.gitignore', '.env', '.dockerignore', '.editorconfig', '.npmrc', 'a.xml'], 'the source in an editor');
  });
  await step(5, 'HTML opens rendered', async () => { await previewGroup('rendered', ['a.html'], 'a rendered view with two modes', { 'a.html': 'D1' }); });
  await step(6, 'Images open as pictures', async () => { await previewGroup('image', ['a.png', 'a.apng', 'a.gif', 'a.jpg', 'a.jpeg', 'a.webp', 'a.bmp', 'a.ico', 'a.tiff', 'a.avif', 'a.svg'], 'the picture'); });
  await step(7, 'Word documents show their text', async () => { await previewGroup('docx', ['a.docx', 'a.doc'], 'the text of the document', { 'a.docx': 'D16', 'a.doc': 'D16' }); });
  await step(8, 'PDF, spreadsheet, archives, audio, video and slides have no preview, only Download and Delete', async () => {
    await rowOnly(['a.xlsx', 'a.zip', 'a.tar', 'a.gz', 'a.rar', 'a.7z', 'a.mp3', 'a.mp4', 'a.pptx'], 'no preview icon in the row', 'D15');
    // PDF: v1 has no preview; v2 opens a paged viewer (a capability v1 does not have, not checked as a defect)
    if (!skipRefused('a.pdf') && await hasPreviewIcon('a.pdf')) {
      await checkType('a.pdf');
      await openPreview('a.pdf');
      await expect('a.pdf: the new app opens a paged viewer', await poll(async () => (await vis(page.getByTestId('artifacts-pdf-page-indicator'))) || (await vis(page.getByTestId('artifacts-pdf-canvas'))), Boolean, 15000).catch(() => false), 'viewer');
      await closePreview();
    }
  });
  await step(9, 'An empty file opens; files over 2 MB are not previewed, except a Word document', async () => {
    await openPreview('e.md');
    await shot('9-empty', page.locator('main'));
    await expect('the empty file opens without an error', !(await waitText(/error|failed|could not/i, 1500)), 'e.md');
    await closePreview();
    await rowOnly(['big.txt', 'big.csv', 'big.md', 'big.png', 'big.pdf'], 'a file over 2 MB has no preview icon', 'D15');
    await previewGroup('docx', ['big.docx'], 'a Word document over 2 MB still shows its text (the size limit does not apply)', { 'big.docx': 'D16' });
    await shot('9-big', page.locator('main'));
  });

} finally {
  try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`); await note('cleanup', { bucket: BUCKET, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); }
}
