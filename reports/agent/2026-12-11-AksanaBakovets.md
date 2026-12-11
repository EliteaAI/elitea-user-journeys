> Published 2026-12-11 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-012 on demo.elitea.ai (2026-12-11, retest)

Scope: does the Publish wizard of the new platform (https://demo.elitea.ai, project 18) stop a release that carries a placeholder and an API key in an attached skill, block an agent with incomplete model settings, and does a project-level block turn Publish off, as TMS 3806, 3804, 3814, 0160, 0149, 0163, guardrails 0019 and 0020 expect on the old app?

QA: AksanaBakovets · 2026-12-11 · Build: not exposed
Old app: partly walked 2026-12-10 on dev.elitea.ai project 761 (`old/j12-*.png`).
Filed: elitea-ng/elitea-platform #3534 (D-VAL-SCAN) 2026-12-11, type Bug, no labels (read-only account)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J12 | UJ-AGENT-012 · Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog | **PARTIAL** | **Partly.** The wizard runs validation from the UI and blocks an agent with incomplete model settings with a clear message ("LLM model settings are incomplete (missing model_project_id)"). It does **not** find the `TODO` placeholder or the `sk-` key, in an attached skill or in the agent's own instructions: the status is WARN and Publish is not blocked (D-VAL-SCAN). The old app reports 3 critical findings for the same content. Whether Block Agent Publishing disables Publish is unconfirmed (D-PUB-BLOCK). | `12111051` `KNOWN` · `evidence/j12-KNOWN.webm` |

## Evidence per journey

**UJ-AGENT-012** — spec `specs/j12-safe-publish.js`, **retest run `12111051` → `KNOWN`** (2026-12-11, own browser session `demo2`; D-VAL-SCAN and D-PUB-BLOCK reproduce, every untagged check passed). The spec never presses the final Publish: nothing reached the catalog.
Fixtures: `QA5-safe-12111051` (290), `QA5-broken-llm-12111051` (291), skill `qa5-bad-skill-12111051`. Control `qa5-valctl-12111055` (292).
Old app: walked 2026-12-10 (dev.elitea.ai project 761): 3 critical findings, two naming `skill: qa5-bad-skill`; with the block on, Publish disabled with no reason.

- Step 0 → fixtures created over the API, the skill attaches (`evidence/j12-0.png`).
- Step 1 → the agent page lists the skill; Publish is in the menu and enabled (`evidence/j12-1.png`).
- Step 2 → Validation shows **WARN**, one warning (no conversation starters), one recommendation (semantic version). No finding about the placeholder, the key or the skill; no "cannot be published" line (D-VAL-SCAN, `evidence/j12-2-report.png`).
- Step 3 → after the skill fix the report is the same WARN, so the fix proved nothing (`evidence/j12-3-report.png`).
- Step 4 → `QA5-broken-llm` gets **FAIL**: "LLM model settings are incomplete (missing model_project_id) — re-select the LLM model in the agent editor before publishing", and "This version cannot be published until validation passes" (`evidence/j12-4-report.png`).
- Step 5 → Publish is enabled in the lifecycle menu (D-PUB-BLOCK, `evidence/j12-5.png`). The run does not prove that Block Agent Publishing was on for project 18, so this stays unconfirmed.
- Control: the same `TODO` and key in the agent's own instructions also give WARN and no finding (`specs/ctrl-j12-validator-instructions.js`, run `12111055`, `evidence/ctrl-j12-validator-instructions-1-report.png`).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D-VAL-SCAN | **Medium** · [#3534](https://github.com/elitea-ng/elitea-platform/issues/3534) | **Publish validation does not detect a placeholder or an API key.** An attached skill with `TODO: fill in` and `sk-qa5-FAKE-…`, and the same text in an agent's instructions, both validate WARN with no finding. The old app reports critical findings and blocks Publish. Control: an agent with incomplete model settings gets FAIL, so validation runs. Probable cause: the scan is server-side (`publish_validate`); the web client only renders findings. Not read. Filed with a P2 proposal. | `evidence/j12-2-report.png`, `evidence/ctrl-j12-validator-instructions-1-report.png` |
| D-PUB-BLOCK | **Unconfirmed** | Publish stays enabled in the lifecycle menu while Block Agent Publishing is meant to be on. A publish attempt is reported to return 403 (user report, not clicked in the run). Needs confirmation that the block was on for project 18. Not filed. | `evidence/j12-5.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh UJ-AGENT-012` from `specs/agent` (log in to the browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Control: `./run.sh ctrl-j12-validator-instructions`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

Test data: `QA5-safe-12111051`, `QA5-broken-llm-12111051`, `qa5-bad-skill-12111051`, `qa5-valctl-12111055` in project 18 (earlier runs left the same kinds of fixtures with other run stamps). The key is a synthetic string.

Fixtures (run `12111051`, project 18): `QA5-safe-12111051` 290 / version 338, `QA5-broken-llm-12111051` 291, skill `qa5-bad-skill-12111051`.
