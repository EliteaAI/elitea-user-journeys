// UJ-CHAT-022 — See what the agent did · journey doc journeys/chat/UJ-CHAT-022-see-what-the-agent-did.md · run: ./run.sh UJ-CHAT-022
// SPEC j13-see-what-the-agent-did — See what the agent did: an agent with two toolkits, a sub-agent and a sub-pipeline
//                          runs; every call shows under the participant that made it (also in a team project and in a
//                          pipeline agent node), with the full input and output after the run, for an error and a large input
// Journey:  JOURNEYS.md J13 (UJ-CHAT-022) · feature chat · written 2026-12-16 by marara-h
// Repro:    ./run.sh 13           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 13
// Needs:    a default chat model that calls tools (global.openai.gpt-5.6-terra); team project 21 (demo QA TEAM) for step 8
// Fixtures: step 0 (API, project 19) and step 8 (API, project 21): buckets + files, artifact toolkits qa5-notes/log/shelf-<run>,
//           agents QA5-Reader/Plain/Hub-<run>, pipelines QA5-Brief/Flow-<run>; the owner approves the pending delegation
//           grants that API edges leave (UJ-AGENT-002 covers approving them in the UI).
// Known:    D38 at step 8: a sub-agent without tools (Plain) sometimes shows its own call inside its section as a
//           "Toolkit call: QA5-Plain-<run> · elitea_agent_<id>_v_<ver>" step, an internal tool name (2 of 3 runs per chat)
// Evidence: evidence/j13-<VERDICT>.webm · evidence/j13-<step>.png · evidence/j13.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI; no ids or names from earlier runs.

