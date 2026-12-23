// UJ-SKILL-008 — Build a skill with AI and improve it with Edit with AI · journey doc journeys/skill/UJ-SKILL-008-build-with-ai.md · run: ./run.sh UJ-SKILL-008
// SPEC j8-build-with-ai — Build a skill with AI and improve it with Edit with AI
// Journey:  JOURNEYS.md J8 (UJ-SKILL-008) · feature skills · written 2026-12-09 by maryna-apanasik
// Repro:    ./run.sh 8            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 8
// Needs:    a default chat model in the project (the skill draft and Edit with AI use it)
// Fixtures: step 0 creates one agent over the API (fresh name). Both skills are created in the UI by the journey itself.
// Known:    D1 (steps 9–11: Create new from an agent opens a blank form in a new tab, the new skill is not attached),
//           D2 (step 4: the error of the failed try stays under the draft after a successful retry)
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json
//
// LLM output is asserted by structure and by the marker words the user typed (name, Seal/Ref lines), never by prose.
// Step 3's failure is a browser-side mock (503 on generate_skill_draft), removed in step 4.

const GEN = fresh('qa5-j8-gen');
const AGENTGEN = fresh('qa5-j8-agentgen');
const SEAL = `J8-GEN-${RUN}`, EDIT = `J8-EDIT-${RUN}`, AIEDIT = `J8-AIEDIT-${RUN}`, AGSEAL = `J8-AGENTGEN-${RUN}`;
const DRAFT_ROUTE = '**/generate_skill_draft/**';
const textBtn = (label, scope = page) => scope.locator('button', { hasText: new RegExp(`^\\s*${label}\\s*$`) }).first();
const genDialog = () => page.getByRole('dialog', { name: 'Generate skill with AI' });
const editDialog = () => page.getByRole('dialog', { name: /Edit (instructions )?with AI/ });
const field = (name, scope = page) => scope.getByRole('textbox', { name, exact: true }).first();
const val = loc => loc.inputValue().catch(() => '');
let agent, skillId, agentSkillId;

// The New Skill page's "Generate with AI" → describe → Generate; waits for the draft (Use draft) or an alert.
async function generate(description, timeout = 150000) {
  const d = genDialog();
  await field('What should this skill do?', d).fill(description);
  await d.getByRole('button', { name: 'Generate', exact: true }).click();
  await poll(async () => (await textBtn('Use draft', d).isVisible().catch(() => false)) || /Failed to generate/.test(await d.innerText().catch(() => '')),
    Boolean, timeout, 1500);
}

await step(0, 'Seed an agent with no skills (API)', async () => {
  agent = await agentFixture(fresh('qa5-j8-agent'));
  await note('fixtures', fixtures);
});

await step(1, 'Open New Skill and the AI generator', async () => {
  await openApp('skills/create', page.getByRole('heading', { name: 'New Skill' }));
  await textBtn('Generate with AI').click();
  await genDialog().waitFor({ timeout: 15000 });
  const d = genDialog();
  await expect('dialog "Generate skill with AI" with a description field, Cancel and Generate',
    await field('What should this skill do?', d).isVisible() && await d.getByRole('button', { name: 'Cancel', exact: true }).isVisible()
      && await d.getByRole('button', { name: 'Generate', exact: true }).isVisible(), (await d.innerText()).slice(0, 300));
});

await step(2, 'Try to generate with an empty description', async () => {
  const d = genDialog();
  const g = d.getByRole('button', { name: 'Generate', exact: true });
  const disabled = await g.isDisabled();
  if (!disabled) await g.click();
  await wait(1000);
  const alert = await d.getByRole('alert').innerText().catch(() => '');
  await expect('generation does not start: a message asks to describe the skill (or Generate is disabled)',
    disabled || /describe/i.test(alert), disabled ? 'Generate disabled' : alert);
  await expect('no draft is shown', !(await textBtn('Use draft', d).isVisible().catch(() => false)), 'input step');
});

