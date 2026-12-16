# UJ-GUARDRAIL-011 — A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another: latest run

**FAIL** · run `12161642` · published 2026-12-16 15:25 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS (run 12111255, 2026-12-11) — schedules carry on_approval_required = notify_and_wait (API only; the platform default stays fail)** · old app **WORKS** · priority 2

Journey: [UJ-GUARDRAIL-011](../../journeys/guardrail/UJ-GUARDRAIL-011-scheduled-notify-and-wait.md) · spec: [UJ-GUARDRAIL-011-scheduled-notify-and-wait.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js) · report: [2026-12-16-1525-dzianisslava-rerun.md](../../reports/guardrail/2026-12-16-1525-dzianisslava-rerun.md) · [history](../../history/guardrail/UJ-GUARDRAIL-011.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit and two pipelines on delete_file (API)

- ✔ bucket, files, toolkit and both pipelines exist and are wired → "200,201/201,201,201,201,201,201"

![UJ-GUARDRAIL-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-0.png)

## Step 1 ✘ Schedule both pipelines every minute with the approval rule "pause and ask the owner" (API setup)

- ℹ schedule R / A answers → "400 / 400"
- ℹ stored rule R / A → "undefined / undefined"
- ✘ both schedules are saved with notify_and_wait and are active → "400/400"

![UJ-GUARDRAIL-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-1.png)

## Step 2 ✘ The run chats appear in the Chats list; the list says that a run needs the owner

- ℹ chat list group → "none"
- ✘ both scheduled runs have their own chat "Schedule: <pipeline>" → "missing"
- ✘ the Chats list shows that a run "needs you" → "no such group"

![UJ-GUARDRAIL-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-2.png)

## Step 3 ✘ Run R: the run is paused at the sensitive step and nothing is deleted while it waits

- ✘ the run chat shows the sensitive-action card for delete_file → "Chats What can I do for you today? GPT-5.6-Terra To completion"
- ✘ the card offers Authorize and Block → "buttons"
- ✔ while the run waits both files are still in the bucket → "{\"reject\":true,\"approve\":true}"

![UJ-GUARDRAIL-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3.png)
![UJ-GUARDRAIL-011-3-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3-bucket.png)
![UJ-GUARDRAIL-011-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-3-card.png)

## Step 4 ✘ Run R: the owner clicks Block; the file stays and the run ends

- ✘ spec ran to the end (no exception) → "locator.waitFor: Timeout 30000ms exceeded."
- error: locator.waitFor: Timeout 30000ms exceeded.

![UJ-GUARDRAIL-011-4-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-011-4-error.png)

