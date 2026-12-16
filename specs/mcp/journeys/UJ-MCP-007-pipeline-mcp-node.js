// UJ-MCP-007 — Call a remote MCP from a pipeline MCP node · journey doc journeys/mcp/UJ-MCP-007-pipeline-mcp-node.md · run: ./run.sh UJ-MCP-007
// SPEC j7-pipeline-mcp-node — Call a remote MCP from a pipeline MCP node
// Journey:  JOURNEYS.md J7 (UJ-MCP-007) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 7            (from the round folder; ./envcheck.sh first)
// Needs:    network access from the platform to https://mcp.deepwiki.com/mcp (no login); a chat model on the project
// Fixtures: an MCP toolkit and a one-node pipeline over the API (preconditions); node, mapping, save, run are UI
// Known:    none
// Evidence: evidence/j7-<VERDICT>.webm · evidence/j7-<step>.png · evidence/j7.json

await cleanShots();
let mcp, pipe;
var L = {
  addNode: () => page.getByTestId('pipeline-add-node-button'),
  menuMcp: () => page.getByTestId('pipeline-add-node-menu-item-mcp'),
  panel: () => page.getByTestId('pipeline-node-panel'),
  picker: () => page.getByTestId('pipeline-mcp-node-picker'),
  option: () => page.getByTestId('pipeline-mcp-node-picker-option'),
  card: () => page.getByTestId('pipeline-node-v2-card-mcp-1'),
  entry: () => page.getByTestId('pipeline-node-panel-make-entrypoint'),
  save: () => page.getByTestId('pipeline-save-button'),
  test: () => page.getByTestId('pipeline-test-button'),
  yaml: () => page.getByTestId('pipeline-node-panel').getByRole('button', { name: 'YAML view' }),
  flow: () => page.getByTestId('pipeline-node-panel').getByRole('button', { name: 'Flow view' }),
};
const Y = 'entry_point: Greet\nnodes:\n  - id: Greet\n    type: llm\n    input: [input, messages]\n    output: [messages]\n    structured_output: false\n    input_mapping:\n      system:\n        type: fixed\n        value: "You are a helpful assistant. Reply briefly."\n    transition: END\n';
const pickTool = async t => {
  await loc('panel').getByRole('combobox').first().click();
  await page.getByRole('option', { name: t, exact: true }).click();
  await wait(1200);
};

await step(0, 'Seed an MCP and a pipeline (API)', async () => {
  mcp = await fixture('mcp', {
    list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-mcp-007'), settings: { url: 'https://mcp.deepwiki.com/mcp', timeout: 300, cache_ttl: 300, enable_caching: true, ssl_verify: true,
      selected_tools: ['ask_wiki_question', 'read_wiki_contents', 'read_wiki_structure'] } },
  });
  pipe = await fixture('pipeline', {
    list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-pipe-007'), description: 'QA5 mcp pipeline', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: Y }] },
  });
  await note('fixtures', fixtures);
  await expect('fixtures exist', !!mcp.id && !!pipe.id, `mcp ${mcp.id}, pipeline ${pipe.id}`);
});

await step(1, 'Open the pipeline and add an MCP node', async () => {
  await openApp(`pipelines/all/${pipe.id}`, loc('addNode'));
  await page.getByTestId('pipeline-node-v2-card-greet').waitFor({ timeout: 30000 });
  await wait(1500);
  await loc('addNode').click();
  await loc('menuMcp').waitFor({ timeout: 10000 });
  await wait(500);
  await loc('menuMcp').click();
  await loc('card').waitFor({ timeout: 20000 });
  await wait(1500);
  await expect('exactly one MCP node was added', (await page.locator('[data-testid^=pipeline-node-v2-card-mcp]').count()) === 1, 'one node');
  await expect('the MCP node is on the canvas, not configured', /Not configured/.test(await loc('card').innerText()), 'MCP_1');
  await expect('the node panel asks for an MCP', await loc('picker').isVisible(), 'picker');
});

