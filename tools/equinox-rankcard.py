#!/usr/bin/env python3
"""Equinox's rank-up card art (EQUINOX-ART-TODO 45, idea 17; art batch 213, Nov 30 2026). Kat's sources are ONLY read (never moved,
renamed or rewritten): ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders).

  python3 tools/equinox-rankcard.py [--preview DIR]

OUT -> assets/femc/equinox/art/bond/ (all q92 alpha, method 6; alpha <= 8 haze and faint specks cleared as equinox-ideas.py clean_fx)
  45A eq-rank-cracks.png (3 x 2 cells) -> eq-rank-cracks-0..5.webp: cells left to right, top row first. Every cell is cut on the
        same 350 x 490 box (5:7, the card's shape) centred on its column's and row's ink, so the stages sit on the card alike.
        0-4 are the stages as ranks climb, 5 the red-filled set (rank 11+ and MAX). rankup.js lays them over the tarot.
  45B eq-rank-thread.png (3 rows)       -> eq-rank-thread-taut / -slack / -frayed.webp (each row trimmed to its ink, for the record),
        and the pieces rankup.js draws with: eq-rank-thread-body.webp (a plain stretch of the taut row, no knot, no ends: tiled
        along the game's curve) and eq-rank-knot.webp / eq-rank-knot-frayed.webp (the taut row's knot, the frayed row's knot).
  45C eq-rank-mended-frame.png (art batch 214) -> eq-rank-mended-frame.webp, trimmed to the frame's outer edge (994 x 1430, a
        transparent window, the round number plate opaque): rankup.js mendArt lays it over a MAX card (`.eqx-rk-mendart`)."""
import importlib.util, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ideas = _load('equinox_ideas', 'tools/equinox-ideas.py')
ew = ideas.ew
OUT = ROOT / 'assets/femc/equinox/art/bond'
CELL = (350, 490)


def runs(v):
    r, s = [], None
    for i, x in enumerate(v):
        if x and s is None: s = i
        if not x and s is not None: r.append((s, i)); s = None
    if s is not None: r.append((s, len(v)))
    return r


def save(im, name, made):
    OUT.mkdir(parents=True, exist_ok=True)
    p = OUT / name; im.save(p, 'WEBP', quality=92, method=6); made.append(p); return p


def cracks(src, made):
    im = ideas.clean_fx(Image.open(src).convert('RGBA'), src.name)
    a = np.asarray(im)[..., 3] > 16
    cols, rows = runs(a.any(0)), runs(a.any(1))
    assert len(cols) == 3 and len(rows) == 2, (cols, rows)
    k = 0
    for r0, r1 in rows:
        for c0, c1 in cols:
            cx, cy = (c0 + c1) // 2, (r0 + r1) // 2
            box = (cx - CELL[0] // 2, cy - CELL[1] // 2, cx + CELL[0] // 2, cy + CELL[1] // 2)
            save(im.crop(box), f'eq-rank-cracks-{k}.webp', made); k += 1


def thread(src, made):
    im = ideas.clean_fx(Image.open(src).convert('RGBA'), src.name)
    a = np.asarray(im)[..., 3] > 64
    rws = [r for r in runs(a.any(1)) if r[1] - r[0] > 20]
    assert len(rws) == 3, rws
    rows = {}
    for name, (y0, y1) in zip(['taut', 'slack', 'frayed'], rws):
        band = a[y0:y1]
        xs = runs(band.any(0)); x0, x1 = xs[0][0], xs[-1][1]
        th = np.convolve(band.sum(0).astype(float), np.ones(31) / 31, 'same')
        kx = int(np.argmax(th))
        ys = np.nonzero(band[:, kx])[0]; ky = y0 + int(ys.mean())
        rows[name] = (kx, ky)
        save(im.crop((x0, max(0, y0 - 6), x1, y1 + 6)), f'eq-rank-thread-{name}.webp', made)
    kx, ky = rows['taut']
    save(im.crop((300, ky - 30, 800, ky + 30)), 'eq-rank-thread-body.webp', made)
    save(im.crop((kx - 60, ky - 48, kx + 60, ky + 48)), 'eq-rank-knot.webp', made)
    kx, ky = rows['frayed']
    save(im.crop((kx - 80, ky - 48, kx + 80, ky + 48)), 'eq-rank-knot-frayed.webp', made)


def main():
    made = []
    p = ew.src_one('eq-rank-cracks.png')
    if p: cracks(p, made)
    p = ew.src_one('eq-rank-thread.png')
    if p: thread(p, made)
    p = ew.src_one('eq-rank-mended-frame.png')
    if p:   # art batch 214: trimmed to its ink (the card's outer edge), so rankup.css can lay it edge to edge over the card
        im = ideas.clean_fx(Image.open(p).convert('RGBA'), p.name)
        save(im.crop(im.getchannel('A').point(lambda v: 255 if v > 16 else 0).getbbox()), 'eq-rank-mended-frame.webp', made)
    if '--preview' in sys.argv:
        pv = Path(sys.argv[sys.argv.index('--preview') + 1]); pv.mkdir(parents=True, exist_ok=True)
        ims = [Image.open(f).convert('RGBA') for f in made]
        W = sum(min(i.width, 500) for i in ims) + 10 * len(ims); s = Image.new('RGBA', (W, 500), (60, 50, 50, 255)); x = 0
        for i in ims:
            i = i.copy(); i.thumbnail((500, 500)); s.alpha_composite(i, (x, 0)); x += i.width + 10
        s.convert('RGB').save(pv / 'rankcard.png')
    print(f'{len(made)} files written:', ', '.join(f.name for f in made))
    print('cleaned (alpha <= 8 haze / faint specks, % of the picture):', ideas.CLEANED or 'none')


if __name__ == '__main__':
    main()
