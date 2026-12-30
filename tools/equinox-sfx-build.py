#!/usr/bin/env python3
"""Equinox battle sounds from recorded samples (DEMO, Dec 29 2026). Demo 181: mockups/equinox-ideas/battle-sounds-rec.html.

Kat: the synth set (Demo 180, sfx-eqx.js) "wasn't Persona enough"; she wants P3R / P5R sound quality and style, "use the best
you can find". This script builds every battle sound P5R-style from 1-3 recorded samples (a short attack, a body, a tail) plus an
optional synth sub-thump, mixes each one offline into ONE file and writes assets/femc/equinox/sfx-rec/<name>.m4a (AAC ~96 kbps,
mono, 44.1 kHz). The module assets/femc/equinox/battle/sfx-rec.js (window.FemcEqxSfx2) plays them; nothing in the game loads it yet.

Chosen BLIND: Claude can't listen, so samples were picked by file name, folder, duration and simple analysis (RMS envelope, peak,
spectral centroid, flatness, dominant frequency). Kat's ears decide; swap picks in RECIPES below and re-run.

THE SOURCE PACKS ARE NOT IN THE REPO. They were downloaded (Dec 29 2026, with Kat's OK) into a session scratchpad that a reboot
clears. To rebuild, download them again from OpenGameArt, unzip each into its own folder under PACKS (folder names below), then
run:  python3 tools/equinox-sfx-build.py   (needs numpy + scipy; macOS afconvert decodes ogg / wav / mp3 and encodes AAC)
  80-CC0-RPG-SFX_0       https://opengameart.org/content/80-cc0-rpg-sfx              CC0 (rubberduck)
  100-CC0-SFX_0          https://opengameart.org/content/100-cc0-sfx                 CC0 (rubberduck)
  rpg_sound_pack         https://opengameart.org/content/rpg-sound-pack              CC0 (artisticdude)
  RPGsounds_Kenney       https://opengameart.org/content/50-rpg-sound-effects        CC0 (Kenney, www.kenney.nl)
  Fantasy_Sound_Library  https://opengameart.org/content/fantasy-sound-effects-library   CC-BY 3.0: credit
                         "Little Robot Sound Factory" (www.littlerobotsoundfactory.com). Credit line kept in
                         assets/femc/equinox/sfx-rec/CREDITS.txt and the game's end credits if it ships.
No creature / voice-like samples are used anywhere (no growls, goblins, shades, giants): a voice once badly frightened Kat.

Every finished sound: summed layers -> 20 Hz high-pass -> leading silence trimmed (onset within ~2 ms) -> tail cut at TAIL_DB (and MAX_LEN) with a
short fade-out -> loudness evened (loudest 100 ms window RMS to TARGET_LU, menus MENU_OFFSET quieter) -> peaks held at -3 dBFS by
a soft limiter (gain is pulled back so the limiter never takes more than LIMIT_MAX dB) -> 16-bit WAV in WAV_DIR -> afconvert AAC.
Random spreads use a fixed seed, so a re-run gives the same files. `python3 tools/equinox-sfx-build.py slash weak` builds just those.
"""
import os, sys, subprocess, wave, hashlib, json
import numpy as np
from scipy import signal

SR = 44100
SCRATCH = '/private/tmp/claude-501/s/249061678268/scratchpad'
PACKS = os.path.join(SCRATCH, 'sfxpacks')          # the unzipped packs (see the header)
CACHE = os.path.join(SCRATCH, 'sfx-dec')           # every sample decoded to mono 44.1 kHz WAV, made on first use
WAV_DIR = os.path.join(SCRATCH, 'sfx-rec-wav')     # the finished sounds as WAV, before AAC
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, 'assets/femc/equinox/sfx-rec')
TARGET_LU = -14.0     # loudest 100 ms RMS, dBFS
MENU_OFFSET = -7.0    # menu sounds repeat constantly: quieter
PEAK = -3.0           # dBFS ceiling
LIMIT_MAX = 4.0       # dB the soft limiter may take off a peak
TAIL_DB = -50.0       # the tail is cut where the sound falls this far under its peak
MAX_LEN = {'dark': 2.4, 'almighty': 2.2, 'theurgy': 2.4, 'summon': 1.7, 'concentrate': 1.5, 'allout': 2.2, 'light': 1.5,
           'ko': 1.2, 'heal': 1.3, 'fire': 1.2, 'ice': 1.1}   # seconds; longer reverb tails are faded out by then

