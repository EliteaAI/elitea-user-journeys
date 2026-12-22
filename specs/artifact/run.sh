#!/bin/bash
# Repro runner for the journey specs of one round (new app). One spec = one journey = one playwright-cli run-code call,
# recorded as one video, with a screenshot per step and a JSON result. Output is compact (✔/✘ lines).
#   ./run.sh check              syntax-check every spec (no browser)
#   ./run.sh 1 3                run specs/j1-*.js and specs/j3-*.js → evidence/jN-<VERDICT>.webm, jN-<step>.png, jN.json
#   ./run.sh UJ-SKILL-001       published layout (elitea-user-journeys specs/<area>/): journeys/<ID>-*.js → evidence/<ID>…
# Layouts: round folder = specs/jN-*.js, specs/ctrl-*.js, specs/lib/, tools next to run.sh;
#          published     = journeys/<ID>-*.js, controls/ctrl-*.js, harness/lib/, tools in harness/ (detected by journeys/).
#   ./run.sh diag <name>        run specs/diag-<name>.js without video → notes/diag-<name>.json (locator hunting; not a retry)
#   ./run.sh list               specs with their last verdict
#   ./run.sh export <dir>       copy the portable repro bundle to <dir>/<feature>/ (specs, runner, journeys, report, evidence)
# Target env: round.env (BASE, PID, PW_SESSION); override per run with RUN_BASE / RUN_PID / RUN_SESSION, e.g.
#   RUN_BASE=https://stage.example RUN_PID=7 RUN_SESSION=stage ./run.sh 2   (that session must be logged in there).
# Verdicts: PASS · KNOWN (only checks tagged with a known defect failed: the defect still reproduces) · FAIL · ENV
# (outage: stop) · LOGIN (ask the user to log in). Earlier attempts move to evidence/attempts/. A spec that FAILed
# 3 times (1 run + 2 retries) is refused unless FORCE=1 (the user's call).
cd "$(dirname "$0")"
[ -f round.env ] && . ./round.env
if [ -d journeys ]; then SPECS=journeys; CTRL=controls; LIB=harness/lib; TOOLS=harness; else SPECS=specs; CTRL=specs; LIB=specs/lib; TOOLS=.; fi
BASE="${RUN_BASE:-${BASE:-https://demo.elitea.ai}}"; PID="${RUN_PID:-${PID:-15}}"; SES="${RUN_SESSION:-${PW_SESSION:-demo}}"
export RUN_BASE="$BASE" RUN_PID="$PID" RUN_SESSION="$SES"   # envcheck.sh / api.sh / pw honour them too
OUT="$(pwd -W 2>/dev/null || pwd)"; MAX_FAILS=3; TMP="${TMPDIR:-/tmp}/elitea-ng-run-$$"
shopt -s nullglob
mkdir -p evidence/attempts notes "$TMP"; trap 'rm -rf "$TMP"' EXIT
P() { npx @playwright/cli -s="$SES" "$@"; }
spec_of() {   # N → specs/jN-*.js · <ID> → journeys/<ID>-*.js · ctrl-<x> → <controls>/ctrl-<x>.js
  case "$1" in ctrl-*) [ -f "$CTRL/$1.js" ] && echo "$CTRL/$1.js"; return ;; esac
  local f; if [[ "$1" =~ ^[0-9]+$ ]]; then f=("$SPECS"/j"$1"-*.js); else f=("$SPECS"/"$1"-*.js); fi
  [ ${#f[@]} -eq 1 ] && echo "${f[0]}"; }
label_of() { case "$1" in ctrl-*|UJ-*) echo "$1" ;; *) echo "j$1" ;; esac; }   # evidence/<label>.json, <label>-<step>.png

build() {  # build <spec> <label> <out.js>
  { echo 'async page => {'
    echo "const ENV = { BASE: '$BASE', PID: '$PID', J: '$2', OUT: '$OUT', RUN: '$(date +%m%d%H%M)', CONF: { CRED: '${RUN_CONF_CRED:-qa5-kb-epam}', PAGE: '${RUN_CONF_PAGE:-}', SPACE: '${RUN_CONF_SPACE:-}' } };"
    cat "$LIB/_helpers.js" "$LIB/_ng.js"
    echo 'try {'; cat "$1"; echo; echo 'return finish();'; echo '} catch (e) { return crash(e); }'
    echo '}'; } > "$3"
}
syntax() { { echo '('; cat "$1"; echo ');'; } > "$1.chk.js"; node --check "$1.chk.js" 2>&1 | head -8; local rc=${PIPESTATUS[0]}; rm -f "$1.chk.js"; return $rc; }

