---
id: "UJ-PIPELINE-008"
title: "Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J8"
spec: "specs/pipeline/journeys/UJ-PIPELINE-008-versions-selector.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0812, 0833, 0834, 2002, 2003, 2063, 3274-3281"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-008 — Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills |
| Old app path | Save As Version, version selector, Set as default, Delete version |
| Old TMS / auto cases | ELITEA-0812, 0833, 0834, 2002, 2003, 2063, 3274-3281 |
| NG app equivalent | Save As Version, version selector |
| Spec | [`UJ-PIPELINE-008-versions-selector.js`](../../specs/pipeline/journeys/UJ-PIPELINE-008-versions-selector.js) · `./run.sh UJ-PIPELINE-008` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-008 evidence](../../evidence/pipeline/UJ-PIPELINE-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J8 — TMS cases checked (dev = source of truth)
Cases in plan: 14 · Run: 14 · Same: 5 · Differs: 9 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0812 | Save as new version redirects to the new version | WORKS | SAME | none | none |
| ELITEA-2002 | Create pipeline version, switch back and forth | WORKS | SAME | none | none |
| ELITEA-2003 | Delete pipeline version | WORKS | DIFFERS | Dev (TMS OUTDATED: menu is ⋮ → VERSION → Delete, plain confirm). NG: "Delete version" in the list, dialog asks to type the version name; function same (U2 reproduced, run 12181031) | difference noted, not a bug (QA) |
| ELITEA-2063 | Version dropdown and switch | WORKS | DIFFERS | "VERSION:" label still missing before the selector (U1 reproduced); switch, canvas and Version ID work | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) STILL REPRODUCES (closed) → reopen-candidates |
| ELITEA-3274 | Selector opens and lists all versions, no console errors | WORKS | SAME | none | none |
| ELITEA-3275 | Checkmark and row highlight on the selected version | WORKS | SAME | none | none |
| ELITEA-3276 | Default version pin icon and tooltip | WORKS | DIFFERS | Still text "DEFAULT", no pin icon, no "Default version" tooltip, no per-row "Set as default" (D1 reproduced) | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) → follow-up [#3894](https://github.com/elitea-ng/elitea-platform/issues/3894) (open) |
| ELITEA-3277 | Switching version updates the canvas | WORKS | SAME | none | none |
| ELITEA-3278 | Version search by name and creator | WORKS | DIFFERS | Search results same as dev, but placeholder "Search versions" (dev: "Search by version or author"). Multi-creator part PARTLY RUN (one account) | [#900](https://github.com/elitea-ng/elitea-platform/issues/900) STILL REPRODUCES (closed) → reopen-candidates |
| ELITEA-3279 | Version metadata and timestamp format | WORKS | DIFFERS | Dev (TMS says AM/PM; dev shows 24 h "Dec 14, 2026, 07:36 · by <creator>" = TMS OUTDATED). NG rows read "<name> – 18.12.2026"; base row has no date or creator | [#900](https://github.com/elitea-ng/elitea-platform/issues/900) STILL REPRODUCES (closed) → reopen-candidates |
| ELITEA-3280 | Sorting by timestamp kept during search | WORKS | DIFFERS | Order and search same, but after "Set as default" NG moves the default to the top (dev: newest first, base last) | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) STILL REPRODUCES (closed) → reopen-candidates; pin part → [#3894](https://github.com/elitea-ng/elitea-platform/issues/3894) (open) |
| ELITEA-3281 | Version selector consistent across Agents, Pipelines, Skills | WORKS | DIFFERS | Dev: 318 px dropdown in all three. NG: 239 / 279 / 239 px; Skills rows 36 px vs 53 px (D4 reproduced) | [#917](https://github.com/elitea-ng/elitea-platform/issues/917) STILL REPRODUCES (closed) → reopen-candidates |
| ELITEA-0833 | Edit Description in a non-latest version | WORKS | DIFFERS | Value saves and shows in all versions, but Save stays enabled without a change and no "has been updated" notice (D2 reproduced) | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) STILL REPRODUCES (closed) → reopen-candidates |
| ELITEA-0834 | Edit Name in a non-latest version | WORKS | DIFFERS | Name saves in all versions; Save stays enabled and no notice (D2 reproduced) | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) STILL REPRODUCES (closed) → reopen-candidates |

#### J8 — Bugs and existing issues
- Filed from this journey: [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790).

#### J8 — Extra features in NG and notes (not defects)
- Node menu lists 14 types: Aggregate, Map, Parallel, SplitOut are extra (dev: 10).
- "Compare versions" button in the toolbar, "Share version link" / "Share agent link" in the ⋮ menu, "Enable MCP access" switch in General.
- Version rows show "DEFAULT" text, a Refresh versions button in the list.
- (withdrawn by J8: delete-version dialog, now a minor difference in the J8 table, no bug)
- After "Set as default" NG moves the default version to the top of the list
- Version selector widths: v1 319 px for Agents, Pipelines and Skills; NG 239 / 279 / 239 px, 14 px font and 53 px rows (v1: 16 px, 58 px)

#### J8 fixtures
Re-run 12181031 fixtures (NG, left behind): pipeline QA5-pj8-versions-12181031 (id 937), agent QA5-pj8-agent-12181031 (938), skill qa5-pj8-skill-12181031 (5). Earlier: dev pipeline QA5-J8-ver-pipe (id 114, 6 versions + ver_to_delete removed), agent QA5-J8-ver-agent (117, base + v2), skill qa5-j8-ver-skill (8, base + v2; dev skill names must be lowercase). NG pipeline 160 (versions 161-165), agent 164 (base + v2), skill 1 (base + v2).
