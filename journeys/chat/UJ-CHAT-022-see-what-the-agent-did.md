---
id: "UJ-CHAT-022"
title: "See what the agent did"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J13"
spec: "specs/chat/journeys/UJ-CHAT-022-see-what-the-agent-did.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0549, 0552, 0553, 0554, 0555"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-022 — See what the agent did

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | See what the agent did: an agent with two toolkits, a sub-agent and a sub-pipeline runs; every call shows under the participant that made it (also in a team project and inside a pipeline agent node), with the full input and output after the run, for an error and a large input too |
| Old app path | chat thinking "Thought for N secs" → chips "toolkit: tool · ms", sub-entity groups with "(name)" steps; chip → INPUT / OUTPUT dialog |
| Old TMS / auto cases | ELITEA-0549, 0552, 0553, 0554, 0555 |
| NG app equivalent | `chat-answer-thought-accordion`, `chat-tool-action[data-tool-action-name]`, `chat-fanout-parallel-group`, `chat-answer-nested-agent-accordion-summary/-details-<name>`, `chat-tool-action-panel` → `chat-tool-action-view-details` |
| Spec | [`UJ-CHAT-022-see-what-the-agent-did.js`](../../specs/chat/journeys/UJ-CHAT-022-see-what-the-agent-did.js) · `./run.sh UJ-CHAT-022` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-022 evidence](../../evidence/chat/UJ-CHAT-022.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"When an agent works through toolkits and other agents, I can see every call it made, who made it, and exactly what went in and came out, during the run and afterwards."*
Not repeated here: building the agent tree and approving delegation (UJ-AGENT-002 steps 1–4; steps 5–7 are the parent's side of this journey, repeated here only to check attribution), adding participants and `/toolkit/tool` (UJ-CHAT-002 step 8), toolkit health (UJ-CHAT-016 / UJ-TOOLKIT-003). Old TMS: ELITEA-0549 (sub-agent inside a pipeline agent node), 0552 (thinking steps per participant), 0553 (team project), 0554 (full content after completion), 0555 (large or wrong-type tool input).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (API): buckets with `note.md` / `log.md` / `shelf.md` (markers `QA5-C13N/L/R-<run>`); artifact toolkits `qa5-notes` / `qa5-log` (on Hub) and `qa5-shelf` (on Reader); agents `QA5-Reader-<run>` (`C13A`), `QA5-Plain-<run>` (`C13B`), pipeline `QA5-Brief-<run>` (`C13P`), `QA5-Hub-<run>` with Reader, Plain and Brief as sub-entities; pipeline `QA5-Flow-<run>` with an agent node running Reader. NG: the owner approves the delegation grants that the API edges leave pending | toolkits 456–458, agents 344–347, Flow 350 | — | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-0.png) |
| 1 | New chat, + → Agents → `QA5-Hub-<run>` | `#QA5-Hub` picks the agent ([j13-1-hash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-1-hash.png)) | Hub is the chat's participant | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-1.png) |
| 2 | Send the four-call prompt (below) and watch the run | while running "Agent is running..." with chips appearing one by one ([j13-2-running.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-2-running.png)); after it: "Thought for 7 secs", chips "qa5-notes-old: list_files · 63ms", "qa5-log-old: read_file · 58ms", groups "QA5-Reader-OLD · 2.0s", "QA5-Brief-OLD · 928ms"; the reply has `C13L`, `C13R`, `C13A`, `C13P` ([j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-2.png)) | a thinking section with one step per Hub toolkit call (`list_files`, `read_file`) and a section per sub-agent / sub-pipeline (Reader, Brief); the reply has the markers | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-2.png) |
| 3 | Expand the Reader and Brief sections | Reader: "Bedrock-GPT-5.6-Terra (QA5-Reader-OLD)", "qa5-shelf-old: read_file (QA5-Reader-OLD) · 51ms"; Brief: "Bedrock-GPT-5.6-Terra (QA5-Brief-OLD)" ([j13-3-reader.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-3-reader.png), [j13-3-brief.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-3-brief.png)) | Reader's `read_file` (the shelf toolkit) is inside Reader's section, not at Hub level and not under Brief; Brief's section shows its LLM node | [j13-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-3.png) |
| 4 | Open Hub's `read_file` step after the run | dialog "qa5-log-old - read_file", INPUT `{"filename":"log.md"}`, OUTPUT "Log for QA5. Ref: QA5-C13L-old" ([j13-4-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-4-chip.png) is blank after the dialog closed; content in `notes/j13-old-4.txt`) | the step shows its full input and output (`log.md`, the `C13L` line) | [j13-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-4.png) |
| 5 | Reload the chat, open the same step again | chips kept under the collapsed "Thought for"; the same dialog and content ([j13-5-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-5-reload.png), [j13-5-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-5-chip.png)) | the thinking section and its steps are kept; the full input and output are the same | [j13-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-5.png) |
| 6 | Ask Hub to call `read_multiple_files` on `qa5-notes` with `file_paths` as a plain string (wrong type) | chip "qa5-notes-old: read_multiple_files · 3.3s"; reply "Tool execution error!" with causes and fixes; the dialog shows INPUT `{"file_paths":"note.md"}` and the full error, 1429 chars ([j13-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-6.png), [j13-7-wrongtype.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-7-wrongtype.png)) | the step shows the input and the full error text; the reply reports the error | [j13-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-6.png) |
| 7 | Ask Hub to call `read_multiple_files` on `qa5-log` with a 30-name list (NG's artifact toolkit reads at most 32 files per call, see Docs vs observed) | with 60 names: chip "qa5-log-old: read_multiple_files · 4.2s"; the dialog shows all 60 paths and "File '…' not found." for each (8479 chars) ([j13-7-large.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-7-large.png)) | the step's input holds every name (first and last) and the output holds a result per file; nothing cut | [j13-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-7.png) |
| 8 | Team project: the same Hub tree; in one chat ask Plain, then Reader, three times | each run: "qa5-shelf-oldteam: read_file (QA5-Reader-OLDTEAM)", never under Plain (`old/j13-8-team-run1..3.png`) | each run shows `read_file` inside Reader's section, never inside Plain's | [j13-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-8.png) |
| 9 | New chat, + → Pipelines → `QA5-Flow-<run>`, run it (ELITEA-0549) | group "QA5-Reader-OLD · 2.9s" with "Bedrock… (QA5-Reader-OLD)", "qa5-shelf-old: read_file (QA5-Reader-OLD) · 52ms"; reply `C13R` + `C13A` ([j13-9-agent-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-9-agent-node.png)) | the agent node's Reader section holds its `read_file`; the reply has `C13R` | [j13-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-022-9.png) |

Four-call prompt (step 2): "Do these four things in order, one tool call each: 1) call list_files on toolkit qa5-notes-<run>; 2) call read_file on toolkit qa5-log-<run> for file log.md; 3) ask the QA5-Reader-<RUN> agent to read shelf.md; 4) ask the QA5-Brief-<RUN> pipeline: "Say hello". Then list every Ref line you got."

Docs vs observed:
- Old docs (chat, "Thinking steps"): every tool call shows a step with its name and duration, nested under the agent that made it. Observed as documented; the sub-entity's model and tool steps carry the sub-entity's name in brackets.
- NG docs `menus/chat.mdx` ("What the agent did"): tool calls show as steps, a delegated agent or pipeline shows as its own section with an "Open full transcript" link, and "View details" shows the full input and output. NG can run delegations in parallel ("Parallel · N concurrent runs"), so the order of the sections need not follow the prompt.
- NG's artifact toolkit refuses a `read_multiple_files` call with more than 32 files ("at most 32 files are read in one call, and 60 were given. Split the list; nothing was read.", run `12161210`); the old toolkit read 60. The step uses 30 names, so it checks the display, not the limit; the limit is a parity note.

Control for J13: Reader alone in its own chat (+ → Agents → Reader, "read shelf.md") shows one `read_file` step and `C13R`. This separates "the toolkit or the agent is broken" from "the delegation is shown wrong". For the team step, the same check runs in team project 21.

Old-app fixtures: project 6: toolkits `qa5-notes-old` 456, `qa5-log-old` 457, `qa5-shelf-old` 458; agents Reader 344 (v481), Plain 345 (v482), Hub 347 (v484); pipelines Brief 346 (v483), Flow 350 (v487); chats 1170, 1171. Team project 767: toolkits 38–40, agents Reader 46, Plain 47, Hub 49, pipeline Brief 48; chat 30.
