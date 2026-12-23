// UJ-MCP-003 — Edit a saved Remote MCP and save or discard the changes · journey doc journeys/mcp/UJ-MCP-003-edit-remote-mcp.md · run: ./run.sh UJ-MCP-003
// SPEC j3-edit-remote-mcp — Edit a saved Remote MCP: name, URL, raw JSON, headers, secret, toggles; save or discard
// Journey:  JOURNEYS.md J3 (UJ-MCP-003) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj3 ./run.sh 3
// Needs:    reachable no-auth MCP URL (Context7 https://mcp.context7.com/mcp); secret `git_secret` in the project
// Fixtures: step 0 creates one Remote MCP over the API (QA5-J3-edit-<stamp>); every edit is a UI click.
// Known:    #3951 (step 3: Raw Json has no "description" key)
// TMS:      ELITEA-1925 (step 1) · 1926 (2) · 1927 (3) · 1928 (4) · 1929 (5) · 1930 (6) · 1931 (7) · 1932 (8)
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json
// Expected = what dev.elitea.ai does (source of truth), see old/j3-*.png.

cleanShots();
const URL_OK = 'https://mcp.context7.com/mcp';
const URL_NEW = 'https://new-mcp-server.example.com/sse';
let NAME, mcp, mcpId;
var L = {
  name: () => page.getByRole('textbox', { name: 'Toolkit Name' }).first(),
  desc: () => page.getByRole('textbox', { name: 'Description', exact: true }).first(),
  url: () => page.getByRole('textbox', { name: 'URL', exact: true }).first(),
  save: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('toolkit-detail-save-button')).first(),
  discard: () => page.getByRole('button', { name: /^(Discard|Cancel)$/ }).first(),
  dlg: () => page.getByRole('dialog'),
  dlgDiscard: () => page.getByRole('dialog').getByRole('button', { name: 'Discard' }),
  formBtn: () => page.getByRole('button', { name: /^Form( view)?$/ }).first(),
  rawBtn: () => page.getByRole('button', { name: /^Raw Json( view)?$/i }).first(),
  cm: () => page.locator('.cm-content'),
  caching: () => page.getByRole('checkbox', { name: /Enable Caching/ }),
  ssl: () => page.getByRole('checkbox', { name: /(Ssl Verify|Verify TLS)/ }),
  secretBtn: () => page.getByRole('button', { name: 'Secret', exact: true }),
  passwordBtn: () => page.getByRole('button', { name: 'Password', exact: true }),
  card: n => page.getByRole('button', { name: n, exact: true }).first(),
};
const pageUrl = () => page.url().replace(BASE, '');
const openMcp = async () => { await openApp('mcps/all/' + mcpId, loc('name')); await wait(1500); };
const rawText = async () => { await loc('rawBtn').click(); await loc('cm').first().waitFor({ timeout: 15000 }); await wait(800); return (await loc('cm').allInnerTexts()).join(' ').replace(/\s+/g, ' '); };
const setEditor = async (ed, text) => { await ed.click(); await page.keyboard.press('Control+A'); await page.keyboard.insertText(text); await wait(600); };
const typeInto = async (f, v) => { await f.click(); await page.keyboard.press('Control+A'); await page.keyboard.type(v, { delay: 15 }); await wait(500); };
const saveAndWait = async () => { await loc('save').click(); await poll(() => loc('save').isDisabled(), Boolean, 15000).catch(() => {}); await wait(1500); };

await step(0, 'Seed one Remote MCP (API)', async () => {
  NAME = fresh('QA5-J3-edit');
  mcp = await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: NAME, description: 'QA5 J3 original description',
      settings: { url: URL_OK, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] } } });
  mcpId = String(mcp.id);
  await note('fixtures', fixtures);
});

