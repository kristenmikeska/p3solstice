/* Persona 3: Equinox · The New Date (Nov 30 2026; Kat's pick "B + the knife" of demo 111, mockups/equinox-ideas/day-turn.html).
   Kat: she likes the knife; a tad faster than before, like Persona 5 Royal's (it flies in 300 ms), and Equinox's own, not a copy.
   It replaces how the morning date card plays (game/ui.js dateCard, .g-datecard; equinox/ui.js's big dial on it is hidden):
   - the old date is slashed by a bone streak and falls apart in two halves, the new date punches in on the red / black bands
     with a shake, the weather and moon chips snap in;
   - the knife spins in from the top right and stabs the day number: it quivers, the number flares red, cracks and sparks run
     out of the cut, a red drip runs down (three longer ones after a Dark Hour night: the full moon, or a night in the Well);
   - Equinox's touch: a red clock dial flashes round the number and one tick falls (a second gone), and the red thread on the
     hilt snaps taut up to the clock in the HUD corner;
   - then the whole card flies into the HUD's date box, which flashes red as it lands.
   Skipped days (the card comes more than one day after the last one, e.g. after days spent away): B's strip of the passed
   dates zips across and the month line says "N days later". Remembered in S.eqxNewDay ({ last, nights }).
   The knife: Kat's painted art/knife/eq-knife.webp when art/knife/index.js lists it (EQX_KNIFE), else a drawn tanto with a red
   thread. Timing fits inside the engine's 2.3 s card; a click / Enter / Space (the engine's skip) sends it to the corner at once.
   The Settings → Story "Date card" switch still decides whether the card plays at all (the engine never draws it when off).
   Reduced motion / html.eqx-still: no slash, no flight; the new date simply stands with the knife already in it.
   eqx-calm (Reduce flashes): no shake or impact jolt.
   Wrong days (wrong.js) still find the card's today at '.g-dc-days span:last-child'. No engine file is touched; nothing but
   S.eqxNewDay is written. Loads on femc-equinox-game.html after game/ui.js and equinox/ui.js (and art/knife/index.js);
   returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. Look: equinox/newday.css. `?nonewday=1` turns it off.
   Debug: window.__eqxNewDay.play({ skip, dh }) plays a card for today now; .state() shows S.eqxNewDay. */
