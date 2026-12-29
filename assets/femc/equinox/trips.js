/* Persona 3: Equinox · trips and special events (Dec 2 2026; Kat's approved demos 102-109, mockups/equinox-ideas/trip-*.html;
   EQUINOX-ART-WIRING 56, EQUINOX-TECH "Trips: school, beach, inn"). Built now: the school trip (102), the beach (103) and the
   hot-spring inn (104), from their demos; Dec 4: the ski weekend (105, data/trips/ski.js; the only change here was scrollSrc /
   layerSrc for its downhill run and snowball field); Dec 4: lake camp (106, data/trips/camp.js, art batches 226-227); Dec 6: lantern night (107, data/trips/lanterns.js,
   art batch 228), split in two: the 8/16 afternoon (`lanterns`) and the river fireworks night on 8/22 (`fireworks`, which
   draws on lantern night's art through the data's `art: 'lanterns'`). Dec 6: the sports festival (108, data/trips/sports.js,
   art batch 231; 10/11, Sports Day). Dec 7: the 108 bells (109, data/trips/bells.js, art batch 232; 12/31 late and 1/1 early only,
   through the cal's new `only`, so New Year's Eve's customs and New Year's Day stay as they were).
   Dec 19: the Golden Week outing, the white wisteria garden (data/trips/garden.js + garden.css; 5/4 early and after only,
   through `only`; the only change here was its four group CGs in DRAWN).

   Loads only on femc-equinox-game.html, after the data files and core.js, before game/ui.js (its first run() must see the
   trip days). No engine file changed:
   - The calendar: FEMC_GAME_CALENDAR.trips becomes a getter: the calendar's own entries plus one per data file
     ({ id: 'eqx-<trip>', trip, from, to, place, slots, note }), minus a trip Solar turned down (S.eqxTrips[trip].declined).
     core.js dayInfo() then makes those days type 'trip' (no school, no Go Out, no late-night visits, no Well, "Away on a
     trip" on the phone; texts still arrive on every slot change, as before).
   - The day: FemcGame.tripPlan is wrapped. On an Equinox trip day it returns game/ui.js tripSlot's plan for the slot (a scene
     whose one line is { minigame: 'eqxTrip', flags: 'trip.mg', opts: { trip, parts } }), so scene.js hands the screen to
     FemcEqxTrip.play (already defined, so nothing is fetched); when it resolves the scene ends, ui.js calls finishTrip and
     moves on (the late slot sleeps). A slot plays its own parts plus any earlier part not done yet (a story event that took
     a trip slot, e.g. 1/4's early scene, pushes the trip's start to the next slot). An early slot always has a part (ui.js's
     plain trip morning is Solstice's Yakushima text); a slot with none is skipped (evening) or the plain bedtime (late).
     A story event due in a trip slot still plays first (core.js dueEvent runs before the trip).
   - The screen (FemcEqxTrip.play): a full-screen .eqt overlay, the demos' trip.js helpers (crossfading backdrops, the talk
     box, title cards, the day planner, toasts, flashes) bound to it, the parts from the data file run in order. Keys are taken
     on window in the capture phase while it is up (scene.js, ui.js and the menu never see them); Esc / the Skip button skips
     a minigame (with a confirm). Mouse, touch and keys as the demos. Reduced motion (the media query, the Reduce motion
     setting or html.eqx-still): timers shortened, typing instant, no shakes or loops.

   Save: S.eqxTrips = { run: S.runId (a new playthrough, NG+ included, starts clean), <trip>: { eer (the rare roll, once, at the
   trip's start), who (who came, fixed at the start), done: { <part>: true }, plan: [{ slot, place, who }], picks: {…},
   declined, res: {…} } }. Flags (flags.js cosmetic): trip.<trip>.eerie on the rare roll; trip.mg-* from scene.js's line.
   ♪ (core.js bond, to the person's link: Fuuka -> fuuka-chenle, Ken / Koromaru -> ken-koromaru): +1 per planner pick, +2 for the
   night's special pick (+1 more when they're dating: route romance), +1 to the minigame's own side when it goes well.
   Who comes: data `cast` (the school trip: Solar's class and year; the others: the dorm and the friends she has met), each
   person checked like latenight.js (met, alive, arrived). Pick lists in the data are filtered by who came.

   Art: EQX_TRIPS (art/trips/index.js, written by tools/equinox-trip.py): sheets, props, ui, and (Dec 2) `bg` / `cg`: the trip's
   backgrounds and CGs that are cut. A background or CG not listed falls back to the data file's `ph` (placeholder) entry, or to
   nothing (the demo's drawn stand-in shows); re-running the tool after new art is cut lists it, and the real picture replaces
   the placeholder with no code change. CGs shown go into S.album.cg (like a scene's).

   Pacing (Dec 28 2026; Kat: "the trips are happening wayyyyy too fast"): nothing in a trip moves on by a timer any more.
   - Title cards (card()) wait for a click, a tap, Enter or Space, with the talk box's ▸ (the old `ms` argument is ignored);
     a scene line's `auto` is no longer read.
   - Between parts: a short fade to black, then the data's `at: { <part>: { k, t, p } | T => ({…} | null) }` place / time
     card, which waits too (see play()). A slot may list several parts (`days: { 'M/D': { late: ['a', 'b'] } }`); a part
     placed before one that is already done is never gone back for (due()).
   - Beats (ctx): T.beat(lines) filters scene lines by who came (`who`, `need`, `any`, `not`, `dating`, `single`, `eer`,
     `if`) and sets the portraits; T.say(lines, done) = scene(beat(lines)); T.duo(lines) keeps the other person's portrait
     up through narration; T.love(prefer, pool) is the one partner for a moment only one person can have.
   - Planner places may carry `more: { <who>: [lines], '': [...], _: [...] }` (played after the pick's own line, through
     beat) and `sfx`; a place's `walk` may carry `ph: {…}` (phone-only overrides).
   - Sound: a scene line's `sfx: '<name>' | [names]` plays through scenesfx.js (FemcEqxSfx.play: same sounds, same settings
     as the story's scenes; names in data/sfx.js); only when the line is shown live, never on a skip, and it stops when the
     line is left. tools/equinox-check-scenes.py checks every name.

   Debug: window.__eqxTrips
     .state()                     S.eqxTrips and today's trip
     .force('eerie' | 'plain' | null)  the rare roll for the next trip that starts (memory only)
     .play(trip, part[, eerie])   open one part now over the game (test; its ♪ and save changes apply)
     .go(trip)                    move the save to the trip's first morning and run the day (test saves only!)
     .reset(trip)                 forget a trip's state
   ?notrips=1 turns all of this off. */
