#!/usr/bin/env python3
"""Equinox Wardrobe looks (EQUINOX-WARDROBE-PLAN.md, Kat's answers Dec 22 2026; EQUINOX-TECH.md "The Equinox Wardrobe and Wish"):
every piece of one Solar look cut from Kat's eq-look-<slug>-*.png into the game, the same way her own Equinox art was cut, so a
worn look can stand in for her base art everywhere. Kat's sources are only read (found like every Equinox tool: the top of
Femc Mode Images/Equinox/ first, then its subfolders; folders named old* and DO-NOT-OPEN files skipped).

  python3 tools/equinox-looks.py [slug ...] [--dry]        default: every slug in LOOKS
  python3 tools/equinox-looks.py --red [slug ...]          only the Red Hour copies (below), from the cuts already made

Per look (key = solar-<slug>, the art id the game's alias uses):
  battle-<sheet>-<pose>.png (53 + master)  -> equinox/battle/art/revamp/fighters/solar-<slug>/<sheet>-<n>.webp
        tools/equinox-solar-hq.py's way: one transform from the look's own master (head-to-heel = Solar's fig 982 on her
        1000 x 1100 canvas, centre line 500, ground line 1073), the same MAP, so gothic.js FLOW plays them as hers.
  hd-<pose>.png (17)                       -> equinox/art/looks/<slug>/hd/<pose>.webp + fig.json (femc-hd-poses.py cut():
        native size, feet on the bottom edge, jump keeps its air)
  showcase.png                             -> equinox/art/looks/<slug>/showcase.webp (the same cut; the wish's splash)
  portraits.png (3 x 2: neutral happy sad / serious surprised flustered) -> portraits/solar-eqx-<slug>/<face>.webp
        (tools/femc-equinox-faces.py onto Solar's Equinox canvas, portraits/solar-equinox, so scale / place / focus are hers)
  partycard.png                            -> equinox/art/partycard/solar-<slug>.webp (equinox-menu-art.py place_cards: lined up
        on Solar's card face, on a canvas of the looks' own, like Act VI's `awake` canvas)
  entrance.png                             -> revamp/entrance/solar-<slug>.webp (16:9, 1600 x 900; L2's has its solid background)
  theurgy-char.png                         -> revamp/theurgy/solar-<slug>-char.webp (on the 1600 x 900 cut-in canvas; focus = face)
  finish-cut.png                           -> revamp/finish/solar-<slug>.webp (trimmed, at most 1300 tall)
  finish-anim-1-*, -2-*, -4-*, -5-*        -> revamp/finish/anim/solar-<slug>-1..5.webp (equinox-finish-anim.py: 1 wind-up,
        2 swing, 3 the cut itself, 4 breath in, 5 breath out; one transform fitted on the breath-in frame)
Red Hour dress (plan section 7 idea 1, Kat's pick: a colour shift in code, no drawn art): `--red` (also run by a full cut)
writes `-red` copies of the battle frames (fighters/solar-<slug>-red/), the finish cut and its animation, the Theurgy figure
and the HD arms-crossed (the Well hub's figure): pale lace and white turn blood red, black turns oxblood, shading kept;
skin, hair colour and the reds already there stay (redden()). equinox/looks.js wears them in fights while the setting is on.
Index: assets/femc/equinox/art/looks/index.js (window.EQX_LOOKS_ART), which equinox/looks.js merges into EQX_REVAMP and
EQX_MENU_ART at run time, so re-running equinox-battle-ui.py or equinox-menu-art.py never drops a look.
"""
import hashlib, importlib.util, json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
def _load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
bui = _load('equinox_battle_ui', 'tools/equinox-battle-ui.py')
mart = _load('equinox_menu_art', 'tools/equinox-menu-art.py')
hdp = _load('femc_hd_poses', 'tools/femc-hd-poses.py')
ew = bui.ew

