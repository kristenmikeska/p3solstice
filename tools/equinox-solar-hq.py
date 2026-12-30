#!/usr/bin/env python3
"""Solar's remade battle frames (EQUINOX-ART-TODO 90, Dec 19 2026): one picture per frame (Kat's eq-battle2-solar-*.png in
~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/, only read) placed onto Solar's battle canvas with ONE transform taken
from the master (eq-battle2-solar-master.png), so every frame shares the same scale, centre line and ground line.

  python3 tools/equinox-solar-hq.py [who] [--dry]      (who: solar (default), haechan (EQUINOX-ART-TODO 91), jungwon (92), minji
                                                        (MJR-1..54, Dec 30), jihoon (JHR-1..54, Dec 30), hanni (HNR-1..54), hyein
                                                        (HYR-1..54) or yunjin (YJR-1..54))
Sources are looked up anywhere under Equinox/ (Kat files art into subfolders), never in Replaced (Claude)/ or a *-try* copy.

OUT  assets/femc/equinox/battle/art/revamp/fighters/solar/<sheet>-<n>.webp (WebP q90 alpha) and index.js's fighters.solar
     (canvas 1000 x 1100, baseline 1073, cx 500, fig 982, sheets = the counts in MAP, hq: true). equinox-battle-ui.py skips
     fighters marked hq, so its old 3 x 2 cut never overwrites these. Slots 0-5 of each sheet keep the old sheets' meanings
     (gothic.js picks rest poses and single poses by number); the new in-betweens are 6+. gothic.js FLOW plays them.
A frame whose picture is missing borrows the nearest earlier one in its sheet (reported), so the counts stay fixed."""
import sys, json, re
from pathlib import Path
from PIL import Image
E = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images/Equinox'
ROOT = Path(__file__).resolve().parent.parent
IDX = ROOT / 'assets/femc/equinox/battle/art/revamp/index.js'
# Per fighter: canvas W x H, ground line, figure height (head top to feet) and the x band (of the master's width) searched for
# the head top, so a raised weapon never counts as the head. Haechan keeps his old canvas and fig, so his size doesn't change.
FIGHTERS = {'solar': (1000, 1100, 1073, 982, (.42, .72)), 'haechan': (1152, 1246, 1238, 946, (.3, .7)),
           'jungwon': (1740, 1200, 1180, 974, (.38, .68)),  # Dec 20: EQUINOX-ART-TODO 92, his old fig; wider for the rapier's full reach
           'minji': (1095, 1100, 1088, 976, (.38, .62)),  # Dec 30: MJR-1..54, her old fig and width; taller for the bow raised overhead
           'jihoon': (1024, 1045, 1037, 984, (.38, .62)),  # Dec 30: JHR-1..54, his old canvas and fig (the kicks and lunges fit)
           'hanni': (1068, 1020, 1012, 982, (.38, .62)),  # Dec 30: HNR-1..54, her old canvas and fig
           'hyein': (999, 1028, 1020, 972, (.38, .62)),  # Dec 30: HYR-1..54, her old canvas and fig
           'yunjin': (1052, 1018, 1010, 972, (.38, .62))}  # Dec 30: YJR-1..54, her old canvas and fig