summarize() {  # summarize <raw-output> <json-out> <label> → verdict lines; the verdict alone on the last line
  python3 - "$@" <<'PY'
import json, re, sys
raw_f, out_f, label = sys.argv[1:4]
raw = open(raw_f).read()
m = re.search(r'### Result\n(".*")\n', raw)
try:
    res = json.loads(json.loads(m.group(1))) if m else None
except Exception:
    res = None
if not isinstance(res, dict):
    res = {"ok": False, "error": raw[-3000:]}
OUTAGE = r'ENV_OUTAGE|net::ERR_|ECONNREFUSED|ECONNRESET|socket hang up|Bad Gateway|[Mm]aintenance|browser has been closed|Target page, context or browser|Session .* not found|is not open'
err = res.get("error", "")
bad = [c for c in res.get("checks", []) if not c.get("ok")]
if err and re.search(r'NEEDS_LOGIN', err): verdict = "LOGIN"
elif err and re.search(OUTAGE, err): verdict = "ENV"
elif res.get("ok"): verdict = "PASS"
elif bad and not err and all(c.get("defect") for c in bad): verdict = "KNOWN"
elif res.get("env_suspect"): verdict = "ENV?"
else: verdict = "FAIL"
res["verdict"] = verdict
json.dump(res, open(out_f, "w"), indent=1, ensure_ascii=False)
print(f"{label}: {verdict}" + (f"  run {res.get('run')} on {res.get('base','')} project {res.get('project','')}" if res.get('run') else ""))
for s in res.get("steps", []):
    mine = [c for c in res.get("checks", []) if c.get("step") == s["n"]]
    print(f"  {'✔' if s['ok'] else '✘'} {s['n']}. {s['title']}  ({s.get('shot','')}, {round(s.get('ms',0)/1000)} s)")
    for c in mine:
        if c.get("info"): print(f"      ℹ {c['name']}  → " + json.dumps(c.get("observed"), ensure_ascii=False)[:160]); continue
        tag = f" [{c['defect']}]" if c.get("defect") else ""
        tail = "" if c["ok"] else "  → " + json.dumps(c.get("observed"), ensure_ascii=False)[:300]
        print(f"      {'✔' if c['ok'] else '✘'} {c['name']}{tag}{tail}")
    if s.get("error"): print(f"      error: {s['error'][:300]}")
for c in res.get("checks", []):
    if c.get("step") is None: print(f"  {'✔' if c['ok'] else '✘'} {c['name']}  → " + json.dumps(c.get("observed"), ensure_ascii=False)[:300])
for d, st in (res.get("defects") or {}).items(): print(f"  known {d}: {st}")
for k in ("server_errors", "page_errors"):
    if res.get(k): print(f"  ! {k}: " + json.dumps(res[k], ensure_ascii=False)[:400])
if err and not res.get("steps"):
    lines = [l for l in err.splitlines() if l.strip() and "coreBundle" not in l and "node_modules" not in l]
    print("  error: " + "\n    ".join(lines[:4])[:600])
print(verdict)
PY
}

case "$1" in
  check) rc=0; S=("$SPECS"/*.js); [ "$SPECS" = specs ] && S=(specs/j*.js)
         for f in "${S[@]}" "$CTRL"/ctrl-*.js specs/diag-*.js; do build "$f" jX "$TMP/chk.js"; syntax "$TMP/chk.js" || { echo "✘ $f"; rc=1; }; done
         [ $rc -eq 0 ] && echo "syntax OK (${#S[@]} journey specs)"; exit $rc ;;
  list)  S=("$SPECS"/*.js); [ "$SPECS" = specs ] && S=(specs/j*.js)
         for f in "${S[@]}"; do n=$(basename "$f" .js); if [ "$SPECS" = specs ]; then j=${n%%-*}; else j=$(echo "$n" | grep -oE '^UJ-[A-Z0-9]+-[0-9]+'); fi
           v=$(python3 -c "import json;d=json.load(open('evidence/$j.json'));print(d.get('verdict'),d.get('run',''))" 2>/dev/null || echo "not run")
           echo "$n: $v"; done; exit ;;
  diag)  f="specs/diag-$2.js"; [ -f "$f" ] || { echo "no $f"; exit 2; }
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
  ""|-h|--help) sed -n 2,12p "$0"; exit ;;
esac

"$TOOLS/envcheck.sh" | tail -1; rc=${PIPESTATUS[0]}; [ "$rc" -eq 0 ] || exit "$rc"
strikes=0
for n in "$@"; do
  L=$(label_of "$n"); f=$(spec_of "$n"); [ -n "$f" ] || { echo "$L: no single spec for $n in $SPECS/"; continue; }
  prev=(evidence/attempts/$L-try*-FAIL.json); fails=${#prev[@]}
  [ -f "evidence/$L.json" ] && grep -q '"verdict": "FAIL"' "evidence/$L.json" && fails=$((fails + 1))
  if [ $fails -ge $MAX_FAILS ] && [ -z "$FORCE" ]; then
    echo "$L: REFUSED, already failed $fails times (1 run + 2 retries). Decide FAIL/BLOCKED from the evidence; only the user can allow FORCE=1."
    continue
  fi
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
  if [ "$verdict" = LOGIN ]; then echo "LOGIN: the session is logged out. STOP: ask the user to log in to $BASE, then re-run."; exit 4; fi
  if [ "$verdict" = ENV ]; then
    strikes=$((strikes + 1))
    "$TOOLS/envcheck.sh" | tail -1; rc=${PIPESTATUS[0]}
    if [ "$rc" -ne 0 ] || [ $strikes -ge 2 ]; then
      echo "ENV DOWN / unstable ($strikes env strikes). STOP: ask the user to check $BASE health."; exit 3
    fi
  fi
done
