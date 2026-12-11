---
id: "UJ-AGENT-003"
title: "Prove quality: evaluate the agent and read the run's analytics"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J3"
spec: "specs/agent/journeys/UJ-AGENT-003-evaluate-analytics.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3642–3649"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-003 — Prove quality: evaluate the agent and read the run's analytics

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Prove quality: evaluate the agent and read the run's analytics — "Before I share my agent I run an evaluation against a dataset, see a verdict per case, and open that run's analytics" |
| Old app path | agent → Evaluation → Run → Results History → row menu → **Analytics** (Costs / Tokens / Tools / Health) |
| Old TMS / auto cases | ELITEA-3642–3649 |
| NG app equivalent | agent → **Evaluation** tab → Datasets / Runs → **Scorecard** with Consumption, Efficiency and comparison cards |
| Spec | [`UJ-AGENT-003-evaluate-analytics.js`](../../specs/agent/journeys/UJ-AGENT-003-evaluate-analytics.js) · `./run.sh UJ-AGENT-003` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-003 evidence](../../evidence/agent/UJ-AGENT-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"Before I share my agent I run an evaluation against a dataset, see a verdict per case, and open that
run's analytics to see what it cost and which tools it used."*

| Step | Action (UI) | Old app (docs/TMS, not observed) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-evalbot` (always answers `Ref: EVL-OK-<run>`), dataset `qa5-eval-ds` with 3 cases expecting that line, AI pass/fail dimension `qa5-marker` in the project library (+ an agent-only twin for D5) | – | the fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-0.png) |
| 1 | Open the agent → Evaluation tab → Datasets | dataset listed | `evaluation-dataset-row-{id}` shows the dataset with "3 case(s)" | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-1.png) |
| 2 | Runs → pick the dataset and `qa5-marker` → **Run evaluation** | the run starts and shows progress | a new run row with status and "… of 3 case(s)" | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-2.png) |
| 3 | Wait for completion | verdict and per-case score | "finished", "3 of 3 case(s)", "Score 100" | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-3.png) |
| 4 | Open the run (**Scorecard**) | Results History → row menu → **Analytics** (3642/3643) | `run-scorecard`: "Overall 100 / 100", 3 results "100 / 100" | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-4.png) |
| 5 | Read the insight cards | Analytics tabs Costs / Tokens / Tools / Health (3646) | **Consumption** with Agent / Judge / Total rows, **Efficiency** with Latency p50 / p95 | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-5.png) |
| 6 | Check the numbers are run-scoped (3643 step 5) | data only for this run | tokens > 0 and fit 3 short cases (< 100,000) | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-6.png) |
| 7 | Control: case 3 now expects `EVL-NOPE-9` → run again → open it | — | score below 100, 2 pass / 1 fail; **Compared with the previous run** names run 1 with a negative Overall change | [j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7.png) |

Decision (user, 2026-12-09): the missing Analytics page with its 4 tabs is a **parity difference**, not a defect.
Status: J3 confirmed as planned (user, 2026-12-09).

Docs vs observed: old app not walked. Code dimensions can't be used: the server skips the code engine ("no code sandbox",
`services/elitea-main/internal/api/v2/evaluation/orchestrator.go:759-770`), so the scorer is an AI pass/fail judge.
Fixtures (run `12092219`): agent 188 (version 200), dataset 8 (cases 20–22), dimensions 13 (project) and 14 (agent-only). Earlier: run `12091927` agent 168, dataset 7, dimensions 11/12; run `12091535` agent 94, dataset 4, dimensions 5/6.
