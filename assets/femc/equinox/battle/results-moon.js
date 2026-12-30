/* Persona 3: Equinox · the results screen, "the moon lets go" (Dec 29 2026; Kat approved demo 179,
   mockups/equinox-ideas/results-3.html: "demo 179 looks great!!!!! put it in the game"). Loaded only on femc-battle.html's Equinox
   line (with results-moon.css) and a no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice keep battle.js
   resultsScreen(). `?nomoon=1` turns it off.
   - Hook (battle.js results(), default-off): after the level-up posters (levelup.js), each pass of the results loop asks
     `FemcResults.on(o, g)`; true → `await FemcResults.run(api)` in place of resultsScreen(o, g, first), returning the same values
     ('next' = Continue, 'tree', 'party', 'equip', 'menu'); the Skills / party / equip / menu screens come back into it with
     first = false, which shows the finished screen at once. If run() throws, battle.js falls back to resultsScreen.
     api: o, g, first, save, D, E, need, show, sfx, mark, buttonNav, setCtl, pimg, poseFrames(mid) (battle pose frames or null),
     wornPose(mid), BR (story fights: Menu button), shopTier, tired(mid), big (full-moon operation / boss win), rating (the fight's
     { rounds, ko, allout }), speed, rush, reduced, perf, calm, shake, phone().
   - What it shows is what resultsScreen shows: the title (kicker), +EXP, each party row (name, level, EXP bar, LEVEL UP!, TIRED, stat
     gains, learned skills: resultsScreen's own rules), the bench line, yen, drops, Skill Points, the full-moon bonus, shops
     restocked, Shuffle Time, perk notes, and Continue / Skills / Menu (practice: Haenim's Tree / Party / Equip). Same keys and pad
     (battle.js buttonNav; Skills is picked first when a level-up gave Skill Points), marks 'results' (+ 'results-moon',
     'results-moon-full' / '-any', 'results-moon-rare'), the level-up sound (sfx 'level', first pass only). No new sounds.
   - Two versions (VERSION below): Full moon (the eclipse, the red moon draining to bone) for full-moon operations and boss wins
     (battle.js bigWin: an operation, a boss / Reaper / guardian / superboss fight); Any fight (a bone moon with a red glow, quicker)
     for every other win.
   - The rare beat (RARE below): on a clean win (nobody knocked out) won in RARE.rounds rounds or fewer, a RARE.chance roll: the
     party's shadows rise onto the moon ("The moon looked back") before it lets go. Looks only: no reward changes.
   - The party: the real party (1-4, any of the cast) from Kat's Equinox battle frames (revamp/fighters/<id>, sizes from
     revamp/index.js EQX_REVAMP; a worn Equinox look's frames through EQX_LOOK_ALIAS, Act VI's through EQX_ART_ALIAS); facing as
     gothic.js DRAWN (everyone faces the Shadows on the left). Heights as the demo's fix, for everyone: each fighter's measured
     head-to-sole height (BODY, else the alpha-measured idle height HH), all the same height, Solar HT_SOLAR taller; a frame taller
     than its idle is scaled back (FH), Solar's shorter pose frames are lifted, so Solar is never shorter than anyone. A fighter
     without those frames (or wearing a Solstice Wardrobe look) stands in their battle pose frames (pose 0, victory pose 5), else
     their head. Bench heads: revamp/heads.
   - Settings: reduced motion = crossfades (the demo's); Performance = no particle canvas, no idle stepping, no drift; Reduce flashes
     = no flashes or shake (screen shake off: no shake); battle speed and Rush = shorter beats (resultsScreen never moves on by
     itself, even in Rush / Auto, so neither does this). A click or Enter skips to the end, then Enter = Continue.
   - Debug: window.__eqxResults({ full, rare, ups }) (also on the parent page) draws it over the current screen for the current party
     with sample numbers (nothing saved), then removes it. */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox' || W.FemcResults || /[?&]nomoon=1\b/.test(location.search)) return;

  try {
    if (!document.querySelector('link[data-eqx-res-fonts]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.dataset.eqxResFonts = '1';
      l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Barlow+Condensed:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Barlow+Semi+Condensed:ital,wght@0,500;0,600;1,500&family=Special+Elite&family=UnifrakturMaguntia&display=swap';
      document.head.appendChild(l);
    }
  } catch (e) {}

  /* ── Kat's choices (Dec 29), easy to change ── */
  const VERSION = { big: 'full', ordinary: 'any' };   // which look a boss / full-moon win and an ordinary win get
  const RARE = { rounds: 3, chance: 0.05 };             // the rare beat: clean win in ≤ rounds rounds, then this chance
  const SETTLE_ALL = true;                              // at the end everyone settles into the victory frame

  const EQ = 'assets/femc/equinox/', RV = EQ + 'battle/art/revamp/', MN = EQ + 'art/fullmoon/eq-fm-moon.webp', LVB = EQ + 'art/levelup/badge.webp';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const RQ = () => W.EQX_REVAMP || {};
  const FV = () => '?v=' + (RQ().v || 1);

  /* ── Sizes (the demo's fix, made general) ──
     BODY: head-to-sole in idle-0 measured from the eye line (eye-to-sole × 1.16) for the four the demo measured; everyone else uses
     HH, the alpha-measured idle-0 height (rows at least 3% of the canvas wide, so a thin weapon tip doesn't count). HH can include hair
     or a weapon above the head, which only makes that fighter a little smaller, never taller than Solar. A Wardrobe look shares
     Solar's canvas and poses (fam 'solar'). */
  const HT_SOLAR = 1.03;
  const BODY = { solar: 963, haechan: 922, jungwon: 955, minji: 1024 };  // minji: her remade frames (Dec 30)
  const HH = { aigis: 994, akihiko: 977, chaewon: 983, eunchae: 973, haechan: 940, 'haechan-awakened': 947, hanni: 979, hyein: 969, jihoon: 982, jungwon: 963,
    junpei: 906, kazuha: 900, ken: 898, minji: 972, mitsuru: 975, sakura: 973, shinjiro: 982, solar: 977, 'solar-awakened': 968, yukari: 950, yunjin: 966, 'yunjin-awakened': 986 };
  // Frame height / idle-0 height. The demo's hand measures for its four (Solar's raised hand and the boys standing up out of a crouch);
  // the rest alpha-measured the same way as HH (ratios under .9 are crouches and never resized).
  const FH = {
    solar: { 'moves-8': 1.023, 'commands-5': .977 },
    haechan: { 'idle-6': 1.013, 'moves-2': 1.018, 'moves-8': 1.029, 'moves-4': 1.069, 'commands-5': 1.076 },
    jungwon: { 'moves-2': 1.015, 'moves-8': 1.02, 'moves-4': 1.046, 'commands-5': 1.024 },
    aigis: { 'commands-5': .988 }, akihiko: { 'moves-2': 1.115, 'moves-3': 1.091, 'moves-4': 1.125, 'commands-5': 1.064 },
    chaewon: { 'moves-2': 1.1, 'moves-3': 1.1, 'moves-4': 1.098 }, eunchae: { 'moves-3': .958, 'moves-4': .972, 'commands-5': .956 },
    'haechan-awakened': { 'moves-2': 1.15, 'moves-3': 1.146, 'moves-4': 1.149 },
    junpei: { 'moves-2': 1.038, 'moves-3': 1.07, 'moves-4': 1.051, 'commands-5': .988 }, kazuha: { 'moves-2': 1.134, 'moves-3': 1.212, 'moves-4': 1.147, 'commands-5': 1.068 },
    ken: { 'moves-2': 1.12, 'moves-3': 1.088, 'moves-4': 1.108, 'commands-5': 1.062 }, mitsuru: { 'moves-2': .99, 'moves-4': .99, 'commands-5': .935 },
    sakura: { 'moves-2': 1.122, 'moves-3': 1.128, 'moves-4': 1.125, 'commands-5': 1.015 }, shinjiro: { 'moves-3': 1.026, 'commands-5': 1.023 },
    'solar-awakened': { 'moves-2': .985, 'moves-3': 1.022, 'moves-4': 1.02, 'commands-5': .94 }, yukari: { 'moves-2': 1.029, 'moves-3': 1.033, 'moves-4': 1.025, 'commands-5': 1.04 },
    'yunjin-awakened': { 'moves-2': .988, 'commands-5': 1.088 }
  };
  // idle-0 head centre, px across the canvas (their little moon sits behind it): the demo's four by eye, the rest alpha-measured
  const HEADX = { solar: 563, haechan: 659, jungwon: 1061, minji: 540, aigis: 556, akihiko: 547, chaewon: 572, eunchae: 564, 'haechan-awakened': 580, hanni: 536,
    hyein: 514, jihoon: 482, junpei: 674, kazuha: 466, ken: 603, mitsuru: 575, sakura: 574, shinjiro: 613, 'solar-awakened': 609, yukari: 505, yunjin: 541, 'yunjin-awakened': 552 };
  // gothic.js DRAWN: these were drawn facing right, so they're mirrored to face the Shadows on the left
  const DRAWN_RIGHT = { haechan: 1, jungwon: 1, minji: 1, jihoon: 1, hanni: 1, hyein: 1, yunjin: 1, yukari: 1, aigis: 1 };  // jihoon, hanni, hyein, yunjin:
  //   their remade frames (Dec 30)
  const ART_LEFT = { 'yunjin-awakened': 1 };  // an alias drawn facing left though its fighter's own frames face right (gothic.js DRAWN_ART)
  const BADGE_L = { solar: 1, minji: 1, jihoon: 1, hanni: 1, hyein: 1, yunjin: 1 }; // the LEVEL UP badge goes on the side away from the raised hand

  /* ── Who stands where, and in which frames ── */
  function fighterOf(api, m) {
    const mid = m.id, R = RQ(), F = R.fighters || {};
    let worn = false; try { worn = !!(api.wornPose && api.wornPose(mid)); } catch (e) {}
    const la = (W.EQX_LOOK_ALIAS || {})[mid], aa = (W.EQX_ART_ALIAS || {})[mid];
    const key = la && F[la] ? la : aa && F[aa] ? aa : mid, d = F[key];
    if (!worn && d && d.sheets && d.sheets.idle && d.canvas) {
      const fam = key === 'solar' || (R.lookOwner && R.lookOwner[key] === 'solar') ? 'solar' : key;
      const hq = (d.sheets.idle || 0) >= 8, n = d.sheets.idle;
      const lvp = hq ? (fam === 'solar' ? 'commands-5' : 'commands-9') : 'commands-5';
      return { kind: 'rv', mid, key, fam, d, hq, flip: DRAWN_RIGHT[mid] && !ART_LEFT[key] ? -1 : 1, ht: mid === 'solar' ? HT_SOLAR : 1,
        idle: [...Array(n).keys()].map(i => 'idle-' + i), idleMs: hq ? 255 : 340, up: hq ? ['moves-2', 'moves-8', 'moves-3'] : ['moves-2', 'moves-3'],
        land: hq ? 'moves-3' : 'idle-0', lvp, end: hq ? ['moves-3', 'moves-4'] : ['moves-4'], win: 'moves-4', src: k => RV + 'fighters/' + key + '/' + k + '.webp' + FV() };
    }
    let pf = null; try { pf = api.poseFrames && api.poseFrames(mid); } catch (e) {}
    if (pf && pf.length >= 6) return { kind: 'pose', mid, flip: 1, ht: 1.1, idle: ['p0'], idleMs: 0, up: [], land: 'p0', lvp: 'p5', end: ['p5'], win: 'p5', src: k => pf[+k.slice(1)] };
    const hk = aa && R.heads && R.heads[aa] ? aa : mid;
    const hs = R.heads && R.heads[hk] ? RV + 'heads/' + hk + '.webp' + FV() : api.pimg(mid, (m.faces && (m.faces.win || m.faces.idle)) || 'neutral');
    return { kind: 'head', mid, flip: 1, ht: .5, idle: ['h'], idleMs: 0, up: [], land: 'h', lvp: 'h', end: ['h'], win: 'h', src: () => hs };
  }
  const bodyOf = f => (f.fam === 'solar' ? BODY.solar : BODY[f.fam] || HH[f.fam] || f.d.fig);
  function frameScale(f, k) {
    const h = (FH[f.fam] || {})[k];
    if (!h || h < .9) return 1;
    return f.mid === 'solar' ? Math.max(1, 1 / h) : Math.min(1, 1 / h);
  }
  const keysOf = f => [...new Set(f.idle.concat(f.up, [f.land, f.lvp, f.win], f.end))];
  function figHtml(f) {
    if (f.kind === 'pose') return `<div class="fr legacy" style="--flip:1;width:calc(var(--fh) * 1.1);height:calc(var(--fh) * 1.1);left:calc(var(--fh) * -.55);bottom:0">${keysOf(f).map(k => `<img alt="" data-k="${k}"${k === f.land ? ' class="on"' : ''} src="${esc(f.src(k))}">`).join('')}</div>`;
    if (f.kind === 'head') return `<div class="fr head" style="--flip:1;width:calc(var(--fh) * .5);height:calc(var(--fh) * .5);left:calc(var(--fh) * -.25);bottom:0"><img alt="" data-k="h" class="on" src="${esc(f.src())}"></div>`;
    const d = f.d, k = f.ht / bodyOf(f), ox = (d.cx / d.canvas[0] * 100).toFixed(2), oy = (d.baseline / d.canvas[1] * 100).toFixed(2);
    return `<div class="fr" style="--flip:${f.flip};width:calc(var(--fh) * ${(d.canvas[0] * k).toFixed(4)});height:calc(var(--fh) * ${(d.canvas[1] * k).toFixed(4)});left:calc(var(--fh) * ${(-d.cx * k).toFixed(4)});bottom:calc(var(--fh) * ${(-(d.canvas[1] - d.baseline) * k).toFixed(4)});transform-origin:${ox}% 100%">${keysOf(f).map(key => { const s = frameScale(f, key); return `<img alt="" data-k="${key}"${key === f.land ? ' class="on"' : ''}${s !== 1 ? ` style="transform:scale(${s.toFixed(3)});transform-origin:${ox}% ${oy}%"` : ''} src="${f.src(key)}">`; }).join('')}</div>`;
  }
  function headX(f) {
    if (f.kind !== 'rv') return 0;
    const d = f.d, hx = HEADX[f.fam] != null ? HEADX[f.fam] : d.cx, lim = d.canvas[0] * .08;
    return Math.max(-lim, Math.min(lim, hx - d.cx)) / bodyOf(f) * f.ht * f.flip;
  }

  /* ── The numbers, from gainExp's rows (resultsScreen's own rules) ── */
  function numbers(api) {
    const { g, o, save, D, E, need } = api;
    const party = g.rows.filter(r => r.inP).slice(0, 4).map(r => {
      const m = r.m, b = r.before.stats, a = r.after;
      let tot = r.exp; for (let l = r.before.lvl; l < r.lvl; l++) tot += need(l);
      const from = Math.max(0, Math.min(1, (tot - (r.got || 0)) / need(r.before.lvl))), to = Math.max(0, Math.min(1, r.exp / need(r.lvl)));
      const gains = r.ups ? ['hp', 'sp', 'st', 'ma', 'en', 'ag', 'lu'].filter(k => a[k] > b[k]).map(k => [k.toUpperCase(), a[k] - b[k]]) : [];
      let learned = [];
      if (r.ups) { try { learned = E.skillsFor(m.id, save, r.lvl).filter(x => !E.skillsFor(m.id, save, r.before.lvl).includes(x) && !((save.forgot || {})[m.id] || []).includes(E.rootOf(x))).map(x => (D.skills[x] || {}).name).filter(Boolean); } catch (e) {} }
      let dim = false; try { dim = !!(api.tired && api.tired(m.id)); } catch (e) {}
      return { m, id: m.id, name: m.name, lv0: r.before.lvl, lv: r.lvl, up: r.ups > 0, got: r.got || 0, from, to, gains, learned, tired: (o.nowTired || []).includes(m.id), dim };
    });
    const benchRows = g.rows.filter(r => !r.inP);
    const bench = benchRows.length ? { got: benchRows[0].got, list: benchRows.map(r => ({ m: r.m, id: r.m.id, name: r.m.name, lv: r.lvl, up: r.ups > 0 })) } : null;
    const rew = o.rew || { exp: 0, yen: 0, drops: {} };
    const drops = Object.entries(rew.drops || {}).map(([k, n]) => ((D.materials && D.materials[k] && D.materials[k].name) || k) + (n > 1 ? ' ×' + n : ''));
    const extras = [];
    if (g.pts) extras.push(['+' + g.pts + ' Skill Points', 'dk']);
    if (o.bonus) extras.push(['+' + o.bonus + ' Full-moon bonus', 'dk']);
    if (o.op && o.first) extras.push(['Shops restocked · tier ' + api.shopTier, 'dk']);
    if (o.shuffle) { try { extras.push(['Shuffle Time · ' + o.shuffle.card.name + ': ' + o.shuffle.res.lines.join(', '), o.shuffle.res.penalty ? 'dk pen' : 'dk']); } catch (e) {} }
    (o.notes || []).forEach(n => extras.push([String(n), 'dk']));
    return { party, bench, exp: rew.exp || 0, yen: rew.yen || 0, drops, extras, title: o.title || '', back: o.back || 'Continue' };
  }

  /* ── The ash and blood mist: one canvas (the demo's). Off in reduced motion and Performance. ── */
  function makeAsh() {
    let cv = null, cx = null, w = 0, h = 0, raf = 0, fl = [], mist = [], bursts = [], bone = 0, boneT = 0, last = 0;
    const R = Math.random;
    function size() { if (!cv) return; const r = cv.getBoundingClientRect(), dpr = Math.min(2, W.devicePixelRatio || 1); w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function flake(top) { return { x: R() * w, y: top ? -10 : R() * h, s: .6 + R() * 2.2, vx: 4 + R() * 10, vy: 6 + R() * 14, sw: R() * 6.28, ss: .5 + R() * 1.2, r: R() * 6.28, vr: (R() - .5) * 2, a: .25 + R() * .5 }; }
    function blob() { return { x: R() * w, y: h * (.45 + R() * .6), s: h * (.1 + R() * .16), vx: (R() - .5) * 6, vy: -(2 + R() * 4), a: .05 + R() * .07 }; }
    function start(canvas, n, m) { stop(); cv = canvas; cx = cv.getContext('2d'); size(); bone = 0; boneT = 0; fl = [...Array(n)].map(() => flake(false)); mist = [...Array(m)].map(blob); bursts = []; last = performance.now(); raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); raf = 0; cv = null; }
    function burst(x, y, n, col, up) { if (!cv) return; for (let i = 0; i < n; i++) { const a = up ? -Math.PI / 2 + (R() - .5) * 2.2 : R() * 6.28, sp = (up ? 60 : 90) + R() * (up ? 160 : 140); bursts.push({ x, y, vx: Math.cos(a) * sp * (up ? .6 : 1.4), vy: Math.sin(a) * sp * (up ? 1 : .35) - (up ? 40 : 30), s: 1 + R() * 2.4, life: 0, max: .6 + R() * .7, col }); } }
    function letGo(now) { boneT = now ? performance.now() - 2200 : performance.now(); }
    function tick(now) {
      if (!cv || !cv.isConnected) { stop(); return; }
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (boneT) bone = Math.min(1, (now - boneT) / 2200);
      cx.clearRect(0, 0, w, h);
      for (const b of mist) {
        b.x += b.vx * dt; b.y += b.vy * dt; if (b.y < -b.s) { Object.assign(b, blob()); b.y = h + b.s; }
        const gr = cx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.s), a = b.a * (1 - bone * .8);
        gr.addColorStop(0, `rgba(143,11,31,${a})`); gr.addColorStop(1, 'rgba(143,11,31,0)'); cx.fillStyle = gr; cx.fillRect(b.x - b.s, b.y - b.s, b.s * 2, b.s * 2);
      }
      for (const f of fl) {
        f.sw += f.ss * dt; f.r += f.vr * dt;
        const dir = 1 - bone * 1.6;
        f.x += (f.vx * (1 - bone * .7) + Math.sin(f.sw) * 8) * dt; f.y += f.vy * dir * dt;
        if (f.y > h + 10 || f.x > w + 10) Object.assign(f, flake(true));
        if (f.y < -12) { Object.assign(f, flake(false)); f.y = h + 6; }
        const c = bone > 0 ? `rgba(${Math.round(154 + 92 * bone)},${Math.round(127 + 112 * bone)},${Math.round(124 + 109 * bone)},${f.a})` : `rgba(154,127,124,${f.a})`;
        cx.save(); cx.translate(f.x, f.y); cx.rotate(f.r); cx.fillStyle = c; cx.fillRect(-f.s, -f.s * .45, f.s * 2, f.s * .9); cx.restore();
      }
      bursts = bursts.filter(p => (p.life += dt) < p.max);
      for (const p of bursts) { p.vy += 260 * dt; p.vx *= .97; p.x += p.vx * dt; p.y += p.vy * dt; cx.globalAlpha = 1 - p.life / p.max; cx.fillStyle = p.col; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 6.28); cx.fill(); cx.globalAlpha = 1; }
      raf = requestAnimationFrame(tick);
    }
    return { start, stop, burst, letGo, size };
  }

  /* ── Markup ── */
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function rn(text, seed) {
    const r = rng(seed); let out = '', n = 0;
    for (const ch of text) {
      if (ch === ' ') { out += '<i class="sp"></i>'; continue; }
      out += `<span class="l f${Math.floor(r() * 4)} k${Math.floor(r() * 3)}" style="--rt:${((r() - .5) * 14).toFixed(1)}deg;--dy:${((r() - .5) * .14).toFixed(2)}em;--n:${n++}">${ch}</span>`;
    }
    return `<span class="rn" role="img" aria-label="${text}">${out}</span>`;
  }
  const phase = p => { const rx = Math.abs(1 - 2 * p) * 50; return `M0,-50A50,50 0 0 1 0,50A${rx.toFixed(2)},50 0 0 ${p < .5 ? 0 : 1} 0,-50Z`; };
  const XS = { wide: [[50], [36, 64], [26, 50, 74], [17, 39, 61, 83]], ph: [[50], [27, 73], [27, 73, 50], [27, 73, 27, 73]] };
  const SPLX = [[50], [42, 58], [36, 50, 64], [30, 44, 57, 71]];
  function benchHead(api, m) {
    const R = RQ(), aa = (W.EQX_ART_ALIAS || {})[m.id], hk = aa && R.heads && R.heads[aa] ? aa : m.id;
    if (R.heads && R.heads[hk]) return `<img alt="" src="${RV}heads/${hk}.webp${FV()}">`;
    return `<img alt="" class="pf" src="${esc(api.pimg(m.id, (m.faces && m.faces.idle) || 'neutral'))}">`;
  }

  function build(api, N, S) {
    const full = S.full, n = N.party.length, X = (S.ph ? XS.ph : XS.wide)[Math.max(0, n - 1)];
    const ex = N.extras.concat(S.rare ? [['The moon looked back', 'rare']] : []);
    const row = i => (S.ph && i > 1 ? ' r1' : '');
    const pl = (p, i) => `<div class="pl${row(i)}${p.dim ? ' tired' : ''}" data-in style="--x:${X[i]}cqw" data-mid="${p.id}"><div class="l1"><b class="nm">${esc(p.name)}</b><span class="lv">Lv <b>${p.lv0}</b></span></div>
      <div class="bar"><i style="width:${p.from * 100}%"></i></div><div class="l3"><span>+${fmt(p.got)} EXP</span>${p.tired ? '<span class="tg tired">Tired</span>' : ''}</div>
      <div class="gn" data-in>${p.gains.map((g, j) => `<span style="--n:${j}">${g[0]} <b>+${g[1]}</b></span>`).join('')}${p.learned.length ? `<span class="lr" style="--n:${p.gains.length}">Learned <b>${p.learned.map(esc).join(', ')}</b></span>` : ''}</div></div>`;
    const ftr = (p, i) => {
      const f = S.figs[i], lx = Math.max(-1, Math.min(1, (50 - X[i]) / 33)).toFixed(2);
      return `<div class="ftr${row(i)}" data-mid="${p.id}" style="--x:${X[i]}cqw;--hx:calc(var(--fh) * ${headX(f).toFixed(3)});--lx:${lx};--ht:${f.ht};--bd:${(-i * .8).toFixed(1)}s">
        <i class="beam"></i>
        <svg class="halo" viewBox="-56 -56 112 112" aria-hidden="true"><defs><clipPath id="eqr-cp${S.id}-${i}"><path d="${phase(Math.min(.999, Math.max(.001, p.from)))}"/></clipPath></defs><circle class="dk" r="50"/><image href="${MN}" x="-50" y="-50" width="100" height="100" clip-path="url(#eqr-cp${S.id}-${i})"/><circle class="rg" r="54"/><circle class="bst" r="50"/></svg>
        <i class="pool"></i><i class="ring"></i>
        <div class="fig">${figHtml(f)}</div></div>`;
    };
    const spl = S.rare ? N.party.map((p, i) => {
      const f = S.figs[i]; if (f.kind !== 'rv') return '';
      const d = f.d, hk = d.canvas[1] / bodyOf(f) * f.ht, bk = (d.canvas[1] - d.baseline) / d.canvas[1];
      return `<img alt="" style="left:${SPLX[n - 1][i]}%;--flip:${f.flip};--n:${i};height:calc(var(--sh) * ${hk.toFixed(3)});bottom:calc(var(--sb) - var(--sh) * ${(hk * bk).toFixed(3)})" src="${f.src(f.win)}">`;
    }).join('') : '';
    const btns = `<div class="btns" data-in><button type="button" class="bt-btn bb pink on" style="--n:0" data-go="next"><span>${esc(N.back)}</span></button><button type="button" class="bt-btn bb" style="--n:1" data-go="tree"><span>${api.BR ? 'Skills' : 'Haenim’s Tree'}</span><small>${api.save.pts} SP</small></button>${api.BR
      ? '<button type="button" class="bt-btn bb" style="--n:2" data-go="menu"><span>Menu</span><small>Party · Equipment</small></button>'
      : `<button type="button" class="bt-btn bb" style="--n:2" data-go="party"><span>Party</span><small>${(api.save.party || []).length + 1} / 4</small></button><button type="button" class="bt-btn bb" style="--n:3" data-go="equip"><span>Equip</span></button>`}</div>`;
    const bench = N.bench ? `<div class="bench" data-in><small>Bench · +${fmt(N.bench.got)} EXP</small>${N.bench.list.map(b => `<span${b.up ? ' class="up"' : ''}>${benchHead(api, b.m)}${esc(b.name)} <b>Lv ${b.lv}${b.up ? ' ↑' : ''}</b></span>`).join('')}</div>` : '<div></div>';
    return `<i class="sky2"></i><i class="sky"></i>
      <div class="moon"><i class="glow"></i><img class="cor" alt="" src="${RV}ui/burst.webp${FV()}"><div class="m"><img alt="" src="${MN}"></div><div class="mb"><img alt="" src="${MN}"></div><i class="tint"></i><i class="sh"></i><i class="lim"></i><i class="ecl"></i><i class="dia"></i></div>
      ${S.rare ? `<div class="spl">${spl}<p>The moon looked back</p></div>` : ''}
      <i class="clouds"></i><i class="clouds c2"></i>
      <i class="floor"></i>
      ${N.party.map(ftr).join('')}
      <i class="sweep"></i><i class="mist"></i>
      <canvas class="ash"></canvas>
      <div class="hd" data-in><span class="kick">${esc(N.title)}</span>${rn('CLEARED', full ? 5 : 9)}</div>
      <div class="tot" data-in><small>EXP</small><b>+0</b></div>
      <p class="let1" data-in><span>The moon lets go</span></p>
      ${N.party.map(pl).join('')}
      <div class="lootL">${N.yen ? '<div class="yen" data-in><small>Yen</small><span>¥0</span></div>' : ''}${N.drops.map((d, i) => `<span class="tag" data-in style="--r:${[-2, 1.5, -1][i % 3]}deg">${esc(d)}</span>`).join('')}</div>
      <div class="lootR">${ex.map((t, i) => `<span class="tag ${t[1]}" data-in style="--r:${[1.5, -1, 1, -1.5][i % 4]}deg">${esc(t[0])}</span>`).join('')}</div>
      <div class="foot">${bench}${btns}</div>
      <i class="flash"></i>`;
  }

  /* ── The run (the demo's timeline). Full moon ≈ 9 s (11 rare), Any fight ≈ 6 s; divided by battle speed (Rush doubles it). ── */
  const TF = { open: 650, dia: 1150, title: 1500, slam: 1750, slamStep: 170, pop: 2650, popStep: 110, tot: 3050, pay: 3250, payStep: 160, payDur: 1900, yen: 5500, dropStep: 160, rare: 6300, rareLen: 2100, let: 6600, bench: 1900, btns: 2250, flakes: 70, mist: 16 };
  const TA = { open: 0, dia: 0, title: 300, slam: 450, slamStep: 120, pop: 1080, popStep: 80, tot: 1280, pay: 1380, payStep: 110, payDur: 1500, yen: 3400, dropStep: 120, rare: 4000, rareLen: 1700, let: 4300, bench: 1250, btns: 1600, flakes: 38, mist: 8 };
  const rareSeen = new WeakMap(); // one roll per results (the loop's later passes keep it)
  let seq = 0;

  function screen(api) {
    return new Promise(resolve => {
      const N = numbers(api), o = api.o;
      const full = (api.big ? VERSION.big : VERSION.ordinary) === 'full';
      if (!rareSeen.has(o)) {
        let r = false;
        if (W.__eqxResultsRare != null) r = !!W.__eqxResultsRare;
        else if (/[?&]moonrare=1\b/.test(location.search)) r = true;
        else { const rt = api.rating; r = !!(rt && !rt.ko && rt.rounds <= RARE.rounds && Math.random() < RARE.chance); }
        rareSeen.set(o, r);
      }
      const rare = rareSeen.get(o) && N.party.length > 0;
      const still = !!api.reduced, perf = !!api.perf, calm = !!api.calm, shakeOn = api.shake !== false && !calm;
      const spd = Math.min(4, Math.max(1, +api.speed || 1) * (api.rush ? 2 : 1));
      const ASH = makeAsh();
      let gen = 0, timers = [], ivs = [], FAST = false, running = false, over = false, marked = false, lvDone = !api.first || !api.g.any;
      const host = api.show('<div class="eqr" aria-live="polite"><div class="st ld"></div><i class="vig"></i><i class="grain"></i></div>', 'eqx-resscreen');
      const R0 = host.querySelector('.eqr'), stage = R0.querySelector('.st');
      R0.classList.toggle('still', still); R0.classList.toggle('perf', perf); R0.classList.toggle('calm', calm); R0.classList.toggle('noshake', api.shake === false);
      const isPh = () => { try { return api.phone ? !!api.phone() : W.innerWidth <= 720; } catch (e) { return false; } };
      const q = s => stage.querySelector(s), qa = s => [...stage.querySelectorAll(s)];
      const show = s => qa(s).forEach(e => e.classList.add('in'));
      const lin = k => k;
      const alive = () => !over && host.isConnected;
      function halt() { gen++; timers.forEach(clearTimeout); ivs.forEach(clearInterval); timers = []; ivs = []; ASH.stop(); }
      const at = (ms, fn) => { const g = gen; if (FAST) { fn(); return; } timers.push(setTimeout(() => { if (g === gen && alive()) fn(); }, ms / spd)); };
      const every = (ms, fn) => { if (FAST) return; const g = gen; ivs.push(setInterval(() => { if (g === gen && alive()) fn(); else if (!alive()) halt(); }, ms)); };
      function tween(a, b, dur, set, end, ease) {
        const g = gen; dur /= spd;
        if (FAST || dur <= 0) { set(b); if (end) end(); return; }
        const t0 = performance.now(), e = ease || (k => 1 - Math.pow(1 - k, 3));
        const next = cb => { let fired = false; const f = () => { if (!fired) { fired = true; cb(performance.now()); } }; requestAnimationFrame(f); setTimeout(f, 120); };
        (function tk(now) { if (g !== gen || !alive()) return; const k = Math.max(0, Math.min(1, (now - t0) / dur)); set(a + (b - a) * e(k)); if (k < 1) next(tk); else if (end) end(); })(t0);
      }
      const count = (el, a, b, dur, pre) => { if (el) tween(a, b, dur, v => { el.textContent = (pre || '') + fmt(v); }); };
      function retrig(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
      const flash = bone => { if (still || calm || FAST) return; const f = q('.flash'); f.classList.toggle('bone', !!bone); retrig(f, 'go'); };
      const shake = small => { if (!still && shakeOn && !FAST) retrig(stage, small ? 'shk2' : 'shk'); };
      const lvSound = () => { if (lvDone) return; lvDone = true; api.sfx && api.sfx('level'); };
      function pay(p, delay, dur, set, onUp, end) {
        set(p.from, 0);
        at(delay, () => {
          if (!p.up) return tween(p.from, p.to, dur, v => set(v, 0), end);
          tween(p.from, 1, dur * .5, v => set(v, 0), () => { onUp(); at(420, () => tween(0, p.to, dur * .5, v => set(v, 1), end)); }, lin);
        });
      }

      function finish(go) {
        if (over) return; over = true; halt();
        removeEventListener('resize', onResize);
        api.setCtl && api.setCtl(null);
        resolve(go);
      }
      function wireButtons() {
        qa('[data-go]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (!stage.classList.contains('done')) return; api.sfx && api.sfx('ok'); finish(b.dataset.go); }));
      }
      function done() {
        running = false; stage.classList.add('done');
        lvSound();
        const start = api.save.pts > 0 && api.first && api.g.pts ? 1 : 0;
        if (api.buttonNav) api.buttonNav(R0, { start });
        else { // the debug layer: a small nav of its own
          const bs = qa('.btns .bt-btn'); let i = Math.min(start, bs.length - 1);
          const paint = () => bs.forEach((b, j) => b.classList.toggle('on', j === i));
          paint(); api.setCtl && api.setCtl({ kind: 'buttons', move(d) { i = (i + d + bs.length) % bs.length; paint(); }, pick() { bs[i] && bs[i].click(); }, back: null });
        }
        api.mark && api.mark('results-moon-ready');
      }

      // ── one pass: build, wait for the art (cached after the first), play; skip = the same with FAST ──
      function play(skip) {
        halt();
        FAST = !!skip; running = true;
        const ph = isPh();
        R0.classList.toggle('ph', ph);
        const S = { full, rare, ph, id: ++seq, figs: N.party.map(p => fighterOf(api, p.m)) };
        stage.className = 'st ld' + (full ? '' : ' any') + (rare ? ' rare' : '');
        stage.innerHTML = build(api, N, S);
        stage.querySelectorAll('img').forEach(im => im.setAttribute('draggable', 'false'));
        wireButtons();
        // until the end, Enter / Space / Esc (and pad buttons, which arrive as those keys) skip to the end
        api.setCtl && api.setCtl({ kind: 'buttons', move() {}, pick: skipNow, back: skipNow });
        const g = gen, imgs = qa('img');
        let left = imgs.length, started = false;
        const go = () => { if (started || g !== gen || !alive()) return; started = true; stage.classList.remove('ld'); run(S); };
        const one = () => { if (--left <= 0) go(); };
        if (FAST) { go(); return; }
        imgs.forEach(im => { if (im.complete) one(); else { im.addEventListener('load', one, { once: true }); im.addEventListener('error', one, { once: true }); } });
        if (!imgs.length) go();
        setTimeout(go, 1800);
      }
      function skipNow() { if (running && alive()) play(true); }
      stage.addEventListener('click', e => { if (e.target.closest('.bt-btn')) return; skipNow(); });
      let lastPh = isPh();
      function onResize() { if (!alive()) return; ASH.size(); const p = isPh(); if (p !== lastPh) { lastPh = p; play(true); } }
      addEventListener('resize', onResize);

      function run(S) {
        const T = S.full ? TF : TA, P = N.party, figs = S.figs;
        const ftrs = qa('.ftr'), pls = qa('.pl'), halos = qa('.halo'), paths = halos.map(h => h.querySelector('clipPath path')), bars = qa('.pl .bar i');
        const box = () => stage.getBoundingClientRect();
        const feet = i => { const b = box(), r = ftrs[i].getBoundingClientRect(); return [r.left - b.left, r.top - b.top]; };
        const setF = (i, k) => ftrs[i].querySelectorAll('.fr img').forEach(im => im.classList.toggle('on', im.dataset.k === k));
        const st = figs.map(f => ({ n: Math.floor(Math.random() * f.idle.length), busy: true }));
        const stepping = !still && !perf && !FAST;
        if (stepping) figs.forEach((f, i) => { if (f.idle.length > 1) every(f.idleMs, () => { if (st[i].busy) return; st[i].n = (st[i].n + 1) % f.idle.length; setF(i, f.idle[st[i].n]); }); });
        const playSeq = (i, list, ms, then) => { st[i].busy = true; if (still || FAST || !list.length) { if (list.length) setF(i, list[list.length - 1]); if (then) then(); return; } list.forEach((k, j) => at(j * ms, () => setF(i, k))); if (then) at(list.length * ms, then); };
        if (stepping) ASH.start(q('canvas.ash'), S.ph ? Math.round(T.flakes * .6) : T.flakes, T.mist);
        const burst = (...a) => { if (stepping) ASH.burst(...a); };
        if (!marked && api.mark) { marked = true; api.mark('results'); api.mark('results-moon'); api.mark('results-moon-' + (S.full ? 'full' : 'any')); if (S.rare) api.mark('results-moon-rare'); }
        if (!P.some(p => p.up)) at(500, lvSound); // only the bench levelled up: resultsScreen's 500 ms

        // 1. the moon comes out
        if (S.full) { at(T.open, () => stage.classList.add('open')); at(T.dia, () => { if (!still && !calm && !FAST) retrig(q('.moon .dia'), 'go'); }); }
        else at(30, () => stage.classList.add('open'));
        at(T.title, () => { flash(); shake(); show('.hd'); });
        // 2. they slam in as silhouettes, then pop into colour
        P.forEach((p, i) => at(T.slam + i * T.slamStep, () => {
          ftrs[i].classList.add('land'); setF(i, figs[i].land);
          at(still ? 0 : 280, () => { if (!FAST && !still) retrig(ftrs[i].querySelector('.ring'), 'go'); shake(true); if (stepping) { const [x, y] = feet(i); burst(x, y, 14, 'rgba(154,127,124,.9)'); } });
          at(still ? 0 : 560, () => { st[i].busy = false; st[i].n = 0; setF(i, figs[i].idle[0]); });
        }));
        P.forEach((p, i) => at(T.pop + i * T.popStep, () => {
          ftrs[i].classList.add('lit'); if (i === 0) flash(true);
          at(still ? 0 : 600, () => { if (!perf) ftrs[i].classList.add('breathe'); });
          pls[i].classList.add('in');
        }));
        // 3. EXP: the total counts, each fighter's moon waxes and their rim light grows with it
        at(T.tot, () => { show('.tot'); count(q('.tot b'), 0, N.exp, T.payDur + 300, '+'); });
        const draw = (i, v) => { const pp = Math.min(.999, Math.max(.001, v)); paths[i].setAttribute('d', phase(pp)); bars[i].style.width = v * 100 + '%'; ftrs[i].style.setProperty('--ra', (.35 + .55 * v).toFixed(3)); ftrs[i].style.setProperty('--rg', (.18 + .35 * v).toFixed(3)); };
        P.forEach((p, i) => pay(p, T.pay + i * T.payStep, T.payDur, v => draw(i, v), () => {
          // level up: the moon flashes bone, a shaft of moonlight, the win frames into the pose, the badge
          const fx = ftrs[i], h = halos[i], f = figs[i];
          lvSound();
          if (!FAST) { h.classList.add('full'); at(700, () => h.classList.remove('full')); retrig(fx.querySelector('.beam'), 'go'); }
          flash(true); shake();
          if (stepping) { const [x, y] = feet(i), b = box(); burst(x, y - b.height * .3, 22, 'rgba(246,239,233,.95)', true); }
          playSeq(i, f.up, f.hq ? 110 : 170, () => { setF(i, f.lvp); if (!FAST) retrig(fx, 'hop'); });
          fx.insertAdjacentHTML('beforeend', `<img class="lvb${BADGE_L[p.id] && !ART_LEFT[f.key] ? ' l' : ''}" alt="Level up" src="${LVB}">`);
          const b = pls[i].querySelector('.lv b'); b.textContent = p.lv; if (!FAST) retrig(b, 'flip');
          pls[i].querySelector('.l3').insertAdjacentHTML('beforeend', '<span class="tg up">Level up!</span>');
          pls[i].querySelector('.gn').classList.add('in');
        }));
        // 4. the payout, in paper and Didot
        at(T.yen, () => { show('.yen'); count(q('.yen span'), 0, N.yen, 800, '¥'); });
        qa('.lootL .tag, .lootR .tag').forEach((t, i) => at(T.yen + 150 + i * T.dropStep, () => t.classList.add('in')));
        // Rare: their shadows rise onto the moon's face (on Any fight the moon turns red for it)
        let L = T.let;
        if (S.rare) {
          at(T.rare, () => { if (!S.full) stage.classList.add('blood'); const sp = q('.spl'); if (sp) sp.classList.add('up'); stage.classList.add('witness'); if (!S.full) flash(); });
          L += T.rareLen;
        }
        // 5. the moon lets go: red drains to bone, a bone sweep across the party, everyone settles into the victory frame
        at(L, () => {
          stage.classList.add('let'); stage.classList.remove('blood', 'witness'); show('.let1'); ASH.letGo(FAST);
          if (S.rare) { const sp = q('.spl'); if (sp) sp.classList.add('gone'); }
          at(S.full ? 500 : 250, () => { if (!still && !FAST) retrig(q('.sweep'), 'go'); });
          P.forEach((p, i) => at((S.full ? 700 : 350) + i * 120, () => { const f = figs[i]; if (!SETTLE_ALL && p.up) return; playSeq(i, f.end, 130, () => setF(i, f.win)); }));
        });
        at(L + T.bench, () => show('.bench'));
        at(L + T.btns, () => { show('.btns'); done(); });
      }

      play(!api.first);
    });
  }

  function bigOf(o) { return !!(o && (o.op || o.reaper)); }
  W.FemcResults = {
    VERSION, RARE,
    on(o, g) { return !!(o && o.rew && g && g.rows && g.rows.some(r => r.inP)); },
    run(api) { if (api.big == null) api.big = bigOf(api.o); return screen(api); }
  };

  /* ── Debug: the screen for the current party with sample numbers (nothing saved), over whatever is on screen, then removed ── */
  const dbg = async function (opt) {
    opt = opt || {};
    const BD = W.FEMC_BATTLE_DATA, EN = W.FemcBattleEngine, FB = W.FemcBattle;
    const app = document.getElementById('bt-app'); if (!app || !BD || !EN) return 'no battle page';
    let save = null; try { save = (FB && (typeof FB.save === 'function' ? FB.save() : FB.save)) || null; } catch (e) {}
    if (!save || !save.mem) { try { save = W.FemcBattleSave.normalize(W.FemcBattleSave.fresh()); } catch (e) { return 'no save'; } }
    const need = l => BD.progression.expToNext(l), ups = opt.ups == null ? 1 : opt.ups;
    const ids = ['solar'].concat((save.party || []).slice(0, 3));
    const lvOf = id => (id === 'solar' ? save.lvl : ((save.mem[id] || {}).lvl || save.lvl));
    const rows = BD.party.filter(m => ids.includes(m.id)).map((m, i) => { const lv = lvOf(m.id), up = i < ups ? 1 : 0;
      return { m, inP: true, got: 640, ups: up, before: { lvl: lv, stats: EN.statsFor(m.id, save, lv) }, after: EN.statsFor(m.id, save, lv + up), lvl: lv + up, exp: Math.round(need(lv + up) * (.2 + i * .15)) }; });
    BD.party.filter(m => !ids.includes(m.id) && save.mem[m.id] && save.mem[m.id].lvl).slice(0, 3).forEach(m => rows.push({ m, inP: false, got: 320, ups: 0, before: { lvl: lvOf(m.id), stats: {} }, after: {}, lvl: lvOf(m.id), exp: 0 }));
    const g = { rows, ups: rows[0].ups, any: rows.some(r => r.ups), pts: rows[0].ups * BD.progression.pointsPerLevel };
    const o = { title: opt.full ? 'Full Moon · The Knock' : 'B14F · The Doorstep', rew: { exp: opt.full ? 3950 : 1284, yen: opt.full ? 12400 : 4860, drops: {} }, back: 'Continue', op: opt.full ? { id: 'debug' } : null, first: !!opt.full, bonus: opt.full ? 2 : 0, notes: ['Yen +15%'] };
    const layer = document.createElement('div');
    layer.className = 'bt-screen eqx-resscreen'; layer.style.zIndex = '90';
    const show = html => { layer.innerHTML = html; app.appendChild(layer); return layer; };
    let c = null;
    const key = e => { if (!c) return; if (['Enter', ' ', 'z', 'Z'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); c.pick(); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); c.move(e.key === 'ArrowLeft' ? -1 : 1); } else if (['Escape', 'Backspace', 'x', 'X'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); if (c.back) c.back(); } };
    document.addEventListener('keydown', key, true);
    const prevRare = W.__eqxResultsRare; if (opt.rare != null) W.__eqxResultsRare = !!opt.rare;
    try {
      const st = save.settings || {};
      return await W.FemcResults.run({ o, g, first: true, save, D: BD, E: EN, need, show, sfx() {}, mark() {}, setCtl(x) { c = x; }, pimg: (id, f) => `${BD.portraits}${id}/${f}.webp`,
        poseFrames: () => null, wornPose: () => false, BR: true, shopTier: 1, tired: () => false, big: !!opt.full, rating: { rounds: 1, ko: false },
        speed: 1, rush: false, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches, perf: !!save.perf, calm: !!st.calm, shake: st.shake !== false,
        phone: () => matchMedia('(max-width: 760px), (max-width: 1100px) and (max-aspect-ratio: 4/5)').matches });
    } finally { document.removeEventListener('keydown', key, true); layer.remove(); W.__eqxResultsRare = prevRare; }
  };
  W.__eqxResults = dbg;
  try { if (W.parent !== W) W.parent.__eqxResults = dbg; } catch (e) {}
})();
