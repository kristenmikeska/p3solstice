/* Persona 3: Equinox · Arrival (Nov 30 2026; Kat's pick A "plate slam" of demo 113, mockups/equinox-ideas/place-card.html).
   Kat's rules: it plays when Solar goes somewhere from the Go Out map, not in busier moments (story scenes changing place, the
   phone's Go now, anything that skips the map); the walk on the map only on the first trip of each day, "so it doesn't get
   irritating".
   - The walk (first pin she picks each game day): the click on a map pin (ui.js goOut, `.g-city [data-area]`) is held, a red
     dotted route draws from where she is (the "You're here" mark, else her home pin, else the map's middle) to the pin, and
     Solar's Well walk cycle (equinox/art/walk/solar-walk-0..5) walks it; then the click goes through and ui.js zooms in as
     before. Remembered in S.eqxArrive.walk (the day).
   - The plate (every trip from the map): when the area screen it opened (`.g-areaview`) appears, a red wipe crosses, the area's
     picture slides in, and a slanted black plate slams in from the left with the time of day and the place's name; after about
     two seconds it slides away and the area screen is there. Click, tap or any key skips it.
   Reduced motion (or html.eqx-still): no walk; the plate just fades in and out, shorter. Nothing else changes: the slot isn't
   spent, no engine file is touched. Loads on femc-equinox-game.html after game/ui.js; returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox'. `?noarrive=1` turns it off. Debug: window.__eqxArrive.plate(areaId) / .walkReset(). */
