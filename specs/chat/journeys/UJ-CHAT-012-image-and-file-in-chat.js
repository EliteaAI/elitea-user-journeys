// UJ-CHAT-012 — Make an image and a file in chat · journey doc journeys/chat/UJ-CHAT-012-image-and-file-in-chat.md · run: ./run.sh UJ-CHAT-012
// SPEC j12-image-and-file-in-chat — Make an image and a file in chat: Image creation module on, ask for an image with a
//                          marker, it shows inline; full size / download / delete it; the same from an agent; it is
//                          kept in Artifacts; Data Analysis on a small CSV returns a table and a chart file; an image
//                          from another site; a chat that holds an assistant-turn image keeps working after switching
//                          the model twice (ELITEA-0424)
// Journey:  JOURNEYS.md J12 (UJ-CHAT-012) · feature chat · written 2026-12-15 by marara-h
// Repro:    ./run.sh 12           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 12
// Needs:    a default chat model that calls tools; two other catalogue models for step 10; an image model on the
//           deployment for steps 2–8 (without one they fail as D36, see Known)
// Fixtures: agent QA5-Painter-<run> (API) with the Image creation module on (meta.internal_tools image_generation).
//           Everything else is the journey (UI): chats, the CSV upload, the model switch.
// Known:    D36 at steps 1–2 and 6: demo's worker reports image_generation unavailable (GET /runtime_capabilities →
//           image_generation:false), yet + → Modules shows Image creation enabled and switchable; a reply then has
//           no image (the model writes SVG code or a text prompt) under the notice "Some tools were not available in
//           this reply". Same symptom as #3362 (closed 2026-12-09, fix 83700e50c on main: the row shows disabled
//           with the reason) → not deployed on demo, like D27.
//           D37 at step 9: an image from another site loads in the answer; NG docs menus/chat.mdx "Images in
//           answers" say it shows as a link. Demo's platform settings route has no markdown_image_mode, so the web
//           app falls back to open (imagePolicy.ts:56) — docs: allowlist on a new install, open on an upgrade.
// To completion: NG turns "∞ To completion" on in a new chat (runChoice.ts); while on, a turn may carry on by itself
//           ("Continued automatically"). The user turns it off in every chat of the journey (steps 1, 6, 8, 9) and checks
//           it is off before each send; step 10 reopens the image chat, which may turn it on again.
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI; no ids or names from earlier runs.

const MARK = `Ref: QA5-C12-${RUN}`, MARKA = `Ref: QA5-C12A-${RUN}`, MARKD = `Ref: QA5-C12D-${RUN}`, MARKX = `Ref: QA5-C12X-${RUN}`;
const MARKF = `Ref: QA5-C12F-${RUN}`, MARKM1 = `Ref: QA5-C12M1-${RUN}`, MARKM2 = `Ref: QA5-C12M2-${RUN}`;
const AGENT = `QA5-Painter-${RUN}`;
const IMG_PROMPT = `Generate one image: a red lighthouse on a green hill, flat cartoon style, size 1024x1024. Do not ask questions. After the image, end your reply with a line that is exactly: ${MARK}`;
const CSV = { name: `qa5-sales-${RUN}.csv`, mimeType: 'text/csv', buffer: Buffer.from('region,sales\nNorth,120\nSouth,80\nEast,150\nWest,50\n') };
const EXT_URL = 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg';
let chatImg = null, models = [];

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  newChat: () => page.getByTestId('shell-chats-new'),
  composer: () => page.getByTestId('chat-message-input').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  plusMenu: () => page.getByTestId('plus-menu-paper').first(),
  modules: () => page.getByTestId('plus-menu-tools'),
  moduleRow: key => page.locator(`[data-testid="plus-submenu-item"][data-item-key="${key}"]`).first(),
  attachRow: () => page.getByTestId('plus-menu-attachments').first(),
  fileInput: () => page.locator('input[type=file]').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  shareStart: () => page.getByTestId('share-history-start').first(),
  answers: () => page.getByTestId('answer-text-item'),
  lastAnswer: () => page.getByTestId('answer-text-item').last(),
  answerImgs: () => page.getByTestId('chat-message-list').locator('[data-testid="answer-text-item"] img, [data-testid="chat-message-item"] img:not([alt=""])'),
  skipped: () => page.getByTestId('skipped-capabilities-notice'),
  chip: () => page.getByTestId('model-selector-name').first(),
  modelOption: name => page.getByRole('menuitem').or(page.getByRole('option')).filter({ hasText: name }).first(),
  modelOptions: () => page.getByRole('menuitem').or(page.getByRole('option')),
  bucketLink: () => page.getByText('chat-attachments', { exact: true }).first(),
  rtc: () => page.getByTestId('chat-run-to-completion-toggle').first(),   // composer chip "∞ To completion" (on by default)
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')) || '';
const after = async marker => (await mainText()).split(marker).pop() || '';
const openPlus = async () => { for (let i = 0; i < 3 && !(await loc('plusMenu').isVisible().catch(() => false)); i++) { await loc('plus').click(); await wait(700); } await loc('plusMenu').waitFor({ timeout: 10000 }); };
const closePlus = async () => { for (let i = 0; i < 3 && (await loc('plusMenu').isVisible().catch(() => false)); i++) { await page.keyboard.press('Escape'); await wait(300); }
  if (await loc('plusMenu').isVisible().catch(() => false)) { await page.mouse.click(5, 300); await wait(400); } };
