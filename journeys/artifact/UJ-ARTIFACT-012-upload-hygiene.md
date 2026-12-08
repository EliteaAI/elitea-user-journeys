---
id: "UJ-ARTIFACT-012"
title: "Upload hygiene"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J12"
spec: "specs/artifact/journeys/UJ-ARTIFACT-012-upload-hygiene.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 0291–0293, 0315, 0316, 0318"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-012 — Upload hygiene

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Upload hygiene: forbidden characters in a file name are refused with a clear message, valid special names upload and open, folder paths are validated (slashes, traversal, depth), uploading into an existing folder does not duplicate it |
| Old app path | upload dialog with folder path; file preview |
| Old TMS / auto cases | TMS 0291–0293, 0315, 0316, 0318 |
| NG app equivalent | upload dialog "Choose upload folder" + Additional folder path; row Preview |
| Spec | [`UJ-ARTIFACT-012-upload-hygiene.js`](../../specs/artifact/journeys/UJ-ARTIFACT-012-upload-hygiene.js) · `./run.sh UJ-ARTIFACT-012` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-012 evidence](../../evidence/artifact/UJ-ARTIFACT-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: an empty bucket `qa5-hyg-<run>`; local files `test#.txt`, `~test.txt`, `tes..t.txt` (invalid names) and `test-file_v2.txt`, `New Text 子.txt`, `report (final).txt`, `ts uplo@ad @!.txt` (valid names), `a.txt`, `b.txt`. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Upload `test#.txt`, `~test.txt` and `tes..t.txt` | Each is refused with a message that names the forbidden character or the consecutive dots. Nothing is stored | each is refused with the message of the code rules |
| 2 | In the upload dialog type the folder paths `/invalid`, `invalid//folder`, `a/../b`, `a#b`, `a b/c` and a path of 11 levels, then `valid/path`, `trail/` and a path of 10 levels | The first six are refused (absolute path, double slash, traversal, forbidden character, too deep). The last three are accepted; a trailing slash is dropped | same rules |
| 3 | Upload `test-file_v2.txt`, `New Text 子.txt`, `report (final).txt` and `ts uplo@ad @!.txt` | All four are listed | upload works |
| 4 | Open each of the four files in the preview | Each opens and shows `body of <name>` | all four open |
| 5 | Upload `a.txt` and `b.txt` into the folder `docs` | One folder `docs` holds both files | not observed |
| 6 | Upload a file into a 10-level path | The top folder `l0` appears | depth limit 10 |

Differences in the new app (known defect, not part of the expected result): **D6** step 4: the last two names open as "Failed to load file content".

New app (observed): D6 a file whose name contains `@`, `+`, `&`, `=` or `,`, or a space together with parentheses, uploads and is listed but its preview (and so its editor) answers "Failed to load file content". The request that fails is `GET /artifacts/objects/{pid}/{bucket}/<name>`: `at%40x.txt` → 404, the same name with a literal at sign → 200, `pl%2Bus.txt` → 404, `pl+us.txt` → 200, `report%20(final).txt` → 404 but `report%20%28final%29.txt` → 200; names with only a space, only parentheses, `!`, `'` or non-Latin letters work. The UI builds the key with `encodeURIComponent` (`shared/api/artifacts.ts:48`), so the 404 comes from how the server or the gateway decodes the path. The old app opens all of them. TMS ELITEA-0293 expects them to open.
Control run for J12: the same names were uploaded over the API and previewed one by one (same result), and the request URL and status were read from the network for each name.
