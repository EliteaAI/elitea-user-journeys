---
id: "UJ-GOVERNANCE-005"
title: "See how the agent got its answer"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J5"
spec: "specs/governance/journeys/UJ-GOVERNANCE-005-trajectory-recorded.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "SMOKE-TRJ-01 (TRJ2), doc §Expected values case 5 (TRJ5), GRD1 eval case 1 (fake token); no TMS dir for trajectory"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-005 — See how the agent got its answer

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | See how the agent got its answer — every model and tool call in order, the sub-agent's calls nested under its parent, secrets masked in the stored trajectory |
| Old app path | **stage2.elitea.ai 121**: Agent → ⋯ → Evaluate (Beta) → suite `TRJ2 · trajectory` → Evaluate → Results → case **View details** → **Trajectory** tab (strip + numbered steps, Input/Output per step) |
| Old TMS / auto cases | SMOKE-TRJ-01 (TRJ2), doc §Expected values case 5 (TRJ5), GRD1 eval case 1 (fake token); no TMS dir for trajectory |
| NG app equivalent | Agent → Evaluation tab → Runs → **Run limits** "Agent run (tools, steps and trajectory)" → `run-start` → `run-scorecard` → `run-trajectory` → `trajectory-case-<id>` step list |
| Spec | [`UJ-GOVERNANCE-005-trajectory-recorded.js`](../../specs/governance/journeys/UJ-GOVERNANCE-005-trajectory-recorded.js) · `./run.sh UJ-GOVERNANCE-005` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-005 evidence](../../evidence/governance/UJ-GOVERNANCE-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (user decision: reuse the TRJ fixtures and SMOKE-TRJ-01; dev has none). Old fixtures were not created: TRJ2 (agent 11 / suite 3 / case 5), TRJ5 (agent 15, run #81 of 2026-11-05, re-read only), GRD1 (agent 1 / suite 1 / case 1, the fake token `T` of the guardrail docs). 2 new stage runs: #120 (TRJ2) and #121 (GRD1).

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: OpenAPI toolkit (JSONPlaceholder getPost/getUser), sub-agent (getUser; repeats the token it is given), lead agent (getPost + the sub-agent; `Ref: EVL5-1` marker), approved delegation grant, dataset with **one case whose input carries a fake GitHub-style token**, AI judge | existing TRJ2/TRJ5/GRD1 fixtures (`evaluation/6809_trajectory_agents/deployed_stage2_121.json`, `6886_input_guardrail_agents/deployed_stage2_121.json`) | fixtures exist | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-0.png) |
| 1 | Run limits → New limits: name + How a case runs = **Agent run (tools, steps and trajectory)** → Save limits | old: no mode to pick — every suite run is an agent run with a trajectory ([j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-1.png)) | mode chosen, note "runs the pinned agent version on the worker with its tools", saved without error | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-1.png) |
| 2 | Runs: dataset + the agent-run limits + judge → Run evaluation | Evaluate (Version base, estimate shown) → run #120 ([j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-1.png)) | the form shows the limits; a run row "… of 1 case(s)" | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-2.png) |
| 3 | Wait for completion | finished, Total score 100, Cases 1, Errors 0 ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-2.png)) | finished · 1 of 1 case(s) | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-3.png) |
| 4 | Scorecard → Trajectory card | View details → Content: answer names Leanne Graham + Sincere@april.biz ([j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-3.png)); Trajectory tab strip LLM calls 3 · Tool calls 2 · Distinct 2 · Tool errors 0 · Retries 0 · Redundant 0 · Guardrail 0 · Step limit no · 4.9 s ([j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-4.png)) | judge ≥ 70; Trajectory card (not "No case recorded its steps"); Tool calls ≥ 3, 0 errors, 0 retries | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-4.png) |
| 5 | Case row → step list | 5 numbered steps in order, LLM steps with model + tokens + "calls getPost", tool steps "ok · TRJJSONPlaceholder · 186 ms"; expanding a tool step shows **Input `{"id": 3}`** and **Output** ([j5-4-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-4-steps.png)) | ordered list: model calls and tool calls, getPost before the sub-agent, output last; getPost shows its output; **its arguments** (P20) | [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-5.png) |
| 6 | Sub-agent's calls | TRJ5 #81: steps #4–#10 indented under "#3 LLM calls TRJ2SingleToolkit, TRJ5bDocsScout", each labelled "in TRJ2SingleToolkit" / "in TRJ5bDocsScout"; Usage by agent: Agent under test 4/4, TRJ2SingleToolkit 3/2, TRJ5bDocsScout 2/1 ([j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-6.png), [j5-6-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-6-steps.png)) | the sub-agent's getUser is listed **under / labelled with** the sub-agent (P18) | [j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-6.png) |
| 7 | Secrets in the stored trajectory | GRD1 #121 case 1 "deploy with <fake token>": Content tab shows the input as typed, the Trajectory step text reads `ECHO: deploy with [REDACTED:credentials]`, 0 raw occurrences in the trajectory ([j5-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j5-8.png)); old code masks tool inputs/outputs/errors by key and by format (`elitea_core utils/evaluation_masking.py:1-46`, `ghp_[a-zA-Z0-9]{36}`) | the token reaches the trajectory (the sub-agent echoes it), and **no step shows it raw** (P19) | [j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-7.png) |

