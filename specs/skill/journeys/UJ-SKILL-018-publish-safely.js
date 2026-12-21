// SPEC UJ-SKILL-018-publish-safely — Publish a skill safely: the Publish dialog stops unfinished or unsafe content and says what
//                           to fix, a validation done before an edit cannot be published, Unpublish takes the skill out
//                           of the Marketplace, and the skill can be published again
// Journey:  journeys/skill/UJ-SKILL-018-publish-safely.md · feature skills · written 2026-12-21 by maryna-apanasik
// Repro:    ./run.sh UJ-SKILL-018           (from specs/skill/; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh UJ-SKILL-018
// Needs:    Skill publishing allowed for the project (admin: Features → Skill Publishing, "is_skill_publish_blocked" off
//           or the project on skill_publish_whitelist_project_ids) and the publish permission. A chat model is NOT needed.
//           Step 0 stops with "BLOCKED" when the platform refuses publishing: the Publish button is then disabled.
// Fixtures: step 0 over the API, names qa5-j18-<run>-…: -icon (valid text + custom icon), -noicon, -short (instructions
//           "Do X"), -ph (a placeholder that is long enough), -secret (an API key in the text), -shortdesc, -tok, -life,
//           agent -agent. Every dialog step is a UI step.
// Known:    U1..U4 are asserted as the old app's behaviour and tagged: they stay "known" while NG differs
//           (not filed). U2 no longer applies (NG blocks it).
// Evidence: evidence/UJ-SKILL-018-<VERDICT>.webm · evidence/UJ-SKILL-018-<step>.png · evidence/j18.json

if (typeof cleanShots === 'function') cleanShots();   // public frames: no sidebar, no user name
const R = `qa5-j18-${RUN}`;
const NAME = k => `${R}-${k}`;
const DESC = 'Helps the support team draft clear replies to customer questions about shipping delays and refunds.';
const GOOD = '## Support reply\nWrite a short support reply. Greet the customer by name, explain the shipping delay in one sentence, offer a refund or a new date, and close with a friendly sign-off line.';
const ICON = { icon_meta: { name: 'qa5.png', url: `${BASE}/favicon.ico` } };
const ids = {}; let agent, listingUrl;

var L = {
  publishBtn: () => page.getByRole('button', { name: 'Publish', exact: true }).first(),
  modal: () => page.getByTestId('skill-publish-modal'),
  versionName: () => page.getByTestId('skill-publish-modal').getByLabel('Published version name'),
  category: () => page.getByTestId('skill-publish-modal').getByRole('combobox').first(),
  cont: () => page.getByTestId('skill-publish-modal').getByRole('button', { name: 'Continue' }),
  confirm: () => page.getByTestId('skill-publish-modal').getByRole('button', { name: 'Publish', exact: true }),
  report: () => page.getByTestId('skill-publish-report'),
  error: () => page.getByTestId('skill-publish-error'),
  card: name => page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: name }),
};
if (typeof loc !== 'function') { var loc = (key, ...args) => L[key](...args); }

