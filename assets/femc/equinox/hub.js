/* Persona 3: Equinox · the Well's hub, take A "Red thread" of demo 162 (mockups/equinox-ideas/menu-well-card.html; Kat approved
   it Dec 2 2026 with her final layout). equinox/hub.css draws it; this file only adds the pieces CSS can't, on battle.js
   hoHub()'s own screen (.bt-hub.bt-hub-ho), right after it is drawn (a MutationObserver, before the frame paints):
   - Kat's hub art (EQUINOX-ART-TODO 68, EQX_MENU_ART.hub / geo from art/menu/index.js): the backdrop with her cracked glass laid on
     its struck point (.eqh-hart), THE WELL as her cut-out letters (img.eqh-word in the h1; the words stay for screen readers),
     Solar's hub figure (only when she wears no outfit: battle.js hubFig's own test, cosmetics battle().pose.solar; a worn outfit
     keeps battle.js's pick), the card and the pin (CSS variables --eqh-card-bg / --eqh-pin-bg and the card's strip / hole).
   - The title block: the kicker and the h1 moved into .eqh-title (so they turn together, as the demo's .title).
   - The command plates: each button's own words wrapped in .eqh-pt (they turn with the bar's slant together).
   - The card's header line (.eqh-head: "Tonight" and the stopped clock at 00:00) and, on each party row, HP and SP bars with
     numbers from the real party (FemcBattle.partyNow(): tonight's carried HP / SP, else full).
   - The vignette and grain over the screen (.eqh-vig, .eqh-grain).
   Nothing else changes: every button, data-go hook, key (↑↓, Enter, Esc settings, M menu), pad and mouse path is battle.js's.
   Loaded by femc-battle.html only inside an Equinox game, so Solstice and practice never run it. ?nohub162=1 turns it off. */
