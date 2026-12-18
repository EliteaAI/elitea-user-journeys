---
id: "UJ-GUARDRAIL-010"
title: "A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs"
priority: "2"
area: "guardrail"
feature: "guardrails"
round_journey: "J10"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-010-scheduled-sensitive-tool.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS ELITEA-4456, 4467; old docs `menus/settings/schedules.mdx`"
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-010 — A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | A scheduled run stops only for a listed sensitive tool. A schedule runs `delete_file` (listed) and `read_file` (not listed) of the same Artifact toolkit; the listed call is stopped (old: paused for approval; new: refused, the unattended default is fail), the other one runs |
| Old app path | Settings › Schedules, approval rule Pause and ask me; Test Run → Awaiting approval with Approve/Reject |
| Old TMS / auto cases | TMS ELITEA-4456, 4467; old docs `menus/settings/schedules.mdx` |
| NG app equivalent | pipeline cron schedule (Triggers & schedules) → run chat "Schedule: <name>"; new docs `runtime-safety.mdx` (unattended runs never approve) |
| Spec | [`UJ-GUARDRAIL-010-scheduled-sensitive-tool.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-010-scheduled-sensitive-tool.js) · `./run.sh UJ-GUARDRAIL-010` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-010 evidence](../../evidence/guardrail/UJ-GUARDRAIL-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the environment's Guardrails policy lists `artifact → delete_file` as a sensitive action and not `read_file` (set on demo by an administrator, 2026-12-09), and the platform's unattended default is the shipped one (`fail`, Configuration › Approvals). The QA has no admin role, did not read or change the policy and did not call the admin API.
Expected result taken from the docs: old `menus/settings/schedules.mdx` (Approval Rule: "Pause and ask me — the run stops and asks you for approval only when it uses a sensitive tool"; TMS ELITEA-4456 and 4467: non-listed tool → Success, no pause; listed tool → Waiting for approval, approve continues, reject fails). New `admin/enterprise-controls/runtime-safety.mdx` ("Approval evidence and unattended runs"): *a run that a schedule or a webhook starts never approves on its own; at a step that needs approval the platform does `fail` (default: the run ends with `approval_required_unattended`), `skip`, or `notify_and_wait`*. So for the new app "pause or refused" means: the sensitive step is **refused (fail)** and the non-sensitive one runs.
Corrected along the way: the plan (and TMS 4456/4467) expect **Waiting for approval, then Approve continues**. The new app has no such pause by default: a scheduled run is unattended and, with the default `fail`, ends at the sensitive step. `notify_and_wait` exists only as an API field (`on_approval_required` on `PUT /pipeline_schedules/…`; no control in the schedule card), so Approve/Reject on a schedule run was **not** walked in the new app (it would need either the API or an admin-set default, and the QA changes no policy).
Scope: v1 schedules agents, pipelines and toolkit indexes in Settings › Schedules. The new app schedules a **pipeline** (cron, Triggers & schedules in the pipeline editor; runs as the person who last saved it); an agent has a separate Heartbeat schedule (published release, not walked). So the new journey uses two one-node pipelines, one toolkit node each (`delete_file` listed, `read_file` not listed), over one Artifact toolkit.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with `qa5-target-<run>.txt` and `qa5-keep-<run>.txt` (code word `SCW-<run>`), an Artifact toolkit (`list_files`, `read_file`, `delete_file`), and old: an agent with it / new: two pipelines (S: `delete_file` on the target; C: `read_file` on the keep file) | fixtures only (`old-api.sh`) | fixtures exist | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-0.png) |
| 1 | Sensitive: open the pipeline S editor, section Triggers & schedules, preset **Every minute**, then Minute → **Every N** (5 minutes; the platform refuses a shorter interval), switch **Enabled**, **Save schedule** | Settings › Schedules › New schedule: name, agent, version, starting input "Delete the file qa5-target-<run>.txt …", Approval rule **Pause and ask me** (default) | the card shows "Next run: …" (saved, active). The card has **no approval rule control** (info) | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-1.png), `j10-card-set.png`, `j10-1-saved.png` |
| 2 | Wait for the platform's tick; reopen the editor | **Test Run** → card "Awaiting approval · Paused until you decide" ([j10-1-awaiting.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j10-1-awaiting.png)) | the card says "The last run stopped: a step needs an approval, and no person was there to give it (approval_required_unattended)" (within about 5 minutes) | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-2.png), `j10-2-fired.png` |
| 3 | New: **Remove schedule** so it does not fire again. Old: Reject the waiting run | Reject → Failed "rejected"; log: Risk check, Agent started, Paused for approval, Rejected by the test run starter, Run finished: failed (rejected) ([j10-2-rejected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j10-2-rejected.png), [j10-2-log.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j10-2-log.png)) | the schedule is removed | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-3.png), `j10-3-removed.png` |
| 4 | Open the run chat "Schedule: <pipeline S>" in Chats | (old: the run is a card in the schedule's Runs panel with logs and "Open in Run History"; no chat was looked for) | the run has its own chat; it ends with "The run stopped: a step needs an approval, and this run is unattended (started by a schedule or a trigger). Its approval action is fail. (approval_required_unattended)"; no `sensitive-action-panel` card | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-4.png), `j10-4-run-chat.png` |
| 5 | Look at the bucket (second tab) | the target file is still there (API) | `qa5-target-<run>.txt` is still in the bucket, the keep file too | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-5.png), `j10-5-bucket.png` |
| 6 | Control: pipeline C (`read_file`, same toolkit, not listed): the same schedule steps | Test Run (read_file) → Success, response `SCW-<run>`, no pause ([j10-3-success.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j10-3-success.png), [j10-3-log.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j10-3-log.png)) | the card says "The last run finished." | [j10-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-6.png), `j10-6-fired.png` |
| 7 | Control: open the run chat "Schedule: <pipeline C>" | — | the chat shows "The code word is SCW-<run>"; no stop notice, no card | [j10-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-7.png), `j10-7-run-chat.png` |

Docs vs observed: old docs and TMS 4456/4467 (Awaiting approval, Approve continues, Reject fails) are met by v1 exactly (a Test Run shows "Expires in 0 h 59 min"; the docs say 24 h for a real run). New: the unattended default is `fail`, as `runtime-safety.mdx` says; the schedule card used to report "The last run started." although the run then failed at the step (bug #3552, fixed: the card now says the run stopped for the approval, or finished). A schedule must run at least 5 minutes apart (#3782). TMS 4467 step 4 "(+1 more)" bug #7432 is not applicable (no pause text).
Not run here: Approve/Reject of a waiting scheduled run in the new app (done in J11, UJ-GUARDRAIL-011), `skip`, a mixed prompt (read then delete in one run), toolkit-name keys and spelling variants of the policy list (ELITEA-4456 part B, admin only), tool-subset rules (part C), the save-time risk review (the new schedule card has none), the 24 h expiry, agent Heartbeat schedules, a schedule owned by another user.

Note 2026-12-18: NG run 12181407 PASS. #3552 ("The last run started." after a stop) does not reproduce: step 2 now reads "The last run stopped for the approval". Open question, now filed as #4082 (P3, open): the NG schedule card has no Approval rule control (v1 has Pause and ask me / Run without asking). The stop itself behaves as in v1.
