---
id: "UJ-FORK-005"
title: "Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works"
priority: "1"
area: "fork"
feature: "fork"
round_journey: "J5"
spec: "specs/fork/journeys/UJ-FORK-005-fork-credentials-and-toolkits.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0675, 5008, 4065, 4535"
written: "2026-12-30 maryna-apanasik"
report: "reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-005.md"
---

# UJ-FORK-005 — Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works |
| Old app path | Agents -> open agent -> version menu -> Fork -> "Fork parameters" (project, main entity with Tools, credentials note) -> Fork -> "Fork Complete" -> Got it; Toolkits -> toolkit -> menu (Export, Fork, Copy link, Pin to top, Delete) |
| Old TMS / auto cases | ELITEA-0675, 5008, 4065, 4535 |
| NG app equivalent | Agents -> open -> menu -> Fork (`ForkEntityDialog`); toolkit page (Export icon, delete icon, More actions); Marketplace listing -> Hire -> Fork |
| Spec | [`UJ-FORK-005-fork-credentials-and-toolkits.js`](../../specs/fork/journeys/UJ-FORK-005-fork-credentials-and-toolkits.js) · `./run.sh UJ-FORK-005` from `specs/fork/` |
| Evidence (latest run) | [UJ-FORK-005 evidence](../../evidence/fork/UJ-FORK-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

Goal: *"I give my agent, with its Tavily and MCP toolkits, to another project. Nobody gets my token, the receiver is told what to set up, sets it up, and the agent works."*

| Step | Action (UI) | Old app (dev, walked 2026-12-30) | NG expected |
|---|---|---|---|
| 0 | Seed (API): credential, tavily toolkit (points at it), MCP toolkit (Authorization + ordinary header), agent with both attached, publish | agent with 2 toolkits; the tavily card says "Invalid Tavily API key" (dummy key), the MCP card "disconnected - Log in" ([j5-2-toolkit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-2-toolkit.png)); publish not walked on dev (the publish wizard fails there, Catalog is shared) | same agent; both cards on the Tools section |
| 1 | Open the agent | two toolkit cards, no secret value on the page | same |
| 2 | Version menu -> Fork | "Fork parameters": PROJECT (Select project, only "<TARGET_PROJECT>"), MAIN ENTITY with **Tools: mcp, tavily**, NESTED ENTITIES with the same Tools, and the text "For any toolkits requiring authentication, you will need to manually provide the necessary credentials (API Keys, usernames, tokens, passwords)"; Fork disabled until a project is picked ([j5-4-fork-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-4-fork-dialog.png)) | the dialog lists the toolkits and carries the credentials note |
| 3 | Pick target -> Fork | "Fork Complete: Forked: 1 agents, 2 toolkits: ...; 2 toolkit(s) need(s) additional configuration", Got it ([j5-6-fork-complete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-6-fork-complete.png)) | success shown |
| 4 | The copy | lands on the copy; both toolkits attached; MCP `Authorization` = `***MASKED***` (ordinary header kept), tavily_configuration `{}` and meta `import_incomplete: true` ("Created with missing credentials - requires configuration"); banner "Toolkit(s) configuration issue in base", tavily row "Value error, Field required"; dummy string: 0 hits ([j5-7-fork-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-7-fork-open.png)) | both toolkits attached, no secret value, a warning to set up the credential |
| 5 | Leak search: Catalog data, plain export, fork document | not walked on dev: Catalog (publish fails on dev); the fork copy and the toolkits list were searched (0 hits) | 0 hits in Catalog version, Catalog list row, plain export, fork document |
| 6 | Re-enter the credential in the target; run the copy | not walked on dev (a credential in the shared target project would be created there) | the toolkit no longer asks for setup; the copy answers with the run marker |
| 7 | Toolkit menu | menu: Export (disabled with the dummy credential), Fork (disabled), Copy link, Pin to top / "Unpin from top" (works, `is_pinned` true/false), Delete (dialog: type the toolkit name) ([j5-9-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-9-menu.png), [j5-12-delete-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-12-delete-confirm.png)) | all five actions; none shows the key |
| 8 | Catalog: fork the published agent | not walked on dev | toolkits of the Catalog agent are carried (TMS 4065) |
| 9 | Clean up | fixtures deleted over the API | same |


#### NG result (run 12301639, source -> a second writable project, 2026-12-30)
Steps 0, 1, 3, 4, 5, 6, 8, 9 pass; step 2 reproduces D1 and D2; step 7 reproduces D3. In step 6 the first answers of the copy and of the source agent are "DEPENDENCY_UNAVAILABLE" (the unreachable MCP fixture; an agent with no toolkit, and one with only the tavily toolkit, answer); with the MCP toolkit detached from the copy and the credential re-entered in the target, the copy answers with the run marker. No secret leaked anywhere: 0 hits of the dummy string in the Catalog version, the Catalog list row, the plain export, the fork document, the fork's version and toolkits and on every page.

#### TMS cases checked (dev = source of truth; NG run 12301639)
Cases in plan: 4 · Run: 9 · Same: 4 · Differs: 2 · Blocked: 0 · Not run: 7

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0675 | Fork excludes credentials: steps 1-2, open the agent with a credentialed toolkit, fork it into the target | The agent opens with its toolkit; the fork completes ("Fork Complete") | WORKS | DIFFERS | Dev: "Fork parameters" lists the Tools (mcp, tavily) and says credentials must be provided manually; "Fork Complete" counts 1 agent and 2 toolkits and "2 toolkit(s) need(s) additional configuration". NG: the dialog lists only the main entity (run 12301639 step 2), no toolkits and no credentials note; after Fork a one-line notice "A copy was created in the chosen project." and the page stays on the source (step 3) | D1 [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976) (open), D2 [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977) (open); "Fork Complete" missing: [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0675 | Fork excludes credentials: steps 3-6, open the copy and its toolkits, credential fields blank, a warning | Credential fields are blank; a warning says sensitive data was not copied | WORKS | SAME | Both copies carry the two toolkits with no secret: dev replaces the MCP `Authorization` with `***MASKED***` and empties the tavily credential link; NG empties the MCP headers and keeps only the credential reference (the credential's title). Dev banner: "Toolkit(s) configuration issue" + "Value error, Field required"; NG toolkit: "Credential setup required: ... Create a credential with the matching ID" (run 12301639 step 4) | none |
| ELITEA-0675 | Fork excludes credentials: step 7, edit and save a credential, the agent stays functional | The edit saves; the agent remains functional | PARTLY RUN: the copy shows the missing-credential state; the credential was not re-entered in the shared target project on dev (the dev sign-in is not available and the dev publish wizard fails (`User token not found`)) | PARTLY RUN: the credential is created in the target under the title the copy points at, the toolkit no longer asks for setup; with both toolkits attached neither the copy nor the source agent runs ("A required runtime dependency is unavailable. DEPENDENCY_UNAVAILABLE", the unreachable MCP fixture); after the MCP toolkit is detached from the copy it answers with the run marker (run 12301639 step 6) | none | none |
| ELITEA-5008 | No secrets: steps 1-4, Catalog version data searched for secrets, masked header, lineage keys | No fake secret, masked sensitive header, ordinary header kept, no lineage keys | NOT RUN: the publish wizard fails on dev and the Catalog is shared (not walked) | NOT RUN: no dev result to compare with (the publish wizard fails on dev and the Catalog is shared (not walked)); NG observed for information, see the next column | NG only: Catalog version details and Catalog list row hold 0 hits of the dummy secret (run 12301639 step 5); no `meta.fork_toolkits` or toolkits in the Catalog data (toolkits are requirements: "toolkit: tavily, mcp: mcp"); read as the author, no third user | none |
| ELITEA-5008 | No secrets: steps 5-7, the fork and the forked toolkits | No secret pre-filled, masked headers, no `fork_*` key in the fork's meta | WORKS | SAME | Fork version, its tools list and both toolkit pages hold 0 hits; the copy's meta has no `fork_toolkits` (run 12301639 steps 4, 5). Dev: `***MASKED***`; NG: headers emptied | none |
| ELITEA-5008 | No secrets: step 8, plain export of the agent | The file has no pipelines/toolkits data and no secret | NOT RUN: not walked on dev | NOT RUN: no dev result to compare with (not walked on dev); NG observed for information, see the next column | NG only: the plain export has 0 hits of the dummy secret; it does carry both toolkits with two `{{secret.<hash>}}` placeholders (the vault names of the source project), not the values | Not compared with dev (info only) | none |
| ELITEA-5008 | No secrets: step 9, planted data on a team agent; pipeline tree, webhook, schedule parts | Planted data ignored; pipeline-only checks | NOT RUN: pipeline tree, webhook secret, schedule and the planted-data check are outside this agent-level journey | NOT RUN: same | none | none |
| ELITEA-4065 | Fork of a published agent carries toolkits: steps 6-8, fork the Catalog agent into another project | The wizard lists each agent with its own toolkits and a credentials warning; the fork has every toolkit attached | NOT RUN: the publish wizard fails on dev, the Catalog is shared | NOT RUN: no dev result to compare with (publish fails on dev); NG observed for information, see the next column | NG only: NG: listing -> Hire -> Fork -> Bindings step asks the user to bind "tavily for ..." and "mcp for ..." to toolkits of the target project ("This project has no tavily toolkit. Create a toolkit"); the toolkits are not carried from the Catalog (run 12301639 step 8). A fork from the project (not the Catalog) does carry both toolkits (step 4). Design change vs the TMS case, not confirmed as a defect | none (ask the product owner; case outdated or gap) |
| ELITEA-4065 | Fork of a published agent: steps 9-20, settings, tool subset, local MCP, sub-agents, chat | Settings equal; credentials entered; chat works through the chain | NOT RUN: not walked on dev (3-tier agent, local MCP, OpenAPI) | NOT RUN: one agent with two toolkits only; no sub-agents, OpenAPI or local MCP | none | none |
| ELITEA-4065 | Fork of a published agent: steps 24-26, Catalog data and plain export hold no secrets | `fork_toolkits` present, no secrets, plain export has no toolkits | NOT RUN: not walked on dev | NOT RUN: no dev result to compare with (not walked on dev); NG observed for information, see the next column | NG only: no secret anywhere (Catalog, export, fork document: 0 hits); `meta.fork_toolkits` absent, the plain export carries the toolkits (run 12301639 step 5) | The TMS expects no toolkits in a plain export; NG's export has both | none (info) |
| ELITEA-4535 | Toolkit menu: step 1, open the overflow menu | Lists Export, Fork, Copy link, Pin to top, Delete | WORKS | DIFFERS | Dev menu: Export, Fork (both disabled with the dummy credential), Copy link, Pin to top, Delete. NG "More actions": Copy link only; Export and Delete are separate icon buttons (Export disabled), Pin is a toggle on the list card, Fork is not offered (run 12301639 step 7) | D3 [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open) |
| ELITEA-4535 | Toolkit menu: step 2, Export shows the credential reference, never the key | Export content holds `configuration_uuid`, not the key | PARTLY RUN: Export is disabled with the dummy credential (credential check failed), so no file | PARTLY RUN: Export button disabled with the dummy credential (same as dev); the agent's plain export (step 5) has no key | none | none |
| ELITEA-4535 | Toolkit menu: step 3, Fork the toolkit | A copy is created; document what it keeps | NOT RUN: Fork disabled on dev with the dummy credential | NOT RUN: no Fork item in the NG toolkit menu (D3) | none | D3 [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open) |
| ELITEA-4535 | Toolkit menu: step 4, Copy link | The link opens the same toolkit | PARTLY RUN: the item works, no notice seen; the clipboard was not read | PARTLY RUN: the item works without error; the clipboard was not read | none | none |
| ELITEA-4535 | Toolkit menu: step 5, Pin to top, then unpin | Pinned, then normal ordering | WORKS | SAME | Dev: menu item, `is_pinned` true then false. NG: the toggle on the list card flips Pin to Unpin and back (run 12301639 step 7); the place differs (see step 1) | none |
| ELITEA-4535 | Toolkit menu: step 6, Delete asks for confirmation | A confirmation prompt appears | WORKS | SAME | Both ask to type the toolkit name ("Enter the name to complete the action"); cancelled in both | none |

#### Extra features in NG and notes (not defects)
- NG forks an agent with its toolkits in one request (the client sends the toolkits, the server copies them without credentials); the copy's toolkit page says "Credential setup required: ... Create a credential with the matching ID" and links to the credential form.
- NG keeps the credential reference (the title) in the copied tavily toolkit; dev empties it. Creating a credential with that title in the target is enough to clear the warning.
- NG's plain export carries the toolkits with `{{secret.<hash>}}` placeholders; the values never appear.
- NG Catalog: Marketplace listing -> Hire -> Install or Fork -> Bindings step; the Catalog data lists the toolkits as requirements ("toolkit: tavily", "mcp: mcp"), not as carried toolkits.
- NG toolkit page: the connection status of a credential is shown under the title ("did not pass its connection check"); dev shows "Invalid Tavily API key" on the agent's toolkit row. With a dummy key Export stays disabled in both apps.
- An agent with an unreachable remote MCP toolkit does not run ("A required runtime dependency is unavailable"); dev not compared.

#### Defects
- **D1** (Minor, parity) the Fork dialog lists only the main entity: the agent's toolkits are not shown (dev lists "Tools: mcp, tavily"). Reproduced run 12301639 step 2. [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976) (open).
- **D2** (Minor, parity) the Fork dialog has no note that credentials must be provided manually (dev has it); the user only sees the warning on the copy. Reproduced run 12301639 step 2. [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977) (open).
- **D3** (Minor, parity) the toolkit "More actions" menu offers only Copy link (dev: Export, Fork, Copy link, Pin to top, Delete). Reproduced run 12301639 step 7. [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open).

#### Old app - observed
- The old Fork dialog tells the user, before the fork, which toolkits come along and that credentials must be entered by hand; "Fork Complete" counts the toolkits and says how many need configuration.
- The old copy keeps the toolkit and its non-secret settings; MCP `Authorization` is replaced by `***MASKED***`, the tavily credential link is dropped, and the copy is flagged `import_incomplete`.
- Toolkit menu: Export and Fork stay disabled for a toolkit whose credential check failed (dummy key); Pin to top / Unpin works; Delete asks to type the toolkit name.
- The old UI needs `?viewMode=owner&name=<name>` in an agent URL: opening `/app/agents/all/<id>` directly shows a stale agent ([j5-0-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j5-0-agent.png)) - reach the agent from the list.
