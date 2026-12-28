# UJ-FORK-004 — Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source: latest run

**FAIL** · run `12280950` · 2026-12-28 · maryna-apanasik · round · demo.elitea.ai · journey verdict **BLOCKED · run FAIL** · old app **WORKS** · priority 1

Journey: [UJ-FORK-004](../../journeys/fork/UJ-FORK-004-fork-nested-pipeline-tree.md) · spec: [UJ-FORK-004-fork-nested-pipeline-tree.js](../../specs/fork/journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-004.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-004.md) · [history](../../history/fork/UJ-FORK-004.md)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed the tree: main pipeline → agent + nested pipeline → agent (API)


## Step 1 ✘ Run the main pipeline v2 in the source project: the marker and the nested calls

- ✔ the pipeline opens on v2 (route carries the v2 id) → "/app/pipelines/all/125/154?name=qa5-fk4-main-12280950"
- ✘ the source run prints the v2 marker → "Elitea  This agent turn requires the current execution path.  Details for support 2 minutes ago"
- ✔ the base marker is not in the reply → "Elitea  This agent turn requires the current execution path.  Details for suppor"

## Step 2 ✘ Menu → Fork → "Fork parameters": main entity, nested entities, Fork disabled, project list

- ℹ fork dialog → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12280950 Type: pipeline Cancel Fork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12280950 Type: pipeline Can"
- ✔ the main entity is the pipeline, type pipeline → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12280950 Type: pipeline Cancel Fork"
- ✘ Fork is disabled until a project is picked `[D2]` → "Fork button"
- ✘ a "Nested entities" section lists the nested pipeline and both agents `[D1]` → "Fork parameters PROJECT ​ ​ MAIN ENTITY qa5-fk4-main-12280950 Type: pipeline Cancel Fork"
- ℹ project options → "['Select project']"

## Step 3 ✘ Pick the target project → Fork → the copies are created

- ✘ BLOCKED: the Fork dialog offers no project besides "Select project" (the account has only the source project <RUN_PID>); a second project the account can write to is needed → "the Fork dialog offers no project besides \"Select project\" (the account has only the source project <RUN_PID>); a second project the account can write to is needed"

## Step 4 ✘ The target project holds copies of the main pipeline, the nested pipeline and both agents

- ✘ BLOCKED: no fork (step 3) → "no fork (step 3)"

## Step 5 ✘ The fork of the main pipeline has one version and is linked to the copies of its sub-entities

- ✘ BLOCKED: no fork (step 3-4) → "no fork (step 3-4)"

## Step 6 ✘ Run the fork in the target project: same output as the source, nested copies called

- ✘ BLOCKED: no fork (step 3-4) → "no fork (step 3-4)"

## Step 7 ✘ Edit the source afterwards: the source changes, the fork stays as forked

- ✘ BLOCKED: no fork (step 3-4) → "no fork (step 3-4)"

## Step 8 ✔ Clean up the fixtures (API)

- ℹ delete source main → "HTTP 204"
- ℹ delete source p2 → "HTTP 204"
- ℹ delete source a1 → "HTTP 204"
- ℹ delete source a2 → "HTTP 204"
- ✔ cleanup requests were sent → "see info rows"
