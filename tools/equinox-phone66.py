#!/usr/bin/env python3
"""Equinox's phone art, section 66 (EQUINOX-ART-TODO 66A-66S6, 66P1-P9; Dec 1 2026): the wider flip phone, the contact photos,
the sticker packs and emoji, and the photos people send in texts. Kat's sources are ONLY read (never moved, renamed or
rewritten): ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders).

  python3 tools/equinox-phone66.py [phone] [contacts] [stickers] [photos] [--preview DIR]     (default: all four)

IN / OUT
  phone     eq-phone-open-wide.png (66A)   -> assets/femc/equinox/art/phone-open-wide.webp   (trimmed to the art, native size, q92)
            eq-phone-closed-wide.png (66B) -> assets/femc/equinox/art/phone-closed-wide.webp (trimmed, longest side 512, q92)
            Prints the open phone's screen (the flat near-black window) as shares of the trimmed art: equinox/phone.css uses them.
  contacts  eq-contact-<id>.png (66C1-13)  -> assets/femc/equinox/art/phone/contacts/<id>.webp       (512 square, q86: the card)
                                           -> assets/femc/equinox/art/phone/contacts/<id>-face.webp  (256 square round the face,
            q86: the little circles). FACE below = (face centre x, y as shares of the picture, crop side as a share): change a
            number and re-run to move a circle. equinox/phone.js PHOTOS lists the ids (a missing file keeps the old face).
  stickers  eq-stickers-<who>.png (66S1-5, 3 x 3) and eq-emoji.png (66S6, 4 x 3)
            -> assets/femc/game/art/stickers/eq<who>-1..9.webp and eqemoji-1..12.webp (reading order; 256 square, transparent,
            q92). That folder because ui.js stickerSrc reads only there; the eq names never touch Solstice's packs. phone.js
            lists the packs (Equinox only), so a text's `sticker: 'eqhaechan-4'` draws in Equinox and nowhere else.
  photos    eqx-tp-<name>.png (66P1-P9)    -> through tools/femc-text-photos.py as slot tp-equinox-<name> (--no-bump --no-record):
            assets/femc/game/art/texts/equinox/<name>.webp (1080 square, q82) and art/texts/index.js.
HOW
  - haze: anything more than 6 px from alpha > 128 is cleared in our copy (as tools/equinox-statup.py clean()).
  - sticker grids: rows split at the empty band nearest each 1/rows line, then columns the same inside each row (within 8% of
    the line; where figures touch, the thinnest line there instead); each cell trimmed to its ink and centred on a square.
  - --preview DIR writes contact sheets (on grey) of everything cut, to look at.
"""
import subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
ART = ROOT / 'assets/femc/equinox/art'
CONTACTS = ART / 'phone/contacts'
STICKERS = ROOT / 'assets/femc/game/art/stickers'
PEOPLE = ['haechan', 'jungwon', 'minji', 'jihoon', 'yunjin', 'hanni', 'hyein', 'akihiko', 'shinjiro', 'yukari', 'junpei', 'aigis', 'mitsuru',
          # 72E (art batch 237, Dec 11): the friends who text the most
          'jaehyun', 'chenle', 'chaewon', 'fuuka', 'mark', 'cherry', 'kazuha', 'sakura', 'eunchae', 'danielle', 'jaemin', 'sunoo',
          'rio', 'saori', 'mrsoka']
# face centre (x, y) and the circle's side, as shares of the photo (looked at by eye, Dec 1; see the preview sheet)
FACE = {
    'haechan': (.47, .24, .6), 'jungwon': (.50, .26, .6), 'minji': (.45, .22, .6), 'jihoon': (.45, .26, .6),
    'yunjin': (.37, .16, .56), 'hanni': (.55, .22, .6), 'hyein': (.54, .20, .6), 'akihiko': (.45, .23, .6),
    'shinjiro': (.48, .21, .52), 'yukari': (.45, .23, .6), 'junpei': (.55, .27, .6), 'aigis': (.45, .30, .6),
    'mitsuru': (.50, .21, .6),
    **{k: (.50, .30, .6) for k in ['jaehyun', 'chenle', 'chaewon', 'fuuka', 'mark', 'cherry', 'kazuha', 'sakura', 'eunchae', 'danielle', 'jaemin', 'sunoo', 'rio', 'saori', 'mrsoka']},
}
PACKS = [('solar', 3, 3), ('haechan', 3, 3), ('jungwon', 3, 3), ('minji', 3, 3), ('jihoon', 3, 3),
         # 72D (art batch 237, Dec 11): the rest of the cast
         ('hanni', 3, 3), ('yunjin', 3, 3), ('hyein', 3, 3), ('akihiko', 3, 3), ('shinjiro', 3, 3), ('yukari', 3, 3), ('junpei', 3, 3),
         ('mitsuru', 3, 3), ('aigis', 3, 3), ('koromaru', 3, 3),
         # 82 (art batch 248, Dec 16): the awakened girls; cut only, NOT in phone.js's FEMC_STICKERS list until their act is built
         ('chaewon', 3, 3), ('sakura', 3, 3), ('kazuha', 3, 3), ('eunchae', 3, 3)]
