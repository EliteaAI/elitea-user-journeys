// ctrl-fork-base-files — CONTROL for UJ-FORK-006 (not a journey): publish the BASE version (which has the two package files and
// "Ignore project context" on), add it to an agent, open the copy. Separates "the fork drops files / run settings" from
// "the version already had none" (new version v2 starts with Files (0), #4389). Also reads the published snapshot over the API
// (root-cause data only) to see whether the run setting is lost at publish or at fork.
// Run: ./run.sh ctrl-fork-base-files    Cleanup (finally): unpublish, delete the agent, the copy and the original.
const RULE = '-- FORK6-RULE --';
const SEAL_BASE = `FORK6-BASE-${RUN}`, SEAL_V2 = `FORK6-V2-${RUN}`, SEAL_EDIT = `FORK6-EDIT-${RUN}`;
const PUB = `qa5-fk6c-pub-${RUN}`;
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


let probe = {};
try {
  await step(0, 'Seed: agent, skill ZIP imported, run setting on, tag', async () => {
    AGENT = fresh('QA5-Fork-Ctrl-Agent'); SKILL = fresh('qa5-fk6c');
    agent = await agentFixture(AGENT, 'You are a QA5 helper. Use your skills when the user asks.');
    zip = makeZip(skillPackage(SKILL));
    await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
    const importBtn = page.getByRole('button', { name: 'Import', exact: true });
    if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {}); await importBtn.waitFor({ timeout: 10000 }); }
    await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${SKILL}.zip`, mimeType: 'application/zip', buffer: zip });
    const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
    await dlg.waitFor({ timeout: 15000 });
    await dlg.getByRole('button', { name: 'Import', exact: true }).click();
    await poll(() => dlg.isVisible().catch(() => false), v => !v, 30000);
    const row = await poll(() => skillByName(SKILL), Boolean, 30000);
    skill = { id: row && String(row.id) };
    fixtures[SKILL] = { kind: 'skill', id: skill.id, created: 'UI import', versions: [] };
    await openApp(`skills/all/${skill.id}`, filesTab());
    await openSettings(); await ctxSwitch().waitFor({ timeout: 15000 });
    if (!(await switchOn())) await ctxSwitch().click();
    const tags = page.getByTestId('skill-tags-input'); await tags.click(); await tags.fill('qa5'); await page.keyboard.press('Enter');
    await saveSkill();
    await expect('the base version has Files (2) and the switch on', /Files \(2\)/.test(await filesTab().innerText()) && (await switchOn()), await filesTab().innerText());
  });
  await step(1, 'Publish the base version', async () => {
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
    await m.getByLabel('Published version name').fill(PUB);
    await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
    await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 fork control ${RUN}`);
    await m.getByRole('button', { name: 'Continue' }).click();
    const pub = m.getByRole('button', { name: 'Publish', exact: true }); await pub.waitFor({ timeout: 60000 }); await pub.click();
    await poll(() => m.isVisible(), v => !v, 60000);
    const row = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`)).json.versions.find(v => v.name === PUB);
    pubVersionId = row && String(row.id);
    const snap = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}/${pubVersionId}`)).json;
    probe.snapshot_run_settings = snap.version_details?.run_settings ?? null;
    info('published snapshot run_settings (API, root cause only)', JSON.stringify(probe.snapshot_run_settings));
    await expect('the published version exists', !!pubVersionId, PUB);
    // the published snapshot as the owner sees it in the source project: files and run setting at the publish step
    await openApp(`skills/all/${skill.id}/${pubVersionId}`, filesTab());
    const snapFiles = await filesTab().innerText(); await openSettings();
    const snapOn = await switchOn();
    info('published snapshot, opened in the source project', `${snapFiles} · switch ${snapOn}`);
    await expect('the published snapshot keeps Files (2) (so a loss is at the fork, not the publish)', /Files \(2\)/.test(snapFiles), snapFiles, { defect: 'D3' });
    await expect('the published snapshot keeps "Ignore project context" on', snapOn, `switch ${snapOn}`, { defect: 'D2' });
  });
  await step(2, 'Add it to the agent from the listing; open the copy', async () => {
    await openApp(`marketplace?kind=skills&query=${encodeURIComponent(SKILL)}`, page.getByTestId('marketplace-card').first(), 60000).catch(() => {});
    const link = page.locator('[data-testid^="marketplace-card-link-"]').filter({ hasText: SKILL }).first();
    await link.waitFor({ timeout: 30000 }); await link.click();
    await page.getByTestId('marketplace-add-skill').click();
    const d = page.getByTestId('attach-public-skill-modal'); await d.waitFor({ timeout: 15000 });
    await d.getByLabel('Agent', { exact: true }).click(); await page.getByRole('option', { name: AGENT }).click();
    await d.getByLabel('Agent version').click(); await page.getByRole('option').first().click();
    await d.getByRole('button', { name: 'Attach', exact: true }).click();
    await poll(() => d.isVisible(), v => !v, 30000);
    const att = (await api('GET', `/elitea_core/application_skills/prompt_lib/${PID}/${agent.versionId}`)).json.skills || [];
    copyId = att[0] && String(att[0].skill_id ?? att[0].id);
    if (copyId) fixtures[`copy-of-${SKILL}`] = { kind: 'skill', id: copyId };
    await openApp(`skills/all/${copyId}`, filesTab());
    const files = await filesTab().innerText();
    await openSettings();
    const on = await switchOn();
    const cp = (await api('GET', `/elitea_core/skill/prompt_lib/${PID}/${copyId}`)).json;
    probe.copy_run_settings = cp.version_details?.run_settings ?? null;
    info('copy run_settings (API, root cause only)', JSON.stringify(probe.copy_run_settings));
    await expect('the copy of a version that has files reads Files (2)', /Files \(2\)/.test(files), files);
    await expect('the copy keeps "Ignore project context" on', on, `switch ${on}`, { defect: 'D2' });
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (skill && pubVersionId) {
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
