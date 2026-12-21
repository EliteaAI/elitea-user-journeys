# mcps: bug re-check on build 7.16 (2026-12-21)

> Published by bhargavipatel22. Re-run of the MCPs round on https://demo.elitea.ai (`server_version` 7.16, project 20); dev (https://dev.elitea.ai) stays the source of truth. The first round is in [2026-12-15-bhargavipatel22.md](2026-12-15-bhargavipatel22.md).

Journey ids: J1 to J15 are UJ-MCP-001 to UJ-MCP-015 (renumbered on 2026-12-21; the first publish used 008 to 022).

All round bugs were re-run on demo.elitea.ai (`server_version` 7.16, released 2026-12-19) with the specs, plus hand checks. Dev (https://dev.elitea.ai) stays the source of truth. The first walk (2026-12-16) is in the earlier report; this is the current state. Details: `work/retest-7.16/RETEST-NOTES.md`.

| Issue | GitHub now | Checked 2026-12-21 on 7.16 | Result |
|---|---|---|---|
| [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) | open | OAuth login on a GitHub MCP: the token exchange answered 200 in 4.0 s, the MCP showed Connected (J10 14/14) | **Not reproduced.** Developer's questions answered in a comment |
| [#3950](https://github.com/elitea-ng/elitea-platform/issues/3950) (closed) | closed | Empty Remote form: the server answers 400 "the MCP needs a server URL" and creates nothing; the form shows no message and Save stays enabled | **Fixed in part** |
| [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (closed) | closed | Defaults, tooltips, Client Secret and description on a new MCP | **Fixed** |
| [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (closed) | closed | The field exists and saves 240 | **Fixed**, but an MCP created earlier cannot be saved (new bug, see below) |
| [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (closed) | closed | Discard passes (J2); the `available_mcp_tools` shape check (J4) fails | **Fixed in part** |
| [#3954](https://github.com/elitea-ng/elitea-platform/issues/3954) (closed) | closed | Tool list answers 503 (was 500); no DNS-error message for a bad URL | **Closed but reproduced** |
| [#3955](https://github.com/elitea-ng/elitea-platform/issues/3955) (closed) | closed | No Model selector, no results list, no clear button; the run is not in Run history | **Closed but reproduced** |
| [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (closed) | closed | No Local option in the Types filter; the J6 badge check fails | **Closed but reproduced** |
| [#3957](https://github.com/elitea-ng/elitea-platform/issues/3957) (closed) | closed | A pinned MCP is first | **Fixed** |
| [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (closed) | closed | Redirect and the created, moved and removed messages work; no "successfully deleted" message, no "Create folder" in the move menu | **Fixed in part** |
| [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (closed) | closed | OAuth MCP shows Log in when logged out (J9, J13); no Log in on a no-auth MCP card (J8) or on the J11 agent row | **Fixed in part** |
| [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) | open | Re-run on Claude Haiku 5.5: case A and case C show the card; case B (nested) still "Delegation refused", by design per the developer | **Mostly fixed.** Answered in a comment |
| [#3961](https://github.com/elitea-ng/elitea-platform/issues/3961) (closed) | closed | Pipeline MCP node says "server is disconnected" for the no-auth Context7 MCP | **Closed but reproduced** |
| [#4018](https://github.com/elitea-ng/elitea-platform/issues/4018) (closed) | closed (not planned) | Local stdio MCP is desktop-only; not re-tested | **Closed by design** |
| [#4084](https://github.com/elitea-ng/elitea-platform/issues/4084) (open) | open | The internal MCP still lists 8 tools (3 builder tools missing); `put_elitea_core_version` has no `tools` | **Reproduced** |
| [#4088](https://github.com/elitea-ng/elitea-platform/issues/4088) (closed) | closed | A typed header token is stored as a vault reference; Load Tools loads 17 tools after create, reload and edit | **Fixed** |
| [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) | closed | Pipeline MCP node INPUT MAPPING is still empty in J12 (closed as "fixed in 7.13") | **Closed but reproduced** |

Not re-checked: [#2126](https://github.com/elitea-ng/elitea-platform/issues/2126) (closed) and [#902](https://github.com/elitea-ng/elitea-platform/issues/902) (closed) (related issues from the first walk).

New on 7.16: [#4236](https://github.com/elitea-ng/elitea-platform/issues/4236) (open) (P1). An MCP created before the "Max Tool Description Length" field existed shows it empty and "Field is required", and Save sends nothing, so old MCPs cannot be edited (journey UJ-MCP-003).

Spec runs on 7.16: J10 passes (14/14). J1, J5, J8, J9, J13, J14, J15 are KNOWN. J2, J3, J4, J6, J7, J11, J12 fail. J3's failures come from the new bug above; J2's headers check fails because the value is now a vault reference. J6 was disturbed by a manual click and was not re-run cleanly.
