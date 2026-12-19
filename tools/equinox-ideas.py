#!/usr/bin/env python3
"""Equinox's idea art (EQUINOX-ART-TODO 45, ideas 18-20; art batch 212, Nov 30 2026): the phone after midnight, Late Night and the
full-moon cards, plus Late Night's guesthouse laundry room (45S). Kat's sources are ONLY read (never moved, renamed or rewritten):
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (the top first, then its subfolders: equinox-walk.py's src_files).

  python3 tools/equinox-ideas.py            convert / cut everything found; writes the two index files; prints what it cleaned
  python3 tools/equinox-ideas.py fullmoon   only idea 20 (the moon and the splashes; batch 213 added January-March this way)
  add  --preview DIR                       contact sheets (icons, static, splashes on black, Late Night with the room boxes)

OUT
  idea 18, the phone -> assets/femc/equinox/art/phone/
    45D eq-phone-apps.png (3 x 2 icons)   -> eq-app-photos / -voicemail / -calls.webp (top row) and -dark twins (bottom row):
                                             each cell cut at the emptiest lines, trimmed, centred on one square canvas, 128 px, q92 alpha
    45E eq-phone-call-0000.png            -> eq-phone-call-0000.webp (RGB q86, native 1086 x 1448)
    45F eq-phone-static.png (3 x 1)       -> eq-phone-static-0..2.webp (q90 alpha, cut in equal thirds). Kat's sheet is almost empty
                                             (alpha mostly 1-15, a few torn lines up to 168): our copy's alpha is lifted x STATIC_GAIN
                                             so the tears read over the screen; nothing else is changed.
    45G-45N eq-photo-dark-<bg id>.png     -> photos/eq-photo-dark-<bg id>.webp (RGB q86 method 6, native), bg id = the hangout photo's
                                             Solstice bg (phone.js DH_ART also matches its eqx- twin)
  idea 19, Late Night -> assets/femc/equinox/art/latenight/
    45O-45R eq-latenight-<dorm|guesthouse>[-lit].png -> same names .webp (RGB q86, native 1672 x 941); index.js EQX_LATENIGHT with
                                             each building's roof box and 3 x 3 room boxes (% of the picture, measured on the lit twin's
                                             near-black walls; rows top to bottom, as bond-latenight.html's B.<building>.floors)
  idea 20, the full-moon cards -> assets/femc/equinox/art/fullmoon/
    45T eq-fm-moon.png, 45U eq-fm-<slug>.png -> same names .webp (q92 alpha, native); index.js EQX_FULLMOON (which exist, by op id)
  45S eqx-guesthouse-laundry-night.png  -> assets/femc/bg/eqx-guesthouse-laundry-night.webp (RGB q86 method 6, native)
  python3 tools/equinox-ideas.py grudge   (art batch 225b, Dec 4 2026) only EQUINOX-ART-TODO 54J eqx-grudge-scars.png (3 x 2 decals:
                                         burn, frost, bolt, cut, crack, holes) -> assets/femc/equinox/art/grudge/scar-<name>.webp: each
                                         cell cut at the emptiest lines, cleaned (clean_fx), trimmed, q90 alpha, native size. The names
                                         are grudge.js's scar classes; it lays them over a scarred Worn that has no scarred sheet.

Transparent sheets: alpha <= 8 (an invisible haze) is cleared and small faint specks (under 400 px, never above alpha 96) dropped
(equinox-trip.py's clean_fx: the splashes' dry-brush edges fade out on purpose, so nothing faint that belongs to the painting
goes); the run lists the share cleared per file."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
ew = _load('equinox_walk', 'tools/equinox-walk.py')
ART = ROOT / 'assets/femc/equinox/art'
PHONE, LATE, FM, BG = ART / 'phone', ART / 'latenight', ART / 'fullmoon', ROOT / 'assets/femc/bg'
APPS = ['photos', 'voicemail', 'calls']
PHOTOS = ['gamepanic-inside', 'port-island-seaside-park', 'port-island-pier', 'iwatodaidorm-laundryroom-night',
          'iwatodaidorm-kitchen-night', 'gekkoukan-student-council', 'iwatodaidorm-roof-night', 'paulownia-mall-night']
# op id -> splash slug (EQUINOX-ART-WIRING 45, idea 20)
FM_OPS = {'eqx-knock': 'knock', 'eqx-first-hill': 'first-hill', 'eqx-second-hill': 'second-hill', 'eqx-third-hill': 'third-hill',
          'eqx-table-op': 'long-table', 'eqx-equinox': 'equinox', 'eqx-1023': 'hill', 'eqx-1122': 'tree', 'eqx-1221': 'red-moon',
          'eqx-0120': 'sower', 'eqx-0218': 'rotten-rope', 'eqx-0305': 'horangi',
          'eqx-s6-0320': 'sky-moon'}   # Act VI (Dec 18 2026): the act's one full-moon op
STATIC_GAIN = 4
# Late Night room boxes in px of the 1672 x 941 pictures (measured Nov 30 on the near-black walls of the lit twins; the dark and lit
# pictures line up to the pixel). roof = the strip above the top floor the game lights for the roof.
ROOMS = {
    'dorm': {'roof': (380, 0, 1300, 160),
             'cols': [(183, 608), (629, 1043), (1063, 1489)], 'rows': [(183, 401), (420, 632), (652, 901)]},
    'guesthouse': {'roof': (120, 0, 1555, 105),
                   'cols': [(100, 576), (594, 1066), (1082, 1572)], 'rows': [(168, 388), (404, 618), (636, 902)]},
}
CLEANED = []


def clean_fx(im, name):
    from scipy import ndimage as nd
    a = np.asarray(im.convert('RGBA')).copy(); al = a[..., 3]
    gone = (al > 0) & (al <= 8)
    lab, n = nd.label((al > 8))
    if n:
        sizes = nd.sum(np.ones_like(al), lab, range(1, n + 1)); peak = nd.maximum(al, lab, range(1, n + 1))
        small = 1 + np.nonzero((sizes < 400) & (peak <= 96))[0]
        gone |= np.isin(lab, small)
    frac = float(gone.mean())
    if frac > 0.0005: a[gone, 3] = 0; CLEANED.append((name, round(frac * 100, 1)))
    return Image.fromarray(a)


def rgb(src, out, q=86):
    out.parent.mkdir(parents=True, exist_ok=True)
    Image.open(src).convert('RGB').save(out, 'WEBP', quality=q, method=6); return out


def apps(src, pv):
    im = clean_fx(Image.open(src).convert('RGBA'), src.name)
    cells = ew.grid(im, 3, 2); tr = []
    for c, _, _ in cells:
        b = ew.trim_box(c); tr.append(c.crop(b))
    side = max(max(t.size) for t in tr)
    outs = []
    for i, t in enumerate(tr):
        can = Image.new('RGBA', (side, side), (0, 0, 0, 0)); can.alpha_composite(t, ((side - t.width) // 2, (side - t.height) // 2))
        can = can.resize((128, 128), Image.LANCZOS)
        name = f"eq-app-{APPS[i % 3]}{'-dark' if i >= 3 else ''}.webp"
        PHONE.mkdir(parents=True, exist_ok=True); can.save(PHONE / name, 'WEBP', quality=92, method=6); outs.append(PHONE / name)
    if pv: sheet(pv / 'apps.png', [Image.open(p) for p in outs], (128, 128), (40, 200, 60))
    return outs


def static(src, pv):
    a = np.asarray(Image.open(src).convert('RGBA')).astype(np.int32).copy()
    a[..., 3] = np.where(a[..., 3] <= 2, 0, np.minimum(255, a[..., 3] * STATIC_GAIN))
    im = Image.fromarray(a.astype(np.uint8)); w = im.width // 3; outs = []
    for i in range(3):
        p = PHONE / f'eq-phone-static-{i}.webp'; im.crop((i * w, 0, (i + 1) * w, im.height)).save(p, 'WEBP', quality=90, method=6); outs.append(p)
    if pv: sheet(pv / 'static.png', [Image.open(p) for p in outs], (320, 408), (60, 10, 12))
    return outs


def rooms_pct(b):
    R = ROOMS[b]; W, H = 1672, 941
    pct = lambda x0, y0, x1, y1: [round(x0 / W * 100, 2), round(y0 / H * 100, 2), round((x1 - x0) / W * 100, 2), round((y1 - y0) / H * 100, 2)]
    return {'roof': pct(*R['roof']), 'floors': [[pct(c[0], r[0], c[1], r[1]) for c in R['cols']] for r in R['rows']]}


def sheet(path, ims, cell, bg):
    s = Image.new('RGB', (cell[0] * len(ims), cell[1]), bg)
    for i, im in enumerate(ims):
        im = im.convert('RGBA').copy(); im.thumbnail(cell); c = Image.new('RGBA', cell, bg + (255,)); c.alpha_composite(im, ((cell[0] - im.width) // 2, (cell[1] - im.height) // 2))
        s.paste(c.convert('RGB'), (i * cell[0], 0))
    s.save(path)


def fullmoon(one, srcs, pv):
    """Idea 20: convert every eq-fm-*.png found; index.js lists every splash webp that exists (found now or converted before)."""
    made = []
    if one('eq-fm-moon.png'):
        p = FM / 'eq-fm-moon.webp'; FM.mkdir(parents=True, exist_ok=True)
        clean_fx(Image.open(srcs['eq-fm-moon.png']), 'eq-fm-moon.png').save(p, 'WEBP', quality=92, method=6); made.append(p)
    for op, s in FM_OPS.items():
        if one(f'eq-fm-{s}.png'):
            p = FM / f'eq-fm-{s}.webp'; FM.mkdir(parents=True, exist_ok=True)
            clean_fx(Image.open(srcs[f'eq-fm-{s}.png']), f'eq-fm-{s}.png').save(p, 'WEBP', quality=92, method=6); made.append(p)
    fm = {'moon': 'eq-fm-moon.webp' if (FM / 'eq-fm-moon.webp').exists() else None,
          'ops': {op: f'eq-fm-{s}.webp' for op, s in FM_OPS.items() if (FM / f'eq-fm-{s}.webp').exists()}}
    if fm['moon'] or fm['ops']:
        (FM / 'index.js').write_text(
            '/* Equinox full-moon cards (art batches 212-213, tools/equinox-ideas.py; EQUINOX-ART-WIRING 45 idea 20): the red moon disc and\n'
            '   the painted splash per full-moon op id (transparent, portrait 3:4, lit from the left, the bottom edge solid), April to March.\n'
            '   An op missing here shows the moon and its name only (moon-card.js). */\n'
            f'window.EQX_FULLMOON = {json.dumps(fm, indent=1)};\n')
        made.append(FM / 'index.js')
        if pv: sheet(pv / 'fullmoon.png', ([Image.open(FM / fm['moon'])] if fm['moon'] else []) + [Image.open(FM / n) for n in fm['ops'].values()], (270, 360), (8, 2, 3))
    return made


GRUDGE = ART / 'grudge'
SCARS = ['burn', 'frost', 'bolt', 'cut', 'crack', 'holes']   # 54J's cell order = grudge.js SCAR[..].cls


def grudge(one, srcs, pv):
    """54J: the six scar decals, one file each (grudge.js dress() uses them in place of its CSS scars)"""
    if not one('eqx-grudge-scars.png'): return []
    GRUDGE.mkdir(parents=True, exist_ok=True); made, ims = [], []
    for (c, o, r), name in zip(ew.grid(Image.open(srcs['eqx-grudge-scars.png']).convert('RGBA')), SCARS):
        c = clean_fx(c, f'eqx-grudge-scars.png {name}'); b = ew.trim_box(c); c = c.crop(b) if b else c
        p = GRUDGE / f'scar-{name}.webp'; c.save(p, 'WEBP', quality=90, method=6); made.append(p); ims.append(c)
        print(f'scar {name}: {c.width}x{c.height}')
    if pv: sheet(pv / 'grudge-scars.png', ims, (240, 240), (96, 96, 106))
    return made


def main():
    pv = None
    if '--preview' in sys.argv: pv = Path(sys.argv[sys.argv.index('--preview') + 1]); pv.mkdir(parents=True, exist_ok=True)
    made, srcs = [], {}
    def one(name):
        p = ew.src_one(name)
        if p: srcs[name] = p
        return p
    if 'grudge' in sys.argv[1:]:
        made += grudge(one, srcs, pv)
        print(f'{len(made)} files written')
        for n, s in srcs.items(): print('  src', s.relative_to(ew.SRC))
        print('cleaned (alpha <= 8 haze / faint specks, % of the picture):', CLEANED or 'none')
        return
    if 'fullmoon' in sys.argv[1:]:
        made += fullmoon(one, srcs, pv)
        print(f'{len(made)} files written')
        for n, s in srcs.items(): print('  src', s.relative_to(ew.SRC))
        print('cleaned (alpha <= 8 haze / faint specks, % of the picture):', CLEANED or 'none')
        return
    if one('eq-phone-apps.png'): made += apps(srcs['eq-phone-apps.png'], pv)
    if one('eq-phone-call-0000.png'): made.append(rgb(srcs['eq-phone-call-0000.png'], PHONE / 'eq-phone-call-0000.webp'))
    if one('eq-phone-static.png'): made += static(srcs['eq-phone-static.png'], pv)
    for s in PHOTOS:
        if one(f'eq-photo-dark-{s}.png'): made.append(rgb(srcs[f'eq-photo-dark-{s}.png'], PHONE / 'photos' / f'eq-photo-dark-{s}.webp'))
    late = {}
    for b in ROOMS:
        have = {}
        for v in ('', '-lit'):
            if one(f'eq-latenight-{b}{v}.png'): made.append(rgb(srcs[f'eq-latenight-{b}{v}.png'], LATE / f'eq-latenight-{b}{v}.webp')); have[v or 'dark'] = 1
        if have:
            late[b] = {'dark': f'eq-latenight-{b}.webp' if 'dark' in have else None, 'lit': f'eq-latenight-{b}-lit.webp' if '-lit' in have else None,
                       'w': 1672, 'h': 941, **rooms_pct(b)}
            if pv:
                im = Image.open(LATE / f'eq-latenight-{b}-lit.webp').convert('RGB'); d = ImageDraw.Draw(im); R = ROOMS[b]
                d.rectangle(R['roof'], outline=(255, 255, 0), width=3)
                for r in R['rows']:
                    for c in R['cols']: d.rectangle((c[0], r[0], c[1], r[1]), outline=(0, 255, 0), width=3)
                im.save(pv / f'latenight-{b}.png')
    if late:
        (LATE / 'index.js').write_text(
            '/* Equinox Late Night cut-aways (art batch 212, tools/equinox-ideas.py; EQUINOX-ART-WIRING 45 idea 19). Per building: the dark\n'
            '   picture and its lit twin (same framing to the pixel), size, and boxes [x, y, w, h] in % of the picture: roof, then floors top\n'
            '   to bottom, three rooms each, left to right (the order of the demo\'s B.<building>.floors). Light a room by showing the lit\n'
            '   picture clipped to its box (clip-path: inset()). */\n'
            f'window.EQX_LATENIGHT = {json.dumps(late, indent=1)};\n')
        made.append(LATE / 'index.js')
    made += fullmoon(one, srcs, pv)
    made += grudge(one, srcs, pv)
    if one('eqx-guesthouse-laundry-night.png'): made.append(rgb(srcs['eqx-guesthouse-laundry-night.png'], BG / 'eqx-guesthouse-laundry-night.webp'))
    print(f'{len(made)} files written')
    for n, s in srcs.items(): print('  src', s.relative_to(ew.SRC))
    print('cleaned (alpha <= 8 haze / faint specks, % of the picture):', CLEANED or 'none')


if __name__ == '__main__':
    main()
