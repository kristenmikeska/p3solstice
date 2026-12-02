#!/usr/bin/env python3
"""Equinox's P5-style menu and level-up art (EQUINOX-ART-TODO 67; demos 164 menu-command.html and 165 level-up.html; Dec 1 2026).
Kat's sources are ONLY read (never moved, renamed or rewritten): the eq-menu-* and eq-lvup-* PNGs in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).
Re-run any time; a missing source is skipped (the index keeps only what is there).

  python3 tools/equinox-menu-art.py [--preview DIR]      (--preview writes contact sheets of every output into DIR)

OUT  assets/femc/equinox/art/menu/     solar-bw, clock, glove, pattern, pattern-2, word-<entry> (party personas skills equipment
                                       items wardrobe links status records menu)
     assets/femc/equinox/art/levelup/  poster, badge, total, solar, haechan (jungwon / minji once drawn: 67J3 / 67J4)
     assets/femc/equinox/art/menu/index.js   window.EQX_MENU_ART = { v, menu: {name: [w, h]}, levelup: {name: [w, h]}, geo }
       (geo: where the code draws on the art, measured each run: see geometry())
HOW  - haze: equinox-battle-ui.py load() (anything more than 6 px from alpha > 128 cleared, alpha >= 240 snapped to 255).
     - one-piece art: trimmed to its ink + 6 px (battle-ui trim()); WebP q92 alpha.
     - word sheets (67E / 67F): five rows, split by battle-ui groups() (letter blobs grouped by the widest gaps between their
       centres; touching rows fall back to the cheapest seam through the gaps), each row trimmed and named by its word.
     - patterns (67D, two takes): opaque 16:9 panels (a starburst round one point, not a repeating tile), kept whole at native
       size, WebP q90; the seam check prints how far the opposite edges differ (a tile would be ~0), so the page uses them
       as `cover` backgrounds, never repeated.
     - Solar's B&W menu figure (67A) shows near full screen height: its pixels come from the 4x Real-ESRGAN anime upscale
       (battle-ui upscaled(), cached by hash), resized to 2x the source, haze cleared again at that size. The level-up
       portraits sit in the poster window (about 600 px tall on a 900 px screen; the sources are 1448 px), so they keep
       their own pixels.
"""
import importlib.util, json, sys, hashlib
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
bui = _load('equinox_battle_ui', 'tools/equinox-battle-ui.py')
ew = bui.ew
ART = ROOT / 'assets/femc/equinox/art'
OUT = {'menu': ART / 'menu', 'levelup': ART / 'levelup'}

# source -> (folder, layout, names in reading order, upscale to 2x)
PIECES = {
    'eq-menu-solar-bw.png': ('menu', 'one', ['solar-bw'], True),          # 67A
    'eq-menu-clock.png': ('menu', 'one', ['clock'], False),               # 67B
    'eq-menu-glove.png': ('menu', 'one', ['glove'], False),               # 67C
    'eq-menu-words-1.png': ('menu', ('rows', 5), ['word-party', 'word-personas', 'word-skills', 'word-equipment', 'word-items'], False),  # 67E
    'eq-menu-words-2.png': ('menu', ('rows', 5), ['word-wardrobe', 'word-links', 'word-status', 'word-records', 'word-menu'], False),    # 67F
    'eq-lvup-poster.png': ('levelup', 'one', ['poster'], False),          # 67G
    'eq-lvup-badge.png': ('levelup', 'one', ['badge'], False),            # 67H
    'eq-lvup-total.png': ('levelup', 'one', ['total'], False),            # 67I
    'eq-lvup-solar.png': ('levelup', 'one', ['solar'], False),            # 67J1
    'eq-lvup-haechan.png': ('levelup', 'one', ['haechan'], False),        # 67J2
    'eq-lvup-jungwon.png': ('levelup', 'one', ['jungwon'], False),        # 67J3
    'eq-lvup-minji.png': ('levelup', 'one', ['minji'], False),            # 67J4
    'eq-menu-date-plate.png': ('menu', ('rows', 2), ['date-plate', 'date-plate-time'], False),  # 67K
}
PATTERNS = {'eq-menu-pattern.png': 'pattern', 'eq-menu-pattern-2.png': 'pattern-2'}   # 67D (two takes)
problems = bui.problems


