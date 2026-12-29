/* Persona 3: Equinox · Handwritten papers (Dec 28 2026; Kat, on Haechan's 7/29 roof scene: "a cg or note that pops up on the
   screen of the note in haechans messy musician handwriting would be so good here").
   A scene line `{ n | s, t, paper: '<id>' }` lays a code-drawn paper over the scene while that line is up: the paper's
   data (kind, tilt, the copies written down it, how each is crossed out, torn spots, margin doodles) is in
   equinox/data/papers.js (`EQX_PAPERS`). Drawn, not painted, so every word stays exact and readable (generated art garbles
   text). The look: a narrow strip of creased, slightly yellowed staff paper (five-line staves, fold creases, a torn top edge,
   the rest folded under at the bottom) unfolds in at a tilt; the writing is Nanum Pen Script (Google Fonts, English and
   Korean; the stylesheet is added the first time a paper shows, and the paper waits up to 700 ms for it) in a warm
   near-black ballpoint, with per-copy tilt, size and indent and per-word baseline jitter (seeded by the paper id, so it's the
   same every time). Layer: inside the scene (`.gs`) at z 3, above the portraits (2), under the text box (4) and tools (6).
   How it hears the line without touching the shared scene.js: the same way portraits.js does (see its header). scene.js
   calls G.effect(line) on every live line through ui.js's bridge, which copies FemcGame.effect when ui.js loads, so this file
   loads after core.js (and after portraits.js) and BEFORE game/ui.js and wraps FemcGame.effect; a paper line carries no
   effect, so the result is unchanged. Replays never call effect, so a Theater replay has no paper.
   Rules: the paper waits 140 ms and is dropped if another line comes first (Skip runs past it). Two lines in a row with the
   same id keep the paper up (or keep it closed, if the player closed it); any other line closes it. While it's up, a click on
   the scene (not its Log / Auto / Skip buttons or choices), Enter, Space or Escape only closes it (caught on window in the
   capture phase, before scene.js), so the dialogue never advances twice; the line types on meanwhile.
   Reduced motion / `html.eqx-still` / Performance: fades in and out only. `?nopaper=1` turns it off.
   Loads on femc-equinox-game.html after equinox/data/papers.js and equinox/portraits.js, before game/ui.js; returns at once
   unless FEMC_GAME_CONFIG.id === 'equinox'. Debug: window.__eqxPaper('hyuck-stay') shows one now (over the page if no scene
   is open); window.__eqxPaper() closes it; window.__eqxPaper.state() says what's up. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]nopaper=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const root = document.documentElement, G = () => W.FemcGame, DATA = () => W.EQX_PAPERS || {};
  const reduced = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => reduced.matches || root.classList.contains('eqx-still') || root.classList.contains('g-perf');
  const FONT = 'Nanum Pen Script', INK = '#241a16';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;

  const css = document.createElement('style');
  css.id = 'eqx-paper-css';
  css.textContent = `
.eqp { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
.eqp.loose { position: fixed; z-index: 2147483000; }
.eqp .veil { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, rgba(12, 5, 7, .35), rgba(12, 5, 7, .72)); opacity: 0; transition: opacity .3s; }
.eqp.on .veil { opacity: 1; }
.eqp.out .veil { opacity: 0; }
.eqp .strip { --tilt: -3deg; --ink: ${INK}; position: absolute; left: 50%; top: clamp(10px, 3.5vh, 40px);
  font-size: clamp(14px, min(2.45vh, 2.6vw), 23px); width: 15.2em; max-width: 84vw; max-height: min(64vh, 31em);
  overflow: hidden; transform: translateX(-50%) rotate(var(--tilt)); transform-origin: 50% 0;
  background:
    radial-gradient(ellipse at 30% 18%, rgba(255, 252, 236, .55), transparent 55%),
    radial-gradient(circle at 78% 64%, rgba(176, 132, 64, .13) 0 2.2em, transparent 2.3em),
    radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(140, 104, 52, .28)),
    #ece0bd;
  box-shadow: 0 .5em 1.6em rgba(0, 0, 0, .55), 0 .1em .25em rgba(0, 0, 0, .4);
  clip-path: polygon(0 1.1%, 6% .2%, 11% 1.3%, 17% .3%, 24% 1%, 31% 0, 38% 1.2%, 44% .4%, 52% 1.1%, 58% .1%, 65% 1%, 72% .3%, 79% 1.3%, 86% .2%, 93% 1%, 100% .4%, 100% 100%, 0 100%);
  opacity: 0; }
.eqp .staves { position: absolute; inset: 0 .55em; pointer-events: none;
  background-image: ${svg("<svg xmlns='http://www.w3.org/2000/svg' width='10' height='70' preserveAspectRatio='none'><g stroke='#6e5a44' stroke-opacity='.42' stroke-width='1' vector-effect='non-scaling-stroke'><path d='M0 22h10M0 28h10M0 34h10M0 40h10M0 46h10'/></g></svg>")};
  background-size: 100% 4.9em; background-position: 0 .2em; }
.eqp .staves::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; border-left: 1px solid rgba(110, 90, 68, .4); }
.eqp .staves::after { content: ""; position: absolute; top: 0; bottom: 0; right: 0; border-right: 1px solid rgba(110, 90, 68, .4); }
.eqp .creases { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply; opacity: .9;
  background:
    linear-gradient(to bottom, transparent calc(24% - 5px), rgba(255, 250, 232, .9) calc(24% - 1px), rgba(98, 74, 44, .32) calc(24% + 1px), transparent calc(24% + 6px)),
    linear-gradient(to bottom, transparent calc(49% - 5px), rgba(255, 250, 232, .9) calc(49% - 1px), rgba(98, 74, 44, .36) calc(49% + 1px), transparent calc(49% + 7px)),
    linear-gradient(to bottom, transparent calc(74% - 5px), rgba(255, 250, 232, .9) calc(74% - 1px), rgba(98, 74, 44, .3) calc(74% + 1px), transparent calc(74% + 6px)),
    linear-gradient(to right, transparent calc(50% - 4px), rgba(98, 74, 44, .14) 50%, transparent calc(50% + 4px)),
    linear-gradient(to bottom, transparent 90%, rgba(80, 58, 30, .38)); }
.eqp .page { position: relative; padding: 1.05em .85em 1.4em 2.15em; color: var(--ink);
  font-family: '${FONT}', 'Bradley Hand', 'Segoe Print', cursive; line-height: 1.22; letter-spacing: .01em; }
.eqp .cp { display: block; margin: 0 0 .5em; transform-origin: 0 50%; position: relative; }
.eqp .cp.ko { letter-spacing: 0; font-size: 1.05em; }
.eqp .cp > span { -webkit-box-decoration-break: clone; box-decoration-break: clone; background-repeat: no-repeat; background-size: 100% 100%; padding: 0 .1em; }
.eqp .cp.strike > span { background-image: ${svg(`<svg xmlns='http://www.w3.org/2000/svg' width='100' height='20' preserveAspectRatio='none'><path d='M0 12.5 C30 11 60 10.6 100 9.4' fill='none' stroke='${INK}' stroke-width='2.3' stroke-linecap='round' vector-effect='non-scaling-stroke'/></svg>`)}; }
.eqp .cp.ko.strike > span { background-image: ${svg(`<svg xmlns='http://www.w3.org/2000/svg' width='100' height='20' preserveAspectRatio='none'><path d='M0 15 C30 14 60 13.6 100 12.8' fill='none' stroke='${INK}' stroke-width='1.8' stroke-opacity='.8' stroke-linecap='round' vector-effect='non-scaling-stroke'/></svg>`)}; }
.eqp .cp.double > span { background-image: ${svg(`<svg xmlns='http://www.w3.org/2000/svg' width='100' height='20' preserveAspectRatio='none'><path d='M0 10.4 C35 9.6 70 9.8 100 8.6M0 13.6 C40 13.2 66 12.6 100 12.2' fill='none' stroke='${INK}' stroke-width='2.1' stroke-linecap='round' vector-effect='non-scaling-stroke'/></svg>`)}; }
.eqp .cp.scribble > span { background-repeat: repeat-x; background-size: 1.5em 100%;
  background-image: ${svg(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='20' preserveAspectRatio='none'><path d='M0 13 L4 6.5 L8.5 14 L13 6 L17.5 14.5 L22 6.5 L26 13.5 L30 7' fill='none' stroke='${INK}' stroke-width='1.8' stroke-linejoin='round' stroke-opacity='.86' vector-effect='non-scaling-stroke'/></svg>`)}; }
.eqp .w { position: relative; }
.eqp .pl { font-size: 1.12em; }
.eqp .hole { position: absolute; width: 1.05em; height: .9em; translate: -50% -50%; z-index: 2; background: #f6eed6;
  clip-path: polygon(10% 30%, 28% 4%, 52% 14%, 74% 0, 96% 26%, 88% 52%, 100% 76%, 70% 100%, 46% 86%, 22% 100%, 0 70%, 8% 50%); }
.eqp .hole::after { content: ""; position: absolute; inset: 18% 16%; background: rgba(14, 7, 9, .94);
  clip-path: polygon(14% 24%, 40% 6%, 62% 18%, 86% 10%, 94% 46%, 80% 70%, 90% 94%, 56% 84%, 30% 96%, 6% 72%, 16% 50%); }
.eqp .doodle { position: absolute; left: .35em; width: 1.5em; height: 2.4em; color: var(--ink); opacity: .82; }
@keyframes eqpUnfold {
  0% { opacity: 0; transform: translate(-50%, 9vh) rotate(calc(var(--tilt) + 5deg)) scaleY(.16); }
  55% { opacity: 1; transform: translate(-50%, -.6vh) rotate(calc(var(--tilt) - .8deg)) scaleY(1.025); }
  100% { opacity: 1; transform: translate(-50%, 0) rotate(var(--tilt)) scaleY(1); } }
@keyframes eqpCrease { from { opacity: 1.6; filter: contrast(1.6); } to { opacity: .9; filter: none; } }
@keyframes eqpFade { from { opacity: 0; } to { opacity: 1; } }
.eqp.on .strip { opacity: 1; animation: eqpUnfold .62s cubic-bezier(.2, .9, .3, 1.05) both; }
.eqp.on .creases { animation: eqpCrease .9s ease-out both; }
.eqp.still.on .strip { animation: eqpFade .35s ease both; }
.eqp.still.on .creases { animation: none; }
.eqp.out .strip { opacity: 0; transition: opacity .28s, translate .28s; translate: 0 2vh; }
.eqp.still.out .strip { translate: none; }
@media (max-width: 700px) { .eqp .strip { font-size: clamp(13px, 4vw, 19px); max-height: 58vh; } }`;
  document.head.appendChild(css);

  let fontAsked = false;
  function loadFont() {
    if (!fontAsked) {
      fontAsked = true;
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap';
      document.head.appendChild(l);
    }
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.race([
      new Promise(r => setTimeout(r, 120)).then(() => document.fonts.load(`20px "${FONT}"`, 'Ask 혁아 please')).catch(() => null),
      new Promise(r => setTimeout(r, 700))
    ]);
  }

  // A small seeded random (mulberry32 on a hash of the id), so a paper's jitter is the same every time it shows.
  function rng(seed) {
    let h = 1779033703;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353), h = (h << 13) | (h >>> 19);
    return () => { h |= 0; h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const DOODLE = {
    quarter: `<svg class="doodle" viewBox="0 0 30 48" style="top:%T%"><path d="M21 6 C21.5 18 20.6 30 21 38" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="14.5" cy="39" rx="7.4" ry="5.2" transform="rotate(-24 14.5 39)" fill="currentColor"/><path d="M21 6 C26 10 29 14 26 21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    eighths: `<svg class="doodle" viewBox="0 0 30 48" style="top:%T%"><path d="M10 12 L10.6 36 M25 9 L25.4 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 12 L25 8.5 L25 12.5 L10 16 Z" fill="currentColor"/><ellipse cx="5.6" cy="37" rx="5.4" ry="3.9" transform="rotate(-22 5.6 37)" fill="currentColor"/><ellipse cx="20.4" cy="33" rx="5.4" ry="3.9" transform="rotate(-22 20.4 33)" fill="currentColor"/></svg>`
  };
  function paperHtml(id, p) {
    const r = rng(id), j = (a, b) => a + (b - a) * r();
    const copies = (p.lines || []).map(ln => {
      const words = String(ln.t).split(/\s+/).filter(Boolean).map(w => {
        const last = /^(please|제발)\.?$/i.test(w);
        return `<span class="w${last ? ' pl' : ''}" style="top:${j(-0.09, 0.09).toFixed(3)}em;font-size:${j(0.93, 1.08).toFixed(3)}em">${esc(w)}</span>`;
      }).join(' ');
      const holes = (ln.torn || []).map(([x, y]) => `<i class="hole" style="left:${x}%;top:${y}%;rotate:${Math.round(j(-40, 40))}deg"></i>`).join('');
      const st = `transform:rotate(${j(-1.6, 1.4).toFixed(2)}deg);font-size:${j(0.94, 1.07).toFixed(3)}em;margin-left:${j(-0.25, 0.45).toFixed(2)}em;opacity:${j(0.86, 1).toFixed(2)}`;
      return `<p class="cp ${ln.x || ''}${ln.ko ? ' ko' : ''}" style="${st}"${ln.ko ? ' lang="ko"' : ' lang="en"'}><span>${words}</span>${holes}</p>`;
    }).join('');
    const notes = (p.notes || []).map(n => (DOODLE[n.kind] || DOODLE.quarter).replace('%T%', n.at)).join('');
    return `<i class="veil"></i><div class="strip" style="--tilt:${p.tilt || -3}deg${p.ink ? `;--ink:${p.ink}` : ''}">${p.kind === 'staff' ? '<i class="staves"></i>' : ''}<div class="page">${notes}${copies}</div><i class="creases"></i></div>`;
  }

  let cur = null, pending = null, lastLine = 0, prevId = null, closedId = null;
  function close(now) {
    const c = cur; if (!c) return;
    cur = null;
    W.removeEventListener('keydown', c.keys, true);
    c.el.classList.remove('on'); c.el.classList.add('out');
    setTimeout(() => c.el.remove(), now ? 0 : 320);
  }
  W.addEventListener('click', e => {
    if (!cur) return;
    if (!cur.el.isConnected) { close(true); return; }
    const t = e.target;
    if (!t || !t.closest || (!cur.loose && !t.closest('.gs')) || t.closest('.gs-tools, .gs-choices, .gs-log')) return;
    e.preventDefault(); e.stopImmediatePropagation(); closedId = cur.id; close();
  }, true);
  function show(id) {
    const p = DATA()[id];
    if (!p) return null;
    close(true);
    const scene = document.querySelector('.gs');
    const el = document.createElement('div');
    el.className = `eqp${still() ? ' still' : ''}${scene ? '' : ' loose'}`;
    el.dataset.paper = id;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', (p.lines || []).filter(l => !l.ko).slice(0, 1).map(l => `A strip of staff paper, the same line written over and over and crossed out: ${l.t}`)[0] || 'A handwritten note');
    el.innerHTML = paperHtml(id, p);
    if (scene) { const box = scene.querySelector('.gs-box'); if (box) box.before(el); else scene.appendChild(el); }
    else document.body.appendChild(el);
    const c = { el, id, loose: !scene };
    c.keys = e => {
      if (!el.isConnected) { close(true); return; }
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) { closedId = id; close(); } }
    };
    W.addEventListener('keydown', c.keys, true);
    cur = c;
    void el.offsetWidth;
    el.classList.add('on');
    return el;
  }
  function queue(id) {
    const at = lastLine;
    loadFont().then(() => { if (lastLine === at && document.querySelector('.gs')) show(id); });
  }

  // Hear scene lines: wrap FemcGame.effect before ui.js copies it into the scene's bridge.
  const g0 = G();
  if (g0 && typeof g0.effect === 'function' && !g0.effect.__eqxPaper) {
    const orig = g0.effect;
    const wrapped = function (line) {
      const r = orig.apply(this, arguments);
      if (r || !line || (line.n === undefined && line.t === undefined)) return r;     // effect-only lines pass through
      lastLine = performance.now();
      if (pending) { clearTimeout(pending); pending = null; }
      const id = line.paper && DATA()[line.paper] ? line.paper : null;
      if (!id) { close(); closedId = null; }
      else if (cur && cur.id === id && cur.el.isConnected) { /* stays up */ }
      else if (prevId === id && closedId === id) { /* the player closed it; stays closed */ }
      else {
        closedId = null;
        const at = lastLine;
        pending = setTimeout(() => { pending = null; if (lastLine === at) queue(id); }, 140);
      }
      prevId = id;
      return r;
    };
    wrapped.__eqxPaper = true;
    // Keep portraits.js's marker readable on the outer wrapper (its debug state() checks it).
    if (orig.__eqxCut) wrapped.__eqxCut = true;
    g0.effect = wrapped;
  }

  const api = id => { if (!id) { close(); return false; } loadFont().then(() => show(id)); return true; };
  api.state = () => ({ up: cur ? cur.id : null, papers: Object.keys(DATA()), hooked: !!(G() && G().effect && G().effect.__eqxPaper),
    font: !!(document.fonts && document.fonts.check && document.fonts.check(`20px "${FONT}"`, '혁')) });
  W.__eqxPaper = api;
})();