PHOTOS = ['crane', 'recorder', 'baduk', 'seawall', 'gulls', 'mannequin', 'stampcard', 'tomatoes', 'stopwatch',
          'koromaru', 'dinner', 'rain-strip', 'cat', 'vending', 'snacks', 'monorail']   # 66P10-16 (batches 236-237)


def src(name):
    p = SRC / name
    if p.exists(): return p
    hits = sorted(SRC.rglob(name))
    if not hits: raise SystemExit(f'missing source: {name}')
    return hits[0]


def clean(a):
    from scipy import ndimage as nd
    a = a.copy(); al = a[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=6)
    gone = (~keep) & (al > 0)
    a[gone, 3] = 0
    return a, gone.mean()


def bbox(m):
    ys, xs = np.nonzero(m)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def save(im, path, q):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6)
    return path


def runs(v):
    r, s = [], None
    for i, x in enumerate(v):
        if x and s is None: s = i
        if not x and s is not None: r.append((s, i)); s = None
    if s is not None: r.append((s, len(v)))
    return r


def cuts(ink, n, size):
    """cut lines for n parts: the middle of the empty band nearest each k/n line (within 8%), else the thinnest line there
    (figures that touch: Minji's sheet)"""
    gaps = [r for r in runs(ink == 0) if 0 < r[0] and r[1] < size]
    out = []
    for k in range(1, n):
        t = size * k / n; near = [g for g in gaps if abs((g[0] + g[1]) / 2 - t) < size * .08]
        if near: g = min(near, key=lambda r: abs((r[0] + r[1]) / 2 - t)); out.append((g[0] + g[1]) // 2)
        else: lo, hi = int(t - size * .08), int(t + size * .08); out.append(lo + int(np.argmin(ink[lo:hi])))
    return [0] + out + [size]


def specks(c):
    """clear bits of a neighbour's outline that crossed the cut line: ink apart from the cell's sticker, under 1% of its ink"""
    from scipy import ndimage as nd
    c = c.copy(); m = c[..., 3] > 20
    lab, n = nd.label(nd.binary_dilation(m, iterations=3))
    if n > 1:
        sz = nd.sum(m, lab, range(1, n + 1))
        for k, v in enumerate(sz, 1):
            if v < sz.max() * .01: c[lab == k, 3] = 0
    return c


def grid(a, cols, rows):
    """rows across the sheet, then each row's own columns; cells in reading order, specks cleared, trimmed to their ink"""
    H, W = a.shape[:2]; m = a[..., 3] > 20
    def trim(c):
        c = specks(c); x0, y0, x1, y1 = bbox(c[..., 3] > 20); return c[y0:y1, x0:x1]
    cells = []
    ys = cuts(m.sum(1), rows, H)
    for y0, y1 in zip(ys, ys[1:]):
        xs = cuts(m[y0:y1].sum(0), cols, W)
        cells += [trim(a[y0:y1, x0:x1]) for x0, x1 in zip(xs, xs[1:])]
    return cells


def phone(made):
    # 66A: the open phone, trimmed to the art; its screen is the largest flat near-black patch
    from scipy import ndimage as nd
    a, f = clean(np.array(Image.open(src('eq-phone-open-wide.png')).convert('RGBA')))
    x0, y0, x1, y1 = bbox(a[..., 3] > 0); a = a[y0:y1, x0:x1]
    dark = (a[..., :3].max(2) < 30) & (a[..., 3] > 200)
    lab, n = nd.label(dark); k = np.argmax(nd.sum(dark, lab, range(1, n + 1))) + 1
    sx0, sy0, sx1, sy1 = bbox(lab == k); H, W = a.shape[:2]
    made.append(save(Image.fromarray(a), ART / 'phone-open-wide.webp', 92))
    print(f'  phone-open-wide.webp {W} x {H} (haze cleared {f * 100:.1f}%)')
    print(f'    screen px {sx0},{sy0} - {sx1},{sy1} ({sx1 - sx0} x {sy1 - sy0}, {(sx1 - sx0) / (sy1 - sy0):.4f} wide per 1 tall)')
    print(f'    shares: x {sx0 / W:.4f} y {sy0 / H:.4f} w {(sx1 - sx0) / W:.4f} h {(sy1 - sy0) / H:.4f}; art {W / H:.4f} wide per 1 tall')
    # 66B: the closed phone
    a, f = clean(np.array(Image.open(src('eq-phone-closed-wide.png')).convert('RGBA')))
    x0, y0, x1, y1 = bbox(a[..., 3] > 0); im = Image.fromarray(a[y0:y1, x0:x1])
    im.thumbnail((512, 512), Image.LANCZOS)
    made.append(save(im, ART / 'phone-closed-wide.webp', 92))
    print(f'  phone-closed-wide.webp {im.width} x {im.height} (haze cleared {f * 100:.1f}%)')


def contacts(made):
    for id in PEOPLE:
        im = Image.open(src(f'eq-contact-{id}.png')).convert('RGB')
        s = min(im.size); im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
        made.append(save(im.resize((512, 512), Image.LANCZOS), CONTACTS / f'{id}.webp', 86))
        fx, fy, side = FACE[id]; d = side * s
        cx = min(max(fx * s, d / 2), s - d / 2); cy = min(max(fy * s, d / 2), s - d / 2)
        box = tuple(int(round(v)) for v in (cx - d / 2, cy - d / 2, cx + d / 2, cy + d / 2))
        made.append(save(im.crop(box).resize((256, 256), Image.LANCZOS), CONTACTS / f'{id}-face.webp', 86))
    print(f'  {len(PEOPLE)} contact photos + face circles -> {CONTACTS.relative_to(ROOT)}')


def stickers(made):
    sheets = [(f'eq-stickers-{w}.png', f'eq{w}', c, r) for w, c, r in PACKS] + [('eq-emoji.png', 'eqemoji', 4, 3)]
    for name, pack, cols, rows in sheets:
        a, f = clean(np.array(Image.open(src(name)).convert('RGBA')))
        cells = grid(a, cols, rows)
        assert len(cells) == cols * rows
        for i, c in enumerate(cells, 1):
            h, w = c.shape[:2]; pad = max(6, max(h, w) // 24); side = max(h, w) + 2 * pad
            can = Image.new('RGBA', (side, side), (0, 0, 0, 0))
            can.alpha_composite(Image.fromarray(c), ((side - w) // 2, (side - h) // 2))
            made.append(save(can.resize((256, 256), Image.LANCZOS), STICKERS / f'{pack}-{i}.webp', 92))
        print(f'  {name}: {len(cells)} -> {pack}-1..{len(cells)}.webp (haze cleared {f * 100:.1f}%)')


def photos(made):
    tool = ROOT / 'tools/femc-text-photos.py'
    for n in PHOTOS:
        r = subprocess.run([sys.executable, str(tool), f'tp-equinox-{n}', str(src(f'eqx-tp-{n}.png')), '--no-bump', '--no-record'],
                           capture_output=True, text=True)
        print('  ' + (r.stdout + r.stderr).strip().replace('\n', '\n  '))
        if r.returncode: raise SystemExit(f'femc-text-photos.py failed on {n}')
        made.append(ROOT / f'assets/femc/game/art/texts/equinox/{n}.webp')


def preview(made, out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    groups = {}
    for p in made: groups.setdefault(p.parent.name, []).append(p)
    for g, files in groups.items():
        size = 300 if g != 'art' else 520; cols = 6 if g != 'art' else 2
        rows = (len(files) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * size, rows * size), (118, 118, 118))
        for i, p in enumerate(files):
            im = Image.open(p).convert('RGBA'); im.thumbnail((size - 10, size - 10))
            t = Image.new('RGBA', im.size, (118, 118, 118, 255)); t.alpha_composite(im)
            sheet.paste(t.convert('RGB'), ((i % cols) * size + 5, (i // cols) * size + 5))
        sheet.save(out / f'sheet-{g}.jpg', quality=88)
        print(f'  preview: {out / f"sheet-{g}.jpg"}')


def main():
    args = sys.argv[1:]; prev = None
    if '--preview' in args: i = args.index('--preview'); prev = args[i + 1]; del args[i:i + 2]
    jobs = args or ['phone', 'contacts', 'stickers', 'photos']
    made = []
    for j in jobs: print(j); {'phone': phone, 'contacts': contacts, 'stickers': stickers, 'photos': photos}[j](made)
    if prev: preview(made, prev)


if __name__ == '__main__':
    main()
