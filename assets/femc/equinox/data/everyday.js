/* Persona 3: Equinox · the ordinary year (sweep 2, Nov 28 2026; life sim and realism). Everyday-life routines
   (window.FEMC_GAME_DAILY_LIFE, core.js "Everyday life": dailyFits / dailyLife; ui.js playDailyLife) for the calendar's own
   days, so the weeks between the story feel like a school year: the uniform change, the rainy season, the cicadas, the
   nights before each exam week, Golden Week's empty town, the August heat, the last days of the summer homework, the
   second term, a typhoon, the first cold morning, a cold you catch, the konbini at night, the dorm's chore wheel, the first
   snow, the year-end cleaning, the winter break mornings, the plum blossom in the last weeks. Equinox had only walks.js's
   14 routines before this, so most plain days had nothing.
   Rules kept: one routine at most every other day (core.js), never on a day a story event has played (so never on a
   full-moon operation), each once a playthrough, `until` closes each window. Slots: early (replaces the commute or the
   day-off morning), lunch, after / evening (before the menu, the slot isn't spent), late (closes the night in place of the
   bedtime line). schoolOnly / offOnly follow calendar.js (Sundays, holidays, breaks off).
   Who's in them: Solar, the house as a crowd, nameless classmates and teachers, and Haechan (never lost, always at the
   dorm; Kat: steadily present). Nobody else is named, so arrivals, hospital stays and dead.<id> need no gates. Mrs. Oka is
   not named. After 12/21 nobody goes far from the dorm (Mitsuru's rule, living.js header).
   Uniforms: summer 6/1-9/30 (core.js SEASON_FACES; calendar.js 'Uniform Change'), winter from 10/1.
   Rewards: a ♪ for Haechan on the choices that are time with him ({ bond: { haechan: 1 } }), nothing else; sets and reads
   no flags. Ids `eqx-life-*`. Loads anywhere before core.js (it pushes onto FEMC_GAME_DAILY_LIFE like walks.js).
   [INVENTED — confirm]: the dorm's umbrella stand and its one spare; the chore wheel on the fridge (a paper plate and a
   split pin); the kerosene heater in the front hall; the konbini clerk who stamps her point card twice; the dorm's
   window tape in the typhoon; the shoebox of last year's things on the top shelf.
   // BG: eqx-iwatodai-konbini-night — the station konbini at night, empty, the oden steam on the glass (stand-in: port-island-konbini-night) */
