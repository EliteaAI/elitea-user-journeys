// UJ-PIPELINE-011 — Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger · journey doc journeys/pipeline/UJ-PIPELINE-011-triggers-types-defaults-resets.md · run: ./run.sh UJ-PIPELINE-011
// SPEC j11-triggers-types-defaults-resets — Triggers on the Entrypoint node: types, defaults and resets (UJ-PIPELINE-011)
// Journey:  work/J11/plan.md · feature pipelines · written 2026-12-15 by bhargavipatel22
// Repro:    RUN_SESSION=pj11 RUN_PID=<your private project> ./run.sh 11     (./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
// Needs:    a project where the QA user can create pipelines; the model global.anthropic.claude-haiku-5-5 (project 1).
//           No OAuth toolkit is used.
// Fixtures: five pipelines created in step 0 with fresh() names (two LLM nodes each: Step1 = Entrypoint, Step2):
//             QA5-j11-opts-<stamp>   trigger options, entry-only, Chat Message default, schedule reset on new version
//             QA5-j11-print-<stamp>  Schedule trigger, then a Printer node
//             QA5-j11-hook-<stamp>   Webhook trigger, edits, YAML
//             QA5-j11-plain-<stamp>  untouched pipeline (Information panel)
//             QA5-j11-switch-<stamp> Schedule then back to Chat Message
// Expectations are DEV's behaviour (the source of truth), not the TMS text. Known NG deviations are asserted as the
// correct behaviour and tagged with the filed issue:
//   D1 = #3782 (Printer node saved on a Schedule pipeline, no warning)           step 4
//   D2 = #3782 (Information panel has no "Trigger: Chat Message" row)            steps 1, 8
//   D3 = #3782 (GitHub webhook example curl keeps the Bearer header)             step 9
//   D4 = #3782 (user-call row 33) (dropdown lists Schedule and Webhook; dev: Chat Message only)  step 1
//   D5 = user-call row 34, QA: dropped, not a bug (no "Run this pipeline automatically" banner under Trigger)  step 2
// Known:    D1 D2 D3 D4 D5 (the run reports KNOWN while they reproduce)
// Not run (not in this spec): ELITEA-0887 steps 3-6 (dev chat composer would not take input headless; no run result to
//   compare), the interruption and HITL variants of 0865, the State-variable and entry-point-switch edits of
//   0866/0867/0868, structured output / fields of 0868, new trigger on v2 of 0876, the Webhook half of 0876,
//   OAuth toolkit steps of 0889 and 0877 (no OAuth account), Code node as entry (2005), no-Entrypoint pipeline (0871),
//   GET trigger API (0882, route unknown), type switching of 0877 beyond Schedule -> Chat Message.
// Evidence: evidence/j11-<VERDICT>.webm (whole journey) · evidence/j11-<step>.png (one per step) · evidence/j11.json
//
// Rules (elitea-ng/_shared/harness/README.md): every expect() reads the UI, never an api() response.

const llmYaml = `state:
  input:
    type: str
  messages:
    type: list
entry_point: Step1
nodes:
  - id: Step1
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one line: ok'
      task:
        type: fstring
        value: '{input}'
    output: [messages]
    transition: Step2
  - id: Step2
    type: llm
    input: [input]
    input_mapping:
      system:
        type: fixed
        value: 'Reply with one line: done'
      task:
        type: fstring
        value: '{input}'
    output: [messages]
    transition: END
`;
const body = name => ({
  name, description: 'QA5 UJ-PIPELINE-011 trigger fixture', type: 'interface',
  versions: [{ name: 'base', agent_type: 'pipeline', instructions: llmYaml, conversation_starters: [], variables: [],
    meta: { step_limit: 25, internal_tools: [] },
    llm_settings: { model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 } }],
});
const list = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const create = `/elitea_core/applications/prompt_lib/${PID}`;
let pOpts, pPrint, pHook, pPlain, pSwitch;

