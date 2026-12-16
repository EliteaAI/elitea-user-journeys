// UJ-MCP-006 — Give an agent the tools of a remote MCP · journey doc journeys/mcp/UJ-MCP-006-agent-uses-remote-mcp.md · run: ./run.sh UJ-MCP-006
// SPEC j6-agent-uses-remote-mcp — Give an agent the tools of a remote MCP
// Journey:  JOURNEYS.md J6 (UJ-MCP-006) · feature mcps · written 2026-12-16 by factory
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first)
// Needs:    network access from the platform to https://mcp.deepwiki.com/mcp (no login); a chat model on the project
// Fixtures: an MCP toolkit and an agent, over the API (preconditions), fresh() names; the attach, save, chat and remove are UI
// Known:    none
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png · evidence/j6.json

await cleanShots();
let mcp, agent;
var L = {
  addMcp: () => page.getByTestId('agent-add-mcp-button'),
  tabs: t => page.getByTestId('agent-toolkits-section').getByRole('button', { name: t, exact: true }),
  card: () => page.getByTestId('agent-toolkit-card'),
  showTools: () => page.getByTestId('base-card-body-toggle').first(),
  del: () => page.getByTestId('agent-toolkit-delete-button').first(),
  save: () => page.getByRole('button', { name: 'Save', exact: true }).first(),
  menuItem: n => page.getByRole('menuitem', { name: n, exact: true }),
  confirm: () => page.getByRole('dialog').getByRole('button', { name: /^(Remove|Delete|Confirm|Yes)$/ }),
};

await step(0, 'Seed an MCP and an agent (API)', async () => {
  mcp = await fixture('mcp', {
    list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-mcp-006'), settings: { url: 'https://mcp.deepwiki.com/mcp', timeout: 300, cache_ttl: 300, enable_caching: true, ssl_verify: true,
      selected_tools: ['ask_wiki_question', 'read_wiki_contents', 'read_wiki_structure'] } },
  });
  agent = await agentFixture(fresh('QA5-agent-006'), 'You are a concise assistant. When asked about a GitHub repository, use the MCP tools to answer.');
  await note('fixtures', fixtures);
  await expect('fixtures exist', !!mcp.id && !!agent.id, `mcp ${mcp.id}, agent ${agent.id}`);
});

await step(1, 'Open the agent: Tools section with its four tabs', async () => {
  await openApp(`agents/all/${agent.id}`, loc('addMcp'));
  for (const t of ['Toolkit', 'MCP', 'Agent', 'Pipeline']) await expect(`tab ${t} is visible`, await loc('tabs', t).isVisible(), t);
  await expect('no MCP is attached yet', (await loc('card').count()) === 0, 'no card');
});

await step(2, 'Attach the MCP from the MCP tab', async () => {
  await loc('addMcp').click();
  await loc('menuItem', mcp.name).click({ timeout: 15000 });
  await loc('card').first().waitFor({ timeout: 20000 });
  await expect('the MCP card shows the MCP name', (await loc('card').first().innerText()).includes(mcp.name), mcp.name);
});

await step(3, 'Show its tools, then save the agent', async () => {
  await loc('showTools').click();
  await expect('the three tools are listed', await poll(async () => {
    const t = await loc('card').first().innerText();
    return /Ask wiki question/.test(t) && /Read wiki contents/.test(t) && /Read wiki structure/.test(t);
  }, Boolean, 20000, 500), 'ask / read contents / read structure');
  await shot('3-tools', page.locator('main'));
  if (await loc('save').isEnabled()) { await loc('save').click(); await wait(2500); }
  await expect('Save is disabled when nothing is pending', await poll(() => loc('save').isDisabled(), Boolean, 15000, 500), 'saved');
});

await step(4, 'Reload: the MCP is still attached', async () => {
  await openApp(`agents/all/${agent.id}`, loc('addMcp'));
  await loc('card').first().waitFor({ timeout: 30000 });
  await expect('the MCP card is still there', (await loc('card').first().innerText()).includes(mcp.name), mcp.name);
});

await step(5, 'Chat with the agent: it calls the MCP tool', async () => {
  await loc('card').first().waitFor({ timeout: 10000 });
  await page.getByTestId('chat-with-agent-button').click().catch(async () => { await chatWithAgent(agent.id); });
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
  await send('Using the MCP tool, list the documentation page titles of the GitHub repository facebook/react. Reply with the first 3 titles.');
  const r = await waitReply(null, 150000);
  await wait(1500);
  const msg = await lastMessage();
  const worked = msg.getByRole('button', { name: /Worked for/ }).first();
  if (await worked.count()) { await worked.click(); await wait(1200); }
  await shot('5-reply', msg);
  const full = await msg.innerText();
  await expect('the reply names the MCP tool that was called', /read_wiki_structure|wiki_structure|Read wiki structure/i.test(full), full.slice(0, 160));
  await expect('the reply lists page titles of the repository', /React/.test(r.text) && r.text.length > 40, r.text.slice(0, 160));
});

await step(6, 'Remove the MCP from the agent', async () => {
  await openApp(`agents/all/${agent.id}`, loc('addMcp'));
  await loc('card').first().waitFor({ timeout: 30000 });
  await loc('del').click();
  if (await loc('confirm').count()) await loc('confirm').first().click();
  await expect('the MCP card is gone', await poll(async () => (await loc('card').count()) === 0, Boolean, 20000, 500), 'no card');
  if (await loc('save').isEnabled()) { await loc('save').click(); await wait(2500); }
  await openApp(`agents/all/${agent.id}`, loc('addMcp'));
  await expect('after reload no MCP is attached', (await loc('card').count()) === 0, 'no card');
});
