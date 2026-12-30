/* Persona 3: Equinox · the gothic battle screen (Dec 2 2026; Kat approved demo 161, mockups/equinox-ideas/battle-gothic.html,
   look A with her art: "the battle screen looks great (161) and is ready to go in the game"). EQUINOX-TECH.md "The gothic battle
   screen". femc-battle.html writes this file (and gothic.css) in only inside an Equinox game, after revamp/index.js
   (window.EQX_REVAMP); Solstice and practice never load it. ?nogothic=1 turns it off.

   How it works: battle.js calls window.FemcGothic.on(kind, o) at the moments this file dresses (its GX hook: build, active, menu,
   cmd, use, cast, hit, miss, guard, item, escape, shift, heal, word, prompt, intro, allout, win) and FemcGothic.quiet(navKey) before
   each navigator line. Nothing in a fight's rules changes; only the attack's wind-up is waited on (battle.js caps it at 700 ms).
   - The stage (.gx-stage, pointer-events none): Kat's big fighters (65B) for everyone who has them (EQX_REVAMP.fighters), the one
     acting big at the front, the rest behind and dimmed, each sized by its canvas ratios (canvas / baseline / cx / fig) times a
     standing height (body-place.js's targets), stepped by ONE timer (idle breathing, 340 ms); every party member's frames are
     preloaded at build. Frames per command: Attack ready / wind-up / lunge / strike, Persona reach / Evoker / shatter / command,
     Guard brace, Item reach into the coat + the bottle, Tactics turn, Escape a glance back, hurt, kneeling near death (HP 30% or
     less), down, dodge, dash, victory. Facing: all face the Shadows (left); DRAWN says which way each was drawn (checked by eye on
     idle-0 / attack-0..3: Haechan, Jungwon, Minji, Yukari and Aigis right, the rest left), DASH_FLIP turns Aigis's, Mitsuru's and
     Junpei's dash frames (moves-0 / 1), which were drawn the other way (Kat agreed the game flips them).
   - No big art (Koromaru, Ken, guests) or an outfit worn (its pose frames are the outfit's): battle.js's own field fighter
     (.bt-fighter) stands in the front spot (class gx-legacy), and behind as its pose-0 frame, sized by its FIGHTER_POSES scale.
   - The camera: on an action the background, the Shadows and the stage push in on the actor and follow the hit (CSS translate /
     scale / rotate on .bt-bg, .bt-field and .gx-stage, so battle.js's own transforms and animations are untouched), then ease
     back. Never in Rush, reduced motion or Performance.
   - The HUD: the commands as Kat's ransom-note words fanned round the front fighter, the picked one on her red plate with its line
     under it (PERSONA, not Skill; no word art yet: drawn letters); the party as her black-and-white heads in the clock frames, HP
     and SP in the frame's slots (DANGER when low); the target's heart pierced by a clock hand on a red thread, its name bar with
     Kat's element icons; DOWN tags; hit / crit / weakness pops behind the damage number (Kat: pops never cover the number), an
     ink stain only now and then; 1 MORE, CRITICAL, Fight!, Victory; the turn-change slash at the start; pass-it-on hands on a
     baton pass (Solar and a romanced partner: their sweet picture, flipped when it comes back to Solar; else the slap); the
     All-Out plate as the prompt (the All-Out itself is today's). The skill / item / target lists, the log and the rest are
     restyled in gothic.css.
   - The navigator only speaks at big moments (quiet()): routine lines (crits, resists, cures, escapes, rush, tactics ...) are
     hushed; weakness found (the first a fight), all down, someone near death or knocked out, story and boss lines still speak.
   Settings: reduced motion (no camera, no body moves, single frames), Performance (no camera, no breathing), Reduce flashes (no
   flash stamps), screen shake off (no camera tilt), Rush (no camera, no wait), battle speed (every beat divided by it).
   Debug: window.__eqxGothic.state(). */
