#!/usr/bin/env python3
"""Equinox art cuts for three sections (Dec 1 2026): the New Date knife (EQUINOX-ART-WIRING 59), the emotional cut-in strips
(60) and the shop clerks' faces (63). Kat's sources are ONLY read (never moved, renamed or rewritten), found like every other
Equinox tool (equinox-walk.py src_one: the top of ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/, then its subfolders).

  python3 tools/equinox-cutins-clerks.py [knife] [cutins] [clerks] [--preview DIR]      (default: all three)

KNIFE  eq-knife.png (vertical, transparent, tip down) -> assets/femc/equinox/art/knife/eq-knife.webp (q92 alpha) and
       art/knife/index.js (EQX_KNIFE = ['eq-knife']). Haze (alpha more than 6 px from alpha > 128) cleared; trimmed to the ink
       with an 8 px margin, the canvas centred on the TIP's x (newday.js puts the box's bottom centre on the day number) and the
       tip on the bottom row (+4 px). Prints the canvas aspect and the pommel ring's height for newday.js (ART_AR, ART_HILT).
CUTINS eq-cutin-<who>-<mood>.png (3:2, opaque) -> art/cutins/<who>-<mood>.webp: a full-width 4:1 band with the eyes at 42% of
       its height (portraits.js shows it object-position 50% 42%), scaled to 1800 x 450, WebP q88; and art/cutins/index.js
       (EQX_CUTINS, '<who>-<mood>': version; a version already listed is kept, bump it by hand when a picture is replaced).
       EYES below holds each picture's eye line in source px (read off a contact sheet; change a number and rerun to adjust).
       HOLD: ids cut but left out of the index (art batch 248: the awakened girls, until their act is built).
CLERKS eq-clerk-<shop>.png (3 x 2, transparent, waist-up; neutral, happy, thanks, surprised, sorry, serious) ->
       art/clerks/<shop>-<face>.webp (q92 alpha) on ONE canvas per sheet: no rescale; each cell's flat bottom cut on the canvas
       bottom, x by its head template-matched to the neutral cell's head (the bow and the wave don't shift her); the canvas is the
       union of all six placed cells + 6 px, never cropped (asserted). art/clerks/index.js gets the three shops; any other
       entry already there (books: { dir: ... }) is kept as written.
"""
import importlib.util, re, sys
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
su = _load('equinox_statup', 'tools/equinox-statup.py')   # clean(), cells(), gray(), place()
ART = ROOT / 'assets/femc/equinox/art'

WHO = ['solar', 'haechan', 'jungwon', 'minji', 'yunjin', 'hanni', 'hyein', 'jihoon',
       'akihiko', 'shinjiro', 'yukari', 'junpei', 'aigis', 'mitsuru',   # 72A (art batch 237, Dec 11)
       'chaewon', 'sakura', 'kazuha', 'eunchae']                         # 82 (art batch 248, Dec 16)
# cut but NOT listed in EQX_CUTINS (portraits.js shows any listed strip whenever that speaker has a mood): the awakened girls'
# strips wait for the extra act (Kazuha and Eunchae already talk in the year, in other clothes). Drop an id here to list it.
HOLD = {'chaewon', 'sakura', 'kazuha', 'eunchae'}
MOODS = ['surprised', 'flustered', 'angry']
# eye line (y of the pupils' centre, source px of the 1536 x 1024 picture), measured Dec 1 2026
EYES = {
    'haechan-angry': 401, 'haechan-flustered': 352, 'haechan-surprised': 332,
    'hanni-angry': 436, 'hanni-flustered': 422, 'hanni-surprised': 448,
    'hyein-angry': 427, 'hyein-flustered': 416, 'hyein-surprised': 412,
    'jihoon-angry': 421, 'jihoon-flustered': 394, 'jihoon-surprised': 363,
    'jungwon-angry': 426, 'jungwon-flustered': 435, 'jungwon-surprised': 383,
    'minji-angry': 451, 'minji-flustered': 374, 'minji-surprised': 323,
    'solar-angry': 533, 'solar-flustered': 410, 'solar-surprised': 427,
    # 72A, measured Dec 11 2026 off a contact sheet
    'akihiko-angry': 398, 'akihiko-flustered': 324, 'akihiko-surprised': 312,
    'shinjiro-angry': 384, 'shinjiro-flustered': 355, 'shinjiro-surprised': 333,
    'yukari-angry': 443, 'yukari-flustered': 384, 'yukari-surprised': 372,
    'junpei-angry': 395, 'junpei-flustered': 387, 'junpei-surprised': 320,
    'aigis-angry': 431, 'aigis-flustered': 419, 'aigis-surprised': 394,
    'mitsuru-angry': 467, 'mitsuru-flustered': 420, 'mitsuru-surprised': 400,
    'yunjin-angry': 436, 'yunjin-flustered': 380, 'yunjin-surprised': 412,
    # 82 (art batch 248), measured Dec 16 2026 off a contact sheet
    'chaewon-angry': 400, 'chaewon-flustered': 400, 'chaewon-surprised': 370,
    'sakura-angry': 450, 'sakura-flustered': 425, 'sakura-surprised': 418,
    'kazuha-angry': 428, 'kazuha-flustered': 415, 'kazuha-surprised': 420,
    'eunchae-angry': 428, 'eunchae-flustered': 418, 'eunchae-surprised': 415,
}
EYE_AT = 0.42
SHOPS = ['aohige', 'bebluev', 'mayoido']
FACES = ['neutral', 'happy', 'thanks', 'surprised', 'sorry', 'serious']


