/* Persona 3: Equinox · the cut into a fight (demo 117, take G "Pounce in panels" = D + E, Kat's pick Dec 19 2026; the demo is
   mockups/equinox-ideas/encounter.html, its Gk take). femc-battle.html writes this file (and encounter.css) in only inside an
   Equinox game; a no-op unless FEMC_GAME_CONFIG.id is 'equinox' and EQX_REVAMP / EQX_WALK_INDEX are there.

   window.FemcEqxEncounter.play(o) → Promise | null, called by gothic.js's 'intro' hook (battle.js intro(), an ordinary fight:
   not a boss, the Reaper or an epilogue stage) in place of the turn-change slash and Fight!. It builds the scene over the
   battle screen (o.host = the battle root) on the fight's own backdrop (o.floor.bg) with the first Shadow of the group
   (its battle poses, FEMC_SHADOW_ART; its Well wander sheet for the field walk when walk/index.js has one) and Solar (her
   walk sheets and her revamp battle frames), plays it, and at the end a black-and-red band whips across: the battle screen
   is behind it. null (nothing to draw with) → gothic.js keeps the old intro.

   Which version plays (how the fight started), set by walk.js just before the room opens (window.__eqxEnc { kind, at }, read
   once, only if under 20 s old):
     first  (default: Solar walked into the room, or any fight not started from the walk): she sneaks up, her eyes in a panel,
            her boots in a second, the leap breaks out of the panels, the slash freezes the frame red, "First strike!".
     even   (a Worn caught her face on): the stare-down in two panels with the clock hand between, both charge, "Clash!".
     amb    (a Worn caught her from behind, the CAUGHT FROM BEHIND banner): the dark rises behind her, a mask in a panel, she
            turns too late in a second, it comes through at the camera, the lens cracks and bleeds, "Taken by surprise!".
   It is only the look of the cut: who acts first is unchanged (the game has no first-strike rule), so the small line under
   each word says how it started, not who moves first.
   Settings: battle speed divides every beat (and the CSS slams); reduced motion: one held frame of the hit and the word, then
   a fade (still()); Performance: no afterimages or drop shadows; Reduce flashes: no flashes; screen shake off: no shake.
   ~3-3.6 s at 1x. Debug: window.__eqxEncounter.play(kind) plays it over the battle (or the page); .state(). */
