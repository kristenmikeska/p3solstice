/* Persona 3: Equinox · Stat up (Nov 30 2026; Kat's pick A "Cut-in" of demo 112, mockups/equinox-ideas/stat-up.html, plus her
   note: "I want to have animations for Solar for each stat though, so it looks like she's doing something or making some kind
   of expressions along with it").
   - The small gain: every social stat toast (game/ui.js flushToasts, `.g-toast.k-stat.s-<stat>`, "Charm ▲▲") becomes a slanted
     chip under the HUD: the stat's drawn glyph, its name, the points gained ("+3") and a bar that fills from where the rank's
     progress was to where it is now (full on a rank-up; the big card follows). The points: core.js addStat updates S.stats and
     then calls toast('stat'), which runs every onChange listener with 'toast'; ours compares each stat with the last points it
     saw and queues the gain, and the toast's element (appended by ui.js a moment later) takes the oldest gain for its stat. A
     toast with no gain recorded (a load mid-step) keeps the arrows and shows the bar where it is.
   - The rank-up: ui.js statCard's `.g-statup` box is kept (its click / keys / auto-close / sound are ui.js's own, nothing here
     changes the timing) but its inside is swapped for the cut-in: red and black bands, Solar cutting in from the left doing her
     thing for that stat, little things flying off her, the stat name slamming in with its glyph, a bone "Rank up!" stamp, the
     old rank struck and the new one in red, diamond pips for the band of five (1-5, 6-10, 11-15) and "Rank n / 15", and any
     reward the rank opens (ui.js's `.g-su-perk` lines, moved in). The stat, old and new rank are read from what ui.js wrote
     (aria-label "<Stat> rank up: <rank>", `.g-su-rank s` / `b`), the names from game/data/stats.js.
   - Solar per stat, close up (Kat, Nov 30: "more zoomed in ... doing some sort of action/expressions, so it feels like a smooth
     animation"): cut-in art first. art/statup/index.js (EQX_STATUP, { <stat>: 6 }) lists the stats whose 3 x 2 sheet is cut
     (`art/statup/<stat>-0..5.webp`, one little action and expression: anticipation → action → settle); the frames play once,
     FRAME_MS (105 ms) each, from about half a second in (once she has cut in), holding the last. Until then (or if a frame
     fails to load) her Equinox scene faces (portraits/solar-equinox/, chest up like the demo's close-up), one as she cuts in
     and a second when her move lands (FACES), with a CSS move and things flying off her: Knowledge serious → happy (a
     thoughtful tilt, pages), Courage neutral → serious (a hop, flames), Proficiency serious → happy (a busy jitter, sparks),
     Charm surprised → happy (a sway, stars), Kindness neutral → happy (a swell, hearts). With art the move and bits stay.
   Reduced motion (or html.eqx-still): no moves, no flying things, the last frame (or second face) only, the chip just appears; html.eqx-calm
   (Reduce flashes) drops the shake. Loads on femc-equinox-game.html after game/ui.js and art/statup/index.js; returns at once
   unless FEMC_GAME_CONFIG.id === 'equinox'. No engine file is touched. `?nostatup=1` turns it off.
   Debug: window.__eqxStatUp.gain('charm', 3) shows a chip; .rank('charm', 4) shows the cut-in (no save changes). */
