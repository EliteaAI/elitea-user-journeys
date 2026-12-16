// UJ-MCP-009 — Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length · journey doc journeys/mcp/UJ-MCP-009-configure-remote-mcp-fully.md · run: ./run.sh UJ-MCP-009
// SPEC j2-configure-remote-mcp-fully — Configure a Remote MCP fully: secret, headers, SSL, caching, timeout, TTL, max tool description length
// Journey:  JOURNEYS.md J2 (UJ-MCP-009) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj2 ./run.sh 2
// Needs:    reachable no-auth MCP URL (Context7 https://mcp.context7.com/mcp); a project secret picker (git_secret exists)
// Fixtures: the journey creates its own MCP in the UI: QA5-J2-full-<stamp> (left behind)
// Known:    D3 create form shows empty/unchecked defaults, unchecked SSL saved as true · D4 description not saved · D5 client secret not saved · D6 Discard button is called Cancel · D7 Raw Json keeps edit after Discard · D8 no CREATE heading in secret dropdown · D1 max tool description length field missing (3186, 3188) · D2 no info tooltips on Timeout / Cache TTL (1956, 1957)
// TMS:      ELITEA-1922 (steps 1,2,3) · 1948 (4) · 1956 (5) · 1957 (6) · 3188 (7) · 3186 (8) · 0726 (9)
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json
// Expected = what dev.elitea.ai does (source of truth), see old/j2-*.png.

