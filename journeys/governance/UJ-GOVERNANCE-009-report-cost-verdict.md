---
id: "UJ-GOVERNANCE-009"
title: "Get a cost verdict I can trust"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J9"
spec: "specs/governance/journeys/UJ-GOVERNANCE-009-report-cost-verdict.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "Limits smoke 2 / scenarios B and E (stage doc `Limits.md`); no TMS dir for limits"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-009 — Get a cost verdict I can trust

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Get a cost verdict I can trust — Only report + 4 limits (tokens and cost, per case and per run): every case runs, the run is Finished with an "Over budget" badge naming each limit, per-case limits say "K of 5 cases over", cost reads Unknown while Settling and becomes a verdict once Settled, cost limits never stop a run, form hints for cost-only and report mode |
| Old app path | **stage2.elitea.ai 121**: LMT1PlainResponder → ⋯ → Evaluate (Beta) → suite `LMT1 · budget` → edit → RUN LIMITS → 4 values + Only report → Save → Evaluate → Results History → run (badge tooltip, Consumption card verdict rows) |
| Old TMS / auto cases | Limits smoke 2 / scenarios B and E (stage doc `Limits.md`); no TMS dir for limits |
| NG app equivalent | Agent → Evaluation tab → Runs → **Run limits** → 4 limit fields + "Only report it" → Save limits → start form → run row ("Token limit reached") → Scorecard (Consumption Agent / Judge, "not priced") |
| Spec | [`UJ-GOVERNANCE-009-report-cost-verdict.js`](../../specs/governance/journeys/UJ-GOVERNANCE-009-report-cost-verdict.js) · `./run.sh UJ-GOVERNANCE-009` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-009 evidence](../../evidence/governance/UJ-GOVERNANCE-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (existing LMT fixtures, `evaluation/6716_run_limits_agents/deployed_stage2_121.json`: LMT1PlainResponder 21 / version 22, suite `LMT1 · budget` 12, dataset 10, cases 23–27; stage values of scenario B from `scenarios.py`). NG mirrors LMT1 with the same prompt and questions. NG's sizing differs from the doc: its agent uses ≈ 80–130 tokens per case and the judge ≈ 250–310, so Tokens per case is 110 and Tokens per run is **1000**. At 1000 the agent alone stays under the limit and agent + judge goes over, which makes the agent-only rule visible in a report-mode run.

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: plain agent (LMT1 prompt, `Ref: EVL9-1`), dataset with the 5 LMT1 questions, AI judge | existing LMT1PlainResponder 21/22, suite 12, dataset 10 | fixtures exist | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-0.png) |
| 1 | Run limits → New limits: only Cost per run → hint | "Cost limits are checked after the run; add a run token limit to stop early." | a hint that cost can't stop a run (**P28**) | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-1.png) |
| 2 | Enter all 4 limits, choose Only report → hint | "Cost limits are checked after the run, and the run token limit only reports; set it to stop the run to stop early." ([j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-1.png)) | a hint that the run limit only reports (**P28**) | [j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-2.png) |
| 3 | Save, reload, reopen | 130 / 0.0008 / 300 / 0.002 + Only report kept ([j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-2.png)) | the 4 values + "Only report it" kept | [j9-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-3.png) |
| 4 | Runs: dataset + saved limits + judge → Run evaluation | Evaluate → run #128 | a run row "… of 5 case(s)" | [j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-4.png) |
| 5 | The run ends | Finished, 5/5, no banner ([j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-4.png)) | finished, 5 of 5, no stop reason | [j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-5.png) |
| 6 | Scorecard: every case scored | 5 cases, Total 96, Met all targets 5 | 5 results with a score | [j9-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-6.png) |
| 7 | One "Over budget" view names every limit | tooltip "Over budget: Per case · tokens, Per case · cost, Per run · tokens, Per run · cost" + 4 verdict rows ([j9-6-settled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-6-settled.png)) | each of the 4 limits with its verdict (**P27**) | [j9-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-7.png) |
| 8 | Per-case tokens judged per case | "130 tokens · 3 of 5 cases over" | "K of 5 cases over" (**P27**) | [j9-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-8.png) |
| 9 | Per-run tokens judged on the Agent alone | "Used 698 tokens" = Agent 698, Judge 4,308 apart | Agent < 1000 → no "Token limit reached" (**P26**) | [j9-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-9.png) |
| 10 | Right after the run: Settling, cost Unknown | "Settling"; cost verdicts "Unknown" ([j9-5-settling.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-5-settling.png)) | "Settling"/not settled; cost limits "Unknown" (**P10**) | [j9-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-10.png) |
| 11 | Reload when settled: cost verdicts | "Settled"; per case cost 3 of 5 over, per run cost $0.0041 > $0.002 Over limit ([j9-6-settled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-6-settled.png)) | "Settled"; a cost verdict with the used cost (**P10**) | [j9-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-11.png) |
| 12 | Clear the 4 limits, save, reload | empty after reload ([j9-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j9-7.png)) | the 4 fields empty after a reload | [j9-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-12.png) |

Docs vs observed (old): matches Limits smoke 2 (doc 699 → observed 698; 3 of 5 per case; $0.0041 > $0.002). ⚠ Old UI: the Consumption card stays "Settling" until a page reload even though the API already says `settled` (known F1 of the 12-04 stage regression); the doc's "reload" step covers it. The Cost-only hint was checked on the same form before entering the other limits.
⚠ new docs (`apps/elitea-docs/src/content/docs/menus/agents.mdx:161-163`): costs are "an estimate in USD from the price list"; "Only report it" finishes the run with one **Token limit reached** or **Cost limit reached** note; a case that reaches its own limit "is not judged further". No settlement, no per-limit verdict, nothing on Unknown.

Control run for J9: the same run's Consumption card is the control for P26: Agent 582 + Judge 1,497 = 2,079 ≥ 1000, so "Token limit reached" can only come from agent + judge (the agent alone is under the limit). NG code: `limits.go:27-28` ("a call the catalogue does not price adds tokens and no cost"), `eval_usage.go:87-88` (CostUSD only when the catalogue prices it), `EvaluationRunsView.tsx:61-70` (one note from `run.limit_reached`, first limit only, `limits.go:61-70`), `RunSuitesPanel.tsx:81,180-199` (only "Empty means no limit." helper text), `RunInsightCards.tsx:100` ("Money is an estimate at the catalogue rate").

Parity difference: NG lets a **cost** limit stop a run too ("Stop the run" applies to the run token and cost limits, `limits.go:61-70`); old cost limits only report (no Stop for cost). With unpriced calls counted as $0 (P10) it never fires on demo.

New-app fixtures J9 (run 12181946, project 15): agent `QA5-evl9-plain-12181946` 67 (version 76), dataset `qa5-evl9-12181946` 25 (cases 58–62), dimension 34, saved limits `qa5-evl9-report-12181946` (all 4 cleared at step 12), eval run 49. Try 1 (12181938, KNOWN): agent 66, dataset 24 (cases 53–57), dimension 33, limits `qa5-evl9-report-12181938` (cleared), run 48. Marker `Ref: EVL9-1-<run>`.
Old-app fixtures J9 (stage2 121, existing): LMT1PlainResponder 21 / suite `LMT1 · budget` 12; new run #128 (scenario B). Suite 12 limits cleared again (meta `{}`).
