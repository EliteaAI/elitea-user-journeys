// UJ-SKILL-011 — Tune how a skill runs · journey doc journeys/skill/UJ-SKILL-011-run-settings.md · run: ./run.sh UJ-SKILL-011
// SPEC j11-run-settings — Tune how a skill runs: run settings (project context) persist after reload, Test skill runs
//                         the saved skill, a new version keeps the settings, an agent with the skill uses its own model
// Journey:  JOURNEYS.md J11 (UJ-SKILL-011) · feature skills · written 2026-12-11 by maryna-apanasik
// Repro:    ./run.sh 11           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
// Needs:    a default chat model in the project; the skill run-settings UI (accordion "Agent Skills spec & run
//           settings", switch "Ignore project context", elitea-platform PR #3212) in the deployed build
// Fixtures: step 0 (API): skill qa5-tune-<run> (marker TUNE-1011), agent QA5-Tune-Agent-<run>. The switch, Save,
//           reload, Test skill, New version, attach and the agent chat are UI steps.
// Known:    D1 — the deployed build has no run-settings section on the skill page (build predates PR #3212), so
//           steps 1, 3, 4 and the v2 check of step 6 are asserted as the correct behaviour and tagged D1.
//           The skill model / reasoning / max tokens (old Test-panel chip) are gone by design: Test skill runs on the
//           project default model (new docs menus/skills.mdx:27). Step 2 asserts that documented behaviour.
//           D2 — every turn of the Try chat fails with "This agent turn requires the current execution path."
//           (elitea-ng/elitea-platform#3360, closed 2026-12-09, fix not deployed on demo yet); step 5 reply tagged D2.
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const MARK = 'TUNE-1011';
let skill, agent, SKILL, AGENT, noSection = '';
const section = () => page.getByTestId('skill-settings-section');
const ctxSwitch = () => page.getByTestId('skill-ignore-project-context-switch');
const unreachable = async what => { await expect(what, false, `not reachable: ${noSection}`, { defect: 'D1' }); };
const editorTestids = () => page.evaluate(() => [...document.querySelectorAll('main [data-testid]')]
  .map(e => e.dataset.testid).filter(t => /skill|setting|tab/i.test(t)).join(', '));

await step(0, 'Seed the skill and an agent (API)', async () => {
  SKILL = fresh('qa5-tune'); AGENT = fresh('QA5-Tune-Agent');
  skill = await skillFixture(SKILL, 'Use when the user asks anything in this QA5 run-settings test.',
    `Answer in one short sentence. End every answer with the line ${MARK}.`);
  agent = await agentFixture(AGENT, 'You are a QA5 helper. Use your skills when the user asks.');
  await note('fixtures', fixtures);
});

await step(1, 'Open the skill, expand the run settings', async () => {
  await openApp(`skills/all/${skill.id}`, page.getByTestId('skill-instructions-input'));
  const has = await section().isVisible().catch(() => false);
  if (has) {
    const head = section().getByText(/run settings/i).first();
    if (!(await ctxSwitch().isVisible().catch(() => false))) await head.click();
  } else noSection = `the skill page has no run-settings section (testids: ${await editorTestids()})`;
  await shot('1-run-settings', has ? section() : undefined);
  await expect('the accordion "Agent Skills spec & run settings" is on the skill page', has,
    has ? await section().innerText() : noSection, { defect: 'D1' });
  if (!has) return;
  await expect('the switch "Ignore project context" is shown and off',
    (await ctxSwitch().isVisible()) && !(await ctxSwitch().isChecked()), 'switch state');
});

await step(2, "Look for the skill's model", async () => {
  // Documented design (new docs menus/skills.mdx:27): no skill model; Try uses the project default model.
  const modelCtl = await page.locator('main').getByTestId('model-selector-button').count();
  const label = await page.locator('main').getByText(/^(Model|Reasoning|Max tokens)$/i).count();
  await shot('2-no-model');
  await expect('the skill page has no model / reasoning / max-tokens control (Test skill uses the project default model)',
    modelCtl === 0 && label === 0, `model-selector-button: ${modelCtl}, Model/Reasoning/Max tokens labels: ${label}`);
  info('old app', 'Test panel model chip + ⚙ Model settings (Reasoning Low/Medium/High, Max Completion Tokens), saved to the version');
});

await step(3, 'Turn the project context off, Save', async () => {
  if (noSection) return unreachable('Ignore project context on → Save succeeds');
  await ctxSwitch().check();
  await btn('Save').click();
  const saved = await poll(() => btn('Save').isDisabled(), Boolean, 20000);
  await shot('3-saved', section());
  await expect('Save succeeds (Save is disabled again)', saved, 'Save disabled after click');
});

await step(4, 'Reload the page', async () => {
  if (noSection) return unreachable('after a reload the switch "Ignore project context" is still on');
  await page.reload(); await page.getByTestId('skill-instructions-input').waitFor({ timeout: 60000 });
  if (!(await ctxSwitch().isVisible().catch(() => false))) await section().getByText(/run settings/i).first().click();
  const on = await ctxSwitch().isChecked();
  await shot('4-reloaded', section());
  await expect('the switch "Ignore project context" is still on after a reload', on, `checked=${on}`);
});

await step(5, 'Test the skill', async () => {
  await openApp(`skills/all/${skill.id}`, page.getByTestId('skill-test-button'));
  await page.getByTestId('skill-test-button').click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
  const title = await page.getByText(`Try: ${SKILL}`).first().isVisible().catch(() => false);
  const model = (await page.getByTestId('model-selector-name').first().innerText().catch(() => '')).trim();
  info('Test skill chat model (project default)', model);
  await expect(`Test skill opens the chat "Try: ${SKILL}"`, title, page.url());
  await send('Say hello.');
  const r = await waitReply(new RegExp(MARK));
  await shot('5-try-reply', await lastMessage());
  await expect(`the reply ends with ${MARK}`, r.text.includes(MARK), r.text.slice(-200), { defect: 'D2' });
});

await step(6, 'Create version v2', async () => {
  await openApp(`skills/all/${skill.id}`, page.getByTestId('skill-instructions-input'));
  await btn('New version').click();
  await page.getByTestId('skill-version-name-input').fill('v2');
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  const opened = await poll(() => page.getByTestId('version-selector-trigger').innerText().catch(() => ''), t => /v2/.test(t), 30000);
  await page.getByTestId('skill-instructions-input').waitFor({ timeout: 30000 });
  await shot('6-v2');
  await expect('version v2 is created and open', /v2/.test(opened || ''), opened);
  if (noSection) return unreachable('v2 shows "Ignore project context" on (copied from base)');
  if (!(await ctxSwitch().isVisible().catch(() => false))) await section().getByText(/run settings/i).first().click();
  await expect('v2 shows "Ignore project context" on (copied from base)', await ctxSwitch().isChecked(), 'v2 switch');
});

await step(7, 'Chat with an agent that has the skill', async () => {
  await attachSkill(agent.id, skill.id, SKILL);
  await chatWithAgent(agent.id);
  const model = (await page.getByTestId('model-selector-name').first().innerText().catch(() => '')).trim();
  info("agent chat model (the agent's own)", model);
  await send(`Use the ${SKILL} skill: say hello.`);
  const r = await waitReply(new RegExp(MARK));
  await shot('7-agent-reply', await lastMessage());
  await expect(`the agent's reply follows the skill (ends with ${MARK})`, r.text.includes(MARK), r.text.slice(-200));
  info('skill settings vs agent', noSection ? 'the skill has no run settings in this build, so nothing can override the agent' : 'agent model shown above');
});
