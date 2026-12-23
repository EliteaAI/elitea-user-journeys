// UJ-SKILL-010 — Give a skill supporting files and a script · journey doc journeys/skill/UJ-SKILL-010-skill-files.md · run: ./run.sh UJ-SKILL-010
// SPEC j10-skill-files — Give a skill supporting files and a script: import a skill ZIP, see its files, an agent's reply
//                         follows the reference file and runs the script, export the package, keep the files in v2
// Journey:  JOURNEYS.md J10 (UJ-SKILL-010) · feature skills · written 2026-12-09 by maryna-apanasik
// Repro:    ./run.sh 10           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
// Needs:    a default chat model for agents; the skill package feature (elitea-platform PR #3212: ZIP import, package
//           files, skill scripts in elitea-code-runner) in the deployed build
// Fixtures: step 0 (API): agent QA5-Files-Agent-<run>. The skill ZIP qa5-files-<run>.zip (SKILL.md, references/rules.md,
//           scripts/calc.py; same content as specs/lib/mkskillzip.py) is built in memory here. Import, attach, chat,
//           export and the new version are UI steps.
// Known:    D1 — the deployed build refuses ZIP import ("Only .md files can be imported."), so steps 2–8 are not
//           reachable; they are asserted as the correct behaviour, tagged D1, and run for real once D1 is fixed.
//           Steps 2–8 locators come from elitea-platform origin/main (027bc175) code, not yet seen in a deployed UI.
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10-<exported>.zip · evidence/j10.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Dn' }; no ids or names from earlier runs, no tokens, no credentials.

const RULE = '-- FILES-RULE-1010 --';
const CALC = 'CALC-1010 SUM=5';
const FILES = ['references/rules.md', 'scripts/calc.py'];
let agent, AGENT, SKILL, zip, skillId, blocked = '';

// ---- a stored (uncompressed) ZIP, built here: run-code has no fs, and setFiles takes a buffer ----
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
  [`${name}/SKILL.md`, `---\nname: ${name}\ndescription: Use when the user asks to add two numbers with the QA5 calculator.\n---\n# QA5 calculator skill\n\nBefore answering, read \`references/rules.md\` and follow every rule in it.\n\nTo add two numbers, run \`scripts/calc.py <a> <b>\`. It prints the sum and writes \`result.txt\`.\nReport the line the script printed.\n`],
  [`${name}/references/rules.md`, `# Answer rules\n\n- End every answer with the line \`${RULE}\`.\n`],
  [`${name}/scripts/calc.py`, 'import os\nimport sys\n\na, b = float(sys.argv[1]), float(sys.argv[2])\ns = a + b\ns = int(s) if s == int(s) else s\nout = os.environ.get("ELITEA_OUTPUT_DIR") or "output"\nos.makedirs(out, exist_ok=True)\nwith open(os.path.join(out, "result.txt"), "w") as f:\n    f.write(f"CALC-1010 SUM={s}\\n")\nprint(f"CALC-1010 SUM={s}")\n'],
];
// Steps after a refused import can't run: assert the step's correct result, tagged with the blocking defect.
const unreachable = async what => { await expect(what, false, `not reachable: ${blocked}`, { defect: 'D1' }); };
const filesTab = () => page.getByTestId('skill-editor-tab-files');
async function fileRows() {
  await filesTab().click(); await wait(1200);
  return page.getByTestId('skill-file-row').allInnerTexts();
}

await step(0, 'Seed the agent (API) and build the skill ZIP', async () => {
  AGENT = fresh('QA5-Files-Agent'); SKILL = fresh('qa5-files');
  agent = await agentFixture(AGENT, 'You are a QA5 helper. Use your skills when the user asks.');
  zip = makeZip(skillPackage(SKILL));
  info('skill ZIP', `${SKILL}.zip · ${zip.length} bytes · ${skillPackage(SKILL).map(e => e[0]).join(', ')}`);
  await note('fixtures', fixtures);
});

await step(1, 'Skills → Import → choose the ZIP', async () => {
  await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
  const importBtn = page.getByRole('button', { name: 'Import', exact: true });
  if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click(); await importBtn.waitFor({ timeout: 10000 }); }
  // The Import button clicks a hidden <input type=file>; setting it directly opens the same dialog without a native
  // chooser (a chooser left open blocks every playwright-cli command).
  await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first()
    .setInputFiles({ name: `${SKILL}.zip`, mimeType: 'application/zip', buffer: zip });
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' });
  const opened = await dlg.waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  const alert = opened ? '' : await page.getByRole('alert').filter({ hasText: /import/i }).first().innerText({ timeout: 3000 }).catch(() => '');
  const text = opened ? await dlg.innerText() : alert;
  await shot('1-import', opened ? dlg : undefined);
  await expect('the Import skill dialog opens for the ZIP', opened, opened ? text.slice(0, 200) : `no dialog; message: "${alert}"`, { defect: 'D1' });
  if (!opened) { blocked = `the ZIP import is refused ("${alert}")`; return; }
  await expect('the dialog names the skill and counts 2 package files', text.includes(SKILL) && /Included package files: 2/.test(text), text.slice(0, 300));
});

