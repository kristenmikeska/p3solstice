/* Persona 3: Equinox · walk me home (side life, Nov 22 2026; Kat's pick, Nov 16: "walk-home and who-stays-up offered through it",
   the phone). After ordinary time together out in town, sometimes the link walks Solar back to the dorm.
   Mechanism: everyday-life routines (core.js "Everyday life", window.FEMC_GAME_DAILY_LIFE; Equinox had none until now) with the
   new default-off gate in core.js dailyFits:
     spentWith: '<link id>'  the free slot just before this routine's slot was spent with that link (after school → an
                             'evening' routine, played before the evening menu without spending it; an evening hangout → a
                             'late' routine, in place of the bedtime line), not on a day that link ranked up (a rank scene keeps
                             its own ending), and the link isn't lost (deadLink).
     spentOn: ['job:', 'act:'] the slot before was a job shift or an activity out (Haechan comes to meet her).
   So a walk follows a plain hangout, an afterMax scene or plans made by text (core.js day invites, "offered through the
   phone": the booked time together spends the slot with the link). Each walk plays once; core.js spaces routines at most one
   every other day. Gates: `ranks` (rank 3+, the friendship has a shape by then), `noFlags` for anyone who can die.
   Rewards: { bond: { id: 1 } } on a choice (♪ toward the next rank; nothing at MAX).
   Haechan lives at the dorm and his time together is there, so his walk is the other way round: he comes to get her.
   [INVENTED — confirm]: Akihiko walks on the road side; Jungwon times the walk; Koromaru walks Solar to the gate and then goes
   back to Ken; Cherry's shortcut; Mark's umbrella habit; Mitsuru's car she won't use.
   Art (every bg exists; eqx-iwatodai-overpass-east-dusk added to places-extra.js weatherFx outdoor):
   // CG: eqx-walk-home — Solar and someone walking up the dorm street at dusk, long shadows, one streetlamp already on and one that isn't */
