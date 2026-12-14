---
id: "UJ-TOOLKIT-009"
title: "Notice and fix a broken credential"
priority: "2"
area: "toolkit"
feature: "toolkits"
round_journey: "J9"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-009-broken-credential.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "credential indicators (3 crit), credential-id-visibility, `test_toolkit_indicators_for_credentials.py`"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-009 — Notice and fix a broken credential

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Notice and fix a broken credential: the credential of a toolkit used by an agent goes bad; warnings on the toolkit page and the agent card with Open in new tab and Reload; after the fix Reload clears it without a page reload; Save is warned, never blocked |
| Old app path | toolkit page: credential field warning "Authentication failed: Invalid credentials", list row with Open in new tab + Reload and apply changes; agent TOOLS card ⚠ + banner |
| Old TMS / auto cases | credential indicators (3 crit), credential-id-visibility, `test_toolkit_indicators_for_credentials.py` |
| NG app equivalent | toolkit page `toolkit-save-credential-warning`; credential list row `credential-status-indicator`, `credential-open-in-new-tab-button`, `credential-reload-button`; agent `agent-toolkit-card` |
| Spec | [`UJ-TOOLKIT-009-broken-credential.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-009-broken-credential.js) · `./run.sh UJ-TOOLKIT-009` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-009 evidence](../../evidence/toolkit/UJ-TOOLKIT-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

Note: a toolkit made over the API with `github_configuration.private: true` for a **project** credential shows "Credential setup required … in your Private workspace" instead (the UI writes `private: false` for a project credential). The spec seeds it the way the UI saves it.

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential `qa5-tk-cred-bad-<run>` → `{{secret.qa5_tk_missing_secret}}` (its check fails), GitHub toolkit with it, agent with the toolkit | id 198 / 558 / 485 | fixtures exist; the credential check says "Authentication failed" | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-0.png) |
| 1 | Open the toolkit; open the credential list | "Authentication failed: Invalid credentials"; row with Open in new tab + Reload | a page warning that the credential failed its check; the row is marked invalid and has Open in new tab and Reload | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-1.png) |
| 2 | Edit Description → Save | saves | Save works (warned at most, never blocked); the description is stored | [j9-2-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-2-saved.png) |
| 3 | Open the agent | TOOLS card ⚠ + "Authentication failed: Invalid credentials" | the toolkit card warns about the credential (**D7**) | [j9-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-3-card.png) |
| 4 | Fix the credential (as in another tab; here an API PUT to the working secret) → toolkit page → credential row **Reload** | warning gone after reload | the row and the page warning clear; the page is not reloaded (`performance.timeOrigin` unchanged) | [j9-4-after-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-4-after-reload.png), [j9-4-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-4-page.png) |
| 5 | Agent page after the fix | no warning | no warning on the card | [j9-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-5-card.png) |
