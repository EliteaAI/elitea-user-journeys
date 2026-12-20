---
id: "UJ-GOVERNANCE-011"
title: "A hanging case doesn't break my run"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J11"
spec: "specs/governance/journeys/UJ-GOVERNANCE-011-case-time-step-limit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "Limits.md \"Time limit per case\" / \"Steps limit\" (stage doc); no TMS dir for limits"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-011 — A hanging case doesn't break my run

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | A hanging case doesn't break my run — a time limit per case and a steps limit on agent-run cases: the case that hangs ends at the time limit (status timeout, "did not finish within 15s"), the run still Finished (not Cancelled), the other cases scored, the spend up to the timeout counted; a steps limit ends a case at the step limit while the run finishes; allowed time range 10–900 |
| Old app path | **stage2.elitea.ai 121**: LMT3Orchestrator → ⋯ → Evaluate (Beta) → suite `LMT3 · budget` → RUN LIMITS → Time limit per case 15 (then Steps limit 1, Store tool outputs off) → Save → Evaluate → Results History → run → case **View details → Trajectory** |
| Old TMS / auto cases | Limits.md "Time limit per case" / "Steps limit" (stage doc); no TMS dir for limits |
| NG app equivalent | Agent → Evaluation tab → Runs → **Run limits** (`SuiteRuntimeControls`: Agent run, `suite-time-per-case`, `suite-steps-per-case`) → `run-start` → run row → Scorecard (result reason, `run-efficiency-timeouts`, `run-consumption`, `run-trajectory` "ended at the time limit" / "ended at the step limit", `run-trajectory-step-limit`) |
| Spec | [`UJ-GOVERNANCE-011-case-time-step-limit.js`](../../specs/governance/journeys/UJ-GOVERNANCE-011-case-time-step-limit.js) · `./run.sh UJ-GOVERNANCE-011` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-011 evidence](../../evidence/governance/UJ-GOVERNANCE-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (existing LMT fixtures, `evaluation/6716_run_limits_agents/deployed_stage2_121.json`: LMT3Orchestrator 25 / version 26, suite `LMT3 · budget` 14, dataset 12, cases 33–35). NG mirrors the shape with one hanging case among fast ones: an agent that answers at once, except a "SLOW LOOKUP:" case where it must first call a 10 s tool three times; 3 cases (fast, SLOW, fast), an AI judge, saved limits "Agent run" + Time per case 15, then Steps per case 3. So NG also shows what the old doc run could not: the cases around the hanging one are scored.

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: waitSeconds toolkit, agent (`Ref: EVL11-1`), dataset fast / SLOW / fast, AI judge | existing LMT3 fixtures | fixtures exist | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-0.png) |
| 1 | Run limits → New limits: Agent run; Time per case out of range refused; 15 → Save | 5 / 901 refused "from 10 to 900" ([j11-2-range.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-2-range.png)); 15 saved ([j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-3.png)) | 0 / 3601 refused (NG docs: 1–3600); 15 saved as Agent run | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-1.png) |
| 2 | Runs: dataset + saved limits + judge → Run evaluation | Evaluate → run #131 | a run row "… of 3 case(s)" | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-2.png) |
| 3 | The run ends | **Finished** 3/3, no stop banner | finished, 3 of 3, no stop reason | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-3.png) |
| 4 | The SLOW case: not scored, did not finish within 15 s | status timeout, "timed out at 15 s", Errors 0 ([j11-5-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-5-summary.png)) | no score; reason "did not finish within 15s"; reads as a timeout, not an error / "cancelled" (**P30**) | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-4.png) |
| 5 | Trajectory: the SLOW case flagged | "The agent timed out, so no steps were returned." ([j11-6-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-6-case.png)) | "ended at the time limit" on that case only | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-5.png) |
| 6 | Efficiency: Timeouts | "Timeouts 3 of 3 cases" | Timeouts 1 | [j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-6.png) |
| 7 | The other cases are scored, headline only on them | (all 3 cases timed out: Total score —) | both fast cases scored, headline = their mean | [j11-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-7.png) |
| 8 | Spend up to the timeout still counted | Agent 55,826 / $0.0497; case Usage by role Agent 18,626 ([j11-6-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-6-case.png)) | Agent calls include the SLOW case's; per-case usage of the timed-out case (**P29**) | [j11-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-8.png) |
| 9 | Edit the limits: Steps per case 3, Time empty → Save; run again | Steps limit 1, Store tool outputs off → Save ([j11-7-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-7-steps.png)) → run #132 | saved, a new run | [j11-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-9.png) |
| 10 | The steps run ends | **Finished** 3/3 | finished, 3 of 3 | [j11-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-10.png) |
| 11 | The SLOW case ends at the step limit | "step limit hit 3 of 3 cases" ([j11-8-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-8-row.png)) | not scored, reason names the step limit, "ended at the step limit", Step limit hit 1 of 3 | [j11-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-11.png) |
| 12 | The other cases of the steps run are scored | (limit 1 hit every case) | both fast cases scored | [j11-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-12.png) |
| 13 | Clear the steps and time limits, save, reload | cleared to 300 / no steps ([j11-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j11-9.png)) | both fields empty after a reload | [j11-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-13.png) |

Docs vs observed (old): matches Limits.md (Finished, every case `timeout`, `timed_out_cases` 3, settled 55,826 ≥ runtime; steps 1 → `step_limit_hits` 3, Finished). The old form's placeholder says "120 (default)" while the suite keeps 300 as its baseline.
⚠ new docs (`apps/elitea-docs/src/content/docs/menus/agents.mdx:185-186`): Time per case **1 to 3600** s (old 10–900), empty = 15 minutes (old default 120); Steps per case 1–1000 "counts model calls and tool calls" (old: tool rounds). Parity differences. The NG form helpers say "The run is cancelled when it passes this" / "The run is cancelled at the deadline" (`SuiteRuntimeControls.tsx`), meaning the case's agent run, while the eval run finishes.

Control run for J11: the same run is the control — the two fast cases around the hanging one are scored (90–100 / 100 in both runs) and the run finishes, so only the case's own label is wrong (P30). NG code: `services/elitea-main/internal/api/v2/evaluation/runtime_plane.go:254-260` (timeout → `context.DeadlineExceeded: the case's agent run did not finish within 15s and was cancelled`; step limit → "…; the run was cancelled"), `orchestrator.go:744-748` (every agent error is stored as result status `error`, "the agent turn failed: …"; there is no `timeout` result status, `run.go:74-76`), `RunScorecard.tsx:56-59` ("Not scored (error)"). The timeout itself is flagged in evidence (`agent_timed_out`), which drives Timeouts and "ended at the time limit".

New-app fixtures J11 (run 12182100, project 15): toolkit `qa5-evl11-delay-12182100` 27, agent `QA5-evl11-hang-12182100` 71 (version 80), dataset `qa5-evl11-12182100` 28 (cases 68–70, SLOW = 69), dimension 37, saved limits `qa5-evl11-time-12182100` (steps/time cleared at step 13), runs 53 (time) / 54 (steps). Try 1 (12182052, KNOWN P29; P30 tagged only in run 2): toolkit 26, agent 70 (version 79), dataset 27 (cases 65–67), dimension 36, limits `qa5-evl11-time-12182052` (cleared), runs 51 / 52. Marker `Ref: EVL11-1-<run>`.
Old-app fixtures J11 (stage2 121, existing): LMT3Orchestrator 25 / suite `LMT3 · budget` 14; new runs #131 (Time 15), #132 (Steps 1). Suite 14 meta back to `{case_time_limit_seconds: 300}`.
