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
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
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

#### J9 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 11 · Run: 11 · Same: 2 · Differs: 9 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2026 | YAML Editor View (copy button) | Line numbers, keywords, copy button, copy confirmation | WORKS | DIFFERS | Dev 2026-12-18: line numbers, keywords, copy ok, toast. NG run 12181105: all the same, and the copy notice "The code has been copied to the clipboard." now shows (D6 FIXED, [j9-manual-2026-copy.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-manual-2026-copy.png)). Still: Save enabled on a clean open (dev disabled); toggle reads "YAML" (dev "Yaml") | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) copy notice FIXED · [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) STILL REPRODUCES (closed) |
| ELITEA-2027 | Verify node configuration via YAML | YAML has the LLM node with system, task, chat_history, structured_output: false | WORKS | DIFFERS | NG has no `structured_output: false` line (D8, run 12181105 step 2); id LLM_1 (dev "LLM 1"); key order and quoting differ; create pre-seeds a starter node | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) STILL REPRODUCES (closed) |
| ELITEA-2028 | YAML to Flow sync | Changing a transition in YAML moves the edge; Save enabled | WORKS | SAME | none (run 12181105 step 3: edge moved, Save enabled). Dev Save is disabled before the edit, NG enabled: see 2026 | none |
| ELITEA-2029 | Flow to YAML sync | New LLM node shows in YAML and stays on canvas | WORKS | SAME | none (step 4 passes). Dev 2026-12-18 also writes `structured_output: false` for the new node; id LLM_1 vs "LLM 1"; NG add-node menu has extra types | none |
| ELITEA-0860 | YAML view and round-trip (rename, Discard + Confirm) | Round-trip keeps nodes; Discard reverts the name | TMS OUTDATED: dialog button is "Discard", not "Confirm"; dev stays in the editor and the name reverts | DIFFERS | Round-trip keeps 3 nodes, the footer button is now "Discard" (label fixed). After Discard NG still leaves the editor for the pipelines list (step 5, D3) | [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) (closed, by design: accepted by QA) |
| ELITEA-2067 | YAML editor edit and save | Edit in YAML shows in Flow, saves, persists | WORKS | DIFFERS | Edit, Flow, Save and persistence all pass (step 6). After the save Save stays enabled; dev disables it again (D7) | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) STILL REPRODUCES (closed) |
| ELITEA-2068 | YAML editor invalid syntax | Error shown, Flow unaffected | WORKS | DIFFERS | Dev lets Save run and the server rejects it; NG disables Save and shows the banner "This pipeline cannot be saved" first (step 7 passes). Dropped by QA 2026-12-15 | none (dropped by QA) |
| ELITEA-2047 | Interrupt before/after in YAML | Run pauses at the interrupt; Continue runs the rest | TMS OUTDATED: dev pauses, and "How to proceed?" shows only after the printer ran (dev 2026-12-18: go = code ran, continue = printer ran) | DIFFERS | (a) Code node: cannot be created on demo (422 "no code sandbox", env; step 0, D1). (b) interrupt_after on a State modifier: pause + Continue now run the Printer (D2 FIXED, step 8). (c) interrupt_before [Printer_1]: pauses, Printer has not run, Continue refused: "This run stopped at a point where it cannot be safely continued" RECOVERY_FRONTIER_UNSUPPORTED ([j9-8-before-resume.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-before-resume.png)). (d) TMS ids with a space ("Prep 1") still refused by the editor banner (D9) | [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781) STILL REPRODUCES for interrupt_before (closed, bugs/reopen-candidates.md) · [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) STILL REPRODUCES (closed) · [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) Code node: no sandbox on demo, env [#3880](https://github.com/elitea-ng/elitea-platform/issues/3880) (open) |
| ELITEA-0825 | Run chip and History icon persist across Flow/YAML | Both stay in Flow and YAML; history list lists Run 1, not the current Run 2 | TMS OUTDATED: dev hides the canvas icon and chip in YAML, shows both in Flow; the list holds earlier runs only | DIFFERS | MANUAL (spec failed 5x: step 9 asserts the old absence, the panel is closed until Test Pipeline is opened; evidence/j9-manual-0825-*.png). NG now has the in-editor Test Pipeline panel, a "Runs (2)" chip and a clock "Run history" in both Flow and YAML. History opens a full-width page that lists both runs incl. the current one ("hello two", "hello one"), dev lists earlier runs only; chip text "Runs (2)" vs dev "Run 2 details" | [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) partly FIXED; rest [#3894](https://github.com/elitea-ng/elitea-platform/issues/3894) (open, follow-up) |
| ELITEA-4716 | Node YAML view: scope and two-way sync | Node YAML = page block; edits sync both ways; custom_note persists | WORKS | DIFFERS | Scope, sync both ways, System edit, custom_note persistence all pass (step 10). NG node YAML is a bare mapping, dev a "- id" list item. Edge drag LLM to Printer not reproducible on either | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) STILL REPRODUCES (closed) |
| ELITEA-4717 | Node YAML view: validation and invalid YAML | Messages, "Invalid node YAML" modal, Ctrl+F/H, Copy toast | WORKS | DIFFERS | Now same: duplicate-id, empty-id, type-change and "Invalid YAML:" messages, Save disabled while invalid, modal on Flow, Ctrl+F, copy notice (D5 mostly FIXED). Still: modal buttons "Keep editing" / "Discard YAML changes" and text differ from dev's "Fix" / "Discard YAML changes"; Ctrl+H opens no Replace panel (dev opens it); a rename to "LLM main" is refused (spaces, #2930). MANUAL (spec failed 5x: step 11 clicked "Fix", NG's button is "Keep editing"; evidence/j9-manual-4717-*.png) | [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) STILL REPRODUCES (closed): Ctrl+H, dialog wording · [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) STILL REPRODUCES (closed) |

#### J9 — Bugs and existing issues
- Filed from this journey: [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780), [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781), [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784), [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785).
- Closed issues still reproduced on 2026-12-14: [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930).
