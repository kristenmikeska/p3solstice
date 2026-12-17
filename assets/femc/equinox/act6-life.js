/* Persona 3: Equinox · Act VI life-sim pickers (Dec 17 2026; EQUINOX-TECH "Act VI life-sim pickers", structure only).
   Two hooks the story files declare as data, built the way equinox/latenight.js adds to screens: it watches #g-main and adds
   a button to a screen the engine drew, so no engine file changes. Everything is gated on S.flags['eqx-s6-begun']: on any
   other save nothing is ever added. Solstice never loads it; it returns unless FEMC_GAME_CONFIG.id === 'equinox'.
   Loads on femc-equinox-game.html after game/ui.js and latenight.js (the story files load long before).

   1. Visits (window.FEMC_EQX_ACT6_VISITS: { id, from, to, flag, needs?, sets, label, spot, place, scene }): on the evening
      screen (game/ui.js evening, "Tonight") of a day inside [from, to] (year-aware, core.js onDay rules via dayOf), with
      `flag` and every `needs` set and `sets` not yet set, one more option before Go out, in the hidden-link style (`secret`).
      Taking it plays its scene and spends the evening (S.spent '<day>-evening' = 'visit:<id>'), then the day moves on.
   2. Walks (window.FEMC_EQX_WALKS: { id, flag, title, place, cast, needs?, scene }): on the plain bedtime screen ("Solar's
      Room", Sleep ▸) from 3/26/2011 to 4/8/2011, not 4/2 or 4/7, once `eqx-s6-walks-open` is set, a button beside Sleep opens
      a picker of the walks not yet done whose `needs` are all set (the rest aren't offered; the scene keeps its own refusal
      branch for safety). One a night: the scene plays, then Solar sleeps (the screen's own Sleep, as latenight.js does).
      Save: S.eqxWalks = { last: day } (only written on an Act VI save).
   Debug: window.__eqxAct6Life.visits() / .walks() (what would be offered now), .why() (why the walk button isn't there),
   .playVisit(v) / .playWalk(w) (what the buttons do; each re-checks its gates first). */
