/* Persona 3: Equinox · the descent map (Nov 28 2026; Kat's pick Nov 23, mockups/equinox-ideas/well-map.html, IDEAS.md "The descent
   map", EQUINOX-BATTLE-AUDIT.md "Draw the floor going down"). The Well entrance's Teleport screen drawn as what the Well is: a shaft
   going down, each block reached a band of its own backdrop, and a lantern on a rope that drops to the gate you pick. Below the
   deepest block reached there is only darkness (Kat: no names, no bands, no shapes).
   Loaded only inside Equinox (femc-battle.html's Equinox line, with walk.js). Does nothing unless FEMC_GAME_CONFIG.id is 'equinox'
   (this page's or the parent's).

   battle.js hook (default-off): warpScreen() asks window.FemcWarp.on(list, D); true → FemcWarp.render(api) must return true, or
   battle.js draws the old list (also when anything throws). api: list (tartarus.js gates(), already filtered: the same choices as
   the list), skip (the floor the hub's Enter starts on), topOf(f), guardianBeaten(f), pick(id) (battle.js pickWarp: '' = Back,
   the same sfx / marks / startRun as the list), show, esc, sfx, mark, buttonNav, D, DUN, NAVI.
   Same outcome as the list: every gate in `list` is one button (in the same order), plus Back; nothing else can be picked.
   Blocks above the deepest one shown that have no gate tonight are dark bands with no name; the hub's own start block (skip) is
   named but not a button ("Enter starts here", like the list leaving it out).
   Keys / pad / touch: battle.js buttonNav over the buttons (↑↓ move, Enter / ✕ picks, Esc / ○ = Back; pad.js turns the pad into
   those keys); pointer hover selects, click / tap picks. The lantern follows the selected button (Back pulls it up to the mouth).
   On a pick the lantern finishes its drop (at most ~0.45 s) before the run starts; reduced motion or Performance: no drop, no
   swing, no bubbles, the pick is immediate.
   Art used: bg/eq-well-<n>.webp (each block's band), well-layers eq-well-<n>-title (the panel's card) and -prop-2 (the block's rest
   lamp on its band), bg/eqx-well-shaft.webp (the backdrop, very dim). The lantern and rope are drawn in CSS.
   Test hook: window.__eqxWellMap = false keeps the old list. */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;

  const WL = 'assets/femc/equinox/art/well-layers/';
  const LAY = () => W.EQX_WELL_LAYERS || {};
  const root = document.documentElement;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RMQ.matches || root.classList.contains('bt-perf');
  const DROP_WAIT = 450;   // ms: the longest a pick waits for the lantern
  const blockNo = b => { const m = /eq-well-(\d+)\.webp/.exec((b && b.bg) || ''); return m ? +m[1] : 0; };
  const layer = (n, part, i) => { const L = LAY()[n] && LAY()[n][part]; return L ? `${WL}eq-well-${n}-${part}${i != null ? '-' + i : ''}.webp?v=${L.v}` : ''; };

  function on(list, D) {
    if (W.__eqxWellMap === false) return false;
    if (!Array.isArray(list) || !list.length || !D || !Array.isArray(D.blocks) || !Array.isArray(D.floors)) return false;
    return list.every(f => f && f.id && typeof f.bi === 'number' && D.blocks[f.bi] && D.blocks[f.bi].bg);
  }

  function render(a) {
    const { list, D, esc, DUN = {}, NAVI = {} } = a;
    const skipF = a.skip ? D.floors.find(f => f.id === a.skip) : null;
    let deep = -1;
    list.forEach(f => { if (f.bi > deep) deep = f.bi; });
    if (skipF && skipF.bi > deep && D.blocks[skipF.bi]) deep = skipF.bi;
    const small = f => `${f.ngp ? 'New Game+ · ' : f.secret ? 'A date section · ' : ''}${DUN.up || 'down'} to ${a.topOf(f).label}${a.guardianBeaten(f) ? ' · guardian beaten' : ''}`;
    const bgOf = b => `url(&quot;${esc(b.bg)}&quot;)`;
    const lamp = n => { const s = layer(n, 'prop', 2); return s ? `<img class="lamp" alt="" src="${esc(s)}" loading="lazy" decoding="async">` : ''; };

    let bands = '', k = 0;
    for (let bi = 0; bi <= deep; bi++) {
      const b = D.blocks[bi]; if (!b) continue;
      const n = blockNo(b), gates = list.filter(f => f.bi === bi);
      if (gates.length) {
        gates.forEach(f => {
          bands += `<button type="button" class="bt-btn eqx-wm-blk" data-warp="${esc(f.id)}" data-i="${k++}" aria-label="${esc(`${f.label} · ${f.block}. ${small(f)}`)}">`
            + `<i class="bg" style="background-image:${bgOf(b)}"></i>${lamp(n)}<i class="gate"></i>`
            + `<span class="nm-wrap"><span class="nm">${esc(f.block)}</span></span><span class="fl">${esc(f.label)}</span></button>`;
        });
      } else if (skipF && skipF.bi === bi) {
        bands += `<div class="eqx-wm-blk here"><i class="bg" style="background-image:${bgOf(b)}"></i>${lamp(n)}<i class="gate"></i>`
          + `<span class="nm-wrap"><span class="nm">${esc(b.name || skipF.block)}</span></span><span class="fl">Enter starts here</span></div>`;
      } else {
        bands += '<div class="eqx-wm-blk unk" aria-hidden="true"><i class="gate"></i></div>';   // not reached tonight: no name
      }
    }
    bands += '<div class="eqx-wm-blk void" aria-hidden="true"></div>';
    let bub = '';
    for (let i = 0; i < 9; i++) bub += `<i class="bub" style="left:${8 + i * 5.5}cqw;animation-delay:${(-i * 1.1).toFixed(1)}s"></i>`;

    // ART: a hanging lantern cut-out (transparent, the Well's rest-lamp style) would replace the drawn .lantern; a frayed rope
    // texture for .rope. Both optional; the CSS ones stay as the fallback.
    const el = a.show(`<div class="eqx-wm-stage" data-n="${list.length}">
        <i class="eqx-wm-shaftbg"></i><div class="ruler"></div>
        <div class="shaft">
          <div class="surface"><span>${esc(DUN.entrance || 'The mouth of the Well')}</span></div>
          <div class="blocks">${bands}</div>
        </div>
        <div class="glow"></div><div class="bubs" aria-hidden="true">${bub}</div><div class="dark"></div>
        <div class="rope"></div><div class="lantern"></div>
        <div class="panel">
          <span class="k">Teleport · ${esc(NAVI.name || 'Fuuka')} can send you ${esc(DUN.up || 'down')}</span>
          <div class="card"><img class="ttl" alt="" hidden><h2 class="pname"></h2></div>
          <div class="meta"><b>Gate</b><span class="pgate"></span><b>Reaches</b><span class="ptop"></span><b class="gb" hidden>Guardian</b><span class="gb" hidden>Beaten</span></div>
          <p class="note">Blocks you’ve reached, from their first floor. Access points still save where you got to.</p>
          <button type="button" class="bt-btn eqx-wm-back" data-warp=""><span>Back</span><small>To the entrance</small></button>
        </div>
        <div class="keys" aria-hidden="true">↑↓ gate · Enter go ${esc(DUN.up || 'down')} · Esc back</div>
        <i class="vig"></i>
      </div>`, 'bt-hub bt-warp eqx-wm');
    const st = el.querySelector('.eqx-wm-stage');
    if (!st) return false;
    const rows = [...st.querySelectorAll('button.eqx-wm-blk')], back = st.querySelector('.eqx-wm-back');
    if (rows.length !== list.length || !back) return false;
    st.classList.toggle('still', still());

    const P = { name: st.querySelector('.pname'), ttl: st.querySelector('.ttl'), gate: st.querySelector('.pgate'), top: st.querySelector('.ptop'), gb: st.querySelectorAll('.gb') };
    const L = st.querySelector('.lantern');
    let cur = -1, busy = false, dropEnd = 0, flickT = 0;
    const place = () => {
      if (!st.isConnected) return;
      const sr = st.getBoundingClientRect();
      // the dark: from the void band's top to the bottom of the stage (over the ruler and bubbles too)
      const v = st.querySelector('.eqx-wm-blk.void'), dk = st.querySelector('.dark');
      if (v && dk) dk.style.top = Math.round(v.getBoundingClientRect().top - sr.top) + 'px';
      let y;
      if (cur >= 0 && rows[cur]) { const r = rows[cur].getBoundingClientRect(); y = r.top - sr.top + r.height / 2; }
      else { const s = st.querySelector('.surface').getBoundingClientRect(); y = s.top - sr.top + s.height * 0.55; }
      const prev = parseFloat(st.style.getPropertyValue('--y')) || 0;
      st.style.setProperty('--y', Math.round(y) + 'px');
      if (Math.abs(prev - y) > 1 && !still()) {
        dropEnd = performance.now() + 900;
        L.classList.remove('flick'); clearTimeout(flickT);
        flickT = setTimeout(() => L.classList.add('flick'), 860);
      }
    };
    let ready = false;   // the first placing waits two frames, so the lantern drops in from the mouth
    const select = (i, force) => {
      if (i === cur && !force) return;
      cur = i;
      rows.forEach((r, j) => r.classList.toggle('sel', j === i));
      st.classList.toggle('at-back', i < 0);
      if (i >= 0) {
        const f = list[i], n = blockNo(D.blocks[f.bi]), t = layer(n, 'title');
        P.name.textContent = f.block;
        P.name.classList.remove('go'); void P.name.offsetWidth; P.name.classList.add('go');
        if (t) { P.ttl.src = t; P.ttl.hidden = false; } else { P.ttl.hidden = true; P.ttl.removeAttribute('src'); }
        P.gate.textContent = f.label + (f.ngp ? ' · New Game+' : f.secret ? ' · a date section' : '');
        P.top.textContent = a.topOf(f).label;
        P.gb.forEach(x => { x.hidden = !a.guardianBeaten(f); });
      }
      if (ready) place();
    };
    const go = id => {
      if (busy) return;
      busy = true;
      ready = true;
      if (id) { const i = list.findIndex(f => f.id === id); if (i >= 0) select(i); }
      else select(-1);
      st.classList.add('going');
      const wait = still() ? 0 : Math.max(0, Math.min(DROP_WAIT, dropEnd - performance.now()));
      const fire = () => { if (st.isConnected) a.pick(id); };
      if (wait > 0) setTimeout(fire, wait); else fire();
    };
    rows.forEach((r, i) => r.addEventListener('click', () => go(list[i].id)));
    back.addEventListener('click', () => go(''));
    // buttonNav marks the selected button `.on` (keys, pad, hover); the lantern follows that.
    const watch = new MutationObserver(() => {
      if (!st.isConnected) { watch.disconnect(); return; }
      if (busy) return;
      const i = rows.findIndex(r => r.classList.contains('on'));
      if (i >= 0) select(i); else if (back.classList.contains('on')) select(-1);
    });
    rows.concat(back).forEach(b => watch.observe(b, { attributes: true, attributeFilter: ['class'] }));
    const onResize = () => { if (!st.isConnected) { W.removeEventListener('resize', onResize); return; } st.classList.toggle('still', still()); place(); };
    W.addEventListener('resize', onResize);

    select(0, true);
    a.buttonNav(el, { back: () => go(''), start: 0 });
    requestAnimationFrame(() => requestAnimationFrame(() => { ready = true; place(); }));   // after the first paint
    a.mark('warp-map');
    return true;
  }

  W.FemcWarp = { on, render };
})();