(function () {
  'use strict';
  if (/[?&]nostatup=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, root = document.documentElement;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || root.classList.contains('eqx-still');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const defs = () => (G() && G().D && G().D.stats && G().D.stats.stats) || (W.FEMC_GAME_STATS && W.FEMC_GAME_STATS.stats) || {};

  const css = document.createElement('style');
  css.id = 'eqx-statup-css';
  css.textContent = `
.eqx-gly { width: 1em; height: 1em; display: inline-block; flex: none; }
.eqx-gly * { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
/* the small gain */
.g-toast.k-stat.eqx-sg { display: flex; align-items: center; gap: 10px; padding: 7px 16px 7px 11px; background: #0a0304; border: 2px solid #d7102c; color: #f6efe9;
  box-shadow: 6px 6px 0 rgba(215, 16, 44, .45); transform: skewX(-10deg); animation: eqx-sg-in .4s cubic-bezier(.2, 1.4, .4, 1) both; }
.g-toast.k-stat.eqx-sg > * { transform: skewX(10deg); }
.eqx-sg .eqx-gly { font-size: 26px; color: #ff5a5f; }
.eqx-sg b { font: italic 900 19px/1 "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; letter-spacing: .06em; text-transform: uppercase; }
.eqx-sg em { font: italic 900 19px/1 "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; color: #ff5a5f; white-space: nowrap; }
.eqx-sg .bar { position: relative; width: 74px; height: 7px; flex: none; overflow: hidden; background: #2a0509; }
.eqx-sg .bar i { position: absolute; inset: 0; background: #f6efe9; transform-origin: 0 50%; transition: transform .7s .35s cubic-bezier(.6, 0, .2, 1); }
.eqx-sg .bar.full i { background: #ff5a5f; }
.g-toast.k-stat.eqx-sg.out { transition: opacity .35s ease-in, transform .35s ease-in; opacity: 0; transform: translateY(-14px) skewX(-10deg); }
@keyframes eqx-sg-in { from { opacity: 0; transform: translateX(60px) skewX(-10deg); } }
:root.eqx-still .g-toast.k-stat.eqx-sg { animation: none; } :root.eqx-still .eqx-sg .bar i { transition: none; }
@media (max-width: 640px) { .eqx-sg b, .eqx-sg em { font-size: 16px; } .eqx-sg .eqx-gly { font-size: 22px; } .eqx-sg .bar { width: 52px; } }
/* the rank-up: inside ui.js's .g-statup box */
.g-statup.eqx-su { display: block; background: none; animation: none; --red: #d7102c; --red2: #ff5a5f; --bone: #f6efe9; --ash: #9a7f7c; --ink: #0a0304; --clot: #4a0a12;
  --loud: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; --body: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif;
  --spring: cubic-bezier(.2, 1.4, .4, 1); --swing: cubic-bezier(.6, 0, .2, 1); color: var(--bone); }
.g-statup.eqx-su.out { animation: eqx-su-out .3s ease forwards; }
@keyframes eqx-su-out { to { opacity: 0; } }
.eqx-su .cut { position: absolute; inset: 0; overflow: hidden; }
.eqx-su .dim { position: absolute; inset: 0; background: rgba(10, 3, 4, .72); animation: eqx-su-fade .3s both; }
@keyframes eqx-su-fade { from { opacity: 0; } }
.eqx-su .band { position: absolute; left: -10%; right: -10%; top: 18vh; height: 64vh; background: var(--red); transform: skewY(-8deg); animation: eqx-su-band .4s var(--swing) both; }
.eqx-su .band.k { top: 24vh; height: 52vh; background: var(--ink); animation-delay: .06s; }
@keyframes eqx-su-band { from { transform: skewY(-8deg) translateX(-110%); } }
/* Solar close up (the demo's .face): her scene portrait canvas (899 x 992, chest up), big, bottom left. */
.eqx-su .fig { position: absolute; z-index: 2; left: 1vw; bottom: 0; height: min(88vh, 50.7vw); aspect-ratio: 899 / 992; pointer-events: none;
  filter: drop-shadow(1.2vw 0 0 var(--red)); transform-origin: 50% 100%; animation: eqx-su-figin .5s .15s var(--spring) both; }
.eqx-su .fig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: 50% 100%; }
.eqx-su .fig img + img { opacity: 0; }
.eqx-su .fig.pose img { transition: opacity .18s ease; }
.eqx-su .fig.pose.swap img:first-child { opacity: 0; } .eqx-su .fig.pose.swap img + img { opacity: 1; }
.eqx-su .fig.art img { opacity: 0; } .eqx-su .fig.art img.on { opacity: 1; }
@keyframes eqx-su-figin { from { transform: translateX(-30vw); opacity: 0; } }
.eqx-su .fig.pose.knowledge { animation: eqx-su-figin .5s .15s var(--spring) both, eqx-su-kno 1.4s .7s ease-in-out both; }
@keyframes eqx-su-kno { 30% { rotate: -4deg; translate: 0 -1vh; } 55% { rotate: 2deg; } 80% { rotate: -1deg; } }
.eqx-su .fig.pose.courage { animation: eqx-su-figin .5s .15s var(--spring) both, eqx-su-cou .9s .65s cubic-bezier(.2, 1.6, .4, 1) both; }
@keyframes eqx-su-cou { 35% { translate: 0 -6vh; scale: 1.04; } 60% { translate: 0 0; scale: .98 1.03; } }
.eqx-su .fig.pose.proficiency { animation: eqx-su-figin .5s .15s var(--spring) both, eqx-su-pro 1.2s .7s steps(6) both; }
@keyframes eqx-su-pro { 20%, 60% { translate: .5vw 0; } 40%, 80% { translate: -.5vw 0; } }
.eqx-su .fig.pose.charm { animation: eqx-su-figin .5s .15s var(--spring) both, eqx-su-cha 1.4s .65s cubic-bezier(.3, 1.4, .5, 1) both; }
@keyframes eqx-su-cha { 30% { rotate: 5deg; translate: 1.5vw 0; } 60% { rotate: -2deg; } }
.eqx-su .fig.pose.kindness { animation: eqx-su-figin .5s .15s var(--spring) both, eqx-su-kin 2s .7s ease-in-out both; }
@keyframes eqx-su-kin { 40% { scale: 1.03; translate: 0 -1vh; } }
.eqx-su .pfx { position: absolute; z-index: 3; left: 6vw; top: 14vh; width: 32vw; height: 70vh; pointer-events: none; }
.eqx-su .pfx i { position: absolute; color: var(--red2); opacity: 0; animation: eqx-su-pfx 1.6s ease-out var(--d) both; }
.eqx-su .pfx svg { width: 100%; height: 100%; } .eqx-su .pfx svg * { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
@keyframes eqx-su-pfx { 0% { opacity: 0; transform: translate(0, 2vh) scale(.4) rotate(var(--r)); } 25% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(1.1) rotate(0deg); } }
.eqx-su .txt { position: absolute; z-index: 4; left: 46vw; right: 3vw; top: 27vh; }
.eqx-su .txt p { margin: 0; }
.eqx-su .k { font: italic 800 clamp(13px, 2.4vh, 20px)/1 var(--loud); letter-spacing: .4em; color: var(--red2); text-transform: uppercase; animation: eqx-su-fade .3s .3s both; }
.eqx-su .nm { display: flex; align-items: center; gap: .14em; margin-top: 1vh !important; font: italic 900 clamp(38px, 11vh, 120px)/.9 var(--loud); text-transform: uppercase; letter-spacing: -.01em;
  transform: skewX(-8deg); transform-origin: 0 50%; animation: eqx-su-slam .45s .35s cubic-bezier(.2, 1.5, .4, 1) both; }
.eqx-su .nm .eqx-gly { font-size: .82em; color: var(--red2); }
@keyframes eqx-su-slam { from { opacity: 0; transform: skewX(-8deg) scale(1.8); } }
.eqx-su .up { display: inline-block; margin-top: 1.6vh !important; padding: .6vh 1.6vw; background: var(--bone); color: var(--ink); font: italic 900 clamp(20px, 4.4vh, 42px)/1 var(--loud); letter-spacing: .08em; text-transform: uppercase;
  clip-path: polygon(3% 0, 100% 0, 97% 100%, 0 100%); animation: eqx-su-stamp .35s .75s cubic-bezier(.2, 1.6, .4, 1) both; }
@keyframes eqx-su-stamp { from { opacity: 0; transform: scale(2.4) rotate(-8deg); } }
.eqx-su .rk { margin-top: 2vh !important; font: italic 800 clamp(17px, 3.4vh, 32px)/1.2 var(--loud); letter-spacing: .06em; animation: eqx-su-fade .4s 1.05s both; }
.eqx-su .rk s { color: var(--ash); text-decoration-color: var(--red); } .eqx-su .rk span { color: var(--red); margin: 0 .3em; } .eqx-su .rk b { color: var(--red2); font-size: 1.3em; }
.eqx-su .pips { display: flex; align-items: center; gap: .7vw; margin-top: 1.8vh !important; animation: eqx-su-fade .3s 1.2s both; }
.eqx-su .pips i { width: clamp(12px, 2.6vh, 24px); height: clamp(12px, 2.6vh, 24px); margin-right: .4vw; transform: rotate(45deg); border: 3px solid var(--clot); }
.eqx-su .pips i.on { background: var(--bone); border-color: var(--bone); }
.eqx-su .pips i.new { background: var(--red); border-color: var(--red2); animation: eqx-su-pip .5s 1.5s var(--spring) both; }
@keyframes eqx-su-pip { from { transform: rotate(45deg) scale(0); } }
.eqx-su .pips small { margin-left: 1vw; font: italic 800 clamp(12px, 2vh, 18px)/1 var(--loud); letter-spacing: .2em; color: var(--ash); text-transform: uppercase; }
.eqx-su .perk { margin-top: 1.4vh !important; font: 600 clamp(13px, 2.2vh, 19px)/1.3 var(--body); color: var(--bone); animation: eqx-su-fade .4s 1.6s both; }
.eqx-su .perk::before { content: ""; display: inline-block; width: .5em; height: .5em; margin-right: .6em; transform: rotate(45deg); background: var(--red2); vertical-align: .1em; }
.eqx-su .hint { position: absolute; z-index: 5; right: 2vw; bottom: 2.4vh; margin: 0; font: 600 12px/1 var(--body); letter-spacing: .3em; color: var(--ash); text-transform: uppercase; animation: eqx-su-fade .4s 1.2s both; }
.eqx-su.still *, .eqx-su.still { animation: none !important; }
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .eqx-su .fig { height: min(58vh, 104vw); left: -6vw; opacity: .5; }
  .eqx-su .pfx { width: 60vw; }
  .eqx-su .txt { left: 6vw; right: 5vw; top: 20vh; }
  .eqx-su .nm { font-size: clamp(30px, min(8vh, 12.5vw), 70px); }
  .eqx-su .dim { background: rgba(10, 3, 4, .86); }
}`;
  document.head.appendChild(css);

  /* The demo's glyphs: book, flame, wrench, lips, open hand. */
  const GLY = {
    knowledge: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',
    courage: '<path d="M12 22c-4 0-7-3-7-7 0-4 3-6 4-10 1 2 2 3 3 3 0-2 1-4 3-6 1 4 4 7 4 12 0 5-3 8-7 8z"/><path d="M12 22c-2 0-3-2-3-4s2-3 3-5c1 2 3 3 3 5s-1 4-3 4z"/>',
    proficiency: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 1-2-2z"/><circle cx="17" cy="7" r="1"/>',
    charm: '<path d="M2 12c3-4 6-5 10-3 4-2 7-1 10 3-3 3-6 5-10 5s-7-2-10-5z"/><path d="M2 12c4 1 7 1 10 0 3 1 6 1 10 0"/>',
    kindness: '<path d="M7 13V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V5a1.5 1.5 0 0 1 3 0v8l1-2a1.5 1.5 0 0 1 2.6 1.5L16 19a5 5 0 0 1-4 2h-1a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1-1.5z"/>'
  };
  const gly = id => `<svg class="eqx-gly" viewBox="0 0 24 24" aria-hidden="true">${GLY[id] || '<circle cx="12" cy="12" r="8"/>'}</svg>`;
  // What flies off her: pages, flames, sparks, stars, hearts.
  const PFX = {
    knowledge: '<path d="M4 6h7v13H4zM13 6h7v13h-7z"/>', courage: GLY.courage,
    proficiency: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    charm: '<path d="M12 3l2.2 6.8H21l-5.5 4 2.1 6.7L12 16.4l-5.6 4.1 2.1-6.7L3 9.8h6.8z"/>',
    kindness: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'
  };
  // Stand-in expressions (Kat, Nov 30: zoomed in like the demo's close-up, not the menu poses): her Equinox scene faces, the
  // first as she cuts in, the second when the move lands.
  const FACES = { knowledge: ['serious', 'happy'], courage: ['neutral', 'serious'], proficiency: ['serious', 'happy'], charm: ['surprised', 'happy'], kindness: ['neutral', 'happy'] };
  const POSE = FACES;
  const base = () => (G() && G().base) || '';
  const faceUrl = f => `${base()}assets/femc/portraits/solar-equinox/${f}.webp?v=${W.FEMC_PORTRAIT_V || 1}`;
  const poseUrls = id => (FACES[id] || ['neutral', 'happy']).map(faceUrl);
  const poseHtml = id => `<div class="fig pose ${id}${still() ? ' swap' : ''}" aria-hidden="true">${poseUrls(id).map(u => `<img alt="" src="${u}">`).join('')}</div>`;
  const artCount = id => { const v = (W.EQX_STATUP || {})[id]; return typeof v === 'number' ? v : (v && v.frames) || 0; };
  const frameUrl = (id, i) => `${base()}assets/femc/equinox/art/statup/${id}-${i}.webp`;

  /* Points per rank (the engine's statRank / statProgress, for any points value). */
  function rankOf(id, pts) { const at = (defs()[id] || {}).at || [0]; let r = 1; at.forEach((v, i) => { if (pts >= v) r = i + 1; }); return r; }
  function progOf(id, pts) { const at = (defs()[id] || {}).at || [0], r = rankOf(id, pts); if (r >= at.length) return 1; return Math.max(0, Math.min(1, (pts - at[r - 1]) / (at[r] - at[r - 1]))); }

  /* ── The small gain ── */
  // core.js doesn't export statPts; S.stats holds the points (ids are already the new ones by the time a toast fires).
  const pts = id => { const g = G(); return g && g.S && g.S.stats ? +g.S.stats[id] || 0 : 0; };
  let snapS = null, snap = {};
  const gains = {};
  function snapshot() { const g = G(); snap = {}; Object.keys(defs()).forEach(id => { snap[id] = pts(id); }); }
  function onChange(kind) {
    const g = G(); if (!g || !g.S || !g.S.stats) return;
    if (g.S !== snapS) { snapS = g.S; snapshot(); return; }
    Object.keys(defs()).forEach(id => {
      const cur = pts(id), was = snap[id] == null ? cur : snap[id];
      if (cur === was) return;
      snap[id] = cur;
      if (kind === 'toast' && cur > was) (gains[id] = gains[id] || []).push({ n: cur - was, from: was, to: cur, at: Date.now() });
    });
  }
  function hook() {
    const g = G(); if (!g || !g.onChange) return setTimeout(hook, 200);
    if (g.S && g.S.stats) { snapS = g.S; snapshot(); }
    g.onChange(onChange);
  }
  hook();
  function chip(el, id, gain) {
    const d = defs()[id]; if (!d || el.dataset.eqxSg) return;
    el.dataset.eqxSg = '1';
    const cur = gain ? gain.to : pts(id);
    const up = gain && rankOf(id, gain.to) > rankOf(id, gain.from);
    const p0 = gain ? progOf(id, gain.from) : progOf(id, cur), p1 = up ? 1 : progOf(id, cur);
    const plus = gain ? `+${gain.n}` : (String(el.textContent || '').match(/▲+/) || [''])[0];
    el.classList.add('eqx-sg');
    el.style.removeProperty('--c');
    el.setAttribute('aria-label', `${d.name} ${plus}`);
    el.innerHTML = `${gly(id)}<b>${esc(d.name)}</b><em>${esc(plus)}</em><span class="bar${up ? ' full' : ''}" aria-hidden="true"><i style="transform:scaleX(${p0.toFixed(3)})"></i></span>`;
    const bar = el.querySelector('.bar i');
    if (still()) bar.style.transform = `scaleX(${p1.toFixed(3)})`;
    else setTimeout(() => { bar.style.transform = `scaleX(${p1.toFixed(3)})`; }, 40); // after the first paint, so it transitions
  }
  function takeGain(id) {
    const q = gains[id] || [], now = Date.now();
    while (q.length && now - q[0].at > 6000) q.shift();
    return q.shift() || null;
  }
  function seeToast(el) {
    if (!el.classList || !el.classList.contains('g-toast') || !el.classList.contains('k-stat')) return;
    const m = /(?:^|\s)s-([a-z]+)/.exec(el.className), id = m && m[1];
    if (id && defs()[id]) chip(el, id, takeGain(id));
  }

  /* ── The rank-up cut-in ── */
  function pfx(id) {
    let h = '';
    for (let i = 0; i < 7; i++) {
      const s = 3 + Math.random() * 3;
      h += `<i style="left:${(20 + Math.random() * 60).toFixed(1)}%;top:${(25 + Math.random() * 40).toFixed(1)}%;width:${s.toFixed(1)}vh;height:${s.toFixed(1)}vh;--d:${(0.6 + i * 0.12).toFixed(2)}s;--r:${(Math.random() * 80 - 40).toFixed(0)}deg;--x:${(Math.random() * 14 - 7).toFixed(1)}vw;--y:${(-12 - Math.random() * 14).toFixed(1)}vh"><svg viewBox="0 0 24 24">${PFX[id] || PFX.charm}</svg></i>`;
    }
    return `<div class="pfx" aria-hidden="true">${h}</div>`;
  }
  const range = n => Array.from({ length: n }, (_, i) => i);
  // Ranks 6-15 use the stat's second sheet when it's cut (`<stat>-hi` in EQX_STATUP, frames art/statup/<stat>-hi-0..5.webp;
  // Kat, Nov 30: a bigger moment for the higher ranks), else the first sheet, else the faces.
  function figHtml(id, to) {
    const key = to >= 6 && artCount(`${id}-hi`) >= 2 ? `${id}-hi` : id, n = artCount(key), last = n - 1;
    if (n >= 2) return `<div class="fig art ${id}" aria-hidden="true">${range(n).map(i => `<img class="${i === (still() ? last : 0) ? 'on' : ''}" alt="" src="${frameUrl(key, i)}">`).join('')}</div>`;
    return poseHtml(id);
  }
  // Kat's frames (anticipation → action → settle): played once at FRAME_MS each once she has cut in, holding the last; any
  // frame missing → the stand-in faces. The stand-in swaps its two faces when the move lands.
  const FRAME_MS = 105, FRAMES_AT = 520, SWAP_AT = 900;
  function playFrames(box, id) {
    const pose = box.querySelector('.fig.pose');
    if (pose) { if (!still()) setTimeout(() => pose.classList.add('swap'), SWAP_AT); return; }
    const fig = box.querySelector('.fig.art'); if (!fig) return;
    const ims = [...fig.querySelectorAll('img')];
    let failed = false;
    ims.forEach(im => im.addEventListener('error', () => {
      if (failed) return; failed = true;
      fig.outerHTML = poseHtml(id);
      const p = box.querySelector('.fig.pose'); if (p && !still()) setTimeout(() => p.classList.add('swap'), 200);
    }));
    if (still()) return;
    ims.forEach((im, k) => { if (k) setTimeout(() => { if (failed || !fig.isConnected) return; ims.forEach((x, m) => x.classList.toggle('on', m === k)); }, FRAMES_AT + k * FRAME_MS); });
  }
  function cutIn(el, info) {
    const d = defs()[info.id]; if (!d) return false;
    const max = d.ranks.length, to = Math.max(1, Math.min(max, info.to)), from = Math.max(1, Math.min(to, info.from || to - 1));
    const b0 = Math.floor((to - 1) / 5) * 5, band = Math.min(5, max - b0);
    let pips = '';
    for (let j = 0; j < band; j++) { const k = b0 + j; pips += `<i class="${k < to ? (k >= from ? 'new' : 'on') : ''}"></i>`; }
    const calm = still();
    el.classList.add('eqx-su'); if (calm) el.classList.add('still');
    el.style.removeProperty('--c');
    el.innerHTML = `<div class="cut"><i class="dim"></i><i class="band"></i><i class="band k"></i>${figHtml(info.id, to)}${calm ? '' : pfx(info.id)}
      <div class="txt"><p class="k">Social stat</p><p class="nm">${gly(info.id)}<span>${esc(d.name)}</span></p><p class="up">Rank up!</p>
        <p class="rk"><s>${esc(d.ranks[from - 1] || '')}</s><span aria-hidden="true">▸</span><b>${esc(d.ranks[to - 1] || '')}</b></p>
        <p class="pips" aria-label="Rank ${to} of ${max}">${pips}<small>Rank ${to} / ${max}</small></p>${(info.perks || []).map(t => `<p class="perk">${esc(t)}</p>`).join('')}</div>
      ${info.hint ? `<p class="hint">${esc(info.hint)}</p>` : ''}</div>`;
    playFrames(el, info.id);
    // The demo's little shake as the name lands (not with Reduce flashes).
    const cut = el.querySelector('.cut');
    if (!calm && !root.classList.contains('eqx-calm') && cut.animate) setTimeout(() => { if (cut.isConnected) cut.animate([{ transform: 'translate(.5vw,0)' }, { transform: 'translate(-.5vw,.3vh)' }, { transform: 'none' }], { duration: 240 }); }, 380);
    return true;
  }
  function seeCard(el) {
    if (!el.classList || !el.classList.contains('g-statup') || el.dataset.eqxSu) return;
    el.dataset.eqxSu = '1';
    const D = defs(), label = el.getAttribute('aria-label') || '';
    const name = label.replace(/ rank up:.*$/, '');
    const id = Object.keys(D).find(k => D[k].name === name);
    if (!id) return;
    const ranks = D[id].ranks, tx = s => { const n = el.querySelector(s); return n ? n.textContent.trim() : ''; };
    let to = ranks.indexOf(tx('.g-su-rank b')) + 1, from = ranks.indexOf(tx('.g-su-rank s')) + 1;
    if (!to) to = G() && G().statRank ? G().statRank(id) : 1;
    if (!from || from >= to) from = Math.max(1, to - 1);
    const perks = [...el.querySelectorAll('.g-su-perk')].map(p => p.textContent.replace(/^\s*✦\s*/, '').trim()).filter(Boolean);
    cutIn(el, { id, to, from, perks, hint: tx('.g-su-hint') });
  }

  function watch() {
    if (!document.body) return setTimeout(watch, 100);
    new MutationObserver(list => {
      list.forEach(m => m.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.classList.contains('g-statup')) seeCard(n);
        else if (n.classList.contains('g-toast')) seeToast(n);
      }));
    }).observe(document.body, { childList: true, subtree: true });
    // Warm the stand-in poses (and any cut frames) so the first card doesn't pop in empty.
    setTimeout(() => Object.keys(POSE).forEach(id => {
      const n = artCount(id), urls = n >= 2 ? range(n).map(i => frameUrl(id, i)) : poseUrls(id);
      urls.forEach(u => { const im = new Image(); im.src = u; });
    }), 4000);
  }
  watch();

  W.__eqxStatUp = {
    gain(id = 'charm', n = 2) {
      const box = document.querySelector('.g-toasts'); if (!box || !defs()[id]) return;
      const cur = pts(id);
      const el = document.createElement('div'); el.className = `g-toast k-stat s-${id}`; el.dataset.eqxSg = '';
      chip(el, id, { n, from: Math.max(0, cur - n), to: cur });
      box.appendChild(el);
      setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3200);
    },
    rank(id = 'charm', to = 2) {
      const el = document.createElement('div'); el.className = 'g-statup'; el.dataset.eqxSu = '1';
      el.setAttribute('role', 'alertdialog');
      if (!cutIn(el, { id, to, from: to - 1, hint: 'Click to continue' })) return;
      document.body.appendChild(el);
      const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 320); };
      el.addEventListener('click', close); setTimeout(close, 4800);
    },
    pending: () => JSON.parse(JSON.stringify(gains))
  };
})();
