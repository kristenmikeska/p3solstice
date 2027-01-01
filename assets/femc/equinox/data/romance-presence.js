/* Persona 3: Equinox · the chosen one, all winter (Dec 23 2026; Kat: "romance is one of the most valuable aspects of
   Equinox so it needs to be present for the players respective love interests"). The Dec 23 count found Akihiko, Jihoon,
   Minji and Shinjiro thin on their own romance routes from December to March (Haechan was already steady; Jungwon has
   his own file, jungwon-presence.js). Data only. Loads after texts.js, before core.js. It adds, never replaces:
     1. Sixteen everyday-life routines (FEMC_GAME_DAILY_LIFE, ids eqx-rp-<who>-<month>), four a lead, each only on that
        lead's romance route (route: { id: 'romance' }, set at rank 8). One window a month: December (before finals),
        January (after the trips, before the moon), February, and the first three mornings of March. Routines never take a
        story event's slot and the after-school / evening ones don't spend the slot.
     2. Twenty texts, five a lead, in their 1:1 threads (route-gated the same way), ids eqrp-<who>-MMDD.
   Gates: Shinjiro's also need eqx-shinji-lived and not dead.shinjiro. Jihoon's and Minji's keep clear of 1/20-2/7 (either
   may be on the ward that week). Akihiko's February rooftop is skipped on dead.junpei (the tone would be wrong).
   Rules kept: heat on the romance route only, sensual and cut away; nothing sweet is eaten after 12/22; after 12/21
   nobody goes far alone; nobody who can die is named after their date; nothing says which door Solar chose or who goes
   home. American spelling.
   [INVENTED — confirm]: Akihiko's "one for the road" board; Jihoon's two-player cabinet at Game Panic and his place on
   the dorm's lounge couch; Minji's lens cap rule and the frame she keeps for herself; Shinjiro's second apron. */
