#!/usr/bin/env python3
"""Equinox art batch 249 (Dec 18 2026): Act VI's art and Haechan's moon look, wired (the private art list's S6A-S6E, HM1-32,
plus 87A, Solar's Settings idle). This tool only RECORDS: every source -> its outputs into tools/femc-new-adds.json (batch 249,
status 'wired' or 'cut'), checking each output exists. Kat's sources are only read (never moved, renamed or overwritten), found
like every Equinox tool (equinox-walk.py src_one).

How each kind was cut (ids / slugs added to each tool, Dec 18):
  places, Sky backdrops   WebP q86 native size            -> bg/<name>.webp (story-act6-a/-b/-c, endings-act6, well.js arenas)
  CGs                     WebP q86 native size            -> cg/<name>.webp ({ cg } lines in story-act6-*, endings-act6)
  Sky layers, waydown     tools/equinox-walk.py layers    -> equinox/art/well-layers/eq-well-<block>-*, eq-sky-waydown (CUT ONLY:
                          the Sky has no side-on walk yet)
  the Usher, wanderers    tools/equinox-walk.py walk      -> equinox/art/walk/usher-*, wander-<slug>-* (Usher CUT ONLY)
  Shadows                 tools/femc-shadow-poses.py      -> battle/art/shadows/eqx-granted-*, eqx-sky-guard-*, eqx-sky-answer*,
                                                             eqx-sky-solar-* (well.js)
  phase faces, full moon  tools/equinox-phase.py, equinox-ideas.py fullmoon
  skill FX, emblem        tools/equinox-battle-ui.py skill six
  Haechan's moon look     equinox-poses.py / equinox-battle-ui.py / equinox-menu-art.py / equinox-walk.py walk haechan-awakened
  Eclipse duo, Dalnim Umbra, Stilled icon: cut by hand (scratch), recorded here
  87A                     tools/equinox-walk.py walk --kinds settings solar

Usage: python3 tools/equinox-art-249.py
"""
import glob, hashlib, importlib.util, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
BATCH = 249
MANIFEST = ROOT / 'tools/femc-new-adds.json'
F = 'assets/femc'
A = f'{F}/equinox/art'
R = f'{F}/equinox/battle/art/revamp'
SH = f'{F}/battle/art/shadows'
H = 'haechan-awakened'
PLACES = ['eqx-s6-courtyard-rope', 'eqx-s6-courtyard-rope-night', 'eqx-s6-courtyard-stage', 'eqx-station-steps-day', 'eqx-gym-door-day',
          'eqx-temple-cemetery-spring', 'eqx-oka-three-doors', 'eqx-s6-held-syracuse', 'eqx-s6-held-incheon', 'eqx-s6-held-seoul',
          'eqx-s6-rows-spring', 'eqx-s6-stage', 'eqx-s6-still-water', 'eqx-s6-garden-bed', 'eqx-s6-hall-court', 'eqx-s6-summit',
          'eqx-sky-noon', 'eqx-sky-night', 'eqx-sky-garden', 'eqx-sky-hall', 'eqx-sky-summit', 'eqx-sky-summit-eclipse']
CUT_ONLY = 'cut, not in the game yet: the Sky has no side-on walk (its layers, the Usher and the way down wait for it)'


