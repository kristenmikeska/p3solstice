/* Persona 3: Equinox · Persona status (Dec 1 2026; Kat's pick A "P5R status" of demo 160, mockups/equinox-ideas/menu-personas.html,
   for the menu's Personas page; the Skills page keeps its own screen, as in the demo).
   - Where: menu.js personasTab (`.g-pv`, inside the page frame `.g-fm-ov.is-page`). A MutationObserver sees each render of
     `.g-fm-body` and dresses what menu.js drew; nothing is re-rendered and no engine file is touched. Every menu.js node and
     listener stays (`[data-pv]` who-bar, `[data-form]`, the Echo panel's own buttons, `.g-pv-card > .g-affs` that tests read).
   - `.g-pv` gets `.eqx-pp`: a red slab and a dot screen behind the big art (`i.eqx-pp-slab`, `i.eqx-pp-dots`), the arcana tag
     and the name huge top left, the stats as slanted bars (`.g-pv-stats span` gets `<i><span>` filled to the stat; HP / SP
     out of 160 / 110, the five stats out of 20 or the next ten above the highest) that refill when you switch member,
     affinities as a slanted strip (red for a weakness), and on the right `.eqx-pp-side`: the skill slots as slanted plates
     (the `.g-chips` items get their cost from FEMC_BATTLE_DATA and empty slots up to two past the last), the chosen skill's
     description on a red card (`.eqx-pp-desc`), then the blurb, Solar's forms and her Echo panel, as menu.js drew them.
   - Skills: each plate is focusable (role=button); click, Enter / Space or focus chooses it; ↑↓ move between them. The choice
     is kept per member for the session.
   Reduced motion: no slide-in and no refill. Styles: equinox/personas.css. Loads on femc-equinox-game.html after game/menu.js;
   returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. `?nopersonas=1` turns it off. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]nopersonas=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');
  const D = () => W.FEMC_BATTLE_DATA || {};
  const pick = {}; let lastWho = null;
  let byName = null;
  function skillByName(n) {
    if (!byName) { byName = {}; const S = D().skills || {}; Object.keys(S).forEach(id => { if (S[id] && S[id].name && !byName[S[id].name]) byName[S[id].name] = S[id]; }); }
    return byName[n] || null;
  }
  const costTxt = s => (s && s.cost ? (s.cost.sp ? `${s.cost.sp} SP` : s.cost.hp ? `${s.cost.hp}% HP` : '') : '');
  const MAXES = { HP: 160, SP: 110 };

  function bars(stats, grow) {
    const spans = Array.from(stats.querySelectorAll(':scope > span'));
    const val = sp => +(((sp.querySelector('b') || {}).textContent || '0').replace(/[^\d.]/g, '')) || 0;
    const five = spans.filter(sp => !MAXES[((sp.querySelector('small') || {}).textContent || '').trim()]).map(val);
    const top5 = Math.max(0, ...five), cap5 = top5 >= 20 ? Math.ceil((top5 + 1) / 10) * 10 : 20;
    const fills = [];
    spans.forEach(sp => {
      const k = ((sp.querySelector('small') || {}).textContent || '').trim(), v = val(sp);
      const cap = MAXES[k] ? Math.max(MAXES[k], Math.ceil(v / 50) * 50) : cap5;
      const w = Math.max(0, Math.min(100, Math.round(v / cap * 100)));
      const i = document.createElement('i'), f = document.createElement('span');
      i.setAttribute('aria-hidden', 'true'); i.appendChild(f); sp.appendChild(i);
      f.style.width = grow ? '0%' : w + '%'; fills.push([f, w]);
    });
    if (grow) requestAnimationFrame(() => requestAnimationFrame(() => fills.forEach(([f, w]) => { f.style.width = w + '%'; })));
  }

  function build(pv) {
    pv.dataset.eqxPp = '1';
    pv.classList.add('eqx-pp');
    const on = pv.querySelector('.g-pv-who .g-who-mini.on'), who = on ? on.dataset.pv : 'solar';
    const grow = who !== lastWho && !still(); lastWho = who;
    pv.insertAdjacentHTML('afterbegin', '<i class="eqx-pp-slab" aria-hidden="true"></i><i class="eqx-pp-dots" aria-hidden="true"></i>');
    const card = pv.querySelector('.g-pv-card'); if (!card) return;
    const stats = card.querySelector(':scope > .g-pv-stats'); if (stats) bars(stats, grow);
    // The right column: everything after the affinities (skills, notes, forms, the Echo panel), in menu.js's order.
    const act = document.activeElement, keep = act && card.contains(act) ? act : null;
    const affs = card.querySelector(':scope > .g-affs'), side = document.createElement('div');
    side.className = 'eqx-pp-side';
    let n = affs ? affs.nextSibling : (stats ? stats.nextSibling : null);
    while (n) { const next = n.nextSibling; side.appendChild(n); n = next; }
    card.appendChild(side);
    if (keep && document.activeElement !== keep) try { keep.focus({ preventScroll: true }); } catch (e) {}
    const chips = side.querySelector('.g-chips');
    if (!chips) return;
    const items = Array.from(chips.querySelectorAll(':scope > li'));
    items.forEach((li, i) => {
      const name = ((li.querySelector('span') || {}).textContent || '').trim(), sk = skillByName(name), c = costTxt(sk);
      li.classList.add('eqx-pp-sk'); li.tabIndex = 0; li.setAttribute('role', 'button'); li.dataset.eqxSk = String(i);
      if (c) { const em = document.createElement('em'); em.textContent = c; li.appendChild(em); }
      li.dataset.desc = li.getAttribute('title') || (sk && sk.desc) || '';
    });
    const slots = (D().skillSlots || 8) + (items.length > (D().skillSlots || 8) ? 1 : 0);
    for (let i = items.length; i < Math.min(slots, items.length + 2); i++) chips.insertAdjacentHTML('beforeend', '<li class="eqx-pp-sk empty" aria-hidden="true"><span>—</span></li>');
    const desc = document.createElement('p'); desc.className = 'eqx-pp-desc'; desc.setAttribute('aria-live', 'polite');
    chips.after(desc);
    const choose = (i, focus) => {
      if (!items.length) { desc.hidden = true; return; }
      i = Math.max(0, Math.min(items.length - 1, i)); pick[who] = i;
      items.forEach((li, k) => { li.classList.toggle('sel', k === i); li.setAttribute('aria-pressed', String(k === i)); });
      desc.textContent = items[i].dataset.desc || '';
      desc.hidden = !desc.textContent;
      if (focus) try { items[i].focus({ preventScroll: false }); } catch (e) {}
    };
    choose(pick[who] || 0);
    chips.addEventListener('click', e => { const li = e.target.closest('.eqx-pp-sk:not(.empty)'); if (li) choose(+li.dataset.eqxSk); });
    chips.addEventListener('focusin', e => { const li = e.target.closest('.eqx-pp-sk:not(.empty)'); if (li && +li.dataset.eqxSk !== pick[who]) choose(+li.dataset.eqxSk); });
    chips.addEventListener('keydown', e => {
      const li = e.target.closest('.eqx-pp-sk:not(.empty)'); if (!li) return;
      const i = +li.dataset.eqxSk;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); choose((i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length, true); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); choose(i); }
    });
  }

  function scan(root) {
    if (!root || !root.querySelector) return;
    const pv = root.querySelector('.g-fm-body .g-pv:not([data-eqx-pp])') || (root.matches && root.matches('.g-fm-body') ? root.querySelector('.g-pv:not([data-eqx-pp])') : null);
    if (pv) build(pv);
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
  }
  watch();
  W.__eqxPersonas = { rescan: () => scan(document) };
})();