(function () {
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const add = (id, o) => DL.push({ id, label: 'Everyday life', music: 'day', ...o });
  const N = n => ({ n });
  const H = (f, t) => ({ s: 'haechan', f, t });

  /* ── Spring ── */

  add('eqx-life-golden-week', { slot: 'early', after: '5/2', until: '5/5', offOnly: true, time: 'Morning',
    place: 'Iwatodai · Shopping Street', bg: 'shopping-street', scene: [
    N("Golden Week emptied the town the way a tide empties a harbor. Half of Iwatodai had gone to its grandparents' in the country, and the other half was asleep, and the shopping street at nine in the morning had its shutters down and its pigeons out and nobody on it but her."), // Dec 13 2026 (Kat's answers) (American spelling)
    N("She walked the length of it anyway. The bakery was open, one woman behind the counter reading a magazine, and the bread was still warm, and Solar bought too much of it and carried the bag back against her chest like something rescued."),
    N("Somewhere a radio was playing the holiday traffic report, forty kilometers of cars going out of the city, and she stood at the corner and listened to it, all those people going home, and then she went home too, which was the dorm, which was the word for it now.") // Dec 13 2026 (Kat's answers) (American spelling)
  ] });

  /* ── The summer uniform (6/1) ── */

  add('eqx-life-koromogae-summer', { slot: 'early', after: '6/1', until: '6/5', schoolOnly: true, time: 'Early Morning',
    place: "Iwatodai Dorm · Solar's Room", bg: 'eqx-solar-dormroom-day', music: 'school', scene: [
    { n: "June, and the uniform change. The summer blouse had been hanging on the back of her door in its dry-cleaning plastic since Sunday, short sleeves, the ribbon, no blazer, and when she put it on the whole of her felt about three kilos lighter and a little underdressed, like she'd left the house without her keys.", sfx: 'cloth' }, // Dec 13 2026 (review) (plays 6/1-6/5)
    N("She moved the small gold Kirijo pin from the blazer lapel to the blouse collar. It took three tries. The clasp was stiff. In the mirror the girl in white short sleeves looked younger than she felt, which was most days, and also like someone who had a summer coming, which she hadn't decided about yet."),
    N("Downstairs the whole house was in white, everyone looking at everyone else's arms like they'd never seen arms, and somebody had already got soy sauce down the front of theirs."),
    H('happy', "Look at you. {~Elbows.~} I forgot you had elbows."),
    { choose: [
      { t: "You forgot you had elbows. Roll your sleeves down, you look like a waiter.", then: [
        H('neutral', "I look like a waiter who could have anyone in this room. Pass the rice."),
        { bond: { haechan: 1 } }
      ] },
      { t: "(Fix his collar, which is half under itself.)", then: [
        N("He held still for it. He held very still, and looked at the ceiling, and when she was done he said thanks to the ceiling, too."),
        { bond: { haechan: 1 } }
      ] }
    ] }
  ] });

  /* ── The rainy season ── */

  add('eqx-life-umbrellas', { slot: 'early', after: '6/14', until: '7/10', schoolOnly: true, weather: ['rain'], time: 'Early Morning',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway', music: 'badfeeling', scene: [
    N("By the middle of June the rain had stopped being weather and become the place they lived. Shoes didn't dry overnight. The front hall smelled of wet nylon and newspaper stuffed into toes, and the umbrella stand by the door was so full it leaned."),
    { n: "Solar pulled hers out and counted the rest without meaning to, the way she counted everything this year. She counted them again. {_One more umbrella than there were people in the house._}", sfx: 'rattle' },
    N("A black one, plain, folded neatly in its sleeve, the strap done up. {!Dry.!} In a stand where every other umbrella dripped."),
    { choose: [
      { t: "(Leave it where it is.)", then: [
        N("Somebody's spare. It was always somebody's spare. She went out into the rain with her own and didn't look back at the door, and at the corner she found she was walking faster than she needed to.")
      ] },
      { t: "(Take it out and open it.)", then: [
        { n: "It opened with a soft whump, black and whole and perfectly ordinary, and smelled faintly of camphor, of a cupboard in a house where an old woman lived. She closed it and put it back and did the strap up exactly as it had been, and when she came home that evening the stand held the right number, and none of them was dry.", sfx: 'soft' }
      ] }
    ] }
  ] });

  add('eqx-life-cicadas', { slot: 'early', after: '7/1', until: '7/16', schoolOnly: true, weather: ['clear', 'cloudy'], time: 'Early Morning',
    place: 'Iwatodai · Dorm Street', bg: 'eqx-iwatodai-dorm-street-dusk', music: 'school', scene: [
    { n: "The first cicada started up on the walk to the station, one, in the cherry tree outside the dorm, a long dry rattle like a pan of oil just before it smokes, and by the corner there were three, and by the station she couldn't hear anything else.", sfx: 'scratch' },
    N("Summer, then. It had come in all at once overnight while the rain wasn't looking, and the air was thick and white and already warm at seven-thirty, and her blouse was stuck to the small of her back before the monorail doors opened."),
    N("Somewhere in another life it was a different season entirely. She knew exactly which. She didn't let herself work it out.")
  ] });

  /* ── The nights before each exam week ── */

  const cram = (id, after, until, lines) => add(id, { slot: 'late', after, until, time: 'Late Night',
    place: "Iwatodai Dorm · Solar's Room", bg: 'solar-desk-night', music: 'night', scene: lines });
  cram('eqx-life-cram-1', '5/15', '5/19', [
    N("Midterms. The desk lamp, the textbook propped open on the pillow, a highlighter she'd chewed the end of, and the whole dorm so quiet with studying that she could hear somebody two doors down turning pages at exactly her speed."),
    { n: "At eleven fifty-nine she stopped, the way everyone stopped, and put the pen down and looked at the clock. {!It went red.!} The lamp went out. Her textbook lay in the red on the pillow with every word on the page still there and none of them meaning anything.", sfx: 'glitch' },
    N("When the light came back she had lost her place. She found it again. She read the paragraph about the Meiji Restoration three times, and on the third it went in, and she went to bed with it.")
  ]);
  cram('eqx-life-cram-2', '7/10', '7/14', [
    N("Finals. It was too hot to study and too hot to sleep, so she studied, with the window open on the cicadas that had started going at night now too, and a wet flannel round the back of her neck, and a cold barley tea sweating a ring onto her notes."),
    N("Down the hall someone was reciting English vocabulary in a whisper. {.*Abandon. Abundant. Accompany.*.} She lay her head on the open book for one second and woke up at twenty to twelve with *accompany* printed backward on her cheek."),
    { n: "Twenty minutes. She did the last page of formulas with the clock in the corner of her eye, and at midnight she was in bed with the light off, the way you were supposed to be.", sfx: 'switch' }
  ]);
  cram('eqx-life-cram-3', '10/16', '10/20', [
    N("Second-term midterms. Blazer over the back of the chair, a cardigan on instead, the window shut for the first time since June and the room gone close and warm and smelling of pencil shavings."),
    { n: "She made flashcards until her hand cramped, then made more, then put them in a rubber band and tested herself walking round the room in her socks. History she knew. Chemistry she knew in a language she wasn't sitting the test in. She translated it, card by card, until the two lined up.", sfx: 'scratch' },
    N("At eleven fifty-eight she put the cards on the desk in a neat stack and squared them, and at midnight in the red they lay there exactly where she'd put them, which she checked, and which mattered more than it should have.")
  ]);
  cram('eqx-life-cram-4', '12/11', '12/15', [
    N("Finals, the last ones before the entrance tests. A blanket round her shoulders and her feet on the radiator and her breath not quite fogging in the room, and three past papers fanned out on the bed in order of how much she hated them."),
    N("Her phone buzzed on the desk. A photo in the dorm chat: a highlighter that had run dry, captioned *rest in peace, you did your best.* Then another. Then a whole row of dead highlighters lined up like a funeral, from everyone, one after another, and she laughed out loud alone in her room and sent hers."),
    { n: "She studied until eleven fifty. Then she put the papers away, and turned off the lamp, and sat in the dark with the blanket round her and waited for the red to come and go, the way you'd wait out a train going by.", sfx: 'switch' }
  ]);

  /* ── Summer break ── */

  add('eqx-life-august', { slot: 'after', after: '7/26', until: '8/22', offOnly: true, time: 'Afternoon',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom-night-summer', music: 'tender', scene: [
    N("By two in the afternoon in August the dorm gave up. The air conditioning in the lounge made a noise like an argument and produced a breath of cool air about the width of a doormat, and the whole house lay down in it, on the floor, in a row, like fish on a slab, nobody talking."),
    { n: "Solar lay on the end with her cheek on the cool part of the floorboards. Somebody had put a bowl of ice on the coffee table and it was melting audibly. A wind chime on the window frame moved, once, with nothing to move it, and every head turned, and then it was just the chime.", sfx: 'drip' }, // Dec 13 2026 (review) (head count: more than nine live at the dorm)
    N("Haechan was beside her with a cold can of something on his forehead, eyes shut."),
    H('neutral', "I'm not asleep. {.I'm conserving..}"),
    { choose: [
      { t: "(Take the can and hold it to your own forehead.)", then: [
        H('happy', "Thief. Okay. Okay, share. Two seconds each."),
        { n: "They counted two seconds each, out loud, for much longer than two seconds each was funny.", sfx: 'can' },
        { bond: { haechan: 1 } }
      ] },
      { t: "Conserve quieter.", then: [
        H('neutral', "...That was the quietest anyone's ever conserved. You're just sensitive."),
        N("He shifted over so his shoulder was a centimeter from hers on the floor, not touching, and didn't move again all afternoon."), // Dec 13 2026 (Kat's answers) (American spelling)
        { bond: { haechan: 1 } }
      ] }
    ] }
  ] });

  add('eqx-life-homework', { slot: 'evening', after: '8/28', until: '8/31', offOnly: true, time: 'Evening',
    place: 'Iwatodai Dorm · Dining Room', bg: 'iwatodaidorm-diningroom-night', music: 'day', scene: [
    N("The summer homework. Gekkoukan sent its third-years off in July with a workbook of practice problems, a reading log and an essay on *a person who changed my thinking*, and for six weeks the workbooks had sat in their rooms the way workbooks do, and in the last days of August they all came down to the dining table at once."), // Dec 13 2026 (review) (plays 8/28-8/31, Sat to Tue)
    { n: "Everybody at one table, a single working eraser being passed round like contraband, and somebody keeping a list on the back of a takeout menu of who had copied whose math. Solar sat at the corner with her essay and wrote the title and stopped.", sfx: 'page' }, // Dec 13 2026 (review) (head count varies) · Dec 13 2026 (Kat's answers) (American spelling)
    N("*A person who changed my thinking.* She had too many and none of them existed here, or all of them were sitting round this table, depending on how you counted. She wrote about her grandmother, in the end, who was a grandmother in every life, and it came out true, and she got to the bottom of the page and found her eyes stinging and blamed the eraser dust."),
    { choose: [
      { t: "(Pass the eraser on.)", then: [
        { n: "It went round the table and came back to her an hour later, a different shape, with a name written on it in pen that wasn't anybody's who lived here. She rubbed it off with her thumb. It wouldn't come off. She put it in her pencil case and didn't mention it.", sfx: 'scratch' }
      ] },
      { t: "(Keep the eraser. You'll need it.)", then: [
        N("Mutiny at the table. She kept it anyway, and by midnight she'd finished, and she put it in the middle of the table for whoever was still going, which was everybody.")
      ] }
    ] }
  ] });

  add('eqx-life-second-term', { slot: 'early', after: '9/1', until: '9/4', schoolOnly: true, time: 'Early Morning',
    place: 'Gekkoukan High · Front Gate', bg: 'gekkoukanhigh-summer', music: 'school', scene: [
    N("The second term started in the heat, which felt like a trick. Still the summer uniform, still the cicadas, still the sun coming off the white pavement of Port Island hard enough to make her squint, and every student going in through the gate with a tan line where their watch had been."),
    { n: "Everyone had a summer to describe. The beach, the grandparents, the cram school, the part-time job. Somebody in 3-F had been to Okinawa and brought back a box of sweets with a sea turtle on the lid. When they asked Solar what she'd done, she said *stayed in town*, and it was true, and it was the least true thing she'd said in weeks.", sfx: 'bag' }
  ] });

  /* ── Typhoon season ── */

  add('eqx-life-typhoon', { slot: 'evening', after: '8/24', until: '10/10', weather: ['storm'], time: 'Evening',
    place: 'Iwatodai Dorm · Lounge', bg: 'iwatodaidorm-livingroom-night-rain', music: 'badfeeling', scene: [
    { n: "The typhoon came up the coast in the afternoon, and by six the trees outside the dorm were bending flat and the rain was coming sideways, horizontal, rattling the windows in their frames like somebody trying every handle in the house.", sfx: 'rattle' },
    N("Somebody had taped big crosses of packing tape over the lounge windows. Somebody else had filled the bath, in case the water went off, and lined up candles on the kitchen counter, in case the power did. The television showed a weather map with a white spiral over the whole of the bay."),
    { n: "At seven-forty the power went. Every light in the house, the television, the fridge's hum, all at once, and in the dark the storm was suddenly very loud, and nobody said anything, because everyone was looking at the clock on the wall, and {_it wasn't midnight, it was only the storm_}.", sfx: 'switch' },
    N("Someone struck a match. Then everyone was talking at once, laughing too hard, and the candles came out, and the lounge was gold and small and full of shadows that were all exactly the right shapes."),
    { choose: [
      { t: "(Sit by Haechan on the floor and share the candle.)", then: [
        H('neutral', "If the roof comes off I'm holding onto you. Just so you know. {.Not for you. For me..}"),
        { bond: { haechan: 1 } }
      ] },
      { t: "(Go round and count everyone by candlelight.)", then: [
        { n: "All present. She counted twice. When she got back to her spot on the floor somebody had saved it for her with a cushion, and the power came back at nine with a thunk, and the whole house groaned at the light.", sfx: 'thud' }
      ] }
    ] }
  ] });

  /* ── Autumn and winter ── */

  add('eqx-life-heater', { slot: 'early', after: '11/8', until: '11/30', schoolOnly: true, time: 'Early Morning',
    place: 'Iwatodai Dorm · Front Hall', bg: 'iwatodaidorm-hallway', music: 'tender', scene: [
    { n: "The first truly cold morning came in November, out of nowhere, a white sky and a wind off the bay with an edge on it, and somebody dragged the old kerosene heater out of the cupboard under the stairs and lit it in the front hall.", sfx: 'metal' },
    N("It smelled the way they all smell the first time each year, scorched dust and paraffin and something like a school gym, and the whole dorm came down the stairs one by one in their blazers and stood round it with their hands out before they put their shoes on, not talking, the way people stand round a fire anywhere."),
    N("Solar stood there until her fingers came back. The little window in the heater's front showed the flame, blue at the bottom and orange at the top, and for one second the orange went red, {!a deep, wrong red!}, and then it was orange. She put her shoes on. She didn't mention it. Neither, she noticed, did anyone else.")
  ] });

  add('eqx-life-cold', { slot: 'early', after: '11/15', until: '2/20', schoolOnly: true, weather: ['rain', 'snow'], time: 'Early Morning',
    place: "Iwatodai Dorm · Solar's Room", bg: 'eqx-solar-dormroom-day', music: 'tender', scene: [
    N("She woke with a cold. Not a dramatic one. A sore throat like she'd swallowed a pin, a head full of wet wool, and the specific misery of a nose that couldn't decide what it wanted. Outside the window the day was gray and wet and exactly the color she felt."), // Dec 13 2026 (Kat's answers) (American spelling)
    N("She went to school anyway, because this year she didn't like being anywhere alone, with a mask on and a packet of tissues and a scarf wound round twice. On the monorail she fell asleep standing up against the pole and woke with someone's hand holding her elbow, steadying her, a first-year girl she didn't know, who let go and looked away and didn't make it weird."),
    { n: "At her desk in 3-F there was a bottle of hot honey-lemon from the vending machine, still warm, and a box of the good tissues, the soft ones with the lotion in them.", sfx: 'can' },
    H('neutral', "Don't look at me. I don't know who did that. Drink it before it goes cold."),
    { choose: [
      { t: "Thank you, Hyuck.", then: [
        H('happy', "I said I don't know who did that. ...You're welcome. {~Don't breathe on me.~}"),
        { bond: { haechan: 1 } }
      ] },
      { t: "(Drink it and say nothing, and put a tissue on his desk in return.)", then: [
        { n: "He looked at the tissue. He folded it into a very small square and put it in his blazer pocket, and when the teacher came in he was looking out of the window with the corner of his mouth doing something.", sfx: 'cloth' },
        { bond: { haechan: 1 } }
      ] }
    ] }
  ] });

  /* ── The konbini at night (two seasons) ── */

  add('eqx-life-konbini-summer', { slot: 'late', after: '6/20', until: '9/30', time: 'Late Night',
    place: 'Iwatodai Station · Konbini', bg: 'port-island-konbini-night', music: 'night', scene: [
    { n: "Eleven-thirty, too hot to sleep, and the konbini by the station was the only lit thing on the street, a white box humming in the dark with its doors sighing open for nobody.", sfx: 'beep' },
    N("She bought a melon ice and a bottle of cold tea and stood in front of the magazine rack reading the first page of a manga she'd never finish, the way everyone does, while the clerk, a tired boy with a lanyard, stamped her point card twice instead of once and didn't seem to notice."),
    { n: "On the walk back the ice melted down her wrist. She was on the dorm step at eleven fifty-two. She checked. She always checked now, and she was always back, and tonight the street behind her was only a street, and she ate the last of the ice on the step with the town ticking down around her.", sfx: 'steps-concrete' }
  ] });
  add('eqx-life-konbini-winter', { slot: 'late', after: '11/1', until: '2/28', time: 'Late Night',
    place: 'Iwatodai Station · Konbini', bg: 'port-island-konbini-night', music: 'night', scene: [
    N("The konbini in winter had the oden out, a steel tray of broth by the till with the radish and the eggs and the fish cakes going round and round in it, and the steam fogged the inside of the glass doors so the shop looked like a lit lantern from the street."),
    { n: "Two nikuman, a can of hot corn soup from the machine outside that you had to shake before you opened, and the clerk saying *thank you very much* in exactly the voice he'd said it to the last forty people. The warmth of the bag through her gloves the whole way back.", sfx: 'can' },
    N("She ate one on the walk. She brought the other back without deciding to, and left it on the kitchen counter for whoever was on the midnight rota, and at breakfast the paper was folded into a small neat square beside the kettle, which was a thank-you, in this house."),
    { ifAfter: '12/22', then: [
      { n: "She hadn't gone alone. Nobody went anywhere alone after the red moon, not even to the corner, and whoever had come with her had stood in the doorway the whole time with their back to the shop, watching the street.", sfx: 'steps-concrete' }
    ] }
  ] });

  /* ── The chore wheel ── */

  add('eqx-life-chores', { slot: 'after', after: '4/18', until: '7/18', offOnly: true, days: [0], time: 'Daytime',
    place: 'Iwatodai Dorm · Kitchen', bg: 'iwatodaidorm-kitchen', music: 'day', scene: [
    { n: "Sunday was chores. There was a wheel on the fridge, a paper plate with a split pin through the middle and two rings of names, and every Sunday morning somebody turned it one notch and the house found out who was doing the bathrooms.", sfx: 'scratch' },
    N("The wheel had been made for six people. It had been redrawn for twelve, then fifteen, the names crammed in smaller and smaller round the rim in four different pens, some in Korean, one in English, so that the bathroom slice now held three people who argued about it as a unit."),
    { n: "Solar got the drain. She always got the drain. She did it in rubber gloves with her sleeves rolled and her hair tied up, and pulled out a clot of hair the length of her arm, and held it up, and the whole kitchen screamed.", sfx: 'drip' },
    { choose: [
      { t: "Whose is this. I'm not angry. I need to know.", then: [
        N("Nobody would own it. It was dark and long and it could have been anyone's in a house with this many girls in it. She threw it away. On Monday the wheel had a new slice drawn in, very small, in red pen: *DRAIN — SOL (forever)*.")
      ] },
      { t: "(Hold it out at Haechan.)", then: [
        H('serious', "Get that away from me. {~Get that AWAY from me.~} I'll do your drain for a month. I'll do it for a year."),
        N("He did it for three weeks, in two pairs of gloves, with his face turned away, and complained every single time."),
        { bond: { haechan: 1 } }
      ] }
    ] }
  ] });

  /* ── The first snow ── */

  add('eqx-life-first-snow', { slot: 'early', after: '12/1', until: '1/31', weather: ['snow'], time: 'Early Morning',
    place: 'Iwatodai Dorm · Front', bg: 'iwatodaidorm-front-winter', music: 'tender', scene: [
    N("It snowed. She knew before she opened the curtain, from the light, that flat white light that comes up off the ground instead of down from the sky, and the quiet, the whole town muffled like a room with the door shut."),
    { n: "She went down in her socks and opened the front door and stood in it. The dorm street was white end to end and nobody had walked it yet. Snow on the railings, on the bins, on the one bicycle somebody had left out, every edge rounded off.", sfx: 'door-open' },
    N("Somewhere else it snowed properly, a meter at a time, and there was a porch and a coat put round her shoulders and a voice telling her to come inside. She stood in this doorway with the cold coming in round her ankles and let herself remember it all the way through, once."), // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Then she looked down. In the clean snow at the bottom of the step there was a single line of footprints, {!small, bare, a child's!}, coming up to the door from nowhere and stopping there. Not going away again. She shut the door. When she opened it ten minutes later, dressed, the snow was trodden flat by the paper boy and there was nothing to see at all.", sfx: 'door-close' }
  ] });

  add('eqx-life-osoji', { slot: 'after', after: '12/26', until: '12/30', offOnly: true, time: 'Daytime',
    place: 'Iwatodai Dorm · Hallway', bg: 'iwatodaidorm-hallway', music: 'tender', scene: [
    N("The year-end cleaning. Everyone in Japan did it in the last days of December, the big one, windows and gutters and the backs of cupboards, so the new year could come into a clean house, and the dorm did it too because nobody wanted to be the house that didn't."),
    { n: "Solar got the top shelf of the hall cupboard. A stepladder, a damp cloth, and behind the spare light bulbs a shoebox with *LAST YEAR* written on the lid in marker, in handwriting she knew was hers and didn't remember doing.", sfx: 'creak' },
    N("Inside: a ticket stub, a hair tie, a polaroid gone pale, a folded note she didn't open. Things from the last time she'd lived in this house, when it had been her and a handful of people and a dog and nobody else at all."),
    { choose: [
      { t: "(Put the box back where it was.)", then: [
        N("She wiped the shelf round it carefully, {_the way you'd clean round a sleeping cat_}, and climbed down, and didn't tell anyone it was there. It was hers. It could stay a year more.")
      ] },
      { t: "(Take the box to your room.)", then: [
        { n: "She put it under her bed. At night she could feel it there, the way you can feel a phone in a room before it rings, and it wasn't a bad feeling. It was just a weight, and she was used to those.", sfx: 'bag' }
      ] }
    ] }
  ] });

  add('eqx-life-winter-mornings', { slot: 'early', after: '12/25', until: '1/6', offOnly: true, time: 'Morning',
    place: 'Iwatodai Dorm · Dining Room', bg: 'iwatodaidorm-diningroom', music: 'tender', scene: [
    N("The winter break mornings were slow and close and all the same, and after the red moon none of them minded. Nobody went further than the konbini, and nobody went to the konbini alone, so the house woke late and stayed in, the windows fogged, the heater going, someone always in the kitchen."),
    { n: "Breakfast went on for two hours because people kept arriving at it. Rice, miso, whatever was left, toast for the ones who'd given up on rice, and the good mandarins in a bowl in the middle that everyone peeled while they talked, so that by ten the whole room smelled of orange peel and the table was covered in little spirals of it.", sfx: 'plate' },
    N("Solar peeled one and ate it a segment at a time and listened to the house, all the voices in it, and didn't count them. She'd counted at seven. She'd count again at midnight. In between, for a couple of hours, she let them just be people talking.")
  ] });

  /* ── The last weeks ── */

  add('eqx-life-plum', { slot: 'early', after: '2/21', until: '3/3', schoolOnly: true, time: 'Early Morning',
    place: 'Gekkoukan High · Front Gate', bg: 'gekkoukanhigh-winter', music: 'tender', scene: [
    N("The plum tree by the school gate came out in the last week of February, before anything else had, white flowers on black bare branches, a few at first and then all of it at once, and the cold air round it smelled faintly sweet, like something baking two streets away."),
    N("The third-years walked in under it every morning now without looking up, the way you stop seeing a thing you've passed a hundred times. Solar looked up. She looked up every day that week, on purpose, in her blazer and her scarf with her breath going white, because there weren't many mornings left to walk in under it, and she wanted to be able to say later, in whichever life, that she had.")
  ] });
})();
