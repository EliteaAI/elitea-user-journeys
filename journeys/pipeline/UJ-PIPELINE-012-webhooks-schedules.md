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
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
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
Cases in plan: 15 · Run: 15 · Same: 10 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0883 | Webhook trigger UI: fields, URL, types, secret | Webhook section; Type selector default Custom; URL ends /custom, /github, /gitlab; secret shown | WORKS | SAME | TMS OUTDATED on dev (webhooks are a left-panel form, default GitHub, URL `.../hooks/prompt_lib/375/<id>`, secret once). NG: Type choice Custom/GitHub/GitLab (secret token)/GitLab (signing token) in the Triggers panel, default Custom, Copy, URL `/pipeline_trigger/20/<id>?token=` (custom) or `.../github`, `.../gitlab`. D1 not reproduced | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0874 | Webhook DB persistence via GET trigger API | GET trigger returns type; after change to GitHub returns GitHub | WORKS | SAME | TMS OUTDATED on dev (webhook is a separate record, type not editable, a new one is made). NG: type changed in the UI (Custom to GitHub), `GET /pipeline_triggers` returns provider github, secret not returned | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0869 | Webhook URL uniqueness across pipelines | URLs differ; call to X starts only X, Y only Y | WORKS | SAME | none (URLs differ; X call 202 and run only on X, then Y only on Y) | none |
| ELITEA-0878 | Webhook GitLab: token validation and URL | URL ends /gitlab; correct token 2xx; wrong/no token 401/403 | WORKS | SAME | Dev: correct token 202; wrong/none 404. NG: URL ends /gitlab (UI and API), correct 2xx, wrong/none refused with 401 (code differs from dev 404; TMS says 401/403, so NG matches TMS) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0879 | Webhook GitHub: HMAC validation | URL ends /github; correct HMAC 2xx; bad/no signature 401/403 | WORKS | SAME | Dev: HMAC 202, tampered/none 404. NG: HMAC 2xx, tampered and none refused (401), URL ends /github, created in the UI | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0880 | Webhook Custom: auth failures and methods | No/wrong token 401/403; GET/PUT/DELETE 405 or 503; no runs | WORKS | SAME | Dev: no/wrong 404, GET 400, PUT/DELETE 404. NG: no/wrong token refused, GET/PUT/DELETE not accepted, no run chats added. Status codes differ in number (401 vs 404), all refused: QA call if the code must match | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0881 | Webhook Custom: valid auth and request handling | POST with X-Webhook-Token 2xx at once; raw body is the run input; empty and 12 KB 2xx | WORKS | SAME | Dev: X-Webhook-Token 202, run chat shows the payload, empty and 12 KB 202. NG: X-Webhook-Token 2xx (D2 not reproduced), raw body reaches the run (reply repeats the marker, D4 not reproduced), empty and 12 KB 2xx | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-0884 | Schedule trigger: automated execution | `*/1` saved; run starts alone; run labelled Schedule | WORKS | DIFFERS | TMS OUTDATED: dev refuses `*/1` ("Runs must be at least 5 minutes apart"); `*/5` ran alone at 11:10 IST, Success, chat `[Scheduled execution triggered]`. NG: `*/5` runs alone and completes with the label (D3 fixed), but Apply stays enabled for `*/1` and `PUT /pipeline_schedules` accepts `*/1` (next run in 1 min): D5 reproduces | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D5 STILL REPRODUCES (closed), see bugs/reopen-candidates.md |
| ELITEA-0885 | Schedule config persistence and reload | `30 9 * * 1` persists; API cron and browser timezone | WORKS | DIFFERS | Dev: persists; API timezone Asia/Calcutta (browser), next run 09:30 local. NG: cron persists, a Time zone field exists now, but it holds UTC, not the browser timezone (read: `30 9 * * 1 UTC`, next 2026-12-21T09:30Z) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D6 STILL REPRODUCES (closed), see bugs/reopen-candidates.md |
| ELITEA-0886 | Schedule modal: modes, live summary, Cancel | Default/Advanced, summary, empty/invalid cron blocked, Cancel keeps cron | WORKS | SAME | TMS OUTDATED on dev (a form, not a modal). NG modal: Default/Advanced, `At 09:30, only on Monday`, empty cron "required", `99 99 99 99 99` invalid, Apply blocked, Cancel keeps the previous cron | none |
| ELITEA-0872 | Pipeline details: trigger info visible without opening a run | Information shows Trigger, Schedule, Webhook type, Timezone, Last run | WORKS | DIFFERS | TMS OUTDATED on dev: Information shows only Trigger: Chat Message; schedule data (cron, Asia/Calcutta, last run) is in the schedule card. NG Information shows Trigger: Schedule/Webhook, Schedule cron, Last run; the schedule's time zone is UTC, not the browser timezone (D6) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D6 STILL REPRODUCES (closed) |
| ELITEA-0873 | Run history: trigger notifications | Chat run no label; schedule `[Scheduled execution triggered]`; webhook `[Webhook triggered: custom]` + payload | WORKS | SAME | Dev: both labels shown, webhook with Payload. NG: webhook chat reads `[Webhook triggered: custom]` and schedule chat `[Scheduled execution triggered]` (D3 not reproduced) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D1-D4 FIXED |
| ELITEA-3231 | Information schedule time in the viewer timezone | Second user in another timezone sees own timezone | WORKS | PARTLY RUN: one account only; second-viewer part not run | Dev: PARTLY RUN too (one account). NG: the schedule shows the stored zone UTC, not a viewer-local zone (see 0885 D6) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D6 STILL REPRODUCES (closed) |
| ELITEA-3232 | Information shows only the viewer timezone | Panel shows only the local timezone, no second one | WORKS | PARTLY RUN: precondition (schedule made in another timezone) needs a second account | Dev: PARTLY RUN (card shows one zone Asia/Calcutta). NG: one zone shown (UTC), no dual wording; second-account precondition not possible | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) D6 STILL REPRODUCES (closed) |
| ELITEA-3233 | Schedule time and last run consistent across Information, schedule and run history | Same local time on all three | WORKS | SAME | Dev: Information, Edit schedule and Runs list agree (18:10 IST). NG: Information `Last run` and the run chat show the same time; modal shows the same cron; no separate run-history list for a schedule | none |

