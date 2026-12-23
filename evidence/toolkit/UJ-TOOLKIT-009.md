# UJ-TOOLKIT-009 — Notice and fix a broken credential: latest run

**KNOWN** · run `12181758` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D7)** · old app **WORKS** · priority 2

Journey: [UJ-TOOLKIT-009](../../journeys/toolkit/UJ-TOOLKIT-009-broken-credential.md) · spec: [UJ-TOOLKIT-009-broken-credential.js](../../specs/toolkit/journeys/UJ-TOOLKIT-009-broken-credential.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-009.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** reproduced

## Step 0 ✔ Seed (API): a credential pointing to a missing secret (broken), a toolkit with it, an agent with the toolkit

- ℹ connection check of the broken credential → {"message": "Authentication failed. The provider rejected this credential.", "reason": "auth_failed", "success": false}
- ✔ fixtures exist and the credential check fails → "201/201/201 check {\"message\":\"Authentication failed. The provider rejected this credential.\",\"reason\":\"auth_failed\",\"success\":false}"

![UJ-TOOLKIT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-0.png)

## Step 1 ✔ Toolkit page: the credential shows a warning; its list row offers Open in new tab and Reload

- ✔ a credential warning is shown on the toolkit page → "The selected credential did not pass its connection check. You can still save this toolkit. Authentication failed. The provider rejected this credential."
- ✔ the credential row is marked invalid → "Authentication failed. The provider rejected this credential."
- ✔ Open in new tab and Reload are offered → "1 / 1"

![UJ-TOOLKIT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-1.png)
![UJ-TOOLKIT-009-1-toolkit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-1-toolkit.png)

## Step 2 ✔ Save is warned, never blocked

- ℹ warning before save → "no dialog"
- ✔ the toolkit is saved despite the broken credential → "200 · QA5 J9 12181758"

![UJ-TOOLKIT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-2.png)
![UJ-TOOLKIT-009-2-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-2-saved.png)

## Step 3 ✘ Agent page: the toolkit card shows the credential warning

- ℹ version validator of the agent (the card warning comes from its toolkit_errors) → {"status": 200, "body": "{\"toolkit_errors\":[{\"loc\":[\"tools\",253,\"__root__\"],\"msg\":\"Authentication failed. The provider rejected this credential.\",\"reason\":\"auth_failed\",\"type\":\"connection_error\"}],\"valid\":true}"}
- ✘ the agent toolkit card warns about the credential `[D7]` → "0 marks · qa5-tk-j9-12181758 Show tools"

![UJ-TOOLKIT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-3.png)
![UJ-TOOLKIT-009-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-3-card.png)

## Step 4 ✔ Fix the credential (another tab, here API) and press Reload on the toolkit page: the warning clears without a page reload

- ℹ fix: credential now uses the working secret → {"put": 200, "check": true}
- ✔ after Reload the row warning is gone → "gone"
- ✔ after Reload the page warning is gone → "gone"
- ✔ no page reload happened → "1:1797605919997.7 → 1:1797605919997.7"

![UJ-TOOLKIT-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-4.png)
![UJ-TOOLKIT-009-4-after-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-4-after-reload.png)
![UJ-TOOLKIT-009-4-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-4-page.png)

## Step 5 ✔ Agent page after the fix: the card warning is gone

- ✔ no credential warning on the agent card → "0 marks"
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "253", "credential": "27", "agent": "255"}

![UJ-TOOLKIT-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-5.png)
![UJ-TOOLKIT-009-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-009-5-card.png)

