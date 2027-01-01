/* Persona 3: Equinox · lake camp (demo 106, mockups/equinox-ideas/trip-camp.html, ported Dec 4 2026 with art batch 226; the
   engine is equinox/trips.js, whose header documents the data shape). Trip id 'camp' (the art's name: eqx-trip-camp-*,
   trips/camp/).
   Dates (lead, Dec 2): Wed 8/18 to Thu 8/19, the summer break, between the fixed 8/17 early scene and the 8/20 night. Both
   summer trips are kept (the beach is 7/22). Who comes: the dorm and the friends Solar has met, each if around (trips.js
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
   Art in use (EQX_TRIPS.camp, art batch 226): backgrounds lake, woods, campsite, path, shrine (and, art batch 227, Dec 5:
   campsite-dusk, campfire, lake-light, cliff, dock, morning, no longer dimmed stand-ins; the dock CGs dock-haechan,
   dock-jungwon, dock-minji, dock-jihoon); the path's far layer and
   floor strip (layers.path) behind the walk; everyone's walk (the planner's walk-in, Solar's arrival), curry (Solar and one
   helper at the fire: fanning while she holds, stirring, tasting when an ingredient goes in, recoiling from the smoke, the
   ladle up on an A or B) and dark sheets (Solar and her partner creep while she holds, jump at a scare, laugh it off when
   the light finds it); props pot (empty → vegetables → simmering → bubbling when too hot → perfect → catching) and
   ingredients (in each called button); the title card (ui-card) and the planner badges (ui-places), through trips.js.
   Dec 5 (each falls back to the demo's drawn piece while T.prop() has nothing): campkit (the backpack set down on the walk
   in and out; tent, chair and radio behind the planner; tent and lantern at the curry fire, desktop only; tent, chair,
   lantern and backpack in the morning), fx-fire (under the pot, the heat picks the frame, the smoke puff while it's too hot),
   scares (Junpei's empty bedsheet, Yukari's konnyaku on its line, Akihiko's fox mask; the token box on the drawn shrine's
   step; the token she takes at the top), fx-farlight (the rare far light: on, tipped as it copies her, the red stare, the
   blink, going out), fx-flashlight (Solar's beam from her hand to where she aims; the dark's light hole stays as the
   game's darkness). The fx sheets anchor per frame (FIRE_A / FAR_A / FLASH_A, measured from the cut pictures).
   Still stand-ins:
     the other CGs (dock-friends, path-*, curry, sheet, campfire-cg, farlight, koromaru): none (camp.js only shows one once cut)
     the shrine itself on the path (a drawn red gate), the lake strip that opens on the rare night
     anyone with no camp sheet (Koromaru) -> the drawn figure on the path, nobody at the fire
   Art batch 245 (Dec 13; EQUINOX-ART-TODO 73E, Kat's trip groups): S.E.E.S.'s camp sheets. Walk sheets for all six (the
   planner: Yukari and Mitsuru got places, NEW lines); curry sheets for Shinjiro, Yukari, Junpei and Mitsuru (SEES_COOKS: a
   second cook at the fire on desktop, the one Solar spent the afternoon with first; on a phone, or when no main came, the only
   one); dark sheets for Fuuka, Yukari, Akihiko and Junpei (path partners now, MATES / MADE lines NEW; a partner who is one of
   the scarers is replaced by a spare, as before; no path CG for them; the "NO TOKEN" shout is never the partner).
   New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast … the lake camp went from arrival to curry to suddenly im
   going through the woods in the dark to koromaru standing at the lake in like thirty seconds"): the camp breathes now.
   Every part opens on trips.js's place / time card (`at`, below; it waits for a click), every title card waits, and there
   are new stretches between the games, all NEW lines, all filtered by who came (trips.js `beat`):
     8/18  early    depart + pitch (packs down, tents up, Hanni's rota: who shares Solar's tent, picks.tent; the notice board)
           after    plan (each pick has a few lines more: the places' `more`) + shore (firewood in pairs: one pick, no ♪)
           evening  curry (who does what before the fan, supper after the verdict) + fire (the campfire, the guitar)
           late     night (the fire burning low, the rule for midnight) + courage + tents (lights out, the tentmate,
                    the red hour through the tent wall) + dock (Akihiko and Shinjiro can be picked too; more for each)
     8/19  early    morning (breakfast) + strike (breaking camp)
           after    home (the bus)
   Lines carry `sfx` (footsteps on grass, the dock's boards, cloth for tents and sleeping bags, tin plates). CGs newly in
   use: campfire-cg (the fire, when all seven of them came), sheet (after the path, Hanni's partner run with Junpei there). */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  // is this background / CG cut (EQX_TRIPS.camp.bg | cg lists the slugs)? trips.js shows an unlisted CG only when the trip
  // has no list at all, so camp.js asks first (no 404 before the CGs come)
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).camp || {})[k]) || []).includes(slug);
  const cgIf = (T, slug) => () => { if (has('cg', slug)) T.cg(`eqx-trip-camp-${slug}`); };
  // art batch 227 (Dec 5): every camp background is cut, so the dimmed stand-ins (DIM, `ph`) are gone; f = a scene's own filter
  const setBg = (T, n, f) => { T.setBg(T.F, n, f || null); };

  // art (Dec 5): Kat's fx sheets don't sit on the same spot in every cell (the fire's top-row logs sit higher than the bottom
  // row's; the far light and the flashlight wander), so each frame names its own anchor as [fx, fy] of its own picture
  // (measured from the cut pictures): the fire on the logs' bottom centre, the far light on its bright core, the flashlight
  // on the beam's source (left edge). FLASH_DEG: each flashlight frame's own beam angle (2 tilts up, 3 down).
  const FIRE_A = [[0.492, 1], [0.496, 1], [0.496, 1], [0.498, 1], [0.527, 1], [0.49, 1]];
  const FAR_A = [[0.5, 0.02], [0.5, 0.058], [0.752, 0.105], [0.267, 0.117], [0.523, 0.077], [0.523, 0.039]];
  const FLASH_A = [[0, 0.536], [0, 0.525], [0, 0.726], [0, 0.303], [0, 0.533], [0, 0.52]], FLASH_DEG = [0, -1, -8.5, 6.9, 0, -1];
  function anchored(T, parent, p, A, i, x, y, o) {
    o = Object.assign({}, o);
    const aim = j => { const c = p.e.c[j]; o.ax = c[2] + A[j][0] * c[0]; o.ay = c[3] + A[j][1] * c[1]; };
    aim(i); const ce = T.cellEl(parent, p, i, x, y, o);
    return { el: ce.el, set: j => { aim(j); ce.set(j); } };
  }
  // Kat's camp kit (0 dome tent, 1 hammock, 2 folding chair, 3 lantern, 4 radio, 5 backpack) as set dressing: items
  // [cell, x, y, scale]; at walk scale unless o.h; o.first puts the layer under everything else in P
  function kit(T, P, items, o) {
    o = o || {}; const K = T.prop('campkit'); if (!K || !items.length) return null;
    const L = T.dyn(P, 'ckit'); if (o.first) P.insertBefore(L, P.firstChild);
    items.forEach(k => { const c = T.cellEl(L, K, k[0], k[1], k[2], { h: o.h || (T.PHONE.matches ? 24 : 34), own: true, s: k[3] }); if (o.z != null) c.el.style.zIndex = o.z; });
    return L;
  }
  // the walkers' ground line, and a little further back
  const GND = T => `calc(100% - ${T.PHONE.matches ? 22 : 24}cqh)`, BACK = T => `calc(100% - ${T.PHONE.matches ? 25 : 28}cqh)`;
  // the walk in and out: Solar's backpack set down by the walkers (as the ski weekend's skis)
  // (Dec 28, Kat: the pair walked on the water) on the pebble shore at the bottom left, drawn close, the pack set down beside them
  const SHORE = { h: 50, y: 8, x: 34, gap: 12 };
  function walkKit(T) {
    T.walkIn(null, SHORE);
    const w = T.F.querySelector('.walkers'), K = T.prop('campkit'), D = T.walkDims(SHORE);
    if (w && K) T.cellEl(w, K, 5, T.PHONE.matches ? 58 : 48, `calc(100% - ${D.y}cqh)`, { h: D.h, own: true, s: 0.5 });
  }

  const PLAN = { title: 'Lake camp · <span>the afternoon</span>', sub: '8/18 · summer break', slots: [
    { k: 'Day 1 · Afternoon', q: 'Tents up. A few hours until dinner.', places: [
      { n: 'The lake', s: 'cold, clear, a raft in the middle', bg: 'eqx-trip-camp-lake', walk: { h: 50, y: 8, x: 34, gap: 12 }, ic: 0, who: ['haechan', 'minji', 'akihiko', 'mitsuru', 'koromaru'], lines: {
        haechan: 'He swims out to the raft and lies on it like a starfish, and when she climbs up he pretends it’s his raft and charges rent.',
        minji: 'Minji swims under the raft and comes up on the other side, gasping, delighted, like she found a secret room.',
        akihiko: 'Akihiko swims laps across the whole lake. Solar sits on the raft and counts for him.',
        mitsuru: 'Mitsuru swims one perfect length, then floats on her back and declares the lake acceptable.' /* NEW (art batch 245: her camp walk) */,
        koromaru: 'Koromaru swims beside her the whole way out, very serious, as if he’s on duty.', _: '' },
        // NEW (Dec 28): a few lines more for each pick (trips.js planner `more`)
        sfx: 'steps-grass', more: {
          haechan: [{ who: 'haechan', m: 'smirk', t: 'Rent’s due. One secret. I take the embarrassing kind.' },
            { t: 'She pays in lake water, with both hands. He gives up the raft and stays in the water with his arms folded on the edge of it, looking up at her like the view’s better from down there.' },
            { dating: 'haechan', t: 'When she leans down he’s already leaning up. The raft tips. Nobody on shore can see that far. Probably.' }],
          minji: [{ who: 'minji', m: 'neutral', t: 'Hold your breath. I want to show you something.' },
            { t: 'Under the raft the light comes down green through the slats. Minji points up at it and, for once, doesn’t reach for a camera.' },
            { dating: 'minji', t: 'She surfaces close enough that their noses bump, and laughs, and doesn’t back up.' }],
          akihiko: [{ who: 'akihiko', m: 'neutral', t: 'That was forty-one. Your count’s off. …You stopped counting, didn’t you.' },
            { t: 'He hauls himself onto the raft and nearly throws her off the other side. He apologizes to her and then, seriously, to the raft.' },
            { dating: 'akihiko', t: 'He tries to dry his hands before he touches her face. There’s nothing to dry them on. He does it anyway, dripping, careful, and she lets him.' }],
          mitsuru: [{ who: 'mitsuru', m: 'neutral', t: 'I have not swum in a lake since I was nine. There was a governess with a whistle.' },
            { t: 'Solar splashes her. There’s a pause in which several things could happen. Mitsuru splashes back, once, precisely, and it’s devastating.' }],
          koromaru: [{ t: 'On the shore he shakes himself dry directly beside her towel.' },
            { who: 'koromaru', m: 'happy', t: '(He looks very sorry. He does it again.)' }] } },
      { n: 'The woods', s: 'a trail, a stream, cicadas', bg: 'eqx-trip-camp-woods', walk: { h: 50, y: 10, x: 40, gap: 12 }, ic: 1, who: ['jungwon', 'fuuka', 'yukari', 'hanni'], lines: {
        jungwon: 'Jungwon finds a stream and builds a tiny dam with total seriousness, and is genuinely proud.',
        fuuka: 'Fuuka identifies every bird by its song. She’s wrong about one and laughs at herself for a long time.',
        yukari: 'Yukari spots a deer through the trees and holds Solar’s arm so still that neither of them breathes until it goes.' /* NEW (art batch 245: her camp walk) */,
        hanni: 'Hanni catches a cicada, apologizes to it, and lets it go, and it lands in Solar’s hair.', _: '' }, // Dec 13 2026 (Kat's answers) (American spelling)
        sfx: 'steps-grass', more: { // NEW (Dec 28)
          jungwon: [{ who: 'jungwon', m: 'neutral', t: 'It needs a spillway, or the whole thing goes in the first rain.' },
            { t: 'He takes his shoes off to build the spillway and sets them side by side on a rock, laces tucked in. She adds a leaf for a boat. He names it before she can.' },
            { dating: 'jungwon', t: 'Kneeling in the stream he looks up at her, hair in his eyes, and loses his place in a sentence about load. She kisses him before he finds it.' }],
          fuuka: [{ who: 'fuuka', m: 'happy', t: 'That one’s a bush warbler. I’m sure this time. …Reasonably sure.' },
            { t: 'They stand so quiet for the next one that a beetle walks the whole length of Fuuka’s sleeve, and she lets it finish.' }],
          yukari: [{ who: 'yukari', m: 'neutral', t: 'Don’t tell Junpei I went quiet over a deer. He’ll never let it go.' },
            { t: 'Further in, the cicadas stop all at once, the way they do. Yukari starts walking again, a little faster, and talks about lunch.' }],
          hanni: [{ who: 'hanni', m: 'happy', t: 'It likes you! That’s lucky. I’ve decided that’s lucky.' },
            { t: 'She untangles it one leg at a time with her tongue between her teeth, and tells the cicada about her day while she does.' }] } },
      { n: 'The campsite', s: 'hammocks, cards, a radio', bg: 'eqx-trip-camp-campsite', walk: { h: 50, y: 8, x: 32, gap: 12 }, ic: 2, who: ['jihoon', 'hyein', 'junpei', 'yunjin', 'shinjiro'], m: 'happy', lines: {
        jihoon: 'Jihoon strings up a hammock for two. It holds for nine minutes. The nine minutes are excellent.',
        hyein: 'Hyein braids everyone’s hair, in order, whether they asked or not.',
        junpei: 'Junpei says he’s “prepping something for tonight” and won’t say what. He has a bedsheet.',
        yunjin: 'Yunjin finds a station on the radio that only plays old ballads and makes everyone slow-dance with a tent pole.',
        shinjiro: 'Shinjiro takes over the camp stove without asking and has the rice going before anyone else has found the pot. He lets her stir. Once.' /* Kat, Dec 11: Shinjiro picks on his trips */, _: '' },
        more: { // NEW (Dec 28)
          jihoon: [{ who: 'jihoon', m: 'smirk', t: 'Nine minutes. That’s a record for anything I’ve built.' },
            { t: 'They stay on the ground where the hammock put them, looking up through the leaves. The sun has turned his hair nearly white. He catches her looking and doesn’t make a joke, which is how she knows he noticed.' },
            { dating: 'jihoon', t: 'He rolls onto his side and kisses the corner of her mouth, quick, like he’s stealing it, then lies back and looks very innocently at the sky.' }],
          hyein: [{ who: 'hyein', m: 'neutral', t: 'Hold still. Yours is the hardest. You have opinions in your hair.' },
            { t: 'She finishes it with a twist of grass for a ribbon, steps back, pleased, and takes exactly one photo that she refuses to show anyone.' }],
          junpei: [{ who: 'junpei', m: 'happy', t: 'Don’t ask. It’s a surprise. It’s going to be terrifying. Act surprised.' },
            { sfx: 'cloth', t: 'He cuts two eyeholes in the bedsheet with the camp scissors and holds it up to check. The eyeholes are one above the other.' }],
          yunjin: [{ who: 'yunjin', m: 'happy', t: 'Wifey, you lead. No— I lead. No. The pole leads.' },
            { t: 'Halfway through the song the radio loses the station and plays a few seconds of something else, far off: one string, held a long time. Then the ballad comes back and Yunjin dips the tent pole.' }],
          shinjiro: [{ who: 'shinjiro', m: 'neutral', t: 'You stir like you’re apologizing to it. Stir like you mean it.' },
            { t: 'She stirs like she means it. He grunts, which from him is a certificate.' }] } }] }] };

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
        T.scene(F, [() => walkKit(T), { bg: 'eqx-trip-camp-lake', k: 'Day 1 · Midday<small>The lake</small>', sfx: 'steps-grass', t: '(The trail comes out of the trees and there it is: flat, still, very clear.) The far side is just rock, straight down into the water. Okay. Tents first.' /* NEW */ },
          () => { const w = F.querySelector('.walkers'); if (w) w.remove(); }], () => done());
      });
    }, 2400);
  }
  /* NEW (Dec 28): packs down, tents up. Who shares Solar's tent is Hanni's rota and Solar's pick (picks.tent; the tents
     part at night reads it); every line only if its speaker came. */
  const TENT = {
    hanni: [{ who: 'hanni', m: 'happy', t: 'I rigged it. I’m not sorry. I brought a second pillow for you.' }],
    hyein: [{ who: 'hyein', m: 'smirk', t: 'I get the side away from the door. Youngest sleeps safest. That’s a rule in every country.' }],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'Tent wifey! I talk in my sleep, in three languages. You’re going to love it.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'I don’t snore. I’m telling you now so you can’t say I do later.' }],
    yukari: [{ who: 'yukari', m: 'happy', t: 'Fine. But if you kick, you sleep outside with the dog.' }],
    fuuka: [{ who: 'fuuka', m: 'happy', t: 'Oh! I’d like that. I brought earplugs for both of us, just in case.' }] };
  function pitch(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-campsite');
    const K = kit(T, F, T.PHONE.matches ? [[0, 80, BACK(T), 0.8]] : [[0, 84, BACK(T), 1.05], [5, 20, GND(T), 0.5]]);
    const mates = Object.keys(TENT).filter(T.came);
    const pick = mates.map(w => ({ t: T.name(w), fn: () => { s.picks.tent = w; T.save(); }, go: T.beat(TENT[w]) }));
    T.say([
      { k: 'Day 1 · Midday<small>The campsite</small>', sfx: 'bag-drop', t: 'The pitches are a strip of flattened grass between the trees and the water, numbered on little wooden posts. Every pack comes off every back in the same second, and for a moment the only sound is the whole group groaning.' },
      { who: 'mitsuru', m: 'neutral', t: 'Pitches four through nine are ours. I have a diagram. Tents face the lake, guy lines taut, nothing left outside overnight. …Why is everyone looking at me like that.' },
      { who: 'hanni', m: 'happy', t: 'And I made a tent rota! It’s color-coded! Nobody trades. Jihoon, I can see you trying to trade.' },
      { who: 'jihoon', m: 'smirk', t: 'I’ve never put up a tent in my life. I’m going to stand near one and look involved.' },
      { sfx: 'rattle', t: 'The tents go up the way tents do: one pole at a time, in the wrong order, with somebody holding the instructions upside down.' },
      { who: 'akihiko', m: 'neutral', sfx: 'thud', t: 'The ground’s harder than it looks. Hand me that rock. …No. The bigger one.' },
      { who: 'jungwon', m: 'neutral', t: 'The pegs are numbered. If we put them in by number the lines will come out even.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'He’s reading the instructions to the pegs. Out loud. I think the pegs are going to vote.' },
      { who: 'shinjiro', m: 'neutral', t: 'Somebody built this fire ring wrong. I’m fixing it. Don’t help.' },
      { who: 'haechan', m: 'smirk', sfx: 'cloth', t: 'Mine’s up. Yours is still a bag. I could help, or I could keep watching. I’m learning a lot.',
        pick: [{ t: 'Then hold this pole.', go: T.beat([{ who: 'haechan', m: 'happy', t: 'Bossy. Fine. …It goes through the sleeve, Sol, not around it. Who taught you tents.' }, { t: 'Nobody taught her tents. Hers goes up anyway, between his, which is already standing, and the water.' }]) },
          { t: '(Throw the tent bag at him.)', go: T.beat([{ t: 'He catches it one-handed, which is annoying, and has it standing in four minutes, which is worse. It’s the pitch next to his. He doesn’t mention that either.' }]) }] },
      mates.length
        ? { sfx: 'page', t: T.came('hanni') ? 'Hanni’s rota has Solar in the tent nearest the water. It sleeps two. The name beside hers has been written, crossed out and written again.' : 'The tent nearest the water is Solar’s. It sleeps two, and nobody has said who the other one is.', pick: pick.length > 1 ? pick : null }
        : { t: 'The tent nearest the water is Solar’s, all of it. She lays her sleeping bag out in the exact middle, like a letter in an envelope.' },
      mates.length === 1 ? () => { s.picks.tent = mates[0]; T.save(); } : null,
      mates.length === 1 ? TENT[mates[0]][0] : null,
      { t: 'By the water tap there’s a notice board, the paper gone soft under its plastic. Pitch fees. Quiet after ten. And at the bottom, in older ink than the rest: NO LIGHTS ON THE WATER AFTER DARK.' },
      { who: 'junpei', m: 'happy', t: 'That’s for, like, fishing. Right? That’s a fishing rule.' },
      { who: 'koromaru', m: 'neutral', t: '(Koromaru walks the edge of every pitch once, nose down. Then he sits, facing the lake, and stays sitting.)' },
      { t: 'Across the water the rock goes straight down into its own reflection. Nothing moves over there. Not even birds, Solar notices, and then decides she didn’t notice.' }
    ], () => { if (K) K.remove(); done(); });
  }
  /* NEW (Dec 28): the end of the afternoon. Firewood in pairs: one pick (the six she can be closer to, each if they came, or
     whoever's nearest); no ♪, it's only time. A partner she's with (trips.js `dating`) gets the closer line. */
  const WOOD = {
    haechan: [{ who: 'haechan', m: 'smirk', t: 'You carry the kindling, I carry the logs. That’s not chivalry. I just want you to owe me.' },
      { sfx: 'steps-grass', t: 'He takes the long way back, the one along the water. He says it’s because the ground’s flatter.' },
      { who: 'haechan', m: 'neutral', t: 'I checked the far side twice today. There’s nobody over there. I don’t know why I checked.' },
      { dating: 'haechan', t: 'She hooks a finger in the back of his collar to slow him down, and he stops so fast the logs shift. “Careful,” he says, not meaning the wood, and kisses her with his arms full.' }],
    jungwon: [{ who: 'jungwon', m: 'neutral', t: 'I’ve sorted them by thickness. It burns more evenly. …You’re laughing at me.' },
      { t: 'She is. He hands her the thinnest bundle, the one he’s tied with a strip of bark so it won’t scratch her arms.' },
      { dating: 'jungwon', t: 'She thanks him against his cheek. He drops the medium pile.' },
      { single: 'jungwon', t: 'She says thank you. He says it’s only efficient, and goes pink to the collar.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Stand there. No, in the light. I’m not filming. I’m just looking.' },
      { t: 'She is filming. Later the clip will be eleven seconds of Solar with an armful of sticks, turning round, and then the lens cap.' },
      { dating: 'minji', t: 'What the clip won’t have is the part after, behind the widest cedar, with the sticks on the ground and Minji’s cold fingers under the hem of her shirt.' }],
    jihoon: [{ who: 'jihoon', m: 'smirk', t: 'I found one. It’s huge. I can’t lift it. I’m going to stand next to it and take the credit.' },
      { t: 'They drag it together, each sure the other is doing less. Halfway he stops, takes out a cigarette, looks at the trees, looks at her, and puts it back in the pack unlit.' },
      { dating: 'jihoon', t: 'He backs her up against the log instead, hands careful at her waist like she’s the one thing out here that might break. He tastes of the mint he had in place of it.' }],
    akihiko: [{ who: 'akihiko', m: 'happy', t: 'I can take all of it. …I can take most of it. Give me that one too.' },
      { t: 'He carries a stack up to his chin and can’t see the path, so she steers him by the elbow, left, left, root, and he trusts every word.' },
      { dating: 'akihiko', t: 'At the edge of the clearing she steers him wrong on purpose, into the shade, and lifts the top log off so there’s room to kiss him. He goes red to the ears and asks, sincerely, whether she’d like to go around again.' }],
    shinjiro: [{ who: 'shinjiro', m: 'neutral', t: 'Not that one. It’s green, it’ll smoke. That one. …Yeah. You’ve got the eye.' },
      { t: 'He carries his under his left arm and thinks she doesn’t see him favor it. She walks on his right and takes the two top pieces without asking. He lets her, and it costs him something.' },
      { dating: 'shinjiro', t: 'Where the trees are thickest he stops and tips her chin up with one knuckle. The kiss is slow, and tastes like woodsmoke that hasn’t happened yet.' }] };
  function shore(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-woods', 'brightness(.9) sepia(.25)');
    const list = Object.keys(WOOD).filter(T.came);
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.wood = w; T.save(); }, go: T.beat(T.duo(WOOD[w])) }));
    pick.push({ t: '(Whoever’s nearest.)', go: T.beat([{ t: 'She falls in with whoever’s nearest, and it turns out to be everyone, in a line, arguing about what counts as a log.' }]) });
    T.say([
      { k: 'Day 1 · Late afternoon<small>The edge of the woods</small>', sfx: 'steps-grass', t: 'By four the light goes long and yellow between the trunks, and everyone is sent out for firewood in pairs, as if the wood might try something.' },
      { who: 'akihiko', m: 'neutral', t: 'Dead wood only. If it bends, leave it. If it snaps, it’s ours.' },
      { who: 'junpei', m: 'surprised', t: 'Senpai. Mine snapped. Mine snapped and there’s a guy living in it.' },
      { need: 'junpei', t: 'A beetle the size of a thumb. Junpei puts the log back down with great respect.' },
      { who: 'hyein', m: 'neutral', need: 'hanni', t: 'Hanni’s carrying four twigs. She’s been carrying the same four twigs for ten minutes.' },
      { who: 'hanni', m: 'happy', need: 'hyein', t: 'They’re GOOD twigs.' },
      { t: 'The pairs sort themselves out the way they always do, without anybody choosing. Solar looks up with her arms half full, and somebody is already waiting for her.', pick },
      { sfx: 'thud', t: 'The pile by the fire ring ends up taller than it needs to be. Nobody says why they keep adding to it.' },
      { who: 'koromaru', m: 'happy', t: '(Koromaru inspects the woodpile from every side and approves it.)' },
      { bg: 'eqx-trip-camp-lake', filter: 'brightness(.6) saturate(.7)', t: 'When Solar looks back from the tents the lake has gone the color of a knife, and the cliff across it throws no shadow at all.' }
    ], () => done());
  }
  function plan(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-campsite', 'brightness(.75)');
    const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => T.walkIn(d),
      slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    // art (Dec 5): the campsite dressed with Kat's kit behind the walk-in (tent, folding chair, radio; the tent alone on phones)
    const K = kit(T, F, T.PHONE.matches ? [[0, 80, BACK(T), 0.8]] : [[0, 84, BACK(T), 1.05], [2, 66, GND(T), 0.75], [4, 72, GND(T), 0.3]]);
    T.planner(F, cfg, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); if (K) K.remove(); done(); });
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
  // art batch 245 (Dec 13; EQUINOX-ART-TODO 73E): S.E.E.S.'s curry sheets (Shinjiro, Yukari, Junpei, Mitsuru): a second cook
  // further right (desktop), the one Solar spent the afternoon with first; on a phone, or with no main cook, they take the spot
  const SEES_COOKS = ['shinjiro', 'yukari', 'junpei', 'mitsuru'];
  function curry(T, done) {
    setBg(T, 'eqx-trip-camp-campsite-dusk');
    // NEW (Dec 28): who does what, before the fan
    T.say([
      { k: 'Day 1 · Dusk<small>The cook fire</small>', t: 'One pot, one fire, one box of roux for the whole camp. Somebody has to be in charge of it. Everybody looks at Solar.' },
      { who: 'shinjiro', m: 'neutral', t: 'I’ll do the rice. You do the pot. Keep the heat steady, and don’t let that idiot near the spice bag.' },
      { who: 'junpei', m: 'happy', t: 'I heard that. I’m helping. I’m morale.' },
      { who: 'fuuka', m: 'flustered', sfx: 'chop', t: 'I can chop! I’ve been practicing. I only cry at the onions now, not the carrots.' },
      { who: 'haechan', m: 'smirk', t: 'I brought something for it. No, you can’t see. Yes, it’s legal. In most places.' },
      { who: 'mitsuru', m: 'neutral', t: 'I will supervise. I have been told that is the most useful thing I can do near a stove.' },
      { sfx: 'click', t: 'The first match goes out. So does the second. The third catches, and the whole camp leans toward it without meaning to.' }
    ], () => T.card(T.F, { k: 'Day 1 · dusk', t: 'Camp <span>curry</span>', p: 'Hold (mouse, finger or Space) to fan the fire. Keep the heat in the dashed band. Click each ingredient when it’s called.' }, () => playCurry(T, done)));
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
    // art (Dec 5): Kat's fire (fx-fire) replaces the drawn flames and logs, the logs under the pot, behind it (the heat
    // picks the frame: embers, low, medium, tall, roaring; the dark smoke puff while it's too hot and catching); her
    // tent far back on the left and a lantern by the fire (desktop: the phone's cooks stand where they'd go)
    const FI = T.prop('fx-fire');
    let fire = null, smokeT = 0;
    if (FI) { C.querySelector('.fire').style.display = 'none'; C.querySelector('.logs').style.display = 'none'; fire = anchored(T, C, FI, FIRE_A, 1, 50, '87%', { h: CK, cls: 'afire' }); fire.el.style.zIndex = 1; }
    if (!T.PHONE.matches) kit(T, C, [[0, 16, '70%', 0.6], [3, 83, '92%', 0.3]], { h: CK, z: 0, first: true });
    // (Dec 28, Kat: the cooks were too small, and the second one stood on the water can): the cooks drawn closer and bigger
    // than the pot and fire (their own height, FK, feet near the bottom on the campsite floor); the second cook stands a step
    // back, left of the can and clear of the heat meter, behind the first
    const FK = T.PHONE.matches ? 32 : 58, FY = T.PHONE.matches ? '92%' : '95%';
    const ME = T.actor(C, 'solar', 'curry', T.PHONE.matches ? 22 : 26, FY, { h: FK, i: 2 });
    const main = COOKS.find(w => T.came(w) && T.sheet(w, 'curry')) || null, aft = ((s.plan || [])[0] || {}).who;
    const sees = SEES_COOKS.find(w => w === aft && T.came(w) && T.sheet(w, 'curry')) || SEES_COOKS.find(w => T.came(w) && T.sheet(w, 'curry')) || null;
    const helper = main || sees, helper2 = main && !T.PHONE.matches ? sees : null;
    const HP2 = helper2 ? T.actor(C, helper2, 'curry', 79, '83%', { h: 46, left: true, i: 2 }) : null;
    const HP = helper ? T.actor(C, helper, 'curry', T.PHONE.matches ? 78 : 68, FY, { h: FK, left: true, i: 2 }) : null;
    const HPS = [HP, HP2].filter(Boolean); HPS.forEach(a => { a.busy = 0; });
    let busy = 0;
    const pose = (a, i, ms) => { if (!a) return; a.show(i); if (a === ME) busy = ms / 1000; else a.busy = ms / 1000; };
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
      ingEl.addEventListener('pointerdown', e => { e.stopPropagation(); if (!ingEl || over) return; ontime++; cook += 0.05; T.toast(F, `${I[0]} in!`, true); ingEl.remove(); ingEl = null; pose(ME, 3, 700); HPS.forEach((a, j) => pose(a, 3, 900 + j * 250)); });
    }
    let fanT = 0;
    T.loop(dt => {
      if (over || !C.isConnected) return false;
      t += dt; if (t >= DUR) { over = true; end(false); return false; }
      heat += (fan ? 0.55 : -0.28) * dt + (Math.random() - 0.5) * 0.04; heat = Math.max(0, Math.min(1, heat));
      const inBand = heat >= BAND[0] && heat <= BAND[1];
      if (inBand) cook += dt / 18;
      if (heat > 0.9) { burnt += dt; if (Math.random() < dt * 3) { if (fire) smokeT = 0.35; else { const sm = T.el('i', 'smoke', null, C); setTimeout(() => sm.remove(), 1200); } if (busy <= 0 && Math.random() < 0.4) pose(ME, 5, 700); } }
      cook = Math.min(1, cook);
      lv.style.height = `${heat * 100}%`; dn.style.height = `${cook * 100}%`; hud.querySelector('[data-cs]').textContent = `${Math.round(cook * 100)}%`;
      fl.forEach((f, k) => f.style.setProperty('--h', (0.25 + heat * 0.9 + (k % 2) * 0.08).toFixed(2)));
      if (fire) { smokeT -= dt; fire.set(smokeT > 0 ? 5 : heat < 0.12 ? 0 : heat < 0.35 ? 1 : heat < 0.55 ? 2 : heat < 0.82 ? 3 : 4); }
      // the pot: empty until the first ingredient, vegetables in, then simmering, bubbling hard when too hot, perfect near the end, catching when it burns
      if (pot) pot.set(burnt > 1 ? 5 : heat > BAND[1] + 0.05 ? 3 : cook >= 0.85 ? 4 : cook > 0.25 ? 2 : ontime + late ? 1 : 0);
      // Solar fans while she holds (cells 1-2), else stirs (3); the helper stirs, tastes now and then
      busy -= dt; HPS.forEach(a => { a.busy -= dt; }); fanT += dt;
      if (ME && busy <= 0) ME.show(fan ? (Math.floor(fanT * 7) % 2) : 2);
      HPS.forEach(a => { if (a.busy <= 0) { if (Math.random() < dt * 0.25) pose(a, 3, 900); else a.show(2); } });
      nextI -= dt; if (nextI <= 0 && !ingEl) { callIng(); nextI = 3 + Math.random(); }
      if (ingEl) { ingT -= dt; if (ingT <= 0) { late++; T.toast(F, 'It went in late'); ingEl.remove(); ingEl = null; } }
    });
    function end(skipped) {
      T.skippable(null); window.removeEventListener('pointerup', offUp); fan = false;
      if (ingEl) { ingEl.remove(); ingEl = null; }
      const score = cook * 100 - burnt * 12 + ontime * 3 - late * 4, gr = skipped ? 'C' : score > 85 ? 'A' : score > 60 ? 'B' : score > 35 ? 'C' : 'D';
      if (ME) ME.show(gr === 'A' || gr === 'B' ? 4 : 2); HPS.forEach(a => a.show(gr === 'A' || gr === 'B' ? 4 : 3));
      // the full stomach (Kat, Dec 2): A packs two portions for the next Well night, B one
      const n = gr === 'A' ? 2 : gr === 'B' ? 1 : 0;
      s.picks.curry = gr; s.meal = n ? { g: gr, n, used: false } : null; T.save();
      const said = VERDICT[gr].filter(l => T.came(l[0]));
      const L = [{ t: skipped ? 'Solar hands the fan to someone else and the curry gets made anyway, somehow. Nobody asks how.' /* NEW */ : `Grade ${gr}. ${Math.round(cook * 100)}% cooked, ${ontime} ingredients on time${burnt > 1 ? ', and the bottom caught.' : '.'}` }]
        .concat(said.length ? said.map(l => ({ stand: { id: l[0], m: l[1] }, who: l[0], m: l[1], t: l[2] })) : [{ t: QUIET[gr] }], [{ stand: null }], cgIf(T, 'curry'));
      if (n) L.push(() => T.toast(F, n === 2 ? 'Two portions packed for the next night in the Well' : 'A portion packed for the next night in the Well' /* NEW */, true));
      L.push(() => T.cg(null));
      // NEW (Dec 28): supper, after the verdict (the fan's bars go first: the game is over)
      L.push(() => hud.remove());
      T.beat([
        { sfx: 'plate', t: 'They eat off tin plates with their backs to the trees, and the lake goes dark in front of them a shade at a time.' },
        { who: 'yunjin', m: 'happy', t: 'To the cook! Speech! No— song. I’ll do the speech as a song.' },
        { who: 'jungwon', m: 'neutral', t: 'May I have the recipe? …There isn’t one. I see. I’ll write down what I saw.' },
        { who: 'hyein', m: 'smirk', t: 'Dishes are rock, paper, scissors. Losers wash. I never lose.' },
        { need: 'hyein', sfx: 'metal', t: 'She loses. So does half the camp. They scrub tin in the shallows in a row, complaining in harmony, until the water’s too black to see the plates in.' }
      ]).forEach(x => L.push(x));
      T.scene(F, L, () => { hud.remove(); if (C.isConnected) C.remove(); done({ won: n > 0, grade: gr, cook: Math.round(cook * 100), ontime, late }); });
    }
  }

  /* ── NEW (Dec 28) · the campfire (evening), then the fire burning low (the night talk before the path) ── */
  function fire(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-campfire');
    T.say([
      { k: 'Day 1 · Evening<small>The campfire</small>', t: 'After supper nobody goes anywhere. The fire gets fed until it’s taller than it needs to be, and the chairs creep toward it a few inches at a time.' },
      cgIf(T, 'campfire-cg'),
      { need: 'jihoon', keep: true, t: 'Jihoon has carried a guitar the whole way up the mountain without mentioning it once.' },
      { who: 'jihoon', m: 'smirk', stand: null, t: 'I only know four chords. They’re the sad ones.' },
      { who: 'yunjin', m: 'happy', stand: null, t: 'Sad ones are my whole range. Give me a key.' },
      { sfx: 'pluck', need: 'yunjin', keep: true, t: 'Yunjin sings. Halfway through she looks surprised at the words, the way you look at your own hand when it’s done something clever, and keeps going.' },
      { who: 'haechan', m: 'smirk', stand: null, need: 'jihoon', t: 'He’s not bad. Don’t tell him. He’ll grow the hair out more.' },
      { who: 'jungwon', m: 'neutral', stand: null, t: 'I don’t sing. …I know every word. That isn’t the same thing.' },
      { who: 'minji', m: 'neutral', stand: null, t: 'Nobody move. The light’s perfect. …Somebody moved. It’s still good.' },
      () => T.cg(null),
      { who: 'hanni', m: 'surprised', t: 'Mine’s on fire. Mine’s on FIRE. It’s fine. It’s a torch now.' },
      { who: 'akihiko', m: 'neutral', t: 'Chicken would hold up better on a stick. More protein, too.' },
      { who: 'yukari', m: 'neutral', need: 'akihiko', t: 'Nobody is toasting a chicken breast, Senpai.' },
      { who: 'shinjiro', m: 'neutral', t: 'Give it here. You’re all holding them in the flame. It’s the coals you want. …There. Like that. Eat it before it drops.' },
      { t: 'The sparks go up past the branches and don’t come down. Out on the water, nothing answers them. Good, Solar thinks, and doesn’t know why that’s the word.' }
    ], () => { T.cg(null); done(); });
  }
  const NEAR = { // a partner in the dark at the fire's edge, one line each (only when they're together)
    haechan: 'Haechan’s knee has been against hers since the second song. Neither of them has mentioned it. He’d mention it if she moved.',
    jungwon: 'Jungwon has put his jacket round her shoulders without interrupting his own sentence. He’s still holding the collar closed.',
    minji: 'Minji is sitting on the ground between Solar’s feet, head tipped back against her knee, eyes shut, awake.',
    jihoon: 'Somewhere outside the light Jihoon finds her hand and writes on the palm with one finger. It takes her three tries to read it. It’s only hi.',
    akihiko: 'Akihiko has moved his chair between her and the lake. He doesn’t know he’s done it. His arm is along the back of hers.',
    shinjiro: 'Shinjiro is on the log behind her, a wall with a heartbeat. Now and then his hand comes down on the top of her head, and stays a second, and goes.' };
  function night(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-campfire', 'brightness(.6) saturate(.8)');
    const L = [
      { k: 'Day 1 · 9 p.m.<small>The fire, burning low</small>', t: 'Nobody puts another log on. The fire sinks down to its red, and the dark that has been standing just outside the light all evening takes one step in.' },
      { who: 'fuuka', m: 'neutral', t: 'It’s very quiet, for a lake. I keep listening for frogs.' },
      { who: 'junpei', m: 'happy', t: 'Okay, so. The guy at the bus stop told me about this place. There was a bride. She drowned. Out there, in the middle. In the dress.' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'There’s always a bride. Every lake in the country has a bride. Where do they keep getting the brides?' },
      { who: 'hanni', m: 'surprised', need: 'junpei', t: 'Don’t say “in the dress.” Why would you say “in the dress.”' },
      { who: 'hyein', m: 'neutral', t: 'That notice by the tap. The lights one. That’s older than the board it’s pinned to. I looked at the pins.' },
      { t: 'Nobody has an answer for that. The fire ticks. Somebody’s chair creaks, and everyone looks at whose.', sfx: 'creak' }
    ];
    const lv = T.love(); if (lv && NEAR[lv]) L.push({ t: NEAR[lv] }); // one partner only (she may be with several)
    L.push(
      { who: 'mitsuru', m: 'serious', t: 'One reminder, and then I’ll stop being the adult. At midnight everyone is in a tent, zipped. Nobody opens anything until it has passed. Whoever it sounds like outside.' },
      { any: ['mitsuru'], t: 'She doesn’t have to say what she means. Everyone here was in Iwatodai in April.' },
      { not: 'mitsuru', t: 'Nobody says the rule out loud. Everyone here was in Iwatodai in April. At midnight you are inside something that closes, and you don’t open it, whoever it sounds like.' },
      { who: 'haechan', m: 'neutral', t: 'Tents don’t have doors. Just so we’re all enjoying the same thought.' },
      { who: 'akihiko', m: 'serious', t: 'They have zips. A zip counts. I’ll be up anyway.' },
      { who: 'junpei', m: 'happy', t: 'Great. Cool. Love that. So while everyone’s nice and relaxed—' },
      { not: 'junpei', t: 'Somebody has to break it, and somebody does: a paper streamer, a flashlight held under a chin.' });
    T.say(L, () => done());
  }

  /* ── 3 · the test of courage (9 p.m.) ── */
  const MATES = { haechan: 'He walks half a step ahead, on the side the noises come from.', jungwon: 'He says he isn’t scared. His hand says otherwise.', hanni: 'She talks the whole way to keep the dark away.', minji: 'She doesn’t talk at all. She hums.', jihoon: 'He holds the flashlight for her and points it at his own face every so often, to be funny.',
    // NEW (art batch 245, Dec 13): S.E.E.S. partners on their camp dark sheets (Kat's trip group; EQUINOX-ART-TODO 73E)
    fuuka: 'She keeps one hand on Solar’s sleeve and whispers how far they’ve come, in meters.' /* NEW */,
    yukari: 'She walks fast and keeps saying she isn’t scared, louder each time.' /* NEW */,
    akihiko: 'He takes the front and checks every bush like it owes him money.' /* NEW */,
    junpei: 'He knows where every scare is hidden. He jumps at every one of them anyway.' /* NEW */ };
  const MADE = { haechan: 'Take two. One for me. I’m not touching that box.', jungwon: 'We did it. I wasn’t scared. Can we go back now.', hanni: 'WE’RE ALIVE. Take the token, take the token—', minji: 'Got it. Let’s go before Junpei finds another sheet.', jihoon: 'Token. Great. I’m going to tell everyone I was brave.',
    fuuka: 'We made it. I’m not shaking. That’s the cold.' /* NEW */, yukari: 'Token. Done. Never again. …Okay, maybe next year.' /* NEW */,
    akihiko: 'Not bad. Your pace held up the whole way.' /* NEW */, junpei: 'See? Totally safe. I designed it. Why are MY hands shaking?' /* NEW */ };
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
      T.card(F, { k: mate ? `Solar &amp; ${T.name(mate)}` : 'Solar, alone' /* NEW */, t: 'Up the <span>path</span>', p: mate ? 'Hold to walk. Aim the light with the mouse (or drag). H or the button to hold hands.' : 'Hold to walk. Aim the light with the mouse (or drag).' }, () => playPath(T, mate, host, done));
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
    if (T.prop('scares')) T.propEl(shrine, T.prop('scares'), 3, 50, '100%', PH * 0.38, 'atok');
    const ME = T.actor(P, 'solar', 'dark', 28, '74%', { h: PH });
    const MA = mate ? T.actor(P, mate, 'dark', T.PHONE.matches ? 20 : 24, '74%', { h: PH }) : null;
    if (ME) ppl.classList.add('art');
    if (ME && mate && !MA) { ppl.classList.remove('art'); ppl.querySelector('i:not(.b):not(.hand)').style.visibility = 'hidden'; }
    let mb = 0, pb = 0;
    const jolt = () => { if (ME) { ME.show(4); mb = 0.55; } if (MA) { MA.show(4); pb = 0.6; } bmT = 0.5; bmJ = 4; };
    const relief = () => { if (ME) { ME.show(5); mb = 0.7; } if (MA) { MA.show(5); pb = 0.8; } };
    // the scarers: the demo's three, each only if they came and isn't her partner; a face under the sheet once lit
    // art (Dec 5): Kat's scares (x[3]: 0 the empty bedsheet ghost, 1 the konnyaku on its line, 2 the rubber fox mask) in
    // place of the drawn sheets, behind the face that shows once lit; the token box (3) on the shrine's step
    const SC = [[22, 'junpei', 'sheet', 0], [48, 'yukari', 'dangle', 1], [74, 'akihiko', 'sheet', 2]], SCP = T.prop('scares');
    const spare = T.who.filter(w => w !== mate && w !== 'koromaru' && !SC.some(x => x[1] === w));
    SC.forEach(x => {
      const id = T.came(x[1]) && x[1] !== mate ? x[1] : spare.shift();
      if (!id) return;
      const n = T.el('div', `sc ${x[2] === 'dangle' ? 'dangle' : ''}`, '<i class="sheet"></i><i class="fc"></i>', P);
      n.querySelector('.fc').style.backgroundImage = `url(${T.face(id, 'happy')})`;
      if (SCP) {
        const k = x[3], w = T.propEl(n, SCP, k, 50, ['100%', '42%', '45%'][k], PH * [0.9, 1.15, 0.42][k], 'ascare');
        n.querySelector('.sheet').style.display = 'none'; w.style.zIndex = 0; n.insertBefore(w, n.firstChild);
      }
      scares.push({ el: n, at: x[0], id, st: 0, t: 0 });
    });
    const hud = T.dyn(F, 'hud', `<span class="t">Test of courage<small>Hold to walk · aim the light${mate ? ' · H to hold hands' : ''}</small></span><span class="s"><b data-pd>0%</b><small>of the way</small></span>`);
    const bar = mate ? T.dyn(F, 'mbar', '<button type="button" class="fb" data-h>Hold hands</button>') : null;
    // art (Dec 5): the rare far light (fx-farlight: 0 off, 1 on, 2 tipped left, 3 tipped right, 4 staring red, 5 going out)
    // in place of the drawn dot, beam and glint, anchored on its bright core (z 7, over the dark)
    const FLP = eer ? T.prop('fx-farlight') : null, FL = FLP ? anchored(T, P, FLP, FAR_A, 1, 50, '33%', { h: 20, cls: 'afar' }) : null;
    if (FL) { far.style.visibility = 'hidden'; glint.style.display = 'none'; Object.assign(FL.el.style, { zIndex: 7, opacity: 0, transition: 'opacity .25s' }); }
    const farShow = j => { if (!FL) return; if (j < 0) { FL.el.style.opacity = 0; return; } FL.set(j); FL.el.style.opacity = 1; };
    // Solar's flashlight (fx-flashlight: 0 on, 1 full, 2 tilted up, 3 tilted down, 4 flickering, 5 dying): the beam from her
    // hand to where she aims (turned, stretched; the dark's light hole stays where it lands); clicks on small, flickers on a
    // scare and when her nerve is low, dies when it's nearly gone
    const FLS = T.prop('fx-flashlight'), BH = T.PHONE.matches ? 34 : 46, BM = FLS ? anchored(T, P, FLS, FLASH_A, 0, 29.5, '50%', { h: BH, cls: 'abeam' }) : null;
    let ar = 16 / 9, bmT = 0.5, bmJ = 0, bt = 0;
    if (BM) Object.assign(BM.el.style, { zIndex: 7, mixBlendMode: 'screen', opacity: 0.6, transformOrigin: '0 0' });
    { const r = P.getBoundingClientRect(); if (r.height) ar = r.width / r.height; }
    function aim(e) { const r = P.getBoundingClientRect(); if (r.height) ar = r.width / r.height; lx = (e.clientX - r.left) / r.width * 100; ly = (e.clientY - r.top) / r.height * 100; P.style.setProperty('--lx', `${lx}%`); P.style.setProperty('--ly', `${ly}%`); }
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
      if (BM) {
        const sx0 = 29.5, sy0 = 74 - PH * 0.45, dx = (lx - sx0) * ar, dy = ly - sy0, back = dx < 0;
        const ang = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI, dist = Math.hypot(dx, dy);
        bmT -= dt; bt += dt;
        const j = calm < 10 ? 5 : bmT > 0 ? bmJ : calm < 28 && Math.floor(bt * 8) % 3 === 0 ? 4 : ang < -12 ? 2 : ang > 12 ? 3 : 1;
        const sc = Math.max(0.55, Math.min(1.5, dist / (FLS.e.c[j][0] * BH / T.FIG))), rot = Math.max(-50, Math.min(50, ang - FLASH_DEG[j]));
        BM.set(j); BM.el.style.top = `${sy0}%`;
        BM.el.style.transform = `${back ? 'scaleX(-1) ' : ''}rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      }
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
        if (fs === 1 && d > 38) { fs = 2; far.classList.add('on'); fx0 = 100 - lx; farShow(1); T.toast(F, 'A light, across the water'); }
        if (fs === 2) { fx0 += ((100 - hist[0][1]) - fx0) * Math.min(1, dt * 4); far.style.setProperty('--fa', `${(50 - fx0) * 0.5}deg`); farShow((50 - fx0) * 0.5 > 4 ? 2 : (50 - fx0) * 0.5 < -4 ? 3 : 1); if (d > 62) { fs = 3; far.classList.add('stare'); farShow(4); F.classList.add('eer'); T.fx(F, 'redflash'); T.toast(F, 'It stopped copying'); } }
        if (fs === 3) { fx0 += (px + 6 - fx0) * Math.min(1, dt * 0.8); far.style.setProperty('--fa', `${-(px - fx0) * 0.3}deg`); if (Math.abs(lx - fx0) < 8 && ly < 42) fs = 4; else if (d > 90) fs = 5; }
        // the blink: off is frame 0 (still there, unlit), on the red stare; then it goes out (5) and is gone
        if (fs === 4) { fs = 6; s.picks.blinked = true; far.classList.remove('on'); farShow(0); T.later(260, () => { far.classList.add('on'); farShow(4); }); T.later(520, () => { far.classList.remove('on'); farShow(0); }); T.later(780, () => { far.classList.add('on'); farShow(4); }); T.later(1100, () => { far.classList.remove('on'); farShow(5); T.toast(F, 'It blinked back. Twice.'); }); T.later(1500, () => farShow(-1)); }
        if (fs === 5) { fs = 6; far.classList.remove('on'); farShow(5); T.later(450, () => farShow(-1)); T.toast(F, '…gone'); }
        far.style.left = `${fx0}%`; glint.style.left = `${fx0}%`; if (FL) FL.el.style.left = `${fx0}%`;
      }
      calm = Math.max(0, calm); calmEl.style.width = `${calm}%`;
      if (calm <= 0) { over = true; end(false); return false; }
      if (d >= END) { over = true; end(true); return false; }
    });
    function end(made, skipped) {
      T.skippable(null); window.removeEventListener('pointerup', offUp); walking = false; if (bar) bar.remove();
      if (ME) ME.show(made ? 5 : 4);
      if (BM && !made) BM.set(5);
      const saw = eer && fs >= 2;
      s.picks.far = saw;
      const scared = !made ? ([host, 'junpei', 'akihiko', 'yukari'].find(x => x && x !== mate && T.came(x)) || null) : null, m = mate;   // art batch 245: never the partner who ran down with her
      let L;
      if (made) {
        L = [() => { if (P.isConnected) P.remove(); setBg(T, 'eqx-trip-camp-shrine', 'brightness(.85)'); }, cgIf(T, m ? (['haechan', 'jungwon', 'minji', 'jihoon'].includes(m) ? `path-${m}` : m === 'hanni' ? 'path-friends' : 'path-sees') : 'path-friends'), // art batch 245: no path CG drawn for a S.E.E.S. partner (path-sees is never cut)
          { k: 'Day 1 · 9:40 p.m.<small>The shrine</small>', t: skipped ? 'Solar takes the path at a run, eyes mostly shut, and arrives at the top out of breath and very proud.' /* NEW */ : `The little shrine at the top. ${m ? `${MATES[m]} ` : ''}The token box sits on the step.` },
          // art (Dec 5): the token she takes (Kat's scares 4, one on its red cord; 5, a handful, when she takes a second alone
          // or Haechan wants one too), held up in the middle of the screen until the shrine's lines end (under a CG if one shows)
          () => { const SP = T.prop('scares'); if (!SP) return; const w = T.propEl(T.dyn(F, 'ctok'), SP, !m || m === 'haechan' ? 5 : 4, 50, '62%', 26); w.style.zIndex = 11; w.firstChild.style.animation = 'eqt-tfade .6s'; }];
        if (m) L.push({ stand: { id: m, m: 'happy' }, who: m, m: m === 'haechan' ? 'smirk' : 'happy', t: MADE[m] });
        else L.push({ t: 'She takes one token, and then, because nobody is watching, a second one for the walk back.' /* NEW */ });
        if (m && T.dating(m) && CLOSE[m]) L.push({ stand: null, t: CLOSE[m] });
        L.push({ stand: null }, () => { const tk = F.querySelector('.ctok'); if (tk) tk.remove(); T.cg(null); });
        // NEW (Dec 28): Kat's bedsheet CG, on the way back down with Hanni when Junpei is out there (trips.js shows it only then)
        if (m === 'hanni' && T.came('junpei')) L.push(cgIf(T, 'sheet'), { sfx: 'cloth', t: 'On the way back down Hanni finds the bedsheet before it finds them. Junpei is still inside it. She has hold of a corner and she is not letting go.' }, () => T.cg(null));
        L.push({ sfx: 'steps-grass', t: m ? 'They come down out of the trees to the last of the fire, and to everyone pretending they weren’t waiting up.' : 'She comes down out of the trees to the last of the fire, and to everyone pretending they weren’t waiting up.' });
      } else {
        L = [{ sfx: 'run-grass', t: `Solar’s nerve goes. ${m ? `They run the whole way back down, screaming, ${T.name(m)} laughing so hard they nearly fall.` : 'She runs the whole way back down, screaming, and laughing at herself before she reaches the bottom.' /* NEW */}` },
          { stand: { id: scared, m: 'happy' }, who: scared, m: 'happy', t: 'NO TOKEN! You didn’t go! It doesn’t count!' }, { stand: null }];
        if (!T.came(scared)) L.splice(1, 1);
      }
      if (saw) {
        const mapper = T.only(['fuuka'], ['mitsuru', 'jungwon', 'aigis'])[0] || null;
        L = L.concat([() => { F.classList.add('eer'); if (P.isConnected) P.remove(); setBg(T, 'eqx-trip-camp-lake-light'); }, cgIf(T, 'farlight')]);
        if (m) L.push({ stand: { id: m, m: 'serious' }, who: m, m: 'serious', t: 'That was somebody camping over there, right? Another group. Messing with us.' });
        else L.push({ t: 'Somebody camping over there, she tells herself. Another group. Messing with her.' /* NEW */ });
        L.push(() => T.cg(null), { stand: null, bg: 'eqx-trip-camp-campfire', t: mapper ? `Back at camp, ${T.name(mapper)} unfolds the trail map by the fire. ${mapper === 'fuuka' ? 'She' : mapper === 'jungwon' ? 'He' : 'She'} looks at it for a long time.` : 'Back at camp, Solar unfolds the trail map by the fire. She looks at it for a long time.' /* NEW when not Fuuka */, red: true });
        if (mapper) L.push({ stand: { id: mapper, m: 'serious' }, who: mapper, m: 'serious', t: 'There isn’t a shore on that side. It’s a cliff. It goes straight down into the water.' });
        else L.push({ t: 'There isn’t a shore on that side. It’s a cliff, straight down into the water.' /* NEW */ });
        if (T.came('koromaru')) L.push({ stand: null }, cgIf(T, 'koromaru'), { t: 'Koromaru stands at the edge of the lake all night, facing the far side, and won’t come into the tent.' }, () => T.cg(null));
        L.push({ stand: null });
      }
      T.scene(F, L, () => { hud.remove(); if (P.isConnected) P.remove(); F.classList.remove('eer'); done({ won: made && !skipped, grade: skipped ? 'C' : made ? (calm > 50 ? 'A' : 'B') : 'C', made, rare: saw }); });
    }
  }

  /* ── NEW (Dec 28) · the tents: lights out, whoever shares hers (picks.tent), the red hour through the tent wall ── */
  const BUNK = {
    hanni: [{ who: 'hanni', m: 'neutral', t: 'Are you asleep? …Are you asleep now? …I’m not scared. I just like knowing.' },
      { t: 'She falls asleep in the middle of asking a fourth time, one hand still closed in the edge of Solar’s sleeping bag.' }],
    hyein: [{ who: 'hyein', m: 'neutral', t: 'If I snore, that’s a lie Hanni made up.' },
      { who: 'hyein', m: 'neutral', t: 'Solar. The far side of the lake. You looked at it a lot today.' },
      { t: 'Solar says she was looking at the water. Hyein says okay, in the voice that means she’s keeping it for later.' }],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'Wifey. If I say anything strange in my sleep, write it down. I want to know what I know.' },
      { t: 'She’s asleep in a minute, flat on her back like a queen on a tomb, humming the song from the fire one note at a time.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'I filmed the fire for a while. Just the fire. I don’t know what I wanted from it.' },
      { t: 'She lies on her side facing Solar with the camera between them like a third, smaller person, and its red light is off for once.' }],
    yukari: [{ who: 'yukari', m: 'neutral', t: 'For the record, I was not scared on that path. I was startled. There’s a difference, and it’s important.' },
      { sfx: 'cloth', t: 'She checks the zip twice before she lies down, and once more after, and doesn’t pretend she isn’t.' }],
    fuuka: [{ who: 'fuuka', m: 'neutral', t: 'I can’t hear the city from here. I hadn’t noticed how much I listen for it.' },
      { t: 'She puts her earplugs in and then, after a moment, takes one out again and keeps it in her hand.' }] };
  function tents(T, done) {
    const F = T.F, s = T.st, mate = s.picks.tent && T.came(s.picks.tent) ? s.picks.tent : null;
    setBg(T, 'eqx-trip-camp-campsite', 'brightness(.3) saturate(.6)');
    const L = [{ k: 'Day 1 · 11:40 p.m.<small>The tents</small>', sfx: 'cloth', t: 'The fire is banked. One by one the flashlights go into the tents and turn them into lanterns, and then, one by one, go out.' }];
    if (mate) T.duo(BUNK[mate]).forEach(x => L.push(x));
    else L.push({ t: 'She has the tent to herself, and lies in the middle of it listening to everyone else’s zips.' });
    L.push(
      { who: 'koromaru', m: 'neutral', eer: false, t: '(Koromaru lies down across the front of the tent, outside, nose on his paws. He does not close his eyes.)' },
      { fx: 'redflash', red: true, t: 'At midnight the tent wall goes red. Not bright. The way a hand goes red held up against a lamp.' },
      { red: true, t: 'Nobody in any tent says a word. You can hear the whole camp not saying it. The lake has stopped knocking on the dock.' },
      { red: true, t: 'Something goes along the line of tents, once, slowly, the way a finger goes along a shelf of books. The guy lines hum after it. Then they stop.' },
      { red: true, t: mate ? `${T.name(mate)} is awake. Solar can tell by the breathing. Neither of them reaches for the zip, and neither of them lets go of the other’s wrist.` : 'Solar holds her own wrist under the sleeping bag and counts the pulse in it, and does not reach for the zip.' },
      { t: 'An hour is a long time to hold still. Then the red drains out of the nylon from the top down, like a tide going, and the lake starts knocking again as if it never stopped.' },
      { sfx: 'cloth', t: 'Up and down the row, zips. Somebody laughs too loudly. Somebody says they need to pee and three people say they’ll come. Solar finds she isn’t sleepy at all.' });
    T.say(L, () => done());
  }

  /* ── 4 · the dock (midnight) ── */
  const DOCK = {
    // NEW (Dec 28): Akihiko and Shinjiro can be the one who couldn't sleep, too
    akihiko: [{ who: 'akihiko', m: 'neutral', t: 'I came out to do push-ups. Then I looked up. I’ve been looking up for twenty minutes.' }, 'cg', { sfx: 'thud', t: 'He lies down on the boards the way he does everything, all at once, and the whole dock rocks.' }],
    shinjiro: [{ who: 'shinjiro', m: 'neutral', t: 'Don’t make it a thing. I couldn’t sleep. Ground’s too soft.' }, 'cg', { t: 'He sits at the end of the dock with his coat still on, in August, and after a while he lets her lean.' }],
    haechan: [{ who: 'haechan', m: 'neutral', t: 'I used to know the names of these. I forget which sky I learned them under.' }, 'cg', { t: 'He names them anyway, wrong, with total confidence, and she corrects none of them.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'There’s a shooting star every few minutes in August. I read it. We just have to wait.' }, 'cg', { t: 'They wait. It comes. He grabs her arm and points so hard he nearly falls in the lake.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Move over. Your side of the dock has more sky.' } /* NEW */, 'cg', { t: 'She finds Solar’s hand on the boards without looking, and they lie there and don’t count anything.' } /* NEW */],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I can’t see any of these at home. Too many lights.' } /* NEW */, 'cg', { t: 'He’s quiet for a long time after that, and so is she, and it’s the good kind.' } /* NEW */],
    hanni: [{ who: 'hanni', m: 'happy', t: 'Let’s name one after us. That one. The one doing nothing.' }, 'cg', { t: 'They name it. It does nothing, beautifully, all night.' }],
    fuuka: [{ who: 'fuuka', m: 'neutral', t: 'It’s strange. The light we see left them before we were born.' }, 'cg', { t: 'She says it gently, and they lie there with their feet over the water, being very small together.' }],
    aigis: [{ who: 'aigis', m: 'neutral', t: 'I am counting them. I am at two thousand. I will tell you if I finish.' }, 'cg', { t: 'She doesn’t finish. Neither of them minds.' }]
  };
  // the dock CG per pick: the romances their own, friends the group one (EQUINOX-ART-TODO 56E-CG1..5; art batch 227 cut CG1-4,
  // dock-friends is still to come: cgIf shows nothing for it until it's listed)
  // NEW (Dec 28): what comes after each pick's own lines (a line more, then the closer one when they're together, or the
  // quieter one when they aren't)
  const DOCK2 = {
    haechan: [{ who: 'haechan', m: 'smirk', t: 'That one’s the Ladle. That one’s the Other Ladle. That one’s mine. I’m not sharing it.',
        pick: [{ t: 'Which one’s mine?', go: [{ who: 'haechan', m: 'neutral', t: 'You don’t get one. You’re the reason nobody can see them in the daytime.' }, { t: 'He says it to the sky, quickly, like a thing he would rather be caught having said than be seen saying.' }] },
          { t: '(Say nothing. Move closer.)', go: [{ t: 'She moves until her shoulder is against his. He goes on naming stars, but slower, and gets them more wrong.' }] }] },
      { dating: 'haechan', t: 'Later he stops naming anything. The boards are cold through her shirt and his mouth is warm, and his hand stays flat on the dock beside her head, careful, as if the whole thing might tip. Nobody counts how long. The lake minds its own business.' },
      { single: 'haechan', t: 'When her eyes start to close he stops in the middle of a constellation and just stays, one arm behind his head, keeping watch on a sky that doesn’t need it.' }],
    jungwon: [{ who: 'jungwon', m: 'neutral', t: 'I made a wish. I’m told you’re not supposed to say what. I’d like it noted that I wanted to.' },
      { t: 'He is still holding her arm. He notices, and makes the careful face of someone deciding whether letting go would be ruder than not.' },
      { dating: 'jungwon', t: 'She settles it by turning her hand over into his. The next star falls and neither of them sees it. He kisses the way he studies: thoroughly, with his whole attention, as if there will be questions after.' },
      { single: 'jungwon', t: 'He lets go. A minute later his little finger is against hers on the boards, which, for him, is a speech.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'I didn’t bring the camera. I want to see if I can keep one without it.' },
      { t: 'Solar asks what she’ll keep. Minji thinks about it for so long that the answer, when it comes, is only Solar’s name.' },
      { dating: 'minji', sfx: 'creak', t: 'She says it again, closer, against Solar’s jaw. Then she doesn’t say anything for a while, and the dock creaks, and holds them both.' },
      { single: 'minji', t: 'They lie there until the cold comes up through the boards, hands still linked, both pretending that’s the reason.' }],
    jihoon: [{ who: 'jihoon', m: 'smirk', t: 'Don’t tell anyone I went quiet. I’ve got a reputation. It took years.' },
      { t: 'His hair is the brightest thing on the dock. She tells him so. He says that’s the bleach talking, and then, after a while, thank you, like the words are new shoes.' },
      { dating: 'jihoon', t: 'When he kisses her it’s slower than he does anything else, his thumb at the hinge of her jaw. For once he doesn’t look over his shoulder first.' },
      { single: 'jihoon', t: 'He walks her back the long way and stops a step short of her tent, hands in his pockets, and says goodnight to the zip.' }],
    akihiko: [{ who: 'akihiko', m: 'happy', t: 'There’s no clock out here. No bell. I keep waiting for the round to end.' },
      { dating: 'akihiko', t: 'She tells him it isn’t that kind of night. He turns his head and looks at her the way he looks at anything he’s decided to be brave about, and the first kiss lands a little off-center, and the second one doesn’t.' },
      { single: 'akihiko', t: 'She tells him it isn’t that kind of night. He laughs, quietly, and stays down, and for once doesn’t count anything.' }],
    shinjiro: [{ who: 'shinjiro', m: 'neutral', t: '…Didn’t figure on another summer. Now there’s a lake in it. Hell of a thing.' },
      { dating: 'shinjiro', t: 'She kisses the corner of his mouth and he goes very still. Then his hand comes up, heavy and careful, to the back of her head, and he kisses her properly, like a man reading a letter twice.' },
      { single: 'shinjiro', t: 'She doesn’t say anything. It’s the right thing to say. He pulls his hat down over his eyes and lets the quiet stand.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'If we ever get lost, anywhere, any of us, we look for the one doing nothing. Deal?' },
      { t: 'They shake on it lying down, which is harder than it sounds.' }],
    fuuka: [{ who: 'fuuka', m: 'happy', t: 'I like that it’s old light. It means something can leave and still arrive.' },
      { t: 'Solar doesn’t answer. Fuuka doesn’t seem to need her to.' }] };
  const DOCK_CG = { haechan: 'dock-haechan', jungwon: 'dock-jungwon', minji: 'dock-minji', jihoon: 'dock-jihoon', hanni: 'dock-friends', fuuka: 'dock-friends', aigis: 'dock-friends' };
  function dock(T, done) {
    const F = T.F, s = T.st;
    // (Dec 28) the dock's title card is trips.js's place / time card now (`at.dock`: past one, after the red hour; Dec 13 review)
    setBg(T, 'eqx-trip-camp-dock');
    const ORDER = ['haechan', 'jungwon', 'minji', 'jihoon', 'akihiko', 'shinjiro', 'hanni', 'fuuka', 'aigis'];
    const list = ORDER.filter(w => DOCK[w] && T.came(w));
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.dock = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
      go: [{ stand: { id: w, m: 'happy' } }].concat(DOCK[w].map(l => l === 'cg' ? cgIf(T, DOCK_CG[w]) : l), T.beat(T.duo(DOCK2[w] || []).map(x => (x.pick ? Object.assign({}, x, { pick: x.pick.map(o => Object.assign({}, o, { go: T.beat(T.duo(o.go)) })) }) : x))), [() => T.cg(null)]) }));
    const L = [{ k: 'Day 1 · 1:20 a.m.<small>The dock</small>', sfx: 'steps-wood', t: 'The boards are still warm from the day in the middle and cold at the edges. Solar walks out to the end with her shoes in her hand.' /* NEW (Dec 28) */ }]
      .concat(pick.length ? [{ sfx: 'creak', t: 'Someone else couldn’t sleep either. They lie on the dock on their backs with the lake knocking underneath.', pick }, { stand: null }] // Dec 13 2026 (review) (after the red hour)
        : [{ t: 'Solar lies on the dock on her back with the lake knocking underneath, and counts until she loses count.' /* NEW */ }], // Dec 13 2026 (review) (after the red hour)
      [{ stand: null, sfx: 'steps-wood', t: 'It’s nearly three when she goes back up the dock. Every tent is dark. The lake is only a lake.' /* NEW (Dec 28) */ }]);
    T.scene(F, L, () => done());
  }

  /* ── 5 · the morning and home (8/19) ── */
  function morning(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-morning');
    // art (Dec 5): the campsite in the morning, dressed with Kat's kit (tent, folding chair, the lantern, a backpack); gone for the cliff
    const K = kit(T, F, T.PHONE.matches ? [[0, 76, BACK(T), 0.8], [5, 16, GND(T), 0.45]] : [[0, 80, BACK(T), 1.05], [2, 62, GND(T), 0.75], [3, 68.5, GND(T), 0.3], [5, 14, GND(T), 0.5]]);
    const L = [{ k: 'Day 2 · morning<small>The campsite</small>', t: 'In the morning everyone smells of smoke and lake. Junpei’s bedsheet is never seen again.' }]
      // NEW (Dec 28): breakfast
      .concat(T.beat([
        { who: 'shinjiro', m: 'neutral', sfx: 'pot', t: 'Eggs. Rice. Sit. …It’s not a thing. I was up anyway.' },
        { who: 'hanni', m: 'happy', t: 'I slept SO well. Did everyone sleep so well? Why is everyone looking at me like that.' },
        { who: 'jihoon', m: 'neutral', t: 'There’s a root under my tent shaped exactly like my spine. I’d like to speak to the forest.' },
        { who: 'mitsuru', m: 'neutral', t: 'Pitches cleared by eleven. The fire ring cold, the site as we found it.' },
        { t: 'The lake has a skin of mist on it. The first person to throw a stone through it gets told off by everyone, and then everyone throws one.' }]));
    if (s.picks.far) L.push(() => { F.classList.add('eer'); if (K) K.remove(); setBg(T, 'eqx-trip-camp-cliff'); },
      { t: 'In the morning Solar looks across. Sheer gray rock, all the way down. Nowhere to stand. Nowhere to hold a light.', red: true }, // Dec 13 2026 (Kat's answers) (American spelling)
      () => F.classList.remove('eer'));
    T.scene(F, L, () => { if (K) K.remove(); done(); });
  }
  /* NEW (Dec 28): breaking camp */
  const PACK = { // a partner's last small thing at the lake, one line (only when they're together)
    haechan: 'Haechan rolls her sleeping bag for her, badly, on purpose, so she has to kneel down beside him and fix it.',
    jungwon: 'Jungwon has already folded her groundsheet into a square the size of a book. He hands it over with both hands.',
    minji: 'Minji films her taking down the tent and says it’s for the record. It’s forty minutes long. Most of it is Solar’s face.',
    jihoon: 'Jihoon steals one of her tent pegs and puts it in his jacket pocket, and when she asks what for, says he’s never been camping before either.',
    akihiko: 'Akihiko carries her pack to the trailhead and then his own, and then stands there holding both until she takes hers back.',
    shinjiro: 'Shinjiro puts a rice ball wrapped in foil into the top of her pack without a word, and zips it, and walks off.' };
  function strike(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-camp-campsite');
    const L = [
      { k: 'Day 2 · Late morning<small>Breaking camp</small>', sfx: 'rattle', t: 'The tents come down faster than they went up. The poles fold. The pegs get counted twice and come out one short both times, and then somebody thinks to look under the dog.' },
      { who: 'jihoon', m: 'smirk', t: 'I put one up and I took one down. I’m basically a scout now.' },
      { who: 'hyein', m: 'neutral', t: 'There’s still lake in my shoes.' },
      { who: 'yunjin', m: 'happy', need: 'hyein', t: 'There’s lake in my SOUL.' }];
    const lv = T.love([s.picks.dock]); if (lv && PACK[lv]) L.push({ t: PACK[lv] }); // the one from the dock, if she's with them
    L.push({ who: 'yukari', m: 'happy', t: 'Okay, group photo, then we go. No, Junpei, you can’t wear the— where did the sheet go?' },
      { bg: 'eqx-trip-camp-lake', sfx: 'bag', t: s.picks.far ? 'Before the trees close behind them Solar doesn’t look back. She has decided not to. She keeps deciding it the whole way down.' : 'Before the trees close behind them Solar looks back once. The lake is flat and blue and has nothing to say.' });
    T.say(L, () => done());
  }
  function home(T, done) {
    const F = T.F;
    setBg(T, 'eqx-trip-camp-lake', 'brightness(.7)');
    T.scene(F, [() => walkKit(T), { k: 'Day 2 · midday<small>The trail down</small>', sfx: 'steps-grass', t: 'The walk out is quieter than the walk in. Everyone’s pack is lighter and somehow heavier.' /* NEW */ },
      () => { const w = F.querySelector('.walkers'); if (w) w.remove(); },
      // NEW (Dec 28): the bus
      { bg: 'eqx-trip-camp-woods', filter: 'brightness(.8)', t: 'On the second bus everyone is asleep before the first bend: heads on windows, on packs, on each other. Solar stays awake long enough to count them all, the way you do now, and gets the right number.' }],
      () => T.card(F, { k: 'Trip complete', t: 'Back to <span>Iwatodai</span>', p: 'Sunburnt, bitten, still smelling of smoke.' /* NEW */ }, () => done()));
  }

  D.camp = {
    id: 'camp', title: 'Lake camp', place: 'The lake', music: 'trip', bg: 'eqx-trip-camp-lake',
    cal: { from: '8/18', to: '8/19', place: 'Lake camp', slots: ['early', 'after', 'evening', 'late'], note: 'Two days in tents by a lake in the mountains.' },
    /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ cast: ['junpei', 'yukari', 'fuuka', 'shinjiro', 'koromaru', 'akihiko', 'mitsuru', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    days: {
      '8/18': { early: ['depart', 'pitch'], after: ['plan', 'shore'], evening: ['curry', 'fire'], late: ['night', 'courage', 'tents', 'dock'] },
      '8/19': { early: ['morning', 'strike'], after: 'home' }
    },
    // (Dec 28) where and when each part is: trips.js fades to black between parts, shows this and waits for a click
    at: {
      pitch: { k: 'Day 1 · Midday', t: 'The <span>campsite</span>' },
      plan: { k: 'Day 1 · Afternoon', t: 'A few hours <span>free</span>' },
      shore: { k: 'Day 1 · Late afternoon', t: 'The edge of the <span>woods</span>' },
      curry: { k: 'Day 1 · Dusk', t: 'The cook <span>fire</span>' },
      fire: { k: 'Day 1 · Evening', t: 'The <span>campfire</span>' },
      night: { k: 'Day 1 · 9 p.m.', t: 'The fire, burning <span>low</span>' },
      courage: { k: 'Day 1 · 9:20 p.m.', t: 'The start of the <span>path</span>' },
      tents: { k: 'Day 1 · 11:40 p.m.', t: 'The <span>tents</span>' },
      dock: { k: 'Day 1 · Past one', t: 'The <span>dock</span>', p: 'The fire’s out and the red hour is over. The lake is black and full of stars.' },
      morning: { k: 'Day 2 · Morning', t: 'The <span>campsite</span>' },
      strike: { k: 'Day 2 · Late morning', t: 'Breaking <span>camp</span>' },
      home: { k: 'Day 2 · Midday', t: 'The trail <span>down</span>' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), pitch, plan, shore, curry, fire, night, courage, tents, dock, morning, strike, home }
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
