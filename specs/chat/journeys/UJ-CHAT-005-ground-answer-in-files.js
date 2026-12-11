// UJ-CHAT-005 — Ground an answer in my files · journey doc journeys/chat/UJ-CHAT-005-ground-answer-in-files.md · run: ./run.sh UJ-CHAT-005
// SPEC j5-ground-answer-in-files — Ground an answer in my files: attach a PDF and an image to a plain model chat, the
//                                 reply quotes the PDF and names the image colour; refused files say why; remove an
//                                 attachment before sending; the files stay in the chat after a reload
// Journey:  JOURNEYS.md J5 (UJ-CHAT-005) · feature chat · written 2026-12-11 by marara-h
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 5
// Needs:    a project with a default chat model that has vision; nothing else (no toolkit, no agent)
// Fixtures: none over the API: the files are built in memory with this run's marker in the PDF, and the chat is
//           created in the UI. The PNG is 133 bytes, under the NG #3348 403 range (≈1–3 KB on demo).
// Known:    D11 at step 3 (a refused file gives no message: PlusChatButton passes no onError to AttachmentButton);
//           D12 at steps 5-7 (a PDF attached before an image is never read: the worker takes the image's header chunk
//           for the PDF's extracted text, elitea-worker-rust attachments.rs:807/835)
// Evidence: evidence/j5-<VERDICT>.webm (whole journey) · evidence/j5-<step>.png (one per step) · evidence/j5.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const MARK = `Ref: QA5-PDF-${RUN}`;        // printed in the PDF: only a reply that read the file can quote it
const CITY = 'Tromso';                       // second PDF fact, asked in the follow-up without re-attaching
const PDF_NAME = `qa5-brief-${RUN}.pdf`, PNG_NAME = 'qa5-red.png';
const Q1 = 'Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word.';
const Q2 = 'Without attaching anything new: what is the launch city written in that PDF? Answer with only the city.';
let convId = null;

