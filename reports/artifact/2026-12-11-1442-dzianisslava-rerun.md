# artifact: re-run 2026-12-11-1442 (dzianisslava)

Re-run of the published specs (`specs/artifact/`), published 2026-12-11 14:42 UTC · dzianisslava · rerun. Reason: **regression** · Note: Cloudflare WAF no longer refuses HTML tags and PNGs on demo (2026-12-11); HTML with a script is still refused. a.html still has no rendered mode (D1). Frames are clipped: no sidebar, name, project or other buckets. · Env: demo.elitea.ai 35. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-ARTIFACT-013](../../evidence/artifact/UJ-ARTIFACT-013.md) | An agent reads an image and big files | KNOWN | **KNOWN** | `12111736` | D7, D8 | — | [history](../../history/artifact/UJ-ARTIFACT-013.md) |
| [UJ-ARTIFACT-021](../../evidence/artifact/UJ-ARTIFACT-021.md) | Open every supported kind of file | KNOWN | **KNOWN** | `12111722` | D1, D15, D16, D17, D18, D4 | D7 | [history](../../history/artifact/UJ-ARTIFACT-021.md) |
