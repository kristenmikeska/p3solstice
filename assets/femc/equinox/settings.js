/* Persona 3: Equinox · Settings, take B "Threads" (Dec 18 2026; Kat: "put the pause/settings B version into the game … make sure
   the text and sizing is all correct and is readable. Put Solar on the right and use one of her animations"). The approved demo
   is mockups/equinox-ideas/settings.html, look B: every choice is a red thread with a knot per value and a bone bead you pull
   along it, volumes are a longer thread (taut up to the bead, slack after), on / off rows are a small toggle, and a sample line
   types itself at the text speed (and moves on at the Auto pace) you pick.
   Loaded only by femc-equinox-game.html, after equinox/ui.js. No engine fork: ui.js openSettings still draws the panel, holds the
   selected row, does every change, save (G.setSetting / a row's put), Esc, Done, Return to title, ↑↓ ←→ Enter and the pad.
   This layer watches for the .g-settings-ov overlay and re-dresses it (.eqx-set):
   - The rows are read from ui.js's own list (FemcGameUI.settingRows(), read only), matched by data-k; nothing is copied.
   - Each .g-set row gets a control (.eqx-ctl, aria-hidden: the engine's ‹ › buttons and value stay the accessible controls):
     a thread with a knot per option (click a knot: the row's own ‹ / › buttons are pressed the few times it takes, so the
     engine's change() runs), a slack thread for a range (click / drag sets the engine's own range input and fires its 'input'),
     or a toggle for on / off rows (click = the row's ›). Values are re-read after every engine repaint (MutationObserver).
   - .eqx-set-stage (aria-hidden): the menu backdrop, the ghost word PAUSE, a floor thread and Solar on the right.
     High-res set (Dec 29 2026, Kat: "solar just needs an updated high quality anim"): art/settings/solar-<name>.webp, nine
     registered frames (647 x 1400, one shared crop of Kat's eq-settings2-solar-*.png; tools: none, cut by hand with PIL):
     master (pocket watch open, looking down), breathin / breathout, blink, glance (looks up at you), wind (winds the watch),
     click (snaps it shut), shh (closed watch at her lips, a wink), pleased (a small happy bounce). She is drawn facing LEFT,
     toward the list, so she is NOT mirrored. hqSolar(): idle = master, breathin, master, breathout (700 ms a frame, 300 ms
     crossfade: the new frame fades in over the old one, which stays opaque underneath, so she never goes see-through); every
     3-6 s a beat (mostly a blink; now and then a glance or a wind, never the same one twice running); every 20-30 s click →
     shh → master; a value change = pleased for 0.8 s, then back. If solar-master.webp fails to load, the older walk-frame
     loop below (walkSolar: art/walk idle / signal frames, or Kat's 3 x 2 settings sheet EQX_WALK_INDEX.solar.settings,
     mirrored to face the list) plays instead. Below 1000 x 560 (phones) she stays hidden as before, the list needs the
     width; the high-res set then neither preloads nor swaps frames.
   - .eqx-set-sample: a speaker and a line typed at G.textDelay(); with Auto on, the next line follows at scene.js's pace.
   Motion: html.eqx-still (reduced motion or Performance) = Solar on one frame (master), no bob, no crossfade, no bead slide;
   the only swap left is pleased on a change, as an instant cut and back after 0.8 s; the sample still types
   (it is what the setting shows). Changing Performance / Reduce flashes re-reads equinox/ui.js's flags at once.
   Off switch: ?noeqxsettings=1. Look: equinox/settings.css. Solstice never loads either file. */
