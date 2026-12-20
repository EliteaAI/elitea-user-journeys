---
id: "UJ-GOVERNANCE-008"
title: "Stop a run before it overspends"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J8"
spec: "specs/governance/journeys/UJ-GOVERNANCE-008-run-token-stop.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "Limits smoke 1 / scenario A (stage doc `Limits.md`); no TMS dir for limits"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-008 — Stop a run before it overspends

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Stop a run before it overspends — Tokens per run + Stop the run on a 5-case dataset: the run stops after the case whose agent tokens crossed the limit, says why and after how many cases, only the scored cases count in the headline, the judge is shown apart and not counted |
| Old app path | **stage2.elitea.ai 121**: LMT1PlainResponder → ⋯ → Evaluate (Beta) → suite `LMT1 · budget` → RUN LIMITS → Tokens per run 300, Stop the run → Save → Evaluate → Results History → run |
| Old TMS / auto cases | Limits smoke 1 / scenario A (stage doc `Limits.md`); no TMS dir for limits |
| NG app equivalent | Agent → Evaluation tab → Runs → **Run limits** (`run-limits-toggle`) → Tokens per run + Stop the run → Save limits → start form with the saved limits → run row (status, reason, "Token limit reached") → Scorecard (Consumption Agent / Judge) |
| Spec | [`UJ-GOVERNANCE-008-run-token-stop.js`](../../specs/governance/journeys/UJ-GOVERNANCE-008-run-token-stop.js) · `./run.sh UJ-GOVERNANCE-008` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-008 evidence](../../evidence/governance/UJ-GOVERNANCE-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (user decision: the existing LMT fixtures, `evaluation/6716_run_limits_agents/deployed_stage2_121.json`: agent 21 / version 22, suite 12, dataset 10, cases 23–27). The limits were entered and cleared in the stage UI (baseline "limits cleared": suite meta `{}` again, [j8-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-11.png)). NG mirrors LMT1: the same plain prompt and the 5 questions, an AI judge, Tokens per run 300 + Stop the run. NG's agent uses ≈ 125 tokens per case (gpt-5.6-terra), so on the agent alone 300 is crossed on case 3, as in the doc.

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: plain agent (LMT1 prompt, no tools, `Ref: EVL8-1`), dataset with the 5 LMT1 questions, AI judge | existing LMT1PlainResponder 21/22, suite `LMT1 · budget` 12, dataset 10 (5 cases), dimension LMT answer correctness | fixtures exist | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-0.png) |
| 1 | Run limits → New limits: Tokens per run 300, Stop the run → Save limits | RUN LIMITS empty; Tokens per run 300, "When the run token limit is reached: Stop the run" → Save ([j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-3.png), [j8-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-4-form.png)) | saved with 300 and Stop the run, no error | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-1.png) |
| 2 | Runs: dataset + the saved limits + judge → Run evaluation | Evaluate (Version base) → run #127 | a run row "… of 5 case(s)" | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-2.png) |
| 3 | The run ends: it stops early with a reason | banner "Run stopped when the agent reached the suite's 300 token budget …" ([j8-6-banner.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-6-banner.png)); API status cancelled | status errored/cancelled (NG docs: errored), a reason naming the 300 token limit | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-3.png) |
| 4 | The banner says after how many of the 5 cases | "with 2 of 5 cases scored" (doc: 3 of 5) | "… after K of 5 cases", and K = 3 where the agent's tokens cross 300 (**P26**) | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-4.png) |
| 5 | Scorecard: only the cases up to the crossing one are scored | #23 98, #24 96, #25–#27 "—" ([j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-7.png)) | K of 5 case(s); the first K cases scored, the rest have no result | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-5.png) |
| 6 | The run stopped where the AGENT's own tokens reached the limit | Agent 300 = the limit ([j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-6.png)) | Consumption Agent ≥ 300 when it stops (**P26**) | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-6.png) |
| 7 | The headline covers only the scored cases | Total score 97 = mean(98, 96) | Overall = mean of the K scored cases | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-7.png) |
| 8 | Per-run token verdict | "PER RUN · TOKENS 300 tokens · Used 300 tokens · Within limit" ⚠ (doc: breached) | run row "Token limit reached", reason "(X of 300 tokens)", X ≥ 300 | [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-8.png) |
| 9 | Consumption: Judge shown apart from the Agent | Agent 300 / Judge 1,712 rows ([j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-6.png)) | Agent and Judge rows, each with tokens | [j8-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-9.png) |
| 10 | The limit is judged on the Agent total only | "Used 300 tokens" = Agent 300, judge 1,712 not counted ([j8-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-9.png)) | the X in the reason equals the Agent tokens, not Agent + Judge (**P26**) | [j8-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-10.png) |
| 11 | Clear Tokens per run and save | cleared in the UI, empty after reload ([j8-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j8-11.png)) | empty after a reload | [j8-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-11.png) |

Docs vs observed (old): Limits smoke 1 expects "3 of 5" and "397 > 300, breached"; the 12-18 run used 150 tokens per case (doc 113–163), so it stopped at 300 on case 2 and its verdict read "Within limit" (stop `≥`, verdict `>`). The status word "Cancelled" is not shown in the run view (only the API status and the banner).
⚠ new docs (`apps/elitea-docs/src/content/docs/menus/agents.mdx:161`): Stop the run "ends as errored, says which limit it reached, and keeps the cases it scored" (old: Cancelled) — parity difference. NG's reason is "the run's token limit was reached (566 of 300 tokens): the run stopped after 2 of 5 cases" (no "cases scored" banner on the scorecard; the scorecard shows "2 of 5 case(s)").

Control run for J8: the same run's Consumption card splits the 566 tokens: Agent 254 (2 calls) + Judge 618 (2 calls) = 872 after case 2; the stop value 566 = case 1 agent 126 + case 1 judge 312 + case 2 agent 128 (per-case analytics of run 47), so the limit counted the judge; it was only read before case 3 because the gateway log lags (limits.go: "a gateway log written a moment late is counted at the next check") — on the agent alone it would have been crossed on case 3. Probe run 45 (no limits, same prompt): agent 77–96 / judge 238–263 tokens per case — the judge is 2–3× the agent on every case, so any limit that counts it stops ~3× too early. NG code: `services/elitea-main/internal/infra/db/repos/eval_usage.go:69-71` (run usage = every call with the prefix `eval:<run>:`, i.e. `case` AND `judge`), checked in `api/v2/evaluation/limits.go:125-141` (`beforeCase`); NG docs say nothing about the judge being in or out.

New-app fixtures J8 (run 12181859, project 15): agent `QA5-evl8-plain-12181859` 65 (version 74), dataset `qa5-evl8-12181859` 23 (cases 48–52), dimension 32, saved limits `qa5-evl8-stop-12181859` (Tokens per run cleared at step 11), eval run 47. Try 1 (12181854, limit 200, KNOWN): agent 64, dataset 22 (cases 43–47), dimension 31, limits `qa5-evl8-stop-12181854`, run 46. Calibration probe agent 63 / dataset 21 / dimension 30 / run 45 (deleted; run 45 kept). Marker `Ref: EVL8-1-<run>`.
Old-app fixtures J8 (stage2 121, existing): LMT1PlainResponder 21 / suite `LMT1 · budget` 12; new run #127 (scenario A). Suite 12 limits cleared again (meta `{}`).
