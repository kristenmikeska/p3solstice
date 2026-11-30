#!/usr/bin/env python3
"""Equinox's trips and special events (EQUINOX-ART-TODO 56, art batch 210, Nov 29 2026): the converter and cutter.
Kat's sources are ONLY read (never moved, renamed or rewritten): eqx-trip-* / eq-trip-* PNGs in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).
Built on tools/equinox-walk.py (imported: grid cuts at the emptiest lines, body measure, place / compose, preview, sha) and
tools/equinox-umbrella.py (imported: pins() finds Solar's clock-face hairpin, trim_far, seam_score).

  python3 tools/equinox-trip.py [TRIP ...]        convert / cut everything found for these trips (default: all in TRIPS)
  add  --people                                  only the side-on layers and the people (skip the backgrounds and CGs)
  add  --preview DIR                              contact sheets: every people sheet over a red ground line, each beside
                                                  Solar's Well walk at walk scale; far layers rolled half a width (seam in the
                                                  middle); the floor strip

OUT
  backgrounds  eqx-trip-<trip>-<slug>.png (16:9) -> assets/femc/bg/<same>.webp       RGB q86 method 6, native (1672 x 941)
  CGs          eqx-trip-<trip>-<slug>.png in CGS or *-cg -> assets/femc/cg/<same>.webp       RGB q86 method 6, native
  side-on layers (like the Well's block layers / the umbrella street), into assets/femc/equinox/art/trips/<trip>/:
    eqx-trip-<trip>-<place>-far.png    opaque 21:9, tiles   -> <place>-far.webp (RGB q86; a dark edge frame dropped)
    eqx-trip-<trip>-<place>-floor.png  transparent strip    -> <place>-floor.webp (q90 alpha, cropped to its topmost drawing; index
                                                             `top` = the walking surface's row)
  animation sheets eq-trip-<trip>-<who>-<slug>.png (3 x 2, facing right) -> trips/<trip>/<who>-<slug>-0..5.webp (q90 alpha),
    every frame of a sheet on ONE canvas (body centre on ax, lowest row on gy), in walk px (Solar's Well walk = the scale):
      Solar: her clock-face hairpin centre to her lowest row, the tallest standing / grounded cell, vs the same on her Well walk
             (umbrella's pins(); the Well walk's fig counts the naginata tip, so her height can't be used)
      others: the trip's walk sheet = the tallest head-to-heel vs that person's Well walk `fig` (EQX_WALK_INDEX); every
             other sheet of theirs in the trip = its standing cells (STAND) vs that trip walk's tallest frame
    SCALE_FIX[(trip, who, slug)] overrides by hand where the contact sheet disagrees.
    A sheet that isn't truly transparent (a faint haze or fill) is cleaned in our copy first (clean(): only what's within 6 px
    of alpha > 128 is kept); the run lists which ones needed it.
  index: assets/femc/equinox/art/trips/index.js, window.EQX_TRIPS (its header documents the fields). Other trips' entries
  are kept as they are when only some trips are run.
"""
import importlib.util, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
eu = _load('equinox_umbrella', 'tools/equinox-umbrella.py')
BG = ROOT / 'assets/femc/bg'
CG = ROOT / 'assets/femc/cg'
OUT = ROOT / 'assets/femc/equinox/art/trips'
WALK = ROOT / 'assets/femc/equinox/art/walk'
TRIPS = ['school', 'beach', 'onsen', 'snow', 'camp', 'lanterns', 'sports', 'bells']
# the CGs per trip (EQUINOX-ART-TODO 56, by "Save as"); every other eqx-trip-<trip>-* picture is a background.
# Any slug ending in -cg is a CG too: where a CG and a background shared a name in the list (eight in section 56), the CG's
# "Save as" became <slug>-cg.png (Nov 29), so it can't overwrite the background in Kat's folder. School CG2 was `train` (BG20's
# name): Kat saved it as train-cards.
CGS = {'school': ['class-photo', 'train-cards', 'pillowfight', 'caught', 'vending-haechan', 'vending-jungwon', 'vending-minji',
                  'vending-jihoon', 'vending-friends', 'count', 'can']}
# standing cells per sheet slug (for the scale; walk = every cell): night idle in / out and the can; pillow the wind-up and the
# throw (the ready crouch, the duck and the hit are low); sneak pressed flat to the doorway and caught in the light
STAND = {'night': [0, 1, 5], 'pillow': [1, 2], 'sneak': [4, 5]}
SCALE_FIX = {}
CLEANED = []                           # sheets whose background wasn't truly transparent (printed at the end)
SOLAR_PIN = None                       # set in main: Solar's Well walk hairpin-to-feet (walk px)


def clean(im):
    """a sheet that isn't truly transparent (art batch 210: Hyein's pillow sheet came with a faint near-white haze, alpha ~5-15,
    over its whole background): keep only what is within a few px of the drawing (alpha > 128), so antialiased edges, hair
    wisps and a thrown pillow stay and the haze / a stray fill goes. Works on OUR copy; Kat's file is only read.
    -> (image, share of the picture's pixels whose alpha was cleared)"""
    from scipy import ndimage as nd
    a = np.asarray(im).copy(); al = a[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=6)
    gone = (~keep) & (al > 0)
    frac = gone.mean()
    if frac > 0.001: a[gone, 3] = 0; return Image.fromarray(a), frac
    return im, frac


