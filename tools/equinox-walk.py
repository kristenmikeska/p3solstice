#!/usr/bin/env python3
"""Equinox's side-on Well walk (EQUINOX-ART-WIRING 38, art batch 187, Nov 24 2026): the walk cutter and the block-layer cutter.
Kat's sources are ONLY read (never moved, renamed or rewritten): the loose eq-*.png files at the top of
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/.

  python3 tools/equinox-walk.py                 cut every sprite sheet and every block's layers found there (re-run any time)
  python3 tools/equinox-walk.py walk [ID ...]   sprites only (all ids, or these: solar haechan dread ...); rewrites walk/index.js
                                                (ids not named keep their old index entry)
  python3 tools/equinox-walk.py layers [N ...]  block layers only (all blocks found, or these block numbers)
  python3 tools/equinox-walk.py fx [NAME ...]    effects (eq-fx-*), the dark (eq-dark-*) and screen pieces (eq-ui-* as ui-<name>) -> walk/fx/ (Nov 28)
  python3 tools/equinox-walk.py walk --kinds turn,startle,phone [ID ...]   only these kinds (art batch 207, Nov 29): every other
                                                kind of each id keeps its index entry and files exactly; the scale comes from the
                                                index's walk `fig` (so the walk's own source isn't needed: Kat files sheets away)
  python3 tools/equinox-walk.py walk --kinds hide [ID ...]   the party's hiding sheets (eq-hide-<id>.png, EQUINOX-ART-TODO 76;
                                                Dec 13 2026): 0 pressed to a wall, 1 holding breath, 2 crouched behind cover,
                                                3 crouched holding breath, 4 peeking, 5 easing out; scaled on 0, 1, 5
                                                (Koromaru on 5); walk.js "Hiding" plays them
  python3 tools/equinox-walk.py waydown [N ...] Lights Out's way down per block (eq-waydown-<n>.png, 47W) -> well-layers/
                                                eq-well-<n>-waydown.webp (q92 alpha, trimmed) + `waydown` in the layers index
  add  --preview DIR                            also write contact sheets (frames over a red ground line) into DIR
  Sources: the top of Equinox/ first, then its subfolders (Kat files them away; folders named old* are skipped), read only.

SPRITES -> assets/femc/equinox/art/walk/<id>-<kind>-<n>.webp (WebP q90, alpha) + walk/index.js (window.EQX_WALK_INDEX)
  Sources: eq-<sheet>-<id>.png, a transparent 3 x 2 sheet (cell 0-5, reading order), sheet = walk idle jump run ladder stairs
  drop sneak hurt scared act light signal turn startle phone hide (ladder -> kind `climb`; art batch 207: turn = the whole-body turn
  right -> left (47T), startle (47S), phone = holding up a phone light (47P; Solar's own phone sheet is `light`)); the follower eq-dread-<kind>.png (walk close reach vanish
  appear peek; `close` is one frame); Shadows eq-wander-<slug>.png -> id wander-<slug>, kind wander. A FRAME LIST instead of a
  sheet: eq-<sheet>-<id>-1.png ... -N.png, one frame per file in that order (Jungwon's walk, 9 frames, Nov 24).
  1. Cells are cut at the emptiest line near each grid line (femc-minigame-art.py `cuts`), not by equal division.
  2. Each cell is measured on its BODY: alpha > 40 (the follower: > 128, its smoke legs fade), opened with a square ~2% of the
     cell's height (drops thin weapons: Solar's naginata, blades, bow strings), small bits dropped. From the body:
     feet = its lowest row (the follower, AS_DRAWN: each row's median lowest alpha row, cells kept as drawn), head = its top row, torso x = median x of its middle third of height, hips y = median y of the same.
  3. Every frame of one sheet goes on ONE canvas: torso x on `ax`, feet on the ground line `gy`. Airborne frames (jump 2-4,
     run 2 + 5, drop 1-2) keep their lift above the grounded frames of the same sheet row. Stairs and climb (the ladder sheet,
     back view) align the HIPS instead (feet go above / below the line); their gy is the hips + the median hips-to-feet.
  4. The walk is each character's reference. Every other sheet of that character is scaled to the walk: by head-to-heel of its
     standing frames vs the walk's tallest frame where the sheet has standing frames (STAND), else by body area (sqrt of the
     median opened area vs the walk's). SCALE_FIX overrides by hand where the eye disagrees (see the contact sheets).
  5. index: per id `s` = walk head-to-heel vs Solar's walk (tallest frame, source px; S_FIX where a sheet can't be compared:
     Jungwon's frames are single big pictures, the follower is its own sheet), per kind n, w, h, gy, ax, fig (head-to-heel px
     of the walk's TALLEST frame at that kind's scale, so every kind of a character draws at one size), v (source hash);
     stairs / climb also hy (the hips line).

BLOCK LAYERS -> assets/femc/equinox/art/well-layers/ (+ well-layers/index.js, window.EQX_WELL_LAYERS: sizes per block)
  eq-well-<n>-far.png    opaque, tiles left-right       -> eq-well-<n>-far.webp (RGB q86, native size)
  eq-well-<n>-floor.png  transparent 3:2, the strip     -> eq-well-<n>-floor.webp (cropped: the strip's top surface to the
                                                           bottom edge, full width; q90 alpha). index: top = 0 (surface)
  eq-well-<n>-props.png  3 x 2: door, way down, rest spot, chest shut, chest open, dressing  } -> -prop-0..5 / -open-0..5:
  eq-well-<n>-open.png   3 x 2: door opening 0-2, chest opening, hatch shut, hatch open    }   all 12 cells on ONE canvas,
                         same scale, centred, base on the canvas's bottom edge (the ground line)
  eq-well-<n>-build.png  3 x 2: ladder section, ladder top, stair flight, ledge end, drip source, jump obstacle
                                                        -> -build-0..5, each trimmed to itself
  eq-well-<n>-events.png 3 x 2 (n 2..8)                 -> -ev-0..5, each trimmed to itself
  eq-well-<n>-mid / -near / -title.png                  -> -mid / -near / -title.webp (alpha q90, native size)
  The cutter also writes, with --preview, the far layer offset by half its width (the tiling seam is then in the middle)
  and the open doors drawn over prop 0 (red = only in the open cell, cyan = only in the prop) to check by eye.
"""
import hashlib, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
OUT = ROOT / 'assets/femc/equinox/art/walk'
LAY = ROOT / 'assets/femc/equinox/art/well-layers'

