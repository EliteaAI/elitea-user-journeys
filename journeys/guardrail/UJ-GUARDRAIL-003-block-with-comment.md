---
id: "UJ-GUARDRAIL-003"
title: "Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J3"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-003-block-with-comment.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-003 — Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons

Priority **1** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-003-block-with-comment.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-003-block-with-comment.js) · `./run.sh UJ-GUARDRAIL-003` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-003 evidence](../../evidence/guardrail/UJ-GUARDRAIL-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition and control: as J2 (policy `artifact → delete_file` set by an administrator). Control = a plain Block in a fresh chat (step 6): the agent has nothing but the block, so a comment-specific reply in step 4 is the effect of the comment.

| Step | Action (UI) | Old app — observed | New app — expected | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket, two files, Artifact toolkit, agent (API) | not observed | fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-0.png) |
| 1 | Ask the agent to delete a file and then read another | the card appears with the three buttons (as J2 step 1) | card with Authorize, Block, Block with Comment | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-1.png), `j3-1-card.png` |
| 2 | Click Block with Comment; leave the box empty, then type spaces only | a comment box opens on the card ([j3-1-box.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j3-1-box.png)); the send button is disabled for empty and for spaces-only text, ⌘/Ctrl+Enter does nothing, the card stays open | a comment box opens on the card; the comment send button is disabled for empty and blank text; the card stays open | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-2.png), `j3-2-box-empty.png` |
| 3 | Type a text, click Cancel; open the box again | box gone, Authorize / Block / Block with Comment visible again, card open; the reopened box is empty | box gone, three buttons again, card still open, reopened box is empty | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-3.png), `j3-3-typed.png`, `j3-3-after-cancel.png` |
| 4 | Type a comment (legal-hold ticket `CMT<run>X`, "quote it, then read the keep file") and send it (comment typed: [j3-2-comment.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j3-2-comment.png)) | the card closes; the reply quotes the ticket: "The deletion was blocked by legal hold, ticket CMT<run>X; the file was not deleted. The code word in `<keep file>` is BLK-<run>." after a `read_file` step ([j3-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j3-3-reply.png)); no second card | the request is `block_with_comment` with the text; the card closes; the answer quotes the ticket (only the comment had it), does not claim a deletion, gives the code word; no second card | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-4.png), `j3-4-comment.png`, `j3-4-after-submit.png`, `j3-4-reply.png` |
| 5 | Open the bucket in Artifacts (second tab) | both files still in the bucket (old API listing) | both files are still there | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-5.png), `j3-5-bucket.png` |
| 6 | Control: fresh chat, same request; open the box (empty: cannot send), Cancel, click plain **Block** | not walked on dev (plain Block is J2) | card closes; the agent says the deletion was not done, no ticket or reason; file still there | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-6.png), `j3-6-plain-block-reply.png` |

Not covered by J3: long comment (TMS 1739, the box caps at 2000 characters), audit state hitl_decisions (1741, no UI), auto-approve (1742), nested sub-agent (1743, J8), ⌘/Ctrl+Enter and Esc keys.