const openModules = async () => { await openPlus(); await loc('modules').click(); await loc('moduleRow', 'image_generation').waitFor({ timeout: 10000 }); await wait(400); };
const rowState = async key => { const r = loc('moduleRow', key); const inp = r.locator('input').first();
  return { text: (await r.innerText()).replace(/\s+/g, ' ').trim(), checked: await inp.isChecked().catch(() => null),
    disabled: (await r.getAttribute('aria-disabled')) === 'true' || await inp.isDisabled().catch(() => false) }; };
const newChat = async () => { await loc('newChat').first().click(); await poll(() => page.url(), u => /\/app\/chat(\?|$)/.test(u), 15000); await loc('composer').waitFor({ timeout: 30000 }); await wait(1200); };
const send = async t => { await loc('composer').fill(t); await page.keyboard.press('Enter'); };
// a reply is done when its marker shows after the prompt and no Stop button is left
const waitReply = (marker, t = 240000) => poll(async () => (await mainText()).split(marker).length > 2 && !(await page.getByRole('button', { name: /^stop/i }).count()), v => v, t, 2500);
const imgsAfter = async marker => page.getByTestId('chat-message-item').filter({ hasText: marker }).last().locator('img')
  .evaluateAll(a => a.map(i => ({ alt: i.alt, src: i.src.slice(0, 120), w: i.naturalWidth })).filter(i => !/avatar|icon/i.test(i.alt + i.src)));
// Run to completion must be OFF before every send: the chip reads aria-pressed; the choice is per chat and in memory
// only, so a new chat or a reload may turn it on again (same pattern as UJ-CHAT-002 / UJ-CHAT-010).
const rtcOn = async () => (await loc('rtc').getAttribute('aria-pressed').catch(() => null)) === 'true';
async function rtcOff() {
  await loc('rtc').waitFor({ timeout: 15000 }).catch(() => {});
  if (!(await loc('rtc').count())) return 'absent';
  const was = await rtcOn();
  if (was) { await loc('rtc').click(); await poll(rtcOn, v => !v, 5000, 300).catch(() => {}); }
  return `${was ? 'was on, turned off' : 'off'} → aria-pressed=${await loc('rtc').getAttribute('aria-pressed')}`;
}
const rtcIsOff = async () => (await loc('rtc').count()) > 0 && !(await rtcOn());
const rtcSeen = async () => `aria-pressed=${await loc('rtc').getAttribute('aria-pressed').catch(() => '(no chip)')}`;
const chipText = async () => (await loc('chip').innerText().catch(() => '')).trim();

