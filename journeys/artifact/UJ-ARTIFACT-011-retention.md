---
id: "UJ-ARTIFACT-011"
title: "Keep storage tidy with retention"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J11"
spec: "specs/artifact/journeys/UJ-ARTIFACT-011-retention.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 1810, 0274, 1816"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-011 — Keep storage tidy with retention

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Keep storage tidy with retention: set a retention when creating a bucket, read it in Bucket info, edit or cancel it, keep a pinned bucket pinned |
| Old app path | bucket create/Edit with Retention policy (Days/Weeks/Months/Years + value) |
| Old TMS / auto cases | TMS 1810, 0274, 1816 |
| NG app equivalent | Create/Edit bucket with Retention (days); Bucket info popover |
| Spec | [`UJ-ARTIFACT-011-retention.js`](../../specs/artifact/journeys/UJ-ARTIFACT-011-retention.js) · `./run.sh UJ-ARTIFACT-011` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-011 evidence](../../evidence/artifact/UJ-ARTIFACT-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket `qa5-ret-<run>` with a 10 day retention (API) | seeded with a unit and value | bucket exists | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-0.png) |
| 1 | Open the bucket, open Bucket info | (not observed) | "Retention Policy: 10 days", "Number of files: 0" | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-1.png) |
| 2 | Edit bucket: name, retention 0 | name not editable; Retention policy dropdown + value | name read-only, retention shows 10; 0 → "Retention must be greater than 0." and Save disabled | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-2.png) |
| 3 | Change to 5, Cancel, reopen Bucket info | (not observed) | still 10 days | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-3.png) |
| 4 | Edit → 20 → Save, reopen Bucket info | saved (stored as unit + value) | "Retention Policy: 20 days" | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-4.png) |
| 5 | Create a bucket in the form with Retention (days) = 7 | form asks for a unit and a value (default Years / 1) | Bucket info says 7 days | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-5.png) |
| 6 | Create a bucket with the retention left empty | default 1 year | Bucket info says "Retention Policy: No expiration" | [j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-6.png) |
| 7 | Pin the bucket, Edit → 30, Save | (not observed) | still pinned (Unpin offered), 30 days | [j11-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-7.png) |

Observed (new app): every step passes on the first run. The new form takes whole days only; a retention left empty means no expiration, while the old form defaulted to 1 year (parity difference, the new docs say retention is set in days). Deleting an expired bucket is time based and not observable in a run, so only the policy is checked.
Control run for J11: the API is used only to seed the first bucket; every value that decides a check is read from Bucket info in the UI.
