// UJ-MCP-015 — Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags · journey doc journeys/mcp/UJ-MCP-015-internal-mcp-update-version.md · run: ./run.sh UJ-MCP-015
// SPEC j15-internal-mcp-update-version — an agent edit made through the internal MCP keeps its guarantees (backup, 409 on instructions, tags, rollback)
// Journey:  JOURNEYS.md J15 (UJ-MCP-015) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 15            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 15
// Needs:    a writable project with the model global.anthropic.claude-haiku-5-5; nothing else
// Fixtures: step 0, over the API, fresh() names: agent QA5-j15-parent (draft version, toolkit, nested agent, variable, 2 tags), agent QA5-j15-sub
// Channel:  the internal MCP (tools/call on /app/{pid}/mcp/elitea_core/applications) and REST are API contracts: those steps are API
//           steps; the only UI step is 3 (edit instructions in the agent editor and Save). Every MCP rejection is HTTP 200 + isError.
// Known:    minor-error-text-json-wrapper (steps 2, 6, 7: rejections are {"error": "..."} JSON, dev returns the bare text),
//           agents-temperature-not-validated (step 5: llm_settings.temperature 99 is accepted, dev answers 400 "less than or equal to 1")
// Not run:  3119 (no shared-origin version can be made: publish needs a user token on dev), 3126 and 3127 second half (a truncated model reply cannot be forced)
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json

const MCPPATH = `/app/${PID}/mcp/elitea_core/applications`;
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1, temperature: 0.5, max_tokens: 512 };
let parent, sub, A, V, tk;

var L = {
  editMode: () => page.getByRole('button', { name: 'Edit mode' }),
  instr: () => page.getByRole('textbox', { name: 'Instructions' }),
  save: () => page.getByRole('button', { name: 'Save', exact: true }),
  descr: () => page.getByRole('textbox', { name: 'Description' }),
};

// ---- API helpers (fixtures and contract reads) -------------------------------------------------
const mcp = async (tool, args) => page.evaluate(async ([p, tool, args]) => {
  const r = await fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } }) });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = null; }
  const c = j?.result?.content?.[0]?.text ?? t.slice(0, 300);
  return { http: r.status, isError: !!j?.result?.isError, text: c };
}, [MCPPATH, tool, args]);
const versions = async () => ((await api('GET', `/elitea_core/application/prompt_lib/${PID}/${A}`)).json.versions || []).map(v => `${v.id}:${v.name}:${v.status}`);
const backups = async () => (await versions()).filter(v => v.split(':')[1].startsWith('mcp-backup-'));
const getV = async id => (await api('GET', `/elitea_core/version/prompt_lib/${PID}/${A}/${id}`)).json;
const tagNames = v => (v.tags || []).map(t => t.name).sort().join(',');
const sha = s => page.evaluate(async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }, s);
const snap = v => JSON.stringify({ tools: (v.tools || []).map(t => `${t.type}:${t.name}`).sort(), vars: (v.variables || []).map(x => `${x.name}=${x.value}`),
  tags: tagNames(v), status: v.status, shared: [v.shared_id ?? null, v.shared_owner_id ?? null] });
const putRest = async (b, headers) => page.evaluate(async ([p, b, h]) => {
  const r = await fetch(p, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(b) });
  return { status: r.status, text: (await r.text()).slice(0, 200) };
}, [`/api/v2/elitea_core/version/prompt_lib/${PID}/${A}/${V}`, b, headers || {}]);
const restoreLlm = () => putRest({ name: 'base', llm_settings: LLM });

page.on('dialog', d => d.accept().catch(() => {}));   // an unsaved editor (beforeunload) must never block the next navigation

