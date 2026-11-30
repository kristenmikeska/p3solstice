/* Persona 3: Equinox · the date box (Nov 30 2026; Kat's pick A "Reload strip" of demo 115, mockups/equinox-ideas/hud.html).
   The field HUD's date corner (game/ui.js paintHud, solstice-hud.css, plus the 24-hour dial equinox/ui.js adds beside it),
   decorated after every paint (MutationObserver on .g-hud), never rebuilt:
   - the moon (.g-moon) grows behind the date numbers: today's real phase (core.js moon), and when the day changes its shape
     morphs from the phase it showed to the new one instead of jumping; a full moon glows; the tip "Waxing Gibbous · full moon
     in 4 days" sits small under the box (the moon's own title / aria-label are unchanged);
   - the weather (.g-wx, still the forecast button) is a slanted tile whose icon moves: the sun's rays turn, clouds drift, rain
     and snow fall, lightning flickers, fog sways. The icon is equinox/icons.js's cut-paper one (FemcEqxIcons) when that file
     is on the page, else a drawing of its own in the same palette; the key comes from the day's weather level / kind;
   - the part of the day: a slanted ribbon of the day's parts (core.js slotsFor + slotName, so day-off days show their own
     four) slides along under a bone bar to the part it is now; a red wipe crosses the box when it changes. The engine's
     .g-slot stays in the box with its text (read by tests and wrong.js) but is visually hidden; if anything changes its text
     (wrong.js's wrong slot), the ribbon's bar shows the same words;
   - the Dark Hour (the late slot, .g-hud.dark): the ribbon turns blood red, the date glitches, the moon swells, and every
     moving thing in the box freezes where it is.
   Every class and text the game and tests read (.g-date, .g-slot, .g-yen, .g-moon, .g-wx, [data-ui], [data-n]) stays.
   Reduced motion / html.eqx-still: no loops, no slide, the moon just changes. eqx-calm: no glitch. Nothing is saved; no engine
   file is touched. Loads on femc-equinox-game.html after game/ui.js and equinox/ui.js (and after equinox/icons.js if present);
   returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. Look: equinox/hud.css. `?nohud=1` turns it off.
   Debug: window.__eqxHud.repaint() redecorates now; .moon(p) shows phase p (0 new, .5 full). */