def on_grey(a, size=None):
    im = Image.fromarray(a) if isinstance(a, np.ndarray) else a
    bg = Image.new('RGBA', im.size, (96, 88, 88, 255)); bg.alpha_composite(im.convert('RGBA'))
    bg = bg.convert('RGB'); return bg.resize(size, Image.LANCZOS) if size else bg


def knife(pv):
    p = ew.src_one('eq-knife.png'); assert p, 'eq-knife.png not found'
    a, frac = su.clean(np.asarray(Image.open(p).convert('RGBA')))
    m = a[..., 3] > 20; ys, xs = np.nonzero(m)
    top, bot = int(ys.min()), int(ys.max())
    tipx = int(round(np.nonzero(m[bot])[0].mean()))
    half = max(tipx - int(xs.min()), int(xs.max()) - tipx) + 8
    x0, y0, x1, y1 = tipx - half, top - 8, tipx + half + 1, bot + 5
    H0, W0 = a.shape[:2]
    cv = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
    sx0, sy0 = max(0, x0), max(0, y0); sx1, sy1 = min(W0, x1), min(H0, y1)
    cv[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0] = a[sy0:sy1, sx0:sx1]
    assert (cv[..., 3] > 20).sum() == m.sum(), 'knife cropped'
    out = ART / 'knife'; out.mkdir(parents=True, exist_ok=True)
    Image.fromarray(cv).save(out / 'eq-knife.webp', 'WEBP', quality=92, method=6)
    # the pommel ring (where the painted thread leaves the hilt): the narrowest ink row between the thread and the grip
    H, W = cv.shape[:2]; cm = cv[..., 3] > 128
    widths = [(cm[y].sum(), y) for y in range(int(H * 0.12), int(H * 0.25)) if cm[y].any()]
    ring = min(widths)[1]
    print(f'knife: haze cleared {frac * 100:.1f}%; canvas {W} x {H} (aspect {W / H:.4f}); tip x {tipx} -> centre; '
          f'pommel ring at {(H - ring) / H:.3f} of the height above the tip')
    idx = out / 'index.js'; s = idx.read_text()
    s2 = re.sub(r"window\.EQX_KNIFE = \[[^\]]*\];", "window.EQX_KNIFE = ['eq-knife'];", s)
    if s2 != s: idx.write_text(s2)
    if pv:
        th = 700; on_grey(cv, (int(th * W / H), th)).save(pv / 'knife.png')


