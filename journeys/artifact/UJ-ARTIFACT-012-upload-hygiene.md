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

| Step | Action (UI) | Old app — observed / from code | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an empty bucket (API) | seeded the same way | bucket exists, "No files in this bucket" | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-0.png) |
| 1 | Upload `test#.txt`, `~test.txt`, `tes..t.txt` | code: refused with the message above | each is refused with a message naming `#`, `~` or consecutive dots; nothing is stored | [j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-1.png) |
| 2 | In the upload dialog type folder paths `/invalid`, `invalid//folder`, `a/../b`, `a#b`, `a b/c`, 11 levels, then `valid/path`, `trail/`, 10 levels | code: same rules (absolute, double slash, traversal, forbidden or invalid characters, depth 10; trailing slash dropped) | the first six are refused with their own message and Continue disabled; the last three are accepted | [j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-2.png) |
| 3 | Upload `test-file_v2.txt`, `New Text 子.txt`, `report (final).txt`, `ts uplo@ad @!.txt` | upload works (API seed) | all four are listed | [j12-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-3.png) |
| 4 | Open each in the preview | all open and show their content | each shows `body of <name>` (D6: the last two say "Failed to load file content") | [j12-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-4.png) |
| 5 | Upload `a.txt` and `b.txt` into folder `docs` | (not observed) | one `docs` folder holding both | [j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-5.png) |
| 6 | Upload into a 10 level path | depth limit 10 (code) | the top folder `l0` appears | [j12-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-012-6.png) |

New app (observed): D6 a file whose name contains `@`, `+`, `&`, `=` or `,`, or a space together with parentheses, uploads and is listed but its preview (and so its editor) answers "Failed to load file content". The request that fails is `GET /artifacts/objects/{pid}/{bucket}/<name>`: `at%40x.txt` → 404, the same name with a literal at sign → 200, `pl%2Bus.txt` → 404, `pl+us.txt` → 200, `report%20(final).txt` → 404 but `report%20%28final%29.txt` → 200; names with only a space, only parentheses, `!`, `'` or non-Latin letters work. The UI builds the key with `encodeURIComponent` (`shared/api/artifacts.ts:48`), so the 404 comes from how the server or the gateway decodes the path. The old app opens all of them. TMS ELITEA-0293 expects them to open.
Control run for J12: the same names were uploaded over the API and previewed one by one (same result), and the request URL and status were read from the network for each name.
