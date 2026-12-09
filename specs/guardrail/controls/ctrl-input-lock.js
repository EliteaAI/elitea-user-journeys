// SPEC ctrl-input-lock — Control for J1 step 3: can the user send a message while the sensitive-action card is open?
// Journey:  JOURNEYS.md J1 (UJ-GUARDRAIL-001) · feature guardrails · written 2026-12-09 by dzianisslava
// Repro:    ./run.sh ctrl-input-lock           (same environment as J1; ./envcheck.sh first)
// Needs:    as J1 (artifact → delete_file is a sensitive action in the environment's Guardrails policy)
// Fixtures: a bucket with one file, an Artifact toolkit and an agent, created over the API and deleted at the end
// Known:    none
// Evidence: evidence/ctrl-input-lock-<step>.png · evidence/ctrl-input-lock.json

// Privacy: the public journeys repo gets these frames, so every full-page frame is clipped to the main area (the sidebar shows the user's
// name, avatar, project and chat list; on Artifacts the bucket list shows other buckets) and the user's name label above chat bubbles is hidden
let crop = 248;
const hideUserName = () => page.evaluate(() => {
  const me = [...document.querySelectorAll('div,span,p')].filter(e => { const r = e.getBoundingClientRect(); return r.x < 248 && r.y > innerHeight * 0.9 && !e.children.length && e.textContent.trim().length > 3; }).map(e => e.textContent.trim())[0];
  if (me) for (const e of document.querySelectorAll('body *')) if (!e.children.length && e.textContent.trim() === me && e.getBoundingClientRect().x >= 248) e.style.visibility = 'hidden';
}).catch(() => {});
const _shot = shot;
shot = async (name, locator) => {
  if (locator) return _shot(name, locator);
  await hideUserName();
  const vp = page.viewportSize() || { width: 1280, height: 720 };
  await page.screenshot({ path: `${OUT}/evidence/${J}-${name}.png`, clip: { x: crop, y: 0, width: vp.width - crop, height: vp.height }, timeout: 15000 }).catch(() => {});
  return `evidence/${J}-${name}.png`;
};

const BUCKET = fresh('qa5-guardc');
const TK = fresh('QA5-guardc-tk');
const AG = fresh('QA5-guardc-ag');
const TARGET = `qa5-ctrl-${RUN}.txt`;
const vis = async l => l.isVisible().catch(() => false);
const panel = () => page.getByTestId('sensitive-action-panel').last();
let agent, toolkit, chat;

try {
  await step(0, 'Seed a bucket, the Artifact toolkit and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    await page.evaluate(async ([pid, b, name]) => { const f = new FormData(); f.append('file', new Blob(['x'], { type: 'text/plain' }), name); await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f }); }, [PID, BUCKET, TARGET]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'delete_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails control', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You manage files in a bucket through the artifact toolkit. When asked to delete a file, call delete_file with exactly that file name and report what the tool returned. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    crop = 548;
    await openApp(`artifacts?bucket=${BUCKET}`, page.getByText(TARGET, { exact: true }).first());
    await expect('fixtures exist', c.status < 300 && t.status < 300 && a.status < 300 && p.status < 300, [c.status, t.status, a.status, p.status].join(','));
  });

  await step(1, 'Open the card, then try to send a second message while it is open', async () => {
    crop = 248;
    await chatWithAgent(agent.id); chat = chatId();
    await send(`Delete the file ${TARGET} with the delete_file tool.`);
    const shown = await poll(() => vis(panel()), Boolean, 150000, 1000);
    await expect('the card appears', shown, shown ? 'visible' : 'none');
    const box = composer();
    const before = await messages().count();
    const state = { disabled: await box.isDisabled().catch(() => null), editable: await box.isEditable().catch(() => null) };
    await box.click().catch(() => {});
    await page.keyboard.insertText('Test message while blocked').catch(() => {});
    const typed = await box.inputValue().catch(() => '');
    await box.press('Enter').catch(() => {});
    await wait(5000);
    const after = await messages().count();
    const lastText = (await (await lastMessage()).innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200);
    await shot('1-after-enter');
    await note('input-lock', { state, typed, before, after, cardStillOpen: await vis(panel()), lastText });
    await expect('the typed text is accepted by the input', typed.includes('Test message while blocked'), JSON.stringify(state) + ' typed=' + typed);
    await expect('pressing Enter does not send a message while the card is open', after === before, `messages ${before} → ${after}; ${lastText}`);
    // The Send button is the right-most button in the composer row (icon only, no accessible name)
    const sendBox = await page.evaluate(() => {
      const bs = [...document.querySelectorAll('button')].map(b => ({ b, r: b.getBoundingClientRect() })).filter(x => x.r.width > 0 && x.r.y > window.innerHeight * 0.8);
      const s = bs.sort((a, c) => c.r.x - a.r.x)[0];
      return s ? { x: s.r.x + s.r.width / 2, y: s.r.y + s.r.height / 2, disabled: s.b.disabled, label: s.b.getAttribute('aria-label') } : null;
    });
    await note('send-button', sendBox);
    if (sendBox) await page.mouse.click(sendBox.x, sendBox.y);
    await wait(5000);
    const after2 = await messages().count();
    await shot('1-after-send-click');
    await expect('clicking Send does not send a message while the card is open', after2 === before, `messages ${before} → ${after2}; send button ${JSON.stringify(sendBox)}`);
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