(function () {
  'use strict';
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox' || window.FemcEqxSettings || /[?&]noeqxsettings=1\b/.test(location.search)) return;
  const G = () => window.FemcGame, UI = () => window.FemcGameUI;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || root.classList.contains('eqx-still');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ── Solar: which frames, in which order (ms held) ── */
  const WALK = 'assets/femc/equinox/art/walk/';
  // Today's loop, from her Well sheets: idle 0 = at rest looking at her phone, idle 1 = breathing out (eyes closed);
  // signal 4 = turned toward you with a smile, signal 3 = a playful "shh".
  const LOOP = [['idle', 0, 2600], ['idle', 1, 450], ['idle', 0, 2200], ['idle', 1, 450], ['idle', 0, 1800], ['signal', 4, 2600], ['signal', 3, 1500], ['signal', 4, 1300]];
  const REACT = ['signal', 4, 1400];
  // Her own settings sheet, when it exists (3 x 2; EQUINOX-ART-TODO 87): 0 / 1 winding the watch (breathing), 2 the watch at
  // her ear, 3 a smile at you, 4 sliding a bead along the thread, 5 a little wave.
  // Mostly breathing (0 / 1); after every 3-5 breaths one beat (2, 3, 4 or 5, never the same one twice running), then back
  // to breathing. Built fresh each lap, so the beats come in a different order every time (Dec 19 2026, 87A wired).
  const BEATS = [[2, 2200], [3, 2000], [4, 2300], [5, 1600]];
  let lastBeat = -1;
  function ownLap() {
    const lap = [], breaths = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < breaths; i++) lap.push(['settings', 0, 2000 + Math.floor(Math.random() * 700)], ['settings', 1, 1100]);
    let b; do { b = Math.floor(Math.random() * BEATS.length); } while (b === lastBeat);
    lastBeat = b;
    lap.push(['settings', ...BEATS[b]]);
    return lap;
  }
  const OWN_REACT = [3, 1400];
  const idx = () => (window.EQX_WALK_INDEX || {}).solar || {};
  function plan() {
    const I = idx();
    if (I.settings && I.settings.n >= 6) return { loop: [['settings', 0, 2400], ['settings', 1, 1100]], lap: ownLap, react: ['settings', ...OWN_REACT], pre: [...BEATS.map(([n]) => ['settings', n])] };
    const loop = LOOP.filter(([k]) => I[k]);
    return loop.length ? { loop, react: I[REACT[0]] ? REACT : loop[0] } : null;
  }
  const src = (k, n) => `${WALK}solar-${k}-${n}.webp?v=${(idx()[k] || {}).v || 1}`;

  function walkSolar(stage, ov) {
    const P = plan(); if (!P) return null;
    const I = idx(), fig = (I.idle || I.settings || {}).fig || 493;
    const box = document.createElement('div');
    box.className = 'eqx-set-solar';
    box.style.setProperty('--fig', fig);
    box.innerHTML = '<div class="eqx-set-breath"><img alt="" class="a"><img alt="" class="b"></div><i class="eqx-set-shadow"></i>';
    stage.appendChild(box);
    const imgs = [...box.querySelectorAll('img')];
    let front = 0, step = 0, timer = 0, reacting = 0;
    const seen = new Set();
    [...P.loop, P.react, ...(P.pre || [])].forEach(([k, n]) => { const u = src(k, n); if (!seen.has(u)) { seen.add(u); const im = new Image(); im.src = u; } });
    function put(im, [k, n]) {
      const s = I[k]; if (!s) return;
      im.style.setProperty('--w', s.w); im.style.setProperty('--ax', s.ax); im.style.setProperty('--dy', s.h - s.gy);
      const u = src(k, n); if (im.getAttribute('src') !== u) im.setAttribute('src', u);
    }
    function show(f) {
      if (still()) { put(imgs[0], f); imgs[0].classList.add('on'); imgs[1].classList.remove('on'); front = 0; return; }
      const next = imgs[1 - front];
      put(next, f);
      const flip = () => { next.classList.add('on'); imgs[front].classList.remove('on'); front = 1 - front; };
      if (next.complete && next.naturalWidth) flip(); else next.addEventListener('load', flip, { once: true });
    }
    function tick() {
      if (!ov.isConnected || ov.classList.contains('out')) return clearTimeout(timer);
      if (still()) { show(P.loop[0]); return; }
      if (P.lap && !reacting && step >= P.loop.length) { P.loop = P.lap(); step = 0; }
      const f = reacting ? P.react : P.loop[step % P.loop.length];
      if (!reacting) step += 1;
      reacting = 0;
      show(f);
      timer = setTimeout(tick, f[2]);
    }
    tick();
    return {
      react() { if (still() || !ov.isConnected) return; clearTimeout(timer); reacting = 1; tick(); },
      redo() { clearTimeout(timer); tick(); }
    };
  }

  /* ── Solar, high-res set (art/settings, Dec 29 2026) ── */
  const HQ = 'assets/femc/equinox/art/settings/solar-', HQ_V = 1;
  const HQ_NAMES = ['master', 'breathin', 'breathout', 'blink', 'glance', 'wind', 'click', 'shh', 'pleased'];
  // canvas 647 x 1400; the figure is ~1379 px tall, her feet on y 1385, her middle at x 322
  const HQ_FIG = { w: 647, h: 1400, ax: 322, gy: 1385, fig: 1379 };
  const hqSrc = n => `${HQ}${n}.webp?v=${HQ_V}`;
  const IDLE = ['master', 'breathin', 'master', 'breathout'];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function hqSolar(stage, ov) {
    const box = document.createElement('div');
    box.className = 'eqx-set-solar hq';
    box.style.setProperty('--fig', HQ_FIG.fig);
    box.innerHTML = '<div class="eqx-set-breath"><img alt="" class="a"><img alt="" class="b"></div><i class="eqx-set-shadow"></i>';
    stage.appendChild(box);
    const imgs = [...box.querySelectorAll('img')];
    imgs.forEach(im => { im.decoding = 'async'; im.style.setProperty('--w', HQ_FIG.w); im.style.setProperty('--ax', HQ_FIG.ax); im.style.setProperty('--dy', HQ_FIG.h - HQ_FIG.gy); });
    // phones / short windows hide her (settings.css): no preload and no frame swaps while hidden, so nothing extra downloads
    const hidden = () => getComputedStyle(box).display === 'none';
    let warmed = false;
    const warm = () => { if (warmed || hidden()) return; warmed = true; HQ_NAMES.forEach(n => { const im = new Image(); im.src = hqSrc(n); }); };
    warm();
    let front = 0, timer = 0, cur = '', token = 0, queue = [], breath = 0, lastBeat = '';
    let beatAt = performance.now() + rnd(3000, 6000), shhAt = performance.now() + rnd(20000, 30000);
    function show(name, fade) {
      const u = hqSrc(name), my = ++token;
      if (still() || !fade) {
        const im = imgs[0], other = imgs[1];
        if (im.getAttribute('src') !== u) im.setAttribute('src', u);
        im.classList.add('on', 'top'); other.classList.remove('on', 'top'); front = 0; cur = name; return;
      }
      if (name === cur) return;
      cur = name;
      const next = imgs[1 - front], prev = imgs[front];
      clearTimeout(next._t); next.classList.remove('on', 'top');
      next.style.setProperty('--fade', fade + 'ms');
      if (next.getAttribute('src') !== u) next.setAttribute('src', u);
      const go = () => {
        if (my !== token) return;
        void next.offsetWidth;
        next.classList.add('on', 'top'); prev.classList.remove('top'); front = 1 - front;
        clearTimeout(prev._t);
        prev._t = setTimeout(() => { if (!prev.classList.contains('top')) prev.classList.remove('on'); }, fade + 40);
      };
      if (next.complete && next.naturalWidth) go(); else next.addEventListener('load', go, { once: true });
    }
    function plan() {
      const now = performance.now();
      if (now >= shhAt) {
        shhAt = now + rnd(20000, 30000); beatAt = now + rnd(3500, 6000);
        return [['master', 300, 200], ['click', 700, 160], ['shh', 1700, 200], ['master', 700, 280]];
      }
      if (now >= beatAt) {
        beatAt = now + rnd(3000, 6000);
        let b = 'blink';
        if (Math.random() < 0.3) { b = lastBeat === 'glance' ? 'wind' : lastBeat === 'wind' ? 'glance' : (Math.random() < 0.5 ? 'glance' : 'wind'); }
        else if (lastBeat === 'blink' && Math.random() < 0.15) b = 'glance';
        lastBeat = b;
        if (b === 'blink') return [['blink', 150, 70], ['master', 700, 90]];
        if (b === 'glance') return [['glance', 1900, 260], ['master', 700, 260]];
        return [['wind', 1600, 240], ['master', 700, 240]];
      }
      return [[IDLE[breath++ % IDLE.length], 700, 300]];
    }
    function step() {
      clearTimeout(timer);
      if (!ov.isConnected || ov.classList.contains('out')) return;
      if (still()) { queue = []; show('master', 0); return; }
      if (hidden()) { queue = []; timer = setTimeout(step, 1500); return; }
      warm();
      if (!queue.length) queue = plan();
      const [n, ms, fade] = queue.shift();
      show(n, fade);
      timer = setTimeout(step, ms);
    }
    show('master', 0);
    timer = setTimeout(step, 700);
    return {
      react() {
        if (!ov.isConnected || hidden()) return;
        clearTimeout(timer); queue = [];
        if (still()) { show('pleased', 0); timer = setTimeout(() => show('master', 0), 800); return; }
        show('pleased', 110);
        queue = [['master', 700, 220]];
        timer = setTimeout(step, 800);
      },
      redo() { clearTimeout(timer); queue = []; cur = ''; if (still()) show('master', 0); else step(); }
    };
  }

  // the high-res set when its files are there, else the walk-frame loop; the answer comes after one image probe
  function solar(stage, ov) {
    let cur = null;
    const probe = new Image();
    probe.onload = () => { if (ov.isConnected) cur = hqSolar(stage, ov); };
    probe.onerror = () => { if (ov.isConnected) cur = walkSolar(stage, ov); };
    probe.src = hqSrc('master');
    return { react() { cur && cur.react(); }, redo() { cur && cur.redo(); } };
  }

  /* ── The sample line ── */
  const LINES = [
    ['Junpei', 'Okay, real talk. Who keeps putting the remote in the fridge? Because it’s cold, Sol. It’s COLD.'],
    ['Haechan', 'You’re changing the text speed again? Just read faster. I believe in you. Mostly.'],
    ['Yukari', 'The hall light by the stairs flickered at midnight again. I’m not saying anything. I’m just saying.'],
    ['Aigis', 'Your preferences have been recorded. I have also recorded that you skipped breakfast.'],
    ['Akihiko', 'Rice is on. If it burns, it was like that when I got here.']
  ];
  const PACE = { off: 0, normal: 1, fast: 0.55, slow: 1.7 }; // scene.js's Auto pace
  let lineAt = Math.floor(Math.random() * LINES.length);
  function sample(box, ov) {
    const who = box.querySelector('b'), p = box.querySelector('p'), tag = box.querySelector('small');
    let timer = 0, key = '';
    function speedTag() {
      const st = G().settings(), t = { slow: 'Slow', normal: 'Normal', fast: 'Fast', instant: 'Instant' }[st.text] || 'Normal';
      const a = { off: 'Off', slow: 'Slow', normal: 'Normal', fast: 'Fast' }[st.auto] || 'Off';
      tag.textContent = `Text speed ${t} · Auto ${a}`;
    }
    function type() {
      clearTimeout(timer);
      if (!ov.isConnected || ov.classList.contains('out')) return;
      speedTag();
      const [name, line] = LINES[lineAt % LINES.length], ms = +G().textDelay() || 0;
      who.textContent = name;
      let n = 0;
      const done = () => { p.innerHTML = `${esc(line)}<i class="eqx-set-caret" aria-hidden="true"></i>`; auto(line); };
      if (!ms) return done();
      (function stepper() {
        if (!ov.isConnected) return;
        n += 1; p.textContent = line.slice(0, n);
        if (n < line.length) timer = setTimeout(stepper, ms); else done();
      })();
    }
    function auto(line) {
      const pace = PACE[G().settings().auto] || 0;
      if (pace) timer = setTimeout(() => { lineAt += 1; type(); }, pace * Math.min(7000, 1100 + line.length * 38));
    }
    box.addEventListener('click', () => { lineAt += 1; type(); });
    type();
    return { check() { const st = G().settings(), k = `${st.text}|${st.auto}`; if (k !== key) { const first = !key; key = k; if (!first) type(); } }, stop() { clearTimeout(timer); } };
  }

  /* ── The controls ── */
  const isToggle = r => r.opts && r.opts.length === 2 && r.opts.every(o => /^(on|off)$/i.test(String(o[1]))); // only rows that read On / Off (Show / Skip stays a thread)
  const valOf = r => (r.get ? r.get() : G().settings()[r.k]);
  const RANGE_KNOTS = 11;
  function ctlHtml(r) {
    if (r.range) {
      let k = ''; for (let j = 0; j < RANGE_KNOTS; j++) k += `<i class="kn" style="--x:${j / (RANGE_KNOTS - 1)}"></i>`;
      return `<span class="eqx-ctl eqx-thr range" aria-hidden="true"><span class="ln"></span><span class="fill"></span>${k}<span class="bead"></span></span>`;
    }
    if (isToggle(r)) return '<span class="eqx-ctl eqx-tog" aria-hidden="true"><span class="ln"></span><span class="bead"></span></span>';
    const n = r.opts.length;
    return `<span class="eqx-ctl eqx-thr" aria-hidden="true" style="--n:${n}"><span class="ln"></span><span class="fill"></span>${r.opts.map((o, j) =>
      `<i class="kn" data-j="${j}" title="${esc(o[1])}" style="--x:${n > 1 ? j / (n - 1) : 0}"></i>`).join('')}<span class="bead"></span></span>`;
  }
  function paintCtl(el, r) {
    const c = el.querySelector('.eqx-ctl'); if (!c) return;
    const v = valOf(r);
    if (r.range) { const f = Math.max(0, Math.min(100, +v || 0)) / 100; c.style.setProperty('--f', f); c.classList.toggle('off', !f); return; }
    const j = Math.max(0, r.opts.findIndex(o => String(o[0]) === String(v)));
    if (isToggle(r)) { const on = r.opts[j][0] === true || r.opts[j][0] === 'on'; c.classList.toggle('on', on); el.classList.toggle('eqx-on', on); return; }
    c.style.setProperty('--f', r.opts.length > 1 ? j / (r.opts.length - 1) : 0);
    c.querySelectorAll('.kn').forEach((k, q) => { k.classList.toggle('at', q === j); k.classList.toggle('past', q < j); });
  }

  function mount(ov) {
    if (ov.classList.contains('eqx-set')) return;
    const panel = ov.querySelector('.g-panel'), list = ov.querySelector('.g-set-list'), desc = ov.querySelector('.g-set-desc');
    const rows = UI() && UI().settingRows ? UI().settingRows() : null;
    if (!panel || !list || !desc || !rows) return;
    const byK = {}; rows.forEach(r => { if (r.k) byK[r.k] = r; });
    ov.classList.add('eqx-set');

    // the stage behind everything
    const stage = document.createElement('div');
    stage.className = 'eqx-set-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `<img class="eqx-set-bg" alt="" src="${G().base || ''}assets/femc/equinox/art/menu-dark.webp"><span class="eqx-set-ghost">Pause</span><i class="eqx-set-floor"></i>`;
    ov.insertBefore(stage, panel);
    const head = panel.querySelector('.g-st-head h2');
    if (head && !head.querySelector('.eqx-set-kick')) head.insertAdjacentHTML('afterbegin', '<span class="eqx-set-kick">Menu · System</span>');

    // the controls, one per row
    const els = [];
    list.querySelectorAll('.g-set[data-k]').forEach(el => {
      const r = byK[el.dataset.k]; if (!r) return;
      el.classList.add(r.range ? 'eqx-k-range' : isToggle(r) ? 'eqx-k-tog' : 'eqx-k-pick');
      const v = el.querySelector('.g-set-v');
      v.insertAdjacentHTML('beforebegin', ctlHtml(r));
      els.push([el, r]);
      paintCtl(el, r);
    });
    list.querySelectorAll('.g-set-h').forEach(h => h.classList.add('eqx-set-h'));

    // the sample line, under the description
    const box = document.createElement('div');
    box.className = 'eqx-set-sample';
    box.innerHTML = '<div class="eqx-set-sample-top"><b></b><small></small></div><p aria-hidden="true"></p>';
    box.title = 'A sample line at your text speed (click for another)';
    desc.after(box);
    const S = sample(box, ov);

    const fig = solar(stage, ov);

    // pointer on the controls → the engine's own buttons / range input
    const press = (el, d, times) => { const b = el.querySelector(`.g-set-v [data-d="${d}"]`); if (b) for (let q = 0; q < times; q++) b.click(); };
    function pickTo(el, r, j) {
      const n = r.opts.length, cur = Math.max(0, r.opts.findIndex(o => String(o[0]) === String(valOf(r))));
      if (j === cur) return;
      const fwd = (j - cur + n) % n, back = (cur - j + n) % n;
      if (fwd <= back) press(el, 1, fwd); else press(el, -1, back);
    }
    function rangeTo(el, x) {
      const c = el.querySelector('.eqx-ctl'), rg = el.querySelector('.g-set-v input[type="range"]');
      if (!c || !rg) return;
      const R = c.getBoundingClientRect(), f = Math.max(0, Math.min(1, (x - R.left) / Math.max(1, R.width)));
      const v = Math.round(f * 20) * 5;
      if (+rg.value === v && +valOf(byK[el.dataset.k]) === v) return;
      rg.value = v; rg.dispatchEvent(new Event('input', { bubbles: true }));
    }
    els.forEach(([el, r]) => {
      const c = el.querySelector('.eqx-ctl');
      // A click anywhere on a row keeps the keyboard there: focus its own › (the engine's focusin then picks the row), so
      // ↑↓ ←→ carry on from it instead of from wherever focus was (a click on a plain span would drop it to the page).
      el.addEventListener('click', e => { if (!e.target.closest('button')) el.querySelector('.g-set-v [data-d="1"]')?.focus({ preventScroll: true }); });
      if (r.range) {
        let drag = false;
        c.addEventListener('pointerdown', e => { drag = true; try { c.setPointerCapture(e.pointerId); } catch (err) {} rangeTo(el, e.clientX); e.preventDefault(); });
        c.addEventListener('pointermove', e => { if (drag) rangeTo(el, e.clientX); });
        const up = () => { drag = false; };
        c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
      } else if (isToggle(r)) {
        c.addEventListener('click', () => press(el, 1, 1));
      } else {
        c.addEventListener('click', e => {
          const k = e.target.closest('.kn');
          if (k) return pickTo(el, r, +k.dataset.j);
          const R = c.getBoundingClientRect(), n = r.opts.length;
          pickTo(el, r, Math.round(Math.max(0, Math.min(1, (e.clientX - R.left) / Math.max(1, R.width))) * (n - 1)));
        });
      }
    });

    // after every engine repaint: re-read the values, the motion flags, the sample, and let Solar react to a change
    let last = JSON.stringify(G().settings()), queued = false;
    function refresh() {
      queued = false;
      if (!ov.isConnected) return;
      els.forEach(([el, r]) => paintCtl(el, r));
      const now = JSON.stringify(G().settings());
      if (now !== last) {
        const was = JSON.parse(last), st = JSON.parse(now);
        last = now;
        if (was.perf !== st.perf || was.calm !== st.calm) { try { window.FemcEquilux && window.FemcEquilux.flags(); } catch (e) {} fig && fig.redo(); }
        else fig && fig.react();
      }
      S.check();
    }
    const kick = () => { if (!queued) { queued = true; requestAnimationFrame(refresh); setTimeout(() => queued && refresh(), 120); } };
    new MutationObserver(kick).observe(list, { subtree: true, childList: true, characterData: true });
    ov.addEventListener('click', kick);
    ov.addEventListener('keyup', kick);
    S.check();
    const gone = new MutationObserver(() => { if (!ov.isConnected) { S.stop(); gone.disconnect(); } });
    gone.observe(document.body, { childList: true });
  }

  const each = n => { if (n.nodeType === 1 && n.classList.contains('g-settings-ov')) mount(n); };
  new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  document.querySelectorAll('.g-settings-ov').forEach(mount);
  window.FemcEqxSettings = { plan, mount, hq: HQ_NAMES };
})();