def save(im, path, q=90):
    im.save(path, 'WEBP', quality=q, method=6)


def sources(trip):
    pat = re.compile(rf'eqx?-trip-{trip}-([a-z0-9-]+)$')
    got = {}
    for p in ew.src_files(f'eq*-trip-{trip}-*.png'):
        m = pat.match(p.stem)
        if m: got[p.stem] = p
    return got


# ── backgrounds and CGs ──────────────────────────────────────────────────────
def flat(trip, srcs, rep):
    for stem, p in sorted(srcs.items()):
        if not stem.startswith(f'eqx-trip-{trip}-'): continue
        slug = stem[len(f'eqx-trip-{trip}-'):]
        if slug.endswith('-far') or slug.endswith('-floor'): continue
        dest = (CG if slug in CGS.get(trip, []) or slug.endswith('-cg') else BG) / f'{stem}.webp'
        im = Image.open(p).convert('RGB'); save(im, dest, 86)
        rep.append(f'{"cg" if dest.parent == CG else "bg"} {stem}: {im.width}x{im.height} -> {dest.relative_to(ROOT)}')


# ── side-on layers ───────────────────────────────────────────────────────────
def layers(trip, srcs, idx, pv, rep):
    lay = idx.setdefault('layers', {})
    for stem, p in sorted(srcs.items()):
        m = re.match(rf'eqx-trip-{trip}-([a-z0-9-]+)-(far|floor)$', stem)
        if not m: continue
        place, kind = m.groups(); e = lay.setdefault(place, {})
        if kind == 'far':
            im, (l, r) = eu.trim_far(Image.open(p).convert('RGB'))
            save(im, OUT / trip / f'{place}-far.webp', 86)
            e['far'] = {'w': im.width, 'h': im.height, 'v': ew.sha([p])}
            rep.append(f'far {place}: {im.width}x{im.height}, edges dropped {l}/{r}, seam {eu.seam_score(im)}')
            if pv:
                a = np.asarray(im); Image.fromarray(np.roll(a, a.shape[1] // 2, axis=1)).save(Path(pv) / f'{trip}-{place}-far-seam.png')
        else:
            im = Image.open(p).convert('RGBA'); a = np.asarray(im.getchannel('A')) > 40
            surf = int(np.nonzero(a.mean(1) > 0.5)[0][0]); rows = np.nonzero(a.any(1))[0]; top = int(rows[rows <= surf][0])
            bot = int(rows[-1]) + 1; cr = im.crop((0, top, im.width, bot))
            save(cr, OUT / trip / f'{place}-floor.webp')
            # top = the walking surface's row in the crop (things standing on the strip, like the school corridor's
            # slippers, stick up above it); put that row on the ground line
            e['floor'] = {'w': cr.width, 'h': cr.height, 'top': surf - top, 'v': ew.sha([p])}
            rep.append(f'floor {place}: rows {top}-{bot} -> {cr.width}x{cr.height}, seam {eu.seam_score(cr)}')
            if pv:
                a2 = np.asarray(cr); Image.fromarray(np.roll(a2, a2.shape[1] // 2, axis=1)).save(Path(pv) / f'{trip}-{place}-floor-seam.png')


# ── animation sheets ─────────────────────────────────────────────────────────
def people(trip, srcs, idx, pv, walk_idx, rep):
    ppl = idx.setdefault('people', {})
    sheets = {}
    for stem, p in srcs.items():
        m = re.match(rf'eq-trip-{trip}-([a-z]+)-([a-z0-9-]+)$', stem)
        if m: sheets.setdefault(m.group(1), {})[m.group(2)] = p
    well2 = Image.open(WALK / 'solar-walk-2.webp').convert('RGBA'); wgy = walk_idx['solar']['walk']['gy']
    for who in sorted(sheets):
        kinds = sheets[who]; entry = ppl.setdefault(who, {})
        order = sorted(kinds, key=lambda k: (k != 'walk', k))   # the walk first: the others scale to it
        ref_ht = None
        for slug in order:
            p = kinds[slug]
            sheet_im, haze = clean(Image.open(p).convert('RGBA'))
            if haze > 0.001: CLEANED.append(f'{p.name}: {haze:.1%} of its pixels had stray alpha (cleared in our copy)')
            frames = [(c, o, r, ew.body(c, 40)) for c, o, r in ew.grid(sheet_im)]
            if any(m is None for *_, m in frames): print('EMPTY cell in', p.name); continue
            stand = list(range(6)) if slug == 'walk' else STAND.get(slug, [0])
            if (trip, who, slug) in SCALE_FIX: f, how = SCALE_FIX[(trip, who, slug)], 'fix'
            elif who == 'solar':
                pv_ = [frames[i][3]['feet'] - ps[0][0] for i in stand if (ps := eu.pins(frames[i][0]))]
                if not pv_: print('NO hairpin in', p.name, '(add a SCALE_FIX)'); continue
                f, how = SOLAR_PIN / max(pv_), f'pin {max(pv_):.0f} ({len(pv_)} cells)'
            elif slug == 'walk':
                ht = max(m['ht'] for *_, m in frames); f, how = walk_idx[who]['walk']['fig'] / ht, f'ht {ht} vs Well fig {walk_idx[who]["walk"]["fig"]}'
            else:
                if not ref_ht: print('no trip walk yet for', who, '(skipping', slug + ')'); continue
                st = float(np.median([frames[i][3]['ht'] for i in stand])); f, how = ref_ht / st, f'stand {st:.0f} vs trip walk {ref_ht:.0f}'
            anchors = ew.place(frames, '', f)
            ims, w, h, ax, gy = ew.compose(frames, anchors, f)
            (OUT / trip).mkdir(parents=True, exist_ok=True)
            for i, im in enumerate(ims): save(im, OUT / trip / f'{who}-{slug}-{i}.webp')
            if slug == 'walk': ref_ht = max(m['ht'] for *_, m in frames) * f
            entry[slug] = {'n': len(ims), 'w': w, 'h': h, 'gy': gy, 'ax': ax, 'f': round(f, 3), 'v': ew.sha([p])}
            rep.append(f'{who:8s} {slug:6s} {w}x{h} gy={gy} ax={ax} x{f:.3f} ({how})')
            if pv:
                ew.preview(Path(pv) / f'{trip}-{who}-{slug}.png', ims, gy, ax, f'{trip} {who} {slug} x{f:.3f}')
                eu.side(Path(pv) / f'{trip}-size-{who}-{slug}.png', well2, wgy, ims[stand[0]], gy)


def main():
    global SOLAR_PIN
    a = sys.argv[1:]; pv = None
    if '--preview' in a: i = a.index('--preview'); pv = a[i + 1]; del a[i:i + 2]; Path(pv).mkdir(parents=True, exist_ok=True)
    only_people = '--people' in a
    if only_people: a.remove('--people')
    trips = a or TRIPS
    walk_idx = ew.read_js(WALK / 'index.js', 'EQX_WALK_INDEX')
    SOLAR_PIN = eu.well_ref()[0]
    print(f'Solar Well walk: hairpin-to-feet {SOLAR_PIN:.1f} walk px (fig {walk_idx["solar"]["walk"]["fig"]})')
    idx_path = OUT / 'index.js'
    IDX = ew.read_js(idx_path, 'EQX_TRIPS') if idx_path.exists() else {}
    IDX['fig'] = walk_idx['solar']['walk']['fig']; IDX['solarHt'] = eu.SOLAR_HT
    for trip in trips:
        srcs = sources(trip)
        if not srcs: continue
        (OUT / trip).mkdir(parents=True, exist_ok=True)
        rep = []; t = IDX.setdefault(trip, {})
        (None if only_people else flat(trip, srcs, rep)); layers(trip, srcs, t, pv, rep); people(trip, srcs, t, pv, walk_idx, rep)
        print(f'── {trip} ({len(srcs)} sources)\n' + '\n'.join(rep))
    js = ('/* Persona 3: Equinox · trips and special events (EQUINOX-ART-TODO 56; art batch 210, Nov 29 2026): what is cut. Written\n'
          '   by tools/equinox-trip.py, never by hand. Files: assets/femc/equinox/art/trips/<trip>/*.webp (backgrounds and CGs go to\n'
          '   the usual bg/ and cg/ folders and are not listed here).\n'
          '   window.EQX_TRIPS = {\n'
          '     fig, solarHt        walk px: Solar\'s Well walk fig (493, counts her naginata tip) and her head-to-heel (~470). People\n'
          '                         are cut in walk px, so draw them at k = (Solar\'s height on stage) / fig, like walk.js\n'
          '     <trip>: {\n'
          '       layers: { <place>: { far: { w, h, v }   opaque, tiles left-right (Well: x.25 parallax; a corridor\n'
          '                            wall right behind her: x1, as the school demo)\n'
          '                            floor: { w, h, top, v } }   the strip, cropped to its topmost drawing; row `top` = the walking\n'
          '                            surface (on the ground line)\n'
          '       people: { <who>: { <slug>: { n, w, h, gy, ax, f, v } } }   <who>-<slug>-0..n-1, one canvas per sheet: the lowest\n'
          '                         row (feet, or knees / seat when kneeling or sitting) on gy, the body centre on ax; f = the scale\n'
          '                         used. Facing right: mirror for left.\n'
          '     }\n'
          '   }   v = the source\'s hash (cache version). */\n')
    if CLEANED: print('backgrounds cleaned:\n  ' + '\n  '.join(CLEANED))
    idx_path.write_text(js + 'window.EQX_TRIPS = ' + json.dumps(IDX, indent=1, sort_keys=True, default=int) + ';\n')
    print('wrote', idx_path)


if __name__ == '__main__':
    main()
