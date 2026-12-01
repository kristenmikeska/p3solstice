#!/usr/bin/env python3
"""Equinox's stat cut-ins (EQUINOX-ART-TODO 58A-J, EQUINOX-ART-WIRING 58; art batch 214, Nov 30 2026): Solar's six-frame sheets
cut for equinox/statup.js. Kat's sources are ONLY read (never moved, renamed or rewritten): eq-statup-<stat>[-hi].png in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).

  python3 tools/equinox-statup.py [STAT ...] [--preview DIR]     (default: all five stats; each stat's -hi sheet goes with it)

IN   eq-statup-<stat>.png and eq-statup-<stat>-hi.png: 3 x 2, transparent, six frames of one small action read left to right,
     top to bottom; Solar chest-up, the bust cut flat at the bottom of every cell.
OUT  assets/femc/equinox/art/statup/<stat>-0..5.webp and <stat>-hi-0..5.webp (q92 alpha, method 6), and art/statup/index.js
     (window.EQX_STATUP = { <stat>: 6, "<stat>-hi": 6, ... }: the stats whose frames are here).
HOW  - haze: anything more than 6 px from alpha > 128 is cleared in our copy (equinox-trip.py clean(); every sheet had a faint
       alpha 1-20 glow round her).
     - grid: rows split at the empty band nearest the middle, columns at the empty bands nearest the thirds (asserted).
     - one canvas per STAT (both its sheets on it, so the -hi frames sit exactly where the first sheet's do): no rescale (the
       sheets are drawn at one size); each frame is placed by its head: the top ~45% of its ink (hair and face) template-matched
       against frame 0 of the stat's first sheet for x; y keeps the flat bust cut on the canvas bottom (the head may bob a few
       px, as drawn; the match's y is printed so a frame drawn higher or lower shows up). Never re-centred on its own box,
       never cropped: the canvas is the union of every placed frame, widened / heightened to statup.js's 899:992 box
       (`.eqx-su .fig`, object-fit contain, bottom centre), centred on frame 0's head.
"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
import cv2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
OUT = ROOT / 'assets/femc/equinox/art/statup'
STATS = ['knowledge', 'courage', 'proficiency', 'charm', 'kindness']
ASPECT = 899 / 992


def clean(a):
    from scipy import ndimage as nd
    a = a.copy(); al = a[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=6)
    gone = (~keep) & (al > 0)
    a[gone, 3] = 0
    return a, gone.mean()


def runs(v):
    r, s = [], None
    for i, x in enumerate(v):
        if x and s is None: s = i
        if not x and s is not None: r.append((s, i)); s = None
    if s is not None: r.append((s, len(v)))
    return r


def cells(a):
    """the six cells (reading order) as RGBA arrays cropped to the grid, plus their ink boxes"""
    H, W = a.shape[:2]; m = a[..., 3] > 20
    gaps_r = [r for r in runs(~m.any(1)) if 0 < r[0] and r[1] < H]
    ycut = min(gaps_r, key=lambda r: abs((r[0] + r[1]) / 2 - H / 2)); ycut = (ycut[0] + ycut[1]) // 2
    out = []
    for y0, y1 in ((0, ycut), (ycut, H)):
        band = m[y0:y1]
        gaps_c = [r for r in runs(~band.any(0)) if 0 < r[0] and r[1] < W]
        xs = []
        for t in (W / 3, 2 * W / 3):
            g = min(gaps_c, key=lambda r: abs((r[0] + r[1]) / 2 - t))
            assert abs((g[0] + g[1]) / 2 - t) < W * 0.08, ('no column gap near', t, gaps_c)
            xs.append((g[0] + g[1]) // 2)
        for x0, x1 in ((0, xs[0]), (xs[0], xs[1]), (xs[1], W)):
            c = a[y0:y1, x0:x1]; cm = c[..., 3] > 20
            ys, xx = np.nonzero(cm)
            out.append((c, (int(xx.min()), int(ys.min()), int(xx.max()) + 1, int(ys.max()) + 1)))
    return out


def gray(c):
    """luminance over mid grey (so dark hair reads against the empty background)"""
    rgb = c[..., :3].astype(np.float32); al = c[..., 3:4].astype(np.float32) / 255
    return (rgb.mean(2, keepdims=True) * al + 128 * (1 - al))[..., 0].astype(np.float32)


def place(ref, refbox, c, box):
    """x offset (frame px -> ref px) by matching the ref's head region; also the match's own y offset (for the report)"""
    x0, y0, x1, y1 = refbox; hh = int((y1 - y0) * 0.45)
    tpl = gray(ref)[y0:y0 + hh, x0:x1]
    P = 80; g = np.pad(gray(c), P, constant_values=128)
    r = cv2.matchTemplate(g, tpl, cv2.TM_CCOEFF_NORMED); _, score, _, (mx, my) = cv2.minMaxLoc(r)
    # template's top-left (x0, y0) in ref sits at (mx - P, my - P) in the frame
    return x0 - (mx - P), y0 - (my - P), score


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); del a[i:i + 2]; pv.mkdir(parents=True, exist_ok=True)
    stats = a or STATS
    OUT.mkdir(parents=True, exist_ok=True)
    idx_path = OUT / 'index.js'
    have = {}
    for stat in stats:
        sheets = [(k, ew.src_one(f'eq-statup-{k}.png')) for k in (stat, f'{stat}-hi')]
        sheets = [(k, p) for k, p in sheets if p]
        if not sheets: continue
        frames = []   # (key, i, cell array, dx, dy) in the stat's canvas coordinates before the final offset
        ref = refbox = None
        for key, p in sheets:
            arr, frac = clean(np.asarray(Image.open(p).convert('RGBA')))
            cs = cells(arr)
            if ref is None: ref, refbox = cs[0]
            for i, (c, box) in enumerate(cs):
                fx, fy_match, score = place(ref, refbox, c, box)
                # y: the flat bust cut on the ref's bust cut
                fy = refbox[3] - box[3]
                frames.append((key, i, c, fx, fy))
                print(f'{key}-{i}: x {fx:+d}  y {fy:+d} (head match y {fy_match:+d}, score {score:.2f})')
            print(f'  {p.name}: haze cleared {frac * 100:.1f}% of the picture')
        # union of every placed frame's ink
        boxes = [cells_box(f[2]) for f in frames]
        L = min(f[3] + b[0] for f, b in zip(frames, boxes)); R = max(f[3] + b[2] for f, b in zip(frames, boxes))
        T = min(f[4] + b[1] for f, b in zip(frames, boxes)); B = max(f[4] + b[3] for f, b in zip(frames, boxes))
        hx = (refbox[0] + refbox[2]) / 2   # frame 0's head / body centre
        half = max(hx - L, R - hx) + 4; W = int(np.ceil(2 * half)); H = B - T + 4
        if W / H > ASPECT: H = int(np.ceil(W / ASPECT))
        else: W = int(np.ceil(H * ASPECT)); half = W / 2
        ox, oy = int(round(half - hx)), H - B   # canvas = frame coords + (ox, oy); bust cut on the bottom row
        for (key, i, c, fx, fy), b in zip(frames, boxes):
            cv = np.zeros((H, W, 4), np.uint8)
            x, y = fx + ox, fy + oy
            sx0, sy0 = max(0, -x), max(0, -y); dx0, dy0 = max(0, x), max(0, y)
            w = min(c.shape[1] - sx0, W - dx0); h = min(c.shape[0] - sy0, H - dy0)
            src = c[sy0:sy0 + h, sx0:sx0 + w]
            # nothing of her may fall off the canvas
            assert (c[..., 3] > 20).sum() == (src[..., 3] > 20).sum(), f'{key}-{i} cropped'
            cv[dy0:dy0 + h, dx0:dx0 + w] = src
            Image.fromarray(cv).save(OUT / f'{key}-{i}.webp', 'WEBP', quality=92, method=6)
            have[key] = i + 1
        print(f'{stat}: canvas {W} x {H} ({len(frames)} frames)')
        if pv:
            n = len(frames); th = 300; tw = int(th * W / H)
            s = Image.new('RGBA', (tw * 6, th * ((n + 5) // 6)), (70, 60, 60, 255))
            for k, (key, i, *_r) in enumerate(frames):
                im = Image.open(OUT / f'{key}-{i}.webp').resize((tw, th))
                s.alpha_composite(im, ((k % 6) * tw, (k // 6) * th))
            s.convert('RGB').save(pv / f'statup-{stat}.png')
    old = ew.read_js(idx_path, 'EQX_STATUP') if idx_path.exists() else {}
    old.update(have)
    head = idx_path.read_text().split('window.EQX_STATUP')[0] if idx_path.exists() else ''
    idx_path.write_text(head + 'window.EQX_STATUP = ' + json.dumps(old) + ';\n')
    print('wrote', idx_path, old)


def cells_box(c):
    ys, xs = np.nonzero(c[..., 3] > 20)
    return (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)


if __name__ == '__main__':
    main()