await step(0, 'Seed fixtures (API): parent agent with toolkit, nested agent, variable and tags', async () => {
  sub = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-j15-sub'), description: 'QA5 J15 sub', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: `Sub agent. Ref: QA5-${RUN}`, llm_settings: LLM }] } });
  parent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-j15-parent'), description: 'QA5 J15 parent', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: `Line one\nRef: QA5-${RUN}\nLine three`, tags: [{ name: 'qa5-old' }], llm_settings: LLM }] } });
  A = String(parent.id); V = String(parent.versions[0].id);
  tk = (await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: fresh('QA5-j15-tk'), settings: { bucket: 'qa5-j15', selected_tools: ['list_files'] } })).json;
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: +A, entity_version_id: +V, entity_type: 'agent', has_relation: true });
  const sv = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${sub.id}`)).json.versions[0].id;
  await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${sub.id}/${sv}`, { application_id: +A, version_id: +V, has_relation: true });
  await putRest({ name: 'base', variables: [{ name: 'qa5var', value: 'v1' }], tags: [{ name: 'qa5-old' }, { name: 'qa5-two' }] });
  const v = await getV(V);
  await expect('fixture has a toolkit, a nested agent, a variable and two tags', /application/.test(snap(v)) && /artifact/.test(snap(v)) && /qa5var/.test(snap(v)) && tagNames(v) === 'qa5-old,qa5-two', snap(v));
  await expect('fixture has no backup yet', (await backups()).length === 0, (await versions()).join(' '));
});

await step(1, '3100: MCP update_version with llm_settings only makes a backup first (API)', async () => {
  const n0 = (await backups()).length;
  const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, llm_settings: { ...LLM, temperature: 0.7 } });
  let bk = null; try { bk = JSON.parse(r.text).mcp_backup_version; } catch {}
  await expect('call succeeds (no isError)', r.http === 200 && !r.isError, r.text.slice(0, 160));
  await expect('response has mcp_backup_version', !!bk?.id && /^mcp-backup-/.test(bk.name || ''), JSON.stringify(bk));
  await expect('exactly one new mcp-backup-* version', (await backups()).length === n0 + 1, (await backups()).join(' '));
  await expect('llm_settings applied to the draft', (await getV(V)).llm_settings?.temperature === 0.7, JSON.stringify((await getV(V)).llm_settings));
});

await step(2, '3101: MCP update_version with instructions is rejected, nothing changes (API)', async () => {
  const before = await versions(), i0 = (await getV(V)).instructions;
  const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, instructions: 'HACKED' });
  await expect('rejected (isError) and the message names the safe patch tool', r.isError && /safe instructions patch tool/.test(r.text), r.text.slice(0, 200));
  await expect('message is the bare text, as on the current platform (not a {"error": …} JSON object)', !/^\s*\{/.test(r.text), r.text.slice(0, 120), { defect: 'minor-error-text-json-wrapper' });
  await expect('no new version', JSON.stringify(await versions()) === JSON.stringify(before), (await versions()).join(' '));
  await expect('instructions unchanged', (await getV(V)).instructions === i0, (await getV(V)).instructions);
});

await step(3, '3102: a normal edit of the instructions in the Agent editor saves with no backup (UI + REST)', async () => {
  await openApp(`agents/all/${A}?name=${encodeURIComponent(parent.name)}`, loc('editMode'));
  const n0 = (await versions()).length;
  await loc('editMode').click();
  await loc('instr').click();
  await page.keyboard.press('Control+End');
  await page.keyboard.type(` UI-${RUN}`);
  await loc('descr').click();
  const on = await poll(() => loc('save').isEnabled(), v => v === true, 15000);
  await expect('Save is enabled after typing', on, 'Save');
  await shot('3-typed');
  await loc('save').click();
  const got = await poll(async () => (await getV(V)).instructions, i => i.includes(`UI-${RUN}`), 20000);
  await expect('the saved instructions contain the typed text', got.includes(`UI-${RUN}`), got.slice(-60));
  await expect('no mcp-backup version was added by the UI save', (await versions()).length === n0, (await versions()).join(' '));
  const r = await putRest({ name: 'base', instructions: `${got}\nREST` });
  await expect('direct REST PUT with instructions answers 2xx, no 409', r.status >= 200 && r.status < 300, `${r.status}`);
  await expect('and adds no backup', (await versions()).length === n0, (await versions()).join(' '));
});