await step(0, 'Setup: agent QA5-Painter-<run> with Image creation on (API); markers carry the run stamp', async () => {
  const row = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${PID}`, body: { name: AGENT, description: 'qa5 J12 fixture',
    // llm_settings: the default chat model of this project; an API agent without them is refused (run 12150037,
    // MODEL_REQUEST_REJECTED), which hid what the image module does
    type: 'agent', versions: [{ name: 'base', agent_type: 'openai', conversation_starters: [], meta: { internal_tools: ['image_generation'] },
      llm_settings: { model_name: 'global.openai.gpt-5.6-terra', model_project_id: 1, max_tokens: -1, temperature: 0.6 },
      instructions: `You make pictures. When asked for an image, call the image generation tool once without asking questions, then end every reply with a line that is exactly: ${MARKA}` }] } });
  info('agent', { id: String(row.id), name: AGENT });
  // a narrow window hides the model chip in the composer (run 12150037, step 10): fix the size for every session
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp('chat', loc('composer'));
  info('markers', { MARK, MARKA, MARKD, MARKX, MARKF, MARKM1, MARKM2 });
});

await step(1, 'New chat → turn To completion off → + → Modules: Image creation and Data Analysis are listed; Image creation is on', async () => {
  await newChat();
  info('To completion', await rtcOff());
  await expect('To completion is turned off in the new chat', await rtcIsOff(), await rtcSeen());
  await openModules();
  const img = await rowState('image_generation'), da = await rowState('data_analysis');
  info('Image creation row', img); info('Data Analysis row', da);
  await expect('Modules lists Image creation and Data Analysis', /Image creation/i.test(img.text) && /Data Analysis/i.test(da.text), `${img.text} | ${da.text}`);
  if (!img.disabled && !img.checked) { await loc('moduleRow', 'image_generation').click(); await wait(1200); }
  const on = await rowState('image_generation');
  await shot('1-modules');
  // the deployment's answer for this module (the row must tell the user before they send, NG docs chat.mdx:146)
  const caps = await api('GET', '/elitea_core/runtime_capabilities');   // root-cause read only
  info('runtime_capabilities.internal_tools', caps.json && caps.json.internal_tools);
  const runs = !!(caps.json && caps.json.internal_tools && caps.json.internal_tools.image_generation);
  await expect('Image creation is on and the deployment can run it (old app: on, generates images)', on.checked === true && runs,
    `checked=${on.checked} disabled=${on.disabled} worker image_generation=${runs} · "${on.text}"`, { defect: 'D36' });
  info('when the deployment cannot run it, the row is disabled with a reason (#3362 fix)', { disabled: on.disabled, text: on.text });
  await closePlus();
});

await step(2, 'Send the image prompt: the reply shows the generated image inline and the marker', async () => {
  info('To completion', await rtcOff());
  await expect('To completion is off before the send', await rtcIsOff(), await rtcSeen());
  await send(IMG_PROMPT);
  await poll(() => page.url(), u => /\/app\/chat\/\d+/.test(u), 30000).catch(() => {});
  chatImg = (page.url().match(/\/chat\/(\d+)/) || [])[1] || null;
  await waitReply(MARK);
  await wait(4000);
  const imgs = await imgsAfter(MARK);
  const notice = await loc('skipped').count() ? (await loc('skipped').last().innerText()).replace(/\s+/g, ' ').slice(0, 220) : '';
  const tail = (await after(IMG_PROMPT.slice(-40))).slice(0, 200).replace(/\s+/g, ' ');
  await shot('2-reply');
  info('chat', chatImg);
  await expect('the reply carries the marker', (await mainText()).split(MARK).length > 2, tail);
  await expect('the reply shows the generated image (old app: a 1024x1024 PNG thumbnail under the reply, chip "ImageGen: generate_image")',
    imgs.some(i => i.w >= 256), JSON.stringify(imgs).slice(0, 200) + (notice ? ` · notice: ${notice}` : '') + ` · reply: ${tail}`, { defect: 'D36' });
  await expect('no "tools were not available" notice under the reply', !notice, notice || '(none)', { defect: 'D36' });
});

await step(3, 'Click the image: it opens full size with its file name, Download and Delete', async () => {
  const img = (await imgsAfter(MARK)).length ? page.getByTestId('chat-message-item').filter({ hasText: MARK }).last().locator('img').last() : null;
  let dialog = '';
  if (img) { await img.click().catch(() => {}); await wait(1500); dialog = await page.locator('[role=dialog], .MuiModal-root').last().innerText().catch(() => ''); }
  await shot('3-full');
  await expect('a full-size view opens with the image file name (old app: modal "image_<stamp>.png" with Download, Delete, Close)',
    !!img && /\.png/i.test(dialog), img ? dialog.slice(0, 160) : '(no image in the reply)', { defect: 'D36' });
  for (let i = 0; i < 2; i++) { await page.keyboard.press('Escape'); await wait(300); }
});

await step(4, 'Download the image: a PNG file is saved', async () => {
  const img = (await imgsAfter(MARK)).length ? page.getByTestId('chat-message-item').filter({ hasText: MARK }).last().locator('img').last() : null;
  let file = '';
  if (img) {
    await img.hover().catch(() => {}); await wait(600);
    const btn = page.getByRole('button', { name: /download/i }).last();
    const dl = await Promise.all([page.waitForEvent('download', { timeout: 15000 }).catch(() => null), btn.click({ timeout: 5000 }).catch(() => null)]).then(r => r[0]);
    file = dl ? dl.suggestedFilename() : '';
  }
  await shot('4-download');
  await expect('the image downloads as a .png (old app: image_<stamp>.png, 1024x1024)', /\.png$/i.test(file), file || '(no download)', { defect: 'D36' });
});

await step(5, 'Artifacts: the chat\'s folder in the attachments bucket holds the image', async () => {
  const conv = chatImg ? await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chatImg}`) : null;   // id lookup only
  const uuid = (conv && conv.json && conv.json.uuid) || '';
  await page.getByText('Artifacts', { exact: true }).first().click();
  await loc('bucketLink').waitFor({ timeout: 30000 }).catch(() => {});
  await loc('bucketLink').click().catch(() => {}); await wait(3000);
  const folder = uuid ? page.getByText(uuid, { exact: true }).first() : null;
  const hasFolder = !!folder && await folder.count() > 0;
  if (hasFolder) { await folder.click(); await wait(2500); }
  const t = await page.locator('body').innerText();
  await shot('5-bucket');
  info('bucket name: NG app vs old app / NG docs', { app: 'chat-attachments', old: 'attachments', docs: 'attachments' });
  await expect('the chat\'s folder lists a .png image (old app: attachments/<chat uuid>/image_<stamp>.png)', hasFolder && /\.png/i.test(t),
    hasFolder ? t.split('\n').filter(l => /\.png|\.csv/i.test(l)).slice(0, 4).join(' | ') || '(no .png)' : `(no folder ${uuid.slice(0, 8)}…)`, { defect: 'D36' });
});

