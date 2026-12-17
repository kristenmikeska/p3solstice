#!/usr/bin/env python3
"""Equinox's safe room in the Well (idea 21, EQUINOX-ART-TODO / EQUINOX-ART-WIRING section 45, art batch 204, Nov 28 2026).
Kat's sources are ONLY read (never moved, renamed or rewritten): the loose eq-saferoom-*.png and eq-sit-*.png files at the top
of ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/. Re-run it any time new pictures land; whatever is there gets cut,
and the index tells the game what exists, so a new eq-sit-wall-<id>.png (or a missing eq-sit-lantern-<id>.png) just works.

  python3 tools/equinox-saferoom.py                 cut everything found, rewrite saferoom/index.js
  add  --preview DIR                                also write a contact sheet (every sitter over a red ground line) into DIR

OUT -> assets/femc/equinox/art/saferoom/
  eq-saferoom-upper.png   45V, opaque 16:9 (view A, around the lantern)   -> eq-saferoom-upper.webp (RGB q86, native size)
  eq-saferoom-deep.png    45W, opaque 16:9 (view B, backs to the wall)    -> eq-saferoom-deep.webp  (RGB q86, native size)
  eq-saferoom-lip.png     45X, transparent 16:9 foreground lip            -> eq-saferoom-lip.webp   (alpha q92, native size)
  eq-saferoom-lantern.png 45Y, 3 x 2 sheet: guttering → brightest, out    -> eq-saferoom-lantern-0..5.webp (5 = out)
  eq-saferoom-eyes.png    45Z, 3 x 2 sheet of eyes in the dark            -> eq-saferoom-eyes-0..5.webp
  Both sheets: cells cut at equal thirds / halves, then every cell cropped to the UNION of the cells' alpha boxes (so the
  lantern keeps one ground line and one centre across its six frames).
  eq-sit-lantern-<id>.png 45AA, 1:1 transparent sitter facing right      -> sit/<id>-lantern.webp (alpha q92, native size)
  eq-sit-wall-<id>.png    45AB, 1:1 transparent sitter facing right      -> sit/<id>-wall.webp    (alpha q92, native size)

window.EQX_SAFEROOM_INDEX = {
  room:    { upper, deep, lip: "<v>" | absent }                  each picture that exists, with its cache version (source hash)
  lantern: { n, w, h, gy, v }     eyes: { n, w, h, v }           frame canvas; gy = the lantern's base row
  sit:     { "<id>": { lantern: { w, h, gy, top, ax, v }, wall: { ... } } }
           gy the lowest body row (alpha > 40), top the head's top row, ax the torso's centre x (median x of the middle third
           of the body's rows): the game scales a sitter by (gy - top) and stands it on the seat's ground line at ax.
  watch:   { "<id>": { src, w, h, gy, top, ax } }                 fighters with NO sitting picture yet: the standing picture the
           room uses for them (keeping watch at the edge): their Well walk idle frame 0, else walk frame 0, else their Equinox
           battle pose frame 0, all already in the repo (measured the same way). Dropped once a sitting picture exists.
}
"""
import hashlib, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
OUT = ROOT / 'assets/femc/equinox/art/saferoom'
WALK = ROOT / 'assets/femc/equinox/art/walk'
POSES = ROOT / 'assets/femc/equinox/art/poses'
IDS = ['solar', 'haechan', 'akihiko', 'mitsuru', 'yukari', 'junpei', 'aigis', 'ken', 'koromaru', 'shinjiro', 'jungwon',
       'jihoon', 'minji', 'yunjin', 'hyein', 'hanni',
       'chaewon', 'sakura', 'kazuha', 'eunchae']   # art batch 248 (Dec 16): the awakened girls' sitters (45AA / 45AB); no one reads them yet


def find(name):
    # top of the folder first; Kat files finished sources into subfolders (Nov 29: 'equinox battle/', 'equinox portraits:sheets/<id>/'),
    # so fall back to the first match below it (read only, nothing moved)
    p = SRC / name
    if p.exists():
        return p
    hits = sorted(SRC.rglob(name))
    return hits[0] if hits else p


def ver(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()[:8]


def save(im, path, q):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6)