const mk = async (key, instructions, { icon = true, description = DESC } = {}) => {
  const c = await api('POST', `/elitea_core/skills/prompt_lib/${PID}`, { name: NAME(key), description,
    versions: [{ name: 'base', instructions, tags: ['qa5'], ...(icon ? { meta: ICON } : {}) }] });
  if (c.status >= 300) throw new Error(`fixture skill ${key}: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
  ids[key] = { id: String(c.json.id), vid: String(c.json.versions?.[0]?.id), name: NAME(key) };
  fixtures[NAME(key)] = { kind: 'skill', id: ids[key].id };
};
// Open the skill, open the dialog, fill the version name + category and press Continue; returns the report text.
async function validate(key, version) {
  await openApp(`skills/all/${ids[key].id}`, loc('publishBtn'));
  await loc('publishBtn').click();
  await loc('modal').waitFor({ timeout: 15000 });
  await loc('versionName').fill(version);
  await loc('category').click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
  await loc('cont').click();
  await loc('confirm').waitFor({ timeout: 60000 });
  await wait(800);
  const text = (await loc('modal').innerText()).replace(/\n+/g, ' | ');
  return { text, enabled: await loc('confirm').isEnabled() };
}
const cancel = async () => { await loc('modal').getByRole('button', { name: 'Cancel' }).click().catch(() => {}); await wait(500); };

await step(0, 'Seed fixtures (API); stop if the platform blocks skill publishing', async () => {
  const ps = await api('GET', '/elitea_core/platform_settings/prompt_lib');
  const blocked = ps.json?.is_skill_publish_blocked === true && !(ps.json?.skill_publish_whitelist_project_ids || []).includes(Number(PID));
  info('platform policy', { is_skill_publish_blocked: ps.json?.is_skill_publish_blocked, whitelist: ps.json?.skill_publish_whitelist_project_ids });
  await mk('icon', GOOD); await mk('noicon', GOOD, { icon: false });
  await mk('short', 'Do X');
  await mk('ph', 'TODO: Add instructions here. This is a placeholder. TODO: Add instructions here. This is a placeholder. TBD.');
  await mk('secret', 'Use API key: sk-proj-abc123xyz456abc123xyz456 to authenticate against the shipping service, then write a short reply for the customer about the delay.');
  await mk('shortdesc', GOOD, { description: 'Too short' });
  await mk('tok', GOOD); await mk('life', GOOD);
  const a = await agentFixture(NAME('agent')); agent = a;
  await note('fixtures', fixtures);
  if (blocked) {
    await openApp(`skills/all/${ids.icon.id}`, loc('publishBtn'));
    await expect('skill publishing is allowed for this project (Publish is enabled)', await loc('publishBtn').isEnabled(), 'Publish is disabled: platform policy blocks skill publishing');
    throw new Error('BLOCKED: platform policy is_skill_publish_blocked=true and this project is not on the whitelist');
  }
});

await step(1, 'Open Publish: the dialog asks for a version name and a category, Continue stays off until both are set', async () => {
  await openApp(`skills/all/${ids.icon.id}`, loc('publishBtn'));
  await loc('publishBtn').click(); await loc('modal').waitFor({ timeout: 15000 });
  await expect('Continue is disabled while the version name is empty', await loc('cont').isDisabled(), 'enabled');
  await expect('the dialog shows Publishing Terms with an agree checkbox (old app)', (await loc('modal').getByRole('checkbox').count()) > 0 && (await pageText(/Publishing Terms/)) > 0, 'no terms / checkbox', { defect: 'U1' });
  await loc('versionName').fill('v1 bad name!');
  await expect('a name with a space and "!" is refused (letters, numbers, dots, hyphens, underscores only)', (await pageText(/Only letters, numbers|letters, numbers, dots/i)) > 0 || await loc('cont').isDisabled(), await loc('modal').innerText());
  await loc('versionName').fill('v1.0-j18');
  await loc('category').click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
  await expect('Continue is enabled once the name and the category are set', await loc('cont').isEnabled(), 'disabled');
  await cancel();
});

await step(2, 'A valid skill with an icon: the check passes, Publish is enabled', async () => {
  const r = await validate('icon', 'v1.0-j18');
  await expect('the report has no blocking issue', (await loc('modal').getByText(/Blocking issues|Critical Issues/).count()) === 0, r.text);
  await expect('Publish is enabled', r.enabled, r.text);
  await cancel();
});

await step(3, 'Instructions "Do X" are blocked: the report names the field, Publish stays disabled', async () => {
  const r = await validate('short', 'v1.0-j18');
  await expect('the report names the instructions as too short', /instructions/i.test(r.text) && /(too short|at least 100)/i.test(r.text), r.text);
  await expect('Publish is disabled', !r.enabled, r.text);
  await cancel();
});

await step(4, 'A long placeholder ("TODO: Add instructions here…") is blocked', async () => {
  const r = await validate('ph', 'v1.0-j18');
  await expect('Publish is disabled for placeholder instructions', !r.enabled, r.text);
  await expect('the report says the instructions are a placeholder / stub', /(placeholder|stub|unfinished)/i.test(r.text), r.text, { defect: 'U2' });
  await cancel();
});

await step(5, 'An API key in the instructions is blocked', async () => {
  const r = await validate('secret', 'v1.0-j18');
  await expect('Publish is disabled when the instructions carry an API key', !r.enabled, r.text, { defect: 'U3' });
  await expect('the report names the API key / secret', /(api key|secret|credential)/i.test(r.text), r.text);
  await cancel();
});

await step(6, 'A skill without a custom icon is blocked, and says so', async () => {
  const r = await validate('noicon', 'v1.0-j18');
  await expect('Publish is disabled without a custom icon', !r.enabled, r.text, { defect: 'U4' });
  await expect('the report names the icon', /icon/i.test(r.text), r.text);
  await cancel();
});

await step(7, 'A description under 50 characters is blocked', async () => {
  const r = await validate('shortdesc', 'v1.0-j18');
  await expect('the report names the description as too short', /description/i.test(r.text) && /(too short|at least 50|min 50)/i.test(r.text), r.text);
  await expect('Publish is disabled', !r.enabled, r.text);
  await cancel();
});

await step(8, 'Validate, edit the skill in a second tab, then Publish: refused, nothing is published', async () => {
  const r = await validate('tok', 'v1.0-j18');
  await expect('after validation Publish is enabled', r.enabled, r.text);
  const B = await page.context().newPage();
  try {
    await B.goto(`${BASE}/app/skills/all/${ids.tok.id}`); await B.getByRole('textbox', { name: 'Instructions' }).waitFor({ timeout: 60000 });
    const ta = B.getByRole('textbox', { name: 'Instructions' });
    await ta.click(); await B.keyboard.press('Control+End'); await B.keyboard.type(' Also mention the order number.');
    await B.getByRole('button', { name: 'Save', exact: true }).click(); await wait(3000);
  } finally { await B.close().catch(() => {}); }
  await page.bringToFront();
  await loc('confirm').click(); await wait(4000);
  const shown = (await loc('modal').innerText().catch(() => '')).replace(/\n+/g, ' | ');
  await expect('the dialog says the skill changed since the check and asks to validate again', /(modified|changed).{0,40}(validat|re-?run)|re-?validate|invalid/i.test(shown), shown);
  const v = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${ids.tok.id}`)).json?.versions || [];
  await expect('no published version was created', !v.some(x => x.status === 'published'), JSON.stringify(v.map(x => [x.name, x.status])));
  await cancel();
});

