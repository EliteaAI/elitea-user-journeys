// UJ-SKILL-015 — Ship an agent together with its skills · journey doc journeys/skill/UJ-SKILL-015-ship-agent-skills.md · run: ./run.sh UJ-SKILL-015
// SPEC j15-ship-agent-skills — Ship an agent together with its skills: Save As Version keeps them, remove one, export →
//                               import recreates them with new ids, publish keeps them and freezes them (snapshot)
// Journey:  JOURNEYS.md J15 (UJ-SKILL-015) · feature skills · written 2026-12-14 by maryna-apanasik
// Repro:    ./run.sh 15           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 15
// Needs:    a project (RUN_PID) where you may create, import and publish agents; a default chat model; Publish not blocked
//           for the project (admin "Block Agent Publishing" off). The agent IS published to the Marketplace (step 8):
//           unpublish it afterwards (agent ⋮ → Unpublish) — the report lists it.
// Fixtures: step 0 over the API: skills qa5-ship-a-<run> / qa5-ship-b-<run> (marker `Seal: SHIP-A|B-<run>-1`), agent
//           QA5-ship-<run> (long instructions, tag qa5, a starter — so publish validation passes) with both attached.
//           The journey creates in the UI: version v2, an imported copy QA5-ship-<run>-imp (+2 skills), published version 1.0.0.
//           Nothing is deleted; ids are in evidence/j15.json.
// Known:    D1 (elitea-ng/elitea-platform#3714) — a published agent version keeps only a reference to the skill version
//                (services/elitea-main/internal/api/v2/eliteacore/publish_core.go:316-333 at e18cf81e^), so an edit of the skill
//                after publish reaches the published agent. Step 9 asserts the OLD behaviour (snapshot, TMS 3835) and tags D1.
//           #3568 (fix not on demo): the first message in the agent test chat can be dropped — send() is retried once.
// Not asserted (parity differences by design, reported as info): the `~` list in NG shows every PROJECT skill (#1364, #3642),
//           not only the agent's, so a removed skill is still offered there; Detach has no confirm dialog; the Import dialog
//           shows "Skills 2" without names; the NG Publishing Terms have no "attached Skills are embedded" sentence.
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json · evidence/j15-<exported>.agent.md
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const SA = fresh('qa5-ship-a'), SB = fresh('qa5-ship-b'), AG = fresh('QA5-ship'), IMP = `${AG}-imp`;
const seal = (l, n) => `Seal: SHIP-${l}-${RUN}-${n}`;
// A answers status questions, B risk questions: two skills that both claim "status" made the model refuse (run 12141719)
const TOPIC = { A: ['asks for a status', 'answer in one short sentence'], B: ['asks about risks', 'name one risk in one short sentence'] };
const skillText = (l, n) => `When the user ${TOPIC[l][0]}, ${TOPIC[l][1]} and end the reply with the exact line: ${seal(l, n)}`;
const INSTR = 'You are a release status reporter for QA teams. When the user asks for a status of a project, a build or a release, ' +
  'use the attached skills and follow them exactly. Keep replies short and factual.';
