/* Persona 3: Equinox · the chosen one, the last weeks (Dec 28 2026; Kat: "romance is one of the most valuable aspects of
   Equinox so it needs to be present for the players respective love interests"). romance-presence.js gave Jihoon, Minji
   and Shinjiro routines and texts for the winter; this file gives each of them dated story scenes of their own in February
   and March, the way jungwon-presence.js does for Jungwon. Data only. Loads after romance-presence.js, before core.js
   (femc-equinox-game.html). It adds, never replaces.
     Nine dated story events (FEMC_GAME_EVENTS, ids eqx-rd-<who>-*), three a lead. Each plays only on that lead's romance
     route: unlock: { routes: { <who>: 'romance' }, until } (core.js unlockMet `routes`, added with this file: the link is on
     that route, not reversed, not lost). None spends a free slot (consumes: false).
          Jihoon     2/8  lunch    the wrong room   3-F's door, then the fire stairs (Haechan at his desk)
                     2/15 evening  no requests      the small room at the karaoke place, the week of the moon
                     3/4  evening  the second one   the shoe lockers after graduation, then the lounge at ten
          Minji      2/16 after    room tone        3-F after the last bell, the camera listening with its cap on
                     2/24 evening  the hard way     the guesthouse kitchen and eleven index cards, after the rope
                     3/4  late     no lens          the guesthouse roof, the night of graduation
          Shinjiro   2/7  after    fourteen         one more number at the hospital, his old ward, the roof
                     2/27 early    ten to six       the fish market on the Sunday he cooks for the long table
                     3/2  evening  wake me          the kitchen and his room, the night before the supper
        (2/15, 2/16 and 2/24 wait a day or two for their slot; the others are tied to their day and `until` drops them.)
   Slots: every date and slot here was free of story events, trips, operations and Jungwon's own romance scenes when
   written; no two of these nine share a slot. Shinjiro's also need eqx-shinji-lived (a lost link never passes `routes`).
   Reads, never sets: eqx-kept-jihoon / eqx-kept-minji and the other eqx-kept-* (the roots' marks, the ward), dead.junpei.
   Rules kept: heat on the romance route only, sensual and cut away; nothing sweet is eaten after 12/22; after 12/21
   nobody goes far alone (two together, or the six of them); nobody who can die is named after their date (Junpei only
   behind dead.junpei; no Cherry, Aigis, Mark, Kanda-san, no LE SSERAFIM girl); the rope only after 2/19; nothing says which
   door Solar chose on 12/21 or who goes home, and nobody's own door is decided here; Haechan, where he appears, is easy
   about it and needles; places are said by city. American spelling.
   Art: existing backgrounds until the new ones are in (the fish market is Solstice's `port-island-fish-market`; the monorail is
   the train car). Art still to make (EQUINOX-ART-TODO 113): `// BG: *` comments mark the three stand-ins to swap, and the
   three `{ cg: 'eqx-rd-*' }` pairs show once their files exist (scene.js drops a CG whose file is missing).
   [INVENTED — confirm]: Jihoon had never come to her classroom door before February; that he can really sing, and has kept
   it from everyone in Iwatodai; the untitled track in the karaoke queue and the room phone; he cut his own second button
   off with Mrs. Kim's sewing scissors and Mrs. Kim will sew a new one on "Sunday"; frost on the inside of the chained
   courtyard doors. Minji collecting a minute of room tone from every place in the cut, and what is under all of them since
   January; her eleven storyboard cards of the rope; the red glow in the courtyard seen from the guesthouse roof since 3/1;
   she left the camera on her desk for graduation. Shinjiro going back to the hospital on the first Monday of February, after his December
   sign-off, for one more number; fourteen kilos of grip (eleven at sign-off); his own old bed is now the one the ward
   can't fill, turned down at one corner (in April it was the bed beside his); the sheets on the hospital roof; his Sunday mornings at the fish market since June and the stall with the white cloth that moves one
   place a week; that he hasn't slept since 2/27 and why. */
