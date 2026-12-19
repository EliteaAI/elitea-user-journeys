---
id: "UJ-GOVERNANCE-001"
title: "Define what good looks like and get a verdict"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J1"
spec: "specs/governance/journeys/UJ-GOVERNANCE-001-weighted-verdict.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3642 (3645/3646/3664 analytics: parity difference, UJ-AGENT-003)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-001 — Define what good looks like and get a verdict

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Define what good looks like and get a verdict — dataset (3 cases) + 3 weighted dimensions, run, every case scored, one weighted headline and a met/missed verdict per run |
| Old app path | Agent → Evaluation → New Suite → Dataset / Dimension (Select from library) → Edit weight in this suite → Evaluate → Results |
| Old TMS / auto cases | ELITEA-3642 (3645/3646/3664 analytics: parity difference, UJ-AGENT-003) |
| NG app equivalent | Agent → Evaluation tab → Library (Default weight) · Datasets · Runs → `run-start` → `run-scorecard` |
| Spec | [`UJ-GOVERNANCE-001-weighted-verdict.js`](../../specs/governance/journeys/UJ-GOVERNANCE-001-weighted-verdict.js) · `./run.sh UJ-GOVERNANCE-001` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-001 evidence](../../evidence/governance/UJ-GOVERNANCE-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent (English answers + `Ref: EVL1-1` marker), dataset 3 cases (France/Japan/Italy), 3 AI dimensions 0–100, target ≥70: correct, marker, french | agent 243, dataset 44 (cases 83–85), dims 37/39/38 (`work/J1/seed_old.out`) | fixtures exist | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-0.png) |
| 1 | Agent → Evaluation → Datasets | old: Evaluation → New Suite (Suite Name\*, Description; Save disabled while empty) → suite page General (Judge Model *Auto (Haiku 5.5)*, Version `base`), Dataset → pick → "3 / 3 active" ([j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-2.png), [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-5.png)); Manage Datasets lists "3 cases" ([j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-4.png)) | the dataset is listed with 3 cases | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-1.png) |
| 2 | Library: the 3 dimensions | Dimension → *Select from library / Create manually / Build with AI*; Add Dimension dialog tabs Agent / Project / Platform, each row "AI · ≥70 · Low" ([j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-6.png)) | 3 dimensions listed, each AI and Target >= 70 | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-2.png) |
| 3 | Set the weights: correct 4, french 2, marker 1 | per suite binding: "Edit weight in this suite" → Importance Low/Medium/High/Critical/Custom (= 1/2/3/4), "Applies to … in this suite only" ([j1-7-weight.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-7-weight.png), [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-7.png)) | rows show Weight 4 / 1 / 2 (⚠ new app: weight is the dimension's *Default weight* in Library → Edit; no per-suite weight) | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-3.png) |
| 4 | Runs: pick dataset + 3 dimensions → Run evaluation | old: **Evaluate** (enabled once dataset + dimension set; estimate "No estimate (first run)", remaining budget); "Evaluating… 1/3 cases" ([j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-8.png)) | Run evaluation enabled; new run row with progress | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-4.png) |
| 5 | Wait for completion | Results – Run #N (Version: base) ([j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-9.png)) | finished · 3 of 3 case(s) · Score … | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-5.png) |
| 6 | Open the scorecard: every case scored on every dimension | case expands to 3 dimension cards "Score: 100 \| Met" + judge rationale ([j1-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-10.png)); run #180: correct 100, marker 100, french 0 | 9 results with a score; 6 × 100, 3 × 0 | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-6.png) |
| 7 | Each result and each dimension shows its target Met / Missed | per-case "Score: 0 \| Missed"; Dimension table Scale · Avg · Target · Met (correct 3/3, marker 3/3, french 0/3) (`old/j1-12.yml`) | Met / Missed per result; french shows 0/3 met | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-7.png) |
| 8 | Headline: one weighted score per run | **Total score 71.43** = (4·100 + 1·100 + 2·0)/7; each case 71.43 ([j1-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-12.png)) | Overall 71.43 / 100 | [j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-8.png) |
| 9 | Verdict: met all targets / missed | cards Cases 3 · **Met all targets 0 · Missed 3** · Errors 0; Results History row shows score delta −28.57 vs previous run ([j1-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-12.png), [j1-11-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-11-menu.png)) | met-all-targets 0 and missed 3 (or a Passed/Warning/Failed verdict) | [j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-9.png) |

Docs vs observed: plan says "verdict Passed / Warning / Failed / Not evaluated" (deck) — old app does not show such a label on an eval run; its verdict is the summary cards *Met all targets / Missed / Errors* + per-dimension Met. That summary is the expectation. Old docs say weight is set by **Importance** on the dimension (`agent-evaluation.mdx:310`); old app also lets the suite override it ("Edit weight in this suite"). With all scores 100 (run #179) the weights are invisible; the French dimension was added to make them decide the headline.
⚠ new docs/app: no suites; a run = dataset + ticked dimensions, weight and target are the dimension's defaults frozen into the run snapshot. Judge = the agent's model (old: Judge Model, Auto).
TMS: ELITEA-3642 (Results History ⋮ → Analytics) WORKS on dev ([j1-11-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j1-11-menu.png): Share / Export to Excel / Analytics / Delete); the Analytics page (3645/3646/3664) is the UJ-AGENT-003 parity difference (user decision 2026-12-09), not re-walked.

Control run for J1: the judge is proven to read the reply by the French dimension (3 × 0 next to 6 × 100, same run); the weights are proven to reach the run by the run snapshot (`api.sh GET eval_run …/30` → bindings weight 4/1/2, root-cause read only) while the headline shows 66.67 = plain mean. Code: `services/elitea-main/internal/api/v2/evaluation/orchestrator.go:930-934` ("The bindings' weights are NOT applied").

New-app fixtures J1 (run 12181518, project 15): agent `QA5-eval-capitals-12181518` 41 (version 46), dataset `qa5-evl1-capitals-12181518` 7 (cases 10–12), dimensions `qa5-evl1-correct/marker/french-12181518` 6/7/8, run 30. Marker `Ref: EVL1-1-<run>`.
Old-app fixtures J1 (dev 564): agent `QA5-eval-capitals-12181503` 243, dataset `qa5-evl1-capitals-12181503` 44 (cases 83–85), dimensions `qa5-evl1-correct-12181503` 37, `qa5-evl1-marker-12181503` 39, `qa5-evl1-french-12181503` 38 (was `-concise-` in run #179), suite `qa5-evl1-suite-12181503` 31 (bindings 102–104, weights 4/1/2), runs #179 (100) and #180 (71.43). Markers `Ref: EVL1-1/2/3`.
