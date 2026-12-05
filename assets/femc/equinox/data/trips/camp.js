/* Persona 3: Equinox · lake camp (demo 106, mockups/equinox-ideas/trip-camp.html, ported Dec 4 2026 with art batch 226; the
   engine is equinox/trips.js, whose header documents the data shape). Trip id 'camp' (the art's name: eqx-trip-camp-*,
   trips/camp/).
   Dates (lead, Dec 2): Wed 8/18 to Thu 8/19, the summer break, between the fixed 8/17 early scene and the 8/20 night. Both
   summer trips are kept (the beach is 8/3). Who comes: the dorm and the friends Solar has met, each if around (trips.js
   `around`). Declinable: the invitation has "(Stay home this time.)", which gives the two days back.
   The day:   8/18  early    depart (title card, the invitation, the walk in to the lake)
                    after    plan (the planner: one afternoon slot: the lake, the woods, the campsite)
                    evening  curry (camp curry at dusk)
                    late     courage (the test of courage, the rare light across the lake) + dock (the stars)
              8/19  early    morning (the campsite in the morning; on the rare roll, the cliff)
                    after    home (the bus)
                    evening  nothing (skipped, as the ski weekend's) · late the plain bedtime
   Ported as the demo plays, with (lead's decisions, Dec 2): the test-of-courage partner is Solar's pick (from whoever came);
   the curry grade is a small buff for the next Well night (below); the eerie roll is trips.js's 1 in 3, once at the start.
   Pick lists and named lines are filtered by who came: an ingredient's helper, the dinner verdicts, the scarers on the path,
   the rules (Junpei, else Akihiko / Yukari / Haechan), Fuuka's map on the rare night (else Mitsuru / Jungwon / Aigis), Koromaru's
   watch only if he came. With nobody to pick, Solar walks the path alone (NEW lines). The rare morning look across the lake
   moved from the end of the path to 8/19's morning (it says "in the morning").
   ♪ (trips.js bond): planner picks +1; the path partner +1 (time together; the demo: "counts as a link moment"); the dock pick
   +2 and +1 more when dating them. A romance partner on the path (trips.js `dating`) gets one closer NEW line at the shrine.
   The curry buff (Kat's answer, Dec 2: "a small buff on the next Well night, a full stomach"): grade A packs two portions,
   B one, C and D none (s.meal = { g, n, used }). camp.js wraps FemcGame.makeHandoff (only this page loads it): the next
   'tartarus' (the Well) handoff gets request.kits.eqx_camp_curry = n, which battle.js already adds as night-only items
   (Shinjiro's leftovers' path); the item itself is defined in equinox/battle/well.js (Camp Curry: heals the party 20%,
   only good that night). Once used, never again this playthrough; NG+ cooks again.
   Art in use (EQX_TRIPS.camp, art batch 226): backgrounds lake, woods, campsite, path, shrine; the path's far layer and
   floor strip (layers.path) behind the walk; everyone's walk (the planner's walk-in, Solar's arrival), curry (Solar and one
   helper at the fire: fanning while she holds, stirring, tasting when an ingredient goes in, recoiling from the smoke, the
   ladle up on an A or B) and dark sheets (Solar and her partner creep while she holds, jump at a scare, laugh it off when
   the light finds it); props pot (empty → vegetables → simmering → bubbling when too hot → perfect → catching) and
   ingredients (in each called button).
   Still stand-ins (the real file replaces each by itself, trips.js "Art"; `ph` below, or the demo's drawn piece):
     campsite-dusk, campfire, morning -> campsite (dimmed)      dock, lake-light, cliff -> lake (dimmed)
     every CG (dock-*, path-*, curry, sheet, campfire-cg, farlight, koromaru): none (camp.js only shows one once cut)
     the title card, the planner badges, campkit, scares (Junpei's sheet), fx-fire, fx-farlight, fx-flashlight -> the
     demo's drawn pieces (the drawn sheet, flames, the far light and the light hole)
     anyone with no camp sheet (S.E.E.S., Koromaru) -> the drawn figure on the path, nobody at the fire
   New lines (not in the demo) are marked NEW. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  // is this background / CG cut (EQX_TRIPS.camp.bg | cg lists the slugs)? trips.js shows an unlisted CG only when the trip
  // has no list at all, so camp.js asks first (no 404 before the CGs come)
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).camp || {})[k]) || []).includes(slug);
  const cgIf = (T, slug) => () => { if (has('cg', slug)) T.cg(`eqx-trip-camp-${slug}`); };
  // a stand-in background is dimmed to the time of day it stands in for
  const DIM = { 'eqx-trip-camp-campsite-dusk': 'brightness(.55) sepia(.3)', 'eqx-trip-camp-campfire': 'brightness(.32) saturate(.7)', 'eqx-trip-camp-morning': 'brightness(.85) saturate(.7)',
    'eqx-trip-camp-dock': 'brightness(.3) saturate(.6)', 'eqx-trip-camp-lake-light': 'brightness(.25) saturate(.5)', 'eqx-trip-camp-cliff': 'brightness(.7) saturate(.5)' };
  const bgOf = n => ({ bg: n, filter: has('bg', n.replace('eqx-trip-camp-', '')) ? null : DIM[n] || null });
  const setBg = (T, n, f) => { const b = bgOf(n); T.setBg(T.F, n, f || b.filter); };

  const PLAN = { title: 'Lake camp · <span>the afternoon</span>', sub: '8/18 · summer break', slots: [
    { k: 'Day 1 · Afternoon', q: 'Tents up. A few hours until dinner.', places: [
      { n: 'The lake', s: 'cold, clear, a raft in the middle', bg: 'eqx-trip-camp-lake', ic: 0, who: ['haechan', 'minji', 'akihiko', 'koromaru'], lines: {
        haechan: 'He swims out to the raft and lies on it like a starfish, and when she climbs up he pretends it’s his raft and charges rent.',
        minji: 'Minji swims under the raft and comes up on the other side, gasping, delighted, like she found a secret room.',
        akihiko: 'Akihiko swims laps across the whole lake. Solar sits on the raft and counts for him.',
        koromaru: 'Koromaru swims beside her the whole way out, very serious, as if he’s on duty.', _: '' } },
      { n: 'The woods', s: 'a trail, a stream, cicadas', bg: 'eqx-trip-camp-woods', ic: 1, who: ['jungwon', 'fuuka', 'hanni'], lines: {
        jungwon: 'Jungwon finds a stream and builds a tiny dam with total seriousness, and is genuinely proud.',
        fuuka: 'Fuuka identifies every bird by its song. She’s wrong about one and laughs at herself for a long time.',
        hanni: 'Hanni catches a cicada, apologises to it, and lets it go, and it lands in Solar’s hair.', _: '' } },
      { n: 'The campsite', s: 'hammocks, cards, a radio', bg: 'eqx-trip-camp-campsite', ic: 2, who: ['jihoon', 'hyein', 'junpei', 'yunjin'], m: 'happy', lines: {
        jihoon: 'Jihoon strings up a hammock for two. It holds for nine minutes. The nine minutes are excellent.',
        hyein: 'Hyein braids everyone’s hair, in order, whether they asked or not.',
        junpei: 'Junpei says he’s “prepping something for tonight” and won’t say what. He has a bedsheet.',
        yunjin: 'Yunjin finds a station on the radio that only plays old ballads and makes everyone slow-dance with a tent pole.', _: '' } }] }] };

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-lake', 'brightness(.8)');
    T.card(F, { k: 'Equinox · 8/18 · summer break', t: 'Lake <span>camp</span>', p: 'Two buses and a long walk with everything on their backs.', art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'Two days by a lake in the mountains: tents, a fire, nobody’s parents. Mitsuru has booked the pitches. The first bus is at seven. Is Solar coming?' /* NEW */,
          pick: [{ t: '(Pack the tent and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        T.scene(F, [() => T.walkIn(null), { bg: 'eqx-trip-camp-lake', k: 'Day 1 · Midday<small>The lake</small>', t: '(The trail comes out of the trees and there it is: flat, still, very clear.) The far side is just rock, straight down into the water. Okay. Tents first.' /* NEW */ },
          () => { const w = F.querySelector('.walkers'); if (w) w.remove(); }], () => done());
      });
    }, 2400);
  }
  function plan(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-campsite', 'brightness(.75)');
    const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => T.walkIn(d),
      slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.planner(F, cfg, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
  }

  /* ── 2 · camp curry (dusk) ── */
  // [name, helper, the demo's line, NEW line when the helper didn't come]
  const INGS = [['Onions', 'fuuka', 'Fuuka chopped them crying', 'everyone chopped them crying' /* NEW */], ['Carrots', 'ken', 'Ken peeled them', 'mostly peeled' /* NEW */],
    ['Potatoes', 'junpei', 'Junpei didn’t', 'nobody peeled these' /* NEW */], ['Meat', 'akihiko', 'Akihiko’s idea of a portion', 'a lot of it' /* NEW */],
    ['The roux', null, 'the whole box'], ['Secret ingredient', 'haechan', 'Haechan won’t say', 'nobody will say' /* NEW */]];
  const VERDICT = { A: [['mitsuru', 'surprised', 'This is… genuinely very good. Who taught you?'], ['junpei', 'happy', 'Thirds. I’m having thirds. Nobody look at me.']],
    B: [['akihiko', 'happy', 'Solid. Good protein. I’d eat this before a match.'], ['hanni', 'happy', 'It tastes like camping! That’s a compliment!']],
    C: [['yukari', 'neutral', 'It’s… curry-adjacent. It’s fine! It’s warm!'], ['haechan', 'smirk', 'The secret ingredient was regret.']],
    D: [['fuuka', 'flustered', 'Oh! It’s… crunchy. Curry can be crunchy. I think.'], ['koromaru', 'happy', '(Koromaru eats his share and then everyone else’s. He has no notes.)']] };
  const QUIET = { A: 'The pot is scraped clean in ten minutes. Somebody licks the ladle.' /* NEW */, B: 'Everyone goes back for seconds without being asked.' /* NEW */,
    C: 'Everyone eats it. It’s warm, and they’re outside, and that’s most of it.' /* NEW */, D: 'Dinner is mostly rice tonight. Nobody minds as much as they say.' /* NEW */ };
  // who cooks with her: the first who came of these, with a curry sheet (else nobody stands at the fire with her)
  const COOKS = ['haechan', 'hanni', 'jungwon', 'minji', 'hyein', 'yunjin', 'jihoon'];
  function curry(T, done) {
    setBg(T, 'eqx-trip-camp-campsite-dusk');
    T.card(T.F, { k: 'Day 1 · dusk', t: 'Camp <span>curry</span>', p: 'Hold (mouse, finger or Space) to fan the fire. Keep the heat in the dashed band. Click each ingredient when it’s called.' }, () => playCurry(T, done), 2800);
  }
  function playCurry(T, done) {
    const F = T.F, s = T.st, C = T.dyn(F, 'cu');
    let heat = 0.3, fan = false, cook = 0, burnt = 0, t = 0, ii = 0, nextI = 2.5, late = 0, ontime = 0, over = false;
    const DUR = 26, BAND = [0.45, 0.72];
    C.innerHTML = '<i class="pot"></i><i class="stew"></i><div class="fire"><i></i><i></i><i></i><i></i></div><i class="logs"></i>' +
      `<div class="heat"><i class="band" style="bottom:${BAND[0] * 100}%;height:${(BAND[1] - BAND[0]) * 100}%"></i><i class="lv"></i></div><div class="done"><i></i></div>`;
    const lv = C.querySelector('.lv'), dn = C.querySelector('.done i'), fl = C.querySelectorAll('.fire i');
    const hud = T.dyn(F, 'hud', '<span class="t">Camp curry<small>Hold to fan · keep it in the band</small></span><span class="s"><b data-cs>0%</b><small>cooked</small></span>');
    // art batch 226: Kat's pot over the drawn flames (its stage follows the cooking), Solar's curry sheet on the left and one
    // helper's on the right (mirrored to face the pot), closer than the walk (42cqh), feet at 90%
    const CK = T.PHONE.matches ? 30 : 42, GY = '90%', PT = T.prop('pot'), IG = T.prop('ingredients');
    let pot = null;
    if (PT) { C.classList.add('art'); pot = T.cellEl(C, PT, 0, 50, '72%', { h: CK, own: true, cls: 'apot' }); }
    const ME = T.actor(C, 'solar', 'curry', T.PHONE.matches ? 22 : 30, GY, { h: CK, i: 2 });
    const helper = COOKS.find(w => T.came(w) && T.sheet(w, 'curry')) || null;
    const HP = helper ? T.actor(C, helper, 'curry', T.PHONE.matches ? 78 : 70, GY, { h: CK, left: true, i: 2 }) : null;
    let busy = 0, hbusy = 0;
    const pose = (a, i, ms) => { if (!a) return; a.show(i); if (a === ME) busy = ms / 1000; else hbusy = ms / 1000; };
    const offUp = () => { fan = false; };
    C.addEventListener('pointerdown', e => { if (!e.target.closest('.ing')) fan = true; });
    window.addEventListener('pointerup', offUp);
    T.onKey(e => { if (e.key === ' ') { e.preventDefault(); fan = true; } });
    T.onKey(e => { if (e.key === ' ') fan = false; }, true);
    T.skippable(() => { if (over) return; over = true; end(true); });
    let ingEl = null, ingT = 0;
    function callIng() {
      if (ii >= INGS.length) return;
      const j = ii++, I = INGS[j], sub = I[1] && !T.came(I[1]) ? I[3] : I[2];
      ingEl = T.el('button', 'ing', `${IG ? `<img src="${T.propSrc(IG, j)}" alt="">` : ''}${I[0]}<small>${sub}</small>`, C); ingEl.type = 'button';
      ingEl.style.left = `${15 + Math.random() * 50}%`; ingEl.style.top = `${IG ? 4 + Math.random() * 10 : 10 + Math.random() * 18}%`; ingT = 1.8;
      ingEl.addEventListener('pointerdown', e => { e.stopPropagation(); if (!ingEl || over) return; ontime++; cook += 0.05; T.toast(F, `${I[0]} in!`, true); ingEl.remove(); ingEl = null; pose(ME, 3, 700); pose(HP, 3, 900); });
    }
    let fanT = 0;
    T.loop(dt => {
      if (over || !C.isConnected) return false;
      t += dt; if (t >= DUR) { over = true; end(false); return false; }
      heat += (fan ? 0.55 : -0.28) * dt + (Math.random() - 0.5) * 0.04; heat = Math.max(0, Math.min(1, heat));
      const inBand = heat >= BAND[0] && heat <= BAND[1];
      if (inBand) cook += dt / 18;
      if (heat > 0.9) { burnt += dt; if (Math.random() < dt * 3) { const sm = T.el('i', 'smoke', null, C); setTimeout(() => sm.remove(), 1200); if (busy <= 0 && Math.random() < 0.4) pose(ME, 5, 700); } }
      cook = Math.min(1, cook);
      lv.style.height = `${heat * 100}%`; dn.style.height = `${cook * 100}%`; hud.querySelector('[data-cs]').textContent = `${Math.round(cook * 100)}%`;
      fl.forEach((f, k) => f.style.setProperty('--h', (0.25 + heat * 0.9 + (k % 2) * 0.08).toFixed(2)));
      // the pot: empty until the first ingredient, vegetables in, then simmering, bubbling hard when too hot, perfect near the end, catching when it burns
      if (pot) pot.set(burnt > 1 ? 5 : heat > BAND[1] + 0.05 ? 3 : cook >= 0.85 ? 4 : cook > 0.25 ? 2 : ontime + late ? 1 : 0);
      // Solar fans while she holds (cells 1-2), else stirs (3); the helper stirs, tastes now and then
      busy -= dt; hbusy -= dt; fanT += dt;
      if (ME && busy <= 0) ME.show(fan ? (Math.floor(fanT * 7) % 2) : 2);
      if (HP && hbusy <= 0) { if (Math.random() < dt * 0.25) pose(HP, 3, 900); else HP.show(2); }
      nextI -= dt; if (nextI <= 0 && !ingEl) { callIng(); nextI = 3 + Math.random(); }
      if (ingEl) { ingT -= dt; if (ingT <= 0) { late++; T.toast(F, 'It went in late'); ingEl.remove(); ingEl = null; } }
    });
    function end(skipped) {
      T.skippable(null); window.removeEventListener('pointerup', offUp); fan = false;
      if (ingEl) { ingEl.remove(); ingEl = null; }
      const score = cook * 100 - burnt * 12 + ontime * 3 - late * 4, gr = skipped ? 'C' : score > 85 ? 'A' : score > 60 ? 'B' : score > 35 ? 'C' : 'D';
      if (ME) ME.show(gr === 'A' || gr === 'B' ? 4 : 2); if (HP) HP.show(gr === 'A' || gr === 'B' ? 4 : 3);
      // the full stomach (Kat, Dec 2): A packs two portions for the next Well night, B one
      const n = gr === 'A' ? 2 : gr === 'B' ? 1 : 0;
      s.picks.curry = gr; s.meal = n ? { g: gr, n, used: false } : null; T.save();
      const said = VERDICT[gr].filter(l => T.came(l[0]));
      const L = [{ t: skipped ? 'Solar hands the fan to someone else and the curry gets made anyway, somehow. Nobody asks how.' /* NEW */ : `Grade ${gr}. ${Math.round(cook * 100)}% cooked, ${ontime} ingredients on time${burnt > 1 ? ', and the bottom caught.' : '.'}` }]
        .concat(said.length ? said.map(l => ({ stand: { id: l[0], m: l[1] }, who: l[0], m: l[1], t: l[2] })) : [{ t: QUIET[gr] }], [{ stand: null }], cgIf(T, 'curry'));
      if (n) L.push(() => T.toast(F, n === 2 ? 'Two portions packed for the next night in the Well' : 'A portion packed for the next night in the Well' /* NEW */, true));
      L.push(() => T.cg(null));
      T.scene(F, L, () => { hud.remove(); if (C.isConnected) C.remove(); done({ won: n > 0, grade: gr, cook: Math.round(cook * 100), ontime, late }); });
    }
  }

  /* ── 3 · the test of courage (9 p.m.) ── */
  const MATES = { haechan: 'He walks half a step ahead, on the side the noises come from.', jungwon: 'He says he isn’t scared. His hand says otherwise.', hanni: 'She talks the whole way to keep the dark away.', minji: 'She doesn’t talk at all. She hums.', jihoon: 'He holds the flashlight for her and points it at his own face every so often, to be funny.' };
  const MADE = { haechan: 'Take two. One for me. I’m not touching that box.', jungwon: 'We did it. I wasn’t scared. Can we go back now.', hanni: 'WE’RE ALIVE. Take the token, take the token—', minji: 'Got it. Let’s go before Junpei finds another sheet.', jihoon: 'Token. Great. I’m going to tell everyone I was brave.' };
  // a romance partner gets one closer line at the shrine (Kat: special events have a romance moment; romance = closer)
  const CLOSE = { haechan: 'He doesn’t let go of her hand on the way down. Nobody at camp says anything. Everybody saw.' /* NEW */,
    jungwon: 'On the step he takes the token, then her hand, and keeps both all the way back.' /* NEW */,
    minji: 'Minji stops humming at the top and kisses her once, quickly, in the dark, like it was part of the dare.' /* NEW */,
    jihoon: 'He turns the flashlight off at the top, just for a second, and leans his forehead on hers.' /* NEW */,
    hanni: 'Hanni stops talking, finally, and just holds on.' /* NEW */ };
  function courage(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-path', 'brightness(.3) saturate(.6)');
    const list = Object.keys(MATES).filter(T.came);
    const host = T.only(['junpei'], ['akihiko', 'yukari', 'haechan'])[0] || null;
    let mate = list[0] || null;
    const pick = list.map(w => ({ t: T.name(w), fn: () => { mate = w; } }));
    const rules = 'Okay! Rules! Pairs only, one flashlight, bring back a token or you didn’t go. And there’s DEFINITELY nobody hiding on the path. Who’s your partner?';
    const L = host ? [{ stand: { id: host, m: 'happy' }, who: host, m: 'happy', t: rules, pick: pick.length > 1 ? pick : null }, { stand: null }]
      : [{ t: 'Somebody has hung a paper streamer at the start of the path. A token box at the top, it says. Bring one back.' /* NEW */, pick: pick.length > 1 ? pick : null }];
    T.scene(F, L, () => {
      s.picks.path = mate;
      if (mate) T.bond(mate, 1);
      T.save();
      T.card(F, { k: mate ? `Solar &amp; ${T.name(mate)}` : 'Solar, alone' /* NEW */, t: 'Up the <span>path</span>', p: mate ? 'Hold to walk. Aim the light with the mouse (or drag). H or the button to hold hands.' : 'Hold to walk. Aim the light with the mouse (or drag).' }, () => playPath(T, mate, host, done), 2600);
    });
  }
  function playPath(T, mate, host, done) {
    const F = T.F, s = T.st, eer = T.eer, P = T.dyn(F, 'pa');
    let d = 0, walking = false, calm = 100, held = false, lx = 60, ly = 55, fs = 0, fx0 = 50, ft = 0, over = false, wt = 0;
    const END = 100, scares = [], hist = [];
    P.innerHTML = '<i class="trees"></i><i class="ground"></i><div class="ppl"><i></i><i class="b"></i><i class="hand"></i></div><i class="lake"></i><i class="shrine"></i><i class="far"><i></i></i><i class="glint"></i><i class="dark"></i><div class="calm"><i></i></div>';
    const ppl = P.querySelector('.ppl'), trees = P.querySelector('.trees'), ground = P.querySelector('.ground'), shrine = P.querySelector('.shrine'), calmEl = P.querySelector('.calm i'), far = P.querySelector('.far'), glint = P.querySelector('.glint');
    ppl.style.left = '28%';
    if (!mate) ppl.querySelector('.b').remove();
    // art batch 226: Kat's forest far layer and path strip (layers.path), scrolling with the walk (the layer at 0.4 of the
    // path's speed); the strip's walking surface on the ground line (74%)
    const FAR = T.layerSrc('path', 'far'), FLOOR = T.layerSrc('path', 'floor'), FH = 30;
    if (FAR) { P.classList.add('far-art'); trees.style.backgroundImage = `url(${FAR.src})`; }
    // the strip (its drawing above the surface stays see-through) over a dark fill from the surface down to the bottom
    const FT = FLOOR ? +(FLOOR.top / FLOOR.h * FH).toFixed(2) : 0;
    const floorAt = x => { ground.style.backgroundPosition = `${x}cqw 0, 0 0`; };
    if (FLOOR) {
      P.classList.add('floor-art');
      Object.assign(ground.style, { top: `calc(74% - ${FT}cqh)`, bottom: '0', height: 'auto', backgroundImage: `url(${FLOOR.src}), linear-gradient(transparent ${FT}cqh, #0d0304 ${FT}cqh)`,
        backgroundSize: `auto ${FH}cqh, 100% 100%`, backgroundRepeat: 'repeat-x, no-repeat' });
      floorAt(0);
    }
    // Solar and her partner on their dark sheets (creep 1-4, the startle, the shaky laugh); the drawn pair for anyone without
    const PH = T.PHONE.matches ? 20 : 26;
    const ME = T.actor(P, 'solar', 'dark', 28, '74%', { h: PH });
    const MA = mate ? T.actor(P, mate, 'dark', T.PHONE.matches ? 20 : 24, '74%', { h: PH }) : null;
    if (ME) ppl.classList.add('art');
    if (ME && mate && !MA) { ppl.classList.remove('art'); ppl.querySelector('i:not(.b):not(.hand)').style.visibility = 'hidden'; }
    let mb = 0, pb = 0;
    const jolt = () => { if (ME) { ME.show(4); mb = 0.55; } if (MA) { MA.show(4); pb = 0.6; } };
    const relief = () => { if (ME) { ME.show(5); mb = 0.7; } if (MA) { MA.show(5); pb = 0.8; } };
    // the scarers: the demo's three, each only if they came and isn't her partner; a face under the sheet once lit
    const SC = [[22, 'junpei', 'sheet'], [48, 'yukari', 'dangle'], [74, 'akihiko', 'sheet']];
    const spare = T.who.filter(w => w !== mate && w !== 'koromaru' && !SC.some(x => x[1] === w));
    SC.forEach(x => {
      const id = T.came(x[1]) && x[1] !== mate ? x[1] : spare.shift();
      if (!id) return;
      const n = T.el('div', `sc ${x[2] === 'dangle' ? 'dangle' : ''}`, '<i class="sheet"></i><i class="fc"></i>', P);
      n.querySelector('.fc').style.backgroundImage = `url(${T.face(id, 'happy')})`;
      scares.push({ el: n, at: x[0], id, st: 0, t: 0 });
    });
    const hud = T.dyn(F, 'hud', `<span class="t">Test of courage<small>Hold to walk · aim the light${mate ? ' · H to hold hands' : ''}</small></span><span class="s"><b data-pd>0%</b><small>of the way</small></span>`);
    const bar = mate ? T.dyn(F, 'mbar', '<button type="button" class="fb" data-h>Hold hands</button>') : null;
    function aim(e) { const r = P.getBoundingClientRect(); lx = (e.clientX - r.left) / r.width * 100; ly = (e.clientY - r.top) / r.height * 100; P.style.setProperty('--lx', `${lx}%`); P.style.setProperty('--ly', `${ly}%`); }
    const offUp = () => { walking = false; };
    P.addEventListener('pointermove', aim);
    P.addEventListener('pointerdown', e => { aim(e); walking = true; });
    window.addEventListener('pointerup', offUp);
    function hold() { if (!mate || over) return; held = !held; P.classList.toggle('held', held); bar.querySelector('button').textContent = held ? 'Let go' : 'Hold hands'; if (held) T.toast(F, `${T.name(mate)} holds on`, true); }
    if (bar) bar.addEventListener('click', e => { e.stopPropagation(); hold(); });
    T.onKey(e => {
      if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); walking = true; }
      if (e.key === 'h' || e.key === 'H') hold();
      if (e.key === 'ArrowLeft') { lx = 8; P.style.setProperty('--lx', '8%'); }
      if (e.key === 'ArrowUp') { lx = 70; P.style.setProperty('--lx', '70%'); }
    });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowRight') walking = false; }, true);
    T.skippable(() => { if (over) return; over = true; end(true, true); });
    const sx = at => 28 + (at - d) * 2.2;
    T.loop(dt => {
      if (over || !P.isConnected) return false;
      if (walking) d = Math.min(END, d + 6 * dt);
      ppl.classList.toggle('walk', walking);
      if (FAR) trees.style.backgroundPositionX = `${(-d * 2.2 * 0.4).toFixed(2)}cqw`; else trees.style.transform = `translateX(${-d * 2.2}cqw)`;
      if (FLOOR) floorAt((-d * 2.2).toFixed(2));
      shrine.style.left = `${sx(END + 8)}%`;
      hud.querySelector('[data-pd]').textContent = `${Math.round(d / END * 100)}%`;
      // the creep loops while she walks, cell 1 at rest; a jolt or the laugh holds a moment
      wt += walking ? dt : 0; mb -= dt; pb -= dt;
      if (ME && mb <= 0) ME.show(walking ? Math.floor(wt * 6) % 4 : 0);
      if (MA && pb <= 0) MA.show(walking ? (Math.floor(wt * 6) + 2) % 4 : 0);
      calm = Math.min(100, calm + (held ? 6 : 1.5) * dt);
      scares.forEach(sc => {
        const x = sx(sc.at); sc.el.style.left = `${x}%`;
        if (!sc.st && x < 54) { sc.st = 1; sc.t = 1.1; sc.el.classList.add('pop'); T.fx(F, 'shake'); jolt(); }
        if (sc.st === 1) {
          const lit = Math.abs(lx - x) < 9 && ly > 30;
          if (lit) { sc.st = 2; sc.el.classList.add('lit'); calm -= 4; T.toast(F, `It’s just ${T.name(sc.id)}`, true); relief(); }
          else { sc.t -= dt; if (sc.t <= 0) { sc.st = 2; sc.el.classList.add('lit'); calm -= held ? 14 : 28; T.fx(F, 'flash'); T.toast(F, `AAAH— oh. ${T.name(sc.id)}`); jolt(); } }
        }
      });
      // rare, staged: the light across the lake. 1 the lake opens out, 2 a light comes on, 3 it copies hers (mirrored, a
      // beat late), 4 it stops copying and holds on the pair, 5 point at it and it blinks twice back, then it's gone
      if (eer) {
        ft += dt; hist.push([ft, lx]); while (hist.length && hist[0][0] < ft - 0.6) hist.shift();
        const px = parseFloat(ppl.style.left) || 28;
        if (fs === 0 && d > 30) { fs = 1; P.querySelector('.lake').classList.add('on'); T.toast(F, 'The trees open on the lake', true); }
        if (fs === 1 && d > 38) { fs = 2; far.classList.add('on'); fx0 = 100 - lx; T.toast(F, 'A light, across the water'); }
        if (fs === 2) { fx0 += ((100 - hist[0][1]) - fx0) * Math.min(1, dt * 4); far.style.setProperty('--fa', `${(50 - fx0) * 0.5}deg`); if (d > 62) { fs = 3; far.classList.add('stare'); F.classList.add('eer'); T.fx(F, 'redflash'); T.toast(F, 'It stopped copying'); } }
        if (fs === 3) { fx0 += (px + 6 - fx0) * Math.min(1, dt * 0.8); far.style.setProperty('--fa', `${-(px - fx0) * 0.3}deg`); if (Math.abs(lx - fx0) < 8 && ly < 42) fs = 4; else if (d > 90) fs = 5; }
        if (fs === 4) { fs = 6; s.picks.blinked = true; far.classList.remove('on'); T.later(260, () => far.classList.add('on')); T.later(520, () => far.classList.remove('on')); T.later(780, () => far.classList.add('on')); T.later(1100, () => { far.classList.remove('on'); T.toast(F, 'It blinked back. Twice.'); }); }
        if (fs === 5) { fs = 6; far.classList.remove('on'); T.toast(F, '…gone'); }
        far.style.left = `${fx0}%`; glint.style.left = `${fx0}%`;
      }
      calm = Math.max(0, calm); calmEl.style.width = `${calm}%`;
      if (calm <= 0) { over = true; end(false); return false; }
      if (d >= END) { over = true; end(true); return false; }
    });
    function end(made, skipped) {
      T.skippable(null); window.removeEventListener('pointerup', offUp); walking = false; if (bar) bar.remove();
      if (ME) ME.show(made ? 5 : 4);
      const saw = eer && fs >= 2;
      s.picks.far = saw;
      const scared = !made ? (host || 'junpei') : null, m = mate;
      let L;
      if (made) {
        L = [() => { if (P.isConnected) P.remove(); setBg(T, 'eqx-trip-camp-shrine', 'brightness(.85)'); }, cgIf(T, m ? `path-${['haechan', 'jungwon', 'minji', 'jihoon'].includes(m) ? m : 'friends'}` : 'path-friends'),
          { k: 'Day 1 · 9:40 p.m.<small>The shrine</small>', t: skipped ? 'Solar takes the path at a run, eyes mostly shut, and arrives at the top out of breath and very proud.' /* NEW */ : `The little shrine at the top. ${m ? `${MATES[m]} ` : ''}The token box sits on the step.` }];
        if (m) L.push({ stand: { id: m, m: 'happy' }, who: m, m: m === 'haechan' ? 'smirk' : 'happy', t: MADE[m] });
        else L.push({ t: 'She takes one token, and then, because nobody is watching, a second one for the walk back.' /* NEW */ });
        if (m && T.dating(m) && CLOSE[m]) L.push({ stand: null, t: CLOSE[m] });
        L.push({ stand: null }, () => T.cg(null));
      } else {
        L = [{ t: `Solar’s nerve goes. ${m ? `They run the whole way back down, screaming, ${T.name(m)} laughing so hard they nearly fall.` : 'She runs the whole way back down, screaming, and laughing at herself before she reaches the bottom.' /* NEW */}` },
          { stand: { id: scared, m: 'happy' }, who: scared, m: 'happy', t: 'NO TOKEN! You didn’t go! It doesn’t count!' }, { stand: null }];
        if (!T.came(scared)) L.splice(1, 1);
      }
      if (saw) {
        const mapper = T.only(['fuuka'], ['mitsuru', 'jungwon', 'aigis'])[0] || null;
        L = L.concat([() => { F.classList.add('eer'); if (P.isConnected) P.remove(); setBg(T, 'eqx-trip-camp-lake-light'); }, cgIf(T, 'farlight')]);
        if (m) L.push({ stand: { id: m, m: 'serious' }, who: m, m: 'serious', t: 'That was somebody camping over there, right? Another group. Messing with us.' });
        else L.push({ t: 'Somebody camping over there, she tells herself. Another group. Messing with her.' /* NEW */ });
        L.push(() => T.cg(null), { stand: null, bg: 'eqx-trip-camp-campfire', filter: bgOf('eqx-trip-camp-campfire').filter, t: mapper ? `Back at camp, ${T.name(mapper)} unfolds the trail map by the fire. ${mapper === 'fuuka' ? 'She' : mapper === 'jungwon' ? 'He' : 'She'} looks at it for a long time.` : 'Back at camp, Solar unfolds the trail map by the fire. She looks at it for a long time.' /* NEW when not Fuuka */, red: true });
        if (mapper) L.push({ stand: { id: mapper, m: 'serious' }, who: mapper, m: 'serious', t: 'There isn’t a shore on that side. It’s a cliff. It goes straight down into the water.' });
        else L.push({ t: 'There isn’t a shore on that side. It’s a cliff, straight down into the water.' /* NEW */ });
        if (T.came('koromaru')) L.push({ stand: null }, cgIf(T, 'koromaru'), { t: 'Koromaru stands at the edge of the lake all night, facing the far side, and won’t come into the tent.' }, () => T.cg(null));
        L.push({ stand: null });
      }
      T.scene(F, L, () => { hud.remove(); if (P.isConnected) P.remove(); F.classList.remove('eer'); done({ won: made && !skipped, grade: skipped ? 'C' : made ? (calm > 50 ? 'A' : 'B') : 'C', made, rare: saw }); });
    }
  }

  /* ── 4 · the dock (midnight) ── */
  const DOCK = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'I used to know the names of these. I forget which sky I learned them under.' }, 'cg', { t: 'He names them anyway, wrong, with total confidence, and she corrects none of them.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'There’s a shooting star every few minutes in August. I read it. We just have to wait.' }, 'cg', { t: 'They wait. It comes. He grabs her arm and points so hard he nearly falls in the lake.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Move over. Your side of the dock has more sky.' } /* NEW */, 'cg', { t: 'She finds Solar’s hand on the boards without looking, and they lie there and don’t count anything.' } /* NEW */],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I can’t see any of these at home. Too many lights.' } /* NEW */, 'cg', { t: 'He’s quiet for a long time after that, and so is she, and it’s the good kind.' } /* NEW */],
    hanni: [{ who: 'hanni', m: 'happy', t: 'Let’s name one after us. That one. The one doing nothing.' }, 'cg', { t: 'They name it. It does nothing, beautifully, all night.' }],
    fuuka: [{ who: 'fuuka', m: 'neutral', t: 'It’s strange. The light we see left them before we were born.' }, 'cg', { t: 'She says it gently, and they lie there with their feet over the water, being very small together.' }],
    aigis: [{ who: 'aigis', m: 'neutral', t: 'I am counting them. I am at two thousand. I will tell you if I finish.' }, 'cg', { t: 'She doesn’t finish. Neither of them minds.' }]
  };
  // the dock CG per pick: the romances their own, friends the group one (EQUINOX-ART-TODO 56E-CG1..5; none cut yet)
  const DOCK_CG = { haechan: 'dock-haechan', jungwon: 'dock-jungwon', minji: 'dock-minji', jihoon: 'dock-jihoon', hanni: 'dock-friends', fuuka: 'dock-friends', aigis: 'dock-friends' };
  function dock(T, done) {
    const F = T.F, s = T.st;
    T.card(F, { k: 'Day 1 · midnight', t: 'The <span>dock</span>', p: 'The fire’s out. The lake is black and full of stars.' }, () => {
      setBg(T, 'eqx-trip-camp-dock');
      const list = Object.keys(DOCK).filter(T.came);
      const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.dock = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
        go: [{ stand: { id: w, m: 'happy' } }].concat(DOCK[w].map(l => l === 'cg' ? cgIf(T, DOCK_CG[w]) : l), [() => T.cg(null)]) }));
      const L = pick.length ? [{ k: 'Day 1 · 12:20 a.m.', t: 'Someone else couldn’t sleep either. They lie on the dock on their backs with the lake knocking underneath.', pick }, { stand: null }]
        : [{ k: 'Day 1 · 12:20 a.m.', t: 'Solar lies on the dock on her back with the lake knocking underneath, and counts until she loses count.' /* NEW */ }];
      T.scene(F, L, () => done());
    }, 1800);
  }

  /* ── 5 · the morning and home (8/19) ── */
  function morning(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-morning');
    const L = [{ k: 'Day 2 · morning<small>The campsite</small>', t: 'In the morning everyone smells of smoke and lake. Junpei’s bedsheet is never seen again.' }];
    if (s.picks.far) L.push(() => { F.classList.add('eer'); setBg(T, 'eqx-trip-camp-cliff'); },
      { t: 'In the morning Solar looks across. Sheer grey rock, all the way down. Nowhere to stand. Nowhere to hold a light.', red: true },
      () => F.classList.remove('eer'));
    T.scene(F, L, () => done());
  }
  function home(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-lake', 'brightness(.7)');
    T.scene(F, [() => T.walkIn(null), { k: 'Day 2 · midday<small>The trail down</small>', t: 'The walk out is quieter than the walk in. Everyone’s pack is lighter and somehow heavier.' /* NEW */ },
      () => { const w = F.querySelector('.walkers'); if (w) w.remove(); }],
      () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'Sunburnt, bitten, still smelling of smoke.' /* NEW */ }, () => done(), 3200));
  }

  D.camp = {
    id: 'camp', title: 'Lake camp', place: 'The lake', music: 'trip', bg: 'eqx-trip-camp-lake',
    cal: { from: '8/18', to: '8/19', place: 'Lake camp', slots: ['early', 'after', 'evening', 'late'], note: 'Two days in tents by a lake in the mountains.' },
    cast: ['yukari', 'junpei', 'akihiko', 'mitsuru', 'fuuka', 'aigis', 'ken', 'koromaru', 'shinjiro', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    // missing pictures stand in for each other until cut (trips.js realBg; camp.js dims them: DIM)
    ph: { 'eqx-trip-camp-campsite-dusk': 'eqx-trip-camp-campsite', 'eqx-trip-camp-campfire': 'eqx-trip-camp-campsite', 'eqx-trip-camp-morning': 'eqx-trip-camp-campsite',
      'eqx-trip-camp-dock': 'eqx-trip-camp-lake', 'eqx-trip-camp-lake-light': 'eqx-trip-camp-lake', 'eqx-trip-camp-cliff': 'eqx-trip-camp-lake' },
    days: {
      '8/18': { early: 'depart', after: 'plan', evening: 'curry', late: ['courage', 'dock'] },
      '8/19': { early: 'morning', after: 'home' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), plan, curry, courage, dock, morning, home }
  };

  /* ── the full stomach: the next Well night's handoff carries the packed curry (see the header) ── */
  function hookMeal() {
    const g = window.FemcGame;
    if (!g || typeof g.makeHandoff !== 'function') return false;
    if (g.makeHandoff.__eqxCamp) return true;
    const orig = g.makeHandoff;
    const wrapped = function (kind) {
      const h = orig.apply(this, arguments);
      try {
        const S = g.S, x = S && S.eqxTrips, m = x && x.run === S.runId && x.camp && x.camp.meal;
        if (kind === 'tartarus' && h && h.request && !S.epi && m && !m.used && m.n > 0) {
          h.request.kits = Object.assign({}, h.request.kits || {}, { eqx_camp_curry: m.n });
          m.used = S.day; g.save();
        }
      } catch (e) { /* the night goes on without it */ }
      return h;
    };
    wrapped.__eqxCamp = true;
    g.makeHandoff = wrapped;
    return true;
  }
  if (((window.FEMC_GAME_CONFIG || {}).id) === 'equinox' && !hookMeal()) { const t = setInterval(() => { if (hookMeal()) clearInterval(t); }, 200); }
})();
