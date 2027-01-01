/* Persona 3: Equinox · New Game+ days (Dec 23 2026). Everyday-life moments (window.FEMC_GAME_DAILY_LIFE; core.js "Everyday
   life": dailyFits / dailyLife) that only a New Game+ year plays. Data only. Loads anywhere before core.js, like everyday.js.
   Every entry has flags: ['ngplus', ...]; some add one of the previous year's flags (eqx-prev-end-<end>); lines inside a
   scene read eqx-prev-end-<end>, eqx-prev-extra, eqx-prev-max-<id> and eqx-prev-rom-<id> through { ifFlag }.
   Rules kept: each plays once, in its window; nothing sets a flag, gives ♪, or touches an ask, a tally, a rank or a route;
   nobody who can die is named after their night (the one entry that names such a person carries noFlags 'dead.<id>'); the
   mothers are not spoken of between 9/23 and 11/23; nothing is dated after 3/6 (the last window shuts 2/17). Choice options: plain text = Solar speaks,
   (parentheses) = she acts. American spelling.
   Windows (id · slot · after → until · extra gate):
     eqx-ngp-one-more-place   early    4/9  → 4/12   eqx-prev-end-bad
     eqx-ngp-her-place        early    4/10 → 4/15   events eqx-boarding-house
     eqx-ngp-signout          evening  4/17 → 4/27
     eqx-ngp-aigis            evening  6/8  → 6/24   noFlags dead.aigis
     eqx-ngp-next-line        lunch    9/6  → 9/17   school days
     eqx-ngp-well-quiet-<end> early    9/23 → 9/23   eqx-prev-end-equinox / -turning / -held (one scene, three ids)
     eqx-ngp-two-cups         late     10/5 → 10/20
     eqx-ngp-margin           late     11/28 → 12/6
     eqx-ngp-one-more-stair   late     1/25 → 2/5
     eqx-ngp-last-line        early    2/9  → 2/17   (mid-February on purpose: the year's last week is full of other routines)
   Mrs. Oka's three lines in eqx-ngp-her-place are word for word from story-opening.js (4/9) and story-act1.js (4/16).
   [INVENTED — confirm]: the sign-out book is a new ledger Mitsuru bought in April (black cloth, red corners, a pen on
   kitchen string) and lives on the hall table; the dorm stairs have fourteen steps to a flight; the boiler-house tabby. */