(function () {
  'use strict';
  const W = window;
  let cfg = null;
  try { cfg = W.parent !== W ? W.parent.FEMC_GAME_CONFIG : W.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg) cfg = W.FEMC_GAME_CONFIG;
  const R = W.EQX_REVAMP;
  if (!cfg || cfg.id !== 'equinox' || !R || !R.fighters || W.FemcEqxEncounter) return;
  const WI = () => W.EQX_WALK_INDEX || {};
  const A = 'assets/femc/', RV = A + 'equinox/battle/art/revamp/', WK = A + 'equinox/art/walk/', SH = A + 'battle/art/shadows/';
  const FV = '?v=' + (R.v || 1);
  const rv = p => RV + p + FV;
  const AL = w => { const a = (W.EQX_LOOK_ALIAS || W.EQX_ART_ALIAS || {})[w]; return a && R.fighters[a] ? a : w; }; // looks.js: a worn look
  const DRAWN = { solar: 'left', haechan: 'right', jungwon: 'right', minji: 'right', yukari: 'right', aigis: 'right' };
  const E = { lin: k => k, out: k => 1 - Math.pow(1 - k, 3), in: k => k * k * k,
    io: k => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    back: k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); } };
  const ACTS = { ready: ['attack', 0], windup: ['attack', 1], lunge: ['attack', 2], strike: ['attack', 3], follow: ['attack', 4],
    brace: ['commands', 1], hit: ['hurt', 1], low: ['hurt', 2], kneel: ['hurt', 3], dash: ['moves', 0], dodge: ['moves', 1] };

  // ── one clock for every wait, tween and loop (frames drive it); a hit-stop holds the tweens already running ──
  const STOP = { stop: 1 };
  let tok = 0, paused = false, pausedAt = 0, clock = 0, jobs = [], pumpLast = null, pumping = false, SLOW = 1;
  let NX = null, S = null, Wd = 0, Ht = 0, TALL = false, OPT = {};
  const after = (ms, fn) => { jobs.push({ at: clock + ms, fn }); };
  function advance(dt) { clock += dt; const due = [], keep = []; jobs.forEach(j => (j.at <= clock ? due : keep).push(j)); jobs = keep; due.forEach(j => { try { j.fn(); } catch (e) {} }); }
  function pump(t) { if (!pumping) { pumpLast = null; return; } if (pumpLast != null) advance(Math.min(t - pumpLast, 50)); pumpLast = t; requestAnimationFrame(pump); }
  const wait = ms => { const my = tok; return new Promise((ok, no) => { after(ms * SLOW, () => (my === tok ? ok() : no(STOP))); }); };
  function tween(ms, fn, ease) {
    const my = tok, born = clock; let acc = 0, last = clock; ease = ease || E.lin;
    return new Promise((ok, no) => {
      function f() {
        if (my !== tok) { no(STOP); return; }
        if (!(paused && born < pausedAt)) acc += clock - last; last = clock;
        const k = ms <= 0 ? 1 : Math.min(1, acc / (ms * SLOW)); fn(ease(k), k);
        if (k < 1) after(0, f); else ok();
      }
      f();
    });
  }
  function loop(fn, ms) { const my = tok, id = { on: true }; (function tick() { after(ms * SLOW, () => { if (my !== tok || !id.on) return; if (!paused) fn(); tick(); }); })(); return id; }
  const unloop = id => { if (id) id.on = false; };
  async function hitstop(ms) { paused = true; pausedAt = clock; try { await wait(ms); } finally { paused = false; } }
  const quiet = p => p.catch(() => {});

  // ── building blocks ──
  function mk(tag, cls, parent, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function pic(cls, parent, src) { const i = mk('img', cls, parent); i.alt = ''; i.src = src; return i; }
  function Actor(parent, x, y) {
    const a = { x, y, s: 1, r: 0, o: 1, el: mk('div', 'nx-act', parent) };
    a.set = p => { Object.assign(a, p); a.el.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px) rotate(' + a.r + 'deg) scale(' + a.s + ')'; a.el.style.opacity = a.o; return a; };
    a.to = (p, ms, ease, arc) => {
      const f = { x: a.x, y: a.y, s: a.s, r: a.r, o: a.o };
      return tween(ms, k => { const q = {}; for (const key in p) q[key] = f[key] + (p[key] - f[key]) * k; if (arc) q.y = (p.y != null ? q.y : f.y) - arc * 4 * k * (1 - k); a.set(q); }, ease);
    };
    a.cls = c => { a.el.className = 'nx-act ' + (c || ''); return a; };
    a.gone = () => { a.el.remove(); };
    return a.set({});
  }
  // a side-on walk sprite (walk/index.js: ground line gy, torso centre ax, head-to-heel fig)
  function walker(parent, id, x, y, h) {
    const a = Actor(parent, x, y), img = mk('img', '', a.el); let iv = null; img.alt = '';
    a.kind = (kind, ms, once) => {
      const d = WI()[id] && WI()[id][kind]; if (!d) return a;
      const sc = h / d.fig, v = d.v ? '?v=' + d.v : ''; let n = 0;
      img.style.height = d.h * sc + 'px'; img.style.left = -d.ax * sc + 'px'; img.style.top = -d.gy * sc + 'px';
      if (iv) unloop(iv); iv = null; img.src = WK + id + '-' + kind + '-0.webp' + v;
      if (ms) iv = loop(() => { n = once ? Math.min(n + 1, d.n - 1) : (n + 1) % d.n; img.src = WK + id + '-' + kind + '-' + n + '.webp' + v; }, ms);
      return a;
    };
    a.halt = () => { if (iv) unloop(iv); iv = null; return a; };
    return a;
  }
  // a revamp battle fighter (its manifest lines every sheet up on one ground and centre line): box height = head-to-heel
  function fighter(parent, x, y, h, face) {
    const a = Actor(parent, x, y), box = mk('div', 'nx-fbox', a.el), who = AL('solar'), d = R.fighters[who];
    box.style.height = h + 'px';
    const im = mk('img', '', box); im.alt = '';
    const cw = d.canvas[0], ch = d.canvas[1], p = (d.cx / cw * 100).toFixed(2);
    im.style.cssText = 'position:absolute;left:50%;width:auto;height:' + (ch / d.fig * 100).toFixed(2) + '%;bottom:' + (-(ch - d.baseline) / d.fig * 100).toFixed(2) + '%;transform-origin:' + p + '% 50%';
    let dir = face || 'right';
    const flip = () => { const m = (DRAWN.solar || 'left') !== dir; im.style.transform = 'translateX(-' + p + '%)' + (m ? ' scaleX(-1)' : ''); };
    const show = (s, k) => { if (!d.sheets[s]) { s = 'idle'; k = 0; } im.src = RV + 'fighters/' + who + '/' + s + '-' + k + '.webp' + FV; };
    a.act = n => { const q = ACTS[n] || ['idle', 0]; show(q[0], q[1]); return a; };
    a.face = x2 => { dir = x2; flip(); return a; };
    flip(); show('idle', 0);
    return a;
  }
  // the Shadow's battle poses (0 idle, 1 wind-up, 2 attack, 3 cast, 4 hurt, 5 down)
  function shadow(parent, x, y, h) {
    const a = Actor(parent, x, y), img = mk('img', 'nx-sh', a.el); img.alt = ''; img.style.height = h + 'px';
    a.img = img; a.pose = n => { img.src = S.foe.pose(n); return a; };
    return a.pose(0);
  }
  // afterimages: copies of the actor left behind as it moves, red and fading
  function trail(a, parent, every) {
    if (OPT.perf) return null;
    return loop(() => {
      const g = a.el.cloneNode(true); g.className = 'nx-act nx-ghost'; parent.insertBefore(g, a.el); g.style.opacity = .55;
      tween(260, k => { g.style.opacity = .55 * (1 - k); }).then(() => g.remove(), () => g.remove());
    }, every || 40);
  }
  function shake(el, amp, ms) {
    if (OPT.reduced || OPT.noShake) return; const t0 = clock, my = tok;
    (function f() { if (my !== tok) { el.style.translate = ''; return; } const k = (clock - t0) / (ms * SLOW); if (k >= 1) { el.style.translate = ''; return; }
      const d = amp * (1 - k) * (1 - k); el.style.translate = ((Math.random() * 2 - 1) * d).toFixed(1) + 'px ' + ((Math.random() * 2 - 1) * d * .7).toFixed(1) + 'px'; after(0, f); })();
  }
  function flash(color, peak, ms) {
    if (OPT.reduced || OPT.calm) return; const f = mk('i', 'nx-flash', NX); f.style.background = color || 'var(--bone)';
    tween(ms || 220, k => { f.style.opacity = (peak || .9) * (1 - k); }, E.out).then(() => f.remove(), () => f.remove());
  }
  function zoom(cam, s, ox, oy, ms, ease) {
    const f = cam._s || 1; cam.style.transformOrigin = (ox * 100) + '% ' + (oy * 100) + '%';
    return tween(ms, k => { cam._s = f + (s - f) * k; cam.style.transform = 'scale(' + cam._s + ')'; }, ease || E.out);
  }
  // a hit spark sheet (fx/hit-n, its anchor on the point) played once
  function fxAt(parent, name, x, y, h, ms) {
    const d = R.fx && R.fx[name]; if (!d || !d.size) return;
    const ax = d.c ? d.c[0] : .5, ay = d.c ? d.c[1] : .5, im = mk('img', '', parent); im.alt = '';
    im.style.cssText = 'position:absolute;pointer-events:none;width:auto;left:' + x + 'px;top:' + y + 'px;height:' + h + 'px;transform:translate(' + (-ax * 100).toFixed(1) + '%,' + (-ay * 100).toFixed(1) + '%);z-index:12';
    let n = 0; loop(() => { if (n >= (d.n || 6)) { im.remove(); return; } im.src = rv('fx/' + name + '-' + n++ + '.webp'); }, ms || 60);
    im.src = rv('fx/' + name + '-0.webp');
  }
  // a blood stain (fx/ink-n) that splats in at (x, y)
  function ink(parent, n, x, y, h, rot, z) {
    if (!(R.fx && R.fx.ink) || OPT.perf) return mk('i', '', null);
    const i = pic('nx-lens', parent, rv('fx/ink-' + (n % (R.fx.ink.n || 6)) + '.webp')); i.style.height = h + 'px'; i.style.left = x + 'px'; i.style.top = y + 'px'; i.style.zIndex = z || 11;
    i.style.transform = 'translate(-50%,-50%) rotate(' + (rot || 0) + 'deg) scale(.2)';
    quiet(tween(140, k => { i.style.transform = 'translate(-50%,-50%) rotate(' + (rot || 0) + 'deg) scale(' + (.2 + .8 * k) + ')'; }, E.back));
    return i;
  }
  // the cut-out letters
  function ransom(parent, lines, mode, sub, low) {
    const box = mk('div', 'nx-word ' + mode + (low === true ? ' low' : ''), parent);
    if (low && low !== true) { box.style.left = low[0] + '%'; box.style.top = low[1] + '%'; }
    const longest = Math.max(...lines.map(l => l.length));
    const fs = Math.min(Ht * (TALL ? .085 : .125), Wd * .86 / (longest * .78));
    box.style.setProperty('--fs', fs.toFixed(1) + 'px');
    const pal = mode === 'first' ? ['b', 'k', 'b', 'r', 'o', 'b', 'k'] : mode === 'amb' ? ['r', 'k', 'r', 'b', 'k', 'r', 'o'] : ['k', 'b', 'r', 'k', 'o', 'b', 'k'];
    let i = 0;
    lines.forEach(ln => {
      const row = mk('div', 'nx-row', box);
      ln.split('').forEach(ch => {
        if (ch === ' ') { mk('i', 'sp', row); return; }
        const s = mk('i', pal[(i * 5 + 2) % pal.length], row); s.textContent = ch;
        s.style.setProperty('--r', (((i * 37) % 19) - 9) + 'deg'); s.style.setProperty('--z', (.84 + ((i * 13) % 7) / 18).toFixed(2)); s.style.setProperty('--d', (i * 26 / (1 / SLOW)).toFixed(0) + 'ms'); i++;
      });
    });
    if (sub) { const sb = mk('div', 'nx-row', box); mk('span', 'nx-sub', sb).textContent = sub; }
    return box;
  }
  // the words; the small line says how it started (no first-strike rule in the game, so never who moves first)
  const WORD = { first: [['First', 'strike!'], 'You found it first'], even: [['Clash!'], 'Face to face'], amb: [['Taken by', 'surprise!'], 'From behind'] };
  const word = (parent, mode, low) => { const w = WORD[mode]; return ransom(parent, w[0], mode, w[1], low); };

  function stage(bg) {
    NX.innerHTML = '';
    const cam = mk('div', 'nx-cam', NX); cam._s = 1;
    const bgi = bg ? pic('nx-bg', cam, bg) : null;
    const frz = mk('i', 'nx-frz', cam), dark = mk('i', 'nx-dark', cam);
    const focus = mk('i', 'nx-focus', NX), streak = mk('i', 'nx-streak', NX);
    return { cam, bgi, frz, focus, streak, dark, g: Ht * (TALL ? .8 : .9), fh: TALL ? Wd * .7 : Ht * .52 };
  }
  function freeze(on, amb) { S.frz.className = 'nx-frz' + (amb ? ' amb' : ''); NX.classList.toggle('frz', !!on); }
  function lines(f, s) { S.focus.classList.toggle('on', !!f); S.streak.classList.toggle('on', !!s); }
  // the fight is behind the stage: drop everything but the band and flashes
  function uncover() {
    NX.classList.remove('frz'); NX.classList.add('fought');
    [...NX.children].forEach(c => { if (!/nx-whip|nx-flash/.test(c.className)) c.remove(); });
  }
  // the whip into the fight: a black-and-red band tears across, the battle is behind it
  async function whip(mode) {
    const band = mk('div', 'nx-whip' + (mode === 'amb' ? ' amb' : ''), NX);
    if (R.allout && R.allout.slash) pic('', band, rv('allout/slash.webp'));
    const set = v => { band.style.transform = 'translateX(' + v + '%) skewX(-18deg)'; };
    set(-150);
    sfx('escape');
    await tween(mode === 'amb' ? 160 : 210, k => set(-150 + 150 * k), E.in);
    uncover();
    await tween(mode === 'amb' ? 220 : 280, k => set(150 * k), E.out);
    band.remove();
  }
  // a drawn shard of the Shadow's mask (bone, red smile, a crack) that the slash knocks loose
  function shard(parent, x, y, h) {
    const a = Actor(parent, x, y);
    a.el.innerHTML = '<svg viewBox="0 0 60 70" style="position:absolute;left:' + (-h * .43) + 'px;top:' + (-h * .5) + 'px;height:' + h + 'px;overflow:visible">'
      + '<path d="M30 2 C50 4 58 24 55 42 C52 60 40 68 30 68 L34 40 L26 30 Z" fill="#f6efe9" stroke="#0a0304" stroke-width="2.5"/>'
      + '<path d="M38 26 q6 -4 11 0" fill="none" stroke="#0a0304" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M36 50 q8 4 14 -4" fill="none" stroke="#d7102c" stroke-width="3" stroke-linecap="round"/><path d="M34 40 L26 30" stroke="#d7102c" stroke-width="1.5"/></svg>';
    a.el.style.zIndex = 13;
    a.fly = (dx, dy, ms) => quiet(a.to({ x: x + dx, y: y + dy + Ht * .9, r: 540 }, ms, E.in, -dy)).then(() => a.el.remove());
    return a;
  }
  function sparks(parent, x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Actor(parent, x, y), ang = (i / n) * Math.PI * 2 + Math.random() * .4, d = Ht * (.2 + Math.random() * .25);
      a.el.innerHTML = '<i style="position:absolute;left:-1.4cqh;top:-.25cqh;width:2.8cqh;height:.5cqh;background:' + (i % 3 ? 'var(--bone)' : 'var(--red)') + ';transform:rotate(' + (ang * 57.3) + 'deg)"></i>';
      a.el.style.zIndex = 12;
      quiet(a.to({ x: x + Math.cos(ang) * d, y: y + Math.sin(ang) * d, o: 0 }, 420, E.out)).then(() => a.el.remove());
    }
  }
  // cracks across the lens from a point
  function cracks(parent, cx, cy) {
    let svg = '<svg class="nx-svg" viewBox="0 0 ' + Wd + ' ' + Ht + '">', paths = '';
    for (let i = 0; i < 11; i++) {
      let ang = i / 11 * Math.PI * 2 + (i % 3) * .2, x = cx, y = cy, d = 'M' + cx + ' ' + cy;
      for (let j = 0; j < 5; j++) { const len = Math.max(Wd, Ht) * (.06 + (j * .05)); ang += (j % 2 ? .25 : -.2); x += Math.cos(ang) * len; y += Math.sin(ang) * len; d += ' L' + x.toFixed(0) + ' ' + y.toFixed(0); }
      paths += '<path d="' + d + '"/>';
    }
    let ring = '';
    for (let r = 1; r <= 2; r++) { const pts = []; for (let k = 0; k < 9; k++) { const a2 = k / 9 * Math.PI * 2, rr = Ht * .07 * r * (1 + (k % 2) * .25); pts.push((cx + Math.cos(a2) * rr).toFixed(0) + ',' + (cy + Math.sin(a2) * rr).toFixed(0)); } ring += '<polygon points="' + pts.join(' ') + '"/>'; }
    svg += '<g fill="none" stroke="#0a0304" stroke-width="5">' + paths + ring + '</g><g fill="none" stroke="#f6efe9" stroke-width="1.6">' + paths + ring + '</g></svg>';
    mk('div', 'nx-svgw', parent, svg);
    if (R.allout && R.allout.glass) { const gl = pic('nx-lens', parent, rv('allout/glass-2.webp')); gl.style.height = Ht * .6 + 'px'; gl.style.left = cx + 'px'; gl.style.top = cy + 'px'; gl.style.transform = 'translate(-50%,-50%)'; gl.style.zIndex = 19; }
  }
  // comic panels: slanted, slam in, shatter away
  function panel(poly, z, cls) { const p = mk('div', 'nx-pan', NX); p.style.clipPath = 'polygon(' + poly + ')'; p.style.zIndex = z || 7; p.inn = mk('div', 'nx-in ' + (cls || ''), p); return p; }
  function slamIn(p, dx, dy, ms) {
    const set = k => { p.style.transform = 'translate(' + dx * (1 - k) + 'px,' + dy * (1 - k) + 'px) scale(' + (1.08 - .08 * k) + ')'; p.style.opacity = Math.min(1, k * 3); };
    set(0); return tween(ms || 150, set, E.out);
  }
  function shatterOut(ps) {
    return Promise.all(ps.map((p, i) => {
      const dx = (i % 2 ? 1 : -1) * Wd * (.3 + i * .1), dy = (i - 1) * Ht * .25 - Ht * .1, r = (i % 2 ? 1 : -1) * (14 + i * 6);
      return wait(i * 50).then(() => tween(360, k => { p.style.transform = 'translate(' + dx * k + 'px,' + (dy * k + Ht * .5 * k * k) + 'px) rotate(' + r * k + 'deg)'; p.style.opacity = 1 - k * k; }, E.in));
    }));
  }
  function gutters(on) { const g = NX.querySelector('.nx-gut') || mk('i', 'nx-gut', NX); g.style.opacity = on ? 1 : 0; return g; }
  const eyesSrc = () => { const w = AL('solar'); return R.onemore && R.onemore[w] ? rv('onemore/' + w + '.webp') : R.onemore && R.onemore.solar ? rv('onemore/solar.webp') : null; };
  // the Shadow on the field: its Well wander sheet when there is one, else its idle pose sliding
  function field(parent, x, y, h, ms) {
    if (S.foe.wander) return walker(parent, S.foe.wander, x, y, h * .74 / .86).kind('wander', ms);
    const a = shadow(parent, x, y, h * 1.02); a.kind = () => a; a.halt = () => a; return a;
  }
  function sfx(k) { try { OPT.sfx && OPT.sfx(k); } catch (e) {} }

  /* ─── take G: D's pounce through E's comic panels ─── */
  const G = {
    first: async function () {
      const c = S.cam, g = S.g, fh = S.fh;
      const sol = walker(c, 'solar', Wd * .06, g, fh * .86).kind('sneak', 120);
      const sh = field(c, Wd * .74, g, fh, 170);
      quiet(sh.to({ x: Wd * .7 }, 1500, E.io));
      await sol.to({ x: Wd * .22 }, 700, E.lin);
      sol.halt();                                                     // no gutters: the scene stays live under the panels
      // panel 1: her eyes, a glint crosses them
      const p1 = panel(TALL ? '0 0, 100% 0, 100% 22%, 0 28%' : '0 0, 55% 0, 49% 40%, 0 45%', 7, 'nx-tone');
      const es = eyesSrc();
      if (es) { const ey = pic('nx-eyes', p1.inn, es); ey.style.width = (TALL ? Wd * 1.5 : Wd * .76) + 'px'; ey.style.top = (TALL ? Ht * .01 : Ht * .06) + 'px'; quiet(tween(1400, k => { ey.style.left = (-Wd * .12 - k * Wd * .05) + 'px'; })); }
      await slamIn(p1, -Wd * .3, 0, 150);
      const gl = mk('i', 'nx-glint', p1.inn); gl.style.top = (TALL ? Ht * .12 : Ht * .24) + 'px';
      quiet(tween(240, k => { gl.style.left = (Wd * .05 + k * Wd * .3) + 'px'; gl.style.width = Wd * .18 * Math.sin(k * Math.PI) + 'px'; }));
      await wait(280);
      // panel 2: her boots push off, speed lines
      const p2 = panel(TALL ? '0 29%, 100% 23%, 100% 46%, 0 51%' : '57% 0, 100% 0, 100% 36%, 51% 42%', 8, 'nx-tone k');
      mk('i', 'nx-streak on', p2.inn).style.zIndex = 0;
      const dx = fighter(p2.inn, Wd * (TALL ? .1 : .56), TALL ? Ht * .45 : Ht * .36, TALL ? Ht * .18 : Ht * .3, 'right').act('dash'); dx.set({ s: 1.1 });
      await slamIn(p2, Wd * .3, 0, 140);
      const dt = trail(dx, p2.inn, 36);
      // under the panels: she drops into the wind-up
      sol.gone(); const fx = fighter(c, Wd * .22, g, fh, 'right').act('windup');
      await dx.to({ x: Wd * 1.06 }, 260, E.in); unloop(dt);
      // the leap breaks out of the panels
      quiet(shatterOut([p1, p2]));
      fx.act('dodge'); lines(false, true); quiet(zoom(c, 1.1, .4, .72, 200)); const tr = trail(fx, c, 34);
      const leap = fx.to({ x: Wd * .55, r: 4 }, 250, E.in, Ht * .2);
      await wait(130); fx.act('lunge'); await leap; unloop(tr); lines(false, false);
      // impact: the freeze in red halftone, the slash, the mask piece, ink, the word
      p1.remove(); p2.remove(); fx.act('strike').set({ r: 0 }); sh.gone();
      const foe = shadow(c, Wd * .72, g, fh * 1.02).pose(4);
      fx.cls('ink-pop'); foe.cls('ink-d'); freeze(true); flash('var(--bone)', 1, 120); sfx('crit');
      let sl = null;
      if (R.allout && R.allout.slash) {
        sl = pic('nx-slash', null, rv('allout/slash.webp')); c.insertBefore(sl, S.dark); sl.style.width = Wd * 1.05 + 'px'; sl.style.left = -Wd * .02 + 'px'; sl.style.top = Ht * .18 + 'px'; sl.style.transform = 'rotate(-14deg)';
        sl.style.clipPath = 'inset(0 100% 0 0)'; quiet(tween(90, k => { sl.style.clipPath = 'inset(0 ' + (100 - 100 * k) + '% 0 0)'; }));
      }
      fxAt(c, 'hit', Wd * .68, g - fh * .62, Ht * .38, 55);
      const mask = shard(c, Wd * .7, g - fh * .82, fh * .16);
      ink(c, 1, Wd * .76, g - fh * .6, Ht * .42, 20); ink(c, 3, Wd * .82, g - fh * .75, Ht * .3, 0);
      word(NX, 'first', TALL ? [50, 24] : [29, 27]); shake(c, Ht * .035, 420);
      await hitstop(240);
      // follow-through: the room comes back, it reels, she skids past, the mask shard spins away
      freeze(false); fx.cls(''); foe.cls(''); if (sl) { sl.style.transition = 'opacity .3s'; sl.style.opacity = 0; }
      mask.fly(Wd * .28, -Ht * .5, 540);
      fx.act('follow'); quiet(fx.to({ x: Wd * .6 }, 260, E.out));
      quiet(zoom(c, 1, .5, .7, 500));
      await foe.to({ x: Wd * .8, r: 10 }, 300, E.out);
      await wait(360);
      await whip('first');
    },
    even: async function () {
      const c = S.cam, g = S.g, fh = S.fh;
      // the stare-down in two panels, the clock hand between them
      gutters(true);
      const pL = panel(TALL ? '0 0, 100% 0, 100% 46%, 0 54%' : '0 0, 56% 0, 44% 100%, 0 100%', 7, 'nx-tone');
      const pR = panel(TALL ? '0 55%, 100% 47%, 100% 100%, 0 100%' : '57% 0, 100% 0, 100% 100%, 45% 100%', 7, 'nx-tone k');
      const gyL = TALL ? Ht * .5 : Ht * .96, fhh = TALL ? Ht * .4 : Ht * .6;
      const px = fighter(pL.inn, TALL ? Wd * .45 : Wd * .21, gyL, fhh, 'right').act('ready');
      const pf = shadow(pR.inn, TALL ? Wd * .55 : Wd * .79, Ht * .96, fhh * 1.05).pose(1);
      let hand = null; const hr = TALL ? 80 : 12;
      if (R.finish && R.finish['hand-hour']) { hand = pic('nx-hand', NX, rv('finish/hand-hour.webp')); hand.style.height = (TALL ? Wd * 1.2 : Ht * 1.15) + 'px'; hand.style.left = Wd / 2 + 'px'; hand.style.top = Ht / 2 + 'px'; hand.style.transform = 'translate(-50%,-50%) rotate(' + hr + 'deg) scaleY(0)'; }
      await Promise.all([slamIn(pL, TALL ? 0 : -Wd * .4, TALL ? -Ht * .3 : 0, 170), slamIn(pR, TALL ? 0 : Wd * .4, TALL ? Ht * .3 : 0, 170)]);
      if (hand) await tween(120, k => { hand.style.transform = 'translate(-50%,-50%) rotate(' + hr + 'deg) scaleY(' + k + ')'; }, E.out);
      await Promise.all([px.to({ s: 1.12 }, 380, E.out), pf.to({ s: 1.12 }, 380, E.out)]);
      // both launch: the panels shatter and the charge plays out full screen
      const fx = fighter(c, Wd * .3, g, fh, 'right').act('dash'), foe = shadow(c, Wd * .7, g, fh * 1.02).pose(2);
      gutters(false); if (hand) { hand.style.transition = 'opacity .15s'; hand.style.opacity = 0; } quiet(shatterOut([pL, pR]));
      lines(false, true); quiet(zoom(c, 1.08, .5, .7, 200));
      const t1 = trail(fx, c, 40), t2 = trail(foe, c, 40);
      await Promise.all([fx.to({ x: Wd * .44 }, 200, E.in), foe.to({ x: Wd * .58 }, 200, E.in)]);
      unloop(t1); unloop(t2); lines(true, false); if (hand) hand.remove(); pL.remove(); pR.remove();
      fx.act('strike');
      fx.cls('ink-pop'); foe.cls('ink-d'); freeze(true); flash('var(--bone)', 1, 140); sfx('crit');
      fxAt(c, 'hit', Wd * .51, g - fh * .6, Ht * .7, 50);
      sparks(c, Wd * .51, g - fh * .6, 14);
      word(NX, 'even', [50, 20]); shake(c, Ht * .03, 360);
      await hitstop(200);
      freeze(false); fx.cls(''); foe.cls(''); lines(false, false);
      fx.act('follow'); foe.pose(0);
      quiet(zoom(c, 1, .5, .7, 400));
      await Promise.all([fx.to({ x: Wd * .28 }, 320, E.out), foe.to({ x: Wd * .74, r: 4 }, 320, E.out)]);
      fx.act('ready');
      await wait(400);
      await whip('even');
    },
    amb: async function () {
      const c = S.cam, g = S.g, fh = S.fh;
      const sol = walker(c, 'solar', Wd * .3, g, fh * .86).kind('walk', 130);
      const foe = shadow(c, Wd * .2, g + fh * .4, fh * 1.02).pose(1); foe.set({ o: 0 }); foe.img.style.filter = 'brightness(.45) drop-shadow(0 0 2cqh var(--red))';
      quiet(tween(900, k => { S.dark.style.opacity = k; }));
      await sol.to({ x: Wd * .44 }, 700, E.lin);
      sol.halt();
      // panel 1: the dark, a mask in it, lit red
      const p1 = panel(TALL ? '0 0, 100% 0, 100% 30%, 0 36%' : '0 0, 100% 0, 100% 32%, 0 42%', 7, 'nx-tone k');
      const m = shadow(p1.inn, Wd * .5, TALL ? Ht * 1.05 : Ht * 1.8, TALL ? Ht * .9 : Ht * 2).pose(0); m.img.style.filter = 'brightness(.5) contrast(1.4) drop-shadow(0 0 3cqh var(--red))';
      quiet(tween(1200, k => { m.set({ s: 1 + k * .12 }); }));
      await slamIn(p1, 0, -Ht * .3, 160);
      quiet(foe.to({ y: g, o: 1 }, 600, E.out));
      await wait(340);
      // panel 2: she turns, too late
      const p2 = panel(TALL ? '0 37%, 100% 31%, 100% 58%, 0 64%' : '0 43%, 44% 37%, 38% 100%, 0 100%', 8, 'nx-tone c');
      walker(p2.inn, 'solar', TALL ? Wd * .45 : Wd * .21, TALL ? Ht * 1.15 : Ht * 1.7, TALL ? Ht * .85 : Ht * 1.4).kind('startle', 60, true);
      await slamIn(p2, -Wd * .3, 0, 140);
      flash('var(--red)', .5, 160);
      sol.kind('startle', 60, true);
      await wait(300);
      // it comes through the panels at the camera: they shatter, the lens cracks and bleeds
      quiet(shatterOut([p1, p2]));
      foe.pose(2); foe.img.style.filter = '';
      await foe.to({ x: Wd * .5, y: Ht * 1.55, s: TALL ? 2.6 : 3.2 }, 210, E.in);
      p1.remove(); p2.remove(); freeze(true, true); foe.cls('ink-b'); sol.cls('ink-pop');
      flash('var(--red)', 1, 260); sfx('ko');
      cracks(NX, Wd * .5, Ht * .44);
      ink(NX, 0, Wd * .36, Ht * .3, Ht * .45, -10, 21); ink(NX, 2, Wd * .66, Ht * .22, Ht * .4, 0, 21);
      word(NX, 'amb', true); shake(NX, Ht * .06, 560);
      await hitstop(320);
      freeze(false); foe.cls(''); sol.cls('');
      sol.gone(); const fx = fighter(c, Wd * .44, g, fh, 'right').act('hit');
      quiet(foe.to({ x: Wd * .2, y: g, s: 1 }, 300, E.out));
      await fx.to({ x: Wd * .58, r: -6 }, 260, E.out);
      fx.act('low');
      await wait(300);
      [...NX.querySelectorAll('.nx-svgw, .nx-lens')].forEach(n => n.remove());
      await whip('amb');
    }
  };
  // reduced motion: one held frame of the hit and the word, then the fight (a fade)
  async function still(mode) {
    const c = S.cam, g = S.g, fh = S.fh;
    const fx = fighter(c, mode === 'amb' ? Wd * .62 : Wd * .44, g, fh, 'right').act(mode === 'amb' ? 'hit' : 'strike');
    const foe = shadow(c, mode === 'amb' ? Wd * .34 : Wd * .7, g, fh * 1.05).pose(mode === 'first' ? 4 : 2);
    fx.cls('ink-pop'); foe.cls(mode === 'amb' ? 'ink-b' : 'ink-d'); freeze(true, mode === 'amb');
    word(NX, mode, mode === 'amb');
    await wait(1800);
    NX.classList.add('out');
    await wait(320);
  }

  // the first Shadow of the group with battle art: its poses, and its Well wander sheet (eqx-worn-<x>… → wander-<x>)
  function foeOf(group) {
    const D = W.FEMC_BATTLE_DATA || {}, ART = W.FEMC_SHADOW_ART || {};
    const ks = (group || []).map(k => String(k).split('@')[0]);
    for (const k of ks) {
      const d = D.enemies && D.enemies[k], a = d && d.img && ART[d.img]; if (!a) continue;
      const fr = a.poses && a.poses.frames;
      const pose = n => SH + (fr ? fr[Math.min(n, fr.length - 1)] : d.img) + '.webp';
      const m = /^eqx-worn-([a-z]+)/.exec(d.img), wid = m ? 'wander-' + m[1] : null;
      return { pose, wander: wid && WI()[wid] && WI()[wid].wander ? wid : null, frames: fr ? fr.map(f => SH + f + '.webp') : [SH + d.img + '.webp'] };
    }
    return null;
  }
  function canPlay() { const s = WI().solar, f = R.fighters[AL('solar')]; return !!(s && s.walk && s.sneak && f && f.sheets && f.sheets.attack); }
  // how the fight started (walk.js), read once
  function kindNow(k) {
    if (k) return k;
    const e = W.__eqxEnc; W.__eqxEnc = null;
    return e && Date.now() - e.at < 20000 && (e.kind === 'even' || e.kind === 'amb') ? e.kind : 'first';
  }
  // decode what the first beats need (capped, so a slow load never holds the fight)
  function warm(foe) {
    const L = foe.frames.slice(0, 6);
    ['sneak', 'walk', 'startle'].forEach(kd => { const d = WI().solar[kd]; if (d) for (let n = 0; n < d.n; n++) L.push(WK + 'solar-' + kd + '-' + n + '.webp' + (d.v ? '?v=' + d.v : '')); });
    const w = AL('solar'); [['attack', 5], ['moves', 2], ['hurt', 3], ['commands', 2]].forEach(([s, c]) => { for (let n = 0; n < c; n++) L.push(RV + 'fighters/' + w + '/' + s + '-' + n + '.webp' + FV); });
    const es = eyesSrc(); if (es) L.push(es);
    const ps = L.map(u => { const im = new Image(); im.src = u; return im.decode ? im.decode().catch(() => {}) : Promise.resolve(); });
    return Promise.race([Promise.all(ps), new Promise(r => setTimeout(r, 450))]);
  }

  function play(o) {
    o = o || {};
    if (!o.host || !canPlay()) return null;
    const foe = foeOf(o.group);
    if (!foe) return null;
    const mode = kindNow(o.kind);
    tok++; paused = false; jobs = [];
    OPT = { reduced: !!o.reduced, perf: !!o.perf, calm: !!o.calm, noShake: o.shake === false, sfx: o.sfx };
    SLOW = 1 / Math.max(.25, o.speed || 1);
    const doc = o.host.ownerDocument;
    NX = doc.createElement('div');
    NX.className = 'eqn' + (OPT.perf ? ' perf' : '') + (OPT.reduced ? ' rm' : '');
    NX.setAttribute('aria-hidden', 'true'); NX.dataset.kind = mode;
    NX.style.setProperty('--spd', String(1 / SLOW));
    o.host.appendChild(NX);
    Wd = NX.clientWidth || o.host.clientWidth || 1280; Ht = NX.clientHeight || o.host.clientHeight || 720; TALL = Ht > Wd;
    S = null;
    const my = tok;
    try { o.mark && o.mark('eqx-enc-' + mode); } catch (e) {}
    pumping = true; pumpLast = null; requestAnimationFrame(pump);
    const el = NX;
    const end = () => { el.remove(); if (my === tok) { pumping = false; jobs = []; } };
    return warm(foe).then(() => {
      if (my !== tok) return;
      S = stage(o.floor && o.floor.bg); S.foe = foe;
      return OPT.reduced ? still(mode) : G[mode]();
    }).catch(e => { if (e !== STOP) try { console.error(e); } catch (x) {} }).then(end);
  }

  W.FemcEqxEncounter = { play, canPlay };
  W.__eqxEncounter = {
    state: () => ({ ready: canPlay(), on: !!(NX && NX.isConnected), kind: NX && NX.dataset.kind, pending: W.__eqxEnc || null }),
    play: (kind, opt) => {
      let host = document.querySelector('.bt-screen.bt-in-battle, .bt-screen'), box = null;
      if (!host) { box = host = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(box); }
      const group = opt && opt.group || ['wn_mask'];
      const p = play(Object.assign({ host, kind: kind || 'first', group, floor: { bg: 'assets/femc/bg/eq-well-5.webp' } }, opt || {}));
      return p ? p.then(() => { if (box) box.remove(); }) : null;
    }
  };
})();
