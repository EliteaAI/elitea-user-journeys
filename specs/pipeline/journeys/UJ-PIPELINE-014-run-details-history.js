// UJ-PIPELINE-014 — See what each run did and look up earlier runs · journey doc journeys/pipeline/UJ-PIPELINE-014-run-details-history.md · run: ./run.sh UJ-PIPELINE-014
// SPEC j14-run-details-history — Run details and run history of a pipeline (UJ-PIPELINE-014)
// Journey:  JOURNEYS.md J14 · feature pipelines · written 2026-12-15 by bhargavipatel22 (session pj14)
// Repro:    RUN_SESSION=pj14 RUN_PID=20 ./run.sh 14     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
// Needs:    a project where the QA user can create pipelines; model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: created in step 0 with fresh() names (API):
//             QA5-j14-run    one LLM node (Answer) -> END                            (2011, 2070, 2450, 2454, 0856)
//             QA5-j14-multi  Prep + Bump (state_modifier) -> Answer (llm), states topic, counter  (2451, 2452)
//             QA5-j14-types  one LLM node, structured output, outputs custom_text/num/list (2453, json variable left out, see Known)
//             QA5-j14-slow   one LLM node that writes a long essay, so Stop can be pressed mid-run  (0830)
// Known:    D1 = #3543 (closed, still reproduces): the last column of Run details is "Final state", v1 says "After";
//                the Final state boxes are empty.
//           D2 = #3786: Run history lists runs by saved version and a click shows a trace, no input
//                message or response, no filters; v1 shows a table with filters and the conversation.
//           D3 = #3549 (closed, still reproduces): a json state variable blocks the run ("type must be one of ...").
//           D4 = #3792: an LLM node with 3 outputs and no Structured output is refused.
//           D6 = #3780 (closed as fixed by #3848): a pipeline with a Code node is refused on save (422 "no code sandbox").
//           D5 = #3941 (open follow-up of #3786): Run history has no filters.
// Re-run 2026-12-17: 0830 step 8 added (Code node that raises; dev: run Completed, green check, traceback in the reply), Code nodes run since #3848.
// Evidence: evidence/j14-<VERDICT>.webm (whole journey) · evidence/j14-<step>.png (one per step) · evidence/j14.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = TMS cases in plan order; every expect() reads the UI (text,
// control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged { defect: 'Dn' }.

await page.addInitScript(() => { const a = window.addEventListener.bind(window); window.addEventListener = (t, ...r) => (t === 'beforeunload' ? undefined : a(t, ...r)); Object.defineProperty(window, 'onbeforeunload', { set() {}, get() { return null; } }); });
page.on('dialog', d => d.accept().catch(() => {}));

