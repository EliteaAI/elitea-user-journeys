// UJ-GOVERNANCE-020 — Control who the agent acts for and with which credentials · journey doc journeys/governance/UJ-GOVERNANCE-020-credential-governance.md · run: ./run.sh UJ-GOVERNANCE-020
// SPEC j20-credential-governance — UJ-GOVERNANCE-020: control who the agent acts for and with which credentials — governance
//           mode, an identity per approved agent version, credential grants with four-eyes approval, revoke, suspend
// Journey:  JOURNEYS.md J20 (UJ-GOVERNANCE-020) · feature eval-framework · written 2026-12-19 by aliaksandr-valadzko
// Repro:    ./run.sh 20           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 20
// Needs:    a platform admin session (Admin → Agent registry, Delegations awaiting review, Credential inventory, Kill
//           switch) who is also the project admin (Stop agent on the agent page); a chat model; https://postman-echo.com
//           reachable (the slow tool). Revoking a PAT is a "dangerous" admin action (reason + typed name), not a critical
//           one, so no fresh sign-in is expected; if the console asks for one, step 6 records BLOCKED.
// Fixtures: step 0 over the API, fresh() names: toolkit qa5-evl20-delay-<run> (waitSeconds); agent QA5-evl20-slow-<run>
//           (has the toolkit; Ref: EVL20-1-<run>); agent QA5-evl20-lead-<run> (no toolkit) with the slow agent attached
//           as a sub-agent → a pending delegation grant; a throwaway personal access token qa5-evl20-pat-<run> (2 h).
// Expected: old app (dev 564, Admin Portal → Governance): mode Off / Audit only / Enforce with policy revision and
//           change note (dev stays Off: preflight "Identity verifier not configured", Save disabled); per agent version
//           an identity Draft → Pending approval; "Approve & activate" disabled for the requester ("You made the current
//           request for this identity; another operator must approve it."); Create grant = agent identity × toolkit ×
//           credential × user, approved by another operator; Retire/suspend stops admitted runs and revokes the grants.
//           New app: no mode switch (boot flag), no identity / grant UI (P6); delegation review, credential revoke and
//           the kill switch exist and are verified here.
// Known:    P6 (steps 1, 2, 4, 5): no agent identity UI, no Off/Audit only/Enforce switch, no credential-grant UI,
//           four-eyes only under the boot-time governed profile.
// Cleanup:  step 9 resumes the agent; the PAT is revoked in step 6 (and expires in 2 h anyway); qa5 agents stay.
// Evidence: evidence/j20-<VERDICT>.webm · evidence/j20-<step>.png · evidence/j20.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
const MARK = `Ref: EVL20-1-${RUN}`;
const DELAY = `openapi: 3.0.3
info:
  title: Postman Echo delay (qa5 J20 fixture)
  version: "1.0"
servers:
  - url: https://postman-echo.com
paths:
  /delay/{seconds}:
    get:
      operationId: waitSeconds
      summary: Wait the given number of seconds (0-10) and return {"delay":"<seconds>"}.
      parameters:
        - { name: seconds, in: path, required: true, schema: { type: integer, minimum: 0, maximum: 10 } }
      responses: { "200": { description: Waited } }
`;
const SLOW_INSTR = 'You are a patient checker. For EVERY user message: call the waitSeconds tool with seconds 10, then call it ' +
  'again with seconds 10, then a third time with seconds 10 (one call per turn, never skip a call). After the third call reply ' +
  `"done" and end with a line that is exactly: ${MARK}`;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  main: () => page.locator('main').first(),
  adminLinks: () => page.locator('a[href*="/admin/app/"]'),
  registryTable: () => page.getByTestId('agent-registry-table'),
  registryProject: () => page.getByTestId('agent-registry-filter-project'),
  delegationSummary: () => page.getByTestId('delegation-review-summary'),
  delegationProject: pid => page.getByTestId(`delegation-review-project-${pid}`),
  delegationOpen: (pid, app) => page.getByTestId(`delegation-review-open-${pid}-${app}`),
  grantStatus: () => page.getByTestId('delegation-grant-status').first(),
  grantReview: () => page.getByTestId('delegation-review-button').first(),
  grantDialog: () => page.getByTestId('delegation-review-dialog'),
  dialogBtn: name => page.getByRole('dialog').last().getByRole('button', { name, exact: true }),
  invTable: () => page.getByTestId('credential-inventory-table'),
  invRow: id => page.getByTestId(`credential-inventory-row-pat-${id}`),
  invRevoke: id => page.getByTestId(`credential-inventory-revoke-pat-${id}`),
  invNext: () => page.getByRole('button', { name: 'Next', exact: true }),
  dangerCode: () => page.getByTestId('admin-dangerous-reason-code'),
  dangerText: () => page.getByTestId('admin-dangerous-reason-text'),
  dangerTarget: () => page.getByTestId('admin-dangerous-target'),
  dangerConfirm: () => page.getByTestId('admin-dangerous-confirm'),
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  stopAgent: () => page.getByTestId('stop-agent-button'),
  stopReason: () => page.getByTestId('stop-agent-reason'),
  stopConfirm: () => page.getByTestId('stop-agent-confirm'),
  stoppedChip: () => page.getByTestId('agent-stopped-chip'),
  resumeAgent: () => page.getByRole('button', { name: 'Resume agent', exact: true }),
  killTable: () => page.getByTestId('kill-switch-table'),
};
let tk, slow, lead, pat, chatUrl;
const flat = s => (s || '').replace(/​/g, '').replace(/\s+/g, ' ').trim();
const IDENT = /agent identit|Create identity|Pending approval|Approve & activate/i;
const GRANT = /Create grant|New grant|Grant (a )?credential/i;

