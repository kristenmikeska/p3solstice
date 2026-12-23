/* Persona 3: Equinox · the sign-out book (Nov 23 2026; Kat approved mockups/equinox-ideas/ledger.html: "LOVE LOVE LOVE ...
   reminds me of Persona 3 so much"). Equinox's save / load screen as the dorm's sign-out book.
   Loaded only by femc-equinox-game.html, after equinox/ui.js. No engine change: ui.js openSaves still draws the screen and does
   every save, load, overwrite confirm, backup code and Esc / focus / pad step; this layer only re-dresses what it draws.
   - The overlay (.g-saves-ov) gets .eqx-ledger; its .g-slots list is moved (the same node, so openSaves' render still finds it)
     onto the book's left page, and a right page (.eqx-det) is added: the chosen line's date, its 24-hour dial (FemcEquilux),
     the place as a red-tinted photo, a line of ink, Solar's level / play time / when it was signed, and two buttons that press
     the row's own Save / Load buttons (so the engine's "Overwrite?" / "Load it?" confirm still runs).
   - Each row (.g-slot) keeps its buttons and its hidden-for-the-eye text (.g-slot-main is visually hidden, still read aloud);
     ink cells are added beside it (aria-hidden): date, time on the 24-hour clock, where, Solar's stamp. The autosave is the
     pencil line "A". A late-slot save is written in red with no time ("—:—"): the clock doesn't count the Dark Hour.
   - Where: the slots don't carry a place, so it is read off the slot and the day type (school / exam / off) the same way the
     field picks its screen (classroom, hallway, monorail, the dorm); the photo is an existing background.
   - Crossing out: confirming "Overwrite?" first copies the old line (date · time) into localStorage '<save key>-ledger'
     ({ "3": ["Mon 4/12 · 19:30", …] }, newest first, kept forever (Kat, Nov 23); the page shows the newest six and counts the rest). The save slots themselves are never touched.
   Motion: the new line writes itself in and the old one is struck through, only under :root:not(.eqx-still) (equinox/ui.js:
   reduced motion or the Performance setting). Look: equinox/ledger.css. */
