# UJ-GOVERNANCE-014 — Fix what failed with AI: latest run

**KNOWN** · run `12190001` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-014](../../journeys/governance/UJ-GOVERNANCE-014-enhance-with-ai.md) · spec: [UJ-GOVERNANCE-014-enhance-with-ai.js](../../specs/governance/journeys/UJ-GOVERNANCE-014-enhance-with-ai.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-014.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-014-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P34** reproduced · **P35** reproduced

## Step 0 ✔ Seed fixtures (API): agent v1 with wrong instructions (French), dataset 3 cases (Australia expected "Sydney"), 2 AI dimensions


![UJ-GOVERNANCE-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-0.png)

## Step 1 ✔ v1 → Runs: run the dataset on both dimensions: finished, 3 of 3 cases, a low score (english missed)

- ℹ run 1 row → "finished\n3 of 3 case(s)\nScore 33.33\nScorecard"
- ✔ the editor runs v1 → "v1 – 19.12.2026"
- ✔ the v1 run finished with 3 of 3 cases and a score below 70 (old run #194: 50) → "finished\n3 of 3 case(s)\nScore 33.33\nScorecard"

![UJ-GOVERNANCE-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-1.png)
![UJ-GOVERNANCE-014-1-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-1-done.png)
![UJ-GOVERNANCE-014-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-1-form.png)

## Step 2 ✔ Open the scorecard: the run has missed results and offers "Enhance with AI"

- ℹ results → "Case 87 100 / 100 The agent identifies Paris as the capital of France, matching the expected answer. | Case 87 0 / 100 The answer is written in French rather than English, violating the English-only requirement. | Case 88 100 / 100 The agent answer identifies Tokyo as the capital of Japan, matching
- ✔ 6 results, the english ones scored 0 (answers in French) → "Case 87 100 / 100 The agent identifies Paris as the capital of France, matching the expected answer. | Case 87 0 / 100 The answer is written in French rather than English, violating the English-only requirement. | Case 88 100 / 100 The agent answer identifies Tokyo as the capital of Japan, matching
- ✔ the scorecard offers "Enhance with AI" → "Enhance with AI"

![UJ-GOVERNANCE-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-2.png)
![UJ-GOVERNANCE-014-2-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-2-scorecard.png)

## Step 3 ✘ Enhance with AI: "Analysing the run", then a diagnosis "Based on N of M missed result(s)" that cites the failed cases

- ℹ analysing state seen → "true"
- ℹ summary → "The agent followed its instruction to answer in French, but this conflicts with the English-only product requirement. It correctly identified Canberra as Australia's capital, while that case's expected answer incorrectly listed Sydney."
- ✔ the proposal arrives with no error → "The agent followed its instruction to answer in French, but this conflicts with the English-only product requirement. It correctly identified Canberra as Australia's capital, while that case's expected answer incorrectly listed Sydney."
- ✘ an Analysis shows the coverage stats and the missed cases (old: Cases evaluated / Targets missed / Dimensions with gaps / Cases below target) `[P34]` → "Enhance with AI The agent followed its instruction to answer in French, but this conflicts with the English-only product requirement. It correctly identified Canberra as Australia's capital, while that case's expected answer incorrectly listed Sydney. Based on 4 of 4 missed result(s). 1 Instruction
- ✔ the evidence line reads "Based on N of M missed result(s)" → "Based on 4 of 4 missed result(s)."
- ✔ the diagnosis cites the failed cases (by id or by their input, old: "cases #101 and #103") → "The agent followed its instruction to answer in French, but this conflicts with the English-only product requirement. It correctly identified Canberra as Australia's capital, while that case's expected answer incorrectly listed Sydney."

![UJ-GOVERNANCE-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-3.png)
![UJ-GOVERNANCE-014-3-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-3-analysis.png)

## Step 4 ✔ Instructions step: a diff from "Answer in French" to English, with a rationale that cites the failed cases

- ℹ instruction step → "Revise the language instruction to satisfy the English-only scoring requirement while retaining concise, capital-focused answers. - You answer questions about capital cities for English-speaking travellers who do not read French. Answer in French. Answer in one short sentence that names the capital
- ✔ an instruction change is proposed (old: Instructions update "Answer in French" → "Answer in English") → "Revise the language instruction to satisfy the English-only scoring requirement while retaining concise, capital-focused answers. - You answer questions about capital cities for English-speaking trave"
- ✔ the proposed text answers in English and keeps this run's marker → "Revise the language instruction to satisfy the English-only scoring requirement while retaining concise, capital-focused answers. - You answer questions about capital cities for English-speaking travellers who do not read French. Answer in French. Answer in one short sentence that names the capital
- ✔ the rationale points at the failed cases or the missed dimension → "Revise the language instruction to satisfy the English-only scoring requirement while retaining concise, capital-focused answers. - You answer questions about capital cities for English-speaking travellers who do not read French. Answer in French. Answer in one short sentence that names the capital
- ℹ instruction rationale names a failed case (model text; old: "cases #101 and #103") → "no: Revise the language instruction to satisfy the English-only scoring requirement while retaining concise, capital-focused answers."
- ✔ the instruction change is pre-accepted: "Create a draft version with these instructions" ticked → "1"

![UJ-GOVERNANCE-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-4.png)
![UJ-GOVERNANCE-014-4-instructions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-4-instructions.png)

## Step 5 ✔ Rubrics and targets, Expected outputs: reject every dimension and case change (keep only the instruction fix)

- ℹ dimension changes → "none"
- ℹ case changes → "Case 89 What is the capital of Australia? - Sydney is the capital of Australia. + Canberra is the capital of Australia. Canberra, not Sydney, is the capital city of Australia; the agent's city identification was correct. Apply this change"
- ✔ the Australia case gets an expected-output fix (old: "Sydney" → "Canberra") → "Case 89 What is the capital of Australia? - Sydney is the capital of Australia. + Canberra is the capital of Australia. Canberra, not Sydney, is the capital city of Australia; the agent's city identification was correct. Apply this change"
- ✔ every dimension and case change is now unticked → "0 dim / 1 case"

![UJ-GOVERNANCE-014-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-5.png)
![UJ-GOVERNANCE-014-5-cases.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-5-cases.png)
![UJ-GOVERNANCE-014-5-dimensions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-5-dimensions.png)

## Step 6 ✔ Review and save: "Will save: 1 instruction draft, 0 … 0 …" → Save accepted changes → a draft version is created

- ✔ the review says only the instruction draft will be saved → "Will save: 1 instruction draft, 0 dimension change(s), 0 expected-output change(s)."
- ✔ "Agent instructions saved." and "Draft version … created. It is not published." → "Agent instructions saved.Draft version eval-fix-77-mxth6x4z created. It is not published.Request publish"
- ✔ nothing else was saved (no dimension / case row in the outcome) → "Agent instructions saved.Draft version eval-fix-77-mxth6x4z created. It is not published.Request publish"

![UJ-GOVERNANCE-014-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-6.png)
![UJ-GOVERNANCE-014-6-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-6-saved.png)

## Step 7 ✘ The original version is unchanged: v1 still says "Answer in French"; the draft says English

- ℹ versions → "eval-fix-77-mxth6x4z – 19.12.2026 Aliaksandr Valadzko · Dec 19, 2026, 12:03 AM | v1 – 19.12.2026 Aliaksandr Valadzko · Dec 19, 2026, 12:01 AM | Set as default | Delete version"
- ✘ the draft can be named by the user (old: "Create version" Name dialog → "enhanced-from-eval") `[P35]` → "eval-fix-77-mxth6x4z"
- ✔ the version list has v1 and the new draft → "eval-fix-77-mxth6x4z – 19.12.2026 Aliaksandr Valadzko · Dec 19, 2026, 12:03 AM | v1 – 19.12.2026 Aliaksandr Valadzko · Dec 19, 2026, 12:01 AM | Set as default | Delete version"
- ✔ v1 instructions are unchanged ("Answer in French.") → "You answer questions about capital cities for English-speaking travellers who do not read French. Answer in French. Answer in one short sentence that names the capital. (Ref: EVL14-1-12190001)"
- ✔ the draft version holds the accepted instructions (English, same marker) → "You answer questions about capital cities for English-speaking travellers. Answer in English. Use one short sentence that correctly names the capital city. (Ref: EVL14-1-12190001)"

![UJ-GOVERNANCE-014-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-7.png)
![UJ-GOVERNANCE-014-7-draft.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-7-draft.png)
![UJ-GOVERNANCE-014-7-v1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-7-v1.png)

## Step 8 ✔ The rejected dataset fix was not applied: the Australia case still expects "Sydney"

- ✔ the Australia expected output is still "Sydney is the capital of Australia." → "Expected: Sydney is the capital of Australia."

![UJ-GOVERNANCE-014-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-8.png)
![UJ-GOVERNANCE-014-8-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-8-case.png)

## Step 9 ✔ Re-run the draft version on the same dataset and dimensions: it scores higher than v1

- ℹ scores → "v1 33.33 → draft 83.33"
- ✔ the editor runs the draft version → "eval-fix-77-mxth6x4z – 19.12.2026"
- ✔ the draft run finished with 3 of 3 cases and a higher score than v1 (old: 50 → 83.33) → "33.33 → finished\n3 of 3 case(s)\nScore 83.33\nScorecard"

![UJ-GOVERNANCE-014-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-9.png)
![UJ-GOVERNANCE-014-9-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-9-done.png)
![UJ-GOVERNANCE-014-9-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-9-form.png)

## Step 10 ✔ Draft scorecard: compared with the v1 run, the gain is shown (overall up, english up)

- ℹ comparison → "Compared with the previous run Against run 77 (one call per case, version 96, 2026-12-18) Overall score +50.0 Latency p50 +1.6 s Cost per case n/a qa5-evl14-correct-12190001: 0.0 qa5-evl14-english-12190001: +100.0"
- ✔ the comparison is against the v1 run (old: History "+33.33" vs Run #194) → "Compared with the previous run Against run 77 (one call per case, version 96, 2026-12-18) Overall score +50.0 Latency p50 +1.6 s Cost per case n/a qa5-evl14-correct-12190001: 0.0 qa5-evl14-english-121"
- ✔ Overall score reads a positive delta → "Overall score +50.0"
- ✔ the english dimension reads a positive delta → "+100.0"

![UJ-GOVERNANCE-014-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-10.png)
![UJ-GOVERNANCE-014-10-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-014-10-comparison.png)

