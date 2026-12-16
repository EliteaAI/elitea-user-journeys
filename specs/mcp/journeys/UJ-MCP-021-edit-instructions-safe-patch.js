// UJ-MCP-021 — Edit an agent's instructions from chat through the safe-patch tool · journey doc journeys/mcp/UJ-MCP-021-edit-instructions-safe-patch.md · run: ./run.sh UJ-MCP-021
// SPEC j14-edit-instructions-safe-patch — an agent's instructions are edited from chat through the safe-patch tool (hash guard, one backup, bad edits rejected)
// Journey:  JOURNEYS.md J14 (UJ-MCP-021) · feature mcps · written 2026-12-16 by bhargavipatel22
// Repro:    ./run.sh 14            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
// Needs:    a writable project with the model global.anthropic.claude-haiku-5-5; nothing else
// Fixtures: step 0, over the API, fresh() names: agent QA5-j14-parent (draft version, tag, variable, nested agent), agent QA5-j14-sub,
//           agent QA5-j14-chat (separate agent for the chat step, so the parent's backup counts stay clean)
// Channel:  step 2 (3097) is a UI step: the Agent & Pipeline Builder tool is switched on in the agent editor and the edit is asked in the
//           agent's chat. Steps 1, 3-14 are API contract checks (tools/call on /app/{pid}/mcp/elitea_core/applications, REST for reads):
//           the safe-patch tool has no UI. Every MCP rejection is HTTP 200 + isError (not HTTP 409), same on dev.
// Known:    minor-error-text-json-wrapper (steps 7-12: rejection text is {"error": "..."} JSON, dev returns the bare text),
//           regression-builder-chat-edit (step 2: with the Builder tool on, every chat turn fails "This agent turn requires the current execution path")
// Not run:  3110 (a published/embedded version cannot be made: dev publish answers ai_validation_failed "User token not found"; the step records it),
//           3096 step 4 (no empty-instructions fixture)
// Evidence: evidence/j14-<VERDICT>.webm · evidence/j14-<step>.png · evidence/j14.json

const MCPPATH = `/app/${PID}/mcp/elitea_core/applications`;
const LLM = { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 };
const OLD1 = `Unique-token ALPHA-${RUN} appears once.`;
const INS = `Rule one: be brief.\nRule two: be polite.\n${OLD1}\nRepeat phrase here. Repeat phrase here.\nSpecial chars (a+b)*c [x] $1.\nEnd of prompt.`;
page.on('dialog', d => d.accept().catch(() => {}));   // the editor's "unsaved changes" beforeunload prompt
let parent, sub, chatAgent, A, V, tk, h0, patchRes, backupId, insAfterPatch;

var L = {
  builderSwitch: () => page.getByText('Agent & Pipeline Builder', { exact: true }).locator('xpath=ancestor::div[.//*[@role="switch"]][1]').getByRole('switch').first(),
  save: () => page.getByRole('button', { name: 'Save', exact: true }).and(page.locator(':visible')).last(),
  chatBox: () => page.getByTestId('chat-message-input').first(),
  instr: () => page.getByRole('textbox', { name: 'Instructions' }),
};

// ---- API helpers (fixtures and contract reads) -------------------------------------------------
const mcp = async (tool, args) => page.evaluate(async ([p, tool, args]) => {
  const r = await fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } }) });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = null; }
  const c = j?.result?.content?.[0]?.text ?? t.slice(0, 300);
  return { http: r.status, isError: !!j?.result?.isError, text: c };
}, [MCPPATH, tool, args]);
const ids = () => ({ project_id: +PID, application_id: +A, version_id: +V });
const versions = async (app = A) => ((await api('GET', `/elitea_core/application/prompt_lib/${PID}/${app}`)).json.versions || []).map(v => `${v.id}:${v.name}:${v.status}`);
const backups = async () => (await versions()).filter(v => v.split(':')[1].startsWith('mcp-backup-'));
const getV = async (id = V, app = A) => (await api('GET', `/elitea_core/version/prompt_lib/${PID}/${app}/${id}`)).json;
const sha = s => page.evaluate(async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }, s);
const readMcp = async (id = V) => { const r = await mcp('get_elitea_core_version', { ...ids(), version_id: +id }); let d = null; try { d = JSON.parse(r.text); } catch {} return { r, d }; };
const snap = d => JSON.stringify({ tags: (d.tags || []).map(t => t.name).sort(), vars: (d.variables || []).map(x => `${x.name}=${x.value}`),
  nested: (d.tools || []).map(t => `${t.type}:${t.name}`).sort() });

