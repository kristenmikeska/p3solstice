#!/usr/bin/env python3
"""Persona 3: Equinox's in-game stylesheets: blood-red copies of Solstice's (Kat, Nov 15 2026: Equinox is shades of red and
black; Solstice stays pink and black).

Reads every stylesheet femc-equinox-game.html uses from assets/femc/game/ (and the battle page's three from assets/femc/battle/,
as battle-*.css, swapped in by femc-battle.html when the fight belongs to Equinox) and writes a copy to assets/femc/equinox/css/
with each pink / magenta / plum colour (hue 285-345 degrees, any lightness: the pinks, the pink-blacks, the paper tints)
turned to the same lightness on the red side (hue 354, a little more saturated), and the UI's true blues too (BLUE_SKIP below
keeps element, ailment, rarity, weather and cosmetic blues), and the UI's greens and violets (Kat, Dec 23: no Solstice green or
purple left: greens turn bone / gold, deep amber in "right / good" rules, oxblood otherwise; violets turn bone or oxblood). Gold and
the rarity colours are left alone. Relative url(...) paths are rewritten so they still point at assets/femc/game/.

Run after any change to Solstice's game CSS, then bump the ?v= of the copies in femc-equinox-game.html:
    python3 tools/equinox-css.py
The copies are generated: never edit them by hand (Equinox-only rules go in assets/femc/equinox/game.css).
"""
import colorsys, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets/femc/game')
OUT = os.path.join(ROOT, 'assets/femc/equinox/css')
FILES = ['game.css', 'gacha.css', 'booth.css', 'echoes.css', 'solstice-ui.css', 'solstice-menu.css', 'solstice-hud.css',
         'solstice-links.css', 'solstice-pages.css', 'solstice-pages2.css', 'solstice-index.css', 'solstice-goout.css',
         'solstice-scene.css', 'solstice-life.css', 'gifts.css', 'fitting.css', 'boutique.css']
HUE_FROM, HUE_TO, RED = 285 / 360, 345 / 360, 354 / 360


# The Equilux palette (mockups/equinox-ui/equilux.html) for Solstice's main colours; anything else pink is hue-shifted.
EXACT = {'ff4f9e': 'd7102c', 'ff8cc0': 'ff5a5f', 'ffd6e8': 'f6d0d2', 'fff4f9': 'f6efe9', '14070f': '0a0304', '0c0309': '070203',
         '2a0f22': '2a0509', '4a1838': '4a0a12', 'a8326f': '8f0b1f', '7a0b3e': '6e0817', 'd9a9c0': 'c9a2a5', 'ffb3d4': 'ff9a9e',
         'b0185e': 'a00d24', '3a1028': '3a0710', '1b0b15': '1b0507', 'ffb3d6': 'ff9a9e'}


# The battle page's own UI greens, blues and purples (Kat, Nov 22: the Well's fights still looked like Solstice): HP bars,
# "good" / heal / stat-up colours, the navigator panel, buff and enemy-turn chips, resist / drain tags. Battle copies only;
# element and ailment colours (fire, ice, freeze, fear…) stay as they are so they still read at a glance.
BATTLE_EXACT = {'7dffc0': 'f3d6a4', '47e6a0': '8f0b1f', '0c6a40': '6e3a10', '1d6b4a': '6e3a10', '2b62d9': '6a4a46', '0b1a5a': '1a0f0f', '1b3f8f': '2a1a1a',
                '7fb6ff': 'c9a2a5', '6a7cff': '9a7f7c', '3fd28c': 'f3d6a4', '2f6e74': '4a0a12', '4b9bff': 'c9a2a5', '3a1a55': '3a0710',
                'e6d0ff': 'f6d0d2', 'a98bff': 'c9a2a5', 'c07bff': 'c9a2a5'}


# Blue UI → red (Kat, Nov 30: "any blue-ish UI in the game should be set to reddish to match the identity of Equinox"; the
# Velvet Room's text box was still Solstice's blue). True blues only (hue 190-250, so the violets that mark traces, Super
# Rare and poison keep their meaning). Rules whose selector names an element, ailment, rarity, weather, cosmetic, the
# controller's buttons or a Shadow's own glow keep their blue, so they still read at a glance.
BLUE_FROM, BLUE_TO = 190 / 360, 250 / 360
BLUE_SKIP = re.compile(r'freeze|\bice\b|-ice\b|poison|data-ail|bt-pop|r-SEC|r-HID|r-SR|r-R\b|data-r=|\.sr\b|\.sec\b|\.hid\b|'
                       r'wx-|g-wx|data-case|data-titletheme|bt-padbar|g-aff|\.kit\b|shield|lantern|bt-sti|bt-enemy|li\.enemy|'
                       r't-assist|g-good|g-cap|g-col-hidden|g-skey|superboss')
BLUE = False  # set per rule

# Greens and violets (Kat, Dec 23 2026: "map every green ... to the Equinox palette"; the quiz's right-answer button, the title
# moon, the Tartarus night card, perks, the battle moon / complete cards were still Solstice green). Same skip list as the blues
# (elements, ailments, rarity, weather, cosmetics, controller buttons, Shadows' own glows keep their colours). Pale greens and
# violets → bone / gold; dark greens → deep amber in "right / good" rules (GOOD_SEL), oxblood elsewhere; dark violets → oxblood.
GREEN_FROM, GREEN_TO, VIOLET_TO = 75 / 360, 190 / 360, 285 / 360
GOLD, AMBER = 40 / 360, 32 / 360
GOOD_SEL = re.compile(r'right|correct|good|heal|perk|done|complete|access|\bwin|\.own\b')
GOOD = False  # set per rule


def hls_rgb(h, l, s):
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return round(r * 255), round(g * 255), round(b * 255)


