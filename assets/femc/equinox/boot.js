/* Persona 3: Equinox · the long loading screen (Kat, Nov 30 2026: demo 125 / 140 "loading run" is "for the initial game
   loading screen … basically, for any kind of longer loading screens", a mixture of "she runs" and "the clock and tips";
   the short loads before a fight keep In between's walk and tarot card, equinox/between.js). Look: demo 140's A "Race the
   clock": Solar runs along a red bar at the bottom, the clock at its end is the finish line (its red arc fills, the hand ticks
   once a second), a tip above changes every few seconds; if the load stalls she slows to a walk and the clock keeps ticking.

   Where: loaded first thing in <head> (right after config.js) on femc-equinox-game.html and the title page femc-equinox.html.
   It puts a full-screen layer on <html> at once but keeps it invisible for the first 250 ms, so a quick (cached) load never
   flashes it. Progress: the page's scripts and stylesheets as they arrive (scripts are synchronous, so the count climbs as the
   page is read; the total is learnt at DOMContentLoaded), then the images until window load. Then "Ready" and it fades out.
   Never blocks input after it's gone; Esc / click do nothing while it's up (it's a load, not a cut-scene).
   Tips: four built-in ones until the game's own tips arrive (game/tips.js FemcTips.TIPS with Equinox's FEMC_GAME_TIPS
   edits), then those (short ones, none naming Tartarus).
   Runner: Solar's Well run / walk frames (equinox/art/walk/solar-run-0..5, solar-walk-0..5).
   Reduced motion (prefers-reduced-motion): she stands still at her place on the bar, the hand still ticks, no dust.
   Gate: FEMC_GAME_CONFIG.id === 'equinox' (the title page sets no config: it runs there because only Equinox's pages load it).
   `?noboot=1` turns it off. Debug: window.__eqxBoot.demo(ms) plays one over the page for ms milliseconds; .state(). */