Docs vs observed: SMOKE-TRJ-01 latency "about 7 s (≤ 12 s)" — observed 4.9 s (idle project; in range). The old masking path differs per source: GRD1's case was caught by the input guardrail before the model (credentials=redact on stage2), so the old evidence shows the guardrail placeholder; the stored-trajectory masker (`***MASKED***`, #6809 Q-S5) covers tool inputs/outputs where the guardrail is off. Both mean "no raw secret in the stored trajectory", which is the expectation.
⚠ new app: the Trajectory card has no **LLM calls** counter (only steps p50/p95, tool calls, errors, retries, distinct, redundant, guardrail, step-limit); model calls show only as `model_call <model> (N ms)` list items, mostly "(0 ms)", with no tokens (info, not a defect row). The NG docs (`apps/elitea-docs/.../menus/agents.mdx:187`) say "Store tool outputs … keeps the output of each tool step … Anyone who can read the run can read the kept outputs" and never promise masking or nesting.

Control run for J5: the same run proves the trajectory is recorded (tool counts, order, outputs), so P18/P19/P20 are about what is stored, not a failed run. P19: the token appears inside the **delegation** step's output (the sub-agent echoed it); the case input row also shows it raw, as the old Content tab does (info). Code: `services/elitea-main/internal/api/v2/evaluation/runtime_plane.go:449-463` (`trajectoryItem` keeps seq, kind, name, duration, error, output — no parent/depth, no inputs, no masking); `runtimeplane/runner.go:484-505` copies the stored output verbatim (only size cap + NUL strip, `outputExcerpt`); `apps/elitea-web/src/features/agent-evaluation/ui/TrajectoryCard.tsx:99-123` renders a flat `<ol>`. The worker records sub-agent steps into the root's recorder (`elitea-worker-rust/src/agents/events_run_steps.rs:41-47`) without a parent field, and masks only tool *errors* (`events.rs:8480`) and sensitive-tool arguments (`events.rs:3541`).

New-app fixtures J5 (run 12181718, project 15): toolkit `qa5-evl5-jsonph-12181718` 16, sub-agent `QA5-evl5-sub-12181718` 55 (version 60), lead `QA5-evl5-lead-12181718` 56 (version 61), dataset `qa5-evl5-12181718` 16 (case 29), dimension 25, saved limits `qa5-evl5-agent-run-12181718`, run 38. Try 1 (12181715, KNOWN, frames did not show the delegation step): toolkit 14, agents 53/54, dataset 15 (case 28), dimension 24, run 37. Probe fixtures (agents 50/52, suite 3, toolkit 13, dimension 23, run 36) deleted. Markers `Ref: EVL5-1-<run>`; the token is `ghp_QA5evl5FAKE…<run>` (fake, built in the spec, never a credential).
Old-app fixtures J5 (stage2 121, existing): TRJ2SingleToolkit 11 / suite 3 / case 5, run #120 (new); TRJ5Orchestrator 15, run #81 (existing); GRD1PlainEcho 1 / suite 1 / case 1, run #121 (new).
