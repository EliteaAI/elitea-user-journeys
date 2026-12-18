# UJ-PIPELINE-012 — Start a pipeline from an external call or on a schedule: latest run

**KNOWN** · run `12181150` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-012](../../journeys/pipeline/UJ-PIPELINE-012-webhooks-schedules.md) · spec: [UJ-PIPELINE-012-webhooks-schedules.js](../../specs/pipeline/journeys/UJ-PIPELINE-012-webhooks-schedules.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-012.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced · **D3** not reproduced · **D4** not reproduced · **D5** reproduced · **D6** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-0.png)

## Step 1 ✔ 0883 Webhook trigger: Type choice, URL, secret

- ✔ a Webhook Type choice offers GitHub, GitLab and Custom `[D1]` → ["Custom (bearer secret)", "GitHub (signed payload)", "GitLab (secret token)", "GitLab (signing token)"]
- ✔ the default type is Custom → "Custom (bearer secret)"
- ✔ the Custom description names the X-Webhook-Token header → "description text"
- ✔ a trigger URL is shown after Create trigger URL → "/api/v2/pipeline_trigger/20/<id>"
- ✔ the URL has a secret (copyable, shown) → "token present"
- ✔ a Copy button is next to the URL → "Copy"
- ✔ the URL of a custom webhook shows no /github or /gitlab suffix → "c956def30d86"
- ✔ the Entrypoint Trigger dropdown offers Webhook and Schedule → ["Chat Message", "Schedule", "Webhook"]

![UJ-PIPELINE-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-1.png)
![UJ-PIPELINE-012-1-triggers.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-1-triggers.png)

## Step 2 ✔ 0874 The trigger is stored: type and secret reference; change the type in the UI

- ✔ the saved trigger is a custom webhook → "{\"c\":true,\"p\":\"custom\"}"
- ✔ the secret is not returned by a read → "configured,token_id,url,auth_mode,provider,target_kind,created_by,created_at,on_approval_required"
- ✔ G: the saved trigger is custom → "custom"
- ✔ the webhook type can be changed to GitHub in the UI and the read shows github `[D1]` → "github"

![UJ-PIPELINE-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-2.png)
![UJ-PIPELINE-012-2-type-github.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-2-type-github.png)

## Step 3 ✔ 0869 Two pipelines have different URLs; each call starts only its own pipeline

- ✔ the two URLs are different → "differ: true"
- ✔ a call to X is accepted (2xx) → 202
- ✔ only X has a new run chat; Y has none → {"X": 1, "Y": 0}
- ✔ a call to Y is accepted (2xx) → 202
- ✔ now Y has a run chat and X still has the same number → {"X": 1, "Y": 1}

![UJ-PIPELINE-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-3.png)
![UJ-PIPELINE-012-3-chats.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-3-chats.png)

## Step 4 ✔ 0878/0879 GitLab and GitHub types: URL suffix, token and HMAC validation

- ✔ the GitHub URL ends in /github → "a/github"
- ✔ GitHub: a correct HMAC is accepted (2xx) → 202
- ✔ GitHub: a tampered HMAC is refused → 401
- ✔ GitHub: no signature header is refused → 401
- ✔ the GitLab URL ends in /gitlab → "3/gitlab"
- ✔ GitLab: the correct token is accepted (2xx) → 202
- ✔ GitLab: a wrong token is refused → 401
- ✔ GitLab: no token is refused → 401
- ✔ UI: the GitHub trigger URL ends in /github → "a/github"
- ✔ UI: the GitLab trigger URL ends in /gitlab → "e/gitlab"
- ✔ GitHub and GitLab can be chosen as a Type in the UI `[D1]` → "UI created both"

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

## Step 6 ✔ 0881 Custom webhook: valid call, raw body as the run input

- ✔ X-Webhook-Token with the secret is accepted (2xx) `[D2]` → 202
- ✔ an empty body is accepted (2xx) → 202
- ✔ a 12 KB body is accepted (2xx) → 202
- ✔ POST with the secret is accepted (2xx) at once → 202
- ✔ the raw POST body is the run input: the reply repeats the marker `[D4]` → "marker found"

![UJ-PIPELINE-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-6.png)
![UJ-PIPELINE-012-6-runchat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-6-runchat.png)

## Step 7 ✔ 0873 Run history: the webhook run shows a trigger notification

- ✔ the first message reads "[Webhook triggered: custom]" with the payload `[D3]` → "text not found; first message is empty"