(function () {
  'use strict';
  const W = window;
  if (/[?&]notrips=1/.test((W.location && W.location.search) || '')) return;
  if (((W.FEMC_GAME_CONFIG || {}).id) !== 'equinox') return;
  const G = () => W.FemcGame;
  const DATA = W.EQX_TRIP_DATA || (W.EQX_TRIP_DATA = {});
  const mem = { force: null };

  /* ── People ── */
  const LINK = { fuuka: 'fuuka-chenle', ken: 'ken-koromaru', koromaru: 'ken-koromaru' };
  const linkOf = id => LINK[id] || id;
  const NAMES = { solar: 'Solar', haechan: 'Haechan', jungwon: 'Jungwon', minji: 'Minji', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', jihoon: 'Jihoon',
    yukari: 'Yukari', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', akihiko: 'Akihiko', mitsuru: 'Mitsuru', ken: 'Ken', koromaru: 'Koromaru', shinjiro: 'Shinjiro' };
  // S.E.E.S. are always met (open); the novel friends once met. `from`: arrived (as latenight.js PEOPLE).
  const SEES = { yukari: 1, junpei: 1, akihiko: 1, mitsuru: 1, fuuka: 1, aigis: 1, ken: 1, koromaru: 1, shinjiro: 1 };
  const FROM = { shinjiro: '5/30' };
  function around(id) {
    const g = G(), S = g.S, f = S.flags || {}, d = S.day;
    if (!SEES[id] && !g.isMet(linkOf(id))) return false;
    if (f[`dead.${id}`] || (g.deadLink && g.deadLink(linkOf(id)))) return false;
    if (id === 'koromaru' && f['dead.ken']) return false;
    if (f[`eqx-kept-${id}`] && d >= g.dayOf('1/20') && d <= g.dayOf('2/14')) return false;
    if (FROM[id] && d < g.dayOf(FROM[id])) return false;
    if (id === 'hyein' && f['dead.aigis'] && d >= g.dayOf('11/22') && d <= g.dayOf('12/6')) return false;
    return true;
  }
  function dating(id) {
    const p = (G().progress && G().progress(linkOf(id))) || {};
    return p.route === 'romance' && !p.reversed && around(id);
  }

  /* NEW (Dec 11): who is drawn in each trip CG besides Solar (the Dec 11 audit of every eqx-trip-* CG; Hyein / Yunjin read
     from the art). trips.js cg() skips a CG when any of them didn't come (not on the trip's roster, not met yet, gone).
     CGs of Solar alone, of nobody, or of only the person she picked need no entry. */
  const DRAWN = {
    'school-train-cards': ['junpei', 'yukari', 'hanni', 'haechan'],
    'school-class-photo': ['yukari', 'junpei', 'fuuka', 'aigis', 'hanni', 'haechan', 'hyein', 'minji'],
    'school-kimono-cg': ['yukari', 'hyein', 'yunjin'],
    'school-pillowfight': ['yukari', 'hanni', 'minji', 'hyein', 'yunjin'],
    'school-caught': ['junpei', 'haechan'],
    'school-vending-friends': ['hanni', 'yunjin', 'hyein'],
    'beach-beachhouse-cg': ['jihoon', 'hyein', 'yunjin', 'koromaru'],
    'beach-pier-cg': ['haechan', 'junpei', 'hanni'],
    'beach-volleyball': ['akihiko', 'junpei', 'hanni'],
    'beach-watermelon': ['hanni', 'junpei', 'haechan', 'minji'],
    'beach-dusk-friends': ['hanni', 'yunjin', 'hyein'],
    'onsen-pingpong': ['junpei', 'akihiko', 'mitsuru'],
    'onsen-coffeemilk': ['yukari', 'hanni', 'yunjin', 'hyein', 'minji'],
    'onsen-slippers': ['hanni', 'haechan', 'junpei'],
    'onsen-hut-friends': ['hanni', 'hyein'],
    'snow-lesson': ['haechan', 'jungwon', 'hyein', 'junpei'],
    'snow-liftride': ['akihiko', 'minji'],
    'snow-fire-friends': ['hyein', 'hanni', 'yunjin'],
    'snow-siege': ['hanni', 'junpei', 'akihiko', 'koromaru'],
    'camp-curry': ['akihiko', 'mitsuru', 'junpei', 'koromaru'],
    'camp-path-friends': ['hanni'],
    'camp-dock-friends': ['hanni', 'hyein', 'yunjin'],
    'camp-campfire-cg': ['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin'],
    'camp-sheet': ['hanni', 'junpei'],
    'lanterns-bridge-friends': ['yunjin', 'hyein', 'hanni'],
    'lanterns-roof-cg': ['mitsuru', 'akihiko', 'yukari'],
    'lanterns-stalls-cg': ['hanni', 'junpei', 'ken'],
    'sports-cheer': ['yunjin', 'hanni'],
    'sports-class': ['junpei', 'fuuka', 'aigis', 'yukari', 'hyein', 'haechan', 'hanni', 'minji'],
    'sports-home-friends': ['hanni', 'hyein', 'yunjin'],
    'bells-soba': ['akihiko', 'ken', 'fuuka', 'koromaru'],
    'bells-kotatsu': ['junpei', 'yukari', 'hanni', 'hyein'],
    'bells-bell': ['mitsuru', 'aigis', 'jungwon', 'haechan'],
    'bells-fortune': ['hanni', 'junpei', 'aigis'],
    'bells-dawn-friends': ['yukari', 'akihiko', 'hanni', 'hyein', 'yunjin'],
    // (Dec 19: the Golden Week outing, read from the art)
    'garden-photo': ['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin'],
    'garden-photo-red': ['haechan', 'jihoon', 'hanni', 'hyein'],
    'garden-picnic': ['fuuka', 'junpei', 'yukari', 'aigis', 'haechan'],
    'garden-tunnel-friends': ['hanni', 'yunjin'] };

  /* ── State ── */
  function all() {
    const S = G().S;
    if (!S.eqxTrips || S.eqxTrips.run !== S.runId) S.eqxTrips = { run: S.runId };
    return S.eqxTrips;
  }
  function st(id) { const x = all(); const s = x[id] || (x[id] = {}); s.done = s.done || {}; s.plan = s.plan || []; s.picks = s.picks || {}; return s; }
  function declined(S, id) { const x = S && S.eqxTrips; return !!(x && x.run === S.runId && x[id] && x[id].declined); }

  /* ── The calendar ── */
  const CAL = W.FEMC_GAME_CALENDAR;
  let ENTRIES = null;
  const entries = () => ENTRIES || (ENTRIES = Object.values(DATA).filter(t => t && t.cal).map(t => ({
    id: `eqx-${t.id}`, trip: t.id, from: t.cal.from, to: t.cal.to, place: t.cal.place, slots: t.cal.slots, note: t.cal.note || '', only: t.cal.only || null })));
  /* NEW (Dec 7, the 108 bells): a trip whose cal has `only: { 'M/D': [slots] }` is a trip day only in those slots while it's
     on (12/31 late and 1/1 early); the rest of those days stay ordinary days off, so the customs, the holiday invites and
     the Go Out of New Year's Eve and New Year's Day still happen. Other days see the whole trip (the phone's calendar). */
  function slotOk(g, S, e) {
    if (!e.only || !S || !g || !g.dayOf || !g.mdOf) return true;
    const d = S.day; if (d < g.dayOf(e.from) || d > g.dayOf(e.to)) return true;
    const sl = e.only[g.mdOf(d)];
    return !!sl && sl.includes(S.slot);
  }
  if (CAL && !Object.getOwnPropertyDescriptor(CAL, 'trips')?.get) {
    const own = Array.isArray(CAL.trips) ? CAL.trips : [];
    Object.defineProperty(CAL, 'trips', { configurable: true, enumerable: true,
      get() { const g = G(), S = g && g.S; return own.concat(entries().filter(e => !declined(S, e.trip) && slotOk(g, S, e))); } });
  }

  /* ── Which parts a slot plays ── */
  const SLOTS = ['early', 'morning', 'lunch', 'afternoon', 'after', 'evening', 'late'];
  const at = (d, slot) => d * 10 + Math.max(0, SLOTS.indexOf(slot));
  function schedule(T) {
    const g = G(), out = [];
    Object.keys(T.days).forEach(md => Object.keys(T.days[md]).forEach(slot => [].concat(T.days[md][slot]).forEach(p => out.push({ p, k: at(g.dayOf(md), slot), md, slot }))));
    return out.sort((a, b) => a.k - b.k);
  }
  function due(T, d, slot) {
    const s = st(T.id), now = at(d, slot), sch = schedule(T);
    // (Dec 28) a part that sits before one already played is never gone back for (parts added to a trip a save is halfway
    // through would otherwise turn up late and out of order); a story event that took a whole slot still pushes its parts on
    let last = -1; sch.forEach((x, i) => { if (s.done[x.p]) last = i; });
    return sch.filter((x, i) => i > last && x.k <= now && !s.done[x.p]).map(x => x.p);
  }

  /* ── The hook into ui.js's trip day ── */
  function install() {
    const g = G();
    if (!g || !g.tripPlan) return false;
    if (g.tripPlan.__eqxTrips) return true;
    const orig = g.tripPlan;
    const plan = function (d, slot) {
      const S = g.S; d = d == null ? S.day : d; slot = slot || S.slot;
      const info = g.dayInfo(d), T = info.type === 'trip' && info.trip && DATA[info.trip.trip];
      if (!T) return orig.apply(this, arguments);
      const parts = due(T, d, slot);
      if (!parts.length) return null;
      return { key: `${info.md}-${slot}`, place: T.place || info.trip.place, time: g.slotName(slot, info), music: T.music || 'trip', bg: T.bg || null,
        scene: [{ minigame: 'eqxTrip', flags: 'trip.mg', opts: { trip: T.id, parts, md: info.md, slot } }] };
    };
    plan.__eqxTrips = true;
    g.tripPlan = plan;
    return true;
  }
  if (!install()) { const t = setInterval(() => { if (install()) clearInterval(t); }, 200); }

  /* ── The screen ── */
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const RM = { get matches() { const g = G(), s = g && g.settings ? g.settings() : {}; return !!(RMQ.matches || s.reduceMotion || document.documentElement.classList.contains('eqx-still')); } };
  const PHONE = W.matchMedia ? W.matchMedia('(max-width: 720px)') : { matches: false };
  let cur = null; // the open screen: { F, keys: [], skip }

  function onKeyCap(e) {
    if (!cur) return;
    e.stopPropagation();
    if (e.type === 'keydown' && e.key === 'Escape') { e.preventDefault(); if (cur.skip && !cur.asking) askSkip(); return; }
    if (cur.asking) { if (e.type === 'keydown' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) { e.preventDefault(); const bs = [...cur.F.querySelectorAll('.eqt-ask button')]; const i = bs.indexOf(document.activeElement); (bs[(i + 1) % bs.length] || bs[0]).focus(); } return; }
    const list = (e.type === 'keydown' ? cur.keys : cur.ups).slice();
    list.forEach(h => { if (h.gen === cur.ctx.now()) h.fn(e); });
  }
  function askSkip() {
    const F = cur.F; cur.asking = true;
    const a = document.createElement('div'); a.className = 'eqt-ask';
    a.innerHTML = '<p>Skip this game?<small>It counts as a draw.</small></p><div><button type="button" class="fb" data-y>Skip it</button><button type="button" class="fb ghost" data-n>Keep playing</button></div>';
    F.appendChild(a);
    const close = () => { a.remove(); if (cur) { cur.asking = false; F.focus({ preventScroll: true }); } };
    a.querySelector('[data-n]').addEventListener('click', e => { e.stopPropagation(); close(); });
    a.querySelector('[data-y]').addEventListener('click', e => { e.stopPropagation(); const fn = cur && cur.skip; close(); if (fn) { cur.skip = null; paintSkip(); fn(); } });
    a.querySelector('[data-n]').focus({ preventScroll: true });
  }
  function paintSkip() { if (!cur) return; const b = cur.F.querySelector('.eqt-skip'); if (b) b.hidden = !cur.skip; }

  // The demos' trip.js (Trip), bound to one overlay F, plus the art helpers the three demos shared.
  function makeCtx(F, T, s) {
    const g = G(), base = g.base || '';
    let gen = 0, TM = [];
    /* NEW (Dec 6): a data file's `art` names whose art it uses (the fireworks night uses lantern night's, eqx-trip-lanterns-*) */
    const AID = T.art || T.id;
    const IX = W.EQX_TRIPS || {}, TX = IX[AID] || {}, PPL = TX.people || {}, PR = TX.props || {}, UI = TX.ui || {}, FIG = IX.fig || 493;
    const ART = `${base}assets/femc/equinox/art/trips/${AID}/`, BGP = `${base}assets/femc/bg/`, CGP = `${base}assets/femc/cg/`;
    const listed = (k, n) => !/^eqx-trip-/.test(n) || !Array.isArray(TX[k]) || TX[k].includes(n.replace(`eqx-trip-${AID}-`, ''));
    function realBg(n) { if (!n || listed('bg', n)) return n; const ph = (T.ph || {})[n]; return ph ? realBg(ph) : n; }
    function face(id, m) { const p = g.portrait(id, m || 'neutral') || g.portrait(id, 'neutral') || g.portrait(id, 'happy'); return p || ''; }
    function bg(n) { return `${BGP}${realBg(n)}.webp`; }
    function later(ms, fn) { const k = gen; TM.push(setTimeout(() => { if (k === gen && cur && cur.F === F) fn(); }, RM.matches ? Math.min(ms, 150) : ms)); }
    function loop(fn) {
      const k = gen; let last = performance.now();
      requestAnimationFrame(function f(t) { if (k !== gen || !F.isConnected) return; const dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t; if (fn(dt, t) !== false) requestAnimationFrame(f); });
    }
    const alive = k => k === gen && F.isConnected;
    const now = () => gen;
    function el(tag, cls, html, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
    function dyn(P, cls, html) { return el('div', `dyn ${cls || ''}`, html, P || F); }
    function onKey(fn, up) { const h = { fn, gen }; (up ? cur.ups : cur.keys).push(h); return () => { const L = up ? cur.ups : cur.keys, i = L.indexOf(h); if (i >= 0) L.splice(i, 1); }; }
    function clear() { gen++; TM.forEach(clearTimeout); TM = []; hush(); F.querySelectorAll('.dyn').forEach(n => n.remove()); F.classList.remove('shake', 'eer', 'dimmed', 'redart'); if (cur) { cur.keys = []; cur.ups = []; cur.skip = null; } paintSkip(); }
    function setBg(P, name, filter) {
      P = P || F;
      const old = P.querySelectorAll('.bgl');
      const n = el('i', 'bgl'); n.style.backgroundImage = `url(${bg(name)})`; if (filter) n.style.filter = filter;
      P.insertBefore(n, P.firstChild); void n.offsetWidth; n.classList.add('on');
      old.forEach(c => { c.classList.remove('on'); setTimeout(() => c.remove(), 900); });
    }
    function fx(P, k) {
      P = P || F;
      if (k === 'shake') { if (RM.matches) return; P.classList.remove('shake'); void P.offsetWidth; P.classList.add('shake'); }
      if (k === 'flash' || k === 'redflash') { const f = dyn(P, `tflash${k === 'redflash' ? ' red' : ''}`); setTimeout(() => f.remove(), 600); }
    }
    function toast(P, t, dim) { const n = dyn(P || F, `ttoast${dim ? ' dim' : ''}`, t); setTimeout(() => n.remove(), 1900); }
    const name = id => NAMES[id] || (g.name ? g.name(linkOf(id)) : id) || id;

    // ── line sounds (Dec 28; Kat: "more sound effects during scenes like footsteps, running, some motion") ──
    // a scene line's `sfx: '<name>'` (or a list, played one after another) goes to equinox/scenesfx.js's player
    // (window.FemcEqxSfx: the same sounds, levels and sound settings as the game's scenes). Like there, a sound waits 140 ms
    // and is dropped when another line comes first (clicking through fast stays quiet), a new line stops a sequence still
    // playing, and so does a part ending or the trip closing. A debug play (`__eqxTrips.play`) sounds too.
    let sfxT = null;
    function hush(waitingOnly) { if (sfxT) { clearTimeout(sfxT); sfxT = null; } const X = W.FemcEqxSfx; if (!waitingOnly && X && X.stop) X.stop(); }
    function sfx(names) {
      hush();
      const X = W.FemcEqxSfx; if (!X || !names) return;
      const k = gen;
      sfxT = setTimeout(() => { sfxT = null; if (k === gen && cur && cur.F === F) X.play(names, () => k === gen && !!cur && cur.F === F); }, 140);
    }

    // ── a beat (Dec 28): scene lines filtered by who came, so a data file can write a whole moment once ──
    // each entry is a scene line (or a function, kept). Dropped when: its speaker (`who`, not Solar) didn't come; `need`
    // (an id or a list: all of them) or `any` (a list: at least one) fails; `not` (an id or a list) came; `dating` (an id)
    // isn't her partner, or `single: id` is; `eer` (true / false) doesn't match the rare roll; `if` is false / returns false.
    // A speaker's line brings their portrait up (stand) unless it sets `stand` itself; a narration line clears it unless it
    // has `keep: true`; Solar's own lines leave whoever she's talking to where they are.
    function beat(list) {
      const arr = v => [].concat(v == null ? [] : v), out = [];
      (list || []).forEach(x => {
        if (typeof x === 'function') { out.push(x); return; }
        if (!x) return;
        if (x.who && x.who !== 'solar' && !came(x.who)) return;
        if (x.need != null && !arr(x.need).every(came)) return;
        if (x.any != null && !arr(x.any).some(came)) return;
        if (x.not != null && arr(x.not).some(came)) return;
        if (x.dating != null && !dating(x.dating)) return;
        if (x.single != null && dating(x.single)) return;
        if (x.eer != null && !!x.eer !== !!s.eer) return;
        if ('if' in x && !(typeof x.if === 'function' ? x.if() : x.if)) return;
        const L = Object.assign({}, x);
        ['need', 'any', 'not', 'dating', 'single', 'eer', 'if', 'keep'].forEach(k2 => delete L[k2]);
        if (!('stand' in x) && (x.t != null || x.pick)) {
          if (x.who && x.who !== 'solar') L.stand = { id: x.who, m: x.m || 'neutral' };
          else if (!x.who && !x.keep) L.stand = null;
        }
        out.push(L);
      });
      return out;
    }
    function say(lines, done, P) { scene(P || F, beat(lines), done); }
    // a moment between two people: the narration lines keep the other one's portrait up (keep: true unless the line says)
    // the one she's with, for a moment only one person can have (Solar may be with several): the first of `prefer` (ids, e.g.
    // the trip's own romance picks) who came and is her partner, else the first of the pool in its order, else null
    function love(prefer, pool) { const ok = id => !!id && came(id) && dating(id); return [].concat(prefer || []).find(ok) || (pool || ['haechan', 'jungwon', 'minji', 'jihoon', 'akihiko', 'shinjiro']).find(ok) || null; }
    function duo(list) { return (list || []).map(x => (x && typeof x === 'object' && !x.who && !('keep' in x) && !('stand' in x) ? Object.assign({ keep: true }, x) : x)); }

    // ── the talk-box scene player (trip.js scene) ──
    function scene(P, lines, done) {
      P = P || F; lines = lines.slice();
      const k = gen; let i = -1, typing = null, full = '', waiting = false, stand = null, tag = null, L0 = null;
      const box = dyn(P, 'tbox', '<span class="tf"><img alt=""></span><div class="tt"><b></b><p></p><div class="tch"></div></div><i class="tnext">▸</i>');
      const img = box.querySelector('img'), nm = box.querySelector('b'), p = box.querySelector('p'), ch = box.querySelector('.tch');
      function finish() { clearInterval(typing); typing = null; p.textContent = full; showPick(); }
      function type(t) {
        full = t; ch.innerHTML = '';
        if (RM.matches) { p.textContent = t; showPick(); return; }
        let j = 0; p.textContent = '';
        typing = setInterval(() => { if (k !== gen) { clearInterval(typing); return; } j += 2; p.textContent = t.slice(0, j); if (j >= t.length) finish(); }, 22);
      }
      function showPick() {
        if (!L0 || !L0.pick || ch.childNodes.length) return;
        waiting = true;
        L0.pick.forEach(o => {
          const b = el('button', 'fb', null, ch); b.type = 'button'; b.textContent = o.t;
          b.addEventListener('click', e => {
            e.stopPropagation(); if (k !== gen) return;
            waiting = false; if (o.fn) o.fn(); if (o.go) lines.splice(i + 1, 0, ...o.go); next();
          });
        });
        const first = ch.querySelector('button'); if (first) first.focus({ preventScroll: true });
      }
      function next() {
        if (k !== gen) return;
        if (typing) { finish(); return; }
        if (waiting) return;
        i++;
        if (i >= lines.length) { off(); box.remove(); if (stand) stand.remove(); if (tag) tag.remove(); if (done) setTimeout(() => { if (k === gen) done(); }, 0); return; }
        const L = lines[i];
        if (typeof L === 'function') { L(); next(); return; }
        L0 = L;
        if (L.bg) setBg(P, L.bg, L.filter);
        if (L.fx) fx(P, L.fx);
        if (L.sfx && (L.t != null || L.pick)) sfx(L.sfx); else if (L.t != null || L.pick) hush(true);
        if ('k' in L) { if (tag) tag.remove(); tag = L.k ? dyn(P, 'tslot', L.k) : null; }
        if ('stand' in L) {
          if (stand) stand.remove(); stand = null;
          if (L.stand) { stand = el('img', `dyn stand${L.stand.l ? ' l' : ''}`); stand.alt = ''; stand.src = face(L.stand.id, L.stand.m); P.appendChild(stand); }
        }
        if (L.t == null && !L.pick) { next(); return; }
        box.className = `dyn tbox${L.who ? '' : ' nar'}${L.who === 'solar' ? ' me' : ''}${L.red ? ' red' : ''}`;
        if (L.who) { img.src = face(L.who, L.m); nm.textContent = L.name || name(L.who); } else nm.textContent = '';
        type(L.t || '');
        // (Dec 28, Kat: the trips ran by themselves) a line never moves on by itself: `auto` is no longer read
      }
      function onClick(e) { if (k !== gen) { off(); return; } if (e.target.closest('button')) return; next(); }
      function onK(e) {
        if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest && e.target.closest('.eqt button')) return; e.preventDefault(); next(); return; }
        if (waiting && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault(); const bs = [...ch.querySelectorAll('button')], j = bs.indexOf(document.activeElement), dn = e.key === 'ArrowDown' || e.key === 'ArrowRight';
          (bs[(j < 0 ? 0 : (j + (dn ? 1 : -1) + bs.length) % bs.length)] || bs[0])?.focus({ preventScroll: true });
        }
      }
      const offK = onKey(onK);
      function off() { P.removeEventListener('click', onClick); offK(); }
      P.addEventListener('click', onClick);
      next();
    }

    // ── a title card (trip.js card) ──
    // (Dec 28, Kat: "the trips are happening wayyyyy too fast") a card stays until the player clicks, taps or presses Enter /
    // Space, with the talk box's ▸; `ms` (the old timer) is no longer read. A press in its first 350 ms is ignored, so the
    // click or held key that ended the line before it can't take the card with it.
    function card(P, o, done, ms) {
      P = P || F; const k = gen, t0 = performance.now();
      const c = dyn(P, 'tcard', `<span class="k">${o.k || ''}</span><h3>${o.t}</h3>${o.p ? `<p>${o.p}</p>` : ''}<i class="bar"></i><i class="tnext" aria-hidden="true">▸</i>`);
      if (o.art) { c.classList.add('art'); c.style.backgroundImage = `url(${o.art})`; }
      let went = false;
      function go() { if (went || k !== gen || performance.now() - t0 < 350) return; went = true; c.remove(); offK(); if (done) setTimeout(() => { if (k === gen) done(); }, 0); }
      c.addEventListener('click', go);
      const offK = onKey(e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) go(); } });
    }

    // ── the day planner (trip.js planner): cfg { title, sub, slots: [{ k, q, places: [{ n, s, bg, icon, who, lines, m, cg }] }], alone, each } ──
    function planner(P, cfg, done) {
      P = P || F; const k = gen; let si = 0; const plan = [];
      const pl = dyn(P, 'plan');
      function paint() {
        if (k !== gen) return;
        const sl = cfg.slots[si], pick = plan[si] || {};
        const chips = cfg.slots.map((x, j) => {
          const d = plan[j], f = d && d.who ? `<i style="background-image:url(${face(d.who, 'happy')})"></i>` : '';
          return `<span class="chip${j === si ? ' on' : ''}${d && d.place ? ' done' : ''}">${f}${x.k}${d && d.place ? ` · ${d.place.n}` : ''}</span>`;
        }).join('');
        const places = sl.places.map((p, j) => `<button type="button" class="pl${pick.place === p ? ' on' : ''}" data-p="${j}"><img src="${bg(p.bg)}" alt="">${p.icon ? `<i class="ic" style="background-image:url(${p.icon})"></i>` : ''}<span>${p.n}${p.s ? `<small>${p.s}</small>` : ''}</span></button>`).join('');
        let who = '';
        if (pick.place) {
          who = pick.place.who.map((id, j) => `<button type="button" class="wb${pick.who === id ? ' on' : ''}" data-w="${id}" style="animation-delay:${j * 50}ms"><i style="background-image:url(${face(id, 'happy')})"></i>${name(id)}</button>`).join('') +
            (cfg.alone === false ? '' : `<button type="button" class="wb alone${pick.who === '' ? ' on' : ''}" data-w=""><i>…</i>On her own</button>`);
        }
        const last = si === cfg.slots.length - 1, ready = pick.place && pick.who != null;
        pl.innerHTML = `<div class="ph"><h3>${cfg.title}</h3><em>${cfg.sub || ''}</em></div><div class="chips">${chips}</div>` +
          `<p class="q">${sl.q || 'Where to?'}<small>${sl.k}</small></p><div class="places">${places}</div>` +
          `<div class="who">${pick.place ? who : '<span class="q" style="color:var(--ash);font-size:2cqh">Pick a place to see who wants to come.</span>'}</div>` +
          `<div class="foot">${si ? '<button type="button" class="fb ghost" data-back>‹ Back</button>' : ''}` +
          `<button type="button" class="fb" data-next${ready ? '' : ' disabled'}>${last ? (cfg.go || 'Set off ›') : 'Next slot ›'}</button></div>`;
        const f = pl.querySelector(pick.place ? (pick.who != null ? '[data-next]' : '.wb') : '.pl'); if (f) f.focus({ preventScroll: true });
      }
      pl.addEventListener('click', e => {
        if (k !== gen) return;
        const b = e.target.closest('button'); if (!b) return;
        e.stopPropagation();
        const c = plan[si] || (plan[si] = {});
        if (b.dataset.p != null) { const np = cfg.slots[si].places[+b.dataset.p]; if (c.place !== np) { c.place = np; c.who = null; } }
        else if (b.dataset.w != null) c.who = b.dataset.w;
        else if (b.hasAttribute('data-back')) si--;
        else if (b.hasAttribute('data-next')) {
          if (si < cfg.slots.length - 1) si++;
          else { pl.remove(); offK(); setTimeout(() => { if (k === gen) montage(); }, 0); return; }
        }
        paint();
      });
      // keys: arrows move between the buttons in reading order; Enter / Space press the focused one (the browser's own)
      const offK = onKey(e => {
        if (!pl.isConnected) return;
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        const bs = [...pl.querySelectorAll('button:not([disabled])')], j = bs.indexOf(document.activeElement), dn = e.key === 'ArrowDown' || e.key === 'ArrowRight';
        (bs[(j < 0 ? 0 : (j + (dn ? 1 : -1) + bs.length) % bs.length)] || bs[0])?.focus({ preventScroll: true });
      });
      function montage() {
        const L = [];
        plan.forEach((d, j) => {
          const sl = cfg.slots[j], p = d.place, line = (p.lines && (p.lines[d.who] || p.lines._)) || '';
          if (cfg.each) L.push(() => cfg.each(d, j));
          if (d.who) L.push({ bg: p.bg, k: `${sl.k}<small>${p.n}</small>`, stand: { id: d.who, m: p.m || 'happy' }, who: d.who, m: p.m || 'happy', t: line, sfx: p.sfx });
          else L.push({ bg: p.bg, k: `${sl.k}<small>${p.n}</small>`, stand: null, t: (p.lines && p.lines['']) || 'Solar takes it in on her own, slowly, and nobody hurries her.', sfx: p.sfx });
          // (Dec 28) a place's `more`: a few lines after the pick's own, so the hour there is a small scene. more[who] (or
          // more[''] on her own, more._ for anyone without their own) is a list of beat lines (see beat()); a string is narration
          const mo = p.more && (p.more[d.who || ''] || (d.who ? p.more._ : null));
          if (mo) beat(duo([].concat(mo).map(x => (typeof x === 'string' ? { t: x } : x)))).forEach(x => L.push(x));
        });
        const out = plan.map((d, j) => ({ slot: cfg.slots[j].k, place: d.place.n, who: d.who }));
        out.forEach(o => { s.plan.push(o); if (o.who) bond(o.who, 1); });
        g.save();
        scene(P, L, () => { if (done) done(out); });
      }
      paint();
    }

    // ── art (EQX_TRIPS) ──
    const VER = {};
    function pick(map, key, b) {
      if (!map) return null; if (map[b]) return b;
      if (!(key in VER)) { const ks = [`${b}-v1`, `${b}-v2`].filter(x => map[x]); VER[key] = ks.length ? ks[Math.floor(Math.random() * ks.length)] : null; }
      return VER[key];
    }
    function sheet(who, b) { const kk = pick(PPL[who], `${who}/${b}`, b); return kk ? { who, k: kk, e: PPL[who][kk] } : null; }
    function frame(S, i) { return `${ART}${S.who}-${S.k}-${i}.webp?v=${S.e.v}`; }
    function prop(b) { const kk = pick(PR, `prop/${b}`, b); return kk ? { k: kk, e: PR[kk] } : null; }
    function propSrc(p, i) { return `${ART}${p.k}-${i}.webp?v=${p.e.v}`; }
    function uiSrc(n) { return UI[n] ? `${ART}${n}.webp?v=${UI[n].v}` : null; }
    // (Dec 4) a tall picture that scrolls top to bottom (EQX_TRIPS.<trip>.scroll: the ski weekend's downhill run), or null
    // (Dec 4) a side-on layer (EQX_TRIPS.<trip>.layers.<place>.far | floor: the ski weekend's snowball field), or null
    function layerSrc(pl, kind) { const e = ((TX.layers || {})[pl] || {})[kind]; return e ? Object.assign({ src: `${ART}${pl}-${kind}.webp?v=${e.v}` }, e) : null; }
    function scrollSrc(n) { const e = (TX.scroll || {})[n]; return e ? { src: `${ART}${n}.webp?v=${e.v}`, w: e.w, h: e.h } : null; }
    function icon(i) { const p = prop('ui-places'); return p ? propSrc(p, i) : null; }
    function H() { return PHONE.matches ? 21 : 30; }
    function pos(e, x, y) { e.style.left = typeof x === 'number' ? `${x}%` : x; e.style.top = typeof y === 'number' ? `${y}%` : y; }
    // a person off a trip sheet: body centre (ax) and lowest row (gy) on (x, y); o.left mirrors (the sheets face right); o.h = Solar's height in cqh
    function actor(parent, who, b, x, y, o) {
      o = o || {}; const S0 = sheet(who, b); if (!S0) return null;
      const w = el('div', `act${o.left ? ' l' : ''}${o.cls ? ` ${o.cls}` : ''}`, null, parent), im = el('img', null, null, w);
      im.alt = ''; pos(w, x, y);
      const a = { el: w, im, s: S0, cur: -1, who };
      const pre = ss => { for (let i = 0; i < ss.e.n; i++) new Image().src = frame(ss, i); };
      const place = () => { const e = a.s.e, kk = (o.h || H()) / FIG; im.style.height = `${e.h * kk}cqh`; im.style.left = `${-e.ax * kk}cqh`; im.style.bottom = `${-(e.h - e.gy) * kk}cqh`; };
      a.use = bb => { const ns = sheet(who, bb); if (!ns) return false; a.s = ns; pre(ns); place(); a.cur = -1; return true; };
      a.show = i => { if (i !== a.cur) { a.cur = i; im.src = frame(a.s, i); } };
      a.pose = (i, ms, back) => { a.show(i); later(ms, () => { if (a.cur === i) a.show(back || 0); }); };
      pre(S0); place(); a.show(o.i || 0);
      return a;
    }
    // a prop / effect cell at walk scale; anchor: the cell's bottom centre (default), its centre (o.mid), the picture's own bottom centre (o.own), or o.fa = [fx, fy] of the cell
    function cellEl(parent, p, i, x, y, o) {
      o = o || {}; const w = el('div', `prp${o.left ? ' l' : ''}${o.cls ? ` ${o.cls}` : ''}`, null, parent), im = el('img', null, null, w); let c0 = -1;
      im.alt = ''; pos(w, x, y);
      const kk = (o.h || H()) / FIG * (o.s || 1);
      function set(j) {
        if (j === c0) return; c0 = j; const c = p.e.c[j]; im.src = propSrc(p, j);
        const ax = o.fa ? c[4] * o.fa[0] : o.ax != null ? o.ax : o.own ? c[2] + c[0] / 2 : c[4] / 2, ay = o.fa ? c[5] * o.fa[1] : o.ay != null ? o.ay : o.own ? c[3] + c[1] : o.mid ? c[5] / 2 : c[5];
        im.style.width = `${c[0] * kk}cqh`; im.style.height = `${c[1] * kk}cqh`; im.style.left = `${(c[2] - ax) * kk}cqh`; im.style.top = `${(c[3] - ay) * kk}cqh`;
      }
      for (let j = 0; j < p.e.n; j++) new Image().src = propSrc(p, j);
      set(i); return { el: w, set };
    }
    // a prop cell, its own picture's bottom centre on (x, y), at height h (school demo propEl)
    function propEl(parent, p, i, x, y, h, cls) {
      const w = el('div', `prp ${cls || ''}`, null, parent), im = el('img', null, null, w), c = p.e.c[i], kk = h / FIG;
      im.alt = ''; im.src = propSrc(p, i); pos(w, x, y);
      im.style.width = `${c[0] * kk}cqh`; im.style.height = `${c[1] * kk}cqh`; im.style.left = `${-c[0] / 2 * kk}cqh`; im.style.top = `${-c[1] * kk}cqh`;
      return w;
    }
    function burst(parent, b, a, z, x, y, o) {
      const p = prop(b); if (!p) return;
      const c = cellEl(parent, p, a, x, y, o); let j = a;
      if (RM.matches) { c.set(Math.round((a + z) / 2)); setTimeout(() => c.el.remove(), 400); return; }
      (function step() { if (!c.el.isConnected) return; if (j > z) { c.el.remove(); return; } c.set(j++); setTimeout(step, 110); })();
    }
    // (Dec 28) a figure's height for its feet at `top` (% from the top) on a ground seen in perspective: near = [top, h] at the
    // front, far = [top, h] further back, straight between them, held at the two ends
    function persp(top, near, far) { const k = Math.max(0, Math.min(1, (near[0] - top) / ((near[0] - far[0]) || 1))); return near[1] + (far[1] - near[1]) * k; }
    function placeSprite(img, e, h) { const sc = h / FIG; img.style.height = `${e.h * sc}cqh`; img.style.left = `${-e.ax * sc}cqh`; img.style.bottom = `${-(e.h - e.gy) * sc}cqh`; }
    // a CG over the backdrop (under the talk box). name: a CG slug; ph: what stands in until it's cut (another CG, or a
    // background, crossfaded in as the backdrop). cg(null) fades it out.
    // NEW (Dec 11, Kat's trip groups): a CG shows only when everyone drawn in it (DRAWN) came on this trip; otherwise it's
    // as if it weren't cut (its `ph`, or nothing). No one is told why; the trip just goes on.
    const drawnOk = n => (DRAWN[String(n).replace(/^eqx-trip-/, '')] || []).every(came);
    function cg(nm, ph) {
      const old = F.querySelector('.cgl'); if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 800); }
      if (!nm) return null;
      let use = listed('cg', nm) && drawnOk(nm) ? nm : null;
      if (!use && ph) { if (listed('cg', ph) && drawnOk(ph) && !(Array.isArray(TX.bg) && TX.bg.includes(ph.replace(`eqx-trip-${AID}-`, '')))) use = ph; else { setBg(F, ph); return 'bg'; } }
      if (!use) return null;
      const c = dyn(F, 'cgl'); c.style.backgroundImage = `url(${CGP}${use}.webp)`; void c.offsetWidth; c.classList.add('on');
      const S = g.S, a = S.album || (S.album = { v: 1 }), list = a.cg || (a.cg = []); if (!list.includes(use)) { list.push(use); g.saveQuiet ? g.saveQuiet() : g.save(); }
      return 'cg';
    }
    const cgLine = (nm, ph) => () => cg(nm, ph);
    // a walk-in's figure height and ground line (cqh up from the bottom) for a place's `walk`, scaled down on phones
    function walkDims(P) {
      P = P && typeof P === 'object' ? P : {}; const ph = PHONE.matches;
      if (ph && P.ph) P = Object.assign({}, P, P.ph); // (Dec 28) a place's own phone values (walk.ph: the same keys)
      // (a phone shows only the middle of the picture, and a cqh is far wider there: the height is capped, the ground kept)
      return { h: P.h ? (ph ? Math.min(36, P.h * .75) : P.h) : (ph ? 24 : 34), y: P.y != null ? (ph ? P.y * .9 : P.y) : (ph ? 22 : 24) };
    }
    // the day plan's walk-in: Solar (and whoever she picked, if they have a walk sheet) walk in from the left, then rest
    // a place can set its own walk-in (Dec 28 2026, Kat: the river steps' pair looked tiny, the lake pair walked on water):
    // place.walk = { h, y, x, gap, from } — figure height and ground line (cqh up from the bottom), where Solar stops (% from
    // the left), the spacing, and from: 'right' to walk in from the right (both mirrored, the friend behind her on the right);
    // walk: false = no walkers there (open water, sky, a close-up: the portrait and the line still show). o overrides it
    // (walkIn(null, { … }) for a walk-in with no planner place).
    function walkIn(d, o) {
      const old = F.querySelector('.walkers'); if (old) old.remove();
      const P0 = o !== undefined ? o : (d && d.place ? d.place.walk : undefined);
      if (P0 === false || !sheet('solar', 'walk')) return;
      const ids = ['solar']; if (d && d.who && sheet(d.who, 'walk')) ids.push(d.who);
      const ph = PHONE.matches, P1 = P0 && typeof P0 === 'object' ? P0 : {}, P = ph && P1.ph ? Object.assign({}, P1, P1.ph) : P1, D = walkDims(P), R = P.from === 'right', S0 = R ? 112 : -12;
      const Wk = dyn(F, 'walkers'), TT = 2.6, GY = `calc(100% - ${D.y}cqh)`; let t = 0, rested = false;
      const ws = ids.map((id, j) => { const a = actor(Wk, id, 'walk', S0, GY, { i: 2, h: D.h, left: R }); a.to = (P.x != null ? (ph ? Math.max(30, Math.min(56, P.x)) : P.x) : (ph ? 34 : 26)) + (R ? 1 : -1) * j * (P.gap != null ? (ph ? Math.max(16, P.gap) : P.gap) : (ph ? 16 : 9)); return a; });
      const put = q => ws.forEach(a => { a.el.style.left = `${S0 + (a.to - S0) * q}%`; });
      const rest = () => ws.forEach(a => { if (T.rest && a.use(T.rest)) a.show(0); else a.show(2); });
      if (RM.matches) { put(1); rest(); return; }
      put(0);
      loop(dt => {
        if (!Wk.isConnected) return false;
        t += dt; const q = Math.min(1, t / TT);
        put(1 - (1 - q) * (1 - q));
        if (q < 1) ws.forEach((a, j) => a.show(Math.floor(t * 9 + j * 3) % a.s.e.n));
        else { if (!rested) { rested = true; rest(); } ws.forEach((a, j) => { if (T.rest && a.s.k.indexOf(T.rest) === 0) a.show(Math.floor(t / 1.1 + j) % 2); }); if (!T.rest) return false; }
      });
    }

    // ── the game ──
    function bond(id, n) { if (!id || id === 'solar' || !n) return 0; const got = g.bond(linkOf(id), n) || 0; if (got) { s.gained = (s.gained || 0) + got; } return got; }
    const came = id => id === 'solar' || (s.who || []).includes(id);
    const only = (list, fallback) => { const l = list.filter(came); return l.length ? l : (fallback || []).filter(came).slice(0, 1); };
    function skippable(fn) { if (cur) { cur.skip = fn || null; paintSkip(); } }
    function music(m) { const M = W.FemcScene && W.FemcScene.Music; if (!M) return; try { M.duck(false); if (m) M.set(m); } catch (e) { /* the scene's music is fine as it is */ } }
    function flag(id) { g.effect({ flag: { [id]: true } }); }

    return { F, T, st: s, RM, PHONE, NAMES, name, face, bg, later, loop, alive, now, el, dyn, clear, onKey,
      setBg, fx, toast, scene, card, planner, beat, say, duo, love, sfx, hush, sheet, frame, prop, propSrc, uiSrc, scrollSrc, layerSrc, icon, H, pos, actor, cellEl, propEl, burst, placeSprite,
      cg, cgLine, walkIn, walkDims, persp, bond, came, only, dating, skippable, music, flag, FIG, md: g.mdOf(g.S.day), save: () => g.save(),
      get eer() { return !!s.eer; }, get who() { return (s.who || []).slice(); } };
  }

  // Who came (fixed at the trip's start) and the rare roll (once, saved; a reload can't re-roll).
  function begin(T, s) {
    if (!s.who) s.who = (T.cast || []).filter(around);
    if (s.eer == null) {
      s.eer = mem.force === 'eerie' ? true : mem.force === 'plain' ? false : Math.random() < (T.odds || 1 / 3);
      mem.force = null;
      if (s.eer) G().effect({ flag: { [`trip.${T.id}.eerie`]: true } });
    }
    s.start = s.start == null ? G().S.day : s.start;
  }

  function play(o) {
    o = o || {};
    const T = DATA[o.trip];
    return new Promise(res => {
      if (!T || !G()) return res({ won: true, grade: 'B' });
      const s = st(T.id), parts = (o.parts || []).filter(p => T.parts[p]);
      const F = document.createElement('div');
      F.className = `eqt t-${T.id}`; F.tabIndex = 0; F.dataset.padnav = '';
      F.setAttribute('role', 'application'); F.setAttribute('aria-label', T.title || 'A trip');
      F.innerHTML = '<i class="redwash"></i><i class="vig"></i><i class="grain"></i><div class="eqt-veil"></div><button type="button" class="eqt-skip" hidden>Skip ▸</button>';
      F.classList.toggle('rm', RM.matches);
      document.body.appendChild(F);
      cur = { F, keys: [], ups: [], skip: null, asking: false };
      const ctx = makeCtx(F, T, s);
      cur.ctx = ctx;
      F.querySelector('.eqt-skip').addEventListener('click', e => { e.stopPropagation(); if (cur && cur.skip && !cur.asking) askSkip(); });
      W.addEventListener('keydown', onKeyCap, true); W.addEventListener('keyup', onKeyCap, true);
      F.focus({ preventScroll: true });
      ctx.music(T.music || 'trip');
      if (o.eerie != null) s.eer = !!o.eerie;
      let i = 0, out = null;
      const close = () => {
        W.removeEventListener('keydown', onKeyCap, true); W.removeEventListener('keyup', onKeyCap, true);
        ctx.clear(); F.classList.add('out');
        setTimeout(() => F.remove(), RM.matches ? 0 : 350);
        cur = null; G().save();
        res(out || { won: true, grade: 'B' });
      };
      /* (Dec 28, Kat: "the trips are happening wayyyyy too fast … i dont even have time to process whats happening")
         Between parts the screen fades to black and shows where and when the next one is (the data's `at: { <part>: { k:
         'Day 1 · Evening', t: 'The campsite', p: 'an optional line' } }`, or a function (ctx) returning one, or nothing),
         and waits there for a click, a tap, Enter or Space, with the talk box's ▸. The part then starts under the black and
         the black lifts. A part with no `at` entry gets the fade alone when it follows another part (a slot's first part
         with none starts as before: those open on their own title card, which waits too). Reduced motion: no fade, the
         card just appears and still waits. */
      const V = F.querySelector('.eqt-veil');
      const between = (p, first, run) => {
        let a = (T.at || {})[p]; if (typeof a === 'function') a = a(ctx);
        if (!a && first) { ctx.clear(); return run(); }
        V.innerHTML = ''; V.classList.toggle('now', first); V.classList.add('on');
        const lift = () => { V.classList.remove('on', 'now'); V.innerHTML = ''; };
        setTimeout(() => {
          if (!cur || cur.F !== F) return;
          ctx.clear();
          if (!a) { run(); return lift(); }
          const t0 = performance.now(); let went = false;
          V.innerHTML = `<div class="vc"><span class="k">${a.k || ''}</span><h3>${a.t || ''}</h3>${a.p ? `<p>${a.p}</p>` : ''}<i class="bar"></i><i class="tnext" aria-hidden="true">▸</i></div>`;
          const go = () => { if (went || !cur || cur.F !== F || performance.now() - t0 < 350) return; went = true; V.removeEventListener('click', go); offK(); run(); lift(); };
          const offK = ctx.onKey(e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) go(); } });
          V.addEventListener('click', go);
        }, first || RM.matches ? 0 : 430);
      };
      const step = () => {
        if (i >= parts.length || s.declined) return close();
        const p = parts[i++], first = i === 1;
        if (!T.parts[p].noBegin && !s.declined) begin(T, s);
        let went = false;
        between(p, first, () => T.parts[p](ctx, r => {
          if (went) return; went = true;
          if (!o.test) s.done[p] = true;
          if (r && typeof r === 'object') { s.res = Object.assign(s.res || {}, { [p]: r }); out = { won: r.won !== false, grade: r.grade || 'B' }; }
          G().save();
          step();
        }));
      };
      step();
    });
  }
  W.FemcEqxTrip = { play };

  /* ── Debug ── */
  W.__eqxTrips = {
    state: () => { const g = G(), S = g.S; return { trips: JSON.parse(JSON.stringify(S.eqxTrips || {})), today: g.dayInfo().trip || null, slot: S.slot, plan: g.tripPlan() }; },
    force: v => { mem.force = v || null; return mem.force; },
    play: (trip, part, eerie) => play({ trip, parts: [].concat(part), eerie, test: true }),
    go: trip => {
      const g = G(), T = DATA[trip]; if (!T) return 'no such trip';
      const S = g.S; S.day = g.dayOf(T.cal.from); S.slot = 'early'; S.phase = 'play'; S.started = true; S.pending = null;
      const x = all(); delete x[trip];
      g.save(); W.FemcGameUI && W.FemcGameUI.run(); return `${trip}: ${T.cal.from} early`;
    },
    reset: trip => { const x = all(); delete x[trip]; G().save(); return 'cleared'; },
    data: DATA
  };
})();
