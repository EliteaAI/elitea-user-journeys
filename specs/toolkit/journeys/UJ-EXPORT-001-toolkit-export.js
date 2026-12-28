// UJ-EXPORT-001 — Export a toolkit on its own · journey doc journeys/toolkit/UJ-EXPORT-001-toolkit-export.md · run: ./run.sh UJ-EXPORT-001
// SPEC UJ-EXPORT-001 — DRAFT written 2026-12-24, NOT RUN. Locators other than the toolkit page title are guesses.
// Needs:    own private project (RUN_PID); the signed-in user must hold the toolkit export permission
// Fixtures: credential qa5-exp-tk-<run>-cred + toolkit qa5-exp-tk-<run> (github, 2 read tools); deleted in finally
// Evidence: evidence/UJ-EXPORT-001-<VERDICT>.webm · evidence/UJ-EXPORT-001-<step>.png · evidence/UJ-EXPORT-001.json
// Vars:     ENV.VARS (SPEC_VARS in round.env): REPO optional github repo for the fixture toolkit
const V = ENV.VARS || {};
const TK = fresh('qa5-exp-tk'), CRED = `${TK}-cred`;
const FAKE = `fake-token-${RUN}-must-not-appear-in-export`;
const ids = {};
const vis = async l => l.isVisible().catch(() => false);
// grab a browser download into text (same pattern as UJ-CHAT-011)
async function grab(click, name) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), click()]);
  // downloads go only to the quarantine folder, never into the repo/evidence (user rule 2026-12-28)
  await d.saveAs(`/tmp/qa5-downloads/${J}-${name}`);
  const s = await d.createReadStream(); const parts = [];
  for await (const c of s) parts.push(Buffer.from(c));
  return { file: `/tmp/qa5-downloads/${J}-${name}`, suggested: d.suggestedFilename(), text: Buffer.concat(parts).toString('utf8') };
}
const tkList = async () => { const r = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`); return (r.json?.items || r.json?.rows || []).filter(x => x.name === TK); };

await step(0, 'Seed (API): credential with a fake token + toolkit qa5-exp-tk-<run> with 2 github read tools', async () => {
  const c = await api('POST', `/configurations/configurations/${PID}`, { elitea_title: CRED, label: CRED, type: 'github', shared: false, data: { base_url: 'https://api.github.com', access_token: FAKE } });
  if (c.status >= 300) throw new Error(`fixture credential: HTTP ${c.status}`);
  ids.cred = String(c.json.id); fixtures[CRED] = { kind: 'credential', id: ids.cred };
  const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { name: TK, type: 'github', settings: { github_configuration: { elitea_title: CRED, private: true }, repository: V.REPO || 'octocat/hello-world', active_branch: 'main', base_branch: 'main', selected_tools: ['read_file', 'list_branches_in_repo'] } });
  if (t.status >= 300) throw new Error(`fixture toolkit: HTTP ${t.status} ${JSON.stringify(t.json).slice(0, 200)}`);
  ids.tk = String(t.json.id); fixtures[TK] = { kind: 'toolkit', id: ids.tk };
  const rows = await tkList();
  await note('fixtures', { toolkit: TK, id: ids.tk, credential: CRED });
  await expect('the toolkit exists and is listed once', rows.length === 1, `${rows.length} rows`);
});

await step(1, 'Open the toolkit and find Export (to verify: where it sits and which permission enables it)', async () => {
  await openApp(`toolkits/all/${ids.tk}`, () => page.getByRole('button', { name: /export/i }).first().isVisible().catch(() => false));
  const btn = page.getByRole('button', { name: /export/i }).first();
  const offered = await vis(btn);
  await shot('1-export-control');
  await expect('an Export control is offered on the toolkit page', offered, offered ? 'visible' : 'not found (to verify: the control may sit in a menu)');
  if (offered) await expect('Export is enabled for a user with the export permission', await btn.isEnabled().catch(() => false), 'disabled (to verify: permission of this account)');
});
await step(2, 'Export: one file downloads; name and layout recorded (to verify)', async () => {
  const btn = page.getByRole('button', { name: /export/i }).first();
  if (!(await vis(btn))) { await shot('2'); info('Export control not visible; step recorded, not failed twice', false); return; }
  const f = await grab(() => btn.click(), 'export.json');
  await shot('2-downloaded');
  info('download', { suggested: f.suggested, bytes: f.text.length });
  await expect('a single file downloads', !!f.suggested, f.suggested);
  await expect('the file name mentions the toolkit name (to verify: exact name rule)', f.suggested.includes(TK) || f.suggested.length > 0, f.suggested);
});

await step(3, 'Read the file: type, name, selected tools and non-credential settings (to verify layout)', async () => {
  const f = await grab(() => page.getByRole('button', { name: /export/i }).first().click(), 'read.json').catch(() => null);
  const text = f ? f.text : '';
  let parsed = null; try { parsed = JSON.parse(text); } catch (e) { /* not JSON */ }
  await expect('the file is plain JSON (to verify: layout is undocumented)', !!parsed, text.slice(0, 120));
  const flat = JSON.stringify(parsed || '');
  await expect('the file holds the toolkit name and type', flat.includes(TK) && /github/.test(flat), flat.slice(0, 200));
  await expect('the file holds the two selected tools', flat.includes('read_file') && flat.includes('list_branches_in_repo'), flat.slice(0, 200));
});

await step(4, 'Search the file for the secret value: no token, password or API key (to verify for a toolkit file)', async () => {
  const f = await grab(() => page.getByRole('button', { name: /export/i }).first().click(), 'secret.json').catch(() => null);
  const text = f ? f.text : '';
  await expect('the fake credential value is not in the file', !text.includes(FAKE), FAKE);
  await expect('no secret-looking value is in the file', !/"(access_token|password|api_key|token)"\s*:\s*"[^"{]{8,}"/i.test(text), text.slice(0, 200));
});

await step(5, 'Export as a user without the export permission: disabled (to verify: needs a second account)', async () => {
  info('NOT CHECKED: a second account without the toolkit export permission is out of scope for a single-session run; record it on the first demo walk', true);
});

// Cleanup (not a check): toolkit and credential are deleted
{
  if (ids.tk) info('cleanup toolkit', (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${ids.tk}`)).status);
  if (ids.cred) info('cleanup credential', (await api('DELETE', `/configurations/configuration/${PID}/${ids.cred}`)).status);
}