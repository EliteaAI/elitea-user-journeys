# UJ-ARTIFACT-012 — Upload hygiene: latest run

**KNOWN** · run `12031305` · published 2026-12-03 10:36 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-012](../../journeys/artifact/UJ-ARTIFACT-012-upload-hygiene.md) · spec: [UJ-ARTIFACT-012-upload-hygiene.js](../../specs/artifact/journeys/UJ-ARTIFACT-012-upload-hygiene.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-012.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D6** reproduced

## Step 0 ✔ Seed an empty bucket (API)

- ✔ the bucket exists and is empty → "200"

![UJ-ARTIFACT-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-0.png)

## Step 1 ✔ Files with forbidden characters in the name are refused

- ✔ test#.txt is refused with a message that names the problem → "/Filenames cannot contain \"#\"/"
- ✔ ~test.txt is refused with a message that names the problem → "/Filenames cannot contain \"~\"/"
- ✔ tes..t.txt is refused with a message that names the problem → "/Filenames cannot contain consecutive dots/"
- ✔ none of them was stored → "0 rows"
- ℹ message wording → "the new message stops after the character; the old UI code adds \"Please rename your file and try again.\""

![UJ-ARTIFACT-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-1.png)
![UJ-ARTIFACT-012-1-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-1-refused.png)

## Step 2 ✔ The folder path is validated in the upload dialog

- ✔ "/invalid" is refused (absolute path) → "nal folder path Absolute paths are not allowed. Path must be relative to the current location. Cancel Continue"
- ✔ "invalid//folder" is refused (double slash) → "05 Additional folder path Additional folder path Path must not contain consecutive separators. Cancel Continue"
- ✔ "a/../b" is refused (path traversal) → "th Additional folder path Path contains forbidden pattern \"..\". Path traversal is not allowed. Cancel Continue"
- ✔ "a#b" is refused (forbidden character) → "12031305 Additional folder path Additional folder path \"a#b\" contains forbidden character \"#\". Cancel Continue"
- ✔ "a b/c" is refused (space in a folder name) → "ontains invalid characters. Only letters, numbers, dots, hyphens, and underscores are allowed. Cancel Continue"
- ✔ "l0/l1/l2/l3/l4/l5/l6/l7/l8/l9/l10" is refused (11 levels) → "-hyg-12031305 Additional folder path Additional folder path Maximum folder depth is 10 levels. Cancel Continue"
- ✔ "valid/path" is accepted → "itional folder path Leave empty to upload to the current folder. Cancel Continue"
- ✔ "trail/" is accepted (the trailing slash is dropped) → "itional folder path Leave empty to upload to the current folder. Cancel Continue"
- ✔ 10 levels are accepted → "itional folder path Leave empty to upload to the current folder. Cancel Continue"

![UJ-ARTIFACT-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-2.png)
![UJ-ARTIFACT-012-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-2-dialog.png)

## Step 3 ✔ Valid names with spaces, @, !, parentheses and non-Latin letters upload

- ✔ all four files are listed → "true,true,true,true"

![UJ-ARTIFACT-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-3.png)
![UJ-ARTIFACT-012-3-listed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-3-listed.png)

## Step 4 ✘ Each of them opens in the preview

- ✔ test-file_v2.txt opens and shows its content → "content"
- ✔ New Text 子.txt opens and shows its content → "content"
- ✘ report (final).txt opens and shows its content `[D6]` → "Failed to load file content"
- ✘ ts uplo@ad @!.txt opens and shows its content `[D6]` → "Failed to load file content"

![UJ-ARTIFACT-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-4.png)
![UJ-ARTIFACT-012-4-failed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-4-failed.png)

## Step 5 ✔ Uploading into an existing folder does not duplicate it

- ✔ there is exactly one "docs" folder → "1"
- ✔ the folder holds both files → "a.txt, b.txt"

![UJ-ARTIFACT-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-5.png)
![UJ-ARTIFACT-012-5-docs.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-5-docs.png)

## Step 6 ✔ A path of 10 levels uploads

- ✔ the top folder l0 appears → "l0"

![UJ-ARTIFACT-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-6.png)
![UJ-ARTIFACT-012-6-deep.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-6-deep.png)

