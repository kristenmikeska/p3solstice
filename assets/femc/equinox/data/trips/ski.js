/* Persona 3: Equinox · the ski weekend (demo 105, mockups/equinox-ideas/trip-snow.html, ported Dec 4 2026; the engine is
   equinox/trips.js, whose header documents the data shape). Trip id 'snow' (the art's name: eqx-trip-snow-*, trips/snow/).
   Dates (Dec 23 2026, Kat's trip-spacing rule: a week between multi-day trips; was Sun 1/9 to Mon 1/10, three days after the
   inn): Sat 1/15 to Sun 1/16. Gekkoukan is shut on Saturday 1/15 for the entrance tests (calendar.js events; Jungwon's and
   Jaehyun's 1/15 texts), so the weekend is free; home on Sunday afternoon, in time for the dorm's Sunday supper (1/16 evening,
   story-between-3.js), which the cal's `only` leaves to the day. Set up by the dorm-chat text on 1/12 (texts.js).
   Who comes: the dorm and the friends Solar has met, each if around (trips.js `around`). Declinable: the invitation has
   "(Stay home this time.)", which gives the two days back.
   The day:   1/15  early    depart (title card, the invitation, the lodge)
                    after    plan (the planner: Day 1 morning, afternoon)
                    evening  downhill (the last run; the rare whiteout and the figure in red)
                    late     lodge (the fire with whoever she picks; the rare 2 a.m. chairlift)
              1/16  early    siege (the snowball siege, dorm vs guesthouse)
                    after    home (the bus down)
                    evening  not a trip slot (cal `only`): the Sunday supper and the rest of the day are ordinary
   Ported as the demo plays, with (lead's decisions, Dec 2): one night not two (Day 1 ends at the fire, Day 2 is the siege and
   the bus); the snowball teams are the dorm (Solar, with Haechan by her when he came) against the guesthouse (Jungwon, Jihoon,
   Minji: whoever came), Jungwon captains his side when he's there (a NEW line), Koromaru referees (if he came); if nobody from
   the guesthouse came, the demo's Junpei, Akihiko and Ken hold the other fort. The figure in red is never explained. Pick lists
   filtered by who came; ♪: planner picks +1, a siege win +1 to Solar's partner, the fire pick +2 and +1 more when dating them.
   Minji is a fire pick now (Kat's CG fire-minji; NEW lines). Akihiko's shout after the rare run falls to whoever came.
   Art in use (EQX_TRIPS.snow, art batches 223b and 225a): backgrounds lodge-day, lodge-night, slope, bunny, lift, lift-night
   (rare), cafe, snowmen, fireplace, sled, whiteout (rare; Kat's is already red, so no wash and `redart`); the snowball field's
   far layer and ground strip (fort-far / fort-floor) behind the siege; the downhill's scrolling run (scroll.run); CGs
   fire-haechan, fire-jungwon, fire-minji, fire-jihoon, fire-mitsuru, lesson and liftride (the planner, when she picked someone
   in the picture), siege (when Hanni, Junpei, Akihiko and Koromaru all came: the people in it), figure and liftnight (rare).
   225a, the sheets: everyone's walk (the planner's walk-in, Solar's arrival off the bus beside the skikit's crossed skis);
   Solar's ski sheet on the downhill (glide, tuck past speed 40, the turn with fx-spray when steering hard, the wipeout on a
   tree, standing at the end; she faces the way she steers); the siege sheets for Solar (packing at rest, wind-up while
   aiming, the throw, the duck, the hit), her partner (throws with the "just missed" toasts) and the guesthouse (scoop or pack
   when down, wind-up, throw, hit). Props: gates (each flag one half of Kat's pair, greyed once passed; the pines and the
   rock as the trees; the bent and the flat flag unused), the figure in red (clear, snowier, then fading as she passes), forts (the dorm's low wall
   chipped at 2 hits taken and half fallen at 4, the guesthouse's tall wall, the snowball pile, the snowman by the referee),
   fx-snowball (the balls spin, then burst), fx-spray (a turn's spray; the whiteout's gusts round her under the fog).
   Art batch 226 (Dec 4): the title card behind the opening card (ui-card), the planner badges (ui-places: ski lesson, top
   lift, café, sledding hill, snowman contest; the sixth, the fireplace, has no tile) and Yunjin's redone siege sheet (her
   face circle is gone). Nothing in this file changed for them: depart's `T.uiSrc('ui-card')`, the planner's `T.icon(p.ic)`
   and the siege's `T.actor(…, 'siege')` already asked for them.
   Art batch 227 (Dec 5): fire-friends, the group CG for Hyein's fire pick (FIRE_CG; nothing else changed).
   Still stand-ins (the real file replaces each by itself, trips.js "Art"):
     anyone with no siege sheet (Mitsuru, Ken; Koromaru the referee) -> the face circles
   Art batches 239-240 (Dec 11-13; EQUINOX-ART-TODO 73D, Kat's trip group): walk sheets for Akihiko, Junpei and Mitsuru (the
   planner's walk-ins); Akihiko's and Junpei's siege sheets play by themselves in the siege (person() asks for every side).
   Their ski sheets (and Mitsuru's) are unused like the mains': only Solar skis on screen.
   Not used: the ski sheet's jump (no bumps on the run), the other sheets' ski sheets, skikit cells 1-5 (skis, poles, sled,
   tray, goggles).
   New lines (not in the demo) are marked NEW. 
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`). New stretches (all NEW, each line only if its speaker came; trips.js `beat`):
     1/15  early    depart + unpack (boots, bunks, the lodge inside)
           after    plan + cafe (four o'clock: thawing out)
           evening  lasttop (the last chair up, the light going) + downhill + supper (the long table, the heap by the fire)
           late     bunks (the stairs, the window, the night talk) + lodge (a closer line at the fire when she's with them)
     1/16  early    wake (breakfast, the forts going up) + siege
           after    pack (the lodge emptied) + home (the bus, a few lines more)
   A few planner picks have lines more (`more`). Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  // is this background / CG cut (EQX_TRIPS.snow.bg | cg lists the slugs)?
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).snow || {})[k]) || []).includes(slug);
  // the gates sheet's cell 0 is a pair of flags; each gate flag shows one half of it, its pole's foot on the flag's spot (so
  // the gap stays the game's): where the poles stand and their feet, as shares of the grid cell (measured on Kat's
  // eq-trip-snow-gates.png, art batch 225a)
  const POLE = { l: 0.2016, r: 0.8023, foot: 0.933 };
  // the snowball effect against walk scale: Kat's flying ball is ~150 px, drawn big; x0.4 makes it ~3.6cqh beside Solar (30cqh)
  const BALL_S = 0.4;

  function snow(T) {
    const s = T.dyn(T.F, 'snow'); if (T.RM.matches) return;
    let h = ''; for (let i = 0; i < 40; i++) h += `<i style="left:${Math.random() * 110 - 10}%;animation-duration:${(4 + Math.random() * 5).toFixed(1)}s;animation-delay:-${(Math.random() * 8).toFixed(1)}s"></i>`;
    s.innerHTML = h;
  }
  const PLAN = { title: 'The lodge · <span>day plan</span>', sub: '1/15 – 1/16 · entrance-test weekend', slots: [
    { k: 'Day 1 · Morning', q: 'Fresh powder. What first?', places: [
      { n: 'Ski lesson', s: 'the bunny slope, humiliating', bg: 'eqx-trip-snow-bunny', walk: { h: 48, y: 12, x: 36, gap: 12 }, ic: 0, cg: { n: 'eqx-trip-snow-lesson', who: ['haechan', 'jungwon', 'hyein', 'junpei'] }, who: ['haechan', 'jungwon', 'hyein', 'junpei'], lines: {
        haechan: 'He claims he can ski. He cannot ski. He falls on her, twice, and says the second time was on purpose.',
        jungwon: 'Jungwon reads the instructor’s sign out loud, follows it exactly, and is somehow the best in the group.',
        hyein: 'Hyein snowploughs the whole morning at the speed of a slow walk, completely serene.',
        junpei: 'Junpei goes straight down the bunny slope into the instructor. The instructor is fine.', _: '' },
        sfx: 'steps-snow', more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'smirk', t: 'In Syracuse we got four feet of this a week. I walked to class in it. Skiing’s different. Skiing’s the snow fighting back.' },
            { dating: 'haechan', t: 'The third time he goes down he takes her with him, and they lie in the drift where they landed, his glove on her cheek, until the instructor coughs.' }],
          jungwon: [{ who: 'jungwon', m: 'neutral', t: 'Bend your knees. Look where you want to go, not where you’re afraid of going. …It says so on the sign. I think it’s good advice generally.' },
            { dating: 'jungwon', t: 'He skis backward in front of her the whole way down, holding both her hands, and doesn’t look behind him once.' }] } },
      { n: 'The top lift', s: 'up above the clouds', bg: 'eqx-trip-snow-lift-r', walk: false, ic: 1, cg: { n: 'eqx-trip-snow-liftride', who: ['akihiko', 'minji'] }, who: ['akihiko', 'minji', 'mitsuru'], lines: {
        akihiko: 'Akihiko races her down the blue run and waits at the bottom pretending he wasn’t out of breath.',
        minji: 'On the lift Minji says, “Look,” and the clouds are below them, flat as a floor.',
        mitsuru: 'Mitsuru skis like she was born doing it, and slows down without being asked so Solar can keep up.', _: '' },
        sfx: 'metal', more: { // NEW (Dec 28)
          akihiko: [{ who: 'akihiko', m: 'competitive', t: 'Again. Best of three. I wasn’t warmed up.' },
            { dating: 'akihiko', t: 'On the chair back up he puts his arm along the back of the seat, then around her, with the care of a man lifting something heavy for the first time.' }],
          minji: [{ t: 'The chair stops halfway up, swaying, with nothing under their boots but air and treetops. Minji doesn’t even look down.' },
            { dating: 'minji', t: 'She leans over in the stopped chair and kisses her, cold nose, warm mouth, forty feet off the ground. Then the lift jolts on, as if it had been waiting for that.' }] } },
      { n: 'Lodge café', s: 'hot chocolate, a window seat', bg: 'eqx-trip-snow-cafe', walk: { h: 58, y: 4, x: 30, gap: 12 }, ic: 2, who: ['fuuka', 'hanni', 'jihoon'], m: 'happy', lines: {
        fuuka: 'Fuuka and Solar watch everyone else fall over from the window. Fuuka keeps a tally on a napkin.',
        hanni: 'Hanni draws faces in the foam and makes Solar guess who they are. They’re all Solar.',
        jihoon: 'Jihoon brings two hot chocolates and sits, and that is the whole plan, and it’s a good plan.', _: '' },
        sfx: 'set-down', more: { // NEW (Dec 28)
          jihoon: [{ who: 'jihoon', m: 'smirk', t: 'I own skis. They’re outside. We have an understanding. I don’t bother them.' },
            { dating: 'jihoon', t: 'He kisses the whipped cream off her lip and says, very pleased with himself, that he’s been waiting for it to get there for ten minutes.' }] } }] },
    { k: 'Day 1 · Afternoon', q: 'The light goes early up here.', places: [
      { n: 'Sledding hill', s: 'trays and plastic sleds', bg: 'eqx-trip-snow-sled', walk: { h: 48, y: 10, x: 36, gap: 12 }, ic: 3, who: ['ken', 'koromaru', 'yukari', 'haechan'], lines: {
        ken: 'Ken builds a ramp. The ramp is too good. They go higher than anyone meant to and land in a drift, laughing.',
        koromaru: 'Koromaru chases every sled down the hill and back up and never gets tired.',
        yukari: 'Yukari screams the whole way down every single time and then runs straight back up for another go.',
        haechan: 'They share one sled. It’s too small. They go anyway, and the crash at the bottom is the best part.', _: '' },
        sfx: 'run-snow', more: { // NEW (Dec 28)
          koromaru: [{ who: 'koromaru', m: 'happy', t: '(Koromaru rides the last one down himself, sitting up very straight at the front of the sled like a captain.)' }],
          haechan: [{ who: 'haechan', m: 'happy', t: 'Again. I steer this time. I know I said that last time. I meant it less last time.' }] } },
      { n: 'Snowman contest', s: 'judged by Mitsuru', bg: 'eqx-trip-snow-snowmen', walk: { h: 54, y: 6, x: 34, gap: 12 }, ic: 4, who: ['hanni', 'jungwon', 'yunjin'], m: 'happy', lines: {
        hanni: 'Their snowman has Junpei’s cap on. Junpei does not know this yet.',
        jungwon: 'Jungwon builds a snowman with a little council armband. Mitsuru gives it an honorable mention.', // Dec 13 2026 (Kat's answers) (American spelling)
        yunjin: 'Yunjin’s snowman has a microphone and a whole outfit, and wins.', _: '' },
        sfx: 'soft', more: { // NEW (Dec 28)
          jungwon: [{ who: 'jungwon', m: 'flustered', t: 'It isn’t me. It’s a general council member. …It has my scarf because it looked cold.' }] } }] }] };

  /* ── NEW (Dec 28) · the stretches between ── */
  const say = (T, bg, f, lines, done, sn) => { T.setBg(T.F, bg, f || null); if (sn) snow(T); T.say(lines, done); };
  function unpack(T, done) {
    say(T, 'eqx-trip-snow-fireplace', 'brightness(1.05)', [
      { k: 'Day 1 · Morning<small>The lodge</small>', sfx: 'door-open', t: 'Inside, the lodge is all pine and stone and one enormous fireplace already going. It smells of woodsmoke and wet wool. A caretaker nobody sees has left the lights on and the boots out in rows.' },
      { who: 'mitsuru', m: 'neutral', t: 'Bunk rooms are upstairs. Guesthouse to the left, dorm to the right. Lift passes are on the table. The mountain closes at dusk. It means it.' },
      { who: 'junpei', m: 'happy', t: 'Top bunk! I’m calling every top bunk! I’ll rotate!' },
      { who: 'ken', m: 'neutral', t: 'I’ve read about waxing skis. I’d like to try it. Is there a room for that?' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru does one full lap of the great room, nose down, then lies in front of the fire as if he built it.)' },
      { who: 'akihiko', m: 'happy', t: 'What’s the altitude here? I can feel it. This is good for the lungs. Everybody breathe.' },
      { who: 'hanni', m: 'happy', t: 'My boots don’t bend! How do people walk? I’m a robot. I’m a little robot.' },
      { who: 'hyein', m: 'neutral', t: 'I’m wearing all four of my sweaters. I’m not cold. I can’t put my arms down, but I’m not cold.' },
      { who: 'yunjin', m: 'happy', t: 'Wifey, hold still, your hat’s crooked. …There. Now you look expensive.' },
      { who: 'jihoon', m: 'smirk', t: 'I’ll be honest with everyone now, so nobody’s hurt later. I came for the fireplace.' },
      { who: 'jungwon', m: 'neutral', t: 'The guesthouse has been assigned the left rooms. I’ve made a list of who snores. It’s short. It’s Jihoon.' },
      { who: 'minji', m: 'neutral', t: 'There’s a ridge up past the top lift where nobody’s been yet. You can see it from the window. No tracks at all.' },
      { who: 'haechan', m: 'smirk', t: 'Gloves. Give me your hands. No, you’ve got them on the wrong— how do you get gloves wrong? There. Now you’re someone’s problem. Mine.' },
      { stand: null, sfx: 'latch', t: '(Solar buckles the boots as tight as they go.) Through the big window the mountain is so white it hasn’t got an edge. It just stops being mountain and starts being sky.' }
    ], () => done());
  }
  function cafe(T, done) {
    say(T, 'eqx-trip-snow-cafe', 'brightness(.9)', [
      { k: 'Day 1 · Four o’clock<small>The lodge café</small>', sfx: 'set-down', t: 'By four everybody has fallen over enough for one day. The café fills with steam and wet gloves, and the window with a low orange sun going down behind the top lift.' },
      { who: 'junpei', m: 'neutral', t: 'I’ve got a bruise shaped like Hokkaido. Want to see? No? It’s really accurate.' },
      { who: 'ken', m: 'happy', t: 'I did the blue run. Twice. Nobody was watching the second time, but I did it.' },
      { who: 'akihiko', m: 'happy', need: 'ken', t: 'I was watching. Good knees.' },
      { who: 'mitsuru', m: 'neutral', t: 'The lifts stop at half past five. One more run, for those who want it. After that the mountain belongs to itself.' },
      { who: 'hyein', m: 'neutral', t: 'I can’t feel my face. Is it still on? Somebody check.' },
      { who: 'hanni', m: 'happy', need: 'hyein', t: 'It’s on! It’s very red!' },
      { who: 'yunjin', m: 'neutral', t: 'It gets dark so fast up here. Look, you can watch it. It’s coming up the valley like water.' },
      { who: 'jungwon', m: 'neutral', t: 'One more run. I’ve nearly got the turn. I’d like to leave having got the turn.' },
      { who: 'haechan', m: 'smirk', t: 'Last run. Race you. Loser carries both sets of skis back. I’ve done the math and it’s me, so I’m asking nicely now.' },
      { who: 'minji', m: 'neutral', t: 'Don’t go past the rope on the last one. The light’s flat. You can’t tell the ground from the air.' },
      { stand: null, t: '(Solar finishes the cocoa and pulls the wet gloves back on.) One more.' }
    ], () => done());
  }
  function lasttop(T, done) {
    say(T, 'eqx-trip-snow-lift-r', 'brightness(.7) saturate(.8)', [
      { k: 'Day 1 · Dusk<small>The top lift</small>', sfx: 'metal', t: 'The last chair up is nearly empty. The cable hums. Under her skis the trees go by in rows, each one carrying its own weight of snow, none of them moving.' },
      { t: 'From up here the lodge is one yellow window. Everything else is blue. The cold has a sound, a kind of ringing, like a glass somebody has just stopped touching.' },
      { t: '(Solar looks back down the line of chairs.) They’re all empty behind me. I’m the last one up. I knew that. It’s different, knowing it and seeing it.' },
      { sfx: 'steps-snow', t: 'At the top the wind takes the first cloud across the run like a sheet being shaken out. The red flags lead away down into it, pair after pair.' }
    ], () => done(), true);
  }
  function supper(T, done) {
    say(T, 'eqx-trip-snow-fireplace', 'brightness(.9)', [
      { k: 'Day 1 · Evening<small>The lodge</small>', sfx: 'plate', t: 'Supper is one long table, a pot of stew big enough to bathe in, and bread somebody found already rising in the kitchen. Boots steam in a row by the fire. Everybody’s hair is flat from their hats.' },
      { who: 'junpei', m: 'happy', t: 'Third bowl. Don’t look at me. I burned eight thousand calories falling down.' },
      { who: 'mitsuru', m: 'neutral', t: 'My grandfather built this lodge for entertaining. I do not believe it has ever before been used correctly.' },
      { who: 'akihiko', m: 'neutral', t: 'Who’s up for a dawn run tomorrow? …Nobody. Fine. I’ll wake you all up when I get back.' },
      { who: 'ken', m: 'neutral', t: 'May I stay up? It isn’t a school night. I checked the calendar on purpose before I asked.' },
      { who: 'hanni', m: 'happy', t: 'Cards after! Teams! The losers do the dishes, and the winners ALSO do the dishes, because it’s nice!' },
      { who: 'jihoon', m: 'smirk', t: 'I’d like it noted that I haven’t moved from this fire in six hours and I’m the only one here without a bruise. Who’s the athlete now.' },
      { who: 'jungwon', m: 'happy', need: 'jihoon', t: 'It’s noted. It’s been filed under “things Jihoon is proud of.” It’s a thin file.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'Council’s loosened up. Must be the altitude. Another thousand feet and he’d tell a joke.' },
      { who: 'jungwon', m: 'neutral', need: 'haechan', t: 'I told one. Just now. You were in it.' },
      { who: 'hyein', m: 'neutral', t: 'I’m going to fall asleep in this bowl. Somebody turn my head so I don’t drown.' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru has been given a bone the size of his own leg. He carries it from person to person, showing it off.)' },
      { stand: null, sfx: 'tap', t: 'Then cards, on the rug, in a heap, with the fire eating a log an hour. Outside, the snow starts again, and nobody notices it start.' }
    ], () => done());
  }
  function bunks(T, done) {
    say(T, 'eqx-trip-snow-lodge-night', null, [
      { k: 'Day 1 · Ten o’clock<small>The lodge</small>', sfx: 'steps-wood', t: 'One by one they give up and go upstairs. The stairs complain about every one of them. The bunk room is cold enough to see your breath until the blankets warm, and the window is a square of falling white.' },
      { who: 'hanni', m: 'neutral', t: 'It’s so quiet. Is it always this quiet? In the city there’s always a truck. I miss the truck.' },
      { who: 'yunjin', m: 'neutral', t: 'That’s the snow. It eats the sound. You could yell out there and it wouldn’t go ten feet.' },
      { who: 'hyein', m: 'neutral', need: 'yunjin', t: 'Don’t say “you could yell out there.” Why would you say that.' },
      { who: 'minji', m: 'neutral', t: 'The lift’s stopped. You can see the chairs from here, all hanging still. …One’s swinging. Just the wind.' },
      { who: 'ken', m: 'neutral', stand: null, t: '(From the landing.) Good night, everyone. Koromaru’s sleeping in my room. He decided.' },
      { stand: null, sfx: 'creak', t: 'The lodge settles around them, beam by beam, like something large lying down. Under the door there’s still a line of orange from the fire downstairs.' },
      { t: '(Solar lies awake and watches the orange line.) I’m not tired. It seems a waste, a fire that good with nobody at it.' },
      { sfx: 'steps-wood', t: 'She takes the blanket with her. The stairs complain about her too.' }
    ], () => done(), true);
  }
  function wake(T, done) {
    say(T, 'eqx-trip-snow-lodge-day', null, [
      { k: 'Day 2 · Morning<small>The lodge</small>', sfx: 'door-open', t: 'Morning comes up white and blinding. A foot of new snow has rounded off everything, the cars, the railings, yesterday’s tracks. The whole mountain has been made up fresh like a bed.' },
      { who: 'akihiko', m: 'happy', t: 'I did the dawn run. It was incredible. You all missed it. I’m making eggs.' },
      { who: 'junpei', m: 'neutral', t: 'Everything hurts. My hair hurts. Is that possible? Mitsuru-senpai, is that medically possible?' },
      { who: 'mitsuru', m: 'neutral', need: 'junpei', t: 'It is not. Eat your eggs, Iori.' },
      { who: 'hanni', m: 'happy', t: 'Nobody ski today. I’ve got a better idea. It’s violent. You’ll love it.' },
      { who: 'jungwon', m: 'neutral', t: 'The guesthouse has been up since seven. I’ll only say that we’ve been busy, and that it has a roof.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'A roof. On a snow fort. That’s not a fort, council, that’s a mortgage.' },
      { who: 'jihoon', m: 'smirk', t: 'I built the roof. It’s the only work I’ve done all weekend, and I’ll defend it with my life.' },
      { who: 'minji', m: 'neutral', t: 'I packed forty last night and left them out to freeze over. …What. Nobody said I couldn’t.' },
      { who: 'ken', m: 'happy', t: 'Koromaru and I walked the field. He says it’s fair. He checked both sides.' },
      { stand: null, sfx: 'steps-snow', t: '(Solar pulls on gloves still stiff from the fire.) Out on the flat in front of the lodge there are two walls of snow, forty feet apart, and one of them is noticeably nicer.' }
    ], () => done(), true);
  }
  function pack(T, done) {
    const lv = T.love([T.st.picks.fire]);
    const LAST = { haechan: 'Haechan carries her bag down with his own and won’t say which one’s heavier. On the step he pulls her hat down over her eyes and kisses her blind, quick, cold-nosed, laughing.',
      jungwon: 'Jungwon has folded his blankets into a square so exact it looks issued. On the stairs, where nobody is, he stops her with two fingers on her sleeve and kisses her goodbye to the mountain, he says, on its behalf.',
      minji: 'Minji takes one photograph: the bunk room, empty, the window, the white. Then she turns the camera around and takes one of the two of them, which she never does.',
      jihoon: 'Jihoon says goodbye to the fireplace out loud, with real feeling. Then he says it to her mouth, briefly, in case she felt left out.',
      akihiko: 'Akihiko carries four bags at once and still gets the door for her. In the cold of the porch he kisses her forehead, then, after a look around, the rest.' };
    say(T, 'eqx-trip-snow-fireplace', 'brightness(.8)', [
      { k: 'Day 2 · Noon<small>The lodge</small>', sfx: 'bag', t: 'Wet things go into bags wet. The bunks are stripped. Somebody sweeps the hearth, and the fire, let alone at last, goes down to gray.' },
      { who: 'mitsuru', m: 'neutral', t: 'Leave the key on the mantel. The caretaker will see to the rest. …I have never met him, either. The lights are simply always on.' },
      { who: 'junpei', m: 'sad', t: 'Back to school tomorrow. Say it isn’t so. Somebody say it.' },
      { who: 'hyein', m: 'neutral', t: 'I’m taking a pinecone. It’s my souvenir. It was free and it’s perfect.' },
      { who: 'ken', m: 'neutral', t: 'Thank you for letting me come. I know I’m the youngest. Nobody made it feel that way.' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru takes the bone with him. There was never any question.)' },
      lv && LAST[lv] ? { stand: null, t: LAST[lv] } : null,
      { stand: null, sfx: 'door-close', t: '(Solar is the last one out, and pulls the door until the latch catches.) Behind the glass the big room is already somebody else’s, or nobody’s. The lights are still on.' }
    ], () => done());
  }

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.75)'); snow(T);
    T.card(F, { k: 'Equinox · 1/15 · weekend away', t: 'Ski <span>weekend</span>', p: 'Mitsuru’s lodge, a bus full of the dorm, a sky the color of milk.', art: T.uiSrc('ui-card') }, () => { // Dec 13 2026 (Kat's answers) (American spelling)
      let stay = false;
      T.scene(F, [
        { t: 'The school is shut for the entrance tests, and Mitsuru has the Kirijo lodge for the weekend, with room for the dorm and the guesthouse both. The bus leaves at six. Is Solar coming?' /* NEW */ /* Dec 23 2026 (trip spacing): was "for the long weekend" */,
          pick: [{ t: '(Find her gloves and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        T.scene(F, [() => arrive(T), { sfx: 'steps-snow', bg: 'eqx-trip-snow-lodge-day', k: 'Day 1 · Morning<small>The lodge</small>', t: '(Solar climbs down off the bus into air so cold it squeaks.) Snow on the roof, snow on the skis, snow on Junpei already. Okay. Okay. I can do this.' /* NEW */ }], () => done());
      });
    }, 2400);
  }
  // art batch 225a: Solar walks in off the bus on her ski-weekend walk sheet, and Kat's pair of skis stands crossed in the snow
  function arrive(T) {
    // (Dec 28) on the lodge's wet deck, drawn close; the skis stand in the deck's open middle, short of the railing
    const DECK = { h: 52, y: 8, x: 34, gap: 12 }, D = T.walkDims(DECK);
    T.walkIn(null, DECK);
    const w = T.F.querySelector('.walkers'), K = T.prop('skikit');
    if (w && K) T.cellEl(w, K, 5, T.PHONE.matches ? 60 : 50, `calc(100% - ${D.y}cqh)`, { h: D.h, own: true });
  }
  function plan(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.7)'); snow(T);
    // art batch 225a: Kat's CGs for the ski lesson (Haechan, Jungwon, Hyein, Junpei are in it) and the top lift (Akihiko,
    // Minji) when she picked one of them there (as the school trip's kimono rental); else the walk-in on Kat's walk sheets
    const cfg = { title: PLAN.title, sub: PLAN.sub,
      each: d => { const c = d.place.cg; if (c && d.who && c.who.indexOf(d.who) >= 0 && T.cg(c.n) === 'cg') { const w = T.F.querySelector('.walkers'); if (w) w.remove(); } else { T.cg(null); T.walkIn(d); } },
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
    // art batch 225a: Kat's skier (Solar's ski sheet: glide, tuck, turn, jump, wipeout, stop), gates and trees (gates: the
    // pair, the pair with one bent, one flat; pines and a rock), the figure in red (figure: clear, snowier, fading) and the
    // snow (fx-spray: a turn's spray, then the whiteout's gusts). The demo's drawn pieces stand in for whatever isn't cut.
    const DH_H = T.PHONE.matches ? 14 : 17, GT = T.prop('gates'), FG = T.prop('figure'), SP = T.prop('fx-spray');
    const SK = T.actor(D0, 'solar', 'ski', 50, '77%', { h: DH_H, cls: 'skier' });
    const me = SK ? SK.el : T.el('div', 'me', '<i></i><b></b>', D0);
    let fallT = 0, sprayT = 0, gust = null, gustT = 0;
    // one flag of the pair picture (cell 0, clipped to its half), its pole's foot on the spot
    function flagArt(side, fx) {
      const c0 = GT.e.c[0], split = ((POLE.l + POLE.r) / 2 * c0[4] - c0[2]) / c0[0] * 100;
      const c = T.cellEl(D0, GT, 0, fx, 108, { h: DH_H, ax: (side ? POLE.r : POLE.l) * c0[4], ay: POLE.foot * c0[5], cls: 'agate' });
      c.el.querySelector('img').style.clipPath = side ? `inset(0 0 0 ${split.toFixed(1)}%)` : `inset(0 ${(100 - split).toFixed(1)}% 0 0)`;
      return c;
    }
    const hud = T.dyn(F, 'hud', '<span class="t">Downhill<small>Steer · between the flags</small></span><span class="s"><b data-gt>0</b><small>gates</small></span>');
    D0.addEventListener('pointermove', e => { const r = D0.getBoundingClientRect(); tx = Math.max(6, Math.min(94, (e.clientX - r.left) / r.width * 100)); });
    T.onKey(e => { if (e.key === 'ArrowLeft') { keys = -1; e.preventDefault(); } if (e.key === 'ArrowRight') { keys = 1; e.preventDefault(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; }, true);
    T.skippable(() => { if (over) return; over = true; end(true); });
    function add(kind, ox, y, art) {
      const n = art ? art.el : T.el('div', kind, null, D0); const o = { el: n, k: kind, x: ox, y, art }; objs.push(o);
      n.style.left = `${ox}%`; n.style.top = `${y}%`; return o;
    }
    function spawnGate() {
      course += (Math.random() - 0.5) * 24; if (white) course -= 7; course = Math.max(16, Math.min(84, course));
      const gap = 13 - Math.min(5, t / 8);
      const xa = course - gap / 2, xb = course + gap / 2;
      const a = add('flag', xa, 108, GT ? flagArt(0, xa) : null), b = add('flag', xb, 108, GT ? flagArt(1, xb) : null); a.pair = b; a.gate = true; a.c = course; a.gap = gap;
      if (eer && white) {
        figs++; const fx = course + gap / 2 + Math.max(2, 9 - figs * 1.6);
        const w = add('who', fx, 108, FG ? T.cellEl(D0, FG, Math.min(2, figs - 1), fx, 108, { h: DH_H * 1.1, own: true, cls: 'afig' }) : null); w.fig = 1;
      }
      for (let i = 0; i < 2; i++) {
        const tx2 = Math.random() * 100, y2 = 108 + Math.random() * 12;
        if (Math.abs(tx2 - course) > gap) add('tree', tx2, y2, GT ? T.cellEl(D0, GT, 3 + Math.floor(Math.random() * 3), tx2, y2, { h: DH_H, own: true, cls: 'atree' }) : null);
      }
    }
    T.loop(dt => {
      if (over || !D0.isConnected) return false;
      t += dt; if (t >= DUR) { over = true; end(false); return false; }
      if (keys) tx = Math.max(6, Math.min(94, tx + keys * dt * 60));
      x += (tx - x) * Math.min(1, dt * 7); me.style.left = `${x}%`;
      speed = 26 + t * 1.1;
      if (SK) {
        // the side-on skier faces the way she steers: wipeout while falling, the turn (and its spray) when steering hard,
        // the tuck once she's going fast, else the glide
        const d = tx - x, turning = Math.abs(d) > 5;
        if (Math.abs(d) > 1.5) SK.el.classList.toggle('l', d < 0);
        fallT -= dt; sprayT -= dt;
        SK.show(fallT > 0 ? 4 : turning ? 2 : speed > 40 ? 1 : 0);
        if (turning && fallT <= 0 && SP && sprayT <= 0 && !T.RM.matches) { sprayT = 0.55; T.burst(D0, 'fx-spray', 0, 2, x - (d < 0 ? -2 : 2), 77, { h: DH_H, left: d < 0, cls: 'spray' }); }
      } else me.style.transform = `rotate(${Math.max(-30, Math.min(30, (tx - x) * 1.6))}deg)`;
      if (gust) { gustT += dt; gust.set(gustT < 0.3 ? 3 : 4 + (Math.floor(gustT / 0.45) % 2)); gust.el.style.left = `${x}%`; }
      if (RUN) { scroll -= speed * dt; D0.style.backgroundPositionY = `${scroll}cqh`; }
      if (eer && !white && t > 12) {
        white = true; D0.classList.add('white'); F.classList.add('eer'); T.toast(F, 'Whiteout');
        // Kat's driven snow (fx-spray cells 4-6) round her, under the fog (which only leaves a hole round her)
        if (SP && !T.RM.matches) gust = T.cellEl(D0, SP, 3, x, 72, { h: 80, mid: true, cls: 'gust' });
      }
      next -= dt; if (next <= 0) { spawnGate(); next = Math.max(0.9, 1.6 - t / 40); }
      if (!T.RM.matches && Math.random() < dt * 8) { const tr = T.el('i', 'trail', null, D0); tr.style.left = `${x}%`; tr.style.top = '76%'; objs.push({ el: tr, k: 'trail', x, y: 76 }); }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.y -= speed * dt; o.el.style.top = `${o.y}%`;
        if (o.gate && !o.done && o.y < 74) {
          o.done = true; o.el.classList.add('done'); o.pair.el.classList.add('done');
          if (Math.abs(x - o.c) < o.gap / 2) { gates++; hud.querySelector('[data-gt]').textContent = gates; } else { missed++; T.toast(F, 'Missed a gate', true); }
        }
        if (o.k === 'tree' && !o.done && Math.abs(o.y - 74) < 3 && Math.abs(o.x - x) < 3.4) {
          o.done = true; falls++; T.fx(F, 'shake'); speed *= 0.5; T.toast(F, 'Tumble!');
          if (SK) fallT = 0.7; else { me.classList.remove('fall'); void me.offsetWidth; me.classList.add('fall'); }
        }
        if (o.fig && !o.seen && o.y < 80) {
          o.seen = true; if (figs > 2) T.fx(F, 'redflash');
          // as she passes, it goes: half hidden, a smudge, almost nothing (figure cells 4-6)
          if (o.art) [3, 4, 5].forEach((c, j) => T.later(260 + j * 260, () => o.art.set(c)));
        }
        if (o.y < -14) { o.el.remove(); objs.splice(i, 1); }
      }
    });
    function end(skipped) {
      T.skippable(null);
      if (SK) { SK.el.classList.remove('l'); SK.show(5); }   // stopped hard, standing up straight
      const good = !skipped && gates >= missed * 2;
      let L = [{ t: skipped ? 'Solar takes the long way down, sideways, one careful edge at a time. The lodge lights come on at the bottom of the run.' /* NEW */ : `${gates} gates, ${missed} missed, ${falls} ${falls === 1 ? 'tumble' : 'tumbles'}. The lodge lights come on at the bottom of the run.` }];
      if (eer) {
        const h = T.only(['akihiko'], ['haechan', 'mitsuru', 'junpei', 'jungwon'])[0] || 'akihiko';
        L = [() => { F.classList.add('eer'); D0.classList.add('white'); },
          { t: 'Solar stops. The whiteout lifts as fast as it came. There are no flags on this slope. There never were: it’s off the course, past the rope, at the edge of the trees.', red: true },
          // Kat's whiteout (art batch 225a) is already red and white: no wash over it (the wash was for the slope standing in)
          () => { D0.remove(); const real = has('bg', 'whiteout'); if (real) F.classList.add('redart'); T.setBg(F, 'eqx-trip-snow-whiteout', real ? null : 'brightness(1.15) contrast(.55) saturate(.4)'); T.cg('eqx-trip-snow-figure'); },
          { t: 'Her tracks come down out of the white in a long line. Beside every place she turned, there are two small dents in the snow, side by side, like someone stood there to watch.' },
          T.cgLine(null),
          { who: h, m: 'serious', stand: { id: h, m: 'serious' }, t: 'SOLAR! There you are— we lost you in the cloud. What were you following?' },
          { who: 'solar', m: 'serious', t: 'The flags.' }, { who: h, m: 'serious', t: '…Ski patrol only uses orange.' }, { stand: null },
          () => F.classList.remove('eer', 'redart')];
      }
      T.scene(F, L, () => { hud.remove(); if (D0.isConnected) D0.remove(); done({ won: good, grade: skipped ? 'C' : missed === 0 && falls === 0 ? 'A' : 'B', gates, missed, falls, rare: !!eer }); });
    }
  }

  /* ── 3 · the lodge at night ── */
  const FIRE = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'Everyone’s asleep. You’re still up.' }, { who: 'solar', m: 'happy', t: 'So are you.' },
      { who: 'haechan', m: 'smirk', t: 'I’m always up. I’m nocturnal. It’s a whole thing.' }, 'cg', { sfx: 'thud', stand: null, t: 'He puts another log on and sits back down closer than before, and they watch it catch.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'I’ve never been on a trip where nobody was keeping score.' }, 'cg', { sfx: 'crack', stand: null, t: 'He says it like a confession. The fire pops. He laughs at himself, quietly, so as not to wake anyone.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'There’s room on the arm. And under the blanket. I checked.' } /* NEW */, 'cg',
      { stand: null, t: 'She hands Solar the cocoa to hold while she gets comfortable, and doesn’t ask for it back. Neither of them goes to bed.' } /* NEW */],
    mitsuru: [{ who: 'mitsuru', m: 'neutral', t: 'My family brought me here once, when I was small. I couldn’t ski. I sat by this fire the whole weekend.' }, 'cg', { stand: null, t: 'She doesn’t say anything else, and Solar doesn’t ask. They sit by the same fire until it’s embers.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Marshmallow. Don’t argue. Hold it closer. Closer. Perfect.' }, 'cg', { stand: null, t: 'It’s on fire. It’s perfect anyway.' }],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'Can’t sleep either?' }, 'cg', { stand: null, t: 'They play cards by firelight in total silence and he lets her win the last hand, badly, so she knows he did.' }]
  };
  // NEW (Dec 28): when she's with them, one closer line at the fire (the CG still up)
  const FIRE2 = {
    haechan: 'She falls asleep against him sometime after one. He doesn’t move for an hour, though his arm must be dead, and when she stirs he says “Go back to sleep, Sol” into her hair, and kisses the top of her head, and then, since she’s turned her face up, her.',
    jungwon: 'He takes her hand and turns it palm up in the firelight and looks at it as if it’s a document. Then he kisses the middle of it, and then, more bravely, her, while the log he’s forgotten to add burns down.',
    minji: 'Under the blanket Minji’s cold feet find hers, and then her hands, and then she kisses her, slow, tasting of cocoa, with the fire ticking and the whole lodge asleep over their heads.',
    jihoon: 'He throws the last hand. Then he leans across the cards and kisses her, the fire warm all down one side of them, and says against her mouth that this was the plan, the whole weekend, the fireplace and then this.' };
  // the fire CG per pick: the romances their own, Mitsuru hers, friends the group one (Kat's art list 56D-CG1..6)
  const FIRE_CG = { haechan: 'fire-haechan', jungwon: 'fire-jungwon', minji: 'fire-minji', jihoon: 'fire-jihoon', mitsuru: 'fire-mitsuru', hyein: 'fire-friends' };
  function lodge(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-snow-lodge-night'); snow(T);
    const list = T.only(['haechan', 'jungwon', 'minji', 'mitsuru', 'hyein', 'jihoon'], ['yukari', 'hanni', 'fuuka']).filter(w => FIRE[w]);
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.fire = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
      go: [{ stand: { id: w, m: 'happy' } }].concat(FIRE[w].map(l => l === 'cg' ? T.cgLine(`eqx-trip-snow-${FIRE_CG[w]}`) : l), T.dating(w) && FIRE2[w] ? [{ stand: null, t: FIRE2[w] }] : [], [T.cgLine(null)]) }));
    let L = [{ bg: 'eqx-trip-snow-lodge-night', k: 'Day 1 · night<small>The lodge</small>', t: 'Downstairs the great room is dark except for the hearth. The snow keeps coming.' /* NEW */ /* Dec 28: supper and the bunks play before this now */ },
      { bg: 'eqx-trip-snow-fireplace', filter: 'brightness(.8)', k: 'Day 1 · 11 p.m.' }];
    L = L.concat(pick.length ? [{ t: 'The lodge fire is down to red. One other person is still awake.', pick }, { stand: null }]
      : [{ t: 'The lodge fire is down to red. Solar sits up with it alone until it goes to embers, and doesn’t mind at all.' /* NEW */ }]);
    if (T.eer) {
      let drawn = false;
      L = L.concat([
        { sfx: 'rattle', bg: 'eqx-trip-snow-lift-night', k: 'Day 2 · 2:13 a.m.', t: 'Solar wakes up. The window is blue-black. Out on the mountain, the chairlift is running.' },
        () => {
          F.classList.add('eer', 'redart');
          if (T.cg('eqx-trip-snow-liftnight') === 'cg') return;
          drawn = true;
          const Lf = T.dyn(F, 'lift', '<i class="cable"></i>'), c = T.el('div', 'chair', '<i></i><b></b><em></em>', Lf), em = c.querySelector('em');
          let k = 0;
          T.loop(dt => { if (!Lf.isConnected) return false; k += dt / 9; const x = 96 - k * 90, y = 6 + k * 26; c.style.left = `${x}%`; c.style.top = `${y}%`; em.style.opacity = k > 0.55 ? 0 : 1; if (k >= 1) k = 0; });
        },
        { sfx: 'glitch', t: 'One chair coming down. Someone in it, sitting very straight, hands in their lap.', red: true },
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
    const aim = S.querySelector('.aim');
    // art batch 225a: Kat's siege sheets (scoop, pack, wind-up, throw, duck, hit) for whoever has one (Yunjin's since art
    // batch 226); anyone without (S.E.E.S.) keeps the demo's face circle. The forts (a neat low wall, a taller one with a lookout gap, the
    // low one chipped, then half fallen; a pile of snowballs; the snowman with the red scarf) stand in front of them, the
    // snowballs (fx-snowball: flying, then bursting) over everything. Feet on the forts' line (78%).
    const SB_H = T.H(), GY = '78%', FT = T.prop('forts'), FB = T.prop('fx-snowball');
    const BALL = { h: SB_H, s: BALL_S, mid: true };
    function person(id, x, left, cls, m) {
      const a = T.actor(S, id, 'siege', x, GY, { h: SB_H, left, i: 1 });
      if (a) return { a, el: a.el };
      const n = T.el('i', `hd ${cls}`, null, S); n.style.backgroundImage = `url(${T.face(id, m || 'happy')})`;
      if (cls === 'down') { n.style.left = `${x}%`; n.style.top = '61%'; }
      return { el: n };
    }
    const ME = person('solar', 13, false, 'me'), me = ME.el;
    const MATE = sd.mate ? person(sd.mate, 21, false, 'mate', sd.mate === 'haechan' ? 'smirk' : 'happy') : null;
    const XS = sd.foes.length === 1 ? [84] : sd.foes.length === 2 ? [78, 88] : [76, 84, 91];
    const foes = sd.foes.map((id, j) => { const P = person(id, XS[j], true, 'down'); if (P.a) { P.el.classList.add('down'); P.a.show(Math.random() < 0.5 ? 0 : 1); } return { el: P.el, a: P.a, id, x: XS[j], up: 0 }; });
    // Solar's pose: packing a snowball (cell 2) at rest; a pose for ms, then back to rest unless she's mid-throw or ducking
    const rest = () => { if (ME.a && !drag && !down) ME.a.show(1); };
    const pose = (i, ms) => { if (!ME.a) return; ME.a.show(i); if (ms) T.later(ms, rest); };
    let wallL = null;
    if (FT) {
      S.querySelectorAll('.wall').forEach(n => n.remove());
      wallL = T.cellEl(S, FT, 0, 15, GY, { h: SB_H, own: true, cls: 'fort' });
      T.cellEl(S, FT, 1, 84, GY, { h: SB_H, own: true, cls: 'fort' });
      T.cellEl(S, FT, 4, 27, '80%', { h: SB_H, own: true, cls: 'pile' });
      T.cellEl(S, FT, 5, 56, '79%', { h: SB_H, own: true, cls: 'stand' });
    }
    const hud = T.dyn(F, 'hud', '<span class="t">Snowball siege<small>Drag back · let go · Space to duck</small></span><span class="s"><b data-sh>0</b><small>hits · <b data-st>0</b> taken</small></span>');
    const bar = T.dyn(F, 'mbar', '<button type="button" class="fb" data-duck>Duck ▾</button>');
    const wl = () => { S.querySelector('.wind').textContent = `Wind ${wind < 0 ? '◀ ' : '▶ '}${Math.abs(Math.round(wind / 3))}`; }; wl();
    function at(e) { const r = S.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; }
    const vel = (a, b) => [Math.max(-160, Math.min(160, (a[0] - b[0]) * 3.2)), Math.max(-160, Math.min(160, (a[1] - b[1]) * 3.2))];
    S.addEventListener('pointerdown', e => { if (!T.alive(g) || down || over || e.target.closest('button')) return; e.stopPropagation(); drag = at(e); pose(2); try { S.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } });
    S.addEventListener('pointermove', e => {
      if (!drag) return; const v = vel(drag, at(e)); let h = '';
      for (let i = 1; i < 9; i++) { const tt = i * 0.07; h += `<i style="left:${13 + v[0] * tt + wind * tt * tt / 2}%;top:${58 + v[1] * tt + 90 * tt * tt / 2}%"></i>`; }
      aim.innerHTML = h;
    });
    S.addEventListener('pointerup', e => { if (!drag) return; const v = vel(drag, at(e)); drag = null; aim.innerHTML = ''; if (!over && Math.hypot(v[0], v[1]) > 20) { throwBall(13, 58, v[0], v[1], false); pose(3, 380); } else rest(); });
    S.addEventListener('click', e => e.stopPropagation());
    function throwBall(x, y, vx, vy, inc) {
      if (FB) { const c = T.cellEl(S, FB, 0, x, y, Object.assign({ left: inc, cls: 'aball' }, BALL)); balls.push({ el: c.el, c, t: 0, x, y, vx, vy, inc }); return; }
      const n = T.el('i', `ball${inc ? ' in' : ''}`, null, S); balls.push({ el: n, x, y, vx, vy, inc });
    }
    function duck() { if (down || over) return; down = true; me.classList.add('down'); pose(4); setTimeout(() => { down = false; me.classList.remove('down'); rest(); }, 650); }
    bar.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-duck]')) duck(); });
    T.onKey(e => { if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); duck(); } });
    T.skippable(() => { if (over) return; over = true; end(null); });
    function puff(x, y) {
      if (FB) { T.burst(S, 'fx-snowball', 3, 5, x, y, Object.assign({ cls: 'burst' }, BALL)); return; }
      const p = T.el('i', 'puff', null, S); p.style.left = `${x}%`; p.style.top = `${y}%`; setTimeout(() => p.remove(), 520);
    }
    const sc = () => { hud.querySelector('[data-sh]').textContent = hits; hud.querySelector('[data-st]').textContent = taken; };
    T.loop(dt => {
      if (over || !S.isConnected) return false;
      nextFoe -= dt;
      if (nextFoe <= 0) {
        const f = foes[Math.floor(Math.random() * foes.length)];
        if (!f.up) {
          f.up = 1.6; f.el.classList.remove('down', 'hit'); if (f.a) f.a.show(2);
          T.later(650, () => { if (f.up > 0 && !over) { throwBall(f.x, 58, -(70 + Math.random() * 30), -(55 + Math.random() * 15), true); if (f.a) f.a.show(3); } });
        }
        nextFoe = 1 + Math.random() * 1.2;
        if (Math.random() < 0.25) { wind = (Math.random() - 0.5) * 18; wl(); }
        if (sd.mate && Math.random() < 0.2) {
          T.toast(F, `${T.name(sd.mate)} just missed ${T.name(foes[Math.floor(Math.random() * foes.length)].id)}`, true);
          if (MATE.a) { MATE.a.show(2); T.later(300, () => MATE.a.show(3)); T.later(700, () => MATE.a.show(1)); }
        }
      }
      foes.forEach(f => { if (f.up > 0) { f.up -= dt; if (f.up <= 0) { f.el.classList.add('down'); if (f.a) f.a.show(Math.random() < 0.5 ? 0 : 1); } } });
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i]; b.vy += 90 * dt; b.vx += (b.inc ? 0 : wind) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        b.el.style.left = `${b.x}%`; b.el.style.top = `${b.y}%`;
        if (b.c) { b.t += dt; b.c.set(Math.floor(b.t * 12) % 3); }
        let gone = false;
        if (!b.inc) foes.forEach(f => { if (!gone && f.up > 0 && Math.hypot(b.x - f.x, (b.y - 61) * 0.6) < 4.5) { gone = true; hits++; sc(); f.el.classList.add('hit'); if (f.a) f.a.show(5); f.up = 0.25; puff(b.x, b.y); T.toast(F, `${T.name(f.id)} is out!`, true); } });
        if (b.inc && !gone && b.x < 16 && b.x > 9 && Math.abs(b.y - 60) < 7) { gone = true; puff(b.x, b.y); if (!down) { taken++; sc(); T.fx(F, 'flash'); T.fx(F, 'shake'); pose(5, 600); if (wallL) wallL.set(taken >= 4 ? 3 : taken >= 2 ? 2 : 0); } else T.toast(F, 'Ducked!', true); }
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
      if (m === 'haechan') L.push({ stand: { id: 'haechan', m: won ? 'smirk' : 'neutral' }, who: 'haechan', m: won ? 'smirk' : 'neutral', t: won ? 'Undefeated. I’m putting it on my resume.' : ((sd.foes || []).length > 1 ? `They had ${['', 'one', 'two', 'three', 'four', 'five', 'six'][(sd.foes || []).length] || 'a lot of'} people. We had me and you. So, morally, we won.` : 'They had a fort with a roof. We had me and you. So, morally, we won.') }); // Dec 13 2026 (Kat's answers) (the count is who was on the other side)
      else if (m) L.push({ stand: { id: m, m: 'happy' }, who: m, m: 'happy', t: won ? 'Dorm wins. Somebody tell the guesthouse. Loudly.' /* NEW */ : 'Their fort had a roof. That’s cheating. I’m filing a complaint.' /* NEW */ });
      // Kat's siege CG has Solar and Hanni against Junpei and Akihiko, Koromaru refereeing: shown when they all came
      const cgOk = ['hanni', 'junpei', 'akihiko', 'koromaru'].every(T.came);
      L.push({ stand: null }, cgOk ? T.cgLine('eqx-trip-snow-siege') : () => {}, { sfx: 'clink', t: 'Everyone goes in red-faced and soaked to the knees, and the lodge makes cocoa for twenty.' /* NEW */ }, T.cgLine(null));
      T.scene(F, L, () => { hud.remove(); S.remove(); done({ won: !!won, grade: won ? (taken <= 1 ? 'A' : 'B') : 'C', hits, taken }); });
    }
  }

  /* ── 5 · home ── */
  function home(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-snow-lodge-day', 'brightness(.6)'); snow(T);
    T.scene(F, T.beat([{ k: 'Day 2 · afternoon<small>The bus</small>', sfx: 'door-close', t: 'The bus down the mountain is quiet. Half of them sleep. Solar watches the snow until it turns to rain.' },
      // NEW (Dec 28)
      { who: 'hanni', m: 'neutral', t: '(Asleep, on Solar’s shoulder.) …five hits… you’re out…' },
      { who: 'haechan', m: 'neutral', t: 'Hey. Look back. You can still see it.' },
      { t: 'She looks back. Above the tree line the lodge is one small light, and above that the lift runs up into the cloud, every chair hanging still.' },
      { t: '(Solar counts the chairs until the road bends.) All still. Good. I didn’t know I was checking until I’d checked.' }]),
      () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'Home by four, in time for Sunday supper, everyone’s boots still wet.' /* NEW */ /* Dec 23 2026 (trip spacing) */ }, () => done(), 3200));
  }

  D.snow = {
    id: 'snow', title: 'The ski weekend', place: 'The ski lodge', music: 'trip', bg: 'eqx-trip-snow-lodge-day',
    cal: { from: '1/15', to: '1/16', place: 'The ski lodge', slots: ['early', 'after', 'evening', 'late'], only: { '1/15': ['early', 'after', 'evening', 'late'], '1/16': ['early', 'after'] },
      note: 'A weekend at the Kirijo lodge in the mountains, while the school is shut for the entrance tests.' },
    /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ cast: ['akihiko', 'mitsuru', 'ken', 'koromaru', 'junpei', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    // missing pictures stand in for each other until cut (trips.js realBg; both cut since art batch 225a)
    ph: { 'eqx-trip-snow-sled': 'eqx-trip-snow-lodge-day', 'eqx-trip-snow-whiteout': 'eqx-trip-snow-slope' },
    days: {
      '1/15': { early: ['depart', 'unpack'], after: ['plan', 'cafe'], evening: ['lasttop', 'downhill', 'supper'], late: ['bunks', 'lodge'] },
      '1/16': { early: ['wake', 'siege'], after: ['pack', 'home'] }
    },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click); downhill and siege open on their own cards
      unpack: { k: 'Day 1 · Morning', t: 'The <span>lodge</span>' },
      plan: { k: 'Day 1 · Morning', t: 'Fresh <span>powder</span>' },
      cafe: { k: 'Day 1 · Four o’clock', t: 'Thawing <span>out</span>' },
      lasttop: { k: 'Day 1 · Dusk', t: 'The last <span>chair</span>' },
      supper: { k: 'Day 1 · Evening', t: 'The long <span>table</span>' },
      bunks: { k: 'Day 1 · Ten o’clock', t: 'Up to <span>bed</span>' },
      lodge: { k: 'Day 1 · 11 p.m.', t: 'The <span>fire</span>' },
      wake: { k: 'Day 2 · Morning', t: 'A foot of <span>new snow</span>' },
      pack: { k: 'Day 2 · Noon', t: 'The key on the <span>mantel</span>' },
      home: { k: 'Day 2 · Afternoon', t: 'The bus <span>down</span>' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), unpack, plan, cafe, lasttop, downhill, supper, bunks, lodge, wake, siege, pack, home }
  };
})();
