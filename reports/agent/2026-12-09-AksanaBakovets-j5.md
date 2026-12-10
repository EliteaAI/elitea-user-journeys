> Published 2026-12-09 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-005 on demo.elitea.ai (2026-12-09)

Scope: does the new platform (https://demo.elitea.ai, project 18, model GPT-5.6-Terra) stop a sensitive tool call for the
user's decision, also in two parallel sub-agents, and run only the authorized action, as the old ELITEA app does?
Journey: `JOURNEYS.md` J5. Fixtures were created over the API; **every verdict below was observed in the UI** and comes
from a recorded run of `specs/j5-sensitive-approval.js` (video, a screenshot per step, JSON in `evidence/`).

QA: AksanaBakovets · 2026-12-09 · Build: not exposed (code read at elitea-platform@027bc175b, 2026-12-08)
Old app: walked on dev.elitea.ai project 761 (`old/j5-*.png`).
Filed: D10 already existed as elitea-ng/elitea-platform#3375; J5 evidence added as a comment (2026-12-09).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J5 | UJ-AGENT-005 · Stay in control: authorize or block sensitive actions, incl. two parallel sub-agents | **PASS** | **Yes.** demo's admin policy marks `artifact.delete_file` sensitive. A parent agent sends two sub-agents in parallel, and **two** "⚠️ Sensitive Action Authorization Required" cards appear, each in its own sub-agent's section, naming `qa5-hitl-del.delete_file`, with Parameters, the EPAM policy line and **Authorize / Block / Block with Comment**. Authorize A + Block B → the reply says "A: succeeded. B: rejected.", and Artifacts shows A's file gone and B's file kept. A single agent's Block keeps the file, says "Deletion was denied", and shows no second card. A non-sensitive tool shows no card (control). Side finding: the sensitive `create_new_bucket` can't run in agent chat even when authorized (D10, Low). | `12092021` `PASS` · `evidence/j5-PASS.webm` |

Retest (user request, 2026-12-09): run `12092243` → `PASS`, every check passed again. That run is the published one.

## Evidence per journey

**UJ-AGENT-005** — spec `specs/j5-sensitive-approval.js` (v3), run `12092021` → `PASS`, video `evidence/j5-PASS.webm`, result `evidence/j5.json`
- Policy on demo (admin `toolkit_security.sensitive_tools`, read once, not changed): `artifact: [delete_file, create_new_bucket]`, `github: [delete_file, delete_branch]`, `confluence: [delete_page]`; company name "EPAM". On dev it's `artifact.create_file`, which demo doesn't gate, so the journey uses **delete_file** (seeded files are the targets: deleted = authorized and ran).
- Step 0 → artifact toolkit `qa5-hitl-del` (67) on bucket `qa5-hitl`, files `qa5-hitl-a/b/c-12092021.txt` uploaded, writers A 184 / B 185 (delete_file), reader 186 (list_files only), parent `QA5-guard` 187. Both writers attached in the UI through the delegation window; the parent's Tools list both (`evidence/j5-0.png`).
- Step 1 → "Ask … in parallel to delete their file." → sections for both sub-agents under the parent's reply (`evidence/j5-1.png`).
- Step 2 → **two** cards, one inside each sub-agent's section (`QA5-writer-a…`, `QA5-writer-b…`), "Agent is about to perform: **qa5-hitl-del.delete_file**", Parameters ▸, "EPAM requires approval before running the sensitive action 'qa5-hitl-del.delete_file'.", Authorize / Block / Block with Comment. All three files are still there while paused, and both cards stay open after 5 s. No "Agent paused — waiting for your input" line (parity difference) (`evidence/j5-2.png`).
- Step 3 → Authorize on A's card → A's card is gone, and B's card stays open in B's section (`evidence/j5-3.png`). A's file was **still present** 2.5 s after Authorize: the decided call runs when the run resumes, not at once (old app: at once; see Parity differences).
- Step 4 → Block on B's card → the run resumes and finishes with the parent marker `Ref: HITL-PARENT-12092021` (`evidence/j5-4.png`).
- Step 5 → reply "QA5-writer-a-12092021: succeeded. / QA5-writer-b-12092021: rejected." The line for each writer carries its own outcome, with no cross-attribution (`evidence/j5-5.png`).
- Step 6 → Artifacts → `qa5-hitl`: `qa5-hitl-a-12092021.txt` **gone**, `qa5-hitl-b-12092021.txt` and `-c-` **listed** (`evidence/j5-6.png`).
- Step 7 → writer A alone: "Delete the file qa5-hitl-c-12092021.txt." → one card → **Block** → reply "Deletion was denied; the file was not removed.", no second card, and `-c-` still listed on Artifacts (`evidence/j5-7-reply.png`, `j5-7.png`).
- Step 8 (control) → the reader (list_files, not sensitive) answers with `Ref: HITL-CTRL-12092021` and shows no card, so the card comes from the policy and not from every tool call (`evidence/j5-8.png`).
- Control `specs/ctrl-authorize-single.js` (run `12091927`, FAIL as expected for D10): one agent, sensitive `create_new_bucket` → one card → Authorize → the tool answers "Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it)" and no bucket appears (`evidence/ctrl-authorize-single-1.png`, `-1-thoughts.png`). Its step 2 (`create_file`, no card) got "It was denied." and no file. That was model wording with no card shown, and it wasn't re-checked; spec v1 runs had written files with create_file successfully.
- Attempts: 9 (8 archived in `evidence/attempts/`). Tries 1–5 (v1, `create_file`): demo doesn't gate create_file, so no card appeared, and the spec took its D-C "no policy" branch. Try 5 (17:13) even read PASS. **That verdict was wrong**: demo *has* a policy, only for other tools. Try 6 (v2, `create_new_bucket`): two cards appeared correctly, but the authorized call can't run in chat (→ D10), so the outcome couldn't be read. Try 7 (v3, `delete_file`): a spec bug, the reused toolkit didn't select delete_file ("no delete tool available"); it now has its own toolkit `qa5-hitl-del`. Try 8: step 7's first Enter didn't send the message (the text stayed in the box); the spec now re-sends. Run 9 `PASS`. `FORCE=1` was used with the user's go-ahead (2026-12-09). Between tries, a file chooser left open in session `demo` (not by this spec) made `envcheck.sh` report ENV_DOWN; replacing the tab cleared it, so it wasn't an outage.
- Retest run `12092243` → `PASS`: same results; the parent reply read "QA5-writer-a-12092243: succeeded — file deleted. / QA5-writer-b-12092243: rejected — file was not removed."

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D10 | **Low** · already filed as [elitea-ng/elitea-platform#3375](https://github.com/elitea-ng/elitea-platform/issues/3375) (from UJ-ARTIFACT-015); J5 evidence added as a comment | **The artifact tool `create_new_bucket` is offered to agents (and marked sensitive on demo), but in agent chat it can't run even after Authorize.** The card appears and Authorize is accepted, but the tool answers "Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it)". The run was an agent test chat, not desktop or pipeline, so the text is misleading. No bucket is created. 2/2 runs (j5 try 6 for both parallel writers; `ctrl-authorize-single` `12091927`). Root cause: the tool needs `self.authority.office()` and returns that sentence when the chat runtime's artifact authority has no office host (`libs/rust/agent-runtime/src/toolkits/families/artifact/extra_tools.rs:977-980`; the host is set only through `ArtifactToolAuthority::with_office`, `.../artifact/mod.rs:124`). Which runtimes wire it wasn't traced. Impact: after Authorize, the user and the parent agent both read the result as "rejected". Workaround: create the bucket on the Artifacts page. Not part of UJ-AGENT-005's goal (the journey uses `delete_file`). | `./run.sh ctrl-authorize-single` step 1; `evidence/ctrl-authorize-single-1.png`, `evidence/attempts/j5-try6-FAIL.json` |

## Repro

`./run.sh 5` from this folder (log in to the `demo` browser session first).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 5 | `specs/j5-sensitive-approval.js` | 0–8 (step 8 = control) | a default chat model; admin policy with `artifact.delete_file` sensitive | — | `12092021` `PASS` |
| ctrl | `specs/ctrl-authorize-single.js` | 0–2 | as J5, plus toolkit `qa5-hitl-bkt` (run `./run.sh 5` once) | D10 (step 1) | `12091927` `FAIL` (D10 reproduced) |

## Parity differences (by design / docs, not defects)

- **Authorize doesn't run the tool at once** (J5): in the old app an authorized card's tool ran right away, before the
  sibling card was decided (`old/j5-3.png`, matching TMS 3134/3135). In the new app, A's file was still there 2.5 s after
  Authorize while B's card was open, and it was deleted only after the run resumed (step 3 info, step 6). That matches the
  older TMS 1721 ("nothing runs until all cards are decided"). Both orders end in the same state.
- **No "Agent paused — waiting for your input..." status line** while the cards wait (J5 step 2). The old app showed it.
  The cards themselves make the pause clear.
- **Sensitive-tool policy differs per env** (J5): dev gates `artifact.create_file`, while demo gates `artifact.delete_file` /
  `create_new_bucket` (plus github / confluence deletes). It's the admin's configuration, not product behaviour. The journey's
  tool was changed to `delete_file` (Corrected along the way).

## Corrected along the way

- J5 steps 0–7: the sensitive tool `create_file` (the dev policy) → `delete_file` (the demo policy). "File written / absent"
  → "seeded file deleted / kept". The D-C branch ("no policy → parity difference") was **wrong for demo**: the policy
  exists. The 17:13 run's PASS came from that branch and is replaced by run `12092021`. The spec no longer has the no-card
  branch. A missing card is now a failed check.
- J5 step 2: "the run is paused (waiting text or no Stop button)" → "both cards still open after 5 s". The waiting text is
  an old-app detail (Parity differences), and a Stop button is still shown while cards wait.
- J5 step 3: "A's file written at once (old app)" isn't asserted. Timing is recorded as info (Parity differences).

## Test data left on https://demo.elitea.ai project 18

- J5 (runs 12091524–12092021, 9 tries + control 12091927): per run, `QA5-writer-a/-b-<run>`, `QA5-reader-<run>`, `QA5-guard-<run>` agents (last run: 184–187); control agent `QA5-solo-12091927`. Artifact toolkits `qa5-hitl-art` (33), `qa5-hitl-bkt`, `qa5-hitl-del` (67), bucket `qa5-hitl` with leftover `qa5-hitl-*.txt` files. Ids per try in `evidence/attempts/j5-try*.json`. The admin guardrails policy was only read, not changed.
- Retest run 12092243: one more `QA5-writer-a/-b`, `QA5-reader`, `QA5-guard` set (ids in `evidence/j5.json`).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F19 | verify §1 J5 | the plan took dev's sensitive tool (`artifact.create_file`) for demo. Demo gates other tools, so no card appeared, and the spec's D-C "no policy" branch turned that into a **false PASS** (try 5). A project user **can** read the policy: `GET /api/v2/admin/plugin_config_values/administration/guardrails` → `values.sensitive_tools` (200 on demo) | 5 tries, 1 wrong verdict | gotcha | `ng-api.md`: read the guardrails policy before seeding a HITL fixture; `verdict-rules.md`: a "feature absent" fallback branch needs a probe that proves the absence, not only "no card appeared" | open |
| F20 | verify §2 J5 | artifact `create_new_bucket` can't run in agent chat (no office host, D10), so it's useless as a HITL target. Use `delete_file` on an uploaded file instead (outcome visible on Artifacts). Multipart upload: `POST /api/v2/artifacts/objects/{pid}/{bucket}` field `file` (201); `api()` sends JSON only, so call it with `fetch` + `FormData` in `page.evaluate` | 1 try | payload | `ng-api.md` | open |
| F21 | verify §2 J5 | a fresh agent test chat sometimes ignores the first Enter: the text stays in the box and no message is sent. The spec re-sends while the box still holds the text | 1 retry | gotcha | `ui-gotchas.md` + `_ng.js` `send()` | open |
| F22 | verify §2 J5 | a file chooser left open in session `demo` (by a parallel run) made `envcheck.sh` report **ENV_DOWN** after 3 tries; `./pw upload` couldn't clear it, `./pw tab-new` + `tab-close 0` did | 4 calls | tool | `envcheck.sh`: detect "blocked by an open File chooser" and print the tab-new/tab-close fix instead of ENV_DOWN | open |
