#!/usr/bin/env python3
"""Equinox's trips and special events (EQUINOX-ART-TODO 56, art batches 210 and 211, Nov 29-30 2026): the converter and cutter.
Kat's sources are ONLY read (never moved, renamed or rewritten): eqx-trip-* / eq-trip-* PNGs in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).
Built on tools/equinox-walk.py (imported: grid cuts at the emptiest lines, body measure, place / compose, preview, sha) and
tools/equinox-umbrella.py (imported: pins() finds Solar's clock-face hairpin, trim_far, seam_score).

  python3 tools/equinox-trip.py [TRIP ...]        convert / cut everything found for these trips (default: all in TRIPS)
  add  --index-only                              only refresh index.js's bg / cg lists (Dec 2: trips.js reads them)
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
      volley (art batch 211): no plain standing cell, so the set (cell 3) is measured feet to the head's top straight above
             the torso (the raised hands and the ball left out); the two spike cells keep their height off the ground (AIR)
    SCALE_FIX[(trip, who, slug)] overrides by hand where the contact sheet disagrees.
  props, effects and icon sheets (art batch 211) eq-trip-<trip>-<name>.png where <name> isn't one of the eight mains
    (fx-*, ui-places, pillows, futons, cans, souvenirs, volleyball, watermelon, beachkit…): 3 x 2 -> trips/<trip>/<name>-0..5.webp,
    native size (drawn at walk scale), each cell trimmed; index `props` keeps per cell [w, h, ox, oy, cw, ch] like the Well's
    EQX_WALK_FX (the trimmed picture sat at ox, oy inside its grid cell cw x ch: effects anchor on the cell, props on their own).
    Single pictures (ui-card: opaque 16:9 -> RGB q86; ui-blindfold: a see-through full-screen overlay, kept as it is) ->
    trips/<trip>/<name>.webp, index `ui`.
  versions (Kat, Nov 29): a sheet saved twice as -v1 / -v2 (or -1 / -2) is used both ways, one picked at random each play:
    both are kept, as <slug>-v1 and <slug>-v2. qx-trip-* (a missing leading e in Kat's file name) is read as eqx-trip-*.
    A sheet that isn't truly transparent (a faint haze or fill) is cleaned in our copy first (clean(): only what's within 6 px
    of alpha > 128 is kept); the run lists which ones needed it.
  art batch 223b (Dec 4): the ski weekend's CGs (CGS['snow']); tall scrolling pictures (SCROLL: the downhill `run`, 9:21) ->
    trips/<trip>/<slug>.webp RGB q86 + index `scroll`; the siege sheet stands on its wind-up / throw cells; a sheet whose
    person has no walk in this trip yet scales to their Well walk fig (what a trip walk is cut to); ui-guestbook is one
    transparent picture (clean_fx, trimmed).
  art batch 226 (Dec 4): lake camp (camp walk / curry / dark sheets, STAND 'curry' and 'dark'; SCALE_FIX for three dark
    sheets; the path's far layer and floor strip as layers.path; props pot, ingredients); Yunjin's redone ski siege sheet is
    out of SKIP.
  art batch 227 (Dec 5): lake camp's six remaining backgrounds and the dock CGs (CGS['camp']), the ski weekend's fire-friends,
    the inn's pingpong. Converted with the flat() settings (RGB q86 method 6, native) and --index-only.
  art batch 228 (Dec 5): lantern night (56F): eight backgrounds, the tall scrolling river (SCROLL['lanterns']: river-course,
    724 x 2172, like the ski run), walk and lantern sheets for Solar, Haechan, Jungwon and Minji (STAND 'lantern': the
    standing hold and the prayer, cells 3 and 6; the camera cells raise the arms, the push and lower crouch), CGS['lanterns']
    lists the CG names from the art list (none cut yet) so they are never read as backgrounds.
  art batch 229 (Dec 6): lantern night's second drop: walk / lantern sheets for Jihoon, Hanni, Hyein, Yunjin; the bridge CGs
    (bridge-haechan, -jungwon, -minji, -jihoon, -friends); props boat, rocks, stalls; effects fx-fireworks, fx-fireworks2;
    ui-card, ui-places, and ui-strip (one transparent film strip: SINGLE + CUT_ALPHA, like ui-guestbook). Hyein's lantern sheet
    came with a soft haze hugging the figure: HALO clears it.
  art batch 231 (Dec 6): sports festival (56G): eight backgrounds (bread, dusk, ground, lane7, obstacle, stands, start, tent),
    the track's side-on layers (track-far, track-floor: layers.track), CGS['sports'] (home-* / slip-* per romance and the
    friends, relay, cheer, nobody; class is listed but wasn't made), run / relay / events sheets for all eight mains, props
    relay, slips, gear, effects fx-dust, ui-card and ui-places. No sports walk sheet, and no standing cell on the run and relay
    sheets: events scales on its bun-in-teeth cell (2, standing straight; STAND 'events'), then run and relay are matched to
    events' running-with-the-slip cell (5) by head-top height (MATCH). Minji's relay sheet came on a pale grey haze (alpha
    43-100 over the whole sheet): HALO clears it. Jihoon's run sheet repeats its top row in the bottom row (a 3-frame stride,
    looped twice: fine as it is).
  art batch 232 (Dec 7): the 108 bells (56H): six backgrounds (belltower, belltower-red, line, omikuji, stalls, sunrise),
    CGS['bells'] (dawn-haechan, dawn-jungwon and the rare 109 cut; dawn-minji, -jihoon, -friends, bell, soba, kotatsu, fortune
    listed though not made yet, so they never land in bg/), walk / bell / fortune sheets for Solar, Haechan, Jungwon, Minji and
    Jihoon (STAND 'bell': praying and blowing on the hands, cells 5-6, as the rope cells reach above the head and the strike
    cells lean; STAND 'fortune': the stick dropping and watching the sunrise, cells 2 and 6, as the hop is in the air), props
    bell, omikuji, newyear, effects fx-ring (its near-invisible grey checker haze, alpha 1-2, goes in clean_fx's alpha <= 8
    pass), ui-card, ui-places, and ui-beads (one transparent ring of 108 prayer beads: SINGLE + CUT_ALPHA).
  Dec 19: the Golden Week outing, the white wisteria garden (EQUINOX-ART-TODO 89; trip id `garden`): five backgrounds (gate,
    tunnel, pond, lawn, and the rare tunnel-red), CGS['garden'], walk sheets for the eight mains and Solar's `boat` sheet
    (rowing cells 1-3, the petal catch cells 4-6; STAND 'boat'). props / ui-card / ui-places cut by themselves once saved.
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
TRIPS = ['school', 'beach', 'onsen', 'snow', 'camp', 'lanterns', 'sports', 'bells', 'garden']
# the CGs per trip (EQUINOX-ART-TODO 56, by "Save as"); every other eqx-trip-<trip>-* picture is a background.
# Any slug ending in -cg is a CG too: where a CG and a background shared a name in the list (eight in section 56), the CG's
# "Save as" became <slug>-cg.png (Nov 29), so it can't overwrite the background in Kat's folder. School CG2 was `train` (BG20's
# name): Kat saved it as train-cards.
CGS = {'school': ['class-photo', 'train-cards', 'pillowfight', 'caught', 'vending-haechan', 'vending-jungwon', 'vending-minji',
                  'vending-jihoon', 'vending-friends', 'count', 'can'],
       'beach': ['dusk-haechan', 'dusk-jungwon', 'dusk-minji', 'dusk-jihoon', 'dusk-friends', 'volleyball', 'watermelon'],
       'onsen': ['hut-haechan', 'hut-jungwon', 'hut-minji', 'hut-jihoon', 'hut-friends', 'pingpong', 'coffeemilk', 'slippers',
                 'soaked', 'guestbook'],
       # art batch 223b (Dec 4): the ski weekend (56D-CG1..11)
       'snow': ['fire-haechan', 'fire-jungwon', 'fire-minji', 'fire-jihoon', 'fire-friends', 'fire-mitsuru', 'siege', 'lesson',
                'liftride', 'figure', 'liftnight'],
       # art batch 227 (Dec 5): lake camp (56E-CG1..15; the campfire CG is campfire-cg, the background is campfire)
       'camp': ['dock-haechan', 'dock-jungwon', 'dock-minji', 'dock-jihoon', 'dock-friends', 'path-haechan', 'path-jungwon',
                'path-minji', 'path-jihoon', 'path-friends', 'curry', 'sheet', 'farlight', 'koromaru'],
       # art batch 228 (Dec 5): lantern night (56F-CG1..11; none cut yet: listed so they never land in bg/)
       'lanterns': ['bridge-haechan', 'bridge-jungwon', 'bridge-minji', 'bridge-jihoon', 'bridge-friends', 'bridge-mitsuru',
                    'roof-cg', 'writing-cg', 'stalls-cg', 'upstream', 'rail'],
       # art batch 231 (Dec 6): the sports festival (56G-CG1..14; class wasn't made: listed so it never lands in bg/)
       'sports': ['home-haechan', 'home-jungwon', 'home-minji', 'home-jihoon', 'home-friends', 'slip-haechan', 'slip-jungwon',
                  'slip-minji', 'slip-jihoon', 'slip-friends', 'class', 'relay', 'cheer', 'nobody'],
       # art batch 232 (Dec 7): the 108 bells (56H-CG1..10; only dawn-haechan, dawn-jungwon and 109 are cut so far)
       'bells': ['dawn-haechan', 'dawn-jungwon', 'dawn-minji', 'dawn-jihoon', 'dawn-friends', 'bell', 'soba', 'kotatsu', 'fortune',
                 '109'],
       # Dec 19: the Golden Week outing (EQUINOX-ART-TODO 89-CG1..8; listed whether made or not, so none lands in bg/.
       # tunnel-red is the rare BACKGROUND, photo-red the rare CG)
       'garden': ['photo', 'picnic', 'tunnel-haechan', 'tunnel-jungwon', 'tunnel-minji', 'tunnel-jihoon', 'tunnel-friends',
                  'photo-red']}
# tall pictures that scroll top to bottom (art batch 223b: the ski weekend's downhill run, 56D-BG14), not 16:9 backgrounds:
# -> trips/<trip>/<slug>.webp (RGB q86, native), index `scroll.<slug> = { w, h, v, seam }` (seam: the top / bottom rows' match)
SCROLL = {'snow': ['run'], 'lanterns': ['river-course']}   # art batch 228: lantern night's river (56F)
PEOPLE = {'solar', 'haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin',
          # art batch 239 (Dec 11, EQUINOX-ART-TODO 73): the S.E.E.S. members on the trips they go on (EQUINOX-PLAN 'Trip groups')
          'yukari', 'junpei', 'fuuka', 'aigis', 'akihiko', 'mitsuru', 'shinjiro', 'ken', 'koromaru'}
SINGLE = {'ui-card', 'ui-blindfold', 'ui-guestbook', 'ui-strip', 'ui-beads'}   # one picture, not a 3 x 2 sheet
KEEP_ALPHA = {'ui-blindfold'}           # see-through on purpose: never cleaned
CUT_ALPHA = {'ui-guestbook', 'ui-strip', 'ui-beads'}  # art batch 223b: one transparent picture (the inn's guest-book page): clean_fx, trimmed;
                                         # art batch 229: lantern night's film strip (2172 x 724, six see-through frames);
                                         # art batch 232: the 108 bells' prayer-bead ring (1254 x 1254)
# standing cells per sheet slug (for the scale; walk = every cell): night idle in / out and the can; pillow the wind-up and the
# throw (the ready crouch, the duck and the hit are low); sneak pressed flat to the doorway and caught in the light
STAND = {'night': [0, 1, 5], 'pillow': [1, 2], 'sneak': [4, 5],
         # the beach (art batch 211): idle breathing in / out; melon the still sparkler (cell 5); volley the set (see HEADTOP)
         'idle': [0, 1], 'melon': [4], 'volley': [2],
         # the ski weekend (art batch 223b): siege the wind-up and the throw (scoop, pack, duck and hit are low)
         'siege': [2, 3],
         # art batch 225a (Dec 4): ski the last cell (stopped hard, standing up straight; the others crouch, jump or fall)
         'ski': [5],
         # art batch 226 (Dec 4): lake camp. curry: stirring and tasting (cells 3-4, standing straight; the fanning crouches,
         # the cheer lifts the ladle over the head, the smoke recoil bends); dark: the shaky laugh (cell 6, knees together but
         # upright; the creep hunches, the startle leans back)
         'curry': [2, 3], 'dark': [5],
         # art batch 228 (Dec 5): lantern night. lantern: standing holding the lantern and the standing prayer (cells 3, 6;
         # the camera cells lift the arms, 4-5 crouch)
         'lantern': [2, 5],
         # art batch 231 (Dec 6): sports events: the bun in the teeth (cell 2, standing straight; the jump is in the air, the
         # pom-poms go above the head, the squat, the slip run and the tug lean are low)
         'events': [1],
         # art batch 232 (Dec 7): the 108 bells. bell: praying and blowing on the hands (cells 5-6; the rope cells reach above
         # the head, the pull and the swing lean, the bow bends); fortune: the stick dropping and watching the sunrise (cells 2
         # and 6; the box is held at the face in cell 1, the hop is in the air, the slip is tied up high)
         'bell': [4, 5], 'fortune': [1, 5],
         # Dec 19: the Golden Week outing. boat (Solar only): the floret landing in her hands and held up (cells 5-6,
         # standing straight; cells 1-3 sit at the oars, cell 4 reaches up on tiptoe)
         'boat': [4, 5]}
# art batch 231: sheets with no standing cell, scaled to another sheet of the same person: (trip, slug) -> (that sheet, its
# cell, this sheet's cells), matching the median head-top height (head_top: the arms and the baton left out). The run's six
# strides and the relay's run-with-baton (cell 3) vs the events sheet's running-with-the-slip (cell 5)
MATCH = {('sports', 'run'): ('events', 4, list(range(6))), ('sports', 'relay'): ('events', 4, [2])}
MATCH_FIRST = {'events'}
# measured to the head's top above the torso (hands and ball above the head). art batch 225a: the siege's wind-up holds the
# snowball above the head, and on the ski weekend's walk the skis on the shoulder reach above the head (so (trip, slug) too)
HEADTOP = {'volley', 'siege', ('snow', 'walk')}
ew.AIR['trip-volley'] = [3, 4]         # the spike: in the air
SCALE_FIX = {('onsen', 'solar', 'walk'): 1.004}   # Dec 2: her hairpin is hidden on this sheet; matched to her school-trip walk's head-to-heel (x0.996)
# art batch 226 (Dec 4): Hyein's and Yunjin's camp dark sheets measured 5.5% / 3.6% bigger than their curry sheets (the
# shaky-laugh cell bends the knees more than the others'); set to their curry scale (head size matched on a heads sheet)
SCALE_FIX[('camp', 'hyein', 'dark')] = 0.884
SCALE_FIX[('camp', 'yunjin', 'dark')] = 1.006
SCALE_FIX[('camp', 'solar', 'dark')] = 0.987   # her hairpin shows on one standing cell only (the bent-knee laugh): her curry scale
# Dec 19: the garden's boat sheet shows her hairpin only on a seated cell; its standing cells (5-6) are drawn 8% bigger than her
# garden walk (head-top to heel 499 vs 462 px), so: 462 / 499 x her walk's 1.007
SCALE_FIX[('garden', 'solar', 'boat')] = 0.93
# sheets that aren't what their name says (left uncut; listed so a re-run doesn't cut them). Art batch 223b put Kat's first
# eq-trip-snow-yunjin-siege.png here (a second drawing of her inn sheet); art batch 226 (Dec 4): her redo is the real siege
# sheet (scoop, pack, wind-up, throw, duck, hit), so it's cut again
SKIP = set()
CLEANED = []                           # sheets whose background wasn't truly transparent (printed at the end)
SOLAR_PIN = None                       # set in main: Solar's Well walk hairpin-to-feet (walk px)


# art batch 229 (Dec 6): sheets whose haze is a soft glow hugging the figure (alpha up to ~60 for 16 px and more around Hyein's
# lantern sheet: pale grey, alpha 75-90 right up to the hair), which clean()'s 6 px keep-zone leaves as a halo: (alpha limit,
# px, lightness) = also clear pale pixels with alpha <= limit farther than px from the drawing. Our copy only.
HALO = {('lanterns', 'hyein', 'lantern'): (120, 1, 150),   # (alpha limit, px, and only pale pixels: mean RGB >= this)
        ('sports', 'minji', 'relay'): (120, 1, 120)}       # art batch 231: a grey haze over the whole sheet (alpha 43-103, RGB ~190 by the figure)


def clean(im, halo=None):
    """a sheet that isn't truly transparent (art batch 210: Hyein's pillow sheet came with a faint near-white haze, alpha ~5-15,
    over its whole background): keep only what is within a few px of the drawing (alpha > 128), so antialiased edges, hair
    wisps and a thrown pillow stay and the haze / a stray fill goes. Works on OUR copy; Kat's file is only read.
    -> (image, share of the picture's pixels whose alpha was cleared)"""
    from scipy import ndimage as nd
    a = np.asarray(im).copy(); al = a[..., 3]
    keep = nd.binary_dilation(al > 128, iterations=6)
    gone = (~keep) & (al > 0)
    if halo:
        near = nd.binary_dilation(al > 128, iterations=halo[1])
        pale = a[..., :3].mean(2) >= halo[2]
        gone |= (~near) & (al > 0) & (al <= halo[0]) & pale
    frac = gone.mean()
    if frac > 0.001: a[gone, 3] = 0; return Image.fromarray(a), frac
    return im, frac


def clean_fx(im):
    """props / effects (art batch 211): a gentler clean than clean() (a faint flashlight cone or a thin spark is the drawing):
    alpha <= 8 (invisible haze) cleared, then any small faint speck (under 400 px and never above alpha 96) dropped.
    -> (image, share of the picture's pixels whose alpha was cleared)"""
    from scipy import ndimage as nd
    a = np.asarray(im).copy(); al = a[..., 3]
    gone = (al > 0) & (al <= 8)
    lab, n = nd.label(al > 8, structure=np.ones((3, 3)))
    if n:
        idx = np.arange(1, n + 1)
        area = nd.sum(np.ones_like(al), lab, idx); peak = nd.maximum(al, lab, idx)
        bad = idx[((area < 400) & (peak <= 96)) | (area < 4)]
        gone |= np.isin(lab, bad)
    frac = gone.mean()
    if frac > 0.001: a[gone, 3] = 0; return Image.fromarray(a), frac
    return im, frac


def vis(im, cleaned):
    """share of the cleared pixels that were visible (alpha > 16) in the source"""
    a0 = np.asarray(im.getchannel('A')); a1 = np.asarray(cleaned.getchannel('A'))
    g = (a0 > 0) & (a1 == 0)
    return float(((a0 > 16) & g).sum()) / max(1, int(g.sum()))


def head_top(cell, m, thr=40):
    """the head's top row straight above the torso (body()'s ax, +-4 px), for cells with the hands / ball above the head"""
    a = np.asarray(cell.getchannel('A')) > thr; x = int(round(m['ax']))
    cols = a[:, max(0, x - 4):x + 5]; rows = np.nonzero(cols.sum(1) >= 3)[0]
    return int(rows[0]) if len(rows) else m['top']


def vslug(s):
    """-1 / -2 / -v1 / -v2 at the end -> -v1 / -v2 (Kat: both versions used, one picked at random each play)"""
    return re.sub(r'-v?([0-9])$', r'-v\1', s)


def save(im, path, q=90):
    im.save(path, 'WEBP', quality=q, method=6)


def sources(trip):
    pat = re.compile(rf'eqx?-trip-{trip}-([a-z0-9-]+)$')
    got = {}
    for p in ew.src_files(f'eq*-trip-{trip}-*.png') + ew.src_files(f'qx-trip-{trip}-*.png'):
        stem = 'e' + p.stem if p.stem.startswith('qx-') else p.stem    # art batch 211: Kat's qx-trip-beach-pier-cg.png
        if pat.match(stem) and stem not in got: got[stem] = p
    return got


# ── backgrounds and CGs ──────────────────────────────────────────────────────
def flat(trip, srcs, rep, idx_scroll):
    for stem, p in sorted(srcs.items()):
        if not stem.startswith(f'eqx-trip-{trip}-'): continue
        slug = stem[len(f'eqx-trip-{trip}-'):]
        if slug.endswith('-far') or slug.endswith('-floor'): continue
        if slug in SCROLL.get(trip, []):
            im = Image.open(p).convert('RGB'); a = np.asarray(im).astype(float)
            seam = round(float(np.abs(a[0] - a[-1]).mean()), 1)   # 0 = the top and bottom rows match exactly
            save(im, OUT / trip / f'{slug}.webp', 86)
            idx_scroll[slug] = {'w': im.width, 'h': im.height, 'v': ew.sha([p]), 'seam': seam}
            rep.append(f'scroll {slug}: {im.width}x{im.height}, top/bottom row difference {seam} (of 255)')
            continue
        dest = (CG if slug in CGS.get(trip, []) or slug.endswith('-cg') else BG) / f'{stem}.webp'
        im = Image.open(p).convert('RGB'); save(im, dest, 86)
        rep.append(f'{"cg" if dest.parent == CG else "bg"} {stem}: {im.width}x{im.height} -> {dest.relative_to(ROOT)}')


def flat_lists(trip, t):
    """Dec 2 2026: the trip's cut backgrounds and CGs (slugs after eqx-trip-<trip>-), read off assets/femc/bg and cg, so
    equinox/trips.js knows which pictures exist and keeps a placeholder for the rest (no 404s)."""
    for key, folder in (('bg', BG), ('cg', CG)):
        got = sorted(p.stem[len(f'eqx-trip-{trip}-'):] for p in folder.glob(f'eqx-trip-{trip}-*.webp'))
        if got: t[key] = got
        else: t.pop(key, None)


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
        if m and m.group(1) in PEOPLE and (trip, m.group(1), vslug(m.group(2))) not in SKIP: sheets.setdefault(m.group(1), {})[vslug(m.group(2))] = p
        elif m and m.group(1) in PEOPLE: print('SKIP', p.name, '(SKIP: not the sheet its name says)')
    well2 = Image.open(WALK / 'solar-walk-2.webp').convert('RGBA'); wgy = walk_idx['solar']['walk']['gy']
    for who in sorted(sheets):
        kinds = sheets[who]; entry = ppl.setdefault(who, {})
        order = sorted(kinds, key=lambda k: (k != 'walk', k not in MATCH_FIRST, k))   # the walk first: the others scale to it
        ref_ht = None; ref_cell = {}
        for slug in order:
            p = kinds[slug]
            src_im = Image.open(p).convert('RGBA'); sheet_im, haze = clean(src_im, HALO.get((trip, who, slug)))
            if haze > 0.001: CLEANED.append(f'{p.name}: {haze:.1%} of its pixels had stray alpha ({vis(src_im, sheet_im):.0%} of that visible; cleared in our copy)')
            frames = [(c, o, r, ew.body(c, 40)) for c, o, r in ew.grid(sheet_im)]
            if any(m is None for *_, m in frames): print('EMPTY cell in', p.name); continue
            base = re.sub(r'-v[0-9]$', '', slug)
            stand = list(range(6)) if base == 'walk' else STAND.get(base, [0])
            if base in HEADTOP or (trip, base) in HEADTOP:
                for i in stand: frames[i][3]['ht'] = frames[i][3]['feet'] - head_top(frames[i][0], frames[i][3])
            if (trip, who, slug) in SCALE_FIX: f, how = SCALE_FIX[(trip, who, slug)], 'fix'
            elif (trip, base) in MATCH and MATCH[(trip, base)][0] in ref_cell:
                ref_k, _, cells = MATCH[(trip, base)]
                st = float(np.median([frames[i][3]['feet'] - head_top(frames[i][0], frames[i][3]) for i in cells]))
                f, how = ref_cell[ref_k] / st, f'match {ref_k} head-top {ref_cell[ref_k]:.0f} vs {st:.0f}'
            elif who == 'solar':
                pv_ = [frames[i][3]['feet'] - ps[0][0] for i in stand if (ps := eu.pins(frames[i][0]))]
                if not pv_: print('NO hairpin in', p.name, '(add a SCALE_FIX)'); continue
                f, how = SOLAR_PIN / max(pv_), f'pin {max(pv_):.0f} ({len(pv_)} cells)'
            elif slug == 'walk':
                ht = max(m['ht'] for *_, m in frames); f, how = walk_idx[who]['walk']['fig'] / ht, f'ht {ht} vs Well fig {walk_idx[who]["walk"]["fig"]}'
            else:
                if not ref_ht:   # art batch 223b: Yunjin's ski siege came before her ski walk: a trip walk is cut to her Well walk's fig
                    ref_ht = walk_idx[who]['walk']['fig']; print(f'no {trip} walk for {who}: {slug} scaled to the Well walk fig {ref_ht}')
                st = float(np.median([frames[i][3]['ht'] for i in stand])); f, how = ref_ht / st, f'stand {st:.0f} vs trip walk {ref_ht:.0f}'
            anchors = ew.place(frames, 'trip-volley' if base == 'volley' else '', f)
            ims, w, h, ax, gy = ew.compose(frames, anchors, f)
            (OUT / trip).mkdir(parents=True, exist_ok=True)
            for i, im in enumerate(ims): save(im, OUT / trip / f'{who}-{slug}-{i}.webp')
            if slug == 'walk': ref_ht = max(m['ht'] for *_, m in frames) * f
            for (t_, b_), (rk, rc, _) in MATCH.items():   # art batch 231: the cell another sheet of theirs is matched to
                if t_ == trip and rk == base: ref_cell[base] = (frames[rc][3]['feet'] - head_top(frames[rc][0], frames[rc][3])) * f
            entry[slug] = {'n': len(ims), 'w': w, 'h': h, 'gy': gy, 'ax': ax, 'f': round(f, 3), 'v': ew.sha([p])}
            rep.append(f'{who:8s} {slug:6s} {w}x{h} gy={gy} ax={ax} x{f:.3f} ({how})')
            if pv:
                ew.preview(Path(pv) / f'{trip}-{who}-{slug}.png', ims, gy, ax, f'{trip} {who} {slug} x{f:.3f}')
                eu.side(Path(pv) / f'{trip}-size-{who}-{slug}.png', well2, wgy, ims[stand[0]], gy)


# ── props, effects, icons and screen pieces (art batch 211) ─────────────────────────────────────────────────────────
def props(trip, srcs, idx, pv, rep):
    pr = idx.setdefault('props', {}); ui = idx.setdefault('ui', {})
    for stem, p in sorted(srcs.items()):
        m = re.match(rf'eq-trip-{trip}-([a-z0-9-]+)$', stem)
        if not m or m.group(1).split('-')[0] in PEOPLE: continue
        name = vslug(m.group(1)); src = Image.open(p)
        if name in SINGLE:
            if name in CUT_ALPHA:
                raw = src.convert('RGBA'); im, haze = clean_fx(raw)
                if haze > 0.001: CLEANED.append(f'{p.name}: {haze:.1%} of its pixels had stray alpha ({vis(raw, im):.0%} of that visible; cleared in our copy)')
                b = ew.trim_box(im); im = im.crop(b) if b else im; save(im, OUT / trip / f'{name}.webp')
                note = f'transparent, trimmed to {im.width}x{im.height}'
            elif src.mode == 'RGBA' and name in KEEP_ALPHA:
                im = src.convert('RGBA'); save(im, OUT / trip / f'{name}.webp')
                a = np.asarray(im.getchannel('A')); note = f'see-through overlay, alpha {int(np.median(a))} (median), kept as drawn'
            else:
                im = src.convert('RGB'); save(im, OUT / trip / f'{name}.webp', 86); note = 'opaque'
            ui[name] = {'w': im.width, 'h': im.height, 'v': ew.sha([p])}
            rep.append(f'ui {name}: {im.width}x{im.height}, {note}')
            continue
        raw = src.convert('RGBA'); im, haze = clean_fx(raw)
        if haze > 0.001: CLEANED.append(f'{p.name}: {haze:.1%} of its pixels had stray alpha ({vis(raw, im):.0%} of that visible; cleared in our copy)')
        cells = ew.grid(im); boxes = []
        for stale in (OUT / trip).glob(f'{name}-*.webp'):
            t = stale.stem[len(name) + 1:]
            if t.isdigit() and int(t) >= len(cells): stale.unlink()
        for i, (c, o, r) in enumerate(cells):
            b = ew.trim_box(c) or (0, 0, 1, 1); save(c.crop(b), OUT / trip / f'{name}-{i}.webp')
            boxes.append([b[2] - b[0], b[3] - b[1], b[0], b[1], c.width, c.height])
        pr[name] = {'n': len(cells), 'c': boxes, 'v': ew.sha([p])}
        rep.append(f'props {name}: {len(cells)} cells, ' + ' '.join(f'{w}x{h}' for w, h, *_ in boxes))
        if pv:
            W = sum(b[4] for b in boxes[:3]); H = sum(boxes[i][5] for i in (0, 3))
            sh = Image.new('RGB', (W, H + 24), (96, 96, 106)); d = ImageDraw.Draw(sh)
            for i, (c, o, r) in enumerate(cells):
                x = sum(b[4] for b in boxes[r * 3:i]); y = 24 + (boxes[0][5] if r else 0)
                sh.paste(c, (x, y), c); d.rectangle([x, y, x + boxes[i][4] - 1, y + boxes[i][5] - 1], outline=(60, 60, 70))
                d.text((x + 4, y + 2), str(i), fill=(255, 255, 0))
            d.text((4, 4), f'{trip} {name} (cleaned copy)', fill=(255, 255, 255))
            if sh.width > 1600: sh = sh.resize((1600, round(sh.height * 1600 / sh.width)))
            sh.save(Path(pv) / f'{trip}-props-{name}.png')


HEADER = ('/* Persona 3: Equinox · trips and special events (EQUINOX-ART-TODO 56; art batches 210-211, Nov 29-30; 223b, Dec 4): what is cut. Written\n'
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
      '       props: { <name>: { n, v, c: [[w, h, ox, oy, cw, ch], ...] } }   <name>-0..n-1, each cell trimmed: the picture w x h\n'
      '                         sat at ox, oy inside its grid cell cw x ch (like EQX_WALK_FX); native size = walk px. fx-* are\n'
      '                         effects (anchor them on the cell), ui-places the planner icons, the rest props\n'
      '       ui: { <name>: { w, h, v } }   single pictures <name>.webp: ui-card (opaque title-card art), ui-blindfold\n'
      '                         (a see-through full-screen overlay), ui-guestbook (a transparent page, trimmed)\n'
      '       scroll: { <slug>: { w, h, v, seam } }   (Dec 4) tall pictures that scroll top to bottom, <slug>.webp (the ski\n'
      '                         weekend\'s downhill run); seam = how far the top and bottom rows differ (0 = a perfect repeat)\n'
      '       bg, cg: [slug, ...]   (Dec 2) the backgrounds / CGs cut as assets/femc/bg|cg/eqx-trip-<trip>-<slug>.webp:\n'
      '                         equinox/trips.js shows a placeholder for any picture not listed (--index-only refreshes these)\n'
      '       A key ending -v1 / -v2 (people slugs, props) is one of two versions of the same sheet: pick one at random\n'
      '       each play (Kat, Nov 29).\n'
      '     }\n'
      '   }   v = the source\'s hash (cache version). */\n')


def main():
    global SOLAR_PIN
    a = sys.argv[1:]; pv = None
    if '--index-only' in a:   # Dec 2 2026: only refresh the bg / cg lists in index.js (nothing is cut or converted)
        idx_path = OUT / 'index.js'; IDX = ew.read_js(idx_path, 'EQX_TRIPS') if idx_path.exists() else {}
        for trip in TRIPS:
            t = IDX.get(trip, {}); flat_lists(trip, t)
            if t: IDX[trip] = t
        idx_path.write_text(HEADER + 'window.EQX_TRIPS = ' + json.dumps(IDX, indent=1, sort_keys=True, default=int) + ';\n')
        print('wrote', idx_path); return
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
        (None if only_people else flat(trip, srcs, rep, t.setdefault('scroll', {}))); layers(trip, srcs, t, pv, rep); people(trip, srcs, t, pv, walk_idx, rep)
        (None if only_people else props(trip, srcs, t, pv, rep))
        flat_lists(trip, t)
        for k in ('layers', 'people', 'props', 'ui', 'scroll'):
            if not t.get(k): t.pop(k, None)
        print(f'── {trip} ({len(srcs)} sources)\n' + '\n'.join(rep))
    js = HEADER
    if CLEANED: print('backgrounds cleaned:\n  ' + '\n  '.join(CLEANED))
    idx_path.write_text(js + 'window.EQX_TRIPS = ' + json.dumps(IDX, indent=1, sort_keys=True, default=int) + ';\n')
    print('wrote', idx_path)


if __name__ == '__main__':
    main()