def clean2x(p, a):
    """67A: the Real-ESRGAN 4x upscale brought down to 2x the source, the haze cleared at that size"""
    u = bui.upscaled(p, a)
    H, W = a.shape[:2]
    im = Image.fromarray(u).resize((W * 2, H * 2), Image.LANCZOS)
    b = np.asarray(im).copy(); al = b[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=12)
    al[(~keep) & (al > 0)] = 0; al[al >= 240] = 255
    return b


def cut(index):
    for src, (folder, layout, names, up) in PIECES.items():
        p = ew.src_one(src)
        if not p: continue
        a, frac = bui.load(p)
        print(f'{src}: haze cleared {frac * 100:.1f}%')
        if up: a = clean2x(p, a)
        masks = bui.groups(a, layout)
        for name, m in zip(names, masks):
            c, box = bui.trim(a, m)
            if bui.touches_edge(a, m): problems.append(f'{src} → {name}: the art runs into the canvas edge (cut off in the source)')
            bui.save(c, OUT[folder] / f'{name}.webp'); index[folder][name] = [c.shape[1], c.shape[0]]
            print(f'  {folder}/{name}.webp {c.shape[1]} x {c.shape[0]}')
    for src, name in PATTERNS.items():
        p = ew.src_one(src)
        if not p: continue
        im = Image.open(p).convert('RGB'); a = np.asarray(im).astype(int)
        lr = np.abs(a[:, 0] - a[:, -1]).mean(); tb = np.abs(a[0] - a[-1]).mean()
        print(f'{src}: seam (left vs right edge {lr:.0f}, top vs bottom {tb:.0f} of 255): a whole panel, not a tile')
        OUT['menu'].mkdir(parents=True, exist_ok=True)
        im.save(OUT['menu'] / f'{name}.webp', 'WEBP', quality=90, method=6)
        index['menu'][name] = [im.width, im.height]


def rect(mask):
    """a tilted box round the mask: [cx, cy, w, h, deg] as fractions of the picture (w the side nearest horizontal; deg > 0 = clockwise)"""
    import cv2
    ys, xs = np.nonzero(mask); pts = np.stack([xs, ys], 1).astype(np.float32)
    bp = cv2.boxPoints(cv2.minAreaRect(pts)); H, W = mask.shape
    e = [(bp[(i + 1) % 4] - bp[i]) for i in range(4)]
    hz = min(e[:2], key=lambda v: abs(v[1]) / (np.hypot(*v) + 1e-6))
    vt = e[1] if hz is e[0] else e[0]
    if hz[0] < 0: hz = -hz
    deg = float(np.degrees(np.arctan2(hz[1], hz[0])))
    c = bp.mean(0)
    return [round(float(c[0]) / W, 4), round(float(c[1]) / H, 4), round(float(np.hypot(*hz)) / W, 4), round(float(np.hypot(*vt)) / H, 4), round(deg, 2)]


