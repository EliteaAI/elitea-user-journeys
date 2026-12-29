// Repro harness core for the NEW app (elitea-platform web). Adapted from local/smoke-test-with-evidence.
// run.sh wraps each spec as
//   async page => { const ENV = {...}; <specs/lib/_helpers.js> <specs/lib/_ng.js> try { <specs/jN-*.js> } catch (e) { return crash(e) } }
// run-code has no require/fs: evidence leaves through the returned JSON, the video and the screenshots.
// UI-only verdicts: expect() takes what the page SHOWS (text, a control, a row). api() seeds fixtures and reads ids or
// root-cause data; it never decides an expect().
const { BASE, PID, J, OUT, RUN } = ENV;
const checks = [], steps = [], fixtures = {};
let curStepObj = null;
let curStep = null;
const wait = ms => page.waitForTimeout(ms);
const stamp = () => new Date().toISOString().slice(11, 19).replace(/:/g, '');
const allOk = () => checks.every(c => c.ok) && steps.every(s => s.ok);
// Fresh fixture names per run, so a re-run never starts from a state an earlier run (or a human) left behind.
const fresh = name => `${name}-${RUN}`;

// ---- video overlays ---------------------------------------------------------------------------
// Yellow caption = the step being done; green/red toast = an expectation's result; white panel = extra data (ids, API).
async function caption(text, ms = 1800) {
  await page.evaluate(t => {
    let d = document.getElementById('qa-caption');
    if (!d) { d = document.createElement('div'); d.id = 'qa-caption'; document.body.appendChild(d); }
    d.style.cssText = 'position:fixed;left:50%;top:6px;transform:translateX(-50%);z-index:2147483647;background:#ffd400;' +
      'color:#000;font:600 16px/1.35 sans-serif;padding:7px 14px;border-radius:6px;max-width:1150px;text-align:center;' +
      'box-shadow:0 2px 12px rgba(0,0,0,.6);pointer-events:none';
    d.textContent = t;
  }, text).catch(() => {});
  await wait(ms);
}
async function toast(text, ok, ms = 1400) {
  await page.evaluate(([t, ok]) => {
    const d = document.createElement('div'); d.className = 'qa-toast';
    d.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483647;' +
      `background:${ok ? '#0a7d32' : '#c62828'};color:#fff;font:600 15px/1.35 sans-serif;padding:8px 16px;` +
      'border-radius:18px;max-width:1100px;box-shadow:0 2px 12px rgba(0,0,0,.6);pointer-events:none';
    d.textContent = t; document.body.appendChild(d);
  }, [text, ok]).catch(() => {});
  await wait(ms);
  await page.evaluate(() => document.querySelectorAll('.qa-toast').forEach(e => e.remove())).catch(() => {});
}
async function note(title, obj, ms = 3000) {
  await page.evaluate(([t, body]) => {
    let d = document.getElementById('qa-note');
    if (!d) { d = document.createElement('div'); d.id = 'qa-note'; document.body.appendChild(d); }
    d.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483646;width:520px;max-height:380px;overflow:hidden;' +
      'background:#fff;color:#111;border:3px solid #555;border-radius:6px;padding:10px;font:12px/1.4 monospace;' +
      'white-space:pre-wrap;box-shadow:0 2px 14px rgba(0,0,0,.6);pointer-events:none';
    d.textContent = `${t}\n\n${body}`;
  }, [title, typeof obj === 'string' ? obj : JSON.stringify(obj, null, 1)]).catch(() => {});
  await wait(ms);
  await page.evaluate(() => document.getElementById('qa-note')?.remove()).catch(() => {});
}

