/* Persona 3: Equinox · the school trip to Kyoto (demo 102, mockups/equinox-ideas/trip-school.html, ported Dec 2 2026; the
   engine is equinox/trips.js, whose header documents the data shape). Dates (lead, Dec 2): Thu 11/4 to Sat 11/6, three days
   and two nights, home on Saturday before the night (the 11/6 story night still plays). Who comes: Solar's class and year
   (3-F: Haechan, Hanni, Hyein, Minji, Yukari, Junpei, Fuuka, Aigis; the other third-years: Jungwon, Jihoon, Yunjin), each if met
   and around; never Mitsuru, Akihiko, Shinjiro, Ken, the parents or Mrs. Oka. A school trip: no "stay home".
   The day:   11/4  early  depart (title card, the bullet train, the class photo)
                     after  plan1 (the planner: Day 1 afternoon)
                     evening inn + pillow (night one: the pillow fight)
                     late   night1 (lights out)
              11/5  early  plan2 (Day 2 morning) · after plan3 (Day 2 free afternoon) · late sneak + oneam (night two)
              11/6  early  home (the souvenirs, the train home); the rest of the day is the trip's (nothing plays) and the
                     11/6 late story night plays as usual.
   Ported as the demo plays (lines, minigames, the rare night), with: Day 3 not Day 4, the dates, the pick lists filtered by who
   came, ♪ (planner picks +1, the 1 a.m. pick +2 and +1 more when dating them: Kat's Dec 2 answer "counts as a date only when
   already together"; the pillow fight +1 to each girl in the room when Solar's side wins, "a tiny ♪ for Solar's side").
   The 1 a.m. date gets no seen-together roll: seen.js's witnesses and posts name Iwatodai places, so a Kyoto sighting would
   read wrong (noted in EQUINOX-TECH).
   Art in use (EQX_TRIPS.school): every background, the walk / night / pillow / sneak sheets, pillows, futons, cans, souvenirs,
   the flashlight, the title card and the planner badges, CGs train-cards, class-photo, pillowfight, caught, vending-haechan,
   vending-jungwon and (art batch 223b, Dec 4) vending-minji, vending-jihoon and the rare can; (art batch 225a, Dec 4)
   vending-friends (Hanni or Yunjin) and the rare count. Placeholders until cut (the real file replaces each by itself, see
   trips.js "Art"):
     kimono-cg                                          -> the walk-in, as the demo
   S.E.E.S. (Kat's trip group: Yukari, Junpei, Fuuka, Aigis; art batches 239 and 245, EQUINOX-ART-TODO 73A): their walk sheets
   walk in on the planner, Yukari's, Fuuka's and Aigis's pillow sheets pop up in the pillow fight (GIRLS), and (art batch 245,
   Dec 13) their night sheets meet her at 1 a.m. when she spent a planner slot with them (NIGHT lines marked NEW; they walk in
   on their walk sheet, having no sneak sheet; no CG).
   The red light behind Solar in the corridor stays drawn in code (as the demo), and the corridor-red background shows on the
   rare ending lines. New lines (not in the demo): the three short "lights out" / home lines marked NEW below. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  const DIM = 'brightness(.62) saturate(.85)';

  const PLAN = { title: 'Kyoto · <span>day plan</span>', sub: 'Third-year trip · 11/4 – 11/6', slots: [
    { k: 'Day 1 · Afternoon', q: 'The class lets out at the temples.', places: [
      { n: 'The wooden stage', s: 'the temple on the hill, all of Kyoto below', bg: 'eqx-trip-school-kiyomizu', walk: { h: 28, y: 31, x: 32, gap: 9 }, ic: 0, who: ['haechan', 'hanni', 'fuuka', 'junpei'], lines: {
        haechan: 'He leans on the rail like he owns the view. “People used to jump off this for luck.” He does not let go of her sleeve the whole time.',
        hanni: 'Hanni photographs every maple leaf and then, very seriously, Solar’s face next to each one.',
        fuuka: 'Fuuka reads every sign out loud, softly, and knows the year each beam went up.',
        junpei: 'Junpei leans too far over the rail, and three teachers yell at once.', _: '' } },
      { n: 'Thousand red gates', s: 'up the mountain, gate after gate', bg: 'eqx-trip-school-gates', walk: { h: 56, y: 5, x: 50, gap: 12 }, ic: 1, who: ['jungwon', 'minji', 'aigis', 'yukari'], m: 'happy', lines: {
        jungwon: 'Jungwon counts the gates out loud until he loses count, and then pretends he didn’t.',
        minji: 'Minji races her to the next landing and wins, and buys the fox-shaped crackers as a prize.',
        aigis: 'Aigis tells her there are 10,000 of them. She is counting, too. She is at 4,212.',
        yukari: 'Yukari makes her stop every hundred gates for a photo, and every photo is better than the last.', _: '' } },
      { n: 'Old lanes', s: 'teahouses, sweets, slopes', bg: 'eqx-trip-school-lanes', walk: { h: 52, y: 8, x: 40, gap: 12 }, ic: 2, who: ['hyein', 'jihoon', 'yunjin', 'haechan'], lines: {
        hyein: 'Hyein buys one of every sweet and makes Solar rank them. The rankings are binding.',
        jihoon: 'Jihoon finds the one shop selling old film cameras and talks to the owner for an hour.',
        yunjin: 'Yunjin sings under her breath down every slope. By the bottom, Solar knows the words.',
        haechan: 'He buys her a hairpin from a stall and makes her wear it at dinner, where everyone sees it.', _: '' } }] },
    { k: 'Day 2 · Morning', q: 'A free morning before the bus.', places: [
      { n: 'Bamboo grove', s: 'dark, wind in the tops', bg: 'eqx-trip-school-bamboo', walk: { h: 52, y: 8, x: 40, gap: 12 }, ic: 3, who: ['jungwon', 'hanni', 'haechan'], lines: {
        jungwon: 'The bamboo creaks above them. Jungwon says it sounds like a house settling and walks a little closer.',
        hanni: 'Hanni stands very still with her eyes shut, listening. “It sounds like rain that isn’t coming.”',
        haechan: 'He pulls her off the path for a picture where nobody else is, then a second, then a fourth.', _: '' } },
      { n: 'Rock garden', s: 'fifteen stones, you only ever see fourteen', bg: 'eqx-trip-school-rockgarden', walk: { h: 56, y: 5, x: 34, gap: 12 }, ic: 4, who: ['fuuka', 'jihoon', 'minji'], m: 'serious', lines: {
        fuuka: 'Fuuka explains the trick: from anywhere you sit, one stone is always hidden. They sit a long time.',
        jihoon: 'Jihoon moves seat by seat, trying to see all fifteen. He never does. It bothers him all day.',
        minji: 'Minji says nothing for twenty minutes, which for Minji is a speech.', _: '' } },
      { n: 'Kimono rental', s: 'an hour in borrowed silk', bg: 'eqx-trip-school-kimono', walk: { h: 56, y: 5, x: 40, gap: 12 }, ic: 5, cg: { n: 'eqx-trip-school-kimono-cg', who: ['yukari', 'hyein', 'yunjin'] }, who: ['yukari', 'hyein', 'yunjin'], m: 'happy', lines: {
        yukari: 'Yukari ties Solar’s obi for her, twice, until it’s perfect. “There. Now you look like you live here.”',
        hyein: 'Hyein picks the loudest print in the shop and wears it like a dare.',
        yunjin: 'Yunjin poses on every bridge like it’s a photo shoot. Solar is the photographer. She is fired twice.', _: '' } }] },
    { k: 'Day 2 · Free afternoon', q: 'The afternoon is yours.', places: [
      { n: 'Arcade street', s: 'covered market, souvenirs', bg: 'eqx-trip-school-arcade', walk: { h: 54, y: 6, x: 42, gap: 12 }, who: ['junpei', 'minji', 'jungwon', 'hanni'], m: 'happy', lines: {
        junpei: 'Junpei buys a wooden sword and is told, firmly, that it won’t fit on the bus.',
        minji: 'Minji haggles for a keychain in three languages and wins in none of them.',
        jungwon: 'Jungwon buys sweets for his whole council. He keeps the best box. He gives it to her.',
        hanni: 'Hanni buys matching charms, one for each of the girls, and hides Solar’s in her pocket for later.', _: '' } },
      { n: 'The river at dusk', s: 'stepping stones, the light going', bg: 'eqx-trip-school-river-dusk', walk: { h: 50, y: 6, x: 20, gap: 10 }, who: ['haechan', 'jihoon', 'aigis'], m: 'neutral', lines: {
        haechan: 'They cross on the turtle-shaped stones. He goes first and turns around on every one, walking backwards, to watch her.',
        jihoon: 'Jihoon skims stones until the light goes. He’s very good at it. He looks surprised to be.',
        aigis: 'Aigis stands on the last stone and watches the water. “It goes on without anyone asking it to.”', _: '' } },
      { n: 'Back at the inn', s: 'a nap, a bath, the lobby TV', bg: 'eqx-trip-school-inn-lobby', walk: { h: 50, y: 8, x: 36, gap: 12 }, who: ['hyein', 'fuuka', 'yukari'], lines: {
        hyein: 'Hyein falls asleep mid-sentence on the tatami. Solar puts a blanket over her and steals her sweets.',
        fuuka: 'Fuuka and Solar share earbuds on the floor and don’t talk at all. It’s the best hour of the day.',
        yukari: 'Yukari paints Solar’s nails red and says it’s for luck at the pillow fight.', _: '' } }] }] };

  // one planner slot, its places' people filtered by who came, Kat's badges
  function planFor(T, j) {
    const sl = PLAN.slots[j];
    return { title: PLAN.title, sub: PLAN.sub, slots: [Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: p.ic != null ? T.icon(p.ic) : null })) })],
      each: d => { const c = d.place.cg; if (c && d.who && c.who.indexOf(d.who) >= 0 && T.cg(c.n) === 'cg') { const w = T.F.querySelector('.walkers'); if (w) w.remove(); } else { T.cg(null); T.walkIn(d); } } };
  }
  function planPart(j, bg) {
    return function (T, done) {
      T.setBg(T.F, bg || PLAN.slots[j].places[0].bg, DIM);
      T.planner(T.F, planFor(T, j), () => { T.cg(null); const w = T.F.querySelector('.walkers'); if (w) w.remove(); done(); });
    };
  }

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-school-train', DIM);
    T.card(F, { k: 'Equinox · 11/4 – 11/6', t: 'School <span>trip</span>', p: 'The whole third year on the early train to Kyoto. Three free slots before the nights.', art: T.uiSrc('ui-card') }, () => {
      T.scene(F, [
        { bg: 'eqx-trip-school-train', filter: 'brightness(.8)', k: 'Day 1 · Morning<small>The bullet train</small>', t: 'Somewhere past Nagoya the cards come out. Haechan is asleep before the first hand is dealt.' },
        T.cgLine('eqx-trip-school-train-cards'),
        { who: 'junpei', m: 'surprised', t: 'How is she winning? She hasn’t smiled once!' },
        { who: 'hanni', m: 'happy', t: 'That’s the strategy, Junpei. Look at her. Nothing.' },
        T.cgLine(null),
        { bg: 'eqx-trip-school-kiyomizu', filter: 'brightness(.85)', k: 'Day 1 · Noon<small>The wooden stage</small>', t: 'First stop: the wooden stage, the whole city in haze below. The photographer counts down from three. Three people move on two.' },
        T.cgLine('eqx-trip-school-class-photo'),
        { t: 'It goes in the album anyway. Nobody is looking at the camera except Aigis, and Minji is filming the photographer.' },
        T.cgLine(null)
      ], done);
    }, 2600);
  }
  function inn(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-school-inn-outside', 'brightness(.85)');
    T.scene(F, [
      { bg: 'eqx-trip-school-inn-outside', filter: 'brightness(.85)', k: 'Night<small>The inn</small>', t: 'The coach drops them at an old inn on a quiet street, every upper window lit behind paper.' },
      { bg: 'eqx-trip-school-inn-lobby', filter: 'brightness(.85)', t: 'Room keys on wooden tags, slippers in rows, a teacher reading the rules off a card. Lights out at ten. Nobody listens past "lights".' }
    ], () => { T.card(F, { k: 'That night', t: 'Lights out <span>at ten</span>', p: 'Nobody in the girls’ room is going to sleep.' }, done, 1800); });
  }

  /* ── 2 · the pillow fight ── */
  // the five spots sit on the room picture's own six futons, so only the rare seventh is drawn
  const SPOTS = [[27, 57, 'far'], [47, 56, 'far'], [67, 57, 'far'], [36, 84, ''], [74, 84, '']];
  const GIRLS = ['hanni', 'hyein', 'minji', 'yukari', 'yunjin', 'fuuka', 'aigis'];
  function pillow(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-school-room-night', 'brightness(.78)');
    T.card(F, { k: 'Night one · the girls’ room', t: 'Pillow <span>fight</span>', p: 'Click whoever pops up. Duck (Space or the button) when one winds up. When the footsteps come, freeze.' }, () => playPF(T, done), 2800);
  }
  // Solar's pillow sheet (0 ready, 1 wind-up, 2 throw, 3 duck, 4 hit, 5 freeze), bottom left, facing right
  function meSprite(T) {
    const F = T.F, S0 = T.sheet('solar', 'pillow'); if (!S0) return null;
    const box = T.dyn(F, 'mebox'); box.style.cssText = `position:absolute;z-index:14;bottom:0;left:${T.PHONE.matches ? 13 : 10}%;width:0;height:0;pointer-events:none`;
    const im = T.el('img', 'mepf', null, box); im.alt = ''; T.placeSprite(im, S0.e, T.PHONE.matches ? 34 : 58);
    for (let i = 0; i < S0.e.n; i++) new Image().src = T.frame(S0, i);
    let hold = 0, cur = 0;
    function show(i, ms) { cur = i; im.src = T.frame(S0, i); hold = ms || 0; }
    show(0);
    return { el: box, show, tick(dt, base) { if (hold > 0) { hold -= dt * 1000; if (hold <= 0) show(base); } else if (cur !== base) show(base); } };
  }
  function playPF(T, done) {
    const F = T.F, eer = T.eer, g = T.now(), W = T.dyn(F, 'pfw');
    let hits = 0, taken = 0, caught = 0, t = 0, next = 0.6, inc = null, ducking = false;
    const DUR = 35;
    const hud = T.dyn(F, 'hud', '<span class="t">Pillow fight<small>Click to throw · Space to duck · freeze for the teacher</small></span><span class="s"><b data-pfs>0</b><small>hits · <b data-pft>0</b> taken</small></span>');
    const bar = T.dyn(F, 'mbar', '<button type="button" class="fb" data-duck>Duck ▾</button>');
    const warn = T.dyn(F, 'warn', ''), door = T.dyn(F, 'door', '<i class="sil"></i>');
    let pale = null, tState = 'none', tAt = 11, tEnd = 0;
    const cast = T.only(GIRLS, GIRLS).slice(0, 5); while (cast.length < 5) cast.push(cast[cast.length % Math.max(1, cast.length)] || 'yukari');
    const spots = SPOTS.slice(); if (eer) spots.push([90, 44, 'far window']);
    const me = meSprite(T), PIL = T.prop('pillows'), FU = T.prop('futons'); let fut = null;
    const pops = spots.map((s, k) => {
      if (k === 5) {
        if (FU) fut = T.propEl(W, FU, 4, s[0] - 2, s[1] + 10, T.PHONE.matches ? 26 : 30, 'fut7');
        else { const f = T.el('i', `fu ${s[2]}`, null, W); f.style.left = `${s[0]}%`; f.style.top = `${s[1]}%`; }
      }
      const p = T.el('div', `pop${k === 5 ? ' pale' : ''}`, '<i></i>', W); p.style.left = `${s[0]}%`; p.style.top = `${s[1] + 2}%`;
      const spr = k < 5 && T.sheet(cast[k], 'pillow');
      if (spr) { p.classList.add('spr'); for (let i = 0; i < spr.e.n; i++) new Image().src = T.frame(spr, i); }
      if (k < 5) p.firstChild.style.backgroundImage = `url(${spr ? T.frame(spr, 0) : T.face(cast[k], 'happy')})`;
      return { el: p, up: 0, life: 0, wind: 0, who: cast[k], k, spr: spr || null };
    });
    if (eer) pale = pops[5];
    function score() { hud.querySelector('[data-pfs]').textContent = hits; hud.querySelector('[data-pft]').textContent = taken; }
    function cell(p, i) { if (p.spr) p.el.firstChild.style.backgroundImage = `url(${T.frame(p.spr, i)})`; }
    function down(p) { p.up = 0; p.wind = 0; p.el.className = `pop${p === pale ? ' pale' : ''}${p.spr ? ' spr' : ''}`; cell(p, 0); }
    function duck() { if (ducking) return; ducking = true; W.classList.add('duck'); if (me) me.show(3, 520); setTimeout(() => { ducking = false; W.classList.remove('duck'); }, 520); }
    function throwAt(p) {
      inc = T.dyn(F, `inc${PIL ? ' img' : ''}`); inc.style.setProperty('--fx', `${((p.k % 3) - 1) * 18}cqw`); const pil = inc;
      if (PIL) pil.style.backgroundImage = `url(${T.propSrc(PIL, 1)})`;
      T.later(560, () => {
        if (ducking) { pil.classList.add('miss'); T.toast(F, 'Dodged!', true); }
        else { if (PIL) pil.style.backgroundImage = `url(${T.propSrc(PIL, 4)})`; T.fx(F, 'flash'); T.fx(F, 'shake'); taken++; score(); if (me) me.show(4, 520); T.toast(F, `${T.name(p.who)} got you`); }
        T.later(500, () => pil.remove()); inc = null;
      });
    }
    let over = false;
    W.addEventListener('pointerdown', e => {
      if (!T.alive(g) || over) return;
      if (tState === 'open') { caught++; T.fx(F, 'shake'); T.toast(F, 'Caught! Kneel in the hall'); hits = Math.max(0, hits - 3); score(); tState = 'done'; closeDoor(); return; }
      const pe = e.target.closest('.pop'), p = pops.filter(x => x.el === pe)[0];
      const fly = T.el('i', `fly${PIL ? ' img' : ''}`, null, F), r = F.getBoundingClientRect();
      if (PIL) fly.style.backgroundImage = `url(${T.propSrc(PIL, 2)})`;
      fly.style.left = `${e.clientX - r.left}px`; fly.style.top = `${e.clientY - r.top}px`;
      fly.style.setProperty('--sx', `${(r.width / 2 - (e.clientX - r.left)) * 0.9}px`); fly.style.setProperty('--sy', `${(r.height - (e.clientY - r.top)) * 0.9}px`);
      setTimeout(() => fly.remove(), 480);
      if (me) { me.show(1, 110); T.later(110, () => me.show(2, 260)); }
      if (!p || !p.up) return;
      if (p === pale) { T.later(260, () => { pale.el.firstChild.style.transform = 'rotate(-14deg)'; }); return; }
      hits++; score(); p.el.classList.add('hit'); p.el.classList.remove('wind'); p.wind = 0; cell(p, 4);
      T.later(260, () => down(p));
    });
    bar.querySelector('[data-duck]').addEventListener('click', e => { e.stopPropagation(); duck(); });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); duck(); } });
    T.skippable(() => { t = DUR; });
    function closeDoor() { door.classList.remove('on'); warn.className = 'dyn warn'; tAt = t + 9 + Math.random() * 3; tState = 'none'; }
    T.loop(dt => {
      t += dt;
      if (me) me.tick(dt, tState === 'steps' || tState === 'open' ? 5 : 0);
      if (t >= DUR) { pops.forEach(down); end(); return false; }
      if (tState === 'none' && t >= tAt) { tState = 'steps'; tEnd = t + 1.6; warn.textContent = 'Footsteps…'; warn.className = 'dyn warn on'; }
      else if (tState === 'steps' && t >= tEnd) {
        tState = 'open'; tEnd = t + 2.4; warn.textContent = 'Freeze'; warn.className = 'dyn warn on freeze'; door.classList.add('on');
        pops.forEach(p => { if (p !== pale) down(p); });
      } else if ((tState === 'open' || tState === 'done') && t >= tEnd) {
        if (tState === 'open') T.toast(F, eer && pale && pale.up ? '“…Seven. Lights out.”' : '“Lights out, girls.”', true);
        closeDoor();
      }
      if (tState !== 'none') return;
      next -= dt;
      if (next <= 0) {
        const free = pops.filter(p => !p.up && p !== pale);
        if (free.length) {
          const p = free[Math.floor(Math.random() * free.length)]; p.up = 1; p.life = 1.1 + Math.random() * 0.5; p.el.classList.add('up');
          if (Math.random() < 0.3 && !inc) { p.wind = 0.75; p.el.classList.add('wind'); cell(p, 1); }
        }
        next = 0.35 + Math.random() * 0.45 - Math.min(0.2, t / 120);
      }
      if (pale && !pale.up && t > 14) {
        pale.up = 1; pale.el.classList.add('up');
        if (fut) { const sp = spots[5]; fut.remove(); fut = T.propEl(W, FU, 5, sp[0] - 2, sp[1] + 10, T.PHONE.matches ? 26 : 30, 'fut7'); }
      }
      pops.forEach(p => {
        if (!p.up || p === pale) return;
        if (p.wind) { p.wind -= dt; if (p.wind <= 0) { p.wind = 0; p.el.classList.remove('wind'); cell(p, 2); if (!inc) throwAt(p); } }
        p.life -= dt; if (p.life <= 0 && !p.wind) down(p);
      });
    });
    function end() {
      over = true; T.skippable(null); warn.remove(); bar.remove(); door.remove(); if (me) me.el.remove();
      const won = hits >= taken;
      if (won) [...new Set(cast)].forEach(id => T.bond(id, 1));   // a tiny ♪ for Solar's side (Kat, Dec 2)
      const lead = T.only(['yukari', 'hanni', 'hyein'], GIRLS)[0] || 'yukari', loud = T.only(['hanni', 'yunjin', 'hyein'], GIRLS)[0] || 'hanni';
      let L = [
        T.cgLine('eqx-trip-school-pillowfight'),
        { who: lead, m: 'happy', t: 'Okay, truce, TRUCE— I can’t breathe—' },
        { who: loud, m: 'happy', t: hits > 14 ? 'Solar. Who taught you to throw like that. Who hurt you.' : 'We’re doing this again tomorrow and I’m on Solar’s side.' },
        { t: `${hits} hits, ${taken} taken${caught ? `, ${caught} time${caught > 1 ? 's' : ''} kneeling in the hall.` : '. Nobody got caught.'}` }
      ];
      if (caught) L = L.concat([T.cgLine('eqx-trip-school-caught'),
        { t: '(Solar kneels in the hall with her hands on her knees.) Junpei was caught on his way back from the boys’ room with a pillow under his arm. Haechan was caught for no reason anyone can name.' }]);
      L.push(T.cgLine(null));
      if (T.sheet('jungwon', 'pillow') && T.came('jungwon')) L = L.concat([() => boysIn(T),
        { t: '(Solar presses her ear to the wall.) The boys are losing their own war in there. Jungwon is apologizing to every pillow he throws.' }, // Dec 13 2026 (Kat's answers) (American spelling)
        () => F.querySelectorAll('.boys, .boyv').forEach(n => n.remove())]);
      if (eer) {
        // Dec 13 2026 (Kat's answers) (the head count comes from who came: Solar and the girls in the room; the teacher says one more)
        const NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], n = 1 + GIRLS.filter(id => T.came(id)).length;
        const futons = n === 6 ? '(Solar looks at the window.) There are six futons. There were always six futons. The pillow she threw at the window is on the floor by the glass, cold, a little damp.'
          : n < 6 ? `(Solar looks at the window.) Six futons, and ${NUM[n]} of them slept in; the others are made up flat and cold, the way they were. There were always six futons. The pillow she threw at the window is on the floor by the glass, cold, a little damp.`
          : `(Solar looks at the window.) There are ${NUM[n]} futons, edge to edge. There were always ${NUM[n]} futons. The pillow she threw at the window is on the floor by the glass, cold, a little damp.`;
        const q = T.only(['fuuka', 'hyein', 'yukari'], GIRLS)[0] || 'yukari', a = T.only(['minji', 'hanni', 'yunjin'], GIRLS)[0] || 'hanni', h = T.only(['hyein', 'yunjin', 'hanni'], GIRLS).filter(x => x !== q && x !== a)[0] || q;
        L = L.concat([
          () => F.classList.add('eer'),
          { who: q, m: 'serious', t: `Did the teacher say ${NUM[n + 1]}?` }, // Dec 13 2026 (Kat's answers) (n + 1)
          T.cgLine('eqx-trip-school-count', 'eqx-trip-school-room-seventh'),
          { who: a, m: 'neutral', t: `She can’t count. There’s ${NUM[n]} of us.` }, // Dec 13 2026 (Kat's answers) (n, from who came)
          { t: futons }, // Dec 13 2026 (Kat's answers) (the futon line follows the count)
          { who: h, m: 'surprised', t: 'Who closed the curtain?' },
          T.cgLine(null)
        ]);
      }
      T.scene(F, L, () => { hud.remove(); done({ won, grade: won ? 'A' : 'B', hits, taken, caught }); });
    }
  }
  function boysIn(T) {
    const F = T.F, B = T.dyn(F, 'boys'); B.style.backgroundImage = `url(${T.bg('eqx-trip-school-room-night')})`;
    const V = T.dyn(F, 'vend boyv'), a = T.actor(V, 'jungwon', 'pillow', T.PHONE.matches ? 50 : 46, T.PHONE.matches ? 72 : 80, { h: T.PHONE.matches ? 30 : 48 }); // (Dec 28) on the front row of futons, bigger
    if (!a || T.RM.matches) { if (a) a.show(2); return; }
    const seq = [0, 1, 2, 0, 3, 3, 0, 1, 2, 4, 5, 5]; let j = 0;
    (function tick() { if (!B.isConnected) return; a.show(seq[j++ % seq.length]); setTimeout(tick, 300); })();
  }
  // NEW (Dec 2): night one ends
  function night1(T, done) {
    T.setBg(T.F, 'eqx-trip-school-room-night', 'brightness(.5)');
    T.scene(T.F, [{ k: 'Night one<small>The girls’ room</small>', t: 'Lights out, for real this time. Somebody is still whispering under a futon. Solar falls asleep halfway through her answer.' }], done);
  }

  /* ── 3 · sneak out ── */
  function sneak(T, done) {
    const F = T.F, X = (window.EQX_TRIPS || {}).school || {};
    T.setBg(F, 'eqx-trip-school-corridor', 'brightness(.45)');
    const side = X.layers && X.layers.corridor && X.layers.corridor.far && T.sheet('solar', 'sneak');
    T.card(F, { k: 'Night two', t: 'Sneak <span>out</span>', p: 'Half past one in the morning. The vending machines are at the end of the hall. So is the teacher.' }, () => { // Dec 13 2026 (review) (in November the red hour runs to about twenty past one)
      T.card(F, { k: 'Night two · 1:34 a.m.', t: 'Down the <span>hall</span>', p: 'Hold (mouse, finger, Space or →) to creep. Stop in a doorway when the flashlight sweeps.' }, () => (side ? playSide : playSneak)(T, done), 2600); // Dec 13 2026 (review) (after the red hour)
    }, 1800);
  }
  function sneakEnd(T, caught, done, hud) {
    const F = T.F;
    T.skippable(null); F.classList.remove('eer');
    let L = [{ t: caught ? `Caught ${caught} time${caught > 1 ? 's' : ''}, and still made it. The vending machines hum at the end of the hall like they were waiting.` : 'Not seen once. The vending machines hum at the end of the hall like they were waiting.' }];
    if (T.eer) L = L.concat([() => F.classList.add('eer'),
      { bg: 'eqx-trip-school-corridor-red', t: '(Solar looks into the room at the end, where the light came from.) The teacher is asleep in a chair, flashlight in her lap, switched off. By the sound of it she has been asleep for an hour.' },
      { t: 'Down the hall behind Solar, a light clicks off.', red: true }]);
    T.scene(F, L, () => { if (hud) hud.remove(); F.querySelectorAll('.cor2, .cor').forEach(n => n.remove()); done({ won: caught < 3, grade: caught ? 'B' : 'A', caught }); });
  }
  // side-on on Kat's corridor: the wall (x1) and the floor strip tile; Solar's sneak sheet (0-3 the creep, 4 pressed flat, 5 caught)
  // and night sheet (0-1 breathing); the teacher's flashlight off the fx-flashlight sheet
  function playSide(T, done) {
    const F = T.F, g = T.now(), X = window.EQX_TRIPS.school, LY = X.layers.corridor, FIG = T.FIG, eer = T.eer;
    const ART = `${window.FemcGame.base || ''}assets/femc/equinox/art/trips/school/`;
    const C = T.dyn(F, 'cor2'), cv = T.el('canvas', null, null, C), cx = cv.getContext('2d');
    T.el('span', 'tip', 'Hold to creep · stop in a doorway', C);
    const hud = T.dyn(F, 'hud', '<span class="t">Sneak out<small>Hold to creep · the light comes from the end</small></span><span class="s"><b data-sc>0</b><small>caught</small></span>');
    const VH = 540, GY = VH * 0.8; let VW = 960, SH = VH * 0.36, dpr = 1;
    function fit() {
      if (!T.alive(g)) { window.removeEventListener('resize', fit); return; }
      dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(F.clientWidth * dpr); cv.height = Math.round(F.clientHeight * dpr);
      VW = cv.width / (cv.height / VH); SH = VH * (VW < VH ? 0.3 : 0.36);
    }
    fit(); window.addEventListener('resize', fit);
    const IM = {};
    const img = src => { if (!IM[src]) { IM[src] = new Image(); IM[src].src = src; } return IM[src]; };
    const ok = i => i && i.complete && i.naturalWidth;
    const TI = {};
    function tinted(slug, i) {
      const key = slug + i; if (TI[key]) return TI[key];
      const S0 = T.sheet('solar', slug); if (!S0) return null;
      const s = img(T.frame(S0, i)); if (!ok(s)) return null;
      const c = document.createElement('canvas'); c.width = s.naturalWidth; c.height = s.naturalHeight; const x = c.getContext('2d');
      x.drawImage(s, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(26, 6, 8, .38)'; x.fillRect(0, 0, c.width, c.height);
      return (TI[key] = c);
    }
    ['sneak', 'night'].forEach(k => { const S0 = T.sheet('solar', k); if (S0) for (let i = 0; i < S0.e.n; i++) img(T.frame(S0, i)); });
    const FL = T.prop('fx-flashlight'); if (FL) for (let j = 0; j < FL.e.n; j++) img(T.propSrc(FL, j));
    function beamCell(j, x0, a) {
      const c = FL.e.c[j], im = img(T.propSrc(FL, j)); if (!ok(im)) return;
      const bh = SH * 1.5, sy = bh / c[5], sx = (VW + 40 - x0) / c[4];
      cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a;
      cx.drawImage(im, x0 + c[2] * sx, GY + 8 - bh + c[3] * sy, c[0] * sx, c[1] * sy); cx.restore();
    }
    const farI = img(`${ART}corridor-far.webp?v=${LY.far.v}`), flI = LY.floor ? img(`${ART}corridor-floor.webp?v=${LY.floor.v}`) : null;
    const FH = (GY + 6) / 0.973, FW = LY.far.w * FH / LY.far.h, U = FH / LY.far.h, TILES = 4;
    const SPOTS2 = [];
    for (let ti = 0; ti < TILES; ti++) [[396, 200], [820, 115], [1633, 115]].forEach(d => SPOTS2.push([ti * FW + d[0] * U, d[1] * U]));
    let x = FW * 0.06, cam = 0, dist = 0, moving = false, safe = x, caught = 0, t = 0;
    const END = FW * (TILES - 0.3);
    let ph = 'dark', pt = 2.2, spot = -1, frozen = 0, redOn = false, rt = 5, red = 0;
    const hold = v => { if (T.alive(g) && !frozen) moving = v; };
    C.addEventListener('pointerdown', e => { e.preventDefault(); hold(true); });
    window.addEventListener('pointerup', function up() { if (!T.alive(g)) { window.removeEventListener('pointerup', up); return; } moving = false; });
    C.addEventListener('pointerleave', () => { moving = false; });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); if (!e.repeat || !moving) hold(true); } });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowRight') moving = false; }, true);
    T.skippable(() => { frozen = 0; x = END; moving = false; });
    function inDoor() { if (x < FW * 0.09) return -2; for (let i = 0; i < SPOTS2.length; i++) if (Math.abs(x - SPOTS2[i][0]) < SPOTS2[i][1]) return i; return -1; }
    function tile(im, w, h, y) { if (!ok(im)) return; const off = -(cam % w); for (let X = off; X < VW; X += w) cx.drawImage(im, X, y, w + 0.5, h); }
    function sprite(slug, i) {
      const S0 = T.sheet('solar', slug), c = tinted(slug, i); if (!S0 || !c) return;
      const e = S0.e, k = SH / FIG; cx.drawImage(c, x - cam - e.ax * k, GY - e.gy * k, e.w * k, e.h * k);
    }
    const night = !!T.sheet('solar', 'night');
    function draw() {
      cx.setTransform(cv.height / VH, 0, 0, cv.height / VH, 0, 0);
      cx.fillStyle = '#070203'; cx.fillRect(0, 0, VW, VH);
      tile(farI, FW, FH, 0);
      cx.fillStyle = 'rgba(8, 2, 3, .28)'; cx.fillRect(0, 0, VW, VH);
      if (flI && ok(flI)) { const fs = (VH - GY + 12) / (LY.floor.h - LY.floor.top); tile(flI, LY.floor.w * fs, LY.floor.h * fs, GY - LY.floor.top * fs); }
      const ex = END + FW * 0.22 - cam;
      if (ex < VW + 200) { const gl = cx.createRadialGradient(ex, GY - SH * 0.4, 10, ex, GY - SH * 0.4, SH * 1.4); gl.addColorStop(0, 'rgba(255, 150, 90, .45)'); gl.addColorStop(1, 'rgba(255, 150, 90, 0)'); cx.fillStyle = gl; cx.fillRect(0, 0, VW, VH); }
      let d = inDoor(); if (d === -2) d = 0;
      if (frozen) sprite('sneak', 5);
      else if (moving) sprite('sneak', T.RM.matches ? 0 : Math.floor(dist / (SH * 0.17)) % 4);
      else if (d >= 0) sprite('sneak', 4);
      else sprite(night ? 'night' : 'sneak', night ? (T.RM.matches ? 0 : Math.floor(t / 1.2) % 2) : 4);
      if (FL) {
        if (ph === 'warn') beamCell(0, VW * 0.8, 0.45 + 0.2 * Math.sin(t * 30));
        if (ph === 'sweep' && spot > -1e4) beamCell(pt < 0.15 ? 5 : pt < 0.35 ? 4 : pt > 1.3 || T.RM.matches ? 1 : [1, 2, 1, 3][Math.floor(t * 3) % 4], spot - SH * 0.5, 0.6);
      } else if (ph === 'warn') { const w = cx.createLinearGradient(VW, 0, VW * 0.82, 0); w.addColorStop(0, `rgba(255, 236, 214, ${0.18 + 0.1 * Math.sin(t * 30)})`); w.addColorStop(1, 'rgba(255, 236, 214, 0)'); cx.fillStyle = w; cx.fillRect(0, 0, VW, VH); }
      if (!FL && ph === 'sweep' && spot > -1e4) {
        cx.save(); cx.globalCompositeOperation = 'lighter';
        const b = cx.createLinearGradient(VW, 0, spot - SH * 0.6, 0); b.addColorStop(0, 'rgba(255, 236, 214, .22)'); b.addColorStop(1, 'rgba(255, 236, 214, 0)'); cx.fillStyle = b; cx.fillRect(0, 0, VW, VH);
        const s = cx.createRadialGradient(spot, GY - SH * 0.5, 4, spot, GY - SH * 0.5, SH * 0.7); s.addColorStop(0, 'rgba(255, 240, 222, .55)'); s.addColorStop(1, 'rgba(255, 240, 222, 0)'); cx.fillStyle = s; cx.fillRect(0, 0, VW, VH);
        cx.restore();
      }
      if (red > 0) { const r = cx.createLinearGradient(0, 0, VW * 0.7, 0); r.addColorStop(0, `rgba(215, 16, 44, ${0.55 * red})`); r.addColorStop(1, 'rgba(143, 11, 31, 0)'); cx.fillStyle = r; cx.fillRect(0, 0, VW, VH); }
    }
    T.loop(dt => {
      t += dt;
      if (frozen) { frozen -= dt; if (frozen <= 0) { frozen = 0; x = safe; dist = 0; } }
      else if (moving) { const v = VH * 0.2 * dt; x = Math.min(END, x + v); dist += v; }
      let d = inDoor(); if (d >= 0 && !moving) safe = SPOTS2[d][0];
      if (d === -2) d = 0;
      cam = Math.max(0, Math.min(FW * TILES - VW, x - VW * (VW < VH ? 0.32 : 0.36)));
      pt -= dt;
      if (ph === 'dark' && pt <= 0) { ph = 'warn'; pt = 0.8; }
      else if (ph === 'warn' && pt <= 0) { ph = 'sweep'; pt = 1.6; spot = VW + SH; }
      else if (ph === 'sweep') {
        spot -= (VW + SH * 2) / 1.6 * dt;
        if (!frozen && Math.abs(spot - (x - cam)) < SH * 0.45 && (moving || d < 0)) {
          caught++; hud.querySelector('[data-sc]').textContent = caught; T.fx(F, 'flash');
          T.toast(F, `“Who’s there?” Back to ${safe > FW * 0.07 ? 'the doorway' : 'your room'}`); frozen = 0.9; moving = false;
        }
        if (pt <= 0) { ph = 'dark'; pt = 1.4 + Math.random() * 1.6; spot = -1e5; }
      }
      if (eer) {
        rt -= dt;
        if (!redOn && rt <= 0 && x > FW * 0.8) { redOn = true; rt = 1.4; F.classList.add('eer'); }
        else if (redOn && rt <= 0) { redOn = false; rt = 4 + Math.random() * 3; F.classList.remove('eer'); }
        red += ((redOn ? 1 : 0) - red) * Math.min(1, dt * 6);
      }
      draw();
      if (x >= END && !frozen) { moving = false; sneakEnd(T, caught, done, hud); return false; }
    });
  }
  // the demo's drawn corridor, for a save without the corridor art
  function playSneak(T, done) {
    const F = T.F, g = T.now(), C = T.dyn(F, 'cor'), eer = T.eer;
    let x = 6, moving = false, safe = 6, caught = 0, ph = 'dark', pt = 2.4, redOn = false, rt = 5;
    const DOORS = [22, 40, 58, 76], NUM = ['301', '302', '303', '304'];
    C.innerHTML = `<i class="floor"></i>${DOORS.map((d, k) => `<i class="dr" data-n="${NUM[k]}" style="left:${d}%"></i>`).join('')}<i class="vm"></i><i class="beam"></i><i class="beam red"></i><i class="me"></i><span class="tip">Hold to creep · let go in a doorway</span>`;
    const me = C.querySelector('.me'), beam = C.querySelector('.beam:not(.red)'), red = C.querySelector('.beam.red'), drs = C.querySelectorAll('.dr');
    const hud = T.dyn(F, 'hud', '<span class="t">Sneak out<small>Hold to creep · the light comes from the end</small></span><span class="s"><b data-sc>0</b><small>caught</small></span>');
    const hold = v => { if (T.alive(g)) moving = v; };
    C.addEventListener('pointerdown', () => hold(true)); window.addEventListener('pointerup', () => hold(false));
    C.addEventListener('pointerleave', () => hold(false));
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); hold(true); } });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowRight') hold(false); }, true);
    T.skippable(() => { x = 90; });
    const inDoor = () => { for (let i = 0; i < DOORS.length; i++) if (Math.abs(x - DOORS[i]) < 3.2) return i; return -1; };
    T.loop(dt => {
      if (moving) x = Math.min(92, x + 9 * dt);
      const d = inDoor();
      me.style.left = `${x}%`; me.classList.toggle('walk', moving); me.classList.toggle('hide', !moving && d >= 0);
      drs.forEach((n, k) => n.classList.toggle('safe', k === d));
      if (d >= 0 && !moving) safe = DOORS[d];
      pt -= dt;
      if (ph === 'dark' && pt <= 0) { ph = 'warn'; pt = 0.7; beam.style.width = '6%'; }
      else if (ph === 'warn' && pt <= 0) { ph = 'sweep'; pt = 1.7; beam.style.width = '100%'; }
      else if (ph === 'sweep') {
        if (pt < 1.3 && (moving || d < 0) && x < 90) {
          caught++; hud.querySelector('[data-sc]').textContent = caught; T.fx(F, 'flash'); T.toast(F, `“Who’s there?” Back to ${safe > 6 ? 'the doorway' : 'your room'}`);
          x = safe; moving = false; ph = 'back'; pt = 0.6; beam.style.width = '0';
        } else if (pt <= 0) { ph = 'back'; pt = 0.5; beam.style.width = '0'; }
      } else if (ph === 'back' && pt <= 0) { ph = 'dark'; pt = 1.6 + Math.random() * 1.6; }
      if (eer) {
        rt -= dt;
        if (!redOn && rt <= 0 && x > 25) { redOn = true; rt = 1.4; red.style.width = `${Math.min(70, x + 10)}%`; F.classList.add('eer'); }
        else if (redOn && rt <= 0) { redOn = false; rt = 4 + Math.random() * 3; red.style.width = '0'; F.classList.remove('eer'); }
      }
      if (x >= 90) { moving = false; red.style.width = '0'; sneakEnd(T, caught, done, hud); return false; }
    });
  }

  /* ── 4 · 1 a.m. ── */
  const NIGHT = {
    haechan: [{ who: 'haechan', m: 'smirk', t: 'You took the long way. I heard you get caught. Twice, maybe.' },
      { who: 'solar', m: 'flustered', t: 'You were listening?' },
      { who: 'haechan', m: 'neutral', t: 'I was waiting. Different thing.' },
      { t: 'He buys two hot cans of corn soup without asking which she wants. It’s the one she wants. They drink them sitting on the floor with their backs against the humming machine.' },
      { stand: null }, 'cg',
      { who: 'haechan', m: 'happy', t: 'Third school trip of my life. First one I liked.' }],
    jungwon: [{ who: 'jungwon', m: 'serious', t: 'Room 303. I’m supposed to write your name down.' },
      { who: 'solar', m: 'happy', t: 'Are you going to?' },
      { who: 'jungwon', m: 'flustered', t: '…I don’t have a pen.' }, 'cg',
      { t: 'He has a pen. It’s in his shirt pocket. He buys them two milk teas with the council’s change and walks her back the long way, past every door, very slowly.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'You made it! I came through the window. Don’t ask which window.' }, 'cg',
      { t: 'They buy one of everything the machine sells for under a hundred yen and line the cans up on the floor in order of how much they’d trust them.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'You were loud.' }, { who: 'solar', m: 'happy', t: 'I was not.' }, 'cg', { who: 'minji', m: 'happy', t: 'You were so loud. Peach or grape?' }],
    jihoon: [{ who: 'jihoon', m: 'surprised', t: 'Oh. Hi. I’m not here.' }, { who: 'solar', m: 'happy', t: 'Me neither.' }, 'cg',
      { t: 'They split the last packet of chocolate from the machine and agree, out loud, that this never happened.' }],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'Shh. SHH. I came the back way. There’s a back way. Grape?' }, { who: 'solar', m: 'happy', t: 'You hate grape.' },
      { who: 'yunjin', m: 'happy', t: 'I hate grape in the daytime.' }, 'cg', { t: '(Solar takes the grape can and clinks it against hers.) She hums the same four bars over and over until I’m humming them too.' }],
    // NEW (art batch 245, Dec 13): the 3-F S.E.E.S. members (Kat's trip group) on their school night sheets; offered at 1 a.m.
    // only when Solar spent a planner slot with them (as every planner pick with lines here). No CG: theirs isn't drawn.
    yukari: [{ who: 'yukari', m: 'happy', t: 'Took you long enough. I’ve been pretending to read the drinks for ten minutes.' } /* NEW */,
      { t: 'She already bought two milk teas. They sit on the floor with their backs to the machine and talk about nothing, very quietly, until Yukari gets the giggles and has to hide in her sleeve.' } /* NEW */],
    junpei: [{ who: 'junpei', m: 'happy', t: 'Psst. The teacher’s asleep in a chair down the hall. I checked. Twice. Okay, once.' } /* NEW */,
      { t: 'He buys two corn soups, burns his tongue on the first sip and swears it was worth it. They whisper the whole trip back over, start to finish, and he gets every part wrong on purpose.' } /* NEW */],
    fuuka: [{ who: 'fuuka', m: 'flustered', t: 'I’ve never broken a rule on a school trip before. Is this… what it feels like?' } /* NEW */,
      { t: 'Solar buys her a cocoa for her nerves. Fuuka holds it in both hands and reports the walk down the hall like a mission, every door, every creak.' } /* NEW */],
    aigis: [{ who: 'aigis', m: 'neutral', t: 'I heard your footsteps. You were very quiet. Quieter than the teacher.' } /* NEW */,
      { t: 'She has no use for the machine, but she presses each button once anyway to learn its sound, and lets Solar choose a can for her to hold.' } /* NEW */],
    _: [{ t: 'Whoever was coming didn’t make it past the teacher. Solar buys one can of hot cocoa and drinks it alone by the window, watching Kyoto sleep.' }]
  };
  // the 1 a.m. CG per pick: the romances their own, friends the group one (Kat's art list 56A-CG5..9)
  const NIGHT_CG = { haechan: 'vending-haechan', jungwon: 'vending-jungwon', minji: 'vending-minji', jihoon: 'vending-jihoon', hanni: 'vending-friends', yunjin: 'vending-friends' };
  const CANS = { haechan: [0, 0], jungwon: [1, 1], minji: [2, 3], hanni: [0, 1, 2, 3, 4], jihoon: [4, 4], yunjin: [3, 3], yukari: [1, 1], junpei: [0, 0], fuuka: [4, 4], aigis: [2, 3], _: [4] };
  function arrive(T, w) {
    const F = T.F, V = T.dyn(F, 'vend'), h = T.PHONE.matches ? 30 : 48, GY = T.PHONE.matches ? 78 : 86; // (Dec 28) a step in front of the machines, not at their feet, and bigger
    const me = T.actor(V, 'solar', 'night', T.PHONE.matches ? 70 : 62, GY, { h, left: !!w });
    // art batch 245 (Dec 13): S.E.E.S. have no sneak sheet: they walk in on their school walk, then stand on their night sheet
    const a = w && T.actor(V, w, T.sheet(w, 'sneak') ? 'sneak' : T.sheet(w, 'walk') ? 'walk' : 'night', -10, GY, { h }), to = T.PHONE.matches ? 32 : 40; let t = 0;
    function cans() {
      const C = T.prop('cans'); if (!C || !V.isConnected) return;
      (CANS[w || '_'] || CANS._).forEach((j, k, arr) => T.propEl(V, C, j, (w ? 51 : 54) + (k - (arr.length - 1) / 2) * 4, GY + 2, h * 1.3, 'can'));
    }
    let settled = false;
    function settle() { if (settled) return; settled = true; if (a) { a.el.style.left = `${to}%`; a.use('night'); a.show(0); } T.later(400, cans); }
    if (!a) T.later(600, cans);
    else if (T.RM.matches) settle();
    else T.loop(dt => {
      if (!V.isConnected) return false;
      t += dt;
      if (t < 2.4) { a.el.style.left = `${-10 + (to + 10) * (t / 2.4)}%`; a.show(a.s.k === 'walk' ? Math.floor(t * 9) % a.s.e.n : Math.floor(t * 5) % 4); }
      else { settle(); if (a.s.k === 'night') a.show(Math.floor(t / 1.1) % 2); }
      if (me) me.show(Math.floor(t / 1.1 + 1) % 2);
    });
  }
  function warmCan(T) {
    const F = T.F, C = T.prop('cans'), V = F.querySelector('.vend') || T.dyn(F, 'vend'); if (!C) return;
    V.querySelectorAll('.can').forEach(n => n.remove());
    T.propEl(V, C, 5, 50, T.PHONE.matches ? 60 : 66, T.PHONE.matches ? 50 : 70, 'warm');
  }
  function oneam(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-school-vending', 'brightness(.85)');
    const who = ['haechan', 'jungwon'].filter(T.came);
    (s.plan || []).forEach(p => { if (p.who && who.indexOf(p.who) < 0 && NIGHT[p.who] && T.came(p.who)) who.push(p.who); });
    ['yunjin', 'hanni', 'minji', 'jihoon'].forEach(w => { if (who.length < 5 && who.indexOf(w) < 0 && T.came(w)) who.push(w); });
    const unvend = () => F.querySelectorAll('.vend').forEach(n => n.remove());
    const pick = who.map(w => {
      const lines = NIGHT[w].flatMap(l => l === 'cg' ? [() => { if (T.cg(`eqx-trip-school-${NIGHT_CG[w]}`) === 'cg') unvend(); }] : l.stand === null ? [unvend, { stand: null }] : [l]).concat([T.cgLine(null)]);
      return { t: T.name(w), fn: () => { s.picks.oneam = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
        go: (T.sheet(w, 'night') || T.sheet(w, 'sneak') ? [() => arrive(T, w)] : [{ stand: { id: w, m: 'happy' } }]).concat(lines) };
    });
    pick.push({ t: '(No one. Just the cocoa.)', fn: () => { s.picks.oneam = ''; }, go: [() => arrive(T, null)].concat(NIGHT._) });
    const L = [{ k: 'Night two · 1:41 a.m.', t: 'The vending machines. Someone said they’d meet her here.', pick }]; // Dec 13 2026 (review) (after the red hour)
    if (T.eer) L.push(() => { F.classList.add('eer'); if (T.cg('eqx-trip-school-can', 'eqx-trip-school-vending-red') !== 'cg') warmCan(T); },
      { t: '(Solar reaches into the tray.) There’s already a can in it. Her usual. Warm, as if it dropped a second ago, though the machine’s light says SOLD OUT.', red: true }, T.cgLine(null));
    L.push(unvend, { stand: null }, { t: 'Back in the room, the futons are all full of sleeping girls. Tomorrow is the bus home.' });
    T.scene(F, L, () => done());
  }
  // the train home: the souvenirs sheet in a row (cinnamon sweets, a charm, a practice sword, a fan, a daruma, a fox keychain)
  function home(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-school-train', 'brightness(.6)');
    function souvenirs() {
      const S0 = T.prop('souvenirs'); if (!S0) return;
      const R = T.dyn(F, 'souv'); for (let i = 0; i < S0.e.n; i++) { const im = T.el('img', null, null, R); im.alt = ''; im.src = T.propSrc(S0, i); }
    }
    T.scene(F, [
      souvenirs,
      { bg: 'eqx-trip-school-train', filter: 'brightness(.6)', k: 'Day 3<small>The train home</small>', t: '(Solar lines up everything she bought on the tray table.) Cinnamon sweets for the dorm. A charm for me. The fox for Haechan, the sword for Junpei, who isn’t allowed it. I spent all of it. Worth it.' },
      () => F.querySelectorAll('.souv').forEach(n => n.remove())
    ], () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'Home by the afternoon. Half the class is asleep before the train leaves the station.' /* NEW (Dec 2) */ }, () => done(), 3200));
  }

  D.school = {
    id: 'school', title: 'The school trip', place: 'Kyoto', music: 'trip', bg: 'eqx-trip-school-train',
    cal: { from: '11/4', to: '11/6', place: 'Kyoto', slots: ['early', 'after', 'evening', 'late'], note: 'The third-years’ school trip to Kyoto.' },
    cast: ['haechan', 'hanni', 'hyein', 'minji', 'yukari', 'junpei', 'fuuka', 'aigis', 'jungwon', 'jihoon', 'yunjin'],
    days: {
      '11/4': { early: 'depart', after: 'plan1', evening: ['inn', 'pillow'], late: 'night1' },
      '11/5': { early: 'plan2', after: 'plan3', late: ['sneak', 'oneam'] },
      '11/6': { early: 'home' }
    },
    parts: { depart, plan1: planPart(0, 'eqx-trip-school-kiyomizu'), inn, pillow, night1, plan2: planPart(1, 'eqx-trip-school-inn-outside'), plan3: planPart(2, 'eqx-trip-school-arcade'), sneak, oneam, home }
  };
})();