def cutins(pv):
    out = ART / 'cutins'; out.mkdir(parents=True, exist_ok=True)
    idx = out / 'index.js'; s = idx.read_text()
    m = re.search(r'window\.EQX_CUTINS = \{([^}]*)\};', s)
    have = dict(re.findall(r"'([a-z]+-[a-z]+)':\s*(\d+)", m.group(1))) if m else {}
    done, tiles = [], []
    for who in WHO:
        for mood in MOODS:
            key = f'{who}-{mood}'; p = ew.src_one(f'eq-cutin-{key}.png')
            if not p: continue
            im = Image.open(p).convert('RGB'); W, H = im.size
            bh = round(W / 4); top = int(round(EYES[key] - EYE_AT * bh)); top = max(0, min(H - bh, top))
            band = im.crop((0, top, W, top + bh)).resize((1800, 450), Image.LANCZOS)
            band.save(out / f'{key}.webp', 'WEBP', quality=88, method=6)
            done.append(key); tiles.append((key, band, top))
            print(f'{key}: band y {top}-{top + bh} (eyes {EYES[key]})')
    have.update({k: have.get(k, '1') for k in done if k.split('-')[0] not in HOLD})
    body = ',\n  '.join(f"'{k}': {have[k]}" for k in sorted(have, key=lambda k: (WHO.index(k.split('-')[0]) if k.split('-')[0] in WHO else 99, k)))
    new = 'window.EQX_CUTINS = {\n  ' + body + '\n};' if have else 'window.EQX_CUTINS = {};'
    s = s.replace(m.group(0), new) if m else s + '\n' + new + '\n'
    idx.write_text(s)
    if pv and tiles:
        tw, th = 720, 180; sheet = Image.new('RGB', (tw * 2, th * ((len(tiles) + 1) // 2)), 'black'); d = ImageDraw.Draw(sheet)
        for i, (key, band, top) in enumerate(tiles):
            x, y = (i % 2) * tw, (i // 2) * th; sheet.paste(band.resize((tw, th)), (x, y))
            d.line([(x, y + int(th * EYE_AT)), (x + 40, y + int(th * EYE_AT))], fill=(0, 255, 255), width=2)
            d.text((x + 4, y + 4), key, fill='yellow')
        sheet.save(pv / 'cutins.png')


def clerks(pv):
    out = ART / 'clerks'; out.mkdir(parents=True, exist_ok=True)
    got = []
    for shop in SHOPS:
        p = ew.src_one(f'eq-clerk-{shop}.png')
        if not p: continue
        a, frac = su.clean(np.asarray(Image.open(p).convert('RGBA')))
        cs = su.cells(a)
        ref, refbox = cs[0]
        frames = []
        for i, (c, box) in enumerate(cs):
            fx, fym, score = su.place(ref, refbox, c, box)
            fy = refbox[3] - box[3]
            frames.append((c, box, fx, fy))
            print(f'{shop}-{FACES[i]}: x {fx:+d} y {fy:+d} (head match y {fym:+d}, score {score:.2f})')
        L = min(fx + b[0] for c, b, fx, fy in frames); R = max(fx + b[2] for c, b, fx, fy in frames)
        T = min(fy + b[1] for c, b, fx, fy in frames); B = max(fy + b[3] for c, b, fx, fy in frames)
        M = 6; W, H = R - L + 2 * M, B - T + M; ox, oy = M - L, M - T
        imgs = []
        for i, (c, b, fx, fy) in enumerate(frames):
            cv = np.zeros((H, W, 4), np.uint8); x, y = fx + ox, fy + oy
            sx0, sy0 = max(0, -x), max(0, -y); dx0, dy0 = max(0, x), max(0, y)
            w = min(c.shape[1] - sx0, W - dx0); h = min(c.shape[0] - sy0, H - dy0)
            src = c[sy0:sy0 + h, sx0:sx0 + w]
            assert (c[..., 3] > 20).sum() == (src[..., 3] > 20).sum(), f'{shop}-{FACES[i]} cropped'
            cv[dy0:dy0 + h, dx0:dx0 + w] = src
            Image.fromarray(cv).save(out / f'{shop}-{FACES[i]}.webp', 'WEBP', quality=92, method=6); imgs.append(cv)
        print(f'  {p.name}: haze cleared {frac * 100:.1f}%; canvas {W} x {H}')
        got.append(shop)
        if pv:
            th = 300; tw = int(th * W / H); sheet = Image.new('RGB', (tw * 6, th), 'black'); d = ImageDraw.Draw(sheet)
            for i, cv in enumerate(imgs):
                sheet.paste(on_grey(cv, (tw, th)), (i * tw, 0)); d.rectangle([i * tw, 0, i * tw + tw - 1, th - 1], outline=(255, 255, 0))
                d.text((i * tw + 4, 4), FACES[i], fill='yellow')
            sheet.save(pv / f'clerks-{shop}.png')
    idx = out / 'index.js'; s = idx.read_text()
    m = re.search(r'window\.EQX_CLERKS = \{\n(.*?)\n\};', s, re.S); assert m, 'EQX_CLERKS block not found'
    lines = [ln for ln in m.group(1).split('\n') if not any(re.match(rf'\s*{sh}\s*:', ln) for sh in SHOPS)]
    lines = [ln.rstrip().rstrip(',') for ln in lines if ln.strip()]
    faces = ', '.join(f"'{f}'" for f in FACES)
    lines = [f'  {sh}: [{faces}]' for sh in got] + lines
    s = s.replace(m.group(0), 'window.EQX_CLERKS = {\n' + ',\n'.join(lines) + '\n};'); idx.write_text(s)


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); del a[i:i + 2]; pv.mkdir(parents=True, exist_ok=True)
    todo = a or ['knife', 'cutins', 'clerks']
    for t in todo: {'knife': knife, 'cutins': cutins, 'clerks': clerks}[t](pv)


if __name__ == '__main__':
    main()
