// UJ-PIPELINE-013 — Run Python inside a pipeline and read and write state · journey doc journeys/pipeline/UJ-PIPELINE-013-code-node-run-debug-state.md · run: ./run.sh UJ-PIPELINE-013
// SPEC j13-code-node-run-debug-state — Code node: run, debug, state access (UJ-PIPELINE-013)
// Journey:  work/J13 (plan.md, table.md) · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj13 RUN_PID=20 ./run.sh 13     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 13
// Needs:    a project where the QA user can create pipelines and the model global.anthropic.claude-haiku-5-5 (project 1).
// Fixtures: eight pipelines created in step 0 with fresh() names (node ids without spaces, #2930):
//             QA5-J13-single / names / fail     Prepare (llm) -> Transform_Data (code) [-> Summarize_Result (code)]
//             QA5-J13-debug2 / dbgfalse        code nodes node_a, node_b with debug: true / one code node debug: false
//             QA5-J13-s2446 .. s2449           the four state-access cases
// Cases covered, in plan order (each expectation = dev's behaviour, from work/J13/table.md):
//   1 ELITEA-1768  2 ELITEA-1769  3 ELITEA-1770  4 ELITEA-5067 (+5071)  5 ELITEA-5068  6 ELITEA-5069 (+5072)
//   7 ELITEA-5070  8 ELITEA-2446  9 ELITEA-2447  10 ELITEA-2448  11 ELITEA-2449  12 ELITEA-2009
// Not in the spec: the content of the debug file (needs a run; dev file has the state preamble and the user code inside
//   `_elitea_debug_main()`, TMS marker `# --- user code below ---` is OUTDATED); canvas highlight and reopening an old run
//   (5067 step 6, 5068 step 7: not checked on dev either).
// Known (filed in elitea-ng/elitea-platform 2026-12-15):
//   D1 = #3780   a pipeline with a Code node is refused at run ("Request refused: Configuration type is not supported")
//   D2 = #3791  state names `result` and `output` are dropped without a message (dev keeps them)
//   D3 = #2930  renaming a node to `Clean Up 3513` is refused ("no spaces"); dev accepts it and stores `CleanUp3513`
//   (2026-12-18 re-run) D1 text is now: 'Node "Code_1" is a Code node, but this deployment has no code sandbox' (#3780 closed as fixed, deployment lacks the sandbox)
//   D4 = (old; bucket API now answers 200 for project 20) project permission: the Artifacts page of NG project 20 lists no bucket and the bucket API answers 403, so the
//        code-debug bucket cannot be read there (tagged D1 too: the run is refused first)
// Evidence: evidence/j13-<VERDICT>.webm (whole journey) · evidence/j13-<step>.png (one per step) · evidence/j13.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = plan cases, same order; every expect() reads the UI (text,
// control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged { defect: 'Dn' }.

page.on('dialog', d => d.accept().catch(() => {}));
await page.addInitScript(() => { window.addEventListener('beforeunload', e => e.stopImmediatePropagation(), true); });