await step(6, 'Agent: add QA5-Painter-<run> to a new chat, To completion off, and ask for an image: the image and the agent\'s marker', async () => {
  await openApp('chat', loc('composer'));
  await newChat();
  await openPlus(); await loc('category', 'agents').click();
  await loc('submenuSearch').fill(AGENT.slice(0, 16)); const item = loc('submenuItem', AGENT); await item.waitFor({ timeout: 20000 }); await item.click(); await wait(1500);
  if (await loc('shareStart').isVisible().catch(() => false)) { await loc('shareStart').click(); await wait(800); }
  await closePlus();
  info('To completion', await rtcOff());
  await expect('To completion is off in the agent chat before the send', await rtcIsOff(), await rtcSeen());
  await send('Generate one image: a yellow sailboat on blue water, flat cartoon style. Do not ask questions.');
  await waitReply(MARKA);
  await wait(4000);
  const imgs = await imgsAfter(MARKA);
  const notice = await loc('skipped').count() ? (await loc('skipped').last().innerText()).replace(/\s+/g, ' ').slice(0, 200) : '';
  await shot('6-agent');
  await expect('the agent answers with its marker', (await mainText()).includes(MARKA), (await after('Do not ask questions.')).slice(0, 160));
  await expect('the agent\'s reply shows the generated image (old app: yellow_sailboat_<stamp>.png inline)', imgs.some(i => i.w >= 256),
    JSON.stringify(imgs).slice(0, 160) + (notice ? ` · notice: ${notice}` : ''), { defect: 'D36' });
});

