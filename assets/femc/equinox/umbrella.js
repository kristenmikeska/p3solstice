/* Persona 3: Equinox · One umbrella: walking home in the rain (built Dec 4 2026; Kat's pick of demo 51,
   mockups/equinox-ideas/bond-umbrella.html, played as demo umbrella-walk.html with her art; EQUINOX-ART-TODO / -WIRING 49,
   EQUINOX-TECH "One umbrella, built").

   When: an evening spent out with one of the nine who have walk art (romances Haechan, Jungwon, Minji, Jihoon, and from Dec 11 Akihiko and Shinjiro; friends
   Hanni, Hyein, Yunjin) ends on a wet day (core.js wx(): rain, drizzle or storm), Solar has no umbrella of her own, and
   it wasn't at the dorm or the Well. "Out with": a live scene with that link whose label starts with their name (a rank, a
   hangout, an after-MAX evening, a holiday) in the evening slot; not a call, not a late night, never a replay. No umbrella
   of her own: (Dec 11, rarer) the first rainy evening out with each person always, then a seeded roll of 25%; never within 14 days of any walk, 30 of a walk with the same person. Was: the first ever, then 50%, and never
   within 4 days of the last walk. Nothing plays in the week after someone was lost (the same nights seen.js keeps).
   The walk plays when that scene ends, before the game's own after-scene steps (the ♪ meter, a rank up, the dorm), so
   the evening goes on exactly as before once the door shuts.

   Who holds it (Kat: A, B and C all in, picked by the person and the moment; friends A and B only, no closeness):
     A he / she holds it · B Solar holds it · C his / her jacket over both heads (romances, together only).
     Together = the story's own check (story-act4.js `dating`): their route is romance (rank 8 switches it on) and not
     reversed, or one of the kiss flags from the ranks and acts (before December most routes haven't locked yet). Not
     together: the friends' walk (A or B, no Step in closer, the door ends on the step, no goodnight beat, no CG).
     The first walk with anyone is A. After that, seeded by run / day / who: Haechan A 35 / B 40 / C 25 (he teases her into
     holding it), Jungwon A 60 / B 20 / C 20, Minji A 55 / B 25 / C 20, Jihoon A 40 / B 20 / C 40; friends and not-yet A 65 / B 35.
   The street (far layer): the Iwatodai street, the riverside (a place line with river / riverside / Naganaki / bank), or
   the shopping street (mall, strip, Paulownia, shop, arcade, Port Island).

   The walk is the demo's, copied (stage, numbers, beats, frames): walk.js's stage (VH 540, ground 82%, Solar 38%), the far
   layer x.25, props, floor, puddles, footstep splashes, the pair, the canopy rain, drips past half wet, the car, the wave,
   the near layer x1.3, rain in code (grey; this is the evening). ← → walk (or hold ◀ / tap ▶ Walk), Space walks on / stops
   or says the next door line. Standing still under A: Step in closer (romance, together), Talk, Face him / her, Catch the
   rain. A gust halfway (A: 0-2; B: 3-4 he catches it; C: 5 the sail; a friend's A sometimes turns it inside out, 5). The
   car: headlights, then (Let him take the street side.) / (Freeze.) / (Step out in front of him.). The dorm door: cells
   0-3, 4 only after C (the jacket goes round her), 5 the goodnight (romance, together) or a hug (friends). Then the end
   card: Home, who got wet, their last line, and the picture: the first time that version happens with that person, its CG
   (49CG, below) once it's cut; otherwise the phone photo that comes with the text that night, when one does.
   Skip: Esc (straight to the end card, as wet as they are). Reduced motion / html.eqx-still: no rain motion, short beats.

   Remembered (Kat: mood only, no rank, ♪, route or ending): S.eqxUmbrella = { run, last, n, by: { <who>: { walks, close,
   v, last, cg: { A|B|C|F: true } } }, texts: [] }, and flags (data/flags.js `cosmetic`, nothing else reads them yet; a later
   scene may): umb.<who>.last = 'dry' | 'his' | 'yours' | 'both' ('his' = the partner got wet, whoever it is),
   umb.<who>.v = 'A' | 'B' | 'C', umb.<who>.walks = n, umb.<who>.close = n (stepped in closer, romance only).
   The text that night: one 1:1 text from the partner in the late slot, keyed by the result (C has its own), with a photo
   (EQUINOX-ART-TODO 49T, slot tp-equinox-umb-<who>, art/texts/equinox/umb-<who>.webp) when a romance (together) got wet
   or it was C, or a friend and anyone got wet (the demo's rule). Replies are mood only (no ♪). Built at the door, saved in
   S.eqxUmbrella.texts and mirrored into FEMC_GAME_TEXTS.texts for this save (ids 'umb-*'), as seen.js does.
   The CGs (49CG1-13, not made yet): cg/eqx-umb-<who>.webp (A), eqx-umb-<who>-b.webp (B), eqx-umb-<who>-jacket.webp (C)
   for haechan, jungwon, minji, jihoon; eqx-umb-friends.webp for any friend's walk. Tried on the end card, shown if the
   file loads; until then that slot shows the phone photo or nothing. Drop the cut CG in assets/femc/cg/ and it appears.

   Switches: ?noumbrella turns all of this off. ?umbrella=<who>[-A|-B|-C][-apart][-street|-riverside|-shops] plays the walk
   right away over whatever is on screen (a look only: nothing saved, no text; <who> one of the nine, or solar for Solar
   alone; -apart plays a romance as not together yet). ?umbrella=next: the next evening out with one of the nine plays it,
   whatever the weather and the roll (that one is saved as usual).
   Debug: window.__eqxUmbrella.play({ who, hold, apart, far, game }) (a look; game: true saves it as a real walk, for tests), .state(), .plan(id, place) (would tonight play?),
   .next() (as ?umbrella=next), .reset() (this save's walks, flags and texts).
   Loads on femc-equinox-game.html after art/umbrella/index.js (EQX_UMBRELLA), anywhere after core.js and scene.js (it wraps
   FemcScene.play like seen.js / bathwall.js; no engine file changed). CSS is injected (#eqx-umbrella-css). Solstice never
   loads it and it returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. */
