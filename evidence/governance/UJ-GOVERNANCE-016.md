# UJ-GOVERNANCE-016 — Keep agents scored without remembering to: latest run

**KNOWN** · run `12190126` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-016](../../journeys/governance/UJ-GOVERNANCE-016-scheduled-reeval.md) · spec: [UJ-GOVERNANCE-016-scheduled-reeval.js](../../specs/governance/journeys/UJ-GOVERNANCE-016-scheduled-reeval.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-016.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-016-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P36** reproduced · **P5** reproduced

## Step 0 ✔ Seed fixtures (API): agent v1, dataset with 2 cases, 1 AI dimension


![UJ-GOVERNANCE-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-0.png)

## Step 1 ✘ Settings → General: the project can allow (or refuse) the scheduled evaluation

- ℹ Settings → General → "Settings General Settings PROJECT General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage PERSONAL Profile Preferences AI Personality Memory Personal Tokens Devices Notifications Privacy GENERAL P Private Teammates: 1 AI CONFIGURATIONS 
- ✘ a project setting for the scheduled evaluation (old: "Evaluate agents from chat history", Default dataset "Used by the scheduled evaluation") `[P5]` → "Settings General Settings PROJECT General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage PERSONAL Profile Preferences AI Personality Memory Personal Tokens Devices Notifications Privacy GENERAL P Private Teammates: 1 AI CONFIGURATIONS 

![UJ-GOVERNANCE-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-1.png)
![UJ-GOVERNANCE-016-1-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-1-settings.png)

## Step 2 ✔ Admin → Schedules: the routine that starts the scheduled re-evaluation

- ℹ routine row → "main.release_gate Evaluates release gates whose evaluation runs finished, and starts the scheduled re-evaluation of released agents. 5m Default 12/19/2026, 1:22:17 AM 12/19/2026, 1:27:17 AM"
- ✔ the routine main.release_gate is listed: "starts the scheduled re-evaluation of released agents", schedule 5m, with a Last run → "main.release_gate Evaluates release gates whose evaluation runs finished, and starts the scheduled re-evaluation of released agents. 5m Default 12/19/2026, 1:22:17 AM 12/19/2026, 1:27:17 AM | last 12/19/2026, 1:22:17 AM"

![UJ-GOVERNANCE-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-2.png)
![UJ-GOVERNANCE-016-2-routine.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-2-routine.png)

## Step 3 ✔ Datasets → the dataset → Release gate on, correct "Score at least" 70, Re-evaluate every (days) 1 → Save

- ✔ the cadence field reads "Re-evaluate every (days)" with "Blank turns the scheduled re-evaluation off." → "Release gate Release gate suite Regression suite Dimension qa5-evl16-correct-12190126 Dimension Rule Score at least Rule Min score (0-100) Min score (0-100) Add criterion (1 of 5) Re-evaluate every (days) Re-evaluate every (days) Blank turns the scheduled re-evaluation off. Save gate settings"
- ✔ saved and read back: gate on, cadence 1 day → " | cadence 1"

![UJ-GOVERNANCE-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-3.png)
![UJ-GOVERNANCE-016-3-cadence.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-3-cadence.png)

## Step 4 ✘ The new (unpublished) agent is scored on the schedule (old: queued "new", trigger scheduled)

- ℹ scheduler passes waited (Admin → Schedules Last run) → {"seen": 1, "last": "12/19/2026, 1:32:17 AM", "waited": 255}
- ✔ a scheduler pass happened (Last run moved) → {"seen": 1, "last": "12/19/2026, 1:32:17 AM", "waited": 255}
- ✘ the scheduler started a run of the new version (old: new / changed versions are queued) `[P36]` → {"before": 0, "after": 0, "added": []}

![UJ-GOVERNANCE-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-4.png)
![UJ-GOVERNANCE-016-4-no-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-4-no-run.png)

## Step 5 ✔ Publish v1 (low risk tier): ⋮ → Publish → wizard → Validation → Publish: "published to the Catalog"

- ✔ v1 is published (notice "This version is published…") → "This version is published to the Catalog."

![UJ-GOVERNANCE-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-5.png)
![UJ-GOVERNANCE-016-5-published.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-5-published.png)

## Step 6 ✔ Wait for the scheduler: it starts a run of the published release by itself (no Run evaluation click)

- ℹ scheduled run row → {"waited": 269, "schedRun": "81", "row": "finished\n2 of 2 case(s)\nScore 100\nScorecard"}
- ✔ a run nobody started appears in Runs within ~15 min of publishing, and finishes with 2 of 2 cases → {"waited": 269, "schedRun": "81", "row": "finished\n2 of 2 case(s)\nScore 100\nScorecard"}

![UJ-GOVERNANCE-016-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-6.png)
![UJ-GOVERNANCE-016-6-scheduled-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-6-scheduled-run.png)

## Step 7 ✘ The scheduled run says it was scheduled (old badge "Scheduled": "Started by the scheduled evaluation")

- ℹ row + scorecard → "finished 2 of 2 case(s) Score 100 Scorecard || Scorecard 2 of 2 case(s)Overall 100 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used. Consumption Agent 118 tokens not priced 2 call(s) Judge 459 tokens not priced 2 call(s) Total 577 tokens not p
- ✘ the run row or its scorecard names the trigger "Scheduled" `[P5]` → "finished 2 of 2 case(s) Score 100 Scorecard || Scorecard 2 of 2 case(s)Overall 100 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used. Consumption Agent 118 tokens not priced 2 call(s) Judge 45"

![UJ-GOVERNANCE-016-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-7.png)
![UJ-GOVERNANCE-016-7-trigger.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-7-trigger.png)

## Step 8 ✔ Cleanup: release gate off (the cadence goes with it) → Save

- ✔ the gate reads back off and the cadence field is gone → {"on": false, "cadShown": 0}

![UJ-GOVERNANCE-016-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-8.png)
![UJ-GOVERNANCE-016-8-gate-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-8-gate-off.png)

## Step 9 ✔ Cleanup: unpublish v1 from the Catalog

- ✔ v1 is unpublished (notice "This version is no longer published.", no error) → "This version is no longer published."

![UJ-GOVERNANCE-016-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-9.png)
![UJ-GOVERNANCE-016-9-unpublished.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-016-9-unpublished.png)

