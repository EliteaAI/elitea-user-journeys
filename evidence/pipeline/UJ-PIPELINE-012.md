# UJ-PIPELINE-012 — Start a pipeline from an external call or on a schedule: latest run

**KNOWN** · run `12151522` · published 2026-12-15 12:45 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-012](../../journeys/pipeline/UJ-PIPELINE-012-webhooks-schedules.md) · spec: [UJ-PIPELINE-012-webhooks-schedules.js](../../specs/pipeline/journeys/UJ-PIPELINE-012-webhooks-schedules.js) · report: [2026-12-14-bhargavipatel22.md](../../reports/pipeline/2026-12-14-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-012.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced · **D5** reproduced · **D6** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-0.png)

## Step 1 ✘ 0883 Webhook trigger: create the URL, look for the type choice

- ✔ a trigger URL is shown after Create trigger URL → "/api/v2/pipeline_trigger/20/<id>"
- ✔ the URL has a secret (copyable, shown) → "token present"
- ✘ a Webhook Type choice offers GitHub, GitLab and Custom `[D1]` → "type words in the panel: GitHub=false GitLab=false Custom=false"
- ✔ the URL of a custom webhook shows no /github or /gitlab suffix → "d264c093e73f"
- ✔ the Entrypoint Trigger dropdown offers Webhook and Schedule → ["Chat Message", "Schedule", "Webhook"]

![UJ-PIPELINE-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-1.png)
![UJ-PIPELINE-012-1-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-1-error.png)
![UJ-PIPELINE-012-1-triggers.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-1-triggers.png)

## Step 2 ✘ 0874 The trigger is stored: type and secret reference

- ✔ the saved trigger is a custom webhook → "{\"c\":true,\"p\":\"custom\"}"
- ✔ the secret is not returned by a read → "configured,token_id,url,auth_mode,provider,target_kind,created_by,created_at,on_approval_required"
- ✘ the webhook type can be changed to GitHub in the UI `[D1]` → "no Type control (see step 1)"

![UJ-PIPELINE-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-2.png)

## Step 3 ✔ 0869 Two pipelines have different URLs; each call starts only its own pipeline

- ✔ the two URLs are different → "differ: true"
- ✔ a call to X is accepted (2xx) → 202
- ✔ only X has a new run chat; Y has none → {"X": 1, "Y": 0}
- ✔ a call to Y is accepted (2xx) → 202
- ✔ now Y has a run chat and X still has the same number → {"X": 1, "Y": 1}

![UJ-PIPELINE-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-3.png)
![UJ-PIPELINE-012-3-chats.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-3-chats.png)

## Step 4 ✘ 0878/0879 GitLab and GitHub types: URL suffix, token and HMAC validation

- ✔ the GitHub URL ends in /github → "4/github"
- ✔ GitHub: a correct HMAC is accepted (2xx) → 202
- ✔ GitHub: a tampered HMAC is refused → 401
- ✔ GitHub: no signature header is refused → 401
- ✔ the GitLab URL ends in /gitlab → "e/gitlab"
- ✔ GitLab: the correct token is accepted (2xx) → 202
- ✔ GitLab: a wrong token is refused → 401
- ✔ GitLab: no token is refused → 401
- ✘ GitHub and GitLab can be chosen as a Type in the UI `[D1]` → "only created over the API"

![UJ-PIPELINE-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-4.png)
![UJ-PIPELINE-012-4-ghgl-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-4-ghgl-panel.png)

## Step 5 ✔ 0880 Custom webhook: authentication failures and methods

- ✔ POST without a token is refused → 401
- ✔ POST with a wrong token is refused → 401
- ✔ GET is not accepted → 401
- ✔ PUT is not accepted → 401
- ✔ DELETE is not accepted → 401
- ✔ no run chat was added by the rejected calls → 1

![UJ-PIPELINE-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-5.png)

## Step 6 ✘ 0881 Custom webhook: valid call, raw body as the run input

- ✘ X-Webhook-Token with the secret is accepted (2xx) `[D2]` → 401
- ✔ POST with the secret is accepted (2xx) at once → 202
- ✔ an empty body is accepted (2xx) → 202
- ✔ a 12 KB body is accepted (2xx) → 202
- ✘ the raw POST body is the run input: the reply repeats the marker `[D4]` → "marker not found"

![UJ-PIPELINE-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-6.png)
![UJ-PIPELINE-012-6-runchat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-6-runchat.png)

## Step 7 ✘ 0873 Run history: the webhook run shows a trigger notification

