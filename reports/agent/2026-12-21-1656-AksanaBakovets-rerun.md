# agent: re-run 2026-12-21-1656 (AksanaBakovets)

Re-run of the published specs (`specs/agent/`), published 2026-12-21 16:56 UTC · AksanaBakovets · rerun. Reason: **retest** · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-AGENT-001](../../evidence/agent/UJ-AGENT-001.md) | Build an agent, prove it, evolve it safely | KNOWN | **KNOWN** | `12211942` | D1 | — | [history](../../history/agent/UJ-AGENT-001.md) |
| [UJ-AGENT-002](../../evidence/agent/UJ-AGENT-002.md) | Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline | KNOWN | **Corresponds to Old app** | `12211854` | — | D1, D2, D3 | [history](../../history/agent/UJ-AGENT-002.md) |
| [UJ-AGENT-003](../../evidence/agent/UJ-AGENT-003.md) | Prove quality: evaluate the agent and read the run's analytics | KNOWN | **Corresponds to Old app** | `12211833` | — | D5 | [history](../../history/agent/UJ-AGENT-003.md) |
| [UJ-AGENT-004](../../evidence/agent/UJ-AGENT-004.md) | Release: publish an agent through validation, find it in the catalog, take it back | KNOWN | **Corresponds to Old app** | `12211915` | — | D8, D9 | [history](../../history/agent/UJ-AGENT-004.md) |
| [UJ-AGENT-005](../../evidence/agent/UJ-AGENT-005.md) | Stay in control: authorize or block sensitive actions, including two parallel sub-agents | Corresponds to Old app | **Corresponds to Old app** | `12211801` | — | — | [history](../../history/agent/UJ-AGENT-005.md) |

## Drift repairs

Locator/route repairs made before this run (`references/repair-rules.md`). The checks are unchanged: the spec's fingerprint matches its approved baseline.

| ID | Step | Key | Old | New | Why |
|---|---|---|---|---|---|
| UJ-AGENT-002 | 3 | `Instructions editor (instrEd) / Edit mode toggle` | `instrEd() used directly` | `editMode(): getByRole('group',{name:'Instructions view'}).getByRole('button',{name:'Edit mode'}).click() before typing; also before the reload read in step 4` | Instructions opens in Preview mode; the CodeMirror editor exists only after the </> Edit toggle |
| UJ-AGENT-002 | 6 | `transcript pill` | `pill clicked directly` | `open the 'Worked for' accordion (chat-answer-thought-accordion) first` | the sub-agent transcript pill is hidden inside the collapsed accordion |
| UJ-AGENT-002 | 6 | `transcript view` | `page.locator('[role="dialog"], [data-testid*="transcript"]').last()` | `getByTestId('chat-transcript-viewer') + expand chat-transcript-task-brief-toggle` | transcript is a side panel; the last match was the steer footer, and the task sits under a collapsed Task brief |

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | — | none | — | — | — | — |