// j13 fixtures (inlined: run.sh bundles only lib/_helpers.js + _ng.js): 3 artifact buckets + files, 3 artifact toolkits,
// agents Reader (own toolkit), Plain (no tools), Hub (two toolkits + Reader, Plain, Brief as sub-entities), pipeline Brief,
// pipeline Flow (an agent node that runs Reader). Everything carries the run stamp `tag`.
async function j13Seed(tag, pid = PID) {
  const T = String(tag).toLowerCase(), U = String(tag).toUpperCase(), ids = { tag: T };
  const LLM = { model_name: 'global.openai.gpt-5.6-terra', model_project_id: 1, max_tokens: -1, temperature: 0.6 };
  const upload = (bucket, name, text) => page.evaluate(async ([pid, b, n, t]) => {
    const fd = new FormData(); fd.append('file', new Blob([t], { type: 'text/markdown' }), n);
    return (await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: fd })).status;
  }, [String(pid), bucket, name, text]);
  for (const [k, f, ref] of [['notes', 'note.md', 'N'], ['log', 'log.md', 'L'], ['shelf', 'shelf.md', 'R']]) {
    const bucket = `qa5-j13${k}-${T}`;
    const b = await api('POST', `/artifacts/buckets/${pid}`, { name: bucket });
    const up = await upload(bucket, f, `${k} for QA5.\nRef: QA5-C13${ref}-${T}\n`);
    const tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${pid}`, body: { name: `qa5-${k}-${T}`, type: 'artifact', description: 'qa5 J13 fixture',
      settings: { bucket, selected_tools: ['list_files', 'read_file', 'read_multiple_files'] } } });
    ids[k] = String(tk.id); ids[k + 'Bucket'] = { status: b.status, upload: up };
  }
  const agent = async (key, name, instructions) => {
    const row = await fixture('agent', { create: `/elitea_core/applications/prompt_lib/${pid}`, body: { name, description: 'qa5 J13 fixture', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions, llm_settings: LLM, conversation_starters: [], meta: { step_limit: 25 } }] } });
    ids[key] = { id: String(row.id), version: String((row.version_details || {}).id || (row.versions || [])[0]?.id || ''), name };
  };
  const pipeline = async (key, name, yaml) => {
    const row = await fixture('pipeline', { create: `/elitea_core/applications/prompt_lib/${pid}`, body: { name, description: 'qa5 J13 fixture', type: 'interface',
      versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, llm_settings: LLM, conversation_starters: [], variables: [], meta: { step_limit: 25, internal_tools: [] } }] } });
    ids[key] = { id: String(row.id), version: String((row.version_details || {}).id || (row.versions || [])[0]?.id || ''), name };
  };
  await agent('reader', `QA5-Reader-${U}`, `You are Reader. When asked, call read_file on your toolkit for the file shelf.md and return its Ref line exactly, then end with a line that is exactly: Ref: QA5-C13A-${T}`);
  await agent('plain', `QA5-Plain-${U}`, `You are Plain. You have no tools. Answer in one sentence, then end with a line that is exactly: Ref: QA5-C13B-${T}`);
  await pipeline('brief', `QA5-Brief-${U}`, ['state:', '  input:', '    type: str', '  messages:', '    type: list', 'entry_point: LLM_1', 'nodes:', '  - id: LLM_1', '    type: llm',
    '    input:', '      - input', '    input_mapping:', '      system:', '        type: fixed',
    `        value: 'You are the Brief pipeline. Answer the task in one sentence. Then end with a line that is exactly: Ref: QA5-C13P-${T}'`,
    '      task:', '        type: variable', '        value: input', '    output:', '      - messages', '    transition: END', ''].join('\n'));
  await agent('hub', `QA5-Hub-${U}`, 'You are Hub. Use exactly the tool or agent the user names. When you call a sub-agent or pipeline, give it a self-contained task and return its answer with its Ref lines unchanged. When a tool fails, quote the full error text unchanged.');
  await pipeline('flow', `QA5-Flow-${U}`, ['state:', '  input:', '    type: str', '  messages:', '    type: list', '  answer:', '    type: str', 'entry_point: Ask_Reader', 'nodes:',
    '  - id: Ask_Reader', '    type: agent', '    input:', '      - input', '    output:', '      - answer', '      - messages', `    tool: QA5-Reader-${U}`,
    '    input_mapping:', '      task:', '        type: fixed', '        value: Read shelf.md and return its Ref line.', '      chat_history:', '        type: fixed', '        value: []',
    '    transition: END', ''].join('\n'));
  const linkTk = (tk, a) => api('PATCH', `/elitea_core/tool/prompt_lib/${pid}/${tk}`, { entity_id: Number(a.id), entity_version_id: Number(a.version), entity_type: 'agent', has_relation: true });
  const linkApp = (child, parent) => api('PATCH', `/elitea_core/application_relation/prompt_lib/${pid}/${child.id}/${child.version}`,
    { application_id: Number(parent.id), version_id: Number(parent.version), has_relation: true });
  ids.links = {
    shelfReader: (await linkTk(ids.shelf, ids.reader)).status, notesHub: (await linkTk(ids.notes, ids.hub)).status, logHub: (await linkTk(ids.log, ids.hub)).status,
    readerHub: (await linkApp(ids.reader, ids.hub)).status, plainHub: (await linkApp(ids.plain, ids.hub)).status, briefHub: (await linkApp(ids.brief, ids.hub)).status,
    readerFlow: (await linkApp(ids.reader, ids.flow)).status,
  };
  // NG: an edge created over the API stays a pending delegation grant ("Delegation refused" in chat). Attaching in the editor
  // asks the owner to approve (UJ-AGENT-002 step 2); here the owner approves each pending grant of Hub and Flow (setup, not a check).
  ids.grants = {};
  for (const caller of [ids.hub, ids.flow]) {
    const g = await api('GET', `/elitea_core/delegation_grants/prompt_lib/${pid}/${caller.id}`);
    for (const gr of (g.json?.grants || []).filter(x => x.state === 'pending'))
      ids.grants[`${caller.name}->${gr.callee_application_id}`] = (await api('POST', `/elitea_core/delegation_grant/prompt_lib/${pid}/${caller.id}/${gr.id}/approve`, {})).status;
  }
  return ids;
}

const U = String(RUN).toUpperCase(), T = String(RUN).toLowerCase();
const TEAM = 21;            // demo QA TEAM project (approved by the user for the team step)
let ids, team, chatHub = null, chatTeam = null;
const PROMPT = tag => `Do these four things in order, one tool call each: 1) call list_files on toolkit qa5-notes-${tag}; 2) call read_file on toolkit qa5-log-${tag} for file log.md; 3) ask the QA5-Reader-${tag.toUpperCase()} agent to read shelf.md; 4) ask the QA5-Brief-${tag.toUpperCase()} pipeline: "Say hello". Then list every Ref line you got.`;
const WRONG = `Call read_multiple_files on toolkit qa5-notes-${T} exactly once, with the argument file_paths set to the plain string "note.md" (a string, not a list). Do not retry and do not correct the argument. If the tool fails, quote the full error text.`;
const N_FILES = 30;   // NG artifact toolkit refuses > 32 files per call (run 12161210: "at most 32 files are read in one call")
const NAMES = Array.from({ length: N_FILES }, (_, i) => `qa5-missing-${String(i + 1).padStart(3, '0')}.md`);
const LARGE = `Call read_multiple_files on toolkit qa5-log-${T} exactly once, with file_paths set to this list of 30 names, unchanged and in this order: ${JSON.stringify(NAMES)}. Then say how many files were found.`;

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  composer: () => page.getByTestId('chat-message-input').first(),
  newChat: () => page.getByTestId('shell-chats-new').first(),
  plus: () => page.getByTestId('plus-menu-button').first(),
  category: key => page.getByTestId(`plus-menu-${key}`).first(),
  submenuSearch: () => page.getByTestId('plus-submenu-paper').locator('input').first(),
  submenuItem: name => page.getByTestId('plus-submenu-paper').getByTestId('plus-submenu-item').filter({ hasText: name }).first(),
  shareStart: () => page.getByTestId('share-history-start').first(),
  items: () => page.getByTestId('chat-message-item'),
  action: name => page.locator(`[data-testid="chat-tool-action"][data-tool-action-name="${name}"]`),
  panel: () => page.getByTestId('chat-tool-action-panel'),
  viewDetails: () => page.getByTestId('chat-tool-action-view-details'),
  dialog: () => page.getByRole('dialog').last(),
};
const stopVisible = () => page.getByRole('button', { name: /^stop/i }).first().isVisible().catch(() => false);
const mainText = async () => (await page.locator('main').innerText().catch(() => '')) || '';
// a turn is done when no Stop button shows for 8 s in a row (NG may continue the run by itself, "Continued automatically")
async function waitDone(timeout = 300000) {
  const t0 = Date.now(); let quiet = 0;
  await wait(5000);
  while (Date.now() - t0 < timeout) { if (await stopVisible()) quiet = 0; else if (++quiet >= 4) return true; await wait(2000); }
  return false;
}
async function addEntity(kind, name) {
  await loc('plus').click(); await wait(800);
  await loc('category', kind).click(); await wait(1000);
  await loc('submenuSearch').fill(name.slice(0, 16)); await wait(1200);
  await loc('submenuItem', name).click(); await wait(1500);
  if (await loc('shareStart').isVisible().catch(() => false)) await loc('shareStart').click();
  await page.mouse.click(5, 300); await wait(500);
}
async function sendText(t) {
  const before = await loc('items').count();
  await loc('composer').click(); await loc('composer').fill(t); await page.keyboard.press('Enter');
  await poll(() => loc('items').count(), n => n > before, 30000, 500).catch(() => {});
  return before;
}
// expand the thinking section and every nested agent / pipeline section of the messages from index `from` on
async function expandFrom(from) {
  for (let pass = 0; pass < 3; pass++) {
    const n = await loc('items').count();
    for (let i = from; i < n; i++) {
      const it = loc('items').nth(i);
      const th = it.locator('[data-testid="chat-answer-thought-accordion"] [aria-expanded="false"]');
      for (let k = await th.count(); k > 0; k--) { await th.first().click().catch(() => {}); await wait(900); }
      const ns = it.locator('[data-testid^="chat-answer-nested-agent-accordion-summary-"][aria-expanded="false"]');
      for (let k = await ns.count(); k > 0; k--) { await ns.first().click().catch(() => {}); await wait(900); }
    }
  }
  await wait(800);
}
// every tool step of the messages from `from` on, with the participant section (nested accordion) it sits in
const tree = from => page.evaluate(f => {
  const items = [...document.querySelectorAll('[data-testid="chat-message-item"]')].slice(f);
  const out = { actions: [], sections: [], text: '' };
  for (const it of items) {
    out.text += (it.innerText || '') + '\n';
    for (const s of it.querySelectorAll('[data-testid^="chat-answer-nested-agent-accordion-summary-"]')) out.sections.push(s.getAttribute('data-testid').replace('chat-answer-nested-agent-accordion-summary-', ''));
    for (const a of it.querySelectorAll('[data-testid="chat-tool-action"]')) {
      const d = a.closest('[data-testid^="chat-answer-nested-agent-accordion-details-"]');
      out.actions.push({ name: a.getAttribute('data-tool-action-name'), under: d ? d.getAttribute('data-testid').replace('chat-answer-nested-agent-accordion-details-', '') : 'top',
        text: (a.textContent || '').replace(/\s+/g, ' ').slice(0, 120) });
    }
  }
  return out;
}, from);
// open a step and its View details; returns { panel, details } text (the full input and output)
async function openStep(actionName, from = 0) {
  const act = loc('action', actionName).last();   // names are unique per step (qa5-log read_file, notes / log read_multiple_files)
  await act.scrollIntoViewIfNeeded().catch(() => {});
  if (!(await act.getByTestId('chat-tool-action-panel').count())) { await act.locator('button').first().click().catch(() => {}); await wait(1500); }
  const panel = ((await act.getByTestId('chat-tool-action-panel').first().textContent().catch(() => '')) || '').replace(/\s+/g, ' ');
  let details = '';
  const vd = act.getByTestId('chat-tool-action-view-details').first();
  if (await vd.count()) {
    await vd.click(); await wait(1800);
    details = ((await loc('dialog').textContent().catch(() => '')) || '');
  }
  return { panel, details, act, panes: details ? await readPanes() : { input: '', output: '' } };
}
// The INPUT / OUTPUT viewers render only the lines in view: scroll each one from top to bottom and collect what each
// half of the dialog (left = INPUT, right = OUTPUT) shows on the way.
async function readPanes() {
  return loc('dialog').evaluate(async d => {
    const mid = d.getBoundingClientRect().left + d.getBoundingClientRect().width / 2, seen = { input: new Set(), output: new Set() };
    const grab = () => { for (const e of d.querySelectorAll('*')) { if (e.children.length) continue; const t = (e.textContent || '').trim(); if (!t) continue;
      const r = e.getBoundingClientRect(); if (!r.width) continue; seen[r.left + r.width / 2 < mid ? 'input' : 'output'].add(t); } };
    grab();
    for (const e of d.querySelectorAll('*')) if (e.scrollHeight > e.clientHeight + 4) {
      for (let y = 0; y <= e.scrollHeight; y += Math.max(40, e.clientHeight / 2)) { e.scrollTop = y; await new Promise(r => setTimeout(r, 120)); grab(); }
    }
    return { input: [...seen.input].join(' '), output: [...seen.output].join(' ') };
  });
}
const closeDialog = async () => { for (let i = 0; i < 2 && (await page.getByRole('dialog').count()); i++) { await page.keyboard.press('Escape'); await wait(500); } };

await step(0, 'Setup (API): buckets, three artifact toolkits, Reader, Plain, Brief, Hub with its sub-entities, Flow; delegation grants approved', async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  ids = await j13Seed(RUN);
  info('fixtures', ids);
  await expect('setup: toolkits linked, sub-entities linked, grants approved (API, not a UI check)', Object.values(ids.links).every(s => s < 300) && Object.values(ids.grants).every(s => s < 300),
    JSON.stringify({ links: ids.links, grants: ids.grants }));
  await openApp('chat', loc('composer'));
});

let t2 = 0;
await step(1, 'New chat, + → Agents → QA5-Hub-<run>: Hub is the participant', async () => {
  await addEntity('agents', ids.hub.name);
  const txt = await mainText();
  await expect('Hub is chosen as the chat participant', txt.includes(ids.hub.name), txt.slice(0, 300));
});

await step(2, 'Send the four-call prompt: Hub toolkit steps, a Reader and a Brief section, the reply has the markers', async () => {
  t2 = await sendText(PROMPT(T));
  await wait(9000);
  const mid = await tree(t2);
  await shot('2-running');
  info('while running', { stop: await stopVisible(), actions: mid.actions.map(a => a.name), sections: mid.sections });
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000).catch(() => {});
  chatHub = (page.url().match(/\/chat\/(\d+)/) || [])[1] || null; info('chat', chatHub);
  await expect('the run finishes', await waitDone(), page.url());
  await expandFrom(t2);
  const tr = await tree(t2);
  info('tree', tr.actions); info('sections', tr.sections);
  const top = tr.actions.filter(a => a.under === 'top').map(a => a.name);
  await expect('Hub-level steps: list_files on qa5-notes and read_file on qa5-log (old app: chips "qa5-notes-old: list_files", "qa5-log-old: read_file")',
    top.includes(`qa5-notes-${T}__list_files`) && top.includes(`qa5-log-${T}__read_file`), JSON.stringify(top));
  await expect('a section for the sub-agent Reader and one for the sub-pipeline Brief (old app: groups QA5-Reader-OLD, QA5-Brief-OLD)',
    tr.sections.includes(ids.reader.name) && tr.sections.includes(ids.brief.name), JSON.stringify(tr.sections));
  const marks = ['L', 'R', 'P'].filter(m => tr.text.includes(`QA5-C13${m}-${T}`));
  await expect('the reply and its sections carry the Ref lines of the log file, the shelf file (read by Reader) and Brief (old app: C13L, C13R, C13P)', marks.length === 3, `found ${marks.join(',')} · ${tr.text.slice(-500)}`);
  // Reader's own end line C13A: model-dependent inside a parallel batch (runs 12161210, 12161222 dropped it; ctrl-j13-reader2
  // shows Reader adds it alone and when delegated a single task), so it is recorded, not checked
  info('Reader end line C13A shown (old app: yes)', tr.text.includes(`QA5-C13A-${T}`));
});

await step(3, 'Expand the Reader and Brief sections: Reader\'s read_file is inside Reader, not at Hub level or under Brief', async () => {
  const tr = await tree(t2);
  const inReader = tr.actions.filter(a => a.under === ids.reader.name);
  const inBrief = tr.actions.filter(a => a.under === ids.brief.name);
  const shelfTop = tr.actions.filter(a => a.under === 'top' && /qa5-shelf/.test(a.name));
  await shot('3-sections', page.getByTestId('chat-fanout-parallel-group').last().or(page.locator(`[data-testid="chat-answer-nested-agent-accordion-details-${ids.reader.name}"]`)).first());
  await expect('Reader\'s section holds its read_file step (old app: "qa5-shelf-old: read_file (QA5-Reader-OLD)")', inReader.some(a => /read_file/.test(a.name)), JSON.stringify(inReader));
  await expect('the shelf read_file is not shown at Hub level and not under Brief', !shelfTop.length && !inBrief.some(a => /read_file/.test(a.name)), JSON.stringify({ shelfTop, inBrief }));
  const brief = (await page.locator(`[data-testid="chat-answer-nested-agent-accordion-details-${ids.brief.name}"]`).last().textContent().catch(() => '')) || '';
  await expect('Brief\'s section shows its LLM node (old app: the Brief model step)', /LLM/i.test(brief), brief.replace(/\s+/g, ' ').slice(0, 200));
  const rd = inReader.find(a => /read_file/.test(a.name));
  info('Reader step label (old app names the toolkit: "qa5-shelf-old: read_file")', rd ? rd.text : '(none)');
});

await step(4, 'Open Hub\'s read_file step after the run: the full input and output', async () => {
  const s = await openStep(`qa5-log-${T}__read_file`, t2);
  await shot('4-details');
  info('panel', s.panel.slice(0, 400));
  await expect('the step shows the input file log.md and the output with the log Ref line (old app: INPUT {"filename":"log.md"}, OUTPUT "Log for QA5. Ref: QA5-C13L-old")',
    /log\.md/.test(s.details) && s.details.includes(`QA5-C13L-${T}`), s.details.slice(0, 500));
  await closeDialog();
});

await step(5, 'Reload the chat and open the same step: the steps are kept, the content is the same', async () => {
  await openApp(`chat/${chatHub}`, loc('items'));
  await wait(3000);
  await expandFrom(0);
  const tr = await tree(0);
  info('tree after reload', tr.actions);
  await expect('after a reload the Hub steps and the Reader read_file step are still shown',
    tr.actions.some(a => a.name === `qa5-log-${T}__read_file`) && tr.actions.some(a => a.under === ids.reader.name && /read_file/.test(a.name)), JSON.stringify(tr.actions));
  const s = await openStep(`qa5-log-${T}__read_file`, 0);
  await shot('5-details');
  await expect('the same full input and output after the reload', /log\.md/.test(s.details) && s.details.includes(`QA5-C13L-${T}`), s.details.slice(0, 500));
  await closeDialog();
});

await step(6, 'Wrong-type input: read_multiple_files with file_paths as a plain string; the step shows the input and the full error', async () => {
  const from = await sendText(WRONG);
  await expect('the run finishes', await waitDone(), page.url());
  await expandFrom(from);
  const tr = await tree(from);
  info('tree', tr.actions);
  const name = tr.actions.map(a => a.name).find(n => /read_multiple_files/.test(n || ''));
  await expect('a read_multiple_files step on qa5-notes is shown (old app: chip "qa5-notes-old: read_multiple_files")', !!name && /qa5-notes/.test(name), JSON.stringify(tr.actions.map(a => a.name)));
  const s = name ? await openStep(name, from) : { details: '', panel: '' };
  await shot('6-details');
  info('panel', s.panel.slice(0, 600));
  await expect('the step shows the string input and the error text (old app: INPUT {"file_paths":"note.md"} and the full error, 1429 chars)',
    /note\.md/.test(s.panes.input) && /error|invalid|fail|could not|not found|needs|list/i.test(s.panes.output), `${s.details.length} chars · ${s.details.slice(0, 700)}`);
  await expect('the reply reports the error', /error|fail|invalid|not (a )?list|could not|needs/i.test(tr.text.slice(-1500)), tr.text.slice(-400));
  await closeDialog();
});

await step(7, 'Large input: read_multiple_files with 30 names; the step input and output hold all of them', async () => {
  const from = await sendText(LARGE);
  await expect('the run finishes', await waitDone(), page.url());
  await expandFrom(from);
  const tr = await tree(from);
  info('tree', tr.actions);
  const name = tr.actions.map(a => a.name).find(n => /read_multiple_files/.test(n || ''));
  const s = name ? await openStep(name, from) : { details: '', panel: '' };
  await shot('7-details');
  const [inp, out] = [s.panes.input, s.panes.output];
  const nIn = NAMES.filter(n => inp.includes(n)).length, nOut = NAMES.filter(n => out.includes(n)).length;
  info('sizes', { details: s.details.length, nIn, nOut, panel: s.panel.slice(0, 300) });
  await expect('the step input holds every name, first and last (old app: the full 60-path INPUT)', nIn === N_FILES, `input names ${nIn}/${N_FILES} · ${inp.slice(0, 200)} … ${inp.slice(-200)}`);
  await expect('the step output holds a result for every file, nothing cut (old app: "File \'…\' not found." per file, 8479 chars)', nOut === N_FILES, `output names ${nOut}/${N_FILES} · ${out.slice(-300)}`);
  await closeDialog();
});

await step(8, 'Team project: in one chat ask Plain, then Reader, three times; read_file is always inside Reader, never inside Plain', async () => {
  team = await j13Seed(`${RUN}t`, TEAM);
  info('team fixtures', { hub: team.hub, links: team.links, grants: team.grants });
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) { s.setItem('el.project.id', id); s.setItem('el.project.name', 'QA TEAM'); } }, String(TEAM));
  await page.goto(`${BASE}/app/chat`, { timeout: 60000 }); await loc('composer').waitFor({ timeout: 60000 }); await wait(2000);
  await addEntity('agents', team.hub.name);
  const tt = team.tag, res = [];
  for (let r = 1; r <= 3; r++) {
    const from = await sendText(`Run ${r}: first ask the QA5-Plain-${tt.toUpperCase()} agent to say hi, then ask the QA5-Reader-${tt.toUpperCase()} agent to read shelf.md. Return both answers with their Ref lines.`);
    await waitDone();
    await expandFrom(from);
    const tr = await tree(from);
    res.push({ run: r, reader: tr.actions.filter(a => a.under === team.reader.name).map(a => a.name), plain: tr.actions.filter(a => a.under === team.plain.name).map(a => a.name),
      top: tr.actions.filter(a => a.under === 'top').map(a => a.name), sections: tr.sections, marks: ['B', 'R', 'A'].filter(m => tr.text.includes(`QA5-C13${m}-${tt}`)) });
    await shot(`8-run${r}`);
  }
  chatTeam = (page.url().match(/\/chat\/(\d+)/) || [])[1] || null;
  info('team chat', chatTeam); info('runs', res);
  await expect('every run shows read_file inside Reader (old app: "qa5-shelf-oldteam: read_file (QA5-Reader-OLDTEAM)" in each of 3 runs)', res.every(x => x.reader.some(n => /read_file/.test(n))), JSON.stringify(res));
  await expect('no run shows the shelf read_file inside Plain or at Hub level', res.every(x => !x.plain.some(n => /read_file/.test(n || '')) && !x.top.some(n => /qa5-shelf|read_file/.test(n || ''))), JSON.stringify(res));
  // D38: Plain's own call sometimes shows inside its section as "Toolkit call: QA5-Plain-… · elitea_agent_<id>_v_<ver>"
  // (an internal tool name); Reader's never does (runs 12161210, 12161238; diag-j13d on chats 319, 324)
  await expect('a sub-agent\'s section shows no step named by an internal id (elitea_agent_<id>_v_<ver>)', res.every(x => !x.plain.concat(x.reader, x.top).some(n => /^elitea_agent_\d+_v_\d+$/.test(n || ''))), JSON.stringify(res.map(x => x.plain)), { defect: 'D38' });
});

await step(9, 'New chat, + → Pipelines → QA5-Flow-<run>, run it: the agent node\'s Reader section holds its read_file (ELITEA-0549)', async () => {
  await openApp('chat', loc('composer'));       // back in project 19
  await addEntity('pipelines', ids.flow.name);
  const from = await sendText('Run.');
  await expect('the run finishes', await waitDone(), page.url());
  await expandFrom(from);
  const tr = await tree(from);
  info('tree', tr.actions); info('sections', tr.sections);
  await shot('9-flow');
  await expect('the pipeline\'s agent node shows a Reader section holding its read_file (old app: group "QA5-Reader-OLD" with "qa5-shelf-old: read_file (QA5-Reader-OLD)")',
    tr.actions.some(a => a.under === ids.reader.name && /read_file/.test(a.name)), JSON.stringify({ actions: tr.actions, sections: tr.sections }));
  await expect('the reply has the shelf Ref line', tr.text.includes(`QA5-C13R-${T}`), tr.text.slice(-400));
});