(function () {
  'use strict';
  const W = window, CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox' || W.__eqxAct6Life) return;
  const GATE = 'eqx-s6-begun';
  const G = () => W.FemcGame, UI = () => W.FemcGameUI, SC = () => W.FemcScene;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const on = () => { const g = G(); return !!(g && g.S && g.S.phase === 'play' && !g.S.epi && (g.S.flags || {})[GATE]); };
  const fl = k => !!((G().S.flags || {})[k]);
  const day = md => G().dayOf(md);

  /* ── 1. Visits on the evening screen ── */
  function visits() {
    if (!on()) return [];
    const S = G().S, d = S.day;
    if (S.slot !== 'evening' || S.spent[`${d}-evening`]) return [];
    return (W.FEMC_EQX_ACT6_VISITS || []).filter(v => v && v.scene && (!v.flag || fl(v.flag)) && !fl(v.sets || v.id)
      && (v.needs || []).every(fl) && d >= day(v.from) && d <= day(v.to));
  }
  function addVisits(main) {
    const head = main.querySelector('.g-dorm .g-map-head[data-ghost="Evening"]'), list = main.querySelector('.g-dorm .g-nights');
    if (!head || !list || list.querySelector('[data-eqx-visit]')) return;
    const vs = visits(); if (!vs.length) return;
    const out = list.querySelector('[data-n="out"]');
    vs.forEach(v => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'g-night who secret'; b.dataset.eqxVisit = v.id;
      b.innerHTML = `<b>${esc(v.label || v.title || v.id)}</b><small>${esc(v.spot || v.place || '')}</small>`;
      b.addEventListener('click', () => playVisit(v));
      list.insertBefore(b, out || null);
    });
  }
  function playVisit(v) {
    const g = G(), S = g.S;
    if (!visits().includes(v)) return;
    g.sfx && g.sfx('femc-click');
    SC().play({ scene: v.scene, place: v.place || '', time: g.slotName('evening'), title: v.title || null, label: v.label || '', link: null,
      onDone: () => {
        S.flags[v.sets || v.id] = true;
        S.spent[`${S.day}-evening`] = `visit:${v.id}`;
        g.save();
        UI().advance();
      } });
  }

  /* ── 2. Walks at bedtime ── */
  const WALK_FROM = '3/26/2011', WALK_TO = '4/8/2011', WALK_OFF = ['4/2/2011', '4/7/2011'], WALK_OPEN = 'eqx-s6-walks-open';
  function whyNoWalk() {
    if (!on()) return 'not an Act VI save';
    const S = G().S, d = S.day;
    if (S.slot !== 'late') return 'not the late slot';
    if (d < day(WALK_FROM) || d > day(WALK_TO) || WALK_OFF.some(x => day(x) === d)) return 'not a walk night';
    if (!fl(WALK_OPEN)) return 'walks not open';
    if ((S.eqxWalks || {}).last === d) return 'walked tonight';
    if (!walks().length) return 'nobody left to walk';
    return '';
  }
  function walks() {
    if (!on()) return [];
    return (W.FEMC_EQX_WALKS || []).filter(w => w && w.scene && !fl(w.flag || `eqx-bari-${w.id}`) && (w.needs || []).every(fl));
  }
  function isBedtime(main) {
    const g = G();
    if (!g || !main || !main.classList.contains('is-seg') || g.S.slot !== 'late' || g.S.epi) return false;
    const b = main.querySelector('.g-seg-next [data-next]'), k = main.querySelector('.g-kicker');
    return !!(b && /^Sleep/.test(b.textContent.trim()) && k && /Solar.s Room/.test(k.textContent));
  }
  function addWalkButton(main) {
    const have = main.querySelector('.eqx-walk-go');
    const ok = isBedtime(main) && !whyNoWalk();
    if (!ok) { if (have) have.remove(); return; }
    if (have) return;
    const sleep = main.querySelector('.g-seg-next [data-next]');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'g-btn eqx-walk-go'; b.textContent = 'Walk someone home ▸';
    b.addEventListener('click', () => { if (!sleep.disabled) picker(); });
    sleep.parentNode.insertBefore(b, sleep);
  }
  function picker() {
    const ui = UI(), list = walks();
    if (!ui || !list.length) return;
    const o = ui.overlay(`<p class="g-kicker">${esc(G().slotName('late'))} · Solar's Room</p><h2>Walk someone home<small>One tonight</small></h2>
      <div class="g-desk">${list.map(w => `<button type="button" class="g-night who" data-walk="${esc(w.id)}"><b>${esc(w.title || w.id)}</b><small>${esc(w.place || '')}</small></button>`).join('')}</div>
      <div class="g-row"><button type="button" class="g-btn" data-close>Not tonight</button></div>`, 'g-desk-ov eqx-walk-ov');
    o.el.querySelectorAll('[data-walk]').forEach(b => b.addEventListener('click', () => {
      const w = list.find(x => x.id === b.dataset.walk); o.close(); if (w) playWalk(w);
    }));
  }
  function playWalk(w) {
    const g = G(), S = g.S;
    if (whyNoWalk() || !walks().includes(w)) return;
    g.sfx && g.sfx('femc-click');
    (S.eqxWalks || (S.eqxWalks = {})).last = S.day;
    g.save();
    SC().play({ scene: w.scene, place: w.place || '', time: w.time || g.slotName('late'), title: w.title || null, label: w.title || '', link: null,
      onDone: () => {
        g.save();
        const b = document.querySelector('#g-main .g-seg-next [data-next]');
        if (b && !b.disabled && G().S.slot === 'late') b.click(); else UI().run();
      } });
  }

  /* ── The hook ── */
  function refresh() {
    const main = document.getElementById('g-main'); if (!main) return;
    try { addVisits(main); } catch (e) {}
    try { addWalkButton(main); } catch (e) {}
  }
  function watch() {
    const main = document.getElementById('g-main');
    if (!main) return setTimeout(watch, 300);
    let q = false;
    new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; refresh(); }, 30); }).observe(main, { childList: true });
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();

  W.__eqxAct6Life = { visits, walks, why: () => whyNoWalk() || 'yes', refresh, playVisit, playWalk };
})();
