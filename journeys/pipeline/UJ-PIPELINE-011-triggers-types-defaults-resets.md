---
id: "UJ-PIPELINE-011"
title: "Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J11"
spec: "specs/pipeline/journeys/UJ-PIPELINE-011-triggers-types-defaults-resets.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0865-0868, 0871, 0875-0877, 0882, 0887-0889, 2005, 2041"
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
---

# UJ-PIPELINE-011 — Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger |
| Old app path | Entrypoint Trigger, Schedule and Webhook buttons |
| Old TMS / auto cases | ELITEA-0865-0868, 0871, 0875-0877, 0882, 0887-0889, 2005, 2041 |
| NG app equivalent | Entrypoint Trigger dropdown, Triggers & schedules panel |
| Spec | [`UJ-PIPELINE-011-triggers-types-defaults-resets.js`](../../specs/pipeline/journeys/UJ-PIPELINE-011-triggers-types-defaults-resets.js) · `./run.sh UJ-PIPELINE-011` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-011 evidence](../../evidence/pipeline/UJ-PIPELINE-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J11 — TMS cases checked (dev = source of truth)
Cases in plan: 14 · Run: 14 · Same: 1 · Differs: 8 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0889 | Entrypoint Trigger dropdown: availability, options, default | TMS OUTDATED: dropdown has ONE option, Chat Message (default). Schedules and Webhooks are separate objects under their own sections/pages; an info banner under the dropdown links to them. Not on Step2. Steps 9-12 (OAuth toolkit): PARTLY RUN, no OAuth account in my project | DIFFERS | NG dropdown offers Chat Message, Schedule, Webhook (dev: Chat Message only). Trigger on Entrypoint only: same. OAuth steps 9-12 not run on either env | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) (user-call 33) |
| ELITEA-0888 | Entrypoint node: Trigger field position and info icon | WORKS | DIFFERS | Trigger and info icon present on both. Dev shows the Trigger field inside the BASIC section with a banner linking to Schedules and Webhooks; NG shows it above BASIC and has no banner | none (dropped by QA) (user-call 34) |
| ELITEA-0866 | Chat Message trigger stays Chat Message after pipeline changes | PARTLY RUN: Printer node added and saved on dev, Save works, Information keeps "Trigger: Chat Message". Entry/non-entry/LLM/state/entry-switch edits not completed (editor scripts timed out) | PARTLY RUN: Save As Version (v2) of a Chat Message pipeline keeps Chat Message. The edit sequence ran only with a Webhook trigger (see 0867) | none seen in the steps that ran | none |
| ELITEA-0887 | Chat Message trigger: execution and run history | PARTLY RUN: step 2 only (no extra config fields under Chat Message; the info banner shows). Steps 3-6 NOT RUN: the Test Pipeline chat composer did not take input headless in 2 tries ([j11-dev-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j11-dev-run.png)) | PARTLY RUN: step 2 only (no extra fields under Chat Message). Steps 3-6 not run because dev has no run result | none in step 2 | none |
| ELITEA-0865 | Adding interruption/HITL/printer resets Schedule/Webhook to Chat Message with a warning | TMS OUTDATED: dev does not reset. It blocks saving a schedule or webhook for a pipeline with a human-input step: "This pipeline asks a person for input at step 'Printer 1'. Scheduled runs can't answer it. You can't save this schedule." (Save disabled, "Fix the risk check to save"). Printer variant only; interruption and HITL variants not run | DIFFERS | NG saves a Printer node on a pipeline with a Schedule trigger with no warning and no reset. After reload the Entrypoint dropdown shows "None" with only Chat Message offered, the Schedule row stays, Information says "Trigger: Schedule". Printer variant only | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0867 | Non-entry edit, non-interrupting node, state, entry switch keep Schedule/Webhook | TMS OUTDATED: the trigger is not stored on the node. Schedules and Webhooks are separate objects tied to a version; Information always shows "Trigger: Chat Message". Edits did not complete on dev (save disabled in headless editing) | PARTLY RUN: Webhook trigger kept through non-entry rename, two LLM nodes added, entry rename, Save and reload (Information: Trigger: Webhook). Schedule variant, state variable and entry-point switch not run (State panel and Make Entrypoint scripts failed) | none seen in the steps that ran | none |
| ELITEA-0868 | Entry node name, fields, structured output do not reset Schedule/Webhook | TMS OUTDATED: same as 0867 (trigger lives in separate Schedule/Webhook objects) | PARTLY RUN: entry node renamed twice (Step1x, EntryA) with a Webhook trigger, saved, still Webhook after reload. Fields and structured output toggle not run | none seen in the steps that ran | none |
| ELITEA-0876 | Save as new version resets trigger to Chat Message | TMS OUTDATED: Save As Version (v2) opens v2 with empty Schedules and Webhooks lists (they belong to the base version); no Trigger row in Information. New schedule/webhook on v2 not run | PARTLY RUN: Save As Version (v2) of a Schedule pipeline: v2 Entrypoint shows Chat Message, no Schedule row, Information has no schedule. Webhook half and steps 4-6 (new trigger on v2) not run | none seen: both start the new version without the trigger | none |
| ELITEA-0877 | Switching trigger type clears config; OAuth toolkit disables Schedule/Webhook | TMS OUTDATED: no type switching. A pipeline version can hold several schedules and webhooks at once. OAuth steps 6-11 not run | DIFFERS | NG: Schedule to Chat Message clears the Schedule and Webhook rows (as TMS). Webhook chosen while a Schedule exists keeps the label "Schedule" and shows both rows. OAuth steps 6-11 not run | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) (user-call 35) |
| ELITEA-0871 | Migration: existing pipelines get Chat Message trigger | PARTLY RUN: oldest pipeline in project (2026-12-09, no migration data) shows "Trigger: Chat Message" in Information. Execution and no-Entrypoint pipeline not run | DIFFERS | NG oldest pipeline (2026-12-10): Information has no Trigger row at all (dev prints "Trigger: Chat Message"). Execution and no-Entrypoint pipeline not run | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-0875 | YAML persistence: Schedule/Webhook excluded | TMS OUTDATED: schedule is a separate object; YAML of the pipeline with a schedule has no trigger words ([j11-dev-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j11-dev-yaml.png); Dev YAML view shows no trigger words) | SAME | none: YAML clean with a Schedule trigger and with a Webhook trigger | none |
| ELITEA-0882 | Webhook trigger: persistence and YAML exclusion | TMS OUTDATED: Webhook page, types GitHub (default), GitLab, Custom. After Save: "Webhook is ready" with URL and secret shown once, then the card shows "Last delivery: No deliveries yet" and Active. No Payload Format or example curl; GitHub type shows "Uses x-hub-signature-256 header with HMAC-SHA256 signature" | DIFFERS | NG webhook persists after Save and reload; YAML clean; Payload Format section and curl present, secret can be revealed again (dev: shown once). With type GitHub (signed payload) the curl still shows "Authorization: Bearer" (TMS: X-Hub-Signature-256). GET trigger API not checked (route unknown, 404 on a guess) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |
| ELITEA-2005 | Entry point trigger types (Chat Message, Webhook) | TMS OUTDATED: dev dropdown has one option (Chat Message) | DIFFERS | NG dropdown has 3 options (Schedule is also listed; TMS says no Schedule). Webhook persisted after Save and reload. Code node as entry not run | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) (user-call 33) |
| ELITEA-2041 | Trigger shown on Entry Point node only | WORKS | DIFFERS | Trigger only on the Entrypoint: same. Information shows no "Trigger:" row while the trigger is Chat Message (it appears only for Schedule or Webhook) | [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) |

#### J11 — Bugs and existing issues
- Filed from this journey: [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782).
