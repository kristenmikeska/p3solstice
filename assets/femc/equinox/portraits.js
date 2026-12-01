/* Persona 3: Equinox · Portrait moves (Nov 30 2026; Kat's verdict on demo 119, mockups/equinox-ideas/portrait-moves.html:
   "the subtle breathing … toned down even more … VERY slight but adds that bit of realism", and the cut-ins "a bar across the
   entire screen, the way it is in Persona 3 Reload … only during rare specific moments, like when they are SUPER surprised,
   embarrassed, mad").
   1. Breathing. The scene's two portraits (scene.js `.gs-portrait`, the speaker, and `.gs-solar`) breathe: a 5.2 s loop of
      the CSS `scale` property, about +0.5% tall and +0.2% wide at the top of the breath. scene.js place() and the scene CSS
      already own `transform` (phones, the swap) and `translate` (the drop, Solar's slide); on wide screens `scale` holds the
      mirroring (`var(--flip)`), so the keyframes carry that sign through `--eqb-f`. Equinox's own little moves (ui.js shiver,
      notes.js bump) win while they play (`:not(.eqx-shiver):not(.eqn-bump)`). Each animation is pinned to the page clock
      (Web Animations `startTime`) with an offset per character (from the portrait folder), and Solar always half a breath
      apart from the speaker, so the two faces never breathe together. Off under reduced motion, `html.eqx-still` (reduced
      motion or Performance, equinox/ui.js) and `html.g-perf`.
   2. Cut-ins. A scene line `{ s, f, t, cutin: 'surprised' | 'flustered' | 'angry' }` throws a full-width slanted bar across
      the screen (red and black, the speaker's eyes and face close up inside), holds ~1.4 s and slides out. Kat, Nov 30: "do C
      but put the bar behind their faces": the bar is a layer inside the scene (`.gs`, z 1) above the backdrop / CG / tint and
      under the portraits (z 2), place tag and text box; the close-up sits in the half of the bar away from the speaker (Solar
      stands right, so hers is on the left; everyone else's on the right), and the speaker's portrait pops (`.eqc-pop`, a
      quick scale bump that briefly takes the breath's place; none when still). Picture: Kat's
      strip `art/cutins/<who>-<mood>.webp` when `EQX_CUTINS` (art/cutins/index.js) lists it, else the speaker's own scene
      portrait for the line's face (or the mood's), cropped to the eyes. Rare by design: only lines that carry the key (data,
      EQUINOX-TECH "Portrait moves"). How it hears the line without touching the shared scene.js: scene.js calls G.effect(line)
      on every live line before it shows it, through ui.js's bridge, which copies FemcGame.effect when ui.js loads; so this file
      loads after core.js and BEFORE game/ui.js and wraps FemcGame.effect (a cut-in line carries no effect, so the result is
      unchanged). Replays never call effect, so a Theater replay has no cut-ins. Skipping: a cut-in waits 140 ms and is dropped
      if another line comes first. A click on the scene (not its Log / Auto / Skip buttons), Enter, Space or Escape while it's
      up only closes it (both caught on window in the capture phase, before scene.js), so the dialogue never advances twice;
      the line types on meanwhile.
      Still (`eqx-still`): it fades in and out instead of slamming; Reduce flashes (`eqx-calm`): no white flash, no shake.
   Loads on femc-equinox-game.html after game/scene.js, before game/ui.js; returns at once unless FEMC_GAME_CONFIG.id ===
   'equinox'. `?noportraits=1` turns both off. Debug: window.__eqxPortraits.cutin(who, mood[, face]) plays one now;
   .state() says what's on; .breathing() lists the running breath animations. */