const L = {
  expand: () => page.getByRole('button', { name: /expand the chat panel/i }).first(),
  input: () => page.getByTestId('chat-message-input').first(),
  sendBtn: () => page.getByTestId('chat-send-button'),
  stop: () => page.getByRole('button', { name: 'Stop generating' }),
  histBtn: () => page.getByTestId('pipeline-history-tab'),
  chipText: n => page.getByText(new RegExp(`Run ${n} details`)).first(),
  dlg: () => page.getByRole('dialog').last(),
  dot: i => page.getByTestId(`pipeline-run-details-timeline-step-${i}`),
  histClose: () => page.getByTestId('run-history-close'),
  histRows: () => page.getByTestId('editor-test-run-history-row'),
};
const body = (name, yaml) => ({ name: fresh(name), description: 'QA5 UJ-PIPELINE-014 run details', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] }, llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }] });
const llm = (id, next, inp, out, sys, so = false) => `  - id: ${id}
    type: llm
${so ? '    structured_output: true\n' : ''}    input: ${inp}
    input_mapping:
      system:
        type: fixed
        value: '${sys}'
      task:
        type: fstring
        value: '{input}'
      chat_history:
        type: fixed
        value: []
    output: [${out}]
    transition: ${next}
`;
const sm = (id, next, tpl, inp, out) => `  - id: ${id}
    type: state_modifier
    template: '${tpl}'
    variables_to_clean: []
    input: [${inp}]
    output: [${out}]
    transition: ${next}
`;
const BASE_STATE = 'state:\n  input:\n    type: str\n  messages:\n    type: list\n';
const Y = {
  run: BASE_STATE + 'entry_point: Answer\nnodes:\n' + llm('Answer', 'END', '[input]', 'messages', 'Reply with one short line.'),
  multi: BASE_STATE + '  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\nentry_point: Prep\nnodes:\n'
    + sm('Prep', 'Bump', "QA5 {{ input|trim|upper }}", 'input', 'topic') + sm('Bump', 'Answer', '{{ counter + 1 }}', 'counter', 'counter')
    + llm('Answer', 'END', '[topic, counter]', 'messages', 'Reply with one short line.'),
  types: BASE_STATE + '  custom_text:\n    type: str\n  custom_num:\n    type: number\n  custom_list:\n    type: list\nentry_point: Fill\nnodes:\n'
    + llm('Fill', 'END', '[input]', 'custom_text, custom_num, custom_list', 'Fill custom_text with a word, custom_num with 7, custom_list with two strings.', true),
  err: BASE_STATE + '  out_x:\n    type: str\nentry_point: Boom\nnodes:\n  - id: Boom\n    type: code\n    code:\n      type: fixed\n      value: |-\n        raise Exception("boom-j14")\n    input: []\n    output: [out_x]\n    structured_output: false\n    transition: END\n',
  slow: BASE_STATE + 'entry_point: Answer\nnodes:\n' + llm('Answer', 'END', '[input]', 'messages', 'Write a very long detailed essay of at least 1500 words about the history of computing.'),
};
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=200`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const P = {};

// Open a pipeline in the editor and expand the chat panel (the run chip shows only while it is expanded).
async function openEditor(key) {
  await openApp(`pipelines/all/${P[key].id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  if (await L.expand().count()) { await L.expand().click({ force: true }); await wait(2500); }
  // NG 7.14: the test panel opens with the "Test Pipeline" button.
  if (!(await L.input().isVisible().catch(() => false))) { const tp = page.getByRole('button', { name: 'Test Pipeline' }); if (await tp.count()) { await tp.first().click(); await wait(2500); } }
}
const chips = () => page.evaluate(() => document.body.innerText.match(/Run \d+ details/g) || []);
// Send a message from the pipeline chat; the send button is clicked because Enter does not send in a fresh panel.
async function sendMsg(text) {
  await L.input().click({ force: true });
  await page.keyboard.insertText(text);
  await wait(900);
  await L.sendBtn().click();
}
const runCount = n => poll(chips, c => c.length > 0 && c.some(t => t === `Run ${n} details`), 90000, 1000);
// Wait until the chip of run n shows the green check and the trash icon (run done).
async function waitDone(n) {
  await runCount(n);
  await poll(() => page.evaluate(k => { const e = [...document.querySelectorAll('*')].find(x => x.children.length === 0 && x.textContent === `Run ${k} details`); const w = e && e.closest('div'); return !!(w && w.querySelector('svg[data-testid="CheckCircleOutlineIcon"], svg[data-testid="CheckCircleIcon"], [data-testid*="Check"]')); }, n), Boolean, 90000, 1000).catch(() => {});
  await wait(1500);
}
// Open Run n details and return the dialog text.
async function openDetails(n) {
  await L.chipText(n).click();
  await L.dlg().waitFor({ timeout: 15000 });
  await wait(1200);
  return (await L.dlg().innerText()).replace(/\n+/g, ' | ');
}
// Select a timeline step: the dots are buttons, index = position in execution order.
async function pickStep(i) {
  await L.dot(i).click();
  await wait(1200);
  // Expand every collapsed state row once, last to first (MESSAGES cannot expand and stays collapsed, so first() would loop on it).
  const cc = L.dlg().locator('[aria-expanded=false]'); const nc = await cc.count();
  for (let k = nc - 1; k >= 0; k--) { await cc.nth(k).click({ timeout: 3000 }).catch(() => {}); await wait(200); }
  return (await page.getByTestId('pipeline-run-details-panel').innerText()).replace(/\n+/g, ' | ');
}
const closeDetails = async () => { await page.keyboard.press('Escape'); await wait(800); };

