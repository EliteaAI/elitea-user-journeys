#!/bin/bash
# UJ-TOOLKIT-006.sh — run UJ-TOOLKIT-006 (sensitive writes) with its external fixtures, published layout
# (elitea-user-journeys specs/toolkit/). Put it next to run.sh and run:
#   ENV_FILE=/path/to/your.env RUN_PID=<your project id> ./UJ-TOOLKIT-006.sh
# Why a wrapper: the app's Test route runs read-only tools only, so the GitHub file and the two Confluence pages the
# journey changes are made here, straight on GitHub / Confluence, then checked and removed.
# ENV_FILE needs: GITHUB_TOKEN, GITHUB_REPO (owner/repo, branch main), JIRA_BASE_URL (https://<site>.atlassian.net),
#   JIRA_USERNAME, JIRA_API_KEY (an Atlassian API key also works for Confluence on the same site). Values are never printed.
# The project (RUN_PID) needs: a project secret with the GitHub token (CRED_SECRET), a Confluence credential (CONF_CRED),
#   and the env's Guardrails policy listing confluence.delete_page, github.delete_file, artifact.delete_file as sensitive.
# Optional: CONF_SPACE (default SD), CRED_SECRET (default qa5_tk_github_token), CONF_CRED (default qa5-tk-conf-cred).
# Known (2026-12-22): Atlassian Cloud answers 410 Gone on the v1 page-by-id endpoint (/wiki/rest/api/content/{id}),
#   which the Confluence toolkit's read_page_by_id / update_page_by_id / delete_page still use — EliteaAI/elitea_issues#8022.
#   Then step 0 fails on the page read; that is the defect, not this wrapper. The wrapper itself checks and cleans up via v2.
cd "$(dirname "$0")"; [ -f round.env ] && . ./round.env
[ -n "$ENV_FILE" ] && [ -f "$ENV_FILE" ] || { echo "set ENV_FILE=/path/to/.env (see header)"; exit 2; }
get() { grep -E "^$1=" "$ENV_FILE" | head -1 | cut -d= -f2- | tr -d '\r"'; }
GT=$(get GITHUB_TOKEN); GR=$(get GITHUB_REPO); W="$(get JIRA_BASE_URL)"; W="${W%/}/wiki"; AU="$(get JIRA_USERNAME):$(get JIRA_API_KEY)"
for v in GT GR AU; do [ -n "${!v}" ] || { echo "missing value in ENV_FILE ($v)"; exit 2; }; done
SPACE="${CONF_SPACE:-SD}"; S=$(date +%m%d%H%M); GH_FILE="qa5-tk/j6-$S.md"; M1="QA5-TK-6-$S-v1"
py() { python3 -c "import sys,json;d=json.load(sys.stdin);print($1)" 2>/dev/null; }

GH_PUT_CODE=$(curl -s -o /tmp/uj-gh-put-body.json -w '%{http_code}' -H "Authorization: Bearer $GT" -X PUT \
  "https://api.github.com/repos/$GR/contents/$GH_FILE" \
  -d "{\"message\":\"qa5 J6 fixture\",\"content\":\"$(printf '# QA5 J6\nMarker: %s\n' "$M1" | base64 -w0)\",\"branch\":\"main\"}")
echo "fixture github file: $GH_PUT_CODE"
[ "$GH_PUT_CODE" != 201 ] && [ "$GH_PUT_CODE" != 200 ] && { echo "github put non-2xx body:"; cat /tmp/uj-gh-put-body.json; echo; }
# pages via v2 (v1 create may also be gone on newer sites); v2 needs the numeric space id
SID=$(curl -s -u "$AU" "$W/api/v2/spaces?keys=$SPACE" | py "d['results'][0]['id']")
[ -n "$SID" ] || { echo "Confluence space $SPACE not found or no access"; exit 3; }
page() { curl -s -u "$AU" -H 'Content-Type: application/json' -X POST "$W/api/v2/pages" \
  -d "{\"spaceId\":\"$SID\",\"status\":\"current\",\"title\":\"$1\",\"body\":{\"representation\":\"storage\",\"value\":\"<p>$2</p>\"}}" | py "d.get('id','')"; }
P_UPD=$(page "qa5-tk-j6-upd-$S" "Marker: $M1"); P_DEL=$(page "qa5-tk-j6-del-$S" "Delete me $M1")
echo "fixture pages: $P_UPD $P_DEL"
[ -n "$P_UPD" ] && [ -n "$P_DEL" ] || { echo "fixture pages failed"; exit 3; }

VARS="REPO:'$GR', CRED_SECRET:'${CRED_SECRET:-qa5_tk_github_token}', CONF_CRED:'${CONF_CRED:-qa5-tk-conf-cred}', CONF_SPACE:'$SPACE'"
RUN_VARS="${SPEC_VARS:+$SPEC_VARS, }$VARS, GH_FILE:'$GH_FILE', M1:'$M1', P_UPD:'$P_UPD', P_DEL:'$P_DEL'" ./run.sh UJ-TOOLKIT-006; rc=$?

# journey checks outside the browser
# v2 keeps a deleted page in the trash: GET answers 200 with status "trashed" (or 404 once purged)
PST=$(curl -s -u "$AU" "$W/api/v2/pages/$P_DEL" | py "d.get('status') or d.get('errors',[{}])[0].get('status','?')")
echo "check: Confluence page $P_DEL after the authorized delete_page → status ${PST:-gone} (trashed/404 = deleted, current = kept)"
echo "check: GitHub file $GH_FILE after the blocked delete_file → HTTP $(curl -s -o /dev/null -w '%{http_code}' -H "Authorization: Bearer $GT" "https://api.github.com/repos/$GR/contents/$GH_FILE?ref=main") (200 = kept)"
# cleanup (404 is fine: the journey may have deleted them)
# sha retry: the fixture file must be visible via GET before we can delete it; capture the body on any non-2xx
SHA=""
for i in 1 2 3; do
  SHA=$(curl -s -H "Authorization: Bearer $GT" "https://api.github.com/repos/$GR/contents/$GH_FILE?ref=main" | py "d.get('sha','')")
  [ -n "$SHA" ] && break
  sleep 1
done
CLEAN_CODE=$(curl -s -o /tmp/uj-gh-del-body.json -w '%{http_code}' -H "Authorization: Bearer $GT" -X DELETE \
  "https://api.github.com/repos/$GR/contents/$GH_FILE" -d "{\"message\":\"qa5 J6 cleanup\",\"sha\":\"$SHA\",\"branch\":\"main\"}")
echo "cleanup github file: $CLEAN_CODE"
[ "$CLEAN_CODE" != 200 ] && { echo "github delete non-2xx body:"; cat /tmp/uj-gh-del-body.json; echo; }
for p in $P_UPD $P_DEL; do echo "cleanup page $p: $(curl -s -o /dev/null -w '%{http_code}' -u "$AU" -X DELETE "$W/api/v2/pages/$p")"; done
exit $rc