LOOKS = ['funeral-lilies', 'dolls-house',
         # Dec 23 (EQUINOX-WARDROBE-PLAN.md section 12, art list section 111): skipped until Kat's battle master is saved
         'other-shore', 'dead-of-winter', 'weeping-season', 'devils-food', 'red-corner', 'low-tide', 'second-button',
         # Dec 28: the earned Velvet Trials look (art list section 120, L10-*); its showcase is Kat's approved demo picture (ALIAS)
         'examined']
# A part saved under another name (Kat's approved picture is the showcase itself).
ALIAS = {('examined', 'showcase'): 'eq-skin-demo-examined-a.png'}
RV = ROOT / 'assets/femc/equinox/battle/art/revamp'
ART = ROOT / 'assets/femc/equinox/art'
PORT = ROOT / 'assets/femc/portraits'
IDX = ART / 'looks/index.js'
# Solar's battle canvas (tools/equinox-solar-hq.py FIGHTERS['solar'])
W, H, BASE, FIG, BAND = 1000, 1100, 1073, 982, (.42, .72)
MAP = {
 'idle': ['master', 'idle-halfbreath', 'idle-breathin', 'idle-halfbreath', 'master', 'idle-exhale', 'idle-sway', 'idle-settle'],
 'attack': ['attack-anticipation', 'attack-windup', 'attack-downswing', 'attack-swing', 'attack-follow', 'attack-recover', 'attack-raise', 'attack-sweep'],
 'moves': ['moves-lunge', 'moves-sidestep', 'moves-gather', 'moves-thrust', 'moves-plant', 'moves-planthip', 'moves-crouch', 'moves-leanback', 'moves-spin', 'moves-extended', 'moves-rise'],
 'commands': ['commands-guardraise', 'commands-guard', 'commands-reach', 'commands-vial', 'commands-point', 'commands-wave', 'commands-guardhit', 'commands-use', 'commands-pointstart', 'commands-waveup'],
 'hurt': ['hurt-flinch', 'hurt-recoil', 'hurt-double', 'hurt-kneel', 'hurt-down', 'hurt-pushup', 'hurt-stagger', 'hurt-buckle', 'hurt-fall', 'hurt-rise'],
 'persona': ['persona-draw', 'persona-raise', 'persona-temple', 'persona-trigger', 'persona-command', 'persona-settle', 'persona-reach', 'persona-eyes', 'persona-commandhold'],
}
HD = ['arms-crossed', 'cheer', 'hair', 'heart', 'jump', 'lookback', 'peace', 'phone', 'ramen', 'sewing', 'shy', 'stretch', 'study', 'tease',
      'thinking', 'watering', 'wave']
FACES = ['neutral', 'happy', 'sad', 'serious', 'surprised', 'flustered']
notes = []


def src(slug, part):
    p = ew.src_one(f'eq-look-{slug}-{part}.png') or (ALIAS.get((slug, part)) and ew.src_one(ALIAS[(slug, part)]))
    if not p: notes.append(f'{slug}: missing eq-look-{slug}-{part}.png')
    return p


def alpha(im, t=40): return im.getchannel('A').point(lambda v: 255 if v > t else 0)


def frames(slug, dry):
    m = Image.open(src(slug, 'battle-master')).convert('RGBA'); a = m.getchannel('A').load(); mw, mh = m.size
    bot = alpha(m).getbbox()[3]
    head = next(y for y in range(mh) if any(a[x, y] > 40 for x in range(int(mw * BAND[0]), int(mw * BAND[1]))))
    feet = [x for x in range(mw) if any(a[x, y] > 40 for y in range(bot - 30, bot))]
    k, cx = FIG / (bot - head), (min(feet) + max(feet)) / 2
    out = RV / 'fighters' / f'solar-{slug}'; out.mkdir(parents=True, exist_ok=True)
    for st, lst in MAP.items():
        for i, s in enumerate(lst):
            im = Image.open(src(slug, 'battle-' + s)).convert('RGBA')
            im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            bb = alpha(im).getbbox(); ox, oy = round(W / 2 - cx * k), round(BASE - bot * k)
            if bb[0] + ox < 0 or bb[1] + oy < 0 or bb[2] + ox > W or bb[3] + oy > H:
                notes.append(f'{slug} {st}-{i} {s}: clipped {(-min(0, bb[0] + ox), -min(0, bb[1] + oy), max(0, bb[2] + ox - W), max(0, bb[3] + oy - H))}')
            c = Image.new('RGBA', (W, H), (0, 0, 0, 0)); c.alpha_composite(im, (max(ox, 0), max(oy, 0)), (max(-ox, 0), max(-oy, 0)))
            if not dry: c.save(out / f'{st}-{i}.webp', 'WEBP', quality=90, method=6)
    print(f'  frames: scale {k:.4f}, centre {cx:.0f}')
    return {'canvas': [W, H], 'baseline': BASE, 'cx': W / 2, 'fig': FIG, 'res': 2, 'hq': True, 'sheets': {st: len(l) for st, l in MAP.items()}}