(function () {
  'use strict';
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const TX = window.FEMC_GAME_TEXTS;
  const N = n => ({ n });
  const S = (f, t) => ({ s: 'solar', f, t });
  const P = who => (f, t) => ({ s: who, f, t });
  const A = P('akihiko'), JH = P('jihoon'), MJ = P('minji'), SJ = P('shinjiro');
  const add = (id, who, o) => DL.push({ id, label: 'Everyday life', route: { [who]: 'romance' }, ...o });
  const bond = who => ({ bond: { [who]: 1 } });
  const SHINJI = { flags: ['eqx-shinji-lived'], noFlags: ['dead.shinjiro'] };

  /* ── Akihiko ── */
  add('eqx-rp-akihiko-dec', 'akihiko', { slot: 'early', after: '12/7', until: '12/12', schoolOnly: true, place: 'Port Island · Pier', time: 'Early Morning', bg: 'port-island-pier', music: 'tender',
    cast: { solar: 'Solar', akihiko: 'Akihiko' }, scene: [
    { n: "Half past six, the bay the color of pewter, and the boards of the pier white with a frost nobody had walked on yet but him. She stood at the gate with his stopwatch in her glove and watched him come in out of the dark at the far end, small, then not small, his breath going out behind him like a scarf.", sfx: 'run-wood' },
    N("He ran past the white saucers on the bollards without turning his head. That was how she knew he'd counted them."),
    A('neutral', "{~Time.~}"),
    S('neutral', "Fifty-five."),
    A('competitive', "Fifty-five. It's the frost. I'm not making excuses. It's the frost."),
    { n: "He bent over with his hands on his knees and steam came off his back. Then he straightened, and looked at her standing there in her coat with her nose red, holding his stopwatch in both hands as if it were a bird.", sfx: 'click' },
    A('earnest', "You don't have to come down for these. It's dark. It's six in the morning. I'd know the time anyway."),
    { choose: [
      { t: "I like watching you come back.", then: [
        A('blushing', "...I run faster on the way back. When you're at the gate. I checked. It's four seconds. I didn't know you could get four seconds out of a person just by standing there."),
        bond('akihiko')
      ] },
      { t: "(Put the stopwatch in his pocket. Keep your hand there.)", then: [
        N("She put it into the pocket of his track jacket and left her hand in after it, against the heat of him. He went completely still, the way he did before a bell."),
        bond('akihiko')
      ] }
    ] },
    N("He pulled her gloves off, one and then the other, and put her hands between his: taped, hot, rough at the knuckles. He held them the way he'd been taught to hold nothing in his life, loosely, with room in it."),
    A('earnest', "One more. Out and back. Then I'm walking you to school and I'm not letting go of this one on the monorail. People can look."),
    { n: "He kissed her first, though. Salt and cold and a mouth still short of breath, his forehead wet against hers, her back against the gatepost and his open hand flat on the wood beside her head. Then he ran the three hundred and twelve again, and at the turn, out at the end where it was still dark, she saw him touch the last board with his foot twice. One for the pier. One, she found out later, for the road.", sfx: 'creak' }
  ] });

  add('eqx-rp-akihiko-jan', 'akihiko', { slot: 'late', after: '1/23', until: '1/31', place: "Iwatodai Dorm · Hallway", time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night',
    cast: { solar: 'Solar', akihiko: 'Akihiko' }, scene: [
    { n: "There was a sound outside her door at one in the morning. Regular. Soft. Something breathing out through its teeth, and a board taking weight, and letting it go.", sfx: 'creak' },
    N("She listened to it for a full minute with the blanket up to her chin and her heart going. That January, a sound in the hall was a thing you listened to first. Then she heard it say, very quietly, {.*two ni.}nety-eight*, and got up."),
    { n: "Akihiko was on the hall floor in front of her door in a T-shirt and track pants, doing push-ups.", sfx: 'thud' },
    A('surprised', "...Three hundred. I was going to stop at three hundred and twelve. {.I wasn't going to knock..}"),
    S('neutral', "Why are you doing them here?"),
    A('earnest', "Because I can't sleep, and I can't run, because it's one in the morning and there's the rule. And if I do them in my room I'm two doors away from yours. Out here I'm none."),
    N("He sat back on his heels. His hands were bare. No tape. The knuckles were split across two of them, new, and he saw her see it."),
    A('serious', "The bag. Downstairs. After the field. {_I'm not proud of it._}"),
    { choose: [
      { t: "(Take his hands. Bring him in.)", then: [
        N("She took him by both wrists and walked backward into her room, and he came on his knees for the first step and then got up, like a man being led out of water."),
        bond('akihiko')
      ] },
      { t: "Twelve more. Then you're coming in.", then: [
        A('happy', "...Count them."),
        N("She counted them, sitting in her doorway in her pajamas with her feet on his back for the last four, because he'd said that made them worth more."),
        bond('akihiko')
      ] }
    ] },
    { place: "Iwatodai Dorm · Solar's Room", time: 'Late Night', bg: 'eqx-solar-dormroom-night', music: 'romance', soft: true },
    { n: "She cleaned the knuckles with the kit from her desk drawer. He sat on the edge of her bed and let her, and hissed once, and apologized for hissing. When she'd finished she kissed each one, which wasn't in any first-aid manual he'd read, and he'd read several.", sfx: 'bag' },
    A('blushing', "That's not regulation."),
    S('happy', "File a complaint."),
    N("He didn't. He pulled her down across his lap instead and kissed her the way he ran, all the way out, nothing kept back for the return: his mouth at her throat, his cut hands careful and then not careful under the hem of her pajama shirt, the heat of his skin through thin cotton, her name said low against her collarbone like a count he didn't want to lose. The bed creaked. They both froze, listening to the house. Nothing. He laughed without sound, his whole chest shaking under her hands."),
    N("He slept there, on his side, with one arm over her and that hand lying open on the sheet. She woke once, toward four, and looked at it. {_Open. The whole time._} She checked.")
  ] });

  add('eqx-rp-akihiko-feb', 'akihiko', { slot: 'after', after: '2/21', until: '2/26', schoolOnly: true, noFlags: ['dead.junpei'], place: 'Gekkoukan High · Rooftop', time: 'After School', bg: 'rooftop-day-winter', music: 'tender',
    cast: { solar: 'Solar', akihiko: 'Akihiko' }, scene: [
    { n: "He'd graduated a year ago and the front office still let him in on the strength of the old club jacket. He'd come for her at the last bell and brought the pads up to the roof in his gym bag: two flat leather mitts, cracked across the palms, older than either of them.", sfx: 'bag-drop' },
    A('neutral', "Hands up. No. Up. You're guarding your chin, not waving at a train."),
    N("The snow had gone from the roof except in the corners. The sky was the high clean blue of a day that had decided to be kind for no reason. He stood in front of her in his shirtsleeves with the mitts on and his weight on the balls of his feet, and for the first time in weeks he looked like nothing but what he was: a boy who was very good at one thing, showing it to a girl."),
    A('competitive', "Jab. Jab. Don't push it, snap it. Again. Good. Again. Now the right."),
    { n: "She threw the right. It went into the mitt with a flat hard smack that surprised them both.", sfx: 'punch' },
    A('surprised', "{~...Do that again.~}"),
    { n: "She did it again.", sfx: 'punch' },
    A('happy', "Who taught you to turn your hip? Nobody taught you. I didn't teach you. That's just in there."),
    { choose: [
      { t: "I've been watching somebody.", then: [
        A('blushing', "...For how long?"),
        S('happy', "Since April."),
        A('blushing', "You should've said. I'd have stood up straighter."),
        bond('akihiko')
      ] },
      { t: "(Throw another. At him, not the mitt.)", then: [
        N("He slipped it without thinking, the way you'd move your head for a branch, and came up inside her guard grinning, and there was suddenly no distance between them at all."),
        bond('akihiko')
      ] }
    ] },
    { n: "He caught her last punch in the mitt and didn't give it back. He closed his hand round her fist, leather creaking, and walked her backward by it until the wire of the fence was cold between her shoulder blades.", sfx: 'rattle' },
    A('earnest', "That's a clinch. The referee's supposed to break it."),
    S('neutral', "There's no referee."),
    A('earnest', "No."),
    N("He pulled the mitts off with his teeth and dropped them, and then his bare hands were in her hair and his mouth was on hers, hot from the work, the whole length of him pressing her into the fence until it sang. She got her hands under his shirt, onto the hard warm plane of his back, and felt him shudder. He kissed down the side of her neck to where her collar opened and stayed there, breathing, until the bell for cleaning duty went somewhere under their feet."),
    A('blushing', "...Round two's after supper. I'm telling you now so you can't say I didn't.")
  ] });

  add('eqx-rp-akihiko-mar', 'akihiko', { slot: 'early', after: '3/1', until: '3/3', schoolOnly: true, place: 'Iwatodai Dorm · Front', time: 'Early Morning', bg: 'iwatodaidorm-front-winter', music: 'tender',
    cast: { solar: 'Solar', akihiko: 'Akihiko' }, scene: [
    { n: "He was waiting on the dorm step when she came out, with his bag over his shoulder and no stopwatch. She looked for it. The cord wasn't round his neck.", sfx: 'door-close' },
    A('neutral', "I didn't time it this morning. I just ran it."),
    S('surprised', "You always time it."),
    A('earnest', "I know. I got to the gate and I didn't want a number. I wanted to have been out there. That's all. I didn't know you could run for that."),
    N("They went down the hill together. The plum by the corner house had come out in the night, a handful of white on black twigs, and he stopped under it as if somebody had called his name."),
    { choose: [
      { t: "(Take his hand. See what it does.)", then: [
        N("She took it. It opened. It opened before she'd closed her own, and his fingers went through hers and stayed, and he looked down at the two hands as if one of them had finally learned a trick he'd been teaching it all winter."),
        A('happy', "There. Did you see that? {_I didn't tell it to._}"),
        bond('akihiko')
      ] },
      { t: "What do you want this week?", then: [
        A('earnest', "To walk you to school. Every morning that's left with a school in it. I'm not looking past that. I've looked past things my whole life. I'm looking at this."),
        bond('akihiko')
      ] }
    ] },
    N("He kissed her under the plum tree, in full view of the corner house and a woman shaking out a duster, slowly, his thumb along her cheekbone; and didn't hurry, and didn't check who'd seen. A petal came down on his shoulder. She left it there all the way to the station.")
  ] });

  /* ── Jihoon ── */
  add('eqx-rp-jihoon-dec', 'jihoon', { slot: 'after', after: '12/7', until: '12/12', schoolOnly: true, place: 'Paulownia Mall · Game Panic', time: 'After School', bg: 'gamepanic-inside', music: 'city',
    cast: { solar: 'Solar', jihoon: 'Jihoon' }, scene: [
    { n: "Game Panic in December smelled of wet coats and the heater burning dust. He'd got the two-player cabinet at the back, the one with the cracked second stick, and was holding it against a line of middle-schoolers by sheer force of personality.", sfx: 'beep' },
    JH('happy', "There she is. Sit. No, you're player one. I've decided. I'm being generous, write it down, it won't happen twice."),
    N("The bench was made for children. Their legs touched from hip to knee. He didn't move his. He pushed his sleeves up to play, and there was the number on the inside of his wrist, in blue biro, with a small tick beside it in somebody else's hand."),
    { n: "He let her win the first round. She knew, because he was terrible at letting people win: he sighed like a man donating a kidney.", sfx: 'coins' },
    { choose: [
      { t: "Play properly.", then: [
        JH('happy', "Oh, you want properly. Okay. Remember you asked. I want that on the record when you're crying."),
        N("He beat her in forty seconds and then spent the next four minutes apologizing in a tone that was not apologetic."),
        bond('jihoon')
      ] },
      { t: "(Put your hand over his on the stick.)", then: [
        { n: "His character walked off a cliff.", sfx: 'error' },
        JH('flustered', "...That's cheating. {~That's so much cheating.~} Do it again."),
        bond('jihoon')
      ] }
    ] },
    N("When the credits ran out he didn't put another coin in. He turned round on the little bench with his back to the screen, so that the light of it went blue and red over the side of his face, and looked at her as though the arcade weren't there."),
    JH('neutral', "I used to come to places like this to not be anywhere. You know? Loud enough you can't think. Now I come and I'm just. Here. With my leg against a girl's leg. Thinking the whole time."),
    JH('flustered', "It's awful. Ten out of ten. Don't tell anyone."),
    { n: "He kissed her behind the cabinet, in the gap by the fire door where the change machine hummed, with one hand braced on the wall over her head and the other in the back pocket of her skirt like he'd paid rent on it. He tasted of melon soda. He kissed like he talked, a lot and all at once, and then, when she bit his lip, like he'd run out of things to say. Somebody's high score played its little tune over and over. Neither of them had earned it.", sfx: 'coins' }
  ] });

  add('eqx-rp-jihoon-jan', 'jihoon', { slot: 'late', after: '1/11', until: '1/18', place: 'Iwatodai Dorm · Lounge', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-winter', music: 'night',
    cast: { solar: 'Solar', jihoon: 'Jihoon' }, scene: [
    N("He still slept at the dorm. Every night since the twenty-second, on the lounge couch, under a blanket Mrs. Kim put out at ten and took in at seven without either of them ever mentioning it. The couch had his shape in it by now."),
    { n: "She came down at midnight for no reason she could have given a committee. He was awake. He was lying on his back with one arm behind his head and a pen in his teeth, looking at the inside of his own wrist.", sfx: 'click' },
    JH('neutral', "Hey. I'm doing tomorrow's early. Is that bad luck? It feels like bad luck. Like putting the candles in before the cake's out."),
    S('neutral', "So wait till morning."),
    JH('neutral', "Yeah. Your mom ticks it at breakfast anyway. If I've already written it she looks at me like I forged a check."),
    N("He lifted the blanket. That was all the invitation there was. She got in under it, on the narrow couch, half on top of him because there was nowhere else to be, with her cold feet between his shins and his heart going under her ear a great deal faster than his voice had let on."),
    { choose: [
      { t: "(Take the pen. Write it for him. On your own wrist.)", then: [
        N("She wrote it small, on the inside of her left wrist, where his was. Tomorrow's number. He watched her do it and didn't make a joke, and the not-joking went on so long that she looked up."),
        JH('sad', "{....Nobody's ever carried one for me..} Not even for a day."),
        bond('jihoon')
      ] },
      { t: "You're allowed to be proud of it.", then: [
        JH('flustered', "I'm not proud. I'm— it's a number. People get bigger numbers by breathing. ...Okay. A little. Don't look at me while I'm being a little proud, it's embarrassing for both of us."),
        bond('jihoon')
      ] }
    ] },
    { n: "The lamp was off. The radiator ticked. His hand went up the back of her pajama shirt and lay flat on her spine, warm, not asking for anything yet, just counting the knobs of it with his thumb, one, two; and then she moved, and it asked.", sfx: 'tick' },
    N("He kissed her slowly, for once. As if he'd been told there'd be no test. His mouth, his jaw rough against her cheek, his breath catching when her knee slid between his; the blanket going off the back of the couch and neither of them going after it. *Quiet,* he said against her ear, laughing, *quiet, your mother's a floor up and she likes me,* and then she did something with her teeth at his collarbone and he was the one who had to be told."),
    N("Mrs. Kim took the blanket in at seven. It was folded. He'd folded it himself, square, which he had never once done, and she looked at it, and at him, and at the tick she was about to make, and made it a little bigger than usual.")
  ] });

  add('eqx-rp-jihoon-feb', 'jihoon', { slot: 'evening', after: '2/9', until: '2/16', noFlags: ['eqx-kept-jihoon'], place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'dorm',
    cast: { solar: 'Solar', jihoon: 'Jihoon' }, scene: [
    { n: "He'd been put on dishes. By whom, nobody would say, but the apron had been hung on his hook, and he had a hook now.", sfx: 'cloth' },
    JH('neutral', "Dry. Don't stack. If you stack them wet your mom can hear it. From upstairs. Through a floor. I've tested this."),
    { n: "She dried. He washed, sleeves up, foam to the elbow, talking the whole time: about Jaehyuk's new haircut, a dog he'd seen, a theory about the vending machine on the second floor. It was only when he stopped that she noticed how long he'd gone on; and that he'd washed the same bowl three times.", sfx: 'plate' },
    JH('serious', "...You ever notice it's the quiet ones. Nights. That get me. Not the bad ones. The bad ones you've got something to do. {_It's a Tuesday with nothing in it and the dishes done._}"),
    { choose: [
      { t: "So we don't finish the dishes.", then: [
        JH('happy', "That's the smartest thing anybody's said in this kitchen. I'm including your mother. Don't tell her."),
        bond('jihoon')
      ] },
      { t: "(Hip-check him away from the sink. Take over.)", then: [
        N("He went, with his wet hands up like a surgeon, and stood behind her instead, and after a second put his chin on her shoulder and his arms round her waist, dripping on her skirt, and watched her wash the bowl a fourth time."),
        bond('jihoon')
      ] }
    ] },
    N("He turned her round by the apron strings. His hands were hot from the water and smelled of dish soap, and they left wet prints on her blouse, at the waist, then higher. She put a handful of foam on his nose. He let it sit there with great dignity for about one second."),
    { n: "Then he lifted her onto the draining board, among the bowls, and kissed her until the tap, which nobody had turned off, ran the sink over; his mouth open on her throat, her ankles hooked behind his knees, his thumbs pressing slow circles into the inside of her thighs through her tights and going no higher, and no lower, until she said his name in a way that wasn't a complaint.", sfx: 'drip' },
    JH('flustered', "Okay. Okay. Floor's wet. Sink's a lake. I'm going to mop, and then I'm going to walk you up the stairs like a gentleman, and what happens at the top's on you."),
    { n: "He mopped. It was the fastest anyone had ever mopped that kitchen.", sfx: 'soft' }
  ] });

  add('eqx-rp-jihoon-mar', 'jihoon', { slot: 'early', after: '3/1', until: '3/3', schoolOnly: true, place: 'Iwatodai Dorm · Front', time: 'Early Morning', bg: 'iwatodaidorm-front-winter', music: 'tender',
    cast: { solar: 'Solar', jihoon: 'Jihoon' }, scene: [
    { n: "He walked her to school that week. All the way, from her door and not from the guesthouse corner, which meant getting up twenty minutes earlier than he'd ever got up for anything; he said he was building a reputation.", sfx: 'steps-concrete' },
    JH('happy', "Morning. You've got toothpaste. There. No, other— I'll get it."),
    N("He got it with his thumb, at the corner of her mouth, and then left the thumb where it was."),
    N("The street was wet and bright. Somebody's plum tree had come out. He had his blazer open and his tie in his pocket and the day's number fresh on his wrist, ticked, and he looked, in the first sun of March, like a boy to whom nothing bad had ever happened. He wasn't. That was what made it worth looking at."),
    { choose: [
      { t: "What's today's?", then: [
        N("He turned his wrist over and showed her. She read it. He watched her read it, the way he'd watched her mother."),
        JH('neutral', "I'm not gonna say what it'll be by summer. I don't do that. I do today's. Today's is good."),
        bond('jihoon')
      ] },
      { t: "(Fix his tie for him. Put it on him. Properly.)", then: [
        N("She took it out of his pocket and put it round his neck and tied it, right there on the pavement. He stood very still with his chin up, like someone being measured."),
        JH('flustered', "This is the {~most married~} I've ever felt and I've been to four weddings."),
        bond('jihoon')
      ] }
    ] },
    { n: "Before the station he pulled her into the doorway of the shuttered rice shop and kissed her good morning as though it were the last item on a list he'd been getting through for years: thoroughly, with both hands, her bag sliding off her shoulder and his knee nudging hers apart, until a bicycle bell went by and he broke off, laughing, with his forehead on hers.", sfx: 'rattle' },
    JH('happy', "Come on. School. We're gonna learn something. And I'll be at your shoe locker at four with something that isn't sweet. I've checked. It's a rice cracker. It's the saddest snack on earth and I'm bringing you two.")
  ] });

  /* ── Minji ── */
  add('eqx-rp-minji-dec', 'minji', { slot: 'after', after: '12/7', until: '12/12', schoolOnly: true, place: 'Gekkoukan High · Rooftop', time: 'After School', bg: 'rooftop-day-winter', music: 'tender',
    cast: { solar: 'Solar', minji: 'Minji' }, scene: [
    { n: "Minji was on the roof with the camera on its little tripod, pointed at nothing. At the bay. At the cold flat light coming off it.", sfx: 'click' },
    MJ('neutral', "I'm getting the light. It only does this for about ten days. It goes sort of pewter. Stand in it. No. Don't pose. You pose like a passport."),
    N("So Solar stood in it, by the fence, with her hands in her coat pockets and the wind taking her hair across her mouth, and Minji looked at her through the viewfinder for a long time without pressing anything."),
    S('neutral', "Is it recording?"),
    MJ('flustered', "...No. I forgot. {.I was just looking..}"),
    { n: "She put the lens cap on. That was a rule she had, a new one, since November: the cap on meant *this one's mine*. Not for the reel. Not for the year. She came round the tripod with her hands bare and red from the cold.", sfx: 'click' },
    { choose: [
      { t: "What did you see?", then: [
        MJ('neutral', "You. Just you. Nobody at the edges. I checked the edges. I always check now. It was only you, all the way to the corners."),
        bond('minji')
      ] },
      { t: "(Open your coat. Let her in.)", then: [
        N("She opened it, and Minji stepped inside it as if it were a room, and Solar shut it round both of them and held it closed behind her back."),
        MJ('happy', "Oh. Oh, that's— okay. {~I live here now.~}"),
        bond('minji')
      ] }
    ] },
    N("Her hands went inside Solar's coat, round her waist, under the blazer, cold enough to make her gasp. Minji laughed at the gasp, low, pleased with herself, and kissed the laugh into the corner of her mouth, and then her mouth properly, and then there was the fence at Solar's back and Minji's knee between hers and the wind going over the top of them both like something that had lost interest."),
    N("She kissed the way she framed: patiently, finding the edge of a thing and then holding there. Her thumb at the hollow under Solar's ribs. Her teeth, once, lightly, at the lobe of her ear. *Hold still,* she said, *I'm getting this,* and she wasn't holding a camera."),
    N("The tripod stood by itself in the pewter light with its cap on, {_recording nothing, for eleven minutes_}.")
  ] });

  add('eqx-rp-minji-jan', 'minji', { slot: 'evening', after: '1/11', until: '1/18', place: 'Kirijo Guesthouse · Minji’s Room', time: 'Evening', bg: 'eqx-guesthouse-minji-room', music: 'night',
    cast: { solar: 'Solar', minji: 'Minji' }, scene: [
    { n: "Minji had come up the hill to fetch her, because of the rule about not walking alone, and had walked her back down it to the guesthouse with her arm through hers and the camera bag banging between them. Her room was still a cutting room. Two laptops. The wall of stills. The roll of white tape.", sfx: 'bag' },
    MJ('neutral', "Sit on the bed. Don't touch September. I'm doing color. It's boring. You're here to be warm at me."),
    { n: "So she sat on the bed, and was warm at her. Minji worked with her tongue between her teeth and one foot tucked under her on the chair, and every so often, without turning round, reached a hand back, and Solar put something in it: a card, the tea, once, her own fingers, which got held for most of a reel.", sfx: 'tap' },
    N("On the wall above the pillow there was one still that wasn't pinned with the others. It was taped, at the corners, at eye height for someone lying down. Solar, asleep on a train, with her mouth a little open and the window gray behind her."),
    S('flustered', "When was that?"),
    MJ('flustered', "October. Don't. It's not going in the reel. It's not going in anything. I just wake up better if it's there."),
    { choose: [
      { t: "(Lie down. Look at it from where she looks at it.)", then: [
        { n: "She lay back on the pillow and looked up. From here it was the first thing in the room. Behind her the chair creaked, and stopped.", sfx: 'creak' },
        MJ('neutral', "...Yeah. Like that. {.That's the angle..}"),
        bond('minji')
      ] },
      { t: "Save your work.", then: [
        MJ('surprised', "Why?"),
        S('happy', "Because you're about to stop."),
        { n: "She saved her work. She saved it twice. Her ears were scarlet.", sfx: 'click' },
        bond('minji')
      ] }
    ] },
    { n: "The laptop lid came down. The room went to the one lamp and the blue standby light of the second machine, and Minji came across the narrow floor on her knees and up onto the bed, over her, with her hair falling forward round both their faces like a hood.", sfx: 'click' },
    N("She undid the buttons of Solar's cardigan as if she were opening a camera back in the dark, by touch, carefully, afraid of light getting in. Her mouth followed her fingers. She said *is this okay* at the second button and *tell me* at the fourth, and after that she didn't say anything, and neither of them could have. The white tape rolled off the desk and across the floor and under the bed. The heater ticked. In the corridor somebody went by, whistling, and Minji put her hand over Solar's mouth and grinned down at her, wickedly, and didn't stop."),
    N("They walked back up the hill at ten, two of them, in company, as per the rule, Minji with her collar buttoned wrong and the camera not even out of its bag. *Best footage of the year,* she said at the dorm gate. *Nobody gets to see it. I'm the whole audience. I'm giving it five stars.*")
  ] });

  add('eqx-rp-minji-feb', 'minji', { slot: 'after', after: '2/9', until: '2/16', schoolOnly: true, noFlags: ['eqx-kept-minji'], place: 'Gekkoukan High · Stairwell', time: 'After School', bg: 'gekkoukan-stairwell', music: 'school',
    cast: { solar: 'Solar', minji: 'Minji' }, scene: [
    { n: "The back stairwell after the last bell, between the third floor and the roof door, where the radiators didn't reach and nobody came. Minji was sitting on the top step with the camera in her lap, flicking through the little screen on its back.", sfx: 'steps-concrete' },
    MJ('neutral', "Come here. Look at this. No, sit, you have to see it at the angle."),
    N("It was a frame from that morning. The shoe lockers. Forty students in the gray light, coats, breath, somebody yawning; and in the middle of them, in focus, the only thing in focus, Solar, turning to look for somebody over her shoulder."),
    MJ('neutral', "You were looking for me. I was six feet away with a camera on my face. You looked right past it."),
    MJ('sad', "That's the one I'd keep. If I could only have one. Not the pretty ones. That. You, looking around a room for me {_like I was something you'd put down_}."),
    { choose: [
      { t: "I always look.", then: [
        MJ('flustered', "I know. I've got it on tape. I've got it forty times. I counted on Sunday, I'm not well."),
        bond('minji')
      ] },
      { t: "(Take the camera. Turn it round on her.)", then: [
        { n: "She turned it and found her in the little screen: hat, red nose, the eyes going wide.", sfx: 'beep' },
        MJ('surprised', "No. No no. I'm the one who— I look weird on this side."),
        S('happy', "You look like somebody I'd look for."),
        bond('minji')
      ] }
    ] },
    { n: "The lens cap went on. Minji set the camera down on the step above them, very carefully, the way she did everything with it; and then, having been careful, she pushed Solar back against the cold painted wall of the stairwell and was not careful at all.", sfx: 'set-down' },
    N("It was a hungry, laughing, clumsy kiss, teeth knocking, both of them still in their coats. Minji's hat came off. Her hands got inside two layers and found skin, and she made a small helpless sound when Solar's did the same; and then it slowed, and deepened, her mouth dragging down the line of Solar's jaw to the place under her ear that made her knees go, and staying there, knowing exactly what she was doing, while four floors down a door banged and the whole stairwell rang with it and neither of them so much as turned her head.")
  ] });

  add('eqx-rp-minji-mar', 'minji', { slot: 'early', after: '3/1', until: '3/3', schoolOnly: true, place: 'Iwatodai Dorm · Front', time: 'Early Morning', bg: 'iwatodaidorm-front-winter', music: 'tender',
    cast: { solar: 'Solar', minji: 'Minji' }, scene: [
    N("Minji was at the dorm gate at seven with the camera up, walking backward down the hill in front of her."),
    MJ('happy', "Don't look at me. Look at the street. Look at the plum tree. It's the last week of walking shots, I need you to just be a person going to school."),
    { n: "She was a person going to school. For about a hundred meters. Then Minji walked backward into a lamppost, and they both had to stop for a while.", sfx: 'clang' },
    MJ('neutral', "...I've got the whole year. Did you know? Every month. I've got you in April not knowing where the bathrooms were. I don't know what I'm cutting it for anymore. I thought it was for people. I think it was just so I'd have looked."),
    { choose: [
      { t: "(Hold out your hand for the camera.)", then: [
        { n: "Minji looked at the hand. Then she lifted the strap over her own head, slowly, and put the camera into it. Nobody else had ever been allowed.", sfx: 'bag' },
        MJ('flustered', "Both hands. It's heavier than it looks. Okay. Okay, you're— what are you doing."),
        S('happy', "Getting one with you in it."),
        bond('minji')
      ] },
      { t: "Put it away. Walk next to me.", then: [
        MJ('neutral', "...Yeah."),
        { n: "She put it in the bag. She zipped the bag. She walked next to her, on the outside, with her little finger hooked through Solar's, the whole way down the hill, seeing it, for once, with nothing in front of her face.", sfx: 'bag' },
        bond('minji')
      ] }
    ] },
    N("At the corner she pulled Solar in by the lapels and kissed her, in daylight, in the street, with the plum blossom coming down and a delivery man going by on a scooter: soft, and then not soft, her cold nose against Solar's cheek and her hand sliding inside the coat to the warm small of her back. When she let go she kept her eyes shut a second longer."),
    MJ('happy', "That one's not on tape either. I'm getting really good at not filming things.")
  ] });

  /* ── Shinjiro (only when he lived) ── */
  add('eqx-rp-shinjiro-dec', 'shinjiro', { ...SHINJI, slot: 'evening', after: '12/7', until: '12/12', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'dorm',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro' }, scene: [
    { n: "The persimmons hung in the kitchen window on their strings, darkening. Under them he stood at the stove in his shirtsleeves with a cloth over his shoulder, and the whole room smelled of ginger and something browning that he wouldn't name until it was done.", sfx: 'pot' },
    SJ('neutral', "Out. It's not ready."),
    S('neutral', "I didn't say anything."),
    SJ('neutral', "You were gonna lift a lid. {.I can hear you thinking about lids..}"),
    { n: "She didn't lift a lid. She took the second apron off the back of the door instead, the one that had turned up there in November without comment, and put it on. He looked at her in it for a moment longer than the apron warranted.", sfx: 'cloth' },
    SJ('neutral', "...Fine. Scallions. Thin. Thinner than that. You're not chopping firewood."),
    { choose: [
      { t: "Show me.", then: [
        { n: "He came round behind her. His left hand over her left, curling her fingers under, out of the way of the blade; his right, the bad one, over her right on the handle, slow, not quite closing. She felt the tremor in it go through the knife and into the board. He let her feel it. He didn't pretend it wasn't there.", sfx: 'chop' },
        SJ('neutral', "Like that. Let the knife do it. You're just telling it where."),
        bond('shinjiro')
      ] },
      { t: "(Steal a piece of whatever's browning.)", then: [
        { n: "She got it out of the pan with her fingers and into her mouth before he could turn round, and burned her tongue, and it was worth it.", sfx: 'pot' },
        SJ('happy', "Hah. Serves you right. ...Good?"),
        S('happy', "Good."),
        SJ('neutral', "Yeah. I know it's good. Wanted to hear it anyway."),
        bond('shinjiro')
      ] }
    ] },
    { n: "He turned the gas down to nothing. That was how she knew. He never left a pan.", sfx: 'switch' },
    N("He backed her against the cold door of the fridge with one hand flat beside her head and looked at her, a long time, the way he'd looked at the first snow he'd been promised; and then he bent and kissed her, unhurried, thorough, tasting of ginger, his coat-less shoulders blocking out the whole kitchen. His bad hand came up and lay against the side of her neck, not gripping, the thumb moving under her jaw. She put both of hers up under the back of his shirt, where he was warm as a stove, and he breathed out hard through his nose and pressed in closer, all the long weight of him, until the magnets rattled."),
    SJ('neutral', "...Eat first. Then that. {_I'm not having you faint on me._} I've got a reputation.")
  ] });

  add('eqx-rp-shinjiro-jan', 'shinjiro', { ...SHINJI, slot: 'late', after: '1/11', until: '1/18', place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', music: 'night',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro' }, scene: [
    { n: "She banged on the door. She'd been told to. It opened before her hand came down the second time, the way it always did now, as if he slept standing up behind it.", sfx: 'knock' },
    SJ('neutral', "...It's two. What is it. Is it something."),
    S('neutral', "It's nothing. I couldn't sleep."),
    SJ('neutral', "That's something."),
    { n: "He stood back. His room was nearly bare: the bed, the chair, the long coat on its hook with the mend down the front. One lamp. He'd been reading; a cookbook was face down on the blanket with a pencil in it.", sfx: 'book-close' },
    N("She sat on the bed. He sat on the chair. They both looked at that arrangement for about four seconds."),
    SJ('neutral', "{....This is stupid..}"),
    { n: "He got up and took the coat off the hook and put it round her, the whole enormous weight of it, and then sat down beside her on the bed with his back against the wall and pulled her in between his knees, against his chest, coat and all.", sfx: 'cloth' },
    { choose: [
      { t: "Read to me.", then: [
        SJ('surprised', "It's a cookbook."),
        S('happy', "Read to me."),
        SJ('neutral', "...*Simmered daikon. Serves four.* You're not serious. *Cut the daikon into rounds three centimeters thick, and bevel the edges, so they don't break.* Huh. {_So they don't break._}"),
        bond('shinjiro')
      ] },
      { t: "(Take his right hand. Open it. Hold it.)", then: [
        N("She uncurled it finger by finger and laid her own palm flat in it. It shook, a little, and then, held, shook less."),
        SJ('neutral', "...It's better at night. Don't know why. {.Maybe it's just better when somebody's got it..}"),
        bond('shinjiro')
      ] }
    ] },
    { n: "The lamp buzzed. His chin was on the top of her head. After a while his mouth was at her temple, and then at the corner of her eye, and then she turned inside the coat, onto her knees between his, and it wasn't about sleeping anymore.", sfx: 'switch' },
    N("He kissed like a man who'd planned not to be here for it: slow, almost disbelieving, his breath unsteady, his good hand spanning her back under the coat and the other, the bad one, careful at her hip, learning what it could still hold. She pushed the shirt off his shoulders. There were the scars; she'd seen them. She put her mouth on the worst one and felt his head go back against the wall with a thud. *Hey,* he said, roughly, *hey,* and then her name, and then he turned them both and laid her down on the narrow bed in his coat as carefully as you'd set down a full bowl."),
    N("Much later, the lamp out. Her cold feet on his shins. His voice in the dark, mostly asleep."),
    SJ('neutral', "...Bang on the door any time. I mean it. I'm up anyway. I'm up a lot less when you do.")
  ] });

  add('eqx-rp-shinjiro-feb', 'shinjiro', { ...SHINJI, slot: 'evening', after: '2/20', until: '2/26', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'dorm',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro' }, scene: [
    { n: "Nobody in the house was hungry that week. He cooked anyway. He cooked more. There was rice, and a pot of plain broth going day and night at the back of the stove, and every time somebody drifted through the kitchen with a gray face he put a bowl in their hands and stood there until it was empty.", sfx: 'pot' },
    SJ('neutral', "Sit. Eat. I don't care if you want it. Your body wants it. You're not the one I'm asking."),
    N("She ate. He stood against the counter with his arms folded and watched every spoonful go in, and when the bowl was clean he took it and washed it himself, at once, as though it might otherwise be used as evidence."),
    { n: "His right hand was bad tonight. She could see it in how he held the bowl: against his chest, with the forearm, not the fingers.", sfx: 'set-down' },
    { choose: [
      { t: "Who feeds you?", then: [
        SJ('neutral', "..."),
        SJ('neutral', "{_Nobody's asked me that. Ever._} In my life."),
        N("She got up and filled a bowl and put it in his hands and stood there, with her arms folded, exactly the way he did. He looked at her for a long moment. Then he ate it, standing, every spoonful, and she watched every one go in."),
        bond('shinjiro')
      ] },
      { t: "(Take the dish towel. Dry his hands for him.)", then: [
        { n: "She dried the good one, and then the bad one, slowly, finger by finger, and when she'd finished she didn't give it back.", sfx: 'cloth' },
        bond('shinjiro')
      ] }
    ] },
    { n: "The house was quiet over their heads. He reached past her and turned the kitchen light off, so there was only the blue ring of the gas under the pot, and in that light he lifted her onto the counter by the stove where it was warm.", sfx: 'switch' },
    N("He kissed her as though it were the one thing that week he was sure of. Deep and slow, standing between her knees, his good hand in her hair and his bad one flat on her thigh under her skirt, heavy, hot, trembling a little and not moving away. She unbuttoned his shirt to the waist. He let his forehead drop onto her shoulder and stayed there, breathing against her skin, while her hands went over his ribs, his back, the knots of his spine, and the broth ticked on its low flame beside them like a clock that wasn't counting anything."),
    SJ('neutral', "...By summer I'm gonna do that with the right one. Lift you. Both hands. {_I'm saying it out loud so I have to._}")
  ] });

  add('eqx-rp-shinjiro-mar', 'shinjiro', { ...SHINJI, slot: 'early', after: '3/1', until: '3/3', schoolOnly: true, place: 'Iwatodai Dorm · Kitchen', time: 'Early Morning', bg: 'iwatodaidorm-kitchen-night', music: 'tender',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro' }, scene: [
    { n: "There was a lunch box on the kitchen table at half past six, wrapped in a blue cloth, with the knot tied badly. With the right hand, then. On purpose.", sfx: 'set-down' },
    N("He was at the sink with his back to her, pretending to wash a pan that was already clean."),
    SJ('neutral', "It's yours. Don't open it now. It's lunch. That's how lunch works."),
    S('happy', "What's in it?"),
    SJ('neutral', "Food. ...Rolled egg. No sugar. The burdock thing you eat all of and then say you don't like. Rice. I shaped the rice. Don't look at the rice."),
    { choose: [
      { t: "(Open it now.)", then: [
        N("The rice had been pressed, by a hand that shook, into something that was very nearly a rabbit."),
        SJ('flustered', "{~It's a rabbit.~} It was gonna be a rabbit. It's a— shut up. Eat it at lunch. Eat the ears first so nobody sees."),
        bond('shinjiro')
      ] },
      { t: "(Don't open it. Hold it against your chest.)", then: [
        { n: "It was still warm through the cloth. She held it in both arms like something that might be taken off her.", sfx: 'cloth' },
        SJ('neutral', "...Yeah. Like that. That's the right way to carry it."),
        bond('shinjiro')
      ] }
    ] },
    { n: "He dried his hands and came across the kitchen and did up the top button of her coat, which took him a while, with that hand, and she stood and let it take a while. Then he held her face in both palms, the steady one and the other, and kissed her good morning in the gray light with the tap dripping: once, lightly; and then, as if he'd thought better of lightly, properly, bending her back over the table edge with his mouth hot and slow and the lunch box caught between them, until the kettle he'd forgotten started to scream.", sfx: 'buckle' },
    SJ('happy', "Go on. You'll be late. Bring the box back. I'm filling it again tomorrow. And the day after. I'm not counting past that. I'm just filling the box.")
  ] });

  /* ── Texts ── */
  if (TX && Array.isArray(TX.texts)) {
    const mk = who => {
      const M = t => ({ from: who, t });
      const R = (t, notes, ...then) => ({ t, link: who, notes, then: then.map(M) });
      const text = (date, msgs, reply, more) => ({ id: `eqrp-${who}-${date.split('/').map(x => x.padStart(2, '0')).join('')}`, thread: who, date, route: { [who]: 'romance' }, msgs: msgs.map(M), reply, ...more });
      return { R, text };
    };
    const a = mk('akihiko'), j = mk('jihoon'), m = mk('minji'), s = mk('shinjiro');
    const LIVED = { flag: 'eqx-shinji-lived', noFlag: 'dead.shinjiro' };
    TX.texts.push(
      // Akihiko
      a.text('12/14', ["Good luck on the exam today.", "I put a hand warmer in your left coat pocket this morning. You were still eating. I wasn't going to say, but I don't want you to find it and wonder.", "."],
        [a.R('i found it at the station', 3, "Good. Keep your writing hand warm. That's the whole strategy."), a.R('you went in my pocket', 3, "I knocked first. On the coat.", "That's a joke. I've been practicing those.")], { slot: 'early' }),
      a.text('12/28', ["I ran the pier and nobody was at the gate.", "I'm not complaining. You're resting. You should rest.", "It was four seconds slower. I'm only reporting the data."],
        [a.R("i'll be there tomorrow", 3, "Wear the big scarf. I'll bring the thermos.", "It's just barley tea. I checked."), a.R('come up and report in person', 3, "On my way.", "I'm already on the stairs. I was hoping.")]),
      a.text('1/26', ["Are you awake.", "Don't answer if you're not."],
        [a.R("i'm awake", 3, "I'm outside your door. I didn't want to knock in case you weren't."), a.R('come in', 3, "Okay.", "I've got my hand open. I thought you'd want to know.")], { slot: 'late' }),
      a.text('2/15', ["I've read about March 14. You're supposed to give something back that's worth three times as much.", "I don't know how to work out three times what yesterday was. I've been trying all morning. I don't think there's a number."],
        [a.R("you don't owe me anything", 3, "I know. I want to anyway. I've decided that's different from owing."), a.R('surprise me', 3, "I'm bad at surprises. I'll train for it.", "I've got a month.")]),
      a.text('3/2', ["I didn't bring the stopwatch again today.", "I keep reaching for it. Then I reach for you instead. It's a better habit."],
        [a.R('good', 3, "Yeah. It is."), a.R("what's your time on me", 3, "I'm not timing it.", "I want it to take as long as it takes.")], { slot: 'early' }),

      // Jihoon
      j.text('12/14', ["good luck on ur exam", "i put a note in ur pencil case. dont read it during the test. its not answers its just me being embarrassing", "ok its a drawing of u winning"],
        [j.R("i'm framing it", 3, "its on the back of a game panic receipt. its already art"), j.R('why do i have six arms', 3, "bc ur good at stuff??", "i cant draw hands. i gave u more so one would come out right")], { slot: 'early' }),
      j.text('12/29', ["ur mom let me carry the laundry basket", "upstairs. both floors. she didnt even watch", "i think im in the will"],
        [j.R("she doesn't let DAD carry it", 3, "I KNOW", "i folded ur socks. dont look at how. just know i tried"), j.R('come find me when ur done', 3, "im done", "i was done ten min ago i was just holding the basket so id look busy")]),
      j.text('1/13', ["hey", "u asleep", "i wrote tomorrows on my wrist and then washed it off. felt like cheating", "anyway the couch is cold. just a fact. just reporting a fact about the couch"],
        [j.R('coming down', 3, "bring ur blanket mine smells like me", "wait is that good or bad"), j.R('come up. quietly', 3, "im the quietest man alive", "i just walked into the coat rack")], { slot: 'late' }),
      j.text('2/10', ["no one tells u how boring being good is", "like its GREAT. im great. but its 4pm and ive done everything", "come be bad at a video game near me"],
        [j.R("i'm not bad", 2, "ur so bad. its my favorite thing about u. u lose so pretty"), j.R('be there in ten', 3, "i got u the stool that doesnt wobble", "i fought a kid for it. verbally")], { noFlag: 'eqx-kept-jihoon' }),
      j.text('3/2', ["walking u again tmrw", "and the day after", "im not saying anything about after that. im just a guy with a schedule"],
        [j.R("i like the schedule", 3, "yeah", "me too. dont make it weird"), j.R('wear the tie', 3, "u just want to tie it again", "ok. leaving it in my pocket on purpose")], { slot: 'evening' }),

      // Minji
      m.text('12/14', ["good luck today", "i'm outside your exam room filming the door. for the reel. it's very boring footage", "it's my favorite door"],
        [m.R('go to your own exam', 2, "i have eleven minutes", "ok ten. i'm going. the door says hi"), m.R("i'll wave when i come out", 3, "don't wave. just look for me", "you know the look. do the look")], { slot: 'early' }),
      m.text('12/30', ["found a frame of you from july", "you're asleep on the boarding house step with a fan on your face", "i'm not cutting it. i'm not showing it. it's just mine. sorry. not sorry"],
        [m.R('how many are just yours', 3, "...", "there's a folder", "it's a big folder"), m.R('send it', 2, "no. come look at it. it's better on the wall")]),
      m.text('1/13', ["cap's on", "that's the whole text. the cap is on and my door is unlocked and jaehyun's out"],
        [m.R('on my way. walking with someone, promise', 3, "good. the rule", "i'll walk you back after. slowly"), m.R("what's on the wall tonight", 3, "nothing yet", "leaving a space")], { slot: 'evening' }),
      m.text('2/10', ["i watched the stairwell footage", "there isn't any. i capped it. i just sat in the edit and watched forty seconds of black with the sound on", "you can hear a door bang. and you"],
        [m.R('delete that', 2, "absolutely not"), m.R('same time tomorrow', 3, "bringing a spare battery", "for no reason")], { noFlag: 'eqx-kept-minji' }),
      m.text('3/3', ["last walking shot's done", "i got to the end of the card this morning and it just said full", "i didn't put a new one in. i think i want to see tomorrow with my eyes"],
        [m.R("i'll remember it for both of us", 3, "ok", "i'll hold your hand so you've got both free"), m.R('one more. of us', 3, "you hold it", "i want to be in it")], { slot: 'evening' }),

      // Shinjiro
      s.text('12/14', ["exam", "ate?"],
        [s.R('rice ball. the one you left', 3, "good", "theres another in ur bag. bottom. dont squash it"), s.R('not yet', 2, "eat", "not asking")], { ...LIVED, slot: 'early' }),
      s.text('12/29', ["broths on. plain", "ur the only one keeping it down. so im making it for u and calling it for everybody"],
        [s.R("i'm coming down", 3, "socks", "the floors cold"), s.R('bring it up?', 3, "yeah", "dont tell the others i do room service")], LIVED),
      s.text('1/14', ["u up"],
        [s.R('yes', 3, "doors open", "didnt want u to have to bang tonight"), s.R("can't sleep", 3, "me either", "come be bad at it here")], { ...LIVED, slot: 'late' }),
      s.text('2/15', ["hand held a knife 20 min today", "didnt drop it", "wanted to tell someone. theres only one someone"],
        [s.R("i'm proud of you", 3, "yeah yeah", "...say it again later. out loud"), s.R('what did you cut', 2, "daikon. beveled the edges", "so they dont break")], LIVED),
      s.text('3/2', ["box", "bring it back", "its a different animal tmrw. dont ask which. i dont know yet either"],
        [s.R('the rabbit was perfect', 3, "it was a rabbit??", "good. thats what i was going for. obviously"), s.R("i ate the ears first", 3, "hah", "good girl")], { ...LIVED, slot: 'evening' })
    );
  }
})();
