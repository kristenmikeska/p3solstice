#!/usr/bin/env python3
"""Persona 3: Equinox's map room icons: blood-red copies of Kat's Solstice ones (assets/femc/battle/art/icons/room-*.webp →
assets/femc/equinox/art/icons/). Blues, greens, cyans and purples (hue 75-345°) turn to the red side at the same lightness;
yellows are toned down toward bone-gold (gold only as an accent); reds and oranges stay. Originals untouched.
equinox/battle-ui.js points the map's <image> icons here inside an Equinox game. Run again if Kat redraws an icon:
    python3 tools/equinox-icons.py"""
import glob, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'assets/femc/battle/art/icons'), os.path.join(ROOT, 'assets/femc/equinox/art/icons')


def recolour(im):
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3:]
    hsv = np.asarray(Image.fromarray((rgb * 255).astype(np.uint8)).convert('HSV')).astype(np.float32) / 255
    h, s, v = hsv[..., 0] * 360, hsv[..., 1], hsv[..., 2]
    cool = (h >= 75) & (h <= 345) & (s > .12)
    yel = (h >= 40) & (h < 75) & (s > .12)
    h2 = np.where(cool, 354, np.where(yel, 38, h))
    s2 = np.where(cool, np.minimum(1, s * 1.05), np.where(yel, s * .55, s))
    v2 = np.where(cool, v * .92, v)
    out = Image.merge('HSV', [Image.fromarray(np.clip(x, 0, 255).astype(np.uint8)) for x in (h2 / 360 * 255, s2 * 255, v2 * 255)]).convert('RGB')
    o = np.concatenate([np.asarray(out).astype(np.float32) / 255, al], -1)
    return Image.fromarray((o * 255).astype(np.uint8))


os.makedirs(OUT, exist_ok=True)
for f in sorted(glob.glob(os.path.join(SRC, 'room-*.webp'))):
    recolour(Image.open(f)).save(os.path.join(OUT, os.path.basename(f)), 'WEBP', quality=90)
    print(os.path.basename(f))
