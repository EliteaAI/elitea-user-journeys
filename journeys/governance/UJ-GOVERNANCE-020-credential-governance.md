---
id: "UJ-GOVERNANCE-020"
title: "Control who the agent acts for and with which credentials"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J20"
spec: "specs/governance/journeys/UJ-GOVERNANCE-020-credential-governance.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS; #7105/#7120/#7269 (old code `governance_settings.py`, `binding_state.py:102`)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-020 — Control who the agent acts for and with which credentials

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Control who the agent acts for and with which credentials — each approved agent version gets its own identity, credential grants (agent × credential × person) under Off / Audit only / Enforce, four-eyes approval, revoke a credential, suspend the agent → its live runs stop |
| Old app path | Admin Portal → **Governance** (Overview mode Off / Audit only / Enforce · Agent identities · Credentials · Grants · Mandates); project Settings → Governance (only while governance is on) |
| Old TMS / auto cases | none in TMS; #7105/#7120/#7269 (old code `governance_settings.py`, `binding_state.py:102`) |
| NG app equivalent | Admin → Agent registry · Delegations awaiting review · Credential inventory (Revoke) · Kill switch; agent page **Stop agent**; **no identity / grant UI, mode = boot flag** (P6) |
| Spec | [`UJ-GOVERNANCE-020-credential-governance.js`](../../specs/governance/journeys/UJ-GOVERNANCE-020-credential-governance.js) · `./run.sh UJ-GOVERNANCE-020` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-020 evidence](../../evidence/governance/UJ-GOVERNANCE-020.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Not observed on dev (needs a second operator / a configured identity verifier): an identity reaching Active, a grant approved, Audit-only would-deny events, Enforce refusing a run, suspend of an active identity cancelling a live run. These are the docs/code expectation (`binding_state.py:102-106`, `governance_settings.py:31`).
Old docs/TMS vs observed: no TMS case. Old code and UI agree (four-eyes is enforced in the UI and server, 403 `SELF_APPROVAL`).

⚠ new app: no agent identity / mandate / credential-grant admin UI (generated `admin/agent_identities` hooks only; the console's `/admin/agent_identities` answers 404 from the browser), and governance is the boot flag `ELITEA_ENTERPRISE_CREDENTIAL_GOVERNANCE_ENABLED` (`services/elitea-main/internal/credentialgovernance/profile/config.go:22`), not a switch. Demo runs the **ungoverned** profile, so maker-checker is skipped: `CheckApprover(governed=false)` lets an editor approve their own delegation (`domain/delegationgrant/grant.go:162-174`). NG does have delegation review, credential revoke and a kill switch; the spec verifies them.

| Step | Action (UI) | Old app — observed (dev) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): slow-tool toolkit, slow agent (`Ref: EVL20-1-<run>`), lead agent with it as sub-agent (pending delegation), throwaway PAT (2 h) | agent `QA5-evl20-gov-12190254` 251 (v303) | fixtures exist | [j20-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-0.png) |
| 1 | Admin → LLM Governance + admin nav | mode Off / Audit only / Enforce + policy revision + change note ([j20-1-overview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-1-overview.png), [j20-2-audit-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-2-audit-picked.png)) | governance areas listed; a mode switch (**P6**) | [j20-1-admin-governance.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-1-admin-governance.png) |
| 2 | Admin → Agent registry (project filter) | Agent identities: per version Draft → Pending approval ([j20-3-identity-draft.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-3-identity-draft.png)) | agent rows; an identity per version (**P6**) | [j20-2-registry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-2-registry.png) |
| 3 | Admin → Delegations awaiting review → open the lead agent | — (old: Grants tab) | project row "1 to approve" → agent shows "Delegation not approved · Review delegation" | [j20-3-delegation-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-3-delegation-review.png), [j20-3-agent-grant.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-3-agent-grant.png) |
| 4 | Review delegation (as the proposer) | Approve & activate disabled: "another operator must approve it" ([j20-4-four-eyes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-4-four-eyes.png)) | "A different approver decides this", no Approve (**P6**) | [j20-4-review-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-4-review-dialog.png) |
| 5 | Approve; Admin → Credential inventory | Create grant agent identity × toolkit × credential × user ([j20-5-create-grant.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-5-create-grant.png)) | delegation approved; a create-grant action (**P6**) | [j20-5-approved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-5-approved.png), [j20-5-inventory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-5-inventory.png) |
| 6 | Credential inventory → the PAT → Revoke (reason + typed name) | Retire revokes grants ([j20-7-retire-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j20-7-retire-dialog.png)) | the row no longer offers Revoke | [j20-6-revoke-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-6-revoke-dialog.png), [j20-6-revoked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-6-revoked.png) |
| 7 | Chat with the slow agent; agent page → Stop agent (reason) | Retire: "Runs admitted earlier are stopped" (not observable on dev: no active identity) | "Agent stopped" + Resume agent; Kill switch row Agent · reason · Runs cancelled ≥ 1 | [j20-7-stopped.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7-stopped.png), [j20-7-kill-switch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7-kill-switch.png) |
| 8 | Back in the chat; send again | — | interrupted reply ("An administrator stopped this run", EXECUTION_SUSPENDED), new turn "This agent is suspended." | [j20-8-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-8-refused.png) |
| 9 | Agent page → Resume agent | — | Stop agent offered again | [j20-9-resumed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-9-resumed.png) |

Control run for J20: none needed for P6 — the missing UI is confirmed in code (`apps/elitea-web/src/pages/admin/adminConsoleAreas.ts:135-280` has no identity/grant area; `agent_identities` hooks used only in `shared/api/generated/admin/admin.ts`) and the four-eyes skip is the ungoverned profile by design of the code (`grant.go:162-174`), so step 4's tag is the old rule, not a crash. Revoke, Stop and Resume all worked (steps 6–9), which is the control that the admin session and the fixtures are good.

New-app fixtures J20 (run 12190313, project 15): toolkit `qa5-evl20-delay-12190313` 30; agents `QA5-evl20-slow-12190313` 91 (v110) and `QA5-evl20-lead-12190313` 92 (v111, delegation approved in step 5); PAT `qa5-evl20-pat-12190313` 3416 (revoked in step 6). Marker `Ref: EVL20-1-12190313`. Run 1 `12190309` (same KNOWN verdict; re-run only to clip the step-4 frame to the dialog); diag `specs/diag-j20.js`, `specs/diag-j20b.js` (read-only). Kill switch left with no active suspension on project 15.
Old-app fixtures J20 (dev 564): agent `QA5-evl20-gov-12190254` 251 (v303); its identity was created → submitted → **retired** in the UI. Governance mode untouched (Off, stored null, before and after).
