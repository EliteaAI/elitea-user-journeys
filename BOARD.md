# Journey board — how to ask for journey work

Journey work is requested as an issue in this repo and done by the **journeys loop** (automation_factory), an
unattended Claude session that drives the `elitea-ng` skills. You create a ticket, move cards, review and merge PRs;
the loop does the rest and reports every step as a comment on the ticket.

- Board: **https://github.com/orgs/EliteaAI/projects/35** (User Journeys)
- New ticket: **https://github.com/EliteaAI/elitea-user-journeys/issues/new/choose**
- Result: rows in [`MAPPING.md`](MAPPING.md) (journey, old app status, NG verdict, bugs)

Two environments, two roles:

| Env | Role |
|---|---|
| **DEV** (dev.elitea.ai, old app) | The source of truth. A new journey is walked, clarified and improved here first, with the skills only — never a spec. |
| **DEMO** (demo.elitea.ai, Elitea NG) | The journey is replicated here with a spec. Every published spec runs here (regression, retest, heal). |

## 1. Board columns and who moves the card

| Column | Meaning | Moved there by |
|---|---|---|
| **Backlog** | New ticket; nothing happens | GitHub (new issue) |
| **Approved** | Go signal: the loop picks it up within 15 min | **You** |
| **In Progress** | The loop is working on it, or a design is between two journey sessions | Loop |
| **Blocked** | A real blocker (env, login, a question, a privacy doubt): the last comment ends with `Waiting on: …` | Loop |
| **Plan Review** | A design plan is posted; approve it on the ticket (`✅ Journeys approved`), then move the card to Approved | Loop |
| **PR Review** | The loop opened PRs; review and merge them. Each PR says `Closes #<ticket>`, so merging it closes the ticket | Loop |
| **Ready** | Result posted in the final comment; no PR to review. Read it, then close the ticket | Loop |
| **Done** | Accepted and closed | **You** (or GitHub, when the ticket is closed by a merged PR) |

The loop never moves a card to **Approved** or **Done**, and never merges a PR. Every session ends with a result
comment and a ⏱️ *Session spend* comment (time, tokens, ≈ money).

### Ready vs Done — when a card goes where

**Ready** = the loop finished and there is **no PR**: the whole result is the final comment. **Done** = a person
accepted the result and the ticket is closed. A card never goes to Done by itself from Ready.

| Ticket | Goes to **Ready** when | Goes to **PR Review** when |
|---|---|---|
| Design | never (a design always ends with a PR) | the last journey is published |
| Regression | *Publish the results* = `no` (run and report only) | publish on: the re-run PR (and heal PRs) |
| Heal | the verdict is not DRIFT: nothing to heal, no PR | DRIFT repaired: heal PR + re-run PR |
| Bugs — file | the bug is filed (or linked to a duplicate) | never |
| Bugs — sync | never | the `bugs/` snapshot PR |

**Move to Done:**
- **From Ready** — read the final comment, act on it if needed (e.g. a FAIL without a bug: file one with a Bugs
  ticket; DRIFT with repair off: open a Heal ticket), then **close the issue** and move the card to **Done**.
- **From PR Review** — merge every PR of the ticket. The PRs say `Closes #<ticket>`, so the first merge closes the
  ticket; merge the others too (a heal PR and its re-run PR come in pairs). Move the card to **Done** if the board
  did not move it on close.
- **Not accepted** — close the PR(s) without merging, close the issue as *not planned*, move the card to **Done**.
  To try again instead, comment what to change and drag the card to **Approved**.

Don't close a ticket that is in **In Progress**, **Plan Review** or **Blocked**: it is not finished.

## 2. Create any ticket (the same 4 steps)

1. Open https://github.com/EliteaAI/elitea-user-journeys/issues/new/choose and pick a form (below). The form adds
   its `type:*` label; keep the title prefix it gives (`[Design] `, …) and add a short name.
2. Fill the fields (copy-paste examples below) → **Submit**.
3. In the issue's right sidebar, **Projects** must show *User Journeys*. If not: Projects → ⚙ → *User Journeys*.
4. On the board, drag the card from **Backlog** to **Approved**. Nothing starts before this.

## 3. Design — create and test new journeys

The team flow (`.claude/skills/elitea-ng/e2e-flow.html` §3.1): **plan → you review → one journey per session →
one PR → you merge**.

### Step D1 — create the ticket
Form **Design — new journeys for a feature**. Example (remote MCPs, a new area):

