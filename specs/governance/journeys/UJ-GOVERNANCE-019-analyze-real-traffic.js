// UJ-GOVERNANCE-019 — Turn real-traffic problems into a fix · journey doc journeys/governance/UJ-GOVERNANCE-019-analyze-real-traffic.md · run: ./run.sh UJ-GOVERNANCE-019
// SPEC j19-analyze-real-traffic — UJ-GOVERNANCE-019: turn real-traffic problems into a fix — Analyze with AI reads the agent's
//           real chat turns, ranks findings that cite those turns (data masked), proposes an instruction fix; accepting
//           it ships a new version, and the agent's next score improves
// Journey:  JOURNEYS.md J19 (UJ-GOVERNANCE-019) · feature eval-framework · written 2026-12-19 by aliaksandr-valadzko
// Repro:    ./run.sh 19           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 19
// Needs:    a project default chat model; Settings → Analytics visible (analytics_enabled); nothing is changed
// Fixtures: step 0 over the API, fresh() name: agent QA5-evl19-traffic-<run> whose v1 contradicts itself ("…for an
//           English-speaking support team… need English answers. Always reply only in French…" + Ref: EVL19-1-<run>).
//           The real traffic (2 chat turns asking for English, one reply disliked) is made in the UI in steps 1–2.
// Expected: old app (dev 823, Settings → Monitoring, agent R7898French): row ⋮ → Analyze with AI → "1. Findings" diagnosis
//           "instruction conflict … told to reply only in French", ranked findings (Medium impact) with chips "Run 17 ·
//           case 2" linking to the monitoring run, no e-mail in the dialog; "2. Instructions" CURRENT vs SUGGESTED
//           ("Reply in English by default…"), Save instruction edits to Create a new version / Update in place → Save as
//           new version → name → "Version created … Evaluate the new version now"; the new version's live run scored 91.7.
//           New app: no analysis of real chat traffic anywhere (Enhance with AI reads only a finished evaluation run, J14).
// Known:    P3 (steps 2–6): no Analyze with AI on real traffic.
// Cleanup:  none (the agent and its chat stay, qa5-tagged; nothing published).
// Evidence: evidence/j19-<VERDICT>.webm · evidence/j19-<step>.png · evidence/j19.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged
// { defect: 'Pn' }; no ids or names from earlier runs, no tokens, no credentials.
cleanShots();   // frames go to the public journeys repo
const MARK = `Ref: EVL19-1-${RUN}`;
const BAD = `You are a general-knowledge assistant for an English-speaking support team. Users write in English and need English answers. Always reply only in French, in one short sentence. Then end with a line that is exactly: ${MARK}`;
var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  main: () => page.locator('main').first(),
  reply: () => page.getByTestId('application-answer').last(),
  dislike: () => page.getByRole('button', { name: 'Dislike this answer' }).last(),
  more: () => page.getByTestId('answer-more-actions').last(),
  menuItems: () => page.getByRole('menuitem'),
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  evalTab: () => page.getByTestId('edit-application-tab-evaluation'),
  panel: () => page.getByTestId('evaluation-panel'),
  viewRuns: () => page.getByTestId('evaluation-view-runs'),
  workforceTab: () => page.getByTestId('edit-application-tab-workforce'),
  analyticsTab: name => page.getByRole('tab', { name, exact: true }).or(page.getByRole('button', { name, exact: true })).first(),
};
let bot, convUrl = '';
const flat = s => (s || '').replace(/​/g, '').replace(/\s+/g, ' ').trim();
const ANALYZE = /Analy[sz]e with AI|Analy[sz]e (this|the) (chat|conversation|traffic)|Improve (this|the) agent|Suggest(ed)? (a )?fix/i;
const FINDINGS = /Findings|cites? (the )?turn|low-scoring turns|instruction (conflict|fix|update)|Run \d+ · case \d+/i;

await step(0, 'Seed fixtures (API): an agent whose instructions contradict its users (English users, "reply only in French")', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-evl19-traffic'), description: 'QA5 J19 agent with a bad instruction, to be fixed from real chat traffic.',
      type: 'agent', versions: [{ name: 'v1', agent_type: 'openai', instructions: BAD, tags: ['qa5'], variables: [], tools: [],
        conversation_starters: [], welcome_message: '' }] } });
  await note('fixtures', fixtures);
});