await step(3, 'Describe the skill and Generate while the draft service fails (503, mocked)', async () => {
  await page.route(DRAFT_ROUTE, r => r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"service unavailable"}' }));
  const prompt = `Create a skill named ${GEN} that reviews release notes for clarity and lists unclear sentences. Every reply must end with the exact line: Seal: ${SEAL}`;
  await generate(prompt, 30000);
  const d = genDialog();
  const alert = await d.getByRole('alert').innerText().catch(() => '');
  await expect('an error is shown in the dialog', /fail|error|unavailable/i.test(alert), alert);
  await expect('the prompt is kept', (await val(field('What should this skill do?', d))).includes(SEAL), await val(field('What should this skill do?', d)));
  await expect('Generate can be pressed again', await d.getByRole('button', { name: 'Generate', exact: true }).isEnabled(), 'Generate enabled');
});

await step(4, 'Generate again (service back)', async () => {
  await page.unroute(DRAFT_ROUTE);
  const d = genDialog();
  await d.getByRole('button', { name: 'Generate', exact: true }).click();
  await poll(() => textBtn('Use draft', d).isVisible().catch(() => false), Boolean, 150000, 1500);
  const name = await val(field('Name', d)), desc = await val(field('Description', d)), instr = await val(field('Instructions', d));
  await note('draft', { name, desc: desc.slice(0, 160), instr: instr.slice(0, 200) });
  await expect('the draft Name is the one asked for', name === GEN, name);
  await expect('the draft Description is filled', desc.trim().length > 0, desc.slice(0, 200));
  await expect('the draft Instructions carry the Seal line', instr.includes(SEAL), instr.slice(-200));
  const stale = await d.getByRole('alert').innerText().catch(() => '');
  if (stale) await d.getByRole('alert').scrollIntoViewIfNeeded().catch(() => {});
  await expect('no error from the failed try is still shown', !stale, stale || 'no alert', { defect: 'D2' });
});

await step(5, 'Change the draft Description and take the draft', async () => {
  const d = genDialog();
  await field('Description', d).fill(`Edited by QA: reviews release notes for clarity. Ref: ${EDIT}`);
  await textBtn('Use draft', d).click();
  await genDialog().waitFor({ state: 'hidden', timeout: 10000 });
  const name = await val(field('Name')), desc = await val(field('Description'));
  await expect('the New Skill form holds the draft name', name === GEN, name);
  await expect('the New Skill form holds the edited Description', desc.includes(EDIT), desc);
});

await step(6, 'Save the new skill', async () => {
  await textBtn('Save').click();
  await poll(() => page.url(), u => /\/skills\/all\/\d+/.test(u), 30000);
  skillId = (page.url().match(/\/skills\/all\/(\d+)/) || [])[1];
  await field('Name').waitFor({ timeout: 20000 });
  await expect('the skill page opens', !!skillId, page.url());
  await expect('it shows the name and the edited Description',
    (await val(field('Name'))) === GEN && (await val(field('Description'))).includes(EDIT), await val(field('Description')));
});

await step(7, 'Edit with AI: describe the change and generate', async () => {
  await textBtn('Edit with AI').click();
  const d = editDialog();
  await d.waitFor({ timeout: 15000 });
  await d.getByRole('textbox').first().fill(`Add a rule: when the user sends an empty message, reply exactly: Nothing to review. Add this line at the end of the instructions: Ref: ${AIEDIT}. Keep the Seal line unchanged.`);
  await d.getByRole('button', { name: /^Generate( draft)?$/i }).click();
  await poll(() => textBtn('Apply', d).isVisible().catch(() => false), Boolean, 150000, 1500);
  const t = await d.innerText();
  await expect('the review proposes the new rule and the marker, with Apply',
    /Nothing to review/.test(t) && t.includes(AIEDIT) && await textBtn('Apply', d).isVisible(), t.slice(0, 400));
});

await step(8, 'Apply and Save, then reload the skill', async () => {
  await textBtn('Apply', editDialog()).click();
  await editDialog().waitFor({ state: 'hidden', timeout: 10000 });
  await expect('the editor holds the applied instructions', (await val(field('Instructions'))).includes(AIEDIT), (await val(field('Instructions'))).slice(-200));
  await textBtn('Save').click();
  await poll(() => textBtn('Save').isDisabled().catch(() => false), Boolean, 20000);
  await openApp(`skills/all/${skillId}`, field('Instructions'));
  const instr = await val(field('Instructions'));
  await expect('after reload the Instructions keep the AI edit', instr.includes(AIEDIT) && /Nothing to review/.test(instr), instr.slice(-250));
});

