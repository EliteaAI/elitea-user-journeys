---
id: "UJ-AGENT-007"
title: "Review changes: compare versions side by side, fix one in place, check a fork against its public original"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J7"
spec: "specs/agent/journeys/UJ-AGENT-007-compare-versions.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3317–3321, 3323, 5142, 5145, 5152, 5153"
written: "2026-12-10 AksanaBakovets"
report: "reports/agent/2026-12-10-AksanaBakovets-j7.md"
---

# UJ-AGENT-007 — Review changes: compare versions side by side, fix one in place, check a fork against its public original

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Review changes: compare versions, fix one in place, compare a fork with its public original |
| Old app path | agent ⋮ → VERSION → **Compare versions** → 4-step wizard (Instructions / User Interaction / Tools & Skills / Sub-agents), per-column Save · fork ⋮ → **Compare to public version** |
| Old TMS / auto cases | ELITEA-3317–3321, 3323, 5142, 5145, 5152, 5153 |
| NG app equivalent | `compare-versions-button` / ⋮ → `compare-versions-modal` (read-only port) |
| Spec | [`UJ-AGENT-007-compare-versions.js`](../../specs/agent/journeys/UJ-AGENT-007-compare-versions.js) · `./run.sh UJ-AGENT-007` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-007 evidence](../../evidence/agent/UJ-AGENT-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

highlighted diffs, per-column Save that changes only its version, unsaved-changes guard, Compare to public version on
a fork (`old/j7-1m.png` … [j7-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-12.png)).
Goal (user words): *"Before I make a version the default, I see exactly what changed from the other one, fix a line
right there, and for my fork I see what the publisher changed since I copied it."*
Decision D-A: the new dialog is a read-only port; a missing Save, Sub-agents step, Compare to public version or role
gate is a **parity difference** — the spec asserts what the new app shows, REPORT.md names old vs new.

| Step | Action (UI) | Old app — observed (dev.elitea.ai 761 / 282) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `QA5-cmp-solo-<run>` (1 version); `QA5-cmp-<run>` base (`Ref: CMP-BASE-1`, welcome "Hi v1", starters "Start A"/"Start B"), v2 (+ "Always answer in bullet points.", `Ref: CMP-V2-2`, welcome "Hello v2", starter "Start A2", + artifact toolkit, + sub-agent `QA5-cmp-sub-<run>`), v3 | 36; 38 with versions 39 / 44 / 45; sub 37 | fixtures exist | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-0.png) |
| 1 | Open `QA5-cmp-solo` → ⋮ | VERSION group without **Compare versions** (`old/j7-1m.png`) | no `compare-versions-button`, no ⋮ item | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-1.png) |
| 2 | Open `QA5-cmp` → ⋮ → **Compare versions** → "Compare with" v2 → **Compare** | picker: "Base version" base (date · author), "Compare with" (default v3, newest first) → wizard; columns BASE / V2 with date · author and a disabled **Save** each ([j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-2.png), [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-3.png)) | `compare-versions-modal`, headers base and v2 | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-2.png) |
| 3 | **Instructions** | v2's "Always answer in bullet points." and the changed markers `CMP-BASE-1` / `CMP-V2-2` highlighted green; the shared first line not highlighted ([j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-3.png)) | the added line and the changed marker are marked; the first line isn't | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-3.png) |
| 4 | **User Interaction** | Welcome Message "Hi v1" / "Hello v2", Chat Starters "Start A, Start B" / "Start A2, Start B" ([j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-4.png)) | welcome messages and starters, differences marked | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-4.png) |
| 5 | **Tools & Skills** | base empty; v2 `Artifact_dev` (Toolkit) and `QA5-cmp-sub` (Agent), highlighted; **Save skills** per column ([j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-5.png)) | v2 lists the toolkit and the sub-agent, marked as differences | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-5.png) |
| 6 | **Sub-agents** step | "Sub-agents are compared by name, each at the version the compared versions link to." "1 sub-agent differ." `QA5-cmp-sub` agent **Only in the compared version**; last button **Finish** ([j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-6.png)) | D-A: no Sub-agents tab in the new code → the spec asserts its absence; parity difference | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-6.png) |
| 7 | **Select versions** → Compare with v3 | the picker reopens; columns follow the selection | the right column shows v3 | [j7-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-7.png) |
| 8 | In the base column change `CMP-BASE-1` → `CMP-BASE-9` → close with X → **Keep editing** → **Save** | base **Save** enables on edit; X shows "Discard unsaved changes?" "You have unsaved changes in the compared versions. This action will discard them." **Keep editing** / **Discard and continue**; Save writes base = `CMP-BASE-9`, v2 stays `CMP-V2-2` ([j7-8w.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-8w.png), [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-8.png)) | D-A: read-only port → no editable field, no Save, no guard; the spec asserts that and does the control (edit base in the editor) | [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-8.png) |
| 9 | Test Agent on base: "Who are you?" | reply has `Ref: CMP-BASE-9` ([j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-9.png)) | reply contains `Ref: CMP-BASE-9` (after step 8 or its control) | [j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-9.png) |
| 10 | Close the dialog (X, and Cancel on the picker) | closes; no guard when nothing is unsaved ([j7-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-10.png)) | the modal closes both ways | [j7-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-10.png) |
| 11 | On a fork of a published agent: ⋮ → **Compare to public version** | item only on the fork (absent on `QA5-cmp`); "Compare with public version": "Your version" base, "Public version" (only published versions, here v4) → 3 steps Instructions / User Interaction / Tools & Skills, "No differences in this section." ([j7-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-11.png), [j7-11p.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-11p.png)). Publisher-change case (5144) not observed: publishing was blocked (J4) | D-A: not in the new code → the spec asserts its absence; parity difference | [j7-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-11.png) |
| 12 | Viewer project 21 (old 282): an agent with 2 versions → ⋮ | "Reflexion" (2 versions): ⋮ has only Set as default / Export / Share, AGENT Evaluate / Share / Pin / Run History — **no Compare versions**, no Fork/Publish ([j7-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j7-12.png)) | D-A: new code shows Compare to any reader → the spec records what it sees; parity difference if shown | [j7-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-12.png) |

Docs vs observed: TMS 3323 names the guard buttons "Stay"/"Discard"; the old app says **Keep editing** / **Discard and
continue**. Compare to public version has **no** Sub-agents step for this fork (it has no sub-agents, 5152).
Fixtures (new app, retest run `12101319`, demo 18): `QA5-cmp-solo-12101319` 234 (version 255), `QA5-cmp-sub-12101319` 235 (256), `QA5-cmp-12101319` 236 (base 257, v2 258, v3 259); artifact toolkit `qa5-hitl-del` 67 on v2; Viewer project 21 agent `QA SDLC Copilot` 53 (read-only). Verdict `KNOWN` (D11 #3466, D12 #3467). First run `12100024`: 210–212.
Control run: open v2 in the version selector and read its Instructions directly. If they hold "Always answer in bullet
points." but the dialog marks nothing, the defect is in the diff.