WHO = next((a for a in sys.argv[1:] if not a.startswith('-')), 'solar')
if WHO not in FIGHTERS: sys.exit('who: ' + ', '.join(FIGHTERS))
W, H, BASE, FIG, BAND = FIGHTERS[WHO]
SNAP = WHO in ('haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin')  # each frame's lowest point on the ground line (his frames drift up to ~30 px; Solar's don't)
FEET = {'haechan': 220, 'jihoon': 110, 'hanni': 60, 'hyein': 80, 'yunjin': 60}.get(WHO, 30)  # rows above the lowest sole that count as feet (Haechan's wide stance:
#   the back shoe sits ~190 px higher; Jihoon's front boot ~85 px; Hanni's back boot ~22 px, Hyein's back shoe ~44 px, Yunjin's
#   back boot ~33 px, in the masters)
P = f'eq-battle2-{WHO}-'
OUT = ROOT / f'assets/femc/equinox/battle/art/revamp/fighters/{WHO}'
MAP = {
 'idle': ['master', 'idle-halfbreath', 'idle-breathin', 'idle-halfbreath', 'master', 'idle-exhale', 'idle-sway', 'idle-settle'],
 'attack': ['attack-anticipation', 'attack-windup', 'attack-downswing', 'attack-swing', 'attack-follow', 'attack-recover', 'attack-raise', 'attack-sweep'],
 'moves': ['moves-lunge', 'moves-sidestep', 'moves-gather', 'moves-thrust', 'moves-plant', 'moves-planthip', 'moves-crouch', 'moves-leanback', 'moves-spin', 'moves-extended', 'moves-rise'],
 'commands': ['commands-guardraise', 'commands-guard', 'commands-reach', 'commands-vial', 'commands-point', 'commands-wave', 'commands-guardhit', 'commands-use', 'commands-pointstart', 'commands-waveup'],
 'hurt': ['hurt-flinch', 'hurt-recoil', 'hurt-double', 'hurt-kneel', 'hurt-down', 'hurt-pushup', 'hurt-stagger', 'hurt-buckle', 'hurt-fall', 'hurt-rise'],
 'persona': ['persona-draw', 'persona-raise', 'persona-temple', 'persona-trigger', 'persona-command', 'persona-settle', 'persona-reach', 'persona-eyes', 'persona-commandhold'],
}
BORROW = {'persona-eyes': 'persona-temple', 'persona-trigger': 'persona-temple', 'persona-settle': 'persona-draw'}


def source(name):
    hits = sorted(f for f in E.rglob(P + name + '.png') if 'Replaced (Claude)' not in f.parts and '-try' not in f.name)
    return hits[0] if hits else E / (P + name + '.png')


def alpha(im, t=40): return im.getchannel('A').point(lambda v: 255 if v > t else 0)


def main():
    dry = '--dry' in sys.argv
    m = Image.open(source('master')).convert('RGBA')
    a = m.getchannel('A').load(); mw, mh = m.size
    bot = alpha(m).getbbox()[3]
    head = next(y for y in range(mh) if any(a[x, y] > 40 for x in range(int(mw * BAND[0]), int(mw * BAND[1]))))  # weapons kept out of the band
    feet = [x for x in range(mw) if any(a[x, y] > 40 for y in range(bot - FEET, bot))]
    k, cx = FIG / (bot - head), (min(feet) + max(feet)) / 2
    print(f'scale {k:.4f}, centre {cx}, feet {bot}')
    OUT.mkdir(parents=True, exist_ok=True); notes = []
    for st, lst in MAP.items():
        for i, s in enumerate(lst):
            f = source(s)
            if not f.exists():
                b = BORROW.get(s); f = source(b) if b else f
                if not f.exists(): sys.exit(f'missing {s}')
                notes.append(f'{st}-{i} {s}: borrows {b}')
            im = Image.open(f).convert('RGBA')
            im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            bb = alpha(im).getbbox()
            ox, oy = round(W / 2 - cx * k), round(BASE - (bb[3] if SNAP else bot * k))
            if bb[0] + ox < 0 or bb[1] + oy < 0 or bb[2] + ox > W or bb[3] + oy > H: notes.append(f'{st}-{i} {s}: clipped {(-min(0, bb[0] + ox), -min(0, bb[1] + oy), max(0, bb[2] + ox - W), max(0, bb[3] + oy - H))}')
            c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            c.alpha_composite(im, (max(ox, 0), max(oy, 0)), (max(-ox, 0), max(-oy, 0)))
            if not dry: c.save(OUT / f'{st}-{i}.webp', 'WEBP', quality=90, method=6)
    for n in notes: print(' ', n)
    if dry: return
    src = IDX.read_text(); j = json.loads(re.search(r'window\.EQX_REVAMP = (\{.*\});', src, re.S).group(1))
    j['fighters'][WHO] = {'canvas': [W, H], 'baseline': BASE, 'cx': W / 2, 'fig': FIG, 'res': 2, 'hq': True,
                              'sheets': {st: len(l) for st, l in MAP.items()}}
    j['v'] = max(4, j.get('v', 1) + 1)
    IDX.write_text(src[:src.index('window.EQX_REVAMP = ')] + 'window.EQX_REVAMP = ' + json.dumps(j) + ';\n')
    print('index.js:', WHO, j['fighters'][WHO]['sheets'], 'v', j['v'])


main()
