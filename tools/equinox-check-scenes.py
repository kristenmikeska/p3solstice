#!/usr/bin/env python3
"""Equinox's scene checker (Dec 23 2026): one command for the checks of the Dec 23 audit, no browser. Usage:
    python3 tools/equinox-check-scenes.py
Loads every Equinox data script with jsc in the order ../p3equinox/femc-equinox-game.html loads it, then checks:
  load        a data script throws while loading
  flag        a flag a scene / gate checks (ifFlag, noFlag(s), flags, unless, ifCount.of, a gate's flag) is never set
              (by a scene's flag, or anywhere in the engine / Equinox code)
  answer      a recorded answer a scene checks (ifChoice / ifTally) is never recorded, or never with that value
  event-ref   an event a scene / gate names (ifEvent, events, noEvents) doesn't exist
  event-dup   two story events share an id
  speaker     a speaker with no face (portraits, config.js faces) and no cast name
  link-ref    a link check (ifRank, ifRomance, ifReversed, ifMet, asLink, a text's rank) names a link that doesn't exist
  date        a date that isn't a real day ('M/D' or 'M/D/YYYY')
  gap         eight days or more without a dated story event (between the calendar's start and end)
  doubled     a doubled small word in dialogue ("the the")
  franchise   a world's franchise name (strangers / HOAX / Runners / Solstice as a name) in dialogue: say the city instead
  not-loaded  an Equinox script that no page (or other script) loads
  sfx         a scene line's `sfx` names a sound that equinox/data/sfx.js (FEMC_SCENE_SFX) doesn't have, or a sound's
              file is missing from assets/femc/sfx/ (.ogg and .m4a) or has no level in its `files` (Dec 28 2026)
Prints "OK" or one line per problem: file:line and the check name only (never story text or ids), so it's safe for Kat to
run. Exit code 1 when anything is listed. Findings inside Solstice's shared data files (assets/femc/game/data/, which the page
also loads) print as "note" lines and don't fail the run. Light: one jsc run plus a text scan (a second or two)."""
import json, os, re, subprocess, sys, tempfile, pathlib, datetime, calendar as pycal

ROOT = pathlib.Path(__file__).resolve().parent.parent            # p3solstice
PAGES = ROOT.parent / 'p3equinox'                                 # Equinox's own pages (each with <base href="../p3solstice/">)
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
EQ = ROOT / 'assets/femc/equinox'

page = (PAGES / 'femc-equinox-game.html').read_text(encoding='utf-8')
srcs = [s.split('?')[0] for s in re.findall(r'<script src="([^"]+)"', page)]
data = [s for s in srcs if s.startswith(('assets/femc/equinox/data/', 'assets/femc/game/data/'))
        or s in ('assets/femc/equinox/config.js', 'assets/femc/portraits/index.js')]

prelude = ('var window=this,self=this;var location={search:"",href:"x",pathname:"/"};var navigator={userAgent:""};'
           'var localStorage={getItem:function(){return null},setItem:function(){},removeItem:function(){}};'
           'var _el=function(){return{style:{},dataset:{},classList:{add:function(){},remove:function(){}},setAttribute:function(){},appendChild:function(){}}};'
           'var document={currentScript:{src:"x"},createElement:_el,head:{appendChild:function(){}},body:_el(),addEventListener:function(){},'
           'querySelector:function(){return null},querySelectorAll:function(){return[]},documentElement:_el()};'
           'var matchMedia=function(){return{matches:false,addEventListener:function(){}}};var addEventListener=function(){};'
           'var setInterval=function(){},setTimeout=function(){},clearInterval=function(){},clearTimeout=function(){},requestAnimationFrame=function(){};\n')
js = prelude
for s in data:
    js += f'\n;try{{load({json.dumps(str(ROOT / s))});}}catch(e){{print("LOADERR {s}: "+e);}}\n'
js += r'''
var out={};Object.keys(this).forEach(function(k){if(/^FEMC_/.test(k)){try{out[k]=JSON.parse(JSON.stringify(this[k]))}catch(e){}}},this);
print("JSON:"+JSON.stringify(out));
'''
tmp = tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8')
tmp.write(js); tmp.close()
r = subprocess.run([JSC, tmp.name], capture_output=True, text=True, cwd=str(ROOT))
os.unlink(tmp.name)
problems = []  # (file, line, check)


def add(f, line, check):
    problems.append((f, line, check))


for l in r.stdout.splitlines():
    if l.startswith('LOADERR '):
        add(l[8:].split(':')[0], 1, 'load')
blob = next((l[5:] for l in r.stdout.splitlines() if l.startswith('JSON:')), None)
if blob is None:
    print('jsc failed: ' + ('see stderr' if r.stderr.strip() else 'no output')); sys.exit(2)
