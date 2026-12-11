#!/usr/bin/env python3
"""Equinox's "One umbrella" walk home in the rain (EQUINOX-ART-TODO 49, art batch 208, Nov 29 2026): the cutter.
Kat's sources are ONLY read (never moved, renamed or rewritten): the eq-umb-*.png files in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders; old* skipped: ew.src_files, Dec 2).
Built on tools/equinox-walk.py (imported: its grid cuts at the
emptiest lines, body measure, place / compose on one canvas, preview, read_js, sha).

  python3 tools/equinox-umbrella.py                cut everything found (re-run any time; a missing sheet is skipped)
  add  --preview DIR                               also write contact sheets into DIR (frames over a red ground line, the far
                                                   layers rolled by half their width so the tiling seam is in the middle, every
                                                   people sheet beside Solar's Well walk at walk scale, the canopy fx over
                                                   the umbrella)

OUT -> assets/femc/equinox/art/umbrella/ (+ umbrella/index.js, window.EQX_UMBRELLA)
  STREET (like the Well's block layers, EQUINOX-ART-WIRING 38):
    eq-umb-street-far.png, -riverside-far, -shops-far  opaque, tile left-right   -> <place>-far.webp (RGB q86, native; a dark
                                                       edge frame is dropped like equinox-walk.py's far layers)
      Kat saved the street one as eq-umb-street-fa.png (Nov 29): read as -far (ALIAS), the file is left as it is.
    eq-umb-street-floor.png  transparent 3:2 strip    -> street-floor.webp (cropped: the top surface to the bottom edge)
    eq-umb-street-near.png   transparent 21:9         -> street-near.webp (native) + its pieces' column spans
    eq-umb-street-props.png  3 x 2: dorm door, station awning, vending machine, bus shelter, streetlight, crossing
                                                      -> street-prop-0..5.webp, one canvas, centred, base on the bottom edge
  PEOPLE (pair sheets: 2 people per cell; Solar alone): eq-umb-<who>-<kind>.png, 3 x 2, facing right
                                                      -> <who>-<kind>-0..5.webp, every frame of a sheet on ONE canvas (body
                                                         centre on ax, feet on gy), scaled to Solar's Well walk (walk px)
    The scale: the pair's heads are under a canopy (and the Well walk's top is her naginata), so the cutter measures SOLAR
    on her clock-face hairpin (a bone-white disc at her crown, found in every sheet): hairpin centre to feet, the tallest
    grounded cell, vs the same on her Well walk frames. PIN_FIX overrides by hand.
  PROPS  eq-umb-prop-<name>.png 3 x 2 -> prop-<name>-0..5.webp; FX eq-umb-fx-<name>[-versionN].png -> fx-<name>[-vN]-0..5.webp
    Every cell kept where it was drawn in its grid cell (they are "centred on the same point" sheets): one canvas per sheet,
    the grid cell's centre at (cx, cy). Kept at native size; `sc` = draw scale in walk px per source px:
      umbrella / closing / clear / broken: canopy width of cell 0 = the A walk's canopy width; a jacket (jacket-<who>): = that
      person's C walk roof width; fx canopy: its own width = the umbrella's; fx splash: the umbrella's sc (it was drawn against it);
      car, puddles, drips: by size (FX_SIZE: car length, splash crown width, drip cluster height in walk px).
    An empty cell (the car's headlight glare "gone" frame) is still written (transparent) and listed in `empty`.
  TEXTS  eqx-umb-text-<who>.png (49T1-7, art batch 225b, Dec 4 2026): the square phone photo sent with the text that night
                                                      -> text-<who>.webp (RGB, longest side 1080, q82: tools/femc-text-photos.py's
                                                         size and quality, so the build can hand them to a tp- slot as they are)
"""
import importlib.util, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location('equinox_walk', ROOT / 'tools/equinox-walk.py')
ew = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(ew)
SRC = ew.SRC
OUT = ROOT / 'assets/femc/equinox/art/umbrella'
WALK = ROOT / 'assets/femc/equinox/art/walk'
ALIAS = {'eq-umb-street-far': ['eq-umb-street-far', 'eq-umb-street-fa']}   # Kat's file name (Nov 29), read as -far
FARS = ['street', 'riverside', 'shops']
PEOPLE_AIR = {'run': [2, 5]}                     # Solar's run: both feet off the ground in cells 3 and 6
# (who, kind): scale vs the Well walk by hand, where the hairpin measure is off. The gusts (batch 218, Dec 2): every cell is a
# deep lunge, so hairpin-to-feet comes out short and the pair was blown up ~8-20% past their walk A; set from walk A's scale x
# (walk A's hairpin disc / the gust's: Jungwon 14.5 / 16.5 px, Minji 14 / 14.5 px), checked on the size previews.
PIN_FIX = {('jungwon', 'gust'): 1.132, ('minji', 'gust'): 1.122,
           # art batch 225b (Dec 4), the same way (walk A's x times walk A's / this sheet's median hairpin disc): the friends' gusts
           # (Hanni 15.8 / 16.5 px, Hyein 15.5 / 16.5, Yunjin 20 / 20.2) and Yunjin's walk B, where both of them scurry hunched
           # (hairpin-to-feet 296 vs 341 on walk A, the disc 19 vs 20 px), so the measure would have blown the pair up ~15%.
           ('hanni', 'gust'): 1.083, ('hyein', 'gust'): 1.128, ('yunjin', 'gust'): 1.309, ('yunjin', 'walk-b'): 1.392}
