#!/bin/bash
# Repro runner for the journey specs of one round (new app). One spec = one journey = one playwright-cli run-code call,
# recorded as one video, with a screenshot per step and a JSON result. Output is compact (✔/✘ lines).
#   ./run.sh check              syntax-check every spec (no browser)
#   ./run.sh 1 3                run specs/j1-*.js and specs/j3-*.js → evidence/jN-<VERDICT>.webm, jN-<step>.png, jN.json
#   ./run.sh UJ-SKILL-001       published layout (elitea-user-journeys specs/<area>/): journeys/<ID>-*.js → evidence/<ID>…
# Layouts: round folder = specs/jN-*.js, specs/ctrl-*.js, specs/lib/, tools next to run.sh;
#          published     = journeys/<ID>-*.js, controls/ctrl-*.js, harness/lib/, tools in harness/ (detected by journeys/).
#   ./run.sh diag <name>        run specs/diag-<name>.js (published: controls/diag-<name>.js) without video →
#                               notes/diag-<name>.json (locator hunting, heal-journey-spec H2; not a retry)
#   ./run.sh list               specs with their last verdict
#   ./run.sh heal-dump N <step> [scope]   replay spec N up to <step>, dump that screen → notes/heal-<label>-<step>.json
#                               (heal-journey-spec H2: candidates for a moved control; no video, no evidence, not a retry)
#   ./run.sh approve N…         save the checks of spec N as approved (the AREA OWNER's call) → <specs>/.baseline/<label>.json
#   ./run.sh guard N            compare spec N with its approved checks (exit 1 + diff = UNAPPROVED; 2 = no baseline)
#   ./run.sh export <dir>       copy the portable repro bundle to <dir>/<feature>/ (specs, runner, journeys, report, evidence)
# Exit 7 = another run.sh holds the same browser session (parallel sessions: give each its own RUN_SESSION).
# Target env: round.env (BASE, PID, PW_SESSION); override per run with RUN_BASE / RUN_PID / RUN_SESSION, e.g.
#   RUN_BASE=https://stage.example RUN_PID=7 RUN_SESSION=stage ./run.sh 2   (that session must be logged in there).
# Verdicts: PASS · KNOWN (only checks tagged with a known defect failed: the defect still reproduces) · DRIFT (a step
# could not find its control/page before any of its checks ran: heal it, references/repair-rules.md) · FAIL · ENV
# (outage: stop) · LOGIN (ask the user to log in) · UNAPPROVED (the spec's checks differ from the approved baseline:
# not run; the area owner reviews, then ./run.sh approve N). Earlier attempts move to evidence/attempts/.
# Retry cap, in plain words: each spec gets 1 run + 2 retries; after 3 FAILs run.sh stops running it, and only the
# user (never the session) can lift that cap by saying FORCE=1. Every FAIL counts, whatever its cause. DRIFT repairs
# have their own budget, MAX_HEALS=3 per spec, lifted the same way. Re-running a spec whose current result is PASS
# replaces that PASS as the published result (the old one moves to evidence/attempts/): run.sh says so when it happens.
cd "$(dirname "$0")"
[ -f round.env ] && . ./round.env
if [ -d journeys ]; then SPECS=journeys; CTRL=controls; LIB=harness/lib; TOOLS=harness; else SPECS=specs; CTRL=specs; LIB=specs/lib; TOOLS=.; fi
BASE="${RUN_BASE:-${BASE:-https://demo.elitea.ai}}"; PID="${RUN_PID:-${PID:-}}"; SES="${RUN_SESSION:-${PW_SESSION:-demo}}"
export RUN_BASE="$BASE" RUN_PID="$PID" RUN_SESSION="$SES"   # envcheck.sh / api.sh / pw honour them too
# Windows: pwd -W gives C:/…; a /c/… path makes the browser write screenshots to C:\c\… (run had video + JSON, no PNGs)
OUT="$(pwd -W 2>/dev/null || pwd)"; MAX_FAILS=3; MAX_HEALS=3; TMP="${TMPDIR:-/tmp}/elitea-ng-run-$$"
RUN_VARS="${RUN_VARS:-${SPEC_VARS:-}}"   # optional JS object body for specs (ENV.VARS), e.g. SPEC_VARS="REPO:'o/r'" in round.env — never secrets
shopt -s nullglob; export PYTHONIOENCODING=utf-8 PYTHONUTF8=1   # Windows: console and open() default to cp1252
mkdir -p evidence/attempts notes "$TMP"; trap 'rm -rf "$TMP"' EXIT
P() { npx @playwright/cli -s="$SES" "$@"; }
lock_session() {   # one spec run per browser session at a time: a second run.sh on the same session would share its page
  local f="${TMPDIR:-/tmp}/elitea-ng-session-$SES.pid" o
  if [ -f "$f" ] && o=$(cat "$f") && [ "$o" != $$ ] && kill -0 "$o" 2>/dev/null; then
    echo "BUSY: browser session '$SES' is used by another run.sh (pid $o). Wait for it, or give this session its own"
    echo "  RUN_SESSION=<name> (and RUN_OLD_SESSION for the old app), opened and logged in once."; exit 7
  fi
  echo $$ > "$f"; trap 'rm -rf "$TMP"; rm -f "'"$f"'"' EXIT; }
