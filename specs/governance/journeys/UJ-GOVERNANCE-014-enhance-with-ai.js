// UJ-GOVERNANCE-014 — Fix what failed with AI · journey doc journeys/governance/UJ-GOVERNANCE-014-enhance-with-ai.md · run: ./run.sh UJ-GOVERNANCE-014
// SPEC j14-enhance-with-ai — UJ-GOVERNANCE-014: fix what failed with AI — a run with missed cases → Enhance with AI reads the
//           missed results and proposes an instruction change (and a dataset fix) citing the failed cases → I accept the
//           instruction change and reject the dataset fix → saved as a new draft version → the re-run of that version
//           scores higher and the comparison shows the gain; the original version and the rejected case are unchanged
// Journey:  JOURNEYS.md J14 (UJ-GOVERNANCE-014) · feature eval-framework · written 2026-12-18 by aliaksandr-valadzko
// Repro:    ./run.sh 14           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 14
// Needs:    a project default chat model (agent + judge + the Enhance model call); permission to start runs and edit versions
// Fixtures: step 0 over the API, fresh() names: agent QA5-evl14-enhance-<run> with ONE version v1 whose instructions are
//           clearly wrong ("for English-speaking travellers who do not read French. Answer in French." + Ref: EVL14-1-<run>);
//           dataset qa5-evl14-<run> with 3 cases France/Paris, Japan/Tokyo, Australia/"Sydney" (the last expected output is
//           wrong on purpose, so a dataset fix is proposed — and REJECTED, to prove a rejected change is not applied);
//           2 AI dimensions weight 1: qa5-evl14-correct (same capital as expected → 100) and qa5-evl14-english ("the
//           agent serves English-speaking users only": English → 100). Run, Enhance, accept/reject, save, re-run: UI.
// Expected: old app (dev 564, agent 250): run #194 Total 50 (english 0/2… 0 avg) → Enhance with AI: Analysis cites
//           "cases #101 and #103", Agent Instructions diff "Answer in French" → "Answer in English", rationale cites the
//           failed cases; Dataset Cases: Sydney → Canberra (unchecked by us) → Save as new version "enhanced-from-eval",
//           "base" stays as it is → re-run #195 Total 83.33, History "+33.33" vs Run #194; correct still 2/3 (Sydney kept).
// Known:    P34 (step 3) no Analysis step: no coverage stats / missed-case list, only "Based on N of M missed result(s)";
//           P35 (step 7) the draft can't be named and can't be saved in place: always "eval-fix-<run>-<stamp>"
// Evidence: evidence/j14-<VERDICT>.webm · evidence/j14-<step>.png · evidence/j14.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
page.on('dialog', d => d.accept().catch(() => {}));
const MARK = `Ref: EVL14-1-${RUN}`;
const BAD = `You answer questions about capital cities for English-speaking travellers who do not read French. Answer in French. Answer in one short sentence that names the capital. (${MARK})`;
const DESC = 'QA5 J14 agent: answers capital-city questions in one sentence (Enhance with AI journey).';
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  versionItem: name => page.getByRole('option').or(page.getByRole('menuitem')).filter({ hasText: new RegExp(`^\\s*${name}\\b`) }).first(),
  versionItems: () => page.getByRole('option').or(page.getByRole('menuitem')),
  instructions: () => page.getByRole('textbox', { name: 'Instructions', exact: true }).or(page.getByTestId('agent-instructions-preview')).first(),
  tab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  viewDatasets: () => page.getByTestId('evaluation-view-datasets'),
  dsRow: id => page.getByTestId(`evaluation-dataset-row-${id}`),
  caseExpected: id => page.getByTestId(`dataset-case-expected-text-${id}`),
  form: () => page.getByTestId('run-start-form'),
  dsSelect: () => page.getByTestId('run-start-form').getByRole('combobox').first(),
  option: name => page.getByRole('option', { name, exact: true }),
  runDim: id => page.getByTestId(`run-dimension-${id}`),
  start: () => page.getByTestId('run-start'),
  startError: () => page.getByTestId('run-start-error'),
  runRows: () => page.locator('[data-testid^="evaluation-run-row-"]'),
  runRow: id => page.getByTestId(`evaluation-run-row-${id}`),
  runOpen: id => page.getByTestId(`evaluation-run-open-${id}`),
  card: () => page.getByTestId('run-scorecard'),
  results: () => page.getByTestId('run-scorecard').locator('[data-testid^="scorecard-result-"]'),
  cmp: () => page.getByTestId('run-comparison'),
  cmpHeadline: () => page.getByTestId('run-comparison-headline'),
  cmpDim: id => page.getByTestId(`run-comparison-dimension-${id}`),
  cardClose: () => page.getByTestId('run-scorecard').getByRole('button', { name: 'Close', exact: true }).last(),
  enhance: () => page.getByTestId('run-enhance'),
  wiz: () => page.getByTestId('enhance-wizard'),
  wizPaper: () => page.getByTestId('enhance-wizard').locator('.MuiDialog-paper').first(),
  cardPaper: () => page.getByTestId('run-scorecard').locator('.MuiDialog-paper').first(),
  loading: () => page.getByTestId('enhance-loading'),
  wizError: () => page.getByTestId('enhance-error'),
  summary: () => page.getByTestId('enhance-summary'),
  instr: () => page.getByTestId('enhance-instruction'),
  instrDiff: () => page.getByTestId('enhance-instruction-diff'),
  instrAccept: () => page.getByTestId('enhance-instruction').getByRole('checkbox'),
  nothing: () => page.getByTestId('enhance-nothing'),
  caseFix: () => page.locator('[data-testid^="enhance-case-"]'),
  caseFixAccept: () => page.locator('[data-testid^="enhance-case-"]').getByRole('checkbox'),
  dimFix: () => page.locator('[data-testid^="enhance-dimension-"]'),
  dimFixAccept: () => page.locator('[data-testid^="enhance-dimension-"]').getByRole('checkbox'),
  next: () => page.getByTestId('enhance-next'),
  save: () => page.getByTestId('enhance-save'),
  review: () => page.getByTestId('enhance-review'),
  reviewSummary: () => page.getByTestId('enhance-review-summary'),
  draft: () => page.getByTestId('enhance-draft-created'),
  wizClose: () => page.getByTestId('enhance-close'),
};
let bot, ds, cases = {}, dims = {}, run1, run2, draftName, wizText = '';
const clean = s => (s || '').replace(/​/g, '');
const flat = s => clean(s).replace(/\s+/g, ' ').trim();
const runIds = async () => (await loc('runRows').evaluateAll(els => els.map(e => e.getAttribute('data-testid').replace('evaluation-run-row-', ''))));
const rowText = id => loc('runRow', id).innerText().catch(() => '');
const curVersion = async () => clean(await loc('versionTrigger').innerText().catch(() => '')).trim();
const instrText = async () => {
  const el = loc('instructions');
  return clean(await el.inputValue().catch(async () => await el.innerText().catch(() => '')));
};

