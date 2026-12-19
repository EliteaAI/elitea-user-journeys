#!/usr/bin/env python3
"""Verdicts, check fingerprints and the heal budget for journey specs (used by run.sh; unit-tested).

  verdict.py summarize <raw-output> <json-out> <label>   → verdict lines, the verdict alone on the last line
  verdict.py fingerprint <spec.js>                         → JSON list of the spec's checks (stdout)
  verdict.py approve <spec.js> <baseline.json>             → write the baseline (the area owner's call)
  verdict.py guard <spec.js> <baseline.json>               → exit 0 same checks · 1 changed (UNAPPROVED, diff on stdout)
                                                             · 2 no baseline yet (first run: nothing to compare)

Verdicts: PASS · KNOWN (only defect-tagged checks failed) · DRIFT (a step could not find its control or page before
any of its checks ran: healable, see references/repair-rules.md) · FAIL · ENV · ENV? · LOGIN · UNAPPROVED (set by
run.sh before running: the checks differ from the approved baseline).
"""
import json
import re
import sys

OUTAGE = (r'ENV_OUTAGE|net::ERR_|ECONNREFUSED|ECONNRESET|socket hang up|Bad Gateway|[Mm]aintenance|'
          r'browser has been closed|Target page, context or browser|Session .* not found|is not open')
# A step error that means "the control or page moved", not "the product answered wrong".
LOCATOR = (r'TimeoutError|Timeout \d+ms exceeded|waiting for (get_?[Bb]y|locator)|strict mode violation|'
           r'resolved to \d+ elements|element is not (visible|attached|enabled)|Element is not attached|'
           r'not ready after \d+ ?ms|no element for loc\(|toBeVisible')
NAV = r'openApp\(|page not ready|net::ERR_ABORTED|404|Not Found'


def error_kind(err: str) -> str:
    """locator | nav | crash — how a thrown step error reads (assertions never throw: expect() records)."""
    if not err:
        return ''
    if re.search(r'openApp\(', err) or re.search(r'\b404\b|Not Found', err):
        return 'nav'
    if re.search(LOCATOR, err):
        return 'locator'
    return 'crash'


def decide(res: dict) -> str:
    """The run verdict from the spec's JSON result."""
    err = res.get('error', '') or ''
    checks, steps = res.get('checks', []), res.get('steps', [])
    bad = [c for c in checks if not c.get('ok') and c.get('name') != 'spec ran to the end (no exception)']
    if err and re.search(r'NEEDS_LOGIN', err):
        return 'LOGIN'
    if err and re.search(OUTAGE, err):
        return 'ENV'
    if res.get('ok'):
        return 'PASS'
    failed = [s for s in steps if not s.get('ok')]
    if failed and res.get('env_suspect'):
        return 'ENV?'
    # DRIFT: the first failing step threw a locator/nav error, no check of that step ran, and every check
    # before it passed. A failed expect() anywhere is never drift.
    if failed:
        s = failed[0]
        kind = s.get('kind') or error_kind(s.get('error', ''))
        own = [c for c in checks if c.get('step') == s['n'] and c.get('name') != 'spec ran to the end (no exception)']
        before_ok = all(c.get('ok') for c in checks if c.get('step') is not None and _num(c['step']) < _num(s['n']))
        if kind in ('locator', 'nav') and not own and before_ok and not bad:
            return 'DRIFT'
    if bad and not err and all(c.get('defect') for c in bad):
        return 'KNOWN'
    if res.get('env_suspect'):
        return 'ENV?'
    return 'FAIL'


def _num(n):
    try:
        return float(str(n).split('-')[0])
    except ValueError:
        return 0.0


# --- check fingerprint -----------------------------------------------------------------------------------------
# A check = one expect(name, condition, observed[, { defect }]) call. The fingerprint keeps its step, name, the
# condition source (whitespace-normalised) and the defect tag. Locators live in the spec's L map / helpers, so a
# locator-only repair leaves every fingerprint unchanged, while any change to what a check asserts does not.
STEP_RE = re.compile(r"\bstep\(\s*([0-9][\w.-]*)\s*,")


def _calls(src: str, fn: str):
    """Yield (offset, [args]) for each top-level-ish call fn(...) in JS source, splitting args on depth-0 commas."""
    for m in re.finditer(r'(?<![\w.])' + fn + r'\(', src):
        i, depth, args, cur, q = m.end(), 1, [], '', None
        while i < len(src) and depth:
            ch = src[i]
            if q:
                cur += ch
                if ch == '\\' and i + 1 < len(src):
                    cur += src[i + 1]; i += 1
                elif ch == q:
                    q = None
            elif ch in '\'"`':
                q = ch; cur += ch
            elif ch in '([{':
                depth += 1; cur += ch
            elif ch in ')]}':
                depth -= 1
                if depth:
                    cur += ch
            elif ch == ',' and depth == 1:
                args.append(cur); cur = ''
            else:
                cur += ch
            i += 1
        args.append(cur)
        yield m.start(), [a.strip() for a in args]


def _norm(s: str) -> str:
    return re.sub(r'\s+', ' ', s).strip()


