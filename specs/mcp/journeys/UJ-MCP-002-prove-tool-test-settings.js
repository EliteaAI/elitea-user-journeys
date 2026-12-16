// UJ-MCP-002 — Prove a tool in Test settings · journey doc journeys/mcp/UJ-MCP-002-prove-tool-test-settings.md · run: ./run.sh UJ-MCP-002
// SPEC j2-prove-tool-test-settings — Prove a tool in Test settings
// Journey:  JOURNEYS.md J2 (UJ-MCP-002) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first)
// Needs:    network access from the platform to the public remote MCP https://mcp.deepwiki.com/mcp (no login)
// Fixtures: the MCP is created in the UI (J1 flow) with a fresh() name
// Known:    D1 — Test settings refuses every tool of this server: "The tool … changes data, and this route only runs
//           read-only tools." (old app runs it); not yet filed
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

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
  pane: () => page.getByTestId('edit-toolkit-test-pane-slot'),
  run: () => page.getByTestId('edit-toolkit-test-pane-slot').getByRole('button', { name: 'RUN TOOL' }),
  result: () => page.getByTestId('test-tool-result'),
  history: () => page.getByTestId('pipeline-history-tab'),
};

await step(0, 'Create and save a remote MCP with 3 tools (precondition, UI)', async () => {
  name = fresh('QA5-mcp-002');
  await openApp('mcps', loc('newMcp'));
  await loc('newMcp').click();
  await btn('Remote').click();
  await loc('remoteMcp').click();
  await loc('nameBox').waitFor({ timeout: 30000 });
  await loc('nameBox').fill(name);
  await loc('urlBox').fill(MCP_URL);
  await loc('load').click();
  await poll(() => page.getByRole('button', { name: 'Read wiki structure', exact: true }).count(), n => n > 0, 60000, 1000);
  await loc('save').click();
  await poll(() => /\/mcps\/[^/]+\/\d+/.test(page.url()), Boolean, 30000, 500);
  await expect('the MCP is saved with 3/3 tools', await poll(async () => (await loc('counter').innerText()).includes('3/3'), Boolean, 15000, 500), await loc('counter').innerText());
});

await step(1, 'Open the saved MCP: Test settings panel with a tool list', async () => {
  await loc('pane').waitFor({ timeout: 30000 });
  await expect('the Test settings panel is shown', (await loc('pane').innerText()).toUpperCase().includes('TEST SETTINGS'), 'pane visible');
  await loc('pane').getByRole('combobox').click();
  await expect('the dropdown lists the three tools',
    (await page.getByTestId('select-option-ask_wiki_question').count()) && (await page.getByTestId('select-option-read_wiki_contents').count()) && (await page.getByTestId('select-option-read_wiki_structure').count()), 'ask/contents/structure');
  await page.getByTestId('select-option-read_wiki_structure').click();
  await expect('the tool is selected and its parameter repoName is shown', (await loc('pane').getByRole('textbox', { name: 'repoName' }).count()) > 0, 'repoName field');
});

await step(2, 'Run the tool', async () => {
  await loc('pane').getByRole('textbox', { name: 'repoName' }).fill('facebook/react');
  await loc('run').click();
  await poll(() => loc('result').count(), n => n > 0, 60000, 1000);
  await poll(async () => !/Running the tool/.test(await loc('result').innerText()), Boolean, 60000, 1000);
  await shot('2-result', page.locator('main'));
  const txt = await loc('result').innerText();
  await expect('the result lists the repository pages ("Available pages")', /Available pages|React Repository Overview/.test(txt), txt.slice(0, 160), { defect: 'D1' });
});

await step(3, 'Copy icons below the result', async () => {
  const mk = page.getByRole('button', { name: /Copy markdown/i }), tx = page.getByRole('button', { name: /Copy text|Copy result/i });
  await expect('Copy markdown and Copy text icons are visible', (await mk.count()) > 0 && (await tx.count()) > 0, `markdown ${await mk.count()}, text ${await tx.count()}`, { defect: 'D1' });
});

await step(4, 'Clear the chat', async () => {
  const clear = page.getByRole('button', { name: /clear the chat/i });
  await expect('a clear-chat control exists after a run', (await clear.count()) > 0, `count ${await clear.count()}`, { defect: 'D1' });
});

await step(5, 'Run history lists the run', async () => {
  await loc('history').click();
  await page.waitForTimeout(2500);
  await shot('5-history', page.locator('main'));
  await expect('a history entry for read_wiki_structure with status Success is listed',
    (await pageText(/read_wiki_structure/)) > 0 && (await pageText(/Success/)) > 0, page.url(), { defect: 'D1' });
});
