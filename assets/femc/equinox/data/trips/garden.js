/* Persona 3: Equinox · the Golden Week outing: the white wisteria garden (Dec 19 2026; EQUINOX-PLAN "Golden Week outing: the
   white wisteria garden" is the spec, EQUINOX-ART-TODO 89 the art; the engine is equinox/trips.js, whose header documents the
   data shape). Trip id 'garden' (the art's name: eqx-trip-garden-*, art/trips/garden/). Styles: data/trips/garden.css.

   The date: Tue 5/4, Greenery Day. A day outing two stops up the line, home before evening, so the trip takes only the day's
   first two slots (cal `only`, like the 108 bells): the evening goes back to an ordinary holiday evening (living.js: Haechan's
   roof invite still comes). 5/4's weather is fixed clear (calendar.js; 5/3 is fixed rain). Set up by texts.js eq-0426-dorm,
   eq-0502-dorm and eq-0503-dorm. Declinable: the morning's invitation has "(Stay home this time.)", which gives the day back
   (the calendar drops the trip).
   Who comes: the eight mains, each if met and around (trips.js `around`), with Yukari, Junpei, Fuuka and Aigis.
   The day:  5/4  early  invite (title card, the invitation) + train (the platform, the local, the walk-in at the gate)
                  after  plan (the planner: late morning, afternoon) + picnic (Fuuka's onigiri, the last plum one)
                         + boat (the rowboat minigame) + petals (the petal-catch minigame) + photo (the ten-second
                         self-timer; the shot goes in the album) + tunnel (the closing pick: the last walk out at four)
   ♪ (trips.js bond): planner picks +1; the rowing partner +1 on a clean run (three slips or fewer); whoever gets the best
   floret +1; the tunnel pick +2 and +1 more when dating them. The picnic pick is flavor only.
   The rare (trips.js 1 in 3, rolled once when the train part starts): two beats, the photo and the walk out. Never explained.
   Saved (S.eqxTrips.garden): picks { ume, rower, floret, tunnel }, photo { run: 'early' | 'close' | 'late', n } with the flag
   trip.garden.photo (the keepsake, like the fireworks photo: the group CG goes into the album's CG list when it shows; the
   album has no page for trip photos yet).

   The two minigames (both: a title card, a short practice that can't be failed, keys + touch, Esc / Skip = the engine's
   "Skip this game?" confirm, and the game holds still while that confirm is up; reduced motion / Performance = trips.js RM:
   a slower beat, no drift, no ripples, no wobble):
     boat    two oars on a beat. A marker swings between the left and the right oar; ← (or A, or a tap on the left oar / the
             left half of the screen) as it reaches the left one, → (D, the right oar / half) at the right. Clean strokes move
             the boat round the pond (dock, island shrine, under the bridge, dock: the small map). A stroke off the beat or a
             missed beat drifts her toward the bank (three in a row: a bump, a little way lost); the same oar twice spins the
             boat and costs the next beat. Ends at the dock, or when the attendant whistles them in. Clean = 3 slips or fewer.
     petals  florets drift down the tunnel; move Solar (← → / A D held, or drag) so they land in her raised hands. Ten caught
             before six touch the path.
   Art in use (EQX_TRIPS.garden): backgrounds gate, tunnel, pond, lawn, tunnel-red (rare); CGs photo, photo-red (rare),
   picnic, tunnel-haechan / -jungwon / -minji / -jihoon / -friends (Hanni or Yunjin); walk sheets for the eight mains (the
   group walk-in at the gate, the planner's walk-ins); Solar's boat sheet (cells 0-2 at the oars, 3-5 the petal catch); props
   (0 the rowboat side-on, 1 top-down: the map's marker, 2 the near oar, 3 the cascade over the petal catch, 4 the florets,
   5 the camera); ui-card; ui-places (the planner's badges). Each piece has a drawn stand-in, used only if its file is ever missing.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click, every part opens on trips.js's
   fade and place / time card (`at`, below), and the day has three new stretches (all NEW lines, each only if its speaker
   came; trips.js `beat`): settle (the sheet goes down on the lawn, after the gate), lull (after lunch, before the boat),
   closing (the lawn emptying, before the last walk). A few planner picks have lines more (`more`), the train home has a
   few, and lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  const BG = n => `eqx-trip-garden-${n}`;
  const MAINS = ['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin'];

  const PLAN = { title: 'The garden · <span>day plan</span>', sub: 'Greenery Day · 5/4', slots: [
    { k: 'Late morning', q: 'The gravel’s still cool.', places: [
      { n: 'The wisteria tunnel', s: 'eighty meters of white, overhead', bg: BG('tunnel'), walk: { h: 50, y: 10, x: 42, gap: 12 }, ic: 0, who: ['haechan', 'hyein', 'jungwon', 'aigis'], lines: {
        haechan: 'He walks it with his hands in his pockets, saying he doesn’t get flowers. He stops under every single arch. She counts. He tells her to stop counting.',
        hyein: 'Hyein walks the whole tunnel with her head tipped back and somehow never hits a post. Solar does it backward. Hyein applauds.',
        jungwon: 'Jungwon has the garden map folded to the right panel already. He reads her the tunnel’s length and the year it was planted, and then forgets both, looking up.',
        aigis: 'Aigis stands under the thickest cluster for four minutes. “I am being rained on by something that is not rain,” she reports. She would like to stay.',
        '': 'Solar walks the tunnel alone, slowly, with her hand up. The lowest flowers brush her fingers the whole way down.', _: '' },
        sfx: 'steps-concrete', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'smirk', t: 'Fourteen. You counted fourteen stops. I counted you counting. We’re even.' },
            { t: 'At the fifteenth arch he stops on purpose, looks straight at her, and waits to be counted.' }],
          jungwon: [{ who: 'jungwon', m: 'neutral', t: 'They’re a hundred and forty years old. The oldest vine. I’ve remembered that one.' },
            { t: 'He says it to the flowers, not to her. A floret lands on the map, and he folds the map round it instead of brushing it off.' }],
          hyein: [{ who: 'hyein', m: 'neutral', t: 'Twenty-four posts a side. I counted. Out loud. The map says nothing about posts.' }] } },
      { n: 'The boat pond', s: 'the dock, the koi, a ticket for later', bg: BG('pond'), walk: { h: 46, y: 10, x: 22, gap: 11 }, ic: 1, who: ['minji', 'jihoon', 'junpei', 'hanni'], lines: {
        minji: 'Minji films the koi from the dock for ten minutes and Solar for one. She says the koi were better. She keeps the one minute.',
        jihoon: 'Jihoon buys a bag of koi food and the koi follow him down the dock like he owes them money. He says this happens to him a lot.',
        junpei: 'Junpei tries to book the swan boat. There is no swan boat. He describes it to the attendant until the attendant hands over a rowboat ticket to make it stop.',
        hanni: 'Hanni names all three rowboats and gets attached to the oldest one. Solar books it for later, because of course she does.',
        '': 'Solar sits on the end of the dock with her shoes beside her. A koi the size of her arm comes up to look at her, and stays.', _: '' },
        sfx: 'steps-wood', more: { // NEW (Dec 28)
          minji: [{ who: 'minji', m: 'neutral', t: 'You looked at the water the whole minute. Not at me. That’s why it’s good.' },
            { t: 'She watches it back once, with the sound off, and puts the camera away before it can turn into a second minute.' }],
          jihoon: [{ who: 'jihoon', m: 'smirk', t: 'That gold one’s the boss. Look at him. He’s got my hair.' },
            { t: 'The gold one takes the last of the food out of his fingers. Jihoon bows to it. It’s only partly a joke.' }] } },
      { n: 'The tea house', s: 'the veranda, matcha, a red umbrella', bg: BG('lawn'), walk: { h: 46, y: 12, x: 40, gap: 12 }, ic: 2, who: ['yunjin', 'fuuka', 'yukari'], m: 'happy', lines: {
        yunjin: 'Yunjin orders for both of them in a voice meant for a much bigger room. The matcha is bitter. She sings one line about it and the veranda claps.',
        fuuka: 'Fuuka folds her hands round the cup and goes quiet in the good way. Then she asks, very carefully, whether the onigiri will be enough. There is enough for a siege.',
        yukari: 'Yukari gets the last veranda seats by staring at a family until they finish. She says it’s a skill. Solar says it’s a crime, and takes the cushion.',
        '': 'Solar gets the corner of the veranda to herself. The tea is bitter and the sweet is shaped like a flower, and she eats it in one bite.', _: '' } }] },
    { k: 'Afternoon', q: 'The lawn’s filling up.', places: [
      { n: 'The lawn', s: 'shoes off, the picnic sheet, a nap', bg: BG('lawn'), walk: { h: 46, y: 12, x: 40, gap: 12 }, ic: 3, who: ['fuuka', 'junpei', 'hanni', 'haechan'], lines: {
        fuuka: 'Fuuka unpacks and repacks the bento boxes on the sheet, turning each one so its best side faces up. Solar is asked to judge. They are all the best side.',
        junpei: 'Junpei lies down to guard the picnic spot and is asleep in forty seconds. Solar builds a small wall of shoes round him. Nobody takes the spot.',
        hanni: 'Hanni teaches her a clapping game from elementary school and then loses at her own game, twice, loudly.',
        haechan: 'He lies on the grass with his headphones off and one side held out to her. One song each. His is good. Hers is better, and he says so, which costs him.',
        '': 'Solar lies on the sheet with her bag under her head and watches the white move against the sky. Nobody needs her for ten whole minutes.', _: '' },
        sfx: 'steps-grass', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'neutral', t: 'One more. My pick. …No, I’m not telling you what it’s called. You’ll look it up and know things about me.' },
            { t: 'It’s slow, and older than either of them. He shuts his eyes for it. She keeps hers open, because somebody should.' }],
          hanni: [{ who: 'hanni', m: 'happy', t: 'Best of five! Best of SEVEN. I’m getting better. You’re getting worse. I can feel it.' }] } },
      { n: 'The peony beds', s: 'red, and every one has a name plate', bg: BG('lawn'), walk: { h: 46, y: 12, x: 40, gap: 12 }, ic: 4, who: ['minji', 'hyein', 'yukari', 'jihoon'], lines: {
        minji: 'Minji films one red peony for so long that Solar sits down in the frame to see if she’ll notice. She noticed right away. She kept filming.',
        hyein: 'Hyein holds a peony next to the bow at Solar’s collar to check the red. “Match,” she says, like a judge, and moves on to the next bed.',
        yukari: 'Yukari reads every name plate. One peony is called Bride’s Dream and one is called General. She takes a photo of Solar with General.',
        jihoon: 'Jihoon says peonies are show-offs and he respects it. Then he looks at her a second too long, and says no reason.',
        '': 'Solar reads every name plate. The darkest one doesn’t have a name, only a year. She stands at that one the longest.', _: '' } },
      { n: 'The arched bridge', s: 'over the pond, to the island shrine', bg: BG('pond'), walk: { h: 46, y: 10, x: 22, gap: 11 }, ic: 5, who: ['jungwon', 'yunjin', 'aigis'], m: 'neutral', lines: {
        jungwon: 'Jungwon stops at the top of the bridge to check the map, and she leans on the rail next to him. He holds the map upside down for a full minute. Neither of them mentions it.',
        yunjin: 'Yunjin tests the echo under the bridge from on top of the bridge, which is not how echoes work. A rowboat below sings back anyway.',
        aigis: 'Aigis counts the koi from the bridge. Forty-one. She counts again. Forty-one. She is satisfied with this pond.',
        '': 'Solar crosses to the island and leaves a five-yen coin at the little shrine. She doesn’t ask it for anything. It seems rude to, the first time.', _: '' },
        sfx: 'steps-wood', more: { // NEW (Dec 28)
          jungwon: [{ who: 'jungwon', m: 'flustered', t: 'The shrine on the island is for safe crossings. I read that. I read it the right way up.' },
            { sfx: 'coins', t: 'He leaves a coin for her and a coin for himself, and stands with his hands together a beat longer than the crossing of a pond requires.' }],
          yunjin: [{ who: 'yunjin', m: 'happy', t: 'Wifey, harmonize. No, lower. No— that’s the note. Don’t move. Stay on that note forever.' }],
          '': [{ sfx: 'coins', t: 'The coin makes a small sound going in. Behind the shrine the wisteria has climbed the island’s one pine all the way to the top, white on black. It doesn’t look planted. It looks like it arrived.' }] } }] }] };

  /* ── 1 · the morning ── */
  function invite(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, BG('gate'), 'brightness(.75)');
    T.card(F, { k: 'Equinox · 5/4 · Greenery Day', t: 'The white <span>wisteria</span>', p: 'Two stops up the line. Free today, so half the town is going.', art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [{ t: 'The dorm thread has been going since seven: the garden two stops up, the ten o’clock local, and Fuuka has been awake since five with the rice. Is Solar coming?',
        pick: [{ t: '(Tie the red bow and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        done();
      });
    }, 2600);
  }
  // everyone with a garden walk sheet walks in under the gate, Solar in front
  function groupWalk(T, ids) {
    const F = T.F, old = F.querySelector('.walkers'); if (old) old.remove();
    ids = ids.filter(id => T.sheet(id, 'walk')); if (!ids.length) return;
    const PH = T.PHONE.matches, Wk = T.dyn(F, 'walkers'), GY = `calc(100% - ${PH ? 14 : 10}cqh)`, n = ids.length;
    // (Dec 28, Kat: too small, feet on the ticket booth and the bikes) on the near cobbles in front of the gate, bigger
    const vw = F.clientWidth || 1, vh = F.clientHeight || 1, h = Math.min(PH ? 28 : 42, 150 * vw / vh / (n + 1)), x0 = 12, x1 = 86, TT = 3;
    const ws = ids.map((id, j) => { const a = T.actor(Wk, id, 'walk', -12, GY, { i: 2, h }); a.to = n === 1 ? 50 : x1 - (x1 - x0) * j / (n - 1); a.lag = j * 0.22; return a; });
    const put = (a, q) => { a.el.style.left = `${-12 + (a.to + 12) * q}%`; };
    if (T.RM.matches) { ws.forEach(a => { put(a, 1); a.show(2); }); return; }
    let t = 0; ws.forEach(a => put(a, 0));
    T.loop(dt => {
      if (!Wk.isConnected) return false;
      t += dt; let going = false;
      ws.forEach((a, j) => {
        const q = Math.max(0, Math.min(1, (t - a.lag) / TT));
        put(a, 1 - (1 - q) * (1 - q));
        if (q < 1) { going = true; a.show(Math.floor(t * 9 + j * 2) % a.s.e.n); } else a.show(2);
      });
      if (!going) return false;
    });
  }
  function train(T, done) {
    const F = T.F, c = T.came;
    T.setBg(F, 'eqx-station-platform-day', 'brightness(.85)');
    const L = [{ k: '5/4 · Greenery Day<small>Iwatodai Station</small>', t: '(Solar counts heads on the platform.) Everyone who said yes actually came. That never happens.' }];
    if (c('fuuka')) L.push({ t: 'Fuuka is holding a stack of lacquered boxes tied up in a red cloth, with both arms, like somebody might take it from her.' });
    if (c('yukari')) L.push({ who: 'yukari', m: 'happy', stand: { id: 'yukari', m: 'happy' }, t: 'Ten o’clock local, two stops. It’s free today, so it’ll be packed. Stay where I can see you.' + (c('junpei') ? ' Junpei, that means you.' : '') });
    if (c('junpei')) L.push({ who: 'junpei', m: 'happy', stand: { id: 'junpei', m: 'happy' }, t: 'I’m telling you, wisteria’s the purple one. I looked it up. I’m ready to be right.' });
    if (c('junpei') && c('yukari')) L.push({ who: 'yukari', m: 'neutral', stand: { id: 'yukari', m: 'neutral' }, t: 'These ones are white. You’ll see.' });
    L.push({ stand: null, bg: 'eqx-train-car-inside', filter: 'brightness(.95)', k: 'The local<small>Second stop</small>', t: c('junpei') && c('aigis') ? 'By the second stop Junpei is asleep on Aigis’s shoulder with his cap over his face. Aigis has stopped moving entirely, so as not to wake him.' : '(Solar gets the seat by the door.) Two stops. Everybody who got on with us has a picnic sheet under one arm. We’re all going to the same place.' });
    if (c('junpei') && c('aigis')) L.push({ who: 'aigis', m: 'neutral', t: 'He is drooling on my shoulder. I have decided it is an honor.' });
    if (c('junpei') && c('haechan')) L.push({ who: 'haechan', m: 'smirk', t: 'Two stops. He fell asleep in two stops. That’s not tired. That’s a talent.' });
    L.push({ bg: BG('gate'), filter: 'brightness(.92)', k: 'Late morning<small>The garden gate</small>', stand: null },
      () => groupWalk(T, ['solar'].concat(MAINS.filter(c))),
      { t: '(Solar stops under the gate.) White. All of it. It hangs over the wall like the garden is spilling.' });
    if (c('junpei')) L.push({ who: 'junpei', m: 'surprised', t: '…Okay. They’re white. Nobody say anything.' });
    if (c('junpei') && c('hanni')) L.push({ who: 'hanni', m: 'happy', t: 'JUNPEI. THEY’RE WHITE.' }, { t: 'Everybody says something.' });
    T.scene(F, L, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
  }

  /* NEW (Dec 28): the sheet goes down on the lawn */
  function settle(T, done) {
    const F = T.F;
    T.setBg(F, BG('lawn'), 'brightness(.9)');
    T.say([
      { k: 'Late morning<small>The lawn</small>', sfx: 'steps-grass', t: 'Inside the gate the gravel gives way to grass, and the grass is already a quilt of other people’s picnic sheets. (Solar scouts for a gap.) There. Under the maple, with a view of the white.' },
      { who: 'yukari', m: 'happy', t: 'Shoes off before you step on the sheet. I’m serious. I will check socks.' },
      { who: 'fuuka', m: 'neutral', sfx: 'set-down', t: 'The boxes go in the shade, please. And nobody opens them before one. …I’ll know.' },
      { who: 'junpei', m: 'happy', need: 'fuuka', t: 'I’m just gonna look at one. With my hands. And my mouth.' },
      { who: 'aigis', m: 'neutral', t: 'I will hold down the corner of the sheet. I am heavier than a shoe.' },
      { who: 'hanni', m: 'happy', t: 'It smells like SOAP. The whole garden smells like nice soap! Is that the flowers?' },
      { who: 'hyein', m: 'neutral', need: 'hanni', t: 'It’s the flowers. Or a lot of very clean people.' },
      { who: 'jihoon', m: 'smirk', t: 'I’ve never had a day off with a schedule before. It’s a little like school, except I want to be here.' },
      { who: 'jungwon', m: 'neutral', sfx: 'page', t: 'The garden closes at half past four. The last boat goes out at three. I’ve marked the map. …I’ve marked two maps. One is for you.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'He marked two maps. I brought a hat. We all contribute in our own way.' },
      { who: 'haechan', m: 'smirk', not: 'jungwon', t: 'I brought a hat and no plan. Somebody tell me where to stand and what to be impressed by.' },
      { who: 'minji', m: 'neutral', t: 'Don’t pose. Just put the sheet down like you were going to.' },
      { who: 'yunjin', m: 'happy', t: 'Wifey, sit by me. I’m declaring this corner the stage.' },
      { sfx: 'cloth', t: '(Solar shakes the sheet out and lets it settle.) White overhead, green underneath, everyone I like within arm’s reach. For one second it’s so ordinary I don’t trust it.' },
      { t: 'Then somebody’s sock gets inspected, and it’s fine.' }
    ], () => done());
  }
  /* NEW (Dec 28): after lunch, nobody moving */
  function lull(T, done) {
    const F = T.F;
    T.setBg(F, BG('lawn'), 'brightness(.95)');
    T.say([
      { k: 'Early afternoon<small>The lawn</small>', t: 'After lunch the whole lawn goes quiet at once, the way a classroom does in fifth period. Somewhere a baby is crying politely. The wisteria moves, and its shadow moves on everyone.' },
      { who: 'yukari', m: 'neutral', t: 'Ten minutes. Then boats. I’m setting an alarm, and I’m setting it loud.' },
      { who: 'aigis', m: 'neutral', t: 'I do not nap. I am lying down so that the sheet remains level.' },
      { who: 'fuuka', m: 'happy', t: 'I’ve never had everything eaten before. I keep opening the lid to look at the nothing.' },
      { who: 'hanni', m: 'happy', t: 'Cloud game. That one’s a rabbit. That one’s a rabbit too. They’re all rabbits today.' },
      { who: 'hyein', m: 'neutral', need: 'hanni', t: 'That one’s a hand.' },
      { need: ['hanni', 'hyein'], t: 'Everyone looks. It is, a little. Long fingers, reaching down toward the tunnel. Then the wind takes it apart and it’s only weather.' },
      { who: 'jungwon', m: 'neutral', t: 'I’d like to remember this accurately. It’s seventeen past one, and nothing is happening.' },
      { who: 'jihoon', m: 'smirk', need: 'jungwon', t: 'He’s timestamping the nap. I’ve never felt so looked after.' },
      { who: 'minji', m: 'neutral', t: 'I’m not filming. The battery’s resting. So am I.' },
      { who: 'yunjin', m: 'happy', t: 'Somebody hum something. …Fine. I’ll hum something.' },
      { who: 'haechan', m: 'neutral', t: 'Your braid’s on my arm. No, leave it. It’s keeping the sun off.' },
      { need: 'haechan', t: '(Solar leaves it.) He doesn’t move that arm again until the alarm. I know, because I check.' },
      { need: 'yukari', t: 'The alarm, when it goes, is a rooster. Nobody knew Yukari had a rooster.' },
      { not: 'yukari', t: '(Solar sits up first.) Two o’clock. The boats.' }
    ], () => done());
  }
  /* NEW (Dec 28): a quarter to four, the lawn emptying (the quiet before the last walk out) */
  function closing(T, done) {
    const F = T.F;
    T.setBg(F, BG('lawn'), 'brightness(.75) sepia(.2)');
    T.say([
      { k: 'A quarter to four<small>The lawn</small>', sfx: 'cloth', t: 'The sheets come up off the lawn one by one and leave pale squares in the grass where they were. (Solar folds ours in half, and in half again.) It was a whole room a minute ago.' },
      { who: 'fuuka', m: 'neutral', sfx: 'set-down', t: 'One, two… all the lids. All the chopsticks. I think that’s everything we came with.' },
      { who: 'junpei', m: 'neutral', t: 'Man. I could live here. Like a garden guy. With a little hut.' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'You’d last until dinner.' },
      { who: 'aigis', m: 'neutral', t: 'The number of visitors has fallen by two thirds in twenty minutes. They all leave by the tunnel. I have not seen one of them look up.' },
      { who: 'hyein', m: 'neutral', t: 'The birds stopped. Did anyone else notice the birds stopped?' },
      { who: 'hanni', m: 'happy', need: 'hyein', t: 'They’re napping! Birds nap. Don’t make it weird.' },
      { who: 'jungwon', m: 'neutral', t: 'The loudspeaker says the gate shuts at half past. It said it twice. The second time was a little slower.' },
      { who: 'haechan', m: 'smirk', t: 'Last one to the gate buys the cider. I’m walking. I’m only saying it out loud so it counts.' },
      { t: 'The light’s gone the color of weak tea. From here the mouth of the tunnel is the only white thing left, and it looks further away than it did at lunch.' }
    ], () => done());
  }

  /* ── 2 · the day plan ── */
  function plan(T, done) {
    const F = T.F;
    T.setBg(F, BG('lawn'), 'brightness(.8)');
    const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => { T.cg(null); T.walkIn(d); },
      slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.scene(F, [{ sfx: 'page', bg: BG('lawn'), k: 'Late morning<small>The wisteria garden</small>', t: '(Solar takes a paper map from the ticket hut and doesn’t open it.) Tunnel, pond, tea house, lawn. Half of Iwatodai is here with a picnic sheet, and we’ve got until four.' }], () => {
      T.planner(F, cfg, () => { T.cg(null); const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
    });
  }

  /* ── 3 · the picnic ── */
  const UME = {
    fuuka: [{ t: '(Solar puts it back in Fuuka’s hands.) The cook gets the last one. That’s the rule. I just made it.' },
      { who: 'fuuka', m: 'surprised', t: 'Oh, but I made them for… thank you. It’s the first one I’ve had all day.' }],
    junpei: [{ t: '(Solar slides the box across the sheet to Junpei.) He takes it out with two fingers, like a medal.' },
      { who: 'junpei', m: 'surprised', t: 'SOUR. So sour. Worth it. Worth it!!' }],
    haechan: [{ who: 'haechan', m: 'neutral', t: 'For me? I didn’t even reach.' },
      { t: 'He reached. I watched him reach.' },
      { who: 'haechan', m: 'flustered', t: '…It’s really sour. Don’t look at me. I’m having a private moment.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'YES. Wait. Is it sour. …Okay, I’ll split it. Open your hand.' },
      { t: 'She splits it exactly in half and gives me the half with the plum in it.' }],
    aigis: [{ who: 'aigis', m: 'neutral', t: 'I will not eat it. I will hold it with the other one. Now I have a pair.' },
      { t: 'She holds them both for the rest of lunch, one in each hand, very carefully. Nobody asks for it back.' }]
  };
  function picnic(T, done) {
    const F = T.F, s = T.st, c = T.came;
    T.setBg(F, BG('lawn'), 'brightness(.85)');
    T.card(F, { k: 'A late lunch · the lawn', t: 'Fuuka’s <span>onigiri</span>', p: 'Two lacquered boxes, a thermos of barley tea, and one sheet for all of us.' }, () => {
      const L = [T.cgLine(BG('picnic'))];
      if (c('fuuka')) L.push({ who: 'fuuka', m: 'happy', t: 'There’s salmon, kelp, tuna mayo, and… one pickled plum. Just one. I wasn’t sure anybody liked them.' },
        { t: '(Solar takes the one Fuuka holds out with both hands.) It’s still a little warm. She really was up at five.' });
      else L.push({ t: '(Solar opens the boxes from the station kiosk.) Salmon, kelp, tuna mayo, and one pickled plum that somebody is going to fight over.' });
      if (c('junpei')) L.push({ who: 'junpei', m: 'happy', t: 'Mmf— these are— okay. Whoever made these. Marry the dorm.' });
      if (c('junpei') && c('yukari')) L.push({ who: 'yukari', m: 'happy', t: 'Swallow. Then talk. Then don’t.' });
      if (c('aigis')) L.push({ who: 'aigis', m: 'neutral', t: 'I do not eat. I am holding one so the picture is complete.' });
      const list = ['fuuka', 'junpei', 'haechan', 'hanni', 'aigis'].filter(c).slice(0, 4);
      const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.ume = w; T.save(); }, go: UME[w] }));
      pick.push({ t: '(Eat it herself.)', fn: () => { s.picks.ume = 'solar'; T.save(); }, go: [{ t: '(Solar eats it in two bites before anyone can file a claim.) Sour enough to cross my eyes. Mine.' }] });
      L.push({ t: 'One left in the box. The plum one. Four hands are already moving. (Solar gets there first.) Who gets it?', pick },
        T.cgLine(null),
        { sfx: 'soft', t: '(Solar lies back on the sheet with her shoes off.) The boxes are empty. The tea’s gone. Nobody can move, and nobody’s trying.' });
      T.scene(F, L, () => done());
    }, 1800);
  }

  /* ── 4 · the rowboat ── */
  const paused = F => !!F.querySelector('.eqt-ask');
  // what the passenger calls from the stern: when they cast off, on a bump, on a spin
  const CALLS = {
    haechan: ['Left. Your other left.', 'I felt that in my teeth.', 'Again! Do the spin again!'],
    jungwon: ['Left, then right. Sorry. You know that.', 'That was the bank. It’s fine.', 'We’re facing the dock again.'],
    minji: ['Keep the beat.', 'Bank.', 'Good shot, actually.'],
    jihoon: ['You’re doing great. I’m doing nothing.', 'Hello, bank.', 'Wheee.'],
    hanni: ['ROW ROW ROW', 'WE HIT LAND', 'WE’RE SPINNING!!'],
    hyein: ['One, two. One, two.', 'The bank moved.', 'Again.'],
    yunjin: ['And, stroke! And, stroke!', 'Key change!', 'Spin section!'],
    yukari: ['Left, right. That’s it.', 'Okay, that was a wall.', 'Why are we turning?!'],
    aigis: ['Stroke rate nominal.', 'Collision. Minor.', 'We are rotating.'],
    fuuka: ['You’re doing so well!', 'Oh! Oh no. It’s okay!', 'I’m a little dizzy…'] };
  const ROWED = {
    haechan: ['Smooth. I did nothing and we won. This is my favorite sport.', 'We hit the bank. The bank started it.'],
    jungwon: ['That was… very even. I was counting. You never dropped one.', 'For the record, I said left. Quietly. That’s on me.'],
    minji: ['Good rhythm. I got the whole thing on tape. You didn’t look at the camera once.', 'I’m keeping the bump. It’s the best part.'],
    jihoon: ['I was going to offer to take a turn. Then I watched you, and thought, no.', 'We spun. I liked the spinning. Do it again on purpose.'],
    hanni: ['CAPTAIN. That’s your name now. Captain!', 'We’re alive!! We hit everything, but we’re ALIVE.'],
    hyein: ['Ten out of ten. I’m not a judge. I’m still saying ten.', 'The bridge moved. I saw it. Not your fault.'],
    yunjin: ['I sang the stroke and you kept it. We’re a band now.', 'My fault. I was singing in a different tempo. On purpose. For art.'],
    yukari: ['Okay, that was annoyingly good. Have you done this before? Don’t answer.', 'We are not telling Junpei about the bank.'],
    aigis: ['Your stroke rate held within four percent. I would follow you onto any pond.', 'We struck the bank. The bank is unharmed. I checked.'],
    fuuka: ['That was lovely. I didn’t feel a single bump. I held on anyway.', 'I’m fine! The boat’s fine. …Is the boat fine?'] };
  function boat(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, BG('pond'), 'brightness(.8)');
    const booked = (s.plan.find(p => p.place === 'The boat pond') || {}).who;
    const go = () => T.card(F, { k: 'The boat pond · the oldest boat', t: 'Row the <span>boat</span>', p: 'Two oars, in time: ← as the marker reaches the left oar, → as it reaches the right. Out to the island shrine and back under the bridge. On a phone, tap the oars.' }, () => playRow(T, done), 3200);
    if (booked && T.came(booked)) {
      s.picks.rower = booked;
      return T.scene(F, [{ k: 'The pond<small>Boat number four</small>', who: booked, m: 'happy', stand: { id: booked, m: 'happy' }, t: { junpei: 'Ticket! Number four! I kept it in my hat so it’d be safe!', hanni: 'It’s our turn!! I told the boat we were coming back. It waited.', minji: 'Our number’s up. You row. I’m filming.', jihoon: 'That’s us. I’ll sit in the back and look decorative.' }[booked] || 'Number four. That’s us.' },
        { stand: null, t: '(Solar takes the oars before anyone can discuss it.) One passenger, two oars, a pond the color of strong tea. Easy.' }], go);
    }
    const list = T.only(MAINS, ['yukari', 'aigis', 'fuuka']);
    if (!list.length) { s.picks.rower = null; return T.scene(F, [{ k: 'The pond<small>Boat number four</small>', t: '(Solar hands the attendant a ticket and takes the oars.) One rower, no passengers. The koi can come if they want.' }], go); }
    s.picks.rower = list[0];
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.rower = w; } }));
    T.scene(F, [{ sfx: 'creak', k: 'The pond<small>Boat number four</small>', t: 'The attendant holds the boat against the dock with one foot. It seats two: one to row, one to sit in the back and have opinions. (Solar takes the oars.) Who’s getting in?', pick }, { stand: null }], go);
  }
  function playRow(T, done) {
    const F = T.F, g = T.now(), s = T.st, partner = s.picks.rower || null, RMm = T.RM.matches, PH = T.PHONE.matches;
    const B = RMm ? 0.84 : 0.66, DIST = 44, MAXB = 130, X = 44, Y = PH ? 60 : 70;
    const vw = F.clientWidth || 1, vh = F.clientHeight || 1, h = Math.min(PH ? 30 : 42, 44 * vw / vh), cq = n => `${(h * n).toFixed(2)}cqh`;
    const R = T.dyn(F, 'gro'); F.classList.add('rowing');
    R.style.setProperty('--u', `${h}cqh`);
    R.innerHTML = '<i class="wat"></i><i class="arch"></i><div class="rig"></div><i class="wat2"></i>' +
      '<div class="rmap"><svg viewBox="0 0 200 110" aria-hidden="true"><circle cx="112" cy="54" r="15"/><line x1="100" y1="46" x2="42" y2="23"/><path d="M28 88 C 70 102, 142 98, 168 62 C 182 34, 140 12, 100 18 C 58 24, 22 52, 28 88"/></svg><span class="n d">Dock</span><span class="n i">Shrine</span><span class="n b">Bridge</span><i class="mk"><b></b></i></div>' +
      '<div class="beat"><button type="button" class="oar l" data-o="l" aria-label="Left oar"><b>←</b><small>Left</small></button><span class="trk"><i class="tk"></i></span><button type="button" class="oar r" data-o="r" aria-label="Right oar"><b>→</b><small>Right</small></button></div>' +
      '<p class="rhint"><b>Practice · <span data-pr>0</span> / 4</b>Press ← as the marker reaches the left oar, → as it reaches the right. Four clean strokes and we cast off.<small>On a phone, tap the oars.</small></p>';
    const rig = R.querySelector('.rig'), wat = R.querySelector('.wat'), wat2 = R.querySelector('.wat2'), tk = R.querySelector('.tk'), mk = R.querySelector('.rmap .mk'), pth = R.querySelector('path'), hint = R.querySelector('.rhint');
    const pads = { l: R.querySelector('.oar.l'), r: R.querySelector('.oar.r') };
    wat.style.top = `calc(${Y}% - ${cq(0.22)})`; wat2.style.top = `calc(${Y}% + ${cq(0.06)})`;
    // Solar at the oars (her boat sheet: 0 the catch, 1 the pull, 2 the recovery), the hull in front of her legs. She faces
    // the stern, as a rower does, so the boat (drawn bow right) is mirrored and travels left; the passenger sits in the stern.
    // The near oar (props cell 2) hangs from the gunwale over the hull and swings with her stroke
    const me = T.actor(rig, 'solar', 'boat', X, `${Y}%`, { i: 2, h, cls: 'rower' });
    if (!me) { const d = T.el('i', 'drow', null, rig); d.style.left = `${X}%`; d.style.top = `${Y}%`; d.style.height = cq(0.8); }
    const BP = T.prop('props'), hullY = `calc(${Y}% + ${cq(0.17)})`;
    if (BP) T.cellEl(rig, BP, 0, X, hullY, { own: true, left: true, s: 1.9, h, cls: 'hull' });
    else { const d = T.el('i', 'dhull', null, rig); d.style.left = `${X}%`; d.style.top = hullY; d.style.width = cq(1.8); d.style.height = cq(0.5); }
    const oc = BP && BP.e.c[2];
    const oar = oc ? T.cellEl(rig, BP, 2, `calc(${X}% + ${cq(0.2)})`, `calc(${Y}% - ${cq(0.3)})`, { ax: oc[2], ay: oc[3] + oc[1] / 2, s: 0.66, h, cls: 'noar' }) : null;
    const swing = a => { if (oar) oar.el.style.transform = `rotate(${a}deg)`; };
    swing(96);
    if (BP && BP.e.n > 1) { mk.classList.add('art'); mk.querySelector('b').style.backgroundImage = `url(${T.propSrc(BP, 1)})`; }
    let pal = null;
    if (partner) { pal = T.el('div', 'pal', `<i style="background-image:url(${T.face(partner, 'happy')})"></i><span></span>`, rig); pal.style.left = `calc(${X}% + ${cq(0.66)})`; pal.style.top = `calc(${Y}% - ${cq(0.6)})`; }
    const call = i => { const txt = partner && CALLS[partner] && CALLS[partner][i]; if (!pal || !txt) return; const b = pal.querySelector('span'); b.textContent = txt; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); };
    const hud = T.dyn(F, 'hud', `<span class="t">The rowboat<small>${partner ? `Solar rows · ${T.name(partner)} has opinions` : 'Solar rows'}</small></span><span class="s"><b data-d>0</b><small>% round</small></span>`);
    const LEN = pth && pth.getTotalLength ? pth.getTotalLength() : 0;
    function mapAt(fr) {
      if (!LEN) return;
      const p = pth.getPointAtLength(LEN * fr), q = pth.getPointAtLength(Math.min(LEN, LEN * fr + 3)), still = Math.abs(q.x - p.x) + Math.abs(q.y - p.y) < 0.01;
      mk.style.left = `${p.x / 2}%`; mk.style.top = `${p.y / 1.1}%`;
      if (!still) mk.style.transform = `rotate(${(Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI).toFixed(1)}deg)`;
    }
    let t = 0, phase = 'practice', prac = 0, dist = 0, slips = 0, drift = 0, over = false, stun = 0, lastHit = -9, pullT = -9, nextMiss = 1, b0 = 0, late = false, m1 = false, m2 = false;
    const struck = {}, side = k => (k % 2 === 0 ? 'l' : 'r');
    function judge(txt, c) { const j = T.el('span', `jd ${c || ''}`, txt, R); setTimeout(() => j.remove(), 720); }
    function splash(o) { if (RMm) return; const sp = T.el('i', `spl ${o}`, null, rig); sp.style.left = `calc(${X}% + ${cq(0.22)})`; sp.style.top = o === 'r' ? `calc(${Y}% + ${cq(0.1)})` : `calc(${Y}% - ${cq(0.24)})`; setTimeout(() => sp.remove(), 700); }
    function paint() { const fr = Math.min(1, dist / DIST); hud.querySelector('[data-d]').textContent = Math.round(fr * 100); mapAt(fr); if (!RMm) F.style.setProperty('--row', (fr * 4 - 2).toFixed(2)); }
    function castOff() {
      if (phase !== 'practice') return;
      phase = 'row'; dist = 0; slips = 0; drift = 0; b0 = Math.round(t / B); hint.remove(); T.toast(F, 'Cast off!'); call(0); paint();
    }
    function good(k, perfect) {
      lastHit = t; pullT = t; splash(side(k)); judge(perfect ? 'Clean!' : 'Good', perfect ? 'p' : '');
      if (phase === 'practice') { prac++; const n = hint.querySelector('[data-pr]'); if (n) n.textContent = Math.min(4, prac); if (prac >= 4) castOff(); return; }
      dist += perfect ? 1.25 : 1; drift = Math.max(0, drift - 1); paint();
      const fr = dist / DIST;
      if (!m1 && fr >= 0.45) { m1 = true; T.toast(F, 'The island shrine'); }
      if (!m2 && fr >= 0.74) { m2 = true; T.toast(F, 'Under the bridge'); R.classList.add('under'); T.later(1500, () => R.classList.remove('under')); }
      if (dist >= DIST) finish();
    }
    function off(txt) {
      judge(txt, 'm');
      if (phase !== 'row' || over) return;
      slips++; drift++;
      if (drift >= 3) { drift = 0; dist = Math.max(0, dist - 1.5); T.fx(F, 'shake'); T.toast(F, 'Bumped the bank', true); call(1); paint(); }
    }
    function wrong(k) {
      judge('Same oar!', 'm'); stun = k + 1;
      if (!RMm) [[rig, 'rock'], [mk.querySelector('b'), 'spin']].forEach(([n, c]) => { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); });
      if (phase !== 'row' || over) return;
      slips++; T.toast(F, 'Same oar twice · the boat spins', true); call(2);
    }
    function press(o) {
      if (over || !T.alive(g) || paused(F) || (o !== 'l' && o !== 'r')) return;
      const k = Math.round(t / B), dt = t - k * B;
      pads[o].classList.remove('hit'); void pads[o].offsetWidth; pads[o].classList.add('hit');
      if (k < 1) return;
      if (struck[k]) { if (struck[k] === 1 && t - lastHit > 0.18 && k > stun) off('Too fast'); return; } // (2 = already counted as missed)
      struck[k] = 1; lastHit = t;
      if (k <= stun) return judge('Spinning…', 'm');
      if (o !== side(k)) return wrong(k);
      const e = Math.abs(dt);
      if (e <= 0.09) good(k, true); else if (e <= 0.2) good(k, false); else off(dt < 0 ? 'Early' : 'Late');
    }
    R.addEventListener('pointerdown', e => {
      const b = e.target.closest('[data-o]'); e.preventDefault();
      if (b) return press(b.dataset.o);
      const r = R.getBoundingClientRect(); press(e.clientX - r.left < r.width / 2 ? 'l' : 'r');
    });
    T.onKey(e => {
      if (e.repeat) return;
      const o = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' }[e.key];
      if (o) { e.preventDefault(); press(o); }
    });
    T.skippable(() => { if (over) return; over = true; end(true); });
    function finish() { if (over) return; over = true; T.skippable(null); if (me) me.show(2); T.later(800, () => end(false)); }
    T.loop(dt => {
      if (!R.isConnected || over) return false;
      if (paused(F)) return;
      t += dt;
      const u = t / B; // the marker: a swing between the oars; in steps of a quarter beat when motion is reduced
      tk.style.left = `${(50 - 50 * Math.cos(Math.PI * (RMm ? Math.floor(u * 4) / 4 : u))).toFixed(2)}%`;
      const kn = Math.ceil(t / B), to = kn * B - t, due = to < B * 0.4 && kn > stun ? side(kn) : '';
      pads.l.classList.toggle('due', due === 'l'); pads.r.classList.toggle('due', due === 'r');
      const ps = t - pullT < 0.26 ? 1 : due ? 0 : 2;
      if (me) me.show(ps);
      swing(ps === 1 ? 62 : ps === 0 ? 122 : 96);
      while (nextMiss * B + 0.21 < t) {
        const k = nextMiss++;
        if (phase === 'practice') { if (k >= 28) castOff(); continue; }
        if (!struck[k] && k > stun && k > b0) { struck[k] = 2; off('Missed'); }
        if (k - b0 > MAXB) { late = true; finish(); return false; }
      }
    });
    mapAt(0);
    function end(skipped) {
      T.skippable(null); F.classList.remove('rowing'); F.style.removeProperty('--row'); R.remove();
      const clean = !skipped && !late && slips <= 3;
      if (clean && partner) T.bond(partner, 1);
      const L = [{ t: skipped ? '(Solar lets the boat drift back in on its own.) Good enough. The pond isn’t going anywhere.'
        : late ? '(Solar rows the last stretch with the attendant blowing his whistle from the dock.) We saw most of the pond. Parts of it twice.'
        : clean ? '(Solar ships the oars like she’s done it all her life and steps onto the dock without looking down.) The attendant gives me a little bow. I give him one back.'
        : '(Solar steps onto the dock with one wet sock and her chin up.) Nobody saw that. Everybody saw that. The koi saw that.' }];
      const say = partner && ROWED[partner] && ROWED[partner][clean ? 0 : 1];
      if (say && !skipped) L.push({ who: partner, m: clean ? 'happy' : 'neutral', stand: { id: partner, m: clean ? 'happy' : 'neutral' }, t: say }, { stand: null });
      T.scene(F, L, () => { hud.remove(); done({ won: clean, grade: clean ? (slips === 0 ? 'S' : 'A') : 'B', slips, skipped: !!skipped }); });
    }
  }

  /* ── 5 · the petal catch ── */
  // (the near oar above: props cell 2, handle end on the gunwale.) The three florets on props cell 4, as cut Dec 19 (the trimmed cell is 329 x 359): [x, y, w, h]
  const FLO = [[26, 0, 151, 147], [206, 142, 123, 105], [0, 208, 128, 151]], FLO_W = 329, FLO_H = 359;
  function floret(T, parent) {
    const P = T.prop('props'), e = T.el('i', 'flo', null, parent), c = P && P.e.c[4];
    if (c && c[0] === FLO_W && c[1] === FLO_H) {
      const b = FLO[Math.floor(Math.random() * FLO.length)];
      e.classList.add('art'); e.style.backgroundImage = `url(${T.propSrc(P, 4)})`;
      e.style.backgroundSize = `${(FLO_W / b[2] * 100).toFixed(1)}% ${(FLO_H / b[3] * 100).toFixed(1)}%`;
      e.style.backgroundPosition = `${(b[0] / (FLO_W - b[2]) * 100).toFixed(1)}% ${(b[1] / (FLO_H - b[3]) * 100).toFixed(1)}%`;
      e.style.aspectRatio = `${b[2]} / ${b[3]}`;
    }
    return e;
  }
  const GIFT = {
    haechan: [{ who: 'haechan', m: 'surprised', t: 'For me. Wow. Okay. I’m going to be so normal about this.' }, { t: 'He slides it into the back of his phone case, behind the clear part, where he’ll see it every time. Very normal.' }],
    jungwon: [{ who: 'jungwon', m: 'flustered', t: 'Thank you. Do you press it? I’ll press it. I have a dictionary for that. For words, I mean. And now this.' }, { t: 'He carries it the rest of the day in a folded handkerchief, like a document.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Hold it up first. Higher. …Okay. Now it’s mine.' }, { t: 'She films it for four seconds before she takes it. Then she takes it.' }],
    jihoon: [{ who: 'jihoon', m: 'happy', t: 'Prettiest thing in the garden, and you’re just handing it out.' }, { t: 'He means the floret. Probably.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'I’M KEEPING IT FOREVER. Where do I put it. Somebody tell me where to PUT it.' }, { t: 'It goes inside her train pass holder. She shows the ticket gate on the way home.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Good one. Symmetrical. I’m putting it in my phone case, and nobody else can have it.' }, { t: 'She checks it against the light first. It passes.' }],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'A flower from a fan. Finally. Behind my ear. No, the other ear. That’s my good side.' }, { t: 'It stays behind her ear all the way home. She will not let anyone on the train forget it.' }],
    yukari: [{ who: 'yukari', m: 'surprised', t: 'Wait, for me? …Okay, that’s actually really cute. Don’t tell Junpei I said cute.' }, { t: 'It goes in her wallet, behind the train pass, where nobody looks.' }],
    fuuka: [{ who: 'fuuka', m: 'happy', t: 'Oh! It’s perfect. I’ll keep it in the lid of the bento box, so I see it every time I open it.' }, { t: 'She holds it in her cupped hand the whole way to the lawn, so it won’t bruise.' }],
    aigis: [{ who: 'aigis', m: 'neutral', t: 'I will keep it. I do not have a book to press it in. I will acquire a book.' }, { t: 'She says it like a mission. It probably is one now.' }],
    junpei: [{ who: 'junpei', m: 'surprised', t: 'Dude. For real? I’m gonna press it in my roll-call book. Right in with the attendance.' }, { t: 'He tucks it under his cap for now. For safety, he says.' }]
  };
  function petals(T, done) {
    const F = T.F;
    T.setBg(F, BG('tunnel'), 'brightness(.85)');
    const who = T.only(['hyein'], ['hanni', 'yukari', 'haechan'])[0];
    const L = [{ k: 'The tunnel<small>Three o’clock</small>', t: 'A wind comes down the tunnel and the whole roof lets go a little. White florets, turning, taking their time.' }];
    if (who) L.push({ who, m: 'happy', stand: { id: who, m: 'happy' }, t: { hyein: 'If you catch one before it lands, you get to keep the wish. I read it somewhere. I might have written it somewhere.', hanni: 'CATCH ONE. If you catch one before it lands, it’s lucky! Everybody knows that!', yukari: 'You’re supposed to catch one before it lands. For luck. Don’t ask me who decided.', haechan: 'Bet you can’t catch ten before they hit the ground. Bet you a cider.' }[who] });
    L.push({ sfx: 'bag-drop', stand: null, t: '(Solar puts her bag down on a bench and holds up both hands.) I always wanted to press one in a book. Ten. I’ll take the best one.' });
    T.scene(F, L, () => T.card(F, { k: 'Under the trellis', t: 'Catch the <span>wisteria</span>', p: 'Move under the falling florets: ← → or A D, or drag. Ten in her hands before six touch the path.' }, () => playPetals(T, done), 3000));
  }
  function playPetals(T, done) {
    const F = T.F, g = T.now(), s = T.st, RMm = T.RM.matches, PH = T.PHONE.matches, NEED = 10, LIVES = 6, GY = PH ? 80 : 88, h = PH ? 30 : 46; // (Dec 28) a little nearer and bigger on the tunnel path
    T.setBg(F, BG('tunnel'), 'brightness(.5) saturate(.8)'); // the white florets have to read against a white tunnel
    const P = T.dyn(F, 'gpc');
    P.innerHTML = '<p class="rhint"><b>Practice</b>Move under a falling floret so it lands in her hands: ← → or A D, or drag. Catch one to begin.</p><div class="lives"></div>';
    const hint = P.querySelector('.rhint'), lives = P.querySelector('.lives');
    // the trellis overhead: the white cascade (props cell 3) hung along the top edge
    const HP = T.prop('props');
    if (HP && HP.e.n > 3) [4, 17, 31, 46, 60, 74, 89].forEach((x, i) => { const w = T.el('i', 'hang', null, P); w.style.left = `${x}%`; w.style.height = `${[30, 22, 27, 20, 29, 23, 28][i] * (PH ? 0.8 : 1)}cqh`; w.style.backgroundImage = `url(${T.propSrc(HP, 3)})`; w.style.animationDelay = `${-i * 0.7}s`; });
    for (let i = 0; i < LIVES; i++) T.el('i', null, null, lives);
    const me = T.actor(P, 'solar', 'boat', 50, `${GY}%`, { i: 3, h, cls: 'catcher' });
    const dme = me ? null : T.el('i', 'dme', null, P);
    if (dme) { dme.style.top = `${GY}%`; dme.style.height = `${h}cqh`; }
    const hud = T.dyn(F, 'hud', `<span class="t">Catch the wisteria<small>Ten in her hands before six touch the path</small></span><span class="s"><b data-n>0</b><small>/ ${NEED}</small></span>`);
    let x = 50, face = 1, tgt = null, drag = false, t = 0, phase = 'practice', got = 0, down = 0, pdown = 0, spawnT = 0.5, lastX = 50, poseT = -9, over = false, FL = [];
    const held = { l: false, r: false }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const place = () => { const n = me ? me.el : dme; n.style.left = `${x.toFixed(2)}%`; n.classList.toggle('l', face < 0); };
    function spawn() {
      const prac = phase === 'practice', sg = Math.random() < 0.5 ? -1 : 1;
      let nx = prac ? x + sg * (10 + Math.random() * 12) : lastX + sg * (8 + Math.random() * 34);
      if (nx < 8 || nx > 92) nx = prac ? x - sg * (10 + Math.random() * 12) : lastX - sg * (8 + Math.random() * 34);
      nx = clamp(nx, 8, 92); lastX = nx;
      FL.push({ x: nx, y: -6, vy: (RMm ? 18 : 22) + Math.random() * (prac ? 2 : 8), ph: Math.random() * 6.28, amp: RMm ? 0 : 2 + Math.random() * 3, rot: Math.random() * 360, vr: RMm ? 0 : (Math.random() - 0.5) * 150, el: floret(T, P), live: true });
    }
    function begin() { if (phase !== 'practice') return; phase = 'play'; hint.remove(); FL.forEach(f => { if (f.live) { f.live = false; f.el.remove(); } }); spawnT = 0.7; T.toast(F, 'Now ten'); }
    function caught(fx, fy) {
      poseT = t;
      const p = T.el('span', 'pop', phase === 'practice' ? 'Got it' : `${got + 1}`, P); p.style.left = `${fx}%`; p.style.top = `${fy}%`; setTimeout(() => p.remove(), 700);
      if (phase === 'practice') return begin();
      got++; hud.querySelector('[data-n]').textContent = got;
      if (got >= NEED) finish(true);
    }
    function landed(f) {
      f.el.classList.add('down'); setTimeout(() => f.el.remove(), 1500);
      if (phase === 'practice') { if (++pdown >= 4) begin(); return; }
      down++; const m = lives.children[down - 1]; if (m) m.classList.add('on');
      if (down >= LIVES) finish(false);
    }
    const aim = e => { const r = P.getBoundingClientRect(); tgt = clamp((e.clientX - r.left) / (r.width || 1) * 100, 6, 94); };
    P.addEventListener('pointerdown', e => { if (over || paused(F)) return; drag = true; aim(e); e.preventDefault(); });
    P.addEventListener('pointermove', e => { if (drag) aim(e); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => P.addEventListener(n, () => { drag = false; tgt = null; }));
    const KEY = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' };
    T.onKey(e => { const o = KEY[e.key]; if (o) { e.preventDefault(); held[o] = true; } });
    T.onKey(e => { const o = KEY[e.key]; if (o) held[o] = false; }, true);
    T.skippable(() => { if (over) return; over = true; end(false, true); });
    function finish(won) { if (over) return; over = true; T.skippable(null); if (me) me.show(won ? 5 : 4); T.later(1000, () => end(won, false)); }
    T.loop(dt => {
      if (!P.isConnected || over) return false;
      if (paused(F)) { held.l = held.r = false; drag = false; tgt = null; return; }
      t += dt;
      // her cupped hands are a fifth of her height in front of her (off, in % of the width); a floret within `tol` of them
      // is caught. tol > off, so anything between her two facings is always in reach. Keys turn her; a drag brings her
      // hands (not her feet) under the finger, and a short step back doesn't turn her round
      const W = F.clientWidth || 1, H = F.clientHeight || 1, v = Math.min(95 * H / W, 90), off = 0.2 * h * H / W, tol = Math.max(5, off * 1.15), handY = GY - 0.97 * h;
      let dir = (held.r ? 1 : 0) - (held.l ? 1 : 0), step = v * dt, turn = true;
      if (!dir && tgt != null) { const d = tgt - (x + face * off); if (Math.abs(d) > 0.4) { dir = d > 0 ? 1 : -1; turn = Math.abs(d) > 2 * off + 1.5; if (!turn) step = Math.min(step, Math.abs(d)); } }
      if (dir) { x = clamp(x + dir * step, 6, 94); if (turn) face = dir; }
      place();
      spawnT -= dt;
      if (spawnT <= 0) {
        if (phase !== 'practice' || !FL.some(f => f.live)) spawn();
        spawnT = phase === 'practice' ? 0.6 : (1.15 - 0.4 * got / NEED) * (RMm ? 1.25 : 1);
      }
      const hx = x + face * off;
      FL.forEach(f => {
        if (!f.live || over) return;
        f.y += f.vy * dt; f.rot += f.vr * dt;
        const fx = f.x + Math.sin(t * 1.5 + f.ph) * f.amp * (H / W);
        f.el.style.left = `${fx.toFixed(2)}%`; f.el.style.top = `${f.y.toFixed(2)}%`; f.el.style.transform = `rotate(${f.rot.toFixed(0)}deg)`;
        if (f.y >= handY - 1.5 && f.y <= handY + 8 && Math.abs(fx - hx) <= tol) { f.live = false; f.el.remove(); caught(fx, f.y); }
        else if (f.y >= GY + 1) { f.live = false; landed(f); }
      });
      if (FL.length > 40) FL = FL.filter(f => f.live);
      if (me && !over) me.show(t - poseT < 0.45 ? 4 : 3);
    });
    place();
    function end(won, skipped) {
      T.skippable(null); P.remove(); T.setBg(F, BG('tunnel'), 'brightness(.85)');
      const L = [];
      if (won) {
        // who she can give the best one to: whoever she has spent the day with first, six names at most
        const seen = [s.picks.rower].concat(s.plan.map(p => p.who)).filter(Boolean);
        const list = seen.concat(MAINS, ['fuuka', 'yukari', 'aigis', 'junpei']).filter((w, i, a) => T.came(w) && GIFT[w] && a.indexOf(w) === i).slice(0, 6);
        const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.floret = w; T.bond(w, 1); T.save(); }, go: [{ stand: { id: w, m: 'happy' } }].concat(GIFT[w], [{ stand: null }]) }));
        pick.push({ t: '(Keep it. Press it in a book.)', fn: () => { s.picks.floret = 'solar'; T.save(); }, go: [{ sfx: 'book-close', t: '(Solar opens her student handbook to the middle and shuts the floret inside.) An old wish, done. It’ll be flat by June.' }] });
        L.push({ t: '(Solar opens her hands.) Ten. Nine good ones, and one that’s perfect: five petals, not a mark on it. Who gets the best one?', pick });
      } else {
        const w = T.only(['haechan'], ['hanni', 'yukari', 'hyein'])[0];
        L.push({ t: skipped ? '(Solar lets them fall and picks the cleanest one up off the path.) This one counts. I’m saying it counts.' : '(Solar picks the cleanest one up off the path and blows the dust off it.) This one counts. I’m saying it counts.' });
        if (w && !skipped) L.push({ who: w, m: 'happy', stand: { id: w, m: 'happy' }, t: { haechan: 'It touched the ground. I’m not telling anyone. I’m telling everyone.', hanni: 'IT COUNTS. I’m the judge and it counts!', yukari: 'It counts. Five-second rule. That’s flowers too.', hyein: 'Ground ones are luckier. I just decided.' }[w] }, { stand: null });
      }
      T.scene(F, L, () => { hud.remove(); done({ won: !!won, grade: won ? (down === 0 ? 'S' : 'A') : 'B', got, down, skipped: !!skipped }); });
    }
  }

  /* ── 6 · the self-timer ── */
  // ten seconds on the bench's camera: run back into frame before it goes off. No way to fail it: the shot is taken either way
  function selfTimer(T, cb) {
    const F = T.F, c = T.came, g = T.now();
    const Z = T.dyn(F, 'gst', '<i class="cam"></i><b class="num">10</b><p class="cap">The little red light starts to blink.</p><div class="go"><button type="button" class="fb">(Run.)</button></div>');
    const num = Z.querySelector('.num'), cap = Z.querySelector('.cap'), btn = Z.querySelector('button'), cam = Z.querySelector('.cam');
    const BP = T.prop('props'), cc = BP && BP.e.c[5];
    // (cell 5 holds the camera on its tripod, left, and the open bento, right: the camera is its first 179 of 468 px)
    if (cc && cc[0] === 468) { cam.classList.add('art'); cam.style.backgroundImage = `url(${T.propSrc(BP, 5)})`; cam.style.backgroundSize = `${(468 / 179 * 100).toFixed(1)}% 100%`; cam.style.backgroundPosition = '0 0'; }
    const CAPS = { 8: c('hanni') ? 'Hanni is yelling squeeze in. Nobody is squeezing in.' : '', 7: c('jungwon') ? 'Jungwon is the only one looking at the lens.' : '', 6: c('yunjin') ? 'Yunjin has found her good side. It’s all of them.' : '',
      5: c('haechan') ? 'Haechan has left a gap in the front row. Exactly her size.' : 'There’s a gap in the front row. Exactly her size.', 4: c('hyein') ? 'Hyein is holding a floret up like evidence.' : '', 3: 'The light blinks faster.', 2: c('jihoon') ? 'Jihoon crouches down in front and waves her in.' : '' };
    let left = 10, acc = 0, ran = null, fin = false, rate = 1;
    function run() { if (ran != null || fin) return; ran = left; rate = 5; btn.disabled = true; cap.textContent = 'She runs.'; }
    btn.addEventListener('click', e => { e.stopPropagation(); run(); });
    T.onKey(e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); } });
    btn.focus({ preventScroll: true });
    T.loop(dt => {
      if (!Z.isConnected || fin) return false;
      if (paused(F)) return;
      acc += dt * rate;
      while (acc >= 1) {
        acc -= 1; left--;
        num.textContent = Math.max(0, left);
        if (!T.RM.matches) { num.classList.remove('tick'); void num.offsetWidth; num.classList.add('tick'); }
        if (ran == null && CAPS[left]) cap.textContent = CAPS[left];
        if (left <= 0) { fin = true; T.fx(F, 'flash'); Z.remove(); const out = ran == null ? 'late' : ran >= 6 ? 'early' : 'close'; setTimeout(() => { if (T.alive(g)) cb(out); }, 0); return false; }
      }
    });
  }
  function photo(T, done) {
    const F = T.F, s = T.st, c = T.came, mains = MAINS.filter(c);
    T.setBg(F, BG('lawn'), 'brightness(.85)');
    T.card(F, { k: 'The lawn · before the gate', t: 'Ten <span>seconds</span>', p: 'One camera, one bench, a self-timer. Everybody in.' }, () => {
      const A = [];
      if (c('yukari')) A.push({ k: 'The lawn<small>Half past three</small>', who: 'yukari', m: 'happy', stand: { id: 'yukari', m: 'happy' }, t: mains.length ? 'Photo! Before anybody gets on a train. Guesthouse first, then the dorm, then everybody. Solar, you’re in all three.' : 'Photo! Before anybody gets on a train. Everybody in. Solar, you’re in the middle.' });
      A.push({ sfx: 'beep', stand: null, k: 'The lawn<small>Half past three</small>', t: '(Solar props her camera on the bench and finds the self-timer.) Ten seconds. The bench is a long way from the front row.' });
      T.scene(F, A, () => selfTimer(T, out => {
        const L = [T.cgLine(BG('photo')),
          { t: out === 'early' ? '(Solar makes it back with time to spare, so somebody pulls her into the front row by the sleeve anyway.) The shutter gets all of it: the skid, the laugh, one braid still in the air.'
            : out === 'close' ? '(Solar skids into the front row on the last blink.) Peace sign. One braid still in the air. The shutter gets all of it.'
            : '(The shutter goes while Solar is still sliding in.) Peace sign, mid-skid, one braid in the air. It’s the best one we’ll take all day.' }];
        if (c('haechan')) L.push({ who: 'haechan', m: 'smirk', t: 'I gave you rabbit ears. They’re permanent now. That’s how photos work.' });
        if (c('jungwon')) L.push({ who: 'jungwon', m: 'neutral', t: 'I believe I was the only one looking at the camera. I’d like that noted.' });
        L.push(() => { s.photo = { run: out, n: mains.length + 1 }; T.flag('trip.garden.photo'); T.save(); T.toast(F, 'The photo went in the album', true); });
        if (T.eer) L.push(
          { t: '(Solar picks the camera up off the bench and thumbs back to the shot.)' },
          () => { F.classList.add('eer'); T.fx(F, 'redflash'); T.cg(BG('photo-red')); },
          { sfx: 'glitch', t: 'Red. On the little screen the wisteria is red, every cluster, and nothing else in the picture has changed.', red: true },
          { t: '(She counts heads.) There’s one more of us than there are of us. Back row, under the trellis. Tall. Standing very straight. The flowers hang right down over the face.' },
          { t: '(Solar looks up.) White flowers. The bench. Nobody is standing under the trellis. Nobody was.' },
          () => { F.classList.remove('eer'); T.cg(BG('photo')); },
          { sfx: 'click', t: '(She presses the button again.) White. All of us, and nobody else. Everyone’s laughing. I put the camera in my bag and I do up both clasps.' });
        L.push(T.cgLine(null));
        if (c('yukari')) L.push({ who: 'yukari', m: 'happy', stand: { id: 'yukari', m: 'happy' }, t: c('junpei') ? 'Okay, one more! Somebody wake Junpei. …No, leave the cap on. It’s funnier.' : 'Okay, one more! Nobody move!' }, { stand: null });
        T.scene(F, L, () => done());
      }));
    }, 1800);
  }

  /* ── 7 · the last walk through the tunnel ── */
  function tunWalk(T, w) {
    const both = T.came('hanni') && T.came('yunjin'), dating = T.dating(w);
    const L = {
      haechan: [{ who: 'haechan', m: 'neutral', t: 'Hold still. You’ve got garden on you.' },
        { t: '(He picks a floret out of her braid and holds it up between two fingers, like evidence.) I spent an hour today catching those. One of them caught me back.' },
        { who: 'haechan', m: 'smirk', t: 'I’m keeping it. Finders. You can have it back when you’re nicer to me.' },
        { t: '(Solar looks at him sideways and doesn’t ask for it back.) Our hands swing the same way the whole length of the tunnel. Not touching. I notice anyway.' }]
        .concat(dating ? [{ t: 'Somewhere around the tenth arch they’re touching, and neither of us slows down.' }] : []),
      jungwon: [{ who: 'jungwon', m: 'neutral', t: 'The exit is this way. Then left at the ticket hut. I checked twice, so—' },
        { t: '(Solar puts one hand on the edge of the map and tips it down.) He isn’t looking at the map. He hasn’t been for a while. There’s a floret on his shoulder, and I’m not going to tell him.' },
        { who: 'jungwon', m: 'flustered', t: '…I was looking at the route. The route is behind you. That’s all.' },
        { sfx: 'page', t: 'He folds the map wrong for the first time all day. It goes in his pocket like that.' }]
        .concat(dating ? [{ t: '(She takes the floret off his shoulder herself, slowly.) He forgets the route entirely.' }] : []),
      minji: [{ who: 'minji', m: 'neutral', t: 'Walk toward me. Slow. Don’t look at the camera.' },
        { t: '(Solar puts her hands behind her back and looks straight down the lens.) I’m looking at the camera. I’m going to keep looking at the camera.' },
        { who: 'minji', m: 'happy', t: '…Fine. Keep doing it wrong. It’s better.' },
        { t: 'She doesn’t lower the camera until the last arch. Minji films everything. She doesn’t keep everything. I think she’s keeping this.' }]
        .concat(dating ? [{ t: 'When the red light goes off she’s still looking. Without the camera, this time.' }] : []),
      jihoon: [{ who: 'jihoon', m: 'happy', t: 'And on your left, flowers. On your right, more flowers. Above you, and I can’t stress this enough—' },
        { t: '(Solar shakes her head and keeps walking.) He’s doing the whole tunnel backward with his arms out, like he built it. There’s a floret behind my ear. He put it there at the first arch, and I let him.' },
        { who: 'jihoon', m: 'happy', t: 'I won’t hit a post. I’ve got you watching where I’m going. That’s the whole plan.' },
        { t: 'He doesn’t hit a post. I’d have let him hit one. Probably.' }]
        .concat(dating ? [{ t: '…No. I’d have caught his sleeve.' }] : []),
      hanni: both ? [{ who: 'hanni', m: 'happy', t: 'Arms! Link arms! It’s the rule of the tunnel! I just made it, it’s still a rule!' },
        { t: '(Solar gets an arm taken on each side.) Yunjin wasn’t invited. Yunjin has never once needed to be.' },
        { who: 'yunjin', m: 'happy', t: 'I’m the soundtrack. Keep walking.' },
        { t: 'Hanni tucks a floret into my braid without breaking step. Yunjin sings something that doesn’t have words yet. We take up the whole path, and nobody minds.' }]
        : [{ who: 'hanni', m: 'happy', t: 'Arms! Link arms! It’s the rule of the tunnel! I just made it, it’s still a rule!' },
          { t: '(Solar gets her arm taken.) Hanni tucks a floret into my braid without breaking step and narrates the whole tunnel like a nature program.' },
          { who: 'hanni', m: 'happy', t: 'And here we see two girls who had the BEST day. Rare. Beautiful. Do not disturb.' }],
      yunjin: both ? [{ who: 'yunjin', m: 'happy', t: 'Okay, I need a walking song. For the tunnel. You’re the beat. Just walk.' },
        { t: '(Solar walks. Yunjin sings to it with her head tipped back.) Hanni hears it from the far end and comes running, and now I’ve got an arm on each side and a floret going into my braid.' },
        { who: 'hanni', m: 'happy', t: 'You can’t have a tunnel song without me! I’m the clapping!' },
        { t: 'It isn’t a real song yet. We sing it all the way to the gate anyway.' }]
        : [{ who: 'yunjin', m: 'happy', t: 'Okay, I need a walking song. For the tunnel. You’re the beat. Just walk.' },
          { t: '(Solar walks. Yunjin sings to it with her head tipped back, one arm through mine.) A family coming the other way stops to listen.' },
          { who: 'yunjin', m: 'happy', t: 'It isn’t a real song yet. You’re in it when it is. Sorry. That’s decided.' }],
      hyein: [{ who: 'hyein', m: 'neutral', t: 'Walk slow. I’m choosing one.' },
        { t: '(Solar walks slow.) Hyein inspects every cluster we pass, like a jeweler. At the last arch she picks one floret, exactly one, and puts it in my hand.' },
        { who: 'hyein', m: 'happy', t: 'That’s the best one in the tunnel. I checked all of them. Don’t lose it.' }],
      yukari: [{ who: 'yukari', m: 'happy', t: 'Okay, be honest. Good idea? The garden. Me. Good idea?' },
        { t: '(Solar tells her it was a great idea.) She tries not to look that pleased, and misses by a mile.' },
        { who: 'yukari', m: 'neutral', t: 'I saw it on a poster at the station and thought, that’s a day off. A real one. We don’t get a lot of those. …Don’t make it weird.' }],
      fuuka: [{ who: 'fuuka', m: 'happy', t: 'Every box came back empty. Every single one. I checked twice.' },
        { t: '(Solar carries the empty boxes so Fuuka can look up.) She walks the whole tunnel with her head back and her mouth a little open, and at the end she thanks me. For the boxes.' },
        { who: 'fuuka', m: 'neutral', t: 'Next time I’ll make the plum ones for everybody. I only made one because I wasn’t sure.' }],
      aigis: [{ who: 'aigis', m: 'neutral', t: 'I have been told flowers are for looking at. I have looked at these for five hours. I am not finished.' },
        { t: '(Solar slows down to her pace, which is very slow.) A floret lands on Aigis’s shoulder. She stops walking, so it won’t fall off.' },
        { who: 'aigis', m: 'happy', t: 'Please walk ahead. I will arrive when it lets go.' },
        { t: 'I wait with her. It takes four minutes. Neither of us says a word about it.' }]
    }[w] || [];
    return L;
  }
  // what whoever she walked with says, on the rare (one line each; nobody explains anything)
  const QUIET = {
    haechan: 'You went quiet. …Long tunnel, right? It felt shorter this morning.',
    jungwon: 'Are you alright? You stopped talking. …It did seem shorter this morning. I’d have to check the map.',
    minji: 'You stopped talking. …It’s longer going out. Weird.',
    jihoon: 'Hey. You went quiet. …Is it me, or was this shorter on the way in?',
    hanni: 'Why’d you stop talking? …Wasn’t this SHORTER this morning?',
    hyein: 'You’re counting. …I got twenty-four this morning. I’m not counting now.',
    yunjin: 'You dropped the beat. …Long tunnel. Was it this long before?',
    yukari: 'You okay? You went quiet. …It’s long, right? It felt shorter this morning.',
    fuuka: 'Are you alright? …It feels longer than it did this morning. I’m sure it’s only because we’re tired.',
    aigis: 'You have stopped speaking. …This tunnel was eighty meters this morning. I will not measure it now.' };
  const TUN_CG = { haechan: 'tunnel-haechan', jungwon: 'tunnel-jungwon', minji: 'tunnel-minji', jihoon: 'tunnel-jihoon', hanni: 'tunnel-friends', yunjin: 'tunnel-friends' };
  function tunnel(T, done) {
    const F = T.F, s = T.st, c = T.came;
    T.setBg(F, BG('tunnel'), 'brightness(.9)');
    T.card(F, { k: 'Four o’clock', t: 'The long way <span>out</span>', p: 'The gate is back through the tunnel. The light’s gone low and gold, and the path is almost empty.' }, () => {
      const clearUp = () => { F.querySelectorAll('.stand').forEach(n => n.remove()); T.cg(null); };
      // the rare's second beat: the walk out, after the pick's own lines (w: who she walked with, or nobody)
      const out = w => !T.eer ? [] : [
        () => { F.classList.add('eer', 'redart'); T.setBg(F, BG('tunnel-red')); T.fx(F, 'redflash'); },
        { sfx: 'steps-grass', t: '(Solar counts the posts on the way out. She doesn’t mean to.) Twenty-two. Twenty-three. Twenty-four.', red: true },
        { t: 'Twenty-five. Twenty-six. The gate is the same small square of light it was ten posts ago.', red: true },
        { sfx: 'glitch', t: '(She stops counting at thirty-one.) There were twenty-four coming in. The flowers overhead aren’t white anymore, and I’m not going to look up to check.' },
        w ? { who: w, m: 'neutral', stand: { id: w, m: 'neutral' }, t: QUIET[w] || QUIET.yukari } : { t: 'Nobody else is on the path. It was shorter this morning. I’m sure it was shorter.' },
        () => { F.classList.remove('eer', 'redart'); T.setBg(F, BG('gate'), 'brightness(.8)'); },
        { stand: null, t: '(At the gate Solar looks back.) White. Twenty-four posts a side. I count them twice from here to be sure, and then I stop, because there’s a train.' }];
      const list = MAINS.concat(['yukari', 'fuuka', 'aigis']).filter(c);
      const pick = list.map(w => {
        const open = () => { if (TUN_CG[w] && T.cg(BG(TUN_CG[w])) === 'cg') return; F.appendChild(Object.assign(document.createElement('img'), { className: 'dyn stand', alt: '', src: T.face(w, 'happy') })); };
        return { t: T.name(w), fn: () => { s.picks.tunnel = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); }, go: [open].concat(tunWalk(T, w), [clearUp], out(w)) };
      });
      const counted = c('hyein') ? 'Hyein counted them out loud this morning, to annoy the map.' : 'I counted them this morning, coming in.';
      const L = pick.length
        ? [{ k: 'The tunnel · 5/4', t: `(Solar hangs back at the mouth of the tunnel while the others drift toward the gate.) Twenty-four posts a side. ${counted} One more walk through. Who with?`, pick }, { stand: null }]
        : [{ k: 'The tunnel · 5/4', t: '(Solar walks the tunnel one more time on her own.) Twenty-four posts a side. I counted them this morning, coming in. The light comes through in coins.' }].concat(out(null));
      L.push({ bg: 'eqx-station-platform-day', filter: 'brightness(.7) sepia(.2)', k: 'Home<small>The local, two stops down</small>', t: c('junpei') && c('aigis') ? '(Solar shakes a last floret out of her collar on the platform.) Junpei is asleep on Aigis again. The boxes are empty. Home before dark. Good day.' : '(Solar shakes a last floret out of her collar on the platform.) The boxes are empty, and my shoes are full of gravel. Home before dark. Good day.' });
      // NEW (Dec 28): the local home
      T.beat([
        { bg: 'eqx-train-car-inside', filter: 'brightness(.8) sepia(.2)', sfx: 'door-close', t: 'The local is full of people holding flowers they weren’t supposed to pick. Nobody’s talking. It’s the good kind of quiet, mostly.' },
        { who: 'fuuka', m: 'happy', t: 'Thank you for coming. All of you. Next time I’ll make more. I’ll make so many.' },
        { who: 'hanni', m: 'happy', t: 'Same time next year! Everybody say it. SAY IT.' },
        { need: 'hanni', t: 'Everybody says it. (Solar says it too.) You shouldn’t promise a year. I know that better than anyone on this train. I say it anyway.' },
        { stand: null, t: 'There’s one floret left in my collar after all. I find it at the second stop and close my hand on it, and it’s still white.' }
      ]).forEach(x => L.push(x));
      T.scene(F, L, () => T.card(F, { k: 'Outing complete', t: 'Back to <span>Iwatodai</span>', p: 'Two stops down the line. The evening is still hers.' }, () => done(), 3200));
    }, 1800);
  }

  D.garden = {
    id: 'garden', title: 'The wisteria garden', place: 'The wisteria garden', music: 'trip', bg: BG('gate'),
    cal: { from: '5/4', to: '5/4', place: 'The wisteria garden', slots: ['early', 'after', 'evening', 'late'], only: { '5/4': ['early', 'after'] },
      note: 'Greenery Day at the white wisteria garden, two stops up the line. Home before evening.' },
    /* The eight mains plus this outing's S.E.E.S. (EQUINOX-PLAN): Yukari (her idea), Fuuka (the picnic), Junpei, Aigis */
    cast: ['yukari', 'junpei', 'fuuka', 'aigis', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    days: { '5/4': { early: ['invite', 'train', 'settle'], after: ['plan', 'picnic', 'lull', 'boat', 'petals', 'photo', 'closing', 'tunnel'] } },
    // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click). picnic, photo and tunnel open on
    // their own title cards, which wait now too
    at: {
      train: { k: '5/4 · Greenery Day', t: 'Iwatodai <span>Station</span>', p: 'The ten o’clock local, two stops up the line.' },
      settle: { k: 'Late morning', t: 'The <span>lawn</span>' },
      plan: { k: 'Late morning', t: 'Until <span>four</span>', p: 'Tunnel, pond, tea house, lawn.' },
      lull: { k: 'Early afternoon', t: 'After <span>lunch</span>' },
      boat: { k: 'Two o’clock', t: 'The boat <span>pond</span>' },
      petals: { k: 'Three o’clock', t: 'The <span>tunnel</span>' },
      closing: { k: 'A quarter to four', t: 'The lawn, <span>emptying</span>' }
    },
    parts: { invite: Object.assign(invite, { noBegin: true }), train, settle, plan, picnic, lull, boat, petals, photo, closing, tunnel }
  };
})();