G = json.loads(blob)

# ── Source text, for file:line and the code-side flag / answer sets ──
def rel(p):
    return os.path.relpath(p, ROOT)

DATA_FILES = [ROOT / s for s in data if s.startswith('assets/femc/equinox/')]
src = {rel(p): p.read_text(encoding='utf-8', errors='ignore') for p in DATA_FILES}
shared = {s: (ROOT / s).read_text(encoding='utf-8', errors='ignore') for s in data if s.startswith('assets/femc/game/data/')}


def no_comments(t):
    """The text with comments blanked (newlines kept, so line numbers hold)."""
    t = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), t, flags=re.S)
    return re.sub(r'(?m)^[ \t]*//[^\n]*', '', t)


src_nc = {f: no_comments(t) for f, t in src.items()}
shared = {f: no_comments(t) for f, t in shared.items()}
CODE_FILES = [p for p in list((ROOT / 'assets/femc/game').glob('*.js')) + list(EQ.glob('*.js')) + list((EQ / 'battle').glob('*.js'))
              + list((ROOT / 'assets/femc/battle').glob('*.js')) + [EQ / 'config.js']]
code = '\n'.join(p.read_text(encoding='utf-8', errors='ignore') for p in set(CODE_FILES))
CODE_STR = set(re.findall(r"""['"`]([\w.:\-]+)['"`]""", code))
CODE_PREFIX = set(re.findall(r"""[`]([\w.:\-]+)\$\{""", code)) | set(re.findall(r"""['"]([\w.:\-]+-)['"]\s*\+""", code))
DATA_PREFIX = set()
for t in src.values():
    DATA_PREFIX |= set(re.findall(r"""[`]([\w.:\-]+)\$\{""", t)) | set(re.findall(r"""['"]([\w.:\-]+-)['"]\s*\+""", t))


def by_code(name):
    return name in CODE_STR or any(name.startswith(p) for p in CODE_PREFIX | DATA_PREFIX if len(p) > 3)


def locate(name, keys):
    """file, line of the first use of `name` under one of `keys`: Equinox's data files first (load order), then the shared
    Solstice data the page also loads (game/data/); else its first quoted use in Equinox's files."""
    q = r'(?<![\w-])' + re.escape(name) + r'(?![\w-])'
    pats = [(re.compile(r'\b(?:' + '|'.join(keys) + r')\b[^\n]{0,200}?' + q), files) for files in (src_nc, shared)] if keys else []
    pats.append((re.compile(r'[\'"`]' + re.escape(name) + r'[\'"`]'), src_nc))
    for pat, files in pats:
        for f, t in files.items():
            m = pat.search(t)
            if m:
                return f, t.count('\n', 0, m.start()) + 1
    return 'assets/femc/equinox/data', 0


# ── Walk the loaded data ──
LINKS = G.get('FEMC_GAME_LINKS') or []
EVENTS = G.get('FEMC_GAME_EVENTS') or []
link_ids = {l.get('id') for l in LINKS if isinstance(l, dict)}
cfg = G.get('FEMC_GAME_CONFIG') or {}
faces = set((cfg.get('faces') or {}).keys())
portraits = set((G.get('FEMC_PORTRAITS') or {}).keys())
cast = {'solar', 'narrator'} | link_ids
GATE_KEYS = {'date', 'after', 'until', 'slot', 'unlock', 'lines', 'scene', 'msgs', 'days', 'when', 'md'}

f_reads, f_sets, ch_reads, ch_sets, tl_reads, tl_sets = set(), set(), {}, {}, set(), set()
ev_refs, link_refs, speakers, dates = set(), set(), set(), set()
sfx_refs = set()
DATE_KEYS = ('date', 'after', 'until', 'ifAfter', 'ifBefore', 'from', 'to', 'away')
DATE_RE = re.compile(r'^(\d{1,2})/(\d{1,2})(?:/(\d{4}))?$')


def strs(v):
    if isinstance(v, str):
        return [v]
    if isinstance(v, list):
        return [x for x in v if isinstance(x, str)]
    if isinstance(v, dict):
        return [k for k in v.keys()]
    return []