def hd(slug, dry):
    out = ART / 'looks' / slug / 'hd'; out.mkdir(parents=True, exist_ok=True); fig = {}
    for n in HD:
        p = src(slug, 'hd-' + n)
        if p and not dry: fig[n] = hdp.cut(p, out / f'{n}.webp', n)
    if not dry: (out / 'fig.json').write_text(json.dumps(fig, indent=1, sort_keys=True) + '\n')
    p = src(slug, 'showcase'); sc = None
    if p and not dry: sc = hdp.cut(p, ART / 'looks' / slug / 'showcase.webp', 'showcase')
    print(f'  hd: {len(fig)} poses' + (', showcase' if sc else ''))
    return {k: [v['ar'], v['ht'], v['hf'], v['hx']] for k, v in fig.items()}, (sc and [sc['ar'], sc['ht'], sc['hf'], sc['hx']])


def faces(slug, dry):
    p = src(slug, 'portraits')
    if not p or dry: return []
    out = PORT / f'solar-eqx-{slug}'; out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        subprocess.run([sys.executable, str(ROOT / 'tools/femc-equinox-faces.py'), str(p), str(PORT / 'solar-equinox'), t, ','.join(FACES)], check=True, capture_output=True)
        got = []
        for f in FACES:
            q = Path(t) / f'{f}.png'
            if q.exists(): Image.open(q).save(out / f'{f}.webp', 'WEBP', quality=90, method=6); got.append(f)
    print('  faces:', ', '.join(got))
    return got


def cards(slug, dry):
    got = {}
    p = src(slug, 'entrance')
    if p and not dry:
        (RV / 'entrance').mkdir(exist_ok=True); bui.fit_rgb(p, 1600, 900).save(RV / 'entrance' / f'solar-{slug}.webp', 'WEBP', quality=86, method=6); got['entrance'] = [1600, 900]
    p = src(slug, 'theurgy-char')
    if p and not dry:
        c, edge, _ = bui.cutout(p)
        if edge: notes.append(f'{p.name}: the figure runs into the edge')
        TW, TH, top = bui.TH_W, bui.TH_H, round(bui.TH_H * 0.03); s = (TH - top) / c.shape[0]
        w, h = max(1, round(c.shape[1] * s)), max(1, round(c.shape[0] * s))
        im = Image.fromarray(c).resize((w, h), Image.LANCZOS); can = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
        x0 = round(bui.CHAR_X * TW - w / 2); can.paste(im, (x0, top)); arr = np.asarray(can).copy(); arr[arr[..., 3] <= 8, 3] = 0
        bui.save(arr, RV / 'theurgy' / f'solar-{slug}-char.webp')
        al = c[..., 3] > 128; t = al[:max(1, int(al.shape[0] * 0.13))]; ys, xs = np.nonzero(t)
        got['theurgy'] = [round((x0 + xs.mean() * w / c.shape[1]) / TW * 100, 1), round((top + al.shape[0] * 0.075 * h / c.shape[0]) / TH * 100, 1)]
    p = src(slug, 'finish-cut')
    if p and not dry:
        c, edge, _ = bui.cutout(p)
        if edge: notes.append(f'{p.name}: the figure runs into the edge')
        if c.shape[0] > 1300:
            k = 1300 / c.shape[0]; c = np.asarray(Image.fromarray(c).resize((round(c.shape[1] * k), 1300), Image.LANCZOS)).copy()
        c[c[..., 3] <= 8, 3] = 0; bui.save(c, RV / 'finish' / f'solar-{slug}.webp'); got['finish'] = [c.shape[1], c.shape[0]]
        got['anim'] = anim(slug)
    print('  cards:', ', '.join(k for k in got if got[k]))
    return got


