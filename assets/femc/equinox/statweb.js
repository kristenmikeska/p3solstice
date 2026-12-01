/* Persona 3: Equinox · Five sides (Nov 30 2026; Kat's pick A "Red thread web" of demo 131, mockups/equinox-ideas/social-stats.html:
   "I like Five sides A version").
   - Where: the menu's Status page (game/menu.js statusTab → statsScreen, `.g-ss`, inside the page frame `.g-fm-ov.is-page`).
     A MutationObserver sees each render of `.g-fm-body` that holds a fresh `.g-ss` and puts the web (`section.eqx-sw`) right
     before it. The engine's radar and stat cards stay in the DOM (tests and other add-ons read `.g-ss-stat[data-stat]`), only
     visually hidden (`.eqx-sw-gone`, aria-hidden: the web carries its own labels). Solar's card (`.g-st-solar`: date,
     condition, yen) stays above it. Status opens on the web directly; there is no second tab.
   - The web: a pentagon of the five social stats (game/data/stats.js order, names, rank names, `at`; ranks 1-15), grid rings
     at ranks 5 / 10 / 15, the stats' shape stitched in red thread (rank + progress to the next rank, so it creeps outward between
     ranks too), a bone knot on each spoke, and the reward ranks (stats.js `rewards` via core.js statRewards: 5 title, 8 job,
     10 choices, 12 exam, 15 battle) as red rings on every spoke, filled once earned. Beside it Solar's menu figure (the menu
     home's: a worn outfit's arms-crossed HD pose when there is one, else FEMC_GAME_CONFIG.homeFig).
   - The detail strip under it: the chosen stat, "Rank n / 15", its rank name, a meter and the next rank's name, then the next
     reward (its rank, how many ranks away, and core.js's own reward text), or "Every reward earned".
   - Growing: the last points seen are kept in the save as S.eqxStatWeb = { seen: { <stat>: points } } (written when the web
     is drawn; the menu's close saves). The first time Status is shown after a stat grew, the shape is drawn at the old values
     and pulls outward to the new ones (~1.1 s, a little overshoot), the grown knots pulse, and the first grown stat is the one
     chosen. No record yet (an old save): drawn as it is, no travel.
   - Keys / pad: the five stats are focusable (role=button); ←→↑↓ move round the web (→ / ↓ clockwise), Enter / Space / click
     choose one (the detail strip follows). ↓ from the menu's tab strip steps into the web.
   Reduced motion (or html.eqx-still): no travel and no pulse; the new shape just shows. Styles: equinox/statweb.css.
   Loads on femc-equinox-game.html after game/menu.js and game/ui.js; returns at once unless FEMC_GAME_CONFIG.id === 'equinox'
   (or window.EQX_STATWEB_DEMO, the demo page, which only gets the drawing). No engine file is touched. `?nostatweb=1` turns it off.
   Debug: window.__eqxStatWeb.model() (what the web would draw), .state() (S.eqxStatWeb), .replay() (the open web pulls out
   from the centre again), .forget() (drops the seen record). */
