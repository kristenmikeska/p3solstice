/* Persona 3: Equinox · Equilux in game (Nov 20 2026; Kat: "The UI and menus still feel like repeats of Solstice").
   The approved mockup (mockups/equinox-ui/equilux.html, screens B-E) brought into the real game as an Equinox-only layer.
   Loaded only by femc-equinox-game.html, after the engine. It never forks menu.js / ui.js / scene.js: it watches the DOM
   they render and adds Equinox's pieces beside it (every class, data hook and text the tests read stays as it was).
   Its look is in equinox/ui.css.
   - The clock (the signature): a 24-hour dial (18:00 at the top, the day half on the left, the night half on the right) with a
     ticking second hand, in the field HUD's date box, the menu screen's date box, the pages' heads and the date card. Its hand
     always turns forward to the part of the day; the Dark Hour stops it.
   - B, the menu screen: the chosen row's echo (data-t), a ripple under it, a ghost word for the chosen entry that sinks in,
     the guide line ticking in; grain, a scanline and a breathing vignette on the menu and its pages.
   - C, dialogue: the name tag swings in like a hand, each new line sinks in with a red glow, the speaker shivers in.
   - E, time passes: when the part of the day changes, the clock hand sweeps round and drags the new backdrop in (the old one
     is wiped away behind the hand), the part of the day sinks in under a big dial. The Dark Hour stops the clock: red, rings,
     a shudder, a glitching word.
   Motion: <html class="eqx-still"> (reduced motion, or the game's Performance setting) drops every loop and transition here;
   "eqx-calm" (Reduce flashes) drops the flickers, glitches and shudders. Time passes is skipped when still. */
