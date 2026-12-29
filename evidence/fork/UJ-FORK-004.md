# UJ-FORK-004 — Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source: latest run

**KNOWN** · run `12292152` · published 2026-12-29 17:58 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3)** · old app **WORKS** · priority 1

Journey: [UJ-FORK-004](../../journeys/fork/UJ-FORK-004-fork-nested-pipeline-tree.md) · spec: [UJ-FORK-004-fork-nested-pipeline-tree.js](../../specs/fork/journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-004.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-004.md) · [history](../../history/fork/UJ-FORK-004.md)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D2** reproduced ([#4950](https://github.com/elitea-ng/elitea-platform/issues/4950)) · **D1** reproduced ([#4953](https://github.com/elitea-ng/elitea-platform/issues/4953)) · **D3** reproduced ([#4951](https://github.com/elitea-ng/elitea-platform/issues/4951))

## Step 0 ✔ Seed the tree: main pipeline → agent + nested pipeline → agent (API)


## Step 1 ✔ Run the main pipeline v2 in the source project: the marker and the nested calls

- ✔ the pipeline opens on v2 (route carries the v2 id) → "/app/pipelines/all/163/251?name=qa5-fk4-main-12292152"
- ℹ NOT RUN: the source run cannot answer in this project → "Elitea This agent turn requires the current execution path. Details for support 1 minute ago"

## Step 2 ✘ Menu → Fork → "Fork parameters": main entity, nested entities, Fork disabled, project list

- ℹ fork dialog → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12292152 Type: pipeline Cancel Fork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12292152 Type: pipeline Can"
- ✔ the main entity is the pipeline, type pipeline → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12292152 Type: pipeline Cancel Fork"
- ✘ Fork is disabled until a project is picked `[D2]` → "Fork button"
- ℹ PROJECT field shows → "(blank)"
- ✘ the PROJECT field shows a prompt or a project, never a blank `[D2]` → """"
- ✘ a "Nested entities" section lists the nested pipeline and both agents `[D1]` → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12292152 Type: pipeline Cancel Fork"
- ℹ project options → "["Select project", "<TARGET_PROJECT>"]"

## Step 3 ✘ Pick the target project → Fork → the copies are created

- ✔ Fork becomes enabled once a project is picked → "<TARGET_PROJECT>"
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✔ the fork reports success (any success message) → "notice:A copy was created in the chosen project."
- ✘ a "Fork Complete" view names 2 Pipelines and 2 Agents (old app) `[D3]` → "notice:A copy was created in the chosen project."

## Step 4 ✔ The target project holds copies of the main pipeline, the nested pipeline and both agents

- ✔ the target project has "qa5-fk4-main-12292152" exactly once → "1 found"
- ✔ the target project has "qa5-fk4-p2-12292152" exactly once → "1 found"
- ✔ the target project has "qa5-fk4-a1-12292152" exactly once → "1 found"
- ✔ the target project has "qa5-fk4-a2-12292152" exactly once → "1 found"
- ✔ the copies are not the source entities (new ids) → "165,167,166,168"
- ✔ the nested pipeline copy is a pipeline, the agent copies are not → "pipeline / openai / openai"

## Step 5 ✔ The fork of the main pipeline has one version and is linked to the copies of its sub-entities

- ✔ the fork page lists the agent tool and the nested pipeline tool by name → "Pipelines qa5-fk4-main-12292152 v2 – 29.12.2026 Save As Version Save Discard Chat GENERAL Name * Description Enable MCP access Tags TOOLS qa5-fk4-a1-12292152 v2 Used by Sub qa5-fk4-p2-12292152 v2 Used"
- ✔ exactly one version (the forked one) → "versions: v2"
- ✔ the version is linked to the TARGET copies of a1 and p2, not to the source ones → "166,167"
- ✔ each link points to the copy's own (only) version, the selected one → "195,196"
- ✔ no link points to a source entity → "links checked"
- ✔ the nested pipeline copy is linked to the target copy of a2 → "p2 → a2"
- ✔ the main copy keeps the selected version (v2 content: its marker, not the base one) → "state: input: type: str messages: type: list entry_point: Sub nodes: - id: Sub type: agent input: "
- ✔ the a1 copy has one version and it is the selected one (A1V2, not the base) → "1 version(s): Reply with one line: Ref: QA5-12292152-A1V2"
- ✔ the a2 copy has one version and it is the selected one (A2V2, not the base) → "1 version(s): Reply with one line: Ref: QA5-12292152-A2V2"
- ✔ the nested pipeline copy keeps the selected version (v2: Deep → agent a2) → "state: input: type: str messages: type: list entry_point: Deep nodes: - id: Deep type: agent input"
- ℹ Forked from marks on the target pipelines list (card + table) → "2"
- ✔ the target pipelines list marks the copies as "Forked from" (main and nested pipeline: at least 2) → "2"

## Step 6 ✔ Run the fork in the target project: same output as the source, nested copies called

- ✔ the fork run prints the same marker as the source (…-MAINV2) → "Ref: QA5-12292152-MAINV2 How to proceed? To resume the pipeline - type anything..."
- ✔ the base marker is not in the reply (the selected version was forked) → "Ref: QA5-12292152-MAINV2 How to proceed? To resume the pipeline - type anything"
- ✔ the run called the nested agent and the nested pipeline → "steps in the reply"

## Step 7 ✔ Edit the source afterwards: the source changes, the fork stays as forked

- ✔ the source edit was accepted → "HTTP 201"
- ✔ the source now stores …-MAINV2-EDITED → "state: input: type: str messages: type: list entry_point: Sub nodes: - id: Sub type: agent input: "
- ✔ the fork still stores …-MAINV2 (unchanged, no EDITED) → "state: input: type: str messages: type: list entry_point: Sub nodes: - id: Sub type: agent input: "
- ℹ NOT RUN: the source run after the edit cannot answer → "Elitea This agent turn requires the current execution path. Details for support 1 minute ago"

## Step 8 ✔ Clean up the fixtures (API, by exact run name)

- ℹ delete fork main qa5-fk4-main-12292152 → "HTTP 204"
- ℹ delete fork p2 qa5-fk4-p2-12292152 → "HTTP 204"
- ℹ delete fork a1 qa5-fk4-a1-12292152 → "HTTP 204"
- ℹ delete fork a2 qa5-fk4-a2-12292152 → "HTTP 204"
- ℹ delete source main qa5-fk4-main-12292152 → "HTTP 204"
- ℹ delete source p2 qa5-fk4-p2-12292152 → "HTTP 204"
- ℹ delete source a1 qa5-fk4-a1-12292152 → "HTTP 204"
- ℹ delete source a2 qa5-fk4-a2-12292152 → "HTTP 204"
- ✔ nothing of this run remains in the source or the target project → "8 deleted; left: none"

