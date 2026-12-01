/* Persona 3: Equinox · The hour ends: the walk home (Dec 1 2026; Kat's pick B "it rinses away" of demo 126,
   mockups/equinox-ideas/hour-ends.html, with the party walking home; P3 Reload's Dark Hour ending as the model).
   Art: EQUINOX-ART-TODO 62 (Kat's eq-walkhome-street / -street-dark / -floor), cut by tools/equinox-walkhome.py into
   equinox/art/walkhome/ + index.js (EQX_WALKHOME). Walkers: the Well's side-on walk sheets (equinox/art/walk/index.js
   EQX_WALK_INDEX, Kat's sizes in equinox/data/walk-place.js EQX_WALK_PLACE), exactly as equinox/battle/walk.js draws them.

   Where: after a night in the Well, game/ui.js shows its results card (`.g-results-ov`, kicker "<date> · Back from the Well");
   its Continue (or Esc, or a click on the backdrop) is what sends the game on to the dorm / the next day (resultsCard's done →
   advance()). This file holds that first close, plays the walk over everything, then presses Continue itself, so the game
   goes on exactly as before underneath. Full moons, story fights and Velvet Trials say something else on the card and are
   left alone. No engine file is touched; nothing is saved.

   The walk (about 4.5 s, demo B's timing): the street frozen in the Dark Hour's red (0.55 s), then a wavy liquid edge washes
   the red off from the left (2.4 s, eased) with a bright rim, a wet red trail and drips running down off it, a small clock's
   minute hand sweeping a full turn with it; when the last red is gone a soft chime (a bone ring and a brief glow) and the
   clock flips 0:00 → 0:01; then "Back at the dorm" and a fade. The red layer is the dark street plus the pavement strip
   tinted red; under it the normal street and the strip as painted. Tonight's party walks the whole time, left to right along
   the pavement, Solar in front: the battle save's party (else the last party picked), only members with a Well walk sheet
   (anyone without one is left out, never a stand-in). If the street art isn't there, nothing plays.
   Skip: click / tap / Enter / Space / Escape. Reduced motion (or html.eqx-still): the red simply fades out over the street,
   the party stands still in the middle; eqx-calm (Reduce flashes): no glow. `?nowalkhome=1` turns it off.
   Loads on femc-equinox-game.html after game/ui.js, equinox/art/walk/index.js, equinox/data/walk-place.js and
   equinox/art/walkhome/index.js; returns at once unless FEMC_GAME_CONFIG.id === 'equinox'.
   Debug: window.__eqxWalkHome.play({ party: ['haechan', 'akihiko'] }) plays it now (party optional: tonight's);
   .state() shows what it would use; .party() the walkers it would draw. */
