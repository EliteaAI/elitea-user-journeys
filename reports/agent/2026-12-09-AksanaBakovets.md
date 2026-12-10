> Published 2026-12-09 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-004 on demo.elitea.ai (2026-12-09)

Scope: can a user publish an agent through the validation gate, find it in the Marketplace, chat with it as a consumer and unpublish it on the new platform (https://demo.elitea.ai, project 18), as TMS 0196–0205 describe? Journey: `JOURNEYS.md` J4 (UJ-AGENT-004). Fixtures over the API; every verdict observed in the UI from a recorded run of `specs/j4-publish-catalog-unpublish.js`.

QA: AksanaBakovets · 2026-12-09 · Build: not exposed (code read at elitea-platform@fe5146ee0, 2026-12-07)
Old app: walked up to **Continue** only (`old/j4-1.png`, `old/j4-2.png`); the old validator refused the PAT session, so steps 3–9 are judged against TMS 0196–0205.
Filed: elitea-ng/elitea-platform #3438 (D9), #3439 (D8), 2026-12-09, type Bug; labels not set (filing account is read-only)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J4 | UJ-AGENT-004 · Release: publish through validation, find it in the catalog, take it back | **PASS with defects** | **Yes.** The validation gate blocks an incomplete agent and lets the fixed one through, the listing appears in the Marketplace, a consumer in Viewer project 21 chats with it and gets the marker, and Unpublish removes it from the Marketplace. Two gaps around unpublishing: the publisher gets no confirmation (D8), and the consumer's old chat isn't marked unpublished and stays writable, so the next message fails with an error (D9, #3438) | `12092322` `KNOWN` |

## Evidence per journey

**UJ-AGENT-004** — spec `specs/j4-publish-catalog-unpublish.js`, run `12091934` → `KNOWN` (D8, D9 reproduced; every untagged check passed); **retest run `12092322` → `KNOWN`** (same result: D8, D9 reproduced, every other check passed; this is the published run), video `evidence/j4-KNOWN.webm`, result `evidence/j4.json`
- Step 0 → `QA5-pubbot-12091934` (agent 174, empty description, artifact toolkit attached, HTTP 201) and the control `QA5-pubok-12091934` (175, with a description) (`evidence/j4-0.png`).
- Step 1 → ⋮ → **Publish** opens "Publish version" on **Preparation**. There's no Publish button in the action bar, which matches the old app's ⋮ → VERSION menu (`old/j4-1.png`), not TMS 0205 (`evidence/j4-1.png`).
- Step 2 → with nothing set, Continue keeps the wizard on Preparation and names the three missing items (version name, category, terms). With all three set, Continue is enabled. Same as the old app (`old/j4-2.png`) (`evidence/j4-2-empty.png`, `j4-2.png`).
- Step 3 → Validation **FAIL**. Critical issue: "no tags defined — add at least one relevant tag". The missing description is only a **warning** (parity difference below). Clicking Publish keeps the wizard on Validation with "cannot be published until validation passes", and nothing is published (`evidence/j4-3.png`).
- Step 4 → a description and the tag `qa_parity` are typed in the editor and saved, and the wizard is reopened with a new version name. Validation is **WARN** (no critical issues) and Publish is enabled (`evidence/j4-4.png`).
- Step 5 → Publish → the dialog closes with no error. The new version `qa5-v2-12091934` (187) is `published`. The published version still lists the artifact toolkit (info: the terms strip only credentials, and this toolkit has none) (`evidence/j4-5.png`).
- Step 6 → `/marketplace?query=QA5-pubbot-12091934` shows the listing card (`evidence/j4-6.png`).
- Step 7 → in Viewer project 21 (QA TEAM): card → **Try in chat** → "Who are you?" → the reply ends with `Ref: PUB-OK-12091934` (chat 220) (`evidence/j4-7.png`).
- Step 8 → ⋮ offers **Unpublish**. After it, the Marketplace search no longer finds the agent (`evidence/j4-8.png`). **No notice** "This version is no longer published." appears (D8, `evidence/j4-8-notice.png`). Control in the same step: ⋮ → **Share version link** shows its notice "The link has been copied to the clipboard." (`evidence/j4-8-ctrl.png`), so the notice area works and the unpublish path loses it.
- Step 9 → the Viewer chat reopens with both earlier messages and the marker. It has **no** unpublished notice and no participant warning, and the **composer is enabled** (D9, `evidence/j4-9.png`). A new message gets "This agent turn requires the current execution path." with "Details for support" (`evidence/j4-9-after.png`).
- Step 10 (control) → `QA5-pubok-12091934` with a description: validation raises no description finding. Its only critical issue is the same "no tags defined", and Publish is enabled (`evidence/j4-10.png`). This confirms that step 3's block came from the **tags** and not from a validator that blocks everything.
- Same user throughout (decision D-B): the Viewer project stands in for TMS 0199's User B.
- Attempts: 8 (7 archived in `evidence/attempts/j4-try*`). Tries 1–3: spec fixes (Publish is clickable on FAIL, tags are the critical finding, the "Block Agent Publishing" guardrail was on and then turned off). Try 4: Unpublish appears only on the published version (the spec now selects it). Tries 5–6: D8/D9 reproduced before they were tagged. Try 7 `12091926`: **ENV**, the page reloaded itself during the step 4 save (blank screenshot, `envcheck` OK right after, nothing saved). The final run `12091934` was run with the user's FORCE=1 go-ahead.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D9 | **Medium** · [#3438](https://github.com/elitea-ng/elitea-platform/issues/3438) | **After Unpublish, a consumer's existing chat isn't marked unpublished and stays writable. The next message fails with "This agent turn requires the current execution path."** Both reruns of the unpublish case reproduced it (runs 12091615, 12091934). History stays readable, as TMS 0199 expects. TMS 0199 also expects an "unpublished" notice and a disabled input. Root cause (corrected after a second code read, origin/main `f44045288`): the #972 fix sets `meta.version_withdrawn` on the participant server-side, but `enrichAgentParticipantPublication` looks the version up in the **conversation's** schema (`services/elitea-main/internal/infra/db/repos/conversations.go:201,300,437`), while a Marketplace participant points to the public project (`project_id: "1"`, `version_id: "10"`). The API returns `version_withdrawn: false` for chat 220. Unpublish also deletes the public copy (`eliteacore/catalog_mirror.go:177`). Regression of the closed #972 for Marketplace agents. (The client-side `isPubP` / build-time `PUBLIC_PROJECT_ID` path named first is only the fallback.) The error message names no cause either. Workaround: none for the consumer. They have to start a new chat with something else. | `./run.sh 4` step 9 (D9); `evidence/j4-9.png`, `evidence/j4-9-after.png` |
| D8 | **Low** · [#3439](https://github.com/elitea-ng/elitea-platform/issues/3439) | **Unpublish shows no confirmation.** The version is unpublished (it's gone from the Marketplace), but "This version is no longer published." never appears. Both reruns reproduced it (runs 12091615, 12091934). Control: **Share version link** in the same menu shows its notice. Root cause: unpublish's `onSuccess: invalidate` (`features/agent-lifecycle/model/useEntityLifecycle.ts:151-154`) refetches the agent. While `isFetching` is true, `pages/agents/EditApplication.tsx:317` unmounts `EditApplicationActions`, so `EntityLifecycleControls` and its `notice` state (`EntityLifecycleControls.tsx:73,146`) are discarded before they render. The version is also renamed to `<name>-withdrawn-1`, and the user isn't told about that either. Publish probably loses its "published to the Catalog" notice the same way (not checked). | `./run.sh 4` step 8 (D8); `evidence/j4-8-notice.png`, control `evidence/j4-8-ctrl.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 4` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 4 | `specs/j4-publish-catalog-unpublish.js` | 0–10 (step 10 = control) | a default chat model; an artifact toolkit; Viewer project 21; admin guardrail "Block Agent Publishing" off | D8 (step 8), D9 (step 9) | `12092322` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Publish validation rules** (J4): TMS 0197 makes a missing description a **critical** finding and disables Publish. The
  new validator makes **missing tags** critical (`services/elitea-main/.../handler.go:2044`) and a short or missing
  description a **warning** (`handler.go:1947-1953`). Publish stays clickable on FAIL and says why on screen (#2025).
  The old walk couldn't observe validation (F10), so this is compared against TMS only.
- **Publishing keeps toolkit links** (J4): the published copy keeps the artifact toolkit. Publish copies the toolkit
  mappings by design (`handler.go:1394`), and the terms promise to strip credentials only. TMS 0202 ("excludes external
  toolkits") isn't what the new terms say. Recorded as info.
- **Unpublish renames the version** to `<name>-withdrawn-1` (J4). The old app kept the name.

## Corrected along the way

- J4 steps 3–4: "critical finding about the description; Publish disabled" → "critical finding (tags); Publish refused on
  click with a reason". The step 4 fix adds a tag too. The control (step 10) now checks that the description raises no
  critical finding, because its own block is also the tag.
- J4 step 9: the "same chat" is chat 220 from step 7 in Viewer project 21 (decision D-B, same user).

## Test data left on https://demo.elitea.ai project 18

- J4 (runs 12091453–12092322): per run, a `QA5-pubbot-<run>` and a `QA5-pubok-<run>` agent (run 12091934: 174, 175; retest run 12092322: 197, 198). Each pubbot was published and then unpublished, so no QA5 listing is left in the Marketplace. Viewer project 21 has the consumer chats 219, 220 and 221 (created by Try in chat).

Filed: D9 → elitea-ng/elitea-platform#3438, D8 → #3439.