SHEETS = {'walk': 'walk', 'idle': 'idle', 'jump': 'jump', 'run': 'run', 'ladder': 'climb', 'stairs': 'stairs', 'drop': 'drop',
          'sneak': 'sneak', 'hurt': 'hurt', 'scared': 'scared', 'act': 'act', 'light': 'light', 'signal': 'signal',
          'turn': 'turn', 'startle': 'startle', 'phone': 'phone', 'hide': 'hide',
          'settings': 'settings'}   # Solar's Settings idle (EQUINOX-ART-TODO 87, Dec 18 2026; equinox/settings.js plays it)
DREAD = ['walk', 'close', 'reach', 'vanish', 'appear', 'peek']
# Act VI's Usher (the Sky's stalker, Dec 18 2026): eq-usher-<kind>.png, kinds walk wait appear offer vanish (walk.js plays them)
USHER = ['walk', 'wait', 'appear', 'offer', 'vanish']
KIND_ORDER = ['walk', 'idle', 'jump', 'run', 'climb', 'stairs', 'drop', 'sneak', 'hurt', 'scared', 'act', 'light', 'signal',
              'turn', 'startle', 'phone', 'hide', 'settings', 'close', 'reach', 'vanish', 'appear', 'peek', 'wander', 'wait', 'offer']
STAND = {'idle': [0, 1], 'scared': [0, 5], 'act': [3, 4, 5], 'light': [0, 1, 2], 'signal': [0, 1, 2, 3, 4, 5], 'hurt': [5],
         'drop': [5], 'stairs': [0, 1, 2, 3, 4, 5], 'climb': [0, 1, 2, 3, 4, 5],
         'turn': [0, 1, 2, 3, 4], 'startle': [0, 5], 'phone': [0, 1, 2, 3],
         'hide': [0, 1, 5], 'settings': [0, 1, 2, 3, 4, 5]}   # frames standing up (for the scale)
# per (id, kind) where a sheet's standing frames differ from the kind's (Dec 13: Koromaru's hiding sheet has him low until
# cell 5, where he's up on all fours again, as in his walk)
STAND_ID = {('koromaru', 'hide'): [5], ('usher', 'wait'): [0, 1, 2, 3, 4, 5]}
AIR = {'jump': [2, 3, 4], 'run': [2, 5], 'drop': [1, 2]}                          # frames drawn with the feet off the ground
HIPS = {'stairs', 'climb'}                                                         # aligned on the hips, not the feet
SCALE_FIX = {('solar', 'scared'): 1.0}      # (id, kind): scale vs the walk, by hand, where the measured one looks wrong on the contact sheet
# Koromaru (art batch 223a, Dec 4 2026): a dog's "standing height" isn't comparable in a leap up the ladder (tall diagonal
# frames: 0.73, drawn ~20% small) or sitting (act 3 / 5: head up, 0.86); both set from body area (sqrt of median area vs the walk)
SCALE_FIX.update({('koromaru', 'climb'): 0.92, ('koromaru', 'act'): 0.94})
AS_DRAWN = {'dread'}   # the follower's legs fade into smoke: no feet to find, so its cells keep their drawn heights
S_FIX = {'jungwon': 1.03, 'dread': 1.5, 'usher': 1.33, 'koromaru': 0.37, 'wander-harvester': 1.4, 'wander-windfall': 0.55}   # Koromaru: about 14% of the stage to Solar's 38% (art wiring 38). s not measurable: Jungwon's frames are separate big pictures; the follower's spec
# the follower's one-shot sheets (Nov 26): wisps that are nearly empty (appear / vanish), an arm that reaches (would drag the
# torso centre), a pillar that must stay put (peek): every cell is kept where it sits in its grid cell of the sheet, the
# ground line from the full-figure cells. Drawn at the walk sheet's own scale (same 1254 px sheets).
GRID_DRAWN = {('dread', k) for k in ('appear', 'vanish', 'reach', 'peek')}
# the Usher's one-shot sheets (Dec 18): it rises / unrolls / offers its lantern in place, so cells keep where they sit, like the follower's
GRID_DRAWN |= {('usher', k) for k in ('appear', 'vanish', 'offer')}
SCALE_FIX.update({k: 1.0 for k in GRID_DRAWN})   # their area can't be compared (wisps, a pillar, an arm out): sheet scale
PAD = 6


def read_js(path, name):
    """the object after the LAST `window.<name> = ` (the header comment shows the format too)"""
    t = path.read_text(); i = t.rfind(f'window.{name} = ')
    if i < 0: return {}
    body = t[i + len(f'window.{name} = '):].strip().rstrip(';').strip()
    return json.loads(body) if body.startswith('{') else {}


def sha(paths):
    h = hashlib.sha256()
    for p in paths: h.update(Path(p).read_bytes())
    return h.hexdigest()[:8]


