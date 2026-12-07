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

| Step | Action (UI) | Old app — documented (TMS) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Open `/artifacts` (no fixtures; bucket is created in the UI) | landing page with/without buckets (1805/1806) | Artifacts page with bucket sidebar | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-0.png) |
| 1 | Create Bucket, name `qa5-1abc` style invalid: starts with digit / has `_` | name can't start with a number (1811); only letters, digits, hyphen (1814) | the Create bucket button is disabled (no error text, only the helper line) | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-1.png) |
| 2 | Create Bucket `qa5-art-<run>`, Save | name stored lowercase (1812); duplicate name refused (1809) | bucket row appears in the sidebar and is selected | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-2.png) |
| 3 | Create the same name again | duplicate is not allowed (1809) | error, no second bucket | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-3.png) |
| 4 | Upload `qa5-a.txt` (marker `Ref: ART-<run>`) via the upload button | three upload paths (1824) | file row `qa5-a.txt` in the table | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-4.png) |
| 5 | Upload two files at once into folder path `docs/sub` | multiple files (1826), nested path | folder `docs` → `sub` shows both files | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-5.png) |
| 6 | Upload `qa5-a.txt` again to the same path | duplicate dialog (1828) | resolve dialog appears only after the path collides | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-6.png) |
| 7 | Choose **Replace** | replace overwrites (1830) | one `qa5-a.txt`, new size shown | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-7.png) |

Observed in the old app (dev.elitea.ai, run 12021308):
- Form: Name (placeholder/default `new-bucket`), Retention policy `Years` / `1`, Save, Cancel. Docs promise Save disabled on an invalid name; **observed: Save stays enabled**, and after clicking it the field is `[invalid]` with *"Name should start with a letter and contain only letters, numbers, and hyphen"* (`1bad` and `qa5_bad` both). ⚠ keep the documented expectation for the new app, flag the old behaviour.
- Mixed-case name `QA5-Art-12021308` is saved as `qa5-art-12021308`; retention default read back via API: years 1. A 7-day retention seeded over the API reads back as weeks 1.
- Duplicate name: toast *"Bucket with name qa5-org-12021308 already exists"*.
- Upload: **Upload files** opens the OS file chooser first, then a modal with a **Path** field (prefix `<bucket>/`; empty = bucket root; after browsing into a folder it is prefilled with that folder, e.g. `docs/sub/`). Two files with Path `docs/sub` land under `docs/sub/`.
- Duplicate: dialog **Resolve duplicates** — "This file already exists in this bucket. Choose how to handle duplicates." — buttons Cancel / Skip / Replace / Keep both. Replace left one `qa5-a.txt` (18 B).
- Friction: the old UI shows "Could not load your projects." after every `goto`; fix = click the sidebar **Artifacts** link, then **Retry** (logged in REPORT.md).

Docs vs code (not UI):
- ⚠ old docs: the create form has a **required Retention Policy** (Days/Weeks/Months/Years, min 1, default **1 year**). New docs: no retention at creation, set later in whole days only. Check what the new form shows.
- old duplicate-name error text: `Bucket with name [bucket-name] already exists`.
- old code [artifacts@52f340e api/v2/buckets.py:116-151]: server strips `_` and spaces and lowercases the name before validating (`^[a-z][a-z0-9-]*$`), so `QA5_Bad` is *accepted* as `qa5bad` by the API; the old UI (`CreateBucket.jsx` yup `^[a-zA-Z][a-zA-Z0-9-]*$`, max 56) blocks `_` first. A name already taken → 400 `Bucket with name <lowercased> already exists`. No retention given → server defaults to **1 year**. Retention above the project's data-retention limit → 403 *"The data retention limit allowed in the project has been exceeded"*. Platform-managed buckets are hidden from the list and can't be created (403).
- old code [artifacts api/v2/artifacts.py:117-145]: upload is overwrite-by-default (`overwrite=true`); the duplicate/Replace/Skip/Keep-both dialog is UI logic, not an API rule. Over the project upload limit → 413 `File exceeds the N MB limit`.
- old code [artifacts api/v2/artifact.py:82-137]: rename keeps the folder, base name only (slash → 400 `File name cannot contain slashes`), same name → 400, source missing → 404, target exists → 409 `Destination file already exists`. J3 step 4 should also try a taken name and expect refusal.
- name rules agree: starts with a letter, letters/digits/hyphens, max 56; default placeholder `new-bucket`.
Control run for J1: create the bucket and upload the same file through the API (`api.sh`) to separate UI validation defects from backend ones.