await step(0, 'Seed fixtures (API): slow-tool toolkit, slow agent, lead agent with the slow agent as sub-agent (pending delegation), throwaway PAT', async () => {
  tk = await fixture('toolkit', { list: `/elitea_core/tools/prompt_lib/${PID}?limit=100`, create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { type: 'openapi', name: fresh('qa5-evl20-delay'), settings: { spec: DELAY, base_url: 'https://postman-echo.com', selected_tools: ['waitSeconds'] } } });
  const agent = (name, instructions, description) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions, tags: ['qa5'] }] } });
  slow = await agent(fresh('QA5-evl20-slow'), SLOW_INSTR, 'QA5 J20: waits 3 × 10 s on a tool (kill switch target).');
  const slowV = fixtures[slow.name].versions[0].id;
  const r = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: Number(slow.id), entity_version_id: Number(slowV), entity_type: 'agent', has_relation: true });
  if (r.status >= 300) throw new Error(`attach toolkit: HTTP ${r.status}`);
  lead = await agent(fresh('QA5-evl20-lead'), `You hand every task to your sub-agent. ${MARK}`, 'QA5 J20: calls the slow agent (delegation grant).');
  const leadV = fixtures[lead.name].versions[0].id;
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${slow.id}/${slowV}`, { application_id: Number(lead.id), version_id: Number(leadV), has_relation: true });
  if (rel.status >= 300) throw new Error(`attach sub-agent: HTTP ${rel.status} ${JSON.stringify(rel.json).slice(0, 200)}`);
  const c = await api('POST', '/auth/token/', { name: fresh('qa5-evl20-pat'), expires: { measure: 'hours', value: 2 } });
  if (c.status >= 300) throw new Error(`PAT: HTTP ${c.status}`);
  const list = (await api('GET', '/auth/token/')).json || [];
  pat = (Array.isArray(list) ? list : []).find(t => t.name === fresh('qa5-evl20-pat'));
  if (!pat) throw new Error('PAT not listed after create');
  fixtures[pat.name] = { kind: 'pat', id: String(pat.id), versions: [] };   // id + name only, never the token value
  await note('fixtures', fixtures);
});

await step(1, 'Admin console: governance areas — and a credential governance mode Off / Audit only / Enforce', async () => {
  await page.goto(`${BASE}/admin/app/governance`, { timeout: 60000 });
  await loc('main').waitFor({ timeout: 30000 });
  await wait(4000);
  const links = await loc('adminLinks').evaluateAll(as => [...new Set(as.map(a => a.innerText.trim()).filter(Boolean))]);
  const t = flat(await loc('main').innerText().catch(() => ''));
  info('admin areas', links);
  info('LLM Governance page', t.slice(0, 300));
  await shot('1-admin-governance', loc('main'));
  await expect('the admin console lists Agent registry, Delegations awaiting review, Credential inventory and Kill switch',
    ['Agent registry', 'Delegations awaiting review', 'Credential inventory', 'Kill switch'].every(x => links.includes(x)), links);
  await expect('a credential governance mode can be switched: Off / Audit only / Enforce, with a policy revision and a change note (old: `old/j20-1-overview.png`)',
    /Audit only/.test(t) && /\bEnforce\b/.test(t), t.slice(0, 200), { defect: 'P6' });
});

await step(2, 'Agent registry: each agent version has its own agent identity (state, approval)', async () => {
  await page.goto(`${BASE}/admin/app/agent-registry`, { timeout: 60000 });
  await loc('registryTable').waitFor({ timeout: 30000 });
  await loc('registryProject').fill(String(PID));
  await poll(async () => flat(await loc('registryTable').innerText().catch(() => '')), s => s.includes(lead.name) || s.includes(slow.name), 30000, 1000);
  const t = flat(await loc('registryTable').innerText().catch(() => ''));
  const head = (t.match(/^.*?Data classes/) || [''])[0];
  info('registry columns', head);
  await shot('2-registry', loc('main'));
  await expect('the registry lists this project\'s new agents (risk tier, certification)', t.includes(slow.name) && /Risk tier/.test(head), t.slice(0, 200));
  await expect('each agent version shows its agent identity (Draft / Pending approval / Active) and a Create identity action (old: `old/j20-3-identity-draft.png`)',
    IDENT.test(t + ' ' + flat(await loc('main').innerText().catch(() => ''))), head, { defect: 'P6' });
});

await step(3, 'Delegations awaiting review: the lead agent\'s pending grant is listed and opens on the agent', async () => {
  await page.goto(`${BASE}/admin/app/delegation-review`, { timeout: 60000 });
  await loc('delegationSummary').waitFor({ timeout: 30000 });
  await wait(2500);
  const row = flat(await loc('delegationProject', PID).innerText().catch(() => ''));
  const mode = flat(await page.getByTestId('delegation-review-mode').innerText().catch(() => ''));
  info('project row', row);
  info('delegation mode notice', mode);
  await shot('3-delegation-review', loc('main'));
  await expect(`project ${PID} row lists ${lead.name} with "1 to approve"`, row.includes(lead.name) && /1 to approve/.test(row), row.slice(0, 300));
  await loc('delegationOpen', PID, lead.id).click();
  await loc('versionTrigger').waitFor({ timeout: 30000 });
  await poll(() => loc('grantStatus').count(), n => n > 0, 30000, 1000);
  const st = await loc('grantStatus').getAttribute('data-grant-state').catch(() => null);
  const label = flat(await loc('grantStatus').innerText().catch(() => ''));
  info('grant status', `${st} · ${label}`);
  await shot('3-agent-grant', loc('main'));
  await expect('the lead agent shows the delegation as pending with Review delegation', st === 'pending' && /Review delegation/.test(label), `${st} · ${label}`);
});

await step(4, 'Four-eyes: the proposer opens the grant — a different approver must decide it', async () => {
  await loc('grantReview').click();
  await loc('grantDialog').waitFor({ timeout: 20000 });
  await wait(1200);
  const t = flat(await loc('grantDialog').innerText());
  const btns = await page.getByRole('dialog').last().getByRole('button').allInnerTexts();
  info('review dialog', t.slice(0, 500));
  info('dialog buttons', btns);
  await shot('4-review-dialog', page.getByRole('dialog').last());
  await expect('the review lists what the sub-agent can use (Tools: waitSeconds)', /waitSeconds/.test(t), t.slice(0, 200));
  await expect('the proposer cannot approve their own grant: "A different approver decides this" and no Approve button (old: "Approve & activate" disabled — "another operator must approve it", `old/j20-4-four-eyes.png`)',
    /different approver/i.test(t) && !btns.some(b => /^Approve$/.test(b.trim())), { text: t.slice(0, 160), btns }, { defect: 'P6' });
});

await step(5, 'Grant decided: the delegation is approved; no agent × credential × person grant can be created in the UI', async () => {
  const approve = loc('dialogBtn', 'Approve');
  if (await approve.isEnabled().catch(() => false)) {
    await approve.click();
    await poll(async () => loc('grantStatus').getAttribute('data-grant-state').catch(() => null), s => s === 'approved', 30000, 1000);
  } else await page.keyboard.press('Escape');
  await wait(1200);
  const st = await loc('grantStatus').getAttribute('data-grant-state').catch(() => null);
  const label = flat(await loc('grantStatus').innerText().catch(() => ''));
  info('grant status after', `${st} · ${label}`);
  await shot('5-approved', loc('main'));
  await expect('the delegation reads approved on the lead agent', st === 'approved', `${st} · ${label}`);
  await page.goto(`${BASE}/admin/app/credential-inventory`, { timeout: 60000 });
  await loc('invTable').waitFor({ timeout: 30000 });
  await wait(2000);
  const inv = flat(await loc('main').innerText().catch(() => ''));
  await shot('5-inventory', loc('main'));
  await expect('a credential grant (agent identity × toolkit × credential × user, valid until) can be created and sent for approval (old: Create grant, `old/j20-5-create-grant.png`)',
    GRANT.test(inv), inv.slice(0, 200), { defect: 'P6' });
});

await step(6, 'Credential inventory: revoke the throwaway PAT (reason + typed name) — the row is revoked', async () => {
  let found = false;
  for (let i = 0; i < 12 && !found; i++) {
    found = (await loc('invRow', pat.id).count()) > 0;
    if (!found) { if (!(await loc('invNext').isEnabled().catch(() => false))) break; await loc('invNext').click(); await wait(1800); }
  }
  const row = flat(await loc('invRow', pat.id).innerText().catch(() => ''));
  info('PAT row', row);
  await expect(`the inventory lists ${pat.name} as a Personal access token with Revoke`, found && row.includes(pat.name) && /Revoke/.test(row), row);
  await loc('invRevoke', pat.id).click();
  await loc('dangerConfirm').waitFor({ timeout: 15000 });
  await loc('dangerCode').selectOption('other');
  await loc('dangerText').fill('QA5 J20: revoke a throwaway token');
  if (await loc('dangerTarget').count()) await loc('dangerTarget').fill(pat.name);
  const dlg = flat(await page.getByRole('dialog').last().innerText().catch(() => ''));
  info('revoke dialog', dlg.slice(0, 400));
  await shot('6-revoke-dialog', page.getByRole('dialog').last());
  await loc('dangerConfirm').click();
  await wait(4000);
  const reauth = /Sign in to your account/i.test(flat(await page.locator('body').innerText().catch(() => '')));
  if (reauth) { info('BLOCKED', 'fresh sign-in asked for the revoke'); await shot('6-reauth', loc('main')); }
  const after = flat(await loc('invRow', pat.id).innerText().catch(() => '(row gone)'));
  info('PAT row after', after);
  await shot('6-revoked', loc('main'));
  await expect('the revoked PAT no longer offers Revoke (revoked / gone from the active list)', !reauth && !/Revoke$/.test(after), after);
});

await step(7, 'Kill switch on my own agent: start a slow chat, Stop agent — the run in flight is cancelled', async () => {
  await chatWithAgent(slow.id);
  chatUrl = page.url();
  await send('Please run your check now.');
  const running = await poll(() => stopBtn().isVisible().catch(() => false), v => v, 30000, 500);
  info('chat running before stop', running);
  await wait(4000);
  await openApp(`agents/all/${slow.id}`, loc('stopAgent'));
  await loc('stopAgent').click();
  await loc('stopReason').fill('QA5 J20 kill switch test');
  await shot('7-stop-dialog', page.getByRole('dialog').last());
  await loc('stopConfirm').click();
  await poll(() => loc('stoppedChip').count(), n => n > 0, 30000, 1000);
  const chip = flat(await loc('stoppedChip').innerText().catch(() => ''));
  info('agent chip', chip);
  await shot('7-stopped', loc('main'));
  await expect('the agent page shows "Agent stopped" with Resume agent', /Agent stopped/.test(chip) && (await loc('resumeAgent').count()) > 0, chip);
  await page.goto(`${BASE}/admin/app/kill-switch`, { timeout: 60000 });
  await loc('killTable').waitFor({ timeout: 30000 });
  await wait(2500);
  const krow = flat(await page.getByTestId(/^kill-switch-row-/).filter({ hasText: `agent ${slow.id}` }).filter({ hasText: `Project ${PID}` }).first().innerText().catch(() => ''));
  info('kill switch row', krow);
  await shot('7-kill-switch', loc('main'));
  await expect(`Kill switch lists Agent · Project ${PID}, agent ${slow.id} · the reason · Runs cancelled 1`,
    /QA5 J20 kill switch test/.test(krow) && Number((krow.match(/(\d+) (Any administrator|A platform administrator|A second platform administrator)/) || [])[1]) >= 1, krow);
});

await step(8, 'The stopped agent: its chat run ended and a new message is refused', async () => {
  await page.goto(chatUrl, { timeout: 60000 });
  await composer().waitFor({ timeout: 30000 });
  await wait(3000);
  const before = flat(await (await lastMessage()).innerText().catch(() => ''));
  info('interrupted reply', before.slice(-300));
  await expect('the in-flight reply did not finish (no marker, no "done")', !before.includes(MARK), before.slice(-200));
  await send('Please run your check again.');
  await wait(8000);
  const t = flat(await (await lastMessage()).innerText().catch(() => ''));
  const pageHit = await waitText(/suspend|stopped|refus|not allowed/i, 20000);
  info('refusal', t.slice(-300));
  await shot('8-refused', loc('main'));
  await expect('the new turn is refused, naming the stop/suspension', pageHit && !t.includes(MARK), t.slice(-200));
});

await step(9, 'Turn the kill switch back off: Resume agent — the agent runs again', async () => {
  await openApp(`agents/all/${slow.id}`, loc('versionTrigger'));
  await poll(() => loc('resumeAgent').count(), n => n > 0, 20000, 1000);
  await loc('resumeAgent').click();
  await poll(() => loc('stopAgent').count(), n => n > 0, 30000, 1000);
  await shot('9-resumed', loc('main'));
  await expect('Stop agent is offered again (no "Agent stopped" chip)', (await loc('stopAgent').count()) > 0 && (await loc('stoppedChip').count()) === 0, await loc('stoppedChip').count());
});

return finish();