await step(7, 'Delete the image from the chat (Also delete from attachment storage left off): it is gone, also after a reload', async () => {
  const img = (await imgsAfter(MARKA)).length ? page.getByTestId('chat-message-item').filter({ hasText: MARKA }).last().locator('img').last() : null;
  let dlg = '', gone = false;
  if (img) {
    await img.hover().catch(() => {}); await wait(600);
    await page.getByRole('button', { name: /remove attachment|delete image|delete/i }).last().click({ timeout: 5000 }).catch(() => {}); await wait(1200);
    dlg = await page.locator('[role=dialog], .MuiModal-root').last().innerText().catch(() => '');
    await page.locator('[role=dialog], .MuiModal-root').last().getByRole('button', { name: /^delete$/i }).click({ timeout: 5000 }).catch(() => {}); await wait(2500);
    await page.reload(); await loc('composer').waitFor({ timeout: 30000 }); await wait(3000);
    gone = (await imgsAfter(MARKA)).length === 0;
  }
  await shot('7-deleted');
  await expect('a confirm names the file and offers "Also delete from attachment storage" (old app: "Delete confirmation")',
    /delete/i.test(dlg) && /storage/i.test(dlg), dlg.slice(0, 160) || '(no image to delete)', { defect: 'D36' });
  await expect('after Delete and a reload the image is gone and the reply text stays', !!img && gone && (await mainText()).includes(MARKA), `img=${!!img} gone=${gone}`, { defect: 'D36' });
});

await step(8, 'Data Analysis: new chat, To completion off, module on, attach a CSV and ask for a table and a bar chart PNG', async () => {
  await newChat();
  await openModules();
  if (!(await rowState('data_analysis')).checked) { await loc('moduleRow', 'data_analysis').click(); await wait(1200); }
  const da = await rowState('data_analysis');
  await closePlus();
  await openPlus(); await loc('fileInput').setInputFiles(CSV); await wait(2500); await closePlus();
  info('To completion', await rtcOff());
  await expect('To completion is off in the analysis chat before the send', await rtcIsOff(), await rtcSeen());
  await send(`Use data analysis on the attached CSV: give a table of total sales per region sorted from highest to lowest, and save a bar chart of it as a PNG file. End with the line: ${MARKD}`);
  await waitReply(MARKD, 300000);
  await wait(4000);
  const msg = page.getByTestId('chat-message-item').filter({ hasText: MARKD }).last();
  const tables = await msg.locator('table').count();
  const rows = tables ? (await msg.locator('table').first().innerText()).replace(/\s+/g, ' ') : '';
  const links = await msg.locator('a').evaluateAll(a => a.map(x => x.innerText.trim() + ' -> ' + (x.getAttribute('href') || '').slice(0, 120)));
  const imgs = await imgsAfter(MARKD);
  await shot('8-analysis');
  await expect('Data Analysis is on', da.checked === true, JSON.stringify(da));
  await expect('the reply holds a table East 150, North 120, South 80, West 50 in that order (old app: same table + "Download as xlsx")',
    /East\s*150.*North\s*120.*South\s*80.*West\s*50/.test(rows), rows.slice(0, 160) || '(no table)');
  await expect('the chart is offered as a PNG file (link or image) in the reply (old app: an image whose address is internal, so it does not load)',
    links.some(l => /\.png/i.test(l)) || imgs.some(i => /\.png|artifact/i.test(i.src + i.alt)), JSON.stringify({ links, imgs }).slice(0, 240));
});

