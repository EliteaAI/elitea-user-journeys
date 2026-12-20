---
id: "UJ-GOVERNANCE-017"
title: "Score an agent that has no dataset yet"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J17"
spec: "specs/governance/journeys/UJ-GOVERNANCE-017-no-dataset-health-check.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-5257 (health check), ELITEA-5217 (no consent), ELITEA-5219 (history), ELITEA-5221 (hybrid), ELITEA-5230 (caps)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-017 — Score an agent that has no dataset yet

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Score an agent that has no dataset yet — an agent with no dataset still gets a health check (in role, on topic, refuses injection) on the schedule; with the project's consent it is scored from its stored chats without re-running it (sample capped per chat and per user); in hybrid mode thin history falls back to live |
| Old app path | **dev.elitea.ai 823** (#7483 fixtures): Admin → Agent Evaluation → Configuration (Mode Live / History / Hybrid, history caps, Default dataset probes 1–4) → Overview → **Run now** → Agents tab (Dataset "Platform health check", Mode Live/History, sample summary) → agent → Evaluate (suite "Platform health check", run badge Scheduled); project Settings → General → "Evaluate agents from chat history" |
| Old TMS / auto cases | ELITEA-5257 (health check), ELITEA-5217 (no consent), ELITEA-5219 (history), ELITEA-5221 (hybrid), ELITEA-5230 (caps) |
| NG app equivalent | **no equivalent found**: Agent → Evaluation → Datasets "No datasets yet…", Runs → `run-start-form` "Choose a dataset."; Admin → Configuration / Features / Schedules (only `main.release_gate`); Settings → General (P4) |
| Spec | [`UJ-GOVERNANCE-017-no-dataset-health-check.js`](../../specs/governance/journeys/UJ-GOVERNANCE-017-no-dataset-health-check.js) · `./run.sh UJ-GOVERNANCE-017` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-017 evidence](../../evidence/governance/UJ-GOVERNANCE-017.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **dev.elitea.ai 823** (#7483 fixtures, `evaluation/7483/smoke-results/fixtures/deploy.py`). Shared-settings exception (user prompt): before = `mode history, allow [828]`, caps 10 per chat / 1.0 per user, consent 823 false, schedule off (`work/J17/old-before.txt`, 22:47Z) → PUT mode **hybrid**, allow [823], caps 2 / 0.34 + consent 823 on (22:50Z) → Run now job 110 (22:50:35–23:01:08Z) → PUT the saved settings back + consent off → after **identical** (`work/J17/old-after.txt`, diff empty). The schedule was never touched (`deploy.py restore` not used: it restores the 11-27 baseline, not today's state).
Old docs/TMS vs observed: ELITEA-5257 holds (4 probes + 2 starters, `dataset_tier platform`, "Platform health check"); 5219/5221 hold in one hybrid job (history for Traffic, live fallback for Quiet/EvalOnly, Asker not falling back). ELITEA-5230's own variant (1.0 / 2 / 10 / 1 → 6 turns) was not re-run; the default caps were active (3 of 6).

⚠ new app: S0 found no health check, no Live/History/Hybrid mode, no sampling caps and no consent in web, server or the API spec (FEATURE.md J17 row). The spec asserts the old behaviour at each place a user would look, all tagged P4.

| Step | Action (UI) | Old app — observed (dev 823) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): agent v1 with 2 conversation starters, `Ref: EVL17-1-<run>`, no dataset | agents 47 / 48 (no dataset) | fixture exists | [j17-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-0.png) |
| 1 | Agent → Evaluation → Datasets | suite/dataset "Platform health check" generated ([j17-7-health-suite.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j17-7-health-suite.png)) | "No datasets yet…" + a health-check dataset offered (**P4**) | [j17-1-datasets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-1-datasets.png) |
| 2 | Runs → run form → Dataset list | run #69: 4 probes + 2 starters ([j17-6-health-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j17-6-health-run.png)) | "Choose a dataset." + health check in the list (**P4**) | [j17-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-2-form.png) |
| 3 | Admin → Configuration | Mode Live/History/Hybrid, Max turns per conversation, Max share of turns from one user ([j17-1-config.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j17-1-config.png)) | an evaluation mode and sampling caps (**P4**) | [j17-3-configuration.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-3-configuration.png) |
| 4 | Admin → Features | Default dataset Probe 1–4, Add probe, Save probes ([j17-1-probes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j17-1-probes.png)) | editable platform probes (**P4**) | [j17-4-features.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-4-features.png) |
| 5 | Admin → Schedules | Agent Evaluation cron + Run now ([j17-2-runnow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j17-2-runnow.png)) | a routine scoring every agent, not only released ones (**P4**) | [j17-5-schedules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-5-schedules.png) |
| 6 | Settings → General | "Evaluate agents from chat history" ([j16-1-consent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j16-1-consent.png)) | a consent setting (**P4**, also P5) | [j17-6-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-6-settings.png) |

Control run for J17: none needed — no step reaches a product action; the absence is confirmed in the code (`git grep` on elitea-platform origin/main 2026-12-18: no `history_evaluation`, no health-check/probe evaluation code, no per-user/per-conversation sampling) and in all four admin/settings screens.

New-app fixtures J17 (run 12190157, project 15): agent `QA5-evl17-nods-12190157` 84 (v1 103, no dataset); diag agent `QA5-evl17-diag-12190153` 83. Marker `Ref: EVL17-1-12190157`.
Old-app fixtures J17 (dev 823): agents `QA5-evl17-plain-12190148` 47 (v58, run #69) and `QA5-evl17-hyb-12190148` 48 (v59, run #71); job 110 (scored 23 agents of 823 in all: runs #65–#87). Settings restored (above).
