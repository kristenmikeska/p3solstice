#!/usr/bin/env python3
"""Equinox's P5-style menu and level-up art (EQUINOX-ART-TODO 67; demos 164 menu-command.html and 165 level-up.html; Dec 1 2026),
the P3 menu pieces (67Q-67T), the Well hub calling card (68, demo 162) and the party cards (70, demo 159) (art batch 218, Dec 2).
Kat's sources are ONLY read (never moved, renamed or rewritten): the eq-menu-*, eq-lvup-*, eq-hub-* and eq-partycard-* PNGs in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).
Re-run any time; a missing source is skipped (the index keeps only what is there).

  python3 tools/equinox-menu-art.py [--preview DIR]      (--preview writes contact sheets of every output into DIR)

OUT  assets/femc/equinox/art/menu/     solar-bw, clock, glove, pattern, pattern-2, word-<entry> (party personas skills equipment
                                       items wardrobe links status records menu)
     assets/femc/equinox/art/levelup/  poster, badge, total, solar, haechan (jungwon / minji once drawn: 67J3 / 67J4)
     assets/femc/equinox/art/menu/     P3 (batch 218): menu-sink (67Q, upright: the page turns it over; 2x upscale), menu-vword
                                       (67T), menu-underwater (67S, an opaque panel), menu-splash-0..5 (67R, one shared box, the
                                       sheet's own pixels: anim['menu-splash'] = {size, n, c})
     assets/femc/equinox/art/hub/      68 (batch 218): backdrop (opaque panel), card, pin, solar, title (trimmed), cracks (kept on
                                       its whole 16:9 canvas so it sits where it was drawn)
     assets/femc/equinox/art/partycard/  70 (batch 218): <who>.webp (Haechan / Jihoon: <who>-1, <who>-2, Kat's two takes), see
                                       PARTY CARDS below
     assets/femc/equinox/art/menu/index.js   window.EQX_MENU_ART = { v, menu: {name: [w, h]}, levelup: {..}, hub: {..},
                                       anim: {..}, partycard: {..}, geo }
       (geo: where the code draws on the art, measured each run: see geometry())
PARTY CARDS  The prompts fixed the framing (2:3, face high, figure in the middle 40%), but the cards came back at different
       zooms (Jihoon's take 2 is full length, his head about 2/3 the size). So every card is lined up on its FACE: the Vision face
       box (tools/femc-facebox.swift, built as tools/.femc-facebox) of each card is scaled to Solar's face width and moved onto
       Solar's face centre, in Solar's own 1024 x 1536 frame. All cards share ONE canvas (the union of every placed card, never
       cropped), saved at PC_RES x Solar's pixels. partycard = {canvas: [W, H], box: [x0, y0, x1, y1] the canvas in Solar-frame
       fractions (so a 2:3 window = Solar's frame), face: [cx, cy, w] Solar's face in frame fractions, cards: {name: scale}}.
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
OUT = {'menu': ART / 'menu', 'levelup': ART / 'levelup', 'hub': ART / 'hub', 'partycard': ART / 'partycard'}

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
    'eq-lvup-jihoon.png': ('levelup', 'one', ['jihoon'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-hanni.png': ('levelup', 'one', ['hanni'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-yunjin.png': ('levelup', 'one', ['yunjin'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-hyein.png': ('levelup', 'one', ['hyein'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-akihiko.png': ('levelup', 'one', ['akihiko'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-mitsuru.png': ('levelup', 'one', ['mitsuru'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-yukari.png': ('levelup', 'one', ['yukari'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-junpei.png': ('levelup', 'one', ['junpei'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-aigis.png': ('levelup', 'one', ['aigis'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-shinjiro.png': ('levelup', 'one', ['shinjiro'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-koromaru.png': ('levelup', 'one', ['koromaru'], False),   # 72B (art batch 237, Dec 11)
    'eq-lvup-chaewon.png': ('levelup', 'one', ['chaewon'], False),   # 81 (art batch 248, Dec 16)
    'eq-lvup-sakura.png': ('levelup', 'one', ['sakura'], False),   # 81 (art batch 248, Dec 16)
    'eq-lvup-kazuha.png': ('levelup', 'one', ['kazuha'], False),   # 81 (art batch 248, Dec 16)
    'eq-lvup-eunchae.png': ('levelup', 'one', ['eunchae'], False),   # 81 (art batch 248, Dec 16)
    'eq-menu-date-plate.png': ('menu', ('rows', 2), ['date-plate', 'date-plate-time'], False),  # 67K
    'eq-menu-sink.png': ('menu', 'one', ['menu-sink'], True),             # 67Q (drawn upright; the page turns it over)
    'eq-menu-sink-open.png': ('menu', 'one', ['menu-sink-open'], True),  # 67U (the same picture, eyes open: the blink's rest frame)
    'eq-menu-vword.png': ('menu', 'one', ['menu-vword'], False),          # 67T
    'menu-red.png': ('menu', 'one', ['menu-vword-red'], False),           # Dec 2: Kat's red take on the vertical MENU (to compare)
    'eq-hub-card.png': ('hub', 'one', ['card'], False),                   # 68B
    'eq-hub-pin.png': ('hub', 'one', ['pin'], False),                     # 68C
    'eq-hub-solar.png': ('hub', 'one', ['solar'], False),                 # 68D
    'eq-hub-title.png': ('hub', 'one', ['title'], False),                 # 68E
}
# opaque 16:9 panels kept whole (src -> (folder, name)); overlays kept on their whole canvas (src -> (folder, name))
PANELS = {'eq-menu-underwater.png': ('menu', 'menu-underwater'), 'eq-hub-backdrop.png': ('hub', 'backdrop')}   # 67S, 68A
OVERLAYS = {'eq-hub-cracks.png': ('hub', 'cracks')}                                                           # 68F
ANIMS = {'eq-menu-splash.png': ('menu', 'menu-splash')}                                                       # 67R (3 x 2)
PARTY = ['solar', 'haechan-1', 'haechan-2', 'jungwon', 'minji', 'jihoon-1', 'jihoon-2', 'hanni', 'yunjin', 'hyein', 'hyein-1', 'akihiko',
         'mitsuru', 'yukari', 'junpei', 'aigis', 'shinjiro', 'koromaru', 'ken', 'haechan', 'jihoon',          # 70: eq-partycard-<name>.png
         'chaewon', 'sakura', 'kazuha', 'eunchae', 'solar-awakened', 'yunjin-awakened', 'haechan-awakened']  # 81 (+ HM14, Dec 18) (art batch 248, Dec 16)
# batch 248: the awakened cards go on a canvas of their OWN (partycard.awake = {canvas, box, cards, bot}, same Solar frame and
# face scale), so the year's shared canvas, and every card already in the game, stays exactly as it was
AWAKE_PC = {'chaewon', 'sakura', 'kazuha', 'eunchae', 'solar-awakened', 'yunjin-awakened', 'haechan-awakened'}
PC_RES = 0.75
FACE_SET = {'koromaru': (470, 425, 240)}   # Dec 2: Koromaru's head (dog: Vision finds no face), measured on eq-partycard-koromaru.png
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
    for src, name in list(PATTERNS.items()) + list(PANELS.items()):
        folder, name = name if isinstance(name, tuple) else ('menu', name)
        p = ew.src_one(src)
        if not p: continue
        im = Image.open(p).convert('RGB'); a = np.asarray(im).astype(int)
        lr = np.abs(a[:, 0] - a[:, -1]).mean(); tb = np.abs(a[0] - a[-1]).mean()
        print(f'{src}: seam (left vs right edge {lr:.0f}, top vs bottom {tb:.0f} of 255): a whole panel, not a tile')
        OUT[folder].mkdir(parents=True, exist_ok=True)
        im.save(OUT[folder] / f'{name}.webp', 'WEBP', quality=90, method=6)
        index[folder][name] = [im.width, im.height]
    for src, (folder, name) in OVERLAYS.items():
        p = ew.src_one(src)
        if not p: continue
        a, frac = bui.load(p); a[a[..., 3] <= 8, 3] = 0
        bui.save(a, OUT[folder] / f'{name}.webp'); index[folder][name] = [a.shape[1], a.shape[0]]
        print(f'{src}: haze cleared {frac * 100:.1f}%, whole canvas {a.shape[1]} x {a.shape[0]}')
    for src, (folder, name) in ANIMS.items():
        p = ew.src_one(src)
        if not p: continue
        a, frac = bui.load(p)
        # the splash fills its cell edge to edge in frames 3-4 by design: no edge report
        size, cen, box, cells = bui.cut_anim(p, a, OUT[folder], name, edges=())
        index['anim'][name] = {'size': size, 'n': 6, 'c': cen}
        print(f'{src}: haze cleared {frac * 100:.1f}%, six frames {size[0]} x {size[1]}')


FACEBOX = ROOT / 'tools/.femc-facebox'

def party_cards(index):
    """70: every card lined up on its face in Solar's frame, on one shared canvas (see PARTY CARDS above)"""
    import subprocess
    got = {n: ew.src_one(f'eq-partycard-{n}.png') for n in PARTY}
    got = {n: p for n, p in got.items() if p}
    if 'solar' not in got: return
    if not FACEBOX.exists(): subprocess.run(['swiftc', '-O', str(ROOT / 'tools/femc-facebox.swift'), '-o', str(FACEBOX)], check=True)
    out = subprocess.run([str(FACEBOX)] + [str(p) for p in got.values()], capture_output=True, text=True, check=True).stdout.splitlines()
    face = {}
    for n, line in zip(got, out):
        f = line.split()
        if (f[-1] == 'NOFACE' or len(f) < 7) and n in FACE_SET:   # the face finder only knows people: hand-set (source px)
            W, H = Image.open(got[n]).size; cx, cy, w = FACE_SET[n]; face[n] = (W, H, cx, cy, w); continue
        if f[-1] == 'NOFACE' or len(f) < 7: problems.append(f'{got[n].name}: no face found (not cut)'); continue
        W, H, x, y, w, h = map(float, f[-6:]); face[n] = (W, H, x + w / 2, y + h / 2, w)
    SW, SH, scx, scy, sw = face['solar']
    index['partycard'] = place_cards({n: v for n, v in face.items() if n not in AWAKE_PC}, got, SW, SH, scx, scy, sw)
    aw = {n: v for n, v in face.items() if n in AWAKE_PC}
    if aw: index['partycard']['awake'] = place_cards(aw, got, SW, SH, scx, scy, sw)


