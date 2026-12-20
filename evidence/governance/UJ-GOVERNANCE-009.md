# UJ-GOVERNANCE-009 — Get a cost verdict I can trust: latest run

**KNOWN** · run `12181946` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-009](../../journeys/governance/UJ-GOVERNANCE-009-report-cost-verdict.md) · spec: [UJ-GOVERNANCE-009-report-cost-verdict.js](../../specs/governance/journeys/UJ-GOVERNANCE-009-report-cost-verdict.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-009.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P10** reproduced · **P26** reproduced · **P27** reproduced · **P28** reproduced

## Step 0 ✔ Seed fixtures (API): plain agent (no tools), dataset with the 5 LMT1 questions, AI judge

- ℹ cases → "58,59,60,61,62"

![UJ-GOVERNANCE-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-0.png)

## Step 1 ✘ Run limits → New limits: only Cost per run → a hint says cost is checked after the run and cannot stop it

- ℹ panel text (cost only) → "Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call that crosses it. Tokens are prompt plus completion tokens; costs are estimates from the price list. Saved limits Saved limits Name Name How a case runs One model call (instructi
- ✘ a hint says cost limits are checked after the run and a run token limit is needed to stop early (old: "Cost limits are checked after the run; add a run token limit to stop early.") `[P28]` → "Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call that crosses it. Tokens are prompt plus completion tokens; costs are estimates from the price list. Saved limits Saved limits Name Name How a case runs One model call (instructi

![UJ-GOVERNANCE-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-1.png)
![UJ-GOVERNANCE-009-1-cost-only.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-1-cost-only.png)

## Step 2 ✘ Enter Tokens per case, Cost per case, Tokens per run, Cost per run and choose Only report → a hint says the run limit only reports

- ℹ panel text (4 limits, report) → "Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call that crosses it. Tokens are prompt plus completion tokens; costs are estimates from the price list. Saved limits Saved limits Name Name How a case runs One model call (instructi
- ✘ a hint says the run token limit only reports and to choose "Stop the run" to stop early (old: "…the run token limit only reports; set it to stop the run to stop early.") `[P28]` → "Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call that crosses it. Tokens are prompt plus completion tokens; costs are estimates from the price list. Saved limits Saved limits Name Name How a case runs One model call (instructi

![UJ-GOVERNANCE-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-2.png)
![UJ-GOVERNANCE-009-2-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-2-report.png)

## Step 3 ✔ Save limits, reload and reopen them: all 4 values and "Only report" are kept

- ✔ after a reload the saved limits read 110 / 0.0008 / 1000 / 0.002 with "Only report", no error → "110 / 0.0008 / 1000 / 0.002 · report true · saved"

![UJ-GOVERNANCE-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-3.png)
![UJ-GOVERNANCE-009-3-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-3-reloaded.png)

## Step 4 ✔ Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts

- ✔ a new run row for the 5 cases appears → "running 0 of 5 case(s) No score Scorecard Stop"

![UJ-GOVERNANCE-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-4.png)
![UJ-GOVERNANCE-009-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-4-form.png)
![UJ-GOVERNANCE-009-4-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-4-run.png)

## Step 5 ✔ The run ends Finished with all 5 cases run and no stop reason (report mode never cuts a run short)

- ℹ run row → "finished 5 of 5 case(s) Score 98 Token limit reached Scorecard"
- ✔ the run status is finished → "finished"
- ✔ the row reads "5 of 5 case(s)" → "finished 5 of 5 case(s) Score 98 Token limit reached Scorecard"
- ✔ no stop reason is shown → "none"

![UJ-GOVERNANCE-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-5.png)
![UJ-GOVERNANCE-009-5-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-5-done.png)

## Step 6 ✔ Scorecard: every case is scored (per-case limits report, they do not skip the judging)

- ℹ scorecard results → "Case 58 100 / 100 The answer matches the expected meaning, correctly describing tokens as small text units that a language model processes as input and generates as output. | Case 59 100 / 100 The answer correctly states that an LLM judge evaluates an agent’s output against criteria/rubrics and ass
- ✔ all 5 cases have a score (old: Total score 96, 5 cases, Met all targets 5) → "5 scored, 0 not scored"

![UJ-GOVERNANCE-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-6.png)
![UJ-GOVERNANCE-009-6-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-6-scorecard.png)

## Step 7 ✘ One "Over budget" view names every limit with its own verdict (Per case · tokens, Per case · cost, Per run · tokens, Per run · cost)

- ℹ run row limit note → "Token limit reached"
- ✘ the run lists each of the 4 limits with its verdict (old tooltip: "Over budget: Per case · tokens, Per case · cost, Per run · tokens, Per run · cost") `[P27]` → "listed: none · row note \"Token limit reached\""

![UJ-GOVERNANCE-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-7.png)
![UJ-GOVERNANCE-009-7-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-7-limits.png)

## Step 8 ✘ Per-case tokens are judged per case: "K of 5 cases over 110"

- ✘ the per-case token verdict says how many of the 5 cases went over (old: "130 tokens · 3 of 5 cases over") `[P27]` → "no per-case count"

![UJ-GOVERNANCE-009-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-8.png)

## Step 9 ✘ Per-run tokens are judged on the Agent total only: the agent stays under 1000, so the run token limit is not reached

- ℹ Consumption: agent / judge tokens → "580 / 1489 (agent + judge 2069)"
- ℹ run row limit note → "Token limit reached"
- ✘ with the Agent at 580 < 1000 the row does not say "Token limit reached" (old: "Used 698 tokens" = Agent, Judge 4,308 not counted) `[P26]` → "agent 580 · judge 1489 · note \"Token limit reached\""

![UJ-GOVERNANCE-009-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-9.png)
![UJ-GOVERNANCE-009-9-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-9-consumption.png)

## Step 10 ✘ Right after the run: the cost is not settled yet, so every cost verdict reads Unknown (Settling)

- ℹ Consumption card → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."
- ✘ the Consumption card says the figures are not settled yet (old: "Settling", "Checking the figures against the usage ledger") `[P10]` → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."
- ✘ the cost limits read Unknown, not a pass (old: PER CASE · COST "0 of 5 cases over, 5 unknown · Unknown", PER RUN · COST "Unknown") `[P10]` → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."

![UJ-GOVERNANCE-009-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-10.png)
![UJ-GOVERNANCE-009-10-settling.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-10-settling.png)

## Step 11 ✘ Reload once the cost is settled: the cost limits become verdicts (Settled)

- ℹ Consumption card after reload → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."
- ✘ the Consumption card says the figures are settled (old: "Settled", Agent $0.0041 / Judge $0.0106) `[P10]` → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."
- ✘ the cost limits now carry a verdict with the used cost (old: PER CASE · COST "3 of 5 cases over · Over limit", PER RUN · COST "Used $0.0041 · Over limit") `[P10]` → "Consumption Agent 580 tokens not priced 5 call(s) Judge 1,489 tokens not priced 5 call(s) Total 2,069 tokens not priced 10 call(s) Money is an estimate at the catalogue rate."

![UJ-GOVERNANCE-009-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-11.png)
![UJ-GOVERNANCE-009-11-settled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-11-settled.png)

## Step 12 ✔ Clear all 4 limits, save, reload: the saved limits are empty

- ✔ after a reload the 4 limit fields are empty → "\"\",\"\",\"\",\"\" "

![UJ-GOVERNANCE-009-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-12.png)
![UJ-GOVERNANCE-009-12-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-009-12-cleared.png)

