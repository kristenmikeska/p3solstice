/* Persona 3: Equinox · New Game+ on the game page (Dec 23 2026; EQUINOX-NGPLUS-PLAN.md §9, Kat: "I trust your picks").
   Loaded only by femc-equinox-game.html, after core.js and cosmetics.js. Nothing here runs in a first playthrough (S.ngp 0).
   - Burdens: the first time a New Game+ save reaches the year (S.phase 'play'), a picker asks which burdens to carry this
     year (S.eqxBurdens = { picked, items, stalker, hour, hard }). Burdens only matter in the Well's descent (battle/descent.js
     reads request.eqx.burdens, sent by config.js request): items = no items or kits in the Well, stalker = the Reaper comes
     twice as fast, hour = the party tires after four floors, hard = Shadows below hit harder. Each one raises EXP and yen
     below by 15%. Picked once a year; Settings never change it (it's a vow).
   - The bottom: once the battle save says the descent's last boss fell (battleSave.eqxDscBeat has 'dsc_super'), S.eqxDsc
     = { bottom: day } is set (config.js ngCarry carries it as eqxDscEver) and the Nadir title (eqx-tt-nadir) is granted, once.
   - The depth line: the sign-out book's facts line (ledger.js) is left alone; S.eqxDepths (config.js) holds each year's
     deepest floor for the Records. Test hook: window.__eqxNgp = { picker(), state() }. Look: the CSS injected below. */