(function () {
  'use strict';
  if (window.__eqxNewDay) return;
  if (/[?&]nonewday=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, root = document.documentElement;
  const RM = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RM.matches || root.classList.contains('eqx-still');
  const calm = () => root.classList.contains('eqx-calm');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ── The knife: Kat's painting if it's in, else the drawn tanto (tip at the bottom centre of a 40 × 200 box) ── */
  const TANTO = '<svg viewBox="0 0 40 200" aria-hidden="true" focusable="false"><path class="thr" d="M20 6 C 34 -20, 10 -40, 30 -70 S 60 -110, 52 -150"/>' +
    '<rect x="15" y="4" width="10" height="66" rx="3" fill="#120406"/>' + [12, 22, 32, 42, 52, 62].map(y => `<path d="M14 ${y} L26 ${y + 6}" stroke="#d7102c" stroke-width="2.4"/>`).join('') +
    '<rect x="9" y="70" width="22" height="6" rx="1.5" fill="#2a0509" stroke="#8f0b1f" stroke-width="1"/>' +
    '<path d="M14 76 L26 76 L26 168 L20 200 L14 186 Z" fill="#e9e1db"/><path d="M20 76 L26 76 L26 168 L20 200 Z" fill="#b9aea8"/><path d="M14 78 L14 186" stroke="#d7102c" stroke-width="1.2"/></svg>';
  const hasArt = () => Array.isArray(W.EQX_KNIFE) && W.EQX_KNIFE.indexOf('eq-knife') >= 0;
  const knifeHtml = () => hasArt() ? `<img alt="" src="${esc(((G() && G().base) || '') + 'assets/femc/equinox/art/knife/eq-knife.webp')}">` : TANTO;
  const LEAN = -30;
  // Kat's painting (art/knife/eq-knife.webp, cut by tools/equinox-cutins-clerks.py): canvas 513 x 2078, the tip at the bottom
  // centre; its pommel ring (where the thread leaves the hilt) sits 0.827 of the height above the tip. The drawn tanto: 13:60, 0.97.
  const ART_AR = 513 / 2078, ART_HILT = 0.827;

  /* ── Skips and Dark Hour nights, from the last card this save saw ── */
  let force = null; // the debug hook's { skip, dh }
  function night() {
    const g = G(), S = g.S, d = S.day, rec = S.eqxNewDay || null;
    const nights = (S.tartarus && S.tartarus.nights) || 0;
    let skip = 1, dh = false;
    if (rec && typeof rec.last === 'number' && rec.last < d - 1 && d - rec.last <= 60) skip = d - rec.last;
    try { dh = d > 0 && !!g.dayInfo(d - 1).moon.full; } catch (e) {}
    if (rec && rec.last === d - 1 && nights > (rec.nights || 0)) dh = true;
    S.eqxNewDay = { last: d, nights };
    if (force) { if (force.skip) skip = Math.max(1, Math.min(d, force.skip | 0)); if (force.dh != null) dh = !!force.dh; force = null; }
    return { skip, dh, from: d - skip };
  }

  /* ── Building the card ── */
  function decorate(card) {
    if (card.dataset.eqnd) return;
    card.dataset.eqnd = '1';
    const g = G(); if (!g || !g.S) return;
    const inner = card.querySelector('.g-dc-inner'), roll = card.querySelector('.g-dc-roll'), days = card.querySelector('.g-dc-days');
    const spans = days ? days.querySelectorAll(':scope > span') : [];
    if (!inner || !roll || spans.length < 2) return;
    const old = spans[0], neu = spans[spans.length - 1];
    const i0 = g.dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0;
    const n = night(), skip = i0.shown ? 1 : n.skip, st = still();
    card.classList.add('eqnd');
    if (st) card.classList.add('still');
    if (n.dh) card.classList.add('dh');

    // Everything rides in one layer, so it can fly to the corner as one piece.
    const fly = document.createElement('div');
    fly.className = 'eqnd-fly';
    while (card.firstChild) fly.appendChild(card.firstChild);
    card.appendChild(fly);

    // The old date (the last one seen, after a skip) in two halves for the cut; the new one with its day number apart.
    if (skip > 1) {
      const f = g.dayInfo(n.from);
      old.innerHTML = `${esc(f.md)}<small>${esc(f.day)}</small>`;
      const mo = card.querySelector('.g-dc-month'); if (mo) mo.textContent = `${skip} DAYS LATER`;
      const list = [];
      for (let d = Math.max(n.from + 1, i0.d - 14); d < i0.d; d++) list.push(`<i>${esc(g.dayInfo(d).md)}</i>`);
      if (list.length) { const strip = document.createElement('div'); strip.className = 'eqnd-strip'; strip.setAttribute('aria-hidden', 'true'); strip.innerHTML = list.join(''); fly.insertBefore(strip, inner); }
    }
    const half = old.cloneNode(true);
    old.classList.add('eqnd-old', 'a'); half.classList.add('eqnd-old', 'b'); half.setAttribute('aria-hidden', 'true');
    days.insertBefore(half, neu);
    old.setAttribute('aria-hidden', 'true');
    const parts = String(i.md).split('/');
    neu.classList.add('eqnd-new');
    if (parts.length === 2) neu.innerHTML = `${esc(parts[0])}/<b class="eqnd-dd">${esc(parts[1])}</b><small>${esc(i.day)}</small>`;
    const slash = document.createElement('i'); slash.className = 'eqnd-slash'; roll.appendChild(slash);
    const chips = card.querySelectorAll('.g-dc-info > span');
    if (i.moon && i.moon.full && chips[1]) chips[1].classList.add('fm');

    const timers = [];
    const at = (ms, f) => timers.push(setTimeout(() => { if (card.isConnected && !card._eqndLanded) f(); }, ms));
    let geo = null;
    const measure = () => { geo = geometry(fly, neu); };

    if (st) {
      card.classList.add('done', 'chips');
      requestAnimationFrame(() => { if (!card.isConnected) return; measure(); stab(card, fly, geo, n.dh, true); });
      return;
    }
    const T = skip > 1 ? 260 : 0;
    at(380 + T, () => slash.classList.add('go'));
    at(540 + T, () => card.classList.add('cut'));
    at(800 + T, () => { measure(); neu.classList.add('in'); });
    at(1000 + T, () => { if (!calm()) jolt(fly, 'shake'); card.classList.add('chips'); });
    at(1080 + T, () => stab(card, fly, geo || geometry(fly, neu), n.dh, false));
    at(1950 + T, () => land(card, fly, neu, 450));
    // The engine's skip (click, Enter, Space) or its own timer: off to the corner now.
    new MutationObserver((recs, mo) => {
      if (!card.classList.contains('out')) return;
      mo.disconnect();
      if (card._eqndLanded) return;
      timers.forEach(clearTimeout);
      card.classList.add('done', 'chips');
      land(card, fly, neu, 300);
    }).observe(card, { attributes: true, attributeFilter: ['class'] });
  }

  function jolt(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  // Where the day number sits inside the flying layer (measured before the punch-in scales it).
  function geometry(fly, neu) {
    const fr = fly.getBoundingClientRect(), dd = neu.querySelector('.eqnd-dd');
    const nr = neu.getBoundingClientRect(), r = dd ? dd.getBoundingClientRect() : nr;
    const H = Math.max(40, nr.height || 100);
    return { fr, H, tx: r.left - fr.left + r.width * (dd ? 0.5 : 0.6), ty: r.top - fr.top + r.height * 0.42 };
  }

  // The HUD clock the thread pulls toward (the dial ui.js adds, else the date box, else the top right).
  function corner(fr, which) {
    const hud = document.querySelector('.g-hud');
    const el = hud && !hud.hidden && (which === 'clock' ? hud.querySelector('.eqx-dial.hud') || hud.querySelector('.g-date') : hud.querySelector('.g-date'));
    if (el) { const r = el.getBoundingClientRect(); if (r.width) return { x: r.left - fr.left + r.width / 2, y: r.top - fr.top + r.height / 2 }; }
    return { x: fr.width - 90, y: 56 };
  }

  /* ── The stab ── */
  function stab(card, fly, geo, dh, quiet) {
    if (!geo || !card.isConnected) return;
    const { tx, ty, H, fr } = geo;
    const art = hasArt(), kh = Math.min(innerHeight * 0.62, H * 2.5), kw = kh * (art ? ART_AR : 13 / 60);
    const kn = document.createElement('div');
    kn.className = 'eqnd-kn' + (art ? ' art' : '');
    kn.innerHTML = knifeHtml();
    kn.style.width = `${kw}px`; kn.style.height = `${kh}px`;
    kn.style.left = `${tx - kw / 2}px`; kn.style.top = `${ty + kh * 0.083 - kh}px`;
    fly.appendChild(kn);
    const tipY = ty + kh * 0.083, rad = LEAN * Math.PI / 180;
    const hk = art ? ART_HILT : 0.97, hilt = { x: tx + kh * hk * Math.sin(rad), y: tipY - kh * hk * Math.cos(rad) };
    if (quiet) {
      kn.style.transform = `rotate(${LEAN}deg)`; kn.classList.add('in');
      fly.appendChild(cracks(tx, ty, H, true));
      return;
    }
    const dd = card.querySelector('.eqnd-dd');
    const fling = kn.animate([{ transform: 'translate(64vw, -76vh) rotate(-300deg)' }, { transform: `translate(0, 0) rotate(${LEAN}deg)` }],
      { duration: 300, easing: 'cubic-bezier(.55, 0, .8, .2)', fill: 'forwards' });
    // The impact on the animation's end, or at 360 ms whatever happens (a busy or background tab can hold `finished` back, and
    // the card only lives about 2.3 s).
    let hit = false;
    const impact = () => {
      if (hit || !card.isConnected) return; hit = true;
      kn.classList.add('in', 'quiver');
      if (dd) dd.classList.add('stabbed');
      if (!calm()) jolt(fly, 'impact');
      // A red clock dial flashes round the number; one tick falls.
      const D = H * 1.42, dl = document.createElement('div');
      dl.className = 'eqnd-dial'; dl.style.cssText = `left:${tx}px;top:${ty}px;width:${D}px;height:${D}px;margin:${-D / 2}px 0 0 ${-D / 2}px;--r:${D / 2}px`;
      let ticks = ''; for (let t = 0; t < 12; t++) ticks += `<i${t === 2 ? ' class="drop"' : ''} style="transform:rotate(${t * 30}deg)"></i>`;
      dl.innerHTML = ticks; fly.appendChild(dl);
      // The thread snaps taut from the hilt up to the clock in the corner.
      const c = corner(fr, 'clock'), svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('class', 'eqnd-taut'); svg.setAttribute('viewBox', `0 0 ${fr.width} ${fr.height}`); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = `<path pathLength="100" d="M${hilt.x.toFixed(1)} ${hilt.y.toFixed(1)} Q ${((hilt.x + c.x) / 2).toFixed(1)} ${(Math.min(hilt.y, c.y) - 30).toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}"/>`;
      fly.appendChild(svg);
      fly.appendChild(cracks(tx, ty, H, false));
      for (let k = 0; k < 7; k++) {
        const sp = document.createElement('i'), a = -Math.PI * (0.15 + Math.random() * 0.7);
        sp.className = 'eqnd-spark';
        sp.style.cssText = `left:${tx}px;top:${ty}px;width:${H * 0.04}px;height:${Math.max(2, H * 0.01)}px;transform:rotate(${a * 180 / Math.PI}deg);--dx:${Math.cos(a) * H * 0.25}px;--dy:${Math.sin(a) * H * 0.25}px`;
        fly.appendChild(sp);
      }
      const u = H / 24; // the demo's units (its number was 24 high)
      (dh ? [[0, 16], [-1.6, 9], [1.4, 22]] : [[0, 7]]).forEach((d, k) => {
        const dr = document.createElement('i');
        dr.className = 'eqnd-drip';
        dr.style.cssText = `left:${tx + d[0] * u}px;top:${ty + u}px;width:${Math.max(3, 0.9 * u)}px;height:${d[1] * u}px;animation-delay:${120 + k * 180}ms`;
        fly.appendChild(dr);
      });
    };
    fling.finished.then(impact).catch(() => {});
    setTimeout(() => { try { fling.finish(); } catch (e) {} impact(); }, 360);
  }
  function cracks(tx, ty, H, quiet) {
    const C = H * 0.92, cr = document.createElementNS(SVGNS, 'svg');
    cr.setAttribute('class', 'eqnd-crack' + (quiet ? ' quiet' : '')); cr.setAttribute('viewBox', '-50 -50 100 100'); cr.setAttribute('aria-hidden', 'true');
    cr.innerHTML = [[-38, -20], [-30, 22], [34, -26], [40, 14], [-6, 40], [10, -44], [-44, 2]].map((p, k) => {
      const mx = p[0] * 0.5 + (k % 2 ? 6 : -6), my = p[1] * 0.5 + (k % 2 ? -5 : 5);
      return `<path${k % 3 === 0 ? ' class="r"' : ''} d="M0 0 L${mx} ${my} L${p[0]} ${p[1]}" style="animation-delay:${k * 25}ms"/>`;
    }).join('');
    cr.style.cssText = `left:${tx}px;top:${ty}px;width:${C}px;height:${C}px;margin:${-C / 2}px 0 0 ${-C / 2}px`;
    return cr;
  }

  /* ── Into the corner ── */
  function land(card, fly, neu, ms) {
    if (card._eqndLanded) return;
    card._eqndLanded = true;
    const fr = fly.getBoundingClientRect(), nr = neu.getBoundingClientRect();
    const cx = nr.left - fr.left + nr.width / 2, cy = nr.top - fr.top + nr.height / 2, c = corner(fr, 'date');
    fly.classList.remove('shake', 'impact');
    fly.style.transformOrigin = `${cx}px ${cy}px`;
    fly.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${c.x - cx}px, ${c.y - cy}px) scale(.16)`, opacity: 0 }],
      { duration: ms, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'forwards' });
    setTimeout(() => {
      const day = document.querySelector('.g-hud:not([hidden]) .g-hud-day');
      if (day) { jolt(day, 'eqnd-pulse'); setTimeout(() => day.classList.remove('eqnd-pulse'), 700); }
    }, Math.max(0, ms - 80));
  }

  /* ── Watching for the card ── */
  function start() {
    document.querySelectorAll('body > .g-datecard').forEach(decorate);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(nd => {
      if (nd.nodeType === 1 && nd.classList.contains('g-datecard')) { try { decorate(nd); } catch (e) {} }
    }))).observe(document.body, { childList: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  W.__eqxNewDay = {
    play(opts) {
      const ui = W.FemcGameUI; if (!ui || !ui.dateCard) return 'no game UI';
      force = opts || null;
      ui.dateCard(() => {});
      return 'playing';
    },
    state: () => (G() && G().S ? G().S.eqxNewDay : null)
  };
})();