(function () {
  'use strict';
  if (window.__eqxUmbrella) return;
  const QS = (window.location && window.location.search) || '';
  if (/[?&]noumbrella(=|&|$)/.test(QS)) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame, UX = () => W.EQX_UMBRELLA || null;
  const ART = 'assets/femc/equinox/art/umbrella/', CGS = 'assets/femc/cg/';
  const root = document.documentElement;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const RM = () => RMQ.matches || root.classList.contains('eqx-still');

  /* ── Who walks with her: the nine with pair art (Akihiko and Shinjiro added Dec 11 2026). pr = pronouns; coat = what C holds up. ── */
  const HE = { he: 'he', him: 'him', his: 'his', He: 'He', His: 'His' }, SHE = { he: 'she', him: 'her', his: 'her', He: 'She', His: 'Her' };
  const ROM = ['haechan', 'jungwon', 'minji', 'jihoon', 'akihiko', 'shinjiro'], FRIENDS = ['hanni', 'hyein', 'yunjin'], SEVEN = [...ROM, ...FRIENDS];
  // Kiss flags = "together" before a route locks (story-act4.js KISS; the same lists birthdays.js and haechan-school.js use).
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    minji: ['eqx-minji-kiss'],
    // Dec 11 2026 (Kat: every romance gets the walk): story-act4.js KISS's lists for the two S.E.E.S. romances.
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const ODDS = { haechan: [0.35, 0.40, 0.25], jungwon: [0.60, 0.20, 0.20], minji: [0.55, 0.25, 0.20], jihoon: [0.40, 0.20, 0.40], akihiko: [0.45, 0.20, 0.35], shinjiro: [0.55, 0.15, 0.30], friend: [0.65, 0.35, 0] };
  // Rarer (Kat, Dec 11 2026: "I'm worried the feature will get too annoying or repetitive"): the first walk with each person
  // always plays (rain and the gaps allowing); after that a 25% roll, never within 14 days of the last walk with anyone, and
  // never within 30 days of the last one with the same person. (Was: only the very first walk sure, then 50%, 4 days apart.)
  const CHANCE = 0.25, COOL = 14, COOL_WHO = 30;
  // Nights someone can be lost (seen.js MOURN): no walk in the week after one with its flag set.
  const MOURN = [['10/23', ['dead.shinjiro']], ['11/22', ['dead.aigis']], ['1/20', ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark']], ['2/18', ['dead.junpei']]];

  /* ── The lines. From demo 51 / the walk demo where noted; everything marked NEW was written for the build. Plain text in a
     door line = Solar speaks; (parentheses) = someone does something. ── */
  const P = {
    haechan: { n: 'Haechan', pr: HE, coat: 'hoodie',
      open: 'One umbrella. Try to keep up.',                                   // the walk demo
      talk: 'You’re walking like the rain owes you money.',                    // the walk demo
      close: 'Oh. Okay. Yeah, that works.',                                    // the walk demo
      catch: '(He flicks rain at her. She flinches, laughing.)',               // the walk demo
      gust: { B: 'Got it. Got you. Keep walking.', C: 'It’s a sail now. We’re sailing.' },   // the walk demo
      car: { his: 'You’re welcome. Don’t look at my sleeve.', both: 'We failed so hard. Same time tomorrow?', yours: 'You did not just do that.' }, // the walk demo
      home: { dry: 'Home. Dry. Mostly.',                                       // the walk demo
        his: 'Look at your dry hair. That was the point.',                     // demo 51, trimmed
        yours: 'You’re drenched. Inside. I’m finding you a towel.',            // demo 51, trimmed
        both: 'See? We should get rained on more.' },                          // demo 51, trimmed
      keep: 'Keep it. It’s warmer on you anyway.',                             // the walk demo
      night: '(He moves a wet strand of hair off her cheek.)',                 // the walk demo
      text: { dry: 'told you. waterproof',                                     // NEW
        his: 'my sleeve is fine. stop asking my sleeve how it is',             // NEW
        yours: 'did you dry off or are you still a puddle',                    // NEW
        both: 'same time tomorrow? i’m serious. bring nothing',                // NEW
        C: 'hoodie’s still drying on my chair. smells like rain and you' } },  // NEW
    jungwon: { n: 'Jungwon', pr: HE, coat: 'coat',
      open: 'I only have the one. It’s fine. It’s big enough.',                // demo 51
      talk: 'Your side’s covered. That’s the side that matters.',             // demo 51
      close: '(He goes quiet. The umbrella stops drifting.)',                  // demo 51
      catch: '(He tilts the rim. A cold line of water down her wrist. He doesn’t apologise.)', // NEW
      gust: { B: 'You can let me take it. I don’t mind.', C: 'Stay under. My coat can handle it.' }, // demo 51
      car: { his: 'It’s just a shoulder. It dries.', yours: 'That was supposed to be me.', both: 'I don’t think anyone’s ever been this wet on purpose.' }, // demo 51
      home: { dry: 'We timed that well.',                                      // demo 51
        his: 'Go in. I’ll dry.',                                               // NEW
        yours: 'I should have held it. Next time I hold it.',                  // demo 51
        both: 'We’re not telling anyone about this.' },                        // NEW
      keep: 'Keep the coat till tomorrow. It’s warmer on you.',                // NEW
      night: '(He fixes her collar, which didn’t need fixing, and goes.)',      // NEW
      text: { dry: 'home?',                                                    // NEW
        his: 'my shoulder is fine. stop thinking about my shoulder',           // NEW
        yours: 'did you dry off?',                                             // NEW (EQUINOX-ART-WIRING 49's example)
        both: 'i’m still wringing out my socks',                               // NEW
        C: 'my coat’s still drying on my chair' } },                           // NEW (EQUINOX-ART-WIRING 49's example)
    minji: { n: 'Minji', pr: SHE, coat: 'trench coat',
      open: 'One umbrella, two people. I’ve seen this movie.',                 // NEW
      talk: 'Hold still. The streetlight in that puddle is a whole shot.',     // NEW
      close: '(She stops filming. Just for a second.)',                        // NEW
      catch: '(She films the rain landing in Solar’s palm. Then her face.)',   // NEW
      gust: { B: 'Got it! Got it. Keep walking.', C: 'The coat’s a tent now. Get in.' }, // NEW
      car: { his: 'Took it. Cinema.', yours: 'You jumped in front of a car for me. Dramatic. I love it.', both: 'Okay. Disaster. I got all of it.' }, // NEW
      home: { dry: 'Not a drop. I’m a professional.',                          // NEW
        his: 'I’m fine. Wet’s a look.',                                        // NEW
        yours: 'You’re dripping on my shoes. Go get warm.',                    // NEW
        both: 'We look insane. I’m keeping the footage.' },                    // NEW
      keep: 'Keep the coat. Give it back tomorrow. Or don’t.',                 // NEW
      night: '(She tucks the wet hair behind Solar’s ear and grins like she won something.)', // NEW
      text: { dry: 'home dry. both of us. a miracle',                          // NEW
        his: 'my sleeve is a crime scene. worth it',                           // NEW
        yours: 'are you warm yet. answer me',                                  // NEW
        both: 'watched the clip four times. we look so stupid. i love it',     // NEW
        C: 'my coat’s still drying on the radiator. smells like rain and you' } }, // NEW
    jihoon: { n: 'Jihoon', pr: HE, coat: 'jacket',
      open: 'I’ve got one. Come here, you’re already getting wet.',            // NEW
      talk: 'Walk slower. I’m not in a hurry.',                                // NEW
      close: 'Better. Much better.',                                           // NEW
      catch: '(He laughs at her, then holds his own hand out too.)',           // NEW
      gust: { B: 'Two hands, Sol. I’ve got the top.', C: 'Hold your side. Don’t let go.' }, // NEW
      car: { his: 'I’m fine. Look at you. Dry.', yours: 'Hey. That was my job.', both: 'Well. We tried.' }, // NEW
      home: { dry: 'Delivered. Dry.',                                          // NEW
        his: 'Don’t look at me like that. It’s water.',                        // NEW
        yours: 'Go in before you freeze. I mean it.',                          // NEW
        both: 'Next time I’m hailing a taxi.' },                               // NEW
      keep: 'Keep the jacket. I know where you live.',                         // NEW
      night: '(He pushes the wet hair off her forehead and leaves his hand there a second too long.)', // NEW
      text: { dry: 'you get in okay?',                                         // NEW
        his: 'shoulder’s dry now. you can stop apologising',                   // NEW
        yours: 'tell me you took a hot shower',                                // NEW
        both: 'still hearing that car',                                        // NEW
        C: 'my jacket’s on the chair. smells like your shampoo now' } },       // NEW
    akihiko: { n: 'Akihiko', pr: HE, coat: 'jacket',                       // Dec 11 2026, all NEW
      open: 'Get under. I run in worse than this every morning.',
      talk: 'Match my pace. Left, right. You’re a natural.',
      close: '(He stops counting steps.)',
      catch: '(He shakes the rain off his fist like it’s a glove, and grins at her.)',
      gust: { B: 'Grip low, both hands. Like a bar.', C: 'Jacket. Over. Go.' },
      car: { his: 'Reflexes. Don’t worry about it.', yours: 'You stepped in front of me? That’s my move.', both: 'Okay. Cooldown lap. Through the puddles.' },
      home: { dry: 'Door to door, under a minute a block. Not bad.',
        his: 'Cold shower’s good for recovery anyway.',
        yours: 'Inside. Hot shower. I’m timing you.',
        both: 'That counts as training. I’m logging it.' },
      keep: 'Keep the jacket. I’ve got six of the same one.',
      night: '(He pushes the wet hair out of her eyes, careful, like she might bruise.)',
      text: { dry: 'home safe? good',
        his: 'shoulder’s dry. i ran it off',
        yours: 'did you warm up? eat something too. protein',
        both: 'same route tomorrow. no umbrella. kidding. mostly',
        C: 'jacket’s on my chair. it smells like your shampoo now. not complaining' } },
    shinjiro: { n: 'Shinjiro', pr: HE, coat: 'coat',                      // Dec 11 2026, all NEW
      open: '…Get under. Don’t make it a thing.',
      talk: 'You’re dragging your feet. Tired, or just slow?',
      close: '(He doesn’t say anything. He tilts the umbrella her way and leaves it there.)',
      catch: '(He watches her catch the rain like it’s the dumbest thing he’s ever seen. He doesn’t stop her.)',
      gust: { B: 'Hold it into the wind. Into it. There.', C: 'Coat. Stay close.' },
      car: { his: 'Tch. It’s a coat. It’s seen worse.', yours: 'Idiot. …Thanks.', both: 'Great. Now we both need a bath.' },
      home: { dry: 'There. Dry.',
        his: 'I’ll live. Go in.',
        yours: 'You’re soaked. There’s soup in the fridge. Heat it up.',
        both: 'Don’t track that through the lounge.' },
      keep: 'Keep it till morning. You’re shaking.',
      night: '(He tugs her collar straight and turns away before she can look at him.)',
      text: { dry: 'you get in',
        his: 'coat’s fine. stop asking',
        yours: 'eat something hot. not instant',
        both: 'hung everything by the stove. yours too',
        C: 'coat’s by the stove. smells like you now. whatever' } },
    hanni: { n: 'Hanni', pr: SHE, friend: true,
      open: 'One umbrella! We share. Rules are rules.',                        // NEW
      talk: 'Left foot, right foot. We’re on a schedule.',                     // NEW
      catch: '(Hanni catches rain in her cupped hands and throws it at Solar.)', // NEW
      gust: { B: 'Hold on! Hold on! Okay. We’re fine.', out: 'It’s inside out. It’s a bowl now.' }, // NEW
      car: { his: 'I’m drenched. Write it in the rota.', yours: 'You saved me! You’re soaked! Thank you! Sorry!', both: 'Okay. We are both soup.' }, // NEW
      home: { dry: 'Delivered, dry. Five minutes early.',                      // NEW
        his: 'Shower first. Then I’m reporting that car.',                     // NEW
        yours: 'Towel. Now. That’s an order.',                                 // NEW
        both: 'Hot chocolate. My treat. No arguing.' },                        // NEW
      night: '(Hanni hugs her, wet and all, and squeaks at the cold.)',         // NEW
      text: { dry: 'home safe ✓ marking it',                                   // NEW
        his: 'the car owes me a sock',                                         // NEW
        yours: 'did you dry off?? reply or i’m coming over',                   // NEW
        both: 'look at us. LOOK AT US' } },                                    // NEW
    hyein: { n: 'Hyein', pr: SHE, friend: true,
      open: 'I’ll hold it. I’m tall enough. Sort of.',                         // NEW
      talk: 'Rain sounds louder at night. Have you noticed?',                  // NEW
      catch: '(Hyein flicks rain off the rim at her and laughs too loud.)',     // NEW
      gust: { B: 'Don’t let go! Okay. Okay. You didn’t.', out: 'It flipped! Our umbrella flipped!' }, // NEW
      car: { his: 'I’m fine! I’m so wet. I’m fine.', yours: 'You didn’t have to do that!', both: 'We’re so wet. This is so funny.' }, // NEW
      home: { dry: 'We made it! Dry!',                                         // NEW
        his: 'Don’t worry. I dry fast.',                                       // NEW
        yours: 'Go change. Right now. Go.',                                    // NEW
        both: 'I’m sending Hanni a picture.' },                                // NEW
      night: '(Hyein hugs her goodnight and leaves a wet print on her coat.)',  // NEW
      text: { dry: 'home! dry! good team',                                     // NEW
        his: 'my hair is a disaster but it was fun',                           // NEW
        yours: 'are you warm? you were SO wet',                                // NEW
        both: 'hanni says we look like drowned cats' } },                      // NEW
    yunjin: { n: 'Yunjin', pr: SHE, friend: true,
      open: 'Under. Quick. I’m not wasting good hair on this.',                // NEW
      talk: 'You’ve gone quiet. Say something. Anything.',                     // NEW
      catch: '(Yunjin tips the rim so it pours down Solar’s sleeve. On purpose.)', // NEW
      gust: { B: 'Hold it like you mean it!', out: 'Great. It’s a satellite dish now.' }, // NEW
      car: { his: 'My boots. My poor boots.', yours: 'You’re insane. Thank you. Insane.', both: 'Okay. That’s a song. That’s a whole song.' }, // NEW
      home: { dry: 'See? Teamwork.',                                           // NEW
        his: 'I’ll live. My boots won’t.',                                     // NEW
        yours: 'Go dry off, wet cat.',                                         // NEW
        both: 'I’m writing that car into a song.' },                           // NEW
      night: '(Yunjin hugs her hard, drips and all.)',                         // NEW
      text: { dry: 'home. dry. we’re unstoppable',                             // NEW
        his: 'boots are on the radiator. may they rest',                       // NEW
        yours: 'did you dry off, wet cat',                                     // NEW
        both: 'wrote two lines about that car. you’re in them' } }             // NEW
  };
  // Solar's own line on the step (door cell 3), by result. NEW (his = the walk demo's).
  const SOLAR_STEP = { dry: 'Thanks for walking me back.', his: 'You’re soaked on one side.', yours: 'I’m fine. It’s just water.', both: 'We should have just run.' }; // NEW
  // Replies to the text that night (mood only). NEW
  const REPLY = { dry: ['home. thank you', 'you were right. annoyingly'], his: ['i owe you a dry shirt', 'it was a very brave sleeve'], yours: ['dry now. mostly', 'it was worth it'], both: ['same time tomorrow', 'never again. maybe again'], C: ['i’ll bring it back tomorrow', 'it kept me dry. thank you'] }; // NEW
  const BACK = { dry: '😌', his: '👍', yours: '…good', both: 'deal', C: 'no rush' }; // NEW

  /* ── Small helpers ── */
  const seeded = key => { const g = G(), S = g && g.S; const s = `${(S && S.runId) || ''}|${(S && S.day) || 0}|umb|${key}`; let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; const v = Math.sin(h) * 10000; return v - Math.floor(v); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function together(id) {
    const g = G(); if (!g || !ROM.includes(id)) return false;
    const p = g.progress(id) || {}, f = (g.S && g.S.flags) || {};
    if (p.route === 'romance' && !p.reversed) return true;
    return (KISS[id] || []).some(k => f[k]);
  }
  function st() {
    const S = G().S;
    if (!S.eqxUmbrella || S.eqxUmbrella.run !== S.runId) S.eqxUmbrella = { run: S.runId, last: -99, n: 0, by: {}, texts: (S.eqxUmbrella && S.eqxUmbrella.run === S.runId && S.eqxUmbrella.texts) || [] };
    const x = S.eqxUmbrella; x.by ||= {}; x.texts ||= []; return x;
  }
  function mourning() {
    const g = G(), f = g.S.flags || {}, d = g.S.day;
    return MOURN.some(([md, fl]) => { const d0 = g.dayOf(md); return fl.some(k => f[k]) && d >= d0 && d <= d0 + 6; });
  }
  const farOf = place => /river|naganaki|bank/i.test(place || '') ? 'riverside' : /mall|strip|paulownia|shop|arcade|port island/i.test(place || '') ? 'shops' : 'street';
  const indoorsHome = place => /^iwatodai dorm|^the well|tartarus|velvet room/i.test(String(place || '').trim());
  function pickHold(id, apart, first) {
    if (first) return 'A';
    const o = (!apart && ODDS[id]) || ODDS.friend, r = seeded(`hold-${id}`);
    return r < o[0] ? 'A' : r < o[0] + o[1] ? 'B' : 'C';
  }

  /* ── Would tonight's scene end in the walk? null, or { who, hold, apart, far }. ── */
  const mem = { next: /[?&]umbrella=next\b/.test(QS), open: false };
  function plan(id, place, force) {
    const g = G(); if (!g || !g.S || !P[id]) return null;
    const S = g.S;
    if (S.phase !== 'play' || S.epi || S.slot !== 'evening') return null;
    if (!g.isMet(id) || (g.deadLink && g.deadLink(id))) return null;
    if (indoorsHome(place)) return null;
    if (!UX() || !(UX().people || {})[id]) return null;
    const x = st(), apart = !together(id), first = !(x.by[id] && x.by[id].walks);
    if (!force) {
      if (!g.wx().wet) return null;
      if (mourning()) return null;
      if (S.day - x.last < COOL) return null;
      const mine = x.by[id];
      if (mine && mine.walks && mine.day != null && S.day - mine.day < COOL_WHO) return null;   // b.day: the day of their last walk
      if (!first && seeded(`go-${id}`) >= CHANCE) return null;
    }
    return { who: id, hold: pickHold(id, apart, first), apart, far: farOf(place), game: true };
  }

  /* ── The hook: FemcScene.play (like seen.js): the walk plays when the evening's scene ends, before its own onDone. ── */
  function shape(opts) {
    const g = G();
    if (!g || !opts || opts.replay || !P[opts.link] || !g.S) return opts;
    const l = g.LINKS[opts.link], label = String(opts.label || '');
    if (!l || !label.startsWith(l.short) || /· (Call|Late night)$/.test(label)) return opts;
    const force = mem.next, pl = plan(opts.link, opts.place, force);
    if (!pl) return opts;
    mem.next = false;
    const done = opts.onDone;
    return { ...opts, onDone: (...a) => {
      let went = false;
      const go = () => { if (went) return; went = true; return done ? done(...a) : undefined; };
      const res = a[0] || {};
      if (res.finished === false) return go();
      try { open({ ...pl, after: go }); } catch (e) { console.error('umbrella.js', e); go(); }
    } };
  }
  function install() {
    const SC = W.FemcScene, g = G();
    if (!SC || !g || SC.play.__umb) return !!(SC && SC.play.__umb);
    const orig = SC.play;
    const play = function (opts) { let o = opts; try { o = shape(opts); } catch (e) { console.error('umbrella.js', e); } return orig.call(this, o); };
    Object.keys(orig).forEach(k => { play[k] = orig[k]; });   // keep any marks the other wrappers left (__seen, …)
    play.__umb = true;
    SC.play = play;
    if (g.onChange) g.onChange(() => { try { sync(); } catch (e) {} });
    sync();
    return true;
  }

  /* ── The text that night: saved in S.eqxUmbrella.texts, mirrored into FEMC_GAME_TEXTS.texts (seen.js's way). ── */
  let synced = '';
  function sync() {
    const g = G(), T0 = W.FEMC_GAME_TEXTS;
    if (!g || !g.S || !T0 || !Array.isArray(T0.texts)) return;
    const mine = (g.S.eqxUmbrella && g.S.eqxUmbrella.run === g.S.runId && g.S.eqxUmbrella.texts) || [];
    const sig = `${g.S.runId}|${mine.length}|${mine.length ? mine[mine.length - 1].id : ''}`;
    if (sig === synced) return;
    synced = sig;
    const want = new Set(mine.map(t => t.id));
    for (let i = T0.texts.length - 1; i >= 0; i--) if (/^umb-/.test(T0.texts[i].id || '') && !want.has(T0.texts[i].id)) T0.texts.splice(i, 1);
    const have = new Set(T0.texts.map(t => t.id));
    mine.forEach(t => { if (!have.has(t.id)) T0.texts.push(t); });
  }
  // the demo's rule (a friend: anyone got wet; a romance: C, or they got wet); a romance not together yet sends no photo
  const photoRule = (who, hold, k, apart) => P[who].friend ? k !== 'dry' : !apart && (hold === 'C' || k === 'his' || k === 'both');
  function queueText(who, hold, k, apart) {
    const g = G(), x = st(), p = P[who], key = hold === 'C' && p.text.C ? 'C' : k;
    const msg = { from: who, t: p.text[key] };
    if (photoRule(who, hold, k, apart)) msg.img = `tp-equinox-umb-${who}`;
    const t = { id: `umb-${g.S.day}-${who}`, thread: who, date: g.mdOf(g.S.day), slot: 'late', msgs: [msg],
      reply: REPLY[key].map(r => ({ t: r, then: [{ from: who, t: BACK[key] }] })) };
    x.texts = x.texts.filter(o => o.id !== t.id && g.dayOf(o.date) >= g.S.day - 8);
    x.texts.push(t);
    sync();
  }

  /* ── The overlay ── */
  const css = document.createElement('style');
  css.id = 'eqx-umbrella-css';
  css.textContent = `
.equ { position: fixed; inset: 0; z-index: 2600; overflow: hidden; background: #050102; container-type: size; color: var(--bone); outline: none;
  --red: #d7102c; --red2: #ff5a5f; --crim: #8e0b1f; --blood: #4a0710; --bone: #f6efe9; --ash: #9a7f7c; --ink: #0a0304; --deep: #120405; --clot: #3a0710;
  --loud: "Barlow Condensed", "Avenir Next Condensed", "Arial Narrow", sans-serif; --body: "Barlow Semi Condensed", "Avenir Next", system-ui, sans-serif;
  --spring: cubic-bezier(.3, 1.4, .5, 1); font-family: var(--body); animation: equIn .45s ease both; }
@keyframes equIn { from { opacity: 0; } }
.equ.out { animation: equOut .5s ease forwards; pointer-events: none; }
@keyframes equOut { to { opacity: 0; } }
.equ canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.equ::after { content: ""; position: absolute; inset: 0; z-index: 19; pointer-events: none; background: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(10, 3, 4, .55)); }
.equ button { font: inherit; color: inherit; cursor: pointer; border: 0; }
.equ .hud { position: absolute; z-index: 20; left: 2.4cqw; right: 2.4cqw; top: 2.4cqh; display: flex; justify-content: space-between; align-items: flex-start; gap: 2cqw; pointer-events: none; }
.equ .tag { font: italic 800 2cqh/1 var(--loud); letter-spacing: .24em; text-transform: uppercase; color: var(--bone); text-shadow: 0 0 1cqh var(--ink); }
.equ .tag small { display: block; margin-top: .6cqh; font: 600 1.5cqh/1.2 var(--body); letter-spacing: .12em; color: var(--ash); }
.equ .road { position: absolute; z-index: 20; left: 30cqw; right: 30cqw; top: 3.4cqh; height: .5cqh; background: rgba(246, 239, 233, .2); pointer-events: none; }
.equ .road b { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: var(--red); }
.equ .road i { position: absolute; top: -1cqh; width: 2.4cqh; height: 2.4cqh; margin-left: -1.2cqh; border-radius: 50%; background: var(--bone); box-shadow: 0 0 1cqh var(--red); }
.equ .line { position: absolute; z-index: 22; left: 50%; bottom: 12cqh; width: min(70cqw, 900px); transform: translateX(-50%) translateY(2cqh); padding: 1.6cqh 2cqw; background: rgba(10, 3, 4, .9); border-left: .5cqw solid var(--red);
  font: 500 2.9cqh/1.35 var(--body); opacity: 0; transition: opacity .25s, transform .35s var(--spring); pointer-events: none; }
.equ .line.on { opacity: 1; transform: translateX(-50%); }
.equ .line b { display: block; margin-bottom: .6cqh; font: italic 900 2cqh/1 var(--loud); letter-spacing: .2em; text-transform: uppercase; color: var(--red2); }
.equ .ch { position: absolute; z-index: 23; right: 3cqw; top: 24cqh; display: flex; flex-direction: column; align-items: flex-end; gap: 1.2cqh; }
.equ .ch button { padding: 1.2cqh 2cqw 1cqh 1.6cqw; font: italic 800 3cqh/1 var(--loud); letter-spacing: .04em; background: rgba(18, 4, 6, .92); border: .2cqh solid var(--clot); color: var(--bone);
  clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%); opacity: 0; transform: translateX(4cqw); animation: equCh .35s var(--spring) forwards; }
.equ .ch button:nth-child(2) { animation-delay: .07s; } .equ .ch button:nth-child(3) { animation-delay: .14s; }
@keyframes equCh { to { opacity: 1; transform: none; } }
.equ .ch button:hover, .equ .ch button:focus-visible { background: var(--bone); color: var(--deep); }
.equ .hint { position: absolute; z-index: 25; left: 50%; top: 46%; transform: translate(-50%, -50%); padding: 1.6cqh 2.4cqw; border: .2cqh dashed var(--crim); background: rgba(10, 3, 4, .78); text-align: center;
  font: italic 900 3.4cqh/1 var(--loud); letter-spacing: .2em; text-transform: uppercase; pointer-events: none; }
.equ .hint small { display: block; margin-top: 1cqh; font: 600 1.8cqh/1.3 var(--body); letter-spacing: .1em; text-transform: none; color: var(--ash); }
.equ.playing .hint { display: none; }
.equ .bar { position: absolute; z-index: 24; left: 2.4cqw; right: 2.4cqw; bottom: 2.4cqh; display: flex; flex-wrap: wrap; align-items: center; gap: .8cqh; }
.equ .bar button { padding: 1cqh 1.6cqw .8cqh; font: italic 800 2.1cqh/1 var(--loud); letter-spacing: .06em; text-transform: uppercase; background: rgba(18, 4, 6, .88); border: .2cqh solid var(--clot); color: var(--bone);
  clip-path: polygon(5% 0, 100% 0, 95% 100%, 0 100%); touch-action: none; }
.equ .bar button:hover:not([disabled]), .equ .bar button:focus-visible { background: var(--bone); color: var(--deep); }
.equ .bar button[disabled] { opacity: .35; cursor: default; }
.equ .bar button.go { background: var(--crim); border-color: var(--red); }
.equ .bar button[hidden] { display: none; }
.equ .bar .sp { flex: 1; }
.equ .bar .keys { font: 600 1.5cqh/1.3 var(--body); letter-spacing: .1em; text-transform: uppercase; color: var(--ash); }
.equ .end { position: absolute; inset: 0; z-index: 30; display: grid; place-content: center; text-align: center; padding: 4cqh 6cqw; background: rgba(10, 3, 4, .84); opacity: 0; pointer-events: none; transition: opacity .6s; }
.equ .end.on { opacity: 1; pointer-events: auto; }
.equ .end .k { font: italic 800 2cqh/1 var(--loud); letter-spacing: .4em; text-transform: uppercase; color: var(--red2); }
.equ .end h3 { margin: 1.4cqh 0; font: italic 900 9cqh/.9 var(--loud); text-transform: uppercase; }
.equ .end p { margin: 0 auto 1.2cqh; max-width: 60cqw; font: 500 3cqh/1.4 var(--body); }
.equ .end p.say b { display: block; font: italic 900 2cqh/1 var(--loud); letter-spacing: .2em; text-transform: uppercase; color: var(--red2); margin-bottom: .5cqh; }
.equ .end .btns { display: flex; gap: 1.4cqw; justify-content: center; margin-top: 1.6cqh; }
.equ .end .btns button { padding: 1.2cqh 2.4cqw; font: italic 900 2.8cqh/1 var(--loud); letter-spacing: .14em; text-transform: uppercase; background: var(--red); color: var(--ink); clip-path: polygon(5% 0, 100% 0, 95% 100%, 0 100%); }
.equ .end .btns button.alt { background: rgba(18, 4, 6, .9); color: var(--bone); border: .2cqh solid var(--clot); }
.equ .end .pic { justify-self: center; display: grid; gap: .8cqh; margin: 0 0 1.4cqh; }
.equ .end .pic img { width: 26cqh; height: 26cqh; object-fit: cover; border: .3cqh solid var(--bone); box-shadow: 0 1cqh 3cqh rgba(0, 0, 0, .6); transform: rotate(-2deg); }
.equ .end .pic.cg img { width: min(64cqw, 72cqh); height: auto; aspect-ratio: 1672 / 941; transform: none; border-width: .2cqh; }
.equ .end .pic small { font: 600 1.8cqh/1.3 var(--body); letter-spacing: .08em; text-transform: uppercase; color: var(--ash); }
.equ .end .pic[hidden] { display: none; }
@container (max-aspect-ratio: 1/1) {
  .equ .road { left: 4cqw; right: 4cqw; top: 9cqh; } .equ .tag { font-size: 1.6cqh; }
  .equ .line { width: 92cqw; bottom: 16cqh; font-size: 2.2cqh; } .equ .ch { right: 3cqw; left: 3cqw; top: auto; bottom: 28cqh; } .equ .ch button { font-size: 2.3cqh; }
  .equ .bar .keys { display: none; } .equ .bar button { font-size: 1.8cqh; }
  .equ .end h3 { font-size: 6cqh; } .equ .end p { max-width: 86cqw; font-size: 2.3cqh; } .equ .end .pic.cg img { width: 86cqw; }
}`;
  (document.head || document.documentElement).appendChild(css);

  /* ── Pictures (the demo's: one Image per file; a darkened copy, the art is drawn in flat light) ── */
  const IM = {}, TI = {};
  const src = (name, v) => ART + name + '.webp?v=' + (v || 1);
  function img(name, v) { if (IM[name]) return IM[name]; const i = new Image(); i.decoding = 'async'; i.src = src(name, v); IM[name] = i; return i; }
  const ok = i => i && i.complete && i.naturalWidth > 0;
  function tint(name, v, rgba, blur) {
    const key = name + '|' + rgba + '|' + (blur || 0); if (TI[key]) return TI[key];
    const i = img(name, v); if (!ok(i)) return null;
    const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight;
    const g = c.getContext('2d');
    if (blur && 'filter' in g) g.filter = 'blur(' + blur + 'px)';
    g.drawImage(i, 0, 0); g.filter = 'none';
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = rgba; g.fillRect(0, 0, c.width, c.height);
    TI[key] = c; return c;
  }
  function preload(who) {
    const U = UX(); if (!U) return;
    const ppl = U.people[who] || {};
    Object.keys(ppl).forEach(k => { for (let i = 0; i < ppl[k].n; i++) img(who === 'solar' ? `solar-${k}-${i}` : `${who}-${k}-${i}`, ppl[k].v); });
    const sp = U.street.props; if (sp) for (let i = 0; i < sp.n; i++) img('street-prop-' + i, sp.v);
    ['canopy', 'splash'].forEach(n => { const e = U.fx[n]; if (e) for (let i = 0; i < e.n; i++) img(`fx-${n}-${i}`, e.v); });
    ['puddles', 'car', 'drips'].forEach(n => ['v1', 'v2'].forEach(v => { const e = U.fx[n] && U.fx[n][v]; if (e) for (let i = 0; i < e.n; i++) img(`fx-${n}-${v}-${i}`, e.v); }));
  }

  /* ── One walk. o = { who, hold, apart, far, game, after }. Everything below follows the demo. ── */
  function open(o) {
    const U = UX(); if (!U || mem.open) { if (o.after) o.after(); return; }
    mem.open = true;
    const who = o.who === 'solar' ? null : o.who, p = who ? P[who] : null, pr = p ? p.pr : HE;
    const friend = !p || !!p.friend, apart = !!o.apart || friend;      // apart: no closeness (friends, or not together yet)
    preload(who || 'solar');
    const el = document.createElement('div');
    el.className = 'equ'; el.tabIndex = -1; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Walking home in the rain. Arrow keys walk; Space walks on or stops.');
    el.innerHTML = `<canvas></canvas>
      <div class="hud"><span class="tag" data-who>.<small data-held></small></span><span class="tag" style="text-align:right" data-wet>Dry<small data-wet2></small></span></div>
      <div class="road"><b></b><i></i></div>
      <div class="line" aria-live="polite"><b></b><span></span></div>
      <div class="ch"></div>
      <div class="hint">It’s still raining<small>→ or ▶ Walk to start</small></div>
      <div class="bar">
        <button type="button" data-b="back" aria-label="Walk back">◀</button><button type="button" data-b="walk" aria-pressed="false">▶ Walk</button>
        <button type="button" data-b="closer">Step in closer</button><button type="button" data-b="talk">Talk</button><button type="button" data-b="face">Face ${pr.him}</button><button type="button" data-b="catch">Catch the rain</button>
        <button type="button" data-b="open">Open the umbrella</button><button type="button" data-b="phone">Check phone</button>
        <button type="button" data-b="next">Next</button><span class="sp"></span><span class="keys">← → walk · Space next</span><button type="button" data-b="skip">Skip</button></div>
      <div class="end"><span class="k">Iwatodai Dorm</span><h3>Home</h3><p data-ep></p><p class="say" data-es></p><div class="pic" hidden><img alt=""><small></small></div>
        <div class="btns"><button type="button" data-e="in">${o.game ? 'Go inside' : 'Close'}</button>${o.game ? '' : '<button type="button" class="alt" data-e="again">Walk it again</button>'}</div></div>`;
    document.body.appendChild(el);
    const $ = s => el.querySelector(s), cv = $('canvas'), cx = cv.getContext('2d');
    const btn = n => el.querySelector(`[data-b="${n}"]`);
    let VH = 540, GY = VH * 0.82, SH = VH * 0.38, VW = 960, scale = 1, dpr = 1, raf = 0, gone = false, lineT = null;
    const K = () => SH / U.fig;
    function fit() {
      dpr = Math.min(2, W.devicePixelRatio || 1);
      const w = el.clientWidth || W.innerWidth, h = el.clientHeight || W.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      scale = cv.height / VH; VW = cv.width / scale;
      SH = VH * (VW / VH < 1 ? 0.34 : 0.38);
    }
    const X = { start: VH * 0.55, gust: VH * 4.6, car: VH * 8.4, door: VH * 11.6, end: VH * 11.25 };
    const PROPS = [[1, VH * 0.55], [4, VH * 1.9], [2, VH * 3.0], [4, VH * 4.2], [3, VH * 5.6], [4, VH * 6.9], [5, VH * 7.7], [4, VH * 9.2], [2, VH * 10.2], [0, VH * 11.75]];
    const PUDDLES = [1.3, 2.4, 3.6, 5.0, 6.3, 7.3, 8.9, 9.8, 10.9].map(f => f * VH);
    const pickV = () => Math.random() < 0.5 ? 'v1' : 'v2';   // Kat's ruling (Nov 29): both fx versions, one at random each time
    let S;
    function fresh() {
      S = { mode: who ? 'pair' : 'alone', hold: who ? o.hold || 'A' : 'A', far: U.street.far[o.far] ? o.far : 'street',
        x: X.start, dir: 1, moving: false, auto: false, keys: {}, t: 0, ft: 0, fr: 0, close: false, closed: 0, act: null, beat: null,
        gusted: false, carred: false, door: -1, doors: [], hWet: 0, sWet: 0, umb: false, ran: 0, wind: 0.18, car: null, splash: null,
        steps: [], started: false, ended: false, out: false, cam: 0 };
      S.pv = PUDDLES.map(pickV); S.dv = [pickV(), pickV()];
      hideLine(); $('.ch').innerHTML = ''; $('.end').classList.remove('on'); el.classList.remove('playing');
      paint();
    }
    /* Lines */
    function say(name, t, ms) {
      const L = $('.line'); L.querySelector('b').textContent = name || ''; L.querySelector('b').style.display = name ? '' : 'none';
      L.querySelector('span').textContent = t; L.classList.add('on'); clearTimeout(lineT);
      if (ms) lineT = setTimeout(hideLine, RM() ? Math.min(ms, 1600) : ms);
    }
    const hideLine = () => $('.line').classList.remove('on');
    const sayP = (t, ms) => { if (!t || !p) return; if (/^\(/.test(t)) say('', t, ms); else say(p.n, t, ms); };
    const sub = t => t.replace(/\bHe\b/g, pr.He).replace(/\bhim\b/g, pr.him).replace(/\bhis\b/g, pr.his).replace(/\bhe\b/g, pr.he);
    function choices(list) {
      const ch = $('.ch'); ch.innerHTML = '';
      list.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c[0]; b.addEventListener('click', e => { e.stopPropagation(); ch.innerHTML = ''; c[1](); el.focus({ preventScroll: true }); }); ch.appendChild(b); });
      const f = ch.querySelector('button'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 50);
    }
    /* Which sheet and cell is showing */
    function walkKind() {
      if (S.mode === 'alone') return S.umb ? ['solar', 'solar-walk'] : ['solar', 'solar-run'];
      if (S.hold === 'B') return [who, 'walk-b'];
      if (S.hold === 'C') return [who, 'walk-c'];
      return [who, S.close ? 'walk-close' : 'walk-a'];
    }
    function sheet(w, kind) { const pp = U.people[w], k = kind.replace(/^solar-/, ''); return pp && (pp[k] || (w !== 'solar' && (pp['walk-a'] || pp['walk-close']))); }
    function current() {
      if (S.act) return [S.act.who, S.act.kind, S.act.cells[Math.min(S.act.i, S.act.cells.length - 1)]];
      const wk = walkKind();
      if (S.moving) return [wk[0], wk[1], S.fr % 6];
      const idle = Math.floor(S.t / 1.3) % 2;
      if (S.mode === 'alone') {
        if (S.umb) return ['solar', 'solar-walk', 2];
        if (S.sWet > 0.5) return ['solar', 'solar-wait', 4 + idle];
        return ['solar', 'solar-wait', idle];
      }
      if (S.hold === 'B') return [who, 'walk-b', 2];
      if (S.hold === 'C') return [who, 'walk-c', 2];
      return [who, 'stand', S.close ? 3 : idle];
    }
    function play(w, kind, cells, fps, then, hold) { S.act = { who: w, kind, cells, i: 0, dt: 1 / (RM() ? Math.min(fps, 2) : fps), acc: 0, then, hold: !!hold }; }
    /* Drawing */
    function tiled(c, w, h, par, y) { if (!c) return; let off = -((S.cam * par) % w); if (off > 0) off -= w; for (let x = off; x < VW; x += w) cx.drawImage(c, x, y, w + 0.5, h); }
    function sprite(w, kind, i) {
      const e = sheet(w, kind); if (!e) return null;
      const name = (w === 'solar' ? 'solar-' + kind.replace(/^solar-/, '') : w + '-' + kind) + '-' + i;
      const c = tint(name, e.v, 'rgba(32,8,10,.26)'), k = K(), x = S.x - S.cam, m = S.dir < 0;
      if (c) { cx.save(); cx.translate(x, GY - e.gy * k); if (m) cx.scale(-1, 1); cx.drawImage(c, -e.ax * k, 0, e.w * k, e.h * k); cx.restore(); }
      const r = e.roof && e.roof[i]; if (!r) return null;
      let x0 = (r[0] - e.ax) * k, x1 = (r[2] - e.ax) * k;
      if (m) { const t = x0; x0 = -x1; x1 = -t; }
      return { x0: x + x0, x1: x + x1, top: GY + (r[1] - e.gy) * k, kind, cell: i };
    }
    function fxDraw(name, e, i, x, yb, s, mirror, alpha) {
      if (!e) return; const b = e.box[i]; if (!b) return;
      const c = img(name + '-' + i, e.v); if (!ok(c)) return;
      cx.save(); cx.globalAlpha = alpha == null ? 1 : alpha; cx.translate(x, yb); if (mirror) cx.scale(-1, 1);
      cx.drawImage(c, -((b[0] + b[2]) / 2) * s, -b[3] * s, e.w * s, e.h * s); cx.restore();
    }
    const fxV = v => v || 'v1';
    function fxE(name, v) { const e = U.fx[name]; return e && (e.v1 || e.v2) ? (e[fxV(v)] || e.v1) : e; }
    function fxName(name, v) { const e = U.fx[name]; return 'fx-' + name + (e && (e.v1 || e.v2) ? '-' + (e[fxV(v)] ? fxV(v) : 'v1') : ''); }
    /* Rain, in code (grey: the evening) */
    let drops = [], ticks = [];
    function seedRain() { drops = []; const n = Math.round(VW * 0.32); for (let i = 0; i < n; i++) drops.push({ x: Math.random() * (VW + 200) - 100, y: Math.random() * VH, z: Math.random(), l: 10 + Math.random() * 18 }); }
    function rain(dt, front, roof) {
      const hard = S.mode === 'alone' && !S.umb ? 1 : 0.85;
      cx.lineWidth = front ? 1.4 : 0.9; cx.lineCap = 'round';
      for (const d of drops) {
        if ((d.z > 0.55) !== front) continue;
        if (!RM()) { const sp = (520 + d.z * 520) * dt; d.y += sp; d.x += S.wind * sp * 0.6; }
        const ground = GY + (d.z - 0.5) * VH * 0.3;
        if (d.y > ground) { if (front && !RM() && ticks.length < 80) ticks.push({ x: d.x, y: ground, t: 0 }); d.y = -Math.random() * 60; d.x = Math.random() * (VW + 200) - 100; }
        if (d.x > VW + 120) d.x -= VW + 220; else if (d.x < -120) d.x += VW + 220;
        if (front && roof && d.x > roof.x0 && d.x < roof.x1 && d.y > roof.top - 4 && d.y < GY) continue;
        const a = (front ? 0.32 : 0.16) * hard * (0.6 + d.z * 0.6);
        cx.strokeStyle = 'rgba(214,204,198,' + a.toFixed(3) + ')';
        cx.beginPath(); cx.moveTo(d.x, d.y); cx.lineTo(d.x - S.wind * d.l * 0.6, d.y - d.l * (front ? 1.2 : 0.8)); cx.stroke();
      }
      if (front) {
        cx.strokeStyle = 'rgba(246,239,233,.28)'; cx.lineWidth = 1;
        ticks = ticks.filter(t => { t.t += dt; return t.t < 0.18; });
        ticks.forEach(t => { const w = 3 + t.t * 30; cx.beginPath(); cx.moveTo(t.x - w, t.y); cx.lineTo(t.x - w * .4, t.y - 3); cx.moveTo(t.x + w, t.y); cx.lineTo(t.x + w * .4, t.y - 3); cx.stroke(); });
      }
    }
    /* One frame */
    let last = 0;
    function frame(now) { if (gone) return; const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; update(dt); draw(dt); raf = requestAnimationFrame(frame); }
    function update(dt) {
      S.t += dt;
      let want = S.beat ? 0 : (S.keys.r || S.auto ? 1 : S.keys.l ? -1 : 0);
      if (S.act && !S.act.hold && want) want = 0;
      if (S.act && S.act.hold && want) S.act = null;
      if (want && !S.started) { S.started = true; el.classList.add('playing'); hideLine(); }
      S.moving = !!want && !S.ended;
      if (S.moving) {
        S.dir = want;
        const run = S.mode === 'alone' && !S.umb, jog = S.mode === 'pair' && S.hold === 'C';
        const sp = VH * (run ? 0.42 : jog ? 0.32 : S.close ? 0.22 : 0.26), fps = run ? 11 : jog ? 9 : S.close ? 6.5 : 7.5;
        S.x = Math.max(X.start - VH * 0.2, Math.min(X.end, S.x + want * sp * dt));
        S.ft += dt; if (S.ft > 1 / fps) { S.ft = 0; S.fr++; if (S.fr % 3 === 0) step(); }
        if (run) { S.ran += sp * dt; if (S.ran > VH * 2.4) S.sWet = Math.min(1, S.sWet + dt * 0.25); }
        // the slow soak (the demo's rates and caps); only ever up, so the car's drenching isn't undone by walking on
        const soak = (k, cap, r) => { if (S[k] < cap) S[k] = Math.min(cap, S[k] + dt * r); };
        if (S.mode === 'pair' && S.hold === 'C') { soak('hWet', .6, .02); soak('sWet', .5, .02); }
        if (S.mode === 'pair' && S.hold === 'A' && !S.close) soak('hWet', .5, .03);
        if (S.out) { soak('hWet', .7, .03); soak('sWet', .7, .03); }
      }
      if (!S.gusted && S.x > X.gust && S.dir > 0) gust();
      if (!S.carred && S.x > X.car && S.dir > 0) carBeat();
      if (S.beat !== 'door' && !S.ended && S.x >= X.end - 1 && S.dir > 0) door();
      if (S.act) {
        S.act.acc += dt;
        if (S.act.acc >= S.act.dt) { S.act.acc = 0; S.act.i++; }
        if (S.act.i >= S.act.cells.length) {
          const th = S.act.then;
          if (S.act.hold) S.act.i = S.act.cells.length - 1; else S.act = null;
          if (th) { if (S.act) S.act.then = null; th(); }
        }
      }
      S.wind += (0.18 - S.wind) * Math.min(1, dt * 1.2);
      const lead = VW < VH ? 0.5 : 0.38;
      S.cam = Math.max(0, S.x - VW * lead);
      if (S.car) {
        S.car.t += dt;
        if (S.car.stage === 'glare') { if (S.car.t > (RM() ? 0.2 : 1.0)) { S.car.stage = 'wait'; S.car.onGlare(); } }
        else if (S.car.stage === 'drive') {
          S.car.x += VH * 3.2 * dt * (RM() ? 4 : 1);
          if (!S.car.hit && S.car.x > S.x - VH * 0.1) { S.car.hit = true; S.car.onHit(); S.splash = { t: 0, x: S.x - VH * 0.05 }; }
          if (S.car && S.car.x > S.cam + VW + VH) S.car = null;
        }
      }
      if (S.splash) { S.splash.t += dt; if (S.splash.t > 0.7) S.splash = null; }
      S.steps = S.steps.filter(q => { q.t += dt; return q.t < 0.36; });
      const f = (Math.max(0, Math.min(1, (S.x - X.start) / (X.end - X.start))) * 100).toFixed(1) + '%';
      $('.road b').style.width = f; $('.road i').style.left = f;
    }
    function step() { if (RM()) return; const e = fxE('puddles'); if (!e) return; S.steps.push({ t: 0, x: S.x + (Math.random() - 0.5) * SH * 0.3 + S.dir * SH * 0.12, v: pickV() }); }
    function draw(dt) {
      cx.setTransform(scale, 0, 0, scale, 0, 0);
      cx.fillStyle = '#050102'; cx.fillRect(0, 0, VW, VH);
      const far = U.street.far[S.far] || U.street.far.street;
      if (far) { const fh = VH, fw = far.w * fh / far.h; tiled(tint(S.far + '-far', far.v, 'rgba(12,3,4,.3)'), fw, fh, 0.25, 0); }
      rain(dt, false);
      const fl = U.street.floor;
      if (fl) { const flh = VH * 0.26, flw = fl.w * flh / fl.h; tiled(tint('street-floor', fl.v, 'rgba(12,3,4,.22)'), flw, flh, 1, GY); }
      const k = K();
      if (fxE('puddles')) PUDDLES.forEach((px, j) => {
        const x = px - S.cam; if (x < -200 || x > VW + 200) return;
        const v = S.pv[j], e = fxE('puddles', v), c = 3 + (RM() ? 0 : Math.floor(S.t * 5 + j) % 3);
        fxDraw(fxName('puddles', v), e, c, x, GY + VH * 0.07, e.sc * k * 1.4, false, 0.85);
      });
      const sp = U.street.props;
      if (sp) PROPS.forEach(q => {
        const x = q[1] - S.cam, s = sp.sc * k, w = sp.w * s; if (x < -w || x > VW + w) return;
        const c = tint('street-prop-' + q[0], sp.v, 'rgba(12,3,4,.2)'); if (!c) return;
        const sink = sp.sink[q[0]] * sp.wh[q[0]][1] * s;
        cx.drawImage(c, x - w / 2, GY + sink - sp.h * s, w, sp.h * s);
      });
      S.steps.forEach(q => { const e = fxE('puddles', q.v); if (e) fxDraw(fxName('puddles', q.v), e, Math.min(2, Math.floor(q.t / 0.12)), q.x - S.cam, GY + VH * 0.01, e.sc * k, false, 0.9); });
      const cur = current(), roof = sprite(cur[0], cur[1], cur[2]);
      const ce = U.fx.canopy;
      if (roof && ce && !S.out && (/walk-a|walk-close|walk-b|solar-walk/.test(cur[1]) || (cur[1] === 'stand' && cur[2] !== 2 && cur[2] !== 5))) {
        const b = ce.box[0], cw = roof.x1 - roof.x0, s2 = cw / (b[2] - b[0]), fi = RM() ? 0 : Math.floor(S.t * 8) % 6;
        const c2 = img('fx-canopy-' + fi, ce.v);
        if (ok(c2)) { cx.globalAlpha = 0.75; cx.drawImage(c2, roof.x0 - b[0] * s2, roof.top + cw * 0.2 - b[1] * s2, ce.w * s2, ce.h * s2); cx.globalAlpha = 1; }
      }
      if (fxE('drips')) {
        const ppl = S.mode === 'alone' ? [[0, S.sWet]] : [[-0.13, S.hWet], [0.12, S.sWet]];
        ppl.forEach((q, j) => {
          if (q[1] < 0.5) return;
          const dv = S.dv[j], de = fxE('drips', dv), dn = fxName('drips', dv);
          const x = S.x - S.cam + q[0] * SH * S.dir, f3 = RM() ? 0 : Math.floor(S.t * 2.5 + j) % 3, yy = [0.62, 0.42, 0.25][f3];
          fxDraw(dn, de, f3, x + (f3 === 1 ? 0.06 : 0) * SH, GY - SH * yy, de.sc * k, false, 0.9);
          if (!S.moving) fxDraw(dn, de, 4, x, GY + 4, de.sc * k * 1.4, false, 0.8);
        });
      }
      const cvv = S.car ? S.car.v : null, ca = fxE('car', cvv), can = fxName('car', cvv);
      if (S.car && ca) {
        if (S.car.stage === 'glare' || S.car.stage === 'wait') {
          const g = S.car.stage === 'wait' ? 4 : 3 + Math.min(2, Math.floor(S.car.t / 0.34));
          fxDraw(can, ca, g === 5 ? 4 : g, VH * 0.25, GY + VH * 0.02, ca.sc * k * 1.6, true, S.car.stage === 'wait' ? 0.6 + 0.2 * Math.sin(S.t * 9) : 1);
        } else if (S.car.stage === 'drive') fxDraw(can, ca, RM() ? 0 : Math.floor(S.car.t * 14) % 3, S.car.x - S.cam, GY + VH * 0.21, ca.sc * k, true, 1);
      }
      if (S.splash && U.fx.splash) { const se = U.fx.splash; let si = Math.min(5, Math.floor(S.splash.t / 0.11)); if (RM()) si = 2; fxDraw('fx-splash', se, si, S.splash.x - S.cam, GY + VH * 0.08, se.sc * k, false, 1); }
      rain(dt, true, S.out ? null : roof);
      const ne = U.street.near;
      if (ne) { const nh = VH * 0.92, nw = ne.w * nh / ne.h; tiled(tint('street-near', ne.v, 'rgba(8,2,3,.5)', 2), nw, nh, 1.3, VH - nh + VH * 0.04); }
      cx.setTransform(1, 0, 0, 1, 0, 0);
    }
    /* Beats */
    function gust() {
      S.gusted = true; S.wind = 1.6;
      if (S.mode === 'alone') { if (S.umb) say('', '(The wind shoves the umbrella back; she hangs on.)', 2200); return; }
      if (S.hold === 'C') { play(who, 'gust', [5, 5, 5, 5], 2.2, () => sayP(p.gust.C, 2400)); return; }
      if (S.hold === 'B') { play(who, 'gust', [3, 3, 4, 4], 2.4, () => sayP(p.gust.B, 2400)); return; }
      // a friend's umbrella sometimes turns inside out (gust cell 5 on the friends' sheets)
      if (friend && p.gust.out && Math.random() < 0.3) { play(who, 'gust', [0, 1, 5, 5], 2.4, () => { S.out = true; sayP(p.gust.out, 2400); }); return; }
      play(who, 'gust', [0, 0, 1, 1, 2, 2], 3, () => { S.hWet = Math.max(S.hWet, .3); });
    }
    function carBeat() {
      S.carred = true; S.beat = 'car'; S.auto = false; paint();
      S.car = { stage: 'glare', t: 0, x: S.cam - VH * 1.2, hit: false, onGlare: null, onHit: null, v: pickV() };
      if (S.mode === 'pair') play(who, 'splash', [0], 1, null, true);
      const drive = after => { S.car.stage = 'drive'; S.car.t = 0; S.car.x = S.cam - VH * 1.2; S.car.onHit = after; };
      const end = () => { S.beat = null; S.act = null; paint(); };
      S.car.onGlare = () => {
        if (S.mode === 'alone') { drive(() => { if (!S.umb) S.sWet = 1; else S.sWet = Math.max(S.sWet, .6); play('solar', 'solar-wait', [4, 5, 5], 1.2, end); }); return; }
        say('', 'Headlights, behind you, and the puddle by the kerb.');
        // romance sheets: 1-2 they take the wave, 3 both caught, 4 Solar took it, 5 after; friends: 1 jumps the wrong way, 2 drenched, 3-5 laughing it off
        const C = friend ? { his0: [1], his: [2, 2, 3, 3], both: [2, 2, 4, 4], yours0: null, yours: [3, 3, 5, 5] } : { his0: [1], his: [2, 2, 5, 5], both: [3, 3, 5, 5], yours0: [4], yours: [4, 4, 5, 5] };
        const go = (k, wet) => () => { hideLine(); if (C[k + '0']) play(who, 'splash', C[k + '0'], 1, null, true);
          drive(() => { wet(); play(who, 'splash', C[k], 1, () => { sayP(p.car[k], 2600); end(); }); }); };
        choices([
          [sub('(Let him take the street side.)'), go('his', () => { S.hWet = 1; })],
          ['(Freeze.)', go('both', () => { S.hWet = 1; S.sWet = 1; })],
          [sub('(Step out in front of him.)'), go('yours', () => { S.sWet = 1; })]
        ]);
      };
    }
    const result = () => { const h = S.hWet > .5, s = S.sWet > .5; return h && s ? 'both' : h ? 'his' : s ? 'yours' : 'dry'; };
    function doorLines() {
      // cells 0-3 every version; 4 only after C (the jacket goes round her); 5 the goodnight (romance, together) / a hug (friends)
      const k = result(), H = S.hold, L = [];
      L.push([0, p.n, p.home[k]]);
      L.push([1, '', S.out ? sub('(He fights the umbrella back the right way out.)') : H === 'C' ? sub(`(He wrings out the ${p.coat}’s sleeve over the step.)`) : H === 'B' ? '(Solar shakes the umbrella out over the step.)' : sub('(He shakes the umbrella out over the step.)')]); // NEW but A = the walk demo
      L.push([2, '', S.out ? '(It stays a little crooked.)' : H === 'C' ? '(Water runs off the step in a sheet.)' : H === 'B' ? '(She hands it back, strap done.)' : sub('(He snaps the strap round it.)')]); // NEW but A = the walk demo
      L.push([3, 'Solar', SOLAR_STEP[k]]);
      if (H === 'C' && p.keep) L.push([4, p.n, p.keep]);
      if (friend || !apart) L.push([5, /^\(/.test(p.night) ? '' : p.n, p.night]);
      return L;
    }
    function door() {
      S.beat = 'door'; S.auto = false; S.moving = false; S.door = -1; paint();
      if (S.mode === 'alone') { play('solar', 'solar-wait', S.sWet > .5 ? [4, 5] : [0, 1], 1, finish, false); return; }
      S.doors = doorLines(); nextDoor();
    }
    function nextDoor() {
      if (S.beat !== 'door' || S.mode !== 'pair' || S.ended) return;
      S.door++;
      if (S.door >= S.doors.length) { finish(); return; }
      const d = S.doors[S.door];
      play(who, 'door', [d[0]], 1, null, true);
      say(d[1], d[2]);
      paint();
    }
    let k0 = 'dry';
    function finish() {
      if (S.ended) return;
      S.ended = true; S.beat = 'end'; hideLine(); $('.ch').innerHTML = '';
      const k = k0 = result(), h = k === 'his' || k === 'both', s = k === 'yours' || k === 'both';
      let t;
      if (S.mode === 'alone') t = s ? 'Solar got home soaked through.' : 'Solar got home dry, under her own umbrella.';
      else t = h && s ? 'Both of you got soaked.' : h ? p.n + ' took the rain. Solar stayed dry.' : s ? 'Solar took the rain. ' + p.n + ' stayed dry.' : 'Nobody got wet.';
      $('[data-ep]').textContent = t;
      const es = $('[data-es]');
      if (p) es.innerHTML = `<b>${esc(p.n)}</b>${esc(p.home[k])}`; else es.textContent = '';
      // the picture: this version's CG the first time (once it's cut), else the phone photo with the text that night
      const pic = $('.pic'), pim = pic.querySelector('img'), cap = pic.querySelector('small');
      pic.hidden = true; pic.classList.remove('cg');
      const photo = () => {
        if (!p || !photoRule(who, S.hold, k, apart) || !(W.FEMC_TEXT_PHOTOS || []).includes(`tp-equinox-umb-${who}`)) return;
        pim.onload = pim.onerror = null; pim.src = `assets/femc/game/art/texts/equinox/umb-${who}.webp?v=${W.FEMC_TEXT_PHOTOS_V || 1}`;
        cap.textContent = 'That night, from ' + p.n + (p.friend ? '' : ': “still drying”');
        pic.classList.remove('cg'); pic.hidden = false;
      };
      const cgName = !p ? null : p.friend ? 'eqx-umb-friends' : apart ? null : `eqx-umb-${who}${S.hold === 'B' ? '-b' : S.hold === 'C' ? '-jacket' : ''}`;
      const vk = p && p.friend ? 'F' : S.hold, by = o.game && who ? (st().by[who] || {}) : {};
      if (cgName && !(by.cg && by.cg[vk])) {
        const im = new Image();
        im.onload = () => { if (gone) return; pim.onload = pim.onerror = null; pim.src = im.src; cap.textContent = ''; pic.classList.add('cg'); pic.hidden = false; if (o.game) { const b = st().by[who] ||= {}; (b.cg ||= {})[vk] = true; G().saveQuiet ? G().saveQuiet() : G().save(); } };
        im.onerror = photo;
        im.src = CGS + cgName + '.webp';
      } else photo();
      if (o.game) record(k);
      setTimeout(() => { if (gone) return; $('.end').classList.add('on'); ($('[data-e="in"]')).focus({ preventScroll: true }); }, RM() ? 0 : 900);
    }
    function record(k) {
      if (!who) return;
      const g = G(), x = st(), b = x.by[who] ||= {}, f = g.S.flags ||= {};
      b.walks = (b.walks || 0) + 1; b.close = (b.close || 0) + (S.closed ? 1 : 0); b.v = S.hold; b.last = k; b.day = g.S.day;
      x.last = g.S.day; x.n = (x.n || 0) + 1;
      f[`umb.${who}.last`] = k; f[`umb.${who}.v`] = S.hold; f[`umb.${who}.walks`] = b.walks;
      if (!friend) f[`umb.${who}.close`] = b.close;
      queueText(who, S.hold, k, apart);
      g.save();
    }
    /* Controls */
    function act(name) {
      if (S.beat || S.ended) return;
      if (!S.started) { S.started = true; el.classList.add('playing'); }
      S.auto = false; S.keys = {};
      const pair = S.mode === 'pair', A = pair && S.hold === 'A' && !S.out;
      if (name === 'closer' && A && !apart && !S.close) play(who, 'stand', [3, 3], 1.5, () => { S.close = true; S.closed = 1; sayP(p.close, 2400); paint(); });
      if (name === 'talk' && pair) { if (A) play(who, 'stand', [2, 2, 2], 1, null); sayP(p.talk, 2600); }
      if (name === 'face' && A) play(who, 'stand', [4], 1, null, true);
      if (name === 'catch') {
        if (A) { play(who, 'stand', [5, 5, 5], 1, null); sayP(p.catch, 2400); }
        else if (!pair && !S.umb) play('solar', 'solar-wait', [2, 2, 2], 1, null);
      }
      if (name === 'phone' && !pair && !S.umb) play('solar', 'solar-wait', [3, 3, 3], 1, null);
      if (name === 'open' && !pair && !S.umb) play('solar', 'solar-open', [0, 1, 2, 3, 4, 5, 5], 3.2, () => { S.umb = true; paint(); });
      paint();
    }
    function paint() {
      const pair = S.mode === 'pair', still = !S.beat && !S.ended, A = pair && S.hold === 'A' && !S.out;
      const dis = { closer: !(still && A && !apart && !S.close), talk: !(still && pair), face: !(still && A), catch: !(still && (A || (!pair && !S.umb))),
        open: !(still && !pair && !S.umb), phone: !(still && !pair && !S.umb), next: S.beat !== 'door' || !pair, walk: !still, back: !still, skip: S.ended };
      Object.keys(dis).forEach(id => { btn(id).disabled = dis[id]; });
      btn('walk').setAttribute('aria-pressed', S.auto ? 'true' : 'false'); btn('walk').classList.toggle('go', !!S.auto);
      btn('closer').hidden = !pair || apart; btn('talk').hidden = btn('face').hidden = !pair; btn('next').hidden = !pair;
      btn('open').hidden = btn('phone').hidden = pair;
      const tag = $('[data-who]'); tag.firstChild.nodeValue = pair ? 'With ' + p.n : 'Solar alone';
      $('[data-held]').textContent = pair ? ({ A: 'A · ' + pr.He + ' holds it', B: 'B · You hold it', C: 'C · ' + pr.His + ' ' + (p.coat || 'jacket') })[S.hold] + (S.close ? ' · close' : '') : (S.umb ? 'Her umbrella' : 'No umbrella');
      const h = S.hWet > .5, s = S.sWet > .5;
      $('[data-wet]').firstChild.nodeValue = (h || s) ? 'Wet' : 'Dry';
      $('[data-wet2]').textContent = pair ? (h && s ? 'Both of you' : h ? p.n : s ? 'Solar' : 'Both of you') : 'Solar';
    }
    function hold(id, dir) {
      const b = btn(id);
      b.addEventListener('pointerdown', e => { if (b.disabled) return; e.preventDefault(); S.auto = false; S.keys[dir] = true; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => { S.keys[dir] = false; }));
    }
    hold('back', 'l');
    btn('walk').addEventListener('click', () => { if (S.beat || S.ended) return; S.auto = !S.auto; S.act = S.act && S.act.hold ? null : S.act; paint(); });
    ['closer', 'talk', 'face', 'catch', 'open', 'phone'].forEach(n => btn(n).addEventListener('click', () => act(n)));
    btn('next').addEventListener('click', nextDoor);
    btn('skip').addEventListener('click', () => finish());
    $('[data-e="in"]').addEventListener('click', close);
    const again = $('[data-e="again"]'); if (again) again.addEventListener('click', () => { fresh(); el.focus({ preventScroll: true }); });
    // Keys: captured on the window while the walk is up, so the game underneath never sees them.
    function keys(e) {
      if (gone) return;
      const k = e.key;
      if (S.ended) {
        if (k === 'Enter' || k === ' ' || k === 'Escape') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && k !== 'Escape' && el.contains(document.activeElement)) { e.stopPropagation(); return; } e.preventDefault(); e.stopPropagation(); close(); }
        else e.stopPropagation();
        return;
      }
      e.stopPropagation();
      if (k === 'ArrowRight' || k === 'd') { S.keys.r = true; S.auto = false; e.preventDefault(); }
      else if (k === 'ArrowLeft' || k === 'a') { S.keys.l = true; S.auto = false; e.preventDefault(); }
      else if (k === ' ' || k === 'Enter') {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON' && el.contains(document.activeElement)) return;
        e.preventDefault(); if (S.beat === 'door') nextDoor(); else if (!S.beat) { S.auto = !S.auto; if (!S.started) { S.started = true; el.classList.add('playing'); hideLine(); } paint(); }
      }
      else if (k === 'c' || k === 'C') act('closer');
      else if (k === 'Escape') { e.preventDefault(); finish(); }
    }
    function keyup(e) { if (gone) return; if (e.key === 'ArrowRight' || e.key === 'd') S.keys.r = false; if (e.key === 'ArrowLeft' || e.key === 'a') S.keys.l = false; e.stopPropagation(); }
    const blur = () => { if (S) S.keys = {}; };
    // a tap on the street (not a button) walks on / says the next door line
    el.addEventListener('click', e => { if (e.target.closest('button') || S.ended) return; if (S.beat === 'door') nextDoor(); else if (!S.beat) { S.auto = !S.auto; if (!S.started) { S.started = true; el.classList.add('playing'); hideLine(); } paint(); } });
    W.addEventListener('keydown', keys, true); W.addEventListener('keyup', keyup, true); W.addEventListener('blur', blur); W.addEventListener('resize', fit);
    function close() {
      if (gone) return;
      gone = true; mem.open = false; cancelAnimationFrame(raf); clearTimeout(lineT);
      W.removeEventListener('keydown', keys, true); W.removeEventListener('keyup', keyup, true); W.removeEventListener('blur', blur); W.removeEventListener('resize', fit);
      el.classList.add('out');
      setTimeout(() => el.remove(), RM() ? 0 : 500);
      api.lastResult = { who: o.who, hold: S.hold, result: k0, close: !!S.closed };
      if (o.after) o.after();
    }
    fit(); fresh(); seedRain();
    if (p) sayP(p.open, 3200);
    el.focus({ preventScroll: true });
    raf = requestAnimationFrame(t => { last = t; raf = requestAnimationFrame(frame); });
    api.current = { state: () => S, finish, close, nextDoor, act, keys };
  }

  /* ── Debug and switches ── */
  const api = {
    play: (opt = {}) => { const id = opt.who || 'haechan'; open({ who: id, hold: opt.hold || 'A', apart: !!opt.apart, far: opt.far || 'street', game: !!opt.game, after: opt.after }); return opt.game ? 'playing (saved, as in the game)' : 'playing (a look: nothing saved)'; },
    plan: (id, place) => plan(id, place || 'Iwatodai Strip', false),
    next: () => { mem.next = true; return 'the next evening out with one of the nine plays the walk'; },
    state: () => { const g = G(); return { saved: g && g.S && g.S.eqxUmbrella ? JSON.parse(JSON.stringify(g.S.eqxUmbrella)) : null, next: mem.next, wet: g && g.S ? g.wx().wet : null, together: ROM.filter(together) }; },
    reset: () => { const g = G(); if (!g || !g.S) return; delete g.S.eqxUmbrella; Object.keys(g.S.flags || {}).forEach(k => { if (/^umb\./.test(k)) delete g.S.flags[k]; }); synced = ''; sync(); g.save(); return 'cleared'; },
    lines: P, current: null, lastResult: null
  };
  W.__eqxUmbrella = api;
  if (!install() && typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', install);
  const m = QS.match(/[?&]umbrella=([a-z]+)((?:-[a-zA-Z]+)*)/);
  if (m && m[1] !== 'next' && (P[m[1]] || m[1] === 'solar')) {
    const parts = (m[2] || '').split('-').filter(Boolean);
    const opt = { who: m[1], hold: (parts.find(x => /^[ABC]$/.test(x)) || 'A'), apart: parts.includes('apart'), far: parts.find(x => /^(street|riverside|shops)$/.test(x)) || 'street' };
    if (P[opt.who] && P[opt.who].friend && opt.hold === 'C') opt.hold = 'A';
    const go = () => setTimeout(() => api.play(opt), 600);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})();