let skA, skB, agentId, baseId, v2Id, pubId, exported = '', exportFile = '';
const L = {
  skillCard: id => page.getByTestId(`agent-open-skill-${id}`),
  detach: id => page.getByTestId(`agent-detach-skill-${id}`),
  counter: () => page.getByTestId('agent-skills-counter'),
  saveAsVersion: () => page.getByRole('button', { name: 'Save As Version', exact: true }),
  versionName: () => page.getByRole('dialog').getByRole('textbox', { name: 'Version name' }),
  dialogBtn: name => page.getByRole('dialog').getByRole('button', { name, exact: true }),
  exportBtn: () => page.getByRole('button', { name: 'export agent' }),
  more: () => page.getByRole('button', { name: 'More actions' }),
  importInput: () => page.getByTestId('agents-import-input'),
  instr: () => page.getByTestId('skill-instructions-input'),
  skillName: () => page.getByTestId('skill-name-input'),
  versionChip: () => page.getByTestId('version-selector-trigger'),
};
const openAgent = async (id, ver) => { await openApp(`agents/all/${id}${ver ? '/' + ver : ''}`, L.counter()); await wait(1500); };
const attachedIds = async () => (await page.locator('[data-testid^="agent-open-skill-"]').evaluateAll(es => es.map(e => e.dataset.testid.replace('agent-open-skill-', ''))));
// The agent page chat panel runs the version that is open. #3568: a first message can be dropped — resend once.
async function askStatus() {
  await composer().waitFor({ timeout: 30000 });
  await send('What is the status?');
  let r = await waitReply(/Seal:/, 90000).catch(() => null);
  if (!r || !/Seal:/.test(r.text || '')) { info('resend (#3568)', JSON.stringify(r?.text || '').slice(0, 120)); await send('What is the status?'); r = await waitReply(/Seal:/, 120000).catch(() => null); }
  return r?.text || '';
}
const versionOf = async name => {   // ids only: the version the UI just made
  const a = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${agentId}`);
  return String((a.json.versions || []).find(v => v.name === name)?.id || '');
};

await step(0, 'Seed fixtures (API)', async () => {
  const mk = (name, l) => fixture('skill', { list: `/elitea_core/skills/prompt_lib/${PID}?limit=100`, create: `/elitea_core/skills/prompt_lib/${PID}`,
    body: { name, description: `QA5 ship skill ${l}: use when the user ${TOPIC[l][0]}`, versions: [{ name: 'base', instructions: skillText(l, 1), tags: ['qa5'] }] } });
  skA = await mk(SA, 'A'); skB = await mk(SB, 'B');
  const a = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: AG, description: 'QA5 agent shipped with its skills', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: INSTR, tags: ['qa5'], conversation_starters: ['What is the status?'], welcome_message: 'Ask me for a status.' }] } });
  agentId = String(a.id); baseId = fixtures[AG].versions[0].id;
  for (const s of [skA, skB]) {
    const r = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${s.id}`, { entity_version_id: Number(baseId), entity_type: 'agent', has_relation: true, skill_version_id: Number(s.versions[0].id) });
    if (r.status >= 300) throw new Error(`attach ${s.name}: HTTP ${r.status}`);
  }
  await openAgent(agentId);
  await shot('0');
  await expect('the agent page lists both skills', (await L.skillCard(skA.id).isVisible()) && (await L.skillCard(skB.id).isVisible()), await L.counter().innerText());
});

await step(1, 'Save As Version v2', async () => {
  await L.saveAsVersion().click();
  await L.versionName().fill('v2');
  await L.dialogBtn('Save').click();
  await poll(() => page.url(), u => new RegExp(`/agents/all/${agentId}/\\d+`).test(u) && !u.endsWith('/' + baseId), 30000);
  v2Id = await versionOf('v2');
  await openAgent(agentId, v2Id);   // reload: what is stored, not the editor state
  await shot('1');
  const chip = await L.versionChip().innerText().catch(() => '');
  await expect('v2 is the open version', /v2/.test(chip), chip);
  const ids = await attachedIds();
  await expect('v2 lists both skills', ids.includes(String(skA.id)) && ids.includes(String(skB.id)), `${await L.counter().innerText()} [${ids}]`);
});

await step(2, 'v2 chat: ask for a status', async () => {
  const t = await askStatus();
  await shot('2', await lastMessage());
  await expect('the reply ends with a seal of a v2 skill (marker -1)', new RegExp(`SHIP-[AB]-${RUN}-1`).test(t), JSON.stringify(t.slice(-160)));
});

