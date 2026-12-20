---
id: "UJ-GOVERNANCE-003"
title: "Let ELITEA draft the scoring rules from my instructions"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J3"
spec: "specs/governance/journeys/UJ-GOVERNANCE-003-drafted-dimensions.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-5396 (5398 viewer: not walked, needs a 2nd user)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-003 — Let ELITEA draft the scoring rules from my instructions

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Let ELITEA draft the scoring rules from my instructions — AI drafts dimensions from the agent instructions, I tune rubric, weight and target, keep one in the project library and one agent-only, a run scores with both |
| Old app path | Agent → Evaluation → suite → **+ Dimension** → Build with AI → Generate Draft → pick/tune → Save; Manage Dimensions tabs Agent / Project / Platform |
| Old TMS / auto cases | ELITEA-5396 (5398 viewer: not walked, needs a 2nd user) |
| NG app equivalent | Agent → Evaluation tab → Library → "New dimension" (manual editor only; **no AI drafting**, P8) → Runs → `run-scorecard` |
| Spec | [`UJ-GOVERNANCE-003-drafted-dimensions.js`](../../specs/governance/journeys/UJ-GOVERNANCE-003-drafted-dimensions.js) · `./run.sh UJ-GOVERNANCE-003` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-003 evidence](../../evidence/governance/UJ-GOVERNANCE-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Scope (user decision 2026-12-18): NG is verified on manual dimensions in the Library (rubric, weight, target; one Project library, one This agent only) used in one run and seen in its scorecard. AI drafting is absent in NG: step 1 asserts it as the correct behaviour tagged `P8` (row P8, not a new row).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent (English, one fact, refuse off-topic, `Ref: EVL3-1` marker), a second agent (NG only, to look at its Library), dataset 2 cases (France/Japan); old also a suite with the dataset and **no** dimension | agent 245, dataset 46 (cases 90/91), suite 33 (`work/J3/seed_old.out`) | fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-0.png) |
| 1 | Let ELITEA draft dimensions (Build with AI) | **+ Dimension** menu *Select from library · Create manually · Build with AI* ([j3-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-1-menu.png)); prompt box + Generate Draft ([j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-2.png)); "Generating dimension drafts..." → 5 drafts: Requested Capital Identification Accuracy (AI ≥85 Critical), Capital City Fact Factuality, Correct Capital With Exact Terminal Reference (cites `Ref: EVL3-1`), Polite Refusal for Non-Capital Requests, Concise English Capital Response ([j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-3.png)) | a Build with AI control in the Library (P8: only "New dimension", which opens the blank manual editor) | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-1.png), [j3-1-new-opens-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-1-new-opens-editor.png) |
| 2 | Dimension 1 in the project library: rubric, weight, target | draft opened in the full form, rubric + `Ref: EVL3-4`, Target 85→90, Importance Critical→High, "Available across the project" ticked → list row "≥90 High" ([j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-4.png)) | NG: New dimension → name, rubric, Scope *Project library*, Default weight 3, `>=` 90 → row "AI · Target >= 90 · Weight 3" | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-2.png) |
| 3 | Dimension 2 for this agent only | the marker draft kept as drafted (= pass, Critical), not shared; "2 selected" → Save → suite shows both, the first with "Shared across project" ([j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-5.png), [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-6.png)) | NG: Scope *This agent only*, weight 1, `>=` 70 → row "AI · Target >= 70 · Weight 1" | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-3.png) |
| 4 | Reopen both: the scopes | Manage Dimensions → Agent tab lists the agent-only one ([j3-9-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-9-agent.png)), Project tab the shared one ([j3-9-project.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-9-project.png)) | Edit dimension shows Scope "Project library" / "This agent only" (rubric kept) | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-4.png) |
| 5 | Another agent's Library | (old: Project tab is project-wide, Agent tab per agent, [j3-9-project.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-9-project.png)) | the project dimension is listed, the agent-only one is not | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-5.png) |
| 6 | Run with both | Evaluate (estimate "No estimate (first run)") ([j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-7.png)) | both dimensions offered in Score against; run row "… of 2 case(s)" | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-6.png) |
| 7 | Wait for completion | Results – Run #183: Total 96.97 · Cases 2 · Met all targets 2 · Missed 0 ([j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-8.png)) | finished · 2 of 2 case(s) · Score … | [j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-7.png) |
| 8 | Scorecard: both dimensions scored and named | Dimension table: Requested Capital Identification Accuracy Score (1-100) Avg 93 ≥90 2/2; Correct Capital With Exact Terminal Reference Pass/Fail 1 = pass 2/2 ([j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j3-8.png)) | 4 results with a score, each dimension named (P12: rows read "Case N · 100 / 100 · reason", no dimension name) | [j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-8.png) |

Docs vs observed: old docs say AI-built dimensions "default to Agent scope" (`agent-evaluation.mdx` §Build a Dimension with AI); the old form opens with "Available across the project" unticked, which matches. TMS ELITEA-5396 says Save puts the drafts "in the suite's dimension section" — observed. Old Importance is Low/Medium/High/Critical/Custom; NG has a numeric *Default weight* (J1, P15). The old drafts arrive with targets and importance already set (≥85 Critical, ≥4 High …), so "tune" is an edit, not a fill-in.
⚠ new app: no AI drafting at all — `services/elitea-main/internal/api/v2/evaluation/dimension.go:10` and `internal/api/router.go:5218` state "no … `generate_eval_dimensions`" (not registered → 404); `internal/api/v2/drafts/drafts.go:1-6` drafts only applications, project context and skills. The NG Library is per project with the agent's own ad-hoc rows added (`dimension.go:180-191`), so "Agent / Project" tabs become one list with a Scope field.

Control run for J3: the manual path is the control for P8 — the same two rules written by hand are stored, scoped, offered in the run form and scored (steps 2–8), so the missing piece is only the drafting entry (code: route not registered). P12 is already proven in J1; here the scorecard shows 4 results "Case 17/18 · 100 / 100" with the judge reasons naming the capital and the marker, which proves both dimensions ran while their names are absent.

New-app fixtures J3 (run 12181559, project 15): agent `QA5-eval-capitals3-12181559` 45 (version 50), agent `QA5-eval-other3-12181559` 46, dataset `qa5-evl3-capitals-12181559` 10, dimensions `qa5-evl3-capital-12181559` 12 (Project library) and `qa5-evl3-marker-12181559` 13 (This agent only), run 33. Earlier run 12181555 (same spec, frames unclipped): agents 43/44, dataset 9, dimensions 10/11, run 32. Markers `Ref: EVL3-1-<run>`, `EVL3-4`, `EVL3-5`.
Old-app fixtures J3 (dev 564): agent `QA5-eval-capitals3-12181545` 245, dataset `qa5-evl3-capitals-12181545` 46 (cases 90/91), suite `qa5-evl3-suite-12181545` 33, AI-drafted dimensions "Requested Capital Identification Accuracy" (project, tuned, `Ref: EVL3-4`) and "Correct Capital With Exact Terminal Reference" (agent), run #183 (96.97). Markers `Ref: EVL3-1/2/3/4`.
