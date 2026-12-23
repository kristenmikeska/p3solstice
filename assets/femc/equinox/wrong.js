/* Persona 3: Equinox · wrong days (Nov 23 2026). The data, the rules and every kind are documented in the header of
   assets/femc/equinox/data/wrong-days.js; this file is the behaviour. Loaded only by femc-equinox-game.html, after
   equinox/ui.js (it reads the dials and overlays ui.js draws). Like ui.js it never touches the engine: it watches the DOM and
   swaps a word or a hand for a moment, then puts it back. The only state it writes is S.eqxWrong (which wrong, which day).
   Also here, standing (not a wrong day): the flip phone's battery reads 100% and never drains.
   ?nowrong=1 turns everything here off. Test hook: window.__eqxWrong('<id>') / window.__eqxWrong(). Look: equinox/ui.css. */
(function () {
  'use strict';
  if (window.FemcWrong) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  const W = window.FEMC_EQX_WRONG;
  if (CFG.id !== 'equinox' || !W) return;
  if (/[?&]nowrong=1\b/.test(location.search)) return;
  const G = () => window.FemcGame;
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const still = () => root.classList.contains('eqx-still');
  const BYID = Object.fromEntries(W.list.map(w => [w.id, w]));

  /* ── Seeded rolls: the run id and the day, so a reload gives the same answer ── */
  function roll(...parts) {
    let h = 2166136261;
    const s = parts.join(':');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }
  const S = () => { try { return G().S; } catch (e) { return null; } };
  const dayOf = md => { try { return G().dayOf(md); } catch (e) { return null; } };
  const monthOf = d => { try { return G().dayInfo(d).date.getMonth() + 1; } catch (e) { return 4; } };
  function state() {
    const s = S(); if (!s) return null;
    const w = (s.eqxWrong && typeof s.eqxWrong === 'object') ? s.eqxWrong : (s.eqxWrong = { next: null, armed: null, last: null, shown: [] });
    if (!Array.isArray(w.shown)) w.shown = [];
    return w;
  }
  function gap(d) {
    const [a, b] = W.gaps[monthOf(d)] || [5, 8];
    return a + Math.floor(roll(S().runId || 'run', d, 'gap') * (b - a + 1));
  }
  const inDate = (w, d) => (!w.from || d >= dayOf(w.from)) && (!w.to || d <= dayOf(w.to));

  /* ── Is today a wrong day? Arms one wrong for it (or nothing) ── */
  let forced = null; // __eqxWrong: { id } armed by hand, any day
  function armed() {
    if (forced) return forced;
    const s = S(), w = state(); if (!s || !w) return null;
    const d = s.day;
    if (s.phase !== 'play' || s.epi) return null;
    if (d < dayOf(W.start) || d > dayOf(W.stop)) return null;
    if (w.next == null) w.next = d + gap(d);
    if (d < w.next) return null;
    if (w.armed && w.armed.d === d) return BYID[w.armed.id] || null;
    try { if (G().storyDay(d)) return null; } catch (e) { return null; }
    const lastId = w.last && w.last.id;
    // `need` (Dec 23 2026): a flag the save must have (New Game+'s wrongs need 'ngplus'); `needFn(S)` a test of its own.
    const needOk = x => (!x.need || !!(s.flags || {})[x.need]) && (typeof x.needFn !== 'function' || !!x.needFn(s));
    const pool = W.list.filter(x => x.id !== lastId && inDate(x, d) && !(x.motion && still()) && needOk(x));
    if (!pool.length) return null;
    const tot = pool.reduce((a, x) => a + (x.weight || 1), 0);
    let r = roll(s.runId || 'run', d, 'pick') * tot, pick = pool[0];
    for (const x of pool) { r -= x.weight || 1; if (r < 0) { pick = x; break; } }
    w.armed = { d, id: pick.id };
    return pick;
  }
  function spent(x) {
    if (forced && forced.id === x.id) { forced = null; return; }
    const s = S(), w = state(); if (!s || !w) return;
    w.last = { d: s.day, id: x.id };
    w.shown.push([s.day, x.id]); if (w.shown.length > 40) w.shown.splice(0, w.shown.length - 40);
    w.armed = null;
    w.next = s.day + gap(s.day);
  }
  // Something with the story's weight is on screen: nothing fires over it.
  const busy = () => !!document.querySelector('.gs-rank, .g-actcard, .g-dh, .gs-choices > *, .g-overlay:not(.g-phone-ov), .eqx-time.dark');
  const fieldCalm = () => !busy() && !document.querySelector('.gs, .g-datecard, .g-fm-ov, .g-phone-ov') && !$('.g-hud')?.hidden;
  // One swap and one swap back; the swap back only if nothing repainted in between.
  function blink(el, html, ms, back) {
    if (!el) return false;
    const before = el.innerHTML;
    el.innerHTML = html; el.classList.add('eqx-wrong');
    const mine = el.innerHTML;
    setTimeout(() => { if (el.isConnected && el.innerHTML === mine) el.innerHTML = before; el.classList.remove('eqx-wrong'); back && back(); }, ms);
    return true;
  }

  /* ── The kinds ── */
  function impossibleDate() {
    let i; try { i = G().dayInfo(); } catch (e) { return null; }
    const m = i.date.getMonth() + 1, y = i.date.getFullYear(), last = new Date(y, m, 0).getDate();
    return m === 2 ? `2/${last + 1}` : last === 30 ? `${m}/31` : '2/30';
  }
  const SLOTS = () => { try { return G().D.cal.slots.map(x => x.id); } catch (e) { return ['early', 'morning', 'lunch', 'afternoon', 'after', 'evening', 'late']; } };
  function nextSlotName() {
    const ids = SLOTS().filter(x => x !== 'late'), cur = S()?.slot, k = ids.indexOf(cur);
    if (k < 0 || k >= ids.length - 1) return null;
    try { return G().slotName(ids[k + 1]); } catch (e) { return null; }
  }
  const TIME_WORDS = /^(early morning|morning|daytime|lunchtime|lunch|afternoon|after school|evening|night|late night|dark hour|midnight)$/i;
  const KIND = {
    // the date card's today, or the HUD's date with the card off
    date: {
      card(x, card) {
        const span = card.querySelector('.g-dc-days span:last-child'), bad = impossibleDate();
        if (!span || !bad) return false;
        const small = span.querySelector('small')?.outerHTML || '';
        setTimeout(() => blink(span, `${bad}${small}`, 520), still() ? 250 : 700);
        return true;
      },
      hud(x, hud, first) {
        if (!first) return false;
        let st = {}; try { st = G().settings(); } catch (e) {}
        if (st.dateCard !== false && !forced) return false;
        const b = hud.querySelector('.g-date b'), bad = impossibleDate();
        if (!b || !bad) return false;
        setTimeout(() => { if (fieldCalm()) blink(b, bad, 520); }, 900);
        return true;
      }
    },
    clock: {
      hud(x, hud) {
        const dial = hud.querySelector('.eqx-dial.hud');
        if (!dial || dial.classList.contains('stopped')) return false;
        setTimeout(() => {
          if (!dial.isConnected || !fieldCalm()) return;
          const cls = still() ? 'eqx-rev-still' : 'eqx-rev';
          dial.classList.add(cls); setTimeout(() => dial.classList.remove(cls), 1150);
        }, 2600);
        return true;
      }
    },
    slot: {
      hud(x, hud) {
        const el = hud.querySelector('.g-slot'), name = nextSlotName();
        if (!el || !name || S()?.slot === 'late') return false;
        setTimeout(() => { if (el.isConnected && fieldCalm()) blink(el, name.replace(/[&<>]/g, ''), 900); }, 1800);
        return true;
      }
    },
    // the time-passes overlay overshoots into the next part of the day, then snaps back
    wipe: {
      time(x, ov) {
        if (ov.classList.contains('dark') || still()) return false;
        const word = ov.querySelector('.word'), dial = ov.querySelector('.big .eqx-dial'), name = nextSlotName();
        if (!word || !dial || !name) return false;
        setTimeout(() => {
          if (!ov.isConnected) return;
          const ang = parseFloat(dial.style.getPropertyValue('--ang')) || 0, t = word.textContent;
          dial.style.setProperty('--ang', `${ang + 30}deg`);
          word.textContent = name; word.dataset.t = name;
          setTimeout(() => { if (!ov.isConnected) return; dial.style.setProperty('--ang', `${ang}deg`); word.textContent = t; word.dataset.t = t; }, 520);
        }, 640);
        return true;
      }
    },
    place: {
      scene(x, gs) {
        const span = gs.querySelector('.gs-place span');
        const t = span && span.textContent.trim(); if (!t) return false;
        const parts = t.split(' · '), time = TIME_WORDS.test(parts[0]) ? parts[0] : '';
        const names = (x.names || []).filter(n => t.indexOf(n) < 0);
        if (!names.length) return false;
        const n = names[Math.floor(roll(S()?.runId, S()?.day, 'place') * names.length)];
        return blink(span, [time, n].filter(Boolean).join(' · ').replace(/[&<>]/g, ''), 1000);
      }
    },
    whisper: {
      scene(x, gs) {
        const span = gs.querySelector('.gs-place span'), t = span ? span.textContent : '';
        if (x.at && !new RegExp(x.at, 'i').test(t)) return false;
        const line = x.lines[Math.floor(roll(S()?.runId, S()?.day, 'line') * x.lines.length)];
        const el = document.createElement('p');
        el.className = 'eqx-whisper'; el.setAttribute('aria-hidden', 'true'); el.textContent = line;
        gs.appendChild(el);
        setTimeout(() => el.classList.add('out'), 5200);
        setTimeout(() => el.remove(), 6400);
        return true;
      }
    },
    ghost: {
      menu(x, ov) {
        const h = ov.querySelector('.g-fmh'), ghost = h && h.querySelector('.eqx-ghost');
        if (!ghost) return false;
        const w = x.words[Math.floor(roll(S()?.runId, S()?.day, 'ghost') * x.words.length)];
        setTimeout(() => {
          if (!ghost.isConnected) return;
          ghost.textContent = w; ghost.classList.add('eqx-wrong');
          setTimeout(() => {
            ghost.classList.remove('eqx-wrong');
            if (ghost.isConnected && ghost.textContent === w) ghost.textContent = h.querySelector('.g-fmh-list li.sel .g-fmh-it > span')?.textContent || '';
          }, 900);
        }, 700);
        return true;
      }
    },
    forecast: {
      phone(x, ov) {
        const lis = ov.querySelectorAll('.g-ph-wx ol li:not(.today)');
        const li = lis[Math.min(2, lis.length - 1)];
        if (!li) return false;
        li.classList.add('eqx-blank');
        li.innerHTML = '<b>—</b>';
        return true;
      }
    }
  };

  /* ── Triggers: each screen asks the armed wrong whether it has something to do here ── */
  function tryFire(where, el, extra) {
    const x = armed(); if (!x) return false;
    const k = KIND[x.kind], fn = k && k[where];
    if (!fn) return false;
    let ok = false; try { ok = fn(x, el, extra); } catch (e) { ok = false; }
    if (ok) spent(x);
    return ok;
  }
  let hudDay = null;
  function onHud() {
    const hud = $('.g-hud'); if (!hud || hud.hidden) return;
    const s = S(); if (!s) return;
    const first = hudDay !== s.day; hudDay = s.day;
    // let the screens a paint leads into (a scene, the date card) come up first
    setTimeout(() => { if (fieldCalm()) tryFire('hud', hud, first); }, 400);
  }
  function onScene(gs) {
    if (gs.classList.contains('gs-replay')) return;
    if (/·\s*(Rank\s*\d+|MAX)\s*$/i.test(gs.getAttribute('aria-label') || '')) return;
    setTimeout(() => { if (gs.isConnected && !busy()) tryFire('scene', gs); }, 1400);
  }
  function onPhone(ov) {
    const go = () => { if (ov.isConnected && ov.querySelector('.g-ph-wx')) tryFire('phone', ov); };
    go();
    new MutationObserver(go).observe(ov, { childList: true, subtree: true });
    batt(ov);
  }
  // The battery, standing: always full.
  function batt(ov) {
    const top = ov.querySelector('.g-ph-top');
    if (!top || top.querySelector('.eqx-batt')) return;
    top.insertAdjacentHTML('beforeend', '<i class="eqx-batt" aria-hidden="true"><i></i>100%</i>');
  }

  function start() {
    const app = document.getElementById('g-app'); if (!app) return;
    const hudMo = new MutationObserver(onHud);
    const watch = () => { const hud = app.querySelector('.g-hud'); if (!hud) return false; hudMo.observe(hud, { childList: true, attributes: true, attributeFilter: ['hidden'] }); onHud(); return true; };
    if (!watch()) { const w = new MutationObserver(() => { if (watch()) w.disconnect(); }); w.observe(app, { childList: true }); }
    const each = n => {
      if (n.nodeType !== 1) return;
      const c = n.classList;
      if (c.contains('gs')) onScene(n);
      else if (c.contains('g-datecard')) { if (!busy()) tryFire('card', n); }
      else if (c.contains('eqx-time')) tryFire('time', n);
      else if (c.contains('g-fm-ov')) setTimeout(() => { if (n.isConnected && n.querySelector('.g-fmh')) tryFire('menu', n); }, 60);
      else if (c.contains('g-phone-ov')) onPhone(n);
    };
    document.querySelectorAll('body > .g-phone-ov').forEach(each);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  }

  // Test hook: arm a wrong now (any day, no rules) and fire it at once where its screen is up.
  window.__eqxWrong = id => {
    if (id == null) return { state: state(), armed: forced || (state() && state().armed) };
    const x = BYID[id]; if (!x) return `no such wrong: ${id}`;
    forced = x;
    const k = KIND[x.kind];
    const now = (k.card && $('.g-datecard') && tryFire('card', $('.g-datecard'))) ||
      (k.scene && $('body > .gs') && tryFire('scene', $('body > .gs'))) ||
      (k.menu && $('body > .g-fm-ov .g-fmh') && tryFire('menu', $('body > .g-fm-ov'))) ||
      (k.phone && $('body > .g-phone-ov .g-ph-wx') && tryFire('phone', $('body > .g-phone-ov'))) ||
      (k.hud && $('.g-hud') && !$('.g-hud').hidden && tryFire('hud', $('.g-hud'), true));
    return now ? `fired ${id}` : `armed ${id} (fires when its screen comes up)`;
  };
  window.FemcWrong = { armed, state };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
