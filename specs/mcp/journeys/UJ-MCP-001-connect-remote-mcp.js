// UJ-MCP-001 — Connect a remote MCP server and load its tools · journey doc journeys/mcp/UJ-MCP-001-connect-remote-mcp.md · run: ./run.sh UJ-MCP-001
// SPEC j1-connect-remote-mcp — Connect a remote MCP server and load its tools
// Journey:  JOURNEYS.md J1 (UJ-MCP-001) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    network access from the platform to the public remote MCP https://mcp.deepwiki.com/mcp (no login)
// Fixtures: none over the API; the MCP is created in the UI with a fresh() name
// Known:    D1 at step 3 — create page shows no connection status after Load Tools (old app: "Connected!"); not yet filed
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

await cleanShots();
const MCP_URL = 'https://mcp.deepwiki.com/mcp';
let name;
var L = {
  newMcp: () => page.getByRole('button', { name: 'New MCP' }).first(),
  remoteMcp: () => page.getByRole('button', { name: 'Remote MCP' }).first(),
  nameBox: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  urlBox: () => page.getByRole('textbox', { name: 'URL' }),
  load: () => page.getByRole('button', { name: 'Load Tools', exact: true }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  counter: () => page.getByRole('button', { name: /^Tools \d+\/\d+$/ }),
  status: () => page.getByTestId('mcp-auth-status'),
  tool: t => page.getByRole('button', { name: t, exact: true }),
};

await step(0, 'Choose a unique name', async () => {
  name = fresh('QA5-mcp-001');
  await note('name', { name });
  await expect('name chosen', !!name, name);
});

await step(1, 'MCPs → New MCP → Remote → Remote MCP', async () => {
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
  await expect('the form shows name and URL fields', (await loc('nameBox').isVisible()) && (await loc('urlBox').isVisible()), page.url());
  await expect('Load Tools is disabled and Tools is 0/0', (await loc('load').isDisabled()) && (await loc('counter').innerText()).includes('0/0'), await loc('counter').innerText());
});

await step(2, 'Type name and URL', async () => {
  await loc('nameBox').fill(name);
  await loc('urlBox').fill(MCP_URL);
  await expect('Load Tools becomes enabled', await poll(() => loc('load').isEnabled(), Boolean, 10000, 300), 'enabled');
});

await step(3, 'Click Load Tools', async () => {
  await loc('load').click();
  await poll(() => loc('tool', 'Read wiki structure').count(), n => n > 0, 60000, 1000);
  await shot('3-tools', page.locator('main'));
  await expect('Tools counter is 3/3', (await loc('counter').innerText()).includes('3/3'), await loc('counter').innerText());
  await expect('the three tool names are listed',
    (await loc('tool', 'Ask wiki question').count()) && (await loc('tool', 'Read wiki contents').count()) && (await loc('tool', 'Read wiki structure').count()), 'ask/read contents/read structure');
  await expect('connection status "Connected!" is shown after loading', await loc('status').filter({ hasText: 'Connected' }).count() > 0, 'status badge count: ' + await loc('status').count(), { defect: 'D1' });
});

await step(4, 'Deselect a tool', async () => {
  await loc('tool', 'Read wiki structure').click();
  await expect('counter is 2/3', await poll(async () => (await loc('counter').innerText()).includes('2/3'), Boolean, 8000, 300), await loc('counter').innerText());
});

await step(5, 'Select it again', async () => {
  await loc('tool', 'Read wiki structure').click();
  await expect('counter is 3/3', await poll(async () => (await loc('counter').innerText()).includes('3/3'), Boolean, 8000, 300), await loc('counter').innerText());
});

await step(6, 'Save', async () => {
  await loc('save').click();
  await poll(() => /\/mcps\/[^/]+\/\d+/.test(page.url()), Boolean, 30000, 500);
  await loc('nameBox').waitFor({ timeout: 30000 });
  await expect('the saved MCP opens with its name', (await loc('nameBox').inputValue()) === name, await loc('nameBox').inputValue());
  await expect('connection status "Connected!" is shown on the saved MCP', await poll(async () => (await loc('status').filter({ hasText: 'Connected' }).count()) > 0, Boolean, 10000, 500), 'status shown');
  await expect('Tools is 3/3 after save', await poll(async () => (await loc('counter').innerText()).includes('3/3'), Boolean, 15000, 500), await loc('counter').innerText());
});