(function () {
  'use strict';
  const EV = (window.FEMC_GAME_EVENTS ||= []);
  const N = n => ({ n });
  const S = (f, t) => ({ s: 'solar', f, t });
  const P = who => (f, t) => ({ s: who, f, t });
  const JH = P('jihoon'), MJ = P('minji'), SJ = P('shinjiro'), HC = P('haechan'), KM = P('kim-mom');
  const TH = t => ({ s: 'therapist', t });
  const bond = who => ({ bond: { [who]: 1 } });
  const ROM = (who, until, more) => ({ routes: { [who]: 'romance' }, until, ...more });
  const LIVED = { flags: ['eqx-shinji-lived'] };
  const KEPT = ['eqx-kept-yunjin', 'eqx-kept-hyein', 'eqx-kept-jihoon', 'eqx-kept-hanni', 'eqx-kept-minji'];

  EV.push(

    /* ── Jihoon ── */

    // ── 2/8 · he comes to her door ──
    { id: 'eqx-rd-jihoon-wrong-room', date: '2/8', slot: 'lunch', consumes: false, unlock: ROM('jihoon', '2/10'), title: 'the wrong room', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
      cast: { solar: 'Solar', jihoon: 'Jihoon', haechan: 'Haechan' },
      scene: [
      { bg: 'gekkoukan-classroom-day', music: 'school' },
      { n: "The lunch bell went, and before the chairs had finished scraping there was a blond head in the doorway of 3-F that didn't belong to it.", sfx: 'bell' },
      N("Park Jihoon had been two doors down since April. In ten months he had waited for her at the shoe lockers, at the gate, under the station clock, on the low wall by the canal; he had never once come to her classroom. He stood in the door of it now with his blazer open and a yakisoba roll in each hand, looking at forty people looking at him, and smiled the smile he used when he'd already decided how a room was going to go."),
      JH('happy', "Hi. I'm here for her. That one. Don't get up, the rest of you, it's not for you."),
      { n: "Behind her a chair tipped back on two legs. Haechan didn't look up from his phone.", sfx: 'creak' },
      HC('smirk', "Park. You're in the wrong room. You're always in the wrong room, it's kind of your whole thing."),
      JH('happy', "I know. I'm making it a feature."),
      HC('neutral', "Not the roof. Roof's booked. And bring her back fed, I'm not signing for her hungry."),
      JH('neutral', "...Fire stairs, then. See, he's helpful. Nobody ever says that about him."),
      { place: 'Gekkoukan High · Fire Stairs', time: 'Lunchtime', bg: 'gekkoukan-fire-stairs-winter', music: 'tender', soft: true },
      { n: "The fire stairs were iron and went down the outside of the building like a zipper. He put his blazer on the top step for her to sit on, which left him in his shirtsleeves in February, pretending that was a decision.", sfx: 'metal' },
      { ifFlag: 'eqx-kept-jihoon', then: [
        N("He still narrowed his eyes at daylight, a little, since the ward. He'd told his whole class it was a look he was trying.")
      ] },
      N("From the landing you could see straight down into the courtyard: the bare tree, the bench nobody used, the well with its lid on. Every classroom on that side kept its blinds down now. Out here there weren't any blinds. He looked at it once. Then he sat her down with her back to the rail and took the step below, facing her, facing it."),
      JH('neutral', "You eat. I'll look at it. I'm good at looking at stuff I'm not gonna do. It's kind of my one skill."),
      S('neutral', "Why today?"),
      JH('serious', "Ten months. The lockers, the gate, the clock, the wall by the canal. You know what those are? Places you had to walk past anyway. If you didn't stop, it wasn't a thing. Nobody saw me get turned down, 'cause nobody saw me ask."),
      JH('neutral', "I've never once gone and stood somewhere you'd have to say yes or no. Out loud. With a room looking. I've done a lot of stupid stuff in front of a lot of people and I couldn't do that one."),
      JH('flustered', "So. That was that. Hi. I did it. {~My knees are weird.~}"),
      { choose: [
        { t: "Come to my door tomorrow.", then: [
          JH('flustered', "Tomorrow. And the day after. I'm gonna be so annoying about it. Your whole row's gonna know my lunch order."),
          bond('jihoon')
        ] },
        { t: "(Wipe the sauce off his mouth with your thumb.)", then: [
          N("She did it slowly. He held very still for it, the roll halfway up, like a man having his picture taken."),
          JH('flustered', "...You can't just do that at school. There's rules. I assume. I've never read them."),
          bond('jihoon')
        ] }
      ] },
      { n: "He finished her roll when she couldn't. Then he stood, and held out both hands, and pulled her up off his blazer and didn't step back to make room, so that she came up against the whole warm front of him with the cold iron door behind her.", sfx: 'metal' },
      N("He kissed her there, on the outside of the building, where three floors of windows could have seen if their blinds had been up. He wasn't careful about it. One hand flat on the door by her head and the other at the small of her back, under her blazer, pulling her in off the metal; his mouth tasting of sauce and winter; her fingers in the front of his shirt, which was all he had on, and through which she could feel his heart going like something that had run up every other staircase in the school to get here."),
      N("It was the first time all lunch he'd had his back to the courtyard. She felt him notice. {_She felt him not turn round._}"),
      { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', music: 'school', soft: true },
      { n: "He walked her back late, by the main stairs, down the middle of them, holding her hand; and at her door he didn't let go until she was through it. Then he leaned in after her and put two empty bread wrappers on Haechan's desk.", sfx: 'bag' },
      JH('happy', "Receipt."),
      HC('smirk', "She's got sauce on her collar. I'm docking you.")
    ] },

    // ── 2/15 · the small room, the week of the moon ──
    { id: 'eqx-rd-jihoon-no-requests', date: '2/15', slot: 'evening', consumes: false, unlock: ROM('jihoon', '2/16'), title: 'no requests', place: 'Paulownia Mall · Karaoke', time: 'Evening',
      cast: { solar: 'Solar', jihoon: 'Jihoon' },
      scene: [
      { bg: 'paulownia-karaoke', music: 'city' },
      N("The week of a moon, Junkyu said, nobody should sit anywhere quiet. So the Hate Club had booked two rooms at the karaoke place over the arcade, side by side, and through the wall you could hear all four of them doing something to a ballad that the ballad hadn't deserved."),
      N("Jihoon had taken the small room. He'd said it was for the overflow. There was no overflow. There were the two of them, a vinyl bench, a tambourine, and a screen."),
      { ifFlag: 'eqx-kept-jihoon', then: [
        N("He'd turned the screen down as far as it would go. Bright ones still got to him, since the ward. He'd found the dimmer before he'd found the songbook.")
      ] },
      { n: "He sang the way he did everything in front of people: badly, on purpose, with his whole chest, so nobody could ever say he'd tried. He did a trot song with the tambourine on his head. He did both halves of a duet. He scored a forty-one and bowed to the machine.", sfx: 'rattle' },
      JH('happy', "Forty-one. That's a personal best. The machine's in love with me, it just can't say."),
      { n: "Then the queue ran out, and the screen should have gone back to the menu, and didn't.", sfx: 'glitch' },
      { music: 'eerie' },
      N("A title card came up with no title on it. No artist. Where the running time should have been there was a row of dashes. There was no backing track either; only the speakers, open, breathing, the sound of a room with someone in it. And then, low, a woman humming. {.A tune a mother might walk a child up and down a hall to..}"),
      N("Words came up along the bottom in white, the way the words do, and the blue began to wipe across them at exactly the speed you'd sing it. {!*You'll stay a while, won't you.*!} The blue reached the end and went back and started again. It was waiting for someone to come in."),
      N("He'd heard those words before. Once, in an alley, in a soft Seoul voice, from a man in white gloves. She watched him read them now. {_All the noise had gone out of his face._}"),
      { choose: [
        { t: "(Take the remote. Hit cancel.)", then: [
          { n: "She hit it. The card blinked and came back. She hit it again. It came back with the blue already moving.", sfx: 'click' },
          JH('neutral', "Yeah. It does that. It's got a lot of confidence for a thing nobody picked."),
          bond('jihoon')
        ] },
        { t: "Don't sing it.", then: [
          JH('neutral', "I wasn't gonna. ...I was reading it, though. Did you see me reading it? That's the part I don't love."),
          bond('jihoon')
        ] }
      ] },
      N("He picked the microphone up off the bench. He looked at the screen for the length of one more wipe. Then he spoke into it, flat, in the voice he kept for men selling things outside stations."),
      JH('serious', "{_No requests._}"),
      { n: "His voice came back off the walls a half second late. He turned the volume all the way down, took the batteries out of the remote, and put them in his pocket. The words went on wiping across the screen in silence, for nobody. Through the wall, Junkyu hit a high note and held it in a headlock.", sfx: 'click' },
      { music: 'romance' },
      JH('neutral', "...Okay. So. I don't actually sing like that."),
      S('happy', "I know."),
      JH('flustered', "You don't know. Nobody here knows. I've been very committed."),
      N("He sang her one verse. No microphone, no track, sitting sideways on the bench with his knee against hers and his eyes on the fire notice over the door: something slow, from Seoul, in a voice that was low and sure of itself and a little rough at the top, and that he had kept from everyone in this town for ten months the way you'd keep one clean shirt back. He stopped in the middle of a line."),
      JH('flustered', "That's all you get. I can't do the rest if you're gonna look at me like that."),
      N("She kept looking at him like that. He hung his blazer over the little window in the door."),
      N("The bench was too narrow for it and they managed. She ended up across his lap with her back to the dead screen and his mouth at the hollow of her throat, and his hands, which could take a crane machine apart and knew what to do with anything that had a catch on it, under her sweater: slow at her ribs, slower at the clasp between her shoulder blades, waiting there until she said yes against his ear. The tambourine went off the bench and rang itself across the floor. He laughed into her collarbone, and then she moved, and he stopped laughing and said her name instead, twice, like a number he was checking."),
      { n: "The phone on the wall rang.", sfx: 'bell' },
      N("They both went still.{|} It was the room phone, the one for the front desk. It rang the way those do. He reached up over her shoulder and took it off the hook."),
      JH('neutral', "...Thirty more minutes. Yeah."),
      { n: "He listened a second longer than you'd listen to a boy at a desk. Then he hung it up, carefully, getting it onto the hook the first time.", sfx: 'click' },
      S('neutral', "What?"),
      JH('happy', "Nothing. Guy asked were we staying a while. I said thirty minutes. I was very specific."),
      { n: "He texted her mother at nine thirty-one: *leaving now. all six of us. she's eaten.* They walked back up the hill in a clump, as per the rule, the Hate Club arguing about scores in front and the two of them behind, his arm round her waist under her coat and her sweater on inside out. He had the batteries in his other fist the whole way. He put them in the kitchen bin at the dorm, under the tea leaves, and washed his hands.", sfx: 'can' }
    ] },

    // ── 3/4 · the shoe lockers, after graduation ──
    { id: 'eqx-rd-jihoon-second-one', date: '3/4', slot: 'evening', consumes: false, unlock: ROM('jihoon', '3/4'), title: 'the second one', place: 'Gekkoukan High · Entrance Hall', time: 'Evening',
      cast: { solar: 'Solar', jihoon: 'Jihoon', 'kim-mom': 'Mrs. Kim' },
      scene: [
      { bg: 'school-entryhallway', music: 'tender' },
      N("By five the yard had emptied of parents and cameras, and the school had the hollow sound a building gets when everyone in it has just been told they can go. She went back in for her indoor shoes. You took them home, on the last day. That was the custom, and it was a relief to have one."),
      { n: "He was at her shoe locker. Not his own, two rows over; hers. He had plainly been there a while, sitting on the slatted floor with his back against the metal and his diploma tube across his knees like an oar.", sfx: 'metal' },
      JH('happy', "There she is. The graduate. I clapped, did you hear? I was the loud one. Your mom hit me with the program."),
      N("His blazer was buttoned, for once, because of the ceremony. It looked buttoned wrong. It wasn't: there was a button missing. Second from the top. Two ends of black thread stood out of the cloth where it had been."),
      S('neutral', "Who got it?"),
      JH('neutral', "Nobody. Three girls from my class asked. One from yours. I said it fell off in January. I said it very sadly."),
      // CG: eqx-rd-second-button — the school entrance hall in the last orange light, a blond boy in a buttoned blazer with its second button missing holding out one brass button on his open palm to a girl standing against her shoe locker, a diploma tube under his arm, chained frosted doors far down the hall.
      { cg: 'eqx-rd-second-button' },
      { n: "He opened his left hand. He'd been holding the button in it since the morning; she could see the round red print of it pressed into his palm, and on the wrist above it the day's number, three hundred and thirty-two, ticked.", sfx: 'soft' },
      JH('serious', "I cut it off before breakfast. With your mother's sewing scissors. She watched me do it and didn't say anything, she just moved the good scissors so I'd use the other ones."),
      JH('neutral', "I wanted one thing in my hands today that had a job. All through the speeches. Everybody else had a tube. I had a tube and this."),
      N("Behind him, at the end of the hall, the doors to the courtyard were chained, as they had been since January. It was a mild evening. {!There was frost on the inside of the glass.!}"),
      JH('neutral', "Don't. That's tomorrow. Tomorrow's got its own whole day. This one's mine."),
      JH('serious', "...Here's the thing. I'm going in tomorrow with my hands empty. Whatever it is. Whichever way it goes after. I decided. {_Nothing in them but them._} So this can't be in them. So somebody's got to hold it."),
      S('neutral', "If I'm holding it, it goes where I go."),
      JH('neutral', "Yeah. I can do math."),
      { cg: null },
      { choose: [
        { t: "(Take the red cord off your diploma. Thread it. Tie it at your throat.)", then: [
          N("The cord was meant to keep a certificate rolled. She put the button on it and knotted it at the back of her neck, under her hair, and the brass lay in the hollow of her throat, still warm from his fist."),
          JH('flustered', "...Oh, that's— okay. I didn't plan for it to look like that. I'm gonna need a second."),
          bond('jihoon')
        ] },
        { t: "(Close your hand on it. Put the fist against his chest, where it came from.)", then: [
          N("She pressed her closed hand to the gap in his blazer, the two threads, the shirt, and under the shirt the thing the button was supposed to be nearest. It was going very fast."),
          JH('flustered', "Yeah. That's— yeah. It's been doing that since about April. I'd get it looked at, but."),
          bond('jihoon')
        ] }
      ] },
      { music: 'romance' },
      N("He got up off the floor. The hall was long and empty and the last of the light came down it sideways, orange, catching in his hair. He backed her against her own shoe locker, slowly, giving her every chance not to be backed, and kissed her as if there were a list and this was the only thing on it."),
      { n: "The lockers boomed when her shoulders met them. His diploma went rolling. He kissed her mouth and her jaw and the hollow of her throat, and his hands went under her blazer and spread on her back and pulled her up onto her toes, into him, the whole length of him, until she had a fistful of his hair and a knee between his and neither of them was being quiet in a building made to echo. Somewhere upstairs a janitor's keys went along a corridor. He lifted his head and listened, breathing hard, grinning, with his forehead against hers.", sfx: 'metal' },
      JH('happy', "We don't even go here anymore. Technically that's trespassing. I've never felt so alive."),
      { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'dorm', soft: true },
      { n: "They were on the couch that had his shape in it when the hall clock struck ten. Mrs. Kim came down the stairs in her cardigan with her reading glasses pushed up, the way she did every night, and stopped on the bottom step.", sfx: 'bong' },
      KM('neutral', "Park Jihoon. Does your mother know where you are."),
      JH('neutral', "...One of them does."),
      { n: "She looked at him for a long moment. Then at the gap in his blazer, and the two threads. Then at her daughter, and at where the button had gone.", sfx: 'steps-wood' },
      KM('neutral', "That jacket wants a button. Give it to me. Not tonight. Sunday."),
      { n: "Nobody in the room said anything about Sunday. He took the blazer off and folded it, square, and put it in her hands like something that was coming back.", sfx: 'cloth' }
    ] },

    /* ── Minji ── */

    // ── 2/16 · sixty seconds of the classroom ──
    { id: 'eqx-rd-minji-room-tone', date: '2/16', slot: 'after', consumes: false, unlock: ROM('minji', '2/17'), title: 'room tone', place: 'Gekkoukan High · Classroom 3-F', time: 'After School',
      cast: { solar: 'Solar', minji: 'Minji' },
      scene: [
      { bg: 'gekkoukan-classroom-evening', music: 'school' },
      { n: "At four the classroom emptied the way a bath does, all at once and then a long time dripping. By ten past there was only the radiator, and the square of white February in the window, and Minji, sitting on top of a desk in the third row with the camera in her lap and its cap on.", sfx: 'drip' },
      { ifFlag: 'eqx-kept-minji', then: [
        N("It was her first week back in that room. She held the camera with a strap round each wrist now, and wound everything slowly, and nobody in 3-F had said a word about either.")
      ] },
      MJ('neutral', "Don't go. {.Shut the door. I need the room..}"),
      S('neutral', "The cap's on."),
      MJ('neutral', "It's not looking. It's listening. I need room tone. Every place in the cut needs a minute of itself with nobody talking, so I've got something to lay under the joins. I've got the roof. I've got the stairwell. I've got the shoe lockers at six in the morning. I don't have this one."),
      MJ('flustered', "...Can I? Just the room. With you in it. You'd be in the sound. Nobody'd know but me."),
      { n: "The rules were simple. Sixty seconds. Nobody moves. Nobody speaks. If a chair creaks you start again. Minji slid off the desk and sat down in the seat in front of Solar's, backward, with her arms folded along the back of it and the camera on the desk between them, a small red light showing on its side.", sfx: 'door-close' },
      N("She pressed the button. She held up one finger. {.*Rolling.*.}"),
      { n: "The radiator ticked. The clock over the door let go of a second, and then another. Out on the field somebody kicked a ball, a long way off, a flat small sound like a book being shut. Solar had never been looked at for a whole minute by someone who wasn't allowed to do anything else. Minji's eyes went over her face slowly, like a hand: her hairline, her eyebrows, the corner of her mouth. At about forty seconds they dropped to her mouth again and stayed there, and a flush came up out of Minji's collar and climbed.", sfx: 'tick' },
      { choose: [
        { t: "(Hold still. All sixty.)", then: [
          N("She held still. It was the hardest thing she'd done all term. At sixty Minji let her breath go as if she'd been under water, and pressed the button, and put her forehead down on her folded arms."),
          MJ('flustered', "That's the best minute I've ever recorded and it's nothing. It's a radiator."),
          bond('minji')
        ] },
        { t: "(At fifty, lean in.)", then: [
          { n: "The chair creaked. It got the chair, and one breath, sharp, that could have been either of them, and then nothing, because Minji had stopped breathing altogether with Solar's mouth an inch from hers.", sfx: 'creak' },
          MJ('flustered', "...That's not room tone. I'm keeping it. I don't know what it is. I'm keeping it."),
          bond('minji')
        ] }
      ] },
      N("She played it back. One earbud each, their heads together over the desk, her hair against Solar's cheek."),
      { music: 'eerie' },
      { n: "The radiator. The clock. The ball. And under them, level, patient, close to the microphone, somebody breathing. In, and out. Not in time with either of them. Slower. {.The way you breathe when you're being quiet at a door..}", sfx: 'glitch' },
      N("Minji didn't move. She scrubbed back and played it again. Then she opened another file, and another: the roof, the stairwell, the shoe lockers at six. She listened to four seconds of each with her eyes on the middle distance. It was in all of them."),
      MJ('serious', "Since January. I thought it was the preamp. {~I thought it was me.~}"),
      S('serious', "Delete them."),
      MJ('neutral', "No. That's a year of rooms. It can be in the rooms. It was always going to be in the rooms."),
      { n: "She took the earbud out of Solar's ear herself, gently, with two fingers. She wound the cable. She found the button on the side of the camera and held it down until the red light went out, and then she turned the whole camera to face the blackboard, like a picture turned to the wall.", sfx: 'click' },
      { music: 'romance' },
      MJ('neutral', "It's not getting the next part, though. I'm not even letting it listen."),
      { n: "She put the broom through the handles of the door. She came back down the row without hurrying, the way she crossed a set, and lifted Solar up onto the desk by the waist as if she were moving a light.", sfx: 'handle' },
      N("Then she wasn't unhurried at all. Her mouth was warm and tasted of the barley tea from the machine downstairs; her hands went up under Solar's blazer and her blouse and found skin and stopped there, shaking a little, asking. Solar pulled her in by the tie. The desk rocked on its short leg. Minji kissed the corner of her mouth, and her jaw, and the pulse in her neck, and stayed there, murmuring something against it, low and even; and it was a while before Solar understood that she was counting seconds, and that she had got a long way past sixty."),
      N("Somebody had left the date on the board. The light in the window went from white to the color of weak tea, and the radiator ticked through all of it, and nothing in the room was writing any of it down."),
      MJ('happy', "...Sixty seconds. Nobody moves. Nobody speaks. I'm so bad at my own rules.")
    ] },

    // ── 2/24 · eleven cards (after the rope) ──
    { id: 'eqx-rd-minji-hard-way', date: '2/24', slot: 'evening', consumes: false, unlock: ROM('minji', '2/26'), title: 'the hard way', place: 'Kirijo Guesthouse · Kitchen', time: 'Evening',
      cast: { solar: 'Solar', minji: 'Minji' },
      scene: [
      { bg: 'eqx-guesthouse-kitchen-night', music: 'night' },
      { n: "Minji had come up the hill for her at seven, because of the rule, and said nothing the whole way down but *mind the ice*. The guesthouse kitchen had one light on, over the table. On the table were a pencil, an eraser worn to a wedge, and eleven index cards laid out in a row.", sfx: 'set-down' },
      { ifFlag: 'eqx-kept-minji', then: [
        N("She'd been holding the pencil in her fist, the way a small child does. Her fingers still wouldn't close properly on anything that thin.")
      ] },
      MJ('flustered', "Don't look yet. They're bad. I can't draw. I've never had to."),
      N("They were stick figures on a line. A rope, top to bottom of each card, and people on it, drawn the way you'd draw them on a steamed window. One had a square on its back. One, at the top, had hair."),
      MJ('neutral', "I didn't get it. Friday. Any of it. I had the camera strapped on my back the whole way up and both hands full of rope. It's the biggest thing that's happened all year and I've got nothing. I've got blisters."),
      MJ('neutral', "So I'm storyboarding it. After. Which is backward. You draw it and then you shoot it. I'm drawing it so I'll have had it."),
      { n: "She pushed one card across with a finger. Halfway up. The figure with hair was looking down over its shoulder.", sfx: 'scratch' },
      MJ('neutral', "You looked down here. Right at me. You said something. I couldn't hear it. What was it?"),
      S('neutral', "I looked down at Akihiko. I don't think I could even see you."),
      MJ('sad', "...See, that's the problem. Tape's the same every time. This moves. I ask me and I get one thing and I ask you and I get another, and there's nobody to check."),
      { ifFlag: 'dead.junpei', then: [
        N("There was a figure in a cap on every card. On the first it was near the bottom. By the sixth it was level with the others. On the eleventh card it was at the top, above all of them, with one stick arm up."),
        MJ('sad', "I know. I know that isn't what— I know where he was. I can't draw the other one. I've tried four times. My hand goes up the card."),
        N("Solar didn't correct it. Neither of them touched the eleventh card. After a while Minji turned the others face down, one at a time, and left that one as it was.")
      ], else: [
        { music: 'eerie' },
        { n: "Solar counted the figures on the first card, because something about it was crowded. Then she counted the people who had gone down. Then she counted the card again.", sfx: 'glitch' },
        S('serious', "Who's this one?"),
        N("It was on every card. At the bottom of the rope, below everybody; a little smaller than the rest. On the first card it was at the very edge. On each card after, it was higher. On the eleventh its stick hand was touching the lowest person's stick foot. Minji looked at it for a long time."),
        MJ('serious', "...I didn't see that. Nobody saw that. Nobody looked that far down."),
        MJ('serious', "I drew it. With this hand. {!Eleven times.!}"),
        { n: "She rubbed it out. On all eleven cards, carefully, one after another, blowing the dust off. On the last one she pressed so hard the card tore, and she sat looking at the tear.", sfx: 'scratch' },
        MJ('neutral', "Okay. So memory's got edges too. Great. Good to know."),
        { music: 'night' }
      ] },
      { n: "The kettle clicked off. Neither of them had put it on for tea, exactly. Minji squared the cards into a stack and set the pencil on top and looked at Solar across the corner of the table with her chin up, the way she did before she asked for a shot she didn't think she'd get.", sfx: 'click' },
      MJ('flustered', "Stay. Tonight. I want— this is going to sound weird."),
      MJ('neutral', "I want one night I didn't shoot on purpose. Not because my hands were full. {_I want to have to remember you the hard way._} And get it wrong. And ask you, and get something different."),
      { choose: [
        { t: "You'll get it wrong.", then: [
          MJ('happy', "I'll get it so wrong. I'll have you in the wrong sweater. Correct me every time."),
          bond('minji')
        ] },
        { t: "(Reach up. Turn off the light over the table.)", then: [
          N("The kitchen went to the blue of the pilot flame and the window. In it Minji's face had no detail at all, only a shape, and the shape came round the table."),
          bond('minji')
        ] }
      ] },
      { place: 'Kirijo Guesthouse · Minji’s Room', time: 'Late Night', bg: 'eqx-guesthouse-minji-room', music: 'romance', soft: true },
      { n: "Both laptops were shut. The camera was in its bag with the bag zipped and the bag in the wardrobe, which was further than the cap had ever gone. She turned the lamp off too. She wanted it dark, she said; she wanted nothing in the room that could have been a picture.", sfx: 'bag' },
      N("So it was hands. Minji's, learning her in the black the way she'd thread a strap without looking: the buttons, the hem, the long line of her side, slowly, saying it over under her breath like a slate, *here, and here, and this*; her mouth following, warm, open, at the inside of a wrist, the crook of an elbow, lower. Solar got her fingers into all that long hair and heard her breath catch and go ragged. The narrow bed knocked the wall once. *Shh,* Minji said, laughing, into her skin, *shh, that one I'll remember,* and after that neither of them was keeping any kind of record."),
      { n: "In the morning there were three knocks, evenly spaced, and Jaehyun's voice through the door saying that breakfast was on the table for whoever was in there and he wasn't going to count. On the kitchen table the cards were where she'd left them. Minji picked up the pencil, turned the top one over, and on the blank side drew two stick figures lying down. One had hair. She looked at it, and added hair to the other.", sfx: 'knock-2' },
      MJ('happy', "...That's wrong already. I love it.")
    ] },

    // ── 3/4 · the roof, the night of graduation ──
    { id: 'eqx-rd-minji-no-lens', date: '3/4', slot: 'late', consumes: false, unlock: ROM('minji', '3/4'), title: 'no lens', place: 'Kirijo Guesthouse · Roof', time: 'Late Night',
      cast: { solar: 'Solar', minji: 'Minji' },
      scene: [
      { bg: 'kirijo-guesthouse-roof-night', music: 'night' },
      { n: "Jaehyun had walked her down after supper and was asleep in the lobby with his shoes on, on principle. The guesthouse roof was cold and flat and smelled of the river. Minji was sitting on the low wall of it with her knees up and her uniform still on under her coat, the Kirijo pin still in the lapel, and both hands empty in her lap.", sfx: 'steps-concrete' },
      MJ('neutral', "Come here. I have to tell you about your graduation. I was there."),
      S('happy', "So was I."),
      MJ('neutral', "You were in it. That's different. You didn't see it. Sit."),
      N("She'd left the camera on her desk that morning. Solar had watched her do it, through the open door: pick it up, hold it, put it down, and walk out with her arms swinging wrong, like someone who'd had a cast taken off."),
      MJ('neutral', "Okay. Shot one. Wide. The gym, the curtain, the chairs. Shot two. They say your name and you stand up. Medium. No. Close. I don't— I didn't have a frame. I had all of it at once. It's so much, without a frame, did you know? There's no edge. It just keeps going."),
      MJ('flustered', "{~And then I cried.~} From the first name. Not yours. Some boy in 3-A I've never spoken to. I cried through the entire thing. I took the camera off my face for one day and my eyes were full of water. I've got nothing. I've got you standing up, blurry."),
      MJ('sad', "When they called you I stood up too. I don't know why. Hanni pulled me down by my skirt."),
      { choose: [
        { t: "What did I look like? Blurry.", then: [
          MJ('neutral', "Tall. You're not tall. You looked tall. And like you were about to say something to the whole room and then decided it was theirs."),
          bond('minji')
        ] },
        { t: "(Take her face in both hands. Give her a frame.)", then: [
          N("She put a hand on either side of Minji's face, at the temples, like blinkers. Minji's eyes came into focus on her and stopped moving."),
          MJ('flustered', "...Oh. There you are. That's sharp. Hold that."),
          bond('minji')
        ] }
      ] },
      { music: 'eerie' },
      { n: "Across the water the island was dark, and on the island the school; and in the middle of the school, where the courtyard was and there were no lamps, there was a small steady glow, low down, the red of a safelight somebody had left on in another room. Minji saw her see it. She didn't turn her head.", sfx: 'glitch' },
      MJ('neutral', "I know. Since Tuesday. {!I'm not giving it a frame.!}"),
      { music: 'romance' },
      MJ('neutral', "I'm bringing the camera tomorrow. I'm not going to shoot. I just don't know how to climb without the strap round my wrist."),
      MJ('flustered', "So tonight I'm doing coverage. The old way. Don't laugh."),
      // CG: eqx-rd-no-lens — a guesthouse roof late on a cold clear night, a girl sitting on the low wall in an open black coat and another girl with no camera standing between her knees, foreheads together, breath smoking, one small red glow far across the water.
      { cg: 'eqx-rd-no-lens' },
      N("She got down off the wall and stood between Solar's knees. *Wide,* she said, and stepped back and looked at all of her, head to foot, for a long moment, in the dark, with the river going by. *Medium.* She came in and kissed her forehead. *Close.* Her mouth, slowly, cold from the air and then not cold. *Closer.* The corner of her jaw, the place under her ear; her hands opening Solar's coat and going inside it, round her, up the back of her blouse, warm palms on bare skin."),
      N("*Insert,* Minji said, unsteadily, against her throat, at the top button, and undid it, and the next, and put her mouth there. *Insert. Insert.* She was laughing and nearly crying again and her fingers were not careful. Solar pulled her in by the lapels until there was no shot size for it, nothing a lens could have got far enough back to hold, only the two of them and the coat round both and the cold on whatever the coat didn't cover; and Minji said *cut* once, into her hair, and didn't mean it, and neither of them stopped."),
      { cg: null },
      { n: "They went down the iron stairs before twelve with the coat over both their heads. Nobody walked anybody home. In the morning the camera was where she'd left it, on the desk, with its cap on, and Minji put the strap round her wrist and wound it twice.", sfx: 'steps-concrete' }
    ] },

    /* ── Shinjiro (only when he lived) ── */

    // ── 2/7 · one more number ──
    { id: 'eqx-rd-shinjiro-fourteen', date: '2/7', slot: 'after', consumes: false, unlock: ROM('shinjiro', '2/7', LIVED), title: 'fourteen', place: 'Tatsumi Memorial Hospital · Treatment Room', time: 'After School',
      cast: { solar: 'Solar', shinjiro: 'Shinjiro', therapist: 'Therapist' },
      scene: [
      { bg: 'hospital-treatment-room', music: 'tender' },
      N("He'd been signed off in December. Discharged, for good, with a form to prove it. On the first Monday of February he went back to the hospital anyway, on the bus, with the old appointment card in his left pocket, and didn't mention it to anyone. She found out by getting on the same bus."),
      { n: "The treatment room hadn't changed: the parallel bars, the basket of pink rubber balls, the poster of a hand with all its bones showing. The therapist looked at him over her glasses for some time.", sfx: 'set-down' },
      TH("You don't have a slot, Aragaki-kun. You don't have a file. I closed it myself."),
      SJ('neutral', "Don't want a slot. Want a number. One squeeze. Then I'm gone."),
      N("She sighed, the way you sigh at a favorite. She put the grip meter in his right palm, the bad one, and stood back with no clipboard at all."),
      TH("Whenever you're ready. Squeeze like you mean it."),
      { n: "He squeezed. His whole forearm stood out. The needle went up, and wavered, and stayed.", sfx: 'click' },
      TH("Fourteen. {_Fourteen kilos._} That was eleven the day I signed you off. What have you been doing?"),
      SJ('neutral', "Carrying stuff."),
      TH("What kind of stuff?"),
      N("He looked at Solar, across the room, in the plastic chair. It wasn't a long look."),
      SJ('neutral', "...Pots."),
      { ifCount: { of: KEPT, min: 1 }, then: [
        { n: "He'd brought a flask up with him on the bus, wrapped in a dish towel. He left it at the nurses' station on the way, with a strip of tape across the lid and a list of names on the tape. He didn't go in. He said people in beds didn't need a guy standing over them watching them drink.", sfx: 'set-down' }
      ] },
      { place: 'Tatsumi Memorial Hospital · Ward', time: 'After School', bg: 'hospital-room', music: 'eerie', soft: true },
      N("He didn't go straight down. He went along the corridor of his old ward instead, slowly, on the left side, and stopped in a doorway she knew."),
      { n: "The last bed by the window. Eleven months ago he'd opened his eyes in it. In April it had been the bed beside his that the ward kept made up and couldn't fill. That one had somebody in it now, an old woman asleep with her mouth open and a drip in her arm. It was his that was empty: made up, tight, white, the pillow square; and at the top the blanket had been turned down at one corner, {!the way you turn a bed down for somebody you're expecting!}.", sfx: 'creak' },
      N("A nurse going by with a trolley said they couldn't seem to keep anyone in that one. Patients asked to be moved. They said it was the draft. She said it cheerfully and kept walking."),
      SJ('neutral', "It's not the draft. {....It's moved over one..}"),
      { n: "He went in. He lifted the pillow first, with two fingers, and looked under it, and put it back. Nothing. He didn't seem to like that any better. He stood over the bed with his hands in his coat pockets, looking at the turned-down corner. Then he took the right one out, the fourteen kilos of it, and folded the corner back up, and tucked it under the mattress, hospital tight, taking the time it took.", sfx: 'cloth' },
      SJ('neutral', "Not tonight. Not this year. {_Find somebody else to wait up for._}"),
      { choose: [
        { t: "(Tuck in the other side.)", then: [
          N("She went round and did the other side, the way the nurses did, a fold and a push. The bed lay between them like a parcel nobody was going to open."),
          SJ('neutral', "...Yeah. Two-person job. Always was."),
          bond('shinjiro')
        ] },
        { t: "You walked out of that.", then: [
          SJ('neutral', "Slow. With a paper bag. Aki holding the door like I'd crack."),
          SJ('neutral', "Today I'm taking the stairs. All of 'em. You're gonna watch."),
          bond('shinjiro')
        ] }
      ] },
      // BG: eqx-hospital-rooftop-sheets — the hospital rooftop from deep inside the rows of hanging white bedsheets, frozen half stiff, a low orange winter sun glowing through the cotton, a narrow frosted aisle between two rows.
      { place: 'Tatsumi Memorial Hospital · Roof', time: 'After School', bg: 'hospital-rooftop', music: 'romance', soft: true },
      { n: "He took the stairs. He took them up. Every flight there was, right hand on the rail, and out through the door at the top with the padlock that had never once been shut, onto the roof, where the hospital hung its sheets: line after line of them, white, frozen half stiff, cracking in the wind off the bay like sails.", sfx: 'door-open' },
      SJ('neutral', "April, all I ever looked at up here was the rail. Never saw they hung the wash. ...Like it better with something between me and the edge."),
      N("He walked her in among them. Two rows deep the roof was gone; there was only white on every side, moving, and the low sun coming through the cotton, and him, enormous in his long coat, with his hair in his eyes and his breath smoking."),
      { n: "He kissed her there, where no window in the building could have found them. Slowly at first, the way he did everything he hadn't expected to be alive for; then he made a low sound in his chest and backed her into a cold stiff sheet and through it, the cloth folding round her shoulders, his good hand at the back of her head and the right one closed in the front of her coat. Closed. All the way. She felt the pull of it through four layers. She got her own hands inside his coat, under his sweater, onto the hot skin over his ribs, and he hissed at her cold fingers and didn't move away from them, and bent, and put his mouth under her jaw until her knees went and the fist in her coat was the thing holding her up.", sfx: 'cloth' },
      SJ('neutral', "...Fourteen kilos. You're more than fourteen kilos. So that's wrong. I'm telling her next month. Her machine's busted."),
      { n: "They went down by the stairs, every flight, and out through the front doors, past the row of wheelchairs folded by the entrance. He didn't look at them. He held the door for her. Nobody had to hold it for him.", sfx: 'door-close' }
    ] },

    // ── 2/27 · Sunday, the market ──
    { id: 'eqx-rd-shinjiro-ten-to-six', date: '2/27', slot: 'early', consumes: false, unlock: ROM('shinjiro', '2/27', LIVED), title: 'ten to six', place: 'Port Island · Fish Market', time: 'Early Morning',
      cast: { solar: 'Solar', shinjiro: 'Shinjiro' },
      scene: [
      // BG: eqx-port-island-fish-market-dawn — the covered Port Island fish market at dawn in late winter, bare bulbs still lit, steam and crushed ice and silver fish, wet concrete, and at the far end of the row one table under a white cloth with only a bamboo steamer on it.
      { bg: 'port-island-fish-market', music: 'city' },
      { n: "Somebody banged on her door at ten to six. Twice, flat-handed. A cook's knock.", sfx: 'knock-2' },
      SJ('neutral', "Up. Market. I need hands."),
      { n: "It was Sunday, and on Sundays the whole guesthouse came up the hill for supper, and it was his turn at the stove, which by now meant it was always his turn. They took the first monorail across with the sky still gray, and came down into the fish market on the island side as the ice was going out: steam, hoses, hand trucks, wet concrete, men shouting numbers.", sfx: 'run-concrete' },
      N("The row knew him. He'd been coming since June, every Sunday, and it had opinions about that. A woman in rubber boots called him *Aragaki-kun* and slapped his hand away from a tray of mackerel before he'd touched it."),
      N("*Don't poke. You always poke. Take the ones at the back, I kept them for you.* Then she looked at Solar, and at the bag Solar was carrying, and back at him, with the patience of someone who has been right for a long time."),
      N("*This the missus? About time. He's been asking me what a girl would eat since the summer and thinks I can't add.*"),
      SJ('flustered', "...She's carrying the daikon."),
      { n: "He didn't say no. He stood there with his ears going red and a mackerel in each hand and did not say no.", sfx: 'bag' },
      { choose: [
        { t: "I'm the missus.", then: [
          SJ('flustered', "Don't— they'll charge me double. They'll think I've got money."),
          N("The woman put a third fish in the bag without weighing it. She said that one was on the house, and which house was it, and when was she coming to supper."),
          bond('shinjiro')
        ] },
        { t: "(Take the heavier bag off him. Say nothing either.)", then: [
          N("She took it out of his right hand, where it was dragging, and gave him the light one. He let her. In June he'd have gone through the floor first."),
          bond('shinjiro')
        ] }
      ] },
      { ifFlag: 'dead.junpei', then: [
        N("At the rice merchant's he counted heads on his fingers and got a number, and stood there. Then he bought for the old number. Nobody at the long table was going to make him say why.")
      ] },
      { music: 'eerie' },
      { n: "The last stall in the row had a white cloth on it. No scales, no ice, no fish. A bamboo steamer with its lid off, breathing, and in it rice cakes, round and floured, and a card propped against the steamer in a careful hand: *please take one*. There was nobody behind it. The crowd went round it without looking, the way water goes round a post.", sfx: 'glitch' },
      N("She smelled them from three stalls away. Sweet. Nothing in the house had smelled like that since December."),
      N("His right hand closed on her sleeve. He put himself on that side of her and kept walking, not faster."),
      SJ('neutral', "{.Eyes front. We don't shop there..}"),
      SJ('neutral', "It's been here every Sunday since New Year. Moves down a stall a week. {!Toward the gate.!} Nobody's taken one yet. I watch."),
      S('serious', "That's why you come at six."),
      SJ('neutral', "I come for the mackerel. ...And that."),
      // BG: eqx-monorail-car-morning — the empty monorail car early on a clear cold morning, low gold sun through the windows in long bars across the red seats, the bay shining flat and gold outside.
      { place: 'Moonlight Bridge · Monorail', time: 'Early Morning', bg: 'train-car-inside', music: 'romance', soft: true },
      { n: "The car back was empty. They sat at the end of it with the bags between their feet, and the bay going by gold and flat underneath, and her hands, which had gone numb on the bag handles, pushed into the pockets of his coat without asking.", sfx: 'bag' },
      N("He turned to kiss her and remembered his hands. They were all scales and brine. He held them up and away from her, in the air, like a man being robbed, and kissed her like that, carefully, leaning, nothing touching her but his mouth."),
      { n: "She took him by both wrists and put his hands on her waist anyway, under her coat, fish and all. He breathed in hard through his nose. Then he gave up being careful: pulled her across the seat and half into his lap, his mouth open on hers and then on her neck, his cold wet palms sliding up under her sweater until she gasped, and he laughed, low, the short rare laugh, and did it again on purpose. The monorail leaned into the long curve over the water. For the length of the bridge there was nobody in the world but the two of them and four mackerel.", sfx: 'rattle' },
      SJ('neutral', "...You're gonna stink. I'm not sorry."),
      SJ('neutral', "Next Sunday. Ten to six. I'm not asking where we'll be standing. I'm telling you what time.")
    ] },

    // ── 3/2 · the night before the supper ──
    { id: 'eqx-rd-shinjiro-wake-me', date: '3/2', slot: 'evening', consumes: false, unlock: ROM('shinjiro', '3/2', LIVED), title: 'wake me', place: 'Iwatodai Dorm · Kitchen', time: 'Evening',
      cast: { solar: 'Solar', shinjiro: 'Shinjiro' },
      scene: [
      { bg: 'iwatodaidorm-kitchen-night', music: 'dorm' },
      { n: "Everything for Thursday was done that could be done on a Wednesday. The onions were sweated down and under a cloth. The stock had been going since four. There was a list taped to the cupboard door in his square capitals, with times down the left-hand side, and for once he wasn't standing at the stove. He was in the chair by the door with his arms folded and his chin on his chest.", sfx: 'pot' },
      N("She took one step onto the tile and his head came up as if she'd fired something."),
      SJ('neutral', "I wasn't."),
      S('neutral', "I didn't say anything."),
      SJ('neutral', "I was resting my eyes. There's a difference. Ask anybody."),
      N("There were shadows under them the color of the stockpot. She counted back. He'd been up when she went to bed on Sunday, and on Monday, and last night there'd been a line of light under the kitchen door at three."),
      S('serious', "When did you last sleep?"),
      SJ('neutral', "...I'll sleep Sunday."),
      N("He said it to the stove. Then, because it was her, and because he was too tired to carry it any further by himself, he said the rest."),
      SJ('sad', "I slept through the last one. You know that. Whole winter. Went under in October, came up at the end of February, and a week later it was all over and I'd watched it from a bed. Couldn't hold a spoon. Aki came in with new gloves and told me how it went."),
      SJ('sad', "So I'm not shutting my eyes this week. I shut 'em and it's summer, and the house is quiet, and {~somebody's telling me how it went~}."),
      { choose: [
        { t: "I'll wake you. Every morning there is.", then: [
          SJ('neutral', "...Every morning there is. That's a hell of a way to put it."),
          SJ('neutral', "Yeah. Okay. That one I'll take."),
          bond('shinjiro')
        ] },
        { t: "(Turn the stock down to nothing. Hold out your hand.)", then: [
          N("She turned the ring down until the flame was a blue thread. He watched her do it, the one thing in that kitchen nobody else was allowed to touch, and didn't say a word. Then she held her hand out, and his right one came up off his knee and closed on it."),
          bond('shinjiro')
        ] }
      ] },
      SJ('neutral', "Wake me. Whatever it is. Good or bad. I don't care if it's three in the morning and all it's doing is snowing. I'm asking. {_Don't let me sleep through it._}"),
      { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Evening', bg: 'eqx-shinjiro-room', music: 'romance', soft: true },
      { n: "She took him up the stairs at nine like something she'd won. He let her take the coat off him. He sat down on the edge of the narrow bed and she stood between his knees and pushed the hair out of his eyes with both hands, and he looked up at her from under them, gray with tiredness, not looking away.", sfx: 'steps-wood' },
      N("He wasn't too tired for this. He made that clear. He pulled her down by the waist and kissed her like an argument he'd decided to lose: open-mouthed, slow, his good hand under her sweater in the hollow of her back and the other one working, clumsy and stubborn, at the buttons of his own shirt until she did them for him. She put her mouth on the three lines across his chest, one after another, and felt the breath go out of him, and his head tip back. He said her name to the ceiling. He rolled her under him on the blanket with his weight on his elbows and his mouth at her throat, her collarbone, lower, taking his time, the way he took it over anything that mattered."),
      { n: "And then he stopped. Not all at once. Like a pot coming off the boil. His forehead came down on her shoulder and his breathing went long. His right hand was closed in the front of her sweater, all the way, a real fist.", sfx: 'soft' },
      // CG: eqx-rd-wake-me — a small dorm bedroom lit by a desk lamp, a tall long-haired young man fallen asleep half across a girl on the low bed, his right hand a closed fist in her sweater, the girl wide awake with her hand in his hair.
      { cg: 'eqx-rd-wake-me' },
      S('happy', "Shinjiro."),
      SJ('neutral', "{....'m awake..}"),
      N("He wasn't. She lay under the whole warm weight of him and listened to it happen. She'd watched him sleep before: a winter of it, from a plastic chair, with a machine counting for him. This was different. This one he'd asked for."),
      { cg: null },
      { n: "She got out from under him an inch at a time. She couldn't get the fist open without waking him. So she left him the sweater, and went back along the hall in her blouse, at half past ten, with her shoes in her hand.", sfx: 'door-close' },
      N("She set her alarm for half past five. She meant to bang on the door. She didn't have to: when it went off there was a line of light under her own, and the smell of rice coming up the stairs, and a sweater folded square on the floor outside with a note on it in capitals. *SLEPT. WHAT DID I MISS.*"),
      { n: "She wrote *nothing* under it, and took it down to the kitchen herself.", sfx: 'page' }
    ] }
  );
})();