const HEAD = (extra = '') => `state:
  input:
    type: str
  messages:
    type: list
${extra}`;
const st = o => Object.entries(o).map(([k, v]) => `  ${k}:\n    type: ${v}\n`).join('');
const llm = (id, nxt, out = 'messages', sys = 'Reply with exactly one line: PREPARED') => `  - id: ${id}
    type: llm
    input: [input]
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
    transition: ${nxt}
`;
const code = (id, nxt, src, { inp = '[]', out = '[]', debug = null, so = 'false' } = {}) => `  - id: ${id}
    type: code
${debug === null ? '' : `    debug: ${debug}\n`}    code:
      type: fixed
      value: |-
${src.split('\n').map(l => '        ' + l).join('\n')}
    input: ${inp}
    output: ${out}
    structured_output: ${so}
    transition: ${nxt}
`;
const T = 'transform_out = "TRANSFORMED-3513"\ntransform_out';
const S = 'summary_out = "SUMMARY-3513"\nsummary_out';
const SO = st({ transform_out: 'str', summary_out: 'str' });
const Y = {
  single: HEAD(SO) + 'entry_point: Prepare\nnodes:\n' + llm('Prepare', 'Transform_Data') + code('Transform_Data', 'END', T, { out: '[transform_out]' }),
  names: HEAD(SO) + 'entry_point: Prepare\nnodes:\n' + llm('Prepare', 'Transform_Data') + code('Transform_Data', 'Summarize_Result', T, { out: '[transform_out]' }) + code('Summarize_Result', 'END', S, { out: '[summary_out]' }),
  fail: HEAD(SO) + 'entry_point: Prepare\nnodes:\n' + llm('Prepare', 'Transform_Data') + code('Transform_Data', 'Summarize_Result', 'raise Exception("boom-3513")', { out: '[transform_out]' }) + code('Summarize_Result', 'END', S, { out: '[summary_out]' }),
  debug2: HEAD(st({ out_a: 'str', out_b: 'str' })) + 'entry_point: node_a\nnodes:\n' + code('node_a', 'node_b', 'out_a = "A"\nprint(out_a)', { out: '[out_a]', debug: 'true' }) + code('node_b', 'END', 'out_b = "B"\nprint(out_b)', { out: '[out_b]', debug: 'true' }),
  dbgfalse: HEAD(SO) + 'entry_point: Prepare\nnodes:\n' + llm('Prepare', 'Transform_Data') + code('Transform_Data', 'END', T, { out: '[transform_out]', debug: 'false' }),
  s2446: HEAD(st({ user_info: 'str', code_output: 'str' })) + 'entry_point: Setter\nnodes:\n' + llm('Setter', 'Code1', 'user_info', 'Reply with exactly: John Smith') +
    code('Code1', 'END', "result = elitea_state.get('user_info', '')\noutput = f\"Processed: {result}\"\noutput", { inp: '[user_info]', out: '[code_output]', so: 'true' }),
  s2447: HEAD(st({ summary: 'str', count: 'int', tags: 'list' })) + 'entry_point: CODE1\nnodes:\n' +
    code('CODE1', 'END', "data = elitea_state.get('summary', '')\n{'summary': data + ' [processed]', 'count': len(data.split()), 'tags': ['processed', 'automated']}", { inp: '[summary]', out: '[summary, count, tags]', so: 'true' }),
  s2448: HEAD(st({ user_out: 'str' })) + 'entry_point: Code1\nnodes:\n' + code('Code1', 'END', 'user_info = elitea_client.get_user_data()\nuser_info', { out: '[user_out]', so: 'true' }),
  s2449: HEAD(st({ var_a: 'str', var_b: 'str', var_c: 'str', res: 'str' })) + 'entry_point: Code1\nnodes:\n' +
    code('Code1', 'END', "available_keys = list(elitea_state.keys())\nhas_var_c = 'var_c' in elitea_state\nresult = f\"Keys: {available_keys}, has_var_c: {has_var_c}\"\nresult", { inp: '[var_a, var_b]', out: '[res]', so: 'true' }),
};
const body = (name, y) => ({
  name, description: 'QA5 UJ-PIPELINE-013 fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: y, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
const P = {};

// ---- helpers (locators found in work/J13 probes and the J9 spec) -------------------------------
const REFUSED = /Request refused|Configuration type is not supported|no code sandbox/i;   // 2026-12-18: #3780 closed, refusal now reads 'Node "X" is a Code node, but this deployment has no code sandbox'
const chatText = async () => (await page.getByTestId('pipeline-chat-content').innerText().catch(() => '')).replace(/\n+/g, ' | ');
async function open(key, ready) {
  if (P[key].err) throw new Error('NOFIX ' + P[key].err);
  await page.evaluate(() => { window.onbeforeunload = null; }).catch(() => {});
  await openApp(`pipelines/all/${P[key].id}`, ready || page.locator('.react-flow__node').first());
  await page.getByRole('button', { name: 'Got it' }).click({ timeout: 800 }).catch(() => {});
  await page.getByTestId('platform-banner-close').click({ timeout: 800 }).catch(() => {});
}
// Open the pipeline, open the test panel in the editor, send msg, wait for a final reply or the refusal.
async function runIn(key, msg, done) {
  if (P[key].err) { await page.screenshot({ path: OUT + '/evidence/' + J + '-nofixture-' + key + '.png' }).catch(() => {}); return 'Request refused on save: ' + P[key].err; }
  await open(key);
  const ex = page.getByRole('button', { name: 'Expand the chat panel' });
  if (await ex.count()) await ex.first().click().catch(() => {});
  await wait(1500);
  const box = page.getByTestId('chat-message-input').first();
  await box.waitFor({ timeout: 20000 });
  await box.click(); await box.fill(msg);
  await page.getByTestId('chat-send-button').click();
  const text = await poll(chatText, t => REFUSED.test(t) || (done && done.test(t)), 100000, 1500).catch(() => chatText());
  return typeof text === 'string' ? text : await chatText();
}
// Run details of the run just made: the dialog text (empty when there is no chip).
async function details() {
  const chip = page.getByText(/Run \d+ details/).last();
  if (!(await chip.count())) return '';
  await chip.click({ timeout: 5000 }).catch(() => {});
  await wait(1500);
  return (await page.getByRole('dialog').innerText().catch(() => '')).replace(/\n+/g, ' | ');
}
const refused = t => REFUSED.test(t);
// 2026-12-18: NG refuses to save a Code-node pipeline, so steps 7 and 12 use the Code node of the older UI-built fixture QA5-J13-ui (saved 12-15)
async function legacy() {
  const r = await api('GET', `${list}&query=QA5-J13-ui`);
  const row = (r.json?.rows || r.json?.items || []).find(x => x.name === 'QA5-J13-ui');
  if (!row) throw new Error('NOFIX QA5-J13-ui not found');
  P.legacy = { id: String(row.id), name: row.name };
  await open('legacy', page.locator('[data-testid^="pipeline-node-v2-card-code"]').first());
  await page.locator('[data-testid^="pipeline-node-v2-card-code"]').first().click({ force: true });
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 15000 });
}