(function () {
  'use strict';
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const add = (id, also, o) => DL.push({ id, label: 'Everyday life', ...o, flags: ['ngplus', ...also] });
  const N = n => ({ n });
  const S = (f, t) => ({ s: 'solar', f, t });
  const H = (f, t) => ({ s: 'haechan', f, t });
  const A = (f, t) => ({ s: 'aigis', f, t });
  const O = (f, t) => ({ s: 'mrsoka', f, t });
  // The first flag that's set picks its lines; none set, the last list plays.
  const first = (list, otherwise) => list.reduceRight((rest, [flag, then]) => [{ ifFlag: flag, then, else: rest }], otherwise)[0];

  /* ── April ── */

  add('eqx-ngp-one-more-place', ['eqx-prev-end-bad'], { slot: 'early', after: '4/9', until: '4/12', time: 'Early Morning',
    place: 'Iwatodai Dorm · Dining Room', bg: 'iwatodaidorm-diningroom', music: 'eerie', cast: { solar: 'Solar', haechan: 'Haechan' }, scene: [
    N("The first night she was back, somebody had laid the table for one more than there were. She hadn't seen it then. There had been a houseful of people and a dog and too much rice, and nobody had been counting anything but her."),
    { n: "She saw it now, because it was still there. One place, at the corner by the kitchen door, that nobody had sat at and nobody had cleared: a bowl turned down on its rim, chopsticks square on their rest, a cup. Breakfast was going on all round it. Elbows, plates, the stool from the laundry. People reached across that corner for the soy sauce, and their sleeves didn't touch it.", sfx: 'plate' },
    N("{!It was the place next to hers.!}"),
    N("Haechan, who sat on her left at every table in every life she had, came down late with his hair wet, looked at the empty chair on her left for {_about as long as it takes to read a sign_}, and went round and sat on her right. He didn't say why. She didn't think he knew."),
    H('neutral', "What. I like this side. The light's better. Pass the eggs."),
    { choose: [
      { t: "(Clear the place away.)", then: [
        { n: "She stacked the bowl and the cup and carried them to the sink. They were clean and dry and faintly warm, the way a dish is when it has been sitting under a lamp. When she came back, the gap at the corner had closed. Everyone had moved up without looking. It was a full table again, and nobody had said a word about it, and nobody ever did.", sfx: 'plate' }
      ] },
      { t: "(Leave it. Eat your breakfast.)", then: [
        { n: "She left it and ate. So did everybody. At ten to eight the house emptied out toward the station, and when she looked back from the hall the place was still laid at the corner of the cleared table, bowl down, chopsticks square, in the exact attitude of something that didn't mind how long it took.", sfx: 'door-close' },
        N("It was gone by supper. She never found out who had put it away. She counted the chairs that night, and it was the right number, and she didn't feel about that the way she'd expected to.")
      ] }
    ] }
  ] });

  add('eqx-ngp-her-place', [], { slot: 'early', after: '4/10', until: '4/15', events: ['eqx-boarding-house'], time: 'Early Morning',
    place: 'Iwatodai · The Oka Boarding House', bg: 'eqx-oka-gate', music: 'tender', cast: { solar: 'Solar', mrsoka: 'Mrs. Oka' }, scene: [
    { n: "She took the river road to the station that morning. It was the long way. She hadn't decided to; her feet had the route the way they have the stairs at home, and she was at the gate of the boarding house before she'd thought about where she was going.", sfx: 'steps-concrete' },
    N("The kitchen window was open on the garden side. Mrs. Oka was at it with her sleeves pinned back, gloved to the wrist and floured past it, and she looked up as if Solar were exactly on time."),
    O('neutral', "Oh, you're tired. Look at those eyes. You're not sleeping."),
    S('neutral', "I'm all right. I'm only on my way to school."),
    O('neutral', "Of course. Another time. They'll be here."),
    N("Solar hadn't asked for anything. She looked at the window, and at the tin on the sill with its lid on. Nobody had offered her one."),
    { choose: [
      { t: "(Bow, and keep walking.)", then: [
        O('neutral', "There's always another night. I'll keep your place."),
        N("She was at the corner before it caught up with her. {.*Another night.*.} Nobody had asked her to a first one. The woman had turned something down on Solar's behalf, kindly, and promised to hold it for her, and gone back to her dough, and it had all been so gentle that Solar had very nearly said thank you.")
      ] },
      { t: "Another time for what?", then: [
        N("Mrs. Oka laughed, warmly, the way you laugh at a child who has asked where the sun goes at night."),
        O('neutral', "There's always another night. I'll keep your place."),
        { n: "She went back to her dough. The window stayed open. It was a perfectly ordinary answer to a question Solar hadn't asked yet, and she walked the rest of the way to the station trying to work out which question it was, and when she was going to ask it.", sfx: 'soft' }
      ] }
    ] }
  ] });

  add('eqx-ngp-signout', [], { slot: 'evening', after: '4/17', until: '4/27', time: 'Evening',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway', music: 'mystery', scene: [
    { n: "Mitsuru had bought the sign-out book the week the arrivals came: a ruled ledger from the stationer's by the station, black cloth, red corners, a pen tied to it with kitchen string. It lived on the hall table. Name, time out, time back. It had been new in April. Solar had watched her take the paper band off it.", sfx: 'book-open' },
    N("So there shouldn't have been anything on the first line."),
    N("She only saw it because the book fell open there when she picked up the pen. The top line of the first page, above Mitsuru's own neat entry, above everyone's. Her name. {!*Solar.*!} A time out. No time back. And through the whole of it one stroke of red ink, ruled, patient, the way a teacher cancels a wrong answer."),
    N("It was her signature. She knew the way the S leaned. It was not her red line. {_She had never in her life crossed anything out that neatly._}"),
    { ifFlag: 'eqx-prev-extra', then: [
      N("In the margin beside it, in pencil, very small, somebody had drawn a ring and shaded half of it in. She took it for a moon. Then she wasn't sure. A day and a night, maybe, the same size.")
    ] },
    { choose: [
      { t: "(Sign on the next clean line.)", then: [
        { n: "She wrote her name under the others, and the time, and looked at the two of them, the one at the top of the page and the one at the bottom, the same hand a page apart. The ink of the top one was dry right through. It had been dry a long while. She let the pen go on its string, and it swung, and she went out, and signed back in at nine like everyone else.", sfx: 'scratch' }
      ] },
      { t: "(Turn to a clean page.)", then: [
        { n: "She turned the page and signed there. It didn't help. Every time she passed the hall table that week the book had been used and left open, and it was always open at the first page, the way a book will be at the place its spine has learned. Nobody mentioned the top line. She began to think nobody else could see it, and then that everybody could, and she couldn't have said which was worse.", sfx: 'page' }
      ] }
    ] }
  ] });

  /* ── June ── */

  add('eqx-ngp-aigis', [], { slot: 'evening', after: '6/8', until: '6/24', noFlags: ['dead.aigis'], time: 'Evening',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom-night-summer', music: 'dorm', cast: { solar: 'Solar', aigis: 'Aigis' }, scene: [
    N("It was Aigis who noticed, because Aigis noticed everything and had not yet learned which things you were supposed to keep to yourself."),
    N("The lounge after supper, the television on low, the fan going round. Aigis sat very straight on the sofa with a folded newspaper she wasn't reading, and looked at Solar for some time before she spoke."),
    A('neutral', "Solar-san. {_May I report an irregularity._}"),
    S('neutral', "Is it me?"),
    A('neutral', "It is you. Today I addressed eleven questions to you. On four occasions you answered before I had finished asking. {%On one occasion you answered before I had begun.%}"),
    N("Solar opened her mouth."),
    A('neutral', "I was going to ask whether you were aware of it."),
    N("She shut it again. She had been about to say *no, I hadn't noticed*, and Aigis had not asked yet."),
    { choose: [
      { t: "Lucky guesses. You're easy to read.", then: [
        A('serious', "That is not the consensus. I have been compared to a refrigerator. ...I will accept the explanation provisionally."),
        { n: "She unfolded the newspaper, and folded it again along the same crease, and Solar could feel herself being filed.", sfx: 'page' }
      ] },
      { t: "(Wait. Let her finish this time.)", then: [
        { n: "So Solar waited. Aigis looked at her. The fan went round. It went on long enough that the question, whatever it had been, went by between them unasked, like a train not stopping.", sfx: 'tick' },
        A('neutral', "...You already know what I was going to ask."),
        S('neutral', "Yeah."),
        A('neutral', "Then I will not ask it. I will only note that the average lead is one point three seconds, {!and that it is increasing!}.")
      ] }
    ] },
    A('happy', "I have logged it under weather. It seemed the kindest category.")
  ] });

  /* ── September ── */

  add('eqx-ngp-next-line', [], { slot: 'lunch', after: '9/6', until: '9/17', schoolOnly: true, time: 'Lunchtime',
    place: 'Gekkoukan High · Classroom 3-F', bg: 'gekkoukan-classroom-day', music: 'school', cast: { solar: 'Solar', haechan: 'Haechan' }, scene: [
    N("It happened in classics, in the dead part of the lesson before lunch, with the windows open and the cicadas going and half of 3-F asleep with its eyes open. The teacher turned from the board with the chalk still raised, and Solar wrote the next line of the poem in her notebook."),
    N("Then he said it."),
    N("{%Word for word.%} She looked down at her own handwriting. The ink was dry. It was at the top of the page, above today's date, where she had no memory of putting it. She turned back a page. The same line, at the top. And the page before. A little neater each time, like a thing copied out for practice."),
    { n: "A pen tapped her twice between the shoulder blades. Haechan, at the desk behind hers, leaning forward on his elbows.", sfx: 'tap' },
    H('neutral', "You wrote that before he said it. I watched you do it. Don't do that, it's creepy. ...Do the next one. I've got five hundred yen on what he says about the homework."),
    { choose: [
      { t: "He's going to say page forty-one.", then: [
        { n: "*Page forty-one,* said the teacher. A hand came over her shoulder and put five hundred yen on her desk. Then, after a moment, it came back and took it away again, and she could feel him looking at the back of her head for the rest of the period as though he were doing sums.", sfx: 'coins' }
      ] },
      { t: "(Close the notebook.)", then: [
        { n: "She closed it and put her pencil case on top, like a stone on a lid. Haechan said nothing. His own notebook came over her shoulder and landed on her desk, open at a clean page, and when she looked round he was looking out of the window.", sfx: 'book-close' }
      ] }
    ] },
    { ifFlag: 'eqx-prev-max-haechan', then: [
      { n: "When the bell went he said the first thing she was going to say before she could say it. He did it in her voice. It was a good impression. Neither of them laughed until they were out in the corridor.", sfx: 'bell' }
    ] }
  ] });

  // One scene under three ids: only one of the three flags is ever set.
  ['equinox', 'turning', 'held'].forEach(end => add(`eqx-ngp-well-quiet-${end}`, [`eqx-prev-end-${end}`], { slot: 'early', after: '9/23', until: '9/23', pin: true, time: 'Morning',
    place: 'Gekkoukan High · Courtyard', bg: 'eqx-courtyard-well-day', music: 'tender', scene: [
    { n: "Fuuka said it at breakfast, to her tea, as if she were embarrassed by it. The well had gone quiet. Not at midnight: before that, at sundown, all at once, the way a fridge stops humming and you find out you'd been hearing it. She listened to it every night. She had since April. Last evening there had been nothing to listen to.", sfx: 'glass' },
    N("It was a holiday, the equinox, and the school gate was only open for the track club. Solar went anyway. She told the house she'd left a book in her desk."),
    N("The courtyard was empty and full of early sun. The well sat in the middle of it with its lid on, the same as every day. Every other day, if you stood this close, there was something: a draft round your ankles, a smell of wet stone, the feeling of standing next to a door with somebody on the other side of it. She had stopped noticing months ago, the way you stop noticing a clock."),
    { n: "There was nothing. Warm paving, a sparrow, the thud of someone landing in the long-jump pit behind the gym. A tabby from the boiler house was asleep in the exact center of the lid with all four feet tucked under it. Nothing alive had gone within a meter of that lid since spring.", sfx: 'thud' },
    N("It wasn't the quiet of something gone. She stood there long enough to be sure of that. It was the quiet of a room where somebody has just put an instrument down and {_is listening, to see if you_}'ll say anything."),
    { choose: [
      { t: "Good morning.", then: [
        N("She felt stupid, and said it anyway, quietly, to a wooden lid with a cat on it. The cat opened one eye. Nothing answered. But the quiet changed, the way a held breath changes when it is let out through the nose, and for no reason she could have given anyone she walked back to the dorm feeling as though she had kept an appointment.")
      ] },
      { t: "(Stand there and listen back.)", then: [
        { n: "So she listened back. A minute. Five. The sun got as far as her shoes. Whatever it was held its end of the silence and she held hers, the same length exactly, and neither of them leaned on it. Then the track club's whistle went and it was only a courtyard, and she went home.", sfx: 'tick' }
      ] }
    ] },
    N("It lasted until the moon came up. {!She knew to the minute when it stopped!}, and she didn't need Fuuka to tell her.")
  ] }));

  /* ── October ── */

  add('eqx-ngp-two-cups', [], { slot: 'late', after: '10/5', until: '10/20', time: 'Late Night',
    place: 'Iwatodai Dorm · Kitchen', bg: 'iwatodaidorm-kitchen-night', music: 'night', scene: [
    N("Past eleven, the house not so much asleep as lying still, and Solar in the kitchen in her socks making tea because her hands wanted a job."),
    { n: "She had the second cup down from the shelf before she noticed {%there was a second cup%}. She stood and looked at the two of them on the counter, side by side, steam going up off both. She had made the other one without thinking, and she had made it a particular way.", sfx: 'clink' },
    first([
      ['eqx-prev-rom-haechan', [N("Barley, not green, too much honey, and the spoon left standing in it, because somebody she knew said taking the spoon out was for people with time.")]],
      ['eqx-prev-rom-jungwon', [N("Green, steeped for two minutes and not a second over, the bag pressed against the spoon and laid on a saucer, square to the edge. She had never once watched him make tea. She knew the two minutes like a phone number.")]],
      ['eqx-prev-rom-minji', [N("Milk in first, which was wrong, which she had argued about at length, in a kitchen exactly like this one, with someone who had laughed and filmed the argument.")]],
      ['eqx-prev-rom-jihoon', [N("Instant coffee, three sugars, stirred counterclockwise for luck. Nobody she knew took it like that. Somebody did. Her wrist knew the direction.")]],
      ['eqx-prev-rom-akihiko', [N("Hot water with nothing in it at all, because tea was a diuretic and there was a weigh-in. She didn't know anyone with a weigh-in this week. She had left the bag out on purpose, and felt fond about it.")]],
      ['eqx-prev-rom-shinjiro', [N("Strong enough to stand the spoon in, no sugar, and the cup warmed first with water from the kettle, which was a cook's habit and not one of hers.")]]
    ], [N("Exactly the way she took her own. That was the part that didn't sit right: as though the other person were her, a little while ago.")]),
    { n: "She waited, which was stupid. The kitchen door stayed where it was. Somewhere upstairs a floorboard gave, and didn't give again.", sfx: 'creak' },
    { choose: [
      { t: "(Drink both.)", then: [
        { n: "She drank hers, and then the other, standing at the counter, slowly, so that neither would be wasted. The second one tasted exactly right. She washed both cups and put them back on the shelf with a space between them.", sfx: 'drip' }
      ] },
      { t: "(Leave it on the counter.)", then: [
        { n: "She left it by the kettle with a saucer over the top to keep the heat in. In the morning the cup was washed and back on the shelf. Nobody at breakfast thanked her, and nobody at breakfast looked as if they'd slept any better than she had.", sfx: 'plate' }
      ] }
    ] }
  ] });

  /* ── The turn of the year ── */

  add('eqx-ngp-margin', [], { slot: 'late', after: '11/28', until: '12/6', time: 'Late Night',
    place: "Iwatodai Dorm · Solar's Room", bg: 'solar-desk-night', music: 'night', scene: [
    N("The end of November, the entrance tests coming, and her desk lamp making its small yellow room inside the dark one. She was working down a page of past-paper kanji and not thinking about anything, which was the point of kanji."),
    { n: "At the bottom of the page her pen kept going. She watched it do it. A few words in the margin, in English, in her own handwriting, the letters a little smaller than she wrote them now.", sfx: 'scratch' },
    first([
      ['eqx-prev-end-held', [N("*the first night of spring.*")]],
      ['eqx-prev-end-turning', [N("*the turning.*")]],
      ['eqx-prev-end-bad', [N("*it's only me.*")]],
      ['eqx-prev-end-equinox', [N("*sun and moon.*")]],
      ['eqx-prev-end-R', [N("*the long way round.*")]],
      ['eqx-prev-end-S', [N("*before the tide.*")]],
      ['eqx-prev-end-H', [N("*a life nobody arranged.*")]]
    ], [N("*here, again.*")]),
    N("She didn't remember learning the phrase. It sat in the margin like a name in the back of a library book: somebody had been here before her, and {_had the same hands_}."),
    { choose: [
      { t: "(Rub it out.)", then: [
        { n: "It took the eraser a long time. When the words were gone the paper stayed shiny where they'd been, and for the rest of the night her eye went to the shine at the end of every line.", sfx: 'scratch' }
      ] },
      { t: "(Write the date under it.)", then: [
        N("She wrote the date underneath, small, and after it a comma, the way you leave a sentence when you mean to come back to it. Then she turned the page and did forty more kanji, and got every one of them right.")
      ] }
    ] }
  ] });

  add('eqx-ngp-one-more-stair', [], { slot: 'late', after: '1/25', until: '2/5', time: 'Late Night',
    place: 'Iwatodai Dorm · Stairs', bg: 'iwatodaidorm-stairs-night', music: 'night', cast: { solar: 'Solar', haechan: 'Haechan' }, scene: [
    N("The dorm stairs had fourteen steps to a flight. She had known that since her first week in this house, the way you know your own phone number, and she hadn't counted them in a long time, because there was nothing to count."),
    { n: "Tonight she came down for water in the dark, one hand on the rail, and at the bottom her foot went on. It reached for a fifteenth step with complete confidence and came down hard on the hall floor, and the jolt went up through her knee into her teeth.", sfx: 'thud' },
    N("She stood there. She wasn't frightened. That was the odd part. Her body had simply been sure that down kept going: that {%under the bottom stair there was another%}, and under the hall another hall, and that she had walked all of it, with a count in her head that ran a long way past any number the Well was supposed to have."),
    N("Haechan was on the bottom step with a blanket round his shoulders. It was his night on the rota."),
    H('neutral', "That's the floor. It's been there the whole time. You want me to introduce you?"),
    { choose: [
      { t: "There was another step.", then: [
        H('neutral', "There wasn't. {....Okay. I did it too..} Coming down. Don't tell anyone, I have a reputation."),
        N("He said it lightly. He looked at the foot of the stairs a second longer than the joke needed. Then he moved over, and she sat down on the bottom step beside him, the last one, the real last one, and they stayed there until the kettle had boiled and gone cold again.")
      ] },
      { t: "(Count the flight again, going up.)", then: [
        { n: "Fourteen. She went up and came down. Fourteen, and the floor. She did it a third time with her eyes shut, and at the bottom her foot stayed where it was, and what she felt was not relief. It was more like being told a shop had closed.", sfx: 'steps-wood' },
        H('happy', "Great. Stairs confirmed. I'll put it on the whiteboard. Go to bed.")
      ] }
    ] }
  ] });

  /* ── February ── */

  add('eqx-ngp-last-line', [], { slot: 'early', after: '2/9', until: '2/17', time: 'Early Morning',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway', music: 'tender', scene: [
    { n: "The sign-out book on the hall table had gone fat with most of a year of ink. Out, back. Out, back. Everybody in the house, in two columns, since April.", sfx: 'book-open' },
    N("It still fell open at the first page. Solar let it. The top line was where it had always been, above Mitsuru's, above everyone's: her own name, a time out, {!no time back!}, and the one ruled stroke of red through all of it that she had never made."),
    N("She had stopped wondering whose hand that was. That was what she noticed this morning: that somewhere in the winter she had stopped. It looked to her now like a line you would draw yourself, through a thing you had finished and meant to do again, better."),
    { ifFlag: 'eqx-prev-extra', then: [
      N("There was a small pencil ring in the margin beside it, half of it shaded in. A day and a night, the same size. She was nearly sure, now, which half was which.")
    ] },
    { choose: [
      { t: "(Sign out on the next clean line.)", then: [
        { n: "*Solar. 7:40.* The pen swung back on its string and tapped the table, twice, lightly, like a knuckle. She waited for it to finish before she opened the door.", sfx: 'knock-2' }
      ] },
      { t: "(Leave a line blank under yours.)", then: [
        { n: "She skipped a line and signed on the one below it. For whoever came after. She didn't know why she was so sure somebody would, or why she thought they'd want the room to write in.", sfx: 'scratch' }
      ] }
    ] }
  ] });
})();
