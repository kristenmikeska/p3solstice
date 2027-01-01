/* Persona 3: Equinox · her other answers (Nov 29 2026; Kat's yes to demo 37, mockups/equinox-ideas/bond-answers.html).
   Small everyday moments across the year where someone asks Solar an ordinary question and the list under it depends on
   who she's been: every world she has lived (the Solstice import; shown only as a place: Syracuse / Incheon / Seoul),
   choices she made earlier this year, how close she is to the one asking, and her Courage, Charm or Kindness.
   Kat's rulings (Nov 29): the "because…" tag under each extra answer shows ALWAYS; an answer Solar hasn't earned stays
   HIDDEN (never greyed); world answers cover EVERY world she has lived, not only the last.
   Engine (EQUINOX-TECH.md "Her other answers"): scene.js ask() reads FEMC_GAME_CONFIG.answers (config.js; Solstice never
   sets it). An option may carry
     lived: 'syracuse' | 'incheon' | 'seoul'   shown only while config.js answers.lived() lists that place; its tag defaults
                                               to "because you lived in <Place>" (bone white)
     when: { ifFlag | ifChoice | ifRank | ifStat }   the engine's own option gate (shown only while it holds)
     why: 'because …', whyKind: 'ch' | 'rank' | 'stat'   the tag (red = a choice, dashed = a rank or a stat)
   A fresh start (no world lived) still gets two plain answers plus whatever choices, ranks and stats open.
   Format: everyday-life moments (window.FEMC_GAME_DAILY_LIFE; core.js dailyFits / dailyLife), one at most every other day,
   each once a playthrough, in its window (after / until). Ids `eqx-ans-*`. Loads anywhere before core.js.
   Rules kept: who's here and alive is gated by date and flags like the acts: arrivals (girls 6/27, Mark 7/1, the parents
   8/26); the trip (8/9-8/12) has no window; the mothers are gone 9/23 → 11/23 (no mother speaks then; the October moments
   with them gone say so); Shinjiro's and Aigis's moments end before 10/23 / 11/22, Mark's, Kazuha's and Cherry's before
   1/20, nothing of Junpei's after 2/18; protected people kept on 1/20 (eqx-kept-<id>) are in hospital for weeks, so their
   late-winter moments carry noFlags. Koromaru is never hurt. In private, anyone who crossed talks about the other life
   openly; in company only habits show (these moments are one-on-one unless the narration says otherwise). Dark Hour red.
   No rewards: no ♪, stats, yen or ranks; nothing here changes an outcome, an ask, a route or a tally.
   Flags: reads hooks the acts set (eqx-supper-stayed / -mine, eqx-flour-shown / -wiped, eqx-gw-dog, eqx-tale-tiger,
   eqx-hill1-smiled / -mine, eqx-hill2-sat, eqx-ferry-stayed, eqx-moon-stayed, eqx-hs-pin-straight, eqx-hs-roof-stayed,
   eqx-hs-umbrella-held) and the choice asks.solar.supper; sets its own five (flags.js `cosmetic`, read only here):
   eqx-ans-yukari-truth | eqx-ans-yukari-fine (5/6-5/20), eqx-ans-hc-up | eqx-ans-hc-asleep (6/14-6/30),
   eqx-ans-aki-ran (4/18-5/2).
   [INVENTED — confirm]: Yukari's toast habit at breakfast; Akihiko's "which home?"; the song Solar hums (never named);
   Junpei's "curfew" question; Ken asking about dogs; Minji's "where are you right now" clips; Mitsuru's question about
   letters home; Jungwon's "did you eat"; Yunjin asking which way the sea is; Haechan's 12:40 "u up" text; Hyein doing her
   makeup for people who aren't here; Mark asking how she knows the fifth note; Shinjiro's "what's it missing"; Jihoon on
   the roof asking about going back; Cherry at the arcade's claw machine; Fuuka's "where would you want me to look";
   Aigis's "which sky is most correct"; Jaehyun's insomnia konbini run; Eomma's breakfast question; Solji's coffee sugar;
   Kazuha correcting Solar's posture; Yukari offering to do her hair; Taejoon on the boarding house's seventh stair;
   Shinjiro up at night; Jungwon's "uchi" lesson; Akihiko asking when she last slept; Hanni's evenings under Mitsuru's
   rule; Haechan's "where would you be right now"; Mrs. Oka asking about the holidays; Mitsuru asking what she dreams;
   Jihoon asking which one first; Haechan's "tell me something from before"; Ken's beans; Yunjin's first meal home;
   Haechan's "which one do you pack for". */