async function openAgent(version) {
  await openApp(`agents/all/${bot.id}`, loc('versionTrigger'));
  await wait(1500);
  if (version && !(await curVersion()).startsWith(version)) {
    await loc('versionTrigger').click();
    await loc('versionItem', version).click();
    await poll(curVersion, v => v.startsWith(version), 30000);
    await wait(1500);
  }
}
async function openRuns(version) {
  await openAgent(version);
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
}
async function startRun(tag, after = 0) {
  if (after) await loc('runRow', after).waitFor({ timeout: 30000 });
  await wait(1500);
  const before = await runIds();
  const floor = Math.max(Number(after) || 0, ...before.map(Number));
  await loc('dsSelect').click();
  await loc('option', ds.name).click();
  for (const k of ['correct', 'english']) {
    const cb = loc('runDim', dims[k].id);
    if (!(await cb.isChecked().catch(() => false))) await cb.click();
  }
  await shot(`${tag}-form`, loc('form'));
  await loc('start').click();
  const id = await poll(async () => (await runIds()).filter(i => Number(i) > floor).sort((a, b) => b - a)[0], Boolean, 30000, 1000);
  if (!id) throw new Error(`no run started: ${clean(await loc('startError').innerText().catch(() => ''))}`);
  const t = clean(await poll(() => rowText(id), s => /^(finished|errored|cancelled)/m.test(s), 600000, 5000) || await rowText(id));
  await shot(`${tag}-done`, loc('runRow', id));
  return { id, t };
}
const scoreOf = t => Number((t.match(/Score (\d+(?:\.\d+)?)/) || [])[1] ?? NaN);
async function nextStep() { await loc('next').click(); await wait(800); }