def geometry(index):
    """where the code draws on top of the art (measured, so a Photoshopped re-drop still lines up):
       clock [cx, cy, r] in px of clock.webp (the rim's outer edge; the hour hand turns round the pin);
       glove [x, y] fractions: the thread wound round the ring finger (where demo 164's thread starts);
       poster win / foot: the empty portrait window and the tarot foot as tilted boxes (rect())"""
    g = {}
    f = OUT['menu'] / 'clock.webp'
    if 'clock' in index['menu']:
        c = np.asarray(Image.open(f).convert('RGBA')).astype(int); H, W = c.shape[:2]
        dark = (c[..., :3].max(2) < 70) & (c[..., 3] > 200)
        lab, n = nd.label(dark); cx, cy = W / 2, H / 2
        for sl in nd.find_objects(lab):
            h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
            x, y = (sl[1].start + sl[1].stop) / 2, (sl[0].start + sl[0].stop) / 2
            if 8 < h < 60 and 8 < w < 60 and abs(x - W / 2) < W * .12 and abs(y - H / 2) < H * .12: cx, cy = x, y
        row = np.nonzero(dark[int(cy)])[0]; col = np.nonzero(dark[:, int(cx)])[0]
        r = (min(cx - row.min(), row.max() - cx) + min(cy - col.min(), col.max() - cy)) / 2
        g['clock'] = [round(cx, 1), round(cy, 1), round(r, 1)]
    if 'glove' in index['menu']:
        a = np.asarray(Image.open(OUT['menu'] / 'glove.webp').convert('RGBA')).astype(int); H, W = a.shape[:2]
        red = (a[..., 0] > 150) & (a[..., 1] < 60) & (a[..., 3] > 200); red[int(H * .35):] = False
        ys, xs = np.nonzero(red)
        if len(xs): g['glove'] = [round(xs.mean() / W, 4), round(ys.mean() / H, 4)]
    if 'poster' in index['levelup']:
        p = np.asarray(Image.open(OUT['levelup'] / 'poster.webp').convert('RGBA')).astype(int)
        blk = (p[..., :3].max(2) < 45) & (p[..., 3] > 200)
        lab, n = nd.label(blk); sizes = nd.sum(blk, lab, range(1, n + 1))
        big = [k + 1 for k in np.argsort(sizes)[::-1][:6]]
        boxes = [(k, rect(lab == k)) for k in big]
        # the window: the biggest near-black blob that isn't the whole outline; the foot: the widest one below it
        win = max((b for b in boxes if b[1][2] < .95 and b[1][3] < .95), key=lambda b: b[1][2] * b[1][3])[1]
        foot = [b[1] for b in boxes if b[1][1] > win[1] + win[3] / 2 and b[1][2] > .4]
        g['poster'] = {'win': win, 'foot': min(foot, key=lambda r: r[2] * r[3]) if foot else None}
    return g


def contact(folder, names, path, cell=260):
    files = [(n, OUT[folder] / f'{n}.webp') for n in names]
    cols = 4; rows = (len(files) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * cell, rows * (cell + 20)), (120, 120, 120))
    from PIL import ImageDraw
    d = ImageDraw.Draw(sheet)
    for i, (n, f) in enumerate(files):
        im = Image.open(f).convert('RGBA'); im.thumbnail((cell - 10, cell - 10))
        x, y = (i % cols) * cell, (i // cols) * (cell + 20)
        bg = Image.new('RGBA', im.size, (120, 120, 120, 255)); bg.alpha_composite(im)
        sheet.paste(bg.convert('RGB'), (x + 5, y + 5)); d.text((x + 6, y + cell + 2), n, fill=(255, 255, 255))
    sheet.save(path)


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); pv.mkdir(parents=True, exist_ok=True)
    index = {'menu': {}, 'levelup': {}}
    cut(index)
    h = hashlib.sha256()
    for folder, d in index.items():
        for n in sorted(d): h.update((OUT[folder] / f'{n}.webp').read_bytes())
    geo = geometry(index); print('geometry', json.dumps(geo))
    index = {'v': h.hexdigest()[:8], **index, 'geo': geo}
    OUT['menu'].mkdir(parents=True, exist_ok=True)
    (OUT['menu'] / 'index.js').write_text(
        '// Equinox P5-style menu and level-up art (EQUINOX-ART-TODO 67), written by tools/equinox-menu-art.py: do not edit by hand.\n'
        '// menu: art/menu/<name>.webp, levelup: art/levelup/<name>.webp, each [w, h] (trimmed); v: a hash of every file, for ?v=;\n'
        '// geo: clock [cx, cy, r] px, glove [x, y] (the thread), poster win / foot [cx, cy, w, h, deg] (fractions; deg clockwise).\n'
        'window.EQX_MENU_ART = ' + json.dumps(index) + ';\n')
    print('wrote', OUT['menu'] / 'index.js')
    if pv:
        for folder, d in index.items():
            if folder in OUT and d: contact(folder, list(d), pv / f'menu-art-{folder}.png')
    if problems:
        print('\nPROBLEMS'); [print(' -', x) for x in problems]


if __name__ == '__main__':
    main()
