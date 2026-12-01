/* Persona 3: Equinox · The Velvet Door (Dec 1 2026; Kat's pick "A + the blink" of demo 121, mockups/equinox-ideas/velvet-door.html;
   EQUINOX-ART-WIRING 61, art EQUINOX-ART-TODO 61A-E, cut by tools/equinox-velvet.py into assets/femc/equinox/art/velvet/).
   Going into the Velvet Room. The first visit of each in-game day plays the opening over the room:
     the camera pushes in on the door (door-1), it glows, the bone key drops into the keyhole and turns with a tick, the door
     swings in (door-2), the light floods out (door-3), Solar's eyes close against it (blink 0 → 1 → 2), the doors are gone, and
     her eyes open again (2 → 1 → 0) over the Velvet Room with Elizabeth already there. About 5.7 s.
   Later visits that day cut straight in (as before). Remembered in S.eqxVelvetDay (the day number; nothing else is written).
   Skip: a click / tap anywhere, Enter, Space or Escape (window-capture keys, so the room underneath never sees them; Escape
   doesn't close the room). Reduced motion / html.eqx-still: crossfades only (door-1 → door-2 → door-3 → the room, ~2.4 s).
   Sounds only through the game's FemcGame.sfx (so Settings' sound effects switch is respected): femc-hover as the key
   appears, femc-click for the tick, femc-rez as the door swings (one femc-click in the still version).
   The pictures are preloaded once the page is idle; if any fails to load, the opening is skipped silently (the room just
   opens) and the day isn't marked. If they're still loading on the first visit, the layer waits up to 2.5 s in the dark.
   How it hooks: wraps window.FemcGacha.open (what ui.js's Velvet Room activity and trials.js call) and .openVelvet: the real
   room opens at once, underneath, and its return value is passed back unchanged; this layer (.eqv, z 2600) sits on top.
   gacha.js itself is not edited. Loads on femc-equinox-game.html after game/gacha.js (with velvet.css); returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox', so Solstice never runs it. `?novelvet=1` turns it off.
   Debug: window.__eqxVelvet.play({ still }) plays it now over whatever is open; .state(); .forget() makes today's next
   visit play it again. */
