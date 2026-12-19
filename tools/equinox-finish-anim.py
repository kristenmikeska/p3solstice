#!/usr/bin/env python3
"""Equinox: cut a fighter's moving-finish frames (EQUINOX-ART-TODO 88) onto its finish card canvas.

  python3 tools/equinox-finish-anim.py <who> [<who> ...]

Reads Kat's `Femc Mode Images/Equinox/eq-finish-anim-<who>-<n>-<slug>.png` (n 1 wind-up, 2 strike, 3 breath in, 4 breath out)
and writes `assets/femc/equinox/battle/art/revamp/finish/anim/<who>-1..5.webp` on the canvas of `finish/<who>.webp` (the still
cut-out): 1 wind-up, 2 strike, 3 the still cut itself (the landing), 4 breath in, 5 breath out (battle-art.js ANIM plays 1-5, then
crossfades 4/5). One transform per fighter: the breath-in frame (the still pose) is fitted onto the cut by its alpha box (height,
then bottom and centre), and every frame of that fighter gets the same scale and offset, since they were all drawn with the
breath-in's framing. Then add the fighter to ANIM in battle-art.js (the tool prints the list it would use).
"""
import sys, glob, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.expanduser('~/Documents/UniverseHub-Images/Femc Mode Images/Equinox')
OUT = os.path.join(ROOT, 'assets/femc/equinox/battle/art/revamp/finish')

def frame(who, n):
    L = sorted(glob.glob(f'{SRC}/eq-finish-anim-{who}-{n}-*.png'))
    return Image.open(L[0]).convert('RGBA') if L else None

def box(im, th=24):
    return im.split()[-1].point(lambda a: 255 if a > th else 0).getbbox()

def cut(who):
    still = Image.open(f'{OUT}/{who}.webp').convert('RGBA')
    W, H = still.size
    f = {n: frame(who, n) for n in (1, 2, 3, 4)}
    if not all(f.values()):
        print(who, 'missing frames', [n for n, v in f.items() if not v]); return False
    sb, fb = box(still), box(f[3])
    k = (sb[3] - sb[1]) / (fb[3] - fb[1])
    cx_s, cx_f = (sb[0] + sb[2]) / 2, (fb[0] + fb[2]) / 2
    def place(im):
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        x, y = round(cx_s - cx_f * k), round(sb[3] - fb[3] * k)
        c.paste(im, (x, y), im)
        return c
    os.makedirs(f'{OUT}/anim', exist_ok=True)
    seq = {1: place(f[1]), 2: place(f[2]), 3: still, 4: place(f[3]), 5: place(f[4])}
    for n, im in seq.items():
        im.save(f'{OUT}/anim/{who}-{n}.webp', 'WEBP', quality=90, method=6)
    print(who, 'scale %.3f' % k, 'ok')
    return True

if __name__ == '__main__':
    done = [w for w in sys.argv[1:] if cut(w)]
    print('ANIM add:', ', '.join(f'{w!r}: 1' if '-' in w else f'{w}: 1' for w in done))