PACK = {
    '100': '100-CC0-SFX_0',
    '80': '80-CC0-RPG-SFX_0',
    'ken': 'RPGsounds_Kenney/OGG',
    'rpg': 'rpg_sound_pack/RPG Sound Pack',
    'fsl': 'Fantasy_Sound_Library/Fantasy Sound Library/Wav',
}
CC_BY = {'fsl'}
USED = {}             # sound name -> [sample keys], for the report and USED.json
_cur = [None]
rng = np.random.default_rng(181)


# ── loading ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def path_of(key):
    p, rel = key.split(':', 1)
    base = os.path.join(PACKS, PACK[p], rel)
    for ext in ('', '.ogg', '.wav', '.mp3'):
        if os.path.exists(base + ext):
            return base + ext
    raise FileNotFoundError(key + ' (looked in ' + base + '.*)')


_mem = {}
def raw(key):
    if key in _mem:
        return _mem[key]
    src = path_of(key)
    os.makedirs(CACHE, exist_ok=True)
    out = os.path.join(CACHE, hashlib.md5(src.encode()).hexdigest()[:12] + '.wav')
    if not os.path.exists(out):
        subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', src, out], check=True, capture_output=True)
    w = wave.open(out)
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    w.close()
    _mem[key] = x
    return x


def db(g):
    return 10 ** (g / 20)


def S(key, start=0.0, dur=None, pitch=1.0, gain=0.0, lp=None, hp=None, bp=None, rev=False, trim=True, fin=0.0, fout=0.01,
      norm=True):
    """One sample layer. start / dur in seconds of the source (after trim). pitch: playback-rate ratio (also changes length).
    gain dB after peak-normalising the layer (so gains are relative between layers). lp / hp Hz, bp (lo, hi)."""
    USED.setdefault(_cur[0], [])
    if key not in USED[_cur[0]]:
        USED[_cur[0]].append(key)
    x = raw(key).copy()
    if trim:
        pk = np.abs(x).max() + 1e-12
        i = np.argmax(np.abs(x) > pk * db(-40))
        x = x[max(0, i - int(0.001 * SR)):]
    a = int(start * SR)
    x = x[a:] if dur is None else x[a:a + int(dur * SR)]
    if rev:
        x = x[::-1]
    if pitch != 1.0:
        x = signal.resample(x, max(8, int(round(len(x) / pitch))))
    x = filt(x, lp=lp, hp=hp, bp=bp)
    x = fade(x, fin, fout)
    if norm:
        x = x / (np.abs(x).max() + 1e-12)
    return x * db(gain)


def filt(x, lp=None, hp=None, bp=None, order=4):
    if lp:
        x = signal.sosfilt(signal.butter(order, min(lp, SR / 2 - 100), 'low', fs=SR, output='sos'), x)
    if hp:
        x = signal.sosfilt(signal.butter(order, hp, 'high', fs=SR, output='sos'), x)
    if bp:
        x = signal.sosfilt(signal.butter(2, bp, 'band', fs=SR, output='sos'), x)
    return x


def fade(x, fin=0.0, fout=0.01):
    x = x.copy()
    n = len(x)
    i = min(n, int(fin * SR))
    if i > 1:
        x[:i] *= np.linspace(0, 1, i) ** 2
    o = min(n, int(fout * SR))
    if o > 1:
        x[-o:] *= np.linspace(1, 0, o) ** 2
    return x