await step(1, 'Change the name, save, see it in header, list and after reload (1925)', async () => {
  await openMcp();
  await typeInto(loc('name'), NAME + '-r');
  await expect('Save and Discard/Cancel are enabled after the edit', await loc('save').isEnabled() && await loc('discard').isEnabled(), `save=${await loc('save').isEnabled()} discard=${await loc('discard').isEnabled()}`);
  await saveAndWait();
  await expect('the header shows the new name', (await page.locator('h1').allInnerTexts()).join('|').includes(NAME + '-r'), (await page.locator('h1').allInnerTexts()).join('|'));
  await openApp('mcps', page.getByRole('heading', { name: 'MCPs', exact: true })); await wait(2500);
  await expect('the list shows the new name', await loc('card', NAME + '-r').isVisible().catch(() => false), NAME + '-r');
  await openMcp();
  await expect('the new name persists after reload', (await loc('name').inputValue()) === NAME + '-r', await loc('name').inputValue());
  await typeInto(loc('name'), NAME); await saveAndWait();
});

await step(2, 'Change the URL, save, reload, see it in the form and in Raw Json (1926)', async () => {
  await openMcp();
  await typeInto(loc('url'), URL_NEW);
  await expect('Save is enabled after the URL edit', await loc('save').isEnabled(), 'enabled');
  await saveAndWait();
  await openMcp();
  await expect('the new URL persists after reload', (await loc('url').inputValue()) === URL_NEW, await loc('url').inputValue());
  const raw = await rawText();
  await expect('Raw Json shows the new url', raw.includes(URL_NEW), raw.slice(0, 300));
  await openMcp(); await typeInto(loc('url'), URL_OK); await saveAndWait();
});

await step(3, 'Edit the description in Raw Json, see it in the form and after reload (1927)', async () => {
  await openMcp();
  const raw = await rawText();
  await shot('3-raw');
  for (const k of ['name', 'description', 'url', 'timeout', 'cache_ttl', 'ssl_verify', 'enable_caching', 'selected_tools'])
    await expect(`Raw Json contains "${k}"`, raw.includes(`"${k}"`), raw.slice(0, 300), k === 'description' ? { defect: '#3951' } : {});
  const base = { name: NAME, description: 'Updated via raw JSON', settings: { url: URL_OK, timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [] }, type: 'mcp' };
  await setEditor(loc('cm').first(), JSON.stringify(base));
  await expect('Save is enabled after the Raw Json edit', await loc('save').isEnabled(), 'enabled');
  await saveAndWait();
  await loc('formBtn').click(); await wait(1000);
  await expect('the Form view shows "Updated via raw JSON"', (await loc('desc').inputValue()) === 'Updated via raw JSON', await loc('desc').inputValue());
  await openMcp();
  await expect('the description persists after reload (Form)', (await loc('desc').inputValue()) === 'Updated via raw JSON', await loc('desc').inputValue());
  const raw2 = await rawText();
  await expect('the description persists after reload (Raw Json)', raw2.includes('Updated via raw JSON'), raw2.slice(0, 300), { defect: '#3951' });
});

await step(4, 'Edit the description, Discard, nothing is kept (1928)', async () => {
  await openMcp();
  const before = await loc('desc').inputValue();
  await typeInto(loc('desc'), 'This should be discarded');
  await expect('Save and Discard/Cancel are enabled', await loc('save').isEnabled() && await loc('discard').isEnabled(), 'enabled');
  await loc('discard').click(); await loc('dlg').waitFor({ timeout: 8000 });
  const d = (await loc('dlg').innerText()).split('\n').join(' / ');
  await expect('a dialog asks "Are you sure you want to discard changes?"', /discard changes/i.test(d), d);
  await loc('dlgDiscard').click(); await wait(1000);
  await expect('the description reverts to the original', (await loc('desc').inputValue()) === before, `${before} -> ${await loc('desc').inputValue()}`);
  await expect('Save and Discard/Cancel are disabled again', await loc('save').isDisabled() && await loc('discard').isDisabled(), `save=${await loc('save').isDisabled()} discard=${await loc('discard').isDisabled()}`);
});

