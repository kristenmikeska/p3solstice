/* Persona 3: Equinox · Equilux in the battle frame (Nov 20 2026): the approved mockup's screen D, "Battle in the Well"
   (mockups/equinox-ui/equilux.html), on battle.js's own DOM. femc-battle.html writes this file (and battle-ui.css) in only
   when its parent page is Equinox, so Solstice and practice never load it. Nothing here changes a fight: it only watches the
   screen battle.js draws and adds pieces beside it (all pointer-events: none).
   - The command dial: a ring with ticks behind the command list that turns with the chosen command, a clock-hand spoke
     pointing at it (the rows themselves stay put, so mouse, keys and controller work exactly as before).
   - HP / SP as rings around each party card's face (HP blood, SP bone), read off the card's own bars.
   - The depth gauge (the dungeon only, never in the field): a shaft filling oxblood to the current floor's depth, the Well's
     blocks marked down it, B<n>F and metres, read off the floor label (B<n>F) and FEMC_BATTLE_DATA's blocks.
   - A pick slams the command's name across the screen.
   - The Well's hub (Nov 30, hub.css): Solar's Equinox figure on the hub when she wears no outfit (battle.js hubFig falls back
     to her Solstice HD poses there); a worn outfit's figure is left as battle.js picked it.
   Motion follows battle.js's own switches: .bt-perf (Performance), .bt-calm (Reduce flashes) and reduced motion. */