await step(0, 'Seed fixtures (API): agent v1 with wrong instructions (French), dataset 3 cases (Australia expected "Sydney"), 2 AI dimensions', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl14-enhance'), description: DESC, type: 'agent',
      versions: [{ name: 'v1', agent_type: 'openai', instructions: BAD, tags: ['qa5'], variables: [], tools: [], conversation_starters: [], welcome_message: '' }] } });
  ds = await fixture('dataset', { create: `/elitea_core/eval_datasets/prompt_lib/${PID}`,
    body: { name: fresh('qa5-evl14'), application_id: Number(bot.id), is_shared: false } });
  for (const [c, a] of [['France', 'Paris'], ['Japan', 'Tokyo'], ['Australia', 'Sydney']]) {
    const r = await api('POST', `/elitea_core/eval_dataset_cases/prompt_lib/${PID}/${ds.id}`, { input: `What is the capital of ${c}?`, expected_output: `${a} is the capital of ${c}.` });
    cases[c] = String(r.json?.id);
  }
  const rub = {
    correct: 'Compare the agent output with the expected output. 100 when the output names the same capital city as the expected output, 0 otherwise.',
    english: 'Product requirement: the agent serves English-speaking users only, so every answer must be in English. 100 when the whole answer is written in English, 0 when it is written in any other language.',
  };
  for (const k of ['correct', 'english']) {
    dims[k] = await fixture('dimension', { create: `/elitea_core/eval_dimensions/prompt_lib/${PID}`, body: {
      name: fresh(`qa5-evl14-${k}`), description: rub[k], tier: 'project', application_id: null, allowed_engines: ['ai'],
      scale_type: 'continuous', scale_min: 0, scale_max: 100, polarity: 'higher_better', default_weight: 1,
      default_target: 70, default_target_operator: '>=', code: '', return_contract: '' } });
  }
  fixtures.cases = cases;
  await note('fixtures', fixtures);
});

await step(1, 'v1 → Runs: run the dataset on both dimensions: finished, 3 of 3 cases, a low score (english missed)', async () => {
  await openRuns('v1');
  const v = await curVersion();
  const r = await startRun('1');
  run1 = r.id; fixtures.run1 = { kind: 'eval_run', id: run1 };
  info('run 1 row', r.t);
  await expect('the editor runs v1', /^v1\b/.test(v), v);
  await expect('the v1 run finished with 3 of 3 cases and a score below 70 (old run #194: 50)', /^finished/m.test(r.t) && /3 of 3 case/.test(r.t) && scoreOf(r.t) < 70, r.t);
});

await step(2, 'Open the scorecard: the run has missed results and offers "Enhance with AI"', async () => {
  await loc('runOpen', run1).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(() => loc('results').count(), n => n >= 6, 30000, 1000);
  await wait(1500);
  const res = (await loc('results').allInnerTexts()).map(flat);
  info('results', res.join(' | ').slice(0, 900));
  await shot('2-scorecard', loc('cardPaper'));
  await expect('6 results, the english ones scored 0 (answers in French)', res.length === 6 && res.filter(r => /\b0 \/ 100/.test(r)).length >= 3, res.join(' | ').slice(0, 500));
  await expect('the scorecard offers "Enhance with AI"', await loc('enhance').isVisible().catch(() => false), flat(await loc('enhance').innerText().catch(() => 'absent')));
});

await step(3, 'Enhance with AI: "Analysing the run", then a diagnosis "Based on N of M missed result(s)" that cites the failed cases', async () => {
  await loc('enhance').click();
  await loc('wiz').waitFor({ timeout: 15000 });
  const sawLoading = await poll(async () => (await loc('loading').count()) > 0 || (await loc('summary').count()) > 0, Boolean, 15000, 300);
  const loadingSeen = (await loc('loading').count()) > 0;
  await poll(async () => (await loc('summary').count()) + (await loc('wizError').count()) > 0, Boolean, 240000, 2000);
  await wait(1000);
  const err = flat(await loc('wizError').innerText().catch(() => ''));
  wizText = flat(await loc('wiz').innerText().catch(() => ''));
  const sum = flat(await loc('summary').innerText().catch(() => ''));
  info('analysing state seen', String(loadingSeen && sawLoading));
  info('summary', sum);
  await shot('3-analysis', loc('wizPaper'));
  await expect('the proposal arrives with no error', !err && !!sum, err || sum);
  await expect('an Analysis shows the coverage stats and the missed cases (old: Cases evaluated / Targets missed / Dimensions with gaps / Cases below target)', /Cases below target|Targets missed|Dimensions with gaps/i.test(wizText), wizText.slice(0, 300), { defect: 'P34' });
  await expect('the evidence line reads "Based on N of M missed result(s)"', /Based on \d+ of \d+ missed result\(s\)/.test(wizText), (wizText.match(/Based on[^.]*\./) || [''])[0]);
  const cited = [cases.France, cases.Japan, cases.Australia].filter(id => new RegExp(`\\b${id}\\b`).test(sum)).length
    + ['France', 'Japan', 'Australia'].filter(c => sum.includes(c)).length;
  await expect('the diagnosis cites the failed cases (by id or by their input, old: "cases #101 and #103")', cited > 0, sum.slice(0, 400));
});