def anim(slug):
    """equinox-finish-anim.py cut() with the look's own file names (n 1 wind-up, 2 swing, 4 breath in, 5 breath out)"""
    still = Image.open(RV / 'finish' / f'solar-{slug}.webp').convert('RGBA')
    f = {}
    for n, part in ((1, 'finish-anim-1-windup'), (2, 'finish-anim-2-swing'), (3, 'finish-anim-4-breath-in'), (4, 'finish-anim-5-breath-out')):
        p = src(slug, part)
        if not p: return False
        f[n] = Image.open(p).convert('RGBA')
    box = lambda im: im.split()[-1].point(lambda a: 255 if a > 24 else 0).getbbox()
    sb, fb = box(still), box(f[3]); k = (sb[3] - sb[1]) / (fb[3] - fb[1]); cxs, cxf = (sb[0] + sb[2]) / 2, (fb[0] + fb[2]) / 2
    def place(im):
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', still.size, (0, 0, 0, 0))
        c.paste(im, (round(cxs - cxf * k), round(sb[3] - fb[3] * k)), im); return c
    (RV / 'finish' / 'anim').mkdir(exist_ok=True)
    for n, im in {1: place(f[1]), 2: place(f[2]), 3: still, 4: place(f[3]), 5: place(f[4])}.items():
        im.save(RV / 'finish' / 'anim' / f'solar-{slug}-{n}.webp', 'WEBP', quality=90, method=6)
    return True


def redden(im):
    """white / pale lace -> blood red, black -> oxblood (shading kept); skin and colour already there left alone.
    Weights come from a softened saturation map, so lace texture turns red evenly instead of in specks."""
    from scipy.ndimage import gaussian_filter
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255; rgb = a[..., :3]
    mx, mn = rgb.max(2), rgb.min(2); s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0); v = mx
    sb, vb = gaussian_filter(s, 2.5), gaussian_filter(v, 1.5)
    ww = np.clip((.2 - sb) / .08, 0, 1) * np.clip((vb - .45) / .2, 0, 1)
    wb = np.clip((.4 - sb) / .16, 0, 1) * np.clip((.34 - vb) / .18, 0, 1) * (1 - ww)
    red = np.stack([.9 * v, .07 * v, .11 * v], -1)
    ox = np.stack([.12 + .62 * v, .015 + .07 * v, .03 + .09 * v], -1)
    out = rgb * (1 - ww - wb)[..., None] + red * ww[..., None] + ox * wb[..., None]
    a[..., :3] = np.clip(out, 0, 1)
    return Image.fromarray((a * 255 + .5).astype(np.uint8))


def red(slug, L):
    key = f'solar-{slug}'; got = {}
    src_dir, out = RV / 'fighters' / key, RV / 'fighters' / f'{key}-red'
    if src_dir.exists():
        out.mkdir(exist_ok=True)
        for f in sorted(src_dir.glob('*.webp')): redden(Image.open(f)).save(out / f.name, 'WEBP', quality=90, method=6)
        got['fighter'] = 1
    f = RV / 'finish' / f'{key}.webp'
    if f.exists():
        redden(Image.open(f)).save(RV / 'finish' / f'{key}-red.webp', 'WEBP', quality=90, method=6); got['finish'] = 1
        if L.get('anim'):
            for n in range(1, 6):
                q = RV / 'finish' / 'anim' / f'{key}-{n}.webp'
                if q.exists(): redden(Image.open(q)).save(RV / 'finish' / 'anim' / f'{key}-red-{n}.webp', 'WEBP', quality=90, method=6)
    f = RV / 'theurgy' / f'{key}-char.webp'
    if f.exists(): redden(Image.open(f)).save(RV / 'theurgy' / f'{key}-red-char.webp', 'WEBP', quality=90, method=6); got['theurgy'] = 1
    f = ART / 'looks' / slug / 'hd' / 'arms-crossed.webp'
    if f.exists(): redden(Image.open(f)).save(f.with_name('arms-crossed-red.webp'), 'WEBP', quality=92, method=6, alpha_quality=100); got['hub'] = 1
    print(f'  red: {", ".join(got)}')
    return got


