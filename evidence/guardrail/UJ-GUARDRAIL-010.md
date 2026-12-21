# UJ-GUARDRAIL-010 — A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs: latest run

**Corresponds to Old app** · run `12181407` · published 2026-12-21 11:28 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS (run 12101253, first run) — against the new docs (unattended default fail); differs from v1 and from TMS 4456/4467 (see Parity differences)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-GUARDRAIL-010](../../journeys/guardrail/UJ-GUARDRAIL-010-scheduled-sensitive-tool.md) · spec: [UJ-GUARDRAIL-010-scheduled-sensitive-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-010-scheduled-sensitive-tool.js) · report: [2026-12-21-1128-dzianisslava-rerun.md](../../reports/guardrail/2026-12-21-1128-dzianisslava-rerun.md) · [history](../../history/guardrail/UJ-GUARDRAIL-010.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-010-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit and two pipelines: delete_file (listed) and read_file (not listed) (API)

- ✔ bucket, files, toolkit and both pipelines exist and are wired → "200,201/201,201,201,201,201,201"

![UJ-GUARDRAIL-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-0.png)

## Step 1 ✔ Pipeline S (delete_file, listed): open Triggers & schedules, choose Every minute, then Every N (5 minutes), turn it on and save

- ✔ the card shows the schedule as saved: a "Next run" line appears → "nth) – month – day (week) Every 5 minutes Time zone Time zone The schedule runs at these clock times in this time zone. Enabled Next run: пт, 18 дек. 2026 г., 14:10 GMT+3 Save schedule Remove schedule"
- ℹ approval rule control on the schedule card → "none (v1 has Approval Rule: Pause and ask me / Run without asking)"

![UJ-GUARDRAIL-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-1.png)
![UJ-GUARDRAIL-010-1-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-1-saved.png)

## Step 2 ✔ The platform fires the schedule: the card says the last run stopped for the approval

- ✔ the card reports that the scheduled run stopped for the approval → "The last run stopped: a step needs an approval, and no person was there to give it (approval_required_unattended). Open the run"

![UJ-GUARDRAIL-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-2.png)
![UJ-GUARDRAIL-010-2-fired.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-2-fired.png)

## Step 3 ✔ Stop the schedule (Remove schedule) so it does not fire again

- ✔ the schedule is removed (no Remove schedule button) → "removed"

![UJ-GUARDRAIL-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-3.png)
![UJ-GUARDRAIL-010-3-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-3-removed.png)

## Step 4 ✔ Open the run chat "Schedule: <pipeline S>": the run stopped at the sensitive step, nobody could approve, no card

- ✔ the scheduled run has its own chat "Schedule: <pipeline>" → "opened"
- ✔ the run stopped because a step needs an approval and the run is unattended (action fail, approval_required_unattended) → "The run stopped: a step needs an approval, and this run is unattended (started by a schedule or a trigger). Its approval action is fail. (approval_required_unattended)"
- ✔ no sensitive-action card is offered in the run chat (an unattended run cannot be approved there) → "card"

![UJ-GUARDRAIL-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-4.png)
![UJ-GUARDRAIL-010-4-run-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-4-run-chat.png)

## Step 5 ✔ The sensitive tool did not run: the file is still in the bucket

- ✔ the file that delete_file would remove is still in the bucket → "present"
- ✔ the other file is there too → "present"

![UJ-GUARDRAIL-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-5.png)
![UJ-GUARDRAIL-010-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-5-bucket.png)

## Step 6 ✔ Control, pipeline C (read_file, same toolkit, not listed): the same schedule fires and the run does not stop

- ✔ the card reports that the scheduled run finished → "The last run finished. Open the run"

![UJ-GUARDRAIL-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-6.png)
![UJ-GUARDRAIL-010-6-fired.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-6-fired.png)

## Step 7 ✔ Control: the run chat "Schedule: <pipeline C>" shows the file content, no stop notice, no card

- ✔ the scheduled run has its own chat "Schedule: <pipeline>" → "opened"
- ✔ the read_file node ran: the chat shows the code word from the file → "Chats Schedule: QA5-sched-ctrl-12181407 Dzianis Slava [Scheduled execution triggered] less than a minute ago QA5-sched-ctrl-12181407 The code word is SCW-12181407 Final state (1 keys) less than a minute ago Runs (1) GPT-5.6-Terra"
- ✔ no "needs an approval" stop notice appears for the non-listed tool → "Chats Schedule: QA5-sched-ctrl-12181407 Dzianis Slava [Scheduled execution triggered] less than a minute ago QA5-sched-ctrl-12181407 The code word is SCW-12181407 Final state (1 keys) less than a minute ago Runs (1) GPT-5.6-Terra"
- ✔ no sensitive-action card appears → "card"

![UJ-GUARDRAIL-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-7.png)
![UJ-GUARDRAIL-010-7-run-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-7-run-chat.png)