def env(x, attack=0.0, hold=0.0, release=0.3):
    """Shape a layer: linear attack, hold, exponential release (to -60 dB at `release`)."""
    n = len(x)
    t = np.arange(n) / SR
    e = np.ones(n)
    if attack > 0:
        e = np.minimum(e, t / attack)
    rel = np.where(t > attack + hold, np.exp(-6.9 * (t - attack - hold) / max(release, 1e-3)), 1.0)
    return x * e * rel


def mix(*layers):
    """layers: arrays, or (array, at_seconds). Returns the sum."""
    items = [(l, 0.0) if isinstance(l, np.ndarray) else l for l in layers]
    n = max(int(at * SR) + len(x) for x, at in items)
    out = np.zeros(n)
    for x, at in items:
        a = int(at * SR)
        out[a:a + len(x)] += x
    return out


def seq(key_or_layers, times, **kw):
    """The same layer (or a list of ready layers, cycled) at several times."""
    out = []
    for i, t in enumerate(times):
        if isinstance(key_or_layers, list):
            out.append((key_or_layers[i % len(key_or_layers)], t))
        else:
            out.append((S(key_or_layers, **kw), t))
    return out


# ── synth helpers (weight only) ────────────────────────────────────────────────────────────────────────────────────────────
def sub(f0=110, f1=40, dur=0.3, gain=-6.0, attack=0.003):
    """A sine sub-thump sweeping f0 -> f1 with an exponential decay. The "weight" layer."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t / (dur * 0.25))
    ph = 2 * np.pi * np.cumsum(f) / SR
    e = np.minimum(1, t / attack) * np.exp(-t / (dur * 0.35))
    return np.sin(ph) * e * db(gain)


def riser(f0=60, f1=160, dur=0.8, gain=-10.0):
    """A sine sub swell rising f0 -> f1 (summon / charge weight)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    e = (t / dur) ** 2
    return np.sin(ph) * e * db(gain)


def verb(x, t60=1.2, wet=-12.0, lp=6000, pre=0.012):
    """A simple mono reverb: x convolved with exponentially decaying low-passed noise. Returns dry + wet (longer)."""
    n = int(t60 * SR)
    t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-6.9 * t / t60)
    ir = filt(ir, lp=lp, hp=120)
    ir = np.concatenate([np.zeros(int(pre * SR)), ir])
    ir /= np.sqrt(np.sum(ir ** 2)) + 1e-12
    w = signal.fftconvolve(x, ir)
    w *= (np.sqrt(np.mean(x ** 2)) + 1e-12) / (np.sqrt(np.mean(w[:len(x)] ** 2)) + 1e-12)
    return mix(x, w * db(wet))


def vibrato(x, rate=5.5, depth=0.012):
    n = len(x)
    t = np.arange(n)
    pos = t + depth * SR / (2 * np.pi * rate) * np.sin(2 * np.pi * rate * t / SR)
    return np.interp(np.clip(pos, 0, n - 1), t, x)


def bend(x, r0=1.0, r1=0.7):
    """Playback rate gliding r0 -> r1 across the layer (a pitch fall / rise)."""
    n = len(x)
    rate = np.linspace(r0, r1, n)
    pos = np.cumsum(rate)
    pos = pos[pos < n - 1]
    return np.interp(pos, np.arange(n), x)


# ── the sounds (each: a short attack, a body, a tail) ──────────────────────────────────────────────────────────────────────
GEM = '80:item_gem_01'       # a glassy tonal ping (dominant ~860 Hz): the menu / chime "instrument"
BELL = '100:bell_02'         # a short bell (0.5 s)
BELLL = '100:bell_01'        # a longer bell (1.3 s)
TICK = 'ken:metalLatch'      # a dry metal latch: the Equinox clock tick
SPARK = 'fsl:Spell_01'       # a bright sparkly spell (CC-BY)

def notes(key, ratios, step, gain=0.0, **kw):
    return [(S(key, pitch=r, gain=gain, **kw), i * step) for i, r in enumerate(ratios)]