(function () {
  'use strict';
  const W = window;
  if (/[?&]nostatweb=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG, DEMO = !!W.EQX_STATWEB_DEMO;
  if (!DEMO && (!CFG || CFG.id !== 'equinox')) return;
  const root = document.documentElement;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || root.classList.contains('eqx-still');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* ── The drawing (shared with the demo page) ──
     A model is [{ id, name, ranks, at, max, rank, prog, pts, rewards: [{ rank, text, got }] }] in stats.js order. */
  const RANKS = 15;
  const val = e => Math.max(1, Math.min(e.max, e.rank + (e.rank >= e.max ? 0 : e.prog || 0)));
  function valOf(e, pts) { // a points value → rank + progress, as core.js statRank / statProgress
    const at = e.at || [0]; let r = 1; at.forEach((v, i) => { if (pts >= v) r = i + 1; });
    const p = r >= at.length ? 0 : Math.max(0, Math.min(1, (pts - at[r - 1]) / (at[r] - at[r - 1])));
    return Math.max(1, Math.min(e.max, r + p));
  }
  const ang = (i, n) => (-90 + i * 360 / n) * Math.PI / 180;
  const rad = v => 6 + 40 * v / RANKS;
  const pt = (i, n, v) => [Math.cos(ang(i, n)) * rad(v), Math.sin(ang(i, n)) * rad(v)];
  const f1 = x => x.toFixed(2);
  const shapeD = vs => 'M' + vs.map((v, i) => pt(i, vs.length, v).map(f1).join(' ')).join('L') + 'Z';
  const nextReward = e => (e.rewards || []).find(x => !x.got && x.rank > e.rank) || null;

  function webSvg(m, sel, grew) {
    const n = m.length, vs = m.map(val);
    let s = '';
    [5, 10, 15].forEach(v => { s += `<polygon class="grid${v === 15 ? ' out' : ''}" points="${m.map((_, i) => pt(i, n, v).map(f1).join(',')).join(' ')}"/>`; });
    m.forEach((e, i) => {
      const end = pt(i, n, RANKS);
      s += `<line class="spoke" x1="0" y1="0" x2="${f1(end[0])}" y2="${f1(end[1])}"/>`;
      (e.rewards || []).forEach(x => { const p = pt(i, n, x.rank); s += `<circle class="rw${x.got ? ' got' : ''}" r="1.25" cx="${f1(p[0])}" cy="${f1(p[1])}"/>`; });
    });
    s += `<path class="shape" d="${shapeD(vs)}"/><path class="stitch" d="${shapeD(vs)}"/>`;
    m.forEach((e, i) => {
      const p = pt(i, n, vs[i]), a = ang(i, n), cx = Math.cos(a), sy = Math.sin(a), lx = cx * 52, up = sy < -.5;
      const ly = sy * 50 + (sy > .5 ? 3 : up ? -6.6 : 1); // the top stat's rank sits above the web, under its name
      const anchor = Math.abs(cx) < .4 ? 'middle' : cx > 0 ? 'start' : 'end';
      const label = `${e.name}, rank ${e.rank} of ${e.max}, ${e.ranks[e.rank - 1] || ''}`;
      s += `<g class="nd${e.id === sel ? ' on' : ''}${grew.includes(e.id) ? ' grew' : ''}" data-sw="${esc(e.id)}" tabindex="0" role="button" aria-pressed="${e.id === sel}" aria-label="${esc(label)}">
        <circle class="hit" r="5" cx="${f1(p[0])}" cy="${f1(p[1])}"/><circle class="ring" r="3.4" cx="${f1(p[0])}" cy="${f1(p[1])}"/><circle class="knot" r="1.9" cx="${f1(p[0])}" cy="${f1(p[1])}"/>
        <text class="lab" x="${f1(lx)}" y="${f1(ly)}" text-anchor="${anchor}">${esc(e.name)}</text><text class="rk" x="${f1(lx)}" y="${f1(ly + 4.6)}" text-anchor="${anchor}">${e.rank >= e.max ? 'MAX' : `${e.rank} / ${e.max}`}</text></g>`;
    });
    return `<svg class="eqx-sw-svg" viewBox="-72 -63 144 121" role="group" aria-label="Social stats web">${s}</svg>`;
  }
  function detail(e) {
    if (!e) return '';
    const top = e.rank >= e.max, nx = nextReward(e), pr = top ? 1 : Math.max(0, Math.min(1, e.prog || 0));
    const away = nx ? nx.rank - e.rank : 0;
    return `<p class="h"><b>${esc(e.name)}</b><span>${top ? 'MAX' : `Rank ${e.rank} / ${e.max}`}</span></p>
      <p class="nm">${esc(e.ranks[e.rank - 1] || '')}</p>
      <div class="mt" role="progressbar" aria-label="${esc(e.name)} to the next rank" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pr * 100)}"><i style="width:${Math.round(pr * 100)}%"></i></div>
      <p class="nx">${top ? 'Mastered.' : `Next rank: ${esc(e.ranks[e.rank] || '')}`}</p>
      <p class="rwd">${nx ? `<em>Next reward · rank ${nx.rank} · ${away} rank${away === 1 ? '' : 's'} away</em>${esc(nx.text)}` : '<em>Every reward earned</em>'}</p>`;
  }
  function html(m, o) {
    const sel = o.sel || (m[0] && m[0].id), grew = o.grew || [];
    return `<div class="eqx-sw-fig" aria-hidden="true">${o.fig ? `<img alt="" src="${esc(o.fig)}">` : ''}</div>
      <div class="eqx-sw-main"><p class="eqx-sw-ttl"><small>${esc(o.kicker || 'Solar')}</small><b>Social stats</b></p>
        <div class="eqx-sw-web">${webSvg(m, sel, grew)}</div>
        <div class="eqx-sw-det" aria-live="polite">${detail(m.find(e => e.id === sel))}</div></div>`;
  }
  // Moves the shape and the knots from `from` to the model's values (rAF; a timer makes sure it ends at the new values even
  // when the page is hidden and frames stall).
  function pull(box, m, from) {
    const svg = box.querySelector('.eqx-sw-svg'); if (!svg) return;
    const to = m.map(val), n = m.length, sh = svg.querySelector('.shape'), stc = svg.querySelector('.stitch'), nds = [...svg.querySelectorAll('.nd')];
    const set = vs => {
      const d = shapeD(vs); sh.setAttribute('d', d); stc.setAttribute('d', d);
      nds.forEach((g, i) => { const p = pt(i, n, vs[i]); g.querySelectorAll('circle').forEach(c => { c.setAttribute('cx', f1(p[0])); c.setAttribute('cy', f1(p[1])); }); });
    };
    if (!from || still()) { set(to); return; }
    const DUR = 1100, ease = t => { const c1 = 1.1, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
    let t0 = null, done = false;
    set(from);
    box.classList.add('pulling');
    const end = () => { if (done) return; done = true; set(to); box.classList.remove('pulling'); box.classList.add('pulled'); };
    const step = now => {
      if (done || !svg.isConnected) return;
      if (t0 == null) t0 = now;
      const t = Math.min(1, (now - t0 - 250) / DUR); // a beat on the old shape first
      if (t >= 1) return end();
      if (t > 0) { const k = ease(t); set(from.map((a, i) => a + (to[i] - a) * k)); }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(end, DUR + 700);
  }
  // Wires a drawn web: click / Enter choose a stat, arrows move round it. o: { sfx(name), from }
  function mount(box, m, o) {
    o = o || {};
    const det = box.querySelector('.eqx-sw-det');
    const nds = () => [...box.querySelectorAll('.nd')];
    const choose = (id, quiet) => {
      nds().forEach(g => { const on = g.dataset.sw === id; g.classList.toggle('on', on); g.setAttribute('aria-pressed', on); });
      det.innerHTML = detail(m.find(e => e.id === id));
      box.dataset.sel = id;
      if (!quiet && o.sfx) o.sfx('femc-click');
      if (o.onChoose) o.onChoose(id);
    };
    box.addEventListener('click', e => { const g = e.target.closest && e.target.closest('.nd'); if (!g) return; choose(g.dataset.sw); g.focus({ preventScroll: true }); });
    box.addEventListener('keydown', e => {
      const g = e.target.closest && e.target.closest('.nd'); if (!g) return;
      const k = e.key, list = nds(), i = list.indexOf(g);
      if (k === 'Enter' || k === ' ') { e.preventDefault(); e.stopPropagation(); choose(g.dataset.sw); return; }
      const d = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : k === 'ArrowLeft' || k === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      list[(i + d + list.length) % list.length].focus({ preventScroll: true });
      if (o.sfx) o.sfx('femc-hover');
    });
    pull(box, m, o.from);
    return { choose };
  }
  const API = { html, mount, detail, valOf, val };
  if (DEMO) { W.EqxStatWebDraw = API; return; }

  /* ── The game ── */
  const G = () => W.FemcGame;
  function model() {
    const g = G(), D = g.D.stats.stats, pts = g.S && g.S.stats || {};
    return Object.keys(D).map(id => {
      const d = D[id], max = d.ranks.length, r = g.statRank(id);
      return { id, name: d.name, ranks: d.ranks, at: d.at, max, rank: r, prog: r >= max ? 1 : g.statProgress(id), pts: +pts[id] || 0, rewards: g.statRewards ? g.statRewards(id) : [] };
    });
  }
  const state = () => { const S = G().S; return S.eqxStatWeb && typeof S.eqxStatWeb === 'object' ? S.eqxStatWeb : (S.eqxStatWeb = {}); };
  // Solar's menu figure, as game/menu.js homeFig picks it: a worn outfit's arms-crossed HD pose, else Equinox's everyday one.
  function figSrc() {
    const g = G(), base = (g && g.base) || '';
    try {
      const A = W.FEMC_ART_READY || {}, C = W.FemcCosmetics;
      const x = C && C.onIn && (C.portraitsOn ? C.portraitsOn('solar') : C.cs().portraits !== false) ? C.onIn('skin:solar') : null, R = x ? (A.skins || {})[x.id] || {} : {};
      if (x && (R.hd || []).includes('arms-crossed')) return `${base}assets/femc/game/art/skins/${x.id}/hd/arms-crossed.webp?v=${R.hdv || 1}`;
    } catch (e) {}
    return base + ((CFG.homeFig && CFG.homeFig.src) || 'assets/femc/equinox/art/solar/arms-crossed.webp');
  }
  let lastSel = null;
  function build(ss, opt) {
    opt = opt || {};
    const g = G(); if (!g || !g.S || !g.statRank) return;
    ss.dataset.eqxSw = '1';
    const m = model(), st = state(), seen = st.seen && typeof st.seen === 'object' ? st.seen : null;
    const grew = seen ? m.filter(e => seen[e.id] != null && e.pts > seen[e.id]).map(e => e.id) : [];
    let from = grew.length ? m.map(e => valOf(e, Math.min(e.pts, seen[e.id] != null ? +seen[e.id] : e.pts))) : null;
    if (opt.from) from = opt.from;
    st.seen = {}; m.forEach(e => { st.seen[e.id] = e.pts; });
    const sel = grew[0] || (m.some(e => e.id === lastSel) ? lastSel : m[0] && m[0].id);
    const old = ss.parentNode.querySelector(':scope > .eqx-sw'); if (old) old.remove();
    const box = document.createElement('section');
    box.className = 'eqx-sw' + (still() ? ' still' : '');
    box.setAttribute('aria-label', 'Social stats');
    box.innerHTML = html(m, { sel, grew: from ? grew : [], fig: figSrc() });
    ss.parentNode.insertBefore(box, ss);
    ss.classList.add('eqx-sw-gone'); ss.setAttribute('aria-hidden', 'true');
    box.dataset.sel = sel;
    mount(box, m, { from, sfx: k => { try { G().sfx(k); } catch (e) {} }, onChoose: id => { lastSel = id; } });
  }
  function scan(body) {
    const ss = body && body.querySelector && body.querySelector('.g-ss:not([data-eqx-sw])');
    if (ss && ss.closest('.g-fm-body')) build(ss);
  }
  function watch() {
    if (!document.body) return setTimeout(watch, 100);
    new MutationObserver(list => {
      for (const mu of list) {
        const t = mu.target;
        if (t.nodeType === 1 && t.classList.contains('g-fm-body')) scan(t);
        else mu.addedNodes.forEach(n => { if (n.nodeType === 1 && n.querySelector && (n.classList.contains('g-fm-ov') || n.querySelector('.g-fm-body'))) scan(n); });
      }
    }).observe(document.body, { childList: true, subtree: true });
    // ↓ from the page's tab strip steps into the web (the menu only does that for Skills and the Index).
    document.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' || !e.target.closest || !e.target.closest('.g-fm-ov [data-tab]')) return;
      const ov = e.target.closest('.g-fm-ov'), box = ov.querySelector('.g-fm-body .eqx-sw'); if (!box) return;
      const g = box.querySelector('.nd.on') || box.querySelector('.nd'); if (!g) return;
      e.preventDefault(); e.stopPropagation(); g.focus({ preventScroll: true });
    }, true);
  }
  watch();

  W.__eqxStatWeb = Object.assign({
    model: () => model(),
    state: () => (G() && G().S ? G().S.eqxStatWeb : null),
    forget: () => { if (G() && G().S) delete G().S.eqxStatWeb; },
    replay() {
      const box = document.querySelector('.g-fm-body .eqx-sw'), ss = box && box.parentNode.querySelector(':scope > .g-ss'); if (!ss) return false;
      build(ss, { from: model().map(() => 1) }); return true;
    }
  }, API);
})();
