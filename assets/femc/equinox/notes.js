/* Persona 3: Equinox · Bond notes (Nov 30 2026; Kat's pick A "Reload" of demo 110, mockups/equinox-ideas/bond-notes.html, and
   "it should slide in every time").
   When a scene gives ♪ (scene.js notes(): a `.gs-notes` box with data-n / data-link / data-total), the plain glyphs are hidden
   and the notes sprout out of the top of the speaker's head instead, one by one, each with a ring and a few sparkles, bob up,
   sway and float away; the speaker bounces a little; "+n ♪" flies up beside the head; the link's plate slides in top left
   (numeral, name, arcana, rank) and its meter fills pip by pip (banked ♪ + this scene's so far, against core.js need()). A rank
   that fills its meter says "Rank up" on the plate; the scene's own end card still does the rank up. No head on screen (a CG,
   narration with nobody shown): the notes rise from the old spot. Reduced motion: they fade in and out. No new sound (the scene
   already plays femc-note). Nothing is saved; no game state is read but the link's progress.
   Loads on femc-equinox-game.html after game/scene.js; returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. `?nonotes=1`
   turns it off. Debug: window.__eqxNotes(n, link) plays it now over whatever is on screen. */
(function () {
  'use strict';
  if (/[?&]nonotes=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame;

  const css = document.createElement('style');
  css.id = 'eqx-notes-css';
  css.textContent = `
.gs-notes.eqx-n { display: none !important; }
.eqn { position: fixed; inset: 0; z-index: 2400; pointer-events: none; overflow: hidden; --red: #d7102c; --red2: #ff5a5f; --crim: #8f0b1f; --clot: #4a0a12; --bone: #f6efe9; --ash: #9a7f7c;
  --loud: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; --body: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif; }
.eqn .at { position: absolute; width: 0; height: 0; }
.eqn svg.n { position: absolute; left: 0; top: 0; width: 7vh; height: 7vh; overflow: visible; animation: eqnUp 1.9s cubic-bezier(.2, .9, .3, 1) var(--d) both; }
@keyframes eqnUp {
  0% { opacity: 0; transform: translate(-50%, 2vh) scale(.2) rotate(var(--r0)); }
  14% { opacity: 1; transform: translate(-50%, -3vh) scale(1.25) rotate(0deg); }
  24% { transform: translate(-50%, -2vh) scale(.95); }
  60% { opacity: 1; transform: translate(calc(-50% + var(--sx)), -9vh) scale(1) rotate(var(--r1)); }
  100% { opacity: 0; transform: translate(calc(-50% - var(--sx)), -15vh) scale(.85) rotate(var(--r0)); } }
.eqn .ring { position: absolute; width: 9vh; height: 9vh; margin: -4.5vh 0 0 -4.5vh; border: .35vh solid var(--red2); border-radius: 50%; opacity: 0; animation: eqnRing .7s ease-out var(--d) both; }
@keyframes eqnRing { 0% { opacity: .9; transform: scale(.2); } 100% { opacity: 0; transform: scale(1.6); } }
.eqn .sp { position: absolute; width: .8vh; height: .8vh; background: var(--bone); transform: rotate(45deg); opacity: 0; animation: eqnSp .8s ease-out var(--d) both; }
@keyframes eqnSp { 0% { opacity: 1; translate: 0 0; } 100% { opacity: 0; translate: var(--x) var(--y); } }
.eqn .plus { position: absolute; font: italic 900 4.4vh/1 var(--loud); color: var(--bone); text-shadow: .3vh .3vh 0 var(--crim); white-space: nowrap; opacity: 0; animation: eqnPlus 1.4s cubic-bezier(.2, 1.4, .4, 1) var(--d) forwards; }
@keyframes eqnPlus { 0% { opacity: 0; transform: translate(-50%, 2vh) scale(.6); } 20% { opacity: 1; transform: translate(-50%, 0) scale(1.15); } 70% { opacity: 1; transform: translate(-50%, -1vh) scale(1); } 100% { opacity: 0; transform: translate(-50%, -3vh); } }
.eqn .plate { position: absolute; left: 50%; top: max(9vh, 64px); margin-left: -16vh; display: flex; align-items: center; gap: 1.4vh; padding: 1.2vh 2.2vh 1.2vh 1.6vh; background: rgba(10, 3, 4, .9);
  border: .2vh solid var(--clot); border-left: .5vh solid var(--red); clip-path: polygon(0 0, 100% 0, 95% 100%, 0 100%); color: var(--bone);
  opacity: 0; transform: translateX(-4vh); transition: opacity .3s, transform .45s cubic-bezier(.2, 1.4, .4, 1); }
.eqn .plate.on { opacity: 1; transform: none; }
.eqn .plate .num { min-width: 4.4vh; text-align: center; font: italic 900 4.8vh/1 var(--loud); color: var(--red); }
.eqn .plate .nm { font: italic 800 2.4vh/1 var(--loud); letter-spacing: .12em; text-transform: uppercase; }
.eqn .plate .nm small { display: block; margin-top: .5vh; font: 600 1.4vh/1 var(--body); letter-spacing: .14em; color: var(--ash); }
.eqn .plate .nm small b { color: var(--red2); font-weight: 700; }
.eqn .pips { display: flex; flex-wrap: wrap; gap: .7vh; margin-top: .9vh; max-width: 30vh; }
.eqn .pips i { width: 1.5vh; height: 1.5vh; transform: rotate(45deg); border: .2vh solid var(--crim); transition: background .2s, box-shadow .2s; }
.eqn .pips i.f { background: var(--red); box-shadow: 0 0 1vh var(--red); }
.eqn .pips i.pop { animation: eqnPip .5s cubic-bezier(.3, 1.9, .45, 1); }
@keyframes eqnPip { 0% { transform: rotate(45deg) scale(.4); } 60% { transform: rotate(45deg) scale(1.7); } }
.eqn .plate.full { border-color: var(--red); box-shadow: 0 0 2.4vh rgba(215, 16, 44, .55); }
.eqn.still svg.n, .eqn.still .plus { animation: eqnFade 1.6s ease both; transform: translate(-50%, -50%); }
.eqn.still .ring, .eqn.still .sp { display: none; }
@keyframes eqnFade { 0%, 100% { opacity: 0; } 20%, 70% { opacity: 1; } }
.gs-portrait.eqn-bump { animation: eqnBump .5s cubic-bezier(.2, 1.4, .4, 1); }
@keyframes eqnBump { 30% { transform: translateY(-1.2vh); } }
@media (max-width: 640px) { .eqn .plate { top: max(7vh, 52px); } .eqn svg.n { width: 5.6vh; height: 5.6vh; } }`;
  document.head.appendChild(css);

  const TWO = '<svg class="n" viewBox="0 0 40 40" aria-hidden="true"><path d="M15 6 L33 2 L33 26" fill="none" stroke="#0a0304" stroke-width="7" stroke-linejoin="round"/>' +
    '<ellipse cx="11" cy="31" rx="7.5" ry="5.5" transform="rotate(-22 11 31)" fill="#0a0304"/><ellipse cx="28" cy="27" rx="7.5" ry="5.5" transform="rotate(-22 28 27)" fill="#0a0304"/>' +
    '<path d="M15 6 L33 2 L33 26 M15 6 L15 30" fill="none" stroke="FILL" stroke-width="3.6" stroke-linejoin="round"/>' +
    '<ellipse cx="11" cy="31" rx="6" ry="4.3" transform="rotate(-22 11 31)" fill="FILL"/><ellipse cx="28" cy="27" rx="6" ry="4.3" transform="rotate(-22 28 27)" fill="FILL"/></svg>';
  const ONE = '<svg class="n" viewBox="0 0 40 40" aria-hidden="true"><path d="M22 4 L22 30" stroke="#0a0304" stroke-width="7" stroke-linecap="round"/><path d="M22 4 C30 8 34 12 31 20" fill="none" stroke="#0a0304" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="16" cy="31" rx="8" ry="6" transform="rotate(-22 16 31)" fill="#0a0304"/><path d="M22 4 L22 30" stroke="FILL" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M22 4 C30 8 34 12 31 20" fill="none" stroke="FILL" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="16" cy="31" rx="6.4" ry="4.6" transform="rotate(-22 16 31)" fill="FILL"/></svg>';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');

  // The top of a portrait's head: the first row with real alpha near its face centre, measured once per picture (same origin).
  const TOPS = {};
  function headTop(p, cx) {
    const src = p.currentSrc || p.src;
    if (src in TOPS) return TOPS[src];
    TOPS[src] = 0.12;
    try {
      const w = 120, h = Math.round(w * p.naturalHeight / p.naturalWidth), c = document.createElement('canvas');
      c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(p, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, c0 = Math.max(0, Math.round(w * (cx - 0.12))), c1 = Math.min(w, Math.round(w * (cx + 0.12)));
      for (let y = 0; y < h; y++) { let on = 0; for (let i = c0; i < c1; i++) if (d[(y * w + i) * 4 + 3] > 140) on++; if (on >= 3) { TOPS[src] = y / h; break; } }
    } catch (e) {}
    return TOPS[src];
  }
  // The speaker's head: the scene's portrait (not hidden, not dimmed, i.e. the one talking), at its face centre (--cx, place.js)
  // and just under the top of the hair; else the old spot (right 18vw, top 26vh).
  function head(scope) {
    const pics = [...(scope || document).querySelectorAll('.gs-portrait')].filter(p => !p.hidden && p.offsetWidth && !p.closest('.gs-cg-on'));
    const p = pics.find(x => !x.classList.contains('dim')) || pics[0];
    if (!p) return { x: innerWidth * 0.82, y: innerHeight * 0.26, pic: null };
    const r = p.getBoundingClientRect(), cx = parseFloat(getComputedStyle(p).getPropertyValue('--cx')) || 0.5;
    const fx = getComputedStyle(p).getPropertyValue('--flip').trim() === '-1' ? 1 - cx : cx; // headTop reads the unmirrored picture
    return { x: r.left + r.width * cx, y: Math.max(innerHeight * 0.14, r.top + r.height * (headTop(p, fx) + 0.02)), pic: p };
  }

  let layer = null, timer = 0, plateT = 0;
  function play(n, linkId, total) {
    n = Math.max(1, Math.min(3, n | 0));
    const h = head(document.querySelector('.gs'));
    if (!layer || !layer.isConnected) { layer = document.createElement('div'); layer.className = 'eqn'; document.body.appendChild(layer); }
    layer.classList.toggle('still', still());
    // Notes, ring and sparkles (a fresh set each time; the plate stays if it's still up).
    layer.querySelectorAll('.at').forEach(e => e.remove());
    const spread = n === 1 ? [0] : n === 2 ? [-1, 1] : [-1.5, 0, 1.5], step = innerHeight * 0.055;
    let html = '';
    for (let i = 0; i < n; i++) {
      const d = `${i * 0.22}s`, x = h.x + spread[i] * step, y = h.y;
      const fill = i === 1 ? '#f6efe9' : '#ff5a5f', svg = (n === 1 || i % 2 ? ONE : TWO).replace(/FILL/g, fill)
        .replace('<svg class="n"', `<svg class="n" style="--d:${d};--r0:${-20 + i * 14}deg;--r1:${10 - i * 8}deg;--sx:${i % 2 ? -2 : 2}vh"`);
      html += `<div class="at" style="left:${x}px;top:${y}px"><i class="ring" style="--d:${d}"></i>` +
        Array.from({ length: 4 }, () => `<i class="sp" style="--d:${d};--x:${((Math.random() - 0.5) * 10).toFixed(1)}vh;--y:${(-Math.random() * 8 - 2).toFixed(1)}vh"></i>`).join('') +
        `<div style="position:absolute;left:0;top:-4vh">${svg}</div></div>`;
    }
    html += `<div class="at" style="left:${h.x + innerHeight * 0.16}px;top:${h.y + innerHeight * 0.02}px"><span class="plus" style="--d:${n * 0.22 + 0.15}s">+${n} ♪</span></div>`;
    layer.insertAdjacentHTML('beforeend', html);
    if (h.pic && !still()) { h.pic.classList.remove('eqn-bump'); void h.pic.offsetWidth; h.pic.classList.add('eqn-bump'); }
    plate(n, linkId, total);
    clearTimeout(timer);
    timer = setTimeout(() => { if (layer) layer.querySelectorAll('.at').forEach(e => e.remove()); }, 2600);
  }

  function plate(n, linkId, total) {
    const g = G(), l = linkId && g && g.LINKS && g.LINKS[linkId];
    let pl = layer.querySelector('.plate');
    if (!l) { if (pl) pl.classList.remove('on'); return; }
    const p = g.progress(linkId) || {}, rank = p.rank || 0;
    let req = 0; try { req = +g.need(l, rank) || 0; } catch (e) {}
    const banked = p.xp || 0, after = Math.min(req, banked + (total || n)), before = Math.min(req, Math.max(0, after - n));
    if (!pl) { pl = document.createElement('div'); pl.className = 'plate'; layer.appendChild(pl); }
    const showPips = req > 0 && req <= 20;
    pl.innerHTML = `<span class="num">${esc(l.numeral || '✦')}</span><div class="nm">${esc(l.short || l.name)}<small>${esc(l.arcana || '')} · Rank ${rank}` +
      `${req && after >= req ? ' · <b>Rank up</b>' : !showPips ? ` · <b>+${total || n} ♪</b>` : ''}</small>` +
      (showPips ? `<div class="pips">${Array.from({ length: req }, (_, i) => `<i class="${i < before ? 'f' : ''}"></i>`).join('')}</div>` : '') + '</div>';
    pl.classList.remove('full');
    void pl.offsetWidth; pl.classList.add('on');
    if (showPips) {
      const pips = pl.querySelectorAll('.pips i');
      for (let i = before; i < after; i++) setTimeout(() => { const e = pips[i]; if (e) { e.className = 'f pop'; } if (i === after - 1 && after >= req) pl.classList.add('full'); }, 650 + (i - before) * 240);
    } else if (req && after >= req) pl.classList.add('full');
    clearTimeout(plateT);
    plateT = setTimeout(() => pl.classList.remove('on'), 3400);
  }

  // Catch the scene's notes box as it's added (scene.js appends it to the scene element).
  new MutationObserver(muts => {
    for (const m of muts) for (const nd of m.addedNodes) {
      if (nd.nodeType !== 1) continue;
      const box = nd.classList && nd.classList.contains('gs-notes') ? nd : null;
      if (!box) continue;
      box.classList.add('eqx-n');
      try { play(+box.dataset.n || box.children.length || 1, box.dataset.link || '', +box.dataset.total || 0); } catch (e) {}
    }
  }).observe(document.body, { childList: true, subtree: true });

  W.__eqxNotes = (n = 3, link = 'haechan') => play(n, link, n);
})();
