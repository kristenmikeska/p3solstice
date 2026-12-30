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
   the glow. ART (art batch 213, Nov 30; `assets/femc/equinox/art/bond/`, cut by tools/equinox-rankcard.py; the drawn versions
   stay as the fallback and show until a picture loads, or for good if it fails):
     cracks: `eq-rank-cracks-0..4.webp` are five stages laid over the tarot as ranks climb (`crackStage`), `-5` the red-filled
       set for ranks 11+ and MAX; the last rank's stage sits under the new one, which fades in as the drawn cracks used to
       (`.eqx-rk-crackart`); with a picture up the drawn cracks hide (`.gs-card.eqx-rk-art`).
     thread: Kat's yarn tiled along the same curve (`eq-rank-thread-body.webp` in short slices, `drawArt`), her knot
       (`eq-rank-knot.webp`; ranks 11+ the frayed one, bigger) at each rank's point; the drawn stroke and dots hide (`.art`).
     mended frame (art batch 214): `eq-rank-mended-frame.webp`, a MAX card's border held together by red-filled cracks,
       laid edge to edge over the card (`mendArt`, `.eqx-rk-mendart`; transparent window, Kat's own number plate).
   Moving poses (Dec 28, art section 112): POSE / poseArt() below swap a main's face for four crossfading frames.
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
  // Kat's pictures (art/bond/): loaded once a page, each a promise of true / false.
  const ART = 'assets/femc/equinox/art/bond/', PICS = {};
  const pic = name => PICS[name] || (PICS[name] = new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = ART + name; }));
  // Which crack picture a rank shows: none at rank 1, stages 0-4 as the ranks climb to 10 (or MAX for a 10-rank link), 5 red.
  const crackStage = (n, top) => (n <= 1 ? -1 : (n >= top || n > 10) ? 5 : Math.min(4, Math.floor((n - 1) * 5 / (Math.min(top, 10) - 1))));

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
  // Dec 7 2026 (Kat: Solar's face sat off-centre and wrong-sized in the bubble): centre her measured face (portraits/logface.js,
  // as the Log does) at a fixed share of the bubble; without a measurement the old crop stays.
  function fitMe(me) {
    const im = me && me.querySelector('img'); if (!im) return;
    const f = /portraits\/([^/]+)\//.exec(im.src), lf = f && (window.FEMC_LOG_FACE || {})[f[1]];
    if (!lf) return;
    const go = () => {
      const a = im.naturalWidth / im.naturalHeight || 1, h = 0.6 / lf[2], w = h * a;
      me.classList.add('lf');
      Object.assign(im.style, { width: `${(w * 100).toFixed(2)}%`, height: `${(h * 100).toFixed(2)}%`,
        left: `${(50 - lf[0] * w * 100).toFixed(2)}%`, top: `${(54 - lf[1] * h * 100).toFixed(2)}%` });
    };
    if (im.complete && im.naturalWidth) go(); else im.addEventListener('load', go, { once: true });
  }

  function build(box, l, n) {
    const inner = box.querySelector('.gs-rank-inner'), card = box.querySelector('.gs-card');
    if (!inner || !card) return;
    const top = topOf(l), max = n >= top, feb = top > 10, red = max || n > 10;
    box.classList.add('eqx-rk');
    box.classList.toggle('eqx-rk-max', max);
    const ln = lineFor(l, n), speaker = (ln && ln.s) || l.id, face = faceUrl(speaker, n, top);
    // The card's art is the shared tarot (core.js tarot); Kat's crack pictures go over it (crackArt), these drawn ones under them.
    const now = cracksAt(n, top), before = cracksAt(n - 1, top);
    let paths = '';
    for (let c = 0; c < now; c++) paths += `<path class="cr${red ? ' red' : ''}${c >= before ? ' new' : ''}" pathLength="1" style="--d:${(c - before) * 0.12}s" d="${CR[c]}"/>`;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'eqx-rk-cracks'); svg.setAttribute('viewBox', '0 0 100 140'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = paths;
    card.appendChild(svg);
    // The arcana as a cut-paper chip when equinox/icons.js is on (Nov 30, demo 114 A; no numeral: the tarot above shows its own).
    card.insertAdjacentHTML('beforeend', `<span class="eqx-rk-arc${window.FemcEqxIcons ? ' eqi-chip' : ''}">${esc(l.arcana || '')}</span>`);
    if (max) card.classList.add('mended');
    crackArt(card, n, top);
    if (max) mendArt(card);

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
    fitMe(inner.querySelector('.eqx-rk-me'));
    thread(box, n, top);
    groupArt(box, inner, l);
    if (speaker === l.id) poseArt(box, inner, l.id);
  }

  // Dec 28 2026 (art section 112, "moving rank-up portraits"): a main's still bust becomes a short pose, four frames of one
  // gesture crossfading into each other and holding the last. Per character by link id: POSE[id] = number of frames, files
  // `art/rankup/<id>-1..n.webp` (transparent squares, one canvas, aligned on the shoulders; cut from Kat's
  // eq-rankup-anim-<name>-1..4.png). Only when the card's face is the link's own (not a rank line spoken by someone else).
  // Frames not all loaded (or a slow load) → the still face stays / the last frame shows at once. html.eqx-still (reduced
  // motion / Performance) shows only the last frame. Dec 30: Jungwon, Minji, Yunjin, Hyein, Jihoon, Hanni, Akihiko and
  // Shinjiro added (same cut: frames 1-3 aligned to frame 4 on the shoulders where the match is sure, else as drawn).
  const POSE = { haechan: 4, jungwon: 4, minji: 4, yunjin: 4, hyein: 4, jihoon: 4, hanni: 4, akihiko: 4, shinjiro: 4 }, POSE_V = 1, POSE_AT = [0, 1100, 1600, 2200], POSE_LATE = 1200;
  function poseArt(box, inner, id) {
    const k = POSE[id]; if (!k) return;
    const t0 = performance.now(), srcs = [];
    for (let i = 1; i <= k; i++) srcs.push(`assets/femc/equinox/art/rankup/${id}-${i}.webp?v=${POSE_V}`);
    Promise.all(srcs.map(src => new Promise(ok => { const im = new Image(); im.onload = () => ok(true); im.onerror = () => ok(false); im.src = src; }))).then(ok => {
      if (!ok.every(Boolean) || !box.isConnected) return;
      let wrap = inner.querySelector('.eqx-rk-face');
      if (!wrap) { inner.querySelector('.eqx-rk-me').insertAdjacentHTML('beforebegin', '<div class="eqx-rk-face"></div>'); wrap = inner.querySelector('.eqx-rk-face'); }
      wrap.classList.add('pose'); if (performance.now() - t0 > 150) wrap.classList.add('settled'); // the still face already slid in
      wrap.innerHTML = srcs.map(src => `<img src="${esc(src)}" alt="">`).join('');
      const ims = [...wrap.querySelectorAll('img')], show = i => { ims[i].classList.add('on'); if (i) setTimeout(() => ims[i - 1].classList.remove('on'), 170); };
      requestAnimationFrame(() => dispatchEvent(new Event('resize')));
      if (still() || performance.now() - t0 > POSE_LATE) { show(k - 1); return; }
      show(0);
      for (let i = 1; i < k; i++) setTimeout(() => { if (box.isConnected) show(i); }, (POSE_AT[i] != null ? POSE_AT[i] : POSE_AT[POSE_AT.length - 1] + (i - POSE_AT.length + 1) * 550));
    });
  }

  // Dec 18 2026 (art section 86): a group or parents link shows its own group picture (3:2, transparent) in place of the
  // borrowed first member's face; the thread is redrawn to end at it. No picture (or it fails to load): today's face stays.
  const GROUPS = ['ken-koromaru', 'fuuka-chenle', 'rio-saori', 'jaemin-sunoo', 'parents-runners', 'trio', 'parents-strangers', 'hateclub', 'parents-hoax'];
  function groupArt(box, inner, l) {
    if (!l || GROUPS.indexOf(l.id) < 0) return;
    const im = new Image();
    im.onload = () => {
      if (!box.isConnected) return;
      let wrap = inner.querySelector('.eqx-rk-face');
      if (!wrap) { inner.querySelector('.eqx-rk-me').insertAdjacentHTML('beforebegin', '<div class="eqx-rk-face"><img alt=""></div>'); wrap = inner.querySelector('.eqx-rk-face'); }
      wrap.classList.add('grp');
      wrap.querySelector('img').src = im.src;
      requestAnimationFrame(() => dispatchEvent(new Event('resize')));
    };
    // Dec 29 2026 (Kat): bring nana. Ken & Koromaru's link shows the picture with Nana from 8/28 (window.EqxNanaHere).
    const nana = l.id === 'ken-koromaru' && window.EqxNanaHere && window.EqxNanaHere() ? '-nana' : '';
    im.src = ART + 'group/eq-group-' + l.id + nana + '.webp?v=1';
  }

  // A, Kat's crack pictures over the card: the last rank's stage underneath, this rank's fading in over it.
  function crackArt(card, n, top) {
    const now = crackStage(n, top), was = crackStage(n - 1, top);
    if (now < 0) return;
    const names = [now].concat(was >= 0 && was !== now ? [was] : []).map(k => `eq-rank-cracks-${k}.webp`);
    Promise.all(names.map(pic)).then(ok => {
      if (!ok.every(Boolean) || !card.isConnected) return;
      const el = document.createElement('div');
      el.className = 'eqx-rk-crackart' + (now === 5 ? ' red' : '');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = (names[1] ? `<img class="was" src="${ART + names[1]}" alt="">` : '') +
        `<img class="now${was !== now ? ' fresh' : ''}" src="${ART + names[0]}" alt="">`;
      card.appendChild(el);
      card.classList.add('eqx-rk-art');
    });
  }

  // A at MAX, Kat's mended frame over the whole card (border, red seams, number plate; the window shows the tarot).
  function mendArt(card) {
    pic('eq-rank-mended-frame.webp').then(ok => {
      if (!ok || !card.isConnected) return;
      card.insertAdjacentHTML('beforeend', `<img class="eqx-rk-mendart" src="${ART}eq-rank-mended-frame.webp" alt="" aria-hidden="true">`);
    });
  }

  // B, Kat's thread: short slices of her yarn laid end to end along the curve, her knots at the rank points.
  const SEGS = 36;
  function drawArt(svg, tp, L, n, top, h) {
    let g = svg.querySelector('g.art');
    if (!g) {
      g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'art');
      for (let i = 0; i < SEGS; i++) {
        const im = document.createElementNS(NS, 'image');
        im.setAttribute('href', ART + 'eq-rank-thread-body.webp');
        im.setAttribute('preserveAspectRatio', i % 2 ? 'xMaxYMid slice' : 'xMinYMid slice');
        g.appendChild(im);
      }
      for (let i = 1; i < n; i++) {
        const im = document.createElementNS(NS, 'image'), feb = i > 10;
        im.setAttribute('href', ART + (feb ? 'eq-rank-knot-frayed.webp' : 'eq-rank-knot.webp'));
        im.setAttribute('class', 'knot'); im.dataset.r = i;
        g.appendChild(im);
      }
      svg.insertBefore(g, svg.querySelector('.kn'));
    }
    if (!L) return;
    const T = Math.max(7, h * 0.022);
    const at = d => tp.getPointAtLength(Math.max(0, Math.min(L, d)));
    const segs = g.querySelectorAll('image:not(.knot)');
    for (let i = 0; i < SEGS; i++) {
      const a = at(L * i / SEGS), b = at(L * (i + 1) / SEGS), len = Math.hypot(b.x - a.x, b.y - a.y);
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, im = segs[i];
      im.setAttribute('x', -0.75); im.setAttribute('y', (-T / 2).toFixed(1));
      im.setAttribute('width', (len + 1.5).toFixed(1)); im.setAttribute('height', T.toFixed(1));
      im.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    }
    g.querySelectorAll('image.knot').forEach(im => {
      const i = +im.dataset.r, feb = i > 10, d = L * i / top;
      const p = at(d), q = at(d + 2), ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      const kh = T * (feb ? 3.4 : 2.6), kw = kh * (feb ? 160 / 96 : 120 / 96);
      im.setAttribute('x', (-kw / 2).toFixed(1)); im.setAttribute('y', (-kh / 2).toFixed(1));
      im.setAttribute('width', kw.toFixed(1)); im.setAttribute('height', kh.toFixed(1));
      im.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    });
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
    // Dec 7 2026 (Kat: the thread was cut off at the bottom): a gentler sag, and its lowest point kept on screen.
    const mx = (x1 + x2) / 2, low = fr.height * 0.94;
    const my = Math.min(Math.max(y1, y2) + k * fr.height * 0.3 - (1 - k) * fr.height * 0.08, 2 * low - (y1 + y2) / 2);
    const tp = svg.querySelector('path');
    tp.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    let L = 0; try { L = tp.getTotalLength(); } catch (e) { L = 0; }
    let g = '';
    if (L) for (let i = 1; i < n; i++) { const p = tp.getPointAtLength(L * i / top); g += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i > 10 ? 5 : 3.5}"/>`; }
    svg.querySelector('.kn').innerHTML = g;
    if (svg.classList.contains('art')) drawArt(svg, tp, L, n, top, fr.height);
  }
  function thread(box, n, top) {
    const to = slackAt(n, top), from = n > 1 ? slackAt(n - 1, top) : 1.15;
    let raf = 0, k = to;
    const onResize = () => { if (!box.isConnected) { removeEventListener('resize', onResize); return; } draw(box, k, n, top); };
    addEventListener('resize', onResize);
    Promise.all(['eq-rank-thread-body.webp', 'eq-rank-knot.webp'].concat(n > 11 ? ['eq-rank-knot-frayed.webp'] : []).map(pic)).then(ok => {
      const svg = box.querySelector('.eqx-rk-thread');
      if (!ok.every(Boolean) || !svg || !box.isConnected) return;
      svg.classList.add('art'); draw(box, k, n, top);
    });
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
