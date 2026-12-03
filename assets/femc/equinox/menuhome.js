/* Persona 3: Equinox · The P3 menu home (Dec 2 2026; Kat's pick of demo 164, mockups/equinox-ideas/menu-command.html, the
   "P3 (picked)" look with the Clock face list and her own wide layout).
   - Where: the menu's home screen (game/menu.js homeHtml / paintHome: `.g-fm-ov.is-home > … > .g-fmh`), the screen the field's
     Menu opens on, with the nine entries Party … Records. Not over a fight (that menu has no home) and not the pages.
   - How: a MutationObserver sees each `.g-fmh` menu.js paints and dresses it before it shows. Nothing is re-rendered and no engine
     file is touched: menu.js's own list (ul > li > button[data-home]), wallet, tip line (.g1, which homeSelect rewrites) and key
     buttons stay where they are, with every listener (hoverRow on the li, focus, click → choose, [data-home-go], [data-close],
     ↑↓ / Home / End on the overlay, Esc) still menu.js's. Only CSS places them; a Roman numeral is added inside each entry.
     Behind them goes `.eqx-mh-stage` (aria-hidden): the field, the Well's red water (menu-underwater), the splash (menu-splash-0..5),
     bubbles, the red vertical MENU (menu-vword-red), Solar sinking (sink-0..7, the demo's slow crossfade player, "Into the water"
     blend: SVG gradient map #eqxMhTone + the 118° mask + light rays), the shards, and the sunken clock (rim, ticks, red hand).
   - Clock face: hours I–IX on the left of the rim (the demo's LST dial), each word right-aligned outside it; the hand swings to
     the chosen hour (li.sel, watched). Wide screens use Kat's layout from the demo's editor (LAYOUT["wide-dial"]: per-word,
     clock, Solar, tip and wallet offsets); tall (phone) screens use the demo's tall defaults.
   - Motion: the opening (`.play`, 2.2 s) only when menu.js marks the paint as an entry (`.g-fmh.enter`), not when a page goes
     back to the list. Closing from the list (Esc or the Close key) surfaces (the splash in reverse, 1.12 s), then presses menu.js's own
     [data-close]. Reduced motion or the game's Performance setting (html.eqx-still): no opening, no drain, Solar on one frame,
     nothing loops.
   Styles: equinox/menuhome.css. Loads on femc-equinox-game.html after game/menu.js and art/menu/index.js; returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox'. `?nomenuhome=1` turns it off. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]nomenuhome=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const RM = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RM.matches || document.documentElement.classList.contains('eqx-still');
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  /* ── The demo's numbers (u = min(1cqh, .75cqw), from the screen's centre) ── */
  const LST = { wide: [60, 2, 38, 7.4], tall: [40, 14, 36, 6.8] };            // dial [centre x, centre y, radius, letter size]
  const SINK = { wide: [-21, -38, 215, 194], tall: [-6, -48, 190, 194] };     // LAY.*.sinkF (her eight frames) [x, y, height, turn]
  const SINK1 = { wide: [-27, -38, 205, 194], tall: [-22, -60, 190, 194] };   // LAY.*.sink (one picture, if the frames are missing)
  const VM = { wide: [-92, 50], tall: [-62, 56] };                            // the vertical MENU [left, size]
  // Kat, Dec 2 (her clock face): the demo editor's LAYOUT["wide-dial"], as she sent it.
  const KAT = { wide: { tip: { x: 4.71, y: 2.07, s: 0.906 }, deco: { x: 14.8, y: -5.09, s: 1.082 }, w0: { x: 20.51, y: -8.66, s: 1.061 }, w1: { x: 20.9, y: -8.98, s: 1.082 },
    w2: { x: 20.59, y: -7.96, s: 1.082 }, w3: { x: 20.29, y: -7.37, s: 1.082 }, w4: { x: 18.03, y: -6.73, s: 1.082 }, w5: { x: 18.95, y: -5.78, s: 1.082 },
    w6: { x: 18.54, y: -4.61, s: 1.082 }, w7: { x: 20.52, y: -4.05, s: 1.082 }, w8: { x: 21.04, y: -2.94, s: 1.061 }, solar: { x: -1.03, y: -1.32, s: 1.04 }, wallet: { x: 0, y: 0, s: 1.02 } }, tall: {} };
  // Her eight frames, in the order her eyes move (open … shut … open), and the blink's quicker frames (the demo's frames()).
  const ORDER = [4, 6, 7, 3, 1, 0, 2, 5], BL = [1, 0, 2, 5], HOLD = { 2: 1900, 5: 700 };

  function rng(s) { return function () { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function bubs() {
    const r = rng(313); let out = '';
    for (let k = 0; k < 24; k++) out += `<i style="--bx:${(r() * 96).toFixed(1)}%;--bs:${(.8 + r() * 3.4).toFixed(2)};--bd:${(5 + r() * 7).toFixed(2)}s;--bl:${(-r() * 10).toFixed(2)}s;--bw:${((r() - .5) * 8).toFixed(1)}"></i>`;
    return out;
  }
  function shards() {
    const sr = rng(4242); let sh = '';
    for (let q = 0; q < 16; q++) sh += `<i style="--x:${(4 + sr() * 50).toFixed(1)}%;--y:${(6 + sr() * 88).toFixed(1)}%;--s:${(1.6 + sr() * 2.8).toFixed(2)};--c:${['#d7102c', '#8f0b1f', '#f6efe9', '#d7102c'][q % 4]}` +
      `;--o:${(.45 + sr() * .45).toFixed(2)};--r0:${Math.round(sr() * 360)}deg;--r1:${Math.round(sr() * 360)}deg;--dx:${(sr() * 6 - 3).toFixed(1)};--dy:${(-2 - sr() * 5).toFixed(1)};--d:${(4 + sr() * 5).toFixed(1)}s;--l:-${(sr() * 5).toFixed(1)}s"></i>`;
    return sh;
  }
  // The gradient map that paints her in the water's colours (the demo's #sinktone), once per page.
  function toneFilter() {
    if (document.getElementById('eqxMhTone')) return;
    const d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><filter id="eqxMhTone" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .59 .11 0 0  .3 .59 .11 0 0  .3 .59 .11 0 0  0 0 0 1 0"/>' +
      '<feComponentTransfer><feFuncR type="table" tableValues=".16 .38 .72 .89 .97"/><feFuncG type="table" tableValues=".02 .03 .09 .62 .92"/><feFuncB type="table" tableValues=".035 .07 .15 .6 .9"/></feComponentTransfer></filter></svg>';
    document.body.appendChild(d);
  }

  function stageHtml(h) {
    const A = W.EQX_MENU_ART || {}, AM = A.menu || {}, AN = A.anim || {}, V = `?v=${A.v || 1}`, g = W.FemcGame, base = (g && g.base) || '';
    const AP = `${base}assets/femc/equinox/art/menu/`;
    let spl = '';
    if (AN['menu-splash']) for (let k = 0; k < (AN['menu-splash'].n || 6); k++) spl += `<img alt="" style="--k:${k}" src="${AP}menu-splash-${k}.webp${V}">`;
    const frames = !!AM['sink-0'];
    let fig = '';
    if (frames) for (let k = 0; k < 8; k++) fig += `<img class="fr" alt="" src="${AP}sink-${k}.webp${V}">`;
    else if (AM['menu-sink']) fig = `<img class="one" alt="" src="${AP}menu-sink.webp${V}">`;
    const sa = frames ? AM['sink-0'][0] / AM['sink-0'][1] : AM['menu-sink'] ? AM['menu-sink'][0] / AM['menu-sink'][1] : .74;
    h.style.setProperty('--sa', sa.toFixed(4));
    h.dataset.mhFrames = frames ? '1' : '';
    const vw = AM['menu-vword-red'] ? 'menu-vword-red' : AM['menu-vword'] ? 'menu-vword' : '';
    const deep = AM['menu-underwater'] ? `<img alt="" src="${AP}menu-underwater.webp${V}">` : '';
    return `<div class="eqx-mh-stage" aria-hidden="true">
      <div class="eqx-mh-world"></div>
      <div class="eqx-mh-deep${deep ? ' art' : ''}">${deep}<i class="caus"></i><i class="surf"></i></div>
      ${spl ? `<div class="eqx-mh-spl">${spl}</div>` : ''}
      <div class="eqx-mh-bubs">${bubs()}</div>
      ${vw ? `<div class="eqx-mh-vmenu"><img alt="" src="${AP}${vw}.webp${V}"></div>` : '<div class="eqx-mh-vmenu txt">MENU</div>'}
      <div class="eqx-mh-sinkwrap"><div class="eqx-mh-sink"><div class="bob"><div class="rot"><i class="glow"></i>${fig}</div></div></div></div>
      <div class="eqx-mh-shards">${shards()}</div>
      <div class="eqx-mh-deco"><i class="rim"></i><i class="rim2"></i><i class="hand"></i><i class="pivot"></i></div>
    </div>`;
  }

  // The field behind (what the stage shows now, as menu.js's own wash does), else the demo's evening / Dark Hour pictures.
  function world(h) {
    const w = h.querySelector('.eqx-mh-world'); if (!w) return;
    const bg = document.querySelector('.g-stage .g-bg'), img = bg && getComputedStyle(bg).backgroundImage;
    const g = W.FemcGame, base = (g && g.base) || '';
    w.style.backgroundImage = img && img !== 'none' ? img : `url("${base}assets/femc/bg/${h.classList.contains('dark') ? 'eqx-darkhour-iwatodai-street' : 'eqx-courtyard-well-evening'}.webp")`;
  }

  const lis = h => Array.from(h.querySelectorAll('.g-fmh-list > li'));
  // Kat's offsets: the demo editor's paintPiece (translate / scale / rotate as separate properties, so CSS transforms still apply).
  function piece(n, v) {
    if (!n) return;
    n.style.translate = v && (v.x || v.y) ? `calc(${v.x} * var(--u)) calc(${v.y} * var(--u))` : '';
    n.style.scale = v && v.s && v.s !== 1 ? String(v.s) : '';
    n.style.rotate = v && v.r ? `${v.r}deg` : '';
  }
  function place(h) {
    const shape = h.clientWidth >= h.clientHeight ? 'wide' : 'tall';
    h.dataset.mhShape = shape;
    const set = (k, v) => h.style.setProperty(`--${k}`, typeof v === 'number' ? String(+v.toFixed(2)) : v);
    const SK = (h.dataset.mhFrames ? SINK : SINK1)[shape];
    set('sx', SK[0]); set('sy', SK[1]); set('sh', SK[2]); set('sr', `${SK[3]}deg`); set('vx', VM[shape][0]); set('vs', VM[shape][1]);
    const S = LST[shape], ws = lis(h), n = ws.length, span = 90, R = S[2];
    set('lcx', S[0]); set('lcy', S[1]); set('lcr', R);
    ws.forEach((w, i) => {
      const th = (-span / 2 + span * i / Math.max(1, n - 1)) * Math.PI / 180;
      w.style.setProperty('--x', (S[0] - (R + 2) * Math.cos(th)).toFixed(2));
      w.style.setProperty('--y', (S[1] + (R + 2) * Math.sin(th)).toFixed(2));
      w.style.setProperty('--ps', S[3]);
      w.style.setProperty('--pr', `${(-th * 180 / Math.PI * .6).toFixed(2)}deg`);
    });
    const K = KAT[shape] || {};
    ws.forEach((w, i) => piece(w, K['w' + i]));
    piece(h.querySelector('.eqx-mh-deco'), K.deco); piece(h.querySelector('.eqx-mh-sink'), K.solar);
    piece(h.querySelector('.g-fmh-wallet'), K.wallet); piece(h.querySelector('.g-fmh-guide'), K.tip);
    hand(h);
  }
  // The red hand turns to the chosen hour (menu.js moves li.sel; the tip line is menu.js's own .g1).
  function hand(h) {
    const ws = lis(h), n = ws.length, i = Math.max(0, ws.findIndex(li => li.classList.contains('sel')));
    h.style.setProperty('--lha', `${(-(-45 + 90 * i / Math.max(1, n - 1))).toFixed(1)}deg`);
  }

  // Her eight frames, looping slowly while the list shows (the demo's frames(): 1 s dissolves, a quicker blink, the eyes held shut).
  function frames(h) {
    const fr = h.querySelectorAll('.eqx-mh-sink img.fr'); if (!fr.length) return;
    let cur = -1, k = 0;
    const show = f => { fr.forEach((im, j) => { im.classList.toggle('prev', j === cur && j !== f); im.classList.toggle('on', j === f); }); cur = f; };
    if (still()) { show(4); return; }
    (function step() {
      if (!h.isConnected) return;
      const f = ORDER[k], b = BL.indexOf(f) >= 0;
      fr[f].style.transitionDuration = b ? '.45s' : '';
      show(f); k = (k + 1) % ORDER.length;
      h._mhT = setTimeout(step, HOLD[f] || (b ? 550 : 1300));
    })();
  }

  /* ── Closing from the list: she surfaces and the splash falls back (menuhome.css), then menu.js's own Close ── */
  function closeVia(h) {
    const btn = h.querySelector('.g-fmh-guide [data-close]');
    if (!btn || h.classList.contains('closing')) return;
    const go = () => { h._mhPass = true; try { btn.click(); } finally { h._mhPass = false; } };
    if (still()) return go();
    h.classList.remove('play'); h.classList.add('closing');
    setTimeout(go, 1120); // Dec 2: the surfacing exit (menuhome.css) runs 1.12 s
  }
  const topOv = () => Array.from(document.querySelectorAll('.g-overlay:not(.out)')).pop();
  addEventListener('keydown', e => {
    const ov = topOv();
    if (!ov || !ov.classList.contains('g-fm-ov') || !ov.classList.contains('is-home')) return;
    const h = ov.querySelector('.g-fmh.eqx-mh'); if (!h) return;
    if (h.classList.contains('closing')) { e.preventDefault(); e.stopPropagation(); return; } // nothing else while it drains
    if (e.key !== 'Escape' || e.defaultPrevented || ov.dataset.locked) return;
    e.preventDefault(); e.stopPropagation(); closeVia(h);
  }, true);

  function dress(h) {
    if (h.dataset.eqxMh) return;
    h.dataset.eqxMh = '1';
    h.classList.add('eqx-mh');
    if (still()) h.classList.add('still');
    toneFilter();
    h.insertAdjacentHTML('afterbegin', stageHtml(h));
    world(h);
    lis(h).forEach((li, i) => {
      const b = li.querySelector('.g-fmh-it');
      if (b && !b.querySelector('.eqx-mh-rn')) b.insertAdjacentHTML('beforeend', `<i class="eqx-mh-rn" aria-hidden="true">${ROMAN[i] || ''}</i>`);
    });
    const go = h.querySelector('[data-home-go] kbd'); if (go) go.textContent = 'Enter';
    place(h);
    const ul = h.querySelector('.g-fmh-list');
    if (ul) new MutationObserver(() => hand(h)).observe(ul, { subtree: true, attributes: true, attributeFilter: ['class'] });
    if (W.ResizeObserver) {
      let last = h.dataset.mhShape;
      const ro = new ResizeObserver(() => {
        if (!h.isConnected) { ro.disconnect(); return; }
        const s = h.clientWidth >= h.clientHeight ? 'wide' : 'tall';
        if (h.clientWidth && s !== last) { last = s; place(h); }
      });
      ro.observe(h);
    }
    h.addEventListener('click', e => {
      if (h._mhPass || !e.target.closest('.g-fmh-guide [data-close]')) return;
      e.preventDefault(); e.stopPropagation(); closeVia(h);
    }, true);
    frames(h);
    if (h.classList.contains('enter') && !still()) {
      h.classList.add('play');
      setTimeout(() => h.classList.remove('play'), 2200);
    }
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches('.g-fm-ov .g-fmh')) dress(root);
    else if (root.querySelectorAll) root.querySelectorAll('.g-fm-ov .g-fmh:not([data-eqx-mh])').forEach(dress);
  }
  function watch() {
    if (!document.body) return setTimeout(watch, 100);
    new MutationObserver(list => {
      for (const mu of list) mu.addedNodes.forEach(n => { if (n.nodeType === 1 && (n.classList.contains('g-fmh') || n.classList.contains('g-fm-ov') || n.querySelector('.g-fmh'))) scan(n); });
    }).observe(document.body, { childList: true, subtree: true });
    scan(document.body);
  }
  watch();
  W.__eqxMenuHome = { rescan: () => scan(document.body), place: () => document.querySelectorAll('.g-fmh.eqx-mh').forEach(place) };
})();