(function () {
  'use strict';
  const W = window, D = document;
  if (W.__eqxBoot) return;
  if (/[?&]noboot=1\b/.test(location.search)) return;
  const cfg = W.FEMC_GAME_CONFIG;
  if (cfg && cfg.id && cfg.id !== 'equinox') return;

  const ART = 'assets/femc/equinox/art/';
  const RM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BASIC = [
    'The game saves by itself after everything you do. The little pen mark means it just did.',
    'Your phone’s Who’s free app shows where your friends will be today and the next few days.',
    'Check the forecast on your phone before you go out. Some places close in bad weather.',
    'Text speed, sound and screen size are all in Settings.'
  ];

  const css = `
#eqx-boot { position: fixed; inset: 0; z-index: 2147483000; background: #0a0304; color: #f6efe9; overflow: hidden; container-type: size;
  opacity: 0; transition: opacity .35s ease; font-family: 'Barlow Semi Condensed', 'Helvetica Neue', Arial, sans-serif; }
#eqx-boot.on { opacity: 1; }
#eqx-boot.out { opacity: 0; transition-duration: .45s; pointer-events: none; }
#eqx-boot .bg { position: absolute; inset: 0; background: center / cover no-repeat; filter: brightness(.42) saturate(.8); }
#eqx-boot .vig { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(10, 3, 4, .85)); }
#eqx-boot .word { position: absolute; right: 3cqw; top: 3cqh; font: italic 900 5cqh/1 'Barlow Condensed', 'Helvetica Neue', Arial, sans-serif; text-transform: uppercase; letter-spacing: .06em; text-shadow: .3cqh .3cqh 0 #6e0817; }
#eqx-boot .word i { font-style: normal; animation: eqxBootDot 1.2s steps(1) infinite; }
#eqx-boot .word i:nth-child(2) { animation-delay: .2s; } #eqx-boot .word i:nth-child(3) { animation-delay: .4s; }
@keyframes eqxBootDot { 50% { opacity: 0; } }
#eqx-boot .track { position: absolute; left: 5cqw; right: 19cqw; bottom: 7cqh; height: 1.1cqh; background: rgba(246, 239, 233, .12); transform: skewX(-20deg); }
#eqx-boot .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: #d7102c; box-shadow: 0 0 1.4cqh rgba(215, 16, 44, .6); }
#eqx-boot .runner { position: absolute; bottom: 7.6cqh; left: 5cqw; width: 15cqh; height: 19cqh; margin-left: -7.5cqh; background: 50% 100% / contain no-repeat; filter: drop-shadow(0 .5cqh .4cqh rgba(0, 0, 0, .75)); }
#eqx-boot .dust { position: absolute; bottom: 7.6cqh; width: 2cqh; height: 2cqh; border-radius: 50%; background: rgba(246, 239, 233, .35); animation: eqxBootDust .6s ease-out forwards; }
@keyframes eqxBootDust { to { transform: translate(-3cqw, -2cqh) scale(2); opacity: 0; } }
#eqx-boot .clock { position: absolute; right: 4cqw; bottom: 2.5cqh; width: 14cqh; height: 14cqh; border-radius: 50%; background: rgba(10, 3, 4, .9); border: .5cqh solid #f6efe9; }
#eqx-boot .clock .face { position: absolute; inset: 0; border-radius: 50%; background: repeating-conic-gradient(from -1deg, #f6efe9 0 2deg, transparent 2deg 30deg);
  -webkit-mask: radial-gradient(circle, transparent 78%, #000 79% 90%, transparent 91%); mask: radial-gradient(circle, transparent 78%, #000 79% 90%, transparent 91%); opacity: .7; }
#eqx-boot .clock .arc { position: absolute; inset: -18%; border-radius: 50%; background: conic-gradient(#d7102c var(--p, 0%), transparent var(--p, 0%));
  -webkit-mask: radial-gradient(circle, transparent 62%, #000 63%); mask: radial-gradient(circle, transparent 62%, #000 63%); }
#eqx-boot .clock .hand { position: absolute; left: 50%; top: 50%; width: 5%; height: 40%; margin-left: -2.5%; background: #ff5a5f; transform-origin: 50% 100%; translate: 0 -100%; transition: rotate .12s cubic-bezier(.3, 1.8, .5, 1); }
#eqx-boot .clock .pin { position: absolute; left: 50%; top: 50%; width: 12%; height: 12%; margin: -6%; border-radius: 50%; background: #d7102c; }
#eqx-boot .tip { position: absolute; left: 5cqw; bottom: 30cqh; max-width: min(56cqw, 92cqh); padding: 1.5cqh 2cqw; background: rgba(10, 3, 4, .88); border-left: .5cqh solid #d7102c;
  font: 500 2.5cqh/1.4 'Barlow Semi Condensed', 'Helvetica Neue', Arial, sans-serif; transition: opacity .3s, transform .3s; }
#eqx-boot .tip b { display: block; margin-bottom: .5cqh; font: italic 900 1.8cqh/1 'Barlow Condensed', 'Helvetica Neue', Arial, sans-serif; letter-spacing: .3em; color: #ff5a5f; text-transform: uppercase; }
#eqx-boot .tip.swap { opacity: 0; transform: translateY(1cqh); }
#eqx-boot .ready { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%) skewX(-10deg); padding: 1.2cqh 3cqw; background: #f6efe9; color: #0a0304;
  font: italic 900 5cqh/1 'Barlow Condensed', 'Helvetica Neue', Arial, sans-serif; text-transform: uppercase; display: none; }
#eqx-boot.done .ready { display: block; animation: eqxBootPop .35s cubic-bezier(.2, 1.5, .4, 1); }
@keyframes eqxBootPop { from { transform: translate(-50%, -50%) skewX(-10deg) scale(1.8); opacity: 0; } }
@media (max-aspect-ratio: 1/1) {
  #eqx-boot .tip { max-width: none; right: 5cqw; bottom: 26cqh; font-size: 3.6cqw; } #eqx-boot .tip b { font-size: 2.6cqw; }
  #eqx-boot .track { right: 22cqw; } #eqx-boot .clock { width: 10cqh; height: 10cqh; } #eqx-boot .runner { width: 11cqh; height: 14cqh; margin-left: -5.5cqh; }
}
@media (prefers-reduced-motion: reduce) { #eqx-boot .word i, #eqx-boot.done .ready { animation: none; } }`;

  let el = null, raf = 0, shown = false, finished = false, t0 = 0, total = 0, seen = 0, imgs = 0, imgsDone = 0, domDone = false;
  let p = 0, lastP = 0, lastMove = 0, lastDust = 0, tipAt = 0, tipN = 0, demoEnd = 0;

  function pool() {
    const T = W.FemcTips; let list = [];
    if (T && Array.isArray(T.TIPS)) {
      list = T.TIPS.map(t => t.slice());
      const X = W.FEMC_GAME_TIPS;
      if (X && typeof X === 'object') {
        Object.entries(X.edit || {}).forEach(([id, v]) => { const i = list.findIndex(t => t[0] === id); if (i < 0) return; if (v === null) list.splice(i, 1); else if (Array.isArray(v)) list[i] = [id, v[0] ?? list[i][1], v[1] ?? list[i][2]]; });
        (X.add || []).forEach(t => { if (Array.isArray(t) && t.length >= 3) list.push(t.slice()); });
      }
      list = list.map(t => String(t[2] || '')).filter(t => t && t.length <= 160 && !/tartarus/i.test(t));
    }
    return list.length ? list : BASIC;
  }

  function build() {
    if (el) return;
    const st = D.createElement('style'); st.id = 'eqx-boot-css'; st.textContent = css; (D.head || D.documentElement).appendChild(st);
    el = D.createElement('div'); el.id = 'eqx-boot'; el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', 'Loading'); el.setAttribute('aria-valuemin', '0'); el.setAttribute('aria-valuemax', '100');
    el.innerHTML = `<i class="bg" style="background-image:url('${ART}cover-night.webp')"></i><i class="vig"></i>
      <div class="word">Now loading<i>.</i><i>.</i><i>.</i></div>
      <div class="tip"><b>Tip</b><span>${BASIC[Math.floor(Math.random() * BASIC.length)]}</span></div>
      <div class="track"><i class="fill"></i></div><i class="runner"></i>
      <div class="clock"><i class="arc"></i><i class="face"></i><i class="hand"></i><b class="pin"></b></div>
      <span class="ready">Ready</span>`;
    D.documentElement.appendChild(el);
    [0, 1, 2, 3, 4, 5].forEach(i => { const a = new Image(); a.src = `${ART}walk/solar-run-${i}.webp`; const b = new Image(); b.src = `${ART}walk/solar-walk-${i}.webp`; });
    t0 = performance.now(); tipAt = t0; lastMove = t0;
    setTimeout(() => { if (!finished && el) { el.classList.add('on'); shown = true; } }, 250);
    raf = requestAnimationFrame(frame);
  }

  // Progress: up to 85% while the page is read (scripts / stylesheets arrived ÷ the total, guessed until it's known),
  // then 85–100% over the images until window load.
  function target() {
    if (demoEnd) return Math.min(1, (performance.now() - t0) / (demoEnd - t0));
    const n = D.querySelectorAll('script[src],link[rel=stylesheet]').length;
    const tot = domDone ? Math.max(1, total) : Math.max(n + 20, 180);
    const a = Math.min(1, seen / tot) * .85;
    const b = imgs ? (imgsDone / imgs) * .15 : (domDone ? .1 : 0);
    return finished ? 1 : Math.min(.99, a + b);
  }

  function frame(t) {
    if (!el) return;
    const goal = target();
    p += (goal - p) * (RM ? 1 : .08);
    if (goal - lastP > .002) { lastP = goal; lastMove = t; }
    const slow = !finished && t - lastMove > 700;
    const x = 5 + p * 72;
    const q = el.querySelector.bind(el);
    q('.fill').style.width = p * 100 + '%';
    q('.runner').style.left = x + 'cqw';
    q('.runner').style.backgroundImage = `url('${ART}walk/solar-${slow ? 'walk' : 'run'}-${RM ? 0 : Math.floor(t / (slow ? 130 : 80)) % 6}.webp')`;
    q('.clock').style.setProperty('--p', p * 100 + '%');
    q('.hand').style.rotate = Math.floor((t - t0) / 1000) * 30 + 'deg';
    el.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    if (!RM && !slow && t - lastDust > 260) {
      lastDust = t; const d = D.createElement('i'); d.className = 'dust'; d.style.left = (x - 2) + 'cqw'; el.appendChild(d); setTimeout(() => d.remove(), 600);
    }
    if (t - tipAt > 3400) {
      tipAt = t; const tp = q('.tip'), list = pool();
      tp.classList.add('swap');
      setTimeout(() => { if (!el) return; tp.querySelector('span').textContent = list[(tipN++ + Math.floor(Math.random() * list.length)) % list.length]; tp.classList.remove('swap'); }, 300);
    }
    if (finished && p > .985) return end();
    raf = requestAnimationFrame(frame);
  }

  function end() {
    cancelAnimationFrame(raf);
    if (!el) return;
    const node = el;
    if (!shown) { node.remove(); el = null; return; } // a quick load: it never showed, so it just goes
    node.classList.add('done');
    setTimeout(() => { node.classList.add('out'); setTimeout(() => { node.remove(); const s = D.getElementById('eqx-boot-css'); if (s) s.remove(); }, 480); }, RM ? 250 : 520);
    el = null;
  }

  // Count the page's scripts and stylesheets as they arrive (load / error bubble to a capturing listener on document).
  D.addEventListener('load', e => { const n = e.target; if (n && (n.tagName === 'SCRIPT' || n.tagName === 'LINK')) seen += 1; else if (n && n.tagName === 'IMG' && domDone) imgsDone += 1; }, true);
  D.addEventListener('error', e => { const n = e.target; if (n && (n.tagName === 'SCRIPT' || n.tagName === 'LINK')) seen += 1; else if (n && n.tagName === 'IMG' && domDone) imgsDone += 1; }, true);
  D.addEventListener('DOMContentLoaded', () => {
    domDone = true; total = D.querySelectorAll('script[src],link[rel=stylesheet]').length; seen = Math.max(seen, total - 2);
    const pending = [...D.images].filter(i => !i.complete); imgs = pending.length;
  });
  W.addEventListener('load', () => { if (!demoEnd) finished = true; });

  build();

  W.__eqxBoot = {
    state: () => ({ shown, finished, p: Math.round(p * 100), seen, total, imgs, imgsDone, up: !!el }),
    demo(ms) { if (el) return false; finished = false; shown = false; p = 0; lastP = 0; demoEnd = performance.now() + (ms || 6000); build(); setTimeout(() => { demoEnd = 0; finished = true; }, ms || 6000); return true; }
  };
})();
