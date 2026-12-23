/* Equinox: the rest of the skill effects (Dec 23 2026, demo 175 mockups/equinox-ideas/more-fx.html; Kat: "build the rest of the
   effects"). Layered on fx-revamp.js (window.FemcFXRevamp, demo 173) and signature-fx.js (window.FemcSigFX, demo 174), Equinox only:
   femc-battle.html's Equinox line writes it in after signature-fx.js, and it does nothing without the revamp (Solstice, practice
   outside Equinox, ?nofxrevamp=1). Everything is drawn in code; a painted sheet (EQUINOX-ART-TODO 105, `more-<key>.webp` in
   battle/art/revamp/skill/) plays over the code once its name is in READY below, else the code effect plays alone.
   What it adds (each planned through FemcFXRevamp.addPlanner, so the hits / heals / buffs land when the effect reaches them):
     1. Support for every caster: heals (one, strong, party), revive, cure, ward, buffs (attack / defense / agility / all three),
        charge, taunt, debuffs (the same four), dispels, ailments (charm, fear, distress, poison, bind, stilled, veiled...), and
        Hama / Mudo (light and dark instant kills). Every party caster's own mark (signature-fx.js) at the hand first.
     2. Beats (FemcFXRevamp.addBeat; battle.js asks after a hit's numbers and before the big words): a crit tears the air (Solar's
        tear burns gold), a weakness cracks the Shadow's mask, Down pools ink under it, 1 MORE ticks a clock hand one notch, ALL
        DOWN loops a red thread through every fallen Shadow and snuffs a candle at each.
     3. Shadow casts: a red eye opens in the Shadow's ink before every skill (a boss's fills the screen's edges with ink fingers),
        then its own delivery per element (claws, black-cored fire, frost hands, red lightning along the floor, ash, a cold column,
        an ink tide, a needle from the eye), ailments, its debuffs on the party, its buffs and heals on itself.
     4. MAX finals: the skill a fighter's link at MAX evolves (data ptrees[mid].max.to: Sonic Blitz, Home Run, Niflheim...) has a
        big effect of its own per fighter, opened by ten clock ticks lighting round her mark. Solar's gifts (skills she learns
        from a friend's MAX: Grand Slam, Frozen Verdict, Featherman Strike, Megidolaon...) show the friend's mark joining her sun.
     5. Bonds (both marks meet over the row; a love bond ties them with a red-thread heart), the Haenim + Dalnim duo Theurgy (an
        eclipse after its cut-in; Eclipse itself is total), and Six Strands (six marks drop six strands that braid and cut).
   Settings as the revamp's: Rush = today's effects; reduced motion = today's effects for support / Shadows / beats (finals, bonds,
   duo and Six Strands get the gentle still); Reduce flashes / Performance / shake / Outfit effects as in 173.
   Demo 175 reads FemcFXMore.list() (every effect, grouped) and plays each through FemcFXRevamp.cast. */