RECIPES = {
    # Menus: crisp, glassy, very short
    'move': lambda: mix(S('80:item_gem_02', dur=0.12, pitch=1.6, hp=1800, fout=0.05), S(TICK, dur=0.03, pitch=1.4, gain=-14, hp=3000)),
    'ok': lambda: mix(S('80:item_gem_03', dur=0.16, pitch=1.5, hp=900, fout=0.06), (S(GEM, dur=0.18, pitch=2.0, gain=-5, hp=1200, fout=0.08), 0.035),
                      S(TICK, dur=0.03, pitch=1.2, gain=-12)),
    'back': lambda: mix(bend(S(GEM, dur=0.16, pitch=1.2, lp=5000, fout=0.06), 1.0, 0.75), S('rpg:battle/swing3', pitch=1.5, gain=-12, hp=1500)),
    'click': lambda: mix(S(TICK, dur=0.045, gain=0, hp=1500), (S(TICK, dur=0.045, pitch=0.78, gain=-3, hp=1000), 0.11)),

    # Hits
    'hit': lambda: mix(S('rpg:battle/swing2', gain=-8), (S('100:hit_01'), 0.04), (S('100:hit_03', gain=-6, lp=3000), 0.04), (sub(120, 45, 0.2, -5), 0.04)),
    'slash': lambda: mix(S('rpg:battle/swing', gain=-5, pitch=1.15), (S('80:blade_01', start=0.03), 0.045),
                         (S('rpg:battle/sword-unsheathe2', gain=-10, hp=3000), 0.06), (sub(140, 50, 0.16, -8), 0.05)),
    'pierce': lambda: mix(S('rpg:battle/swing3', pitch=1.5, gain=-6, hp=900), (S('80:item_stone_04', pitch=1.3), 0.035),
                          (S('rpg:inventory/metal-small2', pitch=1.25, gain=-9, hp=2500), 0.04), (sub(170, 70, 0.1, -10), 0.035)),
    'strike': lambda: mix(S('rpg:battle/swing2', pitch=0.85, gain=-9), (S('100:hit_03'), 0.035), (S('100:slam_04', gain=-4, lp=4000), 0.035),
                          (sub(95, 38, 0.3, -2), 0.035)),
    'weak': lambda: mix(S('100:hit_01'), S('100:glass_01', gain=-2, fout=0.1), (S('100:glass_05', gain=-9, hp=2000), 0.03),
                        sub(90, 30, 0.45, -1), (S(GEM, pitch=0.5, gain=-16, lp=1500), 0.0)),
    'crit': lambda: verb(mix(S(TICK, dur=0.04, gain=-12), S('rpg:battle/swing', pitch=0.9, gain=-6),
                             (S('100:explosion', gain=-2, lp=6000), 0.07), (S('100:slam_01', gain=-1), 0.07), (S('100:metal_06', gain=-8), 0.075),
                             (sub(80, 28, 0.55, 0), 0.07), (S(BELL, pitch=0.5, gain=-20, lp=3000, fin=0.02), 0.16)), t60=1.0, wet=-14),
    'miss': lambda: mix(S('rpg:battle/swing', pitch=0.8, gain=-2, lp=5000), (S('rpg:battle/swing2', pitch=1.2, gain=-8, hp=1200), 0.07)),
    'guard': lambda: verb(mix(S('100:metal_03', gain=-2), S('100:metal_02', gain=-5), (sub(130, 60, 0.12, -10), 0)), t60=0.5, wet=-16),
    'down': lambda: mix(S('100:slam_03'), (S('100:hit_04', gain=-6), 0.01), sub(110, 32, 0.45, -2), (bend(S(GEM, pitch=0.6, gain=-16, lp=2000), 1.0, 0.6), 0.02)),
    'hurt': lambda: mix(S('100:hit_03', lp=2200), (S('rpg:inventory/cloth-heavy', gain=-6, lp=3000), 0.005), sub(100, 40, 0.22, -3)),

    # Elements
    'fire': lambda: verb(mix(S('80:spell_fire_06', dur=0.95, fout=0.3), (S('100:explosion', gain=-7, lp=2200), 0.0),
                             (S('80:spell_fire_04', start=0.25, dur=0.8, gain=-6, fin=0.1, fout=0.4), 0.2), (sub(90, 40, 0.35, -6), 0.0)), t60=0.9, wet=-15),
    'ice': lambda: verb(mix(S('80:item_gem_04', start=0.1, pitch=1.35, gain=-3, hp=1500), (S('100:glass_04', gain=-1), 0.09),
                            (S('100:glass_05', gain=-7, hp=2500), 0.16), (sub(150, 60, 0.15, -12), 0.09)), t60=1.4, wet=-11, lp=9000),
    'elec': lambda: mix(*elec_layers()),
    'wind': lambda: mix(S('100:noise_02', pitch=0.55, gain=-2, bp=(500, 4000), fin=0.12, fout=0.3), (S('rpg:battle/swing', pitch=0.6, gain=-4, lp=3000), 0.05),
                        (S('ken:cloth1', pitch=0.8, gain=-9, hp=400), 0.18), (S('rpg:battle/swing2', pitch=0.7, gain=-6, lp=3500), 0.42)),
    'light': lambda: verb(mix(S(BELLL, pitch=1.5, gain=-2, lp=11000), (S(BELLL, pitch=2.0, gain=-8, lp=12000), 0.06),
                              (S(SPARK, dur=1.0, gain=-5, fout=0.4), 0.0)), t60=1.8, wet=-9, lp=9000),
    'dark': lambda: dark(),
    'almighty': lambda: verb(mix(S('100:noise_02', rev=True, pitch=0.7, gain=-12, lp=4000, fin=0.2),
                                 (S('100:explosion', pitch=0.75, gain=0), 0.3), (S('100:explosion', gain=-4), 0.3), (S('100:gong_01', pitch=0.6, gain=-6, lp=2500), 0.3),
                                 (S('fsl:Spell_02', start=0.15, dur=1.2, gain=-8, lp=1500, fout=0.6), 0.3), (sub(70, 24, 0.9, 0), 0.3)), t60=2.0, wet=-11, lp=3500),
    'heal': lambda: verb(mix(*notes(BELL, [1.5, 1.89, 2.25], 0.07, gain=-1, lp=8000), (S(SPARK, dur=0.8, gain=-10, lp=9000, fout=0.4), 0.05)),
                         t60=1.5, wet=-9, lp=7000),
    'cure': lambda: verb(mix(*notes(BELL, [2.25, 3.0], 0.06, gain=-1, lp=9000), (S('80:item_gem_03', pitch=1.8, gain=-6, hp=1500), 0.0)),
                         t60=1.0, wet=-10, lp=8000),
    'buff': lambda: verb(mix(*notes(GEM, [1.0, 1.26, 1.5, 2.0], 0.055, gain=-1, hp=400), (S(SPARK, dur=0.6, gain=-10, fin=0.05, fout=0.3), 0.12)),
                         t60=0.9, wet=-12),
    'debuff': lambda: verb(mix(*[(bend(l, 1.0, 0.85), at) for l, at in notes(GEM, [1.0, 0.84, 0.67, 0.5], 0.065, gain=-1, lp=3500)],
                               (sub(90, 40, 0.3, -8), 0.2)), t60=0.9, wet=-12, lp=3000),
    'ail': lambda: verb(mix(vibrato(S('rpg:inventory/bubble3', pitch=0.75, gain=-2, lp=3000), 4.0, 0.02),
                            (vibrato(bend(S(BELL, pitch=0.62, gain=-4, lp=4000), 1.0, 0.85), 5.0, 0.015), 0.04)), t60=1.0, wet=-11),
    'charge': lambda: mix(S('80:spell_01', rev=True, pitch=0.85, gain=-3, fin=0.05), riser(55, 140, 0.55, -8),
                          (S('rpg:battle/sword-unsheathe4', gain=-3), 0.5), (sub(150, 60, 0.15, -8), 0.5)),
    'concentrate': lambda: verb(mix(S(BELLL, rev=True, pitch=0.9, dur=0.9, gain=-6, fin=0.3), (S(BELLL, pitch=1.2, gain=-2), 0.75),
                                    (S(BELLL, pitch=1.8, gain=-9), 0.79)), t60=1.4, wet=-10),

    # Big moments
    'summon': lambda: verb(mix(S('100:bell_03', rev=True, gain=-4, lp=9000, fin=0.4), S('fsl:Spell_00', rev=True, start=1.25, dur=1.0, gain=-6, fin=0.3),
                               riser(50, 150, 1.0, -9), (S(SPARK, dur=0.5, gain=-10, fout=0.3), 0.95)), t60=1.0, wet=-13),
    'evoker': lambda: verb(mix(S('100:shot_01'), (S('100:glass_01', gain=-3), 0.02), (S('100:glass_05', gain=-7, hp=2500), 0.06),
                               sub(110, 34, 0.28, -2)), t60=0.9, wet=-14),
    'onemore': lambda: verb(mix(S(TICK, dur=0.04, gain=-10), (S('rpg:battle/sword-unsheathe4', gain=0), 0.06), (S('100:metal_02', gain=-4), 0.06),
                                (sub(130, 50, 0.2, -6), 0.06), (S(BELL, pitch=1.0, gain=-16), 0.1)), t60=0.9, wet=-13),
    'thready': lambda: verb(mix(*notes(GEM, [1.5, 2.0, 2.5, 3.0], 0.04, gain=-3, hp=600), (S(BELLL, pitch=2.0, gain=-2), 0.16),
                                (S(SPARK, dur=0.6, gain=-12, fout=0.3), 0.1)), t60=1.4, wet=-10),
    'theurgy': lambda: verb(mix(S('100:bell_03', rev=True, gain=-6, fin=0.4), (S('100:explosion', gain=-1), 0.62), (S('100:gong_01', pitch=0.8, gain=-5), 0.62),
                                (S(SPARK, dur=1.0, gain=-7, fout=0.5), 0.64), (sub(75, 26, 0.8, 0), 0.62), (S(BELLL, pitch=0.75, gain=-12, lp=4000), 0.7)),
                            t60=2.0, wet=-10),
    'allout': lambda: allout(),
    'ko': lambda: verb(mix(S('80:item_stone_01', start=0.08), (S('100:glass_04', pitch=0.8, gain=-4, lp=6000), 0.02), (S('80:stones_02', gain=-6), 0.12),
                           (sub(100, 30, 0.5, -3), 0.0), (S('100:noise_02', pitch=0.5, gain=-14, lp=2500, fout=0.3), 0.2)), t60=1.0, wet=-14),
    'shatter': lambda: verb(mix(S('100:glass_05'), (S('100:glass_02', pitch=1.2, gain=-3), 0.01), (S('80:item_gem_04', start=0.1, pitch=1.5, gain=-10, hp=2000), 0.04),
                                (S('100:hit_02', gain=-6), 0.0), (sub(120, 45, 0.25, -6), 0)), t60=1.0, wet=-13),
    'dissolve': lambda: mix(S('100:noise_02', pitch=0.5, gain=-2, lp=3000, fin=0.03, fout=0.4), (S('80:chain_03', pitch=0.55, gain=-14, lp=5000, fout=0.3), 0.05),
                            (S('80:stones_03', pitch=0.8, gain=-12, lp=4000), 0.02)),

    # Results
    'level': lambda: verb(mix(*notes(BELL, [1.0, 1.26, 1.5, 2.0], 0.075, gain=-1), (S(BELLL, pitch=2.0, gain=-5), 0.3), (S(SPARK, dur=0.8, gain=-10, fout=0.4), 0.28)),
                          t60=1.4, wet=-10),
    'unlock': lambda: verb(mix(S('100:key_open_01', start=0.03, dur=0.18, gain=-4, fout=0.05), *[(l, at + 0.1) for l, at in notes(BELL, [1.5, 1.89, 2.25], 0.06, gain=-1)]),
                           t60=1.2, wet=-11),
    'escape': lambda: mix(S('rpg:battle/swing', pitch=0.75, gain=-1, lp=5000), (S('rpg:battle/swing2', pitch=0.9, gain=-5), 0.08),
                          *[(S('ken:footstep0%d' % k, gain=g), t) for k, t, g in ((0, 0.2, -2), (1, 0.36, -5), (2, 0.51, -8), (3, 0.65, -12))]),
    'victory': lambda: mix(S('fsl:Jingle_Achievement_00', dur=2.1, fout=0.6), (S('100:gong_01', pitch=1.0, gain=-16, lp=3000), 0.0), sub(90, 40, 0.4, -12)),
}