(function () {
  'use strict';
  if (window.FemcEqxHub) return;
  let cfg = null;
  try { cfg = window.parent !== window ? window.parent.FEMC_GAME_CONFIG : window.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;
  if (/[?&]nohub162=1/.test(location.search)) return;
  document.documentElement.classList.add('eqh-on');

  const ART_DIR = 'assets/femc/equinox/art/hub/';
  const OWN_FIG = 'assets/femc/equinox/art/solar/arms-crossed.webp?v=1'; // before Kat's hub figure, and if it's missing
  let MA = null;
  try { MA = window.parent.EQX_MENU_ART || null; } catch (e) {}
  if (!MA && !window.EQX_MENU_ART) {
    const s = document.createElement('script'); s.src = 'assets/femc/equinox/art/menu/index.js?v=1';
    s.onload = () => { MA = window.EQX_MENU_ART || null; const scr = document.querySelector('#bt-app .bt-hub-ho'); if (scr) { delete scr.dataset.eqh; dress(scr); } };
    document.head.appendChild(s);
  }
  const art = () => MA || window.EQX_MENU_ART || {};
  const url = name => `${ART_DIR}${name}.webp?v=${art().v || 1}`;
  // CSS variables holding url() resolve against the stylesheet that uses them (hub.css), so they get the full address.
  const abs = name => new URL(url(name), document.baseURI).href;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function worn() {
    try { const L = window.parent.FemcCosmetics.battle(); return !!(L && L.pose && L.pose.solar); } catch (e) { return false; }
  }
  function party() {
    try { return window.FemcBattle && window.FemcBattle.partyNow ? window.FemcBattle.partyNow() : null; } catch (e) { return null; }
  }
  const bar = (k, v, m) => `<span class="eqh-bar ${k}"><b>${k.toUpperCase()}</b><i><u style="width:${m ? Math.round(Math.max(0, Math.min(1, v / m)) * 100) : 0}%"></u></i><em>${v}/${m}</em></span>`;

  function dress(scr) {
    if (scr.dataset.eqh) return;
    scr.dataset.eqh = '1';
    const H = art().hub || {}, G = art().geo || {};
    scr.classList.add('eqh');
    // The backdrop and cracks share one 16:9 box that covers the screen, so the cracks stay on the backdrop's struck point.
    if (H.backdrop) {
      const d = G.backdrop && G.cracks && H.cracks ? [G.backdrop[0] - G.cracks[0], G.backdrop[1] - G.cracks[1]] : [0, 0];
      scr.insertAdjacentHTML('afterbegin', `<div class="eqh-hart" aria-hidden="true" style="--crx:${(d[0] * 100).toFixed(2)}%;--cry:${(d[1] * 100).toFixed(2)}%"><img alt="" src="${url('backdrop')}">${H.cracks ? `<img class="hcr" alt="" src="${url('cracks')}">` : ''}</div>`);
      scr.classList.add('eqh-art');
    }
    const c = G.card;
    if (H.card && c && c.strip) {
      scr.style.setProperty('--eqh-card-bg', `url("${abs('card')}") 0 0 / 100% 100% no-repeat`);
      scr.style.setProperty('--cst', c.strip[0]); scr.style.setProperty('--csh', c.strip[1] - c.strip[0]);
      scr.classList.add('eqh-card');
    }
    if (H.pin && H.card && c && c.hole) {
      scr.style.setProperty('--eqh-pin-bg', `url("${abs('pin')}") 50% 100% / contain no-repeat`);
      scr.style.setProperty('--chx', c.hole[0]); scr.style.setProperty('--chy', c.hole[1]);
      scr.classList.add('eqh-pin');
    }

    // The title: kicker, THE WELL, Tonight's descent, turning together.
    const copy = scr.querySelector('.bt-hub-copy'), k = copy && copy.querySelector(':scope > .bt-kicker'), h1 = copy && copy.querySelector(':scope > h1');
    if (copy && h1) {
      const t = document.createElement('div'); t.className = 'eqh-title';
      copy.insertBefore(t, copy.firstChild);
      if (k) t.appendChild(k);
      t.appendChild(h1);
      if (H.title) {
        [...h1.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) { const s = document.createElement('span'); s.className = 'eqh-sr'; s.textContent = n.textContent; h1.replaceChild(s, n); } });
        h1.insertAdjacentHTML('afterbegin', `<img class="eqh-word" alt="" src="${url('title')}">`);
      } else scr.classList.add('eqh-noword');
    }

    // The command plates: the word and its grey line in one piece that follows the bar's slant.
    scr.querySelectorAll('.bt-hub-menu .bt-btn').forEach(b => {
      if (b.querySelector(':scope > .eqh-pt')) return;
      const w = document.createElement('i'); w.className = 'eqh-pt';
      while (b.firstChild) w.appendChild(b.firstChild);
      b.appendChild(w);
    });

    // Solar: Kat's hub figure in her own look.
    const img = scr.querySelector('.bt-hub-fig img');
    const look = window.FemcEqxLooks && window.FemcEqxLooks.hubFig(); // Dec 22: her worn Equinox look's HD arms-crossed (looks.js)
    if (img && look) { img.src = look; scr.classList.add('eqh-own', 'eqh-look'); }
    else if (img && !worn()) { img.src = H.solar ? url('solar') : OWN_FIG; scr.classList.add('eqh-own'); }

    // The card: its header line, then HP / SP bars on each party row (roster order, Solar first in partyNow()).
    const card = scr.querySelector('.bt-solar');
    if (card && !card.querySelector(':scope > .eqh-head')) card.insertAdjacentHTML('afterbegin', '<div class="eqh-head" aria-hidden="true"><b>Tonight</b><span class="eqh-clock"><i></i>00:00</span></div>');
    const P = party();
    if (P) {
      scr.querySelectorAll('.bt-hub-party > span').forEach((row, i) => {
        const u = P[i + 1]; if (!u || row.querySelector('.eqh-bars')) return;
        row.insertAdjacentHTML('beforeend', `<span class="eqh-bars" aria-label="${esc(`HP ${u.hp} of ${u.maxHp}, SP ${u.sp} of ${u.maxSp}`)}">${bar('hp', u.hp, u.maxHp)}${bar('sp', u.sp, u.maxSp)}</span>`);
      });
    }
    scr.insertAdjacentHTML('beforeend', '<i class="eqh-vig" aria-hidden="true"></i><i class="eqh-grain" aria-hidden="true"></i>');
  }

  function look() { const scr = document.querySelector('#bt-app .bt-hub.bt-hub-ho'); if (scr) dress(scr); }
  function start() {
    const app = document.getElementById('bt-app'); if (!app) return;
    new MutationObserver(look).observe(app, { childList: true, subtree: false });
    look();
  }
  window.FemcEqxHub = { dress: look };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