def cuts(profile, n):
    """n-1 cut positions: for each expected grid line, the middle of the emptiest run within ±40% of a cell"""
    L = len(profile); out = [0]
    for i in range(1, n):
        e = L * i // n; lo, hi = max(out[-1] + 1, e - int(L / n * 0.4)), min(L - 1, e + int(L / n * 0.4))
        win = profile[lo:hi]; m = win.min(); runs, s = [], None
        for j, v in enumerate(win):
            if v <= m and s is None: s = j
            if (v > m or j == len(win) - 1) and s is not None: runs.append((s, j if v > m else j + 1)); s = None
        a, b = max(runs, key=lambda r: (r[1] - r[0], -abs((r[0] + r[1]) / 2 - (e - lo))))
        out.append(lo + (a + b) // 2)
    return out + [L]


def grid(im, cols=3, rows=2):
    """cells of a sheet, cut at the emptiest lines: [(cell image, (x0, y0), row)]"""
    a = np.asarray(im.getchannel('A')) > 16; ys = cuts(a.sum(1), rows); out = []
    for r in range(rows):
        xs = cuts(a[ys[r]:ys[r + 1]].sum(0), cols)
        for c in range(cols): out.append((im.crop((xs[c], ys[r], xs[c + 1], ys[r + 1])), (xs[c], ys[r]), r))
    return out


def body(cell, thr=40):
    """measure a cell on its opened alpha (thin weapons gone): head, feet, torso x, hips y, area; None if empty"""
    a = np.asarray(cell.getchannel('A')) > thr
    k = max(5, int(round(cell.height * 0.02)))
    b = nd.maximum_filter(nd.minimum_filter(a.astype(np.uint8), size=k), size=k) > 0   # an opening, separable (fast)
    lab, n = nd.label(b)
    if not n: return None
    sizes = nd.sum(b, lab, range(1, n + 1)); keep = np.isin(lab, 1 + np.nonzero(sizes >= sizes.max() * 0.04)[0])
    rows = np.nonzero(keep.sum(1) >= 3)[0]
    top, bot = int(rows[0]), int(rows[-1]) + 1
    t3 = top + (bot - top) // 3; m3 = top + 2 * (bot - top) // 3
    yy, xx = np.nonzero(keep[t3:m3])
    rr = np.nonzero(a.sum(1) >= 3)[0]
    return {'top': top, 'feet': bot, 'raw': int(rr[-1]) + 1, 'ht': bot - top, 'ax': float(np.median(xx)), 'hy': float(t3 + np.median(yy)),
            'area': int(keep.sum())}


def trim_box(cell):
    a = np.asarray(cell.getchannel('A')) > 8; ys, xs = np.nonzero(a.any(1))[0], np.nonzero(a.any(0))[0]
    return None if len(ys) == 0 else (int(xs[0]), int(ys[0]), int(xs[-1]) + 1, int(ys[-1]) + 1)


def frames_of(path_or_list, thr):
    """[(cell, origin, row, measure)] for a 3 x 2 sheet or a frame list (one cell per file, row 0)"""
    if isinstance(path_or_list, list):
        cells = [(Image.open(p).convert('RGBA'), (0, 0), 0) for p in path_or_list]
    else:
        im = Image.open(path_or_list).convert('RGBA')
        cells = [(im, (0, 0), 0)] if path_or_list.stem.endswith('-close') else grid(im)
    return [(c, o, r, body(c, thr)) for c, o, r in cells]


def src_files(pat='eq-*.png'):
    """Kat's files matching pat: the top of Equinox/ first, then its subfolders (art batch 207: she files sheets away into
    `equinox portraits:sheets/<id>/`, `equinox battle/` …); a name at the top wins; folders named old* (her older versions) and
    DO-NOT-OPEN files are skipped. Only read."""
    seen, out = set(), []
    for p in sorted(SRC.glob(pat)) + sorted(q for q in SRC.rglob(pat) if q.parent != SRC):
        if p.name in seen or p.name.startswith('DO-NOT-OPEN') or not p.is_file(): continue
        if any(part.lower().startswith(('old', 'replaced')) for part in p.relative_to(SRC).parts[:-1]): continue  # + Replaced (Claude)/: swapped-out originals
        seen.add(p.name); out.append(p)
    return out


def src_one(name):
    """one source by file name (top first, then the subfolders), or None"""
    fs = src_files(name); return fs[0] if fs else None


def sources():
    """{id: {kind: Path or [Path, ...]}} from Kat's eq-*.png files (src_files: the top of Equinox/, then its subfolders)"""
    # art batch 248 (Dec 16): an awakened look has its own id, `<id>-awakened` (solar-awakened, yunjin-awakened: EQUINOX-ART-TODO 82)
    got, lists, over = {}, {}, {}
    for p in sorted(src_files(), key=lambda q: q.name):
        m = re.match(r'eq-(\w+)-([a-z]+(?:-awakened)?)-(\d+)$', p.stem)
        if m and m.group(1) in SHEETS:
            lists.setdefault((m.group(2), SHEETS[m.group(1)]), []).append((int(m.group(3)), p)); continue
        # Kat's redo saved beside the original as eq-<sheet>-<id>-edit.png or -v2.png wins over it (Nov 27: Solar's edits)
        m = re.match(r'eq-(\w+)-([a-z]+(?:-awakened)?)-(edit|v2)$', p.stem)
        if m and m.group(1) in SHEETS: over[(m.group(2), SHEETS[m.group(1)])] = p; continue
        m = re.match(r'eq-(\w+)-([a-z]+(?:-awakened)?)$', p.stem)
        if not m: continue
        a, b = m.groups()
        if a in SHEETS: got.setdefault(b, {})[SHEETS[a]] = p
        elif a == 'dread' and b in DREAD: got.setdefault('dread', {})[b] = p
        elif a == 'usher' and b in USHER: got.setdefault('usher', {})[b] = p
        elif a == 'wander': got.setdefault('wander-' + b, {})['wander'] = p
    # a frame list in its own folder at the top of Equinox/ (Nov 26: `eq-jungwon-run/01-contact-near.png ... 06-...`):
    # eq-<id>-<sheet>/ or eq-<sheet>-<id>/, frames in the order of the number their names start with (only read, never moved)
    for d in sorted((p for p in SRC.rglob('eq-*') if p.is_dir() and not any(x.lower().startswith('old') for x in p.relative_to(SRC).parts)), key=lambda q: q.name):
        m = re.match(r'eq-([a-z]+)-([a-z]+)$', d.name)
        if not m: continue
        a, b = m.groups(); who, sheet = (b, a) if a in SHEETS else (a, b) if b in SHEETS else (None, None)
        if not who: continue
        fs = [(int(n.group(1)), p) for p in d.glob('*.png') if (n := re.match(r'(\d+)', p.name))]
        if fs: lists[(who, SHEETS[sheet])] = fs
    for (who, kind), fs in lists.items(): got.setdefault(who, {})[kind] = [p for _, p in sorted(fs)]
    for (who, kind), p in over.items(): got.setdefault(who, {})[kind] = p
    return got


def place(frames, kind, f, drawn=False, grid_drawn=False):
    """anchor of every frame in its scaled cell: (x, y) that goes on (ax, gy)"""
    meas = [m for _, _, _, m in frames]
    if grid_drawn:   # GRID_DRAWN: every cell exactly where it sits in its third / half of the sheet (wisps, a fixed pillar)
        W = max(o[0] + c.width for c, o, _, _ in frames); H = max(o[1] + c.height for c, o, _, _ in frames)
        hmax = max(m['ht'] for m in meas if m)
        full = [(i, o, r, m) for i, (_, o, r, m) in enumerate(frames) if m and m['ht'] >= 0.6 * hmax]
        dx = float(np.median([o[0] + m['ax'] - W * (i % 3 + .5) / 3 for i, o, r, m in full]))
        gd = float(np.median([o[1] + m['raw'] - H * r / 2 for i, o, r, m in full]))
        return [((W * (i % 3 + .5) / 3 + dx - o[0]) * f, (H * r / 2 + gd - o[1]) * f) for i, (_, o, r, _) in enumerate(frames)]
    if drawn:   # AS_DRAWN: keep each cell's height as drawn, on its row's median ground (lowest alpha > thr row)
        rows = {}
        for _, o, r, m in frames: rows.setdefault(r, []).append(m['raw'])
        return [(m['ax'] * f, float(np.median(rows[r])) * f) for _, o, r, m in frames]
    if kind in HIPS:
        d = float(np.median([m['feet'] - m['hy'] for m in meas if m]))
        return [(m['ax'] * f, (m['hy'] + d) * f) for m in meas]
    air = set(AIR.get(kind, []))
    ground = {}
    for i, (_, o, r, m) in enumerate(frames):
        if m and i not in air: ground.setdefault(r, []).append(o[1] + m['feet'])
    allg = [v for vs in ground.values() for v in vs]
    out = []
    for i, (_, o, r, m) in enumerate(frames):
        y = m['feet']
        if i in air:
            g = np.median(ground[r]) if r in ground else (np.median(allg) - (frames[i][1][1] - frames[0][1][1]) if allg else o[1] + y)
            lift = min(max(0.0, g - (o[1] + y)), 0.5 * m['ht'])
            y += lift
        out.append((m['ax'] * f, y * f))
    return out


def compose(frames, anchors, f):
    """every (scaled) frame on one canvas: anchors on (ax, gy). -> (images, w, h, ax, gy)"""
    boxes = []
    for (c, _, _, _), (x, y) in zip(frames, anchors):
        b = trim_box(c); boxes.append(b)
    L = max(x - b[0] * f for b, (x, _) in zip(boxes, anchors)) + PAD
    R = max(b[2] * f - x for b, (x, _) in zip(boxes, anchors)) + PAD
    U = max(y - b[1] * f for b, (_, y) in zip(boxes, anchors)) + PAD
    D = max(b[3] * f - y for b, (_, y) in zip(boxes, anchors)) + PAD
    w, h, ax, gy = int(np.ceil(L + R)), int(np.ceil(U + D)), int(round(L)), int(round(U))
    ims = []
    for (c, _, _, _), b, (x, y) in zip(frames, boxes, anchors):
        piece = c.crop(b)
        if f != 1: piece = piece.resize((max(1, round(piece.width * f)), max(1, round(piece.height * f))), Image.LANCZOS)
        cv = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        cv.alpha_composite(piece, (int(round(ax - x + b[0] * f)), int(round(gy - y + b[1] * f))))
        ims.append(cv)
    return ims, w, h, ax, gy


def walk_ref(frames):
    ms = [m for *_, m in frames if m]
    return {'ht': max(m['ht'] for m in ms), 'area': float(np.median([m['area'] for m in ms]))}


def scale_to_walk(who, kind, frames, ref, g):
    """this sheet's scale so it matches the walk (which is drawn at g)"""
    if (who, kind) in SCALE_FIX: return SCALE_FIX[(who, kind)] * g, 'fix'
    ms = [m for *_, m in frames]
    st = [ms[i]['ht'] for i in STAND_ID.get((who, kind), STAND.get(kind, [])) if i < len(ms) and ms[i]]
    if st: return g * ref['ht'] / float(np.max(st) if kind in ('stairs', 'climb') else np.median(st)), 'stand'
    return g * (ref['area'] / float(np.median([m['area'] for m in ms if m]))) ** 0.5, 'area'


def preview(path, ims, gy, ax, label):
    W = sum(i.width for i in ims) + 4 * len(ims); H = ims[0].height + 40
    sh = Image.new('RGB', (W, H), (96, 96, 106)); d = ImageDraw.Draw(sh); x = 0
    for i, im in enumerate(ims):
        sh.paste(im, (x, 30), im); d.line([(x, 30 + gy), (x + im.width, 30 + gy)], fill=(220, 0, 0), width=2)
        d.line([(x + ax, 30), (x + ax, 30 + im.height)], fill=(0, 200, 200), width=1); d.text((x + 4, 4), str(i), fill=(255, 255, 0))
        x += im.width + 4
    d.text((W - 300, 4), label, fill=(255, 255, 255))
    if sh.width > 3000: sh = sh.resize((3000, round(sh.height * 3000 / sh.width)))
    sh.save(path)


def save(im, path, q=90):
    im.save(path, 'WEBP', quality=q, method=6)


def cut_walk(ids, pv, only=None):
    srcs = sources(); OUT.mkdir(parents=True, exist_ok=True)
    idx_path = OUT / 'index.js'
    old = {}
    if idx_path.exists():
        old = read_js(idx_path, 'EQX_WALK_INDEX')
    solar_ht = walk_ref(frames_of(srcs['solar']['walk'], 40))['ht'] if not only else None
    report = []
    for who in sorted(srcs):
        if ids and who not in ids: continue
        kinds = srcs[who]; thr = 128 if who == 'dread' else 40
        if only:   # art batch 207: just these kinds, scaled to the walk's fig already in the index; the rest of the entry untouched
            ow = (old.get(who) or {}).get('walk')
            ks = [k for k in sorted(kinds, key=KIND_ORDER.index) if k in only]
            if not ks: continue
            if not ow: print('skip', who, '(no walk in the index)'); continue
            entry = dict(old[who]); ref = {'ht': float(ow['fig']), 'area': None}
            for kind in ks:
                src = kinds[kind]; frames = frames_of(src, thr)
                if any(m is None for *_, m in frames): print('EMPTY cell in', who, kind); continue
                f, how = scale_to_walk(who, kind, frames, ref, 1.0)
                anchors = place(frames, kind, f)
                ims, w, h, ax, gy = compose(frames, anchors, f)
                for i, im in enumerate(ims): save(im, OUT / f'{who}-{kind}-{i}.webp')
                e = {'n': len(ims), 'w': w, 'h': h, 'gy': gy, 'ax': ax, 'fig': int(ow['fig']), 'v': sha(src if isinstance(src, list) else [src])}
                entry[kind] = e
                report.append(f'{who:9s} {kind:7s} n={len(ims)} {w}x{h} gy={gy} ax={ax} fig={e["fig"]} scale={f:.3f} ({how})')
                if pv: preview_vs(Path(pv) / f'{who}-{kind}.png', who, kind, ims, gy, ax, f'{who} {kind} x{f:.3f} {how}', old[who])
            # keep the entry's kinds in KIND_ORDER
            old[who] = {'s': entry['s'], **{k: entry[k] for k in sorted((k for k in entry if k != 's'), key=KIND_ORDER.index)}}
            continue
        ref_kind = 'walk' if 'walk' in kinds else ('wander' if 'wander' in kinds else None)
        if not ref_kind: print('skip', who, '(no walk sheet yet)'); continue
        wf = frames_of(kinds[ref_kind], thr); ref = walk_ref(wf)
        if who in AS_DRAWN:   # head-to-ground: the row's ground line minus the head top, tallest frame
            g0 = {}
            for _, o, r, m in wf: g0.setdefault(r, []).append(m['raw'])
            ref['ht'] = max(float(np.median(g0[r])) - m['top'] for _, o, r, m in wf)
        # a frame list (Jungwon) comes in at its own big size: bring it to the pixel scale of the sheets
        g = 1.0
        if isinstance(kinds[ref_kind], list): g = solar_ht * S_FIX.get(who, 1) / ref['ht']
        s = S_FIX.get(who, round(ref['ht'] / solar_ht, 3))
        entry = {'s': s}
        for kind in sorted(kinds, key=KIND_ORDER.index):
            src = kinds[kind]; frames = wf if kind == ref_kind else frames_of(src, thr)
            gdrawn = (who, kind) in GRID_DRAWN
            if any(m is None for *_, m in frames) and not gdrawn: print('EMPTY cell in', who, kind); continue
            f, how = (g, 'ref') if kind == ref_kind else scale_to_walk(who, kind, frames, ref, g)
            anchors = place(frames, kind, f, who in AS_DRAWN, gdrawn)
            ims, w, h, ax, gy = compose(frames, anchors, f)
            for i, im in enumerate(ims): save(im, OUT / f'{who}-{kind}-{i}.webp')
            for stale in OUT.glob(f'{who}-{kind}-*.webp'):
                if int(stale.stem.rsplit('-', 1)[1]) >= len(ims): stale.unlink()
            # fig = the walk's tallest frame in OUTPUT px: every kind is already scaled to the walk (f includes the match), so it
            # is the same for all kinds (art batch 189 fix: it was ref ht x f, off by f / g: a few % for sheets, ~2.5x for
            # Jungwon's kinds, whose walk is a big-picture frame list)
            e = {'n': len(ims), 'w': w, 'h': h, 'gy': gy, 'ax': ax, 'fig': int(round(ref['ht'] * g)),
                 'v': sha(src if isinstance(src, list) else [src])}
            if kind in HIPS:
                d = float(np.median([m['feet'] - m['hy'] for *_, m in frames])); e['hy'] = int(round(gy - d * f))
            entry[kind] = e
            report.append(f'{who:9s} {kind:7s} n={len(ims)} {w}x{h} gy={gy} ax={ax} fig={e["fig"]} scale={f:.3f} ({how})')
            if pv: preview(Path(pv) / f'{who}-{kind}.png', ims, gy, ax, f'{who} {kind} x{f:.3f} {how}')
        old[who] = entry
    order = sorted(old, key=lambda k: (k != 'solar', k))
    body_js = '{\n' + ',\n'.join(f'  "{k}": ' + json.dumps(old[k], separators=(', ', ': ')) for k in order) + '\n}'
    t = idx_path.read_text() if idx_path.exists() else ''
    head = t[:t.rfind('*/') + 2] + '\n' if '*/' in t else ''
    idx_path.write_text(head + 'window.EQX_WALK_INDEX = ' + body_js + ';\n')
    print('\n'.join(report)); print('s:', {k: old[k]['s'] for k in order})


def preview_vs(path, who, kind, ims, gy, ax, label, entry):
    """a contact sheet for a new kind with the character's walk frame 0 and idle frame 0 first (both as cut), all at the draw
    scale the game uses (fig is shared, so equal pixels = equal size on screen): checks scale and ground line by eye"""
    refs = []
    for k in ('walk', 'idle'):
        e = entry.get(k)
        if not e: continue
        im = Image.open(OUT / f'{who}-{k}-0.webp').convert('RGBA')
        refs.append((im, e['gy'], e['ax'], k))
    H = max([ims[0].height] + [r[0].height for r in refs]); top = max([gy] + [r[1] for r in refs])
    W = sum(i.width for i in ims) + sum(r[0].width for r in refs) + 4 * (len(ims) + len(refs)) + 12
    sh = Image.new('RGB', (W, top + (H - min([gy] + [r[1] for r in refs])) + 40), (96, 96, 106)); d = ImageDraw.Draw(sh); x = 0
    for im, g, a, k in refs + [(i, gy, ax, str(n)) for n, i in enumerate(ims)]:
        y0 = 30 + top - g
        sh.paste(im, (x, y0), im); d.line([(x, 30 + top), (x + im.width, 30 + top)], fill=(220, 0, 0), width=2)
        d.line([(x + a, y0), (x + a, y0 + im.height)], fill=(0, 200, 200), width=1); d.text((x + 4, 4), k, fill=(255, 255, 0))
        x += im.width + 4 + (12 if k == 'idle' else 0)
    d.text((W - 300, 4), label, fill=(255, 255, 255))
    if sh.width > 3000: sh = sh.resize((3000, round(sh.height * 3000 / sh.width)))
    sh.save(path)


# ── Block layers ──────────────────────────────────────────────────────────────
def cells_trimmed(path):
    out = []
    for c, o, r in grid(Image.open(path).convert('RGBA')):
        b = trim_box(c); out.append(c.crop(b) if b else c)
    return out


SKY_KEYS = ['noon', 'night', 'garden', 'hall']
OPEN_FIX = {3: 1.21, 5: {0: 1.36, 1: 1.36, 2: 1.36}, 7: {0: 1.12, 1: 1.12, 2: 1.12}}   # a number = every open cell; a dict = cell -> scale (block 5: only the doors came out small, Nov 27); per block: scale the open sheet's cells to the props sheet's size (checked by the door overlay)

def cut_layers(blocks, pv):
    LAY.mkdir(parents=True, exist_ok=True); idx = {}
    idx_path = LAY / 'index.js'
    if idx_path.exists(): idx = read_js(idx_path, 'EQX_WELL_LAYERS')
    found = sorted({int(m.group(1)) for p in SRC.glob('eq-well-*-*.png') if (m := re.match(r'eq-well-(\d+)-', p.name))})
    # Act VI (Dec 18 2026): the Sky's four blocks, Kat's eq-sky-<key>-<part>.png -> eq-well-<key>-<part>.webp, index key = the
    # block id (noon night garden hall), so walk.js (numbered blocks) doesn't walk them until its going-up variants exist
    found += [k for k in SKY_KEYS if (SRC / f'eq-sky-{k}-far.png').exists()]
    for n in found:
        if blocks and n not in blocks and str(n) not in {str(b) for b in blocks}: continue
        src_pre = f'eq-sky-{n}' if n in SKY_KEYS else f'eq-well-{n}'
        # Kat's newer redo of a layer is saved beside the old one as eq-well-<n>-<part>-v2.png: the v2 wins (Nov 26)
        P = lambda part: next((q for q in (SRC / f'{src_pre}-{part}-v2.png', SRC / f'{src_pre}-{part}.png') if q.exists()), SRC / f'{src_pre}-{part}.png')
        e = idx.get(str(n), {}); pre = f'eq-well-{n}'
        if P('far').exists():
            im = Image.open(P('far')).convert('RGB')
            # a near-black frame line on the left / right edge (block 2's far has 2-3 px each side) shows as a dark seam
            # where the layer tiles: drop those outer columns only (darker than a third of the columns just inside; max 8 px)
            a = np.asarray(im).astype(float).mean(2).mean(0); L, R = 0, len(a)
            while L < 8 and a[L] < a[8:24].mean() / 3: L += 1
            while len(a) - R < 8 and a[R - 1] < a[-24:-8].mean() / 3: R -= 1
            # a black matte with a fade (block 4, Nov 26: ~70 px of black then ~70 px of fade each side, a dark stripe where it
            # tiles): when the very edge is black, trim through the fade to where the columns reach 60% of the middle's brightness
            mid = a[len(a) // 4: 3 * len(a) // 4].mean()
            if a[0] < 1:
                while L < len(a) * .15 and a[L] < mid * .6: L += 1
            if a[-1] < 1:
                while len(a) - R < len(a) * .15 and a[R - 1] < mid * .6: R -= 1
            if (L, R) != (0, len(a)): im = im.crop((L, 0, R, im.height)); print(f'block {n} far: edge columns dropped {L} left, {len(a) - R} right')
            save(im, LAY / f'{pre}-far.webp', 86)
            e['far'] = {'w': im.width, 'h': im.height, 'v': sha([P('far')])}
            if pv:
                a = np.asarray(im); sh = np.roll(a, a.shape[1] // 2, axis=1); Image.fromarray(sh).save(Path(pv) / f'{pre}-far-seam.png')
        if P('floor').exists():
            im = Image.open(P('floor')).convert('RGBA'); a = np.asarray(im.getchannel('A')) > 40
            top = int(np.nonzero(a.mean(1) > 0.5)[0][0])     # the first row the strip covers across at least half the width
            # the surface's own bumps sit above that row: back up to the first row with any of the strip in it
            rows = np.nonzero(a.any(1))[0]; top = int(rows[rows <= top][0]) if len(rows) else top
            cr = im.crop((0, top, im.width, im.height)); save(cr, LAY / f'{pre}-floor.webp')
            e['floor'] = {'w': cr.width, 'h': cr.height, 'top': 0, 'v': sha([P('floor')])}
        if P('props').exists() or P('open').exists():
            sets = {k: cells_trimmed(P(k)) for k in ('props', 'open') if P(k).exists()}
            # Kat's open sheet drawn at another size than her props sheet (block 3, Nov 26: the open door and chest came out ~0.82x
            # the shut ones, so the door shrank as it opened): scale the open cells to match (door height prop-0 vs open-0)
            if n in OPEN_FIX and 'open' in sets:
                f = OPEN_FIX[n]; fs = f if isinstance(f, dict) else {i: f for i in range(len(sets['open']))}
                sets['open'] = [c.resize((round(c.width * fs[i]), round(c.height * fs[i])), Image.LANCZOS) if i in fs else c for i, c in enumerate(sets['open'])]
                print(f'block {n} open: scaled x{f}')
            W = max(c.width for cs in sets.values() for c in cs); H = max(c.height for cs in sets.values() for c in cs)
            for k, cs in sets.items():
                nm = 'prop' if k == 'props' else 'open'
                for i, c in enumerate(cs):
                    cv = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cv.alpha_composite(c, ((W - c.width) // 2, H - c.height))
                    save(cv, LAY / f'{pre}-{nm}-{i}.webp')
                    if pv and nm == 'prop' and i == 0: door = cv
                    if pv and nm == 'open' and i < 3 and 'props' in sets:
                        A0 = np.asarray(door.getchannel('A')) > 40; A1 = np.asarray(cv.getchannel('A')) > 40
                        o = np.zeros((H, W, 3), np.uint8); o[A0 & A1] = (90, 90, 90); o[A1 & ~A0] = (230, 30, 30); o[A0 & ~A1] = (30, 200, 220)
                        Image.fromarray(o).save(Path(pv) / f'{pre}-door-{i}-over-prop0.png')
                        print(f'block {n} open-{i} vs prop-0: overlap {(A0 & A1).sum() / max(1, (A0 | A1).sum()):.2f}')
                e[nm] = {'n': len(cs), 'w': W, 'h': H, 'v': sha([P(k)])}
        for part, nm in (('build', 'build'), ('events', 'ev')):
            if P(part).exists():
                cs = cells_trimmed(P(part))
                for i, c in enumerate(cs): save(c, LAY / f'{pre}-{nm}-{i}.webp')
                e[nm] = {'n': len(cs), 'wh': [[c.width, c.height] for c in cs], 'v': sha([P(part)])}
        for part in ('mid', 'near', 'title'):
            if P(part).exists():
                im = Image.open(P(part)).convert('RGBA'); save(im, LAY / f'{pre}-{part}.webp')
                e[part] = {'w': im.width, 'h': im.height, 'v': sha([P(part)])}
        idx[str(n)] = e; print('block', n, sorted(e))
    js = ('/* Persona 3: Equinox · the Well\'s block layers that are cut (written by tools/equinox-walk.py, never by hand).\n'
          '   Files: assets/femc/equinox/art/well-layers/eq-well-<n>-<part>.webp (EQUINOX-ART-WIRING 38 "Block layers").\n'
          '   window.EQX_WELL_LAYERS = { "<block n>": {\n'
          '     far / mid / near / title: { w, h, v }      native size (far tiles left-right, parallax x.25; mid x.7; near x1.3)\n'
          '     floor: { w, h, top, v }                    the strip, cropped: its top surface is row `top` (on the 82% line)\n'
          '     prop / open: { n, w, h, v }                prop-0..5 / open-0..5 share ONE canvas w x h, base on its bottom edge\n'
          '     build / ev: { n, wh: [[w, h], ...], v }    each cell trimmed to itself\n'
          '     waydown: { w, h, v }                       Lights Out\'s way down, front-on, trimmed (art batch 207)\n'
          '   Act VI\'s Sky blocks are keyed by id (noon night garden hall: eq-sky-<id>-* sources); their waydown is one shared\n'
          '   picture, `file: \'eq-sky-waydown\'` (the Usher\'s offer, S6C6).\n'
          '   } }   v = the source\'s hash (cache version). */\n')
    idx_path.write_text(js + 'window.EQX_WELL_LAYERS = ' + json.dumps(idx, indent=1, sort_keys=True) + ';\n')


# ── Effects and the dark (art batch 198, Nov 28; EQUINOX-ART-WIRING 38 "Effects" / 38Z Z10-Z11) ───────────────────────
FXD = OUT / 'fx'
SINGLE = {'fog-low', 'fog-high', 'edges', 'ui-dread', 'ui-phone', 'ui-ambush', 'ui-caught', 'ui-caughtup', 'dread-lit'}
# art batch 207 (Nov 29; EQUINOX-ART-TODO 47A / 47F): pictures with their own names that go in with the effects
FX_NAMED = {'eq-well-prints': 'prints', 'eq-dread-lit': 'dread-lit'}   # whole pictures, kept as drawn (fog: no trim, it tiles)
def cut_fx(names, pv):
    """eq-fx-<name>.png and eq-dark-<name>.png (3 x 2) -> walk/fx/<name>-0..5.webp (dark ones as dark-<name>), each cell trimmed
    to itself; fx/index.js (window.EQX_WALK_FX) keeps per cell [w, h, ox, oy] = the trim box inside its grid cell and per sheet
    cw / ch = the median grid cell, so the walker can anchor a cell on its centre or its bottom as the sheet was drawn"""
    FXD.mkdir(parents=True, exist_ok=True); idx_path = FXD / 'index.js'
    idx = read_js(idx_path, 'EQX_WALK_FX') if idx_path.exists() else {}
    for p in sorted(src_files('eq-fx-*.png') + src_files('eq-dark-*.png') + src_files('eq-ui-*.png') + [q for n in FX_NAMED if (q := src_one(n + '.png'))], key=lambda q: q.name):
        m = re.match(r'eq-(fx|dark|ui)-([a-z-]+)$', p.stem)
        if p.stem in FX_NAMED: name = FX_NAMED[p.stem]
        elif not m: continue
        else: name = m.group(2) if m.group(1) == 'fx' else m.group(1) + '-' + m.group(2)
        if names and name not in names: continue
        im = Image.open(p).convert('RGBA')
        # one picture, not a 3 x 2 sheet (Nov 28): the fog strips, the dark edges, the meter frame, the phone, the banners
        cells = [(im, (0, 0), 0)] if name in SINGLE else grid(im); boxes = []
        for stale in FXD.glob(f'{name}-*.webp'):
            if stale.stem.rsplit('-', 1)[1].isdigit() and int(stale.stem.rsplit('-', 1)[1]) >= len(cells): stale.unlink()
        for i, (c, o, r) in enumerate(cells):
            b = (0, 0, c.width, c.height) if name.startswith('fog') else (trim_box(c) or (0, 0, 1, 1)); save(c.crop(b), FXD / f'{name}-{i}.webp')
            boxes.append([b[2] - b[0], b[3] - b[1], b[0], b[1], c.width, c.height])
        idx[name] = {'n': len(cells), 'c': boxes, 'v': sha([p])}
        print('fx', name, len(cells))
    js = ('/* Persona 3: Equinox · the side-on Well\'s effects and the dark (written by tools/equinox-walk.py fx, never by hand).\n'
          '   Files: assets/femc/equinox/art/walk/fx/<name>-<i>.webp, each cell trimmed. window.EQX_WALK_FX = { "<name>": { n, v,\n'
          '   c: [[w, h, ox, oy, cw, ch], ...] } }: the trimmed picture w x h sat at ox, oy inside its grid cell cw x ch. */\n')
    idx_path.write_text(js + 'window.EQX_WALK_FX = ' + json.dumps(idx, indent=1, sort_keys=True) + ';\n')


# ── Lights Out's way down (art batch 207, Nov 29; EQUINOX-ART-TODO 47W) ──────────────────────────────────────────────────
def cut_waydown(blocks, pv):
    """eq-waydown-<n>.png (one front-on picture, 4:3, transparent) -> well-layers/eq-well-<n>-waydown.webp, trimmed to what's
    drawn (q92 alpha); the layers index gains `waydown: { w, h, v }` (nothing else in it changes)"""
    idx_path = LAY / 'index.js'; idx = read_js(idx_path, 'EQX_WELL_LAYERS')
    for p in src_files('eq-waydown-*.png'):
        m = re.match(r'eq-waydown-(\d+)$', p.stem)
        if not m or (blocks and int(m.group(1)) not in blocks): continue
        n = m.group(1); im = Image.open(p).convert('RGBA'); b = trim_box(im); im = im.crop(b) if b else im
        save(im, LAY / f'eq-well-{n}-waydown.webp', 92)
        idx.setdefault(n, {})['waydown'] = {'w': im.width, 'h': im.height, 'v': sha([p])}
        print('block', n, 'waydown', im.size)
        if pv: sh = Image.new('RGB', im.size, (30, 8, 10)); sh.paste(im, (0, 0), im); sh.save(Path(pv) / f'waydown-{n}.png')
    t = idx_path.read_text(); head = t[:t.rfind('window.EQX_WELL_LAYERS = ')]
    if 'waydown' not in head: head = head.replace("     build / ev: { n, wh: [[w, h], ...], v }    each cell trimmed to itself\n",
                                                  "     build / ev: { n, wh: [[w, h], ...], v }    each cell trimmed to itself\n"
                                                  "     waydown: { w, h, v }                       Lights Out's way down, front-on, trimmed (art batch 207)\n")
    idx_path.write_text(head + 'window.EQX_WELL_LAYERS = ' + json.dumps(idx, indent=1, sort_keys=True) + ';\n')


def main():
    a = sys.argv[1:]; pv = None; only = None
    if '--preview' in a: i = a.index('--preview'); pv = a[i + 1]; del a[i:i + 2]; Path(pv).mkdir(parents=True, exist_ok=True)
    if '--kinds' in a: i = a.index('--kinds'); only = set(a[i + 1].split(',')); del a[i:i + 2]
    what = a[0] if a and a[0] in ('walk', 'layers', 'fx', 'waydown') else None; rest = a[1:] if what else a
    if what == 'waydown': return cut_waydown({int(x) for x in rest}, pv)
    if what in (None, 'walk'): cut_walk(set(rest) if what else set(), pv, only)
    if what in (None, 'layers'): cut_layers({int(x) if x.isdigit() else x for x in rest} if what else set(), pv)
    if what in (None, 'fx'): cut_fx(set(rest) if what else set(), pv)


if __name__ == '__main__':
    main()
