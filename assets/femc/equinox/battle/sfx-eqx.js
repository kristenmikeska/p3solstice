/* Equinox battle sounds (DEMO ONLY, Dec 29 2026; not loaded by any game page yet). Demo 180: mockups/equinox-ideas/battle-sounds.html.
   Kat: "i also think the skills and battle in general needs more sound effects that feel like persona".

   window.FemcEqxSfx = { play(name, opts), names, volume(v | fn), hush(), version }
     play(name, { vol })  vol 0-100 (default: the volume() setting, 100). vol <= 0 or an unknown name: returns false, builds nothing.
                          The AudioContext is built lazily on the first play() that will actually sound, never on load.
     volume(v)            a number 0-100, or a function returning one (the game would pass () => ST().sfxVol).
     hush()               fades everything out now (the next play() brings the level back).
   Pure Web Audio synthesis: no samples, no speech, no voice-like sounds. One white-noise buffer and one reverb impulse are made
   once; every sound is oscillators + that buffer through filters. Chain: voices -> dry + reverb send -> compressor -> master.
   Each play has a small random spread (pitch +-3%, crackle timing) so repeated hits don't sound identical.

   Same names as battle.js's S table, plus new ones. One line each:
   Menus
     move         crisp tick: a 12 ms noise click on a short triangle blip, a faint high overtone
     ok           confirm: click + two quick rising notes (C6 -> G6) with a touch of room
     back         cancel: click + a falling triangle (A5 -> C5), dry
     click        clock tick-tock: two tuned clicks 30 ms apart
   Hits
     hit          generic physical (what battle.js plays for every phys skill today): swish, crack, sub thump, small metal ring
     slash        rising blade swish into a crack, a ringing metallic partial set and a thump
     pierce       thin fast swish, a short descending zing, tight thump, high ring
     strike       heavy blunt body: deep thump, low noise slab, a dull knock
     weak         deep sub drop + hit + glass shatter + bright accent, then cracked-glass crackle (Equinox)
     crit         rising whoosh with a clock tick-tock under it, then a big impact, metal ring and a funeral-bell overtone
     miss         airy whoosh going past, a soft falling sine
     guard        metal block: short knock, clang band, inharmonic ring
     down         falling thud and floor slap, a dull low bell under it (Equinox)
   Elements
     fire         roaring lowpassed whoosh opening up, a burst thump, popping crackle
     ice          staggered crystal pings with reverb and frost hiss, then a shatter
     elec         falling zap, a square-wave buzz, dense crackle, a final snap
     wind         a whistling band sweep up and down, panned left -> right, over a soft gust
     light        a shimmering bell chord (A major add9) with an airy swell, long reverb
     dark         a reversed swell into a low two-string cello-like drone a semitone apart (curse), a cracked tick to end
     almighty     an inhale (reversed noise), then a huge layered boom: click, sub, roar, low metal and a long tail
     heal         soft rising chime chord, then a slightly detuned music-box sparkle (Equinox)
     buff         quick upward arpeggio with a shimmer riser on top
     debuff       downward detuned saw pairs that sag in pitch, a soft low thump
     ail          a woozy, wobbling minor fall (vibrato), eerie but quiet
     cure         three sparkling notes up and a soft falling air
     charge       power-up: a detuned saw riser with an opening filter into a ring
     concentrate  an inward breath (reversed air), a low hum, a clear two-bell chime
   Big moments
     onemore      sub drop + glass break + a bright two-note stab + a clock-hand tick (Equinox)
     thready      Theurgy ready: rising triangle shimmer and a long bell, a single tick
     theurgy      new (six.js asks for 'theurgy'; today it's silent): a charge, a giant boom and a long minor bell chord (~2.2 s)
     summon       the swell while the Evoker comes up: a rising detuned saw pair, filter opening, airy riser (~1 s)
     evoker       the shot: a dry crack, a low thump, a room tail, glass breaking, a glassy shimmer bloom
     allout       a frantic cloud of 16 mixed hits over a rushing bed, then the finishing slam with glass and bell (~2.2 s)
     ko           a Shadow going: falling lowpassed saw, a hiss draining away, glass crumbs
     shatter      a big glass break with a thump under it
     dissolve     ink dissolving: a falling filtered hiss with sparse grains
   Results
     level        level-up: a fast rising arpeggio into a held bright chord with a bell on top (~1.7 s)
     unlock       four bell-like notes up, with room
     escape       two quick swishes running off and three light steps
*/
(function () {
  'use strict';
  if (window.FemcEqxSfx) return;

  let ctx = null, dry = null, rev = null, comp = null, master = null, WHITE = null, PAN = false;
  let volSrc = 100, T = 0, J = 1;          // T: this play's start time, J: this play's pitch spread
  const rnd = (a, b) => a + Math.random() * (b - a);

  function volNow(o) {
    const v = o && o.vol != null ? o.vol : (typeof volSrc === 'function' ? volSrc() : volSrc);
    return Math.max(0, Math.min(100, +v || 0));
  }

  function build() {
    if (ctx) return ctx;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try { ctx = new C(); } catch (e) { return null; }
    master = ctx.createGain(); master.gain.value = 0;
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.18;
    dry = ctx.createGain(); dry.gain.value = 0.9;
    // Reverb: a generated 2.2 s stereo impulse, dark-ish (a stone room), made once.
    rev = ctx.createConvolver();
    const sr = ctx.sampleRate, n = Math.floor(sr * 2.2), ir = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) { const x = Math.random() * 2 - 1; lp += (x - lp) * 0.35; d[i] = lp * Math.pow(1 - i / n, 3.2); }
    }
    rev.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.5;
    dry.connect(comp); rev.connect(wet).connect(comp); comp.connect(master).connect(ctx.destination);
    // One shared 3 s white-noise buffer; sources start at random offsets inside it.
    const wn = Math.floor(sr * 3); WHITE = ctx.createBuffer(1, wn, sr);
    const w = WHITE.getChannelData(0); for (let i = 0; i < wn; i++) w[i] = Math.random() * 2 - 1;
    PAN = typeof ctx.createStereoPanner === 'function';
    return ctx;
  }

  // Envelope: from silence up to v over a, hold, then exponential fall over d.
  function env(p, t, v, a, d, hold) {
    p.setValueAtTime(0.0001, t);
    p.exponentialRampToValueAtTime(Math.max(0.0002, v), t + a);
    if (hold) p.setValueAtTime(Math.max(0.0002, v), t + a + hold);
    p.exponentialRampToValueAtTime(0.0001, t + a + (hold || 0) + d);
  }
  // Route a voice to the dry bus, the reverb (send) and optionally a stereo position.
  function out(node, send, pan, panTo, t, len) {
    let last = node;
    if (PAN && (pan || panTo != null)) {
      const p = ctx.createStereoPanner(); p.pan.setValueAtTime(pan || 0, t);
      if (panTo != null) p.pan.linearRampToValueAtTime(panTo, t + len);
      node.connect(p); last = p;
    }
    last.connect(dry);
    if (send) { const s = ctx.createGain(); s.gain.value = send; last.connect(s); s.connect(rev); }
  }

  // Oscillator voice. f/to/mid in Hz (spread by J), d decay, a attack, hold, lp lowpass, det cents, vib {r, depth Hz}.
  function osc(f, d, o) {
    const { type = 'sine', v = 0.1, to = null, mid = null, at = 0, a = 0.003, hold = 0, send = 0, det = 0, lp = 0, glide = 0, pan = 0, panTo = null, vib = null, noJ = false } = o || {};
    const t = T + at, k = noJ ? 1 : J, len = a + hold + d;
    const s = ctx.createOscillator(), g = ctx.createGain();
    s.type = type; s.frequency.setValueAtTime(f * k, t); if (det) s.detune.value = det;
    if (mid) { s.frequency.exponentialRampToValueAtTime(mid * k, t + (glide || len) / 2); }
    if (to) s.frequency.exponentialRampToValueAtTime(to * k, t + (glide || len));
    if (vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = vib.r; lg.gain.value = vib.depth; l.connect(lg).connect(s.frequency); l.start(t); l.stop(t + len + 0.05); }
    env(g.gain, t, v, a, d, hold);
    let head = s;
    if (lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; fl.Q.value = 0.7; s.connect(fl); head = fl; }
    head.connect(g); out(g, send, pan, panTo, t, len);
    s.start(t); s.stop(t + len + 0.05);
  }

  // Noise voice from the shared buffer. f filter Hz, to/mid filter sweep, q, type, rate playbackRate.
  function nz(d, o) {
    const { v = 0.2, f = 1200, to = null, mid = null, q = 0.8, type = 'bandpass', at = 0, a = 0.002, hold = 0, send = 0, rate = 1, pan = 0, panTo = null } = o || {};
    const t = T + at, len = a + hold + d;
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = WHITE; s.playbackRate.value = rate; if (len * rate > 2.6) s.loop = true;
    fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (mid) fl.frequency.exponentialRampToValueAtTime(mid, t + len / 2);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + len);
    env(g.gain, t, v, a, d, hold);
    s.connect(fl).connect(g); out(g, send, pan, panTo, t, len);
    s.start(t, s.loop ? 0 : rnd(0, Math.max(0, 2.9 - len * rate))); s.stop(t + len + 0.05);
  }

  // Building blocks.
  const click = (at, v = 0.35, f = 4500) => nz(0.008, { v, f, q: 0.6, type: 'highpass', at, a: 0.0008 });
  const thump = (f, to, d, v, at = 0) => osc(f, d, { type: 'sine', v, to, at, a: 0.002 });
  const tick = (at, v = 0.12, f = 3200) => { nz(0.014, { v, f, q: 7, at, a: 0.0008 }); osc(f * 0.75, 0.025, { v: v * 0.35, at, a: 0.001 }); };
  // Metal: inharmonic partials (bar / blade ratios).
  const ring = (f, d, v, at = 0, send = 0.15) => [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.93, 0.12]].forEach(([r, m]) => osc(f * r, d / Math.sqrt(r), { v: v * m, at, a: 0.001, send }));
  // Bell: a hum, a minor third, a fifth, an octave, a slight beating partial.
  const bell = (f, d, v, at = 0, send = 0.4) => [[0.5, 0.5], [1, 1], [1.003, 0.4], [1.2, 0.35], [1.5, 0.25], [2, 0.3], [2.74, 0.12]].forEach(([r, m]) => osc(f * r, d * Math.min(1, 1 / Math.sqrt(r)), { v: v * m, at, a: 0.002, send }));
  // Glass: a cracking burst, a bright hiss and scattered pings in stereo.
  function glass(at, v = 0.3, n = 8, span = 0.32) {
    click(at, v * 1.2, 3000);
    nz(0.05, { v: v * 0.8, f: 2600, q: 1.2, at });
    nz(0.28, { v: v * 0.45, f: 5200, q: 0.5, type: 'highpass', at: at + 0.005 });
    for (let i = 0; i < n; i++) osc(rnd(2800, 6800), rnd(0.04, 0.11), { type: 'triangle', v: v * 0.11, at: at + 0.01 + Math.pow(Math.random(), 1.6) * span, a: 0.0008, pan: rnd(-0.8, 0.8), send: 0.25, noJ: true });
  }
  // Crackle: n tiny clicks scattered over span.
  const crackle = (at, span, n, v, f = 3000) => { for (let i = 0; i < n; i++) nz(rnd(0.004, 0.014), { v: v * rnd(0.5, 1), f: f * rnd(0.7, 1.5), q: 2, at: at + Math.random() * span, a: 0.0006, pan: rnd(-0.6, 0.6) }); };
  // A blade swish (rising) or a pass (rise and fall).
  const swish = (at, d, v, f0 = 1200, f1 = 5000, pan = 0) => nz(d, { v, f: f0, to: f1, q: 1.4, at, a: d * 0.6, pan });

  const S = {
    /* Menus */
    move() { click(0, 0.12, 5200); osc(1900, 0.03, { type: 'triangle', v: 0.09 }); osc(3800, 0.05, { v: 0.012 }); },
    ok() { click(0, 0.16); osc(1046.5, 0.06, { type: 'triangle', v: 0.1 }); osc(1568, 0.13, { type: 'triangle', v: 0.09, at: 0.045, send: 0.15 }); osc(3136, 0.08, { v: 0.015, at: 0.05 }); },
    back() { click(0, 0.12, 3500); osc(880, 0.1, { type: 'triangle', v: 0.1, to: 523 }); },
    click() { tick(0, 0.16, 3400); tick(0.03, 0.12, 2500); },

    /* Hits */
    hit() { swish(0, 0.07, 0.18, 1500, 4200); click(0.06, 0.4); nz(0.09, { v: 0.32, f: 1400, to: 600, q: 0.9, at: 0.06 }); thump(150, 45, 0.17, 0.55, 0.06); ring(2300, 0.28, 0.025, 0.065); },
    slash() { swish(0, 0.08, 0.22, 1100, 5500, -0.3); click(0.07, 0.45, 5000); nz(0.05, { v: 0.35, f: 3600, q: 1.1, at: 0.07 }); ring(rnd(2900, 3300), 0.5, 0.04, 0.072, 0.22); thump(130, 48, 0.15, 0.45, 0.07); },
    pierce() { nz(0.045, { v: 0.2, f: 6000, q: 0.7, type: 'highpass', at: 0, a: 0.03 }); osc(2200, 0.07, { type: 'sawtooth', v: 0.05, to: 520, lp: 4000, at: 0.03 }); click(0.04, 0.42, 6000); thump(170, 60, 0.11, 0.5, 0.04); ring(4200, 0.22, 0.025, 0.045, 0.2); },
    strike() { click(0, 0.5, 2500); thump(95, 34, 0.26, 0.7); nz(0.12, { v: 0.5, f: 650, type: 'lowpass', q: 0.8 }); nz(0.04, { v: 0.25, f: 1800, q: 1.5 }); osc(240, 0.08, { type: 'triangle', v: 0.08, to: 140 }); },
    weak() {
      thump(62, 26, 0.38, 0.65); S.hit(); glass(0.03, 0.3, 9, 0.28);
      osc(1500, 0.14, { type: 'triangle', v: 0.07, to: 2500, at: 0.04, send: 0.2 });
      crackle(0.12, 0.35, 7, 0.09, 4200); // Equinox: the crack keeps spreading
    },
    crit() {
      nz(0.2, { v: 0.28, f: 400, to: 4200, q: 1.1, a: 0.17 }); // the rising whoosh
      tick(0, 0.1, 3300); tick(0.09, 0.08, 2400);              // Equinox: a clock's tick-tock under the wind-up
      const k = 0.19;
      click(k, 0.6, 3500); thump(72, 26, 0.42, 0.75, k);
      nz(0.26, { v: 0.45, f: 2400, q: 0.5, at: k, send: 0.25 });
      ring(1850, 0.6, 0.04, k + 0.005, 0.3);
      bell(659, 0.95, 0.03, k + 0.02, 0.55);                   // Equinox: a funeral-bell overtone
    },
    miss() { nz(0.2, { v: 0.16, f: 900, mid: 2600, to: 1100, q: 1.6, a: 0.09, pan: -0.5, panTo: 0.5 }); osc(520, 0.12, { v: 0.03, to: 360, at: 0.04 }); },
    guard() { click(0, 0.4, 3000); thump(210, 120, 0.09, 0.35); nz(0.05, { v: 0.25, f: 2600, q: 2 }); ring(1150, 0.32, 0.045, 0.002, 0.2); },
    down() { osc(320, 0.26, { type: 'triangle', v: 0.1, to: 70, lp: 1800 }); thump(85, 38, 0.22, 0.55, 0.13); nz(0.18, { v: 0.32, f: 420, type: 'lowpass', at: 0.13 }); bell(110, 0.7, 0.025, 0.14, 0.3); },

    /* Elements */
    fire() {
      nz(0.38, { v: 0.38, f: 280, to: 2600, type: 'lowpass', q: 1.2, a: 0.07, send: 0.2 });
      nz(0.3, { v: 0.12, f: 1200, to: 500, q: 0.6, at: 0.05 });
      thump(95, 40, 0.24, 0.5, 0.06);
      crackle(0.08, 0.4, 10, 0.12, 2200);
    },
    ice() {
      [0, 0.05, 0.09, 0.14, 0.2].forEach((at, i) => osc(rnd(2600, 5400), 0.22, { type: 'triangle', v: 0.05, at, a: 0.001, send: 0.45, pan: i % 2 ? 0.4 : -0.4, noJ: true }));
      nz(0.26, { v: 0.12, f: 6000, type: 'highpass', a: 0.12 });
      crackle(0.05, 0.22, 6, 0.08, 6000);
      thump(110, 50, 0.16, 0.35, 0.27); glass(0.27, 0.3, 10, 0.35);
    },
    elec() {
      osc(2400, 0.13, { type: 'sawtooth', v: 0.06, to: 180, lp: 6000 });
      osc(68, 0.18, { type: 'square', v: 0.07, lp: 2600, hold: 0.06, at: 0.02 });
      crackle(0.01, 0.24, 14, 0.14, 4500);
      click(0.24, 0.55, 3000); nz(0.035, { v: 0.4, f: 3200, type: 'highpass', at: 0.24 }); thump(130, 50, 0.14, 0.4, 0.24);
    },
    wind() {
      nz(0.6, { v: 0.3, f: 500, mid: 2700, to: 700, q: 5, a: 0.18, pan: -0.8, panTo: 0.8, send: 0.25 });
      nz(0.55, { v: 0.15, f: 900, type: 'lowpass', a: 0.2, pan: 0.5, panTo: -0.4 });
      nz(0.35, { v: 0.12, f: 1800, mid: 3800, to: 1400, q: 4, a: 0.12, at: 0.18, pan: 0.6, panTo: -0.6 });
    },
    light() {
      [880, 1108.7, 1318.5, 1975.5].forEach((f, i) => osc(f, 0.9, { type: 'sine', v: 0.045, at: i * 0.03, a: 0.01, send: 0.55, pan: (i - 1.5) * 0.3 }));
      [1760, 2217.5].forEach((f, i) => osc(f, 0.7, { type: 'triangle', v: 0.018, at: 0.06 + i * 0.03, send: 0.5 }));
      nz(0.4, { v: 0.05, f: 7000, type: 'highpass', a: 0.16, send: 0.4 });
      bell(1318.5, 0.8, 0.015, 0.02, 0.5);
    },
    dark() {
      nz(0.07, { v: 0.32, f: 260, to: 1100, type: 'lowpass', q: 2, a: 0.42 });                  // reversed swell
      osc(65.4, 0.45, { type: 'sawtooth', v: 0.07, a: 0.24, hold: 0.22, lp: 520, det: 0 });        // cello-like drone, two strings
      osc(65.4, 0.45, { type: 'sawtooth', v: 0.06, a: 0.26, hold: 0.2, lp: 520, det: 9 });
      osc(69.3, 0.4, { type: 'sawtooth', v: 0.035, a: 0.3, hold: 0.16, lp: 420, at: 0.05 });       // a semitone above: the curse
      thump(70, 28, 0.35, 0.55, 0.45); tick(0.47, 0.1, 1800); crackle(0.5, 0.3, 4, 0.06, 1500);
    },
    almighty() {
      nz(0.03, { v: 0.3, f: 300, to: 3000, type: 'lowpass', a: 0.2 });   // the inhale
      const k = 0.2;
      click(k, 0.7, 2500); thump(56, 22, 0.95, 0.8, k);
      nz(0.9, { v: 0.5, f: 1400, to: 180, type: 'lowpass', q: 0.7, at: k, send: 0.5 });
      nz(0.3, { v: 0.2, f: 3000, q: 0.6, at: k });
      ring(300, 0.9, 0.04, k, 0.5); crackle(k + 0.08, 0.5, 8, 0.07, 2000);
    },
    heal() {
      [523.3, 659.3, 784, 1046.5].forEach((f, i) => osc(f, 0.55, { type: 'triangle', v: 0.05, at: i * 0.07, a: 0.02, send: 0.5 }));
      // Equinox: a music box a little out of tune
      [[2093, 1.012], [2637, 0.99], [3136, 1.015], [2349, 0.992]].forEach(([f, d], i) => osc(f * d, 0.3, { type: 'sine', v: 0.022, at: 0.28 + i * 0.075, a: 0.001, send: 0.45, pan: (i % 2 ? 0.35 : -0.35) }));
    },
    buff() {
      [392, 494, 587, 784, 988].forEach((f, i) => osc(f, 0.14, { type: 'triangle', v: 0.06, at: i * 0.045, send: 0.2 }));
      osc(1568, 0.4, { type: 'sine', v: 0.03, at: 0.22, send: 0.45 });
      nz(0.2, { v: 0.07, f: 2000, to: 8000, q: 1, a: 0.2 });
    },
    debuff() {
      [784, 659, 523, 392].forEach((f, i) => { osc(f, 0.18, { type: 'sawtooth', v: 0.035, to: f * 0.94, lp: 1600, at: i * 0.07 }); osc(f, 0.18, { type: 'sawtooth', v: 0.03, det: 22, to: f * 0.92, lp: 1600, at: i * 0.07 }); });
      thump(90, 45, 0.25, 0.35, 0.26); nz(0.3, { v: 0.06, f: 1200, to: 300, q: 1, at: 0.05 });
    },
    ail() {
      osc(520, 0.22, { type: 'sine', v: 0.06, to: 330, vib: { r: 7, depth: 18 } });
      osc(622, 0.2, { type: 'triangle', v: 0.03, to: 392, at: 0.05, vib: { r: 5.5, depth: 14 }, send: 0.3 });
    },
    cure() { [1175, 1568, 2093].forEach((f, i) => osc(f, 0.18, { type: 'sine', v: 0.05, at: i * 0.05, send: 0.4 })); nz(0.25, { v: 0.04, f: 6000, to: 2000, q: 1, at: 0.05 }); },
    charge() {
      osc(110, 0.08, { type: 'sawtooth', v: 0.06, to: 440, a: 0.62, glide: 0.65, lp: 2400 });
      osc(110, 0.08, { type: 'sawtooth', v: 0.05, to: 440, a: 0.62, glide: 0.65, lp: 2400, det: 14 });
      nz(0.05, { v: 0.18, f: 500, to: 4500, q: 2, a: 0.62 });
      click(0.66, 0.35); ring(1760, 0.45, 0.035, 0.66, 0.35);
    },
    concentrate() {
      nz(0.05, { v: 0.12, f: 5000, to: 1500, q: 0.8, a: 0.45 });
      osc(110, 0.3, { v: 0.06, a: 0.3, hold: 0.1 });
      bell(1318.5, 0.55, 0.025, 0.46, 0.5); bell(1975.5, 0.45, 0.015, 0.48, 0.5);
    },

    /* Big moments */
    onemore() {
      thump(64, 28, 0.32, 0.6); glass(0, 0.26, 8, 0.25);
      osc(1318.5, 0.08, { type: 'square', v: 0.05, lp: 5000 }); osc(659.3, 0.08, { type: 'triangle', v: 0.05 });
      osc(1760, 0.2, { type: 'square', v: 0.05, at: 0.07, lp: 5000, send: 0.3 }); osc(880, 0.2, { type: 'triangle', v: 0.05, at: 0.07 });
      tick(0.2, 0.14, 2800); // Equinox: the clock hand moves on
    },
    thready() {
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => osc(f, 0.12, { type: 'triangle', v: 0.045, at: i * 0.045, send: 0.3 }));
      bell(2637, 0.7, 0.035, 0.18, 0.6); tick(0, 0.08, 3000);
    },
    theurgy() {
      S.charge();
      const k = 0.7;
      click(k, 0.7, 2500); thump(50, 20, 1.1, 0.8, k); glass(k, 0.3, 12, 0.5);
      nz(1.1, { v: 0.45, f: 1600, to: 160, type: 'lowpass', at: k, send: 0.55 });
      [220, 261.6, 329.6, 440].forEach((f, i) => osc(f, 1.4, { type: 'triangle', v: 0.035, at: k + 0.05 + i * 0.02, a: 0.02, send: 0.6 }));
      bell(440, 1.2, 0.035, k + 0.06, 0.6);
    },
    summon() {
      osc(110, 0.25, { type: 'sawtooth', v: 0.05, to: 440, a: 0.55, glide: 0.6, lp: 3000, send: 0.3 });
      osc(110, 0.25, { type: 'sawtooth', v: 0.045, to: 440, a: 0.55, glide: 0.6, lp: 3000, det: 12, send: 0.3 });
      nz(0.3, { v: 0.12, f: 2500, to: 8000, type: 'highpass', a: 0.5, send: 0.35 });
      osc(55, 0.4, { v: 0.12, a: 0.45 });
    },
    evoker() {
      nz(0.045, { v: 0.9, f: 2500, q: 0.3, type: 'highpass', a: 0.0008 }); click(0, 0.6, 2000);
      thump(112, 34, 0.26, 0.65);
      nz(0.4, { v: 0.15, f: 1400, q: 0.5, at: 0.02, send: 0.55 });
      glass(0.05, 0.3, 9, 0.4);
      [2637, 3136, 3951].forEach((f, i) => osc(f, 0.6, { v: 0.018, at: 0.18 + i * 0.05, a: 0.04, send: 0.6, pan: (i - 1) * 0.5 }));
    },
    allout() {
      nz(1.15, { v: 0.2, f: 500, mid: 1800, to: 700, q: 0.6, a: 0.25 });
      for (let i = 0; i < 16; i++) {
        const at = 0.05 + i * 0.068 + rnd(-0.02, 0.02), p = rnd(-0.7, 0.7);
        click(at, rnd(0.2, 0.35), rnd(2500, 5000));
        nz(0.06, { v: rnd(0.18, 0.3), f: rnd(800, 3500), q: 1, at, pan: p });
        thump(rnd(100, 160), 45, 0.1, rnd(0.2, 0.35), at);
        if (i % 4 === 1) ring(rnd(2200, 3400), 0.18, 0.015, at, 0.15);
      }
      nz(0.18, { v: 0.25, f: 500, to: 5000, q: 1.2, at: 1.16, a: 0.15 }); // wind-up
      const k = 1.34;
      click(k, 0.75, 3000); thump(55, 22, 0.8, 0.85, k);
      nz(0.6, { v: 0.45, f: 2000, to: 250, type: 'lowpass', at: k, send: 0.5 });
      glass(k + 0.01, 0.3, 12, 0.45); ring(1650, 0.7, 0.04, k, 0.4); bell(523.3, 0.85, 0.03, k + 0.04, 0.55);
    },
    ko() {
      osc(300, 0.55, { type: 'sawtooth', v: 0.05, to: 60, lp: 1400 });
      nz(0.7, { v: 0.12, f: 4000, to: 600, q: 0.8, a: 0.05, send: 0.3 });
      crackle(0.15, 0.5, 8, 0.07, 5000);
    },
    shatter() { thump(90, 36, 0.24, 0.5); glass(0, 0.4, 14, 0.45); nz(0.4, { v: 0.1, f: 7000, type: 'highpass', at: 0.05, send: 0.4 }); },
    dissolve() { nz(0.75, { v: 0.14, f: 1500, to: 280, q: 0.6, a: 0.06, send: 0.3 }); crackle(0.05, 0.6, 9, 0.05, 1800); },

    /* Results */
    level() {
      [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => { osc(f, 0.15, { type: 'triangle', v: 0.06, at: i * 0.07 }); osc(f * 2, 0.08, { type: 'square', v: 0.012, at: i * 0.07, lp: 6000 }); });
      [1046.5, 1318.5, 1568].forEach(f => osc(f, 0.95, { type: 'triangle', v: 0.045, at: 0.36, a: 0.02, hold: 0.12, send: 0.5 }));
      nz(0.35, { v: 0.06, f: 2000, to: 9000, q: 0.8, a: 0.33 });
      bell(2093, 1, 0.022, 0.38, 0.6);
    },
    unlock() { [784, 988, 1175, 1568].forEach((f, i) => { osc(f, 0.3, { type: 'triangle', v: 0.055, at: i * 0.07, send: 0.4 }); osc(f * 2.76, 0.12, { v: 0.01, at: i * 0.07 }); }); },
    escape() {
      swish(0, 0.12, 0.2, 700, 2800, -0.2); swish(0.14, 0.12, 0.15, 800, 3000, 0.3);
      [0.3, 0.4, 0.5].forEach((at, i) => { nz(0.03, { v: 0.15 - i * 0.04, f: 500, type: 'lowpass', at }); click(at, 0.06 - i * 0.015, 2000); });
    }
  };

  function play(name, opts) {
    if (!S[name]) return false;
    const v = volNow(opts); if (v <= 0) return false;
    const c = build(); if (!c) return false;
    if (c.state === 'suspended') c.resume().catch(() => {});
    const now = c.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime((v / 100) * 0.9, now);
    T = now + 0.01; J = rnd(0.97, 1.03);
    try { S[name](); } catch (e) { return false; }
    return true;
  }
  function hush() {
    if (!ctx) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0, now + 0.05);
  }

  window.FemcEqxSfx = { play, hush, names: Object.keys(S), volume(v) { volSrc = v; }, version: 1 };
})();