- ✘ the first message reads "[Webhook triggered: custom]" with the payload `[D3]` → "text not found; first message is empty"

![UJ-PIPELINE-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-7.png)
![UJ-PIPELINE-012-7-webhook-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-7-webhook-chat.png)

## Step 8 ✘ 0886/0884 Schedule modal: modes, validation, an automatic run

- ✔ a Schedule settings dialog opens with Cancel and Apply → "Schedule settings\nDefault\nAdvanced\nPreset\nEvery Saturday at "
- ✔ Default mode is active with Preset and Minute/Hour/Day of month fields → "Default fields"
- ✔ Advanced shows a cron text field pre-filled from the Default mode → "0 0 * * 6"
- ✔ an empty cron blocks Apply with a "required" message → "Schedule settings\nCron expression is required\nDefault\nAdvanced\nminute - hour - d"
- ✔ an invalid cron blocks Apply with a message → "Schedule settings\nInvalid minute value: \"99\"\nDefault\nAdvanced\nminute - hour - da"
- ✘ a schedule that runs more often than every 5 minutes is refused `[D5]` → "Apply enabled; text: Schedule settings\nEvery 1 minutes\nDefaul"
- ✔ the Entrypoint node shows the configured schedule → "Trigger | Schedule | Schedule: */1 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ the scheduled run started without user input and completed → "waited 84 s"

![UJ-PIPELINE-012-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8.png)
![UJ-PIPELINE-012-8-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8-invalid.png)
![UJ-PIPELINE-012-8-sched-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8-sched-run.png)

## Step 9 ✘ 0873/0872 The schedule run notification and the Information panel

- ✘ the schedule run chat reads "[Scheduled execution triggered]" `[D3]` → "text not found; first message is empty"
- ✔ Information shows Trigger: Schedule → " | Pipeline ID: | 379 | Version ID: | 414 | Trigger: | Schedule | Schedule: | */1 * * * * | Last run: | 12/15/26, 3:29 PM | Pipeline: | Show | Flo"
- ✔ Information shows the Schedule cron → " | Pipeline ID: | 379 | Version ID: | 414 | Trigger: | Schedule | Schedule: | */1 * * * * | Last run: | 12/15/26, 3:29 PM | Pipeline: | Show | Flo"
- ✔ Information shows the Last run → " | Pipeline ID: | 379 | Version ID: | 414 | Trigger: | Schedule | Schedule: | */1 * * * * | Last run: | 12/15/26, 3:29 PM | Pipeline: | Show | Flow | YAML | Node | State | End | Answer | LLM | Entrypo"
- ✘ Information shows the Timezone (the browser timezone) `[D6]` → " | Pipeline ID: | 379 | Version ID: | 414 | Trigger: | Schedule | Schedule: | */1 * * * * | Last run: | 12/15/26, 3:29 PM | Pipeline: | Show | Flow | YAML | Node | State | End | Answer | LLM | Entrypo"

![UJ-PIPELINE-012-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-9.png)
![UJ-PIPELINE-012-9-info.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-9-info.png)

## Step 10 ✘ 0885/0886/3231-3233 Change the cron, Cancel, reload; times and timezone

- ✔ Cancel after a change keeps the previous cron → "Trigger | Schedule | Schedule: */1 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ Cancel without a change keeps the schedule → "Trigger | Schedule | Schedule: */1 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ the summary reads "At 09:30, only on Monday" → "Schedule settings\nAt 09:30, only on Monday\nDefault\nAdvanced\n"
- ✔ after a reload the cron 30 9 * * 1 is still set → " | Pipeline ID: | 379 | Version ID: | 414 | Trigger: | Schedule | Schedule: | 30 9 * * 1 | Last run: | 12/15/26, 3:30 PM | Pipeline: | Show | Flow"
- ✘ the schedule keeps the browser timezone (Asia/Calcutta) and runs at 09:30 local `[D6]` → "no timezone shown; next run is read in UTC"
- ℹ 3231/3232/3233 second-viewer part not run: one account, one timezone (PARTLY RUN) → "3231/3232/3233 second-viewer part not run: one account, one timezone (PARTLY RUN)"
- ✔ Information and the schedule card show a last-run time in the local timezone → "12/15/26, 3:30 PM"

![UJ-PIPELINE-012-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-10.png)
![UJ-PIPELINE-012-10-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-10-error.png)
![UJ-PIPELINE-012-10-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-10-reload.png)

## Step 11 ✔ Cleanup: stop the schedule so it creates no more runs

- ℹ schedule removed (HTTP 200) → 200

![UJ-PIPELINE-012-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-11.png)