// ---- small UI helpers (this journey only) ----
const node = n => page.locator('.react-flow__node').filter({ hasText: n }).first();
const nameBox = () => page.getByRole('textbox', { name: /^Name/ }).last();
const closePanel = async () => { const c = page.getByRole('button', { name: 'Close node panel' }); if (await c.count()) { await c.first().click({ timeout: 3000 }).catch(() => {}); await wait(700); } };
const selectNode = async n => {
  await closePanel();
  await node(n).click({ force: true }); await wait(1300);
  if ((await nameBox().inputValue().catch(() => '')) !== n) throw new Error('selectNode: panel did not switch to ' + n);
};
const renameNode = async (from, to) => { await selectNode(from); await nameBox().fill(to); await wait(500); };
const triggerBox = () => page.getByRole('combobox', { name: 'Select an option' }).first();
const bodyText = () => page.evaluate(() => document.body.innerText);
const saveBtn = () => page.getByRole('button', { name: 'Save', exact: true });
const saveAndWait = async () => { await saveBtn().click(); await wait(3000); };
const infoTrigger = async () => ((await bodyText()).match(/Trigger:\s*\n?\s*([^\n]*)/) || [, ''])[1].trim();
const openPipeline = async p => { await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first()); await wait(1500); };
async function dropdownOptions() {
  await triggerBox().click(); await wait(600);
  const opts = (await page.getByRole('option').allInnerTexts()).map(s => s.trim()).filter(Boolean);
  return opts;
}
async function chooseTrigger(label, confirmName) {
  await triggerBox().click(); await wait(500);
  await page.getByRole('option', { name: label }).click(); await wait(1200);
  if (confirmName) await page.getByRole('dialog').getByRole('button', { name: confirmName }).click();
  await wait(1000);
}

await step(0, 'Seed fixtures (API)', async () => {
  pOpts = await fixture('pipeline', { list, create, body: body(fresh('QA5-j11-opts')) });
  pPrint = await fixture('pipeline', { list, create, body: body(fresh('QA5-j11-print')) });
  pHook = await fixture('pipeline', { list, create, body: body(fresh('QA5-j11-hook')) });
  pPlain = await fixture('pipeline', { list, create, body: body(fresh('QA5-j11-plain')) });
  pSwitch = await fixture('pipeline', { list, create, body: body(fresh('QA5-j11-switch')) });
  await note('fixtures', fixtures);
});

await step(1, 'Trigger dropdown on the Entrypoint node only (0889, 2005, 2041)', async () => {
  await openPipeline(pOpts);
  await selectNode('Step1');
  await expect('the Entrypoint node has a Trigger field', await triggerBox().isVisible(), 'Trigger combobox');
  const sel = await triggerBox().innerText();
  await expect('the default trigger is Chat Message', /Chat Message/.test(sel), sel);
  const opts = await dropdownOptions();
  await shot('1-options');
  await expect('the dropdown offers Chat Message only (dev; Schedules and Webhooks are separate)',
    opts.length === 1 && /Chat Message/.test(opts[0]), opts, { defect: 'D4' });
  await page.keyboard.press('Escape'); await wait(500);
  await selectNode('Step2');
  await expect('a non-Entrypoint node has no Trigger field', (await pageText(/^Trigger$/)) === 0, 'Step2 panel');
  await expect('Information shows "Trigger: Chat Message"', /Chat Message/.test(await infoTrigger()), await infoTrigger(), { defect: 'D2' });
});

await step(2, 'Trigger field on the node card (0888)', async () => {
  await selectNode('Step1');
  const lbl = page.getByText('Trigger', { exact: true }).first();
  await expect('the Trigger field has an info icon', (await lbl.locator('xpath=../..').locator('svg').count()) > 0,
    'icons next to the Trigger label');
  await expect('a banner under Trigger points to Schedules and Webhooks (dev)', (await pageText(/Run this pipeline automatically/)) > 0,
    'banner text', { defect: 'D5' });
});

await step(3, 'Chat Message stays after changes and a new version (0866, 0887 step 2)', async () => {
  await expect('no extra trigger fields under Chat Message', (await pageText(/^(Schedule: [0-9*]|Webhook: \/api)/)) === 0, 'panel under Trigger');
  await page.getByRole('button', { name: 'Save As Version' }).click(); await wait(1000);
  await page.getByRole('dialog').getByRole('textbox').fill('v2');
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click(); await wait(4000);
  await selectNode('Step1');
  const sel = await triggerBox().innerText();
  await expect('the new version still shows Chat Message', /Chat Message/.test(sel), sel);
});