(function () {
  'use strict';
  if (/[?&]noarrive=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const css = document.createElement('style');
  css.id = 'eqx-arrive-css';
  css.textContent = `
.eqa-route { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 4; pointer-events: none; overflow: visible; }
.eqa-route path { fill: none; stroke: #ff5a5f; stroke-width: .45; stroke-dasharray: 1.1 .9; stroke-linecap: round; filter: drop-shadow(0 0 .4px #d7102c); }
.eqa-walker { position: absolute; z-index: 5; width: 6vh; height: 7.5vh; transform: translate(-50%, -92%); background: center bottom / contain no-repeat; pointer-events: none;
  filter: drop-shadow(0 .5vh .5vh rgba(0, 0, 0, .8)); }
.eqa-walker.back { transform: translate(-50%, -92%) scaleX(-1); }
.eqa { position: fixed; inset: 0; z-index: 2300; overflow: hidden; cursor: pointer; background: #0a0304;
  --red: #d7102c; --red2: #ff5a5f; --bone: #f6efe9; --ash: #9a7f7c; --loud: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif;
  --body: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif; --swing: cubic-bezier(.6, 0, .2, 1); }
.eqa .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(.62); animation: eqaBg .7s var(--swing) both; }
@keyframes eqaBg { from { transform: translateX(30%) scale(1.1); opacity: 0; } }
.eqa .wipe { position: absolute; inset: -5%; background: var(--red); transform: skewX(-14deg) translateX(-130%); animation: eqaWipe .6s var(--swing) both; }
@keyframes eqaWipe { 50% { transform: skewX(-14deg) translateX(0); } 100% { transform: skewX(-14deg) translateX(140%); } }
.eqa .plate { position: absolute; left: -2vw; top: 16vh; padding: 2.4vh 5vw 2.4vh 6vw; background: #0a0304; color: var(--bone); transform: skewX(-14deg);
  box-shadow: 1.1vh 1.1vh 0 var(--red); animation: eqaPlate .5s .35s cubic-bezier(.2, 1.4, .4, 1) both; }
.eqa .plate > * { transform: skewX(14deg); }
@keyframes eqaPlate { from { transform: skewX(-14deg) translateX(-110%); } }
.eqa .when { font: italic 800 2.4vh/1 var(--loud); letter-spacing: .35em; color: var(--red2); text-transform: uppercase; }
.eqa .nm { display: flex; align-items: center; gap: 1.6vw; margin-top: .8vh; font: italic 900 clamp(34px, 9vh, 96px)/.95 var(--loud); text-transform: uppercase;
  animation: eqaSlam .4s .6s cubic-bezier(.2, 1.5, .4, 1) both; transform-origin: 0 50%; }
@keyframes eqaSlam { from { opacity: 0; transform: skewX(14deg) scale(1.6); } }
.eqa .nm > svg { width: .8em; height: .8em; flex: none; color: var(--red2); animation: eqaIcon .5s .8s cubic-bezier(.2, 1.4, .4, 1) both; }
.eqa .nm > svg * { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
@keyframes eqaIcon { from { transform: rotate(-90deg) scale(0); } }
.eqa .sub { margin-top: 1vh; font: 600 2.1vh/1 var(--body); letter-spacing: .2em; color: var(--ash); text-transform: uppercase; animation: eqaFade .4s 1s both; }
@keyframes eqaFade { from { opacity: 0; } }
.eqa.out { animation: eqaOut .45s var(--swing) forwards; }
.eqa.out .plate { animation: eqaShrink .45s var(--swing) forwards; }
@keyframes eqaShrink { to { transform: skewX(-14deg) translate(-110%, -6vh); opacity: 0; } }
@keyframes eqaOut { 60% { opacity: 1; } to { opacity: 0; } }
.eqa.still .bg, .eqa.still .wipe, .eqa.still .plate, .eqa.still .nm, .eqa.still .nm > svg, .eqa.still .sub { animation: none; }
.eqa.still .wipe { display: none; }
.eqa.still { animation: eqaFade .3s both; }
.eqa.still.out { animation: eqaOut .3s forwards; }
@media (max-width: 640px) { .eqa .plate { top: 12vh; padding: 2vh 7vw 2vh 8vw; } .eqa .nm { font-size: clamp(28px, 6.5vh, 60px); } }`;
  document.head.appendChild(css);

  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
  const HOME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg>';

  /* ── The walk ── */
  const FRAMES = [0, 1, 2, 3, 4, 5].map(i => `assets/femc/equinox/art/walk/solar-walk-${i}.webp`);
  let pre = false;
  function preload() { if (pre) return; pre = true; const base = (G() && G().base) || ''; FRAMES.forEach(f => { const im = new Image(); im.src = base + f; }); }
  const st = () => { const S = G().S; return S.eqxArrive || (S.eqxArrive = {}); };
  const pct = (el, k) => parseFloat(getComputedStyle(el).getPropertyValue(k)) || 0;
  let passing = false, walking = false, pendingArea = null;
  function walk(btn) {
    const map = btn.closest('.g-city-map'); if (!map) return Promise.resolve();
    const from = map.querySelector('.g-pin-you') || map.querySelector('.g-pin.home') || null;
    const a = from ? { x: pct(from, '--x'), y: pct(from, '--y') } : { x: 50, y: 55 }, b = { x: pct(btn, '--x'), y: pct(btn, '--y') };
    if (Math.hypot(a.x - b.x, a.y - b.y) < 2) return Promise.resolve();
    const base = (G() && G().base) || '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'eqa-route'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 8;
    path.setAttribute('d', `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`); svg.appendChild(path); map.appendChild(svg);
    const man = document.createElement('i'); man.className = 'eqa-walker' + (b.x < a.x ? ' back' : ''); map.appendChild(man);
    const L = path.getTotalLength(), dur = Math.min(2200, 800 + L * 16), t0 = performance.now();
    path.style.strokeDasharray = `${L}`; path.style.strokeDashoffset = `${L}`;
    path.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: dur * 0.55, fill: 'forwards', easing: 'ease-out' })
      .finished.then(() => { path.style.strokeDasharray = '1.1 .9'; path.style.strokeDashoffset = '0'; }).catch(() => {});
    return new Promise(ok => {
      const step = t => {
        if (!man.isConnected) return ok();
        const k = Math.min(1, (t - t0) / dur), p = path.getPointAtLength(L * k);
        man.style.left = p.x + '%'; man.style.top = p.y + '%';
        man.style.backgroundImage = `url('${base}${FRAMES[Math.floor(t / 105) % 6]}')`;
        if (k < 1) requestAnimationFrame(step); else setTimeout(() => { svg.remove(); man.remove(); ok(); }, 160);
      };
      requestAnimationFrame(step);
    });
  }
  // Capture the pin click before ui.js sees it (a click from the keyboard's Enter arrives the same way).
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('.g-city [data-area]');
    if (!btn) return;
    if (walking) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    pendingArea = btn.dataset.area;
    if (passing) { passing = false; return; }
    const g = G(); if (!g || !g.S) return;
    const a = g.areaById && g.areaById(btn.dataset.area);
    if (still() || (a && a.home) || st().walk === g.S.day) return;
    e.stopImmediatePropagation(); e.preventDefault();
    st().walk = g.S.day; g.save && g.save();
    walking = true;
    walk(btn).then(() => { walking = false; if (btn.isConnected) { passing = true; btn.click(); } });
  }, true);

  /* ── The plate ── */
  let open = null;
  function plate(areaId) {
    const g = G(), a = g && g.areaById && g.areaById(areaId);
    if (!a || open) return;
    const S = g.S, info = g.dayInfo(S.day), night = S.slot === 'evening' || S.slot === 'late';
    const when = (g.slotName && g.slotName(S.slot, info)) || '';
    const wx = info && info.weather ? String(info.weather).replace(/^\w/, c => c.toUpperCase()) : '';
    const bgName = night && a.bgEvening ? a.bgEvening : a.bg;
    const bgUrl = `${g.base || ''}assets/femc/bg/${g.seasonal ? g.seasonal(bgName) : bgName}.webp`; // as ui.js bgUrl
    const el = document.createElement('div');
    el.className = 'eqa' + (still() ? ' still' : '');
    el.setAttribute('role', 'status'); el.setAttribute('aria-label', `${when}, ${a.name}`);
    el.innerHTML = `<img class="bg" alt="" src="${esc(bgUrl)}"><i class="wipe"></i><div class="plate"><div class="when">${esc(when)}</div>` +
      `<div class="nm">${(W.FemcEqxIcons && W.FemcEqxIcons.area(a.id)) || (a.home ? HOME : PIN)}${esc(a.name)}</div><div class="sub">${esc([info && info.md, wx].filter(Boolean).join(' · '))}</div></div>`;
    document.body.appendChild(el);
    const done = () => {
      if (!open) return; open = null;
      clearTimeout(t1); removeEventListener('keydown', key, true);
      el.classList.add('out'); setTimeout(() => el.remove(), 480);
    };
    const key = e => { e.preventDefault(); e.stopPropagation(); done(); };
    el.addEventListener('click', done);
    addEventListener('keydown', key, true);
    const t1 = setTimeout(done, still() ? 1300 : 2300);
    open = { el, done };
  }
  function watch() {
    const main = document.getElementById('g-main');
    if (!main) return setTimeout(watch, 300);
    let seen = null;
    new MutationObserver(() => {
      const av = main.querySelector('.g-areaview');
      if (av && av !== seen) {
        seen = av;
        if (pendingArea) { const id = pendingArea; pendingArea = null; try { plate(id); } catch (e) {} }
      } else if (!av) { seen = null; if (!main.querySelector('.g-city')) pendingArea = null; }
      if (main.querySelector('.g-city')) preload();
    }).observe(main, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();

  W.__eqxArrive = { plate: id => plate(id), walkReset: () => { delete st().walk; G().save(); }, state: () => G().S.eqxArrive };
})();
