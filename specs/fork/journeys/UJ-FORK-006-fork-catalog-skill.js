// UJ-FORK-006 — Fork a Catalog skill to edit it · journey doc journeys/fork/UJ-FORK-006-fork-catalog-skill.md · run: ./run.sh UJ-FORK-006
// SPEC j6-fork-catalog-skill — A Catalog skill is read-only until you fork it: its listing shows text only, adding it to an agent
//                              makes your own editable copy (a non-base version, with its files and run settings), you edit the copy,
//                              the original stays as it was, and an agent with the copy answers with your edit.
// Journey:  UJ-FORK-006 · feature forking · written 2026-12-28 by maryna-apanasik
// Repro:    ./run.sh UJ-FORK-006      (./harness/envcheck.sh first: the browser session must be logged in)
//           other env/project:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh UJ-FORK-006
// Needs:    a project where you may create, publish and unpublish skills and chat with a model; permission to fork
//           (`models.applications.fork.post`); the skill package feature (ZIP import, Files tab); English UI.
//           NOT covered here: fork into ANOTHER project. The new app has no Fork item on a skill and no project picker (the copy
//           is made in the project of the agent); a second editable project was not available to the QA account on demo.
// Fixtures: step 0: agent QA5-Fork-Agent-<run> (API); skill qa5-fk6-<run> imported from an in-memory ZIP (SKILL.md,
//           references/rules.md, scripts/calc.py; UI import). Step 3 publishes version qa5-fk6-pub-<run>.
//           Cleanup (finally): unpublish, delete the agent, the copy and the original skill, the chat.
//           The script file is shipped but never run (the code sandbox is unavailable on demo, #3881).
// Known:    D1 — a new version of a skill with files opens with Files (0) (elitea-ng/elitea-platform#4389, closed, still seen on demo) · step 2
//           D2 — Publish does not carry the run setting "Ignore project context" into the published snapshot, so the copy has it off · step 6
//           D3 — Publish does not carry the package files into the published snapshot, so the copy has Files (0) and the reply cannot
//                follow the copied rule file · steps 6 and 8 (control: ./run.sh ctrl-fork-base-files, which uses the BASE version)
//           D4 — environment, not product: the project's model usage budget is used up, so no agent reply is produced · step 8
// Evidence: evidence/UJ-FORK-006-<VERDICT>.webm · evidence/UJ-FORK-006-<step>.png · evidence/UJ-FORK-006.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = journey doc steps; every expect() reads the UI, never an api() response;
// a known defect is asserted as the CORRECT behaviour and tagged { defect: 'Dn' }; no ids or names from earlier runs.

const RULE = '-- FORK6-RULE --';
const SEAL_BASE = `FORK6-BASE-${RUN}`, SEAL_V2 = `FORK6-V2-${RUN}`, SEAL_EDIT = `FORK6-EDIT-${RUN}`;
const PUB = `qa5-fk6-pub-${RUN}`;
let SKILL, AGENT, agent, zip, skill, v2Id, pubVersionId, pubUrl, copyId, copyVersionId, chat, importedOk = false;