await step(3, 'Remove skill B from v2', async () => {
  await openAgent(agentId, v2Id);
  await L.detach(skB.id).click();
  await wait(1500);
  const confirm = await page.getByRole('dialog').count();
  if (confirm) await L.dialogBtn('Remove').click().catch(() => L.dialogBtn('Detach').click());
  info('confirm dialog before removal', confirm ? 'shown' : 'none (old app asks "Remove skill?")');
  await wait(1500);
  await openAgent(agentId, v2Id);
  await shot('3');
  const ids = await attachedIds();
  await expect('after reload v2 lists only skill A', ids.length === 1 && ids[0] === String(skA.id), `${await L.counter().innerText()} [${ids}]`);
  await openApp('skills', page.getByText(SB, { exact: true }).first());
  await expect('skill B still exists in the Skills list', await page.getByText(SB, { exact: true }).first().isVisible(), SB);
});

await step(4, 'v2 chat: type ~', async () => {
  await openAgent(agentId, v2Id);
  const box = composer(); await box.waitFor({ timeout: 30000 }); await box.click();
  await box.pressSequentially(`~qa5-ship`, { delay: 40 });
  await wait(2500);
  await shot('4');
  const a = await page.getByText(SA, { exact: true }).count(), b = await page.getByText(SB, { exact: true }).count();
  await expect('`~` offers skill A', a > 0, `A shown: ${a}`);
  info('`~` lists skill B (removed from v2)', `${b ? 'yes, under "Project skills"' : 'no'} — NG lists every project skill by design (#1364/#3642); old app lists only the agent's skills`);
  await box.fill('');
});

await step(5, 'Export version base', async () => {
  await openAgent(agentId, baseId);
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), L.exportBtn().click()]);
  exportFile = `evidence/j15-${d.suggestedFilename()}`;
  await d.saveAs(`${OUT}/${exportFile}`);
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  exported = Buffer.concat(chunks).toString('utf8');
  info('exported file', exportFile);
  await note('exported .agent.md', exported.slice(0, 500));
  await shot('5');
  await expect('the file names both skills', exported.includes(`name: ${SA}`) && exported.includes(`name: ${SB}`), exportFile);
  await expect('the file holds the skills\' instruction text (not only ids)', exported.includes(seal('A', 1)) && exported.includes(seal('B', 1)), 'seal lines in file');
});

await step(6, 'Import the file (agent renamed -imp)', async () => {
  const text = exported.replace(new RegExp(`^name: ${AG}$`, 'm'), `name: ${IMP}`);
  await note('import file (export with the agent renamed)', text.slice(0, 200));
  await openApp('agents', page.getByText(AG, { exact: true }).first());
  // Import lives in the right side panel; a profile can keep it collapsed (then the input is not in the DOM)
  if (!(await page.getByTestId('agents-import-button').isVisible().catch(() => false))) await page.getByRole('button', { name: 'Show side panel' }).click();
  await page.getByTestId('agents-import-button').waitFor({ timeout: 15000 });
  await L.importInput().setInputFiles({ name: `${IMP.toLowerCase()}.agent.md`, mimeType: 'text/markdown', buffer: Buffer.from(text, 'utf8') });
  await page.getByRole('dialog').waitFor({ timeout: 20000 });
  await wait(1500);
  await shot('6');
  const dlg = await page.getByRole('dialog').innerText();
  await expect('the import dialog shows the agent', dlg.includes(IMP), JSON.stringify(dlg.slice(0, 200)));
  await expect('the import dialog shows two skills', /Skills\s*\n?\s*2/.test(dlg) || (dlg.includes(SA) && dlg.includes(SB)), JSON.stringify(dlg.replace(/\s+/g, ' ').slice(0, 240)));
});