def plan():
    """{source name: (output globs, placement or None)}"""
    m = {f'{n}.png': ([f'{F}/bg/{n}.webp'], None) for n in PLACES}
    for p in sorted(glob.glob(str(ROOT / F / 'cg/eqx-s6-*.webp'))):
        n = Path(p).stem; m[f'{n}.png'] = ([f'{F}/cg/{n}.webp'], None)
    for k in ('noon', 'night', 'garden', 'hall'):
        for part, out in (('far', 'far'), ('floor', 'floor'), ('props', 'prop-*'), ('open', 'open-*'), ('build', 'build-*'), ('title', 'title')):
            m[f'eq-sky-{k}-{part}.png'] = ([f'{A}/well-layers/eq-well-{k}-{out}.webp'], CUT_ONLY)
    m['eq-sky-waydown.png'] = ([f'{A}/well-layers/eq-sky-waydown.webp'], CUT_ONLY)
    for k in ('wait', 'appear', 'offer', 'vanish', 'walk'):
        m[f'eq-usher-{k}.png'] = ([f'{A}/walk/usher-{k}-*.webp'], CUT_ONLY)
    for g in ('applause', 'seat', 'return', 'lullaby', 'bloom', 'keepsake', 'stamp', 'file'):
        m[f'eqx-granted-{g}.png'] = ([f'{SH}/eqx-granted-{g}*.webp'], None)
        m[f'eq-wander-{g}.png'] = ([f'{A}/walk/wander-{g}-*.webp'], None)
    for g in ('encore', 'moon', 'gardener', 'clerk'):
        m[f'eqx-sky-guard-{g}.png'] = ([f'{SH}/eqx-sky-guard-{g}.webp', f'{SH}/eqx-sky-guard-{g}-pose-*.webp'], None)
        m[f'eqx-sky-guard-{g}-p2.png'] = ([f'{SH}/eqx-sky-guard-{g}-p2*.webp'], None)
        m[f'eq-fx-sky-{g}.png'] = ([f'{R}/skill/sky-{g}*.webp'], None)
    for g in ('encore', 'moon', 'gardener', 'clerk', 'answer'):
        m[f'eq-phase-face-sky-{g}.png'] = ([f'{R}/phase/faces/sky-{g}.webp'], None)
    m['eq-fm-sky-moon.png'] = ([f'{A}/fullmoon/eq-fm-sky-moon.webp'], None)
    m['eqx-sky-answer.png'] = ([f'{SH}/eqx-sky-answer.webp', f'{SH}/eqx-sky-answer-pose-*.webp'], None)
    for p in ('p2', 'p3'): m[f'eqx-sky-answer-{p}.png'] = ([f'{SH}/eqx-sky-answer-{p}*.webp'], None)
    for f in ('stilled', 'every-prayer', 'veil'): m[f'eq-fx-sky-answer-{f}.png'] = ([f'{R}/skill/sky-answer-{f}*.webp'], None)
    for c in ('syracuse', 'incheon', 'seoul'): m[f'eqx-sky-solar-{c}.png'] = ([f'{SH}/eqx-sky-solar-{c}*.webp'], None)
    th = f'{A}/theurgy'
    m.update({'eq-duo-eclipse.png': ([f'{th}/duo-eclipse.webp'], None), 'eq-duo-corona.png': ([f'{th}/duo-corona.webp'], None),
              'eq-duo-eclipse-moon.png': ([f'{th}/duo-eclipse-moon.webp'], None),
              'eq-duo-hand-solar-awakened.png': ([f'{th}/duo-hand-solar-awakened.webp'], None),
              f'eq-duo-hand-{H}.png': ([f'{th}/duo-hand-{H}.webp'], None),
              'eq-six-emblem.png': ([f'{R}/six/emblem.webp'], 'cut; no screen draws the Six Strands emblem yet (revamp index six.emblem)'),
              'eq-status-stilled.png': ([f'{F}/battle/art/icons/stilled.webp'], None),
              'eq-persona-dalnim-umbra.png': ([f'{A}/personas/dalnim-umbra.webp', f'{A}/personas/dalnim-umbra-concept.webp'], None)})
    m[f'eq-{H}-posesheet.png'] = ([f'{A}/poses/{H}-pose-*.webp'], None)
    m[f'eq-{H}-posesheet-2.png'] = ([f'{A}/poses/{H}-pose2-*.webp'], None)
    for s in ('idle', 'attack', 'persona', 'commands', 'hurt', 'moves'):
        m[f'eq-big-{H}-{s}.png'] = ([f'{R}/fighters/{H}/{s}-*.webp'], None)
    m[f'eq-bui-head-{H}.png'] = ([f'{R}/heads/{H}.webp'], None)
    for part in ('char', 'persona'): m[f'eq-theurgy-{H}-{part}.png'] = ([f'{R}/theurgy/{H}-{part}.webp'], None)
    m[f'eq-finish-cut-{H}.png'] = ([f'{R}/finish/{H}.webp'], None)
    m[f'eq-{H}-onemore.png'] = ([f'{R}/onemore/{H}.webp'], None)
    m[f'eq-{H}-entrance.png'] = ([f'{R}/entrance/{H}.webp'], None)
    m[f'eq-partycard-{H}.png'] = ([f'{A}/partycard/{H}.webp'], None)
    for k in ('walk', 'idle', 'jump', 'run', 'ladder', 'stairs', 'drop', 'sneak', 'hurt', 'scared', 'act', 'turn', 'startle', 'phone', 'hide'):
        m[f'eq-{k}-{H}.png'] = ([f'{A}/walk/{H}-{"climb" if k == "ladder" else k}-*.webp'], None)
    m['eq-settings-solar.png'] = ([f'{A}/walk/solar-settings-*.webp'], None)
    return m


def record():
    done, missing, uncut = [], [], []
    for name, (globs, note) in plan().items():
        p = ew.src_one(name)
        if not p: missing.append(name); continue
        outs = []
        for g in globs: outs += sorted(str(Path(x).relative_to(ROOT)) for x in glob.glob(str(ROOT / g)))
        if not outs or any(not glob.glob(str(ROOT / g)) for g in globs): uncut.append(f'{name}: {globs[0]}'); continue
        done.append({'batch': BATCH, 'source': 'Femc Mode Images/Equinox/' + str(p.relative_to(ew.SRC)), 'size': p.stat().st_size,
                     'sha256': hashlib.sha256(p.read_bytes()).hexdigest(), 'status': 'cut' if note else 'wired',
                     'destination': str(Path(outs[0]).parent), 'outputs': outs,
                     'placement': note or 'wired Dec 18 2026 (Act VI art; see the touched files\' "Dec 18" comments)'})
    m = json.loads(MANIFEST.read_text())
    m['entries'] = [e for e in m['entries'] if e.get('batch') != BATCH] + done
    MANIFEST.write_text(json.dumps(m, indent=2, ensure_ascii=False) + '\n')
    print(f'tools/femc-new-adds.json: {len(done)} entries (batch {BATCH})')
    if missing: print('missing sources:', ', '.join(missing))
    if uncut: print('NOT CUT:', *uncut, sep='\n  ')


if __name__ == '__main__':
    record()