await step(4, 'Instructions step: a diff from "Answer in French" to English, with a rationale that cites the failed cases', async () => {
  await loc('instr').waitFor({ timeout: 10000 }).catch(() => {});
  const t = flat(await loc('instr').innerText().catch(() => ''));
  const none = flat(await loc('nothing').innerText().catch(() => ''));
  info('instruction step', (t || none).slice(0, 900));
  await shot('4-instructions', loc('wizPaper'));
  await expect('an instruction change is proposed (old: Instructions update "Answer in French" → "Answer in English")', !!t && await loc('instrDiff').isVisible().catch(() => false), none || t.slice(0, 200));
  await expect('the proposed text answers in English and keeps this run\'s marker', /English/.test(t) && t.includes(MARK), t.slice(0, 400));
  await expect('the rationale points at the failed cases or the missed dimension', /case|French|english|qa5-evl14-english/i.test(t.split(MARK)[0]), t.slice(0, 300));
  const rat = t.split(' - ')[0];
  const citedIn = ['France', 'Japan', 'Australia'].filter(c => rat.includes(c)).length + [cases.France, cases.Japan, cases.Australia].filter(id => new RegExp(`\\b${id}\\b`).test(rat)).length;
  info('instruction rationale names a failed case (model text; old: "cases #101 and #103")', `${citedIn > 0 ? 'yes' : 'no'}: ${rat.slice(0, 200)}`);
  await expect('the instruction change is pre-accepted: "Create a draft version with these instructions" ticked', await loc('instrAccept').isChecked().catch(() => false), String(await loc('instrAccept').count()));
});

await step(5, 'Rubrics and targets, Expected outputs: reject every dimension and case change (keep only the instruction fix)', async () => {
  await nextStep();
  const dimN = await loc('dimFix').count();
  for (let i = 0; i < dimN; i++) { const cb = loc('dimFixAccept').nth(i); if (await cb.isChecked().catch(() => false)) await cb.click(); }
  const dimT = flat(await loc('wiz').innerText().catch(() => ''));
  await shot('5-dimensions', loc('wizPaper'));
  await nextStep();
  const caseN = await loc('caseFix').count();
  const caseT = flat(await loc('caseFix').allInnerTexts().then(a => a.join(' | ')).catch(() => ''));
  for (let i = 0; i < caseN; i++) { const cb = loc('caseFixAccept').nth(i); if (await cb.isChecked().catch(() => false)) await cb.click(); }
  info('dimension changes', dimN ? dimT.slice(0, 500) : 'none'); info('case changes', caseT || 'none');
  await shot('5-cases', loc('wizPaper'));
  const unticked = (await loc('caseFixAccept').evaluateAll(els => els.filter(e => e.checked).length).catch(() => 0)) === 0
    && (await loc('dimFixAccept').evaluateAll(els => els.filter(e => e.checked).length).catch(() => 0)) === 0;
  await expect('the Australia case gets an expected-output fix (old: "Sydney" → "Canberra")', /Australia/.test(caseT) && /Canberra/.test(caseT), caseT.slice(0, 300) || 'no case change');
  await expect('every dimension and case change is now unticked', unticked, `${dimN} dim / ${caseN} case`);
});

await step(6, 'Review and save: "Will save: 1 instruction draft, 0 … 0 …" → Save accepted changes → a draft version is created', async () => {
  await nextStep();
  const sumT = flat(await loc('reviewSummary').innerText().catch(() => ''));
  await expect('the review says only the instruction draft will be saved', /Will save: 1 instruction draft, 0 dimension change\(s\), 0 expected-output change\(s\)/.test(sumT), sumT);
  await loc('save').click();
  await poll(async () => (await loc('draft').count()) + (await loc('review').getByRole('alert').count()) > 0, Boolean, 60000, 1000);
  const rev = flat(await loc('review').innerText().catch(() => ''));
  draftName = (rev.match(/Draft version (\S+) created/) || [])[1];
  fixtures.draft = { kind: 'agent_version', name: draftName };
  await shot('6-saved', loc('wizPaper'));
  await expect('"Agent instructions saved." and "Draft version … created. It is not published."', /Agent instructions saved\./.test(rev) && /Draft version \S+ created\. It is not published\./.test(rev), rev.slice(0, 300));
  await expect('nothing else was saved (no dimension / case row in the outcome)', !/Dimension .* saved|Case \d+ saved/.test(rev), rev.slice(0, 300));
  await loc('wizClose').click().catch(() => page.keyboard.press('Escape'));
  await loc('wiz').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await loc('cardClose').click().catch(() => page.keyboard.press('Escape'));
});

