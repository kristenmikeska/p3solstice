/* Persona 3: Equinox · What was said (Nov 30 2026; Kat's pick A "Transcript" of demo 133, mockups/equinox-ideas/log.html:
   "i also like what was said a version. would be a great simple addition.").
   The scene log (a scene's Log button, □ on a pad) drawn as a transcript: each spoken line on an angular plate beside the
   speaker's face in a slanted frame (Solar's on the right); her answers are bone plates with a red slash and a "+♪♪" tag (the
   option's notes), the options she passed over crossed out underneath; narration plain italic between; a scene break is a
   thin red rule with the place; texts carry a small "Text" tag. Filters: Everything / Your answers / Only talk. The newest
   line is marked Now and the log opens scrolled to it; the last lines slide in one after another.
   - Wiring: scene.js keeps every entry's data (kind, speaker, face, portrait, choice picked / others / notes; its header
     comment at `const log`) and, when window.FemcSceneLog is set, calls FemcSceneLog.render(entries, inner, info) instead of
     drawing its plain list. This file sets it; Solstice never loads it, so Solstice keeps the list. The log box (`.gs-log`)
     gets `eqx-log` and a header; scene.js still opens / closes it (Esc, ↑↓ scroll, □ / ○ on a pad, the Close button).
   - Styles: equinox/log.css. Reduced motion (or html.eqx-still): no slide. Nothing is saved; nothing in the game is read but
     the entries, G.portrait (Solar's face for an answer with no spoken line) and portraits/place.js (face centres).
   Loads on femc-equinox-game.html after game/scene.js; returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. `?nolog=1`
   turns it off (the plain list again). Debug: window.__eqxLog.render(entries, el) draws entries into any element;
   window.__eqxLog.last is the last entries drawn. */