(function () {
  'use strict';
  if (window.FemcEquilux) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  const G = () => window.FemcGame;
  const root = document.documentElement;
  const reducedMq = matchMedia('(prefers-reduced-motion: reduce)');
  const SIN = d => Math.sin(d * Math.PI / 180), COS = d => Math.cos(d * Math.PI / 180);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const retrigger = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  /* ── Equinox's own first-time tips (Nov 28 2026, sweep 2), through tips.js's FEMC_GAME_TIPS hook: the Solstice tips that
     named Tartarus say the Well, and the systems Equinox added get one tip each the first time they come up. Never a tip for
     the wrong days or the 0:00 call (Kat: no hint). Same rules as every tip: once, never over a scene, Settings → Tips. ── */
  window.FEMC_GAME_TIPS = {
    edit: {
      tartarus: ['The Well', 'Choose who goes down with you. Access points save your progress, and you can come up to rest whenever you need.'],
      cards: [null, 'Every fighter has six card slots. Cards come from the Well and Shuffle Time; Tarot Dust levels them up.'],
      mayoido: [null, 'The dealer trades Moonlit Feathers, Arcana Fragments and odd curios from the Well for Velvet Plumes, a few a week.'],
      wardrobe: null, boutique: null // no Solstice Wardrobe or Boutique in Equinox (Kat, Dec 5 2026); Equinox's own: eqx-wardrobe below
    },
    add: [
      ['eqx-photos', 'The album', 'Time spent with someone leaves a picture in the album by itself: where you were, who was with you, and the date. It sits in People.', '.g-phone-ov .eqx-pa[data-app=photos]'],
      ['eqx-voice', 'Voicemail', 'A call with a tape left a message. Tap it to hear it. Keep up to ten with the star.', '.g-phone-ov .eqx-pa[data-app=calls] .eqx-call-row.has-vm'],
      ['eqx-calls', 'Calls', 'Every call in and out, newest first. Calls you make from a contact card show up here too.', '.g-phone-ov .eqx-pa[data-app=calls]'],
      ['eqx-wardrobe', 'The Wardrobe', 'Her looks, one at a time. Wear one and every screen shows it, fights too. The Wish opens a new look each month; missed ones wait in the Thread Box.', '.g-fm-ov .eqx-wd'],
      ['eqx-thread', 'The Thread', 'Every bond Solar holds, braided into one rope. A bond becomes a strand at rank 7. Lost bonds stay in it.', '.g-fm-ov .eqx-thread'],
      ['eqx-calendar', 'The calendar', 'The arrows step through the year. A star marks a birthday of someone Solar knows, and Coming up lists the next two weeks.', '.g-fm-ov .g-cal .eqx-cal-nav'],
      ['eqx-ledger', 'The sign-out book', 'Each line is a save. Pick one to see the day it was signed, then Save or Load on the right page. Overwritten lines stay crossed out.', '.g-saves-ov.eqx-ledger:not(.out)']
    ]
  };

  /* ── Motion flags, re-read whenever something is drawn (the settings can change mid-game) ── */
  // Grain baked once into a small PNG (Nov 21, Kat noticed lag when choices came up): the SVG feTurbulence noise was
  // re-rasterised on every repaint under a full-screen overlay blend. A plain PNG tile is drawn once and only moved.
  (function bakeGrain() {
    try {
      const n = 160, c = document.createElement('canvas'); c.width = c.height = n;
      const x = c.getContext('2d'), img = x.createImageData(n, n), d = img.data;
      for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255 | 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 40; }
      x.putImageData(img, 0, 0);
      root.style.setProperty('--eq-grain', `url(${c.toDataURL('image/png')})`);
    } catch (e) {}
  })();
  function flags() {
    let st = {};
    try { st = G()?.settings?.() || {}; } catch (e) { st = {}; }
    root.classList.toggle('eqx-still', reducedMq.matches || !!st.perf);
    root.classList.toggle('eqx-calm', !!st.calm);
  }
  const still = () => root.classList.contains('eqx-still');
  flags();
  reducedMq.addEventListener?.('change', flags);

  /* ── The 24-hour dial ── */
  const HOURS = { early: 7.5, morning: 9.5, lunch: 12.5, afternoon: 14.5, after: 16.5, evening: 19.5, late: 24 };
  const angOf = h => ((h - 18) * 15 % 360 + 360) % 360;
  const hourOf = slot => HOURS[slot] ?? 12;
  // The hand only turns forward: the next angle equal to the target, at or after the current one.
  function forward(cur, h) { const a = angOf(h); let t = cur - (((cur % 360) + 360) % 360) + a; if (t < cur - .01) t += 360; return t; }
  function dialSvg(big) {
    let s = '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><circle class="dn" cx="100" cy="100" r="96"/><path class="dd" d="M100 4A96 96 0 0 0 100 196Z"/>';
    for (let k = 0; k < 24; k++) {
      const a = k * 15, r1 = k % 6 ? 87 : 78;
      s += `<line class="tk${k % 6 ? '' : ' M'}" x1="${(100 + r1 * SIN(a)).toFixed(1)}" y1="${(100 - r1 * COS(a)).toFixed(1)}" x2="${(100 + 94 * SIN(a)).toFixed(1)}" y2="${(100 - 94 * COS(a)).toFixed(1)}"/>`;
    }
    s += '<circle class="rim" cx="100" cy="100" r="96"/>';
    if (big) {
      s += '<text class="lb s" x="100" y="62">18</text><text class="lb n" x="138" y="100">24</text><text class="lb s" x="100" y="138">06</text><text class="lb d" x="62" y="100">12</text>';
      [7.5, 12.5, 16.5, 19.5, 24].forEach(h => { const a = angOf(h); s += `<circle class="slot" cx="${(100 + 104 * SIN(a)).toFixed(1)}" cy="${(100 - 104 * COS(a)).toFixed(1)}" r="3.2"/>`; });
    }
    return s + `<g class="hand"><g class="wob"><polygon points="96,104 100,${big ? 18 : 14} 104,104"/></g></g>` +
      `<line class="sec" x1="100" y1="114" x2="100" y2="${big ? 12 : 10}"/><circle class="pv" cx="100" cy="100" r="${big ? 6 : 8}"/></svg>`;
  }
  function dial(cls, ang, big) {
    const d = document.createElement('i'); // not a <span>: scene.js writes the place into '.gs-place span' (Kat saw it twice)
    d.className = `eqx-dial ${cls || ''}`;
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = dialSvg(big);
    d.style.setProperty('--ang', `${ang}deg`);
    return d;
  }
  // Put a dial in, then (next frame) turn its hand to `to`, so the hand visibly ticks round from where it was.
  function turn(d, to) {
    if (still()) { d.style.setProperty('--ang', `${to}deg`); return; }
    void d.getBoundingClientRect();
    setTimeout(() => d.style.setProperty('--ang', `${to}deg`), 40);
  }
  let hand = null; // the HUD's hand angle (cumulative, so it never runs backwards)
  const nowSlot = () => { try { return G().S.slot; } catch (e) { return null; } };
  const handFor = slot => { if (hand == null) hand = angOf(hourOf(slot)); return hand; };

  /* ── The field HUD: the dial beside the date; E, time passes ── */
  let seen = null; // { day, slot } last painted
  function onHud(records) {
    const hud = document.querySelector('.g-hud');
    if (!hud || hud.hidden) return;
    const day = hud.querySelector('.g-hud-day');
    if (!day || day.querySelector('.eqx-dial')) return;
    flags();
    let S; try { S = G().S; } catch (e) { return; }
    const slot = S.slot, from = handFor(slot), to = forward(from, hourOf(slot));
    const d = dial(`hud${slot === 'late' ? ' stopped' : ''}`, from);
    day.classList.add('eqx-has-dial');
    day.appendChild(d);
    hand = to; turn(d, to);
    const cur = { day: S.day, slot };
    if (seen && (seen.slot !== cur.slot || seen.day !== cur.day)) timePasses(seen, cur, from, to, records);
    seen = cur;
  }

  // The backdrop the field showed before this paint (for the wipe): the first .g-bg change in the same batch of records.
  function oldBackdrop(records) {
    const r = (records || []).find(x => x.type === 'attributes' && x.target.classList?.contains('g-bg') && x.attributeName === 'style');
    if (!r) return null;
    const m = /background-image:\s*(url\([^)]*\))/.exec(r.oldValue || '');
    const now = r.target.style.backgroundImage;
    if (!m || !now || now.indexOf(m[1].slice(4, -1).replace(/^["']|["']$/g, '')) >= 0) return null;
    const c = (records || []).find(x => x.type === 'attributes' && x.target === r.target && x.attributeName === 'class');
    return { img: m[1], night: /\bnight\b/.test(c ? c.oldValue || '' : r.target.className) };
  }
  const SLOT_WORD = { early: 'Early Morning', morning: 'Morning', lunch: 'Lunchtime', afternoon: 'Afternoon', after: 'After School', evening: 'Evening', late: 'Dark Hour' };
  function timePasses(prev, cur, from, to, records) {
    if (still()) return;
    let st = {}; try { st = G().settings(); } catch (e) {}
    // A new day: the date card (when it's on) is the morning's own transition.
    if (prev.day !== cur.day && st.dateCard !== false) return;
    if (document.querySelector('.g-datecard')) return;
    const dark = cur.slot === 'late';
    let name = SLOT_WORD[cur.slot] || cur.slot, md = '', wd = '';
    try { const i0 = G().dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0; if (!dark) name = G().slotName(cur.slot, i0) || name; md = i.md; wd = i.dayName || i.day || ''; } catch (e) {}
    document.querySelectorAll('.eqx-time').forEach(x => x.remove());
    const ov = document.createElement('div');
    ov.className = `eqx-time${dark ? ' dark' : ''}`;
    ov.setAttribute('aria-hidden', 'true');
    ov.style.setProperty('--from', `${from % 360}deg`);
    ov.innerHTML = `<div class="veil"></div><div class="dh"><i></i><i></i></div><span class="wh"></span>
      <div class="date"><b>${esc(md)}</b>${esc(wd)}</div><div class="big"></div><div class="word" data-t="${esc(name)}">${esc(name)}</div>`;
    const big = dial('big', from, true);
    ov.querySelector('.big').appendChild(big);
    // The old backdrop, laid over the new one and wiped away behind the hand.
    const old = oldBackdrop(records), stage = document.querySelector('.g-stage');
    let wipe = null;
    if (old && stage) {
      wipe = document.createElement('div');
      wipe.className = `eqx-wipe${old.night ? ' night' : ''}`;
      wipe.style.backgroundImage = old.img;
      wipe.style.setProperty('--from', `${from % 360}deg`);
      stage.querySelector('.g-bg')?.after(wipe);
    }
    document.body.appendChild(ov);
    turn(big, to);
    const ms = dark ? 2300 : 1650;
    setTimeout(() => { ov.classList.add('out'); }, ms - 380);
    setTimeout(() => { ov.remove(); wipe?.remove(); }, ms);
  }

  /* ── B · the menu screen and its pages ── */
  function decorateMenu(ov) {
    flags();
    const slot = nowSlot();
    // grain, scanline and a breathing vignette over the whole menu (pointer-events: none)
    if (!ov.querySelector(':scope > .eqx-fx')) ov.insertAdjacentHTML('beforeend', '<div class="eqx-fx" aria-hidden="true"><i class="vig"></i><i class="scan"></i><i class="grain"></i></div>');
    const h = ov.querySelector('.g-fmh');
    if (h && !h.dataset.eqx) {
      h.dataset.eqx = '1';
      h.querySelectorAll('.g-fmh-it > span').forEach(sp => { sp.dataset.t = sp.textContent; });
      const ghost = document.createElement('div');
      ghost.className = 'eqx-ghost'; ghost.setAttribute('aria-hidden', 'true');
      h.appendChild(ghost);
      const dt = h.querySelector('.g-fmh-date .row');
      if (dt) { const d = dial(`fmh${slot === 'late' ? ' stopped' : ''}`, handFor(slot)); dt.appendChild(d); }
      homeSel(h, true);
      new MutationObserver(() => homeSel(h)).observe(h.querySelector('.g-fmh-list') || h, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    decorateCal(ov);
    const slh = ov.querySelector('.g-sl-head');
    if (slh && !slh.querySelector('.eqx-dial')) slh.prepend(dial(`chip sl${slot === 'late' ? ' stopped' : ''}`, handFor(slot)));
    const head = ov.querySelector('.g-fm-head .g-pg-title');
    if (head && !head.querySelector('.eqx-dial')) {
      const k = head.querySelector('.g-kicker');
      const d = dial(`chip${slot === 'late' ? ' stopped' : ''}`, handFor(slot));
      if (k) k.prepend(d); else head.appendChild(d);
      const t = head.querySelector('.g-pg-h'); if (t) { t.dataset.t = t.textContent; retrigger(t, 'eqx-stamp'); }
    }
  }
  let lastRow = null;
  function homeSel(h, first) {
    const li = h.querySelector('.g-fmh-list li.sel');
    if (!li || li === lastRow) return;
    lastRow = li;
    const word = li.querySelector('.g-fmh-it > span')?.textContent || '';
    const ghost = h.querySelector('.eqx-ghost');
    if (ghost) { ghost.textContent = word; retrigger(ghost, 'go'); }
    retrigger(h.querySelector('.g-fmh-guide .g1'), 'eqx-tip');
    if (first || still()) return;
    // a ripple spreads under the chosen word
    const sp = li.querySelector('.g-fmh-it > span'), hr = h.getBoundingClientRect();
    if (!sp) return;
    const r = sp.getBoundingClientRect(), rp = document.createElement('i');
    rp.className = 'eqx-rip';
    rp.style.left = `${r.left - hr.left + r.width * .5}px`; rp.style.top = `${r.bottom - hr.top}px`;
    h.appendChild(rp); setTimeout(() => rp.remove(), 1000);
  }
  function hookMenu(ov) {
    let q = false;
    const go = () => { q = false; if (ov.isConnected) decorateMenu(ov); };
    go();
    new MutationObserver(() => { if (!q) { q = true; setTimeout(go, 30); } }).observe(ov, { childList: true, subtree: true });
  }

  /* ── The Calendar page: any month of the year, birthdays, what's coming (Nov 28 2026, sweep 2) ──
     menu.js calendarTab draws only this month, with full moons, exams and holidays. Here (Equinox only, the same .g-cal
     markup and classes): ‹ › step through the year's months (4/6 → 3/6; the page opens on this month as before), each met
     person's birthday is marked (contacts.js cards, so a birthday a rank reveals stays hidden until that rank; Solar's own
     6/24 always; never someone lost: dead.<id>), and "Coming up" lists the next 14 days' full moons, exams, holidays and
     birthdays. Reads the save only. */
  let calOff = 0;
  function bdays() {
    const out = {}, add = (md, who) => { (out[md] ||= []).push(who); };
    add('6/24', 'Solar');
    const C = window.FEMC_GAME_CONTACTS || {};
    let g; try { g = G(); } catch (e) { return out; }
    Object.entries(C).forEach(([id, c]) => {
      if (!c || !c.birthday || !g.LINKS?.[id]) return;
      try { if (!g.isMet(id) || g.flag(`dead.${id}`)) return; } catch (e) { return; }
      let t = c.birthday;
      if (typeof t === 'object') { if ((g.progress(id)?.rank || 0) < (t.rank || 0)) return; t = t.t; }
      t = String(t || '');
      const one = /^(\d{1,2}\/\d{1,2})$/.exec(t.trim());
      if (one) { add(one[1], g.LINKS[id].short || g.LINKS[id].name); return; }
      for (const m of t.matchAll(/([A-Z][\w.'’-]*)\s*:?\s*(\d{1,2}\/\d{1,2})/g)) add(m[2], m[1]);
    });
    return out;
  }
  function calHtml(off) {
    const g = G(), s = g.S, today = g.dayInfo(), base = today.date;
    const ref = new Date(base.getFullYear(), base.getMonth() + off, 1), y = ref.getFullYear(), mo = ref.getMonth();
    const first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate(), B = bdays();
    const start = g.dateOf(0), endD = g.dateOf(g.END());
    const minOff = (start.getFullYear() - base.getFullYear()) * 12 + start.getMonth() - base.getMonth();
    const maxOff = (endD.getFullYear() - base.getFullYear()) * 12 + endD.getMonth() - base.getMonth();
    const cells = [];
    for (let k = 0; k < first.getDay(); k++) cells.push('<i></i>');
    for (let d = 1; d <= days; d++) {
      const dd = Math.round((new Date(y, mo, d) - start) / 86400000);
      if (dd < 0 || dd > g.END()) { cells.push(`<i class="off"><b>${d}</b></i>`); continue; }
      const info = g.dayInfo(dd), marks = [], bd = B[`${mo + 1}/${d}`];
      if (info.moon.full) marks.push('<em class="moon" title="Full moon">●</em>');
      if (info.exam) marks.push('<em class="exam">Exam</em>');
      if (info.holiday) marks.push(`<em class="hol">${esc(info.holiday)}</em>`);
      else if (info.label && !info.exam) marks.push(`<em>${esc(info.label)}</em>`);
      if (bd) marks.push(`<em class="eqx-bd" title="${esc(bd.join(', '))}’s birthday">✦ ${esc(bd.join(', '))}</em>`);
      cells.push(`<i class="${dd === s.day ? 'today' : dd < s.day ? 'past' : ''}${info.type === 'off' ? ' off' : ''}"${bd ? ` aria-label="${d}: ${esc(bd.join(', '))}’s birthday"` : ''}><b>${d}</b>${marks.join('')}</i>`);
    }
    // Coming up: the next 14 days from today.
    const soon = [];
    for (let dd = s.day; dd <= Math.min(g.END(), s.day + 14); dd++) {
      const info = g.dayInfo(dd), when = dd === s.day ? 'Today' : dd === s.day + 1 ? 'Tomorrow' : `${info.day} ${info.md}`, what = [];
      if (info.moon.full) what.push('Full moon');
      if (info.exam) what.push('Exams');
      if (info.holiday) what.push(info.holiday);
      const bd = B[info.md]; if (bd) what.push(`${bd.join(', ')}’s birthday`);
      if (what.length) soon.push(`<li><b>${esc(when)}</b> ${esc(what.join(' · '))}</li>`);
    }
    const nav = `<span class="eqx-cal-nav"><button type="button" data-eqx-cal="-1" aria-label="Previous month"${off <= minOff ? ' disabled' : ''}>‹</button>${off ? '<button type="button" data-eqx-cal="0">This month</button>' : ''}<button type="button" data-eqx-cal="1" aria-label="Next month"${off >= maxOff ? ' disabled' : ''}>›</button></span>`;
    const moonNote = off ? '' : today.moon.full ? ' Tonight is a full moon.' : today.moon.days != null ? ` Full moon in ${today.moon.days} day${today.moon.days === 1 ? '' : 's'}.` : '';
    return `<p class="g-kicker">${esc(first.toLocaleString('en', { month: 'long' }))} ${y}${nav}</p>
      <div class="g-cal-grid"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>${cells.join('')}</div>
      <p class="g-note small">● full moon · ✦ birthday · days off are dimmed.${moonNote}</p>
      <div class="eqx-cal-soon"><p class="g-kicker">Coming up</p>${soon.length ? `<ul>${soon.join('')}</ul>` : '<p class="g-note small">Nothing marked for the next two weeks.</p>'}</div>`;
  }
  function decorateCal(ov) {
    const cal = ov.querySelector('.g-cal');
    if (!cal || cal.dataset.eqx) return;
    cal.dataset.eqx = '1';
    if (!cal.isConnected) return;
    calOff = 0; // a freshly drawn page opens on this month
    try { cal.innerHTML = calHtml(calOff); } catch (e) { return; }
    cal.addEventListener('click', e => {
      const b = e.target.closest('[data-eqx-cal]'); if (!b || b.disabled) return;
      e.stopPropagation();
      calOff = b.dataset.eqxCal === '0' ? 0 : calOff + +b.dataset.eqxCal;
      try { G().sfx('femc-click'); } catch (er) {}
      try { cal.innerHTML = calHtml(calOff); } catch (er) {}
      (cal.querySelector(`[data-eqx-cal="${b.dataset.eqxCal}"]:not([disabled])`) || cal.querySelector('[data-eqx-cal]:not([disabled])'))?.focus({ preventScroll: true });
    });
  }

  /* ── C · dialogue ── */
  function hookScene(gs) {
    flags();
    const box = gs.querySelector('.gs-box'), name = gs.querySelector('.gs-name');
    if (!box || !name) return;
    gs.insertAdjacentHTML('beforeend', '<i class="eqx-grain" aria-hidden="true"></i>');
    box.insertAdjacentHTML('beforeend', '<i class="eqx-glow" aria-hidden="true"></i>');
    // the clock rides on the place tag (mockup C's chip); the tag's own text is untouched
    const tag = gs.querySelector('.gs-place'), slot = nowSlot();
    if (tag && slot) tag.prepend(dial(`tag${slot === 'late' ? ' stopped' : ''}`, handFor(slot)));
    let who = '', last = '';
    const text = gs.querySelector('.gs-text');
    // A new line: scene.js types by repainting a longer prefix of the line each step (or paints it whole when text is
    // instant), so a line is new when the text no longer continues what was there (or starts from empty).
    if (!text) return;
    const seen = () => {
      const cur = text.textContent;
      const fresh = cur && (!last || !cur.startsWith(last));
      last = cur;
      if (!fresh || still()) return;
      retrigger(box, 'eqx-say');
      const n = name.textContent.trim();
      if (n && n !== who) {
        retrigger(name, 'eqx-swing');
        const pic = n === 'Solar' ? gs.querySelector('.gs-solar') : gs.querySelector('.gs-portrait:not([hidden])');
        if (pic) retrigger(pic, 'eqx-shiver');
      }
      who = n;
    };
    new MutationObserver(seen).observe(text, { childList: true, characterData: true, subtree: true });
    seen(); // the scene's first line may already be painted (instant text) before this hook runs
  }

  /* ── The date card: the dial turns to the morning ── */
  function hookDateCard(el) {
    const inner = el.querySelector('.g-dc-inner'); if (!inner) return;
    // from midnight round to the early morning (the night half, then dawn)
    const d = dial('card', angOf(24), true);
    inner.prepend(d);
    turn(d, forward(angOf(24), 7.5));
    hand = null; // the HUD's hand starts the new day where the card left it
  }

  /* ── Flip phone: the Red Hour glitches and read receipts (texts pass, Nov 22) ──
     equinox/data/texts.js marks a message `glitch: true` (+ `stamp`: a wrong-day stamp, "Returned · unread") or `sys: true`
     (a read receipt from a home that never answers). The engine copies the message and ignores the fields; ui.js draws the
     bubble with only its text, so this finds each new .g-ph-msg in the phone by its text (every glitch / receipt text is
     unique in texts.js) and adds .eqx-glitch / .eqx-sys and data-stamp. Look: equinox/game.css. */
  let phoneMarks = null;
  function phoneMarksOf() {
    if (phoneMarks) return phoneMarks;
    phoneMarks = new Map();
    const T = window.FEMC_GAME_TEXTS || {};
    const note = m => { if (m && (m.glitch || m.sys) && typeof m.t === 'string') phoneMarks.set(m.t, m); };
    [...(T.texts || []), ...(T.ambient || [])].forEach(t => {
      (t.msgs || []).forEach(note);
      (t.reply || []).forEach(o => (o.then || []).forEach(note));
    });
    return phoneMarks;
  }
  function markBubble(p) {
    if (!p.classList?.contains('g-ph-msg') || p.dataset.eqxSeen) return;
    p.dataset.eqxSeen = '1';
    const last = p.lastChild, text = last && last.nodeType === 3 ? last.data : null;
    const m = text != null && phoneMarksOf().get(text);
    if (!m) return;
    if (m.sys) p.classList.add('eqx-sys');
    if (m.glitch) { p.classList.add('eqx-glitch'); if (m.stamp) p.dataset.stamp = m.stamp; }
  }
  function hookPhone(ov) {
    ov.querySelectorAll('.g-ph-msg').forEach(markBubble);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1) { markBubble(n); n.querySelectorAll?.('.g-ph-msg').forEach(markBubble); } })))
      .observe(ov, { childList: true, subtree: true });
  }

  /* ── Watchers ── */
  function start() {
    const app = document.getElementById('g-app');
    if (!app) return;
    // One observer for the HUD and the backdrop, so a slot change and its new backdrop arrive in the same batch.
    const mo = new MutationObserver(recs => { if (recs.some(r => r.type === 'childList' && r.target.classList?.contains('g-hud') || r.type === 'attributes' && r.target.classList?.contains('g-hud') && r.attributeName === 'hidden')) onHud(recs); });
    const watch = () => {
      const hud = app.querySelector('.g-hud'), bg = app.querySelector('.g-stage .g-bg');
      if (!hud || !bg) return false;
      mo.observe(hud, { childList: true, attributes: true, attributeFilter: ['hidden'] });
      mo.observe(bg, { attributes: true, attributeFilter: ['style', 'class'], attributeOldValue: true });
      onHud([]);
      return true;
    };
    if (!watch()) { const w = new MutationObserver(() => { if (watch()) w.disconnect(); }); w.observe(app, { childList: true }); }
    const each = n => {
      if (n.nodeType !== 1) return;
      if (n.classList.contains('gs')) hookScene(n);
      else if (n.classList.contains('g-fm-ov')) hookMenu(n);
      else if (n.classList.contains('g-datecard')) hookDateCard(n);
      else if (n.classList.contains('g-phone-ov')) hookPhone(n);
    };
    document.querySelectorAll('body > .gs, body > .g-fm-ov, body > .g-datecard, body > .g-phone-ov').forEach(each);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  }
  window.FemcEquilux = { dial, dialSvg, angOf, forward, flags };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
