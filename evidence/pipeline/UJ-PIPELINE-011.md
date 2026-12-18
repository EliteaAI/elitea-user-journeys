# UJ-PIPELINE-011 — Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger: latest run

**KNOWN** · run `12181219` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN (spec on disk newer; 0868, 0887 by hand)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-011](../../journeys/pipeline/UJ-PIPELINE-011-triggers-types-defaults-resets.md) · spec: [UJ-PIPELINE-011-triggers-types-defaults-resets.js](../../specs/pipeline/journeys/UJ-PIPELINE-011-triggers-types-defaults-resets.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-011.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** not reproduced · **D4** reproduced · **D5** reproduced

## Step 0 ✔ Seed fixtures (API)

- ℹ Code-node fixture refused by NG (BLOCKED, environment) → "Error: fixture pipeline QA5-j11-code-12181219: HTTP 422 {\"error\":\"Node \\\"CodeA\\\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deploymen"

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

- ✘ the editor warns that scheduled runs cannot answer at a person-input step `[D1]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nQA5-J6-swarm2-12181212\nFinished\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nQA5-J6-swarm-12181212\nF"
- ✘ after reload the dropdown still names a trigger (not "None") `[D1]` → "None"

![UJ-PIPELINE-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-4.png)
![UJ-PIPELINE-011-4-after-printer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-4-after-printer.png)

## Step 5 ✔ Edits keep a Webhook trigger (0867, 0868)

- ℹ Information row right after Save (before reload): not refreshed yet → ""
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
- ✔ the Webhook settings modal opens → "Edit webhook settings"
- ✔ a Payload Format section is shown → "modal"
- ✔ the Custom example curl names a secret header → "\ncurl -X POST \"https://demo.elitea.ai/api/v2/pipeline_trigger/20/10c2614d16485c16b70f17c247b761ad\" \\\n  -H \"Content-Type: application/json\" \\\n  -H \"Authorization"
- ✔ the secret can be revealed again (dev shows it once) → "Reveal secret button"
- ✔ the GitHub example curl uses X-Hub-Signature-256 `[D3]` → "\nBODY='{\"ref\": \"refs/heads/main\"}'\nSIGNATURE=$(printf '%s' \"$BODY\" | openssl dgst -sha256 -hmac \"<your_secret>\" | awk '{print $2}')\ncurl -X POST \"https://demo.elitea.ai/api/v2/pipeline_trigger/20/a0c8"

![UJ-PIPELINE-011-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-9.png)
![UJ-PIPELINE-011-9-github-curl.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-9-github-curl.png)

## Step 10 ✔ Code node as the entry point still has the Trigger dropdown (2005)

- ℹ step 10 BLOCKED: demo has no code sandbox, a Code node pipeline cannot be saved → "HTTP 422"

![UJ-PIPELINE-011-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-10.png)

## Step 11 ✔ Webhook to Chat Message clears the webhook row (0877)

- ✔ the Webhook row appears → "row under Trigger"
- ✔ switching back to Chat Message clears the Webhook row → "rows under Trigger"

![UJ-PIPELINE-011-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-11.png)
![UJ-PIPELINE-011-11-webhook-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-11-webhook-cleared.png)

## Step 12 ✔ Chat Message stays through the 5 edits (0866)

- ✔ the new state variable is kept → "State button"
- ✔ Chat Message trigger is unchanged after the five edits and a reload → "(no Trigger row, D2)"
- ✔ the entry point switch was kept after reload → "Make Entrypoint not offered on the entry node"

![UJ-PIPELINE-011-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-12.png)
![UJ-PIPELINE-011-12-edits-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-12-edits-done.png)

## Step 13 ✔ Schedule trigger stays through the edits (0867)

- ✔ the Schedule trigger survives non-entry edit, new LLM node, state variable, entry switch and reload → "Schedule"

![UJ-PIPELINE-011-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-13.png)
![UJ-PIPELINE-011-13-schedule-edits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-13-schedule-edits.png)

## Step 14 ✔ Entry node name, fields and structured output keep the trigger (0868)

- ℹ Structured output switch not found in the node panel → "step 14"
- ✔ the Webhook trigger survives entry rename, field edit and structured output toggle after reload → "Webhook"

![UJ-PIPELINE-011-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-14.png)
![UJ-PIPELINE-011-14-entry-edits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-14-entry-edits.png)
![UJ-PIPELINE-011-14-structured-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-14-structured-on.png)

## Step 15 ✔ New version, then a new trigger on it (0876)

- ✔ the new version of a Webhook pipeline starts at Chat Message (webhook config reset) → "Chat Message"
- ✔ the new version carries no webhook row → "rows under Trigger"
- ✔ a new Webhook trigger can be saved on the new version → "row under Trigger"
- ✔ Information shows the Webhook trigger on the new version after reload → "Webhook"

![UJ-PIPELINE-011-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-15.png)
![UJ-PIPELINE-011-15-new-trigger-v4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-15-new-trigger-v4.png)

## Step 16 ✘ A pipeline with no Entrypoint (0871)

- ✔ no node is marked Entrypoint → "canvas"
- ✘ Information shows "Trigger: Chat Message" (dev prints it for a pipeline without an Entrypoint) `[D2]` → ""

![UJ-PIPELINE-011-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-16.png)
![UJ-PIPELINE-011-16-no-entrypoint.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-011-16-no-entrypoint.png)

