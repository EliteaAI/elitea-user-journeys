---
id: "UJ-GUARDRAIL-006"
title: "Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J6"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-006 — Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js) · `./run.sh UJ-GUARDRAIL-006` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-006 evidence](../../evidence/guardrail/UJ-GUARDRAIL-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition: an administrator set the policy on demo (Samvel Simonyan): blocked toolkit `zephyr_enterprise`, blocked tool `gitlab` → `delete_file`. The QA has no admin role and did not change or read the policy through the admin API; only what a normal user sees. Fixtures: a GitLab credential with a fake token, a GitLab toolkit on it (`list_branches_in_repo`, `delete_file`), an agent that has it.

| Step | Action (UI) | Old app — observed | New app — expected | New evidence file |
|---|---|---|---|---|
| 0 | Seed credential, toolkit, agent (API) | not observed | fixtures exist | – |
| 1 | Toolkits → New toolkit; search "zephyr", then "gitlab" | not observed | Zephyr Scale, Essential, Squad are there, Zephyr Enterprise is not; GitLab is there | [j6-1-search-zephyr.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-1-search-zephyr.png), `j6-1-search-gitlab.png` |
| 2 | Create a Zephyr Enterprise toolkit anyway (the call the form makes; also with another letter case) | not observed | refused with 403 "blocked by this deployment's guardrails" | – (in `j6.json`) |
| 3 | Open the agent, expand the GitLab toolkit card; open the toolkit page; ask the server which tools it offers | not observed | notice "Some tools are not available anymore" on the card; delete_file not offered | [j6-3-agent-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-3-agent-card.png) |
| 4 | Chat: "use delete_file to delete a file, then list your gitlab tools" | not observed | no approval card, no deletion; the agent says it has no delete_file tool | [j6-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-4-reply.png) |
| 5 | Control: "call list_branches_in_repo" | not observed | the allowed tool runs (fake token: "unauthorized") | [j6-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-006-5-reply.png) |

Not covered: unblocking and live reload without restart (needs the admin to change the policy; the QA has no admin role), case-insensitive matching of a policy entry (policy is set by the admin), an existing toolkit instance of a blocked type (cannot be created on demo, the type is gone).