(function () {
  'use strict';
  if (window.FemcEquiluxBattle) return;
  let cfg = null;
  try { cfg = window.parent !== window ? window.parent.FEMC_GAME_CONFIG : window.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;
  const root = document.documentElement;
  const D = () => window.FEMC_BATTLE_DATA || {};
  const scaleOf = el => { const m = /scaleX\(([\d.]+)\)/.exec(el?.style.transform || ''); return m ? Math.max(0, Math.min(1, +m[1])) : 1; };
  const quiet = () => root.classList.contains('bt-perf') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── The command dial ── */
  function dial(cmd) {
    const menu = cmd.querySelector('.bt-menu'); if (!menu) return;
    let ring = cmd.querySelector(':scope > .eqx-cdial');
    if (!ring) {
      let tks = '';
      for (let t = 0; t < 72; t++) { const a = t * 5 * Math.PI / 180, r1 = t % 6 ? 45 : 41; tks += `<line x1="${(50 + r1 * Math.sin(a)).toFixed(2)}" y1="${(50 - r1 * Math.cos(a)).toFixed(2)}" x2="${(50 + 47.5 * Math.sin(a)).toFixed(2)}" y2="${(50 - 47.5 * Math.cos(a)).toFixed(2)}"/>`; }
      cmd.insertAdjacentHTML('afterbegin', `<div class="eqx-cdial" aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="r1" cx="50" cy="50" r="49"/><circle class="r2" cx="50" cy="50" r="38"/><g class="tks">${tks}</g></svg><i class="spoke"></i><i class="sec"></i></div>`);
      ring = cmd.querySelector(':scope > .eqx-cdial');
    }
    const items = [...menu.querySelectorAll(':scope > li')], at = items.findIndex(li => li.querySelector('.bt-mi.sel'));
    ring.style.setProperty('--s', Math.max(0, at));
    const sel = at >= 0 ? items[at] : null;
    if (sel) {
      // the spoke points from the ring's centre at the chosen row
      const rr = ring.getBoundingClientRect(), sr = sel.getBoundingClientRect();
      const cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2, tx = sr.left + 10, ty = sr.top + sr.height / 2;
      ring.style.setProperty('--spoke', `${Math.atan2(ty - cy, tx - cx) * 180 / Math.PI}deg`);
      ring.style.setProperty('--len', `${Math.max(20, Math.hypot(tx - cx, ty - cy) - 6)}px`);
    }
  }

  /* ── HP / SP rings on the party cards ── */
  function rings(card) {
    const face = card.querySelector('.face'); if (!face) return;
    let r = card.querySelector(':scope > .eqx-rings');
    if (!r) { card.insertAdjacentHTML('beforeend', '<span class="eqx-rings" aria-hidden="true"><i class="hp"></i><i class="sp"></i></span>'); r = card.querySelector(':scope > .eqx-rings'); }
    const hp = scaleOf(card.querySelector('.bt-bar.hp .f')), sp = scaleOf(card.querySelector('.bt-bar.sp .f'));
    r.style.setProperty('--hp', (hp * 100).toFixed(1));
    r.style.setProperty('--sp', (sp * 100).toFixed(1));
    r.style.left = `${face.offsetLeft - 5}px`; r.style.top = `${face.offsetTop - 5}px`;
    r.style.width = `${face.offsetWidth + 10}px`; r.style.height = `${face.offsetHeight + 10}px`;
    r.classList.toggle('low', hp > 0 && hp <= .3);
  }

  /* ── The depth gauge ── */
  function depth(scr) {
    const lab = scr.querySelector('.bt-floorlabel b'), m = lab && /^B(\d+)F$/.exec(lab.textContent.trim());
    let g = scr.querySelector(':scope > .eqx-depth');
    if (!m) { g?.remove(); return; }
    const n = +m[1], blocks = (D().blocks || []).filter(b => b.floors && b.floors.length && !b.secret);
    const all = blocks.flatMap(b => b.floors.concat(b.landings || []));
    const max = Math.max(n, ...all, 1), f = n / max;
    const key = `${n}/${max}`;
    if (g && g.dataset.k === key) return;
    const here = blocks.find(b => { const fl = b.floors.concat(b.landings || []); return n >= Math.min(...fl) && n <= Math.max(...fl); });
    // No spoilers: only blocks Solar has reached are named; the next one down is "· · ·", the rest unmarked.
    let next = false;
    const marks = blocks.map(b => {
      const top = Math.min(...b.floors.concat(b.landings || [])), seen = top <= n;
      if (!seen && next) return '';
      if (!seen) next = true;
      return `<span class="blk${b === here ? ' here' : ''}" style="--y:${(top / max).toFixed(4)}">${seen ? String(b.name || '').replace(/[<&]/g, '') : '· · ·'}</span>`;
    }).join('');
    const html = `<span class="hd">${(D().dungeon && D().dungeon.name) || 'The Well'}</span><div class="ticks"></div><div class="shaft"><div class="fill"></div><i class="bub"></i><i class="bub b2"></i><i class="bub b3"></i></div>${marks}<div class="mark"><span class="lv"><b>B${n}F</b><small>−${n * 10} m</small></span><i class="wl"></i></div>`;
    if (!g) { scr.insertAdjacentHTML('beforeend', `<div class="eqx-depth" aria-hidden="true"></div>`); g = scr.querySelector(':scope > .eqx-depth'); }
    g.dataset.k = key; g.style.setProperty('--f', f.toFixed(4)); g.innerHTML = html;
  }

  /* ── A pick slams across the screen ── */
  function slam(word) {
    if (!word || quiet()) return;
    const scr = document.querySelector('.bt-battle'); if (!scr) return;
    scr.querySelectorAll(':scope > .eqx-slam').forEach(x => x.remove());
    const s = document.createElement('div');
    s.className = 'eqx-slam'; s.setAttribute('aria-hidden', 'true');
    const b = document.createElement('b'); b.textContent = `${word}!`; s.appendChild(b);
    scr.appendChild(s); setTimeout(() => s.remove(), 950);
  }
  document.addEventListener('click', e => {
    const mi = e.target.closest?.('.bt-battle .bt-menu.root .bt-mi');
    if (mi && !mi.disabled && !mi.classList.contains('off')) slam(mi.querySelector('span')?.textContent.trim());
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const mi = document.querySelector('.bt-battle .bt-menu.root .bt-mi.sel');
    if (mi && !mi.disabled && !mi.classList.contains('off')) slam(mi.querySelector('span')?.textContent.trim());
  }, true);

  /* ── The hub's figure: her Equinox look unless an outfit is worn (battle.js hubFig's own test: cosmetics battle().pose.solar) ── */
  const EQX_FIG = 'assets/femc/equinox/art/solar/arms-crossed.webp?v=1';
  function hubFig() {
    const img = document.querySelector('#bt-app .bt-hub-ho .bt-hub-fig img');
    if (!img || img.dataset.eqx) return;
    img.dataset.eqx = '1';
    let worn = false;
    try { const L = window.parent.FemcCosmetics.battle(); worn = !!(L && L.pose && L.pose.solar); } catch (e) {}
    if (!worn) img.src = EQX_FIG;
  }

  /* ── Watch the screen ── */
  let q = false;
  function paint() {
    q = false;
    const scr = document.querySelector('#bt-app > .bt-screen'); if (!scr) return;
    hubFig();
    depth(scr);
    const cmd = scr.querySelector('.bt-cmd'); if (cmd) dial(cmd);
    scr.querySelectorAll('.bt-party .bt-card').forEach(rings);
  }
  function start() {
    const app = document.getElementById('bt-app'); if (!app) return;
    new MutationObserver(recs => {
      hubFig(); // at once, before the frame paints, so the Solstice figure never shows
      // our own additions never retrigger a paint
      if (recs.every(r => r.target.closest?.('.eqx-depth, .eqx-cdial, .eqx-rings, .eqx-slam') || [...r.addedNodes].every(n => n.nodeType === 1 && /\beqx-/.test(n.className)) && r.type === 'childList' && !r.removedNodes.length)) return;
      if (!q) { q = true; setTimeout(paint, 40); }
    }).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    addEventListener('resize', () => { if (!q) { q = true; setTimeout(paint, 40); } });
    paint();
  }
  window.FemcEquiluxBattle = { paint };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
