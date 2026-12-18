// UJ-PIPELINE-012 — Start a pipeline from an external call or on a schedule · journey doc journeys/pipeline/UJ-PIPELINE-012-webhooks-schedules.md · run: ./run.sh UJ-PIPELINE-012
// SPEC j12-webhooks-schedules — Start a pipeline from a webhook and from a schedule (UJ-PIPELINE-012)
// Journey:  work/J12/plan.md (J12) · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj12 RUN_PID=20 ./run.sh 12     (./envcheck.sh first: the browser session must be logged in)
//           Git Bash on Windows: export TMPDIR="C:/<round folder>/work/J12/tmp" first (run.sh temp files).
// Needs:    a project where the QA user can create pipelines; model global.anthropic.claude-haiku-5-5. No toolkit, no OAuth.
// Fixtures: step 0 creates three pipelines (one LLM node `Answer` that echoes its input):
//             QA5-pj12-hookX-<stamp>  custom webhook (trigger URL made in the UI, step 1)
//             QA5-pj12-hookY-<stamp>  second custom webhook (URL uniqueness)
//             QA5-pj12-hookG-<stamp>  GitHub then GitLab trigger (made over the API: the UI has no Type choice, D1)
//             QA5-pj12-sched-<stamp>  schedule, set in the UI through the Entrypoint node
//           Expected results = dev's behaviour (dev.elitea.ai). 3231-3233: one account, one timezone, so the second-viewer
//           part is NOT RUN (PARTLY RUN). Parked, not in this spec: 0870 (second user), OAuth 3344-3349.
// RE-RUN 2026-12-17 (NG 7.13/7.14): #3782 closed as fixed (#3849 webhook type/token/body, #3854 5-min floor + time zone). D1-D6 stay tagged: a passing check = `Dn: not reproduced` = FIXED.
// Known:    D1 #3782 no webhook Type choice in the UI (steps 1, 4) · D2 #3782 X-Webhook-Token refused (step 6)
//           D3 #3782 run chats have an empty first message, no trigger label (steps 7, 9)
//           D4 #3782 raw POST body is not the run input (step 6) · D5 #3782 every-minute schedule accepted (step 8)
//           D6 #3782 no timezone for a schedule, cron runs in UTC (steps 9, 10)
//           (filed in elitea-ng/elitea-platform 2026-12-15)
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json

