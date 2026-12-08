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

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-ret-<run>` created with a retention of 10 days. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the bucket and open Bucket info | The info shows the retention policy (10 days) and the number of files (0) | not observed |
| 2 | Open Edit bucket. Look at the name. Enter a retention of 0 | The name is read-only and the retention shows 10. A retention of 0 is refused ("Retention must be greater than 0.") and Save is disabled | the retention is a unit (Days / Weeks / Months / Years) plus a value |
| 3 | Enter 5, click Cancel and open Bucket info again | The retention is still 10 days | not observed |
| 4 | Edit again, enter 20 and click Save. Open Bucket info | The info shows 20 days | saved as unit and value |
| 5 | Create a new bucket with a retention of 7 days | Bucket info of the new bucket shows 7 days | the form asks for a unit and a value (default Years / 1) |
| 6 | Create a bucket and leave the retention empty | Bucket info shows no expiry ("No expiration") | default 1 year |
| 7 | Pin the bucket. Edit it: retention 30, Save | The bucket stays pinned (Unpin is offered) and the retention is 30 days | not observed |

Observed (new app): every step passes on the first run. The new form takes whole days only; a retention left empty means no expiration, while the old form defaulted to 1 year (parity difference, the new docs say retention is set in days). Deleting an expired bucket is time based and not observable in a run, so only the policy is checked.
Control run for J11: the API is used only to seed the first bucket; every value that decides a check is read from Bucket info in the UI.
