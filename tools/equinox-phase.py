#!/usr/bin/env python3
"""Equinox's boss phase change art (EQUINOX-ART-TODO 65E and 65G; Dec 1 2026), for demo 151 (mockups/equinox-ideas/battle-phase.html).
Not in the game yet (Kat hasn't approved deeper phases). Kat's sources are ONLY read (never moved, renamed or rewritten): the
eq-phase-*.png files at the top of ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (equinox-walk.py's src_one).
The bosses' next-phase pose sheets (65F) are cut by tools/femc-shadow-poses.py into battle/art/shadows/<phase-1 slug>-p2.

  python3 tools/equinox-phase.py [--preview DIR]

OUT  assets/femc/equinox/battle/art/revamp/phase/
       banner.webp, sub.webp     65E1: the slanted name banner and the small plate under it (one sheet, top / bottom)
       crack.webp                65E2: the full-screen slash and crack, kept on its whole 16:9 canvas (not trimmed)
       shard-0..5.webp           65E3: six glass shards (3 x 2 sheet, reading order)
       faces/<boss>.webp         65G1-12: each boss's close-up (trimmed, at most 1200 wide)
       index.js                  window.EQX_PHASE = { banner, sub, crack, shards: [[w, h] x 6], faces: {boss: [w, h]},
                                   bosses: {boss: {name, month, p1, p2}} } (p1 / p2: the shadows slugs)
HOW  equinox-battle-ui.py's load (the shards: load_glass, which keeps see-through glass) (haze cleared, near-opaque alpha snapped), groups (pieces by the item's layout) and trim.
"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
s = importlib.util.spec_from_file_location('equinox_battle_ui', ROOT / 'tools/equinox-battle-ui.py')
bu = importlib.util.module_from_spec(s); s.loader.exec_module(bu)
OUT = ROOT / 'assets/femc/equinox/battle/art/revamp/phase'
# boss key (Kat's file names) -> (name, month, phase-1 shadows slug); the p2 slug is always '<p1>-p2'
BOSSES = {
    'knock': ('The Knock', 'April', 'eqx-boss-knock'),
    'first-hill': ('The First Hill', 'May', 'eqx-boss-first-hill'),
    'second-hill': ('The Second Hill', 'June', 'eqx-boss-second-hill'),
    'third-hill': ('The Third Hill', 'July', 'eqx-boss-third-hill'),
    'long-table': ('The Long Table', 'August', 'eqx-boss-long-table'),
    'equinox': ('The Equinox', 'September', 'eqx-boss-equinox'),
    'hill': ('The Fathers’ Hill', 'October', 'eqx-boss-hill'),
    'tree': ('The Tree by the Well', 'November', 'eqx-boss-tree'),
    'red-moon': ('Red Moon', 'December', 'eqx-boss-red-moon'),
    'sower': ('The Sower', 'January', 'eqx-boss-sower'),
    'rotten-rope': ('The Rotten Rope', 'February', 'eqx-boss-rotten-rope'),
    'horangi': ('Horangi', 'March', 'climb-horangi'),
    # Act VI, the Sky (Dec 18 2026): keyed like well.js's eqxPhaseKey; the Answer's p2 is its second phase (its p3 is swapped by well.js)
    'sky-encore': ('The Encore', 'March', 'eqx-sky-guard-encore'),
    'sky-moon': ('The Moon That Doesn’t Set', 'March', 'eqx-sky-guard-moon'),
    'sky-gardener': ('The Gardener', 'March', 'eqx-sky-guard-gardener'),
    'sky-clerk': ('The Clerk of Answers', 'April', 'eqx-sky-guard-clerk'),
    'sky-answer': ('The Answer', 'April', 'eqx-sky-answer'),
}
problems = bu.problems


def load_glass(p):
    """like bu.load, but the haze is measured from alpha > 40, not > 128: the shards are see-through glass, and bu.load
    clears their middles (anything 6 px from solid ink)"""
    from scipy import ndimage as nd
    a = np.asarray(Image.open(p).convert('RGBA')).copy(); al = a[..., 3]
    gone = (~nd.binary_dilation(al > 40, iterations=6)) & (al > 0); a[gone, 3] = 0
    a[a[..., 3] >= 240, 3] = 255
    return a, gone.mean()


def piece(a, m, name, maxw=None):
    c, box = bu.trim(a, m)
    if maxw and c.shape[1] > maxw:
        im = Image.fromarray(c); h = round(c.shape[0] * maxw / c.shape[1]); c = np.asarray(im.resize((maxw, h), Image.LANCZOS))
    bu.save(c, OUT / f'{name}.webp')
    return [int(c.shape[1]), int(c.shape[0])]


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); pv.mkdir(parents=True, exist_ok=True)
    idx = {'bosses': {k: {'name': n, 'month': mo, 'p1': p1, 'p2': p1 + '-p2'} for k, (n, mo, p1) in BOSSES.items()}, 'faces': {}}
    p = bu.ew.src_one('eq-phase-banner.png')
    if p:
        arr, frac = bu.load(p); ms = bu.groups(arr, ('rows', 2))
        idx['banner'] = piece(arr, ms[0], 'banner', 1600); idx['sub'] = piece(arr, ms[1], 'sub', 1200)
        print(f'  banner + sub (haze {frac * 100:.1f}%)')
    p = bu.ew.src_one('eq-phase-crack.png')
    if p:
        arr, frac = bu.load(p); bu.save(arr, OUT / 'crack.webp'); idx['crack'] = [arr.shape[1], arr.shape[0]]
        print(f'  crack, whole canvas (haze {frac * 100:.1f}%)')
    p = bu.ew.src_one('eq-phase-shards.png')
    if p:
        arr, frac = load_glass(p); ms = bu.groups(arr, ('grid', 3, 2))
        idx['shards'] = [piece(arr, m, f'shard-{i}') for i, m in enumerate(ms)]
        print(f'  shards x{len(ms)} (haze {frac * 100:.1f}%)')
    for k in BOSSES:
        p = bu.ew.src_one(f'eq-phase-face-{k}.png')
        if not p: print('  (no face for', k + ')'); continue
        arr, frac = bu.load(p); m = bu.groups(arr, 'one')[0]
        idx['faces'][k] = piece(arr, m, f'faces/{k}', 1200)
        s_ = m & (arr[..., 3] > 128)
        if s_[0].any() or s_[-1].any(): problems.append(f'eq-phase-face-{k}.png: runs into the top or bottom edge of the picture (cut off)')
    print('  faces:', ', '.join(idx['faces']))
    (OUT / 'index.js').write_text('// Equinox boss phase change art (EQUINOX-ART-TODO 65E / 65G; 65F lives in battle/art/shadows/<p1>-p2),\n'
                                  '// written by tools/equinox-phase.py: do not edit by hand. Used by demo 151 only (not wired into the game).\n'
                                  'window.EQX_PHASE = ' + json.dumps(idx, ensure_ascii=False) + ';\n')
    print('wrote', OUT / 'index.js')
    if pv:
        bu.contact([(n, OUT / f'{n}.webp') for n in ['banner', 'sub', 'crack'] + [f'shard-{i}' for i in range(6)]], pv / 'phase-pieces.png', 260)
        bu.contact([(k, OUT / f'faces/{k}.webp') for k in idx['faces']], pv / 'phase-faces.png', 260)
    if problems:
        print('\nPROBLEMS'); [print(' -', x) for x in problems]


if __name__ == '__main__':
    main()
