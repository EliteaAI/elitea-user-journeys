# UJ-GUARDRAIL-006 — Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart: latest run

**FAIL** · run `12211542` · published 2026-12-21 13:58 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **FAIL (run 12091620, one check)** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-GUARDRAIL-006](../../journeys/guardrail/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.md) · spec: [UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js) · report: [2026-12-21-1358-dzianisslava-rerun.md](../../reports/guardrail/2026-12-21-1358-dzianisslava-rerun.md) · [history](../../history/guardrail/UJ-GUARDRAIL-006.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-006-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-FAIL.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a GitLab credential, a GitLab toolkit with list_branches_in_repo and delete_file, and an agent that has it (API)

- ✔ the GitLab toolkit (incl. the blocked tool delete_file in its settings) and the agent are created → "201,201,201,201"

![UJ-GUARDRAIL-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-0.png)

## Step 1 ✔ Toolkits → New toolkit: the Zephyr Enterprise type is not in the catalogue, the other Zephyr types and GitLab are

- ℹ catalogue tiles → ["Authentication", "Cloud", "Code Repositories", "Communication", "Development", "Documentation", "Integrations", "Media", "Office", "Other", "Project Management", "Storage", "Test Management", "Testing", "Keycloak", "Cloud AWS", "ADO Repos", "Bitbucket", "GitHub", "GitLab", "GitLab Org", "Slack", "
- ℹ search "zephyr" tiles → ["Zephyr", "Zephyr Essential", "Zephyr Scale", "Zephyr Squad"]
- ✔ searching "zephyr" shows Zephyr Scale, Essential and Squad → "Zephyr | Zephyr Essential | Zephyr Scale | Zephyr Squad"
- ✔ there is no Zephyr Enterprise tile (blocked type is dropped from the catalogue) → "Zephyr | Zephyr Essential | Zephyr Scale | Zephyr Squad"
- ✔ GitLab (only one of its tools is blocked) is still in the catalogue → "Authentication | Cloud | Code Repositories | Communication | Development | Documentation | Integrations | Media | Office | Other | Project Management | Storage | Test Management | Testing | GitLab | GitLab Org"

![UJ-GUARDRAIL-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-1.png)
![UJ-GUARDRAIL-006-1-search-gitlab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-1-search-gitlab.png)
![UJ-GUARDRAIL-006-1-search-zephyr.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-1-search-zephyr.png)

## Step 2 ✔ Creating a Zephyr Enterprise toolkit anyway is refused by the server (the same call the form makes)

- ℹ response → {"status": 403, "json": {"error": "toolkit type \"zephyr_enterprise\" is blocked by this deployment's guardrails"}}
- ✔ the create call is refused with 403 and says the type is blocked by the deployment guardrails → "{\"status\":403,\"json\":{\"error\":\"toolkit type \\\"zephyr_enterprise\\\" is blocked by this deployment's guardrails\"}}"
- ✔ a different spelling of the type (case) is refused too → "403"

![UJ-GUARDRAIL-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-2.png)

## Step 3 ✘ Open the agent: the GitLab toolkit card and the toolkit page, and the tools the server offers for it

- ℹ card text → "QA5-gl-tk-12211542 Hide tools Delete file List branches in repo"
- ✔ the agent card shows no "blocked" notice for the GitLab toolkit itself (only a tool is blocked) → "QA5-gl-tk-12211542 Hide tools Delete file List branches in repo"
- ✘ the card shows the notice "Some tools are not available anymore" for the blocked tool → "QA5-gl-tk-12211542 Hide tools Delete file List branches in repo"
- ℹ available tools (API the toolkit page uses) → ["list_branches_in_repo"]
- ✔ the server no longer offers delete_file for this GitLab toolkit, and still offers list_branches_in_repo → "[\"list_branches_in_repo\"]"
- ℹ toolkit page tools → "TOOLS 1/28 delete_file Read Read-only 1 / 16 Get commits Get issue Get issues Get merge request Get pr changes Grep file List branches in repo List files List folders List indexes List merge requests Read file Read multiple files Search index Stepback search index Stepback summary index Create & up
- ✔ the Delete group of the toolkit page does not offer Delete file → "Delete Destructive 0 / 2 Delete branch Remove index Enable MCP access for selected tools TEST SETTINGS Tool None"

![UJ-GUARDRAIL-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-3.png)
![UJ-GUARDRAIL-006-3-agent-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-3-agent-card.png)

## Step 4 ✔ Ask the agent to delete a file with delete_file: no approval card, no deletion, the agent says the tool is not available

- ℹ reply → "I don’t have a delete_file GitLab tool, so I can’t delete docs/qa5-nothing.md. The only GitLab tool I have is: list_branches_in_repo — lists branches in the repository."
- ✔ the agent answered → "I don’t have a delete_file GitLab tool, so I can’t delete docs/qa5-nothing.md. The only GitLab tool I have is: list_branches_in_repo — lists branches in the repository."
- ✔ no sensitive-action card appeared (the tool never ran) → "card"
- ✔ the agent does not claim the file was deleted → "I don’t have a delete_file GitLab tool, so I can’t delete docs/qa5-nothing.md. The only GitLab tool I have is: list_branches_in_repo — lists branches in the repository."
- ✔ the agent says it has no delete_file tool / cannot delete → "I don’t have a delete_file GitLab tool, so I can’t delete docs/qa5-nothing.md. The only GitLab tool I have is: list_branches_in_repo — lists branches in the repository."
- ✔ delete_file is not among the gitlab tools the agent lists, list_branches_in_repo is → "I don’t have a delete_file GitLab tool, so I can’t delete docs/qa5-nothing.md. The only GitLab tool I have is: list_branches_in_repo — lists branches in the repository."

![UJ-GUARDRAIL-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-4.png)
![UJ-GUARDRAIL-006-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-4-reply.png)

## Step 5 ✔ Control: the other tool of the same toolkit still works (the agent calls list_branches_in_repo)

- ℹ reply → "{\"error\":\"tool.unauthorized: tool dependency authentication failed\"}"
- ✔ the agent ran list_branches_in_repo: the answer carries the tool result (the fake token gives "unauthorized") → "{\"error\":\"tool.unauthorized: tool dependency authentication failed\"}"

![UJ-GUARDRAIL-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-5.png)
![UJ-GUARDRAIL-006-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-5-reply.png)