def fingerprint(src: str):
    steps = [(m.start(), m.group(1)) for m in STEP_RE.finditer(src)]
    out = []
    for at, args in _calls(src, 'expect'):
        if len(args) < 2 or not re.match(r'^[\'"`]', args[0]):
            continue  # not the harness expect(name, ok, …): e.g. a nested helper
        step = next((n for p, n in reversed(steps) if p < at), None)
        opt = args[3] if len(args) > 3 else ''
        d = re.search(r"defect\s*:\s*['\"`]([^'\"`]+)", opt)
        out.append({'step': step, 'name': _norm(args[0][1:-1]), 'cond': _norm(args[1]),
                    'defect': d.group(1) if d else None})
    return out


def compare(base, cur):
    """List of human-readable differences between two fingerprints (empty = same checks)."""
    key = lambda c: (c['step'], c['name'])  # noqa: E731
    b, c = {key(x): x for x in base}, {key(x): x for x in cur}
    diff = []
    for k in b.keys() - c.keys():
        diff.append(f"removed check: step {k[0]} '{k[1]}'")
    for k in c.keys() - b.keys():
        diff.append(f"added check: step {k[0]} '{k[1]}'")
    for k in b.keys() & c.keys():
        if b[k]['cond'] != c[k]['cond']:
            diff.append(f"changed condition: step {k[0]} '{k[1]}': {b[k]['cond']!r} → {c[k]['cond']!r}")
        if b[k]['defect'] != c[k]['defect']:
            diff.append(f"changed defect tag: step {k[0]} '{k[1]}': {b[k]['defect']} → {c[k]['defect']}")
    if len(cur) < len(base):
        diff.append(f"fewer checks than approved: {len(cur)} < {len(base)}")
    return sorted(set(diff))


# --- summary (the former run.sh heredoc) ------------------------------------------------------------------------
def summarize(raw_f, out_f, label):
    raw = open(raw_f).read()
    m = re.search(r'### Result\n(".*")\n', raw)
    try:
        res = json.loads(json.loads(m.group(1))) if m else None
    except Exception:
        res = None
    if not isinstance(res, dict):
        res = {'ok': False, 'error': raw[-3000:]}
    for s in res.get('steps', []):
        if not s.get('ok') and s.get('error') and not s.get('kind'):
            s['kind'] = error_kind(s['error'])
    verdict = decide(res)
    res['verdict'] = verdict
    json.dump(res, open(out_f, 'w'), indent=1, ensure_ascii=False)
    err = res.get('error', '')
    lines = [f"{label}: {verdict}" + (f"  run {res.get('run')} on {res.get('base', '')} project {res.get('project', '')}"
                                      if res.get('run') else '')]
    for s in res.get('steps', []):
        mine = [c for c in res.get('checks', []) if c.get('step') == s['n']]
        lines.append(f"  {'✔' if s['ok'] else '✘'} {s['n']}. {s['title']}  ({s.get('shot', '')}, {round(s.get('ms', 0) / 1000)} s)")
        for c in mine:
            if c.get('info'):
                lines.append(f"      ℹ {c['name']}  → " + json.dumps(c.get('observed'), ensure_ascii=False)[:160]); continue
            tag = f" [{c['defect']}]" if c.get('defect') else ''
            tail = '' if c['ok'] else '  → ' + json.dumps(c.get('observed'), ensure_ascii=False)[:300]
            lines.append(f"      {'✔' if c['ok'] else '✘'} {c['name']}{tag}{tail}")
        if s.get('error'):
            lines.append(f"      error ({s.get('kind') or 'crash'}): {s['error'][:300]}")
        if s.get('loc'):
            lines.append(f"      locator keys used: {', '.join(s['loc'])}")
    for c in res.get('checks', []):
        if c.get('step') is None:
            lines.append(f"  {'✔' if c['ok'] else '✘'} {c['name']}  → " + json.dumps(c.get('observed'), ensure_ascii=False)[:300])
    for d, st in (res.get('defects') or {}).items():
        lines.append(f"  known {d}: {st}")
    for k in ('server_errors', 'page_errors'):
        if res.get(k):
            lines.append(f"  ! {k}: " + json.dumps(res[k], ensure_ascii=False)[:400])
    if err and not res.get('steps'):
        el = [ln for ln in err.splitlines() if ln.strip() and 'coreBundle' not in ln and 'node_modules' not in ln]
        lines.append('  error: ' + '\n    '.join(el[:4])[:600])
    if verdict == 'DRIFT':
        s = next(s for s in res['steps'] if not s.get('ok'))
        lines.append(f"  DRIFT at step {s['n']}: the control/page moved before any check ran → heal-journey-spec "
                     f"(references/repair-rules.md); not a product verdict yet")
    lines.append(verdict)
    print('\n'.join(lines))
    return verdict


def main(argv):
    cmd = argv[1] if len(argv) > 1 else ''
    if cmd == 'summarize':
        summarize(*argv[2:5]); return 0
    if cmd == 'fingerprint':
        print(json.dumps(fingerprint(open(argv[2]).read()), indent=1, ensure_ascii=False)); return 0
    if cmd == 'approve':
        fp = fingerprint(open(argv[2]).read())
        json.dump({'spec': argv[2].split('/')[-1], 'checks': fp}, open(argv[3], 'w'), indent=1, ensure_ascii=False)
        print(f"approved {len(fp)} checks → {argv[3]}"); return 0
    if cmd == 'guard':
        try:
            base = json.load(open(argv[3]))['checks']
        except FileNotFoundError:
            return 2
        diff = compare(base, fingerprint(open(argv[2]).read()))
        if diff:
            print('\n'.join('  ' + d for d in diff)); return 1
        return 0
    print(__doc__); return 2


if __name__ == '__main__':
    sys.exit(main(sys.argv))