(function () {
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const walk = (id, link, more) => DL.push({ id, slot: 'evening', after: '4/20', until: '3/3', spentWith: link, ranks: { [link]: 3 },
    label: 'Walk me home', time: 'Dusk', music: 'tender', ...more });
  const STREET = 'eqx-iwatodai-dorm-street-dusk';

  walk('eqx-walk-akihiko', 'akihiko', { place: 'Iwatodai · The Dorm Street', bg: STREET, scene: [
    { n: "He walked her back from the pier the long way, along the water and up through the streets, on the road side of her, always the road side. When she crossed over to look in a window he crossed too, without seeming to think about it, and was on the road side again by the next lamp.", sfx: 'steps-concrete' },
    { s: 'akihiko', f: 'neutral', t: "Habit. Miki used to walk on the curb like it was a balance beam. Somebody had to be between her and the cars." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "At the corner before the dorm a gate stood open onto a dark garden, and something in the garden said, quite clearly, {.*Aki.*.} In a little girl's voice. He didn't break stride. His hand came out and closed round her wrist and he walked her past it at exactly the same speed, and only at the dorm step did he let go." },
    { s: 'akihiko', f: 'serious', t: "...{_Don't look back at those._} You learn that." },
    { choose: [
      { t: "(Stay on the step with him until his hand stops shaking.)", then: [
        { n: "It took a while. Neither of them pretended it wasn't happening." },
        { bond: { akihiko: 1 } }
      ] },
      { t: "Thank you for walking me home.", then: [
        { s: 'akihiko', f: 'happy', t: "Anytime. Seriously. Any time. Text me and I'm there. I'm fast." },
        { bond: { akihiko: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-jungwon', 'jungwon', { place: 'Iwatodai · The Overpass', bg: 'eqx-iwatodai-overpass-east-dusk', scene: [
    { n: "He didn't ask if he could walk her back. He just put his bag on his shoulder when she put hers on, and came, and checked his watch at the school gate, and checked it again at the overpass.", sfx: 'bag' },
    { s: 'jungwon', f: 'neutral', t: "Fourteen minutes, school to the dorm, if you don't stop for the crossing. Nineteen if you do. I like to know." },
    { s: 'jungwon', f: 'serious', t: "In one life I knew how long everything took because I was being watched. In the other because I was watching. This one I'd like to know {_just because it's yours_}." },
    { n: "Halfway over, the overpass lights came on all at once with a hum, and one of them, only one, came on red, and then flickered and was white like the others. He looked at it for exactly as long as it took to remember it, and kept walking.", sfx: 'glitch' },
    { choose: [
      { t: "(Stop for the crossing on purpose. Make it nineteen.)", then: [
        { n: "He noticed. Of course he noticed. He looked at his watch, then at her, and his mouth did the small crooked thing it did when he was trying very hard not to look pleased." },
        { bond: { jungwon: 1 } }
      ] },
      { t: "You can stop timing it. I'll get there.", then: [
        { s: 'jungwon', f: 'happy', t: "I know you will. I'll still time it. Indulge me." },
        { bond: { jungwon: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-jihoon', 'jihoon', { place: 'Paulownia Mall · Back Alley', bg: 'eqx-mall-alley-dusk', scene: [
    { n: "He took her the back way out of the mall, past the bins behind the arcade and the kitchen doors of the noodle places, because he said the front way was full of people who'd want to look at him. Which was true. It was also true that he liked the alley." },
    { s: 'jihoon', f: 'neutral', t: "Every alley's the same alley. Home, here, wherever. You know where you are in an alley." },
    { n: "A kitchen door stood open on a lit, empty kitchen, every burner going under nothing, steam rising off nothing. He reached past her and shut it with one finger, gently, the way you'd close a door on someone sleeping.", sfx: 'door-close' },
    { choose: [
      { t: "(Take his arm the rest of the way.)", then: [
        { n: "He let her. He made a face about it, for show, and then didn't move his arm away for four streets." },
        { bond: { jihoon: 1 } }
      ] },
      { t: "Why did you close it?", then: [
        { s: 'jihoon', f: 'serious', t: "Because {_nobody should cook for nobody_}. ...Come on. You've got a curfew. I don't, but you do, and I'm a good influence now. Allegedly." },
        { bond: { jihoon: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-minji', 'minji', { place: 'Port Island · Seaside Park', time: 'Sunset', bg: 'port-island-seaside-park-sunset', scene: [
    { n: "Minji filmed the walk home. Not Solar: the walk. The path through the park, the sun going down orange behind the bridge, gulls, the long shadows of two girls going ahead of them on the paving.", sfx: 'beep' },
    { s: 'minji', f: 'happy', t: "B-roll. For later. I'm making a thing. I don't know what it is yet. It's a thing about walking home." },
    { s: 'minji', f: 'sad', t: "...In case. You know. {.In case I need to remember what it looked like when it was normal..}" },
    { n: "On the little screen, when she played it back at the park gate, there were {!three shadows!} going ahead of them on the paving. She watched it twice. Then she deleted it without saying anything, and filmed the gate instead, and the dorm street, and Solar's back going up the steps." },
    { choose: [
      { t: "(Turn round on the step and wave at the camera.)", then: [
        { s: 'minji', f: 'happy', t: "*There* she is. Okay. That's the ending. That's the ending of the thing." },
        { bond: { minji: 1 } }
      ] },
      { t: "Send me the thing when it's finished.", then: [
        { s: 'minji', f: 'neutral', t: "You'll be the first. You'll be the only. It's yours." },
        { bond: { minji: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-yukari', 'yukari', { place: 'Iwatodai Station · Overpass', bg: 'iwatodai-station-overpass', scene: [
    { n: "Yukari walked her back from the archery range with her bow case over her shoulder like a rifle and her arm through Solar's, talking about everything, teachers, a girl in the club who held the bow like a tennis racket, what the dorm was going to have for dinner.", sfx: 'bag' },
    { s: 'yukari', f: 'happy', t: "Last year I'd have walked home alone and been fine. I was *fine.* I walked everywhere alone. This year I don't want to. Is that bad? Getting worse at being alone?" },
    { n: "At the top of the overpass she stopped talking, all at once, and looked back the way they'd come. The station below was full of people going home. None of them were looking up." },
    { s: 'yukari', f: 'serious', t: "{....Thought I heard my dad..} Saying my name. It's nothing. It's the trains." },
    { choose: [
      { t: "It's not bad. It's getting better at being with people.", then: [
        { s: 'yukari', f: 'neutral', t: "...Okay. I'll take that. Don't let go of my arm till the steps." },
        { bond: { yukari: 1 } }
      ] },
      { t: "(Hold her arm tighter and keep walking, so she doesn't have to look back.)", then: [
        { n: "She didn't look back. She talked about dinner again, louder, all the way to the dorm door." },
        { bond: { yukari: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-hanni', 'hanni', { place: 'Iwatodai · The Dorm Street', bg: STREET, scene: [
    { n: "Hanni didn't walk Solar home so much as escort her, three paces at a time, scanning the street ahead like a crossing guard, the café's takeaway cup in one hand and the other hand ready for anything." },
    { ifFlag: 'dead.junpei', then: [{ s: 'hanni', f: 'serious', t: "I walk everyone home. Hyein, Yunjin, you. I like to see the door close. Then I know." }], else: [{ s: 'hanni', f: 'serious', t: "I walk everyone home. Hyein, Yunjin, you, sometimes Junpei if he's being sad. I like to see the door close. Then I know." }] },
    { n: "Halfway up the street a dog barked behind a wall, and Hanni put herself between Solar and the wall without even looking at it, and then looked embarrassed that she'd done it, and then didn't move back.", sfx: 'thud' },
    { choose: [
      { t: "Who walks you home, Hanni?", then: [
        { s: 'hanni', f: 'surprised', t: "{....Nobody..} I walk back from everyone's door. I'm fine. I'm fast." },
        { n: "Solar walked her back to the corner and then back to the door again, both ways, on purpose. Hanni laughed at the stupidity of it the whole way and held her hand the whole way too." },
        { bond: { hanni: 1 } }
      ] },
      { t: "(Let her see the door close.)", then: [
        { n: "She stood at the bottom of the steps until it did. Through the glass Solar saw her let her shoulders down, finally, and drink the cold end of her coffee, and turn round to go and do it all again for somebody else." },
        { bond: { hanni: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-hyein', 'hyein', { place: 'Iwatodai Station', time: 'Evening', bg: 'station-concourse-evening', scene: [
    { n: "Hyein walked her back through the station concourse at rush hour, and stopped at every shop window on the way, as she always did, to look at how they'd done the hems. The windows were lit and full of mannequins in next season's coats.", sfx: 'steps-concrete' },
    { s: 'hyein', f: 'happy', t: "That one's wrong. See the lapel? They pinned it. They *pinned* it for the window. That's lying." },
    { n: "In the last window, the mannequin's face had been painted on, a faint smile, and as they passed, its head was turned toward them. Hyein went quiet. They walked faster without either of them saying so." },
    { s: 'hyein', f: 'serious', t: "...It was facing the other way. When we walked past going. I always look at their faces. {~I *know* it was.~}" },
    { choose: [
      { t: "(Hold her hand the rest of the way, and talk about hems.)", then: [
        { n: "Solar asked about lapels. Hyein told her about lapels, at length, with her hand gripped tight, all the way to the dorm, and by the steps she was laughing again." },
        { bond: { hyein: 1 } }
      ] },
      { t: "I believe you.", then: [
        { s: 'hyein', f: 'neutral', t: "...Thank you. Nobody ever says that first. They say *are you sure* first." },
        { bond: { hyein: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-yunjin', 'yunjin', { place: 'Iwatodai · The River', bg: 'eqx-riverside-ballpark', scene: [
    { n: "Yunjin walked her home along the river, the long way, because she said she liked to see where the water went. It went to the sea. She always said so anyway, like checking it was still true." },
    { s: 'yunjin', f: 'neutral', t: "When I was small I thought rivers went up, to the mountains. Back to where they started. I didn't believe the teacher." },
    { n: "On the far bank someone was walking level with them. Same pace. A shape in a long coat, {!matching them step for step!}, stopping when they stopped. When Yunjin turned her head to look straight at it, there was only the bank." },
    { s: 'yunjin', f: 'serious', t: "...{_Don't walk the river alone._} Okay? Promise me. Not this year." },
    { choose: [
      { t: "I promise. Walk me every time.", then: [
        { s: 'yunjin', f: 'happy', t: "Every time. I'll bring a jacket for you. You never bring a jacket." },
        { bond: { yunjin: 1 } }
      ] },
      { t: "(Sing the line she taught you, so the far bank can hear it.)", then: [
        { n: "Yunjin stared at her. Then she laughed, low and rough, and sang the next line with her, louder, the two of them walking home singing at a river like a pair of idiots, which was the bravest thing either of them did that week." },
        { bond: { yunjin: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-jaehyun', 'jaehyun', { place: 'Naganaki Shrine', time: 'Evening', bg: 'naganaki-shrine-night', scene: [
    { n: "Jaehyun walked her down the shrine steps, all of them, counting under his breath, and then down the street past the shuttered shops. He walked like someone who'd been waiting on steps all afternoon and was glad, finally, to be going somewhere.", sfx: 'steps-concrete' },
    { s: 'jaehyun', f: 'neutral', t: "A hundred and twelve steps. I count them every time. It was a hundred and twelve yesterday." }, // Dec 13 2026 (review) (his link and contacts: the Naganaki steps are 112)
    { s: 'jaehyun', f: 'serious', t: "If it's ever {!a hundred and thirteen!} again, I'm not going down them. I'm telling you now so you know." }, // Dec 13 2026 (review) (112; his rank 2 already counted 113 once)
    { choose: [
      { t: "Then I'll count with you. Every time.", then: [
        { s: 'jaehyun', f: 'happy', t: "Two people counting. Much better. If we disagree we'll know something's up." },
        { bond: { jaehyun: 1 } }
      ] },
      { t: "(Count them back up in your head, and get a hundred and twelve.)", then: [ // Dec 13 2026 (review) (112 steps)
        { n: "A hundred and twelve. She told him. He let out a breath and laughed at himself and bought them both a can of hot coffee from the machine at the bottom, and they drank it walking.", sfx: 'can' }, // Dec 13 2026 (review) (112 steps)
        { bond: { jaehyun: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-ken', 'ken-koromaru', { place: 'Iwatodai · The Dorm Street', bg: STREET, scene: [
    { n: "Ken had homework to finish at the playground bench, so it was Koromaru who walked Solar home. Ken gave the order, *take her home, boy,* and Koromaru looked at him, and at her, and set off up the road at her left knee, tail straight out, very serious.", sfx: 'steps-concrete' },
    { n: "He stopped at every gate and looked into it before he let her pass. At one he stood a long time with his ears flat and a low sound in his chest, {_not a growl, just a sound_}, until whatever he was waiting for left. Then he walked on." },
    { n: "At the dorm steps he sat, and waited for the door to open, and when it did he turned round without a backward glance and trotted off down the hill toward the shrine, back to Ken, job done.", sfx: 'door-open' },
    { choose: [
      { t: "(Call good boy after him.)", then: [
        { n: "His tail went once, without him turning round. A professional." },
        { bond: { 'ken-koromaru': 1 } }
      ] },
      { t: "(Text Ken: delivered safely. Your dog is the best of us.)", then: [
        { phone: [{ from: 'solar', t: 'delivered safely. your dog is the best of us' }, { from: 'ken-koromaru', t: 'I know. He gets a treat. Thank you for letting him do it. He likes having a job.' }], contact: 'Ken & Koromaru' },
        { bond: { 'ken-koromaru': 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-cherry', 'cherry', { noFlags: ['dead.cherry'], place: 'Iwatodai Strip', bg: 'shopping-street', scene: [
    { n: "Cherry knew a shortcut. Cherry always knew a shortcut. This one went behind the strip, through a car park, down a flight of steps between two buildings and out by the laundrette, and she took it at a jog, looking back over her shoulder to make sure Solar was keeping up.", sfx: 'run-concrete' },
    { s: 'cherry', f: 'happy', t: "Saves four minutes! Four minutes a day, that's like, a whole day a year. A whole extra day! What would you do with it?" },
    { n: "On the steps between the buildings the light from the strip didn't reach, and Cherry's jog slowed to a walk, and then she reached back without looking and found Solar's sleeve and held it." },
    { s: 'cherry', f: 'serious', t: "...I don't like these steps. I take them anyway. {.If I stop taking them it means they won..}" },
    { choose: [
      { t: "The whole extra day, I'd spend with you.", then: [
        { s: 'cherry', f: 'flustered', t: "That's so corny! That's the corniest— okay. Okay, same. Obviously same." },
        { bond: { cherry: 1 } }
      ] },
      { t: "(Go down the steps first, and hold your hand back for her.)", then: [
        { n: "Cherry took it. At the bottom, in the light by the laundrette, she let go and did a little bow, and then laughed so hard at herself she had to lean on the window." },
        { bond: { cherry: 1 } }
      ] }
    ] }
  ] });

  // Evening links: the walk plays in the late slot after an evening together, in place of the bedtime line.
  walk('eqx-walk-mitsuru', 'mitsuru', { slot: 'late', time: 'Night', place: 'Iwatodai · The Dorm Street', bg: 'eqx-dorm-street-night', scene: [
    { n: "The Group's car was waiting at the curb outside the café, engine running, a driver in the front seat. Mitsuru looked at it, and then sent it away with two fingers, and walked.", sfx: 'door-close' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'mitsuru', f: 'neutral', t: "I'm driven everywhere. All day. From one room to the next. I'd forgotten that this street goes uphill." },
    { s: 'mitsuru', f: 'serious', t: "Last year I'd never have walked it at this hour. I had a policy. I've revised a great many policies." },
    { n: "Her heels were wrong for the hill and she didn't once say so. Near the top she stopped under a streetlamp that was out, looked up at it, and made a note in her phone, and Solar knew that by the morning it would be fixed, and that it would never be explained.", sfx: 'tap' },
    { choose: [
      { t: "(Offer her your arm for the hill.)", then: [
        { n: "Mitsuru considered the arm with great seriousness. Then she took it, and leaned on it, a little, the last fifty meters, and said nothing at all, which was the warmest thing she knew how to say." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { bond: { mitsuru: 1 } }
      ] },
      { t: "Which policies?", then: [
        { s: 'mitsuru', f: 'happy', t: "Never be seen walking. Never be walked home. Never admit it was pleasant. ...Two out of three, tonight." },
        { bond: { mitsuru: 1 } }
      ] }
    ] }
  ] });

  walk('eqx-walk-mark', 'mark', { slot: 'late', time: 'Night', place: 'Port Island Station', bg: 'portisland-station-night', noFlags: ['dead.mark'], scene: [
    { n: "Mark walked her from the concourse to the monorail and then, when she said she'd be fine from there, got on the monorail anyway and rode it to her stop and walked her up the hill, with his hands in his pockets, saying it was on his way. It wasn't on his way. Nothing was on his way. The guesthouse was the other direction.", sfx: 'chime' },
    { s: 'mark', f: 'neutral', t: "I just like to know people got in. It's a thing. I'm a get-in guy." },
    { n: "He carried a folding umbrella everywhere, even on clear nights, and at the corner where the street turned dark he opened it, though it wasn't raining, and held it over both of them for half a block, and then folded it away again, as if something had passed overhead.", sfx: 'click' },
    { s: 'mark', f: 'serious', t: "...Don't ask. I don't know. {.I just felt like it should be up..}" },
    { choose: [
      { t: "Thanks for getting me in, Mark.", then: [
        { s: 'mark', f: 'happy', t: "Any time. I mean it. You text me, I'm on the next train. I'm good at trains." },
        { bond: { mark: 1 } }
      ] },
      { t: "(Walk him back to the monorail, so he gets in too.)", then: [
        { n: "He tried to argue. She didn't let him. He rode away waving through the monorail window like an idiot, with the umbrella up inside the carriage." },
        { bond: { mark: 1 } }
      ] }
    ] }
  ] });

  // Haechan: he lives at the dorm, so he comes to get her from an evening shift or a night out.
  walk('eqx-walk-haechan', 'haechan', { slot: 'late', time: 'Night', place: 'Iwatodai · The Dorm Street', bg: 'eqx-dorm-street-night', spentWith: undefined, spentOn: ['job:', 'act:'], scene: [
    { phone: [{ from: 'haechan', t: 'where are you' }, { from: 'haechan', t: 'dont answer that actually. just stay where the lights are' }, { from: 'haechan', t: 'im coming' }], contact: 'Haechan' },
    { n: "He was there in nine minutes, which meant he'd run, though he'd stopped running a street away so he could arrive walking. Hood up. Hands in his pockets. He fell in beside her like he'd been there all along.", sfx: 'run-concrete' },
    { s: 'haechan', f: 'smirk', t: "I was in the area. I'm always in the area. The area is wherever you are, it's a whole thing, don't worry about it." },
    { s: 'haechan', f: 'serious', t: "...It's late. It's this year. I don't like you on the street on your own at the end of the night. Humor me." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Somewhere behind them, at the bottom of the hill, a voice called his name. {!His full name!}, the way nobody in this world called him. He didn't turn round. He didn't even slow. He just took Solar's hand inside his pocket with his own and walked her up the hill." },
    { choose: [
      { t: "(Hold on, and don't look back either.)", then: [
        { ifRomance: 'haechan', then: [
          { n: "At the door he kissed her forehead, quick, hard, the way you'd stamp something to make it official, and said *in,* and waited on the step until she was.", sfx: 'door-close' }
        ], else: [
          { n: "At the door he let go and said *in,* and waited on the step until she was, and then a long time after.", sfx: 'door-close' }
        ] },
        { bond: { haechan: 1 } }
      ] },
      { t: "You didn't have to come.", then: [
        { s: 'haechan', f: 'neutral', t: "I know. That's the good part. That's the whole part." },
        { bond: { haechan: 1 } }
      ] }
    ] }
  ] });
})();
