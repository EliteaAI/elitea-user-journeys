> Published 2026-12-10 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-009 on demo.elitea.ai (2026-12-10, retest)

Scope: can a user add a published agent to a chat, pick the version they trust, get answers from that version, and keep their history when the owner unpublishes it, on the new platform (https://demo.elitea.ai, project 18), as TMS 0162, 0161, 0153, 0154 describe? Journey: `JOURNEYS.md` J9 (UJ-AGENT-009). Fixtures over the API, versions published through the UI wizard; every verdict observed in the UI from a recorded run of `specs/j9-published-version-in-chat.js`.

QA: AksanaBakovets · 2026-12-10 · Build: not exposed
Old app: walked 2026-12-10 on dev.elitea.ai project 761 (`old/j9-*.png`).
Filed: nothing (no new defects)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J9 | UJ-AGENT-009 · Use a published agent in chat: choose its version, keep working when versions are unpublished | **PASS** | **Yes.** A published agent is added to a chat, the chosen version answers (the V1 reply carries `Ref: VPUB-1`, both V2 replies `Ref: VPUB-2`), the choice sticks across messages (old bug 0161 does not reproduce), and after the owner unpublishes, the chat says "This agent has been unpublished and is no longer available. You can still read this conversation." and keeps its history. As in the old app, the selector opens on the draft `base`, not the latest published version. Not proven: that a consumer can no longer pick the agent (owner view only). | `12102326` `PASS` (retest) |

## Evidence per journey

**UJ-AGENT-009** — Spec `specs/j9-published-version-in-chat.js`, run `12102326` → `PASS` · video `evidence/j9-PASS.webm` · result `evidence/j9.json`.
Fixture: agent 264 `QA5-ver-pub-12102326`, versions base / v2 / v3 with markers `Ref: VPUB-1/2/3`, published through the UI wizard as `QA5-ver-pub-12102326-v1/-v2/-v3` and unpublished again in steps 5–6.
Old app: walked 2026-12-10 on dev.elitea.ai 761 (agent `QA5-ver-pub-old` 73): `old/j9-chat-5.png`, `old/j9-chat-11.png`, `old/j9-s4-8.yml`, `old/j9-s5-5.yml`, `old/j9-s6-5.yml`; see JOURNEYS.md J9.

- Step 0 → three versions published (API read: `…-v1/-v2/-v3: published`) (`evidence/j9-0.png`).
- Step 1 → plus → Agents adds the agent; the selector opens on `base`, as in the old app (`evidence/j9-1.png`).
- Step 2 → V2, then V1, each sticks (`evidence/j9-2.png`).
- Step 3 → "I'm an AI assistant, version one. Ref: VPUB-1"; selector still V1 (`evidence/j9-3.png`).
- Step 4 → new chat on V2: both replies carry `Ref: VPUB-2`, selector stays V2; bug 0161 does not reproduce (`evidence/j9-4.png`).
- Step 5 → owner unpublishes V1 (no confirmation dialog); the reopened V1 chat shows "This agent has been unpublished and is no longer available. You can still read this conversation." (`evidence/j9-5.png`). V1 is renamed `…-v1-withdrawn-1` (see parity notes).
- Step 6 → V2 and V3 unpublished; the V2 chat keeps both replies and shows the same notice (`evidence/j9-6-history.png`). The owner's picker still lists the agent as one of the owner's own agents (`evidence/j9-6.png`), so the consumer side is not proven.
- Attempts: 5 (4 archived in `evidence/attempts/j9-try*`); all four failures were spec bugs: try 1 `12102248` no tags (validator critical), try 2 `12102300` chat picker used in the editor, try 3 `12102307` waited for an Unpublish dialog the new app doesn't show, try 4 `12102319` (`FORCE=1`, user's go-ahead) selector read too early and chats searched by title. Earlier PARTIAL run on agent 251: `ctrl-j9-existing-agent` `12102219`, `ctrl-j9-unpublish-251` `12102229`.
- Cleanup: versions left published by tries 2–3 (agents 261, 262) unpublished with the user's OK (`ctrl-j9-cleanup` `12102332`).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 9` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
The spec publishes three versions of a fresh agent to the project's catalog and unpublishes them again.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 9 | `specs/j9-published-version-in-chat.js` | 0–6 | a default chat model; owner may publish (agent_publishing guardrail off) | — | `12102326` `PASS` |

## Parity differences (by design / docs, not defects)

- **Unpublish renames the version** (J9): the new app renames an unpublished version to `<name>-withdrawn-<n>` (`base1` → `base1-withdrawn-1`) and keeps it, as a draft, in the chat's version list (`evidence/ctrl-j9-unpublish-251-5.png`). The old app kept the name (`qa5-vpub-1` stayed `qa5-vpub-1`, status draft; `old/j9-s5-6.yml`). Not decided whether this is intended; look at it before filing.
- **Published and draft versions are listed together** in the chat's version selector (J9), in both apps. The plan expected the latest published version to be selected; both apps select `base`.
- **Unpublish has no confirmation dialog** (J9): the old app asked "Are you sure you want to unpublish … (version: …)?" (`old/j9-s5-5.yml`); the new app unpublishes on the menu click.

## Corrected along the way

- Step 1: the plan's "selector shows the latest published version" is not what either app does (both open on `base`); recorded, not asserted.
- Step 6: "the agent can't be picked" can't be seen from the owner, whose picker lists all own agents; recorded, not asserted.

## Test data left on https://demo.elitea.ai project 18

- J9 retest (runs 12102248, 12102300, 12102307, 12102319, 12102326): agents 260–264 `QA5-ver-pub-<run>`; every version is draft after the runs and `ctrl-j9-cleanup` `12102332`. Chats left in project 18.
