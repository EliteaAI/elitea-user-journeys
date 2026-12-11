// CTRL attach-doc — control for J5 step 5: is it every document, or only the PDF, that the model cannot read?
// Fresh plain model chats: PDF+PNG, PNG+PDF (the J5 pair, both orders), then TXT alone and PDF alone. Same question.
// Repro: ./run.sh ctrl-attach-doc
const MARK = `Ref: QA5-PDF-${RUN}`;
const CITY = 'Tromso';
const PDF_NAME = `qa5-brief-${RUN}.pdf`, PNG_NAME = 'qa5-red.png';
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


const Q = 'Quote the Ref line from the attached file exactly. Answer with only that line.';
const one = async (n, tag, ...files) => {
  await step(n, `${tag}: new chat, attach ${files.map(f => f.name).join(' + ')}, ask for the Ref line`, async () => {
    await openApp('chat', page.getByTestId('chat-message-input').first());
    await page.getByTestId('shell-chats-new').first().click();
    await page.getByTestId('chat-message-input').first().waitFor({ timeout: 30000 });
    await page.getByTestId('plus-menu-button').first().click();
    await page.locator('input[type=file]').first().setInputFiles(files);
    await wait(2500);
    await page.getByTestId('plus-menu-button').first().click();
    await send(Q);
    const r = await waitReply(null, 150000);
    await shot(`${n}-reply`, await lastMessage());
    await expect(`${tag}: the reply quotes the marker from ${files[0].name}`, r.text.includes(MARK), r.text.slice(-250));
    info(`${tag} chat`, page.url());
  });
};
await one(3, 'PDF+PNG', FILES.pdf(), FILES.png());
await one(4, 'PNG+PDF', FILES.png(), FILES.pdf());
await one(1, 'TXT', { name: `qa5-brief-${RUN}.txt`, mimeType: 'text/plain', buffer: Buffer.from(`QA5 project brief
${MARK}
The launch city is ${CITY}.
`) });
await one(2, 'PDF', FILES.pdf());
