---
id: "UJ-ARTIFACT-020"
title: "Create an Artifact toolkit in the UI"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J20"
spec: "specs/artifact/journeys/UJ-ARTIFACT-020-toolkit-form.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1866, 1867 (cancel part)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-020 — Create an Artifact toolkit in the UI

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Create an Artifact toolkit in the UI: choose the type, fill the form, save, test List files, cancel creates nothing |
| Old app path | Toolkits & Indexes → Add → Artifact; Test panel |
| Old TMS / auto cases | ELITEA-1866, 1867 (cancel part) |
| NG app equivalent | New toolkit → Choose the toolkit type → Artifact form; test panel on the right |
| Spec | [`UJ-ARTIFACT-020-toolkit-form.js`](../../specs/artifact/journeys/UJ-ARTIFACT-020-toolkit-form.js) · `./run.sh UJ-ARTIFACT-020` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-020 evidence](../../evidence/artifact/UJ-ARTIFACT-020.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets and toolkits; English UI; Chrome. Test data: an empty bucket `qa5-tkf-<run>`, created over the API before the steps (not a user step); a toolkit name `qa5-tk-<run>`. The bucket and the toolkit are deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open Toolkits & Indexes, click New toolkit (Add). In "Choose the toolkit type" type `art` in the search field | The page is titled "Choose the toolkit type". Only the Artifact toolkit is listed | as expected; the old Add button goes straight to the chooser |
| 2 | Click the Artifact card | A form with Toolkit Name, Description, Embedding Model and Bucket opens; the TOOLS section lists 16 tools; Save and Cancel are offered | as expected; the old form also has a Pgvector configuration and has all 16 tools ticked |
| 3 | Enter the name and the bucket name, tick List files, click Save | The toolkit opens: the header shows its name, the address holds its id, the tabs Configuration and Indexes are shown, the bucket field keeps the bucket name | as expected |
| 4 | In Test settings choose the tool List files and click Run tool | The tool runs and returns a result without an error (an empty list for the empty bucket) | `list_files` returned `total 0, rows []` |
| 5 | Open a new Artifact form, enter a name and a bucket name, click Cancel | A warning asks "Are you sure you want to cancel creation of this toolkit?"; Discard closes the form. No toolkit and no bucket with these names exist | not re-walked (TMS 1867 part 2) |

Differences in the new app (not part of the expected result): no tool is ticked in a new form (the old app ticks all 16); the new form has no Pgvector configuration; Test settings lists only the ticked tools; the toolkit page of the new app has the test panel on the right of the form. After Discard the new app shows the type chooser again, the TMS says the Toolkits list.
Notes on the TMS: 1866 says saving the toolkit creates the bucket and that it shows up in Artifacts. In both apps the toolkit is saved without a bucket (the bucket list does not change). The new app answers "no such file or bucket" when List files runs for a bucket that does not exist; the old app returned an empty list. 1867 says saving with an existing bucket name fails with "Bucket with name … already exists". The old app saved such a toolkit without an error. Both statements look outdated; ask the TMS owner.