await step(4, '3103: a client header claiming internal-MCP origin is ignored on REST (REST)', async () => {
  for (const h of ['X-Internal-MCP-Request', 'X-Elitea-Internal-Mcp']) {
    const n0 = (await versions()).length;
    const r = await putRest({ name: 'base', instructions: `Line one\nRef: QA5-${RUN}\nLine three\nSpoof-${h}` }, { [h]: 'true' });
    await expect(`${h}: same result as without the header (2xx, no 409)`, r.status >= 200 && r.status < 300, `${r.status}`);
    await expect(`${h}: no backup created`, (await versions()).length === n0, (await versions()).join(' '));
  }
});

await step(5, '3111: a failed MCP edit leaves no orphan backup (API; DB not readable)', async () => {
  await restoreLlm();
  const base = await versions(), same = async () => JSON.stringify(await versions()) === JSON.stringify(base);
  const bad = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, llm_settings: { ...LLM, temperature: 99 } });
  await expect('invalid llm_settings (temperature 99) is rejected', bad.isError, bad.text.slice(0, 160), { defect: 'agents-temperature-not-validated' });
  await expect('and leaves the version list unchanged (no orphan backup)', await same(), (await versions()).join(' '), { defect: 'agents-temperature-not-validated' });
  await expect('and leaves temperature at 0.5', (await getV(V)).llm_settings?.temperature === 0.5, String((await getV(V)).llm_settings?.temperature), { defect: 'agents-temperature-not-validated' });
  await restoreLlm();
  const base2 = await versions(), same2 = async () => JSON.stringify(await versions()) === JSON.stringify(base2);
  for (const [nm, args] of [['agent_type nope', { agent_type: 'nope' }], ['tags with null name', { tags: [{ name: null }] }], ['variables without name', { variables: [{ bad: 1 }] }]]) {
    const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, ...args });
    await expect(`${nm}: rejected, no backup left`, r.isError && await same2(), r.text.slice(0, 120));
  }
});

await step(6, '3112: safe patch on a nonexistent version or application (API)', async () => {
  const base = await versions(), h = await sha((await getV(V)).instructions);
  for (const [nm, a] of [['version', { application_id: +A, version_id: 99999999 }], ['application', { application_id: 99999999, version_id: +V }]]) {
    const r = await mcp('post_elitea_core_version_instruction_patch', { project_id: +PID, ...a, expected_instructions_sha256: h, old_text: 'Line', replacement: 'X' });
    await expect(`nonexistent ${nm}: rejected with "not found"`, r.isError && /not found/i.test(r.text), r.text.slice(0, 120));
    await expect(`nonexistent ${nm}: message is the bare text`, !/^\s*\{/.test(r.text), r.text.slice(0, 120), { defect: 'minor-error-text-json-wrapper' });
    await expect(`nonexistent ${nm}: no data created`, JSON.stringify(await versions()) === JSON.stringify(base), (await versions()).join(' '));
  }
});

await step(7, '3117: malformed expected_instructions_sha256 is rejected before any change (API)', async () => {
  const base = await versions();
  for (const [nm, hh] of [['too short', 'a'.repeat(32)], ['too long', 'a'.repeat(128)], ['non-hex', 'g'.repeat(32) + 'z'.repeat(32)]]) {
    const r = await mcp('post_elitea_core_version_instruction_patch', { project_id: +PID, application_id: +A, version_id: +V, expected_instructions_sha256: hh, old_text: 'Line', replacement: 'X' });
    await expect(`${nm}: rejected`, r.isError, r.text.slice(0, 140));
    await expect(`${nm}: message is the bare validation text, as on the current platform`, !/^\s*\{/.test(r.text), r.text.slice(0, 140), { defect: 'minor-error-text-json-wrapper' });
    await expect(`${nm}: no change`, JSON.stringify(await versions()) === JSON.stringify(base), (await versions()).join(' '));
  }
});

let patchBackupId, srcSnap, srcInstr;
await step(8, '3118: the backup keeps toolkit, nested agent, variable and tags (API)', async () => {
  const src = await getV(V); srcSnap = snap(src); srcInstr = src.instructions;
  const r = await mcp('post_elitea_core_version_instruction_patch', { project_id: +PID, application_id: +A, version_id: +V,
    expected_instructions_sha256: await sha(srcInstr), old_text: 'Line one', replacement: 'Line 1' });
  let d = {}; try { d = JSON.parse(r.text); } catch {}
  patchBackupId = d.mcp_backup_version?.id;
  await expect('safe patch succeeds and returns the backup', !r.isError && !!patchBackupId, r.text.slice(0, 120));
  const b = await getV(patchBackupId);
  await expect('backup has the same toolkit, nested agent, variable and tags as before the edit', snap(b) === srcSnap, snap(b));
  await expect('backup holds the pre-edit instructions', b.instructions === srcInstr, b.instructions.slice(0, 60));
});

await step(9, '3120: the backup status is draft (API)', async () => {
  const b = await getV(patchBackupId);
  await expect('source version is draft', (await getV(V)).status === 'draft', (await getV(V)).status);
  await expect('backup status is draft', b.status === 'draft', b.status);
});

await step(10, '3123: an update that omits tags keeps the tags (API)', async () => {
  const before = tagNames(await getV(V)), n0 = (await backups()).length;
  const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, notes: 'tags omitted' });
  await expect('call succeeds and makes a backup', !r.isError && (await backups()).length === n0 + 1, r.text.slice(0, 100));
  await expect('tags are not wiped', tagNames(await getV(V)) === before && before.length > 0, `${before} -> ${tagNames(await getV(V))}`);
});

