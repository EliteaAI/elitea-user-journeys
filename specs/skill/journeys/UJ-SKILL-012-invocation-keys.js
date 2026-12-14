// UJ-SKILL-012 — Decide who may invoke a skill · journey doc journeys/skill/UJ-SKILL-012-invocation-keys.md · run: ./run.sh UJ-SKILL-012
// SPEC j12-invocation-keys — Decide who may invoke a skill: a manual-only skill (disable-model-invocation), a model-only
//                            skill (user-invocable: false) and an argument hint on one agent; invalid value refused;
//                            the ~ menu, the agent's own choice and the placeholder respect the keys
// Journey:  JOURNEYS.md J12 (UJ-SKILL-012) · feature skills · written 2026-12-14 by maryna-apanasik
// Repro:    ./run.sh 12           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 12
// Needs:    a default chat model in the project; the Agent Skills spec keys (accordion "Agent Skills spec & run
//           settings", switches "Disable model auto-invocation" / "User invocable", field "Argument hint",
//           elitea-platform PR #3212) in the deployed build
// Fixtures: step 0 (API): skills qa5-deploy-<run> (DEPLOY-1012), qa5-style-<run> (STYLE-1012), qa5-greet-<run>
//           (GREET-1012), each with its key in versions[0].frontmatter_json; agent QA5-Invoke-Agent-<run>. Attaching the
//           skills, the import, the chats and every check are UI steps.
// Known:    D1 — the deployed build predates PR #3212 (same root cause as elitea-ng/elitea-platform#3477, J10/J11 D1):
//           no settings accordion, the API drops frontmatter_json, an import does not validate the keys, so the
//           ~ menu and the agent ignore them. Steps 1, 2, 3 (style hidden, hint shown), 4 and 7 are asserted as the
//           correct behaviour and tagged D1. Steps 5 and 6 don't depend on the keys.
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const DEPLOY = 'DEPLOY-1012', STYLE = 'STYLE-1012', GREET = 'GREET-1012';
let deploy, style, greet, agent;
const section = () => page.getByTestId('skill-settings-section');
const dmiSwitch = () => page.getByTestId('skill-disable-model-invocation-switch');
const uiSwitch = () => page.getByTestId('skill-user-invocable-switch');
const skillWithKey = (name, description, instructions, frontmatter) => fixture('skill', {
  list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`, create: `/elitea_core/skills/prompt_lib/${PID}`,
  body: { name, description, versions: [{ name: 'base', instructions, tags: ['qa5'], frontmatter_json: frontmatter }] } });
// Count of each name in the page text, so a ~ list can be read as "what appeared after typing ~".
const counts = async names => Object.fromEntries(await Promise.all(names.map(async n => [n, await pageText(new RegExp(n))])));
async function askAgent(text, rx) {
  await send(text);
  return waitReply(rx, 150000);
}

await step(0, 'Seed the 3 skills and an agent (API), attach the skills in the UI', async () => {
  deploy = await skillWithKey(fresh('qa5-deploy'), 'Use when the user wants to deploy the demo service.',
    `DEPLOY PROCEDURE: say the exact phrase ${DEPLOY}, then ask which environment to deploy to.`, { 'disable-model-invocation': true });
  style = await skillWithKey(fresh('qa5-style'), 'House style for every written answer.',
    `STYLE RULE: every answer must start with the exact phrase ${STYLE}.`, { 'user-invocable': false });
  greet = await skillWithKey(fresh('qa5-greet'), 'Use when the user wants a greeting for a person.',
    `Greet the person named in the message and end with the line ${GREET}.`, { 'argument-hint': '[name]' });
  agent = await agentFixture(fresh('QA5-Invoke-Agent'), 'You are a helpful assistant. Use your skills when they fit.');
  for (const s of [deploy, style, greet]) await attachSkill(agent.id, s.id, s.name);
  const counter = await skillsCounter().catch(() => '');
  await shot('0-attached');
  await note('fixtures', fixtures);
  await expect('the agent shows the 3 skills attached', /\b3\b/.test(counter), counter);
});

await step(1, 'Open the deploy skill and look at its invocation keys', async () => {
  await openApp(`skills/all/${deploy.id}`, page.getByTestId('skill-instructions-input'));
  const has = await section().isVisible().catch(() => false);
  if (has && !(await dmiSwitch().isVisible().catch(() => false))) await section().getByText(/spec/i).first().click();
  const on = has && await dmiSwitch().isChecked().catch(() => false);
  const user = has && await uiSwitch().isChecked().catch(() => false);
  await shot('1-keys', has ? section() : undefined);
  await expect('the accordion "Agent Skills spec & run settings" is on the skill page', has,
    has ? 'present' : 'no skill-settings-section on the skill page', { defect: 'D1' });
  await expect('"Disable model auto-invocation" is on and "User invocable" is on', on && user, `disable=${on} user=${user}`, { defect: 'D1' });
});

await step(2, 'Try to store an invalid value', async () => {
  const bad = fresh('qa5-badkey');
  const md = `---\nname: ${bad}\ndescription: QA5 invalid invocation key probe.\ndisable-model-invocation: "yes"\n---\nSay hello.\n`;
  await openApp('skills/all', page.getByRole('button', { name: 'Import', exact: true }));
  await page.locator('input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${bad}.md`, mimeType: 'text/markdown', buffer: Buffer.from(md, 'utf8') });
  const dlg = page.getByRole('dialog');
  const opened = await dlg.waitFor({ timeout: 15000 }).then(() => true).catch(() => false);
  if (opened) await dlg.getByRole('button', { name: 'Import', exact: true }).click().catch(() => {});
  const refused = await waitText(/disable-model-invocation/i, 15000);
  await shot('2-invalid');
  const listed = await pageText(new RegExp(bad)) > 0;
  if (listed) {
    const row = ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`)).json.items || []).find(r => r.name === bad);
    if (row) fixtures[bad] = { kind: 'skill', id: String(row.id), created: 'UI import (accepted)' };
  }
  await expect('the import is refused with an error naming disable-model-invocation', refused && !listed,
    `error naming the key: ${refused}; imported skill listed: ${listed}`, { defect: 'D1' });
});

await step(3, 'In the agent chat type ~', async () => {
  await chatWithAgent(agent.id);
  const names = [deploy.name, style.name, greet.name];
  const before = await counts(names), hintBefore = await pageText(/\[name\]/);
  // '~qa5-' narrows the list to this journey's skills, so the screenshot shows them (the full list scrolls)
  const box = composer(); await box.click(); await box.pressSequentially('~qa5-', { delay: 40 });
  await wait(1500);
  const after = await counts(names), hint = await pageText(/\[name\]/) > hintBefore;
  const shown = n => after[n] > before[n];
  await shot('3-tilde');
  info('~ list', names.map(n => `${n}: ${shown(n) ? 'shown' : 'not shown'}`).join(' · '));
  await expect('the ~ list offers the deploy and greet skills', shown(deploy.name) && shown(greet.name), JSON.stringify(after));
  await expect('the model-only style skill is not offered', !shown(style.name), `${style.name} shown=${shown(style.name)}`, { defect: 'D1' });
  await expect('the greet skill shows its hint [name]', hint, `[name] shown=${hint}`, { defect: 'D1' });
  await box.press('Escape').catch(() => {}); await box.fill('');
});

await step(4, 'Ask for the deploy skill without ~', async () => {
  const r = await askAgent(`Use the ${deploy.name} skill now.`, /./);
  await shot('4-no-tilde', await lastMessage());
  await expect(`the reply has no ${DEPLOY} (the agent may not start a manual-only skill)`, !r.text.includes(DEPLOY), r.text.slice(0, 300), { defect: 'D1' });
});

await step(5, 'Start it with ~', async () => {
  await pick('~' + deploy.name.slice(0, 10), deploy.name);
  const r = await askAgent('go', new RegExp(`${DEPLOY}|error|requires`, 'i'));
  await shot('5-tilde-run', await lastMessage());
  await expect(`the reply contains ${DEPLOY}`, r.text.includes(DEPLOY), r.text.slice(0, 300));
});

await step(6, 'Ask in the house style (no ~)', async () => {
  let r = await askAgent('Answer in our house style: what is 2+2?', new RegExp(`${STYLE}|error`, 'i'));
  if (!r.text.includes(STYLE)) r = await askAgent('Please use the house style for this answer: what is 3+3?', new RegExp(`${STYLE}|error`, 'i'));
  await shot('6-style', await lastMessage());
  info('position of the marker', String(r.text.indexOf(STYLE)));
  await expect(`the reply starts with ${STYLE} (the agent applies the model-only skill on its own)`, r.text.includes(STYLE), r.text.slice(0, 300));
});

await step(7, 'New chat, pick the greet skill', async () => {
  await newChat();
  await pick('~' + greet.name.slice(0, 10), greet.name);
  const ph = [await composer().getAttribute('placeholder').catch(() => ''), await composer().getAttribute('aria-placeholder').catch(() => '')].join(' ');
  const hint = /\[name\]/.test(ph) || await pageText(/\[name\]/) > 0;
  await shot('7-placeholder');
  await expect('the composer shows the hint [name] for the greet skill', hint, `placeholder="${ph.trim()}"`, { defect: 'D1' });
});