(function () {
  'use strict';
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox' || window.FemcEqxNgp) return;
  const G = () => window.FemcGame;
  const S = () => { try { return G().S; } catch (e) { return null; } };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  const BURDENS = [
    ['items', 'Empty pockets', 'No items and no kits in the descent.'],
    ['stalker', 'Footsteps behind', 'The Reaper finds you twice as fast below.'],
    ['hour', 'The long night', 'The party tires after four floors below.'],
    ['hard', 'Deeper teeth', 'Shadows below hit a fifth harder.']
  ];

  /* ── The Nadir title ── */
  const TITLE = 'eqx-tt-nadir';
  function addTitle() {
    const C = window.FemcCosmetics; if (!C || !C.ITEMS || !C.byId) return null;
    if (!C.byId(TITLE)) C.ITEMS.push({ id: TITLE, kind: 'title', name: 'Nadir Title', r: 'UR', pool: false,
      desc: 'Straight down, as far as down goes. For the bottom of the Well.', title: ['#e9dfd0', '#5a0a12'] });
    return C;
  }
  function bottomCheck() {
    const s = S(); if (!s || !(s.ngp > 0)) return;
    const beat = (s.battleSave && s.battleSave.eqxDscBeat) || [];
    if (!beat.includes('dsc_super')) return;
    if (!s.eqxDsc || typeof s.eqxDsc !== 'object') s.eqxDsc = {};
    if (s.eqxDsc.bottom) return;
    s.eqxDsc.bottom = s.day || 1;
    const C = addTitle();
    try { if (C && C.grantItem) C.grantItem(TITLE); } catch (e) {}
    try { G().toast('perk', 'New look: Nadir Title'); } catch (e) {}
    try { G().saveQuiet(); } catch (e) {}
  }

  /* ── The burden picker ── */
  let open = false;
  function css() {
    if (document.getElementById('eqx-ngp-css')) return;
    const st = document.createElement('style'); st.id = 'eqx-ngp-css';
    st.textContent = `
.eqx-ngp { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(8,2,3,.86); }
.eqx-ngp-box { width: min(560px, 92vw); max-height: 90vh; overflow: auto; padding: 26px 26px 20px; background: #0d0405;
  border: 1px solid #5a1a1e; box-shadow: 0 0 0 1px #000, 0 18px 60px rgba(0,0,0,.7); color: #e9dfd0; font: 15px/1.4 var(--sans, system-ui, sans-serif); }
.eqx-ngp-box h2 { margin: 0 0 4px; font: italic 800 26px/1.1 var(--sans, system-ui, sans-serif); letter-spacing: .02em; color: #ff5a64; }
.eqx-ngp-box p.k { margin: 0 0 16px; color: #b9a89c; font-size: 13.5px; }
.eqx-ngp-box label { display: grid; grid-template-columns: 22px 1fr; gap: 2px 10px; align-items: start; padding: 10px 12px; margin: 0 0 8px;
  border: 1px solid #3a1416; cursor: pointer; }
.eqx-ngp-box label:has(input:checked) { border-color: #a3121f; background: #1a0608; }
.eqx-ngp-box input { margin: 3px 0 0; accent-color: #a3121f; width: 16px; height: 16px; }
.eqx-ngp-box label b { font-weight: 700; }
.eqx-ngp-box label small { grid-column: 2; color: #b9a89c; font-size: 13px; }
.eqx-ngp-box .sum { margin: 12px 0 14px; color: #e8b9ae; font-size: 13.5px; min-height: 1.4em; }
.eqx-ngp-box button { font: 700 15px/1 var(--sans, system-ui, sans-serif); padding: 11px 20px; background: #a3121f; color: #fff4ef; border: 0; cursor: pointer; }
.eqx-ngp-box button:focus-visible { outline: 2px solid #e9dfd0; outline-offset: 2px; }`;
    document.head.appendChild(st);
  }
  function picker(force) {
    const s = S(); if (!s || open) return false;
    if (!force && (!(s.ngp > 0) || s.phase !== 'play' || s.epi || s.eqxBurdens)) return false;
    if (!force && document.querySelector('.gs, .g-datecard, .g-actcard, .gs-rank, .g-main.is-title')) return false;
    css(); open = true;
    const ov = document.createElement('div');
    ov.className = 'eqx-ngp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Burdens');
    ov.innerHTML = `<div class="eqx-ngp-box"><h2>What will you carry down?</h2>
      <p class="k">Burdens weigh only on the Well below its first floor, and each pays back 15% more EXP and yen down there. You choose once, for this whole year.</p>
      ${BURDENS.map(([id, name, d]) => `<label><input type="checkbox" data-b="${id}"><b>${esc(name)}</b><small>${esc(d)}</small></label>`).join('')}
      <p class="sum" aria-live="polite"></p><button type="button" data-go>Carry these</button></div>`;
    document.body.appendChild(ov);
    const sum = ov.querySelector('.sum'), go = ov.querySelector('[data-go]');
    const paint = () => { const n = ov.querySelectorAll('input:checked').length; sum.textContent = n ? `${n} burden${n > 1 ? 's' : ''} · +${n * 15}% EXP and yen below` : 'Nothing extra. You can go down light.'; go.textContent = n ? 'Carry these' : 'Carry nothing'; };
    ov.addEventListener('change', paint); paint();
    // Keys stay here while it's up (the menu and the field never see them).
    const keys = e => { if (!ov.isConnected) return document.removeEventListener('keydown', keys, true); if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); } else e.stopPropagation(); };
    document.addEventListener('keydown', keys, true);
    go.addEventListener('click', () => {
      const s2 = S(); const b = { picked: s2 ? s2.day || 1 : 1 };
      ov.querySelectorAll('input[data-b]').forEach(i => { b[i.dataset.b] = !!i.checked; });
      if (s2) { s2.eqxBurdens = b; try { G().saveQuiet(); } catch (e) {} }
      document.removeEventListener('keydown', keys, true);
      ov.remove(); open = false;
    });
    setTimeout(() => go.focus({ preventScroll: true }), 0);
    return true;
  }

  /* ── Earned outfits (extra 9, a hook only: Kat designs the looks with us). Push { id, when(S) } to FemcEqxNgp.EARNED once a
     look exists in cosmetics ITEMS; it's granted (once, with a toast) the first time when(S) holds in New Game+. Empty today. ── */
  const EARNED = [];
  function earnedCheck() {
    const s = S(), C = window.FemcCosmetics; if (!s || !(s.ngp > 0) || !C || !C.byId || !EARNED.length) return;
    const got = (s.eqxEarned ||= []);
    EARNED.forEach(x => { if (!x || got.includes(x.id) || !C.byId(x.id)) return; let ok = false; try { ok = !!x.when(s); } catch (e) {} if (!ok) return;
      got.push(x.id); try { C.grantItem(x.id); G().toast('perk', `New look: ${C.byId(x.id).name}`); G().saveQuiet(); } catch (e) {} });
  }
  function tick() { try { bottomCheck(); } catch (e) {} try { earnedCheck(); } catch (e) {} try { picker(false); } catch (e) {} }
  addTitle();
  const start = () => {
    try { G().onChange(k => { if (k !== 'toast') setTimeout(tick, 0); }); } catch (e) {}
    setInterval(tick, 2500); // the picker waits for scenes and cards to close; this picks the moment up
    tick();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.FemcEqxNgp = { BURDENS, EARNED, picker, bottomCheck };
  window.__eqxNgp = { picker: () => picker(true), state: () => { const s = S() || {}; return { ngp: s.ngp || 0, burdens: s.eqxBurdens || null, dsc: s.eqxDsc || null, prev: !!s.eqxPrev }; } };
})();
