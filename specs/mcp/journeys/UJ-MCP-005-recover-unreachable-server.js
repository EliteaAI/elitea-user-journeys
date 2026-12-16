// UJ-MCP-005 — Recover from an unreachable server · journey doc journeys/mcp/UJ-MCP-005-recover-unreachable-server.md · run: ./run.sh UJ-MCP-005
// SPEC j5-recover-unreachable-server — Recover from an unreachable remote MCP server
// Journey:  JOURNEYS.md J5 (UJ-MCP-005) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 5            (from the round folder; ./envcheck.sh first)
// Needs:    network access from the platform to https://mcp.deepwiki.com/mcp (no login)
// Fixtures: none over the API; the MCP is created in the UI with a fresh() name
// Known:    none (D1 of J1 is not asserted: no "Connected!" check on the create page)
// Evidence: evidence/j5-<VERDICT>.webm · evidence/j5-<step>.png · evidence/j5.json

await cleanShots();
const BAD_URL = 'https://unreachable-mcp.invalid/mcp';
const GOOD_URL = 'https://mcp.deepwiki.com/mcp';
let name;
var L = {
  newMcp: () => page.getByRole('button', { name: 'New MCP' }).first(),
  remoteMcp: () => page.getByRole('button', { name: 'Remote MCP' }).first(),
  nameBox: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  urlBox: () => page.getByRole('textbox', { name: 'URL', exact: true }),
  load: () => page.getByRole('button', { name: 'Load Tools', exact: true }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  counter: () => page.getByRole('button', { name: /^Tools \d+\/\d+$/ }),
  status: () => page.getByTestId('mcp-auth-status'),
  alert: () => page.getByRole('alert'),
  tool: t => page.getByRole('button', { name: t, exact: true }),
};

await step(0, 'Choose a unique name', async () => {
  name = fresh('QA5-mcp-005');
  await note('name', { name });
  await expect('name chosen', !!name, name);
});

await step(1, 'New Remote MCP with an unreachable URL', async () => {
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
  await loc('nameBox').fill(name);
  await loc('urlBox').fill(BAD_URL);
  await expect('Load Tools is enabled', await poll(() => loc('load').isEnabled(), Boolean, 10000, 300), 'enabled');
});

await step(2, 'Load Tools fails with a clear error and no tools', async () => {
  await loc('load').click();
  const txt = await poll(async () => {
    const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    return /fail|error|unable|could not|resolve|unreachable|not reach/i.test(t.replace(/Load Tools/g, '')) ? t : '';
  }, Boolean, 60000, 1000);
  await shot('2-error', page.locator('body'));
  await expect('an error about the failed tool sync is shown', !!txt, (txt || '').slice(0, 120));
  await expect('Tools stays 0/0', (await loc('counter').innerText()).includes('0/0'), await loc('counter').innerText());
  await expect('no tool is listed', (await loc('tool', 'Read wiki structure').count()) === 0, 'none');
});

await step(3, 'Fix the URL and load the tools', async () => {
  await page.waitForTimeout(3000);
  await loc('urlBox').fill(GOOD_URL);
  await loc('load').click();
  await poll(() => loc('tool', 'Read wiki structure').count(), n => n > 0, 60000, 1000);
  await shot('3-tools', page.locator('main'));
  await expect('Tools counter is 3/3', (await loc('counter').innerText()).includes('3/3'), await loc('counter').innerText());
  await expect('the three tool names are listed',
    (await loc('tool', 'Ask wiki question').count()) && (await loc('tool', 'Read wiki contents').count()) && (await loc('tool', 'Read wiki structure').count()), 'ask/read contents/read structure');
});

await step(4, 'Save: the MCP opens connected with its tools', async () => {
  await loc('save').click();
  await poll(() => /\/mcps\/[^/]+\/\d+/.test(page.url()), Boolean, 30000, 500);
  await loc('nameBox').waitFor({ timeout: 30000 });
  await expect('the saved MCP opens with its name', (await loc('nameBox').inputValue()) === name, await loc('nameBox').inputValue());
  await expect('connection status "Connected!" is shown', await poll(async () => (await loc('status').filter({ hasText: 'Connected' }).count()) > 0, Boolean, 15000, 500), 'status shown');
  await expect('Tools is 3/3 after save', await poll(async () => (await loc('counter').innerText()).includes('3/3'), Boolean, 15000, 500), await loc('counter').innerText());
});