#### J12 — Bugs and existing issues
- #3782 (closed as fixed): D1 Type choice, D2 X-Webhook-Token, D3 run labels, D4 raw body = FIXED (checks pass: `Dn: not reproduced`).
- #3782 STILL REPRODUCES: D5 (a schedule more often than every 5 minutes is accepted: dialog Apply enabled, `PUT /pipeline_schedules` with `*/1` returns 200) and D6 (the schedule's Time zone is UTC, not the browser zone; dev stores Asia/Calcutta). Listed in `bugs/reopen-candidates.md`. No new draft.

#### J12 — Extra features in NG and notes (not defects)
- Entrypoint Trigger dropdown offers Schedule and Webhook (dev: Chat Message only; dev uses the left-panel Schedule/Webhook buttons).
- Schedule dialog has Presets, per-field Every/Specific/Range/Every N builder, a Time zone field and "Runs: This pipeline / A handed-off workspace thread".
- One trigger URL per version with Rotate, Copy, Show secret URL, Revoke; custom URL carries `?token=`, GitHub/GitLab URLs end in /github, /gitlab.
- Refused webhook calls return 401 on NG, 404 on dev (all refused, no run created).

#### J12 fixtures
NG a private project: QA5-pj12-hookX/hookY/hookG/sched-12181150 (pipelines 1159-1162, runs 12181121-12181150 left more of the same names; the schedule trigger is deleted by step 11). Dev 375: pipelines QA5-J12-R-hookX 220, hookY 221, sched 222; webhooks 11-14; the dev schedule (id 15) was deleted after its run.