await step(0, 'Seed fixtures (API)', async () => {
  for (const k of Object.keys(Y)) {
    // 2026-12-18: NG answers 422 'Node X is a Code node, but this deployment has no code sandbox' on save (#3780): keep the text as the result
    try { const r = await fixture('pipeline', { list, create, body: body(fresh(`QA5-J13-${k}`), Y[k]) }); P[k] = { id: String(r.id), name: r.name }; }
    catch (e) { P[k] = { err: String(e.message).replace(/\\"/g, '"').slice(0, 300) }; }
  }
  await note('fixtures', fixtures);
});

await step(1, 'ELITEA-1768 debug:true: run, then the code-debug bucket', async () => {
  const t = await runIn('debug2', 'go', /Execution result|\| go \|.*node_a/);
  await shot('1-debug-run');
  await expect('the pipeline with debug:true runs (not refused)', !refused(t), t.slice(0, 260), { defect: 'D1' });
  await openApp('artifacts', page.getByText('BUCKETS').first());
  await wait(1500);
  await shot('1-artifacts');
  await expect('the code-debug bucket is listed in Artifacts', (await page.locator('body').innerText()).includes('code-debug'), (await page.locator('body').innerText()).slice(0, 300), { defect: 'D1' });
});

await step(2, 'ELITEA-1769 debug:false: output correct, no code-debug artifact', async () => {
  const t = await runIn('dbgfalse', 'go', /TRANSFORMED-3513/);
  await shot('2-run');
  await expect('the run is not refused', !refused(t), t.slice(0, 260), { defect: 'D1' });
  await expect('output is TRANSFORMED-3513', /TRANSFORMED-3513/.test(t), t.slice(0, 260), { defect: 'D1' });
});

await step(3, 'ELITEA-1770 two code nodes with debug:true: a second run adds files', async () => {
  const t1 = await runIn('debug2', 'go again', /Execution result|node_b/);
  await shot('3-second-run');
  await expect('the second run is not refused', !refused(t1), t1.slice(0, 260), { defect: 'D1' });
  await expect('the chat lists both code steps node_a and node_b', /node_a/.test(t1) && /node_b/.test(t1), t1.slice(0, 260), { defect: 'D1' });
});

await step(4, 'ELITEA-5067 / 5071 run details name the code step', async () => {
  const t = await runIn('single', 'Run 3513', /TRANSFORMED-3513/);
  await shot('4-run');
  await expect('the run is not refused', !refused(t), t.slice(0, 260), { defect: 'D1' });
  await expect('the chat shows TRANSFORMED-3513', /TRANSFORMED-3513/.test(t), t.slice(0, 260), { defect: 'D1' });
  const d = await details();
  await shot('4-details');
  await expect('Run details open and say Completed', /Completed/.test(d), d.slice(0, 260), { defect: 'D1' });
  await expect('the code step is labelled Transform_Data', /Transform_Data/.test(d), d.slice(0, 260), { defect: 'D1' });
  await expect('no step is labelled pyodide_sandbox', !/pyodide/i.test(d), d.slice(0, 260), { defect: 'D1' });
});

await step(5, 'ELITEA-5068 several code nodes: each step has its own name', async () => {
  const t = await runIn('names', 'Run 3513 multi', /SUMMARY-3513/);
  await shot('5-run');
  await expect('the run is not refused', !refused(t), t.slice(0, 260), { defect: 'D1' });
  const d = await details();
  await shot('5-details');
  await expect('steps Prepare, Transform_Data, Summarize_Result are listed', ['Prepare', 'Transform_Data', 'Summarize_Result'].every(s => d.includes(s)), d.slice(0, 300), { defect: 'D1' });
  await expect('Summarize_Result output is SUMMARY-3513', /SUMMARY-3513/.test(t + d), (t + d).slice(0, 260), { defect: 'D1' });
});

await step(6, 'ELITEA-5069 / 5072 a failing code node keeps its name and shows boom-3513', async () => {
  const t = await runIn('fail', 'Run 3513 fail', /boom-3513|Execution result/);
  await shot('6-run');
  await expect('the run is not refused', !refused(t), t.slice(0, 260), { defect: 'D1' });
  const d = await details();
  await shot('6-details');
  await expect('the failing code step is labelled Transform_Data', /Transform_Data/.test(d), d.slice(0, 300), { defect: 'D1' });
  await expect('the error text boom-3513 is shown in the run details', /boom-3513/.test(d), d.slice(0, 300), { defect: 'D1' });
});

await step(7, 'ELITEA-5070 rename the code node to "Clean Up 3513"', async () => {
  if (P.names.err) {
    await expect('the pipeline with Code nodes can be saved (rename needs it)', false, P.names.err, { defect: 'D1' });
    await legacy();
    const nm = page.getByTestId('pipeline-node-panel-name-input');
    const inp = (await nm.locator('input').count()) ? nm.locator('input').first() : nm;
    await inp.click(); await inp.press('Control+A'); await page.keyboard.type('Clean Up 3513'); await page.keyboard.press('Tab');
    await wait(800); await shot('7-rename-legacy');
    const panel = await page.getByTestId('pipeline-node-panel').innerText();
    await expect('the name is accepted (no "no spaces" message)', !/no spaces/i.test(panel), panel.replace(/\n+/g, ' | ').slice(0, 300), { defect: 'D3' });
    return;
  }
  await open('names', page.locator('[data-testid="pipeline-node-v2-card-transform-data"]'));
  await page.locator('[data-testid="pipeline-node-v2-card-transform-data"]').click({ force: true });
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 15000 });
  const nm = page.getByTestId('pipeline-node-panel-name-input');
  const inp = (await nm.locator('input').count()) ? nm.locator('input').first() : nm;
  await inp.click(); await inp.press('Control+A'); await page.keyboard.type('Clean Up 3513'); await page.keyboard.press('Tab');
  await wait(800);
  await shot('7-rename');
  const panel = await page.getByTestId('pipeline-node-panel').innerText();
  await expect('the name is accepted (no "no spaces" message)', !/no spaces/i.test(panel), panel.replace(/\n+/g, ' | ').slice(0, 300), { defect: 'D3' });
});

for (const [i, [key, msg, rx, label, ok]] of [
  ['s2446', 'hello', /Processed: John Smith/, 'ELITEA-2446 reads elitea_state', 'the output is "Processed: John Smith"'],
  ['s2447', 'hello_world_foo', /processed/, 'ELITEA-2447 returns a dict that sets several variables', 'the output shows the processed values'],
  ['s2448', 'go', /revocation_epoch|personal_project_id|"name"/, 'ELITEA-2448 elitea_client.get_user_data()', 'the output holds the user data'],
  ['s2449', 'go', /has_var_c: False/, 'ELITEA-2449 input filtering', 'the output says has_var_c: False'],
].entries()) {
  await step(8 + i, label, async () => {
    const t = await runIn(key, msg, rx);
    await shot(`${8 + i}-run`);
    await expect('the run is not refused', !refused(t), t.slice(0, 260), { defect: 'D1' });
    await expect(ok, rx.test(t), t.slice(0, 300), { defect: 'D1' });
    if (key === 's2449') await expect('keys are only var_a and var_b', /\['var_a', 'var_b'\]/.test(t), t.slice(0, 300), { defect: 'D1' });
  });
}

await step(12, 'ELITEA-2009 configure the Code node and keep it after reload', async () => {
  if (P.s2446.err) {
    await expect('the pipeline with a Code node can be saved (configure needs it)', false, P.s2446.err, { defect: 'D1' });
    await legacy();
    await page.getByTestId('pipeline-node-panel').evaluate(el => { const a = [...el.querySelectorAll('span,div,button')].find(x => x.children.length === 0 && x.textContent.trim().toUpperCase() === 'ADVANCED'); if (a) a.click(); }).catch(() => {});
    await wait(800);
    const pl = (await page.getByTestId('pipeline-node-panel').innerText()).replace(/\n+/g, ' | ');
    await shot('12-panel-legacy');
    await expect('the panel shows CODE Type and Value, Input, Output and Structured output', ['Type', 'Value', 'Input', 'Output', 'Structured output'].every(s => pl.includes(s)), pl.slice(0, 400));
  } else {
  await open('s2446', page.locator('[data-testid="pipeline-node-v2-card-code1"]'));
  await page.locator('[data-testid="pipeline-node-v2-card-code1"]').click({ force: true });
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 15000 });
  await page.getByTestId('pipeline-node-panel').evaluate(el => { const a = [...el.querySelectorAll('span,div,button')].find(x => x.children.length === 0 && x.textContent.trim().toUpperCase() === 'ADVANCED'); if (a) a.click(); }).catch(() => {});
  await wait(800);
  const p = (await page.getByTestId('pipeline-node-panel').innerText()).replace(/\n+/g, ' | ');
  await shot('12-panel');
  await expect('the panel shows CODE Type and Value, Input, Output and Structured output', ['Type', 'Value', 'Input', 'Output', 'Structured output'].every(s => p.includes(s)), p.slice(0, 400));
  }
  await page.getByTestId('pipeline-state-toggle-wrapper').click({ force: true });
  const drawer = page.getByTestId('pipeline-state-drawer');
  await drawer.waitFor({ timeout: 10000 });
  const add = async name => {
    await drawer.getByText('Context').click(); await wait(600);
    const f = drawer.locator('input[type=text], input:not([type])').last();
    await f.click(); await f.press('Control+A'); await page.keyboard.press('Delete');   // 2026-12-18: the new field must be empty (run 2 typed into 'res_out')
    await f.focus(); await page.keyboard.type(name, { delay: 40 }); await page.keyboard.press('Enter'); await wait(800);
    return (await drawer.innerText()).replace(/\n+/g, ' | ');
  };
  const t1 = await add('res_out');
  await expect('state name res_out is kept (control)', t1.includes('res_out'), t1);
  const t2 = await add('result');
  await shot('12-state');
  await expect('state name "result" is kept, as in the TMS case (no reserved-name message)', !/reserved/i.test(t2) && /\| result \|/.test(t2), t2, { defect: 'D2' });
  const t3 = await add('output');
  await shot('12-state-output');
  await expect('state name "output" is kept (no reserved-name message)', !/reserved/i.test(t3) && t3.includes('| output |'), t3, { defect: 'D2' });
  await page.getByTestId('pipeline-state-drawer-close-button').click();
  if (P.s2446.err) return;   // no saved Code-node fixture to reload (D1)
  await open('s2446', page.locator('[data-testid="pipeline-node-v2-card-code1"]'));
  await page.locator('[data-testid="pipeline-node-v2-card-code1"]').click({ force: true });
  await page.getByTestId('pipeline-node-panel').waitFor({ timeout: 15000 });
  await page.getByTestId('pipeline-node-panel').evaluate(el => { const a = [...el.querySelectorAll('span,div,button')].find(x => x.children.length === 0 && x.textContent.trim().toUpperCase() === 'ADVANCED'); if (a) a.click(); }).catch(() => {});
  await wait(800);
  const p2 = (await page.getByTestId('pipeline-node-panel').innerText()).replace(/\n+/g, ' | ');
  await shot('12-reload');
  await expect('after reload the Code node still shows its Input user_info and Output code_output', p2.includes('user_info') && p2.includes('code_output'), p2.slice(0, 400));
});
