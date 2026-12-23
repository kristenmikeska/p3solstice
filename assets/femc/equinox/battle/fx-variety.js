/* Equinox skill effects, the Variety pass (Dec 22 2026; demo 174 mockups/equinox-ideas/signature-fx.html, take C, approved with
   the signature effects). Demo 173 (fx-revamp.js) gave every element two takes per tier, A and B; this file adds a third, C, for
   all thirteen (fire, ice, elec, wind, light, dark, almighty, slash, strike, pierce, heal, buff, fear) at all three tiers, through
   FemcFXRevamp.register(el, fn, 'C'), so a shared skill the revamp takes picks A, B or C at random. In the game only the damage
   elements are reached (the revamp takes plain damage skills); heal / buff / fear C are registered for later.
   Same rules as 173: Kat's sheet still plays at every impact (kit.impact), the same wind-up (kit.windup), and every take obeys
   the settings through the kit (reduced motion and Rush never reach here; Performance cuts the particles through kit.pn / burst;
   Reduce flashes softens through kit.flash / radial; screen shake through kit.shake). Loaded after fx-revamp.js by
   femc-battle.html's Equinox line; nothing without window.FemcFXRevamp. The demo keeps its own copy in mockups/. */
(() => {
  'use strict';
  const RV = window.FemcFXRevamp; if (!RV || !RV.register) return;
  const k = RV.kit, { TAU, rnd, pick, c01, lerp, E, rgba, bell } = k;
  const out = (u, a = 0.7) => 1 - E.in(c01((u - a) / (1 - a))); // fade out over the last part
  const C = (el, fn) => RV.register(el, fn, 'C');
  const calm = () => k.S().calm;
  // something that flies a curve from a to b, drawn by fn(cc, x, y, u, t, ang); resolves on arrival
  function fly(a, b, dur, fn, o = {}) {
    const arc = o.arc || 0, mx = (a.x + b.x) / 2 + (o.dx || 0), my = (a.y + b.y) / 2 + arc * Math.hypot(b.x - a.x, b.y - a.y);
    const at = u => { const v = 1 - u; return [v * v * a.x + 2 * v * u * mx + u * u * b.x, v * v * a.y + 2 * v * u * my + u * u * b.y]; };
    let px = a.x, py = a.y;
    return new Promise(res => k.add({ dur, delay: o.delay, end: res, draw(cc, u, t) { const e = o.ease ? o.ease(u) : u, [x, y] = at(e); const an = Math.atan2(y - py, x - px); px = x; py = y; fn(cc, x, y, u, t, an); } }));
  }
  const spiky = (cc, x, y, r0, r1, n, rot) => { cc.beginPath(); for (let i = 0; i <= n * 2; i++) { const an = rot + i / (n * 2) * TAU, r = i % 2 ? r0 : r1; cc.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } cc.closePath(); };

  /* ── Fire C: a moth of flame · a crown of fire closing in · a pyre line ── */
  C('fire', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    if (c.tier === 1) { // a coffin moth made of flame flutters to it and bursts
      await fly(c.from, t, 0.6, (cc, x, y, u, tt) => {
        const fl = Math.sin(tt * 38) * 0.6 + 0.4, s = 10;
        cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1;
        [-1, 1].forEach(sd => { cc.save(); cc.translate(x, y); cc.scale(sd, 1); cc.rotate(-0.5 * fl); cc.fillStyle = rgba(P.mid, 0.75); cc.beginPath(); cc.ellipse(s * 0.9, -s * 0.3, s, s * 0.55, -0.4, 0, TAU); cc.fill(); cc.fillStyle = rgba(P.deep, 0.8); cc.beginPath(); cc.ellipse(s * 0.7, s * 0.45, s * 0.6, s * 0.35, 0.5, 0, TAU); cc.fill(); cc.restore(); });
        k.radial(cc, x, y, 22, P.core, 0.8, 'lighter', true);
        if (Math.random() < 0.5) k.emit({ x, y, vx: rnd(-30, 30), vy: rnd(-60, -10), life: 0.5, size: rnd(1.4, 2.6), size1: 0.3, color: pick([P.mid, P.deep]) });
      }, { arc: -0.25, dx: 40, ease: u => u + Math.sin(u * TAU * 2) * 0.04 });
      k.burst(t.x, t.y, 14, { color: [P.mid, P.deep, P.core], min: 90, max: 320, ay: -120 });
      k.impact(c, 0, { small: true, stop: 40, patch: 'embers', patchDur: 1.4, grade: 'fire', gradeK: 0.35 });
    } else if (c.tier === 2) { // a crown of flame round its feet, closing in, then leaping up together
      const n = 10;
      k.add({ dur: 1.1, layer: 'back', draw(cc, u, tt) { const r = lerp(1, 0.35, E.inOut(c01(u / 0.55))), up = 1 + 2.4 * E.out(c01((u - 0.55) / 0.2)); for (let i = 0; i < n; i++) { const an = i / n * TAU, x = t.x + Math.cos(an) * t.w * 0.6 * r, y = t.fy + Math.sin(an) * t.w * 0.15 * r; k.flame(cc, x, y, 26 * up, 9, tt + i, P, out(u, 0.75)); } } });
      await k.wait(0.6); k.pillar(t, P, { dur: 0.7, w: 0.3, flames: true });
      k.impact(c, 0, { stop: 75, punch: 0.6, patch: 'scorch', grade: 'fire', gradeK: 0.7 });
    } else { // a pyre: a line of fire runs out from the middle both ways, a tongue of flame under each Shadow as it arrives
      k.grade('fire', 1.8, 1);
      const cx = c.mid.x, half = (c.row.x1 - c.row.x0) / 2, hit = new Set();
      await new Promise(res => k.add({ dur: 1.1, end: res, draw(cc, u, tt) {
        const reach = half * E.out(c01(u / 0.6)), a = out(u, 0.8);
        for (let x = cx - reach; x <= cx + reach; x += 16) k.flame(cc, x, c.row.fy + 4, 22 + 10 * Math.sin(x * 0.07 + tt * 9), 8, tt + x, P, a * 0.8);
        c.T.forEach((tg, i) => { if (Math.abs(tg.x - cx) <= reach && !hit.has(i)) { hit.add(i); k.pillar(tg, P, { dur: 0.75, w: 0.32, flames: true }); k.impact(c, i, { heavy: true, stop: 50, patch: 'embers', patchDur: 3 }); } });
      } }));
      k.punch(c.mid, 0.8); k.shake(1);
    }
  });

  /* ── Ice C: hoarfrost blooming · a chandelier of ice falls · the floor freezes over ── */
  const frostTree = (cc, x, y, len, an, d, grow, a) => { if (d <= 0 || grow <= 0) return; const L = len * Math.min(1, grow), x2 = x + Math.cos(an) * L, y2 = y + Math.sin(an) * L; cc.globalAlpha = a; cc.beginPath(); cc.moveTo(x, y); cc.lineTo(x2, y2); cc.stroke(); if (grow > 1) { frostTree(cc, x2, y2, len * 0.62, an - 0.6, d - 1, grow - 1, a); frostTree(cc, x2, y2, len * 0.62, an + 0.6, d - 1, grow - 1, a); frostTree(cc, x2, y2, len * 0.5, an, d - 1, grow - 1, a * 0.9); } };
  C('ice', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const crystal = (tg, dur, delay = 0) => k.add({ dur, delay, draw(cc, u) { const g = E.back(c01(u * 3)), a = out(u, 0.6), w = tg.w * 0.45 * g, h = tg.h * 0.62 * g; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.5; cc.fillStyle = 'rgba(223,231,234,.4)'; cc.beginPath(); cc.moveTo(tg.x, tg.fy - h * 1.3); cc.lineTo(tg.x + w, tg.fy - h * 0.6); cc.lineTo(tg.x + w * 0.7, tg.fy); cc.lineTo(tg.x - w * 0.7, tg.fy); cc.lineTo(tg.x - w, tg.fy - h * 0.6); cc.closePath(); cc.fill(); cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1.6; cc.stroke(); if (u > 0.5) k.cracks(cc, tg.x, tg.y, tg.w * 0.5 * E.out((u - 0.5) * 2), 6, a); } });
    if (c.tier === 1) { // hoarfrost branches grow across it
      const roots = [[-0.3, 0.2, -2.2], [0.25, 0.1, -0.9], [0, -0.2, -1.6]];
      k.add({ dur: 1.0, draw(cc, u) { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = '#f6efe9'; cc.lineWidth = 1.3; cc.lineCap = 'round'; roots.forEach(r => frostTree(cc, t.x + r[0] * t.w, t.y + r[1] * t.h, t.w * 0.22, r[2], 4, u * 5, out(u))); k.radial(cc, t.x, t.y, t.w * 0.5, '#dfe7ea', 0.35 * bell(u)); } });
      await k.wait(0.45); k.impact(c, 0, { small: true, stop: 40, patch: 'frost', patchDur: 1.6, grade: 'ice', gradeK: 0.35 });
    } else if (c.tier === 2) { // a chandelier of ice comes down out of the dark, swings once, drops and shatters
      const top = -20, hang = t.y - t.h * 0.8;
      await new Promise(res => k.add({ dur: 0.75, end: res, draw(cc, u, tt) {
        const y = u < 0.55 ? lerp(top, hang, E.out(u / 0.55)) : lerp(hang, t.y, E.in((u - 0.55) / 0.45)), sw = u < 0.55 ? Math.sin(u * 18) * 0.12 * (1 - u) : 0;
        cc.save(); cc.translate(t.x, y); cc.rotate(sw); cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = 'rgba(246,239,233,.6)'; cc.lineWidth = 1; if (u < 0.55) { cc.beginPath(); cc.moveTo(0, -y); cc.lineTo(0, 0); cc.stroke(); }
        cc.strokeStyle = '#ffffff'; cc.lineWidth = 2; cc.beginPath(); cc.ellipse(0, 0, 34, 9, 0, 0, TAU); cc.stroke();
        for (let i = 0; i < 7; i++) { const x = (i - 3) * 10, L = 18 + (i % 2) * 14; cc.fillStyle = 'rgba(223,231,234,.8)'; cc.beginPath(); cc.moveTo(x - 3, 4); cc.lineTo(x, 4 + L); cc.lineTo(x + 3, 4); cc.fill(); }
        cc.restore(); k.radial(cc, t.x, y, 40, '#dfe7ea', 0.5); void tt;
      } }));
      k.burst(t.x, t.y, 22, { shape: 'shard', blend: 'source-over', color: ['#ffffff', '#dfe7ea', '#8ea4ad'], min: 160, max: 460, s0: 3, s1: 7 });
      k.impact(c, 0, { stop: 80, punch: 0.7, shake: 0.4, patch: 'frost', grade: 'ice', gradeK: 0.7 });
    } else { // the floor freezes over from her side; each Shadow is sealed in a crystal and cracks
      k.grade('ice', 2.2, 1);
      const x0 = c.from.x, x1 = c.row.x1;
      k.add({ dur: 2.2, layer: 'back', draw(cc, u) { const x = lerp(x0, x1, E.out(c01(u / 0.4))), a = out(u, 0.75); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.45; const g = cc.createLinearGradient(x0, 0, x, 0); g.addColorStop(0, 'rgba(223,231,234,.1)'); g.addColorStop(1, 'rgba(255,255,255,.5)'); cc.fillStyle = g; cc.fillRect(x0, c.row.fy - 10, x - x0, 30); cc.globalAlpha = a; cc.strokeStyle = '#ffffff'; cc.lineWidth = 1; for (let i = 0; i < 9; i++) { const px = lerp(x0, x, i / 8); cc.beginPath(); cc.moveTo(px, c.row.fy + 6); cc.lineTo(px + 18, c.row.fy - 4); cc.stroke(); } } });
      await k.wait(0.45);
      await k.each(c, 0.2, i => { crystal(c.T[i], 1.0); k.impact(c, i, { heavy: true, stop: 50, patch: 'frost', patchDur: 3.2 }); });
      k.punch(c.mid, 0.6); k.shake(0.6);
    }
  });

  /* ── Elec C: a ball of red static orbits and snaps in · a lightning tree grows up · a thunderhead's barrage ── */
  C('elec', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const strike = (tg, w = 1, delay = 0) => { const pts = k.jag(tg.x + rnd(-40, 40), -10, tg.x, tg.y, 44, 5); k.add({ dur: 0.3, delay, draw(cc, u) { k.bolt(cc, pts, P, 1 - u * 0.8, w, Math.min(1, u * 5)); } }); };
    if (c.tier === 1) {
      await new Promise(res => k.add({ dur: 0.6, end: res, draw(cc, u, tt) { const an = u * TAU * 1.6, r = lerp(t.w * 0.7, 6, E.in(u)), x = t.x + Math.cos(an) * r, y = t.y + Math.sin(an) * r * 0.45; k.radial(cc, x, y, 16, P.mid, 1, 'lighter', true); const pts = k.jag(x, y, x + rnd(-14, 14), y + rnd(-14, 14), 6, 2); k.bolt(cc, pts, P, 0.8, 0.4); void tt; } }));
      for (let i = 0; i < 4; i++) { const an = rnd(0, TAU), pts = k.jag(t.x, t.y, t.x + Math.cos(an) * 40, t.y + Math.sin(an) * 30, 10, 3); k.add({ dur: 0.22, draw(cc, u) { k.bolt(cc, pts, P, 1 - u, 0.6); } }); }
      k.impact(c, 0, { small: true, stop: 40, flash: 0.18, flashCol: '#ff5a5f', patch: 'static', patchDur: 1.2, grade: 'elec', gradeK: 0.4, gradeDur: 0.5 });
    } else if (c.tier === 2) { // a tree of lightning grows up out of the floor under it, then the whole tree comes down on it
      const trunk = k.jag(t.x, t.fy, t.x + rnd(-10, 10), t.fy - t.h * 1.6, 18, 4), branches = [];
      for (let i = 2; i < trunk.length - 1; i += 3) { const p = trunk[i], an = -Math.PI / 2 + (i % 2 ? 0.9 : -0.9); branches.push([i / trunk.length, k.jag(p[0], p[1], p[0] + Math.cos(an) * 50, p[1] + Math.sin(an) * 50, 10, 3)]); }
      k.add({ dur: 0.75, draw(cc, u) { const g = c01(u / 0.5), a = out(u, 0.7); k.bolt(cc, trunk, P, a, 1.2, g); branches.forEach(([f, b]) => { if (g > f) k.bolt(cc, b, P, a * 0.8, 0.6, c01((g - f) * 4)); }); } });
      await k.wait(0.45); strike(t, 1.6);
      k.impact(c, 0, { stop: 80, punch: 0.6, flash: 0.35, flashCol: '#ff5a5f', patch: 'static', grade: 'elec', gradeK: 0.7, gradeDur: 0.6 });
    } else { // a red thunderhead gathers over the row, then a barrage of bolts falls at random
      k.grade('elec', 2, 1);
      k.add({ dur: 2.1, draw(cc, u, tt) { const a = bell(c01(u * 1.1)) * 0.9; cc.globalCompositeOperation = 'source-over'; for (let i = 0; i < 9; i++) { const x = lerp(c.row.x0, c.row.x1, i / 8), y = 18 + Math.sin(i * 2.1 + tt) * 8; cc.globalAlpha = a; cc.fillStyle = i % 2 ? '#1a0507' : '#2a0509'; cc.beginPath(); cc.ellipse(x, y, 80, 38, 0, 0, TAU); cc.fill(); } if (Math.random() < 0.25 && !calm()) k.radial(cc, rnd(c.row.x0, c.row.x1), 30, 90, '#d7102c', a * 0.6); } });
      await k.wait(0.55);
      const order = [0, 1, 2].slice(0, c.T.length).sort(() => Math.random() - 0.5), extra = k.pn(6);
      for (let n = 0; n < order.length + extra; n++) {
        const i = n < order.length ? order[n] : Math.floor(Math.random() * c.T.length);
        strike(c.T[i], n < order.length ? 1.5 : 0.8);
        if (n < order.length) k.impact(c, i, { heavy: true, stop: 40, flash: 0.2, flashCol: '#ffffff', patch: 'static', patchDur: 2.6 });
        else k.burst(c.T[i].x, c.T[i].y, 5, { color: [P.mid, P.core], min: 80, max: 240 });
        await k.wait(0.09);
      }
      k.punch(c.mid, 0.9); k.shake(1.2);
    }
  });

  /* ── Wind C: a spiral of petals and ash · a downdraft · three twisters march across ── */
  C('wind', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const twist = (cc, x, fy, h, s, tt, a) => { cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; for (let i = 0; i < 8; i++) { const y = fy - i * h / 8, r = (8 + i * 6) * s; cc.globalAlpha = a * (0.4 + i * 0.06); cc.strokeStyle = i % 3 ? P.mid : P.core; cc.lineWidth = 1.4; cc.beginPath(); cc.ellipse(x + Math.sin(tt * 7 + i) * 5, y, r, r * 0.25, 0, tt * 13 + i, tt * 13 + i + 4.2); cc.stroke(); } };
    if (c.tier === 1) { // petals and ash spiral in on it
      for (let i = 0; i < k.pn(26); i++) { const an0 = rnd(0, TAU), r0 = t.w * rnd(0.7, 1.1), col = pick(['#8f0b1f', '#f6efe9', '#4a3a36']), d = rnd(0, 0.15);
        k.add({ dur: 0.7, delay: d, draw(cc, u) { const an = an0 + u * 7, r = r0 * (1 - E.in(u)), x = t.x + Math.cos(an) * r, y = t.y + Math.sin(an) * r * 0.5; cc.save(); cc.translate(x, y); cc.rotate(an * 2); cc.globalAlpha = out(u, 0.85); cc.globalCompositeOperation = 'source-over'; cc.fillStyle = col; cc.beginPath(); cc.ellipse(0, 0, 4, 1.8, 0, 0, TAU); cc.fill(); cc.restore(); } }); }
      await k.wait(0.6); k.impact(c, 0, { small: true, stop: 35, grade: 'wind', gradeK: 0.4 });
    } else if (c.tier === 2) { // a downdraft: streaks fall on it and a pressure ring flattens out along the floor
      k.add({ dur: 0.6, draw(cc, u) { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = P.core; cc.lineWidth = 1.4; for (let i = 0; i < 12; i++) { const x = t.x + (i - 5.5) * t.w * 0.09, y = lerp(-40, t.fy, E.in(c01(u * 1.4 - i * 0.03))); cc.globalAlpha = 0.7 * out(u); cc.beginPath(); cc.moveTo(x, y - 70); cc.lineTo(x, y); cc.stroke(); } } });
      await k.wait(0.42); k.ring({ x: t.x, y: t.fy }, { r0: 10, r1: t.w * 1.3, col: P.core, dur: 0.5, flat: true, w: 4, layer: 'back' }); k.ring({ x: t.x, y: t.fy }, { r0: 10, r1: t.w * 0.9, col: P.deep, dur: 0.6, flat: true, w: 6, layer: 'back', delay: 0.05 });
      k.impact(c, 0, { stop: 70, punch: 0.6, shake: 0.4, grade: 'wind', gradeK: 0.7, patch: 'petals', patchDur: 2 });
    } else { // three twisters walk across the row from her side; each Shadow is hit as one passes
      k.grade('wind', 2, 1);
      const hit = new Set(), x0 = c.row.x0 - 40, x1 = c.row.x1 + 40;
      await new Promise(res => k.add({ dur: 1.4, end: res, draw(cc, u, tt) {
        for (let j = 0; j < 3; j++) { const x = lerp(x0, x1, E.inOut(c01(u * 1.25 - j * 0.12))); twist(cc, x, c.row.fy, c.row.fy - c.row.top + 40, 1.2 - j * 0.15, tt + j, out(u, 0.85)); if (j === 0) c.T.forEach((tg, i) => { if (!hit.has(i) && x >= tg.x) { hit.add(i); k.impact(c, i, { heavy: true, stop: 40, patch: 'petals', patchDur: 3 }); } }); }
      } }));
      k.punch(c.mid, 0.6); k.shake(0.5);
    }
  });

  /* ── Light C: a grave cross of light · a rose window that breaks · light rain that becomes columns ── */
  C('light', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const lhit = (i, o) => { const tg = c.T[i]; k.burst(tg.x, tg.y, o.heavy ? 16 : 9, { shape: 'petal', blend: 'source-over', color: ['#f6efe9', '#e9d3b4', '#ffffff'], min: 80, max: 280, ay: 120, s0: 3, s1: 6, size1: 2 }); k.impact(c, i, Object.assign({ sheet: false, flashCol: '#f6efe9' }, o)); };
    const column = (tg, dur) => k.add({ dur, draw(cc, u) { const a = bell(u), w = tg.w * 0.4; const g = cc.createLinearGradient(tg.x - w, 0, tg.x + w, 0); g.addColorStop(0, rgba(P.mid, 0)); g.addColorStop(0.5, rgba(calm() ? P.mid : P.core, 0.8)); g.addColorStop(1, rgba(P.mid, 0)); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.fillStyle = g; cc.fillRect(tg.x - w, 0, w * 2, tg.fy); } });
    if (c.tier === 1) { // a cross of bone light is cut into the air over it, down then across, like a grave marker
      k.add({ dur: 0.9, draw(cc, u) { const v = E.out(c01(u / 0.35)), h = E.out(c01((u - 0.3) / 0.3)), a = out(u, 0.6), x = t.x, y = t.y - t.h * 0.1, L = t.h * 0.6; cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; [[8, rgba(P.deep, 0.6)], [3, P.core]].forEach(([w, col]) => { cc.globalAlpha = a; cc.strokeStyle = col; cc.lineWidth = w; cc.beginPath(); cc.moveTo(x, y - L / 2); cc.lineTo(x, y - L / 2 + L * v); if (h > 0) { cc.moveTo(x - L * 0.3, y - L * 0.18); cc.lineTo(x - L * 0.3 + L * 0.6 * h, y - L * 0.18); } cc.stroke(); }); k.radial(cc, x, y, L * 0.6, P.mid, a * 0.4); } });
      await k.wait(0.55); lhit(0, { stop: 40, flash: 0.15, patch: 'wax', patchDur: 1.6, grade: 'light', gradeK: 0.35 });
    } else if (c.tier === 2) { // a rose window of bone and red glass forms over it, then breaks
      const segs = 12;
      k.add({ dur: 1.05, draw(cc, u) { const g = E.back(c01(u * 2.2)), br = c01((u - 0.55) * 3), r = t.w * 0.5 * g, a = out(u, 0.75); cc.save(); cc.translate(t.x, t.y - t.h * 0.15); cc.globalAlpha = a;
        for (let i = 0; i < segs; i++) { const a0 = i / segs * TAU, a1 = (i + 1) / segs * TAU, d = br * 30 * (1 + (i % 3)); cc.save(); cc.translate(Math.cos((a0 + a1) / 2) * d, Math.sin((a0 + a1) / 2) * d + br * br * 60); cc.globalCompositeOperation = 'source-over'; cc.fillStyle = i % 2 ? 'rgba(246,239,233,.55)' : 'rgba(215,16,44,.5)'; cc.beginPath(); cc.moveTo(0, 0); cc.arc(0, 0, r, a0, a1); cc.closePath(); cc.fill(); cc.strokeStyle = '#0a0304'; cc.lineWidth = 2; cc.stroke(); cc.restore(); }
        cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = rgba(P.core, 0.9); cc.lineWidth = 2; cc.beginPath(); cc.arc(0, 0, r * 0.3 * (1 - br), 0, TAU); cc.stroke(); cc.restore(); k.radial(cc, t.x, t.y, r * 1.2, P.mid, a * 0.35); } });
      await k.wait(0.6); k.burst(t.x, t.y - t.h * 0.15, 18, { shape: 'shard', blend: 'source-over', color: ['#f6efe9', '#d7102c', '#ffffff'], min: 140, max: 420, s0: 3, s1: 7 });
      lhit(0, { stop: 75, punch: 0.6, flash: 0.3, patch: 'petals', grade: 'light', gradeK: 0.7 });
    } else { // bone-white motes rain over the row; where they settle under each Shadow, a column of light goes up
      k.grade('light', 2.2, 1);
      for (let i = 0; i < k.pn(40); i++) k.emit({ shape: pick(['petal', 'glow']), blend: 'source-over', x: rnd(c.row.x0, c.row.x1), y: rnd(-40, 20), vx: rnd(-15, 15), vy: rnd(90, 170), ay: 0, drag: 0, life: rnd(1.2, 1.8), size: rnd(2.5, 5), size1: 2, color: pick(['#f6efe9', '#e9d3b4']), rot: rnd(0, TAU), vr: rnd(-3, 3), delay: rnd(0, 0.5), fadeIn: 0.15 });
      await k.wait(0.8);
      await k.each(c, 0.17, i => { column(c.T[i], 0.6); lhit(i, { heavy: true, stop: 50, flash: 0.18, patch: 'wax', patchDur: 3 }); });
      k.punch(c.mid, 0.7); k.shake(0.5);
    }
  });

  /* ── Dark C: a black candle snuffed, its smoke crawling in · an ink mouth bites · an eclipse rains ink ── */
  C('dark', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const smoke = (x0, y0, tg, dur) => { const s = Array.from({ length: 5 }, () => rnd(0, TAU)); k.add({ dur, draw(cc, u, tt) { cc.globalCompositeOperation = 'source-over'; cc.lineCap = 'round'; s.forEach((ph, j) => { cc.globalAlpha = out(u, 0.7) * 0.8; cc.strokeStyle = j % 2 ? '#0a0304' : '#2a0509'; cc.lineWidth = 6 - j * 0.6; cc.beginPath(); for (let i = 0; i <= 16; i++) { const f = i / 16 * E.out(c01(u * 1.6)), x = lerp(x0, tg.x, f) + Math.sin(f * 9 + tt * 4 + ph) * 18 * (1 - f), y = lerp(y0, tg.y, f) - Math.sin(f * Math.PI) * 50; if (i === 0) cc.moveTo(x, y); else cc.lineTo(x, y); } cc.stroke(); }); } }); };
    const drips = (tg, n, dur) => { for (let i = 0; i < k.pn(n); i++) k.emit({ shape: 'drop', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.4, tg.w * 0.4), y: rnd(-20, 30), vx: 0, vy: rnd(200, 360), ay: 600, drag: 0, life: dur, size: rnd(2, 4), size1: 1.5, color: pick(['#0a0304', '#2a0509', '#8f0b1f']), delay: rnd(0, 0.5) }); };
    if (c.tier === 1) { // a black candle beside it; its flame is pinched out and the smoke crawls into the Shadow
      const cx = t.x - t.w * 0.55;
      k.add({ dur: 1.2, layer: 'back', draw(cc, u, tt) { k.candle(cc, cx, t.fy, 46, tt, k.PAL.fire, out(u, 0.8), u < 0.3 ? 1 : 0); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 0.6 * out(u, 0.8); cc.fillStyle = '#0a0304'; cc.fillRect(cx - 7, t.fy - 46, 14, 46); } });
      await k.wait(0.36); smoke(cx, t.fy - 50, t, 0.8); await k.wait(0.5);
      k.impact(c, 0, { small: true, stop: 40, patch: 'ink', patchDur: 1.6, grade: 'dark', gradeK: 0.35 });
    } else if (c.tier === 2) { // an ink mouth opens round it, teeth and all, and bites shut
      k.add({ dur: 0.9, draw(cc, u) { const op = u < 0.5 ? E.out(u / 0.5) : 1 - E.in(c01((u - 0.5) / 0.12)), a = out(u, 0.7), w = t.w * 0.75, h = t.h * 0.55 * op + 6; cc.save(); cc.translate(t.x, t.y); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over';
        [-1, 1].forEach(sd => { cc.fillStyle = '#0a0304'; cc.beginPath(); cc.moveTo(-w, 0); cc.quadraticCurveTo(0, sd * (h + 50), w, 0); cc.lineTo(w, sd * 12); cc.quadraticCurveTo(0, sd * (h + 20), -w, sd * 12); cc.closePath(); cc.fill(); cc.fillStyle = '#f6efe9'; for (let i = 0; i < 7; i++) { const x = lerp(-w * 0.8, w * 0.8, i / 6), y = sd * (h * 0.55) * Math.cos((i / 6 - 0.5) * 2.4); cc.beginPath(); cc.moveTo(x - 6, y); cc.lineTo(x, y - sd * 16); cc.lineTo(x + 6, y); cc.fill(); } });
        cc.restore(); } });
      await k.wait(0.58); k.burst(t.x, t.y, 16, { shape: 'drop', blend: 'source-over', color: ['#0a0304', '#2a0509', '#8f0b1f'], min: 140, max: 380, ay: 500 });
      k.impact(c, 0, { stop: 85, punch: 0.7, shake: 0.5, patch: 'ink', grade: 'dark', gradeK: 0.7 });
    } else { // an eclipse: a black sun with a red corona over the row, and ink rains down on each
      k.grade('dark', 2.3, 1);
      const cx = c.mid.x, cy = Math.max(60, c.row.top - 40), R = (c.row.x1 - c.row.x0) * 0.13;
      k.add({ dur: 2.1, draw(cc, u, tt) { const a = bell(c01(u * 1.05)); k.radial(cc, cx, cy, R * 2.4, '#d7102c', a * 0.6, 'lighter', !calm()); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a * 0.8; cc.strokeStyle = '#ff5a5f'; cc.lineWidth = 2; for (let i = 0; i < 24; i++) { const an = i / 24 * TAU + tt * 0.3, L = R * (1.15 + 0.25 * Math.sin(i * 3 + tt * 5)); cc.beginPath(); cc.moveTo(cx + Math.cos(an) * R, cy + Math.sin(an) * R); cc.lineTo(cx + Math.cos(an) * L, cy + Math.sin(an) * L); cc.stroke(); } cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.fillStyle = '#0a0304'; cc.beginPath(); cc.arc(cx, cy, R * E.out(c01(u * 3)), 0, TAU); cc.fill(); } });
      await k.wait(0.7);
      await k.each(c, 0.16, i => { drips(c.T[i], 14, 0.5); k.patch(c.T[i], 'ink', 3); k.impact(c, i, { heavy: true, stop: 50 }); });
      k.punch(c.mid, 0.8); k.shake(0.9);
    }
  });

  /* ── Almighty C: a red needle and a ripple · a seal that collapses · a red seam rips the row ── */
  C('almighty', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const ripple = (x, y, n, s) => { for (let i = 0; i < n; i++) k.ring({ x, y }, { r0: 6, r1: s * (1 + i * 0.4), col: i % 2 ? '#f6efe9' : '#d7102c', dur: 0.5, delay: i * 0.08, w: 2 }); };
    if (c.tier === 1) {
      k.add({ dur: 0.3, draw(cc, u) { const y = lerp(-20, t.y, E.in(u)); cc.globalCompositeOperation = 'source-over'; cc.strokeStyle = '#d7102c'; cc.lineWidth = 2.2; cc.globalAlpha = 1; cc.beginPath(); cc.moveTo(t.x, y - 90); cc.lineTo(t.x, y); cc.stroke(); k.radial(cc, t.x, y, 10, '#ff5a5f', 0.8, 'lighter', true); } });
      await k.wait(0.3); ripple(t.x, t.y, 3, t.w * 0.5);
      k.impact(c, 0, { small: true, stop: 45, grade: 'almighty', gradeK: 0.35 });
    } else if (c.tier === 2) { // a red seal locks round it, turns, and collapses to a point
      k.add({ dur: 1.0, draw(cc, u, tt) { const g = E.back(c01(u * 2.5)), col = c01((u - 0.55) / 0.3), r = t.w * 0.55 * g * (1 - E.in(col) * 0.95), a = out(u, 0.85); cc.save(); cc.translate(t.x, t.y); cc.rotate(tt * (1 + col * 6)); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = '#d7102c'; cc.lineWidth = 2;
        [1, 0.78, 0.5].forEach(f => { cc.beginPath(); cc.arc(0, 0, r * f, 0, TAU); cc.stroke(); }); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; cc.beginPath(); cc.moveTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); cc.lineTo(Math.cos(an) * r, Math.sin(an) * r); cc.stroke(); }
        cc.strokeStyle = '#f6efe9'; cc.beginPath(); for (let i = 0; i <= 5; i++) { const an = -Math.PI / 2 + i * TAU * 2 / 5; cc.lineTo(Math.cos(an) * r * 0.5, Math.sin(an) * r * 0.5); } cc.stroke(); cc.restore(); } });
      await k.wait(0.86); k.ring(t, { r0: 6, r1: t.w * 1.2, col: '#f6efe9', dur: 0.45, w: 4 });
      k.impact(c, 0, { stop: 80, punch: 0.7, flash: 0.3, flashCol: '#d7102c', grade: 'almighty', gradeK: 0.75 });
    } else { // a red seam rips the whole row open, left to right, white light behind it
      k.grade('almighty', 2, 1);
      const y = c.mid.y, pts = k.jag(c.row.x0 - 60, y, c.row.x1 + 60, y + rnd(-20, 20), 40, 5), hit = new Set();
      await new Promise(res => k.add({ dur: 1.3, end: res, draw(cc, u) {
        const reach = E.inOut(c01(u / 0.55)), gap = 30 * E.out(c01((u - 0.5) / 0.25)) * out(u, 0.8), a = out(u, 0.8), fx = lerp(c.row.x0 - 60, c.row.x1 + 60, reach);
        cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; if (gap > 0) { k.path(cc, pts, 1); cc.strokeStyle = calm() ? 'rgba(246,239,233,.6)' : '#ffffff'; cc.lineWidth = gap; cc.stroke(); }
        k.path(cc, pts, reach); cc.strokeStyle = '#d7102c'; cc.lineWidth = 3; cc.stroke(); k.radial(cc, fx, y, 40, '#ff5a5f', a * 0.8, 'lighter', true);
        c.T.forEach((tg, i) => { if (!hit.has(i) && fx >= tg.x) { hit.add(i); k.impact(c, i, { heavy: true, stop: 50 }); } });
      } }));
      k.flash('#d7102c', 0.4, 0.3); k.punch(c.mid, 1); k.shake(1.2);
    }
  });

  /* ── Slash C: a crescent · a whirl of cuts · the whole row diced ── */
  C('slash', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const arcCut = (x, y, r, a0, a1, w, delay = 0, dur = 0.3) => k.add({ dur, delay, draw(cc, u) { const g = E.out(c01(u * 2.2)), a = out(u, 0.4); cc.globalCompositeOperation = 'lighter'; cc.lineCap = 'round'; cc.globalAlpha = a * 0.5; cc.strokeStyle = P.deep; cc.lineWidth = 10 * w; cc.beginPath(); cc.arc(x, y, r, a0, lerp(a0, a1, g)); cc.stroke(); cc.globalAlpha = a; cc.strokeStyle = P.core; cc.lineWidth = 2.4 * w; cc.stroke(); } });
    const line = (x, y, len, an, w, delay) => k.add({ dur: 0.26, delay, draw(cc, u) { const g = E.out(c01(u * 2.5)), a = out(u, 0.4); cc.save(); cc.translate(x, y); cc.rotate(an); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.strokeStyle = P.core; cc.lineWidth = 2 * w; cc.beginPath(); cc.moveTo(-len / 2, 0); cc.lineTo(-len / 2 + len * g, 0); cc.stroke(); cc.restore(); } });
    if (c.tier === 1) { arcCut(t.x - t.w * 0.2, t.y + t.h * 0.1, t.w * 0.55, -1.4, 0.6, 1.2); await k.wait(0.12); k.impact(c, 0, { small: true, stop: 50, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 }); }
    else if (c.tier === 2) { // a whirl of six cuts turning over it
      for (let i = 0; i < 6; i++) arcCut(t.x, t.y, t.w * 0.38, i * 1.05, i * 1.05 + 1.6, 0.9, i * 0.05, 0.28);
      await k.wait(0.3); k.impact(c, 0, { stop: 85, punch: 0.7, shake: 0.5, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
    } else { // the row is diced: long cuts one way, then the other
      k.grade('phys', 1.3, 1);
      const L = (c.row.x1 - c.row.x0) * 1.2;
      for (let i = 0; i < 4; i++) line(c.mid.x, c.mid.y + (i - 1.5) * 38, L, -0.05, 1.4, i * 0.05);
      for (let i = 0; i < 5; i++) line(lerp(c.row.x0, c.row.x1, i / 4), c.mid.y, (c.row.fy - c.row.top) * 1.3, Math.PI / 2 + 0.15, 1.2, 0.25 + i * 0.04);
      k.flash('#f6efe9', 0.25, 0.2); await k.wait(0.4);
      await k.each(c, 0.06, i => k.impact(c, i, { heavy: true, stop: 55 }));
      k.punch(c.mid, 0.8); k.shake(1);
    }
  });

  /* ── Strike C: a comic impact star · three ground pounds · the floor heaves ── */
  C('strike', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const star = (x, y, s, dur) => k.add({ dur, draw(cc, u) { const g = E.back(c01(u * 3)), a = out(u, 0.5); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; spiky(cc, x, y, s * 0.45 * g, s * g, 9, 0.2); cc.fillStyle = 'rgba(246,239,233,.9)'; cc.fill(); cc.strokeStyle = '#d7102c'; cc.lineWidth = 3; cc.stroke(); spiky(cc, x, y, s * 0.25 * g, s * 0.55 * g, 9, 0.5); cc.fillStyle = '#d7102c'; cc.fill(); } });
    const dust = (tg, n) => k.burst(tg.x, tg.fy, n, { shape: 'ash', blend: 'source-over', color: ['#4a3a36', '#8a7a6a', '#2a0509'], ang: -Math.PI / 2, spread: 2.2, min: 80, max: 280, ay: 500, s0: 2, s1: 5 });
    if (c.tier === 1) { // speed lines rush in, then a comic impact star
      k.add({ dur: 0.18, draw(cc, u) { cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = P.core; cc.lineWidth = 1.6; for (let i = 0; i < 14; i++) { const an = i / 14 * TAU, r0 = lerp(t.w * 1.2, t.w * 0.3, u); cc.globalAlpha = 0.7; cc.beginPath(); cc.moveTo(t.x + Math.cos(an) * r0, t.y + Math.sin(an) * r0); cc.lineTo(t.x + Math.cos(an) * (r0 + 40), t.y + Math.sin(an) * (r0 + 40)); cc.stroke(); } } });
      await k.wait(0.17); star(t.x, t.y, t.w * 0.42, 0.45);
      k.impact(c, 0, { small: true, stop: 60, punch: 0.3, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 });
    } else if (c.tier === 2) { // three ground pounds, each ring bigger
      for (let i = 0; i < 3; i++) { await k.wait(i ? 0.14 : 0); k.ring({ x: t.x, y: t.fy }, { r0: 10, r1: t.w * (0.6 + i * 0.3), col: i === 2 ? P.core : P.mid, dur: 0.4, flat: true, w: 5, layer: 'back' }); dust(t, 5); if (i < 2) k.shake(0.3); }
      star(t.x, t.y, t.w * 0.5, 0.5); k.impact(c, 0, { stop: 95, punch: 0.9, shake: 0.7, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
    } else { // the floor heaves: a slab lifts under each Shadow in turn and slams down
      k.grade('phys', 1.5, 1);
      await k.each(c, 0.18, i => { const tg = c.T[i]; k.add({ dur: 0.6, layer: 'back', draw(cc, u) { const lift = Math.sin(Math.PI * c01(u / 0.45)) * 28, a = out(u, 0.7), w = tg.w * 0.6; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.fillStyle = '#2a1a16'; cc.beginPath(); cc.moveTo(tg.x - w, tg.fy - lift); cc.lineTo(tg.x + w, tg.fy - lift * 0.7); cc.lineTo(tg.x + w * 0.85, tg.fy + 10); cc.lineTo(tg.x - w * 0.9, tg.fy + 10); cc.closePath(); cc.fill(); cc.strokeStyle = '#cdbfb6'; cc.lineWidth = 1.5; cc.stroke(); k.cracks(cc, tg.x, tg.fy, w, 5, a * 0.7, '#cdbfb6'); } }); dust(tg, 10); k.impact(c, i, { heavy: true, stop: 60, shake: 0.6 }); });
      k.punch(c.mid, 1.1);
    }
  });

  /* ── Pierce C: a dart that ricochets · a drill · a fan of streaks ── */
  C('pierce', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    if (c.tier === 1) {
      await k.travel(c.from, t, { kind: 'needle', P, dur: 0.15, size: 9 });
      const an = rnd(-2.4, -1.6); k.add({ dur: 0.3, draw(cc, u) { const x = t.x + Math.cos(an) * 120 * E.out(u), y = t.y + Math.sin(an) * 120 * E.out(u); cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = 1 - u; cc.strokeStyle = '#ff5a5f'; cc.lineWidth = 1.6; cc.beginPath(); cc.moveTo(t.x, t.y); cc.lineTo(x, y); cc.stroke(); k.radial(cc, x, y, 8, P.core, 1 - u, 'lighter', true); } });
      k.impact(c, 0, { small: true, stop: 45, grade: 'phys', gradeK: 0.4, gradeDur: 0.4 });
    } else if (c.tier === 2) { // a drill: a helix of light bores into it
      k.add({ dur: 0.6, draw(cc, u, tt) { const L = t.w * 0.9 * E.out(c01(u * 2)), a = out(u, 0.7), x0 = t.x - t.w * 0.9; cc.globalCompositeOperation = 'lighter'; cc.globalAlpha = a; cc.lineWidth = 2; for (let s = 0; s < 2; s++) { cc.strokeStyle = s ? P.core : P.deep; cc.beginPath(); for (let i = 0; i <= 30; i++) { const f = i / 30, x = x0 + f * L, r = 14 * (1 - f * 0.7); cc.lineTo(x, t.y + Math.sin(f * 14 + tt * 40 + s * Math.PI) * r); } cc.stroke(); } k.radial(cc, x0 + L, t.y, 16, P.core, a, 'lighter', true); } });
      await k.wait(0.4); k.burst(t.x, t.y, 12, { color: [P.deep, '#8f0b1f', P.core], ang: 0, spread: 0.9, min: 200, max: 480, shape: 'streak', len: 0.05 });
      k.impact(c, 0, { stop: 75, punch: 0.6, grade: 'phys', gradeK: 0.7, gradeDur: 0.5 });
    } else { // a fan of streaks from her hand across the whole row
      k.grade('phys', 1.3, 1);
      const n = k.pn(22);
      for (let i = 0; i < n; i++) { const tx = lerp(c.row.x0, c.row.x1, i / Math.max(1, n - 1)) + rnd(-20, 20), ty = c.mid.y + rnd(-50, 50); k.travel(c.from, { x: tx, y: ty }, { kind: 'needle', P, dur: 0.2, delay: i * 0.018, size: 6 }); }
      await k.wait(0.3); await k.each(c, 0.07, i => k.impact(c, i, { heavy: true, stop: 45 }));
      k.punch(c.mid, 0.8); k.shake(0.7);
    }
  });

  /* ── Heal C: warm petals settle · a paper lantern rises · a ring of small candles under each ── */
  C('heal', async c => {
    const P = c.P;
    await k.windup(c);
    const petals = tg => { for (let i = 0; i < k.pn(14); i++) k.emit({ shape: 'petal', blend: 'source-over', x: tg.x + rnd(-tg.w * 0.5, tg.w * 0.5), y: tg.y - tg.h * 0.6 - rnd(0, 40), vx: rnd(-15, 15), vy: rnd(40, 90), ay: 0, drag: 0.3, life: rnd(0.9, 1.3), size: rnd(3, 5), size1: 2, color: pick(['#ffd9c4', '#ff8f8f', '#f6efe9']), rot: rnd(0, TAU), vr: rnd(-3, 3), fadeIn: 0.1 }); };
    const lantern = (tg, dur) => k.add({ dur, draw(cc, u, tt) { const y = lerp(tg.y + tg.h * 0.1, tg.y - tg.h * 0.7, E.out(u)), a = bell(u), s = 16; cc.save(); cc.translate(tg.x + Math.sin(tt * 3) * 5, y); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = 'rgba(255,217,196,.85)'; cc.beginPath(); cc.ellipse(0, 0, s, s * 1.25, 0, 0, TAU); cc.fill(); cc.strokeStyle = '#8f0b1f'; cc.lineWidth = 1.2; for (let i = -1; i <= 1; i++) { cc.beginPath(); cc.ellipse(0, 0, s * (0.3 + Math.abs(i) * 0.35), s * 1.25, 0, 0, TAU); cc.stroke(); } cc.fillStyle = '#2a0509'; cc.fillRect(-s * 0.5, -s * 1.4, s, 4); cc.restore(); k.radial(cc, tg.x, y, 40, P.mid, a * 0.6); } });
    const candles = (tg, dur) => k.add({ dur, layer: 'back', draw(cc, u, tt) { for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + 0.3, x = tg.x + Math.cos(an) * tg.w * 0.4, y = tg.fy + Math.sin(an) * tg.w * 0.1; k.candle(cc, x, y, 18 * E.back(c01(u * 3 - i * 0.15)), tt + i, k.PAL.heal, out(u, 0.8)); } } });
    const run = (i, f) => { f(c.T[i]); k.impact(c, i, { sparks: false, small: c.tier === 1, grade: i === 0 ? 'heal' : null, gradeK: 0.3 + 0.25 * c.tier }); };
    if (c.tier === 1) run(0, petals);
    else if (c.tier === 2) run(0, tg => { lantern(tg, 1.3); petals(tg); });
    else { await k.each(c, 0.16, i => run(i, tg => candles(tg, 1.4))); }
  });

  /* ── Buff C: chevrons climb · a bone hex shield · a drumbeat under each ── */
  C('buff', async c => {
    const P = c.P;
    await k.windup(c);
    const chevrons = (tg, n, dur) => k.add({ dur, draw(cc, u) { for (let i = 0; i < n; i++) { const f = c01(u * 1.6 - i * 0.18), y = tg.y + tg.h * 0.1 - f * tg.h * 0.7, a = bell(f); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.strokeStyle = i % 2 ? '#f6efe9' : '#d7102c'; cc.lineWidth = 4; cc.lineJoin = 'miter'; cc.beginPath(); cc.moveTo(tg.x - 16, y + 9); cc.lineTo(tg.x, y - 5); cc.lineTo(tg.x + 16, y + 9); cc.stroke(); } } });
    const hex = (tg, dur) => k.add({ dur, draw(cc, u) { const g = E.back(c01(u * 2.5)), a = out(u, 0.7), r = tg.w * 0.45 * g; cc.save(); cc.translate(tg.x, tg.y - tg.h * 0.05); cc.globalAlpha = a; cc.globalCompositeOperation = 'lighter'; cc.strokeStyle = 'rgba(246,239,233,.85)'; cc.lineWidth = 2.4; cc.beginPath(); for (let i = 0; i <= 6; i++) { const an = Math.PI / 6 + i / 6 * TAU; cc.lineTo(Math.cos(an) * r, Math.sin(an) * r * 1.2); } cc.stroke(); cc.strokeStyle = rgba('#d7102c', 0.7); cc.lineWidth = 1.2; cc.beginPath(); for (let i = 0; i <= 6; i++) { const an = Math.PI / 6 + i / 6 * TAU; cc.lineTo(Math.cos(an) * r * 0.7, Math.sin(an) * r * 0.84); } cc.stroke(); cc.restore(); } });
    const run = i => { k.ring({ x: c.T[i].x, y: c.T[i].fy }, { r0: 6, r1: c.T[i].w * 0.6, col: '#d7102c', dur: 0.4, flat: true, layer: 'back', w: 4 }); k.impact(c, i, { sparks: false, grade: i === 0 ? 'buff' : null, gradeK: 0.6 }); };
    if (c.tier === 1) { chevrons(c.T[0], 3, 0.9); run(0); }
    else if (c.tier === 2) { hex(c.T[0], 1.1); chevrons(c.T[0], 2, 0.9); run(0); }
    else { await k.each(c, 0.22, i => { chevrons(c.T[i], 2, 0.8); run(i); k.shake(0.15); }); }
    void P;
  });

  /* ── Fear C: a grin in the dark · a tall shape behind it · spotlights in the dark, and whispers ── */
  C('fear', async c => {
    const P = c.P, t = c.T[0];
    await k.windup(c);
    const grin = (tg, dur) => k.add({ dur, draw(cc, u) { const a = bell(u), w = tg.w * 0.4 * E.out(c01(u * 2)); cc.save(); cc.translate(tg.x, tg.y - tg.h * 0.05); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = '#0a0304'; cc.beginPath(); cc.moveTo(-w, 0); cc.quadraticCurveTo(0, w * 0.9, w, 0); cc.quadraticCurveTo(0, w * 0.4, -w, 0); cc.fill(); cc.fillStyle = '#f6efe9'; for (let i = 0; i < 8; i++) { const x = lerp(-w * 0.8, w * 0.8, i / 7), y = w * 0.25 * (1 - Math.abs(i / 7 - 0.5) * 1.4); cc.fillRect(x - 2, y, 4, w * 0.16); } cc.restore(); } });
    const looming = (tg, dur) => k.add({ dur, layer: 'back', draw(cc, u) { const rise = E.out(c01(u / 0.5)), a = out(u, 0.7) * 0.9, h = tg.h * 1.5 * rise; cc.save(); cc.translate(tg.x + tg.w * 0.2, tg.fy); cc.globalAlpha = a; cc.globalCompositeOperation = 'source-over'; cc.fillStyle = '#0a0304'; cc.beginPath(); cc.moveTo(-tg.w * 0.3, 0); cc.quadraticCurveTo(-tg.w * 0.35, -h * 0.7, -tg.w * 0.12, -h * 0.85); cc.arc(0, -h * 0.88, tg.w * 0.14, Math.PI, 0); cc.quadraticCurveTo(tg.w * 0.35, -h * 0.7, tg.w * 0.3, 0); cc.closePath(); cc.fill(); cc.restore(); if (rise > 0.8) { k.eye(cc, tg.x + tg.w * 0.15, tg.fy - h * 0.88, 5, 1, a, P); k.eye(cc, tg.x + tg.w * 0.26, tg.fy - h * 0.88, 5, 1, a, P); } } });
    const shiver = i => k.impact(c, i, { sparks: false, small: c.tier === 1 });
    if (c.tier === 1) { grin(t, 1.0); await k.wait(0.35); shiver(0); k.grade('fear', 0.8, 0.4); }
    else if (c.tier === 2) { looming(t, 1.4); await k.wait(0.6); shiver(0); k.grade('fear', 1.2, 0.7); }
    else {
      k.grade('fear', 2.2, 1);
      k.add({ dur: 2.0, draw(cc, u) { const a = bell(u) * 0.7; cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = a; cc.fillStyle = '#0a0304'; cc.beginPath(); cc.rect(0, 0, k.W, k.H); c.T.forEach(tg => { cc.moveTo(tg.x + tg.w * 0.55, tg.y); cc.ellipse(tg.x, tg.y, tg.w * 0.55, tg.h * 0.6, 0, 0, TAU); }); cc.fill('evenodd'); } });
      for (let i = 0; i < k.pn(16); i++) { const y = rnd(c.row.top - 40, c.row.fy), dir = Math.random() < 0.5 ? 1 : -1; k.emit({ shape: 'streak', blend: 'lighter', x: dir > 0 ? c.row.x0 : c.row.x1, y, vx: dir * rnd(300, 500), vy: rnd(-20, 20), ay: 0, drag: 0, life: 0.9, size: 1.4, size1: 1, color: 'rgba(246,239,233,.6)', len: 0.12, delay: rnd(0, 1.0) }); }
      await k.wait(0.5); await k.each(c, 0.2, i => { grin(c.T[i], 0.9); shiver(i); });
    }
  });
})();