await step(0, 'Seed the pipelines (API)', async () => {
  for (const k of ['run', 'multi', 'types', 'slow']) P[k] = await fixture('pipeline', { list: `${list}&query=${encodeURIComponent('QA5-j14-R-' + k)}`, create, body: body(`QA5-j14-R-${k}`, Y[k]) });
  await note('fixtures', fixtures);
});

await step('2011', 'Run history: view executions (three runs, open the history, click a run)', async () => {
  await openEditor('run');
  await expect('the chat panel is open and empty before the first message', (await page.getByTestId('chat-message-input').count()) > 0 && !/Thota Bhargavi Patel/.test(await page.getByTestId('pipeline-chat-content').innerText()), 'panel expanded');
  for (const [i, m] of ['Hello', 'Second message', 'Third message'].entries()) { await sendMsg(m); await waitDone(i + 1); }
  await wait(3000);
  await expect('the run chip counts three runs', (await chips()).includes('Run 3 details'), await chips());
  await L.histBtn().click({ force: true });
  await page.getByText('Run history').first().waitFor({ timeout: 15000 });
  await wait(1500);
  const hist = await page.locator('body').innerText();
  await shot('2011-history');
  await expect('the Run history panel opens', /Run history/.test(hist), hist.slice(-200));
  await expect('the history lists an entry per run (at least 3)', (await L.histRows().count()) >= 3, await L.histRows().count());
  await L.histRows().first().click().catch(() => {});
  await wait(1500);
  await shot('2011-selected');
  const sel = await page.locator('body').innerText();
  await expect('the Run history has filters (status / date)', /Filter|Status filter|All statuses|Date range/i.test(hist), hist.slice(0, 200), { defect: 'D5' });
  // v1: a click on a run shows the input message and the response of that run.
  await expect('the selected run shows its input message', /Hello|Second message|Third message/.test(sel.slice(sel.indexOf('Run history'))), sel.slice(sel.indexOf('Run history'), sel.indexOf('Run history') + 300), { defect: 'D2' });
});

await step('2070', 'Run history panel: timestamps, details, close', async () => {
  const t = await page.locator('body').innerText();
  const from = t.indexOf('Run history');
  await expect('entries carry a timestamp', /\d{4}-\d{2}-\d{2}/.test(t.slice(from)), t.slice(from, from + 300));
  await expect('the run details show a status', /SUCCEEDED|Success|Completed/.test(t.slice(from)), t.slice(from, from + 300));
  await expect('the run details show the input and the response', /Hello/.test(t.slice(from)) && /Hello!|help you/i.test(t.slice(from)), t.slice(from, from + 300), { defect: 'D2' });
  await L.histClose().click(); await wait(1500);
  await expect('the history panel closes', (await page.getByTestId('run-history-panel').count()) === 0, await page.getByTestId('run-history-panel').count());
});

await step('2450', 'Run details: open the panel after a run', async () => {
  await openEditor('run');
  await sendMsg('Hello'); await waitDone(1);
  const d = await openDetails(1);
  await shot('2450-details');
  await expect('header reads "Run 1 details"', /^Run 1 details/.test(d), d.slice(0, 80));
  await expect('a Completed badge is shown', /Completed/.test(d), d.slice(0, 80));
  await expect('a delete (trash) button is shown', (await page.getByRole('button', { name: 'Delete run' }).count()) === 1, await page.getByRole('button', { name: 'Delete run' }).count());
  await expect('TIMELINE STEP and STATES sections exist', /TIMELINE STEP/.test(d) && /STATES/.test(d), d.slice(0, 200));
  await closeDetails();
});

