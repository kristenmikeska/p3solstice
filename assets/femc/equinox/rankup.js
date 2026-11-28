/* Persona 3: Equinox · the rank-up card, cracked and threaded (Nov 28 2026; mockups/equinox-ideas/bond-rankup.html, Kat's
   pick: takes A and B together). Loaded only by femc-equinox-game.html, after equinox/thread.js. Look: equinox/rankup.css.
   Like ui.js and thread.js it never touches the engine: it watches for scene.js rankUp()'s `.gs-rank` box (not the bond
   meter `.gs-meter`, not a reversal `.reversed`), finds the link by the name scene.js writes in `.gs-ranknum small`, reads
   its rank from progress(id).rank (finishLink has already run) and adds, inside `.gs-rank-inner`:
   - cracks on the tarot card (`.gs-card`): one more each rank (14 in all at MAX, spread over the link's ranks), the newest
     drawn in as it happens; from rank 11 (February, the maxRank-15 links) and at MAX they're red seams, and a MAX card is
     `.mended` (held together by them).
   - a red thread from Solar's small face (bottom left) to the link's face (bottom right): slack at rank 1, a little tighter
     each rank, taut at MAX, a knot per rank (February's bigger). It pulls from the last rank's slack to this one with a
     small overshoot. No face (Hanne) → the thread ends at the card.
   - the words: kicker, name, the big slanted rank number, pips (maxRank of them; ranks 11-15 are diamonds, with the
     February note), MAX stamp. scene.js's "Thou art I..." line (`.gs-thou`) is moved into the words (scene.js keeps its
     reference and fills it as before); `.gs-ranknum` stays for screen readers, hidden.
   - on ranks 5, 10 and 15, one line in the link's voice (data/rank-lines.js, FEMC_EQX_RANK_LINES; format in its header).
   thread.js's small Thread meter, appended to the same box, is placed top right by rankup.css.
   Clicks and keys are scene.js's own (the whole box dismisses); nothing here adds a control or changes the timing.
   Motion: html.eqx-still (ui.js: reduced motion / Performance) draws everything at rest; eqx-calm (Reduce flashes) drops
   the glow. ART: (optional, not needed; the drawn versions stay as the fallback)
     a cracked-glass texture sheet (transparent) to paint the cracks: rankup.css `.eqx-rk-cracks` would mask it in;
     a frayed red thread with a knot (transparent, horizontal): would replace the drawn stroke along `#eqx-rk-tp`;
     a MAX "mended card" frame (tarot border, red-filled cracks, transparent centre): `.gs-card.mended::after`.
   Test hook: window.__eqxRankUp(id, n) shows the card for link `id` at rank n (scene.js rankUp; it changes no save). */
