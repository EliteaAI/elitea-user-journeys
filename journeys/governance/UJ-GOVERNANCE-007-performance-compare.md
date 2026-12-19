---
id: "UJ-GOVERNANCE-007"
title: "Know if the new version is slower or costlier, without noise"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J7"
spec: "specs/governance/journeys/UJ-GOVERNANCE-007-performance-compare.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "SMOKE-PRF-01 (PRF1 base→verbose), SMOKE-PRF-02 (PRF2 base→slow); stage doc `Performance.md`; no TMS dir for performance"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-007 — Know if the new version is slower or costlier, without noise

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Know if the new version is slower or costlier, without noise — base vs a version that calls a slow tool on the same dataset: latency p50/p95 Worse, final answer within noise, tokens/cost/tool calls Better/Worse with no noise band, a "Slower than reference" badge, quality score apart from speed |
| Old app path | **stage2.elitea.ai 121**: Agent → ⋯ → Evaluate (Beta) → suite `PRF2 · performance` → Version base / slow → Evaluate → Results History → run → **Performance vs Run #N (previous run on this dataset)** |
| Old TMS / auto cases | SMOKE-PRF-01 (PRF1 base→verbose), SMOKE-PRF-02 (PRF2 base→slow); stage doc `Performance.md`; no TMS dir for performance |
| NG app equivalent | Agent → version selector → Evaluation tab → Runs → **Run limits** "Agent run" → `run-start` → `run-scorecard` → `run-efficiency` + `run-comparison` ("Compared with the previous run": Overall score, Latency p50, Cost per case deltas only) |
| Spec | [`UJ-GOVERNANCE-007-performance-compare.js`](../../specs/governance/journeys/UJ-GOVERNANCE-007-performance-compare.js) · `./run.sh UJ-GOVERNANCE-007` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-007 evidence](../../evidence/governance/UJ-GOVERNANCE-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (user decision: reuse the PRF fixtures, `evaluation/7261_performance_agents/deployed_stage2_121.json`). As the doc says, suites 15/16 last ran verbose/slow (runs 116/118), so a base run went first. 4 new stage runs, no new fixtures: #123 PRF1 base, #124 PRF2 base, #125 PRF1 verbose, #126 PRF2 slow. NG mirrors SMOKE-PRF-02 (the slow tool), with 3 cases instead of 6 and an AI judge (NG has no code-only latency dimension), so the quality score has something to report.

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: OpenAPI toolkits JSONPlaceholder (getPost/getUser) and Postman Echo delay (waitSeconds); agent with versions `base` (getPost → getUser → answer, `Ref: EVL7-1`) and `slow` (+ waitSeconds(10) before answering, `Ref: EVL7-2`); dataset with 3 "Who wrote post N?" cases; AI judge | existing PRF2SkilledFetcher 27 (versions base 29 / slow 30), suite `PRF2 · performance` 16, dataset 14 (6 cases), toolkits 15/16 | fixtures exist | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-0.png) |
| 1 | Run limits → "Agent run (tools, steps and trajectory)" → Save limits | old: no mode to pick (every run is an agent run) | limits saved, no error | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-1.png) |
| 2 | Version **base** → Runs: dataset + limits + judge → Run evaluation | Version base → Evaluate → run #124, 6/6, Settled | the editor shows `base`; run finished, 3 of 3 cases | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-2.png) |
| 3 | Base run scorecard | Efficiency "Latency p50 / p95 5.3 s / 5.9 s"; a first run on a dataset has no panel (doc) | Efficiency shows Latency p50 and p95; "No earlier scored run…" (first run on this dataset) | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-3.png) |
| 4 | Version **slow** → same dataset, limits, judge → Run evaluation | Version slow → Evaluate → run #126, 6/6, Settled | the editor shows `slow`; run finished, 3 of 3 cases | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-4.png) |
| 5 | Slow run scorecard → comparison header | "Performance vs Run #124 (previous run on this dataset)" · "Compared on 6 of 6 cases" ([j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j7-6.png)) | names the base run as reference; says "Compared on 3 of 3 cases" (**P25**) | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-5.png) |
| 6 | Latency p50 / p95 | p50 5.3 → 16.5 s "+210% · Worse", p95 5.9 → 16.7 s "+183% · Worse" | p50 change > +2 s **with a Worse verdict** (**P21**); a p95 row (**P22**) | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-6.png) |
| 7 | Final answer p50 | 1.2 → 1.3 s "+10% · Within noise" while latency is +11 s | a Final answer p50 row reading Within noise (**P23**) | [j7-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-7.png) |
| 8 | Tokens, cost, tool calls; noise note | tokens +50% Worse, cost +38% Worse, tool calls 18 → 24 +33% Worse; "Latency changes within ±15% or 2 s count as noise." | Agent tokens and Tool calls rows reading Worse (**P22**); the noise-rule footer (**P21**) | [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-8.png) |
| 9 | Badge | "Slower than reference" next to the title | the badge is shown (**P24**) | [j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-9.png) |
| 10 | Quality score apart from speed | Total score / Met all targets / Missed / Errors cards above Efficiency and the panel ([j7-6-header.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j7-6-header.png); PRF suites have no judge, Total score "—") | the run's own score headline, and the score change kept apart from the latency change | [j7-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-10.png) |
| 11 | Slow case trajectory | `#7 LLM calls waitSeconds → #8 Tool waitSeconds ok 10.3 s → #9 LLM answer 1.3 s` ([j7-6-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j7-6-trajectory.png)) | a waitSeconds step of ~10 s after getUser | [j7-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-11.png) |

