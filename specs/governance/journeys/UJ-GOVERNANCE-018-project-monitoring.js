// UJ-GOVERNANCE-018 — Watch my important agents on real traffic in one place · journey doc journeys/governance/UJ-GOVERNANCE-018-project-monitoring.md · run: ./run.sh UJ-GOVERNANCE-018
// SPEC j18-project-monitoring — UJ-GOVERNANCE-018: watch my important agents on real traffic in one place — a project admin
//           picks agents to monitor (cap 25), one page shows status, score sparkline, change and reason per agent
// Journey:  JOURNEYS.md J18 (UJ-GOVERNANCE-018) · feature eval-framework · written 2026-12-19 by aliaksandr-valadzko
// Repro:    ./run.sh 18           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 18
// Needs:    a project admin who is also an agent/workforce manager (Settings → Agent workforce visible) and a platform
//           admin session (step 5 reads Admin → Agent registry and the admin nav); nothing is changed.
// Fixtures: step 0 over the API, fresh() name: agent QA5-evl18-watch-<run> (v1 ends with Ref: EVL18-1-<run>, tag qa5).
// Expected: old app (dev 823, Settings → Monitoring): Manage agents → picker "A project can monitor up to 25" (26 ticked
//           → "Untick 1 to save", Save disabled); the page lists only the picked agents with tiles Monitored / Passed /
//           Warning / Failed / Not Evaluated, per row Status, Score + sparkline + change ("−1.9", tooltip "vs previous
//           history run"), Reason ("Needs human approval"), Mode, Run link; an editor reads it (no Run all / Analyze /
//           Manage agents, row menu Open agent / Open run, add → 403), a viewer has no Monitoring tab (add/remove → 403).
//           New app: no monitoring page in project settings or admin (S0: settingsSections.ts, adminConsoleAreas.ts).
// Known:    P2 (steps 1–5): no project monitoring page.
// Cleanup:  none (read-only steps; the agent fixture stays, qa5-tagged).
// Evidence: evidence/j18-<VERDICT>.webm · evidence/j18-<step>.png · evidence/j18.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
const MARK = `Ref: EVL18-1-${RUN}`;
const INSTR = `You are a geography helper. Answer in one short sentence. (${MARK})`;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  main: () => page.locator('main').first(),
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  workforceTab: () => page.getByTestId('edit-application-tab-workforce'),
  workforcePolicy: () => page.getByTestId('settings-agent-workforce'),
};
let bot;
const flat = s => (s || '').replace(/​/g, '').replace(/\s+/g, ' ').trim();
const MON = /\bMonitoring\b/;
const WATCH = /Manage agents|monitor up to|Monitored\b|Not Evaluated/i;
const EVAL = /evaluation score|eval(uation)? status|\bPassed\b|\bNot Evaluated\b|score trend|vs previous/i;

await step(0, 'Seed fixtures (API): an agent the admin wants to watch', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl18-watch'), description: 'QA5 J18 agent to be watched on real traffic (project monitoring).',
      type: 'agent', versions: [{ name: 'v1', agent_type: 'openai', instructions: INSTR, tags: ['qa5'], variables: [], tools: [],
        conversation_starters: ['What is the capital of France?'], welcome_message: '' }] } });
  await note('fixtures', fixtures);
});

await step(1, 'Settings: the project settings list a Monitoring page', async () => {
  await openApp('settings/project-general', loc('main'));
  await wait(2500);
  const nav = flat(await loc('main').innerText().catch(() => ''));
  const tabs = (nav.split(' PERSONAL ')[0] || '').replace(/^.*?PROJECT /, '');
  info('project settings tabs', tabs);
  await shot('1-settings', loc('main'));
  await expect('the PROJECT section is shown (General, AI Providers, …)', /General/.test(tabs) && /AI Providers/.test(tabs), tabs.slice(0, 200));
  await expect('a "Monitoring" tab in PROJECT settings (old: Settings → Monitoring, for project admins)', MON.test(tabs), tabs, { defect: 'P2' });
});

