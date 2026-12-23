// UJ-MCP-001 — Create a Remote MCP with only the required fields and see it in the list · journey doc journeys/mcp/UJ-MCP-001-create-remote-mcp-minimal.md · run: ./run.sh UJ-MCP-001
// SPEC j1-create-remote-mcp-minimal — Create a Remote MCP with only the required fields and see it in the list
// Journey:  JOURNEYS.md J1 (UJ-MCP-001) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj1 ./run.sh 1
// Needs:    a reachable no-auth MCP URL (Context7 https://mcp.context7.com/mcp); project with MCPs enabled
// Fixtures: step 0 only fixes the names (fresh()). The journey creates its MCPs in the UI. Left behind: QA5-J1-min-<stamp>
//           (and QA5-J1-nourl-<stamp> while #3950 reproduces).
// Known:    #3950 (step 4), #3950 (step 2), spec-check-1960-outdated (step 5), minor-local-docs-link (step 1), #3956 (step 6)
// TMS:      ELITEA-1921 (steps 2, 6) · 1949 NG half (step 1; Local half NOT RUN: Local MCP client not set up) ·
//           1923 (step 4) · 1924 (step 3) · 1960 (step 5) · 1961 (step 7)
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json
// Expected = what dev.elitea.ai does (source of truth), see old/j1-*.png.

cleanShots();
const URL_OK = 'https://mcp.context7.com/mcp';
let nameMin, nameNoUrl;
var L = {
  typeHeading: () => page.getByRole('heading', { name: 'Choose the MCP type' }),
  filterLocal: () => page.getByRole('button', { name: 'Local', exact: true }),
  filterRemote: () => page.getByRole('button', { name: 'Remote', exact: true }),
  docLink: () => page.getByRole('link', { name: 'Documentation' }),
  remoteCard: () => page.getByRole('button', { name: 'Remote MCP' }),
  nameField: () => page.getByLabel('Toolkit Name', { exact: false }).first(),
  urlField: () => page.getByLabel('URL', { exact: false }).first(),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  cancel: () => page.getByRole('button', { name: 'Cancel', exact: true }),
  dialog: () => page.getByRole('dialog'),
  discard: () => page.getByRole('dialog').getByRole('button', { name: 'Discard' }),
  required: () => page.getByText('Field is required'),
  crumb: () => page.getByRole('link', { name: 'MCPs', exact: true }).first(),
  listHeading: () => page.getByRole('heading', { name: 'MCPs', exact: true }),
  card: n => page.getByRole('button', { name: n, exact: true }).first(),
};
const openRemoteForm = async () => {
  await openApp('mcps/create', loc('typeHeading'));
  await loc('remoteCard').waitFor({ timeout: 30000 });
  await loc('remoteCard').click();
  await loc('nameField').waitFor({ timeout: 30000 });
};
const pageUrl = () => page.url().replace(BASE, '');

await step(0, 'Fix fixture names', async () => {
  nameMin = fresh('QA5-J1-min'); nameNoUrl = fresh('QA5-J1-nourl');
  await note('names', { nameMin, nameNoUrl });
});

await step(1, 'Open the MCP type page, read Local and Remote sections (1949, NG half)', async () => {
  await openApp('mcps/create', loc('typeHeading'));
  await loc('remoteCard').waitFor({ timeout: 30000 });
  const t = await page.locator('main').innerText();
  await expect('heading "Choose the MCP type" and the Local message show', /Choose the MCP type/.test(t) && /Still no local MCP available/.test(t), t.slice(0, 200));
  const href = await loc('docLink').getAttribute('href');
  await expect('Documentation link points to the local-MCP guide (create-and-use-server-stdio)', /server-stdio/.test(href || ''), String(href), { defect: 'minor-local-docs-link' });
  await expect('Remote MCP card is visible', await loc('remoteCard').isVisible(), 'Remote MCP');
  await loc('filterLocal').click(); await wait(800);
  await expect('Local filter hides the Remote MCP card', !(await loc('remoteCard').isVisible().catch(() => false)), (await page.locator('main').innerText()).slice(0, 160));
  await loc('filterRemote').click(); await wait(800);
  await expect('Remote filter shows the Remote MCP card', await loc('remoteCard').isVisible(), 'Remote MCP');
});