await step(2, 'Import; open the skill: Files (2)', async () => {
  if (blocked) return unreachable('the skill page shows the tab Files (2) with both files');
  await page.getByRole('dialog').getByRole('button', { name: 'Import', exact: true }).click();
  const listed = await page.getByText(SKILL, { exact: true }).first().waitFor({ timeout: 30000 }).then(() => true).catch(() => false);
  await expect('the imported skill appears in the Skills list', listed, SKILL);
  const row = ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`)).json.items || []).find(r => r.name === SKILL);
  skillId = row && String(row.id);
  fixtures[SKILL] = { kind: 'skill', id: skillId, created: 'UI import' };
  await openApp(`skills/all/${skillId}`, filesTab());
  const tab = await filesTab().innerText();
  const rows = await fileRows();
  await expect('the tab reads Files (2)', /Files \(2\)/.test(tab), tab);
  await expect('the Files tab lists references/rules.md and scripts/calc.py', FILES.every(f => rows.some(r => r.includes(f))), rows.join(' | '));
});

await step(3, 'Open references/rules.md', async () => {
  if (blocked) return unreachable(`references/rules.md shows ${RULE}`);
  await page.getByRole('button', { name: 'View references/rules.md' }).click();
  const box = page.getByRole('dialog').getByLabel('Content');
  await box.waitFor({ timeout: 15000 });
  const body = await box.inputValue();
  await shot('3-rules', page.getByRole('dialog'));
  await expect('the file shows the rule line', body.includes(RULE), body.slice(0, 200));
  await page.keyboard.press('Escape');
});

await step(4, 'Attach the skill to the agent (agent editor → Skills)', async () => {
  if (blocked) return unreachable('the agent shows the skill on its Skills card');
  await attachSkill(agent.id, skillId, SKILL);
  const cards = await page.getByTestId('agent-attached-skill').allInnerTexts();
  await expect('the agent shows the skill on its Skills card', cards.some(c => c.includes(SKILL)), cards.join(' | '));
});

await step(5, 'Chat with the agent: add 2 and 3 with the script', async () => {
  if (blocked) return unreachable(`the reply has ${CALC} and ${RULE}`);
  await chatWithAgent(agent.id);
  await send(`Use the ${SKILL} skill: add 2 and 3 with its calculator script.`);
  const r = await waitReply(/FILES-RULE-1010|CALC-1010/, 180000).catch(async () => lastReply());
  await shot('5-reply', await lastMessage());
  await expect('the reply has the script output', r.text.includes(CALC), r.text.slice(-300));
  await expect('the reply follows rules.md', r.text.includes(RULE), r.text.slice(-300));
});

await step(6, 'Look under the answer: result.txt', async () => {
  if (blocked) return unreachable('the reply shows the output file result.txt');
  const msg = await lastMessage();
  const t = await msg.innerText();
  await shot('6-file', msg);
  await expect('the reply shows result.txt', /result\.txt/.test(t), t.slice(-300));
});

await step(7, 'Export the skill', async () => {
  if (blocked) return unreachable('Export downloads a .zip with SKILL.md, references/rules.md, scripts/calc.py');
  await openApp(`skills/all/${skillId}`, page.getByRole('button', { name: 'Export', exact: true }));
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Export', exact: true }).click()]);
  const file = `evidence/${J}-${d.suggestedFilename()}`;
  await d.saveAs(`${OUT}/${file}`);
  const chunks = []; for await (const c of await d.createReadStream()) chunks.push(c);
  const bin = Buffer.concat(chunks).toString('latin1');
  info('exported file', file);
  await expect('the export is a .zip', /\.zip$/.test(d.suggestedFilename()), d.suggestedFilename());
  await expect('the ZIP holds SKILL.md and both files', ['SKILL.md', ...FILES].every(f => bin.includes(f)), file);
});

await step(8, 'Create version v2: Files (2)', async () => {
  if (blocked) return unreachable('version v2 opens with the tab Files (2)');
  await page.getByRole('button', { name: 'New version', exact: true }).click();
  const m = page.getByRole('dialog').filter({ has: page.getByTestId('skill-version-name-input') });
  await m.waitFor({ timeout: 15000 });
  await page.getByTestId('skill-version-name-input').fill('v2');
  await m.getByRole('button', { name: 'Confirm' }).click();
  await poll(() => m.isVisible(), v => !v, 30000);
  await poll(() => page.getByTestId('version-selector-trigger').innerText().catch(() => ''), t => /v2/.test(t), 30000);
  const tab = await filesTab().innerText();
  const rows = await fileRows();
  await expect('v2 shows the tab Files (2)', /Files \(2\)/.test(tab), tab);
  await expect('v2 lists both files', FILES.every(f => rows.some(r => r.includes(f))), rows.join(' | '));
});
