/* Equinox signature skill effects (Dec 22 2026; Kat approved demo 174 mockups/equinox-ideas/signature-fx.html: "Signature
   effects look good"). The demo's signature-fx.js (v2), moved into the battle frame, Equinox only: femc-battle.html's Equinox line
   writes it in after fx-revamp.js, and it does nothing without window.FemcFXRevamp (Solstice, practice outside Equinox,
   ?nofxrevamp=1). fx-revamp.js plans and plays these against battle.js's events ("Signatures and Theurgies" there).
   Every fighter's named signature skills (data.js / equinox fighters `sig`, Haenim's forms, Bari Returned, Spirit Bells, Star
   Stitch) and every Theurgy have their own code-drawn effect here, played through FemcFXRevamp.cast({ recipe }) so the settings,
   hitstop, grade, camera and Kat's element sheet at each impact all work as in 173. Shared skills (Agilao, Bufula, Mend...) are not
   here on purpose: they keep 173's tiered effect (A / B, and fx-variety.js's C).
   Each caster has a mark of her / his own (MARK, drawn at the hand in the wind-up; none with Outfit effects off), and an accent
   palette (ACC). Kat's effect sheets (EQUINOX-ART-TODO 93: sig-<who>-<skill>, sig-<who>-theurgy, mark-<who> in
   battle/art/revamp/skill/) play over the code effect at each impact / at the hand; a missing sheet is skipped.
     FemcSigFX.has(id) / get(id) → { who, d (one line), el, run(c, kit) }; theurgy(who) → the same for the Theurgy
     FemcSigFX.still(who, id) → the reduced-motion version (the mark and the sheets' peak frame fade in and out, nothing moves)
     FemcSigFX.preload(id, who) → loads that skill's sheet and the mark before the cast (fx-revamp.js calls it when it plans)
   c.data from fx-revamp.js: { party: [boxes] (index 0 = caster), hits: [target indices] for random-target skills, ail: the ailment
   that landed or null, ailSet: target indices it landed on, rope, afterCut (a Theurgy, after its cut-in: a short opening),
   onParty(i) }. */