def elec_layers():
    # No electric sample in the packs: a zap made from a fast pitch-fall of a sharp metal hit, chopped chain rattle as crackle
    # (bursts at random times, high-passed), and a short noisy buzz from machine_02 sped up. Partly synthetic in feel.
    zap = bend(S('100:metal_11', pitch=1.6, hp=1500), 1.6, 0.6)
    crackle = []
    t = 0.02
    while t < 0.5:
        crackle.append((S('80:chain_02', start=rng.uniform(0, 0.25), dur=rng.uniform(0.015, 0.04), pitch=rng.uniform(1.2, 1.8),
                          gain=rng.uniform(-10, -3) - t * 10, hp=2500, fout=0.004), t))
        t += rng.uniform(0.02, 0.06)
    buzz = env(S('100:machine_02', dur=0.35, pitch=1.4, gain=-8, bp=(800, 6000)), 0.003, 0.05, 0.25)
    return [zap, buzz, (sub(160, 60, 0.12, -10), 0.0)] + crackle


def dark():
    # A reversed low gong swells into a deep rumbling spell body; the tail is darkened (low-passed, long, low reverb). Equinox touch:
    # a low bell a tritone under the gong, very quiet, in the tail.
    swell = S('100:gong_02', rev=True, pitch=0.7, gain=-3, lp=2500, fin=0.3)
    body = S('fsl:Spell_04', start=0.2, dur=1.3, pitch=0.85, gain=-2, lp=1800, fin=0.02, fout=0.7)
    hitp = len(swell) / SR
    x = mix(swell, (body, hitp - 0.05), (sub(70, 30, 0.6, -4), hitp - 0.02), (S(BELLL, pitch=0.35, gain=-18, lp=1500, fin=0.05), hitp + 0.1))
    # trim the start of the swell so it reaches the hit in ~0.7 s
    cut = max(0, int((hitp - 0.7) * SR))
    return verb(x[cut:], t60=2.2, wet=-9, lp=1500)