(function () {
  'use strict';
  if (/[?&]nolog=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');
  const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let filter = 'all';

  // The face, cropped round its centre (place.js cx), like the phone's contact pictures.
  function face(url) {
    const fc = mk('div', 'eql-fc');
    if (!url) { fc.classList.add('none'); return fc; }
    const im = mk('img'); im.alt = ''; im.decoding = 'async'; im.src = url;
    const f = /portraits\/([^/]+)\//.exec(url), cx = f && (W.FEMC_PORTRAIT_PLACE || {})[f[1]]?.[0];
    // Dec 7 2026 (Kat: faces sat unevenly in the boxes): centre the measured face (portraits/logface.js) at the same size in
    // every frame; a portrait not in that list keeps the old top crop.
    const lf = f && (W.FEMC_LOG_FACE || {})[f[1]];
    if (lf) {
      fc.classList.add('lf');
      const place = () => {
        const a = im.naturalWidth / im.naturalHeight || 1, box = fc.clientWidth || 64;
        const h = box * 0.58 / lf[2], w = h * a;
        im.style.width = `${w}px`; im.style.height = `${h}px`;
        im.style.left = `${box / 2 - lf[0] * w}px`; im.style.top = `${box * 0.54 - lf[1] * h}px`;
      };
      if (im.complete && im.naturalWidth) place(); else im.addEventListener('load', place, { once: true });
    } else if (cx != null) im.style.objectPosition = `${(cx * 100).toFixed(1)}% 4%`;
    im.addEventListener('error', () => { im.remove(); fc.classList.add('none'); });
    fc.append(im);
    return fc;
  }
  const solarFace = () => { try { return G()?.portrait?.('solar', 'neutral') || null; } catch (e) { return null; } };
  const gain = n => (n > 0 ? `+${n > 5 ? `♪×${n}` : '♪'.repeat(n)}` : '');

  function row(e, list, i) {
    const k = e.kind || (e.name ? 'line' : 'narration');
    if (k === 'break') {
      const r = mk('div', 'eql-ln eql-brk'); r.dataset.k = 'break';
      r.append(mk('span', '', e.place || ''));
      return r;
    }
    if (k === 'narration' || (!e.name && k !== 'choice')) {
      const r = mk('div', 'eql-ln eql-nar'); r.dataset.k = 'nar';
      const tx = mk('div', 'eql-tx'); tx.append(mk('p', '', e.text)); r.append(mk('div', 'eql-fc none'), tx);
      return r;
    }
    if (k === 'choice') {
      const echo = list[i + 1] && list[i + 1].echo ? list[i + 1] : null;
      const r = mk('div', 'eql-ln eql-me eql-ch'); r.dataset.k = 'ch';
      const tx = mk('div', 'eql-tx'); tx.append(mk('b', '', e.name || 'Solar'));
      const p = mk('p', '', echo ? echo.text : e.picked || e.text);
      const g = gain(e.notes || 0);
      if (g) { const s = mk('span', 'eql-gain', g); s.setAttribute('aria-label', `${e.notes} notes`); p.append(s); }
      tx.append(p);
      if (e.others && e.others.length) { const alt = mk('span', 'eql-alt'); e.others.forEach(o => alt.append(mk('s', '', o))); tx.append(alt); }
      r.append(face(echo && echo.p || solarFace()), tx);
      return r;
    }
    if (e.echo && list[i - 1] && list[i - 1].kind === 'choice') return null; // drawn as the answer above
    const me = !!e.me || e.s === 'solar';
    const r = mk('div', `eql-ln${me ? ' eql-me' : ''}${k === 'text' ? ' eql-txt' : ''}`); r.dataset.k = 'talk';
    const tx = mk('div', 'eql-tx'), b = mk('b', '', e.name);
    if (k === 'text') b.append(mk('i', '', 'Text'));
    tx.append(b, mk('p', '', k === 'text' ? e.body ?? String(e.text).replace(/^\[text\]\s*/, '') : e.text));
    let url = e.p;
    if (url === undefined && k === 'text') { try { url = G()?.portrait?.(me ? 'solar' : e.s, 'neutral') || null; } catch (err) { url = null; } }
    r.append(face(e.sil ? null : url), tx);
    return r;
  }

  function apply(box) {
    box.querySelectorAll('.eql-ln').forEach(n => {
      const k = n.dataset.k;
      n.classList.toggle('hide', filter === 'ch' ? k !== 'ch' : filter === 'talk' ? k === 'nar' || k === 'break' : false);
    });
  }

  function render(entries, el, info) {
    info = info || {};
    api.last = entries;
    const rows = [];
    entries.forEach((e, i) => { const r = row(e, entries, i); if (r) rows.push(r); });
    const calm = still();
    rows.forEach((r, i) => { r.style.setProperty('--d', `${calm ? 0 : Math.max(0, i - rows.length + 8) * 55}ms`); });
    if (rows.length) rows[rows.length - 1].classList.add('now');
    if (!rows.length) rows.push(mk('p', 'eql-empty', 'Nothing yet.'));
    el.classList.add('eql-scroll');
    el.replaceChildren(...rows);
    const box = info.logBox || el.closest('.gs-log');
    if (box) {
      box.classList.add('eqx-log');
      box.classList.toggle('eql-still', calm);
      let head = box.querySelector('.eql-head');
      if (!head) {
        head = mk('div', 'eql-head');
        head.innerHTML = '<div class="eql-title"><small>Log</small><b></b><span></span></div><div class="eql-flt" role="group" aria-label="Show"></div>';
        const flt = head.querySelector('.eql-flt');
        [['all', 'Everything'], ['ch', 'Your answers'], ['talk', 'Only talk']].forEach(([f, label]) => {
          const bt = mk('button', '', label); bt.type = 'button'; bt.dataset.f = f; flt.append(bt);
        });
        flt.addEventListener('click', ev => {
          const bt = ev.target.closest('[data-f]'); if (!bt) return;
          ev.stopPropagation();
          filter = bt.dataset.f; paintFilter(flt); apply(el);
          el.scrollTop = el.scrollHeight;
        });
        box.insertBefore(head, box.firstChild);
      }
      head.querySelector('b').textContent = info.place || 'Scene';
      head.querySelector('.eql-title span').textContent = [info.replay ? 'Theater' : '', info.time || ''].filter(Boolean).join(' · ');
      paintFilter(head.querySelector('.eql-flt'));
      // Lines slide in each time it opens: restart the transition (scene.js unhides the box right after this, so the
      // switch waits a tick; a timer, not a frame, so a background tab never leaves the lines invisible).
      box.classList.remove('eql-on');
      setTimeout(() => { void box.offsetWidth; box.classList.add('eql-on'); }, 20);
    }
    apply(el);
  }
  function paintFilter(flt) { flt.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === filter))); }

  const api = { render, last: null };
  W.FemcSceneLog = { render };
  W.__eqxLog = api;
})();
