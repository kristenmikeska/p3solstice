/* Persona 3: Equinox · the hot-spring inn (demo 104, mockups/equinox-ideas/trip-onsen.html, ported Dec 2 2026; the engine is
   equinox/trips.js, whose header documents the data shape). Dates (lead, Dec 2): Tue 1/4 to Thu 1/6 in the winter break: they
   leave after the 1/4 early-morning story scene (it plays first and takes that slot; the trip starts in the next one) and are
   home before the 1/7 Nanakusa custom. Who comes: the dorm and the friends Solar has met, each if around. Declinable: the
   invitation has "(Stay home this time.)", which gives the three days back.
   The day:   1/4  early    depart (title card, the invitation; after the story scene: the next slot)
                   after    plan1 (Day 1 afternoon) · evening night1 + pong (the inn at night, table tennis)
                   late     slippers (midnight, the rack; the rare wet footprints)
              1/5  early    plan2 (Day 2 morning) · evening lanterns (the snow huts) · late sleep2
              1/6  early    checkout (the guest book; the rare line above hers), then the bus down
   Ported as the demo plays, with: the dates (the card, the guest book: her own name dated 1/5/2010, a year ago to the night;
   check-out 1/6/2011), "snowed in" for the long weekend, the party size counted from who came, pick lists filtered by who
   came, the walk-in on the planner (Kat's inn walk sheets), ♪ (planner picks +1, a table-tennis win +1 to the one she beat,
   the snow-hut pick +2 and +1 more when dating them). The yukata as an earned Wardrobe outfit is for the wardrobe revamp
   (Kat, Dec 2): not built here. The guest book is one rare beat only (Kat, Dec 2).
   Art in use: every inn background (bath-corridor, genkan-red for the rare, the lantern path, the hut, the front desk…), the walk
   sheets, CGs hut-haechan, hut-jungwon and (art batch 223b, Dec 4) hut-minji, hut-jihoon, coffeemilk, slippers, soaked and
   guestbook; the title card and the planner badges; the paddles and ball (pong: her red paddle, the opponent's black one on
   their face, the ball squashed on a smash), everyone's slippers in the rack (slippers cells in OWN's order; MORE people keep
   the drawn pair) and Solar's soaked pair on the rare night (innkit cell 6), the wet prints (fx-wetprints cells 1-2 per step),
   snow lanterns lit along the lantern path (fx-snowlantern, flickering cells 3-4), the guest-book page behind the names (ui-
   guestbook). Jihoon is a snow-hut pick now (Dec 4, NEW lines). Art batch 225a (Dec 4): hut-friends, for Hanni (Kat's picture
   is Hanni, Solar and Hyein, so Akihiko's hut keeps his standing portrait). Art batch 227 (Dec 5): pingpong, the CG after the
   match (the drawn table stays for the game itself). Nothing is a placeholder now.
   The pong / inn sheets aren't used yet (the demo has no slot for them: the table is seen from Solar's end, the opponent a
   face across it). Art batch 239 (Dec 11; EQUINOX-ART-TODO 73C, Kat's trip group): S.E.E.S.'s inn sheets (walk for Mitsuru,
   Akihiko, Junpei, Shinjiro, Yukari: the planner's walk-ins; inn for all five; pong for Mitsuru, Akihiko, Junpei) are cut and
   indexed, the inn / pong ones unused like the mains'. New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`). New stretches (all NEW, each line only if its speaker came; trips.js `beat`):
     1/4  early    depart + checkin (the genkan, the two rooms, the wall between them)
          after    plan1 + tea (four o'clock, the plum room)
          evening  night1 + bath (the outdoor bath, the fence) + dinner (the trays) + pong
          late     futons (eleven: the night talk before the rack goes over) + slippers
     1/5  early    breakfast (snowed in) + plan2
          after    snowfight (the garden: whose wall, one pick, no ♪)
          evening  down2 (the path to the river) + lanterns
          late     sleep2 (the corridor and the vending machine first: the one she's with, trips.js `love`, the hut pick
                   first; it cuts away at the door)
     1/6  early    dawn (the first bath, packing) + checkout (the bus, before the card)
   Kept out on purpose: anything that tips the two rare beats (the wet prints, the guest book) or counts heads. Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};

  function snow(T) {
    const s = T.dyn(T.F, 'snow'); if (T.RM.matches) return;
    let h = ''; for (let i = 0; i < 46; i++) h += `<i style="left:${Math.random() * 100}%;animation-duration:${(4 + Math.random() * 5).toFixed(1)}s;animation-delay:-${(Math.random() * 8).toFixed(1)}s;opacity:${(0.3 + Math.random() * 0.6).toFixed(2)}"></i>`;
    s.innerHTML = h;
  }
  const PLAN = { title: 'The inn · <span>day plan</span>', sub: '1/4 – 1/6 · snowed in', slots: [
    { k: 'Day 1 · Afternoon', q: 'Snow on everything. Where first?', places: [
      { n: 'The old street', s: 'steam from the gutters, sweets', bg: 'eqx-trip-onsen-street', walk: { h: 58, y: 3, x: 46, gap: 10 }, ic: 0, who: ['haechan', 'hyein', 'junpei', 'ken', 'shinjiro'], lines: {
        haechan: 'He buys onsen eggs from a stall and eats his in one bite to prove something. It’s very hot. He does not admit this.',
        hyein: 'Hyein buys a hand-warmer in every color and hands them out like medals.', // Dec 13 2026 (Kat's answers) (American spelling)
        junpei: 'Junpei throws a snowball at Akihiko. It goes badly for Junpei for the rest of the street.',
        ken: 'Ken carries everyone’s bags and won’t be talked out of it.',
        shinjiro: 'Shinjiro buys one of every pickle at a stall “to see how they do it” and frowns at each one like it owes him a recipe. He saves her the best.' /* Kat, Dec 11: Shinjiro picks on his trips */, _: '' } },
      { n: 'The foot bath', s: 'in the open, under the snow', bg: 'eqx-trip-onsen-footbath', walk: { h: 54, y: 6, x: 30, gap: 12 }, ic: 1, who: ['minji', 'jungwon', 'fuuka'], m: 'happy', lines: {
        minji: 'Minji puts her feet in and makes a sound Solar has never heard her make before.',
        jungwon: 'Jungwon’s ears go red from the cold or from something else. He says it’s the cold.',
        fuuka: 'Fuuka’s glasses steam up and she leaves them that way, smiling at nothing.', _: '' } },
      { n: 'Snow garden', s: 'the inn’s garden, untouched', bg: 'eqx-trip-onsen-garden', walk: { h: 52, y: 7, x: 36, gap: 12 }, ic: 2, who: ['hanni', 'aigis', 'koromaru'], lines: {
        hanni: 'Hanni makes a snow angel, then a snow Solar, then a snow everyone, labeled with sticks.', // Dec 13 2026 (Kat's answers) (American spelling)
        aigis: 'Aigis stands in the falling snow until she is a little white. “It is very quiet,” she says. “I like it.”',
        koromaru: 'Koromaru discovers snow can be bitten. He bites all of it.', _: '' } }] },
    { k: 'Day 2 · Morning', q: 'Breakfast, then the morning.', places: [
      { n: 'The gorge walk', s: 'a frozen waterfall', bg: 'eqx-trip-onsen-gorge', walk: { h: 52, y: 5, x: 60, gap: 10, from: 'right' }, ic: 3, who: ['akihiko', 'haechan', 'yunjin'], lines: {
        akihiko: 'Akihiko jogs the whole gorge and back. Twice. He brings her a hot can from the top.',
        haechan: 'At the frozen waterfall he takes her photo, and then hands her the camera and stands very still for his.',
        yunjin: 'Yunjin sings at the frozen waterfall to hear it echo. It echoes. She sings louder.', _: '' } },
      { n: 'Game room', s: 'old cabinets, a claw machine', bg: 'eqx-trip-onsen-gameroom', walk: { h: 56, y: 5, x: 36, gap: 12 }, ic: 4, who: ['junpei', 'jihoon', 'hanni'], m: 'happy', lines: {
        junpei: 'Junpei finds a fighting game from 1994 and beats her eleven times. Then she wins once, and he talks about it all day.',
        jihoon: 'Jihoon wins her a stuffed snow monkey from the claw machine on the first try and acts like that’s normal.',
        hanni: 'Hanni and Solar get the high score on the shooting game and sign it HANSOL.', _: '' } },
      { n: 'Back to the bath', s: 'the outdoor one, nobody else up', bg: 'eqx-trip-onsen-bath-outside', walk: { h: 54, y: 6, x: 34, gap: 12 }, ic: 5, who: ['mitsuru', 'yukari', 'minji'], m: 'neutral', lines: {
        mitsuru: 'Mitsuru talks, for once, about nothing at all. The snow comes down into the water and melts before it lands.',
        yukari: 'Yukari and Solar float on their backs and count the snowflakes until they lose count.',
        minji: 'Minji falls asleep in the water and Solar holds her elbow so she doesn’t slide under.', _: '' } }] }] };
  function planPart(j) {
    return function (T, done) {
      const F = T.F, sl = PLAN.slots[j];
      T.setBg(F, j ? 'eqx-trip-onsen-inn-day' : 'eqx-trip-onsen-inn-day', 'brightness(.7)'); snow(T);
      const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => T.walkIn(d),
        slots: [Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })] };
      T.planner(F, cfg, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
    };
  }

  /* ── NEW (Dec 28) · the stretches between ── */
  const say = (T, bg, f, lines, done) => { T.setBg(T.F, bg, f || null); T.say(lines, done); };
  function checkin(T, done) {
    snow(T);
    const knock = [{ t: '(Knock twice.)', go: [{ sfx: 'knock-2', t: 'Two knocks come straight back, as if he had his hand ready.' }] },
      { t: '(Knock once, to annoy him.)', go: [{ sfx: 'knock', t: 'A long silence. Then one knock back, very dignified, and somebody on that side laughing at him.' }] }];
    say(T, 'eqx-trip-onsen-genkan', 'brightness(.85)', [
      { k: 'Day 1 · Noon<small>The genkan</small>', sfx: 'door-open', t: 'Inside it smells of cedar and kerosene and something simmering a long way off. Shoes come off. A rack of identical slippers waits, toes out, like a row of small boats.' },
      { t: 'The old woman who runs the place is no taller than her own counter. She looks each of them in the face, one at a time, the way you’d check fruit, and nods, and says the bath is hottest before dinner.' },
      { who: 'mitsuru', m: 'neutral', t: 'Two rooms, as arranged. The plum room and the pine room. The bath closes at eleven. Dinner is at seven, and it is not optional.' },
      { who: 'junpei', m: 'happy', t: 'Dibs on the futon by the heater! Dibs! I said it, it’s law!' },
      { who: 'shinjiro', m: 'neutral', t: 'Kitchen’s through there? …Just looking.' },
      { who: 'akihiko', m: 'neutral', t: 'Is there anywhere to run that isn’t a cliff?' },
      { who: 'yukari', m: 'happy', t: 'Yukata! They’ve got the good ones, with the little jackets. Solar, pick before Hanni takes the red.' },
      { who: 'hanni', m: 'happy', need: 'yukari', t: 'I already took the red!' },
      { stand: null, bg: 'eqx-trip-onsen-room', k: 'Day 1 · Noon<small>The plum room</small>', sfx: 'bag-drop', t: 'The room is twelve mats, a low table, a heater that ticks, and a window full of nothing but snow coming down. The bags go in the corner in a heap that will not be sorted for three days.' },
      { who: 'hyein', m: 'neutral', t: 'Window futon. I called it in my heart on the bus.' },
      { who: 'minji', m: 'neutral', t: 'I’ll take the door. I’m up first anyway.' },
      { who: 'yunjin', m: 'happy', t: 'Wifey’s next to me. I’ve drawn a line in the tatami. With my mind.' },
      { who: 'jihoon', m: 'smirk', stand: null, t: '(Through the wall.) We can hear all of that, you know. …Yunjin, sing something.' },
      { who: 'haechan', m: 'smirk', stand: null, t: '(Through the wall.) Sol. Knock twice if you can hear me.', pick: knock },
      { need: 'haechan', t: 'It’s a good wall to have him on the other side of. I don’t stop to think about why I thought that.' },
      { stand: null, sfx: 'cloth', t: '(Solar ties the yukata left over right.) It’s stiff with starch and smells like other people’s winters. Outside, the snow hasn’t let up once.' }
    ], () => done());
  }
  const WARM = { // under the low table, one line (the one she's with; trips.js `love`)
    haechan: 'Under the table his ankle hooks over hers and stays there through three rounds of cards. He plays worse with it there. He doesn’t move it.',
    jungwon: 'Jungwon peels her a mandarin in one long spiral and sets it on her side of the table without looking up from his cards.',
    minji: 'Minji’s cold hand finds hers inside the sleeve of the yukata and stays in there, like a letter.',
    jihoon: 'Jihoon gets his hands warmed. He looks so smug about it that Solar squeezes until he yelps.',
    akihiko: 'Akihiko comes back from push-ups in the corridor pink and pleased, and sits so close their shoulders touch, and blames the table.',
    shinjiro: 'Shinjiro puts the last of the peeled segments in her palm and closes her fingers over them. “Eat,” he says. That’s all. It’s plenty.' };
  function tea(T, done) {
    const lv = T.love();
    say(T, 'eqx-trip-onsen-room', 'brightness(.9)', [
      { k: 'Day 1 · Four o’clock<small>The plum room</small>', sfx: 'set-down', t: 'By four everyone’s back with wet socks and red noses. There’s a tray of tea and a bowl of mandarins nobody ordered, and the heater has made the room so warm the window has gone blind.' },
      { who: 'shinjiro', m: 'neutral', t: 'These are off the tree out back. She told me. …Peel it right. One piece. Like that.' },
      { who: 'junpei', m: 'happy', t: 'Bet I can fit a whole one in my mouth.' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'Please don’t.' },
      { need: 'junpei', t: 'He can. It isn’t a victory for anybody.' },
      { who: 'mitsuru', m: 'neutral', t: 'I came here once as a child. I remember the corridor being a great deal longer.' },
      { who: 'jungwon', m: 'neutral', t: 'I asked how old the building is. She said, “Older than the road.” That isn’t a number, but I’ve written it down.' },
      { who: 'hanni', m: 'happy', t: 'Card game! Old maid! Loser goes out for more mandarins in the SNOW.' },
      { who: 'hyein', m: 'neutral', t: 'I don’t lose at old maid. I have no tells. I’m a wall.' },
      { need: ['hyein', 'hanni'], t: 'Hyein has a tell. It’s her whole face.' },
      { who: 'jihoon', m: 'smirk', t: 'Somebody warm my hands. I’m blond. We feel the cold more. It’s science.' },
      { who: 'haechan', m: 'smirk', need: 'jihoon', t: 'It’s bleach. Sit on them.' },
      { who: 'haechan', m: 'neutral', not: 'jihoon', t: 'Your feet are freezing. I can feel them from here. Under the blanket. Go on, I won’t tell anyone you’re human.' },
      lv ? { stand: null, t: WARM[lv] } : null,
      { who: 'minji', m: 'neutral', t: 'Deal me out. I’m watching the window. …It’s only white. Like the film ran out.' },
      { stand: null, t: 'The light in the window goes blue, then gray, then out.' }
    ], () => done());
  }
  function bath(T, done) {
    snow(T);
    say(T, 'eqx-trip-onsen-bath-outside', null, [
      { k: 'Day 1 · Six o’clock<small>The outdoor bath</small>', sfx: 'door-open', t: 'The outdoor bath is a ring of black rocks and one lantern, and the water is the color of milk tea. Snow falls into the steam and never lands.' },
      { t: '(Solar gets in up to her chin.) Oh. Everything I’ve been holding since April lets go at once.' },
      { who: 'yukari', m: 'happy', t: 'Okay, this. THIS is what I wanted. Nobody say anything real to me for an hour.' },
      { who: 'mitsuru', m: 'neutral', t: 'There is a bamboo fence between this side and the other. I am told it is not soundproof. Conduct yourselves accordingly.' },
      { who: 'hanni', m: 'happy', t: 'HELLO, OTHER SIDE!' },
      { who: 'junpei', m: 'happy', stand: null, need: 'hanni', t: '(Over the fence.) HELLO! Is it nicer over there? It looks nicer!' },
      { who: 'yukari', m: 'neutral', need: ['junpei', 'hanni'], t: 'You can’t SEE it, Stupei!' },
      { who: 'yunjin', m: 'happy', t: 'The acoustics. Oh, the acoustics. Nobody stop me.' },
      { need: 'yunjin', t: 'She sings one long note. On the far side of the fence, after a second, somebody whistles the harmony. Nobody ever owns up to it.' },
      { who: 'hyein', m: 'neutral', t: 'I’m a dumpling. I’m done. Somebody fish me out with a slotted spoon.' },
      { who: 'minji', m: 'neutral', t: 'Close your eyes. Listen to the snow go out.' },
      { who: 'haechan', m: 'smirk', stand: null, t: '(Over the fence.) Sol. Don’t fall asleep in there. I’m not allowed to come and get you, and I’d hate to be arrested this early in the trip.' },
      { need: 'haechan', dating: 'haechan', t: 'She tells the fence she’ll risk it. There’s a pause, and then a splash, as if somebody over there has had to put his whole head under.' },
      { stand: null, t: 'Above the rocks the mountain is only a darker piece of dark. The steam closes over it, and opens, and closes.' }
    ], () => done());
  }
  function dinner(T, done) {
    say(T, 'eqx-trip-onsen-room', 'brightness(.8) sepia(.15)', [
      { k: 'Day 1 · Seven o’clock<small>The big room</small>', sfx: 'plate', t: 'Dinner comes on red lacquer trays, one each: a little pot over a candle, river fish, pickles in five colors, rice in a wooden tub. Everybody kneels. Everybody’s legs go to sleep.' },
      { who: 'akihiko', m: 'surprised', t: 'How many courses is this? …There’s MORE?' },
      { who: 'shinjiro', m: 'neutral', t: 'Broth’s kelp and something smoked. …She won’t tell me what. I respect it.' },
      { who: 'junpei', m: 'neutral', t: 'What’s this one. Is it a vegetable, or is it decorative.' },
      { who: 'mitsuru', m: 'neutral', need: 'junpei', t: 'It is a pickled chrysanthemum, Iori. One eats it.' },
      { who: 'jungwon', m: 'neutral', t: 'May I trade you my fish for your egg custard? I’ll put it in writing.' },
      { who: 'hanni', m: 'surprised', t: 'My foot’s asleep. My whole leg. I’m going to fall over when I stand up. Somebody sign up to catch me.' },
      { who: 'jihoon', m: 'happy', need: 'mitsuru', t: 'To Mitsuru-senpai, for owning a mountain.' },
      { who: 'mitsuru', m: 'neutral', need: 'jihoon', t: 'I do not own the mountain. …I know the family that does.' },
      { who: 'yukari', m: 'happy', t: 'To no homework!' },
      { who: 'haechan', m: 'smirk', t: 'You’re not eating the cheek. That’s the best part of the fish. Give.' },
      { need: 'haechan', keep: true, t: 'He takes it with his own chopsticks, then holds it out to her instead. She eats it off them. Nobody at the table looks up, which means everybody saw.' },
      { stand: null, sfx: 'glass', t: 'They toast with barley tea. The old woman watches from the doorway with her hands folded, pleased with every empty bowl.' }
    ], () => done());
  }
  const GOODNIGHT = { // the one she's with, at lights out (trips.js `love`)
    haechan: 'She puts her palm flat on the wall where his voice was. It’s warm there. It might only be the heater.',
    jungwon: 'A folded note comes under the door in very small, very upright handwriting. It says: Sleep well. It is signed with his full name.',
    minji: 'Minji has the next futon. In the dark her hand comes across the gap, finds Solar’s, and goes still, like something that has got where it was going.',
    jihoon: 'Her phone lights once under the pillow: a photo of the pine room’s ceiling. wish you were here. it’s a ceiling.',
    akihiko: 'Her phone lights: one message from Akihiko that says GOOD NIGHT in capitals, and a minute later a second that only says sorry about the capitals.',
    shinjiro: 'There’s a paper cup of hot milk outside the door when she looks. Nobody knocked. It has honey in it.' };
  function futons(T, done) {
    const lv = T.love();
    say(T, 'eqx-trip-onsen-room', 'brightness(.45)', [
      { k: 'Day 1 · Eleven o’clock<small>The plum room</small>', sfx: 'cloth', t: 'The futons were laid out while they were gone, edge to edge, like one long white field. The heater ticks. Snow hisses on the window. The lamp is the only light for a long way in any direction.' },
      { who: 'hanni', m: 'happy', t: 'Scary story. Somebody. I’ll regret it. Do it anyway.' },
      { who: 'yunjin', m: 'neutral', t: 'There’s a pass above here where the snow sings. People follow it. That’s the story. They follow it.' },
      { who: 'hyein', m: 'neutral', need: 'yunjin', t: 'That’s not a story. That’s a sentence.' },
      { who: 'yunjin', m: 'happy', need: 'hyein', t: 'The good ones are.' },
      { who: 'minji', m: 'neutral', sfx: 'creak', t: 'Listen. …No. I thought the corridor creaked.' },
      { who: 'yukari', m: 'neutral', t: 'It’s a hundred-year-old building. Everything creaks. That’s it breathing. Go to sleep.' },
      { who: 'mitsuru', m: 'serious', t: 'At midnight the doors are shut, and they stay shut for the hour. I explained matters to the proprietress. She did not seem to need the explanation.' },
      { who: 'haechan', m: 'neutral', stand: null, t: '(Through the wall, low, not for the others.) Night, Sol.' },
      lv ? { stand: null, t: GOODNIGHT[lv] } : null,
      { stand: null, sfx: 'fall', t: 'Out in the genkan something goes over with a clatter like a dropped drawer of spoons. Everybody sits up at once.' }
    ], () => done());
  }
  function breakfast(T, done) {
    snow(T);
    say(T, 'eqx-trip-onsen-room', null, [
      { k: 'Day 2 · Morning<small>The big room</small>', sfx: 'plate', t: 'Breakfast is rice porridge, grilled salmon, a soft egg cooked in the spring, and miso so hot it fogs every pair of eyes at the table. It has snowed another foot in the night.' },
      { who: 'junpei', m: 'happy', t: 'The road’s closed. The bus guy called. We’re SNOWED IN. I’ve always wanted to be snowed in!' },
      { who: 'mitsuru', m: 'neutral', t: 'The road will be cleared by tomorrow. Until then we are guests with nowhere to be. I recommend enjoying it.' },
      { who: 'akihiko', m: 'happy', t: 'I shoveled the front path. And the neighbor’s. And some of the road.' },
      { who: 'shinjiro', m: 'neutral', need: 'akihiko', t: 'It’s seven in the morning, Aki.' },
      { who: 'yukari', m: 'happy', t: 'I slept ten hours. TEN. I didn’t know I had ten in me.' },
      { who: 'hanni', m: 'happy', t: 'I dreamed the whole inn was a boat. We were all on it. It was a nice boat.' },
      { who: 'hyein', m: 'neutral', need: 'hanni', t: 'Hanni talked in her sleep. She said “no thank you,” very politely, to somebody.' },
      { who: 'minji', m: 'neutral', t: 'Somebody was up in the corridor around three. Walking. I figured it was the old lady.' },
      { need: 'minji', t: 'The old woman, pouring tea, says she sleeps like a stone, and has done for sixty years.' },
      { who: 'haechan', m: 'smirk', t: 'You’ve got pillow on your face. A whole crease. It’s there for the day now. I’m naming it.' },
      { who: 'jungwon', m: 'neutral', t: 'I’ve made a schedule for the snow day. It has one item. The item is “nothing.” I’d like it approved.' },
      { who: 'jihoon', m: 'smirk', need: 'jungwon', t: 'Seconded.' }
    ], () => done());
  }
  const WALL = {
    haechan: [{ who: 'haechan', m: 'smirk', t: 'Welcome to the winning side. Rule one: I throw, you make. Rule two: there’s no rule two. I’m improvising.' },
      { sfx: 'soft', t: 'They hold the stone lantern for ten glorious minutes. Then he sees one coming for her, turns, and takes it in the back of the neck without a word.' },
      { who: 'haechan', m: 'surprised', t: 'COLD. That’s— it’s gone down my— don’t laugh. Don’t you laugh.' },
      { dating: 'haechan', t: 'She gets the snow out of his collar with her bare fingers, slowly, and his breath goes short for reasons that aren’t the cold. He catches her wrist. “Later,” he says, very quietly, and lets go.' }],
    jungwon: [{ who: 'jungwon', m: 'neutral', t: 'I’ve worked out the arc. If you throw at forty-five degrees from behind the pine, nobody can— oh.' },
      { sfx: 'soft', t: 'He gets one in the face mid-calculation. He takes his time wiping it off, and then makes the most beautiful snowball she has ever seen and hits his man with it from thirty feet.' },
      { dating: 'jungwon', t: 'Behind the pine he tucks her cold hands into his own sleeves and holds them there, formally, as if they’ve been entrusted to him.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Stay low. Hand me three. I only need three.' },
      { t: 'She needs two. Afterward she sits down in the snow behind the wall, pink in the face and laughing without a sound, and pulls Solar down next to her by the sash.' },
      { dating: 'minji', t: 'Minji kisses her there, behind the wall, quick and warm, snow melting between their mouths, while the war goes on without them.' }],
    jihoon: [{ who: 'jihoon', m: 'smirk', t: 'I’m a pacifist. I’m also hiding. They’re different things that look the same.' },
      { sfx: 'soft', t: 'He’s betrayed almost at once by his own hair, the only yellow thing in a white garden. He goes down under a hail of them, laughing too hard to cover his face.' },
      { dating: 'jihoon', t: 'She digs him out. He pulls her down into the drift on top of him and says he’s been hit, it’s serious, and there’s only one known cure. It turns out to work.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'We don’t need a wall! We have HEART! Charge!' },
      { sfx: 'run-snow', t: 'They charge. It goes exactly how it sounds. They lie in the snow afterward, defeated, making angels out of what’s left of their dignity.' }] };
  function snowfight(T, done) {
    snow(T);
    const pick = Object.keys(WALL).filter(T.came).map(w => ({ t: T.name(w), go: T.beat(T.duo(WALL[w])) }));
    pick.push({ t: '(Every girl for herself.)', go: [{ t: 'She takes the high ground by the stone lantern and holds it against all comers until her fingers stop working.' }] });
    say(T, 'eqx-trip-onsen-garden', null, [
      { k: 'Day 2 · Afternoon<small>The snow garden</small>', sfx: 'steps-snow', t: 'By afternoon the nothing has been done thoroughly, and somebody throws the first snowball. Nobody ever finds out who. It’s the kind of war that starts itself.' },
      { who: 'junpei', m: 'happy', t: 'Teams! I’ve got Senpai! I’ve learned!' },
      { who: 'akihiko', m: 'neutral', t: 'Build a wall first. Pack them tight. Aim for the chest.' },
      { who: 'yukari', m: 'happy', t: 'I’m on the archery team. Just so everybody knows what’s about to happen to them.' },
      { who: 'mitsuru', m: 'neutral', t: 'I will not be participating.' },
      { need: 'mitsuru', sfx: 'soft', t: 'A snowball takes her squarely in the shoulder. There is a silence in which the whole garden reconsiders its life.' },
      { who: 'mitsuru', m: 'happy', t: '…Very well. I shall require a wall.' },
      { stand: null, t: 'The garden splits down the middle. Whose wall does Solar get behind?', pick },
      { stand: null },
      { who: 'shinjiro', m: 'neutral', t: 'Inside. All of you. Your lips are blue. There’s soup.' },
      { need: 'shinjiro', t: 'Nobody argues with soup.' },
      { not: 'shinjiro', t: 'The cold wins in the end. It always does. They go in and leave the garden full of craters.' },
      { stand: null, t: 'From the corridor window the garden looks like something happened there. By dinner the snow has filled every footprint back in, as if it wants the place to itself.' }
    ], () => done());
  }
  function down2(T, done) {
    snow(T);
    say(T, 'eqx-trip-onsen-inn-night', null, [
      { k: 'Day 2 · Half past seven<small>The path to the river</small>', sfx: 'steps-snow', t: 'After dinner the old woman hands out paper umbrellas at the door and points down toward the river without a word. The path has been trodden flat by a hundred years of guests doing exactly this.' },
      { who: 'yukari', m: 'neutral', t: 'She says they light them every year on the fifth. For the mountain. So it knows somebody’s still home.' },
      { who: 'junpei', m: 'surprised', need: 'yukari', t: 'So it knows— why does the mountain need to know that?' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'I didn’t ask!' },
      { who: 'hyein', m: 'neutral', t: 'Everybody’s breath is going the same way. Look. Downhill. Like it’s being poured.' },
      { who: 'akihiko', m: 'serious', t: 'Stay together on the steps. It’s ice under the snow.' },
      { who: 'jungwon', m: 'neutral', t: 'I looked at the riverbank from the bridge this morning. There was nothing there. They’ve built all of it since noon.' },
      { sfx: 'steps-snow', stand: null, t: 'Then the trees open, and the whole riverbank is lit from underneath.' }
    ], () => done());
  }
  const TRYST = { // day two, late: the corridor (the one she's with; it stops at the door)
    haechan: [{ who: 'haechan', m: 'smirk', t: 'Coffee milk, at this hour. You’re an animal. Give me half.' },
      { t: 'He drinks from the same side of the can she did, on purpose, watching her over it. The corridor is very long and very empty, and the machine’s light makes a small room out of the dark.' },
      { sfx: 'can', t: 'He kisses her against the warm glass of it, unhurried, one hand in the folds of the borrowed yukata at her waist. When the can rolls off the bench neither of them goes after it.' },
      { who: 'haechan', m: 'neutral', t: '…The wall’s thin. I’ll knock twice. Go to bed, before I do something that gets us thrown off a mountain.' }],
    jungwon: [{ who: 'jungwon', m: 'flustered', t: 'I wasn’t following you. I was also thirsty. At the same time. Toward the same machine.' },
      { t: 'He buys a tea he doesn’t open. They sit on the bench with a careful inch between them until she closes it, and then his arm comes around her as if it had been waiting for permission in writing.' },
      { t: 'He kisses her slowly and seriously, and stops, and says “Sorry,” and she says “Don’t be.” He isn’t, a second time, for longer.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Couldn’t sleep either.' },
      { sfx: 'set-down', t: 'She doesn’t buy anything. She takes the can out of Solar’s hand, sets it on the bench, and steps in close in the vending-machine light, sash to sash.' },
      { sfx: 'creak', t: 'It’s a quiet kiss and then it isn’t a quiet one. Minji’s hand is cold at the back of her neck and warm everywhere else. Somewhere a floorboard settles and they both freeze, laughing without a sound, foreheads together.' }],
    jihoon: [{ who: 'jihoon', m: 'smirk', t: 'Come here often? I do. This is my third coffee milk. I have a problem, and it’s you not being in the pine room.' },
      { t: 'He has the borrowed yukata tied wrong and his hair is still damp from the bath, gone dark gold. She fixes the collar. He lets her, very still, looking at her mouth the whole time.' },
      { t: 'The kiss tastes like coffee milk. He walks her backward until the bench catches the backs of her knees and they sit down harder than they meant to, and he laughs into her neck and stays there.' }],
    akihiko: [{ who: 'akihiko', m: 'flustered', t: 'I was going to run the corridor. Laps. It’s— you look— that yukata’s—' },
      { t: 'He doesn’t finish any of the three. She takes his hands and puts them at her waist, where they evidently wanted to be.' },
      { t: 'He kisses her like he’s been told to be careful with something, and then, when she pulls him down by the collar, like he’s been told he doesn’t have to be.' }],
    shinjiro: [{ who: 'shinjiro', m: 'neutral', t: 'That stuff’ll keep you up. …Yeah, alright. Me too.' },
      { t: 'He sits down on the bench and she sits on the arm of it, which puts her a little above him for once. He looks up at her for a long moment, and then he takes off the hat.' },
      { t: 'His mouth is warm, and he tastes like smoke and mandarin. His hand spreads across her back through the thin cotton and just stays, heavy, holding her there like a thing he means to keep.' }] };

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-inn-day', 'brightness(.7)'); snow(T);
    T.card(F, { k: 'Equinox · 1/4 · winter break', t: 'Hot-spring <span>inn</span>', p: 'Two hours up a mountain road. The bus driver says it’ll snow the whole three days.', art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'Mitsuru knows an inn in the mountains, and the inn has room for all of them. The bus leaves at noon. Is Solar coming?' /* NEW */,
          pick: [{ t: '(Pack a bag and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        T.scene(F, [{ sfx: 'steps-snow', bg: 'eqx-trip-onsen-inn-day', k: 'Day 1 · Noon<small>The inn</small>', t: '(Solar steps off the bus into snow up to her shins and looks up at the inn.) It’s older than the photos. Icicles on every eave. I love it already.' }], () => done());
      });
    }, 2400);
  }
  function night1(T, done) {
    T.setBg(T.F, 'eqx-trip-onsen-inn-night'); snow(T);
    T.scene(T.F, [{ bg: 'eqx-trip-onsen-inn-night', k: 'Day 1 · Night<small>The inn</small>', t: '(Solar stops on the bridge and looks back: every window lit, steam off the roof and off the river.) Bath first. Then somebody owes me a game.' }], done);
  }

  /* ── 2 · table tennis ── */
  const FOES = { junpei: { miss: 0.18, sp: 0.85, n: 'wild' }, akihiko: { miss: 0.07, sp: 1.15, n: 'fast' }, mitsuru: { miss: 0.05, sp: 1, n: 'exact' } };
  function pong(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-gameroom', 'brightness(.55)');
    const list = T.only(['junpei', 'akihiko', 'mitsuru'], ['junpei', 'akihiko', 'mitsuru']);
    s.picks.foe = list[0] || 'junpei';
    const pick = list.map(w => ({ t: `${T.name(w)} (${FOES[w].n})`, fn: () => { s.picks.foe = w; } }));
    T.scene(F, [{ t: 'After the bath, in borrowed yukata. The game room has one table with a sagging net and three paddles. Who does Solar challenge?', pick }], () => {
      T.card(F, { k: 'First to five', t: 'Table <span>tennis</span>', p: 'Move the paddle with the mouse or ← →. Click or Space just as the ball reaches you: smash.' }, () => playPong(T, done), 2600);
    });
  }
  function playPong(T, done) {
    const F = T.F, g = T.now(), foe = T.st.picks.foe, fo = FOES[foe] || FOES.junpei, Tt = T.dyn(F, 'ttn');
    let me = 0, them = 0, px = 0, keys = 0, smashAt = -9, t = 0, over = false;
    Tt.innerHTML = '<i class="tb"></i><i class="nt"></i><i class="op"></i><i class="bsh"></i><i class="ball"></i><i class="pad"></i>';
    Tt.querySelector('.op').style.backgroundImage = `url(${T.face(foe, 'happy')})`;
    const ball = Tt.querySelector('.ball'), bsh = Tt.querySelector('.bsh'), pad = Tt.querySelector('.pad'), op = Tt.querySelector('.op');
    // Kat's paddles and ball (56C-P1, art batch 223b): 0 her red paddle, 2 the opponent's black one, 3 the ball, 4 the ball squashed
    const PP = T.prop('pong'), pp = i => `url(${T.propSrc(PP, i)})`;
    if (PP) { Tt.classList.add('art'); pad.style.backgroundImage = pp(0); ball.style.backgroundImage = pp(3); op.style.setProperty('--opp', pp(2)); }
    const hud = T.dyn(F, 'hud', `<span class="t">Table tennis<small>Solar vs ${T.name(foe)} · click as it arrives to smash</small></span><span class="s"><b data-ps>0 – 0</b></span>`);
    const b = { x: 0, y: 0, vy: 0.55 * fo.sp, tx: 0, sx: 0, live: false, smash: false };
    const sc = () => { hud.querySelector('[data-ps]').textContent = `${me} – ${them}`; };
    function serve(toMe) { if (over) return; b.y = toMe ? 0 : 1; b.x = 0; b.sx = 0; b.tx = Math.random() * 1.6 - 0.8; b.vy = (toMe ? 1 : -1) * 0.55 * fo.sp; b.live = true; b.smash = false; }
    Tt.addEventListener('pointermove', e => { const r = Tt.getBoundingClientRect(); px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4)); });
    function smash() { smashAt = t; pad.classList.add('sw'); setTimeout(() => pad.classList.remove('sw'), 140); }
    Tt.addEventListener('pointerdown', e => { if (T.alive(g)) { const r = Tt.getBoundingClientRect(); px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4)); smash(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft') { keys = -1; e.preventDefault(); } if (e.key === 'ArrowRight') { keys = 1; e.preventDefault(); } if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); smash(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; }, true);
    T.skippable(() => { over = true; b.live = false; end(true); });
    function point(mine, why) {
      if (over) return;
      b.live = false; if (mine) me++; else them++; sc(); T.toast(F, why, !mine); if (mine) T.fx(F, 'shake');
      if (me >= 5 || them >= 5) { over = true; T.later(900, () => end()); return; }
      T.later(1000, () => serve(!mine));
    }
    T.loop(dt => {
      if (!Tt.isConnected) return false;
      t += dt; px = Math.max(-1, Math.min(1, px + keys * dt * 2.6));
      pad.style.left = `${50 + px * 36}%`;
      if (b.live) {
        b.y += b.vy * dt; const k = b.vy > 0 ? b.y : 1 - b.y; b.x = b.sx + (b.tx - b.sx) * Math.max(0, Math.min(1, k));
        if (b.vy > 0 && b.y >= 1) {
          if (Math.abs(b.x - px) < 0.34) {
            const sm = t - smashAt < 0.22; b.sx = b.x; b.tx = Math.random() * 1.6 - 0.8; b.smash = sm;
            b.vy = -Math.abs(b.vy) * (sm ? 1.45 : 1.04); if (sm) { T.fx(F, 'flash'); T.toast(F, 'Smash!', true); if (PP) { ball.style.backgroundImage = pp(4); T.later(220, () => { ball.style.backgroundImage = pp(3); }); } }
          } else if (b.y > 1.15) point(false, `${T.name(foe)}’s point`);
        } else if (b.vy < 0 && b.y <= 0) {
          op.style.left = `${50 + b.x * 22}%`;
          if (Math.random() < fo.miss + (b.smash ? 0.42 : 0)) point(true, 'Solar’s point');
          else { b.sx = b.x; b.tx = Math.random() * 1.7 - 0.85; b.smash = false; b.vy = Math.min(1.9, Math.abs(b.vy) * 1.03 + 0.02) * (fo.sp > 1 ? 1.02 : 1); }
        }
        const bounce = Math.abs(Math.sin(Math.min(1, Math.max(0, b.y)) * Math.PI * 2)) * 8;
        const sy = 24 + b.y * 62, w = 18 + b.y * 18;
        ball.style.top = `${sy - bounce}%`; ball.style.left = `${50 + b.x * w}%`; ball.style.transform = `scale(${0.6 + b.y * 0.7})`;
        bsh.style.top = `${sy + 2}%`; bsh.style.left = ball.style.left; bsh.style.transform = ball.style.transform;
        ball.style.opacity = bsh.style.opacity = 1;
      } else { ball.style.opacity = bsh.style.opacity = 0; }
    });
    sc(); T.later(500, () => serve(true));
    function end(skipped) {
      T.skippable(null);
      const win = !skipped && me > them;
      if (win) T.bond(foe, 1);
      Tt.remove();
      const lines = { junpei: win ? ['flustered', 'Best of three. Best of five. Best of however many it takes.'] : ['happy', 'Did you SEE that? Somebody write it down! In the guest book!'],
        akihiko: win ? ['competitive', 'Again. You read my backhand. I want to know how.'] : ['happy', 'Your footwork’s good. Your wrist gives you away.'],
        mitsuru: win ? ['surprised', 'Well played. Genuinely. I’ll want a rematch before we leave.'] : ['happy', 'I had a tutor for this, when I was nine. It would be unfair to pretend otherwise.'] }[foe];
      T.scene(F, [T.cgLine('eqx-trip-onsen-pingpong'),
        { stand: { id: foe, m: lines[0] }, who: foe, m: lines[0], t: lines[1] },
        T.cgLine('eqx-trip-onsen-coffeemilk'),
        { stand: null, t: skipped ? 'They call it a draw. The loser, whoever that is, buys the coffee milk.' : `${win ? 'Solar wins ' : `${T.name(foe)} wins `}${Math.max(me, them)} – ${Math.min(me, them)}. The loser buys the coffee milk.` },
        T.cgLine(null)],
        () => { hud.remove(); done({ won: win, grade: win ? 'A' : 'B', score: [me, them] }); });
    }
  }

  /* ── 3 · the slippers (midnight) ── */
  const OWN = [['solar', '#efe3de', '☀'], ['hanni', '#ff5a5f', '♥'], ['hyein', '#c9a8a2', '✿'], ['minji', '#9a7f7c', '◆'], ['haechan', '#d7102c', '★'], ['junpei', '#6b3a2a', '✕']];
  const MORE = [['yukari', '#b9a8a2', '♪'], ['jungwon', '#5a0d16', '▲'], ['akihiko', '#3a0a0f', '●'], ['fuuka', '#e4d6d0', '✦'], ['yunjin', '#8f0b1f', '♫'], ['jihoon', '#4a2a28', '■']];
  function slippers(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-onsen-genkan', 'brightness(.5)');
    T.card(F, { k: '11:30 p.m.', t: 'The <span>slippers</span>', p: 'Somebody knocked the shoe rack over on the way back from the bath. Everyone’s slippers are in a heap.' }, () => { // Dec 13 2026 (review) (midnight starts the red hour; the bath closed at eleven, so this is the half hour between)
      T.card(F, { k: '11:30 p.m. · the genkan', t: 'Match the <span>pairs</span>', p: 'Flip two cubbies at a time. Find each pair and put them back.' }, () => playRack(T, done), 2200); // Dec 13 2026 (review) (as above)
    }, 1800);
  }
  function playRack(T, done) {
    const F = T.F, g = T.now(), eer = T.eer;
    const own = OWN.filter(o => T.came(o[0])); MORE.forEach(o => { if (own.length < 6 && T.came(o[0])) own.push(o); });
    const list = []; own.forEach(o => list.push(o, o));
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    let moves = 0, open = [], got = 0, lock = false, over = false;
    const R = T.dyn(F, 'rack six');
    // Kat's slippers (56C-P2, art batch 223b): one pair per cell in OWN's order; anyone else (MORE) keeps the drawn pair
    const SP = T.prop('slippers'), KIT = T.prop('innkit');
    const slip = o => { const j = OWN.indexOf(o); return SP && j >= 0 && j < SP.e.n ? ` art" style="--c:${o[1]};--img:url(${T.propSrc(SP, j)})` : `" style="--c:${o[1]}`; };
    R.innerHTML = list.map((o, k) => `<button type="button" class="cub" data-k="${k}"><span class="in"><span class="fr">${k + 1}</span><span class="bk"><i class="sl${slip(o)}" data-m="${o[2]}"></i><small class="tag">RM ${1 + own.indexOf(o) % 6}</small></span></span></button>`).join('');
    const hud = T.dyn(F, 'hud', `<span class="t">The slipper rack<small>Match the pairs · ${own.length} pairs</small></span><span class="s"><b data-mv>0</b><small>flips</small></span>`);
    R.querySelector('.cub').focus({ preventScroll: true });
    T.onKey(e => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const bs = [...R.querySelectorAll('.cub')], i = Math.max(0, bs.indexOf(document.activeElement)), cols = getComputedStyle(R).gridTemplateColumns.split(' ').length || 6;
      const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
      (bs[(i + d + bs.length) % bs.length] || bs[0]).focus({ preventScroll: true });
    });
    T.skippable(() => { if (over) return; over = true; R.querySelectorAll('.cub').forEach(c => { c.classList.remove('up'); c.classList.add('got'); }); T.later(600, () => end(false, true)); });
    R.addEventListener('click', e => {
      const c = e.target.closest('.cub'); if (!c || lock || over || !T.alive(g) || c.classList.contains('up') || c.classList.contains('got')) return;
      e.stopPropagation();
      c.classList.add('up'); open.push(c); if (open.length < 2) return;
      moves++; hud.querySelector('[data-mv]').textContent = moves; lock = true;
      const a = list[+open[0].dataset.k], b = list[+open[1].dataset.k];
      if (a === b) {
        open.forEach(x => { x.classList.remove('up'); x.classList.add('got'); }); got++;
        const r = open[1].getBoundingClientRect(), fr = F.getBoundingClientRect(), f = T.el('i', 'dyn mface', null, F);
        f.style.left = `${r.left - fr.left + r.width / 2}px`; f.style.top = `${r.top - fr.top}px`; f.style.backgroundImage = `url(${T.face(a[0], 'happy')})`;
        setTimeout(() => f.remove(), 1300); T.toast(F, a[0] === 'solar' ? 'Hers' : `${T.name(a[0])}’s`, true);
        open = []; lock = true;
        if (got === own.length) { over = true; T.skippable(null); T.later(900, () => { if (eer) prints(); else end(false); }); }
        else lock = false;
      } else T.later(750, () => { open.forEach(x => x.classList.remove('up')); open = []; lock = false; });
    });
    // the rare, staged (Kat, Nov 29): the light dies to red, wet bare footprints come up the corridor from the outdoor bath,
    // stop at the rack, and Solar's own cubby turns over by itself
    function prints() {
      const P = T.dyn(F, 'prints'), WP = T.prop('fx-wetprints'), mine = [...R.querySelectorAll('.cub')].filter(c => list[+c.dataset.k][0] === 'solar');
      const rr = R.getBoundingClientRect(), fr = F.getBoundingClientRect(), c0 = (mine[0] || R).getBoundingClientRect();
      const tx = (c0.left - fr.left + c0.width / 2) / fr.width * 100, ty = Math.min(94, (rr.bottom - fr.top) / fr.height * 100 + 4);
      T.toast(F, `${own.length === 6 ? 'Six' : own.length} pairs. All home.`, true);
      T.later(1300, () => { F.classList.add('dimmed', 'eer', 'redart'); T.setBg(F, 'eqx-trip-onsen-genkan-red'); T.fx(F, 'redflash'); });
      const N = 9;
      for (let k = 0; k < N; k++) {
        T.later(2600 + k * 620, () => {
          const e = k / (N - 1), x = -2 + (tx + 2) * e + (k % 2 ? 1.6 : -1.6), y = 96 - (96 - ty) * e;
          if (WP) {   // Kat's steaming prints (56C-FX2): left / right foot, then drying (cells 3-5 are pairs: only the fading steam is used)
            const c = T.cellEl(P, WP, k % 2, x, y, { mid: true, s: 0.8 });
            if (!T.RM.matches) { c.el.querySelector('img').style.animation = 'eqt-fpin .4s ease-out'; }
            return;
          }
          const f = T.el('i', 'fp', null, P); f.style.left = `${x}%`; f.style.top = `${y}%`;
          f.style.transform = `rotate(${70 - e * 70}deg)${k % 2 ? ' scaleX(-1)' : ''}`;
        });
      }
      const at = 2600 + N * 620 + 1400;
      T.later(at, () => mine.forEach(c => { c.classList.add('self'); c.classList.remove('got'); }));
      T.later(at + 1600, () => { mine.forEach(c => { c.classList.add('got'); const sl = c.querySelector('.sl'); sl.classList.add('wet'); if (KIT && sl.classList.contains('art')) sl.style.setProperty('--img', `url(${T.propSrc(KIT, 5)})`); }); T.fx(F, 'shake'); });
      T.later(at + 3400, () => end(true));
    }
    function end(rare, skipped) {
      T.skippable(null);
      let L = [T.cgLine('eqx-trip-onsen-slippers'), { t: skipped ? 'Somebody gives up and just puts them all back in a row. The genkan is dark and smells of cedar and wet wool.' : `${own.length === 6 ? 'Six' : own.length} pairs, back in the rack, in ${moves} flips. The genkan is dark and smells of cedar and wet wool.` }, T.cgLine(null)];
      if (rare) {
        const h = T.only(['haechan'], ['akihiko', 'mitsuru', 'yukari'])[0] || 'yukari';
        L = [
          { t: 'Footprints. Bare, small, wet through, steaming in the cold, up the corridor from the outdoor bath. The bath closes at eleven.', red: true },
          { sfx: 'creak', t: 'They stop at the rack. In front of hers. Then her cubby turns over by itself, slowly, the way a hand would turn it.' },
          T.cgLine('eqx-trip-onsen-soaked'),
          { t: '(Solar reaches in.) Her slippers are soaked. They’re warm. Somebody wore them out to the bath and back, just now.', red: true },
          T.cgLine(null),
          { who: h, m: 'serious', stand: { id: h, m: 'serious' }, t: h === 'haechan' ? 'Leave them. Wear mine. Come back to the room. Now, Solar.' : 'Leave them. Wear mine. Come back to the room. Now, Solar.' },
          () => { F.classList.remove('dimmed', 'eer', 'redart'); F.querySelectorAll('.prints').forEach(n => n.remove()); T.setBg(F, 'eqx-trip-onsen-genkan', 'brightness(.5)'); },
          { stand: null, t: 'In the morning her slippers are dry and the floor is clean. The old woman, sweeping the step, says the outdoor bath was locked all night. It always is.' }];
      }
      T.scene(F, L, () => { hud.remove(); R.remove(); done({ won: !skipped, grade: skipped ? 'C' : moves <= own.length + 4 ? 'A' : 'B', moves, rare: !!rare }); });
    }
  }

  /* ── 4 · snow lanterns, check-out ── */
  const HUT = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'It’s smaller in here than it looked.' }, { who: 'solar', m: 'happy', t: 'You picked it.' },
      { who: 'haechan', m: 'smirk', t: 'I know. I’m very smart.' }, 'cg', { stand: null, t: 'The candle makes the snow walls glow red-gold. Their breath goes up together. He puts her hands inside his coat to warm them and doesn’t say anything about it.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'Do you think whoever made these sat in them? After?' }, 'cg',
      { stand: null, t: 'They sit until the candle is half gone, talking about who made it, and who sat in it, and whether in a hundred years someone will sit where they’re sitting.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Don’t talk. Just for a minute.' }, 'cg', { sfx: 'soft', stand: null, t: 'They don’t talk. Snow falls off the river trees in soft heaps. It’s the best minute of the trip.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'We’re in a snow house! Solar, we LIVE here now. This is our house. I’m putting up a picture.' }, 'cg', { stand: null, t: 'She draws a picture on the wall with her finger. It’s both of them. It’s very bad. Solar loves it.' }],
    akihiko: [{ who: 'akihiko', m: 'neutral', t: 'It’s warmer in here than outside. Physics. Insulation.' }, 'cg', { stand: null, t: 'He explains insulation for a while, and she lets him, because his voice is warm too.' }],
    // NEW (Dec 4): Jihoon's snow hut, for Kat's CG hut-jihoon (56C-CG4)
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I brought a flask. Barley tea. I didn’t know if you’d come, so I brought two cups anyway.' }, 'cg',
      { stand: null, t: 'He pours. The steam goes up past the candle. He puts his coat round her shoulders as well as his own, as if that were simply how coats work.' }]
  };
  const HUT_CG = { haechan: 'hut-haechan', jungwon: 'hut-jungwon', minji: 'hut-minji', jihoon: 'hut-jihoon', hanni: 'hut-friends' };   // art batch 225a: not Akihiko (the friends' picture is the girls)
  // Kat's snow lantern (56C-FX1, art batch 223b): a few along the path's foot, lit one by one, then flickering (cells 2 / 3)
  function lightLanterns(T) {
    const SL = T.prop('fx-snowlantern'); if (!SL) return;
    const box = T.dyn(T.F, 'slan'), xs = T.PHONE.matches ? [16, 84] : [9, 24, 76, 91];
    const cs = xs.map((x, j) => { const c = T.cellEl(box, SL, 0, x, 95 - (j % 2) * 3, { h: T.PHONE.matches ? 22 : 28 }); T.later(500 + j * 450, () => c.set(1)); T.later(900 + j * 450, () => { c.lit = 1; c.set(2); }); return c; });
    if (T.RM.matches) return;
    let t = 0;
    T.loop(dt => { if (!box.isConnected) return false; t += dt; cs.forEach((c, j) => { if (c.lit) c.set(Math.sin(t * 5 + j * 1.7) > 0.55 ? 3 : 2); }); });
  }
  function lanterns(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-lanternpath'); snow(T); lightLanterns(T);
    T.card(F, { k: 'Day 2 · night', t: 'Snow <span>lanterns</span>', p: 'The river path is lit with candles in little houses of snow.' }, () => {
      const list = T.only(['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'akihiko'], ['yukari', 'hyein', 'yunjin']).filter(w => HUT[w]);
      const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.hut = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
        go: [() => F.querySelectorAll('.slan').forEach(n => n.remove()), { bg: 'eqx-trip-onsen-hut', stand: { id: w, m: 'happy' } }].concat(HUT[w].map(l => l === 'cg' ? (HUT_CG[w] ? T.cgLine(`eqx-trip-onsen-${HUT_CG[w]}`) : () => {}) : l), [T.cgLine(null)]) }));
      const L = pick.length ? [{ k: 'Day 2 · 8 p.m.', t: 'Hundreds of little snow huts along the river, a candle in each. There’s room for two inside. Who does she sit with?', pick }, { stand: null }]
        : [{ k: 'Day 2 · 8 p.m.', t: 'Hundreds of little snow huts along the river, a candle in each. Solar sits in one by herself and watches the candle until it’s half gone.' /* NEW */ }];
      T.scene(F, L, () => done());
    }, 1800);
  }
  // NEW (Dec 2): day two ends
  function sleep2(T, done) {
    // NEW (Dec 28): the corridor first; the one she's with (the hut pick first), else Yukari with two cans
    const s = T.st, lv = T.love([s.picks.hut]);
    T.setBg(T.F, 'eqx-trip-onsen-bath-corridor', 'brightness(.6)');
    const L = [
      { k: 'Day 2 · Late<small>The corridor</small>', sfx: 'steps-wood', t: 'Half past ten. The bath has shut, the game room’s dark, and the only light in the whole long corridor is the vending machine at the far end, humming to itself.' },
      { sfx: 'can', t: '(Solar buys a coffee milk she doesn’t want, for the sound of it dropping.) Last night here. I’d like a few more. I don’t say that to the machine.' }];
    if (lv) T.duo(TRYST[lv]).forEach(x => L.push(x));
    else L.push({ who: 'yukari', m: 'happy', t: 'Oh, good, it’s you. I got two. Don’t make it weird. …It’s been a good one, right? This trip.' }, { need: 'yukari', keep: true, t: '(Solar says it has.) Yukari clinks her can against mine like that settles it.' });
    L.push({ stand: null, bg: 'eqx-trip-onsen-room', filter: 'brightness(.5)', sfx: 'door-close', t: lv ? 'She gets back to the room at a quarter to midnight with her heart going, slides the door shut, and holds it shut a moment longer than it needs.' : 'She’s back in the room by a quarter to midnight, and slides the door shut, and checks it.' },
      { k: 'Day 2 · late<small>The room</small>', t: 'Futons in a row, the heater ticking, snow against the window. Somebody is already snoring. Solar is asleep before she can work out who.' });
    T.say(L, done);
  }
  /* NEW (Dec 28): the last morning */
  const DAWN = {
    minji: 'You’re up. …Good. I didn’t want to see this by myself and have nobody believe me.',
    yukari: 'Ugh, I KNEW you’d be here first. …Move over.',
    mitsuru: 'I always take the first bath on the last day. One should leave a place clean.',
    hanni: 'I set four alarms for this! I’m not even awake! I’m here in spirit and also in body!' };
  function dawn(T, done) {
    const w = T.only(['minji', 'yukari', 'mitsuru', 'hanni'])[0];
    say(T, 'eqx-trip-onsen-bath-outside', 'brightness(1.05)', [
      { k: 'Day 3 · Dawn<small>The outdoor bath</small>', sfx: 'steps-snow', t: 'The bath opens at six. (Solar is there at five past.) It has stopped snowing at last. The whole valley is blue and still, and the water steams like something breathing out.' },
      w ? { who: w, m: 'neutral', t: DAWN[w] } : null,
      { stand: null, t: 'The sun comes over the ridge and turns the steam gold, and for about a minute there’s nothing wrong anywhere. A minute is a lot. I take it.' },
      { bg: 'eqx-trip-onsen-room', sfx: 'bag', t: 'Then it’s bags, and the hunt for everybody’s other sock, and the futons folded away into the closet as if nobody ever slept here.' },
      { who: 'junpei', m: 'happy', t: 'I’m not leaving. Tell the school I live here now. I’ll be the guy who does the slippers.' },
      { who: 'hyein', m: 'neutral', t: 'I’ve got one mandarin left. I’m keeping it until it’s a fossil.' },
      { who: 'shinjiro', m: 'neutral', t: 'She gave me the pickle recipe. Don’t ask what I traded.' },
      { who: 'haechan', m: 'smirk', t: 'Bus seat. Next to me. I’m not asking, I’m informing. I’ve got the window and a spare earbud.' }
    ], () => done());
  }
  function checkout(T, done) {
    const F = T.F, eer = T.eer, n = (T.who || []).length + 1;
    T.setBg(F, 'eqx-trip-onsen-frontdesk'); snow(T);
    const host = T.came('mitsuru') ? 'Mitsuru Kirijo' : T.came('yukari') ? 'Yukari Takeba' : 'Junpei Iori';
    let L = [
      { bg: 'eqx-trip-onsen-frontdesk', k: 'Day 3 · check-out', t: 'At the front desk, the old woman turns the guest book round. Everyone signs. Solar signs last.' },
      () => {
        const bk = T.dyn(F, 'book'), GB = T.uiSrc('ui-guestbook');
        if (GB) { bk.classList.add('art'); bk.style.backgroundImage = `url(${GB})`; }   // Kat's page (56C-UI1); the names written in as before
        const rows = [[host, `party of ${n}`], [host === 'Yukari Takeba' ? 'Junpei Iori' : 'Yukari Takeba', ''], ...(T.came('haechan') ? [['Haechan', '“the good room pls”']] : [])];
        if (eer) rows.push(['<span>Solar</span>', '1/5/2010 · room 1']);
        bk.innerHTML = rows.map((r, k) => `<p class="${eer && k === rows.length - 1 ? 'me ghost' : ''}"><span>${r[0]}</span><small>${r[1]}</small></p>`).join('') + '<p class="me new"><span>Solar</span><small>1/6/2011</small></p>';
      }];
    if (eer) L = L.concat([() => { F.classList.add('eer'); T.cg('eqx-trip-onsen-guestbook'); },
      { t: '(Solar looks at the line above hers.) Her name. Her hand: the way she loops the S, the way the r runs off the line. Dated a year ago last night. Room 1: the room she slept in.', red: true },
      { who: 'solar', m: 'serious', t: 'Who wrote this?' },
      { t: 'The old woman looks at the book a long time. “You did, dear. Last winter. You said you’d come back.” She closes the book gently and smiles, and does not open it again.' },
      () => { T.cg(null); F.classList.remove('eer'); }]);
    else L.push({ bg: 'eqx-trip-onsen-inn-day', t: 'The old woman bows them out into the snow. “Come back next winter.” Everybody says they will.' });
    L.push(() => F.querySelectorAll('.book').forEach(x => x.remove()));
    L.push({ stand: null, bg: 'eqx-trip-onsen-inn-day', sfx: 'steps-snow', t: 'The bus is waiting with its engine running. (Solar gets a window.) The inn goes behind the first bend, roof first, steam last, and then there’s only the road and the white.' }); // NEW (Dec 28)
    T.scene(F, L, () => T.card(F, { k: 'Trip complete', t: 'Down the <span>mountain</span>', p: 'The bus down. Everybody is asleep by the second bend.' /* NEW */ }, () => done(), 3200));
  }

  D.onsen = {
    id: 'onsen', title: 'The hot-spring inn', place: 'The hot-spring inn', music: 'trip', bg: 'eqx-trip-onsen-inn-day',
    cal: { from: '1/4', to: '1/6', place: 'The hot-spring inn', slots: ['early', 'after', 'evening', 'late'], note: 'Three days snowed in at a hot-spring inn in the mountains.' },
    /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ cast: ['mitsuru', 'akihiko', 'junpei', 'shinjiro', 'yukari', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    days: {
      '1/4': { early: ['depart', 'checkin'], after: ['plan1', 'tea'], evening: ['night1', 'bath', 'dinner', 'pong'], late: ['futons', 'slippers'] },
      '1/5': { early: ['breakfast', 'plan2'], after: 'snowfight', evening: ['down2', 'lanterns'], late: 'sleep2' },
      '1/6': { early: ['dawn', 'checkout'] }
    },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click); slippers and lanterns open on their own cards
      checkin: { k: 'Day 1 · Noon', t: 'The <span>genkan</span>' },
      plan1: { k: 'Day 1 · Afternoon', t: 'Snow on <span>everything</span>' },
      tea: { k: 'Day 1 · Four o’clock', t: 'The plum <span>room</span>' },
      night1: { k: 'Day 1 · Dusk', t: 'The <span>inn</span>' },
      bath: { k: 'Day 1 · Six o’clock', t: 'The outdoor <span>bath</span>' },
      dinner: { k: 'Day 1 · Seven o’clock', t: 'The red <span>trays</span>' },
      pong: { k: 'Day 1 · Nine o’clock', t: 'The game <span>room</span>' },
      futons: { k: 'Day 1 · Eleven o’clock', t: 'Lights <span>out</span>' },
      breakfast: { k: 'Day 2 · Morning', t: 'Snowed <span>in</span>' },
      plan2: { k: 'Day 2 · Morning', t: 'Nowhere to <span>be</span>' },
      snowfight: { k: 'Day 2 · Afternoon', t: 'The snow <span>garden</span>' },
      down2: { k: 'Day 2 · Half past seven', t: 'The path to the <span>river</span>' },
      sleep2: { k: 'Day 2 · Late', t: 'The last <span>night</span>' },
      dawn: { k: 'Day 3 · Dawn', t: 'The first <span>bath</span>' },
      checkout: { k: 'Day 3 · Check-out', t: 'The front <span>desk</span>' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), checkin, plan1: planPart(0), tea, night1, bath, dinner, pong, futons, slippers, breakfast, plan2: planPart(1), snowfight, down2, lanterns, sleep2, dawn, checkout }
  };
})();
