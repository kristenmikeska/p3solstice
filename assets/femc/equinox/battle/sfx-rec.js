/* Equinox battle sounds, recorded (DEMO ONLY, Dec 29 2026; not loaded by any game page yet). Demo 181:
   mockups/equinox-ideas/battle-sounds-rec.html. Kat: the synth set (Demo 180, sfx-eqx.js / FemcEqxSfx) "wasn't Persona enough";
   she wants P3R / P5R quality and style, "use the best you can find".

   window.FemcEqxSfx2 = { play(name, opts), names, ready(name), preload(names), hush(), volume(v | fn), source(name), version }
     play(name, { vol })  vol 0-100 (default: the volume() setting, else 100). vol <= 0 or an unknown name: returns false and
                          builds nothing. Otherwise fetches + decodes that one file on its first play (then cached) and plays it;
                          returns true. A first play that takes longer than LATE_MS to load is dropped (it plays next time),
                          so a sound never lands long after its moment.
     names                every sound this set has (NAMES below).
     ready(name)          true once that sound is decoded and cached.
     preload(names?)      fetch + decode now (all names by default), silently; resolves when done. Decoding makes no sound,
                          but it builds the AudioContext, so call it from a click / key (e.g. the fight's first command).
     hush()               fades out everything playing now (the next play() is at full level again).
     volume(v)            a number 0-100, or a function returning one (the game would pass () => ST().sfxVol).
     source(name)         the URL that sound plays from (Kat's own file or the built one).
   The AudioContext is created lazily on the first play() / preload(), never on load. Nothing plays by itself.

   Files:
     assets/femc/equinox/sfx-rec/<name>.m4a   built by tools/equinox-sfx-build.py from CC0 / CC-BY sample packs (sfx-rec/CREDITS.txt;
                                              USED.json = the samples behind each); mono 44.1 kHz AAC ~96 kbps, each one mixed,
                                              trimmed to its onset, loudness-evened, peaks near -3 dBFS.
     assets/femc/equinox/sfx/<name>.mp3       Kat's own (EQUINOX-SOUND-LIST.md). ALWAYS wins over the built file for the same
                                              name, once listed in assets/femc/equinox/sfx/index.js (window.FEMC_EQX_SFX_OWN, a
                                              list of names; 'ok' means ok.mp3, 'ok.wav' names another extension). Listing is
                                              needed so no page ever asks for a file that isn't there. If her file fails to
                                              load, the built one plays instead. Pages that want her files load that index
                                              before this script; the list is read at play time, so it can also be set later.
   Paths are worked out from this script's own URL, so the module works from the game pages (base href p3solstice/) and from
   the mockups alike.

   Wiring plan (not done; Kat picks first): battle.js `sfx` → on Equinox only (document.documentElement.dataset.game ===
   'equinox'), a name in an APPROVED list goes to FemcEqxSfx2.play(name, { vol: ST().sfxVol }) (respecting sfxOn()); every other
   name, and all of Solstice, keeps today's S table. New moments: 'hurt' where a party member takes damage (battle.js, the
   `else if (e.amount) sfx('hit')` branch when !onEnemy) and 'victory' in the won-fight branch (where nav('win') plays).
*/
(function () {
  'use strict';
  if (window.FemcEqxSfx2) return;

  const NAMES = ['move', 'ok', 'back', 'click', 'hit', 'slash', 'pierce', 'strike', 'weak', 'crit', 'miss', 'guard', 'down', 'hurt',
    'fire', 'ice', 'elec', 'wind', 'light', 'dark', 'almighty', 'heal', 'buff', 'debuff', 'ail', 'cure', 'charge', 'concentrate',
    'onemore', 'thready', 'theurgy', 'summon', 'evoker', 'allout', 'ko', 'shatter', 'dissolve', 'level', 'unlock', 'escape', 'victory'];
  const KNOWN = new Set(NAMES);
  const V = 1;              // bump with the files (cache-busting)
  const LATE_MS = 400;      // a first play later than this is dropped
  const BASE_GAIN = 0.8;    // the built files peak near -3 dBFS; this sits them near the game's other sounds

  const me = document.currentScript && document.currentScript.src;
  const ROOT = me ? me.replace(/battle\/sfx-rec\.js(\?.*)?$/, '') : 'assets/femc/equinox/';

  let ctx = null, master = null, volSrc = null;
  const bufs = new Map();      // name -> AudioBuffer
  const loading = new Map();   // name -> Promise<AudioBuffer | null>
  const live = new Set();      // playing sources (for hush)

  function own(name) {
    const list = Array.isArray(window.FEMC_EQX_SFX_OWN) ? window.FEMC_EQX_SFX_OWN : [];
    for (const e of list) {
      const s = String(e);
      if (s === name) return name + '.mp3';
      if (s.replace(/\.[a-z0-9]+$/i, '') === name && /\.[a-z0-9]+$/i.test(s)) return s;
    }
    return null;
  }
  function builtUrl(name) { return `${ROOT}sfx-rec/${name}.m4a?v=${V}`; }
  function ownUrl(name) { const f = own(name); return f ? `${ROOT}sfx/${f}` : null; }
  function source(name) { return ownUrl(name) || builtUrl(name); }

  function volNow(opts) {
    let v = opts && typeof opts.vol === 'number' ? opts.vol : (typeof volSrc === 'function' ? volSrc() : volSrc);
    if (typeof v !== 'number' || isNaN(v)) v = 100;
    return Math.max(0, Math.min(100, v));
  }
  function build() {
    if (ctx) return ctx;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try { ctx = new C(); master = ctx.createGain(); master.connect(ctx.destination); } catch (e) { ctx = null; return null; }
    return ctx;
  }
  function decode(c, ab) {
    return new Promise((res, rej) => { const p = c.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
  }
  function fetchBuf(c, url) {
    return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(ab => decode(c, ab));
  }
  function load(name) {
    if (bufs.has(name)) return Promise.resolve(bufs.get(name));
    if (loading.has(name)) return loading.get(name);
    const c = build(); if (!c) return Promise.resolve(null);
    const mine = ownUrl(name);
    const p = (mine ? fetchBuf(c, mine).catch(() => fetchBuf(c, builtUrl(name))) : fetchBuf(c, builtUrl(name)))
      .then(b => { bufs.set(name, b); loading.delete(name); return b; })
      .catch(() => { loading.delete(name); return null; });
    loading.set(name, p);
    return p;
  }
  function start(name, v) {
    const c = ctx, b = bufs.get(name); if (!c || !b) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    const now = c.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(1, now);
    const s = c.createBufferSource(), g = c.createGain();
    s.buffer = b; g.gain.value = (v / 100) * BASE_GAIN;
    s.connect(g).connect(master);
    live.add(s); s.onended = () => live.delete(s);
    s.start(now);
  }

  function play(name, opts) {
    if (!KNOWN.has(name)) return false;
    const v = volNow(opts); if (v <= 0) return false;
    const c = build(); if (!c) return false;
    if (c.state === 'suspended') c.resume().catch(() => {});
    if (bufs.has(name)) { start(name, v); return true; }
    const t0 = performance.now();
    load(name).then(b => { if (b && performance.now() - t0 <= LATE_MS) start(name, v); });
    return true;
  }
  function preload(list) {
    const want = (list || NAMES).filter(n => KNOWN.has(n));
    if (!build()) return Promise.resolve([]);
    return Promise.all(want.map(load));
  }
  function hush() {
    if (!ctx) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0, now + 0.05);
    const stopAt = now + 0.06;
    live.forEach(s => { try { s.stop(stopAt); } catch (e) {} });
  }

  window.FemcEqxSfx2 = { play, names: NAMES.slice(), ready: name => bufs.has(name), preload, hush, volume(v) { volSrc = v; }, source, version: V };
})();
