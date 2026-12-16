// UJ-MCP-004 — Edit a remote MCP and discard changes · journey doc journeys/mcp/UJ-MCP-004-edit-and-discard.md · run: ./run.sh UJ-MCP-004
// SPEC j4-edit-and-discard — Edit a remote MCP and discard changes
// Journey:  JOURNEYS.md J4 (UJ-MCP-004) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 4            (from the round folder; ./envcheck.sh first)
// Needs:    nothing external (the URL is stored, never called)
// Fixtures: none over the API; the MCP is created in the UI with a fresh() name
// Known:    none
// Evidence: evidence/j4-<VERDICT>.webm · evidence/j4-<step>.png · evidence/j4.json

await cleanShots();
const MCP_URL = 'https://mcp.example.com/mcp';
const NEW_URL = 'https://new-mcp.example.com/mcp';
let name, newName;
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
  cancelEdit: () => page.getByRole('button', { name: 'Cancel', exact: true }),
};
const openForm = async () => {
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
};

const valuesOf = async () => ({
  name: await loc('nameBox').inputValue(), desc: await loc('descBox').inputValue(), url: await loc('urlBox').inputValue(),
  timeout: await loc('timeoutBox').inputValue(), caching: await loc('caching').isChecked(), tls: await loc('tls').isChecked(),
});
const openSaved = async () => { await loc('nameBox').waitFor({ timeout: 30000 }); };
const gone = async () => { const b = loc('cancelEdit'); return (await b.count()) === 0 || (await b.first().isDisabled()); };
const editAll = async () => {
  await loc('nameBox').fill(newName);
  await loc('descBox').fill('This should be discarded');
  await loc('urlBox').fill(NEW_URL);
  await loc('timeoutBox').fill('600');
  await loc('caching').uncheck();
  await loc('tls').uncheck();
};

await step(0, 'Create and save a remote MCP', async () => {
  name = fresh('QA5-mcp-004'); newName = name + '-edited';
  await note('name', { name });
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
  await loc('nameBox').fill(name);
  await loc('descBox').fill('Edit test MCP');
  await loc('urlBox').fill(MCP_URL);
  await loc('timeoutBox').fill('300');
  await loc('ttlBox').fill('300');
  await loc('caching').check();
  await loc('tls').check();
  await loc('save').click();
  await poll(() => /\/mcps\/[^/]+\/\d+/.test(page.url()), Boolean, 30000, 500);
  await openSaved();
  await expect('the saved MCP opens with its name', (await loc('nameBox').inputValue()) === name, await loc('nameBox').inputValue());
});

await step(1, 'Untouched MCP: Save and Cancel are disabled', async () => {
  await page.waitForTimeout(1500);
  await expect('Save is disabled', await loc('save').isDisabled(), 'disabled');
  await expect('Cancel is disabled', await gone(), 'disabled');
});

await step(2, 'Change name, description, URL, Timeout, caching and TLS', async () => {
  await editAll();
  await shot('2-edited', page.locator('main'));
  await expect('Save is enabled', await loc('save').isEnabled(), 'enabled');
  await expect('Cancel is enabled', !(await gone()), 'enabled');
});

await step(3, 'Cancel and confirm Discard: every field is back', async () => {
  await loc('cancelEdit').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  await shot('3-dialog', page.locator('main'));
  await expect('a dialog asks to confirm discarding', /discard changes/i.test(await loc('dialog').innerText()), (await loc('dialog').innerText()).replace(/\s+/g, ' ').slice(0, 90));
  await loc('dialog').getByRole('button', { name: 'Discard' }).click();
  await page.waitForTimeout(1500);
  const v = await valuesOf();
  await expect('name is the original', v.name === name, v.name);
  await expect('description is the original', v.desc === 'Edit test MCP', v.desc);
  await expect('URL is the original', v.url === MCP_URL, v.url);
  await expect('Timeout is the original 300', v.timeout === '300', v.timeout);
  await expect('Enable Caching is checked again', v.caching, String(v.caching));
  await expect('Verify TLS is checked again', v.tls, String(v.tls));
  await expect('Save is disabled again', await loc('save').isDisabled(), 'disabled');
  await expect('Cancel is disabled again', await gone(), 'disabled');
});

await step(4, 'Change the fields again and Save', async () => {
  await editAll();
  await loc('descBox').fill('Edited description');
  await loc('save').click();
  await page.waitForTimeout(3000);
  await shot('4-saved', page.locator('main'));
  await expect('the new name is in the header', (await page.getByText(newName).count()) > 0, newName);
  await expect('Save is disabled after saving', await loc('save').isDisabled(), 'disabled');
});

await step(5, 'Reload: the saved values are kept', async () => {
  await page.reload();
  await openSaved();
  await page.waitForTimeout(1500);
  const v = await valuesOf();
  await expect('name is kept', v.name === newName, v.name);
  await expect('description is kept', v.desc === 'Edited description', v.desc);
  await expect('URL is kept', v.url === NEW_URL, v.url);
  await expect('Timeout is 600', v.timeout === '600', v.timeout);
  await expect('Enable Caching is unchecked', !v.caching, String(v.caching));
  await expect('Verify TLS is unchecked', !v.tls, String(v.tls));
});

await step(6, 'Raw Json shows the saved values', async () => {
  await loc('rawJson').click();
  await page.waitForTimeout(1500);
  const txt = (await page.locator('main').innerText()) + (await page.locator('.cm-content, .monaco-editor, textarea, pre').allInnerTexts()).join('\n');
  await shot('6-raw', page.locator('main'));
  await expect('JSON has the new name', txt.includes(newName), 'name');
  await expect('JSON has the new URL', txt.includes(NEW_URL), 'url');
  await expect('JSON has timeout 600', /"timeout"\s*:\s*"?600/.test(txt), 'timeout');
});
