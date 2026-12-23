#!/usr/bin/env python3
"""Equinox signature-skill effect sheets for demo 174 (EQUINOX-ART-TODO section 93, X1-X20, Dec 22 2026).

Every eq-fx-sig-<who>-<skill>.png and eq-fx-mark-<who>.png (a transparent 3 x 2 sheet of six square frames) is cut exactly like
the section 71 skill sheets (tools/equinox-battle-ui.py cut_skill: soft glows kept, each frame the square round its cell's
centre that holds the ink of all six, 320 px frames, WebP q90) into
    assets/femc/equinox/battle/art/revamp/skill/sig-<who>-<skill>.webp   (hit sheets; <skill> = theurgy for the Theurgy hit)
    assets/femc/equinox/battle/art/revamp/skill/mark-<who>.webp          (the wind-up mark at the hand)
    assets/femc/equinox/battle/art/revamp/skill/more-<key>.webp          (Dec 23: fx-more.js, section 105; add the key to its READY)
Kat's sources are only read (found anywhere under Femc Mode Images/Equinox, any subfolder; DO-NOT-OPEN-* never touched).
HAZE: sheets that came with a faint haze behind every frame get every pixel at or under that alpha cleared first.

Usage: python3 tools/equinox-sig-fx.py [name ...]      (names without eq-fx- / .png; default: every sheet found)
       python3 tools/equinox-sig-fx.py --check OUT.png  contact sheet of the built sheets on the field colour
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
OUT = ROOT / 'assets/femc/equinox/battle/art/revamp/skill'
CELL = 320
PAD = 6
HAZE = {'sig-yunjin-spirit-bells': 40, 'sig-hanni-twin-gale': 30, 'sig-yukari-gale-arrow': 30}


def sources():
    got = {}
    for p in sorted(SRC.rglob('eq-fx-*.png')):
        if p.name.startswith('DO-NOT-OPEN') or any(q.startswith('DO-NOT-OPEN') for q in p.parts): continue
        if any(q.lower().startswith(('old', 'replaced')) for q in p.relative_to(SRC).parts[:-1]): continue  # swapped-out originals
        n = p.name[6:-4]
        if n.startswith(('sig-', 'mark-', 'more-')): got.setdefault(n, p)  # more-: fx-more.js (demo 175, EQUINOX-ART-TODO 105)
    return got


def load_soft(p, haze=0):
    a = np.asarray(Image.open(p).convert('RGBA')).copy()
    if haze: a[a[..., 3] <= haze, 3] = 0
    al = a[..., 3]
    keep = nd.binary_dilation(al > 60, iterations=14)
    gone = ((~keep) | (al <= 8)) & (al > 0); a[gone, 3] = 0
    a[a[..., 3] >= 245, 3] = 255
    return a


def cells_of(a):
    H, W = a.shape[:2]
    return [(round(c * W / 3), round(r * H / 2), round((c + 1) * W / 3), round((r + 1) * H / 2)) for r in range(2) for c in range(3)]


def cut(n, p):
    warn = []
    a = load_soft(p, HAZE.get(n, 0))
    r = a.shape[1] / a.shape[0]
    if not 1.4 < r < 1.6: warn.append(f'{a.shape[1]} x {a.shape[0]} is not 3 x 2')
    cells = cells_of(a); half = 0
    for k, (x0, y0, x1, y1) in enumerate(cells):
        c = a[y0:y1, x0:x1]; ys, xs = np.nonzero(c[..., 3] > 24)
        if not len(xs): warn.append(f'frame {k + 1} empty'); continue
        cw, ch = x1 - x0, y1 - y0
        half = max(half, cw / 2 - xs.min(), xs.max() + 1 - cw / 2, ch / 2 - ys.min(), ys.max() + 1 - ch / 2)
        m = c[..., 3] > 128
        if m[0].sum() > 2 or m[-1].sum() > 2 or m[:, 0].sum() > 2 or m[:, -1].sum() > 2: warn.append(f'frame {k + 1} touches its cell edge')
    half = int(np.ceil(half + PAD)); S = 2 * half
    sheet = np.zeros((CELL * 2, CELL * 3, 4), np.uint8)
    for k, (x0, y0, x1, y1) in enumerate(cells):
        cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
        fr = np.zeros((S, S, 4), np.uint8)
        X0, Y0, X1, Y1 = max(cx - half, x0), max(cy - half, y0), min(cx + half, x1), min(cy + half, y1)
        fr[Y0 - (cy - half):Y1 - (cy - half), X0 - (cx - half):X1 - (cx - half)] = a[Y0:Y1, X0:X1]
        fr = np.asarray(Image.fromarray(fr).resize((CELL, CELL), Image.LANCZOS)).copy(); fr[fr[..., 3] <= 6, 3] = 0
        sheet[(k // 3) * CELL:(k // 3 + 1) * CELL, (k % 3) * CELL:(k % 3 + 1) * CELL] = fr
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray(sheet).save(OUT / f'{n}.webp', 'WEBP', quality=90, method=6)
    print(f'  {p.name} -> skill/{n}.webp ({S} px frames -> {CELL})' + (f'  !! {"; ".join(warn)}' if warn else ''))


def check(out):
    files = sorted(OUT.glob('sig-*.webp')) + sorted(OUT.glob('mark-*.webp')) + sorted(OUT.glob('more-*.webp'))
    tw = 360; th = 240; cols = 4
    img = Image.new('RGB', (cols * tw, ((len(files) + cols - 1) // cols) * (th + 14)), (24, 10, 16))
    from PIL import ImageDraw
    d = ImageDraw.Draw(img)
    for i, f in enumerate(files):
        s = Image.open(f).convert('RGBA'); s.thumbnail((tw, th))
        x, y = (i % cols) * tw, (i // cols) * (th + 14)
        img.paste(s, (x, y + 14), s); d.text((x + 4, y), f.stem, fill=(240, 230, 220))
    img.save(out); print(out)


if __name__ == '__main__':
    args = sys.argv[1:]
    if args[:1] == ['--check']: check(args[1]); sys.exit()
    src = sources()
    for n in (args or sorted(src)):
        if n not in src: print(f'  missing: eq-fx-{n}.png'); continue
        cut(n, src[n])
