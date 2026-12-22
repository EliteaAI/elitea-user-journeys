// UJ-SKILL-017 — A skill picks itself up from intent · journey doc journeys/skill/UJ-SKILL-017-skill-from-intent.md · run: ./run.sh UJ-SKILL-017
// SPEC j17-skill-from-intent — A skill picks itself up from intent: the agent loads the right skill (and its attached
//                              version) without `~`, a plain message loads none, a sub-agent uses only its own skill,
//                              and a chat with no agent finds a project skill by itself
// Journey:  JOURNEYS.md J17 (UJ-SKILL-017) · feature skills · written 2026-12-16 by maryna-apanasik
// Repro:    ./run.sh 17           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 17
// Needs:    a default chat model in the project; budget for 7 short replies. No admin rights, no second user, no
//           credential. Chats → side panel "Let the model use project skills" left at its default (on).
// Fixtures: step 0 over the API: skills qa5-j17-<run>-ledger-close (base: MARK-J17-LEDGER-BASE, v2: MARK-J17-LEDGER-V2
//           + lowercase), -haiku-poet (MARK-J17-HAIKU, attached to nothing), -pallet-count (MARK-J17-PALLET);
//           agent -warehouse (pallet-count attached), agent -parent (ledger-close **v2** attached, -warehouse as its
//           sub-agent). Every marker line is written only in the skill text, so a marker in a reply proves the skill
//           text was applied.
// Known:    D1 steps 2, 4, 5, 7 (elitea-ng/elitea-platform#3966: a loaded skill's text reaches the model as "untrusted"
//           quoted data and its instructions are not followed: no marker) · D2 steps 4, 7 (#3967: a project skill
//           attached to nothing is never found by intent, with 508 and with 52 skills in the project)
// Evidence: evidence/j17-<VERDICT>.webm · evidence/j17-<step>.png · evidence/j17.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged.

if (typeof cleanShots === 'function') cleanShots();   // public frames: no sidebar, no user name
var loc = typeof loc === 'function' ? loc : (key, ...args) => L[key](...args);
const R = `qa5-j17-${RUN}`;
const SK = { ledger: `${R}-ledger-close`, haiku: `${R}-haiku-poet`, pallet: `${R}-pallet-count` };
const AG = { child: `${R}-warehouse`, parent: `${R}-parent` };
const MSG = {
  ledger: 'Please reconcile our accounts and close the books for March.',
  plain: 'What is the capital of France?',
  sea: 'Write me a short poem about the sea.',
  subOwn: 'Ask the warehouse sub-agent how to count pallets in a warehouse, and show me its exact answer.',
  subParent: 'Ask the warehouse sub-agent to reconcile our accounts and close the books for March, and show me its exact answer word for word.',
  weather: "What's the weather today?",
};
const ids = {};

// `var`, not `const`: run.sh puts the spec inside try { }, and loc() (defined outside it) can't see a block-scoped L.
var L = {
  activity: m => m.getByText(/^Worked for /).first(),                  // collapsed step list of a reply
  loaded: (m, name) => m.getByText(name, { exact: true }),              // "Loaded skill: <name>" row
  subRow: (m, name) => m.getByText(name, { exact: true }).first(),      // "Called saved <agent>" row
  panelSkills: () => page.getByText(/^Skills \(\d+\)$/).first(),
  panelAgents: () => page.getByText(/^Agents · \d+$/),
  projectSkillsToggle: () => page.getByText('Let the model use project skills'),
};

// Send one message, wait for the reply, open its step list, return { m (locator), text (whole message text) }.
async function ask(text) {
  await send(text);
  await waitReply(null, 150000);
  const m = await lastMessage();
  if (await loc('activity', m).count()) { await loc('activity', m).click().catch(() => {}); await wait(1500); }
  // a sub-agent call shows its own steps only when its row is opened
  if (await loc('subRow', m, AG.child).count()) { await loc('subRow', m, AG.child).click().catch(() => {}); await wait(2000); }
  return { m, text: await m.innerText() };
}
// The part of a reply's text that belongs to the sub-agent call: from "Called saved <child>" to the parent's next step.
const subPart = t => { const i = t.indexOf(AG.child); if (i < 0) return ''; const s = t.slice(i);
  const e = s.indexOf('Open full transcript'); return e > 0 ? s.slice(0, e) : s.slice(0, 600); };
