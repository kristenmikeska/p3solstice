/* Persona 3: Equinox · the beach (demo 103, mockups/equinox-ideas/trip-beach.html, ported Dec 2 2026; the engine is
   equinox/trips.js, whose header documents the data shape). Date (Kat's trip pacing, Dec 19: late July; moved to Thu 7/22, the first full day of the summer break, so it sits before the 7/26 full moon and the week after it: 7/27's hunt, 7/31's wake): a day trip down the coast, farther
   than Port Island (Port Island's beach was Golden Week; Chaewon's birthday is there 8/1); afternoon and evening, home before
   the late night. Who comes: the dorm and the friends Solar has met, each if around (trips.js `around`), Haechan with them.
   Set up by texts.js eq-0717-dorm (Junpei's plan in the dorm chat, the Saturday before). Declinable: the morning's invitation has "(Stay home this time.)", which gives the day back (the calendar drops the trip).
   The day:   7/22  early    depart (title card, the invitation)
                   after    arrive + plan (the planner: midday, afternoon) + volley + melon
                   evening  dusk (the last sparkler, the rare footprints, the night train home)
                   late     the plain bedtime (nothing of the trip)
   Ported as the demo plays, with: the date and place words (7/22, "down the coast"), the morning slot now "Midday", pick
   lists filtered by who came, the watermelon liar (Kat, Dec 2: seeded random from who came, weighted to Junpei; a fresh roll
   each playthrough, so the rare voice can come back in NG+ too), ♪ (planner picks +1, the volleyball partner +1 on a win, the
   honest shouter +1 on a split, the sparkler pick +2 and +1 more when dating them).
   Art in use (EQX_TRIPS.beach): every background (prints and ankledeep for the rare), every sheet (walk, idle, volley, melon),
   the beach kit, volleyball, watermelon, sparkler, splash and prints effects, the blindfold, title card and badges; CGs
   beachhouse-cg, pier-cg, volleyball, watermelon, dusk-haechan, dusk-jungwon, dusk-minji, dusk-jihoon (art batch 223b, Dec 4:
   Jihoon is a sparkler pick now, with NEW lines); (art batch 225a, Dec 4) dusk-friends (Hanni or Yunjin) and the rare
   ankledeep-cg. No placeholders left.
   Art batch 239 (Dec 11): Yukari's, Junpei's and Akihiko's beach walk / idle sheets (the planner's walk-in and rest), Yukari and
   Junpei in the watermelon crowd. Art batch 245 (Dec 13; EQUINOX-ART-TODO 73B, Kat's trip groups): Junpei and Akihiko play the
   other side of the net on their volley sheets (mirrored; the drawn figures only if a sheet is missing); Akihiko stands in
   the watermelon crowd (idle); Junpei holds out a slice on a win and Yukari has the blindfold and stick on a miss (their
   melon sheets, cells 4 and 0). Yukari's melon sheet also has a sparkler (cell 5), unused: she isn't a sparkler pick.
   New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`). New stretches (all NEW, each line only if its speaker came; trips.js `beat`):
     7/22  early    depart + train (the noon train down the coast)
           after    arrive (the beach house, the umbrella, sunscreen: one pick, no ♪) + plan (some picks have lines more:
                    `more`) + lunch (the beach house deck) + volley + melon
           evening  golden (six o'clock, the beach emptying) + dusk (the last train home has a few lines more)
   Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};

  const PLAN = { title: 'The beach · <span>day plan</span>', sub: 'Summer break · 7/22', slots: [
    { k: 'Midday', q: 'The sand’s already hot.', places: [
      { n: 'The water', s: 'swim out to the buoys', bg: 'eqx-trip-beach-morning', walk: { h: 46, y: 12, x: 34, gap: 12 }, ic: 0, who: ['haechan', 'minji', 'akihiko', 'junpei'], lines: {
        haechan: 'He swims out past the buoys and dares her to follow. She does. He pretends to drown, badly, and she lets him.',
        minji: 'Minji races her to the buoy and back. Then again. Then again. Minji does not lose three times in a row.',
        akihiko: 'Akihiko times their laps with his waterproof watch and gives her notes. Very good notes.',
        junpei: 'Junpei loses his sunglasses in the first wave and spends the morning looking for them.', _: '' },
        sfx: 'steps-grass', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'happy', t: 'You were supposed to save me. That’s the whole bit.' },
            { t: 'She dunks him. He comes up laughing with his hair in his eyes and salt on his lashes, and for a second neither of them is treading water very well.' },
            { dating: 'haechan', t: 'Past the buoys nobody on the beach is more than a dot. He kisses her there, slow, tasting of the sea, one arm hooked over the buoy rope so neither of them has to think about swimming.' }],
          minji: [{ who: 'minji', m: 'happy', t: 'Best of seven.' },
            { t: 'By the fifth Solar is swimming on spite alone. Minji waits at the buoy with her arms folded on it, not even out of breath, looking delighted.' }] } },
      { n: 'The shallows', s: 'rock pools, crabs, the tide going out', bg: 'eqx-trip-beach-pools', walk: { h: 50, y: 8, x: 34, gap: 12 }, ic: 1, who: ['fuuka', 'hanni', 'ken', 'koromaru'], lines: {
        fuuka: 'Fuuka names every creature in the pools and then apologizes to each one for the shadow she casts.', // Dec 13 2026 (Kat's answers) (American spelling)
        hanni: 'Hanni finds a crab, names it, and makes Solar swear to visit it again before they leave.',
        ken: 'Ken finds a starfish and holds it so carefully it’s like he’s holding someone’s hand.',
        koromaru: 'Koromaru digs a hole the size of Koromaru and sits in it, very pleased, for an hour.', _: '' },
        sfx: 'steps-concrete', more: { // NEW (Dec 28)
          hanni: [{ who: 'hanni', m: 'happy', t: 'Gerald. He’s a Gerald. Look at his little responsible face.' }, { t: 'Gerald goes sideways under a rock. Hanni salutes.' }],
          koromaru: [{ who: 'koromaru', m: 'happy', t: '(He lets Solar sit on the edge of the hole. Not in it. The hole is his.)' }] } },
      { n: 'The beach house', s: 'shade, shaved ice, a fan', bg: 'eqx-trip-beach-beachhouse', walk: { h: 52, y: 8, x: 40, gap: 12 }, ic: 2, cg: { n: 'eqx-trip-beach-beachhouse-cg', who: ['hyein', 'yunjin', 'jihoon'] }, who: ['hyein', 'yunjin', 'jihoon'], m: 'happy', lines: {
        hyein: 'Hyein orders shaved ice in a flavor that isn’t on the menu, and somehow gets it.', // Dec 13 2026 (Kat's answers) (American spelling)
        yunjin: 'Yunjin finds the beach house karaoke machine. The beach house regrets having one.',
        jihoon: 'Jihoon reads in the shade, and every time she looks over he’s on the same page.', _: '' },
        sfx: 'steps-wood', more: { // NEW (Dec 28)
          jihoon: [{ who: 'jihoon', m: 'smirk', t: 'It’s a good page. I’m thinking about it.' },
            { t: 'She sits down in the shade beside him. He gives her half the bench and one earbud, and doesn’t turn the page for another ten minutes.' },
            { dating: 'jihoon', t: 'When the fan turns away he tips her chin up with the corner of the book and kisses her, unhurried, then goes back to the same page with the smuggest face on the coast.' }],
          yunjin: [{ who: 'yunjin', m: 'happy', t: 'Duet! Wifey, you’re the high part. There’s no low part. We’re both the high part.' }] } }] },
    { k: 'Afternoon', q: 'The hottest part of the day.', places: [
      { n: 'Sandcastle', s: 'the big one, with a moat', bg: 'eqx-trip-beach-afternoon', walk: { h: 46, y: 12, x: 34, gap: 12 }, ic: 3, who: ['jungwon', 'aigis', 'yukari'], lines: {
        jungwon: 'Jungwon draws plans in the sand first. Real plans. The castle has a council chamber.',
        aigis: 'Aigis builds the walls perfectly straight and then, very gently, lets the tide take them.',
        yukari: 'Yukari’s tower is taller than Solar’s and she wants that written down somewhere.', _: '' },
        sfx: 'steps-grass', more: { // NEW (Dec 28)
          jungwon: [{ who: 'jungwon', m: 'neutral', t: 'This is your wing. I’ve given you the tower with the view. It seemed correct.' },
            { t: 'She digs the moat. He lines it with shells, largest to smallest, and when a wave takes the first wall he only nods, like a man whose minutes have been approved.' },
            { dating: 'jungwon', t: 'She writes both their names on the gate with a stick. He looks at it for a long time and then, very seriously, adds the date.' }] } },
      { n: 'The pier', s: 'jumping off the end', bg: 'eqx-trip-beach-pier', walk: { h: 48, y: 12, x: 52, gap: 12, from: 'right' }, ic: 4, cg: { n: 'eqx-trip-beach-pier-cg', who: ['haechan', 'junpei', 'hanni'] }, who: ['haechan', 'junpei', 'hanni'], lines: {
        haechan: 'He jumps first and yells up that it’s warm. It is not warm. She jumps anyway, holding his hand.',
        junpei: 'Junpei does a cannonball, then a worse cannonball, then a cannonball that the lifeguard whistles at.',
        hanni: 'Hanni counts to three and jumps on two, dragging Solar with her, both of them screaming.', _: '' },
        sfx: 'run-wood', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'happy', t: 'Again. I’ll go slower this time, so you can admire the form.' },
            { t: 'They go off the end four more times. He doesn’t let go of her hand on any of them, including the one where it would have been easier to.' }] } },
      { n: 'Under the umbrella', s: 'sunscreen, cards, a nap', bg: 'eqx-trip-beach-afternoon', walk: { h: 46, y: 12, x: 34, gap: 12 }, ic: 5, who: ['mitsuru', 'minji', 'fuuka'], m: 'neutral', lines: {
        mitsuru: 'Mitsuru plays cards like she’s negotiating a merger. She wins. She looks almost guilty about it.',
        minji: 'Minji falls asleep on Solar’s shoulder and wakes up with a sunburn in the exact shape of the shoulder.',
        fuuka: 'Fuuka reads aloud from a paperback, and Solar falls asleep somewhere in chapter two.', _: '' },
        more: { // NEW (Dec 28)
          minji: [{ who: 'minji', m: 'neutral', t: 'Don’t tell anyone I fell asleep. …You stayed that still for an hour?' },
            { t: 'Solar’s arm is dead to the elbow. She says it was nothing. Minji presses the white mark on her own sunburn and almost smiles.' }] } }] }] };

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-beach-morning', 'brightness(.8)');
    T.card(F, { k: 'Equinox · 7/22 · summer break', t: 'The <span>beach</span>', p: 'Half the dorm, plus everyone they could fit on the train.', art: T.uiSrc('ui-card') }, () => { // Dec 13 2026 (review) (Fuuka, Aigis, Mitsuru, Ken and Shinjiro are not on the beach roster)
      let stay = false;
      T.scene(F, [{ t: 'The group chat has been going since seven: the beach down the coast, whoever can get away, the noon train, bring a towel. Is Solar coming?' /* NEW */, // Dec 13 2026 (review) (not the whole dorm (see the roster))
        pick: [{ t: '(Grab a towel and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        done();
      });
    }, 2600);
  }
  /* NEW (Dec 28): the noon train; the beach house and the umbrella (sunscreen: one pick, no ♪); lunch; six o'clock */
  function train(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-train-car-inside', 'brightness(.95)');
    T.say([
      { k: '7/22 · Noon<small>The coast line</small>', sfx: 'door-close', t: 'The noon train is all beach bags. (Solar gets a window.) The city thins out into laundry and rice fields and then, between two tunnels, there’s the sea, like somebody turned a light on.' },
      { who: 'junpei', m: 'happy', t: 'I brought a watermelon. It’s got its own seat. Don’t look at me, it paid.' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'You carried a watermelon across Iwatodai. In July.' },
      { who: 'akihiko', m: 'neutral', t: 'It’s a six-kilometer shoreline. I looked it up. We could run it before lunch.' },
      { need: 'akihiko', t: 'Nobody answers him. It’s the kindest thing anybody could do.' },
      { who: 'hanni', m: 'happy', t: 'SEA. Everybody, left side! SEA!' },
      { need: 'hanni', t: 'The whole car leans left. A grandmother across the aisle leans too.' },
      { who: 'hyein', m: 'neutral', t: 'I packed three swimsuits. I’ll decide when I see the light.' },
      { who: 'jihoon', m: 'smirk', t: 'I burn. I’m telling everyone now. I go from this to a lobster with nothing in between.' },
      { who: 'jungwon', m: 'neutral', t: 'I’ve brought a first-aid kit, two kinds of sunscreen and a tide table. …It’s a normal amount.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'He brought a tide table. I brought me. You’re welcome, everybody.' },
      { who: 'minji', m: 'neutral', t: 'Swap seats with me at the next tunnel. I want the sea coming in on the lens.' },
      { who: 'yunjin', m: 'happy', t: 'Road trip song! …It’s a train. Train trip song!' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru has his nose pressed to the gap under the window, taking the whole coast in at once.)' },
      { bg: 'eqx-trip-beach-morning', filter: 'brightness(.9)', sfx: 'steps-concrete', t: 'The station is one platform and a vending machine. The air tastes of salt and hot tar, and the path down is full of people walking the way you only ever walk toward water.' }
    ], () => done());
  }
  const SCREEN = {
    haechan: [{ who: 'haechan', m: 'smirk', t: 'Turn around. I’m a professional. I’ve done at least one back before, and it was mine.' },
      { t: 'His hands are warm and he takes his time, and he writes something between her shoulder blades with one finger that she can’t read.' },
      { who: 'haechan', m: 'smirk', t: 'It says property of the sun. Legally, you can’t burn now.' },
      { dating: 'haechan', t: 'He ties her strap back where it was himself, slowly, and kisses the top of her spine above the knot, once, where anybody could see and nobody happens to.' }],
    jungwon: [{ who: 'jungwon', m: 'flustered', t: 'Of course. I’ll— yes. Evenly. I’ll be even about it.' },
      { t: 'He is extremely even about it. He does it like he’s been asked to restore a painting. His ears burn before anything else on the beach does.' },
      { dating: 'jungwon', t: '“You missed a spot,” she says. He hasn’t. He does it again anyway, slower, and says “Sorry,” and isn’t.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Hold your hair up.' },
      { t: 'She’s quick and thorough, like she’s done it a hundred times. Then her thumbs stay a second at the back of Solar’s neck, working out a knot that was none of the sunscreen’s business.' },
      { dating: 'minji', t: 'She leans in and says “Done” right against her ear, which isn’t how the word is usually said, and Solar forgets what to do with her arms.' }],
    jihoon: [{ who: 'jihoon', m: 'smirk', t: 'Finally, a job I’m qualified for. I’ve been burnt everywhere a person can be.' },
      { t: 'He does it carefully, like the opposite of a joke. Then he draws a smiley face in what’s left and says she’ll thank him when it tans in.' },
      { dating: 'jihoon', t: 'She gets him back: two handfuls, his shoulders, slowly. He goes quiet halfway through a sentence and stays quiet, which she counts as a win.' }] };
  function arrive(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-beach-beachhouse', 'brightness(.95)');
    const list = Object.keys(SCREEN).filter(T.came);
    const pick = list.map(w => ({ t: T.name(w), go: T.beat(T.duo(SCREEN[w])) }));
    pick.push({ t: '(Do her best alone.)', go: [{ t: 'She gets most of it. The rest she’ll find out about tomorrow.' }] });
    T.say([
      { k: 'Midday<small>The beach house</small>', sfx: 'steps-wood', t: 'The beach house is a deck on stilts with a tin roof, lockers that don’t lock, and a radio playing last summer’s songs. Everybody changes in shifts.' },
      { who: 'yukari', m: 'neutral', t: 'Nobody look at my tan lines. I don’t have any yet. That’s the problem.' },
      { who: 'junpei', m: 'happy', t: 'Ta-da! …What. They’re lucky trunks.' },
      { who: 'akihiko', m: 'neutral', t: 'Stretch first. Cold muscles tear. …Why does nobody ever stretch.' },
      { who: 'hanni', m: 'happy', t: 'Umbrella! The umbrella goes in the BEST sand! I’ll know it when I feel it!' },
      { stand: null, sfx: 'thud', t: 'The umbrella goes in on the third try. The towels go down around it like petals. Somebody has already lost a sandal.' },
      { sfx: 'cloth', t: 'The sunscreen goes around. Solar can reach everything but the middle of her back.', pick },
      { stand: null },
      { who: 'koromaru', m: 'neutral', t: '(Koromaru has claimed the only shade under the deck and is not accepting visitors.)' },
      { stand: null, t: 'From the deck the sea looks close enough to step onto. The far end of the beach is empty, all the way down to the rocks. Nobody has put a towel past the last lifeguard flag, and nobody says why.' }
    ], () => done());
  }
  function lunch(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-beach-beachhouse', 'brightness(.9)');
    T.say([
      { k: 'Two o’clock<small>The beach house</small>', sfx: 'plate', t: 'Lunch is yakisoba off paper plates on the beach house deck, everybody dripping on the boards. The fan turns. The ketchup bottle is shaped like a tomato.' },
      { who: 'junpei', m: 'happy', t: 'Curry and ramen and yakisoba. I’m doing all three. It’s called a trifecta.' },
      { who: 'akihiko', m: 'neutral', t: 'Which one has the most protein? …I’ll have two of that.' },
      { who: 'yukari', m: 'neutral', t: 'Somebody sit on my towel so it doesn’t blow away. Not you. You’re wet.' },
      { who: 'hyein', m: 'happy', t: 'This shaved ice is green tea and condensed milk, and it is the only thing I have ever loved.' },
      { who: 'yunjin', m: 'happy', t: 'The karaoke machine and I have an understanding now. It’s afraid of me.' },
      { who: 'jungwon', m: 'neutral', t: 'The tide turns at a quarter past four. I only mention it because of the castle.' },
      { who: 'hanni', m: 'happy', t: 'I’m going back for Gerald after lunch. Don’t ask who Gerald is. You’ll meet him.' },
      { who: 'jihoon', m: 'smirk', t: 'I’m in the shade. I’m staying in the shade. Send postcards.' },
      { who: 'minji', m: 'neutral', t: 'The salt’s dried on your shoulders. You look frosted. Don’t wipe it off.' },
      { who: 'haechan', m: 'smirk', t: 'You’ve got sand on your face. Other side. Other— come here.' },
      { need: 'haechan', keep: true, t: 'He brushes it off her cheekbone with his thumb and inspects the result like a jeweler.' },
      { need: 'haechan', dating: 'haechan', keep: true, t: 'Then he licks the salt off his thumb, looking right at her, and goes back to his noodles as if nothing happened. Nothing did. She has to drink a whole glass of water.' },
      { stand: null, sfx: 'glass', t: 'Somebody opens a round of ramune, and all the marbles rattle down at once.' }
    ], () => done());
  }
  const NEAR = { // a partner in the last of the light, one line each (only when they're together)
    haechan: 'Haechan is lying with his head on her stomach, eyes shut, one hand keeping her ankle where it is. Every time she breathes his head goes up and down. He says it’s the best boat he’s ever been on.',
    jungwon: 'Jungwon has fallen asleep sitting up, very correctly, and tips against her shoulder by degrees. She doesn’t move for twenty minutes.',
    minji: 'Minji is drawing on the inside of Solar’s wrist with a wet finger, the same shape over and over. It dries before Solar can read it.',
    jihoon: 'Jihoon’s nose has gone pink. She tells him. He says she ought to kiss it better, as a joke, and then goes very still when she does.' };
  function golden(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-beach-afternoon', 'brightness(.75) sepia(.35)');
    const L = [
      { k: 'Six o’clock<small>The beach, emptying</small>', sfx: 'steps-grass', t: 'The families go first, then the lifeguard, who takes his flag with him. By six the beach belongs to whoever’s left, and the light has gone thick and orange and slow.' },
      { who: 'yukari', m: 'neutral', t: 'I’m not moving. Somebody carry the sea closer.' },
      { who: 'akihiko', m: 'neutral', t: 'Good day. Everyone drink water. I mean it.' },
      { who: 'hanni', m: 'surprised', t: 'I have sand in my EARS. How. I didn’t even put my ears in.' },
      { who: 'jungwon', m: 'neutral', t: 'The castle’s gone. I watched it go. It was very orderly about it.' },
      { who: 'minji', m: 'neutral', t: 'Golden hour. Everybody look that way. No— not at me. Look at nothing.' }];
    const lv = T.love(); if (lv && NEAR[lv]) L.push({ t: NEAR[lv] }); // one partner only (she may be with several)
    L.push(
      { who: 'junpei', m: 'neutral', t: 'Hey. Is it just me, or is it way quieter than it should be? Like, where’d the gulls go?' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'Don’t start.' },
      { who: 'hyein', m: 'neutral', t: 'There’s a kid’s bucket down by the water. Nobody came back for it.' },
      { need: 'hyein', t: 'It’s red. The tide lifts it and sets it down, lifts it and sets it down, the way you’d rock something to sleep.' },
      { who: 'koromaru', m: 'neutral', t: '(Koromaru stands at the tide line and barks at the water. Just once. Then he comes back and lies down across Solar’s feet.)' },
      { stand: null, t: 'The sun touches the sea and starts to go in.' });
    T.say(L, () => done());
  }
  function eachSlot(T, d) {
    const c = d.place.cg;
    if (c && d.who && c.who.indexOf(d.who) >= 0 && T.cg(c.n) === 'cg') { const w = T.F.querySelector('.walkers'); if (w) w.remove(); }
    else { T.cg(null); T.walkIn(d); }
  }
  function plan(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-beach-morning', 'brightness(.8)');
    const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => eachSlot(T, d),
      slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.scene(F, [{ bg: 'eqx-trip-beach-morning', k: 'Midday<small>Down the coast</small>', t: '(Solar kicks off her sandals at the top of the steps.) The sea is flat as a plate and the sand is already hot. We have the whole afternoon.' }], () => {
      T.planner(F, cfg, () => { T.cg(null); const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
    });
  }

  /* ── 2 · volleyball ── */
  function volley(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-beach-court', 'brightness(.8)');
    const list = T.only(['haechan', 'hanni', 'minji', 'jungwon'], ['yunjin', 'hyein', 'yukari', 'fuuka']);
    s.picks.partner = list[0];
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.partner = w; } }));
    T.scene(F, [{ who: 'junpei', m: 'happy', t: 'Two on two! Me and Senpai versus you and— who’s your partner? Pick fast, the sand’s burning my feet.', stand: { id: 'junpei', m: 'happy' }, pick }, { stand: null }], () => {
      T.card(F, { k: 'First to five', t: 'Beach <span>volleyball</span>', p: 'Click or Space as the red ring closes on the dashed one: once to receive, once to spike.' }, () => playVB(T, done), 2600);
    });
  }
  function playVB(T, done) {
    const F = T.F, g = T.now(), V = T.dyn(F, 'vb'), partner = T.st.picks.partner;
    let me = 0, them = 0, pend = null, over = false;
    V.innerHTML = '<i class="ln"></i><i class="net"></i>';
    // (Dec 28, Kat: the players were too small for the court): everyone drawn K x the walk scale, feet where they were; the
    // ball's heights, the rings and the drawn net grow with them from the court's floor line (84%), so the hits still meet hands
    const K = 1.4, KH = T.H() * K, Y = v => 84 - (84 - v) * K;
    { const nt = V.querySelector('.net'); nt.style.top = `${Y(44)}%`; nt.style.height = `${78 - Y(44)}%`; }
    function player(x, y, id, cls) { const p = T.el('div', `vp ${cls || ''}`, '<i class="bd"></i><i class="hd"></i>', V); p.style.left = `${x}%`; p.style.top = `${y}%`; p.querySelector('.hd').style.backgroundImage = `url(${T.face(id, 'happy')})`; return p; }
    const aS = T.actor(V, 'solar', 'volley', 24, 84, { h: KH }), aP = T.actor(V, partner, 'volley', 38, 79, { h: KH });
    const pS = aS ? aS.el : player(24, 66, 'solar', 'me'), pP = aP ? aP.el : player(38, 60, partner);
    // art batch 245 (Dec 13): Junpei's and Akihiko's beach volley sheets (section 73) on the far side of the net, mirrored to
    // face Solar (0 ready, 1 receive, 4 the serve / hit, 5 the dive); the drawn figure stays for either without one
    const aA = T.actor(V, 'junpei', 'volley', 64, 79, { left: true, h: KH }), aB = T.actor(V, 'akihiko', 'volley', 78, 84, { left: true, h: KH });
    const pA = aA ? aA.el : player(64, 60, 'junpei', 'sub'), pB = aB ? aB.el : player(78, 66, 'akihiko', 'sub');
    function hop(p) { p.classList.remove('jump'); void p.offsetWidth; p.classList.add('jump'); }
    const move = (a, p, i, ms) => { if (a) a.pose(i, ms); else hop(p); };
    const VBP = T.prop('volleyball'), bc = VBP ? T.cellEl(V, VBP, 0, 50, 50, { mid: true, cls: 'vball' }) : null;
    const ball = bc ? bc.el : T.el('i', 'ball', null, V), sh = T.el('i', 'shadow', null, V);
    if (bc && !T.RM.matches) T.loop((dt, t) => { if (!V.isConnected) return false; bc.set(Math.floor(t / 70) % 6); });
    const hud = T.dyn(F, 'hud', `<span class="t">Beach volleyball<small>Solar &amp; ${T.name(partner)} vs Junpei &amp; Akihiko</small></span><span class="s"><b data-vs>0 – 0</b></span>`);
    const sc = () => { hud.querySelector('[data-vs]').textContent = `${me} – ${them}`; };
    function arc(a, b, h, dur, cb) {
      const t0 = performance.now(); a = [a[0], Y(a[1])]; b = [b[0], Y(b[1])]; h *= K;
      T.loop(() => {
        const k = Math.min(1, (performance.now() - t0) / (T.RM.matches ? Math.min(dur, 300) : dur));
        const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - h * 4 * k * (1 - k);
        ball.style.left = `${x}%`; ball.style.top = `${y}%`; sh.style.left = `${x}%`; sh.style.top = `${a[1] + (b[1] - a[1]) * k + 14}%`;
        if (k >= 1) { if (cb) cb(); return false; }
      });
    }
    const sand = (x, y) => T.burst(V, 'fx-splash', 0, 2, x, y);
    function judge(x, y, t, c) { y = Y(y); const j = T.el('span', `judge ${c || ''}`, t, V); j.style.left = `${x}%`; j.style.top = `${y}%`; setTimeout(() => j.remove(), 800); }
    function ringAt(x, y, dur, cb) {
      const y0 = y; y = Y(y);
      const r = T.el('div', 'ring', '<i class="tg"></i><i class="sh"></i>', V); r.style.left = `${x}%`; r.style.top = `${y}%`;
      const s = r.querySelector('.sh'), t0 = performance.now(), Dd = dur;
      pend = () => { const k = (performance.now() - t0) / Dd, e = Math.abs(1 - k); fin(e < 0.09 ? 'perfect' : e < 0.22 ? 'good' : 'miss'); };
      function fin(res) { if (!pend) return; pend = null; r.remove(); judge(x, y0 - 8, res === 'perfect' ? 'Perfect!' : res === 'good' ? 'Good' : 'Miss', res === 'perfect' ? 'p' : res === 'miss' ? 'm' : ''); cb(res); }
      T.loop(() => {
        if (!pend) return false;
        const k = (performance.now() - t0) / Dd; s.style.transform = `scale(${Math.max(0.4, 3 - 2 * k)})`;
        if (k > 1.25) { fin('miss'); return false; }
      });
    }
    const press = () => { if (T.alive(g) && pend && !over) pend(); };
    V.addEventListener('pointerdown', press);
    T.onKey(e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(); } });
    T.skippable(() => { over = true; pend = null; end(true); });
    function point(mine) {
      if (over) return;
      if (mine) me++; else them++; sc();
      T.toast(F, mine ? 'Point · Solar' : 'Point · Junpei', !mine);
      if (me >= 5 || them >= 5) { over = true; T.later(900, () => end()); return; }
      T.later(1100, serve);
    }
    function serve() { if (over) return; if (aS) aS.show(0); if (aP) aP.show(0); if (aA) aA.show(0); move(aB, pB, 4, 520); arc([78, 50], [24, 58], 40, 1100); ringAt(24, 58, 1100, receive); }
    function receive(res) {
      if (res === 'miss') { if (aS) { aS.show(5); sand(28, 84); } arc([24, 58], [18, 82], 6, 380, () => { sand(18, 84); point(false); }); return; }
      if (aS) aS.pose(1, 450);
      arc([24, 58], [38, 46], 26, 650, () => { if (aP) aP.pose(2, 700); else hop(pP); arc([38, 46], [44, 40], 30, 800); ringAt(44, 40, 800, spike); });
      pS.style.left = '40%';
    }
    function spike(res) {
      if (aS) { aS.show(3); T.later(140, () => aS.pose(4, 520)); } else hop(pS);
      T.later(700, () => { pS.style.left = '24%'; });
      if (res === 'miss') { arc([44, 40], [46, 80], 3, 400, () => { sand(46, 84); point(false); }); return; }
      if (res === 'perfect') { T.fx(F, 'shake'); if (aB) T.later(200, () => aB.pose(5, 700)); const lx = 72 + Math.random() * 12; arc([44, 40], [lx, 84], -4, 300, () => { sand(lx, 86); point(true); }); return; }
      arc([44, 40], [64, 62], 4, 420, () => {
        if (Math.random() < 0.25) { judge(64, 52, 'Out of reach!', 'p'); if (aA) aA.pose(5, 700); point(true); return; }
        move(aA, pA, 1, 450); arc([64, 62], [24, 58], 34, 1000); ringAt(24, 58, 1000, receive);
      });
    }
    sc(); T.later(500, serve);
    function end(skipped) {
      T.skippable(null);
      const win = !skipped && me > them;
      if (win) T.bond(partner, 1);
      V.remove();
      const say = { haechan: win ? 'Told you. Best team on the beach. Second best is whoever’s second, I don’t care.' : 'We let them win. That was strategy. Don’t look at me like that.',
        hanni: win ? 'WE’RE CHAMPIONS. Of this beach. Of this one afternoon. Forever.' : 'Rematch. After lunch. I’m not even mad. I’m a little mad.',
        minji: win ? 'Good spikes. You hit like you’re angry at it.' : 'Next time I take the front.',
        jungwon: win ? 'I want it noted I didn’t fall over once.' : 'I fell over four times. I counted. Don’t tell the council.' }[partner];
      const L = [T.cgLine('eqx-trip-beach-volleyball'),
        { t: win ? '(Solar lands on her back in the sand and stays there, laughing.) Five! That’s five! Somebody write it down!' : '(Solar lies face down in the sand where the last ball beat her.) I’m staying here. Bury me. Tell the tide I tried.' },
        T.cgLine(null)];
      if (say) L.push({ stand: { id: partner, m: win ? 'happy' : 'sad' }, who: partner, m: win ? 'happy' : 'sad', t: say });
      L.push({ stand: { id: 'akihiko', m: win ? 'competitive' : 'happy' }, who: 'akihiko', m: win ? 'competitive' : 'happy', t: win ? 'Good match. We go again tomorrow at six. Bring water.' : 'Not bad. Your timing’s getting there.' }, { stand: null });
      T.scene(F, L, () => { hud.remove(); done({ won: win, grade: win ? 'A' : 'B', score: [me, them] }); });
    }
  }

  /* ── 3 · the watermelon split ── */
  // the shouters: Hanni always right, the liar always "forward", Haechan hot and cold, Minji once and exact. The liar (Kat,
  // Dec 2) is a seeded pick from who came, weighted to Junpei; whoever it is takes the liar's spot, and Junpei, if he isn't the
  // liar, takes the role it left (or sits this one out).
  const ROLES = [{ id: 'hanni', at: [6, 30], honest: 1 }, { id: 'junpei', at: [62, 18], liar: 1 }, { id: 'haechan', at: [70, 56], hot: 1 }, { id: 'minji', at: [8, 64], once: 1 }];
  function seeded(str) { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1000003; const v = Math.sin(h) * 10000; return v - Math.floor(v); }
  function voicesFor(T) {
    const s = T.st;
    const pool = ['junpei', 'hanni', 'haechan', 'minji', 'yunjin', 'hyein', 'jungwon', 'jihoon', 'yukari', 'akihiko'].filter(T.came);
    if (!s.picks.liar) {
      const wt = pool.map(id => (id === 'junpei' ? 4 : 1)), tot = wt.reduce((a, b) => a + b, 0);
      let r = seeded(`${window.FemcGame.S.runId || ''}|melon`) * tot, liar = pool[0] || 'junpei';
      for (let i = 0; i < pool.length; i++) { r -= wt[i]; if (r < 0) { liar = pool[i]; break; } }
      s.picks.liar = liar;
    }
    const liar = s.picks.liar;
    let v = ROLES.map(r => Object.assign({}, r));
    if (liar !== 'junpei') {
      const own = v.find(r => r.id === liar), jp = v.find(r => r.liar);
      if (own) own.id = 'junpei'; jp.id = liar;
    }
    v = v.filter(r => T.came(r.id));
    if (!v.some(r => r.honest)) { const sub = T.only(['yukari', 'hyein', 'fuuka'], [])[0]; if (sub) v.unshift({ id: sub, at: [6, 30], honest: 1 }); }
    return v;
  }
  function melon(T, done) {
    const F = T.F, lead = T.only(['yukari', 'hanni'], ['hyein'])[0] || 'yukari';
    T.card(F, { k: 'Late afternoon', t: 'Watermelon <span>split</span>', p: 'Blindfolded, spun three times, a stick in her hands.' }, () => {
      T.setBg(F, 'eqx-trip-beach-afternoon', 'brightness(.85)');
      T.scene(F, [
        { who: lead, m: 'happy', t: 'Okay! Blindfold on. Spin her— one, two, three— ', stand: { id: lead, m: 'happy' } },
        { sfx: 'cloth', stand: null, t: '(Solar holds still while the red cloth goes over her eyes and somebody puts a stick in her hands.) Okay. Okay. The sand is spinning. Which way is the sea?' }], () => playWM(T, done));
    }, 1600);
  }
  function playWM(T, done) {
    const F = T.F, g = T.now(), eer = T.eer, W = T.dyn(F, 'wm'), VOICES = voicesFor(T);
    let x = 0, y = 0, swings = 3, steps = 0, fin = false, seaCalls = 0; const said = {};
    const mx = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.floor(Math.random() * 2)), my = 3 + Math.floor(Math.random() * 2);
    const BF = T.uiSrc('ui-blindfold');
    W.innerHTML = `<i class="cloth"></i>${BF ? `<i class="bf" style="background-image:url(${BF})"></i>` : ''}<i class="water"></i><i class="melon"></i><i class="solar"></i><i class="stick"></i><span class="steps">Blindfolded · 0 steps · 3 swings</span>`;
    if (BF) W.classList.add('bfon');
    const bar = T.dyn(F, 'mbar', '<button type="button" class="fb k" data-d="l">←</button><button type="button" class="fb k" data-d="u">↑</button><button type="button" class="fb k" data-d="d">↓</button><button type="button" class="fb k" data-d="r">→</button><button type="button" class="fb" data-d="s">Swing!</button>');
    const hud = T.dyn(F, 'hud', '<span class="t">Watermelon split<small>Arrows to step · Enter to swing · listen</small></span><span class="s"><b data-sw>3</b><small>swings</small></span>');
    const WMP = T.prop('watermelon'); let mel = null, me = null, SX = 50, SY = 80; const crowd = {};
    function voice(v, txt) {
      const n = T.el('div', `voice${v ? '' : ' sea'}`, `${v ? `<i style="background-image:url(${T.face(v.id, 'happy')})"></i>` : '<i></i>'}<span>${txt}</span>`, W);
      const at = v ? v.at : [38, 4]; n.style.left = `${at[0]}%`; n.style.top = `${at[1]}%`; setTimeout(() => n.remove(), 1800);
    }
    function hint() {
      const dx = mx - x, dy = my - y, d = Math.hypot(dx, dy);
      const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'Left!' : 'Right!') : (dy > 0 ? 'Forward!' : 'Back, back!');
      const pool = VOICES.filter(v => !(v.once && said.once));
      if (!pool.length) return;
      const a = pool[Math.floor(Math.random() * pool.length)], b = pool[Math.floor(Math.random() * pool.length)];
      [a, b].filter((v, i, arr) => arr.indexOf(v) === i).forEach((v, k) => {
        T.later(k * 380, () => {
          if (v.honest) voice(v, d < 1 ? 'STOP! Swing!!' : dir);
          else if (v.liar) voice(v, 'Forward! Trust me!');
          else if (v.hot) voice(v, d < 1 ? 'You’re on fire. Swing.' : d < 2.2 ? 'Warmer…' : d < 3.5 ? 'Lukewarm. Like your jokes.' : 'Freezing. Arctic. Turn around.');
          else if (v.once) { said.once = 1; voice(v, `${Math.abs(dx) ? `${Math.abs(dx)}${dx < 0 ? ' left' : ' right'}, ` : ''}${dy > 0 ? `${dy} forward.` : 'stop.'}`); }
        });
      });
      if (eer && steps >= 2) { seaCalls++; T.later(900, () => { voice(null, seaCalls > 2 ? 'Keep going. Nearly.' : 'Here. Forward. Here.'); F.classList.toggle('eer', seaCalls > 1); }); }
    }
    const upd = () => { W.querySelector('.steps').textContent = `Blindfolded · ${steps} steps · ${swings} swings`; hud.querySelector('[data-sw]').textContent = swings; };
    function step(d) {
      if (fin || !T.alive(g)) return;
      if (d === 's') return swing();
      x += d === 'l' ? -1 : d === 'r' ? 1 : 0; y += d === 'u' ? 1 : d === 'd' ? -1 : 0; steps++; upd();
      T.fx(F, 'shake');
      if (eer && y >= 6) return sea();
      hint();
    }
    function reveal(cl) {
      W.classList.add('off'); T.setBg(F, 'eqx-trip-beach-afternoon', 'brightness(.85)');
      // (Dec 28, Kat: people too small, some standing in the sea): the steps laid out on the sand between the bench and the
      // water's edge (5% a step up the screen, held on the sand), everyone sized by how far back they stand
      const onSand = v => Math.max(64, Math.min(96, v)), HT = top => T.persp(top, [97, T.PHONE.matches ? 36 : 52], [62, T.PHONE.matches ? 16 : 22]);
      SX = 50 + x * 8; SY = onSand(90 - y * 5); const MX = 50 + mx * 8, MY = onSand(90 - my * 5);
      const KIT = T.prop('beachkit');
      if (KIT) { T.cellEl(W, KIT, 0, 86, 70, { own: true, cls: 'kit', h: HT(70) }); T.cellEl(W, KIT, 1, 76, 72, { own: true, cls: 'kit', s: 0.8, h: HT(72) }); }
      [['hanni', 9, 90, 4, false], ['minji', 19, 99, 0, false], ['haechan', 91, 93, 0, true], ['yukari', 27, 78, 0, false], ['junpei', 78, 77, 0, true], ['akihiko', 89, 73, 0, true]] /* Yukari, Junpei: art batch 239 idle sheets (Dec 11); Akihiko: art batch 245 (Dec 13) */.filter(f => T.came(f[0])).forEach(f => { crowd[f[0]] = T.actor(W, f[0], 'idle', f[1], f[2], { i: f[3], left: f[4], cls: 'crowd', h: HT(f[2]) }); });
      if (WMP) { W.querySelector('.melon').style.display = 'none'; mel = T.cellEl(W, WMP, 0, MX, MY + 2, { own: true, cls: 'mel', h: HT(MY + 2) }); }
      else { const m = W.querySelector('.melon'); m.style.left = `${MX}%`; m.style.top = `${MY}%`; }
      me = T.actor(W, 'solar', 'melon', SX, SY + 2, { i: cl || 0, left: MX < SX - 2, cls: 'me', h: HT(SY + 2) });
      if (me) W.querySelector('.solar').style.display = 'none';
      else { W.querySelector('.solar').style.left = `${SX}%`; W.querySelector('.solar').style.top = `${SY}%`; }
      return W.querySelector('.melon');
    }
    function swing() {
      const st = W.querySelector('.stick'); st.classList.add('sw'); setTimeout(() => st.classList.remove('sw'), 260);
      swings--; upd(); const d = Math.hypot(mx - x, my - y);
      if (d < 1) {
        fin = true; T.skippable(null); T.fx(F, 'flash'); T.fx(F, 'shake'); const m = reveal(3);
        if (mel) { mel.set(1 + Math.floor(Math.random() * 3)); mel.el.classList.add('split'); } else m.classList.add('split');
        T.toast(F, 'Split!'); T.later(1500, () => finish(true)); return;
      }
      T.toast(F, d < 2 ? 'Thwack! Sand!' : 'Whiff!', true);
      if (swings <= 0) { fin = true; T.skippable(null); reveal(0); if (me) T.later(400, () => T.burst(W, 'fx-splash', 0, 2, SX + 4, SY + 2)); T.later(1500, () => finish(false)); }
    }
    function sea() {
      fin = true; T.skippable(null); F.classList.add('eer');
      T.later(400, () => {
        reveal(0); W.querySelector('.water').style.height = '60%'; T.fx(F, 'redflash');
        if (me) { me.el.style.top = '52%'; T.burst(W, 'fx-splash', 3, 5, SX, 53); }
        T.later(900, () => { W.classList.add('gone'); T.cg('eqx-trip-beach-ankledeep-cg', 'eqx-trip-beach-ankledeep'); });
        const a = T.only(['haechan'], ['jungwon', 'yukari'])[0] || 'yukari', b = T.only(['hanni'], ['hyein', 'fuuka'])[0] || 'fuuka';
        T.scene(F, [
          { sfx: 'glitch', t: '(The blindfold slips. Solar looks down.) Cold. I’m up to my ankles in the sea. The water keeps pulling the sand out from under my heels, gently, like a hand pulling a sleeve.', red: true },
          { t: '(Far up the beach, small, the others are shouting her name.) The watermelon is still on its towel, right where they put it. I walked straight past it.' },
          T.cgLine(null),
          { who: a, m: 'serious', stand: { id: a, m: 'serious' }, t: 'Solar! Who were you listening to? Nobody said forward. Nobody was saying anything.' },
          { who: b, m: 'surprised', stand: { id: b, m: 'surprised' }, t: 'You just… kept walking. Straight in. Like someone was calling you.' },
          { stand: null, t: `(Solar sits with the others, her back to the sea, while ${T.name(a)} cuts the watermelon with a knife.) Nobody wants to play again. That’s fine. I don’t either.` }],
          () => { hud.remove(); bar.remove(); done({ won: false, grade: 'C', sea: true }); });
      });
    }
    function finish(won) {
      const honest = (VOICES.find(v => v.honest) || {}).id, liar = (VOICES.find(v => v.liar) || {}).id;
      if (won && honest) T.bond(honest, 1);
      const caller = T.only(['minji'], ['hanni', 'hyein']).filter(id => id !== liar)[0];
      const L = won ? [T.cgLine('eqx-trip-beach-watermelon')].concat(
        honest ? [{ who: honest, m: 'happy', t: 'SHE DID IT. I was the one who told her! Everyone saw!' }] : [],
        liar ? [{ who: liar, m: 'flustered', t: 'I was also… helping.' }] : [],
        liar && caller ? [{ who: caller, m: 'neutral', t: 'You said forward eleven times. She was facing the car park.' }] : [],
        [T.cgLine(null), () => { if (mel) { mel.el.classList.remove('split'); mel.set(4); } },
          () => { const j = crowd.junpei; if (j && j.use('melon')) j.show(4); }, // art batch 245 (Dec 13): Junpei's melon sheet, a slice held out
          { sfx: 'plate', t: '(Solar takes the first slice off the plate.) Winner eats first. That’s the rule. I just made it.' },
          () => { if (mel) mel.set(5); }]) : [
        { who: T.came('haechan') ? 'haechan' : 'junpei', m: T.came('haechan') ? 'smirk' : 'happy', stand: { id: T.came('haechan') ? 'haechan' : 'junpei', m: 'happy' }, t: 'In your defense, the sand looked a lot like a watermelon.' }, // Dec 13 2026 (Kat's answers) (American spelling)
        () => { const y = crowd.yukari; if (y && y.use('melon')) y.show(0); }, // art batch 245 (Dec 13): Yukari's melon sheet, blindfold on, stick up
        { who: 'yukari', m: 'happy', stand: { id: 'yukari', m: 'happy' }, t: 'My turn! Spin me harder than her!' }, { stand: null }];
      T.scene(F, L, () => { hud.remove(); bar.remove(); done({ won, grade: won ? 'A' : 'B' }); });
    }
    bar.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { e.stopPropagation(); step(b.dataset.d); } });
    T.onKey(e => { const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', Enter: 's', ' ': 's' }[e.key]; if (m && !fin) { e.preventDefault(); step(m); } });
    T.skippable(() => { if (fin) return; fin = true; reveal(0); T.later(600, () => finish(false)); });
    T.later(600, () => { if (VOICES[0]) voice(VOICES[0], 'Okay go! Forward-ish!'); });
  }

  /* ── 4 · dusk ── */
  const DUSK = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'Whoever’s goes out first has to say something true.' },
      { t: '(Solar holds hers perfectly still and watches him instead of it.) His drops first. He doesn’t look like he minds.' },
      { who: 'haechan', m: 'blushing', t: 'True thing. I didn’t look at the sea once today. That’s it. That’s the true thing.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'You have to hold it perfectly still or the ball drops. That’s the whole trick.' },
      { t: 'He holds his so still he forgets to breathe. Hers drops first. He looks so sorry about it she laughs until it hurts.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'Make a wish when it drops! That’s the rule! I made it up just now, it’s still a rule!' },
      { t: 'Hanni’s wish is out loud and it’s about all of them, and it is, Solar thinks, a very good wish.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'We used to do these on the roof. At home.' }, { t: 'She doesn’t say which home. Solar doesn’t ask. They light a second pair from the ends of the first.' }],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'Okay, okay, write your name in the air, fast, I’ll take the photo—' },
      { t: 'The photo is two blurred red names, and they’re both spelled wrong, and Yunjin says it’s the best one she’s taken all year.' }],
    // NEW (Dec 4): Jihoon's sparkler, for Kat's CG dusk-jihoon (56B-CG4)
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I’m bad at these. Mine always go out first.' },
      { t: '(Solar cups her hand round his.) It burns all the way down to the wire this time. He watches her, not it, and only says “Huh,” very quietly.' }]
  };
  // the dusk CG per pick: the romances their own, friends the group one (Kat's art list 56B-CG1..5)
  const DUSK_CG = { haechan: 'dusk-haechan', jungwon: 'dusk-jungwon', minji: 'dusk-minji', jihoon: 'dusk-jihoon', hanni: 'dusk-friends', yunjin: 'dusk-friends' };
  // where the sparkler's tip sits on each melon sheet's crouched cell (6), in that sheet's canvas px (measured on the cut, Nov 30)
  const TIP = { haechan: [218, 201], hanni: [214, 237], hyein: [262, 330], jungwon: [252, 330], minji: [320, 240], solar: [331, 214], yunjin: [340, 291] };
  const FXA = [0.46, 0.62];
  function sparkle(T, w) {
    const F = T.F, S = T.dyn(F, 'spk'), GY = T.PHONE.matches ? 80 : 84, h = T.PHONE.matches ? 34 : 48; // (Dec 28) crouched on the near sand, not out by the tower
    const a = T.actor(S, 'solar', 'melon', T.PHONE.matches ? 36 : 42, GY, { i: 5, h }), b = T.actor(S, w, 'melon', T.PHONE.matches ? 66 : 58, GY, { i: 5, h, left: true });
    const FX = T.prop('fx-sparkler'); if (!FX) return;
    const buds = [a, b].filter(Boolean).map((o, j) => {
      const tp = TIP[o.who] || [o.s.e.ax + 60, o.s.e.gy - 150], k = h / T.FIG, dx = (tp[0] - o.s.e.ax) * k * (o.el.classList.contains('l') ? -1 : 1), dy = (tp[1] - o.s.e.gy) * k;
      const c = T.cellEl(S, FX, 0, `calc(${o.el.style.left} + ${dx}cqh)`, `calc(${o.el.style.top} + ${dy}cqh)`, { h, fa: FXA, cls: 'spark' });
      return { c, off: j * 0.9 };
    });
    const LIFE = [[0, 0.7], [1, 0.8], [2, 0.6], [3, 0.5], [2, 0.3], [3, 1.2], [4, 1.4], [5, 0.6]], TOT = LIFE.reduce((s, l) => s + l[1], 0);
    if (T.RM.matches) { buds.forEach(o => o.c.set(3)); return; }
    T.loop((dt, t) => {
      if (!S.isConnected) return false;
      buds.forEach(o => { let u = ((t / 1000) + o.off) % (TOT + 0.5), j = 0; while (j < LIFE.length && u > LIFE[j][1]) { u -= LIFE[j][1]; j++; } o.c.el.style.opacity = j >= LIFE.length ? 0 : 1; if (j < LIFE.length) o.c.set(LIFE[j][0]); });
    });
  }
  // the rare footprints (fx-prints, one of Kat's two versions) over her footprints background: up out of the sea to the towels, and back
  function prints(T) {
    const F = T.F, P = T.prop('fx-prints'), Dd = T.dyn(F, 'prn'), KIT = T.prop('beachkit');
    if (KIT) T.cellEl(Dd, KIT, 2, 30, 93, { own: true, cls: 'kit' });
    if (!P) { const f = T.dyn(F, 'feet'); setTimeout(() => f.classList.add('on'), 50); return; }
    const path = [], N = 7; for (let i = 0; i < N; i++) { const u = i / (N - 1); path.push([92 - u * 56, 72 + u * 18]); }
    path.forEach((pt, i) => T.later(600 + i * 520, () => { const c = T.cellEl(Dd, P, 0, pt[0], pt[1], { left: true, s: 0.7 }); T.later(1800, () => c.set(1)); T.later(4200, () => c.set(2)); }));
    path.slice().reverse().forEach((pt, i) => T.later(600 + N * 520 + 900 + i * 520, () => { const c = T.cellEl(Dd, P, 3, pt[0] + 3, pt[1] + 3, { left: true, s: 0.7 }); T.later(2000, () => c.set(4)); }));
    T.later(600 + N * 1040 + 1200, () => T.cellEl(Dd, P, 5, 95, 70, { left: true, s: 0.7 }));
  }
  function dusk(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-beach-dusk');
    T.card(F, { k: 'Evening', t: 'The last <span>sparkler</span>', p: 'The sun goes into the sea. Somebody finds a pack of sparklers in the beach house.' }, () => {
      const unsparkle = () => F.querySelectorAll('.spk').forEach(n => n.remove());
      const list = T.only(['haechan', 'jungwon', 'hanni', 'minji', 'yunjin', 'jihoon'], ['hyein', 'yukari']);
      const pick = list.filter(w => DUSK[w]).map(w => {
        const open = () => { if (T.cg(`eqx-trip-beach-${DUSK_CG[w]}`) === 'cg') return; if (T.sheet(w, 'melon')) sparkle(T, w); else T.F.appendChild(Object.assign(document.createElement('img'), { className: 'dyn stand', alt: '', src: T.face(w, 'happy') })); };
        return { t: T.name(w), fn: () => { s.picks.dusk = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); }, go: [open].concat(DUSK[w], [unsparkle, () => F.querySelectorAll('.stand').forEach(n => n.remove()), T.cgLine(null)]) };
      });
      let L = [{ k: 'Dusk · 7/22', t: 'One sparkler left in the packet. No, two. That’s one each. (Solar holds them up.) Who wants the other one?', pick }, { stand: null }];
      if (!pick.length) L = [{ k: 'Dusk · 7/22', t: 'One sparkler left in the packet. Solar lights it herself and writes her name on the dark until it goes out.' /* NEW */ }];
      if (T.eer) {
        const f = T.only(['fuuka'], ['yukari', 'mitsuru'])[0] || 'yukari';
        L = L.concat([() => { F.classList.add('eer'); T.setBg(F, 'eqx-trip-beach-prints'); prints(T); },
          { sfx: 'glitch', t: '(Solar looks down the beach.) Footprints. Coming up out of the sea, to our towels. Bare feet, small, still wet.', red: true },
          { t: '(She watches them stop at her towel, and turn, and go back down into the water.) Nobody came up the beach. We were all here the whole time.' },
          { who: f, m: 'serious', stand: { id: f, m: 'serious' }, t: 'Let’s… go in now. It’s getting dark. Let’s all go in together.' }, { stand: null },
          () => { F.classList.remove('eer'); F.querySelectorAll('.prn, .feet').forEach(n => n.remove()); }]);
      }
      L.push({ bg: 'eqx-trip-beach-night', sfx: 'steps-concrete', t: '(Solar shakes out her sandals on the night train platform.) Sand in everything. Somebody’s asleep on somebody already. Best day of the summer.' });
      // NEW (Dec 28): the last train in
      T.beat([
        { bg: 'eqx-train-car-inside', filter: 'brightness(.55)', sfx: 'door-close', t: 'The last train is nearly empty. The windows are black, so the car is all reflection: a row of sunburnt people asleep against each other, swaying the same way.' },
        { who: 'junpei', m: 'happy', t: 'Nobody tell me how the watermelon ended. I want to remember it my way.' },
        { who: 'haechan', m: 'neutral', t: 'Lean. You’re nodding off. I’ve got a shoulder and nowhere to be.' },
        { need: 'haechan', keep: true, t: '(Solar leans.) He smells like salt and sparkler smoke. He doesn’t move until Iwatodai.' },
        { not: 'haechan', t: '(Solar puts her head against the cold glass and lets it rattle her teeth.)' },
        { stand: null, t: 'I can still feel the water pulling at my heels, a little, the way you do after a whole day in the sea. It’s only that. It’s gone by the third station.' }
      ]).forEach(x => L.push(x));
      T.scene(F, L, () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'The last train in, the dorm lights still on.' /* NEW */ }, () => done(), 3200));
    }, 1800);
  }

  D.beach = {
    id: 'beach', title: 'The beach', place: 'Down the coast', music: 'trip', bg: 'eqx-trip-beach-morning', rest: 'idle',
    cal: { from: '7/22', to: '7/22', place: 'The beach', slots: ['early', 'after', 'evening', 'late'], note: 'A day at the beach down the coast.' },
    /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ cast: ['junpei', 'akihiko', 'yukari', 'koromaru', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    days: { '7/22': { early: ['depart', 'train'], after: ['arrive', 'plan', 'lunch', 'volley', 'melon'], evening: ['golden', 'dusk'] } },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click); melon and dusk open on their own cards
      train: { k: '7/22 · Noon', t: 'The coast <span>line</span>' },
      arrive: { k: 'Midday', t: 'The beach <span>house</span>' },
      plan: { k: 'Midday', t: 'Down the <span>coast</span>', p: 'The whole afternoon.' },
      lunch: { k: 'Two o’clock', t: 'The deck, <span>dripping</span>' },
      volley: { k: 'Half past two', t: 'The <span>court</span>' },
      golden: { k: 'Six o’clock', t: 'The beach, <span>emptying</span>' } },
    parts: { depart: Object.assign(depart, { noBegin: true }), train, arrive, plan, lunch, volley, melon, golden, dusk }
  };
})();