(function () {
  'use strict';
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const add = (id, o, scene) => DL.push({ id, label: 'Everyday life', music: 'day', ...o, scene });
  const N = n => ({ n });
  const L = (s, f, t) => ({ s, f, t });
  const T = x => (Array.isArray(x) ? x : x ? [x] : []);
  // Answers. A plain one, a world one, a choice (flag or recorded answer), a rank, a stat.
  const A = (t, then, more) => ({ t, then: T(then), ...more });
  const W = (place, t, then, more) => ({ t, lived: place, then: T(then), ...more });
  const F = (flag, why, t, then, more) => ({ t, when: { ifFlag: flag }, why, whyKind: 'ch', then: T(then), ...more });
  const C = (name, val, why, t, then) => ({ t, when: { ifChoice: { [name]: val } }, why, whyKind: 'ch', then: T(then) });
  const R = (link, n, who, t, then, more) => ({ t, when: { ifRank: { [link]: n } }, why: `because you're Rank ${n}+ with ${who}`, whyKind: 'rank', then: T(then), ...more });
  const STAT = { courage: ['Courage', ['Skittish', 'Steady', 'Gutsy', 'Fearless', 'Unflinching']], charm: ['Charm', ['Wallflower', 'Noticed', 'Magnetic', 'Radiant', 'Main Character']],
    kindness: ['Kindness', ['Polite', 'Thoughtful', 'Warmhearted', 'Devoted', 'Heart of Gold']], knowledge: ['Knowledge', ['Clueless', 'Bookish', 'Well-Read', 'Brilliant', 'Luminary']] };
  const S = (stat, n, t, then, more) => ({ t, when: { ifStat: { [stat]: n } }, why: `because your ${STAT[stat][0]} is ${STAT[stat][1][n - 1]}`, whyKind: 'stat', then: T(then), ...more });
  // One moment: the lines before the question, the question, then the answers.
  const moment = (id, o, lines, who, face, ask, answers) => add(id, o, [...lines, ...(who ? [L(who, face, ask)] : []), { choose: answers }]);

  /* ══ April ══ */

  moment('eqx-ans-how-sleep', { slot: 'early', after: '4/12', until: '4/26', schoolOnly: true, time: 'Early Morning',
    place: 'Iwatodai Dorm · Dining Room', bg: 'iwatodaidorm-diningroom' }, [
    { n: "Breakfast for the whole dorm was a sport, and Solar came down late enough to have lost it. The good bread was gone. The rice cooker was scraped to its last gray crust, and somebody had left the milk out, and the whole room smelled of burnt toast and the red bean paste Junpei swore was a vegetable.", sfx: 'pot' }, // Dec 13 2026 (review) (twelve live at the dorm in April) · Dec 13 2026 (Kat's answers) (American spelling)
    N("Yukari was the only one still at the table, both hands round a mug, with the look of someone who'd been waiting for a particular person to come down and was going to pretend she hadn't.")
  ], 'yukari', 'neutral', "Morning. You look like you slept in a shoe. How'd you sleep?", [
    A("Fine. Like a rock.", L('yukari', 'serious', "Rocks don't kick the wall at three in the morning. Sit. I'll do you toast.")),
    A("Not great. Long night.", L('yukari', 'sad', "Yeah. It's been a lot of long nights. Sit down, I'll make you toast.")),
    W('syracuse', "Bad dream. Snow, mostly.", L('yukari', 'serious', "Snow? It barely snows here. ...You're shivering, though. Here, take the mug.")),
    W('incheon', "I dreamed about the sea again. The tide coming in.", L('yukari', 'sad', "The sea again. You always look sad when you say that. Toast. Now.")),
    W('seoul', "Up studying. Old habit from my last school.", L('yukari', 'happy', "Your last school sounds exhausting. You know we have tests here too, right? You don't have to do all of them in one night.")),
    S('kindness', 2, "Better than you, by the look of it. Did you sleep at all?", L('yukari', 'flustered', "Don't turn it around on me. ...Two hours. Okay? Two. Eat your toast."))
  ]);

  moment('eqx-ans-street-signs', { slot: 'after', after: '4/14', until: '4/30', schoolOnly: true, time: 'After School',
    place: 'Iwatodai · Dorm Street', bg: 'eqx-iwatodai-dorm-street-dusk', music: 'tender' }, [
    N("He walked her home without saying he was walking her home, which was the way Haechan did most things this year: a step behind her on the narrow part of the pavement, a step ahead at the crossings, hands in his blazer pockets like the blazer was a coat he'd borrowed from someone younger."),
    N("At the corner by the dry cleaner she stopped and read the street sign. Then the next one. {_He watched her do it for three blocks_} before he said anything.")
  ], 'haechan', 'neutral', "You keep reading the street signs. You know where we are.", [
    A("I know. Habit.", L('haechan', 'serious', "Yeah. I've got that one too. I check the doors.")),
    A("Making sure they haven't changed.", L('haechan', 'sad', "...They won't. I'll tell you if they do. I'm watching them too.")),
    W('syracuse', "Looking for the hill. There was always a hill.", L('haechan', 'happy', "Every street up there went up. My legs still think we're climbing. Okay, no hill. You're welcome.")),
    W('incheon', "Looking for which way the sea is.", L('haechan', 'sad', "Left. It's always left, from this corner. ...I checked the first week, too.")),
    F('eqx-hs-pin-straight', "because you pinned his school pin on him", "Checking you're still wearing the pin.", L('haechan', 'flustered', "It's on. It's straight. You put it on straight, it's staying straight. Stop looking at my lapel.")),
    R('haechan', 2, 'Haechan', "(Bump his shoulder and keep walking.)", [N("He bumped her back, harder, and then caught her elbow so she didn't go into the dry cleaner's window, and then didn't let go of it until the next sign."), L('haechan', 'happy', "Read that one out loud. I dare you.")])
  ]);

  moment('eqx-ans-which-home', { slot: 'evening', after: '4/18', until: '5/2', time: 'Evening',
    place: 'Iwatodai Dorm · Roof', bg: 'eqx-iwatodaidorm-roof-evening', music: 'tender' }, [
    { n: "The roof at evening had the last warm of the day stored in its concrete, and Akihiko was sitting on the edge of a planter re-taping his knuckles with the tape he always had, tearing it with his teeth. She'd come up to be alone. He'd come up for the same reason and neither of them minded.", sfx: 'scratch' },
    N("She said something about getting home before dark, the dorm, she meant, and he looked up from the tape.")
  ], 'akihiko', 'neutral', "You said home. Which one?", [
    A("Here. The dorm.", L('akihiko', 'happy', "Good answer. Shinji'll be pleased when I tell him. He'll pretend he isn't.")), // Dec 13 2026 (review) (Shinjiro is in hospital till late May)
    A("I don't know anymore.", L('akihiko', 'sad', "That's honest. That's... more than most people manage.")),
    W('syracuse', "A town where it snows from November on.", L('akihiko', 'happy', "Sounds like good training weather. Tell me about it sometime. The real version.")),
    W('incheon', "A house near the harbor. You can hear the boats.", L('akihiko', 'serious', "Boats. Huh. I'd have guessed somewhere louder for you.")),
    W('seoul', "An apartment by my old school. My mom's kitchen.", L('akihiko', 'sad', "Your mom's kitchen. Yeah. That's the kind that counts.")),
    S('courage', 3, "Somewhere I can't get back to. Next question.", [L('akihiko', 'serious', "Okay. Next question. Run with me tomorrow, six o'clock, the river."), { choose: [
      A("You're on.", [{ flag: 'eqx-ans-aki-ran' }, L('akihiko', 'happy', "Six. Not six-oh-five. I'll know.")]),
      A("Ask me when it isn't six o'clock.", L('akihiko', 'happy', "It's always six o'clock somewhere. Fine. Offer stands."))
    ] }])
  ]);

  moment('eqx-ans-curfew', { slot: 'late', after: '4/20', until: '5/6', time: 'Late',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom', music: 'tender' }, [
    N("Half past eleven, and the lounge had emptied the way it did now, everyone drifting upstairs a little before midnight and pretending it was because they were tired. Junpei was the last one on the couch, his betting book open on his knee, writing in it with his tongue between his teeth."),
    { n: "He didn't look up. He just turned the book round so she could see the new page. WHO WOULD'VE BEEN GROUNDED FIRST, it said, and under it every name in the house, and no odds yet.", sfx: 'page' }
  ], 'junpei', 'happy', "Research question. Back home, did you have a curfew? I need data.", [
    A("Ten o'clock, and I broke it constantly.", L('junpei', 'happy', "Knew it. Knew it. Putting you at two to one.")),
    A("No. Nobody was really checking.", L('junpei', 'serious', "...Oh. Okay. I'll, uh. I'll put you down as house rules. Ours. We check.")),
    W('syracuse', "There was a girl at the front door with a sign-in sheet. I was on it a lot.", L('junpei', 'surprised', "A sign-in sheet? That's Mitsuru's dream. Don't tell her. She'll laminate one.")),
    W('incheon', "There was a stair that creaked. Everyone knew which one. Nobody fixed it.", L('junpei', 'serious', "So the whole house knew when you snuck out, and nobody said anything. Man. That's kind of nice, actually.")),
    W('seoul', "Midnight. My dad waited up in the dark so I'd think he was asleep.", L('junpei', 'sad', "...Yeah. Mine did that too. Before. Okay, I'm not putting odds on that one.")),
    R('junpei', 2, 'Junpei', "Midnight. Here, too, apparently. Go to bed.", [N("He looked at the clock over the door, the hand getting close, the red not here yet but somewhere behind the plaster, waiting, and he shut the book."), L('junpei', 'neutral', "Yeah. Yeah, okay. You first. I'll get the lights.")])
  ]);

  /* ══ May ══ */

  moment('eqx-ans-are-you-okay', { slot: 'early', after: '5/6', until: '5/20', schoolOnly: true, time: 'Early Morning',
    place: 'Iwatodai Dorm · Hallway', bg: 'iwatodaidorm-hallway', music: 'tender' }, [
    N("Golden Week had gone by like weather, the beach and the rain and the cards, and the house had come back from it louder, and Solar had come back from it quieter, and the only person who'd said anything about it was Yukari, who caught her in the upstairs hall with her shoes in her hand."),
    { n: "She didn't ask in front of anyone. She waited until the bathroom door shut behind the last of the others, and then she leaned on the wall beside Solar's door like she'd just happened to stop there.", sfx: 'door-close' } // Dec 13 2026 (review) (no first-years live at the dorm)
  ], 'yukari', 'serious', "Hey. Are you okay? Like, actually. Not the answer you give Junpei.", [
    A("I'm fine. Really.", [{ flag: 'eqx-ans-yukari-fine' }, L('yukari', 'sad', "...Okay. I'll stop asking. For today.")]),
    A("No. Not really.", [{ flag: 'eqx-ans-yukari-truth' }, L('yukari', 'sad', "Okay. Thanks for not lying. That's all I wanted. ...You don't have to say why.")]),
    W('syracuse', "I keep waking up thinking I'm late for something in Syracuse. A class. A game. I don't even know.", [{ flag: 'eqx-ans-yukari-truth' }, L('yukari', 'serious', "That sounds awful. And kind of normal? I still wake up thinking I'm a second-year.")]),
    W('incheon', "I miss a kitchen in Incheon so much my teeth hurt. That's the truth.", [{ flag: 'eqx-ans-yukari-truth' }, L('yukari', 'sad', "Your teeth. Okay. I'll make something. It won't be that kitchen. It'll be something.")]),
    W('seoul', "There's a library in Seoul I keep reaching for. Like it's in the next room.", [{ flag: 'eqx-ans-yukari-truth' }, L('yukari', 'happy', "Ours closes at six and the librarian hates fun. But it's in the next room. Kind of.")]),
    F('eqx-flour-shown', "because you showed Akihiko the flour on the door", "Not since the door handle. I keep checking it.", [{ flag: 'eqx-ans-yukari-truth' }, L('yukari', 'serious', "Me too. Every night. I didn't want to say. ...Okay. So now there's two of us checking.")])
  ]);

  moment('eqx-ans-hanni-miss', { slot: 'after', after: '5/6', until: '5/22', schoolOnly: true, time: 'After School',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom' }, [
    N("Hanni had commandeered the lounge's one good table for what she called a study session, which was her homework on one side and a bag of the konbini's worst gummy sharks on the other and no studying at all. She pushed the bag across without being asked."),
    { n: "The house was out. {.Even the fridge seemed to be holding its breath..} She bit the head off a shark and looked at Solar over it.", sfx: 'bag' }
  ], 'hanni', 'neutral', "Okay, nobody's home. Real question. Do you miss it?", [
    A("Every day. You?", L('hanni', 'sad', "Every day. Okay. Good. I mean, not good. But good that it's both of us.")),
    A("I try not to think about it.", L('hanni', 'serious', "Yeah. That works until about ten at night. Then it really doesn't.")),
    W('syracuse', "You were there. The house in December. You know what I miss.", L('hanni', 'sad', "The heater that clanked. Hyein's hair dryer at seven. Your boots by the door, always the wrong way round. ...Yeah. I know.")),
    W('incheon', "I miss the noise in Incheon. Ten people in one kitchen. Here it's almost that, but not quite.", L('hanni', 'happy', "Almost. We'll work on it. I can be three people if I try.")),
    W('seoul', "I miss being nobody in Seoul. Just a girl with a library card.", L('hanni', 'surprised', "You? Nobody? I don't believe that for one second. ...But I get it.")),
    R('hanni', 3, 'Hanni', "Give me the last shark and I'll tell you.", [N("Hanni held the last shark up between two fingers, considering, and then bit it in half and gave her the tail."), L('hanni', 'happy', "Half. That's the deal. Now talk.")])
  ]);

  moment('eqx-ans-ken-dogs', { slot: 'evening', after: '5/8', until: '5/26', time: 'Evening',
    place: 'Iwatodai · Dorm Street', bg: 'eqx-iwatodai-dorm-street-dusk', music: 'tender' }, [
    { n: "Ken walked Koromaru at seven every night, the long loop by the shrine and back, and since Golden Week he'd asked Solar to come, without making it sound like asking. Koromaru trotted ahead with his ears up, stopping at every lamp post to read the news.", sfx: 'steps-concrete' },
    N("At the corner Koromaru sat down, all at once, and looked back at her, and wagged once, which was his whole opinion on the matter.")
  ], 'ken', 'neutral', "Did they have dogs where you lived? Before?", [
    A("Lots. None as smart as him.", [L('ken', 'happy', "Obviously. He knows that. Don't say it too loud, he'll get a big head."), L('koromaru', 'happy', "Wuf.")]),
    A("Not mine. I always wanted one.", L('ken', 'serious', "Well. He's sort of yours now. He sleeps against your door. That counts.")),
    W('syracuse', "Big ones, in the snow. They looked like they were made of it.", L('ken', 'surprised', "Made of snow. Koro would hate that. He'd eat it, though.")),
    W('incheon', "There was a fat old one at the fish market who stole from everybody.", L('ken', 'happy', "Koromaru would never. ...Okay, he took Junpei's croquette. Once. Twice.")),
    W('seoul', "Little ones in coats, in Seoul. In winter people dressed them up.", L('ken', 'flustered', "In coats? ...Do you think he'd want a coat? Don't tell anyone I asked.")),
    F('eqx-gw-dog', "because you took Koromaru your rice cake", "None who'd turn down a rice cake like he did.", [N("Ken looked down at the dog, and the dog looked up at Ken, and for a second neither of them was a child or a dog, just two people who'd seen the same thing on a back step."), L('ken', 'serious', "He knew. He always knows. I'm glad you took it to him.")])
  ]);

  moment('eqx-ans-minji-camera', { slot: 'lunch', after: '5/10', until: '5/27', schoolOnly: true, time: 'Lunch',
    place: 'Gekkoukan High · Rooftop', bg: 'rooftop-day' }, [
    { n: "Minji filmed lunch the way other people ate it, steadily, without thinking about it. The little camera came up out of her pocket at the top of the stairs and stayed up, panning the benches, the fence, the bay, and then Solar, who had rice in her mouth.", sfx: 'beep' },
    N("She didn't put it down. She never put it down for that. She just waited, {!red light on!}, until Solar swallowed.")
  ], 'minji', 'neutral', "For the record. Where are you right now?", [
    A("The roof. Eating. Badly.", L('minji', 'happy', "Badly. Great. That's the title.")),
    A("Turn it off, Minji.", [N("She did, which was rarer than anyone knew. She put the camera face down on her knee and kept her hand on it."), L('minji', 'serious', "Okay. Off. ...I just want proof we were here. In case.")]),
    W('syracuse', "Syracuse. In my head it's always Syracuse at lunch.", L('minji', 'sad', "Same. The light up there at noon in December. It was so thin. This is too bright.")),
    W('incheon', "Somewhere with the tide out. Incheon. The mud shining.", L('minji', 'surprised', "I've never seen it. Describe it for the camera. No, wait. Just to me.")),
    W('seoul', "On a different roof. In Seoul. With the same bad rice.", L('minji', 'happy', "All roofs are the same roof. I'm keeping that.")),
    S('charm', 3, "(Look straight down the lens and smile like it's a cover shoot.)", L('minji', 'flustered', "...Okay. Wow. Okay, I'm keeping that forever, sorry, that's mine now."))
  ]);

  moment('eqx-ans-that-song', { slot: 'late', after: '5/12', until: '5/27', time: 'Late',
    place: 'Iwatodai Dorm · Laundry Room', bg: 'eqx-iwatodaidorm-laundryroom-night', music: 'tender' }, [
    N("The laundry room at eleven was the warmest place in the dorm and the only one with a lock on the inside, which was why Haechan was always in it. The machines thumped round. He was sitting on the folding table with his back against the wall and his eyes shut."),
    { n: "She was folding his shirts, because he never did, and humming, and didn't know she was humming until his eyes opened.", sfx: 'cloth' }
  ], 'haechan', 'neutral', "You were humming again. That song. Where's it from?", [
    A("Just something stuck in my head.", L('haechan', 'happy', "It's stuck in mine now too. Thanks a lot.")),
    A("No idea. It was just there when I woke up.", L('haechan', 'serious', "Songs don't just show up. ...Okay, sometimes they do. Here they do.")),
    W('syracuse', "You played it. In Syracuse. You don't remember?", L('haechan', 'happy', "I remember. I wanted to see if you did.")),
    W('incheon', "You hummed it first. In Incheon, in the car.", L('haechan', 'sad', "...Yeah. I did, didn't I. With the window down. You told me I was flat.")),
    W('seoul', "A song everyone in Seoul had on repeat.", L('haechan', 'surprised', "Seoul. I've never been there with you. Teach it to me, then. The Seoul version.")),
    R('haechan', 3, 'Haechan', "(Hum it back at him, louder.)", L('haechan', 'happy', "Okay, okay, you've got pitch. Show-off. Fold my shirts in tune.")),
    F('eqx-hs-roof-stayed', "because you asked him for the same corner of the roof", "From the roof. You hum it at lunch when you're watching the gate.", L('haechan', 'flustered', "I do not. ...Do I? Great. So everybody in 3-F knows it now."))
  ]);

  /* ══ June ══ */

  moment('eqx-ans-written-home', { slot: 'early', after: '6/1', until: '6/12', schoolOnly: true, time: 'Early Morning',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway', music: 'school' }, [
    N("Mitsuru was in the front hall in her university blazer at seven, with her phone in one hand and a folder in the other, doing three things at once and all of them perfectly, and she stopped doing two of them when Solar came down the stairs in the new summer blouse."),
    { n: "The phone in her hand had a thread open. Solar could see the shape of it from the stairs: messages going out, a read receipt under each, nothing coming back.", sfx: 'beep' }
  ], 'mitsuru', 'neutral', "A question I've been meaning to ask. Have you written home? Any of them?", [
    A("Every night. They read it. That's all.", L('mitsuru', 'sad', "That's what everyone tells me. Read, and nothing. ...Keep writing. I'll keep logging them.")),
    A("No. I can't make myself.", L('mitsuru', 'serious', "That's allowed. I won't put it in the folder.")),
    W('syracuse', "I wrote to Syracuse. Just that it snowed here once. It didn't.", L('mitsuru', 'serious', "You lied about the weather. That's... very human. I don't think anyone minds.")),
    W('incheon', "I wrote to Incheon to say I'm eating. That's the only thing they'd ask.", L('mitsuru', 'happy', "Then you'd better be eating. I'll check. I check everything else.")),
    W('seoul', "I wrote a whole letter to Seoul and deleted it before it sent.", L('mitsuru', 'sad', "I do that too. To my father. Every week. ...We should start a club. We won't.")),
    F('eqx-ans-yukari-truth', "because you told Yukari the truth in May", "I haven't. Yukari knows why. I told her.", L('mitsuru', 'serious', "Then I'll ask Yukari nothing and trust that someone's watching you. Good.")),
    R('mitsuru', 3, 'Mitsuru', "Have you? To your father?", [N("Mitsuru looked at the phone in her hand for a long moment, and then put it in her pocket, which was its own answer."), L('mitsuru', 'neutral', "We'll be late. Walk with me to the station.")])
  ]);

  moment('eqx-ans-did-you-eat', { slot: 'after', after: '6/2', until: '6/18', schoolOnly: true, time: 'After School',
    place: 'Kirijo Guesthouse · Kitchen', bg: 'eqx-guesthouse-kitchen-night' }, [
    N("Jungwon cooked the way he did homework, neatly, in order, every pan washed before the next one came out, and the guesthouse kitchen smelled of sesame oil and the cheap Japanese soy sauce he'd stopped complaining about in April. Nobody else was down yet."),
    { n: "He didn't turn round when she came in. He just took a second bowl down from the shelf, the way you would for someone you'd been setting a place for in two different lives.", sfx: 'plate' }
  ], 'jungwon', 'neutral', "Did you eat?", [
    A("Not yet.", L('jungwon', 'serious', "I knew. Sit. It's nearly done.")),
    A("I had something at school.", L('jungwon', 'happy', "A melon bread isn't something. Sit.")),
    W('seoul', "You asked me that every day in Seoul. Outside the library. Every single day.", L('jungwon', 'happy', "And you lied every single day. So I'm asking again. Sit.")),
    W('incheon', "In Incheon nobody asked. There was just always a bowl.", L('jungwon', 'sad', "Ten people and a bucket of fish. ...Yeah. I'm trying for that. It's two bowls. It's a start.")),
    W('syracuse', "In Syracuse I lived on coffee and whatever was in the fridge with my name on it.", L('jungwon', 'surprised', "That's not food. That's a crime. Sit down.")),
    F('eqx-supper-stayed', "because you stayed for Mrs. Oka's supper", "I ate at the boarding house. Mrs. Oka made me stay.", [N("He put the spoon down. Very carefully, on the rest, the way you put a thing down that you'd been about to drop."), L('jungwon', 'serious', "...Okay. Eat this anyway. Eat mine.")]),
    R('jungwon', 3, 'Jungwon', "(Take the second bowl off him and serve both.)", L('jungwon', 'flustered', "That's my job. ...Fine. Not too much rice for me. You always do too much rice."))
  ]);

  moment('eqx-ans-which-way-sea', { slot: 'evening', after: '6/8', until: '6/24', time: 'Evening',
    place: 'Iwatodai · Riverside', bg: 'eqx-iwatodai-riverside-night', music: 'tender' }, [
    { n: "The rainy season had stopped for one evening, as if to breathe, and Yunjin had dragged her out to the river before it could change its mind. The water was high and brown and fast, and the air smelled of wet stone and the grass on the embankment and, faintly, under it, salt.", sfx: 'steps-grass' },
    N("Yunjin stood on the bottom step with her hands in her jacket and her chin up, the way she stood on any edge, and didn't look at Solar when she asked.")
  ], 'yunjin', 'neutral', "Which way's the sea from here? I keep losing it.", [
    A("That way. Downstream.", L('yunjin', 'serious', "Downstream. Right. Obviously. ...I knew that.")),
    A("I don't know. I lose it too.", L('yunjin', 'sad', "Good. Not good. You know what I mean.")),
    W('incheon', "Behind you. It's always behind you when you're not looking. Like at home.", L('yunjin', 'sad', "At home you could smell it from the bed. The mudflats. Low tide in the morning. ...Don't make me cry on a step, Sol.")),
    W('syracuse', "There's no sea in Syracuse. Just a lake that acts like one.", L('yunjin', 'happy', "A lake that acts like the sea. That's the most you thing I've ever heard.")),
    W('seoul', "In Seoul I used to find the river and pretend.", L('yunjin', 'serious', "Pretending's allowed. I'm pretending right now.")),
    S('courage', 3, "(Take her hand and walk her down to the water's edge.)", [N("The bank was slick. Yunjin's hand was cold and held on hard, and at the edge she crouched and put her fingers in the river and lifted them to her mouth, the way you'd check, and made a face."), L('yunjin', 'happy', "Fresh. Disgusting. Okay. Thanks.")])
  ]);

  moment('eqx-ans-u-up', { slot: 'late', after: '6/14', until: '6/30', time: 'Late',
    place: "Iwatodai Dorm · Solar's Room", bg: 'eqx-solar-dormroom-night', music: 'tender' }, [
    { n: "The red hour came and went at midnight the way it always did now, the room going {!the color of the inside of a mouth!} and then back, and she lay with her eyes open through all of it and counted, and at ten past one the flip phone buzzed against the pillow.", sfx: 'glitch' }, // Dec 13 2026 (review) (the June red hour runs to about 1:05)
    { phone: [{ from: 'haechan', t: 'u up' }], contact: 'haechan' },
    { n: "Two letters. Under them, the little dots of him typing more, and then not, and then typing again. One floor down, through the boards, she could hear a dryer thumping.", sfx: 'beep' }
  ], null, null, null, [
    A("(Write back: yeah.)", [{ flag: 'eqx-ans-hc-up' }, { phone: [{ from: 'solar', t: 'yeah' }, { from: 'haechan', t: 'ok' }, { from: 'haechan', t: 'just checking the hour let you go' }, { from: 'haechan', t: 'go to sleep' }], contact: 'haechan' }]),
    A("(Leave it. Pretend to be asleep.)", [{ flag: 'eqx-ans-hc-asleep' }, N("She turned the phone face down. After a while the dryer stopped, and the stairs creaked, and somebody stood outside her door for the length of a breath and went away again.")]),
    W('syracuse', "(Write back: roof?)", [{ flag: 'eqx-ans-hc-up' }, { phone: [{ from: 'solar', t: 'roof?' }, { from: 'haechan', t: 'its not that roof' }, { from: 'haechan', t: 'no snow' }, { from: 'haechan', t: 'bring a blanket anyway' }], contact: 'haechan' }]),
    W('incheon', "(Write back: stair?)", [{ flag: 'eqx-ans-hc-up' }, { phone: [{ from: 'solar', t: 'stair?' }, { from: 'haechan', t: 'there isnt a seventh stair here' }, { from: 'haechan', t: 'i counted' }, { from: 'haechan', t: 'sit on the fourth with me' }], contact: 'haechan' }]),
    R('haechan', 4, 'Haechan', "(Don't answer. Go down to the laundry room.)", [{ flag: 'eqx-ans-hc-up' }, N("He was on the folding table with the phone still open in his hand, mid-word, and he looked up when the door went and didn't finish it."), L('haechan', 'flustered', "I was going to say good night. That's all I was going to say.")]),
    S('courage', 3, "(Call him.)", [{ flag: 'eqx-ans-hc-up' }, N("He picked up before it rang. Neither of them said anything for a while. She could hear the dryer through the phone and through the floor at the same time, a half second apart."), L('haechan', 'neutral', "...Hi. Okay. Hi. Go to sleep. Leave it on.")])
  ]);

  /* ══ July ══ */

  moment('eqx-ans-hyein-makeup', { slot: 'early', after: '7/1', until: '7/14', schoolOnly: true, time: 'Early Morning',
    place: 'Iwatodai Dorm · Bathroom', bg: 'iwatodaidorm-hallway', music: 'school' }, [
    { n: "Hyein took the bathroom mirror every morning at six-forty, for exactly twelve minutes, and did her whole face for a school day with the care of somebody doing it for a camera. Liner. Lashes. A tint on the lips that nobody at Gekkoukan was technically allowed to wear.", sfx: 'click' },
    N("Solar came in to brush her teeth and Hyein met her eyes in the mirror and held the lip tint up like a question.")
  ], 'hyein', 'neutral', "Is it weird I still do all this? For people who aren't even here?", [
    A("No. It's yours. Do it.", L('hyein', 'happy', "It is mine. Okay. Good. I needed one person to say it.")),
    A("A little. But I get it.", L('hyein', 'serious', "A little's fine. I'm a little weird. You're a little weird.")),
    W('syracuse', "You did it every morning in Syracuse too, with the hair dryer going. It sounded like home.", L('hyein', 'sad', "The dryer. Oh my god. Hanni used to yell over it. ...Okay, I'm not crying, it's the liner.")),
    W('seoul', "In Seoul I wore none of it and everyone looked anyway.", L('hyein', 'surprised', "Rude. Okay. Teach me none of it. No, don't. I'll die.")),
    W('incheon', "In Incheon the girls did my face for me in a studio in Songdo. I just sat still.", L('hyein', 'happy', "I'd do yours. Sit. Sit, sit, you've got six minutes left of my twelve.")),
    S('charm', 3, "(Take the tint off her and do the last coat yourself.)", [N("Hyein held still and looked at the ceiling while Solar did it, very still, and when it was done she checked it in the mirror and didn't say anything for a second."), L('hyein', 'flustered', "...That's better than mine. I hate you. Do it tomorrow too.")]),
    R('hyein', 3, 'Hyein', "Do it for me, then. I'm here.", L('hyein', 'happy', "You're here. Yeah. Okay. Then it's not for nobody."))
  ]);

  moment('eqx-ans-fifth-note', { slot: 'after', after: '7/2', until: '7/16', schoolOnly: true, time: 'After School',
    place: 'Iwatodai Station', bg: 'eqx-iwatodai-station', music: 'tender' }, [
    { n: "There was a piano in the station concourse that anyone could play, an upright with a cigarette burn on the lid, and since he'd come through Mark played it at five every evening for the commuters who didn't stop. Four notes, again and again. Then something else.", sfx: 'pluck' },
    N("She'd finished it, the first time, without thinking: the fifth note, the one he always left out. He'd stopped playing. Today he waited until she walked past to start.")
  ], 'mark', 'neutral', "You know the fifth note. Every time. How?", [
    A("I don't know. It's just the next one.", L('mark', 'serious', "It's not just the next one. There are four next ones. You always pick that one.")),
    A("You played it for me once.", L('mark', 'sad', "...Yeah. I did. I wasn't sure you'd remember that.")),
    W('syracuse', "You played it in Syracuse. More than once. Usually when you thought nobody was listening.", L('mark', 'sad', "I always think nobody's listening. That's why I play it.")),
    W('seoul', "There was a practice room in Seoul with a piano like this one. I taught myself on it.", L('mark', 'surprised', "Taught yourself. Of course you did. ...Play the next bit, then.")),
    W('incheon', "In Incheon there was an old piano nobody tuned. You learned which keys lied.", L('mark', 'serious', "This one lies too. The F. You'll hear it.")),
    R('mark', 2, 'Mark', "(Sit down on the bench beside him and play it yourself.)", [N("He moved over without saying anything, half the bench, and she played the four and the fifth, and he played the bass under it, and a woman with shopping bags stopped and listened and then went for her train."), L('mark', 'neutral', "Okay. Same time tomorrow. Don't make it a thing.")])
  ]);

  moment('eqx-ans-whats-missing', { slot: 'evening', after: '7/5', until: '7/20', time: 'Evening',
    place: 'Iwatodai Dorm · Kitchen', bg: 'iwatodaidorm-kitchen' }, [
    { n: "Shinjiro was making curry for fourteen, which meant the dorm's two biggest pots and a cutting board the size of a door, and he didn't ask her to help, he just moved over and put an onion and a knife in front of her and went on stirring.", sfx: 'chop' },
    N("He held the spoon out after a while, over his cupped hand so nothing dripped, and watched her face while she tasted it, the way he watched a fight.")
  ], 'shinjiro', 'neutral', "What's it missing. Don't say nothing.", [
    A("Salt.", L('shinjiro', 'neutral', "Yeah. I knew that. I wanted to see if you'd say it.")),
    A("Nothing. It's good.", L('shinjiro', 'serious', "I said don't say nothing. ...Fine. It's good. Go chop.")),
    W('incheon', "Garlic. A lot more garlic. Somebody I know would put in a whole head.", L('shinjiro', 'surprised', "A whole head? For fourteen? ...Show me. If it's bad it's on you.")),
    W('syracuse', "Honestly? Hot sauce. The kind from a frat house fridge.", L('shinjiro', 'neutral', "I don't know what that is and I'm not asking.")),
    W('seoul', "My mom in Seoul put an apple in hers. Grated. Don't laugh.", L('shinjiro', 'happy', "I'm not laughing. That's real. Get me an apple.")),
    F('eqx-supper-stayed', "because you stayed for Mrs. Oka's supper", "It needs... it tastes like hers. The boarding house. Sweeter.", [N("He took the spoon back, and tasted it himself, and stood there for a moment with it in his mouth, and then put the whole thing in the sink."), L('shinjiro', 'serious', "Don't say that. Don't say that about my food.")]),
    R('shinjiro', 3, 'Shinjiro', "You. It's missing you sitting down and eating some of it before it goes out.", L('shinjiro', 'flustered', "...Shut up. Get a bowl."))
  ]);

  moment('eqx-ans-going-back', { slot: 'lunch', after: '7/9', until: '7/20', schoolOnly: true, time: 'Lunch',
    place: 'Gekkoukan High · Rooftop', bg: 'rooftop-day' }, [
    N("Jihoon didn't eat lunch, he sat near it. He'd found the one corner of the roof the wind didn't reach and claimed it in April, and he sat in it now with his knees up and a can of something sweet that he wasn't drinking, his blazer off, his sleeves pushed up past where the teachers liked them."),
    N("He watched the bay for a long time before he said anything, and when he did {_he said it to the bay_}.")
  ], 'jihoon', 'neutral', "You ever think about going back for good? Like, really think about it?", [
    A("Every day.", L('jihoon', 'serious', "Yeah. Me too. I just wanted somebody else to say it first.")),
    A("I try not to.", L('jihoon', 'neutral', "Smart. I'm not smart.")),
    W('seoul', "To Seoul? All the time. Then I remember what was waiting there.", L('jihoon', 'sad', "Yeah. Everything that was waiting is still waiting. That's the problem with home. It's patient.")),
    W('incheon', "I think about Incheon and then I think about the tide, how it always comes back.", L('jihoon', 'serious', "Comes back. Huh. Does it, though?")),
    W('syracuse', "Syracuse, sometimes. It was cold. I miss being cold for normal reasons.", L('jihoon', 'happy', "Normal reasons. God. Imagine.")),
    F('eqx-hill1-smiled', "because you smiled for the First Hill", "(Smile, and don't answer.)", [N("He looked at her, finally, and the look went on a beat too long."), L('jihoon', 'serious', "Don't. You smile like you're paying for something. I'd know.")]),
    R('jihoon', 3, 'Jihoon', "(Take the can off him and drink half.)", L('jihoon', 'happy', "Thief. ...Keep it. It tastes better when it's stolen."))
  ]);

  moment('eqx-ans-claw', { slot: 'after', after: '7/23', until: '8/8', offOnly: true, time: 'Afternoon',
    place: 'Port Island · Game Panic', bg: 'eqx-gamepanic-inside' }, [
    { n: "Cherry had spent nine hundred yen on one claw machine and would have spent a thousand more if Solar hadn't stood between her and the change machine. The prize was a pink rabbit with one ear inside out. The claw kept closing on its head and letting go, closing and letting go, like it was being polite.", sfx: 'coins' },
    N("She leaned on the glass with both palms and glared at the rabbit and then, sideways, at Solar.")
  ], 'cherry', 'neutral', "Bet you were way worse at these back home. Go on. Admit it.", [
    A("Terrible. Never won once.", L('cherry', 'happy', "Ha. Good. I needed that.")),
    A("I was actually really good.", L('cherry', 'serious', "Liar. Prove it. Hundred yen. Go.")),
    W('seoul', "There was one by the station in Seoul. You emptied it, remember? The owner banned you.", L('cherry', 'happy', "He did NOT ban me, he asked me nicely to leave forever. Different thing.")),
    W('syracuse', "In Syracuse they were all in a bowling alley and they were all rigged.", L('cherry', 'serious', "They're all rigged. That's the fun. You're beating a liar.")),
    W('incheon', "In Incheon the arcade had a fortune machine. It told me something I didn't want to hear.", L('cherry', 'surprised', "Okay, creepy. Don't play that one here. I mean it.")),
    S('courage', 3, "(Shove her over and do it in one go.)", [N("The claw came down, closed on the rabbit's inside-out ear, and lifted it, and held it, and dropped it in the chute, and Cherry screamed so loud the man at the counter looked up."), L('cherry', 'happy', "That's mine. That's my rabbit. You won it for me, that's the rule.")]),
    R('cherry', 3, 'Cherry', "Worse than you. Nobody's worse than you.", L('cherry', 'happy', "Rude. Correct. Rude."))
  ]);

  /* ══ August ══ */

  moment('eqx-ans-where-look', { slot: 'early', after: '8/1', until: '8/8', offOnly: true, time: 'Morning',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom', music: 'tender' }, [
    N("Fuuka had the dorm's old laptop open on her knees at eight in the morning, the summer heat already in the lounge, and she was listening to something on it with one earbud, very still, her head on one side the way she listened in the Well."),
    { n: "She took the earbud out when Solar sat down. Her eyes were red at the rims. She didn't explain, and she didn't wipe them.", sfx: 'click' }
  ], 'fuuka', 'neutral', "If I could find one place for you, anywhere, where would you want me to look?", [
    A("Right here. I'm right here.", L('fuuka', 'sad', "I know. I can see you. I just can't... reach you, at midnight. It's like you're one room over.")),
    A("You don't have to look for me, Fuuka.", L('fuuka', 'happy', "I do, though. It's the only thing I'm good at.")),
    W('syracuse', "Syracuse. A rooftop in the snow. That's where I always end up in my head.", L('fuuka', 'serious', "A rooftop. Okay. I'll listen for the snow. It has a sound, did you know? A sort of hush.")),
    W('incheon', "Incheon. The garden step. Somebody's always sitting on it.", L('fuuka', 'happy', "A step. That's easy. Steps are easy to find.")),
    W('seoul', "Seoul. The library, in the stacks at the back. Nobody ever went there.", L('fuuka', 'sad', "Nobody went there. That's where I'd hide too.")),
    F('eqx-flour-shown', "because you showed Akihiko the flour on the door", "Check the front door handle. Every night. That's where I'd want you to look.", L('fuuka', 'serious', "I already do. At eleven-fifty. ...I didn't know you knew.")),
    R('fuuka-chenle', 3, 'Fuuka & Chenle', "Wherever Chenle's playing music too loud. Follow that.", L('fuuka', 'happy', "He'd love that. Don't tell him. He'll turn it up."))
  ]);

  moment('eqx-ans-correct-sky', { slot: 'evening', after: '8/13', until: '8/24', time: 'Evening',
    place: 'Iwatodai Dorm · Roof', bg: 'eqx-iwatodaidorm-roof-evening', music: 'tender' }, [
    N("Back from the trip, and the roof smelled of hot tar and the planters' wet soil, and Aigis was standing at the railing with her head tilted up the way she stood when she was recording, perfectly still, the evening going orange and then pink across her face and her face not changing."),
    N("She turned her head, {_only her head_}, when Solar came up the stairs.")
  ], 'aigis', 'neutral', "Solar-san. You have seen several skies. Which of them is the most correct?", [
    A("This one. It's the one I'm under.", L('aigis', 'happy', "That is an efficient answer. I will record it as correct.")),
    A("None of them, Aigis. That's not how skies work.", L('aigis', 'serious', "I suspected this. I will keep looking anyway.")),
    W('syracuse', "Syracuse's, in December. White, all day. You couldn't tell where the clouds stopped.", L('aigis', 'surprised', "A sky with no edges. That sounds... difficult to protect.")),
    W('incheon', "Incheon's at low tide. The mud reflected it. There were two.", L('aigis', 'serious', "Two skies. One above, one below. Yes. I have seen that, in the Well.")),
    W('seoul', "Seoul's. It was never dark. The city kept the lights on all night.", L('aigis', 'happy', "Never dark. I would like that sky. I would not have to count.")),
    F('eqx-ferry-stayed', "because you sat down on your bag at the ferry", "The one over the ferry dock. Where I sat down.", [N("Aigis was quiet for longer than she was usually quiet."), L('aigis', 'serious', "You looked as if you were waiting for a ferry that was already there. I did not like it. Please do not sit down there again.")]),
    R('aigis', 3, 'Aigis', "(Stand beside her and look up, and don't answer.)", L('aigis', 'neutral', "...Yes. This one. With you under it. I am changing my answer."))
  ]);

  moment('eqx-ans-cant-sleep', { slot: 'late', after: '8/15', until: '8/24', time: 'Late',
    place: 'Iwatodai · Konbini', bg: 'port-island-konbini-night', music: 'tender' }, [
    { n: "Half past one, the red gone over and the town back, and the konbini by the station lit up white and humming like nothing had happened, which for the konbini nothing had. Jaehyun was in the drinks aisle in a T-shirt and his father's old sandals, holding two cans and putting neither back.", sfx: 'beep' }, // Dec 13 2026 (review) (mid-August the red runs past one)
    N("He saw her come in and didn't look surprised. Nobody in Iwatodai looked surprised at half past one anymore.") // Dec 13 2026 (review) (as above)
  ], 'jaehyun', 'neutral', "What do you get? When you can't sleep?", [
    A("Whatever's on sale.", L('jaehyun', 'happy', "Practical. Okay. These are on sale. Both.")),
    A("Nothing. I just come in for the light.", L('jaehyun', 'serious', "Yeah. ...Yeah, that's why I come in too.")),
    W('syracuse', "In Syracuse? Bad coffee from the place on the corner and a walk round the quad.", L('jaehyun', 'happy', "The corner place. God. That coffee was a hate crime. I miss it.")),
    W('incheon', "In Incheon there was a pojangmacha that stayed open. I'd sit and not order.", L('jaehyun', 'serious', "And they let you. Yeah. People let you sit, at home.")),
    W('seoul', "In Seoul? Banana milk. Always banana milk.", L('jaehyun', 'surprised', "They have it. Top shelf. I'll reach. You're short.")),
    S('kindness', 3, "You first. What's keeping you up?", [N("He looked at the cans in his hands for a while, and then put one back."), L('jaehyun', 'sad', "My dad used to snore through the wall at home. I keep waking up listening for it. ...Get the banana milk. My treat.")]), // Dec 13 2026 (review) (the window ends 8/24; Jaesang arrives 8/25)
    R('jaehyun', 3, 'Jaehyun', "(Take one of the cans and pay for both.)", L('jaehyun', 'flustered', "Hey. That's — okay. Next one's mine."))
  ]);

  moment('eqx-ans-breakfast-eomma', { slot: 'early', after: '8/27', until: '9/12', time: 'Morning',
    place: 'Oka Boarding House · Kitchen', bg: 'eqx-oka-dining-room-dawn', music: 'tender' }, [
    { n: "Solar had walked over to the boarding house at seven to help, which was a lie, and found her mother from the house by the harbor already in Mrs. Oka's kitchen in somebody else's apron, the rice on, the fish salted, everything ready as if she'd been told the time Solar would come.", sfx: 'pot' },
    N("Mrs. Oka was out at the market. The kitchen was theirs for twenty minutes. Her mother didn't turn from the stove.")
  ], 'miyeon-strangers', 'neutral', "What do you want for breakfast? And don't say you're not hungry.", [
    A("Whatever you're making.", L('miyeon-strangers', 'happy', "I'm making what you want. So tell me what you want.")),
    A("I'm not that hungry.", L('miyeon-strangers', 'serious', "I said don't say that. Sit.")),
    W('incheon', "The fish the way you make it at home. Crispy at the edges.", L('miyeon-strangers', 'happy', "At home. Yes. That's already in the pan. I knew before you came in.")),
    W('syracuse', "In Syracuse I ate cereal standing up. I'd like to sit down for once.", L('miyeon-strangers', 'sad', "Standing up. Like a horse. Sit down, then. Sit down and I'll bring it.")),
    W('seoul', "In Seoul my mom made soup every morning. Can we have soup?", L('miyeon-strangers', 'serious', "Your other mother's soup. ...I'll make mine. She'll make hers tomorrow. We'll see whose you finish.")),
    F('eqx-supper-stayed', "because you stayed for Mrs. Oka's supper", "Not the rice cakes. Anything but the rice cakes.", [N("Her mother stopped, the chopsticks still in her hand, and looked at the tin with the cranes on it on the counter."), L('miyeon-strangers', 'serious', "...No. No rice cakes. Not this morning.")]),
    R('parents-strangers', 2, 'Appa & Eomma', "(Take the other apron off the hook and stand next to her.)", L('miyeon-strangers', 'happy', "Wash the rice again. You never wash it enough."))
  ]);

  /* ══ September ══ */

  moment('eqx-ans-skip-class', { slot: 'lunch', after: '9/1', until: '9/17', schoolOnly: true, time: 'Lunch',
    place: 'Gekkoukan High · Classroom 3-F', bg: 'eqx-gekkoukan-classroom-day', music: 'school' }, [
    N("The second term, and 3-F had the smell of a classroom after a summer, chalk and floor wax and somebody's suntan lotion still, and Haechan had turned his chair round backwards to eat at her desk, which he did every day and which the class had stopped looking at in May."),
    { n: "He had the timetable out. He'd circled things on it in pen.", sfx: 'page' }
  ], 'haechan', 'neutral', "If you could skip one class here forever, no consequences, which one?", [
    A("Math. Obviously.", L('haechan', 'happy', "Coward's answer. Right answer.")), // Dec 13 2026 (Kat's answers) (American spelling)
    A("None. I like being in class with you.", L('haechan', 'flustered', "...Don't say that at a normal volume in 3-F.")),
    W('syracuse', "Whatever's at eight in the morning. I skipped every eight o'clock in Syracuse.", L('haechan', 'happy', "You did. You made me sign you in. I'm not doing it here, the teacher reads the register out loud.")), // Dec 13 2026 (review) (Mitsuru is at university)
    W('incheon', "We didn't have class in Incheon. We had the kitchen. I'd skip all of this for that kitchen.", L('haechan', 'sad', "Yeah. ...Yeah. Same. Don't make me miss it at lunch.")),
    W('seoul', "Whatever Hanlim's student council is doing right now. I'd skip it twice.", L('haechan', 'surprised', "I don't know what that means and I can tell I don't want to.")),
    F('eqx-hs-umbrella-held', "because you walked him past the well in the rain", "PE. The courtyard. I'd skip the courtyard forever.", [N("He looked out of the window, at the corner of the courtyard you could see from 3-F, and the plank lid, and the sign."), L('haechan', 'serious', "Done. I'll forge the note. Nobody's making you run laps round that.")]),
    R('haechan', 5, 'Haechan', "(Take his pen and circle the one he circled first.)", L('haechan', 'happy', "See, this is why we work. Same one. Same exact one."))
  ]);

  moment('eqx-ans-solji-sugar', { slot: 'evening', after: '8/28', until: '9/21', time: 'Evening',
    place: 'Oka Boarding House · Dining Room', bg: 'eqx-oka-dining-room', music: 'tender' }, [
    N("After supper the boarding house's dining room emptied out in stages, fathers first, to the porch and their cigarettes, then the girls, then the dishes, and her mother from Syracuse was always the last at the table, with two cups of coffee she'd made in Mrs. Oka's kettle and one of them pushed across to Solar's place before she sat down."),
    { n: "Her mother held the sugar bowl over the cup and waited, the spoon in it, {_like a test she'd already marked_}.", sfx: 'clink' }
  ], 'solji-runners', 'neutral', "Do you still take it with far too much sugar?", [
    A("Two. Like always.", L('solji-runners', 'happy', "Two. Good. I'd hate to have to learn you all over again.")),
    A("None, actually. I stopped.", L('solji-runners', 'surprised', "You stopped. ...When? Where was I?")),
    W('syracuse', "Three now. Finals week in Syracuse did that.", L('solji-runners', 'sad', "Three. Your father would have a speech about that. He's not here, so you get away with it.")),
    W('incheon', "My other mother in Incheon never let me have any. I'll take four.", L('solji-runners', 'happy', "Four. She's going to look at me. Let her look.")),
    W('seoul', "In Seoul I drank it black so I'd look older. It didn't work.", L('solji-runners', 'serious', "It never works. Two. Drink it like a person.")),
    R('parents-runners', 2, 'Jaesang & Solji', "(Take the spoon and put two in hers, too.)", [N("Her mother watched the sugar go in and didn't stop her, and drank it, and made a face, and drank it anyway."), L('solji-runners', 'happy', "Disgusting. Thank you.")])
  ]);

  moment('eqx-ans-kazuha-stand', { slot: 'after', after: '9/6', until: '9/22', time: 'After School',
    place: 'Oka Boarding House · Back Yard', bg: 'eqx-oka-back-yard' }, [
    N("Kazuha did her barre on the boarding house's back fence because there was nowhere else, one hand on the top rail, the persimmons heavy and green over her head, and she did it every evening in the same order whether anyone watched or not. Solar had stopped by to bring the girls their rehearsal schedule and had stood there too long."),
    { n: "Kazuha didn't stop. Pliés. Then, without looking round, she reached out and put two fingers flat between Solar's shoulder blades.", sfx: 'tap' }
  ], 'kazuha', 'neutral', "You stand like someone taught you once and you're still trying to forget. Where?", [
    A("Nowhere. I just slouch.", L('kazuha', 'happy', "No. Slouching is honest. This is a lie with good posture.")),
    A("I don't know. I'm always waiting for something to come up behind me.", L('kazuha', 'serious', "Ah. Yes. That's a different school. I go to it too, now.")),
    W('syracuse', "A dance studio in Syracuse. A mirror the whole length of the wall.", L('kazuha', 'happy', "A wall mirror. Then you know. Shoulders down. Down. There.")),
    W('incheon', "In Incheon I carried trays up and down a staircase for a month. You learn.", L('kazuha', 'surprised', "Trays. That's better training than mine. Show me your arms.")),
    W('seoul', "In Seoul a teacher used to hit the backs of our knees with a ruler.", L('kazuha', 'serious', "Mine used a fan. It's the same. We're the same.")),
    R('kazuha', 3, 'Kazuha', "(Put your hand on the fence beside hers and copy her.)", [N("For three counts of eight they did it together, the fence creaking, the persimmons not moving, and Kazuha didn't correct her once, which Solar decided was a compliment."), L('kazuha', 'happy', "Tomorrow. Same time. Wear shoes that aren't those.")])
  ]);

  /* ══ October (the mothers are gone) ══ */

  moment('eqx-ans-do-your-hair', { slot: 'early', after: '10/1', until: '10/16', schoolOnly: true, time: 'Early Morning',
    place: "Iwatodai Dorm · Solar's Room", bg: 'eqx-solar-dormroom-day', music: 'tender' }, [
    { n: "The winter uniform, the blazer back on, the first cold in the mornings, and Solar had stood in front of the mirror with the brush in her hand for long enough that Yukari, passing her open door, came in without knocking and took the brush off her.", sfx: 'cloth' },
    N("{.Nobody in the house said the word mother this month..} They said the boarding house. They said them. They said since the bridge. Yukari stood behind her, and met her eyes in the glass, and didn't start yet.")
  ], 'yukari', 'neutral', "Let me. Who used to do your hair, before? You don't have to say.", [
    A("Nobody. I did it myself.", L('yukari', 'sad', "Then I'll do it. Hold still. You've got a knot like a fist back here.")),
    A("(Don't answer. Just hold still.)", N("Yukari did it in silence, slowly, the whole length, the way you'd do it for somebody who'd been sick, and put it up, and pinned it, and left her hand on Solar's shoulder for a second before she went.")),
    W('syracuse', "My mom from Syracuse. Sunday mornings. She'd make me sit on the kitchen floor.", L('yukari', 'sad', "...Okay. Sit on the floor, then. I'll do Sunday morning. It's a school day. Whatever.")), // Dec 13 2026 (review) (the window has no fixed weekday)
    W('incheon', "Eomma in Incheon. She pulled too hard. I'd give anything for her to pull too hard.", [N("Yukari's hands stopped. Then they started again, and pulled, hard, and Solar laughed out loud, which neither of them expected.")]),
    W('seoul', "My mom in Seoul did it while she yelled at me about school. Every morning.", L('yukari', 'happy', "Your grades are terrible and you never call. There. How's that?")),
    F('eqx-ans-yukari-truth', "because you told Yukari the truth in May", "My moms. All three. You know that. You knew it in May.", L('yukari', 'sad', "I know. I just wanted you to say it to somebody this month. Hold still.")),
    R('yukari', 5, 'Yukari', "You, now. Apparently.", L('yukari', 'flustered', "Apparently. Fine. Every morning, then. Don't get used to it. Get used to it."))
  ]);

  moment('eqx-ans-seventh-stair', { slot: 'evening', after: '9/28', until: '10/20', time: 'Evening',
    place: 'Oka Boarding House · Stairs', bg: 'eqx-oka-dining-room', music: 'tender' }, [
    { n: "Her father from the house by the harbor sat on the boarding house's stairs at night now, on the seventh one up, with his elbows on his knees and his hands hanging, and said nothing, very loudly. Nobody had asked him to come in. Nobody had asked him to stop.", sfx: 'creak' },
    N("She came in with the girls' rehearsal clothes from the dryer and he moved over, without looking, a hand's width, on a stair that was only just wide enough for one.")
  ], 'taesang-strangers', 'neutral', "Sit. ...Do you remember the stair? At home?", [
    A("I remember.", L('taesang-strangers', 'neutral', "Good. Then you know what it's for.")),
    A("I try not to remember things right now, Appa.", L('taesang-strangers', 'sad', "...Yes. That's allowed, this month.")),
    W('incheon', "The seventh one. It creaks. You'd sit there when you couldn't sleep and pretend you were checking the door.", L('taesang-strangers', 'serious', "I was checking the door. ...And your mother would come down and sit on the eighth. And say nothing back.")),
    W('syracuse', "In Syracuse my dad called every Sunday for two minutes and then said he had to go. I'd sit on the stairs for that too.", L('taesang-strangers', 'sad', "Two minutes. He's down the hall. He sits on the porch. Go and give him three.")),
    W('seoul', "In Seoul we had a lift. No stairs. Nowhere to sit and wait.", L('taesang-strangers', 'neutral', "Then you learned it here. Sit.")),
    R('parents-strangers', 4, 'Appa & Eomma', "(Sit on the eighth stair, above him, and say nothing back.)", [N("He didn't turn round. After a long time he reached back without looking and put his hand over her foot on the stair above, and left it there, and that was the whole conversation."), L('taesang-strangers', 'neutral', "...Yes. Like that.")])
  ]);

  moment('eqx-ans-shinji-up', { slot: 'late', after: '10/8', until: '10/22', time: 'Late',
    place: 'Iwatodai Dorm · Kitchen', bg: 'iwatodaidorm-kitchen', music: 'tender', noFlags: ['dead.shinjiro'] }, [
    { n: "One in the morning, and the kitchen light on, and Shinjiro at the counter in the dark half of the room with a glass of water he wasn't drinking. He didn't sleep in the red. Everybody knew that. He sat it out with the lights on and his back to a wall.", sfx: 'glass' },
    N("He looked at her in the doorway {_the way he looked at doors now_}, all of them, before he let his shoulders down.")
  ], 'shinjiro', 'neutral', "Why are you up.", [
    A("Same reason as you.", L('shinjiro', 'serious', "Yeah. Sit down where I can see you.")),
    A("Water.", L('shinjiro', 'neutral', "Glasses are on the left. Take mine, I'm not drinking it.")),
    W('syracuse', "I kept dreaming it was snowing indoors.", L('shinjiro', 'serious', "Snowing. ...That's flour. You know that's flour, right? Don't eat anything from that house.")),
    W('incheon', "I dreamed I heard the tide and got up to shut the window. There's no tide here.", L('shinjiro', 'sad', "There's a tide. It's just in the wrong place.")),
    W('seoul', "I dreamed I was late for an exam in Seoul. That's all. A normal bad dream.", L('shinjiro', 'happy', "A normal one. Lucky. Keep it.")),
    C('asks.solar.supper', 'choose', "because you told Mrs. Oka it was up to you", "Somebody asked me to stay tonight. I said that's up to me.", [N("He put the glass down on the counter, very quietly."), L('shinjiro', 'serious', "Good. Keep saying that. Whoever it is. Keep saying it exactly like that.")]),
    R('shinjiro', 5, 'Shinjiro', "Because you were.", L('shinjiro', 'flustered', "...Go to bed. No. Sit. Fine. Sit."))
  ]);

  moment('eqx-ans-uchi', { slot: 'after', after: '10/25', until: '11/12', schoolOnly: true, time: 'After School',
    place: 'Kirijo Guesthouse · Lobby', bg: 'eqx-kirijo-guesthouse-lobby' }, [
    N("Jungwon had taken over a corner of the guesthouse lobby with timetables, three of them, train and bus and the Group's own minibus, and was teaching her father from Seoul to read them in Japanese, one station at a time, with a patience that looked from outside like nothing and was everything he had. Her father had gone back for his glasses. He'd been gone a while."), // Dec 13 2026 (review) (he doesn't live at the guesthouse)
    { n: "Jungwon tapped the page with his pencil, two words circled, and kept his voice down.", sfx: 'tap' }
  ], 'jungwon', 'neutral', "He asked me which word means home. There are two. Which one would you teach him?", [
    A("The one people say. Uchi.", L('jungwon', 'serious', "That's what I said. The one that's people, not the building.")),
    A("Neither. Teach him the station.", L('jungwon', 'sad', "Practical. ...He'd like that. He doesn't want the word right now.")),
    W('seoul', "The one he'd use in Seoul to say I'm home, standing in the door with his shoes still on.", L('jungwon', 'sad', "Tadaima. Yes. He says it every time he comes in here. To nobody. He doesn't know he's doing it in Japanese now.")),
    W('incheon', "In Incheon it was just the house. Everybody said the house. Like it was a person.", L('jungwon', 'serious', "The house. Yeah. It was, though. A person.")),
    W('syracuse', "In Syracuse nobody said home. They said the house, the dorm, the lab. Never home.", L('jungwon', 'neutral', "Never home. That's sad. I'll teach him both.")),
    R('jungwon', 6, 'Jungwon', "Teach him the one you use about the guesthouse when you think I can't hear you.", L('jungwon', 'flustered', "I don't — ...Okay. That one. Uchi. Fine. You heard me."))
  ]);

  moment('eqx-ans-aki-sleep', { slot: 'evening', after: '10/25', until: '11/14', time: 'Evening',
    place: 'Iwatodai Dorm · Roof', bg: 'iwatodaidorm-roof-night', music: 'tender' }, [
    { n: "Akihiko was on the roof again with the tape, but he wasn't taping anything, he was just holding the roll, turning it over in his hands, around and around, his knuckles raw already from something he hadn't told anyone about.", sfx: 'scratch' },
    N("He looked at her for a long moment when she sat down beside him, the way he looked at people this autumn, counting them, and only spoke when he was sure.")
  ], 'akihiko', 'neutral', "When did you last sleep through? Whole night. Be honest.", [
    A("March. A different March.", L('akihiko', 'sad', "Yeah. Same. Shake on it. We'll both try tonight.")),
    A("Last night, actually.", L('akihiko', 'serious', "Liar. Your light was on at three. ...I was up too.")),
    W('syracuse', "In Syracuse, once, in a room with two girls who snored. I slept like the dead.", L('akihiko', 'happy', "Two people snoring is a wall. Nothing gets through. I'll ask Junpei to snore at your door.")),
    W('incheon', "In Incheon, in a house with ten people in it. You can sleep anywhere if there's enough noise.", L('akihiko', 'serious', "So we need more noise. That I can do.")),
    W('seoul', "In Seoul, on the library floor during exams. Best sleep of my life.", L('akihiko', 'happy', "On the floor. You'd have made a good boxer. They sleep anywhere.")),
    F('eqx-ans-aki-ran', "because you ran with him at six in the spring", "The day we ran at six. I slept like a rock.", L('akihiko', 'happy', "Then we run. Tomorrow, six. River. Doctor's orders. I'm the doctor.")), // Dec 13 2026 (review) (the run can be agreed on 5/1-5/2)
    S('courage', 4, "Not since the mothers. I'm not going to until they're back.", [N("He put the tape down."), L('akihiko', 'serious', "...Then neither am I. We'll sit up together. That's a plan, not a promise.")])
  ]);

  /* ══ November and December ══ */

  moment('eqx-ans-evenings', { slot: 'lunch', after: '11/1', until: '11/19', schoolOnly: true, time: 'Lunch',
    place: 'Gekkoukan High · Classroom 3-F', bg: 'eqx-gekkoukan-classroom-day', music: 'school' }, [
    N("Mitsuru's new rule came in on a laminated card on the dorm fridge: nobody out after dark, nobody alone, nobody anywhere that wasn't a building with a Group guard on its door. Hanni had read it out loud at breakfast in a voice like a judge, and had been sulking about it for three days."),
    { n: "She dropped into the empty desk beside Solar's at lunch with her bento unopened.", sfx: 'set-down' }
  ], 'hanni', 'neutral', "So what do we DO with all these evenings now? I'm going to die of evenings.", [
    A("Homework, apparently.", L('hanni', 'serious', "Don't. Don't say homework to me like it's a hobby.")),
    A("Whatever keeps us all in one room.", L('hanni', 'sad', "...Yeah. Okay. When you put it like that.")),
    W('syracuse', "Game night, like at the house in Syracuse. The bad board game with the missing pieces.", L('hanni', 'happy', "The one where we made up the rules every time? Yes. I'll make up worse ones. Tonight.")),
    W('incheon', "Karaoke. There was a room six in Incheon. We could make the lounge room six.", L('hanni', 'happy', "Room six. Done. I'm bringing a hairbrush mic and nobody can stop me.")),
    W('seoul', "In Seoul we stayed at the library till they threw us out. We could do that, with the lounge.", L('hanni', 'serious', "That's homework with extra steps. ...Fine. With snacks.")),
    F('eqx-ans-hc-up', "because you answered Haechan's text after midnight in June", "Sit up late in the laundry room. It's warm. Haechan's already there anyway.", L('hanni', 'surprised', "Oh, so THAT'S where you go. Okay. I'm coming. I'm bringing Hyein. He'll hate it.")),
    R('hanni', 5, 'Hanni', "You and me. Face masks. Bad dramas. The lounge.", L('hanni', 'happy', "Finally, someone with a plan. Eight o'clock. I'll do your skin, it needs it."))
  ]);

  moment('eqx-ans-where-right-now', { slot: 'early', after: '11/24', until: '12/10', time: 'Early Morning',
    place: 'Iwatodai Dorm · Kitchen', bg: 'iwatodaidorm-kitchen', music: 'tender' }, [
    { n: "The first really cold morning. The kitchen window had fogged at the corners overnight and the kettle was taking forever, and Haechan was standing in front of it in a hoodie with his hands round an empty mug, waiting, like he could make it boil faster by glaring.", sfx: 'pot' },
    N("She came in and stood next to him and they both glared at the kettle, and it didn't help, and after a while he said it to the steam.")
  ], 'haechan', 'neutral', "If you could pick, right now. Anywhere. Where would you be?", [
    A("Here. Waiting for this kettle.", L('haechan', 'happy', "Wrong. Romantic, but wrong. The kettle hates us.")),
    A("Somewhere warmer than this kitchen.", L('haechan', 'serious', "Fair. Take the hoodie. No, take it. I run hot.")),
    W('syracuse', "Syracuse. A roof with snow on it. You with no coat, like an idiot.", L('haechan', 'happy', "I had a coat. It was under you. ...Yeah. That roof. Me too.")),
    W('incheon', "Incheon. The garden step, at night. Somebody's slippers on the stone.", L('haechan', 'sad', "Mine. They were mine. ...Don't do that to me at seven in the morning.")),
    W('seoul', "Seoul, in winter. You've never seen it. I'd show you.", L('haechan', 'surprised', "You'd show me. Okay. Put it on the list. The after list.")),
    F('eqx-ans-hc-up', "because you answered him after midnight in June", "Wherever you are at ten past one when you text me.", L('haechan', 'flustered', "...That's the laundry room. You want to be in the laundry room. That's so stupid. Okay.")), // Dec 13 2026 (review) (matches the June text's time)
    S('courage', 4, "Anywhere you'd come with me.", [N("The kettle clicked off. Neither of them moved to pour it."), L('haechan', 'serious', "Anywhere. That's not a choice, Sol. That's a dare. ...Fine. Anywhere.")])
  ]);

  moment('eqx-ans-oka-holidays', { slot: 'after', after: '12/2', until: '12/18', time: 'After School',
    place: 'Oka Boarding House · Gate', bg: 'eqx-oka-gate-winter-dusk', music: 'badfeeling' }, [
    { n: "Mrs. Oka was sweeping the boarding house's front step when Solar came by with the girls' laundry, the same slow strokes she always used, left and right, and her gloves were on, the white cotton ones, and there was a dusting of something pale on the stone she was sweeping into the gutter.", sfx: 'scratch' },
    N("She looked up and smiled, enormously, the way she did, the way you'd smile at a child who'd come home.")
  ], 'mrsoka', 'happy', "There you are, dear. Will you be going home for the holidays? Or staying here with us?", [
    A("I haven't decided.", L('mrsoka', 'happy', "Of course. There's time. There's always time.")),
    A("(Smile and hand her the laundry.)", [N("She took the basket in her gloved hands, and held it against her hip, and looked at Solar over it for a moment too long."), L('mrsoka', 'neutral', "Such a good girl. Always bringing things.")]),
    W('syracuse', "I'd go to Syracuse, if there was a train. It'll be snowing there.", L('mrsoka', 'neutral', "Snow. So cold. You'd only catch something. Better to stay where it's warm.")),
    W('incheon', "I'd go to Incheon. To the house by the harbor.", L('mrsoka', 'happy', "A house by the harbor. And who'd be in it, dear? Hm? ...Never mind. Never mind.")),
    W('seoul', "I'd go to Seoul. My grandmother's expecting me.", L('mrsoka', 'neutral', "Is she. Grandmothers are always expecting someone.")),
    C('asks.solar.supper', 'choose', "because you told Mrs. Oka it was up to you", "That's up to me, isn't it?", [N("The broom stopped. Just for one stroke."), L('mrsoka', 'happy', "Of course it is, dear. Of course it is. It always has been.")]),
    F('eqx-tale-tiger', "because you told her she skipped the tiger", "(Ask her how the story ends. The one she told Ken.)", [N("Mrs. Oka went on sweeping. Left. Right. The pale dust went into the gutter and the wind took some of it back up the step."), L('mrsoka', 'happy', "The same way they all end, dear. Everybody home for supper.")])
  ]);

  moment('eqx-ans-what-dream', { slot: 'late', after: '12/23', until: '1/6', time: 'Late',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom', music: 'tender' }, [
    { n: "The winter break, and nobody going anywhere, and the lounge at one in the morning with the heater ticking and Mitsuru in the armchair by the window with a blanket over her knees and the folder closed on top of it, which meant she was off duty, which meant she was worried.", sfx: 'tick' },
    N("She didn't tell Solar to go to bed. She moved her feet off the other cushion.")
  ], 'mitsuru', 'neutral', "You should sleep. ...What do you dream about? When you do?", [
    A("The Well. Mostly the Well.", L('mitsuru', 'serious', "Yes. Everyone does. I've stopped writing it down. It's every page.")),
    A("Nothing. I don't remember them.", L('mitsuru', 'sad', "Lucky. Or careful. I can't tell which with you.")),
    W('syracuse', "A house in Syracuse with too many girls in it. Somebody always singing.", L('mitsuru', 'happy', "That sounds like this house. Minus the singing. Junpei doesn't count.")),
    W('incheon', "A kitchen in Incheon. Ten people. Everybody talking over each other.", L('mitsuru', 'neutral', "Ten. We're more than that. You keep dreaming of smaller houses.")), // Dec 13 2026 (review) (the house's count changes with the year)
    W('seoul', "A gym in Seoul at midnight. That's all. Just the lights going off, one by one.", L('mitsuru', 'serious', "...That's not a good dream. Tell me if it changes.")),
    F('eqx-ans-yukari-fine', "because you told Yukari you were fine in May", "I'm fine, Mitsuru.", L('mitsuru', 'sad', "You said that to Yukari in May. She told me. She was worried. I'm worried. Sit down.")),
    R('mitsuru', 5, 'Mitsuru', "Sometimes I dream I'm running this whole house and nobody's helped me.", [N("Mitsuru looked at her for a long moment and then, very unexpectedly, laughed, once, behind her hand."), L('mitsuru', 'happy', "Then wake up. I'll take the night shift.")])
  ]);

  /* ══ January and February ══ */

  moment('eqx-ans-which-first', { slot: 'evening', after: '1/8', until: '1/19', time: 'Evening',
    place: 'Kirijo Guesthouse · Roof', bg: 'eqx-guesthouse-roof-winter', music: 'tender' }, [
    N("The guesthouse roof in January was nobody's idea of a good place, which was why Jihoon was on it, in his coat and no scarf, his breath going up white into the dark and the town lit below him and, past it, the bay, black, with the lights of the bridge laid across it."),
    { n: "He didn't move over. There wasn't anywhere to move. She stood beside him at the rail and the cold came straight through her gloves.", sfx: 'soft' }
  ], 'jihoon', 'neutral', "When this is done. If we go back. Which one do you go to first?", [
    A("I don't know yet.", L('jihoon', 'serious', "Yeah. Good. Don't know for as long as you can.")),
    A("Whichever one needs me most.", L('jihoon', 'sad', "Ha. That's the worst way to pick. ...That's how I'd pick.")),
    W('seoul', "Seoul. You'd be there.", L('jihoon', 'flustered', "...Don't. Don't say it like that on a roof.")),
    W('incheon', "Incheon. Somebody there will have kept my bowl.", L('jihoon', 'serious', "Somebody always keeps your bowl. That's the thing about you.")),
    W('syracuse', "Syracuse. I owe somebody a final.", L('jihoon', 'happy', "A final. You'd go back across worlds for a final. You're insane.")),
    F('eqx-hill1-mine', "because you told the First Hill you'd smile when you wanted", "The one I pick. Not the one that picks me.", L('jihoon', 'serious', "Yeah. Okay. Say that again in March. I'm going to hold you to it.")),
    R('jihoon', 6, 'Jihoon', "(Give him your scarf, and don't answer.)", [N("He let her wind it round his neck, twice, and didn't say thank you, and stood there with his chin in it and his eyes on the bridge."), L('jihoon', 'neutral', "...Coward. Thanks.")])
  ]);

  moment('eqx-ans-tell-me-before', { slot: 'evening', after: '1/22', until: '2/12', time: 'Evening',
    place: 'Iwatodai Dorm · Roof', bg: 'eqx-iwatodaidorm-roof-night-snow', music: 'tender' }, [
    N("After the field, the roof was the only place the house went to be quiet. Everyone had their own hour on it. Haechan's was nine, and Solar's had become nine too, and they sat on the bench with a blanket over both their knees and his hand inside her coat pocket with hers, and didn't talk about the rows."),
    N("He'd stopped looking at the stairs every thirty seconds. Every minute, now. {.She counted..}")
  ], 'haechan', 'neutral', "Tell me something from before. Anything. Something stupid.", [
    A("Junpei ate a whole lemon on a bet in April.", L('haechan', 'happy', "I was there. I lost money on that. ...Okay. More. Something else.")),
    A("I can't think of anything. My head's empty.", L('haechan', 'sad', "Then I'll do it. ...Later. Give me a minute.")),
    W('syracuse', "In Syracuse you fell asleep in the library and somebody drew on your hand and you didn't notice for a whole day.", L('haechan', 'happy', "That was YOU. I knew it was you. A whole day. I shook hands with people.")),
    W('incheon', "In Incheon you tried to fix the seventh stair and made it creak louder.", L('haechan', 'happy', "It was a tactical creak. On purpose. So I'd hear you coming. ...Okay, no, I broke it.")),
    W('seoul', "In Seoul I lost a library card three times in one week. Before you. Before any of this.", L('haechan', 'surprised', "Three times? You? Okay, that one I'm keeping. That one's mine now.")),
    F('eqx-ans-hc-up', "because you answered his text after midnight in June", "You texted me u up in June and then said go to sleep. I didn't.", L('haechan', 'flustered', "I know. I heard you not sleeping through the floor. ...Okay. Stupid enough. Keep going.")),
    R('haechan', 8, 'Haechan', "(Put your head on his shoulder and tell him about the first time you saw him. Every version.)", [N("She told him all of them. It took the whole hour. He didn't interrupt once, and when the next person came up the stairs at ten he didn't move, and she didn't, and they let Akihiko stand there and be embarrassed.")])
  ]);

  moment('eqx-ans-beans', { slot: 'after', after: '1/27', until: '2/12', time: 'After School',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway' }, [
    N("Setsubun was coming, and Ken had bought the beans himself, a big bag of roasted soybeans with a paper oni mask stapled to the top, and he was dividing them into paper cups on the hall floor, one for everyone in the house, with Koromaru supervising from very close by, nose an inch from every cup."), // Dec 13 2026 (review) (no fixed head count after 1/20)
    { n: "He counted under his breath. He counted the cups twice. Then he looked up at her with the mask pushed up on his forehead.", sfx: 'rattle' }
  ], 'ken', 'neutral', "Do they throw beans where you're from? Or is it just here?", [
    A("Just here, I think. Teach me.", L('ken', 'happy', "Okay. Oni out, luck in. You throw them at the door. Hard. Not at Koromaru.")),
    A("Not beans. Something else.", L('ken', 'serious', "Something else is fine. Throw that too. Throw everything.")),
    W('incheon', "In Incheon we cracked nuts with our teeth on the first full moon. To keep the bad things off.", L('ken', 'surprised', "With your teeth? ...That's better than beans. Can we do both? Koromaru, no.")),
    W('seoul', "In Seoul we ate soup on New Year's to get a year older. Nobody threw anything.", L('ken', 'serious', "Soup doesn't scare anything. Beans scare things. We're doing beans.")),
    W('syracuse', "In Syracuse they threw snowballs at the frat house windows. Close enough.", L('ken', 'happy', "That's not a festival. That's just Junpei. ...Okay, it's close.")),
    F('eqx-gw-dog', "because you took Koromaru your rice cake", "(Give Koromaru a bean from your cup.)", [N("Koromaru took it very gently from her fingers, the way he took everything, and crunched it, and wagged once, and lay down across the front door again with his chin on his paws, where he'd been every night since April."), L('ken', 'happy', "He's on guard. He's always on guard. Okay. You can have two cups.")]),
    // Dec 29 2026 (Kat): bring nana (the label names the link as it is by February)
    R('ken-koromaru', 6, 'Ken, Koromaru & Nana', "(Put the mask on and be the oni for him.)", [N("Ken threw the first handful so hard it stung, and laughed, really laughed, for the first time since the field, and Koromaru barked at both of them, and the whole hall smelled of roasted beans.")])
  ]);

  moment('eqx-ans-first-meal', { slot: 'early', after: '2/19', until: '3/2', time: 'Morning',
    place: 'Iwatodai · Naganaki Shrine', bg: 'eqx-naganaki-flat-stones-plum', music: 'tender', noFlags: ['eqx-kept-yunjin'] }, [
    N("The plum blossom had come out at the shrine overnight, white and early and smelling of nothing much until you stood under it, and then of something like honey and cold. Yunjin was sitting on the flat stones with her knees up, the petals in her hair, and she'd saved Solar the stone beside her."),
    N("{.The last weeks. Nobody said it. Everyone counted it..}")
  ], 'yunjin', 'neutral', "When we go back. What's the first thing you'll eat? Say it fast. Don't think.", [
    A("Rice. Just plain rice.", L('yunjin', 'happy', "Boring. Perfect. Same.")),
    A("I can't. If I say it, I'll want it.", L('yunjin', 'sad', "Yeah. Okay. Don't say it. I'll say mine in my head.")),
    W('incheon', "Fish. Grilled, at the house by the harbor, the skin burnt. With you stealing it.", L('yunjin', 'sad', "I never steal it. I'm owed it. ...Don't. I'm going to cry on a shrine.")),
    W('syracuse', "Pizza. Terrible pizza, at two in the morning, in Syracuse.", L('yunjin', 'surprised', "Pizza. You'd cross a world for pizza. ...Okay, I respect it.")),
    W('seoul', "Tteokguk. Real tteokguk. No rice cakes from here ever again, only that.", L('yunjin', 'serious', "No rice cakes from here. Ever. Agreed. Shake.")),
    F('eqx-hill2-sat', "because you sat down when the tide stopped", "Whatever you're eating. I'll sit down next to you and not get up.", L('yunjin', 'serious', "You sat down once when you shouldn't have. ...This time's allowed. This time sit.")),
    R('yunjin', 7, 'Yunjin', "(Pick a petal out of her hair and eat it.)", L('yunjin', 'happy', "That's disgusting, Sol. That's the most disgusting thing I've ever seen. Do another one."))
  ]);

  moment('eqx-ans-which-pack', { slot: 'evening', after: '2/24', until: '3/3', time: 'Evening',
    place: "Iwatodai Dorm · Solar's Room", bg: 'eqx-solar-dormroom-night', music: 'tender' }, [
    { n: "Somebody in the house had started packing, which meant everybody had, the way a yawn goes round a room. There were boxes in the hall. There were boxes in the laundry room. Haechan had brought one up to her door and put it down and sat on it, which was not what a box was for.", sfx: 'bag' },
    N("The box was empty. He looked at the room, at all of it, her things on every surface, the things from three lives that had come through in her pockets.")
  ], 'haechan', 'neutral', "So. Which one do you pack for?", [
    A("I don't know yet.", L('haechan', 'serious', "Okay. Then I'll sit on this box until you do.")),
    A("Whichever one you're going to.", L('haechan', 'sad', "That's not how it works, Sol. ...I wish it was.")),
    W('syracuse', "Syracuse. Snow boots, the big coat. Your hoodie, which I'm keeping.", L('haechan', 'happy', "You're not keeping it. You're borrowing it. Indefinitely. Same thing.")),
    W('incheon', "Incheon. Nothing, really. The house has everything. It always had everything.", L('haechan', 'sad', "Ten people and a bucket of fish. ...Yeah. You don't pack for that. You just go.")),
    W('seoul', "Seoul. My uniform. My library card. I should find my library card.", L('haechan', 'happy', "Third one this week? Okay. I'll look under the bed.")),
    R('haechan', 9, 'Haechan', "(Sit down on the box with him. Pack nothing yet.)", [N("It wasn't built for two. It gave, a little, in the middle, and they both went down an inch and stayed there, shoulder to shoulder, looking at the room."), L('haechan', 'neutral', "...Okay. Nothing yet. We'll pack nothing together.")]),
    S('courage', 4, "All of them. I'm taking all of them.", L('haechan', 'serious', "Yeah. ...Yeah. You would. Okay. Get more boxes."))
  ]);

})();
