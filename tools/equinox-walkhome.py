#!/usr/bin/env python3
"""Equinox's walk home after the Well ("the hour ends", demo 126 look B; EQUINOX-ART-TODO 62, Dec 1 2026).
Kat's sources are ONLY read (never moved, renamed or rewritten): the loose eq-walkhome-*.png files at the top of
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/. Re-run it any time a picture is replaced.

  python3 tools/equinox-walkhome.py                 convert everything found, rewrite walkhome/index.js
  add  --preview DIR                                also write the floor tiled twice (seam in the middle) into DIR

OUT -> assets/femc/equinox/art/walkhome/
  eq-walkhome-street.png       62A, opaque 16:9 side-on street, normal night  -> eq-walkhome-street.webp      (RGB q86, native size)
  eq-walkhome-street-dark.png  62B, the same street in the Dark Hour red      -> eq-walkhome-street-dark.webp (RGB q86, native size)
  eq-walkhome-floor.png        62C, transparent pavement strip                 -> eq-walkhome-floor.webp       (alpha q92)
    The floor: haze cleared (alpha <= 8 -> 0: the stray specks and the faint line above the back edge), the body made solid
    (alpha >= 236 -> 255: the source is ~253 all over, which lets the street show through), trimmed to the pavement's rows,
    and made to tile: the brightness step between its right and left ends is measured per row (blurred down the rows) and
    eased out over RAMP px at each end, so the ends meet without ghosting any slab joint (a crossfade would double them).
  The two streets are checked for line-up (edge correlation, +-3 px); the result is printed. They are NOT shifted.

window.EQX_WALKHOME = {
  street: { w, h, v }, dark: { w, h, v },            v = cache version (the source's hash); absent when the source is missing
  floor:  { w, h, v, walk }                          walk = the row (px of the trimmed strip) the party's feet stand on:
                                                     40% of the way from the back edge to the kerb's top line
}
"""
import hashlib, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
OUT = ROOT / 'assets/femc/equinox/art/walkhome'
RAMP = 220


def ver(p):
    return hashlib.sha1(p.read_bytes()).hexdigest()[:8]


def edges(im):
    x = np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES), dtype=float)
    return (x - x.mean()) / (x.std() + 1e-6)


def lineup(a, b):
    if a.size != b.size:
        print(f'  ! the two streets differ in size: {a.size} vs {b.size}')
        return
    A, B = edges(a), edges(b)
    H, W = A.shape
    best = []
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            best.append(((A[3:H - 3, 3:W - 3] * B[3 + dy:H - 3 + dy, 3 + dx:W - 3 + dx]).mean(), dx, dy))
    best.sort(reverse=True)
    zero = [s for s, dx, dy in best if dx == 0 and dy == 0][0]
    s, dx, dy = best[0]
    print(f'  line-up: best offset dx={dx} dy={dy} (score {s:.4f}; at 0,0 {zero:.4f})'
          + ('  -> they line up' if (dx, dy) == (0, 0) or s - zero < 0.01 else '  -> NOT aligned, look at them'))


def floor(src):
    im = np.asarray(Image.open(src).convert('RGBA')).astype(np.float64)
    a = im[..., 3]
    a[a <= 8] = 0
    a[a >= 236] = 255
    im[..., 3] = a
    H, W = a.shape
    solid = np.where((a > 128).mean(1) > 0.5)[0]
    top = solid[0]
    while top > 0 and (a[top - 1] > 0).mean() > 0.5:   # keep the antialiased back-edge row(s)
        top -= 1
    rows = np.where((a > 0).any(1))[0]
    im = im[top:rows[-1] + 1]
    a = im[..., 3]
    H = im.shape[0]
    # make it tile: per-row colour step between the right end and the left end, smoothed down the rows
    rgb = im[..., :3]
    L, R = rgb[:, :4].mean(1), rgb[:, -4:].mean(1)
    d = L - R
    k = np.ones(9) / 9
    d = np.stack([np.convolve(np.pad(d[:, c], 4, mode='edge'), k, mode='valid') for c in range(3)], 1)
    ramp = np.clip(1 - np.arange(RAMP) / RAMP, 0, 1)[None, :, None]
    rgb[:, :RAMP] -= d[:, None, :] * 0.5 * ramp
    rgb[:, W - RAMP:] += d[:, None, :] * 0.5 * ramp[:, ::-1]
    im[..., :3] = np.clip(rgb, 0, 255)
    out = Image.fromarray(im.round().astype(np.uint8))
    # the kerb's top line: the brightest row band in the lower half
    lum = (rgb * (a[..., None] / 255)).mean((1, 2))
    kerb = H // 2 + int(np.argmax(lum[H // 2:]))
    walk = int(round(kerb * 0.4))
    seam = np.abs(im[:, 0, :3] - im[:, -1, :3]).mean()
    print(f'  floor: trimmed rows {top}..{rows[-1]} -> {W} x {H}; kerb line row {kerb}; feet row {walk}; end-to-end step now {seam:.2f}')
    return out, walk


def main():
    args = sys.argv[1:]
    prev = Path(args[args.index('--preview') + 1]) if '--preview' in args else None
    OUT.mkdir(parents=True, exist_ok=True)
    idx = {}
    s, dk, fl = SRC / 'eq-walkhome-street.png', SRC / 'eq-walkhome-street-dark.png', SRC / 'eq-walkhome-floor.png'
    for key, p, name in (('street', s, 'eq-walkhome-street'), ('dark', dk, 'eq-walkhome-street-dark')):
        if not p.exists():
            print(f'  - {p.name} missing'); continue
        im = Image.open(p).convert('RGB')
        im.save(OUT / f'{name}.webp', 'WEBP', quality=86, method=6)
        idx[key] = {'w': im.width, 'h': im.height, 'v': ver(p)}
        print(f'  {p.name} -> {name}.webp ({im.width} x {im.height}, q86)')
    if s.exists() and dk.exists():
        lineup(Image.open(s), Image.open(dk))
    if fl.exists():
        im, walk = floor(fl)
        im.save(OUT / 'eq-walkhome-floor.webp', 'WEBP', quality=92, method=6, exact=True)
        idx['floor'] = {'w': im.width, 'h': im.height, 'v': ver(fl), 'walk': walk}
        print(f'  {fl.name} -> eq-walkhome-floor.webp ({im.width} x {im.height}, alpha q92)')
        if prev:
            prev.mkdir(parents=True, exist_ok=True)
            t = Image.new('RGBA', (im.width * 2, im.height), (40, 0, 0, 255))
            t.alpha_composite(im, (0, 0)); t.alpha_composite(im, (im.width, 0))
            t.crop((im.width - 500, 0, im.width + 500, im.height)).save(prev / 'walkhome-floor-seam.png')
    else:
        print('  - eq-walkhome-floor.png missing')
    js = ('/* Equinox walk home after the Well (EQUINOX-ART-TODO 62). Written by tools/equinox-walkhome.py, never by hand.\n'
          '   street / dark: the side-on street, normal and in the Dark Hour (same framing); floor: the tiling pavement strip,\n'
          '   walk = the row the party\'s feet stand on. v = cache version (the source\'s hash). */\n'
          'window.EQX_WALKHOME = ' + json.dumps(idx, indent=1) + ';\n')
    (OUT / 'index.js').write_text(js)
    print(f'  wrote {OUT.relative_to(ROOT)}/index.js')


if __name__ == '__main__':
    main()