Docs vs observed: SMOKE-PRF-02 step 5 expects base-after-slow "Latency Better, Final answer Within noise, Tool calls 24 → 18 Better, no badge": observed exactly (#124). Step 7 values (≈7 → 18 s, ≈8 → 19 s, ≈2 → 1.6 s, 96k → 144k, $0.061 → $0.084, 18 → 24): observed 5.3 → 16.5 / 5.9 → 16.7 / 1.2 → 1.3 / 97.5k → 145.9k / $0.0612 → $0.0842 / 18 → 24, same verdicts. The title "Run #124" is plain text, not a link (doc: "The panel title links to the reference"; info). SMOKE-PRF-01 matches too (#125 vs #123).
⚠ new app: the comparison card ("Compared with the previous run") shows three bare deltas: **Overall score**, **Latency p50**, **Cost per case** (+ one line per dimension). No verdict word, no %, no noise band or note, no p95, final answer, tokens or tool-call rows, no badge, no "Compared on M of N". The reference is "the previous scored run of the same dataset, **same execution mode**" (old: any version, any mode). Tokens per case **fell** on the slow version (6,205 → 5,184, the model's own variance; gpt-5.6-terra, project default), so "costlier" can't be read from NG at all: cost reads "not priced" on demo (catalogue has no price for the model, info).

Control run for J7: the same pair of runs proves the data NG would need is recorded: Efficiency per run has p50 13.8 → 22.1 s and p95 17.7 → 41.8 s, tokens per case and tool calls per case, and the case trajectory shows `tool_call waitSeconds (10.5 s)` followed by a `model_call (254 ms)` — the final-answer step exists in the stored trajectory. So P21–P25 are gaps of the comparison card, not of the run. NG code: `apps/elitea-web/src/features/agent-evaluation/lib/runInsights.ts:102-145` (`RunComparison` = headline, dimensions, `p50Ms`, `costPerCase` deltas; `delta()` = plain subtraction, line 90), `ui/RunInsightCards.tsx:190-215` (three `Stat`s with `formatDelta`, `lib/insightsFormat.ts:31`: sign + value, no verdict), `api/evaluationInsightsApi.ts:60-77` (previous run = same dataset + agent + `execution_mode`, no case matching). No `final_answer`, `noise`, `slower than` or `Compared on` anywhere in `apps/elitea-web/src` or `services/elitea-main/internal` (grep, `main@83b580a1b`). Old: `GET eval_run_compare` returns `reference`, `diff.coverage`, `diff.metrics.*.verdict`, `diff.timeouts.newly_timed_out`, `diff.slower_than_reference` (stage doc §Reproduce without the UI).

New-app fixtures J7 (run 12181816, project 15): toolkits `qa5-evl7-jsonph-12181816` 22 / `qa5-evl7-delay-12181816` 23, agent `QA5-evl7-prf-12181816` 62 (versions base 70 / slow 71), dataset `qa5-evl7-12181816` 20 (cases 35–37), judge dimension 29, saved limits `qa5-evl7-agent-run-12181816`, runs 43 (base) and 44 (slow). Try 1 (12181809, FAIL: my spec picked the base run as the "new" run because the run list had not loaded yet; `evidence/attempts/`): toolkits 20/21, agent 61 (versions 68/69), dataset 19 (cases 32–34), dimension 28, runs 41/42. Probe agents 59/60 deleted. Markers `Ref: EVL7-1-<run>` (base), `Ref: EVL7-2-<run>` (slow).
Old-app fixtures J7 (stage2 121, existing): PRF1PlainResponder 26 / suite 15, PRF2SkilledFetcher 27 / suite 16; new runs #123 (PRF1 base), #124 (PRF2 base), #125 (PRF1 verbose), #126 (PRF2 slow). Suites 15/16 now last ran verbose/slow again (as the doc's 11-03 state).
