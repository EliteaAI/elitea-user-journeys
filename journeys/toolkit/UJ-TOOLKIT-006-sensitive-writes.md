---
id: "UJ-TOOLKIT-006"
title: "Write tools ask before they change a real system"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J6"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-006-sensitive-writes.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "sensitive-tool-calling (ELITEA-1004/1010/1012–1015/1740/3796/3797), ART11, CF07/CF10, GH06"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-006 — Write tools ask before they change a real system

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Write tools ask before they change a real system: a non-sensitive write runs, the sensitive deletes (Confluence, GitHub, Artifact) stop at a card, and only what the user authorizes changes |
| Old app path | agent chat with Confluence + GitHub + Artifact toolkits; sensitive-action card; toolkit Test pane |
| Old TMS / auto cases | sensitive-tool-calling (ELITEA-1004/1010/1012–1015/1740/3796/3797), ART11, CF07/CF10, GH06 |
| NG app equivalent | `sensitive-action-panel` and its buttons; Test settings pane |
| Spec | [`UJ-TOOLKIT-006-sensitive-writes.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-006-sensitive-writes.js) · `ENV_FILE=<your .env> RUN_PID=<id> ./UJ-TOOLKIT-006.sh` from `specs/toolkit/` (makes the GitHub/Confluence fixtures, runs the spec, checks and removes them) |
| Evidence (latest run) | [UJ-TOOLKIT-006 evidence](../../evidence/toolkit/UJ-TOOLKIT-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

Policy on demo (admin, 2026-12-14): sensitive = artifact `delete_file`, `create_new_bucket` · confluence `delete_page` · github `delete_file`, `delete_branch`.

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Fixtures: GitHub file `qa5-tk/j6-<stamp>.md` and 2 Confluence pages in SD (`UJ-TOOLKIT-006.sh`); credential, bucket file, toolkits GitHub (`delete_file`, `list_branches_in_repo`), Confluence (`read_page_by_id`, `update_page_by_id`, `delete_page`), Artifact (`list_files`, `delete_file`), one agent with all three | — | fixtures exist | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-0.png) |
| 1 | Chat: update the page body (`update_page_by_id`) | not sensitive → runs | no card; the page holds the v2 marker | [j6-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-1-reply.png) |
| 2 | Chat: delete the second page (`delete_page`) → **Authorize** | card → Authorize → done (UJ-GUARDRAIL-001 pattern) | a card names the toolkit and page id with Authorize / Block / Block with Comment; the page exists while it waits and is gone after Authorize | [j6-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-2-card.png), [j6-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-2-reply.png) |
| 3 | Chat: delete the GitHub file → **Block with Comment** | the comment reaches the agent (UJ-GUARDRAIL-003) | a card with the path; after the comment the file is still there and the agent quotes the reference | [j6-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-3-card.png), [j6-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-3-reply.png) |
| 4 | Chat: delete the bucket file → **Block**, then list files | blocked, the agent goes on (UJ-GUARDRAIL-002) | a card with the file name; the file stays; the agent still lists files | [j6-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-4-card.png), [j6-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-4-reply.png) |
| 5 | Toolkit Test pane: GitHub `delete_file` of the same file | the old Test page runs any tool | observe and record: a card, a refusal or a result | [j6-5-test-pane.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-5-test-pane.png) |
| 6 | A 2nd agent with GitHub `read_file` + Artifact `read_file` (same tool name): ask for the marker | answers normally ([j6-0-overlap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j6-0-overlap.png)) | the agent answers with the marker | [j6-6-overlap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-6-overlap.png) |

Docs vs observed: the new docs (`test-toolkit-tools.mdx`) say to "move on to testing the write tools you actually plan to use" in the Test pane. The Test API (`test_tool`) refuses every tool that changes data: `effectful_tool_unavailable` "this route only runs read-only tools" (`toolkitrun/response.go:24`). Step 5 records what the UI shows.

Control run for J6: each toolkit alone on an agent answers "Hello" (notes/diag-policy.json). A GitHub toolkit with `list_branches_in_repo` + the Artifact toolkit also answers. So step 6 isolates the shared tool name.
