---
id: "UJ-ARTIFACT-001"
title: "Create a bucket and get files into it"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J1"
spec: "specs/artifact/journeys/UJ-ARTIFACT-001-bucket-upload.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1808, 1809, 1811, 1812, 1814, 1824–1832"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-001 — Create a bucket and get files into it

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Create a bucket and get files into it: valid name, upload (1 or many, root or nested folder), resolve duplicates |
| Old app path | Artifacts → `+ Artifact Bucket` → Upload (3 paths) |
| Old TMS / auto cases | ELITEA-1808, 1809, 1811, 1812, 1814, 1824–1832 |
| NG app equivalent | `/artifacts` → Create Bucket; upload button / drag / bucket menu; duplicate dialog |
| Spec | [`UJ-ARTIFACT-001-bucket-upload.js`](../../specs/artifact/journeys/UJ-ARTIFACT-001-bucket-upload.js) · `./run.sh UJ-ARTIFACT-001` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-001 evidence](../../evidence/artifact/UJ-ARTIFACT-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. No data is seeded: the bucket is created in the UI in step 2 and deleted over the API at the end.

**Test data.** Invalid names `1bad` and `qa5_bad`. Valid name `qa5-art-<run>` (a name with capital letters is also valid and is stored in lowercase). Files: `qa5-a.txt` (`Ref: ART-<run>`), `qa5-b.txt`, `qa5-d.txt`; `qa5-a.txt` again with the text `Ref: ART-<run> v2 replaced`. Folder path `docs/sub`.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 0 | Open Artifacts | The page shows the bucket sidebar (title "Buckets") and a button to create a bucket | landing page with the bucket list |
| 1 | Click Create bucket. Enter the name `1bad`, then `qa5_bad` | The form does not create a bucket for an invalid name and tells the rule (letters, digits and hyphens; the name starts with a letter). The form is prefilled with `new-bucket` | Save stays enabled; after a click the field is invalid with "Name should start with a letter and contain only letters, numbers, and hyphen". The new app disables the button and shows a helper line |
| 2 | Enter `qa5-art-<run>` and create the bucket | The bucket appears in the sidebar, is selected, and its name is the heading | as expected; a name with capitals is stored in lowercase |
| 3 | Click Create bucket again and enter the same name | The bucket is refused with a message that the name already exists. No second bucket appears | toast "Bucket with name … already exists" |
| 4 | Click Upload files, select `qa5-a.txt`, leave the folder path empty, confirm | The file `qa5-a.txt` is a row of the file table | as expected |
| 5 | Upload `qa5-b.txt` and `qa5-d.txt` together with the folder path `docs/sub` | A folder `docs` appears; opening `docs` and then `sub` lists both files | as expected |
| 6 | Upload `qa5-a.txt` (new text) to the bucket root again | A dialog about duplicate files lists `qa5-a.txt` and offers Cancel, Skip, Keep both and Replace. It appears only when the path collides | dialog "Resolve duplicates" |
| 7 | Click Replace | Both dialogs close. The table has exactly one `qa5-a.txt`; its preview shows the new text | one file, replaced |

Observed in the old app (dev.elitea.ai, run 12021308):
- Form: Name (placeholder/default `new-bucket`), Retention policy `Years` / `1`, Save, Cancel. Docs promise Save disabled on an invalid name; **observed: Save stays enabled**, and after clicking it the field is `[invalid]` with *"Name should start with a letter and contain only letters, numbers, and hyphen"* (`1bad` and `qa5_bad` both). ⚠ keep the documented expectation for the new app, flag the old behaviour.
- Mixed-case name `QA5-Art-12021308` is saved as `qa5-art-12021308`; retention default read back via API: years 1. A 7-day retention seeded over the API reads back as weeks 1.
- Duplicate name: toast *"Bucket with name qa5-org-12021308 already exists"*.
- Upload: **Upload files** opens the OS file chooser first, then a modal with a **Path** field (prefix `<bucket>/`; empty = bucket root; after browsing into a folder it is prefilled with that folder, e.g. `docs/sub/`). Two files with Path `docs/sub` land under `docs/sub/`.
- Duplicate: dialog **Resolve duplicates** — "This file already exists in this bucket. Choose how to handle duplicates." — buttons Cancel / Skip / Replace / Keep both. Replace left one `qa5-a.txt` (18 B).
- Friction: the old UI shows "Could not load your projects." after every `goto`; fix = click the sidebar **Artifacts** link, then **Retry** (logged in REPORT.md).

Differences between the old and the new app (checked 2026-12-17, new-app run `12171736`; old-app frame from run 12021308). None is a failed check; the journey passes.

| Where | Old app (dev.elitea.ai) | New app (demo.elitea.ai) | Frames |
|---|---|---|---|
| Step 1, invalid name `qa5_bad` | The field turns red with "Name should start with a letter and contain only letters, numbers, and hyphen". Save stays enabled. TMS and the old docs say Save is disabled, so the old app deviates from TMS. | Create bucket is disabled. The helper line is neutral: "Bucket names can contain letters, numbers, and hyphens." It does not say that the name starts with a letter (the journey expects that rule). | [old](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/UJ-ARTIFACT-001-v1-invalid-name.png) · [new](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-1-invalid.png) |
| Step 1, retention | A unit list (Years) and a number, default 1 year. | One field "Retention (days)", empty. Helper: "Leave empty to use the project's default retention." | same two frames |

Filed: the missing "starts with a letter" in the new helper line is bug [elitea-ng/elitea-platform#4052](https://github.com/elitea-ng/elitea-platform/issues/4052) (P3, step 1).

Docs vs code (not UI):
- ⚠ old docs: the create form has a **required Retention Policy** (Days/Weeks/Months/Years, min 1, default **1 year**). New docs: no retention at creation, set later in whole days only. Check what the new form shows.
- old duplicate-name error text: `Bucket with name [bucket-name] already exists`.
- old code [artifacts@52f340e api/v2/buckets.py:116-151]: server strips `_` and spaces and lowercases the name before validating (`^[a-z][a-z0-9-]*$`), so `QA5_Bad` is *accepted* as `qa5bad` by the API; the old UI (`CreateBucket.jsx` yup `^[a-zA-Z][a-zA-Z0-9-]*$`, max 56) blocks `_` first. A name already taken → 400 `Bucket with name <lowercased> already exists`. No retention given → server defaults to **1 year**. Retention above the project's data-retention limit → 403 *"The data retention limit allowed in the project has been exceeded"*. Platform-managed buckets are hidden from the list and can't be created (403).
- old code [artifacts api/v2/artifacts.py:117-145]: upload is overwrite-by-default (`overwrite=true`); the duplicate/Replace/Skip/Keep-both dialog is UI logic, not an API rule. Over the project upload limit → 413 `File exceeds the N MB limit`.
- old code [artifacts api/v2/artifact.py:82-137]: rename keeps the folder, base name only (slash → 400 `File name cannot contain slashes`), same name → 400, source missing → 404, target exists → 409 `Destination file already exists`. J3 step 4 should also try a taken name and expect refusal.
- name rules agree: starts with a letter, letters/digits/hyphens, max 56; default placeholder `new-bucket`.
Control run for J1: create the bucket and upload the same file through the API (`api.sh`) to separate UI validation defects from backend ones.