def place_cards(face, got, SW, SH, scx, scy, sw):
    """the cards in `face` lined up on Solar's face, on one canvas that holds them all (never cropped)"""
    placed, U = {}, None
    for n in face:
        W, H, cx, cy, w = face[n]; k = sw / w * (SW / W)          # source px -> Solar-frame px
        a, frac = bui.load(got[n])
        ys, xs = np.nonzero(a[..., 3] > 8)
        ox, oy = scx - cx * k, scy - cy * k                          # where the source's (0, 0) lands in Solar's frame
        b = (ox + xs.min() * k, oy + ys.min() * k, ox + (xs.max() + 1) * k, oy + (ys.max() + 1) * k)
        U = b if U is None else (min(U[0], b[0]), min(U[1], b[1]), max(U[2], b[2]), max(U[3], b[3]))
        placed[n] = (a, k, ox, oy)
        if abs(k - 1) > .08: print(f'  {n}: drawn at {1 / k:.2f}x Solar\'s size (resized {k:.2f}x to match her face)')
    x0, y0 = int(np.floor(U[0])) - 8, int(np.floor(U[1])) - 8; x1, y1 = int(np.ceil(U[2])) + 8, int(np.ceil(U[3])) + 8
    CW, CH = round((x1 - x0) * PC_RES), round((y1 - y0) * PC_RES)
    OUT['partycard'].mkdir(parents=True, exist_ok=True)
    cards, bot = {}, {}
    for n, (a, k, ox, oy) in placed.items():
        im = Image.fromarray(a); r = k * PC_RES
        im = im.resize((round(a.shape[1] * r), round(a.shape[0] * r)), Image.LANCZOS)
        cv = Image.new('RGBA', (CW, CH), (0, 0, 0, 0)); cv.alpha_composite(im, (round((ox - x0) * PC_RES), round((oy - y0) * PC_RES)))
        c = np.asarray(cv).copy(); c[c[..., 3] <= 8, 3] = 0
        bui.save(c, OUT['partycard'] / f'{n}.webp'); cards[n] = round(k, 3)
        ys = np.nonzero(c[..., 3] > 20)[0]; bot[n] = round(float(ys.max() + 1) / CH, 4)   # where the source's picture ends (its cut edge, for the fade)
        print(f'  partycard/{n}.webp: x{k:.3f} on the shared {CW} x {CH} canvas')
    return {'canvas': [CW, CH], 'box': [round(x0 / SW, 4), round(y0 / SH, 4), round(x1 / SW, 4), round(y1 / SH, 4)],
            'face': [round(scx / SW, 4), round(scy / SH, 4), round(sw / SW, 4)], 'cards': cards, 'bot': bot}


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
    if 'card' in index['hub']:
        # the bone strip across the top (rows mostly bone-white) and the pin hole (a see-through dot inside the card, top middle)
        c = np.asarray(Image.open(OUT['hub'] / 'card.webp').convert('RGBA')).astype(int); H, W = c.shape[:2]
        bone = (c[..., :3].min(2) > 170) & (c[..., 3] > 200)
        rows = np.nonzero(bone[:, int(W * .3):int(W * .7)].mean(1) > .6)[0]
        dark = (c[..., :3].max(2) < 60) & (c[..., 3] > 200)
        inner = np.nonzero(dark[:, int(W * .3):int(W * .7)].mean(1) > .6)[0]
        hole = (c[..., 3] < 60); lab, n = nd.label(hole); hx = hy = None
        for i, sl in enumerate(nd.find_objects(lab), 1):
            h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
            if sl[0].start > 0 and sl[1].start > 0 and sl[0].stop < H and sl[1].stop < W and 6 < w < W * .1 and sl[0].start < H * .2:
                hx, hy = (sl[1].start + sl[1].stop) / 2, (sl[0].start + sl[0].stop) / 2
        # the body's dark panel: the red border line just inside the edge (first / last mostly-red columns and rows)
        red = (c[..., 0] > 140) & (c[..., 1] < 70) & (c[..., 3] > 200)
        rc = np.nonzero(red.mean(0) > .5)[0]; rr = np.nonzero(red.mean(1) > .5)[0]
        g['card'] = {'strip': [round(rows.min() / H, 4), round(rows.max() / H, 4)] if len(rows) else None,
                     'hole': [round(hx / W, 4), round(hy / H, 4)] if hx is not None else None,
                     'border': [round(rc.min() / W, 4), round(rr.min() / H, 4), round(rc.max() / W, 4), round(rr.max() / H, 4)] if len(rc) and len(rr) else None}
    def impact(a, w):
        """the point the cracks run from: where the weighted ink is densest (blurred)"""
        d = nd.gaussian_filter(w.astype(float), sigma=a.shape[1] * .02); y, x = np.unravel_index(np.argmax(d), d.shape)
        return [round(x / a.shape[1], 4), round(y / a.shape[0], 4)]
    if 'cracks' in index['hub']:
        a = np.asarray(Image.open(OUT['hub'] / 'cracks.webp').convert('RGBA')).astype(int)
        g['cracks'] = impact(a, a[..., 3] > 60)
    if 'backdrop' in index['hub']:
        a = np.asarray(Image.open(OUT['hub'] / 'backdrop.webp').convert('RGB')).astype(int)
        # the struck point: thin bone-white crack lines converge there (bright, low-saturation pixels), left half only
        w = (a.min(2) > 190); w[:, a.shape[1] // 2:] = False; w[:int(a.shape[0] * .15)] = False
        g['backdrop'] = impact(a, w)
    if 'menu-sink' in index['menu']:
        # Solar's face on the upright figure (the page turns it over): the Vision face box centre, as fractions
        import subprocess
        if FACEBOX.exists():
            f = subprocess.run([str(FACEBOX), str(OUT['menu'] / 'menu-sink.webp')], capture_output=True, text=True).stdout.split()
            if len(f) >= 7 and f[-1] != 'NOFACE':
                W, H, x, y, w, h = map(float, f[-6:]); g['sink'] = [round((x + w / 2) / W, 4), round((y + h / 2) / H, 4)]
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


def sink_frames(index):
    """Kat's eight-frame sinking animation (Dec 2): eq-menu-sink-1..8.png, or the loose 1.png..8.png she saved in Equinox/.
    All eight share one canvas, so they're trimmed together (union box) and saved as art/menu/sink-0..7.webp."""
    srcs = []
    for k in range(1, 9):
        p = ew.src_one(f'eq-menu-sink-{k}.png') or ew.src_one(f'{k}.png')
        if not p: return
        srcs.append(p)
    arrs = [np.asarray(Image.open(p).convert('RGBA')).copy() for p in srcs]
    if len({a.shape for a in arrs}) != 1: problems.append('sink frames: not all the same size (not cut)'); return
    U = None
    for a in arrs:
        ys, xs = np.nonzero(a[..., 3] > 8); b = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        U = b if U is None else (min(U[0], b[0]), min(U[1], b[1]), max(U[2], b[2]), max(U[3], b[3]))
    for i, a in enumerate(arrs):
        c = a[U[1]:U[3], U[0]:U[2]].copy(); c[c[..., 3] <= 8, 3] = 0
        bui.save(c, OUT['menu'] / f'sink-{i}.webp'); index['menu'][f'sink-{i}'] = [int(c.shape[1]), int(c.shape[0])]
    print(f'  sink-0..7.webp: {U[2] - U[0]} x {U[3] - U[1]} from {srcs[0].parent.name}/{srcs[0].name}..{srcs[-1].name}')


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); pv.mkdir(parents=True, exist_ok=True)
    index = {'menu': {}, 'levelup': {}, 'hub': {}, 'anim': {}, 'partycard': {}}
    cut(index)
    sink_frames(index)
    party_cards(index)
    h = hashlib.sha256()
    for folder in ('menu', 'levelup', 'hub'):
        for n in sorted(index[folder]): h.update((OUT[folder] / f'{n}.webp').read_bytes())
    for n in sorted(index['anim']):
        for k in range(6): h.update((OUT['menu'] / f'{n}-{k}.webp').read_bytes())
    for n in sorted(index['partycard'].get('cards', {})): h.update((OUT['partycard'] / f'{n}.webp').read_bytes())
    geo = geometry(index); print('geometry', json.dumps(geo))
    index = {'v': h.hexdigest()[:8], **index, 'geo': geo}
    OUT['menu'].mkdir(parents=True, exist_ok=True)
    (OUT['menu'] / 'index.js').write_text(
        '// Equinox P5-style menu and level-up art (EQUINOX-ART-TODO 67), written by tools/equinox-menu-art.py: do not edit by hand.\n'
        '// menu: art/menu/<name>.webp, levelup: art/levelup/<name>.webp, each [w, h] (trimmed); v: a hash of every file, for ?v=;\n'
        '// geo: clock [cx, cy, r] px, glove [x, y] (the thread), poster win / foot [cx, cy, w, h, deg] (fractions; deg clockwise).\n'
        '// hub: art/hub/<name>.webp [w, h]; geo.card {strip [top, bottom], hole [x, y], border [x0, y0, x1, y1]}, geo.cracks / backdrop\n'
        '// [x, y] the struck point, geo.sink [x, y] Solar\'s face on the upright figure (all fractions). anim: art/menu/<name>-0..5.webp\n'
        '// {size, n, c}. partycard: art/partycard/<name>.webp on one canvas, lined up on the face (see the tool\'s PARTY CARDS).\n'
        'window.EQX_MENU_ART = ' + json.dumps(index) + ';\n')
    print('wrote', OUT['menu'] / 'index.js')
    if pv:
        for folder in ('menu', 'levelup', 'hub'):
            if index[folder]: contact(folder, list(index[folder]), pv / f'menu-art-{folder}.png')
        if index['partycard']: contact('partycard', list(index['partycard']['cards']), pv / 'menu-art-partycard.png')
        if index['partycard'].get('awake'): contact('partycard', list(index['partycard']['awake']['cards']), pv / 'menu-art-partycard-awake.png')
        if index['anim']: contact('menu', [f'{n}-{k}' for n in index['anim'] for k in range(6)], pv / 'menu-art-anim.png')
    if problems:
        print('\nPROBLEMS'); [print(' -', x) for x in problems]


if __name__ == '__main__':
    main()