await step(7, 'Import → open the copy', async () => {
  await L.dialogBtn('Import').click();
  await poll(() => page.getByRole('dialog').innerText().catch(() => ''), t => /Imported/.test(t), 30000);
  await shot('7-done');
  await L.dialogBtn('Done').click().catch(() => {});
  const l = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);   // id of the copy only
  const copy = (l.json.rows || l.json.items || []).find(r => r.name === IMP);
  fixtures[IMP] = { kind: 'agent (imported in UI)', id: String(copy?.id) };
  await openAgent(copy.id);
  await shot('7');
  const ids = await attachedIds();
  await expect('the copy lists two skills', ids.length === 2, `${await L.counter().innerText()} [${ids}]`);
  await expect('the copy\'s skills are new (ids differ from the originals)', ids.every(i => i !== String(skA.id) && i !== String(skB.id)), `[${ids}] vs [${skA.id},${skB.id}]`);
  fixtures[`${IMP} skills`] = { kind: 'skills (imported)', id: ids.join(',') };
  await openApp('skills', page.getByText(SA, { exact: true }).first());
  await expect('the Skills list now has the name of skill A twice (original + imported)', (await page.getByText(SA, { exact: true }).count()) >= 2, `rows named ${SA}: ${await page.getByText(SA, { exact: true }).count()}`);
});

await step(8, 'Publish base as 1.0.0', async () => {
  await openAgent(agentId, baseId);
  await L.more().click();
  await page.getByRole('menuitem', { name: 'Publish' }).click();
  await L.versionName().fill('1.0.0');
  await page.getByRole('dialog').getByRole('combobox').first().click();
  await page.getByRole('option', { name: 'Quality Assurance' }).click();
  const terms = await page.getByRole('dialog').innerText();
  info('Publishing Terms mention embedded skills', /Skills.*(embedded|not stripped)/i.test(terms) ? 'yes' : 'no (old app: "attached Skills and sub-agents are not stripped — their instructions are embedded")');
  await page.getByRole('dialog').getByRole('checkbox').first().check();
  await L.dialogBtn('Continue').click();
  await poll(() => page.getByRole('dialog').innerText().catch(() => ''), t => /Validation (PASS|FAIL)/.test(t), 120000);
  await shot('8-validation');
  const v = await page.getByRole('dialog').innerText();
  await expect('validation passes', /Validation PASS/.test(v), JSON.stringify(v.replace(/\s+/g, ' ').slice(0, 240)));
  await L.dialogBtn('Publish').click();
  await poll(() => versionOf('1.0.0'), Boolean, 30000);
  pubId = await versionOf('1.0.0');
  await openAgent(agentId, pubId);
  await shot('8');
  const ids = await attachedIds();
  await expect('the published version 1.0.0 lists both skills', ids.includes(String(skA.id)) && ids.includes(String(skB.id)), `${await L.counter().innerText()} [${ids}]`);
});

await step(9, 'Edit skill A, then ask the published version', async () => {
  await openApp(`skills/all/${skA.id}`, L.skillName());
  await wait(1500);
  if (!(await L.instr().isVisible().catch(() => false))) await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await L.instr().fill(skillText('A', 2));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await waitText(new RegExp(seal('A', 2).replace(/[-:]/g, '.')), 20000);
  await shot('9-skill-edited');
  // the same edit for B, so any seal the published agent uses shows whether it read the live skill
  const b = await api('PUT', `/elitea_core/skill/prompt_lib/${PID}/${skB.id}/${skB.versions[0].id}`, { name: SB, description: 'QA5 ship skill B: use when the user asks about risks', instructions: skillText('B', 2), tags: ['qa5'] });
  info('skill B edited over the API (fixture)', `HTTP ${b.status}`);
  await openAgent(agentId, pubId);
  const chip = await L.versionChip().innerText().catch(() => '');
  info('open version', chip);
  const t = await askStatus();
  await shot('9', await lastMessage());
  await expect('the published version answers with the skill text from publish time (marker -1)', new RegExp(`SHIP-[AB]-${RUN}-1`).test(t), JSON.stringify(t.slice(-160)), { defect: 'D1' });
  await expect('the later skill edit (marker -2) does not reach the published version', !new RegExp(`SHIP-[AB]-${RUN}-2`).test(t), JSON.stringify(t.slice(-160)), { defect: 'D1' });
});