def allout():
    # The flurry: alternating hits and swishes accelerating over ~1 s on a rushing bed, then the slam.
    hits = ['100:hit_01', '100:hit_02', 'ken:chop', '100:hit_03', '100:slam_05', '100:hit_01', '100:metal_06', '100:hit_02']
    swishes = ['rpg:battle/swing', 'rpg:battle/swing2', 'rpg:battle/swing3']
    layers = [(S('100:noise_02', pitch=0.45, gain=-12, lp=2500, fin=0.1, fout=0.3), 0.0)]
    t = 0.0
    i = 0
    while t < 1.05:
        layers.append((S(swishes[i % 3], pitch=rng.uniform(0.9, 1.3), gain=-10 + rng.uniform(-2, 1)), t))
        layers.append((S(hits[i % len(hits)], pitch=rng.uniform(0.85, 1.2), gain=-6 + rng.uniform(-3, 0)), t + 0.03))
        layers.append((sub(rng.uniform(100, 140), 45, 0.12, -12), t + 0.03))
        t += max(0.055, 0.14 - i * 0.008)
        i += 1
    slam = 1.15
    layers += [(S('100:slam_01', gain=0), slam), (S('100:explosion', gain=-2), slam), (S('100:glass_05', gain=-9, hp=2500), slam + 0.02),
               (sub(75, 25, 0.7, 0), slam)]
    return verb(mix(*layers), t60=1.4, wet=-13)