(function () {
  'use strict';
  if (window.__eqxHud) return;
  if (/[?&]nohud=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, root = document.documentElement;
  const RM = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RM.matches || root.classList.contains('eqx-still');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const busy = () => !!document.querySelector('.g-datecard, .eqx-time');
  const whenClear = fn => { const go = () => (busy() ? setTimeout(go, 200) : fn()); go(); };

  /* ── The moon: the lit part from the phase (0 new, .5 full), the terminator an ellipse ── */
  function moonPath(p) {
    const r = 18, c = 20;
    p = ((p % 1) + 1) % 1;
    if (p < .004 || p > .996) return '';
    const k = Math.abs(Math.cos(2 * Math.PI * p)) * r, wax = p < .5;
    const outer = wax ? 1 : 0, term = wax ? (p < .25 ? 0 : 1) : (p > .75 ? 1 : 0);
    return `M${c} ${c - r}A${r} ${r} 0 0 ${outer} ${c} ${c + r}A${k.toFixed(2)} ${r} 0 0 ${term} ${c} ${c - r}Z`;
  }
  const moonSvg = p => `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle class="dk" cx="20" cy="20" r="18"/><path class="lt" d="${moonPath(p)}"/></svg>`;
  let shownP = null, raf = 0;
  function paintMoon(el, p) { const path = el.querySelector('path.lt'); if (path) path.setAttribute('d', moonPath(p)); else el.innerHTML = moonSvg(p); }
  function tweenMoon(el, to) {
    cancelAnimationFrame(raf);
    if (shownP == null || still() || Math.abs(shownP - to) < .001) { shownP = to; paintMoon(el, to); return; }
    paintMoon(el, shownP);
    whenClear(() => {
      if (!el.isConnected) { shownP = to; return; }
      let from = shownP, end = to;
      if (end < from - .5) end += 1; // forward through the new moon
      if (end > from + .5) from += 1;
      const t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / 1100), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        shownP = (from + (end - from) * e) % 1;
        if (el.isConnected) paintMoon(el, shownP);
        if (k < 1 && el.isConnected) raf = requestAnimationFrame(step); else shownP = to;
      };
      raf = requestAnimationFrame(step);
    });
  }

  /* ── Weather that moves ── */
  const WXK = { clear: 'clear', overcast: 'cloudy', cloudy: 'cloudy', fog: 'fog', drizzle: 'drizzle', rain: 'rain', storm: 'storm', light: 'snow', snow: 'snow', heavy: 'heavy' };
  const CL = '<g class="drift"><path class="cl" d="M11 25h18a6.5 6.5 0 0 0 .8-13 9.5 9.5 0 0 0-18 2.4A5.4 5.4 0 0 0 11 25z"/></g>';
  function drops(n, kind) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = 12 + i * (16 / Math.max(1, n - 1));
      s += kind === 'dr' ? `<line class="dr" x1="${x}" y1="28" x2="${x - 1.4}" y2="32" style="animation-delay:-${(i * .31).toFixed(2)}s"/>`
        : `<circle class="sn" cx="${x}" cy="29" r="1.5" style="animation-delay:-${(i * .7).toFixed(2)}s"/>`;
    }
    return s;
  }
  function drawWx(k) {
    let b = '';
    if (k === 'clear') {
      let r = '';
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; r += `<line class="ray" x1="${(20 + 11 * Math.cos(a)).toFixed(1)}" y1="${(20 + 11 * Math.sin(a)).toFixed(1)}" x2="${(20 + 16 * Math.cos(a)).toFixed(1)}" y2="${(20 + 16 * Math.sin(a)).toFixed(1)}"/>`; }
      b = `<g class="rays">${r}</g><circle class="sun" cx="20" cy="20" r="7.5"/>`;
    } else if (k === 'cloudy') b = '<g class="drift" style="animation-delay:-2s"><path class="cl2" d="M20 19h12a4.5 4.5 0 0 0 .5-9 6.5 6.5 0 0 0-12.4 1.6A3.7 3.7 0 0 0 20 19z"/></g>' + CL;
    else if (k === 'drizzle') b = CL + drops(2, 'dr');
    else if (k === 'rain') b = CL + drops(4, 'dr');
    else if (k === 'storm') b = CL + drops(3, 'dr') + '<path class="bolt" d="M21 22l-5 8h4.5l-1.6 7 6.6-9.6h-4.6l1.8-5.4z"/>';
    else if (k === 'snow') b = CL + drops(4, 'sn');
    else if (k === 'heavy') b = CL + drops(6, 'sn');
    else if (k === 'fog') b = CL.replace('class="drift"', 'class="drift" transform="translate(0,-4)"') + '<line class="fg" x1="6" y1="27" x2="34" y2="27"/><line class="fg" x1="9" y1="32" x2="31" y2="32"/><line class="fg" x1="13" y1="37" x2="27" y2="37"/>';
    return `<svg class="eqh-wxd" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${b}</svg>`;
  }
  const wxHtml = k => (W.FemcEqxIcons && W.FemcEqxIcons.html ? W.FemcEqxIcons.html(k, 'eqi-wx') : '') || drawWx(k);

  /* ── The ribbon ── */
  let last = null; // { day, slot, k } of the last decorated paint
  function ribbon(day, g, S, i0) {
    let ids = [];
    try { ids = (g.slotsFor ? g.slotsFor(i0) : null) || g.SLOT_ORDER || []; } catch (e) { ids = []; }
    ids = ids.slice();
    if (ids.indexOf(S.slot) < 0) ids.push(S.slot);
    const k = ids.indexOf(S.slot);
    const name = id => { try { return g.slotName(id, i0); } catch (e) { return id; } };
    const strip = document.createElement('div');
    strip.className = 'eqh-strip';
    strip.setAttribute('aria-hidden', 'true');
    strip.innerHTML = `<i class="mark"></i><div class="rail">${ids.map((id, n) => `<span${n === k ? ' class="on"' : ''}>${esc(name(id))}</span>`).join('')}</div>`;
    const when = day.querySelector('.g-when');
    if (when) when.after(strip); else day.appendChild(strip);
    const rail = strip.querySelector('.rail');
    // Slide from where it was (the same day), from the start (a new day), or just sit there.
    let from = k;
    if (last && !still()) from = last.day === S.day ? (last.slot === S.slot ? k : last.k) : 0;
    rail.style.setProperty('--k', String(Math.max(0, Math.min(ids.length - 1, from))));
    if (from !== k) {
      rail.classList.add('hold');
      whenClear(() => {
        if (!rail.isConnected) return;
        void rail.offsetWidth;
        rail.classList.remove('hold');
        rail.style.setProperty('--k', String(k));
        const wipe = document.createElement('i'); wipe.className = 'eqh-wipe'; day.appendChild(wipe);
        setTimeout(() => wipe.remove(), 900);
      });
    }
    // Whatever writes into .g-slot (wrong.js's wrong part of the day) shows on the bar too.
    const slotEl = day.querySelector('.g-slot'), on = rail.children[k];
    if (slotEl && on) {
      const orig = on.textContent;
      new MutationObserver(() => { on.textContent = slotEl.textContent || orig; on.classList.toggle('eqx-wrong', slotEl.classList.contains('eqx-wrong')); })
        .observe(slotEl, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    return k;
  }

  /* ── Decorating one paint ── */
  function decorate() {
    const hud = document.querySelector('.g-hud');
    if (!hud || hud.hidden) return;
    const day = hud.querySelector('.g-hud-day');
    if (!day || day.dataset.eqh) return;
    const g = G(); if (!g || !g.S || !g.dayInfo) return;
    day.dataset.eqh = '1';
    const S = g.S, i0 = g.dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0;
    day.classList.add('eqh');
    // The weather tile
    const wx = day.querySelector('.g-wx');
    if (wx && i.wx) {
      const key = WXK[i.wx.level] || WXK[i.wx.kind] || 'clear';
      wx.classList.add('eqh-wx'); wx.dataset.wxk = key;
      wx.innerHTML = wxHtml(key);
    }
    // The moon behind the date
    const mo = day.querySelector('.g-moon'), m = i.moon || {};
    if (mo) {
      mo.classList.add('eqh-moon');
      mo.classList.toggle('full', !!m.full);
      tweenMoon(mo, m.full ? .5 : (m.phase || 0));
      const tip = document.createElement('div');
      tip.className = 'eqh-mtip'; tip.setAttribute('aria-hidden', 'true');
      tip.innerHTML = m.full ? '<b>Full moon tonight</b>' : `${esc(m.name || '')}${m.days != null ? ` · full moon in <b>${m.days} day${m.days === 1 ? '' : 's'}</b>` : ''}`;
      day.appendChild(tip);
    }
    const k = ribbon(day, g, S, i0);
    last = { day: S.day, slot: S.slot, k };
  }

  function start() {
    const app = document.getElementById('g-app');
    if (!app) return setTimeout(start, 300);
    const mo = new MutationObserver(() => { try { decorate(); } catch (e) {} });
    const watch = () => {
      const hud = app.querySelector('.g-hud'); if (!hud) return false;
      mo.observe(hud, { childList: true, attributes: true, attributeFilter: ['hidden'] });
      try { decorate(); } catch (e) {}
      return true;
    };
    if (!watch()) { const w = new MutationObserver(() => { if (watch()) w.disconnect(); }); w.observe(app, { childList: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  W.__eqxHud = {
    repaint() { const d = document.querySelector('.g-hud .g-hud-day'); if (d) { d.querySelectorAll('.eqh-strip, .eqh-mtip').forEach(x => x.remove()); delete d.dataset.eqh; } decorate(); },
    moon(p) { const el = document.querySelector('.g-hud .g-moon'); if (el) tweenMoon(el, +p || 0); return shownP; }
  };
})();