(function () {
  'use strict';
  if (window.__eqxVelvet) return;
  if (/[?&]novelvet=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, root = document.documentElement;
  const RM = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RM.matches || root.classList.contains('eqx-still');
  const DIR = 'assets/femc/equinox/art/velvet/', V = '1';
  const FILES = { d1: 'door-1', d2: 'door-2', d3: 'door-3', key: 'key', b0: 'blink-0', b1: 'blink-1', b2: 'blink-2' };
  const src = k => `${DIR}${FILES[k]}.webp?v=${V}`;
  const sfx = n => { try { G() && G().sfx && G().sfx(n); } catch (e) {} };

  /* ── Preload ── */
  let pre = null; // { state: 'pending' | 'ok' | 'fail', done: Promise<boolean> }
  function preload() {
    if (pre) return pre;
    const keys = Object.keys(FILES);
    pre = { state: 'pending', done: null };
    pre.done = Promise.all(keys.map(k => new Promise(ok => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(true)); };
      im.onerror = () => ok(false);
      im.src = src(k);
    }))).then(all => { pre.state = all.every(Boolean) ? 'ok' : 'fail'; return pre.state === 'ok'; });
    return pre;
  }
  const idle = W.requestIdleCallback || (f => setTimeout(f, 1500));
  if (document.readyState === 'complete') idle(() => preload()); else W.addEventListener('load', () => idle(() => preload()), { once: true });

  /* ── The layer ── */
  let cur = null; // the one playing
  function build(calm) {
    const el = document.createElement('div');
    el.className = 'eqv' + (calm ? ' still' : '');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="eqv-cam"><img class="eqv-d d1" alt="" src="${src('d1')}"><img class="eqv-d d2" alt="" src="${src('d2')}"><img class="eqv-d d3" alt="" src="${src('d3')}">`
      + `<i class="eqv-glow"></i><span class="eqv-key"><img alt="" src="${src('key')}"></span></div>`
      + `<div class="eqv-blink"><img class="b0" alt="" src="${src('b0')}"><img class="b1" alt="" src="${src('b1')}"><img class="b2" alt="" src="${src('b2')}"></div>`
      + '<span class="eqv-hint">Skip ›</span>';
    document.body.appendChild(el);
    return el;
  }

  function play(opts) {
    opts = opts || {};
    if (cur) return cur.promise;
    const calm = opts.still != null ? !!opts.still : still();
    const el = build(calm), $ = q => el.querySelector(q), cam = $('.eqv-cam');
    const timers = [];
    let finish;
    const promise = new Promise(r => { finish = r; });
    const me = cur = { el, promise, calm, skipped: false, step: 'wait' };
    const at = (ms, fn) => timers.push(setTimeout(() => { if (cur === me) fn(); }, ms));
    const on = (q, yes) => { const n = $(q); if (n) n.classList.toggle('on', yes !== false); };
    const zoom = (z, t) => { cam.style.setProperty('--zt', t + 'ms'); cam.style.setProperty('--z', z); };
    const blink = i => ['.b0', '.b1', '.b2'].forEach((q, j) => on(q, i === j));
    function end(fast) {
      if (cur !== me) return;
      timers.forEach(clearTimeout);
      W.removeEventListener('keydown', key, true);
      cur = null;
      el.classList.add('out');
      setTimeout(() => el.remove(), fast ? 260 : 300);
      finish({ skipped: me.skipped, played: me.step === 'play' });
    }
    function skip() { if (cur !== me) return; me.skipped = true; end(true); }
    function key(e) {
      if (cur !== me) return;
      e.stopImmediatePropagation(); e.stopPropagation();
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'Spacebar') { e.preventDefault(); skip(); }
    }
    W.addEventListener('keydown', key, true);
    el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); skip(); });

    const p = preload();
    const wait = p.state === 'ok' ? Promise.resolve(true) : Promise.race([p.done, new Promise(r => setTimeout(() => r(false), 2500))]);
    wait.then(ok => {
      if (cur !== me) return;
      if (!ok) { me.step = 'failed'; end(true); return; } // a picture failed (or is far too slow): the room just shows
      me.step = 'play';
      requestAnimationFrame(() => requestAnimationFrame(() => (calm ? runStill : runFull)()));
    });
    function runStill() {
      if (cur !== me) return;
      on('.d1');
      at(700, () => { on('.d2'); sfx('femc-click'); });
      at(1300, () => { on('.d3'); });
      at(1900, () => { el.classList.add('clear'); });
      at(2400, () => end());
    }
    function runFull() {
      if (cur !== me) return;
      // the push in (demo A: the mall scales 1.25 over 1.4 s; here it carries on across the three doors)
      on('.d1'); zoom(1.1, 1400);
      at(700, () => on('.eqv-glow'));
      at(1200, () => { $('.eqv-key').classList.add('in'); sfx('femc-hover'); });
      at(1550, () => { $('.eqv-key').classList.add('turn'); });
      at(1760, () => { sfx('femc-click'); });
      at(2000, () => { on('.d2'); $('.eqv-key').classList.add('gone'); sfx('femc-rez'); zoom(1.22, 1600); });
      at(2800, () => { on('.d3'); on('.eqv-glow', false); zoom(1.3, 1400); });
      // the blink over door-3's light: open, half, closed
      at(3300, () => { blink(0); on('.eqv-blink'); });
      at(3650, () => blink(1));
      at(3850, () => blink(2));
      // eyes shut: the doors go, the Velvet Room is underneath
      at(3950, () => el.classList.add('clear'));
      at(4650, () => blink(1));
      at(4850, () => blink(0));
      at(5250, () => on('.eqv-blink', false));
      at(5700, () => end());
    }
    return promise;
  }

  /* ── The hook ── */
  function today() { const g = G(); return g && g.S ? g.S.day : null; }
  function visit() {
    const g = G(), S = g && g.S, d = today();
    if (!S || d == null || S.eqxVelvetDay === d || cur) return;
    const p = preload();
    if (p.state === 'fail') return; // skip silently; try again next visit (the browser may have the files by then)
    S.eqxVelvetDay = d;
    play().then(r => { if (!r.played && S.eqxVelvetDay === d) delete S.eqxVelvetDay; }); // never shown: try again next visit
  }
  const GA = W.FemcGacha;
  if (GA && typeof GA.open === 'function' && !GA.open.__eqxVelvet) {
    const open0 = GA.open, vel0 = GA.openVelvet;
    const open = function (kind) { const o = open0.apply(this, arguments); if (kind === 'velvet') { try { visit(); } catch (e) {} } return o; };
    open.__eqxVelvet = true;
    GA.open = open;
    if (typeof vel0 === 'function') {
      GA.openVelvet = function () { const o = vel0.apply(this, arguments); try { visit(); } catch (e) {} return o; };
    }
  }

  W.__eqxVelvet = {
    play: o => play(o),
    skip: () => { if (cur) cur.el.click(); },
    state: () => ({ playing: cur ? { step: cur.step, still: cur.calm } : null, preload: pre ? pre.state : 'not started', day: today(),
      seenDay: G() && G().S ? G().S.eqxVelvetDay : undefined, hooked: !!(W.FemcGacha && W.FemcGacha.open && W.FemcGacha.open.__eqxVelvet), still: still() }),
    forget: () => { const g = G(); if (g && g.S) delete g.S.eqxVelvetDay; },
    files: () => Object.keys(FILES).map(src)
  };
})();