# ── finishing ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def loud(x):
    w = int(0.1 * SR)
    h = int(0.01 * SR)
    if len(x) <= w:
        return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
    c = np.concatenate([[0], np.cumsum(x ** 2)])
    r = (c[w::h][:len(range(0, len(x) - w + 1, h))] - c[0:len(x) - w + 1:h]) / w
    return 10 * np.log10(r.max() + 1e-12)


def finish(x, name):
    x = filt(x, hp=20, order=2)
    pk = np.abs(x).max() + 1e-12
    i = int(np.argmax(np.abs(x) > pk * db(-45)))
    x = x[max(0, i - int(0.002 * SR)):]
    j = len(x) - int(np.argmax(np.abs(x[::-1]) > pk * db(TAIL_DB)))
    x = x[:max(j, int(0.03 * SR))]
    if name in MAX_LEN and len(x) > MAX_LEN[name] * SR:
        x = fade(x[:int(MAX_LEN[name] * SR)], 0, 0.4)
    x = fade(x, 0.001, min(0.12, max(0.015, len(x) / SR * 0.12)))
    target = TARGET_LU + (MENU_OFFSET if name in ('move', 'ok', 'back', 'click') else 0)
    g = target - loud(x)
    over = 20 * np.log10(np.abs(x).max() + 1e-12) + g - PEAK
    if over > LIMIT_MAX:
        g -= over - LIMIT_MAX
    x = x * db(g)
    c = db(PEAK)
    if np.abs(x).max() > c * 0.7:  # soft limiter: linear below 0.7 c, tanh knee above, ceiling c
        k = 0.7 * c
        a = np.abs(x)
        y = np.where(a > k, k + (c - k) * np.tanh((a - k) / (c - k)), a)
        x = np.sign(x) * y
    return x