# Sheets whose second row Kat's art drew bigger than the first (art batch 224, Dec 4): the hairpin-to-feet of row 2 is
# 8-14% longer though both rows stand straight, so the pair grew between frames 2 and 3. Row 2's cells are resized so their
# median hairpin-to-feet matches row 1's before the sheet is scaled (row 1 matches the pair's walk A).
ROW_EVEN = {('jungwon', 'door'), ('minji', 'door'), ('jihoon', 'splash'),
            ('jihoon', 'door'), ('hanni', 'door'), ('hyein', 'door'), ('yunjin', 'door')}   # + art batch 225b: row 2 8-14% bigger again
FX_SIZE = {'car': ('w', 900), 'puddles': ('w', 90), 'drips': ('h', 60)}   # walk px: car length ~1.9 x Solar; crown ~1.5 shoes
PROP_REF = {'umbrella': 'walk-a', 'closing': 'walk-a', 'clear': 'walk-a', 'broken': 'walk-a', 'jacket-haechan': 'walk-c'}
PAD = ew.PAD


def src(stem):
    for s in ALIAS.get(stem, [stem]):
        p = ew.src_one(f'{s}.png')   # top of Equinox/ first, then its subfolders (Kat files them away; old* skipped)
        if p: return p
    return None


def save(im, path, q=90):
    im.save(path, 'WEBP', quality=q, method=4)


