# UJ-ARTIFACT-001 — Create a bucket and get files into it: latest run

**Corresponds to Old app** · run `12161528` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-001](../../journeys/artifact/UJ-ARTIFACT-001-bucket-upload.md) · spec: [UJ-ARTIFACT-001-bucket-upload.js](../../specs/artifact/journeys/UJ-ARTIFACT-001-bucket-upload.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-001.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Open the Artifacts page

- ✔ the Artifacts page shows the bucket sidebar → "Buckets"

![UJ-ARTIFACT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-0.png)

## Step 1 ✔ Invalid bucket names are refused

- ✔ the form is prefilled with new-bucket → "new-bucket"
- ✔ the submit button is disabled for "1bad" → "1bad"
- ✔ the submit button is disabled for "qa5_bad" → "qa5_bad"

![UJ-ARTIFACT-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-1.png)
![UJ-ARTIFACT-001-1-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-1-invalid.png)

## Step 2 ✔ Create the bucket

- ✔ the new bucket is listed and selected → "qa5-art-12161528"
- ✔ its heading shows the name → "qa5-art-12161528"

![UJ-ARTIFACT-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-2.png)

## Step 3 ✔ The same name is refused

- ✔ an "already exists" message is shown → "already exists"

![UJ-ARTIFACT-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-3.png)
![UJ-ARTIFACT-001-3-duplicate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-3-duplicate.png)

## Step 4 ✔ Upload one file to the bucket root

- ✔ qa5-a.txt is a row of the file table → "qa5-a.txt"

![UJ-ARTIFACT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-4.png)

## Step 5 ✔ Upload two files into docs/sub

- ✔ a docs folder row appears → "docs"
- ✔ docs/sub lists both files → "qa5-b.txt qa5-d.txt"

![UJ-ARTIFACT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-5.png)
![UJ-ARTIFACT-001-5-sub.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-5-sub.png)

## Step 6 ✔ Uploading a colliding file shows the duplicate dialog

- ✔ the "Files already exist" dialog lists qa5-a.txt → "qa5-a.txt"
- ✔ the dialog offers Cancel → "Cancel"
- ✔ the dialog offers Skip duplicates → "Skip duplicates"
- ✔ the dialog offers Keep both → "Keep both"
- ✔ the dialog offers Replace → "Replace"

![UJ-ARTIFACT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-6.png)
![UJ-ARTIFACT-001-6-duplicate-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-6-duplicate-dialog.png)

## Step 7 ✔ Replace overwrites the file

- ✔ both dialogs are gone → "0"
- ✔ exactly one qa5-a.txt row in the file table → "1"
- ✔ the preview shows the replaced content (v2 marker) → "v2 replaced"

![UJ-ARTIFACT-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-7.png)
![UJ-ARTIFACT-001-7-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-001-7-preview.png)