| Field | Value to paste |
|---|---|
| Title | `[Design] mcps: remote MCP end to end` |
| Feature | `mcps` |
| Area | `mcp` |
| Plan by | `functionality (what Scope names)` |
| Journeys wanted | `Any` |
| File NG bugs | `no` |
| Scope | `Remote MCP servers: create one (minimal and all fields, validation on a missing or invalid URL), load and select its tools, test a tool in Test settings, use it from an agent and from a pipeline MCP node, edit it (URL, headers, SSL verify, discard changes) and see the connection status. Leave out local MCPs and admin settings.` |
| Test cases or tickets to cover | `ELITEA-1921, ELITEA-1922, ELITEA-1923, ELITEA-1924 and the rest of automated-full-regression-ui/mcp` |

Field guide:
- **Feature** — the product feature as the docs name it: `agents`, `chat`, `skills`, `pipelines`, `toolkits`,
  `credentials`, `mcps`, `artifacts`, `indexes`, `schedules`, `analytics`, `secrets`, `settings`, `notifications`.
- **Area** — the folder under [`journeys/`](journeys): use an **existing** one for a known feature (`agent`,
  `artifact`, `chat`, `guardrail`, `index`, `pipeline`, `skill`, `toolkit`); a new one only for a new feature.
- **Plan by** — `priority (most critical first)` for "the top critical journeys of the area";
  `functionality` for "journeys of what Scope names" (e.g. file types).
- **Journeys wanted** — `Any` (default) = as many as optimal coverage, sense and readability need (≤ 10, the plan
  says why); or a fixed `1`…`10`. Each journey costs one loop session.
- **File NG bugs** — `yes` files every confirmed NG defect in elitea-ng/elitea-platform (a duplicate is linked,
  not filed again); `no` lists them in the report.

Then drag the card to **Approved**.

### Step D2 — the plan session (≈ 3 min) → card in **Plan Review**
The loop investigates the feature from docs, OneTest cases, automated tests and the old and new code. **It opens no
environment** — no dev walk, no NG run yet. It posts a comment **`## Proposed journeys`**: a table of journeys with
new IDs (`UJ-<AREA>-NNN`), priority, TMS cases and why; what is out of scope; blocking questions, if any.

The card goes to **Plan Review** with `Waiting on: plan review`. **This is by design**: nothing is built until a
person reviews the plan. (Blocked is only for real blockers.)

### Step D3 — review and approve
Read the plan, then comment on the ticket and drag the card from **Plan Review** back to **Approved**.

> [!IMPORTANT]
> **The approval text is exact.** The plan is approved only by a comment whose **first line** is
> **`✅ Journeys approved`**
> - the ✅ is optional; letter case and surrounding spaces are ignored (`Journeys approved`, `journeys approved` work);
> - it must be the first line of a comment posted **after** the plan comment;
> - lines below it in the same comment, and any later comment, are **edits** to the plan;
> - nothing else approves: not "approved", "LGTM", "ok", a 👍 reaction, nor the line placed below other text.

```
✅ Journeys approved
```

```
✅ Journeys approved
Edits:
- UJ-MCP-004: add ELITEA-1947 (delete the remote MCP) as the last step.
- drop UJ-MCP-007 (for a later design).
```

Ask for a new plan instead — a comment **without** the approval line, then drag the card to Approved; the next
session reads it as feedback and posts a revised plan:

```
Please re-plan: merge UJ-MCP-003 into UJ-MCP-001 and add a journey for deleting an MCP.
```

### Step D4 — one journey per session (≈ 15–40 min each) → card stays **In Progress**
For each approved journey, in plan order, one fresh session:
1. **DEV first** — walks the journey on dev.elitea.ai (old app): verifies, clarifies and improves the steps;
   screenshots `old/*.png`; no spec.
2. **Then DEMO** — writes the journey's spec, runs it on demo.elitea.ai, runs a control check before calling a
   defect, gives a verdict (PASS / KNOWN / FAIL), approves the spec's checks.
3. **Bugs** — files confirmed defects when *File NG bugs* = `yes`.
4. **Publish** — adds the journey to **one PR** for the whole ticket (journey page, spec, report, evidence, its
   `MAPPING.md` row with the NG verdict).
5. Comments **`### Journey built: UJ-…`** (verdict, defects, PR link).

The card stays **In Progress** between journeys and the next session starts by itself — no action from you.

### Step D5 — last journey done → card in **PR Review**
The final comment lists every journey with its verdict, the PR, the bugs, and decisions left to you (deviations not
filed, lessons for the skills).

### Step D6 — review and merge the PR (you)
Open the PR linked in the final comment and check:
- every journey has old-app screenshots (the dev walk) and NG evidence;
- the `MAPPING.md` rows: priority, old status, NG verdict, defects;
- **the screenshots — the repo is public**: no person's name or e-mail;
- the journeys are under the right `journeys/<area>/` folder.

Ask for changes in a PR comment (or fix it yourself), then **merge it yourself**. The PR says `Closes #<ticket>`, so
the merge closes the ticket; move the card to **Done** if the board did not do it.