def eq_green_violet(h, l, s):
    """The Equinox palette for a UI green or violet (None if the colour is neither)."""
    if s < 0.12:
        return None
    green = GREEN_FROM <= h <= GREEN_TO
    if not green and not (BLUE_TO <= h < VIOLET_TO):
        return None
    if l >= 0.6:  # pale → gold (greens) or bone (violets, the palest greens)
        bone = not green or l > 0.88
        return hls_rgb(30 / 360 if bone else GOLD, min(l, 0.9), min(0.42 if bone else 0.78, s * 0.8))
    if green and GOOD:
        return hls_rgb(AMBER, l, min(0.7, s))
    return hls_rgb(RED, l * 0.85, min(0.85, s * 1.05))


GREEN = False  # set per rule: inside Dark Hour rules the Dark Hour's green turns red too (Kat, Nov 15: Equinox's Dark Hour is red)
DH_SEL = re.compile(r'g-dh|gs-tint|darkhour|dark-hour|\.dh\b|g-hud\.dark|is-dark')


def shift(r, g, b):
    k = '%02x%02x%02x' % (r, g, b)
    if BASE == 'battle' and k in BATTLE_EXACT:
        v = BATTLE_EXACT[k]
        return tuple(int(v[i:i + 2], 16) for i in (0, 2, 4))
    if k in EXACT:
        v = EXACT[k]
        return tuple(int(v[i:i + 2], 16) for i in (0, 2, 4))
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if GREEN and s >= 0.08 and 75 / 360 <= h <= 185 / 360:
        r2, g2, b2 = colorsys.hls_to_rgb(RED, l * 0.78, min(1.0, s * 1.1))
        return round(r2 * 255), round(g2 * 255), round(b2 * 255)
    if BLUE and not (GREEN and h <= GREEN_TO):  # a Dark Hour rule's greens go red below
        x = eq_green_violet(h, l, s)
        if x:
            return x
    if BLUE and s >= 0.12 and BLUE_FROM <= h < BLUE_TO:
        r2, g2, b2 = colorsys.hls_to_rgb(RED, l * 0.84 if 0.35 < l < 0.85 else l, min(1.0, s * 1.05))
        return round(r2 * 255), round(g2 * 255), round(b2 * 255)
    if s < 0.08 or not (HUE_FROM <= h <= HUE_TO):
        return None
    s = min(1.0, s * 1.1)
    if 0.35 < l < 0.85:
        l *= 0.84  # Equilux reds sit darker than Solstice's pinks
    r2, g2, b2 = colorsys.hls_to_rgb(RED, l, s)
    return round(r2 * 255), round(g2 * 255), round(b2 * 255)


def hex_sub(m):
    t = m.group(1)
    full = ''.join(c * 2 for c in t) if len(t) in (3, 4) else t
    rgb = tuple(int(full[i:i + 2], 16) for i in (0, 2, 4))
    alpha = full[6:8] if len(full) == 8 else ''
    x = shift(*rgb)
    return m.group(0) if x is None else '#%02x%02x%02x%s' % (*x, alpha)


def rgb_sub(m):
    fn, a, b, c, rest = m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)
    x = shift(int(a), int(b), int(c))
    return m.group(0) if x is None else f'{fn}({x[0]}, {x[1]}, {x[2]}{rest}'


BASE = 'game'  # the source folder under assets/femc/ (url() paths are rewritten relative to it)
BATTLE = ['battle.css', 'tartarus.css', 'solstice-battle.css']  # the battle page's (assets/femc/battle/), copied to equinox/css/battle-*


def url_sub(m):
    q, u = m.group(1), m.group(2)
    if re.match(r'^(data:|https?:|/|#)', u):
        return m.group(0)
    return f'url({q}../../{BASE}/{u}{q})'


def colours(css):
    css = re.sub(r'#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b', hex_sub, css)
    css = re.sub(r'(rgba?)\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(\s*[,)/])', rgb_sub, css)
    return css


def rule_sub(m):
    global GREEN, BLUE, GOOD
    GREEN = bool(DH_SEL.search(m.group(1)))
    BLUE = not BLUE_SKIP.search(m.group(1))
    GOOD = bool(GOOD_SEL.search(m.group(1)))
    out = m.group(1) + '{' + colours(m.group(2)) + '}'
    GREEN = BLUE = GOOD = False
    return out


def convert(css):
    css = re.sub(r'([^{}]*)\{([^{}]*)\}', rule_sub, css)  # innermost rules (the selector decides the Dark Hour greens)
    css = re.sub(r'url\(\s*([\'"]?)([^\'")]+)\1\s*\)', url_sub, css)
    return css


def main():
    os.makedirs(OUT, exist_ok=True)
    global BASE
    for f in BATTLE:
        BASE = 'battle'
        src = open(os.path.join(ROOT, 'assets/femc/battle', f), encoding='utf-8').read()
        head = f'/* GENERATED by tools/equinox-css.py from assets/femc/battle/{f} (blood-red copy for Persona 3: Equinox). Do not edit. */\n'
        open(os.path.join(OUT, 'battle-' + f), 'w', encoding='utf-8').write(head + convert(src))
    BASE = 'game'
    for f in FILES:
        src = open(os.path.join(SRC, f), encoding='utf-8').read()
        head = f'/* GENERATED by tools/equinox-css.py from assets/femc/game/{f} (blood-red copy for Persona 3: Equinox). Do not edit. */\n'
        open(os.path.join(OUT, f), 'w', encoding='utf-8').write(head + convert(src))
    print(f'{len(FILES) + len(BATTLE)} stylesheets → {os.path.relpath(OUT, ROOT)}')


if __name__ == '__main__':
    sys.exit(main())
