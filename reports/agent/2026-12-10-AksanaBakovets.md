> Published 2026-12-10 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-007 on demo.elitea.ai (2026-12-10, retest)

Scope: before making a version the default, can a user see exactly what changed between two versions (instructions, welcome message, starters, tools, sub-agents), fix one, and compare a fork with its public original?

QA: AksanaBakovets · 2026-12-10 · Build: not exposed (code read at elitea-platform@027bc175b, 2026-12-08)
Old app: walked on dev.elitea.ai project 761 and Viewer project 282 (`old/j7-*.png`); old status WORKS (JOURNEYS.md J7).
Filed: elitea-ng/elitea-platform #3466 (D11), #3467 (D12), 2026-12-10, type Bug, no labels and no video (user)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J7 | UJ-AGENT-007 · Review changes: compare two versions, fix one, check a fork against its public original | **PASS with defects** | **Yes, read-only.** ⋮ → **Compare versions** appears only with 2+ versions, the picker compares base with v2 and then v3, and the three tabs mark exactly what changed: the added "Always answer in bullet points." line and the Ref markers on Instructions, "Hi v1" vs "Hello v2" and the starters on User Interaction, and the toolkit and sub-agent that only v2 has on Tools & Skills. A fix made in the editor after reading the diff is saved, and the test chat answers with it (`Ref: CMP-BASE-9-…`). The dialog itself can't edit, has no Sub-agents step and no "Compare to public version" (parity differences, D-A). Two defects: Tools & Skills labels the artifact toolkit "agent" (D12), and a Viewer gets **Publish** in the ⋮ menu without the publish permission (D11). | `12101319` `KNOWN` · `evidence/j7-KNOWN.webm` (retest; first verdict run `12100024`) |

## Evidence per journey

