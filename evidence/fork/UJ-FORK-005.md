# UJ-FORK-005 — Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works: latest run

**KNOWN** · run `12301639` · 2026-12-30 · maryna-apanasik · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3)** · old app **WORKS** · priority 1

Journey: [UJ-FORK-005](../../journeys/fork/UJ-FORK-005-fork-credentials-and-toolkits.md) · spec: [UJ-FORK-005-fork-credentials-and-toolkits.js](../../specs/fork/journeys/UJ-FORK-005-fork-credentials-and-toolkits.js) · report: [2026-12-30-maryna-apanasik-UJ-FORK-005.md](../../reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-005.md) · [history](../../history/fork/UJ-FORK-005.md)

Known defects: **D1** reproduced (step 2) · **D2** reproduced (step 2) · **D3** reproduced (step 7)

| Step | Result |
|---|---|
| 0 Seed credential, two toolkits, the agent, publish (API) | pass (credential, 2 toolkits, agent, published) |
| 1 Open the source agent: both toolkits are attached, no secret is on the page | pass (two toolkit cards, no secret on the page) |
| 2 Menu → Fork → "Fork parameters": toolkits listed, credentials warning | D1: the dialog lists no toolkits; D2: no credentials note (title "Fork parameters" passes) |
| 3 Pick the target project → Fork | pass (target picked by name, notice "A copy was created in the chosen project.") |
| 4 The copy carries both toolkits, without the secrets, and warns | pass (both toolkits attached, MCP headers empty, tavily keeps only the credential title, warning "Credential setup required", 0 hits) |
| 5 Nothing leaked: Catalog data, plain export, fork document | pass (Catalog version, Catalog list row, plain export, fork document, source agent and toolkits: 0 hits of the dummy secret) |
| 6 Re-enter the credential in the target: warning gone, the copy answers | pass (credential re-entered in the target, no setup warning; with the unreachable MCP toolkit attached neither the copy nor the source agent runs, with it detached the copy answers with the run marker) |
| 7 Toolkit overflow menu: Export, Fork, Copy link, Pin to top, Delete, without leaking the credential | D3: the menu holds Copy link only; Export disabled; Pin/Unpin on the list card; Delete asks to type the name |
| 8 Catalog: Hire → Fork asks which toolkits to bind (observation) | pass (Hire -> Fork -> Bindings asks to bind the tavily and MCP toolkits) |
| 9 Clean up the fixtures (API) | pass (fixtures removed) |

Reason for Partial: the dev Catalog steps (TMS 4065 steps 6-8, dev side of 5008 steps 1-4 and 8) are NOT RUN because the dev sign-in is not available and the dev publish wizard fails (`User token not found`).

Videos and screenshots are not in git (Release `evidence-fork` is uploaded by the publish script, not in this PR).