def measure(im):
    a = np.array(im.convert('RGBA').getchannel('A')) > 40
    rows = np.where(a.any(1))[0]
    if not len(rows):
        return None
    top, gy = int(rows[0]), int(rows[-1])
    h = gy - top
    mid = a[top + h // 3: top + 2 * h // 3]
    xs = np.where(mid)[1]
    ax = int(np.median(xs)) if len(xs) else im.width // 2
    return {'w': im.width, 'h': im.height, 'gy': gy, 'top': top, 'ax': ax}


def sheet(src, name):
    im = Image.open(src).convert('RGBA')
    cw, ch = im.width // 3, im.height // 2
    cells = [im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)) for r in range(2) for c in range(3)]
    boxes = [c.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox() for c in cells]
    boxes = [b for b in boxes if b]
    u = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
    pad = 4
    u = (max(0, u[0] - pad), max(0, u[1] - pad), min(cw, u[2] + pad), min(ch, u[3] + pad))
    out = [c.crop(u) for c in cells]
    for i, c in enumerate(out):
        save(c, OUT / f'{name}-{i}.webp', 92)
    gy = None
    a = np.array(out[0].getchannel('A')) > 40
    rows = np.where(a.any(1))[0]
    if len(rows):
        gy = int(rows[-1])
    return {'n': 6, 'w': out[0].width, 'h': out[0].height, 'gy': gy, 'v': ver(src)}


def main():
    args = sys.argv[1:]
    prev = None
    if '--preview' in args:
        prev = Path(args[args.index('--preview') + 1])
        prev.mkdir(parents=True, exist_ok=True)
    idx = {'room': {}, 'sit': {}, 'watch': {}}
    for k, q in (('upper', 86), ('deep', 86), ('lip', 92)):
        p = find(f'eq-saferoom-{k}.png')
        if p.exists():
            im = Image.open(p)
            save(im.convert('RGBA' if k == 'lip' else 'RGB'), OUT / f'eq-saferoom-{k}.webp', q)
            idx['room'][k] = ver(p)
    for k in ('lantern', 'eyes'):
        p = find(f'eq-saferoom-{k}.png')
        if p.exists():
            idx[k] = sheet(p, f'eq-saferoom-{k}')
    shots = []
    for i in IDS:
        for kind in ('lantern', 'wall'):
            p = find(f'eq-sit-{kind}-{i}.png')
            if not p.exists():
                continue
            im = Image.open(p).convert('RGBA')
            save(im, OUT / 'sit' / f'{i}-{kind}.webp', 92)
            m = measure(im)
            m['v'] = ver(p)
            idx['sit'].setdefault(i, {})[kind] = m
            shots.append((f'{i}-{kind}', im, m))
    for i in IDS:
        if i in idx['sit']:
            continue
        for f in (WALK / f'{i}-idle-0.webp', WALK / f'{i}-walk-0.webp', POSES / f'{i}-pose-0.webp'):
            if f.exists():
                im = Image.open(f)
                m = measure(im)
                m['src'] = str(f.relative_to(ROOT))
                idx['watch'][i] = m
                shots.append((f'{i}-watch', im.convert('RGBA'), m))
                break
    lines = []
    for k in ('room', 'lantern', 'eyes'):
        if k in idx:
            lines.append(f'  "{k}": {jdump(idx[k])},')
    lines.append('  "sit": {')
    lines += [f'    "{i}": {jdump(v)},' for i, v in idx['sit'].items()]
    lines.append('  },')
    lines.append('  "watch": {')
    lines += [f'    "{i}": {jdump(v)},' for i, v in idx['watch'].items()]
    lines.append('  }')
    head = ('/* Persona 3: Equinox · the safe room\'s pictures (idea 21, art batch 204). Written by tools/equinox-saferoom.py, never by hand\n'
            '   (its header documents every field; re-run it when new eq-saferoom-* / eq-sit-* pictures land). Read by\n'
            '   assets/femc/equinox/battle/saferoom.js. */\n')
    body = 'window.EQX_SAFEROOM_INDEX = {\n' + '\n'.join(lines).replace(',\n  }', '\n  }') + '\n};\n'
    (OUT / 'index.js').write_text(head + body)
    print('room', idx['room'], 'lantern', 'lantern' in idx, 'eyes', 'eyes' in idx)
    print('sit', {k: list(v) for k, v in idx['sit'].items()})
    print('watch', list(idx['watch']))
    if prev and shots:
        W, H = 260, 300
        sh = Image.new('RGB', (W * 6, H * ((len(shots) + 5) // 6)), (90, 20, 24))
        d = ImageDraw.Draw(sh)
        for n, (name, im, m) in enumerate(shots):
            fig = max(1, m['gy'] - m['top'])
            k = 220 / fig
            t = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))))
            ox, oy = (n % 6) * W + W // 2 - int(m['ax'] * k), (n // 6) * H + 250 - int(m['gy'] * k)
            sh.paste(t, (ox, oy), t)
            d.line([((n % 6) * W, (n // 6) * H + 250), ((n % 6) * W + W, (n // 6) * H + 250)], fill=(255, 60, 60))
            d.text(((n % 6) * W + 6, (n // 6) * H + 270), name, fill=(255, 255, 255))
        sh.save(prev / 'saferoom-sitters.png')


def jdump(o):
    import json
    return json.dumps(o, separators=(', ', ': '))


if __name__ == '__main__':
    main()
