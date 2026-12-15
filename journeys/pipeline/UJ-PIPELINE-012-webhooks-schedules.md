---
id: "UJ-PIPELINE-012"
title: "Start a pipeline from an external call or on a schedule"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J12"
spec: "specs/pipeline/journeys/UJ-PIPELINE-012-webhooks-schedules.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0869, 0872-0874, 0878-0886, 3231-3233"
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
---

# UJ-PIPELINE-012 — Start a pipeline from an external call or on a schedule

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Start a pipeline from an external call or on a schedule |
| Old app path | Webhook form (GitHub / GitLab / Custom), Schedule form, Runs |
| Old TMS / auto cases | ELITEA-0869, 0872-0874, 0878-0886, 3231-3233 |
| NG app equivalent | trigger URL panel, schedule modal |
| Spec | [`UJ-PIPELINE-012-webhooks-schedules.js`](../../specs/pipeline/journeys/UJ-PIPELINE-012-webhooks-schedules.js) · `./run.sh UJ-PIPELINE-012` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-012 evidence](../../evidence/pipeline/UJ-PIPELINE-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J12 — TMS cases checked (dev = source of truth)
Cases in plan: 15 · Run: 15 · Same: 3 · Differs: 10 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0883 | Webhook trigger UI: fields, URL, types GitHub/GitLab/Custom, secret | TMS OUTDATED: Entrypoint Trigger dropdown has only Chat Message; webhooks are created in the pipeline left panel (Webhook button) as a form with Type GitHub/GitLab/Custom (default GitHub), Name, Version; URL and secret appear once after Save; URL is `.../hooks/prompt_lib/<project>/<id>` | DIFFERS | NG Trigger dropdown offers Webhook (extra) but Create trigger URL gives one URL (`/api/v2/pipeline_trigger/20/<id>?token=...`) with no Type choice, no /github or /gitlab suffix in the UI | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0874 | Webhook DB persistence via GET trigger API | TMS OUTDATED: `GET .../pipeline_trigger/...` still answers 200 but returns `type: chat_message`; the webhook is a separate record (`GET /elitea_core/schedules/prompt_lib/<project>/<id>` returns `trigger_kind: webhook, webhook_type`, secret never returned again); type cannot be changed by PATCH (404), a new webhook is made instead | DIFFERS | `GET /pipeline_triggers/prompt_lib/<project>/<version>` returns configured, provider custom, auth_mode token, no secret; provider changes by a new POST with provider github/gitlab (API only, no UI) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0869 | Webhook URL uniqueness across pipelines | WORKS | SAME | Dev: URLs differ (different ids); call to X made 3 runs only on X, call to Y 1 run only on Y. none (URLs differ; X call and Y call each started only their own pipeline) | none |
| ELITEA-0878 | Webhook GitLab: token validation and URL | WORKS | DIFFERS | Dev: correct `X-Gitlab-Token` 202 and run; wrong token 404; no token 404 (not 401/403; TMS OUTDATED for the code). Form also has Authentication: Secret token / Signing token. NG gitlab trigger exists only by API (`provider: gitlab`, URL ends /gitlab): correct `X-Gitlab-Token` 202; wrong or no token 401 `this trigger cannot be used`. No UI to create it | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0879 | Webhook GitHub: HMAC signature validation | WORKS | DIFFERS | Dev: correct `X-Hub-Signature-256` HMAC 202 and run; tampered 404; none 404. NG github trigger exists only by API (URL ends /github): correct HMAC 202 and run; tampered and none 401. No UI to create it | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0880 | Webhook Custom: authentication failures and method restrictions | WORKS | DIFFERS | Dev: no header 404, wrong secret 404 (TMS says 401/403), GET 400, PUT 404, DELETE 404; no runs created. NG: no/wrong token 401, GET 400, PUT/DELETE 401 (`token_rejected`); no runs created. Codes differ from dev (404 vs 401), all refused; the header that works is Authorization: Bearer | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0881 | Webhook Custom: valid authentication and request handling | WORKS | DIFFERS | Dev: 202 `{run_id}`; run chat shows `[Webhook triggered: custom]` and the payload; empty body 202; 12 KB body 202. NG: `X-Webhook-Token` gives 401 (needs `Authorization: Bearer`); with Bearer 202, empty 202, 12 KB 202; raw body is NOT the run input (empty input; only `{"input": ...}` works) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0884 | Schedule trigger: automated execution | TMS OUTDATED: `*/1` refused ("Runs must be at least 5 minutes apart"); with `*/5` the run started alone (18:10 local), status Success, Runs list shows "Scheduled"; chat `[Scheduled execution triggered]` | DIFFERS | NG accepts `*/1`, runs every minute (first run within 1 min, completed); run chat `Schedule: <name>` has an empty first message, no `[Scheduled execution triggered]` label | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0885 | Schedule config persistence and reload | WORKS | DIFFERS | Dev: persists after reload; API cron `30 9 * * 1`, timezone Asia/Calcutta, next run 09:30 local. NG persists the cron after reload but the API has no timezone field; the cron runs in UTC (next_run 09:30Z = 15:00 local) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0886 | Schedule modal: Default/Advanced modes, live summary, Cancel | TMS OUTDATED: schedule is a form (Settings / Schedules or left panel) with Builder / Cron Expression, not a modal; Every Day/Week/Month shows time and day fields; summary "Runs every week at 10:00 on Saturday."; empty cron "Cron expression is required"; `99 99 99 99 99` "Invalid minute"; valid cron accepted | SAME | NG modal Schedule settings (Default/Advanced, Apply/Cancel): empty "Cron expression is required", `99 99 99 99 99` "Invalid minute value: 99", Apply blocked; valid cron accepted and shown on the node; Cancel keeps the old cron. Presets and a Runs choice are NG extras (notes.md) | none |
| ELITEA-0872 | Pipeline details: trigger info without opening run detail | TMS OUTDATED: Information shows Pipeline ID, Version ID, Trigger: Chat Message only (the entrypoint trigger is Chat Message); trigger data is in the SCHEDULES / WEBHOOKS cards: `Every 5 minutes · Asia/Calcutta`, Last run date + Success, Next run; webhook card shows type and Last delivery | DIFFERS | NG Information shows Trigger: Schedule/Webhook, Schedule cron and Last run time; no timezone, no webhook type, no status; Next run only in the schedule card | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0873 | Run history: trigger notifications for schedule and webhook runs | WORKS | DIFFERS | Dev: schedule chat `[Scheduled execution triggered]`; webhook chat `[Webhook triggered: github]` + `Payload: ```json {"a":1}```; the two are distinct. NG webhook and schedule run chats have an empty first message; chat names `Webhook: ...` / `Schedule: ...` are the only difference | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-3231 | Information panel schedule time in the viewer timezone, not the creator timezone | PARTLY RUN: one account only; Information card shows `Asia/Calcutta` and local times (browser is Asia/Calcutta); second-user part not run | PARTLY RUN: one account only; panel shows local time and no timezone label; second-user part not run | Second user not possible; NG panel has no Timezone field at all | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-3232 | Information panel shows only the viewer timezone | PARTLY RUN: precondition (schedule made in another timezone) not possible with one account; card shows one timezone `Asia/Calcutta`, no second timezone text | PARTLY RUN: same limit; NG panel shows no timezone at all | NG has no Timezone field in the Information panel; Next run shown only in the schedule card | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-3233 | Schedule time and last-run consistent across Information, Edit schedule and Run History | WORKS | SAME | Dev: Information `Last run 14.12.2026 Success`; Edit schedule form shows the same cron; Runs list `Dec 14, 18:10` matches the API `12:40Z` = 18:10 IST. NG: Information `Last run 12/14/26, 6:34 PM`, schedule card `Next run` in local time, modal shows the same cron; no Run History list for a schedule to compare (only the run chat). Times are consistent in local time; viewer-timezone part not run (one account) | none |

#### J12 — Bugs and existing issues
- Filed from this journey: [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782).

#### J12 — Extra features in NG and notes (not defects)
- Entrypoint Trigger dropdown offers Schedule and Webhook (dev: Chat Message only; dev uses the left-panel Schedule/Webhook buttons).
- Schedule settings modal has Presets (Every minute ... Custom), per-field Every/Specific/Range/Every N builder and "Runs: This pipeline / A handed-off workspace thread".
- One trigger URL per version with Rotate, Copy, Hide, Revoke; `?token=` form; token via Authorization: Bearer.

#### J12 fixtures
dev: pipelines QA5-J12-hookX 165, hookY 166, sched 167; webhooks QA5-J12-hook-custom (UI, id 2), x-custom 3, x-github 4, y-custom 5, x-gitlab 6; schedule QA5-J12-sched-1min 7 (made in the UI; cron now `30 9 * * 1`, weekly).