cleanShots();
const URL_OK = 'https://mcp.context7.com/mcp';
let nameFull;
var L = {
  remoteCard: () => page.getByRole('button', { name: 'Remote MCP' }),
  name: () => page.getByLabel('Toolkit Name', { exact: false }).first(),
  desc: () => page.getByLabel('Description', { exact: false }).first(),
  url: () => page.getByLabel(/^URL/i).first(),
  clientId: () => page.getByLabel(/Client Id/i).first(),
  scopes: () => page.getByLabel('Scopes', { exact: false }).first(),
  timeout: () => page.getByLabel('Timeout', { exact: false }).first(),
  ttl: () => page.getByLabel('Cache TTL', { exact: false }).first(),
  caching: () => page.getByLabel('Enable Caching'),
  ssl: () => page.getByLabel(/Ssl Verify|Verify TLS/i),
  maxLen: () => page.getByLabel(/Max(imum)? Tool Description Length/i),
  maxLenText: () => page.locator('main label').filter({ hasText: /Max(imum)? Tool Description Length/i }),
  secretInput: () => page.locator('input[type=password]').first(),
  secretBtn: () => page.getByRole('button', { name: 'Secret', exact: true }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  discard: () => page.getByRole('button', { name: /^(Discard|Cancel)$/ }).first(),
  discardNamed: () => page.getByRole('button', { name: 'Discard', exact: true }),
  dlgDiscard: () => page.getByRole('dialog').getByRole('button', { name: 'Discard' }),
  rawBtn: () => page.getByRole('button', { name: /Raw Json|Raw JSON view/i }).first(),
  formBtn: () => page.getByRole('button', { name: /^Form$|Form view/i }).first(),
  cm: () => page.locator('.cm-content'),
  tooltip: () => page.locator('[role=tooltip]'),
  listHeading: () => page.getByRole('heading', { name: 'MCPs', exact: true }),
};
const pageUrl = () => page.url().replace(BASE, '');
const openRemoteForm = async () => {
  await openApp('mcps/create', loc('remoteCard'));
  await loc('remoteCard').click();
  await loc('name').waitFor({ timeout: 30000 });
  await wait(800);
};
const readRaw = async () => {
  await loc('rawBtn').click(); await wait(1200);
  const t = await loc('cm').last().innerText();
  try { return JSON.parse(t.replace(/\n+/g, ' ')); } catch (e) { return { _unparsed: t.slice(0, 300) }; }
};
const toForm = async () => { await loc('formBtn').click(); await wait(1000); };
const tipOf = async (label) => {
  const lab = page.locator('label', { hasText: label }).first();
  const ic = lab.locator('svg').first();
  if (!(await ic.count())) return null;
  await ic.hover(); await wait(700);
  const t = (await loc('tooltip').allInnerTexts()).join('|');
  await page.mouse.move(2, 2); await wait(300);
  return t;
};
const reloadDetail = async () => { await page.reload(); await loc('name').waitFor({ timeout: 40000 }); await wait(1500); };
const saveNow = async () => { await loc('save').click(); await wait(3000); };

await step(0, 'Fix fixture name', async () => {
  nameFull = fresh('QA5-J2-full');
  await note('name', { nameFull });
});

await step(1, 'Open the Remote MCP form: defaults of caching, SSL, timeout, TTL, max length (1922, 3188)', async () => {
  await openRemoteForm();
  await expect('Enable Caching is checked by default', await loc('caching').isChecked(), 'checked=' + await loc('caching').isChecked(), { defect: 'D3' });
  await expect('SSL / TLS verify is checked by default', await loc('ssl').isChecked(), 'checked=' + await loc('ssl').isChecked(), { defect: 'D3' });
  const to = await loc('timeout').inputValue(), tt = await loc('ttl').inputValue();
  await expect('Timeout defaults to 300', to === '300', 'timeout="' + to + '"', { defect: 'D3' });
  await expect('Cache TTL defaults to 300', tt === '300', 'ttl="' + tt + '"', { defect: 'D3' });
  const has = await loc('maxLenText').count();
  await expect('"Maximum tool description length" field exists on the form (3188)', has > 0, 'matches=' + has, { defect: 'D1' });
});

await step(2, 'Fill every field and Save (1922)', async () => {
  await loc('name').fill(nameFull);
  await loc('desc').fill('Full configuration test MCP');
  await loc('url').fill(URL_OK);
  await loc('cm').first().click(); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.type('{"X-Test":"qa5"}');
  await loc('clientId').fill('test_client_id');
  await loc('secretInput').fill('test_secret_value');
  await loc('scopes').fill('read,write');
  await loc('timeout').fill('600');
  await loc('ttl').fill('120');
  if (await loc('ssl').isChecked()) await loc('ssl').uncheck();
  if (await loc('maxLen').count()) await loc('maxLen').fill('300');
  await expect('SSL / TLS verify can be unchecked', !(await loc('ssl').isChecked()), 'checked=' + await loc('ssl').isChecked());
  await saveNow();
  await expect('the MCP is created and its detail page opens', /\/mcps\/all\/\d+/.test(pageUrl()), pageUrl());
  await expect('the detail page shows the name', (await page.locator('main').innerText()).includes(nameFull), nameFull);
});

await step(3, 'Raw Json holds every configured value (1922 step 15)', async () => {
  const j = await readRaw(); const s = j.settings || {};
  await note('raw', j);
  await expect('raw: name', j.name === nameFull, String(j.name));
  await expect('raw: description', j.description === 'Full configuration test MCP', String(j.description), { defect: 'D4' });
  await expect('raw: url', s.url === URL_OK, String(s.url));
  await expect('raw: timeout 600', String(s.timeout) === '600', String(s.timeout));
  await expect('raw: cache_ttl 120', String(s.cache_ttl) === '120', String(s.cache_ttl));
  await expect('raw: ssl_verify false', s.ssl_verify === false, String(s.ssl_verify), { defect: 'D3' });
  await expect('raw: enable_caching true', s.enable_caching === true, String(s.enable_caching));
  await expect('raw: headers X-Test', s.headers && s.headers['X-Test'] === 'qa5', JSON.stringify(s.headers));
  await expect('raw: client_id and scopes', s.client_id === 'test_client_id' && Array.isArray(s.scopes) && s.scopes.length === 2, `${s.client_id} ${JSON.stringify(s.scopes)}`);
  await expect('raw: client secret is stored as a secret reference, not plain text', /\{\{secret\./.test(String(s.client_secret)), String(s.client_secret), { defect: 'D5' });
  await expect('raw: max_tool_description_length 300', String(s.max_tool_description_length) === '300', String(s.max_tool_description_length), { defect: 'D1' });
  await toForm();
});

await step(4, 'Raw Json edit shows in Form; Discard reverts both (1948)', async () => {
  await loc('rawBtn').click(); await wait(1000);
  await loc('cm').last().getByText(nameFull).click();
  await page.keyboard.press('End'); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft');
  await page.keyboard.type('-EDITED'); await wait(600);
  await toForm();
  await expect('Form shows the name edited in Raw Json', (await loc('name').inputValue()).includes('EDITED'), await loc('name').inputValue());
  await loc('rawBtn').click(); await wait(1000);
  await expect('Raw Json keeps the unsaved edit', (await loc('cm').last().innerText()).includes('EDITED'), 'raw');
  await expect('the unsaved-changes button is called "Discard" (dev)', await loc('discardNamed').count() > 0, 'Discard buttons=' + await loc('discardNamed').count(), { defect: 'D6' });
  await loc('discard').click(); await wait(600);
  if (await page.getByRole('dialog').count()) { await loc('dlgDiscard').click(); await wait(1500); }
  await expect('after Discard Raw Json is back to the saved value', !(await loc('cm').last().innerText()).includes('EDITED'), 'raw', { defect: 'D7' });
  await toForm();
  await expect('after Discard Form is back to the saved value', !(await loc('name').inputValue()).includes('EDITED'), await loc('name').inputValue());
});

await step(5, 'Timeout: tooltip, 60, Save, reload, Raw Json, restore 300 (1956)', async () => {
  const tip = await tipOf('Timeout');
  await expect('an info tooltip sits next to Timeout', !!tip, 'tooltip=' + tip, { defect: 'D2' });
  await loc('timeout').fill('60'); await saveNow();
  await reloadDetail();
  await expect('Timeout shows 60 after reload', (await loc('timeout').inputValue()) === '60', await loc('timeout').inputValue());
  const j = await readRaw();
  await expect('Raw Json has timeout 60', String((j.settings || {}).timeout) === '60', String((j.settings || {}).timeout));
  await toForm();
  await loc('timeout').fill('300'); await saveNow(); await reloadDetail();
  await expect('Timeout restored to 300', (await loc('timeout').inputValue()) === '300', await loc('timeout').inputValue());
});

await step(6, 'Cache TTL: tooltip, 600, Save, reload, Raw Json (1957)', async () => {
  const tip = await tipOf('Cache TTL');
  await expect('an info tooltip sits next to Cache TTL', !!tip, 'tooltip=' + tip, { defect: 'D2' });
  await loc('ttl').fill('600'); await saveNow(); await reloadDetail();
  await expect('Cache TTL shows 600 after reload', (await loc('ttl').inputValue()) === '600', await loc('ttl').inputValue());
  const j = await readRaw();
  await expect('Raw Json has cache_ttl 600', String((j.settings || {}).cache_ttl) === '600', String((j.settings || {}).cache_ttl));
  await toForm();
});

await step(7, 'Max tool description length: field, tooltip, 300 saved and kept after reload (3188)', async () => {
  const n = await loc('maxLenText').count();
  await expect('the field exists in the configuration', n > 0, 'matches=' + n, { defect: 'D1' });
  if (n && await loc('maxLen').count()) {
    const tip = await tipOf('Tool Description Length');
    await expect('its tooltip describes the field', !!tip && /description/i.test(tip), 'tooltip=' + tip, { defect: 'D1' });
    await loc('maxLen').fill('300'); await saveNow(); await reloadDetail();
    await expect('300 is still shown after reload', (await loc('maxLen').inputValue()) === '300', await loc('maxLen').inputValue(), { defect: 'D1' });
  } else {
    await expect('300 is still shown after reload', false, 'no field to fill', { defect: 'D1' });
  }
});

await step(8, 'Negative max tool description length is rejected (3186)', async () => {
  const ok = await loc('maxLen').count();
  await expect('the field exists, so a negative value can be tried', ok > 0, 'matches=' + ok, { defect: 'D1' });
  if (ok) {
    await loc('maxLen').fill('-1'); await loc('save').click(); await wait(2500);
    const t = await page.locator('main').innerText();
    await expect('Save is blocked with a message (Value must be at least 0)', /at least 0|must be/i.test(t), t.slice(-200), { defect: 'D1' });
  } else {
    await expect('Save is blocked with a message (Value must be at least 0)', false, 'no field', { defect: 'D1' });
  }
});

await step(9, 'Client Secret dropdown: New Private Secret opens Settings > Secrets in a new tab (0726)', async () => {
  await openRemoteForm();
  await loc('secretBtn').click(); await wait(700);
  await page.getByRole('combobox').last().click(); await wait(1200);
  const t = (await page.locator('[role=listbox],.MuiAutocomplete-popper,.MuiPopover-paper').allInnerTexts()).join(' ');
  await expect('dropdown has a "New Private Secret" option', /New (Private|Project) Secret/.test(t), t.slice(0, 200));
  await expect('dropdown has a SAVED SECRETS section listing secrets', /saved secrets/i.test(t) && /git_secret/.test(t), t.slice(0, 200));
  await expect('dropdown has a CREATE section heading', /\bCREATE\b/.test(t), t.slice(0, 200), { defect: 'D8' });
  const tabP = page.context().waitForEvent('page', { timeout: 8000 }).catch(() => null);
  await page.getByText(/New (Private|Project) Secret/).first().click();
  const np = await tabP;
  const u = np ? (await np.waitForLoadState().catch(() => {}), np.url()) : 'no new tab';
  if (np) await np.close();
  await expect('a new tab opens Settings > Secrets with ?createSecret=1', /secrets\?createSecret=1/.test(u), u);
  await expect('the MCP form tab stays on the create form', /\/mcps\/create/.test(pageUrl()), pageUrl());
});