// ---- in-memory files (a spec has no fs) ----
function makePdf(lines) {
  const txt = 'BT /F1 18 Tf 72 720 Td ' + lines.map(l => `(${l}) Tj 0 -28 Td`).join(' ') + ' ET';
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${txt.length} >>\nstream\n${txt}\nendstream`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
  let out = '%PDF-1.4\n'; const offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}
// 64×64 solid red PNG, 133 bytes
const RED_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAATElEQVR42u3PQQkAAAgAsetfWiP4FgYrsKZeS0BAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEDgCiyp3PDiJWLS3AAAAABJRU5ErkJggg==', 'base64');
const FILES = {
  pdf: () => ({ name: PDF_NAME, mimeType: 'application/pdf', buffer: makePdf(['QA5 project brief', MARK, `The launch city is ${CITY}.`]) }),
  png: () => ({ name: PNG_NAME, mimeType: 'image/png', buffer: RED_PNG }),
  exe: () => ({ name: 'qa5-installer.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('MZ') }),
  big: () => ({ name: 'qa5-big.png', mimeType: 'image/png', buffer: Buffer.concat([RED_PNG.subarray(0, 8), Buffer.alloc(6 * 1024 * 1024, 7)]) }),
};

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new'),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  attachRow: () => page.getByTestId('plus-menu-attachments').first(),
  menu: () => page.getByTestId('plus-menu-paper').first(),
  fileInput: () => page.locator('input[type=file]').first(),
  chips: () => page.locator('[data-testid^="chat-attachment-chip-"]'),
  chipByName: name => page.locator('[data-testid^="chat-attachment-chip-"]', { hasText: name }).first(),
  removeIn: chip => chip.locator('[data-testid^="chat-attachment-remove-"]').first(),
  userMsgs: () => page.getByTestId('user-message'),
  answers: () => page.getByTestId('answer-text-item'),
  bucketLink: () => page.getByText('chat-attachments', { exact: true }).first(),
};
const chipNames = async () => { const n = await loc('chips').count(); const a = []; for (let i = 0; i < n; i++) a.push((await loc('chips').nth(i).innerText()).trim()); return a; };
const pickFiles = async files => { await openMenu(); await loc('fileInput').setInputFiles(files); await wait(2500); };
// the + button toggles its menu (Escape does not close it); the file input lives inside the open menu
const openMenu = async () => { if (!(await loc('menu').isVisible().catch(() => false))) await loc('plus').click(); await loc('attachRow').waitFor({ timeout: 10000 }); };
const closeMenu = async () => { if (await loc('menu').isVisible().catch(() => false)) await loc('plus').click(); await poll(() => loc('menu').isVisible().catch(() => false), v => !v, 5000); };
const bodyText = async () => (await page.locator('body').innerText().catch(() => '')) || '';
const answerTexts = async () => { const n = await loc('answers').count(); const out = []; for (let i = 0; i < n; i++) out.push(await loc('answers').nth(i).innerText()); return out; };
const firstUserMsg = () => loc('userMsgs').first();

await step(0, 'Setup: build the files in memory (PDF with this run\'s marker, small red PNG, .exe, 6 MB PNG)', async () => {
  await note('files', { pdf: PDF_NAME, marker: MARK, city: CITY, png: `${PNG_NAME} ${RED_PNG.length} B`, big: '6 MB', exe: 'qa5-installer.exe' });
});

await step(1, 'New chat, then + → Attach Files', async () => {
  await openApp('chat', loc('composer'));
  await loc('newChat').first().click();
  await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000);
  await loc('composer').waitFor({ timeout: 30000 });
  await loc('plus').click();
  await loc('attachRow').waitFor({ timeout: 10000 });
  const row = (await loc('attachRow').innerText()).replace(/\s+/g, ' ').trim();
  await expect('the + menu offers Attach Files with a file allowance', /Attach Files/i.test(row) && /10 left/.test(row), row);
  await expect('Attach Files is enabled in a plain model chat', (await loc('attachRow').getAttribute('aria-disabled')) !== 'true', String(await loc('attachRow').getAttribute('aria-disabled')));
});

await step(2, 'Pick the PDF and the PNG: two chips in the composer', async () => {
  await pickFiles([FILES.pdf(), FILES.png()]);
  await closeMenu();
  const names = await chipNames();
  await shot('2-chips', loc('composer').locator('xpath=ancestor::*[.//*[starts-with(@data-testid,"chat-attachment-chip-")]][1]'));
  await expect('two attachment chips are shown', names.length === 2, names.join(' | '));
  await expect('the chips carry the PDF and the PNG names', names.some(n => n.includes(PDF_NAME)) && names.some(n => n.includes(PNG_NAME)), names.join(' | '));
});

await step(3, 'Refused files: an .exe and a 6 MB PNG are rejected with a reason', async () => {
  await pickFiles([FILES.exe()]);
  const t1 = await bodyText();
  await shot('3-exe');
  await expect('the .exe is not attached', !(await chipNames()).some(n => n.includes('qa5-installer.exe')), (await chipNames()).join(' | '));
  await expect('a message says the .exe is not a supported file type',
    /qa5-installer\.exe.{0,40}(not a supported|invalid file type|not allowed)/i.test(t1) || /(invalid file type|not a supported).{0,60}qa5-installer\.exe/i.test(t1),
    t1.split('\n').filter(l => /installer|supported|invalid|allowed/i.test(l)).slice(0, 3).join(' | ') || '(no message)', { defect: 'D11' });
  await pickFiles([FILES.big()]);
  const t2 = await bodyText();
  await shot('3-big');
  await expect('the 6 MB image is not attached', !(await chipNames()).some(n => n.includes('qa5-big.png')), (await chipNames()).join(' | '));
  await expect('a message says the image exceeds the size limit',
    /qa5-big\.png.{0,60}(exceed|limit)|(exceed|limit).{0,60}qa5-big\.png/i.test(t2),
    t2.split('\n').filter(l => /qa5-big|exceed|limit|MB/i.test(l)).slice(0, 3).join(' | ') || '(no message)', { defect: 'D11' });
  await closeMenu();
  await expect('still exactly the two chips', (await chipNames()).length === 2, (await chipNames()).join(' | '));
});

await step(4, 'Remove the PNG chip, then attach it again', async () => {
  await loc('removeIn', loc('chipByName', PNG_NAME)).click();
  await wait(800);
  const after = await chipNames();
  await shot('4-removed');
  await expect('the PNG chip is gone, the PDF chip stays', after.length === 1 && after[0].includes(PDF_NAME), after.join(' | '));
  await pickFiles([FILES.png()]);
  await closeMenu();
  const back = await chipNames();
  await expect('the PNG chip is back next to the PDF', back.length === 2 && back.some(n => n.includes(PNG_NAME)), back.join(' | '));
  await expect('nothing was sent yet', (await loc('userMsgs').count()) === 0, String(await loc('userMsgs').count()));
});

await step(5, 'Send the question: the reply quotes the PDF marker and names the image colour', async () => {
  await send(Q1);
  const r = await waitReply(null, 150000);
  convId = await poll(() => chatId(), Boolean, 20000);
  await shot('5-reply', await lastMessage());
  await shot('5-question', firstUserMsg());
  const um = await firstUserMsg().innerText();
  await expect('my message shows the PDF attachment', um.includes(PDF_NAME), um.replace(/\s+/g, ' ').slice(0, 200));
  await expect('my message shows the image attachment', (await firstUserMsg().locator('img').count()) > 0 || um.includes(PNG_NAME), `img in message: ${await firstUserMsg().locator('img').count()}`);
  await expect('the reply quotes this run\'s marker from the PDF', r.text.includes(MARK), r.text.slice(-300), { defect: 'D12' });
  await expect('the reply names the image colour (red)', /\bred\b/i.test(r.text), r.text.slice(-300));
  await expect('the chat is saved: URL is /chat/<id>', !!convId, page.url());
});

await step(6, 'Follow-up without attachments: the answer still uses the PDF', async () => {
  await send(Q2);
  const r = await waitReply(null, 150000);
  await shot('6-reply', await lastMessage());
  await expect('the follow-up reply names the city from the PDF', new RegExp(CITY.replace('o', '[oø]'), 'i').test(r.text), r.text.slice(-300), { defect: 'D12' });
  await expect('no attachment chips are left in the composer after sending', (await loc('chips').count()) === 0, String(await loc('chips').count()));
});

await step(7, 'Reload: the chat keeps both attachments and both replies', async () => {
  await page.reload({ timeout: 60000 });
  await loc('composer').waitFor({ timeout: 60000 });
  await poll(() => loc('answers').count(), n => n >= 2, 30000);
  await poll(async () => (await firstUserMsg().innerText().catch(() => '')).includes(PDF_NAME), Boolean, 20000);
  const um = await firstUserMsg().innerText();
  const a = await answerTexts();
  await shot('7-question', firstUserMsg());
  await expect('URL still points at the same chat', chatId() === convId, page.url());
  await expect('my first message still shows the PDF', um.includes(PDF_NAME), um.replace(/\s+/g, ' ').slice(0, 200));
  await expect('my first message still shows the image', (await firstUserMsg().locator('img').count()) > 0 || um.includes(PNG_NAME), `img: ${await firstUserMsg().locator('img').count()}`);
  await expect('both replies are shown (marker and city)', a.some(t => t.includes(MARK)) && /Troms/i.test(a[a.length - 1] || ''), a.map(t => t.slice(-80)).join(' | '), { defect: 'D12' });
});

await step(8, 'Artifacts: the chat-attachments bucket lists the files', async () => {
  // NG keeps chat uploads in "chat-attachments" (storage DefaultAttachmentBucket), one folder per conversation uuid.
  // The NG docs (attach-files.mdx) and the old app say "attachments": recorded as docs drift (info), not a check.
  const conv = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${convId}`);   // id lookup only
  const uuid = (conv.json && conv.json.uuid) || '';
  await page.getByText('Artifacts', { exact: true }).first().click();
  await loc('bucketLink').waitFor({ timeout: 30000 });
  await loc('bucketLink').click();
  await wait(3000);
  const folder = page.getByText(uuid, { exact: true }).first();
  if (uuid && await folder.count()) { await folder.click(); await wait(2500); }
  const t = await bodyText();
  await shot('8-bucket');
  await expect('the chat-attachments bucket lists the PDF', t.includes(PDF_NAME), t.split('\n').filter(l => /qa5|attachments|[0-9a-f]{8}-/i.test(l)).slice(0, 6).join(' | '));
  await expect('the chat-attachments bucket lists the PNG', t.includes(PNG_NAME), `folder ${uuid.slice(0, 8)}…`);
  info('bucket name: NG docs vs app', { docs: 'attachments', app: 'chat-attachments' });
});