(function () {
  'use strict';
  if (window.FemcRankLook) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  const G = () => window.FemcGame;
  const NS = 'http://www.w3.org/2000/svg';
  const still = () => document.documentElement.classList.contains('eqx-still');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Fourteen cracks on a 100 x 140 card, in the order they come (the demo's; each starts where an earlier one ends).
  const CR = ['M50 0 L46 18 L52 30', 'M100 40 L82 46 L76 58', 'M0 90 L18 84 L24 96', 'M52 30 L40 44 L44 60', 'M76 58 L64 66 L66 80',
    'M24 96 L36 104 L34 118', 'M44 60 L56 72 L52 88', 'M66 80 L58 92 L62 108', 'M34 118 L46 126 L44 140', 'M40 44 L22 50 L14 66',
    'M52 88 L48 100 L56 112', 'M62 108 L78 116 L100 112', 'M14 66 L0 70', 'M56 112 L50 124 L60 140'];
  const topOf = l => Math.max(10, +(l && l.maxRank) || 10);
  const cracksAt = (n, top) => (n <= 1 ? 0 : Math.round((n - 1) * CR.length / (top - 1)));
  const slackAt = (n, top) => Math.max(0, 1 - (n - 1) / (top - 1));

  function findLink(box) {
    const name = (box.querySelector('.gs-ranknum small')?.textContent || '').trim();
    const L = G().LINKS;
    for (const id of Object.keys(L)) { const l = L[id]; if (l && (l.short || l.name) === name) return l; }
    return null;
  }

  // The line for rank n (data/rank-lines.js), or null.
  function lineFor(l, n) {
    const src = (window.FEMC_EQX_RANK_LINES || {})[l.id];
    if (!src || src[n] == null) return null;
    const opts = [].concat(typeof src[n] === 'string' ? { t: src[n] } : src[n]).map(o => (typeof o === 'string' ? { t: o } : o));
    const ok = o => {
      const { t, s, note, noFlag, ...cond } = o; void t; void s; void note;
      if (noFlag && [].concat(noFlag).some(f => G().flag(f))) return false;
      if (!Object.keys(cond).length) return true;
      let r = null; try { r = G().branch({ ...cond, then: [1], else: [] }, l.id); } catch (e) { r = null; }
      return r === null ? true : r.length > 0;
    };
    const o = opts.find(ok);
    return o ? { t: o.t, s: o.s || src.s || null, note: !!o.note } : null;
  }

  // The face beside the thread: the speaker's, else the link's own (portrait() borrows a member's for a group).
  function faceUrl(id, n, top) {
    const f = n >= top ? 'happy' : n >= 10 ? 'serious' : n >= 5 ? 'happy' : 'neutral';
    try { return G().portrait(id, f); } catch (e) { return null; }
  }
  function solarFace() {
    let src = null; try { src = G().portrait('solar', 'happy'); } catch (e) { /* none */ }
    if (!src) return '';
    const m = /portraits\/([^/]+)\//.exec(src), cx = m && (window.FEMC_PORTRAIT_PLACE || {})[m[1]]?.[0];
    const x = cx == null ? '50%' : `${(cx * 100).toFixed(1)}%`;
    return `<img src="${src}" alt="" style="object-position:${x} 6%;transform-origin:${x} 10%">`;
  }

  function build(box, l, n) {
    const inner = box.querySelector('.gs-rank-inner'), card = box.querySelector('.gs-card');
    if (!inner || !card) return;
    const top = topOf(l), max = n >= top, feb = top > 10, red = max || n > 10;
    box.classList.add('eqx-rk');
    box.classList.toggle('eqx-rk-max', max);
    const ln = lineFor(l, n), speaker = (ln && ln.s) || l.id, face = faceUrl(speaker, n, top);
    // ART: the card's art is the shared tarot (core.js tarot); a cracked-glass sheet would be masked into .eqx-rk-cracks.
    const now = cracksAt(n, top), before = cracksAt(n - 1, top);
    let paths = '';
    for (let c = 0; c < now; c++) paths += `<path class="cr${red ? ' red' : ''}${c >= before ? ' new' : ''}" pathLength="1" style="--d:${(c - before) * 0.12}s" d="${CR[c]}"/>`;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'eqx-rk-cracks'); svg.setAttribute('viewBox', '0 0 100 140'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = paths;
    card.appendChild(svg);
    card.insertAdjacentHTML('beforeend', `<span class="eqx-rk-arc">${esc(l.arcana || '')}</span>`);
    if (max) card.classList.add('mended');

    let pips = '';
    for (let i = 1; i <= top; i++) pips += `<i class="${i > 10 ? 'feb ' : ''}${i <= n ? 'on ' : ''}${i === n ? 'just' : ''}"></i>`;
    const words = document.createElement('div');
    words.className = 'eqx-rk-words';
    words.innerHTML = `<span class="k">Social Link · ${n === 1 ? 'new bond' : 'rank up'}</span><div class="nm">${esc(l.short || l.name)}</div>
      <div class="big"><small>Rank</small><b>${max ? 'MAX' : n}</b></div><div class="pips" aria-hidden="true">${pips}</div>
      ${feb ? '<div class="febnote">◆ ranks 11-15 open in February</div>' : ''}`;
    inner.appendChild(words);
    const thou = inner.querySelector('.gs-thou'); if (thou) words.appendChild(thou);
    inner.insertAdjacentHTML('beforeend',
      (face ? `<div class="eqx-rk-face"><img src="${esc(face)}" alt=""></div>` : '') +
      `<div class="eqx-rk-me">${solarFace()}</div>` +
      `<svg class="eqx-rk-thread" aria-hidden="true"><path id="eqx-rk-tp" d=""/><g class="kn"></g></svg>` +
      (max ? '<div class="eqx-rk-maxstamp" aria-hidden="true">MAX</div>' : '') +
      (ln ? `<div class="eqx-rk-line${ln.note ? ' note' : ''}"><b>${esc(G().name(speaker) || l.short)}</b><p>${esc(ln.t)}</p></div>` : ''));
    thread(box, n, top);
  }

  // B: the thread. Solar's face centre → the link's face (low on the chest) or the card; slack sags below the lower end.
  function draw(box, k, n, top) {
    const fr = box.getBoundingClientRect(), me = box.querySelector('.eqx-rk-me'), svg = box.querySelector('.eqx-rk-thread');
    const end = box.querySelector('.eqx-rk-face img') || box.querySelector('.gs-card');
    if (!me || !svg || !end || !fr.width) return;
    const a = me.getBoundingClientRect(), b = end.getBoundingClientRect(), isFace = end.tagName === 'IMG';
    svg.setAttribute('viewBox', `0 0 ${fr.width} ${fr.height}`);
    const x1 = a.left - fr.left + a.width / 2, y1 = a.top - fr.top + a.height / 2;
    const x2 = b.left - fr.left + b.width * (isFace ? 0.4 : 0.5), y2 = b.top - fr.top + b.height * (isFace ? 0.8 : 0.92);
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + k * fr.height * 0.42 - (1 - k) * fr.height * 0.08;
    const tp = svg.querySelector('path');
    tp.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    let L = 0; try { L = tp.getTotalLength(); } catch (e) { L = 0; }
    let g = '';
    if (L) for (let i = 1; i < n; i++) { const p = tp.getPointAtLength(L * i / top); g += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i > 10 ? 5 : 3.5}"/>`; }
    svg.querySelector('.kn').innerHTML = g;
  }
  function thread(box, n, top) {
    const to = slackAt(n, top), from = n > 1 ? slackAt(n - 1, top) : 1.15;
    let raf = 0, k = to;
    const onResize = () => { if (!box.isConnected) { removeEventListener('resize', onResize); return; } draw(box, k, n, top); };
    addEventListener('resize', onResize);
    requestAnimationFrame(() => {
      if (still()) { draw(box, to, n, top); return; }
      const t0 = performance.now() + 650; // after the card lands
      const step = t => {
        if (!box.isConnected) return;
        const u = Math.max(0, Math.min(1, (t - t0) / 900)), e = 1 - Math.pow(1 - u, 3);
        k = Math.max(0, from + (to - from) * e - Math.sin(u * Math.PI) * 0.08); // snaps a touch tighter, then settles
        draw(box, k, n, top);
        if (u < 1) raf = requestAnimationFrame(step); else k = to;
      };
      raf = requestAnimationFrame(step);
    });
    void raf;
  }

  function onRank(box) {
    if (box.classList.contains('gs-meter') || box.classList.contains('reversed') || box.classList.contains('eqx-rk')) return;
    let l = null; try { l = findLink(box); } catch (e) { l = null; }
    if (!l) return;
    let n = 0; try { n = G().progress(l.id).rank || 0; } catch (e) { n = 0; }
    const shown = /RANK (\d+)/.exec(box.querySelector('.gs-ranknum')?.textContent || '');
    if (shown) n = +shown[1]; else if (/RANK MAX/.test(box.querySelector('.gs-ranknum')?.textContent || '')) n = topOf(l);
    if (n < 1) return;
    build(box, l, Math.min(n, topOf(l)));
  }

  function start() {
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(nd => {
      if (nd.nodeType === 1 && nd.classList.contains('gs-rank')) onRank(nd);
    }))).observe(document.body, { childList: true });
  }
  window.FemcRankLook = { lineFor: (id, n) => { const l = G().LINKS[id]; return l ? lineFor(l, n) : null; } };
  window.__eqxRankUp = (id, n) => { const l = G().LINKS[id]; if (l && window.FemcScene) window.FemcScene.rankUp(l, n, () => {}); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
