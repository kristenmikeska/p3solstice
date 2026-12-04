/* Persona 3: Equinox · the ski weekend (demo 105, mockups/equinox-ideas/trip-snow.html, ported Dec 4 2026; the engine is
   equinox/trips.js, whose header documents the data shape). Trip id 'snow' (the art's name: eqx-trip-snow-*, trips/snow/).
   Dates (lead, Dec 2): Sun 1/9 to Mon 1/10, the Coming of Age Day long weekend; home by Monday evening. Separate from the inn.
   Who comes: the dorm and the friends Solar has met, each if around (trips.js `around`). Declinable: the invitation has
   "(Stay home this time.)", which gives the two days back.
   The day:   1/9   early    depart (title card, the invitation, the lodge)
                    after    plan (the planner: Day 1 morning, afternoon)
                    evening  downhill (the last run; the rare whiteout and the figure in red)
                    late     lodge (the fire with whoever she picks; the rare 2 a.m. chairlift)
              1/10  early    siege (the snowball siege, dorm vs guesthouse)
                    after    home (the bus down)
                    evening  nothing (skipped, as the beach's late) · late the plain bedtime
   Ported as the demo plays, with (lead's decisions, Dec 2): one night not two (Day 1 ends at the fire, Day 2 is the siege and
   the bus); the snowball teams are the dorm (Solar, with Haechan by her when he came) against the guesthouse (Jungwon, Jihoon,
   Minji: whoever came), Jungwon captains his side when he's there (a NEW line), Koromaru referees (if he came); if nobody from
   the guesthouse came, the demo's Junpei, Akihiko and Ken hold the other fort. The figure in red is never explained. Pick lists
   filtered by who came; ♪: planner picks +1, a siege win +1 to Solar's partner, the fire pick +2 and +1 more when dating them.
   Minji is a fire pick now (Kat's CG fire-minji; NEW lines). Akihiko's shout after the rare run falls to whoever came.
   Art in use (EQX_TRIPS.snow, art batch 223b): backgrounds lodge-day, lodge-night, slope, bunny, lift, lift-night (rare), cafe,
   snowmen, fireplace; the snowball field's far layer and ground strip (fort-far / fort-floor) behind the siege; the downhill's
   scrolling run (scroll.run); CGs fire-haechan, fire-jungwon, fire-minji. Placeholders until cut (the real file replaces each
   by itself, trips.js "Art"):
     sled (the sledding hill)            -> lodge-day           whiteout (rare)           -> slope, washed out
     fire-jihoon / fire-friends / fire-mitsuru  -> no CG (the standing portrait, as the demo)
     siege, lesson, liftride             -> no CG               figure, liftnight (rare)  -> no CG (the drawn chair, as the demo)
     every ski sheet (walk / ski / siege) -> the demo's drawn skier and the face circles (Yunjin's siege sheet is cut, unused
                                             until the others come)
     skikit, gates, forts, the figure in red, fx-snowball, fx-spray -> the demo's drawn flags, trees, walls, figure, balls, fog
     the title card, the planner badges  -> none
   New lines (not in the demo) are marked NEW. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};

  function snow(T) {
    const s = T.dyn(T.F, 'snow'); if (T.RM.matches) return;
    let h = ''; for (let i = 0; i < 40; i++) h += `<i style="left:${Math.random() * 110 - 10}%;animation-duration:${(4 + Math.random() * 5).toFixed(1)}s;animation-delay:-${(Math.random() * 8).toFixed(1)}s"></i>`;
    s.innerHTML = h;
  }
  const PLAN = { title: 'The lodge · <span>day plan</span>', sub: '1/9 – 1/10 · Coming of Age Day', slots: [
    { k: 'Day 1 · Morning', q: 'Fresh powder. What first?', places: [
      { n: 'Ski lesson', s: 'the bunny slope, humiliating', bg: 'eqx-trip-snow-bunny', ic: 0, who: ['haechan', 'jungwon', 'hyein', 'junpei'], lines: {
        haechan: 'He claims he can ski. He cannot ski. He falls on her, twice, and says the second time was on purpose.',
        jungwon: 'Jungwon reads the instructor’s sign out loud, follows it exactly, and is somehow the best in the group.',
        hyein: 'Hyein snowploughs the whole morning at the speed of a slow walk, completely serene.',
        junpei: 'Junpei goes straight down the bunny slope into the instructor. The instructor is fine.', _: '' } },
      { n: 'The top lift', s: 'up above the clouds', bg: 'eqx-trip-snow-lift', ic: 1, who: ['akihiko', 'minji', 'mitsuru'], lines: {
        akihiko: 'Akihiko races her down the blue run and waits at the bottom pretending he wasn’t out of breath.',
        minji: 'On the lift Minji says, “Look,” and the clouds are below them, flat as a floor.',
        mitsuru: 'Mitsuru skis like she was born doing it, and slows down without being asked so Solar can keep up.', _: '' } },
      { n: 'Lodge café', s: 'hot chocolate, a window seat', bg: 'eqx-trip-snow-cafe', ic: 2, who: ['fuuka', 'hanni', 'jihoon'], m: 'happy', lines: {
        fuuka: 'Fuuka and Solar watch everyone else fall over from the window. Fuuka keeps a tally on a napkin.',
        hanni: 'Hanni draws faces in the foam and makes Solar guess who they are. They’re all Solar.',
        jihoon: 'Jihoon brings two hot chocolates and sits, and that is the whole plan, and it’s a good plan.', _: '' } }] },
    { k: 'Day 1 · Afternoon', q: 'The light goes early up here.', places: [
      { n: 'Sledding hill', s: 'trays and plastic sleds', bg: 'eqx-trip-snow-sled', ic: 3, who: ['ken', 'koromaru', 'yukari', 'haechan'], lines: {
        ken: 'Ken builds a ramp. The ramp is too good. They go higher than anyone meant to and land in a drift, laughing.',
        koromaru: 'Koromaru chases every sled down the hill and back up and never gets tired.',
        yukari: 'Yukari screams the whole way down every single time and then runs straight back up for another go.',
        haechan: 'They share one sled. It’s too small. They go anyway, and the crash at the bottom is the best part.', _: '' } },
      { n: 'Snowman contest', s: 'judged by Mitsuru', bg: 'eqx-trip-snow-snowmen', ic: 4, who: ['hanni', 'jungwon', 'yunjin'], m: 'happy', lines: {
        hanni: 'Their snowman has Junpei’s cap on. Junpei does not know this yet.',
        jungwon: 'Jungwon builds a snowman with a little council armband. Mitsuru gives it an honourable mention.',
        yunjin: 'Yunjin’s snowman has a microphone and a whole outfit, and wins.', _: '' } }] }] };

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.75)'); snow(T);
    T.card(F, { k: 'Equinox · 1/9 · long weekend', t: 'Ski <span>weekend</span>', p: 'Mitsuru’s lodge, a bus full of the dorm, a sky the colour of milk.', art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'Mitsuru has the Kirijo lodge for the long weekend, and room for the dorm and the guesthouse both. The bus leaves at six. Is Solar coming?' /* NEW */,
          pick: [{ t: '(Find her gloves and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        T.scene(F, [{ bg: 'eqx-trip-snow-lodge-day', k: 'Day 1 · Morning<small>The lodge</small>', t: '(Solar climbs down off the bus into air so cold it squeaks.) Snow on the roof, snow on the skis, snow on Junpei already. Okay. Okay. I can do this.' /* NEW */ }], () => done());
      });
    }, 2400);
  }
  function plan(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.7)'); snow(T);
    const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => T.walkIn(d),
      slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.planner(F, cfg, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
  }

  /* ── 2 · downhill ── */
  function downhill(T, done) {
    T.setBg(T.F, 'eqx-trip-snow-slope', 'brightness(.7)');
    T.card(T.F, { k: 'Day 1 · last run of the day', t: 'Down<span>hill</span>', p: 'Steer with the mouse or ← →. Pass between each pair of red flags. Miss the trees.' }, () => playDH(T, done), 2600);
  }
  function playDH(T, done) {
    const F = T.F, g = T.now(), eer = T.eer, D0 = T.dyn(F, 'dh');
    let x = 50, tx = 50, keys = 0, t = 0, speed = 26, gates = 0, missed = 0, falls = 0, next = 1, white = false, figs = 0, over = false, course = 50, scroll = 0;
    const DUR = 30, objs = [];
    // the run (Kat's scrolling picture, art batch 223b): full width, repeated top to bottom, moving with the gates
    const RUN = T.scrollSrc('run');
    if (RUN) { D0.classList.add('art'); D0.style.backgroundImage = `url(${RUN.src})`; }
    D0.innerHTML = '<i class="fog"></i>';
    const me = T.el('div', 'me', '<i></i><b></b>', D0);
    const hud = T.dyn(F, 'hud', '<span class="t">Downhill<small>Steer · between the flags</small></span><span class="s"><b data-gt>0</b><small>gates</small></span>');
    D0.addEventListener('pointermove', e => { const r = D0.getBoundingClientRect(); tx = Math.max(6, Math.min(94, (e.clientX - r.left) / r.width * 100)); });
    T.onKey(e => { if (e.key === 'ArrowLeft') { keys = -1; e.preventDefault(); } if (e.key === 'ArrowRight') { keys = 1; e.preventDefault(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; }, true);
    T.skippable(() => { if (over) return; over = true; end(true); });
    function add(kind, ox, y) { const n = T.el('div', kind, null, D0); const o = { el: n, k: kind, x: ox, y }; objs.push(o); n.style.left = `${ox}%`; n.style.top = `${y}%`; return o; }
    function spawnGate() {
      course += (Math.random() - 0.5) * 24; if (white) course -= 7; course = Math.max(16, Math.min(84, course));
      const gap = 13 - Math.min(5, t / 8), a = add('flag', course - gap / 2, 108), b = add('flag', course + gap / 2, 108); a.pair = b; a.gate = true; a.c = course; a.gap = gap;
      if (eer && white) { figs++; const w = add('who', course + gap / 2 + Math.max(2, 9 - figs * 1.6), 108); w.fig = 1; }
      for (let i = 0; i < 2; i++) { const tx2 = Math.random() * 100; if (Math.abs(tx2 - course) > gap) add('tree', tx2, 108 + Math.random() * 12); }
    }
    T.loop(dt => {
      if (over || !D0.isConnected) return false;
      t += dt; if (t >= DUR) { over = true; end(false); return false; }
      if (keys) tx = Math.max(6, Math.min(94, tx + keys * dt * 60));
      x += (tx - x) * Math.min(1, dt * 7); me.style.left = `${x}%`; me.style.transform = `rotate(${Math.max(-30, Math.min(30, (tx - x) * 1.6))}deg)`;
      speed = 26 + t * 1.1;
      if (RUN) { scroll -= speed * dt; D0.style.backgroundPositionY = `${scroll}cqh`; }
      if (eer && !white && t > 12) { white = true; D0.classList.add('white'); F.classList.add('eer'); T.toast(F, 'Whiteout'); }
      next -= dt; if (next <= 0) { spawnGate(); next = Math.max(0.9, 1.6 - t / 40); }
      if (!T.RM.matches && Math.random() < dt * 8) { const tr = T.el('i', 'trail', null, D0); tr.style.left = `${x}%`; tr.style.top = '76%'; objs.push({ el: tr, k: 'trail', x, y: 76 }); }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.y -= speed * dt; o.el.style.top = `${o.y}%`;
        if (o.gate && !o.done && o.y < 74) {
          o.done = true; o.el.classList.add('done'); o.pair.el.classList.add('done');
          if (Math.abs(x - o.c) < o.gap / 2) { gates++; hud.querySelector('[data-gt]').textContent = gates; } else { missed++; T.toast(F, 'Missed a gate', true); }
        }
        if (o.k === 'tree' && !o.done && Math.abs(o.y - 74) < 3 && Math.abs(o.x - x) < 3.4) { o.done = true; falls++; me.classList.remove('fall'); void me.offsetWidth; me.classList.add('fall'); T.fx(F, 'shake'); speed *= 0.5; T.toast(F, 'Tumble!'); }
        if (o.fig && !o.seen && o.y < 80) { o.seen = true; if (figs > 2) T.fx(F, 'redflash'); }
        if (o.y < -14) { o.el.remove(); objs.splice(i, 1); }
      }
    });
    function end(skipped) {
      T.skippable(null);
      const good = !skipped && gates >= missed * 2;
      let L = [{ t: skipped ? 'Solar takes the long way down, sideways, one careful edge at a time. The lodge lights come on at the bottom of the run.' /* NEW */ : `${gates} gates, ${missed} missed, ${falls} ${falls === 1 ? 'tumble' : 'tumbles'}. The lodge lights come on at the bottom of the run.` }];
      if (eer) {
        const h = T.only(['akihiko'], ['haechan', 'mitsuru', 'junpei', 'jungwon'])[0] || 'akihiko';
        L = [() => { F.classList.add('eer'); D0.classList.add('white'); },
          { t: 'Solar stops. The whiteout lifts as fast as it came. There are no flags on this slope. There never were: it’s off the course, past the rope, at the edge of the trees.', red: true },
          () => { D0.remove(); T.setBg(F, 'eqx-trip-snow-whiteout', 'brightness(1.15) contrast(.55) saturate(.4)'); T.cg('eqx-trip-snow-figure'); },
          { t: 'Her tracks come down out of the white in a long line. Beside every place she turned, there are two small dents in the snow, side by side, like someone stood there to watch.' },
          T.cgLine(null),
          { who: h, m: 'serious', stand: { id: h, m: 'serious' }, t: 'SOLAR! There you are— we lost you in the cloud. What were you following?' },
          { who: 'solar', m: 'serious', t: 'The flags.' }, { who: h, m: 'serious', t: '…Ski patrol only uses orange.' }, { stand: null },
          () => F.classList.remove('eer')];
      }
      T.scene(F, L, () => { hud.remove(); if (D0.isConnected) D0.remove(); done({ won: good, grade: skipped ? 'C' : missed === 0 && falls === 0 ? 'A' : 'B', gates, missed, falls, rare: !!eer }); });
    }
  }

  /* ── 3 · the lodge at night ── */
  const FIRE = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'Everyone’s asleep. You’re still up.' }, { who: 'solar', m: 'happy', t: 'So are you.' },
      { who: 'haechan', m: 'smirk', t: 'I’m always up. I’m nocturnal. It’s a whole thing.' }, 'cg', { stand: null, t: 'He puts another log on and sits back down closer than before, and they watch it catch.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'I’ve never been on a trip where nobody was keeping score.' }, 'cg', { stand: null, t: 'He says it like a confession. The fire pops. He laughs at himself, quietly, so as not to wake anyone.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'There’s room on the arm. And under the blanket. I checked.' } /* NEW */, 'cg',
      { stand: null, t: 'She hands Solar the cocoa to hold while she gets comfortable, and doesn’t ask for it back. Neither of them goes to bed.' } /* NEW */],
    mitsuru: [{ who: 'mitsuru', m: 'neutral', t: 'My family brought me here once, when I was small. I couldn’t ski. I sat by this fire the whole weekend.' }, 'cg', { stand: null, t: 'She doesn’t say anything else, and Solar doesn’t ask. They sit by the same fire until it’s embers.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Marshmallow. Don’t argue. Hold it closer. Closer. Perfect.' }, 'cg', { stand: null, t: 'It’s on fire. It’s perfect anyway.' }],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'Can’t sleep either?' }, 'cg', { stand: null, t: 'They play cards by firelight in total silence and he lets her win the last hand, badly, so she knows he did.' }]
  };
  // the fire CG per pick: the romances their own, Mitsuru hers, friends the group one (Kat's art list 56D-CG1..6)
  const FIRE_CG = { haechan: 'fire-haechan', jungwon: 'fire-jungwon', minji: 'fire-minji', jihoon: 'fire-jihoon', mitsuru: 'fire-mitsuru', hyein: 'fire-friends' };
  function lodge(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-snow-lodge-night'); snow(T);
    const list = T.only(['haechan', 'jungwon', 'minji', 'mitsuru', 'hyein', 'jihoon'], ['yukari', 'hanni', 'fuuka']).filter(w => FIRE[w]);
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.fire = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
      go: [{ stand: { id: w, m: 'happy' } }].concat(FIRE[w].map(l => l === 'cg' ? T.cgLine(`eqx-trip-snow-${FIRE_CG[w]}`) : l), [T.cgLine(null)]) }));
    let L = [{ bg: 'eqx-trip-snow-lodge-night', k: 'Day 1 · night<small>The lodge</small>', t: 'Dinner, then cards, then everyone in a heap by the fire, then one by one up to bed. The snow keeps coming.' /* NEW */ },
      { bg: 'eqx-trip-snow-fireplace', filter: 'brightness(.8)', k: 'Day 1 · 11 p.m.' }];
    L = L.concat(pick.length ? [{ t: 'The lodge fire is down to red. One other person is still awake.', pick }, { stand: null }]
      : [{ t: 'The lodge fire is down to red. Solar sits up with it alone until it goes to embers, and doesn’t mind at all.' /* NEW */ }]);
    if (T.eer) {
      let drawn = false;
      L = L.concat([
        { bg: 'eqx-trip-snow-lift-night', k: 'Day 2 · 2:13 a.m.', t: 'Solar wakes up. The window is blue-black. Out on the mountain, the chairlift is running.' },
        () => {
          F.classList.add('eer', 'redart');
          if (T.cg('eqx-trip-snow-liftnight') === 'cg') return;
          drawn = true;
          const Lf = T.dyn(F, 'lift', '<i class="cable"></i>'), c = T.el('div', 'chair', '<i></i><b></b><em></em>', Lf), em = c.querySelector('em');
          let k = 0;
          T.loop(dt => { if (!Lf.isConnected) return false; k += dt / 9; const x = 96 - k * 90, y = 6 + k * 26; c.style.left = `${x}%`; c.style.top = `${y}%`; em.style.opacity = k > 0.55 ? 0 : 1; if (k >= 1) k = 0; });
        },
        { t: 'One chair coming down. Someone in it, sitting very straight, hands in their lap.', red: true },
        { t: 'The chair goes round the wheel at the bottom, where the lift hut is dark, and starts back up the mountain. Empty.' },
        () => { T.cg(null); if (drawn) F.querySelectorAll('.lift').forEach(n => n.remove()); },
        { t: 'In the morning the lift operator says it’s off at five. It’s always off at five. Somebody has left a pair of wet gloves on the lodge’s front step, very neatly, side by side.' },
        () => F.classList.remove('eer', 'redart')]);
    }
    T.scene(F, L, () => done());
  }

  /* ── 4 · the snowball siege (Day 2 morning): the dorm against the guesthouse ── */
  const GUEST = ['jungwon', 'jihoon', 'minji'];
  const DORM = ['haechan', 'junpei', 'akihiko', 'hanni', 'yunjin', 'hyein', 'yukari', 'fuuka', 'aigis', 'ken', 'shinjiro', 'mitsuru'];
  function sides(T) {
    let foes = GUEST.filter(T.came), cap = foes.includes('jungwon') ? 'jungwon' : null, guest = true;
    if (!foes.length) { foes = ['junpei', 'akihiko', 'ken'].filter(T.came); guest = false; }
    if (!foes.length) foes = ['junpei'];
    const mate = DORM.filter(w => T.came(w) && !foes.includes(w))[0] || null;
    return { foes, cap, guest, mate, ref: T.came('koromaru') ? 'koromaru' : null };
  }
  function siege(T, done) {
    const F = T.F, s = T.st, sd = sides(T);
    s.picks.siege = { foes: sd.foes, mate: sd.mate };
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.8)'); snow(T);
    const who = sd.guest ? 'The guesthouse has a fort. The dorm has a smaller fort.' /* NEW */ : `${sd.foes.map(T.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} have a fort. ${sd.mate ? `Solar and ${T.name(sd.mate)} have` : 'Solar has'} a smaller fort.`;
    T.card(F, { k: 'Day 2 · morning', t: 'Snowball <span>siege</span>', p: `${who}${sd.ref ? ' Koromaru is the referee.' : ''}` }, () => {
      const L = sd.cap ? [{ who: 'jungwon', m: 'happy', stand: { id: 'jungwon', m: 'happy' }, t: 'Guesthouse rules. Five hits and you’re out. No ice in the snowballs.' /* NEW */ },
        ...(T.came('jihoon') ? [{ who: 'jungwon', m: 'happy', t: 'Jihoon. That means you.' } /* NEW */] : []), { stand: null }] : [];
      T.scene(F, L, () => T.card(F, { k: 'First to five hits', t: 'Snowball <span>siege</span>', p: 'Drag back from Solar and let go. Watch the wind. Space or Duck when they throw.' }, () => playSB(T, sd, done), 2600));
    }, 2200);
  }
  function playSB(T, sd, done) {
    const F = T.F, g = T.now(), S = T.dyn(F, 'sb');
    let hits = 0, taken = 0, drag = null, down = false, wind = (Math.random() - 0.5) * 18, nextFoe = 2.5, over = false;
    const balls = [];
    S.innerHTML = '<i class="far"></i><i class="field"></i><i class="ref"></i><i class="wall l"></i><i class="wall r"></i><span class="wind"></span><div class="aim"></div>';
    // the snowball field (Kat's far layer and ground strip, art batch 223b) behind the drawn walls; the drawn field if not cut
    const FAR = T.layerSrc('fort', 'far'), FLOOR = T.layerSrc('fort', 'floor');
    if (FAR) { S.classList.add('art'); S.querySelector('.far').style.backgroundImage = `url(${FAR.src})`; }
    if (FLOOR) { S.classList.add('art'); const fl = S.querySelector('.field'); fl.style.backgroundImage = `url(${FLOOR.src})`; fl.style.setProperty('--top', (FLOOR.top / FLOOR.h).toFixed(3)); }
    if (sd.ref) S.querySelector('.ref').style.backgroundImage = `url(${T.face('koromaru', 'happy')})`; else S.querySelector('.ref').remove();
    const me = T.el('i', 'hd me', null, S), aim = S.querySelector('.aim');
    me.style.backgroundImage = `url(${T.face('solar', 'happy')})`;
    if (sd.mate) { const m = T.el('i', 'hd mate', null, S); m.style.backgroundImage = `url(${T.face(sd.mate, sd.mate === 'haechan' ? 'smirk' : 'happy')})`; }
    const XS = sd.foes.length === 1 ? [84] : sd.foes.length === 2 ? [78, 88] : [76, 84, 91];
    const foes = sd.foes.map((id, j) => { const n = T.el('i', 'hd down', null, S); n.style.left = `${XS[j]}%`; n.style.top = '61%'; n.style.backgroundImage = `url(${T.face(id, 'happy')})`; return { el: n, id, x: XS[j], up: 0 }; });
    const hud = T.dyn(F, 'hud', '<span class="t">Snowball siege<small>Drag back · let go · Space to duck</small></span><span class="s"><b data-sh>0</b><small>hits · <b data-st>0</b> taken</small></span>');
    const bar = T.dyn(F, 'mbar', '<button type="button" class="fb" data-duck>Duck ▾</button>');
    const wl = () => { S.querySelector('.wind').textContent = `Wind ${wind < 0 ? '◀ ' : '▶ '}${Math.abs(Math.round(wind / 3))}`; }; wl();
    function at(e) { const r = S.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; }
    const vel = (a, b) => [Math.max(-160, Math.min(160, (a[0] - b[0]) * 3.2)), Math.max(-160, Math.min(160, (a[1] - b[1]) * 3.2))];
    S.addEventListener('pointerdown', e => { if (!T.alive(g) || down || over || e.target.closest('button')) return; e.stopPropagation(); drag = at(e); try { S.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } });
    S.addEventListener('pointermove', e => {
      if (!drag) return; const v = vel(drag, at(e)); let h = '';
      for (let i = 1; i < 9; i++) { const tt = i * 0.07; h += `<i style="left:${13 + v[0] * tt + wind * tt * tt / 2}%;top:${58 + v[1] * tt + 90 * tt * tt / 2}%"></i>`; }
      aim.innerHTML = h;
    });
    S.addEventListener('pointerup', e => { if (!drag) return; const v = vel(drag, at(e)); drag = null; aim.innerHTML = ''; if (!over && Math.hypot(v[0], v[1]) > 20) throwBall(13, 58, v[0], v[1], false); });
    S.addEventListener('click', e => e.stopPropagation());
    function throwBall(x, y, vx, vy, inc) { const n = T.el('i', `ball${inc ? ' in' : ''}`, null, S); balls.push({ el: n, x, y, vx, vy, inc }); }
    function duck() { if (down || over) return; down = true; me.classList.add('down'); setTimeout(() => { down = false; me.classList.remove('down'); }, 650); }
    bar.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-duck]')) duck(); });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); duck(); } });
    T.skippable(() => { if (over) return; over = true; end(null); });
    function puff(x, y) { const p = T.el('i', 'puff', null, S); p.style.left = `${x}%`; p.style.top = `${y}%`; setTimeout(() => p.remove(), 520); }
    const sc = () => { hud.querySelector('[data-sh]').textContent = hits; hud.querySelector('[data-st]').textContent = taken; };
    T.loop(dt => {
      if (over || !S.isConnected) return false;
      nextFoe -= dt;
      if (nextFoe <= 0) {
        const f = foes[Math.floor(Math.random() * foes.length)];
        if (!f.up) { f.up = 1.6; f.el.classList.remove('down', 'hit'); T.later(650, () => { if (f.up > 0 && !over) throwBall(f.x, 58, -(70 + Math.random() * 30), -(55 + Math.random() * 15), true); }); }
        nextFoe = 1 + Math.random() * 1.2;
        if (Math.random() < 0.25) { wind = (Math.random() - 0.5) * 18; wl(); }
        if (sd.mate && Math.random() < 0.2) T.toast(F, `${T.name(sd.mate)} just missed ${T.name(foes[Math.floor(Math.random() * foes.length)].id)}`, true);
      }
      foes.forEach(f => { if (f.up > 0) { f.up -= dt; if (f.up <= 0) f.el.classList.add('down'); } });
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i]; b.vy += 90 * dt; b.vx += (b.inc ? 0 : wind) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        b.el.style.left = `${b.x}%`; b.el.style.top = `${b.y}%`;
        let gone = false;
        if (!b.inc) foes.forEach(f => { if (!gone && f.up > 0 && Math.hypot(b.x - f.x, (b.y - 61) * 0.6) < 4.5) { gone = true; hits++; sc(); f.el.classList.add('hit'); f.up = 0.25; puff(b.x, b.y); T.toast(F, `${T.name(f.id)} is out!`, true); } });
        if (b.inc && !gone && b.x < 16 && b.x > 9 && Math.abs(b.y - 60) < 7) { gone = true; puff(b.x, b.y); if (!down) { taken++; sc(); T.fx(F, 'flash'); T.fx(F, 'shake'); } else T.toast(F, 'Ducked!', true); }
        if (!gone && (b.y > 78 || b.x > 104 || b.x < -4)) { gone = true; puff(b.x, Math.min(b.y, 78)); }
        if (gone) { b.el.remove(); balls.splice(i, 1); }
      }
      if (hits >= 5 || taken >= 5) { over = true; T.later(400, () => end(hits >= 5)); return false; }
    });
    function end(won) {
      T.skippable(null); bar.remove();
      if (won && sd.mate) T.bond(sd.mate, 1);
      const top = sd.cap || sd.foes[0], m = sd.mate;
      const L = [];
      if (sd.ref) L.push({ stand: { id: 'koromaru', m: 'happy' }, who: 'koromaru', m: 'happy', t: won == null ? '(Koromaru sits down exactly in the middle of the field. A draw. The referee has spoken.)' /* NEW */
        : won ? '(Koromaru barks twice and runs to Solar’s side of the field. The referee has spoken.)'
        : top === 'junpei' ? '(Koromaru barks twice and runs to Junpei. Junpei is unbearable about it.)' : `(Koromaru barks twice and runs to ${T.name(top)}. ${T.name(top)} is very gracious about it, which is worse.)` /* NEW */ });
      else L.push({ t: won == null ? 'Nobody keeps score in the end. Everybody is soaked.' /* NEW */ : won ? 'Five clean hits. The other fort surrenders by throwing a glove over the wall.' /* NEW */ : 'Five hits taken. Solar surrenders by lying down in the snow and refusing to get up.' /* NEW */ });
      if (m === 'haechan') L.push({ stand: { id: 'haechan', m: won ? 'smirk' : 'neutral' }, who: 'haechan', m: won ? 'smirk' : 'neutral', t: won ? 'Undefeated. I’m putting it on my resume.' : 'They had three people. We had me and you. So, morally, we won.' });
      else if (m) L.push({ stand: { id: m, m: 'happy' }, who: m, m: 'happy', t: won ? 'Dorm wins. Somebody tell the guesthouse. Loudly.' /* NEW */ : 'Their fort had a roof. That’s cheating. I’m filing a complaint.' /* NEW */ });
      L.push({ stand: null }, T.cgLine('eqx-trip-snow-siege'), { t: 'Everyone goes in red-faced and soaked to the knees, and the lodge makes cocoa for twenty.' /* NEW */ }, T.cgLine(null));
      T.scene(F, L, () => { hud.remove(); S.remove(); done({ won: !!won, grade: won ? (taken <= 1 ? 'A' : 'B') : 'C', hits, taken }); });
    }
  }

  /* ── 5 · home ── */
  function home(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.6)'); snow(T);
    T.scene(F, [{ k: 'Day 2 · afternoon<small>The bus</small>', t: 'The bus down the mountain is quiet. Half of them sleep. Solar watches the snow until it turns to rain.' }],
      () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'Home by dark, everyone’s boots still wet.' /* NEW */ }, () => done(), 3200));
  }

  D.snow = {
    id: 'snow', title: 'The ski weekend', place: 'The ski lodge', music: 'trip', bg: 'eqx-trip-snow-lodge-day',
    cal: { from: '1/9', to: '1/10', place: 'The ski lodge', slots: ['early', 'after', 'evening', 'late'], note: 'A long weekend at the Kirijo lodge in the mountains.' },
    cast: ['yukari', 'junpei', 'akihiko', 'mitsuru', 'fuuka', 'aigis', 'ken', 'koromaru', 'shinjiro', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    // missing pictures stand in for each other until cut (trips.js realBg)
    ph: { 'eqx-trip-snow-sled': 'eqx-trip-snow-lodge-day', 'eqx-trip-snow-whiteout': 'eqx-trip-snow-slope' },
    days: {
      '1/9': { early: 'depart', after: 'plan', evening: 'downhill', late: 'lodge' },
      '1/10': { early: 'siege', after: 'home' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), plan, downhill, lodge, siege, home }
  };
})();
