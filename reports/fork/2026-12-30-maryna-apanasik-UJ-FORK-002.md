> Published 2026-12-30 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork — UJ-FORK-002 on demo.elitea.ai (2026-12-30)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the old ELITEA story of forking a published
(Catalog / Agent Hub) agent into my project and working with it as a fork: "Forked from" in card and table view, Compare to Public
Version only on forks of public agents, the publisher's later changes next to local edits (read-only), and publishing the fork on its
own? Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every verdict below was
observed in the UI** and comes from a recorded run of the journey's repro spec (video, a screenshot per step, a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-30 · Build: not exposed in the UI (code read at elitea-platform@3c27b2aa6, main 2026-12-29)
Filed: D1 #4972, D2 #4974, D3 #4973 (elitea-ng/elitea-platform)

## Summary

- **Status:** Partial
- **Completion:** 10 of 10 steps executed on the new app (100 %); 6 of 10 passed with no defect (60 %), 4 of 10 hit known defects (40 %, steps 3, 4, 5, 6); 0 of 10 blocked on the new app (0 %); checks 32 of 36 passed (run `12301434`). On the old app 7 of 10 steps were walked; 3 of 10 (30 %) are NOT RUN: the publisher's pub-v2 publish, the fork's publish and the dev side of steps 5-9 that need them
- **Defects found:**
  - [Major] D1 (elitea-ng/elitea-platform#4972): the table "Forked from" link of a fork opens `/app/agents/all/<source id>` in the current project, so a source in the Catalog or in another project gives "Agent not found". Step 4. Evidence: `evidence/j2-4-link-result.png`, `evidence/ctrl-forked-from-team-agent-2-link-result.png`, old `old/j2-15-table-view.png` (icon only, not clickable).
  - [Minor] D2 (elitea-ng/elitea-platform#4974, P3, feature-or-bug question open for the owners): no "Compare to public version", no Your version / Public version pickers; NG offers "Upstream update available" + "Review update" (three-way Base / Theirs / Ours) instead. Steps 5-6. Evidence: `evidence/j2-5.png`, `evidence/j2-6-review.png`, old `old/j2-11-compare-dialog.png`, `old/j2-16-diff-local-edit.png`. Filed as #4974 below Major because it may be a design change; the owners decide.
  - [Minor] D3 (elitea-ng/elitea-platform#4973): a fork made from Agent Hub arrives without the tags of the published version, so publishing the fork fails validation until a tag is added. Step 3 (and 8). Evidence: `evidence/j2-3-fork.png`, `evidence/j2-8.png`.
  - Info (no defect): I1 the publisher's later changes are visible next to my local edit (three-way); I2 Install next to Fork, version history with Deprecate / Yank in the listing; I3 the fork lands in the current project, the Hire wizard has no project choice (user call #2).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Medium. D1 reproduced in 5 of 5 observations (3 journey runs, 2 control runs), D2 and D3 in every run that reached them (D3 also by hand), causes for D1 found in the code (`applicationRows.ts`). Medium and not High because the dev side of steps 6 and 8 could not be walked (a real newer public version and the publication of the fork), so those comparisons rest on the TMS text and on the NG behaviour.
- **Reason for Partial:** the core works: the published agent is forked into my project with its version and text, the copy names its origin, the publisher's newer version and my edit are visible together without changing anything, and the fork publishes as its own Agent Hub entry. Not a Pass: the "Forked from" link breaks (D1), the Compare to Public Version flow of the old app is replaced by a different one (D2), and the tags do not travel (D3). Not a Fail: no step is blocked and the journey's value is reachable. Reason for Partial, dev side: the three dev steps are NOT RUN because the dev sign-in is not available (the SSO sign-in fails on the QA side) and the dev publish fails with `ai_validation_failed: User token not found`. Everything the new-app run shows is unchanged.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J2 | UJ-FORK-002 Fork a published agent into my project and keep working on it as a fork | **PARTIAL** (D1, D2, D3) | Yes, with deviations: the fork lands in my project with one version and the publisher's text, shows its origin, shows the publisher's newer version next to my edit, and publishes on its own. But the "Forked from" link opens "Agent not found" for a Catalog / other-project source (D1), there is no Compare to public version (D2) and the tags are lost (D3). | `KNOWN` · `evidence/j2-KNOWN.webm` |

Publisher project = the second project (`RUN_VARS="TPID:'<id>'"`), my project = the project under test (`RUN_PID`), session `fj2-demo`.

## Evidence per journey

**J2. Fork a published agent into my project and keep working on it as a fork** - spec `specs/j2-fork-published-agent.js`, run `12301434` -> `KNOWN` (known D1, D2, D3 reproduced), video `evidence/j2-KNOWN.webm`, result `evidence/j2.json`
- Step 0 -> publisher agent published as `pub-v1`, local agent created (`evidence/j2-0.png`). Step 1 -> Agent Hub lists the agent; its listing shows `pub-v1` (`evidence/j2-1.png`, `evidence/j2-1-listing.png`).
- Step 2 -> Hire > Fork wizard: Version, Mode (Fork: "an editable copy"), Bindings, Review; no project choice; "Hired. The agent is in your Workshop." + Open the agent (old app: "Fork Complete" + Got it) (`evidence/j2-2.png`, `evidence/j2-2-review.png`).
- Step 3 -> the fork opens in my project: "Forked from <name> pub-v1", `Ref: PUB-V1` marker, one version; the Tags field is empty (D3) (`evidence/j2-3.png`, `evidence/j2-3-fork.png`).
- Step 4 -> table row shows "Forked from" with the source and version in the status cell; the link opens `/app/agents/all/<catalog id>` = "Agent not found" (D1); card view shows "Forked from" text (`evidence/j2-4-table.png`, `evidence/j2-4-link-result.png`, `evidence/j2-4-card.png`).
- Step 5 -> fork menus: Share version link, Fork, Publish, Share agent link, Release history, Governance, version list with Set as default / Delete version: no "Compare to public version" (D2); the local agent has the same menus and no origin notice (`evidence/j2-5.png`, `evidence/j2-5-local.png`).
- Step 6 -> after the publisher releases `pub-v2` and I add `LOCAL EDIT`: "Upstream update available: pub-v2" + Review update; the dialog shows Base / Theirs / Ours with the changed instructions, welcome message and starters and my line; no pickers (D2) (`evidence/j2-6.png`, `evidence/j2-6-review.png`).
- Step 7 -> text is not editable; "Propose the merge" disabled; after Cancel the fork has one version and my edit (`evidence/j2-7.png`, `evidence/j2-7-after-close.png`). Step 8 -> tag added by hand (D3), validation passes, the fork is published; Agent Hub lists two entries (original, fork) and the fork's entry offers Fork (`evidence/j2-8.png`, `evidence/j2-8-own-listing.png`). Step 9 -> versions unpublished, test data deleted.
- Control: `ctrl-forked-from-team-agent` forks a plain agent of the second project into mine and clicks the table link: the same "Agent not found" (D1 is not specific to Catalog forks) (`evidence/ctrl-forked-from-team-agent-2-link-result.png`, `KNOWN` run `12301439`).
- Attempts: run 1 FAIL, spec error: the helper that wrote my local edit sent the tags as objects and lost them, so step 8's validation failed on "no tags" (fixed: tags mapped to names); run 2 FAIL, spec error: the list view (`?view=cards`) persisted from run 1, so step 4 looked for the table link in the card view (fixed: the spec selects the table view first); step 8 also got an explicit check of the validation report; run 3 `KNOWN`; run 4 `KNOWN` after the spec was changed to read the second project from `RUN_VARS="TPID:'<id>'"` (the published harness has no other way); the control was rerun the same way.

Old app (dev.elitea.ai) walked first, 2026-12-30: `old/j2-*.png`; summary in `JOURNEYS.md` section J2 "Old app - observed". Publishing on dev answers 400 "User token not found" for this account, so a Catalog agent of a colleague served as the source and steps 6 (a newer public version) and 8 (publish) are not observed on dev.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 (#4972) | **Medium** | **The table "Forked from" link of a fork opens "Agent not found" when the source is in the Catalog or in another project.** The link opens `/app/agents/all/<parent_entity_id>` in the current project (`applicationRows.ts`). Old app: a tooltip icon that names the source, not clickable. TMS 0670 expects a link to the correct source. Repro 5/5 (3 journey runs, 2 control runs). Workaround: find the source by name. | `./run.sh 2` step 4; `ctrl-forked-from-team-agent`; `evidence/j2-4-link-result.png` |
| D2 (#4974) | **Low** | **No "Compare to public version", no version pickers.** NG offers "Upstream update available: <version>" and a three-way "Review the upstream update" (Base / Theirs / Ours, Keep theirs / Keep ours / Edit, "Propose the merge") on forks of published agents. The function (publisher's change next to my edit, nothing saved on close) is there; the menu item, the pickers, the "only on forks of public" rule as TMS 5142-5151 write it are not. Closed #1630 built the three-way update. A design deviation: user call #1. | `./run.sh 2` steps 5, 6; `evidence/j2-6-review.png` |
| D3 (#4973) | **Low** | **A fork made from Agent Hub arrives without the tags of the published version** (category travels). Publishing the fork then fails validation ("no tags defined") until a tag is added. Old app copies the tags. Repro in 2 runs and by hand. | `./run.sh 2` steps 3, 8; `evidence/j2-3-fork.png` |
| I1 | Info | The fork's single version keeps the name `base`, as in the old app. | `evidence/j2.json` (info row step 3) |
| I2 | Info | NG forks into the current project: the Hire wizard has no project choice and no "Fork Complete" / "Got it" (user call #2). | `evidence/j2-2-review.png`; old `old/j2-7-fork-dialog.png` |
| I3 | Info | The Agent Hub listing offers Install (read-only, pinned) next to Fork, a version history with Deprecate and Yank, and the status column names the origin ("Draft · Forked from <name> pub-v1"). | `evidence/j2-1-listing.png`, `evidence/j2-4-table.png` |
| I4 | Info | Old app: forking from the public agent page opened by its address fails with "No application found: project_id=<mine> application_id=<catalog id>"; from Discover → card → ⋮ → Fork it works. | `old/j2-4-fork-dialog.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env:
`RUN_BASE=… RUN_PID=… RUN_VARS="TPID:'<id>'" RUN_SESSION=…`).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 2 | `specs/j2-fork-published-agent.js` | 0-9 | two writable projects (`RUN_PID` = fork, `TPID` in `RUN_VARS` = publisher), publishing allowed | D1 (step 4), D2 (steps 5, 6), D3 (step 3) | `12301434` `KNOWN` |
| ctrl | `specs/ctrl-forked-from-team-agent.js` | 0-3 | the same two projects | D1 | `12301439` `KNOWN` |

## Parity differences (by design / docs, not defects)

- NG replaces Compare to Public Version by the three-way upstream update (ADR-0051 M4, #1630): user call #1.
- NG's Hire wizard (Install or Fork, Bindings, Review) replaces "Fork parameters" for Agent Hub agents: user call #2.

## Corrected along the way

- Journey step 4 first expected the NG table link to open the Catalog listing; the run showed the link opens an agent id of the current project (D1), and the control showed it is not Catalog-specific.
- The first plan took "Compare to public version" as read-only like the TMS; dev shows a disabled Save and clipboard copy icons (TMS outdated, `work/J2/tms-outdated.md`).

## Test data left

Nothing left: every `qa5-fk2-*` agent of this round was unpublished and deleted on NG (both projects) and on dev.

Filed: D1 elitea-ng/elitea-platform#4972 (bug, P1), D3 #4973 (bug, P3), D2 #4974 (bug, P3, with the feature-or-bug question as first comment).

## Not covered by this journey (seen or known)

- Publisher side on dev (a newer public version, publishing the fork) — needs the user's browser sign-in on dev.
- Nested sub-agents, tools and skills in the public agent (TMS 5147-5149, 5157, 5799, 5800, 5802, 5803), "no published version" (5150), dialog state reset (5158), pipelines forked from public (5142 step 4), executing the fork in chat.
- Unpublished public versions hidden from the picker (TMS 5146 step 2), shared_owner_id / shared_id of the new entry (TMS 4313 step 9).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round / init.sh | Several journeys of one feature in parallel again needed hand-built round folders (`fork-j2/`) and their own sessions (`fj2-*`); same as fork-j1 F1 | 6 calls | tool | init.sh: optional round-dir argument | open |
| F2 | verify-ng-application / run.sh | the harness has no named parameter for a second project: the specs read it from `RUN_VARS="TPID:'<id>'"`; the round's own `run.sh` also got `TARGET_PID: '${RUN_TARGET_PID}'` in the ENV line, which the published harness does not have | 2 calls | tool | `harness/run.sh` `build()`: export `RUN_TARGET_PID` as `ENV.TARGET_PID` (ask the user before any `.claude` edit) | open |
| F3 | document-user-journeys / old walk | Dev publishing needs the user's browser sign-in (`ai_validation_failed: User token not found`); copied persistent profiles of older sessions had expired SSO. A journey with a publisher side cannot be walked on dev unattended | 12 calls | env | `references/old-app-exploration.md`: ask the user for a headed dev sign-in before such a journey, or pick an agent that is already published | open |
| F4 | journey_table.py check | A row whose dev step is NOT RUN because dev is blocked cannot carry an NG result ("NG result without a dev result"), so the NG observation has to be moved into the Difference column and the NG cell set to NOT RUN | 3 calls | rule | `journey_table.py` / `round-files.md`: allow NG results when dev is `NOT RUN: blocked by environment` | open |
| F5 | verify-ng-application / list view | The NG agent list view (cards or table) persists in the page address between runs (`?view=cards`); a spec that expects the table must select it first (this cost one run) | 1 run | gotcha | `references/ui-gotchas.md`: select the view explicitly | open |
| F6 | verify-ng-application / payload | Publish validation on NG needs instructions of a minimum length and at least one tag **on the version** (`tags:[{name}]` in the version PUT); a fork made from Agent Hub arrives without tags (D3) | 3 calls | payload | `references/ng-api.md` | open |
| F7 | TMS | ELITEA-5142-5151, 5160, 5161 (r-2.0.9) describe a read-only compare with 4 steps and no Save; dev shows 3 steps and a disabled Save; two regression cases (5160, 5161) duplicate 5142 and 5144-5145 | 2 calls | fact | TMS: update the cases (`work/J2/tms-outdated.md`) | open |
