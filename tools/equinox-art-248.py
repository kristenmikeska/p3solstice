#!/usr/bin/env python3
"""Equinox art batch 248 (Dec 16 2026): the awakened fighters' art (EQUINOX-ART-TODO / EQUINOX-ART-WIRING 79-83), CUT ONLY.
Nothing in the game reads these files yet (the extra act isn't built). Kat's sources are only read (never moved, renamed or
overwritten), found like every Equinox tool (equinox-walk.py src_one: the top of Femc Mode Images/Equinox/ first, then its
subfolders; a name at the top wins: Kat's Dec 15 redos of eq-big-chaewon-persona, eq-big-solar-awakened-hurt / -persona and
eq-theurgy-kazuha-char / -sakura-char sit at the top, the Dec 14 first tries in her subfolders).

This tool does two things:
  personas   79: eq-persona-<p>-concept.png (landscape concept sheets) and eq-persona-<p>-evolved.png (p = samseung uzume
             benzaiten gameunjang), eq-persona-haenim-ascendant.png, eq-persona-bari-returned.png
             -> assets/femc/equinox/art/personas/<same name without eq-persona->.webp (native size, transparent, alpha <= 8
             cleared, WebP q92), as 7A-7C / 33A were (reference / Persona-screen art; nothing maps them in config.js yet)
  record     every batch-248 source -> its outputs into tools/femc-new-adds.json (batch 248, status 'cut'), checking each output
             exists. The other kinds are cut by the usual tools (ids added to each, art batch 248):
               80 pose sheets     tools/equinox-poses.py <id>                        -> equinox/art/poses/<id>-pose(2)-0..5
               81 battle kits     tools/equinox-battle-ui.py heads fighters skill strike cards theurgy finish six <ids>
                                  -> equinox/battle/art/revamp/... (theurgy/<id>-persona-evolved.webp new; six/ new)
                                  tools/equinox-menu-art.py                         -> art/partycard/<id>, art/levelup/<girl>
               82 walk sets       tools/equinox-walk.py walk <ids>                  -> art/walk/<id>-<kind>-<n>
                  reflections     tools/femc-shadow-poses.py eq-reflection-<girl>.png eq-returned-<girl>.png
                                  -> battle/art/shadows/eqx-reflection|returned-<girl>
                  sitters         tools/equinox-saferoom.py                         -> art/saferoom/sit/<girl>-lantern|wall
                  cut-ins         tools/equinox-cutins-clerks.py cutins             -> art/cutins/<girl>-<mood> (HOLD: not listed)
                  stickers        tools/equinox-phone66.py stickers                 -> game/art/stickers/eq<girl>-1..9 (not in phone.js)
               83 Six Strands     equinox-battle-ui.py six / strike / cards / finish -> revamp/six/, strike/six-*, entrance/six, finish/six

Usage: python3 tools/equinox-art-248.py [personas] [record]      (default: both)
"""
import hashlib, importlib.util, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
BATCH = 248
MANIFEST = ROOT / 'tools/femc-new-adds.json'
A = 'assets/femc/equinox/art'
R = 'assets/femc/equinox/battle/art/revamp'
IDS = ['chaewon', 'sakura', 'kazuha', 'eunchae', 'solar-awakened', 'yunjin-awakened']
GIRLS = IDS[:4]
PERSONAS = [f'{p}-{k}' for p in ('samseung', 'uzume', 'benzaiten', 'gameunjang') for k in ('concept', 'evolved')] + ['haenim-ascendant', 'bari-returned']
WALK_KINDS = ['walk', 'idle', 'jump', 'run', 'ladder', 'stairs', 'drop', 'sneak', 'hurt', 'scared', 'act', 'turn', 'startle']
SIX = {'eq-six-sky.png': [f'{R}/six/bg.webp'], 'eq-six-team.png': [f'{R}/six/team.webp'], 'eq-six-personas.png': [f'{R}/six/personas.webp'],
       'eq-six-title.png': [f'{R}/six/title.webp'], 'eq-six-strikesheet.png': [f'{R}/strike/six-{i}.webp' for i in range(3)],
       'eq-finish-cut-six.png': [f'{R}/finish/six.webp'], 'eq-six-entrance.png': [f'{R}/entrance/six.webp']}


def personas():
    out = ROOT / A / 'personas'
    for n in PERSONAS:
        p = ew.src_one(f'eq-persona-{n}.png')
        if not p: print(f'  missing eq-persona-{n}.png (skipped)'); continue
        a = np.asarray(Image.open(p).convert('RGBA')).copy(); a[a[..., 3] <= 8, 3] = 0
        Image.fromarray(a).save(out / f'{n}.webp', 'WEBP', quality=92, method=6)
        print(f'  {p.name} -> personas/{n}.webp {a.shape[1]} x {a.shape[0]}')