await step(4, 'Printer node on a pipeline with a Schedule trigger (0865)', async () => {
  await openPipeline(pPrint);
  await selectNode('Step1');
  const opts = await dropdownOptions();
  await page.keyboard.press('Escape'); await wait(400);
  if (!opts.some(o => /Schedule/.test(o))) { info('Schedule option not offered; step 4 cannot set a trigger', opts); return; }
  await chooseTrigger('Schedule', 'Apply');
  await saveAndWait();
  await page.getByRole('button', { name: 'Add node' }).click(); await wait(700);
  await page.getByRole('menuitem', { name: /Printer/ }).click(); await wait(1500);
  await saveAndWait();
  await shot('4-after-printer');
  await expect('the editor warns that scheduled runs cannot answer at a person-input step',
    (await pageText(/can't answer|cannot answer|human-input|asks a person/i)) > 0, (await bodyText()).slice(0, 200), { defect: 'D1' });
  await page.reload(); await wait(5000);
  await selectNode('Step1');
  const after = await triggerBox().innerText();
  await expect('after reload the dropdown still names a trigger (not "None")', !/None/i.test(after) && after.trim().length > 0, after, { defect: 'D1' });
});

await step(5, 'Edits keep a Webhook trigger (0867, 0868)', async () => {
  await openPipeline(pHook);
  await selectNode('Step1');
  const opts = await dropdownOptions();
  await page.keyboard.press('Escape'); await wait(400);
  if (!opts.some(o => /Webhook/.test(o))) { info('Webhook option not offered; step 5 cannot set a trigger', opts); return; }
  await chooseTrigger('Webhook', 'Done');
  await saveAndWait();
  await expect('Information shows the Webhook trigger after Save', /Webhook/.test(await infoTrigger()), await infoTrigger());
  await renameNode('Step2', 'Step2b');
  await saveAndWait();
  await renameNode('Step1', 'EntryA');
  await saveAndWait();
  await page.getByRole('button', { name: 'Add node' }).click(); await wait(700);
  await page.getByRole('menuitem', { name: /^LLM/ }).click(); await wait(1500);
  await saveAndWait();
  await page.reload(); await wait(5000);
  await shot('5-after-edits');
  await expect('the Webhook trigger survives non-entry edit, entry rename, a new LLM node and reload', /Webhook/.test(await infoTrigger()), await infoTrigger());
});

await step(6, 'Save as new version resets Schedule (0876)', async () => {
  await openPipeline(pOpts);
  await selectNode('Step1');
  const opts = await dropdownOptions();
  await page.keyboard.press('Escape'); await wait(400);
  if (!opts.some(o => /Schedule/.test(o))) { info('Schedule option not offered; step 6 skipped', opts); return; }
  await chooseTrigger('Schedule', 'Apply');
  await saveAndWait();
  await page.getByRole('button', { name: 'Save As Version' }).click(); await wait(1000);
  await page.getByRole('dialog').getByRole('textbox').fill('v3');
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click(); await wait(4000);
  await selectNode('Step1');
  const sel = await triggerBox().innerText();
  await expect('the new version starts at Chat Message', /Chat Message/.test(sel), sel);
  await expect('the new version carries no schedule row', (await pageText(/^Schedule: [0-9*]/)) === 0, 'rows under Trigger');
});

await step(7, 'Switch Schedule to Chat Message clears the rows (0877)', async () => {
  await openPipeline(pSwitch);
  await selectNode('Step1');
  const opts = await dropdownOptions();
  await page.keyboard.press('Escape'); await wait(400);
  if (!opts.some(o => /Schedule/.test(o))) { info('Schedule option not offered; step 7 skipped', opts); return; }
  await chooseTrigger('Schedule', 'Apply');
  await expect('the Schedule row appears', (await pageText(/^Schedule: [0-9*]/)) > 0, 'row under Trigger');
  await chooseTrigger('Chat Message');
  await expect('switching back to Chat Message clears the Schedule row', (await pageText(/^Schedule: [0-9*]/)) === 0, 'rows under Trigger');
});

await step(8, 'A pipeline that was never edited shows its trigger (0871)', async () => {
  await openPipeline(pPlain);
  await expect('Information shows "Trigger: Chat Message"', /Chat Message/.test(await infoTrigger()), await infoTrigger(), { defect: 'D2' });
});

await step(9, 'Webhook settings, YAML exclusion (0875, 0882)', async () => {
  await openPipeline(pHook);
  await page.getByRole('button', { name: 'YAML' }).click(); await wait(1500);
  const y = await bodyText();
  await expect('the YAML has no trigger, webhook, secret or cron fields', !/webhook|trigger|secret|cron/i.test(y.slice(y.indexOf('state:'))), 'yaml');
  await page.getByRole('button', { name: 'Flow' }).click(); await wait(800);
  await selectNode('EntryA');
  const row = page.getByText(/^Webhook:/).first();
  if (!(await row.count())) { info('no Webhook row on EntryA; step 9 modal skipped', await bodyText().then(t => t.slice(0, 200))); return; }
  await page.locator('button:has(svg[data-testid=LinkIcon])').first().click().catch(() => {});
  await wait(1000);
  const dlg = page.getByRole('dialog');
  if (!(await dlg.count())) { info('webhook modal did not open', 'step 9'); return; }
  await dlg.getByRole('combobox').first().click(); await wait(400);
  await page.getByRole('option', { name: /GitHub/ }).click(); await wait(1000);
  const t = await dlg.innerText();
  await shot('9-github-curl');
  await expect('the GitHub example curl uses X-Hub-Signature-256', /X-Hub-Signature-256/i.test(t), t.split('Example Request')[1]?.slice(0, 200), { defect: 'D3' });
  await dlg.getByRole('button', { name: 'Cancel' }).click();
});