(function () {
  'use strict';
  if (/[?&]noportraits=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, root = document.documentElement, G = () => W.FemcGame;
  const reduced = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => reduced.matches || root.classList.contains('eqx-still') || root.classList.contains('g-perf');
  const calm = () => root.classList.contains('eqx-calm');
  const P = 5200, BREATH = 'eqxBreath', WIDE = '(min-width: 701px) and (min-aspect-ratio: 13/10)';

  const css = document.createElement('style');
  css.id = 'eqx-portraits-css';
  css.textContent = `
/* 1. breathing */
.gs-portrait, .gs-solar { --eqb-f: 1; }
@media ${WIDE} { .gs-portrait { --eqb-f: var(--flip, 1); } .gs-solar { --eqb-f: calc(-1 * var(--flip, 1)); } }
@keyframes ${BREATH} { 0%, 100% { scale: var(--eqb-f) 1; } 50% { scale: calc(var(--eqb-f) * 1.002) 1.005; } }
@keyframes eqcPopP { 0%, 100% { scale: var(--eqb-f) 1; } 35% { scale: calc(var(--eqb-f) * 1.045) 1.045; } }
@media (prefers-reduced-motion: no-preference) {
  :root:not(.eqx-still):not(.g-perf) :is(.gs-portrait, .gs-solar).eqc-pop { animation: eqcPopP .42s cubic-bezier(.2, 1.5, .4, 1); }
  :root:not(.eqx-still):not(.g-perf) :is(.gs-portrait, .gs-solar):not(.eqx-shiver):not(.eqn-bump):not(.eqc-pop) { animation: ${BREATH} ${P}ms ease-in-out infinite; }
}
/* 2. the cut-in bar, behind the faces (Kat, Nov 30: "do C but put the bar behind their faces") */
.eqc { position: absolute; inset: 0; z-index: 1; overflow: hidden; pointer-events: none;
  --red: #d7102c; --red2: #ff3346; --crim: #8f0b1f; --clot: #3a070e; --ink: #0a0304; --bone: #f6efe9;
  --bh: clamp(150px, 31vh, 340px); --tilt: -6deg; }
.eqc .veil { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 50%, rgba(10, 3, 4, .25), rgba(10, 3, 4, .7)); opacity: 0; transition: opacity .2s; }
.eqc.on .veil { opacity: 1; }
.eqc.out .veil { opacity: 0; transition-duration: .3s; }
.eqc .band { position: absolute; left: -20vw; width: 140vw; top: 50%; transform: translateY(-50%) rotate(var(--tilt)); }
.eqc .bar { height: var(--bh); background: var(--ink); overflow: hidden; position: relative;
  box-shadow: 0 calc(var(--bh) * -.035) 0 var(--red), 0 calc(var(--bh) * .035) 0 var(--red), 0 0 6vh rgba(215, 16, 44, .45); }
.eqc .e1, .eqc .e2 { position: absolute; left: 0; right: 0; height: calc(var(--bh) * .07); background: var(--crim); }
.eqc .e1 { top: calc(var(--bh) * -.24); right: 32%; } .eqc .e2 { bottom: calc(var(--bh) * -.24); left: 38%; background: var(--red); }
.eqc .pic { position: absolute; width: 50vw; top: -6vw; bottom: -6vw; transform: rotate(calc(-1 * var(--tilt))); overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); }
.eqc.side-r .pic { left: calc(20vw + 48vw); } .eqc.side-l .pic { left: calc(20vw + 2vw); }
.eqc .pic img { position: absolute; display: block; max-width: none; transition: translate 1.9s cubic-bezier(.2, .6, .4, 1); translate: 2.5vw 0; }
.eqc.on .pic img { translate: -1vw 0; }
.eqc .pic img.art { left: 0; top: 50%; width: 100%; height: calc(var(--bh) * 1.06); margin: calc(var(--bh) * -.53) 0 0 0; object-fit: cover; object-position: 50% 42%; }
.eqc .bar::before { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background: linear-gradient(90deg, rgba(58, 7, 14, .55), transparent 30% 70%, rgba(58, 7, 14, .55)),
    repeating-linear-gradient(-62deg, transparent 0 1.4vh, rgba(215, 16, 44, .16) 1.4vh 1.7vh); }
.eqc .bar::after { content: ""; position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: 0; background: var(--bone); mix-blend-mode: screen; }
.eqc .lines { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.eqc .lines i { position: absolute; height: .45vh; background: var(--red2); opacity: .8; }
.eqc[data-mood=surprised] .lines i { background: var(--bone); opacity: .55; }
.eqc[data-mood=flustered] .bar::before { background: linear-gradient(90deg, rgba(143, 11, 31, .5), transparent 30% 70%, rgba(143, 11, 31, .5)),
  repeating-linear-gradient(62deg, transparent 0 1vh, rgba(255, 51, 70, .2) 1vh 1.25vh); }
.eqc[data-mood=angry] .bar { box-shadow: 0 calc(var(--bh) * -.05) 0 var(--red2), 0 calc(var(--bh) * .05) 0 var(--red2), 0 0 9vh rgba(215, 16, 44, .7); }
.eqc[data-mood=angry] .pic img { filter: contrast(1.08) saturate(1.1); }
/* in: the band slams across from the right; out: it carries on off to the left */
.eqc.on .band { animation: eqcIn .3s cubic-bezier(.15, 1, .3, 1) both; }
.eqc.on .e1 { animation: eqcIn .34s .05s cubic-bezier(.15, 1, .3, 1) both; }
.eqc.on .e2 { animation: eqcIn .34s .09s cubic-bezier(.15, 1, .3, 1) both; }
.eqc.on .lines i { animation: eqcLine .5s cubic-bezier(.2, 1, .3, 1) var(--d) both; }
.eqc.on:not(.calm) .bar::after { animation: eqcFlash .28s ease-out .06s; }
.eqc.on:not(.calm)[data-mood=angry] .bar { animation: eqcShake .36s steps(6) .3s; }
.eqc.on:not(.calm)[data-mood=surprised] .pic { animation: eqcPop .4s cubic-bezier(.2, 1.6, .4, 1) .2s; }
.eqc.out .band, .eqc.out .e1, .eqc.out .e2 { animation: eqcOut .3s cubic-bezier(.6, 0, .9, .4) both; }
@keyframes eqcIn { from { clip-path: inset(0 0 0 100%); translate: 30vw 0; } to { clip-path: inset(0 0 0 0); translate: 0 0; } }
@keyframes eqcOut { from { clip-path: inset(0 0 0 0); translate: 0 0; } to { clip-path: inset(0 100% 0 0); translate: -30vw 0; } }
@keyframes eqcLine { from { translate: 60vw 0; opacity: 0; } 40% { opacity: .9; } to { translate: 0 0; } }
@keyframes eqcFlash { 0% { opacity: .75; } 100% { opacity: 0; } }
@keyframes eqcShake { 0%, 100% { translate: 0 0; } 20% { translate: -.6vw .3vh; } 40% { translate: .5vw -.3vh; } 60% { translate: -.3vw .2vh; } 80% { translate: .2vw 0; } }
@keyframes eqcPop { 40% { scale: 1.04; } }
/* still: a plain fade, nothing slides */
.eqc.still.on .band, .eqc.still.on .e1, .eqc.still.on .e2 { animation: eqcFade .25s ease both; }
.eqc.still.out .band, .eqc.still.out .e1, .eqc.still.out .e2 { animation: eqcFade .25s ease reverse both; }
.eqc.still .pic img, .eqc.still.on .pic img { transition: none; translate: none; }
.eqc.still .lines { display: none; }
@keyframes eqcFade { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 700px), (max-aspect-ratio: 13/10) { .eqc { --bh: clamp(120px, 24vh, 260px); --tilt: -8deg; } .eqc .pic { width: 58vw; } .eqc.side-r .pic { left: calc(20vw + 42vw); } }`;
  document.head.appendChild(css);

  // ── 1. Breathing ──
  const folderOf = src => (/portraits\/([^/]+)\//.exec(src || '') || [])[1] || '';
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  // Speakers sit within ±15% of a breath of the clock; Solar sits half a breath away, so she's never in step with them.
  const offset = img => img.classList.contains('gs-solar') ? 0.5 : ((hash(folderOf(img.currentSrc || img.src)) % 31) - 15) / 100;
  function anchor(img) {
    if (!img || !img.getAnimations) return;
    for (const a of img.getAnimations()) if (a.animationName === BREATH) { try { a.startTime = -offset(img) * P; } catch (e) {} }
  }
  const isFace = t => t && t.classList && (t.classList.contains('gs-portrait') || t.classList.contains('gs-solar'));
  document.addEventListener('animationstart', e => { if (e.animationName === BREATH && isFace(e.target)) anchor(e.target); }, true);
  document.addEventListener('load', e => { if (isFace(e.target)) anchor(e.target); }, true);

  // ── 2. Cut-ins ──
  const MOODS = { surprised: ['surprised', 'slight-surprise'], flustered: ['flustered', 'blushing'], angry: ['angry', 'serious'] };
  const ART = () => W.EQX_CUTINS || {};
  let cur = null, pending = null, lastLine = 0;

  // The top of a portrait's head (first row with real alpha near the face centre), measured once per picture.
  const TOPS = {};
  function headTop(p, cx) {
    const src = p.currentSrc || p.src;
    if (src in TOPS) return TOPS[src];
    TOPS[src] = 0.03;
    try {
      const w = 120, h = Math.round(w * p.naturalHeight / p.naturalWidth), c = document.createElement('canvas');
      c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(p, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, c0 = Math.max(0, Math.round(w * (cx - 0.15))), c1 = Math.min(w, Math.round(w * (cx + 0.15)));
      for (let y = 0; y < h; y++) { let hit = false; for (let i = c0; i < c1; i++) if (d[(y * w + i) * 4 + 3] > 128) { hit = true; break; } if (hit) { TOPS[src] = y / h; break; } }
    } catch (e) {}
    return TOPS[src];
  }
  // Stand-in crop: the eye line (about a third of the picture below the top of the head on Equinox's bust portraits) on the
  // bar's middle, the face centre (place.js) on the screen's middle, the picture big enough that ~30% of it fills the bar.
  function fitFace(img, pic, bar) {
    const ph = pic.offsetHeight, pw = pic.offsetWidth, bh = bar.offsetHeight;
    if (!img.naturalHeight || !ph) return;
    const folder = folderOf(img.src), cx = ((W.FEMC_PORTRAIT_PLACE || {})[folder] || [0.5])[0];
    const H = bh / 0.3, Wd = H * img.naturalWidth / img.naturalHeight, eye = headTop(img, cx) + 0.33;
    Object.assign(img.style, { height: `${H}px`, width: `${Wd}px`, left: `${pw / 2 - cx * Wd}px`, top: `${ph / 2 - eye * H}px` });
  }
  function faceSrc(who, mood, face) {
    const g = G(); if (!g || !g.portrait) return null;
    for (const f of [face, ...(MOODS[mood] || [])].filter(Boolean)) { const s = g.portrait(who, f); if (s) return s; }
    return g.portrait(who, 'neutral');
  }
  function close(now) {
    const c = cur; if (!c) return;
    cur = null; clearTimeout(c.t);
    W.removeEventListener('keydown', c.keys, true);
    c.el.classList.remove('on'); c.el.classList.add('out');
    setTimeout(() => c.el.remove(), now ? 0 : 320);
  }
  // While a bar is up, a click anywhere on the scene (not its tools) only closes it: the bar sits behind the faces and the
  // text box now, so the click is caught on window before the scene's own listener sees it.
  W.addEventListener('click', e => {
    if (!cur || !cur.el.isConnected) return;
    const t = e.target; if (!t || !t.closest || !t.closest('.gs') || t.closest('.gs-tools, .gs-choices, .gs-log')) return;
    e.preventDefault(); e.stopImmediatePropagation(); close();
  }, true);
  function cutin(who, mood, face) {
    if (!who) return null;
    const scene = document.querySelector('.gs');
    if (!scene) return null;
    mood = MOODS[mood] ? mood : 'surprised';
    close(true);
    const el = document.createElement('div');
    el.className = `eqc side-${who === 'solar' ? 'l' : 'r'}${still() ? ' still' : ''}${calm() ? ' calm' : ''}`;
    el.dataset.mood = mood; el.dataset.who = who;
    el.setAttribute('aria-hidden', 'true');
    const lines = Array.from({ length: 5 }, (_, i) => `<i style="top:${12 + i * 18 + (i % 2) * 5}%;left:${(i * 37) % 80}%;width:${18 + (i * 13) % 22}%;--d:${0.04 + i * 0.03}s"></i>`).join('');
    el.innerHTML = `<i class="veil"></i><div class="band"><i class="e1"></i><div class="bar"><div class="pic"><img alt=""></div><div class="lines">${lines}</div></div><i class="e2"></i></div>`;
    const img = el.querySelector('img'), pic = el.querySelector('.pic'), bar = el.querySelector('.bar');
    const key = `${who}-${mood}`, art = ART()[key];
    const g = G(), base = (g && g.base) || '';
    if (art) { img.className = 'art'; img.src = `${base}assets/femc/equinox/art/cutins/${key}.webp?v=${art}`; }
    else {
      const src = faceSrc(who, mood, face);
      if (!src) return null;
      img.addEventListener('load', () => fitFace(img, pic, bar));
      img.src = src;
    }
    // A missing strip (listed but not on disk) falls back to the face.
    img.addEventListener('error', () => { if (img.className === 'art') { img.className = ''; const s = faceSrc(who, mood, face); if (s) { img.addEventListener('load', () => fitFace(img, pic, bar)); img.src = s; } } }, { once: true });
    // Behind the faces: right after the backdrop layers (bg, CG, tint), before the portraits.
    const tint = scene.querySelector('.gs-tint');
    if (tint) tint.after(el); else scene.prepend(el);
    const c = { el, who, mood, t: 0 };
    c.keys = e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) close(); }
    };
    W.addEventListener('keydown', c.keys, true);
    cur = c;
    void el.offsetWidth;
    el.classList.add('on');
    c.t = setTimeout(() => close(), still() ? 1500 : 1700);
    // The speaker pops a little as the bar lands (CSS keeps it off under reduced motion / eqx-still / Performance).
    if (!still()) setTimeout(() => {
      const p = scene.querySelector(who === 'solar' ? '.gs-solar' : '.gs-portrait');
      if (!p || p.hidden) return;
      p.classList.remove('eqc-pop'); void p.offsetWidth; p.classList.add('eqc-pop');
      setTimeout(() => p.classList.remove('eqc-pop'), 460);
    }, 200);
    return el;
  }

  // Hear scene lines: wrap FemcGame.effect before ui.js copies it into the scene's bridge.
  const g0 = G();
  if (g0 && typeof g0.effect === 'function' && !g0.effect.__eqxCut) {
    const orig = g0.effect;
    const wrapped = function (line) {
      const r = orig.apply(this, arguments);
      lastLine = performance.now();
      if (pending) { clearTimeout(pending); pending = null; }
      if (!r && line && line.cutin && line.t !== undefined && line.s && line.s !== 'narration') {
        const at = lastLine;
        pending = setTimeout(() => { pending = null; if (lastLine === at) cutin(line.s, line.cutin, line.f); }, 140);
      }
      return r;
    };
    wrapped.__eqxCut = true;
    g0.effect = wrapped;
  }

  W.__eqxPortraits = {
    cutin: (who, mood, face) => !!cutin(who, mood, face),
    close: () => close(),
    state: () => ({ breathing: !still(), cutin: cur ? { who: cur.who, mood: cur.mood } : null, art: Object.keys(ART()), hooked: !!(G() && G().effect && G().effect.__eqxCut) }),
    breathing: () => [...document.querySelectorAll('.gs-portrait, .gs-solar')].map(p => ({ cls: p.className, src: folderOf(p.src),
      anim: (p.getAnimations ? p.getAnimations() : []).filter(a => a.animationName === BREATH).map(a => ({ start: a.startTime, t: a.currentTime })) }))
  };
})();