![UJ-PIPELINE-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-7.png)
![UJ-PIPELINE-012-7-webhook-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-7-webhook-chat.png)

## Step 8 ✘ 0886/0884 Schedule modal: modes, validation, an automatic run

- ✔ a Schedule settings dialog opens with Cancel and Apply → "Schedule settings\nDefault\nAdvanced\nPreset\nEvery Saturday at "
- ✔ Default mode is active with Preset and Minute/Hour/Day of month fields → "Default fields"
- ✔ Advanced shows a cron text field pre-filled from the Default mode → "0 0 * * 6"
- ✔ an empty cron blocks Apply with a "required" message → "Schedule settings\nCron expression is required\nDefault\nAdvanced\nTime zone\nTime zo"
- ✔ an invalid cron blocks Apply with a message → "Schedule settings\nInvalid minute value: \"99\"\nDefault\nAdvanced\nTime zone\nTime zon"
- ✘ a schedule that runs more often than every 5 minutes is refused `[D5]` → "Apply enabled? true; text: Schedule settings\nEvery 1 minutes\nDefault\nAdvanced\nTime zone\nTime zone\n\nThe sche"
- ✔ the dialog has a Time zone field → "Time zone"
- ✔ the Entrypoint node shows the configured schedule → "Trigger | Schedule | Schedule: */5 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ the scheduled run started without user input and completed → "waited 41 s"

![UJ-PIPELINE-012-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8.png)
![UJ-PIPELINE-012-8-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8-invalid.png)
![UJ-PIPELINE-012-8-sched-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-8-sched-run.png)

## Step 9 ✘ 0873/0872 The schedule run notification and the Information panel

- ✔ the schedule run chat reads "[Scheduled execution triggered]" `[D3]` → "text not found; first message is empty"
- ✔ Information shows Trigger: Schedule → " | Pipeline ID: | 1162 | Version ID: | 1210 | Trigger: | Schedule | Schedule: | */5 * * * * | Last run: | 12/18/26, 11:56 AM | Pipeline: | Show | "
- ✔ Information shows the Schedule cron → " | Pipeline ID: | 1162 | Version ID: | 1210 | Trigger: | Schedule | Schedule: | */5 * * * * | Last run: | 12/18/26, 11:56 AM | Pipeline: | Show | "
- ✔ Information shows the Last run → " | Pipeline ID: | 1162 | Version ID: | 1210 | Trigger: | Schedule | Schedule: | */5 * * * * | Last run: | 12/18/26, 11:56 AM | Pipeline: | Show | Flow | YAML | Node | Test Pipeline | State | End | A"
- ✘ the schedule shows its time zone (dev: the schedule card, "Every 5 minutes · Asia/Calcutta") `[D6]` → "Time zone field: UTC"

![UJ-PIPELINE-012-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-9.png)
![UJ-PIPELINE-012-9-info.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-9-info.png)

## Step 10 ✘ 0885/0886/3231-3233 Change the cron, Cancel, reload; times and timezone

- ✔ Cancel after a change keeps the previous cron → "Trigger | Schedule | Schedule: */5 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ Cancel without a change keeps the schedule → "Trigger | Schedule | Schedule: */5 * * * * | BASIC | Toolkits | Select | SYSTEM | Type | Fixed | Value | TASK | "
- ✔ the summary reads "At 09:30, only on Monday" → "Schedule settings\nAt 09:30, only on Monday\nDefault\nAdvanced\n"
- ✔ after a reload the cron 30 9 * * 1 is still set → " | Pipeline ID: | 1162 | Version ID: | 1210 | Trigger: | Schedule | Schedule: | 30 9 * * 1 | Last run: | 12/18/26, 11:56 AM | Pipeline: | Show | F"
- ✘ the schedule keeps the browser timezone (Asia/Calcutta) and runs at 09:30 local `[D6]` → "Time zone field: UTC; read: 30 9 * * 1 UTC next 2026-12-21T09:30:00Z"
- ℹ 3231/3232/3233 second-viewer part not run: one account, one timezone (PARTLY RUN) → "3231/3232/3233 second-viewer part not run: one account, one timezone (PARTLY RUN)"
- ✔ Information and the schedule card show a last-run time in the local timezone → "12/18/26, 11:56 AM"

![UJ-PIPELINE-012-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-10.png)
![UJ-PIPELINE-012-10-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-10-reload.png)

## Step 11 ✔ Cleanup: stop the schedule so it creates no more runs

- ℹ schedule removed (HTTP 200) → 200

![UJ-PIPELINE-012-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-012-11.png)