await step(2, 'Open the Remote MCP form: empty, Save disabled (1921)', async () => {
  await openRemoteForm();
  await expect('the Remote form opens at /mcps/create/mcp', /\/mcps\/create\/mcp/.test(pageUrl()), pageUrl(), { defect: '#3950' });
  await expect('Save is disabled on the empty form', await loc('save').isDisabled(), 'disabled=' + await loc('save').isDisabled(), { defect: '#3950' });
});

await step(3, 'Name missing: Save shows "Field is required" and creates nothing (1924)', async () => {
  await openRemoteForm();
  await loc('urlField').fill(URL_OK);
  await loc('save').click();
  await poll(() => loc('required').count(), n => n > 0, 8000);
  await expect('"Field is required" shows under the name', await loc('required').count() > 0, `errors=${await loc('required').count()}`);
  await expect('the page stays on the create form', /\/mcps\/create/.test(pageUrl()), pageUrl());
  await loc('nameField').fill(nameMin);
  await expect('Save is enabled once a name is added', await loc('save').isEnabled(), 'enabled');
});

await step(4, 'URL missing: Save shows "Field is required" and creates nothing (1923)', async () => {
  await openRemoteForm();
  await loc('nameField').fill(nameNoUrl);
  await loc('save').click();
  await wait(3500);
  await expect('"Field is required" shows under the URL', await loc('required').count() > 0, `errors=${await loc('required').count()} url=${pageUrl()}`, { defect: '#3950' });
  await expect('the page stays on the create form (no MCP created)', /\/mcps\/create/.test(pageUrl()), pageUrl(), { defect: '#3950' });
});

await step(5, 'Cancel during creation: warning, Discard returns to the MCP list (1960)', async () => {
  await openRemoteForm();
  await loc('nameField').fill(fresh('QA5-J1-cancelled'));
  await loc('urlField').fill(URL_OK);
  await loc('cancel').click();
  await loc('dialog').waitFor({ timeout: 10000 });
  const d = (await loc('dialog').innerText()).split('\n').join(' / ');
  await expect('a warning dialog asks to confirm', /Warning/.test(d), d);
  await expect('dialog asks to cancel the creation', /cancel creation of this/.test(d), d);
  await loc('discard').click(); await wait(2500);
  const t = await page.locator('main').innerText();
  await expect('Discard returns to the MCP list, not the type page', !/Choose the MCP type/.test(t), pageUrl() + ' | ' + t.slice(0, 120), { defect: 'spec-check-1960-outdated' });
  await openApp('mcps', loc('listHeading'));
  await wait(2500);
  await expect('the cancelled MCP is not in the list', !/QA5-J1-cancelled/.test(await page.locator('main').innerText()), 'absent');
});

await step(6, 'Create with name + URL only, open the detail page, see it in the list (1921)', async () => {
  await openRemoteForm();
  await loc('nameField').fill(nameMin);
  await loc('urlField').fill(URL_OK);
  await expect('Save is enabled with name and URL', await loc('save').isEnabled(), 'enabled');
  await loc('save').click();
  await poll(() => page.locator('h1').allInnerTexts(), h => h.join('|').includes(nameMin), 20000);
  await expect('the detail page opens with the new name', (await page.locator('h1').allInnerTexts()).join('|').includes(nameMin), pageUrl());
  await openApp('mcps', loc('listHeading'));
  await poll(() => loc('card', nameMin).isVisible().catch(() => false), Boolean, 20000);
  await expect('the new MCP is in the list', await loc('card', nameMin).isVisible(), nameMin);
  const row = await page.locator('main').innerText();
  await expect('its card shows the "Remote" type badge', /Remote/.test(row), 'badge text on page: ' + (row.match(/\bmcp\b|Remote/g) || []).slice(0, 3).join(','), { defect: '#3956' });
});

await step(7, 'Open the detail page, go back to the list with the breadcrumb (1961)', async () => {
  await loc('card', nameMin).click();
  await poll(() => page.locator('h1').allInnerTexts(), h => h.join('|').includes(nameMin), 20000);
  await expect('the detail page shows a way back (MCPs breadcrumb)', await loc('crumb').isVisible(), 'crumb');
  await loc('crumb').click(); await wait(2500);
  await expect('the MCP list shows again', await loc('listHeading').isVisible(), pageUrl());
  await expect('the new MCP is still listed', await loc('card', nameMin).isVisible().catch(() => false), nameMin);
});
