/* Persona 3: Equinox · Solar's birthday, Thursday 6/24/2010 (Kat, Nov 27 2026: "something like we had for Solstice for Solar's
   birthday on 6/24 … now that we have way more characters to play with, especially our romances!"). Solstice's version is
   assets/femc/game/data/living-world.js (lw-birthday-morning / lw-birthday / lw-birthday-late) and living-texts.js (t-0624-*);
   this one is a year later, she's nineteen, and everyone who was at last year's party remembers it.
   Format: assets/femc/game/scene.js; events: core.js dueEvent. Dated texts: core.js "Phone" block, pushed into
   FEMC_GAME_TEXTS.texts the way haechan-presence.js does, so this file must load AFTER texts.js (and anywhere before core.js).
   Events (all `consumes`, ids eqx-bday-*; nothing else sits on 6/24: haechan-school.js keeps it free):
     eqx-bday-morning  6/24 early    Iwatodai Dorm · Dining Room   the house pretending it's a normal Thursday, badly
     eqx-bday-lunch    6/24 lunch    Gekkoukan High · Classroom 3-F → Rooftop   3-F finds out; the roof with Haechan
     eqx-bday-party    6/24 evening  Iwatodai Dorm · Lounge        the party: everyone who has arrived; the wish; the three homes;
                                                                   a box on the step; mingle (pick 5 of 8 rooms); Akihiko last
     eqx-bday-late     6/24 late     Iwatodai Dorm (per branch)    one romance scene, by who she's closest to in June:
                                                                   dating() as story-act3.js (romance route OR a kiss flag),
                                                                   in the order Haechan → Jungwon → Akihiko → Jihoon → Minji →
                                                                   Shinjiro; nobody → Haechan's friend version
   Texts (dated; one per slot so the one-text-per-slot delivery never pushes a birthday text past the day):
     eq-bday-0623-haechan (6/23 late) · eq-bday-0624-jungwon (early) · eq-bday-0624-dorm (morning) · eq-bday-0624-rota (lunch) ·
     eq-bday-0624-sisters (afternoon) · eq-bday-0624-mitsuru (after) · eq-bday-0624-shinjiro (evening) ·
     eq-bday-0625-minji (6/25 early, after the party) · eq-bday-0625-akihiko / -akihiko-uncounted (6/25 lunch, by flag).
   Reads: the romance route / kiss flags (dating(), the lists as story-act3.js); eqx-from-* (prologue.js / haechan-presence.js
   buckets) for private nods (Haechan at lunch and in his late scenes; one line each for Jungwon, Jihoon, Minji, Akihiko and
   Shinjiro on their own import route); its own eqx-bday-two-bowls. No dead.* flag can be set by 6/24 (the first possible
   death is Shinjiro's on 10/23), so nothing branches on one.
   Sets (cosmetic, flags.js `cosmetic` under "Solar's birthday"; nothing outside this file reads them):
     morning  eqx-bday-played-along | eqx-bday-said-it | eqx-bday-two-bowls
     lunch    eqx-bday-lunch-stood | eqx-bday-lunch-hid; eqx-bday-hc-first
     party    eqx-bday-party (always); eqx-bday-wish-room | -wish-home | -wish-mine | -wish-none; eqx-bday-oka-ate | -oka-fridge |
              -oka-shinji; gifts (one per room visited / given): eqx-bday-gift-akihiko, -fuuka, -jaehyun, -yunjin, -seoul (Jungwon's
              certificate, Jihoon's strip, Cherry's liner), -sisters (Hyein's dress, Hanni's stamp card), -minji, -ken, -mitsuru, -junpei
     late     eqx-bday-hc-receipt, eqx-bday-hc-cd (both Haechan versions); eqx-bday-hc-woke; eqx-bday-jw-hour; eqx-bday-aki-uncounted;
              eqx-bday-jihoon-step; eqx-bday-minji-capped; eqx-bday-shinji-cake
   No tallies, no asks, no ranks, no routes. Nobody asks anybody to stay. Mrs. Oka never comes in and never knocks (12/21 keeps
   the knock); she's only the kind landlady here, with clue plants (Koromaru, Shinjiro's nose, Aigis's reading, Mitsuru's
   "I never told her").
   Who's here (links.js arrives + plot file's schedule): S.E.E.S. (Shinjiro home since 5/29; Mitsuru and Akihiko at university),
   Ken & Koromaru, Haechan, Hanni, Hyein, Yunjin, Jungwon, Jihoon, Cherry, Minji, Jaehyun; Rio & Saori for an hour (narration);
   Elizabeth by a card only; Mrs. Oka by a box only. Not here and never named as here: LE SSERAFIM (6/26), Mark (6/30),
   Danielle (7/6), Jaemin & Chenle (7/13), Sunoo and the trio (7/17), the Hate Club (7/22), the parents (8/25).
   Last year (Solstice lw-birthday): only S.E.E.S. were there (Junpei, Yukari, Akihiko, Fuuka, Mitsuru, Koromaru; Shinjiro's box
   on the step). Aigis and Ken weren't; the novel arrivals came months later. So "last year" is S.E.E.S.'s memory here.
   Red-hour number: 62:14 on 6/24 (between story-between-4.js's 61:58 on 6/19 and 62:31 on 6/29).
   Weather the scenes describe (for calendar.js, lead to add): 6/24 rain (eleventh day; haechan-school.js 6/22 says nine).
   Invented here [INVENTED — confirm]: the house's seaweed soup (Haechan up at five, Shinjiro supervising, Taejoon's garlic);
   Elizabeth's red card; Junpei keeping Koromaru's paw-print hat in a drawer for a year; Hanni's birthday rota on the back of
   the midnight rota; 3-F singing in three languages; Kondo (haechan-school.js) starting it; the cake as Fuuka's attempt two
   with Shinjiro; the smoke from nineteen candles leaning toward the front door; Mrs. Oka's white steamed rice cake on the
   step in her cloth, still warm (Jungwon names it as the kind made for a first birthday), Aigis's 37-degree reading, her at
   the bottom of the street with no umbrella; Mitsuru's line that this year's form was filled in before she saw it; Jaehyun's
   card signed Mom, Dad, Jae (he forged their signatures on school forms); Cherry's gas-station-cake story; Yunjin's two
   bowls; the gifts (Mitsuru's pen, Yukari's frog charm for coming home, Junpei's laminated pass, Fuuka's recording, Hyein's
   yellow sundress, Hanni's stamp card, Ken's card, Aigis's census, Minji's one print, Jungwon's council-stamped certificate,
   Jihoon's photo strip, Cherry's eyeliner, Akihiko's red hand wraps, Shinjiro's small square cake in person, Haechan's
   handwritten receipt for two birthdays); the late scenes' places (Haechan's room / the laundry room; Jungwon kept at the dorm
   for the hour; Akihiko and Minji on the roof; Jihoon on the back step; Shinjiro in the kitchen).
   Dec 10 2026 (Kat: Haechan's moment should be more special; he'd get her more than a receipt, he wasn't there last year;
   vary it by the imported epilogue): both Haechan late scenes keep the receipt as the paperwork, then HC_GIFT: a burned CD and
   a secondhand CD player, his own headphones on her; track 1 last year's party rebuilt from S.E.E.S.'s memories, track 2
   HC_TRACK2 by import (byImport: rh Fifth Avenue at midnight, sh the Incheon tide and *자?* through a door, r Syracuse snow the
   night she went, s the seventh stair and nobody knocking, h forty seconds of nothing for Seoul, stay this dorm after she went,
   true three places at once, none the Well and *There you are*), track 3 tonight's party. The disc stops at midnight.
   [INVENTED — confirm]: the CD, its till-style insert, the 800-yen player from the secondhand place by the station, each
   S.E.E.S. member recording one memory (Mitsuru only clears her throat, Akihiko 11 dB too loud, Junpei's popper eleven times,
   Koromaru barking on cue), the recorder on the lounge bookshelf during the party, the track-2 rebuilds (rice for slush, a
   bathtub tide, a dog on the strip for Seoul).
   Art: the two backgrounds are in (art batch 202, Nov 28: eqx-dorm-livingroom-birthday, eqx-dorm-back-step-rain; were stand-ins
   iwatodaidorm-livingroom-birthday / iwatodaidorm-front-night); CGs in (art batch 203, Nov 28): eqx-bday-surprise, eqx-bday-oka-box,
   eqx-bday-haechan, eqx-bday-jungwon ({ cg } / { cg: null } pairs at their comments); in (art batch 224, Dec 4, same pairs):
   eqx-bday-akihiko, eqx-bday-jihoon, eqx-bday-minji; in (art batch 233, Dec 8, same pairs): eqx-bday-haechan-friend, eqx-bday-shinjiro. */
{
  // Who she's closest to in romance terms (story-act3.js's lists and helper): the romance route, or a kiss flag this year.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
  // The import buckets, read the way haechan-presence.js reads them (one line per save).
  const byImport = v => [{ ifFlag: 'eqx-from-runners-haechan', then: v.rh, else: [{ ifFlag: 'eqx-from-strangers-haechan', then: v.sh,
    else: [{ ifFlag: 'eqx-from-runners', then: v.r, else: [{ ifFlag: 'eqx-from-strangers', then: v.s, else: [{ ifFlag: 'eqx-from-hoax', then: v.h,
    else: [{ ifFlag: 'eqx-from-stay', then: v.stay, else: [{ ifFlag: 'eqx-from-true', then: v.true, else: v.none }] }] }] }] }] }] }];

  /* ── Haechan's real present (Dec 10 2026, Kat: "the receipt is cute, but I feel like he would get her more than that
     especially because he wasn't there last year"). The receipt stays, as the paperwork; the present is a disc: track 1
     last year's party rebuilt from the house's memories (he wasn't there), track 2 the world they came from (by import),
     track 3 tonight's party, so nobody has to rebuild it. Shared by the romance and friend late scenes. ── */
  const HC_TRACK2 = byImport({
    rh: [
      { n: "Track two was snow. Not the sound of it falling, which is no sound, but the sound of it on a city: tires hissing through slush on a wide avenue, a bus kneeling at a stop, a crowd a long way off counting down from ten in English. Then the first firework. She pulled one ear cup off because she couldn't, and put it back on, because she had to." },
      { s: 'haechan', f: 'serious', t: "Fifth Avenue. Midnight. I didn't have a recorder over there, so it's out of my head, and a bag of rice for the slush, and Junpei's popper slowed down to half speed for the first one. It's close. It's not right." },
      { s: 'haechan', f: 'neutral', t: "Last time I heard that, you were going through my hands like light through a window. I wanted it on the same disc as a night you didn't. So it's outnumbered." }
    ],
    sh: [
      { n: "Track two was water. The flat slap of a harbor against a sea wall, gulls, an engine idling a long way off, and then, slowly, the water going out: a long draining hush across mud, going and going. Then it stopped. Not faded. Stopped, the way the tide had stopped, and in the stop, very close to the microphone, his voice, in Korean, one word. *자?*" },
      { s: 'haechan', f: 'serious', t: "Bathtub. Bucket. The gulls are off the pier here. Same gulls. Gulls don't care which world." },
      { s: 'haechan', f: 'serious', t: "Over there I'd have said happy birthday through your door. Lights off, your father's rule, me in the hall. So the last thing on it is me asking if you're asleep. Through a door. It's the only way I knew how to say it there. Track three's the other way." }
    ],
    r: [
      { n: "Track two was a city at night under snow. Plows a few streets over, the long scrape and the warning beep, a radiator knocking in an old building, somebody's music through a wall, a door to a porch opening and the cold coming in so loud it was nearly a sound of its own.", sfx: 'beep' },
      { s: 'haechan', f: 'neutral', t: "Syracuse. The night you went. Somebody else was holding your hands for that. I know. I was in the room anyway. After, I went out on a porch and stood in it. That's what it sounded like. I'm putting it next to the party so it's got company." }
    ],
    s: [
      { n: "Track two was a house at night. A big one; she could hear how big by the way a clock in it echoed. Rain on a tiled roof. Then a stair, creaking, and she knew which stair before she'd counted, because there was only one in that house that said anything. Footsteps stopping outside a door. Then nothing. Nobody knocking, for a long time.", sfx: 'creak' },
      { s: 'haechan', f: 'neutral', t: "My job, over there, was the hall outside your door. Every night. Seventh stair. I never knocked. I'm putting the not knocking on a disc so you know it was there. It was there a lot." }
    ],
    h: [
      { n: "Track two was nothing. Forty seconds of nothing: a room with nobody in it, the faint hiss of the recorder hearing itself, a fridge two rooms away. She waited for something to happen in it. Nothing did." },
      { s: 'haechan', f: 'neutral', t: "Seoul. I stayed out of it. I said I would. That's what I sounded like, the whole time. I'm not complaining. I'm putting it on because it was there. And because the next one's loud." }
    ],
    stay: [
      { n: "Track two was this house. She knew it at once: the lounge clock, the radiator under the window that ticked as it cooled, the third stair, the fridge, and Koromaru's claws going down the hall to a door at the end and stopping there and, after a while, coming back.", sfx: 'tick' },
      { s: 'haechan', f: 'neutral', t: "Here. After. You stayed in this town the whole year and you still went, and this is what it sounded like. I didn't record it then. Nobody records that. I did it last week, everyone at school, your door shut." },
      { s: 'haechan', f: 'serious', t: "It sounded exactly the same. That's why it's on there. So it's on a disc, and not in the house any more." }
    ],
    true: [
      { n: "Track two was three places, one after the other. A ship's horn across flat water. Snow ticking against a window. A dog in a yard somewhere, barking at nothing. Then all three at once, on top of each other, too much, and then all three gone at the same moment, the way a slide goes out of a projector, and under them the lounge clock downstairs, ticking, still there." },
      { s: 'haechan', f: 'neutral', t: "Incheon. Syracuse. The dog's for Seoul. I was in two of them. I made up the third from a dog on the strip. He was very professional." },
      { s: 'haechan', f: 'serious', t: "You went to all three at once and then none. I wanted them in one place for once. Somewhere you can turn them down." }
    ],
    none: [
      { n: "Track two was water dripping into water, slow, a long way down, and the sound a big stone space makes around a small sound. She knew where it was before her body did, and then her body knew too. Then, close to the microphone, warm, his voice. *There you are.*", sfx: 'drip' },
      { s: 'haechan', f: 'neutral', t: "First thing I said to you this year. I said it down a hole in the ground. I said it again for this in a nicer room, with a tap. It's better the second time. Most things are, if you're me." }
    ]
  })[0];
  // Track 1 and track 3, the same in both scenes; `who` says how the headphones went on.
  const HC_GIFT = on => [
    { s: 'haechan', f: 'neutral', t: "That's the paperwork, by the way. The receipt. That's not the present. Nobody gets handed a receipt instead of the thing. That's backwards." },
    { s: 'haechan', f: 'smirk', t: "You thought it was all paper. I let you. Some of it's plastic." },
    { n: "He'd had it behind him the whole time. A CD in a clear jewel case, the cheap kind from the hundred-yen shop on the strip, the disc written on in black marker, and an insert he'd cut to size and folded twice, and on the insert, in the same blocky till letters as the receipt, a track list." },
    { n: "*1. 6/24/2009 (REBUILT) · 2. SOMEWHERE ELSE · 3. 6/24/2010 (LIVE) · RUNNING TIME: 1 BIRTHDAY OWED + 1 BIRTHDAY NOW · no refunds*" },
    { n: "And a portable CD player, the old fat kind with a lid that clicked shut, gray, a sticker half picked off the top, its cable wound round it the way he wound every cable he owned, tight, in loops the same size." },
    { s: 'haechan', f: 'smirk', t: "Secondhand place by the station. Eight hundred yen. It skips if you walk. So you can't walk. You have to sit still and listen. I didn't plan that. I did plan that." },
    { flag: 'eqx-bday-hc-cd' },
    ...on,
    { n: "Track one." },
    { n: "Rain first. Not tonight's rain; a lighter one, June rain with gaps in it. Under it, the lounge downstairs. She knew the lounge by its sound the way she knew it by its smell: the clock over the door, the sofa springs. Then a party popper going off much too early. Then Junpei, unmistakably Junpei, saying *that one doesn't count, that one doesn't count*, and Yukari saying his name in the voice she kept for his name. A dog barking twice, delighted. A plate. And Fuuka, small and close to the microphone, *and then the cake started to lean*, and all of them laughing, at once, in one room." },
    { n: "It took her a second to understand that it hadn't happened like that. It had happened a year ago, and nobody had recorded it. He'd gone round the house. He'd sat them down one at a time with the recorder and asked each of them for one thing they remembered. He'd got Junpei to do the popper again, and Fuuka to tell it, and Koromaru to bark on cue, which couldn't have been quick, and cut it all together under a June rain he must have taped off the roof, into a party she'd been at and he hadn't." },
    { s: 'haechan', f: 'neutral', t: "Mitsuru wouldn't do a line. She said she hadn't said anything memorable. So that's her at two minutes ten. Clearing her throat. It's the most memorable thing on there." },
    { s: 'haechan', f: 'neutral', t: "Akihiko did his in one take. Shouted it. I had to bring him down eleven decibels. He asked if that was a lot. It's a lot." },
    { s: 'haechan', f: 'serious', t: "I wasn't there. Now I've got it. That's what it's for. It's not for me. {|}...It's a bit for me." },
    HC_TRACK2,
    { n: "Track three was downstairs, three hours ago. The whole party, much too loud, the recorder plainly left on top of the bookshelf where nobody would knock it: somebody hissing *NOW* in the dark, Mitsuru's *I KNOW*, a popper half a second early and Yukari saying *every year, every single year*, the whole house going quiet at once for the candles, Hyein shrieking about the dress later, Shinjiro telling somebody not to touch the cake. And very near the microphone, under all of it, somebody who'd laughed out loud at her face when the lights came on, and not stopped for a while." }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { s: 'haechan', f: 'neutral', t: "So next year nobody has to rebuild it. I'm not doing that again. Junpei did the popper eleven times." },
    { s: 'solar', f: 'neutral', t: "Eleven." },
    { s: 'haechan', f: 'smirk', t: "He wanted it right. He said it was for you. I think it was for him. Everybody's a bit for them." }
  ];

  /* ── The late scenes, one per romance, and the friend version ── */
  const LATE_HAECHAN = [
    { place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night', bg: 'iwatodaidorm-laundryroom-night', music: 'night', soft: true },
    { n: "The laundry room at a quarter to twelve smelled of fabric softener and wet concrete and the cake, faintly, because somebody had left a plate of it on the lid of the cold machine as if it were an offering, and the dryer was running with nothing in it, thumping softly on the turn, keeping the room warm for nobody, which meant he'd been down here already and gone up." },
    { n: "On the lid, under the plate, a strip torn off a sheet of staff paper. She knew the shape of it before she'd read it. *Upstairs. Not a question.* And under that, smaller, in the English that leaned the other way from the Korean: *still not a question. bring the cake.*" },
    { place: 'Iwatodai Dorm · Haechan’s Room', time: 'Late Night', bg: 'haechan-bedroom', soft: true },
    { n: "His door was open the width of a hand. The desk lamp had her gray T-shirt thrown over it again, which she'd stopped mentioning in May, and the rain was coming down straight and patient past the window, and the corkboard over the desk had got so full of receipts that he'd started a second row underneath, a month and a half of nights, gum and barley tea and corn soup, each one with its date printed sharp along the bottom." },
    { n: "He was sitting on the floor with his back against the bed and his headphones round his neck, and when she came in with the plate he looked at the plate first, and then at her, and his face did the quarter inch and then the whole half." },
    { s: 'haechan', f: 'smirk', t: "You brought the cake. You followed an instruction. On your birthday. That's growth." },
    { s: 'solar', f: 'neutral', t: "You wrote it twice." },
    { s: 'haechan', f: 'neutral', t: "I wrote it in two languages. That's not twice. That's once, with backup." },
    { n: "She shut the door behind her with her heel. He didn't say *not because, the heating*, this time. He just watched her do it, and moved over on the floor so there was room against the bed, and she sat down in it, close, her shoulder in the warm dent his had already made in the mattress.", sfx: 'door-close' },
    { n: "He reached up to the desk without looking and took a folded square off the corner of the corkboard, where it had been pinned by itself, apart from the rows, and put it on her knee.", sfx: 'page' },
    { n: "A receipt. Not a konbini one. A strip of staff paper cut to the width of one, with a ruled line along the bottom, and on it, in his hand, in the plain blocky letters of a till printout he must have copied off a real one:" },
    { n: "*6/24/2010 · 1 BIRTHDAY (this one) · 1 BIRTHDAY (last year, owed) · TOTAL: 2 · PAID IN FULL · thank you for shopping with us*" },
    { flag: 'eqx-bday-hc-receipt' },
    { s: 'haechan', f: 'neutral', t: "The machine doesn't print them. So I printed it. By hand. It took four goes. The total kept coming out wrong." },
    { s: 'solar', f: 'neutral', t: "It's two." },
    { s: 'haechan', f: 'neutral', t: "It's two now. It was one for three goes. I kept forgetting I owed you last year. Then I'd remember, and it'd go up, and I'd have to start again because you can't correct a receipt. That's fraud." },
    { s: 'haechan', f: 'serious', t: "I wasn't here. Last June. Everybody downstairs has a story about the cake that leaned. Junpei's told me it four times. I don't have one. I was somewhere else, not knowing which way to look." },
    { s: 'haechan', f: 'neutral', t: "So that one's paid now. That's all. You don't have to say anything about it. It's a receipt. You just keep it." },
    ...HC_GIFT([
      { n: "He took the headphones off his own neck, the big black ones he never took off, not even for the shower, Junpei swore, and put them on her. Carefully. Both hands, the band settled over her braids, one ear cup turned a quarter so it sat right, and his fingers stayed at her temples a second after they'd finished, as if he were checking a level." },
      // CG: eqx-bday-haechan-cd (not made yet; EQUINOX-ART-TODO 42J) — a boy's room at night by lamplight, rain on the window, a girl on the floor against the bed with big black headphones on, eyes shut, a clear CD case in her hands, a small gray CD player between them, the boy beside her watching her face and not the player.
      { cg: 'eqx-bday-haechan-cd' },
      { n: "He pressed play with his thumb and watched her, not the player.", sfx: 'click' }
    ]),
    { cg: null },
    { choose: [
      { t: "(Fold the receipt once and put it in your pocket, with the pick. Keep the headphones on.)", then: [
        { n: "She folded it once along the ruled line and put it in her cardigan pocket, in with the guitar pick, and kept the headphones on, with track three going round again, and he watched her do it the way he'd watched her shut the door, and let out a breath through his nose that was very nearly a laugh and very nearly something else." }
      ] },
      { t: "You can't owe someone a birthday, Hyuck.", then: [
        { s: 'haechan', f: 'neutral', t: "You can if you're me. I'm very good at owing things. I've got a whole wall." },
        { n: "He nodded at the corkboard. She looked at it, the rows and rows of small dated nights, and understood, all at once and too late to stop it showing on her face, that it wasn't a wall of things he'd bought. It was a wall of nights she'd been in the building." }
      ] },
      { t: "(Kiss him. That's what you've got to say about it.)", then: [
        { n: "She didn't say anything about it. She took his face in her hands, the receipt still caught between two of her fingers, and kissed him, and he made a small surprised sound against her mouth like a man who'd been handed exact change, and then didn't make any sound at all." }
      ] }
    ] },
    { n: "At eleven fifty-nine he reached over and switched the lamp off himself, because Hanni's rule was nothing on, nothing open, and the room went dark and then, a minute later, went red.", sfx: 'switch' },
    { n: "Not the lamp. Everything. The window turned the color of the inside of an eyelid, and the rain stopped. Not tailed off. {_Stopped._} Every drop she could see, all the way down past the glass to the yard, hung where it was in the red air like beads on a curtain nobody had drawn, and the whole building went so quiet she could hear the dryer downstairs not running, which was a sound, it turned out, if you'd been listening to it all year.", sfx: 'glitch' },
    { n: "In the headphones the disc stopped dead, halfway through somebody laughing, and the silence in them was a different silence from the room's: closer, like being under water. He lifted them off her head with both hands, the way he'd put them on, and hung them round his own neck again, where they lived." },
    // CG: eqx-bday-haechan — a boy's room in the red hour, the rain hanging motionless outside the window, a boy and a girl on the floor against the bed, his headphones round his neck, a small folded paper in her hand, both of them looking at each other and not at the window.
    { cg: 'eqx-bday-haechan' },
    { s: 'haechan', f: 'neutral', t: "Two more nights. {_Then the moon._}" },
    { s: 'haechan', f: 'serious', t: "I'm not going to say anything about it. I'm just telling you I know. So you don't have to be the only one in the room who knows." },
    { n: "Then he did the thing he did with silences, which was fill them, except this time with his mouth on her throat, under her jaw, slow, the way he'd put his hand flat over a headphone to keep a sound in, and the red hour went on outside the glass for sixty-two minutes, which she knew only because she'd stopped counting at about four, and the rest of it was his hands, and her hands in his hair, and her cardigan somewhere, and the bed at their backs and then under them, and the receipt, at some point, carefully, taken out of her fingers and put on the desk where it wouldn't get crushed, on top of the CD case, squared up to its edges, which was the most him thing that had ever happened to her." },
    { cg: null },
    { n: "The rain fell all at once just after one, the whole hour of it landing on the town at the same instant like applause. Neither of them looked." }, // Dec 13 2026 (Kat's answers) (the June red ends just after one)
    { choose: [
      { t: "(Stay. It's your birthday. Nobody's knocking.)", flag: 'eqx-bday-hc-woke', then: [
        { place: 'Iwatodai Dorm · Haechan’s Room', time: 'Early Morning', bg: 'haechan-bedroom', soft: true },
        { n: "She woke at six to gray light and rain and his arm over her waist, heavy, warm, and his face in the back of her neck, and somebody knocking on a door down the hall, two quick and one slow, which was Hanni's rota knock, which meant Hanni was counting heads.", sfx: 'knock' },
        { n: "The knock came to his door. Stopped. Started to come again, and didn't." },
        { s: 'hanni', f: 'neutral', t: "...Okay. Two heads in there. I'm counting that as two. Breakfast's at seven. Happy birthday. Yesterday. Gross." },
        { n: "He laughed into her neck without waking up properly, which she hadn't known was possible, and his arm got heavier, and she lay there in the gray with the receipt on the desk and the rain on the window and didn't move for a long time, because nineteen, it turned out, felt like this." }
      ] },
      { t: "(Go back to your own room before the light. Kiss him first.)", then: [
        { n: "She went at half past four, in the blue before the light, barefoot down the hall with her cardigan over her arm, after she'd kissed him once more in the doorway and he'd said, half asleep, *happy birthday*, and then, *wait, it's not anymore*, and then, *still counts*, and shut the door very softly so the fourth stair on the second flight wouldn't tell anybody." }
      ] }
    ] }
  ];

  const LATE_HAECHAN_FRIEND = [
    { place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night', bg: 'iwatodaidorm-laundryroom-night', music: 'night', soft: true },
    { n: "The laundry room at a quarter to twelve smelled of fabric softener and wet concrete, and the dryer was running with nothing in it, thumping softly on the turn, keeping the room warm for nobody, and he was on the floor with his back against it and his knees up and the recorder on the tiles beside him, red light off." },
    { n: "He didn't look up when she came in. He patted the floor beside him twice, the way he did on the roof, and she sat down in the warm with her shoulder against the dryer's flank, and it thumped against her back like something alive." },
    { s: 'haechan', f: 'neutral', t: "You're down here. On your birthday. In the laundry room. With me. I'm going to need you to know that's a choice you made and I didn't make you." },
    { s: 'solar', f: 'neutral', t: "It's warm." },
    { s: 'haechan', f: 'smirk', t: "It is warm. That's the whole pitch. I don't have a second slide." },
    { n: "He took something out of his hoodie pocket and put it on her knee without looking at her. A strip of staff paper cut to the width of a till receipt, with a ruled line along the bottom, and on it, in his hand, in the blocky letters of a printout he'd copied off a real one:", sfx: 'page' },
    { n: "*6/24/2010 · 1 BIRTHDAY (this one) · 1 BIRTHDAY (last year, owed) · TOTAL: 2 · PAID IN FULL · thank you for shopping with us*" },
    { flag: 'eqx-bday-hc-receipt' },
    { s: 'haechan', f: 'neutral', t: "I wasn't here last year. For the leaning cake. Junpei's told me about it four times like he's trying to give me the memory by hand. It doesn't work. So that one's on the receipt. Owed. Paid." },
    { s: 'haechan', f: 'neutral', t: "Don't make a face. It's a receipt. Receipts are the least romantic thing in the world. That's why I use them." },
    ...HC_GIFT([
      { n: "He took the headphones off his neck and held them out to her instead of putting them on her, which she watched him decide. She put them on herself. They were warm from him, and too big, and smelled of his shampoo, and he reached over without a word and turned one ear cup a quarter so it sat right, and took his hand back." },
      // CG: eqx-bday-haechan-cd-friend (not made yet; EQUINOX-ART-TODO 42K) — a dorm laundry room at night, a girl and a boy on the floor against a running dryer, big black headphones on her, a clear CD case on her knee and a small gray CD player between them, the boy looking hard at the washing machine across the room.
      { cg: 'eqx-bday-haechan-cd-friend' },
      { n: "He pressed play and looked at the washing machine across the room, very hard, the whole time.", sfx: 'click' }
    ]),
    { cg: null },
    { choose: [
      { t: "(Put the receipt in your pocket with the pick. Hold the CD in your lap.)", then: [
        { n: "She put the receipt in her cardigan pocket, in with the black guitar pick, and the CD on her knee with both hands over it, and he saw her do it and looked very hard at the washing machine across the room, as if the washing machine had said something." }
      ] },
      { t: "It's the best present I got. Both of them.", then: [
        { s: 'haechan', f: 'surprised', t: "...Better than Hyein's dress? She's going to kill you. She's going to make you a second dress and kill you in it." },
        { s: 'haechan', f: 'neutral', t: "...Okay. Thanks. Okay." }
      ] },
      { t: "(Lean your head on his shoulder.)", then: [
        { n: "She leaned her head on his shoulder. He went still, the way he did, a held breath, and then let it out and put his chin down on top of her head, briefly, the way you'd check something was still where you'd left it, and took it away again." }
      ] }
    ] },
    { n: "At midnight the dryer stopped mid-turn, and the disc stopped in her ears halfway through somebody laughing, because everything did, and the light went red, and through the little high window over the sink they watched the rain stop in the air and hang there, every drop, a whole curtain of them strung down the dark to the yard.", sfx: 'glitch' },
    // CG: eqx-bday-haechan-friend (in, art batch 233, Dec 8) — a dorm laundry room in the red hour, a boy and a girl sitting on the floor against a stopped dryer, the small high window above the sink full of motionless rain, a strip of paper on her knee.
    { cg: 'eqx-bday-haechan-friend' },
    { s: 'haechan', f: 'neutral', t: "{_Two more nights._}" },
    { s: 'solar', f: 'neutral', t: "I know." },
    { s: 'haechan', f: 'neutral', t: "I know you know. I'm saying it so it's said in here and not in your head. Your head's crowded enough. It's your birthday. {.It should get a night off.}." },
    { cg: null },
    { n: "They sat through the hour on the tiles with the dryer cooling against their backs. He talked, because he always talked into a silence, low, about nothing: the umbrella stand, the soup, Junpei's popper going off early two years running and landing on Yukari both times, which he said was not a coincidence but a pattern, and patterns were his business. At some point she fell asleep against him. She knew because she woke when the rain came down, all at once, a whole hour of it landing on the town in the same instant like applause, and his hand was flat on the top of her head where she'd left it, and he said *still here*, and she said *still here*, and the dryer, which nobody had touched, started up again by itself and went on thumping." }
  ];

  const LATE_JUNGWON = [
    { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-rain', music: 'night', soft: true },
    { n: "He'd been the last of the guesthouse lot to find his shoes, which was so unlike him that Jihoon had stopped in the doorway to look at him, and then looked at Solar, and then said *right* to nobody and gone off down the hill under Cherry's umbrella without him." },
    { n: "It was eleven fifty-one by the clock over the lounge door. Hanni was in the hall with the clipboard, and she looked at the clock, and at Jungwon with one shoe on, and at the rain, and did the sum faster than he did." },
    { s: 'hanni', f: 'serious', t: "It's fourteen minutes to the guesthouse. You said. In April. Fourteen if you don't stop at the crossing." },
    { s: 'jungwon', f: 'neutral', t: "...Nineteen if I do. I always stop at the crossing." },
    { s: 'hanni', f: 'neutral', t: "Then you're on the sofa till one. Nobody's on the street in the red. That's the rule. You made half the rules." },
    { n: "She wrote him on the clipboard, under *sleepover (authorized)*, with a little arrow and the words *till 1:05*, and went up, and turned off the hall light on her way, and the lounge was the lamp by the sofa and the rain on the windows and him standing in the middle of it with one shoe on, looking at Solar the way he looked at a budget he'd known all along wouldn't balance.", sfx: 'switch' },
    { s: 'jungwon', f: 'neutral', t: "I took a long time finding my shoes." },
    { s: 'solar', f: 'neutral', t: "You took nine minutes." },
    { s: 'jungwon', f: 'neutral', t: "You counted." },
    { s: 'solar', f: 'neutral', t: "You count. I've caught it." },
    { n: "He took the shoe off again. He did it neatly, sitting on the arm of the sofa, and set it beside the other one, toes to the door, and then sat there looking at the two of them as if they'd done it on their own.", sfx: 'set-down' },
    { s: 'jungwon', f: 'neutral', t: "I'd have walked you home, if you lived anywhere. That's what I'd have done at home. Walked you to your door and stood on the step and said it there, so I was the last one." },
    { s: 'jungwon', f: 'neutral', t: "You live here. So I've had to find another way of being last. I'm not very good at it. I hid in the cloakroom for six minutes." },
    { ifFlag: 'eqx-from-strangers-jungwon', then: [
      { n: "He turned his wrist over in his lap without seeming to notice he'd done it, and she heard the watch. Ticking. At the end, in Incheon, it had stopped the second she started to go. She thought he listened to it more than he looked at it, now.", sfx: 'tick' }
    ], else: [ { ifFlag: 'eqx-from-hoax-jungwon', then: [
      { n: "He'd stood exactly like that on her front step in Hanlim on New Year's Day, a polite step back, hands full, as if he'd only come by. She thought about it, and then didn't have to, because he saw her think it and looked down, and that was the whole conversation about New Year's." }
    ] }] },
    { n: "He put his hand in his blazer and took out a white envelope, the guesthouse's stationery, and held it out. Inside, on a card, the Gekkoukan student council's own red stamp, slightly crooked, and under it, in the careful hand that had written every agenda since April:", sfx: 'page' },
    { n: "*The council notes, for the record, that today was a day.* And under that, smaller, the brush-careful letters he used for things he meant: *Happy birthday, Solar.*" },
    { s: 'jungwon', f: 'neutral', t: "That's the private one. The public one's in the council minutes. Item four. I moved it. Nobody objected. Nobody on the council knows who you are, so it was unanimous." },
    { choose: [
      { t: "You stamped it.", then: [
        { s: 'jungwon', f: 'flustered', t: "I stamped it. It's crooked. I did it in front of the faculty adviser and my hand wasn't steady, and he asked if I was well, and I said I'd never been better, which isn't the sort of thing I say, and he wrote it down." }
      ] },
      { t: "(Put it in your pocket. Pull him off the arm of the sofa onto it.)", then: [
        { n: "She put the card in her pocket and took him by his blazer front and pulled, and he came off the arm of the sofa and onto the cushions beside her with a small undignified sound, and his glasses would have gone crooked if he'd been wearing any, and he laughed, which he didn't, very often, in front of anyone, and then stopped laughing." }
      ] }
    ] },
    { n: "At midnight the lamp went out. Not off: {!out!}, the way everything went, and the red came in through the rain on the windows and turned the lounge the color of the inside of a closed hand, and the rain outside stopped in the air and hung there, and in the hall Koromaru got up from across the front door, turned round once, and lay back down facing it.", sfx: 'glitch' },
    { n: "Jungwon didn't look at the windows. He was very good at not looking at things. He looked at her, instead, close, on the sofa in the red, with the rain hung outside like a held breath, and said, in a low voice, very precisely, that he had sixty-two minutes, according to Akihiko's last count, and that he'd like to spend them on something other than the weather." },
    // CG: eqx-bday-jungwon — a dark dorm lounge in the red hour, a boy in a school blazer and a girl on a sofa, her hand fisted in his blazer, rain hanging motionless outside the window, two shoes neatly paired by the door.
    { cg: 'eqx-bday-jungwon' },
    { n: "He kissed her the way he did everything, carefully at first, as if there were a correct way and he meant to find it, and then not carefully at all. Her back against the sofa cushions. His hand at her jaw and then at her waist, under the hem of her cardigan, warm against her skin, and the sound he made when her hand went to the back of his neck, which was the sound of a boy who had been holding very still in a cloakroom for six minutes. He said her name. In the red, against her mouth. Once, the way he said it in the council room, and once the other way, the way it had sounded in another house in another city, low, with the Korean round it, and she didn't ask which one of him was saying it, because it was both." },
    { n: "Somewhere in there the hour stopped being something to wait out." },
    { flag: 'eqx-bday-jw-hour' },
    { cg: null },
    // Dec 13 2026 (Kat's answers) (the June red ends just after one)
    { n: "The rain came down just after one, all at once, an hour of it landing on the town together, and the lamp came back on by itself and found them, and he sat up very fast and put his shirt in order with his hands not quite steady, and looked at her, and at the lamp, and at the clipboard Hanni had left on the hall table with his name on it." },
    { s: 'jungwon', f: 'neutral', t: "...Till one oh five. I've got a minute." },
    { s: 'jungwon', f: 'happy', t: "Happy birthday. I wanted to be last. {|}I think I was." },
    { n: "He put his shoes on at the door, both of them this time, and stood a polite step back on the wet step under the porch light, the way he would have stood on any step in any city, and said it again from there, to be sure, and walked down the hill into the rain. She watched him to the corner. At the crossing he stopped, though there was nothing coming, and stood for the whole light, and then went on." }
  ];

  const LATE_AKIHIKO = [
    { place: 'Iwatodai Dorm · Rooftop', time: 'Late Night', bg: 'iwatodaidorm-roof-night', music: 'night', soft: true },
    { n: "The rain had thinned to almost nothing by half past eleven, the kind of rain you only know is there by the rings on the puddles, and the roof was wet and shining and the town below it was a smear of lit windows and the dark band of the river, and he was already at the rail with two cans of something from the machine downstairs, as if he'd known." },
    { n: "He had. He'd known last year too. She thought it, and then saw him think it, and they both nearly laughed, and didn't." },
    { s: 'akihiko', f: 'neutral', t: "Nineteen." },
    { s: 'solar', f: 'neutral', t: "That's what the form said?" },
    { s: 'akihiko', f: 'neutral', t: "That's what I said. I didn't look at the form this year. Mitsuru looked at it enough for everybody." },
    { s: 'akihiko', f: 'neutral', t: "Does it feel like nineteen?" },
    { n: "He'd asked her that a year ago, on this roof, in almost exactly this place. She'd told him it felt like three lives. He'd said three was a lot to carry up the stairs. She remembered every word of it, and so did he, she could tell, by the way he'd said *nineteen* with his eyes on the town instead of on her, so she wouldn't have to answer the same question twice if she didn't want to." },
    { choose: [
      { t: "It feels like four lives now.", then: [
        { s: 'akihiko', f: 'serious', t: "...Yeah. I worked that out. Somewhere around April." },
        { s: 'akihiko', f: 'neutral', t: "Four's more stairs. You can still put one down up here. Same deal. I'll watch it." }
      ] },
      { t: "It feels like the second one.", then: [
        { s: 'akihiko', f: 'happy', t: "Then it's a good one. Second ones are better. You know where everything is." }
      ] }
    ] },
    { ifFlag: 'eqx-from-stay-akihiko', then: [
      { n: "She'd put her hand on the rail without thinking, and her thumb had found the chip in the paint at the corner, the size of a fingernail. His was the one beside it. Neither of them said the word that went with that chip. He'd stopped saying it. She could feel him not saying it, the way you can feel a hand held an inch off your back." }
    ] },
    { n: "He put a small paper bag on the rail between them. The same kind of bag. She'd have known it anywhere; it had been behind the umbrella stand this morning, among the crime scene. Inside, a pair of hand wraps, red, rolled tight, the good kind, and a protein bar on top, which he said was still the important part.", sfx: 'bag' },
    { flag: 'eqx-bday-gift-akihiko' },
    { s: 'akihiko', f: 'flustered', t: "You've been hitting things with your bare hands in the Well. Don't argue, I've seen your knuckles. These go on first. Ten turns round the wrist, then the thumb. I'll show you." },
    { s: 'akihiko', f: 'neutral', t: "...Now. I'll show you now. Give me your hand." },
    { n: "She gave him her hand. He wrapped it on the wet rooftop under the thin rain, with his head bent over it, ten turns round the wrist, then the thumb, then across the knuckles, firm and quick and so careful it was almost not about her hand at all, and when he'd tucked the end in he didn't let go. He held her wrapped hand in both of his and looked at it. His thumb went over her knuckles, back and forth, slow, the way it went over the face of the stopwatch when he was waiting for a number.", sfx: 'cloth' },
    { n: "It was eleven fifty-nine. She knew because the stopwatch was in his jacket, where it always was at this hour, and he always took it out at eleven fifty-nine to be ready for the red." },
    { n: "He {_didn't_} take it out." },
    { n: "The red came down over the town like a lid. The river went still and black and then the color of a bitten lip, and every lit window went out at once, and the thin rain stopped where it was and hung over the roof in a fine red haze, like breath on cold glass, and Akihiko Sanada, who had timed every Dark Hour since April to the second and written every one of them on a strip of white tape, stood at the rail with her wrapped hand in both of his and did not start the watch.", sfx: 'glitch' },
    { flag: 'eqx-bday-aki-uncounted' },
    // CG: eqx-bday-akihiko (in, art batch 224, Dec 4) — the dorm roof in the red hour, fine rain hanging still in the air like a red mist, a silver-haired young man at the rail holding a girl's red-wrapped hand in both of his, a stopwatch's yellow edge just visible in his jacket pocket, unstarted.
    { cg: 'eqx-bday-akihiko' },
    { s: 'solar', f: 'surprised', t: "Aki. The watch." },
    { s: 'akihiko', f: 'neutral', t: "I know." },
    { s: 'akihiko', f: 'serious', t: "It's two nights before the moon and it's going to be longer than last night and I don't want to know by how much. Not tonight. Tonight I want to {.not know something with you.}." },
    { n: "Then he kissed her. Not the way he did things, all at once and flat out, the way he ran. Slowly, as if for once he had the whole hour and meant to use the whole of it. Her back against the wet rail and the hung rain all round them, and his hand at the back of her head so the metal wouldn't be cold against it, and her wrapped hand caught against his chest where she could feel his heart going, fast, very fast, and she thought of the night he'd checked her pulse and said he wasn't saying why, and nearly laughed into his mouth, and he felt her nearly laugh, and did, a little, and kissed her again." },
    { cg: null },
    { n: "His jacket ended up round her shoulders. His mouth on her neck, his breath warm in the cold red air, the low sound he made when her free hand slid under his shirt and flattened on his back, and then, a long time later, his forehead against hers and both of them breathing like they'd run the bridge." },
    { choose: [
      { t: "How long was that?", then: [
        { s: 'akihiko', f: 'happy', t: "No idea. Isn't that great? I've got no idea." }
      ] },
      { t: "(Don't ask how long. Kiss him again.)", then: [
        { n: "She didn't ask. She kissed him again instead, and he made a sound like a man putting something heavy down, and the hour went on, uncounted, around them." }
      ] }
    ] },
    { n: "When the rain fell, all at once, an hour of it landing on the roof together like applause, they were sitting against the stairwell wall in his jacket with the cans going warm between them, and he took the stopwatch out then, at last, and looked at its blank face, all zeros, and put it back without pressing anything. Downstairs, through the roof door, she heard Mitsuru's door open and close, which meant Mitsuru had timed it instead, and would tell him in the morning, and he would let her.", sfx: 'click' }
  ];

  const LATE_JIHOON = [
    { place: 'Iwatodai Dorm · Back Step', time: 'Late Night', bg: 'eqx-dorm-back-step-rain', music: 'night', soft: true },
    // BG: eqx-dorm-back-step-rain — the back door of an old dormitory at night in the rain, a narrow concrete step under a small tin overhang, a bike rack, a wet wall with a single bare bulb over the door.
    { n: "Her phone went at eleven thirty-eight, twelve minutes after the guesthouse lot had gone off down the hill in a clump of umbrellas with Jihoon at the back of it, doing an impression of Mitsuru's speech that Mitsuru had pretended not to hear." },
    { phone: [{ from: 'jihoon', t: 'back door' }, { from: 'jihoon', t: 'not the front. the front has a dog with opinions' }, { from: 'jihoon', t: "i've got cake. i stole it. it's evidence" }], contact: 'jihoon' },
    { n: "He was on the back step under the little tin overhang, hood up, knees up, a paper napkin with a slab of the good cake on it balanced on one knee and the rain coming off the edge of the tin in a string of drops a foot in front of his face. He didn't get up. He moved over, the way he moved over, without looking at her, so there was exactly a girl's width of dry step beside him.", sfx: 'drip' },
    { s: 'jihoon', f: 'neutral', t: "I said goodnight. Everybody saw me say goodnight. I went all the way to the corner. Then I remembered I hadn't said it right." },
    { s: 'solar', f: 'neutral', t: "How do you say it right?" },
    { s: 'jihoon', f: 'neutral', t: "Without twenty people. With some lighting." },
    { n: "He looked up at the bulb over the back door, which was bare and yellow and had a moth on it, and made a face at it like a man who'd been promised a candlelit dinner and given a stairwell." },
    { s: 'jihoon', f: 'happy', t: "It's terrible lighting. It's the worst lighting I've ever been in. I love it. Sit down." },
    { ifFlag: 'eqx-from-hoax-jihoon', then: [
      { n: "She sat, and the bulb buzzed faintly over their heads, and he heard it and looked up at it with real betrayal, and then at her, because they both knew a porch in Hanlim with a light that buzzed, on a January night when nobody was supposed to know she was there." },
      { s: 'jihoon', f: 'neutral', t: "Don't. It's not the porch. ...It's a bit the porch." }
    ], else: [
      { n: "She sat. The step was cold through her skirt and he was warm along her side, and the rain came off the tin in front of them like a bead curtain, and for a while neither of them said anything, which with Jihoon was rarer than the lighting." }
    ] },
    { n: "He gave her the cake. Then, out of his hoodie, a strip from the photo booth at Paulownia, four frames, all of him, alone, pulling four of the worst faces she'd ever seen a human being make on purpose: cross-eyed, chinless, a sort of furious fish, and the last one not a face at all, just him looking at the lens, straight, not smiling, the way he looked at her across rooms." },
    { flag: 'eqx-bday-gift-seoul' },
    { s: 'jihoon', f: 'neutral', t: "That's my present. The public one was the eyeliner, that was Cherry's idea, I just paid half. This one's mine. So you've got one of me with nobody else in it." },
    { s: 'jihoon', f: 'neutral', t: "Everybody's got a picture of me with somebody in it. My mom. The crew. Him. You've got a hundred of me with him. I wanted you to have one where it's just me. Even if it's {_the fish_}." },
    { choose: [
      { t: "I like the last one best.", then: [
        { s: 'jihoon', f: 'surprised', t: "...Yeah. I know. That's why I put it last. In case you only looked at three." }
      ] },
      { t: "The fish is very good.", then: [
        { s: 'jihoon', f: 'happy', t: "The fish is my best work. The fish took two goes. The booth lady thought I was having a stroke." }
      ] }
    ] },
    { n: "At midnight the bulb went out, and the red came down, and the string of rain coming off the tin in front of them stopped in the air, a whole curtain of drops hung there a foot from their faces, red, still, like beads on a wire, and the yard behind it went the color of a held breath.", sfx: 'glitch' },
    { n: "Jihoon put a finger out, very slowly, and didn't touch one. He took the finger back. He looked at her instead, in the red, and his face did something she'd only seen it do in the dark." },
    { s: 'jihoon', f: 'neutral', t: "{.Okay. *That's* lighting.}." },
    // CG: eqx-bday-jihoon (in, art batch 224, Dec 4) — a narrow back step under a tin overhang in the red hour, a curtain of rain hanging motionless in front of a boy in a hood and a girl, her face in his hands, a photo booth strip on the step beside them.
    { cg: 'eqx-bday-jihoon' },
    { n: "He kissed her with his hands on either side of her face, the way you'd hold something you'd won from a machine on the fiftieth go and still didn't believe was yours, and she pulled him in by the front of his hoodie, and the step was too narrow for anything and they managed anyway, her knee over his, his back against the door, his mouth on her jaw, her neck, the little hitch in his breath when her cold hand went under his hood to the warm back of his neck. He laughed once against her throat, low, as if somebody had told him a joke he wasn't allowed to repeat. She didn't ask what it was. She knew. It was them." },
    { flag: 'eqx-bday-jihoon-step' },
    { n: "Later, with the hour still hanging, he said into her hair that he knew exactly where everybody was, that was his whole problem, he always knew, and right now Jungwon was asleep at the guesthouse with his alarm set for six, and he hated that he knew it, and he wasn't going to stop knowing it, and he wasn't going to stop being here either, and he didn't know what that made him. She didn't tell him. He didn't want her to. He wanted her to stay exactly where she was, and he didn't say that either, and she felt him not say it." },
    { cg: null },
    { n: "When the rain fell, all of it at once, the hour landing on the yard like applause, he was over the back wall in two moves, hood up, and on the far side he said *happy birthday* through the bricks, too loud, and then *shh*, to himself, and went.", sfx: 'thud' }
  ];

  const LATE_MINJI = [
    { place: 'Iwatodai Dorm · Rooftop', time: 'Late Night', bg: 'iwatodaidorm-roof-night', music: 'night', soft: true },
    { n: "Minji had stayed. Hanni had put it on the clipboard as *sleepover (authorized)*, with a futon in the girls' room and a toothbrush from the konbini still in its packet, and at half past eleven Minji wasn't in the girls' room, she was on the roof, at the rail, with the silver camera up and the little red light on, filming the town in the rain." },
    { n: "She heard the door and didn't turn round. She turned the camera, instead, slowly, the way she turned it on anything she wanted to keep, along the wet rail and the puddles and the stairwell wall until it found Solar in the doorway, and held there.", sfx: 'door-open' },
    { s: 'minji', f: 'neutral', t: "Don't move. You're in good light. You're never in good light. You always stand next to it." },
    { s: 'solar', f: 'neutral', t: "There's no light up here." },
    { s: 'minji', f: 'neutral', t: "There's the town. The town's very flattering. It's doing a lot of work." },
    { n: "She came and stood next to her at the rail. Minji kept filming for a while, the town, the river, the island's lights going out one by one across the black water as the ferries stopped, and then the dark band of the bridge, which she held on longest, and Solar didn't ask why, because she knew whose coat they'd both be looking for on it." },
    { ifFlag: 'eqx-from-runners-minji', then: [
      { n: "The little red light on the front of the camera. The last thing she'd seen in that world was one just like it, steady, still running when everybody else had looked away. Minji knew she knew. She didn't say so. She just angled the camera a little, so the light was where Solar could see it, the way you'd leave a lamp on for someone." }
    ] },
    { s: 'minji', f: 'neutral', t: "I got the candles. All of it. Four minutes something. You look at everybody right after. There's a frame where you've just blown them out and you look round the room at all of us like you're counting." },
    { s: 'minji', f: 'neutral', t: "I'm keeping that one. That's the one I'd keep if they said I could only keep one." },
    { n: "It was eleven fifty-eight. In two minutes the camera would die with everything else, the way it did every night, and she'd stand there with it up anyway, filming nothing, because she couldn't not." },
    { n: "Minji looked at the camera in her hands. At the red light. Then she reached into her jacket pocket and took out the lens cap, the one she never used, that lived in her pocket like a coin, and put it on, and switched the camera off, and let it hang from its strap against her chest.", sfx: 'click' },
    { flag: 'eqx-bday-minji-capped' },
    { s: 'minji', f: 'flustered', t: "Don't. Don't say anything. It's an hour. It's one hour. It's your birthday. {.I'm keeping this one in my head.}." },
    { s: 'minji', f: 'flustered', t: "If I'm bad at it you have to tell me what it looked like after. That's the deal." },
    { n: "The red came down. The rain stopped in the air over the roof and hung there, fine as mist, every drop held in the red like a breath on glass, and the town went dark, and Minji, with nothing in front of her face for the first time since April, looked at her. Just looked. The way she looked at the little screen when she was deciding which frame was the one.", sfx: 'glitch' },
    // CG: eqx-bday-minji (in, art batch 224, Dec 4) — the dorm roof in the red hour, fine rain hanging still in the air, a girl with a capped silver camera hanging against her chest holding another girl's face in both hands, both of them very close, the dead town red behind them.
    { cg: 'eqx-bday-minji' },
    { n: "She put her hands on Solar's face. Cold from the camera, from the rail, and she said *hold still* the way she always said it, and Solar held still, and Minji kissed her, carefully, then not carefully, as if she were trying to get every frame of it with nothing to get it with. Her fingers slid into Solar's hair. Solar's hands found her waist under the jacket, warm through her shirt, and pulled her in, and Minji made a small breathless sound and laughed against her mouth and said *that's illegal*, and didn't stop." },
    { n: "They ended up on the wet gravel against the stairwell wall in Minji's jacket, Minji's head on her shoulder, the hung rain over them, red, and Minji talking very low about what she'd have shot if she'd been shooting: the drop by Solar's ear that caught the red, the shape their breath made, Solar's hand on her knee, which she said would have been a close-up, the whole frame, nothing else in it." },
    { cg: null },
    { choose: [
      { t: "It looked like that. Exactly like that.", then: [
        { s: 'minji', f: 'happy', t: "...Okay. Then I got it. I got it without the camera. That's so stupid. I'm so happy." }
      ] },
      { t: "(Don't tell her. Kiss her so she has to remember it herself.)", then: [
        { n: "She didn't tell her. She turned her head and kissed her instead, slow, so Minji would have to keep that one herself, and Minji understood, and held still for it, and kept it." }
      ] }
    ] },
    { n: "When the rain fell, an hour of it landing all at once like applause, Minji jumped, and laughed, and reached for the camera on instinct, and stopped with her hand on the lens cap, and left it on. They went down at ten past one with their hair soaked. On the futon in the girls' room, before she slept, Minji took the cap off and filmed the ceiling for eleven seconds, and then put it on again, and said that was just so the camera didn't feel left out." }
  ];

  const LATE_SHINJIRO = [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
    { n: "The kitchen at a quarter to twelve was the only room in the building with a light on, the one over the stove, and it smelled of washing-up liquid and burnt sugar and the last of the soup, and Shinjiro was at the sink with his sleeves pushed up doing everybody's plates left-handed, slowly, with his right hand flat on the edge of the counter like a man holding a boat steady.", sfx: 'plate' }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { n: "He knew she was in the doorway. He always knew. He didn't turn round." },
    { s: 'shinjiro', f: 'neutral', t: "...You breathe like you're trying not to. Sit down. There's a thing on the table." },
    { n: "On the table, on a saucer, under an upturned bowl to keep it from Junpei, there was a cake. Small. Square. Perfect, the kind of cake a person makes when they've made a great many and know exactly what they're doing, white, with nothing written on it, and one candle, unlit, standing in the middle." },
    { n: "She knew it. She'd known it for a year. It had been on the front step in a plain white box with no card, and Akihiko had laughed under his breath and said *he'll say he didn't make it*." },
    { s: 'shinjiro', f: 'neutral', t: "Same as last year. I didn't want it on a step this time." },
    { s: 'shinjiro', f: 'neutral', t: "Took me three goes. Hand." },
    { flag: 'eqx-bday-shinji-cake' },
    { ifFlag: 'eqx-from-stay-shinjiro', then: [
      { n: "His right hand, on the counter. The bad one. It had closed on her wrist once, in another spring, on a hospital blanket, and not opened, not even when she started to go. She looked at it, and he saw her look at it, and turned it over on the counter, palm up, for a second, as if to show her it was empty now, and then went back to the plates." }
    ] },
    { choose: [
      { t: "You said you didn't make last year's.", then: [
        { s: 'shinjiro', f: 'neutral', t: "I didn't say anything last year. Aki said I'd say it. I never said it." },
        { s: 'shinjiro', f: 'neutral', t: "...Didn't say I made it either. Don't push it." }
      ] },
      { t: "(Light the candle with the stove lighter.)", then: [
        { n: "She took the long lighter off the hook by the stove and lit the one candle, and the flame stood up straight in the still kitchen air, and he turned off the tap and dried his hands and came and stood across the table from her and looked at it with his arms folded, as if it were a pot he was waiting on.", sfx: 'click' }
      ] }
    ] },
    { s: 'shinjiro', f: 'neutral', t: "Eat it. Before the hour. You don't eat in the red." },
    { n: "So she ate it, at the kitchen table, with a fork, while he finished the plates, and it was so good she had to put the fork down once and look at the window for a second, and he saw her do it and said *tch* and nothing else, which from him was a speech." },
    { n: "At eleven fifty-nine he reached over and turned off the gas under the kettle, because Hanni's rule was nothing on in the red, and the light over the stove, and blew out the candle with one short breath before she could, and then stood there in the dark kitchen, looking at the smoke, which went straight up.", sfx: 'switch' },
    { s: 'shinjiro', f: 'neutral', t: "...{_Didn't go toward the door._} This one." },
    { n: "He'd seen. In the lounge. Nineteen candles, and the smoke off every one of them leaning the same way across the room, toward the front door, with every window shut. He hadn't said anything then. He said it now, to the smoke, in the dark, as if the smoke could hear." },
    { n: "Then the red came down.", sfx: 'glitch' },
    { n: "The window over the sink went the color of a held breath, and the rain stopped in the air outside it and hung there, and the fridge went silent mid-hum, and in the red she could see him: the long shape of him against the counter with his arms folded and his bad hand tucked under his good arm, and his face turned to the window, not looking at it." },
    // CG: eqx-bday-shinjiro (in, art batch 233, Dec 8) — a dark dorm kitchen in the red hour, rain hanging still outside the window over the sink, a tall young man in a beanie leaning back against the counter with a girl standing close in front of him, his bad right hand flat on the small of her back, a small square white cake with one blown-out candle on the table behind them.
    { cg: 'eqx-bday-shinjiro' },
    { s: 'shinjiro', f: 'neutral', t: "Two nights. Saturday." },
    { s: 'solar', f: 'neutral', t: "You're on the rope." },
    { s: 'shinjiro', f: 'neutral', t: "I'm on the rope. Mitsuru says. I can hold a pan. I can hold an Evoker." },
    { s: 'shinjiro', f: 'neutral', t: "...{.C'mere.}." },
    { n: "It wasn't a question. Nothing he said was ever a question. She went anyway. He unfolded his arms and she stepped into the space between them and he put his left hand at the back of her neck and his right, the bad one, flat on the small of her back, where it stayed, she could feel it, trembling a little with the effort of staying, the way it trembled holding a cup for forty seconds, and he held it there anyway, and kissed her." },
    { cg: null },
    { n: "Slow. He did everything slow now, and this he did slowest, his mouth on hers and then on her temple, the side of her face, her jaw, the low rough sound he made when she pressed up into him, both her hands in his coat, the counter at his back and the hung red rain over his shoulder in the window, and the bad hand on her back pressing, once, harder, as if he'd told it to and for once it had listened." },
    { n: "They didn't put the light back on when the hour ended. She sat on the counter by the sink in the dark with her knees either side of him and his forehead on her shoulder and his arms round her, and the rain came down outside all at once, an hour of it landing together like applause, and the fridge started up again with a shudder, and he said, into her shoulder, so low she almost didn't hear it, *you ate*, with no question mark, the way he always said it, and she said *I ate*, and he breathed out like a man setting something down." }
  ];

  const LATE_OPEN = [
    { n: "At twenty past eleven the party did what parties did in Iwatodai this year: it looked at the clock all at once." },
    { n: "The guesthouse lot found their shoes. Hanni stood in the hall with the midnight rota on its clipboard, the birthday rota still on the back of it in three colors of pen, and said *off the street by eleven fifty, I'm not joking, I've never once been joking*, and Jaehyun took the umbrellas out of the stand and handed them round like a man dealing cards, and Koromaru, who'd been out of the paw-print hat since the box and hadn't let anyone put it back on, went and lay down across the front door, the way he'd lain across it every night since April, and put his chin on his paws and watched the dark between the door and the floor." },
    { n: "{_Two more nights._} Nobody said it. Everybody's eyes went to the window once, to where the moon would be behind the rain, a day and a bit short of full. Then Junpei said *okay, okay, who's got the leftover cake, I'm not judging, I'm auditing*, and everybody looked away from the window, and the hall filled up with goodnights." }
  ];

  (window.FEMC_GAME_EVENTS ||= []).push(

  // ── 6/24 early · the house pretending ───────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bday-morning', date: '6/24', slot: 'early', consumes: true, title: 'thursday soup', place: 'Iwatodai Dorm · Dining Room', time: 'Early Morning',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', ken: 'Ken', aigis: 'Aigis', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', haechan: 'Haechan', shinjiro: 'Shinjiro', mitsuru: 'Mitsuru', akihiko: 'Akihiko', fuuka: 'Fuuka' },
    scene: [
    { place: 'Iwatodai Dorm · Her Room', time: 'Early Morning', bg: 'solar-dormroom-day', music: 'dorm' },
    { n: "She knew what day it was before she opened her eyes. That was new." },
    { n: "Last year she'd woken up on the twenty-fourth of June the way she'd woken up on every other day of that year, with nothing behind her but April, and gone down to breakfast and found the whole dorm being normal at her so hard the air hummed. This year she woke up with three lives' worth of the twenty-fourth stacked behind her eyes like plates, a dress laid out on a bed in Manhattan, a pot on a stove in Incheon at four in the morning, a cake from a gas station on a dashboard on the road out of Seoul, and lay there under the sound of the rain, eleventh day of it, and let herself have them for a minute before she got up." },
    { n: "There was a card under her door. Red paper, heavy, folded once, the red of a room that didn't exist, and on it in a round, delighted hand:", sfx: 'page' },
    { n: "*The Room notes that you are nineteen today. It noted eighteen last year from rather a distance, which it regrets; this year it is paying attention. My brother asks me to add that he would like to know, at some point, what a cake is for. I've told him it's for being glad someone was born. He's thinking about it. Many happy returns. Do mind the doors. E.*" },
    { n: "She read it twice and put it in the back of her handbook with last year's sticky note, and went down." },
    { place: 'Iwatodai Dorm · Dining Room', time: 'Early Morning', bg: 'iwatodaidorm-diningroom', soft: true },
    { n: "The calendar by the kitchen door was gone. Not the calendar. The page. June had been taken down off its nail, and July was showing, early, with a picture of a lighthouse, and the nail stuck out of the wall over it with nothing on it at all, like a mouth that had been told to keep quiet." },
    { n: "Somebody had drawn a small red circle round Thursday on Tuesday night. She knew whose pen. She looked at the nail and then at the table, and the table looked at its rice." },
    { n: "Everybody was there. That was the first thing wrong. Akihiko was never at breakfast; Akihiko was on the river at six with the stopwatch. Shinjiro was never at breakfast; Shinjiro ate standing up at the stove at five and left the pot to soak. Hanni had a cardigan on over her uniform and was holding her coffee with her sleeve and humming, which she did when she was lying. Hyein had her school bag on her lap under the table with both arms round it like a hostage. Ken was wearing a shirt with a collar." },
    { n: "And Koromaru, on the mat by the front door where he'd slept every night since April, was not wearing a party hat. She knew he wasn't, because the party hat, a paper cone with paw prints on it, was sticking out of the top of Junpei's school bag on the chair by the door, where Junpei had very obviously put it on his way down and very obviously forgotten." },
    { s: 'junpei', f: 'happy', t: "Morning! Morning, everybody. Morning to all residents equally. Nobody in particular. Just a very normal amount of morning." },
    { s: 'yukari', f: 'serious', t: "Junpei." },
    { s: 'junpei', f: 'neutral', t: "What? I'm being normal. I'm being so normal. Look at this rice. Is that normal rice or what." },
    { n: "Then there was the soup." },
    { n: "It was on the stove in the big pot, the good one, with the lid on and a towel over the lid and a tea towel over the towel, as if somebody had tried to hide it and then lost their nerve halfway, and the whole kitchen smelled of it: sea and sesame and garlic, a great deal of garlic, a smell that went straight past her nose and into some room in her chest she hadn't been in since February. Seaweed soup. At seven in the morning. In Iwatodai." },
    { n: "Haechan was at the end of the table with his chin on his fist and his eyes shut, apparently asleep, in a hoodie that smelled of sesame oil from three seats away. Shinjiro was beside the stove with his arms folded, a smear of something white across the cuff of his sleeve." },
    { n: "Her heart did something hard and quick before she could stop it. {!White on a cuff!}. Since April that had meant one thing, the thing on the inside of the front door handle that nobody in this building had put there, and her body went cold all down one side before her head caught up and told it: rice flour. Cake flour. He'd been baking. It was only baking. She made herself breathe out. He saw her look at his sleeve, and looked at it himself, and pushed it up without a word, and his face didn't change, but he didn't take his eyes off her for a while after that." },
    { s: 'ken', f: 'neutral', t: "What's the soup? I didn't know we were having soup. It smells like the beach." },
    { s: 'junpei', f: 'happy', t: "That's, uh. That's Thursday soup. It's a Thursday thing. Very traditional. For Thursdays." },
    { s: 'aigis', f: 'neutral', t: "It is miyeokguk. Korean seaweed soup. It is eaten on the morning of a person's birthday, in memory of the soup their mother ate after—" },
    { n: "Hanni put her hand over Aigis's mouth. Gently, without looking, and without stopping humming, the way you'd put a lid on a pot that was about to boil over. Aigis blinked above her fingers. Yunjin made a sound into her rice that she turned into a cough, and then into a much worse cough, and Hyein hit her on the back very hard and for slightly too long." },
    { s: 'hanni', f: 'neutral', t: "Thursday soup. Like Junpei said. Aigis is thinking of a different soup." },
    { s: 'aigis', f: 'neutral', t: "...I am thinking of a different soup." },
    { n: "At the end of the table Haechan's eyes stayed shut, and the corner of his mouth went up a quarter of an inch, and stayed there." },
    { n: "So that was where she was. Nineteen, at a table full of people and a dog, every one of them but her in on it for weeks, every one of them terrible at this, and every one of them trying so hard to give her a surprise she'd already had once that she could feel it in the room, the effort, warm, like standing near an oven." }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { choose: [
      { t: "(Don't let on. Let them have it. Say good morning like it's Thursday.)", flag: 'eqx-bday-played-along', then: [
        { n: "She put her face on. The one she'd worn into a hundred rooms, bright and easy, the one that knew exactly what everybody needed it to be, and for once it wasn't a lie, it was a present, and she gave it to them. She said good morning like it was any Thursday. She asked Junpei what was traditional about Thursdays and let him explain for four whole minutes. She said the soup smelled nice and didn't ask who'd made it." },
        { n: "Under the table Hyein's arms loosened round her bag by about an inch. Mitsuru, at the head of the table, closed her eyes briefly, the way she did in the command room when a reading came in better than she'd hoped." }
      ] },
      { t: "Junpei. It's my birthday.", flag: 'eqx-bday-said-it', then: [
        { s: 'junpei', f: 'surprised', t: "{^SHE KNOWS.^} Abort. ABORT. Senpai, she knows, it's over, they got to her—", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
        { s: 'yukari', f: 'neutral', t: "Of course she knows, she's nineteen, not new. Last year she didn't know. This year she has three of them." },
        { s: 'hanni', f: 'serious', t: "Okay. Okay. She knows *what day it is*. She doesn't know *anything else*. Nobody say anything else. Everybody eat." },
        { n: "Everybody ate. Very fast, in total silence, like a table of people in a film about a bank job, and Solar ate with them and didn't stop smiling once, and that wasn't her face for anybody. It was just hers." }
      ] },
      { t: "(Get up and serve yourself a bowl of the soup. Then a second one.)", flag: 'eqx-bday-two-bowls', then: [
        { n: "She got up and took the towels off the lid, and the tea towel, and ladled out a bowl, and sat back down and ate it, all of it, in front of everybody, and it had too much garlic in it. Exactly too much. The way it always had, on a stove in another country, made by a man who wasn't a cook and was up at four anyway every year because that was the hour she'd come.", sfx: 'pot' },
        { n: "Then she got up and had a second bowl, so he'd see. Not the man at the stove in Incheon. The one at the end of this table with his eyes shut." },
        { n: "He opened them. Just for a second. Then shut them again, and put his face in his folded arms on the table, and stayed like that until it was time for school, and Shinjiro, by the stove, unfolded his own arms and filled the pot back up with hot water to soak and said *tch*, very quietly, to the pot." }
      ] }
    ] },
    { s: 'mitsuru', f: 'neutral', t: "Solar. I'd like you home by seven this evening, if it's convenient. There's a household matter." },
    { s: 'solar', f: 'neutral', t: "You said that last year." },
    { s: 'mitsuru', f: 'neutral', t: "...I'm aware. I'm told I'm a creature of habit. I've decided to be one on purpose." },
    { n: "Akihiko, who had not been on the river at six, got up from the table and went to the umbrella stand by the front door, where a paper bag was sitting among the dripping konbini umbrellas like contraband, and moved it about four inches to the left, behind Junpei's broken one, as if four inches made all the difference, and came back, and sat down, and looked at his bowl.", sfx: 'bag' },
    { s: 'akihiko', f: 'neutral', t: "...It's raining. Rain's weird." },
    { n: "He'd said that last year too, word for word. She was almost sure he knew." }
  ] },

  // ── 6/24 lunch · 3-F ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bday-lunch', date: '6/24', slot: 'lunch', consumes: true, title: 'three languages', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', aigis: 'Aigis', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', haechan: 'Haechan' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'school' },
    { n: "3-F held out until the lunch bell, which, for 3-F, was a record." },
    { n: "The morning had been a long exercise in nine people being careful. Junpei had not said anything all through Classics, which was so unusual that the teacher asked him if he was unwell. Minji's camera, which normally sat on the corner of her desk with its little red light on like a pet, had been in her desk all morning with the drawer shut, and twice Solar had seen her open the drawer an inch and look in at it and shut it again, the way you'd check on something sleeping. Fuuka had a list in her pencil case and kept crossing things off it under her hand. And Haechan, in the seat behind hers by the window, had spent all four periods asleep with his face in the crook of his arm, as a courtesy to an elder, which was the only thing about the day that was normal." },
    { n: "Then the bell went, and the teacher left, and Kondo from the front row, who had traded Haechan his seat in April and had been, ever since, the class's self-appointed ambassador to the exchange students, stood up on his chair.", sfx: 'bell' },
    { n: "Somebody had told him. She found out later it was Junpei, at eight fifteen, at the shoe lockers, in what Junpei described as *a moment of weakness* and Yukari described as *the entire point of Junpei*." },
    { n: "Kondo cleared his throat. Thirty-one people looked up from their lunch boxes. And Kondo, with no warning at all, in a loud flat tuneless voice like a man reading a fire drill, started to sing." },
    { n: "In Japanese. *Happy birthday to you.* The whole room picked it up on the second line, the way a room does, raggedly, thirty voices finding the tune at thirty different places, and somebody at the back banged the beat on a desk.", sfx: 'thud' },
    { n: "Hanni came in on the third line in English, loud, conducting with a chopstick. Hyein came in under her in Korean, *saengil chukha hamnida*, the way it was sung at every birthday party she'd ever been dragged to, and Minji came in on that too, and the two of them leaned their heads together and sang it at Solar across two desks like a threat." },
    { n: "And behind her, {|}Haechan woke up." },
    { n: "He didn't lift his head off his arm. He just sang. Both of them. The English line and the Korean line, one and then the other and then, somehow, on the last *happy birthday*, both at once, the English in the front of his mouth and the Korean in the back of it, a harmony with himself, low, perfectly in tune, so that for a second the whole ragged room had a floor under it." },
    { n: "Three languages. Thirty-odd voices. Nobody could have planned it and nobody had. It sounded, she thought, sitting in the middle of it with her lunch box open and her face going hot from the neck up, exactly like the inside of her own head." },
    { choose: [
      { t: "(Stand up. Bow to the room. Let them see your face.)", flag: 'eqx-bday-lunch-stood', then: [
        { n: "She stood up. She did it before she'd decided to, and bowed, the proper deep bow, to the whole of 3-F, and they cheered as if she'd scored something, and Kondo got down off his chair looking enormously relieved to have survived it, and when she came up out of the bow her face was doing something she couldn't stop and didn't try to." },
        { n: "Minji's drawer was open. The little red light was on. She hadn't been able to help it. She mouthed *sorry* across the desks, and didn't look sorry at all." }
      ] },
      { t: "(Put your head down on the desk and laugh into your arms.)", flag: 'eqx-bday-lunch-hid', then: [
        { n: "She put her head down on the desk, on her arms, and laughed into them, helplessly, the way she hadn't laughed since she couldn't remember, and the room took that as a yes and sang the whole thing again from the top, louder, and Haechan behind her reached forward over her desk without looking and put his hand flat on the back of her head, once, briefly, and took it away." }
      ] }
    ] },
    { s: 'yukari', f: 'neutral', t: "Okay. Well. Now the whole school knows. Thanks, Junpei." },
    { s: 'junpei', f: 'flustered', t: "Kondo told the whole school! I told *Kondo*! That's one guy! I can't be held responsible for Kondo!" },
    { s: 'hanni', f: 'serious', t: "Nobody say anything about tonight. Tonight is a normal Thursday. Kondo, you're sweet, sit down, you're not invited." },
    { s: 'aigis', f: 'happy', t: "Happy birthday, Solar. I have been told I may say it now. I counted the voices. Thirty-four. Three of them were in Korean, and one of them was in Korean twice." },
    { place: 'Gekkoukan High · Rooftop', time: 'Lunchtime', bg: 'rooftop-day', soft: true },
    { n: "He was in his corner of the roof by the time she got there, under the overhang of the stairwell where the rain didn't reach, with his back against the wall and two cans of corn soup from the machine on the landing, one in each hand." },
    { n: "He held one out without looking. She held it till it was just warm and gave it back. He drank it. That was the system, and they'd been doing it since April, and today he didn't drink it. He held it in both hands and looked at the rain.", sfx: 'can' },
    { s: 'haechan', f: 'neutral', t: "Too much garlic. In the soup. I know. I did it on purpose. That's how he made it." },
    { n: "He said it in Korean, the low careful Korean of the other house, and she knew which he: not this one, the other one, the one in a house in Incheon where nobody ran on the stairs, who'd been at that table every twenty-fourth of June for years with a bowl in front of him, watching a man who wasn't a cook stand at the stove at four in the morning because that was the hour she'd come." },
    { s: 'haechan', f: 'neutral', t: "Shinjiro wanted to fix it. I wouldn't let him. He said it was a crime. I said it was a tradition. He said those were the same thing in his experience." },
    { s: 'haechan', f: 'neutral', t: "And I was first. Last night. Eleven fifty-eight. I'm saying it now because Jungwon's going to tell you he was first, because he waited till six like a gentleman, and I need it on the record that {_gentlemen lose_}." },
    ...byImport({
      rh: [{ s: 'haechan', f: 'serious', t: "Last thing I had of you over there was Fifth Avenue going see-through in my hands. So you'll forgive me for wanting to be first at something. I was last at that." }],
      sh: [{ s: 'haechan', f: 'serious', t: "Last time, over there, I counted you from the stairs with the lights off. Your father's rule. Every night till you weren't there to count. Today I counted you in daylight. Twice. Don't tell anyone." }],
      r: [{ s: 'haechan', f: 'neutral', t: "Somebody else was holding your hands at the end, over there. Fine. He can have the end. Ends are overrated, ask anyone who's sat through one. I've got eleven fifty-eight, the soup and this roof. I'd check his work, though. He was holding them wrong." }], // Dec 23 2026 (Kat: Haechan secure, needles the rival)
      s: [{ s: 'haechan', f: 'neutral', t: "In that house I was always down the hall. You never needed me to come in. I made the soup so I'd be in the kitchen for once." }],
      h: [{ s: 'haechan', f: 'neutral', t: "I stayed out of Seoul. I said I would. You had a whole birthday there without me in it and it was fine. This one I'm in. Just this one. I'm taking it." }],
      stay: [{ s: 'haechan', f: 'neutral', t: "You were in this exact building and you still went. So this morning I checked the building. Twice. You were in it. Both times." }],
      true: [{ s: 'haechan', f: 'neutral', t: "You were in three places and then none. Today you're in one. On a roof. With soup in you. One's my favorite number." }], // Dec 13 2026 (Kat's answers) (American spelling)
      none: [{ s: 'haechan', f: 'neutral', t: "You were gone. Now you've got a birthday. I'm counting that as proof. Audio guys like proof." }]
    }),
    { s: 'haechan', f: 'neutral', t: "Last June I wasn't here. Everybody downstairs has the leaning cake. I've got nothing. I was somewhere else, not knowing which way to look." },
    { choose: [
      { t: "You were first.", flag: 'eqx-bday-hc-first', then: [
        { s: 'haechan', f: 'smirk', t: "Thank you. Finally. Justice. Put it on a plaque." },
        { s: 'haechan', f: 'neutral', t: "...I'll take last too, if it's going. I'm not fussy. I'll take any of the ends." }
      ] },
      { t: "Where's my present?", then: [
        { s: 'haechan', f: 'smirk', t: "Later. It's not a daytime present. It's a night present. Don't make that face, it's not that kind of night present. It's paper." }
      ] },
      { t: "(Take the can out of his hands. Hold it till it's warm. Give it back.)", then: [
        { n: "She took the can out of his hands and held it, though it was already warm, and gave it back, and he looked at it and then at her and drank it in one go, the whole thing, as if he'd been waiting for permission, and crushed it in his fist and said *okay*, which meant something she was going to think about all afternoon.", sfx: 'can' }
      ] }
    ] },
    { n: "The bell went downstairs. He stood up and held his hand down to her, and she took it, and he pulled her up and let go a second later than he needed to, and they went down into the noise of the stairwell, where somebody from 3-C she'd never spoken to in her life said *happy birthday, Solar-san* on the landing, and somebody else said it on the next one, and by the bottom of the stairs it had become a sort of weather, and he walked beside her through it with his hands in his pockets, humming the harmony, very quietly, to nobody.", sfx: 'bell' }
  ] },

  // ── 6/24 evening · the party ────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bday-party', date: '6/24', slot: 'evening', consumes: true, title: 'the second time', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', aigis: 'Aigis', ken: 'Ken', mitsuru: 'Mitsuru', akihiko: 'Akihiko', shinjiro: 'Shinjiro',
      haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', minji: 'Minji', jaehyun: 'Jaehyun', jungwon: 'Jungwon', jihoon: 'Jihoon', cherry: 'Cherry' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-rain', music: 'dorm' },
    { n: "The lounge was dark when she came in at seven. Not off. Dark, deliberately, every lamp out and the curtains drawn against the rain, and she stood in the doorway with her wet umbrella dripping on the mat exactly where she'd stood a year ago, and her hand didn't go to her pocket for an Evoker this time. It went to the light switch, and stopped there, an inch off it, and waited.", sfx: 'drip' },
    { n: "She could hear them. Of course she could. Twenty breaths held in one room in the dark is a sound, a big soft pressure like the moment before a wave, and somewhere in it somebody was whispering *is that her, is that her*, and somebody else was whispering *Junpei, if you set that off early again I will end you*, and Koromaru's tail was going against the leg of a chair, thump, thump, thump, the way it had last year, the way it would have in any year, because Koromaru had never once in his life been able to keep a secret with his tail." },
    { n: "She remembered last year so clearly it was like standing in two rooms. A cake that leaned. *...It's my birthday?* The lounge going quiet. The only other line on the form." },
    { n: "This year she knew. This year she had nineteen of them, three times over, and she stood in the dark with her hand by the switch and gave them one more second of not knowing she knew, because they'd worked so hard on it, and because it was the last second of anything that would be this simple all year, and she could feel that too, somewhere under her ribs, the way you feel weather coming." },
    { n: "Then somebody hissed *NOW*, and somebody else said *I KNOW*, in a voice that turned out to be Mitsuru's, and the lights came on.", sfx: 'switch' },
    { bg: 'eqx-dorm-livingroom-birthday', music: 'joy' },
    // BG: eqx-dorm-livingroom-birthday — the Iwatodai Dorm lounge decorated for a birthday at night in the rain: paper streamers, a hand-painted banner, balloons in four colors, a long table of food, far too many people's shoes by the door, a dog in a party hat. (In: art batch 202.)
    // CG: eqx-bday-surprise — a crowded dorm lounge the instant the lights come on, a girl in a wet school uniform in the doorway, twenty people shouting at once, streamers in the air, one party popper going off early onto a girl in pink, a silver-haired young man holding out a cake with nineteen lit candles, a white dog in a paw-print party hat.
    { cg: 'eqx-bday-surprise' },
    { s: 'junpei', f: 'happy', t: "{^HAPPY BIRTHDAY!^}" },
    { n: "All of them. Everyone. Junpei with a party popper he'd set off half a second early, so that the streamers landed on Yukari, again, in exactly the same place, and Yukari standing there with pink paper in her hair saying *every year, every single year* in a voice that was trying very hard to be furious and failing. Hanni on the arm of the sofa with a clipboard, actually conducting. Hyein next to her clapping over her head. Minji on the stairs with the silver camera up and the little red light on, shooting all of it through the banister." },
    { n: "Jaehyun by the window in his good shirt, the one their mother would have called *nice*, with his hands in his pockets and his jaw set the way it got when he was trying not to have a face. Yunjin on the floor by the coffee table yelling *WIFEY* over everyone, and Cherry beside her yelling it too, because Cherry would yell anything if somebody else was already yelling it. Jihoon on the back of the sofa with a party horn in his mouth going *frrrp* at the wrong moments, and Jungwon beside the sofa, very upright in his blazer, applauding in a measured way exactly like Mitsuru, who was applauding in a measured way exactly like Mitsuru." },
    { n: "Ken, holding Koromaru's collar with both hands while Koromaru tried to get to her through four people's legs, in the paw-print party hat Junpei had kept in a drawer for a year, tail going like a flag. Aigis beside Ken, holding up a hand-painted banner by one end. Fuuka holding the other. It said *HAPPY BIRTHDAY SOLAR* in three alphabets, with the Korean done by Hyein and the Japanese done by Fuuka and the English done by Junpei, which was why the English sloped." },
    { n: "And in the middle of it, Akihiko, holding the cake out in both hands with every candle already lit, with tremendous seriousness, as if he'd been put in charge of a detonation for the second year running. It didn't lean. Behind him, in the kitchen doorway, with a tea towel over his shoulder and his bad hand in his coat pocket, Shinjiro, who had been on a hospital ward a month ago and was not, now, and was watching the cake, not her, the way he watched a pot." }, // Dec 13 2026 (review) (last June he left the cake on the step; the ward was April-May)
    { n: "And in the corner by the stereo, Haechan, with one hand still on the volume knob where he'd put the music in at exactly the right moment, under the shouting, so nobody had noticed it start. He wasn't shouting. He was looking at her. Counting, she thought. One. One's his favorite number." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { cg: null },
    { choose: [
      { t: "...It's my birthday?", then: [
        { n: "She said it in exactly the voice she'd said it in last year, on purpose, word for word, with her wet umbrella in her hand." },
        { n: "For one second the lounge went quiet the way it had last year. Then Junpei made a noise like a kettle. Yukari put her face in her hands. Akihiko laughed out loud, so suddenly the candles leaned, and Fuuka grabbed for the plate. Mitsuru said *oh, honestly* in a voice that wobbled. And everybody who hadn't been here last year looked at everybody who had, completely lost, and Hanni said *what, what, what's funny, what did we miss*, and Junpei put an arm round her and said *you had to be there, you had to be there, it was so sad, it was the saddest thing I ever saw, oh my God she's evil*, and wiped his eyes." }
      ] },
      { t: "I know. I've known since five this morning. I could smell the soup.", then: [
        { s: 'haechan', f: 'smirk', t: "Five-fifteen. Get it right. I'm not taking credit for fifteen minutes I didn't work." },
        { s: 'yukari', f: 'neutral', t: "We know you know. We've known you knew since breakfast. That's not the point. The point is the lights." },
        { s: 'hanni', f: 'happy', t: "The lights were the whole budget." }
      ] },
      { t: "(Don't say anything. Just look at all of them. There are so many.)", then: [
        { n: "She didn't say anything. She stood in the doorway and looked at them. Last year this room had held six people and a dog, and she'd thought it was the fullest room she'd ever been in. Tonight there were people on the stairs. There were people on the back of the sofa. There were three different cities' worth of people in it, and every one of them had come down a rope after her, and there was nowhere to put her eyes that didn't land on someone." },
        { n: "Fuuka said, very gently, *Solar-chan, the candles*, and she came back to herself, and found her face was wet, which was the rain, probably, off her hair." }
      ] }
    ] },
    { s: 'akihiko', f: 'neutral', t: "Nineteen. Fuuka counted them twice. Make a wish. I've been holding this for eleven minutes." },
    { s: 'fuuka', f: 'happy', t: "It's attempt two! Only two! Shinjiro-senpai helped. He did the sponge and I did the icing and he said my icing was *fine*, which he says is very high praise. Nothing's in a bag behind the dorm this year. The crows are going to be so disappointed." },
    { flag: 'eqx-bday-gift-fuuka' },
    { n: "She stood in front of the cake. Nineteen small flames, standing straight up. The room went quiet around them, the way rooms did, a houseful of people holding still for one person, and she closed her eyes." }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { n: "Last year she'd wished for everyone in the room. It had been the only wish she had that was entirely hers. This year the room was twice as full, and she reached for the wish the way you reach for a stair in the dark, and the word that came up first, before she could stop it, wasn't hers at all. It was a small word. It was the word the whole town had started saying to each other at doorways without noticing. It came up in her mouth sweet and easy, the way the right answer comes, the answer everybody wants. *Stay.*" },
    { n: "She held her breath over the candles with her eyes shut, and didn't let it out yet." },
    { choose: [
      { t: "(Wish for everyone in this room. Just that. The same as last year.)", flag: 'eqx-bday-wish-room', then: [
        { n: "She put the small sweet word down, the way you'd put down a cup somebody handed you that you hadn't asked for, and wished for them instead. Everyone in the room. The same wish as last year, a size bigger. It was still the only wish that was all hers." }
      ] },
      { t: "(Wish that every one of them gets home.)", flag: 'eqx-bday-wish-home', then: [
        { n: "She pushed the small sweet word away and wished the opposite of it, hard, with her whole chest: that every one of them got home. Every person in this room, to their own door, whichever one it was, whenever it was. It hurt to wish. She did it anyway." }
      ] },
      { t: "(Wish that whatever happens, it's theirs to choose.)", flag: 'eqx-bday-wish-mine', then: [
        { n: "She looked at the small sweet word for a long second in the dark behind her eyes, and didn't take it. She wished instead that whatever happened to any of them this year, here or home or anywhere, they'd get to choose it themselves. It wasn't a very birthday sort of wish. It felt like the truest thing she'd ever thought." }
      ] },
      { t: "(Don't wish for anything. Blow anyway.)", flag: 'eqx-bday-wish-none', then: [
        { n: "She didn't wish for anything. She kept the space empty, the way she had last year, and this year it took effort, because something kept trying to fill it. She held it empty with her whole will, like holding a door shut, and blew into it." }
      ] }
    ] },
    { n: "She blew. Every candle went out at once, and they cheered like she'd won something, and Junpei set off his second popper and it landed on Yukari." },
    { n: "Nineteen threads of smoke went up off the cake into the warm room. And then, all together, as if a draft had caught them, they {!leaned!}. All nineteen, the same way, across the lounge, past the sofa, low over the heads of the people on the floor, toward the hall and the front door, where Koromaru had stopped wagging." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Every window was shut. Hanni had checked them at six fifty-five. She'd checked them again at six fifty-eight. Solar watched Hanni see the smoke, and watched her eyes go to the windows, one, two, three, and come back, and watched her decide, with her whole face, not to say anything, because it was a birthday." },
    { n: "Shinjiro, in the kitchen doorway, had seen it too. He didn't say anything either. He went and stood in the hall for a minute with his back to the room, between the smoke and the door, until it thinned and went, and then came back and took the cake off Akihiko and cut it, left-handed, into twenty pieces exactly the same size.", sfx: 'slice' },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'eqx-dorm-livingroom-birthday', soft: true },
    { n: "The cake was very good. It was better than very good, and Fuuka watched everyone eat it with her hands clasped under her chin like a woman watching a rocket launch, and Shinjiro ate none of it and pretended not to watch either." },
    { n: "Rio and Saori came for an hour, wet from the walk, with a book wrapped in newspaper and a tin of the good biscuits from the tennis club, and Saori sat on the stairs next to Minji and was filmed eating a biscuit and didn't seem to mind. Somebody put music on. Somebody else turned it up. Haechan turned it back down to exactly where he'd had it, without looking up from what he was doing, which was arguing with Jihoon about whether a party horn counted as an instrument." },
    { n: "It was Ken who asked. He'd been sitting cross-legged on the floor by the coffee table with his plate on his knee, looking round at all of them, the lounge too full to see the carpet, and he said it the way he said things, straight, as if it were a question for a teacher." },
    { s: 'ken', f: 'neutral', t: "What was it like? Her birthday. At home. Your homes, I mean. I've only got one home. I want to know what the other ones did." },
    { n: "The room went quieter. Not silent. The particular quiet of people who had been asked something they'd been not thinking about all evening." },
    { n: "Jaehyun answered first. Of course he did. He was the oldest, and he'd been at every one of them, and he'd never in his life let a question sit in a room unanswered when it was his to take." },
    { s: 'jaehyun', f: 'neutral', t: "New York. Dad's office booked a table. Same place every year, Saturday after, eight o'clock. He'd call from the car to say he was running late. Mom picked the dress. Mom always picked the dress." },
    { s: 'jaehyun', f: 'neutral', t: "She'd wear it once. Then she'd go out after in jeans with her friends and come home at four and I'd let her in the back so the doorman wouldn't tell. That was my present. Every year. Not telling." },
    { n: "Then Yunjin, from the floor, with her chin on her knees." },
    { s: 'yunjin', f: 'neutral', t: "Incheon. Her appa made the soup himself. Every year. He can't cook. He'd get up at four because that's when she came, four in the morning, at the bottom of the tide, he tells everybody, he tells people at the fish market, he'd tell you. Too much garlic. Every year." },
    { ifFlag: 'eqx-bday-two-bowls', then: [
      { s: 'yunjin', f: 'neutral', t: "She'd have two bowls. So he'd see. She had two bowls this morning. I saw." }
    ], else: [
      { s: 'yunjin', f: 'neutral', t: "She'd have two bowls. So he'd see." }
    ] },
    { n: "She stopped. Something had gone across her face at *the bottom of the tide*, and Solar knew what it was, because Yunjin had been standing at the laundry window at midnight for a week watching the water in the red stop halfway down the mud like a wall of glass, and Saturday was two days off." },
    { n: "Then Cherry, because somebody had to, because Cherry had never in her life let a silence get comfortable." },
    { s: 'cherry', f: 'happy', t: "Seoul. Her mom and dad were always on the road for something, every June, it's like a curse, so one year her mom bought a cake at a gas station off the expressway and they ate it in the car with their hands. It was the worst cake I've ever heard of. It had a cartoon on it. She talked about it for a whole semester like it was a wedding." },
    { s: 'cherry', f: 'neutral', t: "Her mom still apologizes for it. Every year. *A real one this time, not the gas station one.* Every single year." },
    { n: "And then nobody said anything." },
    { n: "Because it was the twenty-fourth of June there too. In New York, in Incheon, in Seoul. Whatever day it was at home, whatever year, wherever the clocks had got to while they were here, somewhere a man had booked a table for a girl who wasn't there to wear the dress. Somewhere a man who couldn't cook had got up at four. Somewhere a woman had promised a real cake this time. And every one of the people in this room who'd been at one of those tables had followed her down a rope and left an empty chair at it, and they all knew it, and they'd all been not thinking about it, very hard, all day, for her." },
    { n: "Haechan hadn't said anything. Neither had Jungwon. They had two of those tables each. They sat on opposite sides of the room and looked at their plates, and didn't, in front of everyone, say a word about either, and Solar understood that the soup at seven in the morning had been Haechan saying it the only way he could say it in front of a room, and that Jungwon's text at six, which had said nothing but *happy birthday* and *I waited until six*, had been Jungwon saying it too." },
    { n: "She felt her face start to do the thing. The bright easy thing. The face that knew exactly how to be what a room needed, which was what she'd been for three families for nineteen years, and it came up, ready, the way it always did, like a hand going up to catch something." },
    { n: "She let it drop." },
    { n: "She didn't make the room okay. She sat on the arm of the sofa in the middle of all of them with cake on her plate and her eyes stinging, and let them see that it wasn't, for a minute. And nobody fixed it. Jaehyun came and stood beside her, not touching, a half step off her shoulder, the way he'd stood beside her at every one of those tables. Yunjin put her head against Solar's knee. Hanni put the clipboard down." },
    { s: 'ken', f: 'sad', t: "...I'm sorry. I shouldn't have asked." },
    { s: 'solar', f: 'neutral', t: "No. I'm glad you did. I wanted to hear it. I wanted somebody to say it out loud." },
    { n: "Ken looked at her for a long time, the way he looked at things he was filing. Then he nodded, once, and got up, and went and got her a second piece of cake without asking, and put it on her plate, and sat back down, which was, she thought later, the most correct thing anyone did all night.", sfx: 'plate' },
    { place: 'Iwatodai Dorm · Front Step', time: 'Evening', bg: 'iwatodaidorm-front-night', soft: true },
    { n: "It was Junpei who found the box. He'd gone out to take the rubbish down to the bins at the end of the street, because the bags by the kitchen door were bursting with paper plates, and he came back up the steps two seconds later without the rubbish, holding something white in both hands." },
    { n: "A box. Wrapped in a square of cloth, a furoshiki, cream with a pattern of small orange persimmons, knotted on top in a neat double bow, and dry. The rain was coming down on the steps hard enough to bounce, and {!the cloth was dry!}." },
    { s: 'junpei', f: 'happy', t: "Senpai! Senpai, it's happening again! The box on the step! Same as last year! Somebody's secret cake!" },
    { n: "Akihiko laughed under his breath, the way he had a year ago, and opened his mouth to say what he'd said a year ago, *he'll say he didn't make it*, and turned round to say it to the man it was about." },
    { n: "Shinjiro was standing in the kitchen doorway behind him with a tea towel in his hand." },
    { s: 'shinjiro', f: 'neutral', t: "...{_That's not mine_}." },
    { n: "The laugh went out of Akihiko's face like a lamp." },
    { n: "Junpei undid the knot. Inside the cloth, a lacquered box, and inside the box, on a bed of white paper, a round white rice cake the size of a dinner plate. Steamed. Perfectly smooth. Perfectly white, the white of new snow, with nothing on it at all: no writing, no candle, no name. It was still warm. The steam came up off it into the cold of the hall and smelled of rice and of something sweet underneath, sweet in the wrong place, at the back.", sfx: 'cloth' },
    // CG: eqx-bday-oka-box — a dorm's front hall at night, rain bouncing on the steps beyond the open door, a boy in a cap holding out an open lacquered box with a perfectly round white steamed rice cake in it, steam rising, a cream cloth printed with small persimmons falling open around it; behind him a tall young man in a coat with a tea towel in his hand, very still, and a white dog with its hackles up.
    { cg: 'eqx-bday-oka-box' },
    { s: 'jungwon', f: 'serious', t: "...That's baekseolgi. It's what you make for a child's first birthday. The hundredth day. The first year. White, so the child {_stays_}—" },
    { n: "He stopped. He stopped exactly the way a man stops on a stair that isn't there. *Pure*, he finished, quietly, which was the word, and wasn't the word he'd been about to say." },
    { n: "Down at the bottom of the dorm street, under the streetlamp by the corner, there was a woman in an apron, standing in the rain. No umbrella. White cotton gloves, held in front of her, one over the other, the way you'd hold them at a funeral or a wedding. She was too far off to see her face. She raised one gloved hand, slowly, and waved. Up at the house. Up at the lit doorway and the girl in it.", sfx: 'glitch' },
    { n: "Then a bus went past at the bottom of the hill and threw up a sheet of water, and when it had gone the corner was empty, and the lamp was shining on the wet road and nothing else." },
    { n: "Koromaru was in the doorway. Not in the hat anymore. Ken had his collar in both hands and was leaning back on it with his whole weight. Koromaru wasn't pulling. He was standing across the threshold with his legs set and his hackles up all down his back in a white ridge, looking at the box in Junpei's hands, and making a sound low in his chest that Solar had heard him make exactly once before, at a corner by the post office, at the top of the river road." },
    { cg: null },
    { s: 'hyein', f: 'happy', t: "Oh, it's Mrs. Oka. It's from Mrs. Oka. That's so sweet. How did she know? Did somebody tell her?" },
    { n: "Hyein said it the way Hyein said everything about Mrs. Oka, warm, without a thought, because Mrs. Oka had laid her a place at that table in April before anybody had answered the phone, and remembered how she took her tea." },
    { s: 'mitsuru', f: 'serious', t: "...{.I didn't tell her.}." },
    { n: "Mitsuru said it to nobody. Quietly. The way she read out a number in the command room that she'd have liked to be wrong." },
    { s: 'aigis', f: 'neutral', t: "The temperature at its center is {!thirty-seven degrees!}. It has not cooled since Junpei-san opened it. I would like to take that reading again later." },
    { n: "Nobody answered that. Junpei looked down at the warm white thing in his hands as if it had said something to him." },
    { choose: [
      { t: "(Take a piece. It's a present. She's been nothing but kind.)", flag: 'eqx-bday-oka-ate', then: [
        { n: "She took a piece. She broke it off the edge with her fingers, and it was soft and warm and gave like bread, and she ate it, standing in the hall, because it was a present, and somebody had made it for her, and Mrs. Oka had been nothing but kind since April, and that was what you did." },
        { n: "It was very good. It was so good she wanted another piece the second she'd swallowed, the way you want the next stair. Hyein had some. Junpei had some. Cherry had two. It was the best thing on the table all night, everybody said so, and Shinjiro stood in the kitchen doorway and watched each person eat it and didn't say a word, and his face was the face of a man counting." }
      ] },
      { t: "(Put the lid on. It can go in the fridge for tomorrow.)", flag: 'eqx-bday-oka-fridge', then: [
        { n: "She put the lid on. She did it gently, and smiled, and said it was too beautiful for tonight, they'd have it tomorrow, there was so much cake already, and took the box out of Junpei's hands and carried it through to the kitchen herself and put it on the bottom shelf of the fridge, at the back, behind the milk." },
        { n: "When she shut the fridge door Shinjiro was behind her. He didn't say anything. He reached past her and turned the dial on the fridge down a notch, colder, as if that were a thing a person did, and went back to the sink.", sfx: 'door-close' }
      ] },
      { t: "(Look at Shinjiro.)", flag: 'eqx-bday-oka-shinji', then: [
        { n: "She looked at Shinjiro. Just that. Across the hall, over everybody's heads." },
        { n: "He came and took the box out of Junpei's hands without a word. He put the lid on it. He carried it through the kitchen and out of the back door into the rain and she heard the bin lid, and then he came back in, wet down one side, and washed his hands at the sink for a long time, and when Junpei said *dude, that was a present*, he said *flour's wrong* and nothing else, and nobody argued, and in the doorway Koromaru lay down.", sfx: 'clang' }
      ] }
    ] },
    { n: "It passed. Things passed, at parties; that was what parties were for. Haechan turned the music up a notch, exactly one, and Hanni clapped her hands and said *PRESENTS, everybody, in rota order, I have a rota*, and the lounge filled back up with noise like a glass filling, and the door shut on the rain, and Koromaru lay down across it." },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'eqx-dorm-livingroom-birthday', soft: true },
    { n: "Hanni's rota collapsed in about four minutes. After that it was just the lounge, and Solar going round it the way you go round a room where every person in it is someone, with her plate in her hand and her face doing whatever it liked." },
    { mingle: { pick: 5, min: 3 }, choose: [

      { t: "(Hanni and Hyein, on the sofa, looking very innocent.)", then: [
        { n: "Hyein had the bag. The hostage bag from breakfast. She'd had it on her lap all evening and Solar had pretended not to see it all evening, and now Hyein held it out with both arms straight, looking away, as if it might go off.", sfx: 'bag' },
        { s: 'hyein', f: 'flustered', t: "Don't say anything till you've seen it. Don't look at my face. Look at the stitching. The stitching's the point." },
        { n: "A sundress. Yellow. Soft cotton, the yellow of the inside of a lemon, with small covered buttons all the way down the front and a hem she'd turned by hand, every stitch so small you'd have needed Aigis to count them. Solar knew it. Not the dress. The shape of it. A mannequin in a shop window in Paulownia Mall, in May, in a yellow sundress, that Hyein had stood in front of for twenty minutes making up a whole life for." },
        { s: 'hyein', f: 'neutral', t: "Gary's girlfriend's dress. But better. She'd kill for this. She'd leave Gary for this." },
        { s: 'hyein', f: 'serious', t: "I did it at night. In the red, some nights, by the window, there's enough light if you hold it up. Hanni sat across my door. It's the only thing I've made here that I didn't make because I was scared." },
        { n: "Hanni had a card. A stamp card, the kind cafés give you, hand-drawn on a square of yellow paper to match, with ten circles on it. One of them was already stamped, in red ink, with a little sun." },
        { s: 'hanni', f: 'happy', t: "Ten stamps, one birthday. Redeemable anywhere. Here, there. Whichever. I stamped the first one. That's this one. Nine more and you get a free one. That's how stamp cards work. You have to keep coming back." },
        { s: 'hanni', f: 'neutral', t: "...Not like that. Not *come back* like that. You know what I mean. You can come back wherever. I'll stamp it wherever. I'll carry the stamp." },
        { flag: 'eqx-bday-gift-sisters' },
        { n: "Solar held the dress against herself in the middle of the lounge, and Hyein looked at it on her with her head on one side, critical, already fixing a seam in her head, and then gave up and put her face in Hanni's shoulder, and Hanni patted her on the back without looking, the way she'd been patting her on the back since April." }
      ] },

      { t: "(Jaehyun, by the window, being his own age for once.)", then: [
        { n: "He'd stayed by the window all night. Not out of it, exactly. Just near the edge of it, the way their father stood at the edges of rooms, and he saw her come and straightened up as if somebody had called his name in an office." },
        { n: "He gave her a card. A plain one, from the konbini, with flowers on the front, the kind you buy in a hurry. Inside, at the bottom, under *Happy birthday, Solar* in his square careful print, there were three signatures.", sfx: 'page' },
        { n: "*Mom.* In their mother's hand, round and slanted, the hand from every birthday card she'd ever had in that life. *Dad*, below it, the hard short underlined scrawl from the bottom of every form that had ever needed one. And *Jae*." },
        { n: "She stared at it. He watched her stare." },
        { s: 'jaehyun', f: 'neutral', t: "I used to do their signatures on school stuff. Permission slips. Report cards. From when I was about eleven. Dad's was easy. Mom's took me a year." },
        { s: 'jaehyun', f: 'neutral', t: "I figured they'd sign it if they could. So I signed it for them. I'm not saying it's legal. {|}It's a card." },
        { s: 'jaehyun', f: 'sad', t: "Dad's office would've sent flowers. So there's those." },
        { n: "On the windowsill behind him, in a jam jar of water, a bunch of flowers from the stall by the station. White and yellow, a bit crushed from the walk. He'd carried them up the hill in the rain under his jacket." },
        { flag: 'eqx-bday-gift-jaehyun' },
        { choose: [
          { t: "(Hug him. He won't start it. He never has.)", then: [
            { n: "She hugged him. He went stiff, the way he always did, the brother who'd never once in their lives been the one to start one, and then didn't, and put one hand on the back of her head, briefly, and said *okay, okay* into her hair, and his voice wasn't doing what he wanted it to, so he stopped using it." }
          ] },
          { t: "Mom's is perfect.", then: [
            { s: 'jaehyun', f: 'happy', t: "...Yeah. Took me a year. I told you. The S is the hard part. She does a little loop. She doesn't know she does it." }
          ] }
        ] }
      ] },

      { t: "(Yunjin, on the floor by the coffee table, with the big pillow.)", then: [
        { n: "Yunjin had brought her own pillow. Of course she had. She was sitting on it on the floor with her back against the coffee table and a plate of the good cake balanced on her knees, and she patted the carpet beside her without looking up, and Solar sat." },
        { s: 'yunjin', f: 'neutral', t: "Wifey. I made you a thing. Don't get excited, it's a CD. Ken burned it for me on Mitsuru's computer. He thinks I'm a marine biology student too now." },
        { n: "A burned CD in a paper sleeve. On the sleeve in black marker: *WIFEY · 19 · ROOM SIX*. And a track list, in Yunjin's big loopy hand, every song they'd ever murdered together in a karaoke room in Incheon, in order, with their scores." },
        { s: 'yunjin', f: 'happy', t: "With the scores. I remember all of them. Track seven we got a ninety-eight. You cried. You said it was the smoke machine. There wasn't a smoke machine, Sol." },
        { flag: 'eqx-bday-gift-yunjin' },
        { n: "Then she was quiet, for Yunjin, which meant about four seconds." },
        { s: 'yunjin', f: 'serious', t: "Fuuka says {!the well smells like the sea!}. Since yesterday. Mud and salt and diesel. Like the harbor at low tide." },
        { s: 'yunjin', f: 'serious', t: "I'm not going to talk about it. It's your birthday. I'm just telling you. That's who I tell. I tell you, and then we eat cake." },
        { choose: [
          { t: "Then we eat cake.", then: [
            { n: "They ate cake. On the floor, off one plate, with two forks, in silence, the way they'd sat on a seawall in Incheon with two cans of coffee and said nothing for an hour, and it was the most restful five minutes of the whole night." }
          ] },
          { t: "(Take her hand. Check it's open.)", then: [
            { n: "She took Yunjin's hand. It was open. Warm, and open, and Yunjin looked down at their two hands and laughed under her breath and said *yeah, it's open, I checked too, I check every morning*, and didn't let go." }
          ] }
        ] }
      ] },

      { t: "(Jungwon, Jihoon and Cherry, holding court by the stairs.)", then: [
        { n: "The three of them had taken the bottom two stairs, the way they'd taken the back table in every room they'd ever been in together in Seoul, and they were arguing, which was how she found them, about whether a birthday could be minuted." },
        { s: 'jungwon', f: 'neutral', t: "It's in the minutes. Item four. *That today was a day.* I moved it. It passed." },
        { s: 'jihoon', f: 'happy', t: "It's not a real motion. You can't vote on a day. That's a dictatorship." },
        { s: 'jungwon', f: 'neutral', t: "It's a council. We vote on things that have already happened all the time. It's most of what we do." },
        { n: "Cherry gave her the eyeliner. A good one, the expensive kind from the department store at Port Island, and a little brush, wrapped in tissue, with a note in Cherry's handwriting: *for the left wing. it's lower. it's always been lower. i love you. fix it.*" },
        { s: 'cherry', f: 'neutral', t: "Jihoon paid half. Don't let him tell you he paid all of it. He paid exactly half. I have the receipt." },
        { s: 'jihoon', f: 'neutral', t: "I paid half and I carried it. Carrying is a whole other half." },
        { n: "Jungwon's was an envelope from the guesthouse stationery with the council's red stamp on a card inside, slightly crooked. *The council notes, for the record, that today was a day.* He watched her read it with his hands behind his back, the way he watched teachers read his reports." },
        { s: 'jungwon', f: 'neutral', t: "That's the public one. It's been witnessed. By the faculty adviser. He asked if I was well." },
        { flag: 'eqx-bday-gift-seoul' },
        { n: "Jihoon was looking at Jungwon looking at her. Then at the ceiling, as if the ceiling had done something. Then he blew the party horn, *frrrp*, directly into Cherry's ear, and Cherry hit him, and it was Seoul, for a second, the back table, the three of them and her and the noise, and she let it be." }
      ] },

      { t: "(Minji, on the stairs, filming everything.)", then: [
        { n: "Minji was halfway up the stairs with the camera on her knee and the little red light on, filming the lounge through the banister, and she didn't lower it when Solar came and sat on the step below her. She just tilted it down, so the lens was on Solar's face, close." },
        { s: 'minji', f: 'neutral', t: "Hold still. I've got four hours of everybody. I've got eleven seconds of you. You keep moving. It's your party and you won't stand still in it." },
        { n: "She took a photograph out of her jacket and held it out, still filming with the other hand. A print. A real print, from the photo shop on the strip, glossy, four by six. Solar on the dorm steps in April, in the first week, with her face turned up to something out of frame, the sun on it.", sfx: 'page' },
        { s: 'minji', f: 'neutral', t: "I don't print things. I've never printed anything. It's all on the card. This is the only one I've ever printed in my life." },
        { s: 'minji', f: 'neutral', t: "It's the first frame I got of you here. After. I wanted you to have one I can't delete. Not that I would. I don't delete things. But you can't delete paper, so." },
        { flag: 'eqx-bday-gift-minji' },
        { n: "Solar looked at herself on the steps in April, turned up toward the light, and didn't recognize her for a second, and then did, and Minji filmed her recognizing herself, and said *got it*, very softly, and turned the camera back to the room." }
      ] },

      { t: "(Ken, Aigis and Koromaru, under the table.)", then: [
        { n: "They were under the long food table, all three of them, because Koromaru had gone under it after the box and wouldn't come out, and Ken had gone under after him, and Aigis had gone under after Ken because Ken was her responsibility at parties by a rule she'd made herself in April. Solar got down on her knees and crawled in. It was surprisingly roomy. There was a lot of tablecloth." },
        { s: 'ken', f: 'neutral', t: "He's all right now. He just wanted to be under something. I don't blame him." },
        { n: "Ken gave her a card he'd made. Thick paper, folded in four, with a drawing on the front of a Featherman in a party hat, carefully colored in, and inside, in his neat schoolboy hand: *Happy birthday, Solar-san. This is the first one I've been at. I put it on my calendar for next year. You're in June.* And under that, a paw print in blue ink, slightly smudged, where somebody had pressed somebody's paw onto the paper with a great deal of patience." },
        { s: 'aigis', f: 'happy', t: "My gift is a census. I have taken the census of this room at nineteen hundred, twenty hundred and twenty-one hundred. Each time it was everyone, and Koromaru-san. I have written it down. It is the first census I have taken this year that I enjoyed." },
        { s: 'aigis', f: 'neutral', t: "Last year I was not here for this. I have read Junpei-san's account of it. It is very long. It has a diagram of the cake." },
        { flag: 'eqx-bday-gift-ken' },
        { n: "Koromaru put his head on Solar's knee under the table. His hackles were down. He sighed, a long dog sigh through the nose, and shut his eyes, and the three of them sat with him in the tablecloth light and listened to the party going on over their heads like weather." }
      ] },

      { t: "(Mitsuru, by the fridge, checking the schedule.)", then: [
        { n: "Mitsuru was in the kitchen doorway with a cup of tea she hadn't drunk, looking at the fridge, where the household schedule was held up by magnets in four colors, and on it, in the twenty-fourth of June's square, in her own fine hand, *Solar's birthday*. She'd written it in last June, the night of the leaning cake, and never taken it off." },
        { s: 'mitsuru', f: 'neutral', t: "I said it would be on the schedule. Every year. I keep my word about schedules. It's the only kind of word I'm sure of." },
        { n: "She gave her a pen. A fountain pen, slim and black, heavy for its size, with *SOLAR* engraved small along the barrel, in capitals, the way Mitsuru wrote names on whiteboards." },
        { s: 'mitsuru', f: 'neutral', t: "Last year I told you the date of birth was the only other line on your form that was filled in. Besides your name. I'd looked at that form a great many times." },
        { s: 'mitsuru', f: 'serious', t: "This year the form was filled in before I ever saw it. Every line. In April. Name, date of birth, class, guardian. I didn't fill it in. {!Nobody I can find filled it in!}. I don't know the hand." },
        { s: 'mitsuru', f: 'neutral', t: "So. A pen. For the next form. I'd like the next thing with your name on it to be in a hand I know. Yours." },
        { flag: 'eqx-bday-gift-mitsuru' },
        { choose: [
          { t: "(Write your name on the back of her hand with it.)", then: [
            { n: "She uncapped it and took Mitsuru's hand, which Mitsuru let her take with only the smallest surprise, and wrote *Solar* on the back of it in small careful letters, and Mitsuru looked at her own hand for a long moment and then laughed, really laughed, the way she almost never did, and said she wouldn't wash it, and then, recovering, that she would, obviously, it was ink, but not tonight.", sfx: 'click' }
          ] },
          { t: "Thank you. I'll use it.", then: [
            { s: 'mitsuru', f: 'happy', t: "Good. Use it for something dull. A shopping list. I find it's the dull things that prove a pen is yours." }
          ] }
        ] }
      ] },

      { t: "(Junpei and Yukari, re-enacting last year for the new people.)", then: [
        { n: "They had an audience. Hanni, Hyein, Cherry and Jihoon on the floor in a row, and Junpei standing on the coffee table, which he wasn't allowed to do, doing Akihiko holding the cake, with a cushion." },
        { s: 'junpei', f: 'happy', t: "—fifteen minutes! He held it fifteen minutes! It's leaning like *this*, the whole time, and he won't put it down, because it's an *order*, and Fuuka's under it like *this*—" },
        { s: 'yukari', f: 'neutral', t: "And then she says *it's my birthday?* and it's the saddest thing that's ever happened in this building and Junpei's party popper sort of droops. Like this. Do the droop, Junpei." },
        { n: "Junpei did the droop. It was very good. Cherry was crying with laughter. Solar stood at the edge of it and watched herself be a story, and it was strange and warm, like hearing your own voice on a recording, and Yukari saw her and stopped and held something out without getting up." },
        { n: "A charm from the shrine, in a little silk bag. Green, this time, not last year's red, with a tiny stitched frog on it." },
        { s: 'yukari', f: 'neutral', t: "Kaeru. Frog. It means coming back. Like, *coming home*. You go up first every night and down last, that was last year's. This one's for the coming back part. Whichever way that is." },
        { n: "Junpei got down off the coffee table and gave her a card. Laminated. It said *ONE (1) FREE PASS · THE BOOK · VALID FOR ANY ONE BET · NO QUESTIONS* with his baseball sticker in the corner." },
        { s: 'junpei', f: 'happy', t: "Practical! Like last year! It means whatever anybody's betting on you, you can cancel one. Once. Use it wisely. Don't use it on Who Gets Caught First, you'll need it for something worse." },
        { flag: 'eqx-bday-gift-junpei' }
      ] },

      { t: "(That's enough people. Find somewhere to sit.)", leave: true, then: [
        { n: "She found the arm of the sofa, the one bit of the lounge nobody was standing on, and sat on it with her plate and her presents in her lap like a stack of other people's mail, and looked at the room. It was, she thought, the fullest room she'd ever been in. It was a year to the day since she'd thought that the last time." }
      ] }
    ] },
    { n: "Akihiko gave his last. He always would; she understood that now. He waited until everyone else had moved on to arguing about the last slice, and then he came and put the paper bag on her knee, the one from behind the umbrella stand, and looked at the rain on the window while she opened it.", sfx: 'bag' },
    // His card only when the late slot is his (Haechan and Jungwon come first in the late scene's order).
    ...(() => { const NORMAL = [
      { n: "A pair of hand wraps. Red, rolled tight, the good kind, and a protein bar on top, which he said was still the important part." },
      { s: 'akihiko', f: 'neutral', t: "You've been hitting things bare-handed in the Well. I've seen your knuckles. Ten turns round the wrist, then the thumb. I'll show you tomorrow at six. That's all." },
      { flag: 'eqx-bday-gift-akihiko' },
      { n: "She was still holding them when the last slice had been argued over and eaten. She noticed that. So, from the doorway, did Yukari, who noticed everything and was saving it, again." }
    ]; return [dating('haechan', NORMAL, [dating('jungwon', NORMAL, [dating('akihiko', [
      { n: "Inside there was a card, and nothing else. On the card, in the handwriting that looked like it had been written running: *Roof. After. The rest is there.*" },
      { n: "She looked up. He was looking at the rain so hard it should have stopped." }
    ], NORMAL)])])]; })(),
    { n: "Haechan gave her nothing. Not in front of the room. When she looked at him across it he shook his head, very slightly, and touched his hoodie pocket, once, and went back to the music, and she understood: later. Some things weren't for rooms." },
    { n: "They stayed up too late. The rain went on outside. Somebody put on the CD of Yunjin's karaoke scores and track seven came on and Yunjin stood on the sofa and sang it, all of it, to Solar, very badly, and got the whole room to do the chorus, three languages, the tune wandering, Haechan underneath it holding the floor up. Minji filmed it. Shinjiro washed up. Ken fell asleep on the floor with his head on Koromaru. The clock over the lounge door went round toward the hour, and for a long time, a whole hour, nobody looked at it." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-bt-duet-haechan', then: [
      { n: "On the second chorus he looked across the room at her, once, over everybody's heads, the way he'd looked at her in a karaoke booth in May when the joke duet stopped being a joke, and then back down at the floor he was holding up. Hyein saw. Hyein always saw." }
    ] },
    { flag: 'eqx-bday-party' }
  ] },

  // ── 6/24 late · nineteen ────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bday-late', date: '6/24', slot: 'late', consumes: true, title: 'nineteen', place: 'Iwatodai Dorm · Front Hall', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan', jungwon: 'Jungwon', akihiko: 'Akihiko', jihoon: 'Jihoon', minji: 'Minji', shinjiro: 'Shinjiro', hanni: 'Hanni' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-rain', music: 'night' },
    ...LATE_OPEN,
    dating('haechan', LATE_HAECHAN, [
      dating('jungwon', LATE_JUNGWON, [
        dating('akihiko', LATE_AKIHIKO, [
          dating('jihoon', LATE_JIHOON, [
            dating('minji', LATE_MINJI, [
              dating('shinjiro', LATE_SHINJIRO, LATE_HAECHAN_FRIEND)
            ])
          ])
        ])
      ])
    ])
  ] }
  );

  /* ── Texts through the day (one per slot; replies give ♪ to the sender's link) ── */
  const TX = window.FEMC_GAME_TEXTS;
  if (TX) TX.texts.push(
    { id: 'eq-bday-0623-haechan', thread: 'haechan', date: '6/23', slot: 'late', msgs: [
      { from: 'haechan', t: "it's 11:58" },
      { from: 'haechan', t: 'not your birthday yet. two minutes. then the phones die for an hour and i lose my window' },
      { from: 'haechan', t: 'so. happy birthday. early. it counts' },
      { from: 'haechan', t: 'first. write it down' }
    ], reply: [
      { t: "it's not my birthday for two more minutes", link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "technicality. i'm an audio guy. i live in technicalities" }, { from: 'haechan', t: 'go to sleep. big day tomorrow. i mean normal day. thursday' }] },
      { t: 'you were first', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "last year i wasn't anywhere near. so this one's first twice" }, { from: 'haechan', t: "i'm catching up" }] }
    ] },
    { id: 'eq-bday-0624-jungwon', thread: 'jungwon', date: '6/24', slot: 'early', msgs: [
      { from: 'jungwon', t: 'Good morning.' },
      { from: 'jungwon', t: 'Happy birthday, Solar.' },
      { from: 'jungwon', t: 'I waited until six. It seemed like the earliest reasonable hour.' },
      { from: 'jungwon', t: "I'm told by Haechan that he was first. I've decided it doesn't count. It was the twenty-third." }
    ], reply: [
      { t: 'it counts a little', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "Then I'm second. I've been second before. I'll survive it." }] },
      { t: 'thank you. really', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "Seven o'clock tonight. I've been told the time by three different people. I've written it in two places." }] }
    ] },
    { id: 'eq-bday-0624-dorm', thread: 'dorm', date: '6/24', slot: 'morning', msgs: [
      { from: 'junpei', t: 'good morning to all residents equally' },
      { from: 'junpei', t: 'nobody is special today. everybody is the exact same amount of special' },
      { from: 'yukari', t: 'junpei.' },
      { from: 'ken', t: 'Is today special?' },
      { from: 'aigis', t: 'Today is Thursday the twenty-fourth of June. It is' },
      { from: 'hanni', t: 'aigis no' },
      { from: 'fuuka', t: 'happy normal thursday everyone!! :)' }
    ], reply: [
      { t: 'happy normal thursday', then: [{ from: 'junpei', t: 'SEE. she suspects nothing' }, { from: 'yukari', t: 'she suspects everything. she sits two desks from you' }] },
      { t: 'i can see you all typing under your desks', then: [{ from: 'hyein', t: 'hanni she can SEE us' }, { from: 'hanni', t: 'everybody put your phones away. act natural' }, { from: 'haechan', t: "i'm asleep. this is a dream text" }] }
    ] },
    { id: 'eq-bday-0624-rota', thread: 'rota', date: '6/24', slot: 'lunch', msgs: [
      { from: 'jihoon', t: 'rota question. who is on cake duty' },
      { from: 'hanni', t: 'THIS CHAT IS FOR THE ROTA' },
      { from: 'cherry', t: 'HAPPY BIRTHDAY SOLAR' },
      { from: 'hanni', t: 'CHERRY' },
      { from: 'cherry', t: "what. you dorm people are pretending. we don't live there. we don't have to pretend" },
      { from: 'minji', t: "i'm in her class. she's reading this right now. she's smiling at her lunch box" },
      { from: 'jaehyun', t: "Happy birthday. Seven. Don't be early. Don't be late. You're always late." }
    ], reply: [
      { t: "you're all so bad at this", then: [{ from: 'jihoon', t: "we're GREAT at this. we're just doing it badly" }, { from: 'hanni', t: 'ok ur all on the rota now. for life' }] },
      { t: 'who IS on cake duty', then: [{ from: 'hanni', t: 'NOBODY. there is no cake. there has never been cake' }, { from: 'shinjiro', t: '...' }] }
    ] },
    { id: 'eq-bday-0624-sisters', thread: 'sisters', date: '6/24', slot: 'afternoon', msgs: [
      { from: 'hanni', t: "don't look in hyein's bag" },
      { from: 'hyein', t: 'WHY would you tell her that' },
      { from: 'hanni', t: "reverse psychology. now she won't look" },
      { from: 'hyein', t: "there's nothing in my bag" },
      { from: 'hyein', t: 'except a needle. and a LOT of yellow thread. for unrelated reasons' }
    ], reply: [
      { t: 'what are you making', then: [{ from: 'hyein', t: 'a normal thursday' }, { from: 'hanni', t: 'she\'s making a normal thursday sol' }] },
      { t: "i didn't look", then: [{ from: 'hanni', t: "good. ur growing. we're so proud" }, { from: 'hyein', t: "she looked. she's looking at my bag right now. i can feel it" }] }
    ] },
    { id: 'eq-bday-0624-mitsuru', thread: 'mitsuru', date: '6/24', slot: 'after', msgs: [
      { from: 'mitsuru', t: "Seven o'clock, please. Not a minute before." },
      { from: 'mitsuru', t: "I'm aware that you know. Humor me. Last year was the first thing I'd ever planned that wasn't an operation. I should like to do it again." } // Dec 13 2026 (Kat's answers) (American spelling)
    ], reply: [
      { t: 'not a minute before?', link: 'mitsuru', notes: 2, then: [{ from: 'mitsuru', t: 'Not a minute. Some traditions are worth keeping exactly.' }] },
      { t: 'seven. promise', link: 'mitsuru', notes: 2, then: [{ from: 'mitsuru', t: 'Thank you.' }] }
    ] },
    { id: 'eq-bday-0624-shinjiro', thread: 'shinjiro', date: '6/24', slot: 'evening', msgs: [
      { from: 'shinjiro', t: "don't eat on the way back" },
      { from: 'shinjiro', t: "that's all" }
    ], reply: [
      { t: 'what are you making', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: 'nothing. eat nothing. come home' }] },
      { t: 'ok', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: '.' }] }
    ] },
    { id: 'eq-bday-0625-minji', thread: 'minji', date: '6/25', slot: 'early', events: ['eqx-bday-party'], msgs: [
      { from: 'minji', t: 'edited it. all of it. four hours down to six minutes' },
      { from: 'minji', t: "there's a frame right after the candles where you look round at everybody. like you're counting" },
      { from: 'minji', t: "i'm not sending it. i'm keeping it. i just wanted you to know it exists" }
    ], reply: [
      { t: 'can i see it someday', link: 'minji', notes: 3, then: [{ from: 'minji', t: 'someday. when the last frame has you in it' }] },
      { t: 'keep it', link: 'minji', notes: 3, then: [{ from: 'minji', t: 'i was always going to. i keep everything. you know that' }] }
    ] },
    { id: 'eq-bday-0625-akihiko', thread: 'akihiko', date: '6/25', slot: 'lunch', events: ['eqx-bday-party'], noFlag: 'eqx-bday-aki-uncounted', msgs: [
      { from: 'akihiko', t: 'Sixty-two fourteen. Last night.' },
      { from: 'akihiko', t: "Two more. I'm not saying anything else about it. Happy birthday, yesterday." }
    ], reply: [
      { t: 'thank you for counting', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'Somebody has to. Six tomorrow. Bring the wraps.' }] },
      { t: 'happy yesterday', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'Ha. Yeah. Happy yesterday.' }] }
    ] },
    { id: 'eq-bday-0625-akihiko-uncounted', thread: 'akihiko', date: '6/25', slot: 'lunch', flag: 'eqx-bday-aki-uncounted', msgs: [
      { from: 'akihiko', t: "Mitsuru says sixty-two fourteen. I'm taking her word for it." },
      { from: 'akihiko', t: "First night since April I didn't count. I'm not sorry. I wanted that on the record." }
    ], reply: [
      { t: 'on the record', link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: "Good. I'll go back to counting tonight. I'll count for both of us." }] },
      { t: 'i noticed', link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: "...I know you did. That was sort of the point." }] }
    ] }
  );
}
