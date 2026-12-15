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
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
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

Note on the recorded run: every step ran; the FAIL comes from one check in step 3 (ELITEA-0823 variant B), whose API-built fixture has no sub-agent attached under Tools, so NG refuses the run. In the manual walk the sub-agent was attached and variant B ran like dev. All other failing checks are known defects. The product result for every case is the TMS table below, which is unchanged.

#### J16 — TMS cases checked (dev = source of truth)
Cases in plan: 7 · Run: 7 · Same: 2 · Differs: 5 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0805 | Nested sub-agent pipeline runs in Private project | WORKS | SAME | none (UI-linked chain; no #2020 message) | none |
| ELITEA-0818 | chat_history cleared shows empty, not [] | TMS OUTDATED: dev panel has no chat_history field; YAML keeps `chat_history: {type: fixed, value: []}` | DIFFERS | NG flags chat_history in input_mapping as not allowed and disables Save | [#3550](https://github.com/elitea-ng/elitea-platform/issues/3550) (closed, reproduces) |
| ELITEA-0823 | Agent node with missing input_mapping fields surfaces an error | TMS OUTDATED: variant B (task only) runs OK; A and C error with a stack trace after saving | DIFFERS | NG blocks Save for A and C; chat run says "Request refused INVALID_INPUT"; B runs OK like dev | Minor difference, not raised as a bug |
| ELITEA-4830 | 4-tier agent disabled with nesting tooltip; 3 tiers selectable | TMS OUTDATED: T1 greyed with tooltip, but T2 is refused on Save ("sub-agent chain is too deep"); T3 saves | DIFFERS | T1 is a normal enabled row, no tooltip; refused only on Save | [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542) (closed, reproduces), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) (closed) |
| ELITEA-4832 | Nesting disabled state follows the agent's default version | WORKS | DIFFERS | default switch works; NG node panel has no Version field (dev shows "v-shallow – 10.12.2026"); T1 never greyed | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) |
| ELITEA-0925 | Agent create and edit regression | WORKS | SAME | none | none |
| ELITEA-0927 | Create agent/pipeline from chat becomes participant | WORKS | DIFFERS | NG creates the entity but no participant chip ("No participants"); list stale until reload | [#3395](https://github.com/elitea-ng/elitea-platform/issues/3395) (closed, reproduces) |

#### J16 — Bugs and existing issues
- Filed from this journey: [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789).
- Closed issues still reproduced on 2026-12-14: [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542), [#3550](https://github.com/elitea-ng/elitea-platform/issues/3550), [#3395](https://github.com/elitea-ng/elitea-platform/issues/3395).
- Open issue blocking cases: [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020).

#### J16 — Extra features in NG and notes (not defects)
- chat composer "To completion" run mode, voice settings (not compared).