VERDICT="$TOOLS/verdict.py"; [ -f "$VERDICT" ] || VERDICT="$(dirname "$0")/verdict.py"
BASELINE="$(dirname "$SPECS")/.baseline"; [ "$SPECS" = specs ] && BASELINE=specs/.baseline   # approved check fingerprints
spec_of() {   # N → specs/jN-*.js · <ID> → journeys/<ID>-*.js · ctrl-<x> → <controls>/ctrl-<x>.js
  case "$1" in ctrl-*) [ -f "$CTRL/$1.js" ] && echo "$CTRL/$1.js"; return ;; esac
  local f; if [[ "$1" =~ ^[0-9]+$ ]]; then f=("$SPECS"/j"$1"-*.js); else f=("$SPECS"/"$1"-*.js); fi
  [ ${#f[@]} -eq 1 ] && echo "${f[0]}"; }
label_of() { case "$1" in ctrl-*|UJ-*) echo "$1" ;; *) echo "j$1" ;; esac; }   # evidence/<label>.json, <label>-<step>.png

build() {  # build <spec> <label> <out.js> [upto-step] [scope]   (upto = heal-dump: stop before that step)
  { echo 'async page => {'
    echo "const ENV = { BASE: '$BASE', PID: '$PID', J: '$2', OUT: '$OUT', RUN: '$(date +%m%d%H%M)', VARS: { ${RUN_VARS:-} }${4:+, UPTO: $4, SCOPE: '${5:-body}'} };"
    cat "$LIB/_helpers.js" "$LIB/_ng.js"
    echo 'try {'; cat "$1"; echo; echo 'return finish();'; echo '} catch (e) { return crash(e); }'
    echo '}'; } > "$3"
}
syntax() { { echo '('; cat "$1"; echo ');'; } > "$1.chk.js"; node --check "$1.chk.js" 2>&1 | head -8; local rc=${PIPESTATUS[0]}; rm -f "$1.chk.js"; return $rc; }

summarize() {  # summarize <raw-output> <json-out> <label> → verdict lines; the verdict alone on the last line
  python3 "$VERDICT" summarize "$@"
}