**UJ-AGENT-007** — spec `specs/j7-compare-versions.js`, run `12100024` → `KNOWN` (D11, D12 reproduced; every untagged check passed), video `evidence/j7-KNOWN.webm`, result `evidence/j7.json` (2026-12-10, session `demo`)
- **Retest (2026-12-10, user request, for publishing): run `12101319` → `KNOWN`**, the same result: D11 (#3466) and D12 (#3467) reproduce, and every untagged check passes. This is the published run. Fixtures: see JOURNEYS.md. The spec now waits for the ⋮ menu to finish fading in and saves it as `evidence/j7-1-menu.png` / `j7-12-menu.png`, so step 12 shows **Publish** in the Viewer's menu. Runs `12101306` and `12101313` (KNOWN) came before that fix.
- Step 0 → `QA5-cmp-solo-12100024` 210 (base 225), `QA5-cmp-sub-12100024` 211 (226), `QA5-cmp-12100024` 212 with base 227, v2 228, v3 229. The artifact toolkit `qa5-hitl-del` (67) and the sub-agent are attached to v2 (both HTTP 201) (`evidence/j7-0.png`).
- Step 1 → the one-version agent has no compare icon and no **Compare versions** in ⋮ (`evidence/j7-1.png`; old `old/j7-1m.png`).
- Step 2 → `QA5-cmp` ⋮ → **Compare versions** → the picker shows "Base version" base and "Compare with" (default v3) → v2 → **Compare**. The result is headed "base · Aksana Bakovets" / "v2 · Aksana Bakovets" and has no per-column Save (D-A) (`evidence/j7-2.png`; old `old/j7-2.png`, `j7-3.png`).
- Step 3 → **Instructions**: v2 marks "Always answer in bullet points." and `CMP-V2-2-…` in green, base marks `CMP-BASE-1-…`, and the shared first line isn't marked (`evidence/j7-3.png`; old `old/j7-3.png`). The marks are only a background colour: the old app also used colour only, so this isn't a regression.
- Step 4 → **User Interaction**: "Hi v1" / "Hello v2" and "Start A, Start B" / "Start A2, Start B" with the differing words marked (`evidence/j7-4.png`; old `old/j7-4.png`).
- Step 5 → **Tools & Skills**: base is empty, and v2 lists `qa5-hitl-del` and `QA5-cmp-sub-12100024`, both outlined as only in v2. **The toolkit is labelled "agent"**, the same as the sub-agent (D12). The old app labels it "Toolkit" (`evidence/j7-5.png`; old `old/j7-5.png`).
- Step 6 → only three tabs, Instructions / User Interaction / Tools & Skills, with no Sub-agents step (D-A parity difference; `evidence/j7-6.png`; old `old/j7-6.png`).
- Step 7 → **Change versions** → v3 → the right column shows v3 and `CMP-V3-3-…` (`evidence/j7-7.png`).
- Step 8 → the panes have no editable field and **Close** closes at once (D-A). Control path: the editor on base → Instructions `Ref: CMP-BASE-9-12100024` → **Save** → after a reload, the editor shows the fix (`evidence/j7-8.png`; old in-dialog Save `old/j7-8w.png`, `j7-8.png`).
- Step 9 → test chat on base, "Who are you?" → the reply ends with `Ref: CMP-BASE-9-12100024` (`evidence/j7-9.png`; old `old/j7-9.png`).
- Step 10 → **Cancel** on the picker and X on the result both close the dialog, with no guard (`evidence/j7-10.png`).
- Step 11 → neither `QA5-cmp` nor a fork has "Compare to public version" in ⋮ (D-A parity difference; `evidence/j7-11.png`; old `old/j7-11.png`, `j7-11p.png`).
- Step 12 → Viewer project 21, `QA SDLC Copilot` (53, 2 versions, not ours, only opened): ⋮ = Share version link · **Compare versions** · Fork · **Publish** · Share agent link · Release history · Governance. Compare for a reader is a D-A parity difference (old `old/j7-12.png`: no Compare, no Fork/Publish). **Publish** is offered although the role lacks `models.applications.publish.post` (D11). It wasn't clicked: the agent belongs to someone else (`evidence/j7-12.png`).
- Control: v2's text holds the bullet-points line, and the dialog marks exactly that line, so the diff is right (step 3). For step 8 the planned control path (fix in the normal editor) was taken because the dialog can't save, and step 9 proves the fix is live. For D11 the Viewer's permissions were read (`fork: true, publish: false`) and compared with the menu.
- Attempts: 4 (3 archived in `evidence/attempts/j7-try*`). Try 1 `12091413` FAIL and try 2 `12091419` KNOWN came from the first spec version (2026-12-09). Try 3 `12100005` FAIL had two spec bugs. Step 5 looked for the word "artifact", but the dialog shows the toolkit's **name** (`qa5-hitl-del`) plus a type label. That PNG showed the label "agent" on the toolkit (→ D12, now a check of its own). Step 8 read the CodeMirror editor before it filled after the reload (`"\n"`), although the API read already had the fix, so the spec now polls. A parallel J8 session was using the same `demo` browser that night (F23). Run 4 `12100024` → `KNOWN` (this report). The Viewer-Publish check was tagged `D5` in the spec, which clashed with the report's D5 (evaluation), so it was renumbered to D11.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D11 | **Medium** · [#3466](https://github.com/elitea-ng/elitea-platform/issues/3466) | **A Viewer is offered Publish in the agent ⋮ menu.** In Viewer project 21 the role holds `models.applications.fork.post` but not `models.applications.publish.post`, yet ⋮ lists **Publish** (and Governance). 3/3 runs (`12091419`, `12100005`, `12100024`). Root cause: `canPublish = entity === 'agents' && versionId !== undefined` checks no permission (`apps/elitea-web/src/features/agent-lifecycle/ui/EntityLifecycleControls.tsx:112`, passed to the menu at `:133`), while the Teams panel does gate on `models.applications.publish.post` (`features/agent-teams/model/useAgentTeams.ts:32`). Old app: a Viewer sees no Publish or Fork (`old/j7-12.png`). Not clicked, because the agent belongs to another user, so whether the server refuses it wasn't checked. If it does, this drops to Low (a misleading control), like D7. | `./run.sh 7` step 12 (D11); `evidence/j7-12.png` |
| D12 | **Low** · [#3467](https://github.com/elitea-ng/elitea-platform/issues/3467) | **Compare versions → Tools & Skills labels an attached toolkit "agent".** v2 has the artifact toolkit `qa5-hitl-del` and a sub-agent, and both cards read "agent", so a toolkit can't be told from a sub-agent. 2/2 runs (`12100005`, `12100024`). Root cause: `resolveToolEntityType` returns the row's `entity_type` for any non-`application` tool (`apps/elitea-web/src/features/agents/lib/compareVersions.ts:56-60`), but on a version's `tools` that field is the **owner** relation (`entity_type: 'agent'`, the agent the toolkit is attached to), not the tool's kind (API read of version 221: `artifact qa5-hitl-del entity_type=agent`). The label is rendered as-is (`ui/compare-versions/CompareVersionsSteps.tsx:189`). Matching keys on `${entityType}:${id}` (`compareVersions.ts:123`), so a toolkit and an agent with the same numeric id could be paired as one row (not observed). Old app: "Toolkit" / "Agent" (`old/j7-5.png`). | `./run.sh 7` step 5 (D12); `evidence/j7-5.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 7` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 7 | `specs/j7-compare-versions.js` | 0–12 (step 8 = control path for the in-dialog Save) | a default chat model; an artifact toolkit; Viewer project 21 with an agent that has 2+ versions | D12 (step 5), D11 (step 12) | `12101319` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Compare versions is read-only** (J7, D-A): the old dialog had a **Save** per column (and **Save skills** on Tools & Skills) that changed only that version, and an unsaved-changes guard, "Discard unsaved changes?" with **Keep editing** / **Discard and continue** (`old/j7-8w.png`, `j7-8.png`; TMS 3321, 3323). The new dialog has neither (`TODO(#compare-versions-save)` in `CompareVersionsSteps.tsx:19-27`). Workaround: fix the version in the editor (step 8 control, then step 9 answers with the fix).
- **No Sub-agents step** in Compare versions (J7): the old 4th step compared sub-agents by name ("1 sub-agent differ.", `old/j7-6.png`, TMS 5152/5153). In the new dialog a sub-agent is only a card on Tools & Skills.
- **No "Compare to public version"** on a fork (J7): the old ⋮ item compared a fork with the published original (`old/j7-11.png`, `j7-11p.png`, TMS 5142–5145). The new app shows "Forked from …" but has no compare.
- **Compare versions is offered to a Viewer** (J7): the old app hid it without edit rights (`old/j7-12.png`, TMS 3317). The new one shows a read-only compare to any reader (`CompareVersionsButton.tsx:19-25`). That's harmless, because the dialog can't save.

## Corrected along the way

- J7 step 5: "v2 lists the artifact toolkit" looked for the word "artifact", but the dialog shows the toolkit's name and a type label → the check matches the seeded toolkit's name, and the label is a separate D12 check. Step 8: the after-reload read now waits for the editor to fill.

## Test data left on https://demo.elitea.ai project 18

- J7 (runs 12091413, 12091419, 12100005, 12100024, 12101306, 12101313, 12101319): per run `QA5-cmp-solo-<run>`, `QA5-cmp-sub-<run>`, `QA5-cmp-<run>` (3 versions). The published run 12101319: 234, 235, 236 (versions 257–259); run 12100024: 210–212; run 12100005: 205–207. Each v2 got the artifact toolkit `qa5-hitl-del` (67). Viewer project 21: `QA SDLC Copilot` (53) was only opened, not changed.

Nothing else in the project was changed.