(function () {
  'use strict';
  if (window.FemcGothic) return;
  let cfg = null;
  try { cfg = window.parent !== window ? window.parent.FEMC_GAME_CONFIG : window.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox' || /[?&]nogothic=1\b/.test(location.search)) return;
  const R = window.EQX_REVAMP;
  if (!R || !R.fighters) return;

  const BASE = 'assets/femc/equinox/battle/art/revamp/', FV = '?v=' + (R.v || 1);
  const ui = n => BASE + 'ui/' + n + '.webp' + FV;
  const hasUI = n => !!(R.ui && R.ui[n]);
  // Equinox Act VI (fighters-act6.js EQX_ART_ALIAS): Solar's and Yunjin's awakened sheets and heads on Act VI saves; else the id.
  const AL = w => (window.EQX_ART_ALIAS || {})[w] || w;
  // Dec 22 (equinox/looks.js): a worn Equinox look's frames (EQX_LOOK_ALIAS: solar → solar-<look>[-red]); heads stay hers.
  const LA = w => { const a = (window.EQX_LOOK_ALIAS || {})[w]; return a && R.fighters[a] ? a : AL(w); };
  const headSrc = w => BASE + 'heads/' + AL(w) + '.webp' + FV;
  const hasHead = w => !!(R.heads && R.heads[AL(w)]);
  const info = w => { const d = R.fighters[LA(w)]; return d && d.sheets && d.sheets.idle ? d : null; };
  const frameSrc = (w, s, n) => BASE + 'fighters/' + LA(w) + '/' + s + '-' + n + '.webp' + FV;
  // Which way each fighter was drawn (checked by eye, Dec 2); everyone faces the Shadows (left) on screen.
  const DRAWN = { solar: 'left', haechan: 'right', jungwon: 'right', minji: 'right', yukari: 'right', aigis: 'right', hanni: 'right', hyein: 'right',
    yunjin: 'right', jihoon: 'right', akihiko: 'left', mitsuru: 'left', junpei: 'left', shinjiro: 'left',
    chaewon: 'left', sakura: 'left', kazuha: 'left', eunchae: 'left' }; // Act VI's four: TODO(Kat) check by eye
  // An alias's own sheets drawn the other way from its fighter's (Act VI's awakened Yunjin keeps her old left-facing frames)
  const DRAWN_ART = { 'yunjin-awakened': 'left' };
  const DASH_FLIP = { aigis: 1, mitsuru: 1, junpei: 1 };
  // Solar's remade frames (EQUINOX-ART-TODO 90, Dec 19): her sheets hold 8-11 frames, so her moves run through these longer
  // lists at shorter steps; slots 0-5 of each sheet keep the old meanings (rest poses, single poses), the new in-betweens sit
  // at 6+. key: [[sheet, n] list, ms per frame]; a fighter or key missing here plays the call's own six-frame list.
  // IDLE_MS: ms per breathing frame (the tick is TICK ms; the six-frame fighters step every 340).
  const S_ = (s, l) => l.map(n => [s, n]);
  // Haechan's remade frames (Dec 19) use the same sheet layout (tools/equinox-solar-hq.py MAP), so he shares her lists.
  const FLOW = { solar: {
    atkUp: [S_('attack', [0, 6, 1]), 100], atkFast: [S_('attack', [2, 7, 3, 4]), 105],
    atkHits: [[300, 2], [385, 7], [470, 3], [640, 4], [980, 5]],
    pick: [S_('persona', [6]), 100], callUp: [S_('persona', [0, 1, 2]), 170], cast: [S_('persona', [7, 3, 4, 8]), 95],
    hurt: [S_('hurt', [0, 1, 6]), 105], hurtBack: [S_('hurt', [1, 6]), 190], ko: [S_('hurt', [7, 8]), 160],
    dodge: [S_('moves', [7, 1]), 190], dash: [S_('moves', [6, 0]), 300], allout: [S_('moves', [6, 0]), 350],
    guard: [S_('commands', [0, 1]), 150], guardHit: [S_('commands', [6, 1]), 170], item: [S_('commands', [2, 3, 7]), 170], point: [S_('commands', [8, 4]), 120],
    wave: [S_('commands', [9, 5]), 250], win: [S_('moves', [2, 8, 3, 9, 4]), 145]
  } };
  FLOW.haechan = FLOW.solar; FLOW.jungwon = FLOW.solar;  // Dec 20: Jungwon's remake has the same frame map
  FLOW.minji = FLOW.solar;  // Dec 30: Minji's remake (MJR-1..54) too: draw-release shots, analyze point, pass wave, bow-planted win
  FLOW.jihoon = FLOW.solar;  // Dec 30: Jihoon's remake (JHR-1..54) too, drawn facing right now: punch / hook / kick, power punch, hand-in-pocket win
  FLOW.hanni = FLOW.hyein = FLOW.yunjin = FLOW.solar;  // Dec 30: their remakes (HNR / HYR / YJR-1..54) too, all drawn facing right now:
  //   Hanni's twin blades, Hyein's rope darts, Yunjin's belled chain
  const IDLE_MS = { solar: 255, haechan: 255, jungwon: 255, minji: 255, jihoon: 255, hanni: 255, hyein: 255, yunjin: 255 }, TICK = 85;
  const fw = (f, key, list, ms) => { const x = FLOW[f.mid] && FLOW[f.mid][key]; return x || [list, ms]; };
  const ATK_HITS = [[300, 2], [470, 3], [780, 4], [980, 5]];
  // standing heights, Solar = 1 (body-place.js's sizing targets)
  const HT = { solar: 1, haechan: 1.06, jungwon: 1.08, jihoon: 1.1, akihiko: 1.1, shinjiro: 1.14, junpei: 1.07, mitsuru: 1.04, yukari: .98, minji: 1,
    hanni: .97, hyein: .99, yunjin: 1.01, aigis: 1, ken: .88, koromaru: 1, chaewon: .99, sakura: .98, kazuha: 1.03, eunchae: .97 };
  const WORDS = { attack: 'word-attack', skill: 'word-skill', guard: 'word-guard', item: 'word-item', tactics: 'word-tactics', shift: 'word-pass' };
  const SAYS = { skill: 'Persona', shift: 'Pass' };
  // the picked word's own short line under its plate (161: "Strike with her glaive"); battle.js's full description stays in the
  // page for screen readers, visually hidden on wide screens
  const SHORT = { attack: 'Strike with your weapon', skill: 'Call your Persona', guard: 'Brace for the next hit', item: 'Something from your coat',
    tactics: 'Turn to a teammate', analyze: 'Read a Shadow, or a friend', escape: 'Run for the rope', theurgy: 'Your Theurgy is ready',
    duo: 'Two of you, together', six: 'All six, on purpose', shift: 'Pass the turn on', bond: 'Solar and a partner, together' };
  const EL = { slash: 'sl', strike: 'st', pierce: 'pi', fire: 'fi', ice: 'ic', elec: 'el', electric: 'el', wind: 'wi', light: 'li', bless: 'li', dark: 'da', curse: 'da', almighty: 'al' };
  const PASS_ART = R.pass || {};

  let A = null, BT = null, root = null, stage = null, figs = new Map(), front = null, frontId = '', tick = null, mo = null, built = 0;
  let curU = null, camOn = false, layers = [], lastSel = -1, navMood = '', weakSaid = false, timers = [];
  const kept = [];
  const later = (fn, ms) => { const t = setTimeout(() => { timers = timers.filter(x => x !== t); try { fn(); } catch (e) {} }, ms / spd()); timers.push(t); return t; };
  const spd = () => { try { return Math.max(.25, A.speed() || 1); } catch (e) { return 1; } };
  const still = () => { try { return A.reduced(); } catch (e) { return false; } };
  const quietMo = () => { try { return still() || A.perf(); } catch (e) { return true; } };
  const camOK = () => { try { return !still() && !A.perf() && !A.rush(); } catch (e) { return false; } };
  const wide = () => !(A && A.phone && A.phone());
  const U = () => Math.min(innerHeight / 100, innerWidth * .005625);

  /* ── Fighters ── */
  function legacyOf(mid) { try { return !info(mid) || A.wornPose(mid); } catch (e) { return !info(mid); } }
  function makeFig(u) {
    const mid = u.mid, d = info(mid), legacy = legacyOf(mid);
    const el = document.createElement('div');
    el.className = 'gx-f' + (legacy ? ' legacy' : '');
    el.dataset.mid = mid; el.dataset.id = u.id;
    el.innerHTML = '<div class="gx-fl"><img alt="" draggable="false"></div>';
    const img = el.querySelector('img');
    el.style.setProperty('--ht', HT[mid] || 1);
    if (!legacy) {
      el.style.setProperty('--asp', (d.canvas[0] / d.canvas[1]).toFixed(4));
      el.style.setProperty('--nk', (d.canvas[1] / d.fig).toFixed(4));
      el.style.setProperty('--dn', ((d.canvas[1] - d.baseline) / d.fig).toFixed(4));
      el.style.setProperty('--cxr', (d.cx / d.canvas[0]).toFixed(4));
      Object.keys(d.sheets).forEach(s => { for (let n = 0; n < d.sheets[s]; n++) { const im = new Image(); im.src = frameSrc(mid, s, n); kept.push(im); } });
    } else {
      let src = ''; try { src = A.fieldPose(mid); } catch (e) {}
      if (src) img.src = src;
      el.style.setProperty('--pz', (A.poseScale ? A.poseScale(mid) : 1) || 1);
    }
    stage.querySelector('.gx-figs').appendChild(el);
    const f = { mid, id: u.id, el, img, d, legacy, n: Math.floor(Math.random() * 6), hold: false, tok: 0, flip: false, dash: false, cur: '' };
    figs.set(u.id, f);
    if (!legacy) show(f, 'idle', f.n);
    return f;
  }
  function face(f) {
    // base: drawn right → mirror so they face left; escape glance turns them; the flipped dash frames turn again
    let m = (DRAWN_ART[LA(f.mid)] || DRAWN[f.mid]) === 'right';
    if (f.flip) m = !m;
    if (f.dash && DASH_FLIP[f.mid]) m = !m;
    f.el.classList.toggle('mir', m);
  }
  function show(f, s, n) {
    if (!f || f.legacy) return;
    if (!f.d.sheets[s]) { s = 'idle'; n = 0; }
    f.dash = s === 'moves' && n <= 1;
    face(f);
    const u = frameSrc(f.mid, s, n);
    if (f.cur !== u) { f.cur = u; f.img.src = u; }
  }
  function unitOf(f) { try { return A.B.U(f.id); } catch (e) { return null; } }
  // the resting pose: down / knocked out, guarding, kneeling near death, else breathing
  function restOf(f) {
    const u = unitOf(f);
    if (!u) return null;
    if (u.dead) return ['hurt', 4];
    if (u.down) return ['hurt', 4];
    if (u.guard) return ['commands', 1];
    if (u.hp > 0 && u.hp <= u.maxHp * .3) return ['hurt', 3];
    return null;
  }
  function rest(f) {
    if (!f || f.legacy) return;
    f.hold = false; f.tok++;
    const r = restOf(f);
    if (r) show(f, r[0], r[1]); else show(f, 'idle', f.n);
    f.el.classList.toggle('ko', !!(unitOf(f) || {}).dead);
  }
  // a run of frames [[sheet, n], ...]; then: 'hold' keeps the last, else back to rest
  function seq(f, list, ms, then) {
    if (!f || f.legacy) return;
    const tok = ++f.tok; f.hold = true;
    if (still()) list = [list[list.length - 1]];
    list.forEach((x, i) => later(() => { if (f.tok === tok) show(f, x[0], x[1]); }, i * ms));
    if (then !== 'hold') later(() => { if (f.tok === tok) rest(f); }, list.length * ms + (typeof then === 'number' ? then : 0));
  }
  // a beat for this fighter that only plays if nothing newer has taken it over since
  function fl(f, ms, fn) { const tok = f.tok; later(() => { if (f.tok === tok) fn(); }, ms); }
  function pose(f, s, n) { if (!f || f.legacy) return; f.tok++; f.hold = true; show(f, s, n); }
  function step() {
    if (!BT || !root.isConnected) { stop(); return; }
    if (quietMo()) return;
    figs.forEach(f => {
      if (f.hold || f.legacy) return;
      if (restOf(f)) return;
      f.t = (f.t || 0) + TICK; const every = IDLE_MS[f.mid] || 340;
      if (f.t < every) return; f.t = 0;
      f.n = (f.n + 1) % ((f.d && f.d.sheets.idle) || 6); show(f, 'idle', f.n);
    });
  }
  function stop() { if (tick) { clearInterval(tick); tick = null; } timers.forEach(clearTimeout); timers = []; }

  /* Slots: the one acting at the front, the rest behind (wide screens; on phones only the front, where battle.js's fighter stands). */
  function arrange() {
    if (!BT) return;
    let fid = BT.fighter && BT.fighter.dataset.id;
    if (!fid || !figs.has(fid)) { const up = A.B.party().find(p => !p.dead) || A.B.party()[0]; fid = up ? up.id : ''; }
    frontId = fid; front = figs.get(fid) || null;
    let k = 0;
    A.B.party().forEach(p => {
      const f = figs.get(p.id); if (!f) return;
      const slot = p.id === fid ? 'front' : 'm' + Math.min(2, k++);
      f.el.dataset.slot = slot;
      if (slot === 'front' && f.flip) { f.flip = false; face(f); }
      f.el.classList.toggle('ko', !!p.dead);
    });
    root.classList.toggle('gx-legacy', !!(front && front.legacy));
    lowCheck();
    if (!wide()) trackPhone(); else ['--fx', '--fb', '--fnf'].forEach(k => stage.style.removeProperty(k));
  }
  // phones: the front stands where battle.js's field fighter is (its box is laid out by battle.css, kept invisible)
  function trackPhone() {
    const fb = BT.fighter; if (!fb || fb.hidden) return;
    const r = fb.getBoundingClientRect(), Rr = root.getBoundingClientRect();
    if (!r.height) return;
    stage.style.setProperty('--fx', (r.left + r.width / 2 - Rr.left).toFixed(0) + 'px');
    stage.style.setProperty('--fb', (Rr.bottom - r.bottom).toFixed(0) + 'px');
    stage.style.setProperty('--fnf', (r.height * .9).toFixed(0) + 'px');
  }
  function lowCheck() {
    const u = front && unitOf(front);
    root.classList.toggle('gx-low', !!(u && !u.dead && u.hp <= u.maxHp * .3));
  }

  /* ── The camera: background, Shadows and the stage push in on a point (root px) so it lands at qx, qy of the screen ── */
  function camLayers() {
    layers = [root.querySelector(':scope > .bt-bg'), BT.field, stage].filter(Boolean).map(el => ({ el, x: el.offsetLeft, y: el.offsetTop }));
  }
  function cam(p, s, rot, ms, qx, qy) {
    if (!camOK() || !wide() || !p) return;
    camOn = true;
    try { if (!A.shake()) rot = 0; } catch (e) {}
    const W = root.clientWidth, H = root.clientHeight, sl = Math.abs(rot) * Math.PI / 180 * .7 * Math.max(W, H);
    let tx = (qx == null ? .5 : qx) * W - s * p.x, ty = (qy == null ? .5 : qy) * H - s * p.y;
    const fit = (v, L) => { const lo = L + sl - 1.03 * s * L, hi = .03 * s * L - sl; return lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)); };
    tx = fit(tx, W); ty = fit(ty, H);
    const d = Math.round((ms || 420) / spd()) + 'ms';
    layers.forEach(L => {
      const st = L.el.style;
      st.transitionProperty = 'translate, scale, rotate'; st.transitionDuration = d; st.transitionTimingFunction = 'cubic-bezier(.45, 0, .2, 1)';
      st.transformOrigin = (p.x - L.x).toFixed(1) + 'px ' + (p.y - L.y).toFixed(1) + 'px';
      st.translate = (tx + (s - 1) * p.x).toFixed(1) + 'px ' + (ty + (s - 1) * p.y).toFixed(1) + 'px';
      st.scale = String(s); st.rotate = rot + 'deg';
    });
  }
  function camRest(ms) {
    if (!camOn) return;
    camOn = false;
    const d = Math.round((ms == null ? 480 : ms) / spd()) + 'ms';
    layers.forEach(L => { const st = L.el.style; st.transitionDuration = d; st.translate = ''; st.scale = ''; st.rotate = ''; });
    later(() => { if (!camOn) layers.forEach(L => { L.el.style.transformOrigin = ''; L.el.style.transitionProperty = ''; }); }, (ms || 480) + 60);
  }
  // a point on the front fighter: fx / fy of its idle figure (0 = left / head, 1 = right / feet), in root px, read at rest
  function figPt(f, fx, fy) {
    f = f || front; if (!f) return null;
    const box = f.legacy ? BT.fighter : f.el;
    if (!box || box.hidden) return null;
    const r = box.getBoundingClientRect(), Rr = root.getBoundingClientRect();
    if (f.legacy || !f.d) return { x: r.left + r.width * fx - Rr.left, y: r.top + r.height * fy - Rr.top };
    const d = f.d, H = r.height, figH = H * d.fig / d.canvas[1], top = r.top + H * d.baseline / d.canvas[1] - figH;
    return { x: r.left + r.width * (d.cx / d.canvas[0]) + (fx - .5) * figH * .6 - Rr.left, y: top + fy * figH - Rr.top };
  }
  function foePt(id) {
    const en = BT.enemies.get(id); if (!en) return null;
    const sh = en.querySelector('.sh') || en, r = sh.getBoundingClientRect(), Rr = root.getBoundingClientRect();
    return { x: r.left + r.width / 2 - Rr.left, y: r.top + r.height * .48 - Rr.top, w: r.width, h: r.height };
  }

  /* ── Effects on the screen ── */
  function fxAdd(cls, x, y, html, ms, host) {
    const d = document.createElement('div');
    d.className = cls; d.style.left = x + 'px'; d.style.top = y + 'px'; d.innerHTML = html || '';
    (host || BT.fx).appendChild(d);
    later(() => d.remove(), ms || 1200);
    return d;
  }
  // Kat's damage pops (65D): crit / weak / hit, six frames on one box; plays once in BT.fx under the number
  function pop(nm, x, y, o) {
    const d = R.fx && R.fx[nm]; if (!d || !d.size || !BT) return;
    o = o || {};
    const hole = d.hole && d.hole[2], ax = o.ax != null ? o.ax : hole ? hole[0] : d.c[0], ay = o.ay != null ? o.ay : hole ? hole[1] : d.c[1];
    const im = document.createElement('img'); im.alt = ''; im.className = 'gx-pop ' + nm;
    im.style.cssText = 'left:' + x.toFixed(0) + 'px;top:' + y.toFixed(0) + 'px;height:' + o.h + ';transform:translate(' + (-ax * 100).toFixed(1) + '%,' + (-ay * 100).toFixed(1) + '%)' + (o.flip ? ' scaleX(-1)' : '');
    BT.fx.prepend(im);
    const src = n => BASE + 'fx/' + nm + '-' + n + '.webp' + FV;
    if (still()) { im.src = src(2); later(() => im.remove(), 600); return; }
    let n = 0;
    (function go() { if (n >= d.n || !im.isConnected) { im.remove(); return; } im.src = src(n++); setTimeout(go, (o.ms || 70) / Math.min(spd(), 2)); })();
  }
  function ink(x, y) {
    const d = R.fx && R.fx.ink; if (!d || quietMo()) return;
    const n = Math.floor(Math.random() * (d.n || 6));
    const im = document.createElement('img'); im.alt = ''; im.className = 'gx-ink'; im.src = BASE + 'fx/ink-' + n + '.webp' + FV;
    im.style.cssText = 'left:' + x.toFixed(0) + 'px;top:' + y.toFixed(0) + 'px;rotate:' + Math.round(Math.random() * 60 - 30) + 'deg';
    BT.fx.prepend(im); later(() => im.remove(), 1700);
  }
  const preUI = ['onemore', 'critical', 'down', 'start', 'victory', 'wipe', 'allout', 'danger', 'target-ring', 'target-heart', 'cmd2-plate-on', 'bubble', 'plate-name', 'head-frame', 'head-frame-on', 'word-pass'];
  function stampArt(img, text, ms) {
    if (!hasUI(img)) return;
    const s = document.createElement('div');
    s.className = 'gx-stamp ' + img; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<span class="sa"><img alt="" src="' + ui(img) + '">' + (text ? '<b>' + text + '</b>' : '') + '</span>';
    root.appendChild(s);
    later(() => s.classList.add('off'), ms || 1000);
    later(() => s.remove(), (ms || 1000) + 400);
  }
  function wipe() {
    if (!hasUI('wipe') || quietMo()) return;
    const w = document.createElement('div'); w.className = 'gx-wipe'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = '<img alt="" src="' + ui('wipe') + '">';
    root.appendChild(w); later(() => w.remove(), 900);
  }
  const SHIELD = (() => { let s = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke-width="1.6"/><circle cx="50" cy="50" r="38" stroke-width=".8" stroke-dasharray="1 3"/>'; for (let k = 0; k < 24; k++) { const a = k * 15 * Math.PI / 180; s += '<circle cx="' + (50 + Math.sin(a) * 47).toFixed(1) + '" cy="' + (50 - Math.cos(a) * 47).toFixed(1) + '" r="3" stroke-width="1" fill="none"/>'; } return s + '</svg>'; })();
  const VIAL = '<svg viewBox="0 0 30 46"><path d="M11 2h8v5h-8z" fill="#4a0a12"/><path d="M12 7h6v7c6 2 10 8 10 15 0 9-6 15-13 15S2 38 2 29c0-7 4-13 10-15z" fill="rgba(246,239,233,.25)" stroke="#f6efe9" stroke-width="1.4"/><path d="M4 30c0 7 5 12 11 12s11-5 11-12c-4 2-8-2-11 0s-7 2-11 0z" fill="#d7102c"/><path d="M9 20c-2 2-3 5-3 8" stroke="#f6efe9" stroke-width="1.2" fill="none"/></svg>';

  /* ── The command fan (wide screens): Kat's words round the front fighter; the picked one on the red plate, its line under it ── */
  function ransom(w) {
    const S = [1, .8, .94, 1.06, .86, .98, .82], Rr = [-5, 4, -3, 6, -2, 5, -4], Y = [0, -.06, .05, -.03, .07, -.05, .03];
    return String(w).toUpperCase().split('').map((c, i) => {
      const b = i === 0, inv = !b && (i + w.length) % 4 === 2;
      return '<i class="' + (b ? 'b' : '') + (inv ? ' inv' : '') + '" style="--s:' + (b ? 1.3 : S[i % 7]) + ';--r:' + Rr[(i + w.length) % 7] + 'deg;--y:' + Y[i % 7] + 'em">' + (c === ' ' ? '&nbsp;' : c.replace(/[<&]/g, '')) + '</i>';
    }).join('');
  }
  function dressMenu() {
    const body = BT.body, ul = body && body.querySelector('.bt-menu.root');
    BT.cmd.classList.toggle('gx-root', !!ul);
    BT.cmd.classList.toggle('gx-sub', !ul && !!body.querySelector('.bt-menu'));
    if (!ul) { lastSel = -1; return; }
    if (!ul._gx) {
      ul._gx = 1; lastSel = -1;
      ul.querySelectorAll(':scope > li > .bt-mi').forEach(b => {
        const v = b.dataset.v, sp = b.querySelector(':scope > span:not(.r)');
        const label = sp ? sp.textContent : v;
        if (WORDS[v] && hasUI(WORDS[v])) b.insertAdjacentHTML('afterbegin', '<img class="gx-w" alt="" src="' + ui(WORDS[v]) + '">');
        else b.insertAdjacentHTML('afterbegin', '<span class="gx-rn" aria-hidden="true">' + ransom(SAYS[v] || label) + '</span>');
        b.classList.add('gx-mi');
        if (SAYS[v]) b.setAttribute('aria-label', SAYS[v]);
        let line = SHORT[v] || '';
        if (v === 'skill' && curU && curU.persona) line = 'Call ' + curU.persona;
        if (line) { const ln = document.createElement('span'); ln.className = 'gx-line'; ln.setAttribute('aria-hidden', 'true'); ln.textContent = line; b.parentElement.appendChild(ln); }
      });
    }
    fan(ul);
  }
  /* The fan. Mouse safety (the Solstice menu's Nov 3 hover bug): on wide screens each <li> is the hit area (its button takes no
     pointer events; the li hands pointerenter / click on to it, so listMenu's own handlers run). The tiles never move under a
     resting pointer: the picked tile grows downward to hold its line, the tiles after it step down by the same amount, the tiles
     before it stay put, and the fan's total height is the same whichever is picked. */
  // The fan starts right of the Shadows' area (.bt-field ends at 39vw on wide screens; fitFoes keeps every Shadow inside it).
  const FAN_X = 41.5;
  function fan(ul) {
    const lis = [...ul.querySelectorAll(':scope > li')], n = lis.length;
    const sel = lis.findIndex(li => li.querySelector('.bt-mi.sel'));
    const key = sel + '|' + innerWidth + 'x' + innerHeight;
    if (ul._fan === key) return;
    ul._fan = key; lastSel = sel;
    lis.forEach((li, i) => li.classList.toggle('gx-on', i === sel));
    if (!wide()) { lis.forEach(li => ['--x', '--y', '--r', '--h'].forEach(k => li.style.removeProperty(k))); return; }
    lis.forEach(li => {
      if (li._gx) return; li._gx = 1;
      const b = li.querySelector('.bt-mi'); if (!b) return;
      li.addEventListener('mousedown', ev => ev.preventDefault());
      li.addEventListener('pointerenter', () => { if (!b.classList.contains('sel')) b.dispatchEvent(new PointerEvent('pointerenter')); });
      li.addEventListener('click', ev => { if (ev.target === li) b.click(); });
    });
    // kept between the top strip (TOP) and the bottom edge; with 8-10 words the steps tighten (never under one word's height)
    const TOP = 15, BOT = 92, k = U() / (innerHeight / 100), after = 4.6 * k, wordH = 6 * k;
    const P = Math.max(5.6 * k, Math.min(11.5, (BOT - TOP - after - wordH) / Math.max(1, n - 1)));
    const total = (n - 1) * P + after + wordH, y0 = Math.max(TOP, Math.min(BOT - total, 50 - total / 2));
    lis.forEach((li, i) => {
      const yc = y0 + i * P + P / 2 - 50;
      li.style.setProperty('--x', (FAN_X + .004 * yc * yc).toFixed(2) + 'vw');
      li.style.setProperty('--y', (y0 + i * P + (sel >= 0 && i > sel ? after : 0)).toFixed(2) + 'vh');
      li.style.setProperty('--h', (P + (i === sel ? after : 0)).toFixed(2) + 'vh');
      li.style.setProperty('--r', (yc * .16).toFixed(1) + 'deg');
    });
  }

  /* The Shadows fit the left area (wide screens): their row is scaled (battle.css's --ek, 1.35 there by default) so the sum of their
     widths plus the gaps fits .bt-field's inner width: 1 to 5 Shadows always end left of the fan. Read off battle.js's own --w / --k. */
  function fitFoes() {
    if (!BT || !BT.field) return;
    if (!wide()) { if (BT.field._ek) { BT.field._ek = 0; BT.field._ekKey = ''; BT.field.style.removeProperty('--ek'); } return; }
    const live = [...BT.enemies.values()].filter(en => !en.classList.contains('gone'));
    if (!live.length) return;
    const key = live.map(en => en.dataset.id).join() + '|' + innerWidth + 'x' + innerHeight;
    if (BT.field._ekKey === key) return; // only when a Shadow comes or goes, or the window changes
    BT.field._ekKey = key;
    const kk = parseFloat(root.style.getPropertyValue('--k')) || 1;
    const sum = live.reduce((a, en) => a + (parseFloat(en.style.getPropertyValue('--w')) || 220), 0) * kk;
    const cs = getComputedStyle(BT.field), gap = parseFloat(cs.columnGap) || 0;
    const avail = BT.field.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - gap * (live.length - 1);
    const ek = Math.max(.3, Math.min(1.35, avail / Math.max(1, sum)));
    if (Math.abs(ek - (BT.field._ek || 0)) > .004) { BT.field._ek = ek; BT.field.style.setProperty('--ek', ek.toFixed(3)); }
  }

  /* ── Party heads: Kat's black-and-white cut-outs in her clock frames ── */
  function dressCards() {
    BT.cards.forEach((c, id) => {
      if (c._gx) return; c._gx = 1;
      const u = A.B.U(id), mid = u && u.mid;
      c.insertAdjacentHTML('afterbegin', '<img class="gx-frm off" alt="" src="' + ui('head-frame') + '"><img class="gx-frm on" alt="" src="' + ui('head-frame-on') + '">' +
        (hasHead(mid) ? '<img class="gx-head" alt="" src="' + headSrc(mid) + '">' : '') + '<img class="gx-dz" alt="" src="' + ui('danger') + '">');
      c.classList.add('gx-card'); if (hasHead(mid)) c.classList.add('gx-has-head');
    });
  }

  /* ── The target: a heart pierced by a clock hand on a red thread, the name bar with Kat's element icons ── */
  function dressPlates() {
    BT.enemies.forEach((en, id) => {
      const pl = en.querySelector(':scope > .bt-plate'), mk = en.querySelector(':scope > .gx-mark');
      if (pl && !pl._gx) {
        pl._gx = 1;
        pl.querySelectorAll('.bt-aff').forEach(a => {
          const k = EL[String(a.getAttribute('title') || '').toLowerCase()];
          if (k && hasUI('el-' + k)) a.insertAdjacentHTML('afterbegin', '<img class="gx-el" alt="" src="' + ui('el-' + k) + '">');
        });
      }
      if (pl && en.classList.contains('targeted') && !mk) {
        en.insertAdjacentHTML('beforeend', '<i class="gx-mark" aria-hidden="true"><img class="ring" alt="" src="' + ui('target-ring') + '"><img class="heart" alt="" src="' + ui('target-heart') + '"></i>');
      } else if ((!pl || !en.classList.contains('targeted')) && mk) mk.remove();
    });
    thread();
  }
  let thrKey = '';
  function thread() {
    const svg = stage.querySelector('.gx-thread'), path = svg && svg.firstElementChild;
    const tg = [...BT.enemies.entries()].filter(([, en]) => en.querySelector(':scope > .gx-mark'));
    if (!path) return;
    if (tg.length !== 1 || !wide() || camOn) { path.classList.remove('on'); thrKey = ''; return; }
    const h = figPt(front, .3, .42), p = foePt(tg[0][0]); if (!h || !p) return;
    const W = root.clientWidth, H = root.clientHeight, mx = (h.x + p.x) / 2, my = Math.max(h.y, p.y) + H * .08;
    const d = 'M' + h.x.toFixed(0) + ' ' + h.y.toFixed(0) + 'Q' + mx.toFixed(0) + ' ' + my.toFixed(0) + ' ' + p.x.toFixed(0) + ' ' + p.y.toFixed(0);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    if (d !== thrKey) { thrKey = d; path.setAttribute('d', d); path.classList.remove('on'); void path.getBoundingClientRect(); path.classList.add('on'); }
  }
  // damage numbers: each digit its own slanted letter (the demo's .num)
  function dressPops(n) {
    if (!n.classList || !n.classList.contains('bt-pop')) return;
    const num = n.querySelector('.n'); if (!num || num._gx) return;
    num._gx = 1;
    const t = num.textContent;
    if (/^[+−-]?\d+$/.test(t)) num.innerHTML = t.split('').map((c, i) => '<i style="--r:' + [-6, 5, -3, 7, -4][i % 5] + 'deg">' + c + '</i>').join('');
  }

  /* ── Watch battle.js's own DOM (one observer; our own pieces never retrigger it) ── */
  let q = 0;
  function watch() {
    if (mo) mo.disconnect();
    mo = new MutationObserver(recs => {
      for (const r of recs) if (r.target === BT.fx || r.target.parentNode === BT.fx) r.addedNodes.forEach(n => n.nodeType === 1 && dressPops(n));
      if (q) return;
      q = requestAnimationFrame(() => { q = 0; if (!BT || !root.isConnected) return; fitFoes(); dressMenu(); dressPlates(); });
    });
    mo.observe(BT.cmd, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    mo.observe(BT.field, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    mo.observe(BT.fx, { childList: true });
  }

  function setup() {
    built++;
    root.classList.add('gx');
    root.classList.toggle('gx-wide', wide());
    stage = document.createElement('div');
    stage.className = 'gx-stage'; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '<div class="gx-dial"><svg viewBox="-100 -100 200 200"><line class="hh" x1="0" y1="6" x2="0" y2="-36"/><line class="mh" x1="0" y1="10" x2="0" y2="-60"/><circle class="hub" r="4"/></svg></div>' +
      '<div class="gx-figs"></div><svg class="gx-thread"><path d=""/></svg>';
    if (hasUI('burst')) { let u = ui('burst'); try { u = new URL(u, document.baseURI).href; } catch (e) {} stage.querySelector('.gx-dial').style.setProperty('--burst', 'url("' + u + '")'); }
    BT.field.after(stage);
    root.insertAdjacentHTML('beforeend', '<i class="gx-edge" aria-hidden="true"></i><i class="gx-lace t" aria-hidden="true"></i><i class="gx-lace b" aria-hidden="true"></i>' +
      ['tl', 'tr', 'bl', 'br'].map(c => '<i class="gx-corner ' + c + '" aria-hidden="true" style="background-image:url(\'' + ui('corner-' + c) + '\')"></i>').join(''));
    preUI.forEach(n => { if (hasUI(n)) { const im = new Image(); im.src = ui(n); kept.push(im); } });
    if (R.fx) Object.keys(R.fx).forEach(nm => { for (let n = 0; n < (R.fx[nm].n || 0); n++) { const im = new Image(); im.src = BASE + 'fx/' + nm + '-' + n + '.webp' + FV; kept.push(im); } });
    A.B.party().forEach(makeFig);
    dressCards();
    arrange(); fitFoes(); camLayers();
    watch();
    tick = setInterval(step, TICK);
  }

  /* ── The moments battle.js tells us about ── */
  const on = {
    build(o) {
      A = o.api; BT = A.BT; root = BT.root;
      stop(); figs.clear(); front = null; stage = null; kept.length = 0; camOn = false; weakSaid = false; navMood = ''; lastSel = -1;
      if (!root || (o.floor && o.floor.epi) || (BT.field && BT.field.classList.contains('trainyard'))) { BT = null; return; }
      try { setup(); } catch (e) { root.classList.remove('gx', 'gx-wide', 'gx-legacy'); if (stage) stage.remove(); stop(); BT = null; }
    },
    active(o) {
      // a new turn: whatever pose an earlier action left held lets go
      figs.forEach(f => { if (f.hold) rest(f); f.el.classList.remove('pick'); });
      camRest(380);
      if (!o.u || o.u.side === 'party') arrange();
      lowCheck();
    },
    menu(o) {
      curU = o.u || null;
      camRest(380);
      figs.forEach(f => { if (f.hold) rest(f); f.el.classList.remove('pick'); if (f.flip) { f.flip = false; face(f); } });
      arrange();
    },
    cmd(o) {
      const f = figs.get(o.u.id), c = o.c;
      if (!f) return;
      if (c === 'attack') pose(f, 'attack', 0);
      else if (c === 'skill' || c === 'theurgy' || c === 'duo' || c === 'six' || c === 'bond') seq(f, ...fw(f, 'pick', [['persona', 0]], 100), 'hold');
      else if (c === 'item') pose(f, 'commands', 2);
      else if (c === 'tactics') {
        seq(f, ...fw(f, 'point', [['commands', 4]], 120), 'hold');
        figs.forEach(m => { if (m !== f && !m.legacy && !(unitOf(m) || {}).dead) { m.el.classList.add('pick'); pose(m, 'attack', 0); } });
      } else if (c === 'escape') { f.flip = true; face(f); pose(f, 'idle', 0); cam(figPt(f, .5, .45), 1.3, 2, 420, .52, .5); }
      else if (c === 'shift') seq(f, ...fw(f, 'wave', [['commands', 5]], 250), 'hold');
    },
    use(o) {
      const f = figs.get(o.u.id); if (!f) return null;
      if (frontId !== f.id) arrange();
      const fast = A.rush() || still();
      if (o.kind === 'persona') {
        const t0 = o.e && o.e.tgts && o.e.tgts[0];
        f._tp = t0 && BT.enemies.has(t0) ? foePt(t0) : null; // read now, before the camera moves
        seq(f, ...fw(f, 'callUp', [['persona', 0], ['persona', 1]], 260), 'hold');
        if (!fast) cam(figPt(f, .45, .2), 1.45, -2.5, 520, .56, .42);
        return null;
      }
      // Attack: the camera pushes in on the wind-up, she lunges at the Shadow (the box slides over), strikes, comes back
      const tgt = o.e && o.e.tgts && o.e.tgts[0], fp = tgt && foePt(tgt);
      if (fast || f.legacy) { if (!f.legacy) seq(f, ...fw(f, 'atkFast', [['attack', 2], ['attack', 3], ['attack', 4]], 140), 200); return null; }
      const hp = figPt(f, .5, .42);
      cam(hp, 1.35, -2, 360, .58, .5);
      seq(f, ...fw(f, 'atkUp', [['attack', 0], ['attack', 1]], 150), 'hold');
      return new Promise(res => {
        later(res, 470);
        const hits = (FLOW[f.mid] && FLOW[f.mid].atkHits) || ATK_HITS;
        hits.forEach(h => fl(f, h[0], () => show(f, 'attack', h[1])));
        fl(f, 300, () => {
          if (fp && hp && wide()) { f.el.style.setProperty('--lx', Math.round(fp.x - hp.x + fp.w * .35) + 'px'); f.el.classList.add('lunge'); cam({ x: fp.x + fp.w * .2, y: fp.y }, 1.22, 1.5, 260, .5, .5); }
        });
        later(() => f.el.classList.remove('lunge'), 780);
        later(() => camRest(520), 980);
        fl(f, 1300, () => rest(f));
      });
    },
    cast(o) {
      const f = figs.get(o.u.id); if (!f) return;
      seq(f, ...fw(f, 'cast', [['persona', 2], ['persona', 3], ['persona', 4]], 110), 'hold');
      const fp = f._tp; f._tp = null;
      if (fp && !A.rush()) cam({ x: fp.x, y: fp.y }, 1.22, 1.5, 460, .5, .5);
      else camRest(300);
      later(() => camRest(520), 1050);
      fl(f, 1050, () => show(f, 'persona', 5));
      fl(f, 1500, () => rest(f));
    },
    nofx(o) { return o.kind === 'crit' || o.kind === 'weak'; }, // the legacy crit / weak bursts (pink, over the number): Kat's pops instead
    hit(o) {
      const e = o.e, at = o.at || { x: 0, y: 0 }, u = U();
      if (o.onEnemy && e.amount > 0) {
        if (e.aff !== 'drain') pop('hit', at.x + (Math.random() - .5) * 20, at.y + (Math.random() - .5) * 20, { h: (26 * u).toFixed(0) + 'px', ms: 55 });
        const len = String(e.amount).length;
        if (e.crit) pop('crit', at.x, at.y, { h: (25 * u).toFixed(0) + 'px', ms: 85 }); // CRITICAL itself: battle.js's crit strip, as Kat's art (word())
        else if (e.aff === 'weak') pop('weak', at.x - len * 2 * u, at.y, { h: (24 * u).toFixed(0) + 'px', ax: .62, ms: 85 });
        if (e.killed && Math.random() < .34) ink(at.x, at.y + 4 * u);
      }
      if (!o.onEnemy && o.t) {
        const f = figs.get(o.t.id);
        if (f && e.amount > 0 && e.aff !== 'drain') {
          if (e.killed) { const k = FLOW[f.mid] && FLOW[f.mid].ko; if (k && !still()) seq(f, k[0], k[1]); else { f.tok++; f.hold = false; rest(f); } }
          else if ((unitOf(f) || {}).guard && FLOW[f.mid] && FLOW[f.mid].guardHit) seq(f, ...FLOW[f.mid].guardHit);
          else if (f === front) { seq(f, ...fw(f, 'hurt', [['hurt', 0], ['hurt', 1]], 150), 120); if (!quietMo()) { f.el.classList.remove('recoil'); void f.el.offsetWidth; f.el.classList.add('recoil'); later(() => f.el.classList.remove('recoil'), 300); } }
          else { seq(f, ...fw(f, 'hurtBack', [['hurt', 1]], 380)); }
        }
        lowCheck();
      }
    },
    miss(o) { const f = figs.get(o.t.id); if (f) seq(f, ...fw(f, 'dodge', [['moves', 1]], 380)); },
    guard(o) {
      const f = figs.get(o.u.id); if (!f) return;
      seq(f, ...fw(f, 'guard', [['commands', 0], ['commands', 1]], 180), 'hold');
      fl(f, 700, () => rest(f));
      if (!A.rush() && !quietMo()) {
        const h = figPt(f, .5, .5); if (h) fxAdd('gx-shield', h.x, h.y, SHIELD, 1350);
        cam(figPt(f, .5, .45), 1.3, -1.5, 380, .55, .5); later(() => camRest(460), 800);
      }
    },
    item(o) {
      const f = figs.get(o.u.id); if (!f) return;
      seq(f, ...fw(f, 'item', [['commands', 2], ['commands', 3]], 240), 300);
      if (!A.rush() && !quietMo()) {
        cam(figPt(f, .42, .4), 1.35, -2, 380, .55, .5);
        later(() => { const s = figPt(f, .3, .3); if (s) fxAdd('gx-vial', s.x, s.y, VIAL, 1050); }, 220);
        later(() => camRest(460), 820);
      }
    },
    escape(o) {
      const f = front; if (!f) return;
      if (o.ok) { f.flip = true; seq(f, ...fw(f, 'dash', [['moves', 0]], 600), 'hold'); }
      else { seq(f, ...fw(f, 'dodge', [['moves', 1]], 380)); later(() => { f.flip = false; face(f); }, 400); camRest(400); }
    },
    shift(o) {
      const a = figs.get(o.a.id), b = figs.get(o.b.id);
      if (a) seq(a, ...fw(a, 'wave', [['commands', 5]], 250), 250);
      if (A.rush() || A.cutins() === 'off') return null;
      return hands(o.a, o.b);
    },
    heal(o) {
      const c = BT.cards.get(o.t.id);
      if (c) { c.classList.remove('gx-heal'); void c.offsetWidth; c.classList.add('gx-heal'); later(() => c.classList.remove('gx-heal'), 700); }
      const f = figs.get(o.t.id); if (f && !f.hold) rest(f);
      lowCheck();
    },
    word(o) {
      const w = o.el, t = String(o.text || '').replace(/<[^>]*>/g, '').trim().toUpperCase();
      w.classList.add('gx-word');
      const big = w.querySelector('.bt-big');
      const art = t === '1 MORE!' ? 'onemore' : t === 'CRITICAL!' ? 'critical' : '';
      if (art && hasUI(art) && big) { big.classList.add('gx-art'); [...big.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); big.insertAdjacentHTML('afterbegin', '<img class="gx-wd" alt="' + t + '" src="' + ui(art) + '">'); }
      else if (t === 'SHIFT') w.classList.add('gx-shift');
      else if (big && big.firstChild && big.firstChild.nodeType === 3) {
        const sp = document.createElement('span'); sp.className = 'gx-rn'; sp.innerHTML = ransom(big.firstChild.textContent); big.firstChild.replaceWith(sp);
      }
    },
    prompt(o) {
      const p = o.el; p.classList.add('gx-ao');
      const faces = p.querySelector('.bt-faces');
      if (faces && (o.parts || []).length && o.parts.every(x => hasHead(x.mid))) faces.innerHTML = o.parts.map(x => '<div class="gx-aoh"><img alt="" src="' + headSrc(x.mid) + '"></div>').join('');
    },
    intro(o) {
      const el = o.el; el.classList.add('gx-intro');
      // demo 117 take G (encounter.js): the cut into the fight, played over the battle screen; battle.js waits for it.
      // Rush or cut-ins Off, or nothing to draw it with: the turn-change slash and Fight! as before.
      const EN = window.FemcEqxEncounter;
      if (EN && !A.rush() && A.cutins() !== 'off') {
        let p = null;
        try { p = EN.play({ host: root, floor: o.floor, group: o.group, speed: spd(), reduced: still(), perf: A.perf(), calm: A.calm(), shake: A.shake(), sfx: A.sfx, mark: A.mark }); } catch (e) { p = null; }
        if (p) { el.style.visibility = 'hidden'; return p; }
      }
      wipe();
      if (hasUI('start')) el.insertAdjacentHTML('beforeend', '<span class="gx-start"><span class="sa"><img alt="" src="' + ui('start') + '"><b>Fight!</b></span></span>');
    },
    allout(o) { const f = o.u && figs.get(o.u.id); if (f) seq(f, ...fw(f, 'allout', [['moves', 0]], 700)); },
    win(o) {
      camRest(300);
      arrange();
      figs.forEach(f => {
        const u = unitOf(f); if (!u || u.dead || f.legacy) return;
        if (f === front) seq(f, ...fw(f, 'win', [['moves', 2], ['moves', 3], ['moves', 4]], 240), 'hold'); else pose(f, 'moves', 4);
        f.el.classList.add('win');
      });
      stampArt('victory', 'Victory', 1500);
    }
  };

  /* Pass it on (65C): Solar and a romanced partner pass with their own sweet picture (flipped when it comes back to Solar);
     everyone else gets the slap. ~0.7 s (slap) or ~1.1 s (sweet), battle speed applies; battle.js waits for it (capped). */
  function hands(a, b) {
    let who = 'slap', flip = false;
    const other = a.mid === 'solar' ? b : b.mid === 'solar' ? a : null;
    try { if (other && PASS_ART[other.mid] && A.loveRank(other.mid) > 0) { who = other.mid; flip = b.mid === 'solar'; } } catch (e) {}
    const P = PASS_ART[who]; if (!P) return null;
    const cute = who !== 'slap';
    const ms = cute ? [160, 140, 190, 380, 140, 120] : [70, 70, 200, 160, 100, 120];
    const H = document.createElement('div');
    H.className = 'gx-hand go'; H.setAttribute('aria-hidden', 'true');
    H.innerHTML = '<i class="dim"></i><img class="pic" alt=""><img class="wd" alt="" src="' + ui('word-pass') + '"><div class="nm"></div>';
    H.querySelector('.nm').textContent = b.name + (b.mid === 'solar' ? ': back to her' : ' takes it');
    const pic = H.querySelector('.pic');
    pic.style.transform = 'translate(-50%, ' + (-(P.c ? P.c[1] : .5) * 100).toFixed(1) + '%)' + (flip ? ' scaleX(-1)' : '');
    root.appendChild(H);
    const src = n => BASE + 'pass/' + who + '-' + n + '.webp' + FV;
    if (still()) { pic.src = src(3); H.classList.add('word', 'tagged'); }
    let t = 0;
    if (!still()) ms.forEach((m, n) => { later(() => { pic.src = src(n); if (!cute && n === 2) { H.classList.add('hit', 'word', 'tagged'); } if (!cute && n === 4) H.classList.remove('hit'); if (cute && n === 3) H.classList.add('tagged'); }, t); t += m; });
    else t = 700;
    return new Promise(res => { later(() => H.classList.add('out'), t + 60); later(() => { H.remove(); res(); }, t + 320); });
  }

  /* The navigator speaks only at big moments (Kat, demo 161): routine lines hushed. Trouble lines get the red bubble. */
  const HUSH = new Set(['crit', 'resist', 'null', 'drain', 'repel', 'hurt', 'cured', 'shift', 'escape', 'escapeFail', 'fled', 'ward', 'taunt', 'flank', 'counter',
    'endure', 'kitsune', 'theurgyReady', 'tactics', 'analyze', 'rushOn', 'rushStop', 'tired', 'found', 'flushed', 'shielded', 'last', 'insta', 'shatter',
    'hidden', 'shufflePenalty', 'win', 'bluff', 'shockBack']);
  const TROUBLE = new Set(['danger', 'ko', 'solarDown']);
  function quiet(key) {
    if (!BT || !root || !root.isConnected) return false;
    key = String(key || '');
    if (HUSH.has(key) || /^foe_/.test(key)) return true;
    if (key === 'weak') { if (weakSaid) return true; weakSaid = true; }
    navMood = TROUBLE.has(key) || /^ally_/.test(key) ? 'trouble' : '';
    requestAnimationFrame(() => { if (BT && BT.nav) BT.nav.classList.toggle('gx-trouble', navMood === 'trouble'); });
    return false;
  }

  let rz = 0;
  addEventListener('resize', () => {
    if (rz || !BT) return;
    rz = requestAnimationFrame(() => { rz = 0; if (!BT || !root.isConnected) return; root.classList.toggle('gx-wide', wide()); camRest(0); fitFoes(); camLayers(); arrange(); lastSel = -1; dressMenu(); });
  });

  window.FemcGothic = {
    on(kind, o) { const f = on[kind]; if (!f) return null; if (kind !== 'build' && !BT) return null; return f(o || {}); },
    quiet,
    // the front fighter's casting hand (the red thread's start) and her floor, in battle-root px, while mid is at the front
    // (fx-revamp.js, the skill effects' wind-up and travel); null when someone else is at the front or nothing is built
    hand(mid) {
      if (!BT || !front || front.mid !== mid || !root || !root.isConnected) return null;
      const h = figPt(front, .3, .42), top = figPt(front, .5, 0), foot = figPt(front, .5, 1);
      return h && top && foot ? { x: h.x, y: h.y, r: Math.max(14, (foot.y - top.y) * .07), fy: foot.y, fx: foot.x } : null;
    }
  };
  window.__eqxGothic = { state: () => ({ built, front: front && front.mid, figs: [...figs.values()].map(f => ({ mid: f.mid, slot: f.el.dataset.slot, legacy: f.legacy, src: f.cur })), cam: camOn, wide: BT ? wide() : null }) };
})();