def walk(o):
    if isinstance(o, list):
        for x in o:
            walk(x)
        return
    if not isinstance(o, dict):
        return
    if isinstance(o.get('cast'), dict):
        cast.update(o['cast'].keys())
    if isinstance(o.get('s'), str):
        speakers.add(o['s'])
    for k in ('ifFlag', 'noFlag', 'noFlags', 'flags', 'unless'):
        if k in o:
            f_reads.update(strs(o[k]))
    if isinstance(o.get('ifCount'), dict):
        f_reads.update(strs(o['ifCount'].get('of')))
    if 'flag' in o:
        (f_reads if GATE_KEYS & o.keys() else f_sets).update(strs(o['flag']))
    if isinstance(o.get('tally'), dict):
        for k, v in o['tally'].items():
            if isinstance(v, str):
                ch_sets.setdefault(k, set()).add(v)
            else:
                tl_sets.add(k)
    if isinstance(o.get('ifChoice'), dict):
        for k, v in o['ifChoice'].items():
            ch_reads.setdefault(k, set()).update(strs(v) if not isinstance(v, dict) else [])
    if isinstance(o.get('ifTally'), dict):
        tl_reads.update(o['ifTally'].keys())
    for k in ('ifEvent', 'noEvents'):
        if k in o:
            ev_refs.update(strs(o[k]))
    if isinstance(o.get('events'), list) and all(isinstance(x, str) for x in o['events']):
        ev_refs.update(o['events'])
    for k in ('ifRank', 'ifRomance', 'ifReversed', 'ifMet'):
        if k in o:
            link_refs.update(strs(o[k]))
    if isinstance(o.get('asLink'), str):
        link_refs.add(o['asLink'])
    if isinstance(o.get('rank'), dict) and ('msgs' in o or 'from' in o or 't' in o):
        link_refs.update(o['rank'].keys())
    for k in DATE_KEYS:
        v = o.get(k)
        if isinstance(v, str) and '/' in v and re.match(r'^\d', v):
            dates.add(v)
        elif isinstance(v, dict) and k == 'away':
            for x in v.values():
                if isinstance(x, str) and DATE_RE.match(x):
                    dates.add(x)
    if 'sfx' in o and ('n' in o or 't' in o):
        sfx_refs.update(strs(o['sfx']) if not isinstance(o['sfx'], dict) else ['?'])
    for v in o.values():
        if isinstance(v, (list, dict)):
            walk(v)


for k, v in G.items():
    if k not in ('FEMC_PORTRAITS', 'FEMC_GAME_PLACES', 'FEMC_GAME_GIFTS', 'FEMC_GAME_QUESTIONS', 'FEMC_BQ_LAYOUT'):
        walk(v)
cast.update(str(x) for x in (G.get('FEMC_GAME_CONTACTS') or {}).keys())
# The Solstice data the page also loads (jobs, clubs) carries its own cast; Equinox's base speakers:
cast.update(['mitsuru-radio', 'porter', 'clerk', 'ikutsuki', 'teacher', 'fuuka', 'koromaru', 'ken', 'aigis', 'elizabeth', 'wren', 'kurosawa'])
code_choice = set(re.findall(r"""choices\[\s*['"`]([\w.:\-]+)""", code))

for name in sorted(f_reads - f_sets):
    if not by_code(name):
        add(*locate(name, ['ifFlag', 'noFlag', 'noFlags', 'flags', 'unless', 'of', 'flag']), 'flag')
for name, vals in sorted(ch_reads.items()):
    if name in ch_sets:
        if vals - ch_sets[name] and not by_code(name):
            add(*locate(name, ['ifChoice']), 'answer')
    elif name not in code_choice and not by_code(name):
        add(*locate(name, ['ifChoice']), 'answer')
for name in sorted(tl_reads - tl_sets):
    if not by_code(name):
        add(*locate(name, ['ifTally']), 'answer')

ev_ids = [e.get('id') for e in EVENTS if isinstance(e, dict)]
seen = set()
for i in ev_ids:
    if i in seen:
        add(*locate(i, ['id']), 'event-dup')
    seen.add(i)
for name in sorted(ev_refs - seen):
    if not by_code(name):
        add(*locate(name, ['ifEvent', 'events', 'noEvents']), 'event-ref')
for sp in sorted(speakers):
    if sp not in portraits and sp not in faces and sp not in cast:
        add(*locate(sp, ['s', 'T', 'S']), 'speaker')
# config.js linkAlias (core.js linkOf): a shared file's old id that reads as one of Equinox's links
link_alias = {k for k, v in (cfg.get('linkAlias') or {}).items() if v in link_ids}
for name in sorted(link_refs - link_ids - link_alias):
    add(*locate(name, ['ifRank', 'ifRomance', 'ifReversed', 'ifMet', 'asLink', 'rank']), 'link-ref')

cal = G.get('FEMC_GAME_CALENDAR') or {}
Y0 = int(cal.get('year') or 2010)


def to_date(s):
    m = DATE_RE.match(s)
    if not m:
        return None
    mo, d, y = int(m.group(1)), int(m.group(2)), m.group(3)
    y = int(y) if y else (Y0 if mo >= 4 else Y0 + 1)
    try:
        return datetime.date(y, mo, d)
    except ValueError:
        return False