case "$1" in
  check) rc=0; S=("$SPECS"/*.js); [ "$SPECS" = specs ] && S=(specs/j*.js)
         for f in "${S[@]}" "$CTRL"/ctrl-*.js specs/diag-*.js "$CTRL"/diag-*.js; do build "$f" jX "$TMP/chk.js"; syntax "$TMP/chk.js" || { echo "✘ $f"; rc=1; }; done
         [ $rc -eq 0 ] && echo "syntax OK (${#S[@]} journey specs)"; exit $rc ;;
  list)  S=("$SPECS"/*.js); [ "$SPECS" = specs ] && S=(specs/j*.js)
         for f in "${S[@]}"; do n=$(basename "$f" .js); if [ "$SPECS" = specs ]; then j=${n%%-*}; else j=$(echo "$n" | grep -oE '^UJ-[A-Z0-9]+-[0-9]+'); fi
           v=$(python3 -c "import json;d=json.load(open('evidence/$j.json'));print(d.get('verdict'),d.get('run',''))" 2>/dev/null || echo "not run")
           echo "$n: $v"; done; exit ;;
  diag)  f="$CTRL/diag-$2.js"; [ "$SPECS" = specs ] && f="specs/diag-$2.js"; [ -f "$f" ] || { echo "no $f"; exit 2; }
         build "$f" "diag-$2" "$TMP/diag.js"; syntax "$TMP/diag.js" || exit 2
         P run-code --filename="$TMP/diag.js" > "$TMP/diag.out" 2>&1
         summarize "$TMP/diag.out" "notes/diag-$2.json" "diag-$2" | sed '$d'
         echo "  full result: notes/diag-$2.json ($(wc -c < notes/diag-$2.json | tr -d ' ') bytes; grep/jq it, don't cat it)"; exit ;;
  export) D="${2:?usage: ./run.sh export <dir>}/${FEATURE:-$(basename "$PWD" | sed 's/-j5$//')}"
         mkdir -p "$D/evidence" "$D/specs/lib"
         cp specs/lib/*.js "$D/specs/lib/"; cp specs/j*.js "$D/specs/"; cp run.sh envcheck.sh api.sh pw "$D/"
         for f in JOURNEYS.md REPORT.md; do [ -f "$f" ] && cp "$f" "$D/"; done
         [ -f specs/README.md ] && cp specs/README.md "$D/README.md"
         for f in evidence/j*.webm evidence/j*.png evidence/j*.json evidence/ctrl-*.png; do cp "$f" "$D/evidence/"; done
         { echo "FEATURE=${FEATURE:-}"; echo "BASE=$BASE"; echo "PID=$PID"; echo "PW_SESSION=demo"; } > "$D/round.env"
         echo "exported to $D ($(find "$D" -type f | wc -l | tr -d ' ') files, $(du -sh "$D" | cut -f1)); attempts/ and notes/ stay local"; exit ;;
  heal-dump) f=$(spec_of "$2"); [ -n "$f" ] && [ -n "$3" ] || { echo "usage: ./run.sh heal-dump <N|UJ-ID> <step> [scope-selector]"; exit 2; }
         L=$(label_of "$2"); o="notes/heal-$L-$3.json"
         "$TOOLS/envcheck.sh" | tail -1; rc=${PIPESTATUS[0]}; [ "$rc" -eq 0 ] || exit "$rc"
         build "$f" "heal-$L" "$TMP/heal.js" "$3" "${4:-body}"; syntax "$TMP/heal.js" || exit 2
         P run-code --filename="$TMP/heal.js" > "$TMP/heal.out" 2>&1
         summarize "$TMP/heal.out" "$o" "heal-dump $L before step $3" | sed '$d' | grep -v 'HEAL_STOP'
         python3 -c "import json,sys;d=json.load(open('$o'));h=[c for c in d.get('checks',[]) if c.get('name','').startswith('heal dump')]
print('  dump: '+(str(len(h[0]['observed']))+' controls at '+h[0].get('url','') if h else 'NONE (the spec failed before step $3: read its steps above)'))"
         echo "  full dump: $o (jq -r '.checks[]|select(.info)|.observed[]' $o | grep -i <control>) — no evidence written, not a retry"; exit ;;
  approve) shift; mkdir -p "$BASELINE"; rc=0
         for n in "$@"; do f=$(spec_of "$n"); [ -n "$f" ] || { echo "$(label_of "$n"): no single spec"; rc=1; continue; }
           python3 "$VERDICT" approve "$f" "$BASELINE/$(label_of "$n").json"; done; exit $rc ;;
  guard) f=$(spec_of "$2"); [ -n "$f" ] || { echo "no single spec for $2"; exit 2; }
         python3 "$VERDICT" guard "$f" "$BASELINE/$(label_of "$2").json"; exit ;;
  ""|-h|--help) sed -n 2,17p "$0"; exit ;;
esac

lock_session
"$TOOLS/envcheck.sh" | tail -1; rc=${PIPESTATUS[0]}; [ "$rc" -eq 0 ] || exit "$rc"
strikes=0
for n in "$@"; do
  L=$(label_of "$n"); f=$(spec_of "$n"); [ -n "$f" ] || { echo "$L: no single spec for $n in $SPECS/"; continue; }
  if [ -f "$BASELINE/$L.json" ]; then   # the checks must be the approved ones, whoever edited the spec
    if ! d=$(python3 "$VERDICT" guard "$f" "$BASELINE/$L.json"); then
      echo "$L: UNAPPROVED — the spec's checks differ from $BASELINE/$L.json (not run):"; echo "$d"
      echo "  the area owner reviews the change, then: ./run.sh approve $n"
      python3 -c "import json,sys;json.dump({'spec':'$L','verdict':'UNAPPROVED','diff':sys.argv[1].splitlines()},open('evidence/$L.unapproved.json','w'),indent=1)" "$d"
      continue
    fi
  fi
  # DRIFT budget: the first DRIFT run + MAX_HEALS repair runs. Counted while the spec is still drifting (the last
  # result is DRIFT); once a repaired run passes, the chain is over and old DRIFT attempts no longer count.
  heals=(evidence/attempts/$L-try*-DRIFT.json); drifts=${#heals[@]}
  if [ -f "evidence/$L.json" ] && grep -q '"verdict": "DRIFT"' "evidence/$L.json"; then drifts=$((drifts + 1))
  else drifts=0; fi
  if [ $drifts -gt $MAX_HEALS ] && [ -z "$FORCE" ]; then
    echo "$L: REFUSED, still DRIFT after $MAX_HEALS repairs ($drifts drift runs). Verdict BLOCKED (drift): ask the area owner. Heal cap: only the user can lift it by saying FORCE=1."
    continue
  fi
  prev=(evidence/attempts/$L-try*-FAIL.json); fails=${#prev[@]}
  [ -f "evidence/$L.json" ] && grep -q '"verdict": "FAIL"' "evidence/$L.json" && fails=$((fails + 1))
  if [ $fails -ge $MAX_FAILS ] && [ -z "$FORCE" ]; then
    echo "$L: REFUSED, already failed $fails times. Retry cap: each spec gets 1 run + 2 retries; after 3 failures run.sh stops it, and only the user can lift the cap by saying FORCE=1."
    echo "  Do not set FORCE yourself: record the case as 'NOT RUN: retry cap reached' with the last error, go on, and ask the user."
    continue
  fi
  if [ -n "$FORCE" ] && [ $fails -ge $MAX_FAILS ]; then echo "$L: FORCE=1 set: run $((fails + 1)) beyond the cap (the user's call)"
  else echo "$L: run $((fails + 1)) of $MAX_FAILS · retries left after this run: $((MAX_FAILS - fails - 1))"; fi
  was=""; [ -f "evidence/$L.json" ] && was=$(python3 -c "import json;d=json.load(open('evidence/$L.json'));print(d.get('run','?') if d.get('verdict')=='PASS' else '')" 2>/dev/null)
  if [ -f "evidence/$L.json" ]; then   # archive the previous attempt: json, video, step screenshots
    tries=(evidence/attempts/$L-try*.json); k=$(( ${#tries[@]} + 1 ))
    v=$(python3 -c "import json;print(json.load(open('evidence/$L.json')).get('verdict','X'))" 2>/dev/null); v=${v//\?/}
    A="evidence/attempts/$L-try$k-$v"; mkdir -p "$A"
    mv "evidence/$L.json" "$A.json"
    for w in evidence/$L-*.webm; do mv "$w" "$A.webm"; done
    for p in evidence/$L-*.png; do mv "$p" "$A/"; done
  fi
  build "$f" "$L" "$TMP/run-$n.js"; syntax "$TMP/run-$n.js" || { echo "$L: syntax error (not run)"; continue; }
  P video-start "evidence/$L.webm" --size=1440x900 --cursor > /dev/null 2>&1
  P run-code --filename="$TMP/run-$n.js" > "$TMP/out-$n.txt" 2>&1
  P video-stop > /dev/null 2>&1
  summarize "$TMP/out-$n.txt" "evidence/$L.json" "$L $(basename "$f" .js)" > "$TMP/sum-$n.txt"
  sed '$d' "$TMP/sum-$n.txt"; verdict=$(tail -1 "$TMP/sum-$n.txt")
  if [ "$verdict" = "ENV?" ]; then   # failed with 5xx responses: the env is either down (ENV) or answered 500s (FAIL)
    "$TOOLS/envcheck.sh" > /dev/null && verdict=FAIL || verdict=ENV
    python3 -c "import json;p='evidence/$L.json';d=json.load(open(p));d['verdict']='$verdict';json.dump(d,open(p,'w'),indent=1,ensure_ascii=False)"
    echo "$L: 5xx responses during the spec, env probe says → $verdict"
  fi
  [ -f "evidence/$L.webm" ] && mv "evidence/$L.webm" "evidence/$L-$verdict.webm"
  echo "  video: evidence/$L-$verdict.webm · result: evidence/$L.json"
  if [ -n "$was" ]; then
    k="$A.json"   # the archive written above for this run
    if [ "$verdict" = PASS ]; then echo "  note: this PASS replaced the earlier PASS (run $was, kept in $k)"
    else echo "  NOTE: this $verdict run REPLACED a PASS (run $was) as the published result. The PASS is kept in $k; say so in the reply."; fi
  fi
  if [ "$verdict" = LOGIN ]; then echo "LOGIN: the session is logged out. STOP: ask the user to log in to $BASE, then re-run."; exit 4; fi
  if [ "$verdict" = ENV ]; then
    strikes=$((strikes + 1))
    "$TOOLS/envcheck.sh" | tail -1; rc=${PIPESTATUS[0]}
    if [ "$rc" -ne 0 ] || [ $strikes -ge 2 ]; then
      echo "ENV DOWN / unstable ($strikes env strikes). STOP: ask the user to check $BASE health."; exit 3
    fi
  fi
done
