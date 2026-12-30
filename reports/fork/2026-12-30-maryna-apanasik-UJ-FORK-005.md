> Published 2026-12-30 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork: UJ-FORK-005 on demo.elitea.ai (2026-12-30)

Scope: one journey, UJ-FORK-005. An agent whose toolkits hold credentials (a tavily toolkit with a credential, an MCP toolkit with a token header) is published and forked into another project. Does a secret travel anywhere? Does the user see a warning, re-enter the credential, and the copy works? Do the toolkit menu actions work without exposing the credential?
Dev (https://dev.elitea.ai, the QA's own project, fork target "<TARGET_PROJECT>") is the source of truth; NG = https://demo.elitea.ai, source = the QA's private project, target = "<TARGET_PROJECT>" (picked by name in the Fork dialog).
QA: maryna-apanasik · started 2026-12-30 · Build: demo.elitea.ai as of 2026-12-30 (no version in the UI; code read at elitea-platform@3c27b2aa6)
Filed: D1 [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976) (open) · D2 [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977) (open) · D3 [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open). Only dummy secrets (`fk5-dummy-<run>`) were used.

## Summary

- **Status:** Partial
- **Completion:** 10 of 10 steps executed on NG (100 %) · 8 of 10 steps passed with no defect (80 %), steps 2 and 7 hit the known defects D1-D3 · checks 35 of 38 passed (run `12301639`) · the dev Catalog part (publish, fork of the Catalog agent, dev side of TMS 5008 steps 1-4 and 8, TMS 4065 steps 6-8) is NOT RUN: the dev sign-in is not available and the dev publish wizard fails (`User token not found`)
- **Defects found:**
  - [Minor] D1: the Fork dialog lists only the main entity; the agent's toolkits are not shown (dev lists "Tools: mcp, tavily" under Main entity and Nested entities). Step 2. Evidence: `evidence/j5-2.png`, `evidence/j5-2-dialog.png`, old `old/j5-4-fork-dialog.png`. Filed as [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976) (open).
  - [Minor] D2: the Fork dialog has no note that credentials must be provided manually (dev: "For any toolkits requiring authentication, you will need to manually provide the necessary credentials ..."). The user only learns it on the copy ("Credential setup required"). Step 2. Evidence: `evidence/j5-2.png`, old `old/j5-4-fork-dialog.png`. Filed as [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977) (open).
  - [Minor] D3: the toolkit "More actions" menu offers only Copy link (dev: Export, Fork, Copy link, Pin to top, Delete). Export and Delete are icon buttons, Pin is a toggle on the list card, a toolkit cannot be forked. Step 7. Evidence: `evidence/j5-7-menu.png`, old `old/j5-9-menu.png`. (The code comment in `EditToolkit.tsx` says Pin and Fork are "genuinely unavailable".) Filed as [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open).
  - No leaked secret: 0 hits of the dummy secret in the Catalog version, the Catalog list row, the plain export, the fork document, the fork's version and toolkits, and every page and the Hire wizard (step 5 and steps 1, 4, 6-8).
  - Known and filed elsewhere: no "Fork Complete" view after Fork (the one-line notice "A copy was created in the chosen project."): [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open).
  - Info (no defect): I1 the copy keeps the credential reference (the credential's title) in the tavily toolkit where dev empties it; I2 NG's plain export carries both toolkits with `{{secret.<hash>}}` placeholders (vault names, not values); I3 the Catalog Hire -> Fork wizard asks the user to bind toolkits (it does not carry them, TMS 4065 expects that it does); I4 an agent with an unreachable remote MCP toolkit refuses to run ("A required runtime dependency is unavailable. DEPENDENCY_UNAVAILABLE"); dev not compared.
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below. A leaked secret would be at least Major: none leaked.
- **Confidence:** High for "no secret travels" (0 hits in 10 scans over the API and the UI), for the carried toolkits and for "the copy works after the credential is re-entered": with the unreachable MCP toolkit detached the copy answers with the run marker. Medium for the dev comparison of the Catalog flow (not walked on dev).
- **Reason for Partial:** the dev Catalog steps (TMS 4065 steps 6-8, the dev side of 5008 steps 1-4 and 8) are NOT RUN because the dev sign-in is not available and the dev publish wizard fails (`User token not found`); the NG part is as in run 12301639 (the story works end to end, no secret leaked, but the user is told about the credentials only after the fork (D1, D2) and the toolkit menu is thinner than dev (D3)).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J5 | UJ-FORK-005 Fork an agent with credentialed toolkits: no secret travels, the user re-enters them, the copy works | **PARTIAL** (D1, D2, D3) | Yes: both toolkits arrive attached, with no secret, and a warning on the copy; no leak anywhere. The pre-fork dialog says nothing about toolkits or credentials, and the toolkit menu has only Copy link | `KNOWN` · `evidence/j5-KNOWN.webm` |

Steps (NG, source private project -> target "<TARGET_PROJECT>", run 12301639):
- 0 seed PASS (credential, 2 toolkits, agent, published to the Catalog)
- 1 PASS: two toolkit cards, no secret on the page
- 2 Fork dialog: title PASS; D1 (no toolkits listed); D2 (no credentials note)
- 3 PASS: target picked by name, Fork enabled, notice "A copy was created in the chosen project."; the copy exists
- 4 PASS: both toolkits attached, MCP headers empty, tavily keeps only the credential title, 0 hits; the page says "Credential setup required ... Create a credential with the matching ID"
- 5 PASS: Catalog version, Catalog list row, plain export, fork document, source agent and toolkits: 0 hits
- 6 PASS: the credential is created in the target under the title the copy points at and the toolkit no longer asks for setup; with both toolkits attached neither the copy nor the source agent runs (DEPENDENCY_UNAVAILABLE, the unreachable MCP fixture); with the MCP toolkit detached from the copy it answers with the run marker
- 7 menu: D3; Export disabled (same as dev); Copy link works; Pin/Unpin on the list card; Delete asks to type the name; cancelled, toolkit stays
- 8 PASS (observation): Catalog listing -> Hire -> Fork -> Bindings step asks to bind tavily and mcp toolkits of the target; no secret in the wizard
- 9 clean up PASS (unpublished; fork, source agent, 4 toolkits, 2 credentials deleted)

## Old app (dev), observed 2026-12-30, project of the QA, target "<TARGET_PROJECT>"
- Agent with a tavily toolkit (credential) and an MCP toolkit (Authorization + ordinary header) attached. The tavily card says "Invalid Tavily API key" (dummy key), the MCP card "disconnected - Log in".
- Version menu -> Fork -> "Fork parameters": Project (Select project), Main entity with Tools (mcp, tavily), Nested entities with the same Tools, the text "For any toolkits requiring authentication, you will need to manually provide the necessary credentials", Fork disabled until a project is picked.
- "Fork Complete": Forked 1 agents, 2 toolkits; "2 toolkit(s) need(s) additional configuration"; Got it opens the copy in the target project.
- The copy: both toolkits attached; MCP `Authorization` = `***MASKED***`, `X-Client-Name` kept; tavily credential link emptied, `import_incomplete`; banner "Toolkit(s) configuration issue", tavily row "Value error, Field required". 0 hits of the dummy secret.
- Toolkit menu: Export and Fork disabled (dummy credential), Copy link, Pin to top / Unpin from top (works), Delete (type the toolkit name).
- Not walked on dev: the Catalog (the publish wizard fails on dev and the Catalog is shared), re-entering the credential in the shared target project.
- Screens: round folder `old/j5-*.png` (not published). Fixtures deleted afterwards (agent, copy, 4 toolkits, credential).

## Defects

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | Low (parity) | The Fork dialog shows only the main entity: the agent's toolkits are not listed, so the user does not see what will be copied | run 12301639 step 2; `ForkEntityDialog.tsx` renders the project and the main entity only · [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976) (open) |
| D2 | Low (parity) | No note in the Fork dialog that toolkit credentials must be provided manually (dev has it); the warning appears only on the copy | run 12301639 step 2 · [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977) (open) |
| D3 | Low (parity) | Toolkit "More actions" menu = Copy link only; no Fork, no Pin to top (Pin is on the list card), Export and Delete are icon buttons | run 12301639 step 7; `EditToolkit.tsx` comment lines 160-175 · [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (open) |

Filed 2026-12-30 by the user in elitea-ng/elitea-platform: D1 [#4976](https://github.com/elitea-ng/elitea-platform/issues/4976), D2 [#4977](https://github.com/elitea-ng/elitea-platform/issues/4977), D3 [#4978](https://github.com/elitea-ng/elitea-platform/issues/4978) (all open, bug, P3). Observation, not a defect: I4 an unreachable remote MCP toolkit stops every run of the agent ("A required runtime dependency is unavailable"); the TMS case ELITEA-4065 only describes an offline local MCP (the agent must answer and name the missing tool); not compared on dev (candidate if dev answers).

## Spec fixes made on the way (same round)
- Run 1 FAIL (spec): step 6 treated the environment answer "DEPENDENCY_UNAVAILABLE" as a product failure; fixed: the step now runs a control (the source agent) and logs NOT RUN when both cannot run.
- Run 2 FAIL (spec): opening the unreachable MCP toolkit's page answers 503 on `toolkit_available_tools`, which the harness counts as an outage and turns a KNOWN run into FAIL; fixed: the delete-confirmation check uses the tavily toolkit page.
- Run 3 `KNOWN` (earlier published run). Run 4 (user lifted the retry cap): the new step 6 detach logic was added with a clipboard read in step 7 that hangs a headed browser on the permission prompt; the session was closed, the fixtures were removed by hand, and the clipboard read was dropped (Copy link is clicked, the clipboard is not read).
- Run 5 `12301639` `KNOWN` (published): step 6 now detaches the unreachable MCP toolkit from the copy after the first answer fails (control: the source agent) and asks again; the copy answers with the run marker.

## Test data left
- None: spec step 9 removed the fixtures of run 12301639 (unpublished the Catalog version, deleted the copy, the source agent, the 4 toolkits and both credentials); the manual control fixtures (an agent, tavily and MCP toolkits, a credential) and the earlier probe fixtures were deleted by hand. `fj5-demo` and `fj5-old` sessions stay open.

## Not covered by this journey
- Pipelines, sub-agents, OpenAPI toolkits and a local MCP (TMS 4065 3-tier agent; TMS 5008 pipeline tree, webhook secret, schedules, planted `fork_pipelines` data); a third user who is not a member of the source project (Catalog data was read as the author); real credentials (a dummy key never passes the connection check, so Export and Fork stay disabled and "the toolkit works" cannot be shown).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change -> file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round / init.sh | As in fork-j1 F1: the round folder was built by hand (init.sh builds `demo-elitea/<feature>-j5/`; parallel journeys of one feature need their own folder) | 6 calls | tool | init.sh: optional round-dir argument | open (recurring) |
| F2 | verify-ng-application / verdict.py | A KNOWN run turns into FAIL when any 5xx is seen: `env_suspect` + any failed (even defect-tagged) step returns `ENV?` before the KNOWN rule, then run.sh maps ENV? to FAIL when the env probe is fine. A 503 from an unreachable MCP server fixture burnt a retry | 1 retry | rule | `verdict.py`: test the KNOWN rule before `ENV?` or whitelist 5xx caused by fixtures; document in verdict-rules.md | open |
| F3 | verify-ng-application / references | The old app opens a stale agent (another agent's data under the right title) when the URL has no `?viewMode=owner&name=`; reach it from the list. Item menu clicks and the Fork dialog need mouse coordinates in the old app (`click <ref>` does not open the menu) | 8 calls | gotcha | `references/old-app-exploration.md` | open |
| F4 | verify-ng-application / ng-api | Publishing an agent over the API needs long instructions, tags `[{name}]`, `llm_settings` with `model_project_id` and a PUT of the version first; the Catalog listing id (`marketplace_listings`) differs from the Catalog agent id; credentials: `POST /configurations/configurations/{pid}` `{type:'tavily',elitea_title,label,data:{api_key}}` | 10 calls | payload | `references/ng-api.md` | open |
| F5 | investigate / fixtures | A toolkit fixture with an unreachable URL (`example.invalid`) stops every run of the agent (DEPENDENCY_UNAVAILABLE); use it only where the run is not needed, or detach it before step "the copy answers" | 1 spec fix | gotcha | `references/ui-gotchas.md` | open |
| F6 | document-user-journeys / TMS table | The `journey_table.py check` rule "NG result without a dev result" forces NG observations for cases dev could not run (Catalog publish fails on dev) into the Difference column | 2 calls | rule | `round-files.md` §Result table: say where NG-only observations go | open |