await step(2, 'Pick the MCP in the node', async () => {
  await loc('picker').click();
  await loc('option').filter({ hasText: mcp.name }).first().click();
  await wait(2500);
  await expect('the node panel shows the MCP name', (await loc('picker').innerText()).includes(mcp.name), mcp.name);
  await expect('a Tool field appears', await loc('panel').getByRole('combobox').first().isVisible(), 'Tool');
});

await step(3, 'Choose the tool read_wiki_structure', async () => {
  await loc('panel').getByRole('combobox').first().click();
  for (const t of ['ask_wiki_question', 'read_wiki_contents', 'read_wiki_structure'])
    await expect(`tool ${t} is offered`, await page.getByRole('option', { name: t, exact: true }).isVisible(), t);
  await page.getByRole('option', { name: 'read_wiki_structure', exact: true }).click();
  await wait(1500);
  await expect('the card shows MCP › tool', /read_wiki_structure/.test(await loc('card').innerText()), (await loc('card').innerText()).replace(/\s+/g, ' '));
  await expect('no admission warning is left', (await page.getByTestId('node-admission-issues').count()) === 0, 'none');
  await shot('3-node', page.locator('main'));
});

await step(4, 'Make it the entrypoint, map the input in YAML, save', async () => {
  await loc('entry').click();
  await loc('yaml').click();
  await wait(1000);
  const ed = loc('panel').locator('.cm-content').first();
  await ed.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.insertText(`id: MCP_1\ntype: mcp\ntoolkit_name: ${mcp.name}\ninput_mapping:\n  repoName:\n    type: fixed\n    value: facebook/react\ninput: []\noutput: []\ntransition: END\nstructured_output: false\ntool: read_wiki_structure`);
  await wait(1000);
  await loc('flow').click();
  await wait(800);
  await expect('the node is the entrypoint', /Entrypoint/.test(await loc('card').innerText()), 'Entrypoint');
  await expect('Save is enabled', await poll(() => loc('save').isEnabled(), Boolean, 10000, 500), 'enabled');
  await loc('save').click();
  await expect('Save is disabled after saving', await poll(() => loc('save').isDisabled(), Boolean, 20000, 500), 'saved');
});

await step(5, 'Reload: the node and the attached MCP are kept', async () => {
  await openApp(`pipelines/all/${pipe.id}`, loc('addNode'));
  await loc('card').waitFor({ timeout: 30000 });
  await expect('the card keeps the MCP and the tool', /read_wiki_structure/.test(await loc('card').innerText()), (await loc('card').innerText()).replace(/\s+/g, ' '));
  const tools = await page.getByTestId('agent-toolkits-section').innerText();
  await expect('the MCP is listed in the pipeline Tools', tools.includes(mcp.name), tools.replace(/\s+/g, ' ').slice(0, 120));
});

await step(6, 'Test Pipeline: the run calls the MCP tool', async () => {
  await loc('test').click();
  await composer().waitFor({ timeout: 30000 });
  await send('go');
  const r = await waitReply(null, 150000);
  await wait(1500);
  const msg = await lastMessage();
  const worked = msg.getByRole('button', { name: /Worked for|Thought for/ }).first();
  if (await worked.count()) { await worked.click(); await wait(1200); }
  await shot('6-run', msg);
  const full = await msg.innerText();
  await expect('the run shows the MCP tool call', /read_wiki_structure/.test(full), full.slice(0, 160));
  await expect('the run lists page titles of the repository', /React/.test(full) && full.length > 40, r.text.slice(0, 160));
});

await step(7, 'Change the node tool to read_wiki_contents', async () => {
  await loc('card').click();
  await loc('panel').waitFor({ timeout: 15000 });
  await pickTool('read_wiki_contents');
  await expect('the card shows the new tool', /read_wiki_contents/.test(await loc('card').innerText()), (await loc('card').innerText()).replace(/\s+/g, ' '));
});
