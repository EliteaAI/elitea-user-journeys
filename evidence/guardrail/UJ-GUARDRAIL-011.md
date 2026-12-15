# UJ-GUARDRAIL-011 — A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another: latest run

**Corresponds to Old app** · run `12111255` · published 2026-12-11 09:59 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS (run 12111255, 2026-12-11) — schedules carry on_approval_required = notify_and_wait (API only; the platform default stays fail)** · old app **WORKS** · priority 2

Journey: [UJ-GUARDRAIL-011](../../journeys/guardrail/UJ-GUARDRAIL-011-scheduled-notify-and-wait.md) · spec: [UJ-GUARDRAIL-011-scheduled-notify-and-wait.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-011.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-011-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit and two pipelines on delete_file (API)

- ✔ bucket, files, toolkit and both pipelines exist and are wired → "200,201/201,201,201,201,201,201"

![UJ-GUARDRAIL-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-0.png)

## Step 1 ✔ Schedule both pipelines every minute with the approval rule "pause and ask the owner" (API setup)

- ℹ schedule R / A answers → "200 / 200"
- ℹ stored rule R / A → "notify_and_wait / notify_and_wait"
- ✔ both schedules are saved with notify_and_wait and are active → "200/200"

![UJ-GUARDRAIL-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-1.png)

## Step 2 ✔ The run chats appear in the Chats list; the list says that a run needs the owner

- ℹ chat list group → "2 needs you"
- ✔ both scheduled runs have their own chat "Schedule: <pipeline>" → "both"
- ✔ the Chats list shows that a run "needs you" → "2 needs you"

![UJ-GUARDRAIL-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-2.png)
![UJ-GUARDRAIL-011-2-needs-you.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-2-needs-you.png)

## Step 3 ✔ Run R: the run is paused at the sensitive step and nothing is deleted while it waits

- ✔ the run chat shows the sensitive-action card for delete_file → "2111255 ⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-nw-tk-12111255.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-nw-tk-12111255.delete_file'. Authorize Block Block with Comment less than a minute ago GPT-5.6-Terra To completio
- ✔ the card offers Authorize and Block → "buttons"
- ✔ while the run waits both files are still in the bucket → "{\"reject\":true,\"approve\":true}"

![UJ-GUARDRAIL-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3.png)
![UJ-GUARDRAIL-011-3-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3-bucket.png)
![UJ-GUARDRAIL-011-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3-card.png)

## Step 4 ✔ Run R: the owner clicks Block; the file stays and the run ends

- ℹ chat text after Block → "chedule: QA5-nw-reject-12111255 Dzianis Slava run 1 minute ago QA5-nw-reject-12111255 Pipeline stopped — the action delete_file (toolkit type: artifact, node: DeleteFile) was blocked by user. Downstream nodes that depend on delete_file output were skipped to prevent invalid data. Tip: Regenerate th
- ✔ the card is gone after Block → "card"
- ✔ the rejected file is still in the bucket → "present"

![UJ-GUARDRAIL-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-4.png)
![UJ-GUARDRAIL-011-4-after-block.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-4-after-block.png)

## Step 5 ✔ Run A: the owner clicks Authorize; the run goes on and deletes the file

- ℹ chat text after Authorize → "Chats Schedule: QA5-nw-approve-12111255 run 1 minute ago QA5-nw-approve-12111255 File \"qa5-approve-12111255.txt\" deleted successfully. 1 minute ago GPT-5.6-Terra To completion"
- ✔ the card is gone after Authorize → "card"
- ✔ the approved file is deleted from the bucket → "deleted"
- ✔ the rejected file is still there (run R was not touched) → "present"

![UJ-GUARDRAIL-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-5.png)
![UJ-GUARDRAIL-011-5-after-authorize.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-5-after-authorize.png)
![UJ-GUARDRAIL-011-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-5-bucket.png)
![UJ-GUARDRAIL-011-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-5-card.png)

