// UJ-MCP-003 — Configure every field and get validation on missing input · journey doc journeys/mcp/UJ-MCP-003-configure-every-field.md · run: ./run.sh UJ-MCP-003
// SPEC j3-configure-every-field — Configure every field and get validation on missing input
// Journey:  JOURNEYS.md J3 (UJ-MCP-003) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first)
// Needs:    nothing external (the URL is stored, never called)
// Fixtures: none over the API; the MCP is created in the UI with a fresh() name
// Known:    D3 at step 1 — empty Timeout/Cache TTL, unchecked Enable Caching/Verify TLS on the create form (old app: 300/300/checked/checked)
//           D2 at step 2 — Save with a name and no URL creates the MCP (old app: "Field is required" under URL); not yet filed
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

await cleanShots();
const MCP_URL = 'https://mcp.example.com/mcp';
let name;
var L = {
  newMcp: () => page.getByRole('button', { name: 'New MCP' }).first(),
  remoteMcp: () => page.getByRole('button', { name: 'Remote MCP' }).first(),
  nameBox: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  descBox: () => page.getByRole('textbox', { name: 'Description', exact: true }),
  urlBox: () => page.getByRole('textbox', { name: 'URL', exact: true }),
  clientBox: () => page.getByRole('textbox', { name: 'Client ID' }),
  scopesBox: () => page.getByRole('textbox', { name: 'Scopes' }),
  timeoutBox: () => page.getByRole('textbox', { name: 'Timeout' }),
  ttlBox: () => page.getByRole('textbox', { name: 'Cache TTL' }),
  caching: () => page.getByRole('checkbox', { name: 'Enable Caching' }),
  tls: () => page.getByRole('checkbox', { name: /Verify TLS/ }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  cancel: () => page.getByRole('button', { name: 'Cancel', exact: true }),
  rawJson: () => page.getByRole('button', { name: 'Raw Json' }),
  required: () => page.getByText('Field is required'),
  dialog: () => page.getByRole('dialog'),
};
const openForm = async () => {
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
};

await step(0, 'Choose a unique name', async () => {
  name = fresh('QA5-mcp-003');
  await note('name', { name });
  await expect('name chosen', !!name, name);
});

await step(1, 'MCPs → New MCP → Remote → Remote MCP: defaults', async () => {
  await openForm();
  await expect('Timeout default is 300', (await loc('timeoutBox').inputValue()) === '300', await loc('timeoutBox').inputValue(), { defect: 'D3' });
  await expect('Cache TTL default is 300', (await loc('ttlBox').inputValue()) === '300', await loc('ttlBox').inputValue(), { defect: 'D3' });
  await expect('Enable Caching is checked by default', await loc('caching').isChecked(), 'checked', { defect: 'D3' });
  await expect('Verify TLS is checked by default', await loc('tls').isChecked(), 'checked', { defect: 'D3' });
});

await step(2, 'Save with a name and no URL', async () => {
  await loc('nameBox').fill(name);
  await loc('save').click();
  await page.waitForTimeout(2500);
  await shot('2-no-url', page.locator('main'));
  await expect('"Field is required" is shown under the URL field', (await loc('required').count()) > 0, 'required count: ' + await loc('required').count(), { defect: 'D2' });
  await expect('the page stays on the create form (nothing is saved)', /\/mcps\/create/.test(page.url()), page.url(), { defect: 'D2' });
});

await step(3, 'Save with a URL and no name', async () => {
  if (!/\/mcps\/create/.test(page.url())) await openForm();
  await loc('nameBox').fill('');
  await loc('urlBox').fill(MCP_URL);
  await loc('save').click();
  await page.waitForTimeout(2000);
  await shot('3-no-name', page.locator('main'));
  await expect('"Field is required" is shown under the name field', (await loc('required').count()) > 0, 'required count: ' + await loc('required').count());
  await expect('the page stays on the create form', /\/mcps\/create/.test(page.url()), page.url());
});

await step(4, 'Fill every field and Save', async () => {
  await loc('nameBox').fill(name);
  await loc('descBox').fill('Full configuration test MCP');
  await loc('urlBox').fill(MCP_URL);
  await loc('clientBox').fill('test_client_id');
  await loc('scopesBox').fill('read,write');
  await loc('timeoutBox').fill('600');
  await loc('ttlBox').fill('120');
  await loc('tls').check();
  await loc('tls').uncheck();
  await shot('4-filled', page.locator('main'));
  await loc('save').click();
  await poll(() => /\/mcps\/[^/]+\/\d+/.test(page.url()), Boolean, 30000, 500);
  await loc('nameBox').waitFor({ timeout: 30000 });
  await expect('the saved MCP opens with its name', (await loc('nameBox').inputValue()) === name, await loc('nameBox').inputValue());
  await expect('description is kept', (await loc('descBox').inputValue()) === 'Full configuration test MCP', await loc('descBox').inputValue());
  await expect('URL is kept', (await loc('urlBox').inputValue()) === MCP_URL, await loc('urlBox').inputValue());
  await expect('Client ID is kept', (await loc('clientBox').inputValue()) === 'test_client_id', await loc('clientBox').inputValue());
  await expect('Scopes are kept', /read.*write/.test(await loc('scopesBox').inputValue()), await loc('scopesBox').inputValue());
  await expect('Timeout is 600', (await loc('timeoutBox').inputValue()) === '600', await loc('timeoutBox').inputValue());
  await expect('Cache TTL is 120', (await loc('ttlBox').inputValue()) === '120', await loc('ttlBox').inputValue());
  await expect('Verify TLS is unchecked', !(await loc('tls').isChecked()), 'unchecked');
  await expect('Enable Caching is still checked', await loc('caching').isChecked(), 'checked');
});

await step(5, 'Raw Json shows the same values', async () => {
  await loc('rawJson').click();
  await page.waitForTimeout(1500);
  const txt = (await page.locator('main').innerText()) + (await page.locator('.cm-content, .monaco-editor, textarea, pre').allInnerTexts()).join('\n');
  await shot('5-raw', page.locator('main'));
  await expect('JSON has the name', txt.includes(name), 'name in JSON');
  await expect('JSON has timeout 600', /"timeout"\s*:\s*"?600/.test(txt), 'timeout');
  await expect('JSON has cache_ttl 120', /"cache_ttl"\s*:\s*"?120/.test(txt), 'cache_ttl');
  await expect('JSON has the URL', txt.includes(MCP_URL), 'url');
  await expect('JSON has client_id', txt.includes('test_client_id'), 'client_id');
});

await step(6, 'Cancel during creation', async () => {
  await openForm();
  const cname = fresh('QA5-mcp-003-cancel');
  await loc('nameBox').fill(cname);
  await loc('urlBox').fill(MCP_URL);
  await loc('cancel').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  await shot('6-dialog', page.locator('main'));
  await expect('a confirmation dialog asks to confirm the cancel', /cancel creation/i.test(await loc('dialog').innerText()), (await loc('dialog').innerText()).slice(0, 80));
  await loc('dialog').getByRole('button', { name: 'Discard' }).click();
  await page.waitForTimeout(1500);
  await expect('the form is left', await poll(async () => (await loc('nameBox').count()) === 0, Boolean, 10000, 500), page.url());
  await openApp('mcps', loc('newMcp'));
  await expect('the cancelled MCP is not in the list', (await page.getByText(cname).count()) === 0, 'count ' + await page.getByText(cname).count());
});
