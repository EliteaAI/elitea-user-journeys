// UJ-MCP-017 — Log in and out of an OAuth MCP from its page; the status stays accurate · journey doc journeys/mcp/UJ-MCP-017-mcp-login-logout-oauth.md · run: ./run.sh UJ-MCP-017
// SPEC j10-mcp-login-logout-oauth — Log in and out of an OAuth MCP from the toolkit page; status stays accurate
// Journey:  JOURNEYS.md J10 (UJ-MCP-017) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 10            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           RUN_SESSION=pj10 ./run.sh 10
// Needs:    secret `git_secret` in the project; the tester authorised the GitHub OAuth app once on this app (the grant is reused,
//           the GitHub tab then closes on its own, no click). GitHub Copilot MCP https://api.githubcopilot.com/mcp reachable.
// Fixtures: step 0 creates QA5-J10-oauth-<stamp> over the API (left behind).
// Known:    #3949 (login ends in "Token exchange failed", mcp_oauth_proxy answers 502) asserted at step 2.
// TMS:      2219 (steps 3-4) · 3832 (3-4) · 3834 (1-4) · 3836 (1-2) · 3838 (1-3). 2220/2236/2237 are Help Center/Onboarding
//           cases are not MCP cases; 2221/2222/2235/2238 were renumbered to 3805/3807/3832/3838.
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json
// Expected = what dev.elitea.ai does (source of truth), see old/j10-*.png.

cleanShots();
let mcp;
var L = {
  login: () => page.getByRole('button', { name: 'Login', exact: true }).first(),
  logout: () => page.getByRole('button', { name: 'Logout', exact: true }).first(),
  dialog: () => page.getByRole('dialog').first(),
  authorize: () => page.getByRole('dialog').getByRole('button', { name: /^Authorize/ }),
  logoutOk: () => page.getByRole('dialog').getByRole('button', { name: /^Log ?out$/ }),
};
const main = () => page.locator('main').innerText();
// "Not Connected" contains "Connected": classify by the whole word
const status = async () => { const t = await main(); return /Not Connected/.test(t) ? 'not-connected' : /Connected/.test(t) ? 'connected' : 'unknown'; };
const openMcp = async id => { await openApp(`mcps/all/${id}`, page.getByText('Load Tools', { exact: true }).first()); await wait(2500); };
const gotit = async () => { const b = page.getByRole('button', { name: 'Got it' }); if (await b.isVisible().catch(() => false)) await b.click().catch(() => {}); };

await step(0, 'Seed fixture (API): an OAuth Remote MCP with client id and git_secret', async () => {
  mcp = await fixture('mcp', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=200`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'mcp', name: fresh('QA5-J10-oauth'), description: 'QA5 J10 fixture',
      settings: { url: 'https://api.githubcopilot.com/mcp', client_id: 'Ov23li9kUc0pwGujNoxh', client_secret: '{{secret.git_secret}}',
        timeout: 300, cache_ttl: 300, ssl_verify: true, enable_caching: true, selected_tools: [], max_tool_description_length: 240 } } });
  await note('fixtures', fixtures);
});

await step(1, 'Open the MCP before logging in: status Not Connected with a Login button (3836, 3834, 3838)', async () => {
  await openMcp(mcp.id);
  await gotit();
  await expect('status reads Not Connected', (await status()) === 'not-connected', (await main()).match(/Not Connected|Connected/g)?.join(','));
  await expect('a Login button is visible and no Logout button', (await L.login().isVisible()) && !(await L.logout().isVisible().catch(() => false)), 'Login/Logout');
});

await step(2, 'Click Login, authorise (grant reused), status becomes Connected with Logout (3836, 3838)', async () => {
  await L.login().click();
  await wait(1500);
  const dlg = await L.dialog().isVisible().catch(() => false);
  info('dev goes straight to GitHub on Login; NG first shows an MCP Authorization dialog', dlg ? (await L.dialog().innerText()).slice(0, 200) : 'no dialog');
  if (dlg) { await gotit(); await L.authorize().click(); }
  await poll(async () => (await status()) === 'connected' || /Token exchange failed|failed/i.test(await page.locator('body').innerText()), Boolean, 45000, 1000).catch(() => {});
  await wait(1500);
  const body = await page.locator('body').innerText();
  await shot('2-after-login');
  // #3949 is itself the 502 on mcp_oauth_proxy: keep it as evidence, but do not let it make the run look like an outage (env probe is OK)
  const oauth502 = serverErrors.filter(e => /mcp_oauth_proxy/.test(e.url));
  info('#3949: token exchange answered 5xx (dev: 200)', JSON.stringify(oauth502));
  for (const e of oauth502) serverErrors.splice(serverErrors.indexOf(e), 1);
  await expect('after Login and authorise the status is Connected', (await status()) === 'connected', (await status()) + ' | ' + (body.match(/Token exchange failed|Authorization failed|failed/i) || ['no error text'])[0], { defect: '#3949' });
  await expect('a Logout button replaces Login', await L.logout().isVisible().catch(() => false), 'Logout visible: ' + (await L.logout().isVisible().catch(() => false)), { defect: '#3949' });
});

await step(3, 'Reload: status stays accurate (3834, TMS 0728)', async () => {
  if (await L.dialog().isVisible().catch(() => false)) { await page.keyboard.press('Escape'); await wait(500); }
  const before = await status();
  await openMcp(mcp.id);
  await gotit();
  const after = await status();
  await expect('status after reload equals status before reload', before === after, `${before} -> ${after}`);
  await expect('after reload the MCP is still Connected', after === 'connected', after, { defect: '#3949' });
});

await step(4, 'Click Logout and confirm: Login comes back, status Not Connected (2219, 3832, 3834, 3838)', async () => {
  const has = await L.logout().isVisible().catch(() => false);
  if (!has) { info('Logout not reachable on NG: the login in step 2 never completed (#3949), so logout cannot be exercised', await status()); }
  await expect('a Logout button is available to click', has, 'Logout visible: ' + has, { defect: '#3949' });
  if (has) {
    await L.logout().click();
    await wait(1000);
    if (await L.logoutOk().isVisible().catch(() => false)) { info('confirm dialog (dev: "Are you sure to log out?")', (await L.dialog().innerText()).slice(0, 160)); await L.logoutOk().click(); }
    await poll(status, s => s === 'not-connected', 15000, 500).catch(() => {});
    await expect('after Logout the status is Not Connected', (await status()) === 'not-connected', await status());
    await expect('the Login button is back, Logout hidden', (await L.login().isVisible().catch(() => false)) && !(await L.logout().isVisible().catch(() => false)), 'Login/Logout');
  }
});

await step(5, 'List page shows no connection badge; status only on the detail page (3834 steps 2-3, 6, 8)', async () => {
  await openApp('mcps/all', page.getByText(mcp.name).first());
  const t = await main();
  info('list text near the MCP card (dev list has no Connected / Not Connected badge)', t.slice(0, 300));
  await expect('list has no Connected / Not Connected badge, same as dev', !/Connected/.test(t), (t.match(/Not Connected|Connected/g) || ['no badge']).join(','));
});