def plan():
    """{source file name: [outputs]} for every item of sections 79-83"""
    m = {f'eq-persona-{n}.png': [f'{A}/personas/{n}.webp'] for n in PERSONAS}
    for w in IDS:
        m[f'eq-{w}-posesheet.png'] = [f'{A}/poses/{w}-pose-{i}.webp' for i in range(6)]
        m[f'eq-{w}-posesheet-2.png'] = [f'{A}/poses/{w}-pose2-{i}.webp' for i in range(6)]
        for s in ('idle', 'attack', 'persona', 'commands', 'hurt', 'moves'):
            m[f'eq-big-{w}-{s}.png'] = [f'{R}/fighters/{w}/{s}-{i}.webp' for i in range(6)]
        m[f'eq-bui-head-{w}.png'] = [f'{R}/heads/{w}.webp']
        for part in ('char', 'persona', 'persona-evolved'):
            if part == 'persona-evolved' and w not in GIRLS: continue
            m[f'eq-theurgy-{w}-{part}.png'] = [f'{R}/theurgy/{w}-{part}.webp']
        m[f'eq-{w}-strikesheet.png'] = [f'{R}/strike/{w}-{i}.webp' for i in range(3)]
        m[f'eq-finish-cut-{w}.png'] = [f'{R}/finish/{w}.webp']
        m[f'eq-{w}-onemore.png'] = [f'{R}/onemore/{w}.webp']
        m[f'eq-{w}-entrance.png'] = [f'{R}/entrance/{w}.webp']
        m[f'eq-partycard-{w}.png'] = [f'{A}/partycard/{w}.webp']
        kinds = WALK_KINDS + (['light', 'signal'] if w == 'solar-awakened' else ['phone', 'hide'])
        for k in kinds:
            m[f'eq-{k}-{w}.png'] = [f'{A}/walk/{w}-{"climb" if k == "ladder" else k}-{i}.webp' for i in range(6)]
    for g, el in zip(GIRLS, ('wind', 'elec', 'ice', 'light')):
        m[f'eq-fx-{el}-{g}.png'] = [f'{R}/skill/{el}-{g}.webp']
        m[f'eq-lvup-{g}.png'] = [f'{A}/levelup/{g}.webp']
        for k in ('reflection', 'returned'):
            m[f'eq-{k}-{g}.png'] = [f'assets/femc/battle/art/shadows/eqx-{k}-{g}-pose-{i}.webp' for i in range(6)]
        for k in ('lantern', 'wall'):
            m[f'eq-sit-{k}-{g}.png'] = [f'{A}/saferoom/sit/{g}-{k}.webp']
        for mood in ('surprised', 'flustered', 'angry'):
            m[f'eq-cutin-{g}-{mood}.png'] = [f'{A}/cutins/{g}-{mood}.webp']
        m[f'eq-stickers-{g}.png'] = [f'assets/femc/game/art/stickers/eq{g}-{i}.webp' for i in range(1, 10)]
    m.update(SIX)
    return m


def record():
    done, missing, uncut = [], [], []
    for name, outs in plan().items():
        p = ew.src_one(name)
        if not p: missing.append(name); continue
        bad = [o for o in outs if not (ROOT / o).exists()]
        if bad: uncut.append(f'{name}: {bad[0]}'); continue
        done.append({'batch': BATCH, 'source': 'Femc Mode Images/Equinox/' + str(p.relative_to(ew.SRC)), 'size': p.stat().st_size,
                     'sha256': hashlib.sha256(p.read_bytes()).hexdigest(), 'status': 'cut',
                     'destination': str(Path(outs[0]).parent), 'outputs': outs,
                     'placement': 'not in the game yet: the extra act that uses the awakened fighters is not built (EQUINOX-ART-WIRING 79-83)'})
    m = json.loads(MANIFEST.read_text())
    m['entries'] = [e for e in m['entries'] if e.get('batch') != BATCH] + done
    MANIFEST.write_text(json.dumps(m, indent=2, ensure_ascii=False) + '\n')
    print(f'tools/femc-new-adds.json: {len(done)} entries (batch {BATCH})')
    if missing: print('missing sources:', ', '.join(missing))
    if uncut: print('NOT CUT:', *uncut, sep='\n  ')


if __name__ == '__main__':
    what = sys.argv[1:] or ['personas', 'record']
    if 'personas' in what: print('Personas (79)'); personas()
    if 'record' in what: print('Manifest'); record()
