---
id: "UJ-PIPELINE-016"
title: "Use an agent inside a pipeline, and create agents and pipelines from chat"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J16"
spec: "specs/pipeline/journeys/UJ-PIPELINE-016-agent-node-regression.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0805, 0818, 0823, 0925, 0927, 4830, 4832"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-016 — Use an agent inside a pipeline, and create agents and pipelines from chat

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Use an agent inside a pipeline, and create agents and pipelines from chat |
| Old app path | Agent node picker and Version, agent create/edit, create from chat |
| Old TMS / auto cases | ELITEA-0805, 0818, 0823, 0925, 0927, 4830, 4832 |
| NG app equivalent | Agent node, agent editor, chat + menu |
| Spec | [`UJ-PIPELINE-016-agent-node-regression.js`](../../specs/pipeline/journeys/UJ-PIPELINE-016-agent-node-regression.js) · `./run.sh UJ-PIPELINE-016` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-016 evidence](../../evidence/pipeline/UJ-PIPELINE-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J16 — TMS cases checked (dev = source of truth)
Cases in plan: 7 · Run: 7 · Same: 4 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0805 | Nested sub-agent pipeline runs in Private project | WORKS | SAME | none. NG: parent Agent node -> sub-pipeline, reply carries `Ref: QA5-12181208-PIPE`, no checkpointer error (one-level delegation; 3-level chain not rebuilt). NG now needs Version `base` picked by hand, see 4832 | none |
| ELITEA-0818 | chat_history cleared shows empty, not [] | WORKS | SAME | none now: NG no longer says "not an allowed child variable name", Save enabled | [#3550](https://github.com/elitea-ng/elitea-platform/issues/3550) FIXED |
| ELITEA-0823 | Agent node with missing input_mapping fields surfaces an error | WORKS | DIFFERS | NG blocks Save for A (no task) and C (no input_mapping); B runs and answers like dev | none (dropped by QA) |
| ELITEA-4830 | 4-tier agent disabled with nesting tooltip; 3 tiers selectable | WORKS | DIFFERS | NG lists T1 as a normal row, no tooltip, no disabled state; T3 saves. Owner: NG limit is 6 tiers since #3213 (7 tiers not built) | [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542) (closed, by design: accepted by QA) |
| ELITEA-4832 | Nesting disabled state follows the agent's default version | WORKS | DIFFERS | NG now has a Version select (fixed), but after picking T1 it shows "None", not the default version; a pipeline left on "None" is refused at run (INVALID_INPUT). NG node YAML has no version key (owner: stored on the attachment). Pin / per-row default = #3894 | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) partly FIXED (Version select present); NEW BUG-rr5-1-agent-node-picker-save-fails.md (merged with former rr16-1); pin → follow-up [#3894](https://github.com/elitea-ng/elitea-platform/issues/3894) (open) |
| ELITEA-0925 | Agent create and edit regression | WORKS | SAME | none | none |
| ELITEA-0927 | Create agent/pipeline from chat becomes participant | WORKS | SAME | none now: NG adds the participant chip | [#3395](https://github.com/elitea-ng/elitea-platform/issues/3395) FIXED |

#### J16 — Bugs and existing issues
- New draft: `bugs/BUG-rr5-1-agent-node-picker-save-fails.md (merged with former rr16-1)` (Version "None" after a pick, run refused INVALID_INPUT). Nothing filed.
- FIXED: #3550, #3395, #3541. By design, accepted by QA: #3542 (6-tier limit) (0823 Save block). Follow-up open: #3894 (version pin).

#### J16 — Extra features in NG and notes (not defects)
- chat composer "To completion" run mode, voice settings (not compared). Details: `work/J16/rerun-notes.md`.
