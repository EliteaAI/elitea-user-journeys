> Published 2026-12-11 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-011 on demo.elitea.ai (2026-12-11, retest)

Scope: can a Viewer open a teammate's agent, read its setup, switch versions and chat with it, while nothing on the page lets them change it and the server refuses a save, on the new platform (https://demo.elitea.ai, Viewer project 21), as TMS 4374, 4379, 4380, 4373, 2754 describe? Journey: `JOURNEYS.md` J11 (UJ-AGENT-011). No fixtures; every verdict observed in the UI from a recorded run of `specs/j11-viewer-agent.js`.

QA: AksanaBakovets · 2026-12-11 · Build: not exposed (code read at elitea-platform@72116ac62, 2026-12-10)
Old app: walked 2026-12-10 on dev.elitea.ai Viewer project 282 (`old/j11-*.png`).
Filed: elitea-ng/elitea-platform #3509 (D13, D14) 2026-12-10, type Bug, no labels (read-only account)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J11 | UJ-AGENT-011 · Use a teammate's agent as a Viewer: read, switch versions, chat, never change it | **PARTIAL** | **Mostly.** The Viewer can open agent 53, switch to V1 and chat with it, and the server refuses a save ("Failed to save your changes.", name unchanged). But the page does not look read-only: Save As Version, Cancel, Edit with AI and Delete are enabled, the fields are editable and Save turns enabled once the Viewer types (D13, D14). | `RUN_PID=21 ./run.sh 11` → `KNOWN` (retest `12110012`, 2026-12-11) |

## Evidence per journey

**UJ-AGENT-011** — spec `specs/j11-viewer-agent.js`, **retest run `12110012` → `KNOWN`** (2026-12-11 00:1x, own browser session `demo-j11`, `FORCE=1`; D13, D14 reproduce, every untagged check passed; the evidence files are from this run; bug [#3509](https://github.com/elitea-ng/elitea-platform/issues/3509)). Earlier: `12101815` KNOWN. Control `ctrl-viewer-owner` run `12110037` → PASS (same session). Video `evidence/j11-KNOWN.webm` · result `evidence/j11.json` · repro `RUN_PID=21 ./run.sh 11`.
Fixture: none created. Read-only use of existing agent `QA SDLC Copilot` (53) in Viewer project 21 (QA TEAM; versions base draft 108, V1 published 109). Question Q2 was answered by finding it; no `Ref: VIEW-n` markers exist, so step 3 checks the selector text, step 4 checks that a reply arrives.
Old app: walked 2026-12-10 (dev.elitea.ai Viewer project 282, agent 13 Reflexion, `old/j11-*.png`). The old Viewer has no Save / Save As Version / Discard, no Edit with AI, no Delete or Publish, read-only instructions; it can switch versions and chat. Name and description are typeable but unsavable.

- Step 0 → agent 53 opens for the Viewer in QA TEAM (`evidence/j11-0.png`).
- Step 1 → Save is disabled, but **Save As Version and Cancel are enabled** (D13, `evidence/j11-1.png`).
- Step 2 → **Edit with AI and the delete button are shown**, and the name field is editable (D13, D14, `evidence/j11-2.png`).
- Step 3 → the version selector switches to V1 (`evidence/j11-3.png`).
- Step 4 → the agent answers the Viewer's message, no error (`evidence/j11-4.png`).
- Step 5 → typing in the name field turns Save on. Ctrl+S and a Save click both show "Failed to save your changes."; after leaving and reopening the name is still "QA SDLC Copilot" (`evidence/j11-5-after-edit.png`, `evidence/j11-5.png`). The server refuses, which satisfies 4373, but the UI never said the agent is read-only.
- Control: the same editor as owner in project 18 enables Save and saves (`specs/ctrl-viewer-owner.js`, `evidence/ctrl-viewer-owner-1.png`). The Viewer's permission list lacks `models.applications.application.update` and `.delete` (77 permissions against 155 for the owner), so the missing read-only state is role-driven.
- Spec lessons: the dirty form raises a beforeunload prompt that blocks the runner, so step 5 leaves through the app's own Agents link and its "Confirm" modal. The project is set with `RUN_PID=21`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D13 | **Medium** · [#3509](https://github.com/elitea-ng/elitea-platform/issues/3509) | **A Viewer sees the owner's editor.** On agent 53 in Viewer project 21 the toolbar offers **Save As Version, Cancel, Edit with AI and delete**, all enabled, and the name, description and instructions are editable. The plan expects no enabled Save / Save As Version / Discard, no Edit with AI, no Delete and read-only fields (TMS 4374, 2754). 3/3 runs. Control: as owner in project 18 the editor works, and the Viewer lacks `models.applications.application.update`. Root cause (code read, not run): `AgentEditor.tsx:260-269` derives `canEditIt` from that permission, but the edit page `pages/agents/EditApplication.tsx:190` sets `isReadOnlyView = isPublicAgentsProject(projectId)`, so only the public project gets a read-only form and a project Viewer gets a full one. Impact: misleading. The server refuses the save, so no data is lost. | `RUN_PID=21 ./run.sh 11` steps 1-2; `evidence/j11-1.png`, `evidence/j11-2.png` |
| D14 | **Medium** · [#3509](https://github.com/elitea-ng/elitea-platform/issues/3509) (same issue as D13) | **A Viewer can type into the fields and Save turns enabled, then the save fails with a generic "Failed to save your changes."** (name field `readOnly=false, disabled=false`; the message does not say the user has no edit rights). Old app: name/description are typeable too, but no Save exists, so the edit can never be sent; read-only instructions (`old/j11-5.png`). Same cause as D13. The server does refuse: name unchanged after reopening, via the UI and via Ctrl+S and the Save button. 3/3 runs. | `RUN_PID=21 ./run.sh 11` step 5; `evidence/j11-5-after-edit.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`RUN_PID=21 ./run.sh UJ-AGENT-011` from `specs/agent` (runs in the Viewer project; log in to the browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Control: `./run.sh ctrl-viewer-owner` (owner project). Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

Test data: none created (read-only use of agent 53 in project 21; the control seeds `qa5-viewctl-<run>` in project 18).

