/* Equinox's skill effects (Dec 22 2026; Kat approved demo 173 mockups/equinox-ideas/battle-fx-revamp.html, "New":
   "go ahead and put those base effects into the game"). The demo's fx-revamp.js, moved into the battle frame, Equinox only.
   Layered on top of fx.js (window.FemcFX), never instead of it: Kat's sheets (the Equinox ones battle-art.js merges in) still
   play at every hit, through battle.js's own hit effect (fxHitNow: by / heavy / crit / outfit sheets as today). This adds:
     1. tiers that look different: one foe (Agi), a stronger one-foe skill (power 70+: Agilao, Agidyne), all foes (a sweep);
     2. a wind-up at the caster's hand (a sigil; a glint for physical skills) and travel to the target where it suits;
     3. all-foe skills play once across the whole row, then hit each Shadow in a stagger (the stage dims for the wind-up);
     4. impact layers: hitstop, a brief colour grade of the stage, a lingering floor afterglow, a short camera punch;
     5. the Equinox Light (bone-white funeral lilies, candles, a cracked halo) for every caster, instead of the Light sheet;
     6. two takes (A / B) per element and tier, picked at random; fx-variety.js registers a third (C, demo 174) for every element.
   Signatures and Theurgies (demo 174): see "Signatures and Theurgies" near the end (signature-fx.js holds their recipes).
   The rest (Dec 23, demo 175): fx-more.js registers planners (support, Shadow casts, MAX finals, gifts, bonds, duo, Six Strands)
   and beats (crit / weak / Down, 1 MORE, ALL DOWN): see "Planners and beats" above the api (addPlanner / addBeat).
   Loaded only by femc-battle.html's Equinox line; does nothing unless the parent's FEMC_GAME_CONFIG.id is 'equinox'.
   ?nofxrevamp=1 turns it off.
   battle.js hooks (RVH, no-ops without this file): on('plan', { evs, i, api }) before each 'use' / 'theurgy' event (looks ahead);
   on('before', { e }) before any other event but a hit (a signature's heals, buffs, misses wait on it, capped at 4 s);
   on('charge', { e }) true = skip castCharge's FX.charge (the sigil replaces it); on('hit', { e }) = a Promise that resolves at
   that target's impact (battle.js awaits it, capped at 4 s), or null for today's effect.
   What it takes: a party member's plain 'dmg' skill (not Attack, Theurgy, bond moves, insta, signature fx, boss-form sheets,
   ropes, kunai) whose hits all land on Shadows, one hit each, none null / repel / drain / warded / shielded. Anything else, enemy
   casts, heals, buffs and ailments keep today's effects. Crits, weakness hits and Down keep battle.js's own beats after the hit.
   Settings: battle speed scales every beat; Rush or reduced motion = today's effects (no revamp); Reduce flashes = no full-screen
   flash, softer grade, no white cores, skill sheets at 80%; Performance = 35% particles, no CSS filter grade (overlay only), no shake, no floor embers;
   screen shake off = no shake (the camera punch is a zoom and stays); Outfit effects off = no sigil at the hand (as castCharge).
   Its layers live in the battle root and go with it: a floor canvas under the Shadows (z 4), a grade overlay over the stage (z 8),
   the top canvas over fx.js's (z 35) and a flash (z 37). Debug: window.__eqxFxRevamp.state(). */