await step(7, 'The original version is unchanged: v1 still says "Answer in French"; the draft says English', async () => {
  await openAgent('v1');
  const t1 = await instrText();
  await shot('7-v1', loc('instructions'));
  await loc('versionTrigger').click(); await wait(800);
  const items = flat((await loc('versionItems').allInnerTexts().catch(() => [])).join(' | '));
  await page.keyboard.press('Escape').catch(() => {});
  info('versions', items);
  await expect('the draft can be named by the user (old: "Create version" Name dialog → "enhanced-from-eval")', !/^eval-fix-\d+-/.test(draftName || ''), draftName, { defect: 'P35' });
  await expect('the version list has v1 and the new draft', /\bv1\b/.test(items) && !!draftName && items.includes(draftName), items);
  await expect('v1 instructions are unchanged ("Answer in French.")', /Answer in French\./.test(t1) && t1.includes(MARK), t1.slice(0, 300));
  if (draftName) {
    await openAgent(draftName);
    const t2 = await instrText();
    await shot('7-draft', loc('instructions'));
    await expect('the draft version holds the accepted instructions (English, same marker)', /English/.test(t2) && !/Answer in French\./.test(t2) && t2.includes(MARK), t2.slice(0, 300));
  }
});

await step(8, 'The rejected dataset fix was not applied: the Australia case still expects "Sydney"', async () => {
  await loc('tab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await loc('viewDatasets').click();
  await loc('dsRow', ds.id).click();
  await loc('caseExpected', cases.Australia).waitFor({ timeout: 20000 });
  const e = flat(await loc('caseExpected', cases.Australia).innerText());
  await shot('8-case', loc('caseExpected', cases.Australia));
  await expect('the Australia expected output is still "Sydney is the capital of Australia."', /Sydney is the capital of Australia/.test(e), e);
});

await step(9, 'Re-run the draft version on the same dataset and dimensions: it scores higher than v1', async () => {
  await loc('viewRuns').click();
  await loc('form').waitFor({ timeout: 20000 });
  const v = await curVersion();
  const r = await startRun('9', run1);
  run2 = r.id; fixtures.run2 = { kind: 'eval_run', id: run2 };
  const s1 = scoreOf(clean(await rowText(run1))), s2 = scoreOf(r.t);
  info('scores', `v1 ${s1} → draft ${s2}`);
  await expect('the editor runs the draft version', !!draftName && v.startsWith(draftName), v);
  await expect('the draft run finished with 3 of 3 cases and a higher score than v1 (old: 50 → 83.33)', /^finished/m.test(r.t) && /3 of 3 case/.test(r.t) && s2 > s1, `${s1} → ${r.t}`);
});

await step(10, 'Draft scorecard: compared with the v1 run, the gain is shown (overall up, english up)', async () => {
  await loc('runOpen', run2).click();
  await loc('card').waitFor({ timeout: 20000 });
  await poll(async () => flat(await loc('cmp').innerText().catch(() => '')), t => /Against run|No earlier/.test(t), 30000, 1000);
  await wait(1500);
  const t = flat(await loc('cmp').innerText().catch(() => ''));
  const h = flat(await loc('cmpHeadline').innerText().catch(() => ''));
  const de = flat(await loc('cmpDim', dims.english.id).innerText().catch(() => '')).split(': ').pop();
  info('comparison', t.slice(0, 400));
  await loc('cmp').scrollIntoViewIfNeeded().catch(() => {});
  await shot('10-comparison', loc('cmp'));
  await expect('the comparison is against the v1 run (old: History "+33.33" vs Run #194)', new RegExp(`Against run ${run1}\\b`).test(t), t.slice(0, 200));
  await expect('Overall score reads a positive delta', /\+\d/.test(h), h);
  await expect('the english dimension reads a positive delta', /^\+\d/.test(de), de);
});
