---
id: "UJ-GOVERNANCE-014"
title: "Fix what failed with AI"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J14"
spec: "specs/governance/journeys/UJ-GOVERNANCE-014-enhance-with-ai.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-5397 (manual, draft); docs `agent-evaluation.mdx:441-469`"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-014 — Fix what failed with AI

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Fix what failed with AI — a run with missed cases → Enhance with AI reads the missed results and proposes instruction changes citing the failed cases → I accept the instruction fix and reject a dataset fix → saved as a new version → the re-run scores higher and the comparison shows the gain; the original version and the rejected case stay unchanged |
| Old app path | Agent → ⋮ → Evaluate → suite → Evaluate → Results → **Enhance with AI** (1. Analysis · 2. Agent Instructions · 3. Dimensions · 4. Dataset Cases) → Save as new version (Name) → Evaluate → Results History |
| Old TMS / auto cases | ELITEA-5397 (manual, draft); docs `agent-evaluation.mdx:441-469` |
| NG app equivalent | Agent → Evaluation → Runs → `run-scorecard` → `run-enhance` → `enhance-wizard` (Instructions / Rubrics and targets / Expected outputs / Review and save) → `enhance-save` → draft `eval-fix-<run>-<stamp>` → Runs → `run-comparison` |
| Spec | [`UJ-GOVERNANCE-014-enhance-with-ai.js`](../../specs/governance/journeys/UJ-GOVERNANCE-014-enhance-with-ai.js) · `./run.sh UJ-GOVERNANCE-014` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-014 evidence](../../evidence/governance/UJ-GOVERNANCE-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = dev 564 (fixtures `work/J14/seed_old.sh`). Memory hint confirmed: with a plain "answer in French" agent and an English rubric, old Analyze blamed the **evaluation** and proposed only a rubric change (no instruction fix, agent 248 run #192, [j14-4-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-4-analysis.png), `old/j14-5-dimension.png`); an "always Rome" agent with a 3rd case expected "Sydney" was **not** scored low by the judge (#193 83.33, agent 249). The final fixture makes the instructions contradict themselves (English-speaking users, "Answer in French") and puts the product requirement into the rubric, so the instruction is clearly at fault; the Australia case expects "Sydney" on purpose so a dataset fix is proposed and can be rejected.

| Step | Action (UI) | Old app — observed (dev 564) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent v1 (French, marker `Ref: EVL14-1-<run>`), dataset 3 cases (France, Japan, Australia → "Sydney"), 2 AI dimensions weight 1: correct, english | agent 250 (base 301), dataset 51 (cases 101–103), dims 52 correct / 53 english, suite 38 | fixtures exist | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-0.png) |
| 1 | v1 → Runs: dataset + both dimensions → Run evaluation | #194 Total 50, Met all 0 · Missed 2 ([j14-8-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-8-run.png)) | finished · 3 of 3 · Score < 70 | [j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-1.png) |
| 2 | Scorecard: missed results, "Enhance with AI" offered | Results toolbar "Enhance with AI" | english results 0 / 100; `run-enhance` visible | [j14-2-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-2-scorecard.png) |
| 3 | Enhance with AI → analysis | Analysis: 4 coverage stats + diagnosis citing "cases #101 and #103" ([j14-9-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-9-analysis.png)) | "Analysing the run" → summary + "Based on N of M missed result(s)"; the summary names a failed case; coverage stats / missed list (**P34**) | [j14-3-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-3-analysis.png) |
| 4 | Instructions step | diff French → English, rationale citing cases #101/#103, pre-ticked ([j14-10-instructions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-10-instructions.png)) | `enhance-instruction-diff` French → English with the marker kept, rationale, "Create a draft version with these instructions" ticked | [j14-4-instructions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-4-instructions.png) |
| 5 | Reject the dimension and case changes | Dataset Cases Sydney → Canberra, unticked ([j14-11-dataset-rejected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-11-dataset-rejected.png)) | Expected outputs: Australia Sydney → Canberra; unticked | [j14-5-cases.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-5-cases.png) |
| 6 | Review and save → Save accepted changes | Save as new version → Create version Name dialog | "Will save: 1 instruction draft, 0 dimension change(s), 0 expected-output change(s)" → "Agent instructions saved." "Draft version … created. It is not published." | [j14-6-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-6-saved.png) |
| 7 | Versions: v1 unchanged, draft holds the fix | "base" unchanged, "enhanced-from-eval" English (named by the user; or Update in place) | v1 "Answer in French." + marker; draft English + marker; draft named by the user (**P35**: always `eval-fix-<run>-<stamp>`, no in-place option) | [j14-7-v1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-7-v1.png), [j14-7-draft.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-7-draft.png) |
| 8 | Rejected dataset fix not applied | #195 correct still 2/3 (Sydney kept) | Datasets → Australia case still "Sydney is the capital of Australia." | [j14-8-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-8-case.png) |
| 9 | Re-run the draft version | #195 / #196 Total 83.33 | finished · 3 of 3 · Score higher than v1 | [j14-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-9.png) |
| 10 | Draft scorecard: comparison with the v1 run | History "+33.33" vs Run #194 ([j14-15-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j14-15-history.png)) | "Against run <v1 run>", Overall score +, english + | [j14-10-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-10-comparison.png) |

Docs vs observed: old docs (`agent-evaluation.mdx:441-469`) = observed (Analysis stats, per-edit checkbox, Save / Save as Version; the wizard ends at Analysis when nothing needs changing). TMS ELITEA-5397 step 4 says "agent fixes are pre-accepted" — observed (dataset fix pre-ticked too). Old dimension/dataset fixes are applied immediately ("saved … without versioning").
⚠ new app (docs `menus/agents.mdx` §Enhance with AI): the wizard is Instructions / Rubrics and targets / Expected outputs / Review and save, always all four steps (each says "No … change proposed" when empty); the instruction fix is always a **draft** version with a generated name, never in place, and never published (Request publish follows the release path).
Model variance: in 3 NG runs the instruction rationale named a case only once (12182356: "…The agent's factual answer for Australia was correct."); 12182350 and 12190001 gave a generic rationale ("Revise the language instruction to satisfy the English-only scoring requirement…"). The summary named the Australia case every time but never the French-answered cases by id or input, where old cited "cases #101 and #103". It is recorded as an `info` (model text) and folded into P34 (no missed-case list to cite from).

Control run for J14: the defects are absences proven in code (no control needed): `EnhanceWizard.tsx:34` step list has no Analysis step, `enhance.go:75-92` returns only `summary`, `analysed_rows`, `missed_rows`; `enhanceApply.ts:49-51` `draftVersionName` and `evaluationInsightsApi.ts:131-136` always create a new version.

New-app fixtures J14 (run 12190001, project 15): agent `QA5-evl14-enhance-12190001` 79 (v1 96 + draft `eval-fix-77-mxth6x4z`), dataset 36 (cases 87–89), dimensions 49 (correct) / 50 (english), runs 77 (v1) / 78 (draft). Earlier runs 12182350 (PASS before the P34/P35 tags; agent 77, draft `eval-fix-73-mxtgu84a`, dataset 34, dims 45/46, runs 73/74) and 12182356 (PASS, screenshot crop fix; agent 78, dataset 35, dims 47/48, runs 75/76). Nothing published.
Old-app fixtures J14 (dev 564): agent `QA5-evl14-enhance-12182335` 250 (base 301 / enhanced-from-eval 302), dataset 51 (cases 101–103), dims 52/53, suite 38 (now on enhanced-from-eval), runs #194 (50) / #195 / #196 (83.33). Probes: agent 248 (French only, dataset 49, dims 48/49, suite 36, run #192 — Enhance proposed only a rubric change, not saved), agent 249 (always Rome, dataset 50, dims 50/51, suite 37, run #193 83.33, not enhanced).