for (const [n, id, key, what] of [[5, 1929, 'caching', 'enable_caching'], [6, 1930, 'ssl', 'ssl_verify']]) {
  await step(n, `Toggle ${what} off, save, reload, see it in Raw Json, restore (${id})`, async () => {
    await openMcp();
    await expect(`${what} is checked by default`, await loc(key).isChecked(), 'checked');
    await loc(key).click(); await wait(400);
    await saveAndWait();
    await openMcp();
    await expect(`${what} stays unchecked after reload`, !(await loc(key).isChecked()), String(await loc(key).isChecked()));
    const raw = await rawText();
    await expect(`Raw Json shows "${what}": false`, new RegExp(`"${what}"\\s*:\\s*false`).test(raw), raw.slice(0, 300));
    await openMcp(); await loc(key).click(); await saveAndWait();
    await openMcp();
    await expect(`${what} is back to checked`, await loc(key).isChecked(), String(await loc(key).isChecked()));
  });
}

await step(7, 'Edit the Headers JSON, save, reload, see it in Raw Json (1931)', async () => {
  await openMcp();
  const hdr = loc('cm').first();
  await expect('the Headers editor shows {} by default', /^\{\s*\}$/.test((await hdr.innerText()).replace(/\s+/g, ' ').trim()), (await hdr.innerText()).trim());
  await setEditor(hdr, '{"X-Custom-Header": "test-value"}');
  await loc('desc').click(); await wait(800);   // dev only enables Save once the editor loses focus
  await expect('Save is enabled after the headers edit', await loc('save').isEnabled(), 'enabled');
  await saveAndWait();
  await openMcp();
  const t = (await loc('cm').first().innerText()).replace(/\s+/g, ' ');
  await expect('Headers show the custom header after reload', /X-Custom-Header.*test-value/.test(t), t);
  const raw = await rawText();
  await expect('Raw Json holds the custom header', /"headers"\s*:\s*\{\s*"X-Custom-Header"\s*:\s*"test-value"/.test(raw), raw.slice(0, 400));
});

await step(8, 'Client Secret: Password is the default, switch to Secret, pick git_secret, save, reload (1932)', async () => {
  await openMcp();
  await loc('secretBtn').scrollIntoViewIfNeeded();
  await expect('the Secret/Password toggle is shown', await loc('secretBtn').isVisible() && await loc('passwordBtn').isVisible(), 'visible');
  await expect('Password is the default mode', (await loc('passwordBtn').getAttribute('aria-pressed')) === 'true', String(await loc('passwordBtn').getAttribute('aria-pressed')));
  await loc('secretBtn').click(); await wait(800);
  await expect('Secret mode becomes active', (await loc('secretBtn').getAttribute('aria-pressed')) === 'true', String(await loc('secretBtn').getAttribute('aria-pressed')));
  const combo = page.getByRole('combobox', { name: /Client Secret/i }).or(page.getByText('Client Secret', { exact: true }).locator('xpath=ancestor::*[self::div][3]').getByRole('combobox')).first();
  await combo.click().catch(() => {}); await wait(800);
  const opt = page.getByRole('option', { name: 'git_secret' }).first();
  await opt.waitFor({ timeout: 10000 }); await shot('8-options'); await opt.click(); await wait(600);
  await expect('Save is enabled after picking the secret', await loc('save').isEnabled(), 'enabled');
  await saveAndWait();
  await openMcp();
  await loc('secretBtn').scrollIntoViewIfNeeded();
  await expect('Secret mode is active after reload', (await loc('secretBtn').getAttribute('aria-pressed')) === 'true', String(await loc('secretBtn').getAttribute('aria-pressed')));
  const txt = await page.locator('main').innerText();
  await expect('the saved secret reference git_secret shows after reload', /git_secret/.test(txt), 'git_secret on page: ' + /git_secret/.test(txt));
});
