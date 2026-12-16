# UJ-PIPELINE-011 — Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger: latest run

**KNOWN** · run `12151608` · published 2026-12-15 12:45 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-011](../../journeys/pipeline/UJ-PIPELINE-011-triggers-types-defaults-resets.md) · spec: [UJ-PIPELINE-011-triggers-types-defaults-resets.js](../../specs/pipeline/journeys/UJ-PIPELINE-011-triggers-types-defaults-resets.js) · report: [2026-12-14-bhargavipatel22.md](../../reports/pipeline/2026-12-14-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-011.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D4** reproduced · **D5** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-0.png)

## Step 1 ✘ Trigger dropdown on the Entrypoint node only (0889, 2005, 2041)

- ✔ the Entrypoint node has a Trigger field → "Trigger combobox"
- ✔ the default trigger is Chat Message → "Chat Message"
- ✘ the dropdown offers Chat Message only (dev; Schedules and Webhooks are separate) `[D4]` → ["Chat Message", "Schedule", "Webhook"]
- ✔ a non-Entrypoint node has no Trigger field → "Step2 panel"
- ✘ Information shows "Trigger: Chat Message" `[D2]` → ""

![UJ-PIPELINE-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-1.png)
![UJ-PIPELINE-011-1-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-1-options.png)

## Step 2 ✘ Trigger field on the node card (0888)

- ✔ the Trigger field has an info icon → "icons next to the Trigger label"
- ✘ a banner under Trigger points to Schedules and Webhooks (dev) `[D5]` → "banner text"

![UJ-PIPELINE-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-2.png)

## Step 3 ✔ Chat Message stays after changes and a new version (0866, 0887 step 2)

- ✔ no extra trigger fields under Chat Message → "panel under Trigger"
- ✔ the new version still shows Chat Message → "Chat Message"

![UJ-PIPELINE-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-3.png)

## Step 4 ✘ Printer node on a pipeline with a Schedule trigger (0865)

- ✘ the editor warns that scheduled runs cannot answer at a person-input step `[D1]` → "P\nProject:\nPrivate\nChats\nToday\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj"
- ✘ after reload the dropdown still names a trigger (not "None") `[D1]` → "None"

![UJ-PIPELINE-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-4.png)
![UJ-PIPELINE-011-4-after-printer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-4-after-printer.png)

## Step 5 ✔ Edits keep a Webhook trigger (0867, 0868)

- ✔ Information shows the Webhook trigger after Save → "Webhook"
- ✔ the Webhook trigger survives non-entry edit, entry rename, a new LLM node and reload → "Webhook"

![UJ-PIPELINE-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-5.png)
![UJ-PIPELINE-011-5-after-edits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-5-after-edits.png)

## Step 6 ✔ Save as new version resets Schedule (0876)

- ✔ the new version starts at Chat Message → "Chat Message"
- ✔ the new version carries no schedule row → "rows under Trigger"

![UJ-PIPELINE-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-6.png)

## Step 7 ✔ Switch Schedule to Chat Message clears the rows (0877)

- ✔ the Schedule row appears → "row under Trigger"
- ✔ switching back to Chat Message clears the Schedule row → "rows under Trigger"

![UJ-PIPELINE-011-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-7.png)

## Step 8 ✘ A pipeline that was never edited shows its trigger (0871)

- ✘ Information shows "Trigger: Chat Message" `[D2]` → ""

![UJ-PIPELINE-011-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-8.png)

## Step 9 ✔ Webhook settings, YAML exclusion (0875, 0882)

- ✔ the YAML has no trigger, webhook, secret or cron fields → "yaml"
- ℹ webhook modal did not open → "step 9"

![UJ-PIPELINE-011-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-9.png)