window.FemcFXRevamp = window.FemcFXRevamp || (() => {
  'use strict';
  let cfg = null;
  try { cfg = window.parent !== window ? window.parent.FEMC_GAME_CONFIG : window.FEMC_GAME_CONFIG; } catch (x) {}
  if (!cfg || cfg.id !== 'equinox' || /[?&]nofxrevamp=1\b/.test(location.search)) return null;
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const c01 = t => (t < 0 ? 0 : t > 1 ? 1 : t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const E = { out: t => 1 - (1 - t) ** 3, in: t => t * t * t, inOut: t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
    back: t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; } };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const bell = u => Math.sin(Math.PI * c01(u));

  /* Equinox palettes: candle fire, frost, red lightning, bone light, ink, red thread. */
  const PAL = {
    fire: { core: '#fff1d6', mid: '#ff8a3d', deep: '#d7102c', smoke: '#2a0509' },
    ice: { core: '#ffffff', mid: '#dfe7ea', deep: '#8ea4ad', smoke: '#3b4a52' },
    elec: { core: '#ffffff', mid: '#ff5a5f', deep: '#d7102c', smoke: '#2a0509' },
    wind: { core: '#f6efe9', mid: '#cdbfb6', deep: '#8f0b1f', smoke: '#4a3a36' },
    light: { core: '#ffffff', mid: '#f6efe9', deep: '#e9d3b4', smoke: '#8a7a6a' },
    dark: { core: '#ff5a5f', mid: '#8f0b1f', deep: '#0a0304', smoke: '#120406' },
    almighty: { core: '#ffffff', mid: '#ff5a5f', deep: '#d7102c', smoke: '#2a0509' },
    slash: { core: '#ffffff', mid: '#f6efe9', deep: '#d7102c', smoke: '#2a0509' },
    strike: { core: '#fff1d6', mid: '#f6efe9', deep: '#8f0b1f', smoke: '#3a2a26' },
    pierce: { core: '#ffffff', mid: '#f6efe9', deep: '#d7102c', smoke: '#2a0509' },
    heal: { core: '#ffffff', mid: '#ffd9c4', deep: '#ff8f8f', smoke: '#8a4a4a' },
    buff: { core: '#ffffff', mid: '#ff5a5f', deep: '#d7102c', smoke: '#2a0509' },
    fear: { core: '#ff5a5f', mid: '#d7102c', deep: '#0a0304', smoke: '#120406' }
  };
  const PHYS = new Set(['slash', 'strike', 'pierce']);
  const SUPPORT = new Set(['heal', 'buff']);

  let R = null, A = null, cvF, cxF, cvB, cxB, W = 0, H = 0, DPR = 1;
  let items = [], parts = [], raf = 0, last = 0, freeze = 0, frozen = false, ticking = false; // ticking: inside tick(), add()/emit() must not start a second loop
  const call = (f, d) => { try { return f ? f() : d; } catch (x) { return d; } };
  const S = () => ({ calm: !!call(A && A.calm, false), perf: !!call(A && A.perf, false), reduced: !!call(A && A.reduced, false), shake: call(A && A.shake, true) !== false, skinFx: call(A && A.skinFx, true) !== false });
  const spd = () => Math.max(0.25, +call(A && A.speed, 1) || 1);
  const pn = k => Math.max(1, Math.round(k * (S().perf ? 0.35 : 1)));
  const fk = () => (S().calm ? 0.2 : 1);

  /* ── Layers and the loop ── */
  // The battle root's layers (made once per battle root): a floor canvas under the Shadows, a grade overlay over the stage, the
  // top canvas just after fx.js's own and a flash. They are removed with the root when the battle screen goes.
  const CSS = '.rv-fxc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.rv-back{z-index:4}.rv-front{z-index:35}' +
    '.rv-grade{position:absolute;inset:0;z-index:8;pointer-events:none;opacity:0}.rv-flash{position:absolute;inset:0;z-index:37;pointer-events:none;opacity:0;background:#fff}' +
    '.rv-hs .bt-enemy *,.rv-hs .gx-stage *,.rv-hs .bt-fighter *{animation-play-state:paused!important}';
  function mkCanvas(cls) { const c = document.createElement('canvas'); c.className = 'rv-fxc ' + cls; c.setAttribute('aria-hidden', 'true'); return c; }
  function mkDiv(cls) { const d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); return d; }
  function attach(root) {
    detach();
    if (!document.getElementById('rv-fx-css')) { const st = document.createElement('style'); st.id = 'rv-fx-css'; st.textContent = CSS; document.head.appendChild(st); }
    cvB = mkCanvas('rv-back'); cvF = mkCanvas('rv-front');
    const grade = mkDiv('rv-grade'), flash = mkDiv('rv-flash');
    const fxc = root.querySelector(':scope > .bt-fxc');
    root.insertBefore(cvB, root.firstChild);
    if (fxc) fxc.after(cvF); else root.appendChild(cvF);
    root.appendChild(grade); root.appendChild(flash);
    cxF = cvF.getContext('2d'); cxB = cvB.getContext('2d');
    R = { root, grade, flash };
    resize();
  }
  function detach() {
    if (raf) raf(); raf = 0; items = []; parts = []; freeze = 0;
    if (frozen && R) setFrozen(false); frozen = false;
    if (R) [cvF, cvB, R.grade, R.flash].forEach(c => c && c.remove());
    cvF = cvB = cxF = cxB = null; R = null;
    settleAll();
  }
  const live = () => !!(R && R.root.isConnected && cxF);
  function resize() {
    if (!cvF || !R) return;
    DPR = Math.min(window.devicePixelRatio || 1, S().perf ? 1 : 2);
    W = R.root.offsetWidth || R.root.getBoundingClientRect().width; H = R.root.offsetHeight || R.root.getBoundingClientRect().height;
    [cvF, cvB].forEach(c => { c.width = Math.max(1, Math.round(W * DPR)); c.height = Math.max(1, Math.round(H * DPR)); });
  }
  addEventListener('resize', () => resize());
  // the stage's moving parts, read fresh each time (gothic.js adds .gx-stage after the build): the camera and the grade act on these
  const stage = () => R ? [':scope > .bt-bg', ':scope > .bt-field', ':scope > .gx-stage'].map(q => R.root.querySelector(q)).filter(Boolean).concat(cvB ? [cvB] : []) : [];
  /* Next frame: requestAnimationFrame, or a timer if rAF is late (a throttled iframe), as fx.js does, so every wait still ends. */
  function frameAfter(fn) {
    let done = false;
    const go = () => { if (done) return; done = true; cancelAnimationFrame(r); clearTimeout(tm); fn(performance.now()); };
    const r = requestAnimationFrame(go), tm = setTimeout(go, 40);
    return () => { done = true; cancelAnimationFrame(r); clearTimeout(tm); };
  }
  function kick() { if (!raf && !ticking && cxF) { last = performance.now(); raf = frameAfter(tick); } }
  function add(e) { e.age = 0; e.delay = e.delay || 0; e.layer = e.layer || 'front'; items.push(e); kick(); return e; }
  function emit(p) {
    if (parts.length >= Math.round(520 * (S().perf ? 0.35 : 1))) return null;
    p.age = 0; p.delay = p.delay || 0; p.size1 = p.size1 == null ? p.size : p.size1; p.alpha = p.alpha == null ? 1 : p.alpha; p.layer = p.layer || 'front';
    parts.push(p); kick(); return p;
  }
  function setFrozen(on) {
    if (on === frozen) return; frozen = on;
    if (R) R.root.classList.toggle('rv-hs', on);
    const F = window.FemcFX; if (F && F.pause) { if (on) F.pause(); else F.resume(); }
  }
  function tick(now) {
    raf = 0;
    if (!cxF) return;
    ticking = true;
    const real = Math.min(0.05, Math.max(0, now - last) / 1000); last = now;
    let dt = real * spd();
    if (freeze > 0) { freeze -= real * 1000; dt = 0; if (freeze <= 0) { freeze = 0; setFrozen(false); } }
    [cxF, cxB].forEach(c => { c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, W, H); });
    const cur = items; items = [];
    const kept = cur.filter(e => {
      e.age += dt;
      const t = e.age - e.delay;
      if (t < 0) return true;
      const c = e.layer === 'back' ? cxB : cxF;
      const u = e.dur ? c01(t / e.dur) : 1;
      c.save();
      try { e.draw && e.draw(c, u, t, dt); } catch (err) { /* a broken draw never stops the loop */ }
      c.restore();
      if (t >= (e.dur || 0)) { if (e.end) { try { e.end(); } catch (err) {} } return false; }
      return true;
    });
    items = kept.concat(items);
    parts = parts.filter(p => {
      p.age += dt; const t = p.age - p.delay; if (t < 0) return true; if (t > p.life) return false;
      if (dt) {
        p.vx += (p.ax || 0) * dt; p.vy += (p.ay || 0) * dt;
        if (p.drag) { const k = Math.max(0, 1 - p.drag * dt); p.vx *= k; p.vy *= k; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot = (p.rot || 0) + (p.vr || 0) * dt;
      }
      try { drawPart(p.layer === 'back' ? cxB : cxF, p, t / p.life); } catch (err) { return false; }
      return true;
    });
    ticking = false;
    if (items.length || parts.length || freeze > 0) raf = frameAfter(tick);
    else if (frozen) setFrozen(false);
  }
  const wait = s => new Promise(res => add({ dur: Math.max(0, s), end: res }));

  /* ── Sprites and particles ── */
  const sprites = new Map();
  function sprite(color, core) {
    const key = color + (core ? 'c' : 's'); let s = sprites.get(key); if (s) return s;
    s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (core) { gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.22, rgba(color, 0.95)); gr.addColorStop(0.55, rgba(color, 0.35)); }
    else { gr.addColorStop(0, rgba(color, 1)); gr.addColorStop(0.5, rgba(color, 0.45)); }
    gr.addColorStop(1, rgba(color, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); sprites.set(key, s); return s;
  }
  const glowS = c => sprite(c, !S().calm), softS = c => sprite(c, false);
  function radial(c, x, y, r, color, a, blend = 'lighter', core) {
    if (a <= 0.003 || r <= 0) return; c.globalCompositeOperation = blend; c.globalAlpha = Math.min(1, a);
    c.drawImage(core ? glowS(color) : softS(color), x - r, y - r, r * 2, r * 2);
  }
  function drawPart(c, p, u) {
    const a = p.alpha * (p.fadeIn ? c01(u * p.life / p.fadeIn) : 1) * (1 - E.in(u)), s = lerp(p.size, p.size1, u);
    if (a <= 0.01 || s <= 0) return;
    c.save(); c.globalAlpha = a; c.globalCompositeOperation = p.blend || 'lighter';
    switch (p.shape) {
      case 'soft': c.drawImage(softS(p.color), p.x - s * 2, p.y - s * 2, s * 4, s * 4); break;
      case 'streak': { const L = Math.hypot(p.vx, p.vy) * (p.len || 0.04) + s; const an = Math.atan2(p.vy, p.vx); c.translate(p.x, p.y); c.rotate(an); c.strokeStyle = p.color; c.lineWidth = Math.max(0.6, s * 0.45); c.lineCap = 'round'; c.beginPath(); c.moveTo(-L, 0); c.lineTo(0, 0); c.stroke(); break; }
      case 'flake': { c.translate(p.x, p.y); c.rotate(p.rot); c.strokeStyle = p.color; c.lineWidth = Math.max(0.6, s * 0.22); c.beginPath(); for (let i = 0; i < 3; i++) { const an = i * Math.PI / 3; c.moveTo(-Math.cos(an) * s, -Math.sin(an) * s); c.lineTo(Math.cos(an) * s, Math.sin(an) * s); } c.stroke(); break; }
      case 'petal': { c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.color; c.beginPath(); c.ellipse(0, 0, s, s * 0.42, 0, 0, TAU); c.fill(); break; }
      case 'shard': { c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.color; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.45, s * 0.6); c.lineTo(-s * 0.4, s * 0.4); c.closePath(); c.fill(); break; }
      case 'ash': c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.color; c.fillRect(-s / 2, -s / 2, s, s * 0.7); break;
      case 'drop': c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, s, 0, TAU); c.fill(); break;
      default: c.drawImage(glowS(p.color), p.x - s * 2, p.y - s * 2, s * 4, s * 4);
    }
    c.restore();
  }
  function burst(x, y, n, o = {}) {
    n = pn(n);
    for (let i = 0; i < n; i++) {
      const an = o.ang != null ? o.ang + rnd(-(o.spread || TAU) / 2, (o.spread || TAU) / 2) : rnd(0, TAU), sp = rnd(o.min || 80, o.max || 300);
      emit(Object.assign({ shape: o.shape || 'glow', x: x + rnd(-(o.jx || 0), o.jx || 0), y: y + rnd(-(o.jy || 0), o.jy || 0), vx: Math.cos(an) * sp, vy: Math.sin(an) * sp,
        ay: o.ay != null ? o.ay : 260, drag: o.drag != null ? o.drag : 2.2, life: rnd(o.l0 || 0.35, o.l1 || 0.75), size: rnd(o.s0 || 1.6, o.s1 || 3.4), size1: o.size1 != null ? o.size1 : 0.4,
        color: Array.isArray(o.color) ? pick(o.color) : o.color || '#fff', rot: rnd(0, TAU), vr: rnd(-8, 8), blend: o.blend, layer: o.layer, delay: o.delay ? rnd(0, o.delay) : 0, len: o.len }, o.p || {}));
    }
  }

  /* ── Shapes ── */
  function jag(x1, y1, x2, y2, d, n) {
    let pts = [[x1, y1], [x2, y2]];
    for (let k = 0; k < n; k++) {
      const np = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, o = rnd(-d, d);
        np.push([(a[0] + b[0]) / 2 - dy / L * o, (a[1] + b[1]) / 2 + dx / L * o], b);
      }
      pts = np; d *= 0.55;
    }
    return pts;
  }
  function path(c, pts, upto = 1) { const n = Math.max(1, Math.floor((pts.length - 1) * upto)); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n; i++) c.lineTo(pts[i][0], pts[i][1]); }
  function bolt(c, pts, P, a, w = 1, upto = 1) {
    c.lineCap = 'round'; c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
    path(c, pts, upto);
    c.globalAlpha = a * 0.35; c.strokeStyle = P.deep; c.lineWidth = 9 * w; c.stroke();
    c.globalAlpha = a * 0.9; c.strokeStyle = P.mid; c.lineWidth = 3.2 * w; c.stroke();
    if (!S().calm) { c.globalAlpha = a; c.strokeStyle = P.core; c.lineWidth = 1.2 * w; c.stroke(); }
  }
  function flame(c, x, y, h, w, t, P, a = 1) {
    if (a <= 0.01 || h <= 1) return;
    const f = Math.sin(t * 23 + x * 0.1) * 0.14, f2 = Math.sin(t * 17 + y * 0.1) * 0.1, tip = x + w * f * 2, ty = y - h * (1 + f2);
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
    const g = c.createLinearGradient(x, y, x, ty);
    g.addColorStop(0, rgba(P.deep, 0.1)); g.addColorStop(0.18, rgba(P.deep, 0.85)); g.addColorStop(0.55, rgba(P.mid, 0.8)); g.addColorStop(1, rgba(P.core, 0));
    c.fillStyle = g; c.beginPath(); c.moveTo(tip, ty); c.bezierCurveTo(x + w * 1.1, y - h * 0.45, x + w * 0.9, y, x, y); c.bezierCurveTo(x - w * 0.9, y, x - w * 1.1, y - h * 0.45, tip, ty); c.fill();
    if (!S().calm) { c.globalAlpha = a * 0.7; c.fillStyle = rgba(P.core, 0.8); c.beginPath(); c.ellipse(x + w * f, y - h * 0.22, w * 0.32, h * 0.2, 0, 0, TAU); c.fill(); }
  }
  function candle(c, x, y, s, t, P, a = 1, lit = 1) { // a funeral candle: bone wax and a flame
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = a;
    const g = c.createLinearGradient(x - s * 0.18, 0, x + s * 0.18, 0); g.addColorStop(0, '#bfae9c'); g.addColorStop(0.5, '#f6efe9'); g.addColorStop(1, '#a8968a');
    c.fillStyle = g; c.fillRect(x - s * 0.16, y - s, s * 0.32, s);
    c.fillStyle = '#f6efe9'; c.beginPath(); c.ellipse(x, y - s, s * 0.16, s * 0.05, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(246,239,233,.9)'; c.fillRect(x + s * 0.06, y - s, s * 0.05, s * 0.32); // a drip
    if (lit > 0) { flame(c, x, y - s * 1.02, s * 0.5 * lit, s * 0.11, t, P, a); radial(c, x, y - s * 1.2, s * 0.9 * lit, P.mid, a * 0.35); }
  }
  function lily(c, x, y, s, u, P, a = 1, rot = 0) { // a funeral lily opening: six long petals
    const open = E.back(c01(u));
    c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha = a;
    for (let i = 0; i < 6; i++) {
      const an = -Math.PI / 2 + (i - 2.5) * 0.42 * open + (i % 2 ? 0.08 : 0), L = s * (0.55 + 0.45 * open);
      c.save(); c.rotate(an + Math.PI / 2);
      const g = c.createLinearGradient(0, 0, 0, -L); g.addColorStop(0, rgba(P.deep, 0.9)); g.addColorStop(0.4, rgba(P.mid, 0.95)); g.addColorStop(1, rgba(P.core, 0.9));
      c.globalCompositeOperation = 'source-over'; c.fillStyle = g;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.3, -L * 0.5, 0, -L); c.quadraticCurveTo(-L * 0.3, -L * 0.5, 0, 0); c.fill();
      c.restore();
    }
    c.strokeStyle = rgba('#8f0b1f', 0.8); c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo((i - 1) * s * 0.12, -s * 0.38 * open); c.stroke(); }
    c.restore();
  }
  function halo(c, x, y, rx, u, P, a = 1, cracked = 0) { // a bone ring, a crack running round it
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.lineCap = 'round';
    c.strokeStyle = rgba(P.mid, 0.9); c.lineWidth = Math.max(2, rx * 0.06);
    const gaps = cracked ? 5 : 0;
    if (!gaps) { c.beginPath(); c.ellipse(x, y, rx, rx * 0.28, 0, 0, TAU); c.stroke(); }
    else for (let i = 0; i < gaps; i++) { const a0 = i / gaps * TAU + 0.08 * cracked, a1 = (i + 1) / gaps * TAU - 0.12 * cracked; c.beginPath(); c.ellipse(x, y + Math.sin(i * 2.3) * cracked * 4, rx, rx * 0.28, 0, a0, a1); c.stroke(); }
    radial(c, x, y, rx * 1.3, P.mid, a * 0.3 * (1 - cracked * 0.5));
    void u;
  }
  function eye(c, x, y, s, open, a, P) { // an eye that opens: an almond of bone, a red iris
    if (open <= 0.02) return;
    c.save(); c.translate(x, y); c.globalAlpha = a; c.globalCompositeOperation = 'source-over';
    c.fillStyle = 'rgba(246,239,233,.92)'; c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.7 * open, s, 0); c.quadraticCurveTo(0, s * 0.7 * open, -s, 0); c.fill();
    c.save(); c.clip(); c.fillStyle = P.mid; c.beginPath(); c.arc(0, 0, s * 0.42, 0, TAU); c.fill(); c.fillStyle = '#0a0304'; c.beginPath(); c.arc(0, 0, s * 0.18, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = '#0a0304'; c.lineWidth = Math.max(1, s * 0.08); c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.7 * open, s, 0); c.stroke();
    c.restore();
  }
  function clockFace(c, x, y, r, u, P, a = 1) { // ticks, two hands snapping to twelve
    c.save(); c.translate(x, y); c.globalAlpha = a; c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(P.mid, 0.9); c.lineCap = 'round';
    c.lineWidth = Math.max(1.5, r * 0.04); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; c.lineWidth = i % 3 ? 1.2 : 2.6; c.beginPath(); c.moveTo(Math.sin(an) * r * 0.82, -Math.cos(an) * r * 0.82); c.lineTo(Math.sin(an) * r * 0.95, -Math.cos(an) * r * 0.95); c.stroke(); }
    const k = E.back(c01(u)), h1 = lerp(2.4, 0, k), h2 = lerp(-3.6, 0, k);
    c.strokeStyle = '#f6efe9'; c.lineWidth = Math.max(2, r * 0.07);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(h1) * r * 0.5, -Math.cos(h1) * r * 0.5); c.stroke();
    c.lineWidth = Math.max(1.5, r * 0.045); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(h2) * r * 0.78, -Math.cos(h2) * r * 0.78); c.stroke();
    c.restore();
  }
  function cracks(c, x, y, r, n, a, col = '#f6efe9') {
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 1.4; c.lineCap = 'round';
    for (let i = 0; i < n; i++) { let an = i / n * TAU + Math.sin(i * 7.1) * 0.3, px = x, py = y; c.beginPath(); c.moveTo(px, py); for (let k = 0; k < 4; k++) { an += Math.sin(i * 3 + k) * 0.35; px += Math.cos(an) * r / 4; py += Math.sin(an) * r / 4 * 0.8; c.lineTo(px, py); } c.stroke(); }
  }

  /* ── Screen layers: grade, flash, camera, hitstop ── */
  // each grade: CSS filter functions [name, full value, neutral, unit] + an overlay colour and blend; k scales toward neutral
  const GRADES = {
    fire: { f: [['sepia', 0.4, 0], ['saturate', 1.6, 1], ['brightness', 1.1, 1], ['hue-rotate', -12, 0, 'deg']], o: 'rgba(255,110,40,.22)', b: 'soft-light' },
    ice: { f: [['saturate', 0.15, 1], ['brightness', 1.06, 1], ['contrast', 1.08, 1]], o: 'rgba(225,232,236,.16)', b: 'screen' },
    elec: { f: [['contrast', 1.45, 1], ['brightness', 0.7, 1], ['saturate', 1.3, 1]], o: 'rgba(215,16,44,.18)', b: 'overlay' },
    wind: { f: [['saturate', 0.55, 1], ['brightness', 1.05, 1]], o: 'rgba(246,239,233,.08)', b: 'screen' },
    light: { f: [['brightness', 1.3, 1], ['saturate', 0.25, 1], ['sepia', 0.25, 0], ['contrast', 0.88, 1]], o: 'rgba(246,239,233,.24)', b: 'screen' },
    dark: { f: [['brightness', 0.5, 1], ['contrast', 1.7, 1], ['saturate', 0.5, 1]], o: 'rgba(10,3,4,.4)', b: 'multiply' },
    almighty: { f: [['contrast', 1.25, 1], ['saturate', 1.4, 1], ['hue-rotate', -8, 0, 'deg']], o: 'rgba(215,16,44,.22)', b: 'overlay' },
    phys: { f: [['contrast', 1.2, 1], ['saturate', 0.8, 1]], o: 'rgba(246,239,233,.06)', b: 'screen' },
    heal: { f: [['brightness', 1.1, 1], ['sepia', 0.18, 0]], o: 'rgba(255,214,190,.14)', b: 'screen' },
    buff: { f: [['contrast', 1.12, 1]], o: 'rgba(215,16,44,.1)', b: 'overlay' },
    fear: { f: [['brightness', 0.55, 1], ['saturate', 0.35, 1], ['contrast', 1.3, 1]], o: 'rgba(10,3,4,.45)', b: 'multiply' },
    beat: { f: [['brightness', 0.72, 1], ['saturate', 0.7, 1]], o: 'rgba(10,3,4,.25)', b: 'multiply' }
  };
  const fstr = (g, k) => g.f.map(([n, v, z, u]) => `${n}(${(z + (v - z) * k).toFixed(3)}${u || ''})`).join(' ');
  function grade(kind, dur, k = 1) {
    const st = S(), g = GRADES[kind]; if (!g || st.reduced || !R) return;
    if (st.calm) k *= 0.55;
    const ms = dur * 1000 / spd();
    // the filter only on stage parts with no filter of their own (an animation would replace it), and never in Performance
    if (!st.perf) stage().forEach(el => { if (el.animate && el !== cvB && getComputedStyle(el).filter === 'none') el.animate([{ filter: fstr(g, 0) }, { filter: fstr(g, k), offset: 0.15 }, { filter: fstr(g, k), offset: 0.55 }, { filter: fstr(g, 0) }], { duration: ms, easing: 'ease-out' }); });
    if (R.grade.animate) { R.grade.style.background = g.o; R.grade.style.mixBlendMode = g.b; R.grade.animate([{ opacity: 0 }, { opacity: k, offset: 0.15 }, { opacity: k * 0.8, offset: 0.55 }, { opacity: 0 }], { duration: ms, easing: 'ease-out' }); }
  }
  function flash(col, a = 0.6, dur = 0.22) {
    if (!R || !R.flash.animate || S().calm) return; // Reduce flashes: no full-screen flash at all
    if (a < 0.02) return;
    R.flash.style.background = col;
    R.flash.animate([{ opacity: a }, { opacity: 0 }], { duration: dur * 1000 / spd(), easing: 'ease-out' });
  }
  // the camera: added on top of whatever the stage parts already do (battle.js's bg drift, gothic.js's camera), never replacing it
  const camOn = (frames, opt) => stage().forEach(el => { if (el.animate) { try { el.animate(frames(el), Object.assign({ composite: 'add' }, opt)); } catch (x) {} } });
  function punch(at, k = 1) {
    const st = S(); if (st.reduced || !R) return;
    const dx = (W / 2 - at.x) * 0.04 * k, dy = (H / 2 - at.y) * 0.03 * k, sc = 1 + 0.035 * k, RR = R.root.getBoundingClientRect();
    camOn(el => { const r = el.getBoundingClientRect(), ox = at.x - (r.left - RR.left), oy = at.y - (r.top - RR.top);
      return [{ transform: 'translate(0px,0px) scale(1)' }, { transform: `translate(${(ox + dx).toFixed(1)}px,${(oy + dy).toFixed(1)}px) scale(${sc}) translate(${(-ox).toFixed(1)}px,${(-oy).toFixed(1)}px)`, offset: 0.25 }, { transform: 'translate(0px,0px) scale(1)' }]; },
    { duration: 340 / spd(), easing: 'cubic-bezier(.2,.8,.3,1)' });
  }
  function shake(k = 1) {
    const st = S(); if (st.reduced || st.perf || !st.shake || !R) return;
    const m = 6 * k, fr = [];
    for (let i = 0; i < 6; i++) fr.push({ transform: `translate(${rnd(-m, m).toFixed(1)}px,${rnd(-m * 0.6, m * 0.6).toFixed(1)}px)` });
    fr.push({ transform: 'translate(0px,0px)' });
    camOn(() => fr, { duration: 280 / spd(), easing: 'linear' });
  }
  function hitstop(ms) {
    if (S().reduced || ms <= 0) return;
    freeze = Math.max(freeze, ms / spd()); setFrozen(true); kick();
  }

  /* ── Building blocks ── */
  // the wind-up: a sigil at the hand, motes pulled in; tier 3 also dims the stage for a beat and rings the caster's floor
  const SIGIL = { fire: 'candle', ice: 'frost', elec: 'bolt', wind: 'gust', light: 'lily', dark: 'clock', almighty: 'thread', heal: 'lily', buff: 'clock', fear: 'eye' };
  function sigil(at, style, P, dur, s) {
    add({ dur, draw(c, u, t) {
      const k = E.back(c01(u * 1.6)) * (1 - E.in(c01((u - 0.8) / 0.2))), r = s * k;
      if (r <= 1) return;
      c.translate(at.x, at.y); c.rotate(t * 1.6);
      c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      c.strokeStyle = rgba(P.mid, 0.85); c.lineWidth = 1.6; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
      c.strokeStyle = rgba(P.deep, 0.8); c.setLineDash([3, 5]); c.beginPath(); c.arc(0, 0, r * 0.78, 0, TAU); c.stroke(); c.setLineDash([]);
      c.strokeStyle = rgba(P.core, 0.9); c.lineWidth = 1.4;
      if (style === 'candle') for (let i = 0; i < 5; i++) { const an = i / 5 * TAU; c.save(); c.rotate(-t * 1.6); flame(c, Math.cos(an + t) * r * 0.9, Math.sin(an + t) * r * 0.9 + r * 0.12, r * 0.42, r * 0.11, t + i, P, 0.9); c.restore(); }
      else if (style === 'frost') { for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * 0.7, Math.sin(an) * r * 0.7); c.moveTo(Math.cos(an) * r * 0.4, Math.sin(an) * r * 0.4); c.lineTo(Math.cos(an + 0.4) * r * 0.55, Math.sin(an + 0.4) * r * 0.55); c.stroke(); } }
      else if (style === 'bolt') { for (let i = 0; i < 3; i++) { const an = i / 3 * TAU + t * 3; bolt(c, jag(0, 0, Math.cos(an) * r, Math.sin(an) * r, r * 0.25, 3), P, 0.8, 0.5); } }
      else if (style === 'gust') { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, r * (0.35 + i * 0.18), i * 2, i * 2 + 2.2); c.stroke(); } }
      else if (style === 'lily') { c.rotate(-t * 1.6); lily(c, 0, r * 0.3, r * 0.75, u * 1.4, P, 0.9); }
      else if (style === 'clock') { c.rotate(-t * 1.6); clockFace(c, 0, 0, r * 0.7, u * 1.3, P, 0.9); }
      else if (style === 'thread') { c.strokeStyle = rgba('#d7102c', 0.95); c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 40; i++) { const a2 = i / 40 * TAU; const rr = r * 0.6 * Math.cos(2 * a2); c.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr); } c.stroke(); }
      else if (style === 'eye') { c.rotate(-t * 1.6); eye(c, 0, 0, r * 0.6, bell(u * 1.2), 0.95, P); }
      radial(c, 0, 0, r * 0.9, P.mid, 0.4 * k, 'lighter', true);
    } });
    for (let i = 0; i < pn(12); i++) { const an = rnd(0, TAU), d = s * rnd(1.6, 2.8), life = dur * rnd(0.55, 0.85); emit({ shape: S().calm ? 'soft' : 'glow', x: at.x + Math.cos(an) * d, y: at.y + Math.sin(an) * d, vx: -Math.cos(an) * d / life, vy: -Math.sin(an) * d / life, life, delay: rnd(0, dur * 0.3), size: rnd(2, 4), size1: 1, color: P.mid, fadeIn: 0.06 }); }
  }
  async function windup(c) {
    const P = c.P, tier = c.tier, phys = PHYS.has(c.el);
    c.onPose(phys ? 'attack' : SUPPORT.has(c.el) ? 'support' : 'cast');
    const dur = (tier === 3 ? 0.7 : tier === 2 ? 0.48 : 0.34);
    if (tier === 3) { grade('beat', dur + 0.5, 0.8); ring(c.foot, { r0: 10, r1: 90, col: P.deep, dur: dur + 0.2, flat: true, layer: 'back', w: 3 }); }
    if (!S().skinFx) { await wait(tier === 3 ? dur : 0.12); return; } // Outfit effects off: no glow at the hand (as castCharge)
    if (phys) { // a glint along the blade / fist, no sigil
      add({ dur: dur * 0.9, draw(cc, u) { const x = c.from.x, y = c.from.y, s = 28 * bell(u) * (tier === 3 ? 1.6 : 1); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = P.core; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x - s, y); cc.lineTo(x + s, y); cc.moveTo(x, y - s * 0.6); cc.lineTo(x, y + s * 0.6); cc.stroke(); radial(cc, x, y, s, P.deep, 0.5); } });
    } else sigil(c.from, SIGIL[c.el] || 'clock', P, dur + 0.15, (c.from.r || 22) * (tier === 3 ? 1.9 : tier === 2 ? 1.45 : 1.1));
    await wait(dur);
  }
  function ring(at, o) {
    const r0 = o.r0 || 6, r1 = o.r1 || 80, dur = o.dur || 0.4;
    add({ dur, layer: o.layer, delay: o.delay, draw(c, u) {
      const r = lerp(r0, r1, E.out(u)), a = (1 - u) * (o.a || 0.9);
      c.globalCompositeOperation = o.blend || 'lighter'; c.globalAlpha = a; c.strokeStyle = o.col; c.lineWidth = (o.w || 3) * (1 - u * 0.6);
      c.beginPath(); if (o.flat) c.ellipse(at.x, at.y, r, r * 0.26, 0, 0, TAU); else c.arc(at.x, at.y, r, 0, TAU); c.stroke();
    } });
  }
  // travel from the hand to a target; resolves on arrival
  function travel(from, to, o) {
    const dur = o.dur || 0.3, P = o.P, arc = o.arc || 0, kind = o.kind;
    const mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2 + arc * Math.hypot(to.x - from.x, to.y - from.y);
    const at = u => { const v = 1 - u; return [v * v * from.x + 2 * v * u * mx + u * u * to.x, v * v * from.y + 2 * v * u * my + u * u * to.y]; };
    const trail = [];
    const pts = kind === 'bolt' ? jag(from.x, from.y, to.x, to.y, Math.hypot(to.x - from.x, to.y - from.y) * 0.12, 5) : null;
    return new Promise(res => add({ dur, end: res, delay: o.delay, draw(c, u, t) {
      const k = kind === 'shard' || kind === 'needle' ? E.in(u) * 0.6 + u * 0.4 : u, [x, y] = at(k);
      trail.push([x, y]); if (trail.length > 10) trail.shift();
      if (kind === 'bolt') { bolt(c, pts, P, 1, o.w || 1, E.out(u)); radial(c, x, y, 26, P.mid, 0.7, 'lighter', true); return; }
      if (kind === 'thread') { // a red thread unspooling, slack, then pulled taut
        const sag = (1 - E.out(u)) * 60;
        c.globalCompositeOperation = 'source-over'; c.strokeStyle = '#d7102c'; c.lineWidth = 2.4; c.lineCap = 'round'; c.globalAlpha = 1;
        c.beginPath(); c.moveTo(from.x, from.y); c.quadraticCurveTo((from.x + x) / 2, (from.y + y) / 2 + sag, x, y); c.stroke();
        c.strokeStyle = 'rgba(246,239,233,.5)'; c.lineWidth = 0.8; c.stroke();
        radial(c, x, y, 12, '#ff5a5f', 0.8, 'lighter', true); return;
      }
      if (trail.length > 1) { c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (let i = 1; i < trail.length; i++) { c.globalAlpha = i / trail.length * 0.7; c.strokeStyle = P.mid; c.lineWidth = (o.size || 10) * i / trail.length; c.beginPath(); c.moveTo(trail[i - 1][0], trail[i - 1][1]); c.lineTo(trail[i][0], trail[i][1]); c.stroke(); } }
      const an = trail.length > 1 ? Math.atan2(y - trail[trail.length - 2][1], x - trail[trail.length - 2][0]) : 0, s = o.size || 10;
      if (kind === 'ember') { flame(c, x, y + s * 0.5, s * 2, s * 0.6, t, P, 1); radial(c, x, y, s * 2.4, P.mid, 0.6, 'lighter', true); if (Math.random() < 0.6) emit({ x, y, vx: rnd(-40, 40), vy: rnd(-90, -30), life: 0.4, size: rnd(1.5, 3), size1: 0.3, color: pick([P.mid, P.deep]), drag: 1 }); }
      else if (kind === 'shard') { c.save(); c.translate(x, y); c.rotate(an); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const g = c.createLinearGradient(-s * 2, 0, s * 1.4, 0); g.addColorStop(0, 'rgba(142,164,173,.3)'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.beginPath(); c.moveTo(s * 1.6, 0); c.lineTo(0, s * 0.35); c.lineTo(-s * 2, 0); c.lineTo(0, -s * 0.35); c.closePath(); c.fill(); c.restore(); if (Math.random() < 0.5) emit({ shape: 'flake', x, y, vx: rnd(-30, 30), vy: rnd(-30, 30), life: 0.5, size: rnd(2, 4), size1: 1, color: '#f6efe9', vr: 4 }); }
      else if (kind === 'orb') { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#0a0304'; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.strokeStyle = '#d7102c'; c.lineWidth = 2; c.stroke(); if (Math.random() < 0.7) emit({ shape: 'drop', blend: 'source-over', x, y, vx: rnd(-30, 30), vy: rnd(10, 60), ay: 300, life: 0.4, size: rnd(1.5, 3.5), size1: 0.5, color: pick(['#0a0304', '#2a0509', '#8f0b1f']) }); }
      else if (kind === 'blade') { c.save(); c.translate(x, y); c.rotate(an); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1; c.strokeStyle = P.core; c.lineWidth = 3; c.beginPath(); c.arc(-s, 0, s * 2, -1, 1); c.stroke(); c.strokeStyle = rgba(P.deep, 0.7); c.lineWidth = 7; c.stroke(); c.restore(); }
      else if (kind === 'needle') { c.save(); c.translate(x, y); c.rotate(an); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1; c.strokeStyle = P.core; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-s * 4, 0); c.lineTo(s, 0); c.stroke(); c.restore(); radial(c, x, y, s, P.deep, 0.5); }
      else radial(c, x, y, s * 2, P.mid, 1, 'lighter', true); // mote
    } }));
  }
  function pillar(t, P, o = {}) {
    const dur = o.dur || 0.9, w = t.w * (o.w || 0.45), h = o.h || t.h * 1.6;
    add({ dur, draw(c, u, tt) {
      const up = E.out(c01(u / 0.3)), a = (1 - E.in(c01((u - 0.55) / 0.45))) * (o.a || 1);
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
      const x = t.x, y0 = t.fy, y1 = t.fy - h * up, ww = w * (0.8 + 0.2 * Math.sin(tt * 30));
      const g = c.createLinearGradient(x - ww / 2, 0, x + ww / 2, 0);
      g.addColorStop(0, rgba(P.deep, 0)); g.addColorStop(0.25, rgba(P.deep, 0.6)); g.addColorStop(0.5, rgba(S().calm ? P.mid : P.core, 0.9)); g.addColorStop(0.75, rgba(P.deep, 0.6)); g.addColorStop(1, rgba(P.deep, 0));
      c.fillStyle = g; c.fillRect(x - ww / 2, y1, ww, y0 - y1);
      if (o.flames) for (let i = 0; i < 5; i++) flame(c, x + (i - 2) * ww * 0.18, y0 - (y0 - y1) * (i % 2 ? 0.35 : 0.2), (y0 - y1) * 0.5, ww * 0.16, tt + i, P, a * 0.8);
      radial(c, x, y1, ww * 0.8, P.mid, a * 0.6);
      if (Math.random() < 0.5) emit({ x: x + rnd(-ww / 2, ww / 2), y: y0 - rnd(0, y0 - y1), vx: rnd(-20, 20), vy: rnd(-260, -120), life: 0.5, size: rnd(1.5, 3), size1: 0.3, color: pick([P.mid, P.core, P.deep]) });
    } });
    add({ dur: dur * 0.9, layer: 'back', draw(c, u) { radial(c, t.x, t.fy, t.w * 0.7, P.deep, 0.8 * bell(u)); c.globalCompositeOperation = 'lighter'; c.globalAlpha = bell(u) * 0.8; c.strokeStyle = P.mid; c.lineWidth = 2; c.beginPath(); c.ellipse(t.x, t.fy, t.w * 0.5 * E.out(u * 2), t.w * 0.12, 0, 0, TAU); c.stroke(); } });
  }
  // a lingering patch on the floor under a Shadow (back canvas): embers, frost, ink, wax, static, petals, scorch
  function patch(t, kind, dur = 2.4) {
    const P = PAL[kind === 'embers' || kind === 'scorch' ? 'fire' : kind === 'frost' ? 'ice' : kind === 'static' ? 'elec' : kind === 'wax' || kind === 'petals' ? 'light' : 'dark'];
    const rx = t.w * 0.55, ry = t.w * 0.13, seeds = Array.from({ length: 8 }, () => [rnd(-1, 1), rnd(-1, 1), rnd(0, TAU), rnd(0.4, 1)]);
    add({ dur, layer: 'back', draw(c, u, tt) {
      const a = Math.min(1, u * 6) * (1 - E.in(u));
      if (kind === 'ink' || kind === 'scorch') { c.globalCompositeOperation = 'source-over'; c.globalAlpha = a * 0.85; c.fillStyle = kind === 'ink' ? '#0a0304' : 'rgba(20,6,4,.9)'; c.beginPath(); c.ellipse(t.x, t.fy, rx * (1 + 0.1 * E.out(u)), ry, 0, 0, TAU); c.fill(); if (kind === 'ink') { c.strokeStyle = 'rgba(143,11,31,.8)'; c.lineWidth = 1.5; c.stroke(); } }
      if (kind === 'embers' || kind === 'scorch') { radial(c, t.x, t.fy, rx, P.deep, a * 0.55); seeds.forEach(s => radial(c, t.x + s[0] * rx * 0.8, t.fy + s[1] * ry * 0.7, 6 + 4 * Math.sin(tt * 6 + s[2]), P.mid, a * s[3] * (0.5 + 0.5 * Math.sin(tt * 9 + s[2])), 'lighter', true)); if (!S().perf && Math.random() < 0.12) emit({ layer: 'front', x: t.x + rnd(-rx, rx) * 0.7, y: t.fy, vx: rnd(-10, 10), vy: rnd(-70, -30), life: rnd(0.6, 1.1), size: rnd(1, 2.2), size1: 0.3, color: P.mid, drag: 0.3 }); }
      if (kind === 'frost') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * 0.55; c.fillStyle = 'rgba(223,231,234,.35)'; c.beginPath(); c.ellipse(t.x, t.fy, rx, ry, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; seeds.forEach(s => { const x = t.x + s[0] * rx * 0.85, y = t.fy + s[1] * ry * 0.6; c.beginPath(); c.moveTo(x - 6 * s[3], y); c.lineTo(x + 6 * s[3], y); c.moveTo(x, y - 4 * s[3]); c.lineTo(x, y + 4 * s[3]); c.stroke(); }); }
      if (kind === 'wax' || kind === 'petals') { radial(c, t.x, t.fy, rx, P.deep, a * 0.4); if (kind === 'petals') seeds.forEach(s => { c.save(); c.globalAlpha = a * 0.9; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#f6efe9'; c.translate(t.x + s[0] * rx * 0.8, t.fy + s[1] * ry * 0.6); c.rotate(s[2]); c.beginPath(); c.ellipse(0, 0, 7 * s[3], 2.6 * s[3], 0, 0, TAU); c.fill(); c.restore(); }); }
      if (kind === 'static') { radial(c, t.x, t.fy, rx * 0.8, P.deep, a * 0.35); if (Math.random() < 0.3) { const x = t.x + rnd(-rx, rx) * 0.7; bolt(c, jag(x, t.fy, x + rnd(-24, 24), t.fy - rnd(6, 22), 6, 2), P, a * 0.8, 0.45); } }
    } });
  }
  // something that crosses the row from the caster's side to the far side; onReach(i) fires as its front passes each target
  function sweep(c, kind, dur, onReach) {
    const P = c.P, x0 = c.row.x0, x1 = c.row.x1, y = c.row.fy, top = c.row.top, hit = new Set();
    const lines = Array.from({ length: pn(28) }, () => [rnd(0, 1), rnd(top, y), rnd(0.5, 1), rnd(0, TAU)]);
    return new Promise(res => add({ dur, end: res, draw(cc, u, t) {
      const fx = lerp(x0, x1, E.inOut(u)), tail = 0.35 * (x1 - x0), fade = 1 - E.in(c01((u - 0.82) / 0.18));
      c.T.forEach((tg, i) => { if (!hit.has(i) && fx >= tg.x) { hit.add(i); onReach(i); } });
      if (kind === 'fire') { for (let i = 0; i < 14; i++) { const x = fx - (i / 14) * tail, k = 1 - i / 14; flame(cc, x + Math.sin(i * 3.1) * 8, y + 6, (y - top) * 0.55 * k * (0.7 + 0.3 * Math.sin(t * 9 + i)), 22 * k + 6, t + i, P, fade * (0.5 + 0.5 * k)); } radial(cc, fx, y - 40, 120, P.mid, 0.4 * fade); if (Math.random() < 0.8) burst(fx, y - rnd(0, 120), 2, { color: [P.mid, P.deep], min: 60, max: 200, ay: -200, l1: 0.6 }); }
      else if (kind === 'snow' || kind === 'gale') { cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; lines.forEach(l => { const x = fx - l[0] * tail * 1.4, yy = l[1] + Math.sin(t * 4 + l[3]) * (kind === 'gale' ? 18 : 4); cc.globalAlpha = fade * l[2] * 0.7; cc.strokeStyle = kind === 'snow' ? '#f6efe9' : pick([P.mid, P.core]); cc.lineWidth = kind === 'snow' ? 1.6 : 1.2; cc.beginPath(); if (kind === 'gale') cc.arc(x, yy, 40 * l[2], -0.4, 0.9); else { cc.moveTo(x - 60 * l[2], yy - 10); cc.lineTo(x, yy); } cc.stroke(); }); radial(cc, fx - tail * 0.3, (top + y) / 2, (y - top) * 0.7, kind === 'snow' ? '#dfe7ea' : '#cdbfb6', 0.28 * fade); if (Math.random() < 0.7) emit({ shape: kind === 'snow' ? 'flake' : pick(['petal', 'ash']), blend: kind === 'snow' ? 'lighter' : 'source-over', x: fx, y: rnd(top, y), vx: rnd(300, 600), vy: rnd(-40, 60), drag: 1.2, life: 0.8, size: rnd(2, 5), size1: 1.5, color: kind === 'snow' ? '#ffffff' : pick(['#8f0b1f', '#f6efe9', '#4a3a36']), vr: rnd(-8, 8) }); }
      else if (kind === 'ink') { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = fade * 0.92; cc.fillStyle = '#0a0304'; cc.beginPath(); cc.moveTo(x0, y + 20); for (let x = x0; x <= fx; x += 14) cc.lineTo(x, y - (y - top) * 0.6 * c01((fx - x) / tail + 0.1) * (0.8 + 0.2 * Math.sin(x * 0.05 + t * 8)) * (1 - c01((fx - x) / (x1 - x0)) * 0.6)); cc.lineTo(fx, y + 20); cc.closePath(); cc.fill(); cc.strokeStyle = '#d7102c'; cc.lineWidth = 2.2; cc.stroke(); }
      else if (kind === 'light') { cc.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x = fx - i * tail / 7, k = 1 - i / 7; const g = cc.createLinearGradient(0, 0, 0, y); g.addColorStop(0, rgba(P.mid, 0)); g.addColorStop(0.5, rgba(P.mid, 0.5 * k * fade)); g.addColorStop(1, rgba(P.core, 0.7 * k * fade)); cc.fillStyle = g; cc.globalAlpha = 1; cc.fillRect(x - 10 * k, 0, 20 * k, y); } if (Math.random() < 0.5) emit({ shape: 'petal', blend: 'source-over', x: fx + rnd(-30, 30), y: rnd(0, top), vx: rnd(-20, 20), vy: rnd(60, 140), life: 1.2, size: rnd(3, 6), size1: 3, color: '#f6efe9', vr: rnd(-3, 3), drag: 0.4 }); }
      else if (kind === 'quake') { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = fade; cc.strokeStyle = P.core; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x0, y); for (let x = x0; x <= fx; x += 18) cc.lineTo(x, y + Math.sin(x * 0.7) * 5); cc.stroke(); if (Math.random() < 0.9) burst(fx, y, 3, { color: ['#4a3a36', '#8a7a6a', P.mid], shape: 'ash', blend: 'source-over', ang: -Math.PI / 2, spread: 1.4, min: 80, max: 260, ay: 600 }); }
      else if (kind === 'thread') { cc.globalCompositeOperation = 'source-over'; cc.lineCap = 'round'; for (let i = 0; i < 4; i++) { const yy = lerp(top + 30, y - 10, i / 3); cc.globalAlpha = fade; cc.strokeStyle = '#d7102c'; cc.lineWidth = 2.2; cc.beginPath(); cc.moveTo(x0, yy + Math.sin(i) * 10); cc.quadraticCurveTo((x0 + fx) / 2, yy + 30 * (1 - u), fx, yy); cc.stroke(); } }
    } }));
  }
  // the impact: Kat's sheet through fx.js, sparks, the reaction, hitstop, the grade, a camera punch and the floor afterglow
  function impact(c, i, o = {}) {
    const t = c.T[i], P = c.P, F = window.FemcFX;
    if (c.sheet) { try { c.sheet(i, o.sheet !== false); } catch (x) {} } // battle.js's own hit effect for this event (Kat's sheet), or only its extras (Light)
    else if (o.sheet !== false && F && c.sheetKind) F.play(c.sheetKind, { x: t.x, y: t.y, w: t.w, h: t.h }, Object.assign({ by: c.by, heavy: !!o.heavy, small: !!o.small }, c.sheetOpts || {}));
    if (o.sparks !== false) burst(t.x, t.y, o.n || (o.heavy ? 16 : 10), { color: [P.mid, P.deep, P.core], min: 120, max: o.heavy ? 520 : 360 });
    if (o.flash) flash(o.flashCol || P.mid, o.flash);
    if (o.stop) hitstop(o.stop);
    if (o.punch) punch(t, o.punch);
    if (o.shake) shake(o.shake);
    if (o.grade) grade(o.grade, o.gradeDur || 0.9, o.gradeK || 1);
    if (o.patch) patch(t, o.patch, o.patchDur);
    c.onHit(i, !!(o.heavy || o.stop));
  }
  // stagger: each target in turn, gap seconds apart
  async function each(c, gap, fn) { for (let i = 0; i < c.T.length; i++) { fn(i); if (i < c.T.length - 1) await wait(gap); } }

  /* ── The recipes: per element, three tiers, two variants each ── */
  const RECIPES = {
    async fire(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'ember', P, dur: 0.34, arc: -0.22, size: 8 }); impact(c, 0, { small: true, stop: 40, patch: 'embers', patchDur: 1.4, grade: 'fire', gradeK: 0.35 }); }
        else { // a match struck on the Shadow: a scratch of sparks, then the flame catches
          add({ dur: 0.2, draw(cc, u) { const x = lerp(t.x - t.w * 0.4, t.x + t.w * 0.2, u); radial(cc, x, t.y + 10, 14, P.core, 1, 'lighter', true); } });
          for (let k = 0; k < 4; k++) burst(lerp(t.x - t.w * 0.4, t.x + t.w * 0.2, k / 3), t.y + 10, 3, { color: [P.core, P.mid], min: 80, max: 220, delay: 0.05 * k });
          await wait(0.2);
          add({ dur: 0.9, draw(cc, u, tt) { flame(cc, t.x, t.y + 30, 90 * E.back(c01(u * 2.5)) * (1 - E.in(c01((u - 0.6) / 0.4))), 18, tt, P, 1); } });
          impact(c, 0, { small: true, stop: 40, patch: 'embers', patchDur: 1.4, grade: 'fire', gradeK: 0.35 });
        }
      } else if (c.tier === 2) {
        if (c.v === 'A') { ring({ x: t.x, y: t.fy }, { r0: 4, r1: t.w * 0.7, col: P.deep, dur: 0.35, flat: true, layer: 'back', w: 4 }); await wait(0.25); pillar(t, P, { dur: 1, flames: true }); await wait(0.12); impact(c, 0, { stop: 75, punch: 0.6, patch: 'embers', grade: 'fire', gradeK: 0.7 }); }
        else { // a candelabra: three funeral candles rise round it, lean in, and their flames meet
          const xs = [-0.55, 0, 0.55];
          add({ dur: 1.0, layer: 'back', draw(cc, u, tt) { xs.forEach((dx, k) => { const lean = E.in(c01((u - 0.35) / 0.25)); cc.save(); cc.translate(t.x + dx * t.w, t.fy); cc.rotate(-dx * 0.5 * lean); candle(cc, 0, 0, 60 * E.back(c01(u * 3 - k * 0.2)), tt + k, P, 1 - E.in(c01((u - 0.75) / 0.25))); cc.restore(); }); } });
          await wait(0.5); pillar(t, P, { dur: 0.7, w: 0.3, flames: true }); impact(c, 0, { stop: 70, punch: 0.6, patch: 'embers', grade: 'fire', gradeK: 0.7 });
        }
      } else {
        grade('fire', 1.8, 1);
        if (c.v === 'A') await sweep(c, 'fire', 1.0, i => impact(c, i, { heavy: true, stop: 55, patch: 'embers', patchDur: 3 }));
        else { // a rain of burning wax across the row, then each Shadow catches in turn
          for (let k = 0; k < pn(26); k++) { const x = rnd(c.row.x0, c.row.x1), d = rnd(0, 0.6); add({ dur: 0.35, delay: d, draw(cc, u, tt) { const y = lerp(-20, c.row.fy, E.in(u)); flame(cc, x, y, 26, 6, tt, P, 1); if (u > 0.97) burst(x, c.row.fy, 3, { color: [P.mid, P.deep], min: 50, max: 160, ang: -Math.PI / 2, spread: 1.5 }); } }); }
          await wait(0.7);
          await each(c, 0.16, i => { pillar(c.T[i], P, { dur: 0.7, w: 0.35, flames: true }); impact(c, i, { heavy: true, stop: 50, patch: 'embers', patchDur: 3 }); });
        }
        punch(c.mid, 0.8); shake(1);
      }
    },
    async ice(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const spikes = (tg, n, h, dur, delay = 0) => { const sp = Array.from({ length: n }, (_, k) => [lerp(-0.5, 0.5, n > 1 ? k / (n - 1) : 0.5) + rnd(-0.08, 0.08), rnd(0.55, 1), rnd(-0.35, 0.35)]);
        add({ dur, delay, draw(cc, u) { const g = E.back(c01(u * 3)), a = 1 - E.in(c01((u - 0.7) / 0.3)); sp.forEach(s => { const x = tg.x + s[0] * tg.w, hh = h * s[1] * g; cc.save(); cc.translate(x, tg.fy); cc.rotate(s[2]); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; const gr = cc.createLinearGradient(0, 0, 0, -hh); gr.addColorStop(0, 'rgba(142,164,173,.75)'); gr.addColorStop(1, 'rgba(255,255,255,.95)'); cc.fillStyle = gr; cc.beginPath(); cc.moveTo(-hh * 0.12, 0); cc.lineTo(0, -hh); cc.lineTo(hh * 0.12, 0); cc.fill(); cc.strokeStyle = 'rgba(255,255,255,.8)'; cc.lineWidth = 1; cc.stroke(); cc.restore(); }); } }); };
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'shard', P, dur: 0.26, arc: -0.08, size: 12 }); burst(t.x, t.y, 10, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 140, max: 380, s0: 3, s1: 6 }); impact(c, 0, { small: true, stop: 40, patch: 'frost', patchDur: 1.6, grade: 'ice', gradeK: 0.35 }); }
        else { spikes(t, 3, t.h * 0.45, 0.8); await wait(0.12); impact(c, 0, { small: true, stop: 40, patch: 'frost', patchDur: 1.6, grade: 'ice', gradeK: 0.35 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { const v = [-0.25, 0, 0.25].map((dy, k) => travel({ x: c.from.x, y: c.from.y + dy * 60 }, { x: t.x + rnd(-10, 10), y: t.y + dy * t.h * 0.4 }, { kind: 'shard', P, dur: 0.3, delay: k * 0.07, arc: dy * 0.3, size: 12 })); await Promise.all(v); spikes(t, 5, t.h * 0.7, 0.9); impact(c, 0, { stop: 70, punch: 0.5, patch: 'frost', grade: 'ice', gradeK: 0.7 }); }
        else { // a coffin of ice closes round it, holds, and cracks
          add({ dur: 1.0, draw(cc, u) { const g = E.out(c01(u * 2.5)), a = 1 - E.in(c01((u - 0.7) / 0.3)), w = t.w * 0.75, h = t.h * 0.95 * g; cc.globalAlpha = a * 0.55; cc.globalCompositeOperation = 'lighter'; cc.fillStyle = 'rgba(223,231,234,.35)'; cc.fillRect(t.x - w / 2, t.fy - h, w, h); cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.6; cc.strokeRect(t.x - w / 2, t.fy - h, w, h); if (u > 0.5) cracks(cc, t.x, t.y, t.w * 0.6 * E.out((u - 0.5) * 2), 7, a); } });
          await wait(0.5); burst(t.x, t.y, 16, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 160, max: 420, s0: 3, s1: 7 }); impact(c, 0, { stop: 80, punch: 0.6, patch: 'frost', grade: 'ice', gradeK: 0.7 });
        }
      } else {
        grade('ice', 2, 1);
        if (c.v === 'A') await sweep(c, 'snow', 1.1, i => { spikes(c.T[i], 4, c.T[i].h * 0.6, 0.9); impact(c, i, { heavy: true, stop: 50, patch: 'frost', patchDur: 3.2 }); });
        else { // a glacier: a line of spikes erupts along the floor, Shadow to Shadow
          const n = 9; for (let k = 0; k < n; k++) { const x = lerp(c.row.x0, c.row.x1, k / (n - 1)); spikes({ x, fy: c.row.fy + rnd(-4, 4), w: 40 }, 2, rnd(50, 110), 0.9, k * 0.07); }
          await each(c, 0.2, i => impact(c, i, { heavy: true, stop: 50, patch: 'frost', patchDur: 3.2 }));
        }
        punch(c.mid, 0.6); shake(0.6);
      }
    },
    async elec(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const sky = (tg, w = 1, delay = 0) => { const pts = jag(tg.x + rnd(-60, 60), -10, tg.x, tg.y, 50, 5); add({ dur: 0.32, delay, draw(cc, u) { bolt(cc, pts, P, 1 - u * 0.8, w, Math.min(1, u * 5)); } }); };
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'bolt', P, dur: 0.12, w: 0.8 }); impact(c, 0, { small: true, stop: 40, flash: 0.2, flashCol: '#ff5a5f', patch: 'static', patchDur: 1.2, grade: 'elec', gradeK: 0.4, gradeDur: 0.5 }); }
        else { sky(t, 0.8); await wait(0.06); impact(c, 0, { small: true, stop: 40, flash: 0.2, flashCol: '#ff5a5f', patch: 'static', patchDur: 1.2, grade: 'elec', gradeK: 0.4, gradeDur: 0.5 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'bolt', P, dur: 0.12, w: 1.3 }); for (let k = 0; k < 4; k++) { const an = rnd(0, TAU), pts = jag(t.x, t.y, t.x + Math.cos(an) * t.w, t.y + Math.sin(an) * t.h * 0.6, 20, 3); add({ dur: 0.3, delay: 0.03 * k, draw(cc, u) { bolt(cc, pts, P, 1 - u, 0.6, Math.min(1, u * 4)); } }); } impact(c, 0, { stop: 70, punch: 0.6, flash: 0.35, flashCol: '#ff5a5f', patch: 'static', grade: 'elec', gradeK: 0.7, gradeDur: 0.6 }); }
        else { // a cage: four bolts from the corners of the dark meet on it
          [[-1, -1], [1, -1], [-1.3, 0.2], [1.3, 0.2]].forEach(([dx, dy], k) => { const pts = jag(t.x + dx * t.w * 1.2, t.y + dy * t.h, t.x, t.y, 30, 4); add({ dur: 0.36, delay: k * 0.05, draw(cc, u) { bolt(cc, pts, P, 1 - u * 0.7, 0.9, Math.min(1, u * 4)); } }); });
          await wait(0.2); impact(c, 0, { stop: 80, punch: 0.6, flash: 0.35, flashCol: '#ff5a5f', patch: 'static', grade: 'elec', gradeK: 0.7, gradeDur: 0.6 });
        }
      } else {
        grade('elec', 1.6, 1);
        if (c.v === 'A') { // the storm: a red sky flash, then bolts fall on each in turn
          flash('#d7102c', 0.45, 0.3); await wait(0.15);
          await each(c, 0.13, i => { sky(c.T[i], 1.6); sky(c.T[i], 0.7, 0.05); impact(c, i, { heavy: true, stop: 45, flash: 0.25, flashCol: '#ffffff', patch: 'static', patchDur: 2.6 }); });
        } else { // a bolt that leaves her hand and chains Shadow to Shadow
          let prev = c.from;
          for (let i = 0; i < c.T.length; i++) { await travel(prev, c.T[i], { kind: 'bolt', P, dur: 0.1, w: 1.4 }); impact(c, i, { heavy: true, stop: 50, flash: 0.22, flashCol: '#ff5a5f', patch: 'static', patchDur: 2.6 }); prev = c.T[i]; }
        }
        punch(c.mid, 0.9); shake(1.2);
      }
    },
    async wind(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const twister = (tg, dur, s) => add({ dur, draw(cc, u, tt) { const a = bell(u); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; for (let k = 0; k < 9; k++) { const yy = tg.fy - k * tg.h * 0.13 * s, r = (10 + k * 7) * s; cc.globalAlpha = a * (0.4 + k * 0.05); cc.strokeStyle = k % 3 ? P.mid : P.core; cc.lineWidth = 1.4; cc.beginPath(); cc.ellipse(tg.x + Math.sin(tt * 6 + k) * 6, yy, r, r * 0.25, 0, tt * 12 + k, tt * 12 + k + 4); cc.stroke(); } if (Math.random() < 0.5) emit({ shape: pick(['petal', 'ash']), blend: 'source-over', x: tg.x + rnd(-30, 30) * s, y: tg.fy - rnd(0, tg.h * s), vx: rnd(-200, 200), vy: rnd(-200, -60), life: 0.7, size: rnd(2, 4), size1: 1.5, color: pick(['#8f0b1f', '#f6efe9', '#4a3a36']), vr: 9, drag: 1.4 }); } });
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'blade', P, dur: 0.26, arc: -0.12, size: 14 }); impact(c, 0, { small: true, stop: 35, grade: 'wind', gradeK: 0.4 }); }
        else { twister(t, 0.7, 0.6); await wait(0.15); impact(c, 0, { small: true, stop: 35, grade: 'wind', gradeK: 0.4 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { twister(t, 1.1, 1.2); await wait(0.25); impact(c, 0, { stop: 65, punch: 0.5, grade: 'wind', gradeK: 0.7, patch: 'petals', patchDur: 2 }); }
        else { const v = [-0.3, 0.1, 0.35].map((a2, k) => travel(c.from, { x: t.x, y: t.y + (k - 1) * 20 }, { kind: 'blade', P, dur: 0.28, delay: k * 0.08, arc: a2, size: 14 })); await Promise.all(v); impact(c, 0, { stop: 65, punch: 0.5, grade: 'wind', gradeK: 0.7, patch: 'petals', patchDur: 2 }); }
      } else {
        grade('wind', 1.8, 1);
        if (c.v === 'A') await sweep(c, 'gale', 1.0, i => impact(c, i, { heavy: true, stop: 45, patch: 'petals', patchDur: 3 }));
        else { c.T.forEach(tg => twister(tg, 1.3, 1)); await wait(0.3); await each(c, 0.14, i => impact(c, i, { heavy: true, stop: 45, patch: 'petals', patchDur: 3 })); }
        punch(c.mid, 0.6); shake(0.5);
      }
    },
    async light(c) { // Equinox Light: bone-white, funeral lilies and candles, a cracked halo (no sheet: Equinox has no base light one)
      const P = c.P, t = c.T[0];
      await windup(c);
      const beam = (tg, w, dur) => add({ dur, draw(cc, u) { const a = bell(u), ww = tg.w * w * (1 - u * 0.4); const g = cc.createLinearGradient(tg.x - ww / 2, 0, tg.x + ww / 2, 0); g.addColorStop(0, rgba(P.mid, 0)); g.addColorStop(0.5, rgba(S().calm ? P.mid : P.core, 0.85)); g.addColorStop(1, rgba(P.mid, 0)); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = g; cc.fillRect(tg.x - ww / 2, 0, ww, tg.fy); radial(cc, tg.x, tg.y, tg.w * 0.8, P.mid, a * 0.5); } });
      const haloOn = (tg, dur, rx) => add({ dur, draw(cc, u) { const drop = E.out(c01(u * 2)), cr = c01((u - 0.45) * 3); halo(cc, tg.x, lerp(tg.y - tg.h * 0.95, tg.y - tg.h * 0.55, drop), rx, u, P, 1 - E.in(c01((u - 0.7) / 0.3)), cr); if (cr > 0) cracks(cc, tg.x, tg.y - tg.h * 0.55, rx * 0.6 * cr, 5, 0.7 * (1 - u)); } });
      const lilyOn = (tg, dur, s) => add({ dur, draw(cc, u) { lily(cc, tg.x, tg.y + tg.h * 0.1, s, u * 2, P, 1 - E.in(c01((u - 0.6) / 0.4))); } });
      const lightHit = (i, o) => { const tg = c.T[i]; burst(tg.x, tg.y, o.heavy ? 18 : 10, { shape: 'petal', blend: 'source-over', color: ['#f6efe9', '#e9d3b4', '#ffffff'], min: 80, max: 300, ay: 120, s0: 3, s1: 6, size1: 2 }); impact(c, i, Object.assign({ sheet: false, flashCol: '#f6efe9' }, o)); };
      if (c.tier === 1) {
        if (c.v === 'A') { lilyOn(t, 0.8, 34); await wait(0.3); beam(t, 0.35, 0.4); lightHit(0, { stop: 40, flash: 0.15, patch: 'petals', patchDur: 1.6, grade: 'light', gradeK: 0.35 }); }
        else { haloOn(t, 0.75, t.w * 0.28); await wait(0.36); beam(t, 0.3, 0.35); lightHit(0, { stop: 40, flash: 0.15, patch: 'wax', patchDur: 1.6, grade: 'light', gradeK: 0.35 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { // a ring of funeral candles round it, the flames lean in and a bone column rises
          const n = 6; add({ dur: 1.2, layer: 'back', draw(cc, u, tt) { for (let k = 0; k < n; k++) { const an = k / n * TAU, x = t.x + Math.cos(an) * t.w * 0.55, y = t.fy + Math.sin(an) * t.w * 0.14; candle(cc, x, y, 34 * E.back(c01(u * 3 - k * 0.1)), tt + k, P, 1 - E.in(c01((u - 0.75) / 0.25)), 1 + E.in(c01((u - 0.35) / 0.2))); } } });
          await wait(0.5); pillar(t, P, { dur: 0.8, w: 0.4 }); lightHit(0, { stop: 75, punch: 0.6, flash: 0.3, patch: 'wax', grade: 'light', gradeK: 0.7 });
        } else { haloOn(t, 1.0, t.w * 0.42); lilyOn(t, 1.0, 46); await wait(0.48); beam(t, 0.6, 0.55); lightHit(0, { stop: 75, punch: 0.6, flash: 0.3, patch: 'petals', grade: 'light', gradeK: 0.7 }); }
      } else {
        grade('light', 2, 1);
        if (c.v === 'A') { // a great cracked halo over the whole row, then a curtain of light pours across it
          add({ dur: 1.7, draw(cc, u) { const cx = (c.row.x0 + c.row.x1) / 2, rx = (c.row.x1 - c.row.x0) * 0.46, cr = c01((u - 0.3) * 2.5); halo(cc, cx, c.row.top - 30 + 20 * E.out(u), rx, u, P, bell(c01(u * 1.2)), cr); } });
          await wait(0.45); await sweep(c, 'light', 0.9, i => lightHit(i, { heavy: true, stop: 50, flash: 0.2, patch: 'petals', patchDur: 3.2 }));
        } else { // a procession of candles flares along the floor, then lilies open on each
          const n = 10; add({ dur: 1.6, layer: 'back', draw(cc, u, tt) { for (let k = 0; k < n; k++) { const x = lerp(c.row.x0, c.row.x1, k / (n - 1)), on = c01(u * 3 - k * 0.12); candle(cc, x, c.row.fy + 12 + (k % 2) * 8, 40 * E.back(on), tt + k, P, 1 - E.in(c01((u - 0.8) / 0.2)), on); } } });
          await wait(0.55); await each(c, 0.18, i => { lilyOn(c.T[i], 0.8, 44); beam(c.T[i], 0.4, 0.4); lightHit(i, { heavy: true, stop: 50, flash: 0.18, patch: 'wax', patchDur: 3.2 }); });
        }
        punch(c.mid, 0.7); shake(0.5);
      }
    },
    async dark(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const tendrils = (tg, n, h, dur) => { const s = Array.from({ length: n }, () => [rnd(-0.45, 0.45), rnd(0.6, 1), rnd(0, TAU)]); add({ dur, draw(cc, u, tt) { const g = E.out(c01(u * 2.2)), a = 1 - E.in(c01((u - 0.65) / 0.35)); cc.globalCompositeOperation = 'source-over'; cc.lineCap = 'round'; s.forEach(q => { const x0 = tg.x + q[0] * tg.w, L = h * q[1] * g; cc.globalAlpha = a; cc.strokeStyle = '#0a0304'; cc.lineWidth = 7; cc.beginPath(); cc.moveTo(x0, tg.fy); for (let k = 1; k <= 8; k++) { const f = k / 8; cc.lineTo(x0 + Math.sin(f * 5 + tt * 6 + q[2]) * 10 * f, tg.fy - L * f); } cc.stroke(); cc.strokeStyle = 'rgba(143,11,31,.9)'; cc.lineWidth = 1.4; cc.stroke(); }); } }); };
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'orb', P, dur: 0.32, arc: -0.2, size: 9 }); burst(t.x, t.y, 12, { shape: 'drop', blend: 'source-over', color: ['#0a0304', '#2a0509', '#8f0b1f'], min: 100, max: 300, ay: 500 }); impact(c, 0, { small: true, stop: 40, patch: 'ink', patchDur: 1.6, grade: 'dark', gradeK: 0.35 }); }
        else { tendrils(t, 4, t.h * 0.8, 0.8); await wait(0.25); impact(c, 0, { small: true, stop: 40, patch: 'ink', patchDur: 1.6, grade: 'dark', gradeK: 0.35 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { patch(t, 'ink', 2.4); await wait(0.2); tendrils(t, 7, t.h * 1.2, 1.0); await wait(0.3); impact(c, 0, { stop: 75, punch: 0.6, grade: 'dark', gradeK: 0.7 }); }
        else { // a clock face over it, the hands snap to midnight, the ink breaks out
          add({ dur: 0.9, draw(cc, u) { clockFace(cc, t.x, t.y, t.w * 0.45, u * 1.8, PAL.almighty, 1 - E.in(c01((u - 0.6) / 0.4))); } });
          await wait(0.45); ring(t, { r0: t.w * 0.3, r1: t.w * 1.1, col: '#d7102c', dur: 0.45, w: 4 }); burst(t.x, t.y, 16, { shape: 'drop', blend: 'source-over', color: ['#0a0304', '#2a0509', '#8f0b1f'], min: 140, max: 380, ay: 500 }); impact(c, 0, { stop: 80, punch: 0.6, patch: 'ink', grade: 'dark', gradeK: 0.7 });
        }
      } else {
        grade('dark', 2, 1);
        if (c.v === 'A') await sweep(c, 'ink', 1.1, i => impact(c, i, { heavy: true, stop: 50, patch: 'ink', patchDur: 3 }));
        else { // midnight: the dark closes in, a toll ring crosses the row, ink rises under each
          add({ dur: 1.3, draw(cc, u) { const cx = (c.row.x0 + c.row.x1) / 2; clockFace(cc, cx, c.row.top + 20, (c.row.x1 - c.row.x0) * 0.22, u * 1.6, PAL.almighty, bell(u) * 0.8); } });
          await wait(0.6); ring({ x: (c.row.x0 + c.row.x1) / 2, y: c.row.fy }, { r0: 20, r1: (c.row.x1 - c.row.x0) * 0.7, col: '#d7102c', dur: 0.6, flat: true, w: 5, layer: 'back' });
          await each(c, 0.15, i => { tendrils(c.T[i], 6, c.T[i].h * 1.1, 0.9); impact(c, i, { heavy: true, stop: 50, patch: 'ink', patchDur: 3 }); });
        }
        punch(c.mid, 0.8); shake(0.9);
      }
    },
    async almighty(c) { // the red thread
      const P = c.P, t = c.T[0];
      await windup(c);
      const knot = (tg, dur) => add({ dur, draw(cc, u) { const k = E.out(c01(u * 2)), a = 1 - E.in(c01((u - 0.7) / 0.3)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#d7102c'; cc.lineWidth = 2.4; cc.beginPath(); for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU * 3 * k, rr = tg.w * 0.42 * (1 - i / 60 * 0.6) * (1 - E.in(c01((u - 0.45) / 0.3)) * 0.7); cc.lineTo(tg.x + Math.cos(an) * rr, tg.y + Math.sin(an) * rr * 0.55); } cc.stroke(); } });
      const implode = (tg, s, delay = 0) => add({ dur: 0.5, delay, draw(cc, u) { const r = s * (u < 0.4 ? 1 - E.in(u / 0.4) * 0.8 : 0.2 + E.out((u - 0.4) / 0.6) * 1.6); radial(cc, tg.x, tg.y, r, '#d7102c', bell(u), 'lighter', true); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = '#f6efe9'; cc.lineWidth = 2; cc.beginPath(); cc.arc(tg.x, tg.y, r * 0.8, 0, TAU); cc.stroke(); } });
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'thread', P, dur: 0.24 }); knot(t, 0.5); await wait(0.18); impact(c, 0, { small: true, stop: 40, grade: 'almighty', gradeK: 0.35 }); }
        else { implode(t, 40); await wait(0.22); impact(c, 0, { small: true, stop: 40, grade: 'almighty', gradeK: 0.35 }); }
      } else if (c.tier === 2) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'thread', P, dur: 0.24 }); knot(t, 0.8); await wait(0.35); implode(t, 70); await wait(0.18); impact(c, 0, { stop: 80, punch: 0.7, flash: 0.3, flashCol: '#d7102c', grade: 'almighty', gradeK: 0.75 }); }
        else { add({ dur: 0.7, draw(cc, u) { cracks(cc, t.x, t.y, t.w * 0.9 * E.out(c01(u * 3)), 9, 1 - E.in(c01((u - 0.6) / 0.4))); } }); await wait(0.15); burst(t.x, t.y, 18, { shape: 'shard', blend: 'source-over', color: ['#f6efe9', '#d7102c', '#ffffff'], min: 160, max: 460, s0: 3, s1: 8 }); impact(c, 0, { stop: 80, punch: 0.7, flash: 0.3, flashCol: '#d7102c', grade: 'almighty', gradeK: 0.75 }); }
      } else {
        grade('almighty', 2, 1);
        if (c.v === 'A') { // threads to every Shadow at once, pulled taut, then the glass of the world cracks
          await Promise.all(c.T.map((tg, i) => travel(c.from, tg, { kind: 'thread', P, dur: 0.3, delay: i * 0.05 })));
          c.T.forEach(tg => knot(tg, 0.7)); await wait(0.35);
          add({ dur: 0.9, draw(cc, u) { cracks(cc, c.mid.x, c.mid.y, W * 0.45 * E.out(c01(u * 3)), 14, 0.9 * (1 - E.in(c01((u - 0.5) / 0.5)))); } });
          flash('#ffffff', 0.5, 0.25);
          await each(c, 0.1, i => impact(c, i, { heavy: true, stop: 55 }));
        } else { // a red moon at the centre swallows the light, then breaks outward across the row
          implode(c.mid, 160); await wait(0.25); ring(c.mid, { r0: 40, r1: W * 0.6, col: '#d7102c', dur: 0.7, w: 6 }); flash('#d7102c', 0.45, 0.3);
          await each(c, 0.08, i => impact(c, i, { heavy: true, stop: 55 }));
        }
        punch(c.mid, 1); shake(1.3);
      }
    },
    async slash(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const cut = (x, y, len, an, w, delay = 0, dur = 0.26) => add({ dur, delay, draw(cc, u) { const k = E.out(c01(u * 2.5)), a = 1 - E.in(c01((u - 0.4) / 0.6)); cc.save(); cc.translate(x, y); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = a * 0.5; cc.strokeStyle = P.deep; cc.lineWidth = 8 * w; cc.beginPath(); cc.moveTo(-len / 2, 0); cc.lineTo(-len / 2 + len * k, 0); cc.stroke(); cc.globalAlpha = a; cc.strokeStyle = P.core; cc.lineWidth = 2 * w; cc.stroke(); cc.restore(); } });
      if (c.tier === 1) {
        if (c.v === 'A') cut(t.x, t.y, t.w * 1.1, -0.6, 1); else { cut(t.x, t.y, t.w, -0.7, 0.9); cut(t.x, t.y, t.w, 0.7, 0.9, 0.08); }
        await wait(0.1); impact(c, 0, { small: true, stop: 50, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 });
      } else if (c.tier === 2) {
        if (c.v === 'A') { [-0.25, 0, 0.25].forEach((o, k) => cut(t.x + o * t.w * 0.5, t.y + o * 20, t.w * 1.2, -0.9 + o * 0.2, 1, k * 0.07)); }
        else { // a dash straight through it, with afterimages
          add({ dur: 0.3, draw(cc, u) { const x = lerp(t.x - t.w, t.x + t.w * 1.1, E.out(u)); for (let k = 0; k < 4; k++) { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = (1 - u) * (1 - k * 0.22); cc.strokeStyle = k ? P.deep : P.core; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(x - k * 30 - 60, t.y + 10); cc.lineTo(x - k * 30, t.y - 6); cc.stroke(); } } });
          cut(t.x, t.y, t.w * 1.4, -0.12, 1.2, 0.12);
        }
        await wait(0.18); impact(c, 0, { stop: 85, punch: 0.7, shake: 0.5, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
      } else {
        grade('phys', 1.2, 1);
        if (c.v === 'A') { // one great slash across the whole row
          const L = (c.row.x1 - c.row.x0) * 1.15; cut(c.mid.x, c.mid.y, L, -0.28, 2.2, 0, 0.4); flash('#f6efe9', 0.3, 0.2);
          await wait(0.12); await each(c, 0.07, i => impact(c, i, { heavy: true, stop: 60 }));
        } else { await each(c, 0.14, i => { const tg = c.T[i]; for (let k = 0; k < 4; k++) cut(tg.x + rnd(-10, 10), tg.y + rnd(-20, 20), tg.w * 0.9, rnd(-1.2, 1.2), 0.8, k * 0.04, 0.2); impact(c, i, { heavy: true, stop: 50 }); }); }
        punch(c.mid, 0.8); shake(1);
      }
    },
    async strike(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const crater = (tg, s) => add({ dur: 1.4, layer: 'back', draw(cc, u) { const a = 1 - E.in(u); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * 0.7; cc.fillStyle = 'rgba(20,8,6,.85)'; cc.beginPath(); cc.ellipse(tg.x, tg.fy, tg.w * 0.4 * s, tg.w * 0.09 * s, 0, 0, TAU); cc.fill(); cracks(cc, tg.x, tg.fy, tg.w * 0.6 * s, 6, a * 0.6, '#cdbfb6'); } });
      const dust = (tg, n) => burst(tg.x, tg.fy, n, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#2a0509'], ang: -Math.PI / 2, spread: 2.2, min: 80, max: 280, ay: 500, s0: 2, s1: 5 });
      if (c.tier === 1) {
        if (c.v === 'A') ring(t, { r0: 10, r1: t.w * 0.6, col: P.core, dur: 0.3, w: 4 });
        else add({ dur: 0.22, draw(cc, u) { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = P.core; cc.lineWidth = 3; for (let k = -2; k <= 2; k++) { cc.beginPath(); cc.moveTo(t.x + k * 12, t.y - 120 + 100 * u); cc.lineTo(t.x + k * 12, t.y - 40 + 40 * u); cc.stroke(); } } });
        await wait(0.08); dust(t, 6); impact(c, 0, { small: true, stop: 60, punch: 0.3, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 });
      } else if (c.tier === 2) {
        if (c.v === 'A') { ring(t, { r0: 10, r1: t.w * 0.7, col: P.core, dur: 0.3, w: 5 }); ring(t, { r0: 10, r1: t.w * 0.9, col: P.deep, dur: 0.4, w: 5, delay: 0.12 }); crater(t, 1); }
        else { add({ dur: 0.35, draw(cc, u) { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = P.core; cc.lineWidth = 3; for (let k = -3; k <= 3; k++) { cc.beginPath(); cc.moveTo(t.x + k * 10, t.fy - 10 - 200 * E.out(u)); cc.lineTo(t.x + k * 10, t.fy - 10 - 60 * E.out(u)); cc.stroke(); } } }); crater(t, 0.8); }
        await wait(0.1); dust(t, 12); impact(c, 0, { stop: 95, punch: 0.9, shake: 0.7, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
      } else {
        grade('phys', 1.4, 1);
        if (c.v === 'A') await sweep(c, 'quake', 0.7, i => { crater(c.T[i], 1); dust(c.T[i], 10); impact(c, i, { heavy: true, stop: 60, shake: 0.6 }); });
        else await each(c, 0.16, i => { const tg = c.T[i]; add({ dur: 0.18, draw(cc, u) { const y = lerp(-40, tg.y, E.in(u)); radial(cc, tg.x, y, 26, P.mid, 1, 'lighter', true); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.8; cc.strokeStyle = P.core; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(tg.x, y - 80); cc.lineTo(tg.x, y); cc.stroke(); } }); crater(tg, 1.1); dust(tg, 10); impact(c, i, { heavy: true, stop: 60, shake: 0.6 }); });
        punch(c.mid, 1.1);
      }
    },
    async pierce(c) {
      const P = c.P, t = c.T[0];
      await windup(c);
      const pin = (tg, x, y, delay) => add({ dur: 1.2, delay, draw(cc, u) { const a = 1 - E.in(c01((u - 0.6) / 0.4)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#cdbfb6'; cc.lineWidth = 1.4; cc.beginPath(); cc.moveTo(x - 16, y - 6); cc.lineTo(x, y); cc.stroke(); cc.fillStyle = '#d7102c'; cc.beginPath(); cc.arc(x - 16, y - 6, 3, 0, TAU); cc.fill(); void tg; } });
      if (c.tier === 1) {
        if (c.v === 'A') { await travel(c.from, t, { kind: 'needle', P, dur: 0.14, size: 8 }); }
        else { for (let k = 0; k < 3; k++) { const x = t.x + rnd(-20, 20), y = t.y + rnd(-25, 25); add({ dur: 0.3, delay: k * 0.06, draw(cc, u) { radial(cc, x, y, 14 * (1 - u), P.core, 1 - u, 'lighter', true); } }); } await wait(0.12); }
        impact(c, 0, { small: true, stop: 45, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 });
      } else if (c.tier === 2) {
        if (c.v === 'A') { await travel(c.from, { x: t.x + t.w * 0.6, y: t.y }, { kind: 'needle', P, dur: 0.16, size: 16 }); burst(t.x + t.w * 0.3, t.y, 12, { color: [P.deep, '#8f0b1f'], ang: 0, spread: 0.8, min: 200, max: 500, shape: 'streak', len: 0.06 }); }
        else { await Promise.all([0, 1, 2, 3, 4].map(k => travel({ x: c.from.x, y: c.from.y + (k - 2) * 10 }, { x: t.x + rnd(-16, 16), y: t.y + (k - 2) * 16 }, { kind: 'needle', P, dur: 0.18, delay: k * 0.05, size: 7 }))); for (let k = 0; k < 5; k++) pin(t, t.x + rnd(-14, 14), t.y + (k - 2) * 16, 0); }
        impact(c, 0, { stop: 75, punch: 0.6, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
      } else {
        grade('phys', 1.3, 1);
        if (c.v === 'A') { // a rain of pins across the row
          for (let k = 0; k < pn(30); k++) { const x = rnd(c.row.x0, c.row.x1), d = rnd(0, 0.5); add({ dur: 0.16, delay: d, draw(cc, u) { const y = lerp(-20, c.row.fy - rnd(0, 60), E.in(u)); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = P.core; cc.lineWidth = 1.4; cc.globalAlpha = 1; cc.beginPath(); cc.moveTo(x - 6, y - 40); cc.lineTo(x, y); cc.stroke(); } }); }
          await wait(0.25); await each(c, 0.12, i => { for (let k = 0; k < 4; k++) pin(c.T[i], c.T[i].x + rnd(-24, 24), c.T[i].y + rnd(-30, 30), 0); impact(c, i, { heavy: true, stop: 45 }); });
        } else { // one lance through all three in a line
          await travel(c.from, { x: c.row.x1 + 40, y: c.mid.y }, { kind: 'needle', P, dur: 0.22, size: 22 });
          await each(c, 0.05, i => impact(c, i, { heavy: true, stop: 55 }));
        }
        punch(c.mid, 0.8); shake(0.7);
      }
    },
    async heal(c) { // warm bone and rose light on the party: their own bodies, and their heads below
      const P = c.P;
      await windup(c);
      const warm = (tg, s, dur) => { add({ dur, draw(cc, u) { radial(cc, tg.x, tg.y, tg.w * 0.7 * s, P.mid, bell(u) * 0.6); } }); for (let k = 0; k < pn(14 * s); k++) emit({ x: tg.x + rnd(-tg.w * 0.4, tg.w * 0.4), y: tg.fy - rnd(0, tg.h * 0.4), vx: rnd(-10, 10), vy: rnd(-140, -50), life: rnd(0.7, 1.2), size: rnd(2, 3.5), size1: 0.5, color: pick([P.mid, P.deep, P.core]), delay: rnd(0, 0.4), drag: 0.5, fadeIn: 0.1 }); };
      const stitch = (tg, dur) => add({ dur, draw(cc, u) { const k = E.out(c01(u * 1.6)), a = 1 - E.in(c01((u - 0.6) / 0.4)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#d7102c'; cc.lineWidth = 2; cc.beginPath(); const n = 6; for (let i = 0; i <= n * k; i++) { const y = tg.y - tg.h * 0.25 + i / n * tg.h * 0.5; cc.moveTo(tg.x - 10, y); cc.lineTo(tg.x + 10, y + tg.h * 0.04); } cc.stroke(); radial(cc, tg.x, tg.y, tg.w * 0.5, P.mid, a * 0.5); } });
      const run = (i, s) => { const tg = c.T[i]; if (c.v === 'A') warm(tg, s, 0.9); else stitch(tg, 0.9); impact(c, i, { sparks: false, small: c.tier === 1, grade: i === 0 ? 'heal' : null, gradeK: 0.3 + 0.25 * c.tier }); };
      if (c.tier === 1) run(0, 1);
      else if (c.tier === 2) { pillar(c.T[0], P, { dur: 0.9, w: 0.35, a: 0.7 }); run(0, 1.4); }
      else { ring(c.foot, { r0: 20, r1: W * 0.5, col: P.mid, dur: 0.9, flat: true, w: 4, layer: 'back' }); await wait(0.2); await each(c, 0.14, i => run(i, 1.2)); }
    },
    async buff(c) { // a clock hand ticking up over each, a red ribbon rising
      const P = c.P;
      await windup(c);
      const tick = (tg, n, dur) => add({ dur, draw(cc, u) { const a = bell(u); for (let k = 0; k < n; k++) { const y = tg.y - tg.h * 0.1 - 40 * E.out(c01(u * 2 - k * 0.25)) - k * 20; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.fillStyle = k % 2 ? '#f6efe9' : '#d7102c'; cc.beginPath(); cc.moveTo(tg.x, y - 14); cc.lineTo(tg.x + 10, y); cc.lineTo(tg.x - 10, y); cc.closePath(); cc.fill(); } } });
      const ribbon = (tg, dur) => add({ dur, draw(cc, u, tt) { const a = bell(u); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#d7102c'; cc.lineWidth = 3; cc.beginPath(); for (let k = 0; k <= 30; k++) { const f = k / 30; if (f > u * 1.5) break; cc.lineTo(tg.x + Math.sin(f * 14 + tt * 5) * tg.w * 0.35, tg.fy - f * tg.h * 1.1); } cc.stroke(); } });
      const run = (i, n) => { const tg = c.T[i]; if (c.v === 'A') tick(tg, n, 1); else ribbon(tg, 1); ring({ x: tg.x, y: tg.fy }, { r0: 6, r1: tg.w * 0.6, col: '#d7102c', dur: 0.5, flat: true, layer: 'back' }); impact(c, i, { sparks: false, grade: i === 0 ? 'buff' : null, gradeK: 0.6 }); };
      if (c.tier === 1) run(0, 1);
      else if (c.tier === 2) { run(0, 3); add({ dur: 0.9, draw(cc, u) { clockFace(cc, c.T[0].x, c.T[0].y - c.T[0].h * 0.55, 26, u * 2, P, bell(u)); } }); }
      else { add({ dur: 1.2, layer: 'back', draw(cc, u) { clockFace(cc, c.foot.x + 60, c.foot.y, 120, u * 1.6, P, bell(u) * 0.6); } }); await wait(0.25); await each(c, 0.12, i => run(i, 2)); }
    },
    async fear(c) { // eyes open in the dark
      const P = c.P, t = c.T[0];
      await windup(c);
      const eyes = (tg, n, s, dur) => { const e = Array.from({ length: n }, () => [rnd(-0.9, 0.9), rnd(-0.6, 0.4), rnd(0.6, 1.2), rnd(0, 0.25)]); add({ dur, draw(cc, u) { e.forEach(q => eye(cc, tg.x + q[0] * tg.w * 0.7, tg.y + q[1] * tg.h * 0.6, s * q[2], bell(c01((u - q[3]) * 1.4)), 0.95, P)); } }); };
      const shiver = i => impact(c, i, { sparks: false, small: c.tier === 1 });
      if (c.tier === 1) {
        if (c.v === 'A') { // an ink hand on its shoulder
          add({ dur: 0.9, draw(cc, u) { const k = E.out(c01(u * 2)), a = 1 - E.in(c01((u - 0.6) / 0.4)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#0a0304'; cc.lineCap = 'round'; cc.lineWidth = 5; for (let f = 0; f < 4; f++) { cc.beginPath(); cc.moveTo(t.x - 30, t.y - t.h * 0.15); cc.quadraticCurveTo(t.x - 10 + f * 8, t.y - t.h * 0.35, t.x - 6 + f * 10 * k, t.y - t.h * 0.28 + 10 * k); cc.stroke(); } } });
          await wait(0.3); shiver(0); grade('fear', 0.8, 0.4);
        } else { eyes(t, 1, 18, 1); await wait(0.3); shiver(0); grade('fear', 0.8, 0.4); }
      } else if (c.tier === 2) { eyes(t, 6, 12, 1.2); await wait(0.4); shiver(0); grade('fear', 1.1, 0.7); }
      else {
        grade('fear', 2.2, 1);
        add({ dur: 2, draw(cc, u) { const a = bell(u) * 0.55; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; const g = cc.createRadialGradient(W * 0.6, H * 0.5, H * 0.15, W * 0.6, H * 0.5, H * 0.9); g.addColorStop(0, 'rgba(10,3,4,0)'); g.addColorStop(1, 'rgba(10,3,4,1)'); cc.fillStyle = g; cc.fillRect(0, 0, W, H); } });
        if (c.v === 'A') { const n = pn(16); const all = Array.from({ length: n }, () => [rnd(c.row.x0, c.row.x1), rnd(c.row.top - 40, c.row.fy - 20), rnd(10, 20), rnd(0, 0.4)]); add({ dur: 1.6, draw(cc, u) { all.forEach(q => eye(cc, q[0], q[1], q[2], bell(c01((u - q[3]) * 1.5)), 0.9, P)); } }); await wait(0.5); await each(c, 0.14, shiver); }
        else { await each(c, 0.18, i => { eyes(c.T[i], 4, 14, 1.1); shiver(i); }); }
      }
    }
  };
  // which of Kat's sheets each element plays at its impact (fx.js artFor picks the Equinox one); light has none in Equinox
  const SHEET = { fire: 'fire', ice: 'ice', elec: 'elec', wind: 'wind', light: null, dark: 'dark', almighty: 'almighty', slash: 'slash', strike: 'strike', pierce: 'pierce', heal: 'heal', buff: 'buff', fear: 'fear' };

  /* ── Extra takes (Dec 22, demo 174 signature-fx.html): register(el, fn) adds take C (and more) to an element; fn(c, kit) plays
     it with c.v === 'C'. Demo 173 never registers any, so it keeps its A / B exactly. ── */
  const EXTRA = {};
  function register(el, fn, letter = 'C') { (EXTRA[el] = EXTRA[el] || {})[letter] = fn; }
  const takes = el => ['A', 'B'].concat(Object.keys(EXTRA[el] || {}));

  /* ── Entry point ── */
  const log = [];
  async function cast(o) {
    if (!live()) return null;
    resize();
    const st = S(), T = o.targets || [], P = o.P || PAL[o.el] || PAL.almighty, avail = takes(o.el);
    const v = o.recipe ? 'sig' : avail.includes(o.variant) ? o.variant : pick(avail); // A / B, or C once fx-variety.js has registered it
    log.push({ el: o.el, tier: o.tier, v, n: T.length, skill: o.skill, sig: o.sigId || null, mode: st.reduced ? 'reduced' : st.perf ? 'perf' : 'full' }); if (log.length > 30) log.shift();
    const onHit = o.onHit || (() => {}), onPose = o.onPose || (() => {});
    if (st.reduced) { // only a signature reaches here under reduced motion: its gentle still (the mark and the sheets' peak frame fade in)
      if (o.still) await o.still({ T, P, from: o.from, onHit, by: o.by, data: o.data || null }, KIT);
      else { T.forEach((t, i) => { add({ dur: 0.35, draw(c, u) { radial(c, t.x, t.y, Math.max(46, t.w * 0.6), P.mid, 0.7 * (1 - u)); } }); onHit(i, false); }); await wait(0.4); }
      return v;
    }
    const xs = T.map(t => t.x), fy = T.reduce((s, t) => s + t.fy, 0) / Math.max(1, T.length), top = Math.min(...T.map(t => t.y - t.h / 2));
    const c = {
      el: o.el, tier: o.tier, v, P, T, by: o.by, onHit, onPose, from: o.from, foot: o.foot || { x: o.from.x, y: fy }, sheet: o.sheet,
      sheetKind: SHEET[o.el], sheetOpts: o.el === 'buff' ? { dir: 1, stat: 'atk' } : null,
      row: { x0: Math.min(...xs) - 90, x1: Math.max(...xs) + 90, fy, top },
      mid: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: T.reduce((s, t) => s + t.y, 0) / Math.max(1, T.length) },
      data: o.data || null
    };
    if (o.recipe) await o.recipe(c, KIT);
    else if (EXTRA[o.el] && EXTRA[o.el][v]) await EXTRA[o.el][v](c, KIT);
    else await (RECIPES[o.el] || RECIPES.almighty)(c);
    await wait(o.tail != null ? o.tail : 0.45);
    return v;
  }

  // the building blocks, for the files that add takes or whole recipes (equinox/battle/fx-variety.js, signature-fx.js)
  const KIT = { TAU, rnd, pick, c01, lerp, E, rgba, bell, PAL, GRADES, S, spd, pn, fk, add, emit, wait, burst, radial, drawPart, jag, path, bolt, flame, candle, lily,
    halo, eye, clockFace, cracks, grade, flash, punch, shake, hitstop, sigil, windup, ring, travel, pillar, patch, sweep, impact, each,
    base: el => RECIPES[el] || RECIPES.almighty, // Dec 23: an element's own recipe, for fx-more.js (Solar's gifts)
    get W() { return W; }, get H() { return H; } };

  /* ── The battle.js hooks ── */
  const DMG = new Set(['fire', 'ice', 'elec', 'wind', 'light', 'dark', 'almighty', 'slash', 'strike', 'pierce']);
  let plan = null; // the coming use: { use, hits: [hit events, one per Shadow], api, waits: Map(hit → { p, done }), started }
  function settleAll() { if (plan) plan.waits.forEach(w => w.done()); }
  function makePlan({ evs, i, api }) {
    settleAll(); plan = null;
    const u = evs[i], B = api && api.B, BT = api && api.BT;
    if (api) A = api; // the live settings and battle speed (S(), spd()) read through it
    if (!u || !B || !BT || !u.src) return null;
    if (call(api.rush, false)) return null; // Rush keeps today's effects
    // Dec 23: fx-more.js's planners first (MAX finals, Solar's gifts, duo / Six Strands / bonds, heals, buffs, ailments, enemy casts)
    for (const fn of PLANNERS) { const sp = call(() => fn({ u, evs, i, api, B, BT }), null); if (sp) { const pl = planCustom(evs, i, api, sp); if (pl) return pl; } }
    const SG = window.FemcSigFX;
    if (SG && (u.t === 'theurgy' || (u.t === 'use' && !u.charmed && u.summon && SG.has(sigId(u.skill))))) return makeSig(evs, i, api, SG);
    if (u.t !== 'use' || u.charmed || !u.summon || u.skill === 'attack') return null;
    if (call(api.reduced, false)) return null; // reduced motion keeps today's effects for shared skills
    const src = B.U(u.src), sg = ((window.FEMC_BATTLE_DATA || {}).skills || {})[u.skill];
    if (!src || src.side !== 'party' || !sg || sg.type !== 'dmg' || !DMG.has(u.el)) return null;
    const hits = [], seen = new Set();
    for (let j = i + 1; j < evs.length; j++) {
      const e = evs[j];
      if (e.t === 'use' || e.t === 'round' || e.t === 'theurgy' || e.t === 'bond' || e.t === 'allout') break;
      if (e.t !== 'hit' || e.src !== u.src) continue;
      const t = B.U(e.tgt);
      if (e.skill !== u.skill || !t || t.side !== 'enemy' || !BT.enemies.has(e.tgt) || seen.has(e.tgt) || e.quiet || e.self || e.shield || e.warded || e.reflected || e.covered || e.bond || e.perkDown
        || ['null', 'repel', 'drain'].includes(e.aff) || !api.plain(e)) return null;
      seen.add(e.tgt); hits.push(e);
    }
    if (!hits.length) return null;
    if (!live() || R.root !== BT.root) attach(BT.root);
    const tier = sg.target === 'all' ? 3 : (sg.power || 0) >= 70 ? 2 : 1;
    const waits = new Map();
    hits.forEach(h => { let done; const p = new Promise(r => { done = r; }); waits.set(h, { p, done }); });
    plan = { use: u, hits, api, waits, tier, started: false, el: u.el, go: start };
    return plan;
  }
  function start(pl) {
    pl.started = true;
    const api = pl.api, BT = api.BT, u = pl.use, src = api.B.U(u.src);
    const box = h => { const b = api.fxAt(h.tgt); return { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48 }; };
    const targets = pl.hits.map(box);
    const G = window.FemcGothic; // the gothic screen's big front fighter, when it's her; else battle.js's posed fighter
    let from = (G && G.hand && src && call(() => G.hand(src.mid), null)) || (api.hand && api.hand(src)), foot = null;
    if (from) foot = { x: from.fx != null ? from.fx : from.x, y: from.fy || from.y };
    else { // no posed fighter (Koromaru, an outfit pose): from the party card
      const card = BT.cards.get(u.src), RR = BT.root.getBoundingClientRect(), r = card && card.getBoundingClientRect();
      from = r ? { x: r.left + r.width / 2 - RR.left, y: r.top - RR.top, r: 18 } : { x: W * 0.25, y: H * 0.6, r: 18 };
      foot = { x: from.x, y: Math.min(H * 0.95, from.y + 40) };
    }
    const sheet = (i, withSheet) => { const h = pl.hits[i]; if (!h) return; if (withSheet) api.sheet(h); else if (api.extra) api.extra(h); };
    const onHit = i => { const w = pl.waits.get(pl.hits[i]); if (w) w.done(); };
    cast({ el: pl.el, tier: pl.tier, from, foot, targets, by: src && src.mid, skill: u.skill, sheet, onHit })
      .catch(() => {}).then(() => pl.waits.forEach(w => w.done())); // whatever happens, every hit is let go
  }
  function on(kind, o) {
    if (kind === 'plan') { makePlan(o || {}); return null; }
    if (kind === 'beat' || kind === 'word') return doBeat(kind, o || {});
    if (!plan) return null;
    if (kind === 'charge') return o && o.e === plan.use ? true : null;
    if (kind === 'hit' || kind === 'before') {
      const w = o && plan.waits.get(o.e); if (!w) return null;
      if (!plan.started) { if (!live()) { settleAll(); plan = null; return null; } plan.go(plan); }
      return w.p;
    }
    return null;
  }

  /* ── Signatures and Theurgies (Dec 22 2026, demo 174 signature-fx.html, Kat: "Signature effects look good") ──
     equinox/battle/signature-fx.js (window.FemcSigFX) holds the recipes; this plans them against battle.js's events.
     A party member's 'use' of a signature skill (FemcSigFX.has, aliases below) or a 'theurgy' event (not Six Strands) plans every
     event up to the next use / round / Theurgy / bond / All-Out: her hits (each its own wait, multi-hits queued per Shadow), misses
     on Shadows, and the heals, buffs, cures, revives and Orgia on either side (battle.js asks 'before' each of those; 'hit' for
     hits). The recipe runs once the first planned event is reached (after the summon cut / the Theurgy cut-in, both untouched);
     each impact on a target lets go of that target's next planned event and plays the element's sheet for a hit (battle.js
     elSheet: Kat's red sheet, by / heavy / crit / outfit extras; never the old fx.js signature effect, which this replaces);
     each touch on a party member (impact, onParty) lets go of all of hers. Whatever happens, the cast's end lets go of the rest,
     and battle.js caps every wait at 4 s, so a turn is never held. Mechanics are battle.js's: popups, ailments, heals and buffs
     play as today, only later, when the effect reaches them. Rush = today's effects; reduced motion = the signature's still. */
  const SIG_ALIAS = { golden_tether: 'golden_rope', heavens_rope: 'golden_rope', morning_glory: 'daybreak', high_noon: 'daybreak' };
  const sigId = id => SIG_ALIAS[id] || id;
  const PARTY_EV = new Set(['heal', 'buff', 'revive', 'ailEnd', 'orgia']);
  function makeSig(evs, i, api, SG) {
    const u = evs[i], B = api.B, BT = api.BT, th = u.t === 'theurgy', src = B.U(u.src);
    if (!src || src.side !== 'party' || (th && (u.six || u.duo))) return null;
    const sig = th ? SG.theurgy(src.mid) : SG.get(sigId(u.skill)); if (!sig) return null;
    const sg = th ? null : ((window.FEMC_BATTLE_DATA || {}).skills || {})[u.skill] || {};
    const foes = [], mates = [], evOf = new Map(); // evOf: event → { side: 'foe' | 'mate', id }
    const addFoe = id => { if (!foes.includes(id)) foes.push(id); }, addMate = id => { if (!mates.includes(id)) mates.push(id); };
    const ails = new Map(); // foe id → ailment id that landed
    for (let j = i + 1; j < evs.length; j++) {
      const e = evs[j];
      if (e.t === 'use' || e.t === 'round' || e.t === 'theurgy' || e.t === 'bond' || e.t === 'allout' || e.t === 'clockFlip') break;
      const t = e.tgt != null ? B.U(e.tgt) : null; if (!t) continue;
      if (e.t === 'hit') {
        if (e.src !== u.src || e.quiet || e.self) continue;
        if (t.side !== 'enemy' || !BT.enemies.has(e.tgt)) continue;
        addFoe(e.tgt); // shielded / warded / null / repelled hits keep battle.js's own beat (no wait), the effect still goes there
        if (!(e.shield || e.warded || e.aff === 'null' || (e.aff === 'repel' && !e.reflected))) evOf.set(e, { side: 'foe', id: e.tgt });
      } else if (e.t === 'miss') { if (t.side === 'enemy' && BT.enemies.has(e.tgt)) { addFoe(e.tgt); evOf.set(e, { side: 'foe', id: e.tgt }); } }
      else if (e.t === 'ail') { if (e.src === u.src && t.side === 'enemy') ails.set(e.tgt, e.id); }
      else if (PARTY_EV.has(e.t) && !(e.t === 'ailEnd' && !e.cured)) {
        if (t.side === 'party' && BT.cards.has(e.tgt)) { addMate(e.tgt); evOf.set(e, { side: 'mate', id: e.tgt }); }
        else if (t.side === 'enemy' && BT.enemies.has(e.tgt)) { addFoe(e.tgt); evOf.set(e, { side: 'foe', id: e.tgt }); } // debuffs
      }
    }
    // the skill's own targets first, in their order, so a row reads left to right as the engine chose it
    (u.tgts || []).forEach(id => { const t = B.U(id); if (t && t.side === 'enemy' && BT.enemies.has(id)) addFoe(id); else if (t && t.side === 'party' && BT.cards.has(id)) addMate(id); });
    if (!evOf.size) return null;
    const ally = !foes.length || (sg && sg.type && !['dmg', 'debuff', 'orgia'].includes(sg.type) && !th);
    const order = ids => ((u.tgts || []).filter(id => ids.includes(id))).concat(ids.filter(id => !(u.tgts || []).includes(id)));
    const T = ally ? order(mates.length ? mates : [u.src]) : order(foes);
    if (!T.length) return null;
    if (!live() || R.root !== BT.root) attach(BT.root);
    const waits = new Map(), queue = new Map(); // queue: target id → its planned events, in order
    evOf.forEach((w, e) => { let done; const p = new Promise(r => { done = r; }); waits.set(e, { p, done, side: w.side, id: w.id }); if (!queue.has(w.id)) queue.set(w.id, []); queue.get(w.id).push(e); });
    const tier = th ? 3 : sg.target === 'all' ? 3 : (sg.power || 0) >= 70 ? 2 : 1;
    const hitIdx = !ally && sg && sg.target === 'rand' ? [...evOf].filter(([e, w]) => e.t === 'hit').map(([, w]) => T.indexOf(w.id)).filter(n => n >= 0) : null;
    const ailSet = new Set(T.map((id, n) => (ails.has(id) ? n : -1)).filter(n => n >= 0));
    const ail = ails.size ? [...ails.values()][0] : null;
    SG.preload && SG.preload(th ? 'th-' + src.mid : sigId(u.skill), sig.who || src.mid);
    plan = { use: u, sig, th, api, waits, queue, T, ally, tier, hitIdx, ail, ailSet, rope: !!(sg && sg.ail && sg.ail.rope) || sigId(u.skill) === 'golden_rope', started: false, el: sig.el || u.el || 'almighty', go: startSig };
    return plan;
  }
  function startSig(pl) {
    pl.started = true;
    const api = pl.api, BT = api.BT, u = pl.use, src = api.B.U(u.src), SG = window.FemcSigFX;
    const box = id => { const b = api.fxAt(id); return { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48, id }; };
    const mateBox = id => { const b = (api.body && call(() => api.body(id), null)) || api.fxAt(id); return { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.fy != null ? b.fy : b.y + b.h * 0.48, id }; };
    const targets = pl.T.map(pl.ally ? mateBox : box);
    const G = window.FemcGothic;
    let from = (G && G.hand && src && call(() => G.hand(src.mid), null)) || (api.hand && api.hand(src)), foot = null;
    if (from) foot = { x: from.fx != null ? from.fx : from.x, y: from.fy || from.y };
    else {
      const card = BT.cards.get(u.src), RR = BT.root.getBoundingClientRect(), r = card && card.getBoundingClientRect();
      from = r ? { x: r.left + r.width / 2 - RR.left, y: r.top - RR.top, r: 18 } : { x: W * 0.25, y: H * 0.6, r: 18 };
      foot = { x: from.x, y: Math.min(H * 0.95, from.y + 40) };
    }
    // party boxes for the recipes (index 0 = the caster), the living members with a card
    const mates = [u.src].concat(api.B.party().filter(p => p.id !== u.src && !p.dead && BT.cards.has(p.id)).map(p => p.id)).filter(id => BT.cards.has(id));
    const partyBoxes = mates.map(mateBox);
    // let go of a target's next planned event (a hit plays its element sheet), or all of a party member's
    const release = (id, all) => {
      const q = pl.queue.get(id); if (!q) return;
      while (q.length) {
        const e = q.shift(), w = pl.waits.get(e); if (!w) continue;
        if (e.t === 'hit') { try { api.elSheet(e); } catch (x) {} }
        w.done();
        if (!all) break;
      }
    };
    const onHit = i => { const id = pl.T[i]; if (id != null) release(id, pl.ally); };
    const data = { party: partyBoxes, hits: pl.hitIdx, ail: pl.ail, ailSet: pl.ailSet, rope: pl.rope, afterCut: pl.th,
      onParty: i => { const id = mates[i]; if (id != null) release(id, true); } };
    const who = pl.th ? src.mid : (pl.sig.who || src.mid);
    cast({ el: pl.el, tier: pl.tier, recipe: pl.sig.run, still: SG && SG.still(who, pl.th ? 'th-' + src.mid : pl.sig.id), sigId: pl.th ? 'th-' + src.mid : pl.sig.id, data,
      P: SG && SG.acc && (SG.acc[who] || SG.acc.solar), from, foot, targets, by: src && src.mid, skill: u.skill || 'theurgy',
      sheet: () => {}, onHit }) // the element sheet plays at the release (elSheet), not from kit.impact
      .catch(() => {}).then(() => pl.waits.forEach(w => w.done()));
  }
  /* ── Planners and beats from other files (Dec 23 2026, demo 175 more-fx.html: equinox/battle/fx-more.js) ──
     addPlanner(fn): fn({ u, evs, i, api, B, BT }) → a spec or null, asked before anything else for each use / Theurgy / bond.
     A spec: { id, run(c, kit), still?, el, tier, P?, who?, srcs?: [unit ids whose hits count, default the user], ally?: true / false
     (default: no foes → ally), release?: 'el' (the element sheet, battle.js elSheet; default for party casters) / 'sheet' (today's
     hit effect, fxHitNow; default for Shadows) / 'none', all?: true (a touch lets go of all of that target's planned events, not
     the next), waitAil?: true (wait on the ailments it lands too), tail?, data?: {...} }. planCustom plans it as makeSig does, from
     either side: a Shadow's cast starts at its own box and reaches the party's bodies / cards.
     addBeat(fn): fn(kind, o, kit) for battle.js's beats: 'beat' { e, t, src, onEnemy } after a hit's numbers (crit, weak, Down),
     'word' { kind: 'onemore' | 'alldown', u } before the big word. Never with Rush or reduced motion. They never hold the turn. */
  const PLANNERS = [], BEATS = [];
  const addPlanner = fn => { if (typeof fn === 'function') PLANNERS.push(fn); };
  const addBeat = fn => { if (typeof fn === 'function') BEATS.push(fn); };
  function doBeat(kind, o) {
    const api = o.api; if (!api || !api.BT || !BEATS.length) return null;
    A = api; if (call(api.rush, false) || call(api.reduced, false)) return null;
    if (!live() || R.root !== api.BT.root) attach(api.BT.root);
    resize(); BEATS.forEach(fn => call(() => fn(kind, o, KIT)));
    return null;
  }
  function planCustom(evs, i, api, sp) {
    const u = evs[i], B = api.B, BT = api.BT, src = B.U(u.src); if (!src || !sp || !sp.run) return null;
    const mine = src.side, srcs = new Set(sp.srcs || [u.src]);
    const onField = (id, t) => (t.side === 'enemy' ? BT.enemies.has(id) : BT.cards.has(id));
    const foes = [], mates = [], evOf = new Map(), ails = new Map(), killed = new Set(), types = new Map();
    const addFoe = id => { if (!foes.includes(id)) foes.push(id); }, addMate = id => { if (!mates.includes(id)) mates.push(id); };
    const note = (id, e) => { if (!types.has(id)) types.set(id, []); types.get(id).push(e.t === 'buff' ? { t: 'buff', stat: e.stat, dir: e.dir } : { t: e.t }); };
    for (let j = i + 1; j < evs.length; j++) {
      const e = evs[j];
      if (e.t === 'use' || e.t === 'round' || e.t === 'theurgy' || e.t === 'bond' || e.t === 'allout' || e.t === 'clockFlip') break;
      const t = e.tgt != null ? B.U(e.tgt) : null; if (!t || !onField(e.tgt, t)) continue;
      const foe = t.side !== mine;
      if (e.t === 'hit') {
        if (!srcs.has(e.src) || e.quiet || e.self || !foe) continue;
        addFoe(e.tgt); note(e.tgt, e); if (e.killed) killed.add(e.tgt);
        if (!(e.shield || e.warded || e.aff === 'null' || (e.aff === 'repel' && !e.reflected))) evOf.set(e, { side: 'foe', id: e.tgt });
      } else if (e.t === 'miss') { if (foe) { addFoe(e.tgt); note(e.tgt, e); evOf.set(e, { side: 'foe', id: e.tgt }); } }
      else if (e.t === 'ail') { if (srcs.has(e.src) && foe) { ails.set(e.tgt, e.id); addFoe(e.tgt); if (sp.waitAil) evOf.set(e, { side: 'foe', id: e.tgt }); } }
      else if (PARTY_EV.has(e.t) || e.t === 'ward' || e.t === 'taunt') {
        if (e.t === 'ailEnd' && !e.cured) continue;
        note(e.tgt, e);
        if (!foe) { addMate(e.tgt); evOf.set(e, { side: 'mate', id: e.tgt }); } else { addFoe(e.tgt); evOf.set(e, { side: 'foe', id: e.tgt }); }
      }
    }
    (u.tgts || []).forEach(id => { const t = B.U(id); if (!t || !onField(id, t)) return; if (t.side !== mine) addFoe(id); else addMate(id); });
    if (!evOf.size) return null;
    const ally = sp.ally != null ? !!sp.ally : !foes.length;
    const order = ids => ((u.tgts || []).filter(id => ids.includes(id))).concat(ids.filter(id => !(u.tgts || []).includes(id)));
    const T = ally ? order(mates.length ? mates : [u.src]) : order(foes);
    if (!T.length) return null;
    if (!live() || R.root !== BT.root) attach(BT.root);
    const waits = new Map(), queue = new Map();
    evOf.forEach((w, e) => { let done; const p = new Promise(r => { done = r; }); waits.set(e, { p, done, side: w.side, id: w.id }); if (!queue.has(w.id)) queue.set(w.id, []); queue.get(w.id).push(e); });
    const ailSet = new Set(T.map((id, n) => (ails.has(id) ? n : -1)).filter(n => n >= 0));
    const hitIdx = !ally ? [...evOf].filter(([e]) => e.t === 'hit').map(([, w]) => T.indexOf(w.id)).filter(n => n >= 0) : null;
    plan = { use: u, sig: { id: sp.id }, spec: sp, api, waits, queue, T, ally, mine, tier: sp.tier || 1, hitIdx, ailSet, ail: ails.size ? [...ails.values()][0] : null,
      killed: new Set(T.map((id, n) => (killed.has(id) ? n : -1)).filter(n => n >= 0)), types: T.map(id => types.get(id) || []), started: false, el: sp.el || u.el || 'almighty', go: startCustom };
    return plan;
  }
  function startCustom(pl) {
    pl.started = true;
    const api = pl.api, BT = api.BT, u = pl.use, sp = pl.spec, src = api.B.U(u.src), enemy = src.side === 'enemy';
    const box = id => { const b = api.fxAt(id); return { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48, id }; };
    const mateBox = id => { const b = (api.body && call(() => api.body(id), null)) || api.fxAt(id); return { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.fy != null ? b.fy : b.y + b.h * 0.48, id }; };
    const boxOf = id => { const t = api.B.U(id); return t && t.side === 'enemy' ? box(id) : mateBox(id); };
    const targets = pl.T.map(boxOf);
    let from = null, foot = null;
    if (enemy) { const b = box(u.src); from = { x: b.x, y: b.y - b.h * 0.08, r: Math.max(16, b.w * 0.12) }; foot = { x: b.x, y: b.fy }; }
    else {
      const G = window.FemcGothic;
      from = (G && G.hand && call(() => G.hand(src.mid), null)) || (api.hand && api.hand(src));
      if (from) foot = { x: from.fx != null ? from.fx : from.x, y: from.fy || from.y };
      else {
        const card = BT.cards.get(u.src), RR = BT.root.getBoundingClientRect(), r = card && card.getBoundingClientRect();
        from = r ? { x: r.left + r.width / 2 - RR.left, y: r.top - RR.top, r: 18 } : { x: W * 0.25, y: H * 0.6, r: 18 };
        foot = { x: from.x, y: Math.min(H * 0.95, from.y + 40) };
      }
    }
    // the caster's side (index 0 = the caster): the party's living members with a card, or the Shadows on the field
    const side = enemy ? [u.src].concat(api.B.foes().filter(f => f.id !== u.src && !f.dead && BT.enemies.has(f.id)).map(f => f.id)).filter(id => BT.enemies.has(id))
      : [u.src].concat(api.B.party().filter(p => p.id !== u.src && !p.dead && BT.cards.has(p.id)).map(p => p.id)).filter(id => BT.cards.has(id));
    const sideBoxes = side.map(boxOf);
    const rel = sp.release || (enemy ? 'sheet' : 'el');
    const release = (id, all) => {
      const q = pl.queue.get(id); if (!q) return;
      while (q.length) {
        const e = q.shift(), w = pl.waits.get(e); if (!w) continue;
        if (e.t === 'hit') { try { if (rel === 'el') api.elSheet(e); else if (rel === 'sheet') api.sheet(e); } catch (x) {} }
        w.done();
        if (!all) break;
      }
    };
    const onHit = i => { const id = pl.T[i]; if (id != null) release(id, pl.ally || !!sp.all); };
    const data = Object.assign({ party: sideBoxes, ids: side, hits: pl.hitIdx, ail: pl.ail, ailSet: pl.ailSet, killed: pl.killed, types: pl.types, afterCut: u.t === 'theurgy' || u.t === 'bond',
      enemy, boss: !!(enemy && src.boss), mid: src.mid, sk: ((window.FEMC_BATTLE_DATA || {}).skills || {})[u.skill] || null, use: u,
      boxOf: id => call(() => boxOf(id), null), onParty: i => { const id = side[i]; if (id != null) release(id, true); } }, sp.data || {});
    cast({ el: pl.el, tier: pl.tier, recipe: sp.run, still: sp.still, sigId: sp.id, data, P: sp.P, from, foot, targets, by: enemy ? undefined : src.mid,
      skill: u.skill || u.t, sheet: () => {}, onHit, tail: sp.tail })
      .catch(() => {}).then(() => pl.waits.forEach(w => w.done()));
  }
  const api = { on, cast, attach, detach, resize, register, takes, addPlanner, addBeat, kit: KIT, log, palettes: PAL, recipes: Object.keys(RECIPES), get count() { return parts.length; } };
  window.__eqxFxRevamp = { state: () => ({ attached: live(), plan: plan && { skill: plan.use.skill || plan.use.t, el: plan.el, tier: plan.tier, n: plan.hits ? plan.hits.length : plan.waits.size, sig: plan.sig ? plan.sig.id : null, started: plan.started }, items: items.length, parts: parts.length, frozen, log: log.slice(-8) }) };
  return api;
})();
