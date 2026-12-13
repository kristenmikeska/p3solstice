#!/usr/bin/env python3
"""Equinox's battle revamp art (EQUINOX-ART-TODO 64 and 65; Dec 1 2026): the P5-style battle UI sheets cut into pieces, the
black-and-white head plates trimmed, and the big fighters' 3 x 2 sheets cut into frames. Kat's sources are ONLY read (never
moved, renamed or rewritten): the eq-bui-*, eq-bui2-* and eq-big-* PNGs in ~/Documents/UniverseHub-Images/Femc Mode Images/
Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files). Re-run any time; a missing source is skipped.

  python3 tools/equinox-battle-ui.py [ui] [heads] [fighters] [pass] [fx] [allout] [WHO ...] [--preview DIR]
        default: all six; naming fighters (solar haechan ...) re-cuts only them (the index keeps the others);
        --preview writes contact sheets of every piece and frame into DIR (frames over a red ground line)

OUT  assets/femc/equinox/battle/art/revamp/
       ui/<piece>.webp          one file per piece, trimmed to its ink (+6 px), WebP q92 alpha (names in UI below)
       heads/<who>.webp         64P1-64P16, trimmed the same way
       fighters/<who>/<sheet>-<n>.webp   n = 0..5 (reading order), sheet = idle attack persona commands hurt moves
       pass/<who>-<n>.webp      65C0-C6 (who = slap haechan jungwon akihiko jihoon minji shinjiro), n = 0..5: the 3 x 2 sheet cut
                                on its equal cells (the arms run to the cell edges, so blobs can't be used), every frame cropped
                                to the SAME box (the union of the six cells' ink), so frames swap without moving; Real-ESRGAN 4x
                                upscale, saved at RES x the sheet's pixels (shown large)
       fx/<name>-<n>.webp       65D1 crit, 65D2 weak, 65D4 hit: cut like pass (same box for all six), the sheet's own pixels (small);
                                65D3 ink: six separate stains, each trimmed to its own ink
       allout/cloud-<n>.webp    69A brawl cloud (a 3 x 2 loop): cut like pass (one shared box), the sheet's own pixels
       allout/glass-<n>.webp    69C midnight glass (3 x 2): the same; index.allout.glass.ring = [cx, cy, r] of frame 0's round
                                glass as fractions of the frame (r of its width), so the page can lay it over the clock
       allout/slash.webp        69B finish slash: kept on its whole 16:9 canvas (it runs corner to corner as drawn), haze cleared
                                (art batch 218, Dec 2: index.allout = {cloud: {size, n, c}, glass: {size, n, c, ring}, slash: [w, h]})
       index.js                 window.EQX_REVAMP = { ui: {piece: [w, h]}, heads: {who: [w, h]}, fighters: {who: {canvas: [W, H],
                                  baseline: y (px from the top: the ground line), cx: the centre line x, fig: idle frame 0's
                                  head-to-heel px, sheets: {sheet: 6}, scale: {sheet: the size it was drawn at vs idle}}},
                                  pass: {who: {size: [w, h], n: 6, res, c: [x, y] the cell's centre in the frame (0-1)}},
                                  fx: {crit / weak / hit: {size, n, c, (crit) hole: [[x, y, r], ...] the plain dark middle per
                                  frame as fractions of the frame (r of its width)}, ink: {n, sizes: [[w, h], ...]}}, v: REV }
HOW  - haze: anything more than 6 px from alpha > 128 is cleared (as equinox-statup.py clean(): ChatGPT leaves a faint alpha
       1-20 glow over the whole canvas); the art's near-opaque alpha (249-254) is snapped to 255 so nothing is see-through.
     - pieces: the ink (alpha > 40, after the haze) is split into connected blobs; the big blobs are grouped into the sheet's
       rows / columns by the widest gaps between their centres (the item's own layout: e.g. 64N is 4 x 3), every small bit
       (specks, thread ends) joins the group whose box is nearest. A piece is never cropped.
     - fighters: one canvas per fighter for ALL their sheets. Each cell's blobs are given to the nominal 3 x 2 cell holding
       their centre (a blob reaching more than 4% of the sheet into a neighbour cell is reported). Size: each sheet's scale
       vs the idle sheet, from the fighter's HEAD: idle frame 0's head (top 16% of the body once thin weapons are
       opened away) template-matched at 0.70-1.35x in every cell of the sheet (best cell wins); only a clearly better match
       (+0.06 over 1.0x) rescales the sheet (reported when off by more than 5%). Dec 1: every sheet Kat sent fills its cell
       like the idle sheet, but some were drawn at another size (e.g. Haechan's dash / victory sheet at 0.80x). A match
       that the figures' heights can't back up (tallest frame vs idle's: s must lie within 0.75-1.12x of that ratio) is
       refused and the sheet kept at 1.0x (reported). Feet: every frame's lowest ink sits on one ground
       line. x: idle frames are lined up on frame 0's head (no jitter in the breathing loop); the other sheets keep each
       figure where it was drawn in its cell (the cell's centre on the canvas's centre line). Canvas = the union of every
       placed frame, symmetric round the centre line, never cropped (asserted).
"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageDraw
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
OUT = ROOT / 'assets/femc/equinox/battle/art/revamp'

# sheet -> (layout, names in reading order). layout: 'one', ('rows', n), ('cols', n), ('grid', cols, rows)
UI = {
    'eq-bui-words.png': (('rows', 7), ['word-skill', 'word-attack', 'word-guard', 'word-item', 'word-tactics', 'word-rush', 'word-pass']),  # 64A
    'eq-bui-cmd-plates.png': (('rows', 2), ['cmd-plate', 'cmd-plate-on']),                       # 64B
    'eq-bui-burst.png': ('one', ['burst']),                                                       # 64C
    'eq-bui-bubble.png': ('one', ['bubble']),                                                     # 64D
    'eq-bui-ebars-v1.png': (('rows', 2), ['ebar-p5-v1', 'ebar-p3-v1']),                           # 64E (first try)
    'eq-bui-ebars-v2.png': (('rows', 2), ['ebar-p5-v2', 'ebar-p3-v2']),                           # 64E (second try)
    'eq-bui-ring.png': ('one', ['ring-p3']),                                                      # 64G
    'eq-bui-theurgy.png': (('cols', 2), ['theurgy-ribbon', 'theurgy-star']),                      # 64H
    'eq-bui-panel.png': ('one', ['panel-p3']),                                                    # 64I
    'eq-bui-xplates.png': (('rows', 2), ['xplate', 'xplate-on']),                                 # 64J
    'eq-bui-action.png': ('one', ['action']),                                                     # 64K
    'eq-bui-buttons.png': (('cols', 3), ['btn-speed', 'btn-auto', 'btn-menu']),                   # 64L
    'eq-bui-turn-frame.png': ('one', ['turn-frame']),                                             # 64M
    'eq-bui-elements.png': (('grid', 4, 3), ['el-sl', 'el-st', 'el-pi', 'el-fi', 'el-ic', 'el-el', 'el-wi', 'el-li',
                                             'el-da', 'el-al', 'el-heal', 'el-sup']),            # 64N
    'eq-bui-onemore.png': ('one', ['onemore']),                                                   # 64O
    'eq-bui-tags.png': (('grid', 2, 2), ['danger', 'critical', 'down', 'weak']),                  # 64Q
    'eq-bui-banners.png': (('rows', 2), ['start', 'victory']),                                    # 64R
    'eq-bui-allout.png': ('one', ['allout']),                                                     # 64S
    'eq-bui-wipe.png': ('one', ['wipe']),                                                         # 64T
    'eq-bui-plates.png': (('rows', 2), ['plate-name', 'skillrow']),                               # 64U (top = the name tag)
    'eq-bui2-cmd-plates.png': (('rows', 3), ['cmd2-plate', 'cmd2-plate-on', 'cmd2-plate-off']),   # 65A1
    'eq-bui2-head-frame-v1.png': (('cols', 2), ['head-frame-v1', 'head-frame-on-v1']),            # 65A2 (first try)
    'eq-bui2-head-frame-v2.png': (('cols', 2), ['head-frame-v2', 'head-frame-on-v2']),            # 65A2 (second try)
    'eq-bui2-head-frame.png': (('cols', 2), ['head-frame', 'head-frame-on']),                     # 65A2 (Kat's final, Dec 1)
    'eq-bui2-corners.png': (('grid', 2, 2), ['corner-tl', 'corner-tr', 'corner-bl', 'corner-br']),  # 65A3
    'eq-bui2-target.png': (('cols', 3), ['target-heart', 'target-heart-beat', 'target-ring']),    # 65A4
}
HEADS = ['solar', 'haechan', 'jungwon', 'minji', 'akihiko', 'yukari', 'junpei', 'mitsuru', 'aigis', 'shinjiro', 'koromaru',
         'jihoon', 'yunjin', 'hyein', 'hanni', 'ken']                                             # 64P1-64P16
FIGHTERS = ['solar', 'haechan', 'jungwon', 'minji', 'yunjin', 'hanni', 'hyein', 'jihoon', 'akihiko', 'mitsuru', 'yukari',
            'junpei', 'aigis', 'shinjiro', 'koromaru', 'ken']                                     # 65B1-65B16
SHEETS = ['idle', 'attack', 'persona', 'commands', 'hurt', 'moves']                               # 65B?a-f
PAD = 6
problems = []


def load(p):
    """the source as RGBA with the haze cleared and the near-opaque alpha snapped to 255"""
    a = np.asarray(Image.open(p).convert('RGBA')).copy(); al = a[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=6)
    gone = (~keep) & (al > 0); a[gone, 3] = 0
    a[a[..., 3] >= 240, 3] = 255
    return a, gone.mean()


# Dec 1 (Kat: the poses looked blurry sized up): the fighters' pixels come from a 4x Real-ESRGAN anime upscale of each sheet
# (realesrgan-ncnn-vulkan, model realesrgan-x4plus-anime, installed at ~/.local/share/realesrgan/pkg), cached by the
# source's hash in ~/.local/share/realesrgan/cache/. Everything is still MEASURED on Kat's sheet (cells, head match, scale);
# each frame is then taken from the upscale at the same box, masked by its cell, and saved at RES x the sheet's pixels.
# No upscaler found = the sheet's own pixels at RES x (soft; reported).
import hashlib, subprocess
UPS = Path.home() / '.local/share/realesrgan'
RES = 2

def upscaled(p, a_clean):
    exe = UPS / 'pkg/realesrgan-ncnn-vulkan'
    h = hashlib.sha256(p.read_bytes()).hexdigest()[:16]
    out = UPS / 'cache' / f'{p.stem}-{h}-x4.png'
    if not out.exists():
        if not exe.exists():
            problems.append(f'{p.name}: no upscaler at {exe}, frames are the sheet stretched (soft)')
            return np.asarray(Image.fromarray(a_clean).resize((a_clean.shape[1] * 4, a_clean.shape[0] * 4), Image.LANCZOS))
        out.parent.mkdir(parents=True, exist_ok=True)
        print(f'  upscaling {p.name} (about 30 s)')
        subprocess.run([str(exe), '-i', str(p), '-o', str(out), '-n', 'realesrgan-x4plus-anime'], cwd=exe.parent,
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    u = np.asarray(Image.open(out).convert('RGBA')).copy()
    al = u[..., 3]; al[al >= 240] = 255
    return u


def blobs(a, thr=40, join=3):
    """connected blobs of ink: (label image over the soft ink, list of (id, area, cy, cx, (x0, y0, x1, y1)))"""
    m = a[..., 3] > thr
    lab, n = nd.label(nd.binary_dilation(m, iterations=join))
    lab = np.where(a[..., 3] > 0, lab, 0)
    out = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        if sl is None: continue
        mm = lab[sl] == i; area = int((mm & (a[sl][..., 3] > thr)).sum())
        if area == 0: continue
        ys, xs = np.nonzero(mm)
        out.append((i, area, sl[0].start + ys.mean(), sl[1].start + xs.mean(), (sl[1].start, sl[0].start, sl[1].stop, sl[0].stop)))
    return lab, out


def split1(vals, n):
    """split sorted centre values into n groups at the n-1 widest gaps; returns the cut points"""
    v = sorted(vals)
    if n <= 1 or len(v) < n: return []
    gaps = sorted(range(len(v) - 1), key=lambda i: v[i + 1] - v[i], reverse=True)[:n - 1]
    return sorted((v[i] + v[i + 1]) / 2 for i in gaps)


def groups(a, layout):
    """[(mask of the piece over the sheet)] in reading order"""
    lab, bl = blobs(a)
    if not bl: return []
    big_a = max(b[1] for b in bl)
    big = [b for b in bl if b[1] >= big_a * 0.02]
    if layout == 'one': nc, nr = 1, 1
    elif layout[0] == 'rows': nc, nr = 1, layout[1]
    elif layout[0] == 'cols': nc, nr = layout[1], 1
    else: nc, nr = layout[1], layout[2]
    xc = split1([b[3] for b in big], nc); yc = split1([b[2] for b in big], nr)
    if len(xc) != nc - 1 or len(yc) != nr - 1 or len({(int(np.searchsorted(yc, b[2])), int(np.searchsorted(xc, b[3]))) for b in big}) < nc * nr:
        return lines(a, nc, nr)
    cell = lambda cy, cx: int(np.searchsorted(yc, cy)) * nc + int(np.searchsorted(xc, cx))
    owner = {b[0]: cell(b[2], b[3]) for b in big}
    boxes = {}
    for b in big:
        k = owner[b[0]]; x0, y0, x1, y1 = b[4]; o = boxes.get(k)
        boxes[k] = (x0, y0, x1, y1) if o is None else (min(o[0], x0), min(o[1], y0), max(o[2], x1), max(o[3], y1))
    for b in bl:
        if b[0] in owner: continue
        def dist(k):
            x0, y0, x1, y1 = boxes[k]; dx = max(x0 - b[3], 0, b[3] - x1); dy = max(y0 - b[2], 0, b[2] - y1); return dx * dx + dy * dy
        owner[b[0]] = min(boxes, key=dist)
    out = []
    for k in range(nc * nr):
        ids = [i for i, c in owner.items() if c == k]
        out.append(np.isin(lab, ids) if ids else np.zeros(lab.shape, bool))
    return out


def lines(a, nc, nr):
    """fallback when pieces touch (their shadows run into each other, e.g. 64A's stacked words): each boundary is the cheapest
    seam through the ink (a path that weaves through the gaps between letters and cuts as little ink as it must), found near
    where the boundary should be (the ink's span split evenly). Grids fall back to straight lines."""
    m = (a[..., 3] > 40); H, W = m.shape
    def spans(prof, n):
        nz = np.nonzero(prof)[0]; lo, hi = nz.min(), nz.max() + 1; step = (hi - lo) / n
        return [(int(lo + k * step - step * .45), int(lo + k * step + step * .45)) for k in range(1, n)]
    def seam(cost, w0, w1):
        """cheapest left-to-right path of row indices within [w0, w1) through cost (rows x cols)"""
        c = cost[w0:w1].astype(np.float64) + 1.0; h, w = c.shape
        acc = c[:, 0].copy(); back = np.zeros((h, w), np.int8)
        for x in range(1, w):
            up = np.r_[np.inf, acc[:-1]]; dn = np.r_[acc[1:], np.inf]
            st = np.vstack([up, acc, dn]); k = st.argmin(0); acc = st[k, np.arange(h)] + c[:, x]; back[:, x] = k - 1
        y = int(acc.argmin()); path = np.zeros(w, int)
        for x in range(w - 1, -1, -1):
            path[x] = y; y = int(np.clip(y + int(back[y, x]), 0, h - 1))
        return path + w0
    cost = a[..., 3].astype(np.float64)
    if nc == 1 or nr == 1:
        rows = nc == 1
        cst = cost if rows else cost.T
        n = nr if rows else nc
        paths = [seam(cst, w0, w1) for w0, w1 in spans((m if rows else m.T).sum(1), n)]
        idx = np.zeros(cst.shape, int)
        for pth in paths: idx += (np.arange(cst.shape[0])[:, None] > pth[None, :])
        cell = idx if rows else idx.T
        cut = sum(int((cst[pth, np.arange(len(pth))] > 40).sum()) for pth in paths)
        if cut: problems.append(f'pieces touch: the seams between them had to cut through {cut} px of ink (check the edges)')
        return [cell == k for k in range(nc * nr)]
    yc = [int((w0 + w1) / 2) for w0, w1 in spans(m.sum(1), nr)]; xc = [int((w0 + w1) / 2) for w0, w1 in spans(m.sum(0), nc)]
    problems.append(f'pieces touch: cut along straight lines at y {yc} x {xc} (check the edges)')
    ys = np.searchsorted(yc, np.arange(H), side='right'); xs = np.searchsorted(xc, np.arange(W), side='right')
    cell = ys[:, None] * nc + xs[None, :]
    return [cell == k for k in range(nc * nr)]


def trim(a, m):
    """the piece cut to its ink + PAD; stray specks (under 40 px of ink, far from the piece) don't stretch the box"""
    ink = m & (a[..., 3] > 40)
    lab, n = nd.label(nd.binary_dilation(ink, iterations=3))
    if n > 1:
        sizes = nd.sum(ink, lab, range(1, n + 1)); keep = np.isin(lab, 1 + np.nonzero(sizes >= 40)[0])
        m = m & nd.binary_dilation(keep, iterations=4)
    ys, xs = np.nonzero(m & (a[..., 3] > 8))
    x0, y0, x1, y1 = max(xs.min() - PAD, 0), max(ys.min() - PAD, 0), min(xs.max() + 1 + PAD, a.shape[1]), min(ys.max() + 1 + PAD, a.shape[0])
    c = a[y0:y1, x0:x1].copy(); c[~m[y0:y1, x0:x1] | (c[..., 3] <= 8), 3] = 0
    return c, (x0, y0, x1, y1)


def touches_edge(a, m):
    """the piece's opaque ink runs into the canvas edge (cut off in the source)"""
    s = m & (a[..., 3] > 128)
    return s[0].any() or s[-1].any() or s[:, 0].any() or s[:, -1].any()


def save(arr, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(arr).save(path, 'WEBP', quality=92, method=6)


# ── UI pieces and heads ──────────────────────────────────────────────────────────
def cut_ui(index, pv):
    got = {}
    for src, (layout, names) in UI.items():
        p = ew.src_one(src)
        if not p: print('  (no', src + ')'); continue
        a, frac = load(p)
        n0 = len(problems); ms = groups(a, layout)
        if len(problems) > n0: problems[-1] = src + ': ' + problems[-1]
        assert len(ms) == len(names), (src, len(ms))
        for name, m in zip(names, ms):
            c, box = trim(a, m)
            save(c, OUT / 'ui' / f'{name}.webp'); got[name] = [c.shape[1], c.shape[0]]
            edge = touches_edge(a, m)
            if edge and name != 'panel-p3': problems.append(f'{src}: {name} runs into the edge of the picture (cut off)')
        print(f'  {src}: {", ".join(names)} (haze {frac * 100:.1f}%)')
    index['ui'] = got
    if pv: contact([(n, OUT / 'ui' / f'{n}.webp') for n in got], pv / 'revamp-ui.png', 230)


def cut_heads(index, pv):
    got = {}
    for who in HEADS:
        p = ew.src_one(f'eq-bui-head-{who}.png')
        if not p: continue
        a, frac = load(p)
        m = groups(a, 'one')[0]
        c, box = trim(a, m)
        save(c, OUT / 'heads' / f'{who}.webp'); got[who] = [c.shape[1], c.shape[0]]
        if touches_edge(a, m): problems.append(f'eq-bui-head-{who}.png: the cut-out runs into the edge of the picture')
    print('  heads:', ', '.join(got))
    index['heads'] = got
    if pv: contact([(n, OUT / 'heads' / f'{n}.webp') for n in got], pv / 'revamp-heads.png', 230)


# ── Big fighters ─────────────────────────────────────────────────────────────────
def gray(c):
    rgb = c[..., :3].astype(np.float32); al = c[..., 3:4].astype(np.float32) / 255
    return (rgb.mean(2, keepdims=True) * al + 128 * (1 - al))[..., 0].astype(np.float32)


def fighter_cells(a, src):
    """six (cell RGBA in sheet coords as a full-size masked array, box) by nominal 3 x 2 cell of each blob's centre"""
    H, W = a.shape[:2]; cw, ch = W / 3, H / 2
    lab, bl = blobs(a, thr=40, join=2)
    own = {}
    for i, area, cy, cx, box in bl:
        k = min(int(cy // ch), 1) * 3 + min(int(cx // cw), 2); own[i] = k
        c0, r0 = k % 3, k // 3
        L, T, R, B = c0 * cw, r0 * ch, (c0 + 1) * cw, (r0 + 1) * ch
        over = max(L - box[0], box[2] - R, T - box[1], box[3] - B)
        if area > 400 and over > 0.04 * W:
            problems.append(f'{src}: cell {k + 1} reaches {over / W * 100:.0f}% of the sheet into the next cell')
    cells = []
    for k in range(6):
        ids = [i for i, c in own.items() if c == k]
        m = np.isin(lab, ids)
        if not m.any(): raise SystemExit(f'{src}: cell {k + 1} is empty')
        c = a.copy(); c[~m, 3] = 0
        ys, xs = np.nonzero(c[..., 3] > 40)
        cells.append((c, (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)))
    return cells


def head_box(c, box):
    """frame's head: the body once thin weapons are opened away, its top 16%"""
    m = c[..., 3] > 128
    k = max(5, int((box[3] - box[1]) * 0.03)) | 1
    body = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((k, k), np.uint8))
    lab, n = nd.label(body)
    if n == 0: body = m
    else:
        sizes = nd.sum(body, lab, range(1, n + 1)); body = lab == (1 + int(np.argmax(sizes)))
    ys, xs = np.nonzero(body)
    top, bot = ys.min(), ys.max(); hh = int((bot - top) * 0.16)
    band = body[top:top + hh]; bx = np.nonzero(band.any(0))[0]
    return int(bx.min()), int(top), int(bx.max()) + 1, int(top + hh), int(bot - top)


def region(c, box, P=40):
    """the frame's grey picture round its ink box (for head matching), and its top-left in sheet coords"""
    x0, y0, x1, y1 = box; ox, oy = max(0, x0 - P), max(0, y0 - P)
    return gray(c[oy:y1 + P, ox:x1 + P]), (ox, oy)


def match(tpl, reg, s):
    g, (ox, oy) = reg
    t = cv2.resize(tpl, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR)
    if g.shape[0] < t.shape[0] or g.shape[1] < t.shape[1]: return -1, (0, 0)
    r = cv2.matchTemplate(g, t, cv2.TM_CCOEFF_NORMED); _, sc, _, loc = cv2.minMaxLoc(r)
    return sc, (loc[0] + ox, loc[1] + oy)


def sheet_scale(tpl, regs):
    """the head's best size in this sheet vs idle; 1.0 unless another size matches clearly better (every sheet so far is
    drawn to fill its cell like the idle sheet, and a flat score curve, e.g. hurt poses with tilted heads, says nothing)"""
    score = lambda s: max(match(tpl, r, s)[0] for r in regs)
    s1 = score(1.0); best = (s1, 1.0)
    for s in np.arange(0.70, 1.351, 0.05):
        sc = score(s)
        if sc > best[0]: best = (sc, s)
    for s in np.arange(best[1] - 0.04, best[1] + 0.041, 0.01):
        sc = score(s)
        if sc > best[0]: best = (sc, s)
    if best[0] - s1 < 0.06: return 1.0, s1
    return round(float(best[1]), 3), best[0]


def cut_fighters(index, pv, only=None):
    got = index.get('fighters', {})
    for who in (only or FIGHTERS):
        # a sheet Kat had to make in tries (eq-big-yunjin-commands-1/-2/-3.png, Dec 1): the first try is the full 3 x 2 sheet
        # a redo saved beside the first try as eq-big-<who>-<sheet>-v2.png wins over it (Dec 13: Ken's Persona sheet, Evoker redo)
        srcs = [(k, ew.src_one(f'eq-big-{who}-{k}-v2.png') or ew.src_one(f'eq-big-{who}-{k}.png') or ew.src_one(f'eq-big-{who}-{k}-1.png')) for k in SHEETS]
        srcs = [(k, p) for k, p in srcs if p]
        if not srcs: continue
        if srcs[0][0] != 'idle':
            problems.append(f'{who}: no idle sheet yet, so the other sheets were not cut (the idle sheet sets the size)')
            continue
        frames = []          # (sheet, n, scaled cell array, x offset to the centre line, ink box in the scaled array)
        scales = {}
        tpl = None
        for key, p in srcs:
            a, frac = load(p)
            H, W = a.shape[:2]; cw, ch = W / 3, H / 2
            cells = fighter_cells(a, p.name)
            up = upscaled(p, a)
            if tpl is None:
                idle_cells = cells
                c0, b0 = cells[0]; hx0, hy0, hx1, hy1, fig = head_box(c0, b0)
                tpl = gray(c0)[hy0:hy1, hx0:hx1]; ref_head = (hx0, hy0)
                s, score = 1.0, 1.0
            else:
                s, score = sheet_scale(tpl, [region(c, b) for c, b in cells])
                # sanity check against the figures' heights: every sheet fills its cells about the same, so a sheet drawn
                # bigger can't have its tallest figure as tall as idle's, and one drawn much smaller would have to stand very
                # tall (Haechan's and Jungwon's upright victory frames vs their deep idle crouch: 0.80-0.86 is real)
                r = max(b[3] - b[1] for _, b in cells) / max(b[3] - b[1] for _, b in idle_cells)
                if s > r * 1.12 or s < r * 0.75:
                    problems.append(f'{p.name}: the head match said {s:.2f}x but the figures\' heights disagree; kept 1.00x (check by eye)')
                    s = 1.0
            scales[key] = round(1 / s, 3)
            note = f'  {p.name}: drawn at {s:.2f}x the idle size (head match {score:.2f}), haze {frac * 100:.1f}%'
            if abs(s - 1) > 0.05: problems.append(f'{p.name}: drawn at {s:.2f}x the idle sheet\'s size (brought back to the idle size)')
            if score < 0.45: problems.append(f'{p.name}: the head barely matches the idle sheet (score {score:.2f}): check the face / scale by eye')
            print(note)
            for n, (c, box) in enumerate(cells):
                col, row = n % 3, n // 3
                x0, y0, x1, y1 = box
                m = c[y0:y1, x0:x1, 3] > 0
                m4 = nd.binary_dilation(np.kron(m, np.ones((4, 4), bool)), iterations=3)
                crop = up[y0 * 4:y1 * 4, x0 * 4:x1 * 4].copy(); crop[~m4, 3] = 0
                if key == 'idle' and n > 0:
                    sc2, loc = match(tpl, region(c, box), 1.0)
                    # line up on frame 0's head: frame 0's head x in its own cell vs this frame's
                    dx_head = (loc[0] - col * cw) - ref_head[0]
                    left = x0 - col * cw - dx_head - cw / 2      # crop's left edge relative to the centre line
                else:
                    left = x0 - (col + .5) * cw                     # as drawn in its cell
                f = RES / (4 * s)                                   # the upscale is 4x the sheet; frames are RES x idle's size
                crop = np.asarray(Image.fromarray(crop).resize((max(1, round(crop.shape[1] * f)), max(1, round(crop.shape[0] * f))), Image.LANCZOS))
                left = left * RES / s
                frames.append((key, n, crop, left))
        # canvas: feet (each crop's bottom) on the ground line, symmetric round the centre line
        half = max(max(-f[3], f[3] + f[2].shape[1]) for f in frames) + 8 * RES
        Hc = max(f[2].shape[0] for f in frames) + 8 * RES
        Wc = int(np.ceil(2 * half)); gy = Hc - 4 * RES; cx = Wc / 2
        for key, n, crop, left in frames:
            cv = np.zeros((Hc, Wc, 4), np.uint8)
            x = int(round(cx + left)); y = gy - crop.shape[0]
            assert x >= 0 and y >= 0 and x + crop.shape[1] <= Wc, f'{who} {key}-{n} cropped'
            cv[y:y + crop.shape[0], x:x + crop.shape[1]] = crop
            save(cv, OUT / 'fighters' / who / f'{key}-{n}.webp')
        got[who] = {'canvas': [Wc, Hc], 'baseline': gy, 'cx': round(cx, 1), 'fig': int(fig * RES), 'res': RES,
                    'sheets': {k: 6 for k, _ in srcs}, 'scale': scales}
        print(f'  {who}: canvas {Wc} x {Hc}, ground line y {gy}, idle figure {fig} px tall')
        if pv:
            contact([(f'{k}-{n}', OUT / 'fighters' / who / f'{k}-{n}.webp') for k, _ in srcs for n in range(6)],
                    pv / f'revamp-{who}.png', 200, ground=gy / Hc)
    index['fighters'] = got


# ── Pass it on (65C) and the damage effects (65D) ───────────────────────────────────
PASS = ['slap', 'haechan', 'jungwon', 'akihiko', 'jihoon', 'minji', 'shinjiro']                  # 65C0-C6: eq-pass-<who>.png
FX = {'crit': 'anim', 'weak': 'anim', 'ink': 'decal', 'hit': 'anim'}                               # 65D1-D4: eq-fx-<name>.png
# the frames' version: EQXArt adds ?v= to every fighter frame (a re-cut keeps the file names); bump it on any re-cut
REV = 3


def grid_cells(a):
    """the six equal cells of a 3 x 2 sheet: (x0, y0, x1, y1) in reading order"""
    H, W = a.shape[:2]
    return [(round(c * W / 3), round(r * H / 2), round((c + 1) * W / 3), round((r + 1) * H / 2)) for r in range(2) for c in range(3)]


def cut_anim(p, a, outdir, stem, up=None, edges=('t', 'b', 'l', 'r'), blob=False):
    """the six cells cropped to ONE box (the union of their ink, + PAD) so the frames register; from the 4x upscale at RES x
    when up is given. blob=True (the damage pops, whose splashes and spikes reach past their cell): each blob of ink belongs to
    the cell holding its centre, and the shared box may reach past the cell (a blob is never cut). Returns ([w, h], [cx, cy] the
    cell centre in the frame, box in cell coords, cells)."""
    cells = grid_cells(a); ink = a[..., 3] > 40
    if blob:
        H, W = a.shape[:2]; lab, bl = blobs(a, thr=40, join=2); own = np.zeros(lab.max() + 1, int) - 1
        for i, area, cy, cx, box in bl: own[i] = min(int(cy // (H / 2)), 1) * 3 + min(int(cx // (W / 3)), 2)
        cellof = np.where(lab > 0, own[lab], -1)
        P = max(W // 3, H // 2)                       # pad the sheet so a box reaching past it stays in range
        a = np.pad(a, ((P, P), (P, P), (0, 0))); cellof = np.pad(cellof, P, constant_values=-1); ink = a[..., 3] > 40
        cells = [(x0 + P, y0 + P, x1 + P, y1 + P) for x0, y0, x1, y1 in cells]
        edges = ()
    u = None
    for k, (x0, y0, x1, y1) in enumerate(cells):
        if blob:
            m = cellof == k; ys, xs = np.nonzero(m & ink); ys = ys - y0; xs = xs - x0
            if len(xs) and (xs.min() < 0 or ys.min() < 0 or xs.max() >= x1 - x0 or ys.max() >= y1 - y0):
                problems.append(f'{p.name}: frame {k + 1} reaches past its cell (kept whole: its splash / spikes cross the line)')
        else:
            ys, xs = np.nonzero(ink[y0:y1, x0:x1])
        if not len(xs): problems.append(f'{p.name}: cell {k + 1} is empty'); continue
        b = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        u = b if u is None else (min(u[0], b[0]), min(u[1], b[1]), max(u[2], b[2]), max(u[3], b[3]))
        # ink on a cell's edge: for fx nothing should touch; for pass the arms run in from the left / right edges by design
        m = ink[y0:y1, x0:x1] & (a[y0:y1, x0:x1, 3] > 128)
        side = {'t': m[0].sum(), 'b': m[-1].sum(), 'l': m[:, 0].sum(), 'r': m[:, -1].sum()}
        hit = [e for e in edges if side[e] > 2]
        if hit: problems.append(f'{p.name}: cell {k + 1} runs into its {"/".join({"t": "top", "b": "bottom", "l": "left", "r": "right"}[e] for e in hit)} edge (cut off there)')
    cw, ch = cells[0][2] - cells[0][0], cells[0][3] - cells[0][1]
    if blob: bx0, by0, bx1, by1 = u[0] - PAD, u[1] - PAD, u[2] + PAD, u[3] + PAD
    else: bx0, by0, bx1, by1 = max(u[0] - PAD, 0), max(u[1] - PAD, 0), min(u[2] + PAD, cw), min(u[3] + PAD, ch)
    size = None
    for k, (x0, y0, x1, y1) in enumerate(cells):
        X0, Y0, X1, Y1 = x0 + bx0, y0 + by0, x0 + bx1, y0 + by1
        if not blob: X1, Y1 = min(X1, x1), min(Y1, y1)
        if up is None:
            c = a[Y0:Y1, X0:X1].copy()
            if blob: c[cellof[Y0:Y1, X0:X1] != k, 3] = 0
        else:
            m4 = nd.binary_dilation(np.kron(a[Y0:Y1, X0:X1, 3] > 0, np.ones((4, 4), bool)), iterations=3)
            c = up[Y0 * 4:Y1 * 4, X0 * 4:X1 * 4].copy(); c[~m4, 3] = 0
            c = np.array(Image.fromarray(c).resize(((X1 - X0) * RES, (Y1 - Y0) * RES), Image.LANCZOS))
        c[c[..., 3] <= 8, 3] = 0
        save(c, outdir / f'{stem}-{k}.webp'); size = [c.shape[1], c.shape[0]]
    cen = [round((cw / 2 - bx0) / (bx1 - bx0), 4), round((ch / 2 - by0) / (by1 - by0), 4)]
    return size, cen, (bx0, by0, bx1, by1), cells


def cut_pass(index, pv):
    got = {}
    for who in PASS:
        p = ew.src_one(f'eq-pass-{who}.png')
        if not p: continue
        a, frac = load(p)
        up = upscaled(p, a)
        size, cen, box, _ = cut_anim(p, a, OUT / 'pass', who, up=up, edges=('t', 'b'))
        got[who] = {'size': size, 'n': 6, 'res': RES, 'c': cen}
        print(f'  {p.name}: six frames {size[0]} x {size[1]} (haze {frac * 100:.1f}%)')
    index['pass'] = got
    if pv: contact([(f'{w}-{n}', OUT / 'pass' / f'{w}-{n}.webp') for w in got for n in range(6)], pv / 'revamp-pass.png', 200)


def dark_hole(c):
    """the crit pop's plain dark middle: the biggest near-black opaque blob, as (cx, cy, r) fractions of the frame"""
    rgb = c[..., :3].astype(int); m = (c[..., 3] > 200) & (rgb.max(2) < 60)
    lab, n = nd.label(m)
    if not n: return None
    sizes = nd.sum(m, lab, range(1, n + 1)); k = 1 + int(np.argmax(sizes))
    ys, xs = np.nonzero(lab == k); H, W = m.shape
    r = np.sqrt(len(xs) / np.pi)
    return [round(xs.mean() / W, 4), round(ys.mean() / H, 4), round(r / W, 4)]


def cut_fx(index, pv):
    got = {}
    for name, kind in FX.items():
        p = ew.src_one(f'eq-fx-{name}.png')
        if not p: continue
        a, frac = load(p)
        if kind == 'anim':
            size, cen, box, cells = cut_anim(p, a, OUT / 'fx', name, blob=True)
            got[name] = {'size': size, 'n': 6, 'c': cen}
            if name == 'crit':
                got[name]['hole'] = [dark_hole(np.asarray(Image.open(OUT / 'fx' / f'crit-{k}.webp').convert('RGBA'))) for k in range(6)]
            if name == 'weak':
                # the number sits on the splash's quiet right side: how much ink is right of each cell's centre
                fr = [np.asarray(Image.open(OUT / 'fx' / f'weak-{k}.webp'))[..., 3] > 40 for k in range(6)]
                cxp = int(cen[0] * size[0])
                rs = [f[:, cxp:].sum() / max(1, f.sum()) for f in fr]
                if max(rs) > .3: problems.append(f'{p.name}: up to {max(rs) * 100:.0f}% of a frame\'s ink sits right of its cell\'s centre (the number goes there)')
        else:
            ms = groups(a, ('grid', 3, 2)); sizes = []
            for k, m in enumerate(ms):
                c, b = trim(a, m); save(c, OUT / 'fx' / f'{name}-{k}.webp'); sizes.append([c.shape[1], c.shape[0]])
                if touches_edge(a, m): problems.append(f'{p.name}: stain {k + 1} runs into the edge of the picture')
            got[name] = {'n': 6, 'sizes': sizes}
        print(f'  {p.name}: {kind} (haze {frac * 100:.1f}%)')
    index['fx'] = got
    if pv: contact([(f'{w}-{n}', OUT / 'fx' / f'{w}-{n}.webp') for w in got for n in range(6)], pv / 'revamp-fx.png', 200)


def cut_allout(index, pv):
    """69A-C (art batch 218): the All-Out's brawl cloud, midnight glass and finish slash"""
    got = {}
    for name in ('cloud', 'glass'):
        p = ew.src_one(f'eq-allout-{name}.png')
        if not p: continue
        a, frac = load(p)
        size, cen, box, cells = cut_anim(p, a, OUT / 'allout', name)
        got[name] = {'size': size, 'n': 6, 'c': cen}
        if name == 'glass':
            # frame 0 is the whole round glass: its ink box is the ring
            g = np.asarray(Image.open(OUT / 'allout' / 'glass-0.webp'))[..., 3] > 40; ys, xs = np.nonzero(g); H, W = g.shape
            r = ((xs.max() - xs.min()) + (ys.max() - ys.min())) / 4
            got[name]['ring'] = [round((xs.max() + xs.min()) / 2 / W, 4), round((ys.max() + ys.min()) / 2 / H, 4), round(r / W, 4)]
        print(f'  {p.name}: six frames {size[0]} x {size[1]} (haze {frac * 100:.1f}%)')
    p = ew.src_one('eq-allout-slash.png')
    if p:
        a, frac = load(p); a[a[..., 3] <= 8, 3] = 0
        save(a, OUT / 'allout' / 'slash.webp'); got['slash'] = [a.shape[1], a.shape[0]]
        print(f'  {p.name}: whole canvas {a.shape[1]} x {a.shape[0]} (haze {frac * 100:.1f}%)')
    index['allout'] = got
    if pv: contact([(f'{w}-{n}', OUT / 'allout' / f'{w}-{n}.webp') for w in ('cloud', 'glass') if w in got for n in range(6)], pv / 'revamp-allout.png', 200)


def contact(items, path, th, ground=None):
    if not items: return
    ims = [(n, Image.open(p).convert('RGBA')) for n, p in items]
    cols = 6
    tws = [max(40, int(th * im.width / im.height)) if ground is not None else th for n, im in ims]
    tw = max(tws) if ground is not None else th
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new('RGBA', (cols * (tw + 8), rows * (th + 24)), (58, 110, 100, 255))
    d = ImageDraw.Draw(sheet)
    for i, (n, im) in enumerate(ims):
        x, y = (i % cols) * (tw + 8), (i // cols) * (th + 24)
        if ground is not None:
            t = im.resize((tw, th))
            d.rectangle([x, y + 18, x + tw, y + 18 + th], outline=(30, 30, 30, 255))
            d.line([x, y + 18 + int(th * ground), x + tw, y + 18 + int(th * ground)], fill=(255, 40, 40, 255))
        else:
            k = min(th / im.width, th / im.height); t = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))))
        sheet.alpha_composite(t, (x, y + 18)); d.text((x + 2, y + 2), n, fill=(255, 255, 0, 255))
    sheet.convert('RGB').save(path)


def main():
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = Path(a[i + 1]); del a[i:i + 2]; pv.mkdir(parents=True, exist_ok=True)
    only = [x for x in a if x in FIGHTERS]; a = [x for x in a if x not in FIGHTERS]
    if only and 'fighters' not in a: a.append('fighters')
    what = a or ['ui', 'heads', 'fighters', 'pass', 'fx', 'allout']
    idx_path = OUT / 'index.js'
    index = ew.read_js(idx_path, 'EQX_REVAMP') if idx_path.exists() else {}
    if 'ui' in what: print('UI'); cut_ui(index, pv)
    if 'heads' in what: print('Heads'); cut_heads(index, pv)
    if 'fighters' in what: print('Fighters'); cut_fighters(index, pv, only or None)
    if 'pass' in what: print('Pass it on'); cut_pass(index, pv)
    if 'fx' in what: print('Damage effects'); cut_fx(index, pv)
    if 'allout' in what: print('All-Out'); cut_allout(index, pv)
    index['v'] = REV
    OUT.mkdir(parents=True, exist_ok=True)
    idx_path.write_text('// Equinox battle revamp art (EQUINOX-ART-TODO 64 / 65), written by tools/equinox-battle-ui.py: do not edit by hand.\n'
                        '// ui / heads: [w, h] of each trimmed piece; fighters: one canvas per fighter for every sheet, the ground line\n'
                        '// (baseline, px from the top), the centre line (cx), idle frame 0\'s head-to-heel (fig), frames per sheet, and the\n'
                        '// factor each sheet was resized by to match the idle size.\n'
                        'window.EQX_REVAMP = ' + json.dumps(index) + ';\n')
    print('wrote', idx_path)
    if problems:
        print('\nPROBLEMS'); [print(' -', p) for p in problems]


if __name__ == '__main__':
    main()
