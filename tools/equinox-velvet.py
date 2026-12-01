#!/usr/bin/env python3
"""Equinox's Velvet Door opening (EQUINOX-ART-TODO / -WIRING section 61, Dec 1 2026): the converter.
Kat's sources are ONLY read (never moved, renamed or rewritten): the loose eq-velvet-*.png files at the top of
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/. Re-run any time; a missing source is skipped (and said so).

  python3 tools/equinox-velvet.py            convert everything found
  add  --preview DIR                         also write a contact sheet (the doors, the key on red, the three blink strips)

OUT -> assets/femc/equinox/art/velvet/ (played by assets/femc/equinox/velvet.js)
  eq-velvet-door-1/2/3.png  (1672 x 941, opaque)  -> door-1..3.webp   cropped to exact 16:9 (one row off the bottom), 1600 x 900, q86
  eq-velvet-key.png         (724 x 2172, RGBA)    -> key.webp         alpha haze (<= HAZE) cleared, trimmed, then padded left-right so
                                                                       the SHAFT sits on the exact middle column (velvet.js turns the
                                                                       key about the bottom centre = the bit's tip in the keyhole);
                                                                       1000 px tall, q86 with alpha
  eq-velvet-blink.png       (1448 x 1086, opaque) -> blink-0..2.webp  three stacked 4:1 strips (open, half, closed) with thin black
                                                                       gaps and a thin black frame: each strip found between the dark
                                                                       gap rows, cut with ONE box (same offset in every strip, so the
                                                                       face never jumps), trimmed to exact 4:1, 1416 x 354, q86
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
OUT = ROOT / 'assets/femc/equinox/art/velvet'
Q = 86
HAZE = 8          # key: alpha at or below this is ChatGPT's haze -> 0
KEY_H = 1000      # key output height (px)
DOOR = (1600, 900)


def doors():
    out = []
    for i in (1, 2, 3):
        p = SRC / f'eq-velvet-door-{i}.png'
        if not p.exists(): print('  missing', p.name); continue
        im = Image.open(p).convert('RGB')
        w, h = im.size
        cw, ch = (w, round(w * 9 / 16)) if w * 9 / 16 <= h else (round(h * 16 / 9), h)
        x0, y0 = (w - cw) // 2, 0                       # keep the top (the door's lintel glow); drop rows off the bottom
        im = im.crop((x0, y0, x0 + cw, y0 + ch)).resize(DOOR, Image.LANCZOS)
        d = OUT / f'door-{i}.webp'; im.save(d, 'WEBP', quality=Q, method=6); out.append(d)
        print(f'  {p.name} ({w}x{h}) -> {d.name} {DOOR[0]}x{DOOR[1]}')
    return out


def key():
    p = SRC / 'eq-velvet-key.png'
    if not p.exists(): print('  missing', p.name); return []
    im = Image.open(p).convert('RGBA')
    a = np.asarray(im).copy()
    al = a[..., 3]
    al[al <= HAZE] = 0
    a[al == 0] = 0
    ys, xs = np.where(al > 0)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    # the shaft: a solid run across the row 62% of the way down the key (below the bow, above the bit)
    row = al[y0 + int((y1 - y0) * .62)]
    sx = np.where(row > 128)[0]
    mid = (sx.min() + sx.max() + 1) / 2
    half = int(np.ceil(max(mid - x0, x1 - mid)))
    L, R = int(round(mid - half)), int(round(mid + half))
    canvas = np.zeros((y1 - y0, R - L, 4), np.uint8)
    sl, sr = max(L, 0), min(R, a.shape[1])
    canvas[:, sl - L:sr - L] = a[y0:y1, sl:sr]
    k = Image.fromarray(canvas)
    k = k.resize((max(1, round(k.width * KEY_H / k.height)), KEY_H), Image.LANCZOS)
    d = OUT / 'key.webp'; k.save(d, 'WEBP', quality=Q, method=6)
    print(f'  {p.name} ({im.width}x{im.height}) -> {d.name} {k.width}x{k.height} (haze <= {HAZE} cleared; shaft centred, was x {mid:.0f})')
    return [d]


def blink():
    p = SRC / 'eq-velvet-blink.png'
    if not p.exists(): print('  missing', p.name); return []
    im = Image.open(p).convert('RGB')
    g = np.asarray(im.convert('L')).astype(float)
    H, W = g.shape
    rows = g.mean(1) < 20                              # the black frame / gap rows
    bands, y = [], 0
    while y < H:
        if rows[y]: y += 1; continue
        s = y
        while y < H and not rows[y]: y += 1
        if y - s > H / 6: bands.append((s, y))
    if len(bands) != 3:
        print(f'  {p.name}: expected 3 strips, found {len(bands)} ({bands}); not cut'); return []
    cols = g.mean(0) < 8
    lx = next(x for x in range(W) if not cols[x]); rx = W - next(x for x in range(W) if not cols[W - 1 - x])
    inset = 2                                          # past the anti-aliased edge of the gaps / frame
    h = min(b - a for a, b in bands) - 2 * inset
    w = min(rx - lx - 2 * inset, 4 * h)
    h = w // 4; w = 4 * h
    x0 = (lx + rx - w) // 2
    out = []
    for i, (a, b) in enumerate(bands):
        y0 = a + inset + ((b - a - 2 * inset) - h) // 2
        st = im.crop((x0, y0, x0 + w, y0 + h))
        d = OUT / f'blink-{i}.webp'; st.save(d, 'WEBP', quality=Q, method=6); out.append(d)
        print(f'  {p.name} strip {i + 1} (rows {a}-{b}) -> {d.name} {w}x{h} at ({x0},{y0})')
    return out


def preview(dirp, files):
    dirp = Path(dirp); dirp.mkdir(parents=True, exist_ok=True)
    tiles = []
    for f in files:
        im = Image.open(f).convert('RGBA'); im.thumbnail((640, 360))
        bg = Image.new('RGBA', im.size, (143, 11, 31, 255) if f.name == 'key.webp' else (10, 3, 4, 255)); bg.alpha_composite(im)
        tiles.append(bg.convert('RGB'))
    if not tiles: return
    Wd = max(t.width for t in tiles); Ht = sum(t.height + 8 for t in tiles)
    sheet = Image.new('RGB', (Wd, Ht), (30, 8, 10)); y = 0
    for t in tiles: sheet.paste(t, (0, y)); y += t.height + 8
    sheet.save(dirp / 'velvet-preview.jpg', quality=85); print('  preview ->', dirp / 'velvet-preview.jpg')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    print('Velvet Door ->', OUT.relative_to(ROOT))
    files = doors() + key() + blink()
    if '--preview' in sys.argv: preview(sys.argv[sys.argv.index('--preview') + 1], files)
