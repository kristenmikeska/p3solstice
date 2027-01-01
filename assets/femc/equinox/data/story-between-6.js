/* Persona 3: Equinox · between the beats, part 6 (Nov 27 2026; Kat: "keep working on the story itself"). Act IV's thin week
   of 12/6-12/12 (around eqx-persimmon, 12/9 early), one beat in finals week (12/13-12/19), and Act V's empty week between
   Christmas and New Year (12/26-1/2). Format: assets/femc/game/scene.js; events: core.js dueEvent. Loads after
   story-act4.js and story-act5.js (any order works: every event is dated). Ids `eqx-bt6-*`. No operations, no act card, no
   tallies, no asks: nothing here moves `cakes` / `choose` / `asked`, a rank, a route, an ending or a flag another file
   reads; every choice sets an `eqx-bt-b6-*` flag only (listed in data/flags.js `cosmetic`, nothing outside this file reads
   them). Nobody asks anyone to stay.
   Events (6):
     eqx-bt6-pulse         12/7  lunch          Gekkoukan High · Classroom 3-F   Mr. Edogawa's last lesson; the notebook
     eqx-bt6-not-tired     12/8  late           Iwatodai Dorm · Lounge           Mrs. Kim talks in her sleep; the red hour
     eqx-bt6-wake          12/11 evening        Iwatodai · Funeral Hall          the school's wake for Mr. Edogawa
     eqx-bt6-extra-credit  12/16 after          Gekkoukan High · Classroom 3-F   the last final; his question fifteen
     eqx-bt6-pockets       12/28 after (Day)    Iwatodai Dorm                    the year-end cleaning; every coat
     eqx-bt6-half-moons    12/30 after (Day)    Iwatodai Dorm · Kitchen          the mothers fold mandu for New Year
   Timeline kept: Mr. Edogawa alive on 12/7 and 12/8 and never after; he is "here last night" at the boarding house on 12/8
   (eqx-persimmon), so nothing here shows him on the evening of the 8th; Solar doesn't learn which night he'll stay (he
   doesn't know either: "she says I'll know the evening"). The mothers live at the dorm from 12/1 (Mrs. Kim sleeps sitting up
   in the lounge armchair, Mr. Kim on the floor at her feet; Hanni's night rota). Solar and Yunjin are on the early rota on
   12/9 (eqx-persimmon). The LE SSERAFIM girls are at the guesthouse from 12/9. School closed 12/11 (texts eq-1210-dorm).
   Finals 12/13-12/16 (calendar.js; mornings are the exam session, so 12/16 is 'after'). After 12/21: Mrs. Oka gone into the
   well, her house empty and its gate open, nobody goes there without Mitsuru (eqx-tin), groups of six; Elizabeth silent and
   unseen here; Theodore dead; Junpei joking again only a little since 12/24; Ken's notebook of "things we did" (eqx-names);
   the house is boarded on 1/3, not before; nobody here notices that the mothers have lost the tale (1/1 finds it); the
   mothers don't talk about it here. 12/31's evening is the customs' (customs.js), so nothing plays then.
   Reads: dead.aigis, dead.shinjiro (variant lines), eqx-edogawa-warned (11/10), eqx-bt-edogawa-page | -plea | -cake
   (story-between-2.js, 11/17), the Haechan romance (route or kiss flags, as story-act4.js `dating`).
   Sets (all cosmetic): eqx-bt-b6-notebook-kept | eqx-bt-b6-notebook-refused, eqx-bt-b6-third-plea; eqx-bt-b6-wrote-it |
     eqx-bt-b6-water | eqx-bt-b6-asked-dream; eqx-bt-b6-notebook-left | eqx-bt-b6-notebook-kept-on, eqx-bt-b6-stood-between |
     eqx-bt-b6-walked-out | eqx-bt-b6-bowed-back; eqx-bt-b6-wrote-given | eqx-bt-b6-wrote-yes | eqx-bt-b6-wrote-lonely |
     eqx-bt-b6-left-blank, eqx-bt-b6-board-kept; eqx-bt-b6-page-binned | eqx-bt-b6-page-kept, eqx-bt-b6-coat-held;
     eqx-bt-b6-tteok-frozen | eqx-bt-b6-tteok-binned | eqx-bt-b6-tteok-left, eqx-bt-b6-folded-miseon | eqx-bt-b6-folded-own.
   Invented here [INVENTED — confirm]: Mr. Edogawa's pulse lesson (the ankle pulse, "the furthest place the heart still
     reaches"); his brown notebook left with Solar "till Thursday", last line *If I'm late on Thursday, mark me present*; Mrs.
     Kim talking in her sleep in an old woman's Japanese (the fragments of the boarding house's last evening), Koromaru
     standing and facing the river side at midnight; the school's wake at the funeral hall by the station (closed coffin, his
     staff photo with the skull in the corner, a cousin from Chiba), Mrs. Oka in black gloves with a box for the family table
     ("There. Now you know how it ends"), Mitsuru taking the box away; his exam's question fifteen and the answer key on the
     back of his master copy ("full marks to anyone who listened"); the chalk hills kept on 3-F's board over the break; the
     12/28 osoji: pale flour in the seams and pockets of every coat in the dorm (Aigis's too, though she never ate; if she's
     dead, hers is the only clean one), a November rice cake still soft in Ken's pocket, the bag driven to the Group's
     incinerator in Tatsumi; Ken's list entries for 12/24-12/28; Miseon making mandu wrappers with flour she bought herself,
     Haechan's pleat being hers, the half-moon mandu, Mr. Kim's sealed bag of tteok from a Korean grocer in Tatsumi.
   Fences kept: no title of any book in any line; strangers fences (nothing about Incheon but a kitchen and windows); no
   earthquake; Dark Hour red; Koromaru never hurt or endangered; the protected stay alive; the dead are spoken of only where
   their flags say so.
   Art: eqx-dorm-roof-coats (in, art batch 205, Nov 29; was stand-in iwatodaidorm-roof-planters).
   No { cg } lines (no art exists for these). */
{
  // Dec 11 2026 (Kat: more heat with Haechan): the pull also counts the rank-3 window kiss and a Solstice ending on his route,
  // and his friend route turns it off (as haechan-heat.js).
  const KISS_HC = ['eqx-hc-roof-kiss', 'eqx-hc-window-kiss', 'eqx-hc-stayed-night', 'eqx-from-runners-haechan', 'eqx-from-strangers-haechan'];
  const datingHc = (then, els) => ({ ifRomance: 'haechan', then, else: [{ ifFlag: 'eqx-hc-friend', then: els || [], else: [{ ifCount: { of: KISS_HC, min: 1 }, then, else: els || [] }] }] });

(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 12/7 · the pulse ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bt6-pulse', date: '12/7', slot: 'lunch', consumes: true, title: 'the furthest place', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', edogawa: 'Mr. Edogawa', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', aigis: 'Aigis', haechan: 'Haechan' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'school' },
    { n: "Fourth period on Tuesdays was Health, which in 3-F had stopped meaning health sometime in September, around the time the row of chalk hills went up on the blackboard and never came down." },
    { n: "Behind her, Haechan had his chin on his fist and his eyes on the hills, the way he'd had them since September, awake for once." },
    { n: "Nobody had rubbed them out. The cleaning rota had gone round the class three times since and every pair of students on it had wiped the board from the left and stopped where the first hill started, as if there were a line drawn there, and wiped round the tree at the end, carefully, like dusting round something on a grave." },
    { n: "The hills had gone soft and gray at the edges from three months of other lessons' sleeves. You could still count them." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Mr. Edogawa came in four minutes late, which was early for him, in his lab coat over the brown cardigan, carrying a stopwatch on a string and a plastic model of a human heart, the kind that came apart into chambers, with one of the chambers missing." },
    { n: "He put the heart down on the desk. He looked at the hills for a long moment, the way he always did, as if he were checking they were all still there. Then he wrote PULSE beside them in large uphill capitals and underlined it twice." },
    { s: 'edogawa', f: 'neutral', t: "Today, something practical. The principal has asked me, very kindly, at some length, to teach something that is actually on the syllabus before the examinations. Ehehe. So. The pulse." },
    { s: 'edogawa', f: 'neutral', t: "Two fingers. Not the thumb, the thumb has a pulse of its own and it will lie to you. The inside of the wrist, below the base of the thumb. Press as if you were pressing on a bruise you wanted to find. Fifteen seconds. Count. Multiply by four. Begin." },
    { n: "He clicked the stopwatch. Thirty-one students looked down at their own wrists, which was a strange thing to see a room do all at once; like a room in prayer, or a room waiting to be told it could open its eyes.", sfx: 'click' },
    { n: "Solar found hers at once. She always did. It was the first thing she'd learned in the Well in April, to find her own pulse in the dark, two fingers on the wrist, to know she was still in her body when the walls were reflecting the sky." },
    { n: "It went under her fingertips steady and a little fast. Seventy-eight, give or take. Alive." },
    { s: 'junpei', f: 'surprised', t: "Sensei. Sensei, I can't find mine.{|} I think I'm dead." },
    { n: "Half the room laughed. The other half, the half that had been in the lounge in the last week of November, didn't, quite. Junpei heard it not land and grinned harder to cover the gap." },
    { s: 'edogawa', f: 'neutral', t: "Not dead, Iori-kun. Only looking in the wrong place. Most people are. Lower. Toward the thumb. There. You see? Everyone is alive who's looking in the right place." },
    { ifFlag: 'dead.aigis', then: [
      { n: "He counted the room afterwards, the way he took a register, by eye, row by row, his lips moving." },
      { n: "At the desk by the door he stopped. A foot on a stair that isn't there. Then he started again from the front, and didn't stop there the second time, and didn't look at it." }
    ], else: [
      { n: "Aigis didn't take her own. She sat by the door with her hands folded on the desk and her eyes half closed, and Solar knew, because she'd watched her do it in the lounge every night since the first of December, that she was taking everyone else's. Thirty-one hearts in one room. Her lips moved very slightly. Counting." },
      { s: 'edogawa', f: 'neutral', t: "Aigis-kun, you needn't. I don't imagine the exercise is of much use to you." },
      { s: 'aigis', f: 'neutral', t: "I'm doing it the other way round, sensei. I like hearing the room. Everybody's is going a little fast. Because you said the word examinations." },
      { s: 'edogawa', f: 'neutral', t: "Ehehe. A diagnosis. Very good. Then by all means listen." }
    ] },
    { s: 'edogawa', f: 'neutral', t: "Now the neck. Under the corner of the jaw. Gently, please, Takeba-kun, you're not strangling anybody. And now, and this is the one nobody knows, the one I want you to remember when you've forgotten everything else I've said this year, which will be by Thursday—" },
    // CG: eqx-pulse-ankle — (97M, Dec 28) the pulse at the ankle
    { cg: 'eqx-pulse-ankle' },
    { n: "He put his foot up on the chair at the front. He pulled up the leg of his trousers, which made the whole room make a noise, and pulled down his sock, which made it make a louder one, and put two fingers on the inside of his own ankle, behind the knob of bone." },
    { s: 'edogawa', f: 'neutral', t: "Here. The posterior tibial. It's the furthest place from the heart that the heart still reaches. When a nurse wants to know whether the blood is still getting all the way down, this is where she looks. Not the wrist. Here. If you can find it here, the whole of a person is still being kept." },
    { n: "So 3-F took off its indoor shoes." },
    { s: 'yukari', f: 'flustered', t: "Absolutely not." },
    { n: "She did it anyway, red to the ears, with her knee up and her skirt held down with the other hand. Fuuka found hers first and looked up, surprised and pleased, the way she looked when the map came clear." },
    { n: "Hanni didn't look for her own. She'd put two fingers on the inside of Hyein's ankle instead, under the desk, the way she'd put them on Hyein's wrist every night since the water, and Hyein let her, and across the aisle Minji watched the two of them and kept both hands flat on her desk, nowhere near the camera." },
    { n: "The boy behind Junpei announced that his foot smelled and was told by four people that they knew." },
    { n: "Behind her, Haechan found his in about a second, with his sock half off and his chin still on his fist." },
    { s: 'haechan', f: 'smirk', t: "Got it. Sorry to everybody who was hoping." },
    { n: "Solar pressed two fingers into the hollow behind her ankle bone. It took her a while. When she found it, it was very small, and very far away, a faint knock at the end of a long corridor; but it was there, every time, keeping time with the one at her wrist, a beat behind." },
    { n: "At the front of the room Mr. Edogawa had taken his own again, at the wrist, with the stopwatch in his other hand." },
    { n: "He was counting under his breath. Out loud, nearly. *Forty-nine. Fifty. Fifty-one.* His eyes had gone to the board. To the hills, and the tree at the end of them. *Fifty-one.* The stopwatch went on ticking in his hand. He'd stopped counting.", sfx: 'tick' },
    { n: "And he was {_humming_}." },
    { n: "Not loudly. Not a song anybody else in the room would know. A small tune with no words in it, four notes going down and one going up, over and over, the way you hum without knowing you're doing it while you wait for a kettle. Solar knew it." },
    { n: "The skin on her arms knew it before she did, every hair standing up under her blazer. She'd heard it at the bottom of the Well, on the first night, in the dark, coming up out of the water. She'd heard it through the wall of the boarding house kitchen in May." },
    { s: 'fuuka', f: 'neutral', t: "...Sensei? Are you all right?" },
    { n: "He blinked. He looked down at the stopwatch as if somebody had handed it to him." },
    { s: 'edogawa', f: 'neutral', t: "Perfectly, Yamagishi-kun. Perfectly. I lost count, that's all. A little tired. I sleep very well these days, which is strange, because I never used to. Ehehe. Like a child. Out like a lamp." },
    { s: 'edogawa', f: 'neutral', t: "Fifty-six. Let's say fifty-six. That's an old man's heart, that is. Slow and very sure of itself." },
    { cg: null },
    { n: "The bell went. The room broke up into lunch, chairs, the zip of bags, Junpei hopping on one foot trying to get his sock back on. Mr. Edogawa put the plastic heart back together, all but the missing chamber, and looked at the hole where it should have been, and put it under his arm.", sfx: 'bell' },
    { s: 'edogawa', f: 'neutral', t: "Solar-kun. A moment. Bring your lunch, if you like. I won't keep you long." },
    { place: 'Gekkoukan High · Corridor', time: 'Lunchtime', bg: 'gekkoukan-stairwell', music: 'mystery', soft: true },
    { n: "He walked her to the end of the corridor, to the window over the stairwell where the light came in white off the courtyard, and stood with his back to it, and took the notebook out of the inside of his lab coat." },
    { n: "The brown one. The stationer's-by-the-station one, five to a pack. She knew it at once. It was thicker than it had been in November, the cover curling at the corner, swollen the way paper swells when it's been carried every day close to a body." },
    { s: 'edogawa', f: 'neutral', t: "Would you keep something for me? Only for a little. Till Thursday, say. Thursday's a good day for getting things back." },
    { s: 'solar', f: 'neutral', t: "Your notes." },
    { s: 'edogawa', f: 'neutral', t: "Her notes, really. My hand. Her words. Every Tuesday since the sixteenth of November." },
    { n: "He turned it over in his hands. He didn't give it to her yet." },
    { s: 'edogawa', f: 'neutral', t: "She likes to read over my shoulder while I write. Did I tell you that? She stands behind my chair with the teapot and reads every line as I put it down, and corrects me." },
    { s: 'edogawa', f: 'neutral', t: "Very gently. The old words. She says I spell them the way they're said now, and they weren't said that way then. She's always right. I've never once caught her wrong." },
    { s: 'edogawa', f: 'neutral', t: "And I find— Ehehe. I find I'd like there to be one copy of a thing in the world that she hasn't read. That's all. An old man's vanity. A scholar wants one page nobody's corrected." },
    { s: 'solar', f: 'serious', t: "When are you going back?" },
    { s: 'edogawa', f: 'neutral', t: "Soon. She's put me off this Tuesday. The persimmons, she says; she's drying the last of them, the house is full of string. She says I'll know the evening. She says the end of a story has to be told on the right night, or it won't take." },
    { s: 'edogawa', f: 'neutral', t: "Isn't that a lovely thing to say. *Won't take.* Like a graft. Like a dye." },
    { n: "Before he held it out he opened it at the back, at the last page, and wrote something on it against the window glass with the pencil from behind his ear, his shoulder turned so she couldn't see; quick, a single line; and shut it, and held it out to her in both hands, like a gift, or a dish that was too hot.", sfx: 'scratch' },
    { choose: [
      { t: "(Take the notebook.)", flag: 'eqx-bt-b6-notebook-kept', then: [
        { n: "She took it. It was warm from his coat. It was heavier than a notebook should be; it was only paper, she knew it was only paper, and her arms dipped a little anyway when its weight came into them, the way they'd dipped in September taking Shinjiro's pot." },
        { s: 'edogawa', f: 'neutral', t: "Ah. Good. There. That's one thing seen to." },
        { n: "He let out a breath she hadn't heard him holding. He looked, for a second, ten years younger, and then, at once, much older." }
      ] },
      { t: "Keep it yourself. Just don't take it there. Don't take anything there.", flag: 'eqx-bt-b6-notebook-refused', then: [
        { n: "He considered her over the top of his glasses, the way he considered a wrong answer he liked. Then he laughed, *ehehe*, softly, and put the notebook back inside his lab coat, on the left side, and patted it flat." }, // Dec 12 2026 (review)
        { s: 'edogawa', f: 'neutral', t: "Then it shall stay here. Over the heart. Furthest place from the ankles. You've been listening, Solar-kun. You see? I knew you had." }
      ] },
      { t: "Sensei. Please. Don't go back to that house.", flag: 'eqx-bt-b6-third-plea', then: [
        { ifFlag: 'eqx-edogawa-warned', then: [
          { ifFlag: 'eqx-bt-edogawa-plea', then: [
            { s: 'edogawa', f: 'neutral', t: "...That's three times now. Twice in my office. Now in a corridor. You'll have it written on my stone, I think. *He was told.*" }
          ], else: [
            { s: 'edogawa', f: 'neutral', t: "...You said that in November. In the very same voice. I remember the voice." }
          ] }
        ], else: [
          { s: 'edogawa', f: 'neutral', t: "...Ah. You've been thinking about it. I can see you've been thinking about it for some time." }
        ] },
        { s: 'edogawa', f: 'neutral', t: "I'm sixty-one, Solar-kun. I have been looking for the inside of a story since I was your age. Nobody ever offered. Now somebody has. You don't turn that down because a student makes a face. Even a very good face." },
        { n: "And he put the notebook into her hands anyway, and closed her fingers on it with his own, which were cold, much colder than the corridor, and let go." },
        { flag: 'eqx-bt-b6-notebook-kept' }
      ] }
    ] },
    { s: 'edogawa', f: 'neutral', t: "Go and eat. You're too thin. You've all got too thin this term. Ehehe. Listen to me. I sound like a mother." }, // Dec 12 2026 (review)
    { n: "He went off down the stairs with the plastic heart under his arm, humming. Not the tune. Something else, something off the radio, badly.", sfx: 'steps-wood' },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', soft: true },
    { n: "Haechan had turned his chair round to the back of hers. He didn't ask until she'd sat down." },
    { s: 'haechan', f: 'neutral', t: "What did he want?" },
    { ifFlag: 'eqx-bt-b6-notebook-kept', then: [
      { s: 'solar', f: 'neutral', t: "He gave me his homework." },
      { s: 'haechan', f: 'smirk', t: "Teacher's pet." },
      { n: "He looked at the shape of it inside her blazer, and the grin didn't last." }
    ], else: [
      { s: 'solar', f: 'neutral', t: "To tell me I'm too thin." },
      { s: 'haechan', f: 'neutral', t: "He's right. Eat." },
      { n: "She didn't. He didn't push it." }
    ] },
    { n: "From the classroom window, ten minutes later, with her lunch untouched in front of her, Solar watched him cross the courtyard below. The lab coat, the cardigan, the old leather bag." },
    { n: "He went the long way round, by the gym, so as to pass the well. The plank lid sat crooked on it under its sign, *Maintenance. Do not lean.*" },
    { n: "He slowed when he came level with it. He didn't stop." },
    { n: "He kept his face turned carefully up, to the gym roof, to the white sky, the whole time he was walking past, like a man going by a dog he didn't trust, not looking down, very deliberately not looking down; and when he was past it he put his hand up to his chest, to the left side, where the notebook was or wasn't, and walked on." }
  ] },

  // ── 12/8 · not tired ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bt6-not-tired', date: '12/8', slot: 'late', consumes: true, title: 'not tired', place: 'Iwatodai Dorm · Lounge', time: 'Late Night',
    cast: { solar: 'Solar', 'kim-mom': 'Mrs. Kim', 'kim-dad': 'Mr. Kim', hanni: 'Hanni', haechan: 'Haechan' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-winter', music: 'night' },
    { n: "Solar came down at twenty past eleven because she couldn't sleep, which was not news, and because her shift on Hanni's rota started at four, and there was a theory, which she'd never once seen work, that if you came down early enough you'd fall asleep on the couch by accident and wake up already on shift.", sfx: 'steps-wood' },
    { n: "The lounge was blue. Just the TV, on low, on the channel that showed a fireplace all night with no sound. The heater ticking." },
    { n: "Hanni was in the kitchen doorway with the rota on her clipboard against her chest and a cup of barley tea gone cold in her other hand, standing as still as anybody stands in a room where a baby has finally gone to sleep." },
    { n: "She looked at Solar and put a finger to her lips. Then she pointed with the cup." },
    { n: "Mrs. Kim was asleep." },
    { n: "In the armchair, where she'd sat every night since the first of December, upright, with the blanket over her knees." },
    { n: "Mr. Kim on the floor at her feet on two cushions and a sleeping bag with his glasses folded on the rug beside his head and his cheek against her stockinged foot. That was all the same." },
    { n: "What wasn't the same was her eyes. They were shut. Every night for seven nights she'd sat in that chair with her eyes open in the blue light, until four, until five, and told whoever was on the rota *I'm not tired, go to bed*." },
    { n: "Her eyes were shut and her head had gone back against the wing of the chair and her mouth was a little open." },
    { s: 'hanni', f: 'neutral', t: "...Eleven o'clock. On the dot. Like somebody turned her off at the wall. I didn't want to move in case it woke her." },
    { s: 'solar', f: 'neutral', t: "She's never once." },
    { s: 'hanni', f: 'neutral', t: "I know. I wrote it down. *23:00, asleep.* It looks so stupid on the sheet. Like I'm proud of it." },
    { n: "She was, a little. You could see it. Solar sat down on the end of the couch nearest the chair, at the very front of the cushion, the way Solji sat, because it was suddenly the only way to sit in that room, and they watched Mrs. Kim sleep like people watching a fever break." },
    { n: "The stairs creaked at half past. Haechan, in a hoodie and the joggers he slept in and a pair of the dorm's guest slippers that were too small for him, with two cans of hot coffee from the machine, one in each pocket. He didn't say anything.", sfx: 'steps-wood' },
    { n: "He took one out and held it out to Solar without looking, and she took it and held it till it wasn't hot, the system, and he put the other one in Hanni's free hand without asking, which Hanni allowed, and sat down on the floor with his back against the couch by Solar's shins, and looked at the chair." },
    { s: 'haechan', f: 'neutral', t: "...Whoa. She's out." },
    { s: 'hanni', f: 'neutral', t: "Shh." },
    { s: 'haechan', f: 'neutral', t: "I'm shh-ing. This is me shh-ing. I'm just saying. Good for her." },
    { n: "At eleven forty Mrs. Kim started to talk." },
    { music: 'eerie' },
    { n: "Very softly at first. Solar thought it was the TV. Then the sound found its shape and it was a voice, and it was coming out of the armchair, out of Mrs. Kim's open mouth, without her lips hardly moving; and it was Japanese." },
    { n: "Not Mrs. Kim's Japanese. Solar knew Mrs. Kim's Japanese. Everybody in the dorm knew it; it was the best thing about breakfast." },
    { n: "It was careful and slow and built out of a phrasebook she'd bought at Incheon airport in another life on the way to somewhere else, every verb conjugated with enormous dignity and slightly wrong, so that ordering more rice became a formal petition." },
    { n: "This wasn't that. This was quick and soft and very old, an old woman's Japanese from somewhere with a river and no trains after nine, the vowels rounded off like pebbles, the words running into each other the way they do in a voice that's said the same things in the same kitchen for fifty years." },
    { n: "*...so late. Oh, look how late it's got. And the last train gone, and the river so cold...*" },
    { n: "Hanni's cup had stopped halfway to the shelf." },
    { n: "*...no, no, I won't hear of it. I'll make up a room. The little one at the top, it gets the morning. There's a futon aired...*" },
    { n: "Then a laugh. Small and fond and pleased, in the back of the throat, the laugh of a woman who has just been given exactly what she asked for and is too polite to show how much it means." },
    { n: "Solar knew that laugh too. She'd heard it in April with a tin of rice cakes held out to her. Her whole body knew it. Her stomach turned over once, all the way, like something rolling over in deep water." },
    { n: "{%*...how kind. Oh, how kind.*%}" },
    { n: "Then nothing. Mrs. Kim's mouth closed. Her head rolled a little on the wing of the chair, toward the window. Toward the river side of town." },
    { s: 'haechan', f: 'neutral', t: "...That's not her Japanese." },
    { n: "He'd said it in Korean. Low. The Korean of the other house, the one by the water, the one he used with Solar when nobody else could follow. Except Hanni could follow most of it now, and Hanni had gone white." },
    { s: 'hanni', f: 'neutral', t: "She's dreaming about the boarding house. That's all. She lived there in August. All three of them did. She's dreaming about the kitchen." },
    { s: 'haechan', f: 'neutral', t: "Yeah. In somebody else's mouth." },
    { n: "Nobody said whose. At Mrs. Kim's feet, Mr. Kim had woken. Solar didn't know how long he'd been awake. He was lying exactly as he had been, his cheek on her foot, but his eyes were open in his bare face and he was looking up at his wife." },
    { n: "He lifted one hand and put it flat on her shin, over the blanket, and spoke to her in Korean, so quietly that it was only for her." },
    { s: 'kim-dad', f: 'sad', t: "Yeobo. You're talking. Yeobo, you're talking in your sleep." },
    { n: "Mrs. Kim opened her eyes." },
    { s: 'kim-mom', f: 'neutral', t: "...{_I'm not tired_}." },
    { n: "In her own voice. Her own careful Korean. She looked down at her husband on the floor, and at the three of them on the couch, and frowned, as if they were all up to something." },
    { s: 'kim-mom', f: 'neutral', t: "What? What is it? Why is everybody looking. I'm not tired. Go to bed. All of you. It's late." },
    { s: 'kim-mom', f: 'neutral', t: "...My mouth's dry again. Every night, it's dry. Like I've been talking for hours." },
    { choose: [
      { t: "(Take Hanni's rota. Write down what she said, word for word.)", flag: 'eqx-bt-b6-wrote-it', then: [
        { n: "Hanni gave her the clipboard without a word. Solar turned the rota over and wrote on the back of it, under the lamp, in Japanese, in pencil, as near as she could get it: *so late. the last train gone. I'll make up a room. the little one at the top. a futon aired. how kind.* Under it, the time. *23:41.*", sfx: 'scratch' },
        { n: "Hanni read it over her shoulder. Then she took the pencil and initialed it, *H.P.*, small, in the corner, the way she initialed the rota when a shift was done; as if somebody might need to know, later, that two people had heard it." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] },
      { t: "(Bring her a glass of water. Say nothing.)", flag: 'eqx-bt-b6-water', then: [
        { n: "She brought it from the kitchen. Mrs. Kim drank the whole glass in one go, both hands round it, like a child, and held it out for another, and drank that too, and looked at the empty glass in her lap as if she couldn't think where so much water had gone." },
        { s: 'kim-mom', f: 'neutral', t: "...Thank you. You're a good girl. Go to bed." }
      ] },
      { t: "What were you dreaming about?", flag: 'eqx-bt-b6-asked-dream', then: [
        { n: "Mrs. Kim thought about it. You could see her try. It was like trying to see the shape of a room you've just walked out of with the lights off." },
        { s: 'kim-mom', f: 'neutral', t: "A kitchen. Not mine. Somebody else's, with the light on. Somebody was very happy I was there. That's all. Somebody was so happy." },
        { s: 'kim-mom', f: 'sad', t: "...I didn't like it. Isn't that silly. Somebody being happy. I didn't like it at all." }
      ] }
    ] },
    { n: "At midnight the room went {!red!}." },
    { music: 'badfeeling' },
    { n: "It always came the same way and it was never the same. The fireplace on the TV stopped mid-flicker, a frozen orange tongue, and went the color of the inside of an eyelid. The heater stopped ticking.", sfx: 'glitch' },
    { n: "And in the armchair, where Mrs. Kim had been sitting up with her eyes open, there was a coffin, upright, the blanket still folded over the place where her knees had been; and on the floor at its foot, the long low shape of another, where her husband lay with his head against her feet." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Hanni put her hand flat on the lid of the upright one. She did it every night, on her rota, to every coffin in the house, one by one. Like a nurse taking a pulse." },
    { n: "In the front hall, Koromaru stood up." },
    { n: "He'd been lying across the inside of the front door, where he lay every night. He stood up and turned round, away from the door, and faced the lounge window. The one that looked down the hill toward the river street." },
    { n: "He stood with his legs set and his ears forward and the hair along his back up from his neck to his tail, and he didn't growl, and he didn't bark. He whined. Once. High, thin, long, a sound Solar had never heard him make, not once, not on any night this year." },
    { n: "Haechan was at the window before she was. He put both hands on the sill and looked out at the red street, the red roofs going down to the river, the coffins at the bus stop, the stopped clock on the pharmacy." },
    { s: 'haechan', f: 'neutral', t: "I can't see anything. There's nothing. Sol, there's nothing out there." },
    { s: 'solar', f: 'neutral', t: "He's not looking at anything you can see." },
    { n: "Koromaru stood like that for the whole hour." },
    { n: "Solar knelt by him in the hall with her hand in the ruff of his neck, and he let her, and didn't take his eyes off the window once." },
    { n: "When the hour let go and the TV fire jumped back into its flicker and the heater ticked and Mrs. Kim in the armchair said, to nobody, *I'm not tired*, he lay down again across the door, slowly, the way old dogs lie down, and put his chin on his paws, and kept his eyes open.", sfx: 'tick' },
    { place: 'Iwatodai Dorm · Lounge', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-winter', music: 'night', soft: true },
    { n: "Nobody went back to bed. Hanni did the rest of her shift in the doorway. Mr. Kim lay with his hand on his wife's shin and didn't sleep." },
    { n: "Haechan sat on the floor against the couch by Solar's legs, with his can of coffee gone cold between his knees, and at some point after two his head tipped sideways onto her knee and stayed there." },
    datingHc([
      { n: "She put her hand in his hair. She left it there. He didn't wake, or he pretended not to, and his hand came up in his sleep and closed round her ankle, over the sock, two fingers in the hollow behind the bone; and she sat very still and felt her own pulse knock against his fingertips, very small, very far away, the furthest place." }
    ], [
      { n: "She let it. His hair was in her way when she wanted to drink her coffee, and she drank it round him. He was warm. It was the only warm thing in the room." }
    ]),
    { n: "At four Yunjin came down for their shift, in two cardigans, and stopped in the doorway and looked at all of them, and didn't ask.", sfx: 'steps-wood' },
    { n: "She sat on the other arm of the couch. Outside the window the street was black and then gray, and the frost came up on the glass from the corners, and it was Thursday." } // Dec 13 2026 (Kat's answers) (American spelling)
  ] },

  // ── 12/11 · the wake ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bt6-wake', date: '12/11', slot: 'evening', consumes: true, title: 'how it ends', place: 'Iwatodai · Funeral Hall', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', rio: 'Rio', saori: 'Saori', kazuha: 'Kazuha', chaewon: 'Chaewon', yunjin: 'Yunjin', haechan: 'Haechan', mrsoka: 'Mrs. Oka' },
    scene: [
    { bg: 'eqx-funeral-hall', music: 'tender' },
    { n: "The school held the wake on Saturday, the day it had closed itself, in the small hall near the station with the paper lanterns at the door and the smell of incense and wet wool that came out to meet you on the steps. The principal had arranged it. Somebody from the Group had arranged the principal." },
    { n: "The coffin was closed. The doctor from the Group had said heart, and the man from the Group's undertaker had said closed, and nobody from the school had asked to see; and so it sat at the front of the hall under its white cloth, plain pale wood, among the white chrysanthemums, and in front of it on a stand was his photograph." },
    { n: "It was his staff photo. The one from the ID card, blown up too far, so that the grain showed." },
    { n: "Mr. Edogawa squinting into a flash in his lab coat, his glasses crooked, his mouth caught halfway into the *ehehe*; and in the very corner of the frame, cut in half by the edge, the top of a human skull, because, the secretary told anyone who'd listen, he'd refused to have it taken without one." },
    { n: "*A man should be photographed with his colleagues.* She told it four times. She laughed every time and then didn't." },
    { n: "There weren't many people. That was the thing Solar would keep. A row of teachers in black, the principal at the end of it with his hands folded over his stomach." },
    { n: "A cousin from Chiba, eighty if he was a day, in a hired suit too big in the shoulders, who'd met him, he told Mitsuru, twice, at other people's funerals, and who bowed to every single person who came in as though each of them had saved his life." },
    { n: "A few first-years who'd liked him because he was strange and had come because nobody else would. And 3-F, most of it, in uniform, because they hadn't known what else to wear." },
    { n: "Rio and Saori, in the second row, holding hands on the bench between them in front of everybody. Fuuka and Yukari. Junpei, with his cap off, turning it round and round in his hands by the brim." },
    { n: "Mitsuru by the door in her black coat, not sitting, taking each face as it came in the way she took the lounge on the first night of April." },
    { n: "On the bench in front of her, Junpei leaned an inch toward Yukari and kept his voice under the incense." },
    { s: 'junpei', f: 'sad', t: "...He'd hate this. It's too quiet. Somebody should've brought the skull." },
    { s: 'yukari', f: 'neutral', t: "It's in the photo, Junpei. Look. In the corner." },
    { s: 'junpei', f: 'sad', t: "...Oh. Yeah. Okay. Then he's good." },
    { n: "He went on turning the cap." },
    { n: "Haechan had come. Nobody had asked him to. He'd sat behind Solar by the window in every one of the man's lessons since April, and slept through half of them, and heard every word." },
    { n: "He'd put on a black suit, the only one he had, a size too big in the shoulders, and come and stood at Solar's elbow by the wall at the back, and stayed there, close enough that she could feel the warmth of his arm through two coats." },
    { n: "Then, at seven, the door opened on the cold, and Chaewon came in. And Yunjin. And between them, in a black coat that wasn't hers, small, her hair tied back so tight it pulled her eyes, Kazuha.", sfx: 'door-open' },
    { s: 'chaewon', f: 'neutral', t: "...She wanted to come. I said no. She came anyway. I came so she wouldn't come by herself." },
    { s: 'yunjin', f: 'neutral', t: "And I came because I come." },
    { n: "Kazuha didn't say anything. She walked up the aisle between the benches the way she walked across a studio floor, very straight, every step placed, and lit her incense at the front with hands that didn't shake at all, and bowed to the photograph." },
    { n: "She stood there, after, for a long time, looking at the squinting man and the half a skull, with one hand up, lightly, on the top of her own head." },
    { n: "As if checking something was still there. As if feeling for where a branch had touched it in the dark." },
    { n: "Solar went up when the line came round to her. The incense was in a lacquered box, crumbled, dark, and you took a pinch of it and touched it to your forehead and let it fall on the coal, and the smoke came up in a straight thin line because nobody near it was breathing." },
    { ifFlag: 'eqx-bt-b6-notebook-kept', then: [
      { n: "The notebook was in her coat. Inside, against her ribs. She'd carried it since Tuesday. She hadn't read it." },
      { n: "It wasn't hers to read until Thursday, he'd said, and Thursday had come and gone in a frosted garden, and she still hadn't, because some stupid part of her had decided that if she didn't open it, Thursday wasn't over." },
      { n: "She opened it now. Only the back. Only the last page, the line he'd written against the window glass with his shoulder turned.", sfx: 'page' },
      { n: "*If I'm late on Thursday, mark me present.*" },
      { n: "His hand. The loops, the uphill slope, a little drawn skull at the end of it, pleased with itself." },
      { n: "She stood at the front of the hall with the incense in her fingers and read it four times, the way the secretary told her story, and on the fourth time something in her throat closed like a fist and didn't open." },
      { choose: [
        { t: "(Leave the notebook on the altar, under his photograph.)", flag: 'eqx-bt-b6-notebook-left', then: [
          { n: "She put it on the white cloth, at the foot of the stand, square, its brown cover curling at the corner. The cousin from Chiba saw her do it and bowed to her, very deep, without knowing what it was, and didn't ask." },
          { n: "In the morning it would go into the fire with him. One copy of a thing in the world that nobody had corrected." }
        ] },
        { t: "(Keep it. He asked you to.)", flag: 'eqx-bt-b6-notebook-kept-on', then: [
          { n: "She shut it and put it back inside her coat and held it there with her arm, flat against her ribs, the way he'd patted it flat over his heart. Present. She'd mark him present. She didn't know yet what register she meant." }
        ] }
      ] }
    ] },
    { n: "She bowed. She went back to the wall. Haechan moved a little to let her in beside him and didn't look at her face, which was the kindest thing he could have done with it." },
    { n: "At half past seven Mrs. Oka came." },
    { music: 'eerie' },
    { n: "Solar felt the room know it before she saw her. A shift, the way a room shifts when a door opens on weather.", sfx: 'door-open' },
    { n: "Then the cold off the steps, and the lanterns swinging, and Mrs. Oka in the doorway, small, in a black wool coat done up to the chin and a black scarf over her hair, with a box in her arms wrapped in a gray furoshiki; and on her hands, gloves. Black ones." }, // Dec 12 2026 (review) · Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Solar had never seen her gloves any color but white. Cotton in summer, wool in winter, always white, always clean, always a little floured at the cuff. Black looked wrong on her hands. Black looked like her hands had been dipped in something." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The cousin from Chiba bowed to her the way he'd bowed to everyone." },
    { n: "She bowed back, lower, a full bow, the bow you give a family, and pressed the box into his hands, and said something to him that made him put his hand over his eyes." },
    { n: "Solar saw the furoshiki and knew the shape of what was in it, round, nested, packed in rows, because she'd carried that exact shape home in that exact cloth a dozen times since April." },
    { n: "By the door, Mitsuru's face did nothing at all." },
    { n: "Mrs. Oka walked up the aisle. People made room for her. People always made room for her.", sfx: 'steps-wood' },
    { n: "She went the whole length of the hall and lit her incense and bowed to his photograph and stayed bowed for a long time, so long that the principal shifted in his seat." },
    { n: "When she straightened, she leaned in, close, to the squinting face and the half a skull, close enough to kiss the glass, and said something to it, very low, in the old soft Japanese from somewhere with a river." },
    { n: "Nobody else heard it. Solar was at the end of the back wall, thirty feet away, and she heard it as if it had been said into her ear." },
    { n: "{_*There. Now you know how it ends.*_}" },
    { n: "Beside her Haechan's arm had gone hard as a banister." },
    { n: "Mrs. Oka turned round. Her small face was wet. Crumpled, kind, devastated, a woman who'd lost a friend in her own garden." },
    { n: "She came down the aisle with her black hands clasped, and the room watched her come the way it would have watched any grieving woman, softly, with pity; and halfway down she saw Kazuha on the end of the third bench, and stopped." },
    { s: 'mrsoka', f: 'sad', t: "Oh. Oh, child. Oh, you poor child. You were the one. You found him." },
    { n: "She held out her arms. The black gloves. Kazuha didn't move. Chaewon did. She stood up off the bench and was in front of Kazuha before anyone saw her stand, not touching anyone, not saying anything, only there, a girl in a borrowed black coat standing in an aisle with her weight on both feet." },
    { n: "And on Kazuha's other side, Yunjin, who didn't stand, who only leaned forward on the bench with her elbows on her knees and looked up at Mrs. Oka through her hair, the way she'd looked at the man in the tree." },
    { s: 'mrsoka', f: 'sad', t: "...Of course. Of course. You're quite right, Chaewon-chan. She's had such a fright. I only wanted her to know her room's aired every day. The futon's out. The little one at the top, the one that gets the morning. It's there whenever she's ready. That's all. Whenever she's ready." },
    { n: "Kazuha looked at the gloves. Only at the gloves. She didn't look at the face at all." },
    { s: 'kazuha', f: 'sad', t: "...Your gloves are black." },
    { s: 'mrsoka', f: 'sad', t: "For him, child." },
    { s: 'kazuha', f: 'sad', t: "They were white. On Thursday. When you held his hand. They were white after." },
    { n: "A very small silence. Then Mrs. Oka smiled, through the wet, a smile so tender that two of the first-years behind her started crying." },
    { s: 'mrsoka', f: 'neutral', t: "Somebody had to {!hold it!}." },
    { choose: [
      { t: "(Cross the hall. Stand beside Chaewon in the aisle.)", flag: 'eqx-bt-b6-stood-between', then: [
        { n: "She didn't decide to. She was there. Haechan was a half step behind her, then beside her, so that there were three of them in the aisle with Kazuha behind them and the little woman in black in front, and the whole hall pretending, with great courtesy, not to see a row of children standing between a grieving woman and a girl." },
        { n: "Mrs. Oka looked at the three of them. At Solar last. And Solar felt it, the warmth, the weight, the old familiar pull at the middle of her chest, *be good, be kind, be what she needs*, and stood in it with her feet planted, the way you stand in a current." }
      ] },
      { t: "(Go to Kazuha. Take her hand and walk her out.)", flag: 'eqx-bt-b6-walked-out', then: [
        { n: "She went round the end of the bench and took Kazuha's hand, and it was ice, and Kazuha stood up when it was taken, as if that was all she'd been waiting for, somebody to give her a reason to get up, and let herself be walked down the side of the hall to the door, past Mitsuru, who opened it for them without a word, into the cold." },
        { s: 'mrsoka', f: 'neutral', t: "That's right, child. You take her." },
        { n: "Gently, to nobody, to their backs. Solar didn't turn round." }
      ] },
      { t: "(Bow to Mrs. Oka. Exactly as deep as she bows to you.)", flag: 'eqx-bt-b6-bowed-back', then: [
        { n: "Mrs. Oka had turned to her. She bowed, a little, the bow you give a favorite child of a friend. Solar bowed back. Exactly that deep. Not a degree more." },
        { n: "She did it in the Foundation-dinner body, the one that had learned at fourteen to curtsey to men who owned buildings and hate every one of them through her teeth, and it was perfect, and it cost her something she felt go out of her like breath." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "Mrs. Oka straightened, and looked at her, and something in the wet kind face was very, very pleased." }
      ] }
    ] },
    { s: 'mrsoka', f: 'sad', t: "He talked about you, Solar. Every Tuesday. His favorite student. He said you were the only one in that whole school who listened." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'eqx-bt-b6-notebook-kept', then: [
      { s: 'mrsoka', f: 'neutral', t: "He said he'd left something with you. For safekeeping. I'm so glad. I'm so glad he had someone to give things to." },
      { n: "Solar's arm was flat against her coat, over the place where the notebook was, or had been. She hadn't told anyone. Not Haechan, not Mitsuru. He'd been afraid that one person in the world would read it. And that one person was standing in front of her with wet eyes, in black gloves, knowing." }
    ] },
    { n: "Then she went. Down the aisle, out through the door Mitsuru held, into the lanterns and the cold. At the door she turned and bowed once more, to the whole room, and the whole room bowed back." },
    { n: "Mitsuru waited a minute by the door." },
    { n: "Then she went to the cousin from Chiba, at his table of condolence gifts, and bent and spoke to him, and he nodded, and nodded, grateful, confused; and she picked up the gray furoshiki in both arms like something that might go off and carried it out to the Group's car at the curb and put it in the boot and shut the lid." },
    { n: "She came back in and stood by the door again. Her gloves were off. She was wiping her hands on a handkerchief, slowly, finger by finger." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { place: 'Iwatodai · Funeral Hall · Steps', time: 'Night', bg: 'eqx-funeral-hall', music: 'night', soft: true },
    { n: "Afterwards Solar sat on the cold steps under the lanterns with Haechan. Inside, they were taking the chairs down." },
    { n: "Up the street, Chaewon and Yunjin were walking Kazuha back toward the guesthouse, one on each side, not touching her; and at the corner Kazuha put her hand up, once more, to the top of her own head, and held it there, and walked on.", sfx: 'steps-snow' },
    { s: 'haechan', f: 'neutral', t: "Don't say it." },
    { s: 'solar', f: 'neutral', t: "I wasn't going to." },
    { s: 'haechan', f: 'neutral', t: "I know. I'm saying it for me. If anybody says it out loud I'm going to go down that street after her in a borrowed suit and do something really, really stupid at a funeral. So don't." },
    { n: "His hands were shaking. He put them between his knees. She put one of hers on top of both of his and pressed, the way you'd press on a cut." },
    { s: 'haechan', f: 'neutral', t: "...{%*Now you know how it ends.*%} You heard that. Tell me you heard that, so I'm not crazy." },
    { s: 'solar', f: 'neutral', t: "I heard it." },
    { s: 'haechan', f: 'sad', t: "Yeah. Okay. Okay. Then I'm not crazy." },
    { n: "He didn't sound like that helped. They sat on the step till the lanterns went out, and then a little longer, and walked home the long way, by the station, so as not to go anywhere near the river." }
  ] },

  // ── 12/16 · the last paper ──────────────────────────────────────────────────────────────────────────────────────────
  // Finals 12/13-12/16 (calendar.js): the morning is the exam session; this plays after the last paper.
  { id: 'eqx-bt6-extra-credit', date: '12/16', slot: 'after', consumes: true, title: 'question fifteen', place: 'Gekkoukan High · Classroom 3-F', time: 'After School',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', aigis: 'Aigis' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'school' },
    { n: "The last paper was {_Health_}." },
    { n: "He'd set it in November. Everyone knew he set his papers early, weeks early, written out by hand in pencil on squared paper and given to the office to type up, and that the office never typed them up, because his handwriting was a kind of drawing and nobody could bear to; they photocopied his pages instead." },
    { n: "So when the substitute with the soft voice came into 3-F on the last morning with the stack of papers held against her chest like a hymn book, and put them face down on the front desks, everybody knew what they were going to see when they turned them over. Nobody said it." },
    { n: "His hand. The loops, the uphill lines, the little drawn skulls in the margins next to the questions he was pleased with. *1. Name three signs of dehydration.*" },
    { n: "A skull with a drop of water on its forehead. *6. Where would you take a pulse to check blood is reaching the extremities?* No skull. Just a small arrow, pointing down." },
    { n: "Solar wrote *the ankle* and couldn't see the page for a second.", sfx: 'scratch' },
    { n: "Fourteen questions. Then a line across the page, ruled with a ruler, and under it, in the same hand, larger, the letters leaning further uphill than any on the paper:" },
    { n: "*15. (Extra credit. It won't count, I'm afraid. Ehehe.) In the oldest version of the tale, why does the tiger ask?*" },
    { n: "Somebody at the back of the room made a sound. Somebody else laughed, the laugh of a person handed something too heavy for the place they're in." },
    { n: "The substitute at the front had read it before she handed them out, Solar could tell; she'd gone pale and stayed pale all hour, and she looked down at her own copy now with her hand over her mouth and didn't say anything, because there wasn't a rule for it, and she was a person who kept the rules." },
    { n: "Half the room left it blank. Most of 3-F didn't know there was an oldest version. They'd had the chalk hills on the board since September and never once asked what they were for." },
    { n: "Solar sat with her pencil over the line for a long time." },
    { choose: [
      { t: "(Write: Because it can only have what it's given.)", flag: 'eqx-bt-b6-wrote-given', then: [
        { n: "She wrote it small, under his question, in her neatest hand. She thought about putting his name at the end, like a source. She didn't. It was his anyway. It was the thing he'd said in the nurse's office in November with the silly man gone out of his face." }
      ] },
      { t: "(Write: Because somebody always says yes.)", flag: 'eqx-bt-b6-wrote-yes', then: [
        { n: "She wrote it and looked at it and felt sick. It was true. It was the truest thing on the page." },
        { n: "It was the answer of somebody who'd said yes in a Foundation-dinner voice to every hand held out to her since she was fourteen, and she left it, because it was the right answer, and he'd have given it a skull." }
      ] },
      { t: "(Write: Because it's lonely.)", flag: 'eqx-bt-b6-wrote-lonely', then: [
        { n: "She didn't know where it came from. Her hand wrote it. She looked at it, the three words, and thought of a long table laid every night since April for whoever turned up, and a woman at the end of it with her gloved hands folded, waiting to be asked how she took her tea, which nobody ever did; and didn't rub it out." }
      ] },
      { t: "(Leave it blank.)", flag: 'eqx-bt-b6-left-blank', then: [
        { n: "She left it. She put the pencil down on the line instead, laid along it, and left it there until the bell, as if that were an answer. It felt like one. It felt like keeping a place.", sfx: 'bell' }
      ] }
    ] },
    { n: "Pencils down. The room let out the breath it had been holding for four days, and stood up into the end of term, chairs and bags and somebody shouting about karaoke. The substitute collected the papers row by row with her eyes on the floor." },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'After School', bg: 'gekkoukan-classroom-evening', music: 'tender', soft: true },
    { n: "By half past three it was only them. The desks pushed together by the window, the way they'd been pushed since April." },
    { n: "Junpei sitting on his, not at it, with his feet on the chair. The early red of a December afternoon coming in low across the room and lying on the floor in long bars." },
    { ifFlag: 'dead.aigis', then: [
      { n: "Four of them. Nobody had pulled over the desk from by the door, the one with the milk bottle on it, its chair tucked under. Nobody was going to. That was where she'd have stood anyway." }
    ] },
    { s: 'junpei', f: 'neutral', t: "...So what'd everybody put. For fifteen. I'll go first. I'm brave. I put *manners*." },
    { s: 'yukari', f: 'neutral', t: "Junpei." },
    { s: 'junpei', f: 'sad', t: "What? It's true. It's polite. It's the politest thing I ever met. It says please. It says thank you. It knocks." },
    { n: "Nobody laughed. He hadn't meant them to. He looked at his own hands for a while, and then at Yukari." },
    { s: 'yukari', f: 'neutral', t: "...I put *so you'll open the door yourself.* Because then it's your fault. Then you did it. That's what it wants. It wants it to be your fault." },
    { s: 'fuuka', f: 'sad', t: "I left it blank. I didn't want him to see me get it wrong. Isn't that stupid? I didn't want him to see." },
    { ifFlag: 'dead.aigis', then: [], else: [
      { s: 'aigis', f: 'neutral', t: "I wrote *insufficient data*. Then I erased it and wrote: *because the answer is the door.* Then I erased that too. There's a hole in my paper now. I was very careful and there's a hole." },
      { s: 'aigis', f: 'sad', t: "He'll mark it as blank. He would have liked the hole, I think. He liked things that went through." }
    ] },
    { n: "The door opened. The substitute, with the stack of papers in a manila folder under her arm and her coat on. She stopped when she saw them, and seemed about to apologize for coming into a room, which was how she seemed about everything.", sfx: 'door-open' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'solar', f: 'neutral', t: "Sensei. Question fifteen.{|} Will anyone mark it?" },
    { n: "The substitute looked at the folder. She was quiet so long Solar thought she wasn't going to answer." },
    { n: "Then she opened it, and took out the master. His own pages, the originals in pencil on squared paper, the ones the office had photocopied; and turned the last one over, and held it out across the desk to them." },
    { n: "On the back, in the same loopy uphill hand, smaller, the answer key. *1. Thirst, dark urine, headache.* *6. Behind the inside ankle bone (posterior tibial)!!* Down the page, all fourteen. And at the bottom, under a ruled line, with a skull beside it, a very pleased one, wearing a little crown:" },
    { n: "*15. Because it can't take. It can only be given. (Full marks to anyone who listened.)*" },
    { n: "Junpei read it upside down. He read it twice. Then he got down off the desk and went and stood at the window with his back to them, with his hands in his pockets, and didn't turn round for a while." },
    { s: 'junpei', f: 'sad', t: "...Full marks to anyone who listened. He gave out full marks. For a question that doesn't count. That's so— that's so him. That's the most him thing I ever—" },
    { n: "He didn't finish. Yukari got up and went and stood beside him at the window, not touching, close enough that he'd know she was there." },
    { s: 'fuuka', f: 'neutral', t: "...Sensei. The board. Will they clean the board, over the break?" },
    { n: "The substitute looked past them at the blackboard. At the soft gray hills, and the tree at the end of them, and the badly rubbed-out place in the tree where something had been drawn hanging, and the word PULSE in large uphill capitals, underlined twice, that nobody had touched since Tuesday last week." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "She looked at it the way Solar would see her look at his things in his room in January. As if it were asleep." },
    { choose: [
      { t: "Please don't let them. Leave it.", flag: 'eqx-bt-b6-board-kept', then: [
        { n: "The substitute nodded. Once. Then she took a piece of chalk from the tray, and in the bottom corner of the board, very small, in neat round characters nothing like his, she wrote *please do not erase*, and put the chalk back exactly where it had been." }
      ] },
      { t: "(Say nothing. Look at the board.)", then: [
        { n: "Nobody said anything. The substitute stood with the folder against her chest and looked at it with them for a minute in the red light. Then she went out, and closed the door very gently, and Solar heard her stop in the corridor outside, and stand there, and then go on.", sfx: 'door-close' }
      ] }
    ] },
    { ifFlag: 'dead.aigis', then: [{ n: "They went home together, the four of them, the long way, Haechan a step behind Solar on her left, saying nothing, which made five." }, { n: "At the gate Fuuka stopped and took her notebook out and, standing in the cold with her bag between her feet, copied the hills from memory. All of them. And the tree at the end, and the word beside it, and nothing hanging in it at all." }], else: [{ n: "They went home together, the five of them, the long way, Haechan a step behind Solar on her left, saying nothing, which made six." }, { n: "At the gate Fuuka stopped and took her notebook out and, standing in the cold with her bag between her feet, copied the hills from memory. All of them. And the tree at the end, and the word beside it, and nothing hanging in it at all." }] }
  ] },

  // ── 12/28 · the pockets ─────────────────────────────────────────────────────────────────────────────────────────────
  // Winter break: 'after' is Daytime. The evening (Aigis's rank 9, the parents' ranks) is left free.
  { id: 'eqx-bt6-pockets', date: '12/28', slot: 'after', consumes: true, title: 'even the pockets', place: 'Iwatodai Dorm', time: 'Daytime',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', 'kim-mom': 'Mrs. Kim', 'solji-runners': 'Solji', 'miyeon-strangers': 'Miseon', 'taesang-strangers': 'Taejoon',
      junpei: 'Junpei', akihiko: 'Akihiko', ken: 'Ken', hanni: 'Hanni', hyein: 'Hyein', haechan: 'Haechan', aigis: 'Aigis', yukari: 'Yukari' },
    scene: [
    { bg: 'iwatodaidorm-livingroom', music: 'dorm' },
    { n: "It was Mrs. Kim's idea, which meant it happened." },
    { n: "She came down on the twenty-seventh at breakfast in Mitsuru's too-long cardigan with her hair flat on one side from the armchair, and looked round the dining table at the better part of twenty people eating rice in silence, and at the dust on top of the fridge, and the coats piled on the hooks in the hall three deep." },
    { s: 'kim-mom', f: 'serious', t: "In my house, you clean before the year turns. Or you carry the whole year over into the next one. On your back." },
    { s: 'kim-mom', f: 'neutral', t: "Is that what everybody wants? Hm? To carry this one?" },
    { n: "She said it in her careful Japanese, to the room in general, every verb in its best clothes." },
    { n: "Nobody wanted to carry {!this one!}." },
    { s: 'mitsuru', f: 'neutral', t: "Ōsōji. Yes. Every house in Japan does it. The Kirijo houses did it on the twenty-eighth. I'd forgotten." },
    { n: "She said *I'd forgotten* in a voice that meant she hadn't, that she'd thought about it in November and decided there was no point cleaning a house for a new year nobody was sure they'd see." },
    { n: "Mrs. Kim looked at her. Mitsuru looked back. Then Mitsuru took the whiteboard pen out of her pocket and turned to the board on the kitchen wall, the one with the menu on it and nothing else since the twenty-second, and wiped the menu off with her sleeve, and wrote *28th. Everything.* and underlined it." },
    { n: "Hanni did the rota by nine. She did it on the back of a dorm menu in four colors, room by room, two people to a room, nobody alone, nobody on a floor without someone else on it, and the mothers' names in a box at the top that said *IN CHARGE*, which made Solji laugh for the first time in a week." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'iwatodaidorm-livingroom', soft: true },
    { n: "It was a good day. That was the thing nobody would say afterwards, because of how it ended, and it was true anyway. It was the best day since November." },
    { n: "Solji couldn't bend, so she did the windows, at standing height, with sheets of newspaper and a bucket of water with vinegar in it, scrubbing in small circles until the glass squeaked." },
    { n: "Haechan, passing with a mop, stopped and watched her do it for a second too long, with his face doing something; and then went on, and Solar, who'd seen exactly the same newspaper and the same small circles on the windows of a kitchen by the sea in another life, didn't look at him, so that he wouldn't have to look back." },
    { n: "Miseon took the kitchen. All of it." },
    { n: "Every shelf, every jar, the inside of the rice cooker, the back of the fridge; alone, by choice, with the door shut and the radio on low." },
    { n: "When Hyein put her head round the door at eleven to ask if she wanted help, Miseon said *no, thank you* so gently, and with such finality, that Hyein backed out and closed the door again as if she'd walked in on someone praying.", sfx: 'door-close' },
    { n: "Mrs. Kim sat in her armchair in the middle of the lounge like a general on a hill and directed. She had opinions about everything." },
    { n: "She had opinions about the way Junpei held a duster." },
    { s: 'kim-mom', f: 'serious', t: "You. With the hat. That is not dusting. That is waving goodbye to it." },
    { s: 'junpei', f: 'surprised', t: "It's leaving, though! Look at it go!" },
    { n: "It was leaving for the top of the television. She pointed. He followed it there." },
    { n: "She had an opinion about Akihiko's method with the vacuum, which was to run it at the floor like an opponent." },
    { s: 'kim-mom', f: 'serious', t: "Young man. I must respectfully inform you. The floor is not your enemy." },
    { s: 'akihiko', f: 'flustered', t: "...Yes, ma'am." },
    { n: "He heard the rest of it out at attention, red to the collar, and then did it her way." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Nobody had put Shinjiro's room on the rota. Hanni had left a blank line where it would have gone." },
      { n: "At two Ken went up with a duster on his own, against the rota, and was gone half an hour, and came down without saying anything, and Shinjiro's door on the second floor was shut again, the way it always was now; and the gray line of dust that had lain along the bottom of it since October was gone." } // Dec 13 2026 (Kat's answers) (American spelling)
    ], else: [
      { n: "Shinjiro wouldn't let anyone else touch the stove." },
      { n: "He did it himself on his knees with a scraper and a face like a man defusing something, and when Miseon came out of the kitchen at noon to let him in he stood up and bowed to her, a short real bow, one cook to another, and she bowed back, and that was the whole of the conversation, and it was enough." }
    ] },
    { n: "Then, at three, Mrs. Kim put her tea down and looked at the hall.", sfx: 'clink' },
    { s: 'kim-mom', f: 'serious', t: "The coats. Every one. You beat them before the new year. Out in the air, in the sun." },
    { s: 'kim-mom', f: 'neutral', t: "Or you wear the old year's dust out of the door on the first morning." },
    { place: 'Iwatodai Dorm · Roof', time: 'Daytime', bg: 'eqx-dorm-roof-coats', music: 'dorm', soft: true },
    // BG: eqx-dorm-roof-coats (in, art batch 205, Nov 29) — the dorm roof on a clear winter afternoon, a line strung between the planters hung with a long row of winter coats, two people beating one with a carpet beater, dust lifting pale into the low sun.
    { n: "Every winter coat in the dorm went up to the roof. Akihiko and Taejoon strung a line between the planters and the coats went up on it in a long row, every coat in the house, the wool ones and the down ones and Ken's red one with the hood and Mitsuru's black one and the borrowed ones the mothers had worn up the dorm steps in December." },
    { n: "Junpei found the carpet beater in the cupboard under the stairs, an old cane one shaped like a pretzel, and Akihiko found a tennis racket, and they went down the line." },
    { n: "The first coat Junpei hit was his own." },
    { n: "Dust came off it. Of course it did. A coat is dust." },
    { n: "It came off in a soft pale puff and hung in the low sun, glittering, and drifted across the roof toward the river, and Junpei hit it again, grinning, and more came, paler, finer, more than should have come off one coat, out of the seams and the cuffs and the folds of the hood, and he hit it a third time and stopped with the beater up.", sfx: 'hit' },
    { n: "It wasn't dust. It was too white. It was too fine. It hung in the air too long, the way it had hung over a table in a cold house on the twenty-second, breathing." },
    { s: 'junpei', f: 'neutral', t: "{~...Oh. Oh, no.~} No, no. Come on." },
    { n: "Akihiko hit Yukari's coat with the racket. A puff. White. He hit the one beside it, a Group parka; white." },
    { n: "He went down the line, fast, hitting each one once, like a man ringing a row of bells, and every coat gave up the same pale breath into the sun, every one, the seams of them, the cuffs." },
    { n: "Solar watched it come out of her own gray wool, the one she'd worn to the boarding house twice a week since October, and felt her stomach turn over and keep turning." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Everybody who'd worn a coat to that house. Every supper. Every *take one for the walk home*." },
    { n: "It had been in the seams of them all along, worked in, the way flour works into the cracks of a kitchen board, and they'd all been wearing it up and down the hill all winter, to school, to the Well, to bed some nights. Carrying it." },
    { s: 'hanni', f: 'neutral', t: "...Pockets. Check the pockets. Everybody. Turn them out. Don't put your hands in, turn them out." },
    { n: "They turned them out. On the roof in the sun, one by one, onto the concrete. Lint. Receipts. A ticket stub. Coins.", sfx: 'coins' },
    { n: "And in the corners of every pocket, every one, packed into the seam where the lining met the wool, a little drift of fine pale powder, like the sand you find in your pockets in September from a beach you've forgotten going to." },
    { ifFlag: 'dead.aigis', then: [
      { n: "Hyein had brought Aigis's coat up from her room. Nobody had asked her to. It was on the line at the end, a plain navy one with the ribbon she'd sewn into the collar for a label in June." },
      { n: "Hyein beat it herself, hard, with both hands on the beater, three times, four, and nothing came out of it at all. Not one grain. It was the only clean coat on the roof." },
      { n: "Hyein stood there with the beater hanging from her hand and looked at it, and Solar saw her understand why; and Hyein put the beater down very carefully on the concrete and took the coat off the line and folded it over her arm and held it, like someone's coat at a door while they found their keys." }
    ], else: [
      { n: "Aigis's coat was on the line too, at the end, a plain navy one with Hyein's ribbon sewn into the collar for a label. Aigis beat it herself, with the precision of a metronome, and it gave up the same pale breath as all the others." },
      { s: 'aigis', f: 'neutral', t: "I never ate one. Not once. I went to her table eleven times and I never ate one. She put it in my pockets anyway." },
      { s: 'aigis', f: 'neutral', t: "...I'd like it to be known that I never ate one. I don't know who I'd like it known by. Somebody." },
      { n: "Hyein went and stood beside her and took the beater out of her hand and gave the coat one more hit for her, hard, so that it was Hyein's hit and not Aigis's; and Aigis looked at her, and at the coat, and didn't say anything else." }
    ] },
    { n: "Then Ken said *oh*, very quietly, at the end of the line." },
    { n: "He was holding out his red coat at arm's length with one hand, the hood hanging, and in the other hand, on his flat palm, a twist of wax paper. White. Small. The size of a rice cake." },
    { s: 'ken', f: 'neutral', t: "...It's from November. She gave me one for the walk home. At the gate. I said thank you. I put it in my pocket so I wouldn't be rude and I forgot. I forgot it was there." },
    { n: "His voice was perfectly level. His hand wasn't. The wax paper had come half open. Inside it the rice cake sat round and white and dusted, and it was soft. Solar could see it was soft from where she stood." },
    { n: "Five weeks in a coat pocket in a heated dorm and it was as soft as the morning it was made; it gave a little where the paper pressed it, and came back, slowly, the way skin comes back." },
    { n: "Koromaru, at Ken's knee, growled. Low. Not at Ken. At his hand. He stood with his nose an inch from it and his lips off his teeth and didn't move." },
    { n: "Akihiko was there. He took it off Ken's palm, paper and all, the way you'd take a hot coal off a child, and held it away from him, and didn't know where to put it." },
    { n: "Taejoon was already coming across the roof with one of the black bin bags from the cleaning, open, held wide, and Akihiko dropped it in, and Taejoon twisted the neck of the bag three times and tied it, and held it out from his body by the knot.", sfx: 'bag' },
    { s: 'taesang-strangers', f: 'neutral', t: "...Everything. All of it. Shake them over this." },
    { n: "So they did. Twenty-six coats, one at a time, inside out, over an open bin bag on a roof in the low sun, and the fine pale powder sifting down into the black. The mothers came up for it." },
    { n: "Even Solji, slowly, on Jaesang's arm, with her back to the wall of the stairwell; she stood at the top of the stairs and watched the coats go over the bag, and didn't come any closer, and didn't look away either." },
    { n: "Mitsuru took the bags down herself. Three of them, by the knots, held out from her sides. The Group's car was at the curb. She put them in the boot and shut it." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'mitsuru', f: 'neutral', t: "Tatsumi. The incinerator. Tonight. I'll watch it go in." },
    { place: 'Iwatodai Dorm · Her Room', time: 'Daytime', bg: 'eqx-solar-dormroom-day', music: 'tender', soft: true },
    { n: "Her own room was last. Hanni had put Haechan on it with her, which was either an accident or not, and Solar had stopped being able to tell with Hanni's rotas sometime in October." },
    { n: "Her blazer was on the back of the chair. She'd turned out every coat pocket on the roof. She hadn't thought about the blazer." },
    { ifFlag: 'eqx-bt-edogawa-page', then: [
      { n: "The page was still in the inside pocket. Mr. Edogawa's page, from November, folded in four, his loopy uphill lines and the heavy one at the bottom pressed so hard into the paper she'd felt it through the fabric against her ribs for six weeks." },
      { n: "She'd stopped noticing it. You stop noticing a thing that's always pressing on you." },
      { n: "She unfolded it. There was powder in the creases. Not much. A fine white line in each fold, the way frost lies in the ruts of a road; and the heavy line at the bottom, *soon, stay the night*, had a little pale drift caught in every dent of it, as if the words were holding it." },
      { choose: [
        { t: "(Fold it back up. Take it down to Mitsuru's bags.)", flag: 'eqx-bt-b6-page-binned', then: [
          { n: "She went down the stairs with it held out in front of her by one corner, the way Taejoon had held the bag, and Mitsuru, at the car, took it from her without a word and put it in through the gap at the top of the last bag and tied the knot again.", sfx: 'steps-wood' },
          { n: "His handwriting would go in the fire with the rest. She told herself he'd have understood. He'd have said *ehehe* and understood." }
        ] },
        { t: "(Shake it out the window. Keep it.)", flag: 'eqx-bt-b6-page-kept', then: [
          { n: "She opened the window and held the page out into the cold and shook it, hard, three times, and watched the powder go off it into the air over the street and be gone." },
          { n: "Then she flattened it on the desk, his lines and the heavy line, and put it inside the cover of her English textbook, where nobody would ever look, and shut the book on it.", sfx: 'book-close' }
        ] }
      ] }
    ] },
    { ifFlag: 'eqx-bt-b6-notebook-kept-on', then: [
      { n: "The notebook was in her desk drawer, where she'd put it after the wake. She took it out and held it by the spine and shook it over the bin, gently, the pages fanning." },
      { n: "Nothing came out of it. Not a grain. He'd never taken it back into the house. One copy of a thing in the world. She put it back in the drawer, and shut the drawer, and put her hand flat on top of it for a second." }
    ] },
    { n: "Haechan was doing the window. He'd taken a sheet of newspaper from Solji's pile without asking and was scrubbing the glass in small circles until it squeaked, with his tongue between his teeth." },
    { s: 'haechan', f: 'neutral', t: "...Your mom did this. The other one. The Incheon one. Newspaper and vinegar, every window in the house, the last week of the year, and she made me do the high ones because I was tall enough and nobody else in that house would get up on a chair." },
    { s: 'haechan', f: 'neutral', t: "And at the frat, nobody cleaned anything ever. Once, in April, because somebody's mom was coming. We hid everything in one room and locked it." },
    { n: "He said it to the glass. Low. Only for her. Then he stopped scrubbing and stood there with the wet newspaper in his hand." },
    { s: 'haechan', f: 'neutral', t: "I keep checking my pockets. Did you know that? Since the tin. I keep putting my hands in my pockets like there's something in there I forgot to give back." },
    { s: 'solar', f: 'neutral', t: "There was." },
    { s: 'haechan', f: 'sad', t: "...Yeah. There was." },
    { n: "Her gray coat was on the bed. She'd brought it back down from the roof turned inside out, beaten, shaken over the bag. It was clean. It still felt like something she'd have to wear over her own skin." }, // Dec 13 2026 (Kat's answers) (American spelling)
    datingHc([
      { n: "He picked it up. He turned it right side out, carefully, sleeve by sleeve, and shook it once more over the open window, and held it open for her by the shoulders." },
      { n: "When she turned round and put her arms back into it he did the top button for her, under her chin, with his cold fingers, and left his hands there on the collar for a moment, flat, holding it closed." },
      { s: 'haechan', f: 'neutral', t: "There.{|} That's yours. That's just a coat now." },
      { n: "She turned round inside it and put her forehead against his chest, and he put his chin on top of her head, and they stood like that in the middle of her clean room with the newspaper drying on the windowsill until Hanni rapped on the door with the edge of her clipboard.", sfx: 'knock' },
      { s: 'hanni', f: 'serious', t: "I know exactly what's going on in there. It isn't on the rota." },
      { s: 'haechan', f: 'smirk', t: "So put it on the rota." },
      { n: "He said it over the top of Solar's head, to the door, and didn't let go of the collar." },
      { flag: 'eqx-bt-b6-coat-held' }
    ], [
      { n: "He picked it up, and turned it right side out, sleeve by sleeve, and shook it once more over the open window; and then threw it at her head." },
      { s: 'haechan', f: 'smirk', t: "There. That's just a coat now. Wear it. It's cold. Your window's clean. You're welcome." },
      { n: "She wore it. It was just a coat. She kept her hands out of the pockets anyway." }
    ]),
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'tender', soft: true },
    { n: "That night, when the Group's car had gone and come back without anything in its boot, Ken sat at the end of the couch with his notebook open on his knees and his pencil, and Koromaru's head on his foot." },
    { n: "He showed her, when she sat down. He didn't usually show anyone. It was the new list, the one he'd started on the steps of the funeral hall on the twenty-third. Things we did. In his careful sixth-grader's hand, one line a day." },
    { n: "*24th. Junpei sang. (Wrong words.)* *25th. Koromaru got eleven presents. He slept on them.* *26th. Mr. Kim made Jaesang-san laugh. Nobody saw but Mrs. Kim.* *27th. Hanni did a rota with no gaps in it.*" },
    { n: "And under it, new, the pencil still sharp:" },
    { n: "*28th. We cleaned the whole house. Even the pockets.*" },
    { s: 'ken', f: 'neutral', t: "...Is that a good one or a bad one? I couldn't decide. I put it anyway." },
    { s: 'solar', f: 'neutral', t: "It's a good one." },
    { s: 'ken', f: 'neutral', t: "Okay. I think so too. It's clean now. That's good. That's a thing we did." },
    { n: "He shut the notebook. Koromaru sighed against his foot, the long sigh dogs make when they've decided a room is safe enough to sleep in, and slept.", sfx: 'book-close' }
  ] },

  // ── 12/30 · half-moons ──────────────────────────────────────────────────────────────────────────────────────────────
  // Winter break: 'after' is Daytime. (The parents' and Cherry's ranks fall on other slots; nothing about the tale here: 1/1 finds it.)
  { id: 'eqx-bt6-half-moons', date: '12/30', slot: 'after', consumes: true, title: 'half-moons', place: 'Iwatodai Dorm · Kitchen', time: 'Daytime',
    cast: { solar: 'Solar', 'miyeon-strangers': 'Miseon', 'solji-runners': 'Solji', 'kim-mom': 'Mrs. Kim', 'kim-dad': 'Mr. Kim', 'taesang-strangers': 'Taejoon', haechan: 'Haechan', hyein: 'Hyein', shinjiro: 'Shinjiro' },
    scene: [
    { bg: 'iwatodaidorm-kitchen', music: 'tender' },
    { n: "Mr. Kim came back from Tatsumi at eleven on the thirtieth, in the middle of the five people Mitsuru's rule had sent with him, with a carrier bag from the Korean grocer under the monorail and the face of a man who has done something he is fairly sure is a good idea." },
    { n: "He put the bag on the kitchen table in front of the three mothers, who were having tea, and took out of it, one at a time, with ceremony: a box of dried anchovies. A bundle of green onions. A packet of laver. A tray of beef.", sfx: 'bag' },
    { n: "And last, laid down in the middle of the table like a winning card, a sealed plastic bag of sliced rice cake. Factory-made. White ovals cut on the diagonal, like coins, in a vacuum pack with a price sticker and a list of ingredients and a date." },
    { s: 'kim-dad', f: 'happy', t: "Tteokguk. For the first. You can't— you're not a year older until you've had the soup. That's the rule. I asked the man in the shop. He said it's the rule in Japan too, for the Koreans. It's a rule everywhere." },
    { n: "The kitchen went quiet the way a kitchen goes quiet when somebody puts a knife down wrong. Solar was at the sink. Hyein was at the counter with a tea towel. Haechan was on the back step, with the door open for the cold, eating a mandarin. All three of them stopped." },
    { n: "Mr. Kim looked round. His face did the thing it did, slowly, the brightness going out of it from the edges in, like a picture someone was folding." },
    { s: 'kim-dad', f: 'neutral', t: "...It's from a factory. It's sealed. Look. There's a date on it. It's from Osaka. It's never been anywhere near—" },
    { n: "He stopped. He looked at the bag on the table, the white coins pressed flat behind the plastic." },
    { s: 'kim-dad', f: 'sad', t: "...I didn't think. I'm sorry. I didn't think." },
    { s: 'kim-mom', f: 'neutral', t: "It's from a factory. He's right. It's clean." },
    { n: "Mrs. Kim said it to the bag, not to him. She said it firmly, the way she said everything, the way she'd said *who puts sugar in soup* on the night Taejoon poured Mrs. Oka's pot into the bins." },
    { n: "She put her hand flat on the plastic. Then she took it away, and looked at her palm, and wiped it on her cardigan, once, without seeming to know she was doing it." },
    { n: "Solji had her cup halfway to her mouth. She put it down.", sfx: 'clink' },
    { n: "Miseon got up." },
    { n: "She did it the way she did everything, quietly, without a sound from the chair. She went to the cupboard under the counter, the one Shinjiro kept his things in, and took out the big steel bowl, and put it on the table next to the bag of rice cake." },
    { n: "Then she went to her own shopping bag on the hook by the door, the one she'd brought back from the supermarket by the station that morning, before most of the house was up, with five sleepy people round her because that was Mitsuru's rule now and carrying it home herself because she'd let nobody else hold it, which Taejoon had not been happy about and had said so with his eyebrows; and took out of it a paper sack of flour." },
    { n: "Plain flour. Supermarket flour. A red and white paper sack with a cartoon wheat sheaf on it and a price sticker, one kilo, the corner already folded down where she'd opened it to check." },
    { n: "The kitchen got {_quieter than quiet_}." },
    { n: "Miseon tore the top off the sack. She tipped it. The flour came out into the steel bowl in a soft white heap, a little cloud rising off it in the window light, and settled; and she looked at it for a moment with her hands at her sides." },
    { n: "Then she pushed up the sleeves of her cardigan, both of them, to the elbow, and put her bare hands into it." },
    { n: "Solar heard Hyein breathe in and not breathe out." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...This is mine. I bought it this morning. I watched the girl ring it up. I carried it home myself. I know where it's been." },
    { n: "Her hands moved in the bowl. A well in the middle of the heap, with two fingers. A pinch of salt from the box by the stove. Water from the kettle, a little, poured in a thin line." },
    { n: "Then her fingers, working the flour in from the edges toward the middle, round and round, the hands of a woman who'd done it every winter of her life in a kitchen where nobody else was allowed to." },
    { s: 'miyeon-strangers', f: 'neutral', t: "Mandu. For the soup. No tteok. Mandu-guk. It's the same. You're a year older either way." },
    { s: 'kim-mom', f: 'neutral', t: "...It isn't the same." },
    { s: 'miyeon-strangers', f: 'neutral', t: "No.{|} It's what we have." },
    { n: "Mrs. Kim looked at her across the table for a long moment. At the bare arms in the white bowl. At the long red seam that showed at Miseon's wrist where the sleeve had gone back, which nobody had seen in daylight since November." },
    { n: "Then she got up too, slowly, with a hand on the back of her chair, and went round the table, and stood beside Miseon at the bowl, and pushed her own sleeves up." },
    { s: 'kim-mom', f: 'neutral', t: "You're doing it too wet. Move over." },
    { s: 'miyeon-strangers', f: 'neutral', t: "I'm not doing it too wet." },
    { s: 'kim-mom', f: 'neutral', t: "You're doing it Incheon wet. Move over." },
    { n: "And Miseon, who never laughed out loud, made a sound in her nose that was nearly a laugh, and moved over." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Shinjiro's knives were still rolled in their cloth in the drawer by the stove, where Ken had put them in October and nobody had moved them. Miseon opened the drawer to look for a rolling pin and saw them and closed it again, very gently, and used a wine bottle from the recycling instead." }
    ], else: [
      { n: "Shinjiro had come down at the sound of the flour, the way he came down at the sound of anything happening in his kitchen. He stood in the doorway with his arms folded and watched Miseon's hands for a full minute.", sfx: 'steps-wood' },
      { n: "Then he went to the drawer, and took out his own rolling pin, the good one, the one nobody was allowed to touch, and put it on the table beside her bowl without a word, and went and sat on the back step beside Haechan with the door open, and listened." }
    ] },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'iwatodaidorm-kitchen', soft: true },
    { n: "By one the table was a factory." },
    { n: "Mrs. Kim rolled. She rolled the wrappers out round and thin, one after another, so fast and so even that Mr. Kim stood behind her chair with his hands behind his back and watched her do it as though it were a sport. Miseon cut them with the rim of a teacup." },
    { n: "Solji did the filling, at the counter, standing, because she couldn't sit forward over a bowl: beef and tofu and green onion and glass noodles in the big bowl, mixed with her hands." },
    { s: 'solji-runners', f: 'happy', t: "I have never mixed anything with my hands in my life. Why has everybody been keeping this from me?" },
    { n: "And everybody folded. Solar and Hyein and Haechan and Mr. Kim, round the table, with the wrappers in their palms and a dish of water to wet the edges, and Taejoon at the end, who'd come in from the hall at some point and sat down and started folding without anyone seeing him start." },
    { n: "Hyein's were beautiful. Of course they were. Pleated like the hem of a skirt, eleven pleats each, exactly the same; she lined them up on the tray in rows like a collection. Solar's were not beautiful. Solar's leaked. Mr. Kim's were enormous and he was very proud of them." },
    { n: "Taejoon's were small and tight and plain and he made forty of them in the time it took everybody else to make ten, and didn't look at any of them, the way a man doesn't look at a thing his hands have done ten thousand times." },
    { s: 'haechan', f: 'neutral', t: "Okay, but hear me out. Cheese." },
    { s: 'kim-dad', f: 'surprised', t: "In mandu?" },
    { s: 'haechan', f: 'smirk', t: "One. As an experiment. If it's bad we give it to Junpei." },
    { s: 'kim-dad', f: 'happy', t: "...Would it melt, or would it leak? I think it would leak." },
    { n: "Haechan's were Miseon's." },
    // CG: eqx-half-moons-again — (97N, Dec 28) the half-moons (Shinjiro alive only)
    { ifFlag: 'dead.shinjiro', then: [], else: [{ cg: 'eqx-half-moons-again' }] },
    { n: "Solar saw it first. Then Miseon. He was folding them the way she did: a half-moon pinched shut, then the two horns of it brought round and pressed together at the back, so that it sat up on the tray fat and round-bellied like a little hat." },
    { n: "Not the way the Korean grocer sold them. Not Hyein's pleats. Miseon's, exactly, the press of the thumb at the back, the twist. He did it without looking, still arguing the cheese with Mr. Kim, his hands just doing it." },
    { n: "Solji, at the counter with her hands in the filling, saw it too." },
    { s: 'solji-runners', f: 'neutral', t: "...Haechan. Where did you learn that? You did them like that in— you did them like that before. Where did you learn it?" },
    { n: "She'd nearly said where. A kitchen in Manhattan, a New Year's Eve, a tray of dumplings on the counter and a boy folding them faster than anyone. Solar could see her nearly say it and not." },
    { s: 'haechan', f: 'smirk', t: "YouTube." },
    { s: 'solji-runners', f: 'neutral', t: "Mm. YouTube." },
    { n: "Miseon reached across the table, without looking at him, and took the mandu he'd just made out of his palm, and pressed the back of it once more with her thumb, harder, a mother correcting a collar on the way out of the door, and put it back in his hand." },
    { s: 'miyeon-strangers', f: 'neutral', t: "Tighter. Or it opens in the pot." },
    { s: 'haechan', f: 'neutral', t: "...Yes, ma'am." },
    { n: "His voice did something on *ma'am*. He covered it by reaching for another wrapper. His ears had gone red. Taejoon, at the end of the table, folded his forty-first and didn't look up, and his mouth moved, very slightly, at one corner." },
    { choose: [
      { t: "(Fold yours Miseon's way. Ask her to show you the thumb.)", flag: 'eqx-bt-b6-folded-miseon', then: [
        { n: "She held one out across the table, leaking. Miseon looked at it. Then she came round the table and stood behind Solar's chair and reached over her shoulders and put her floury hands over Solar's hands, both of them, and folded it with her: the half-moon, the horns, the thumb pressed in at the back." },
        { n: "Her hands were warm. The flour was dry and soft between their fingers. It was just flour." },
        { s: 'miyeon-strangers', f: 'neutral', t: "There. Like that. Your hands know it. They forgot." },
        { n: "She stayed there for another one. And another. Solar didn't need her to after the first. Neither of them said so." }
      ] },
      { t: "(Fold yours your own way. Badly. Put them on the tray anyway.)", flag: 'eqx-bt-b6-folded-own', then: [
        { n: "She folded them the only way she knew, which was no way, a sort of crumpled parcel, and lined them up on the tray at the end of Hyein's perfect rows, where they sat leaning on each other like drunks at a bus stop." },
        { s: 'kim-mom', f: 'neutral', t: "Those are terrible. Who made those." },
        { s: 'solar', f: 'neutral', t: "Me." },
        { s: 'kim-mom', f: 'happy', t: "Hm. Good. Those ones we'll know are yours. Put them in the same pot." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'iwatodaidorm-kitchen', soft: true },
    { n: "They steamed a test batch at three. Twelve, on a plate, in the middle of the table, the skins gone shiny and see-through, the filling showing faintly pink through the dough like something under ice.", sfx: 'plate' },
    { n: "Mr. Kim ate one too fast and burned his mouth and was extremely happy about it. Hyein ate one of her own and one of Haechan's." },
    { s: 'hyein', f: 'serious', t: "His are better. I'm going to deny I said that forever." },
    { n: "Taejoon ate one, slowly, and put his chopsticks down across his bowl, and nodded, once, at his wife. *Good.* Miseon looked at her hands." },
    { n: "Nobody said anything about the shape. They were half-moons. A table full of white half-moons, and not one of them round. Everybody noticed. Nobody said." },
    { n: "The trays went into the freezer, four of them, layered with greaseproof paper, enough for the whole household on the first and some over. Mrs. Kim stood at the freezer door with the cold coming out over her feet and counted them twice." },
    { n: "Which left the bag." },
    { n: "It was still on the table, where Mr. Kim had put it. The sealed bag of white coins, with its date and its price sticker. Everybody had worked round it all afternoon like a cat asleep on a table." },
    { n: "Mr. Kim was looking at it now, and then at Solar, the way he'd looked at her in August when he didn't know what to do with his hands." },
    { s: 'kim-dad', f: 'neutral', t: "...I'll take it back. I'll take it back to the shop. Or— Solar. You decide. It's your— it's yours, isn't it. All of it. You decide." },
    { choose: [
      { t: "(Put it in the back of the freezer. For whoever wants it on the first.)", flag: 'eqx-bt-b6-tteok-frozen', then: [
        { n: "She put it in the back, behind the trays of half-moons, flat, out of sight. Mrs. Kim watched her do it and didn't say anything, and then, after a moment, nodded, as if somebody had answered a question she'd been afraid to ask." },
        { s: 'kim-mom', f: 'neutral', t: "...Good. Whoever wants it. Nobody has to. It's there." }
      ] },
      { t: "(Take it out to the bins.)", flag: 'eqx-bt-b6-tteok-binned', then: [
        { n: "She took it out of the back door past Haechan on the step, and dropped it into the burnable bin, sealed, the way it was, and shut the lid. When she came back in Mr. Kim was looking at the floor. She put her hand on his arm on the way past.", sfx: 'thud' },
        { s: 'kim-dad', f: 'sad', t: "...Thank you. I didn't want to be the one. I'd have kept it in my room. I'd have looked at it." }
      ] },
      { t: "It's from a factory. It's fine. Leave it on the shelf. People can decide.", flag: 'eqx-bt-b6-tteok-left', then: [
        { n: "She put it on the open shelf over the rice cooker, in plain sight, propped against the soy sauce with its price sticker facing out. Mrs. Kim looked at it there. Miseon looked at it. Neither of them moved it." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Yes. People can decide." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Back Step', time: 'Evening', bg: 'iwatodaidorm-front-winter', music: 'night', soft: true },
    { n: "At dusk Solar took the bucket of dishwater out of the back door and found Haechan still on the step, in his coat, with a pile of mandarin peel beside him and his hands between his knees. There was flour on his jeans. He hadn't brushed it off." },
    { s: 'haechan', f: 'neutral', t: "She smacked my hand. The first winter. For that exact pinch. I did it wrong in her kitchen and she smacked the back of my hand with a spoon and didn't say anything and did it again for me, slower. I've been doing it her way ever since. I didn't know I still was." },
    { s: 'haechan', f: 'neutral', t: "And your other mom nearly said Manhattan. Did you see her nearly say it? Her kitchen, New Year's. I did them this way there too. Nobody noticed but her." },
    { s: 'solar', f: 'neutral', t: "I saw." },
    { s: 'haechan', f: 'neutral', t: "Two moms. One table. Both of them looking at my hands like they knew whose they were." },
    { n: "He looked down at them. Floury, at the creases of the knuckles. He didn't brush it off. He turned them over and looked at the palms, the scar from the rope, and the flour in it, white in the pink line." },
    { s: 'haechan', f: 'neutral', t: "...It's just flour. Right?{|} This is just flour." },
    { s: 'solar', f: 'neutral', t: "She bought it this morning. She watched the girl ring it up." },
    { n: "He laughed. It came out of him short and surprised, a real one, and went up into the cold." },
    { n: "Then he wiped his hands on his jeans, slowly, both sides, and held one up for her, and she took it, and it was warm, and it was just a hand." },
    { n: "They sat on the back step of the dorm with the kitchen light on behind them and the half-moons in the freezer and the year with two days left in it, and didn't go in until Miseon called them, by name, both of them, for supper." }
  ] }

);
}