window.FemcSigFX = (() => {
  'use strict';
  const RV = window.FemcFXRevamp; if (!RV || !RV.kit) return null;
  const k0 = RV.kit, k = Object.create(k0), { TAU, rnd, pick, c01, lerp, E, rgba, bell } = k0;
  k.impact = (c, i, o) => { artHit(c, i); return k0.impact(c, i, o); };   // every hit also plays the skill's own sheet (below)
  const out = (u, a = 0.7) => 1 - E.in(c01((u - a) / (1 - a)));
  const calm = () => k.S().calm;
  const fx = (dur, draw, o = {}) => k.add(Object.assign({ dur, draw }, o));
  const FONT = s => `italic 900 ${Math.round(s)}px "Barlow Condensed", "Avenir Next Condensed", sans-serif`;

  /* ── Accent palettes (effects only; element colours allowed, as in 173) ── */
  const A = (core, mid, deep, smoke = '#2a0509') => ({ core, mid, deep, smoke });
  const ACC = {
    solar: A('#fff8ec', '#ffcf8a', '#d7102c'), haechan: A('#ffffff', '#f6efe9', '#d7102c'), jungwon: A('#ffffff', '#dfe7ea', '#8ea4ad', '#3b4a52'),
    jihoon: A('#ffffff', '#cfe9ff', '#d7102c'), minji: A('#ffffff', '#f6efe9', '#d7102c'), akihiko: A('#ffffff', '#ff5a5f', '#d7102c'),
    yukari: A('#ffffff', '#ffd0dc', '#d7102c'), junpei: A('#fff1d6', '#ff8a3d', '#d7102c'), mitsuru: A('#ffffff', '#dfe7ea', '#d7102c', '#3b4a52'),
    aigis: A('#ffffff', '#ffe2b8', '#d7102c'), ken: A('#ffffff', '#f6efe9', '#e9d3b4', '#8a7a6a'), koromaru: A('#fff1d6', '#ff8a3d', '#d7102c'),
    shinjiro: A('#fff1d6', '#cdbfb6', '#8f0b1f', '#3a2a26'), hanni: A('#fffaf0', '#f2d9a8', '#d7102c'), yunjin: A('#fff1d6', '#ff8a3d', '#d7102c'),
    hyein: A('#ffffff', '#e6e9ec', '#8ea4ad', '#3b4a52'), chaewon: A('#fffaf0', '#f2d6a0', '#d7102c'), sakura: A('#ffffff', '#ffc2d4', '#d7102c'),
    kazuha: A('#ffffff', '#dfe7ea', '#8ea4ad', '#3b4a52'), eunchae: A('#fffaf0', '#f2d28c', '#d7102c')
  };
  const GOLD = '#e9c27a', BONE = '#f6efe9', INK = '#0a0304', RED = '#d7102c';

  /* ── Kat's effect art (EQUINOX-ART-TODO 93, Dec 22): one 3 x 2 sheet per signature skill and Theurgy (sig-<who>-<skill>,
     sig-<who>-theurgy), played at each impact on each target over the code effect, and one mark per fighter (mark-<who>), played
     at the hand in the wind-up with the code mark. Six frames, 0.07 s each (the loop's dt already carries the battle speed, and
     hitstop holds them). Cut by tools/equinox-sig-fx.py. A sheet that is missing or fails to load is skipped: code only.
     setArt(false) turns them all off (the page's "Effect art" toggle). ── */
  const ART_DIR = 'assets/femc/equinox/battle/art/revamp/skill/', ART_V = 3, FRAME = 0.07;
  const SHEETS = new Set(('mark-aigis mark-akihiko mark-chaewon mark-eunchae mark-haechan mark-hanni mark-hyein mark-jihoon mark-jungwon mark-junpei ' +
    'mark-kazuha mark-ken mark-koromaru mark-minji mark-mitsuru mark-sakura mark-shinjiro mark-solar mark-yukari mark-yunjin sig-aigis-missile-salvo ' +
    'sig-aigis-theurgy sig-akihiko-corkscrew sig-akihiko-theurgy sig-chaewon-baton-rap sig-chaewon-samsin-gale sig-eunchae-lucky-strike ' +
    'sig-eunchae-parasol-twirl sig-eunchae-theurgy sig-eunchae-yam-field sig-haechan-moonlit-static sig-haechan-theurgy sig-haechan-waning-moon ' +
    'sig-hanni-feather-veil sig-hanni-mountain-mother sig-hanni-theurgy sig-hanni-twin-gale sig-hyein-frozen-loom sig-hyein-shuttle-throw ' +
    'sig-hyein-star-stitch sig-hyein-theurgy sig-jihoon-goblin-club sig-jihoon-goblin-fire sig-jihoon-theurgy sig-jungwon-black-tortoise ' +
    'sig-jungwon-serpent-coil sig-jungwon-theurgy sig-junpei-fastball sig-junpei-theurgy sig-kazuha-fan-cut sig-kazuha-river-mirror ' +
    'sig-kazuha-still-water sig-kazuha-theurgy sig-ken-justice-lance sig-ken-theurgy sig-koromaru-theurgy sig-koromaru-three-heads ' +
    'sig-minji-clear-sight sig-minji-theurgy sig-mitsuru-glacial-fleche sig-mitsuru-theurgy sig-sakura-dart-flurry sig-sakura-iwato-spark ' +
    'sig-sakura-theurgy sig-shinjiro-haymaker sig-shinjiro-theurgy sig-solar-ascendant-sun sig-solar-daybreak sig-solar-encore sig-solar-golden-rope ' +
    'sig-solar-low-tide sig-solar-sunrise sig-solar-theurgy sig-solar-victory-lap sig-yukari-gale-arrow sig-yukari-theurgy sig-yunjin-bell-lash ' +
    'sig-yunjin-flower-road sig-yunjin-lantern-road sig-yunjin-spirit-bells sig-yunjin-theurgy ' +
    'sig-minji-focus-pull sig-chaewon-birth-order sig-sakura-stage-fright ' +
    'sig-haechan-dark-of-moon sig-jungwon-north-wall sig-minji-fill-light sig-jihoon-gold-come-out sig-akihiko-bolt-cross ' +
    'sig-akihiko-shadowboxing sig-yukari-headwind sig-yukari-windbreak sig-junpei-bases-loaded sig-junpei-hey-batter sig-mitsuru-winter-rose ' +
    'sig-mitsuru-balestra sig-aigis-target-lock sig-aigis-strafe sig-shinjiro-tenderize sig-shinjiro-horsebreaker sig-koromaru-wolfsbane ' +
    'sig-koromaru-komainu sig-ken-retribution sig-ken-turning-wheel sig-chaewon-theurgy').split(' '));  // Dec 29: the first third-signature sheets
  const ART_NAME = { moon_static: 'sig-haechan-moonlit-static', daybreak: 'sig-solar-daybreak' };
  const artOf = (id, who) => { if (!id) return null; const n = id.startsWith('th-') ? `sig-${id.slice(3)}-theurgy` : ART_NAME[id] || (who ? `sig-${who}-${id.replace(/_/g, '-')}` : null); return n && SHEETS.has(n) ? n : null; };
  const imgs = {}; let artOn = true;
  const img = n => { if (!n || !SHEETS.has(n)) return null; let m = imgs[n]; if (!m) { m = imgs[n] = new Image(); m.decoding = 'async'; m.onerror = () => { m.bad = true; }; m.src = `${ART_DIR}${n}.webp?v=${ART_V}`; } return m; };
  const ready = m => !!(m && !m.bad && m.complete && m.naturalWidth > 0);
  // loaded when a cast is planned (preload below), so the battle frame doesn't fetch all 81 sheets up front
  // one sheet at (x, y), size px square: six frames over dur, or o.frame held (reduced motion: the peak, faded in and out)
  function sheet(n, x, y, size, dur, o = {}) {
    if (!artOn) return; const m = img(n); if (!m || m.bad) return;
    fx(dur, (cc, u) => { if (!ready(m)) return; const f = o.frame != null ? o.frame : Math.min(5, Math.floor(u * 6)), cw = m.naturalWidth / 3, ch = m.naturalHeight / 2;
      cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = (o.a || 1) * (calm() ? 0.8 : 1) * (o.frame != null ? bell(u) : 1);
      cc.drawImage(m, (f % 3) * cw, Math.floor(f / 3) * ch, cw, ch, x - size / 2, y - size / 2, size, size); }, { layer: o.layer, delay: o.delay });
  }
  const hitSize = (t, th) => Math.max(th ? 170 : 140, Math.max(t.w, t.h) * (th ? 1.7 : 1.45));
  function artHit(c, i) { const n = c && c.sigArt, t = n && c.T[i]; if (t) sheet(n, t.x, t.y, hitSize(t, n.endsWith('-theurgy')), FRAME * 6); }

  /* ── Small shapes ── */
  const fly = (a, b, dur, fn, o = {}) => {
    const arc = o.arc || 0, mx = (a.x + b.x) / 2 + (o.dx || 0), my = (a.y + b.y) / 2 + arc * Math.hypot(b.x - a.x, b.y - a.y);
    const at = u => { const v = 1 - u; return [v * v * a.x + 2 * v * u * mx + u * u * b.x, v * v * a.y + 2 * v * u * my + u * u * b.y]; };
    let px = a.x, py = a.y;
    return new Promise(res => k.add({ dur, delay: o.delay, end: res, draw(cc, u, t) { const e = o.ease ? o.ease(u) : u, [x, y] = at(e), an = Math.atan2(y - py, x - px); px = x; py = y; fn(cc, x, y, u, t, an); } }));
  };
  const txt = (cc, s, x, y, size, col, a = 1, stroke = INK) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.font = FONT(size); cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.lineWidth = Math.max(2, size * 0.12); cc.strokeStyle = stroke; cc.strokeText(s, x, y); cc.fillStyle = col; cc.fillText(s, x, y); cc.restore(); };
  const hexPath = (cc, x, y, r, rot = 0) => { cc.beginPath(); for (let i = 0; i <= 6; i++) { const an = rot + Math.PI / 6 + i / 6 * TAU; cc.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } cc.closePath(); };
  const star4 = (cc, x, y, s, col, a) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = col; cc.beginPath(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, r = i % 2 ? s * 0.22 : s; cc.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } cc.closePath(); cc.fill(); cc.restore(); };
  const crescent = (cc, r, w) => { cc.beginPath(); cc.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false); cc.ellipse(0, 0, r * w, r, 0, Math.PI / 2, -Math.PI / 2, true); cc.closePath(); };
  function feather(cc, x, y, s, rot, col, a) {
    cc.save(); cc.translate(x, y); cc.rotate(rot); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    cc.fillStyle = col; cc.beginPath(); cc.moveTo(0, -s); cc.quadraticCurveTo(s * 0.42, -s * 0.2, 0, s * 0.8); cc.quadraticCurveTo(-s * 0.34, -s * 0.2, 0, -s); cc.fill();
    cc.strokeStyle = 'rgba(42,5,9,.55)'; cc.lineWidth = Math.max(0.6, s * 0.05); cc.beginPath(); cc.moveTo(0, -s * 0.95); cc.lineTo(0, s); for (let i = 1; i < 4; i++) { const yy = -s * 0.6 + i * s * 0.3; cc.moveTo(0, yy); cc.lineTo(s * 0.28, yy - s * 0.12); } cc.stroke(); cc.restore();
  }
  function bellShape(cc, x, y, s, swing, a, col = GOLD) {
    cc.save(); cc.translate(x, y); cc.rotate(swing); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createLinearGradient(-s * 0.6, 0, s * 0.6, 0); g.addColorStop(0, '#7a5a2a'); g.addColorStop(0.45, col); g.addColorStop(1, '#6a4a22');
    cc.fillStyle = g; cc.beginPath(); cc.moveTo(-s * 0.3, -s * 0.55); cc.quadraticCurveTo(-s * 0.36, s * 0.1, -s * 0.62, s * 0.42); cc.lineTo(s * 0.62, s * 0.42); cc.quadraticCurveTo(s * 0.36, s * 0.1, s * 0.3, -s * 0.55); cc.quadraticCurveTo(0, -s * 0.75, -s * 0.3, -s * 0.55); cc.fill();
    cc.strokeStyle = INK; cc.lineWidth = Math.max(1, s * 0.06); cc.stroke(); cc.fillStyle = INK; cc.beginPath(); cc.arc(0, s * 0.5, s * 0.12, 0, TAU); cc.fill();
    cc.strokeStyle = RED; cc.lineWidth = Math.max(1, s * 0.08); cc.beginPath(); cc.moveTo(0, -s * 0.68); cc.lineTo(0, -s * 0.95); cc.stroke(); cc.restore();
  }
  function lantern(cc, x, y, s, lit, a, tt = 0) {
    cc.save(); cc.translate(x, y + Math.sin(tt * 3 + x) * 2); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createRadialGradient(0, 0, 1, 0, 0, s); g.addColorStop(0, lit > 0.5 ? '#ffd9a0' : '#8f0b1f'); g.addColorStop(0.55, lit > 0.5 ? '#ff5a3d' : '#5a0a14'); g.addColorStop(1, '#8f0b1f');
    cc.fillStyle = g; cc.beginPath(); cc.ellipse(0, 0, s * 0.8, s, 0, 0, TAU); cc.fill(); cc.strokeStyle = 'rgba(10,3,4,.6)'; cc.lineWidth = 1;
    [-0.45, 0, 0.45].forEach(f => { cc.beginPath(); cc.ellipse(0, 0, s * 0.8 * Math.abs(f) + 0.5, s, 0, 0, TAU); cc.stroke(); });
    cc.fillStyle = INK; cc.fillRect(-s * 0.4, -s * 1.08, s * 0.8, s * 0.18); cc.fillRect(-s * 0.4, s * 0.92, s * 0.8, s * 0.16);
    cc.strokeStyle = RED; cc.lineWidth = 1.4; cc.beginPath(); cc.moveTo(0, s * 1.08); cc.lineTo(0, s * 1.5); cc.stroke(); cc.restore();
    if (lit > 0) k.radial(cc, x, y, s * 2.6 * lit, '#ff8a3d', a * 0.5 * lit);
  }
  function fanShape(cc, x, y, r, open, rot, a, face = 'rgba(246,239,233,.85)', edge = RED) { // a folding fan from its pivot
    const span = 2.5 * open; if (span < 0.05) return;
    cc.save(); cc.translate(x, y); cc.rotate(rot); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    cc.fillStyle = face; cc.beginPath(); cc.arc(0, 0, r, -span / 2, span / 2); cc.arc(0, 0, r * 0.35, span / 2, -span / 2, true); cc.closePath(); cc.fill();
    cc.strokeStyle = edge; cc.lineWidth = 2; cc.beginPath(); cc.arc(0, 0, r, -span / 2, span / 2); cc.stroke();
    cc.strokeStyle = 'rgba(42,5,9,.7)'; cc.lineWidth = 1; const n = 9; for (let i = 0; i <= n; i++) { const an = -span / 2 + span * i / n; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.cos(an) * r, Math.sin(an) * r); cc.stroke(); } cc.restore();
  }
  function parasolTop(cc, x, y, r, open, spin, a) { // seen from above: ribs, a scalloped edge, bone and red panels
    if (r * open < 2) return; const R = r * open, n = 8;
    cc.save(); cc.translate(x, y); cc.rotate(spin); cc.scale(1, 0.55); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU; cc.fillStyle = i % 2 ? 'rgba(246,239,233,.92)' : 'rgba(215,16,44,.88)'; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.cos(a0) * R, Math.sin(a0) * R); cc.quadraticCurveTo(Math.cos((a0 + a1) / 2) * R * 0.86, Math.sin((a0 + a1) / 2) * R * 0.86, Math.cos(a1) * R, Math.sin(a1) * R); cc.closePath(); cc.fill(); }
    cc.strokeStyle = INK; cc.lineWidth = 1.4; for (let i = 0; i < n; i++) { const an = i / n * TAU; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.cos(an) * R, Math.sin(an) * R); cc.stroke(); }
    cc.fillStyle = GOLD; cc.beginPath(); cc.arc(0, 0, R * 0.1, 0, TAU); cc.fill(); cc.restore();
  }
  function coin(cc, x, y, r, flip, a) { // an old Korean coin (yeopjeon): round, a square hole, turning
    const sx = Math.max(0.08, Math.abs(Math.cos(flip)));
    cc.save(); cc.translate(x, y); cc.scale(sx, 1); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#fff1c8'); g.addColorStop(0.5, '#e9c27a'); g.addColorStop(1, '#9a6a2a');
    cc.fillStyle = g; cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.rect(r * 0.3, -r * 0.3, -r * 0.6, r * 0.6); cc.fill('evenodd');
    cc.strokeStyle = '#6a4a22'; cc.lineWidth = Math.max(1, r * 0.1); cc.beginPath(); cc.arc(0, 0, r * 0.88, 0, TAU); cc.stroke(); cc.restore();
  }
  function shuttle(cc, x, y, s, ang, a) {
    cc.save(); cc.translate(x, y); cc.rotate(ang); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createLinearGradient(0, -s * 0.3, 0, s * 0.3); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#cfd6da'); g.addColorStop(1, '#7d8a90');
    cc.fillStyle = g; cc.beginPath(); cc.moveTo(s, 0); cc.quadraticCurveTo(s * 0.3, -s * 0.32, -s, 0); cc.quadraticCurveTo(s * 0.3, s * 0.32, s, 0); cc.fill();
    cc.fillStyle = RED; cc.fillRect(-s * 0.25, -s * 0.07, s * 0.5, s * 0.14); cc.restore();
  }
  function brackets(cc, x, y, w, h, L, col, lw, a) { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = col; cc.lineWidth = lw; cc.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const px = x + sx * w / 2, py = y + sy * h / 2; cc.moveTo(px, py - sy * L); cc.lineTo(px, py); cc.lineTo(px - sx * L, py); }); cc.stroke(); cc.restore(); }
  function aperture(cc, x, y, r, close, rot, a) { // six blades closing to a hexagon
    const ri = r * (1 - 0.85 * close);
    cc.save(); cc.translate(x, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    cc.beginPath(); cc.arc(0, 0, r, 0, TAU); hexPath(cc, 0, 0, ri, rot); cc.fillStyle = 'rgba(10,3,4,.82)'; cc.fill('evenodd');
    cc.strokeStyle = 'rgba(246,239,233,.7)'; cc.lineWidth = 1.2; for (let i = 0; i < 6; i++) { const an = rot + Math.PI / 6 + i / 6 * TAU, px = Math.cos(an) * ri, py = Math.sin(an) * ri; cc.beginPath(); cc.moveTo(px, py); cc.lineTo(px + Math.cos(an + 1.9) * r, py + Math.sin(an + 1.9) * r); cc.stroke(); }
    cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.stroke(); cc.restore();
  }
  function spotlight(cc, x, bx, by, w, a, col = '#fff6ea') {
    cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a;
    const g = cc.createLinearGradient(0, 0, 0, by); g.addColorStop(0, rgba(col, 0.05)); g.addColorStop(1, rgba(col, calm() ? 0.25 : 0.42));
    cc.fillStyle = g; cc.beginPath(); cc.moveTo(x - 8, -10); cc.lineTo(x + 8, -10); cc.lineTo(bx + w, by); cc.lineTo(bx - w, by); cc.closePath(); cc.fill();
    cc.fillStyle = rgba(col, 0.35); cc.beginPath(); cc.ellipse(bx, by, w, w * 0.22, 0, 0, TAU); cc.fill(); cc.restore();
  }
  function magpie(cc, x, y, s, flap, dir, a) {
    cc.save(); cc.translate(x, y); cc.scale(dir, 1); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    cc.fillStyle = INK; cc.beginPath(); cc.ellipse(0, 0, s, s * 0.42, -0.15, 0, TAU); cc.fill();
    cc.beginPath(); cc.moveTo(-s * 0.8, 0); cc.lineTo(-s * 2.1, s * 0.25); cc.lineTo(-s * 2, -s * 0.05); cc.closePath(); cc.fill();
    cc.fillStyle = BONE; cc.beginPath(); cc.ellipse(s * 0.1, s * 0.12, s * 0.45, s * 0.2, 0, 0, TAU); cc.fill();
    cc.fillStyle = INK; const wy = -s * (0.2 + 0.9 * flap); cc.beginPath(); cc.moveTo(-s * 0.3, -s * 0.1); cc.quadraticCurveTo(0, wy * 1.4, s * 0.6, wy); cc.quadraticCurveTo(s * 0.2, -s * 0.1, -s * 0.3, -s * 0.1); cc.fill();
    cc.fillStyle = BONE; cc.fillRect(s * 0.05, wy * 0.6 - 1, s * 0.3, 2); cc.restore();
  }
  function baseball(cc, x, y, r, spin, a) {
    cc.save(); cc.translate(x, y); cc.rotate(spin); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    cc.fillStyle = '#f6efe9'; cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.fill(); cc.strokeStyle = RED; cc.lineWidth = Math.max(1, r * 0.12);
    [-1, 1].forEach(sd => { cc.beginPath(); cc.arc(sd * r * 1.25, 0, r * 0.85, Math.PI - 0.9, Math.PI + 0.9); if (sd < 0) { cc.save(); cc.scale(-1, 1); } cc.stroke(); if (sd < 0) cc.restore(); });
    cc.restore();
  }
  function reticle(cc, x, y, r, tt, lock, a, col = RED) {
    cc.save(); cc.translate(x, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = col; cc.lineWidth = 1.6;
    cc.beginPath(); cc.arc(0, 0, r, 0, TAU); cc.stroke(); cc.setLineDash([4, 6]); cc.rotate(tt * 2); cc.beginPath(); cc.arc(0, 0, r * 1.35, 0, TAU); cc.stroke(); cc.setLineDash([]); cc.rotate(-tt * 2);
    cc.beginPath(); for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2; cc.moveTo(Math.cos(an) * r * 0.35, Math.sin(an) * r * 0.35); cc.lineTo(Math.cos(an) * r * 1.15, Math.sin(an) * r * 1.15); } cc.stroke();
    const d = r * lerp(2.2, 1.55, lock); cc.fillStyle = col; for (let i = 0; i < 4; i++) { const an = Math.PI / 4 + i * Math.PI / 2; cc.save(); cc.rotate(an); cc.beginPath(); cc.moveTo(d, 0); cc.lineTo(d + 8, -5); cc.lineTo(d + 8, 5); cc.closePath(); cc.fill(); cc.restore(); } cc.restore();
  }
  function wing(cc, x, y, s, open, side, a, col = BONE) { for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + side * (0.25 + i * 0.22 * open), L = s * (1 - i * 0.07); feather(cc, x + Math.cos(an) * L * 0.5, y + Math.sin(an) * L * 0.5, L * 0.55, an + Math.PI / 2, i % 2 ? col : '#e9d3b4', a); } }
  function noteGlyph(cc, x, y, s, a, col = BONE) { cc.save(); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = col; cc.strokeStyle = col; cc.lineWidth = Math.max(1, s * 0.12); cc.beginPath(); cc.ellipse(x, y, s * 0.4, s * 0.28, -0.4, 0, TAU); cc.fill(); cc.beginPath(); cc.moveTo(x + s * 0.36, y - s * 0.05); cc.lineTo(x + s * 0.36, y - s * 1.3); cc.quadraticCurveTo(x + s * 0.9, y - s, x + s * 0.7, y - s * 0.6); cc.stroke(); cc.restore(); }
  const heart = (cc, x, y, s) => { cc.beginPath(); cc.moveTo(x, y + s * 0.35); cc.bezierCurveTo(x - s * 1.1, y - s * 0.4, x - s * 0.4, y - s * 1.1, x, y - s * 0.45); cc.bezierCurveTo(x + s * 0.4, y - s * 1.1, x + s * 1.1, y - s * 0.4, x, y + s * 0.35); cc.closePath(); };
  function wave(cc, x, fy, h, w, dir, tt, a, P) { // a curling wave crest, travelling toward dir
    cc.save(); cc.translate(x, fy); cc.scale(dir, 1); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
    const g = cc.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, 'rgba(246,239,233,.95)'); g.addColorStop(0.4, rgba(P.mid, 0.8)); g.addColorStop(1, rgba(P.deep, 0.6));
    cc.fillStyle = g; cc.beginPath(); cc.moveTo(-w, 0); cc.quadraticCurveTo(-w * 0.3, -h * 0.4, w * 0.1, -h); cc.quadraticCurveTo(w * 0.55, -h * 1.05, w * 0.5, -h * 0.6); cc.quadraticCurveTo(w * 0.3, -h * 0.75, w * 0.25, -h * 0.4); cc.quadraticCurveTo(w * 0.5, -h * 0.1, w, 0); cc.closePath(); cc.fill();
    cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-w * 0.2, -h * 0.7); cc.quadraticCurveTo(w * 0.1, -h * 1.02, w * 0.5, -h * 0.6); cc.stroke(); cc.restore(); void tt;
  }
  const cord = (cc, x0, y0, x1, y1, sag, col, w, a) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.lineCap = 'round'; cc.strokeStyle = col; cc.lineWidth = w; cc.beginPath(); cc.moveTo(x0, y0); cc.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); cc.stroke(); cc.strokeStyle = 'rgba(255,255,255,.45)'; cc.lineWidth = Math.max(0.6, w * 0.3); cc.stroke(); cc.restore(); };
  const loops = (cc, tg, n, tight, col, w, a, tt = 0) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = col; cc.lineWidth = w; for (let i = 0; i < n; i++) { const y = tg.y - tg.h * 0.25 + i * tg.h * 0.5 / Math.max(1, n - 1), rx = tg.w * lerp(0.6, 0.36, tight); cc.beginPath(); cc.ellipse(tg.x, y, rx, rx * 0.22, 0.08 * Math.sin(tt * 3 + i), 0, TAU); cc.stroke(); } cc.restore(); };
  const jaw = (cc, x, y, s, open, ang, a) => { cc.save(); cc.translate(x, y); cc.rotate(ang); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; [-1, 1].forEach(sd => { const o = sd * s * 0.6 * open; cc.fillStyle = '#f6efe9'; for (let i = 0; i < 5; i++) { const x0 = -s + i * s * 0.5; cc.beginPath(); cc.moveTo(x0, o); cc.lineTo(x0 + s * 0.25, o - sd * s * 0.45); cc.lineTo(x0 + s * 0.5, o); cc.fill(); } cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(-s * 1.1, o); cc.quadraticCurveTo(0, o + sd * s * 0.3, s * 1.6, o); cc.stroke(); }); cc.restore(); };
  const axe = (cc, x, y, s, ang, a) => { cc.save(); cc.translate(x, y); cc.rotate(ang); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = '#3a2a26'; cc.lineWidth = s * 0.12; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(0, -s * 1.6); cc.stroke(); const g = cc.createLinearGradient(0, -s * 1.9, s * 0.9, -s * 1.1); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8a7a6a'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(0, -s * 1.75); cc.quadraticCurveTo(s * 0.95, -s * 2.0, s * 0.85, -s * 1.15); cc.quadraticCurveTo(s * 0.45, -s * 1.4, 0, -s * 1.25); cc.closePath(); cc.fill(); cc.strokeStyle = RED; cc.lineWidth = 2; cc.stroke(); cc.restore(); };
  const spear = (cc, x, y, ang, L, a, col = BONE) => { cc.save(); cc.translate(x, y); cc.rotate(ang); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = col; cc.lineWidth = 2.6; cc.beginPath(); cc.moveTo(-L, 0); cc.lineTo(0, 0); cc.stroke(); cc.fillStyle = '#ffffff'; cc.beginPath(); cc.moveTo(L * 0.22, 0); cc.lineTo(0, -6); cc.lineTo(-L * 0.08, 0); cc.lineTo(0, 6); cc.closePath(); cc.fill(); cc.restore(); };

  /* ── Each caster's mark: drawn at the origin (already translated), size s, wind-up progress u, time t ── */
  const MARK = {
    solar(cc, s, u, t, P) { // Haenim's sun: a disc and rays turning, the rope ring round it
      cc.globalCompositeOperation = 'lighter'; cc.rotate(t * 0.8);
      for (let i = 0; i < 12; i++) { const an = i / 12 * TAU, L = s * (i % 2 ? 0.75 : 1.05); cc.strokeStyle = rgba(i % 2 ? P.deep : P.mid, 0.9); cc.lineWidth = i % 2 ? 1.5 : 2.4; cc.beginPath(); cc.moveTo(Math.cos(an) * s * 0.42, Math.sin(an) * s * 0.42); cc.lineTo(Math.cos(an) * L, Math.sin(an) * L); cc.stroke(); }
      k.radial(cc, 0, 0, s * 0.5, P.mid, 0.9, 'lighter', true); cc.strokeStyle = rgba(GOLD, 0.9); cc.lineWidth = 2; cc.setLineDash([6, 4]); cc.beginPath(); cc.arc(0, 0, s * 1.2, 0, TAU); cc.stroke(); cc.setLineDash([]);
    },
    haechan(cc, s, u, t, P) { // Dalnim: a crescent with red static crackling round its horns
      cc.save(); cc.rotate(-0.5 + Math.sin(t * 3) * 0.1); cc.globalCompositeOperation = 'lighter'; crescent(cc, s * 0.85, 0.55); cc.fillStyle = rgba(P.mid, 0.92); cc.fill(); cc.restore();
      for (let i = 0; i < 3; i++) { const an = rnd(0, TAU); k.bolt(cc, k.jag(Math.cos(an) * s * 0.5, Math.sin(an) * s * 0.5, Math.cos(an) * s * 1.3, Math.sin(an) * s * 1.3, s * 0.2, 2), k.PAL.elec, 0.8, 0.45); }
    },
    jungwon(cc, s, u, t, P) { // Hyeonmu: a shell of hexagons, and the serpent coiling round it
      cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.9); cc.lineWidth = 1.6; hexPath(cc, 0, 0, s * 0.42); cc.stroke();
      for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; hexPath(cc, Math.cos(an) * s * 0.73, Math.sin(an) * s * 0.73, s * 0.3 * c01(u * 2 - i * 0.1)); cc.stroke(); }
      cc.strokeStyle = rgba(P.core, 0.95); cc.lineWidth = 2.2; cc.beginPath(); for (let i = 0; i <= 50; i++) { const f = i / 50, an = f * TAU * 1.3 + t * 2, r = s * (1.1 + 0.08 * Math.sin(f * 20)); if (f > u * 1.4) break; cc.lineTo(Math.cos(an) * r, Math.sin(an) * r); } cc.stroke();
    },
    jihoon(cc, s, u, t, P) { // Dokkaebi: two horns and goblin lights going round
      cc.globalCompositeOperation = 'source-over'; cc.fillStyle = RED; [-1, 1].forEach(sd => { cc.beginPath(); cc.moveTo(sd * s * 0.2, 0); cc.quadraticCurveTo(sd * s * 0.65, -s * 0.2, sd * s * 0.55, -s * 0.95); cc.quadraticCurveTo(sd * s * 0.4, -s * 0.35, sd * s * 0.05, -s * 0.1); cc.fill(); });
      for (let i = 0; i < 3; i++) { const an = t * 3 + i / 3 * TAU, x = Math.cos(an) * s, y = Math.sin(an) * s * 0.55 + s * 0.15; k.flame(cc, x, y + 6, s * 0.45, s * 0.12, t + i, P, 0.95); k.radial(cc, x, y, s * 0.35, P.mid, 0.6); }
    },
    minji(cc, s, u, t, P) { // Theia's viewfinder: four corners closing in, a cross, REC blinking
      const k2 = lerp(2.2, 1, E.out(c01(u * 1.6))); brackets(cc, 0, 0, s * 1.4 * k2, s * 1.0 * k2, s * 0.3, P.core, 2, 1);
      cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.8); cc.lineWidth = 1; cc.beginPath(); cc.moveTo(-s * 0.2, 0); cc.lineTo(s * 0.2, 0); cc.moveTo(0, -s * 0.2); cc.lineTo(0, s * 0.2); cc.stroke();
      if (Math.sin(t * 10) > 0) { cc.fillStyle = RED; cc.beginPath(); cc.arc(-s * 0.55, -s * 0.38, s * 0.08, 0, TAU); cc.fill(); txt(cc, 'REC', -s * 0.28, -s * 0.38, s * 0.22, BONE, 1); }
    },
    akihiko(cc, s, u, t, P) { // a corkscrew spiral of red lightning round a fist-sized core, and the bell's ring
      cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.95); cc.lineWidth = 2; cc.beginPath(); for (let i = 0; i <= 60; i++) { const f = i / 60, an = f * TAU * 3 + t * 9, r = s * f; cc.lineTo(Math.cos(an) * r, Math.sin(an) * r); } cc.stroke();
      k.radial(cc, 0, 0, s * 0.4, P.mid, 0.9, 'lighter', true); cc.strokeStyle = rgba(BONE, 0.7 * (1 - (t * 2 % 1))); cc.lineWidth = 1.5; cc.beginPath(); cc.arc(0, 0, s * (0.6 + (t * 2 % 1) * 0.7), 0, TAU); cc.stroke();
    },
    yukari(cc, s, u, t, P) { // a drawn bow, an arrow nocked, wind loops
      const draw = E.out(c01(u * 1.6)); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.95); cc.lineWidth = 2.4; cc.beginPath(); cc.arc(s * 0.3, 0, s, Math.PI * 0.68, Math.PI * 1.32); cc.stroke();
      const top = [s * 0.3 + Math.cos(Math.PI * 0.68) * s, Math.sin(Math.PI * 0.68) * s], bx = -s * 0.2 - draw * s * 0.5; cc.strokeStyle = rgba(BONE, 0.8); cc.lineWidth = 1; cc.beginPath(); cc.moveTo(top[0], top[1]); cc.lineTo(bx, 0); cc.lineTo(top[0], -top[1]); cc.stroke();
      cc.strokeStyle = P.core; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(bx, 0); cc.lineTo(s * 1.1, 0); cc.stroke(); for (let i = 0; i < 2; i++) { cc.strokeStyle = rgba(P.mid, 0.6); cc.beginPath(); cc.arc(s * 0.2, 0, s * (0.5 + i * 0.3), t * 4 + i * 2, t * 4 + i * 2 + 1.6); cc.stroke(); }
    },
    junpei(cc, s, u, t, P) { baseball(cc, 0, 0, s * 0.55, t * 14, 1); for (let i = 0; i < 5; i++) k.flame(cc, -s * 0.2 - i * s * 0.18, s * 0.3, s * (0.8 - i * 0.1), s * 0.15, t + i, P, 0.7 * c01(u * 2)); },
    mitsuru(cc, s, u, t, P) { // a fencer's salute, and a rose of frost opening at the point
      cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = BONE; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(-s * 1.2, s * 0.6); cc.lineTo(s * 0.4, -s * 0.4); cc.stroke(); cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(-s * 1.05, s * 0.36); cc.lineTo(-s * 0.85, s * 0.68); cc.stroke();
      const o = E.back(c01(u * 1.8)); for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + t; cc.save(); cc.translate(s * 0.55, -s * 0.5); cc.rotate(an); cc.fillStyle = rgba(i % 2 ? P.mid : P.core, 0.75); cc.beginPath(); cc.ellipse(s * 0.2 * o, 0, s * 0.26 * o, s * 0.13 * o, 0, 0, TAU); cc.fill(); cc.restore(); }
    },
    aigis(cc, s, u, t, P) { reticle(cc, 0, 0, s * 0.6, t, E.out(c01(u * 1.5)), 1); txt(cc, 'LOCK', 0, s * 1.15, s * 0.3, BONE, c01(u * 3 - 1.5)); },
    ken(cc, s, u, t, P) { // a spearhead and a halo over it
      spear(cc, 0, s * 0.2, -Math.PI / 2, s * 1.2, 1); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.9); cc.lineWidth = 2; cc.beginPath(); cc.ellipse(0, -s * 0.95, s * 0.55, s * 0.16, 0, 0, TAU); cc.stroke(); k.radial(cc, 0, -s * 0.95, s * 0.6, P.mid, 0.5);
    },
    koromaru(cc, s, u, t, P) { for (let i = -1; i <= 1; i++) { const x = i * s * 0.55, y = Math.abs(i) * s * 0.2; k.flame(cc, x, y + s * 0.4, s * (0.9 + 0.2 * Math.sin(t * 9 + i)), s * 0.22, t + i, P, 1); cc.fillStyle = INK; cc.globalCompositeOperation = 'source-over'; cc.beginPath(); cc.arc(x - s * 0.08, y, s * 0.05, 0, TAU); cc.arc(x + s * 0.08, y, s * 0.05, 0, TAU); cc.fill(); } },
    shinjiro(cc, s, u, t, P) { axe(cc, 0, s * 0.8, s * 0.7, -0.9 + E.inOut(c01(u * 1.3)) * 0.5, 1); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(RED, 0.8); cc.lineWidth = 3; cc.beginPath(); cc.moveTo(-s * 0.7, -s * 0.6); cc.lineTo(s * 0.7, s * 0.6); cc.moveTo(s * 0.7, -s * 0.6); cc.lineTo(-s * 0.7, s * 0.6); cc.globalAlpha = 0.4 + 0.4 * u; cc.stroke(); },
    hanni(cc, s, u, t, P) { const o = E.out(c01(u * 1.5)); wing(cc, -s * 0.1, s * 0.2, s * 1.1, o, -1, 0.95); wing(cc, s * 0.1, s * 0.2, s * 1.1, o, 1, 0.95); cord(cc, -s, s * 0.5, s, s * 0.5, s * 0.3 * Math.sin(t * 4), GOLD, 1.6, 0.9); },
    yunjin(cc, s, u, t, P) { // her bell swings and rings; a lantern lights behind it
      lantern(cc, s * 0.7, -s * 0.2, s * 0.35, c01(u * 2), 0.95, t);
      const sw = Math.sin(t * 9) * 0.45 * (1 - u * 0.5); bellShape(cc, -s * 0.15, 0, s * 0.75, sw, 1);
      const ph = (t * 2.2) % 1; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.core, 0.8 * (1 - ph)); cc.lineWidth = 2; cc.beginPath(); cc.arc(-s * 0.15, s * 0.3, s * (0.5 + ph), 0.2, Math.PI - 0.2); cc.stroke();
    },
    hyein(cc, s, u, t, P) { // a needle and its red thread looping a figure eight
      cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = RED; cc.lineWidth = 2; cc.beginPath(); for (let i = 0; i <= 60; i++) { const f = i / 60; if (f > u * 1.5) break; const an = f * TAU + t * 3; cc.lineTo(Math.sin(an) * s * 0.9, Math.sin(an * 2) * s * 0.45); } cc.stroke();
      const an = Math.min(1, u * 1.5) * TAU + t * 3, nx = Math.sin(an) * s * 0.9, ny = Math.sin(an * 2) * s * 0.45; cc.save(); cc.translate(nx, ny); cc.rotate(Math.atan2(Math.cos(an * 2) * 2 * 0.45, Math.cos(an) * 0.9)); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-s * 0.35, 0); cc.lineTo(s * 0.2, 0); cc.stroke(); cc.beginPath(); cc.ellipse(-s * 0.3, 0, 3, 1.4, 0, 0, TAU); cc.stroke(); cc.restore();
    },
    chaewon(cc, s, u, t, P) { // the conductor's count: the baton beats a four-pattern, the numbers come on the beats
      const pat = [[0, 0.9], [-0.8, 0.2], [0.8, 0.2], [0, -0.9]], beat = Math.min(3, Math.floor(u * 4)), f = (u * 4) % 1, a0 = pat[(beat + 3) % 4], a1 = pat[beat];
      const x = lerp(a0[0], a1[0], E.out(f)) * s, y = lerp(a0[1], a1[1], E.out(f)) * s; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = BONE; cc.lineWidth = 2.4; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(x * 0.1, y * 0.1 + s * 0.4); cc.lineTo(x, y); cc.stroke(); k.radial(cc, x, y, s * 0.3, P.mid, 0.8, 'lighter', true);
      for (let b = 0; b <= beat; b++) txt(cc, String(b + 1), pat[b][0] * s * 1.35, pat[b][1] * s * 1.25, s * (b === beat ? 0.55 * E.back(c01(f * 3)) + 0.05 : 0.4), b === 3 ? RED : BONE, b === beat ? 1 : 0.6);
    },
    sakura(cc, s, u, t, P) { // the spotlight snaps on over her hand; a dart, a twinkle
      const on = u > 0.25 ? 1 : 0; cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = on * 0.6; const g = cc.createLinearGradient(0, -s * 2.2, 0, s * 0.4); g.addColorStop(0, 'rgba(255,246,234,0)'); g.addColorStop(1, 'rgba(255,246,234,.55)'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(-s * 0.15, -s * 2.4); cc.lineTo(s * 0.15, -s * 2.4); cc.lineTo(s * 0.8, s * 0.4); cc.lineTo(-s * 0.8, s * 0.4); cc.closePath(); cc.fill(); cc.restore();
      cc.save(); cc.rotate(-0.4); cc.strokeStyle = BONE; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(-s * 0.5, 0); cc.lineTo(s * 0.5, 0); cc.stroke(); cc.fillStyle = P.mid; cc.beginPath(); cc.moveTo(-s * 0.5, 0); cc.lineTo(-s * 0.75, -s * 0.15); cc.lineTo(-s * 0.68, 0); cc.lineTo(-s * 0.75, s * 0.15); cc.fill(); cc.restore();
      star4(cc, s * 0.6, -s * 0.5, s * 0.35 * (0.6 + 0.4 * Math.sin(t * 12)), P.core, on);
    },
    kazuha(cc, s, u, t, P) { const o = E.out(c01(u * 1.7)); fanShape(cc, 0, s * 0.5, s * 1.1, o, -Math.PI / 2, 1); for (let i = 0; i < 2; i++) { const ph = (t * 1.4 + i * 0.5) % 1; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.6 * (1 - ph)); cc.lineWidth = 1.4; cc.beginPath(); cc.ellipse(0, s * 0.9, s * (0.3 + ph * 1.2), s * (0.08 + ph * 0.3), 0, 0, TAU); cc.stroke(); } },
    eunchae(cc, s, u, t, P) { parasolTop(cc, 0, 0, s * 1.1, E.back(c01(u * 1.8)), t * 6, 1); coin(cc, s * 0.9, -s * 0.7, s * 0.25, t * 10, c01(u * 2.5 - 1)); }
  };

  /* ── The wind-up: the caster's own mark at her hand, motes drawn in; bigger and longer for bigger skills ── */
  async function wind(c, who, o = {}) {
    const P = ACC[who] || ACC.solar, dur = o.dur || 0.5, s = Math.max(16, (c.from.r || 22)) * (o.s || 1.5);
    c.onPose(o.pose || 'cast');
    if (o.dim) k.grade('beat', dur + 0.6, 0.85);
    const mk = k.S().skinFx !== false; // Outfit effects off: no mark at the hand (as castCharge), the motes and the beat stay
    if (mk) sheet('mark-' + who, c.from.x, c.from.y, s * 3.2, Math.max(FRAME * 6, dur + 0.15));
    if (mk) fx(dur + 0.15, (cc, u, t) => { const g = E.back(c01(u * 1.7)) * out(u, 0.8); if (g <= 0.02) return; cc.save(); cc.translate(c.from.x, c.from.y); cc.globalAlpha = 1; try { (MARK[who] || MARK.solar)(cc, s * g, u, t, P); } finally { cc.restore(); } k.radial(cc, c.from.x, c.from.y, s * 1.3 * g, P.mid, 0.3 * g, 'lighter', true); });
    for (let i = 0; i < k.pn(o.motes || 10); i++) { const an = rnd(0, TAU), d = s * rnd(1.8, 3), life = dur * rnd(0.55, 0.85); k.emit({ shape: calm() ? 'soft' : 'glow', x: c.from.x + Math.cos(an) * d, y: c.from.y + Math.sin(an) * d, vx: -Math.cos(an) * d / life, vy: -Math.sin(an) * d / life, life, delay: rnd(0, dur * 0.3), size: rnd(2, 4), size1: 1, color: P.mid, fadeIn: 0.06 }); }
    if (o.ring) k.ring(c.foot, { r0: 10, r1: 110, col: P.deep, dur: dur + 0.3, flat: true, layer: 'back', w: 3 });
    await k.wait(dur);
  }
  // a Theurgy's opening: the stage goes dark, her mark grows huge at her, a burst
  async function ult(c, who, o = {}) {
    const P = ACC[who] || ACC.solar;
    const cut = c.data && c.data.afterCut; // in the game the Theurgy cut-in has just played: a shorter opening, no black flash
    k.grade('beat', cut ? 1 : 1.6, 1); if (!cut) k.flash('#0a0304', 0.35, 0.4);
    await wind(c, who, { dur: cut ? 0.45 : o.dur || 0.85, s: 3.6, motes: 22, ring: true, pose: o.pose || 'cast' });
    k.ring(c.from, { r0: 20, r1: 260, col: P.mid, dur: 0.6, w: 5 }); k.flash(P.mid, 0.35, 0.25);
  }
  // the ailment the skill carries, as a little flourish of its own (always lands in this demo)
  function ailFx(c, i, P) {
    const d = c.data || {}, id = d.ail, tg = c.T[i]; if (!id || !tg || (d.ailSet && !d.ailSet.has(i))) return;
    if (d.onAil) d.onAil(i, id);
    if (id === 'bind') fx(1.1, (cc, u, tt) => loops(cc, tg, 3, E.out(c01(u * 2)), d.rope ? GOLD : RED, 2.4, out(u, 0.75), tt));
    else if (id === 'fear') { const e = [[-0.45, -0.3], [0.4, -0.35], [0.05, -0.55]]; fx(1.1, (cc, u) => e.forEach((q, j) => k.eye(cc, tg.x + q[0] * tg.w, tg.y + q[1] * tg.h, 11, bell(c01((u - j * 0.12) * 1.4)), 0.95, k.PAL.fear))); }
    else if (id === 'shock') fx(0.8, cc => { if (Math.random() < 0.6) { const an = rnd(0, TAU); k.bolt(cc, k.jag(tg.x, tg.y, tg.x + Math.cos(an) * tg.w * 0.6, tg.y + Math.sin(an) * tg.h * 0.5, 12, 3), k.PAL.elec, 0.9, 0.6); } });
    else if (id === 'freeze') fx(1.2, (cc, u) => { const a = out(u, 0.7); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; cc.fillStyle = 'rgba(223,231,234,.45)'; cc.beginPath(); cc.ellipse(tg.x, tg.y, tg.w * 0.48, tg.h * 0.5, 0, 0, TAU); cc.fill(); k.cracks(cc, tg.x, tg.y, tg.w * 0.45, 7, a); });
    else if (id === 'disorient') fx(1.3, (cc, u, tt) => { for (let j = 0; j < 4; j++) { const an = tt * 5 + j / 4 * TAU; star4(cc, tg.x + Math.cos(an) * tg.w * 0.32, tg.y - tg.h * 0.42 + Math.sin(an) * 8, 7, '#f6efe9', out(u, 0.7)); } });
    else if (id === 'distress') fx(1.1, (cc, u, tt) => { const y = tg.y - tg.h * 0.52, f = (u * 1.6) % 1; cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = RED; cc.lineWidth = 2.2; cc.lineJoin = 'round'; cc.beginPath(); for (let j = 0; j <= 6; j++) cc.lineTo(tg.x - 21 + j * 7 + (calm() ? 0 : Math.sin(tt * 40) * 1.5), y + (j % 2 ? -6 : 4)); cc.stroke(); cc.fillStyle = BONE; [-1, 1].forEach(sd => { cc.beginPath(); cc.arc(tg.x + sd * (tg.w * 0.3 + f * 12), y + 8 + f * f * 22, 2.6 * (1 - f) + 0.6, 0, TAU); cc.fill(); }); cc.restore(); });
    else if (id === 'poison') { fx(1.2, (cc, u) => { const y0 = tg.y - tg.h * 0.2; cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7) * 0.9; cc.lineCap = 'round'; for (let j = 0; j < 4; j++) { const f = c01(u * 1.5 - j * 0.12), x = tg.x + (j - 1.5) * tg.w * 0.2, y1 = y0 + f * tg.h * 0.35; if (f <= 0) continue; cc.strokeStyle = '#5a0a14'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(x, y0); cc.lineTo(x, y1); cc.stroke(); cc.fillStyle = '#8f0b1f'; cc.beginPath(); cc.arc(x, y1, 3.2, 0, TAU); cc.fill(); } cc.restore(); }); for (let j = 0; j < k.pn(6); j++) k.emit({ shape: 'drop', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.3, tg.w * 0.3), y: tg.fy - rnd(0, tg.h * 0.2), vx: rnd(-8, 8), vy: rnd(-70, -30), ay: 0, drag: 0.4, life: rnd(0.7, 1.1), size: rnd(2, 3.5), size1: 0.5, color: pick(['#8f0b1f', '#5a0a14', '#2a0509']), delay: rnd(0, 0.4) }); }
    else if (id === 'charm') fx(1.2, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = bell(u); cc.strokeStyle = RED; cc.lineWidth = 2.4; heart(cc, tg.x, tg.y - tg.h * 0.45 - u * 20, 16); cc.stroke(); cc.restore(); });
  }
  const party = c => (c.data && c.data.party) || [];
  const onParty = (c, i, what) => { if (c.data && c.data.onParty) c.data.onParty(i, what); };
  const land = (c, i, o = {}, last = true) => { k.impact(c, i, o); if (last) ailFx(c, i, c.P); };
  const hitsOf = c => (c.data && c.data.hits && c.data.hits.length ? c.data.hits : c.T.map((_, i) => i));
  const chev = (tg, col, dur = 0.9, dir = 1) => fx(dur, (cc, u) => { for (let i = 0; i < 2; i++) { const f = c01(u * 1.6 - i * 0.2), y = tg.y - dir * f * tg.h * 0.5, a = bell(f); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = i ? BONE : col; cc.lineWidth = 4; cc.beginPath(); cc.moveTo(tg.x - 14, y + dir * 8); cc.lineTo(tg.x, y - dir * 6); cc.lineTo(tg.x + 14, y + dir * 8); cc.stroke(); } });
  const warm = (tg, P, n = 12) => { fx(0.9, (cc, u) => k.radial(cc, tg.x, tg.y, tg.w * 0.6, P.mid, bell(u) * 0.55)); for (let i = 0; i < k.pn(n); i++) k.emit({ x: tg.x + rnd(-tg.w * 0.35, tg.w * 0.35), y: tg.fy - rnd(0, tg.h * 0.4), vx: rnd(-10, 10), vy: rnd(-130, -50), life: rnd(0.7, 1.1), size: rnd(2, 3.4), size1: 0.5, color: pick([P.mid, P.core, '#ffd9c4']), delay: rnd(0, 0.3), drag: 0.5, fadeIn: 0.1 }); };

  /* ════════ The signature skills ════════ */
  const SIG = {};
  const def = (id, who, el, d, run) => { SIG[id] = { id, who, el, d, run: (c, kk) => { c.sigArt = artOf(id, who); return run(c, kk); } }; };

  /* ── Solar · Haenim and her forms ── */
  def('golden_rope', 'solar', 'strike', 'The rope from the myth lassos out from her hand, slack then taut, winds three times round the Shadow and is yanked tight; it stays knotted (Bind).', async c => {
    const t = c.T[0]; await wind(c, 'solar', { dur: 0.45, pose: 'attack' });
    await new Promise(res => fx(0.42, (cc, u) => { const x = lerp(c.from.x, t.x + t.w * 0.3, E.out(u)), y = lerp(c.from.y, t.y - t.h * 0.2, E.out(u)) - Math.sin(u * Math.PI) * 70; cord(cc, c.from.x, c.from.y, x, y, 50 * (1 - u), GOLD, 3, 1); k.radial(cc, x, y, 14, GOLD, 0.9, 'lighter', true); }, { end: res }));
    fx(0.7, (cc, u) => { const n = Math.min(3, u * 4.5); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = GOLD; cc.lineWidth = 3; cc.beginPath(); for (let i = 0; i <= 60 * n / 3; i++) { const f = i / 60, an = f * TAU * 3, rx = t.w * lerp(0.62, 0.38, E.in(c01((u - 0.55) / 0.3))); cc.lineTo(t.x + Math.cos(an) * rx, t.y - t.h * 0.25 + f * t.h * 0.5 + Math.sin(an) * rx * 0.2); } cc.stroke(); cc.restore(); cord(cc, c.from.x, c.from.y, t.x - t.w * 0.4, t.y, 30 * (1 - E.in(c01((u - 0.55) / 0.2))), GOLD, 2.4, 1); });
    await k.wait(0.55); c.data && (c.data.rope = true); k.burst(t.x, t.y, 10, { color: [GOLD, '#fff1c8'], min: 100, max: 300 });
    land(c, 0, { stop: 70, punch: 0.5, grade: 'phys', gradeK: 0.6, gradeDur: 0.5 });
  });
  def('daybreak', null, 'light', 'Dawn comes up behind the Shadow: a half sun rises out of the floor in bands of rose and bone, then one flare off its rim.', async c => {
    const t = c.T[0], who = c.by && ACC[c.by] ? c.by : 'solar', P = ACC.solar; await wind(c, who, { dur: 0.45 });
    k.grade('light', 1.2, 0.5);
    fx(1.05, (cc, u) => { const rise = E.out(c01(u / 0.55)), r = t.w * 0.55, a = out(u, 0.7), cy = t.fy + r * 0.4 - rise * r * 1.1; cc.save(); cc.beginPath(); cc.rect(t.x - r * 2, 0, r * 4, t.fy); cc.clip(); k.radial(cc, t.x, cy, r * 2.2, '#ff9a7a', a * 0.5); const g = cc.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, P.core); g.addColorStop(1, '#ff8a6a'); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.9; cc.fillStyle = g; cc.beginPath(); cc.arc(t.x, cy, r, 0, TAU); cc.fill(); cc.restore(); cc.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { cc.globalAlpha = a * 0.5 * rise; cc.fillStyle = i % 2 ? '#ffd9c4' : '#f6efe9'; cc.fillRect(t.x - r * 1.6, t.fy - 6 - i * 9, r * 3.2, 2); } });
    await k.wait(0.6); fx(0.35, (cc, u) => { const w = t.w * 0.25 * (1 - u); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.fillStyle = calm() ? '#ffd9c4' : '#ffffff'; cc.fillRect(t.x - w, 0, w * 2, t.fy); });
    land(c, 0, { sheet: false, stop: 60, punch: 0.5, flash: 0.2, flashCol: '#ffd9c4', patch: 'petals', patchDur: 1.6 });
  });
  def('encore', 'solar', 'light', 'Sunna takes a bow: three shafts of sun bow down onto the Shadows one by one, then warm motes drift back over the party (heal, agility up).', async c => {
    await wind(c, 'solar', { dur: 0.55 }); k.grade('light', 2, 0.8);
    await k.each(c, 0.2, i => { const tg = c.T[i]; fx(0.8, (cc, u) => { const tilt = lerp(-0.6, 0, E.back(c01(u * 2))), a = bell(u), w = tg.w * 0.32; cc.save(); cc.translate(tg.x, tg.fy); cc.rotate(tilt); const g = cc.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, 'rgba(255,207,138,0)'); g.addColorStop(0.5, calm() ? 'rgba(255,207,138,.6)' : 'rgba(255,248,236,.9)'); g.addColorStop(1, 'rgba(255,207,138,0)'); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = g; cc.fillRect(-w, -tg.fy - 20, w * 2, tg.fy + 20); cc.restore(); }); land(c, i, { sheet: false, heavy: true, stop: 45, patch: 'petals', patchDur: 2.4 }); });
    await k.wait(0.3); party(c).forEach((pb, i) => { warm(pb, ACC.solar, 8); chev(pb, RED); onParty(c, i, 'heal'); });
  });
  def('low_tide', 'solar', 'ice', 'Mazu pulls the sea back: the water slides out from under the Shadow, then three or four waves come back over it, each colder; the last leaves frost (Freeze).', async c => {
    const t = c.T[0], P = k.PAL.ice, n = (c.data && c.data.hits && c.data.hits.length) || 3; await wind(c, 'solar', { dur: 0.5 });
    fx(0.6, (cc, u) => { const w = t.w * 1.4 * (1 - E.inOut(u)); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.6; cc.fillStyle = 'rgba(223,231,234,.35)'; cc.beginPath(); cc.ellipse(t.x + t.w * 0.6 * u, t.fy, w, 10, 0, 0, TAU); cc.fill(); }, { layer: 'back' });
    await k.wait(0.5); k.grade('ice', 0.6 + n * 0.3, 0.7);
    for (let j = 0; j < n; j++) { const h = t.h * (0.7 + j * 0.12); await new Promise(res => fx(0.32, (cc, u, tt) => wave(cc, lerp(t.x + t.w * 1.3, t.x - t.w * 0.2, E.out(u)), t.fy, h, t.w * 0.55, -1, tt, out(u, 0.75), P), { end: res })); k.burst(t.x, t.y, 8, { color: ['#ffffff', '#dfe7ea'], min: 80, max: 260, ay: 300 }); land(c, 0, { small: j < n - 1, stop: 40, patch: j === n - 1 ? 'frost' : null }, j === n - 1); }
  });
  def('victory_lap', 'solar', 'almighty', 'Write-In: Nike runs a ribbon round the party (attack up), then a huge red check mark is written into the air over the Shadow and comes down on it.', async c => {
    const t = c.T[0]; await wind(c, 'solar', { dur: 0.45 });
    const pb = party(c); if (pb.length) { const x0 = Math.min(...pb.map(b => b.x)) - 40, x1 = Math.max(...pb.map(b => b.x)) + 40, fy = pb[0].fy; fx(0.9, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.8); cc.strokeStyle = RED; cc.lineWidth = 4; cc.beginPath(); cc.ellipse((x0 + x1) / 2, fy, (x1 - x0) / 2, 22, 0, -Math.PI / 2, -Math.PI / 2 + TAU * E.out(c01(u * 1.4))); cc.stroke(); cc.restore(); }, { layer: 'back' }); pb.forEach((b, i) => { chev(b, RED); onParty(c, i, 'atk'); }); }
    await k.wait(0.6); const s = t.h * 0.5, P0 = [t.x - s * 0.5, t.y - s * 0.1], P1 = [t.x - s * 0.1, t.y + s * 0.35], P2 = [t.x + s * 0.7, t.y - s * 0.75];
    await new Promise(res => fx(0.45, (cc, u) => { const g = E.inOut(u); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = RED; cc.lineWidth = 12; cc.lineCap = 'round'; cc.lineJoin = 'round'; cc.beginPath(); cc.moveTo(P0[0], P0[1]); if (g < 0.35) cc.lineTo(lerp(P0[0], P1[0], g / 0.35), lerp(P0[1], P1[1], g / 0.35)); else { cc.lineTo(P1[0], P1[1]); cc.lineTo(lerp(P1[0], P2[0], (g - 0.35) / 0.65), lerp(P1[1], P2[1], (g - 0.35) / 0.65)); } cc.stroke(); cc.restore(); }, { end: res }));
    fx(0.5, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 1 - u; cc.strokeStyle = RED; cc.lineWidth = 12 + u * 10; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(P0[0], P0[1]); cc.lineTo(P1[0], P1[1]); cc.lineTo(P2[0], P2[1]); cc.stroke(); cc.restore(); });
    land(c, 0, { stop: 80, punch: 0.8, flash: 0.3, flashCol: RED, grade: 'almighty', gradeK: 0.8 });
  });
  def('sunrise', 'solar', 'light', 'The veil is gone: a sheer veil is pulled up off the row and a sun rises behind it; its rays cross the Shadows, and the party warms (heal, attack up).', async c => {
    await wind(c, 'solar', { dur: 0.6, dim: true }); k.grade('light', 2.4, 1);
    const cx = c.mid.x, cy = c.row.top - 10, R = (c.row.x1 - c.row.x0) * 0.16;
    fx(1.0, (cc, u) => { const y = lerp(0, -k.H, E.in(u)); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 0.5 * out(u, 0.6); const g = cc.createLinearGradient(0, y, 0, y + k.H); g.addColorStop(0, 'rgba(246,239,233,.0)'); g.addColorStop(0.7, 'rgba(246,239,233,.35)'); g.addColorStop(1, 'rgba(246,239,233,.55)'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(c.row.x0 - 80, y); for (let x = c.row.x0 - 80; x <= c.row.x1 + 80; x += 20) cc.lineTo(x, y + k.H * 0.9 + Math.sin(x * 0.05 + u * 8) * 14); cc.lineTo(c.row.x1 + 80, y); cc.fill(); cc.restore(); });
    fx(2.0, (cc, u, tt) => { const rise = E.out(c01(u / 0.4)), a = bell(c01(u * 1.05)), y = lerp(c.row.fy, cy, rise); cc.save(); cc.translate(cx, y); cc.rotate(tt * 0.3); cc.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { const an = i / 16 * TAU; cc.globalAlpha = a * 0.35; cc.fillStyle = i % 2 ? '#ffcf8a' : '#fff8ec'; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.cos(an - 0.06) * R * 4, Math.sin(an - 0.06) * R * 4); cc.lineTo(Math.cos(an + 0.06) * R * 4, Math.sin(an + 0.06) * R * 4); cc.fill(); } cc.restore(); k.radial(cc, cx, y, R * 1.4, '#ffcf8a', a, 'lighter', !calm()); });
    await k.wait(0.75); await k.each(c, 0.15, i => land(c, i, { sheet: false, heavy: true, stop: 50, flash: 0.15, flashCol: '#ffcf8a', patch: 'petals', patchDur: 3 }));
    party(c).forEach((b, i) => { warm(b, ACC.solar, 8); onParty(c, i, 'heal'); }); k.punch(c.mid, 0.6);
  });
  def('ascendant_sun', 'solar', 'light', 'Ascendant: the sun climbs all the way up over the row, its rays turning; the stage bleaches, and a column of white comes down through each Shadow.', async c => {
    await wind(c, 'solar', { dur: 0.75, dim: true, s: 2.2, ring: true }); k.grade('light', 2.6, 1);
    const cx = c.mid.x, R = (c.row.x1 - c.row.x0) * 0.2;
    fx(2.4, (cc, u, tt) => { const y = lerp(c.row.fy + 40, 70, E.out(c01(u / 0.45))), a = bell(c01(u * 1.02)); cc.save(); cc.translate(cx, y); cc.globalCompositeOperation = 'lighter'; for (let r = 0; r < 3; r++) { cc.rotate(tt * (0.25 + r * 0.15) * (r % 2 ? -1 : 1)); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; cc.globalAlpha = a * (0.25 - r * 0.05); cc.strokeStyle = r === 1 ? RED : '#fff8ec'; cc.lineWidth = 3 - r; cc.beginPath(); cc.moveTo(Math.cos(an) * R * 0.7, Math.sin(an) * R * 0.7); cc.lineTo(Math.cos(an) * R * (1.6 + r * 0.5), Math.sin(an) * R * (1.6 + r * 0.5)); cc.stroke(); } } cc.restore(); k.radial(cc, cx, y, R, '#fff8ec', a, 'lighter', !calm()); k.halo(cc, cx, y, R * 1.15, u, ACC.solar, a * 0.8, 0); });
    await k.wait(0.9); k.flash('#fff8ec', 0.45, 0.35);
    await k.each(c, 0.12, i => { const tg = c.T[i]; fx(0.6, (cc, u) => { const w = tg.w * 0.42 * (1 - u * 0.5); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.fillStyle = calm() ? 'rgba(255,207,138,.6)' : '#ffffff'; cc.fillRect(tg.x - w, 0, w * 2, tg.fy); }); land(c, i, { sheet: false, heavy: true, stop: 60, patch: 'wax', patchDur: 3.2 }); });
    k.punch(c.mid, 0.9); k.shake(0.8);
  });

  /* ── Haechan · Dalnim ── */
  def('waning_moon', 'haechan', 'dark', 'Dalnim\'s crescent is thrown spinning like a blade and cuts through; overhead a moon wanes to a sliver and an eye opens in the dark (Fear).', async c => {
    const t = c.T[0]; await wind(c, 'haechan', { dur: 0.45 });
    await fly(c.from, { x: t.x + t.w * 0.5, y: t.y }, 0.36, (cc, x, y, u, tt) => { cc.save(); cc.translate(x, y); cc.rotate(tt * 26); crescent(cc, 22, 0.45); cc.globalCompositeOperation = 'lighter'; cc.fillStyle = '#f6efe9'; cc.fill(); cc.restore(); k.radial(cc, x, y, 30, RED, 0.5); }, { arc: -0.15 });
    fx(0.5, (cc, u) => { cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.3); cc.strokeStyle = INK; cc.lineWidth = 9; cc.beginPath(); cc.arc(t.x - t.w * 0.2, t.y, t.w * 0.5, -0.9, 0.9); cc.stroke(); cc.strokeStyle = RED; cc.lineWidth = 2; cc.stroke(); });
    fx(1.2, (cc, u) => { const r = 26, ph = lerp(0.1, 0.92, E.inOut(c01(u * 1.4))), a = bell(u), x = t.x, y = t.y - t.h * 0.78; cc.save(); cc.translate(x, y); cc.globalAlpha = a; crescent(cc, r, ph); cc.globalCompositeOperation = 'lighter'; cc.fillStyle = '#f6efe9'; cc.fill(); cc.restore(); k.radial(cc, x, y, r * 2, '#f6efe9', a * 0.25); });
    land(c, 0, { stop: 65, punch: 0.5, patch: 'ink', grade: 'dark', gradeK: 0.6 });
  });
  def('moon_static', 'haechan', 'elec', 'Moonlit Static: a full moon rises over the row and hums; static rings ripple out of it, the screen ticks with scan lines, and red static drops off it onto each Shadow.', async c => {
    await wind(c, 'haechan', { dur: 0.5 }); k.grade('elec', 2, 0.9);
    const cx = c.mid.x, cy = Math.max(50, c.row.top - 50), R = 34;
    fx(1.9, (cc, u, tt) => { const a = bell(c01(u * 1.05)); k.radial(cc, cx, cy, R * 3, '#f6efe9', a * 0.3); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = '#f6efe9'; cc.beginPath(); cc.arc(cx, cy, R, 0, TAU); cc.fill(); for (let i = 0; i < 3; i++) { const ph = (tt * 1.2 + i / 3) % 1; cc.globalAlpha = a * (1 - ph) * 0.7; cc.strokeStyle = RED; cc.lineWidth = 1.5; cc.beginPath(); cc.arc(cx, cy, R * (1.2 + ph * 3), 0, TAU); cc.stroke(); } if (!calm() && !k.S().perf) { cc.globalAlpha = a * 0.08; cc.fillStyle = '#f6efe9'; for (let y = 0; y < k.H; y += 6) if (Math.random() < 0.3) cc.fillRect(0, y, k.W, 1); } cc.restore(); });
    await k.wait(0.6); await k.each(c, 0.16, i => { const tg = c.T[i], pts = k.jag(cx + rnd(-20, 20), cy + R, tg.x, tg.y, 30, 5); fx(0.36, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.7, 1.1, Math.min(1, u * 4))); land(c, i, { heavy: true, stop: 45, patch: 'static', patchDur: 2.4 }); });
    k.punch(c.mid, 0.6); k.shake(0.6);
  });

  /* ── Jungwon · Hyeonmu ── */
  def('serpent_coil', 'jungwon', 'ice', 'A serpent of ice slides out along the floor in an S, rears up and coils round the Shadow, then squeezes; frost crusts where it held (Bind).', async c => {
    const t = c.T[0], P = k.PAL.ice; await wind(c, 'jungwon', { dur: 0.45 });
    const x0 = c.from.x + 20, fy = t.fy;
    await new Promise(res => fx(0.55, (cc, u, tt) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; const head = E.inOut(u); cc.beginPath(); for (let i = 0; i <= 30; i++) { const f = i / 30 * head, x = lerp(x0, t.x, f), y = fy - 6 + Math.sin(f * 14 - tt * 8) * 14; cc.lineTo(x, y); } cc.strokeStyle = rgba(P.mid, 0.9); cc.lineWidth = 9; cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2.5; cc.stroke(); cc.restore(); }, { end: res }));
    fx(1.0, (cc, u, tt) => { const tight = E.in(c01((u - 0.5) / 0.3)), a = out(u, 0.75); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = a; cc.beginPath(); for (let i = 0; i <= 80 * Math.min(1, u * 2); i++) { const f = i / 80, an = f * TAU * 3 + tt * 2, rx = t.w * lerp(0.58, 0.36, tight); cc.lineTo(t.x + Math.cos(an) * rx, t.fy - f * t.h * 0.9 + Math.sin(an) * rx * 0.2); } cc.strokeStyle = rgba(P.mid, 0.85); cc.lineWidth = 8; cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.stroke(); cc.restore(); if (u > 0.5) { const hy = t.fy - t.h * 0.9; k.radial(cc, t.x + t.w * 0.2, hy, 16, '#ffffff', a * 0.7, 'lighter', true); } });
    await k.wait(0.75); k.burst(t.x, t.y, 12, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 120, max: 360, s0: 3, s1: 6 });
    land(c, 0, { stop: 70, punch: 0.5, patch: 'frost', grade: 'ice', gradeK: 0.6 });
  });
  def('black_tortoise', 'jungwon', 'buff', 'Hyeonmu\'s shell closes over everyone: hexagon plates fly in and lock into a dome over each of the party (defense up), then a red ring settles on Jungwon (he draws the hits).', async c => {
    await wind(c, 'jungwon', { dur: 0.5, pose: 'support' });
    await k.each(c, 0.14, i => { const tg = c.T[i]; fx(1.2, (cc, u) => { const a = out(u, 0.75); for (let j = 0; j < 7; j++) { const an = j / 7 * Math.PI + Math.PI, f = E.back(c01(u * 2.2 - j * 0.08)), r = tg.w * 0.55, hx = tg.x + Math.cos(an) * r * 0.75 * f + (1 - f) * Math.cos(an) * r * 2, hy = tg.y - tg.h * 0.05 + Math.sin(an) * r * 0.9 * f + (1 - f) * Math.sin(an) * r * 2; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * c01(u * 4); cc.fillStyle = 'rgba(223,231,234,.18)'; hexPath(cc, hx, hy, r * 0.32); cc.fill(); cc.strokeStyle = 'rgba(255,255,255,.85)'; cc.lineWidth = 1.6; cc.stroke(); } }); k.impact(c, i, { sparks: false, grade: i === 0 ? 'ice' : null, gradeK: 0.4 }); });
    const me = c.T[0]; k.ring({ x: me.x, y: me.fy }, { r0: me.w * 1.2, r1: me.w * 0.5, col: RED, dur: 0.6, flat: true, layer: 'back', w: 4 }); onParty(c, 0, 'aggro');
  });

  /* ── Jihoon · Dokkaebi ── */
  def('goblin_club', 'jihoon', 'strike', 'Dokkaebi brings his studded club down out of the sky, laughing (HA! HA!), stars burst off the hit and keep circling (Disorient).', async c => {
    const t = c.T[0]; await wind(c, 'jihoon', { dur: 0.45, pose: 'attack' });
    fx(0.9, (cc, u) => { for (let j = 0; j < 3; j++) txt(cc, 'HA!', t.x + (j - 1) * 50, t.y - t.h * 0.75 - j * 14 - u * 20, 28, BONE, bell(c01(u * 2 - j * 0.2)), RED); });
    await new Promise(res => fx(0.4, (cc, u) => { const an = lerp(-2.6, -0.2, E.in(u)), L = t.h * 1.1, px = t.x - t.w * 0.5, py = t.y + t.h * 0.3; cc.save(); cc.translate(px, py); cc.rotate(an); cc.globalCompositeOperation = 'source-over'; cc.fillStyle = '#3a2a26'; cc.beginPath(); cc.moveTo(0, -5); cc.lineTo(L, -18); cc.lineTo(L, 18); cc.lineTo(0, 5); cc.fill(); cc.fillStyle = BONE; for (let i = 0; i < 5; i++) { const x = L * (0.55 + i * 0.1); cc.beginPath(); cc.moveTo(x, -16); cc.lineTo(x + 4, -26); cc.lineTo(x + 8, -16); cc.fill(); cc.beginPath(); cc.moveTo(x, 16); cc.lineTo(x + 4, 26); cc.lineTo(x + 8, 16); cc.fill(); } cc.restore(); }, { end: res }));
    k.ring(t, { r0: 10, r1: t.w * 0.8, col: BONE, dur: 0.35, w: 5 }); k.burst(t.x, t.y, 14, { color: [BONE, GOLD, RED], min: 120, max: 380 });
    land(c, 0, { stop: 90, punch: 0.8, shake: 0.6, grade: 'phys', gradeK: 0.6, gradeDur: 0.5 });
  });
  def('goblin_fire', 'jihoon', 'fire', 'Dokkaebibul: pale goblin lights spill out round Jihoon, loop over the field like they\'re playing, then dive at random Shadows one by one.', async c => {
    const P = ACC.jihoon, H = hitsOf(c); await wind(c, 'jihoon', { dur: 0.5 });
    const n = H.length, seeds = H.map(() => [rnd(0, TAU), rnd(60, 120), rnd(0.7, 1.3)]);
    for (let j = 0; j < n; j++) { const i = H[j], tg = c.T[i], [ph, rad, sp] = seeds[j], dur = 0.75 + j * 0.22;
      fx(dur, (cc, u, tt) => { const loop = c01(u / 0.65), dive = E.in(c01((u - 0.65) / 0.35)), cx = lerp(c.from.x, c.mid.x, loop), cy = c.mid.y - 80, lx = cx + Math.cos(ph + tt * 5 * sp) * rad, ly = cy + Math.sin(ph + tt * 5 * sp) * rad * 0.45, x = lerp(lx, tg.x, dive), y = lerp(ly, tg.y, dive); k.flame(cc, x, y + 8, 22, 7, tt + j, P, 0.95); k.radial(cc, x, y, 26, P.mid, 0.7, 'lighter', true); if (Math.random() < 0.4) k.emit({ x, y, vx: rnd(-20, 20), vy: rnd(-40, 0), life: 0.4, size: 2, size1: 0.4, color: P.mid }); }, { end: () => land(c, i, { small: j < n - 1, stop: 35, patch: 'embers', patchDur: 2 }, false) });
    }
    await k.wait(0.75 + (n - 1) * 0.22 + 0.05);
  });

  /* ── Minji · Theia ── */
  def('clear_sight', 'minji', 'light', 'Theia\'s viewfinder racks focus onto the Shadow (a blurred ring snaps sharp), then an arrow of light leaves her hand; a shutter click of white.', async c => {
    const t = c.T[0]; await wind(c, 'minji', { dur: 0.45 });
    fx(0.8, (cc, u) => { const f = E.out(c01(u / 0.5)), a = out(u, 0.75); brackets(cc, t.x, t.y, t.w * lerp(1.6, 0.9, f), t.h * lerp(1.4, 0.8, f), 16, '#f6efe9', 2.4, a); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * (1 - f) * 0.8; cc.strokeStyle = '#f6efe9'; cc.lineWidth = 8 * (1 - f) + 1; cc.beginPath(); cc.arc(t.x, t.y, t.w * 0.3, 0, TAU); cc.stroke(); cc.restore(); });
    await k.wait(0.45); await k.travel(c.from, t, { kind: 'needle', P: ACC.minji, dur: 0.16, size: 12 });
    k.flash('#ffffff', 0.25, 0.12); land(c, 0, { sheet: false, stop: 50, punch: 0.4, patch: 'petals', patchDur: 1.4, grade: 'light', gradeK: 0.4 });
  });
  def('focus_pull', 'minji', 'pierce', 'Minji racks focus: an aperture\'s six blades iris down on the Shadow, the shot goes through, then scan lines read it top to bottom (agility down, affinities revealed).', async c => {
    const t = c.T[0]; await wind(c, 'minji', { dur: 0.45 });
    fx(0.9, (cc, u, tt) => { const cl = E.inOut(c01(u / 0.5)) * (1 - E.out(c01((u - 0.6) / 0.3))); aperture(cc, t.x, t.y, t.w * 0.62, cl * 0.82, tt * 0.5 + cl, out(u, 0.8)); });
    await k.wait(0.5); await k.travel(c.from, t, { kind: 'needle', P: ACC.minji, dur: 0.14, size: 10 });
    land(c, 0, { stop: 60, punch: 0.5, grade: 'phys', gradeK: 0.5, gradeDur: 0.4 });
    fx(0.8, (cc, u) => { const y = lerp(t.y - t.h * 0.5, t.y + t.h * 0.5, u); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.8); cc.fillStyle = 'rgba(246,239,233,.7)'; cc.fillRect(t.x - t.w * 0.5, y, t.w, 2); cc.fillStyle = 'rgba(215,16,44,.25)'; cc.fillRect(t.x - t.w * 0.5, t.y - t.h * 0.5, t.w, y - t.y + t.h * 0.5); });
    chev(t, RED, 0.9, -1); if (c.data && c.data.onAil) c.data.onAil(0, 'scan');
  });

  /* ── S.E.E.S. ── */
  def('corkscrew', 'akihiko', 'strike', 'Corkscrew Thunder: a left, a right, each a ring of impact with speed lines, then the third punch drills in as a corkscrew of red lightning (Shock).', async c => {
    const t = c.T[0]; await wind(c, 'akihiko', { dur: 0.4, pose: 'attack' });
    for (let j = 0; j < 3; j++) {
      const side = j % 2 ? 1 : -1, last = j === 2;
      if (!last) { fx(0.2, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = BONE; cc.lineWidth = 1.6; cc.globalAlpha = 1 - u; for (let i = 0; i < 7; i++) { const y = t.y + side * 18 + (i - 3) * 7; cc.beginPath(); cc.moveTo(t.x - t.w * (0.9 - u * 0.4), y); cc.lineTo(t.x - t.w * 0.2, y); cc.stroke(); } }); await k.wait(0.12); k.ring({ x: t.x, y: t.y + side * 18 }, { r0: 6, r1: t.w * 0.45, col: BONE, dur: 0.28, w: 4 }); land(c, 0, { small: true, stop: 35 }, false); await k.wait(0.16); }
      else { await new Promise(res => fx(0.38, (cc, u, tt) => { const L = t.w * 1.1 * E.out(u), x0 = t.x - t.w * 1.1; cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineWidth = 2.4; for (let s = 0; s < 2; s++) { cc.strokeStyle = s ? '#ffffff' : '#ff5a5f'; cc.beginPath(); for (let i = 0; i <= 30; i++) { const f = i / 30, x = x0 + f * L, r = 22 * (1 - f * 0.6); cc.lineTo(x, t.y + Math.sin(f * 16 + tt * 50 + s * Math.PI) * r); } cc.stroke(); } cc.restore(); k.radial(cc, x0 + L, t.y, 24, '#ff5a5f', 0.9, 'lighter', true); }, { end: res })); for (let i = 0; i < 4; i++) { const an = rnd(0, TAU), pts = k.jag(t.x, t.y, t.x + Math.cos(an) * t.w * 0.7, t.y + Math.sin(an) * t.h * 0.4, 14, 3); fx(0.3, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u, 0.7)); } land(c, 0, { stop: 90, punch: 0.8, shake: 0.6, flash: 0.25, flashCol: '#ff5a5f', grade: 'elec', gradeK: 0.6, gradeDur: 0.5 }); }
    }
  });
  def('gale_arrow', 'yukari', 'pierce', 'An arrow on Io\'s wind: it leaves a pink-white spiral of air behind it, and the gust it leaves blows back over the party as soft motes (heals a little).', async c => {
    const t = c.T[0], P = ACC.yukari; await wind(c, 'yukari', { dur: 0.5 });
    const pts = []; await fly(c.from, t, 0.3, (cc, x, y, u, tt) => { pts.push([x, y]); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.8); cc.lineWidth = 1.4; cc.beginPath(); pts.forEach((p, i) => cc.lineTo(p[0], p[1] + Math.sin(i * 1.4 + tt * 30) * 9)); cc.stroke(); cc.restore(); cc.save(); cc.translate(x, y); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-26, 0); cc.lineTo(6, 0); cc.stroke(); cc.restore(); }, { arc: -0.06 });
    fx(0.7, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.8 * (1 - u)); cc.lineWidth = 2; for (let i = 0; i < 3; i++) { cc.beginPath(); cc.arc(t.x, t.y, t.w * (0.2 + i * 0.15 + u * 0.3), u * 6 + i * 2, u * 6 + i * 2 + 2.2); cc.stroke(); } });
    land(c, 0, { stop: 55, punch: 0.4, grade: 'wind', gradeK: 0.4 });
    await k.wait(0.3); party(c).forEach((b, i) => { for (let j = 0; j < k.pn(8); j++) k.emit({ x: t.x, y: t.y, vx: (b.x - t.x) * rnd(0.9, 1.3), vy: (b.y - t.y) * rnd(0.9, 1.3) - 40, drag: 1.1, ay: 0, life: 0.9, size: rnd(2, 3), size1: 1, color: pick([P.mid, '#ffffff']), delay: rnd(0, 0.2) }); setTimeout(() => onParty(c, i, 'heal'), 500 / k.spd()); });
  });
  def('fastball', 'junpei', 'fire', 'Junpei winds up and throws heat: a stitched baseball goes in on a flame trail with speed lines and pops into a burst of fire like a catcher\'s mitt (a Down foe takes more).', async c => {
    const t = c.T[0], P = k.PAL.fire; await wind(c, 'junpei', { dur: 0.55 });
    await fly(c.from, t, 0.22, (cc, x, y, u, tt, an) => { for (let i = 0; i < 6; i++) k.flame(cc, x - Math.cos(an) * i * 9, y - Math.sin(an) * i * 9 + 6, 22 - i * 3, 6, tt + i, P, 0.9 - i * 0.12); baseball(cc, x, y, 9, tt * 40, 1); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.6; cc.strokeStyle = BONE; cc.lineWidth = 1; for (let i = 0; i < 4; i++) { cc.beginPath(); cc.moveTo(x - Math.cos(an) * 60, y + (i - 1.5) * 8 - Math.sin(an) * 60); cc.lineTo(x - Math.cos(an) * 20, y + (i - 1.5) * 8); cc.stroke(); } cc.restore(); }, { arc: -0.05 });
    fx(0.5, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.4); cc.fillStyle = 'rgba(246,239,233,.9)'; cc.beginPath(); for (let i = 0; i <= 18; i++) { const a2 = i / 18 * TAU, r = (i % 2 ? 0.45 : 1) * t.w * 0.38 * E.back(c01(u * 3)); cc.lineTo(t.x + Math.cos(a2) * r, t.y + Math.sin(a2) * r); } cc.fill(); cc.restore(); });
    k.burst(t.x, t.y, 16, { color: [P.mid, P.deep, P.core], min: 140, max: 420, ay: -80 });
    land(c, 0, { stop: 80, punch: 0.7, shake: 0.4, patch: 'embers', patchDur: 1.6, grade: 'fire', gradeK: 0.6 });
  });
  def('glacial_fleche', 'mitsuru', 'pierce', 'Two rapier lunges, thin as a line: the first leaves a white point, the second is colder and a rose of frost opens where it went in (Freeze).', async c => {
    const t = c.T[0]; await wind(c, 'mitsuru', { dur: 0.45, pose: 'attack' });
    for (let j = 0; j < 2; j++) {
      const y = t.y + (j ? 8 : -12); fx(0.22, (cc, u) => { const L = t.w * 1.3 * E.out(c01(u * 3)); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(t.x - t.w * 1.2, y + 10); cc.lineTo(t.x - t.w * 1.2 + L, y); cc.stroke(); k.radial(cc, t.x, y, 10, '#ffffff', 1 - u, 'lighter', true); });
      await k.wait(0.1);
      if (j) fx(1.0, (cc, u, tt) => { const o = E.back(c01(u * 2)), a = out(u, 0.7); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + tt * 0.5; cc.save(); cc.translate(t.x, y); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = i % 2 ? 'rgba(223,231,234,.6)' : 'rgba(255,255,255,.75)'; cc.beginPath(); cc.ellipse(t.w * 0.16 * o, 0, t.w * 0.2 * o, t.w * 0.09 * o, 0, 0, TAU); cc.fill(); cc.restore(); } cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = RED; cc.beginPath(); cc.arc(t.x, y, 3, 0, TAU); cc.fill(); });
      land(c, 0, { small: !j, stop: j ? 70 : 35, punch: j ? 0.5 : 0, patch: j ? 'frost' : null, grade: j ? 'ice' : null, gradeK: 0.6 }, j === 1);
      if (!j) await k.wait(0.22);
    }
  });
  def('missile_salvo', 'aigis', 'pierce', 'Every launcher at once: reticles lock on each Shadow, a swarm of missiles arcs out on smoke trails, and every Shadow is hit twice.', async c => {
    await wind(c, 'aigis', { dur: 0.5 });
    c.T.forEach((tg, i) => fx(0.6, (cc, u, tt) => reticle(cc, tg.x, tg.y, tg.w * 0.3, tt, E.out(u), bell(u)), { delay: i * 0.06 }));
    await k.wait(0.45); k.grade('phys', 1.6, 0.8);
    for (let r = 0; r < 2; r++) {
      const fl = c.T.map((tg, i) => Promise.all(Array.from({ length: k.pn(3) }, (_, m) => { const trail = []; return fly({ x: c.from.x, y: c.from.y - 10 }, { x: tg.x + rnd(-14, 14), y: tg.y + rnd(-14, 14) }, 0.42, (cc, x, y, u, tt, an) => { trail.push([x, y]); if (trail.length > 14) trail.shift(); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = 'rgba(205,191,182,.45)'; cc.lineWidth = 4; cc.beginPath(); trail.forEach(p => cc.lineTo(p[0], p[1])); cc.stroke(); cc.translate(x, y); cc.rotate(an); cc.fillStyle = BONE; cc.fillRect(-8, -2.5, 12, 5); cc.fillStyle = RED; cc.fillRect(4, -2.5, 4, 5); cc.restore(); k.radial(cc, x - Math.cos(an) * 9, y - Math.sin(an) * 9, 8, '#ff8a3d', 0.8, 'lighter', true); }, { arc: -0.45 - m * 0.1, delay: m * 0.05 + i * 0.04 }); })).then(() => land(c, i, { heavy: true, stop: 30 }, r === 1)));
      await Promise.all(fl); k.shake(0.6); await k.wait(0.1);
    }
    k.punch(c.mid, 0.7);
  });
  def('justice_lance', 'ken', 'light', 'Lance of Justice: Ken throws his spear and a wake of light follows it; it pins the Shadow, and a thread of light flows back to him (he drains HP).', async c => {
    const t = c.T[0]; await wind(c, 'ken', { dur: 0.5, pose: 'attack' });
    const pts = []; await fly(c.from, t, 0.28, (cc, x, y, u, tt, an) => { pts.push([x, y]); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = 'rgba(246,239,233,.5)'; cc.lineWidth = 10; cc.lineCap = 'round'; cc.beginPath(); pts.forEach(p => cc.lineTo(p[0], p[1])); cc.stroke(); cc.restore(); spear(cc, x, y, an, 70, 1); }, { arc: -0.1 });
    fx(1.2, (cc, u) => { spear(cc, t.x + 10, t.y, Math.atan2(t.y - c.from.y, t.x - c.from.x), 70, out(u, 0.6)); k.radial(cc, t.x, t.y, t.w * 0.5, '#f6efe9', out(u, 0.5) * 0.6); });
    land(c, 0, { sheet: false, stop: 70, punch: 0.6, flash: 0.2, flashCol: '#f6efe9', patch: 'wax', patchDur: 1.6, grade: 'light', gradeK: 0.5 });
    await k.wait(0.25); const me = party(c)[0]; if (me) { fx(0.7, (cc, u) => { const f = E.inOut(u); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = '#f6efe9'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(t.x, t.y); cc.quadraticCurveTo((t.x + me.x) / 2, Math.min(t.y, me.y) - 80, lerp(t.x, me.x, f), lerp(t.y, me.y, f)); cc.stroke(); }); await k.wait(0.5); warm(me, ACC.ken, 8); onParty(c, 0, 'heal'); }
  });
  def('three_heads', 'koromaru', 'slash', 'Three Heads: one bite for each of Cerberus\'s heads, jaws of flame snapping shut from three sides in turn; a red eye opens on the last (Fear).', async c => {
    const t = c.T[0]; await wind(c, 'koromaru', { dur: 0.45, pose: 'attack' });
    const angs = [-0.5, 0.4, 0];
    for (let j = 0; j < 3; j++) { fx(0.34, (cc, u, tt) => { const op = u < 0.55 ? 1 - E.in(u / 0.55) * 0.2 : 1 - E.in(c01((u - 0.55) / 0.2)); jaw(cc, t.x, t.y + (j - 1) * 16, t.w * 0.34, op, angs[j], out(u, 0.8)); k.flame(cc, t.x - t.w * 0.45, t.y + (j - 1) * 16 + 12, 30, 9, tt + j, k.PAL.fire, out(u, 0.6) * 0.7); }); await k.wait(0.22); k.burst(t.x, t.y, 6, { color: [k.PAL.fire.mid, RED], min: 80, max: 260 }); land(c, 0, { small: j < 2, stop: j < 2 ? 30 : 70, punch: j === 2 ? 0.6 : 0, patch: j === 2 ? 'scorch' : null }, j === 2); await k.wait(0.12); }
  });
  def('haymaker', 'shinjiro', 'strike', 'Haymaker: a long, heavy wind-up, the axe swings round in one huge arc, the floor cracks wide under the Shadow and everything shakes (harder the more hurt he is).', async c => {
    const t = c.T[0]; await wind(c, 'shinjiro', { dur: 0.75, pose: 'attack', s: 1.8 });
    await new Promise(res => fx(0.32, (cc, u) => { const an = lerp(-2.8, 0.3, E.in(u)); axe(cc, t.x - t.w * 0.55, t.fy, t.h * 0.42, an, 1); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.6; cc.strokeStyle = BONE; cc.lineWidth = 10; cc.beginPath(); cc.arc(t.x - t.w * 0.55, t.fy, t.h * 0.75, -2.8 - Math.PI / 2 + 1.2, an - Math.PI / 2 + 0.6); cc.stroke(); cc.restore(); }, { end: res }));
    fx(1.6, (cc, u) => { k.cracks(cc, t.x, t.fy, t.w * 1.1 * E.out(c01(u * 4)), 9, out(u, 0.7), '#cdbfb6'); }, { layer: 'back' });
    k.burst(t.x, t.fy, 18, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#2a0509'], ang: -Math.PI / 2, spread: 2.2, min: 100, max: 360, ay: 520, s0: 2, s1: 6 });
    land(c, 0, { stop: 120, punch: 1.2, shake: 1.2, flash: 0.2, flashCol: BONE, grade: 'phys', gradeK: 0.9, gradeDur: 0.6 });
  });

  /* ── A third signature for everyone (Dec 28 2026; equinox/battle/fighters.js "A third signature for everyone") ──
     Twenty more: one each for Haechan, Jungwon, Minji and Jihoon, two each for the eight S.E.E.S. members. Code only until
     Kat's sheets come (EQUINOX-ART-TODO "Signature effect art, round 3": add each sig-<who>-<skill> to SHEETS when it's cut). */
  const club = (cc, px, py, an, L, a) => { // the goblin club from its handle: dark wood, bone studs
    cc.save(); cc.translate(px, py); cc.rotate(an); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a;
    cc.fillStyle = '#3a2a26'; cc.beginPath(); cc.moveTo(0, -L * 0.05); cc.lineTo(L, -L * 0.17); cc.lineTo(L, L * 0.17); cc.lineTo(0, L * 0.05); cc.closePath(); cc.fill(); cc.strokeStyle = INK; cc.lineWidth = 1.4; cc.stroke();
    cc.fillStyle = BONE; for (let i = 0; i < 4; i++) { const x = L * (0.5 + i * 0.12); [-1, 1].forEach(sd => { cc.beginPath(); cc.moveTo(x, sd * L * 0.15); cc.lineTo(x + L * 0.04, sd * L * 0.26); cc.lineTo(x + L * 0.08, sd * L * 0.15); cc.fill(); }); }
    cc.restore();
  };
  def('dark_of_moon', 'haechan', 'slash', 'Dark of the Moon: a black disc slides across the moon over the Shadow until there is none; two cuts land in that dark, seen only as thin lines, and the moon comes back as a sliver.', async c => {
    const t = c.T[0]; await wind(c, 'haechan', { dur: 0.45, pose: 'attack', dim: true });
    const mx = t.x, my = t.y - t.h * 0.8, R = 24;
    fx(1.5, (cc, u) => { const a = bell(c01(u * 1.05)), cov = E.inOut(c01(u / 0.28)) * (1 - E.inOut(c01((u - 0.74) / 0.26)) * 0.7);
      k.radial(cc, mx, my, R * 2.6, BONE, a * 0.22 * (1 - cov));
      cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.beginPath(); cc.arc(mx, my, R, 0, TAU); cc.fillStyle = BONE; cc.fill(); cc.strokeStyle = RED; cc.lineWidth = 1.5; cc.stroke();
      cc.clip(); cc.fillStyle = INK; cc.beginPath(); cc.arc(mx + R * 2.1 * (1 - cov), my, R * 1.04, 0, TAU); cc.fill(); cc.restore(); });
    k.grade('dark', 1.3, 0.8); await k.wait(0.42);
    for (let j = 0; j < 2; j++) {
      const an = j ? -0.6 : 0.5, dx = Math.cos(an), dy = Math.sin(an), sx = t.x - dx * t.w * 0.62, sy = t.y - dy * t.w * 0.62;
      fx(0.5, (cc, u) => { const L = t.w * 1.25 * E.out(c01(u * 4)); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.35); cc.lineCap = 'round'; cc.strokeStyle = INK; cc.lineWidth = 8; cc.beginPath(); cc.moveTo(sx, sy); cc.lineTo(sx + dx * L, sy + dy * L); cc.stroke(); cc.strokeStyle = j ? BONE : RED; cc.lineWidth = 1.8; cc.stroke(); cc.restore(); });
      await k.wait(0.08); k.burst(t.x, t.y, 6, { shape: 'streak', color: [BONE, RED], ang: an, spread: 0.5, min: 160, max: 380, ay: 0 });
      land(c, 0, { small: !j, stop: j ? 75 : 35, punch: j ? 0.6 : 0, patch: j ? 'ink' : null }, j === 1);
      if (!j) await k.wait(0.2);
    }
  });
  def('north_wall', 'jungwon', 'pierce', 'North Wall: a wall of dark hexagon tiles builds itself behind the Shadow, the guardian painted on the north wall of a tomb; one exact thrust pins it there, the tiles crack white round the point (attack down).', async c => {
    const t = c.T[0], P = ACC.jungwon; await wind(c, 'jungwon', { dur: 0.45, pose: 'attack' });
    const r = Math.max(12, t.w * 0.17), wx = t.x + t.w * 0.28, cells = [];
    for (let row = -2; row <= 2; row++) for (let col = -1; col <= 1; col++) cells.push([col * r * 1.75 + (row % 2 ? r * 0.87 : 0), row * r * 1.5, rnd(0, 0.3)]);
    fx(1.5, (cc, u) => { const a = out(u, 0.78), hit = c01((u - 0.4) / 0.12);
      cells.forEach(([dx, dy, d]) => { const f = E.back(c01((u - d * 0.6) * 5)); if (f <= 0.02) return;
        cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * 0.82; cc.fillStyle = 'rgba(10,3,4,.78)'; hexPath(cc, wx + dx, t.y + dy, r * f); cc.fill();
        cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * (0.45 + 0.55 * hit * c01(1 - Math.hypot(dx, dy) / (r * 5))); cc.strokeStyle = rgba(P.mid, 0.9); cc.lineWidth = 1.4; cc.stroke(); });
      if (hit > 0) k.cracks(cc, wx, t.y, t.w * 0.7 * E.out(hit), 7, a); }, { layer: 'back' });
    await k.wait(0.42);
    const x0 = t.x - t.w * 1.3;
    await new Promise(res => fx(0.14, (cc, u) => { const x = lerp(x0, wx, E.in(u)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.strokeStyle = rgba(P.deep, 0.6); cc.lineWidth = 7; cc.beginPath(); cc.moveTo(x0, t.y + 6); cc.lineTo(x, t.y); cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.stroke(); cc.restore(); k.radial(cc, x, t.y, 12, '#ffffff', 1, 'lighter', true); }, { end: res }));
    fx(0.9, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.5); cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(x0, t.y + 6); cc.lineTo(wx, t.y); cc.stroke(); cc.fillStyle = RED; cc.beginPath(); cc.arc(wx, t.y, 3.5, 0, TAU); cc.fill(); });
    k.burst(wx, t.y, 10, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 120, max: 340, s0: 3, s1: 6 });
    land(c, 0, { stop: 80, punch: 0.6, patch: 'frost', grade: 'phys', gradeK: 0.6, gradeDur: 0.5 });
    chev(t, RED, 0.9, -1);
  });
  def('fill_light', 'minji', 'heal', 'Fill Light: a softbox swings in over each of the party and switches on, a square of warm light with its barn doors open; the shadows on them lift off like smoke, and a shutter clicks (heals a little, cures every ailment).', async c => {
    const P = ACC.minji; await wind(c, 'minji', { dur: 0.5, pose: 'support' });
    await k.each(c, 0.15, i => { const tg = c.T[i], lx = tg.x - tg.w * 0.55, ly = tg.y - tg.h * 0.85, w = Math.max(26, tg.w * 0.42);
      fx(1.2, (cc, u) => { const on = u > 0.12, a = out(u, 0.75), op = E.back(c01(u * 3));
        if (on) { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * (calm() ? 0.25 : 0.4); const g = cc.createLinearGradient(lx, ly, tg.x + tg.w * 0.3, tg.fy); g.addColorStop(0, 'rgba(255,246,234,.7)'); g.addColorStop(1, 'rgba(255,246,234,0)'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(lx - 6, ly + 8); cc.lineTo(lx + 14, ly - 6); cc.lineTo(tg.x + tg.w * 0.55, tg.fy); cc.lineTo(tg.x - tg.w * 0.45, tg.fy); cc.closePath(); cc.fill(); cc.restore(); }
        cc.save(); cc.translate(lx, ly); cc.rotate(-0.5); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a;
        cc.fillStyle = INK; cc.fillRect(-w / 2 - 3, -w * 0.36 - 3, w + 6, w * 0.72 + 6); cc.fillStyle = on ? '#fff6ea' : '#3a2a26'; cc.fillRect(-w / 2, -w * 0.36, w, w * 0.72); cc.strokeStyle = RED; cc.lineWidth = 1.6; cc.strokeRect(-w / 2, -w * 0.36, w, w * 0.72);
        cc.fillStyle = INK; [-1, 1].forEach(sx => { cc.beginPath(); cc.moveTo(sx * w / 2, -w * 0.36); cc.lineTo(sx * (w / 2 + w * 0.3 * op), -w * 0.5); cc.lineTo(sx * (w / 2 + w * 0.3 * op), w * 0.5); cc.lineTo(sx * w / 2, w * 0.36); cc.closePath(); cc.fill(); });
        cc.restore(); });
      for (let j = 0; j < k.pn(7); j++) k.emit({ shape: 'soft', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.3, tg.w * 0.3), y: tg.y + rnd(-tg.h * 0.25, tg.h * 0.3), vx: rnd(40, 110), vy: rnd(-90, -30), ay: 0, drag: 0.8, life: 0.9, size: rnd(5, 9), size1: 12, color: 'rgba(10,3,4,.5)', delay: 0.18 });
      warm(tg, P, 8); k.impact(c, i, { sparks: false, grade: i === 0 ? 'heal' : null, gradeK: 0.4 });
    });
    await k.wait(0.25); k.flash('#ffffff', 0.18, 0.1);
  });
  def('gold_come_out', 'jihoon', 'buff', 'Gold, Come Out!: the old goblin chant. Jihoon knocks the club on the floor twice (TTUK, TTAK!) and old coins jump out of the floor under each of the party, spinning up and raining back (attack up, everyone\'s Theurgy gauge up a little).', async c => {
    const P = ACC.jihoon; await wind(c, 'jihoon', { dur: 0.45, pose: 'support' });
    const L = Math.max(60, Math.abs(c.foot.y - c.from.y) * 0.95), hx = c.from.x + Math.cos(1.15) * L, hy = c.from.y + Math.sin(1.15) * L;
    for (let j = 0; j < 2; j++) {
      fx(0.3, (cc, u) => club(cc, c.from.x, c.from.y, lerp(-0.7, 1.15, E.in(c01(u / 0.5))) - E.out(c01((u - 0.5) / 0.5)) * 0.35, L, 1));
      await k.wait(0.15);
      k.ring({ x: hx, y: hy }, { r0: 6, r1: 70 + j * 30, col: j ? GOLD : BONE, dur: 0.35, flat: true, layer: 'back', w: 4 });
      fx(0.5, (cc, u) => txt(cc, j ? 'TTAK!' : 'TTUK', hx + 26 + j * 14, hy - 34 - j * 18 - u * 14, 24 + j * 6, j ? GOLD : BONE, bell(c01(u * 1.3)), RED));
      k.shake(0.25 + j * 0.2); await k.wait(0.17);
    }
    await k.each(c, 0.13, i => { const tg = c.T[i], coins = Array.from({ length: k.pn(9) }, () => [rnd(-1, 1), rnd(0.7, 1.25), rnd(0, TAU), rnd(8, 14), rnd(0, 0.18)]);
      fx(1.25, (cc, u, tt) => { const a = out(u, 0.8); k.radial(cc, tg.x, tg.fy, tg.w * 0.5, GOLD, bell(c01(u * 1.6)) * 0.45); coins.forEach(([dx, hgt, ph, sp, d]) => { const f = c01((u - d) / 0.8); if (f <= 0) return; coin(cc, tg.x + dx * tg.w * 0.42 * f, tg.fy - Math.sin(f * Math.PI) * tg.h * 1.05 * hgt, Math.max(5, tg.w * 0.07), ph + tt * sp, a * c01(f * 6)); }); });
      k.burst(tg.x, tg.fy, 8, { color: [GOLD, '#fff1c8', P.mid], ang: -Math.PI / 2, spread: 1.2, min: 160, max: 420, ay: 500 });
      chev(tg, RED); k.impact(c, i, { sparks: false, grade: i === 0 ? 'buff' : null, gradeK: 0.5 });
    });
  });
  def('bolt_cross', 'akihiko', 'strike', 'Bolt Cross: a jab that only measures the distance, then the straight right goes through with the current still in the glove; red lightning runs ahead of it and crosses itself on the hit (a foe weak to Electricity takes it as a weakness).', async c => {
    const t = c.T[0], x0 = t.x - t.w * 1.25; await wind(c, 'akihiko', { dur: 0.4, pose: 'attack' });
    fx(0.2, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = BONE; cc.lineWidth = 1.6; for (let i = 0; i < 5; i++) { const y = t.y - 22 + (i - 2) * 6; cc.beginPath(); cc.moveTo(x0 + u * t.w * 0.3, y); cc.lineTo(t.x - t.w * 0.45, y); cc.stroke(); } });
    k.ring({ x: t.x - t.w * 0.35, y: t.y - 22 }, { r0: 4, r1: t.w * 0.25, col: BONE, dur: 0.22, w: 3 }); await k.wait(0.22);
    const pts = k.jag(x0, t.y + 4, t.x, t.y, 16, 5);
    await new Promise(res => fx(0.16, (cc, u) => { const f = E.in(u), x = lerp(x0, t.x, f); k.bolt(cc, pts, k.PAL.elec, 0.9, 1.2, f); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.7; cc.strokeStyle = BONE; cc.lineWidth = 12; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(lerp(x0, x, 0.55), t.y + 2); cc.lineTo(x, t.y); cc.stroke(); cc.restore(); k.radial(cc, x, t.y, 18, '#ff5a5f', 0.9, 'lighter', true); }, { end: res }));
    fx(0.5, (cc, u) => { const L = t.w * 0.75 * E.out(c01(u * 4)); cc.save(); cc.translate(t.x, t.y); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.3); cc.lineCap = 'round'; [0.55, -0.55].forEach(an => { cc.beginPath(); cc.moveTo(-Math.cos(an) * L, -Math.sin(an) * L); cc.lineTo(Math.cos(an) * L, Math.sin(an) * L); cc.strokeStyle = '#ff5a5f'; cc.lineWidth = 7; cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2.4; cc.stroke(); }); cc.restore(); });
    for (let i = 0; i < 4; i++) { const an = rnd(0, TAU), p2 = k.jag(t.x, t.y, t.x + Math.cos(an) * t.w * 0.7, t.y + Math.sin(an) * t.h * 0.4, 14, 3); fx(0.3, (cc, u) => k.bolt(cc, p2, k.PAL.elec, 1 - u, 0.7)); }
    k.ring(t, { r0: 8, r1: t.w * 0.7, col: BONE, dur: 0.3, w: 5 });
    land(c, 0, { stop: 85, punch: 0.8, shake: 0.5, flash: 0.2, flashCol: '#ff5a5f', patch: 'static', patchDur: 1.6, grade: 'elec', gradeK: 0.5, gradeDur: 0.5 });
  });
  def('shadowboxing', 'akihiko', 'buff', 'Shadowboxing: the bell goes and he throws three at nobody, a left, a right, a left, each a ring in the air in front of him; then the current winds up round him from the floor (his next physical hit is doubled, agility up).', async c => {
    const me = c.T[0], P = ACC.akihiko; await wind(c, 'akihiko', { dur: 0.4, pose: 'support' });
    const by = me.y - me.h * 0.72;
    fx(0.7, (cc, u, tt) => { bellShape(cc, me.x, by, 13, Math.sin(tt * 30) * 0.35 * (1 - u), out(u, 0.7), BONE); const ph = c01(u * 1.5); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = (1 - ph) * 0.8; cc.strokeStyle = BONE; cc.lineWidth = 1.6; cc.beginPath(); cc.arc(me.x, by, 14 + ph * 34, 0, TAU); cc.stroke(); });
    await k.wait(0.2);
    for (let j = 0; j < 3; j++) { const side = j % 2 ? 1 : -1, px = me.x + me.w * 0.62, py = me.y - me.h * 0.18 + side * 14, col = j === 2 ? '#ff5a5f' : BONE;
      fx(0.22, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = col; cc.lineWidth = 1.6; for (let i = 0; i < 5; i++) { const y = py + (i - 2) * 6; cc.beginPath(); cc.moveTo(me.x + me.w * 0.2, y); cc.lineTo(px - 6 + u * 14, y); cc.stroke(); } });
      k.ring({ x: px, y: py }, { r0: 4, r1: 26 + j * 6, col, dur: 0.24, w: 3 }); k.burst(px, py, 4, { color: [BONE, P.mid], ang: 0, spread: 1.2, min: 80, max: 220 });
      await k.wait(0.14);
    }
    fx(1.0, (cc, u, tt) => { const up = E.out(c01(u * 1.6)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.7); cc.lineWidth = 2.2; for (let s = 0; s < 2; s++) { cc.strokeStyle = s ? '#ffffff' : '#ff5a5f'; cc.beginPath(); for (let i = 0; i <= 40 * up; i++) { const f = i / 40, an = f * TAU * 2.5 + tt * 10 + s * Math.PI; cc.lineTo(me.x + Math.cos(an) * me.w * 0.42, me.fy - f * me.h * 0.95 + Math.sin(an) * me.w * 0.1); } cc.stroke(); } cc.restore(); });
    k.ring({ x: me.x, y: me.fy }, { r0: me.w * 0.3, r1: me.w * 1.1, col: RED, dur: 0.6, flat: true, layer: 'back', w: 4 });
    chev(me, RED); k.impact(c, 0, { sparks: false, grade: 'buff', gradeK: 0.5 });
  });
  def('headwind', 'yukari', 'wind', 'Headwind: the wind turns and blows straight into the row\'s faces: long pink-white streaks pour across from her side with three loose arrows riding them, and each Shadow is shoved back in turn (Distress).', async c => {
    const P = ACC.yukari; await wind(c, 'yukari', { dur: 0.5 }); k.grade('wind', 1.9, 0.85);
    const x0 = c.row.x0 - 60, x1 = c.row.x1 + 80, top = c.row.top, fy = c.row.fy;
    const lines = Array.from({ length: k.pn(22) }, () => [rnd(0, 1), rnd(top - 10, fy), rnd(60, 160), rnd(0.6, 1.4)]);
    fx(1.5, (cc, u, tt) => { const a = bell(c01(u * 1.05)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; lines.forEach(([ph, y, L, sp], i) => { const f = (ph + tt * 1.6 * sp) % 1, x = lerp(x0, x1, f); cc.globalAlpha = a * 0.7 * Math.sin(f * Math.PI); cc.strokeStyle = i % 3 ? rgba(P.mid, 0.9) : '#ffffff'; cc.lineWidth = i % 3 ? 1.2 : 2; cc.beginPath(); cc.moveTo(x - L, y + Math.sin(tt * 5 + i) * 3); cc.lineTo(x, y); cc.stroke(); }); cc.restore(); });
    for (let j = 0; j < 3; j++) fly({ x: c.from.x, y: c.from.y - 20 + j * 18 }, { x: x1, y: lerp(top + 20, fy - 20, j / 2) }, 0.5, (cc, x, y, u, tt, an) => { cc.save(); cc.translate(x, y); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-30, 0); cc.lineTo(6, 0); cc.stroke(); cc.strokeStyle = rgba(P.mid, 0.9); cc.beginPath(); cc.moveTo(-30, 0); cc.lineTo(-38, -5); cc.moveTo(-30, 0); cc.lineTo(-38, 5); cc.stroke(); cc.restore(); }, { arc: -0.05, delay: 0.15 + j * 0.12 });
    await k.wait(0.45);
    await k.each(c, 0.14, i => { const tg = c.T[i]; fx(0.6, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.mid, 0.85 * (1 - u)); cc.lineWidth = 2; for (let r = 0; r < 3; r++) { cc.beginPath(); cc.arc(tg.x + tg.w * (0.1 + u * 0.35), tg.y + (r - 1) * tg.h * 0.22, tg.w * (0.3 + r * 0.06), -1.1, 1.1); cc.stroke(); } }); k.burst(tg.x, tg.y, 6, { shape: 'streak', color: [P.mid, '#ffffff'], ang: 0, spread: 0.7, min: 220, max: 520, ay: 0 }); land(c, i, { heavy: true, stop: 40 }); });
    k.punch(c.mid, 0.5);
  });
  def('windbreak', 'yukari', 'heal', 'Windbreak: Yukari puts her back to the wind. A curved wall of air stands up in front of the party and the gale breaks on it and slides round; behind it the air goes still and soft petals settle on everyone (heals, defense up).', async c => {
    const P = ACC.yukari, pb = c.T; await wind(c, 'yukari', { dur: 0.5, pose: 'support' });
    const xs = pb.map(b => b.x), top = Math.min(...pb.map(b => b.y - b.h * 0.6)), fy = Math.max(...pb.map(b => b.fy)), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (top + fy) / 2;
    const R = Math.max(120, (Math.max(...xs) - Math.min(...xs)) / 2 + 90, (fy - top) * 0.75), lines = Array.from({ length: k.pn(18) }, () => [rnd(0, 1), rnd(-1, 1), rnd(0.7, 1.3)]);
    fx(1.7, (cc, u, tt) => { const a = bell(c01(u * 1.05)), up = E.out(c01(u * 2.5));
      cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round';
      for (let r = 0; r < 3; r++) { cc.globalAlpha = a * (0.75 - r * 0.2); cc.strokeStyle = r ? rgba(P.mid, 0.9) : '#ffffff'; cc.lineWidth = 3 - r * 0.8; cc.beginPath(); cc.arc(cx, cy, R + r * 9, -1.05 * up, 1.05 * up); cc.stroke(); }
      lines.forEach(([ph, v, sp], i) => { const f = (ph + tt * 1.4 * sp) % 1, ex = cx + Math.cos(v) * (R + 30), ey = cy + Math.sin(v) * (R + 30), x = ex + (1 - f) * 220, sd = v < 0 ? -1 : 1; cc.globalAlpha = a * 0.6 * Math.sin(f * Math.PI); cc.strokeStyle = i % 3 ? rgba(P.mid, 0.8) : '#ffffff'; cc.lineWidth = 1.3; cc.beginPath(); cc.moveTo(x + 70, ey); cc.lineTo(x, ey); cc.stroke(); if (f > 0.8) { cc.beginPath(); cc.arc(cx, cy, R + 30, v, v + sd * 0.45 * (f - 0.8) / 0.2, sd < 0); cc.stroke(); } });
      cc.restore(); }, { layer: 'back' });
    await k.wait(0.6);
    await k.each(c, 0.12, i => { const tg = c.T[i]; for (let j = 0; j < k.pn(7); j++) k.emit({ shape: 'petal', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.4, tg.w * 0.4), y: tg.y - tg.h * 0.65, vx: rnd(-8, 8), vy: rnd(30, 70), ay: 0, drag: 0.3, life: 1.2, size: 4, size1: 3, color: pick([P.mid, '#ffffff', BONE]), rot: rnd(0, TAU), vr: rnd(-2, 2), fadeIn: 0.1 }); warm(tg, P, 8); chev(tg, RED); k.impact(c, i, { sparks: false, grade: i === 0 ? 'heal' : null, gradeK: 0.45 }); });
  });
  def('bases_loaded', 'junpei', 'slash', 'Bases Loaded: a base lights up on the floor under every Shadow with the base lines chalked between them, and Junpei takes one huge level swing: the blade goes through base after base on a trail of fire (stronger for every foe on the field).', async c => {
    const P = k.PAL.fire, n = c.T.length; await wind(c, 'junpei', { dur: 0.55, pose: 'attack' }); k.grade('phys', 1.6, 0.8);
    c.T.forEach((tg, i) => fx(1.5, (cc, u) => { const s = Math.max(12, tg.w * 0.2) * E.back(c01(u * 5 - i * 0.5)); if (s <= 0.5) return; cc.save(); cc.translate(tg.x, tg.fy); cc.scale(1, 0.36); cc.rotate(Math.PI / 4); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.8); cc.fillStyle = BONE; cc.fillRect(-s, -s, s * 2, s * 2); cc.strokeStyle = RED; cc.lineWidth = 3; cc.strokeRect(-s, -s, s * 2, s * 2); cc.restore(); }, { layer: 'back' }));
    fx(1.5, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.8) * 0.6 * c01(u * 5); cc.strokeStyle = BONE; cc.lineWidth = 1.6; cc.setLineDash([8, 6]); cc.beginPath(); cc.moveTo(c.foot.x, c.foot.y); c.T.forEach(tg => cc.lineTo(tg.x, tg.fy)); cc.stroke(); cc.restore(); }, { layer: 'back' });
    await k.wait(0.4);
    const x0 = c.row.x0 - 40, x1 = c.row.x1 + 60, y = c.mid.y, hit = new Set();
    await new Promise(res => fx(0.34, (cc, u, tt) => { const f = E.inOut(u), x = lerp(x0, x1, f), by = y - Math.sin(f * Math.PI) * 26;
      cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; const g = cc.createLinearGradient(x - 260, 0, x, 0); g.addColorStop(0, 'rgba(255,138,61,0)'); g.addColorStop(0.7, 'rgba(255,138,61,.7)'); g.addColorStop(1, '#ffffff'); cc.strokeStyle = g; cc.lineWidth = 16; cc.beginPath(); cc.moveTo(Math.max(x0, x - 260), y + 8); cc.quadraticCurveTo(x - 110, by - 10, x, by); cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 3; cc.stroke(); cc.restore();
      for (let i = 0; i < 4; i++) k.flame(cc, x - 30 - i * 34, by + 14, 34 - i * 6, 9, tt + i, P, 0.8 - i * 0.15);
      c.T.forEach((tg, i) => { if (!hit.has(i) && x >= tg.x) { hit.add(i); k.burst(tg.x, tg.y, 8, { color: [P.mid, BONE, RED], ang: -0.3, spread: 1.6, min: 140, max: 420 }); land(c, i, { heavy: true, stop: 45, patch: 'scorch', patchDur: 2 }); } }); }, { end: res }));
    c.T.forEach((tg, i) => { if (!hit.has(i)) land(c, i, { heavy: true, stop: 30 }); });
    k.punch(c.mid, 0.4 + 0.12 * n); k.shake(0.4 + 0.1 * n);
  });
  def('hey_batter', 'junpei', 'buff', 'Hey, Batter!: he will not shut up. HEY! BATTER! BATTER! comes out of him in three shouts toward the Shadows, each bigger than the last, dust kicks up at his feet and a red ring closes on him (he draws every single hit for 3 turns, defense up).', async c => {
    const me = c.T[0], P = ACC.junpei; await wind(c, 'junpei', { dur: 0.45, pose: 'support' });
    const words = ['HEY!', 'BATTER!', 'BATTER!'];
    for (let j = 0; j < 3; j++) { const wx = me.x + me.w * (0.7 + j * 0.55), wy = me.y - me.h * (0.5 - j * 0.12) + (j % 2 ? 10 : -6);
      fx(0.8, (cc, u) => { const s = (22 + j * 7) * E.back(c01(u * 5)); if (s > 1) txt(cc, words[j], wx + u * 26, wy - u * 8, s, j === 2 ? P.mid : BONE, out(u, 0.6), RED); });
      fx(0.4, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = (1 - u) * 0.8; cc.strokeStyle = BONE; cc.lineWidth = 2; for (let r = 0; r < 3; r++) { cc.beginPath(); cc.arc(me.x + me.w * 0.3, me.y - me.h * 0.3, 22 + r * 14 + u * 40, -0.6, 0.6); cc.stroke(); } });
      k.shake(0.15 + j * 0.1); await k.wait(0.2);
    }
    k.burst(me.x, me.fy, 10, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', P.mid], ang: -Math.PI / 2, spread: 2.4, min: 80, max: 240, ay: 420 });
    k.ring({ x: me.x, y: me.fy }, { r0: me.w * 1.3, r1: me.w * 0.5, col: RED, dur: 0.6, flat: true, layer: 'back', w: 4 });
    chev(me, RED); k.impact(c, 0, { sparks: false, grade: 'buff', gradeK: 0.5 }); onParty(c, 0, 'aggro');
  });
  def('winter_rose', 'mitsuru', 'ice', 'Winter Rose: a stem of frost climbs out of the floor under the Shadow and a rose of ice opens at its heart, ring after ring of petals round a red centre; it is hard to look away from, and then it shatters (Charm).', async c => {
    const t = c.T[0], P = k.PAL.ice, R = t.w * 0.42; await wind(c, 'mitsuru', { dur: 0.5 });
    await new Promise(res => fx(0.4, (cc, u) => { const f = E.out(u); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.strokeStyle = rgba(P.mid, 0.9); cc.lineWidth = 3; cc.beginPath(); for (let i = 0; i <= 20 * f; i++) { const g = i / 20; cc.lineTo(t.x + Math.sin(g * 5) * 10, t.fy - g * (t.fy - t.y)); } cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 1; cc.stroke(); cc.restore(); }, { end: res }));
    fx(1.15, (cc, u, tt) => { const a = out(u, 0.62); k.radial(cc, t.x, t.y, t.w * 0.6, '#dfe7ea', bell(u) * 0.3);
      for (let ring = 2; ring >= 0; ring--) { const o = E.back(c01(u * 2.6 - ring * 0.35)), n = 5 + ring; if (o <= 0.02) continue;
        for (let i = 0; i < n; i++) { cc.save(); cc.translate(t.x, t.y); cc.rotate(i / n * TAU + ring * 0.5 + tt * 0.25); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * (0.55 + ring * 0.12); cc.fillStyle = ring === 0 ? 'rgba(255,255,255,.85)' : i % 2 ? 'rgba(223,231,234,.6)' : 'rgba(142,164,173,.55)'; cc.beginPath(); cc.ellipse(R * (0.2 + ring * 0.24) * o, 0, R * 0.26 * o, R * 0.14 * o, 0, 0, TAU); cc.fill(); cc.strokeStyle = 'rgba(255,255,255,.7)'; cc.lineWidth = 0.8; cc.stroke(); cc.restore(); } }
      cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = RED; cc.beginPath(); cc.arc(t.x, t.y, 3.5, 0, TAU); cc.fill(); });
    await k.wait(0.7);
    k.burst(t.x, t.y, 14, { shape: 'petal', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 120, max: 340, s0: 3, s1: 6, ay: 120 });
    land(c, 0, { stop: 75, punch: 0.5, patch: 'frost', grade: 'ice', gradeK: 0.6 });
  });
  def('balestra', 'mitsuru', 'buff', 'Balestra: the short hop before the lunge. A fencing strip draws itself under her feet, two quick footfalls ring on it, the point of the blade comes up with a cold star on it and frost runs on down the line (her next magic skill is doubled, agility up).', async c => {
    const me = c.T[0], P = ACC.mitsuru; await wind(c, 'mitsuru', { dur: 0.45, pose: 'support' });
    const x0 = me.x - me.w * 0.9, x1 = me.x + me.w * 1.5, px = me.x + me.w * 0.75, py = me.y - me.h * 0.42;
    fx(1.5, (cc, u) => { const xe = lerp(x0, x1, E.out(c01(u * 3))); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.78); cc.strokeStyle = BONE; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x0, me.fy); cc.lineTo(xe, me.fy); cc.stroke(); cc.lineWidth = 1.4; for (let i = 0; i <= 5; i++) { const x = lerp(x0, x1, i / 5); if (x > xe) break; cc.strokeStyle = i === 2 ? RED : BONE; cc.beginPath(); cc.moveTo(x, me.fy - 7); cc.lineTo(x, me.fy + 7); cc.stroke(); } cc.restore(); }, { layer: 'back' });
    await k.wait(0.3);
    for (let j = 0; j < 2; j++) { const sx = me.x + me.w * (0.1 + j * 0.45); k.ring({ x: sx, y: me.fy }, { r0: 4, r1: 30 + j * 16, col: j ? '#ffffff' : P.mid, dur: 0.3, flat: true, layer: 'back', w: 3 }); k.burst(sx, me.fy, 5, { shape: 'flake', color: ['#ffffff', '#dfe7ea'], ang: -Math.PI / 2, spread: 1.8, min: 60, max: 200, ay: 200, s0: 3, s1: 5 }); await k.wait(0.13); }
    fx(1.0, (cc, u, tt) => { const a = out(u, 0.7), up = E.back(c01(u * 2.4)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.8; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(me.x + me.w * 0.15, me.y); cc.lineTo(lerp(me.x + me.w * 0.15, px, up), lerp(me.y, py, up)); cc.stroke(); cc.restore(); star4(cc, px, py, 16 * up * (0.8 + 0.2 * Math.sin(tt * 14)), '#ffffff', a); k.radial(cc, px, py, 26, '#dfe7ea', a * 0.5); });
    fx(0.9, (cc, u) => { const f = E.out(u); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.6) * 0.8; cc.strokeStyle = '#dfe7ea'; cc.lineWidth = 1.2; for (let i = 0; i < 9; i++) { const x = lerp(me.x, x1, i / 8 * f); cc.beginPath(); cc.moveTo(x, me.fy); cc.lineTo(x + 6, me.fy - 9 - (i % 3) * 4); cc.stroke(); } cc.restore(); }, { layer: 'back', delay: 0.2 });
    await k.wait(0.3); chev(me, RED); k.impact(c, 0, { sparks: false, grade: 'ice', gradeK: 0.4 });
  });
  def('target_lock', 'aigis', 'pierce', 'Target Lock: a reticle finds the Shadow and tightens on it in three clicks, crosshairs through it, LOCK; then one round crosses the field as a single straight line and a brass casing spins away (never misses, ignores Resist).', async c => {
    const t = c.T[0], P = ACC.aigis; await wind(c, 'aigis', { dur: 0.45, pose: 'attack' });
    await new Promise(res => fx(0.62, (cc, u, tt) => { const step = Math.min(2, Math.floor(u * 3.2)), r = t.w * [0.62, 0.44, 0.3][step], x = t.x + [26, -14, 0][step], y = t.y + [-18, 10, 0][step]; reticle(cc, x, y, r, tt, step / 2, 1); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.7; cc.strokeStyle = RED; cc.lineWidth = 1; cc.beginPath(); cc.moveTo(x - t.w, y); cc.lineTo(x + t.w, y); cc.moveTo(x, y - t.h * 0.7); cc.lineTo(x, y + t.h * 0.7); cc.stroke(); cc.restore(); }, { end: res }));
    fx(0.9, (cc, u, tt) => { reticle(cc, t.x, t.y, t.w * 0.3, tt, 1, out(u, 0.6)); txt(cc, 'LOCK', t.x, t.y - t.h * 0.62, 20, BONE, out(u, 0.5), RED); });
    k.ring(t, { r0: t.w * 0.9, r1: t.w * 0.3, col: RED, dur: 0.2, w: 2 }); await k.wait(0.16);
    const dx = t.x - c.from.x, dy = t.y - c.from.y, dl = Math.hypot(dx, dy) || 1, ex = t.x + dx / dl * t.w * 0.9, ey = t.y + dy / dl * t.w * 0.9;
    fx(0.45, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = 1 - E.in(u); cc.strokeStyle = rgba(P.mid, 0.8); cc.lineWidth = 9 * (1 - u) + 1; cc.beginPath(); cc.moveTo(c.from.x, c.from.y); cc.lineTo(ex, ey); cc.stroke(); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.stroke(); cc.restore(); });
    k.emit({ shape: 'ash', blend: 'source-over', x: c.from.x, y: c.from.y, vx: -90, vy: -260, ay: 700, drag: 0.4, life: 0.8, size: 5, size1: 4, color: GOLD, rot: 0, vr: 14 });
    k.burst(ex, ey, 8, { shape: 'streak', color: [BONE, P.mid], ang: Math.atan2(dy, dx), spread: 0.6, min: 240, max: 560, ay: 0 });
    k.flash('#ffffff', 0.18, 0.1); land(c, 0, { stop: 90, punch: 0.7, grade: 'phys', gradeK: 0.6, gradeDur: 0.45 });
  });
  def('strafe', 'aigis', 'pierce', 'Strafe: she walks the fire across their feet. A dotted line of hits stitches along the floor from one end of the row to the other, dust jumping at every step, and each burst kicks up onto a random Shadow (agility down on every one it hits).', async c => {
    const P = ACC.aigis, H = hitsOf(c), n = H.length; await wind(c, 'aigis', { dur: 0.4, pose: 'attack' }); k.grade('phys', 0.6 + n * 0.2, 0.7);
    const x0 = c.row.x0 - 50, x1 = c.row.x1 + 50, fy = c.row.fy + 6, dur = 0.3 + n * 0.2, order = H.slice().sort((a, b) => c.T[a].x - c.T[b].x), seen = new Set();
    fx(dur + 0.3, (cc, u) => { const f = c01(u * (dur + 0.3) / dur), xx = lerp(x0, x1, f); cc.save(); cc.globalCompositeOperation = 'lighter'; for (let x = x0; x < xx; x += 22) { const age = (xx - x) / (x1 - x0); cc.globalAlpha = c01(1 - age * 2.2) * out(u, 0.8); cc.fillStyle = age < 0.05 ? '#ffffff' : P.mid; cc.beginPath(); cc.ellipse(x, fy, 5, 2, 0, 0, TAU); cc.fill(); } cc.restore(); if (f < 1 && Math.random() < 0.7) k.burst(xx, fy, 2, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#cdbfb6'], ang: -Math.PI / 2, spread: 1.2, min: 80, max: 240, ay: 600 }); }, { layer: 'back' });
    fx(dur, (cc, u, tt) => { if (calm() || Math.sin(tt * 70) > 0) { star4(cc, c.from.x + 10, c.from.y, 16, '#ffffff', calm() ? 0.5 : 0.9); k.radial(cc, c.from.x + 10, c.from.y, 22, '#ff8a3d', 0.6); } });
    let now = 0;
    for (let j = 0; j < n; j++) { const i = order[j], tg = c.T[i], at = Math.max(now + 0.09, (tg.x - x0) / (x1 - x0) * dur), hy = tg.y + rnd(-tg.h * 0.2, tg.h * 0.2); await k.wait(at - now); now = at;
      fx(0.14, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(c.from.x, c.from.y); cc.lineTo(tg.x, hy); cc.stroke(); cc.restore(); });
      k.burst(tg.x, hy, 5, { color: [BONE, P.mid, RED], min: 120, max: 320 });
      land(c, i, { small: j < n - 1, stop: 25 }, false);
      if (!seen.has(i)) { seen.add(i); chev(tg, RED, 0.8, -1); }
    }
    await k.wait(0.15); k.shake(0.3);
  });
  def('tenderize', 'shinjiro', 'strike', 'Tenderize: the flat of the axe, the way a cook uses a mallet. Three quick, heavy pats come down on the Shadow, each leaving a grid of dents, and the last one flattens its guard (defense down).', async c => {
    const t = c.T[0]; await wind(c, 'shinjiro', { dur: 0.5, pose: 'attack' });
    for (let j = 0; j < 3; j++) { const ox = (j - 1) * t.w * 0.22, last = j === 2, w = t.w * 0.34;
      await new Promise(res => fx(0.16, (cc, u) => { const y = lerp(t.y - t.h * 0.95, t.y - t.h * 0.1, E.in(u)); cc.save(); cc.translate(t.x + ox, y); cc.globalCompositeOperation = 'source-over'; cc.fillStyle = '#3a2a26'; cc.fillRect(-4, -t.h * 0.5, 8, t.h * 0.5); const g = cc.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, '#8a7a6a'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#8a7a6a'); cc.fillStyle = g; cc.fillRect(-w, -10, w * 2, 20); cc.strokeStyle = INK; cc.lineWidth = 1.6; cc.strokeRect(-w, -10, w * 2, 20); cc.restore(); }, { end: res }));
      fx(1.1 - j * 0.2, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.6) * 0.9; cc.fillStyle = INK; for (let gx = -2; gx <= 2; gx++) for (let gy = -1; gy <= 1; gy++) { const x = t.x + ox + gx * w * 0.4, y = t.y + gy * 9; cc.beginPath(); cc.moveTo(x, y - 3.5); cc.lineTo(x + 3.5, y); cc.lineTo(x, y + 3.5); cc.lineTo(x - 3.5, y); cc.closePath(); cc.fill(); } cc.restore(); });
      k.ring({ x: t.x + ox, y: t.y }, { r0: 6, r1: t.w * (last ? 0.75 : 0.45), col: BONE, dur: 0.26, w: last ? 5 : 3 });
      k.burst(t.x + ox, t.y, last ? 12 : 5, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#cdbfb6'], min: 100, max: 320, ay: 480, s0: 2, s1: 5 });
      if (last) land(c, 0, { stop: 85, punch: 0.8, shake: 0.6, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 }); else { k.shake(0.25); k.punch(t, 0.2); await k.wait(0.1); }
    }
    chev(t, RED, 0.9, -1);
  });
  def('horsebreaker', 'shinjiro', 'strike', 'Horsebreaker: a red rope loops out and catches the Shadow low, the way you bring down a horse; he hauls it taut, and the butt of the axe drives straight down: the floor dents and the dust goes up (may knock it Down).', async c => {
    const t = c.T[0], ly = t.fy - t.h * 0.22; await wind(c, 'shinjiro', { dur: 0.55, pose: 'attack' });
    await new Promise(res => fx(0.34, (cc, u) => { const f = E.out(u), x = lerp(c.from.x, t.x, f), y = lerp(c.from.y, ly, f) - Math.sin(u * Math.PI) * 60; cord(cc, c.from.x, c.from.y, x, y, 40 * (1 - u), RED, 3, 1); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.ellipse(x, y, 20, 9, 0.3 + u * 3, 0, TAU); cc.stroke(); cc.restore(); }, { end: res }));
    fx(0.85, (cc, u, tt) => { const taut = E.in(c01(u / 0.35)), a = out(u, 0.7), rx = t.w * lerp(0.56, 0.34, taut); cord(cc, c.from.x, c.from.y, t.x - rx, ly, 26 * (1 - taut), RED, 3, a); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 3; for (let i = 0; i < 2; i++) { cc.beginPath(); cc.ellipse(t.x, t.fy - t.h * (0.18 + i * 0.09), rx, rx * 0.22, 0.06 * Math.sin(tt * 3 + i), 0, TAU); cc.stroke(); } cc.restore(); });
    await k.wait(0.36); k.punch(t, 0.3);
    await new Promise(res => fx(0.18, (cc, u) => { const y = lerp(t.y - t.h * 1.1, t.y - t.h * 0.15, E.in(u)); cc.save(); cc.lineCap = 'round'; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 0.5; cc.strokeStyle = BONE; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(t.x + 8, y - t.h * 0.5); cc.lineTo(t.x, y); cc.stroke(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 1; cc.strokeStyle = '#3a2a26'; cc.lineWidth = 9; cc.beginPath(); cc.moveTo(t.x + 14, y - t.h * 0.7); cc.lineTo(t.x, y); cc.stroke(); cc.strokeStyle = BONE; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(t.x - 9, y); cc.lineTo(t.x + 9, y); cc.stroke(); cc.restore(); }, { end: res }));
    fx(1.3, (cc, u) => k.cracks(cc, t.x, t.fy, t.w * 0.8 * E.out(c01(u * 4)), 7, out(u, 0.7), '#cdbfb6'), { layer: 'back' });
    k.ring({ x: t.x, y: t.fy }, { r0: 10, r1: t.w, col: BONE, dur: 0.4, flat: true, layer: 'back', w: 5 });
    k.burst(t.x, t.fy, 14, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#2a0509'], ang: -Math.PI / 2, spread: 2.2, min: 100, max: 340, ay: 520, s0: 2, s1: 6 });
    land(c, 0, { stop: 95, punch: 0.9, shake: 0.8, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
  });
  def('wolfsbane', 'koromaru', 'slash', 'Wolfsbane: where the three-headed dog\'s spit fell, wolfsbane grew. One bite, dark drops fall from it, and where they land three hooded flowers push up out of the floor round the Shadow (Poison).', async c => {
    const t = c.T[0]; await wind(c, 'koromaru', { dur: 0.45, pose: 'attack' });
    fx(0.42, (cc, u) => { const op = u < 0.5 ? 1 - E.in(u / 0.5) * 0.15 : 1 - E.in(c01((u - 0.5) / 0.18)); jaw(cc, t.x, t.y, t.w * 0.4, op, -0.15, out(u, 0.85)); });
    await k.wait(0.3);
    k.burst(t.x, t.y, 10, { shape: 'drop', blend: 'source-over', color: ['#8f0b1f', '#5a0a14', '#2a0509'], min: 60, max: 240, ay: 620, s0: 2, s1: 4 });
    land(c, 0, { stop: 75, punch: 0.6, patch: 'ink', grade: 'phys', gradeK: 0.6, gradeDur: 0.45 });
    const fl = [-0.42, 0, 0.4].map((dx, j) => [t.x + dx * t.w, t.fy + (j % 2 ? 6 : 0), rnd(0.8, 1.15)]);
    fx(1.4, (cc, u, tt) => { const a = out(u, 0.75); fl.forEach(([x, y, s], j) => { const g = E.back(c01(u * 2.6 - j * 0.3)), h = t.h * 0.42 * s * g; if (g <= 0.02) return;
      cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.lineCap = 'round'; cc.strokeStyle = INK; cc.lineWidth = 4; cc.beginPath(); cc.moveTo(x, y); cc.quadraticCurveTo(x + 8, y - h * 0.5, x + Math.sin(tt * 2 + j) * 3, y - h); cc.stroke(); cc.strokeStyle = '#5a0a14'; cc.lineWidth = 2; cc.stroke();
      for (let b = 0; b < 3; b++) { const by = y - h * (0.55 + b * 0.2), bx = x + (b % 2 ? 7 : -7) * g, r = 7 * g * (1 - b * 0.15); cc.fillStyle = b % 2 ? '#8f0b1f' : RED; cc.beginPath(); cc.moveTo(bx, by - r * 1.2); cc.quadraticCurveTo(bx + r * 1.2, by - r * 0.6, bx + r * 0.8, by + r * 0.7); cc.lineTo(bx - r * 0.8, by + r * 0.7); cc.quadraticCurveTo(bx - r * 1.2, by - r * 0.6, bx, by - r * 1.2); cc.fill(); cc.strokeStyle = INK; cc.lineWidth = 1.2; cc.stroke(); }
      cc.restore(); }); }, { layer: 'back' });
  });
  def('komainu', 'koromaru', 'dark', 'Komainu: two stone guardian dogs sit up out of the dark at either end of the row, one mouth open, one shut; their eyes light, a shadow rolls from one to the other across every Shadow, and eyes open in it (Fear).', async c => {
    await wind(c, 'koromaru', { dur: 0.5 }); k.grade('dark', 2, 0.9);
    const xL = c.row.x0 - 30, xR = c.row.x1 + 30, fy = c.row.fy + 4, S0 = Math.max(46, (c.row.fy - c.row.top) * 0.42);
    const dog = (cc, x, s, dir, open, a, glow) => { // a seated guardian dog in silhouette: plinth, body, head (the mouth a wedge), ear, a curled tail
      cc.save(); cc.translate(x, fy); cc.scale(dir, 1); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.fillStyle = INK; cc.strokeStyle = RED; cc.lineWidth = 1.6; cc.lineJoin = 'round';
      cc.beginPath(); cc.rect(-s * 0.55, -s * 0.18, s * 1.1, s * 0.18); cc.fill(); cc.stroke();
      cc.beginPath(); cc.moveTo(-s * 0.42, -s * 0.18); cc.quadraticCurveTo(-s * 0.62, -s * 0.8, -s * 0.12, -s * 0.92); cc.lineTo(s * 0.2, -s * 0.8); cc.quadraticCurveTo(s * 0.34, -s * 0.5, s * 0.34, -s * 0.18); cc.closePath(); cc.fill(); cc.stroke();
      cc.beginPath(); cc.arc(s * 0.12, -s * 1.08, s * 0.3, 0.35 * open, TAU - 0.12 * open); cc.lineTo(s * 0.12, -s * 1.06); cc.closePath(); cc.fill(); cc.stroke();
      cc.beginPath(); cc.moveTo(-s * 0.1, -s * 1.3); cc.lineTo(-s * 0.02, -s * 1.52); cc.lineTo(s * 0.1, -s * 1.36); cc.closePath(); cc.fill(); cc.stroke();
      cc.beginPath(); cc.arc(-s * 0.52, -s * 0.62, s * 0.17, 0.6, TAU * 0.85); cc.stroke(); cc.restore();
      if (glow > 0) k.radial(cc, x + dir * s * 0.2, fy - s * 1.14, s * 0.2, '#ff5a5f', glow * a, 'lighter', true);
    };
    fx(2.0, (cc, u) => { const s = S0 * (0.6 + 0.4 * E.out(c01(u / 0.3))), a = out(u, 0.8) * c01(u * 6), glow = c01((u - 0.3) / 0.15); dog(cc, xL, s, 1, 1, a, glow); dog(cc, xR, s, -1, 0, a, glow); }, { layer: 'back' });
    await k.wait(0.55);
    await k.sweep(c, 'ink', 0.8, i => { const tg = c.T[i]; k.burst(tg.x, tg.y, 6, { color: ['#ff5a5f', '#8f0b1f'], min: 100, max: 300 }); land(c, i, { heavy: true, stop: 45, patch: 'ink', patchDur: 2.4 }); });
    k.punch(c.mid, 0.5); k.shake(0.5);
  });
  def('retribution', 'ken', 'pierce', 'Retribution: every blow he has taken hangs in the air round him as a red mark; they run in to the spearhead, one thrust hands them all back at once, and a scale over the Shadow tips hard (stronger the more hurt he is).', async c => {
    const t = c.T[0], P = ACC.ken; await wind(c, 'ken', { dur: 0.5, pose: 'attack' });
    const marks = Array.from({ length: k.pn(7) }, (_, i) => { const an = i / 7 * TAU + rnd(-0.3, 0.3), d = rnd(46, 84); return [Math.cos(an) * d, Math.sin(an) * d * 0.8 - 10, rnd(-0.6, 0.6), rnd(0, 0.15)]; });
    await new Promise(res => fx(0.5, (cc, u) => { marks.forEach(([dx, dy, rot, d]) => { const f = E.in(c01((u - d - 0.3) / 0.55)), s = 9 * (1 - f * 0.6); cc.save(); cc.translate(c.from.x + dx * (1 - f), c.from.y + dy * (1 - f)); cc.rotate(rot); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = c01(u * 8); cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(-s, -s); cc.lineTo(s, s); cc.strokeStyle = INK; cc.lineWidth = 5; cc.stroke(); cc.strokeStyle = RED; cc.lineWidth = 2.2; cc.stroke(); cc.restore(); }); k.radial(cc, c.from.x, c.from.y, 14 + u * 20, RED, u * 0.7, 'lighter', true); }, { end: res }));
    const an = Math.atan2(t.y - c.from.y, t.x - c.from.x), pts = [];
    await fly(c.from, t, 0.17, (cc, x, y) => { pts.push([x, y]); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.beginPath(); pts.forEach(p => cc.lineTo(p[0], p[1])); cc.strokeStyle = 'rgba(215,16,44,.6)'; cc.lineWidth = 12; cc.stroke(); cc.strokeStyle = 'rgba(246,239,233,.8)'; cc.lineWidth = 3; cc.stroke(); cc.restore(); spear(cc, x, y, an, 70, 1); }, { ease: E.in });
    fx(1.0, (cc, u) => { const a = out(u, 0.7), tilt = E.back(c01(u * 3)) * 0.42, L = Math.max(26, t.w * 0.42); spear(cc, t.x + 8, t.y, an, 70, out(u, 0.5));
      cc.save(); cc.translate(t.x, t.y - t.h * 0.72); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = BONE; cc.lineWidth = 2; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(0, -10); cc.lineTo(0, 12); cc.stroke(); cc.rotate(tilt); cc.beginPath(); cc.moveTo(-L, 0); cc.lineTo(L, 0); cc.stroke();
      [-1, 1].forEach(sd => { cc.save(); cc.translate(sd * L, 0); cc.rotate(-tilt); cc.strokeStyle = BONE; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(-8, 16); cc.moveTo(0, 0); cc.lineTo(8, 16); cc.stroke(); cc.strokeStyle = sd > 0 ? RED : BONE; cc.beginPath(); cc.arc(0, 16, 9, 0, Math.PI); cc.stroke(); cc.restore(); });
      cc.restore(); });
    k.burst(t.x, t.y, 12, { color: [BONE, RED, P.deep], min: 140, max: 400 });
    land(c, 0, { stop: 85, punch: 0.7, flash: 0.18, flashCol: RED, grade: 'phys', gradeK: 0.6, gradeDur: 0.5 });
  });
  def('turning_wheel', 'ken', 'elec', 'Turning Wheel: an eight-spoked wheel of pale light turns over the row, slow and then fast; a spark jumps off its rim onto each Shadow in turn, and then it turns back the other way and what it took drifts over the party (heals a little).', async c => {
    const P = ACC.ken; await wind(c, 'ken', { dur: 0.5 }); k.grade('elec', 2.1, 0.85);
    const cx = c.mid.x, cy = Math.max(64, c.row.top - 46), R = 44;
    fx(2.3, (cc, u) => { const a = bell(c01(u * 1.03)), rot = u < 0.62 ? 26 * u * u : 26 * 0.3844 - 5 * (u - 0.62);
      k.radial(cc, cx, cy, R * 2.4, BONE, a * 0.22);
      cc.save(); cc.translate(cx, cy); cc.rotate(rot); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = BONE; cc.lineWidth = 3; cc.beginPath(); cc.arc(0, 0, R, 0, TAU); cc.stroke(); cc.lineWidth = 1.2; cc.beginPath(); cc.arc(0, 0, R * 0.78, 0, TAU); cc.stroke();
      for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; cc.strokeStyle = i % 2 ? rgba(P.deep, 0.9) : BONE; cc.lineWidth = i % 2 ? 1.4 : 2.2; cc.beginPath(); cc.moveTo(Math.cos(an) * R * 0.18, Math.sin(an) * R * 0.18); cc.lineTo(Math.cos(an) * R, Math.sin(an) * R); cc.stroke(); cc.fillStyle = RED; cc.beginPath(); cc.arc(Math.cos(an) * R, Math.sin(an) * R, 2.6, 0, TAU); cc.fill(); }
      cc.fillStyle = BONE; cc.beginPath(); cc.arc(0, 0, R * 0.18, 0, TAU); cc.fill(); cc.restore(); });
    await k.wait(0.75);
    await k.each(c, 0.15, i => { const tg = c.T[i], an = Math.atan2(tg.y - cy, tg.x - cx), pts = k.jag(cx + Math.cos(an) * R, cy + Math.sin(an) * R, tg.x, tg.y, 26, 5); fx(0.34, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.7, 1.1, Math.min(1, u * 4))); land(c, i, { heavy: true, stop: 45, patch: 'static', patchDur: 2.2 }); });
    k.punch(c.mid, 0.5); k.shake(0.5);
    await k.wait(0.3); party(c).forEach((pb, i) => { for (let j = 0; j < k.pn(6); j++) k.emit({ x: cx, y: cy, vx: (pb.x - cx) * rnd(0.9, 1.3), vy: (pb.y - cy) * rnd(0.9, 1.3) - 30, drag: 1.1, ay: 0, life: 0.9, size: rnd(2, 3), size1: 1, color: pick([BONE, P.deep, '#ffffff']), delay: rnd(0, 0.2) }); setTimeout(() => { warm(pb, P, 6); onParty(c, i, 'heal'); }, 520 / k.spd()); });
  });

  def('spirit_bells', 'yunjin', 'heal', 'Spirit Bells: a string of shaman bells shakes out over the party, each ring a wave of gold; whatever clings to them (curse smoke) lifts off and scatters (cures every ailment).', async c => {
    await wind(c, 'yunjin', { dur: 0.5, pose: 'support' });
    await k.each(c, 0.15, i => { const tg = c.T[i]; fx(1.1, (cc, u, tt) => { for (let j = 0; j < 3; j++) bellShape(cc, tg.x + (j - 1) * 16, tg.y - tg.h * 0.62 + Math.abs(j - 1) * 6, 10, Math.sin(tt * 22 + j) * 0.5 * (1 - u), out(u, 0.75)); const ph = c01(u * 1.4); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = (1 - ph) * 0.8; cc.strokeStyle = GOLD; cc.lineWidth = 2; cc.beginPath(); cc.arc(tg.x, tg.y - tg.h * 0.55, 14 + ph * tg.w * 0.6, 0.3, Math.PI - 0.3); cc.stroke(); }); for (let j = 0; j < k.pn(8); j++) k.emit({ shape: 'soft', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.3, tg.w * 0.3), y: tg.y + rnd(-tg.h * 0.2, tg.h * 0.3), vx: rnd(-60, 60), vy: rnd(-140, -60), ay: 0, drag: 0.8, life: 0.9, size: rnd(5, 9), size1: 12, color: 'rgba(42,5,9,.55)', delay: 0.2 }); warm(tg, ACC.yunjin, 6); k.impact(c, i, { sparks: false, grade: i === 0 ? 'heal' : null, gradeK: 0.4 }); onParty(c, i, 'cure'); });
  });
  def('star_stitch', 'hyein', 'pierce', 'Star Stitch: Jiknyeo\'s needle pricks a star into each Shadow it picks, two to four, and a silver thread stitches every star to the next, a constellation pulled tight.', async c => {
    const H = hitsOf(c); await wind(c, 'hyein', { dur: 0.4, pose: 'attack' });
    const pts = [];
    for (let j = 0; j < H.length; j++) { const i = H[j], tg = c.T[i], p = { x: tg.x + rnd(-18, 18), y: tg.y + rnd(-24, 14) }, prev = pts[pts.length - 1] || c.from; pts.push(p);
      await fly(prev, p, 0.16, (cc, x, y, u, tt, an) => { cord(cc, prev.x, prev.y, x, y, 6, '#e6e9ec', 1.2, 0.9); cc.save(); cc.translate(x, y); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(-14, 0); cc.lineTo(6, 0); cc.stroke(); cc.restore(); });
      fx(1.6 - j * 0.12, (cc, u) => star4(cc, p.x, p.y, 14 * E.back(c01(u * 4)), '#ffffff', out(u, 0.8)));
      land(c, i, { small: j < H.length - 1, stop: 30 }, false);
    }
    fx(0.9, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.6); cc.strokeStyle = '#e6e9ec'; cc.lineWidth = 1.6 + u; cc.beginPath(); pts.forEach((p, j) => j ? cc.lineTo(p.x, p.y) : cc.moveTo(p.x, p.y)); cc.stroke(); cc.restore(); });
    k.flash('#ffffff', 0.15, 0.15); await k.wait(0.3);
  });

  /* ── Hanni · Âu Cơ ── */
  def('twin_gale', 'hanni', 'slash', 'Twin Gale: both blades at once, spinning; two crescent cuts cross on the Shadow with red tassels whipping behind them, and a few feathers loose.', async c => {
    const t = c.T[0]; await wind(c, 'hanni', { dur: 0.4, pose: 'attack' });
    for (let j = 0; j < 2; j++) { const sd = j ? 1 : -1; fx(0.42, (cc, u, tt) => { const g = E.out(c01(u * 2.2)), a = out(u, 0.45), a0 = sd < 0 ? -2.2 : -0.9, a1 = a0 + 1.9 * g; cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = a * 0.5; cc.strokeStyle = RED; cc.lineWidth = 12; cc.beginPath(); cc.arc(t.x - sd * t.w * 0.12, t.y, t.w * 0.48, a0, a1); cc.stroke(); cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 2.6; cc.stroke(); cc.restore(); const ex = t.x - sd * t.w * 0.12 + Math.cos(a1) * t.w * 0.48, ey = t.y + Math.sin(a1) * t.w * 0.48; cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(ex, ey); cc.quadraticCurveTo(ex - 20, ey + 10 + Math.sin(tt * 30) * 8, ex - 36, ey + 4); cc.stroke(); cc.restore(); }); await k.wait(0.14); for (let i = 0; i < k.pn(4); i++) k.emit({ shape: 'petal', blend: 'source-over', x: t.x, y: t.y, vx: rnd(-160, 160), vy: rnd(-200, -40), ay: 160, drag: 1.5, life: 0.9, size: 5, size1: 3, color: pick([BONE, '#e9d3b4']), rot: rnd(0, TAU), vr: rnd(-6, 6) }); land(c, 0, { small: !j, stop: j ? 60 : 35, punch: j ? 0.5 : 0, grade: j ? 'wind' : null, gradeK: 0.5 }, j === 1); await k.wait(0.12); }
  });
  def('feather_veil', 'hanni', 'buff', 'Âu Cơ shakes out her wings over the party: great bone wings open behind everyone and feathers drift down on each (agility up).', async c => {
    await wind(c, 'hanni', { dur: 0.5, pose: 'support' });
    const pb = c.T, cx = pb.reduce((s, b) => s + b.x, 0) / pb.length, cy = Math.min(...pb.map(b => b.y)) - 40, S0 = Math.max(...pb.map(b => b.h)) * 0.9;
    fx(1.5, (cc, u) => { const o = E.back(c01(u * 1.6)), a = bell(c01(u * 1.05)) * 0.8; wing(cc, cx - 20, cy, S0, o, -1, a); wing(cc, cx + 20, cy, S0, o, 1, a); }, { layer: 'back' });
    await k.wait(0.5); await k.each(c, 0.14, i => { const tg = c.T[i]; for (let j = 0; j < k.pn(6); j++) k.emit({ shape: 'petal', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.4, tg.w * 0.4), y: tg.y - tg.h * 0.6, vx: rnd(-20, 20), vy: rnd(40, 90), ay: 0, drag: 0.2, life: 1.2, size: 5, size1: 4, color: pick([BONE, '#e9d3b4']), rot: rnd(0, TAU), vr: rnd(-3, 3), fadeIn: 0.1 }); chev(tg, RED); k.impact(c, i, { sparks: false, grade: i === 0 ? 'buff' : null, gradeK: 0.5 }); });
  });
  def('mountain_mother', 'hanni', 'heal', 'Mountain Mother: gold cords run out from Hanni\'s palms to everyone she\'s holding, pull tight together, and a warm pulse runs down each one (heals the party).', async c => {
    await wind(c, 'hanni', { dur: 0.5, pose: 'support' });
    const me = c.from;
    fx(1.5, (cc, u) => { const reach = E.out(c01(u / 0.4)), taut = E.inOut(c01((u - 0.4) / 0.2)), a = out(u, 0.8); c.T.forEach((tg, i) => { const x = lerp(me.x, tg.x, reach), y = lerp(me.y, tg.y, reach); cord(cc, me.x, me.y, x, y, 40 * (1 - taut) + 8, GOLD, 2.2, a); if (u > 0.6) { const p = c01((u - 0.6) / 0.3), px = lerp(me.x, tg.x, p), py = lerp(me.y, tg.y, p) + 8 * (1 - p) * p; k.radial(cc, px, py, 14, GOLD, a, 'lighter', true); } void i; }); });
    await k.wait(1.0); await k.each(c, 0.1, i => { warm(c.T[i], ACC.hanni, 10); k.impact(c, i, { sparks: false, grade: i === 0 ? 'heal' : null, gradeK: 0.5 }); });
  });

  /* ── Yunjin · Bari ── */
  def('bell_lash', 'yunjin', 'strike', 'Bell Lash: the chain cracks out link by link, the bells on it ring on the hit (rings of sound), and the dark watches back (Fear).', async c => {
    const t = c.T[0]; await wind(c, 'yunjin', { dur: 0.45, pose: 'attack' });
    await new Promise(res => fx(0.34, (cc, u, tt) => { const n = 16, reach = E.out(u); cc.save(); cc.globalCompositeOperation = 'source-over'; for (let i = 0; i < n * reach; i++) { const f = i / n, x = lerp(c.from.x, t.x, f), y = lerp(c.from.y, t.y, f) - Math.sin(f * Math.PI) * 40 * (1 - u); cc.strokeStyle = i % 2 ? '#8a7a6a' : '#cdbfb6'; cc.lineWidth = 2; cc.beginPath(); cc.ellipse(x, y, 6, 3, Math.atan2(t.y - c.from.y, t.x - c.from.x) + (i % 2 ? 0 : Math.PI / 2) * 0.3, 0, TAU); cc.stroke(); } const ex = lerp(c.from.x, t.x, reach), ey = lerp(c.from.y, t.y, reach) - Math.sin(reach * Math.PI) * 40 * (1 - u); bellShape(cc, ex, ey, 14, Math.sin(tt * 30) * 0.5, 1); cc.restore(); }, { end: res }));
    for (let j = 0; j < 3; j++) k.ring(t, { r0: 10, r1: t.w * (0.5 + j * 0.25), col: j % 2 ? GOLD : BONE, dur: 0.5, w: 3, delay: j * 0.08 });
    fx(0.7, (cc, u) => bellShape(cc, t.x, t.y - t.h * 0.55, 20, Math.sin(u * 30) * 0.6 * (1 - u), out(u, 0.6)));
    land(c, 0, { stop: 65, punch: 0.6, grade: 'phys', gradeK: 0.5, gradeDur: 0.4 });
  });
  const lanternRoad = async (c, flowers) => {
    const n = 10, x0 = c.from.x + 40, x1 = c.row.x1 + 30, fy = c.row.fy, hit = new Set();
    k.add({ dur: 2.2, layer: 'back', draw(cc, u, tt) { for (let i = 0; i < n; i++) { const f = i / (n - 1), x = lerp(x0, x1, f), on = c01(u * 2.4 - f * 1.2), a = out(u, 0.8); if (flowers) { for (let p = 0; p < 6; p++) { const an = p / 6 * TAU + i; cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * c01(on * 3); cc.fillStyle = BONE; cc.translate(x, fy + 8); cc.rotate(an); cc.beginPath(); cc.ellipse(7, 0, 8 * E.back(c01(on * 2)), 3, 0, 0, TAU); cc.fill(); cc.restore(); } if (on > 0.5) k.flame(cc, x, fy + 8, 30 * (on - 0.5) * 2, 8, tt + i, k.PAL.fire, a); } else lantern(cc, x, fy - 40 - Math.sin(f * Math.PI) * 30, 12, on, a * c01(on * 4 + 0.2), tt); } } });
    await new Promise(res => k.add({ dur: 1.1, end: res, draw(cc, u) { const fx2 = lerp(x0, x1, c01(u * 1.2)); c.T.forEach((tg, i) => { if (!hit.has(i) && fx2 >= tg.x) { hit.add(i); k.pillar(tg, k.PAL.fire, { dur: 0.75, w: 0.3, flames: true }); k.impact(c, i, { heavy: true, stop: 45, patch: 'embers', patchDur: 3 }); } }); } }));
  };
  def('lantern_road', 'yunjin', 'fire', 'Lantern Road: Bari lights the way down: a road of red paper lanterns lights up one after another from Yunjin across the row, and each Shadow burns as the light reaches it.', async c => {
    await wind(c, 'yunjin', { dur: 0.55 }); k.grade('fire', 2.2, 0.9); await lanternRoad(c, false); k.punch(c.mid, 0.6); k.shake(0.6);
  });
  def('flower_road', 'yunjin', 'fire', 'Flower Road (Bari, Returned): white funeral flowers bloom in a path back up the road, then catch fire one after another, through every Shadow.', async c => {
    await wind(c, 'yunjin', { dur: 0.6, dim: true }); k.grade('fire', 2.4, 1); await lanternRoad(c, true); k.punch(c.mid, 0.8); k.shake(0.8);
  });

  /* ── Hyein · Jiknyeo ── */
  def('shuttle_throw', 'hyein', 'pierce', 'Shuttle Throw: a silver shuttle flies out on its red thread, through the Shadow and back to her hand; the thread stays wound round it (Bind).', async c => {
    const t = c.T[0]; await wind(c, 'hyein', { dur: 0.45, pose: 'attack' });
    const far = { x: t.x + t.w * 0.7, y: t.y - 10 };
    await fly(c.from, far, 0.32, (cc, x, y, u, tt, an) => { cord(cc, c.from.x, c.from.y, x, y, 10, RED, 1.6, 1); shuttle(cc, x, y, 16, an, 1); }, { arc: -0.12 });
    land(c, 0, { stop: 55, punch: 0.4, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 }, false);
    await fly(far, c.from, 0.32, (cc, x, y, u, tt, an) => { cord(cc, c.from.x, c.from.y, t.x, t.y + 10, 20, RED, 1.6, 1); cord(cc, t.x, t.y + 10, x, y, 10, RED, 1.6, 1); shuttle(cc, x, y, 16, an, 1); }, { arc: 0.25 });
    ailFx(c, 0, c.P);
  });
  def('frozen_loom', 'hyein', 'ice', 'Frozen Loom: Jiknyeo strings a warp of threads up across the row, a shuttle of frost passes back and forth weaving it, then the whole cloth freezes and cracks.', async c => {
    await wind(c, 'hyein', { dur: 0.5 }); k.grade('ice', 2.2, 0.9);
    const x0 = c.row.x0, x1 = c.row.x1, top = c.row.top - 20, fy = c.row.fy, warp = 14;
    fx(2.0, (cc, u, tt) => { const a = out(u, 0.8), up = E.out(c01(u / 0.25)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.7; cc.strokeStyle = 'rgba(246,239,233,.6)'; cc.lineWidth = 1; for (let i = 0; i < warp; i++) { const x = lerp(x0, x1, i / (warp - 1)); cc.beginPath(); cc.moveTo(x, fy); cc.lineTo(x, lerp(fy, top, up)); cc.stroke(); } const rows = Math.floor(c01((u - 0.25) / 0.45) * 8); cc.strokeStyle = 'rgba(223,231,234,.85)'; cc.lineWidth = 2.2; for (let r = 0; r < rows; r++) { const y = lerp(fy - 10, top + 10, r / 7); cc.beginPath(); for (let i = 0; i < warp; i++) cc.lineTo(lerp(x0, x1, i / (warp - 1)), y + ((i + r) % 2 ? 3 : -3)); cc.stroke(); } if (rows < 8 && u > 0.25) { const r = rows, f = (c01((u - 0.25) / 0.45) * 8) % 1, y = lerp(fy - 10, top + 10, r / 7), x = r % 2 ? lerp(x1, x0, f) : lerp(x0, x1, f); cc.restore(); shuttle(cc, x, y, 14, r % 2 ? Math.PI : 0, a); cc.save(); } if (u > 0.72) { cc.globalAlpha = a * 0.35; cc.fillStyle = 'rgba(223,231,234,.6)'; cc.fillRect(x0, top, x1 - x0, fy - top); } cc.restore(); });
    await k.wait(1.45); k.flash('#ffffff', 0.25, 0.2);
    await k.each(c, 0.1, i => { const tg = c.T[i]; fx(0.7, (cc, u) => k.cracks(cc, tg.x, tg.y, tg.w * 0.7 * E.out(u), 8, out(u, 0.5))); k.burst(tg.x, tg.y, 10, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 140, max: 380, s0: 3, s1: 6 }); land(c, i, { heavy: true, stop: 50, patch: 'frost', patchDur: 3 }); });
    k.punch(c.mid, 0.6); k.shake(0.5);
  });

  /* ── Chaewon · Samseung Halmang ── */
  def('baton_rap', 'chaewon', 'strike', 'Baton Rap: the conductor counts it in (1, 2, 3, 4 on the beat), and on four the baton raps down on the Shadow; a birth ribbon ties it in place (Bind).', async c => {
    const t = c.T[0]; await wind(c, 'chaewon', { dur: 0.8, pose: 'attack' });
    await new Promise(res => fx(0.2, (cc, u) => { const an = lerp(-1.8, -0.2, E.in(u)), L = t.h * 0.75; cc.save(); cc.translate(t.x - t.w * 0.4, t.y + t.h * 0.1); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = BONE; cc.lineWidth = 4; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(L, 0); cc.stroke(); cc.restore(); }, { end: res }));
    fx(0.6, (cc, u) => txt(cc, '4!', t.x, t.y - t.h * 0.6 - u * 20, 44 * E.back(c01(u * 3)), RED, out(u, 0.6), INK));
    k.ring(t, { r0: 8, r1: t.w * 0.7, col: GOLD, dur: 0.35, w: 4 });
    land(c, 0, { stop: 75, punch: 0.6, grade: 'phys', gradeK: 0.5, gradeDur: 0.4 });
  });
  def('birth_order', 'chaewon', 'buff', 'Birth Order: Samseung Halmang decides who comes first: a number drops over each of the party in turn (1, 2, 3) and a ribbon spirals up round them (agility up).', async c => {
    await wind(c, 'chaewon', { dur: 0.7, pose: 'support' });
    await k.each(c, 0.22, i => { const tg = c.T[i]; fx(1.1, (cc, u, tt) => { txt(cc, String(i + 1), tg.x, lerp(tg.y - tg.h * 0.9, tg.y - tg.h * 0.62, E.back(c01(u * 3))), 38, i ? BONE : RED, out(u, 0.7)); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.7); cc.strokeStyle = GOLD; cc.lineWidth = 3; cc.beginPath(); for (let j = 0; j <= 30; j++) { const f = j / 30; if (f > u * 1.6) break; cc.lineTo(tg.x + Math.sin(f * 12 + tt * 4) * tg.w * 0.3, tg.fy - f * tg.h); } cc.stroke(); cc.restore(); }); k.impact(c, i, { sparks: false, grade: i === 0 ? 'buff' : null, gradeK: 0.5 }); });
  });
  def('samsin_gale', 'chaewon', 'wind', 'Samsin Gale: a cradle-wind: the air swings back and forth across the row like a cradle being rocked, ribbons streaming in it, each swing through every Shadow.', async c => {
    await wind(c, 'chaewon', { dur: 0.55 }); k.grade('wind', 2.2, 0.9);
    const cx = c.mid.x, pivot = Math.max(20, c.row.top - 120), L = c.row.fy - pivot, swings = 3;
    let lastSide = 0;
    await new Promise(res => fx(1.6, (cc, u, tt) => { const sw = Math.sin(u * Math.PI * swings) * 0.55 * (1 - u * 0.3), a = out(u, 0.85); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; for (let j = 0; j < 5; j++) { const an = sw - j * 0.06 * Math.sign(Math.cos(u * Math.PI * swings)); cc.globalAlpha = a * (0.6 - j * 0.1); cc.strokeStyle = j % 2 ? '#f6efe9' : GOLD; cc.lineWidth = 3; cc.beginPath(); cc.arc(cx, pivot, L - j * 10, Math.PI / 2 - an - 0.25, Math.PI / 2 - an + 0.25); cc.stroke(); } cc.restore(); const side = Math.sign(sw); if (side !== lastSide && u > 0.05) { lastSide = side; k.burst(cx + Math.sin(-sw) * L, c.row.fy - 20, 4, { shape: 'petal', blend: 'source-over', color: [GOLD, BONE], min: 80, max: 220, ay: 60 }); } void tt; }, { end: res }));
    await k.each(c, 0.12, i => land(c, i, { heavy: true, stop: 40, patch: 'petals', patchDur: 2.4 }));
    k.punch(c.mid, 0.5); k.shake(0.4);
  });

  /* ── Sakura · Ame-no-Uzume ── */
  def('dart_flurry', 'sakura', 'pierce', 'Dart Flurry: darts thrown in quick fans, too fast to count, each one leaving a pink streak and a twinkle where it lands, and a dartboard ring flashes on every hit.', async c => {
    const H = hitsOf(c); await wind(c, 'sakura', { dur: 0.4, pose: 'attack' });
    for (let j = 0; j < H.length; j++) { const i = H[j], tg = c.T[i], to = { x: tg.x + rnd(-14, 14), y: tg.y + rnd(-18, 18) };
      await fly(c.from, to, 0.13, (cc, x, y, u, tt, an) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba('#ffc2d4', 0.8); cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x - Math.cos(an) * 40, y - Math.sin(an) * 40); cc.lineTo(x, y); cc.stroke(); cc.restore(); cc.save(); cc.translate(x, y); cc.rotate(an); cc.fillStyle = BONE; cc.fillRect(-10, -1, 12, 2); cc.fillStyle = '#ffc2d4'; cc.beginPath(); cc.moveTo(-10, 0); cc.lineTo(-15, -4); cc.lineTo(-13, 0); cc.lineTo(-15, 4); cc.fill(); cc.restore(); }, { arc: rnd(-0.12, 0.05) });
      fx(0.4, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; [1, 0.66, 0.33].forEach((f, q) => { cc.strokeStyle = q % 2 ? BONE : RED; cc.lineWidth = 2; cc.beginPath(); cc.arc(to.x, to.y, tg.w * 0.25 * f * (0.8 + u * 0.4), 0, TAU); cc.stroke(); }); cc.restore(); star4(cc, to.x + 8, to.y - 10, 10 * (1 - u), '#ffffff', 1 - u); });
      land(c, i, { small: j < H.length - 1, stop: 25 }, false);
    }
  });
  def('stage_fright', 'sakura', 'buff', 'Stage Fright: Uzume points, and spotlights snap on over every Shadow at once; under the lights they shrink (defense down).', async c => {
    await wind(c, 'sakura', { dur: 0.55 });
    k.add({ dur: 1.6, draw(cc, u) { const a = (u < 0.06 ? 0 : 1) * out(u, 0.75) * 0.7; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * 0.6; cc.fillStyle = INK; cc.fillRect(0, 0, k.W, k.H); } });
    await k.wait(0.12);
    await k.each(c, 0.09, i => { const tg = c.T[i]; fx(1.4, (cc, u) => { spotlight(cc, tg.x + rnd(-1, 1), tg.x, tg.fy, tg.w * 0.55, out(u, 0.75)); }); chev(tg, RED, 1.0, -1); k.impact(c, i, { sparks: false, grade: i === 0 ? 'fear' : null, gradeK: 0.4 }); });
  });
  def('iwato_spark', 'sakura', 'elec', 'Iwato Spark: a stone cave door splits down the middle and grinds open on light; temple bells crack like lightning, a bolt to each Shadow (Shock).', async c => {
    await wind(c, 'sakura', { dur: 0.5 }); k.grade('elec', 2.2, 0.9);
    const cx = c.mid.x, top = Math.max(10, c.row.top - 80), h = c.row.fy - top, w = (c.row.x1 - c.row.x0) * 0.22;
    fx(1.8, (cc, u) => { const op = E.inOut(c01((u - 0.15) / 0.35)) * w, a = out(u, 0.8); k.radial(cc, cx, top + h * 0.5, w * 1.6 * (op / w), '#fff6ea', a * 0.6, 'lighter', !calm()); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * 0.9; [-1, 1].forEach(sd => { const x = cx + sd * op; cc.fillStyle = '#2a1a16'; cc.fillRect(sd < 0 ? x - w : x, top, w, h); cc.strokeStyle = '#8a7a6a'; cc.lineWidth = 2; cc.strokeRect(sd < 0 ? x - w : x, top, w, h); }); cc.restore(); }, { layer: 'back' });
    await k.wait(0.7); await k.each(c, 0.14, i => { const tg = c.T[i]; fx(0.5, (cc, u) => bellShape(cc, tg.x, tg.y - tg.h * 0.7, 16, Math.sin(u * 40) * 0.5, out(u, 0.5))); const pts = k.jag(cx, c.row.top, tg.x, tg.y, 30, 5); fx(0.32, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.7, 1.1, Math.min(1, u * 4))); land(c, i, { heavy: true, stop: 45, patch: 'static', patchDur: 2.4 }); });
    k.punch(c.mid, 0.6); k.shake(0.6);
  });

  /* ── Kazuha · Benzaiten ── */
  def('fan_cut', 'kazuha', 'slash', 'Fan Cut: both fans snap open on the turn, one high, one low; two clean cuts leave their edges, and water beads off the folds (often critical).', async c => {
    const t = c.T[0]; await wind(c, 'kazuha', { dur: 0.45, pose: 'attack' });
    fx(0.5, (cc, u) => { const o = E.back(c01(u * 3)), a = out(u, 0.55); fanShape(cc, t.x - t.w * 0.35, t.y - t.h * 0.15, t.w * 0.4, o, -0.4 + u * 1.2, a); fanShape(cc, t.x - t.w * 0.35, t.y + t.h * 0.15, t.w * 0.4, o, 0.4 - u * 1.2, a); });
    await k.wait(0.18);
    [[-0.35, -0.15], [0.35, 0.15]].forEach(([an, dy], j) => fx(0.3, (cc, u) => { const L = t.w * 1.2 * E.out(c01(u * 2.5)); cc.save(); cc.translate(t.x - t.w * 0.6, t.y + dy * t.h); cc.rotate(an * 0.4); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = out(u, 0.4); cc.strokeStyle = '#ffffff'; cc.lineWidth = 2.4; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(L, 0); cc.stroke(); cc.restore(); }, { delay: j * 0.06 }));
    k.burst(t.x, t.y, 12, { shape: 'drop', blend: 'lighter', color: ['#ffffff', '#dfe7ea'], min: 100, max: 300, ay: 500 });
    land(c, 0, { stop: 70, punch: 0.6, grade: 'phys', gradeK: 0.5, gradeDur: 0.4 });
  });
  def('still_water', 'kazuha', 'buff', 'Still Water: Benzaiten lays the river flat round everyone: a calm sheet of water under the party with one slow ripple, and their reflections in it (defense up).', async c => {
    await wind(c, 'kazuha', { dur: 0.55, pose: 'support' });
    const xs = c.T.map(b => b.x), x0 = Math.min(...xs) - 80, x1 = Math.max(...xs) + 80, fy = c.T[0].fy;
    fx(1.8, (cc, u, tt) => { const a = bell(c01(u * 1.05)) * 0.8; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; const g = cc.createLinearGradient(0, fy - 10, 0, fy + 30); g.addColorStop(0, 'rgba(223,231,234,.5)'); g.addColorStop(1, 'rgba(223,231,234,0)'); cc.fillStyle = g; cc.fillRect(x0, fy - 8, x1 - x0, 38); cc.globalAlpha = a; cc.strokeStyle = 'rgba(255,255,255,.7)'; cc.lineWidth = 1; for (let i = 0; i < 5; i++) { const y = fy + i * 6; cc.beginPath(); for (let x = x0; x <= x1; x += 12) cc.lineTo(x, y + Math.sin(x * 0.04 + tt * 2 + i) * 1.5); cc.stroke(); } const ph = c01(u * 1.2); cc.globalAlpha = a * (1 - ph); cc.beginPath(); cc.ellipse(c.from.x + 40, fy + 6, (x1 - x0) * 0.5 * ph, 16 * ph + 2, 0, 0, TAU); cc.stroke(); }, { layer: 'back' });
    await k.wait(0.5); await k.each(c, 0.15, i => { chev(c.T[i], '#dfe7ea'); k.impact(c, i, { sparks: false, grade: i === 0 ? 'ice' : null, gradeK: 0.35 }); });
  });
  def('river_mirror', 'kazuha', 'ice', 'River Mirror: the river stands up: a wall of water rises along the whole row, turns to glass panes as it freezes, and cracks through each Shadow (Freeze).', async c => {
    await wind(c, 'kazuha', { dur: 0.5 }); k.grade('ice', 2.2, 0.9);
    const x0 = c.row.x0, x1 = c.row.x1, fy = c.row.fy, top = c.row.top - 30, panes = 7;
    fx(2.0, (cc, u, tt) => { const rise = E.out(c01(u / 0.35)), gl = c01((u - 0.35) / 0.25), a = out(u, 0.8); for (let i = 0; i < panes; i++) { const px = lerp(x0, x1, i / panes), pw = (x1 - x0) / panes, y = lerp(fy, top + (i % 2) * 18, rise); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * (0.35 + 0.25 * gl); cc.fillStyle = gl > 0 ? 'rgba(246,239,233,.35)' : 'rgba(223,231,234,.4)'; cc.beginPath(); cc.moveTo(px, fy); for (let x = px; x <= px + pw; x += 8) cc.lineTo(x, y + (1 - gl) * Math.sin(x * 0.08 + tt * 8) * 8); cc.lineTo(px + pw, fy); cc.closePath(); cc.fill(); if (gl > 0) { cc.globalAlpha = a * gl; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.4; cc.stroke(); cc.beginPath(); cc.moveTo(px + pw * 0.2, y + 20); cc.lineTo(px + pw * 0.5, y + 60); cc.stroke(); } cc.restore(); } });
    await k.wait(1.2); await k.each(c, 0.12, i => { const tg = c.T[i]; fx(0.6, (cc, u) => k.cracks(cc, tg.x, tg.y, tg.w * 0.8 * E.out(u), 9, out(u, 0.5))); k.burst(tg.x, tg.y, 12, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea'], min: 140, max: 400, s0: 3, s1: 7 }); land(c, i, { heavy: true, stop: 50, patch: 'frost', patchDur: 3 }); });
    k.punch(c.mid, 0.6); k.shake(0.5);
  });

  /* ── Eunchae · Gameunjang-agi ── */
  def('parasol_twirl', 'eunchae', 'pierce', 'Parasol Twirl: open, spin, point: the parasol pops open and spins in front of the Shadow, then snaps shut into a thrust; little stars keep circling it (Disorient).', async c => {
    const t = c.T[0]; await wind(c, 'eunchae', { dur: 0.4, pose: 'attack' });
    await new Promise(res => fx(0.65, (cc, u, tt) => { const o = u < 0.7 ? E.back(c01(u * 3)) : 1 - E.in(c01((u - 0.7) / 0.15)); parasolTop(cc, t.x - t.w * 0.45, t.y, t.w * 0.45, o, tt * 18, out(u, 0.9)); }, { end: res }));
    fx(0.2, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ffffff'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(t.x - t.w * 0.6, t.y); cc.lineTo(t.x + t.w * 0.3 * E.out(u), t.y); cc.stroke(); });
    land(c, 0, { stop: 60, punch: 0.5, grade: 'phys', gradeK: 0.5, gradeDur: 0.4 });
  });
  def('yam_field', 'eunchae', 'light', 'Gold in the Yam Field: she digs where nobody looked: the floor heaves into mounds of earth under each Shadow and gold light bursts out of them, coins and all.', async c => {
    await wind(c, 'eunchae', { dur: 0.55 }); k.grade('light', 2, 0.8);
    await k.each(c, 0.2, i => { const tg = c.T[i]; fx(1.3, (cc, u) => { const up = E.back(c01(u * 3)) * out(u, 0.7); cc.save(); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = out(u, 0.8); cc.fillStyle = '#3a2416'; cc.beginPath(); cc.ellipse(tg.x, tg.fy, tg.w * 0.5, 22 * up + 4, 0, Math.PI, 0); cc.fill(); cc.restore(); if (u > 0.2) { const a = bell(c01((u - 0.2) / 0.6)), w = tg.w * 0.28; const g = cc.createLinearGradient(tg.x - w, 0, tg.x + w, 0); g.addColorStop(0, 'rgba(242,210,140,0)'); g.addColorStop(0.5, calm() ? 'rgba(242,210,140,.6)' : 'rgba(255,248,220,.9)'); g.addColorStop(1, 'rgba(242,210,140,0)'); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = g; cc.fillRect(tg.x - w, tg.y - tg.h * 0.8, w * 2, tg.fy - tg.y + tg.h * 0.8); } }, { layer: 'back' }); for (let j = 0; j < k.pn(6); j++) { const vx = rnd(-120, 120), vy = rnd(-420, -260), fl = rnd(0, 6); fx(0.9, (cc, u) => { const tt = u * 0.9; coin(cc, tg.x + vx * tt, tg.fy - 10 + vy * tt + 600 * tt * tt, 7, fl + u * 20, out(u, 0.7)); }, { delay: 0.18 }); } k.burst(tg.x, tg.fy, 8, { shape: 'ash', blend: 'source-over', color: ['#3a2416', '#5a3a22'], ang: -Math.PI / 2, spread: 1.6, min: 100, max: 260, ay: 600 }); land(c, i, { sheet: false, heavy: true, stop: 45, patch: 'wax', patchDur: 2.6 }); });
    k.punch(c.mid, 0.5);
  });
  def('lucky_strike', 'eunchae', 'light', 'My Own Luck: a coin flips up over the Shadow, turning and turning, lands face up in a flare of gold, and the light comes down on it (often critical).', async c => {
    const t = c.T[0]; await wind(c, 'eunchae', { dur: 0.45 });
    const y0 = t.y - t.h * 0.2, peak = t.y - t.h * 1.05;
    await new Promise(res => fx(0.8, (cc, u, tt) => { const y = u < 0.5 ? lerp(y0, peak, E.out(u / 0.5)) : lerp(peak, t.y - t.h * 0.7, E.in((u - 0.5) / 0.5)); coin(cc, t.x, y, 14, tt * 26, 1); k.radial(cc, t.x, y, 24, '#f2d28c', 0.5); }, { end: res }));
    fx(0.6, (cc, u) => { coin(cc, t.x, t.y - t.h * 0.7, 14 + u * 8, 0, out(u, 0.4)); k.radial(cc, t.x, t.y - t.h * 0.7, 60 * E.out(u), '#f2d28c', (1 - u) * 0.9, 'lighter', !calm()); for (let j = 0; j < 4; j++) star4(cc, t.x + Math.cos(j * 1.57 + u * 3) * 40 * u, t.y - t.h * 0.7 + Math.sin(j * 1.57 + u * 3) * 40 * u, 10, '#ffffff', 1 - u); });
    await k.wait(0.15); fx(0.4, (cc, u) => { const w = t.w * 0.3 * (1 - u * 0.5); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.fillStyle = calm() ? 'rgba(242,210,140,.6)' : '#fff8dc'; cc.fillRect(t.x - w, t.y - t.h * 0.7, w * 2, t.fy - t.y + t.h * 0.7); });
    land(c, 0, { sheet: false, stop: 75, punch: 0.7, flash: 0.25, flashCol: '#f2d28c', patch: 'wax', patchDur: 1.6, grade: 'light', gradeK: 0.6 });
  });

  /* ════════ Theurgies: each caster's Theurgy (data.js party[].theurgy), ult() opening, then her own ════════ */
  const TH = {};
  const th = (who, el, d, run) => { TH[who] = { id: 'th-' + who, who, el, d, run: (c, kk) => { c.sigArt = artOf('th-' + who); return run(c, kk); } }; };
  th('solar', 'almighty', 'Rise and Shine: the stage goes black, her sun grows huge at her hand, then Haenim lifts her veil: god rays fan from the top of the screen and light floods across the row, Shadow by Shadow.', async c => {
    await ult(c, 'solar'); k.grade('light', 2.6, 1);
    fx(2.2, (cc, u, tt) => { const a = bell(c01(u * 1.02)), ox = k.W * 0.5, oy = -40; cc.save(); cc.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const an = Math.PI * (0.15 + 0.7 * i / 13) + Math.sin(tt + i) * 0.02, L = k.H * 1.6; cc.globalAlpha = a * (i % 2 ? 0.18 : 0.3); cc.fillStyle = i % 3 ? '#fff8ec' : '#ffcf8a'; cc.beginPath(); cc.moveTo(ox, oy); cc.lineTo(ox + Math.cos(an - 0.03) * L, oy + Math.sin(an - 0.03) * L); cc.lineTo(ox + Math.cos(an + 0.03) * L, oy + Math.sin(an + 0.03) * L); cc.fill(); } cc.restore(); });
    await k.wait(0.5); await k.sweep(c, 'light', 0.9, i => land(c, i, { sheet: false, heavy: true, stop: 60, flash: 0.2, flashCol: '#fff8ec', patch: 'petals', patchDur: 3.2 }));
    k.punch(c.mid, 1); k.shake(1);
  });
  th('haechan', 'elec', 'Every Universe: five moons open across the sky, each a different phase (every universe he\'s been in), and every one of them lets go a red bolt at once.', async c => {
    await ult(c, 'haechan'); k.grade('elec', 2.4, 1);
    const moons = Array.from({ length: 5 }, (_, i) => ({ x: lerp(c.row.x0 - 40, c.row.x1 + 40, i / 4), y: 50 + (i % 2) * 30, ph: 0.15 + i * 0.18 }));
    fx(2.1, (cc, u) => { const a = bell(c01(u * 1.02)); moons.forEach((m, i) => { const g = E.back(c01(u * 3 - i * 0.15)); cc.save(); cc.translate(m.x, m.y); cc.globalAlpha = a; crescent(cc, 22 * g, m.ph); cc.globalCompositeOperation = 'lighter'; cc.fillStyle = '#f6efe9'; cc.fill(); cc.strokeStyle = RED; cc.lineWidth = 1.5; cc.beginPath(); cc.arc(0, 0, 30 * g, 0, TAU); cc.stroke(); cc.restore(); }); });
    await k.wait(0.8); k.flash('#d7102c', 0.4, 0.3);
    moons.forEach(m => c.T.forEach(tg => { const pts = k.jag(m.x, m.y, tg.x, tg.y, 26, 4); fx(0.4, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.6, 0.8, Math.min(1, u * 5))); }));
    await k.wait(0.1); await k.each(c, 0.06, i => land(c, i, { heavy: true, stop: 60, patch: 'static', patchDur: 3 }));
    k.punch(c.mid, 1); k.shake(1.3);
  });
  th('jungwon', 'ice', 'Perfect Composure: very politely, a ruler-straight grid of frost is drawn over the row, every Shadow is set in its own square block of ice, and they all crack at once.', async c => {
    await ult(c, 'jungwon'); k.grade('ice', 2.4, 1);
    const x0 = c.row.x0, x1 = c.row.x1, top = c.row.top - 20, fy = c.row.fy;
    fx(2.0, (cc, u) => { const a = out(u, 0.85), g = E.inOut(c01(u / 0.4)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = 'rgba(255,255,255,.75)'; cc.lineWidth = 1; for (let i = 0; i <= 8; i++) { const x = lerp(x0, x1, i / 8); cc.beginPath(); cc.moveTo(x, top); cc.lineTo(x, lerp(top, fy, g)); cc.stroke(); } for (let j = 0; j <= 4; j++) { const y = lerp(top, fy, j / 4); cc.beginPath(); cc.moveTo(x0, y); cc.lineTo(lerp(x0, x1, g), y); cc.stroke(); } cc.restore(); if (u > 0.4) c.T.forEach(tg => { const s = E.back(c01((u - 0.4) * 4)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; cc.fillStyle = 'rgba(223,231,234,.45)'; cc.fillRect(tg.x - tg.w * 0.45 * s, tg.y - tg.h * 0.5 * s, tg.w * 0.9 * s, tg.h * s); cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.strokeRect(tg.x - tg.w * 0.45 * s, tg.y - tg.h * 0.5 * s, tg.w * 0.9 * s, tg.h * s); cc.restore(); }); });
    await k.wait(1.3); k.flash('#ffffff', 0.4, 0.25);
    c.T.forEach((tg, i) => { fx(0.6, (cc, u) => k.cracks(cc, tg.x, tg.y, tg.w * 0.8 * E.out(u), 10, out(u, 0.5))); k.burst(tg.x, tg.y, 16, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 160, max: 460, s0: 3, s1: 8 }); land(c, i, { heavy: true, stop: 70, patch: 'frost', patchDur: 3.4 }); });
    k.punch(c.mid, 1); k.shake(1);
  });
  th('jihoon', 'wind', 'Light of Your Life: a spotlight finds Jihoon, a starburst opens behind him and LOOK AT ME stamps across the screen; then a gale of sparkles blows through every Shadow.', async c => {
    await ult(c, 'jihoon', { pose: 'attack' });
    fx(1.4, (cc, u) => { spotlight(cc, c.from.x, c.from.x, c.foot.y, 90, out(u, 0.8)); for (let i = 0; i < 6; i++) star4(cc, c.from.x + Math.cos(i + u * 4) * 70, c.from.y - 40 + Math.sin(i * 2 + u * 4) * 50, 12, '#ffffff', bell(c01(u * 2 - i * 0.1))); }, { layer: 'back' });
    fx(1.1, (cc, u) => txt(cc, 'LOOK AT ME', k.W * 0.5, k.H * 0.3, Math.min(k.W * 0.11, 96) * E.back(c01(u * 4)), BONE, out(u, 0.7), RED));
    await k.wait(0.9); k.grade('wind', 2, 1);
    await k.sweep(c, 'gale', 1.0, i => { k.burst(c.T[i].x, c.T[i].y, 8, { color: ['#ffffff', '#f6efe9'], min: 80, max: 260 }); land(c, i, { heavy: true, stop: 50, patch: 'petals', patchDur: 3 }); });
    k.punch(c.mid, 0.9); k.shake(0.9);
  });
  th('minji', 'light', 'Final Cut: a strip of film runs across the row, one frame per Shadow; the clapperboard snaps CUT and each frame whites out in turn; the party is healed.', async c => {
    await ult(c, 'minji'); k.grade('light', 2.4, 1);
    const y0 = c.mid.y - 80, y1 = c.mid.y + 90, x0 = c.row.x0 - 40, x1 = c.row.x1 + 40;
    fx(2.2, (cc, u, tt) => { const a = bell(c01(u * 1.02)), slide = (1 - E.out(c01(u / 0.3))) * (x1 - x0); cc.save(); cc.translate(-slide, 0); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a * 0.85; cc.fillStyle = INK; cc.fillRect(x0, y0 - 18, x1 - x0, 18); cc.fillRect(x0, y1, x1 - x0, 18); cc.fillStyle = '#f6efe9'; for (let x = x0 + 6; x < x1; x += 22) { cc.fillRect(x, y0 - 13, 10, 8); cc.fillRect(x, y1 + 5, 10, 8); } cc.strokeStyle = INK; cc.lineWidth = 6; c.T.forEach(tg => cc.strokeRect(tg.x - tg.w * 0.55, y0, tg.w * 1.1, y1 - y0)); cc.restore(); void tt; });
    await k.wait(0.75); fx(0.6, (cc, u) => { const x = k.W * 0.5, y = k.H * 0.22, op = 1 - E.in(c01(u / 0.3)); cc.save(); cc.translate(x, y); cc.globalAlpha = out(u, 0.7); cc.fillStyle = INK; cc.fillRect(-60, 0, 120, 60); cc.save(); cc.rotate(-0.5 * op); cc.fillStyle = BONE; cc.fillRect(-60, -16, 120, 14); cc.fillStyle = INK; for (let i = 0; i < 5; i++) { cc.beginPath(); cc.moveTo(-56 + i * 24, -16); cc.lineTo(-44 + i * 24, -16); cc.lineTo(-52 + i * 24, -2); cc.lineTo(-64 + i * 24, -2); cc.fill(); } cc.restore(); cc.restore(); txt(cc, 'CUT', x, y + 32, 34, BONE, out(u, 0.7)); });
    await k.wait(0.3); await k.each(c, 0.16, i => { const tg = c.T[i]; fx(0.4, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.fillStyle = calm() ? 'rgba(246,239,233,.5)' : '#ffffff'; cc.fillRect(tg.x - tg.w * 0.55, y0, tg.w * 1.1, y1 - y0); }); land(c, i, { sheet: false, heavy: true, stop: 60, patch: 'petals', patchDur: 3 }); });
    party(c).forEach((b, i) => { warm(b, ACC.minji, 8); onParty(c, i, 'heal'); }); k.punch(c.mid, 0.8);
  });
  th('akihiko', 'elec', 'Lightning Cadenza: five punches in a rhythm, each a ring of red lightning a little bigger, then an uppercut that sends a bolt straight up (Shock).', async c => {
    await ult(c, 'akihiko', { pose: 'attack' }); const t = c.T[0];
    for (let j = 0; j < 5; j++) { const last = j === 4, off = { x: t.x + rnd(-14, 14), y: t.y + rnd(-20, 20) }; k.ring(off, { r0: 8, r1: t.w * (0.35 + j * 0.08), col: j % 2 ? BONE : '#ff5a5f', dur: 0.26, w: 4 }); for (let q = 0; q < 2; q++) { const an = rnd(0, TAU), pts = k.jag(off.x, off.y, off.x + Math.cos(an) * 60, off.y + Math.sin(an) * 40, 12, 3); fx(0.24, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u, 0.7)); }
      if (last) { const pts = k.jag(t.x, t.y, t.x + rnd(-20, 20), -20, 40, 5); fx(0.5, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.6, 1.8, Math.min(1, u * 4))); k.flash('#ff5a5f', 0.35, 0.25); }
      land(c, 0, { small: !last, stop: last ? 110 : 35, punch: last ? 1 : 0.2, shake: last ? 1 : 0.2, grade: last ? 'elec' : null, gradeK: 0.9 }, last); await k.wait(0.15); }
  });
  th('yukari', 'heal', 'Cadenza: Isis sings: five staff lines flow across the party with notes riding them, then rings of warm light rise under each (full heal, cure, agility and defense up).', async c => {
    await ult(c, 'yukari', { pose: 'support' });
    const pb = c.T, x0 = Math.min(...pb.map(b => b.x)) - 90, x1 = Math.max(...pb.map(b => b.x)) + 90, y = Math.min(...pb.map(b => b.y)) - 30;
    fx(2.0, (cc, u, tt) => { const a = bell(c01(u * 1.02)), reach = E.out(c01(u / 0.4)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.7; cc.strokeStyle = '#ffd0dc'; cc.lineWidth = 1.2; for (let i = 0; i < 5; i++) { cc.beginPath(); for (let x = x0; x <= lerp(x0, x1, reach); x += 10) cc.lineTo(x, y + i * 9 + Math.sin(x * 0.03 + tt * 3) * 14); cc.stroke(); } cc.restore(); for (let i = 0; i < 6; i++) { const x = lerp(x0, x1, ((u * 0.8 + i / 6) % 1)); noteGlyph(cc, x, y + 18 + Math.sin(x * 0.03 + tt * 3) * 14 + (i % 3) * 8, 11, a * c01(reach * 2), i % 2 ? BONE : '#ffd0dc'); } });
    await k.wait(0.9); await k.each(c, 0.14, i => { k.ring({ x: c.T[i].x, y: c.T[i].fy }, { r0: 8, r1: c.T[i].w * 0.8, col: '#ffd0dc', dur: 0.7, flat: true, layer: 'back', w: 4 }); warm(c.T[i], ACC.yukari, 12); k.impact(c, i, { sparks: false, grade: i === 0 ? 'heal' : null, gradeK: 0.7 }); });
    await k.wait(0.3); c.T.forEach((b, i) => { chev(b, RED); onParty(c, i, 'agi'); setTimeout(() => onParty(c, i, 'def'), 300 / k.spd()); });
  });
  th('junpei', 'slash', 'Brave Blade: one huge swing: the sword\'s arc cuts the whole screen from corner to corner, the Shadow is knocked into the sky with a home-run twinkle (always critical).', async c => {
    await ult(c, 'junpei', { pose: 'attack' }); const t = c.T[0];
    fx(0.5, (cc, u) => { const g = E.out(c01(u * 2)), a = out(u, 0.5); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = a * 0.6; cc.strokeStyle = RED; cc.lineWidth = 34; cc.beginPath(); cc.arc(t.x - t.w * 0.2, k.H * 1.1, k.H * 1.0, -2.4, -2.4 + 1.9 * g); cc.stroke(); cc.globalAlpha = a; cc.strokeStyle = calm() ? BONE : '#ffffff'; cc.lineWidth = 6; cc.stroke(); cc.restore(); });
    await k.wait(0.16); k.flash('#ffffff', 0.4, 0.2); land(c, 0, { stop: 140, punch: 1.3, shake: 1.3, grade: 'phys', gradeK: 1, gradeDur: 0.7 });
    fx(1.0, (cc, u) => { const x = lerp(t.x, k.W * 0.92, E.out(u)), y = lerp(t.y, 40, E.out(u)); star4(cc, x, y, 18 * (1 - u * 0.5), '#ffffff', bell(u)); });
  });
  th('mitsuru', 'ice', 'Bufudyne Execution: roses of ice bloom up under every Shadow and close round them; a finger-snap of white light, and they shatter one after another (Freeze).', async c => {
    await ult(c, 'mitsuru'); k.grade('ice', 2.6, 1);
    c.T.forEach((tg, i) => fx(1.5, (cc, u, tt) => { const o = E.back(c01(u * 2 - i * 0.1)), cl = c01((u - 0.5) / 0.3), a = out(u, 0.8); for (let p = 0; p < 8; p++) { const an = -Math.PI / 2 + (p - 3.5) * 0.36 * (1 - cl * 0.6); cc.save(); cc.translate(tg.x, tg.fy); cc.rotate(an + Math.PI / 2); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.75; cc.fillStyle = p % 2 ? 'rgba(223,231,234,.55)' : 'rgba(255,255,255,.6)'; cc.beginPath(); cc.ellipse(0, -tg.h * 0.45 * o, tg.w * 0.16, tg.h * 0.45 * o, 0, 0, TAU); cc.fill(); cc.restore(); } void tt; }));
    await k.wait(1.1); fx(0.25, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ffffff'; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(c.from.x, c.from.y); cc.lineTo(k.W, c.from.y - 40); cc.stroke(); }); k.flash('#ffffff', 0.35, 0.2);
    await k.each(c, 0.12, i => { const tg = c.T[i]; k.burst(tg.x, tg.y, 18, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', RED], min: 160, max: 480, s0: 3, s1: 8 }); land(c, i, { heavy: true, stop: 60, patch: 'frost', patchDur: 3.4 }); });
    k.punch(c.mid, 1); k.shake(1);
  });
  th('aigis', 'pierce', 'Orgia Mode: limiters off: heat lines glow up her frame, then a stream of gunfire hoses random Shadows while spent casings rain down; her attacks double for a while.', async c => {
    await ult(c, 'aigis', { pose: 'attack' }); const H = hitsOf(c);
    fx(0.9, (cc, u) => { cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = '#ff8a3d'; cc.lineWidth = 2; for (let i = 0; i < 5; i++) { cc.beginPath(); cc.moveTo(c.foot.x - 30 + i * 15, c.foot.y - 20); cc.lineTo(c.foot.x - 20 + i * 12, c.from.y - 40 - i * 10); cc.stroke(); } cc.restore(); });
    await k.wait(0.4); k.grade('phys', 2.2, 1);
    for (let j = 0; j < H.length; j++) { const i = H[j], tg = c.T[i]; for (let q = 0; q < k.pn(5); q++) k.travel(c.from, { x: tg.x + rnd(-20, 20), y: tg.y + rnd(-24, 24) }, { kind: 'needle', P: k.PAL.pierce, dur: 0.1, delay: q * 0.03, size: 7 }); for (let q = 0; q < k.pn(3); q++) k.emit({ shape: 'ash', blend: 'source-over', x: c.from.x, y: c.from.y, vx: rnd(-140, -40), vy: rnd(-200, -80), ay: 900, drag: 0.3, life: 0.8, size: 3, size1: 3, color: '#e9c27a', rot: rnd(0, TAU), vr: rnd(-20, 20) }); await k.wait(0.12); land(c, i, { heavy: true, stop: 25 }, false); await k.wait(0.06); }
    k.punch(c.mid, 0.8); k.shake(0.8); onParty(c, 0, 'atk');
  });
  th('ken', 'light', 'Kala\'s Judgment: a rain of spears of light falls on the row from the top of the screen, pinning each Shadow; a halo opens over the party and heals it.', async c => {
    await ult(c, 'ken', { pose: 'attack' }); k.grade('light', 2.4, 1);
    for (let i = 0; i < k.pn(18); i++) { const x = rnd(c.row.x0, c.row.x1), d = rnd(0, 0.6), y1 = c.row.fy - rnd(10, 80); fx(0.28, (cc, u) => spear(cc, x, lerp(-60, y1, E.in(u)), Math.PI / 2, 60, 1), { delay: d }); }
    await k.wait(0.45); await k.each(c, 0.12, i => { const tg = c.T[i]; fx(1.0, (cc, u) => spear(cc, tg.x, tg.y, Math.PI / 2 + 0.1, 70, out(u, 0.6))); land(c, i, { sheet: false, heavy: true, stop: 55, flash: 0.15, flashCol: BONE, patch: 'wax', patchDur: 3 }); });
    const pb = party(c); if (pb.length) { const cx = pb.reduce((s, b) => s + b.x, 0) / pb.length, cy = Math.min(...pb.map(b => b.y)) - pb[0].h * 0.55; fx(1.2, (cc, u) => k.halo(cc, cx, cy, 120, u, ACC.ken, bell(u), 0)); pb.forEach((b, i) => { warm(b, ACC.ken, 8); onParty(c, i, 'heal'); }); }
    k.punch(c.mid, 0.8);
  });
  th('koromaru', 'fire', 'Hellfire Howl: a howl goes out in rings you can see, then three hound heads of fire race across the row side by side, through every Shadow (Fear).', async c => {
    await ult(c, 'koromaru'); k.grade('fire', 2.4, 1);
    for (let i = 0; i < 4; i++) k.ring(c.from, { r0: 20, r1: 320, col: i % 2 ? '#ff8a3d' : BONE, dur: 0.7, w: 3, delay: i * 0.1 });
    await k.wait(0.5); const hit = new Set();
    await new Promise(res => fx(1.0, (cc, u, tt) => { const x = lerp(c.from.x, c.row.x1 + 80, E.inOut(u)); for (let h = 0; h < 3; h++) { const y = c.mid.y + (h - 1) * 50; for (let q = 0; q < 6; q++) k.flame(cc, x - q * 16, y + 10, 40 - q * 5, 12, tt + h + q, k.PAL.fire, 0.9 - q * 0.13); jaw(cc, x + 14, y - 8, 16, 0.6 + 0.4 * Math.sin(tt * 20 + h), 0, 0.95); } c.T.forEach((tg, i) => { if (!hit.has(i) && x >= tg.x) { hit.add(i); land(c, i, { heavy: true, stop: 50, patch: 'embers', patchDur: 3 }); } }); }, { end: res }));
    k.punch(c.mid, 1); k.shake(1.1);
  });
  th('shinjiro', 'strike', 'Castor\'s Charge: a dark rider and horse come at a gallop from behind him, a streak of black and red, and run the Shadow down; the floor caves under it.', async c => {
    await ult(c, 'shinjiro', { pose: 'attack' }); const t = c.T[0];
    await new Promise(res => fx(0.45, (cc, u, tt) => { const x = lerp(-80, t.x, E.in(u)), y = t.fy; cc.save(); cc.globalCompositeOperation = 'source-over'; for (let q = 0; q < 4; q++) { cc.globalAlpha = 0.9 - q * 0.2; cc.fillStyle = q ? '#2a0509' : INK; const ox = x - q * 40; cc.beginPath(); cc.ellipse(ox, y - 60, 60, 26, -0.1, 0, TAU); cc.fill(); cc.beginPath(); cc.moveTo(ox + 40, y - 70); cc.lineTo(ox + 80, y - 110); cc.lineTo(ox + 90, y - 96); cc.lineTo(ox + 56, y - 56); cc.fill(); for (let l = 0; l < 4; l++) { const ph = Math.sin(tt * 40 + l * 1.6) * 14; cc.fillRect(ox - 40 + l * 26 + ph, y - 40, 6, 40); } cc.beginPath(); cc.ellipse(ox - 4, y - 104, 12, 26, 0.2, 0, TAU); cc.fill(); } cc.strokeStyle = RED; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(x - 200, y - 60); cc.lineTo(x - 40, y - 60); cc.stroke(); cc.restore(); }, { end: res }));
    fx(1.6, (cc, u) => k.cracks(cc, t.x, t.fy, t.w * 1.3 * E.out(c01(u * 4)), 11, out(u, 0.7), '#cdbfb6'), { layer: 'back' });
    k.flash(BONE, 0.3, 0.2); land(c, 0, { stop: 150, punch: 1.4, shake: 1.4, grade: 'phys', gradeK: 1, gradeDur: 0.8 });
  });
  th('hanni', 'wind', 'Hundred Feathers: Âu Cơ opens her wings over the party, a hundred feathers whirl up in a vortex in front of her, then fly across the row like blades (party agility up).', async c => {
    await ult(c, 'hanni'); k.grade('wind', 2.4, 1);
    const pb = party(c); if (pb.length) { const cx = pb.reduce((s, b) => s + b.x, 0) / pb.length, cy = Math.min(...pb.map(b => b.y)) - 30; fx(2.2, (cc, u) => { const o = E.back(c01(u * 1.6)), a = bell(c01(u * 1.02)) * 0.85; wing(cc, cx - 20, cy, pb[0].h, o, -1, a); wing(cc, cx + 20, cy, pb[0].h, o, 1, a); }, { layer: 'back' }); }
    const n = k.pn(60), fs = Array.from({ length: n }, () => [rnd(0, TAU), rnd(20, 110), rnd(0.8, 1.4), rnd(c.mid.y - 80, c.mid.y + 70)]), vx = c.from.x + 120, hit = new Set();
    await new Promise(res => fx(1.7, (cc, u, tt) => { const go = E.in(c01((u - 0.45) / 0.45)); fs.forEach((f, j) => { const an = f[0] + tt * 6 * f[2], x = lerp(vx + Math.cos(an) * f[1], c.row.x1 + 120, go * (0.7 + j / n * 0.3)), y = lerp(c.mid.y + Math.sin(an) * f[1] * 0.5, f[3], go); feather(cc, x, y, 9, go > 0 ? Math.PI / 2 : an + Math.PI / 2, j % 3 ? BONE : '#e9d3b4', out(u, 0.9)); }); const front = lerp(vx, c.row.x1 + 120, go); c.T.forEach((tg, i) => { if (!hit.has(i) && go > 0 && front >= tg.x) { hit.add(i); land(c, i, { heavy: true, stop: 45, patch: 'petals', patchDur: 3 }); } }); }, { end: res }));
    pb.forEach((b, i) => { chev(b, RED); onParty(c, i, 'agi'); }); k.punch(c.mid, 0.8); k.shake(0.7);
  });
  th('yunjin', 'fire', 'The Road Home: a great bell tolls once over the field, a road of lanterns lights from her into the dark and burns through every Shadow, and a pale path rises for anyone who fell.', async c => {
    await ult(c, 'yunjin'); k.grade('fire', 2.6, 1);
    fx(1.4, (cc, u) => { const sw = Math.sin(u * 10) * 0.35 * (1 - u); bellShape(cc, c.mid.x, 70, 60, sw, bell(c01(u * 1.05))); for (let i = 0; i < 3; i++) { const ph = c01(u * 1.5 - i * 0.2); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = (1 - ph) * 0.7; cc.strokeStyle = GOLD; cc.lineWidth = 3; cc.beginPath(); cc.arc(c.mid.x, 90, 60 + ph * 300, 0.2, Math.PI - 0.2); cc.stroke(); } });
    await k.wait(0.6); await lanternRoad(c, false);
    party(c).forEach((b, i) => { fx(1.2, (cc, u) => { cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u) * 0.5; cc.fillStyle = BONE; cc.fillRect(b.x - 10, b.fy - b.h * 1.2 * E.out(u), 20, b.h * 1.2 * E.out(u)); }, { delay: i * 0.1 }); }); onParty(c, 2, 'revive');
    k.punch(c.mid, 1); k.shake(1);
  });
  th('hyein', 'ice', 'Magpie Bridge: magpies come flocking in and link wing to wing into a bridge over the row, stars in the river under it; frost falls through every Shadow and the party\'s guard goes up.', async c => {
    await ult(c, 'hyein'); k.grade('ice', 2.6, 1);
    const n = k.pn(16), x0 = c.row.x0 - 60, x1 = c.row.x1 + 60, top = Math.max(30, c.row.top - 70);
    fx(2.3, (cc, u, tt) => { const a = out(u, 0.85); for (let i = 0; i < n; i++) { const f = i / Math.max(1, n - 1), bx = lerp(x0, x1, f), by = top + 40 - Math.sin(f * Math.PI) * 60, arrive = E.out(c01(u * 2 - f * 0.6)), sx = lerp(i % 2 ? k.W + 60 : -60, bx, arrive), sy = lerp(-40, by, arrive); magpie(cc, sx, sy, 22, 0.5 + 0.5 * Math.sin(tt * 18 + i), i % 2 ? -1 : 1, a); } if (u > 0.4) for (let i = 0; i < 10; i++) star4(cc, lerp(x0, x1, (i * 0.37) % 1), top + 110 + (i % 3) * 14, 6 + (i % 2) * 4, '#ffffff', a * bell(c01((u - 0.4) * 2 + i * 0.05))); });
    await k.wait(1.2); for (let i = 0; i < k.pn(30); i++) k.emit({ shape: 'flake', x: rnd(x0, x1), y: top + 40, vx: rnd(-20, 20), vy: rnd(120, 220), ay: 0, drag: 0, life: 0.9, size: rnd(2, 4), size1: 2, color: '#ffffff', vr: 3, delay: rnd(0, 0.3) });
    await k.wait(0.3); await k.each(c, 0.1, i => land(c, i, { heavy: true, stop: 55, patch: 'frost', patchDur: 3.2 }));
    party(c).forEach((b, i) => { chev(b, '#dfe7ea'); onParty(c, i, 'def'); }); k.punch(c.mid, 0.8);
  });
  th('chaewon', 'wind', 'Head Count: numbers drop over everyone, party and Shadows; the metronome ticks, the Shadows\' numbers are knocked off to the back of the line, and a birth-wind rolls through them (party agility up).', async c => {
    await ult(c, 'chaewon'); const pb = party(c);
    fx(2.0, (cc, u) => { pb.forEach((b, i) => txt(cc, String(i + 1), b.x, b.y - b.h * 0.62, 30 * E.back(c01(u * 3 - i * 0.2)), i ? BONE : RED, out(u, 0.85))); c.T.forEach((tg, i) => { const knock = E.in(c01((u - 0.55) / 0.3)); txt(cc, String(pb.length + i + 1), tg.x + knock * 90, tg.y - tg.h * 0.62 - knock * 60, 30 * E.back(c01(u * 3 - 0.6 - i * 0.2)), BONE, out(u, 0.85) * (1 - knock * 0.7)); }); });
    fx(1.2, (cc, u) => { const an = Math.sin(u * Math.PI * 4) * 0.6, x = k.W * 0.5, y = k.H * 0.12; cc.save(); cc.translate(x, y + 60); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.strokeStyle = BONE; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(Math.sin(an) * 60, -Math.cos(an) * 60); cc.stroke(); cc.fillStyle = RED; cc.beginPath(); cc.arc(Math.sin(an) * 42, -Math.cos(an) * 42, 5, 0, TAU); cc.fill(); cc.restore(); });
    await k.wait(1.3); k.grade('wind', 2, 1); await k.sweep(c, 'gale', 0.9, i => land(c, i, { heavy: true, stop: 50, patch: 'petals', patchDur: 3 }));
    pb.forEach((b, i) => { chev(b, RED); onParty(c, i, 'agi'); }); k.punch(c.mid, 0.8); k.shake(0.7);
  });
  th('sakura', 'elec', 'Iwato Kagura: the stage floor draws itself in, spotlights sweep, Uzume\'s bells shake and her sleeves throw lightning in arcs, until a sun rises out of the cave behind the row (Shock, defense down).', async c => {
    await ult(c, 'sakura'); k.grade('elec', 2.6, 1);
    fx(2.4, (cc, u, tt) => { const a = bell(c01(u * 1.02)); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; cc.strokeStyle = BONE; cc.lineWidth = 1; for (let i = 0; i < 8; i++) { const f = i / 7; cc.beginPath(); cc.moveTo(lerp(c.row.x0 - 100, c.row.x1 + 100, f), k.H); cc.lineTo(lerp(c.mid.x - 60, c.mid.x + 60, f), c.row.fy - 30); cc.stroke(); } cc.restore(); for (let s = 0; s < 2; s++) { const x = c.mid.x + Math.sin(tt * 2.4 + s * 2) * (c.row.x1 - c.row.x0) * 0.5; spotlight(cc, c.mid.x + (s ? 140 : -140), x, c.row.fy, 60, a * 0.8); } if (u > 0.6) k.radial(cc, c.mid.x, c.row.top - 40, 220 * E.out((u - 0.6) * 2.5), '#fff6ea', a * 0.7, 'lighter', !calm()); }, { layer: 'back' });
    for (let j = 0; j < 4; j++) { await k.wait(0.25); const sd = j % 2 ? 1 : -1, pts = k.jag(c.from.x, c.from.y, c.mid.x + sd * 120, c.row.top - 30, 40, 5); fx(0.35, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u, 1.2, Math.min(1, u * 4))); fx(0.3, (cc, u) => bellShape(cc, c.from.x + sd * 30, c.from.y - 40, 14, Math.sin(u * 40) * 0.6, out(u, 0.5))); }
    await k.each(c, 0.1, i => { const tg = c.T[i], pts = k.jag(tg.x + rnd(-40, 40), -10, tg.x, tg.y, 30, 5); fx(0.36, (cc, u) => k.bolt(cc, pts, k.PAL.elec, 1 - u * 0.7, 1.4, Math.min(1, u * 5))); chev(tg, RED, 1.0, -1); land(c, i, { heavy: true, stop: 50, patch: 'static', patchDur: 3 }); });
    k.punch(c.mid, 0.9); k.shake(1);
  });
  th('kazuha', 'ice', 'Ryūsui: Benzaiten lets the river through: a long ribbon of water winds across the screen through every Shadow while biwa strings shimmer over it; it freezes, and the party stands behind it (defense up).', async c => {
    await ult(c, 'kazuha'); k.grade('ice', 2.6, 1);
    const x0 = c.from.x, x1 = c.row.x1 + 120, hit = new Set();
    await new Promise(res => fx(1.8, (cc, u, tt) => { const head = lerp(x0, x1, E.inOut(c01(u / 0.6))), fr = c01((u - 0.65) / 0.25), a = out(u, 0.88); cc.save(); cc.globalCompositeOperation = 'lighter'; for (let s = 0; s < 3; s++) { cc.globalAlpha = a * (0.5 - s * 0.12); cc.strokeStyle = fr > 0 ? '#ffffff' : (s ? '#dfe7ea' : '#ffffff'); cc.lineWidth = 26 - s * 8; cc.lineCap = 'round'; cc.beginPath(); for (let x = x0; x <= head; x += 10) cc.lineTo(x, c.mid.y + Math.sin(x * 0.012 + s * 0.4) * 70 + (1 - fr) * Math.sin(x * 0.05 + tt * 6) * 6); cc.stroke(); } cc.globalAlpha = a * 0.5; cc.strokeStyle = BONE; cc.lineWidth = 1; for (let s = 0; s < 4; s++) { const y = c.row.top - 50 + s * 8; cc.beginPath(); for (let x = x0; x <= head; x += 14) cc.lineTo(x, y + Math.sin(x * 0.2 + tt * 40 * (1 - fr)) * 2 * (1 - fr)); cc.stroke(); } cc.restore(); c.T.forEach((tg, i) => { if (!hit.has(i) && head >= tg.x) { hit.add(i); land(c, i, { heavy: true, stop: 45, patch: 'frost', patchDur: 3 }); } }); }, { end: res }));
    party(c).forEach((b, i) => { chev(b, '#dfe7ea'); onParty(c, i, 'def'); }); k.punch(c.mid, 0.8);
  });
  th('eunchae', 'light', 'My Own Luck (Theurgy): her parasol spins open over the field raining old coins, and gold veins crack across the floor under every Shadow until the gold breaks out (Disorient).', async c => {
    await ult(c, 'eunchae'); k.grade('light', 2.6, 1);
    fx(2.2, (cc, u, tt) => parasolTop(cc, c.mid.x, 70, (c.row.x1 - c.row.x0) * 0.28, E.back(c01(u * 2)), tt * 3, bell(c01(u * 1.02)) * 0.9));
    for (let i = 0; i < k.pn(26); i++) { const x = rnd(c.row.x0, c.row.x1), fl = rnd(0, 6), d = rnd(0.3, 1.1); fx(0.7, (cc, u) => coin(cc, x, lerp(70, c.row.fy, E.in(u)), 7, fl + u * 18, 1), { delay: d }); }
    fx(1.8, (cc, u) => { const g = E.out(c01((u - 0.3) / 0.4)), a = out(u, 0.8); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = '#f2d28c'; cc.lineWidth = 2.4; const pts = k.jag(c.row.x0, c.row.fy + 6, c.row.x1, c.row.fy + 2, 10, 4); k.path(cc, pts, g); cc.stroke(); cc.restore(); }, { layer: 'back' });
    await k.wait(1.0); await k.each(c, 0.14, i => { const tg = c.T[i]; fx(0.6, (cc, u) => { const w = tg.w * 0.35; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = bell(u); cc.fillStyle = calm() ? 'rgba(242,210,140,.6)' : '#fff8dc'; cc.fillRect(tg.x - w, 0, w * 2, tg.fy); }); land(c, i, { sheet: false, heavy: true, stop: 55, patch: 'wax', patchDur: 3 }); });
    k.punch(c.mid, 0.9); k.shake(0.8);
  });

  /* ── Reduced motion: the caster's mark fades in at the hand, then softly over each target; nothing moves ── */
  const still = (who, id) => async (c, kk) => {
    const P = ACC[who] || ACC.solar, s = Math.max(16, (c.from && c.from.r) || 22) * 1.6, n = artOf(id, SIG[id] ? SIG[id].who : who);
    const mk = kk.S().skinFx !== false;
    if (c.from && mk) sheet('mark-' + who, c.from.x, c.from.y, s * 3, 0.6, { frame: 2 });
    if (n) c.T.forEach((t, i) => sheet(n, t.x, t.y, hitSize(t, n.endsWith('-theurgy')), 0.6, { frame: 2, a: 0.85, delay: 0.45 }));
    if (mk) kk.add({ dur: 0.6, draw(cc, u) { const a = bell(u); cc.save(); cc.translate(c.from.x, c.from.y); cc.globalAlpha = a; try { (MARK[who] || MARK.solar)(cc, s, 0.9, 0, P); } finally { cc.restore(); } } });
    await kk.wait(0.45);
    c.T.forEach((t, i) => { kk.add({ dur: 0.6, draw(cc, u) { const a = bell(u) * 0.7; kk.radial(cc, t.x, t.y, Math.max(46, t.w * 0.6), P.mid, a); cc.save(); cc.translate(t.x, t.y - t.h * 0.1); cc.globalAlpha = a * 0.6; try { (MARK[who] || MARK.solar)(cc, s * 0.9, 0.9, 0, P); } finally { cc.restore(); } } }); c.onHit(i, false); });
    await kk.wait(0.6);
  };

  // golden_rope and daybreak set c.data.rope / read c.by; daybreak's mark follows its caster (Solar or Eunchae)
  return {
    has: id => !!SIG[id], get: id => SIG[id] || null, theurgy: who => TH[who] || null, ids: Object.keys(SIG), theurgies: Object.keys(TH),
    still, marks: Object.keys(MARK), acc: ACC,
    setArt: on => { artOn = !!on; }, get artOn() { return artOn; }, artOf,
    preload: (id, who) => { img(artOf(id, who)); if (who) img('mark-' + who); if (id === 'daybreak') img('mark-eunchae'); }, art: () => Object.keys(imgs).map(n => ({ n, ok: ready(imgs[n]), bad: !!imgs[n].bad })),
    ailAt: (box, id, rope) => ailFx({ T: [box], data: { ail: id, rope: !!rope } }, 0, null),
    // Dec 23, for fx-more.js (demo 175): a fighter's mark drawn at (0, 0) of cc, her wind-up and Theurgy opening, the shapes
    mark: (cc, who, s, u, t) => (MARK[who] || MARK.solar)(cc, s, u, t, ACC[who] || ACC.solar), hasMark: who => !!MARK[who],
    wind, ult, ailFx: (c, i) => ailFx(c, i, c.P),
    shapes: { fly, txt, hexPath, star4, crescent, feather, bellShape, lantern, fanShape, parasolTop, coin, shuttle, brackets, aperture, spotlight, magpie, baseball, reticle, wing, noteGlyph, heart, wave, cord, loops, jaw, axe, spear }
  };
})();