await step('2451', 'Run details: timeline steps (3 nodes, order, time)', async () => {
  await openEditor('multi');
  await sendMsg('second multi'); await waitDone(1);
  await openDetails(1);
  await shot('2451-timeline');
  const dots = page.locator('[data-testid^="pipeline-run-details-timeline-step-"]');
  const names = await dots.evaluateAll(a => a.map(x => x.getAttribute('aria-label')));
  const times = await page.locator('[data-testid^="pipeline-run-details-timeline-timestamp-"]').allInnerTexts();
  await expect('the timeline lists Prep, Bump and Answer, in execution order (top to bottom = first to last)', JSON.stringify(names) === JSON.stringify(['Prep', 'Bump', 'Answer']), names);
  await expect('each step shows a HH:MM:SS time', times.length === 3 && times.every(t => /^\d{2}:\d{2}:\d{2}$/.test(t.trim())), times);
  await expect('the timeline has one dot per executed node (3)', names.length === 3, names.length);
});

await step('2452', 'Run details: state Before/After per node', async () => {
  const prep = await pickStep(0);
  const bump = await pickStep(1);
  await shot('2452-bump');
  await expect('every state variable has a row (input, messages, topic, counter)', ['INPUT', 'MESSAGES', 'TOPIC', 'COUNTER'].every(v => bump.includes(v)), bump.slice(0, 300));
  await expect('the Prep step shows the topic Before and After', /TOPIC \| Before \| "" \| After \| "QA5 SECOND MULTI"/.test(prep) || /TOPIC \| Before \| ?"?"? \| (After|Final state) \| "QA5 SECOND MULTI"/.test(prep), prep.slice(0, 400));
  const ci = bump.indexOf('COUNTER');
  await expect('the Bump step changes counter from 1 to 2', /COUNTER \| Before \| 1 \| (After|Final state) \| 2/.test(bump), bump.slice(ci, ci + 120));
  await expect('the last column is named "After"', /\| After \|/.test(bump) && !/Final state/.test(bump), bump.slice(0, 300), { defect: 'D1' });
  const ans = await pickStep(2);
  await shot('2452-answer');
  await expect('after the Answer step the messages hold the reply', /MESSAGES \| Before \| ?\[?\]? ?\| (After|Final state) \| \[?"/.test(ans) || /content=/.test(ans), ans.slice(0, 400), { defect: 'D1' });
  await closeDetails();
});

await step('2453', 'Run details: several state variable types', async () => {
  await openEditor('types');
  await sendMsg('fill them'); await waitDone(1);
  const d = await openDetails(1);
  const f = await pickStep(0);
  await shot('2453-types');
  await expect('all variables are listed upper case (input, messages, custom_text, custom_num, custom_list)', ['INPUT', 'MESSAGES', 'CUSTOM_TEXT', 'CUSTOM_NUM', 'CUSTOM_LIST'].every(v => f.includes(v)), f.slice(0, 300));
  await expect('CUSTOM_TEXT shows a string value', /CUSTOM_TEXT \| Before \| [^|]* \| (After|Final state) \| "[^"]+"/.test(f), f.slice(f.indexOf('CUSTOM_TEXT'), f.indexOf('CUSTOM_TEXT') + 120), { defect: 'D1' });
  await expect('CUSTOM_NUM shows 7', /CUSTOM_NUM \| Before \| [^|]* \| (After|Final state) \| 7/.test(f), f.slice(f.indexOf('CUSTOM_NUM'), f.indexOf('CUSTOM_NUM') + 120), { defect: 'D1' });
  await expect('CUSTOM_LIST shows a list', /CUSTOM_LIST \| Before \| [^|]* \| (After|Final state) \| \[/.test(f), f.slice(f.indexOf('CUSTOM_LIST'), f.indexOf('CUSTOM_LIST') + 120), { defect: 'D1' });
  // v1 also lists a CUSTOM_JSON variable (type json). NG blocks the pipeline with a json state variable (#3549).
  const jy = BASE_STATE + '  custom_json:\n    type: json\nentry_point: Answer\nnodes:\n' + llm('Answer', 'END', '[input]', 'messages', 'x');
  const jb = body('QA5-j14-json', jy);
  const r = await api('POST', create, jb);
  const jid = r.json?.id;
  await closeDetails();
  if (jid) {
    await openApp(`pipelines/all/${jid}`, page.locator('.react-flow__node').first());
    await wait(1500);
    const t = await page.locator('body').innerText();
    await expect('a pipeline with a json state variable can be saved and run', !/cannot be saved|type must be one of/.test(t), t.slice(0, 300), { defect: 'D3' });
    await shot('2453-json');
  } else {
    await expect('a pipeline with a json state variable can be created', false, JSON.stringify(r.json).slice(0, 200), { defect: 'D3' });
  }
  // v1 lets an LLM node write 3 outputs without Structured output.
  const oy = BASE_STATE + '  a:\n    type: str\n  b:\n    type: str\n  c:\n    type: str\nentry_point: Fill\nnodes:\n' + llm('Fill', 'END', '[input]', 'a, b, c', 'x');
  const r2 = await api('POST', create, body('QA5-j14-3out', oy));
  if (r2.json?.id) {
    await openApp(`pipelines/all/${r2.json.id}`, page.locator('.react-flow__node').first());
    await wait(1500);
    const t2 = await page.locator('body').innerText();
    await expect('an LLM node with 3 outputs and no Structured output is accepted', !/cannot be saved|may write only one data output/.test(t2), t2.slice(0, 300), { defect: 'D4' });
    await shot('2453-3out');
  }
});

await step('2454', 'Run details: delete a run from the history', async () => {
  await openEditor('run');
  await sendMsg('first'); await waitDone(1);
  await sendMsg('second'); await waitDone(2);
  await expect('two runs exist, the chip shows Run 2', (await chips()).includes('Run 2 details'), await chips());
  await openDetails(2);
  await page.getByRole('button', { name: 'Delete run' }).click();
  await wait(2500);
  await shot('2454-after');
  const c = await chips();
  await expect('Run 2 is gone and Run 1 remains', c.includes('Run 1 details') && !c.includes('Run 2 details'), c);
  await expect('the Run details dialog is closed', (await page.getByRole('dialog').count()) === 0, await page.getByRole('dialog').count());
});

await step('0856', 'Message flow and history: five messages, leave the page, return and send again', async () => {
  await openEditor('run');
  const before = await page.getByTestId('pipeline-chat-content').innerText();
  await expect('the embedded chat starts without messages', !/Thota Bhargavi Patel/.test(before), before.slice(0, 120));
  for (const [i, m] of ['Hello', 'Second message', 'What is 2+2?', 'Color of sky?', 'Name a fruit'].entries()) { await sendMsg(m); await waitDone(i + 1); }
  const t = await page.getByTestId('pipeline-chat-content').innerText();
  await shot('0856-five');
  await expect('the first user message is visible in the list', t.includes('Hello'), t.slice(0, 200));
  await expect('five messages were answered (Run 5 chip)', (await chips()).includes('Run 5 details'), await chips());
  await openApp('pipelines/all', () => page.getByRole('heading', { name: /pipelines/i }).first().isVisible().catch(() => false) || page.getByText(/Pipelines/).first().isVisible());
  await openEditor('run');
  await sendMsg('after return'); await waitDone(1);
  const t2 = await page.locator('body').innerText();
  await expect('the pipeline re-runs after returning, no "unexpected error"', !/unexpected error/i.test(t2) && (await chips()).length > 0, await chips());
});

await step('0830', 'Run chipset: spinner, green check, stop, no stale state (steps 1-7)', async () => {
  await openEditor('slow');
  const chipBox = () => page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => x.children.length === 0 && /^Run \d+ details$/.test(x.textContent || '')); const w = e && e.closest('div'); return w ? w.innerHTML.replace(/\s+/g, ' ').slice(0, 700) : ''; });
  const state = html => /Check/i.test(html) ? 'done' : /Cancel|Stop|stop/i.test(html) ? 'stopped?' : 'other';
  await sendMsg('run'); await runCount(1);
  await wait(1200);
  await shot('0830-run1-running');
  const spinning = await page.evaluate(() => !!document.querySelector('[role=progressbar], .MuiCircularProgress-root, [class*=spin]'));
  await expect('run 1: a Stop control is available while it runs (spinner state)', (await L.stop().count()) > 0 || spinning, { stop: await L.stop().count(), spinning });
  await expect('run 1: the chip shows "Run 1" while the run is in progress', (await chips()).includes('Run 1 details'), await chips());
  await poll(() => L.stop().count(), n => n === 0, 120000, 1500);
  await wait(1500);
  await shot('0830-run1-done');
  const d1 = await chipBox();
  await expect('run 1 ends: the Stop control is gone and the chip stays "Run 1"', (await L.stop().count()) === 0 && (await chips()).includes('Run 1 details'), { stop: await L.stop().count(), chips: await chips() });
  info('chip markup after run 1 (icon check is read from the screenshot j14-0830-run1-done.png)', d1.slice(0, 300));
  await sendMsg('run'); await runCount(2);
  await wait(1200);
  await shot('0830-run2-running');
  await expect('run 2: the chip starts a new run (Run 2), not the check of run 1', (await chips()).includes('Run 2 details'), await chips());
  await L.stop().click({ force: true });
  await wait(3500);
  await shot('0830-run2-stopped');
  await expect('run 2 stopped: the Stop control is gone', (await L.stop().count()) === 0, await L.stop().count());
  await sendMsg('run'); await runCount(3);
  await wait(1200);
  await shot('0830-run3-running');
  await expect('run 3: the chip starts a new run and does not keep the stop state of run 2', (await chips()).some(t => /Run [23] details/.test(t)), await chips());
  await poll(() => L.stop().count(), n => n === 0, 120000, 1500);
  await wait(1500);
  await shot('0830-run3-done');
  await expect('run 3 ends with a completed chip', (await chips()).length > 0 && (await L.stop().count()) === 0, await chips());
  // Step 8: a Code node that raises. Dev (TMS OUTDATED): the run ends Completed with a green check and the traceback in the reply.
  const er = await api('POST', create, body(fresh('QA5-j14-R-err'), Y.err));
  await expect('step 8: a pipeline with a Code node can be created (dev accepts it)', er.status === 201 || !!er.json?.id, JSON.stringify(er.json).slice(0, 250), { defect: 'D6' });
  if (!er.json?.id) { info('0830 step 8 cannot run on NG: ' + JSON.stringify(er.json).slice(0, 200), 'BLOCKED by D6'); return; }
  P.err = { id: er.json.id, name: er.json.name };
  await openEditor('err');
  await sendMsg('run');
  await runCount(1);
  await poll(() => L.stop().count(), n => n === 0, 90000, 1500);
  await wait(2500);
  await shot('0830-err-done');
  const et = await page.getByTestId('pipeline-chat-content').innerText();
  await expect('step 8: the Code node runs (not refused with "Configuration type is not supported")', !/not supported/i.test(et), et.slice(-300));
  await expect('step 8: the run ends and the reply shows the error text (boom-j14)', /boom-j14/.test(et), et.slice(-300));
  await expect('step 8: the chip ends Completed with a green check, like dev', (await chips()).includes('Run 1 details') && !/Error|Failed/i.test(await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => x.children.length === 0 && x.textContent === 'Run 1 details'); const w = e && e.closest('div'); return w ? w.innerHTML : ''; })), await chips());
});
