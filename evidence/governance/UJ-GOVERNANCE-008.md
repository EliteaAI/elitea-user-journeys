# UJ-GOVERNANCE-008 — Stop a run before it overspends: latest run

**KNOWN** · run `12181859` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-GOVERNANCE-008](../../journeys/governance/UJ-GOVERNANCE-008-run-token-stop.md) · spec: [UJ-GOVERNANCE-008-run-token-stop.js](../../specs/governance/journeys/UJ-GOVERNANCE-008-run-token-stop.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-008.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P26** reproduced

## Step 0 ✔ Seed fixtures (API): plain agent (no tools), dataset with the 5 LMT1 questions, AI judge

- ℹ cases → "48,49,50,51,52"

![UJ-GOVERNANCE-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-0.png)

## Step 1 ✔ Run limits → New limits: Tokens per run 300, Stop the run → Save limits

- ✔ the limits are saved with Tokens per run 300 and "Stop the run", no error → "300 · stop true · saved"

![UJ-GOVERNANCE-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-1.png)
![UJ-GOVERNANCE-008-1-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-1-limits.png)

## Step 2 ✔ Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts

- ✔ a new run row for the 5 cases appears → "running 0 of 5 case(s) No score Scorecard Stop"

![UJ-GOVERNANCE-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-2.png)
![UJ-GOVERNANCE-008-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-2-form.png)
![UJ-GOVERNANCE-008-2-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-2-run.png)

## Step 3 ✔ The run ends: it stops early with a reason

- ℹ run row → "errored 2 of 5 case(s) Score 100 Token limit reached the run's token limit was reached (566 of 300 tokens): the run stopped after 2 of 5 cases Scorecard"
- ℹ status label (old: Cancelled; NG docs: errored) → "errored"
- ✔ the run did not finish all cases: it stopped (errored or cancelled), not "finished" → "errored"
- ✔ the stop reason names the run token limit of 300 → "the run's token limit was reached (566 of 300 tokens): the run stopped after 2 of 5 cases"

![UJ-GOVERNANCE-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-3.png)
![UJ-GOVERNANCE-008-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-3-done.png)

## Step 4 ✘ The banner says after how many of the 5 cases it stopped

- ✔ the reason says "… after K of 5 cases" (old: "with 2 of 5 cases scored") → "the run's token limit was reached (566 of 300 tokens): the run stopped after 2 of 5 cases"
- ✘ it stopped after case 3 of 5, where the agent's own tokens cross 300 (doc scenario A: "3 of 5") `[P26]` → "after 2 of 5"

![UJ-GOVERNANCE-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-4.png)

## Step 5 ✔ Scorecard: only the cases up to the crossing one are scored, the later ones have no score

- ℹ scorecard results → "Case 48 100 / 100 The answer correctly defines a token as a unit of text, including words or parts of words, that an LLM processes and generates. | Case 49 100 / 100 The answer correctly states that an LLM judge evaluates an agent's output against specified criteria/rubrics and assigns a score or f
- ✔ the scorecard progress reads "2 of 5 case(s)" → "2 of 5 case(s)"
- ✔ exactly the first 2 case(s) have a score, the crossing case included → "scored 48,49 (100,100)"
- ✔ the cases after the stop have no result and no score → "not run: 50,51,52"

![UJ-GOVERNANCE-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-5.png)
![UJ-GOVERNANCE-008-5-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-5-scorecard.png)

## Step 6 ✘ The run stopped on the case where the AGENT's own tokens reached the limit

- ℹ Consumption: agent / judge tokens → "254 / 618"
- ✘ the agent used at least the 300-token limit before the run stopped (old: Agent 300 at the 300 limit) `[P26]` → "agent 254 tokens after 2 case(s)"

![UJ-GOVERNANCE-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-6.png)
![UJ-GOVERNANCE-008-6-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-6-consumption.png)

## Step 7 ✔ The headline covers only the scored cases

- ✔ the headline equals the mean of the 2 scored case(s) (old: Total score 97 = mean of 98 and 96) → "Overall 100 / 100 · mean 100.00"

![UJ-GOVERNANCE-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-7.png)
![UJ-GOVERNANCE-008-7-headline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-7-headline.png)

## Step 8 ✔ Per-run token verdict: the limit and the used tokens, breached

- ✔ the run row says "Token limit reached" → "Token limit reached"
- ✔ the reason gives the used tokens over the limit ("X of 300 tokens", X ≥ 300) → "the run's token limit was reached (566 of 300 tokens): the run stopped after 2 of 5 cases"

![UJ-GOVERNANCE-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-8.png)
![UJ-GOVERNANCE-008-8-verdict.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-8-verdict.png)

## Step 9 ✔ Consumption: Judge shown apart from the Agent

- ✔ Consumption lists the Agent and the Judge rows separately, each with its tokens → "agent 254 · judge 618"

![UJ-GOVERNANCE-008-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-9.png)
![UJ-GOVERNANCE-008-9-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-9-consumption.png)

## Step 10 ✘ The value the limit was judged on is the Agent total only (judge excluded)

- ℹ stop value vs agent / agent + judge → "566 vs 254 / 872"
- ✘ the used tokens in the stop reason are the agent's, not the agent's plus the judge's (old: "Used 300 tokens" = Agent 300) `[P26]` → "stop value 566 · agent 254 · judge 618"

![UJ-GOVERNANCE-008-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-10.png)

## Step 11 ✔ Clear Tokens per run on the saved limits and save: the limits are empty

- ✔ after a reload the saved limits have no Tokens per run → "\"\" "

![UJ-GOVERNANCE-008-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-11.png)
![UJ-GOVERNANCE-008-11-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-008-11-cleared.png)

