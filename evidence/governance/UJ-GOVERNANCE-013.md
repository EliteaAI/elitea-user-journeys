# UJ-GOVERNANCE-013 — Only ship a version that is not worse: latest run

**KNOWN** · run `12182309` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-013](../../journeys/governance/UJ-GOVERNANCE-013-release-gate.md) · spec: [UJ-GOVERNANCE-013-release-gate.js](../../specs/governance/journeys/UJ-GOVERNANCE-013-release-gate.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-013.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P14** reproduced

## Step 0 ✔ Seed fixtures (API): agent v1 / v2 (regressed) / v3 (fixed), dataset with 2 cases, 2 AI dimensions (weight 1)


![UJ-GOVERNANCE-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-0.png)

## Step 1 ✔ v1 → Runs: run the dataset on both dimensions: finished, 2 of 2 cases, Score 100

- ✔ the editor runs v1 → "v1 – 18.12.2026"
- ✔ the v1 run finished with 2 of 2 cases and Score 100 → "finished\n2 of 2 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-1.png)
![UJ-GOVERNANCE-013-1-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-1-done.png)
![UJ-GOVERNANCE-013-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-1-form.png)

## Step 2 ✔ v2 (regressed) → the same dataset and dimensions: finished, 2 of 2 cases, Score 50

- ✔ the editor runs v2 → "v2 – 18.12.2026"
- ✔ the v2 run finished with 2 of 2 cases and Score 50 (wrong capital) → "finished\n2 of 2 case(s)\nScore 50\nScorecard"

![UJ-GOVERNANCE-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-2.png)
![UJ-GOVERNANCE-013-2-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-2-done.png)
![UJ-GOVERNANCE-013-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-2-form.png)

## Step 3 ✔ v2 scorecard: compared with the v1 run, the drop is shown per dimension

- ℹ comparison → "Compared with the previous run Against run 67 (one call per case, version 88, 2026-12-18) Overall score -50.0 Latency p50 +172 ms Cost per case n/a qa5-evl13-correct-12182309: -100.0 qa5-evl13-english-12182309: 0.0"
- ✔ the comparison is against the v1 run (old: "vs Run #188, the previous scored run") → "Compared with the previous run Against run 67 (one call per case, version 88, 2026-12-18) Overall score -50.0 Latency p50 +172 ms Cost per case n/a qa5-evl13-correct-12182309: -100.0 qa5-evl13-english"
- ✔ Overall score reads -50 (old Results History "-50") → "Overall score -50.0"
- ✔ the correct dimension reads -100, the english dimension 0 (regression per dimension) → "-100.0 | 0.0"

![UJ-GOVERNANCE-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-3.png)
![UJ-GOVERNANCE-013-3-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-3-comparison.png)

## Step 4 ✘ Verdict for v2: Passed / Warning / Failed (old Monitoring: Warning · 1 target(s) missed)

- ✘ the v2 run (or the agent) shows a Passed / Warning / Failed verdict with its reason `[P14]` → "finished 2 of 2 case(s) Score 50 Scorecard || Scorecard 2 of 2 case(s)Overall 50 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used. Consumption Agent 137 tokens not priced 2 call(s) Judge 928 tokens not priced 4 call(s) Total 1,065 tokens not p

![UJ-GOVERNANCE-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-4.png)
![UJ-GOVERNANCE-013-4-verdict.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-4-verdict.png)

## Step 5 ✔ Publish v1 (low risk tier): ⋮ → Publish → wizard → Validation → Publish: "published to the Catalog"

- ℹ validation → "Publish version Preparation Validation Publishing WARNValidation WARN for version 88 Warnings agent: QA5-evl13-gate-12182309 (v1)no conversation starters — users won't know how to begin Recommendations consider a semantic version like 1.0.0 instead of 'qa5-evl13-v1-12182309' Cancel Publish"
- ✔ v1 is published (notice "This version is published…") → "This version is published to the Catalog."

![UJ-GOVERNANCE-013-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-5.png)
![UJ-GOVERNANCE-013-5-published.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-5-published.png)
![UJ-GOVERNANCE-013-5-validation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-5-validation.png)

## Step 6 ✔ Governance → Registry: raise the risk tier to Medium → Save

- ✔ the registry shows risk tier Medium, saved without error → "Medium "

![UJ-GOVERNANCE-013-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-6.png)
![UJ-GOVERNANCE-013-6-tier.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-6-tier.png)

## Step 7 ✔ Datasets → the dataset → Release gate: on, regression suite, english "Score at least" 70, correct "Drop at most" 10 → Save

- ✔ the criteria fields read "Min score (0-100)" and "Max drop (points)" → "Release gate Release gate suite Regression suite Dimension qa5-evl13-english-12182309 Dimension Rule Score at least Rule Min score (0-100) Min score (0-100) Dimension qa5-evl13-correct-12182309 Dimension Rule Drop at most Rule Max drop (points) Max drop (points) Add criterion (2 of 5) Re-evaluate e
- ✔ no form problem is shown, Save is enabled → ""
- ✔ the gate is saved and reads back: on, regression, 2 criteria (70 / 10) → " | Dimension qa5-evl13-english-12182309 Dimension Rule Score at least Rule Min score (0-100) Min score (0-100) | Dimension qa5-evl13-correct-12182309 Dimension Rule Drop at most Rule Max drop (points) Max drop (points) | 70,10"

![UJ-GOVERNANCE-013-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-7.png)
![UJ-GOVERNANCE-013-7-gate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-7-gate.png)

## Step 8 ✔ v2 → ⋮ → Publish opens "Request publish" (Medium tier) → Submit for approval: the request is submitted

- ℹ request outcome → "Change request #75 is Submitted. It needs 1 approval(s) before the version is published. Follow it, and the release gate, under ⋮ › Governance › Change requests."
- ✔ the request is submitted and needs 1 approval (nothing is published yet) → "Change request #75 is Submitted. It needs 1 approval(s) before the version is published. Follow it, and the release gate, under ⋮ › Governance › Change requests."

![UJ-GOVERNANCE-013-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-8.png)
![UJ-GOVERNANCE-013-8-request.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-8-request.png)

## Step 9 ✔ Governance → Change requests → v2: the release gate Failed, naming the score drop and the regressed cases

- ℹ gate failures → "dimension 43 scored 0.00, more than 10.00 points below the current release's 100.00 2 case(s) passed on the current release and fail on the candidate"
- ℹ regressed cases → "Regressed cases What is the capital of France? · 43 What is the capital of Japan? · 43"
- ✔ the gate state reads Failed → "Failed"
- ✔ a failure names a dimension dropping more than 10 points below the current release → "dimension 43 scored 0.00, more than 10.00 points below the current release's 100.00 2 case(s) passed on the current release and fail on the candidate"
- ✔ the english dimension (Score at least 70) is not among the failures → "dimension 43 scored 0.00, more than 10.00 points below the current release's 100.00 2 case(s) passed on the current release and fail on the candidate"
- ✔ the regressed cases are listed by name (France, Japan) → "Regressed cases What is the capital of France? · 43 What is the capital of Japan? · 43"

![UJ-GOVERNANCE-013-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-9.png)
![UJ-GOVERNANCE-013-9-gate-failed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-9-gate-failed.png)

## Step 10 ✔ The v2 publish is blocked: the request stays Submitted, v2 is not published

- ℹ approve as the author → "You proposed this change, so someone else must approve it."
- ✔ the request is still Submitted (not Published) while its gate is Failed → "Change request #75 · Release · Submitted QA5 J13: publish v2 (Ref: EVL13-1-12182309) Proposed by user 31 on 12/18/2026, 11:14:26 PM · version qa5-evl13-v2-12182309 · tier medium · needs 1 approval(s),"
- ✔ the v2 request is withdrawn → "Saved. The change request is now withdrawn."

![UJ-GOVERNANCE-013-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-10.png)
![UJ-GOVERNANCE-013-10-blocked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-10-blocked.png)

## Step 11 ✔ v3 (fixed) → Request publish → the gate Passed; the request waits for 1 approval

- ✔ the v3 request is submitted → "Change request #76 is Submitted. It needs 1 approval(s) before the version is published. Follow it, and the release gate, under ⋮ › Governance › Change requests."
- ✔ the v3 gate reads Passed with no failures → "Passed "
- ✔ the request needs 1 approval from another user ("Approvals (0 of 1)") → "Approvals (0 of 1) No approvals yet."

![UJ-GOVERNANCE-013-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-11.png)
![UJ-GOVERNANCE-013-11-gate-passed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-11-gate-passed.png)

## Step 12 ✔ Cleanup: withdraw the v3 request, set the tier back to Low

- ℹ tier after cleanup → "Low "
- ✔ the v3 request is withdrawn → "Saved. The change request is now withdrawn."

![UJ-GOVERNANCE-013-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-12.png)
![UJ-GOVERNANCE-013-12-cleanup.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-12-cleanup.png)

## Step 13 ✔ Cleanup: unpublish v1 from the Catalog

- ✔ v1 is unpublished (notice "This version is no longer published.", no error) → "This version is no longer published."

![UJ-GOVERNANCE-013-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-13.png)
![UJ-GOVERNANCE-013-13-unpublished.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-13-unpublished.png)