# ── Street ───────────────────────────────────────────────────────────────────
def trim_far(im):
    """equinox-walk.py's far-layer edge rule: drop a near-black frame line (max 8 px) or a black matte with a fade"""
    a = np.asarray(im).astype(float).mean(2).mean(0); L, R = 0, len(a)
    while L < 8 and a[L] < a[8:24].mean() / 3: L += 1
    while len(a) - R < 8 and a[R - 1] < a[-24:-8].mean() / 3: R -= 1
    mid = a[len(a) // 4: 3 * len(a) // 4].mean()
    if a[0] < 1:
        while L < len(a) * .15 and a[L] < mid * .6: L += 1
    if a[-1] < 1:
        while len(a) - R < len(a) * .15 and a[R - 1] < mid * .6: R -= 1
    return im.crop((L, 0, R, im.height)) if (L, R) != (0, len(a)) else im, (L, len(a) - R)


def seam_score(im):
    """mean abs difference across the tiling seam (last column vs first) vs between neighbouring columns inside"""
    a = np.asarray(im.convert('RGB')).astype(float)
    seam = np.abs(a[:, -1] - a[:, 0]).mean(); inner = np.abs(a[:, 1:] - a[:, :-1]).mean()
    return round(seam, 1), round(inner, 1)


def cut_street(idx, pv):
    st = idx.setdefault('street', {}); far = st.setdefault('far', {})
    for place in FARS:
        p = src(f'eq-umb-{place}-far')
        if not p: continue
        im, (l, r) = trim_far(Image.open(p).convert('RGB'))
        save(im, OUT / f'{place}-far.webp', 86)
        s, i = seam_score(im)
        far[place] = {'w': im.width, 'h': im.height, 'v': ew.sha([p])}
        print(f'far {place}: {im.width}x{im.height} edges dropped {l}/{r}; seam diff {s} vs inside {i}')
        if pv:
            a = np.asarray(im); Image.fromarray(np.roll(a, a.shape[1] // 2, axis=1)).save(Path(pv) / f'far-{place}-seam.png')
    p = src('eq-umb-street-floor')
    if p:
        im = Image.open(p).convert('RGBA'); a = np.asarray(im.getchannel('A')) > 40
        top = int(np.nonzero(a.mean(1) > 0.5)[0][0]); rows = np.nonzero(a.any(1))[0]; top = int(rows[rows <= top][0])
        bot = int(rows[-1]) + 1
        cr = im.crop((0, top, im.width, bot)); save(cr, OUT / 'street-floor.webp')
        st['floor'] = {'w': cr.width, 'h': cr.height, 'top': 0, 'v': ew.sha([p])}
        print(f'floor: rows {top}-{bot} -> {cr.width}x{cr.height}; seam diff {seam_score(cr)}')
        if pv:
            a2 = np.asarray(cr); Image.fromarray(np.roll(a2, a2.shape[1] // 2, axis=1)).save(Path(pv) / 'floor-seam.png')
    p = src('eq-umb-street-near')
    if p:
        im = Image.open(p).convert('RGBA'); save(im, OUT / 'street-near.webp')
        col = (np.asarray(im.getchannel('A')) > 40).sum(0) > 2; spans, s0 = [], None
        for x, v in enumerate(list(col) + [False]):
            if v and s0 is None: s0 = x
            if not v and s0 is not None:
                if spans and s0 - spans[-1][1] < 12: spans[-1][1] = x
                else: spans.append([s0, x])
                s0 = None
        spans = [s for s in spans if s[1] - s[0] > 20]
        rows = np.nonzero((np.asarray(im.getchannel('A')) > 40).any(1))[0]
        st['near'] = {'w': im.width, 'h': im.height, 'top': int(rows[0]), 'pieces': spans, 'v': ew.sha([p])}
        print(f'near: {im.width}x{im.height}, things from row {rows[0]}, pieces {spans}')
    p = src('eq-umb-street-props')
    if p:
        cs = []
        for c, o, r in ew.grid(Image.open(p).convert('RGBA')):
            b = ew.trim_box(c); cs.append(c.crop(b) if b else c)
        W = max(c.width for c in cs); H = max(c.height for c in cs); hs = []
        for i, c in enumerate(cs):
            cv = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cv.alpha_composite(c, ((W - c.width) // 2, H - c.height))
            save(cv, OUT / f'street-prop-{i}.webp'); hs.append([c.width, c.height])
        # draw scale: the dorm door (cell 0, its puddle shine trimmed off by `sink`) about 1.3 x Solar's head-to-heel
        door_h = cs[0].height * (1 - STREET_SINK[0])
        sc = round(1.3 * SOLAR_HT / door_h, 3)
        st['props'] = {'n': len(cs), 'w': W, 'h': H, 'wh': hs, 'sink': STREET_SINK, 'sc': sc, 'v': ew.sha([p])}
        print(f'street props: {len(cs)} on {W}x{H}, sc {sc}')
        if pv: strip(Path(pv) / 'street-props.png', [Image.open(OUT / f'street-prop-{i}.webp') for i in range(len(cs))], None, None, 'street props')


# the share of each street prop's height that is its wet shine / puddle under the base (the base itself sits that far up
# from the canvas bottom: it goes on the ground line, the shine spills onto the pavement). By eye on the contact sheet.
STREET_SINK = [0.05, 0.06, 0.09, 0.05, 0.05, 0.12]
SOLAR_HT = 470   # Solar's head-to-heel in walk px (the Well walk's fig 493 counts the naginata tip above her head)


# ── People ───────────────────────────────────────────────────────────────────
def pins(cell):
    """bone-white discs (the clock-face hairpin) in the upper half of a cell: [(y, x, d)]"""
    from scipy import ndimage as nd
    a = np.asarray(cell).astype(int); light = (a[..., :3].min(2) > 185) & (a[..., 3] > 200)
    lab, n = nd.label(nd.binary_closing(light, iterations=2)); out = []
    for i, sl in enumerate(nd.find_objects(lab)):
        h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start; area = (lab[sl] == i + 1).sum()
        if 11 <= h <= 30 and 11 <= w <= 30 and .7 < w / h < 1.4 and area / (w * h) > .6 and sl[0].start < cell.height * .4:
            out.append(((sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2, (w + h) / 2))
    return sorted(out)


def well_ref():
    """Solar's Well walk: the tallest hairpin-to-feet over its frames (walk px)"""
    e = ew.read_js(WALK / 'index.js', 'EQX_WALK_INDEX')['solar']['walk']; best = 0
    for i in range(e['n']):
        im = Image.open(WALK / f'solar-walk-{i}.webp').convert('RGBA'); ps = pins(im)
        if ps: best = max(best, e['gy'] - ps[0][0])
    return best, e


def people_sources():
    got = {}
    for p in ew.src_files('eq-umb-*.png'):
        m = re.match(r'eq-umb-(solar|haechan|jungwon|minji|jihoon|hanni|hyein|yunjin|akihiko|shinjiro)-([a-z-]+)$', p.stem)
        if m: got.setdefault(m.group(1), {})[m.group(2)] = p
    return got


def cut_people(idx, pv, ref):
    ref_pin, wl = ref; people = idx.setdefault('people', {}); report = []
    well2 = Image.open(WALK / 'solar-walk-2.webp').convert('RGBA')
    for who, kinds in people_sources().items():
        entry = people.setdefault(who, {})
        for kind, p in kinds.items():
            im = Image.open(p).convert('RGBA')
            frames = [(c, o, r, ew.body(c, 40)) for c, o, r in ew.grid(im)]
            if (who, kind) in ROW_EVEN:
                pd = {}
                for c, o, r, m in frames:
                    if (ps := pins(c)): pd.setdefault(r, []).append(m['feet'] - ps[0][0])
                k = float(np.median(pd[0]) / np.median(pd[1]))
                frames = [(c, o, r, m) if r == 0 else (c2 := c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS), o, r, ew.body(c2, 40))
                          for c, o, r, m in frames]
                print(f'{who} {kind}: row 2 x{k:.3f} (row-even)')
            air = set(PEOPLE_AIR.get(kind, []))
            pv_ = [(m['feet'] - ps[0][0]) for i, (c, o, r, m) in enumerate(frames) if i not in air and (ps := pins(c))]
            if (who, kind) in PIN_FIX: f, how = PIN_FIX[(who, kind)], 'fix'
            elif pv_: f, how = ref_pin / max(pv_), f'pin {max(pv_):.0f}/{len(pv_)} cells'
            else: print('NO hairpin found in', p.name, '(add a PIN_FIX)'); continue
            # the run's airborne cells keep their lift (equinox-walk.py's AIR['run'] is the same cells 3 and 6)
            anchors = ew.place(frames, 'run' if air else '', f)
            ims, w, h, ax, gy = ew.compose(frames, anchors, f)
            for i, fr in enumerate(ims): save(fr, OUT / f'{who}-{kind}-{i}.webp')
            entry[kind] = {'n': len(ims), 'w': w, 'h': h, 'gy': gy, 'ax': ax, 'f': round(f, 3), 'roof': roof(ims, gy), 'v': ew.sha([p])}
            report.append(f'{who:8s} {kind:11s} {w}x{h} gy={gy} ax={ax} x{f:.3f} ({how})')
            if pv:
                ew.preview(Path(pv) / f'{who}-{kind}.png', ims, gy, ax, f'{who} {kind} x{f:.3f}')
                # beside Solar's Well walk (frame 2), both on one ground line at walk px: the size check
                side(Path(pv) / f'size-{who}-{kind}.png', well2, wl['gy'], ims[2 if len(ims) > 2 else 0], gy)
    print('\n'.join(report))


def roof(ims, gy):
    """per frame [x0, top, x1]: the top of the drawing and the widest row in its top 18% (the canopy / held jacket)"""
    out = []
    for im in ims:
        a = np.asarray(im.getchannel('A')) > 40; ys = np.nonzero(a.any(1))[0]
        if not len(ys): out.append(None); continue
        top = int(ys[0]); best = (0, 0, 0)
        for y in range(top, top + int((gy - top) * .18)):
            xs = np.nonzero(a[y])[0]
            if len(xs) and xs[-1] - xs[0] > best[1] - best[0]: best = (int(xs[0]), int(xs[-1]) + 1, y)
        out.append([best[0], top, best[1]])
    return out


def side(path, a, ga, b, gb):
    up = max(ga, gb); dn = max(a.height - ga, b.height - gb); W = a.width + b.width + 20
    sh = Image.new('RGB', (W, up + dn + 10), (96, 96, 106)); d = ImageDraw.Draw(sh)
    sh.paste(a, (0, up - ga), a); sh.paste(b, (a.width + 20, up - gb), b)
    d.line([(0, up), (W, up)], fill=(220, 0, 0), width=2)
    pa = pins(a); pb = pins(b)
    for (pp, x0, g0) in ((pa, 0, up - ga), (pb, a.width + 20, up - gb)):
        if pp: d.line([(x0, g0 + pp[0][0]), (x0 + (a.width if x0 == 0 else b.width), g0 + pp[0][0])], fill=(0, 220, 220), width=1)
    sh.save(path)


# ── Props and effects ────────────────────────────────────────────────────────
def as_drawn(path):
    """every cell where it sits in its grid cell, on one canvas (grid-cell centre at cx, cy), cropped to the union"""
    cells = ew.grid(Image.open(path).convert('RGBA'))
    W = max(c.width for c, _, _ in cells); H = max(c.height for c, _, _ in cells); cvs = []
    for c, o, r in cells:
        cv = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cv.alpha_composite(c, ((W - c.width) // 2, (H - c.height) // 2)); cvs.append(cv)
    A = np.zeros((H, W), bool)
    for cv in cvs: A |= np.asarray(cv.getchannel('A')) > 8
    ys, xs = np.nonzero(A.any(1))[0], np.nonzero(A.any(0))[0]
    b = (max(0, xs[0] - PAD), max(0, ys[0] - PAD), min(W, xs[-1] + 1 + PAD), min(H, ys[-1] + 1 + PAD))
    out = [cv.crop(b) for cv in cvs]
    empty = [i for i, cv in enumerate(out) if (np.asarray(cv.getchannel('A')) > 8).sum() < 50]
    return out, W // 2 - b[0], H // 2 - b[1], empty


def extent(im, rows=None, thr=40):
    """widest left-right extent of any row (in rows=(a, b) if given) and the alpha box height"""
    a = np.asarray(im.getchannel('A')) > thr
    ys = np.nonzero(a.any(1))[0]
    if not len(ys): return 0, 0
    lo, hi = rows if rows else (ys[0], ys[-1] + 1)
    best = 0
    for y in range(lo, hi):
        xs = np.nonzero(a[y])[0]
        if len(xs): best = max(best, xs[-1] - xs[0] + 1)
    return best, int(ys[-1] - ys[0] + 1)


def roof_width(who, kind):
    """the walk's canopy (or held jacket) width in walk px: the widest row in the top 18% of its frames, median"""
    e = IDX['people'][who][kind]; ws = []
    for i in range(e['n']):
        im = Image.open(OUT / f'{who}-{kind}-{i}.webp').convert('RGBA'); a = np.asarray(im.getchannel('A')) > 40
        ys = np.nonzero(a.any(1))[0]; top = ys[0]; ws.append(extent(im, (top, top + int((e['gy'] - top) * .18)))[0])
    return float(np.median(ws))


def cut_props_fx(idx, pv):
    props = idx.setdefault('props', {}); fx = idx.setdefault('fx', {})
    for p in ew.src_files('eq-umb-prop-*.png'):
        name = p.stem[len('eq-umb-prop-'):]
        ims, cx, cy, empty = as_drawn(p)
        for i, im in enumerate(ims): save(im, OUT / f'prop-{name}-{i}.webp')
        # a partner's jacket (49P5-8) is sized against that partner's own C walk (art batch 225b; Haechan's as before)
        jw = name[len('jacket-'):] if name.startswith('jacket-') else None
        ref = 'walk-c' if jw else PROP_REF.get(name, 'walk-a'); who = jw if jw and jw in IDX['people'] else 'haechan'
        cw = extent(ims[0], (0, ims[0].height // 2 if ref == 'walk-a' else ims[0].height))[0]
        sc = round(roof_width(who, ref) / cw, 3) if who in IDX['people'] and ref in IDX['people'][who] else 1.0
        props[name] = {'n': len(ims), 'w': ims[0].width, 'h': ims[0].height, 'cx': cx, 'cy': cy, 'sc': sc, 'box': [list(ew.trim_box(im) or (0, 0, 1, 1)) for im in ims], 'v': ew.sha([p])}
        if empty: props[name]['empty'] = empty
        print(f'prop {name}: {ims[0].width}x{ims[0].height} c=({cx},{cy}) sc {sc} (cell-0 width {cw} vs the {ref} roof)')
        if pv: strip(Path(pv) / f'prop-{name}.png', ims, cx, cy, f'prop {name} sc {sc}')
    for p in ew.src_files('eq-umb-fx-*.png'):
        m = re.match(r'eq-umb-fx-([a-z]+)(?:-version(\d+))?$', p.stem)
        if not m: continue
        name, ver = m.group(1), m.group(2)
        key = f'fx-{name}' + (f'-v{ver}' if ver else '')
        ims, cx, cy, empty = as_drawn(p)
        for i, im in enumerate(ims): save(im, OUT / f'{key}-{i}.webp')
        if name == 'canopy':
            sc = round(roof_width('haechan', 'walk-a') / extent(ims[0])[0], 3)
        elif name == 'splash':
            sc = props.get('umbrella', {}).get('sc', 1.0)
        elif name in FX_SIZE:
            dim, target = FX_SIZE[name]; w0, h0 = extent(ims[0])
            sc = round(target / (w0 if dim == 'w' else h0), 3)
        else: sc = 1.0
        e = {'n': len(ims), 'w': ims[0].width, 'h': ims[0].height, 'cx': cx, 'cy': cy, 'sc': sc, 'box': [list(ew.trim_box(im) or (0, 0, 1, 1)) for im in ims], 'v': ew.sha([p])}
        if empty: e['empty'] = empty
        if ver: fx.setdefault(name, {})[f'v{ver}'] = e
        else: fx[name] = e
        print(f'{key}: {ims[0].width}x{ims[0].height} c=({cx},{cy}) sc {sc}' + (f' empty {empty}' if empty else ''))
        if pv: strip(Path(pv) / f'{key}.png', ims, cx, cy, f'{key} sc {sc}')
    if pv and 'umbrella' in props and 'canopy' in fx:   # the canopy rain over the level umbrella, both at walk px
        u = Image.open(OUT / 'prop-umbrella-0.webp').convert('RGBA'); c = Image.open(OUT / 'fx-canopy-0.webp').convert('RGBA')
        su, sc_ = props['umbrella']['sc'], fx['canopy']['sc']
        u = u.resize((round(u.width * su), round(u.height * su))); c = c.resize((round(c.width * sc_), round(c.height * sc_)))
        W, H = max(u.width, c.width) + 40, max(u.height, c.height) + 40; cv = Image.new('RGBA', (W, H), (96, 96, 106, 255))
        ux, uy = W // 2 - round(props['umbrella']['cx'] * su), H // 2 - round(props['umbrella']['cy'] * su)
        cv.alpha_composite(u, (ux, uy)); cv.alpha_composite(c, (W // 2 - round(fx['canopy']['cx'] * sc_), H // 2 - round(fx['canopy']['cy'] * sc_)))
        cv.convert('RGB').save(Path(pv) / 'canopy-over-umbrella.png')


def cut_texts(idx, pv):
    tx = idx.setdefault('texts', {}); ims = []
    for p in ew.src_files('eqx-umb-text-*.png'):
        who = p.stem[len('eqx-umb-text-'):]
        im = Image.open(p).convert('RGB'); k = min(1, 1080 / max(im.size))
        if k < 1: im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        im.save(OUT / f'text-{who}.webp', 'WEBP', quality=82, method=6)
        tx[who] = {'w': im.width, 'h': im.height, 'v': ew.sha([p])}; ims.append(im)
        print(f'text {who}: {im.width}x{im.height}')
    if pv and ims: strip(Path(pv) / 'texts.png', [i.convert('RGBA').resize((270, 270)) for i in ims], None, None, 'texts')


def strip(path, ims, cx, cy, label):
    W = sum(i.width for i in ims) + 4 * len(ims); H = max(i.height for i in ims) + 30
    sh = Image.new('RGB', (W, H), (96, 96, 106)); d = ImageDraw.Draw(sh); x = 0
    for i, im in enumerate(ims):
        sh.paste(im, (x, 26 + H - 30 - im.height), im)
        if cx is not None: d.line([(x + cx, 26), (x + cx, H)], fill=(0, 200, 200)); d.line([(x, 26 + cy), (x + im.width, 26 + cy)], fill=(0, 200, 200))
        d.text((x + 4, 4), str(i), fill=(255, 255, 0)); x += im.width + 4
    d.text((W - 260, 4), label, fill=(255, 255, 255))
    if sh.width > 3000: sh = sh.resize((3000, round(sh.height * 3000 / sh.width)))
    sh.save(path)


IDX = {}


def main():
    global IDX
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = a[i + 1]; Path(pv).mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    ref = well_ref(); print(f'Solar Well walk: hairpin-to-feet {ref[0]:.1f} walk px (fig {ref[1]["fig"]})')
    IDX = {'fig': ref[1]['fig'], 'solarHt': SOLAR_HT}
    cut_street(IDX, pv)
    cut_people(IDX, pv, ref)
    cut_props_fx(IDX, pv)
    cut_texts(IDX, pv)
    js = ('/* Persona 3: Equinox · "One umbrella" (EQUINOX-ART-TODO 49, art batch 208, Nov 29 2026): what is cut. Written by\n'
          '   tools/equinox-umbrella.py, never by hand. Files: assets/femc/equinox/art/umbrella/*.webp.\n'
          '   window.EQX_UMBRELLA = {\n'
          '     fig, solarHt        walk px: Solar\'s Well walk fig (493, counts her naginata tip) and her head-to-heel (~470). People\n'
          '                         are cut in walk px, so draw them at k = (Solar\'s height on stage) / fig, like walk.js\n'
          '     street: { far: { street | riverside | shops: { w, h, v } }   opaque, tiles left-right (Well: full stage height, x.25)\n'
          '               floor: { w, h, top, v }   the strip cropped to its top surface (row top = the ground line)\n'
          '               near: { w, h, top, pieces: [[x0, x1], ...], v }   in front of everyone (Well: full height, x1.3)\n'
          '               props: { n, w, h, wh, sink, sc, v }   street-prop-0..5 (dorm door, station awning, vending machine,\n'
          '                         bus shelter, streetlight, crossing) on ONE canvas w x h, base on its bottom edge; sink[i] = the\n'
          '                         share of that prop\'s height that is wet shine under its base; sc = walk px per source px }\n'
          '     people: { <who>: { <kind>: { n, w, h, gy, ax, f, roof, v } } }   <who>-<kind>-0..n-1, one canvas per sheet: feet on\n'
          '                         gy, body centre on ax; already in walk px (f = the scale used); roof[i] = [x0, top, x1] of\n'
          '                         frame i\'s canopy / held jacket (its top row and widest row near the top)\n'
          '     props: { <name>: { n, w, h, cx, cy, sc, box, v, empty? } }   prop-<name>-0..5 as drawn: the grid cell\'s centre at\n'
          '                         cx, cy; box[i] = [x0, y0, x1, y1] of what is drawn in frame i\n'
          '     fx: { splash | canopy: {...}, car | puddles | drips: { v1: {...}, v2: {...} } }   fx-<name>[-vN]-0..5, as props\n'
          '     texts: { <who>: { w, h, v } }   text-<who>.webp, the phone photo sent with the text that night (49T)\n'
          '   }   v = the source\'s hash (cache version). */\n')
    (OUT / 'index.js').write_text(js + 'window.EQX_UMBRELLA = ' + json.dumps(IDX, indent=1, sort_keys=True, default=int) + ';\n')
    print('wrote', OUT / 'index.js')


if __name__ == '__main__':
    main()
