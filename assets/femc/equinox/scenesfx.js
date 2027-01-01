/* Persona 3: Equinox · Scene sounds (Dec 28 2026; Kat: "more sound effects during scenes like footsteps, running, some
   motion, etc.").
   A scene line `{ n | s, t, sfx: '<name>' }` plays a short sound as the line appears; `sfx: ['door-close', 'latch']` plays
   them one after another. Names, files and levels are in equinox/data/sfx.js (`FEMC_SCENE_SFX`): one-shots (door-open,
   knock, cloth, page, latch, coins…) and sequences (`steps-<surface>` four alternating footsteps, `run-<surface>` seven
   faster and a little louder, knock's raps, a shutter's rattle). Sounds: Kenney's CC0 packs, assets/femc/sfx/ (each as .ogg
   and an AAC .m4a; the player takes .ogg when the browser says it can play Vorbis, else .m4a, so Safari gets AAC).
   Subtle: a 0.42 base under each sound's own level, times the game's SFX volume (settings().sfxVol, 0-100). Silent when
   sound effects are off (settings().sfx false) or the old menu badge is muted (localStorage 'kg-femc-sound' === 'off'),
   the same test as core.js `sfx`; and before the first click (browsers keep audio locked until then).
   How it hears the line without touching the shared scene.js: the same way portraits.js and paper.js do (see portraits.js's
   header): scene.js calls G.effect(line) on every live line through ui.js's bridge, which copies FemcGame.effect when ui.js
   loads, so this file loads after core.js and BEFORE game/ui.js and wraps FemcGame.effect; an sfx line carries no effect,
   so the result is unchanged. Replays never call effect, so a Theater replay is silent. Skipping: a sound waits 140 ms and is
   dropped if another line comes first (Skip advances every 50 ms); a new sound line also stops the rest of a sequence still
   playing, and a sequence stops when the scene closes.
   Files are fetched and decoded the first time each is needed (Web Audio buffers, kept for the page).
   The trips (equinox/trips.js) run on their own screen and never go through scene.js, so they ask this file directly:
   window.FemcEqxSfx.play(names, up) / .stop() (at the end of this file; trips.js's "line sounds" has the other half).
   Loads on femc-equinox-game.html after equinox/data/sfx.js, before game/ui.js; returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox'. `?nosfx=1` turns it off. Debug: window.__eqxSfx('door-open') plays one now (ignores
   the 140 ms wait and the click lock, still respects the sound settings; returns a Promise of true when it played);
   window.__eqxSfx.state() says what's loaded; window.__eqxSfx.names() lists the names. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]nosfx=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const G = () => W.FemcGame, KEY = () => W.FEMC_SCENE_SFX || { files: {}, sounds: {} };
  const BASE = 0.75, WAIT = 140; // Dec 31 2026 (Kat: barely noticed any): was 0.42
  let ctx = null, ext = null, pending = null, lastLine = 0, run = 0;
  const buffers = {}, loading = {}, errors = [], lastPick = {};

  function soundOn() {
    try {
      const st = G() && G().settings ? G().settings() : { sfx: true, sfxVol: 100 };
      if (!st.sfx || localStorage.getItem('kg-femc-sound') === 'off') return 0;
      return Math.max(0, Math.min(1, (st.sfxVol ?? 100) / 100));
    } catch (e) { return 0; }
  }
  function audio() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
    const C = W.AudioContext || W.webkitAudioContext; if (!C) return null;
    try { ctx = new C(); } catch (e) { return null; }
    return ctx;
  }
  function format() {
    if (ext) return ext;
    let ogg = '';
    try { ogg = document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"'); } catch (e) {}
    ext = ogg ? 'ogg' : 'm4a';
    return ext;
  }
  function load(stem) {
    if (buffers[stem]) return Promise.resolve(buffers[stem]);
    if (loading[stem]) return loading[stem];
    const c = audio(); if (!c) return Promise.resolve(null);
    const url = `${KEY().dir || 'assets/femc/sfx/'}${stem}.${format()}`;
    loading[stem] = fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(b => new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); if (p && p.then) p.then(ok, no); }))
      .then(buf => { buffers[stem] = buf; return buf; })
      .catch(e => { errors.push(`${stem}: ${e && e.message || e}`); delete loading[stem]; return null; });
    return loading[stem];
  }
  function pick(name, files) {
    if (files.length < 2) return files[0];
    let f; do { f = files[Math.floor(Math.random() * files.length)]; } while (f === lastPick[name]);
    lastPick[name] = f; return f;
  }
  function hit(stem, vol, rate) {
    const c = audio(), buf = buffers[stem]; if (!c || !buf) return 0;
    const gain = c.createGain(), src = c.createBufferSource();
    gain.gain.value = vol * ((KEY().files || {})[stem] || 1);
    src.buffer = buf; src.playbackRate.value = rate;
    src.connect(gain).connect(c.destination); src.start();
    return buf.duration / rate;
  }
  const sceneUp = () => !!document.querySelector('.gs');
  // Play one name; resolves with its length in seconds (0 when nothing played).
  function playName(name, myRun, force, up) {
    const s = (KEY().sounds || {})[name];
    if (!s || !s.files || !s.files.length) return Promise.resolve(0);
    return Promise.all(s.files.map(load)).then(() => new Promise(done => {
      const n = s.seq || 1, gap = s.gap || 0;
      let i = 0, len = 0;
      const step = () => {
        if (myRun !== run || (!force && !(up ? up() : sceneUp()))) return done(len);
        const v = soundOn(); if (!v) return done(len);
        const jitterV = n > 1 ? 0.85 + Math.random() * 0.3 : 1;
        const d = hit(pick(name, s.files), BASE * (s.vol || 1) * v * jitterV, 0.95 + Math.random() * 0.1);
        i++;
        if (i >= n) return done(len + d);
        const wait = Math.max(0.03, gap + (Math.random() * 2 - 1) * (s.jitter || 0));
        len += wait;
        setTimeout(step, wait * 1000);
      };
      step();
    }));
  }
  function play(list, force, up) {
    const myRun = ++run, names = [].concat(list).filter(x => typeof x === 'string');
    if (!soundOn()) return Promise.resolve(false);
    if (!force && navigator.userActivation && !navigator.userActivation.hasBeenActive) return Promise.resolve(false);
    if (!audio()) return Promise.resolve(false);
    let chain = Promise.resolve(0), played = false;
    names.forEach((nm, k) => {
      chain = chain.then(prev => new Promise(r => setTimeout(r, k ? (prev + 0.08) * 1000 : 0)))
        .then(() => myRun === run ? playName(nm, myRun, force, up) : 0)
        .then(len => { if (len > 0) played = true; return len; });
    });
    return chain.then(() => played);
  }

  // Hear scene lines: wrap FemcGame.effect before ui.js copies it into the scene's bridge.
  const g0 = G();
  if (g0 && typeof g0.effect === 'function' && !g0.effect.__eqxSfx) {
    const orig = g0.effect;
    const wrapped = function (line) {
      const r = orig.apply(this, arguments);
      lastLine = performance.now();
      if (pending) { clearTimeout(pending); pending = null; }
      if (!r && line && line.sfx && (line.n !== undefined || line.t !== undefined)) {
        const at = lastLine, want = line.sfx;
        pending = setTimeout(() => { pending = null; if (lastLine === at) play(want); }, WAIT);
      }
      return r;
    };
    wrapped.__eqxSfx = true;
    g0.effect = wrapped;
  }

  // For the trips' own screen (equinox/trips.js, whose lines carry `sfx` too): the same player, sounds and sound settings.
  // play(names, up) → Promise of true when something sounded; `up()` is asked before each hit of a sequence (in place of
  // "is a scene on screen") and ends it when false. stop() ends whatever is still playing out. The caller does its own
  // 140 ms wait.
  W.FemcEqxSfx = { play: (names, up) => play(names, false, up), stop: () => { run++; }, has: name => !!(KEY().sounds || {})[name] };

  const api = (name) => play(name, true);
  api.state = () => ({ format: format(), loaded: Object.keys(buffers), errors: errors.slice(), on: !!soundOn(),
    ctx: ctx ? ctx.state : null, hooked: !!(G() && G().effect && G().effect.__eqxSfx) });
  api.names = () => Object.keys(KEY().sounds || {});
  api.load = (names) => Promise.all([].concat(names || api.names()).flatMap(nm => (((KEY().sounds || {})[nm] || {}).files || []).map(load)))
    .then(() => api.state());
  W.__eqxSfx = api;
})();
