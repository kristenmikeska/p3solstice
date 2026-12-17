"""Equinox's own battle bodies (EQUINOX-ART-TODO 27, art batch 18, Nov 23 2026). Sources are only read, never changed.

  python3 tools/equinox-poses.py <id> [<id> ...]
      Cuts Kat's transparent <id>-equinox-posesheet.png (sheet 1: stance, Evoker, attack, skill, hurt, victory) and
      <id>-equinox-posesheet-2.png (sheet 2: support, guard, dodge, down, badly hurt, dash-in) exactly as an outfit's sheets
      are cut (tools/femc-wardrobe.py `skin` / `skin2`: alpha_frames + stray_top, then sheet 2 on sheet 1's canvas), into
      assets/femc/equinox/art/poses/<id>-pose-0..5.webp and <id>-pose2-0..5.webp. Never writes Solstice's battle/art/poses/
      or ready.js. Both sheets are required (battle.js never mixes a look's sheet 1 with another sheet 2).
      Solar's sheet 1 is the batch-1 eq-solar-posesheet.png (equinox portraits:sheets/eq-solar/).
  Then the ids go into equinox/battle/fighters.js EQX_BODIES (scale, hands) so battle.js reads them (D.fighterArt.dir).
Sources are looked up in Femc Mode Images/Equinox/equinox battle/, then Equinox/, then New Adds / Added to Game; the awakened
fighters' eq-<id>-posesheet(-2).png (art batch 248) anywhere under Equinox/.
"""
import importlib.util, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMAGES = Path.home() / 'Documents/UniverseHub-Images/Femc Mode Images'
OUT = ROOT / 'assets/femc/equinox/art/poses'
SHEET1 = {'solar': 'equinox portraits:sheets/eq-solar/eq-solar-posesheet.png',
          'junpei': 'equinox portraits:sheets/eq-junpei/junpei-equinox-posesheet.png'}  # batch 19: his sheet 1 lives with his portraits


def tool(name, file):
    spec = importlib.util.spec_from_file_location(name, ROOT / 'tools' / file)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


def find(name, need=True):
    for d in (IMAGES / 'Equinox/equinox battle', IMAGES / 'Equinox', IMAGES / 'New Adds', IMAGES / 'Added to Game'):
        if (d / name).exists(): return d / name
    if need: raise SystemExit('missing source: ' + name)


# Art batch 248 (Dec 16): the awakened fighters' sheets are named eq-<id>-posesheet.png / eq-<id>-posesheet-2.png (EQUINOX-ART-TODO
# 80; ids chaewon sakura kazuha eunchae solar-awakened yunjin-awakened) and filed in Kat's subfolders: looked up anywhere under
# Equinox/ (equinox-walk.py src_one: the top first, then the subfolders), read only
def eq_named(who, tail):
    ew = tool('equinox_walk', 'equinox-walk.py')
    return ew.src_one(f'eq-{who}-posesheet{tail}.png')


def cut(who):
    W = tool('femc_wardrobe', 'femc-wardrobe.py'); SP = tool('femc_shadow_poses', 'femc-shadow-poses.py')
    s1 = IMAGES / 'Equinox' / SHEET1[who] if who in SHEET1 else (find(f'{who}-equinox-posesheet.png', False) or eq_named(who, ''))
    s2 = find(f'{who}-equinox-posesheet-2.png', False) or eq_named(who, '-2')
    if not s1 or not s2: raise SystemExit(f'{who}: missing pose sheet(s)')
    if not W.transparent(s1) or not W.transparent(s2): raise SystemExit(f'{who}: expected transparent sheets')
    OUT.mkdir(parents=True, exist_ok=True)
    frames, idle_h = W.alpha_frames(SP, s1)
    for i, f in enumerate(frames): W.stray_top(f).save(OUT / f'{who}-pose-{i}.webp', 'WEBP', quality=90, method=5)
    frames2, k = W.sheet2(s2, str(OUT), who)  # an absolute "skin" path: sheet2 reads sheet 1 from OUT
    for i, f in enumerate(frames2): f.save(OUT / f'{who}-pose2-{i}.webp', 'WEBP', quality=90, method=5)
    print(who, s1.name, '+', s2.name, '->', frames[0].size, 'idle', idle_h, 'sheet 2 scale', round(k, 3))


if __name__ == '__main__':
    if not sys.argv[1:]: raise SystemExit(__doc__)
    for who in sys.argv[1:]: cut(who)
