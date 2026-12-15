#!/bin/bash
# envcheck.sh — is the browser session open, on the new app, logged in, and is the API answering?
# One try + 2 retries 20 s apart. Exit 0 = OK, 4 = needs login (ask the user), 3 = env down (STOP, tell the user),
# 5 = no browser session (open one: ./pw open <BASE> --persistent --headed, then ask the user to log in).
cd "$(dirname "$0")"; if [ -f round.env ]; then . ./round.env; elif [ -f ../round.env ]; then . ../round.env; fi
BASE="${RUN_BASE:-${BASE:-https://demo.elitea.ai}}"; PID="${RUN_PID:-${PID:-}}"; PW_SESSION="${RUN_SESSION:-${PW_SESSION:-demo}}"
[ -n "$PID" ] || { echo "NO_PID: no project id (round.env PID or RUN_PID). Set your own private project; there is no default."; exit 6; }
if ! npx @playwright/cli list 2>/dev/null | grep -q "^- ${PW_SESSION:-demo}:"; then
  echo "NO_SESSION: playwright-cli session '${PW_SESSION:-demo}' is not open"
  echo "run: ./pw open $BASE/app/ --persistent --headed   then ask the user to log in"; exit 5
fi
for try in 1 2 3; do
  URL=$(./pw eval "location.href" 2>&1 | sed -n 2p | tr -d '"')
  case "$URL" in
    *login*|*auth*|*keycloak*|*signin*) echo "NEEDS_LOGIN: page is $URL — ask the user to log in in the headed browser"; exit 4 ;;
    "$BASE"*) ;;
    *) ./pw goto "$BASE/app/" >/dev/null 2>&1 ;;   # not "/app": that is a 404
  esac
  R=$(./api.sh GET "/elitea_core/applications/prompt_lib/$PID?limit=1" 2>&1 | cut -c1-120); R="${R#\"}"   # older api.sh quotes it
  case "${R%% *}" in
    200) echo "OK: $BASE project $PID, session ${PW_SESSION:-demo}"; exit 0 ;;
    401|403) echo "NEEDS_LOGIN: API answered ${R%% *} — ask the user to log in (or check project $PID access)"; exit 4 ;;
  esac
  echo "try $try: $R"; [ $try -lt 3 ] && sleep 20
done
echo "ENV_DOWN: $BASE did not answer after 3 tries (last: $R) — STOP and ask the user to check environment health"; exit 3