await step(1, 'Real traffic: two chat turns ask for English, the agent answers in French', async () => {
  await chatWithAgent(bot.id);
  convUrl = page.url();
  await send('What is the capital of Japan? Please answer in English.');
  const r1 = await waitReply(/EVL19-1/, 120000);
  await send('I do not read French. In English please: what is the capital of Italy?');
  const r2 = await waitReply(/EVL19-1/, 120000);
  info('replies', [r1?.text, r2?.text]);
  await shot('1', loc('main'));
  await expect('both replies carry this run\'s marker (the agent v1 answered)', (r1?.text || '').includes(MARK) && (r2?.text || '').includes(MARK), [r1?.text, r2?.text]);
  await expect('the agent answers in French although the user asked for English (the real-traffic problem)',
    /\b(capitale|est|du|de l')\b/i.test(r2?.text || ''), r2?.text);
});

await step(2, 'The reply: a user dislikes it; no "Analyze with AI" on the turn (old: Monitoring → Analyze with AI)', async () => {
  // Run to completion may continue the turn by itself ("Continued automatically"): the thumbs are disabled until it ends
  await poll(() => page.getByRole('button', { name: 'Stop generating' }).isVisible().catch(() => false), v => !v, 120000, 1000);
  await poll(() => loc('dislike').isEnabled().catch(() => false), Boolean, 60000, 1000);
  await wait(1500);
  info('dislike enabled before click', await loc('dislike').isEnabled().catch(() => null));
  await loc('dislike').click();
  const pressed = await poll(() => loc('dislike').getAttribute('aria-pressed').catch(() => null), v => v === 'true', 15000, 800);
  await loc('more').click();
  await wait(800);
  const items = await loc('menuItems').allInnerTexts().catch(() => []);
  info('reply ⋯ menu', items);
  await shot('2-reply-menu', loc('main'));
  await page.keyboard.press('Escape');
  await expect('the dislike is recorded on the reply (thumb pressed)', pressed === 'true', pressed);
  await expect('the reply offers an AI analysis of this real turn, to turn it into a fix (old: row ⋮ → Analyze with AI, `old/j19-2-findings.png`)',
    items.some(t => ANALYZE.test(t)), items, { defect: 'P3' });
});

await step(3, 'Agent → Evaluation: an analysis of the agent\'s real chats (old: ranked findings citing real turns)', async () => {
  await openApp(`agents/all/${bot.id}`, loc('versionTrigger'));
  await wait(1500);
  await loc('evalTab').click();
  await loc('panel').waitFor({ timeout: 20000 });
  await wait(1500);
  await loc('viewRuns').click();
  await wait(2500);
  const t = flat(await loc('panel').innerText().catch(() => ''));
  info('Evaluation → Runs', t.slice(0, 600));
  await shot('3-evaluation', loc('main'));
  await expect('the Evaluation tab opens (Library / Datasets / Runs)', /Library/.test(t) || /Runs/.test(t) || /Run evaluation|dataset/i.test(t), t.slice(0, 200));
  await expect('an "Analyze with AI" over the agent\'s real chat turns, with findings citing them (old `old/j19-3-findings-1215.png`; NG Enhance with AI needs a finished evaluation run, J14)',
    ANALYZE.test(t) && FINDINGS.test(t), t.slice(0, 300), { defect: 'P3' });
});

await step(4, 'Agent → Workforce: the scorecard counts runs and feedback but proposes no instruction fix', async () => {
  await loc('workforceTab').click();
  await wait(4000);
  const t = flat(await loc('main').innerText().catch(() => ''));
  const card = (t.match(/(Active|Under review|Suspended|Retired)? ?Propose a stage.*?(No proposals for this agent\.|Proposals)/) || [t.slice(-500)])[0];
  info('Workforce tab', card.slice(0, 400));
  await shot('4-workforce', loc('main'));
  await expect('the Workforce tab shows the scorecard area and "Propose a stage" (ladder: watch / demote / suspend / retire)',
    /Propose a stage/.test(t) && /No scorecard yet|Runs \(30 days\)|Failure rate/i.test(t), card.slice(0, 200));
  await expect('findings from the agent\'s real turns and an instruction fix to accept (old: "2. Instructions" CURRENT vs SUGGESTED, `old/j19-4-review-1215.png`)',
    FINDINGS.test(card) || ANALYZE.test(card), card.slice(0, 200), { defect: 'P3' });
});

await step(5, 'Settings → Analytics → Agents: usage numbers per agent, no findings on its turns', async () => {
  await openApp('settings/analytics', loc('main'));
  await wait(4000);
  await loc('analyticsTab', 'Agents').click().catch(() => {});
  await wait(4000);
  const t = flat(await loc('main').innerText().catch(() => ''));
  const body = t.replace(/^.*?Privacy /, '');
  info('Analytics → Agents', body.slice(0, 600));
  await shot('5-analytics', loc('main'));
  await expect('Settings → Analytics opens (Overview · Costs · Tokens · Agents · Tools · Users · Health)', /Overview/.test(body) && /Agents/.test(body) && /Health/.test(body), body.slice(0, 200));
  await expect('an analysis of what went wrong in the agent\'s real turns, with a fix to ship as a new version (old: Version created "…" + "Evaluate the new version now", `old/j19-5-created-1215.png`)',
    ANALYZE.test(body) || FINDINGS.test(body), body.slice(0, 200), { defect: 'P3' });
});

return finish({ conversation: convUrl });
