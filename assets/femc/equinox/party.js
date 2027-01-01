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
    B.innerHTML = '<h4>Bench</h4>';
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
