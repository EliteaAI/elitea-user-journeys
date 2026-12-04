---
id: "UJ-ARTIFACT-016"
title: "Send a stored file to Confluence"
priority: "3"
area: "artifact"
feature: "artifacts"
round_journey: "J16"
spec: "specs/artifact/journeys/UJ-ARTIFACT-016-confluence-attach.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 1419, 1417 (alita-sdk artifact, ART14/ART15: add file to a Confluence page)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-016 — Send a stored file to Confluence

Priority **3** · old app **WORKS**

| | |
|---|---|
| Goal | Send a stored file to Confluence: an agent attaches a file from a bucket to a Confluence page and the page lists it as an attachment |
| Old app path | agent chat with the Confluence toolkit (add_file_to_page, get_page_attachments) and a saved Confluence credential |
| Old TMS / auto cases | TMS 1419, 1417 (alita-sdk artifact, ART14/ART15: add file to a Confluence page) |
| NG app equivalent | same chat; Credentials page for the Confluence credential |
| Spec | [`UJ-ARTIFACT-016-confluence-attach.js`](../../specs/artifact/journeys/UJ-ARTIFACT-016-confluence-attach.js) · `./run.sh UJ-ARTIFACT-016` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-016 evidence](../../evidence/artifact/UJ-ARTIFACT-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a bucket with a text file, a Confluence toolkit and an agent (API) | seeded the same way | all created | [j16-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-0.png) |
| 1 | Ask the agent to run `add_file_to_page` with the page id and the bucket file path | "uploaded and added to page … as file" | the reply reports the file as added, no error | [j16-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-1.png) |
| 2 | Ask the agent to run `get_page_attachments` for the file name | the file name is returned | the reply lists the file name | [j16-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-2.png) |

New app (observed): the file lands on the page. A separate read-only call of the same tool, outside the chat, listed the attachment with the right name, a size of 35 bytes and the marker text, created by the QA user. Notes on the new app: the credential form's "Test connection" is refused for the corporate Confluence host by the platform's egress policy (the variable ELITEA_TOOLKIT_CHECK_ALLOWLIST of `elitea-main`) although saving works and the tools reach the host at run time (Q10); in the toolkit's inline test, `create_page`, `search_pages`, `get_page_id_by_title` and `execute_generic_confluence` answer "The toolkit family is not supported", `read_page_by_id` answered a gateway time-out and `add_file_to_page` is refused as a data-changing tool (Q11); the toolkit has no tool that deletes an attachment, so each run leaves one file on the page.
Control run for J16: the same two prompts were run in the old app's chat; the attachment list was read with a separate read-only call of the tool; the toolkit was checked before the run by listing the page's attachments (empty).
