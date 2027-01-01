/* Persona 3: Equinox · Party cards (Dec 1 2026; Kat's pick A "P5X cards" of demo 159, mockups/equinox-ideas/menu-party.html,
   for the menu's Party page and its Equipment page as shown in A).
   - Where: the menu's Party and Equipment pages (game/menu.js partyTab / equipTab, inside the page frame `.g-fm-ov.is-page`).
     A MutationObserver sees each render of `.g-fm-body` and re-arranges what menu.js drew. Nothing is re-rendered and no
     engine file is touched: menu.js's own buttons (with the listeners wireParty / wireEquip put on them) are moved, never
     rebuilt, so every click, data-attribute (data-pm, data-tac, data-eq, data-slot, data-pick, data-refine, data-salvage),
     toast, rule and key ([ ], ←→ on the tabs, Esc) stays menu.js's.
   - Party: `.g-pm-grid` gets `.eqx-pa` and two boxes: `.eqx-pa-row` (the party: Solar first, then by slot; menu.js's
     "In · N" tag or the battle save's order) as four tall slanted cards with an outlined slot number, and `.eqx-pa-bench`
     (everyone else) as grey cards to the side. Open slots show as empty cards while someone waits on the bench. Each card's
     Tactic button rides on it. A red splash sits behind (`i.eqx-pa-splash`).
   - Equipment: `.g-eq` gets `.eqx-pe`, the chosen member's full figure (`.eqx-pe-fig`: equinox/art/poses/<id>-pose-0.webp,
     falling back to their portrait) with their name huge over it, the who-bar as small faces under it, the gear as slanted
     bars and the stats under them (equinox/party.css; the order is CSS only).
   Styles: equinox/party.css. Loads on femc-equinox-game.html after game/menu.js; returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox'. `?noparty=1` turns it off. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]noparty=1/.test((W.location && W.location.search) || '')) return;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const G = () => W.FemcGame;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* ── Kat's card art (Dec 2): equinox/art/partycard/<id>.webp, every card lined up on its face in Solar's 2:3 frame on one
     shared canvas (tools/equinox-menu-art.py, EQX_MENU_ART.partycard: box = the canvas in frame fractions, bot = where each
     picture ends, so a figure drawn smaller than Solar's fades out above its cut edge instead of stopping in a hard line).
     A member without a card keeps menu.js's portrait. Behind each card, their Persona as a red-edged shadow that rises on
     hover / focus (Kat, demo 159). ── */
  const TAKE = { haechan: 1, jihoon: 1, hyein: 1 };
  const PSH = { solar: 'equinox/art/personas/haenim-equinox', haechan: 'equinox/art/personas/dalnim', hanni: 'equinox/art/personas/au-co',
    yunjin: 'equinox/art/personas/bari', hyein: 'equinox/art/personas/jiknyeo', minji: 'equinox/art/personas/theia-equinox', jungwon: 'equinox/art/personas/hyeonmu-equinox',
    jihoon: 'equinox/art/personas/dokkaebi-equinox', akihiko: 'battle/art/personas/polydeuces', yukari: 'battle/art/personas/io', mitsuru: 'battle/art/personas/penthesilea',
    junpei: 'battle/art/personas/hermes', aigis: 'battle/art/personas/palladion', shinjiro: 'equinox/art/personas/castor-equinox', koromaru: 'equinox/art/personas/cerberus-equinox', ken: 'battle/art/personas/nemesis',
    chaewon: 'equinox/art/personas/samseung-concept', sakura: 'equinox/art/personas/uzume-concept', kazuha: 'equinox/art/personas/benzaiten-concept', eunchae: 'equinox/art/personas/gameunjang-concept' };
  // Equinox Act VI (fighters-act6.js): Solar's and Yunjin's awakened Personas behind their cards on Act VI saves (same live gate as their art).
  const PSH6 = { solar: 'equinox/art/personas/haenim-ascendant', yunjin: 'equinox/art/personas/bari-returned', haechan: 'equinox/art/personas/dalnim-umbra' };   // haechan: his moon look (Dec 18)
  function dress(pm) {
    const id = pm.dataset.pm, g = G(), base = (g && g.base) || '', A = W.EQX_MENU_ART || {}, PC0 = A.partycard;
    const al = (W.EQX_ART_ALIAS || {})[id], psh = (al && PSH6[id]) || PSH[id];
    if (psh && !pm.querySelector('.eqx-pa-psh')) pm.insertAdjacentHTML('afterbegin', `<span class="eqx-pa-psh" aria-hidden="true"><img src="${esc(base)}assets/femc/${psh}.webp" alt=""></span>`);
    if (!PC0 || !PC0.cards) return;
    // Act VI's cards (the four girls, the awakened looks) sit on their own canvas: partycard.awake, same frame rules.
    // Dec 22: Solar's worn Equinox look (looks.js EQX_LOOK_ALIAS) on the looks' own canvas, partycard.looks.
    const LK = PC0.looks, lk = (W.EQX_LOOK_ALIAS || {})[id], isLk = !!(lk && LK && LK.cards && LK.cards[lk]);
    const AW = PC0.awake, ak = al || id, PC = isLk ? LK : AW && AW.cards && AW.cards[ak] ? AW : PC0;
    const t = id + '-' + (TAKE[id] || 1), k = isLk ? lk : PC === AW ? ak : PC.cards[t] ? t : PC.cards[id] ? id : null, pic = pm.querySelector('.g-pm-pic');
    if (!k || !pic) return;
    const b = PC.box, e = PC.bot && PC.bot[k], L = k === 'koromaru' ? .015 : .07;
    let fade = '';
    if (e && b[1] + e * (b[3] - b[1]) < .995) { const m = `linear-gradient(#000 ${((e - L) * 100).toFixed(1)}%,transparent ${((e - .005) * 100).toFixed(1)}%)`; fade = `;-webkit-mask:${m};mask:${m}`; }
    pic.classList.add('eqx-pa-pc');
    pic.innerHTML = `<span class="eqx-pa-fr"><img src="${esc(base)}assets/femc/equinox/art/partycard/${esc(k)}.webp?v=${esc((isLk && LK.v) || A.v || 1)}" alt="" style="left:${(b[0] * 100).toFixed(2)}%;top:${(b[1] * 100).toFixed(2)}%;width:${((b[2] - b[0]) * 100).toFixed(2)}%${fade}"></span>`;
  }

  /* ── Party ── */
  function slotOf(wrap) {
    const pm = wrap.querySelector('.g-pm'); if (!pm) return 99;
    if (pm.classList.contains('lead')) return 1;
    const m = /(\d+)/.exec((wrap.querySelector('.g-pm-slot') || {}).textContent || '');
    if (m) return +m[1];
    try { const p = (G().S.battleSave || {}).party || [], i = p.indexOf(pm.dataset.pm); if (i >= 0) return i + 2; } catch (e) {}
    return 50;
  }
  function party(grid) {
    grid.dataset.eqxPa = '1';
    const act = document.activeElement, keep = act && grid.contains(act) ? act : null;
    const wraps = Array.from(grid.querySelectorAll(':scope > .g-pm-wrap'));
    const isIn = w => { const pm = w.querySelector('.g-pm'); return !!pm && (pm.classList.contains('in') || pm.classList.contains('lead')); };
    const row = wraps.filter(isIn).sort((a, b) => slotOf(a) - slotOf(b)), bench = wraps.filter(w => !isIn(w));
    grid.classList.add('eqx-pa');
    const splash = document.createElement('i'); splash.className = 'eqx-pa-splash'; splash.setAttribute('aria-hidden', 'true');
    const R = document.createElement('div'); R.className = 'eqx-pa-row'; R.setAttribute('role', 'group'); R.setAttribute('aria-label', 'In the party');
    const B = document.createElement('div'); B.className = 'eqx-pa-bench'; B.setAttribute('role', 'group'); B.setAttribute('aria-label', 'Bench');
    B.innerHTML = '<h4>Bench <small>drag a card to swap</small></h4>';
    row.forEach((w, i) => {
      w.classList.add('eqx-pa-card');
      const pm = w.querySelector('.g-pm'), no = document.createElement('span');
      no.className = 'eqx-pa-no'; no.setAttribute('aria-hidden', 'true'); no.textContent = String(i + 1);
      pm.insertBefore(no, pm.querySelector('.g-pm-info'));
      dress(pm);
      R.appendChild(w);
    });
    if (bench.length) for (let i = row.length; i < 4; i++) R.insertAdjacentHTML('beforeend', `<div class="eqx-pa-open" aria-hidden="true"><span class="eqx-pa-no">${i + 1}</span><small>Open</small></div>`);
    bench.forEach(w => { w.classList.add('eqx-pa-bc'); B.appendChild(w); });
    grid.appendChild(splash); grid.appendChild(R);
    if (bench.length) grid.appendChild(B); else grid.classList.add('no-bench');
    if (keep && document.activeElement !== keep) try { keep.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ── Drag and drop (Dec 31 2026, Kat: "drag to put characters into your party or switch them"): press a card and move
     past 8px to pick it up; a ghost follows the pointer; drop it on a party card to swap places (a bench member takes that
     slot), on an Open slot or the party row to add, or on the Bench to bench. FemcMenu.partyPlace applies menu.js's own
     rules and re-renders; a plain click still toggles as before. Solar's card never lifts. ── */
  let drag = null;
  function dropTarget(x, y, d) {
    d = d || drag;
    const el = document.elementFromPoint(x, y), grid = d && d.grid;
    if (!el || !grid || !grid.contains(el)) return null;
    const row = grid.querySelector('.eqx-pa-row'), card = el.closest('.eqx-pa-card, .eqx-pa-open');
    if (card && row && row.contains(card)) {
      const i = Array.from(row.children).indexOf(card);
      return i <= 0 ? null : { el: card, to: i - 1 };            // i 0 is Solar
    }
    if (row && row.contains(el)) return { el: row, to: 3 };          // anywhere else in the row: add at the end
    const bench = el.closest('.eqx-pa-bench');
    return bench ? { el: bench, to: -1 } : null;
  }
  function mark(t) {
    if (drag.over && drag.over !== (t && t.el)) drag.over.classList.remove('eqx-pa-over');
    drag.over = t ? t.el : null; if (drag.over) drag.over.classList.add('eqx-pa-over');
  }
  function endDrag(ev, cancel) {
    const d = drag; drag = null;
    if (!d) return;
    document.removeEventListener('pointermove', moveDrag, true);
    document.removeEventListener('pointerup', upDrag, true);
    document.removeEventListener('pointercancel', cancelDrag, true);
    if (!d.live) return;
    if (d.over) d.over.classList.remove('eqx-pa-over');
    d.ghost.remove(); d.wrap.classList.remove('eqx-pa-lifted'); d.grid.classList.remove('eqx-pa-dragging');
    // Swallow the click the browser sends after a drag, so the card doesn't also toggle.
    const eat = e => { e.stopPropagation(); e.preventDefault(); };
    document.addEventListener('click', eat, true); setTimeout(() => document.removeEventListener('click', eat, true), 0);
    if (cancel) return;
    const t = dropTarget(ev.clientX, ev.clientY, d), M = W.FemcMenu;
    if (!t || !M || !M.partyPlace) return;
    const inNow = d.wrap.closest('.eqx-pa-row');
    if (t.to < 0 && !inNow) return;                                  // bench to bench: nothing to do
    M.partyPlace(d.id, t.to);
  }
  function moveDrag(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    const dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
    if (!drag.live) {
      if (dx * dx + dy * dy < 64) return;
      drag.live = true;
      const r = drag.wrap.getBoundingClientRect(), g = drag.wrap.cloneNode(true);
      g.className += ' eqx-pa-ghost'; g.setAttribute('aria-hidden', 'true');
      g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
      drag.ox = drag.x0 - r.left; drag.oy = drag.y0 - r.top;
      drag.grid.appendChild(g); drag.ghost = g;   // inside the grid: party.css's rules and cq units need it
      drag.wrap.classList.add('eqx-pa-lifted'); drag.grid.classList.add('eqx-pa-dragging');
      try { const gm = G(); if (gm && gm.sfx) gm.sfx('femc-hover'); } catch (e) {}
    }
    ev.preventDefault();
    const gr = drag.grid.getBoundingClientRect();
    drag.ghost.style.transform = `translate(${ev.clientX - gr.left - drag.ox}px, ${ev.clientY - gr.top - drag.oy}px) rotate(-4deg) scale(.92)`;
    mark(dropTarget(ev.clientX, ev.clientY));
  }
  function upDrag(ev) { if (drag && ev.pointerId === drag.pid) endDrag(ev, false); }
  function cancelDrag(ev) { if (drag && ev.pointerId === drag.pid) endDrag(ev, true); }
  function downDrag(ev) {
    if (drag || ev.button > 0) return;
    const pm = ev.target.closest && ev.target.closest('.eqx-pa .g-pm[data-pm]');
    if (!pm || pm.dataset.pm === 'solar' || ev.target.closest('.g-pm-tac')) return;
    const wrap = pm.closest('.g-pm-wrap'), grid = pm.closest('.eqx-pa');
    if (!wrap || !grid) return;
    drag = { id: pm.dataset.pm, wrap, grid, pid: ev.pointerId, x0: ev.clientX, y0: ev.clientY, live: false, over: null, ghost: null };
    document.addEventListener('pointermove', moveDrag, true);
    document.addEventListener('pointerup', upDrag, true);
    document.addEventListener('pointercancel', cancelDrag, true);
  }
  document.addEventListener('pointerdown', downDrag, true);
  document.addEventListener('keydown', e => { if (drag && drag.live && e.key === 'Escape') { e.stopPropagation(); endDrag(e, true); } }, true);
  document.addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('.eqx-pa')) e.preventDefault(); }, true);

  /* ── Solar's skill list (menu.js Skills → Skill list; Dec 31 2026, Kat: "the same thing on the skills list", "right clicking
     the skill in my slots would remove it"). Drag a skill from "Every skill she knows" onto a slot (it goes there; one
     already slotted swaps places), a slot onto another slot (swap), or a slot back onto the list (taken out). Right-click a
     filled slot to take it out. FemcMenu.skillDrop applies the engine's own equip rules. The ghost is a small name tag on
     document.body (fixed, styled inline, so it doesn't need the menu's scoped CSS). ── */
  let sd = null;
  function sdTarget(x, y, d) {
    d = d || sd;
    const el = document.elementFromPoint(x, y);
    if (!el || !d || !d.lib.contains(el)) return null;
    const slot = el.closest('.g-lib-slot[data-slot]');
    if (slot) return { el: slot, to: +slot.dataset.slot };
    const all = el.closest('.g-lib-all');
    return all ? { el: all, to: -1 } : null;
  }
  function sdMark(t) {
    if (sd.over && sd.over !== (t && t.el)) sd.over.classList.remove('eqx-sd-over');
    sd.over = t ? t.el : null; if (sd.over) sd.over.classList.add('eqx-sd-over');
  }
  function sdEnd(ev, cancel) {
    const d = sd; sd = null;
    if (!d) return;
    document.removeEventListener('pointermove', sdMove, true);
    document.removeEventListener('pointerup', sdUp, true);
    document.removeEventListener('pointercancel', sdCancel, true);
    if (!d.live) return;
    if (d.over) d.over.classList.remove('eqx-sd-over');
    d.ghost.remove(); d.btn.classList.remove('eqx-sd-lifted'); document.documentElement.classList.remove('eqx-sd-dragging');
    const eat = e => { e.stopPropagation(); e.preventDefault(); };
    document.addEventListener('click', eat, true); setTimeout(() => document.removeEventListener('click', eat, true), 0);
    if (cancel) return;
    const t = sdTarget(ev.clientX, ev.clientY, d), M = W.FemcMenu;
    if (!t || !M || !M.skillDrop) return;
    if (t.to < 0 && d.src.lib) return;                                   // list to list: nothing to do
    M.skillDrop(d.src, t.to);
  }
  function sdMove(ev) {
    if (!sd || ev.pointerId !== sd.pid) return;
    const dx = ev.clientX - sd.x0, dy = ev.clientY - sd.y0;
    if (!sd.live) {
      if (dx * dx + dy * dy < 64) return;
      sd.live = true;
      const g = document.createElement('div'), al = sd.btn.getAttribute('aria-label') || '', nm = sd.src.slot != null && al ? al.replace(/^Slot \d+:\s*/, '') : ((sd.btn.querySelector('b') || sd.btn).textContent || '').replace(/\s*NEW\s*$/, '').trim();
      g.setAttribute('aria-hidden', 'true'); g.textContent = nm;
      g.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:6px 14px;background:#0a0304;color:#f6efe9;' +
        'border:2px solid #d7102c;box-shadow:5px 5px 0 #8f0b1f;font:italic 800 15px/1.1 "Avenir Next Condensed","Barlow Condensed","Arial Narrow",sans-serif;' +
        'letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;transform-origin:0 0';
      document.body.appendChild(g); sd.ghost = g;
      sd.btn.classList.add('eqx-sd-lifted'); document.documentElement.classList.add('eqx-sd-dragging');
      try { const gm = G(); if (gm && gm.sfx) gm.sfx('femc-hover'); } catch (e) {}
    }
    ev.preventDefault();
    sd.ghost.style.transform = `translate(${ev.clientX + 12}px, ${ev.clientY - 14}px) rotate(-4deg)`;
    sdMark(sdTarget(ev.clientX, ev.clientY));
  }
  function sdUp(ev) { if (sd && ev.pointerId === sd.pid) sdEnd(ev, false); }
  function sdCancel(ev) { if (sd && ev.pointerId === sd.pid) sdEnd(ev, true); }
  document.addEventListener('pointerdown', ev => {
    if (sd || drag || ev.button > 0 || !ev.target.closest) return;
    const btn = ev.target.closest('.g-lib .g-lib-sk[data-lib], .g-lib .g-lib-slot[data-slot]'), lib = btn && btn.closest('.g-lib');
    if (!btn || !lib) return;
    const src = btn.dataset.lib ? { lib: btn.dataset.lib } : { slot: +btn.dataset.slot };
    if (src.slot != null && /empty\s*$/i.test(btn.getAttribute('aria-label') || '')) return;   // nothing in that slot to lift
    sd = { btn, lib, src, pid: ev.pointerId, x0: ev.clientX, y0: ev.clientY, live: false, over: null, ghost: null };
    document.addEventListener('pointermove', sdMove, true);
    document.addEventListener('pointerup', sdUp, true);
    document.addEventListener('pointercancel', sdCancel, true);
  }, true);
  document.addEventListener('contextmenu', ev => {
    const btn = ev.target.closest && ev.target.closest('.g-lib .g-lib-slot[data-slot]');
    if (!btn) return;
    ev.preventDefault(); ev.stopPropagation();
    if (/empty\s*$/i.test(btn.getAttribute('aria-label') || '')) return;
    const M = W.FemcMenu; if (M && M.skillDrop) M.skillDrop({ slot: +btn.dataset.slot }, -1);
  }, true);
  document.addEventListener('keydown', e => { if (sd && sd.live && e.key === 'Escape') { e.stopPropagation(); sdEnd(e, true); } }, true);

  /* ── Equipment ── */
  function equip(eq) {
    eq.dataset.eqxPe = '1';
    eq.classList.add('eqx-pe');
    const on = eq.querySelector('.g-pv-who .g-who-mini.on'), id = on ? on.dataset.eq : 'solar';
    const name = ((eq.querySelector('.g-eq-head h2') || {}).firstChild || {}).textContent || (on ? on.title : '');
    const g = G(), base = (g && g.base) || '';
    let face = '';
    try { face = (g.portrait && g.portrait(id, 'neutral')) || ''; } catch (e) {}
    const fig = document.createElement('div');
    fig.className = 'eqx-pe-fig'; fig.setAttribute('aria-hidden', 'true');
    // Dec 31 2026 (Kat: "still shows their old character models on the equipment menu"): the fighter's current battle
    // art (revamp idle frame 0, with Act VI / Solar's worn look from EQX_LOOK_ALIAS, minus the Red Hour -red copy), then
    // the old Nov 23 pose, then the portrait.
    const al = String((W.EQX_LOOK_ALIAS || W.EQX_ART_ALIAS || {})[id] || id).replace(/-red$/, '');
    const RVv = (W.EQX_REVAMP && W.EQX_REVAMP.v) || 20261231;
    const tries = [`${base}assets/femc/equinox/battle/art/revamp/fighters/${al}/idle-0.webp?v=${RVv}`,
      `${base}assets/femc/equinox/art/poses/${id}-pose-0.webp`];
    if (face) tries.push(face);
    fig.innerHTML = `<img src="${esc(tries[0])}" alt=""><span class="nm">${esc(name)}</span>`;
    const img = fig.querySelector('img');
    let at = 0;
    img.addEventListener('error', () => { at++; if (at < tries.length) { if (tries[at] === face) img.classList.add('face'); img.src = tries[at]; } else img.remove(); });
    const splash = document.createElement('i'); splash.className = 'eqx-pa-splash'; splash.setAttribute('aria-hidden', 'true');
    eq.insertBefore(fig, eq.firstChild); eq.insertBefore(splash, fig);
  }

  function scan(root) {
    if (!root || !root.querySelector) return;
    const grid = root.querySelector('.g-fm-body .g-pm-grid:not([data-eqx-pa])') || (root.matches && root.matches('.g-fm-body') ? root.querySelector('.g-pm-grid:not([data-eqx-pa])') : null);
    if (grid) party(grid);
    const eq = root.querySelector('.g-fm-body .g-eq:not([data-eqx-pe])') || (root.matches && root.matches('.g-fm-body') ? root.querySelector('.g-eq:not([data-eqx-pe])') : null);
    if (eq) equip(eq);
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
  W.__eqxParty = { rescan: () => scan(document) };
})();
