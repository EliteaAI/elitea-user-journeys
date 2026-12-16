# UJ-GUARDRAIL-010 — A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs: latest run

**FAIL** · run `12161636` · published 2026-12-16 15:25 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS (run 12101253, first run) — against the new docs (unattended default fail); differs from v1 and from TMS 4456/4467 (see Parity differences)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-GUARDRAIL-010](../../journeys/guardrail/UJ-GUARDRAIL-010-scheduled-sensitive-tool.md) · spec: [UJ-GUARDRAIL-010-scheduled-sensitive-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-010-scheduled-sensitive-tool.js) · report: [2026-12-16-1525-dzianisslava-rerun.md](../../reports/guardrail/2026-12-16-1525-dzianisslava-rerun.md) · [history](../../history/guardrail/UJ-GUARDRAIL-010.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit and two pipelines: delete_file (listed) and read_file (not listed) (API)

- ✔ bucket, files, toolkit and both pipelines exist and are wired → "200,201/201,201,201,201,201,201"

![UJ-GUARDRAIL-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-0.png)

## Step 1 ✘ Pipeline S (delete_file, listed): open Triggers & schedules, choose Every minute, turn it on and save

- ✘ the card shows the schedule as saved: a "Next run" line appears → "y of week Every Specific Range Every N minute – hour – day (month) – month – day (week) Every minute Time zone Time zone The schedule runs at these clock times in this time zone. Enabled Save schedule"
- ℹ approval rule control on the schedule card → "none (v1 has Approval Rule: Pause and ask me / Run without asking)"

![UJ-GUARDRAIL-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-1.png)
![UJ-GUARDRAIL-010-1-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-1-saved.png)

## Step 2 ✘ The platform fires the schedule: the card says the last run started

- ✘ the card reports that the scheduled run started → "(no last-run line within 200 s)"

![UJ-GUARDRAIL-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-2.png)
![UJ-GUARDRAIL-010-2-fired.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-2-fired.png)

## Step 3 ✘ Stop the schedule (Remove schedule) so it does not fire again

- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-GUARDRAIL-010-3-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-010-3-error.png)

