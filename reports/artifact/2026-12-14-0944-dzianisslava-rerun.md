# artifact: re-run 2026-12-14-0944 (dzianisslava)

Re-run of the published specs (`specs/artifact/`), published 2026-12-14 09:44 UTC · dzianisslava · rerun. Reason: **regression** · Note: Cloudflare WAF no longer refuses HTML tags, PNGs or <script> bodies on demo (2026-12-14): uploads of such files return 201. a.html still has no rendered mode (D1). D2 (HTML save fails) not reproduced. Frames and videos are painted over: no sidebar, name, project or other buckets. · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-ARTIFACT-006](../../evidence/artifact/UJ-ARTIFACT-006.md) | Run an HTML mini-app from a bucket safely | KNOWN | **KNOWN** | `12141200` | D1 | D2 | [history](../../history/artifact/UJ-ARTIFACT-006.md) |
| [UJ-ARTIFACT-021](../../evidence/artifact/UJ-ARTIFACT-021.md) | Open every supported kind of file | KNOWN | **KNOWN** | `12141210` | D1, D15, D16, D17, D18, D4 | D7 | [history](../../history/artifact/UJ-ARTIFACT-021.md) |
