---
id: "UJ-GOVERNANCE-004"
title: "Score with the right engine"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J4"
spec: "specs/governance/journeys/UJ-GOVERNANCE-004-scoring-engines.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS (no human/code engine cases); docs `agent-evaluation.mdx:265-305, 527-541`"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-004 — Score with the right engine

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Score with the right engine — on one run an AI-judge dimension, a Python code dimension and a human score; the human score is attributed and changes the headline |
| Old app path | Agent → Evaluation → suite: Dimensions AI / Code / Human → Evaluate → Results → case → Human card **Evaluate** (Score, Comment) → Save; **Edit evaluation** to re-score |
| Old TMS / auto cases | none in TMS (no human/code engine cases); docs `agent-evaluation.mdx:265-305, 527-541` |
| NG app equivalent | Agent → Evaluation tab → Library (engine tags) → Runs → `run-start` → `run-scorecard` → `HumanScoreCell` (Score / Note / Save score, `human-score-latest`); code engine **not served** (P1): left out of Score against, scorecard "Not served by this release:" |
| Spec | [`UJ-GOVERNANCE-004-scoring-engines.js`](../../specs/governance/journeys/UJ-GOVERNANCE-004-scoring-engines.js) · `./run.sh UJ-GOVERNANCE-004` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-004 evidence](../../evidence/governance/UJ-GOVERNANCE-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Scope (user decision 2026-12-18): the NG code engine is a KNOWN defect (P1). The spec asserts the code dimension offered and scored, tagged `P1`, and separately checks that NG names the gap ("Not served by this release").

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent (English + `Ref: EVL4-1` marker), dataset 2 cases (France/Japan), 3 dimensions 0–100 target ≥70: judge (AI), code (Python: 100 when the output carries the marker), human (`Ref: EVL4-3` guidance); old also a suite with the 3 bindings | agent 246, dataset 47 (cases 92/93), dims 43/44/45, suite 34 (bindings 108–110) (`work/J4/seed_old.out`) | fixtures exist | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-0.png) |
| 1 | Library: the 3 dimensions with engines | suite Dimensions: rows tagged AI / Code ("evaluated using Python validation logic") / Human ("requires manual review") ([j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-1.png)) | tags AI / Code / Human | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-1.png) |
| 2 | Runs: pick the dataset; Score against | the suite already binds all three; Evaluate enabled ([j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-1.png)) | judge, code and human offered (P1: code-only dimension silently left out) | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-2.png) |
| 3 | Tick → Run evaluation | Evaluate → Results – Run #184 ([j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-2.png)) | run row "… of 2 case(s)" | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-3.png) |
| 4 | Wait for completion | finished, Cases 2 ([j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-2.png)) | finished · 2 of 2 case(s) | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-4.png) |
| 5 | Scorecard: judge scored, human pending | AI "Score: 100 \| Met" ×2; Human card **Evaluate**; "Evaluation required: 1" per case; Total 100 ([j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-3.png)) | 2 × 100 / 100; 2 × "Waiting for a human score" with Score/Note/Save score; Overall 100 / 100 | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-5.png) |
| 6 | Code dimension | Code "Score: 100 \| Met" ×2, Dimension table Code 100 ≥70 2/2 ([j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-2.png)) | code scored (P1: not scored; the scorecard names the gap "Not served by this release: … no code sandbox in elitea-main") | [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-6.png), [j4-6-not-served.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-6-not-served.png) |
| 7 | Human score 10 + note on case 1 | Evaluate dialog: Input / Actual / Expected, Score\* + slider, Comment → Save → "Score: 10 \| Missed" + "Ref: EVL4-5 too terse" ([j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-4.png), [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-5.png)); no reviewer/time in the UI | "Scored 10 by reviewer <id>: Ref: EVL4-5-<run> …" | [j4-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-7.png) |
| 8 | Headline recomputed | Total 100 → **85** (= mean of case 70 and case 100), Missed 1, "1 result still need a score" ([j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-5.png)) | headline drops and equals the mean of the shown scores (100, 100, 10 → 70) | [j4-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-8.png) |
| 9 | Re-score 40 | Edit evaluation → 40 + "Ref: EVL4-6 re-scored" → "Score: 40 \| Missed", Total **90**; API keeps both rows, newest `is_latest` ([j4-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-7.png), [j4-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j4-8.png)) | "Scored 40 by reviewer …", 40 / 100 replaces 10 / 100, headline rises to the new mean (80) | [j4-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-9.png) |

Docs vs observed: the plan says the human score is "audited (who, when)". The old UI shows only the score and the comment; who and when live in the API (`eval_human_scores`: reviewer_id, created_at, append-only with `is_latest`). NG shows *who* as "by reviewer <numeric user id>" and no time. Neither app shows *when*, so the check is "attributed", and *when* is an info line. Old docs: Human = "the platform marks cases as pending until someone reviews them" — observed ("Evaluation required: 1"). The headlines are aggregated differently: dev averages each case first and then the cases (85), NG averages the flat list of ok results (70). This is the same family as P13 (headline formula), and the comparison is confounded by the missing code results, so it is recorded as info, not a new row.
⚠ new app: code-only dimensions are filtered out of the run form on purpose, with no reason shown (`apps/elitea-web/src/features/agent-evaluation/ui/EvaluationRunsView.tsx:91-99`, "Offering a `code` one would produce a 501"). The server refuses them with a 501 (`services/elitea-main/internal/api/v2/evaluation/run_handler.go:229-234`), and a code binding would be `skipped` (`orchestrator.go:759-770`). The scorecard always lists the gap (`run_handler.go:337-342`).

Control run for J4: the same run proves that the judge and the human engines work (2 × 100 from the judge, the human 10 → 40 moves the headline 100 → 70 → 80). So the code result is missing because of the engine, not because the run failed. For P1 the control is the code: there is no other UI path to bind a code dimension. Attempt 2 (run 12181621) had one judge call fail with "gateway responded with status 500". The scorecard showed it as "Not scored (error)" and left it out of the headline (100 → 55 with one judge result). That is a model-gateway flake, not repeated in attempt 3.

New-app fixtures J4 (run 12181626, project 15): agent `QA5-eval-capitals4-12181626` 49 (version 54), dataset `qa5-evl4-capitals-12181626` 13 (cases 25/26), dimensions judge 20 / code 21 / human 22, run 35. Earlier attempts: 12181618 (agent 47, dataset 11, dims 14–16, no run), 12181621 (agent 48, dataset 12, dims 17–19, run 34). Markers `Ref: EVL4-1-<run>`, `EVL4-3`, `EVL4-5-<run>`, `EVL4-6-<run>`.
Old-app fixtures J4 (dev 564): agent `QA5-eval-capitals4-12181608` 246 (version 295), dataset `qa5-evl4-capitals-12181608` 47 (cases 92/93), dimensions `qa5-evl4-judge/code/human-12181608` 43/44/45, suite `qa5-evl4-suite-12181608` 34 (bindings 108–110), run #184 (85 → 90; human scores 17–19 on case 92). Markers `Ref: EVL4-1/3/4/5/6`.
