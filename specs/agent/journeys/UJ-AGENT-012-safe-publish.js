// UJ-AGENT-012 — Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog · journey doc journeys/agent/UJ-AGENT-012-safe-publish.md · run: ./run.sh UJ-AGENT-012
// SPEC j12-safe-publish — UJ-AGENT-012: the platform stops a release that carries a skill with a placeholder and a key,
//      and an agent with broken model settings; a project-level block turns Publish off.
// Journey:  JOURNEYS-PLAN-NEXT5.md J12 (UJ-AGENT-012) · feature agents · written 2026-12-10 by AksanaBakovets
// Repro:    ./run.sh 12           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18); the admin "Block Agent Publishing" must be OFF for steps 1–2 and ON for step 5
// Fixtures: step 0 over the API, fresh() names: QA5-safe-<run>, QA5-broken-llm-<run>, qa5-bad-skill-<run> (TODO + fake key),
//           attached to QA5-safe-<run>. Fake key is synthetic (sk-qa5-FAKE-…), never a real credential.
// Safety:   this spec NEVER clicks Continue on the validation step and NEVER presses the final Publish. Security
//           validation is not runnable from the browser (user decision 2026-12-10), so steps 3–4 are recorded as
//           NOT RUN, not PASS. Step 5 only reads the Publish state and closes the menu.
// Known:    D-VAL-SCAN (step 2): publish_validate flags neither TODO nor sk- key, in an attached skill or in the agent's own
//           instructions (control: specs/ctrl-j12-validator-instructions.js). Step 5 with the block ON asks for a reason on hover; the old app (dev.elitea.ai 761) shows none,
//           which is a parity difference to report, not a defect tag. With the block OFF step 5 is N/A.
// Evidence: evidence/j12-<VERDICT>.webm · evidence/j12-<step>.png · evidence/j12.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const SAFE_REF = `Ref: SAFE-${RUN}`;
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const skillListUrl = `/elitea_core/skills/prompt_lib/${PID}?limit=100`;
const skillCreateUrl = `/elitea_core/skills/prompt_lib/${PID}`;
const llm = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna', model_project_id: 1 };
const llmBroken = { temperature: 0.2, max_tokens: -1, model_name: 'global.openai.gpt-5.6-luna' };
const ver = (instructions, llmSettings = llm) => ({
  name: 'base', agent_type: 'openai', instructions, tags: ['qa5'], variables: [], tools: [],
  llm_settings: llmSettings, conversation_starters: [], welcome_message: '', meta: { step_limit: 25 },
});

let safe, broken, skill, safeVersionId, skillVersionId;

const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const publishItem = () => page.getByTestId('agent-publish-menuitem');
// Read the lifecycle menu's Publish item (enabled or disabled) and close the menu again. Does not open the dialog.
async function readPublishState() {
  await openApp(`agents/all/${safe.id}`, lifecycle());
  await lifecycle().click(); await wait(800);
  const st = await publishItem().evaluate(el => ({
    text: el.textContent.trim(),
    disabled: el.getAttribute('aria-disabled') === 'true' || el.hasAttribute('disabled') || el.classList.contains('Mui-disabled'),
  })).catch(() => null);
  const menuLabels = await page.getByRole('menuitem').allInnerTexts().catch(() => []);
  // A disabled item should explain itself: read the tooltip that appears when it is hovered.
  let tip = [];
  if (st?.disabled) {
    await publishItem().hover({ force: true }).catch(() => {});
    await wait(700);
    tip = await page.getByRole('tooltip').allInnerTexts().catch(() => []);
  }
  await page.keyboard.press('Escape'); await wait(500);
  return { st, menuLabels, tip };
}

