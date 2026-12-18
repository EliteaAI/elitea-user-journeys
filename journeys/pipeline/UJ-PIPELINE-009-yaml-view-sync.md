---
id: "UJ-PIPELINE-009"
title: "Edit a pipeline in YAML and keep the Flow view in sync"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J9"
spec: "specs/pipeline/journeys/UJ-PIPELINE-009-yaml-view-sync.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0825, 0860, 2026-2029, 2047, 2067, 2068, 4716, 4717"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-009 — Edit a pipeline in YAML and keep the Flow view in sync

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Edit a pipeline in YAML and keep the Flow view in sync |
| Old app path | Flow / Yaml toggle, node YAML, interrupts in YAML, Test Pipeline |
| Old TMS / auto cases | ELITEA-0825, 0860, 2026-2029, 2047, 2067, 2068, 4716, 4717 |
| NG app equivalent | Flow / YAML toggle, node YAML view |
| Spec | [`UJ-PIPELINE-009-yaml-view-sync.js`](../../specs/pipeline/journeys/UJ-PIPELINE-009-yaml-view-sync.js) · `./run.sh UJ-PIPELINE-009` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-009 evidence](../../evidence/pipeline/UJ-PIPELINE-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Fixtures (NG a private project): QA5-J9-yaml/int2/hist/node/sp-12181105 (pipelines 1001-1006); dev QA5-J9-* 110-124 reused. Code-node fixture impossible on demo (no code sandbox, #3880).

#### J9 — TMS cases checked (dev = source of truth)
Cases in plan: 11 · Run: 11 · Same: 3 · Differs: 8 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2026 | YAML Editor View (copy button) | WORKS | DIFFERS | No "copied" toast (tooltip only); Save enabled on a clean open; toggle "YAML" not "Yaml" | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |
| ELITEA-2027 | Verify node configuration via YAML | WORKS | DIFFERS | No `structured_output: false`; id LLM_1 (dev "LLM 1"); key order and quoting differ; create pre-seeds a starter LLM node | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) |
| ELITEA-2028 | YAML to Flow sync | WORKS | SAME | none (Save enabled on open: see 2026) | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |
| ELITEA-2029 | Flow to YAML sync | WORKS | SAME | none (id LLM_1; NG add-node menu has extra types) | [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781) |
| ELITEA-0860 | YAML view and round-trip (rename, Discard + Confirm) | TMS OUTDATED: dialog button is "Discard", not "Confirm"; editor stays open | DIFFERS | Footer button "Cancel"; after Discard the editor closes and the list shows | [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) |
| ELITEA-2067 | YAML editor edit and save | WORKS | SAME | none (Save never disabled: see 2026) | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |
| ELITEA-2068 | YAML editor invalid syntax | WORKS | DIFFERS | Dev lets Save run and the server rejects it; NG disables Save and shows a banner before any save | none (dropped by QA) |
| ELITEA-2047 | Interrupt before/after in YAML | TMS OUTDATED: "How to proceed?" text shows only after the printer ran | DIFFERS | TMS ids with a space refused (known); with underscore ids the pause works but Continue is refused; a Code node cannot run | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed, still reproduces), [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781), [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-0825 | Run chip and History icon persist across Flow/YAML | TMS OUTDATED: dev hides canvas icon and chip in YAML, shows both in Flow | DIFFERS | No in-editor test panel, no run chip, no visible history icon (Chat opens a page) | [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) |
| ELITEA-4716 | Node YAML view: scope and two-way sync | WORKS | DIFFERS | Same sync and persistence. NG node YAML is a bare mapping (dev: "- id" list item); edge drag LLM to Printer not reproducible on either (dev LLM stays on Code 1) | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) |
| ELITEA-4717 | Node YAML view: validation and invalid YAML | WORKS | DIFFERS | No modal on Flow or ✕; different messages for rename, empty id, type change; Save stays enabled; no Ctrl+H; no Copied toast | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) |

#### J9 — Bugs and existing issues
- Filed from this journey: [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780), [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781), [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784), [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785).
- Closed issues still reproduced on 2026-12-14: [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930).
