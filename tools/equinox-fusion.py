#!/usr/bin/env python3
"""Equinox's fusion rite art (EQUINOX-ART-TODO 52, art batch 209, Nov 29 2026): the cutter.
Kat's sources are ONLY read (never moved, renamed or rewritten): the eqx-fusion-*.png / eqx-echo-card-back.png files at the
top of ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (or its subfolders). Uses tools/equinox-walk.py's grid cut
(the emptiest lines of a 3 x 2 sheet).

  python3 tools/equinox-fusion.py [--preview DIR]     cut everything found (a missing source is skipped); DIR gets contact sheets

OUT -> assets/femc/equinox/art/fusion/   (WebP q90 alpha, method 6; fusion-rite.js reads the files by name, no index)
  52A eqx-fusion-needle.png    3 x 2, each cell trimmed on its own -> needle-0..5 (0 needle, 1 threaded, 2 slack curl,
                               3 taut, 4 knot, 5 the seam of cross-stitches)
  52B eqx-fusion-snap-version1 / -version2.png (Kat made two; both used, one picked at random per snap)
                               3 x 2 frames, every cell kept where it was drawn (one canvas, the grid cell's centre in the
                               middle) -> snap-v1-0..5, snap-v2-0..5
  52C eqx-fusion-basin.png     trimmed, at most 1200 wide -> basin.webp
  52D eqx-fusion-ripples.png   3 x 2 frames, as drawn on one canvas -> ripples-0..5
  52E eqx-fusion-drops.png     each cell trimmed -> drops-0..5 (0 drop, 1 drip off an edge, 2 three drops, 3 crown splash,
                               4 wide splash, 5 bubbles)
  52F eqx-fusion-basin-wrong.png  trimmed, at most 1200 wide -> basin-wrong.webp
  52G eqx-echo-card-back.png   trimmed, at most 600 wide -> card-back.webp
  52H eqx-fusion-embers.png    each cell trimmed -> embers-0..5 (0 burst, 1 ring, 2 rising embers, 3 big embers with trails,
                               4 ash, 5 shaft of light)
  The basins are measured (printed): the water oval's centre as a fraction of the picture's height, which fusion-rite.css's
  --fr-wy / --fr-wy2 hold (the cards' waterline sits on it).
"""
import importlib.util, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location('equinox_walk', ROOT / 'tools/equinox-walk.py')
ew = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(ew)
SRC = ew.SRC
OUT = ROOT / 'assets/femc/equinox/art/fusion'
PAD = 6
EACH = {'eqx-fusion-needle': 'needle', 'eqx-fusion-drops': 'drops', 'eqx-fusion-embers': 'embers'}
DRAWN = {'eqx-fusion-snap-version1': 'snap-v1', 'eqx-fusion-snap-version2': 'snap-v2', 'eqx-fusion-ripples': 'ripples'}
SINGLE = {'eqx-fusion-basin': ('basin', 1200), 'eqx-fusion-basin-wrong': ('basin-wrong', 1200), 'eqx-echo-card-back': ('card-back', 600)}


def src(stem):
    p = SRC / f'{stem}.png'
    if p.exists(): return p
    for q in sorted(SRC.rglob(f'{stem}.png')):
        if not any(part.lower().startswith('old') for part in q.relative_to(SRC).parts[:-1]): return q
    return None


def save(im, path):
    im.save(path, 'WEBP', quality=90, method=6)


def trim(im, pad=PAD):
    a = np.asarray(im.getchannel('A')) > 8
    ys, xs = np.nonzero(a.any(1))[0], np.nonzero(a.any(0))[0]
    if not len(ys): return im
    return im.crop((max(0, xs[0] - pad), max(0, ys[0] - pad), min(im.width, xs[-1] + 1 + pad), min(im.height, ys[-1] + 1 + pad)))


def as_drawn(im):
    cells = ew.grid(im)
    W = max(c.width for c, _, _ in cells); H = max(c.height for c, _, _ in cells); cvs = []
    for c, o, r in cells:
        cv = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cv.alpha_composite(c, ((W - c.width) // 2, (H - c.height) // 2)); cvs.append(cv)
    A = np.zeros((H, W), bool)
    for cv in cvs: A |= np.asarray(cv.getchannel('A')) > 8
    ys, xs = np.nonzero(A.any(1))[0], np.nonzero(A.any(0))[0]
    b = (max(0, xs[0] - PAD), max(0, ys[0] - PAD), min(W, xs[-1] + 1 + PAD), min(H, ys[-1] + 1 + PAD))
    return [cv.crop(b) for cv in cvs]


def water(im):
    """the dark water oval inside the rim: (centre y, top, bottom) as fractions of the height"""
    a = np.asarray(im.convert('RGBA')).astype(float)
    lum = a[..., :3].mean(2); op = a[..., 3] > 200
    dark = op & (lum < 22)
    W = im.width; mid = dark[:, int(W * .4):int(W * .6)].sum(1)
    rows = np.nonzero(mid > (W * .2) * .6)[0]
    if not len(rows): return None
    return round((rows[0] + rows[-1]) / 2 / im.height, 3), round(rows[0] / im.height, 3), round(rows[-1] / im.height, 3)


def sheet(path, ims, label, bg=(70, 110, 70)):
    W = sum(i.width for i in ims) + 6 * len(ims) + 6; H = max(i.height for i in ims) + 34
    sh = Image.new('RGB', (W, H), bg); d = ImageDraw.Draw(sh); x = 6
    for i, im in enumerate(ims):
        d.rectangle([x, 28, x + im.width - 1, 28 + im.height - 1], outline=(40, 40, 40))
        sh.paste(im, (x, 28), im); d.text((x + 2, 4), f'{label} {i}', fill=(255, 255, 0)); x += im.width + 6
    sh.save(path)


def main():
    pv = None
    if '--preview' in sys.argv: pv = Path(sys.argv[sys.argv.index('--preview') + 1]); pv.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True); n = 0
    for stem, name in EACH.items():
        p = src(stem)
        if not p: print('missing', stem); continue
        ims = [trim(c) for c, _, _ in ew.grid(Image.open(p).convert('RGBA'))]
        for i, im in enumerate(ims): save(im, OUT / f'{name}-{i}.webp'); n += 1
        print(name, [im.size for im in ims])
        if pv: sheet(pv / f'{name}.png', ims, name)
    for stem, name in DRAWN.items():
        p = src(stem)
        if not p: print('missing', stem); continue
        ims = as_drawn(Image.open(p).convert('RGBA'))
        for i, im in enumerate(ims): save(im, OUT / f'{name}-{i}.webp'); n += 1
        print(name, ims[0].size)
        if pv: sheet(pv / f'{name}.png', ims, name)
    for stem, (name, mw) in SINGLE.items():
        p = src(stem)
        if not p: print('missing', stem); continue
        im = trim(Image.open(p).convert('RGBA'), 2)
        if im.width > mw: im = im.resize((mw, round(im.height * mw / im.width)), Image.LANCZOS)
        save(im, OUT / f'{name}.webp'); n += 1
        print(name, im.size, 'water', water(im) if name.startswith('basin') else '')
        if pv: sheet(pv / f'{name}.png', [im.resize((im.width // 2, im.height // 2))], name)
    print(n, 'files ->', OUT.relative_to(ROOT))


if __name__ == '__main__':
    main()