const NAME = k => fresh(`QA5-pj12-${k}`);
const MARK = `ZEBRA-${RUN}`;
let X, Y, G, S, xUrl, xTok, yUrl, yTok, gh, gl;
const PIPE_YAML = `state:
  input:
    type: str
  messages:
    type: list
entry_point: Answer
nodes:
  - id: Answer
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Repeat the user message back, nothing else.'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output: [messages]
    transition: END
`;
const mk = n => fixture('pipeline', {
  list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(n)}`,
  create: `/elitea_core/applications/prompt_lib/${PID}`,
  body: { name: n, description: 'QA5 J12 fixture', type: 'interface', versions: [{ name: 'base', agent_type: 'pipeline', instructions: PIPE_YAML,
    conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] },
});
const verOf = (row, name) => fixtures[name].versions[0].id;
const openPipe = async row => { await openApp(`pipelines/all/${row.id}`, page.locator('.react-flow__node').first()); await wait(1200); };
// POST/GET to a trigger URL from the page (same origin). Returns the HTTP status only.
const hit = (url, method, headers, body) => page.evaluate(async ([u, m, h, b]) => {
  try { const r = await fetch(u, { method: m, headers: h, body: m === 'GET' || m === 'HEAD' ? undefined : b }); return r.status; } catch (e) { return 0; }
}, [url, method, headers, body ?? '']);
const hmac = (secret, body) => page.evaluate(async ([s, b]) => {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(s), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(b));
  return [...new Uint8Array(sig)].map(x => x.toString(16).padStart(2, '0')).join('');
}, [secret, body]);
const ok2xx = s => s >= 200 && s < 300;
const refused = s => s === 401 || s === 403 || s === 404;
const chatCount = async n => (await openApp('chat', page.getByRole('button', { name: 'New chat' })), await wait(1500),
  await page.getByText(n, { exact: true }).count());
async function openRunChat(prefix, pipeName) {
  await openApp('chat', page.getByRole('button', { name: 'New chat' })); await wait(1500);
  await page.getByText(`${prefix}: ${pipeName}`, { exact: true }).first().click(); await wait(3500);
}
// Open the Entrypoint node panel and the schedule clock icon next to "Schedule: <cron>" (coordinates from the DOM).
async function clickScheduleClock() {
  const box = await page.evaluate(() => {
    const e = [...document.querySelectorAll('*')].find(x => x.children.length === 0 && /^Schedule: [0-9*\/]/.test((x.textContent || '').trim()));
    if (e) e.scrollIntoView({ block: 'center' });
    let p = e; for (let i = 0; i < 4 && p; i++, p = p.parentElement) {
      const b = p.querySelector('button'); if (b) { const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }
    }
    return null;
  });
  if (!box) throw new Error('schedule clock icon not found');
  await page.mouse.click(box.x, box.y); await wait(900);
}
const typeOptions = async () => { await page.getByRole('combobox', { name: 'Webhook type' }).click(); await wait(500);
  const o = await page.locator('[role=option]').allInnerTexts(); await page.keyboard.press('Escape'); await wait(400); return o; };
async function makeTrigger(typeRx) {
  const rv = page.getByRole('button', { name: 'Revoke' });
  if (await rv.count()) { await rv.first().click(); await wait(1200); const d = page.getByRole('dialog'); if (await d.count()) { await d.getByRole('button', { name: /Revoke|Confirm|Yes|OK/ }).last().click(); await wait(1800); } }
  if (typeRx) {
    const cb = page.getByRole('combobox', { name: 'Webhook type' });
    const cur = (await cb.innerText()).trim();
    if (!typeRx.test(cur)) { await cb.click(); const o = page.getByRole('option', { name: typeRx }).first(); await o.waitFor({ timeout: 10000 }); await o.click({ timeout: 15000 }); await wait(500); }
  }
  await page.getByRole('button', { name: 'Create trigger URL' }).click({ timeout: 20000 });
  await page.getByText(/\/api\/v2\/pipeline_trigger\//).first().waitFor({ timeout: 20000 }); await wait(800);
}
const urlOnPanel = async () => { const t = await page.locator('body').innerText(); const m = t.match(/(\/api\/v2\/pipeline_trigger\/\d+\/[A-Za-z0-9_-]+(?:\/(?:github|gitlab))?)(\?token=([A-Za-z0-9_-]+))?/); return m && { path: m[1], tok: m[3] }; };
const tzValue = async () => { const c = page.getByRole('combobox', { name: 'Time zone' }).first(); return (await c.count()) ? (await c.inputValue().catch(async () => await c.innerText())) : 'none'; };
const nodeTrigger = async () => { const t = await page.locator('body').innerText(); const k = t.indexOf('Trigger\n'); return t.slice(k, k + 90).replace(/\n+/g, ' | '); };
const dlg = () => page.getByRole('dialog');
// The Entrypoint node's Trigger dropdown shows its current value (Chat Message, Webhook or Schedule).
const openTriggerMenu = async () => { await page.locator('[role=combobox]').filter({ hasText: /^(Chat Message|Webhook|Schedule)$/ }).first().click(); await wait(700); };

await step(0, 'Seed fixtures (API)', async () => {
  X = await mk(NAME('hookX')); Y = await mk(NAME('hookY')); G = await mk(NAME('hookG')); S = await mk(NAME('sched'));
  await note('fixtures', fixtures);
});

await step(1, '0883 Webhook trigger: Type choice, URL, secret', async () => {
  await openPipe(X);
  const opts = await typeOptions();
  await expect('a Webhook Type choice offers GitHub, GitLab and Custom', ['GitHub', 'GitLab', 'Custom'].every(w => opts.some(o => o.includes(w))), opts, { defect: 'D1' });
  const cur = await page.getByRole('combobox', { name: 'Webhook type' }).innerText();
  await expect('the default type is Custom', /^Custom/.test(cur), cur);
  await expect('the Custom description names the X-Webhook-Token header', /X-Webhook-Token/.test(await page.locator('body').innerText()), 'description text');
  await makeTrigger(null);
  const u = await urlOnPanel();
  xUrl = u && BASE + u.path; xTok = u && u.tok;
  await expect('a trigger URL is shown after Create trigger URL', !!xUrl, u ? u.path.replace(/[a-f0-9]{16,}/, '<id>') : 'none');
  await expect('the URL has a secret (copyable, shown)', !!xTok, xTok ? 'token present' : 'no token');
  await expect('a Copy button is next to the URL', await page.getByRole('button', { name: /^Copy$/ }).count() > 0, 'Copy');
  await shot('1-triggers', page.getByText('TRIGGERS & SCHEDULES').first().locator('xpath=ancestor::*[self::div][3]'));
  await expect('the URL of a custom webhook shows no /github or /gitlab suffix', !/\/(github|gitlab)/.test(xUrl || ''), (xUrl || '').slice(-12));
  await page.locator('.react-flow__node[data-id="Answer"]').click({ force: true }); await wait(1200);
  await openTriggerMenu();
  const o2 = await page.locator('[role=option]').allInnerTexts();
  await expect('the Entrypoint Trigger dropdown offers Webhook and Schedule', o2.includes('Webhook') && o2.includes('Schedule'), o2);
  await page.keyboard.press('Escape'); await wait(400);
});

await step(2, '0874 The trigger is stored: type and secret reference; change the type in the UI', async () => {
  const r = await api('GET', `/pipeline_triggers/prompt_lib/${PID}/${verOf(X, X.name)}`);
  await expect('the saved trigger is a custom webhook', r.json?.configured === true && r.json?.provider === 'custom', JSON.stringify({ c: r.json?.configured, p: r.json?.provider }));
  await expect('the secret is not returned by a read', !('secret' in (r.json || {})), Object.keys(r.json || {}).join(','));
  await openPipe(G); await makeTrigger(/^Custom/);
  const a = await api('GET', `/pipeline_triggers/prompt_lib/${PID}/${verOf(G, G.name)}`);
  await expect('G: the saved trigger is custom', a.json?.provider === 'custom', a.json?.provider);
  await makeTrigger(/^GitHub/);
  const b = await api('GET', `/pipeline_triggers/prompt_lib/${PID}/${verOf(G, G.name)}`);
  await shot('2-type-github');
  await expect('the webhook type can be changed to GitHub in the UI and the read shows github', b.json?.provider === 'github', b.json?.provider, { defect: 'D1' });
});

await step(3, '0869 Two pipelines have different URLs; each call starts only its own pipeline', async () => {
  await openPipe(Y); await makeTrigger(null);
  const m = await urlOnPanel(); yUrl = BASE + m.path; yTok = m.tok;
  await expect('the two URLs are different', xUrl !== yUrl, 'differ: ' + (xUrl !== yUrl));
  const sX = await hit(xUrl, 'POST', { Authorization: `Bearer ${xTok}`, 'Content-Type': 'text/plain' }, `${MARK}-X`);
  await expect('a call to X is accepted (2xx)', ok2xx(sX), sX);
  await wait(15000);
  const cx = await chatCount(`Webhook: ${X.name}`), cy = await chatCount(`Webhook: ${Y.name}`);
  await shot('3-chats');
  await expect('only X has a new run chat; Y has none', cx >= 1 && cy === 0, { X: cx, Y: cy });
  const sY = await hit(yUrl, 'POST', { Authorization: `Bearer ${yTok}`, 'Content-Type': 'text/plain' }, `${MARK}-Y`);
  await expect('a call to Y is accepted (2xx)', ok2xx(sY), sY);
  await wait(15000);
  const cy2 = await chatCount(`Webhook: ${Y.name}`), cx2 = await chatCount(`Webhook: ${X.name}`);
  await expect('now Y has a run chat and X still has the same number', cy2 >= 1 && cx2 === cx, { X: cx2, Y: cy2 });
});

await step(4, '0878/0879 GitLab and GitHub types: URL suffix, token and HMAC validation', async () => {
  const g = await api('POST', `/pipeline_triggers/prompt_lib/${PID}/${verOf(G, G.name)}`, { provider: 'github' });
  gh = { url: BASE + g.json.url, secret: g.json.secret };
  const body = '{"a":1}';
  await expect('the GitHub URL ends in /github', /\/github$/.test(gh.url), gh.url.slice(-8));
  const sig = await hmac(gh.secret, body);
  const good = await hit(gh.url, 'POST', { 'X-Hub-Signature-256': `sha256=${sig}`, 'Content-Type': 'application/json' }, body);
  const bad = await hit(gh.url, 'POST', { 'X-Hub-Signature-256': 'sha256=aaabbbcccddd000', 'Content-Type': 'application/json' }, body);
  const none = await hit(gh.url, 'POST', { 'Content-Type': 'application/json' }, body);
  await expect('GitHub: a correct HMAC is accepted (2xx)', ok2xx(good), good);
  await expect('GitHub: a tampered HMAC is refused', refused(bad), bad);
  await expect('GitHub: no signature header is refused', refused(none), none);
  const l = await api('POST', `/pipeline_triggers/prompt_lib/${PID}/${verOf(G, G.name)}`, { provider: 'gitlab' });
  gl = { url: BASE + l.json.url, secret: l.json.secret };
  await expect('the GitLab URL ends in /gitlab', /\/gitlab$/.test(gl.url), gl.url.slice(-8));
  const g1 = await hit(gl.url, 'POST', { 'X-Gitlab-Token': gl.secret, 'Content-Type': 'application/json' }, body);
  const g2 = await hit(gl.url, 'POST', { 'X-Gitlab-Token': 'wrong-secret-value', 'Content-Type': 'application/json' }, body);
  const g3 = await hit(gl.url, 'POST', { 'Content-Type': 'application/json' }, body);
  await expect('GitLab: the correct token is accepted (2xx)', ok2xx(g1), g1);
  await expect('GitLab: a wrong token is refused', refused(g2), g2);
  await expect('GitLab: no token is refused', refused(g3), g3);
  await openPipe(G); await makeTrigger(/^GitHub/);
  const ug = await urlOnPanel(); await expect('UI: the GitHub trigger URL ends in /github', /\/github$/.test(ug?.path || ''), (ug?.path || '').slice(-8));
  await makeTrigger(/^GitLab \(secret token\)/);
  const ul = await urlOnPanel(); await shot('4-ghgl-panel');
  await expect('UI: the GitLab trigger URL ends in /gitlab', /\/gitlab$/.test(ul?.path || ''), (ul?.path || '').slice(-8));
  await expect('GitHub and GitLab can be chosen as a Type in the UI', /\/github$/.test(ug?.path || '') && /\/gitlab$/.test(ul?.path || ''), 'UI created both', { defect: 'D1' });
});

await step(5, '0880 Custom webhook: authentication failures and methods', async () => {
  const H = { Authorization: `Bearer ${xTok}` };
  const before = await chatCount(`Webhook: ${X.name}`);
  const a = await hit(xUrl, 'POST', {}, '{"a":1}');
  const b = await hit(xUrl, 'POST', { Authorization: 'Bearer ' + 'wrong-secret-value' }, '{"a":1}');
  const g = await hit(xUrl, 'GET', H), p = await hit(xUrl, 'PUT', H, '{}'), d = await hit(xUrl, 'DELETE', H);
  await expect('POST without a token is refused', refused(a), a);
  await expect('POST with a wrong token is refused', refused(b), b);
  await expect('GET is not accepted', !ok2xx(g), g);
  await expect('PUT is not accepted', !ok2xx(p), p);
  await expect('DELETE is not accepted', !ok2xx(d), d);
  await wait(8000);
  await expect('no run chat was added by the rejected calls', (await chatCount(`Webhook: ${X.name}`)) === before, before);
});

await step(6, '0881 Custom webhook: valid call, raw body as the run input', async () => {
  const s1 = await hit(xUrl, 'POST', { 'X-Webhook-Token': xTok, 'Content-Type': 'application/json' }, '{"message": "webhook test input"}');
  await expect('X-Webhook-Token with the secret is accepted (2xx)', ok2xx(s1), s1, { defect: 'D2' });
  const s3 = await hit(xUrl, 'POST', { Authorization: `Bearer ${xTok}` }, '');
  const s4 = await hit(xUrl, 'POST', { Authorization: `Bearer ${xTok}`, 'Content-Type': 'application/json' }, JSON.stringify({ d: 'x'.repeat(12000) }));
  await expect('an empty body is accepted (2xx)', ok2xx(s3), s3);
  await expect('a 12 KB body is accepted (2xx)', ok2xx(s4), s4);
  await wait(25000);
  const s2 = await hit(xUrl, 'POST', { Authorization: `Bearer ${xTok}`, 'Content-Type': 'text/plain' }, `${MARK} say it back`);
  await expect('POST with the secret is accepted (2xx) at once', ok2xx(s2), s2);
  await wait(20000);
  await openRunChat('Webhook', X.name);
  const found = await waitText(new RegExp(MARK), 60000);
  await shot('6-runchat');
  await expect('the raw POST body is the run input: the reply repeats the marker', found, 'marker ' + (found ? 'found' : 'not found'), { defect: 'D4' });
});

await step(7, '0873 Run history: the webhook run shows a trigger notification', async () => {
  await openRunChat('Webhook', X.name);
  await shot('7-webhook-chat');
  await expect('the first message reads "[Webhook triggered: custom]" with the payload', await waitText(/\[Webhook triggered: custom\]/, 8000),
    'text not found; first message is empty', { defect: 'D3' });
});

await step(8, '0886/0884 Schedule modal: modes, validation, an automatic run', async () => {
  await openPipe(S);
  await page.locator('.react-flow__node[data-id="Answer"]').click({ force: true }); await wait(1200);
  await openTriggerMenu();
  await page.getByRole('option', { name: 'Schedule' }).click(); await wait(1000);
  await expect('a Schedule settings dialog opens with Cancel and Apply', await dlg().getByRole('button', { name: 'Apply' }).isVisible() && await dlg().getByRole('button', { name: 'Cancel' }).isVisible(), (await dlg().innerText()).slice(0, 60));
  await expect('Default mode is active with Preset and Minute/Hour/Day of month fields', /Minute/.test(await dlg().innerText()) && /Hour/.test(await dlg().innerText()), 'Default fields');
  await dlg().getByText('Advanced', { exact: true }).click(); await wait(500);
  const tb = dlg().getByRole('textbox').first();
  await expect('Advanced shows a cron text field pre-filled from the Default mode', (await tb.inputValue()).trim().split(/\s+/).length === 5, await tb.inputValue());
  await tb.fill(''); await wait(500);
  await expect('an empty cron blocks Apply with a "required" message', /required/i.test(await dlg().innerText()) && !(await dlg().getByRole('button', { name: 'Apply' }).isEnabled()), (await dlg().innerText()).slice(0, 80));
  await tb.fill('99 99 99 99 99'); await wait(500);
  await expect('an invalid cron blocks Apply with a message', /invalid/i.test(await dlg().innerText()) && !(await dlg().getByRole('button', { name: 'Apply' }).isEnabled()), (await dlg().innerText()).slice(0, 80));
  await shot('8-invalid');
  await tb.fill('*/1 * * * *'); await wait(500);
  await expect('a schedule that runs more often than every 5 minutes is refused', !(await dlg().getByRole('button', { name: 'Apply' }).isEnabled()) || /5 minutes/.test(await dlg().innerText()),
    'Apply enabled? ' + (await dlg().getByRole('button', { name: 'Apply' }).isEnabled()) + '; text: ' + (await dlg().innerText()).slice(0, 80), { defect: 'D5' });
  await tb.fill('*/5 * * * *'); await wait(500);
  await expect('the dialog has a Time zone field', /Time zone/.test(await dlg().innerText()), 'Time zone');
  await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(1200);
  await page.getByRole('button', { name: 'Save schedule' }).click(); await wait(2500);
  await expect('the Entrypoint node shows the configured schedule', /Schedule: \*\/5/.test(await nodeTrigger()), await nodeTrigger());
  const t0 = Date.now();
  const found = await poll(async () => { await openApp('chat', page.getByRole('button', { name: 'New chat' })); await wait(1500);
    return (await page.getByText(`Schedule: ${S.name}`, { exact: true }).count()) > 0; }, Boolean, 420000, 20000);
  await openRunChat('Schedule', S.name);
  const done = !!found && await poll(async () => (await page.locator('main').innerText()).length > 40, Boolean, 60000, 3000);
  await shot('8-sched-run');
  await expect('the scheduled run started without user input and completed', !!done, `waited ${Math.round((Date.now() - t0) / 1000)} s`);
});

await step(9, '0873/0872 The schedule run notification and the Information panel', async () => {
  await expect('the schedule run chat reads "[Scheduled execution triggered]"', await waitText(/\[Scheduled execution triggered\]/, 8000),
    'text not found; first message is empty', { defect: 'D3' });
  await openPipe(S);
  const info = (await page.locator('body').innerText()).split('INFORMATION')[1] || '';
  await shot('9-info');
  await expect('Information shows Trigger: Schedule', /Trigger:\s*Schedule/.test(info), info.slice(0, 120).replace(/\n+/g, ' | '));
  await expect('Information shows the Schedule cron', /Schedule:\s*\*\/5/.test(info), info.slice(0, 120).replace(/\n+/g, ' | '));
  await expect('Information shows the Last run', /Last run:/.test(info), info.slice(0, 160).replace(/\n+/g, ' | '));
  const tzv = await tzValue();
  await expect('the schedule shows its time zone (dev: the schedule card, "Every 5 minutes · Asia/Calcutta")', /Calcutta/.test(tzv), 'Time zone field: ' + tzv, { defect: 'D6' });
});

await step(10, '0885/0886/3231-3233 Change the cron, Cancel, reload; times and timezone', async () => {
  await openPipe(S);
  await page.locator('.react-flow__node[data-id="Answer"]').click({ force: true }); await wait(1200);
  await clickScheduleClock();
  await dlg().getByText('Advanced', { exact: true }).click(); await wait(400);
  await dlg().getByRole('textbox').first().fill('0 5 * * 2');
  await dlg().getByRole('button', { name: 'Cancel' }).click(); await wait(700);
  await expect('Cancel after a change keeps the previous cron', /Schedule: \*\/5/.test(await nodeTrigger()), await nodeTrigger());
  await clickScheduleClock();
  await dlg().getByRole('button', { name: 'Cancel' }).click(); await wait(700);
  await expect('Cancel without a change keeps the schedule', /Schedule: \*\/5/.test(await nodeTrigger()), await nodeTrigger());
  await clickScheduleClock();
  await dlg().getByText('Advanced', { exact: true }).click(); await wait(400);
  await dlg().getByRole('textbox').first().fill('30 9 * * 1'); await wait(400);
  await expect('the summary reads "At 09:30, only on Monday"', /09:30.*Monday/i.test(await dlg().innerText()), (await dlg().innerText()).slice(0, 60));
  await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(1000);
  await page.getByRole('button', { name: 'Save schedule' }).click(); await wait(2500);
  await openPipe(S);
  const info = (await page.locator('body').innerText()).split('INFORMATION')[1] || '';
  await shot('10-reload');
  await expect('after a reload the cron 30 9 * * 1 is still set', /30 9 \* \* 1/.test(info), info.slice(0, 120).replace(/\n+/g, ' | '));
  const tz2 = await tzValue(); const rd = await api('GET', `/pipeline_schedules/prompt_lib/${PID}/${verOf(S, S.name)}`);
  await expect('the schedule keeps the browser timezone (Asia/Calcutta) and runs at 09:30 local', /Calcutta/.test(tz2) && rd.json?.timezone === 'Asia/Calcutta' && rd.json?.cron === '30 9 * * 1',
    `Time zone field: ${tz2}; read: ${rd.json?.cron} ${rd.json?.timezone} next ${rd.json?.next_run}`, { defect: 'D6' });
  info_('3231/3232/3233 second-viewer part not run: one account, one timezone (PARTLY RUN)');
  const m = (await page.locator('body').innerText()).match(/Last run:\s*([^\n]+)/);
  await expect('Information and the schedule card show a last-run time in the local timezone', !!m, m ? m[1] : 'none');
});

await step(11, 'Cleanup: stop the schedule so it creates no more runs', async () => {
  const v = verOf(S, S.name);
  const r = await api('DELETE', `/pipeline_schedules/prompt_lib/${PID}/${v}`);
  info('schedule removed (HTTP ' + r.status + ')', r.status);
});
function info_(t) { info(t, t); }