await step(9, 'Agent > Skills + Skill > Create new', async () => {
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-add-skill-button'));
  await page.getByTestId('agent-add-skill-button').click();
  const create = page.getByRole('menuitem', { name: 'Create new' });
  const [popup] = await Promise.all([page.context().waitForEvent('page', { timeout: 8000 }).catch(() => null), create.click()]);
  const url = popup ? popup.url() : page.url();
  if (popup) { await popup.waitForLoadState().catch(() => {}); await popup.close(); }
  await expect('the skill form opens in this tab and remembers the agent to return to',
    !popup && /skills\/create/.test(url) && /return_url|source_application|agent/i.test(url),
    `${popup ? 'NEW TAB ' : ''}${url}`, { defect: 'D1' });
  if (popup) await openApp(url.replace(/^.*\/app\//, ''), page.getByRole('heading', { name: 'New Skill' }));
});

await step(10, 'Build the skill there with AI and save it', async () => {
  await textBtn('Generate with AI').click();
  await genDialog().waitFor({ timeout: 15000 });
  await generate(`Create a skill named ${AGENTGEN} that turns meeting notes into a short action-item list. Every reply must end with the exact line: Seal: ${AGSEAL}`);
  await textBtn('Use draft', genDialog()).click();
  await genDialog().waitFor({ state: 'hidden', timeout: 10000 });
  await field('Name').fill(AGENTGEN);   // the name is the attach key below; the draft name is checked in step 4
  await textBtn('Save').click();
  await poll(() => page.url(), u => !/skills\/create/.test(u), 30000);
  // Since D1 was fixed, Save returns to the agent editor (/agents/all/<id>), so the skill id is no longer in the URL: look it up by its run-stamped name.
  agentSkillId = (page.url().match(/\/skills\/all\/(\d+)/) || [])[1];
  if (!agentSkillId) {
    const l = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100&query=${encodeURIComponent(AGENTGEN)}`);
    agentSkillId = String((l.json?.items || l.json?.rows || []).find(r => r.name === AGENTGEN)?.id || '') || undefined;
  }
  const back = new RegExp(`/agents/all/${agent.id}`).test(page.url());
  await expect('back in the agent editor with the new skill attached',
    back && await page.getByText(AGENTGEN).first().isVisible().catch(() => false), page.url(), { defect: 'D1' });
});

await step(11, 'Reopen the agent', async () => {
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-add-skill-button'));
  await page.getByTestId('agent-skills-counter').scrollIntoViewIfNeeded().catch(() => {});
  const counter = await skillsCounter().catch(() => '');
  await expect('the new skill is still attached after reopen',
    /^1\//.test(counter.trim()) && await page.getByText(AGENTGEN).first().isVisible().catch(() => false), counter, { defect: 'D1' });
});

await step(12, 'Control: attach the same skill by hand from the picker', async () => {
  await expect('the skill from step 10 exists', !!agentSkillId, agentSkillId || page.url());
  // Since D1 was fixed the skill is already attached after step 10, and the picker greys it out: detach it (saved), then pick it by hand.
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-add-skill-button'));
  const detach = page.getByTestId(`agent-detach-skill-${agentSkillId}`);
  if (await detach.isVisible().catch(() => false)) {
    await detach.click(); await dismissConfirm(/^(Detach|Remove|Delete|Confirm|Yes)$/);
    await detach.waitFor({ state: 'hidden', timeout: 15000 });
    await textBtn('Save').click().catch(() => {}); await wait(3000);
  }
  await attachSkill(agent.id, agentSkillId, AGENTGEN.slice(0, 16));
  await page.getByTestId('agent-skills-counter').scrollIntoViewIfNeeded().catch(() => {});
  const counter = await skillsCounter().catch(() => '');
  await expect('picked by hand, the agent shows it attached', /^1\//.test(counter.trim()) && await page.getByText(AGENTGEN).first().isVisible(), counter);
});