for s in sorted(dates):
    if DATE_RE.match(s) and to_date(s) is False:
        add(*locate(s, list(DATE_KEYS)), 'date')
start, end = to_date(cal.get('start') or '4/6'), to_date(cal.get('end') or '3/6')
days = sorted({d for e in EVENTS if isinstance(e, dict) and isinstance(e.get('date'), str)
               for d in [to_date(e['date'])] if d and start <= d <= end})
for a, b in zip([start] + days, days + [end]):
    if (b - a).days >= 8:
        add(*locate(f'{a.month}/{a.day}', ['date']), 'gap')

# ── Scene sounds: every `sfx` name is in the sound key, every file of every sound is on disk ──
SFX = G.get('FEMC_SCENE_SFX') or {}
SFX_DIR = ROOT / (SFX.get('dir') or 'assets/femc/sfx/')
for name in sorted(sfx_refs - set((SFX.get('sounds') or {}).keys())):
    add(*locate(name, ['sfx']), 'sfx')
# trips build their scenes inside functions, so their lines' `sfx` are read off the source (data/trips/*.js; trips.js sfx())
TRIP_SFX = re.compile(r"\bsfx:\s*(\[[^\]\n]*\]|'[^'\n]*')")
for f, body in src_nc.items():
    if '/data/trips/' not in f:
        continue
    for m in TRIP_SFX.finditer(body):
        for name in re.findall(r"'([^']*)'", m.group(1)):
            if name not in (SFX.get('sounds') or {}):
                add(f, body.count('\n', 0, m.start()) + 1, 'sfx')
for name, s in sorted((SFX.get('sounds') or {}).items()):
    for stem in (s.get('files') or []) if isinstance(s, dict) else []:
        if stem not in (SFX.get('files') or {}) or not all((SFX_DIR / f'{stem}.{x}').is_file() for x in ('ogg', 'm4a')):
            add('assets/femc/equinox/data/sfx.js', 1, 'sfx')

# ── Dialogue text scan (string literals with a space in them, in Equinox's data files) ──
SMALL = r'the|a|an|to|of|for|and|is|was|with|from|as|by|or|but|my|your|their|our|its'  # not 'at' ("looked at at night")
DOUBLED = re.compile(r'\b(' + SMALL + r')\s+\1\b', re.I)
FRANCHISE = re.compile(r'\bHOAX\b|(?<=[a-z,;] )(?:Runners|Strangers)\b|\bin Solstice\b|\bstrangers (?:world|universe|year|route)\b')
META = re.compile(r'\b(?:from|todo)\s*:\s*$')  # a link's world list / writer notes, not dialogue
LIT = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`")
for f, t in src.items():
    # skip block / line comments so notes to writers don't count
    body = src_nc[f]
    for m in LIT.finditer(body):
        s = m.group(1) or m.group(2) or m.group(3) or ''
        if ' ' not in s or META.search(body, max(0, m.start() - 12), m.start()):
            continue
        for chk, pat in (('doubled', DOUBLED), ('franchise', FRANCHISE)):
            if pat.search(s):
                add(f, body.count('\n', 0, m.start()) + 1, chk)

# ── Every Equinox script is loaded by a page or another script ──
refs = ''
for p in list(PAGES.glob('*.html')) + list(ROOT.glob('*.html')):
    refs += p.read_text(encoding='utf-8', errors='ignore')
refs += code + '\n'.join(src.values())
for p in sorted(EQ.rglob('*.js')):
    rp = rel(p)
    sub = rp[len('assets/femc/'):]  # e.g. equinox/data/x.js
    tail = '/'.join(rp.split('/')[-2:])
    if rp in refs or sub in refs or tail in refs:
        continue
    if re.search(r"""['"`/]""" + re.escape(p.name) + r"""['"`?]""", refs) or re.search(r"""['"`/]""" + re.escape(p.stem) + r"""['"`]""", refs):
        continue
    add(rp, 1, 'not-loaded')

# Findings that land in Solstice's own data (game/data/, which the Equinox page also loads) are notes: fixing them would touch
# Solstice, so they don't fail the run.
notes = sorted({p for p in problems if p[0].startswith('assets/femc/game/')})
problems = sorted(set(problems) - set(notes))
for f, line, check in notes:
    print(f'note  {f}:{line}  {check} (Solstice file, shared)')
if not problems:
    print(f'OK ({len(data)} data scripts, {len(ev_ids)} events, {len(LINKS)} links)')
    sys.exit(0)
for f, line, check in problems:
    print(f'{f}:{line}  {check}')
print(f'{len(problems)} to look at')
sys.exit(1)