window.FemcFXMore = (() => {
  'use strict';
  const RV = window.FemcFXRevamp; if (!RV || !RV.kit) return null;
  const SG = window.FemcSigFX || null;
  const k = RV.kit, { TAU, rnd, pick, c01, lerp, E, bell } = k;
  const sh = new Proxy((SG && SG.shapes) || {}, { get: (o, n) => o[n] || (() => {}) });
  const D = () => window.FEMC_BATTLE_DATA || {};
  const fx = (dur, draw, o = {}) => k.add(Object.assign({ dur, draw }, o));
  const out = (u, a = 0.7) => 1 - E.in(c01((u - a) / (1 - a)));
  const calm = () => k.S().calm;
  const BONE = '#f6efe9', INK = '#0a0304', RED = '#d7102c', OX = '#8f0b1f', GOLD = '#e9c27a', ROSE = '#ffcf8a', ASH = '#8a7a6a';
  const ACC = (SG && SG.acc) || {};
  const accOf = who => ACC[who] || ACC.solar || k.PAL.almighty;
  const SHADOW = { core: '#ff5a5f', mid: '#8f0b1f', deep: '#0a0304', smoke: '#120406' };
  const WARM = { core: '#fff8ec', mid: '#ffd9c4', deep: '#d7102c', smoke: '#5a2a26' };

  /* ── Painted sheets (EQUINOX-ART-TODO 105): more-<key>.webp, 3 x 2 frames, cut by tools/equinox-sig-fx.py. Add a name to READY
     once its sheet is in; until then nothing is fetched and the code effect plays alone. ── */
  const BASE = window.EQX_FX_BASE != null ? window.EQX_FX_BASE : /\/mockups\//.test(location.pathname) ? '../../' : '';
  const ART_DIR = BASE + 'assets/femc/equinox/battle/art/revamp/skill/', ART_V = 1, FRAME = 0.07;
  const READY = new Set([]);
  const imgs = {}; let artOn = true;
  const img = n => { if (!n || !READY.has(n)) return null; let m = imgs[n]; if (!m) { m = imgs[n] = new Image(); m.decoding = 'async'; m.onerror = () => { m.bad = true; }; m.src = `${ART_DIR}${n}.webp?v=${ART_V}`; } return m; };
  const ready = m => !!(m && !m.bad && m.complete && m.naturalWidth > 0);
  function sheet(key, x, y, size, o = {}) {
    if (!artOn) return; const m = img('more-' + key); if (!m || m.bad) return;
    fx(o.dur || FRAME * 6, (cc, u) => { if (!ready(m)) return; const f = Math.min(5, Math.floor(u * 6)), cw = m.naturalWidth / 3, ch = m.naturalHeight / 2;
      cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = (o.a || 1) * (calm() ? 0.8 : 1);
      cc.drawImage(m, (f % 3) * cw, Math.floor(f / 3) * ch, cw, ch, x - size / 2, y - size / 2, size, size); }, { delay: o.delay, layer: o.layer });
  }
  const preload = key => img('more-' + key);
  const sheetOn = (key, t, s = 1.5, o) => sheet(key, t.x, t.y, Math.max(140, Math.max(t.w, t.h) * s), o);

  /* ── Small shared pieces ── */
  const baseOf = el => (k.base ? k.base(el) : async c => { await k.windup(c); await k.each(c, 0.1, i => land(c, i, { heavy: true, stop: 60 })); }); // demo 173's kit has no base
  const land = (c, i, o = {}) => k.impact(c, i, Object.assign({ sheet: false }, o));
  const quiet = (c, i, o = {}) => land(c, i, Object.assign({ sparks: false }, o));
  const hitsOf = c => (c.data && c.data.hits && c.data.hits.length ? c.data.hits : c.T.map((_, i) => i));
  const who0 = c => (c.data && c.data.mid) || c.by || 'solar';
  const midOf = pts => ({ x: pts.reduce((s, b) => s + b.x, 0) / pts.length, y: pts.reduce((s, b) => s + b.y, 0) / pts.length });
  // the caster's wind-up: her own mark (signature-fx.js) when she has one, else the revamp's sigil
  async function open(c, o = {}) {
    const w = who0(c);
    if (SG && SG.wind && SG.hasMark && SG.hasMark(w)) await SG.wind(c, w, { dur: o.dur || 0.42, pose: o.pose || (o.phys ? 'attack' : 'cast') });
    else await k.windup(c);
  }
  const chev = (tg, col, dir = 1, n = 2, dur = 0.9, delay = 0) => fx(dur, (cc, u) => { for (let i = 0; i < n; i++) { const f = c01(u * 1.6 - i * 0.2), y = tg.y - dir * f * tg.h * 0.5, a = bell(f); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = i % 2 ? BONE : col; cc.lineWidth = 4; cc.lineJoin = 'miter'; cc.beginPath(); cc.moveTo(tg.x - 14, y + dir * 8); cc.lineTo(tg.x, y - dir * 6); cc.lineTo(tg.x + 14, y + dir * 8); cc.stroke(); } }, { delay });
  const motesUp = (tg, P, n = 12, spread = 0.4) => { for (let i = 0; i < k.pn(n); i++) k.emit({ x: tg.x + rnd(-tg.w * spread, tg.w * spread), y: tg.fy - rnd(0, tg.h * 0.4), vx: rnd(-10, 10), vy: rnd(-140, -50), life: rnd(0.7, 1.2), size: rnd(2, 3.5), size1: 0.5, color: pick([P.mid, P.core, P.deep]), delay: rnd(0, 0.35), drag: 0.5, fadeIn: 0.08 }); };
  const ashUp = (x, y, n = 8, col = ['#3a2a26', ASH, INK]) => { for (let i = 0; i < k.pn(n); i++) k.emit({ shape: 'ash', blend: 'source-over', x: x + rnd(-14, 14), y: y + rnd(-10, 10), vx: rnd(-30, 30), vy: rnd(-120, -40), drag: 1, ay: -20, life: rnd(0.6, 1.1), size: rnd(2, 4), size1: 1, color: pick(col), vr: rnd(-6, 6) }); };
  const inkDrops = (x, y, n = 8) => { for (let i = 0; i < k.pn(n); i++) k.emit({ shape: 'drop', blend: 'source-over', x: x + rnd(-16, 16), y, vx: rnd(-40, 40), vy: rnd(-60, 30), ay: 420, life: rnd(0.4, 0.8), size: rnd(1.6, 3.6), size1: 0.6, color: pick([INK, '#2a0509', OX]) }); };
  function ellipseFill(cc, x, y, rx, ry, col, a, blend = 'source-over') { cc.globalCompositeOperation = blend; cc.globalAlpha = a; cc.fillStyle = col; cc.beginPath(); cc.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); cc.fill(); }
  function hand(cc, x, y, s, rot, a, col = INK, curl = 0) { // a long-fingered ink hand, palm at (x, y), fingers up the rot direction
    cc.save(); cc.translate(x, y); cc.rotate(rot); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = col; cc.fillStyle = col; cc.lineCap = 'round';
    cc.beginPath(); cc.ellipse(0, 0, s * 0.28, s * 0.32, 0, 0, TAU); cc.fill();
    for (let f = 0; f < 4; f++) { const an = -0.5 + f * 0.33, L = s * (0.75 + (f === 1 || f === 2 ? 0.15 : 0)); cc.lineWidth = s * 0.12; cc.beginPath(); cc.moveTo(Math.sin(an) * s * 0.2, -s * 0.2); cc.quadraticCurveTo(Math.sin(an) * L * 0.7, -L * 0.7, Math.sin(an + curl) * L * 0.8, -L * (1 - curl * 0.4)); cc.stroke(); }
    cc.lineWidth = s * 0.12; cc.beginPath(); cc.moveTo(s * 0.22, 0); cc.quadraticCurveTo(s * 0.5, -s * 0.15, s * 0.58, -s * 0.42); cc.stroke(); cc.restore();
  }
  function blade(cc, x, y, L, rot, a, col = BONE) { // a straight sword, point up the rot direction
    cc.save(); cc.translate(x, y); cc.rotate(rot); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createLinearGradient(-L * 0.06, 0, L * 0.06, 0); g.addColorStop(0, '#8a7a6a'); g.addColorStop(0.5, col); g.addColorStop(1, '#6a5a50');
    cc.fillStyle = g; cc.beginPath(); cc.moveTo(0, -L); cc.lineTo(L * 0.055, -L * 0.82); cc.lineTo(L * 0.05, 0); cc.lineTo(-L * 0.05, 0); cc.lineTo(-L * 0.055, -L * 0.82); cc.closePath(); cc.fill();
    cc.strokeStyle = INK; cc.lineWidth = 1.4; cc.stroke(); cc.fillStyle = RED; cc.fillRect(-L * 0.16, 0, L * 0.32, L * 0.04); cc.fillStyle = INK; cc.fillRect(-L * 0.03, L * 0.04, L * 0.06, L * 0.16); cc.restore();
  }
  function ribs(cc, x, y, w, h, close, a, col = BONE) { // a ribcage closing round a body: curved bone bars from a spine
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = col; cc.lineCap = 'round';
    cc.lineWidth = Math.max(2, w * 0.05); cc.beginPath(); cc.moveTo(x, y - h / 2); cc.lineTo(x, y + h / 2); cc.stroke();
    for (let i = 0; i < 5; i++) { const yy = y - h * 0.38 + i * h * 0.19, rw = w * (0.55 - Math.abs(i - 2) * 0.06) * (0.35 + 0.65 * close); [-1, 1].forEach(sd => { cc.lineWidth = Math.max(1.5, w * 0.04); cc.beginPath(); cc.moveTo(x, yy); cc.bezierCurveTo(x + sd * rw, yy - h * 0.06, x + sd * rw * 1.05, yy + h * 0.1, x + sd * rw * 0.5 * close, yy + h * 0.14); cc.stroke(); }); }
    cc.strokeStyle = 'rgba(10,3,4,.6)'; cc.lineWidth = 1; cc.stroke(); cc.restore();
  }
  function veil(cc, x, y, w, h, drop, a) { // a bone lace veil drifting down over a body
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; const top = y - h * 0.6, yy = lerp(top - h * 0.6, top, E.out(drop));
    cc.fillStyle = 'rgba(246,239,233,.28)'; cc.beginPath(); cc.moveTo(x - w * 0.15, yy); cc.quadraticCurveTo(x - w * 0.7, yy + h * 0.5, x - w * 0.55, yy + h * 1.05); for (let i = 0; i <= 10; i++) cc.lineTo(lerp(x - w * 0.55, x + w * 0.55, i / 10), yy + h * 1.05 + (i % 2 ? 6 : 0)); cc.quadraticCurveTo(x + w * 0.7, yy + h * 0.5, x + w * 0.15, yy); cc.closePath(); cc.fill();
    cc.strokeStyle = 'rgba(246,239,233,.7)'; cc.lineWidth = 1; cc.stroke(); cc.setLineDash([2, 4]); for (let r = 1; r < 4; r++) { cc.beginPath(); cc.moveTo(x - w * 0.5, yy + h * r * 0.25); cc.quadraticCurveTo(x, yy + h * r * 0.25 + 10, x + w * 0.5, yy + h * r * 0.25); cc.stroke(); } cc.setLineDash([]); cc.restore();
  }
  function chain(cc, x0, y0, x1, y1, a, col = '#3a2a26', s = 6) { // a row of chain links from one point to another
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.floor(L / (s * 1.6))), an = Math.atan2(y1 - y0, x1 - x0);
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.lineWidth = Math.max(1.5, s * 0.35);
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; cc.save(); cc.translate(lerp(x0, x1, f), lerp(y0, y1, f)); cc.rotate(an + (i % 2 ? Math.PI / 2 * 0.0 : 0)); cc.strokeStyle = i % 2 ? col : '#6a5a50'; cc.beginPath(); cc.ellipse(0, 0, s, i % 2 ? s * 0.25 : s * 0.55, 0, 0, TAU); cc.stroke(); cc.restore(); }
    cc.restore();
  }
  function tear(cc, x, y, L, an, open, a, edge = RED, inner = BONE) { // a ragged rip in the air, opening to light
    if (open <= 0.01) return;
    const pts = []; for (let i = 0; i <= 12; i++) { const f = i / 12; pts.push([lerp(-L / 2, L / 2, f), Math.sin(f * Math.PI) * open * L * 0.09 * (0.7 + 0.6 * ((i * 7) % 3) / 2)]); }
    cc.save(); cc.translate(x, y); cc.rotate(an); cc.globalAlpha = a;
    cc.globalCompositeOperation = 'lighter'; cc.fillStyle = calm() ? 'rgba(246,239,233,.55)' : inner;
    cc.beginPath(); pts.forEach(([px, py], i) => (i ? cc.lineTo(px, -py) : cc.moveTo(px, -py))); for (let i = pts.length - 1; i >= 0; i--) cc.lineTo(pts[i][0], pts[i][1]); cc.closePath(); cc.fill();
    cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = edge; cc.lineWidth = 2.6; cc.stroke(); cc.strokeStyle = INK; cc.lineWidth = 1; cc.stroke(); cc.restore();
  }
  function tickRing(cc, x, y, r, lit, a, col = RED, n = 10) { // n clock ticks round a point, the first `lit` of them bright
    cc.save(); cc.translate(x, y); cc.globalAlpha = a; cc.lineCap = 'round';
    for (let i = 0; i < n; i++) { const an = -Math.PI / 2 + i / n * TAU, on = i < lit; cc.globalCompositeOperation = on ? 'lighter' : 'source-over'; cc.strokeStyle = on ? col : 'rgba(246,239,233,.35)'; cc.lineWidth = on ? 4 : 2; cc.beginPath(); cc.moveTo(Math.cos(an) * r * 0.86, Math.sin(an) * r * 0.86); cc.lineTo(Math.cos(an) * r * 1.06, Math.sin(an) * r * 1.06); cc.stroke(); if (on) k.radial(cc, Math.cos(an) * r, Math.sin(an) * r, 10, col, 0.6); }
    cc.restore();
  }
  function scribble(cc, x, y, r, tt, a) { // a static scrawl of whispers circling a head
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = INK; cc.lineWidth = 1.6; cc.beginPath();
    for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU + tt * 2, rr = r * (1 + 0.18 * Math.sin(i * 1.7 + tt * 9)); cc.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.4 + Math.sin(i * 3.3) * 3); }
    cc.stroke(); cc.strokeStyle = RED; cc.lineWidth = 1; cc.stroke(); cc.restore();
  }
  function mouth(cc, x, y, s, open, a) { // a lipless whispering mouth
    cc.save(); cc.translate(x, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = INK; cc.beginPath(); cc.moveTo(-s, 0); cc.quadraticCurveTo(0, -s * 0.5 * open, s, 0); cc.quadraticCurveTo(0, s * 0.8 * open, -s, 0); cc.fill();
    cc.strokeStyle = OX; cc.lineWidth = 1.4; cc.stroke(); cc.fillStyle = BONE; for (let i = -2; i <= 2; i++) cc.fillRect(i * s * 0.3 - s * 0.06, -s * 0.12 * open, s * 0.12, s * 0.16 * open); cc.restore();
  }
  function coffin(cc, x, y, w, h, a, col = BONE, lw = 2) { // a coffin outline (six sides), centred
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = col; cc.lineWidth = lw; cc.beginPath();
    cc.moveTo(x - w * 0.32, y - h / 2); cc.lineTo(x + w * 0.32, y - h / 2); cc.lineTo(x + w / 2, y - h * 0.22); cc.lineTo(x + w * 0.3, y + h / 2); cc.lineTo(x - w * 0.3, y + h / 2); cc.lineTo(x - w / 2, y - h * 0.22); cc.closePath(); cc.stroke();
    cc.beginPath(); cc.moveTo(x, y - h * 0.32); cc.lineTo(x, y + h * 0.05); cc.moveTo(x - w * 0.14, y - h * 0.2); cc.lineTo(x + w * 0.14, y - h * 0.2); cc.stroke(); cc.restore();
  }
  function ecg(cc, x0, x1, y, h, u, a, col = RED) { // a flat heart line that spikes back to life
    cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = col; cc.lineWidth = 2.4; cc.lineJoin = 'round'; cc.beginPath();
    const n = 40, head = u * n; for (let i = 0; i <= Math.min(n, head); i++) { const f = i / n, x = lerp(x0, x1, f), m = i % 13, yy = y - (u > 0.45 ? (m === 5 ? h : m === 6 ? -h * 0.5 : m === 7 ? h * 0.25 : 0) : 0); i ? cc.lineTo(x, yy) : cc.moveTo(x, yy); }
    cc.stroke(); cc.restore();
  }
  function wheel(cc, x, y, r, rot, a, col = BONE) { // a wheel of eight spokes (samsara)
    cc.save(); cc.translate(x, y); cc.rotate(rot); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = col; cc.lineWidth = Math.max(2, r * 0.04);
    cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.stroke(); cc.beginPath(); cc.arc(0, 0, r * 0.2, 0, TAU); cc.stroke();
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; cc.beginPath(); cc.moveTo(Math.cos(an) * r * 0.2, Math.sin(an) * r * 0.2); cc.lineTo(Math.cos(an) * r, Math.sin(an) * r); cc.stroke(); cc.beginPath(); cc.arc(Math.cos(an) * r * 1.08, Math.sin(an) * r * 1.08, r * 0.05, 0, TAU); cc.stroke(); }
    cc.restore();
  }
  function fist(cc, x, y, s, a, col = INK, edge = RED) { // a huge clenched fist seen from the knuckles
    cc.save(); cc.translate(x, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = col; cc.strokeStyle = edge; cc.lineWidth = Math.max(2, s * 0.04);
    for (let i = 0; i < 4; i++) { cc.beginPath(); cc.ellipse(-s * 0.36 + i * s * 0.24, -s * 0.1, s * 0.13, s * 0.18, 0, 0, TAU); cc.fill(); cc.stroke(); }
    cc.beginPath(); cc.ellipse(0, s * 0.22, s * 0.5, s * 0.3, 0, 0, TAU); cc.fill(); cc.stroke(); cc.beginPath(); cc.ellipse(-s * 0.46, s * 0.12, s * 0.12, s * 0.22, -0.4, 0, TAU); cc.fill(); cc.stroke(); cc.restore();
  }
  function candleRing(cc, x, y, rx, n, u, tt, P, a = 1) { // n candles on a floor ellipse, lit one after another
    for (let i = 0; i < n; i++) { const an = Math.PI + i / n * TAU, lit = c01(u * 2 - i / n); k.candle(cc, x + Math.cos(an) * rx, y + Math.sin(an) * rx * 0.26, 16 + 6 * lit, tt + i, P, a * (0.4 + 0.6 * lit), lit); }
  }

  /* ════════ 1. Support ════════ */
  const SUP = {};
  const sup = (id, name, d, run) => { SUP[id] = { id, name, d, run }; };
  const stagger = async (c, gap, fn) => { for (let i = 0; i < c.T.length; i++) { fn(i, c.T[i]); if (i < c.T.length - 1) await k.wait(gap); } };

  sup('heal_one', 'Dia', 'A funeral candle lowers over her, its flame bends down and drips warm light into her; a red stitch pulls shut.', async c => {
    await open(c); const P = WARM;
    await stagger(c, 0.14, (i, t) => {
      const top = t.y - t.h * 0.6;
      fx(1.0, (cc, u, tt) => { const y = lerp(top - 40, top, E.out(c01(u * 2))), a = out(u, 0.75); k.candle(cc, t.x, y, 26, tt, P, a); for (let q = 0; q < 3; q++) { const f = c01(u * 2.2 - 0.6 - q * 0.18); if (f > 0 && f < 1) k.radial(cc, t.x + (q - 1) * 3, lerp(y + 2, t.y, E.in(f)), 7, P.mid, 0.9 * (1 - f), 'lighter', true); } });
      fx(0.9, (cc, u) => { const n = Math.floor(c01((u - 0.45) * 2.2) * 5); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); for (let s = 0; s < n; s++) { const yy = t.y - t.h * 0.12 + s * t.h * 0.07; cc.moveTo(t.x - 8, yy); cc.lineTo(t.x + 8, yy + 4); } cc.stroke(); }, { delay: 0.1 });
      setTimeout(() => {}, 0);
    });
    await k.wait(0.45); c.T.forEach((t, i) => { k.radial; motesUp(t, P, 8); quiet(c, i, { grade: i ? null : 'heal', gradeK: 0.4 }); });
  });
  sup('heal_big', 'Diarama', 'A white lily opens over her, its petals fall round her in a ring and a column of warm light comes down; on a full heal the cracked halo above her mends whole.', async c => {
    await open(c); const P = WARM, full = !!(c.data && c.data.sk && c.data.sk.full);
    await stagger(c, 0.16, (i, t) => {
      const top = t.y - t.h * 0.62;
      fx(1.3, (cc, u) => { k.lily(cc, t.x, top, 26, u * 1.6, P, out(u, 0.7)); });
      fx(1.2, (cc, u) => { const n = 8, f = E.out(c01((u - 0.25) * 1.6)); for (let q = 0; q < n; q++) { const an = q / n * TAU, r = t.w * 0.45 * f; cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.75); cc.fillStyle = BONE; cc.translate(t.x + Math.cos(an) * r, lerp(top, t.fy, f) + Math.sin(an) * r * 0.25); cc.rotate(an); cc.beginPath(); cc.ellipse(0, 0, 7, 2.6, 0, 0, TAU); cc.fill(); cc.restore(); } });
      if (full) fx(1.4, (cc, u) => k.halo(cc, t.x, t.y - t.h * 0.58, 26, u, P, out(u, 0.8), Math.max(0, 1 - E.out(c01((u - 0.3) * 2.2)))));
    });
    await k.wait(0.45); c.T.forEach((t, i) => { k.pillar(t, P, { dur: 0.8, w: 0.35, a: 0.6 }); motesUp(t, P, 12); quiet(c, i, { grade: i ? null : 'heal', gradeK: 0.6 }); });
  });
  sup('heal_all', 'Media', 'A ring of small candles lights under each of the party, one wick after another, and their flames lean in toward her.', async c => {
    await open(c); const P = WARM;
    k.ring(c.foot, { r0: 20, r1: k.W * 0.45, col: P.mid, dur: 0.9, flat: true, w: 3, layer: 'back' });
    await stagger(c, 0.12, (i, t) => fx(1.4, (cc, u, tt) => candleRing(cc, t.x, t.fy, t.w * 0.55, 5, u * 1.4, tt, P, out(u, 0.8)), { layer: 'back' }));
    await k.wait(0.5); await k.each(c, 0.1, i => { motesUp(c.T[i], P, 10); quiet(c, i, { grade: i ? null : 'heal', gradeK: 0.6 }); });
    if (c.data && c.data.sk && c.data.sk.full) { const m = midOf(c.T); fx(1.3, (cc, u) => k.halo(cc, m.x, Math.min(...c.T.map(t => t.y - t.h * 0.6)), 130, u, P, bell(u) * 0.8, 0)); }
  });
  sup('revive', 'Recarm', 'A coffin lid of light lifts off the fallen, a red thread pulls her up by the hand, and a flat heart line jumps back to life across her.', async c => {
    await open(c); const P = WARM;
    await stagger(c, 0.2, (i, t) => {
      fx(1.4, (cc, u) => { const lift = E.out(c01((u - 0.1) * 1.6)); cc.save(); cc.translate(t.x, t.y); cc.rotate(-0.5 * lift); coffin(cc, 0, -lift * t.h * 0.5, t.w * 0.7, t.h * 0.9, out(u, 0.75), BONE, 2.4); cc.restore(); });
      fx(1.2, (cc, u) => { const g = E.out(c01(u * 2)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.8); cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(t.x + t.w * 0.2, t.y - t.h * 0.1); cc.quadraticCurveTo(t.x + t.w * 0.5, t.y - t.h * 0.7, t.x + t.w * 0.3, lerp(t.y, -20, g)); cc.stroke(); }, { delay: 0.2 });
      fx(1.0, (cc, u) => ecg(cc, t.x - t.w * 0.6, t.x + t.w * 0.6, t.y, 26, u, out(u, 0.8)), { delay: 0.35 });
    });
    await k.wait(0.8); c.T.forEach((t, i) => { k.flash(BONE, 0.2, 0.2); motesUp(t, P, 16); quiet(c, i, { stop: 40, grade: 'heal', gradeK: 0.7 }); });
  });
  sup('cure', 'Patra', 'A bell tolls in rings you can see; black thorns are drawn up out of her and burn to ash in the air.', async c => {
    await open(c); const P = WARM;
    k.ring(c.from, { r0: 10, r1: 180, col: BONE, dur: 0.6, w: 2 }); k.ring(c.from, { r0: 10, r1: 180, col: RED, dur: 0.6, w: 2, delay: 0.15 });
    await stagger(c, 0.12, (i, t) => {
      const th = Array.from({ length: 5 }, () => [rnd(-0.35, 0.35), rnd(-0.3, 0.2), rnd(-0.4, 0.4)]);
      fx(1.1, (cc, u) => { const up = E.in(c01((u - 0.2) * 1.5)), a = out(u, 0.6); th.forEach(q => { const x = t.x + q[0] * t.w, y = t.y + q[1] * t.h - up * t.h * 0.7; cc.save(); cc.translate(x, y); cc.rotate(q[2]); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = INK; cc.lineWidth = 2.4; cc.beginPath(); cc.moveTo(0, 14); cc.lineTo(0, -14); for (let s = -1; s <= 1; s++) { cc.moveTo(0, s * 7); cc.lineTo(5, s * 7 - 5); } cc.stroke(); cc.restore(); if (u > 0.6 && Math.random() < 0.2) ashUp(x, y, 2); }); });
    });
    await k.wait(0.55); c.T.forEach((t, i) => quiet(c, i, { grade: i ? null : 'heal', gradeK: 0.4 }));
  });
  sup('ward', 'Protective Suzu', 'Strips of paper charms and small bells circle the party, then a dome of bone glass closes over them and glints.', async c => {
    await open(c); const pts = c.T, m = midOf(pts), rx = Math.max(120, (Math.max(...pts.map(t => t.x)) - Math.min(...pts.map(t => t.x))) * 0.7 + 90), base = Math.max(...pts.map(t => t.fy)), top = Math.min(...pts.map(t => t.y - t.h * 0.7));
    fx(2.0, (cc, u, tt) => { const a = out(u, 0.8); for (let i = 0; i < 8; i++) { const an = tt * 1.4 + i / 8 * TAU, x = m.x + Math.cos(an) * rx * 0.9, y = lerp(base, top, 0.45) + Math.sin(an) * 30; if (i % 2) sh.bellShape(cc, x, y, 12, Math.sin(tt * 6 + i) * 0.4, a); else { cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = BONE; cc.fillRect(x - 5, y - 14, 10, 28); cc.strokeStyle = RED; cc.lineWidth = 1.4; cc.strokeRect(x - 5, y - 14, 10, 28); cc.beginPath(); cc.moveTo(x - 3, y - 6); cc.lineTo(x + 3, y + 6); cc.stroke(); cc.restore(); } } });
    await k.wait(0.6);
    fx(1.4, (cc, u) => { const g = E.out(c01(u * 2)), a = out(u, 0.7); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; cc.strokeStyle = BONE; cc.lineWidth = 2; cc.beginPath(); cc.ellipse(m.x, base, rx, (base - top) * 1.1 * g, 0, Math.PI, TAU); cc.stroke(); cc.globalAlpha = a * 0.12; cc.fillStyle = BONE; cc.fill(); for (let i = 0; i < 6; i++) { const an = Math.PI + (i + 0.5) / 6 * Math.PI; sh.star4(cc, m.x + Math.cos(an) * rx, base + Math.sin(an) * (base - top) * 1.1 * g, 8, BONE, a * bell(c01(u * 2 - i * 0.1))); } });
    sheet('ward', m.x, lerp(base, top, 0.5), rx * 1.6);
    await k.wait(0.4); await k.each(c, 0.06, i => quiet(c, i, { grade: i ? null : 'buff', gradeK: 0.4 }));
  });
  // buffs: what rises for each stat
  function statFx(t, stat, dir, delay = 0) {
    const up = dir > 0;
    if (stat === 'atk') fx(1.0, (cc, u) => { const g = up ? E.back(c01(u * 2.2)) : 1, y = up ? t.y + t.h * 0.2 - g * t.h * 0.15 : lerp(t.y - t.h * 0.9, t.y, E.in(c01(u * 2))), a = out(u, 0.7); if (up) blade(cc, t.x + t.w * 0.32, y, t.h * 0.7 * g, 0.12, a); else { blade(cc, t.x, y, t.h * 0.5, Math.PI + (u > 0.5 ? 0.2 : 0), a, '#8a7a6a'); if (u > 0.5) k.cracks(cc, t.x, y, 26, 5, a, BONE); } }, { delay });
    else if (stat === 'def') fx(1.1, (cc, u) => { if (up) ribs(cc, t.x, t.y, t.w * 0.9, t.h * 0.75, E.out(c01(u * 2.2)), out(u, 0.72)); else { const a = out(u, 0.7); cc.save(); cc.globalAlpha = a; k.cracks(cc, t.x, t.y, t.w * 0.55 * E.out(c01(u * 2)), 8, a, BONE); cc.restore(); if (u > 0.4 && Math.random() < 0.3) k.emit({ shape: 'shard', blend: 'source-over', x: t.x + rnd(-t.w * 0.3, t.w * 0.3), y: t.y + rnd(-t.h * 0.3, t.h * 0.2), vx: rnd(-40, 40), vy: rnd(-40, 20), ay: 500, life: 0.6, size: rnd(3, 5), size1: 2, color: pick([BONE, '#8a7a6a', INK]) }); } }, { delay });
    else if (stat === 'agi') fx(1.1, (cc, u, tt) => { const a = out(u, 0.72), y = t.y - t.h * 0.62; cc.save(); cc.translate(t.x, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = 'rgba(246,239,233,.8)'; cc.lineWidth = 1.6; cc.beginPath(); cc.arc(0, 0, 18, 0, TAU); cc.stroke(); const sp = up ? 26 : 3; for (let g = 0; g < (up ? 4 : 1); g++) { cc.globalAlpha = a * (1 - g * 0.22); cc.strokeStyle = g ? RED : BONE; cc.lineWidth = 2.2; const an = tt * sp - g * 0.3; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.sin(an) * 15, -Math.cos(an) * 15); cc.stroke(); } cc.restore(); if (!up) chain(cc, t.x - t.w * 0.4, t.fy, t.x + t.w * 0.4, t.fy - 4, a, RED, 5); else if (Math.random() < 0.4) sh.feather(cc, t.x + rnd(-t.w * 0.4, t.w * 0.4), t.y + rnd(-t.h * 0.3, t.h * 0.3) - u * 40, 9, rnd(-1, 1), BONE, a * 0.8); }, { delay });
    chev(t, up ? RED : INK, up ? 1 : -1, 2, 0.9, delay + 0.25);
  }
  const statsOf = (c, i) => { const ty = (c.data && c.data.types && c.data.types[i]) || [], b = ty.filter(x => x.t === 'buff'); if (b.length) return b.map(x => [x.stat, x.dir]); const sk = (c.data && c.data.sk) || {}, st = [].concat(sk.stat || c.data && c.data.stat || 'atk'); return st.map(s => [s, c.data && c.data.dir || (sk.type === 'debuff' ? -1 : 1)]); };
  sup('buff', 'Tarukaja / Rakukaja / Sukukaja', 'Attack: a bone sword rises behind her. Defense: a ribcage of bone closes round her. Agility: a clock over her head spins its hand fast, feathers lifting. All three at once for Heat Riser and the like.', async c => {
    await open(c, { pose: 'support' });
    if (c.T.length > 1) k.ring(c.foot, { r0: 20, r1: k.W * 0.4, col: RED, dur: 0.8, flat: true, w: 3, layer: 'back' });
    await stagger(c, 0.12, (i, t) => { statsOf(c, i).forEach(([st, dir], q) => statFx(t, st, dir, q * 0.18)); sheet('buff-' + (statsOf(c, i)[0] || ['atk'])[0], t.x, t.y, Math.max(140, t.h * 1.3)); });
    await k.wait(0.5); c.T.forEach((t, i) => { k.ring({ x: t.x, y: t.fy }, { r0: 6, r1: t.w * 0.6, col: RED, dur: 0.5, flat: true, layer: 'back' }); quiet(c, i, { grade: i ? null : 'buff', gradeK: 0.6 }); });
  });
  sup('debuff', 'Tarunda / Rakunda / Sukunda', 'Attack: a sword falls point-down on the Shadow and cracks. Defense: its hide cracks and flakes. Agility: red chain hobbles it while a clock over it drags. Debilitate does all three.', async c => {
    await open(c, { pose: 'support' });
    if (c.T.length > 1) k.grade('fear', 1.2, 0.4);
    await stagger(c, 0.12, (i, t) => statsOf(c, i).forEach(([st], q) => statFx(t, st, -1, q * 0.18)));
    await k.wait(0.55); c.T.forEach((t, i) => quiet(c, i, { stop: 30 }));
  });
  sup('charge', 'Concentrate / Gather Light', 'Red veins of light climb her from the floor; for magic an eye opens in her palm, for a weapon the light gathers along it; a heartbeat thuds through the floor.', async c => {
    const t = c.T[0], phys = !!(c.data && c.data.sk && c.data.sk.phys); await open(c, { phys, pose: 'support' });
    fx(1.2, (cc, u) => { const g = E.out(c01(u * 1.6)), a = out(u, 0.8); for (let q = 0; q < 5; q++) { const x = t.x + (q - 2) * t.w * 0.15; k.bolt(cc, k.jag(x, t.fy, x + (q - 2) * 4, t.fy - t.h * g * (0.6 + q % 2 * 0.2), 6, 3), k.PAL.elec, a * 0.8, 0.45); } });
    fx(1.1, (cc, u) => { if (phys) { const s = 30 * bell(u); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = BONE; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(c.from.x - s, c.from.y + s * 0.4); cc.lineTo(c.from.x + s, c.from.y - s * 0.4); cc.stroke(); k.radial(cc, c.from.x, c.from.y, s * 1.4, RED, 0.5); } else k.eye(cc, c.from.x, c.from.y, 14, bell(c01(u * 1.3)), 0.95, k.PAL.fear); });
    for (let q = 0; q < 3; q++) k.ring({ x: t.x, y: t.fy }, { r0: 8, r1: t.w * 0.9, col: RED, dur: 0.4, flat: true, layer: 'back', delay: 0.3 + q * 0.28, w: 3 });
    sheet('charge', t.x, t.y, Math.max(150, t.h * 1.3), { delay: 0.2 });
    await k.wait(0.9); quiet(c, 0, { stop: 40, grade: 'buff', gradeK: 0.7 });
  });
  sup('taunt', 'Provoke', 'A spotlight drops on her from above; eyes open on every Shadow and turn to look at her.', async c => {
    const me = (c.data && c.data.party && c.data.party[0]) || c.T[0]; await open(c, { pose: 'support' });
    fx(1.6, (cc, u) => sh.spotlight(cc, me.x, me.x, me.fy, me.w * 1.1, out(u, 0.8)), { layer: 'back' });
    const foes = ((c.data && c.data.foes) || []);
    fx(1.5, (cc, u) => foes.forEach((f, j) => { const o = bell(c01((u - 0.2 - j * 0.08) * 1.4)); k.eye(cc, f.x - f.w * 0.12, f.y - f.h * 0.2, 9, o, 0.95, k.PAL.fear); k.eye(cc, f.x + f.w * 0.12, f.y - f.h * 0.2, 9, o, 0.95, k.PAL.fear); }));
    sheet('taunt', me.x, me.y, Math.max(150, me.h * 1.2));
    await k.wait(0.7); c.T.forEach((t, i) => quiet(c, i));
  });
  sup('dispel', 'Dekaja / Dekunda', 'On Shadows: their glow is peeled off upward like a sheet and burns away at the edges. On the party: black chains on each of them snap and fall as ash.', async c => {
    await open(c, { pose: 'support' }); const party = !!(c.data && c.data.ally);
    await stagger(c, 0.1, (i, t) => {
      if (!party) fx(1.1, (cc, u) => { const up = E.in(c01((u - 0.15) * 1.4)), a = out(u, 0.55); cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); cc.ellipse(t.x, t.y - up * t.h * 0.8, t.w * 0.42 * (1 + up * 0.3), t.h * 0.48 * (1 - up * 0.4), 0, 0, TAU); cc.stroke(); cc.restore(); if (u > 0.4 && Math.random() < 0.4) ashUp(t.x + rnd(-t.w * 0.4, t.w * 0.4), t.y - up * t.h * 0.8, 1, [OX, RED, INK]); });
      else fx(1.0, (cc, u) => { const snap = u > 0.45, a = out(u, 0.6), dx = snap ? E.out((u - 0.45) * 2) * 20 : 0; chain(cc, t.x - t.w * 0.45 - dx, t.y - t.h * 0.2, t.x - dx * 0.2, t.y + t.h * 0.15 + dx, a, INK, 5); chain(cc, t.x + dx * 0.2, t.y + t.h * 0.15 + dx, t.x + t.w * 0.45 + dx, t.y - t.h * 0.2, a, INK, 5); if (snap && Math.random() < 0.3) ashUp(t.x, t.y, 2); });
    });
    sheet('dispel', c.T[0].x, c.T[0].y, Math.max(150, c.T[0].h * 1.3));
    await k.wait(0.5); c.T.forEach((t, i) => quiet(c, i));
  });
  // ailments: one flourish each, played on every Shadow the skill was aimed at (the misses get the flourish half-formed)
  const AILFX = {
    charm: (t, ok) => fx(1.2, (cc, u) => { const g = E.out(c01(u * 1.8)), a = out(u, 0.75) * (ok ? 1 : 0.5); cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = RED; cc.lineWidth = 2.4; cc.beginPath(); cc.ellipse(t.x, t.y - t.h * 0.2, t.w * 0.34 * (1.5 - g * 0.5), 8, 0, 0, TAU * g); cc.stroke(); if (ok && u > 0.4) { sh.heart(cc, t.x + t.w * 0.2, t.y - t.h * 0.22, 12 * E.back(c01((u - 0.4) * 3))); cc.fillStyle = RED; cc.fill(); cc.strokeStyle = INK; cc.lineWidth = 1.2; cc.stroke(); } cc.restore(); }),
    fear: (t, ok) => fx(1.3, (cc, u) => { const rise = E.out(c01(u * 1.8)), a = out(u, 0.75) * (ok ? 1 : 0.5); hand(cc, t.x - t.w * 0.05, t.y - t.h * 0.05 - rise * t.h * 0.12, t.w * 0.38, 0.15, a * 0.92, INK, ok ? c01((u - 0.4) * 2) * 0.6 : 0); ellipseFill(cc, t.x, t.y, t.w * 0.6, t.h * 0.6, 'rgba(10,3,4,.4)', a * 0.5); }),
    distress: (t, ok) => fx(1.4, (cc, u, tt) => { const a = out(u, 0.75) * (ok ? 1 : 0.5); scribble(cc, t.x, t.y - t.h * 0.45, t.w * 0.38, tt, a); for (let q = 0; q < 3; q++) { const an = tt * 2.4 + q / 3 * TAU; mouth(cc, t.x + Math.cos(an) * t.w * 0.45, t.y - t.h * 0.3 + Math.sin(an) * 14, 8, 0.5 + 0.5 * Math.sin(tt * 14 + q), a); } }),
    poison: (t, ok) => fx(1.3, (cc, u) => { const g = E.out(c01(u * 1.5)), a = out(u, 0.72) * (ok ? 1 : 0.5); cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = INK; cc.lineWidth = 2.6; for (let q = 0; q < 5; q++) { const x = t.x + (q - 2) * t.w * 0.14; cc.beginPath(); cc.moveTo(x, t.fy); let y = t.fy; for (let s = 1; s <= 6; s++) { y = t.fy - t.h * 0.75 * g * s / 6; cc.lineTo(x + Math.sin(s * 2 + q) * 6, y); } cc.stroke(); } cc.strokeStyle = OX; cc.lineWidth = 1; cc.stroke(); cc.restore(); if (ok && u > 0.5 && Math.random() < 0.3) inkDrops(t.x, t.y - t.h * 0.2, 1); }),
    bind: (t, ok) => fx(1.1, (cc, u, tt) => sh.loops(cc, t, 3, E.out(c01(u * 2)) * (ok ? 1 : 0.5), RED, 2.4, out(u, 0.75), tt)),
    stilled: (t, ok) => fx(1.5, (cc, u) => { const a = out(u, 0.78) * (ok ? 1 : 0.5); hand(cc, t.x - t.w * 0.25, t.y - t.h * 0.28, t.w * 0.3, -1.1, a, 'rgba(244,241,234,.9)', 0.3); ellipseFill(cc, t.x, t.y, t.w * 0.5, t.h * 0.52, 'rgba(180,176,170,.5)', a * 0.6 * E.out(c01(u * 2)), 'saturation'); }),
    veiled: (t, ok) => fx(1.6, (cc, u) => veil(cc, t.x, t.y, t.w * 0.9, t.h * 0.9, c01(u * 1.6) * (ok ? 1 : 0.6), out(u, 0.8))),
    freeze: (t, ok) => fx(1.1, (cc, u) => { const a = out(u, 0.7) * (ok ? 1 : 0.5); ellipseFill(cc, t.x, t.y, t.w * 0.48, t.h * 0.5, 'rgba(223,231,234,.45)', a * 0.5, 'lighter'); k.cracks(cc, t.x, t.y, t.w * 0.45, 7, a); }),
    shock: (t, ok) => fx(0.9, cc => { if (Math.random() < (ok ? 0.6 : 0.25)) { const an = rnd(0, TAU); k.bolt(cc, k.jag(t.x, t.y, t.x + Math.cos(an) * t.w * 0.6, t.y + Math.sin(an) * t.h * 0.5, 12, 3), k.PAL.elec, 0.9, 0.6); } }),
    eye: (t, ok) => fx(1.1, (cc, u) => k.eye(cc, t.x, t.y - t.h * 0.15, 16, bell(u) * (ok ? 1 : 0.5), 0.95, k.PAL.fear))
  };
  const ailOf = c => { const sk = (c.data && c.data.sk) || {}; return (sk.ail && sk.ail.id) || c.data && c.data.ailId || sk.el || 'fear'; };
  sup('ailment', 'Ailments', 'Charm: a red string ties round it in a bow and a heart knots. Fear: an ink hand rises behind it and covers its eyes. Distress: a scrawl of whispers and mouths circles its head. Poison: black veins climb it from the floor. Bind: red rope. Stilled: a pale hand on its shoulder, the colour going out of it. Veiled: a lace veil drifts down over it.', async c => {
    await open(c, { pose: 'cast' }); const id = ailOf(c), f = AILFX[id] || AILFX.eye, set = (c.data && c.data.ailSet) || null;
    if (c.T.length > 1) k.grade('fear', 1.4, 0.6);
    await stagger(c, 0.12, (i, t) => { f(t, !set || set.has(i) || !(c.data && c.data.use)); sheet('ail-' + id, t.x, t.y, Math.max(140, t.h * 1.3)); });
    await k.wait(0.45); c.T.forEach((t, i) => quiet(c, i));
  });
  sup('insta_light', 'Hama', 'A funeral bell tolls over it, a coffin of light closes round it and lilies open on the floor; if it is taken, a column of white burns it away in petals.', async c => {
    await open(c); const P = k.PAL.light, kl = (c.data && c.data.killed) || new Set();
    sh.bellShape; fx(1.0, (cc, u) => sh.bellShape(cc, c.mid.x, Math.max(50, c.row.top - 50), 34, Math.sin(u * 12) * 0.4 * (1 - u), out(u, 0.8)));
    k.ring({ x: c.mid.x, y: Math.max(50, c.row.top - 50) }, { r0: 10, r1: 260, col: BONE, dur: 0.7, w: 2, delay: 0.2 });
    await k.wait(0.35);
    await stagger(c, 0.12, (i, t) => { fx(1.2, (cc, u) => { const g = E.out(c01(u * 2.4)); coffin(cc, t.x, t.y, t.w * (1.2 - g * 0.4), t.h * (1.25 - g * 0.3), out(u, 0.75), BONE, 2.6); }); fx(1.3, (cc, u) => { for (let q = 0; q < 3; q++) k.lily(cc, t.x + (q - 1) * t.w * 0.3, t.fy, 12, u * 1.6 - q * 0.1, P, out(u, 0.8)); }, { layer: 'back' }); });
    await k.wait(0.5);
    c.T.forEach((t, i) => { if (kl.has(i)) { k.pillar(t, P, { dur: 0.9, w: 0.5 }); k.patch(t, 'petals', 2.4); for (let q = 0; q < k.pn(14); q++) k.emit({ shape: 'petal', blend: 'source-over', x: t.x + rnd(-t.w * 0.4, t.w * 0.4), y: t.y + rnd(-t.h * 0.4, t.h * 0.4), vx: rnd(-40, 40), vy: rnd(-160, -60), drag: 1, ay: 40, life: rnd(0.8, 1.4), size: rnd(3, 6), size1: 2, color: BONE, vr: rnd(-4, 4) }); }
      quiet(c, i, { stop: kl.has(i) ? 70 : 0, flash: kl.has(i) ? 0.25 : 0, flashCol: BONE, grade: i ? null : 'light', gradeK: 0.6 }); });
  });
  sup('insta_dark', 'Mudo', 'A black clock face opens over it and strikes twelve; an ink hand comes up out of the floor and takes it by the ankle; if it is taken, the ink swallows it.', async c => {
    await open(c); const P = k.PAL.dark, kl = (c.data && c.data.killed) || new Set();
    k.grade('dark', 1.6, 0.8);
    await stagger(c, 0.12, (i, t) => { fx(1.1, (cc, u) => { ellipseFill(cc, t.x, t.y - t.h * 0.55, 24, 24, INK, out(u, 0.8) * 0.85); k.clockFace(cc, t.x, t.y - t.h * 0.55, 22, u * 1.4, P, out(u, 0.8)); }); fx(1.2, (cc, u) => { const r = E.out(c01((u - 0.35) * 2)); ellipseFill(cc, t.x, t.fy, t.w * 0.45 * r, t.w * 0.1 * r, INK, out(u, 0.8) * 0.9); hand(cc, t.x - t.w * 0.18, t.fy - r * t.h * 0.25, t.w * 0.26, 0.2, out(u, 0.75) * r, INK, c01((u - 0.6) * 3) * 0.8); }, { layer: 'back' }); });
    await k.wait(0.6);
    c.T.forEach((t, i) => { if (kl.has(i)) { k.patch(t, 'ink', 2.6); inkDrops(t.x, t.fy, 14); } quiet(c, i, { stop: kl.has(i) ? 70 : 0, grade: i ? null : 'fear', gradeK: 0.5 }); });
  });

  // which support recipe a skill gets
  function supKey(sk) {
    const t = sk.type;
    if (t === 'heal') return sk.target === 'allies' ? 'heal_all' : (sk.full || (sk.power || 0) >= 70) ? 'heal_big' : 'heal_one';
    if (t === 'revive') return 'revive';
    if (t === 'cure') return 'cure';
    if (t === 'ward') return 'ward';
    if (t === 'buff' || t === 'support') return 'buff';
    if (t === 'debuff') return 'debuff';
    if (t === 'charge') return 'charge';
    if (t === 'taunt') return 'taunt';
    if (t === 'dispel') return 'dispel';
    if (t === 'ailment') return 'ailment';
    if (t === 'insta') return sk.el === 'light' ? 'insta_light' : 'insta_dark';
    return null;
  }

  /* ════════ 2. Shadow casts ════════ */
  const EN = {};
  const en = (id, name, d, run) => { EN[id] = { id, name, d, run }; };
  // the Shadow's wind-up: a red eye opens in a ring of ink at its heart (a boss: ink fingers creep in from the screen's edges)
  async function shadowOpen(c, o = {}) {
    const f = c.from, boss = !!(c.data && c.data.boss) || o.boss, s = Math.max(18, (f.r || 20)) * (boss ? 1.8 : 1.2), dur = boss ? 0.6 : 0.32;
    if (boss) {
      k.grade('dark', dur + 0.8, 0.9);
      fx(dur + 0.9, (cc, u) => { const g = E.out(c01(u * 1.8)) * out(u, 0.75), W = k.W, H = k.H; for (let i = 0; i < 9; i++) { const side = i % 4, f2 = (i * 0.37) % 1, L = (60 + (i % 3) * 30) * g; const [x, y, an] = side === 0 ? [W * f2, 0, Math.PI / 2] : side === 1 ? [W, H * f2, Math.PI] : side === 2 ? [W * f2, H, -Math.PI / 2] : [0, H * f2, 0]; hand(cc, x + Math.cos(an) * L * 0.6, y + Math.sin(an) * L * 0.6, L * 0.6, an + Math.PI / 2, g * 0.9, INK, 0.4); } });
      sheet('mark-boss', f.x, f.y, s * 4.5, { dur: dur + 0.2 });
    } else sheet('mark-shadow', f.x, f.y, s * 3.4, { dur: dur + 0.15 });
    fx(dur + 0.25, (cc, u, tt) => { const g = E.back(c01(u * 1.8)) * out(u, 0.8); ellipseFill(cc, f.x, f.y, s * 1.2 * g, s * 0.9 * g, INK, 0.85 * g); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = g; cc.strokeStyle = OX; cc.lineWidth = 2; cc.beginPath(); for (let i = 0; i <= 24; i++) { const an = i / 24 * TAU, rr = s * 1.2 * g * (1 + 0.12 * Math.sin(i * 3 + tt * 8)); cc.lineTo(f.x + Math.cos(an) * rr, f.y + Math.sin(an) * rr * 0.75); } cc.stroke(); cc.restore(); k.eye(cc, f.x, f.y, s * 0.8 * g, bell(c01(u * 1.15)), 0.95, SHADOW); if (Math.random() < 0.3) inkDrops(f.x + rnd(-s, s), f.y + s * 0.6, 1); });
    await k.wait(dur);
  }
  const allP = c => c.T.length > 1;
  en('phys', 'Shadow: claws', 'Three ink claw marks rake across her, red under the black; a blunt Shadow\'s blow is an ink fist instead, a stabbing one black needles.', async c => {
    await shadowOpen(c); const el = c.el;
    await stagger(c, 0.1, (i, t) => {
      if (el === 'strike') { fx(0.4, (cc, u) => fist(cc, lerp(c.from.x, t.x, E.in(u)), lerp(c.from.y, t.y, E.in(u)), 26 + 10 * u, 1)); }
      else if (el === 'pierce') { for (let q = 0; q < 4; q++) k.travel(c.from, { x: t.x + rnd(-14, 14), y: t.y + rnd(-20, 20) }, { kind: 'needle', P: SHADOW, dur: 0.18, delay: q * 0.04, size: 8 }); }
      else fx(0.5, (cc, u) => { const g = E.out(c01(u * 2.6)), a = out(u, 0.5); for (let q = 0; q < 3; q++) { const ox = (q - 1) * 14; cc.save(); cc.globalAlpha = a; cc.lineCap = 'round'; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = RED; cc.lineWidth = 7; cc.beginPath(); cc.moveTo(t.x - t.w * 0.35 + ox, t.y - t.h * 0.35); cc.quadraticCurveTo(t.x + ox, t.y, lerp(t.x - t.w * 0.35, t.x + t.w * 0.35, g) + ox, lerp(t.y - t.h * 0.35, t.y + t.h * 0.35, g)); cc.stroke(); cc.strokeStyle = INK; cc.lineWidth = 3.5; cc.stroke(); cc.restore(); } }, { delay: 0.18 });
    });
    await k.wait(0.3); await k.each(c, 0.06, i => land(c, i, { n: 8, stop: 35, punch: 0.4, shake: 0.4 }));
  });
  en('fire', 'Shadow: black fire', 'Fire with a black heart rises under her, like a candle of black wax burning upside down.', async c => {
    await shadowOpen(c); const P = { core: '#ff8a3d', mid: OX, deep: '#2a0509', smoke: INK };
    await stagger(c, 0.08, (i, t) => fx(0.9, (cc, u, tt) => { const h = t.h * 0.9 * E.back(c01(u * 2.4)) * out(u, 0.7); for (let q = 0; q < 3; q++) k.flame(cc, t.x + (q - 1) * t.w * 0.2, t.fy, h * (q === 1 ? 1 : 0.7), t.w * 0.14, tt + q, P, 1); ellipseFill(cc, t.x, t.fy - h * 0.25, t.w * 0.1, h * 0.25, INK, 0.7 * out(u, 0.7)); }));
    await k.wait(0.3); await k.each(c, 0.06, i => land(c, i, { stop: 35, grade: i ? null : 'fire', gradeK: 0.4, patch: 'scorch', patchDur: 1.4 }));
  });
  en('ice', 'Shadow: frost hands', 'Frost hands climb up out of the floor and close round her.', async c => {
    await shadowOpen(c);
    await stagger(c, 0.08, (i, t) => fx(0.9, (cc, u) => { const g = E.out(c01(u * 2)), a = out(u, 0.7); [-1, 1].forEach(sd => hand(cc, t.x + sd * t.w * 0.3, t.fy - g * t.h * 0.4, t.w * 0.3, sd * 0.4, a, 'rgba(223,231,234,.9)', c01((u - 0.4) * 2) * 0.7)); }));
    await k.wait(0.35); await k.each(c, 0.06, i => land(c, i, { stop: 35, grade: i ? null : 'ice', gradeK: 0.4, patch: 'frost', patchDur: 1.4 }));
  });
  en('elec', 'Shadow: red lightning', 'Red lightning runs out of the Shadow along the floor and leaps up into her.', async c => {
    await shadowOpen(c);
    await stagger(c, 0.08, (i, t) => { const pts = k.jag(c.foot.x, c.foot.y, t.x, t.fy, 24, 5).concat([[t.x, t.y]]); fx(0.45, (cc, u) => k.bolt(cc, pts, k.PAL.elec, out(u, 0.6), 1, Math.min(1, u * 3))); });
    await k.wait(0.22); await k.each(c, 0.06, i => land(c, i, { stop: 35, grade: i ? null : 'elec', gradeK: 0.4, patch: 'static', patchDur: 1.2 }));
  });
  en('wind', 'Shadow: ash wind', 'A howl of ash and torn paper whips across her.', async c => {
    await shadowOpen(c);
    await stagger(c, 0.06, (i, t) => { for (let q = 0; q < k.pn(18); q++) k.emit({ shape: pick(['ash', 'petal']), blend: 'source-over', x: c.from.x, y: c.from.y + rnd(-30, 30), vx: (t.x - c.from.x) * rnd(1.6, 2.4), vy: (t.y - c.from.y) * rnd(1.6, 2.4) + rnd(-60, 60), drag: 1.4, life: 0.7, size: rnd(3, 6), size1: 2, color: pick([INK, '#4a3a36', BONE, OX]), vr: rnd(-10, 10), delay: rnd(0, 0.15) }); });
    await k.wait(0.4); await k.each(c, 0.06, i => land(c, i, { stop: 30, grade: i ? null : 'wind', gradeK: 0.4 }));
  });
  en('light', 'Shadow: cold judgement', 'A cold column falls on her, a cracked halo dropping down it and shattering at her feet.', async c => {
    await shadowOpen(c); const P = k.PAL.light;
    await stagger(c, 0.08, (i, t) => { fx(0.8, (cc, u) => k.halo(cc, t.x, lerp(t.y - t.h * 0.9, t.fy, E.in(c01(u * 1.6))), t.w * 0.35, u, P, out(u, 0.7), 1)); k.pillar(t, P, { dur: 0.7, w: 0.3, a: 0.7 }); });
    await k.wait(0.45); await k.each(c, 0.06, i => land(c, i, { stop: 35, grade: i ? null : 'light', gradeK: 0.4, patch: 'wax', patchDur: 1.2 }));
  });
  en('dark', 'Shadow: ink tide', 'Ink rises from the floor under her in a tide, hands reaching up in it.', async c => {
    await shadowOpen(c);
    await stagger(c, 0.08, (i, t) => fx(1.0, (cc, u) => { const h = t.h * 0.7 * E.out(c01(u * 2)) * out(u, 0.65); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 0.9; cc.fillStyle = INK; cc.beginPath(); cc.moveTo(t.x - t.w * 0.5, t.fy + 6); for (let q = 0; q <= 10; q++) { const x = lerp(t.x - t.w * 0.5, t.x + t.w * 0.5, q / 10); cc.lineTo(x, t.fy - h * (0.6 + 0.4 * Math.sin(q * 1.9 + u * 9))); } cc.lineTo(t.x + t.w * 0.5, t.fy + 6); cc.closePath(); cc.fill(); cc.strokeStyle = RED; cc.lineWidth = 1.6; cc.stroke(); cc.restore(); if (h > 10) hand(cc, t.x + t.w * 0.15, t.fy - h, t.w * 0.18, 0.2, out(u, 0.65), INK, 0.3); }));
    await k.wait(0.4); await k.each(c, 0.06, i => land(c, i, { stop: 35, grade: i ? null : 'dark', gradeK: 0.5, patch: 'ink', patchDur: 1.4 }));
  });
  en('almighty', 'Shadow: the eye\'s needle', 'The red eye opens wide and fires a needle of red light through her.', async c => {
    await shadowOpen(c, { long: true });
    await stagger(c, 0.08, (i, t) => fx(0.4, (cc, u) => { const a = out(u, 0.5); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 6 * (1 - u) + 1; cc.beginPath(); cc.moveTo(c.from.x, c.from.y); cc.lineTo(t.x, t.y); cc.stroke(); if (!calm()) { cc.strokeStyle = BONE; cc.lineWidth = 1.2; cc.stroke(); } }));
    await k.wait(0.18); await k.each(c, 0.05, i => land(c, i, { stop: 40, grade: i ? null : 'almighty', gradeK: 0.4 }));
  });
  en('ail', 'Shadow: ailments', 'Whispering mouths drift from the Shadow to her, then the ailment\'s own flourish (charm, fear, distress, poison...).', async c => {
    await shadowOpen(c); const id = ailOf(c), f = AILFX[id] || AILFX.eye, set = (c.data && c.data.ailSet) || null;
    await stagger(c, 0.08, (i, t) => { k.travel(c.from, t, { kind: 'orb', P: SHADOW, dur: 0.3, arc: -0.15, size: 7 }); fx(0.45, (cc, u) => mouth(cc, lerp(c.from.x, t.x, E.out(u)), lerp(c.from.y, t.y, E.out(u)) - Math.sin(u * Math.PI) * 30, 10, 0.5 + 0.5 * Math.sin(u * 30), out(u, 0.8))); });
    await k.wait(0.35); c.T.forEach((t, i) => { f(t, !set || set.has(i)); quiet(c, i); });
  });
  en('debuff', 'Shadow: ink chains', 'Chains of ink lash out of the Shadow and wrap round her; her own power drains down them.', async c => {
    await shadowOpen(c);
    await stagger(c, 0.08, (i, t) => { fx(0.9, (cc, u) => { const g = E.out(c01(u * 2.4)), a = out(u, 0.7); chain(cc, c.from.x, c.from.y, lerp(c.from.x, t.x, g), lerp(c.from.y, t.y, g), a, INK, 6); if (u > 0.4) sh.loops(cc, t, 2, E.out(c01((u - 0.4) * 2.5)), INK, 3, a, u * 3); }); statsOf(c, i).forEach(([st], q) => statFx(t, st, -1, 0.3 + q * 0.15)); });
    await k.wait(0.6); c.T.forEach((t, i) => quiet(c, i));
  });
  en('buff', 'Shadow: black candles', 'Black candles light round the Shadow\'s feet and its glow turns red.', async c => {
    await shadowOpen(c); const P = { core: '#ff5a5f', mid: RED, deep: INK, smoke: INK };
    await stagger(c, 0.08, (i, t) => { fx(1.2, (cc, u, tt) => { for (let q = 0; q < 5; q++) { const an = Math.PI + q / 5 * TAU, x = t.x + Math.cos(an) * t.w * 0.5, y = t.fy + Math.sin(an) * t.w * 0.12; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.8); cc.fillStyle = INK; cc.fillRect(x - 3, y - 18, 6, 18); k.flame(cc, x, y - 19, 12 * c01(u * 3 - q * 0.2), 3, tt + q, P, out(u, 0.8)); } }, { layer: 'back' }); fx(1.0, (cc, u) => k.radial(cc, t.x, t.y, t.w * 0.7, RED, bell(u) * 0.45)); });
    await k.wait(0.5); c.T.forEach((t, i) => { chev(t, RED); quiet(c, i); });
  });
  en('heal', 'Shadow: ink knitting', 'Ink threads knit its wounds shut and a black lily opens over it.', async c => {
    await shadowOpen(c); const P = { core: '#ff5a5f', mid: OX, deep: INK, smoke: INK };
    await stagger(c, 0.08, (i, t) => { fx(1.1, (cc, u) => { k.lily(cc, t.x, t.y - t.h * 0.55, 20, u * 1.6, P, out(u, 0.75)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = INK; cc.lineWidth = 2; cc.beginPath(); for (let s = 0; s < Math.floor(c01(u * 2) * 6); s++) { const yy = t.y - t.h * 0.2 + s * 8; cc.moveTo(t.x - 10, yy); cc.lineTo(t.x + 10, yy + 5); } cc.stroke(); }); });
    await k.wait(0.5); c.T.forEach((t, i) => quiet(c, i));
  });
  function enKey(sk, u) {
    const t = sk.type || 'dmg';
    if (t === 'dmg' || u.skill === 'attack') return ['slash', 'strike', 'pierce'].includes(u.el || sk.el) || u.skill === 'attack' ? 'phys' : EN[u.el || sk.el] ? (u.el || sk.el) : 'almighty';
    if (t === 'ailment') return 'ail';
    if (t === 'debuff') return 'debuff';
    if (t === 'buff') return 'buff';
    if (t === 'heal') return 'heal';
    if (t === 'insta') return sk.el === 'light' ? 'light' : 'dark';
    return null;
  }

  /* ════════ 3. MAX finals ════════ */
  // the opening: the stage goes dark, her mark grows at her hand and ten clock ticks light round it one by one (link rank 10)
  async function maxOpen(c, who, o = {}) {
    const P = accOf(who), r = Math.max(40, (c.from.r || 22) * 3.2);
    k.grade('beat', 1.6, 1); k.flash(INK, 0.3, 0.35);
    fx(1.25, (cc, u, t) => { const g = E.back(c01(u * 2)) * out(u, 0.85); tickRing(cc, c.from.x, c.from.y, r * g, Math.floor(c01(u * 1.4) * 10), g, P.deep === '#8ea4ad' ? BONE : RED); if (SG && SG.mark) { cc.save(); cc.translate(c.from.x, c.from.y); try { SG.mark(cc, who, r * 0.55 * g, u, t); } catch (x) {} cc.restore(); } });
    sheet('max-' + who, c.from.x, c.from.y, r * 3, { dur: 1.0 });
    c.onPose(o.pose || 'cast');
    await k.wait(o.dur || 0.95);
    k.ring(c.from, { r0: 20, r1: 300, col: P.mid, dur: 0.6, w: 5 }); k.flash(P.mid, 0.3, 0.25);
  }
  const FINAL = {};
  const fin = (who, skill, name, d, run) => { FINAL[who] = { who, skill, name, d, run }; };
  fin('akihiko', 'sonic_blitz', 'Sonic Blitz', 'A storm of after-image jabs peppers the Shadow in red static, then the two real blows land as huge impact stars.', async c => {
    const t = c.T[0], H = hitsOf(c); await maxOpen(c, 'akihiko', { pose: 'attack' }); k.grade('elec', 2, 1);
    for (let q = 0; q < k.pn(14); q++) { const x = t.x + rnd(-t.w * 0.4, t.w * 0.4), y = t.y + rnd(-t.h * 0.4, t.h * 0.3); fx(0.18, (cc, u) => { sh.star4(cc, x, y, 16 * bell(u), BONE, bell(u)); }, { delay: q * 0.04 }); }
    await k.wait(0.55);
    for (let j = 0; j < H.length; j++) { const s = 70 + j * 30; fx(0.4, (cc, u) => { sh.star4(cc, t.x, t.y, s * E.out(u), calm() ? '#ff5a5f' : BONE, out(u, 0.4)); k.bolt(cc, k.jag(t.x - s, t.y, t.x + s, t.y + rnd(-20, 20), 14, 3), k.PAL.elec, out(u, 0.4), 0.8); }); land(c, H[j], { heavy: true, stop: 90 + j * 40, punch: 0.9, shake: 0.9, patch: 'static' }); await k.wait(0.3); }
  });
  fin('yukari', 'mediarahan', 'Mediarahan', 'She looses one arrow straight up; it bursts high over the party into a slow rain of white feathers that heals everyone it touches.', async c => {
    await maxOpen(c, 'yukari'); const m = midOf(c.T), top = 40;
    await new Promise(res => fx(0.35, (cc, u) => { const y = lerp(c.from.y, top, E.in(u)); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = BONE; cc.lineWidth = 2.4; cc.beginPath(); cc.moveTo(c.from.x, y + 40); cc.lineTo(c.from.x, y); cc.stroke(); k.radial(cc, c.from.x, y, 14, '#ffd0dc', 0.9, 'lighter', true); }, { end: res }));
    k.ring({ x: c.from.x, y: top }, { r0: 10, r1: 220, col: BONE, dur: 0.6, w: 3 }); k.flash('#ffd9c4', 0.25, 0.2); k.grade('heal', 2.4, 1);
    for (let q = 0; q < k.pn(40); q++) { const x = lerp(m.x - 260, m.x + 260, Math.random()); fx(1.4, (cc, u) => sh.feather(cc, x + Math.sin(u * 6 + q) * 20, lerp(top, m.y + 40, u), 9, Math.sin(u * 5 + q) * 0.8, BONE, out(u, 0.8)), { delay: rnd(0, 0.7) }); }
    await k.wait(0.8); await k.each(c, 0.12, i => { motesUp(c.T[i], WARM, 16); quiet(c, i, { grade: null }); });
  });
  fin('junpei', 'home_run', 'Home Run', 'A pitch comes in from the top of the screen, his swing cuts a huge red arc, the ball smashes into the Shadow, then flies off out of the screen with a crack and a trail.', async c => {
    const t = c.T[0]; await maxOpen(c, 'junpei', { pose: 'attack' });
    await new Promise(res => fx(0.45, (cc, u) => sh.baseball(cc, lerp(k.W * 0.8, c.from.x + 40, u), lerp(-20, c.from.y, E.in(u)), 9, u * 20, 1), { end: res }));
    fx(0.35, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.4); cc.strokeStyle = RED; cc.lineWidth = 22 * (1 - u * 0.6); cc.beginPath(); cc.arc(c.from.x, c.from.y + 30, 110, -2.2, -2.2 + 2.6 * E.out(u)); cc.stroke(); cc.strokeStyle = BONE; cc.lineWidth = 4; cc.stroke(); cc.restore(); });
    await new Promise(res => fx(0.22, (cc, u) => sh.baseball(cc, lerp(c.from.x + 40, t.x, E.in(u)), lerp(c.from.y, t.y, E.in(u)), 10, u * 30, 1), { end: res }));
    k.flash(BONE, 0.35, 0.2); land(c, 0, { heavy: true, stop: 160, punch: 1.4, shake: 1.3, grade: 'phys', gradeK: 1, patch: 'scorch' });
    fx(0.9, (cc, u) => { const x = lerp(t.x, k.W + 40, E.in(u)), y = lerp(t.y, -40, E.out(u)); sh.baseball(cc, x, y, 10 * (1 - u * 0.6), u * 40, 1); k.radial(cc, x, y, 30, '#ff8a3d', 0.6, 'lighter', true); if (Math.random() < 0.7) k.emit({ x, y, vx: rnd(-40, 40), vy: rnd(-40, 40), life: 0.5, size: rnd(2, 3.5), size1: 0.3, color: pick(['#ff8a3d', BONE, RED]) }); }, { delay: 0.15 });
    fx(0.7, (cc, u) => sh.star4(cc, k.W - 40, 40, 40 * bell(u), BONE, bell(u)), { delay: 0.9 });
  });
  fin('mitsuru', 'niflheim', 'Niflheim', 'A single rapier thrust; the Shadow is sealed in a great crystal that blooms open like a frozen flower, and a snap of her fingers shatters it.', async c => {
    const t = c.T[0]; await maxOpen(c, 'mitsuru', { pose: 'attack' });
    await k.travel(c.from, t, { kind: 'needle', P: k.PAL.ice, dur: 0.16, size: 26 });
    k.grade('ice', 2.4, 1);
    fx(1.4, (cc, u) => { const g = E.out(c01(u * 2)), a = out(u, 0.8); for (let q = 0; q < 8; q++) { const an = q / 8 * TAU; cc.save(); cc.translate(t.x, t.y); cc.rotate(an); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; const L = t.h * 0.55 * g, gr = cc.createLinearGradient(0, 0, 0, -L); gr.addColorStop(0, 'rgba(142,164,173,.6)'); gr.addColorStop(1, 'rgba(255,255,255,.95)'); cc.fillStyle = gr; cc.beginPath(); cc.moveTo(-L * 0.18, 0); cc.quadraticCurveTo(-L * 0.25, -L * 0.7, 0, -L); cc.quadraticCurveTo(L * 0.25, -L * 0.7, L * 0.18, 0); cc.fill(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 1; cc.stroke(); cc.restore(); } if (u > 0.7) k.cracks(cc, t.x, t.y, t.w * 0.8 * E.out((u - 0.7) * 3.3), 9, a); });
    await k.wait(1.0); fx(0.3, (cc, u) => sh.star4(cc, c.from.x, c.from.y, 18 * bell(u), BONE, bell(u)));
    await k.wait(0.15); k.burst(t.x, t.y, 26, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 200, max: 560, s0: 3, s1: 8 });
    land(c, 0, { heavy: true, stop: 140, punch: 1.2, shake: 1.1, flash: 0.25, flashCol: '#dfe7ea', patch: 'frost', patchDur: 3.4 });
  });
  fin('aigis', 'triple_down', 'Triple Down', 'Three red reticles lock onto the Shadow one after another; three tracer rounds, three muzzle flashes, spent casings ringing down.', async c => {
    const t = c.T[0], H = hitsOf(c); await maxOpen(c, 'aigis', { pose: 'attack' });
    const spots = H.map((_, j) => ({ x: t.x + (j - 1) * t.w * 0.18, y: t.y + (j % 2 ? -1 : 1) * t.h * 0.12 }));
    spots.forEach((s, j) => fx(1.3, (cc, u, tt) => sh.reticle(cc, s.x, s.y, 26, tt, c01(u * 3 - j * 0.5), out(u, 0.85)), { delay: j * 0.15 }));
    await k.wait(0.7); k.grade('phys', 1.6, 1);
    for (let j = 0; j < H.length; j++) { const s = spots[j] || t; fx(0.12, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ff8a3d'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(c.from.x, c.from.y); cc.lineTo(s.x, s.y); cc.stroke(); k.radial(cc, c.from.x, c.from.y, 30, '#ff8a3d', 1 - u, 'lighter', true); }); for (let q = 0; q < 2; q++) k.emit({ shape: 'shard', blend: 'source-over', x: c.from.x, y: c.from.y, vx: rnd(-80, -20), vy: rnd(-160, -80), ay: 700, life: 0.8, size: 3, size1: 3, color: GOLD, vr: 12 }); land(c, H[j], { heavy: true, stop: 70, punch: 0.6, shake: 0.6 }); await k.wait(0.2); }
  });
  fin('ken', 'samsara', 'Samsara', 'A great wheel of eight spokes turns over the row; spears of light fall from its rim, and every Shadow it takes comes apart into lilies.', async c => {
    await maxOpen(c, 'ken'); const P = k.PAL.light, kl = (c.data && c.data.killed) || new Set(), cy = Math.max(60, c.row.top - 60);
    k.grade('light', 2.6, 1);
    fx(2.2, (cc, u) => wheel(cc, c.mid.x, cy, Math.min(220, (c.row.x1 - c.row.x0) * 0.35), u * 3, out(u, 0.85) * E.out(c01(u * 2))));
    await k.wait(0.6);
    await k.each(c, 0.12, i => { const t = c.T[i]; fx(0.3, (cc, u) => sh.spear(cc, t.x, lerp(cy, t.y, E.in(u)), Math.PI / 2, 60, 1)); });
    await k.wait(0.3);
    c.T.forEach((t, i) => { if (kl.has(i)) { k.patch(t, 'petals', 3); for (let q = 0; q < 3; q++) fx(1.4, (cc, u) => k.lily(cc, t.x + (q - 1) * t.w * 0.25, t.y + (q % 2) * 20, 18, u * 1.4, P, out(u, 0.8)), { delay: q * 0.1 }); } else fx(1.2, (cc, u) => k.halo(cc, t.x, t.y - t.h * 0.55, t.w * 0.3, u, P, out(u, 0.8), 1)); quiet(c, i, { stop: kl.has(i) ? 70 : 30, flash: kl.has(i) ? 0.2 : 0, flashCol: BONE }); });
  });
  fin('koromaru', 'die_for_me', 'Die for Me!', 'Three hound heads of ink rise from the floor behind the row and howl in rings; a clock strikes, and whatever it takes is dragged down into the ink.', async c => {
    await maxOpen(c, 'koromaru'); const kl = (c.data && c.data.killed) || new Set();
    k.grade('fear', 2.6, 1);
    fx(2.0, (cc, u) => { const g = E.out(c01(u * 1.8)), a = out(u, 0.8); for (let h = 0; h < 3; h++) { const x = c.mid.x + (h - 1) * 120, y = c.row.fy - g * (160 + (h === 1 ? 40 : 0)); ellipseFill(cc, x, y, 46, 40, INK, a * 0.92); sh.jaw(cc, x + 30, y + 10, 30, 0.4 + 0.4 * Math.sin(u * 20 + h), 0, a); k.eye(cc, x - 10, y - 10, 7, 1, a, SHADOW); } }, { layer: 'back' });
    for (let q = 0; q < 3; q++) k.ring({ x: c.mid.x, y: c.row.fy - 180 }, { r0: 20, r1: 340, col: q % 2 ? RED : BONE, dur: 0.7, w: 3, delay: 0.5 + q * 0.12 });
    await k.wait(0.9); fx(0.9, (cc, u) => k.clockFace(cc, c.mid.x, c.row.top - 40, 40, u * 1.4, k.PAL.dark, out(u, 0.8)));
    await k.wait(0.5);
    c.T.forEach((t, i) => { if (kl.has(i)) { k.patch(t, 'ink', 3); inkDrops(t.x, t.fy, 16); fx(0.9, (cc, u) => hand(cc, t.x, t.fy - t.h * 0.2 * (1 - u), t.w * 0.35, 0, out(u, 0.7), INK, u * 0.8)); } quiet(c, i, { stop: kl.has(i) ? 70 : 30 }); });
  });
  fin('shinjiro', 'gods_hand', 'God\'s Hand', 'A giant fist of ink and red comes down from above the screen onto the Shadow; the floor caves in cracks and dust.', async c => {
    const t = c.T[0]; await maxOpen(c, 'shinjiro', { pose: 'attack' });
    await new Promise(res => fx(0.5, (cc, u) => fist(cc, t.x, lerp(-200, t.y - t.h * 0.1, E.in(u)), Math.max(140, t.w * 0.9), 1), { end: res }));
    fx(0.5, (cc, u) => fist(cc, t.x, t.y - t.h * 0.1 + u * 10, Math.max(140, t.w * 0.9), out(u, 0.3)));
    fx(1.8, (cc, u) => k.cracks(cc, t.x, t.fy, t.w * 1.6 * E.out(c01(u * 4)), 13, out(u, 0.7), '#cdbfb6'), { layer: 'back' });
    for (let q = 0; q < k.pn(20); q++) k.emit({ shape: 'ash', blend: 'source-over', x: t.x + rnd(-t.w, t.w), y: t.fy, vx: rnd(-200, 200), vy: rnd(-300, -80), ay: 600, life: rnd(0.6, 1.1), size: rnd(3, 6), size1: 2, color: pick(['#4a3a36', ASH, INK]), vr: rnd(-8, 8) });
    k.flash(BONE, 0.3, 0.2); land(c, 0, { heavy: true, stop: 180, punch: 1.5, shake: 1.6, grade: 'phys', gradeK: 1, gradeDur: 0.9 });
  });
  fin('jihoon', 'showstopper', 'Showstopper', 'The lights go down and a spotlight finds him; goblin fires circle up into a twister that walks onto the Shadow, then a red chevron climbs him.', async c => {
    const t = c.T[0], me = (c.data && c.data.party && c.data.party[0]) || { x: c.from.x, y: c.from.y, fy: c.foot.y, w: 80, h: 200 }; await maxOpen(c, 'jihoon');
    fx(2.4, (cc, u) => sh.spotlight(cc, me.x, me.x, me.fy, 90, out(u, 0.85)), { layer: 'back' });
    k.grade('wind', 2.2, 1);
    await new Promise(res => fx(1.3, (cc, u, tt) => { const x = lerp(c.from.x + 60, t.x, E.inOut(c01((u - 0.2) / 0.6))), a = out(u, 0.85); for (let q = 0; q < 14; q++) { const f = q / 14, an = tt * 8 + q, r = 14 + f * 50, y = t.fy - f * t.h * 1.3; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.7; cc.strokeStyle = BONE; cc.lineWidth = 1.4; cc.beginPath(); cc.ellipse(x, y, r, r * 0.25, 0, 0, TAU); cc.stroke(); k.radial(cc, x + Math.cos(an) * r, y + Math.sin(an) * r * 0.25, 7, q % 3 ? '#cfe9ff' : '#ff8a3d', a * 0.8, 'lighter', true); } }, { end: res }));
    land(c, 0, { heavy: true, stop: 120, punch: 1.1, shake: 1, patch: 'petals' }); chev(me, RED, 1, 3, 1.1, 0.2);
  });
  fin('minji', 'salvation', 'Salvation', 'A viewfinder frames the whole party, the shutter closes and opens, and the picture develops in a wash of white that heals and cures all of them.', async c => {
    await maxOpen(c, 'minji'); const m = midOf(c.T), w = Math.max(240, (Math.max(...c.T.map(t => t.x)) - Math.min(...c.T.map(t => t.x))) + 200), h = Math.max(...c.T.map(t => t.h)) * 1.2;
    fx(2.0, (cc, u, tt) => { sh.brackets(cc, m.x, m.y, w * lerp(1.3, 1, E.out(c01(u * 2))), h, 28, BONE, 3, out(u, 0.85)); if (Math.floor(tt * 2) % 2 === 0) { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.85); cc.fillStyle = RED; cc.beginPath(); cc.arc(m.x - w / 2 + 20, m.y - h / 2 + 20, 6, 0, TAU); cc.fill(); } });
    await k.wait(0.6); fx(0.5, (cc, u) => sh.aperture(cc, m.x, m.y, Math.min(w, h) * 0.6, bell(u), u * 2, 0.9));
    await k.wait(0.35); k.flash(calm() ? '#ffd9c4' : BONE, 0.45, 0.5); k.grade('light', 2, 0.9);
    fx(1.4, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.4) * 0.5; cc.fillStyle = '#fff1e8'; cc.fillRect(m.x - w / 2, m.y - h / 2, w, h); });
    await k.each(c, 0.1, i => { motesUp(c.T[i], WARM, 16); quiet(c, i); });
  });
  fin('jungwon', 'diamond_dust', 'Diamond Dust', 'The tortoise shell\'s hexes draw themselves in frost over the Shadow, the serpent winds once round them, then the whole lattice turns to diamond and bursts into glittering dust.', async c => {
    const t = c.T[0]; await maxOpen(c, 'jungwon'); k.grade('ice', 2.6, 1);
    const hx = []; for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) if (Math.abs(q + r) <= 2) hx.push([q, r]);
    fx(1.6, (cc, u) => { const R = Math.max(16, t.w * 0.14), a = out(u, 0.85); hx.forEach(([q, r], j) => { const g = c01(u * 2.4 - j * 0.03); if (g <= 0) return; const x = t.x + R * 1.75 * (q + r / 2), y = t.y + R * 1.5 * r; sh.hexPath(cc, x, y, R * g, 0); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = u > 0.7 ? '#ffffff' : '#dfe7ea'; cc.lineWidth = 1.6; cc.stroke(); if (u > 0.7) { cc.globalAlpha = a * 0.2; cc.fillStyle = '#ffffff'; cc.fill(); } }); });
    fx(1.0, (cc, u) => { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = '#3b4a52'; cc.lineWidth = 6; cc.lineCap = 'round'; cc.beginPath(); for (let q = 0; q <= 50 * E.out(c01(u * 1.5)); q++) { const an = q / 50 * TAU * 1.2; cc.lineTo(t.x + Math.cos(an) * t.w * 0.6, t.y + Math.sin(an) * t.h * 0.45); } cc.stroke(); }, { delay: 0.4 });
    await k.wait(1.3);
    for (let q = 0; q < k.pn(50); q++) k.emit({ shape: pick(['flake', 'glow']), x: t.x + rnd(-t.w * 0.5, t.w * 0.5), y: t.y + rnd(-t.h * 0.5, t.h * 0.5), vx: rnd(-160, 160), vy: rnd(-200, 60), ay: 120, drag: 1.2, life: rnd(0.8, 1.5), size: rnd(1.5, 3.5), size1: 0.5, color: pick(['#ffffff', '#dfe7ea', BONE]), vr: 4 });
    land(c, 0, { heavy: true, stop: 140, punch: 1.2, shake: 1, flash: 0.25, flashCol: '#dfe7ea', patch: 'frost', patchDur: 3.6 });
  });
  fin('haechan', 'thunder_reign', 'Thunder Reign', 'A crescent hangs over the Shadow and a crown of red lightning comes down off both its horns, again and again, all into one point; the static stays.', async c => {
    const t = c.T[0]; await maxOpen(c, 'haechan'); const P = k.PAL.elec, cx = t.x, cy = Math.max(60, t.y - t.h * 1.1);
    k.grade('elec', 2.6, 1);
    fx(2.2, (cc, u) => { cc.save(); cc.translate(cx, cy); cc.rotate(-0.4); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.85) * E.out(c01(u * 2)); sh.crescent(cc, 46, 0.55); cc.fillStyle = 'rgba(246,239,233,.92)'; cc.fill(); cc.restore(); });
    await k.wait(0.5);
    for (let q = 0; q < 6; q++) { const sd = q % 2 ? 1 : -1, pts = k.jag(cx + sd * 34, cy + sd * 20, t.x + rnd(-10, 10), t.y, 26, 5); fx(0.3, (cc, u) => k.bolt(cc, pts, P, out(u, 0.4), 1.4, Math.min(1, u * 4))); if (q === 3) land(c, 0, { heavy: true, stop: 150, punch: 1.2, shake: 1.2, flash: 0.3, flashCol: '#ff5a5f', patch: 'static', patchDur: 3.4 }); await k.wait(0.1); }
  });
  fin('hanni', 'garudyne', 'Garudyne', 'Âu Cơ\'s wings sweep once and a vortex of feathers spins up round the Shadow, then every feather turns point-first and flies through it as one spear.', async c => {
    const t = c.T[0]; await maxOpen(c, 'hanni'); k.grade('wind', 2.2, 1);
    fx(1.0, (cc, u) => { const o = E.back(c01(u * 2)), a = out(u, 0.7); sh.wing(cc, c.from.x - 10, c.from.y, 120, o, -1, a); sh.wing(cc, c.from.x + 10, c.from.y, 120, o, 1, a); });
    const n = k.pn(30), fs = Array.from({ length: n }, () => [rnd(0, TAU), rnd(30, 90)]);
    await new Promise(res => fx(1.4, (cc, u, tt) => { const go = E.in(c01((u - 0.6) / 0.35)); fs.forEach((f, j) => { const an = f[0] + tt * 7, x = lerp(t.x + Math.cos(an) * f[1], t.x + t.w * 0.2, go), y = lerp(t.y + Math.sin(an) * f[1] * 0.5, t.y, go); sh.feather(cc, x, y, 10, go > 0 ? Math.PI / 2 : an + Math.PI / 2, j % 3 ? BONE : RED, out(u, 0.9)); }); }, { end: res }));
    land(c, 0, { heavy: true, stop: 120, punch: 1.1, shake: 0.9, patch: 'petals' });
  });
  fin('yunjin', 'samarecarm', 'Samarecarm', 'A bell tolls once; a road of lanterns lights down from the top of the screen to the fallen, and she walks back up it on a pale path, whole.', async c => {
    await maxOpen(c, 'yunjin');
    await stagger(c, 0.3, (i, t) => { fx(2.0, (cc, u, tt) => { for (let q = 0; q < 7; q++) { const f = q / 6, x = lerp(t.x + 140, t.x, f), y = lerp(20, t.y - t.h * 0.5, f); sh.lantern(cc, x, y, 10, c01(u * 2 - f), out(u, 0.85), tt); } cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.8) * 0.45; cc.fillStyle = BONE; cc.fillRect(t.x - 10, t.fy - t.h * 1.2 * E.out(c01((u - 0.4) * 2)), 20, t.h * 1.2 * E.out(c01((u - 0.4) * 2))); }); sh.bellShape; fx(1.0, (cc, u) => sh.bellShape(cc, t.x + 160, 50, 22, Math.sin(u * 12) * 0.4 * (1 - u), out(u, 0.8))); });
    await k.wait(1.1); c.T.forEach((t, i) => { ecgOnce(t); motesUp(t, WARM, 18); quiet(c, i, { stop: 50, flash: 0.2, flashCol: '#ffd9c4', grade: 'heal', gradeK: 0.8 }); });
  });
  const ecgOnce = t => fx(0.9, (cc, u) => ecg(cc, t.x - t.w * 0.6, t.x + t.w * 0.6, t.y, 24, u, out(u, 0.8)));
  fin('hyein', 'bufudyne', 'Bufudyne', 'Threads of frost are woven back and forth over the Shadow on a loom you can\'t see, pulled taut into a cloth of ice, and the cloth snaps tight.', async c => {
    const t = c.T[0]; await maxOpen(c, 'hyein'); k.grade('ice', 2.2, 1);
    fx(1.5, (cc, u) => { const n = 10, w = t.w * 0.9, h = t.h * 0.9, a = out(u, 0.85); cc.globalCompositeOperation = 'lighter'; cc.lineWidth = 1.4; for (let q = 0; q < n; q++) { const f = c01(u * 2.4 - q * 0.1); if (f <= 0) continue; const y = t.y - h / 2 + q / (n - 1) * h, x0 = t.x - w / 2, x1 = lerp(x0, t.x + w / 2, f); cc.globalAlpha = a; cc.strokeStyle = q % 2 ? '#dfe7ea' : '#ffffff'; cc.beginPath(); cc.moveTo(x0, y); cc.lineTo(x1, y); cc.stroke(); cc.beginPath(); const x = t.x - w / 2 + q / (n - 1) * w; cc.moveTo(x, t.y - h / 2); cc.lineTo(x, lerp(t.y - h / 2, t.y + h / 2, f)); cc.stroke(); } if (u > 0.7) { cc.globalAlpha = a * 0.25; cc.fillStyle = '#ffffff'; cc.fillRect(t.x - w / 2, t.y - h / 2, w, h); } });
    fx(1.3, (cc, u) => sh.shuttle(cc, lerp(t.x - t.w * 0.6, t.x + t.w * 0.6, (Math.sin(u * 12) + 1) / 2), t.y + Math.sin(u * 24) * t.h * 0.35, 14, 0, out(u, 0.8)));
    await k.wait(1.2); land(c, 0, { heavy: true, stop: 130, punch: 1.1, shake: 0.9, flash: 0.2, flashCol: '#dfe7ea', patch: 'frost', patchDur: 3.2 });
  });
  fin('chaewon', 'garudyne', 'Garudyne', 'Four counts tick up over the Shadow, the baton comes down on four, and a birth-wind spirals out of the beat and through it.', async c => {
    const t = c.T[0]; await maxOpen(c, 'chaewon');
    for (let q = 0; q < 4; q++) { fx(0.32, (cc, u) => sh.txt(cc, String(q + 1), t.x, t.y - t.h * 0.7, 40 * E.back(c01(u * 3)), q === 3 ? RED : BONE, out(u, 0.6))); await k.wait(0.18); }
    k.grade('wind', 2, 1);
    fx(1.0, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = BONE; cc.lineWidth = 2; for (let q = 0; q < 3; q++) { cc.beginPath(); for (let s = 0; s <= 40; s++) { const f = s / 40, an = f * TAU * 2 + q * 2 + u * 10, r = f * t.w * 0.8 * E.out(u); cc.lineTo(t.x + Math.cos(an) * r, t.y + Math.sin(an) * r * 0.6); } cc.stroke(); } });
    await k.wait(0.2); land(c, 0, { heavy: true, stop: 110, punch: 1, shake: 0.8, patch: 'petals' });
  });
  fin('sakura', 'ziodyne', 'Ziodyne', 'Uzume\'s spotlight swings onto the Shadow, her bells shake, and a sun splits out of the dark above it and drops one great red bolt.', async c => {
    const t = c.T[0]; await maxOpen(c, 'sakura');
    fx(1.8, (cc, u) => sh.spotlight(cc, lerp(t.x - 200, t.x, E.out(c01(u * 2))), t.x, t.fy, t.w * 0.9, out(u, 0.85)), { layer: 'back' });
    for (let q = 0; q < 3; q++) fx(0.5, (cc, u) => sh.bellShape(cc, c.from.x + (q - 1) * 18, c.from.y - 30, 9, Math.sin(u * 30) * 0.5, out(u, 0.7)), { delay: 0.2 + q * 0.05 });
    await k.wait(0.6); const cy = Math.max(50, t.y - t.h * 1.1); k.grade('elec', 2.2, 1);
    fx(1.2, (cc, u) => { const g = E.out(c01(u * 2.5)); k.radial(cc, t.x, cy, 50 * g, '#ffcf8a', out(u, 0.7), 'lighter', true); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = '#ffcf8a'; cc.lineWidth = 2; for (let q = 0; q < 12; q++) { const an = q / 12 * TAU; cc.beginPath(); cc.moveTo(t.x + Math.cos(an) * 30 * g, cy + Math.sin(an) * 30 * g); cc.lineTo(t.x + Math.cos(an) * 60 * g, cy + Math.sin(an) * 60 * g); cc.stroke(); } });
    await k.wait(0.35); const pts = k.jag(t.x, cy, t.x, t.y, 28, 5); fx(0.4, (cc, u) => k.bolt(cc, pts, k.PAL.elec, out(u, 0.5), 2.2, Math.min(1, u * 5)));
    land(c, 0, { heavy: true, stop: 130, punch: 1.2, shake: 1.1, flash: 0.3, flashCol: '#ff5a5f', patch: 'static', patchDur: 3 });
  });
  fin('kazuha', 'bufudyne', 'Bufudyne', 'Her fan snaps open; a ribbon of river winds round the Shadow in a full turn, rears up into a wave and freezes, then she closes the fan and it shatters.', async c => {
    const t = c.T[0]; await maxOpen(c, 'kazuha');
    fx(1.6, (cc, u) => sh.fanShape(cc, c.from.x, c.from.y, 40, E.back(c01(u * 3)) * (u < 0.85 ? 1 : 1 - (u - 0.85) * 6), -Math.PI / 2, out(u, 0.9)));
    k.grade('ice', 2.2, 1);
    fx(1.4, (cc, u, tt) => { const g = E.out(c01(u * 1.6)), fr = c01((u - 0.6) * 3), a = out(u, 0.85); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.7; cc.strokeStyle = fr > 0 ? '#ffffff' : '#dfe7ea'; cc.lineWidth = 8 * (1 - fr * 0.5); cc.lineCap = 'round'; cc.beginPath(); for (let s = 0; s <= 50 * g; s++) { const f = s / 50, an = f * TAU, rr = t.w * 0.55 * (1 + f * 0.2); cc.lineTo(t.x + Math.cos(an) * rr, t.fy - t.h * 0.1 - f * t.h * 0.7 + Math.sin(an) * rr * 0.25 + Math.sin(tt * 6 + s) * 2); } cc.stroke(); cc.restore(); });
    await k.wait(1.3); k.burst(t.x, t.y, 20, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 160, max: 460, s0: 3, s1: 7 });
    land(c, 0, { heavy: true, stop: 120, punch: 1.1, shake: 0.9, patch: 'frost', patchDur: 3 });
  });
  fin('eunchae', 'morning_glory', 'Morning Glory', 'Her parasol opens over the field; morning glories climb out of the floor round the Shadow and open all at once as a dawn rises behind it, old coins spilling from the light.', async c => {
    const t = c.T[0]; await maxOpen(c, 'eunchae'); k.grade('light', 2.4, 1);
    fx(2.0, (cc, u, tt) => sh.parasolTop(cc, c.from.x, c.from.y - 60, 60, E.back(c01(u * 2)), tt * 2, out(u, 0.85)));
    fx(1.8, (cc, u) => { const g = E.out(c01(u * 1.6)), a = out(u, 0.85); for (let q = 0; q < 6; q++) { const x = t.x + (q - 2.5) * t.w * 0.2, h = t.h * 0.5 * g * (0.7 + (q % 2) * 0.3); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = '#4a3a36'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x, t.fy); cc.quadraticCurveTo(x + 12, t.fy - h * 0.5, x, t.fy - h); cc.stroke(); const o = E.back(c01((u - 0.5) * 2.5)); if (o > 0) { cc.fillStyle = q % 2 ? BONE : RED; cc.beginPath(); for (let p = 0; p < 5; p++) { const an = p / 5 * TAU; cc.lineTo(x + Math.cos(an) * 9 * o, t.fy - h + Math.sin(an) * 9 * o); } cc.closePath(); cc.fill(); cc.strokeStyle = INK; cc.lineWidth = 1; cc.stroke(); } } }, { layer: 'back' });
    await k.wait(0.9); fx(1.0, (cc, u) => { const r = t.w * 0.6, cy = t.fy - E.out(c01(u * 1.5)) * r; cc.save(); cc.beginPath(); cc.rect(t.x - r * 2, 0, r * 4, t.fy); cc.clip(); k.radial(cc, t.x, cy, r * 1.8, '#ffcf8a', out(u, 0.7) * 0.7, 'lighter', true); cc.restore(); });
    for (let q = 0; q < k.pn(14); q++) { const x = t.x + rnd(-t.w * 0.5, t.w * 0.5), fl = rnd(0, 6); fx(0.7, (cc, u) => sh.coin(cc, x, lerp(t.y - t.h * 0.6, t.fy, E.in(u)), 6, fl + u * 18, 1), { delay: 0.4 + rnd(0, 0.5) }); }
    await k.wait(0.45); land(c, 0, { heavy: true, stop: 120, punch: 1, flash: 0.25, flashCol: '#ffcf8a', patch: 'petals', patchDur: 3 });
  });
  // a final with no recipe of its own (a fighter added later): her mark's opening, then the element's strongest base take
  async function finalFallback(c, who) { await maxOpen(c, who); c.v = pick(['A', 'B']); c.tier = Math.max(2, c.tier || 2); await baseOf(c.el)(c); }

  /* ── Solar's gifts: skills she learns from a friend's MAX link (build.js 'max' perks) ── */
  const GIFT = { grand_slam: 'junpei', frozen_verdict: 'mitsuru', featherman_strike: 'ken', megidolaon: 'elizabeth', runway: 'hyein', big_hug: 'junkyu', just_eat: 'chenle', low_flame: 'jay', clean_vault: 'niki', triple_axel: 'sunghoon', titanic_kiss: 'ann', pirouette: 'kasumi' };
  async function giftOpen(c, giver) {
    const r = Math.max(30, (c.from.r || 22) * 2.4);
    fx(1.1, (cc, u, t) => { const g = E.back(c01(u * 2)) * out(u, 0.85), sp = (1 - E.inOut(c01(u * 1.3))) * r * 1.6; cc.save(); cc.translate(c.from.x, c.from.y); try { if (SG && SG.mark) { SG.mark(cc, 'solar', r * 0.6 * g, u, t); if (SG.hasMark(giver)) { cc.translate(Math.cos(t * 5) * sp, Math.sin(t * 5) * sp * 0.6); SG.mark(cc, giver, r * 0.4 * g * (1 - c01((u - 0.7) * 3)), u, t); } } } catch (x) {} cc.restore(); k.radial(cc, c.from.x, c.from.y, r * 1.2 * g, GOLD, 0.35 * g, 'lighter', true); });
    k.grade('beat', 1.2, 0.7); await k.wait(0.8);
    k.ring(c.from, { r0: 10, r1: 220, col: GOLD, dur: 0.5, w: 4 });
  }

  const giftRun = (sk, giver, el) => async c => { await giftOpen(c, giver); const key = supKey(sk || {}); if (key && SUP[key]) await SUP[key].run(c); else { c.v = pick(['A', 'B']); await baseOf(el || c.el)(c); } };

  /* ════════ 4. Bonds, the duo Theurgy, Six Strands ════════ */
  function markAt(who, x, y, s, dur, o = {}) { if (!(SG && SG.mark)) return; fx(dur, (cc, u, t) => { const g = E.back(c01(u * 2)) * out(u, o.keep || 0.8); if (g <= 0.02) return; cc.save(); cc.translate(o.path ? o.path(u).x : x, o.path ? o.path(u).y : y); try { SG.mark(cc, who, s * g, u, t); } catch (x2) {} cc.restore(); }, { delay: o.delay }); }
  async function bondRun(c) {
    const d = c.data || {}, use = d.use || {}, B = d.boxOf || (() => null), sb = B(use.solar) || { x: c.from.x, y: c.from.y, w: 60, h: 160 }, pb = B(use.partner) || { x: c.from.x + 60, y: c.from.y, w: 60, h: 160 };
    const partner = use.mid || d.partner || 'haechan', love = !!(use.love || d.love), top = Math.max(60, c.row.top - 60), meet = { x: (c.mid.x + c.from.x) / 2, y: top };
    const pa = accOf(partner), P = { core: '#ffffff', mid: pa.mid, deep: RED, smoke: '#2a0509' }; c.P = P;
    const path = (b, side) => u => { const e = E.inOut(c01(u * 1.4)); return { x: lerp(b.x, meet.x + side * 40 * (1 - e) * Math.cos(u * 12), e), y: lerp(b.y - b.h * 0.3, meet.y + 30 * (1 - e) * Math.sin(u * 12), e) }; };
    markAt('solar', 0, 0, 30, 1.6, { path: path(sb, -1) }); markAt(partner, 0, 0, 26, 1.6, { path: path(pb, 1) });
    if (love) fx(1.6, (cc, u) => { const a = out(u, 0.85), ps = path(sb, -1)(u), pp = path(pb, 1)(u); sh.cord(cc, ps.x, ps.y, pp.x, pp.y, 30 * (1 - u), RED, 2.4, a); if (u > 0.55) { const s = 22 * E.back(c01((u - 0.55) * 3)); cc.save(); cc.globalAlpha = a; sh.heart(cc, meet.x, meet.y + 6, s); cc.strokeStyle = RED; cc.lineWidth = 2.6; cc.stroke(); cc.restore(); } });
    k.grade('beat', 1.6, 0.9); await k.wait(d.afterCut ? 1.0 : 1.3);
    k.ring(meet, { r0: 10, r1: 240, col: love ? RED : BONE, dur: 0.6, w: 4 }); k.flash(P.mid, 0.3, 0.2); sheet(love ? 'bond-love' : 'bond', meet.x, meet.y, 220);
    const H = hitsOf(c), els = new Set(); k.grade(k.GRADES[c.el] ? c.el : 'almighty', 1.6, 0.8);
    for (let j = 0; j < H.length; j++) { const i = H[j], t = c.T[i]; if (!t) continue; const src = j % 2 ? pb : sb; k.travel(meet, t, { kind: j % 2 ? 'blade' : 'ember', P: j % 2 ? P : accOf('solar'), dur: 0.2, size: 10 }); await k.wait(0.16); land(c, i, { heavy: true, stop: 40, punch: 0.4 }); els.add(i); void src; if (j < H.length - 1) await k.wait(0.08); }
    k.punch(c.mid, 0.9); k.shake(0.8);
    (d.party || []).forEach((b, i) => d.onParty && d.onParty(i));
  }
  async function duoRun(c) {
    const d = c.data || {}, total = !!d.eclipse, cx = c.mid.x, cy = Math.max(70, c.row.top - 70), sun = accOf('solar'), R = Math.min(70, (c.row.x1 - c.row.x0) * 0.12 + 30);
    k.grade(total ? 'dark' : 'beat', 3, 1);
    fx(2.6, (cc, u, tt) => { const e = E.inOut(c01(u * 1.3)), a = out(u, 0.88), sx = lerp(cx - 260, cx, e), mx = lerp(cx + 260, cx + R * (total ? 0 : 0.35), e);
      if (!total || u < 0.75) { k.radial(cc, sx, cy, R * 2.2, sun.mid, a * 0.5, 'lighter', true); ellipseFill(cc, sx, cy, R, R, '#ffcf8a', a, 'lighter'); }
      cc.save(); cc.translate(mx, cy); cc.globalAlpha = a; if (total && e > 0.95) { ellipseFill(cc, 0, 0, R, R, INK, a); cc.restore(); for (let q = 0; q < 16; q++) { const an = q / 16 * TAU + tt; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(cx + Math.cos(an) * R * 1.05, cy + Math.sin(an) * R * 1.05); cc.lineTo(cx + Math.cos(an) * R * (1.5 + 0.3 * Math.sin(tt * 6 + q)), cy + Math.sin(an) * R * (1.5 + 0.3 * Math.sin(tt * 6 + q))); cc.stroke(); } }
      else { cc.rotate(-0.4); cc.globalCompositeOperation = 'source-over'; sh.crescent(cc, R * 0.95, 0.55); cc.fillStyle = BONE; cc.fill(); cc.restore(); }
      sh.cord(cc, sx, cy + R * 0.9, mx, cy + R * 0.9, 40 * (1 - e), RED, 2.4, a); });
    await k.wait(1.4); k.flash(total ? '#ff5a5f' : '#ffcf8a', 0.35, 0.3); k.ring({ x: cx, y: cy }, { r0: R, r1: 420, col: total ? RED : GOLD, dur: 0.8, w: 5 }); sheet(total ? 'duo-eclipse-total' : 'duo-eclipse', cx, cy, R * 5);
    const H = hitsOf(c);
    for (let j = 0; j < H.length; j++) { const i = H[j], t = c.T[i]; if (!t) continue; if (j % 2 === 0) fx(0.35, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.5); cc.strokeStyle = total ? RED : '#ffcf8a'; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(cx, cy); cc.lineTo(t.x, t.y); cc.stroke(); }); else { const pts = k.jag(cx, cy, t.x, t.y, 22, 4); fx(0.3, (cc, u) => k.bolt(cc, pts, k.PAL.elec, out(u, 0.5), 1.1, Math.min(1, u * 4))); } land(c, i, { heavy: true, stop: 60, punch: 0.6, patch: total ? 'ink' : 'embers', patchDur: 2.4 }); await k.wait(0.12); }
    k.punch(c.mid, 1.2); k.shake(1.2);
  }
  async function sixRun(c) {
    const d = c.data || {}, who = (d.six || ['solar', 'yunjin', 'chaewon', 'sakura', 'kazuha', 'eunchae']).slice(0, 6), top = 70, n = who.length, xs = who.map((_, j) => lerp(c.row.x0 - 40, c.row.x1 + 40, n > 1 ? j / (n - 1) : 0.5));
    k.grade('beat', 3, 1);
    who.forEach((w, j) => markAt(w, xs[j], top, w === 'solar' ? 30 : 22, 2.6, { delay: j * 0.08, keep: 0.9 }));
    await k.wait(0.7);
    fx(1.9, (cc, u, tt) => { const drop = E.out(c01(u * 2)), braid = c01((u - 0.35) * 2), a = out(u, 0.88), y0 = c.mid.y; cc.save(); cc.lineCap = 'round';
      who.forEach((w, j) => { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = w === 'solar' ? GOLD : j % 2 ? BONE : RED; cc.lineWidth = w === 'solar' ? 3.4 : 2.2; cc.beginPath(); cc.moveTo(xs[j], top); const by = lerp(top, y0, drop); cc.quadraticCurveTo(xs[j], (top + by) / 2, lerp(xs[j], c.row.x0 - 60, braid), by); if (braid > 0) for (let s = 0; s <= 30; s++) { const f = s / 30, x = lerp(c.row.x0 - 60, c.row.x1 + 80, f * braid); cc.lineTo(x, y0 + Math.sin(f * 14 + j * TAU / n + tt * 4) * 18); } cc.stroke(); });
      cc.restore(); });
    sheet('six-strands', c.mid.x, c.mid.y, (c.row.x1 - c.row.x0) * 0.9);
    await k.wait(1.2); k.grade('almighty', 1.8, 1);
    await k.each(c, 0.1, i => land(c, i, { heavy: true, stop: 70, punch: 0.6, flash: 0.15, flashCol: BONE }));
    fx(0.8, (cc, u) => { for (let q = 0; q < n; q++) { const x = lerp(c.row.x0, c.row.x1, (q + 0.5) / n); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.3); cc.strokeStyle = q % 2 ? BONE : RED; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x - 10, c.mid.y - 30 - u * 40); cc.lineTo(x + 6, c.mid.y - 10 - u * 80); cc.stroke(); } });
    k.punch(c.mid, 1.2); k.shake(1.2);
  }

  /* ════════ 5. Beats ════════ */
  function beatCrit(t, solar, enemySide) {
    const an = rnd(-0.9, -0.5), L = Math.max(140, t.w * 1.4);
    if (enemySide) { fx(0.7, (cc, u) => { tear(cc, t.x, t.y, L, an, bell(c01(u * 1.5)), out(u, 0.6), INK, '#ff5a5f'); }); fx(0.7, (cc, u) => { const g = cc.createRadialGradient(k.W / 2, k.H / 2, k.H * 0.3, k.W / 2, k.H / 2, k.H * 0.9); g.addColorStop(0, 'rgba(215,16,44,0)'); g.addColorStop(1, 'rgba(215,16,44,.55)'); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = bell(u) * (calm() ? 0.5 : 1); cc.fillStyle = g; cc.fillRect(0, 0, k.W, k.H); }); return; }
    fx(0.75, (cc, u) => tear(cc, t.x, t.y, L, an, bell(c01(u * 1.4)), out(u, 0.55), solar ? GOLD : RED, solar ? '#fff8ec' : BONE));
    if (solar) fx(0.5, (cc, u) => { k.radial(cc, t.x, t.y, 70 * bell(u), ROSE, bell(u) * 0.7, 'lighter', true); sh.star4(cc, t.x + Math.cos(an) * L * 0.5, t.y + Math.sin(an) * L * 0.5, 26 * bell(u), '#fff8ec', bell(u)); });
    k.burst(t.x, t.y, 12, { shape: 'shard', blend: 'source-over', color: solar ? [GOLD, BONE, RED] : [BONE, RED, INK], min: 160, max: 460, s0: 2.5, s1: 6, ay: 500 });
    sheet('beat-crit', t.x, t.y, Math.max(160, t.w * 1.6)); k.hitstop(60);
  }
  function beatWeak(t) {
    fx(0.8, (cc, u) => { k.cracks(cc, t.x, t.y - t.h * 0.1, t.w * 0.55 * E.out(c01(u * 3)), 9, out(u, 0.6), BONE); });
    k.ring({ x: t.x, y: t.y }, { r0: t.w * 0.9, r1: t.w * 0.2, col: RED, dur: 0.35, w: 4 }); // a ring snapping inward
    for (let q = 0; q < k.pn(8); q++) k.emit({ shape: 'shard', blend: 'source-over', x: t.x + rnd(-t.w * 0.2, t.w * 0.2), y: t.y - t.h * 0.15 + rnd(-10, 10), vx: rnd(-160, 160), vy: rnd(-220, -60), ay: 700, life: rnd(0.5, 0.9), size: rnd(3, 5), size1: 2, color: pick([BONE, '#cdbfb6']), vr: rnd(-10, 10) });
    sheet('beat-weak', t.x, t.y, Math.max(150, t.w * 1.4));
  }
  function beatDown(t, party) {
    const rx = t.w * 0.6, ry = t.w * 0.14;
    fx(1.6, (cc, u) => { const g = E.out(c01(u * 2.4)), a = out(u, 0.7); ellipseFill(cc, t.x, t.fy, rx * g, ry * g, party ? OX : INK, a * 0.85); if (!party) { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); cc.ellipse(t.x, t.fy, rx * g, ry * g, 0, 0, TAU); cc.stroke(); } }, { layer: 'back' });
    if (!party) { fx(0.9, (cc, u) => { const a = out(u, 0.6), g = E.out(c01(u * 3)); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 2.4; cc.beginPath(); cc.moveTo(t.x - t.w * 0.4 * g, t.y - t.h * 0.35 * g); cc.lineTo(t.x + t.w * 0.4 * g, t.y + t.h * 0.35 * g); cc.moveTo(t.x + t.w * 0.4 * g, t.y - t.h * 0.35 * g); cc.lineTo(t.x - t.w * 0.4 * g, t.y + t.h * 0.35 * g); cc.stroke(); }, { delay: 0.1 }); }
    for (let q = 0; q < k.pn(10); q++) k.emit({ shape: 'ash', blend: 'source-over', x: t.x + rnd(-rx, rx), y: t.fy, vx: rnd(-80, 80), vy: rnd(-90, -20), ay: 200, drag: 1.6, life: rnd(0.5, 1), size: rnd(2, 4), size1: 1, color: pick(['#4a3a36', ASH, INK]) });
    sheet('beat-down', t.x, t.fy - t.h * 0.1, Math.max(150, t.w * 1.4));
  }
  function wordOneMore(at) {
    const cx = k.W * 0.5, cy = k.H * 0.45, r = Math.min(k.W, k.H) * 0.36;
    fx(1.0, (cc, u) => { const a = bell(c01(u * 1.1)) * 0.7, jump = u < 0.35 ? 0 : E.back(c01((u - 0.35) * 5)); cc.save(); cc.translate(cx, cy); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = 'rgba(246,239,233,.5)'; cc.lineWidth = 2; cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.stroke(); for (let i = 0; i < 60; i++) { const an = i / 60 * TAU; cc.lineWidth = i % 5 ? 1 : 3; cc.beginPath(); cc.moveTo(Math.sin(an) * r * 0.92, -Math.cos(an) * r * 0.92); cc.lineTo(Math.sin(an) * r, -Math.cos(an) * r); cc.stroke(); } const an = (-1 + jump) / 60 * TAU; cc.strokeStyle = RED; cc.lineWidth = 5; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.sin(an) * r * 0.9, -Math.cos(an) * r * 0.9); cc.stroke(); cc.restore(); });
    k.ring({ x: cx, y: cy }, { r0: 10, r1: r * 1.1, col: RED, dur: 0.4, w: 3, delay: 0.38 });
    if (at) fx(0.7, (cc, u) => sh.cord(cc, at.x, at.y, at.x + 20, -20, 30 * (1 - E.out(c01(u * 2))), RED, 2.4, out(u, 0.6)));
    sheet('beat-onemore', cx, cy, r * 1.6, { dur: 0.6 });
  }
  function wordAllDown(ts) {
    if (!ts.length) return; const P = { core: '#fff1d6', mid: '#ff8a3d', deep: RED, smoke: INK };
    ts.forEach((t, j) => fx(1.6, (cc, u, tt) => { const lit = u < 0.7 ? 1 : 1 - E.in((u - 0.7) / 0.3); k.candle(cc, t.x + t.w * 0.45, t.fy, 22, tt + j, P, out(u, 0.92), lit); if (u > 0.72 && Math.random() < 0.3) ashUp(t.x + t.w * 0.45, t.fy - 26, 1, ['#4a3a36', ASH]); }, { layer: 'back', delay: j * 0.08 }));
    const pts = ts.map(t => ({ x: t.x, y: t.y }));
    fx(1.3, (cc, u) => { const g = E.out(c01(u * 1.8)), a = out(u, 0.75); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 2.4; cc.lineCap = 'round'; cc.beginPath(); const n = pts.length * 20; for (let s = 0; s <= n * g; s++) { const f = s / n * pts.length, i = Math.min(pts.length - 1, Math.floor(f)), p = pts[i], an = (f % 1) * TAU; cc.lineTo(p.x + Math.cos(an) * ts[i].w * 0.4 * (1 - c01((u - 0.6) * 2.5) * 0.4), p.y + Math.sin(an) * ts[i].h * 0.3); } cc.stroke(); cc.restore(); });
  }
  function onBeat(kind, o) {
    const api = o.api; if (!api) return;
    if (kind === 'beat') {
      const e = o.e || {}, t = o.t, src = o.src; if (!t || !e.tgt) return;
      const b = api.fxAt(e.tgt), box = t.side === 'enemy' ? { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48 } : ((api.body && api.body(e.tgt)) || { x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48 });
      if (e.crit) beatCrit(box, !!(src && src.mid === 'solar'), t.side !== 'enemy');
      else if (e.aff === 'weak' && t.side === 'enemy') beatWeak(box);
      if (e.downed && !e.killed) beatDown(box, t.side !== 'enemy');
    } else if (kind === 'word') {
      if (o.kind === 'onemore') { const u = o.u, G = window.FemcGothic; let at = null; try { at = (G && G.hand && u && G.hand(u.mid)) || (api.hand && u && api.hand(u)); } catch (x) {} wordOneMore(at); }
      else if (o.kind === 'alldown') { const ts = []; api.BT.enemies.forEach((el, id) => { if (el.classList.contains('down') && !el.classList.contains('dead')) { const b = api.fxAt(id); ts.push({ x: b.x, y: b.y, w: b.w, h: b.h, fy: b.y + b.h * 0.48 }); } }); wordAllDown(ts); }
    }
  }

  /* ════════ The planner ════════ */
  const still = (who, id) => (SG && SG.still ? SG.still(who, id) : undefined);
  const SIG_ALIAS = { golden_tether: 'golden_rope', heavens_rope: 'golden_rope', morning_glory: 'daybreak', high_noon: 'daybreak' };
  function maxOf(mid) { const t = (D().ptrees || {})[mid]; return t && t.max ? t.max.to : null; }
  function planner({ u, api, B, BT }) {
    const src = B.U(u.src); if (!src) return null;
    const reduced = !!(api.reduced && api.reduced());
    const S = D().skills || {};
    if (u.t === 'theurgy' && src.side === 'party' && (u.duo || u.six)) {
      const all = B.party().map(p => p.id);
      if (u.duo) return { id: 'duo-' + (D().eclipseNow ? 'eclipse' : 'sun-moon'), run: duoRun, el: 'almighty', tier: 3, srcs: all, ally: false, data: { eclipse: !!D().eclipseNow }, still: still('solar', 'th-solar') };
      return { id: 'six', run: sixRun, el: 'almighty', tier: 3, srcs: all, ally: false, data: { six: ['solar'].concat(B.party().map(p => p.mid).filter(m => m !== 'solar')) }, still: still('solar', 'th-solar') };
    }
    if (u.t === 'bond') return { id: 'bond-' + u.id, run: bondRun, el: 'almighty', tier: 3, srcs: [u.solar, u.partner], ally: false, P: accOf(u.mid), still: still(u.mid, 'th-' + u.mid) };
    if (u.t !== 'use' || u.charmed) return null;
    const sk = S[u.skill] || {};
    if (src.side === 'party') {
      if (!u.summon) return null;
      const mx = maxOf(src.mid);
      if (mx && mx === u.skill) { const F = FINAL[src.mid]; return { id: 'max-' + src.mid, run: F && F.skill === u.skill ? F.run : c => finalFallback(c, src.mid), el: u.el || sk.el || 'almighty', tier: 3, P: accOf(src.mid), all: sk.type !== 'dmg', still: still(src.mid, u.skill) }; }
      if (src.mid === 'solar' && GIFT[u.skill]) { const g = GIFT[u.skill], el = u.el || sk.el; const run = giftRun(sk, g, el); return { id: 'gift-' + u.skill, run, el: el && k.PAL[el] ? el : 'almighty', tier: sk.target === 'all' ? 3 : 2, P: k.PAL[el] || accOf('solar'), all: sk.type !== 'dmg', waitAil: true, still: still('solar', u.skill) }; }
      if (SG && SG.has && SG.has(SIG_ALIAS[u.skill] || u.skill)) return null; // signature-fx.js's own (fx-revamp.js SIG_ALIAS)
      if (reduced) return null;
      const key = supKey(sk); if (!key) return null;
      const el = key.startsWith('heal') || key === 'revive' || key === 'cure' || key === 'ward' ? 'heal' : key === 'ailment' || key === 'debuff' || key === 'insta_dark' ? 'fear' : key === 'insta_light' ? 'light' : 'buff';
      return { id: key, run: SUP[key].run, el, tier: sk.target === 'allies' || sk.target === 'all' ? 3 : 1, P: k.PAL[el], all: true, waitAil: true, data: { ally: key === 'dispel' ? sk.target === 'allies' : undefined, foes: key === 'taunt' ? [...BT.enemies.keys()].map(id => { const b = api.fxAt(id); return { x: b.x, y: b.y, w: b.w, h: b.h }; }) : undefined } };
    }
    // a Shadow's cast (its Attack too); never its boss-form sheets (phase.js eqxFx) or its specials
    if (reduced || sk.eqxFx || sk.type === 'special' || u.el === 'none') return null;
    const key = enKey(sk, u); if (!key || !EN[key]) return null;
    return { id: 'shadow-' + key, run: EN[key].run, el: ['slash', 'strike', 'pierce'].includes(u.el) ? u.el : (k.PAL[u.el] ? u.el : 'dark'), tier: sk.target === 'all' ? 3 : 1, P: SHADOW, all: key !== 'phys' && !EN[u.el], waitAil: true };
  }
  if (RV.addPlanner) RV.addPlanner(planner);
  if (RV.addBeat) RV.addBeat(onBeat);

  /* ── The catalog, for demo 175 ── */
  function list() {
    const g = [];
    Object.values(SUP).forEach(s => g.push({ group: 'support', id: s.id, name: s.name, d: s.d, run: s.run }));
    Object.values(EN).forEach(s => g.push({ group: 'shadow', id: s.id, name: s.name, d: s.d, run: s.run }));
    Object.values(FINAL).forEach(s => g.push({ group: 'max', id: 'max-' + s.who, who: s.who, skill: s.skill, name: s.name, d: s.d, run: s.run }));
    g.push({ group: 'team', id: 'bond', name: 'Bond', d: 'Solar\'s sun and her partner\'s mark rise off them, circle each other and meet over the row, then strike in turns.', run: bondRun });
    g.push({ group: 'team', id: 'bond-love', name: 'Bond (love)', d: 'As a bond, with a red thread tied between the two marks that pulls into a heart where they meet.', run: bondRun, love: true });
    g.push({ group: 'team', id: 'duo', name: 'Duo Theurgy: sun and moon', d: 'After the duo cut-in: the sun and the crescent cross the sky toward each other on a red thread, meet in an eclipse over the row, then rays and moon static take turns on the Shadows.', run: duoRun });
    g.push({ group: 'team', id: 'duo-eclipse', name: 'Eclipse', d: 'The finale\'s version: the moon covers the sun completely, a black disc with a red corona, and the strikes come down red.', run: duoRun, eclipse: true });
    g.push({ group: 'team', id: 'six', name: 'Six Strands', d: 'Six marks along the top of the screen drop six strands (Solar\'s gold) that braid into one rope and cut through the whole row, then fray.', run: sixRun });
    [['crit', 'Critical', 'The air over the Shadow tears open in a ragged rip with light behind it, glass shards spraying; a short hitstop.'], ['crit-solar', 'Critical (Solar)', 'Solar\'s tear burns gold, with a sun flare off its end.'], ['crit-enemy', 'Critical on the party', 'A black tear with a red edge, and red closes in round the screen\'s edges.'],
      ['weak', 'Weakness', 'The Shadow\'s mask cracks from the middle, a red ring snaps in, and flecks of bone fly off.'], ['down', 'Down', 'An ink pool spreads under the fallen Shadow, a red X pins it for a moment, dust rises.'],
      ['onemore', '1 MORE', 'A clock face over the whole screen: the red minute hand jumps one notch with a ring.'], ['alldown', 'ALL DOWN', 'A candle lights by each fallen Shadow, a red thread loops through all of them and pulls tight, and the candles gutter out.']]
      .forEach(([id, name, d]) => g.push({ group: 'beat', id, name, d }));
    Object.keys(GIFT).forEach(s => g.push({ group: 'gift', id: 'gift-' + s, skill: s, giver: GIFT[s], name: (D().skills && D().skills[s] && D().skills[s].name) || s, d: 'Solar\'s gift from a friend\'s MAX link: the friend\'s mark circles her sun and melts into it, then the skill plays with a gold ring.' }));
    return g;
  }
  // demo: play a beat over a box (crit / weak / down) or the words (onemore over a point, alldown over boxes)
  function beat(kind, box, o = {}) {
    if (kind === 'crit') beatCrit(box, false, false); else if (kind === 'crit-solar') beatCrit(box, true, false); else if (kind === 'crit-enemy') beatCrit(box, false, true);
    else if (kind === 'weak') beatWeak(box); else if (kind === 'down') beatDown(box, !!o.party); else if (kind === 'onemore') wordOneMore(box); else if (kind === 'alldown') wordAllDown(o.boxes || [box]);
  }
  return { list, beat, sup: SUP, shadow: EN, finals: FINAL, gift: GIFT, bond: bondRun, duo: duoRun, six: sixRun, giftOpen, giftRun, maxOpen, supKey, enKey, planner,
    setArt: on => { artOn = !!on; }, ready: READY, preload };
})();