(function () {
  'use strict';
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox' || window.FemcLedger) return;
  const G = () => window.FemcGame;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || root.classList.contains('eqx-still');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const HOURS = { early: 7.5, morning: 9.5, lunch: 12.5, afternoon: 14.5, after: 16.5, evening: 19.5, late: 24 };
  const hhmm = h => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
  const pad2 = n => String(n).padStart(2, '0');

  /* ── The crossed-out lines (a side key; the slots' own data never changes) ── */
  const logKey = () => `${G().KEY}-ledger`;
  function readLog() { try { return JSON.parse(localStorage.getItem(logKey()) || '{}') || {}; } catch (e) { return {}; } }
  function strike(n, line) {
    if (!line) return;
    try { const L = readLog(); L[n] = [line, ...(L[n] || [])]; localStorage.setItem(logKey(), JSON.stringify(L)); } catch (e) {}
  }

  /* ── One line of the book: the slot's state read as the engine reads it ── */
  const bgOf = slug => `${G().base}assets/femc/bg/${(CFG.bgs && CFG.bgs[slug]) || slug}.webp?v=3`;
  function where(st, info) {
    if (info.epi) return { w: info.epi, bg: null };
    if (info.fight) return { w: 'The Dark Hour', bg: 'darkhour-dorm-lounge' };
    if (info.prologue) return { w: 'Iwatodai Dorm', bg: 'iwotodaidorm-outside' };
    let type = 'school'; try { type = G().dayInfo(st.day).type; } catch (e) {}
    const school = type === 'school' || type === 'exam';
    switch (st.slot) {
      case 'early': return school ? { w: 'Monorail', bg: 'train-car-inside' } : { w: 'Dorm · her room', bg: 'solar-dormroom-day' };
      case 'morning': case 'afternoon': return school ? { w: 'Gekkoukan · classroom', bg: 'gekkoukan-classroom-day' } : { w: 'Dorm · lounge', bg: 'iwatodaidorm-livingroom' };
      case 'lunch': return school ? { w: 'Gekkoukan · hallway', bg: 'school-hallway' } : { w: 'Dorm · dining room', bg: 'iwatodaidorm-diningroom' };
      case 'after': return school ? { w: 'Gekkoukan · after class', bg: 'gekkoukan-classroom-evening' } : { w: 'Iwatodai Dorm · front', bg: 'iwotodaidorm-outside' };
      case 'evening': return { w: 'Dorm · lounge', bg: 'iwatodaidorm-livingroom-night' };
      case 'late': return { w: 'Dorm · her room', bg: 'solar-dormroom-night' };
      default: return { w: 'Iwatodai Dorm', bg: 'iwotodaidorm-outside' };
    }
  }
  const INK = {
    early: 'Out the door before the others were up.', morning: 'Signed between bells.', lunch: 'Back before the bell.',
    afternoon: 'The long part of the day.', after: 'After class. The room emptied fast.', evening: 'Evening in. The lounge still warm.',
    late: 'Written in red. The clock didn’t move.'
  };
  function line(n) {
    let st = null, x = null;
    if (n) { x = G().readSlot(n); st = x && x.state; } else { try { st = JSON.parse(localStorage.getItem(G().KEY)); } catch (e) {} }
    const info = st ? G().slotInfo(st) : null;
    if (!info) return { n, empty: true };
    const dark = !info.epi && (st.slot === 'late' || info.fight);
    const h = HOURS[st.slot] ?? 12, pl = where(st, info);
    return { n, info, st, at: x ? x.at : st.savedAt, dark, h, date: `${info.day} ${info.md}`, time: info.epi ? info.slot : dark ? '—:—' : hhmm(h),
      w: pl.w, bg: pl.bg, ink: n ? (info.prologue ? 'Before the year started.' : INK[st.slot] || '') : 'Pencil. It rubs itself out and writes itself again.' };
  }
  const label = r => (r && !r.empty ? `${r.date} · ${r.time}` : '');
  // New Game+ (Dec 23 2026): the depth record. This year's deepest floor (S.tartarus.maxFloor), each earlier year's
  // (config.js ngCarry S.eqxDepths) and a mark when last year's book closed on every act (S.eqxPrev.extra). First playthroughs: nothing.
  function depthLine(st) {
    if (!st || !(st.ngp > 0) || st.epi) return '';
    const fl = n => { try { return CFG.dungeon.floor(n); } catch (e) { return `${n}F`; } };
    const now = +((st.tartarus && st.tartarus.maxFloor) || 0), past = Array.isArray(st.eqxDepths) ? st.eqxDepths : [];
    const bits = [`Deepest this year: ${now ? fl(now) : 'not yet'}`];
    if (past.length) bits.push(`before: ${past.map(x => fl(x.deepest)).join(', ')}`);
    if (st.eqxPrev && st.eqxPrev.extra) bits.push('last year closed on every act');
    if (st.eqxDsc && st.eqxDsc.bottom) bits.push('the bottom, reached');
    return bits.join(' · ');
  }

  /* ── The book ── */
  function mount(ov) {
    if (ov.classList.contains('eqx-ledger')) return;
    const saves = ov.querySelector('.g-saves'), slots = saves && saves.querySelector('.g-slots'), head = saves && saves.querySelector('.g-st-head');
    if (!slots || !head) return;
    ov.classList.add('eqx-ledger');
    const canSave = /^\s*Save/.test(head.querySelector('h2')?.firstChild?.textContent || '');
    const book = document.createElement('div');
    book.className = 'eqx-book';
    book.innerHTML = `<section class="eqx-pg l"><h3>Signed out <small>Iwatodai Dorm · front desk</small></h3>
      <div class="eqx-cols" aria-hidden="true"><span>No.</span><span>Date</span><span>Time</span><span class="w">Where</span><span></span></div></section>
      <section class="eqx-pg r eqx-det" aria-label="The chosen line">
        <h3>Line <b class="eqx-dn"></b></h3>
        <div class="eqx-when"><i class="eqx-dialbox" aria-hidden="true"></i><p class="eqx-date"></p></div>
        <figure class="eqx-thumb" aria-hidden="true"><img alt=""><figcaption></figcaption></figure>
        <p class="eqx-line"></p><p class="eqx-facts"></p><p class="eqx-depth"></p><p class="eqx-struck"></p>
        <div class="eqx-acts"><button type="button" class="g-btn eqx-sign" data-eqx="sign">Sign here</button><button type="button" class="g-btn eqx-turn alt" data-eqx="turn">Turn to this page</button></div>
        <p class="eqx-warn" aria-live="polite"></p></section>`;
    head.after(book);
    book.querySelector('.eqx-pg.l').appendChild(slots);
    const det = book.querySelector('.eqx-det'), $ = s => det.querySelector(s);
    const EQ = window.FemcEquilux;
    let dial = null, ang = null;
    if (EQ) { dial = EQ.dial('ledger', 0); $('.eqx-dialbox').appendChild(dial); }

    // The line shown on the right page: the newest signature, else line 1.
    let sel = 1, fresh = null;
    { let best = -1; for (const n of G().SLOTS) { const x = G().readSlot(n); if (x && x.at > best) { best = x.at; sel = n; } } if (best < 0 && !canSave && line(0).info) sel = 0; }
    const rows = () => [...slots.querySelectorAll(':scope > .g-slot')];
    const rowOf = n => rows()[n];

    function cells(card, r) {
      card.querySelectorAll('.eqx-c, .eqx-sig').forEach(x => x.remove());
      const go = fresh === r.n && !still() ? ' go' : '', red = r.dark ? ' red' : '';
      const at = card.querySelector('.g-slot-n'), frag = document.createElement('template');
      if (r.empty) frag.innerHTML = `<span class="eqx-c blank" aria-hidden="true">${r.n ? '— not signed —' : '— nothing in pencil yet —'}</span>`;
      else {
        const old = r.n ? (readLog()[r.n] || [])[0] : null;
        frag.innerHTML = `<span class="eqx-c d" aria-hidden="true">${old ? `<s class="eqx-old${go}">${esc(old)}</s>` : ''}<i class="eqx-ink${red}${go}">${esc(r.date)}</i></span>` +
          `<span class="eqx-c t" aria-hidden="true"><i class="eqx-ink${red}${go}">${esc(r.time)}</i></span>` +
          `<span class="eqx-c w" aria-hidden="true"><i class="eqx-ink${red}${go}">${esc(r.w)}</i></span>` +
          `<span class="eqx-sig${r.n ? '' : ' pencil'}" aria-hidden="true">S</span>`;
      }
      at.after(frag.content);
    }
    function decorate() {
      rows().forEach((card, n) => {
        const r = line(n);
        card.dataset.eqxN = n;
        card.classList.toggle('eqx-sel', n === sel);
        card.classList.toggle('eqx-dark', !!r.dark);
        card.classList.toggle('eqx-armed', !!card.querySelector('.g-slot-acts .g-btn.pink:not(.eqx-plain)') && !card.classList.contains('empty'));
        cells(card, r);
      });
      fresh = null;
      paint();
    }
    function paint() {
      const r = line(sel), card = rowOf(sel);
      det.classList.toggle('dark', !!r.dark);
      det.classList.toggle('blank', !!r.empty);
      $('.eqx-dn').textContent = sel ? pad2(sel) : 'A';
      $('.eqx-date').innerHTML = r.empty ? `<small>${sel ? 'Empty line' : 'Autosave'}</small>Unsigned`
        : `<small>${esc(r.dark ? 'The Dark Hour' : `${r.time} · ${r.info.slot}`)}</small>${esc(r.date)}`;
      if (dial && EQ) {
        dial.classList.toggle('stopped', !!r.dark);
        const to = ang == null ? EQ.angOf(r.empty ? 18 : r.h) : EQ.forward(ang, r.empty ? 18 : r.h);
        ang = to;
        if (still()) dial.style.setProperty('--ang', `${to}deg`); else requestAnimationFrame(() => dial.style.setProperty('--ang', `${to}deg`));
      }
      const img = $('.eqx-thumb img');
      $('.eqx-thumb').hidden = r.empty || !r.bg;
      if (!r.empty && r.bg) { const u = bgOf(r.bg); if (img.getAttribute('src') !== u) img.setAttribute('src', u); }
      $('.eqx-thumb figcaption').textContent = r.empty ? '' : r.w;
      $('.eqx-line').textContent = r.empty ? (sel && canSave ? 'Sign here to save.' : sel ? 'Nothing written on this line.' : 'The book keeps a line in pencil after everything you do.') : r.ink;
      const i = r.info;
      $('.eqx-facts').textContent = r.empty ? '' : [i.epi ? `Epilogue · ${i.epi}` : null, i.prologue ? 'Prologue' : i.lv ? `Solar Lv ${i.lv}` : 'Solar', i.ngp ? `New Game+ ${i.ngp}` : null,
        `Play ${i.play}`, r.at ? `signed ${new Date(r.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : null].filter(Boolean).join(' · ');
      $('.eqx-depth').textContent = r.empty ? '' : depthLine(r.st);
      const struck = sel ? readLog()[sel] || [] : [];
      $('.eqx-struck').innerHTML = struck.length ? `Crossed out: ${struck.slice(0, 6).map(s => `<s>${esc(s)}</s>`).join(' ')}${struck.length > 6 ? ` and ${struck.length - 6} more` : ''}` : '';
      $('.eqx-struck').hidden = !struck.length;
      // The two buttons press the row's own Save / Load (so the engine's confirm step runs).
      const sb = card && card.querySelector('[data-save]'), lb = card && card.querySelector('[data-load]');
      const sArmed = sb && sb.classList.contains('pink') && !r.empty, lArmed = lb && lb.classList.contains('pink');
      const sign = $('.eqx-sign'), turn = $('.eqx-turn');
      sign.hidden = !sb; turn.hidden = !lb;
      sign.textContent = sArmed ? 'Sign over it?' : r.empty ? 'Sign here' : 'Sign again';
      turn.textContent = lArmed ? 'Turn to it?' : 'Turn to this page';
      sign.classList.toggle('armed', !!sArmed); turn.classList.toggle('armed', !!lArmed);
      $('.eqx-warn').textContent = sArmed ? 'The old line gets a red line through it.' : lArmed ? 'Anything since your last signature is left behind.' : '';
    }
    function choose(n) { if (n == null || n === sel || !rowOf(n)) return; sel = n; rows().forEach((c, k) => c.classList.toggle('eqx-sel', k === sel)); paint(); }

    // Before the engine's own click: note an overwrite (copy the old line) and which line to write in.
    ov.addEventListener('click', e => {
      const b = e.target.closest('[data-save]');
      if (!b || !slots.contains(b)) return;
      const n = +b.dataset.save, old = line(n);
      try { if (G().sandboxed && G().sandboxed()) return; } catch (err) {}
      if (old.empty) { fresh = n; return; }
      if (b.classList.contains('pink')) { strike(n, label(old)); fresh = n; }
    }, true);
    ov.addEventListener('click', e => {
      const card = e.target.closest('.g-slot');
      if (card && slots.contains(card)) choose(+card.dataset.eqxN);
    });
    slots.addEventListener('focusin', e => { const card = e.target.closest('.g-slot'); if (card) choose(+card.dataset.eqxN); });
    // Arrows / pad move focus through ui.js navKeys; follow it (also where focus events don't fire, e.g. a background window).
    const follow = () => setTimeout(() => {
      if (!ov.isConnected) return document.removeEventListener('keydown', follow);
      const c = document.activeElement?.closest?.('.g-slot'); if (c && slots.contains(c)) choose(+c.dataset.eqxN);
    }, 0);
    document.addEventListener('keydown', follow);
    det.addEventListener('click', e => {
      const b = e.target.closest('[data-eqx]');
      if (!b) return;
      const card = rowOf(sel), t = card && card.querySelector(b.dataset.eqx === 'sign' ? '[data-save]' : '[data-load]');
      if (!t) return;
      t.click();
      // openSaves re-renders and focuses the row's button; keep the focus on the page's own button while it's still there.
      if (ov.isConnected && !ov.classList.contains('out')) setTimeout(() => { if (ov.isConnected && !ov.classList.contains('out') && !b.hidden) b.focus({ preventScroll: true }); }, 0);
    });
    new MutationObserver(decorate).observe(slots, { childList: true });
    decorate();
  }

  const each = n => { if (n.nodeType === 1 && n.classList.contains('g-saves-ov')) mount(n); };
  new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  document.querySelectorAll('.g-saves-ov').forEach(mount);
  window.FemcLedger = { line, readLog };
})();