(function () {
  'use strict';
  if (window.__eqxWalkHome) return;
  if (/[?&]nowalkhome=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, S = () => (G() && G().S) || null;
  const root = document.documentElement;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || root.classList.contains('eqx-still');
  const calm = () => root.classList.contains('eqx-calm');
  const ART = 'assets/femc/equinox/art/walkhome/', WALK = 'assets/femc/equinox/art/walk/';
  const IDX = () => W.EQX_WALKHOME || null, WIDX = () => W.EQX_WALK_INDEX || {}, PLACE = () => W.EQX_WALK_PLACE || {};
  const FROM = 'Back from ' + ((CFG.dungeon && CFG.dungeon.from) || 'the Well');
  const HOLD = 550, DUR = 2400, AFTER = 900, BYE = 900; // demo B: frozen red, the rinse, the chime beat, the closing line
  const SHK = 0.36, SPEED = 1.2, GAP = 0.62, FPS = 8;     // Solar head-to-heel × stage height; walk speed and spacing in her heights

  const css = document.createElement('style');
  css.id = 'eqx-walkhome-css';
  css.textContent = `
.eqw { position: fixed; inset: 0; z-index: 2600; overflow: hidden; cursor: pointer; background: #050102; container-type: size;
  --red: #d7102c; --red2: #ff5a5f; --crim: #8e0b1f; --bone: #f6efe9; --ash: #9a7f7c; --ink: #0a0304; --clot: #3a0710;
  --loud: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; --swing: cubic-bezier(.6, 0, .2, 1);
  animation: eqwIn .35s ease both; }
@keyframes eqwIn { from { opacity: 0; } }
.eqw.out { animation: eqwOut .5s ease forwards; pointer-events: none; }
@keyframes eqwOut { to { opacity: 0; } }
.eqw .lay { position: absolute; inset: 0; }
.eqw .lay > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; }
.eqw .flr { position: absolute; left: 0; right: 0; bottom: 0; height: 22cqh; background-repeat: repeat-x; background-position: 0 0; background-size: auto 100%; }
.eqw .red .flr { filter: brightness(.5) sepia(1) hue-rotate(-50deg) saturate(4); }
.eqw .red::after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, rgba(215, 16, 44, .08), rgba(10, 3, 4, .45)); }
.eqw .red.fade { transition: opacity .7s ease; opacity: 0; }
.eqw canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 5; }
.eqw .edge { position: absolute; inset: 0; z-index: 6; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.eqw .edge .wet { fill: url(#eqw-wetg); }
.eqw .edge .ep { fill: none; stroke: var(--red2); stroke-width: 7px; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 6px rgba(215, 16, 44, .9)); stroke-linejoin: round; }
.eqw .edge .ep2 { fill: none; stroke: var(--bone); stroke-width: 1.6px; vector-effect: non-scaling-stroke; opacity: .75; }
.eqw .drips { position: absolute; inset: 0; z-index: 6; pointer-events: none; overflow: hidden; }
.eqw .drip { position: absolute; width: .7cqh; height: var(--l); margin-left: -.35cqh; border-radius: 0 0 .5cqh .5cqh;
  background: linear-gradient(rgba(215, 16, 44, .2), var(--red) 40%, var(--crim)); animation: eqwDrip var(--d) cubic-bezier(.55, 0, .9, .5) forwards; }
.eqw .drip::after { content: ""; position: absolute; left: -.3cqh; bottom: -.5cqh; width: 1.3cqh; height: 1.3cqh; border-radius: 50%; background: var(--crim); }
@keyframes eqwDrip { 0% { opacity: 0; transform: translateY(0) scaleY(.3); transform-origin: 50% 0; } 15% { opacity: 1; } 100% { opacity: 0; transform: translateY(var(--f)) scaleY(1.2); } }
.eqw .chm { position: absolute; inset: 0; z-index: 7; pointer-events: none; opacity: 0;
  background: radial-gradient(ellipse at 50% 16%, rgba(246, 239, 233, .5), rgba(246, 239, 233, .08) 45%, transparent 70%); }
.eqw .chm.go { animation: eqwChm 1.2s ease-out; }
@keyframes eqwChm { 0% { opacity: 0; } 18% { opacity: 1; } 100% { opacity: 0; } }
.eqw.calm .chm { display: none; }
.eqw .stamp { position: absolute; z-index: 8; left: 50%; top: 5cqh; display: flex; align-items: center; gap: 1.4cqw; padding: 1cqh 2.2cqw 1cqh 1.2cqw;
  transform: translateX(-50%) skewX(-8deg); background: rgba(10, 3, 4, .82); border: .25cqh solid var(--red); box-shadow: .7cqh .7cqh 0 var(--clot); }
.eqw .cf { position: relative; width: 7cqh; height: 7cqh; border-radius: 50%; flex: none; transform: skewX(8deg);
  background: #1a0a0c url(assets/femc/equinox/art/clockface.webp) center / cover; box-shadow: 0 0 0 .4cqh var(--ink), 0 0 0 .7cqh var(--red); }
.eqw .cf::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--red); mix-blend-mode: multiply; opacity: .55; transition: opacity .8s; }
.eqw .stamp.chime .cf::before { opacity: 0; }
.eqw .cf i { position: absolute; left: 50%; bottom: 50%; transform-origin: 50% 100%; background: var(--ink); border-radius: .2cqh; z-index: 1; }
.eqw .cf .hh { width: .7cqh; height: 26%; margin-left: -.35cqh; }
.eqw .cf .mh { width: .45cqh; height: 40%; margin-left: -.225cqh; background: var(--red2); box-shadow: 0 0 .3cqh var(--ink); }
.eqw .cf::after { content: ""; position: absolute; inset: -.7cqh; border-radius: 50%; border: .5cqh solid var(--bone); opacity: 0; }
.eqw .stamp.chime .cf::after { animation: eqwRing 1.1s ease-out forwards; }
@keyframes eqwRing { 0% { opacity: .95; transform: scale(1); } 100% { opacity: 0; transform: scale(3.4); } }
.eqw .tm { display: flex; align-items: baseline; gap: .9cqw; font: italic 900 6cqh/1 var(--loud); color: var(--red2); text-shadow: 0 0 2cqh var(--red); white-space: nowrap; }
.eqw .tm .was, .eqw .tm .arr { display: none; }
.eqw .tm .was { font-size: 3.6cqh; color: var(--ash); text-shadow: none; text-decoration: line-through var(--red) .3cqh; }
.eqw .tm .arr { font-size: 3.4cqh; color: var(--red); text-shadow: none; }
.eqw .stamp.chime .tm .was, .eqw .stamp.chime .tm .arr { display: inline; }
.eqw .stamp.chime .now { color: var(--bone); text-shadow: .4cqh .4cqh 0 var(--clot); animation: eqwTick .45s cubic-bezier(.2, 1.5, .4, 1); }
@keyframes eqwTick { 0% { opacity: 0; transform: translateY(-1.5cqh) scale(1.5); } 100% { opacity: 1; transform: none; } }
.eqw .sum { position: absolute; z-index: 8; left: 3cqw; bottom: 4cqh; padding: 1.4cqh 2cqw; background: rgba(10, 3, 4, .85); border-left: .5cqh solid var(--red);
  color: var(--bone); font: italic 800 2.4cqh/1.4 var(--loud); letter-spacing: .1em; text-transform: uppercase; opacity: 0; transition: opacity .5s; }
.eqw .sum.on { opacity: 1; } .eqw .sum b { color: var(--red2); }
.eqw .skip { position: absolute; z-index: 8; right: 2.4cqw; bottom: 3cqh; font: italic 700 1.7cqh/1 var(--loud); letter-spacing: .2em; color: var(--ash); text-transform: uppercase; opacity: .7; }
.eqw.still .stamp.chime .cf::after, .eqw.still .stamp.chime .now { animation: none; }
.eqw.still .drips { display: none; }
@media (max-width: 720px) { .eqw .tm { font-size: 4.4cqh; } .eqw .cf { width: 5.4cqh; height: 5.4cqh; } .eqw .sum { font-size: 2cqh; } }`;
  document.head.appendChild(css);

  /* ── Who walks ── */
  const sheet = id => { const c = WIDX()[id]; return c && c.walk ? c.walk : null; };
  function place(id) {
    const P = PLACE()[id] || {}, a = P['*'] || {}, b = P.walk || {};
    return { s: (a.s || 1) * (b.s || 1), x: (a.x || 0) + (b.x || 0), y: (a.y || 0) + (b.y || 0), m: (a.m ? 1 : 0) ^ (b.m ? 1 : 0) };
  }
  function tonight() {
    const s = S(); if (!s) return [];
    const b = s.battleSave && Array.isArray(s.battleSave.party) ? s.battleSave.party : null;
    const t = s.tartarus && Array.isArray(s.tartarus.lastParty) ? s.tartarus.lastParty : [];
    return (b || t).filter(x => x && x !== 'solar').slice(0, 3);
  }
  // Solar first (in front), then the others in battle order; only those with a walk sheet; never the follower.
  const walkers = list => ['solar'].concat((list || tonight()).filter(x => x !== 'solar' && x !== 'dread')).filter((x, i, a) => a.indexOf(x) === i && sheet(x));

  /* ── Pictures ── */
  const load = src => new Promise(res => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  const artSrc = (name, key) => `${ART}${name}.webp?v=${(IDX()[key] || {}).v || 1}`;
  const frameSrc = (id, n) => `${WALK}${id}-walk-${n}.webp?v=${sheet(id).v}`;

  /* ── The rinse's edge (demo B): where the liquid edge is (x %) at height y %, for progress k and time t ── */
  const xOf = (y, k, t) => k * 145 - 25 + 4.5 * Math.sin(y * 0.09 + t * 0.005) + 2.2 * Math.sin(y * 0.27 - t * 0.009) - (y - 50) * 0.14;

  let cur = null; // the walk playing now

  function play(opts) {
    opts = opts || {};
    if (cur) return cur.promise;
    const I = IDX();
    if (!I || !I.street || !I.dark) { if (opts.done) opts.done(); return Promise.resolve(false); }
    const who = walkers(opts.party), rm = still(), hold = rm ? 300 : HOLD, dur = rm ? 700 : DUR, after = rm ? 500 : AFTER;
    let finish;
    const promise = new Promise(r => { finish = r; });
    const el = document.createElement('div');
    el.className = 'eqw' + (rm ? ' still' : '') + (calm() ? ' calm' : '');
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'The Dark Hour ends. The party walks home.');
    const flr = I.floor ? `<i class="flr" style="background-image:url('${artSrc('eq-walkhome-floor', 'floor')}')"></i>` : '';
    el.innerHTML = `<div class="lay norm"><img alt="" src="${artSrc('eq-walkhome-street', 'street')}">${flr}</div>
      <div class="lay red"><img alt="" src="${artSrc('eq-walkhome-street-dark', 'dark')}">${flr}</div>
      <svg class="edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="eqw-wetg" x1="0" x2="1"><stop offset="0" stop-color="#d7102c" stop-opacity="0"/><stop offset="1" stop-color="#d7102c" stop-opacity=".42"/></linearGradient></defs><path class="wet"/><path class="ep"/><path class="ep2"/></svg>
      <div class="drips"></div><canvas></canvas><i class="chm"></i>
      <div class="stamp"><span class="cf"><i class="hh"></i><i class="mh"></i></span><span class="tm"><span class="was">0:00</span><span class="arr">→</span><span class="now">0:00</span></span></div>
      <div class="sum">Back at the dorm <b>0:01</b></div><span class="skip">Click to skip</span>`;
    const q = s => el.querySelector(s), red = q('.red'), cv = q('canvas'), cx = cv.getContext('2d'), drips = q('.drips'), stamp = q('.stamp'), mh = q('.mh');
    const paths = [q('.ep'), q('.ep2')], wet = q('.wet');
    const st = { el, who, t0: 0, chimed: false, ended: false, raf: 0, frames: {}, promise };
    cur = st;

    function edge(k, t) {
      const e = [];
      for (let y = -4; y <= 104; y += 4) e.push([xOf(y, k, t), y]);
      red.style.clipPath = 'polygon(' + e.map(p => p[0].toFixed(2) + '% ' + p[1] + '%').join(',') + ', 200% 104%, 200% -4%)';
      const d = 'M' + e.map(p => p[0].toFixed(2) + ' ' + p[1]).join(' L');
      paths.forEach(p => p.setAttribute('d', d));
      wet.setAttribute('d', d + ' L' + e.slice().reverse().map(p => (p[0] - 9).toFixed(2) + ' ' + p[1]).join(' L') + ' Z');
      if (k > 0 && k < 1 && Math.random() < 0.45) { // a drip runs down off the edge
        const y = Math.random() * 82, x = xOf(y, k, t) - 0.6, dr = document.createElement('i');
        dr.className = 'drip';
        dr.style.cssText = `left:${x}%;top:${y}%;--l:${(2 + Math.random() * 5).toFixed(1)}cqh;--f:${(6 + Math.random() * 14).toFixed(1)}cqh;--d:${(0.8 + Math.random() * 0.7).toFixed(2)}s`;
        drips.appendChild(dr); setTimeout(() => dr.remove(), 1600);
      }
    }
    function chime() {
      st.chimed = true;
      red.style.clipPath = 'inset(100%)'; paths.concat(wet).forEach(p => p.setAttribute('d', ''));
      stamp.classList.add('chime'); q('.now').textContent = '0:01'; q('.chm').classList.add('go');
    }
    // The party on the canvas: each at their own size (walk.js's rule), feet on the pavement's walking line, a soft shadow.
    function draw(t) {
      const r = Math.min(2, W.devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight;
      if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, w, h);
      const SH = Math.min(h * SHK, w * 0.3), F = I.floor, fh = h * 0.22, gy = F ? h - fh + fh * (F.walk / F.h) : h * 0.86;
      const secs = rm ? 0 : Math.max(0, t - st.t0) / 1000, lead = rm ? w * 0.5 + (st.who.length - 1) * GAP * SH / 2 : w * 0.22 + secs * SPEED * SH;
      st.who.forEach((id, i) => {
        const sh = sheet(id), pl = place(id), imgs = st.frames[id]; if (!imgs) return;
        const n = rm ? 0 : Math.floor(secs * FPS + i * 2) % sh.n, im = imgs[n] || imgs[0]; if (!im) return;
        const k = SH * (WIDX()[id].s || 1) * pl.s / sh.fig, nud = SH / 0.38 / 100; // Kat's nudges: % of a stage where Solar is 38 tall
        const x = lead - i * GAP * SH, y = gy + pl.y * nud;
        cx.save();
        cx.fillStyle = 'rgba(0,0,0,.45)'; cx.beginPath(); cx.ellipse(x, y, SH * 0.2, SH * 0.035, 0, 0, Math.PI * 2); cx.fill();
        cx.translate(x + pl.x * nud, y);
        if (pl.m) cx.scale(-1, 1);
        cx.drawImage(im, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
        cx.restore();
      });
    }
    function step(t) {
      if (st.ended) return;
      if (!st.t0) st.t0 = t;
      const e = t - st.t0, k = Math.max(0, Math.min(1, (e - hold) / dur));
      if (!rm) edge(k * k * (3 - 2 * k), t); // eased: slow start, a rush through the middle, settling off the right edge
      mh.style.transform = `rotate(${k * 360}deg)`;
      if (k >= 1 && !st.chimed) chime();
      if (st.chimed && e > hold + dur + after) q('.sum').classList.add('on');
      if (e > hold + dur + after + BYE) return end();
      draw(t);
      st.raf = requestAnimationFrame(step);
    }
    function end() {
      if (st.ended) return;
      st.ended = true; cancelAnimationFrame(st.raf);
      W.removeEventListener('keydown', key, true);
      el.classList.add('out');
      if (opts.done) opts.done();      // the game goes on underneath while the street fades
      setTimeout(() => { el.remove(); if (cur === st) cur = null; finish(true); }, 520);
    }
    function key(e) {
      if (!['Enter', ' ', 'Escape', 'Spacebar'].includes(e.key)) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (!e.repeat) end();
    }
    st.skip = end;
    el.addEventListener('click', e => { e.stopPropagation(); end(); });
    W.addEventListener('keydown', key, true);
    document.body.appendChild(el);
    // Frames first (a short wait at most), then go; the street is already up under the red.
    const waits = who.map(id => Promise.all(Array.from({ length: sheet(id).n }, (_, n) => load(frameSrc(id, n)))).then(a => { st.frames[id] = a; }));
    const timeout = new Promise(r => setTimeout(r, 1500));
    Promise.race([Promise.all(waits.concat([load(artSrc('eq-walkhome-street-dark', 'dark'))])), timeout]).then(() => {
      if (st.ended) return;
      if (rm) setTimeout(() => { if (!st.ended) red.classList.add('fade'); }, hold);
      st.raf = requestAnimationFrame(step);
    });
    return promise;
  }

  /* ── The hook: the first close of a Well results card plays the walk, then closes it for real ── */
  function isWellCard(ov) {
    const k = ov.querySelector('.g-results .g-kicker');
    return !!(k && k.textContent.indexOf(FROM) >= 0);
  }
  function holdCard(ov) {
    if (ov.dataset.eqxWalk) return;
    ov.dataset.eqxWalk = 'wait';
    const go = () => {
      if (ov.dataset.eqxWalk !== 'wait') return;
      ov.dataset.eqxWalk = 'on';
      play({ done: () => { ov.dataset.eqxWalk = 'done'; const b = ov.querySelector('[data-close]'); if (b) b.click(); else ov.remove(); } });
    };
    ov.addEventListener('click', e => {
      if (ov.dataset.eqxWalk === 'done') return;
      if (e.target === ov || (e.target.closest && e.target.closest('[data-close]'))) { e.preventDefault(); e.stopImmediatePropagation(); go(); }
    }, true);
  }
  // ui.js's overlay closes on Escape from a document capture listener; this one (window, capture) runs first.
  W.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || cur) return;
    const ovs = document.querySelectorAll('.g-overlay'), top = ovs[ovs.length - 1];
    if (top && top.dataset.eqxWalk === 'wait' && !top.classList.contains('out')) { e.preventDefault(); e.stopImmediatePropagation(); top.querySelector('[data-close]').click(); }
  }, true);
  const look = n => { if (n.nodeType === 1 && n.classList.contains('g-results-ov') && isWellCard(n)) holdCard(n); };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(look))).observe(document.body, { childList: true });
  document.querySelectorAll('.g-results-ov').forEach(look);

  W.__eqxWalkHome = {
    play: o => play(Object.assign({}, o || {})),
    skip: () => cur && cur.skip(),
    party: list => walkers(list),
    state: () => ({ art: IDX(), tonight: tonight(), walkers: walkers(), playing: !!cur, still: still(), calm: calm() })
  };
})();