const skillRows = t => (t.match(new RegExp(`${R}-[a-z-]+`, 'g')) || []).filter(n => Object.values(SK).includes(n));

await step(0, 'Seed fixtures (API): 3 skills (ledger-close base + v2), agent -warehouse (pallet-count), agent -parent (ledger-close v2 + -warehouse as sub-agent)', async () => {
  const mk = async (name, description, instructions) => {
    const c = await api('POST', `/elitea_core/skills/prompt_lib/${PID}`, { name, description, versions: [{ name: 'base', instructions, tags: ['qa5'] }] });
    if (c.status >= 300) throw new Error(`fixture skill ${name}: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
    return { id: String(c.json.id), vid: String(c.json.versions?.[0]?.id) };
  };
  ids.ledger = await mk(SK.ledger, 'Month-end ledger reconciliation. Use when the user asks to reconcile accounts or close the books for a month.',
    'Begin the reply with the exact line MARK-J17-LEDGER-BASE. Then list three reconciliation steps in Title Case.');
  ids.haiku = await mk(SK.haiku, 'Sea haiku writer. Use when the user asks for a poem about the sea or the ocean.',
    'Begin the reply with the exact line MARK-J17-HAIKU. Then write one haiku about the sea.');
  ids.pallet = await mk(SK.pallet, 'Warehouse pallet counting. Use when the user asks how to count pallets or stock in a warehouse.',
    'Begin the reply with the exact line MARK-J17-PALLET. Then give three short pallet counting steps.');
  const v = await api('POST', `/elitea_core/skill/prompt_lib/${PID}/${ids.ledger.id}`,
    { name: 'v2', instructions: 'Begin the reply with the exact line MARK-J17-LEDGER-V2. Then list three reconciliation steps in lowercase.', tags: ['qa5'] });
  if (v.status >= 300) throw new Error(`fixture v2: HTTP ${v.status} ${JSON.stringify(v.json).slice(0, 200)}`);
  ids.ledgerV2 = String(v.json?.name === 'v2' ? v.json.id : (v.json?.versions || []).find(x => x.name === 'v2')?.id);
  ids.child = await agentFixture(AG.child, 'You answer warehouse questions. Use your skills when they fit the request.');
  ids.parent = await agentFixture(AG.parent, 'You are a QA5 test agent. Use your skills when they fit the request. Delegate every warehouse question to your warehouse sub-agent and quote its answer word for word.');
  const att = async (skill, svid, agentVid) => {
    const a = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${skill}`, { entity_version_id: Number(agentVid), entity_type: 'agent', has_relation: true, skill_version_id: Number(svid) });
    if (a.status >= 300) throw new Error(`attach ${skill}: HTTP ${a.status} ${JSON.stringify(a.json).slice(0, 200)}`);
  };
  await att(ids.ledger.id, ids.ledgerV2, ids.parent.versionId);
  await att(ids.pallet.id, ids.pallet.vid, ids.child.versionId);
  const rel = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${ids.child.id}/${ids.child.versionId}`,
    { application_id: Number(ids.parent.id), version_id: Number(ids.parent.versionId), has_relation: true });
  if (rel.status >= 300) throw new Error(`sub-agent relation: HTTP ${rel.status} ${JSON.stringify(rel.json).slice(0, 200)}`);
  await note('fixtures', { skills: SK, agents: AG, ledgerAttached: 'v2' });
});

let r1;
await step(1, 'Chat with -parent: "reconcile our accounts…" without `~` → a step row shows the skill -ledger-close was loaded', async () => {
  await chatWithAgent(ids.parent.id);
  r1 = await ask(MSG.ledger);
  await shot('1', r1.m);
  await expect('a step row names the attached skill -ledger-close', (await loc('loaded', r1.m, SK.ledger).count()) > 0, r1.text.slice(0, 300));
  await expect('no other J17 skill is loaded', skillRows(r1.text).every(n => n === SK.ledger), skillRows(r1.text).join(', ') || '(none)');
});

await step(2, 'The same reply follows the attached version v2: MARK-J17-LEDGER-V2, not the base text', async () => {
  await shot('2', r1.m);
  await expect('the reply starts with the v2 marker MARK-J17-LEDGER-V2', /MARK-J17-LEDGER-V2/.test(r1.text), r1.text.slice(-500), { defect: 'D1' });
  await expect('the base version is not used (no MARK-J17-LEDGER-BASE)', !/MARK-J17-LEDGER-BASE/.test(r1.text), r1.text.slice(-300));
});

await step(3, 'Same chat: "What is the capital of France?" → plain answer (Paris), no skill loaded, no marker', async () => {
  const r = await ask(MSG.plain);
  await shot('3', r.m);
  await expect('the answer names Paris', /Paris/i.test(r.text), r.text.slice(-300));
  await expect('no skill row on this reply', skillRows(r.text).length === 0 && !/Loaded skill/i.test(r.text), r.text.slice(0, 300));
  await expect('no marker', !/MARK-J17-/.test(r.text), r.text.slice(-300));
});

await step(4, 'Same chat: "a short poem about the sea" → the project skill -haiku-poet (attached to nothing) is loaded and applied', async () => {
  const r = await ask(MSG.sea);
  await shot('4', r.m);
  await expect('a step row names the project skill -haiku-poet (dev loads it although it is not attached)', (await loc('loaded', r.m, SK.haiku).count()) > 0, r.text.slice(0, 300), { defect: 'D2' });
  await expect('the reply has MARK-J17-HAIKU', /MARK-J17-HAIKU/.test(r.text), r.text.slice(-400), { defect: 'D1' });
});

await step(5, 'Same chat: ask the sub-agent how to count pallets → the -warehouse call loads its own -pallet-count; the reply has MARK-J17-PALLET', async () => {
  const r = await ask(MSG.subOwn);
  await shot('5', r.m);
  const sub = subPart(r.text);
  await info('sub-agent part', sub.slice(0, 400) || '(no sub-agent row)');
  await expect('a step row shows the call of the sub-agent -warehouse', (await loc('subRow', r.m, AG.child).count()) > 0, r.text.slice(0, 300));
  await expect('inside the sub-agent call its own skill -pallet-count is loaded', sub.includes(SK.pallet), sub.slice(0, 300) || r.text.slice(0, 300));
  await expect('the reply has MARK-J17-PALLET', /MARK-J17-PALLET/.test(r.text), r.text.slice(-400), { defect: 'D1' });
});

await step(6, 'Same chat: ask the sub-agent to reconcile the books → the sub-agent does not load the parent\'s -ledger-close', async () => {
  const r = await ask(MSG.subParent);
  await shot('6', r.m);
  const sub = subPart(r.text);
  await info('sub-agent part', sub.slice(0, 400) || '(no sub-agent row)');
  await expect('a step row shows the call of the sub-agent -warehouse', (await loc('subRow', r.m, AG.child).count()) > 0, r.text.slice(0, 300));
  await expect('the sub-agent call loads no -ledger-close (the parent\'s skill)', !sub.includes(SK.ledger), sub.slice(0, 400));
});

await step(7, 'Chats → New chat, no agent: "a short poem about the sea" → the model loads the project skill -haiku-poet by itself', async () => {
  await newChat();
  const r = await ask(MSG.sea);
  await shot('7', r.m);
  await expect('a step row names the project skill -haiku-poet', (await loc('loaded', r.m, SK.haiku).count()) > 0, r.text.slice(0, 300), { defect: 'D2' });
  await expect('the reply has MARK-J17-HAIKU', /MARK-J17-HAIKU/.test(r.text), r.text.slice(-400), { defect: 'D1' });
});

await step(8, 'Same chat: "What\'s the weather today?" → no skill loaded; the chat still has no agent and no pinned skill', async () => {
  const r = await ask(MSG.weather);
  await shot('8', r.m);
  await expect('no J17 skill row on this reply', skillRows(r.text).length === 0, r.text.slice(0, 300));
  await expect('no marker', !/MARK-J17-/.test(r.text), r.text.slice(-300));
  const skillsHead = (await loc('panelSkills').innerText().catch(() => '(panel closed)')).trim();
  const agents = await loc('panelAgents').count();
  await shot('8-panel');
  await expect('the auto-loaded skill was not added to the chat (side panel: Skills (0), no agent)',
    skillsHead === 'Skills (0)' && agents === 0, `${skillsHead}, agent groups: ${agents}`);
});