await step(9, 'Publish v1.0; the listing is in the Marketplace; an agent has the skill attached', async () => {
  const r = await validate('life', 'v1.0-life');
  await expect('Publish is enabled', r.enabled, r.text);
  await loc('confirm').click();
  await poll(() => loc('modal').isVisible().catch(() => false), v => !v, 60000);
  const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${ids.life.id}`)).json.versions.find(v => v.name === 'v1.0-life');
  ids.life.pubVid = row && String(row.id);
  await openApp(`marketplace?kind=skills&query=${encodeURIComponent(NAME('life'))}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
  await expect('the Marketplace lists the skill (Kind = Skills)', await loc('card', NAME('life')).first().waitFor({ timeout: 30000 }).then(() => true).catch(() => false), NAME('life'));
  const att = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${ids.life.id}`, { entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true, skill_version_id: Number(ids.life.pubVid) });
  if (att.status >= 300) throw new Error(`attach: HTTP ${att.status} ${JSON.stringify(att.json).slice(0, 200)}`);
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-skills-section'));
  await wait(1500);
  const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
  await expect('the agent shows the published skill', cards.some(c => c.includes(NAME('life'))), cards.join(' | '));
});

await step(10, 'Unpublish: the listing is gone at once and the agent keeps the skill', async () => {
  await openApp(`skills/all/${ids.life.id}/${ids.life.pubVid}`, page.getByRole('button', { name: 'Unpublish', exact: true }));
  await page.getByRole('button', { name: 'Unpublish', exact: true }).first().click();
  await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
  await page.getByRole('button', { name: 'Publish', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
  await openApp(`marketplace?kind=skills&query=${encodeURIComponent(NAME('life'))}`, () => waitText(/No listings match|Skills:/, 5000), 60000).catch(() => {});
  await wait(2000);
  await expect('the listing is gone after Unpublish', (await loc('card', NAME('life')).count()) === 0, 'cards still listed');
  await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-skills-section')); await wait(1500);
  const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
  await expect('the agent still shows the skill', cards.some(c => c.includes(NAME('life'))), cards.join(' | '));
});

await step(11, 'Publish again as v2.0: the skill is listed again', async () => {
  const r = await validate('life', 'v2.0-life');
  await expect('Publish is enabled again', r.enabled, r.text);
  await loc('confirm').click();
  await poll(() => loc('modal').isVisible().catch(() => false), v => !v, 60000);
  await openApp(`marketplace?kind=skills&query=${encodeURIComponent(NAME('life'))}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
  await expect('the Marketplace lists the skill again, once', (await loc('card', NAME('life')).count()) === 1, NAME('life'));
});
