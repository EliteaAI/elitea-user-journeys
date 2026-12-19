---
id: "UJ-GOVERNANCE-016"
title: "Keep agents scored without remembering to"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J16"
spec: "specs/governance/journeys/UJ-GOVERNANCE-016-scheduled-reeval.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-5256 (cron tick), ELITEA-5262 (carried forward / new version re-queued); #7483 SMK-1 (no consent)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-016 — Keep agents scored without remembering to

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Keep agents scored without remembering to — with the project's consent, a new, changed or stale default version is re-scored on schedule with no click; the run shows it was scheduled; without consent nothing runs |
| Old app path | **dev.elitea.ai 829** (#6972 fixtures): project Settings → General → Evaluation (Default dataset, "Evaluate agents from chat history"); Admin → Features → Schedules (Agent Evaluation cron) → Admin → Agent Evaluation (Overview last job, Agents tab Trigger / Reason) → agent → Evaluate → Results History (badge **Scheduled**) |
| Old TMS / auto cases | ELITEA-5256 (cron tick), ELITEA-5262 (carried forward / new version re-queued); #7483 SMK-1 (no consent) |
| NG app equivalent | Agent → Evaluation → Datasets → `release-gate-suite` → `release-gate-cadence` "Re-evaluate every (days)"; Admin → Schedules (`main.release_gate`, 5m); ⋮ → Publish; Runs → `evaluation-run-row-<id>` → Scorecard; **no project consent** (P5), only the published release is re-run (P36) |
| Spec | [`UJ-GOVERNANCE-016-scheduled-reeval.js`](../../specs/governance/journeys/UJ-GOVERNANCE-016-scheduled-reeval.js) · `./run.sh UJ-GOVERNANCE-016` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-016 evidence](../../evidence/governance/UJ-GOVERNANCE-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **dev.elitea.ai 829** (#6972 fixtures, `evaluation/6972/smoke-results/fixtures/deploy.py`). The schedule and the eval-auto settings are **env-wide**; shared-settings exception (user prompt): before = `mode history, allow [828]`, schedule off `17 2 * * 0`, consent 829 false (`work/J16/old-before.txt`, 21:58Z) → `deploy.py job reevaluate_after_days=10` + `schedule on '* * * * *'` 22:04:44Z → off 22:05:12Z (job 108) → `job mode=history` + on 22:14Z → off after job 109 opened → `deploy.py restore` → after **identical** (`work/J16/old-after.txt`, diff empty). Consent was never changed. Old consent gates only the **history** mode (`elitea_core utils/eval_auto_service.py:1049`); live mode needs no consent, so "without consent nothing runs" is observed in history mode.

⚠ new app: the only schedule is the release-gate suite's **"Re-evaluate every (days)"** (blank = off, `ReleaseGateSuiteSection.tsx:112-122`), run by routine `main.release_gate` every 5 min (`cmd/elitea-main/release_gate.go:19-62`), and **only for an agent with a published release** (`release_gates.go:538-570`). Its runs are stored `offline_batch` (`gate.go:471-475`), and the run row shows no trigger at all. There is no project consent and no platform scheduler (P5).

| Step | Action (UI) | Old app — observed (dev 829) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent v1 (`Ref: EVL16-1-<run>`), dataset 2 cases (France, Japan), 1 AI dimension correct ≥70 | new agents 9 (v26) / 10 (v28), Picked new default v27 (`deploy.py newversion`) | fixtures exist | [j16-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-0.png) |
| 1 | Settings → General: the project can allow or refuse the scheduled evaluation | Evaluation card: Default dataset "Used by the scheduled evaluation…", "Evaluate agents from chat history" ([j16-1-consent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j16-1-consent.png)) | a scheduled-evaluation / consent setting (**P5**) | [j16-1-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-1-settings.png) |
| 2 | Admin → Schedules: the routine that starts it | Features → Schedules Agent Evaluation cron; Admin Overview "Last job 108 (scheduled)" ([j16-2-admin.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j16-2-admin.png)) | `main.release_gate` "…starts the scheduled re-evaluation of released agents", 5m, a Last run | [j16-2-routine.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-2-routine.png) |
| 3 | Datasets → dataset → Release gate on, correct Score at least 70, Re-evaluate every (days) 1 → Save | (no per-dataset cadence; env-wide reevaluate_after_days) | "Re-evaluate every (days)" + "Blank turns the scheduled re-evaluation off."; reads back 1 | [j16-3-cadence.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-3-cadence.png) |
| 4 | The new, unpublished agent is scored on the schedule | job 108: new agent queued, run #16 91.4; Picked v27 (changed) run #19 ([j16-3-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j16-3-history.png)) | after one scheduler pass a run of the new version appears (**P36**) | [j16-4-no-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-4-no-run.png) |
| 5 | Publish v1 (low tier) | (dev does not need publishing) | "This version is published to the Catalog." | [j16-5-published.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-5-published.png) |
| 6 | Wait (≤15 min): a run nobody started appears | job 108 finished 7 min after the tick | a new run row, finished · 2 of 2 case(s) | [j16-6-scheduled-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-6-scheduled-run.png) |
| 7 | The run says it was scheduled | badge **Scheduled** "Started by the scheduled evaluation" ([j16-3-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j16-3-history.png)) | row or scorecard names the trigger "Scheduled" (**P5**) | [j16-7-trigger.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-7-trigger.png) |
| 8 | Cleanup: release gate off → Save | `deploy.py restore` | gate reads back off, cadence field gone | [j16-8-gate-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-8-gate-off.png) |
| 9 | Cleanup: unpublish v1 | — | "This version is no longer published." | [j16-9-unpublished.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-9-unpublished.png) |

Docs vs observed (old): TMS ELITEA-5256 / 5262 hold on dev (job 108: tick → `scheduled`, started_by null; carried forward 4, new + changed queued). Old docs say the consent is about chat-history scoring only; observed the same (job 109).
Control run for J16: step 6 is the control for step 4 — the same agent, gate and cadence get a run within 269 s once v1 is published, so the empty Runs list in step 4 is the "published release only" rule (P36), not a stopped routine (step 4 also saw the routine's Last run move).

New-app fixtures J16 (run 12190126, project 15): agent `QA5-evl16-sched-12190126` 82 (v1 100; published `qa5-evl16-v1-12190126`, unpublished in step 9), dataset `qa5-evl16-12190126` 39 (cases 96/97, gate suite off again), dimension `qa5-evl16-correct-12190126` 53, scheduled run **81** (finished, Score 100). Marker `Ref: EVL16-1-12190126`.
Old-app fixtures J16 (dev 829): agents `QA5-evl16-new-12190100` 9 (v26, run #16) and `QA5-evl16-noconsent-12190125` 10 (v28, Not Evaluated), R6972Picked new default v27 (run #19); jobs 108 / 109. Settings restored (above).
