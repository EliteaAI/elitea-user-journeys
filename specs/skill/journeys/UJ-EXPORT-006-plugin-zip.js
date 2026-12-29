// UJ-EXPORT-006 — Import a Claude plugin ZIP: every skill and command as a skill, all or none · journey doc journeys/skill/UJ-EXPORT-006-plugin-zip.md · run: ./run.sh UJ-EXPORT-006
// SPEC UJ-EXPORT-006 — DRAFT written 2026-12-24, NOT RUN. Locators other than skill-import-input are guesses.
// Needs:    own private project (RUN_PID); create-skill permission (without it Import is disabled)
// Fixtures: two plugin ZIPs built in memory (valid + broken); skills qa5-exp-plug-* deleted at the end
// Evidence: evidence/UJ-EXPORT-006-<VERDICT>.webm · evidence/UJ-EXPORT-006-<step>.png · evidence/UJ-EXPORT-006.json
// Open:     the plugin folder layout is not in the docs (to verify); the layout guessed here: .claude-plugin/plugin.json,
//           skills/<name>/SKILL.md, commands/<name>.md, .mcp.json, agents/<name>.md, hooks/<name>.md
const V = ENV.VARS || {};
const PREFIX = 'qa5-exp-plug-';
const skillsNamed = async () => { const r = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`); return (r.json?.items || r.json?.rows || []).filter(x => x.name.startsWith(PREFIX)); };
const crcTable = (() => { const t = []; for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
const crc32 = buf => { let c = 0xFFFFFFFF; for (const b of buf) c = crcTable[(c ^ b) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files) {
  const chunks = [], central = []; let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8');
    const data = Buffer.isBuffer(f.data) ? f.data : Buffer.from(String(f.data), 'utf8');
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0, 6); lh.writeUInt16LE(0, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12); lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(name.length, 26); lh.writeUInt16LE(0, 28);
    chunks.push(lh, name, data);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0, 8);
    ch.writeUInt16LE(0, 10); ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14); ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(data.length, 24); ch.writeUInt16LE(name.length, 28);
    ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34); ch.writeUInt32LE(0, 36);
    ch.writeUInt32LE(0, 38); ch.writeUInt32LE(0, 40); ch.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([ch, name]));
    offset += 30 + name.length + data.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8); eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12); eocd.writeUInt32LE(offset, 16); eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...chunks, cd, eocd]);
}
const SKILL_MD = (name, desc) => `---\nname: ${name}\n${desc === null ? '' : `description: ${desc}\n`}---\n\nAnswer in one short sentence and end with: Seal: PLG-${RUN}\n`;
await step(0, 'Build the plugin ZIPs in memory and record the baseline counts', async () => {
  const valid = zipStore([
    { name: '.claude-plugin/plugin.json', data: JSON.stringify({ name: `qa5-exp-plug-${RUN}`, version: '0.0.1' }) },
    { name: `skills/${PREFIX}s1/SKILL.md`, data: SKILL_MD(`${PREFIX}s1`, 'QA5 plugin skill one') },
    { name: `skills/${PREFIX}s2/SKILL.md`, data: SKILL_MD(`${PREFIX}s2`, 'QA5 plugin skill two') },
    { name: `commands/${PREFIX}cmd.md`, data: 'Command body: answer in one short sentence and end with: Seal: PLG-' + RUN },
    { name: '.mcp.json', data: JSON.stringify({ mcpServers: { qa5: { command: 'echo' } } }) },
    { name: `agents/${PREFIX}ag.md`, data: 'Agent body' },
    { name: `hooks/${PREFIX}hook.md`, data: 'Hook body' },
  ]);
  const broken = zipStore([
    { name: '.claude-plugin/plugin.json', data: JSON.stringify({ name: `qa5-exp-plug-bad-${RUN}`, version: '0.0.1' }) },
    { name: `skills/${PREFIX}bad/SKILL.md`, data: SKILL_MD(`${PREFIX}bad`, null) },
  ]);
  globalThis.__plug = { valid, broken };
  const ag = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);
  const baseAgents = (ag.json?.items || ag.json?.rows || []).length;
  info('baseline agents', baseAgents);
  fixtures._baseAgents = baseAgents;
});

await step(1, 'Add skill → Import from file → the valid plugin ZIP: the dialog lists what will be imported (to verify)', async () => {
  await openApp('skills', page.locator('body'));
  const importBtn = page.getByTestId('skill-import-button');
  if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click().catch(() => {}); await importBtn.waitFor({ timeout: 10000 }).catch(() => {}); }
  await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${PREFIX}valid.zip`, mimeType: 'application/zip', buffer: globalThis.__plug.valid });
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' }).last();
  const opened = await dlg.waitFor({ timeout: 10000 }).then(() => true, () => false);
  await wait(1200);
  const text = opened ? await dlg.innerText() : '';
  info('valid-zip dialog text', text.slice(0, 300));
  await shot('1', opened ? dlg : undefined);
  await expect('the dialog lists what will be imported (to verify: layout of the plugin folder is undocumented)', opened && new RegExp(PREFIX + '(s1|s2|cmd)').test(text), text.slice(0, 300));
});

await step(2, 'Import → a message confirms and the dialog closes; three skills are created', async () => {
  const dlg = page.getByRole('dialog').filter({ hasText: 'Import skill' }).last();
  await dlg.getByRole('button', { name: 'Import', exact: true }).click();
  await wait(3000);
  const rows = await skillsNamed();
  rows.forEach(x => { fixtures[`skill ${x.id}`] = { kind: 'skill', id: String(x.id) }; });
  await expect('three skills are created: two skills and one from the command', rows.length === 3, `${rows.length} rows: ${rows.map(x => x.name).join(',')}`);
});

await step(3, 'Agents, Toolkits and MCPs: nothing was created from the plugin MCP server, agent or hook', async () => {
  const ag = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100`);
  const now = (ag.json?.items || ag.json?.rows || []).length;
  await expect('no agent was created from the plugin', now === fixtures._baseAgents, `${fixtures._baseAgents} -> ${now}`);
  info('toolkits and MCPs panels are not queried by API here; the UI check is a first-walk item (to verify)');
});

await step(4, 'Import the broken copy (a skill without description): no skill from it is created', async () => {
  const before = (await skillsNamed()).length;
  await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first().setInputFiles({ name: `${PREFIX}broken.zip`, mimeType: 'application/zip', buffer: globalThis.__plug.broken });
  const dlg4 = page.getByRole('dialog').filter({ hasText: 'Import skill' }).last();
  const opened4 = await dlg4.waitFor({ timeout: 10000 }).then(() => true, () => false);
  info('broken-zip dialog opened', opened4);
  info('broken-zip dialog text', opened4 ? (await dlg4.innerText()).slice(0, 300) : '');
  await dlg4.getByRole('button', { name: 'Import', exact: true }).click();
  await wait(2000);
  const after = (await skillsNamed()).length;
  await shot('4');
  await expect('no skill from the broken plugin is created', after === before, `${before} -> ${after}`);
});

await step(5, 'Read the message: it names the failing item (to verify)', async () => {
  const alert = await page.getByRole('alert').first().innerText({ timeout: 2500 }).catch(() => '');
  info('failure message', alert.slice(0, 300));
  info('the exact refusal text is open until the first demo walk (to verify)', true);
});

// Cleanup (not a check): the three skills are deleted
{
  for (const x of await skillsNamed()) info('cleanup skill ' + x.id, (await api('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${x.id}`)).status);
}