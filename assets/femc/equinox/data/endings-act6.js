/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI · the two new endings (Mon 4/11/2011, late: the calendar's new last night).
   Written Dec 17 2026 from DO-NOT-OPEN-equinox-act6-bible.md §18. Loads after endings.js and story-act6-c.js, and is
   built from what endings.js exports as window.FEMC_EQX_ENDINGS ({ card, roll, equinox }): the ENDING card, the year's
   roll of the dead, and "sun and moon"'s own lines (the three-places line and the six partner lines are taken from it by
   their opening words, each with the built text as a fallback, so this file also parses alone).

   One event, 'eqx-s6-ending' (4/11/2011, late; gated eqx-s6-begun), branching on the flag Packet C set:
     eqx-end-held     → "the first night of spring"  (4/8: she said yes; { end: 'eqx' } jumped here). About 50 lines.
                        Three places at once, for good; the sun doesn't set; everyone home, whole, still. Written kind.
                        Last image: Eunchae's thirty-second exposure. Card: ENDING · the first night of spring.
     eqx-end-turning  → "the turning"  (the new true ending; anything else lands here too). About 190 lines.
                        The temple (the dead given back as dead; the roll), then the courtyard at the door, the night it
                        opens. Ends on one unmarked choice of three (which house first: cosmetic). Card: ENDING · the turning.
   Held is tested first (build notes: held before turning before equinox).

   FLAGS SET: eqx-turning-first, and one of eqx-turning-first-r / -s / -h (cosmetic; which door she took first).
   FLAGS READ: eqx-end-held; dead.mitsuru; the nine eqx-bari-<id> (how each went the second time, and whether all were
     walked); stay.fuuka-chenle, stay.jaemin-sunoo, stay.hateclub (ifChoice); eqx-danielle-stays; the Christmas Eve
     partner xmas-haechan / -akihiko / -jungwon / -jihoon / -minji / -shinjiro (each of "sun and moon"'s partner lines
     again, with a new last line on the turning; unchanged on held); dating('haechan'); and, through roll(), every
     dead.<id> the old roll reads.

   RULES KEPT: the endings answer the false one line for line ("She'd never have to again." → she gets to; "The field
   gives nothing back." → it gives the dead back as dead; "Neither of them chasing the other." → a sun that sets and a
   moon that rises, in turn); the place is still unnamed and the last line of the act isn't about it; six, not five; the
   last people on the page are Hanni, Hyein, Minji, Mark, Jihoon and the six parents, who remember a year and a strange
   spring and nothing else; Jungwon, Jay, Niki and Sunghoon remember and don't agree; Haechan never asks; Mitsuru only
   behind her guard; the Velvet Room is only narrated; Hanne has no speaker lines; American spelling.

   // NEEDS (each is also marked at its line):
     BG   eqx-temple-cemetery-spring (Packet B's; stand-in: eqx-temple-cemetery-winter); eqx-courtyard-door-night (the
          courtyard with the door open beside the well; stand-in: eqx-courtyard-well-night); eqx-courtyard-seam (Packet
          A's; stand-in: eqx-courtyard-well-day)
     CG   eqx-s6-held, eqx-s6-thirty-seconds, eqx-s6-graves, eqx-s6-evening (descriptions on the lines above them)
     HOOK data/flags.js endingName(): 'the first night of spring' (eqx-end-held) before 'the turning' (eqx-end-turning)
          before 'sun and moon'; the 3/6 event's { end: null } handoff already keeps a gated save from ending early

   [INVENTED — confirm]: the dead are found laid along the courtyard on Monday morning (the third rope ran all night) and
     buried by the town that day, plain wooden markers along the temple's top wall, the names in Mitsuru's hand (Akihiko's
     if she's gone); a blank marker beside Hanne's for the apron; Ken tunes the viola on Sundays; sunset 18:11 on 4/11;
     the door shows itself beside the well with three lights (white: the snow, green: the sea, gold: the dog) and the
     three sounds from "sun and moon"; Elizabeth draws the door on the page Theodore left blank; the next opening is
     September 23; Chaewon's floor with six marks; Mark's unnamed line; held: the rope left standing with children on it,
     the Moon's Hour shrinking to eleven minutes by May, Eunchae's photograph at the flat stones. */
(() => {
  const E = (window.FEMC_GAME_EVENTS ||= []);
  const X = window.FEMC_EQX_ENDINGS || {};
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, then, flag) => (flag ? { t, flag, then: then || [] } : { t, then: then || [] });
  const GATE = 'eqx-s6-begun';
  const card = X.card || (t => ({ n: 'ENDING · ' + t }));
  const roll = X.roll || (lead => [{ n: lead }]);
  const SUNMOON = X.equinox || [];
  // Copied from story-act5.js (local there): "dating" = on the romance route, or any of that person's kiss flags.
  const KISS = { haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'] };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
  const alive = (then, els) => ({ ifFlag: 'dead.mitsuru', then: els || [], else: then });
  const walked = (id, a, b) => ({ ifFlag: 'eqx-bari-' + id, then: [N(a)], else: [N(b)] });
  const WALKS = ['eqx-bari-hata', 'eqx-bari-tanabe', 'eqx-bari-nozomi', 'eqx-bari-ishida', 'eqx-bari-kubo', 'eqx-bari-sakai', 'eqx-bari-edogawa', 'eqx-bari-ueda', 'eqx-bari-kanda'];
  // "sun and moon"'s own lines, taken from endings.js by their opening words (so a later edit there carries over);
  // each has the built text as its fallback.
  const line = (start, fallback) => SUNMOON.find(l => l && typeof l.n === 'string' && l.n.startsWith(start)) || N(fallback);
  const THREE = line('She woke in three places.', "She woke in three places. A room with snow on the sill. A house by the sea before light. A front step in Seoul with a dog at the glass. She didn't choose. She'd never have to again.");
  const PARTNER_OLD = {
    haechan: "And in all three, sooner or later, him. Two lives and no moon, ordinary, hands in his pockets, not asking her anything. He'd never have to either.",
    akihiko: "And on the first night of spring, at the top of a rope in a courtyard by the sea, a boy with his hands open at his sides, waiting, not holding on.",
    jungwon: "And Jungwon, in two of them, near. In the third, a list in his pocket, with her name at the top, waiting for spring.",
    jihoon: "And Jihoon, at the end of a street with the engine running and the lights off, not watching, waiting.",
    minji: "And Minji, under a lamp that held steady, with the lens cap off and the camera at her side.",
    shinjiro: "And on the first night of spring, in a dorm kitchen by the sea, a pot on a low flame, and a bowl laid for her."
  };
  // the turning: each partner line again, and its new last line (bible §18)
  const PARTNER_NEW = {
    haechan: "He had to ask, now, like anybody. He asked which door. Then he asked what time.",
    akihiko: "In September he was there again, on the night the door opened, and his hands were in tape, and he'd brought her a coat.",
    jungwon: "He crossed her off in September, when she came through. Then he wrote her in again at the bottom, for March.",
    jihoon: "The night she came through, he turned the lights on.",
    minji: "She took one second of her walking up. It blurred. She kept it.",
    shinjiro: "It went cold twice before the autumn. He put it back on the flame each time and said nothing about it."
  };
  const partnerOld = id => { const l = SUNMOON.find(x => x && x.ifFlag === 'xmas-' + id); return (l && l.then) || [N(PARTNER_OLD[id])]; };
  const partnersHeld = Object.keys(PARTNER_OLD).map(id => ({ ifFlag: 'xmas-' + id, then: partnerOld(id) }));
  const partnersTurning = Object.keys(PARTNER_OLD).map(id => ({ ifFlag: 'xmas-' + id, then: [...partnerOld(id), N(PARTNER_NEW[id])] }));

  /* ── the first night of spring ── eqx-end-held: she said yes on 4/8. Short, quiet, kind. That's what's wrong with it. */
  const held = [
    { place: 'Iwatodai', time: 'Noon', bg: 'eqx-s6-courtyard-rope', music: 'tender' }, // art: eqx-s6-courtyard-rope (wired Dec 18)
    N("It was noon on the eleventh of April. It had been noon on the tenth. Nobody in Iwatodai noticed which was which, and after a while nobody tried."),
    N("There was a rope in the school courtyard that six girls had made on a Monday out of what they had in their pockets. It went up past the roofs. On the Saturday they were to climb it, they'd come up the hill after lunch, the six of them and forty more, and stood about the well in the white light."),
    N("Nobody could remember {_what for_}."),
    N("It wasn't frightening. It was like standing in a kitchen with a spoon in your hand. Chaewon looked along the line of them, and counted, and the counter in her fist read what she'd expected it to, and she put it in her pocket. Kazuha said she thought she'd left the iron on. They went down the hill again in twos and threes. Somebody had made too many rice balls, and they ate them on the wall by the gate."),
    N("Sakura said, for the tape, that the expedition had been called off on account of nobody minding. Then she switched the dictaphone off. She found she had run out of things that needed describing. Everything was exactly what it looked like."),
    N("Hyein had come to the front with a canvas bag and a pair of scissors on a string, and stood holding them, and then asked Hanni, in a clear sweet voice, what she had brought scissors for. Hanni didn't know either. They used them on the string of a box of pastries."),
    N("Four boys who had been standing at the four corners of the yard came in from the walls. One of them wound a length of washing line over his elbow as he came, neatly, and left it at the caretaker's hut, where an old man in a gray jacket looked up from his crossword and thanked him for it."),
    N("The rope is still there. Children swing on the end of it. A white dog lies underneath in the shade, which never moves."),
    N("Only the dog wasn't given anything. Nobody could find out what he wanted. He ate what the boy brought him, and let himself be brushed, and wouldn't come home. He watched the top of the rope, where it went into the white, with the fur up along his spine, every day for the rest of his life, which was long."),
    N("The golden one hangs beside it, as warm as a wrist. If you put your ear to it on a still day, which is every day, you can hear it hum. One note. The same one."),
    // CG: eqx-s6-held — a bright still street in Iwatodai at white noon, no shadows: people of all ages paused mid-errand with soft, relieved faces, a few of them bone-white and smiling; a small bald man waving from a fourth-floor window; a rope of six colors rising beyond the roofs into a thin seam in the sky; in the foreground Solar, seen three times over in one frame, walking toward three different doors, perfectly lit in each. Equinox style.
    { cg: 'eqx-s6-held' }, // NEEDS: CG eqx-s6-held
    THREE,
    N("It was true this time. Not three mornings one after another, with a door between. One morning. All of it, at once, and it stayed."),
    { n: "In a room with snow on the sill, a woman at a sink heard a step on the stairs and turned off the tap. She turned round. Her daughter was in the doorway, in yesterday's sweater, yawning, asking if there was coffee. There was. There always would be. The snow on the sill had fallen in March. It didn't melt and no more came.", sfx: 'steps-wood' },
    N("*There you are,* her mother said. She said it every morning. It never once sounded like a thing she had said before."),
    N("In a house by the sea, before light, a woman set seven pins in her hair by feel, and the long one went in straight, first time. Behind her on the stairs a lamp was off. It didn't need to be on. Nobody was out."),
    N("Her father came down and found his daughter at the low table with her feet tucked under her, and sat across from her, and neither of them spoke. It was the best conversation they had ever had. They had it daily."),
    N("On a front step in Seoul a dog stood with his nose to the glass, and then didn't have to, and lay down. The keys hung on their hook by the door. A hand that had never once put them down lay open on the table beside a bowl, palm up, at rest."),
    N("Her mother filmed it. She filmed all of it: forty hours, and then four hundred, of a spring in which not one leaf moved. She watched it back in the evenings with her husband, and they agreed it was the nicest thing they had ever seen, and rewound."),
    N("None of the three ever stood at a window again with one hand pressed to the small of her back. That had stopped aching on the seventh of March."),
    N("Her fathers had her, too. One of them filled in a sheet of graph paper to the last square, and every square came true. One sat at the head of his table and never once put down his chopsticks to look at a door. One cried at an advert, happily, with his daughter's feet in his lap."),
    N("She was good at it. She had always been good at it; and now there was enough of her. Nobody got the tired one. Nobody got what was left over. In each house she was exactly who they'd hoped would come down to breakfast, and it cost her nothing, and nobody was told *not yet*."),
    N("She tried, once, to remember what the other voice had sounded like. The thin one, from inside her skull, that cracked. She couldn't find it. There wasn't anything left in her that anyone would have had to ask twice."),
    N("And on the days the five of them wanted her, on a row of stones behind a shrine or a wall by the harbor, she was there as well. It was no trouble. There was enough of her to go round now. That was the whole idea."),
    N("The house on the river street kept its lamp lit over the gate at noon. The long table was laid for six, every day, and supper was on it, hot, whenever anybody came in. An apron hung on its hook by the stove. Six girls had carried it down a well on a Thursday and laid it in a field; it was back by the Saturday, ironed. On the counter lay a pair of floured gloves that were never seen to move, and were never where you had left them."),
    N("Yunjin sat on the harbor wall with two cans. She was the only one of them who had known all along what they were going up for on the Saturday. She knew it less each morning. One day in June she looked up the school hill at the rope and thought, quite kindly, *what's that for*, and opened the second can for somebody who came and sat down on her left exactly when she was wanted."),
    N("In Iwatodai the year's dead {!stayed!}."),
    N("Mr. Hata was at his window on the fourth floor, waving, with his whole arm, at everybody who went by. Mr. Tanabe finished the crossword every night and left a rice ball on the blotter. A boy sat at the corner table of the burger place with four burgers in a square, and was never hungry, and was never anything else. Nobody had to walk them anywhere. Nobody had to die a second time on a bridge."),
    N("An old woman kept a bookshop with one hand. In the other she had a cuff. Her husband asked after a tree, twice a day, and she told him it was doing well."),
    N("On the station steps a young woman in a blue coat played in the evenings that weren't evenings. Wide. She had ten fingers and she used them all, and it was perfect, every time, the same piece. People stopped to listen. She never played the other thing again, the one long line. There wasn't anybody who needed to stand on it."),
    N("Shinjiro stopped coughing, and stopped cooking. There was always something on the stove when he came down. He stood in the kitchen doorway in the mornings with a dish towel over his shoulder, looking at a pot he hadn't made. It was very good. After a while he left the towel on its hook."),
    N("Junpei's father kept score at the riverside, sober, at a game that was always the bottom of the fourth. He said it was the best seat he had ever had."),
    N("Nobody had asked her. Nobody would ask her anything now."),
    { ifFlag: 'dead.mitsuru', then: [
      N("There was a chair at the end of the command-room desk with a coat over the back. Akihiko dusted it. He couldn't have said who it was for. His hands were shut when he did it; they shut by themselves, like a baby's, and he slept nine hours a night.")
    ], else: [
      N("Mitsuru carried a black notebook everywhere, and it was blank, and she slept nine hours a night. Two of her fingers had gone white in March, holding a pen. Now and then she looked at them as if she had put something down and couldn't think where.")
    ] },
    N("Hyein could sing. Junpei's book said *made it* on every page. Ken ate soft things, and liked them. Aigis was warm; people leaned on her on the sofa and fell asleep. Yunjin's right hand was pink to the fingertips, and she kept it in her pocket anyway, from a habit she couldn't trace."),
    N("Fuuka slept. Nine hours, ten. There was one note in her headphones, steady, and she had stopped hearing it, as you stop hearing a refrigerator. Chenle recorded forty hours of it and then couldn't think why, and wiped the drive for space."),
    N("On the eleventh Danielle turned nineteen. The cake rose evenly. Everybody remembered. She bent to the candle to wish, and it had been granted before she'd finished thinking it; she stood a moment with her mouth still pursed, looking at the smoke, which went straight up."),
    N("Minji went on taking her one second a day. At the end of the summer she laid them end to end, and it was a photograph, a hundred seconds long."),
    N("A boy kept a car at the bottom of the hill with the engine running, because on a Saturday he had meant to. It never ran dry. After a week he switched it off, and couldn't say what it had been for, and took it back with a full tank."),
    N("Nobody packed. The bags stayed under the beds, zipped, and the shirts stayed on their hangers with the creases out. There wasn't anywhere anyone was going. Everybody was already there."),
    N("And four boys never did find out why they liked to sit at the edges of rooms."),
    N("And some of them went white. It was never many at a time. A man at a crane game. A woman at the rail of the Seaside Park. It happened in the middle of a smile, to people who had finally got the thing they'd been wanting, and wanted nothing after. They didn't suffer. They stood where they were, and the town set a cone beside each one, or a chair, and went round."),
    N("In a blue room nobody else had ever seen, a man in a bellhop's coat sat in a chair for the first time in his life, with tea standing in the air between the spout and the cup. The door to that room was shut. His sister kept a different one, in a courtyard, which wouldn't open or close. She brought a folding chair to it every morning and read. She'd stopped expecting anyone."),
    N("There wasn't a night. He had held one up, for a while, an hour and then two and then nine, a boy in shirt sleeves standing in front of a noon so the rest of them could sleep. He didn't have to. She had said so, on the telephone, on his behalf. The dark came down a little later that Saturday, and a little shorter, and one day in May it was eleven minutes long and nobody looked up."),
    N("There was a moon, somewhere. It was six days old on the ninth of April and it went on being six days old, over the wrong half of town, in broad daylight, thin as a nail paring, where nobody looked."),
    { n: "He was all right. That should be understood. He sat on the laundry-room counter with a can of something and his heels knocking the machine, and he was exactly as he'd always been, flat and then not. He never asked her why she'd picked up the phone. He looked at her for about as long as it takes to count three, once, in a doorway, in the first week. Then he asked if she wanted the last of his fries.", sfx: 'can' },
    N("His duffel stayed on the floor of his room, packed. It was the one thing in two buildings that was never put away for him. He noticed that. He was the kind who would."),
    T('haechan', 'neutral', "You good?"),
    N("He asked her that, sometimes, in a kitchen, with his back to her, getting something out of the fridge. She always was. She said so. He'd shut the fridge with his foot and say *cool*, and that was all there was to it; and if he stood there a second longer than the fridge needed, with a carton of milk in his hand, it was only a second."),
    ...partnersHeld,
    { cg: null },
    N("She couldn't have told you which house she was in. She was in them. She never had to stand in a hallway again and pick who got her. She never had to say *not yet* to anyone she loved, and nobody ever said it to her."),
    N("Sometimes, at one sink or another, a woman would turn round, and look at her daughter in the doorway, perfectly lit, and go on looking a moment longer than she'd meant to. As you do at a photograph that's come out well. Then she'd smile, and turn the tap back on."),
    N("Nobody was unhappy. That is the whole of what there is to say against it."),
    { place: 'Naganaki Shrine · Flat Stones', time: 'Noon', bg: 'eqx-naganaki-flat-stones', music: 'tender', soft: true },
    N("Eunchae took a photograph, that spring. Her last on that roll. She had shot thirty-six frames a roll of them all year, and in every one, without fail, one of the six had come out blurred. The same one. She had stopped minding in the autumn. She'd decided that some people moved."),
    { n: "She set the camera on the end stone of the row behind the shrine, on a folded scarf, and opened the shutter, and ran round to stand with the others. Six of them, in a line, on six flat stones.", sfx: 'run-grass' },
    T('eunchae', 'happy', "{^Thirty seconds!^} Move if you want. It'll be funny."),
    N("They did move. Sakura did a small dance on her stone. Kazuha went up on her toes and down. The one in the middle turned her head to say something to Yunjin, and laughed, and turned back."),
    N("Thirty seconds."),
    N("She had it developed at the place in the strip mall. The man slid it across the counter to her in its paper sleeve and said it was the sharpest one he'd seen all year."),
    // CG: eqx-s6-thirty-seconds — a color photograph, slightly overexposed: six girls standing in a row on six flat stones behind a shrine under a white noon sky, every hair and eyelash perfectly sharp, no blur anywhere, no shadows under them; all six smiling; the girl in the middle brightest. Equinox style.
    { cg: 'eqx-s6-long-exposure' }, // art: S6D22, the long exposure (wired Dec 18; drafted as eqx-s6-thirty-seconds)
    N("Six girls. Every hair. Every eyelash. A leaf on the fifth stone with its veins showing. The cloud behind the shrine roof had an edge you could have cut yourself on."),
    N("Thirty seconds, and nothing in it had blurred."),
    { cg: null },
    card('the first night of spring')
  ];

  /* ── the turning ── eqx-end-turning: the new true ending. The courtyard, at the door, the night it opens. */
  const turning = [
    { place: 'The Temple · Cemetery', time: 'Evening', bg: 'eqx-temple-cemetery-spring', music: 'tender' }, // art: eqx-temple-cemetery-spring (wired Dec 18)
    N("The rope had run all Sunday night. Up out of the well, over something that turned, and down again into the dark, hand over hand, with nobody on it. At some hour of Monday morning it stopped."),
    N("Ken found them. He had gone up the hill at six with the blue bowl, out of habit, though the dog was asleep on the lounge rug. They were lying along the courtyard flagstones under the persimmon, in a row, in the early sun. On their backs. Somebody had crossed their hands. There was dew on them, and on each one, at the head, a white flower that didn't point anywhere."),
    N("People had said all year that the field gave nothing back. It gave these back. It gave them as what they were."),
    N("Nobody ran. He stood and counted, as he'd been taught to by a girl with a clicker. Then he went back down the hill, quite steadily, and woke Akihiko."),
    N("It took the town a day. Nobody had to be asked. The ones from the field were carried down the hill on doors, and the ones who had gone at sunset on Sunday, in a street or at a window or a desk, were brought from where they'd been laid; and by the evening of the eleventh there was a new line of markers along the top wall of the temple cemetery, plain wood, with the ink still sharp. There wasn't a monk to do it. He was in the line."),
    alive([
      N("Mitsuru had done the names. Every board, in the blue-black ink, with the pen between her thumb and her third finger. It had taken her the afternoon and she hadn't let anyone help."),
      T('mitsuru', 'serious', "I'm going to read them. Once more. And then this notebook is closed, and I'd be obliged if nobody in my hearing ever again called it a gift.")
    ], [
      N("Akihiko had done the names. He had held her notebook up to a lamp to get them, line by line, out of the dents. His capitals were bad. He'd rubbed two of them out and done them again."),
      T('akihiko', 'serious', "I'm going to read them. She read them in December. I've got the order she had them in. Bear with me.")
    ]),
    ...roll("They said the names together, all of them, standing in the long grass at the top wall. It was nearly evening. There was going to be an evening."),
    N("And the spring's. Mr. Ueda, at his gate, with the kettle off at the wall. Kanda-san, who never did sit down. Mutatsu, at his own temple. And the ones still standing in town, white, each with a chair beside them or a cone: their names went on the wall too, in pencil."),
    { ifFlag: 'dead.mitsuru', then: [
      N("Kirijo Mitsuru, at her desk, with the pen in her hand. Akihiko said it in the same voice as the rest. Then he had to stop for a while. Her board was the last but three, and its capitals were the best on the wall; he had done it first, while his hand was steady.")
    ] },
    N("Mitsuko, in her cardigan, with her fist on a cuff. She'd chosen it. She had said so once, to one person, and that person said it now to the rest."),
    N("Theodore, in a chair. There wasn't a board for him. Elizabeth said his name herself, from the cemetery gate, where she stood with a blue book held against her; she wouldn't come in among the stones. She said he'd held a door once, and then he had sat down."),
    N("This is how they went, {!the second time!}."),
    walked('hata', "Mr. Hata lay down in the first place in the row with a flower at his head. He'd waved at his own window first, from outside, to see.", "Mr. Hata went at his window, in his pajamas, pleased with the color of the light. Akihiko folded what was left."),
    walked('tanabe', "Mr. Tanabe lay down beside an overcoat folded in three.", "Mr. Tanabe went at his desk, with the crossword done. A boy who carries things for people caught him before he reached the floor."),
    walked('nozomi', "Nozomi lay down beside a tray of four burgers he never touched.", "Nozomi went at the corner table with the wobble. Yukari held his hand through it, across the tray."),
    walked('ishida', "Ishida lay down relieved. He'd asked who took the post, and been told.", "Ishida went on the bridge, on post, facing the island, with four hundred people looking the other way."),
    walked('kubo', "Kubo lay down without his earpiece. He had left it on an offering box.", "Kubo went under the torii, where a woman with her keys in her fist used to come. A dancer put his earpiece back in for him."),
    walked('sakai', "Sakai lay down last of the three, and only after he'd said *all present*.", "Sakai went on the bridge with a thermos set square to the curb. Eleven strangers gave their coats."),
    walked('edogawa', "Mr. Edogawa lay down with the register open. Everyone on his page was marked.", "Mr. Edogawa went up into the persimmon by the ankles, partway through a sentence. Junpei got the ladder."),
    walked('ueda', "Mr. Ueda lay down beside a lunch box in a cloth with white cranes, in a rain that made no sound.", "Mr. Ueda went in his hut. Jungwon finished his crossword for him. It was *lantern*."),
    walked('kanda', "Kanda-san was stood between his own two footmarks, with his name to the rope, and told *seconds out*.", "Kanda-san settled an inch, in a canvas bag, on a shelf. Akihiko carried him down that night regardless, by the strap."),
    { ifCount: { of: WALKS, min: 9 }, then: [
      N("Every one of them had been walked. It can be done for the dead, and for once it had been done for all of them.")
    ], else: [
      N("Nobody went alone. That was what could be done, and it was done.")
    ] },
    N("Bunkichi, in his temple coat. He went easily. He had company."),
    N("And Hanne."),
    N("Hers was the last board in the line, under the wall, where the afternoon sun came longest. There was a name on it and nothing else; nobody had known a second one to give her. Solar had carried the case up from the school."),
    // CG: eqx-s6-graves — the top wall of a temple cemetery in the first real evening light of spring: a long new line of plain wooden grave markers with fresh ink, a white flower at each; on the last, a viola laid across the foot with its bow beside it; one marker with nothing written on it and a folded apron at its base; a crowd of people of all ages standing in long grass with long shadows; Solar kneeling at the last marker. Equinox style.
    { cg: 'eqx-s6-graves' }, // NEEDS: CG eqx-s6-graves
    { n: "She knelt and opened it. She took the viola out and laid it across the foot of the board, on the turned earth, with the bow beside it. Four strings. She had looked, that morning. The thin bright one was there with the rest.", sfx: 'latch' },
    N("In March, in a courtyard that wasn't listening, Elizabeth had said you could hear it on certain nights from the bottom of the well. *Steady. Not wide.* You can't. She played it once, wide, with ten fingers, in a field, and put it down. It's on a hill. It goes out of tune in the wet. A boy from the dorm comes up on Sundays with a pitch pipe, and has never been shown how, and does it by ear."),
    N("Next to hers there was a board with nothing written on it. Kazuha had asked for that. At its foot lay an apron, folded, bib up, with a burn on the pocket."),
    { cg: null },
    N("Nobody said anything for the length of time it takes a sun to go a finger's width. They all watched it do that."),
    { place: 'Gekkoukan High · Courtyard', time: 'Night', bg: 'eqx-courtyard-well-night', music: 'night', soft: true }, // NEEDS: BG eqx-courtyard-door-night (the courtyard at the open door; stand-in used)
    N("It set at eleven minutes past six. A minute later than Sunday. Junpei had it on the board before the color was out of the sky, and stood back from it with the marker, as proud as a man who's hung a picture straight."),
    N("By nine it was dark and everybody was in the courtyard with what they could carry."),
    N("For five weeks there had been nothing to see of the door but a bright seam at the top of a rope, and the seam had shut on Sunday at ten past six, like an eye. Tonight it stood where Elizabeth had always pointed, between the well and the far wall, where there was nothing. There still wasn't a frame. There was a place where the dark had a depth to it, like looking down a corridor in a mirror, with three lights a long way along, gold and green and white. Sound came through. A radiator, banging. A ship's horn. A dog barking at nothing."),
    N("Elizabeth had put her folding chair away. She stood beside it with two books on her left arm, his on top."),
    T('elizabeth', 'neutral', "I told you once that it opened twice a year. I was quite right, and I'd like that noted, since I was wrong about nearly everything else. It was owed you one night in March. It is paying it now. After tonight: the equinoxes. One night each."),
    T('elizabeth', 'neutral', "You may go through to wherever you belong. You may come back by it, in September, and go on to somewhere else you belong. It won't take you anywhere at once, and it won't take you to all of them. I've asked it. I was very clear."),
    T('elizabeth', 'happy', "It's a door, in short. One has to choose which way to go through. I find I'm delighted with it."),
    N("She moved his book aside and opened her own. Near the back there was a page with a number at the foot, the one she'd been told when she was small that she wasn't to draw on, and that she would know why when she saw the door. She had drawn on it. It was a bad drawing. A well, a line of rope going up, and beside them an upright rectangle with nothing in it; and at the four corners of the page, small, four marks like the corners of a photograph."),
    N("They were there. She didn't have to look. Jungwon at the gate end, Jay by the bicycle shed, Niki on the low wall, Sunghoon in the angle by the gym. They had gone to those places tonight on purpose, and each of them knew why, and no two of them knew the same thing."),
    T('jungwon', 'neutral', "For the record, I maintain it was a list."),
    T('haechan', 'smirk', "And I maintain I wasn't on it."),
    N("People went through."),
    { n: "It was slow. Nobody wanted to be first, and then somebody was. It was Jihoon, with a toothbrush in his top pocket and nothing else, who said somebody had to, and walked into it as he'd have walked into a convenience store. The corridor took him. The gold light at the end of it flickered, once, like a lamp when a door is opened in the next room.", sfx: 'glitch' },
    N("Then the rest. The film student, walking backward, shooting the courtyard until the dark cut it off. A boy with three bags, one of them his. Hanni and Hyein with one bag between them and a cardigan each of them thought was hers; Hyein stopped at the edge of it, and looked up the six-colored rope to where it went out of sight, and frowned at it, as you would at a word on the tip of your tongue."),
    T('hyein', 'neutral', "I tied something. Didn't I? This week. Something fiddly."),
    T('hanni', 'neutral', "You tied your shoe. Come on. I'm not explaining jet lag to your mother."),
    N("It was going from them already. Not from all of them alike. For Hanni and Hyein, for Minji and Mark and Jihoon, it had gone by the time they were three steps in: there had been a year abroad, and a bright strange spring when nobody slept properly, and a rope at a school that some girls made for a festival. They would tell it like that. They would be right."),
    N("The parents went through in three pairs. They had their good luggage, and they'd held very little. Solji had Solar's face in both hands again, at the edge, and didn't say the three things. Taejoon put his hand out flat into the place where it began, like a man testing a wall, and nodded. Mrs. Kim stood with the camcorder hanging from her wrist, off, and looked at the whole courtyard, slowly, left to right, with her eyes."),
    N("None of the six asked which door Solar meant to take. She watched them not ask. It was the hardest thing any of them did all year, and they did it one after another, like people stepping over a puddle."),
    { ifChoice: { 'stay.fuuka-chenle': 'stay' }, then: [
      N("Chenle didn't go. He stood at the edge with his headphones round his neck and looked down the corridor at the white light for a while, and then went back up the school steps and sat down next to Fuuka. He'd said so in February. He had said it again on Tuesday, aloud, so nothing could say it for him.")
    ], else: [
      N("Chenle went, with a hard drive in each pocket. He stopped at the edge and held one hand up behind him without turning, and Fuuka, on the school steps, held hers up, and they stayed like that until the dark took him.")
    ] },
    { ifChoice: { 'stay.jaemin-sunoo': 'stay' }, then: [
      N("Jaemin and Sunoo stayed where they were, on the well's rim, with a napkin held flat between them. It had writing on it, in pen.")
    ], else: [
      N("Jaemin and Sunoo tore a napkin in half at the edge. One took the white light, and one took the gold. Each of them had half a box with *booth* written in it.")
    ] },
    { ifChoice: { 'stay.hateclub': 'stay' }, then: [
      N("The Hate Club didn't move. Four of them, on the gym steps, with their bags unpacked beside them. Jaehyuk had his good coat on to watch other people leave. *Four to none,* he said, to nobody. *Carried.*")
    ], else: [
      N("The Hate Club went through in a block, four abreast, in step. Jaehyuk went last, in his good coat, and said *the meeting is adjourned* to the courtyard at large.")
    ] },
    { ifFlag: 'eqx-danielle-stays', then: [
      N("Danielle stayed. She was nineteen and three hours. She had the bakery at five. She stood by the persimmon with a slice of sunk sponge in a napkin, and waved everybody off with it.")
    ], else: [
      N("Danielle went through with her rucksack done up and a slice of sunk sponge in a napkin for the journey. She was nineteen and three hours. She said she'd come back by this door in the autumn, to see if the bakery had kept the job.")
    ] },
    alive([
      N("Mitsuru saw them off as she'd have seen off a delegation. She shook hands. She had the notebook under her arm, shut, with an elastic band round it.")
    ], [
      N("A car had come for two suitcases at noon. Akihiko had carried them down himself, and stood on the step until it turned the corner, and written the date on the board.")
    ]),
    N("Akihiko, Shinjiro, Yukari, Junpei, Fuuka, Aigis, Ken. They weren't going anywhere. They stood about the well in their coats. The dog had come up the hill for it, slowly, and sat on Ken's feet."),
    T('junpei', 'sad', "So that's it? You just, like. Go?"),
    T('yukari', 'neutral', "She comes back, Stupei. Twice a year. It's a door. That's the entire point of a door."),
    T('shinjiro', 'neutral', "September. I'll have something on. Don't eat on the way."),
    N("That left six.{|} And him."),
    N("They were standing on six crosses of blue tape, on the flagstones, round the well. Nobody had told them to. Chaewon had the counter in her hand. She didn't click it."),
    T('chaewon', 'neutral', "It's going. I should say. I had the whole thing on Saturday: the place, the floor, where everybody stood. This morning I had to ask Zuha which of us had the roof. By the summer I'll think it was a school trip."),
    T('sakura', 'neutral', "I've got it on tape. I've got forty hours. I played some back. It's a girl describing a climb. It's quite good. I can't tell what she's so worked up about."),
    T('kazuha', 'neutral', "My feet have it. I tried, in the room. I don't know the name of a single step and I can do all of it."),
    T('eunchae', 'sad', "So we just forget? We get it back for a month and then we don't even—"),
    T('yunjin', 'neutral', "We forgot it once already, kid. For a whole life. We found each other anyway. Every time. All six."),
    T('yunjin', 'neutral', "That wasn't the memory doing that. So I'm not that bothered about the memory."),
    N("She had her right hand out of her pocket. It was gray to wherever it was gray to, and it would stay so. She'd looked at it that morning, in the sun, and said it was the first thing she'd ever paid for herself."),
    T('chaewon', 'neutral', "Then we do it on purpose. That's all. Nobody ties us this time. I'll find a floor."),
    N("She did. It is somewhere; she never told anyone outside the six where. It has a mirror down one wall, and a window on a street, and on the boards there are six crosses of blue tape that she pressed down with her thumb and didn't measure. They go there. From wherever they are. Not often. One of them has to come a very long way and by a door that opens twice a year, and she comes."),
    N("They don't remember why the middle mark is hers. They leave it for her anyway."),
    N("Yunjin came across the tape and leaned on her. Left shoulder, the whole weight, as always."),
    T('yunjin', 'neutral', "See you in autumn, wifey. Whichever one you're in. I'll be on your left."),
    N("Five of them went through. Chaewon counted them through, under her breath, and counted herself, and then turned round, half in the dark, and looked back at the one who was left."),
    T('chaewon', 'neutral', "Six. I'm not closing it at five. I'm leaving it open till you're through."),
    { cg: 'eqx-s6-turning' }, // art: S6D21, the turning's last picture (wired Dec 18)
    N("And then it was the courtyard, and a door, and Elizabeth reading with her back half turned, and him."),
    N("He was sitting on the rim of the well with a black duffel between his feet. He'd been there the whole time. He had watched forty people go through a door and said something rude to about half of them."),
    T('haechan', 'neutral', "So. Which."),
    T('solar', 'neutral', "I haven't picked."),
    T('haechan', 'neutral', "Yeah, I know. I can tell by your face. You've got the face you get at vending machines."),
    { n: "He got up. He put the strap of the duffel over his shoulder. Then he looked up; not at her. Over the gym roof there was a moon, a week old, fat on one side, going down. It was just a moon. There was nobody holding it.", sfx: 'bag' },
    T('haechan', 'neutral', "I had a look at the calendar. September twenty-third. That's the next one. I get it back for the night, apparently. You get yours. They come down the rope, they stand around looking at each other, we give them back in the morning."),
    T('haechan', 'smirk', "One night, twice a year. Honestly, that's about as much of you at full brightness as anyone should have to deal with."),
    N("It was true, what he'd said about the two of them. On the two nights the door opens, a sun and a moon come down a rope of six colors into a school courtyard, and for those nights she has hers and he has his, and they stand level. In the morning they're sent back up. Sent; she says *go on*, and he flicks two fingers. The rest of the year the one goes down and the other comes up, in turn, over three cities, one after the other. That's all chasing ever was."),
    dating('haechan', [
      N("He put his hand on the back of her neck. It was warm. It was only a hand. He kissed her as he had at the foot of a rope, briefly, like somebody at a station; and then, because there was no train, again, and not briefly."),
      T('haechan', 'neutral', "I'm in two of them. Syracuse and Incheon. I checked. So unless you pick the one with the dog, you've got me by Thursday."),
      T('haechan', 'smirk', "And if you do pick the one with the dog, you've got the class president and a guy with a car. Six months. I'm not worried. I've seen his list.")
    ], [
      N("He held out his hand beside hers. Flat, palm up, level, not touching. He'd done it in a field once, and in a kitchen. He held it there till she'd seen it."),
      T('haechan', 'neutral', "I'm in two of them. Syracuse and Incheon. I checked. So unless you pick the one with the dog, I'm around."),
      T('haechan', 'smirk', "And if you do pick the one with the dog, the class president'll look after you. He'll make you a list. You'll hate it.")
    ]),
    T('haechan', 'neutral', "I'm not telling you which. Don't look at me like that. I've gone a whole year without asking you for one thing, and I'm not wrecking a streak like that at the door."),
    { cg: null },
    { n: "He walked into it with his hands in his pockets. He didn't look back. The green light and the white both flickered; and his voice came down the corridor from a long way off, bored, saying that somebody should really get a light fixed in here.", sfx: 'glitch' },
    N("She stood in front of the {!door!}."),
    N("Three lights. A radiator, banging. A ship's horn. A dog barking at nothing. One bag hung from her hand by its string, with a hair tie in it, and a photograph, and a soybean."),
    N("Nobody was waiting for her to hurry. Elizabeth turned a page."),
    N("In March she had woken in three places, and she hadn't chosen, and a card had told her she would never have to again. She thought about that for a while, in the dark, in a courtyard, with a real night all round her. Then she chose."),
    C(O("(The white light. A radiator, banging.)", [
        { flag: ['eqx-turning-first', 'eqx-turning-first-r'] },
        { dark: true },
        N("She woke in one place."),
        { n: "A room with snow on the sill. Late snow, gray at the edges, going. A radiator, banging. Her own bed, with the dip in it. Downstairs somebody ran a tap, and turned it off, and stood listening.", sfx: 'drip' },
        N("There was no house by the sea that morning. No front step. They were there; they were six months off and a year off, behind a door. A lamp had been left on, on a stair, and it would burn till autumn, and a woman would walk past it every night knowing what it was for."),
        N("It hurt. It was meant to. It was the first thing she had ever taken that cost somebody something, and she had said so to their faces.")
      ]),
      O("(The green light. A ship's horn.)", [
        { flag: ['eqx-turning-first', 'eqx-turning-first-s'] },
        { dark: true },
        N("She woke in one place."),
        { n: "A house by the sea, before light. The window gray-black, and the sea moving under it. Floorboards cold as a plate. On the stairs a lamp had been left on, and she lay and looked at the line of it under her door until a board creaked outside, and somebody who had been standing there a long time went quietly down.", sfx: 'creak' },
        N("There was no snow on any sill that morning. No dog at any glass. They were there; they were six months off and a year off, behind a door. In a kitchen in another country a man would sit down with a sheet of graph paper, and count the squares to September, and not fill them in."),
        N("It hurt. It was meant to. It was the first thing she had ever taken that cost somebody something, and she had said so to their faces.")
      ]),
      O("(The gold light. A dog, barking at nothing.)", [
        { flag: ['eqx-turning-first', 'eqx-turning-first-h'] },
        { dark: true },
        N("She woke in one place."),
        N("A front step in Seoul, with her key already in her hand. A dog at the glass, going out of his mind. Behind him, in the hall, a woman with a fistful of keys of her own, who had heard the gate, and was taking her time about the last three steps so as not to be seen running."),
        N("There was no snow on any sill that morning. No sea under any window. They were there; they were six months off and a year off, behind a door. A lamp had been left on, on a stair, and it would burn till autumn."),
        N("It hurt. It was meant to. It was the first thing she had ever taken that cost somebody something, and she had said so to their faces.")
      ])),
    N("She'd chosen it.{|} She would get to again."),
    N("In September she would stand in a courtyard by the sea on the one night it opened, with a sun come down a rope to stand behind her, and pick the next. And in March, the third. And round. *She'd choose again in autumn. On purpose.*"),
    ...partnersTurning,
    N("She could be looked at now. That was the other thing. It had gone up a rope, unveiled, and what was left was a girl with her hair tied wrong, who looked tired some mornings, and whom you sometimes had to ask twice. People did look. Not all of them at once, in every world. One house at a time. She let them."),
    { dark: false },
    { music: 'hopeful' },
    // CG: eqx-s6-evening — three small ordinary evenings side by side in one frame, each with the same low orange sun: a snowy college street with two girls sharing one bag and a girl filming them; a kitchen window by a gray sea with a lamp just switched on inside; a front gate in Seoul with a dog and a man crying happily into a napkin. No Solar in any of them. Equinox style.
    { cg: 'eqx-s6-evening' }, // NEEDS: CG eqx-s6-evening
    N("Hanni had a year abroad to tell people about, and found that she didn't, much. Hyein's voice came back in June, lower than it had been, and she kept it. She is good with knots. Everyone says so. She couldn't tell you where she learned."),
    N("Minji cut a film out of a month of one-second shots in which the light never moves and the people do. Her professor called it pretentious. The last shot is a girl deciding about a cardigan. It runs a second and she has never cut it."),
    N("Mark kept the practice room he'd booked for the twelfth. He played for an hour. Near the end there was a line under his left hand he didn't remember writing, low, steady, going nowhere wide; he played it four times through, and wrote it down, and couldn't think what to call it."),
    N("Jihoon had taken a car back that afternoon with a full tank, and stood in the lot a minute with the keys in his hand. At home, for a week, he kept reaching for them."),
    N("And six parents came home from a strange spring. It had been bright, and they'd slept badly, and there was a week in the middle of it they couldn't account for. They remembered a cake that had sunk on one side. A rope at a school. Each of the mothers remembered standing at a window one evening with a hand at the small of her back, watching the sun go down, and thinking, for no reason she could find, *there it goes*."),
    N("None of them knew what they hadn't asked. They went on not asking it."),
    N("In one house out of three, that evening, there was a daughter at the table. In the other two there was a place laid. Nobody cleared it."),
    N("It got dark. In three kitchens, somebody put the light on."),
    { cg: null },
    card('the turning')
  ];

  E.push({ id: 'eqx-s6-ending', date: '4/11/2011', slot: 'late', flag: GATE, title: 'the last night',
    place: 'Gekkoukan High · Courtyard', time: 'Night',
    cast: { solar: 'Solar', haechan: 'Haechan', elizabeth: 'Elizabeth', eunchae: 'Eunchae', mitsuru: 'Mitsuru', akihiko: 'Akihiko', jungwon: 'Jungwon', hyein: 'Hyein', hanni: 'Hanni', junpei: 'Junpei', yukari: 'Yukari', shinjiro: 'Shinjiro', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', yunjin: 'Yunjin' },
    scene: [
      { ifFlag: 'eqx-end-held', then: held, else: turning }
    ] });
})();