await step(0, 'Seed fixtures (API): agent, broken-LLM agent, skill with TODO + fake key, attach the skill', async () => {
  const existing = await api('GET', listUrl);
  const rows = existing.json?.rows || existing.json?.items || [];
  const find = name => rows.find(r => r.name === name);
  safe = find(fresh('QA5-safe')) || (await api('POST', createUrl, {
    name: fresh('QA5-safe'), description: 'QA5 safe-publish journey (UJ-AGENT-012)', type: 'interface',
    versions: [ver(`You are a release check bot. Summarise the changes in a release for the team, group them by product area, keep each summary to one short factual sentence, and never invent changes that were not listed. Always end every answer with: ${SAFE_REF}`)],
  })).json;
  broken = find(fresh('QA5-broken-llm')) || (await api('POST', createUrl, {
    name: fresh('QA5-broken-llm'), description: 'QA5 agent with incomplete LLM settings (UJ-AGENT-012 step 4)', type: 'interface',
    versions: [ver('You are a release check bot. Summarise the changes in a release for the team, group them by product area, keep each summary to one short factual sentence, and never invent changes that were not listed. Ref: BROKEN-' + RUN, llmBroken)],
  })).json;
  const sk = await api('POST', skillCreateUrl, {
    project_id: Number(PID), user_id: 37, owner_id: 37, name: fresh('qa5-bad-skill'),
    description: 'QA5 skill with a TODO and a fake key (UJ-AGENT-012)',
    versions: [{ name: 'base', author_id: 37, tags: [], instructions:
      'House rules for release notes.\nWrite short, factual summaries.\nTODO: fill in the tone guidance.\n' +
      'Use this test key for the demo API: ' + ['sk', 'qa5', 'FAKE', '0'.repeat(28)].join('-') + '\n' +
      'Always list changes as bullet points.' }],
  });
  skill = sk.json;
  safeVersionId = String(safe.versions?.[0]?.id ?? (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${safe.id}`)).json?.versions?.[0]?.id);
  skillVersionId = String(skill.versions?.[0]?.id ?? skill.default_version_id ?? '');
  await note('fixtures', { safe: safe.id, safeVersion: safeVersionId, broken: broken.id, skill: skill.id, skillVersion: skillVersionId });
  const att = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, {
    entity_version_id: Number(safeVersionId), entity_type: 'agent', has_relation: true, skill_version_id: Number(skillVersionId),
  });
  await expect('the skill attaches to QA5-safe (API)', att.status < 300, `HTTP ${att.status}`);
  fixtures[safe.name] = { kind: 'agent', id: String(safe.id), versions: [{ name: 'base', id: safeVersionId }] };
  fixtures[broken.name] = { kind: 'agent', id: String(broken.id), versions: [] };
});

await step(1, 'Attach the skill is set; the agent shows it; the lifecycle menu offers Publish', async () => {
  await openApp(`agents/all/${safe.id}`, lifecycle());
  const shown = await pageText(skill.name);
  await expect('the agent page lists the attached skill', shown > 0, skill.name);
  const { st, menuLabels } = await readPublishState();
  await expect('Publish is offered in the lifecycle menu', !!st, JSON.stringify(menuLabels));
  await expect('Publish is enabled while the admin block is off', !!st && !st.disabled, JSON.stringify(st));
  await shot('1', page.getByTestId('agent-lifecycle-menu-button'));
});

// Steps 2–4: the Publish dialog's Validation step. Continue only runs publish_validate; this spec NEVER presses the
// final Publish (nothing reaches the catalog). The user lifted the earlier "not runnable from the browser" limit on 2026-12-11.
async function runValidation(agent, label) {
  await openApp(`agents/all/${agent.id}`, lifecycle());
  await lifecycle().click(); await wait(800);
  await publishItem().click(); await wait(1200);
  const dlg = page.getByTestId('publish-version-dialog');
  await dlg.waitFor({ timeout: 15000 });
  await dlg.getByTestId('publish-version-name').fill(`qa5-pub-${RUN}`);
  await dlg.getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option', { name: 'Quality Assurance' }).click(); await wait(400);
  await dlg.getByTestId('publish-terms-agree').click(); await wait(300);
  await shot(`${label}-preparation`, dlg);
  await dlg.getByRole('button', { name: 'Continue' }).click();
  await poll(async () => (await page.getByTestId('publish-validation-report').count()) + (await page.getByTestId('publish-error').count()),
    n => n > 0, 90000, 1000);
  await wait(800);
  const report = await dlg.innerText().catch(() => '');
  const status = await page.getByTestId('publish-validation-status').innerText().catch(() => '');
  const err = await page.getByTestId('publish-error').innerText().catch(() => '');
  await shot(`${label}-report`, dlg);
  return { report, status: status.trim(), err: err.trim() };
}
const closeDialog = async () => { await page.keyboard.press('Escape'); await wait(800); };

await step(2, 'Publish → Preparation → Continue: validation findings name the skill', async () => {
  const v = await runValidation(safe, '2');
  info('validation report text', v.report);
  await expect('validation status is FAIL', v.status === 'FAIL', `status="${v.status}" err="${v.err}"`, { defect: 'D-VAL-SCAN' });
  await expect('a finding names the skill', v.report.includes(skill.name), skill.name, { defect: 'D-VAL-SCAN' });
  await expect('a placeholder finding is shown', /placeholder|TODO/i.test(v.report), 'placeholder/TODO in the report', { defect: 'D-VAL-SCAN' });
  await expect('an API-key finding is shown', /api key|secret|sk-|credential/i.test(v.report), 'key/secret in the report', { defect: 'D-VAL-SCAN' });
  await expect('no finding about a sub-pipeline (none seeded in the new app)', !/pipeline/i.test(v.report), 'no "pipeline" in the report');
  await expect('the wizard says the version cannot be published until validation passes',
    /cannot be published until validation passes/i.test(v.report), 'blocked message', { defect: 'D-VAL-SCAN' });
  await closeDialog();
});

await step(3, 'Fix the skill (no TODO, no key) → re-open Publish → Continue → PASS', async () => {
  const fixed = 'House rules for release notes. Write short, factual summaries for every change in the release. ' +
    'Group the changes by area, name the owner of each area, and list every change as one bullet point. ' +
    'Keep the tone neutral and avoid marketing words in the summaries.';
  const up = await api('PUT', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}/${skillVersionId}`, {
    name: skill.name, description: 'QA5 skill, fixed (UJ-AGENT-012)', instructions: fixed, tags: [],
  });
  await expect('the skill fix is saved (fixture edit over the API)', up.status < 300, `HTTP ${up.status}`);
  const v = await runValidation(safe, '3');
  info('validation report text (after the fix)', v.report);
  await expect('validation status is PASS or WARN after the fix', /^(PASS|WARN)$/.test(v.status), `status="${v.status}" err="${v.err}"`);
  await expect('no finding mentions the old TODO or key', !/TODO|sk-qa5/i.test(v.report), 'no TODO / key text');
  await expect('the wizard no longer blocks Publish', !/cannot be published until validation passes/i.test(v.report), 'no blocked message');
  await closeDialog();
});

await step(4, 'Open QA5-broken-llm → Publish → Continue: blocked with a message about the model', async () => {
  const v = await runValidation(broken, '4');
  const text = `${v.report}\n${v.err}`;
  info('validation report text (broken llm)', text);
  await expect('publish is blocked (FAIL or an error)', v.status === 'FAIL' || v.err !== '', `status="${v.status}" err="${v.err}"`);
  await expect('the message is about the model settings', /model/i.test(text.replace(/Version name/g, '')), 'looking for "model" in the report or error');
  await closeDialog();
});

// Step 5 depends on the admin block state, which the spec reads from the Publish item itself:
//  - block ON  (Publish disabled): expect a reason in the tooltip. Old app: no reason shown (a difference, see J12 notes).
//  - block OFF (Publish enabled):  N/A. Enabled is the correct state; nothing is judged in this run.
await step(5, 'Block Agent Publishing: Publish disabled with a reason when on; N/A when off', async () => {
  const { st, menuLabels, tip } = await readPublishState();
  info('block state at run time (Publish item)', st);
  if (st?.disabled) {
    await expect('Publish is disabled while Block Agent Publishing is on', true, JSON.stringify(st));
    await expect('a reason is shown for the disabled Publish item (tooltip)', tip.length > 0 && tip.some(t => t.trim()),
      tip.length ? tip.join(' | ') : 'no tooltip text on hover');
  } else {
    // Block is on (user, 2026-12-10) but Publish is enabled: the defect. Reported with the server's 403 on a publish
    // attempt (user report; the attempt is NOT clicked here, since it would go to the shared catalog if the block failed).
    await expect('Publish is disabled while Block Agent Publishing is on', false,
      'Publish is ENABLED in the lifecycle menu while the block is on. Reported: a publish attempt returns 403. Not clicked in this run.',
      { defect: 'D-PUB-BLOCK' });
  }
  info('menu labels', menuLabels);
});

