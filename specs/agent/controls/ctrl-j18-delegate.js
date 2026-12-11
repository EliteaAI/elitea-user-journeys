// CTRL j18 — does the ORIGINAL team (project PID) delegate to its sub-agent, and does the latest FORK show the sub-agent under Tools?
// Separates "delegation is broken" from "the fork lost the sub-agent link" (UJ-AGENT-018 step 7).
// Repro: ./run.sh ctrl-j18-delegate
const SECOND_PID = '23';
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, id);
async function chat(text, rx, timeout = 180000) {
  const box = page.getByTestId('agent-test-chat').getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 30000 });
  await box.click(); await box.fill(text); await box.press('Enter');
  await poll(() => messages().count(), n => n >= 2, 20000, 500);
  return waitReply(rx, timeout);
}
const approve = async () => {
  // a delegation approval window may appear; accept it like a user would
  const b = page.getByRole('button', { name: /Approve|Authorize/i }).first();
  if (await b.isVisible().catch(() => false)) await b.click().catch(() => {});
};

await step(1, 'Original team in project PID: ask it to use its sub-agent', async () => {
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`)).json?.rows || []).filter(r => /^QA5-team-\d+$/.test(r.name)).sort((a, b) => Number(b.id) - Number(a.id));
  const team = rows[0];
  info('original team', team && `${team.id} ${team.name}`);
  await openApp(`agents/all/${team.id}`, page.getByTestId('agent-toolkits-section'));
  const tools = await page.getByTestId('agent-toolkits-section').innerText();
  await expect('the original shows its sub-agent under Tools', /QA5-team-child/.test(tools), tools.slice(0, 200));
  const r = await chat('Who are you? Use your sub-agent.', /TEAM-/);
  await approve();
  const r2 = await waitReply(/TCHILD/, 60000).catch(() => null);
  const txt = (r2 || r)?.text || '';
  info('original reply', txt.slice(-300));
  await expect('the original delegates: reply carries the sub-agent marker', /Ref: TCHILD/.test(txt), txt.slice(-300));
  await shot('ctrl-j18-original');
});

await step(2, 'Latest fork in the second project: sub-agent under Tools?', async () => {
  await setProject(SECOND_PID);
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${SECOND_PID}?limit=100`)).json?.rows || []).filter(r => /^QA5-team-\d+$/.test(r.name)).sort((a, b) => Number(b.id) - Number(a.id));
  const fork = rows[0];
  info('latest fork', fork && `${fork.id} ${fork.name}`);
  await page.goto(`${BASE}/app/agents/all/${fork.id}`, { timeout: 60000 });
  await page.getByTestId('agent-toolkits-section').waitFor({ timeout: 40000 });
  await wait(2000);
  const tools = await page.getByTestId('agent-toolkits-section').innerText();
  info('fork Tools', tools.slice(0, 300));
  await expect('the fork shows the sub-agent under Tools', /QA5-team-child/.test(tools), tools.slice(0, 300));
  await shot('ctrl-j18-fork-tools');
  await setProject(String(PID));
});