// ---- a stored (uncompressed) ZIP, built here: run-code has no fs, and setInputFiles takes a buffer ----
function crc32(buf) {
  let c, crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    c = (crc ^ buf[i]) & 0xFF;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function makeZip(entries) {
  const locals = [], centrals = []; let offset = 0;
  for (const [name, text] of entries) {
    const n = Buffer.from(name, 'utf8'), d = Buffer.from(text, 'utf8'), crc = crc32(d);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6);
    c.writeUInt32LE(crc, 16); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(d.length, 24); c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE(offset, 42);
    locals.push(h, n, d); centrals.push(c, n); offset += 30 + n.length + d.length;
  }
  const cd = Buffer.concat(centrals), e = Buffer.alloc(22);
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(entries.length, 8); e.writeUInt16LE(entries.length, 10);
  e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, e]);
}
const skillPackage = name => [
  [`${name}/SKILL.md`, `---\nname: ${name}\ndescription: Use when the user asks for the QA5 fork check; answers per its reference rule and ends with the fork seal.\n---\n# QA5 fork skill\n\nRead \`references/rules.md\` and follow every rule in it. When the user asks for the fork check, reply with one short\nsentence and then the seal line \`${SEAL_BASE}\`.\n`],
  [`${name}/references/rules.md`, `# Answer rules\n\n- End every answer with the line \`${RULE}\`.\n`],
  [`${name}/scripts/calc.py`, "print('FORK6-CALC')\n"],
];
const instr = () => page.getByRole('textbox', { name: 'Instructions' });
const filesTab = () => page.getByTestId('skill-editor-tab-files');
const ctxSwitch = () => page.getByTestId('skill-ignore-project-context-switch');
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true }).first();
async function openSettings() {   // accordion "Agent Skills spec & run settings"
  const sec = page.getByTestId('skill-settings-section');
  if (!(await ctxSwitch().isVisible().catch(() => false))) { await page.getByRole('button', { name: /Agent Skills spec & run settings/ }).first().click().catch(() => {}); await wait(600); }
  return sec;
}
const switchOn = () => ctxSwitch().isChecked().catch(() => false);   // the switch is the <input role=switch> itself
async function saveSkill() {
  await saveBtn().click();
  await poll(() => saveBtn().isDisabled(), Boolean, 20000);
}
// The list is paged and unsorted: look a skill up by its name (query), never by position.
const skillByName = async n => ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?page_size=100&query=${encodeURIComponent(n)}`)).json.items || []).find(r => r.name === n);

try {
  await step(0, 'Seed the agent (API) and import the skill ZIP', async () => {
    AGENT = fresh('QA5-Fork-Agent'); SKILL = fresh('qa5-fk6');
    agent = await agentFixture(AGENT, 'You are a QA5 helper. Use your skills when the user asks.');
    zip = makeZip(skillPackage(SKILL));
    await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
    const importBtn = page.getByRole('button', { name: 'Import', exact: true });
    if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {}); await importBtn.waitFor({ timeout: 10000 }); }
    await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first()
      .setInputFiles({ name: `${SKILL}.zip`, mimeType: 'application/zip', buffer: zip });
    const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
    await dlg.waitFor({ timeout: 15000 });
    await dlg.getByRole('button', { name: 'Import', exact: true }).click();
    await poll(() => dlg.isVisible().catch(() => false), v => !v, 30000);
    const row = await poll(() => skillByName(SKILL), Boolean, 30000);
    importedOk = !!row && await page.getByText(SKILL, { exact: true }).first().isVisible().catch(() => false);
    skill = { id: row && String(row.id) };
    fixtures[SKILL] = { kind: 'skill', id: skill.id, created: 'UI import', versions: [] };
    await expect('the skill is imported (listed) and the agent exists', importedOk && !!agent.id, `${SKILL} id ${skill.id}`);
    await note('fixtures', fixtures);
  });

  await step(1, 'Open the skill; turn "Ignore project context" on and Save', async () => {
    await openApp(`skills/all/${skill.id}`, filesTab());
    await openSettings();
    await ctxSwitch().waitFor({ timeout: 15000 });
    if (!(await switchOn())) await ctxSwitch().click();
    // publish checks block a skill with no tag ("No tags defined"): add one here, it travels to v2 and the copy
    const tags = page.getByTestId('skill-tags-input');
    await tags.click(); await tags.fill('qa5'); await page.keyboard.press('Enter');
    await saveSkill();
    await openApp(`skills/all/${skill.id}`, filesTab());
    await openSettings();
    await expect('the base version shows Files (2) and the switch "Ignore project context" on after a reload',
      /Files \(2\)/.test(await filesTab().innerText()) && (await switchOn()), `${await filesTab().innerText()} · switch ${await switchOn()}`);
  });

  await step(2, 'New version v2 with a different seal', async () => {
    await page.getByRole('button', { name: 'New version', exact: true }).click();
    await page.getByTestId('skill-version-name-input').fill('v2');
    await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
    await poll(() => page.url(), u => new RegExp(`/skills/all/${skill.id}/\\d+`).test(u), 20000);
    v2Id = (page.url().match(/\/(\d+)$/) || [])[1];
    fixtures[SKILL].versions.push({ name: 'v2', id: v2Id });
    await instr().waitFor({ timeout: 15000 });
    await instr().fill((await instr().inputValue()).replace(SEAL_BASE, SEAL_V2));
    await saveSkill();
    const files = await filesTab().innerText();
    await expect('v2 keeps the two package files (Files (2))', /Files \(2\)/.test(files), files, { defect: 'D1' });
    await openSettings();
    await expect('v2 keeps "Ignore project context" on', await switchOn(), `switch ${await switchOn()}`);
  });

  await step(3, 'Publish v2 to the Catalog', async () => {
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
    await m.getByLabel('Published version name').fill(PUB);
    await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
    await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 fork round ${RUN}`);
    await m.getByRole('button', { name: 'Continue' }).click();
    const pub = m.getByRole('button', { name: 'Publish', exact: true });
    await pub.waitFor({ timeout: 60000 });
    await pub.click();
    await poll(() => m.isVisible(), v => !v, 60000);
    const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`)).json.versions.find(v => v.name === PUB);
    fixtures[SKILL].versions.push({ name: PUB, id: row && String(row.id) });
    pubVersionId = row && String(row.id);
    await page.getByTestId('version-selector-trigger').click(); await wait(800);
    const listed = (await pageText(new RegExp(PUB))) > 0;
    await shot('3-versions');
    await page.keyboard.press('Escape');
    await expect('the version dropdown lists the published version', listed, PUB);
  });

  await step(4, 'Open the Catalog listing: text only, with a hint to add it to your project', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(SKILL)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    const link = page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: SKILL }).first();
    const found = await link.waitFor({ timeout: 30000 }).then(() => true).catch(() => false);
    await expect('the published skill is listed under Kind=Skills', found, SKILL);
    if (found) { await link.click(); await poll(() => page.url(), u => /\/marketplace\/skills\/\d+/.test(u), 20000); pubUrl = page.url(); }
    await page.getByTestId('marketplace-skill-instructions').waitFor({ timeout: 20000 });
    const txt = await page.getByTestId('marketplace-skill-instructions').innerText();
    const editable = await page.getByRole('textbox').count();
    const saveCount = await page.getByRole('button', { name: /^(Save|Discard)$/ }).count();
    const settings = await page.getByTestId('skill-settings-section').count();
    await expect('the listing shows the v2 instructions as text', txt.includes(SEAL_V2), txt.slice(-120));
    await expect('nothing on the listing is editable: no text box, no Save, no run settings', editable === 0 && saveCount === 0 && settings === 0, `textboxes ${editable}, save/discard ${saveCount}, settings ${settings}`);
    await expect('the listing tells you to add the skill to your project to use the copy', (await pageText(/add it to your project/i)) > 0, 'hint "add it to your project and trust the copy"');
  });

  await step(5, 'Add to an agent: this makes your own copy', async () => {
    await page.getByTestId('marketplace-add-skill').click();
    const d = page.getByTestId('attach-public-skill-modal'); await d.waitFor({ timeout: 15000 });
    await d.getByLabel('Agent', { exact: true }).click(); await page.getByRole('option', { name: AGENT }).click();
    await d.getByLabel('Agent version').click(); await page.getByRole('option').first().click();
    await shot('5-dialog', d);
    await d.getByRole('button', { name: 'Attach', exact: true }).click();
    await poll(() => d.isVisible(), v => !v, 30000);
    await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-skills-section'));
    await wait(1500);
    const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
    // the copy is the skill the agent version now carries (its lineage points at the published listing)
    const att = (await api('GET', `/elitea_core/application_skills/prompt_lib/${PID}/${agent.versionId}`)).json.skills || [];
    copyId = att[0] && String(att[0].skill_id ?? att[0].id);
    if (copyId) fixtures[`copy-of-${SKILL}`] = { kind: 'skill', id: copyId };
    const added = att;
    await expect('agent shows the skill on its Skills card', cards.some(c => c.includes(SKILL)), cards.join(' | '));
    await expect('the agent carries exactly one skill, and it is a new copy, not the original', !!copyId && added.length === 1 && copyId !== skill.id, `agent skills: ${JSON.stringify(added).slice(0, 200)} · original ${skill.id}`);
  });

  await step(6, 'Open the copy: editable, same files, same run setting, v2 text', async () => {
    await openApp(`skills/all/${copyId}`, filesTab());
    const files = await filesTab().innerText();
    await filesTab().click(); await wait(1200);
    const rows = await page.getByTestId('skill-file-row').allInnerTexts();
    await page.getByTestId('skill-editor-tab-instructions').click(); await wait(800);
    await openSettings();
    const txt = await instr().inputValue();
    await expect('the copy reads Files (2) and lists references/rules.md and scripts/calc.py',
      /Files \(2\)/.test(files) && ['references/rules.md', 'scripts/calc.py'].every(f => rows.some(r => r.includes(f))), `${files} · ${rows.join(' | ')}`, { defect: 'D3' });
    await expect('the copy has the v2 text (the forked version), not the base text', txt.includes(SEAL_V2) && !txt.includes(SEAL_BASE), txt.slice(-120));
    await expect('the copy keeps "Ignore project context" on', await switchOn(), `switch ${await switchOn()}`, { defect: 'D2' });
    await expect('the copy is editable: the instructions box is enabled', await instr().isEditable(), `editable ${await instr().isEditable()}`);
    const vs = await page.getByTestId('version-selector-trigger').innerText();
    await expect('the copy has one version, named base (the forked v2 is renamed)', /^\s*base\b/.test(vs), vs);
  });

  await step(7, 'Edit the copy; the original stays as it was', async () => {
    await instr().fill((await instr().inputValue()).replace(SEAL_V2, SEAL_EDIT));
    await saveSkill();
    await openApp(`skills/all/${copyId}`, instr());
    const mine = await instr().inputValue();
    await openApp(`skills/all/${skill.id}/${v2Id}`, instr());
    const orig = await instr().inputValue();
    await expect('the copy shows your edit after a reload', mine.includes(SEAL_EDIT), mine.slice(-100));
    await expect('the original v2 still has its v2 text', orig.includes(SEAL_V2) && !orig.includes(SEAL_EDIT), orig.slice(-100));
  });

  await step(8, 'Chat with the agent: the reply follows your edit and the copied rule file', async () => {
    await chatWithAgent(agent.id);
    await send('Run the QA5 fork check using the ' + SKILL + ' skill.');
    chat = chatId();
    const r = await poll(lastReply, x => !x.user && x.done || /usage budget|Details for support/.test(x.text), 150000, 1000);
    await shot('8-reply', await lastMessage());
    const budget = /usage budget/.test(r.text);
    if (budget) info('model budget', r.text.slice(0, 160));
    await expect('the reply has the edited seal ' + SEAL_EDIT, new RegExp(SEAL_EDIT).test(r.text), r.text.slice(-200), budget ? { defect: 'D4' } : {});
    await expect('the reply ends with the rule from the copied file ' + RULE, r.text.includes(RULE), r.text.slice(-200), { defect: budget ? 'D4' : 'D3' });
    await expect('the reply does not carry the old v2 seal', !r.text.includes(SEAL_V2), r.text.slice(-200));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (skill && typeof pubVersionId !== 'undefined' && pubVersionId) {
    try {
      await openApp(`skills/all/${skill.id}/${pubVersionId}`, page.getByRole('button', { name: 'Unpublish', exact: true }));
      await page.getByRole('button', { name: 'Unpublish', exact: true }).first().click();
      await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);
      await page.getByRole('button', { name: 'Publish', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
      await note('cleanup', { what: 'unpublish', ok: true });
    } catch (e) { info('cleanup failed unpublish', String(e.message).slice(0, 100)); }
  }
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (copyId) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${copyId}`, 'copy');
  if (skill) await del('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`, 'skill');
}
