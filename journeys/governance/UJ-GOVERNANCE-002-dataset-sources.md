---
id: "UJ-GOVERNANCE-002"
title: "Build the dataset from what I already have"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J2"
spec: "specs/governance/journeys/UJ-GOVERNANCE-002-dataset-sources.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS (no dataset-source cases); docs `agent-evaluation.mdx:137-264`"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-002 — Build the dataset from what I already have

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Build the dataset from what I already have — cases typed by hand, imported from CSV/JSON, promoted from a real chat turn; one bad case excluded and left out of the next run |
| Old app path | Agent → Evaluation → Manage Datasets → **+ Case** menu: From chats & runs / Import file / Create manually; suite → Dataset → Cases "N / M active" checkbox → Evaluate |
| Old TMS / auto cases | none in TMS (no dataset-source cases); docs `agent-evaluation.mdx:137-264` |
| NG app equivalent | Agent → Evaluation tab → Datasets → `dataset-case-input` + `dataset-case-add`, `dataset-case-include-*`; **no import / promote** (P7) |
| Spec | [`UJ-GOVERNANCE-002-dataset-sources.js`](../../specs/governance/journeys/UJ-GOVERNANCE-002-dataset-sources.js) · `./run.sh UJ-GOVERNANCE-002` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-002 evidence](../../evidence/governance/UJ-GOVERNANCE-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Scope (user decision 2026-12-18): NG is verified on hand-typed cases + exclude + next run only. Import and promote-from-chat are absent in NG (P7); the spec asserts them as the correct behaviour tagged `P7`.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent (English answers + `Ref: EVL2-1` marker), an **empty** dataset, 1 AI dimension "correct" 0–100 target ≥70 (old also: suite with dataset + binding, and one real chat turn "What is the capital of Canada?") | agent 244, dataset 45, dim 40, suite 32 (binding 105), chat 754 (`work/J2/seed_old.out`) | fixtures exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-0.png) |
| 1 | Agent → Evaluation → Datasets: open the empty dataset | Manage Datasets: "0 cases \| Ref: EVL2-2 …", "Add a case manually, from chats and runs, or by importing a file." ([j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-1.png)) | dataset listed with 0 case(s), its Cases panel opens | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-1.png) |
| 2 | Add-case options | **+ Case** menu: *From chats & runs · Import file · Create manually* ([j2-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-2-menu.png)) | a typed-case form **and** Import / From chats options (P7: only the typed form) | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-2.png) |
| 3 | Type cases by hand (NG: France, Italy, Spain, Canada) | Create Case dialog: Input, Variables, Expected Output (checkbox), Time limit "Same as suite" → row France, Source *Manual* ([j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-2.png), [j2-2-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-2-added.png)) | 4 typed cases listed, chip "4 active" | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-3.png) |
| 4 | Import cases from a file | Import Case "Supported formats: CSV, JSON" → CSV (Italy) and JSON (Spain) rows added, Source *Import* ([j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-3.png), [j2-3-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-3-result.png), [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-4.png)); `.jsonl` → "Unsupported file type. Please select a .csv or .json file." ([j2-5-jsonl.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-5-jsonl.png)) | an Import file control (P7: none) | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-4.png) |
| 5 | Promote a real chat turn | Add Case dialog, tabs Chats / History Runs, pick `QA5-evl2-chat-…` → Add → row "What is the capital of Canada?" / "The capital of Canada is Ottawa. Ref: EVL2-1", Source *Chats* ([j2-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-6.png), [j2-6-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-6-added.png)) | a From chats and runs control (P7: none) | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-5.png) |
| 6 | Exclude the bad case (Spain) | suite → Dataset → Cases: untick "Include case 88 in suite" → "3 / 4 active" ([j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-8.png)) | Spain unticked, chip "3 active", dataset still "4 case(s)" | [j2-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-6.png) |
| 7 | Run the evaluation | Evaluate → Results – Run #181 ([j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-9.png)) | new run row "… of 3 case(s)" | [j2-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-7.png) |
| 8 | Wait for completion | Cases 3 · Met all targets 3 · Missed 0 · Total score 100 ([j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-9.png)) | finished · 3 of 3 case(s) | [j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-8.png) |
| 9 | Only the included cases are scored | Cases list Case #86 / #87 / #89 (no #88) ([j2-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j2-10.png)) | 3 results, none for the Spain case id | [j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-9.png) |

Docs vs observed: plan said import CSV/JSON/**JSONL**; old docs say `.csv` or `.json` and the old UI refuses `.jsonl` client-side (`ImportCaseModal.jsx:13` `ACCEPTED_EXTENSIONS = '.csv,.json'`) although the old API accepts `jsonl` (`elitea_core models/pd/evaluation.py:632`). Expectation = CSV/JSON. In the old app exclusion is per suite ("Include case N in suite"); in NG it is a flag on the dataset case (`dataset-case-include-*`), so it applies to every run of that dataset.
⚠ new app: import and promote are deliberately not drawn (`apps/elitea-web/src/features/agent-evaluation/ui/EvaluationDatasetsView.tsx:7-10`), and the server refuses case writes with source `import`/`conversation` (`services/elitea-main/internal/api/v2/evaluation/dataset.go:33-41`) → P7.

Control run for J2: the excluded case is proven left out by its id — the scorecard lists Case 13/14/16 and not Case 15 (Spain), and the run row reads "3 of 3 case(s)" while the dataset row still says 4. For P7 the control is the code: no route and no control exist (above), so there is no other UI path to try.

New-app fixtures J2 (run 12181538, project 15): agent `QA5-eval-capitals2-12181538` 42 (version 47), dataset `qa5-evl2-capitals-12181538` 8 (cases 13–16 typed in the UI, 15 = Spain excluded), dimension `qa5-evl2-correct-12181538` 9, run 31. Marker `Ref: EVL2-1-<run>`.
Old-app fixtures J2 (dev 564): agent `QA5-eval-capitals2-12181530` 244 (version 293), dataset `qa5-evl2-capitals-12181530` 45 (cases 86 Manual, 87 CSV, 88 JSON, 89 Chats), dimension `qa5-evl2-correct-12181530` 40, suite `qa5-evl2-suite-12181530` 32 (binding 105, case 88 excluded), chat `QA5-evl2-chat-12181530` 754, run #181 (100). Import files `work/J2/files/qa5-evl2-cases.{csv,json,jsonl}`. Markers `Ref: EVL2-1/2/3`.