## 4. Regression — re-run published journeys on DEMO

Use it for a regression check, a release, or a **retest after a fix** (e2e-flow §3.3).

### Step R1 — create the ticket
Form **Regression — run journeys**. Examples:

| Field | One journey, retest after a fix | A whole area by priority |
|---|---|---|
| Title | `[Regression] UJ-CHAT-001 retest after fix` | `[Regression] pipeline priority 1` |
| Journeys | `UJ-CHAT-001` | *(empty)* |
| Areas | *(empty)* | `pipeline` |
| Priority | `any` | `1` |
| Reason | `retest after a fix` | `regression` |
| Repair specs after UI drift | `yes` | `yes` |
| File NG bugs | `no` | `no` |
| Publish the results | `yes` | `yes` |
| Notes | `Retest after the fix of elitea-platform#3471` | `Release 2.0.9 regression` |

- **Journeys** wins over Areas/Priority; leave it empty to use the filter. All IDs are in [`MAPPING.md`](MAPPING.md).
- **Reason** goes into each journey's history row.
- **Publish the results** `no` = run and report only, no PR.

Then drag the card to **Approved**.

### Step R2 — the run → card in **PR Review** or **Ready**
Each journey runs once on DEMO. Verdicts: **PASS** · **KNOWN** (a known defect reproduced) · **FAIL** (new defect,
confirmed by a control run) · **DRIFT** (the UI moved; repaired when *Repair specs* = yes) · **ENV** (env down) ·
**LOGIN** · **UNAPPROVED** (a spec's checks changed; needs the area owner).
- PRs opened (re-run publish, heal) → **PR Review**.
- Publish off (run and report only) → **Ready** → read the report, close the ticket → **Done**.
- A long selection that does not fit one session publishes what it finished and stays **In Progress**; the next
  session continues by itself.

### Step R3 — review and merge (you)
Merge the re-run PR (and any heal PR: it may change only locators, routes and waits — never what a journey checks).
The merge closes the ticket (`Closes #<ticket>`) → **Done**.

## 5. Heal — repair one spec after UI drift

| Field | Value to paste |
|---|---|
| Title | `[Heal] UJ-AGENT-008 step 8` |
| Journey | `UJ-AGENT-008` |
| What changed in the UI | `The Save button moved into a menu` *(optional)* |

Drag to **Approved**. The journey runs once on DEMO:
- **DRIFT** → the spec is repaired and re-run → heal PR + re-run PR → **PR Review** → you review and merge.
- Any other verdict → reported, nothing to heal, no PR → **Ready** → read it, close the ticket → **Done**.

## 6. NG bugs — file one, or sync the snapshot

| Field | File a bug from a journey run | Sync the bugs snapshot |
|---|---|---|
| Title | `[Bugs] UJ-SKILL-003 known defect D3` | `[Bugs] sync` |
| Action | `file from a journey run` | `sync the bugs snapshot` |
| Journey | `UJ-SKILL-003` | *(empty)* |
| Notes | *(optional)* | *(optional)* |

- **File** — uses the journey's latest published run as evidence; checks for duplicates first (a duplicate is
  linked, not filed again); files in elitea-ng/elitea-platform → **Ready** → check the
  bug link in the comment, close the ticket → **Done**.
- **Sync** — refreshes `bugs/` and the *Related NG Bugs* column → a small PR → **PR Review** → you merge.

## 7. When a card is Blocked

The last comment ends with **`Waiting on: …`**. Fix what it names, then drag the card back to **Approved** — that is
the only way to restart it.

| Waiting on | What to do |
|---|---|
| `#<n>` with a `question` label | Answer in that issue, then drag the card back |
| `#<n>` with a `bug` label | A problem in this repo (spec harness, files): fix or comment there, then drag back |
| `#<other design>` | Two designs of one area can't run at once; drag back when the other one is in PR Review |
| LOGIN / ENV | The env or the test user is down: check the env, then drag back |
| a privacy finding | Something in a screenshot or text looked personal: check the round, then drag back |
| *3 sessions ended without a published result* | Crashes or gateway errors: read the comments, then drag back |
| a field of the form (e.g. `"Journeys": …`) | Edit the issue body to fix the field, then drag back |

## 8. Cheat sheet

```
Create  → issues/new/choose → form → Submit → card to Approved
Design  → Plan Review (plan) → comment "✅ Journeys approved" → Approved
        → In Progress (one journey per session, "Journey built" comments)
        → PR Review → you merge the PR (closes the ticket) → Done
Regression / Heal / Bugs → Approved → PR Review → merge every PR (closes the ticket) → Done
                         → or Ready (no PR) → read the result → close the ticket → Done
Blocked → do what "Waiting on" says → Approved
```