// A rejected patch: same instructions, no new version, error text carries `phrase`; the dev text is bare (minor-error-text-json-wrapper when wrapped in JSON).
async function rejected(label, args, phrase) {
  const before = (await getV()).instructions, nb = (await backups()).length;
  const r = await mcp('post_elitea_core_version_instruction_patch', { ...ids(), ...args });
  await expect(`${label}: the call is refused (isError)`, r.isError, r.text.slice(0, 200));
  await expect(`${label}: the message says why`, phrase.test(r.text), r.text.slice(0, 200));
  await expect(`${label}: the message is the bare text, not a JSON object`, !r.text.trim().startsWith('{'), r.text.slice(0, 120), { defect: 'minor-error-text-json-wrapper' });
  await expect(`${label}: instructions unchanged`, (await getV()).instructions === before, 'unchanged');
  await expect(`${label}: no new backup`, (await backups()).length === nb, (await backups()).join(' '));
}

await step(0, 'Seed fixtures (API): parent agent with tag, variable and nested agent; sub agent; chat agent', async () => {
  const mk = (name, desc, extra) => fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name, description: desc, type: 'agent', versions: [{ name: 'base', agent_type: 'openai', llm_settings: LLM, ...extra }] } });
  sub = await mk(fresh('QA5-j14-sub'), 'QA5 J14 sub', { instructions: `Sub agent. Ref: QA5-${RUN}` });
  parent = await mk(fresh('QA5-j14-parent'), 'QA5 J14 parent', { instructions: INS, tags: [{ name: 'qa5-j14' }], variables: [{ name: 'topic', value: 'widgets' }] });
  chatAgent = await mk(fresh('QA5-j14-chat'), 'QA5 J14 chat agent', { instructions: 'Rule one: be brief.\nRule two: be polite.' });
  const vid = r => String(r.versions?.[0]?.id ?? r.version_details?.id);
  A = String(parent.id); V = vid(parent);
  tk = (await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'application', name: fresh('QA5-j14-sub'),
    settings: { variables: [], application_id: +sub.id, application_version_id: +vid(sub) } })).json;
  await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${tk.id}`, { entity_id: +A, entity_version_id: +V, entity_type: 'agent', has_relation: true });
  const { d } = await readMcp();
  await expect('fixture parent has a tag, a variable and the nested agent', /qa5-j14/.test(snap(d)) && /topic=widgets/.test(snap(d)) && /application/.test(snap(d)), snap(d));
  await expect('fixture has no backup yet', (await backups()).length === 0, (await versions()).join(' '));
  await note('fixtures', fixtures);
});

await step(1, '3096: get_version_details returns instructions_sha256 = sha256(instructions) (API)', async () => {
  const { r, d } = await readMcp();
  h0 = d?.instructions_sha256;
  await expect('the version read succeeds and has instructions_sha256', r.http === 200 && !r.isError && typeof h0 === 'string', r.text.slice(0, 120));
  await expect('the hash is 64 hex characters', /^[0-9a-f]{64}$/.test(h0 || ''), h0);
  await expect('it equals sha256 of the instructions computed outside the product', h0 === await sha(d.instructions), `${h0} vs ${await sha(d.instructions)}`);
  info('empty-instructions variant (3096 step 4)', 'NOT RUN: no empty-instructions fixture');
});

await step(2, '3097: ask the agent in chat to edit its instructions (UI)', async () => {
  await openApp(`agents/all/${chatAgent.id}`, page.getByTestId('chat-with-agent-button').or(loc('save')).first());
  await loc('builderSwitch').scrollIntoViewIfNeeded().catch(() => {});
  await loc('builderSwitch').click();
  await loc('save').click({ timeout: 15000, force: true }); await wait(2500);
  await shot('2-builder-on');
  await loc('chatBox').click();
  const cv = String(chatAgent.versions?.[0]?.id ?? chatAgent.version_details?.id);
  await send(`Use your agent tools to edit the instructions of this agent (application ${chatAgent.id}, project ${PID}, version id ${cv}, version name base). First read the version, then change the text 'Rule one: be brief.' to 'Rule one: be very brief.' using the instruction patch tool. Do not change anything else.`);
  const r = await waitReply(null, 150000);
  await shot('2-reply', await lastMessage());
  await expect('the chat turn is not refused with "requires the current execution path"', !/requires the current execution path/i.test(r.text), r.text.slice(0, 200), { defect: 'regression-builder-chat-edit' });
  const ins = (await getV(String(chatAgent.versions[0]?.id ?? chatAgent.version_details?.id), chatAgent.id)).instructions || '';
  await openApp(`agents/all/${chatAgent.id}`, loc('save'));
  const shown = await page.getByText(/Rule one: be very brief\./).count();
  await expect('the editor shows the edited instructions "Rule one: be very brief."', shown > 0, ins.slice(0, 120), { defect: 'regression-builder-chat-edit' });
});

await step(3, '3098: a successful patch makes exactly one backup and updates the draft (API)', async () => {
  const n0 = (await backups()).length;
  patchRes = await mcp('post_elitea_core_version_instruction_patch', { ...ids(), expected_instructions_sha256: h0, old_text: `ALPHA-${RUN}`, replacement: `BETA-${RUN}` });
  await expect('the patch call succeeds', patchRes.http === 200 && !patchRes.isError, patchRes.text.slice(0, 160));
  const bk = await backups();
  await expect('exactly one new mcp-backup-<version>-<timestamp> version', bk.length === n0 + 1 && new RegExp(`^\\d+:mcp-backup-${V}-\\d{8}T\\d+Z:`).test(bk[bk.length - 1] || ''), bk.join(' '));
  backupId = bk[bk.length - 1].split(':')[0];
  const b = await getV(backupId), d = await getV();
  await expect('the backup holds the pre-edit instructions', b.instructions === INS, (b.instructions || '').slice(0, 80));
  await expect('the backup keeps tag, variable and nested agent', snap(await (await readMcp(backupId)).d) === snap((await readMcp()).d), snap((await readMcp(backupId)).d));
  await expect('the draft has the replacement and both exist together', d.instructions.includes(`BETA-${RUN}`) && !d.instructions.includes(`ALPHA-${RUN}`), d.instructions.slice(0, 120));
  insAfterPatch = d.instructions;
});

await step(4, '3099: the response carries mcp_backup_version and the new hash (API)', async () => {
  let j = null; try { j = JSON.parse(patchRes.text); } catch {}
  await expect('mcp_backup_version has the id and name of the real backup', String(j?.mcp_backup_version?.id) === backupId && /^mcp-backup-/.test(j?.mcp_backup_version?.name || ''), JSON.stringify(j?.mcp_backup_version));
  await expect('instructions_sha256 equals sha256 of the new instructions', j?.instructions_sha256 === await sha(insAfterPatch), j?.instructions_sha256);
});

await step(5, '3113: only the targeted phrase changed (API)', async () => {
  await expect('the new text equals the old text with just that phrase swapped', insAfterPatch === INS.replace(`ALPHA-${RUN}`, `BETA-${RUN}`), insAfterPatch.slice(0, 120));
});

await step(6, '3129: the nested agent link survives the edit (API)', async () => {
  const d = (await readMcp()).d;
  await expect('the nested sub agent is still linked on the draft', (d.tools || []).some(t => t.type === 'application' && /QA5-j14-sub/.test(t.name)), snap(d));
});

await step(7, '3104: a stale hash is rejected, no side effects (API)', async () => {
  await rejected('stale hash', { expected_instructions_sha256: h0, old_text: `BETA-${RUN}`, replacement: 'GAMMA' }, /changed after they were read/i);
});

await step(8, '3105: old_text with 0 matches is rejected (API)', async () => {
  const h = (await readMcp()).d.instructions_sha256;
  await rejected('0 matches', { expected_instructions_sha256: h, old_text: 'NOT-THERE-XYZ', replacement: 'q' }, /found 0 matches/i);
});

await step(9, '3106: old_text with 2 matches is rejected with the count (API)', async () => {
  const h = (await readMcp()).d.instructions_sha256;
  await rejected('2 matches', { expected_instructions_sha256: h, old_text: 'Repeat phrase here.', replacement: 'q' }, /found 2 matches/i);
});

await step(10, '3107: no old_text and no replace_all is rejected (API)', async () => {
  const h = (await readMcp()).d.instructions_sha256;
  await rejected('no old_text', { expected_instructions_sha256: h, replacement: 'q' }, /old_text is required unless replace_all is true/i);
});

await step(11, '3108: replace_all with an empty or blank replacement is rejected (API)', async () => {
  const h = (await readMcp()).d.instructions_sha256;
  await rejected('empty replacement', { expected_instructions_sha256: h, replace_all: true, replacement: '' }, /Refusing to replace non-empty instructions with empty content/i);
  await rejected('blank replacement', { expected_instructions_sha256: h, replace_all: true, replacement: '   ' }, /Refusing to replace non-empty instructions with empty content/i);
});

await step(12, '3109: a no-op replacement is rejected (API)', async () => {
  const h = (await readMcp()).d.instructions_sha256;
  await rejected('no-op', { expected_instructions_sha256: h, old_text: 'Rule two', replacement: 'Rule two' }, /would not change the instructions/i);
});

await step(13, '3110: a published or embedded version blocks the patch (API)', async () => {
  // Not attempted on NG: a publish copies the agent to the public project, and dev (source of truth) cannot publish
  // (POST /elitea_core/publish answers 400 ai_validation_failed "User token not found"), so there is no reference behaviour.
  info('3110', 'NOT RUN: no published/embedded version can be created (dev publish needs a user token)');
});

await step(14, '3131: no mixed or broken state after any attempt (API)', async () => {
  const d = await getV();
  await expect('instructions are the single well-formed text from the one successful patch', d.instructions === insAfterPatch && d.instructions.length > 20, d.instructions.slice(0, 80));
  await expect('exactly one backup exists after 1 success and 7 rejected attempts', (await backups()).length === 1, (await backups()).join(' '));
  await expect('the hash read now equals sha256 of the stored text', (await readMcp()).d.instructions_sha256 === await sha(d.instructions), 'ok');
  await shot('14-final');
});
