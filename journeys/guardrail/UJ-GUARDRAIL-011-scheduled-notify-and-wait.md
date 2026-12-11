---
id: "UJ-GUARDRAIL-011"
title: "A scheduled run set to \"pause and ask the owner\" waits at a listed sensitive tool; the owner rejects one run and approves another"
priority: "2"
area: "guardrail"
feature: "guardrails"
round_journey: "J11"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-011 — A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another

Priority **2** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-011-scheduled-notify-and-wait.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js) · `./run.sh UJ-GUARDRAIL-011` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-011 evidence](../../evidence/guardrail/UJ-GUARDRAIL-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the Guardrails policy lists `artifact → delete_file` as a sensitive action (Configuration › Guardrails › Sensitive Action Tools). The platform default stays as shipped (Configuration › Approvals › Unattended Default = `fail`, read 2026-12-11); the **schedules of this journey carry their own rule** `on_approval_required = notify_and_wait` (API only: `PUT /pipeline_schedules/prompt_lib/{project}/{version}`, `runtime-safety.mdx` "Per schedule and per trigger"; the schedule card has no control for it). Setting it on one's own schedule is not an admin change.
Expected result taken from the docs: `runtime-safety.mdx`: "notify_and_wait: The run pauses, and the run's owner gets a notification. The owner can approve or reject the step in the conversation. If nobody answers in time, the run ends with approval_timed_out" (24 h default; the expiry is not walked).

| Step | Action (UI) | Old app — observed | New app — expected / observed | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with two files, an Artifact toolkit, two pipelines on `delete_file`: R (file R) and A (file A) | fixtures only | fixtures exist | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-0.png) |
| 1 | Write an every-minute schedule for each pipeline with `on_approval_required = notify_and_wait` (API setup) | schedule form, approval rule Pause and ask me | both schedules answer 200 and store `notify_and_wait` | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-1.png) |
| 2 | Wait for the tick; open Chats | Test Run: card "Awaiting approval" | both run chats "Schedule: <pipeline>" exist; the list shows "2 needs you" | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-2.png), `j11-2-needs-you.png` |
| 3 | Open run R | Awaiting approval, Approve / Reject | the sensitive-action card for `delete_file` with Authorize, Block, Block with Comment; after 15 s both files are still in the bucket | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3.png), `j11-3-card.png`, `j11-3-bucket.png` |
| 4 | Run R: click **Block** | Reject → Failed "rejected" | the card goes; "Pipeline stopped — the action delete_file … was blocked by user"; file R is still in the bucket | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-4.png), `j11-4-after-block.png` |
| 5 | Run A: click **Authorize** | Approve → the run continues | the card goes; the chat says `File "<A>" deleted successfully.`; file A is gone, file R is still there | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-5.png), `j11-5-card.png`, `j11-5-after-authorize.png`, `j11-5-bucket.png` |

Docs vs observed: met. With the per-schedule rule the new app behaves like v1's default: the run waits, the owner decides in the run chat, Block ends the run, Authorize carries on. Differences from v1: the pause needs the API field (v1 offers the rule in the form), and the new default is `fail` (J10).
Not run: the 24 h expiry (`approval_timed_out`), `skip`, a webhook trigger with the rule, a schedule owned by another user, the notification itself (only the "needs you" group in the Chats list was seen, no bell content).