def write(name, x):
    os.makedirs(WAV_DIR, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    wav = os.path.join(WAV_DIR, name + '.wav')
    w = wave.open(wav, 'wb')
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    w.close()
    m4a = os.path.join(OUT, name + '.m4a')
    subprocess.run(['afconvert', wav, m4a, '-f', 'm4af', '-d', 'aac', '-b', '96000', '-q', '127'], check=True, capture_output=True)
    return m4a


def main():
    names = sys.argv[1:] or list(RECIPES)
    report = {}
    for name in names:
        _cur[0] = name
        USED[name] = []
        x = finish(RECIPES[name](), name)
        m4a = write(name, x)
        report[name] = {'dur': round(len(x) / SR, 3), 'peak_db': round(20 * np.log10(np.abs(x).max() + 1e-12), 1),
                        'loud_db': round(loud(x), 1), 'bytes': os.path.getsize(m4a), 'samples': USED[name]}
        print('%-12s %5.2fs peak %5.1f loud %5.1f %6d B  %s' % (name, report[name]['dur'], report[name]['peak_db'], report[name]['loud_db'],
                                                              report[name]['bytes'], ', '.join(USED[name])))
    if not sys.argv[1:]:
        with open(os.path.join(OUT, 'USED.json'), 'w') as f:
            json.dump({k: v['samples'] for k, v in report.items()}, f, indent=1)
        by = sorted({k for v in report.values() for k in v['samples'] if k.split(':')[0] in CC_BY})
        print('CC-BY samples used:', by or 'none')
        print('total bytes:', sum(v['bytes'] for v in report.values()))


if __name__ == '__main__':
    main()