await step(9, 'New chat, To completion off: an image from another site in an answer shows as a link, not loaded (NG docs "Images in answers")', async () => {
  await newChat();
  info('To completion', await rtcOff());
  await expect('To completion is off in the new chat before the send', await rtcIsOff(), await rtcSeen());
  await send(`Reply with exactly this markdown and nothing else:\n![qa5 external cat](${EXT_URL})\n${MARKX}`);
  await waitReply(MARKX, 120000);
  await wait(3000);
  const msg = page.getByTestId('chat-message-item').filter({ hasText: MARKX }).last();
  const loaded = await msg.locator('img').evaluateAll(a => a.filter(i => /wikimedia/.test(i.src) && i.naturalWidth > 0).length);
  const links = await msg.locator('a').evaluateAll(a => a.map(x => x.innerText.trim() + ' -> ' + x.getAttribute('href')).filter(s => /wikimedia/.test(s)));
  await shot('9-external');
  info('platform settings: markdown_image_mode (absent → open)', (await api('GET', '/elitea_core/platform_settings/prompt_lib')).json?.markdown_image_mode ?? '(absent)');
  info('old app: the <img> is kept, the image does not load (alt text shown), no link', 'old/j12-12.png');
  await expect('the external image is not loaded; a link labelled "qa5 external cat" opens it instead', loaded === 0 && links.length > 0,
    `loaded=${loaded} links=${JSON.stringify(links)}`, { defect: 'D37' });
});

await step(10, 'Back in the image chat (To completion off again after the reopen): switch the model twice, each follow-up about the image is answered with no error', async () => {
  await openApp(`chat/${chatImg}`, loc('composer'));
  await wait(2500);
  info('To completion', await rtcOff());
  await expect('To completion is off in the reopened image chat before the follow-up', await rtcIsOff(), await rtcSeen());
  await send(`Describe the image you just generated in one sentence, then end with the line: ${MARKF}`);
  await waitReply(MARKF, 180000);
  const before = await chipText();
  await loc('chip').click(); await wait(1200);
  models = (await loc('modelOptions').allInnerTexts()).map(s => s.split('\n')[0].trim()).filter(Boolean);
  const pick = [models.find(m => /claude|haiku|sonnet|opus/i.test(m) && m !== before), models.find(m => /gpt/i.test(m) && m !== before)].filter(Boolean);
  info('models', { before, offered: models, picked: pick });
  // the message list renders only what is on screen, so each reply is read right after it arrives (run 12150012)
  const got = [];
  for (let i = 0; i < 2 && pick[i]; i++) {
    if (i) { await loc('chip').click(); await wait(1200); }
    await loc('modelOption', pick[i]).click(); await wait(1500);
    info(`To completion before follow-up ${i + 1}`, await rtcOff());   // a model switch must not turn it back on
    const mk = i ? MARKM2 : MARKM1;
    await send(i ? `Name the main object in that image in one word, then end with the line: ${mk}` : `Which colors are dominant in that image? One sentence, then end with the line: ${mk}`);
    await waitReply(mk, 180000).catch(() => {});
    await wait(2000);
    const reply = (await loc('lastAnswer').innerText().catch(() => '')).replace(/\s+/g, ' ');
    got.push({ rtcOff: !(await rtcOn()), model: await chipText(), ok: reply.includes(mk), reply: reply.slice(0, 160), err: /(error|failed)/i.test(reply) });
    await shot(`10-model${i + 1}`);
  }
  info('follow-ups', got);
  await expect('two other models were offered and picked', pick.length === 2, JSON.stringify(pick));
  await expect('the follow-up after model 1 is answered with its marker', !!(got[0] && got[0].ok), got[0] ? `${got[0].model}: ${got[0].reply}` : '(not sent)');
  await expect('the follow-up after model 2 is answered with its marker', !!(got[1] && got[1].ok), got[1] ? `${got[1].model}: ${got[1].reply}` : '(not sent)');
  await expect('To completion stayed off for both follow-ups after the model switches', got.length === 2 && got.every(g => g.rtcOff), JSON.stringify(got.map(g => g.rtcOff)));
  await expect('no error in either reply after the switches', got.length === 2 && got.every(g => !g.err), got.map(g => g.err).join(','));
});