await step(11, '3125: a non-empty tags list replaces the tag set (API)', async () => {
  const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, tags: [{ name: 'new-tag-a' }, { name: 'new-tag-b' }] });
  await expect('call succeeds', !r.isError, r.text.slice(0, 100));
  await expect('tags are exactly the new list', tagNames(await getV(V)) === 'new-tag-a,new-tag-b', tagNames(await getV(V)));
});

await step(12, '3124: tags: [] clears the tags (API)', async () => {
  const r = await mcp('put_elitea_core_version', { project_id: +PID, application_id: +A, version_id: +V, tags: [] });
  await expect('call succeeds', !r.isError, r.text.slice(0, 100));
  await expect('tags are empty', tagNames(await getV(V)) === '', tagNames(await getV(V)));
});

await step(13, '3127 (first half): one safe-patch edit makes exactly one backup and a new hash (API)', async () => {
  const n0 = (await backups()).length, i0 = (await getV(V)).instructions;
  const r = await mcp('post_elitea_core_version_instruction_patch', { project_id: +PID, application_id: +A, version_id: +V,
    expected_instructions_sha256: await sha(i0), old_text: 'Line 1', replacement: 'Line 1 again' });
  let d = {}; try { d = JSON.parse(r.text); } catch {}
  await expect('exactly one backup was added', (await backups()).length === n0 + 1, (await backups()).join(' '));
  const i1 = (await getV(V)).instructions;
  await expect('the response hash is the hash of the new instructions', d.instructions_sha256 === await sha(i1) && i1 !== i0, String(d.instructions_sha256).slice(0, 16));
  info('3127 second half', 'NOT RUN: the model reply cannot be cut off on demand; no Continue step was possible');
});

await step(14, '3119 and 3126: not run here', async () => {
  info('3119', 'NOT RUN: a shared-origin version needs a published agent; publish needs a user token on dev. A plain version backup has shared_id/shared_owner_id null.');
  info('3126', 'NOT RUN: needs a tool call truncated mid-emission, which cannot be forced.');
  const b = await getV(patchBackupId);
  await expect('plain-source backup has shared_id and shared_owner_id null', (b.shared_id ?? null) === null && (b.shared_owner_id ?? null) === null, JSON.stringify([b.shared_id, b.shared_owner_id]));
});
