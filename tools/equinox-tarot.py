#!/usr/bin/env python3
"""Persona 3: Equinox · Kat's per-link tarot deck (Dec 30 2026; EQUINOX-ART-TODO 129, prompts TAROT-1..33).

Reads Kat's cards from ~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/ (never changes them) and writes
assets/femc/equinox/art/tarot/eq-tarot-<link id>.webp (720 x 1080, 2:3, q88). The Universe master (TAROT-1) is Haechan's
card; every other file is already named by its link id. config.js `tarots.ids` lists the links; bump its `v` after a re-cut.
"""
import os
from PIL import Image

SRC = os.path.expanduser('~/Documents/UniverseHub-Images/Femc Mode Images/Equinox/')
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets/femc/equinox/art/tarot/')
SPECIAL = {'haechan': 'eq-tarot-master-a2.png'}  # The Universe (∞), the approved style master
LINKS = ['aigis', 'akihiko', 'chaewon', 'cherry', 'danielle', 'elizabeth', 'eunchae', 'fuuka-chenle', 'hanni', 'hateclub',
         'hyein', 'jaehyun', 'jaemin-sunoo', 'jihoon', 'jungwon', 'junpei', 'kazuha', 'ken-koromaru', 'mark', 'minji', 'mitsuru',
         'mrsoka', 'parents-hoax', 'parents-runners', 'parents-strangers', 'rio-saori', 'sakura', 'shinjiro', 'trio', 'unknown',
         'yukari', 'yunjin']


def main():
    os.makedirs(OUT, exist_ok=True)
    cards = {**SPECIAL, **{l: f'eq-tarot-{l}.png' for l in LINKS}}
    for lid, name in cards.items():
        im = Image.open(SRC + name).convert('RGB').resize((720, 1080), Image.LANCZOS)
        im.save(os.path.join(OUT, f'eq-tarot-{lid}.webp'), 'WEBP', quality=88, method=6)
    print(len(cards), 'cards')


if __name__ == '__main__':
    main()
