#!/usr/bin/env python3
"""Equinox art batch 250 (Dec 28 2026): the Dec 23 audit's story art wired (EQUINOX-ART-TODO 94-103 and 108; 104, Ken's, not
made yet). This tool only RECORDS: every source -> its outputs into tools/femc-new-adds.json (batch 250, status 'wired'),
checking each output exists. Kat's sources are only read (never moved, renamed or overwritten), found like every Equinox tool
(equinox-walk.py src_one: the top of Femc Mode Images/Equinox/ first, then its subfolders).

How each kind was cut (Dec 28):
  CGs 94-97, 102, 108   WebP q86 method 6, native size     -> cg/<save name>.webp ({ cg } lines at their spots; "Dec 28"
                        comments name the item). Two save names were already taken by older CGs, so these got new names:
                        96H eqx-surname-box.png -> cg/eqx-surname-box-grad.webp, 97A eqx-seventh-stair.png ->
                        cg/eqx-seventh-stair-bt2.webp (the older eqx-surname-box / eqx-seventh-stair are untouched).
  faces 98              femc-sheet-alpha.py + femc-portraits.py --same-scale (98M-P: FULL=1 femc-equinox-faces.py)
  job portraits 99      femc-portraits.py, neutral only
  bodies 100            WebP q92 native -> equinox/art/bodies/<id>.webp (config.js linkFig)
  extra faces 101       femc-equinox-faces.py onto the existing <id>-equinox canvases
  text photos 103       tools/femc-text-photos.py (recorded by that tool itself; kept here as they are)

Usage: python3 tools/equinox-art-250.py
"""
import glob, hashlib, importlib.util, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
BATCH = 250
MANIFEST = ROOT / 'tools/femc-new-adds.json'
F = 'assets/femc'
P = f'{F}/portraits'
CGS = ['next-bed', 'first-midnight', 'two-places', 'night-manager', 'beach-golden-week', 'cards-in-the-rain', 'tin-on-the-counter',
       'invisible-bow', 'long-table-rain', 'thirteenth-call', 'watch-on-the-step', 'claw-by-itself', 'twelve-boxes', 'through-the-bars',
       'three-corks', 'lanterns-come-back', 'six-parents', 'treaty-bench', 'forty-faces', 'four-women-one-bowl', 'cream-thread',
       'washing-line', 'double-knots', 'road-home-shoes', 'in-her-voice', 'seam-dawn', 'gold-line-door', 'six-meter-banner',
       'first-snow-red', 'photograph-instead', 'christmas-eve-voice', 'oranges-ward', 'plain-white-cups', 'one-more-box', 'gray-strand',
       'three-tables-toast', 'off-the-platform', 'persimmon-tree', 'shoebox-chapel', 'boarding-up', 'tea-for-the-rows', 'snow-day',
       'dry-place', 'coat-front-steps', 'white-saucer', 'dryer-at-eleven', 'everybody-look', 'pulse-ankle', 'half-moons-again',
       'aki-shallows', 'aki-ring-edge', 'aki-roof-sleet', 'aki-open', 'junpei-ballpark', 'junpei-snow-bench', 'kazuha-sprung-floor',
       'kazuha-first-position', 'sakura-dead-air', 'sakura-highlights', 'one-note', 'eunchae-1989', 'kazuha-postcards']
RENAMED = {'eqx-surname-box.png': 'eqx-surname-box-grad', 'eqx-seventh-stair.png': 'eqx-seventh-stair-bt2'}
FACES98 = {'mriori': 'mriori', 'goto': 'goto', 'arai': 'arai', 'fisherman': 'fisherman-equinox', 'hayashi': 'hayashi-equinox',
           'kuroda': 'kuroda', 'nozomi': 'nozomi', 'therapist': 'therapist', 'nurse': 'nurse-equinox', 'stallkeeper': 'stallkeeper',
           'ichijo': 'ichijo', 'ishida': 'ishida-equinox', 'edogawa': 'edogawa-equinox', 'mitsuko': 'mitsuko-equinox',
           'bunkichi': 'bunkichi-equinox', 'tanabe': 'tanabe-equinox'}
JOBS99 = {'hirata': 'hirata-equinox', 'hana': 'hana-equinox', 'sakamoto': 'sakamoto-equinox', 'jbgray': 'jbgray', 'jbtomoe': 'jbtomoe',
          'doi': 'doi-equinox', 'jbarima': 'jbarima', 'saeki': 'saeki-equinox', 'jbkaito': 'jbkaito', 'fujii': 'fujii-equinox',
          'jbryo': 'jbryo', 'jbsayo': 'jbsayo'}
BODIES100 = ['akihiko', 'shinjiro', 'mitsuru', 'yukari', 'aigis', 'junpei', 'haechan', 'jungwon', 'jihoon', 'minji', 'hanni', 'hyein',
             'jaehyun', 'mark', 'danielle', 'cherry', 'elizabeth', 'mrsoka', 'hanne']  # hanne: the link id 'unknown'
EXTRA101 = ['solar', 'jungwon', 'jihoon', 'minji', 'shinjiro', 'yunjin', 'hanni', 'hyein', 'mitsuru']
NEW = ('angry', 'crying', 'laughing', 'smirk', 'scared', 'tender')


def plan():
    """{source name: output globs}"""
    m = {f'eqx-{n}.png': [f'{F}/cg/eqx-{n}.webp'] for n in CGS}
    m.update({k: [f'{F}/cg/{v}.webp'] for k, v in RENAMED.items()})
    m.update({f'eq-{k}-portraits.png': [f'{P}/{v}/*.webp'] for k, v in FACES98.items()})
    m.update({f'eq-{k}-portrait.png': [f'{P}/{v}/neutral.webp'] for k, v in JOBS99.items()})
    m.update({f'eq-body-{k}.png': [f'{F}/equinox/art/bodies/{k}.webp'] for k in BODIES100})
    m.update({f'eq-{k}-portraits-2.png': [f'{P}/{k}-equinox/{f}.webp' for f in NEW] for k in EXTRA101})
    return m


def record():
    done, missing, uncut = [], [], []
    for name, globs in plan().items():
        p = ew.src_one(name)
        if not p: missing.append(name); continue
        outs = []
        for g in globs: outs += sorted(str(Path(x).relative_to(ROOT)) for x in glob.glob(str(ROOT / g)))
        if not outs or any(not glob.glob(str(ROOT / g)) for g in globs): uncut.append(f'{name}: {globs[0]}'); continue
        done.append({'batch': BATCH, 'source': 'Femc Mode Images/Equinox/' + str(p.relative_to(ew.SRC)), 'size': p.stat().st_size,
                     'sha256': hashlib.sha256(p.read_bytes()).hexdigest(), 'status': 'wired',
                     'destination': str(Path(outs[0]).parent), 'outputs': outs,
                     'placement': 'wired Dec 28 2026 (the Dec 23 audit art; see EQUINOX-ART-WIRING.md "94-108" and the "Dec 28" comments)'})
    m = json.loads(MANIFEST.read_text())
    keep = [e for e in m['entries'] if e.get('batch') != BATCH or str(e.get('source', '')).startswith('tp-equinox-')]
    m['entries'] = keep + done
    MANIFEST.write_text(json.dumps(m, indent=2, ensure_ascii=False) + '\n')
    print(f'tools/femc-new-adds.json: {len(done)} entries (batch {BATCH}, plus the text photos)')
    if missing: print('missing sources:', ', '.join(missing))
    if uncut: print('NOT CUT:', *uncut, sep='\n  ')


if __name__ == '__main__':
    record()
