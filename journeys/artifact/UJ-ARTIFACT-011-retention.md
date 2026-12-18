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
| 5 | Create a new bucket with a retention of 7 days | Bucket info of the new bucket shows 7 days. The form has a unit list (Days, Weeks, Months, Years) and a number | the form asks for a unit and a value (default Years / 1); 7 days is kept as "1 Week" (checked 2026-12-18) |
| 6 | Create a bucket and leave the retention empty | Bucket info shows no expiry ("No expiration") | default 1 year |
| 7 | Pin the bucket. Edit it: retention 30, Save | The bucket stays pinned (Unpin is offered) and the retention is 30 days | not observed |

Observed (new app, run `12181100`): steps 0 to 4, 6 and 7 pass. Step 5 fails one check, known **D1**: the New bucket form has one field "Retention (days)" and no unit list, so a bucket of 2 years needs the value 730. The old app has the unit list and a number (checked 2026-12-18 on dev.elitea.ai). Filed as [elitea-ng/elitea-platform#4076](https://github.com/elitea-ng/elitea-platform/issues/4076) (P3, step 5; the Edit form too).

Differences, not bugs of the new app (the old app is the reference for the rest):
- Old app, 7 days: stored and shown as "1 Week" (the unit is kept). New app: "7 days".
- Old app, retention 0 on Save: the error "Retention value should be greater than 0" appears after Save, and Save stays enabled. The new app shows "Retention must be greater than 0." at once and disables Save, as the TMS says. The old app deviates from the TMS.
- Empty retention: the old app gives 1 year (the form default). The new app takes the project's default retention (`resolveCreateRetention`, `services/elitea-main/internal/api/v2/artifacts/handler.go`, origin/main `cfa4f549`); on demo that default is not set, so "No expiration". A project setting, not a bug.
- Case of the unit ("Days" in the form, "days" in Bucket info): cosmetic, not filed.

Deleting an expired bucket is time based and not observable in a run, so only the policy is checked.
Control run for J11: the API is used only to seed the first bucket; every value that decides a check is read from Bucket info in the UI.
