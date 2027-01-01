/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI "the held spring" · PACKET C, "the answer" and "the turn" (Fri 4/1/2011 → Mon 4/11/2011).
   Written Dec 16–17 2026 from DO-NOT-OPEN-equinox-act6-bible.md §12 (Packet C), §14, §17, §18, with the build notes' data
   shapes. Written beside Packets A and B; never edits them. Loads after story-act6-b.js. The 4/11 `late` event (both new
   endings) is in endings-act6.js; the ten link ranks are in links-act6-c.js.
   Format: events as assets/femc/game/core.js documents, scene lines as assets/femc/game/scene.js.
   Every event here is gated `flag: 'eqx-s6-begun'` and every date carries its year.

   EVENTS (14 dated), in calendar order:
     eqx-s6-theodore       Fri 4/1  late               the Velvet Room (Solar, Theodore, Elizabeth). He gives Elizabeth his
                                                       book and stills in his chair. Sets eqx-s6-theo-gone.
     eqx-s6-0402           Sat 4/2  evening  consumes  OPERATION 4 (forced), the Still Hour, ↑80: the Clerk of Answers. The
                                                       golden rope ends in a fray, tied to nothing. Sets eqx-s6-clerk,
                                                       eqx-s6-gold-ends.
     eqx-s6-named          Sun 4/3  evening            the courtyard. Elizabeth names the six. Sets eqx-s6-named.
     eqx-s6-braiding       Mon 4/4  evening  consumes  the courtyard as a stage. The third rope, out of what they have; Hanne
                                                       plays (narration). Reads eqx-s6-r13-chaewon, dead.mitsuru.
                                                       Sets eqx-s6-third-rope.
     eqx-s6-packing-again  Tue 4/5  after    consumes  mingle, pick 3 of 5 (seniors / lounge / girls' hall / guesthouse lobby /
                                                       the school roof), then Haechan's bag. Reads dead.mitsuru, the three
                                                       stay.* choices, eqx-danielle-stays, eqx-bari-tanabe. Sets
                                                       eqx-s6-packed; cosmetic eqx-s6-pack-seniors / -juniors / -girls /
                                                       -boys / -club.
     eqx-s6-apron-down     Thu 4/7  late               the Moon's Hour. The Oka kitchen, then the field. Reads the nine
                                                       eqx-bari-* (ifCount). Sets eqx-s6-apron-down.
     eqx-s6-offer          Fri 4/8  late               Solar's room. THE WRONG CHOICE, in two steps, unmarked: (Answer it.)
                                                       then "Yes." sets eqx-end-held and { end: 'eqx' } (the run jumps to
                                                       4/11 late, endings-act6.js). "No." or (Let it ring.) sets
                                                       eqx-s6-refused.
     eqx-s6-ascent         Sat 4/9  after    consumes  the courtyard. Who holds the rope's foot. Reads dead.mitsuru,
                                                       dating('haechan').
     eqx-s6-0409           Sat 4/9  evening  consumes  OPERATION 5 (forced), the Still Hour, ↑81: the third rope, the
                                                       Answer, the eclipse. Sets eqx-s6-turned, eqx-end-turning.
     eqx-s6-turn           Sat 4/9  late               the spindle, then the courtyard: everyone on one rope. Reads
                                                       dead.mitsuru.
     eqx-s6-sunset-town    Sun 4/10 after    consumes  the first sunset. Reads every eqx-bari-<id> and dead.mitsuru.
     eqx-s6-hanne-down     Sun 4/10 evening  consumes  the station steps → the field. Narration only for her.
     eqx-s6-remembered     Sun 4/10 late               the guesthouse roof, the first real night.
     eqx-s6-last-morning   Mon 4/11 early              the dorm lounge. Reads dead.mitsuru.

   THE LAST OPERATION (eqx-s6-0409) is one { battle } line; its three phases are inside the battle (build notes §7). The
   story sits round it in three blocks, marked in the scene: BEFORE (the climb, the summit, how it answers first, and the
   one story use of the Six Strands card), the BATTLE line, and AFTER (the Veil and the eclipse, told whole as "the last
   four minutes"). If phase.js can ever play scene lines between phases, the blocks marked PHASE 2 / PHASE 3 are where
   they would cut. { summon: 'six-strands' } appears exactly once in the act, here.

   FLAGS READ from the built game: the romance / kiss lists (KISS, dating(), copied from story-act5.js, which keeps them
   local), stay.fuuka-chenle, stay.jaemin-sunoo, stay.hateclub (ifChoice), eqx-danielle-stays. From Packet B:
   dead.mitsuru, eqx-bari-hata / -tanabe / -nozomi / -ishida / -kubo / -sakai / -edogawa / -ueda / -kanda / -bunkichi.
   From links-act6-c.js: eqx-s6-r13-chaewon (who is holding the counter on 4/4).

   RULES KEPT (bible §1, §3, §4, Packet C notes): six, not five, and Solar is one of them, the one in the middle, the
   brightest thing on the field; at the end the only one who can stand in front of that is him, and neither image is
   explained; the place they came from has no name and no line gives it one; Haechan is secure, dry, and names nothing;
   Jungwon, Jay, Niki and Sunghoon stand at corners unremarked until they let go of four lines on 4/9, and remember, not
   alike, on 4/10; one-world people and all six parents remember nothing (Hyein's knot and her threading are a girl doing
   something fiddly); "You don't have to." is the only thing the sky says and it never asks a question; the 4/8 offer is
   not marked, colored or confirmed beyond its own two steps; 4/10's deaths are short and graphic, land only on the
   already dead, and each has its beat with whoever was nearest; every mention of Mitsuru sits behind a dead.mitsuru
   guard; the Velvet Room is Solar, Theodore and Elizabeth only; Hanne has no speaker lines; American spelling.

   // NEEDS (art, data and hooks that don't exist yet; each is also marked at its line):
     BG   eqx-sky-registry       The Sky ↑80, the registry hall and the arch (stand-in: eqx-well-shaft)
     BG   eqx-sky-summit         The Sky ↑81, no floor, six tape crosses on nothing, the spindle (stand-in: eqx-well-shaft)
     BG   eqx-courtyard-stage    the courtyard set out as a stage, six tape crosses round the well (stand-in:
                                 eqx-courtyard-well-day); and eqx-courtyard-seam (Packet A's) where C3 uses it
     BG   eqx-rows-spring-night  the field at the bottom of the Well on a spring night (stand-in: eq-well-8)
     BG   small stand-ins, marked at their lines: a girls' dorm room by day; the school roof in spring; the Oka gate on a
          spring night; an Iwatodai street in the first long shadows; Moonlight Bridge at sunset; the shrine steps at
          sunset; eqx-sky-hall is Packet B's
     CG   eqx-s6-theodore-chair, eqx-s6-third-rope, eqx-s6-offer, eqx-s6-eclipse, eqx-s6-veil, eqx-s6-spindle,
          eqx-s6-first-sunset, eqx-s6-hanne-down (each has its description on the line above it)
     SUMMON 'six-strands' (the story card: all six, Solar a strand like the rest); the "Eclipse" card
          ({ summon: 'haenim-ascendant', name: 'Eclipse' }: Haenim, Ascendant as a ring of light round Dalnim's disc)
     BATTLE op eqx-s6-0402 (The Clerk of Answers, Lv 72, second form) and op eqx-s6-0409 (The Answer, Lv 76 / 77 / 78,
          three phases: it answers first; Six Strands granted in phase 2; the scripted cover and the duo finisher
          "Eclipse" in phase 3)
     HOOK { end: 'eqx' } on 4/8 must land on 4/11 late (eqx-s6-ending), with eqx-end-held tested before eqx-end-turning
     HOOK time labels 'The Still Hour' and "The Moon's Hour" are written directly on scene lines

   [INVENTED — confirm] (small things this file made up to fill the bible's beats):
     Theodore's book has room left in it and goes to Elizabeth; she lays the two clock hands by his saucer; the tea
     standing in the air between spout and cup;
     the Clerk stamps before the slip arrives, and Haechan's slip is blank ("Receipt."); the golden rope's frayed end is
     a house-height above ↑80 with Solar's pink ribbon knotted under the fray (the bottom was the top);
     what each of the six gives to the third rope: Yunjin's whole roll of blue tape, the cord off Chaewon's counter,
     the cable of Sakura's pink microphone, Kazuha's left shoe ribbons (she relaces with kitchen string), Eunchae's camera
     strap, and Solar's red sewing thread from the hundred-yen shop; none of the six can tie the first knot and Hyein ties
     it (a weaver's knot, her grandmother's); the rope comes out longer than what went into it; Koromaru moves from the
     gold's foot to the new rope's; four washing lines to four staples in the courtyard walls (Jungwon's idea);
     the whiteboard rule for packing again (say it out loud); Solar puts her three things in one bag; Haechan's duffel was
     the only bag never unpacked; Akihiko leaves on 4/18, Shinjiro takes the ramen shop, Junpei coaches at the riverside;
     the Oka house goes dark and cold in the Moon's Hour; the apron is carried down hand to hand and laid in an unmarked row;
     the red phone rings for the first time and shows SOLAR;
     the last nights follow Packet B's table (dark from 19:42; about six hours on 4/1, nine on 4/8–4/9); the summit has no floor until Chaewon tapes one; the Answer speaks
     each girl's next line before she does and Chaewon beats it by counting out of order; the three re-glazed copies on
     gold strands; the Veil is Haenim's own, blank on the inside, and Haechan pockets it; "about four minutes" of totality;
     the spindle's eye, Hyein wetting the six ends to a point, Jiknyeo seen for a blink; three turns and a pull cord; the sun
     comes down from 61° at about a third of its usual speed and sets at 18:10 on 4/10; no dark on the night of 4/9;
     Kubo is at the shrine torii on 4/10 (as Packet B's walk left him) and Kazuha is the one posted there; Sakai always
     goes on the bridge unless all three were walked; Mitsuko and Bunkichi lie down in the eighth place;
     Hanne plays once, wide, in the field, and Solar carries the viola up;
     what each of the four remembers of his door (a list; a kitchen door; the cold side; a low wall), and that Haechan was
     never on Jungwon's list; Danielle's birthday cake that sank; Jaesang's blank graph paper. */
(() => {
  const E = (window.FEMC_GAME_EVENTS ||= []);
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, then, flag) => (flag ? { t, flag, then: then || [] } : { t, then: then || [] });
  // Copied from story-act5.js (local there): "dating" = on the romance route, or any of that person's kiss flags.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
  const GATE = 'eqx-s6-begun';
  // Mitsuru can be dead from 3/27 (Packet B, dead.mitsuru): every mention of her after that sits behind this.
  const alive = (then, els) => ({ ifFlag: 'dead.mitsuru', then: els || [], else: then });
  // Bari's walks (Packet B, eqx-bari-<id>): walked home, or not.
  const walked = (id, then, els) => ({ ifFlag: 'eqx-bari-' + id, then, else: els || [] });

  /* ── C1 · Fri 4/1/2011 · Theodore ── the Velvet Room: Solar, Theodore, Elizabeth, nobody else, ever */
  E.push({ id: 'eqx-s6-theodore', date: '4/1/2011', slot: 'late', flag: GATE, consumes: false, title: 'your turn',
    place: 'The Velvet Room', time: "The Moon's Hour",
    cast: { solar: 'Solar', theodore: 'Theodore', elizabeth: 'Elizabeth' },
    scene: [
    { place: 'Iwatodai Dorm · Solar’s Room', time: "The Moon's Hour", bg: 'eqx-solar-dormroom-night', music: 'night' },
    N("The dark had come at eighteen minutes to eight and it was still there at midnight. That was new. She lay on top of the covers with the window black and the street lamp on, and counted the hours of it on her fingers the way Haechan did when he thought she wasn't looking. Four and a bit. He was getting better at it."),
    N("The door at the foot of her bed was {!open!}."),
    N("It had been there every night since the eighth of March, shut, with a line of blue under it, and every night she had got up and gone through and drunk a cup of tea that tasted of smoke and oranges. It had never once been open before she touched it. Somebody was standing in it. Straight-backed, in a gray school cardigan too short in the sleeve, with one hand on the frame."),
    T('elizabeth', 'neutral', "I knocked. You didn't hear. I'm told that's permitted, between people who've stood at a well together for a month."),
    T('elizabeth', 'neutral', "Twenty-four nights. You've come back down that hall every one of them smelling of bergamot, and looked at me in the courtyard the next day as if you'd broken a window. I let you. I thought, if she tells me, I shall have to go and look."),
    C(O("I didn't know how to tell you.", [
        T('elizabeth', 'neutral', "No. There isn't a way. *Your brother's back, he's making tea.* I've tried it over to myself. It doesn't improve.")
      ]),
      O("He asked me to say he'd warmed the pot.", [
        T('elizabeth', 'sad', "Twice, I expect. He'd want it said twice."),
        N("Her hand tightened on the frame, and let go.")
      ])),
    T('elizabeth', 'serious', "I'd like to go and look now. I find I can't do it by myself. I've stood outside that door for a quarter of an hour with my hand up. Will you come in ahead of me? You're the guest. It's your Room. I'm only somebody who used to work here."),
    { n: "Solar got up. The boards were cold. She went through first, in her sleep shirt and her socks, and heard the step behind her stop at the sill, and start again.", sfx: 'creak' },
    { place: 'The Velvet Room', time: "The Moon's Hour", bg: 'eqx-velvetroom', music: 'mystery', soft: true },
    N("The Room was as it had been. The velvet, the long table, the high-backed chair. The tall clock at the end with its bare white face."),
    N("He was at the side table with his back to them, doing something careful with a spoon. There were three cups set out."),
    N("It smelled as it had for twenty-four nights: smoke, and orange peel, and under those the dry sweetness of a tin with very little left in it. The lamp was lit. Somebody had pulled the cloth straight, and then, from the look of it, pulled it straight again."),
    T('theodore', 'happy', "Ah. Good evening. Do come in, I've very nearly— one warms the pot. I've warmed it. And I've set out three, which is a new number for me. I've been turning over why."),
    N("He turned round with the pot in both hands. He saw Solar. Then he saw who was behind her. The pot stayed exactly level."),
    T('theodore', 'happy', "Oh. That's why."),
    N("Elizabeth had stopped one step inside the door. She was looking at him the way she'd looked at the rope the day it wouldn't be either thing: with her whole attention, and her chin up, and nothing on her face that she'd decided to have there. Her eyes went over him from the flattened hair to the shoes. They stopped at his hands."),
    N("The backs of them were white. Not pale. White, as far as the cuffs, with the knuckles gone smooth, like hands on a statue that visitors have touched for luck."),
    T('elizabeth', 'neutral', "You've done your buttons up wrong."),
    T('theodore', 'happy', "Have I? I do. You always did them over for me."),
    N("She didn't cross the room. Her fingers moved at her side, once, doing up a button on nothing."),
    T('theodore', 'neutral', "The clock has lost its hands, I'm afraid. I've looked under the table. I look under it every evening, and every evening I'm surprised."),
    T('elizabeth', 'neutral', "They aren't lost."),
    T('theodore', 'happy', "Oh, good. I was certain I'd been careless."),
    T('theodore', 'neutral', "Sister. Before you say anything, and I can see that you've a great deal arranged, might I go first? I never have. I should like to see what it's like."),
    T('theodore', 'neutral', "I've worked it out. I'm slow, you've said so, but I do arrive. I've made this pot twenty-five times. I know because the tin was full and now there are four spoonfuls. And I remember making it once. This once. Every evening I've warmed it twice to be certain, and every evening it has been the first time I ever did."),
    T('theodore', 'neutral', "And I can't taste it. I've been lifting the cup and setting it down. I thought I was being polite."),
    N("He looked down at the pot in his white hands, and smiled at it, the way you'd smile at a dog that had followed you home and couldn't be kept."),
    T('theodore', 'happy', "Somebody asked for me. I told our guest. It's still the nicest thing that has ever happened to me. I shan't have anyone sorry for it, least of all whoever it was."),
    N("Elizabeth's breath went in."),
    T('elizabeth', 'sad', "It was once. In a courtyard, in the first week, at about four in the afternoon. I'd been holding a door for three days and I thought, he'd have known what to do with his hands. That was all. I didn't say it. I didn't know you only had to think it."),
    T('theodore', 'happy', "I'd have known nothing of the kind. I'd have dropped something."),
    T('elizabeth', 'sad', "Yes. You would."),
    N("It came out of her like a cough. For a moment she stood with the back of her wrist pressed to her mouth, the wrist with a red word on it going brown, and her shoulders shook, and it was laughing. Solar had seen her delighted by a vending machine and a ladder and a pigeon. She had never once heard her laugh."),
    T('theodore', 'neutral', "There's a difficulty, though, and you'll have seen it before I did. A thing that's asked for and handed over isn't the thing that went. I held a door in December. I remember that perfectly. It was the only time in my life I was quite sure where to stand."),
    T('theodore', 'neutral', "I don't believe I came back from it. I believe I was sent for, and something very obliging made up the order."),
    T('theodore', 'happy', "It did it nicely. I'd like that noted. It got the cuffs right."),
    C(O("(Stand beside her.)", [
        N("Solar went and stood at Elizabeth's shoulder, on the side away from the door. Elizabeth didn't look round. Her weight came over, by perhaps an inch.")
      ]),
      O("Theodore. You don't have to be brave about it.", [
        T('theodore', 'happy', "I'm not, I assure you. I've never managed it. I'm only being exact, and hoping it will do instead.")
      ])),
    T('theodore', 'neutral', "You were very good about the tea. Twenty-four cups, and you never once told me it was the same cup."),
    T('solar', 'neutral', "It was good tea."),
    T('theodore', 'happy', "It was the same tea. But you finished every one. I looked."),
    { n: "He put the pot down. He went to the high-backed chair, and from the seat of it, where it had been lying all these weeks under the edge of the cloth, he lifted a book. Blue boards. The corners square, unbumped. He had never been allowed to carry it far.", sfx: 'set-down' },
    T('theodore', 'neutral', "Mine. You'll say you have one. You have. But yours is full, and you've been holding it against your chest since the winter as if somebody might ask for it back. Mine has room in it. I was never brought anybody interesting."),
    N("He held it out across the table in both hands. The white had come past his cuffs. It showed at his collar now, a clean line under the jaw."),
    T('theodore', 'happy', "{_Your turn_} to keep the door."),
    N("Elizabeth looked at the book. She looked at him."),
    T('elizabeth', 'serious', "You know what you're asking. If I take that, I've stopped. I shall have to stop wanting you in this room. Out loud, where it can hear. There's nothing else that lets go of you."),
    T('theodore', 'happy', "I know. I did say I arrive."),
    T('theodore', 'neutral', "May I sit? I never have, with you here. I've wanted to for years."),
    T('elizabeth', 'sad', "...{.Sit down, Theo.}."),
    N("He sat. Not in the high-backed chair; in the small one by the side table, with his knees together and his coat tails tucked, a tall young man folding himself up like a ruler. He let out a breath. It was the first one Solar had heard him take."),
    T('theodore', 'happy', "It's lower than I'd supposed. One sees the underside of the lamp."),
    T('elizabeth', 'sad', "You may put your feet up as well, if you like. I shan't tell anyone."),
    N("He considered it, with real interest, and didn't. He crossed his ankles."),
    { n: "Elizabeth crossed the Room. It took her nine steps and she counted them; Solar saw her lips move. She took the book out of his hands without touching his fingers. She was very careful about that. Then she put it under her arm, and stood up straight, and spoke to the ceiling, clearly, as one speaks to a clerk.", sfx: 'steps-carpet' },
    T('elizabeth', 'serious', "I don't ask for him. I did, once, and I take it back. He held a door on the twenty-first of December and he did it well and that was the end of his shift. I'd like the record to show I said so."),
    N("Nothing happened. The velvet didn't stir. Theodore reached for the pot."),
    T('theodore', 'happy', "There. That's done. You'll have a cup first, though. Both of you. I warmed it twice."),
    // CG: eqx-s6-theodore-chair — the Velvet Room, deep blue: a tall silver-haired young man in a bellhop's coat seated on a small chair at a side table, bone-white from hair to shoes, smiling, a teapot tilted in his hand over the third of three cups, the stream of tea standing unbroken between spout and cup like a twist of amber glass; a young woman in a gray school cardigan over blue beside him with a blue book under one arm and her other hand raised, not touching; a girl at her shoulder; a tall clock behind with no hands. Equinox style.
    { cg: 'eqx-s6-theodore-chair' }, // art wired Dec 18
    { n: "He poured the first. He poured the second. He tilted the pot over the third, the one nearest his sister, and the tea came out of the spout in a thin brown rope and reached for the cup.", sfx: 'clink' },
    N("It didn't arrive."),
    N("It stood. A twist of amber between the spout and the china, as still as glass, with the lamp shining through it. His wrist held the angle. His head was bent a little, attending, and he was smiling at the cup, pleased, as if it were about to be exactly full."),
    N("The white went up his face like milk into tea. His hair had always been that color. It reached it and there was no line."),
    N("Elizabeth's free hand had come up. It hung in the air a hand's width from his shoulder. Solar watched her keep it there. She knew what happened when you touched them; she'd swept a monk off a bar stool with Chaewon's dustpan. So did Elizabeth. The hand stayed up for a long time, and then it went into her cardigan pocket, and came out with something in it."),
    N("Two clock hands. Black, thin, one long and one short. She laid them on the cloth beside his saucer, side by side, pointing nowhere."),
    T('elizabeth', 'neutral', "You may have these back. You were always asking me the time."),
    N("She picked up the first cup and drank it. All of it, standing, without a pause, like medicine. Her eyes watered."),
    T('elizabeth', 'sad', "Seven sugars. He counted. I can taste every one."),
    N("She set the cup back in its saucer and turned the handle to the right, as he had always turned them. Then she stood with her hand on the back of the small chair. Not on him. On the wood, an inch from his collar."),
    T('elizabeth', 'neutral', "He was a dreadful attendant. He told the guests everything. He once apologized to a door."),
    T('elizabeth', 'sad', "I should like it known that I'd have had no other."),
    C(O("(Drink the second cup.)", [
        { n: "It was perfect. It had been perfect twenty-four times. She drank it anyway, to the leaves, because he'd poured it, and set the cup back in the ring it had left on the cloth.", sfx: 'clink' },
        T('elizabeth', 'neutral', "Thank you. He'd have looked to see if you finished.")
      ]),
      O("(Leave it where he poured it.)", [
        N("She left it. It steamed beside the one that would never be filled, a small ordinary cup of tea going cold at the proper speed."),
        T('elizabeth', 'neutral', "Yes. Let him have got one right and nobody spoil it.")
      ])),
    { cg: null },
    N("At the door Elizabeth stopped and turned and took the whole Room in, once, the way you look round a house before you lock it for the season. The chair at the head of the table. The clock with no hands. The young man at the side table, pouring."),
    T('elizabeth', 'neutral', "I shan't be back. I want you to hear me say that as well. There are two of you and I'd like a witness for each."),
    { n: "She drew the door to. She did it with one hand, the book under the other arm, and it went the whole way, and at the end of its travel there was a small sound, a tongue finding a groove.", sfx: 'door-close' },
    N("It stayed shut. She stood and waited for it to come back at her. It didn't."),
    { place: 'Iwatodai Dorm · Solar’s Room', time: "The Moon's Hour", bg: 'eqx-solar-dormroom-night', music: 'night', soft: true },
    N("There was a wall at the foot of the bed. Wallpaper, a skirting board, the mark where a poster had been. Elizabeth put her palm flat on it and took it away again and looked at her palm."),
    T('elizabeth', 'neutral', "I asked you for that a year ago. A door that closes properly."),
    N("She didn't say anything else. She went out by the ordinary door, into the hall, in her borrowed cardigan, with a book under her arm that had room in it. On the stairs somebody said *oh— hello?* in Fuuka's voice, and Elizabeth's answered, perfectly composed, that she had only been seeing somebody off."),
    N("Solar lay down again. The window was black. It stayed black until a quarter to two, longer than it ever had, and she was awake for all of it."),
    { flag: 'eqx-s6-theo-gone' }
  ] });

  /* ── C2 · Sat 4/2/2011 · OPERATION 4 · the Clerk of Answers ── the Still Hour, ↑80; behind it the gold ends */
  E.push({ id: 'eqx-s6-0402', date: '4/2/2011', slot: 'evening', flag: GATE, consumes: true, title: 'granted',
    place: 'Gekkoukan High · Courtyard', time: 'The Still Hour',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', haechan: 'Haechan', fuuka: 'Fuuka', elizabeth: 'Elizabeth' },
    scene: [
    // BG: eqx-courtyard-seam (Packet A's): the courtyard with the rope going up into a seam in the sky.
    { place: 'Gekkoukan High · Courtyard', time: 'Evening', bg: 'eqx-s6-courtyard-rope', music: 'tension' }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    N("Elizabeth was on her folding chair under the persimmon with two books. One was on her knee, shut. The other was under her arm, and she kept it there while she drank barley tea out of the flask lid with the hand that was left, which took some managing. She nodded to Solar across the courtyard. Solar nodded back. That was all either of them did about last night."),
    N("The board in the command room had said EIGHTY in capitals for five days, and under it, in Fuuka's small round hand, *something is stamping.*"),
    T('fuuka', 'neutral', "It's still going. I've had it in my ears since Monday. Thump. Thump. Thump. It doesn't speed up and it doesn't slow down, and every time it lands, somebody in town gets a little quieter. I've stopped being able to tell which is which."),
    T('fuuka', 'sad', "The whole Hall goes up to it. Every room on every floor has a chute. Whatever's on eighty, it's where the paper ends up."),
    T('haechan', 'neutral', "So it's the office. We've done the theater, the pond and the garden center, and now we're going to fight the office."),
    N("He had his jacket zipped and his hands in the pockets. He'd been coming up the rope since the twentieth, third from the back, and complaining about it in a level voice the whole way, and nobody had once had to wait for him."),
    N("Chaewon stood at the well's lip with her hands empty and looked at them, one face after another. She didn't need anything to press. Her thumb moved against her forefinger anyway."),
    T('chaewon', 'neutral', "Six in."),
    N("She looked at Haechan, and at the place where he stood, a pace off the end of the line and a little behind it."),
    T('chaewon', 'neutral', "And him. I'm not putting him in the number. He doesn't stay where I count him."),
    T('haechan', 'smirk', "I've been called worse by door staff."),
    T('sakura', 'neutral', "For the tape. Saturday the second. We're going to the top floor, where the complaints go. I've a complaint."),
    N("The dog got up off the foot of the rope to let them on. He did it every night, stiffly, with a sigh, and lay down again in exactly the same place the moment the last shoe had left the stone."),
    T('elizabeth', 'neutral', "If there should be a door up there, I'd be obliged if somebody would describe it to me. Not the color. The hinges."),
    T('yunjin', 'neutral', "If there's a door up there I'm going to be so annoyed."),
    { place: 'The Sky · The Answering Hall', time: 'The Still Hour', bg: 'eqx-sky-hall', music: 'darkhour', soft: true }, // art: eqx-sky-hall (Act VI art, wired Dec 18)
    { n: "The light went up at six and they went up with it. Past the stage, a plywood rectangle with six blue crosses on it and dust. Past the water. Past the garden, where the beds had been dug over and one stem stood in the middle with six heads on it, and a dark stalk leaning in beside. Then the Hall, and the paper.", sfx: 'steps-concrete' },
    N("It fell all the time there. Slips the size of a hand, white, stamped, coming down past the rope in a slow steady drift from somewhere above, so that climbing through the Hall was like climbing through the inside of a snow globe that somebody was holding still. One stuck to Solar's sleeve. *Let him not hurt in the mornings.* A woman's hand, in pencil. Across it, in a vermilion block: GRANTED. She peeled it off and let it go on down."),
    N("At sixty-one the rope passed the wall of drawers. Green stone, a brass pull on each, and a name. Haechan put two fingers out as he went by and tapped one, in passing, as you'd knock on the door of a friend who was never in."),
    T('haechan', 'neutral', "Still empty. I check."),
    T('eunchae', 'neutral', "Doesn't that bother you?"),
    T('haechan', 'neutral', "It's the only drawer in the building nobody's been through. I'm thinking of keeping socks in it."),
    T('sakura', 'neutral', "Sixty-eight. Seventy. For the listeners at home, the rooms have stopped having people in them. Seventy-one's a nursery with the mobile going round. Seventy-three's a kitchen table and one chair pulled out. They've all got the light on."),
    T('kazuha', 'neutral', "Don't read them."),
    T('sakura', 'neutral', "I'm not reading them. I'm describing the wallpaper."),
    N("They stopped at seventy-five, on one of the old landings, because Kazuha's calves had started to jump. There was room for four to sit. The other three stood on the rope with an arm through it. A bottle of water went along the line and came back with a mouthful in it. That was Chaewon's; she had counted the swallows."),
    T('kazuha', 'neutral', "Two minutes. I'm fine. They only do it when I stop."),
    T('chaewon', 'neutral', "Then you get two minutes. I'm timing them. Sit down properly."),
    { n: "Under all of it, steady, there was the other thing. It came down the stone into the soles of their feet. Thump. Solar found she had been climbing to it for ten floors, a hand to every stroke, and she made herself go off the beat.", sfx: 'thud' },
    N("Above the paper, a long way above, where the Hall's ceiling ought to have been, something hung in the white. Solar had seen it on Monday and taken it for a cloud. It wasn't a cloud. It was a shaft. Pale, upright, as thick as the clock tower, narrowing at both ends, with the sky wound on it in a few loose turns like the last of the thread on a bobbin. It wasn't moving. She had the idea, looking at it, that it was supposed to be."),
    // BG: eqx-sky-registry — The Sky ↑80: a vast bone-white registry hall under open sky, pigeonhole shelves to the vanishing point stuffed with paper slips, a high clerk's desk at its center under a brass chute mouth, stamped slips drifting down like snow; behind the desk a tall open arch with nothing beyond it but white, and standing in the arch the top end of a golden rope, frayed like a brush, tied to nothing. Equinox style, white, never gold in the architecture.
    { place: 'The Sky · ↑80', time: 'The Still Hour', bg: 'eqx-s6-hall-court', music: 'eerie', soft: true }, // art: eqx-s6-hall-court (Act VI art, wired Dec 18)
    N("Eighty was one room."),
    N("It was the size of the station concourse and it was made of shelves. Pigeonholes, floor to a ceiling that wasn't there, each one stuffed with slips, and between the shelves, aisles, and at the end of every aisle the same desk. One desk. However they turned, it was in front of them: high, slant-topped, the kind you stand at, with a brass mouth in the air above it that the paper came out of."),
    N("Something stood at the desk. It had a robe on, white, with sleeves that hung to the floor, and a tall stiff hat, and where the face went there was a slip of paper pinned, blank. It had a good many arms. Solar counted as far as nine and lost them. They worked in order, without hurry: one took a slip from the brass mouth, one smoothed it, one inked the block, one brought it down."),
    N("Thump."),
    N("And one let the slip go, over the edge of the desk, into the drift."),
    T('eunchae', 'neutral', "It's not even looking at them."),
    T('yunjin', 'serious', "It doesn't need to. It's not checking anything. There isn't a no in the drawer."),
    N("The slips had a smell. She hadn't expected that. Warm paper, and ink, and under them something sweet and close, like a room where a person has been asleep with the window shut."),
    T('fuuka', 'sad', "I'm losing you. There's so much paper in the way. Every one of them is somebody talking. Please keep saying things."),
    N("Chaewon had gone a step forward. Her eyes were on the block. Solar knew that look; she'd worn it in a nightclub doorway for a year. Chaewon was counting the stamps, and losing, and her lips had gone white with it."),
    T('chaewon', 'serious', "Forty a minute. No. It did two while I said forty. It's stamping them before they come out. Look at the mouth. It's stamping them before anybody's finished asking."),
    { n: "It was true. The arm with the block came down on bare wood, thump, and lifted, and the slip arrived under where it had been, already red.", sfx: 'thud' },
    N("A slip came out of the brass mouth and didn't fall. It slid across the slant of the desk, slowly, the way a note is pushed across a counter, and stopped at the edge nearest Solar."),
    N("It was her handwriting. The round careless one, the one she'd had in a narrow room with pink curtains. *I'd like to stop now.*"),
    N("She hadn't thought it. She stood there and looked for it in herself, honestly, the way you check a pocket, and it wasn't there. It would have been. Tomorrow, or on the stairs tonight with her calves burning. It had been answered before she'd got round to wanting it."),
    N("{!GRANTED!}."),
    N("Her legs went warm. That was how it took you. Not sleep; a hand on the back of each knee, kind, saying *sit*. The rope was a long way behind her and didn't matter. She could see her own fingers on the edge of the desk and the nails had no color in them."),
    C(O("(Tear it in half.)", [
        { n: "It tore like any paper. She put the halves together and tore them again. The warmth went out of her knees so fast that she staggered, and Yunjin's hand was already under her elbow, on her right, where it always was.", sfx: 'page' },
        T('yunjin', 'serious', "There she is. Don't read your own either.")
      ]),
      O("No, thank you.", [
        N("She said it to the blank slip where its face went, politely, as you would to a waiter. Nothing in the robe heard. So she picked the paper up, and turned it over, and laid it on the desk face down, the way they'd turned the bowls in a house on the river street."),
        N("The warmth went out of her knees. Yunjin's hand was already under her elbow, on her right, where it always was."),
        T('yunjin', 'serious', "There she is. Don't read your own either.")
      ])),
    N("More were coming. Five slips, side by side, sliding down the slant toward five girls; and a sixth after them, slower, that stopped in front of the place where Haechan was standing and had nothing written on it at all."),
    T('haechan', 'neutral', "Huh. It's got a form for me. It's just got nothing to put on it."),
    N("He picked it up, looked at both sides, folded it in four and put it in his back pocket."),
    T('haechan', 'neutral', "Receipt."),
    T('sakura', 'serious', "Mine says I can stop talking. It's in my writing. It says please. I didn't write that. I don't say please."),
    T('kazuha', 'neutral', "Mine says somebody else will stand at the end."),
    T('eunchae', 'sad', "Mine's got my mom's phone number on it. Just the number."),
    T('chaewon', 'neutral', "Mine says the number's right. It doesn't say what the number is. There's a box, and the box is empty."),
    N("Yunjin hadn't picked hers up. She had put her foot on it. She stood on it with her whole weight, like a man standing on a bill in the street until nobody's looking."),
    T('yunjin', 'serious', "Mine can stay on the floor."),
    N("Eunchae sat down. She did it neatly, cross-legged, in the aisle, with the slip in her lap and her thumb moving over the digits. The color was going out of her fingernails as Solar watched."),
    T('kazuha', 'serious', "{^Up. Eunchae. Up, now.^} I'm not asking."),
    N("She got her under both arms and lifted, as you lift a child out of a bath. The slip fell. Eunchae looked at her own hand for a moment as if it were somebody else's, and then she put it in her mouth and bit it."),
    T('eunchae', 'sad', "I'm here. I'm here. I wanted to ring her so badly, and I've never wanted it less."),
    N("The thing at the desk had stopped. All its arms, at once, with a slip half lifted in one and the block raised in another. Slowly, like a man who has been told there's somebody at the counter, it turned the pinned paper of its face toward the six of them."),
    { n: "One arm came up. It stamped its own face.", sfx: 'thud' },
    N("GRANTED. In red, across the blank, a little crooked. Whatever they had come up here for, it had just given them."),
    N("The arm with the block was rising over them. Not one block now. The sleeves had opened, all of them, and in every hand there was a stamp, wood and brass, the size of a fist, the size of a head, the size of the desk. On the face of each, back to front, the same seven letters."),
    T('chaewon', 'serious', "Six. Count off. It can stamp as fast as it likes. It can't stamp what we haven't asked for."),
    T('yunjin', 'serious', "On me. Sol, middle. Nobody want anything for ten minutes."),
    T('haechan', 'smirk', "Easy. I've had the practice."),
    { battle: { id: 'eqx-s6-0402', op: 'eqx-s6-0402', kind: 'operation', title: 'The Still Hour · The Clerk of Answers', desc: 'A desk at the top of everything, and something at it with a stamp in every hand. It has never once said no.', forced: true } }, // NEEDS: op eqx-s6-0402 (The Clerk of Answers, Lv 72; second form: the Clerk comes apart into the stamps)
    { place: 'The Sky · ↑80', time: 'The Still Hour', bg: 'eqx-s6-hall-court', music: 'tender', soft: true }, // art: eqx-s6-hall-court (Act VI art, wired Dec 18)
    N("At the end there hadn't been anything in the robe. It had come apart at the shoulders, sleeve from sleeve, and each arm had gone on for a while by itself, a stamp hopping across the floor on its own handle, bringing itself down on tile, on shelf, on Sakura's shoe. GRANTED. GRANTED. Kazuha had put her heel through the last one."),
    N("They lay where they'd stopped. Thirty, forty wooden blocks, split down the grain, and in the split of each a little spill of white, fine as table salt. The robe was a heap. The hat had rolled under the desk. The brass mouth hung in the air above with nothing coming out of it, and for the first time since Monday, Fuuka's voice in their ears had no thump under it."),
    T('fuuka', 'happy', "It's stopped. Oh, it's stopped. You can't hear what I can hear, there's— people are coughing. In town. Somebody's just dropped a plate and sworn. I've never been so pleased to hear anybody swear."),
    T('sakura', 'neutral', "And that's the Clerk. Final score, I make it six and a bit to nil. I'd like it on the record that I called that whole fight and nobody finished a sentence for me."),
    N("Chaewon went along the line of them and looked at their hands. Palms up, and then the backs. Eunchae's nails had their pink again. Sakura had a red word across the toe of her left shoe, back to front, and she was turning her foot to admire it."),
    T('sakura', 'neutral', "I'm keeping the shoe. I've been granted. It doesn't say what."),
    { n: "Haechan had picked up one of the blocks, a small one, and was reading its face in the palm of his hand. He smelled it. He put it down on the desk, on the slant, and it slid off, and he let it.", sfx: 'set-down' },
    T('haechan', 'neutral', "Smells like the post office."),
    N("Kazuha crouched at the edge of the drift. She didn't look at Sakura. She took one slip off the top, with two fingers, and held it out behind her without turning round."),
    T('kazuha', 'neutral', "One. Since it's finished. Read it out, so somebody has."),
    T('sakura', 'neutral', "*Let the bus be late.* That's all of it. Somebody asked for a late bus, and they've had one for a month."),
    N("She folded it small and put it inside the case of the dictaphone, behind the tape."),
    N("The slips had stopped falling. The last of them were settling on the floor of the aisles like the end of a snowfall, and there was no more coming behind."),
    N("Eunchae had her camera up. She wasn't pointing it at the desk. She was pointing it past the desk, at the back wall, where the shelves parted round a tall arch with no door in it."),
    T('eunchae', 'neutral', "Unnie. There's the rope."),
    N("They'd climbed it for three weeks. They had come up through the floor of this room on it not an hour ago, and it had gone on, behind the desk, through the arch. Solar walked round the heap of the robe and under the brass mouth and stood in the archway."),
    N("There wasn't an {_eighty-one_}."),
    N("There was white. The same white as everywhere, with no shelves in it and no floor, and the golden rope going up into it from the threshold at her feet, as thick as her wrist, taut, warm. It went up about the height of a house."),
    N("And stopped."),
    N("It didn't go into anything. It wasn't tied to a beam, or a hook, or a hand. It ended, in the open air, in a fray. The strands came apart at the top and stood out in a bright stiff brush, each one separate, like the head of a paintbrush held upright; and above the brush there was a length of nothing, and above the nothing, far up, the pale shaft with the sky wound loosely on it, not turning."),
    N("Round the last sound inch of the gold, just under where it frayed, something small was knotted. Pink. A ribbon, tied by somebody with no time to do it properly."),
    T('solar', 'neutral', "That's mine. I tied that at the bottom."),
    T('eunchae', 'neutral', "Can I take it? The knot. It's the only bad knot in the whole sky."),
    T('solar', 'neutral', "I was being chased."),
    T('eunchae', 'happy', "I know. You can tell."),
    T('yunjin', 'neutral', "Yeah. I think this is the bottom."),
    N("She'd come up beside her, on the right, with her hood back. She looked at the fray for a while. Then she laughed, once, without much in it."),
    T('yunjin', 'neutral', "All year. Everybody in that town looking up at this thing like it was let down from somewhere. It wasn't hanging off anything. Somebody paid it out and let go of the end."),
    T('kazuha', 'sad', "Then {!what's holding it up!}?"),
    T('chaewon', 'neutral', "Us. We've been climbing it. I think it stays up because people do."),
    N("Kazuha put her palm flat on the gold, level with her face, the way you feel a wall for a pipe. She kept it there."),
    T('kazuha', 'neutral', "It's warm all the way to the end. I thought it would go cold where it stopped."),
    T('sakura', 'neutral', "For the tape. The rope is one house tall, and then there's a ribbon, and then there's the rest of the sky. I'd put the rest of the sky at quite a lot."),
    N("Nobody answered that. Haechan had come to the arch last. He stood in it with one shoulder on the stone and looked up, not at the fray; past it, at the shaft, for longer than he looked at most things."),
    T('haechan', 'neutral', "That's meant to go round."),
    T('solar', 'neutral', "How do you know?"),
    T('haechan', 'neutral', "I don't. Same way I know which side of the bed. It's meant to go round, and it's stopped, and it's about a mile further than we've got rope."),
    C(O("(Put your hand up toward it.)", [
        N("She stood on her toes on the threshold and reached, like an idiot, like a child after a kite. There was a house's height of rope and then a great deal of sky. Her shadow went out behind her across the floor of the registry, long, over the split blocks. Five girls were standing in it."),
        T('yunjin', 'neutral', "Not tonight, wifey. You'd need a ladder made of ladders.")
      ]),
      O("(Leave the ribbon where it is.)", [
        N("She touched it. One finger. The knot was as bad as she remembered. She left it."),
        T('yunjin', 'neutral', "Good. I want to know where the end is. I've never known where the end was before.")
      ])),
    T('fuuka', 'neutral', "There's nothing above you. I'm sorry. I've looked and looked. There's something a long way up, like a wheel that isn't going round, but there's no floor, there's no stair. There's nothing to stand on."),
    T('chaewon', 'neutral', "Then we need more rope."),
    T('sakura', 'neutral', "We haven't got any rope."),
    N("Chaewon didn't answer. She was looking at the cord on her own wrist. Beside her Eunchae had let the camera down, and was holding it by the strap, and had gone quite still, with her eyes on the strap, the way you go still when a word you've been hunting all week walks into your mouth."),
    N("Going down, the rooms off the Hall still had their lights on. Seventy-three had its kitchen table and its one chair pulled out. But in seventy-one the mobile over the cot had stopped going round. It hung, and swung a little when the rope went past."),
    N("They went down in the last of the white hour, through a Hall where nothing fell. At the well's lip Chaewon touched each of them on the sleeve as their feet found the stone. She said the number. She looked at Haechan, who was already walking away toward the gate with his hands in his pockets, and didn't say anything about him at all."),
    T('chaewon', 'neutral', "Six out."),
    T('elizabeth', 'neutral', "Well? Was there a door?"),
    T('yunjin', 'neutral', "No. There's an end."),
    T('elizabeth', 'happy', "An end! How refreshing. I've not been shown one of those in years. I shall want it described to me in full, when you've slept."),
    { flag: ['eqx-s6-clerk', 'eqx-s6-gold-ends'] }
  ] });

  /* ── C3 · Sun 4/3/2011 (new moon) · named ── Elizabeth corrects herself */
  E.push({ id: 'eqx-s6-named', date: '4/3/2011', slot: 'evening', flag: GATE, consumes: false, title: 'the wrong way round',
    place: 'Gekkoukan High · Courtyard', time: 'Evening',
    cast: { solar: 'Solar', elizabeth: 'Elizabeth', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'Evening', bg: 'eqx-s6-courtyard-rope', music: 'mystery' }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    N("She'd asked for all six. She had written it on a card, in the slanting hand, and left it on the dorm's front step under a stone: *The courtyard, at five. The six of you. I have been wrong about something and I should like to be put right in front of everyone it concerns.*"),
    N("So they sat on the flagstones in the white noon of five o'clock, in a half ring, with the well behind them and the dog across the rope's foot. Elizabeth stayed standing. She had both books. She set her own down on the folding chair, open, and kept her brother's under her arm."),
    N("Sakura had the dictaphone on the stone between her feet with the red light on. Kazuha sat on her heels. Chaewon had counted them in at the gate, under her breath, and counted again once they were down, as you check a pocket for keys. Yunjin had brought six cans from the machine and put one in front of each of them, and a seventh on the well's lip, where it stood sweating with nobody near it."),
    T('sakura', 'neutral', "For the tape: we've been summoned. By card. I've never been summoned by card. I'd like it noted that I came willingly and that I'm frightened."),
    T('elizabeth', 'neutral', "Do keep that running. I'd prefer it. I've been wrong in a book for eight months, and I should like to be right somewhere it can't be rubbed out."),
    T('elizabeth', 'neutral', "In August I told this young lady that something was making rope out of people. I'd seen three lives laid alongside one another in her, and in each of you, twisted, and I said: there, that's what the bridge has done. I was rather pleased with it. I wrote it down."),
    T('elizabeth', 'serious', "I had it the {_wrong way round_}."),
    { n: "She turned a page of the book on the chair with one finger, without looking.", sfx: 'page' },
    T('elizabeth', 'neutral', "I've been up your rope. Not far; I'm a poor climber and I was asked to mind the bottom. But I went to the first landing on Thursday while the dog watched the door for me, and I looked at the six of you coming down. From below. One isn't often below people."),
    T('elizabeth', 'neutral', "A thing that has been braided has an end where it starts. You can find it. You can put your nail in and say, here, this is where somebody took three and made one. I looked for that in you all summer. I assumed the night on the bridge was it."),
    T('elizabeth', 'serious', "It isn't there. There's no beginning in any of you. The bridge didn't braid you. It pulled, on the twenty-sixth of June, hard, to see what it had hold of; and what it had hold of didn't come apart. That was all that happened. It found you were tied already."),
    N("Nobody moved. Kazuha had her hands flat on her thighs. She was looking past Elizabeth's shoulder at the rope, where it came up out of the stone, gold, as thick as a wrist."),
    T('yunjin', 'neutral', "So nobody did it to us."),
    T('elizabeth', 'neutral', "Nobody did it to you. I'm sorry. I know it's easier when somebody has."),
    N("Yunjin laughed, once, down her nose, and opened her can."),
    T('chaewon', 'neutral', "Tied by what?"),
    T('elizabeth', 'neutral', "I don't know. I'd hoped you might."),
    N("Chaewon looked at her hands. Sakura looked at Chaewon. Nobody had it. Solar watched it go round the half ring, that small blank, like a plate nobody would take the last thing from."),
    T('elizabeth', 'neutral', "I can tell you what it wasn't. I've a book for that. Everything that's ever been asked for in this town is in it somewhere, and since March a great deal that's been answered. Your mothers' backs. A boy's hands. A monk's family at a corner table."),
    T('elizabeth', 'serious', "You're not in it. I've looked under every letter. Nobody prayed for you. Nobody wished for six girls, or lit anything, or left a coin. Nobody asked. You weren't sent for and you weren't sent."),
    T('elizabeth', 'neutral', "I think you were here {!before there was anyone to ask!}."),
    T('sakura', 'neutral', "Not even once? Somebody must have. I was a very wanted baby. There are photographs."),
    T('elizabeth', 'neutral', "You, singly, yes. Pages of you. Your mother is in here eleven times and nine of them are your name. It's the six I can't find. Nobody ever asked for you to be together."),
    T('sakura', 'neutral', "{.Oh.}."),
    N("She looked down the half ring. She looked for longer than she usually let herself look at anything without talking over it."),
    T('sakura', 'sad', "Then how come it's the only thing I ever got right."),
    N("It was very quiet. The persimmon had no wind in it. Under the tree, in the straight-down shade, Eunchae had drawn her knees up and put her arms round them."),
    T('eunchae', 'neutral', "That sounds lonely."),
    T('elizabeth', 'neutral', "Does it? I thought so too, on Thursday. I've revised it. Everything in my book is something somebody needed. I've never once had a guest who was simply the case."),
    C(O("So what are we?", [
        T('elizabeth', 'neutral', "Six. I've been writing *the five, and my guest* in the margins since July. I went through on Friday night and corrected every one. It took until four. I had a great deal of night to do it in."),
        T('elizabeth', 'happy', "Beyond that I haven't a word. I'm not certain it's my place to have one. One doesn't name the people who were in the house when one arrived.")
      ]),
      O("(Say nothing. Let her finish.)", [
        N("She kept still. Elizabeth's eyes came to her and stayed, grateful, and a little amused."),
        T('elizabeth', 'neutral', "Six. That's as far as I've got, and I should say so before somebody asks. I've been writing *the five, and my guest* in the margins since July. I went through on Friday night and corrected every one."),
        T('elizabeth', 'happy', "Beyond that I haven't a word. One doesn't name the people who were in the house when one arrived.")
      ])),
    N("Chaewon had the counter out. She looked into the window of it. Then she held it up, turned round, so that Elizabeth could read the number."),
    T('chaewon', 'neutral', "It said that in July. I thought it was broken. I had the glass replaced."),
    T('elizabeth', 'happy', "Then you were ahead of me by a season, and you paid for the privilege. I do apologize."),
    T('sakura', 'neutral', "And him?"),
    N("She didn't say who. She tipped her head toward the gate, where nobody was."),
    T('elizabeth', 'neutral', "Not in it either. I didn't expect him to be. I should think he'd have walked off the page."),
    T('elizabeth', 'neutral', "There's a calendar in your laundry room with a cat on it. I looked at today. Tonight the moon stands directly beside the sun, in front of everybody, and nobody will be able to see either one. It's printed there as a small black dot. I thought that was a very great deal to put in a dot."),
    N("She took the book up off the chair. She held it open against her forearm, toward them, and turned to a page near the back."),
    N("It was blank. Cream paper, a little foxed at the edge, and at the foot of it a number in the corner, the way a page has a number whether there's anything on it or not."),
    T('elizabeth', 'neutral', "Every door I've ever been shown is drawn in here. It's how one learns them. Hinges, the swing, which way the latch faces. This one has had its page since before I could read, and I was told when I was small that I wasn't to draw on it, and that I'd know why when I saw the door."),
    T('elizabeth', 'sad', "I haven't seen it. But I've spent a month in a courtyard with the people who came through it."),
    N("She had a pencil. It had been behind her ear the whole time."),
    T('elizabeth', 'neutral', "I could ask you. Each of you. What it looked like. I've wanted to since the fourteenth of March, when I heard six of you come down a rope arguing about stairs."),
    T('kazuha', 'neutral', "It was a shore."),
    T('sakura', 'neutral', "Roof."),
    T('chaewon', 'neutral', "A room with tape on the boards."),
    T('eunchae', 'neutral', "I only ever see the stairs up to it."),
    T('yunjin', 'neutral', "People in a line. That's not a door."),
    N("They'd said it fast, one on top of another, like a register. Then all five looked at Solar. She had her mouth open. She had what she'd had on a plywood stage, and no more: a place to stand, and warmth on every side, and the back of her neck going cool."),
    T('solar', 'neutral', "I never saw a door. I think I was what was on the other side of it."),
    { n: "Elizabeth looked at the page. The pencil was an inch off the paper. It stayed there while the clock tower counted five, late, to an empty school.", sfx: 'bong' },
    N("She put it back behind her ear."),
    T('elizabeth', 'neutral', "No. I'd have six doors, and not one of them it. And I'd look at them every evening and be quite sure I knew."),
    T('elizabeth', 'happy', "I'm keeping a door that won't open or close. I find I can also keep a page with nothing on it. It's the same skill. My brother would have been dreadful at it."),
    N("She laid her hand flat on the other book, the one under her arm, as you'd touch a sleeping animal to see that it was breathing."),
    T('eunchae', 'neutral', "Is that his?"),
    T('elizabeth', 'neutral', "It is. It has room in it. I haven't written a word. I keep opening it and finding I'd rather he had written the next line himself."),
    T('eunchae', 'sad', "You could just carry it for a while."),
    T('elizabeth', 'neutral', "That is what I'm doing. Thank you. I hadn't known there was a name for it."),
    { n: "She shut the book. The clap of it sent the dog's ears back. He looked round at her, and then at the six of them on the stones, one at a time, left to right, the way Chaewon did; and put his chin down again across the rope.", sfx: 'book-close' },
    N("Nobody got up. It wasn't decided. The cans were finished, and the seventh still stood on the well's lip, and somebody would have had to be the first to stand; none of them wanted to be the one who made it five."),
    T('kazuha', 'neutral', "My knees have gone."),
    T('yunjin', 'neutral', "Sit on your jacket. We're not in a hurry. Nothing in this town is in a hurry."),
    { n: "So they were still there at eighteen minutes to eight, when the dark came. It came all at once, as it did now, a shutter, and the street lamps along the school wall woke one after another. Solar looked up without meaning to.", sfx: 'switch' },
    N("There was nothing in it. No disc, no edge of light, no paring. A sky as black as a held breath, and somewhere in the middle of it, by all accounts, the two of them, side by side."),
    N("The seventh can was gone from the well's lip. None of them had heard anybody come for it."),
    T('yunjin', 'neutral', "Well. That's as private as it gets."),
    { flag: 'eqx-s6-named' }
  ] });

  /* ── C4 · Mon 4/4/2011 · the braiding ── the third rope, out of what they have */
  E.push({ id: 'eqx-s6-braiding', date: '4/4/2011', slot: 'evening', flag: GATE, consumes: true, title: 'what we have',
    place: 'Gekkoukan High · Courtyard', time: 'Evening',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', hyein: 'Hyein', hanni: 'Hanni', junpei: 'Junpei', yukari: 'Yukari', akihiko: 'Akihiko', mitsuru: 'Mitsuru', ken: 'Ken', fuuka: 'Fuuka', haechan: 'Haechan', chenle: 'Chenle', shinjiro: 'Shinjiro', aigis: 'Aigis' },
    scene: [
    // BG: eqx-courtyard-stage — the Gekkoukan courtyard at the held noon set out like a stage: six crosses of blue tape on the flagstones in formation round the old well, folding chairs and upturned crates in a loose ring with coats on them, the golden rope rising from the well into a thin bright seam, a persimmon in full leaf, a viola case open on the well's lip. No people. Equinox style.
    { place: 'Gekkoukan High · Courtyard', time: 'Evening', bg: 'eqx-s6-courtyard-stage', music: 'tender' }, // art: eqx-s6-courtyard-stage (Act VI art, wired Dec 18)
    N("Nobody had sent out word. That was what she noticed first. Chaewon had gone up to the school at four with a roll of blue tape, and by five there were chairs."),
    N("Folding ones, from the gym store. Two benches dragged out of the entry hall. Upturned crates. They made a loose ring round the well, three and four deep in places, and the whole household was on them: the dorm, the guesthouse, the club that met on a roof. Junpei had his cap in his lap. Shinjiro had brought a pot of something with a lid on it and was sitting with it between his feet like a man minding a bag at a station. Ken was on the ground at the front with his back against Akihiko's shins."),
    N("They'd come to watch six girls make a rope. Nobody had told them that either. Somebody had said *the courtyard, after five*, and it had gone down two buildings like a draft under doors."),
    T('junpei', 'neutral', "Is there a program? I feel like there should be a program. Chenle, write us a program."),
    T('chenle', 'neutral', "*One. Girls make rope. Two. We find out if we live.* That's the program."),
    N("The guesthouse had come in a body and sat in a body. Jaehyun had brought a flask. Mark gave his chair to Danielle, and the next one to Cherry, and ended up on a crate. On the gym steps, apart, four boys in school blazers sat in a row with their arms folded, an audience that intended to have notes."),
    N("Fuuka had her headphones round her neck and both hands flat on the flagstones. She said the rope was easier to hear through stone. Elizabeth had moved her folding chair three feet to the left, to be out of the figure, and sat with two books on her knee and a pencil behind her ear, and didn't write. *I'm told one doesn't,* she said to Ken, who hadn't asked. *At a recital.*"),
    alive([
      N("Mitsuru had a chair at the end of a row and sat very straight in it with her notebook shut. She'd written the names back into it on the twenty-seventh, each into its own dent, and she had added to it every day since, with the pen held between her thumb and her third finger.")
    ], [
      N("There was a chair at the end of the front row with nobody on it. Akihiko had carried it out himself and set it there and then gone and stood behind Ken. Nobody took it. Yukari had put her cardigan over the back.")
    ]),
    N("On the flagstones round the well there were six crosses of blue tape."),
    T('chaewon', 'neutral', "I didn't measure. I want that said. I put the first one down and then I knew where the rest went. I only checked once."),
    N("They stood on them. Solar's was the one nearest the well, with the others fanned out from it, and when her feet were on the tape the dog, across the rope's foot an arm's length away, lifted his head and looked at her as if she'd finally sat down in the right chair."),
    T('chaewon', 'neutral', "Zuha, you're a half step upstage. Your other upstage."),
    T('kazuha', 'neutral', "There isn't an upstage. It's a yard."),
    T('chaewon', 'neutral', "There's a well. The well is upstage."),
    N("Hanni had a bag of roasted chestnuts and was passing it along the second row. It got as far as Junpei and didn't come back."),
    T('yukari', 'neutral', "Should we be doing something? I feel like we should be holding something."),
    T('akihiko', 'neutral', "We're watching. Somebody has to have seen it."),
    T('yunjin', 'neutral', "Okay. So. There's no more rope. We went and looked at where it stops, it stops, there's a big gap and then the thing we need to get to. And we talked about it all yesterday and it turns out we're idiots, because we've each been carrying a bit of string around all year and never once put them in the same place."),
    T('yunjin', 'neutral', "So that's the plan. It's a bad plan. Empty your pockets."),
    N("She went first. She took the roll of blue tape out of her jacket, the old one, the roll that had been on a studio floor in Songdo and then in her pocket since the fourteenth of March. She found the end with her thumbnail and pulled. It came off the cardboard in one long tearing breath, yards of it, and she twisted it as it came, sticky side in, until it was a cord the color of a workman's sleeve, and the roll was a bare ring of cardboard that she put back in her pocket."),
    T('yunjin', 'neutral', "There was a name on the end of that. I can read it now. I don't need it written down."),
    T('hanni', 'neutral', "That's the whole roll. She wouldn't lend me a strip of that for a poster."),
    N("Chaewon was next."),
    { ifFlag: 'eqx-s6-r13-chaewon', then: [
      N("She held out her hand, and Solar took the counter out of her own pocket, the chrome one, with a strip of stage tape down its back and 0006 in the window. Chaewon didn't take it. She took hold of the black cord that ran through the ring on its top, the one that had gone round a doorman's wrist for forty years and then hers, and unpicked the knot with her nails while Solar held the weight."),
      T('chaewon', 'neutral', "You keep the number. I only want what it hung on.")
    ], else: [
      N("She had the counter in her fist, the chrome one with the cracked glass. A black cord ran through the ring on its top; it had gone round a doorman's wrist for forty years and then round hers. She unpicked the knot with her nails and drew the cord out, and stood there with the counter loose in one hand, not sure for a second where a thing like that went when it wasn't tied to you."),
      T('chaewon', 'neutral', "I'll hold it. I've never just held it.")
    ] },
    N("Sakura had the pink microphone. She'd brought the cable separately, wound in a figure of eight the way a sound man had once shown her. It was three meters of gray rubber with a jack at one end and bare copper at the other where it had been torn out of something. It had never been plugged into anything in this town."),
    T('sakura', 'neutral', "I talked down this for a year. Nobody was on the other end. I'd like it to hold somebody's weight. It owes me."),
    N("Kazuha sat down on her mark to do hers. She untied her left shoe. The ribbons were satin, the pink gone to the color of the inside of a shell, crossed twice over the ankle, and she unwound them and drew them out through the casing one after the other and knotted them end to end. Then she took a length of kitchen string out of her sleeve, and laced the shoe again with that, the same crossing, the same knot on the inside."),
    T('kazuha', 'neutral', "I brought the string from the house. I wasn't going to dance with one shoe."),
    N("Eunchae was the only one who cried. She did it with her whole face and no sound while she worked the strap off her camera: the woven one, cream, with her name on it in marker, the two little metal sliders. The camera came away bare. She held it against her stomach with her forearm the way you carry a cat that doesn't like to be carried."),
    T('eunchae', 'sad', "If I drop it, I drop it. I've got like nine hundred pictures of you all. I only need the one."),
    N("In the second row Minji had lowered her own camera, without being asked. She held it in her lap with her hand over the lens."),
    N("Then they looked at Solar."),
    N("She had it in her skirt pocket, and had been turning it over with her fingers since the dorm. A wooden spool, most of the paper label gone. Red cotton, button weight. She'd bought it at the hundred-yen shop in the strip mall her first week, a year ago April, because the hem of a borrowed uniform had come down, and she had used it since on everything that came apart in two buildings. A cap. A blazer cuff. The ear of a stuffed rabbit. The strap of a dog's harness, sewn while the dog watched her do it."),
    N("There wasn't much left. She unwound it. It went six times round her hand."),
    T('ken', 'neutral', "That's the rabbit's ear."),
    T('akihiko', 'neutral', "That's my cuff."),
    N("He turned his wrist over to look at it, as if it might have come undone."),
    T('solar', 'neutral', "It's only thread."),
    T('yunjin', 'neutral', "Wifey, look at what the rest of us brought."),
    T('sakura', 'neutral', "I brought the cable off a microphone that doesn't work. You're winning."),
    N("Six ends. They put them together over the middle cross, hers and theirs, a twist of tape and a cord and a cable and a ribbon and a strap and a thread, and found out what all of them had been privately afraid of since Sunday. They couldn't tie it."),
    N("Chaewon tried first. A square knot, neat, pulled down hard; and they watched it loosen. It didn't slip. It undid itself, each strand easing back out past the others, like fingers letting go. Kazuha tried, and Sakura, with her teeth. Yunjin did something with three turns that she said she'd learned on a fishing boat. It held as long as she had her hands on it."),
    T('eunchae', 'neutral', "Let me. I do friendship bracelets. I do eight strands."),
    N("She did. She could have done it in her sleep. It lasted as long as she was looking at it. She blinked, and it had opened like a hand."),
    T('sakura', 'neutral', "For the tape, that's five knots and no rope. The crowd is being very kind."),
    N("They were. Forty people watched six girls fail to tie a knot, and nobody coughed."),
    T('chaewon', 'neutral', "It knows it's us. It won't start from us. Miss Elizabeth said there's no beginning in any of us. I think that's this."),
    { n: "In the second row{|} somebody stood up.", sfx: 'creak' },
    T('hanni', 'serious', "Hyein-ah. Sit. That's theirs."),
    T('hyein', 'neutral', "It's string, unnie."),
    T('hyein', 'neutral', "Give it here."),
    N("She was hoarse. She'd been hoarse since February. She came through the chairs sideways with Hanni's hand still half on her sleeve, in a sweatshirt with the cuffs pushed up, and both her arms were arms. She knelt down on the tape in front of Solar and took the six ends out of six hands as if they were getting them dirty."),
    T('hyein', 'neutral', "You're all doing a knot for two things. That's not two things. My gran did six-end tassels for the church bazaar. You don't tie it round, you tie it through. Hold that. No. Sol, hold that, your hands are smaller."),
    N("Her fingers went in and out. She had a pin between her lips that she didn't use. She was humming, low, through her nose, three notes up and two down and a long one, round and round, and didn't know it."),
    N("She pulled it down. It was the size of a walnut, and ugly, and it sat."),
    T('hyein', 'happy', "There.{|} Weaver's knot. It's just a knot. You go over twice."),
    T('hanni', 'neutral', "She's going to be unbearable for a week."),
    N("Hyein stayed where she was, kneeling on the middle cross with the knot in both fists, and Solar understood that nobody was going to ask her to move, and that it wasn't a thing you could have asked."),
    N("On the well's lip, behind the dog, somebody set a bow to a string."),
    N("Hanne had been there the whole time. In the blue coat, buttoned to the throat, on the stone with her legs crossed at the ankle and the case open beside her. She'd said she would play. She'd said it to Yunjin on the station steps, as she said most things, to the air a little to one side: *I can play anything now. I've got all of them back. I'm going to play the way I learned to with four.*"),
    N("It wasn't a song. It was one line, low, with long bows. It didn't go anywhere wide. It took the three notes up and the two down out of Hyein's nose, without asking her, and put a floor under them."),
    T('yunjin', 'serious', "{^Five, six, seven, eight^}."),
    N("They moved."),
    // CG: eqx-s6-third-rope — a school courtyard under a white noon: six girls in rehearsal clothes mid-step in a ring round an old stone well, each holding one strand (blue tape, black cord, gray cable, shell-pink ribbon, cream camera strap, red thread) that rise and twist together above the head of a seventh girl kneeling at the center with a knot in her fists; the braid climbs straight up beside a golden rope and past the roofs; Solar nearest the well, brighter than the day; on the well's lip a woman in a blue coat playing a viola, a white dog at her feet; a ring of people on folding chairs; at the four corners of the yard, small, four young men standing apart. Equinox style.
    { cg: 'eqx-s6-third-rope' }, // art wired Dec 18
    N("It was the figure. The whole of it, the long one, that had come through all their lives as eight wrong counts. But they'd danced it on a stage with their hands free. With a strand in each right hand, and Hyein in the middle holding the place where six became one, the reason for every step came up through the floor at once. You went in front of the one on your left because your strand had to go over hers. You turned there because it had to come back under. The cross Solar had never understood, where the five passed round her and she stood, was so that hers ran straight, the whole length, and theirs wound on it."),
    N("It wasn't a dance. It never had been. It was what your feet did while your hands were braiding."),
    N("The first pass nearly took Hyein's ear off. Sakura's cable came over low; Hyein ducked it without letting go, and said a word, and Kazuha, going by, said sorry for all of them."),
    N("By the third pass they had the height of it. Arms up on the overs, down by the hip on the unders. Eunchae was dancing with a camera held against her stomach by one forearm and a strap in the other fist, and her lips were moving. She counted to eight in Korean and started again."),
    N("Chaewon didn't count. For the first time in a year she was inside a thing and had no number for it. Her mouth was pressed shut, and there were two lines of wet down her face that she plainly hadn't authorized."),
    N("And Yunjin, on the end, was watching her left. Every time the figure brought her round she checked the mark beside hers, the one that had been a strip of tape with nobody on it for as long as she had danced. There was somebody on it. She checked again the next time round."),
    N("The rope came out of Hyein's fists. It came upward. A hand of it, an arm, six colors laid over and under, lumpy where the cable was and flat where the tape was, with a red line in its heart that you only saw when it turned. It climbed out of the knot the way a bean climbs a pole, beside the gold and never touching it. And there was more of it than there was of them. Solar had six turns of cotton round her hand, and she paid it out, and paid it out, and the turns stayed at six."),
    T('junpei', 'surprised', "Is it supposed to look like that?"),
    T('yukari', 'neutral', "Shut up, Junpei."),
    T('junpei', 'neutral', "No, I mean, it looks like something Ken made. I mean that as a— I'd climb it. I'm saying I'd climb it."),
    T('ken', 'neutral', "It's taller than the tree."),
    T('shinjiro', 'neutral', "Don't point at it."),
    T('aigis', 'neutral', "Its breaking strain is unknown. I would like it recorded that I do not wish to calculate it."),
    N("It went past the persimmon. Past the second-floor windows, with the six of them reflected in the glass going round and round. Past the roof. The gold went up beside it, shining, and at a certain height above the town, where the eye had to guess, the gold stopped, and theirs didn't."),
    T('fuuka', 'surprised', "It's past eighty. It's past where the other one ends. It's still— I'm losing it, it's too far, I can only hear it because it sounds like all of you."),
    N("Solar came round on the cross and for a moment faced out of the ring, and saw the corners."),
    N("Jungwon was at the gate end, by the caretaker's hut, with his hands behind his back. He'd said he would see the line of the roof better from there. Jay was against the wall of the bicycle shed with his arms folded. He'd wanted to be out of the way of the chairs. Niki was up on the low wall by the incinerator, crouched, because he could sit still nowhere else, and Sunghoon was in the angle by the gym door, in the shade, with a can of coffee he hadn't opened."),
    N("Four corners. They weren't looking at each other. Each of them was looking at the middle, and each had his feet a little apart, like somebody who has been asked to stand somewhere and takes it seriously. Nobody had asked. She came round on the cross again and they were behind her."),
    N("Something went by at her back. Cool. Unhurried. For a breath the light came off her like a hand lifted from a shoulder, and the red thread in her fingers went dark as a vein."),
    N("She didn't turn. The figure didn't let you turn there."),
    T('haechan', 'neutral', "Don't mind me. Cutting through."),
    N("He'd crossed the ring. Straight across the middle of six people braiding, past Hyein's shoulder, with a paper bag from the convenience store, to get to the bench where Junpei was. He sat down and took out a rice ball and unwrapped it. Chaewon's head had come round after him like a cat's."),
    T('chaewon', 'serious', "He walked through the count."),
    T('yunjin', 'neutral', "Yeah. He does that. Eyes front."),
    T('junpei', 'surprised', "Dude. You walked through the—"),
    T('haechan', 'neutral', "I got the salmon ones. They were going warm."),
    { n: "He held the bag open along the bench. Junpei, after a moment, took one.", sfx: 'bag' },
    N("Hanne brought the line down. One long bow, and off."),
    N("They stopped on their marks. The rope stood in Hyein's hands, taut, humming a little, as rope does when its other end is a long way off; and it was pulling. Solar saw her arms take it."),
    T('hyein', 'surprised', "It's going up. Unnie. It's pulling up, it wants to— do I let go?"),
    T('solar', 'neutral', "Is it tied to anything up there?"),
    T('hyein', 'neutral', "How would I know? I'm holding a knot. I just know it's not going to fall."),
    C(O("Let go.", [
        N("Hyein opened her hands. The knot went up out of them as far as her chin and stopped, and hung there, in the air, on six colors of string that went up out of sight. It turned a quarter and was still."),
        T('hyein', 'neutral', "...Huh. Okay. That's not my department.")
      ]),
      O("(Put your hand over hers. Let go together.)", [
        N("Solar knelt and put her hand round Hyein's two fists, and they opened them. The knot went up as far as their chins and stopped, and hung there, in the air, on six colors of string that went up out of sight. It turned a quarter and was still."),
        T('hyein', 'neutral', "...Huh. Okay. That's not my department.")
      ])),
    { cg: null },
    N("It wasn't warm. The gold was as warm as a wrist; you never forgot that, climbing it. This was the temperature of things that have been in pockets. When Solar put her palm round it, it gave a little, like a hand taking hers back."),
    N("On the well's lip Hanne had laid the bow across her knees. *That's uglier than I expected,* she said, to the air beside Yunjin. *Good. The other one was beautiful.*"),
    N("The dog got up."),
    N("He had lain across the foot of the gold for twenty-nine days. He stood, and stretched, front and then back, and walked the three steps to where the knot hung, and smelled it. All six strands, in order. He sneezed at the tape. Then he turned round twice and lay down under it, with his chin on his paws and his back to the golden rope."),
    T('ken', 'sad', "He's picked."),
    T('akihiko', 'neutral', "Yeah. He was waiting for one that smelled like somebody."),
    { n: "People were getting up, slowly, the way an audience does when it isn't sure the thing is over. Shinjiro took the lid off the pot. Sakura had the microphone to her mouth and for once only breathed into it. On the well's lip Hanne was loosening her bow, and looking at the six-colored rope going up past her into the white, with an expression Solar couldn't read and didn't try to.", sfx: 'pot' },
    T('shinjiro', 'neutral', "It's only oden. Sit down, the lot of you. You've been on your feet an hour."),
    N("Hyein's hands had begun to shake, now that there was nothing in them. Hanni took both and put them in the pocket of her own sweatshirt, and kept them there, and looked at nobody."),
    N("The spool in Solar's skirt was bare wood. She turned it over with her thumb. On the end of it, under where the label had been, a number was burned in at some factory, and she had never once unwound far enough to see it."),
    N("At the four corners, four boys came away from four walls at the same moment and walked in toward the pot. Jay got there first. He looked into it, and at Shinjiro, and said something that made Shinjiro hand him the ladle."),
    N("Yunjin's pocket lay flat against her hip. She kept putting her hand there."),
    { flag: 'eqx-s6-third-rope' }
  ] });

  /* ── C5 · Tue 4/5/2011 · packing again ── mingle, pick 3 of 5 (mirrors 3/1's eqx-packing) */
  E.push({ id: 'eqx-s6-packing-again', date: '4/5/2011', slot: 'after', flag: GATE, consumes: true, title: 'out loud',
    place: 'Iwatodai Dorm · Hallway', time: 'Daytime',
    cast: { solar: 'Solar', akihiko: 'Akihiko', shinjiro: 'Shinjiro', mitsuru: 'Mitsuru', yukari: 'Yukari', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', ken: 'Ken', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', danielle: 'Danielle', cherry: 'Cherry', jungwon: 'Jungwon', jihoon: 'Jihoon', jay: 'Jay', niki: 'Niki', sunghoon: 'Sunghoon', jaehyun: 'Jaehyun', mark: 'Mark', chenle: 'Chenle', jaemin: 'Jaemin', sunoo: 'Sunoo', jaehyuk: 'Jaehyuk', asahi: 'Asahi', hyunsuk: 'Hyunsuk', junkyu: 'Junkyu', rio: 'Rio', saori: 'Saori', haechan: 'Haechan' },
    scene: [
    { place: 'Iwatodai Dorm · Hallway', time: 'Daytime', bg: 'eqx-iwatodaidorm-hallway', music: 'tender' },
    N("Everybody had packed once. On the first of March, with the doors still to come: bags on beds all down the hall, half full, the same three things taken out and put back in."),
    N("And on the eighth, the bags had been under the beds again. Empty. Zipped. The shirts back on their hangers with the creases gone. Nobody had done it. Half the house hadn't noticed for a week. The other half had noticed and felt, they said afterward, mostly relief, like finding out an appointment has been canceled."),
    N("So they did it again. It had gone round at breakfast, nobody's idea in particular. There was a rope in the courtyard now that went to the top, and on Saturday six people were going up it, and after Saturday there would be either doors or nothing. Bags came out. And because of what had happened to the first lot, there was a rule, which Junpei had written on the lounge whiteboard under ODDS ON SUNSET and nobody had rubbed out."),
    N("*SAY IT OUT LOUD. WHERE YOU'RE GOING. OR IF YOU'RE NOT. SO NOBODY CAN PACK IT FOR YOU.*"),
    N("Her own three bags were at the bottom of her wardrobe, folded flat, one inside another. She took them out. A hair tie, a photograph, a soybean; they were in the drawer of the desk, side by side on a tissue, where something tidy had put them."),
    { n: "She looked at the three bags for a while. Then she put all three things in one, and pulled the string, and hung it on the door handle, and went to see how everybody else was getting on.", sfx: 'handle' },
    ...(() => {
      const ROWS = [
        { t: "(The third floor. The seniors.)", flag: 'eqx-s6-pack-seniors', then: [
          { place: 'Iwatodai Dorm · Third Floor', time: 'Daytime', bg: 'eqx-akihiko-bedroom', music: 'tender', soft: true },
          N("Akihiko's room had a duffel on the bed and a cardboard box on the desk, and he was standing between them with a letter."),
          T('akihiko', 'neutral', "I opened this in January. I know I did. I read it out to Shinji in the kitchen and he said *so you can read*."),
          N("He turned it to show her. A long envelope, a university crest in the corner. It was sealed. The flap lay as flat as the day it had been gummed."),
          T('akihiko', 'serious', "Something licked it shut again. So I wouldn't have to have decided."),
          { n: "He put his thumb under the flap and tore it. He did it badly, all down one side. He took the sheet out and read it standing, right through, as though it might have changed, and then he pinned it to the corkboard over the desk with a tack he pushed in with the heel of his hand. His hands opened and shut afterward. They did that by themselves again now.", sfx: 'page' },
          T('akihiko', 'neutral', "The city. Their boxing club's bad and their sports science is good. I leave on the eighteenth. I'm saying it. That's me, going, on the eighteenth, because I filled in a form."),
          T('shinjiro', 'neutral', "Nobody asked you to shout."),
          N("Shinjiro was in the doorway with a dish towel over his shoulder. He hadn't got a bag. He had never had more than would go in his coat pockets, and it was all in them."),
          T('shinjiro', 'neutral', "Staying. Since we're announcing. The kid's got school and the dog's got opinions and somebody in this building has to know where the big pot is."),
          T('shinjiro', 'flustered', "The ramen place asked me again. Thursdays through Sundays. I said I'd think. I've thought. So that's that, out loud, whatever."),
          alive([
            N("Across the hall Mitsuru's door was open. Two suitcases, already shut, already labeled, standing by the wall like luggage in a hotel corridor. She was at the desk with the notebook."),
            T('mitsuru', 'neutral', "I'm going. Not far. The Group has an office in the city that requires someone to be unreasonable in it. I start on the first of May."),
            T('mitsuru', 'serious', "I packed last night. And I sat up until the dark lifted with my hand on the larger case. I'm told that isn't necessary anymore. I found I didn't care to test it."),
            N("She turned the notebook round on the desk so Solar could read it right way up. *APRIL 2010 —*. It ran to four pages now, in the blue-black ink, a name to a line and beside each name who had sat with them. She left it there a moment, and shut it."),
            T('mitsuru', 'neutral', "That's coming with me. It's the only thing in either case I'd go back for.")
          ], [
            N("Across the hall the door was open. The bed in there was stripped. Two suitcases stood by the wall, shut, labeled in capitals, and Solar knew the handwriting on the labels wasn't hers, because it leaned."),
            T('akihiko', 'sad', "I did them Sunday. Yukari folded. I just carried."),
            N("He went over and stood in the doorway without going in. On the desk there was a black notebook, shut, and a clean place on the wood where he'd wiped."),
            T('akihiko', 'serious', "The Group's sending a car for her things. I told them the eleventh, after the doors. Somebody has to say hers out loud. So. She's leaving on the eleventh."),
            T('shinjiro', 'neutral', "You said it. Come eat.")
          ]),
          C(O("(Put the envelope in the box. He'll want it.)", [
              N("She picked the torn envelope up off the bed and laid it in the cardboard box, on top of a pair of wraps and a roll of tape. Akihiko watched her do it."),
              T('akihiko', 'neutral', "...Yeah. Keep the evidence.")
            ]),
            O("The eighteenth.", [
              T('akihiko', 'neutral', "The eighteenth. Say it back to me on the seventeenth. I want a witness.")
            ]))
        ] },
        { t: "(The lounge. Everyone who's meant to be a third-year, and Ken.)", flag: 'eqx-s6-pack-juniors', then: [
          { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'dorm', soft: true },
          N("Junpei was packing in the lounge because, he said, his room had a smell. He had a sports bag open on the coffee table and the betting book in his hand, and he was reading it aloud to Yukari, who had not asked."),
          T('junpei', 'neutral', "*FINAL BET: everybody makes it to March.* Ticked. Paid. And then there's this line, right, where something wrote *made it* for me in really nice handwriting. I've written it again underneath, myself, and it looks like a ransom note. I'm keeping both."),
          T('junpei', 'happy', "Okay. Out loud. Iori Junpei. Going approximately four stops. There's a kids' team at the riverside that needs somebody to hit grounders at them and I've got a dad with three hundred and fifty-one days who wants to keep score. That's it. That's the whole dream. It's really small, Yuka-tan."),
          T('yukari', 'neutral', "It's fine. It's a good size."),
          N("She was doing her own on the sofa, properly, rolling things. There was a bow case by her feet, shut."),
          T('yukari', 'neutral', "University. The one with the archery hall. And I've got an audition for a thing with masks and a pink helmet that I'm not discussing, and if either of you ever sees it you didn't."),
          T('yukari', 'sad', "My mom wants me home for the summer first. I said I'd come. I said it on the phone, yesterday, with my mouth. She went so quiet I thought the line had dropped."),
          T('fuuka', 'neutral', "The technical college. In the city. They've a course in signal processing. I'd like to learn what it is I've been doing."),
          N("Fuuka had one small case and a shoebox of cables. She was winding each cable round her hand and securing it with a twist tie, and putting them in, in order of length."),
          T('aigis', 'neutral', "I am staying. I am registered at this address. I have also been given a key, which I understand is the more significant document."),
          N("Aigis had nothing to pack. She was sitting at the dining table with a census form, the corner of her mouth turned in, filling the same box for the third time. Solar had put a hand on her arm on the way past. It was cool. It was the cool of a pane of glass on a spring day, and Aigis had looked down at the hand and said *thank you for checking*."),
          T('ken', 'neutral', "I'm staying too. Obviously. I've got school. I've got two more years of school after that. Everybody keeps looking at me like it's sad."),
          T('ken', 'serious', "It's not sad. I asked Shinjiro-san to save me the burnt bit till I'm fifteen and he said *we'll see*, which means yes."),
          N("The dog wasn't there. He hadn't been in the lounge by day since the sixth of March. But there was a bag by the door, a canvas one with a school crest, and Ken had put the brush in it, and the blue bowl, and a tin with a gold lid, to carry up the hill at four."),
          C(O("(Hold the end while Fuuka winds.)", [
              N("She sat down on the carpet and held the jack end of each cable while Fuuka wound. They did eleven. Neither of them said anything. On the twelfth Fuuka's hands stopped."),
              T('fuuka', 'sad', "It's very loud now. Everything. The fridge, the pipes, Junpei-kun breathing. I had a week where I couldn't hear any of it and I slept nine hours a night. I want you to know I'd take the noise.")
            ]),
            O("Four stops isn't small.", [
              T('junpei', 'flustered', "...Don't. Don't do the thing where you mean it. I've got a bag to pack."),
              { n: "He put the book in the bag. He took it out and put it in the side pocket instead, where he could get at it.", sfx: 'bag' }
            ]))
        ] },
        { t: "(The girls' hall. One bag between them, again.)", flag: 'eqx-s6-pack-girls', then: [
          { place: 'Iwatodai Dorm · Hanni and Hyein’s Room', time: 'Daytime', bg: 'eqx-iwatodaidorm-hallway', music: 'dorm', soft: true }, // NEEDS: BG a girls' room in the dorm by day (stand-in: the hallway)
          N("One bag. They'd decided in March that two was bad luck, and they were having the same argument over the same cardigan, only quieter, because one of them had a voice like a kettle with scale in it."),
          T('hanni', 'neutral', "Syracuse. I'm saying it first so nobody can say I copied. Snow till May, the radiator that bangs, that one dining hall with the waffle iron. I'm going to walk in and nobody's going to know I was anywhere. I want to be a girl who was nowhere for a bit."),
          T('hyein', 'neutral', "Syracuse. With her. Not because she is."),
          N("She coughed. Hanni handed her the water without looking."),
          T('hyein', 'neutral', "I had my voice back for a week and I sounded like a girl on an advert. I'd rather croak. I'm going home, and I'm going to croak at people, and when it comes back it'll be mine."),
          N("Minji was on the windowsill with her knees up and a camera bag that had been packed since Sunday. She was filming the cardigan."),
          T('minji', 'neutral', "Syracuse. I've got a month of one-second shots where the sun doesn't move and people do. I need an edit suite and a professor who'll tell me it's pretentious."),
          T('cherry', 'neutral', "Seoul. Since we're going round."),
          N("Cherry was in the doorway with her arms folded and an apron on. She'd come over from the guesthouse to borrow tape and stayed."),
          T('cherry', 'serious', "I've got a mother who thinks I've been on a school trip for a year. I'm going to walk into that flat and let her yell. I've been looking forward to it. Nobody's yelled at me properly since last spring."),
          { ifFlag: 'eqx-danielle-stays', then: [
            T('danielle', 'neutral', "I'm staying. I said so in the winter and something very kindly tried to make it easier, and I'd like it known I meant it before that. There's a room on this hall. There's a bakery that'll have me from five till nine. I looked at going home, properly, both hands, and put it down."),
            N("She was sitting on Hyein's bed with nothing beside her. Her bag was still under her own, down the hall, empty, and she was the only person in two buildings who had left it there on purpose.")
          ], else: [
            T('danielle', 'neutral', "Home. Sydney first, to see my sister, and then Syracuse by the long way. I've a birthday on Monday and I've decided I'm having it here and then I'm going. In that order. Out loud."),
            N("She was sitting on Hyein's bed with a rucksack on her knees, done up, the straps pulled even. She had packed it at six that morning and carried it from room to room since.")
          ] },
          T('hanni', 'sad', "This is the bit where I ask Sol where she's going. And I'm not going to. I had a whole year of wanting to ask that and one week of not needing to, and the week was worse."),
          C(O("(Fold the cardigan. Put it in on Hanni's side.)", [
              { n: "Solar took it out of both their hands, and folded it in three, and put it in the left half of the bag.", sfx: 'bag' },
              T('hyein', 'surprised', "That's mine."),
              T('hanni', 'happy', "Spiritually it's been decided.")
            ]),
            O("(Fold the cardigan. Put it in on Hyein's side.)", [
              N("Solar took it out of both their hands, and folded it in three, and put it in the right half of the bag."),
              T('hanni', 'surprised', "{^Traitor^}."),
              T('hyein', 'happy', "It's technically mine. She respects the law.")
            ])),
          N("Minji had the camera on her. She lowered it."),
          T('minji', 'neutral', "One second. That's all I took. You, deciding about a cardigan. It's going in.")
        ] },
        { t: "(The guesthouse lobby. The boys.)", flag: 'eqx-s6-pack-boys', then: [
          { place: 'Kirijo Guesthouse · Lobby', time: 'Daytime', bg: 'eqx-kirijo-guesthouse-lobby', music: 'dorm', soft: true },
          N("The lobby was bags. They'd been brought down and put in a heap in the middle of the floor, on the principle that a bag you could see couldn't be unpacked behind your back, and ten boys stood about the edges of the heap as if it might do something."),
          walked('tanabe', [
            N("Nobody was at the desk. The brass lamp with the green shade was off. A crossword book lay squared to the edge of the counter with a pencil in its spine, and in a house of ten boys not one of them had moved it.")
          ], [
            N("At the desk a neat gray man sat under the brass lamp with the crossword, and his overcoat on the hook behind him. Mr. Tanabe looked up when she came in, and inclined his head, and looked down again. There was a rice ball in cling film on the blotter. Nobody had taken it. Nobody went near the desk.")
          ]),
          T('jungwon', 'neutral', "We're going alphabetically by destination. I proposed it. It was carried by nobody objecting."),
          N("He was by the front door with a clipboard. Jay was at the foot of the stairs with a box of kitchen knives, rolled. Niki was sitting on the counter by the back passage. Sunghoon stood at the window end with a suit carrier over his arm. She looked at where each of them was, and at the heap in the middle, and then made herself stop."),
          T('jungwon', 'neutral', "Incheon and Seoul. Both. I'm informed I don't get a preference. Two bags, labeled, one for each, and the diary goes in my coat."),
          T('jay', 'neutral', "Same. Two kitchens. I've split the knives. The good gyuto's going to the house on the hill and the school canteen gets the one with the chip, bro, they wouldn't know the difference."),
          T('niki', 'happy', "Same! And I'm taking the brown jar. Ojisan gave me the brown jar. It's wrapped in four towels and nobody's sitting near it."),
          T('sunghoon', 'neutral', "Sunghoon is going to both. Sunghoon has written the address on the inside of his wrist in case one of him forgets."),
          T('jihoon', 'neutral', "Seoul. I'm going like this."),
          N("He was on the arm of a chair with his hands in his jacket and no bag at all. There was a toothbrush in his top pocket."),
          T('jihoon', 'happy', "What? I said it in March and I'm saying it now. Everything I own here somebody lent me. The car's got to go back with a full tank. I'm taking the toothbrush and a clean record."),
          T('jaehyun', 'neutral', "Syracuse. I've got a lease, a thesis and a mother. In that order of how scared I am."),
          T('mark', 'neutral', "Syracuse. Uh. I've got a practice room booked for the twelfth. I booked it in October, for a joke, like, *if we're back*. They sent a reminder. I guess the email came through."),
          N("He had three bags over his shoulders and only one was his. He'd carried two down for people who hadn't asked, and set his own on top of the heap last."),
          { ifChoice: { 'stay.fuuka-chenle': 'stay' }, then: [
            T('chenle', 'neutral', "I'm staying. In the chair. I said so in February and then for a week in March I didn't have to have said it, and I hated that, so. Again. Chenle. Staying. Command room, the one that squeaks."),
            N("He had a bag in the heap anyway. He'd packed it to see what was in it. Headphones, a hard drive, a mug with a toothbrush standing in it.")
          ], else: [
            T('chenle', 'neutral', "Syracuse. Back row, the lab with the bad pizza. I told noona to her face in February. I'm telling the room. I've got a file on my drive called *one note* that's forty hours long and I'm going to make somebody with a degree listen to it."),
            N("He had his headphones round his neck and a hard drive in each jacket pocket, weighing the jacket down evenly on both sides.")
          ] },
          { ifChoice: { 'stay.jaemin-sunoo': 'stay' }, then: [
            T('jaemin', 'neutral', "Staying. Both of us. The booth."),
            T('sunoo', 'happy', "We wrote it on the napkin again! In pen this time. The last one went blank and we both cried in a konbini.")
          ], else: [
            T('jaemin', 'neutral', "Syracuse."),
            T('sunoo', 'neutral', "Seoul. We're doing the arrows. One off each edge of the napkin."),
            T('jaemin', 'happy', "And the box in the middle that says *booth* stays on the napkin. We'll meet in the box.")
          ] },
          walked('tanabe', [
            N("On the counter the crossword book stayed shut.")
          ], [
            N("At the desk the gray man turned the crossword round and looked at it from the other side. Every square was full. He went on holding the pencil.")
          ]),
          C(O("(Carry one of Mark's.)", [
              { n: "She lifted the top bag off his shoulder before he could turn. It was somebody's amplifier. Her arm went straight down.", sfx: 'bag' },
              T('mark', 'flustered', "Oh— that one's, yeah. That one's Chenle's. He said it was clothes.")
            ]),
            O("Jungwon. Read me the list.", [
              T('jungwon', 'happy', "All of it? There are forty-one items and two appendices."),
              T('jihoon', 'neutral', "Don't. She'll stand there and let you. She's being nice.")
            ]))
        ] },
        { t: "(The school roof. The Hate Club.)", flag: 'eqx-s6-pack-club', then: [
          { place: 'Gekkoukan High · Rooftop', time: 'Daytime', bg: 'eqx-rooftop-day-winter', music: 'dorm', soft: true }, // NEEDS: BG the school roof in the held spring noon (stand-in: the winter roof)
          N("They'd carried their bags up four flights to pack them on the roof, because, Jaehyuk said, the club's business was conducted on the club's premises. Four bags in a row along the fence. Rio was sitting on the water tank's ladder with a racket across her knees. Saori had brought a thermos and enough paper cups for the entire school."),
          T('jaehyuk', 'neutral', "The chair calls the meeting to order. Item one. In March this club's luggage was interfered with by a party or parties unknown. The chair wishes it minuted that he'd ironed that shirt."),
          T('jaehyuk', 'neutral', "Item two. Each member states his destination. For the record. So that the record can't be tidied."),
          { ifChoice: { 'stay.hateclub': 'stay' }, then: [
            T('hyunsuk', 'neutral', "Staying. I voted it in February. I'm voting it again and this time I've had a nap first, so nobody can say I was tired."),
            T('junkyu', 'happy', "Staying! My mom's doing the six-thirty walk once he's home. She's promised a photo every morning. I've already got the best one I'll ever own. Nana's sat down in the road and Mr. Kim's just standing there holding the lead."), // Dec 29 2026 (Kat): bring nana
            T('asahi', 'neutral', "Staying."),
            T('jaehyuk', 'neutral', "The chair stays. In his good coat. Four to none. Carried, again, and the chair notes for the minutes that it's a great deal harder the second time, which he takes to mean it's ours.")
          ], else: [
            T('hyunsuk', 'neutral', "Home. Seoul. I'll be tired there. I've decided I like being tired somewhere I picked."),
            T('junkyu', 'happy', "{^Home! Nana! Six-thirty!^} I've done the list to forty-four. Forty-four is *smells the same lamppost every day like it's new*."),
            T('asahi', 'neutral', "Home."),
            T('jaehyuk', 'neutral', "And the chair. Home, in his good coat, into a room where they're talking about us. Four to none. Carried, again. The chair notes it was harder the second time, which he takes to mean it's ours.")
          ] },
          T('rio', 'serious', "I live here. Do I have to say it?"),
          T('jaehyuk', 'neutral', "The guest may abstain."),
          T('rio', 'neutral', "No. Staying. Iwatodai. I've got the girls' team from April and half of them can't serve. I'm not abstaining from that."),
          T('saori', 'neutral', "Staying. I've been the girl who's leaving at four schools. I'd like to find out what it's like to be somebody people get sick of."),
          { n: "She poured. The steam went straight up; there was no wind in the held noon and there hadn't been for thirty days. Asahi had something in his hands. Paper, half folded, white on one side. He was working at it with his thumbs, slowly, and Solar saw that the tips of two of his fingers were paler than the rest, and that he was folding with those two on purpose.", sfx: 'clink' },
          C(O("(Take a cup. Sit down on the end of the row.)", [
              N("She sat down by the last bag with her back against the fence. Junkyu moved up to make room, though there was room. The tea was too hot and much too sweet."),
              T('jaehyuk', 'neutral', "The guest is seated. Let the minutes show she didn't have to be asked.")
            ]),
            O("Read it back. So it's in the minutes.", [
              T('jaehyuk', 'neutral', "*The club's luggage is repacked by its members. Destinations as stated. Nobody was moved.*"),
              { n: "He wrote it down as he said it, on the back of the folded sheet from his inside pocket, pressing hard. Then he put the date. He looked at the sun to do it, out of habit, and laughed, and looked at his watch instead.", sfx: 'scratch' }
            ]))
        ] }
      ];
      return [{ mingle: { pick: 3 }, choose: ROWS }];
    })(),
    { place: 'Iwatodai Dorm · Hallway', time: 'Evening', bg: 'eqx-iwatodaidorm-hallway', music: 'tender', soft: true },
    N("By six there was a bag outside every door on the second floor. People had put them in the hall, as the boys had in the lobby, where they could be seen. She walked down the row of them to her own room. Canvas, nylon, one carpetbag with a tennis club sticker, a violin-shaped thing that was Mark's and had ended up in the wrong building."),
    N("There was one outside the last door before the stairs that she had seen before. A black duffel, scuffed at the corners, with an airline tag still looped through the handle. It had sat on the floor of his room since last April in exactly that shape."),
    T('haechan', 'neutral', "Don't look at it like that. It's fine. It's the only one in the building nobody touched."),
    N("He was leaning in his doorway with a can of something."),
    T('haechan', 'neutral', "I never unpacked. Whole year. I've been living out of that thing like a guy in a hostel. So on the eighth everybody's shirts are back in their wardrobes, ironed, and mine's on the floor, in the bag, with a sock in it. It looked in there and couldn't find anything to do."),
    T('haechan', 'smirk', "There's been a rule on the board for a month about taking nothing you didn't ask for. I'd like it known I was ahead of that."),
    C(O("Where are you going?", [
        T('haechan', 'neutral', "Incheon. And Syracuse. I've got a seat on a bus and a bunk in a house on a hill, and I'm told I'm in both, which, don't ask me, I only work here."),
        T('haechan', 'neutral', "Out loud enough? I can do it again from the stairs.")
      ]),
      O("(Nudge the duffel with your foot.)", [
        N("It didn't give. It was packed as hard as a sandbag."),
        T('haechan', 'neutral', "Incheon. And Syracuse. Since there's a rule. There's a seat on a bus and a bunk in a house on a hill and I'm told I'm in both."),
        T('haechan', 'smirk', "Don't kick my luggage. That's a year of laundry in there, it's load-bearing.")
      ])),
    N("He looked past her, down the hall, at the handle of her door, and the one small bag hanging from it by its string."),
    N("He looked at it for about as long as it took to count to three. He didn't ask. He drank some of whatever was in the can, and went in, and left his door open a hand's width, as he had every night since the twentieth."),
    { flag: 'eqx-s6-packed' }
  ] });

  /* ── C6 · Thu 4/7/2011 · the apron ── the Moon's Hour; the one walk that isn't optional */
  E.push({ id: 'eqx-s6-apron-down', date: '4/7/2011', slot: 'late', flag: GATE, consumes: false, title: 'laid down',
    place: 'The Oka Boarding House · Kitchen', time: "The Moon's Hour",
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae' },
    scene: [
    { place: 'The Oka Boarding House · Gate', time: "The Moon's Hour", bg: 'eqx-oka-gate-night-winter', music: 'night' }, // NEEDS: BG the Oka gate on a spring night (stand-in: the winter night gate)
    N("The house on the river street was {_dark_}."),
    N("It was lit by day; it had been lit every day since the twelfth of March, the paper windows amber, the lamp on over the gate at noon. In the dark it went out. Yunjin had found that coming back along the river from the first of her walks, with her right hand in her pocket. The lights went off when the dark came, and so did the gas."),
    T('yunjin', 'neutral', "It can't do it at night. Whatever does the asking and the answering. It needs the light on to see what people want. In the dark she's only what's left."),
    T('yunjin', 'neutral', "I can't do this one. Not how I do the others. There's nobody there to walk. So I thought: we lived there. We carry her."),
    { n: "The gate was on the latch. In the stone entry they took their shoes off, all six, in the dark, and stood them in a row with the toes to the door. Nobody had said to. You did, in that house.", sfx: 'latch' },
    T('sakura', 'neutral', "{.Why am I whispering.}?"),
    T('yunjin', 'neutral', "Because it's her house. And there are six people asleep over our heads."),
    N("There wasn't a flower tonight. She had looked for one, up in the garden, in the bed where the dead grew, and there hadn't been a stem with that name on its tag. There hadn't been a tag."),
    { place: 'The Oka Boarding House · Kitchen', time: "The Moon's Hour", bg: 'eqx-oka-kitchen', music: 'night', soft: true },
    N("The kitchen smelled of cold iron. Eunchae had the torch. Its light went round the walls: the rice merchant's calendar, turned to April. The griddle, black, with six pale rounds on it gone hard. The stove."),
    N("On the shelf six rice bowls stood in a row, upside down, as they had turned them on a Saturday in March."),
    N("On the hook by the stove, where an apron goes, there was an apron."),
    N("It hung flat. The strings dangled. On the counter under it lay a pair of white cotton gloves, one on top of the other, floured to the wrist, the fingers a little curled."),
    N("Nobody said anything. Kazuha went forward. She took it down off the hook with both hands, by the neck loop, as you lift something that might be asleep, and held it against her front to fold. Bib down. Sides to the middle. She had done that apron's ironing from July to December."),
    T('kazuha', 'sad', "There's a burn on the pocket. I did that. In August. She said it didn't matter, and then she wore it with the burn showing every day for a week so I'd stop looking at it."),
    T('sakura', 'neutral', "{~She can't have.~} That wasn't— she was already—"),
    N("Sakura stopped. For the second time in that kitchen she shut her mouth on the rest of a sentence, and this time she kept it shut on purpose, and Solar saw what it cost her."),
    T('chaewon', 'neutral', "We don't know when. That's the thing nobody could ever tell us. There was a landlady on this street for thirty years. She bought that calendar. Somebody taught the neighbors to like her. And at some point it wasn't her in the apron, and we ate at her table, and we can't say which suppers were which."),
    T('chaewon', 'sad', "So I've stopped trying to count them. Some of them were her. I'm carrying those."),
    T('eunchae', 'neutral', "The pancakes were her. The first week, the ones with the red bean. I'm deciding that."),
    T('yunjin', 'neutral', "Decide it. That one's yours."),
    C(O("(Pick up the gloves.)", [
        N("They weighed nothing. The flour came off on her fingers, fine, and she didn't wipe it. She laid them on top of the folded apron in Kazuha's arms, palm to palm.")
      ]),
      O("(Turn the calendar to the wall.)", [
        N("She unhooked it, turned it, hung it back with its face to the plaster. A small thing. You did it in a house where somebody had died. Then she picked the gloves up off the counter and laid them on the folded apron in Kazuha's arms, palm to palm.")
      ])),
    { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
    { n: "They went by the river and the bridge and up the hill, six in a line, in the dark that was his. The street lamps were on. Every so often, a block behind, there was one more set of footsteps, unhurried, that stopped when they stopped.", sfx: 'steps-concrete' },
    N("In the courtyard the well was a well at night. No water at the brim, no sky in it; a throat of stone, and the old landings going down, and the two ropes hanging into it side by side, the gold and the other."),
    T('yunjin', 'neutral', "We'll take turns. A landing each. Zuha first, she folded it."),
    // BG: eqx-rows-spring-night — the field at the bottom of the Well on a spring night under real stars: long straight rows of last year's sorghum stubble running to the dark, new green coming up between the dead stalks, the earth at the head of each row bare and raked; two ropes hanging down out of the sky at the field's edge, one gold, one of six colors. No people. Equinox style.
    { place: 'The Well · The Sorghum Field', time: "The Moon's Hour", bg: 'eqx-s6-rows-spring', music: 'tender', soft: true }, // art: eqx-s6-rows-spring (Act VI art, wired Dec 18)
    N("It took an hour. Kazuha carried it against her chest with her chin on it, one-handed on the rope. On the first landing she passed it to Sakura, who took it as she'd have taken somebody's baby, appalled and careful. Sakura to Chaewon. Chaewon to Eunchae, who held her breath for the whole of her stretch. Eunchae to Yunjin. And above the last drop Yunjin stopped, and waited, and put it into Solar's arms."),
    N("It was still warm on one side from five people's ribs."),
    N("The field had changed. She hadn't been down since the fifth of March, and then it had been the end of winter: stubble, the stalks cut or trampled, black. It was spring down here too. Between the dead rows a green was coming, fine as hair, and it moved, a little, in an air that the town above hadn't felt in a month."),
    N("The rows went away into the dark. In the first of them, the one nearest the rope, there were ten places trodden into the earth, each a shoulder's width."),
    { ifCount: { of: ['eqx-bari-hata', 'eqx-bari-tanabe', 'eqx-bari-nozomi', 'eqx-bari-ishida', 'eqx-bari-kubo', 'eqx-bari-sakai', 'eqx-bari-edogawa', 'eqx-bari-ueda', 'eqx-bari-kanda'], min: 1 }, then: [
      N("Some of them had a white flower set at the head, and somebody beside it, standing or sitting, with his face to the foot of the rope, like a man on a platform. Solar didn't look at them long. She had brought each of them here. They weren't hers to look at twice.")
    ], else: [
      N("They were empty, every one. Ten places, and the earth in them dry.")
    ] },
    T('eunchae', 'neutral', "Which one's hers?"),
    T('yunjin', 'neutral', "None of them. Pick one."),
    { n: "So Solar walked on past the first row with the apron in her arms and five behind her, past a patch of stalks near the middle that were still stained dark to the height of a man's chest, and came to a row at the far edge that had nobody's mark in it.", sfx: 'steps-grass' },
    N("She knelt. She set it down on the earth, folded, bib up, with the burn on the pocket showing and the gloves laid on top."),
    T('eunchae', 'sad', "Do we say something?"),
    T('kazuha', 'neutral', "She used to ask if we were eating enough. Every night. Whichever of them it was."),
    N("It was quiet for a while. The green moved."),
    T('chaewon', 'neutral', "We're eating."),
    N("Kazuha bowed. From the waist, with her hands flat on her thighs, as she had bowed in that entry every morning from July to December on her way out to school. She stayed down a long time."),
    N("Sakura had the dictaphone in her fist. She looked at the little red light. She pressed it off with her thumb, and held the thing against her leg."),
    T('sakura', 'sad', "Not this one. This one I'm just going to have to remember, like a normal person."),
    N("That was all. Sakura crouched and tucked one apron string under, where it had come loose. Eunchae didn't raise the camera. Yunjin stood with her hands in her jacket and her eyes on the bare earth."),
    N("They climbed back with nothing to carry. At the top, in the courtyard, the dog thumped his tail twice against the flagstones under the six-colored rope, and somebody who had been leaning on the school gate with his hands in his pockets pushed himself off it and went on ahead of them down the hill, without turning round, so the lamps were lit the whole way."),
    N("There was flour on Solar's fingers still. She found it at the bottom of the hill, under a lamp, in the creases of her knuckles. She didn't wash it off until the morning."),
    { flag: 'eqx-s6-apron-down' }
  ] });

  /* ── C7 · Fri 4/8/2011 · the offer ── the wrong choice: two steps, not marked, not colored, not confirmed */
  E.push({ id: 'eqx-s6-offer', date: '4/8/2011', slot: 'late', flag: GATE, consumes: false, title: 'ringing',
    place: 'Iwatodai Dorm · Solar’s Room', time: "The Moon's Hour",
    cast: { solar: 'Solar' },
    scene: [
    { place: 'Iwatodai Dorm · Solar’s Room', time: "The Moon's Hour", bg: 'eqx-solar-dormroom-night', music: 'night' },
    N("She had laid tomorrow out on the chair. Sweats, the old shirt, the shoes with the good grip. A hair tie on top. It was what you did the night before a recital, and she'd done it without thinking, and then stood and looked at it."),
    N("The dorm was asleep round her, and it made the noises of that. Pipes. The fridge two floors down. Through the floor, until about one, a game of Junpei's, and then that had stopped too. She had gone down at midnight for water and found the kitchen light on and nobody in it, and a row of rice balls on the counter, wrapped already for the morning. Six, and one beside them that was smaller."),
    N("The dark had come at eighteen minutes to eight. It was past two now and it hadn't lifted. Six and a half hours; she'd stopped counting on her fingers a week ago and started using the clock. Down the hall a door stood open a hand's width with no light behind it."),
    N("One small bag hung from her own door handle by its string."),
    N("She had put the phone face down on the desk at ten. At eleven she had turned it face up. She didn't know what she was waiting for. It had three threads, and none of them had anything new in it."),
    N("Outside, the street lamp was on, and a moth was at it. There had been moths since the twentieth of March. She had never thanked him for the moths."),
    N("There were three sheets of paper on the desk. She had sat down at eleven to write three notes, one for each house, in case. Each sheet had one word on it, at the top. *Mom.* *엄마.* *Mom.* She'd got that far three times, and then the pen had stood off the paper."),
    { n: "She was sitting on the edge of the bed with her hair half tied when the flip phone rang.", sfx: 'beep' },
    N("It took her a moment to know what the noise was. It had never rung. A year on the desk, three threads that weren't the dorm's, and it had buzzed, a few times, in March; it had never once made a sound like a telephone. It was making one now. An old one, two tones, the ring of a phone on a hall table in a house."),
    N("She picked it up. The little outside window was lit red."),
    N("It didn't say *Mom*. It didn't say anything in Korean. It said SOLAR."),
    C(O("(Answer it.)", [
        N("She opened it with her thumb and put it to her ear."),
        N("Breathing. Somebody settling a receiver against a shoulder. Then a voice, close, warm, a little amused, the voice of a girl who has just come in from somewhere nice."),
        N("{%*Hi. It's me.*%}"),
    T('solar', 'neutral', "Who gave you this number?"),
    N("*You did. You've had it all year. You just never rang.*"),
        N("It was. She had heard it on a tape of Sakura's and through a paper door in a house by the river, and out of three white mouths in three rooms last week. Never this near. It was the voice she used. Not the one she heard in her own skull; the one other people got. Each word set down exactly where the listener would want it."),
        // CG: eqx-s6-offer — a dorm room at night, one lamp: a girl sitting on the edge of her bed in profile with a red flip phone at her ear, her hair half tied, tomorrow's clothes laid out on the chair beside her; in the black window glass, where her reflection should be, the same girl faces out, smiling straight at the viewer, perfectly lit. Equinox style.
        { cg: 'eqx-s6-offer' }, // art wired Dec 18
        N("*I know what you've got on the chair. I know about the bag on the door. One bag. I thought that was sweet.*"),
        N("*You've been trying to work out which. Haven't you. All week, in the bath, on the stairs. Which house. Which two you say not yet to. Who has the room made up and nobody in it till autumn.*"),
        N("{_*You don't have to choose.*_}"),
        N("She had known it was coming. It was the only sentence the thing had. She had heard it out of a barman and a nurse and a monk's dead wife, always half a tone off, a record played a shade slow. It wasn't off now. It was right in the middle of the note. It was the first time anyone had said it to her in a voice that knew how."),
        N("*I've done it already. It's no trouble. I was you in all three for a month and nobody minded. Your dad laughed. Your mother slept. You can have the snow and the stairs and the dog. Every morning. All of them at once, the way it was on the sixth, only it stays.*"),
        N("*Nobody waits. Nobody leaves a light on for a girl who's somewhere else. You don't go up a rope tomorrow. Nobody goes back down into a field on Sunday. He can stop holding the dark up; he's tired, you know he is, you can hear it in his door.*"),
    N("She looked at the hall without meaning to. A hand's width of dark."),
    N("*He'd never say. That's what he's like. You'd have to do it for him.*"),
        N("*And you never have to stand in a hallway again and pick who gets you.*"),
        N("It didn't ask. It didn't say *will you*, or *do you want*. It waited, breathing, kindly, with all the time there was. In the window across the room her reflection sat on the edge of a bed with a phone to its ear, and it seemed to her that the reflection was a little better lit than she was."),
        N("She thought of three mothers. That was the thing: it had gone straight to the place. Not the rope, not the town. A woman at a sink with her back to a door, listening for it. Three of those. And she could have all three turn round."),
    N("Her hand hurt. The line the thread had cut across her palm on Monday had opened again where she was gripping the phone. She could feel it wet against the plastic."),
    N("*That stops, too,* said her voice. *Everything like that stops. I checked.*"),
        C(O("Yes.", [
            N("It was a small word. It came out easily. Her shoulders went down an inch, and she realized they had been up for a year."),
            N("*There,* said her own voice, pleased, and very near. *There. That's done.*"),
            N("The line didn't click. It went quiet, like a room after someone has got into bed. She shut the phone. In the window her reflection shut its own, and smiled at her, and for the first time since March the smile was hers to the last corner."),
    N("On the chair, tomorrow had been put away. The sweats, the shirt, the shoes. She hadn't seen it happen. The hair tie was round her own wrist. On the desk the three sheets each had a letter on them, a whole one, in her hand, signed. She didn't need to read them. They said what each of them wanted."),
    { n: "Down the hall a door that had stood open a hand's width swung to, gently, by itself, and latched. Nobody needed it open.", sfx: 'latch' },
            N("Outside, the dark lifted. All at once, as it always did. It was noon."),
            { cg: null },
            { flag: 'eqx-end-held' },
            { end: 'eqx' }
          ]),
          O("No.", [
            N("Her voice cracked on it. One syllable, and it went in the middle, like a boy's. She hadn't said it nicely. She hadn't set it down where anyone would want it."),
            N("The breathing on the line went on. It wasn't offended. It couldn't be."),
            N("*You don't have to,* it said, gently. It meant: decide tonight. Go up. Mind."),
            T('solar', 'serious', "I know I {_don't_}."),
            N("She said it in the other voice. The one inside her skull. It sounded thin in the room, and a little hoarse, and nobody had ever needed it for anything."),
            T('solar', 'neutral', "I'd like to. Choose. I've never done it on purpose. I want to see what I pick."),
    N("*It'll hurt,* said her voice. It wasn't a threat. It was telling her, as you'd tell somebody it had come on to rain."),
    T('solar', 'neutral', "Yeah. I think that's how you know it's yours."),
            N("Nothing on the line. Then, very quietly, the sound of a receiver being set down in its cradle in the hall of a house. She couldn't have said which house. All three had a hall."),
            { cg: null },
            N("She shut the phone. In the window her reflection was a girl with her hair half tied, badly lit, with her mouth open a little. It looked tired. It looked like someone you would have to ask twice."),
            { n: "The phone buzzed in her hand. Once, and again, and a third time, the plain buzz it had always had.", sfx: 'beep' },
            { phone: [{ from: 'Mom', t: "are you up? no reason. go back to sleep" }, { from: '엄마', t: "불 켜놨다." }, { from: 'Mom', t: "Rice in the cooker." }] },
            N("Three threads, red, down the little screen. None of them asked her anything. She read them in the order they'd come, top to bottom, and then put the phone under her pillow with all three open, and finished tying her hair."),
            { flag: 'eqx-s6-refused' }
          ]))
      ]),
      O("(Let it ring.)", [
        { n: "She held it in her lap and watched the window flash. SOLAR. SOLAR. It rang eleven times. She counted; she'd spent a month beside a girl who counted, and it had rubbed off.", sfx: 'beep' },
    N("At the sixth she had her thumb on the hinge. She looked at the thumb. It was hers; she could move it or not. Down the hall somebody turned over in bed, and the springs spoke."),
        N("She knew what it would say. It only had the one sentence. She had heard it from a barman and a nurse and a monk's dead wife, and she found she didn't need to hear what it sounded like in her own mouth. She could guess. It would be very good."),
        N("On the twelfth ring it stopped. The little window stayed red a moment longer, as if somebody on the other end were standing with the receiver in her hand, in no hurry, looking at it. Then it went dark."),
    T('solar', 'neutral', "Not tonight."),
    N("She said it to a dark window, in the voice nobody had ever needed for anything, and felt stupid, and didn't take it back."),
        N("In the window across the room her reflection sat on the edge of a bed, badly lit, with its hair half tied. It looked tired. It looked like someone you would have to ask twice."),
        { n: "The phone buzzed in her hand. Once, and again, and a third time, the plain buzz it had always had.", sfx: 'beep' },
        { phone: [{ from: 'Mom', t: "are you up? no reason. go back to sleep" }, { from: '엄마', t: "불 켜놨다." }, { from: 'Mom', t: "Rice in the cooker." }] },
        N("Three threads, red, down the little screen. None of them asked her anything. She read them in the order they'd come, top to bottom, and then put the phone under her pillow with all three open, and finished tying her hair."),
        { flag: 'eqx-s6-refused' }
      ])),
    N("She got up once more. She took the three sheets off the desk, and under each *Mom* she wrote one more word. It was the same word on all three. Then she turned them face down, as you turn a bowl."),
    N("She lay down on top of the covers. Tomorrow was on the chair. In the hall, the door that stood open a hand's width had a line of lamp under it now; he'd heard the ringing. He didn't come. A minute later the lamp went off again, and the dark outside the window held, and held, and she slept in it.")
  ] });

  /* ── C8 · Sat 4/9/2011 · the ascent ── the last morning of the held spring; who holds the rope's foot */
  E.push({ id: 'eqx-s6-ascent', date: '4/9/2011', slot: 'after', flag: GATE, consumes: true, title: 'the foot of it',
    place: 'Gekkoukan High · Courtyard', time: 'Daytime',
    cast: { solar: 'Solar', haechan: 'Haechan', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', eunchae: 'Eunchae', hyein: 'Hyein', hanni: 'Hanni', mitsuru: 'Mitsuru', akihiko: 'Akihiko', yukari: 'Yukari', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', ken: 'Ken', shinjiro: 'Shinjiro', minji: 'Minji', jihoon: 'Jihoon', jaehyun: 'Jaehyun', mark: 'Mark', danielle: 'Danielle', cherry: 'Cherry', chenle: 'Chenle', jaehyuk: 'Jaehyuk', jungwon: 'Jungwon', elizabeth: 'Elizabeth' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'Daytime', bg: 'eqx-s6-courtyard-stage', music: 'tender' }, // art: eqx-s6-courtyard-stage (Act VI art, wired Dec 18)
    N("The dark had lasted until eighteen minutes to five. Nine hours, to the minute. Somebody had written it on the command-room board in a hand that got smaller toward the end of the line, and under it, the date, and under that, nothing. There wasn't a plan to write. There was a rope, and six people, and everybody else."),
    N("Everybody else came up the hill after lunch."),
    N("Nobody had been told to. The chairs from Monday were still stacked against the gym wall and nobody unstacked them. They stood. Forty people in a school courtyard at one in the afternoon, under a noon that had been one in the afternoon for thirty-four days, round a well with two ropes going up out of it, a gold one and an ugly one."),
    N("The six had dressed as for a rehearsal, and looked it. Kazuha was down on one knee doing up the left shoe again with its length of kitchen string. Eunchae had the camera inside her sweatshirt, in a sling made from a scarf, since there wasn't a strap. Sakura had the pink microphone through her belt like a sword."),
    T('sakura', 'neutral', "For the tape. Saturday the ninth. Ten past one by the tower, and noon by the sky, as usual. Conditions: bright. Six going up. I've had two breakfasts."),
    T('eunchae', 'neutral', "Unnie, does it sway? Up there. Nobody's said if it sways."),
    T('yunjin', 'neutral', "It's about to have forty people on the bottom of it. It's not going to dare."),
    N("Chaewon went down the line of them and looked at their hands. Palms, then backs. She had a tin of rosin out of Kazuha's bag, and the look of a nurse with a list. At Solar she stopped, and turned the right hand over, and looked at the red line across the palm where the thread had bitten on Monday. She didn't say anything. She rosined it twice."),
    alive([
      T('mitsuru', 'serious', "The foot of the rope is to be held. All of it, by all of us, for as long as they're on it. I don't know that it does anything. I know what it did to stand on a bridge in December and hold nothing.")
    ], [
      T('akihiko', 'serious', "The foot gets held. All of us, the whole time they're on it. She'd have had it on the board in capitals. I'm just saying it.")
    ]),
    T('akihiko', 'neutral', "I'm front. I've got the grip back. I want to use it on something."),
    N("He was taping his hands. He did it slowly, each turn laid flat on the last, and when he'd finished he opened and shut them, and nodded at them."),
    T('shinjiro', 'neutral', "There's rice balls in the blue bag. Six and one. Salmon. Don't open it on the rope."),
    T('yukari', 'neutral', "I restrung last night. If anything comes down that thing that isn't you, it's getting an arrow in it. That's my whole contribution. I'm fine with it."),
    T('junpei', 'neutral', "Odds on sunset. I've had the page open a month. Closing the book at one-fifteen: everybody in this yard's got money on tomorrow, and the house isn't taking the other side."),
    T('aigis', 'neutral', "I will hold from the left. My hands are thirteen degrees. They will not tire and they will not be comfortable. I consider both an advantage."),
    T('ken', 'serious', "Koromaru's not moving and neither am I."),
    N("The dog was under the knot, where he'd been since Monday. He had let Ken put the red vest on him. That was all the comment he made."),
    T('ken', 'neutral', "He's smelled every one of your shoes. Twice. That's him saying it."),
    T('fuuka', 'neutral', "I'll have you to eighty. After that I've only got the sound of the six of you. Stay loud. Please stay loud."),
    T('chenle', 'neutral', "I've got a mic taped to the ugly rope at shoulder height. If it hums, it's holding. If it stops humming I'm going to say a word my mom doesn't know I know."),
    T('minji', 'neutral', "Lens cap's in the bin. I'm shooting the bottom of the rope. Just the bottom. Hands. I want the hands."),
    T('jihoon', 'neutral', "Car's at the foot of the hill with the engine running. I don't know what for. I'd just rather it was."),
    T('jaehyun', 'neutral', "I've done a head count of the guesthouse and we're all here, and I'm told someone else has the real one."),
    T('mark', 'neutral', "I can't— I don't have a thing. I can pull. I'm pretty good at carrying stuff."),
    T('danielle', 'neutral', "I brought gloves for whoever's hands go. Gardening ones. Nine pairs. Don't laugh."),
    T('cherry', 'serious', "If one of you falls I'm not catching you. I'm saying that now so you don't."),
    T('jaehyuk', 'neutral', "The club holds the rope. Moved, seconded, carried. The minutes will say it held."),
    N("Hanne didn't say anything. She was on the well's lip in the blue coat with the viola across her knees, not playing yet, tightening the bow a quarter turn at a time. When Solar passed she put out her left hand, all five fingers of it, and laid it flat on Solar's arm, and took it away."),
    N("At the corners of the yard stood four boys. The gate end, the bicycle shed, the low wall, the gym door. There were four lengths of washing line run out from the foot of the six-colored rope to four staples in four walls. Jungwon had put them in on Tuesday. He'd said it was to stop the foot whipping."),
    T('jungwon', 'neutral', "It isn't in any manual. I simply looked at the yard and it wanted bracing in four places. I've stopped arguing with that sort of thought this month."),
    N("He had the end of his line wound once round his fist. So did the other three. None of them had looked to see what the others were doing."),
    T('elizabeth', 'neutral', "I'll keep the door. It's neither open nor shut. I intend to be standing beside it when it makes up its mind."),
    N("Hyein had come to the front. She had a canvas shoulder bag with a spool of something in it and a pair of scissors on a string round her neck."),
    T('hyein', 'neutral', "I'm coming. Not to fight. You're going to get to the top of that and need to tie it on to something, and you'll all stand there going *oh no* like Monday."),
    T('hanni', 'sad', "She asked me. Last night. I said, are you asking or telling. She said telling. So."),
    N("Hanni let go of her sleeve. She did it one finger at a time, and then she put both her hands on the rope, low down, under the knot, and didn't look at anybody."),
    T('chaewon', 'neutral', "Six in."),
    N("She said it with her eyes on each of them. Then she looked at Hyein, and at the scissors."),
    T('chaewon', 'neutral', "And one. I'll count her. She stays where she's put."),
    N("That left him."),
    N("He was by the persimmon, where he'd stood on the fourteenth of March with a headset in his hands. He didn't have a headset. He didn't have a jacket on, either; shirt sleeves, in the white noon, and the ring on his hand. He wasn't standing in the line."),
    T('haechan', 'neutral', "I'm not coming up."),
    N("Yunjin's head came round. He didn't look at her."),
    T('haechan', 'neutral', "Not on that. I've got somewhere else to be."),
    T('yunjin', 'serious', "You're not coming."),
    T('haechan', 'neutral', "I didn't say that. I said not on that."),
    T('yunjin', 'neutral', "...Fine.{|} No, fine. He's never once been where I put him."),
    C(O("Where?", [
        T('haechan', 'neutral', "You'll see it. Or you won't; that's sort of the idea."),
        T('haechan', 'neutral', "There's no moon tonight where I need one. I looked it up. It's six days old and it's over the wrong half of town. So I'm going to have to walk.")
      ]),
      O("(Don't ask.)", [
        N("She didn't. She looked at him, in his shirt sleeves, with his hands in his pockets, and he looked back as he always had: flat. Then not."),
        T('haechan', 'neutral', "Thanks. I had a whole thing prepared and it was bad."),
        T('haechan', 'neutral', "There's no moon tonight where I need one. It's six days old and it's over the wrong half of town. So I'm going to have to walk.")
      ])),
    T('haechan', 'neutral', "Go up. Do the thing. When you can't look at it, don't. That's my bit."),
    dating('haechan', [
      N("He took one hand out of his pocket. He put two fingers under her chin, in front of forty people and three cameras, and tipped her face up, and looked at it a second, as you'd check a thing you were about to be without for a few hours. Then he kissed her. It was short. It was the kiss you give somebody at a station when the train is already in."),
      T('haechan', 'smirk', "Don't make a face. I've seen you do worse in a laundry room.")
    ], [
      N("He took one hand out of his pocket and held it out beside hers, flat, palm up, the way he had in a kitchen on a Monday in March when neither of them had anything to call. He didn't touch her. He held it there level with hers until she'd seen."),
      T('haechan', 'neutral', "Still got it. Go on.")
    ]),
    N("She put her hands on the rope. Tape, cord, cable, ribbon, strap, and under her right palm the red thread, biting a little. Behind her forty people took hold of the foot of it. She felt that. It came up through the braid like a floor."),
    N("The first body-length was the worst. The braid turned under her weight and brought her round to face the school, and then the gate, and then forty people with their heads tipped back. Hanni had her eyes shut and her forehead down on her own two fists on the rope."),
    T('junpei', 'neutral', "{^Don't look down!^} Or, like, do. We're all here. It's a good view of us."),
    { n: "On the well's lip the bow came down on the string. One line, low, steady.", sfx: 'pluck' },
    N("She climbed. When she looked down, from the height of the second-floor windows, the courtyard was a ring of upturned faces and a knot of hands, and four boys at four corners with their lines taut, and under the persimmon there was nobody at all.")
  ] });

  /* ── C9 · Sat 4/9/2011 · OPERATION 5 · the third rope ── the Still Hour, ↑81, the summit: the Answer, and the eclipse.
     One battle line (the op has three phases inside it; build notes §7). The story sits round it in three blocks:
       BEFORE  the climb, the summit, how it answers first, and the one story use of Six Strands (the card);
       BATTLE  { battle } (phases 1–3; phase.js carries the short cut-ins);
       AFTER   the Veil and the eclipse told whole: how the last four minutes of the fight went.
     If phase.js can ever play scene lines between phases, the blocks marked PHASE 2 / PHASE 3 below are where they cut. */
  E.push({ id: 'eqx-s6-0409', date: '4/9/2011', slot: 'evening', flag: GATE, consumes: true, title: 'the third rope',
    place: 'The Sky · The Third Rope', time: 'The Still Hour',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', hyein: 'Hyein', haechan: 'Haechan', fuuka: 'Fuuka', chenle: 'Chenle' },
    scene: [
    { place: 'The Sky · ↑80', time: 'Evening', bg: 'eqx-s6-hall-court', music: 'tension' }, // art: eqx-s6-hall-court (Act VI art, wired Dec 18)
    N("It was five hours to eighty on a rope with nothing beside it to stand on. They did it in silence, mostly, a body's length apart: Yunjin first, then Chaewon, Sakura, Solar in the middle, Kazuha, Eunchae, and at the bottom, with her bag bumping on her hip, a girl with a pair of scissors round her neck who swore steadily in two languages and never once asked to stop."),
    N("You learned the rope by the yard. There was a stretch where the tape lay outermost and your palms stuck and came away with a small sound. A stretch of cable, slick, that you had to grip with your knees. Ribbon, which was kind. The strap, which was the best hold of all, woven, with a grain to it. The cord burned. And all the way up, in the heart of the braid where your fingers closed, the thread, which was thin, and cut a little, and never once gave."),
    N("At nine they went up through a plywood stage. Six crosses of blue tape, and dust, and a water bottle somebody had left on the fourteenth of March with an inch still in it. Sakura told the tape so. At forty the rope passed through the black water without a ripple, and for the length of that floor they climbed in their own reflections."),
    N("Then the garden, twenty floors of it, the beds dug over. Kazuha put out one hand in passing and touched the stem with six heads, as you'd touch a doorpost. Nobody touched the dark stalk that leaned in beside it. It had a bud on it still, shut."),
    T('fuuka', 'neutral', "Sixty. You're on time. Chaewon-chan, I have six, and one more a little behind."),
    T('chaewon', 'neutral', "I have her. She's swearing. I can count her by that."),
    N("Nothing fell in the Hall. The paper lay where it had settled a week ago, in a drift to the ankle, and their rope went up through the middle of the court past tier on tier of green doors. Behind one of them somebody's kitchen light was still on."),
    T('hyein', 'neutral', "Who puts the desk at eighty. Who needs eighty. You could've had your scary desk at twelve."),
    T('eunchae', 'happy', "She's doing great. She's so mad."),
    N("Solar's palms had opened by fifty. The thread, mostly. She climbed on the heels of her hands for a while, and then she stopped noticing."),
    N("At eighty the two ropes came up through the floor of the registry side by side. They got off there. Nothing had been touched. The robe lay in its heap. The split blocks, the salt. The brass mouth hung in the air with a week of nothing under it."),
    N("They ate Shinjiro's rice balls sitting on the Clerk's desk, in a row, with their feet hanging. Six and one. Nobody could taste them. Everybody finished."),
    T('kazuha', 'neutral', "It's salmon."),
    T('sakura', 'neutral', "He said salmon. I can't taste it. I'm only reporting what he said."),
    { n: "Eunchae photographed the robe on the floor. Then the split stamps. Then she set the camera on a shelf at the far end of the aisle, on the timer, and ran back for the desk; she didn't make it, and in that picture five girls on a desk are looking at one in the air.", sfx: 'run-concrete' },
    T('hyein', 'neutral', "I'm staying on this floor. I'm not proud. I'll sit on the scary desk and hold the scissors, and when it's dead, somebody shout."),
    T('yunjin', 'neutral', "When it's dead I'll shout."),
    T('hyein', 'neutral', "And if it's not dead?"),
    T('yunjin', 'neutral', "Then nobody's going to need a knot. Eat your rice."),
    T('hyein', 'neutral', "What's it like? The thing up there."),
    T('chaewon', 'neutral', "We haven't seen it."),
    T('hyein', 'neutral', "You're climbing eighty floors to hit something you haven't seen."),
    T('sakura', 'neutral', "It's said one sentence all month. We know the sentence."),
    N("Solar went and stood in the arch. The gold went up from the threshold as far as a house is high, and frayed, and there was the ribbon. Beside it their own rope went on. Past the brush of the gold's end, past the length of nothing, up; a line of six colors drawn on the white, getting thin."),
    N("She didn't touch the ribbon. She put her hand on the other."),
    T('yunjin', 'neutral', "Leave it where it is. It's held a year. It'll hold tonight."),
    T('chaewon', 'neutral', "Six in."),
    N("She said it from the middle of the registry, to an empty hall, with nobody at the bottom to hear it. She said it as she'd said it at a nightclub door for a year when the number was a lie and she'd known. Her voice didn't shake. It hadn't shaken since the fourteenth."),
    { place: 'The Sky · The Third Rope', time: 'The Still Hour', bg: 'eqx-s6-summit', music: 'darkhour', soft: true }, // art: eqx-s6-summit (Act VI art, wired Dec 18)
    N("They went past the end of the gold one at a time, and it took each of them the same way. You climbed beside a thing as warm as a wrist for eighty floors. Then it frayed out into a brush of bright hair, and stopped, and there was a ribbon; and after that the only thing in the sky with you was something you had made on a Monday."),
    T('kazuha', 'neutral', "It's colder."),
    T('yunjin', 'neutral', "It's ours. It's the temperature we are."),
    N("At six the light went up."),
    N("They were on the rope, above the gold, when it came. There had been a floor under them for three weeks of white hours: a stage, water, beds of earth, tile. There wasn't one now. The shadows went out, theirs with them, and what was left was six girls on a string in the middle of a page."),
    T('sakura', 'neutral', "Six o'clock. For the tape. The light's gone up. I can't see my own hands, and I'm told that's normal."),
    T('fuuka', 'sad', "I've lost the landings. There aren't any. I've just got you. You sound like, I don't know, like a chord somebody's holding down."),
    T('chenle', 'neutral', "Rope's humming. I've got it on the meter. It's flat as a table. Whatever you're doing, forty people down here have got the other end, and nobody's let go to scratch."),
    N("Solar looked down once. It was a mistake and she made it thoroughly. The town was the size of a plate. The bay, a bridge like a hair. In the middle a gray square that was a school, and in the square a dot that was forty people, and she could no more have picked one out than a grain from a spoon of rice."),
    N("There wasn't any wind. There hadn't been wind in Iwatodai for thirty-four days, and there was none up here; the rope hung as still as a plumb line. That was worse. She'd have liked something to lean into."),
    { n: "She looked for a boy in shirt sleeves walking away from it. Then she looked up, and climbed.", sfx: 'steps-concrete' },
    // BG: eqx-sky-summit — The Sky ↑81: no floor; open bone-white sky in every direction; a rope braided of six colors rising from below and ending in mid-air, six crosses of blue tape set on nothing around its top; far overhead a vast pale spindle, upright, with the sky wound on it in a few loose turns, stopped; hanging at the spindle's foot a brightness too white to have an outline. Equinox style.
    { place: 'The Sky · ↑81', time: 'The Still Hour', bg: 'eqx-s6-summit', music: 'eerie', soft: true }, // art: eqx-s6-summit (Act VI art, wired Dec 18)
    N("The rope ended."),
    N("It didn't fray. It stopped in a knot. A walnut of six colors, ugly, pulled down hard, the twin of the one in the courtyard; and above the knot there was sky. Yunjin had got her arm through a loop of the braid and hung there with her hood back, looking up."),
    N("The shaft was over them. Close, now. Upright in the white like the trunk of something, pale, grained along its length, wider than the school. The sky was wound on it. You could see the turns: a few loose coils of blue so faint it was nearly not a color, the last of a bobbin. It was meant to go round. It had been stopped so long that the coils had sagged."),
    N("And at its foot, where a spindle has its point, hung on nothing, was the thing they'd come up for."),
    N("She couldn't look at it. That was all she could ever have told anyone about it. It wasn't a shape. It was a place in the air where your eyes wouldn't go, and when you forced them, there was a brightness, and in the brightness, for as long as you could stand it, somebody's face turned toward you, glad."),
    T('sakura', 'serious', "Right. For the tape. There's nowhere to stand. I want that understood by anyone listening later. We've come to the top of everything and there's no floor."),
    T('chaewon', 'neutral', "Yes there is."),
    N("She'd had a roll of blue tape round her wrist since the fourteenth of March, like a bangle. She hooked one knee through the rope and leaned out, into nothing, at arm's length, and tore a strip with her teeth."),
    N("She put it down. There was nothing to put it on. She pressed it flat with her thumb, the way she pressed every strip, and took her hand away, and it stayed: a blue line on the air, level, about where a floor would be. She laid another across it."),
    T('chaewon', 'neutral', "I only ever needed the marks. I never once checked what was under them."),
    { n: "She did six. It took her four minutes, hanging off a rope over a town, and she didn't measure. Then she stepped off the rope onto the first cross, in her sneakers, and stood there, with her arms a little out.", sfx: 'steps-concrete' },
    N("It held her. It would hold any of them, Solar understood, exactly there and nowhere else. One at a time they came off the rope."),
    T('sakura', 'serious', "I'm not opening them. Tell me when I'm on."),
    T('chaewon', 'neutral', "Left foot. More. There. You're on."),
    N("Sakura stood on it. Her knees were shaking so that the microphone knocked against her belt. She had described every floor of that sky for a month, and she had her eyes screwed shut like a child being made to taste something."),
    T('sakura', 'neutral', "What's under it?"),
    T('chaewon', 'neutral', "Tape."),
    N("Kazuha stepped across as if onto a stone in a stream, and stood, and bent her knees once to try it. Eunchae went fast, late, with a small shriek."),
    T('eunchae', 'surprised', "{~It gives!~} It gives a bit, it's like a trampoline, I hate it—"),
    T('kazuha', 'neutral', "Bend your knees. It's only a sprung floor."),
    N("Yunjin was last but one, onto the end mark, and she looked to her left before she looked at her feet."),
    N("Solar stepped onto the middle one."),
    { n: "The brightness turned to look at her. She felt it. Every face it had been wearing fell away and it gave her the whole of its attention, as a room does when the person it's been waiting for walks in.", sfx: 'glitch' },
    // ── how it answers: before anything is done ──
    N("Sakura opened her mouth to call it. She had the pink microphone up, with its tail of string where the cable had been."),
    N("And the call was already made. It came out of the air in front of them in Sakura's own voice, bright, perfectly paced, every joke landing: who was on which mark, what the thing above them was, how the next four minutes would go. It was the best she'd ever sounded. She stood with her mouth open and listened to herself finish."),
    T('sakura', 'sad', "...I hadn't decided the last bit yet."),
    N("Chaewon's lips moved. *Six,* said her voice, from above, a half second before she got there."),
    { n: "Eunchae's camera fired by itself. She hadn't lifted it. Kazuha, on the end mark, bent her knees to hold, and was already holding; her weight had been set for her, to the gram, and there was nothing left to do with her legs. Solar went to raise her hand, the one she called with, and found it raised.", sfx: 'click' },
    T('eunchae', 'surprised', "It took one. I didn't press it. It's taken one of all of us and it's, it's really good, the light's perfect—"),
    T('kazuha', 'serious', "I didn't do that. My legs. Somebody's taken the end for me."),
    T('chenle', 'surprised', "Uh. Noona. I just heard me. On the channel. I said *rope's holding*, and I hadn't said it yet."),
    T('yunjin', 'serious', "It's going first. Whatever you're about to do, it's done it. Don't—"),
    N("*Don't want anything,* said Yunjin's gravel, kindly, ahead of her, and she shut her teeth on the rest."),
    T('fuuka', 'surprised', "Solar-chan. Solar-chan, the town. They're all saying it. Every one of them that's gone white, the man at the station, the lady at the rail, all at the same time, I can hear it down every street like a, like a school reciting—"),
    N("She didn't need to say what. It came up the rope through Chenle's microphone, thin, ten thousand mouths a half tone off their own voices. *You don't have to.*"),
    N("Eunchae sat down."),
    N("She did it gracefully, cross-legged on her blue cross, with the camera in her lap. She was smiling. Her eyes were half shut. She looked like a child on a long car journey who has finally been told it's all right to sleep. There wasn't a thing in the world she needed. Solar saw the color go out of her fingernails."),
    N("Kazuha had turned her head. Not toward any of them. Toward a place in the white, off to the left, where there was nothing; and her whole face had opened, and she'd lifted her heel to step off her mark. *I'm home,* said her mouth, without her. She was going to walk to it."),
    N("And Sakura was white to the wrist. Both hands. She was looking at them with interest."),
    T('sakura', 'neutral', "Oh. I don't have to finish. That's— somebody else has it. That's such a relief."),
    N("Three of them, in one breath, before a single thing had been thrown. It hadn't hit anyone. It had only said yes to each of them a little sooner than she could say it to herself."),
    T('yunjin', 'serious', "Hey. {^HEY^}."),
    { n: "She had her right hand up, the gray one, open. There were bells in it. A shaman's cluster, brass, on a short handle; they had come down a rope for her on the fourteenth of March with everything else, and she carried them in her jacket like keys. She shook them once, hard, across the line of marks.", sfx: 'chime' },
    N("It wasn't a pretty sound. It was the sound of something being dropped in a kitchen. Eunchae's eyes came open. Kazuha's heel came down. Sakura swore, at length, and the white ran back out of her hands like milk off a plate."),
    T('eunchae', 'sad', "I was asleep. I was so happy. Don't let me do that."),
    T('kazuha', 'serious', "There was a house. Over there. It had my shoes by the door."),
    N("She was still looking at the place. There was nothing in it. She turned her face away from it by hand, with two fingers on her own jaw."),
    T('yunjin', 'serious', "Nobody's home yet. Nobody sit down. Chaewon. It's got the order. Break the order."),
    N("Chaewon looked along the line. One face after another. Solar saw her do what she'd done ten thousand times at a rope outside a club, and then, for the first time, saw her do it wrong on purpose."),
    T('chaewon', 'serious', "Four. One. Six. Two. Five. Three."),
    N("Above them, the bright place stammered. *Four,* it had said with her, and *one*; and then it had said *two*, sweetly, alone, into a silence, and been wrong."),
    T('chaewon', 'happy', "It can only answer what's next. So nothing's next. Count like that. Everybody. Think like that."),
    N("Sakura sang. One note, flat, the wrong one, on purpose. Above them her own voice came in on the right one, and hung there by itself, sounding foolish."),
    T('sakura', 'happy', "Ha! It can't do bad. It's never been bad at anything in its life!"),
    N("Kazuha, who had not fallen out of a turn since she was nine, fell out of one. Eunchae photographed her own thumb."),
    T('yunjin', 'happy', "That's it. Be worse. Everybody be worse."),
    T('eunchae', 'happy', "I'm so bad at this! I'm the worst I've ever been!"),
    N("It was working. For the length of a breath the brightness answered nothing. It hung, as a waiter hangs who has brought the wrong dish to the right table. Then it found the trick of them again, and Kazuha's fall happened above her, finished, a beat before her own."),
    T('chaewon', 'serious', "It learns. It's faster than us at being us. We can't do this one at a time."),
    // ── PHASE 2 (story block): the one story use of Six Strands ──
    N("Solar looked at the five of them on their marks. A girl who'd just counted wrong for the first time in her life and was shaking with it. One with a dead microphone. One standing like a stone. One with a camera clutched to her stomach and her face wet. One at the end of the line with her hand still up."),
    N("It could answer any one of them. It had three lives of each on file. It knew what Solar would do before she did, because Solar had always done what the room needed, and it was the room."),
    N("So she didn't do anything. She put out her hands. Both, to the sides, open."),
    N("Nobody had planned it. Kazuha took the right one. Chaewon took the left. Sakura's hand closed on Chaewon's wrist and Eunchae's on Kazuha's, and Yunjin reached across from the end with the gray hand and took hold of Eunchae's sleeve, and the line of six marks pulled into a ring with one of them in the middle."),
    N("Kazuha's hand was dry and hard as a bannister. Chaewon's was wet. Solar could feel a pulse in each of them, and the two weren't together. Nothing about the six of them was together. It was six people holding on."),
    N("It wasn't a thing any one of them did. That was the point of it; that was the whole trick, and they had never needed to be taught. There wasn't a first hand. Nobody led. There was no *next* in it for anything to get in ahead of."),
    T('solar', 'serious', "On purpose."),
    N("She only said it once. They all said it with her. It wasn't quite together."),
    { summon: 'six-strands', name: 'Six Strands', sub: 'On purpose.' }, // NEEDS: summon art six-strands (the story's one use of the card: all six on screen, Solar a strand like the rest)
    N("It went up from them. She couldn't have said what it was. Not a blow. Something laid over and under, six colors, with a red line in the heart of it. It went into the place they couldn't look at and for the length of a heartbeat the brightness had an edge. A rim. A side it was coming from. Behind each of them, on the white air, a shadow jumped out long."),
    N("It had been touched. Nothing had ever done a thing to it that it hadn't granted first."),
    T('fuuka', 'surprised', "There's a chord. There's a chord again. It isn't in tune. Oh, it's lovely."),
    T('sakura', 'serious', "It felt that. I'm calling it. First hit of the night goes to the visitors, and I called it, me, nobody else, after it happened."),
    N("The bright place drew in. And then, for the first time since the fifth of March, it put something between itself and the people looking."),
    N("Three of them. Let down out of the glare on three strands of gold, slowly, turning a little, the way lamps are lowered in a temple hall. Bone-white. Hair, skin, the folds of a school skirt, the laces of the shoes. They had broken, each in her own room, ten days ago, and Solar had stood there each time and watched the salt run. Somebody had put them back together. You could see the joins. A line across a cheek. A line at each wrist. A shoulder set a finger's width too high. The cracks had been filled with something whiter than the rest, and shone."),
    N("Each one had {%her face%}. The one that fit."),
    N("They didn't speak to her. They hadn't anything to say to her. They turned, on their strands, toward the five on the marks, and each of them smiled at whoever she was facing, particularly, as if she'd found her in a crowd."),
    N("The one on the left had found Eunchae. It looked at her as an older sister looks at a girl who has done well. Eunchae's chin had come up. She couldn't help it."),
    N("The middle one was turned to Chaewon, with its head a little on one side, counting her, and getting it right."),
    N("The third looked at Yunjin; and then, with the most exquisite tact, a little to Yunjin's left, at a mark that had stood empty all her life, as if it knew whose that was and was sorry to be late."),
    T('yunjin', 'serious', "Oh, you can piss off."),
    N("Solar looked at the three of her. It was like being shown photographs by somebody who loved you. She was better in all of them."),
    T('eunchae', 'sad', "Unnie. Don't look at them. They're doing {%your eyes%}."),
    T('kazuha', 'neutral', "They're tied on. Look. It's holding them like we were holding you."),
    T('yunjin', 'serious', "Then it learned that off us about ten seconds ago. We've been doing it a lot longer. Six. Marks. Again."),
    T('chaewon', 'serious', "Again."),
    { battle: { id: 'eqx-s6-0409', op: 'eqx-s6-0409', kind: 'operation', title: 'The Third Rope', desc: 'At the top of the sky, under a wheel that has stopped: the thing that says yes. It answers before you ask. It has three of her on strings.', forced: true } }, // NEEDS: op eqx-s6-0409 (The Answer, Lv 76 / 77 / 78, three phases; the scripted cover in phase 3 and the one-off duo finisher "Eclipse", build §7 and §9)
    // ── PHASE 3 (story block): the Veil and the eclipse, told whole ──
    { place: 'The Sky · ↑81', time: 'The Still Hour', bg: 'eqx-s6-summit', music: 'eerie', soft: true }, // art: eqx-s6-summit (Act VI art, wired Dec 18)
    N("It ended in the dark. It took about four minutes. This is what was in them."),
    N("The three were gone by then. The strands had parted, one and two and three, and each white girl had hung a moment longer on nothing, smiling, and then come apart along her mended places and gone down past the marks in a long soft pour. Salt, for a while, falling on a town."),
    N("What was left had no more to put in front of itself. So it let them see it."),
    N("It was smaller than she'd thought. It hung under the point of the shaft, where it had always been, the size of a person. A drape of light, fine as breath, with a brow band, and small bright things along the hem that would have rung if anything up here moved. She knew it. She had worn it out of her own back for a year. It was what had stood between her and the glare and taken the edge off, and shown each person in every room the face they could bear."),
    N("There was nobody in it. It was turned toward them, open, and it shone."),
    N("And nobody could look."),
    N("That was all it did. It didn't strike. It showed. Chaewon had her forearm across her face and was saying a number, over and over, under her breath, the same one, and crying with relief because it was right. Sakura had gone quiet with her head tipped, listening to a silence that somebody else was holding for her. Kazuha had her eyes screwed shut and both arms out for balance, and she was leaning, slightly, as if a hand had been laid on her shoulder that said *I'll take the end. Rest.*"),
    N("Eunchae was turned right round on her mark with her back to it, and her face was lit from in front. Whatever she saw was on that side too. Everyone in it had turned round to wait for her."),
    N("Yunjin was looking at her own right hand. The gray one. It was held out. It was being held, and it was warm."),
    N("None of it was aimed. That was the worst of it. It wasn't a weapon. It was only what the thing was for, with no one inside to say *enough*."),
    N("At the bottom of a rope, forty people had let go. Not all at once. One after another the hands came off the braid, gently, as you put down a thing you were minding for a friend who has come back. Akihiko's were the last. He stood looking at them in the white light, shut, with his whole face at rest."),
    N("The dog didn't let go. He had the foot of the rope in his teeth. And four lines stayed taut to four walls. Nobody at the corners had been offered anything; what looked down that rope looked straight past them, as you look past a doorpost."),
    N("Solar had her eyes shut. It made no difference. It was her veil; it knew the way in. It showed her a kitchen. Then it showed her another, and a third, and in each of them a woman at a sink with her back to a door, who heard something, and turned off the tap, and began to turn round."),
    N("The first had flour on her wrist. The second had her hair half up. The third had a set of keys in the hand she'd turned the tap off with. Solar knew she would run. That was the part she couldn't bear: she would run to all three, and not one of them would be surprised."),
    N("She couldn't lift her hand. You can't hit what you can't look at. You can't even want to."),
    T('fuuka', 'sad', "I can't hear you. Any of you. There's no chord. There's just one note again, it's so loud, please, somebody say something—"),
    N("*When you can't look at it, don't.*"),
    N("She'd been given that at the foot of a rope by someone with his hands in his pockets. She had taken it for a joke. She did the only thing left that it hadn't already done for her. She stopped trying."),
    N("The back of her neck went cool."),
    { music: 'night' },
    N("She knew it before she knew what it was. She'd known it on a plywood stage, with her back to it, unable to turn. In a courtyard, with a red thread in her fingers. Somebody passing behind her, close, unhurried, from one side to the other, and the brightness coming off her like a hand lifted from a shoulder."),
    N("He didn't pass behind her this time."),
    N("He came across the front. There wasn't a floor there. There were six crosses of tape and the places between them, and past the last cross, air; and he walked on it in his shirt sleeves as he'd walk across a kitchen, from the left, where nothing was, toward the right. He didn't step on a single mark. He went between Yunjin and Eunchae and between Kazuha and Solar, across the middle of the count, and Chaewon, with her arm over her eyes, said *oh* as if she'd been touched."),
    T('sakura', 'neutral', "Somebody's turned the lights down. For the tape. Somebody very rude has got in front of the—"),
    N("He stopped in front of Solar. Between her and it. With his back to the brightest thing in the sky and his face to her."),
    { dark: true },
    // CG: eqx-s6-eclipse — total eclipse at the top of the sky: a young man in shirt sleeves seen from behind as a pure black shape, hands in his pockets, standing on nothing; all round his outline a thin fierce ring of white-gold light, flaring at one shoulder like the diamond of a ring; the ring's light is the only light there is, and it falls on five girls on crosses of blue tape with their faces lifted and their eyes open, and on the one girl he faces, whom we see only as the source of it. Stars behind. A vast stopped spindle overhead, dark. Equinox style.
    { cg: 'eqx-s6-eclipse' }, // art wired Dec 18
    N("It went {!dark!}."),
    N("Not his dark, the one that came at eighteen minutes to eight like a shutter. This went from the middle outward. One moment there was a white she couldn't open her eyes in, and the next there was a boy's head and shoulders, black, cut out of it; and then the black had spread to the edges of everything, and there were stars."),
    N("She had forgotten stars. There were a great many. They were behind him, and behind the shaft, and under her feet."),
    N("It was cold. She hadn't been cold since March. Her breath showed, and his did, and the two of them crossed in the space between."),
    N("The kitchens were gone. Nothing was showing her anything."),
    N("She opened her eyes, and there was light after all. A ring of it. Thin, fierce, white going to gold, drawn round the outline of him: round his hair, his ear, the line of his shoulder, the bend of his elbow where his hand went into his pocket. It poured past his edges and went out across the air, and it was the only light in the sky."),
    N("It took her some time to understand that it was coming from her."),
    N("It was hers. All of it, the whole noon, the thing she'd called down a rope on a Monday in March. It had been in her for twenty-six days with its face bare and she'd never once seen it, because you don't see the lamp you're carrying. She saw it now because he was in the way. He was exactly the size of it. He always had been. And what got round him was the ring."),
    T('haechan', 'neutral', "{.Hi.}."),
    T('solar', 'neutral', "How did you get up here?"),
    T('haechan', 'neutral', "Walked. It's further than it looks. Don't move, I've just got it lined up."),
    N("He was squinting. Not at what was behind him. At her. He had his chin down and his eyes narrowed like a man looking into a low sun, and there was sweat at his hairline, and his mouth had the corner in it."),
    T('haechan', 'smirk', "You're a lot, by the way. From the front. Nobody tells you that. They can't see to."),
    T('solar', 'neutral', "Does it hurt?"),
    T('haechan', 'neutral', "It's a sunburn. On the back of everything. I'll live. Don't make me turn round to show you."),
    N("Somebody laughed, off to the right; a cracked, wet bark. Yunjin. She had her eyes open. They all had. Five girls on five marks, looking straight at Solar, in the light of the ring, with nothing over their faces and nothing over hers."),
    T('eunchae', 'surprised', "I can see you. Unnie. I can see you. You've got your hair tied wrong."),
    T('chaewon', 'sad', "She looks tired."),
    T('kazuha', 'neutral', "She looks like herself. I didn't know I'd never seen it."),
    T('sakura', 'sad', "I've described her for a year. I got her wrong. She's got a line, there, by her mouth. I never put that in."),
    T('yunjin', 'neutral', "Hi, wifey."),
    N("That was all she said. She had the gray hand over her mouth."),
    T('fuuka', 'surprised', "{^It's dark!^} It's gone dark down here, it's only ten to seven, there's a, everyone's in the street, there's a black sun with a ring round it over the school and they're all just looking at it. They can look at it."),
    T('chenle', 'neutral', "They've stopped. The white ones. Mid-word. The whole town went *you don't* and quit."),
    T('chenle', 'surprised', "And everybody's got their hands back on the rope. Nobody told them. Akihiko-hyung's crying and pulling at the same time."),
    N("Past his shoulder, in the dark, something hung."),
    N("It had no light of its own. It had never had any. It was a drape of fine stuff with a brow band and a row of small bells, gray now, the gray of a dress on a hanger in a room with the lamp off, and where the ring's light touched it you could see the weave. It was turned toward her. It had only ever had the one person to turn to."),
    N("It came. Slowly, round the edge of him, the way a scarf comes off a chair when a door opens somewhere. It crossed the last of the air and settled against her two hands, which were up, which she hadn't meant to put up, and lay there. It weighed what a breath weighs."),
    N("She was holding it inside out. The face was on the far side. She had the inside, the part that went against the skin."),
    N("She looked."),
    N("There wasn't anything on it. She didn't know what she'd expected. Some print of her, a hollow where a nose went. A year of her breath. It was smooth. It was perfectly, carefully blank, like the back of a mirror. It had been whoever they needed in three lives and a fourth, and in all that time it had kept nothing of the one who wore it."),
    N("It would go on easily. She knew exactly how. You lifted it and bent your head."),
    C(O("(Fold it.)", [
        { n: "She folded it. In half, and in half again. The bells made a small sound against each other, the first they'd made all year.", sfx: 'chime' }
      ]),
      O("(Hold it out at arm's length. Look at the outside.)", [
        { n: "She turned it round and held it away from her, and for one breath had what everyone else had always had: the front. It was lovely. It was so glad to see her. She looked at it until she was sure she'd know it again, and then she folded it. In half, and in half again. The bells made a small sound against each other.", sfx: 'chime' }
      ])),
    N("She didn't put it on."),
    T('eunchae', 'neutral', "Can I—"),
    N("She had the camera up. She lowered it again by herself."),
    T('eunchae', 'neutral', "No. That one isn't mine."),
    N("Her face was cold in the dark. She hadn't known a face could be that bare. He was looking at it, with his eyes screwed up, from an arm's length, and he had stopped smirking."),
    T('haechan', 'neutral', "There you are."),
    T('haechan', 'neutral', "You've got about a minute. I looked that up too. Then I'm going to have to move, and I'd finish it before I do, because I'm not doing this twice in one night. My back's on fire."),
    T('solar', 'neutral', "Stay there."),
    T('haechan', 'neutral', "Where am I going to go?"),
    N("She didn't call. She hadn't had to call since the fourteenth of March. She stood on a cross of blue tape with a folded veil in one hand and let go of the rest. All of it. The whole noon. She didn't hold a thing back for anyone to look nice in."),
    { summon: 'haenim-ascendant', name: 'Eclipse', sub: 'The moon covers the sun.' }, // NEEDS: the duo finisher card (Solar + Haechan): Haenim, Ascendant as a ring of light round Dalnim's black disc
    N("The ring flared. At his left shoulder first, one point, a bead of white so hard it had corners; and then all the way round. It went past him on every side at once and up, and it struck the shaft, and the shaft, for the first time in thirty-four days, had a light side and a dark."),
    N("There was nothing at its foot. A place where the air was a little worn."),
    N("It hadn't died. It hadn't been alive. It was an answer, and there wasn't anyone left up there who was asking."),
    T('fuuka', 'neutral', "The note's stopped. The one note. I've had it in my ears for weeks, and I didn't know how loud it was until now."),
    N("The spindle stood in the dark above them with nothing round its foot. It was plain. A pale shaft with the sky wound on it. It had never been the thing they fought, and it hadn't been on its side. It was only what the thing had been standing in front of."),
    { cg: null },
    // CG: eqx-s6-veil — close, in the ring's light: a girl bare-faced and tired, hair half tied, holding in one hand a folded square of pale gauze with a brow band and a row of tiny bells; facing her, an arm's length away, a young man in shirt sleeves with his back to a blaze of light and his eyes narrowed against her, one hand held out, palm up, for the cloth. Stars. Equinox style.
    { cg: 'eqx-s6-veil' }, // art wired Dec 18
    N("He had his hand out. Palm up, flat. She hadn't seen him take it from his pocket."),
    T('haechan', 'neutral', "Give it here. You'll lose it. You lose everything, you lost a shoe in a canal."),
    N("She put the folded thing in his palm. He looked at it. He put it in his back pocket, where there was already a slip of blank paper folded in four."),
    T('haechan', 'neutral', "I'll mind it. You can have it for weddings."),
    { cg: null },
    { dark: false },
    { music: 'tender' },
    N("He moved. One step, to the side, off the line; and the light came round him and was only light. Evening light. It had a color. It lay along the six crosses and the faces over them and it came from where she stood, and nobody had to turn away. It was still the brightest thing up there. It was just that you could see by it."),
    T('kazuha', 'neutral', "I've got a shadow."),
    N("They all had. Five of them, long, laid out behind each girl across the blue crosses and on over the edge of nothing; and a sixth, his, shorter, because he stood nearest. Solar looked down at her own feet. There wasn't one. She had expected to mind."),
    N("Chaewon was looking at him. At his feet. He had stepped back, without noticing, into the one place in the ring that hadn't a mark."),
    T('chaewon', 'neutral', "Six."),
    T('chaewon', 'neutral', "And him. He stayed where I counted him. Once. For four minutes. I'm writing that down."),
    T('haechan', 'neutral', "Don't get used to it."),
    N("Yunjin had leaned back over the edge of her mark with one hand on the rope. She put two fingers in her mouth and whistled, down, past the gold, to a girl on a desk."),
    T('yunjin', 'happy', "{^HYEIN-AH. IT'S DEAD. BRING THE SCISSORS.^}"),
    N("A long way below, faint, hoarse, and extremely put out, a voice said that it had been dark, actually, that nobody had warned anybody about dark, and that it was coming."),
    { flag: ['eqx-s6-turned', 'eqx-end-turning'] }
  ] });

  /* ── C10 · Sat 4/9/2011 · the turn ── the rope round the spindle; everyone on one rope */
  E.push({ id: 'eqx-s6-turn', date: '4/9/2011', slot: 'late', flag: GATE, consumes: false, title: 'a hand’s width',
    place: 'The Sky · ↑81', time: 'Late Night',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', hyein: 'Hyein', haechan: 'Haechan', hanni: 'Hanni', akihiko: 'Akihiko', mitsuru: 'Mitsuru', junpei: 'Junpei', yukari: 'Yukari', ken: 'Ken', fuuka: 'Fuuka', shinjiro: 'Shinjiro', jaehyun: 'Jaehyun', danielle: 'Danielle' },
    scene: [
    { place: 'The Sky · ↑81', time: 'Late Night', bg: 'eqx-s6-summit', music: 'tender' }, // art: eqx-s6-summit (Act VI art, wired Dec 18)
    N("Hyein came over the last of the rope on her stomach, like someone getting out of a swimming pool. She lay across the knot with her cheek on it and her legs hanging over a town and said nothing for a full minute."),
    T('hyein', 'neutral', "Don't talk to me. I've been up a string in the dark. I thought you'd all died. Somebody's elbow was in front of the sun."),
    T('haechan', 'neutral', "Shoulder."),
    T('hyein', 'neutral', "I don't care what it was."),
    T('hyein', 'neutral', "Why's he up here? He wasn't on the rope. I was last on the rope."),
    T('haechan', 'neutral', "I came the other way."),
    T('hyein', 'neutral', "There isn't another way."),
    T('haechan', 'neutral', "No."),
    N("She sat up. She saw the tape first, six blue crosses on the air, and seven people standing about on nothing, and she looked at that for a while with her mouth shut tight. Then she looked up."),
    N("The shaft filled the sky over them. In the plain evening light that came off Solar it had a grain, like old wood, and a long shallow groove worn round its middle where something had once run. Near the point, a little above their heads, there was a hole through it. Smooth-edged, upright, the shape of the eye in a needle, and as tall as a door."),
    T('hyein', 'neutral', "Oh, that's a spindle. Well, that's fine. I thought it'd be something I'd never seen."),
    T('sakura', 'neutral', "You've seen one of those."),
    T('hyein', 'neutral', "I've seen a little one. In a museum, on a school trip. You wind it and the yarn comes off the top. That one's had the yarn pulled off and nobody's put any back. It's just standing."),
    { n: "She unslung the canvas bag.", sfx: 'bag' },
    T('hyein', 'neutral', "So it wants a cord round it and somebody to pull. That's all a top wants. Three turns round the groove, end through the eye so it bites, and then you haul like you're starting a lawnmower. Who's got the end?"),
    N("They had tried, while she was climbing. They hadn't liked to tell her. Yunjin had untied the knot at the top of the rope, the six ends, and carried them up to the eye on the highest cross; and the eye was full. Not of anything. Of light, the old kind, the white, packed into that tall slot like wax in a keyhole. She'd put the ends to it, and then her hand."),
    N("Her hand had come back white to the wrist. It had taken the bells and the best part of a minute to get it pink."),
    T('yunjin', 'neutral', "It won't take it from us. Same as the knot. It's not being difficult. We're a bit too much its own sort of thing. It can't feel us going in."),
    T('chaewon', 'neutral', "I tried after her. And Kazuha. Solar wasn't allowed to try."),
    T('sakura', 'neutral', "For the tape: we've beaten the sky, and we can't get a piece of string through a hole."),
    T('haechan', 'neutral', "I'm not sticking my arm in it. I've done my shift."),
    N("Hyein looked at the six ends in Yunjin's fist. Blue, black, gray, pink, cream, red. Frayed, from the knot."),
    T('hyein', 'neutral', "You can't thread that. Look at it. It's a mop."),
    N("She took it. She put the six ends in her mouth."),
    N("All of them, together, like the end of a sewing thread, and drew them out between her lips, wet, and rolled them to a point between finger and thumb. It took three goes. She did it cross-eyed, scowling, and somewhere in the second go she'd started humming again, low, through her nose. Three up, two down, the long one."),
    T('hyein', 'neutral', "My nan says you never thread a needle, you needle the thread. You hold the thread still and bring the eye to it. Lift me up."),
    N("There wasn't a mark under the eye. Chaewon laid one. Kazuha and Yunjin made a step of their hands."),
    T('yunjin', 'neutral', "You weigh nothing. Do they not feed you in that dorm?"),
    T('hyein', 'neutral', "Shinjiro-oppa feeds me constantly. Hold still."),
    // CG: eqx-s6-spindle — the top of the sky in soft evening light: a girl in a sweatshirt lifted on two others' linked hands, reaching a wet-pointed rope of six colors into a tall needle's-eye slot in the foot of a vast pale wooden spindle wound with a few loose turns of faint blue; behind her shoulder, faint as breath, a second girl in a robe woven with stars throwing a shining shuttle through the same eye; five girls and a young man on crosses of blue tape below, looking up; Solar the light source. Equinox style.
    { cg: 'eqx-s6-spindle' }, // art wired Dec 18
    N("She didn't push. She held the point of the rope out, quite still, at the mouth of the slot, a hand's width off the white. Her tongue was between her teeth."),
    { n: "Something stood behind her. Solar saw it for as long as a blink lasts. A girl's shape, in a robe the color of a night sky with the stars woven in, with her arm drawn back; and from her hand, across Hyein's shoulder, a shuttle went. It was the size of a sparrow. It went through the eye of the spindle with a sound like a page turning, and it had the rope's end in its beak.", sfx: 'page' },
    N("The white in the slot didn't break. It parted, like a bead curtain, and hung to either side."),
    T('hyein', 'happy', "There. See? It's only stiff. It's never had anybody normal."),
    N("She had no idea. She was picking a bit of blue tape off her lip. Whatever had thrown for her had gone back to wherever it stood when she wasn't in trouble, and Hyein was a hoarse girl from a cold town who'd threaded something fiddly on the third try and was pleased about it."),
    N("She went round with the rope herself. Nobody else's hands would do; they'd found that out. Three turns in the groove, walking the air on marks Chaewon put down in front of her feet one at a time, like a man laying planks. Over twice at the eye. She pulled it down with her whole weight and it sat."),
    T('chaewon', 'neutral', "Step. Wait. Step."),
    T('hyein', 'neutral', "Don't say *wait* like that when I'm standing on nothing."),
    T('hyein', 'neutral', "Weaver's knot. That's not coming out. You could hang a piano off that."),
    { cg: null },
    N("Sakura had the microphone up."),
    T('sakura', 'neutral', "Hyein Lee. Eighteen. From Syracuse, New York. Has tied the sky on. I'd like that in the record with her age."),
    T('hyein', 'flustered', "Don't. I've got spit on my chin."),
    { place: 'Gekkoukan High · Courtyard', time: 'Late Night', bg: 'eqx-s6-courtyard-stage', music: 'tender', soft: true }, // art: eqx-s6-courtyard-stage (Act VI art, wired Dec 18)
    N("Going down, the town came up at them the size of a plate, and then of a tray, and then it was a town. Solar's arms had stopped being arms somewhere about sixty. At forty Eunchae fell asleep on the rope for the length of one breath, hanging by her elbows, and Kazuha set a foot on her shoulder and said her name."),
    T('fuuka', 'happy', "I can hear your shoes. I can hear every one of your shoes."),
    N("It was nearly one by the tower when their feet found the flagstones. Nobody had let go. Forty people had stood for twelve hours with their hands on the foot of a rope, in shifts that no one had organized, eating what Shinjiro put into their mouths; and when the first sneaker came down past the persimmon the noise they made wasn't a cheer. It was lower than that. It was the noise a house makes when the last person is in and the door's been locked."),
    T('chaewon', 'neutral', "Six out. And one. And him."),
    N("Hanni had Hyein by the face before she was off the rope. She turned it to the left and to the right, as you check fruit."),
    T('hanni', 'sad', "You've got tape on your mouth. Why has she got tape on her mouth. What did you let her do."),
    T('hyein', 'neutral', "I tied a knot. I'm fine. I want a bath and I want it noted I was right about Monday."),
    N("Akihiko's hands were open. They were raw across both palms, and he held them a little out from himself, like a man carrying two full cups."),
    T('akihiko', 'neutral', "I let go. For a minute, when it went bright. I want you to know that. I let go, and it felt like the best thing that ever happened to me."),
    T('shinjiro', 'neutral', "You picked it up again, idiot. I watched you do it."),
    T('ken', 'neutral', "Koromaru bit the rope. He wouldn't let go. He's got a bit of string in his teeth, look, a blue one."),
    T('jaehyun', 'neutral', "That's everyone. I've counted twice. I'm going to count again."),
    N("There was more rope than there had been. That was the first thing. It had gone up as one line and it came down as two: the length they'd climbed, and a second, the free end, that Hyein had passed through the eye and dropped, and that had come all the way down the sky behind them and now lay in loose coils on the stones, six-colored, as thick as a wrist."),
    alive([
      T('mitsuru', 'serious', "Then it's a pull cord. One end made fast aloft, three turns on the drum, the fall in our hands. I see. Everyone on the fall. Everyone. I'm not interested in who's tired.")
    ], [
      T('akihiko', 'serious', "It's a pull cord. One end tied on up there, three turns, and this end's ours. Everybody on it. All of us. I don't care who's tired.")
    ]),
    N("They took hold. It went back from the well in a long line across the courtyard and out through the gate, hand over hand over hand: the six at the front, where it came down out of the sky, and behind them the household, in no order. Akihiko with his sleeves rolled. Aigis. Ken with both fists and his whole back. Shinjiro behind Ken with his coat off for the first time anyone could remember. Yukari, Junpei, Fuuka with her headphones round her neck. The guesthouse. A film student with a camera swinging on her chest, forgotten. A boy with a toothbrush in his top pocket who'd left a car running at the foot of the hill. A club. A girl with a tennis racket through her belt. Hanne, at the back, by the gate, with the viola in its case on the ground between her feet and all ten fingers on the rope."),
    { n: "Elizabeth put down both books to do it. She set them on her folding chair, one on the other, squared the corners, and took hold behind Danielle, and looked at her own hands on the braid with great interest.", sfx: 'set-down' },
    N("Haechan was somewhere in the middle. Solar could hear him telling Junpei to move up."),
    N("At the gate end Hanne had set her feet as she set them to play. *I've never done anything with all of them at once that wasn't music,* she said, to Jaehyun, who was in front of her. He said that he had, once, and that it had been a piano on a staircase."),
    T('junpei', 'neutral', "On six? Like, six and then pull, or pull *on* six?"),
    T('chaewon', 'serious', "On six. The number is the pull."),
    T('yunjin', 'serious', "On Chaewon. Not on me. She's got the number."),
    T('chaewon', 'serious', "On six. Not before. One. Two. Three. Four. Five."),
    N("Solar set her feet on the middle cross. The thread was under her right palm."),
    T('chaewon', 'serious', "{^Six^}."),
    N("They pulled."),
    N("Nothing. It was like pulling on a building. The rope came taut from her hands up into the white and was a rod. Behind her forty people grunted as one, and somebody's shoe went on the stone."),
    T('danielle', 'neutral', "Gloves. Anybody. I've nine pairs."),
    N("Nobody took them. Then Fuuka did, and after her most of the back of the line."),
    T('chaewon', 'serious', "Again. Six."),
    { n: "Nothing. A long way up, so far that it was less a sound than a feeling in the fillings of her teeth, something creaked.", sfx: 'creak' },
    T('chaewon', 'serious', "Six."),
    N("It gave."),
    N("A hand's width. She felt it come through the rope, the way you feel a rusted tap give: a jerk, and then the rope ran through her fists the breadth of her palm and stopped dead. Everybody staggered. The dog was on his feet."),
    T('ken', 'happy', "It moved! He felt it, look at his ears—"),
    N("And on the flagstones in front of her the shadow of the persimmon moved."),
    N("It had lain in one place for thirty-four days. A round dark stain under the tree, straight down, that the whole school had got used to stepping round like a rug. She watched its edge slide off the root, and across a crack between two stones, and stop."),
    T('junpei', 'surprised', "Did that— hey. {^Hey! The shadow moved!^} Did everybody see the—"),
    T('yukari', 'serious', "Pull, Junpei!"),
    T('chaewon', 'serious', "Six."),
    N("It moved. It stopped. They hauled, and it moved, a palm at a time, stiff, grudging, like a wheel that's been left out all winter. Each time, something enormous eased overhead and the light in the courtyard leaned. The shadows of the chairs stacked by the gym came out from under them like tongues. The well's shadow crept down its own side. Solar's lay behind her on the stones, across the feet of the five, and it was getting longer."),
    N("Then it didn't stop."),
    N("The rope went slack in her hands. Not loose; it had begun to run by itself, slowly, up over something that was turning now under its own weight, and all they had to do was let it through their fingers. Somebody behind her laughed, and somebody was crying, and Chaewon had stopped saying the number. There wasn't a next one. It was going."),
    N("It ran through forty pairs of hands, and every pair let it. Mark sat down on the flagstones where he stood. Aigis kept her hands round it, open, a ring that it ran through, and watched the six colors go by, and said the order of them under her breath like a rhyme."),
    T('fuuka', 'happy', "It's turning. Oh. It's so slow. It's about a third of the speed it should be, it's got thirty-four days of rust on it, but it's going round, I can hear the whole thing going round."),
    alive([
      T('mitsuru', 'neutral', "Sixty-one degrees. Sixty. Fifty-nine and a half. At this rate it meets the water tomorrow at about ten past six in the evening. I should like that written on the board by someone whose hands aren't shaking.")
    ], [
      T('akihiko', 'neutral', "It's coming down. I've got her protractor. Sixty-one. Sixty. At this rate it hits the water tomorrow, ten past six. I'll put it on the board. I'll put it where she'd have put it.")
    ]),
    N("Solar let go of the rope. She was the first to. She stood on the middle cross with her hands open, and they were full."),
    N("It was all still in her. The noon. It had come home to her in March and she had carried it since, and before that it had hung up there with nobody inside it, being everything to everyone. It had never in its life been allowed to go down."),
    T('solar', 'neutral', "{.Go on.}."),
    N("She said it quietly. To her own hands."),
    T('solar', 'neutral', "Go up. And then come down. Every day. That's the job. I'm telling you to."),
    N("It went. Out of her, gently, the way a held breath goes; up the six-colored rope, past the roofs, unveiled, into the place in the sky where a sun had stood for a month. And the sun, which had been a white hole in a white sheet, had an edge. It had a west side. It was a little lower than it had been."),
    T('eunchae', 'neutral', "It's got a side. The sun. Look. It's got a *side*."),
    T('sakura', 'sad', "For the tape. I haven't got anything. Somebody else say what it looks like."),
    T('kazuha', 'neutral', "It looks like it's going somewhere."),
    N("Beside her somebody breathed out through his nose."),
    T('haechan', 'neutral', "Yeah, all right."),
    N("He didn't say anything to his. He took his hand out of his pocket and opened it, and flicked two fingers upward, as you'd send a waiter after someone with their change. Something pale went up the rope after hers, in no hurry. It didn't catch up, and it didn't try. Over the bay, low, in broad daylight, where nobody had looked for a month, there was a half moon, thin as a nail paring, six days old."),
    N("She looked at her hands. Ordinary. She looked at his. He was looking at them too, turning them over, front and back, and then he laughed, once, out loud, like somebody who has put down a thing he was carrying for a friend."),
    T('haechan', 'smirk', "I'm off tonight, by the way. It can do its own dark. I'm going to bed."),
    N("At the four corners of the courtyard, four lengths of washing line lay on the ground."),
    N("Nobody had seen them let go. Jungwon stood at the gate end with his hand still half closed and his arm a little out from his side. Jay, by the bicycle shed. Niki, on the low wall, upright for once. Sunghoon in the angle by the gym door. They weren't looking at the rope, or the sun, or each other. Each of them was looking straight ahead, at nothing, very still, with his lips a little apart, like a man in a shop who has just remembered what he came in for."),
    N("The rope ran on up through the well's two ropes' worth of light. Under the persimmon, for the first time in thirty-four days, the dog walked out of the shade to lie in the sun, because the sun had moved, and the shade was somewhere else.")
  ] });

  /* ── C11 · Sun 4/10/2011 · the first sunset ── and what it costs. Reads every eqx-bari-<id>. */
  E.push({ id: 'eqx-s6-sunset-town', date: '4/10/2011', slot: 'after', flag: GATE, consumes: true, title: 'ten past six',
    place: 'Iwatodai', time: 'Daytime',
    cast: { solar: 'Solar', akihiko: 'Akihiko', mitsuru: 'Mitsuru', yukari: 'Yukari', junpei: 'Junpei', jungwon: 'Jungwon', mark: 'Mark', kazuha: 'Kazuha', hata: 'Mr. Hata', bunkichi: 'Bunkichi', mitsuko: 'Mitsuko' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'tender' },
    N("There was a bar of light on the lounge floor at breakfast and by lunch it had gone. It had crossed the carpet, climbed the leg of the coffee table and slid off the far side, and people had sat on the sofa all morning with their cups and watched it do it, as you'd watch a kettle."),
    N("Fifteen degrees over the bay at two. Somebody was keeping the board. The line under the number said *SUNSET 18:10. FIRST SINCE 5 MARCH.* And under that, in a different pen, smaller, as if it had been added after standing in front of the board for some time: *THE DEAD.*"),
    alive([
      T('mitsuru', 'serious', "I have the list. Yunjin has been walking them down to the field at night, the ones who would come, and they are standing in it. Anyone she didn't reach is still in town, at a window or a table or a post, and she can't tell me what a sunset does to them."),
      T('mitsuru', 'serious', "I can guess. They were handed back at noon, and noon is over. So. Nobody dies unattended twice. One of us stands with each. I'm not asking for volunteers; I've put names beside names.")
    ], [
      T('akihiko', 'serious', "There's her list. It's dents in a page. You can read it if you hold it to the lamp. Yunjin's been walking them down to the field, nights, the ones who'd come. Anybody she didn't get to is still in town. At a window. She doesn't know what sunset does to those."),
      T('akihiko', 'serious', "I can guess. So nobody goes alone twice. One of us stands with each. I've put names by names. It's what she'd have done. I copied her columns.")
    ]),
    T('yukari', 'neutral', "I've got the burger place. I asked for it."),
    T('junpei', 'neutral', "School. The tree. He taught me the tarot, dude. Badly."),
    T('akihiko', 'neutral', "Solar's with me. The ward, then the bridge. We'll be on the bridge when it goes."),
    N("Shinjiro had put rice balls in a row along the counter, wrapped, each with a name on it in marker. He didn't say they were for carrying. People took them on the way out, and nobody ate one."),
    N("Nobody said *if they're there*. Yunjin wasn't in the room. She had gone up to the school at noon with her hood up, and down the well, to stand at the end of the first row."),
    { place: 'Iwatodai', time: 'Evening', bg: 'eqx-iwatodai-strip-night', music: 'city', soft: true }, // NEEDS: BG an Iwatodai street in the first late-afternoon light, long shadows (stand-in: the strip at night)
    N("The town was in the street. All of it. They had been coming out since the morning, as the shadows got long, and they were standing on corners and steps and the roofs of parked cars with their faces to the west. Nobody was talking much. A small boy on his father's shoulders was pointing down at the road, at his own shadow, which went across the whole width of it and up the shutter of the rice shop."),
    N("The light had a color. She kept stopping to look at it on things. It was yellow on the sides of buildings. It was in people's hair."),
    N("An old woman outside the pharmacy asked Akihiko whether it was safe to look at. He said he thought so. She said she had waited her whole life for somebody to tell her that about anything, and went on looking."),
    { n: "Some of the white ones were coming back. You could see it happen, if you stood. A woman at a bus stop who had been bone to the elbows since the equinox, with the shadow of the shelter reaching her feet now, and climbing; where it touched, her shoes had the brown in them again. She coughed. She looked at her watch, and then at the sky, and sat down hard on the bench.", sfx: 'thud' },
    N("Some weren't. There was a man in a delivery jacket in the arcade doorway with his hand on a glass he'd been reaching through for a month. The shadow had been over him since three. It made no difference. Somebody had put a traffic cone beside him."),
    { place: 'Tatsumi · Kirijo Ward', time: 'Evening', bg: 'eqx-hospital-outside', music: 'eerie', soft: true },
    N("Twenty to six. Akihiko stopped where the bus let you off and looked up. Fourth floor, third window from the end."),
    N("The ward had put its patients at the west windows. All four floors, a face in every pane, in blankets, like the boxes of a theater."),
    walked('hata', [
      N("The window was shut. Nobody was at it."),
      N("She had been here in the dark, one night, with Yunjin, and the flower dragging at her hands. She remembered a small man in pale blue pajamas on this pavement with his walking frame, looking up at his own window from outside, and lifting his whole arm to it, from the shoulder, like someone waving a train out."),
      T('akihiko', 'neutral', "Empty. Good. That's good, isn't it. That's what that means."),
      T('akihiko', 'neutral', "He left me a message. Yunjin said. The Swallows took both. I looked it up. They did."),
      N("He stood there a minute anyway, with a bag of oranges he'd bought out of habit, and then left them on the wall.")
    ], [
      N("He was there. Small, bald, in the pale blue pajamas, both hands on the sill in the two places they'd been since the seventh of March. The light was full on the glass. He saw them. His arm came up from the shoulder."),
      T('hata', 'happy', "The tall boy! And his friend! Look at this! Look at the color of it! I haven't seen an evening since—"),
      N("He didn't finish. He looked puzzled. Something drew back up his raised arm, from the fingers, the way a hand comes out of a glove; and the arm stayed in the air, flat, with the fingers still spread, and the sleeve hung off it like washing. Then the rest of him went. From the scalp down, quite quietly, all the roundness out of him, until what leaned on the sill was a pair of pajamas with a face lying on the collar, and the window frame held it up by the chin."),
      N("It was how he'd gone in April. In a bed, behind a curtain, with nobody to see."),
      { n: "Akihiko went up. Four floors, at a walk. She watched the window. After a while two hands came into it, big ones, and lifted what was on the sill, and folded it, with the care of someone who has folded a great many towels, and the window was pulled down.", sfx: 'steps-wood' },
      N("He was gone eleven minutes. When he came out he had washed to the elbows and he didn't have the oranges."),
      T('akihiko', 'sad', "I told him the Swallows took both. I don't know if they did. I don't follow it. I just said it.")
    ]),
    { place: 'Iwatodai Strip Mall · Wild-duck Burger', time: 'Evening', bg: 'eqx-wilduckburger', music: 'eerie', soft: true },
    N("Yukari was at the corner table. The one with the wobble."),
    walked('nozomi', [
      N("She was by herself. The tray was gone, and the four burgers, and the boy in the blazer a size too small; he had carried it up the hill himself one night, level, in both hands, and down the rope against his chest, and hadn't eaten a thing on the way. Somebody had folded a napkin in four and put it under the table's short leg."),
      T('yukari', 'neutral', "I just wanted to sit here when it happened. In case the table minded."),
      N("She'd bought a shake. She hadn't taken the paper off the straw. At ten past six by the clock over the counter the window beside her went red, and she watched it, and nothing in the restaurant changed, and she put her head down on her arms.")
    ], [
      N("She was across from him. Four burgers on a tray, in a square. A boy with his hair combed flat with water and his hands folded on the edge of the tray, smiling at her. She had been talking to him for an hour. About the assembly. About a teacher they'd both had."),
      N("At ten past six the window went red. He looked down at himself."),
      N("His blazer buttons went. One, two. What came out between them wasn't blood, not at first. It was white, and wet, and risen: dough, pounds of it, pushing out of the split in him over his belt and onto the tray, over the burgers, in a slow fat fold; and then the red came through it, and the smell. He was still smiling. He put one hand flat on top of it, as if to keep it in, like a boy with too much on his plate."),
      N("It was how they'd found him in December, at a long table, in a house on the river street."),
      { n: "The girl at the till dropped the fryer basket. Yukari didn't get up. She reached across the table, through it, and took his other hand, the one still folded on the edge of the tray, and held it until it was only a hand.", sfx: 'clang' },
      T('yukari', 'sad', "I'm here. Nozomi-kun. I was two rows behind your mom. I'm here."),
      N("Then she took off her cardigan and put it over the tray, and over him, and sat down again on her own side with her bare arms on the table, and waited for somebody to come who knew what you did next.")
    ]),
    { place: 'Moonlight Bridge', time: 'Evening', bg: 'eqx-moonlightbridge', music: 'tension', soft: true }, // NEEDS: BG Moonlight Bridge at sunset (stand-in: the bridge by day)
    N("They made the bridge at six. The whole span of it was lined, both rails, people shoulder to shoulder with their faces to the water. A hundred phones were up. The sun was a hand above the bay and it was the color of the inside of a peach, and you could look straight at it."),
    N("Solar looked straight at it. It was the first time she had seen the thing from outside."),
    T('akihiko', 'neutral', "You can look at it."),
    T('solar', 'neutral', "I know. I keep checking."),
    { ifFlag: 'eqx-bari-sakai', then: [
      N("There was nobody on post. Not at the first pylon, facing the island, where a man with gray at his temples had stood since March with his hands folded; not farther along, facing the town. The crowd had left both places open without knowing why. She had gone down the rope behind each of them. The oldest had asked who relieved him. The tall one had gone last, and poured two cups of tea at the well before he went."),
      alive([
        N("Mitsuru stood at the first pylon with the notebook open. She read three names off it, aloud, to the water, as she had read them off a card in December, and nobody on the bridge turned round.")
      ], [
        N("Akihiko went and stood at the first pylon. He said three names. He got the order wrong and went back and did it again.")
      ])
    ], else: [
      walked('ishida', [
        N("The place at the first pylon was empty. Ishida had asked, one night, who relieved him. Yunjin had said she did.")
      ], [
        N("Ishida was on post at the first pylon, facing the island, fifty-four, gray jacket, hands folded. He nodded to them. When the sun touched the water he went at the shoulder. The right arm, jacket and all, was taken off him by nothing; then the other; and he stood a second with his chin up before the rest of him was opened from the collar and put down on the roadway in four places.")
      ]),
      N("Sakai was farther along, facing the town. The tall one, the best of the three, with a thermos under his arm. He would have gone down last or not at all. He saw it coming along the rail toward him. He didn't speak. He set the thermos down on the walkway, square to the curb, and faced front, and was pulled apart upward, lengthways, like a wishbone."),
      { n: "It was how it had been on the twenty-third of September, at night, with no one on the bridge but them. This time there were four hundred people. They'd all been looking at the sun. The screaming started at the first pylon and went along the rail in both directions like a struck match.", sfx: 'glitch' },
      alive([
        N("Mitsuru had been standing between the two posts. There was blood on her to the knee. She didn't step back. She took off her coat, and knelt on the roadway in her good skirt, and began to put the coat over what was nearest, and when it wasn't big enough she looked up for the first person who wasn't running and held out her hand for theirs."),
        T('mitsuru', 'serious', "They were mine. They have been mine since September. Somebody give me a coat.")
      ], [
        N("Akihiko had been standing between the two posts. There was blood on him to the knee. He took off his jacket and got down on the roadway and began to cover what was nearest, and when it wasn't big enough he looked up for the first person who wasn't running."),
        T('akihiko', 'serious', "She said their names in December so somebody had. They were hers. Give me your coat.")
      ]),
      N("A man gave his. Then a woman. In the end there were eleven coats on the roadway in the red light, and a thermos standing upright on the walkway, square to the curb.")
    ] },
    // CG: eqx-s6-first-sunset — Moonlight Bridge from the rail: the sun a deep orange disc touching the bay, its road of light coming straight across the water to the viewer; both rails lined with townspeople in silhouette, phones raised, long shadows thrown back across the roadway; in the foreground Solar from behind, looking straight into it, her own shadow the longest. A thin pale half moon high on the left. Equinox style.
    { cg: 'eqx-s6-first-sunset' }, // art wired Dec 18
    N("{_Ten past six_}."),
    N("It touched the water. It flattened a little where it met it, the way a drop does on a table. A road came off it straight across the bay to the rail under her hands, red, broken up by the chop, and everything on the bridge had a shadow that went back the whole width of the roadway and up the far side."),
    N("She had made that. Not the going down. She'd only said *go on*. But it was hers, the thing going under, and it went as she'd told it, without hurry, an arc and then a rim and then a place on the water that was brighter than the rest."),
    N("Somebody on the bridge was clapping. One person, slowly, who didn't seem able to stop."),
    N("Beside her a girl of about six asked her mother where it had gone. Her mother said, *under*. The girl asked whether it minded."),
    { cg: null },
    N("It was happening in the rest of the town in the same minute. She heard it afterward, from the ones who'd stood there. It came to her in pieces, for days, in kitchens."),
    { place: 'Naganaki Shrine · Torii', time: 'Evening', bg: 'eqx-naganaki-shrine-spring', music: 'eerie', soft: true }, // NEEDS: BG the shrine steps at sunset (stand-in: the spring shrine)
    walked('kubo', [
      N("Under the torii at Naganaki nobody stood. An earpiece hung by its wire over the edge of the offering box, where a young man had left it one night like an umbrella. Kazuha had been sent up the steps to stand there at ten past six, and she stood. At eleven minutes past she took the earpiece down, and wound the wire twice round two fingers, and put it in the box with a coin.")
    ], [
      N("Under the torii at Naganaki, Kubo was on a post nobody had given him, twenty-six, round-faced, pushing his earpiece back in. It was where a woman with a fistful of keys came on Wednesdays and Saturdays. Kazuha had been sent up the steps to stand with him. She'd brought him a can of tea from the machine. He had thanked her, and not known where to put it."),
      { n: "It took him from the middle. He bent backward over nothing, the wrong way, and what held his top half to his bottom half let go with the sound of a wet sheet tearing; and then the arms, one and the other, like the legs off a roast bird. It was done before the can hit the stone. It rolled down all the steps to the street.", sfx: 'can' },
      N("Kazuha stood where she was. There was blood on her shins. She didn't move her feet. She waited until what was on the stones had stopped, and then she went down on her knees in it, in her practice skirt, and found the earpiece, and put it back in his ear."),
      T('kazuha', 'sad', "It kept falling out. He told me his mother did his tie.")
    ]),
    { place: 'Kirijo Guesthouse · Lobby', time: 'Evening', bg: 'eqx-kirijo-guesthouse-lobby', music: 'eerie', soft: true },
    walked('tanabe', [
      N("At the guesthouse nobody was at the desk. The crossword book lay squared to the counter with the pencil in its spine. Mr. Tanabe had gone down one night with his overcoat folded over his arm, lining out, and laid it at the head of his place like a man keeping a seat. Mark stood by the desk at ten past six because his name was next to it on a list. Nothing happened. He opened the register anyway, and wrote in the last column. *Out.* And the time.")
    ], [
      N("At the guesthouse Mr. Tanabe was at the desk, under the brass lamp, with the crossword, and his overcoat on the hook behind him. Mark had been standing by the door for an hour, not knowing what to do with his hands. The lobby window went red."),
      N("The gray man straightened, as if somebody had called him. A line ran down the back of his neck, from the hairline into his collar. It opened. It went on opening, through the shirt, to the belt, neatly, like a coat being unbuttoned from behind by someone helping him off with it; and the two halves of his back came apart to either side, and there was nothing in him. The front of him sat on at the desk a moment, hollow, with the pencil in its hand. Then it tipped."),
      T('mark', 'sad', "{~Oh. Oh, no. Sir. Sir~}—"),
      N("He caught it. That was the thing they told her afterward. He went across the lobby and caught what was falling before it hit the floor, and laid it down flat, and didn't know what he was holding, and held it. When Jaehyun came down with a sheet he was still there on his knees. He had taken the overcoat off its hook and folded it, lining out, and put it where a head would go.")
    ]),
    { place: 'Gekkoukan High · Courtyard', time: 'Evening', bg: 'eqx-courtyard-well-evening', music: 'eerie', soft: true },
    walked('edogawa', [
      N("In the courtyard nobody stood under the persimmon. Mr. Edogawa had gone down in March with a register of his own under his arm, calling a class that wasn't there, and marking them present. Junpei sat on the well's lip and watched the tree go red and then gray, and dealt himself a hand of tarot on the stone, face up, and got every meaning wrong out loud.")
    ], [
      N("In the courtyard Mr. Edogawa was under the persimmon, in his lab coat, with a piece of chalk, lecturing to Junpei about the Wheel. He'd got as far as *which, you'll note, turns*."),
      N("His feet left the ground. Both ankles, together, snatched; he went up into the leaves head down, with his coat falling over his face and his glasses dropping out of it, and hung there, turning a little, on nothing. White came down off him. It sifted through the branches in the red light and lay on the flagstones and on Junpei's cap."),
      T('junpei', 'sad', "No. No, no, no, sensei, I've got you— I'll get the ladder. Don't— I'm getting the ladder."),
      N("He got it from the caretaker's store. He went up with his pocket knife in his teeth, and there wasn't a rope to cut; he had to take him down by the weight, across his shoulders, like bringing a kid in from a field. He laid him by the well. He put his cap over the face. Then he picked the glasses up off the stones, and breathed on them, and cleaned them on his shirt, and didn't know where to put them.")
    ]),
    walked('ueda', [
      N("At the school gate the hut was shut up and the kettle was off at the wall. Mr. Ueda had gone down on the one night it rained, with his lunch box under his arm, and held his palm out at the bottom to feel how quiet it was. Jungwon brought a cup up to the hut at half past four regardless. He blew on it first, this time. He left it on the sill.")
    ], [
      N("At the school gate Mr. Ueda was in his hut with the paper folded to the crossword, and his lunch box on the sill in its cloth with the white cranes. Jungwon had brought him tea at half past four, as he had every school day since October, and stood in the door of the hut with the cup, saying something about nine down."),
      N("They came up through the floorboards. Four of them, dry, jointed, the thickness of a thumb. Sorghum. They went through the seat of the chair and through him, and out of the gray jacket in four places, at the shoulder and under the ribs, quick as nails; and he sat pinned, quite upright, with the pencil still in his hand and his long neck a little turned, as he'd sat in January for anyone to find."),
      { n: "Jungwon didn't drop the cup. He set it down on the sill. He leaned in past the stalks and took the pencil out of the fingers and looked at the grid, and filled in nine down, in block capitals, and put the pencil back.", sfx: 'clink' },
      T('jungwon', 'sad', "It was *lantern*. He had the L.")
    ]),
    { place: 'Iwatodai Dorm · Third Floor', time: 'Evening', bg: 'eqx-akihiko-bedroom', music: 'tender', soft: true },
    walked('kanda', [
      N("The shelf in Akihiko's room had a pair of gloves on it and a clean rectangle in the dust beside them. He'd carried the canvas kit bag down himself, one night, by the strap, on his shoulder, like a man going to training, and stood it between two footmarks at the end of the first row with the name facing the rope.")
    ], [
      N("On the shelf in Akihiko's room, beside his gloves, stood a canvas kit bag with KANDA on it in marker gone brown. At ten past six, with nobody in the room, what was in it settled. An inch, like sand in a sock. That was all. Kanda-san had died standing in a field in January and again against his own gym door in March, and he hadn't a third time in him."),
      { n: "Akihiko carried the bag up the hill himself that night, by the strap, and down the rope with it against his back. Nobody had shown him the way. At the end of the first row there were two footmarks in the earth, a shoulder's width apart, one a little ahead of the other. He stood it between them.", sfx: 'bag' }
    ]),
    { place: 'Iwatodai Strip Mall · Bookworms', time: 'Evening', bg: 'eqx-bookworms-backroom', music: 'tender', soft: true },
    N("And Bookworms, where she had gone herself, at five, before the bridge. She had asked for it."),
    { n: "The bell over the door still worked. He was in the big chair with the cushion tied to it, in his temple coat, with his glasses pushed up into what was left of his hair. On the counter the melon bread sat on its saucer with one bite out of it. Mitsuko was on the low stool beside him in the cardigan with the pearl buttons, very straight, with his cuff in her fist.", sfx: 'chime' },
    walked('bunkichi', [
      N("Beside the saucer there was a water glass with a white flower in it. It pointed straight down at the floorboards. It had pointed there since the night Solar put it in.")
    ]),
    T('bunkichi', 'neutral', "It's the girl! Mitsuko, it's the girl. Is it the persimmon? Has somebody come about the tree?"),
    T('bunkichi', 'neutral', "Have you eaten? There's melon bread. Somebody's had a bite out of it, I can't think who."),
    T('mitsuko', 'neutral', "You did. In March."),
    T('mitsuko', 'neutral', "Nobody's come about the tree. Sit still. You, dear, come here where I can see your face."),
    N("She was a small woman and she had not let go of that cuff in thirty-four days. The cloth had a shine on it where her fingers went."),
    walked('bunkichi', [
      T('mitsuko', 'neutral', "You came for him once, you and the tall girl with the hood. In the dark. And I wouldn't have it. I told you then he'd not go by himself.")
    ], [
      T('mitsuko', 'neutral', "I know what tonight is. I've a window. I've watched that light come down the wall since breakfast.")
    ]),
    T('mitsuko', 'neutral', "I'm going with him."),
    N("She said it as she'd have said the shop was closing early."),
    T('mitsuko', 'neutral', "Don't make that face. Listen. Everybody on this street has been handed something this spring. I was handed him. I didn't ask; I only came down one morning and he was in that chair asking after a tree. And every one of those things is being taken back tonight, and I've no say in that."),
    T('mitsuko', 'neutral', "But I've a say in this. Nobody gave me this. Nobody's put it in my hand. I had forty-nine years of him and I have decided where I'm walking, and I should like one person to have heard me say so. I choose it. There. That's the once."),
    C(O("I heard you.", [
        T('mitsuko', 'neutral', "Good girl. That's all I wanted. Now help me up, he's no use.")
      ]),
      O("(Take her other arm.)", [
        N("She went round the stool and took the old woman under the elbow. It was like lifting a coat with a bird in it."),
        T('mitsuko', 'neutral', "That's it. You heard me. He's no use at all with hills.")
      ])),
    N("They went up the hill, the three of them, in the long yellow light, at the pace of his knees. He talked the whole way about a boy who'd be home any minute. At the school gate she stopped him, and turned him by the cuff, and walked him across the courtyard to the persimmon tree, and the two of them stood under it a while without saying anything, and she put her free hand flat on the bark."),
    N("Yunjin was waiting at the well. She went down the rope first and held it steady at the bottom, as she did for all of them. Solar watched the old man go over the lip like a boy called in from a garden, and the old woman after him, in her house shoes, with her fist on his cuff; nobody could say afterward how she had managed it. Then she'd had to run for the bridge."),
    N("At ten past six, in the eighth place in the first row, Bunkichi lay down in his temple coat. Mitsuko lay down beside him. She didn't go white, or crack, or come apart. She shut her eyes like a woman who has been on her feet since March. She still had hold of the cuff."),
    { place: 'Moonlight Bridge', time: 'Night', bg: 'eqx-moonlightbridge-night', music: 'night', soft: true },
    N("It got {!dark!} by itself."),
    N("Nobody did it. It took forty minutes. The red went to rose and the rose to a green she'd forgotten the sky could be, and then a blue, and the first star came out over the island while there was still light to see it by. The lamps along the bridge came on in a row. Under them the people who were left stood at the rail and didn't go home."),
    { ifCount: { of: ['eqx-bari-hata', 'eqx-bari-tanabe', 'eqx-bari-nozomi', 'eqx-bari-ishida', 'eqx-bari-kubo', 'eqx-bari-sakai', 'eqx-bari-edogawa', 'eqx-bari-ueda', 'eqx-bari-kanda'], min: 1 }, then: [
      { n: "Her phone buzzed against her hip. Yunjin, from somewhere with one bar.", sfx: 'beep' },
      { phone: [{ from: 'Yunjin', t: "the ones we walked. they all lay down. on their own. eyes shut. like people on a train" }, { from: 'Yunjin', t: "nobody made a sound" }] }
    ] },
    N("At the arcade door a man in a delivery jacket still had his hand on the glass. In the dark he was the palest thing on the street. Somebody had put a blanket round his shoulders, and it stayed where it was put."),
    N("Akihiko was beside her at the rail. He had his hands on it, open."),
    T('akihiko', 'neutral', "It comes back up. Tomorrow. Right?"),
    T('solar', 'neutral', "I told it to."),
    T('solar', 'neutral', "Does it look right? From here."),
    T('akihiko', 'neutral', "It looks like every one I ever ran home under. I never looked at any of them."),
    N("He nodded. He looked at the place on the water for a long time after there was nothing to see there.")
  ] });

  /* ── C12 · Sun 4/10/2011 · Hanne ── she goes back, chosen, a second time; and this time held. No speaker lines. */
  E.push({ id: 'eqx-s6-hanne-down', date: '4/10/2011', slot: 'evening', flag: GATE, consumes: true, title: 'wide',
    place: 'Iwatodai Station · The Steps', time: 'Night',
    cast: { solar: 'Solar', yunjin: 'Yunjin', haechan: 'Haechan', elizabeth: 'Elizabeth' },
    scene: [
    { place: 'Iwatodai Station · The Steps', time: 'Night', bg: 'eqx-station-steps-night', music: 'night' },
    N("She was on the top step, under the one lamp that buzzed, in the blue coat buttoned to the throat. The case was shut across her knees. She had been there since the light went, and she'd watched all of it go, from the first yellow on the ticket hall to the last green over the tracks, without once taking the viola out."),
    N("Solar sat down on the step below. Yunjin stayed standing, at the foot, with her hood back and earth on her knees."),
    N("*It was a good one,* Hanne said, to the air a little to one side, as she said most things. *I'd forgotten they take so long.*"),
    N("*I heard the bridge from here,* she said. *All of it. I'd have gone and stood with somebody. Nobody put my name beside a name.*"),
    T('yunjin', 'neutral', "You were on the list."),
    N("*I know. That's why.*"),
    N("She held her left hand up under the lamp and looked at it. Five fingers. She closed them one at a time and opened them. They had been perfect since the seventh of March. She'd played a caprice with them, that first morning, on these steps, to see; and then shut the case and not opened it for a week."),
    N("*I cut a rope,* she said. *In the dark, with a string. It was the only thing I ever did that nobody had planned for me. I'd been carried about like a parcel since I was eleven, and I got to the bottom of the world and found one thing that was mine to do, and I did it, and it cost exactly what I thought it would.*"),
    N("*And then somebody gave me the change.*"),
    N("She turned the hand over. Solar had found that hand in a field, in March, lying open on the stalks with every finger on it, and nobody had been able to say how."),
    N("*I'm not ungrateful. I had thirty-five days. I heard a boy play one note down a cable for a week and tell everyone it was the sky. I played for six people making a rope. I've had an evening.* She looked at the place over the tracks where the green had been. *I'd like to have the other thing back now. The one I chose.*"),
    T('solar', 'neutral', "You played for us. On Monday. I never thanked you."),
    N("*You climbed it. That's the thanks. I've never had a piece performed before.* The corner of her mouth moved. *It was only the one note. But people stood on it.*"),
    T('yunjin', 'neutral', "I've got your flower. It's had a strip of music paper on it for a tag since the garden. I've been walking round it for a fortnight."),
    N("She had it in her good hand. White, small, on a stem that leaned, as all of them did, toward the school."),
    T('yunjin', 'sad', "I was hoping you wouldn't ask. I'd have left you till last and then lost the flower."),
    N("*I know you would. That's why I'm asking.*"),
    N("Hanne stood. She tucked the case under her right arm. Then she did a thing Solar had never seen her do: she held out her left hand, not to the air, not to one side. To Solar. With her eyes on Solar's face."),
    N("*I've never asked anyone for anything. You know that; neither have you. I'm asking. Come down with me. Hold on this time.*"),
    C(O("I'm coming.", [
        N("She took the hand. It was warm, and dry, and it closed round hers with all five fingers, hard, like a child's at a road.")
      ]),
      O("(Take her hand. Don't say anything.)", [
        N("She took it. It was warm, and dry, and it closed round hers with all five fingers, hard, like a child's at a road. Hanne looked at their two hands for a moment, and nodded, once, as at a note that had come out true.")
      ])),
    N("They went by the strip. It had its lamps on, and people stood under them in twos and threes, as people stand in the road after a fire, not ready to go in. The bookshop was dark. Somebody had turned the sign in the door."),
    N("Hanne walked between them and didn't let go. She looked at everything. A vending machine. A cat on a wall with its eyes lit. A moth going round a lamp; she stopped for that, and watched it make three turns."),
    N("*I never looked at those,* she said. *There were always lamps. I was always playing under one.*"),
    N("At the school gate the hut was shut. A paper cup stood on the sill. She looked at it as she passed and didn't ask."),
    { place: 'Gekkoukan High · Courtyard', time: 'Night', bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
    N("The well was a well. Stone, and the dark, and the smell of wet earth coming up. Two ropes hung into it. The gold had gone dull in the night, like a brass thing in a drawer. The other ran up over the lip and into the sky, slowly, a hand's width at a time, and down the far side of itself into the shaft; it had been running since one that morning and nobody could say how it had rope left."),
    N("The dog wasn't at the rope. He had gone home on Saturday night. There was a place on the flagstones where he'd lain for thirty-four days, paler than the rest, in the shape of a dog."),
    { n: "Elizabeth was on her chair with a lamp. She stood when she saw who it was.", sfx: 'creak' },
    N("She didn't speak. She bowed. Low, from the waist, with both books held against her; a doorkeeper's bow, the first Solar had seen her give anyone. Hanne inclined her head, a quarter inch, like a soloist."),
    T('elizabeth', 'neutral', "I had you down as a guest who would leave by a door of mine. I see I was wrong about that as well. I'm having a week of it."),
    N("*You held it for me,* Hanne said. *I'd have used it, in another year.*"),
    N("Somebody was sitting on the school steps with his elbows on his knees. He lifted two fingers."),
    T('haechan', 'neutral', "I'm not coming down. It's not my dark tonight; I'd only be a guy in a field. I'll be here."),
    T('haechan', 'neutral', "Hey. Blue coat. I liked the thing on Monday. The steady one. I don't like most things."),
    N("*I know,* said Hanne. *You talk through everything.* It was the nearest Solar had ever heard her come to a joke."),
    T('haechan', 'neutral', "You want a light, going down? I can't do you a dark tonight, but I've got a phone."),
    N("*No,* said Hanne. *I know the way. I fell it.*"),
    T('haechan', 'neutral', "...Yeah. Okay. That's the best thing anybody's said to me all month."),
    N("They went down by the third rope. She chose it. She put her hand on the gold first, and took it off again, and wiped the palm on her coat."),
    N("Elizabeth held the lamp out over the well's mouth for as long as there was anyone to see by it, and then a good while longer."),
    { place: 'The Well · The Sorghum Field', time: 'Night', bg: 'eqx-s6-rows-spring', music: 'tender', soft: true }, // art: eqx-s6-rows-spring (Act VI art, wired Dec 18)
    N("They went down slowly, three on one rope. Yunjin lowest, with the flower in her teeth, holding the braid steady. Then Hanne, with the case slung across her back. Then Solar, a hand's reach above, so that whenever Hanne's left hand came up for a new hold it found Solar's wrist beside the rope, and took that as well."),
    N("The well breathed cold up at them. Sixty feet down the lamp was a coin, and then a star, and then they were climbing by the feel of six kinds of string."),
    { n: "At the bottom the rope ended in a fray. Six ends, hanging a foot above the earth: tape, cord, cable, ribbon, strap. The longest was the thread. It touched the ground. Hanne took hold of that one, the last strand, and stepped down onto the field with it in one fist and Solar's wrist in the other.", sfx: 'steps-grass' },
    N("It was night down here too. A real one, the same as above; the same stars. The green between the rows was ankle high and wet. And the rows had people in them."),
    { ifCount: { of: ['eqx-bari-hata', 'eqx-bari-tanabe', 'eqx-bari-nozomi', 'eqx-bari-ishida', 'eqx-bari-kubo', 'eqx-bari-sakai', 'eqx-bari-edogawa', 'eqx-bari-ueda', 'eqx-bari-kanda'], min: 1 }, then: [
      N("In the first row they lay as Yunjin had said. On their backs, each in his own place, with a white flower at his head. Eyes shut. Solar didn't count. She looked at each as she passed and then didn't look again.")
    ] },
    N("Two lay in one place. An old man in a temple coat, and a small woman beside him in a cardigan with pearl buttons, with her fist closed on his cuff."),
    N("At the far edge there was a folded apron with a pair of gloves on it. The dew had got to it."),
    N("Hanne's row was near the middle. You could tell it. The stalks at its head were broken, all one way, in the shape of something that had come down on them from a height; and they had never stood up again, and the green had come through them."),
    { n: "She stopped there. She let go of Solar's hand to do it. She knelt, and opened the case on the earth, and took the viola out, and the bow, and tightened the bow, a quarter turn at a time.", sfx: 'latch' },
    N("*Steady instead of wide,* she said. *That's what I told you. That was what four fingers were for. You make a long line and you don't go anywhere with it, and people can stand on it.*"),
    N("*I've ten tonight. I didn't want them. I've got them. It'd be a waste.*"),
    N("She tuned. It took a long time. She did it with her ear against the wood, string by string, and at the top one, the thin bright one, she stopped with her fingers on the peg."),
    N("*This is the one I cut with,* she said. *Somebody put it back on. They tied it better than I ever did.*"),
    T('yunjin', 'neutral', "What are you going to play?"),
    N("*Something I was told at twelve I played like a person showing off. I was. I should like to show off.*"),
    // CG: eqx-s6-hanne-down — a field at the bottom of a well on a spring night, real stars: a young woman in a blue coat standing among green shoots and broken stalks, playing a viola with her whole body, head back, all ten fingers on it, the bow at full stretch; beside her two girls, one with a white flower in her buttonhole, one bright enough to light the scene softly; in the rows behind, small and still, figures lying with their eyes closed. Equinox style.
    { cg: 'eqx-s6-hanne-down' }, // art wired Dec 18
    N("She played {_wide_}."),
    N("Solar hadn't known what the word meant. She had only ever heard the other thing: the one note under a rope, the floor under six people's feet. This went everywhere. It went up and broke and came down in pieces and gathered itself. It did things in the top of the instrument that took all four fingers of the left hand at once and then wanted a fifth. It was fast, and it was greedy, and it was what an eleven-year-old had been able to do in a hall in a foreign country with her eyes shut, before anyone had begun to use her for anything."),
    N("It went down the rows. Nobody in them stirred."),
    N("Yunjin sat down in the wet where she was, like someone whose legs have been taken away. Solar stayed standing. She thought that somebody should."),
    { n: "There was a place two thirds through where it went up and up on one string and ought to have broken, and didn't; and Hanne laughed. Out loud, with the bow still moving. Solar had never heard her laugh.", sfx: 'pluck' },
    N("It went up the well. Solar knew afterward that it had been heard in the courtyard, and on the school steps, and as far as the dorm, where Mark had come out onto the front step in his socks and stood with his mouth open."),
    N("Then she brought it in. Not to an end. To the one long line, low, the steady one; she held that for four bows; and lifted off."),
    { cg: null },
    N("*There,* Hanne said. She was out of breath. *That's both.*"),
    N("*It goes up with you,* she said, not looking at the instrument. *I don't mind where. Somewhere it gets rained on. It's been in velvet all its life.*"),
    { n: "She loosened the bow. She laid the viola in its case and didn't shut the lid. She stood, and took off her coat, and folded it, and put it down; and then she held out her hands. Both. One to each of them.", sfx: 'cloth' },
    N("Yunjin took the right. The flower was in that hand; it went between their two palms. Solar took the left."),
    N("Ten fingers. She felt every one."),
    N("Hanne lay down in the broken place. They went down with her, onto their knees in the wet. She settled her shoulders as someone does in a bed that isn't their own. She looked up, between their two heads, at a sky with stars in it."),
    T('yunjin', 'sad', "Is it cold?"),
    N("*It's a field,* said Hanne. *It's damp. It smells like the inside of a pumpkin. I like it. Don't fuss.*"),
    N("*Nobody held me the first time,* she said. *I fell past all of you and you were looking at a tiger. I don't mind. It's only that I've had time to think what I'd change.*"),
    N("Her hands tightened. Both. Solar tightened hers. She didn't say *stay*. She hadn't said it to anyone in a year, and she didn't say it now, and it was the hardest she had ever not said it."),
    T('solar', 'neutral', "{.I've got you.}."),
    N("*I know you have. I can feel all ten.*"),
    N("*That's it,* said Hanne. *Like that. Don't let go till after.*"),
    N("She shut her eyes. It was a little while. The grip went out of the hand by degrees, the little finger first, then the next; Solar felt each one leave, and held on to what was left, and then held on to all five when there was nothing in them."),
    N("Yunjin was crying without any noise. The flower lay between their two palms. It had stopped pulling. It was only a white flower, a little crushed."),
    T('yunjin', 'sad', "That's the last one.{|} That's everybody I had."),
    T('yunjin', 'neutral', "She asked. Did you hear that? She actually asked somebody."),
    T('solar', 'neutral', "I heard."),
    { n: "They stayed until the dew was on her hair. Then Solar shut the case, and carried it up, in her right hand, by the handle. Somebody had to. She found she knew where it was to go.", sfx: 'handle' },
    N("At the top the lamp was still lit, and there was a boy on the steps, who stood up when he saw what she was carrying, and for once in his life didn't have a single thing to say."),
    N("He held out his hand for the case. She shook her head. He put the hand back in his pocket, and walked beside her down the hill on the side the case was on, a little behind."),
  ] });

  /* ── C13 · Sun 4/10/2011 · remembered ── the guesthouse roof, the first real night; short, and funny */
  E.push({ id: 'eqx-s6-remembered', date: '4/10/2011', slot: 'late', flag: GATE, consumes: false, title: 'what the doors were',
    place: 'Kirijo Guesthouse · Roof', time: 'Late Night',
    cast: { solar: 'Solar', yunjin: 'Yunjin', haechan: 'Haechan', jungwon: 'Jungwon', jay: 'Jay', sunghoon: 'Sunghoon', niki: 'Niki' },
    scene: [
    { place: 'Kirijo Guesthouse · Roof', time: 'Late Night', bg: 'eqx-kirijo-guesthouse-roof-night', music: 'night' },
    N("There were six blue crosses on the guesthouse roof. They'd been there since the fourteenth of March, when Chaewon had pressed each strip down with her thumb, and they'd held through a month of noon. In the dark you couldn't see the color. You could see four boys sitting among them with their knees up, not on the marks, at the edges, and a fifth lying flat on his back on the water tank with his hands under his head."),
    N("She had come up to be somewhere with no dead in it. Yunjin was already there, on the parapet, with a can of milk coffee."),
    { n: "She had left the case on her bed. Her hand still had the shape of the handle in it. Yunjin held out a can without looking; it was hot, and it was the worst coffee in Iwatodai, and she drank half of it standing up.", sfx: 'can' },
    T('niki', 'neutral', "There's so many stars. Were there always that many? I feel like somebody's added some."),
    T('sunghoon', 'neutral', "Sunghoon counted two hundred and stopped. Sunghoon will finish tomorrow. There is a tomorrow, which Sunghoon finds he had not been taking for granted."),
    T('yunjin', 'neutral', "Sit down. You've missed the first twenty minutes. They've all got it and not one of them's got the same one. It's the best thing I've ever seen."),
    T('jungwon', 'neutral', "We don't disagree. We have four accounts which haven't yet been reconciled."),
    T('jay', 'neutral', "Bro. Yours has a clipboard in it."),
    T('jungwon', 'neutral', "It had a list. I've been quite clear that it was a list. There was a way in, and there were people who were to come through and people who weren't, and I stood at it and checked. I remember the weight of the pen."),
    T('jay', 'neutral', "See, and mine's a back door. Like a kitchen door. With bins. And it's hot, there's a stove going behind me the whole time, and I'm in the door with my arms folded going *not through here, mate, round the front*."),
    T('sunghoon', 'neutral', "Sunghoon's was cold. Sunghoon would like that minuted. Everybody else has a warm door. Sunghoon stood on the cold side of his for longer than there have been coats."),
    T('niki', 'happy', "Mine wasn't even a door! It was a wall. A low one. I sat on it. Anything came, I got down."),
    T('niki', 'neutral', "I think I got down a lot. My knees remember it more than I do."),
    N("It had come on them at one o'clock the night before, in a school courtyard, with a line of washing cord going slack in each right hand. They hadn't told anyone. They'd let go, and stood, and then gone and eaten what Shinjiro had left in the pot, all four, without a word. And walked back here and sat down on this roof, at its four edges, and stayed till the sun moved off them."),
    T('jay', 'neutral', "I had the line round my fist, right. And it went slack. And I thought, good, I can go and see about that pot. And then I knew where my feet were. Like when you wake up in somebody else's house and you know the way to the bathroom."),
    T('niki', 'neutral', "Mine was a smell! Dust. Like a road. I've never smelled that road."),
    T('sunghoon', 'neutral', "Sunghoon's was his hands. They were cold in a way they had been cold before. Sunghoon looked at them for some time."),
    T('jungwon', 'neutral', "I heard a pen. That's all I'm prepared to say."),
    T('haechan', 'smirk', "He heard a pen."),
    T('jungwon', 'neutral', "It was a good pen."),
    T('jungwon', 'neutral', "What we agree on is as follows. There were four ways in. We each had one. Nobody was to come through who'd do harm to what was in the middle. That's all. It's a very short minute."),
    T('jay', 'neutral', "And we never saw the middle. That's the bit that gets me. Whole time. Backs to it."),
    T('sunghoon', 'neutral', "Sunghoon looked once. Over his shoulder. It was too bright and there was dancing. Sunghoon turned round again and felt he'd been rude."),
    T('jay', 'neutral', "See, dancing. So it's a place you'd eat. I'm telling you. Why would I be on the back door of a kitchen if the front wasn't a—"),
    T('jungwon', 'neutral', "It was not a restaurant."),
    T('niki', 'neutral', "It could've been a festival. With a wall."),
    T('sunghoon', 'neutral', "It was a rink."),
    T('jay', 'neutral', "It wasn't a rink, bro."),
    T('sunghoon', 'neutral', "It was cold, and people went round. Sunghoon rests."),
    T('niki', 'neutral', "Noona. You were in it. What was it?"),
    T('yunjin', 'neutral', "I had a line of people and a gap on my left. I'm no use to you."),
    T('yunjin', 'happy', "It wasn't a rink, though."),
    N("From the top of the water tank, somebody laughed without opening his mouth."),
    T('haechan', 'smirk', "A day. You've had it a day. That's sweet. I've had it three weeks."),
    T('jungwon', 'neutral', "We're aware."),
    T('haechan', 'smirk', "No, I'm saying, ask me anything. I'm the senior man. I got mine on the twentieth, on my feet, on a pond, with something trying to kill my girlfriend's friends. You got yours holding a clothesline."),
    T('yunjin', 'happy', "He's been like this since nine."),
    T('jay', 'neutral', "Okay, so what've you got, then? Senior man. Three weeks. What was yours?"),
    T('haechan', 'neutral', "Mine?"),
    N("He looked up for a bit. The moon was low on the other side of the tank from where he was looking."),
    T('haechan', 'neutral', "I had somewhere to be twice a month, and the rest of the time I wandered about. It was great. Nobody gave me a door."),
    T('haechan', 'smirk', "I'm not saying it's a rank thing. I'm saying some people get a post, and some people get the run of the place."),
    T('haechan', 'neutral', "Jungwon. Jungwon-ah. Class president. Quick one. In yours. With the list. Was I on the list?"),
    N("Jungwon didn't answer at once. He looked at his own hands, and then out over the parapet at the town, which had its lamps on, every one, and a black sky over them with a slice of moon going down behind the island."),
    T('jungwon', 'neutral', "No."),
    T('haechan', 'smirk', "No."),
    T('jungwon', 'neutral', "You were never on the list. I've been through it in my head since last night and I can see the column. You came through regardless. Each time. From left to right, with your hands in whatever you had for pockets, straight past me, and I'd say *excuse me*, and you'd say *I'm with her*."),
    T('jungwon', 'flustered', "I remember being extremely annoyed. I remember it better than the door."),
    T('haechan', 'happy', "*I'm with her.* That's good. I'd forgotten I said that. I'm going to start saying that again."),
    T('jay', 'neutral', "Hang on. He came through mine too. Through a kitchen. He took something off the side."),
    T('niki', 'happy', "{^He stepped over my wall!^} He didn't even get down, he just—"),
    T('sunghoon', 'neutral', "He did not come through Sunghoon's. It was too cold. Sunghoon finds he is hurt by this."),
    T('haechan', 'neutral', "I'll do yours next time. Put a heater in."),
    N("Jungwon had his knees up and his arms round them. He was letting it happen. Solar had watched him take a room apart in three sentences for less than this. He sat on a dark roof and let a boy on a water tank needle him about a thing older than both their names, and the corner of his mouth had gone in, and he didn't once reach for the notebook."),
    T('jungwon', 'neutral', "For the record. I'd like one thing noted, and then he may go on as long as he likes."),
    T('jungwon', 'neutral', "I wrote it down. Every time. *One, unlisted, admitted.* There's a great long column of it. I never stopped you. I've been wondering since last night why I didn't, and I think I always knew what you were for."),
    T('jay', 'neutral', "What was he for?"),
    T('jungwon', 'neutral', "I'm not going to say it in front of him. He'd be insufferable."),
    T('haechan', 'smirk', "I'm already insufferable. You'd only be giving me a reason."),
    N("It was quiet on the tank."),
    T('haechan', 'neutral', "...Yeah, all right. Don't make it weird."),
    T('haechan', 'smirk', "Still wasn't on the list, though."),
    T('jungwon', 'happy', "No.{|} You'll never be on the list."),
    C(O("Do any of you remember me?", [
        N("Four heads turned. It was Niki who answered, and he said it at once, like a boy asked whether he remembered his own street."),
        T('niki', 'neutral', "You were the bright bit, noona. We weren't allowed to look."),
        T('jay', 'neutral', "Yeah. That's about it. It's like asking a guy on a door what the band was like."),
        T('jungwon', 'neutral', "I find I know you much better from here. From a student council, and a house in Incheon. I'd rather go on with those, if it's the same to you.")
      ]),
      O("(Sit down on the middle mark.)", [
        N("She sat down on the cross in the middle, since nobody had. Four boys at four edges looked at her, and then, one after another, a little away. Not at the floor. Outward. Over the parapet, each on his own side."),
        T('jay', 'neutral', "...Oh, that's messed up. I just did that. I didn't decide that."),
        T('jungwon', 'neutral', "Nor I. I'd rather know you from a student council and a house in Incheon, for what it's worth. I'm going to go on doing that. I'll simply face this way while I do.")
      ])),
    N("The roof still had its marks. Six crosses of blue tape, gone gray at the edges, lifting. Niki had shifted, at some point, so that the heel of one shoe lay across the nearest. He saw it now, and took the foot away, and apologized to nobody."),
    T('yunjin', 'neutral', "You can step on it. It's tape."),
    T('niki', 'neutral', "It doesn't feel like tape."),
    T('niki', 'neutral', "Are we still doing it? Now it's over. Like, do I have to keep sitting on walls?"),
    T('jungwon', 'neutral', "Nobody's asked us to do anything. I checked. I went through the diary this morning for an instruction, and there isn't one."),
    T('jay', 'neutral', "So we're off."),
    T('sunghoon', 'neutral', "Sunghoon intends to stand near her anyway. On a voluntary basis. It has become a habit, and Sunghoon's habits are expensive to break."),
    T('yunjin', 'neutral', "It goes, you know. I should say. It's going already for the girls. Kazuha had to ask me at dinner which of us had the roof. By the summer it'll be a thing you dreamed on a school trip."),
    T('sunghoon', 'neutral', "Sunghoon is going to keep it. On purpose. Like September."),
    T('niki', 'neutral', "Hyung, you can't even keep your coffee order."),
    N("The moon went behind the island. It was the first time Solar had seen it set. Nobody on the roof remarked on it, least of all the one whose it was; he had turned on his side on the tank with his back to the lot of them, and to all appearances gone to sleep.")
  ] });

  /* ── C14 · Mon 4/11/2011 · the last morning ── the sun came up; nobody asks */
  E.push({ id: 'eqx-s6-last-morning', date: '4/11/2011', slot: 'early', flag: GATE, consumes: false, title: 'ordinary',
    place: 'Iwatodai Dorm · Lounge', time: 'Morning',
    cast: { solar: 'Solar', danielle: 'Danielle', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', shinjiro: 'Shinjiro', junpei: 'Junpei', ken: 'Ken', yukari: 'Yukari', fuuka: 'Fuuka', chaewon: 'Chaewon', sakura: 'Sakura', akihiko: 'Akihiko', mitsuru: 'Mitsuru', 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim', haechan: 'Haechan' },
    scene: [
    { place: 'Iwatodai Dorm · Solar’s Room', time: 'Morning', bg: 'eqx-solar-dormroom-day', music: 'tender' },
    N("She woke because the room was getting light."),
    N("That was all. She lay and watched it happen. The window went gray, and the gray had the shapes of things in it, the desk, the chair, and then the gray was a color. A bar of it came in low under the curtain and lay on the floor by the door, and while she looked at it, it moved."),
    N("Seventeen minutes past five. Somebody downstairs was writing it on a board."),
    { n: "She dressed in what was on the chair. Not Saturday's things; those were in the wash, with rosin on the cuffs. On the stairs the smell of something baking came up to meet her, and under it, faintly, something that had caught.", sfx: 'steps-wood' },
    { place: 'Iwatodai Dorm · Lounge', time: 'Morning', bg: 'eqx-iwatodaidorm-livingroom', music: 'dorm', soft: true },
    N("There were bags by the front door. Not the ones from the hall. Six of them, in three pairs, good luggage, with the handles up: they'd been carried over from the river street before breakfast by two fathers and a silent third."),
    N("And the dog was in the lounge. On the rug, in the bar of sun from the front window, flat on his side with all four legs out. He had come home at one in the morning on Sunday and been asleep, more or less, since."),
    T('ken', 'neutral', "He's moved four times since breakfast. He keeps getting up and lying down where it's gone to. I've been counting."),
    T('fuuka', 'happy', "There are birds. On the wire, outside. I can hear every one of them, and they're all saying different things."),
    alive([
      T('mitsuru', 'neutral', "Sunrise, oh five seventeen. I've written it up. I intend to write it up every morning this week, and after that I shall try to stop.")
    ], [
      T('akihiko', 'neutral', "Sunrise, five seventeen. I wrote it up. Under her column. The car's coming for her things at noon.")
    ]),
    N("The table was laid for too many, with every chair in the building. In the middle there was a cake. It was a plain sponge that had sunk at one side, and it had a single candle in it, and written across the top in something that might have been jam, in letters that got smaller toward the edge: DANIELLE."),
    T('shinjiro', 'flustered', "The oven's uneven. It's been uneven since October. Nobody say a word."),
    T('danielle', 'happy', "It's leaning. It's the best thing I've ever seen. It's leaning like it's tired."),
    T('hanni', 'neutral', "We forgot. I'm telling you now so you don't hear it from Minji. Your birthday's been on the calendar since last May and it's the eleventh of April and we had a sky to turn. Hyein remembered at midnight and screamed."),
    T('hyein', 'neutral', "I didn't scream. I can't scream. I made a noise like a door."),
    T('hanni', 'neutral', "She isn't meant to talk till noon. That's my ruling. She threaded a sky on Saturday and she's got a throat like a drain."),
    T('hyein', 'neutral', "I'm talking."),
    T('minji', 'neutral', "I've got it on tape. It's one second. It's going in."),
    T('yukari', 'neutral', "We've only the one candle. It's out of the emergency drawer. It's meant for power cuts."),
    T('sakura', 'neutral', "For the tape. The cake is listing to port. The mood in the room is very high."),
    N("They sang. It was terrible. Forty people who'd spent Saturday night hauling on a rope, in three languages, with Junpei half a bar ahead and a hoarse girl an octave under everybody. Danielle stood with her hands over her mouth and the candle lighting her chin."),
    T('danielle', 'neutral', "I'm not wishing. I want that understood. I had a month of those. I'm just going to blow it out because it's on fire."),
    N("She blew it out. The smoke went up in a thread and bent toward the window, where there was a draft; there'd been a wind in the town since Sunday."),
    T('junpei', 'neutral', "Book's closed, by the way. Everybody won. I owe the whole house one each and I've got four hundred yen. I'm paying in cake."),
    T('ken', 'happy', "Can I have the burnt side?"),
    T('shinjiro', 'neutral', "There isn't a burnt side."),
    N("There was. He cut it for him."),
    { n: "Chaewon went round the table with the plates, and counted the slices against the heads, and came out one over. She looked at the spare for a while. Then she put it on the sill of the open window, on a saucer, and left it there.", sfx: 'clink' },
    T('danielle', 'neutral', "I'm nineteen. Somebody write that on the board as well. Under the sunrise."),
    N("The parents had the end of the table. Six of them, in a row, in their coats already, eating sponge with forks off the dorm's odd plates. They'd had a strange spring. They would all have said so. It had been bright, and they'd slept badly, and there had been a week in the middle none of them could account for; and then on Sunday evening the sun had gone down, and each of the three mothers had stood at a window to watch it with a hand pressed to her back, low down, where something that had stopped aching in March had begun to ache again."),
    N("None of them knew what the rope was. Mr. Kim thought it had been a festival."),
    N("Elizabeth had told them, by card, that the door would open tonight, at dark. That anybody who went through would arrive where they belonged, and what they were holding would arrive with them. She had advised, as before, holding very little."),
    N("So they were going tonight. And she would follow, to one house of the three. They had each been told that much, and not one of the six had asked her the rest."),
    N("Jaesang got up first. He came down the table with his plate and stood by her chair, a big man with crumbs on his coat, and he had something in his hand. Graph paper, folded. She knew it before he'd opened his fingers."),
    T('jaesang-runners', 'neutral', "It's blank. I want you to look. I got a new sheet off the boy with the clipboard. I was going to draw you one for the spring, all the squares, and I sat there last night with the ruler."),
    T('jaesang-runners', 'sad', "I couldn't think of a single thing I'd put in a square that was mine to put. So there's the paper. You do what you like with it. You could wrap something in it."),
    { n: "He put it by her plate. Solji had come up behind him. She took Solar's face in both hands, as she had in a field, and looked at all of it, the forehead, the chin, as if checking it against a list.", sfx: 'plate' },
    T('solji-runners', 'neutral', "Eat. Sleep. Wear the coat. I've got three more and I'm not saying them."),
    T('solji-runners', 'happy', "Look at that. I didn't say them."),
    N("Taejoon didn't get up. He looked at her down the length of the table, over the cake, for a long time. Everybody at that end stopped chewing. It was the look he'd given her on the first of March, with his chopsticks down."),
    T('taesang-strangers', 'neutral', "The light on the stairs will be on."),
    N("That was the whole of it. He picked his fork up. Beside him Miseon had her hand on his knee, under the table, and with the other she reached out and turned Solar's collar down where it had folded under, and smoothed it flat with two fingers, and took her hand away."),
    T('miyeon-strangers', 'neutral', "There.{|} Now you look like somebody's."),
    T('miyeon-strangers', 'neutral', "Anybody's. I only meant it's straight."),
    N("Mr. Kim was crying. He had been since the candle. He did it openly and with no shame at all, into a paper napkin, and went on eating."),
    T('kim-dad', 'sad', "I'm fine. It's the song. I always go at the song."),
    T('kim-mom', 'neutral', "He goes at adverts."),
    N("She had the camcorder on the table beside her plate. It was off. It had been off since the thirtieth of March. She picked it up now, and Solar saw her thumb find the button and rest there, and not press."),
    T('kim-mom', 'neutral', "I've forty hours on this of a spring where nothing moves. I looked last night. You could put your finger on the screen and count to sixty and not one leaf."),
    T('kim-mom', 'serious', "I'm not filming today. I want to see it with my eyes and then have it go. The keys are in your coat. I put them there. I'm not asking which pocket you'll check."),
    C(O("(Put the graph paper in your pocket, with the keys.)", [
        N("She folded it once more and put it in her coat, where something small and cold already lay. Jaesang saw. He looked at the ceiling very hard."),
        N("Across the table Miseon's eyes went to the pocket, and to her husband, and back to her plate.")
      ]),
      O("Thank you. For not.", [
        N("She said it to the end of the table. To all six. It wasn't in any of the three voices she had for them; it came out in the one from inside her skull, the thin one, and cracked a little on the last word."),
        N("Nobody answered. Mr. Kim blew his nose. Taejoon inclined his head perhaps an inch, which from him was a speech.")
      ])),
    N("At the far end, by the kitchen door, somebody was leaning with a plate, eating with his fingers. He had a black duffel at his feet with an airline tag on it. He caught her eye over thirty heads and lifted his chin at the window: the bar of sun on the carpet, the dog in it, the edge of it creeping."),
    T('haechan', 'neutral', "Look at that.{|} Does it by itself."),
    N("One bag hung from her door handle upstairs. Six months. Then the next door, and six more. She had until tonight to say which was first, and for once there wasn't one person in the room who needed her to hurry.")
  ] });
})();
