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
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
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
Cases in plan: 14 · Run: 14 · Same: 6 · Differs: 8 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0812 | Save as new version redirects to the new version | WORKS | SAME | none | none |
| ELITEA-2002 | Create pipeline version, switch back and forth | WORKS | SAME | none | none |
| ELITEA-2003 | Delete pipeline version | TMS OUTDATED: menu is ⋮ → VERSION → Delete, plain confirm dialog | DIFFERS | Delete sits in the version list as "Delete version" and the dialog asks to type the version name; function same (version removed, base shown) | difference noted, not a bug (QA) (user-call 1) |
| ELITEA-2063 | Version dropdown and switch | WORKS | SAME | "VERSION:" label missing in NG (cosmetic) | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) (user-call 3) |
| ELITEA-3274 | Selector opens and lists all versions, no console errors | WORKS | SAME | none | none |
| ELITEA-3275 | Checkmark and row highlight on the selected version | WORKS | SAME | none | none |
| ELITEA-3276 | Default version pin icon and tooltip | WORKS | DIFFERS | NG shows text "DEFAULT" and no pin or tooltip; "Set as default" is a list item, not a row button | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) |
| ELITEA-3277 | Switching version updates the canvas | WORKS | SAME | none | none |
| ELITEA-3278 | Version search by name and creator | PARTLY RUN: all searches work; one creator only, so the different-creators part was not run | DIFFERS | Same results for every query; placeholder is "Search versions" (v1: "Search by version or author"). Multi-creator part PARTLY RUN | [#900](https://github.com/elitea-ng/elitea-platform/issues/900) (closed) |
| ELITEA-3279 | Version metadata and timestamp format | TMS OUTDATED: v1 shows "Dec 14, 2026, 07:36 · by <creator>" (24 h, no AM/PM) | DIFFERS | Rows read "<name> – 14.12.2026"; the base row has no date or creator | [#900](https://github.com/elitea-ng/elitea-platform/issues/900) (closed) |
| ELITEA-3280 | Sorting by timestamp kept during search | WORKS | DIFFERS | Order and search same, but after "Set as default" NG moves the default to the top | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) |
| ELITEA-3281 | Version selector consistent across Agents, Pipelines, Skills | WORKS | DIFFERS | v1: 319 px and 58 px rows in all three, identical. NG: 239 / 279 / 239 px, 53 px rows, 14 px font; Skills has a different toolbar and no pin | [#917](https://github.com/elitea-ng/elitea-platform/issues/917) (closed) |
| ELITEA-0833 | Edit Description in a non-latest version | WORKS | DIFFERS | Value saves and shows in all versions, but no "has been updated" notice and Save stays enabled | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |
| ELITEA-0834 | Edit Name in a non-latest version | WORKS | DIFFERS | Name saves in all versions; no notice and Save stays enabled | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |

#### J8 — Bugs and existing issues
- Filed from this journey: [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790).

#### J8 — Extra features in NG and notes (not defects)
- Node menu lists 14 types: Aggregate, Map, Parallel, SplitOut are extra (dev: 10).
- "Compare versions" button in the toolbar, "Share version link" / "Share agent link" in the ⋮ menu, "Enable MCP access" switch in General.
- Version rows show "DEFAULT" text, a Refresh versions button in the list.
- (withdrawn by J8: delete-version dialog, now a minor difference in the J8 table, no bug) (user-call 1)
- After "Set as default" NG moves the default version to the top of the list (user-call 4)
- Version selector widths: v1 319 px for Agents, Pipelines and Skills; NG 239 / 279 / 239 px, 14 px font and 53 px rows (v1: 16 px, 58 px) (user-call 5)

#### J8 fixtures
dev pipeline QA5-J8-ver-pipe (id 114, 6 versions + ver_to_delete removed), agent QA5-J8-ver-agent (117, base + v2), skill qa5-j8-ver-skill (8, base + v2; dev skill names must be lowercase). NG pipeline 160 (versions 161-165), agent 164 (base + v2), skill 1 (base + v2).