def partycards(slugs):
    """every look's card lined up on Solar's own card face, on the looks' own canvas (equinox-menu-art.py place_cards)"""
    got = {f'solar-{s}': ew.src_one(f'eq-look-{s}-partycard.png') for s in slugs}
    got = {n: p for n, p in got.items() if p}
    sol = ew.src_one('eq-partycard-solar.png')
    if not got or not sol: return None
    FB = mart.FACEBOX
    if not FB.exists(): subprocess.run(['swiftc', '-O', str(ROOT / 'tools/femc-facebox.swift'), '-o', str(FB)], check=True)
    names = ['solar'] + list(got); paths = [sol] + list(got.values())
    out = subprocess.run([str(FB)] + [str(p) for p in paths], capture_output=True, text=True, check=True).stdout.splitlines()
    face = {}
    for n, line in zip(names, out):
        f = line.split()
        if f[-1] == 'NOFACE' or len(f) < 7: notes.append(f'{n}: no face found on its party card'); continue
        Wd, Hd, x, y, w, h = map(float, f[-6:]); face[n] = (Wd, Hd, x + w / 2, y + h / 2, w)
    if 'solar' not in face: return None
    SW, SH, scx, scy, sw = face.pop('solar')
    return mart.place_cards(face, got, SW, SH, scx, scy, sw)


def main():
    dry = '--dry' in sys.argv
    slugs = [a for a in sys.argv[1:] if not a.startswith('-')] or LOOKS
    idx = {'v': 1, 'looks': {}}
    if IDX.exists():
        s = IDX.read_text(); idx = json.loads(s[s.index('= ') + 2:].rstrip().rstrip(';'))
    if '--red' in sys.argv:
        for slug in slugs:
            if slug in idx['looks']: print(slug); idx['looks'][slug]['red'] = red(slug, idx['looks'][slug])
        return write(idx)
    for slug in slugs:
        if not ew.src_one(f'eq-look-{slug}-battle-master.png'):
            print(slug, '(no art yet, skipped)'); continue
        print(slug)
        L = idx['looks'].get(slug, {})
        L['key'] = f'solar-{slug}'
        L['fighter'] = frames(slug, dry)
        if dry: continue
        L['hd'], L['showcase'] = hd(slug, dry)
        L['faces'] = faces(slug, dry)
        L.update(cards(slug, dry))
        L['red'] = red(slug, L)
        idx['looks'][slug] = L
    if dry:
        for n in notes: print(' ', n)
        return
    pc = partycards(list(idx['looks']))
    if pc: idx['partycard'] = pc
    write(idx)


def write(idx):
    h = hashlib.sha1()
    for f in sorted((ART / 'looks').rglob('*.webp')) + sorted(RV.rglob('solar-*/**/*.webp')) + sorted(RV.glob('*/solar-*.webp')) + sorted(PORT.glob('solar-eqx-*/*.webp')):
        h.update(f.read_bytes())
    idx['v'] = h.hexdigest()[:8]
    IDX.parent.mkdir(parents=True, exist_ok=True)
    IDX.write_text('// Equinox Wardrobe looks: written by tools/equinox-looks.py, do not edit by hand. equinox/looks.js reads it (see its header).\n'
                   'window.EQX_LOOKS_ART = ' + json.dumps(idx, separators=(',', ':')) + ';\n')
    print('index:', IDX.relative_to(ROOT), 'v', idx['v'])
    for n in notes: print(' ', n)


main()
