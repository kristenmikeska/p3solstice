/* Persona 3: Equinox · the sports festival (demo 108, mockups/equinox-ideas/trip-sports.html, ported Dec 6 2026 with art batch
   231; the engine is equinox/trips.js, whose header documents the data shape). Trip id 'sports' (the art's name:
   eqx-trip-sports-*, art/trips/sports/). Styles: data/trips/sports.css.

   The date (lead, Dec 6): Mon 10/11, Sports Day itself (the national holiday). The demo's two picks both clash with fixed
   story scenes that take the afternoon slot: 10/9 has eqx-lease ("the same hand", the dorm, after) plus a birthday evening
   and a voicemail; 10/2 has eqx-timetables ("every station on the line", the Oka boarding house, after). 10/11 has no story
   event, custom, birthday, voicemail or dated text (only link scenes that unlock after it), and the demo already called it
   "the weekend of Sports Day"; schools holding the festival on the holiday itself is the old custom. Before the 10/18
   midterms, after the 9/23 and before the 10/23 full moons.
   Who comes: Solar's class and year (3-F against the other classes: Yunjin's 3-B, Jungwon's 3-C, Jihoon's 3-D), as the
   school trip's cast, plus the dorm's graduates and Ken / Koromaru, who come to watch. Each checked by trips.js `around`.
   Not declinable (a school day).
   The day:   10/11  early    morning (title card, the sign-up planner: a morning and an afternoon event and a partner; the
                              montage shows Solar and her partner doing it on their sports sheets)
                      after    relay (the class relay: two presses per handoff, side-on over Kat's track) + borrow (the
                              borrowing race: three slips, the third always "the person you like"; rare: a fourth in red pencil)
                      evening  closing (the scores, the class photo, rare: the PA calls lane seven at dusk; the walk home with
                              whoever Solar picks, the romance beat)
                      late     the plain bedtime
   Kat's demo questions, decided by the lead (Dec 6): 1. "The person you like": yes, Solar can pick anyone in front of everyone
   (♪ +1, +1 more when dating them; the four romances and Hanni have their own CG). Haechan, when she picks someone else, is
   witty about it, never hurt. 2. 3-F against the classes the novel friends are in (the lanes chart shows their faces).
   3. Lane seven happens once (the eerie roll); nothing later picks it up yet.
   ♪ (trips.js bond): planner picks +1; a clean last handoff +1 to the runner who gave Solar the baton; the "person you like"
   pick +1 (+1 dating); the walk-home pick +2 (+1 dating).

   Art in use (EQX_TRIPS.sports, art batch 231):
     backgrounds ground (the day), start (three-legged race, the relay card), bread, stands (cheer squad, borrowing race),
       obstacle, tent, dusk (the closing and the walk home), lane7 (rare); the track's far layer and floor strip
       (layers.track) behind the relay
     CGs relay (Minji hands Solar the baton: when Minji ran the leg before her and the handoff was clean), cheer (the cheer
       squad pick), slip-haechan / -jungwon / -minji / -jihoon / -friends (Hanni: whenever she's the one borrowed), home-*
       (the walk home: the four romances; Hanni, Hyein and Yunjin share home-friends, the train), nobody (rare)
     sheets: run (every runner on the relay; the montage's races), relay (crouch start, waiting, with the baton, the baton
       forward, Solar's arms up over the line, hands on knees), events (bread jump and bun, pom-poms up / squat)
     props relay (the baton dropped on a fumble, the starter flag, the finish tape and its snapped ends, the trophy on a
       win), slips (the draw box, the OK stamp, the crumpled slip on a timeout, the red-pencil slip), gear (the class banner
       at the photo); fx-dust (a puff at each start, the skid cloud on a drop); ui-card and ui-places (the planner badges;
       the sixth, the relay baton, is the relay HUD's badge)
   Not made / stand-ins: the class photo CG (CG11, eqx-trip-sports-class): the beat plays with the banner prop and a flash,
     cgIf shows it the day it's cut. Runners with no sports sheet are the demo's drawn figure with a portrait.
   Art batch 240 (Dec 13; EQUINOX-ART-TODO 73G, Kat's trip group): run / relay / events sheets for Yukari, Junpei, Fuuka and
     Aigis, used by themselves: the sign-up montage (act(): Junpei's three-legged race, Yukari's and Aigis's bread race,
     Fuuka's cheer squad) and the relay (RUNNERS). Akihiko, Mitsuru, Ken and Koromaru only watch (no sheets).
   New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`). New stretches (all NEW, each line only if its speaker came; trips.js `beat`):
     10/11  early    morning + lunch (the blanket: the graduates' cooler, the other classes visiting)
            after    relay + breather (the tent: water, the board) + borrow
            evening  tug (4 p.m., the whole class on one rope: one pick, no ♪, no score) + closing
   A special event: nothing here goes past holding hands or a lean. A few sign-up picks have lines more (`more`). Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  // is this background / CG cut (EQX_TRIPS.sports.bg | cg lists the slugs)? ask first, so nothing 404s
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).sports || {})[k]) || []).includes(slug);
  const cgIf = (T, slug) => () => { if (has('cg', slug)) T.cg(`eqx-trip-sports-${slug}`); };
  const BG = n => `eqx-trip-sports-${n}`;
  const setBg = (T, n, f) => { T.setBg(T.F, n, f || null); };
  const CAST = ['haechan', 'hanni', 'hyein', 'minji', 'yukari', 'junpei', 'fuuka', 'aigis', 'jungwon', 'jihoon', 'yunjin', 'akihiko', 'mitsuru', 'ken', 'koromaru'];
  const GND = T => `calc(100% - ${T.PHONE.matches ? 22 : 24}cqh)`;
  const SH = T => (T.PHONE.matches ? 24 : 34);
  const ORD = ['first', 'second', 'third', 'fourth'];

  /* ── the montage's people: Solar (and her partner, if they have the sheet) doing the event while its line is up ── */
  const POSE = { run: { b: 'run', cyc: [0, 1, 2, 3, 4, 5], fps: 11, off: 0 }, bread: { b: 'events', cyc: [0, 1], fps: 1.3, off: 1 }, cheer: { b: 'events', cyc: [2, 3], fps: 2.2, off: 1 } };
  function act(T, kind, who) {
    const old = T.F.querySelector('.sfp'); if (old) old.remove();
    const P = kind && POSE[kind]; if (!P || !T.sheet('solar', P.b)) return;
    const L = T.dyn(T.F, 'sfp'), ids = ['solar'];
    if (who && T.sheet(who, P.b)) ids.push(who);
    // (Dec 28, Kat: too small for the backgrounds) closer and bigger, on the near track / grass in front of the net and stands
    const D = T.walkDims({ h: 46, y: 12 });
    const as = ids.map((id, j) => T.actor(L, id, P.b, (T.PHONE.matches ? 26 : 22) + j * (T.PHONE.matches ? 18 : 14), `calc(100% - ${D.y}cqh)`, { h: D.h, i: P.cyc[0] }));
    if (T.RM.matches) return;
    let t = 0;
    T.loop(dt => { if (!L.isConnected) return false; t += dt; as.forEach((a, j) => a && a.show(P.cyc[(Math.floor(t * P.fps) + j * P.off) % P.cyc.length])); });
  }

  /* ══ early · the sign-up ══ */
  const PLAN = { title: 'Sports day · <span>sign up</span>', sub: '10/11 · 3-F', go: 'To the field ›' /* NEW */, slots: [
    { k: 'Morning event', q: 'Which event does Solar enter?', places: [
      { n: 'Three-legged race', s: 'tied at the ankle', bg: BG('start'), ic: 0, pose: 'run', who: ['haechan', 'hanni', 'minji', 'junpei'], lines: {
        haechan: 'They fall at the first step, then get it, then fly, his arm around her waist, and cross second, laughing so hard they fall again.',
        hanni: 'They count out loud the whole way, “one, two, one, two,” and Hanni starts singing it, and they win.',
        minji: 'Minji sets the pace and doesn’t say a word, and they don’t miss a step.',
        junpei: 'Junpei insists on the outside leg. They lose. He blames the leg.', _: '' },
        sfx: 'run-grass', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'smirk', t: 'Second place, tied to me. You’d have been first on your own. I’m choosing not to think about it.' },
            { dating: 'haechan', t: 'He takes his time over the knot at their ankles afterward. It’s a difficult knot. He tied it.' }],
          minji: [{ who: 'minji', m: 'happy', t: 'Told you. Don’t think about the leg. Think about me.' }] } },
      { n: 'Bread-eating race', s: 'hands behind your back', bg: BG('bread'), ic: 1, pose: 'bread', who: ['hyein', 'yukari', 'aigis'], m: 'happy', lines: {
        hyein: 'Hyein gets the bread first try and runs with it in her teeth like a dog with a prize.',
        yukari: 'Yukari gets jam on her nose and refuses to accept the photo exists.',
        aigis: 'Aigis jumps exactly the right height every time. The crowd goes silent, then loses its mind.', _: '' },
        sfx: 'run-grass', more: { // NEW (Dec 28)
          hyein: [{ who: 'hyein', m: 'happy', t: 'It’s red bean. I’d have run twice as fast if I’d known it was red bean.' }] } },
      { n: 'Cheer squad', s: 'pom-poms and a chant', bg: BG('stands'), ic: 2, pose: 'cheer', cg: 'cheer', who: ['yunjin', 'fuuka', 'hanni'], m: 'happy', lines: {
        yunjin: 'Yunjin choreographs 3-F’s cheer in a lunch break. It is too good. Other classes start copying it.',
        fuuka: 'Fuuka is the loudest person on the squad. Nobody knew. Fuuka didn’t know.',
        hanni: 'Hanni does a cartwheel she has never done before and lands it and can’t believe it.', _: '' } }] },
    { k: 'Afternoon event', q: 'One more before the relay.', places: [
      { n: 'Obstacle course', s: 'net, tires, balance beam', bg: BG('obstacle'), ic: 3, pose: 'run', who: ['akihiko', 'jungwon', 'ken'], lines: { // Dec 13 2026 (Kat's answers) (American spelling)
        akihiko: 'Akihiko came back as a graduate just to coach it. He runs beside her shouting splits.',
        jungwon: 'Jungwon is in 3-C, the enemy. He races her through the net and they come out tangled and both disqualified.',
        ken: 'Ken came to watch and ends up holding the tires steady for everyone, very proud.', _: '' },
        sfx: 'run-grass', more: { // NEW (Dec 28)
          jungwon: [{ who: 'jungwon', m: 'flustered', t: 'That net is a safety hazard. I’ll be raising it at council. …Your elbow is in my collar.' },
            { dating: 'jungwon', t: 'Nobody hurries to untangle them. He holds the net up off her hair with one hand the whole time, very carefully, looking anywhere else.' }],
          akihiko: [{ who: 'akihiko', m: 'competitive', t: 'Eleven seconds on the beam. You can do nine. I’ve seen you do harder things in worse shoes.' }] } }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: 'The class tent', s: 'shade, snacks, the scoreboard', bg: BG('tent'), ic: 4, who: ['haechan', 'jihoon', 'fuuka'], m: 'neutral', lines: {
        haechan: 'He’s “saving energy for the relay.” He’s asleep on the bench with his head in her lap.',
        jihoon: 'Jihoon wanders over from 3-D’s tent to “check on the enemy” and stays an hour.',
        fuuka: 'Fuuka keeps the scores in a notebook and is better at it than the official board.', _: '' },
        sfx: 'set-down', more: { // NEW (Dec 28)
          haechan: [{ t: 'She doesn’t move for forty minutes. Her leg goes to sleep. The whole of 3-F walks past, one at a time, to look.' },
            { dating: 'haechan', t: 'When he wakes he doesn’t sit up. He looks at her upside down for a while and says, “Good view from here,” and shuts his eyes again.' }],
          jihoon: [{ who: 'jihoon', m: 'smirk', t: 'Our tent’s got nothing. No snacks. No shade. Morale’s gone. I’ve defected. Is that juice?' },
            { dating: 'jihoon', t: 'He sits close enough on the bench that their arms touch from shoulder to wrist, and reads the enemy scoreboard like a man with no stake in anything.' }] } }] }] };

  function morning(T, done) {
    const F = T.F;
    setBg(T, BG('ground'));
    T.card(F, { k: 'Equinox · 10/11 · Sports Day', t: 'Sports <span>festival</span>', p: 'Every class, every tent, a sky that is trying very hard to be blue.', art: T.uiSrc('ui-card') }, () => {
      const tie = T.only(['haechan'], ['hanni', 'minji', 'hyein'])[0] || null;
      const L = [{ k: '10/11 · 8:30 a.m.<small>The sports ground</small>', t: 'A national holiday, and the whole of Gekkoukan is on the field anyway: tents along the track, bunting snapping, a class banner per tent. 3-F’s is a red sun with a black bird on it. Nobody remembers who painted the bird.' /* NEW */ }];
      if (tie === 'haechan') L.push({ stand: { id: 'haechan', m: 'smirk' }, who: 'haechan', m: 'smirk', t: 'Hold still. If your headband falls off in the relay, they’ll say 3-F can’t tie a knot. I have a reputation.' /* NEW */ },
        { t: 'He ties it twice. The second time is not because the first one was wrong.' /* NEW */ }, { stand: null });
      else if (tie) L.push({ stand: { id: tie, m: 'happy' }, who: tie, m: 'happy', t: 'Red headbands! We look like a gang. A nice gang. A gang that wins.' /* NEW */ }, { stand: null });
      L.push({ t: 'The sign-up sheet is taped to the tent pole. Two events each, and then everyone runs the class relay.' /* NEW */ });
      T.scene(F, L, () => {
        const cfg = { title: PLAN.title, sub: PLAN.sub, go: PLAN.go,
          each: d => { T.cg(null); act(T, d.place && d.place.pose, d.who); if (d.place && d.place.cg) cgIf(T, d.place.cg)(); },
          slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
        T.planner(F, cfg, () => {
          const o = F.querySelector('.sfp'); if (o) o.remove(); T.cg(null);
          T.scene(F, [{ bg: BG('ground'), k: '12:20 p.m.<small>The scoreboard</small>', t: 'The scoreboard says 3-F is third. Somebody from 3-B has already started chanting. The relay is at two.' /* NEW */ }], () => done());
        });
      });
    }, 2800);
  }

  /* ══ NEW (Dec 28) · the stretches between ══ */
  const NEAR = { // on the blanket, the one she's with (trips.js `love`): a lean at most
    haechan: 'Haechan lies back on the grass with his cap over his face and his head an inch from her knee. Then it isn’t an inch.',
    jungwon: 'Jungwon stays longer than a visit. He sits very upright on the edge of 3-F’s blanket, and his little finger rests against hers on the grass as if by clerical error.',
    minji: 'Minji sits behind her and retwists her headband without asking, and leaves her chin on Solar’s shoulder when it’s done.',
    jihoon: 'Jihoon eats 3-F’s food with 3-D’s headband on, leaning back on his hands so that one of them is behind her, not quite touching.',
    akihiko: 'Akihiko hands her the first rice ball before anyone else gets one, and then looks at the track very hard.' };
  function lunch(T, done) {
    const lv = T.love();
    setBg(T, BG('tent'), 'brightness(.95)');
    T.say([
      { k: '12:30 p.m.<small>Lunch on the grass</small>', sfx: 'cloth', t: 'Lunch is blankets on the grass behind the tents, shoes off, lunch boxes open. The dust from the track hangs gold in the air and gets into everything.' },
      { who: 'akihiko', m: 'happy', t: 'We brought a cooler. Rice balls, barley tea, and protein bars. Nobody’s touched the protein bars. Why has nobody touched the protein bars?' },
      { who: 'mitsuru', m: 'neutral', t: 'I had not attended one of these as a spectator. It is a great deal more restful. I recommend graduating.' },
      { who: 'ken', m: 'neutral', t: 'I timed the morning heats. 3-F loses about half a second on every handoff. I wrote it down, if that’s useful.' },
      { who: 'junpei', m: 'surprised', need: 'ken', t: 'Half a second?! That’s— okay. That’s fair. That’s me. I’m the half a second.' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru goes from blanket to blanket and is given one bite at every single one. He’s kept careful track of which he hasn’t visited.)' },
      { who: 'yukari', m: 'neutral', t: 'If we lose to 3-B I’ll never hear the end of it. Their cheer has choreography. It has a key change.' },
      { who: 'yunjin', m: 'happy', t: 'It has two. I wrote it. I know this is enemy ground, I’m only here for the rice balls.' },
      { who: 'jungwon', m: 'neutral', t: 'As council president, I’m neutral. As a member of 3-C, I’d like it known that we’re second.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'He crossed a whole field to tell you that. That’s not neutral, council. That’s a visit.' },
      { who: 'jihoon', m: 'smirk', t: '3-D is last. We’ve made our peace. We’re treating it as a picnic that keeps getting interrupted.' },
      { who: 'hanni', m: 'happy', t: 'Everybody drink water! I’m the water captain! I made it up, but it’s real now!' },
      { who: 'hyein', m: 'neutral', t: 'My mom packed me enough for four people. …It was for four people. She said to share. I’ve thought about it, and no.' },
      { who: 'fuuka', m: 'happy', t: 'If we win the relay and get two slips in the borrowing race, we pass 3-C. I’ve done it three ways. It works all three.' },
      { who: 'aigis', m: 'neutral', t: 'I have been asked not to run at full speed. I will run at a speed that is polite.' },
      { who: 'minji', m: 'neutral', t: 'You’re anchor. Don’t look back for me. Hold your hand out and trust it. I’ll put it there.' },
      lv && NEAR[lv] ? { stand: null, t: NEAR[lv] } : null,
      { stand: null, t: 'The PA whines, coughs, and calls the class relay teams to the start. All over the field, people in headbands stand up and brush off the grass.' }
    ], () => done());
  }
  function breather(T, done) {
    const first = (T.st.picks.relay || 2) === 1;
    setBg(T, BG('tent'), 'brightness(.9)');
    T.say([
      { k: '2:40 p.m.<small>The class tent</small>', sfx: 'set-down', t: first ? 'The tent is bedlam for ten minutes and then, all at once, everyone has to sit down. Somebody hands Solar a water bottle. She drinks it without stopping.' : 'Back in the tent everyone is very loud about how close it was. Somebody hands Solar a water bottle. She drinks it without stopping.' },
      { who: 'junpei', m: 'happy', t: first ? 'ANCHOR! That’s our anchor! I taught her everything she knows! I taught her nothing! It doesn’t matter!' : 'We were robbed. I don’t know by who. By physics. We were robbed by physics.' },
      { who: 'yukari', m: 'happy', t: 'Okay, borrowing race next. You’re up for us. They put slips in a box, you draw one, you grab whoever it says, you run.' },
      { who: 'hanni', m: 'happy', t: 'Nobody knows what’s on them! Last year somebody drew “a teacher’s spare glasses”!' },
      { who: 'fuuka', m: 'neutral', t: 'The third-years’ slips are written by the second-years. So they’ll be… personal. I’m sorry in advance.' },
      { who: 'haechan', m: 'smirk', t: 'If you draw “someone good-looking,” I’m third row, on the left. I’ll stand up, so you’re not wandering around.' },
      { who: 'jihoon', m: 'smirk', need: 'haechan', t: 'She’d have to run past me to get to you.' },
      { who: 'haechan', m: 'smirk', need: 'jihoon', t: 'Past you. Yes. You’ve understood it perfectly.' },
      { who: 'mitsuru', m: 'neutral', t: 'In my year the slips were approved by the council in advance. I am told standards have relaxed.' },
      { who: 'jungwon', m: 'flustered', need: 'mitsuru', t: 'I delegated that. I see now that I shouldn’t have delegated that.' },
      { stand: null, sfx: 'steps-grass', t: '(Solar reties her laces twice.) Out by the stands a second-year is shaking a cardboard box, and grinning in a way I don’t care for.' }
    ], () => done());
  }
  function tug(T, done) {
    const fallL = [{ sfx: 'fall', t: 'For one long second nobody moves at all, forty people leaning, the rope humming like a wire. Then 3-B’s front man sneezes, and it all goes at once.' },
      { t: 'Both classes end up in one heap on the grass, laughing too hard to get off each other. The teachers call it a draw, mostly so everyone will stand up.' }];
    setBg(T, BG('ground'), 'brightness(.9)');
    T.say([
      { k: '4 p.m.<small>The last event</small>', sfx: 'steps-grass', t: 'The last event of the day is the tug-of-war, a whole class on each end of a rope as thick as a wrist. 3-F draws 3-B. The sun is low enough now that everyone throws a shadow three times their size.' },
      { who: 'junpei', m: 'happy', t: 'Dig in! Heels! It’s all heels! I read that somewhere! Probably!' },
      { who: 'aigis', m: 'neutral', t: 'I have been asked to hold the rope “normally.” Please tell me if I stop doing so.' },
      { who: 'yunjin', m: 'happy', stand: null, t: '(From the other end.) No hard feelings, wifey! I’m going to pull you into the next ward!' },
      { who: 'akihiko', m: 'competitive', stand: null, t: '(From the stands.) LOW! Get LOW! Lean back and let your weight do it!' },
      { stand: null, t: 'Where does Solar take the rope?', pick: [
        { t: '(Up front, facing them.)', go: [{ t: 'She takes the front, close enough to see every face on 3-B’s end. The whistle goes.' }].concat(fallL) },
        { t: '(At the back, the anchor.)', go: [{ t: 'She wraps the tail of the rope once around her waist, the way the anchor’s supposed to. The whistle goes.' }].concat(fallL) }] },
      { who: 'hanni', m: 'happy', t: 'I’ve got grass in my teeth! Best day of my LIFE!' },
      { who: 'haechan', m: 'smirk', t: 'You’ve got rope burn. Let me see. …Yeah, you’ll live. Hold my hand anyway. Medical reasons.' },
      { need: 'haechan', dating: 'haechan', keep: true, t: 'She does. He blows across her palm, once, absurdly, and doesn’t give the hand back.' },
      { stand: null, t: 'Then the PA calls every class back to its tent for the scores, and the whole field goes quiet enough to hear the bunting.' }
    ], () => done());
  }

  /* ══ after · the class relay (the demo's, over Kat's track) ══ */
  // 3-F's runners: the friends in 3-F with a sports sheet first, then the dorm's 3-F; Minji runs the leg before Solar's
  // (her CG), and Solar anchors. Four handoffs when enough came.
  const RUNNERS = ['hyein', 'hanni', 'haechan', 'yukari', 'junpei', 'aigis', 'fuuka'];
  function legsOf(T) {
    const mj = T.came('minji'), r = RUNNERS.filter(T.came).slice(0, mj ? 3 : 4);
    if (mj) r.push('minji');
    if (!r.length) r.push('junpei');   // the dorm's always there; a safety net
    r.push('solar');
    const L = []; for (let i = 0; i < r.length - 1; i++) L.push([r[i], r[i + 1]]);
    return L;
  }
  // the other classes in the lanes chart, with the friend in each when they came
  const RIVALS = [['3-B', 'yunjin'], ['3-C', 'jungwon'], ['3-D', 'jihoon']];
  function relay(T, done) {
    setBg(T, BG('start'), 'brightness(.8)');
    T.card(T.F, { k: '2 p.m. · the class relay', t: 'Hand <span>off</span>', p: 'Two presses each handoff: GO when the runner reaches the red mark, GRAB when the hands meet. Click, tap, Space or Enter.' /* NEW (keys named) */ }, () => playRelay(T, done), 2800);
  }
  function playRelay(T, done) {
    const F = T.F, s = T.st, g = T.now(), LEGS = legsOf(T), RLY = T.prop('relay');
    const R = T.dyn(F, 'rl', '<i class="far"></i><i class="trk"></i><i class="zone"></i><i class="mark"></i>');
    const far = R.querySelector('.far'), trk = R.querySelector('.trk'), zone = R.querySelector('.zone'), mk = R.querySelector('.mark');
    // art batch 231: Kat's stands (far layer, a slow parallax) and the track strip (floor), panning with the race
    const FAR = T.layerSrc('track', 'far'), FLOOR = T.layerSrc('track', 'floor'), FH = T.PHONE.matches ? 20 : 26, TOP = 58;
    if (FAR) { R.classList.add('far-art'); far.style.backgroundImage = `url(${FAR.src})`; }
    if (FLOOR) { R.classList.add('floor-art'); trk.style.backgroundImage = `url(${FLOOR.src})`; trk.style.backgroundSize = `auto ${FH}cqh`; }
    [trk, zone, mk].forEach(n => { n.style.top = `${TOP}%`; n.style.height = `${FH}cqh`; });
    const GY = `calc(${TOP}% + ${(FH * 0.74).toFixed(1)}cqh)`, PH = T.PHONE.matches ? 21 : 27;
    zone.style.left = '50%'; zone.style.width = '26%'; mk.style.left = '42%';
    const lanes = T.dyn(F, 'lanes');
    const rivals = [['3-F', 0, 1, 'solar']].concat(RIVALS.map(r => [r[0], 0, 0.96 + Math.random() * 0.1, T.came(r[1]) ? r[1] : null]));
    lanes.innerHTML = rivals.map((r, k) => `<div${k ? '' : ' class="me"'}>${r[3] ? `<b style="background-image:url(${T.face(r[3], 'happy')})"></b>` : '<b></b>'}${r[0]}<span><i></i></span></div>`).join('');
    const badge = T.icon(5);
    const hud = T.dyn(F, 'hud', `<span class="t">${badge ? `<img class="hb" src="${badge}" alt="">` : ''}Class relay<small>Go at the red mark · Grab when the hands meet</small></span><span class="s"><b data-lg>1</b><small>/ ${LEGS.length} handoffs</small></span>`);
    let leg = 0, score = 0, stage = 'wait', a = null, b = null, ax = 0, bx = 0, tg = 0, t = 0, off = 0, over = false, tape = null, grabT = 0, placeAt = 0;
    const legs = [];
    function runner(id) {
      const ac = T.sheet(id, 'run') ? T.actor(R, id, 'run', '-20%', GY, { h: PH, cls: 'rr' }) : null;
      if (ac) return { id, a: ac, el: ac.el };
      const n = T.el('div', 'rn', '<i></i><b></b><em></em>', R); n.querySelector('b').style.backgroundImage = `url(${T.face(id, 'happy')})`; n.style.top = GY;
      return { id, a: null, el: n };
    }
    function pose(r, sh, i) { if (!r || !r.a) return; if (r.a.s.k !== sh && !r.a.use(sh)) { r.a.show(i % r.a.s.e.n); return; } r.a.show(i); }
    function runF(r, fps, k) { if (!r) return; if (r.a) pose(r, 'run', Math.floor(t * fps + k) % 6); else r.el.classList.add('run'); }
    function hold(r, on) { if (r && !r.a) r.el.classList.toggle('has', on); }
    function call(c) { const n = T.el('div', 'call', c, R); setTimeout(() => n.remove(), 700); }
    function dust(x, big) { T.burst(R, 'fx-dust', big ? 3 : 0, big ? 5 : 2, `${x}%`, GY, { h: PH, cls: 'dust' }); }
    function setup() {
      if (!T.alive(g) || over) return;
      R.querySelectorAll('.rn, .act.rr, .prp.rp').forEach(n => n.remove()); tape = null;
      a = runner(LEGS[leg][0]); b = runner(LEGS[leg][1]); hold(a, true); hold(b, false);
      pose(b, 'relay', 1); bx = 52; tg = 0; t = 0;
      hud.querySelector('[data-lg]').textContent = leg + 1;
      // the anchor's leg: the finish tape ahead (relay prop: 3 the tape, 4 snapped)
      if (leg === LEGS.length - 1 && RLY) tape = T.cellEl(R, RLY, 3, '84%', GY, { h: PH * 1.05, cls: 'rp tape', own: true });
      if (leg === 0) {
        // the start: crouched at the line, the starter's flag, then GO
        ax = 14; pose(a, 'relay', 0); stage = 'set';
        const flag = RLY ? T.cellEl(R, RLY, 2, '6%', GY, { h: PH, cls: 'rp', own: true }) : null;
        call('On your marks');
        T.later(1300, () => { if (over) return; call('GO!'); dust(ax); if (flag) flag.el.classList.add('down'); stage = 'come'; });
      } else { ax = -8; stage = 'come'; }
    }
    function press() {
      if (!T.alive(g) || over) return;
      if (stage === 'come') {
        const d = ax - 42; stage = 'go'; dust(bx);
        if (Math.abs(d) < 3) { call('GO!'); score += 2; } else if (d < 0) { call('Too early'); score -= 1; } else { call('Late'); score -= 1; }
      } else if (stage === 'go') {
        const gap = Math.abs(ax - bx);
        if (gap < 4) { call('GRAB!'); score += 2; legs[leg] = 'clean'; }
        else {
          call(gap < 8 ? 'Fumbled' : 'Dropped it!'); score -= gap < 8 ? 1 : 3; legs[leg] = gap < 8 ? 'fumble' : 'drop'; T.fx(F, 'shake');
          if (gap >= 8) { dust((ax + bx) / 2, true); if (RLY) T.cellEl(R, RLY, 1, `${((ax + bx) / 2).toFixed(1)}%`, GY, { h: PH, cls: 'rp', own: true }); }
        }
        pass();
      }
    }
    function pass() { stage = 'pass'; hold(a, false); hold(b, true); grabT = 0.3; }
    R.addEventListener('pointerdown', press);
    T.onKey(e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(); } });
    T.skippable(() => { if (over) return; over = true; rivals.forEach((r, k) => { r[1] = k === 0 ? 50 : [0, 60, 40, 30][k]; }); finish(true); });
    T.loop(dt => {
      if (over || !R.isConnected) return false;
      t += dt; off += dt * 14;
      if (FAR) far.style.backgroundPositionX = `${(-off * 0.3).toFixed(2)}cqh`;
      trk.style.backgroundPositionX = `${(-off).toFixed(2)}cqh`;
      if (stage !== 'done') rivals.forEach((r, k) => { const sp = k ? r[2] : 1 + score * 0.015; r[1] = Math.min(100, r[1] + dt * 4.6 * sp); lanes.children[k].querySelector('i').style.width = `${r[1]}%`; });
      if (stage === 'set') { /* crouched */ }
      else if (stage === 'come') { ax += dt * 30; runF(a, 12, 0); if (ax > 50) { stage = 'go'; call('Late!'); score -= 2; dust(bx); } }
      else if (stage === 'go') {
        tg += dt; ax += dt * 30; bx += dt * (10 + 16 * Math.min(1, tg / 1.4));
        if (Math.abs(ax - bx) < 10) pose(a, 'relay', 3); else runF(a, 12, 0);
        runF(b, 6 + 6 * Math.min(1, tg / 1.4), 3);
        if (bx > 76) { call('Out of the zone!'); score -= 2; legs[leg] = 'late'; pass(); }
      } else if (stage === 'pass') {
        grabT -= dt; ax += dt * 12; bx += dt * 40;
        runF(a, 6, 0); if (grabT > 0) pose(b, 'relay', 2); else runF(b, 13, 3);
        if (leg === LEGS.length - 1) {
          // Solar over the line: the tape snaps, arms up, then hands on knees
          if (bx >= 84) { stage = 'done'; placeAt = 1 + rivals.slice(1).filter(r => r[1] > rivals[0][1]).length; if (tape) tape.set(4); pose(b, 'relay', 4); T.fx(F, 'flash'); T.later(900, () => pose(b, 'relay', 5)); T.later(1800, () => finish(false)); }
        } else if (bx > 112) { leg++; stage = 'wait'; T.later(200, setup); }
      } else if (stage === 'done') { if (bx < 92) { bx += dt * 9; } }
      if (a) a.el.style.left = `${ax}%`; if (b) b.el.style.left = `${bx}%`;
    });
    function finish(skipped) {
      if (stage === 'over') return; stage = 'over'; over = true; T.skippable(null);
      // the place is taken the moment Solar crosses (the bars stop there); a skip compares the bars as they stand
      const place = placeAt || 1 + rivals.slice(1).filter(r => r[1] > rivals[0][1]).length, ahead = place - 1;
      s.picks.relay = place; T.save();
      const giver = LEGS[LEGS.length - 1][0], clean = legs[LEGS.length - 1] === 'clean';
      if (clean && !skipped) T.bond(giver, 1);
      const L = [];
      if (giver === 'minji' && clean && !skipped) L.push(cgIf(T, 'relay'), { t: 'Minji doesn’t look back. She puts the baton exactly where Solar’s hand is going to be, and says one word: “Go.”' /* NEW */ }, () => T.cg(null));
      L.push({ t: skipped ? 'Solar runs it without thinking about the marks at all. 3-F comes in second, which is about right.' /* NEW */
        : `3-F crosses the line ${ORD[ahead]}. ${ahead === 0 ? 'The class tent explodes.' : (T.came('junpei') ? 'The class tent cheers anyway, because Junpei fell over the rope trying to high-five everyone, and that was worth it.' /* NEW (Junpei moved off the track) */ : 'The class tent cheers anyway. Loudly. Mostly at the other classes.' /* NEW */)}` });
      if (T.came('haechan')) L.push({ stand: { id: 'haechan', m: ahead === 0 ? 'happy' : 'smirk' }, who: 'haechan', m: ahead === 0 ? 'happy' : 'smirk',
        t: ahead === 0 ? 'Clean hands. I felt that one. That was yours.' : ahead === 1 ? 'Second. Which is first, if you squint, and I’m squinting.' /* NEW */ : 'Third best relay team in the world. Statistically. Of this school.' }, { stand: null });
      T.scene(F, L, () => { hud.remove(); lanes.remove(); if (R.isConnected) R.remove();
        done({ won: place === 1, grade: skipped ? 'C' : place === 1 ? 'A' : place === 2 ? 'B' : 'C', place }); });
    }
    T.later(400, setup);
  }

  /* ══ after · the borrowing race ══ */
  const CROWD = ['haechan', 'jungwon', 'akihiko', 'mitsuru', 'koromaru', 'jihoon', 'hanni', 'fuuka', 'aigis', 'yunjin', 'ken', 'junpei', 'minji', 'hyein', 'yukari'];
  const SLIPS = [
    { t: 'Someone wearing headphones', ok: ['haechan'], say: 'He takes them off his neck and puts them on her for the run, which is not how the slip works, and the judge allows it.' },
    { t: 'A member of the student council', ok: ['jungwon'], say: 'Jungwon is from 3-C. He runs with her anyway, “in the interest of fairness,” and they both pretend that’s the reason.' },
    { t: 'Someone older than you', ok: ['akihiko', 'mitsuru', 'haechan'], say: 'They run to the line together and the judge checks, and somebody in the tent yells “HOW much older?”' },
    { t: 'Something with four legs', ok: ['koromaru'], say: 'Koromaru runs the whole way at her heel and is the most popular finisher of the day.' },
    { t: 'Someone you’d want with you in the dark', ok: '*', dark: 1, say: '' },
    { t: 'Someone who can sing', ok: ['yunjin', 'hanni'], say: 'Halfway down the track she starts singing to prove it. The judge applauds.' }
  ];
  const LIKE = { t: 'The person you like', ok: '*', like: 1 };   // NEW (Kat's question 1, the lead's answer: yes)
  const DARK = { haechan: 'He doesn’t make a joke. He just takes her hand and runs.', jungwon: 'He goes red to the ears in front of the whole school and runs anyway.', akihiko: '“Obviously,” he says, and they win by ten meters.', // Dec 13 2026 (Kat's answers) (American spelling)
    mitsuru: 'Mitsuru looks surprised, then pleased, and runs in perfect form.', koromaru: 'Koromaru agrees completely.', jihoon: 'He laughs once, surprised, and runs with her like it’s a getaway.',
    hanni: 'Hanni screams “YES” and nearly pulls her arm off.', fuuka: 'Fuuka goes pink and runs, holding on with both hands.', aigis: '“I will be,” Aigis says, and means it.',
    yunjin: 'Yunjin blows the crowd a kiss on the way down.', ken: 'Ken stands up very straight, honored, and runs his best race ever.', junpei: 'Junpei is so moved he cries a little. Then trips.', // Dec 13 2026 (Kat's answers) (American spelling)
    minji: 'Minji just nods, like she already knew, and takes her hand.' /* NEW */, hyein: 'Hyein jumps the barrier instead of going round it.' /* NEW */, yukari: 'Yukari sighs, “Fine,” and runs it smiling.' /* NEW */ };
  // "the person you like" (every line NEW): the whole school watching; a friend reads it as friendship, a romance doesn't
  const LIKED = {
    haechan: 'He reads the slip over her shoulder, says “Finally,” loud enough for the stands, and runs it holding her hand up like a trophy.',
    jungwon: 'Jungwon looks at the slip, then at his whole class watching, then takes her hand anyway. 3-C boos him all the way to the line. He’s smiling the whole time.',
    minji: 'Minji doesn’t ask what the slip says. She doesn’t need to. They run it hand in hand, and Minji doesn’t let go at the line.',
    jihoon: 'Jihoon reads it, laughs, and says, “In front of everyone? Bold.” Then he runs like it’s a getaway again.',
    hanni: 'Hanni reads it and shrieks and drags Solar the whole way, and tells the judge “ME, it’s ME,” before he’s even looked.',
    hyein: 'Hyein reads it, goes very serious, and says, “I accept.” They win by a meter.', yunjin: 'Yunjin reads it and bows to the stands before she runs.', // Dec 13 2026 (Kat's answers) (American spelling)
    yukari: 'Yukari reads it and says, “Obviously,” and they run it laughing.', junpei: 'Junpei reads it, gasps, and tells everyone in the tent before they’ve even crossed the line.',
    fuuka: 'Fuuka reads it, goes red, and runs it holding the slip to her chest.', aigis: 'Aigis reads it twice. “I like you also,” she says, very clearly, to the whole stand.',
    akihiko: 'Akihiko reads it, shrugs, and runs it like it’s a hundred-meter final.', mitsuru: 'Mitsuru reads it, smiles slightly, and runs in perfect form with Solar’s hand in hers.', // Dec 13 2026 (Kat's answers) (American spelling)
    ken: 'Ken reads it and stands up so straight his headband slips.', koromaru: 'Koromaru doesn’t read it. He knows. He runs.' };
  const LIKE_CG = { haechan: 'slip-haechan', jungwon: 'slip-jungwon', minji: 'slip-minji', jihoon: 'slip-jihoon', hanni: 'slip-friends' };
  const LIKE_CLOSE = { /* NEW: when dating them (one closer line, never past holding hands) */
    haechan: 'At the line he doesn’t let go of her hand. The judge has to ask twice.', jungwon: 'At the line he squeezes her hand once, quick, before 3-C can see.',
    minji: 'At the line Minji leans her forehead on Solar’s shoulder for one second, then straightens up like nothing happened.', jihoon: 'At the line he swings their joined hands up, and the stands cheer like it was the final.' };
  function borrow(T, done) {
    setBg(T, BG('stands'), 'brightness(.5)');
    T.card(T.F, { k: '3:40 p.m. · three slips', t: 'Who do you <span>borrow</span>?', p: 'Draw a slip, read it, click the right person in the stands before the time runs out.' }, () => playBR(T, done), 2400);
  }
  function playBR(T, done) {
    const F = T.F, s = T.st, g = T.now(), B = T.dyn(F, 'br'), SL = T.prop('slips');
    const crowd = CROWD.filter(T.came).slice(0, 12);
    const fits = x => x.ok === '*' || x.ok.some(w => crowd.includes(w));
    const deck = SLIPS.filter(fits).sort(() => Math.random() - 0.5).slice(0, 2);
    deck.push(LIKE);
    if (T.eer) deck.push({ t: 'Someone who isn’t here', ok: ['__'], red: 1 });
    let k = 0, ok = 0, ended = false;
    const sayL = [];
    const hud = T.dyn(F, 'hud', `<span class="t">Borrowing race<small>Read the slip · find them</small></span><span class="s"><b data-bo>0</b><small>/ ${deck.length}</small></span>`);
    // the draw box (slips prop 6), up by the slip
    const box = SL && !T.PHONE.matches ? T.cellEl(T.dyn(F, 'brbox'), SL, 5, '14%', '30%', { h: 22, own: true }) : null;
    T.skippable(() => { k = deck.length; end(true); });
    function slip() {
      if (!T.alive(g) || ended) return;
      B.innerHTML = ''; if (k >= deck.length) { end(false); return; }
      const sx = deck[k], who = crowd.slice();
      if (sx.red) { F.classList.add('eer'); who.splice(Math.floor(Math.random() * (who.length + 1)), 0, '__'); }
      T.el('div', `slip${sx.red ? ' red' : ''}`, `<small>Slip ${k + 1}</small>${sx.t}`, B);
      // the red-pencil slip itself (slips prop 5), beside the written one
      if (sx.red && SL) T.cellEl(B, SL, 4, '80%', '30%', { h: 22, own: true, cls: 'rslip' });
      const timer = T.el('div', 'timer', '<i></i>', B), bar = timer.firstChild;
      const st = T.el('div', 'stands', who.map(w => `<button type="button" class="st${w === '__' ? ' dark' : ''}" data-w="${w}"><i${w === '__' ? '' : ` style="background-image:url(${T.face(w, 'happy')})"`}></i>${w === '__' ? '·' : T.name(w)}</button>`).join(''), B);
      const t0 = performance.now(), DUR = sx.red ? 9000 : sx.like ? 9000 : 6000;
      let fin = false;
      T.loop(() => {
        if (fin || ended || !B.isConnected) return false;
        const u = (performance.now() - t0) / (T.RM.matches ? DUR * 1.5 : DUR); bar.style.width = `${Math.max(0, 100 - u * 100)}%`;
        if (u >= 1) {
          fin = true; T.toast(F, 'Time!');
          if (SL) T.cellEl(B, SL, 2, '50%', '34%', { h: 18, own: true, cls: 'crumple' });
          if (sx.like) sayL.push({ t: 'Solar stands in front of the stands with the slip in her hand until the whistle goes. Nobody asks. Everybody wonders.' /* NEW */ });
          k++; T.later(1000, slip); return false;
        }
      });
      st.addEventListener('click', e => {
        const b2 = e.target.closest('[data-w]'); if (!b2 || fin || ended || !T.alive(g)) return; e.stopPropagation();
        const w = b2.dataset.w;
        if (sx.red && w !== '__') { b2.classList.add('no'); T.toast(F, 'The judge shakes her head', true); return; }
        const right = sx.ok === '*' || sx.ok.indexOf(w) >= 0;
        if (!right) { b2.classList.add('no'); T.fx(F, 'shake'); T.toast(F, 'Doesn’t fit the slip', true); return; }
        fin = true; b2.classList.add('ok'); ok++; hud.querySelector('[data-bo]').textContent = ok;
        if (SL) T.cellEl(B, SL, 3, '68%', '30%', { h: 20, own: true, cls: 'okslip' }); else T.el('span', 'stamp', 'OK', B);
        if (sx.red) { T.fx(F, 'redflash'); }
        else if (sx.like) {
          s.picks.like = w; T.bond(w, 1); if (T.dating(w)) T.bond(w, 1); T.save();
          const L = [{ stand: { id: w, m: 'happy' } }, LIKE_CG[w] ? cgIf(T, LIKE_CG[w]) : () => {}, { t: LIKED[w] || DARK[w] || 'They run it together, and the stands go wild.' }];
          if (T.dating(w) && LIKE_CLOSE[w]) L.push({ t: LIKE_CLOSE[w] });
          L.push(() => T.cg(null), { stand: null });
          // Haechan, when it isn't him: witty, never hurt
          if (w !== 'haechan' && T.came('haechan')) L.push({ stand: { id: 'haechan', m: 'smirk' }, who: 'haechan', m: 'smirk', t: 'Bold. In front of the whole school. I’d have picked me, but it’s your slip.' /* NEW */ }, { stand: null });
          sayL.push(...L);
        } else {
          const L = [{ stand: { id: w, m: 'happy' } }];
          if (w === 'hanni') L.push(cgIf(T, 'slip-friends'));
          L.push({ t: sx.dark ? DARK[w] : sx.say }, () => T.cg(null), { stand: null });
          sayL.push(...L);
        }
        k++; T.later(1100, slip);
      });
    }
    function end(skipped) {
      if (ended) return; ended = true;
      T.skippable(null); B.innerHTML = ''; if (box) box.el.parentNode.remove();
      s.picks.slips = ok; T.save();
      let L = skipped ? [{ t: 'Solar reads her slips, laughs, and runs them all with Hanni, who fits none of them and all of them.' /* NEW */ }] : sayL.slice();
      L.push({ stand: null, t: `${ok} of ${deck.length} slips. 3-F gets the points either way, because the judge likes Hanni.` });
      if (T.eer && !skipped) L = L.concat([() => F.classList.add('eer'), cgIf(T, 'nobody'),
        { sfx: 'glitch', t: 'The last slip was in red pencil. Solar ran to the line holding a hand that wasn’t there, and it felt like a hand. Cold, and very small.', red: true },
        () => T.cg(null),
        { sfx: 'tap', t: 'The judge stamped it OK without looking up. When Fuuka checks the slips afterwards for the scoreboard, there are only three.' }, () => F.classList.remove('eer')]);
      T.scene(F, L, () => { hud.remove(); if (B.isConnected) B.remove(); done({ won: ok >= 2, grade: skipped ? 'C' : ok >= deck.length ? 'A' : ok >= 2 ? 'B' : 'C', ok }); });
    }
    slip();
  }

  /* ══ evening · the closing and the walk home ══ */
  const HOME = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'My legs are gone. I’m going to need you to carry me.' }, { who: 'solar', m: 'happy', t: 'No.' }, { who: 'haechan', m: 'smirk', t: 'Worth a try.' },
      { sfx: 'bag', t: 'He carries her bag instead, and his headband, and hers, and walks very slowly on purpose so the walk lasts.' }],
    jungwon: [{ who: 'jungwon', m: 'flustered', t: 'For the record, 3-C was robbed. For the record, I’m glad it was you.' }, { t: 'He walks her to the corner and then past it and then all the way.' }],
    minji: [{ who: 'minji', m: 'happy', t: 'You ran the last leg like you meant it.' /* NEW (was "the third leg": Solar anchors) */ }, { t: 'From Minji, that’s a medal. Solar wears it all the way home.' }],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I’m not supposed to walk home with the enemy.' }, { t: 'He does anyway, and buys them both ice lollies with the change from his class’s snack fund, which is technically theft.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'Best day. Best day. I want a sports day every week. I want one tomorrow.' }, { t: 'She falls asleep on the train before the second stop, still holding her pom-pom.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Final tier list. Bread race: S. Relay: S. Borrowing race: chaos, also S.' } /* NEW */, { t: 'She falls asleep on the Port Island train halfway through the list, on Solar’s other shoulder.' } /* NEW */],
    yunjin: [{ who: 'yunjin', m: 'happy', t: '3-B wants our cheer for next year. I told them it costs one dinner per person.' } /* NEW */, { t: 'On the train she plays the chant back on her phone, very quietly, until the whole carriage is nodding along.' } /* NEW */]
  };
  const HOME_CG = { haechan: 'home-haechan', jungwon: 'home-jungwon', minji: 'home-minji', jihoon: 'home-jihoon', hanni: 'home-friends', hyein: 'home-friends', yunjin: 'home-friends' };
  const HOME_CLOSE = { /* NEW: when dating them (one closer line, never past holding hands or a lean) */
    haechan: 'At the corner by the dorm he stops, hands her bag back, and doesn’t let go of the strap right away.',
    jungwon: 'Somewhere past the corner his hand finds hers, and neither of them mentions 3-C again.',
    minji: 'Minji hooks her little finger round Solar’s and keeps it there all the way to Iwatodai.',
    jihoon: 'He leans his shoulder into hers at the crossing and stays leaning after the light changes.' };
  function closing(T, done) {
    const F = T.F, s = T.st, place = s.picks.relay || 2, slips = s.picks.slips || 0;
    const first = place === 1 && slips >= 2, GR = T.prop('gear'), RLY = T.prop('relay');
    setBg(T, BG('ground'), 'brightness(.8)');
    let dress = null;
    const prop = (P, i, x, h) => () => { if (dress) dress.remove(); dress = null; if (!P) return; dress = T.dyn(F, 'sdress'); T.cellEl(dress, P, i, x, GND(T), { h, own: true }); };
    const L = [{ k: '10/11 · 4:30 p.m.<small>The closing</small>',
      t: first ? 'Final scores: 3-F first, and the class tent chants it until the teachers make them stop.'
        : `Final scores: 3-F ${ORD[Math.min(3, place - 1 + (slips >= 2 ? 0 : 1))]}, and ${T.came('junpei') ? 'Junpei demands' : 'the whole tent demands'} a recount.` }];
    if (first) L.push(prop(RLY, 5, '50%', 30), { sfx: 'metal', t: 'The trophy is tiny and dented and goes straight on 3-F’s tent pole. Somebody ties a headband round its neck.' /* NEW */ });
    // the class photo (CG11 not made: the banner and a flash stand in; cgIf shows the CG once it's cut)
    L.push(prop(GR, 3, '50%', 34), { sfx: 'click', t: 'Everyone crowds in front of the tent for the class photo, under the banner with the red sun and the black bird.' /* NEW */ },
      () => T.fx(F, 'flash'), cgIf(T, 'class'), { t: T.came('haechan') && T.came('junpei') ? 'Half of 3-F blinks. Haechan is doing something with his hand behind Junpei’s head. Fuuka says it’s the best one yet.' /* NEW */ : 'Half of 3-F blinks. Somebody’s doing bunny ears. It’s the best one yet.' /* NEW */ },
      () => { T.cg(null); if (dress) dress.remove(); dress = null; });
    if (T.eer) L.push(
      { sfx: 'steps-grass', bg: BG('dusk'), k: '10/11 · dusk', t: 'At the gate Solar realizes she left her headband in the tent. She goes back alone. The field is empty and red.' }, // Dec 13 2026 (Kat's answers) (American spelling)
      () => F.classList.add('eer'),
      { sfx: 'glitch', bg: BG('lane7'), t: 'The PA crackles on. A girl’s voice, cheerful, a little slow: “Final call for the relay. Runner for 3-F to lane seven, please. Lane seven.”', red: true },
      prop(RLY, 0, '58%', 26),
      { t: '(Solar looks at the track.) Six lanes. The lines are freshly chalked. In the seventh, the one that isn’t there, on the grass beside the outside lane, a red baton is lying on the ground. Waiting to be picked up.' },
      { sfx: 'steps-grass', t: 'She doesn’t pick it up. She walks back to the gate without running, which is the hardest thing she’s done all day.' /* NEW */ },
      () => { F.classList.remove('eer'); if (dress) dress.remove(); dress = null; });
    const list = Object.keys(HOME).filter(T.came);
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.home = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
      go: [{ stand: { id: w, m: 'happy' } }].concat(HOME[w], [{ stand: null }, cgIf(T, HOME_CG[w])], T.dating(w) && HOME_CLOSE[w] ? [{ t: HOME_CLOSE[w] }] : [],
        [{ t: w in { hanni: 1, hyein: 1, yunjin: 1 } ? 'The train rocks them all the way to Iwatodai. Nobody wakes anybody.' /* NEW */ : 'The sky goes from red to dark the whole way back to Iwatodai.' /* NEW */ }, () => T.cg(null)]) }));
    L.push(pick.length ? { bg: BG('dusk'), k: '10/11 · 5:20 p.m.', stand: null, t: 'The field empties. The tents come down. Who does Solar go home with?', pick }
      : { bg: BG('dusk'), k: '10/11 · 5:20 p.m.', stand: null, t: 'The field empties. Solar walks home on her own, headband in her pocket, legs aching in the good way.' /* NEW */ });
    if (T.eer) L.push({ t: 'In the morning the groundskeeper finds nothing on the grass by the outside lane. The PA, he says, has been broken since September.' });
    T.scene(F, L, () => { T.card(F, { k: 'Event complete', t: 'Good <span>game</span>', p: 'Sunburnt, hoarse, a headband in her pocket.' /* NEW */ }, () => done(), 3000); });
  }

  D.sports = {
    id: 'sports', title: 'Sports festival', place: 'Gekkoukan High · the sports ground', music: 'trip', bg: BG('ground'),
    cal: { from: '10/11', to: '10/11', place: 'Sports festival', slots: ['early', 'after', 'evening', 'late'], note: 'Gekkoukan’s sports festival on Sports Day: class against class.' /* NEW */ },
    cast: CAST,
    days: { '10/11': { early: ['morning', 'lunch'], after: ['relay', 'breather', 'borrow'], evening: ['tug', 'closing'] } },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click); relay and borrow open on their own cards
      lunch: { k: '12:30 p.m.', t: 'Lunch on the <span>grass</span>' },
      breather: { k: '2:40 p.m.', t: 'The class <span>tent</span>' },
      tug: { k: '4 p.m.', t: 'The last <span>event</span>' },
      closing: { k: '4:30 p.m.', t: 'The <span>scores</span>' }
    },
    parts: { morning, lunch, relay, breather, borrow, tug, closing }
  };
})();