// ---- steps, expectations, screenshots ---------------------------------------------------------
// step(n, title, fn): n = the step number in JOURNEYS.md (0 = setup). Captions the video, runs fn, then saves
// evidence/<J>-<n>.png. An exception aborts the spec (later steps depend on it) and saves <J>-<n>-error.png.
// Error kind of a thrown step (run.sh/verdict.py decide DRIFT from it): 'locator' = a control could not be found or
// used, 'nav' = a page/route did not open, 'crash' = anything else. A failed expect() never throws, so it is no kind.
const errKind = msg => /openApp\(|\b404\b|Not Found/.test(msg) ? 'nav'
  : /TimeoutError|Timeout \d+ms exceeded|waiting for (get_?[Bb]y|locator)|strict mode violation|resolved to \d+ elements|element is not (visible|attached|enabled)|not ready after|no element for loc\(/.test(msg) ? 'locator' : 'crash';
async function step(n, title, fn) {
  // run.sh heal-dump <N> <step>: replay the spec up to the failing step, dump that screen, stop (no evidence written)
  if (ENV.UPTO != null && parseFloat(String(n)) >= ENV.UPTO) {
    await dismiss().catch(() => {});
    checks.push({ step: String(n), name: `heal dump before step ${n}: ${title}`, ok: true, info: true,
                  observed: await dumpUi(ENV.SCOPE || 'body', 400), url: page.url() });
    throw new Error('HEAL_STOP');
  }
  const s = { n: String(n), title, ok: true, at: stamp() }; steps.push(s); curStep = s.n; curStepObj = s;
  const t0 = Date.now();
  await caption(`${J.toUpperCase()} · step ${n}: ${title}`);
  try { await fn(); }
  catch (e) {
    s.ok = false; s.error = String(e.message || e).split('\n')[0].slice(0, 300); s.kind = errKind(String(e.message || e));
    s.shot = await shot(`${n}-error`); s.ms = Date.now() - t0;
    throw e;
  }
  s.ok = checks.filter(c => c.step === s.n).every(c => c.ok);
  s.shot = await shot(String(n)); s.ms = Date.now() - t0;
}
// expect(name, ok, observed, { defect: 'D1' }): one expected result from JOURNEYS.md, observed in the UI.
// Tag a check with the known defect it asserts: the run then reports KNOWN while the defect reproduces, and
// "D1 not reproduced" once it's fixed.
async function expect(name, ok, observed, opt = {}) {
  const c = { step: curStep, name, ok: !!ok, observed: typeof observed === 'string' ? observed.slice(0, 600) : observed };
  if (opt.defect) c.defect = opt.defect;
  checks.push(c);
  await toast(`${c.ok ? '✔' : '✘'} ${name}${!c.ok && opt.defect ? ` (known ${opt.defect})` : ''}`, c.ok);
  return c.ok;
}
// loc('key', ...args): resolve a locator from the spec's `const L = { key: (...args) => page.getBy…() }` map and record
// which keys each step used (evidence/<J>.json steps[].loc). Healing (heal-journey-spec) may change only L entries
// and navigation lines; checks are fingerprinted (run.sh approve/guard), so a repair can never change what is checked.
function loc(key, ...args) {
  const map = typeof L === 'object' && L ? L : {};
  if (!(key in map)) throw new Error(`no element for loc('${key}'): not in the spec's L map`);
  if (curStepObj) { curStepObj.loc = curStepObj.loc || []; if (!curStepObj.loc.includes(key)) curStepObj.loc.push(key); }
  return map[key](...args);
}
const info = (name, observed) => checks.push({ step: curStep, name, ok: true, info: true, observed });
// Screenshot to evidence/<J>-<name>.png (viewport, or one element with a locator). Returns the relative path.
async function shot(name, locator) {
  const path = `${OUT}/evidence/${J}-${name}.png`;
  await (locator ? locator.screenshot({ path, timeout: 10000 }) : page.screenshot({ path, timeout: 15000 })).catch(() => {});
  return `evidence/${J}-${name}.png`;
}

// ---- API (fixtures and ids only) --------------------------------------------------------------
// fetch() inside the logged-in page, so the session cookie authenticates; no token exists anywhere.
// path is relative to /api/v2 and starts with '/', e.g. `/elitea_core/skills/prompt_lib/${PID}`.
async function api(method, path, body) {
  if (!page.url().startsWith(BASE)) await page.goto(`${BASE}/`,   /* base URL: it redirects to /app/; a bare /app answers 404 */ { timeout: 60000 }).catch(() => {});
  let r;
  try {
    r = await page.evaluate(async ([m, p, b]) => {
      const res = await fetch('/api/v2' + p, { method: m, headers: b ? { 'Content-Type': 'application/json' } : {}, body: b ? JSON.stringify(b) : undefined });
      return { status: res.status, text: await res.text() };
    }, [method, path, body ?? null]);
  } catch (e) { throw new Error(`ENV_OUTAGE: ${method} ${path}: ${String(e.message || e).slice(0, 200)}`); }
  if ([502, 503, 504].includes(r.status)) throw new Error(`ENV_OUTAGE: ${method} ${path} -> HTTP ${r.status}`);
  if (r.status === 401) throw new Error(`NEEDS_LOGIN: ${method} ${path} -> 401 (ask the user to log in)`);
  let json; try { json = JSON.parse(r.text); } catch { json = r.text.slice(0, 500); }
  return { status: r.status, json };
}
// fixture(kind, { list, create, body }): find by body.name in the list response (items|rows), else POST create.
// Use fresh('qa5-x') as the name for anything the journey changes; a fixed name only for read-only fixtures.
async function fixture(kind, { list, create, body }) {
  let row;
  if (list) {
    const l = await api('GET', list);
    row = (l.json?.items || l.json?.rows || []).find(r => r.name === body.name);
  }
  if (!row) {
    const c = await api('POST', create, body);
    if (c.status >= 300) throw new Error(`fixture ${kind} ${body.name}: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
    row = c.json;
  }
  fixtures[body.name] = { kind, id: String(row.id), versions: (row.versions || []).map(v => ({ name: v.name, id: String(v.id) })) };
  return row;
}

// ---- watchers (whole spec) --------------------------------------------------------------------
// serverErrors: /api/ responses >= 500 (500 = product, 502-504 = env). reqFailed: network failures. A spec that needs
// more sets, at its top: OPTS.watch = [{ name, method, rx }] (requests to count, e.g. "no DELETE is sent") and/or
// OPTS.forbid = /text that must never appear/.
const OPTS = { watch: [], forbid: null };
const serverErrors = [], reqFailed = [], pageErrors = [], watched = {};
const onResponse = r => { if (r.status() >= 500 && r.url().includes('/api/')) serverErrors.push({ at: stamp(), status: r.status(), url: r.url().replace(BASE, '').slice(0, 160) }); };
const onFailed = r => { const f = r.failure()?.errorText || ''; if (!/ERR_ABORTED/.test(f) && r.url().startsWith(BASE)) reqFailed.push({ at: stamp(), err: f, url: r.url().replace(BASE, '').slice(0, 160) }); };
const onRequest = req => {
  for (const w of OPTS.watch) {
    if ((!w.method || req.method() === w.method) && w.rx.test(req.url())) (watched[w.name] ||= []).push(req.url().replace(BASE, ''));
  }
};
const onPageError = e => pageErrors.push(String(e.message || e).slice(0, 200));
page.on('response', onResponse); page.on('requestfailed', onFailed); page.on('request', onRequest); page.on('pageerror', onPageError);
const watchedCount = name => (watched[name] || []).length;
const seenForbidden = [];
const forbidTimer = setInterval(async () => {
  if (!OPTS.forbid) return;
  try { if (await pageText(OPTS.forbid) > 0 && !seenForbidden.length) seenForbidden.push({ at: stamp(), url: page.url() }); } catch {}
}, 500);
function stopWatch() {
  clearInterval(forbidTimer);
  page.off('response', onResponse); page.off('requestfailed', onFailed); page.off('request', onRequest); page.off('pageerror', onPageError);
}

// ---- navigation -------------------------------------------------------------------------------
// page.goto = full reload. Use it to START a step from a deep link; within a journey, click like a user does.
const OUTAGE_TEXT = /under maintenance|maintenance mode|Bad Gateway|Service Unavailable|Gateway Time-?out/i;
async function assertEnvUp(where) {
  const t = await page.evaluate(() => document.body?.innerText?.slice(0, 2000) || '').catch(() => '');
  if (OUTAGE_TEXT.test(t)) throw new Error(`ENV_OUTAGE: ${where}: "${t.match(OUTAGE_TEXT)[0]}" page`);
  if (/\/(login|signin|auth)|keycloak/.test(page.url())) throw new Error(`NEEDS_LOGIN: ${where}: redirected to ${page.url().slice(0, 80)}`);
}
async function dismiss() {
  for (const loc of [page.getByRole('button', { name: 'Got it', exact: true }), page.locator('button[aria-label="close"]')]) {
    try { if (await loc.first().isVisible()) await loc.first().click({ timeout: 1500 }); } catch {}
  }
}
// Start a step from a clean screen: close an open dropdown/menu/dialog (Escape), then the notices dismiss() knows, and
// the tips/new-model popups by role, never by coordinates. Opt-in: call it first when a leftover popup blocked clicks.
// It only presses buttons named Got it / Dismiss / Skip / Not now / Maybe later, never Close/Cancel/Delete/OK of a real dialog.
async function resetUi() {
  await page.keyboard.press('Escape').catch(() => {});
  await dismiss();
  for (const name of [/^(got it|dismiss|skip|not now|maybe later)$/i]) {
    for (const d of await page.getByRole('dialog').all().catch(() => [])) {
      try { const b = d.getByRole('button', { name }).first(); if (await b.isVisible()) await b.click({ timeout: 1500 }); } catch {}
    }
  }
}
// The new app keeps the selected project in storage (el.project.id), not in the URL.
async function ensureProject() {
  if (!page.url().startsWith(BASE)) await page.goto(`${BASE}/`,   /* base URL: it redirects to /app/; a bare /app answers 404 */ { timeout: 60000 });
  const cur = await page.evaluate(() => sessionStorage.getItem('el.project.id') || localStorage.getItem('el.project.id')).catch(() => null);
  if (cur === String(PID)) return;
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) { s.setItem('el.project.id', id); if (!s.getItem('el.project.name')) s.setItem('el.project.name', `Project ${id}`); } }, String(PID));
  info('project switched in storage', { from: cur, to: String(PID) });
}
// openApp('skills/all/12', ready): ready = a locator or an async function; waits for it, dismisses notices.
async function openApp(route, ready, timeout = 60000) {
  await ensureProject();
  let resp;
  try { resp = await page.goto(`${BASE}/app/${route.replace(/^\//, '')}`, { timeout }); }
  catch (e) { throw new Error(`ENV_OUTAGE: goto ${route}: ${String(e.message || e).slice(0, 200)}`); }
  if (resp && resp.status() >= 502) throw new Error(`ENV_OUTAGE: goto ${route} -> HTTP ${resp.status()}`);
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    await assertEnvUp(route);
    await dismiss();
    const ok = !ready ? true : typeof ready === 'function' ? await ready().catch(() => false) : await ready.first().isVisible().catch(() => false);
    if (ok) { await wait(1000); await dismiss(); return; }
    await wait(1000);
  }
  throw new Error(`openApp(${route}): page not ready after ${timeout} ms`);
}

// ---- waiting and reading the page -------------------------------------------------------------
// poll(fn, pred): calls fn until pred(value); returns the last value (check it, don't assume success).
async function poll(fn, pred = Boolean, timeout = 60000, every = 800) {
  const t0 = Date.now(); let v;
  while (Date.now() - t0 < timeout) { v = await fn(); if (pred(v)) return v; await wait(every); }
  return v;
}
// Visible text nodes matching rx, ignoring the QA overlays (captions and toasts quote expected texts).
const pageText = re => page.evaluate(src => {
  const rx = new RegExp(src);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n = 0;
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (el && !el.closest('#qa-caption, #qa-note, .qa-toast') && el.offsetParent !== null && rx.test(walk.currentNode.textContent)) n++;
  }
  return n;
}, re.source);
const waitText = (rx, timeout = 60000) => poll(() => pageText(rx), n => n > 0, timeout).then(n => n > 0);
// dumpUi(scope): visible elements as "tag | testid | role | aria-label | text". For specs/diag-*.js, to find locators.
const dumpUi = (scope = 'body', max = 250) => page.evaluate(([sel, max]) => {
  const root = document.querySelector(sel) || document.body, out = [];
  for (const el of root.querySelectorAll('[data-testid], [role], [aria-label], button, a, input, textarea')) {
    if (el.closest('#qa-caption, #qa-note, .qa-toast') || el.offsetParent === null) continue;
    const t = (el.innerText || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    out.push([el.tagName.toLowerCase(), el.dataset.testid || '', el.getAttribute('role') || '', el.getAttribute('aria-label') || '', t].join(' | '));
    if (out.length >= max) break;
  }
  return out;
}, [scope, max]);

// ---- result -----------------------------------------------------------------------------------
function finish(extra = {}) {
  stopWatch();
  if (OPTS.forbid && seenForbidden.length) checks.push({ step: curStep, name: 'forbidden text never shown', ok: false, observed: seenForbidden });
  const defects = {};
  for (const c of checks.filter(c => c.defect)) defects[c.defect] = defects[c.defect] === 'reproduced' || !c.ok ? 'reproduced' : 'not reproduced';
  const hard = serverErrors.filter(e => e.status >= 502);
  return JSON.stringify({ spec: J, run: RUN, base: BASE, project: String(PID), ok: allOk(), steps, checks, defects, fixtures,
    watched, server_errors: serverErrors, req_failed: reqFailed.slice(0, 10), page_errors: pageErrors.slice(0, 10),
    env_suspect: !allOk() && (hard.length > 0 || reqFailed.length > 3), ...extra });
}
function crash(e) {
  const msg = String(e && (e.stack || e.message) || e).slice(0, 1500);
  checks.push({ step: curStep, name: 'spec ran to the end (no exception)', ok: false, observed: msg.split('\n')[0] });
  return JSON.stringify({ ...JSON.parse(finish()), error: msg });
}