await step(2, 'Settings → Monitoring (deep link): the monitoring page with Manage agents and the status tiles', async () => {
  await page.goto(`${BASE}/app/${PID}/settings/monitoring`, { timeout: 60000 }).catch(() => {});
  await wait(4000);
  const url = page.url();
  const t = flat(await loc('main').innerText().catch(() => ''));
  info('landed on', url);
  await shot('2-monitoring-link', loc('main'));
  await expect('the monitoring page opens: Manage agents (cap 25), tiles Monitored / Passed / Warning / Failed / Not Evaluated (old: `old/j18-1-empty.png`)',
    /settings\/monitoring/.test(url) && WATCH.test(t), { url, text: t.slice(0, 160) }, { defect: 'P2' });
});

await step(3, 'Settings → Agent workforce: the closest page — is it a watch list with evaluation status?', async () => {
  await openApp('settings/agent-workforce', loc('workforcePolicy'));
  await wait(2000);
  const t = flat(await loc('workforcePolicy').innerText().catch(() => ''));
  info('Agent workforce', t.slice(0, 500));
  await shot('3-workforce', loc('main'));
  await expect('Agent workforce opens (hire / dismiss policy)', /Hire proposed agents automatically/i.test(t) && /Dismiss agents automatically/i.test(t), t.slice(0, 200));
  await expect('a list of picked agents with evaluation status, score and change (old Monitoring table: `old/j18-5-reason.png`)',
    WATCH.test(t) || EVAL.test(t), t.slice(0, 200), { defect: 'P2' });
});

await step(4, 'Agent → Workforce tab: the per-agent scorecard — runs and failures, not an evaluation score', async () => {
  await openApp(`agents/all/${bot.id}`, loc('versionTrigger'));
  await wait(1500);
  await loc('workforceTab').click();
  await wait(4000);
  const t = flat(await loc('main').innerText().catch(() => ''));
  const card = (t.match(/(Active|Watch|Suspend\w*|Retire\w*)? ?Propose a stage.*?Proposals/) || [t.slice(-600)])[0];
  info('Workforce tab', card.slice(0, 400));
  await shot('4-agent-workforce', loc('main'));
  await expect('the Workforce tab shows the scorecard area (Runs (30 days) / Failure rate, or "No scorecard yet")',
    /No scorecard yet|Runs \(30 days\)|Failure rate/i.test(t), card.slice(0, 200));
  await expect('the agent shows its monitoring status, evaluation score and trend (old: Passed 80.3 −1.9, sparkline)',
    EVAL.test(card), card.slice(0, 200), { defect: 'P2' });
});

await step(5, 'Admin: no agent-monitoring page among the admin areas (Agent registry = risk tier / certification)', async () => {
  await page.goto(`${BASE}/admin/app/agent-registry`, { timeout: 60000 });
  await loc('main').waitFor({ timeout: 30000 });
  await wait(4000);
  const t = flat(await loc('main').innerText().catch(() => ''));
  const head = (t.match(/Project\s+Agent\s+Risk tier.*?Data classes/) || [''])[0];
  const links = await page.locator('a[href*="/admin/app/"]').evaluateAll(as => [...new Set(as.map(a => a.innerText.trim()).filter(Boolean))]);
  info('admin areas', links);
  info('Agent registry columns', head);
  await shot('5-admin-registry', loc('main'));
  await expect('Agent registry lists agents (Risk tier, Certification columns)', /Risk tier/.test(t) && /Certification/.test(t), head || t.slice(0, 200));
  await expect('an admin view of monitored agents with evaluation status (old: Settings → Monitoring; Super Admin source "Monitoring")',
    links.some(l => /monitor/i.test(l)) || EVAL.test(head), links, { defect: 'P2' });
});

return finish();
