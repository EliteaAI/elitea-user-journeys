#!/bin/bash
# api.sh METHOD PATH [JS-object-body] — fetch /api/v2<PATH> inside the logged-in page; prints "<status> <body>".
# The body is a JS object literal, e.g. "{name:'qa5-x', versions:[{name:'base', instructions:'line 1\nRef: X-1'}]}"
# (single-quoted JS strings, \n escapes work; pass it double-quoted to the shell). Fixture setup only — never a verification.
cd "$(dirname "$0")"; if [ -f round.env ]; then . ./round.env; elif [ -f ../round.env ]; then . ../round.env; fi
BASE="${RUN_BASE:-${BASE:-https://demo.elitea.ai}}"; PID="${RUN_PID:-${PID:-}}"; PW_SESSION="${RUN_SESSION:-${PW_SESSION:-demo}}"
[ -n "$PID" ] || { echo "NO_PID: no project id (round.env PID or RUN_PID). Set your own private project; there is no default." >&2; exit 6; }
M=$1; P=$2; B=${3:-}
if [ -n "$B" ]; then BODY=", headers:{'Content-Type':'application/json'}, body: JSON.stringify($B)"; else BODY=""; fi
npx @playwright/cli -s="${PW_SESSION:-demo}" eval "async () => { const r = await fetch('/api/v2$P', {method:'$M'$BODY}); return r.status + ' ' + (await r.text()); }" 2>&1 \
  | sed -n 2p | python3 -c 'import sys,json; s=sys.stdin.read().strip(); print(json.loads(s) if s.startswith("\"") else s)'
