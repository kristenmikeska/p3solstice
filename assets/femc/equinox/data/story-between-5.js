/* Persona 3: Equinox · between the beats 5 (Nov 27 2026; Kat: "keep working on the story itself"). Act III's thin weeks:
   8/2-8/8 and 8/16-8/22 (summer break: the day slot is `after`, shown as Daytime), 8/30-9/5 and 9/6-9/12 (school from 9/1).
   Format: assets/femc/game/scene.js; events: core.js dueEvent. Loads after story-act3.js (any order among the story files
   works: every event is dated). Ids `eqx-bt5-*`. No operations, no act card, no tallies: nothing here moves `cakes` /
   `choose` / `asked`, an `asks.*` answer, a rank, a route or a flag another file reads. Every choice sets one `eqx-bt-b5-*`
   flag only (listed in data/flags.js `cosmetic` under "Between the beats 5"; nothing reads them).
   Events (10):
     eqx-bt5-boxes      8/4  Wed  after (Daytime)  The Oka Boarding House · Gate     Nozomi's mother brings the boxes back
     eqx-bt5-saucer     8/5  Thu  late             The Oka Boarding House · River Steps (the red hour) Kazuha's saucer, watched
     eqx-bt5-boat       8/8  Sun  late             Iwatodai Dorm · Laundry Room      the night before the hydrofoil
     eqx-bt5-ash        8/17 Tue  early            Iwatodai · Riverside              the morning after the lanterns
     eqx-bt5-long-way   8/20 Fri  late             Moonlight Bridge (the red hour)   the coffins point; the bridge is longer
     eqx-bt5-forty      8/21 Sat  after (Daytime)  The Oka Boarding House · The Long Table   "I'm expecting family"
     eqx-nana-door      8/28 Sat  early            Iwatodai Dorm · Second Floor      Dec 29 2026 (Kat): bring nana. The Kims' dog at Solar's door (not counted in the ten; no flag)
     eqx-bt5-rules      9/2  Thu  evening          Iwatodai Dorm · Lounge            Mitsuru gives the six parents the rules
     eqx-bt5-curtain    9/5  Sun  early            Moonlight Bridge                  Ishida off shift at the Iwatodai end
     eqx-bt5-bookworms  9/8  Wed  after            Iwatodai Strip · Bookworms        Bunkichi and Mitsuko are invited
     eqx-bt5-portrait   9/10 Fri  evening          The Oka Boarding House · Gate     Minji's family photo
   Slots avoid every dated event in the data (story acts, story-between-1..3, texts with a slot), the 8/13 and 9/9 customs
   evenings, full moons (8/25), exams and ops; 8/2-8/3 late are left free for Elizabeth's forced rank 5 (after 8/1 late).
   Continuity kept with: story-act3.js (64:07 7/27 → 64:40 8/6 → 65:10 8/16 → 66:02 8/24; 66:31 on the night of 9/11, "+8";
   the coffins turned downstream since 8/6; the saucer upside down in flour since 7/27; the table laid "since Saturday" 8/21;
   Ken eats nothing soft until 9/1; the three men from 8/26; the mothers in the aprons from about 8/28; Bunkichi doesn't remember
   her on 9/11), story-between-1.js (Akihiko runs the bridge at five with Solar since 8/26, thirty lamps by day until 9/12;
   Taejoon's walk-throughs are news to her on 9/19; Kubo, Sakai and the tea rota), texts.js (8/8, 8/20 rota, 8/23 aired rooms,
   9/8 Shinjiro and Miseon: no scene here puts Solar in the dorm kitchen with them), haechan-presence.js (8/8 "stand on my left").
   Reads: the romance route / kiss flags (`dating()` below, as story-act3.js) for Haechan (8/8), Jungwon (8/17), Akihiko (8/20),
   Minji (9/10), Haechan again (9/8). No ifEvent / ifFlag on anything else: every scene is written for the state of the act
   on its own date (the act's dated events before it always play).
   Speakers: the parents by their couple-link member ids. From 9/5 on, people who are there speak in dialogue lines: Ishida
   (`ishida`, his own faces), Bunkichi and Mitsuko (9/8), and the Group's Kubo as the name-only speaker `kubo-ryota` (the
   portrait folder `kubo` is the shrine's Mrs. Kubo, not him). Nozomi's mother and the men in the August events are still
   told in narration.
   Invented here [INVENTED — confirm]: Nozomi's mother returns the twelve boxes washed (8/4) and is asked back for Obon; Ken
   gives her the crisp rice ball Shinjiro grills for him while he can't eat soft things; "who put the clean plate in front of
   him" (Mrs. Oka washes every plate every night); four small pits in the veranda boards round the saucer's flour ring and two
   knocks on the girls' door in the red (8/5); Haechan dries his clothes for the trip and won't hope out loud (8/8); the
   town's "lovely Obon, they all went out to sea" and Mrs. Oka burning the lanterns in a drum by the well, a scrap of Jungwon's
   lantern on the bottom step (8/17); in the red the coffins all point at the middle of Moonlight Bridge, and crossing it takes
   eleven minutes against eight by day (8/20; groundwork for the lamps on 9/13, which count only by day); the long table
   laid for forty with every cup turned upside down, the head of the table left bare "for later", chopsticks pointed to the
   head "so they know which way to look", the well's stone warm in the shade (8/21); Mitsuru's four rules told to the parents
   the day after the surname box, Mrs. Kim's "I'd open it for her", three passwords (Lambchop, the rabbit, ketchup) written in
   the betting book (9/2); Ishida's younger daughter and "when the nights stop", the curtain in Mrs. Oka's window that someone
   stands behind every red hour (9/5); Mrs. Oka asked Bunkichi about keeping persimmons from dropping, and Bunkichi forgets
   Solar between the counter and the door (9/8); Minji's photo of the whole family at the gate, Ishida holding the
   sunshade, and the autofocus that won't find Mrs. Oka (9/10).
   Art: `// BG:` comments mark what's wanted; the river steps, the long table and the bridge at dawn are in (art batch 205,
   Nov 29). No CG lines (no art exists for these). */
{
  // Kiss flags (and Haechan's stayed night) set in the romance links' ranks and in Act II; the same lists as story-act3.js.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss']
  };
  // Lines that play when Solar is on `id`'s romance route, or has kissed him / her this year.
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });

(window.FEMC_GAME_EVENTS ||= []).push(

  /* ── 8/4 Wed · Daytime · the boxes come back ── */
  { id: 'eqx-bt5-boxes', date: '8/4', slot: 'after', consumes: true, title: 'twelve white boxes', place: 'The Oka Boarding House · Gate', time: 'Daytime',
    cast: { solar: 'Solar', ken: 'Ken', shinjiro: 'Shinjiro', mrsoka: 'Mrs. Oka' },
    scene: [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'iwatodaidorm-kitchen', music: 'tender' },
    { n: "Shinjiro was grilling rice balls again." },
    { n: "He'd been doing it since the twenty-eighth, every day around noon, without anybody asking and without saying who they were for: plain rice pressed hard into triangles with his good hand and the bad one, brushed with soy, laid on the grill over the gas until the outsides went brown and hard and crackled when you bit them, like the crust at the bottom of a pot. Nothing soft. Nothing that gave under your teeth. He made four, and ate one himself standing at the stove, and left three on a plate on the counter with a paper towel over them, and went upstairs.", sfx: 'pot' },
    { n: "Ken ate all three. Every day. Standing up, at the counter, carefully, in small bites, and washed the plate, and put it back on the rack exactly where Shinjiro would find it, and neither of them had said one word to the other about it in a week." },
    { n: "Today Ken wrapped the third one in the paper towel instead of eating it, and put it in the pocket of his shorts, and came and stood in the lounge doorway with Koromaru's lead in his hand and his face set, the way it set when he'd decided something and was ready to be told no." },
    { s: 'ken', f: 'neutral', t: "I need a two. For the walk. Koromaru doesn't count, apparently. I asked Mitsuru-san. She said a dog is a deterrent, not a witness." },
    { s: 'solar', f: 'neutral', t: "That sounds like her." },
    { s: 'ken', f: 'neutral', t: "It's very her. Can you come? It's only to the river and back. He gets restless if he doesn't see the river." },
    { place: 'Iwatodai · River Street', time: 'Daytime', bg: 'outside-daytime-neighborhood', music: 'mystery' },
    { n: "It was the hottest part of the day and the street was white with it. The cicadas had gone past screaming into something steadier, a kind of electric whine that seemed to come out of the pavement rather than the trees, and the air over the asphalt wobbled, and Solar's shirt was stuck to her back before they'd reached the bottom of the hill." },
    { n: "Koromaru walked ahead the whole way down, the way he always did, nose low, tail up, reading the street like a newspaper. And at the corner by the post office, where the dorm's hill met the river street, he stopped." },
    { n: "Solar had seen him do it before. Everybody had. He stopped there and set his legs, all four of them, wide, and lowered his head, and that was as far as he went toward the river side of the street, and no amount of coaxing or treats or Junpei lying down on the pavement beside him and pleading had ever once moved him past the red post box." },
    { s: 'ken', f: 'neutral', t: "He's done that since April. Since the boarding house opened. He'll go to the river by the long way, past the school, but not that way." },
    { s: 'ken', f: 'neutral', t: "I used to think he was being stubborn. I don't think that anymore." },
    { n: "He said it practically, the way he said most things now, and crouched down and put his arm round Koromaru's neck, and the dog leaned into him without taking his eyes off the street." },
    { n: "There was somebody coming along it. From the station end. A small woman in black, walking slowly in the heat with a bundle in her arms wrapped in a dark purple cloth, the kind you'd carry a gift in. Her shoes were black and low and sensible. She walked like someone who'd been walking for a long time and had stopped noticing." },
    { n: "Ken saw her a second after Solar did, and went completely still." },
    { s: 'ken', f: 'surprised', t: "...That's {!his mother!}." },
    { n: "Solar knew. She'd seen her bow to two hundred people at a funeral hall door four days ago, with her face put away somewhere for the evening. It hadn't been taken back out yet, by the look of it. She went past the end of the dorm's street without seeing them, and on, down the river street, toward the wall with the persimmon over it." },
    { n: "Mrs. Oka was already at the gate." },
    { n: "Of course she was. In her gray summer kimono with the sleeves tied back and the white cotton gloves, standing just inside her own gate with her hands folded, as if she'd been standing there all afternoon in the heat for exactly this, and when the small woman in black reached her she unfolded her hands and held them out." },
    { n: "Ken stood up. He looked at Koromaru, planted at the post box. He looked down the street. Solar watched him do the sum and get the answer he didn't want." },
    { s: 'ken', f: 'serious', t: "I'm going down there. You can stay with him if you want. He won't move. He'll be right here." },
    { s: 'solar', f: 'neutral', t: "Twos, Ken." },
    { s: 'ken', f: 'neutral', t: "Then you're coming." },
    { n: "Koromaru whined when they left him. Once, high and short, the way he never did, and then he sat down on the pavement by the post box with his ears flat and watched them go down the street and didn't follow." },
    { place: 'The Oka Boarding House · Gate', time: 'Daytime', bg: 'eqx-oka-gate', music: 'tender' },
    // The wake (story-act3.js eqx-wake): with eqx-wake-box Shinjiro binned all twelve, full, in the alley; else they were eaten.
    { ifFlag: 'eqx-wake-box', then: [
      { n: "The bundle was the boxes. Solar understood when the cloth came undone, and her stomach went before the rest of her did. Twelve white boxes from the wake, the paper kind that folds flat, washed, or wiped at least, folded flat and stacked, and on top of them the twelve lengths of string, each one wound into a neat little hank and tied off, the way you'd keep string you meant to use again.", sfx: 'cloth' },
      { n: "*The hall found them in the bins*, Nozomi's mother was saying, in a voice so quiet Solar had to stop a few meters off to hear it over the cicadas. *In the alley. Full. All twelve. Nobody knows who. I emptied them myself, I couldn't let them go out like that, I couldn't let you hear they'd been thrown away. I wanted to bring them back myself. I wanted to say sorry myself.*" }
    ], else: [
      { n: "The bundle was the boxes. Solar understood when the cloth came undone. Twelve white boxes from the wake, the paper kind that folds flat, washed, or wiped at least, folded flat and stacked, and on top of them the twelve lengths of string, each one wound into a neat little hank and tied off, the way you'd keep string you meant to use again.", sfx: 'cloth' },
      { n: "*I didn't know what to do with them*, Nozomi's mother was saying, in a voice so quiet Solar had to stop a few meters off to hear it over the cicadas. *I couldn't throw them away. They were so kind. Everyone said how good they were. I wanted to bring them back myself. I wanted to thank you myself.*" }
    ] },
    { s: 'mrsoka', f: 'sad', t: "Oh, you didn't have to. You didn't have to come all this way in this heat. Look at you. You're wet through." },
    { n: "She had both the woman's hands in hers, over the top of the boxes, the white gloves round the small brown hands, and she was crying. Properly, silently, the tears running down into the soft gray folds of her face and dropping onto the cloth. Nozomi's mother looked up at her and her own face, the put-away one, slipped. Just at the mouth. Solar watched it go." },
    { s: 'mrsoka', f: 'sad', t: "He was so happy here. You should know that. Every night. He'd sit at the end, there, by the kitchen, so he'd be first for seconds, and he'd tell me everything. About you. About his little room with all his bottles of water. He loved you so." },
    { s: 'mrsoka', f: 'neutral', t: "I never once saw a boy enjoy his food the way that boy did. Never once. In all my years." },
    { n: "Ken, beside Solar, had taken hold of the hem of her T-shirt at the side, between finger and thumb, the way a much smaller boy would. He didn't seem to know he'd done it." },
    { s: 'mrsoka', f: 'neutral', t: "You'll come back. Won't you. For Obon. The thirteenth." },
    { n: "Nozomi's mother didn't say anything. Mrs. Oka bent to her, close, warm, the way she bent to everyone, her voice going lower." },
    { s: 'mrsoka', f: 'neutral', t: "They come home to where they were happy, you know. That's what Obon is. That's all it is. And he was never happier than at my table. I'll set his place. At the end, by the kitchen. I'll make all his favorites, and you'll sit beside him, and he'll find his way. You shouldn't be on your own in that flat for Obon. Not this year. Nobody should be on their own." },
    { n: "It was the kindest thing anybody could possibly have said to that woman. Solar knew it. She stood on the hot pavement and felt how kind it was go into her own chest and sit there, warm, and wanted, for one second, to say *yes* for her." },
    { n: "Then Mrs. Oka looked up. Past the small bent head. At Ken." },
    { s: 'mrsoka', f: 'happy', t: "And Ken-kun. Oh, look at you, child. You've gone so thin. You haven't been eating, have you." },
    { n: "She turned back into the gate a moment and came out again with the tin. The tin with the cranes on the lid. She must have had it on the step behind her, ready. She held it out across the line of the gate, the lid already off, the rice cakes in their rows inside, white and soft and dusted and perfect.", sfx: 'metal' },
    { s: 'mrsoka', f: 'neutral', t: "Just one. You used to love these. {!Your mother!} would want you to eat something sweet." },
    { n: "Ken's hand on Solar's shirt closed into a fist." },
    { n: "Mrs. Oka smiled at him, very gently, and didn't seem to mind at all that he didn't move; she turned, and put the lid back on, and pressed the whole tin into Nozomi's mother's arms on top of the boxes she'd just brought back, so that the woman stood there holding all of it, the folded boxes and the hanks of string and the full tin, like somebody who's been handed a baby." },
    { s: 'mrsoka', f: 'happy', t: "For the train. It's a long way back. And you'll come on the thirteenth. Say you'll come." },
    { n: "The small woman looked down at the tin in her arms. Her mouth opened. Solar didn't let her finish finding the word." },
    { choose: [
      { t: "(Step up beside her and offer to walk her to the station.)", flag: 'eqx-bt-b5-walked', then: [
        { n: "She stepped up beside her, bowing, the polite schoolgirl bow, the one that made adults trust you, and said in her best Japanese that they were going that way anyway, she and her little brother, and that it was so hot, and could they carry something to the station for her." },
        { n: "Mrs. Oka looked at her over the woman's head. Only for a second. Her face was perfectly kind. Then she let go of the small brown hands, one finger at a time, and folded her gloves together, and said what good children they were, what good children, and that she'd keep his place anyway, just in case." },
        { place: 'Iwatodai Station · Platform', time: 'Daytime', bg: 'station-platform-day', music: 'tender', soft: true },
        { n: "Nozomi's mother didn't say anything on the walk. She let Solar carry the boxes and kept the tin herself, against her chest. On the platform, in the shade of the roof, with the train two minutes off, she looked at Ken for the first time, properly, a boy in shorts with his hands at his sides, and said, *you were at the wake. You lit the incense. You stood there so long.*" },
        { n: "Ken didn't say anything. He took the paper towel out of the pocket of his shorts and unwrapped it. The grilled rice ball. A little squashed, still faintly warm from his leg. He held it out to her in both hands." },
        { s: 'ken', f: 'neutral', t: "For the train. Instead. Shinjiro-san made it. It's crunchy on the outside. It's— it's really good. I've had one every day this week." },
        { n: "She looked at it. At the tin. At him. And then she did something Solar would think about for a long time afterward: she held the tin out to Ken, as if trading, the way children trade at lunch, and took the rice ball, and bowed to him, a real bow, the kind you give a grown man, and got on the train." },
        { n: "Through the window, as it pulled out, they watched her eat it. Small bites. Carefully. The crust crackling, probably, though they couldn't hear it." },
        { n: "Ken stood on the platform with the tin of rice cakes in his arms and his face perfectly calm and didn't move until the train was gone. Then he walked to the bin at the end of the platform and put the tin in it, lid and all, and pushed it down with both hands, and wiped his hands on his shorts.", sfx: 'metal' }
      ] },
      { t: "(Stay where you are. It's her answer.)", flag: 'eqx-bt-b5-gate-left', then: [
        { n: "She stayed where she was. She didn't know what she'd have said. *Don't*? To a woman who'd just been offered somewhere to sit with her son?" },
        { n: "*Yes*, Nozomi's mother said, very softly, looking down at the tin. *Yes. All right. The thirteenth. Thank you. He'd— he'd like that.*" },
        { n: "Mrs. Oka kissed her on the forehead. Lightly, through the gray hair, the way you kiss a child at bedtime. Then she let her go, and the small woman in black walked back up the river street toward the station with the tin held against her chest in both arms, past Solar and Ken, without seeing them, and Mrs. Oka stood at the gate and watched her all the way to the corner, and waved, though the woman never once looked back." },
        { n: "At the post box, Koromaru stood up as she passed him, and turned his head and watched her go too, and let out the smallest sound, more breath than voice, and lay down again." }
      ] }
    ] },
    { place: 'Iwatodai · River Street', time: 'Daytime', bg: 'outside-daytime-neighborhood', music: 'badfeeling', soft: true },
    { n: "Koromaru was exactly where they'd left him. He got up when he saw them and pressed his whole side against Ken's legs and wouldn't stop, all the way home, so that Ken walked up the hill sideways with one hand in his fur." },
    { n: "Ken didn't say anything until the dorm gate. Then he stopped, with his hand on it, and looked back down the hill toward the river, which you couldn't see from here, only the tops of the trees along it and the heat coming up." },
    { s: 'ken', f: 'neutral', t: "...Kazuha-san told me Mrs. Oka washes every plate every night. Every single one. By hand. And dries them and puts them away before she goes to bed. Every night. She's never once left one out." },
    { s: 'solar', f: 'neutral', t: "Ken." },
    { s: 'ken', f: 'neutral', t: "The table was clear when I came in. Everything was put away. I know because I looked. I look at everything now. There was only one plate out, and it was in front of him, and it was clean." },
    { s: 'ken', f: 'sad', t: "Somebody washed it and dried it and put it in front of him. After. I keep thinking about {_who did that_}." },
    { n: "He opened the gate and went in, and Koromaru went in with him, still pressed against his legs, and Solar stood outside in the heat with her hand on the gatepost for a while longer, until the metal was too hot to touch.", sfx: 'latch' },
    { n: "Akihiko texted the hour at one. *64:33.*" }
  ] },

  /* ── 8/5 Thu · late · watching the saucer ── */
  { id: 'eqx-bt5-saucer', date: '8/5', slot: 'late', consumes: true, title: 'accepted', place: 'The Oka Boarding House · River Steps', time: 'Late Night',
    cast: { solar: 'Solar', hanni: 'Hanni', kazuha: 'Kazuha', chaewon: 'Chaewon', mrsoka: 'Mrs. Oka' },
    scene: [
    { bg: 'eqx-oka-river-steps-night', music: 'night' },
    // BG: eqx-oka-river-steps-night (in, art batch 205, Nov 29) — the bottom of an old garden by a slow river at night: three worn stone steps going up from a narrow river path to a dark garden, a persimmon tree over a stone-capped well, the long veranda of an old wooden house behind, one upstairs window lit.
    { n: "It was Hanni's idea, and she'd had to argue for it." },
    { n: "Not with Solar; with Mitsuru, for forty minutes, at the kitchen table, with the rota between them and a pencil, until Mitsuru had taken the pencil off her and written the conditions down herself in the margin, in a small hard hand. *The river path only. Not the garden. Not through any gate, any door. Phones on, the line open to the girls. Twos. Akihiko on the bridge path within a shout. If anyone calls either of your names, you come home. If anything comes down the steps, you come home. Initial here.*" },
    { n: "Hanni had initialed it. Solar had initialed it under her. Mitsuru had looked at the two sets of initials for a long moment, and then at Hanni, and said, *why?*, and Hanni had said, *because every morning since the twenty-seventh Kazuha has washed that saucer and put the rice in it and every morning it's been like that, and nobody has once sat up and looked*, and Mitsuru hadn't had anything to say to that." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "So at half past eleven on a Thursday they were sitting on the river path below the boarding house garden with their backs against the stone of the bank and their knees up, in the dark, in the heat, being eaten alive by mosquitoes." },
    { n: "The river was very low and very slow and smelled of mud and warm weed. Above them three worn stone steps went up out of the path into the garden, and at the top of them, across a strip of moss and the shadow of the persimmon tree, was the long veranda at the back of the house, and on the very edge of its boards, where the garden started, a small white saucer, empty, catching what light there was." },
    { n: "Upstairs, one window was lit. The big room. The girls had the light on and the screens shut, all four of them, and Hanni's phone was on the stone between her and Solar with the call open and the speaker on low, and every so often it said something." },
    { s: 'kazuha', f: 'neutral', t: "I am going down now. To put the rice. It is eleven fifty. Chaewon-unnie is watching me from the stairs." },
    { s: 'hanni', f: 'serious', t: "Straight there and straight back. Don't look at the garden. Don't look at us." },
    { s: 'kazuha', f: 'neutral', t: "I never look at the garden. It is rude to look at a garden at night." },
    { n: "A screen slid somewhere inside the house. A moment later Kazuha came out onto the veranda in a long T-shirt and bare feet with a little bowl in her hands, and knelt at the edge of the boards, and tipped a small white mound of rice into the saucer, and set the bowl down beside it and put her hands together over it, briefly, the way you would at a shrine. Then she got up and went back in, and the screen slid shut, and she hadn't once looked toward the steps, and Solar loved her a little for it.", sfx: 'door-open' },
    { s: 'kazuha', f: 'neutral', t: "...It is done. I am on the stairs. I am in the room. Door shut. Light on." },
    { n: "Hanni looked at her watch. She'd brought a watch, an actual one, with hands, because, she said, phones lied in the red. She'd borrowed it from Fuuka." },
    { s: 'hanni', f: 'neutral', t: "Nine minutes." },
    { n: "Nine minutes was a long time to sit on a river path with your back to a wall and a saucer of rice in front of you, saying nothing. Solar found herself listening to everything. The river. A car a long way off on the coast road. Her own breathing, and Hanni's, which was slower than hers on purpose, the way Hanni did everything on purpose now. The persimmon leaves moving a little, overhead, in some air she couldn't feel down here. And, under all of it, so faint she'd have called it the pipes if there had been any pipes out here, a sound like someone humming in another room with the door shut." },
    { n: "She didn't say anything about it. Hanni didn't either." },
    // links/hanni.js rank 2: the bell lives on Hyein's door; with two bells, the second is on Hanni's wrist.
    { ifFlag: 'eqx-hanni-two-bells', then: [
      { n: "Hanni's hand had gone to her wrist, to the second bell on its red cord from the shrine in April, and closed round it so it wouldn't ring." }
    ], else: [
      { n: "Hanni's hand had found the bell in the pocket of her shorts, the little brass one on the red cord from the shrine in April, untied off Hyein's door handle at eleven with Hyein behind her saying *take it, take it, I'm not sleeping anyway*, and was holding it closed so it wouldn't ring." }
    ] },
    { place: 'The Oka Boarding House · River Steps', time: 'The Red Hour', bg: 'eqx-oka-garden-red', music: 'darkhour' },
    { dark: true },
    { n: "At twelve the red came.", sfx: 'glitch' },
    { n: "It came up out of the river first. That was what Solar would remember: not the sky, not the lamps, but the water at her feet going the color of the inside of a cut, all at once, from bank to bank, and going still. Not slow. Still. A brown river stopped mid-slide in its own bed with a skin of red light lying on it like oil, and the weed in it held out in the shapes the current had been pulling it into, and not moving." },
    { n: "Then the garden. The moss went black and the persimmon tree went black against a sky the color of a bruise, and the leaves stopped, every one, mid-turn, the way the sheets on the dorm's roof stopped, and the long veranda at the top of the steps lay there in the red light with nothing on it but the saucer." },
    // CG: eqx-white-saucer — (97J, Dec 28) the saucer
    { cg: 'eqx-white-saucer' },
    { n: "The rice in it was very white. It was the whitest thing in the world. It glowed, faintly, the way paper glows in the red." },
    { s: 'chaewon', f: 'neutral', t: "We're fine. All four. Light's gone red. Door shut. Sakura's asleep— no. Sakura's not asleep. She's awake. We're all awake." },
    { s: 'hanni', f: 'neutral', t: "Good. Talk every five minutes. Count if you have to." },
    { s: 'chaewon', f: 'neutral', t: "I always count." },
    { n: "Hanni counted too. Under her breath, on the watch, every minute, *one*, *two*, the way she'd count the girls at a crossing. Solar didn't. Solar watched the saucer." },
    { n: "Nothing came." },
    { n: "That was the thing. Nothing came down the garden, nothing came along the veranda. No shape against the screens. No sound on the boards. The house sat there in the red with its one lit window gone the color of a coal and its downstairs windows dark, all of them, and behind the downstairs windows nothing moved that she could see, and the persimmon didn't move, and the well under it with its heavy stone cap was just a well, and the saucer was just a saucer, full of rice." },
    { n: "*Fourteen*, Hanni said. *Fifteen.* The phone said, *still fine*. The humming went on, under everything, or didn't; she couldn't tell anymore whether she was hearing it or remembering it." },
    { n: "*Thirty-one.* Solar's legs had gone to sleep. She didn't move them. *Thirty-eight.*" },
    { n: "At forty-two minutes, upstairs, somebody knocked.", sfx: 'knock-2' },
    { s: 'chaewon', f: 'neutral', t: "...{.Somebody knocked.}." },
    { n: "Chaewon's voice didn't change. That was what made Solar's skin go tight from the scalp down. It stayed exactly as level as it had been, the counting voice, and it was very quiet." },
    { s: 'chaewon', f: 'neutral', t: "On our door. Twice. Not loud. Like— like when someone thinks you're asleep." },
    { s: 'hanni', f: 'serious', t: "{~Don't open it~}." },
    { s: 'chaewon', f: 'neutral', t: "We're not opening it. Nobody's even near it. Eunchae's got her hand over her mouth. Kazuha's— Kazuha's fine. We're all against the far wall." },
    { s: 'chaewon', f: 'neutral', t: "It hasn't said anything. It just knocked." },
    { n: "Solar looked up at the window. It sat there, red, square, the screens shut behind the glass. Nothing moved in it. She looked at the downstairs windows, dark. She looked at the veranda. She looked back at the saucer. Full." },
    { n: "Hanni had gone white under the red, which made her look gray. She'd stopped counting. She held the phone up to her mouth in both hands." },
    { s: 'hanni', f: 'neutral', t: "Chaewon. Listen. What can you hear now?" },
    { s: 'chaewon', f: 'neutral', t: "...The stairs. Somebody on the stairs. Going down. Slowly. One at a time. It's— it's careful. It's very careful.", sfx: 'creak' },
    { s: 'chaewon', f: 'neutral', t: "...It's stopped. At the bottom. I think it's at the bottom." },
    { n: "Under Hanni's closed fingers, the bell rang.", sfx: 'chime' },
    { n: "Once. A small, bright, ordinary sound, the sound it made when you jostled it, except that nobody had jostled it; Hanni's hand was holding it so hard her knuckles stood up. They both looked down at her hand. They both heard it. One clear note, coming out between her fingers, and then nothing." },
    { n: "*A bell tells you somebody's come in*, the old woman at the amulet stall had said, in April. Solar heard it in her head in the old woman's voice, word for word." },
    { n: "She looked up at the veranda." },
    { n: "The saucer was upside down.", sfx: 'glitch' },
    { n: "Set face down on the boards, neat, the way the cups were set on the trays upstairs, and around it, on the dark wood, a ring of pale flour, perfectly round, as if somebody had drawn it with one long finger. And no rice anywhere. Not a grain. Not on the boards, not on the moss below them. They'd been looking at it. They had both been looking straight at it, and it had been full, and then it hadn't." },
    { s: 'hanni', f: 'neutral', t: "...I didn't blink. Did you blink?" },
    { s: 'solar', f: 'neutral', t: "No." },
    { s: 'hanni', f: 'neutral', t: "Neither did I. I was looking at my hand. We were both looking at my hand." },
    { n: "She said it very flatly, like a line on a rota, and then she put her face down on her knees for a second, and took it up again, and looked at the watch, and said, *forty-four*, and went back to counting, because that was the thing you did." },
    { place: 'The Oka Boarding House · River Steps', time: 'Late Night', bg: 'iwatodai-riverside-night', music: 'eerie', soft: true },
    { dark: false },
    { n: "The red went out at four minutes past one, by Fuuka's watch. The river slid again, all at once, with a sound like a breath let go, and the weed swung over in the current, and the persimmon leaves moved, and a mosquito landed on Solar's wrist and bit her, and she let it." },
    { n: "Upstairs Chaewon said they were fine, all four, and that the stairs had been quiet since, and that Kazuha would like to say something." },
    { s: 'kazuha', f: 'neutral', t: "...It was {!accepted!}. Please tell Hanni-unnie thank you for watching. Nobody has watched before. I think it was polite of you." },
    { n: "Then the light came on downstairs." },
    { n: "The screen at the end of the veranda slid back, and Mrs. Oka stood in the doorway in her cotton nightgown with a cardigan over it and her gray hair in its plait over one shoulder. And her gloves on. She stood just inside the screen, not on the boards, never on the boards, with the lit kitchen behind her, and peered down the garden into the dark toward the steps, and found them, the way she always found everyone.", sfx: 'door-open' },
    { s: 'mrsoka', f: 'surprised', t: "Girls? Is that you? At this hour? Oh, you'll be eaten alive down there. Come up, come up, I'll put the kettle on." },
    { s: 'hanni', f: 'neutral', t: "We're fine, Mrs. Oka. Thank you. We were just going." },
    { s: 'mrsoka', f: 'happy', t: "Sitting up by the river on a summer night. I used to do that. You don't need to tell me why. I was young once too." },
    { n: "She didn't look at the saucer. She didn't need to; she'd have had to turn her head to see it from where she stood, and she didn't. She smiled down the garden at them, warm, and said, *ah, she's been, then*, as if remarking on the weather." },
    { s: 'solar', f: 'neutral', t: "Who has?" },
    { s: 'mrsoka', f: 'neutral', t: "Whoever Kazuha-chan leaves it out for, dear. It's a lovely custom. My mother did it. You leave a little out for whoever's following you home, and if they take it, they're satisfied, and {_they don't come in_}." },
    { s: 'mrsoka', f: 'happy', t: "Come up and look, if you like. It's not the hour anymore. You're quite safe." },
    { choose: [
      { t: "(Go up the three steps and look at the ring.)", flag: 'eqx-bt-b5-steps', then: [
        { n: "Hanni said *Solar* very low and caught at her wrist, and Solar went anyway, because it wasn't the red, and because she'd been invited, which was the rule, and because she had to see it." },
        { n: "Three steps. Worn in the middle into shallow dishes by a hundred years of feet. Across the moss, still warm under her bare ankles. To the edge of the veranda, where she crouched, and didn't touch anything, and looked." },
        { n: "The ring was flour. She could smell it, close up, sweet, faintly, at the back. It wasn't drawn with a finger. A finger would have left a line with edges, thicker where it started. This was even all the way round, the width of a pencil, perfect, like something had been pressed down into the boards and lifted away." },
        { n: "And around the outside of it, spaced evenly, four small marks in the wood. She almost didn't see them. Four tiny pits, each one no bigger than a grain of rice, pressed into the old soft boards as if something had come down over the saucer from above and taken hold of the boards around it, very lightly, with four hard points, the way you'd take hold of a bowl to turn it over." },
        { n: "She'd felt four small hard points before. Through cotton. On her fingers, round a cold glass of barley tea, in July." },
        { s: 'mrsoka', f: 'neutral', t: "Careful, child. You'll get flour on your knees, and then Hanni-chan will tell Mitsuru-san I've been feeding you." },
        { n: "She was standing right above her. In the doorway, a meter off, looking down, with the kitchen light behind her and her face in shadow. Solar hadn't heard her come along the inside of the veranda. Solar stood up very slowly and said thank you, good night, and went backward down the three steps without turning round, the way Ken said you were supposed to with a bear, and Hanni's hand closed on her wrist at the bottom and didn't let go until the dorm.", sfx: 'steps-concrete' }
      ] },
      { t: "(Stay on the path. Thank her. Go home.)", flag: 'eqx-bt-b5-path', then: [
        { n: "She stayed on the path. She said thank you, they were fine, good night, Mrs. Oka, and Hanni said it after her, and they stood up together, their legs full of pins, and walked away along the river path toward the bridge without looking back, at a steady pace, not fast, the way Mitsuru said." },
        { n: "Behind them the screen didn't slide shut for a long time. Solar could feel the light from the kitchen door on the backs of her legs the whole way to the bend, and then, at the bend, it went out." }
      ] }
    ] },
    { n: "Akihiko met them on the bridge path with his hands in his pockets, and looked at their faces, and didn't ask. He walked them up the hill on the river side of them, both, and at the dorm he stood in the hall while Hanni wrote the time in the rota's margin in pencil, *00:42 — 2 knocks, girls' door. 00:43 — bell. 00:43 — accepted*, and underlined *accepted*, twice, hard enough to tear the paper.", sfx: 'scratch' },
    { n: "His text came while the pencil was still in Hanni's hand, though he was standing three meters away from her in the hall. *64:37.*" }
  ] },

  /* ── 8/8 Sun · late · the night before the boat ── */
  { id: 'eqx-bt5-boat', date: '8/8', slot: 'late', consumes: true, title: 'the good side', place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'iwatodaidorm-laundryroom-night', music: 'night' },
    { n: "The dryer was the only thing awake in the dorm at eleven, and Haechan was sitting on it." },
    { n: "Not on the hot one. On the other one, the cold one, the one that took two hours to dry a sock, with his heels against its door and a laundry basket in his lap, folding T-shirts out of the hot one as it finished with them, one at a time, badly, the way he folded everything, into shapes that were sort of squares. Half the dorm's clothes were going round in the machines tonight. Everyone had remembered at dinner that they were getting on a boat at seven and that they owned nothing clean, and there'd been a run on the laundry room so savage that Hanni had made a sign-up sheet, and Haechan had signed up for eleven to midnight, which nobody else wanted, and was alone." },
    { n: "Solar came down for water and didn't go back up. She stood in the doorway with the glass in her hand and watched him fold a shirt into something like a triangle and look at it and put it in the basket anyway." },
    { s: 'haechan', f: 'neutral', t: "Don't. I have a system." },
    { s: 'solar', f: 'neutral', t: "I didn't say anything." },
    { s: 'haechan', f: 'neutral', t: "You said it with your whole face. Come in. Shut the door. The machines are loud and Junpei's room is right above, and he talks in his sleep, and tonight he's betting on the weather." },
    // CG: eqx-dryer-at-eleven — (97K, Dec 28) the laundry room
    { cg: 'eqx-dryer-at-eleven' },
    { n: "She shut the door and got up on the counter by the sink, where the detergent lived, and sat with her knees up. The room was small and warm and smelled of hot cotton and the cheap lavender softener Aigis had bought by the crate, and the dryer turned, *thump, thump*, a zip going round in it with everything else, and it was the most ordinary sound in the world, and he was listening to it like it was going to tell him something.", sfx: 'door-close' },
    { s: 'haechan', f: 'neutral', t: "Did you get my text?" },
    { s: 'solar', f: 'neutral', t: "About boats." },
    { s: 'haechan', f: 'neutral', t: "About standing on my left. Left side's the good side. I meant that. I'm saying it again in person so it's in the record." },
    { n: "He folded a sock. You couldn't fold a sock. He folded it in half anyway and put it in the basket on its own, a single sock, with great seriousness." },
    { s: 'haechan', f: 'neutral', t: "...I don't like boats. In either life. I want that noted. In one of them I threw up on a ferry to Jeju in front of a girl I was trying to impress. In the other one, boats were— boats came in at night. Boats meant somebody was coming. You'd hear the engine and everybody in the house would wake up at once." },
    { s: 'haechan', f: 'neutral', t: "So. Boats. Not my favorite form of transport." },
    { n: "He said it lightly. He said everything about that house lightly, when there was anybody else in the room. There wasn't anybody else in the room. She waited." },
    { n: "The dryer turned. The zip went round. He put the basket down on the machine beside him and sat with his hands on his knees and looked at the round glass door of the other dryer, at the clothes going over and over behind it, and when he spoke again it was in a different voice, lower, and in Korean, and not the Korean of the boy from Syracuse; the other one. The house one. The one with the vowels from the hill above the harbor." },
    { s: 'haechan', f: 'neutral', t: "Nineteen steps up from the gate. I used to count them. There was a koi pond and the big one was called General, I don't know who named him. And the kitchen at night, there was always one lamp left on. The one by the rice cooker. Whoever was last to bed left it. It was a rule nobody ever said out loud." },
    { s: 'haechan', f: 'neutral', t: "And Appa on the stairs. You know. You were there. You know all of it." },
    { s: 'solar', f: 'neutral', t: "I know." },
    { n: "She did. She'd lived in it. Nineteen steps and the pond and the lamp by the rice cooker and the stair that creaked, and a man sitting on it at night with his hands between his knees, and the boy down the hall who was always, always up. She could have walked it in the dark. Some nights in this dorm she did, in her sleep, and woke at the top of the dorm's stairs with her hand out for a banister that turned the wrong way." },
    { s: 'haechan', f: 'serious', t: "Mitsuru picked that city. Out of everywhere. I watched her face when she said it. She didn't know why. I don't think anybody here knows why they do anything anymore, I think the town just picks and we nod." },
    { s: 'haechan', f: 'neutral', t: "And now I'm going to get off a boat tomorrow afternoon in a city where I know which way the wind's going to come from, and I'm going to want to walk up that hill so badly I'll be sick with it. And I don't know what I want to find at the top." },
    { s: 'solar', f: 'neutral', t: "What are the options." },
    { n: "He laughed, through his nose. It wasn't really a laugh." },
    { s: 'haechan', f: 'neutral', t: "The house is there and it's empty. The house is there and somebody else lives in it, and a man I don't know comes to the gate and asks if he can help me. The house is there and *they're* in it, and they don't know me. Or the house is there and they're in it and they do know me, and they've been waiting, and they ask me to come in, and I go in." },
    { s: 'haechan', f: 'sad', t: "That's the one I'm scared of. Not the empty one. The one where {_I go in_}." },
    { n: "The dryer buzzed. Both of them jumped. It was only the cycle ending, the drum slowing and thumping once more and stopping, and in the sudden quiet she could hear the house over their heads, the creak of somebody turning over, Junpei's voice, very faint and very confident through the ceiling, saying *forty percent chance*.", sfx: 'beep' },
    { n: "Haechan didn't move to open it. He sat there with his hands on his knees in the quiet, and she understood that he'd told her the true thing and was now waiting to see what she'd do with it, and that whatever she said next he would carry onto the boat with him, and up the hill, and that he knew that, and had told her anyway." },
    { choose: [
      { t: "If you go up the hill, I'm coming. Twos. Whatever's at the top.", flag: 'eqx-bt-b5-hill', then: [
        { s: 'haechan', f: 'neutral', t: "...Yeah?" },
        { s: 'solar', f: 'neutral', t: "Yeah. And if they ask you in, I'm going to be standing right there on your left being extremely rude about it." },
        { n: "He looked at her. Then he looked down, and something in his shoulders came down with him, an inch, the way a held breath comes out of a body before the mouth knows it's let go." },
        { s: 'haechan', f: 'happy', t: "You'd be rude to Eomma?" },
        { s: 'solar', f: 'neutral', t: "To the version of her that asks you in? I'd be a nightmare." },
        { s: 'haechan', f: 'neutral', t: "...Okay. Okay. Rude girl on my left. I can work with that. That's a plan. That's better than my plan, my plan was throw up on the ferry." }
      ] },
      { t: "(Get down off the counter and empty the dryer with him.)", flag: 'eqx-bt-b5-folded', then: [
        { n: "She didn't say anything. She slid down off the counter and opened the dryer and the heat came out at her, and she started pulling it all out into the basket in hot armfuls, his and Junpei's and somebody's towels, and after a second he got down off the cold machine and helped.", sfx: 'handle' },
        { n: "They folded it all on top of the machines, side by side, not talking. She folded the towels the way Eomma had folded them in the house on the hill, in thirds and then over, the edges tucked so nothing showed, and halfway through the second one he noticed, and went very quiet, and did his next one that way too, slowly, getting it nearly right, and put it on top of hers. And when it was all done, the two neat piles, he put his hand flat on top of them for a second, warm from the dryer, as if checking they were real." },
        { s: 'haechan', f: 'neutral', t: "...Thanks. That's— that's the thing I needed, it turns out. Somebody to fold the stupid shirts with. Don't tell anyone that's what I needed." }
      ] }
    ] },
    dating('haechan', [
      { n: "He didn't go back up onto the machine. He came and stood in front of her instead, close, in the small hot room, and put his forehead down against hers, and stayed there, his hands on the edge of the counter on either side of her, not touching her, his eyes shut." },
      { s: 'haechan', f: 'neutral', t: "...If it's there. If the house is there. I want you to know I'm coming back down the hill. Whatever's in it. I'm coming back down with you." },
      { n: "She put her hand on the back of his neck. His skin was hot from the dryer and damp at the hairline. He leaned into it, all his weight, for one long breath, and then he kissed her, once, slow, a kiss like a promise somebody was writing down, and stepped back before the next cycle started." }
    ], [
      { n: "He didn't go back up onto the machine. He stood beside the counter instead, close, his shoulder an inch from her knee, and leaned on it, and looked at the floor." },
      { s: 'haechan', f: 'neutral', t: "...If it's there. If the house is there. I'm coming back down the hill. I just wanted somebody to hear me say it before I get there and find out if it's true." }
    ]),
    { n: "At twelve the {!red!} came, and the laundry room went the color of the inside of a hand held up to a lamp." },
    { dark: true },
    { cg: null },
    { n: "The dryer stopped mid-turn, the hot one, which he'd loaded again with the last of the sign-up sheet's towels, with a sound like somebody catching their breath, and the clothes inside it hung in the air behind the round glass door in the shapes they'd been falling in, held out, a sleeve reaching, a towel opened like a wing. Above them Junpei had stopped talking. Everyone above them had stopped. Somewhere through the floor and the walls and the whole of the hill, very far down toward the river, the humming started up, the way it did now, every night, and every night a little longer.", sfx: 'glitch' },
    { n: "Haechan looked at the dryer. At the shirts hanging in the air inside it, not falling." },
    { s: 'haechan', f: 'neutral', t: "...You think it stays here? When we go? You think we get four nights off?" },
    { n: "She didn't answer. She didn't have to. He'd known the answer before he asked; she could see it in the way he'd asked it, the way you ask a doctor something you've already read on the internet." },
    { s: 'haechan', f: 'neutral', t: "Yeah. Me neither." },
    { n: "They sat in the red together until it went, him on the floor with his back against the cold machine and her on the counter above him with her foot against his shoulder, and when it went the shirts dropped all at once inside the drum and the dryer started up again as if nothing had happened, and he laughed, once, in the dark, at the sound.", sfx: 'thud' },
    { n: "Akihiko's text came as the drum started. *64:46.* And then, a minute later, *Bring a jacket. It's cold on the water at seven.* Which was, Haechan said, reading it over her shoulder, the most Akihiko thing that had ever been typed." }
  ] },

  /* ── 8/17 Tue · early · the morning after the lanterns ── */
  { id: 'eqx-bt5-ash', date: '8/17', slot: 'early', consumes: true, title: 'up the smoke', place: 'Iwatodai · Riverside', time: 'Early Morning',
    cast: { solar: 'Solar', jungwon: 'Jungwon', mrsoka: 'Mrs. Oka', kazuha: 'Kazuha' },
    scene: [
    { bg: 'eqx-riverside-obon', music: 'mystery' },
    { n: "Jungwon texted at ten to five, which meant he'd been awake since four, which meant he hadn't slept." },
    { phone: [
      { from: 'jungwon', t: "Are you awake." },
      { from: 'jungwon', t: "I want to go down to the river and ask someone about last night. I want to see if anyone remembers." },
      { from: 'jungwon', t: "I can't go alone. That's the rule. I'm asking you to be the rule." }
    ], contact: 'jungwon' },
    { n: "He was at the bottom of the dorm's hill at five past, in a pressed shirt, with his diary under his arm. Of course he was in a pressed shirt. The sky over the bay had gone the pale, used color of a dishcloth, and the air was already warm, and the cicadas hadn't started yet, so for a few minutes the whole town had the kind of quiet you only get at the very start of a summer day, when even the heat seems to be waiting to be told it can begin." },
    { n: "He didn't say good morning. He fell into step beside her on the river side, and they walked down to the bank where half the town had stood with its matches the night before, and stopped.", sfx: 'steps-grass' },
    { n: "It was clean." },
    { n: "Not tidy. Clean. The long grassy slope down to the water, where a hundred families had crouched and lit candles and pushed their little paper boxes out onto the current, had been swept, or rained on, or simply forgotten, so that there wasn't a single spent match in the grass, not a wrapper, not a dropped lantern float, not a scorch mark anywhere. The river went by below it, low and brown and slow and going the right way, toward the sea, as if it had never once in its life gone the other." },
    { s: 'jungwon', f: 'neutral', t: "...There were candle stubs in the reeds. I saw them. Last night, when we were going up the bank. I stepped on one." },
    { n: "There was an old woman on the path with a little white dog, and a man in a tracksuit doing slow stretches against the railing, and further along a city worker in a hat raking the gravel. Jungwon went up to the old woman first, and bowed, and asked her, in his careful foreign-student Japanese, very politely, whether she'd been down at the river for the lanterns last night." },
    { n: "*Oh, yes*, she said, delighted. *Every year. Wasn't it lovely this year? So many. They all went out to sea so nicely. Not one of them caught in the reeds. My husband always says, if one catches in the reeds, somebody isn't ready to go. Not one, this year.*" },
    { n: "Jungwon thanked her. He bowed again. He went to the man doing stretches, who said much the same, more briefly, and to the city worker, who said the lanterns had been very nice and that there'd been nothing to clear up at all this morning, which never happened, which he'd been very pleased about." },
    { n: "Jungwon came back to her along the railing. He opened the diary on the top of it. He'd already written today's date. He uncapped his pen and wrote under it, in the straight, square, unhurried hand he used for council minutes in one life and, she knew, for something else entirely in the other, and she read it upside down.", sfx: 'scratch' },
    { n: "*8/16. Lanterns: came back.*" },
    { n: "*8/17. Three witnesses. None remember.*" },
    { s: 'jungwon', f: 'neutral', t: "In Seoul, if a hundred people saw something, a hundred people posted it by midnight. You'd have a thread. You'd have a thread about the thread." },
    { s: 'jungwon', f: 'neutral', t: "In the other place, if a hundred people saw something, a hundred people agreed in the morning that they hadn't. Nobody had to tell them to. They just knew which kind of thing it was." },
    { s: 'jungwon', f: 'serious', t: "This town does the second thing. But nobody's telling it to. They're not frightened. They're happy. They genuinely think it went out to sea." },
    { n: "He capped the pen. In the private register he only used with her, and with Jay, and lately with nobody, he said, *that's worse*, and she knew which life he was speaking from, because his hand went to his watch while he said it, to check it was still going." },
    { n: "It was. It always was, this summer, except in the red." },
    { place: 'The Oka Boarding House · River Steps', time: 'Early Morning', bg: 'eqx-oka-garden', music: 'eerie' },
    { n: "The smoke came from the bend." },
    { n: "She saw it first, a thin gray thread going straight up from behind the garden walls of the old houses on the river street, into air too still to bend it. Jungwon saw her see it. Neither of them said where it was coming from. They walked along the river path toward it, side by side, not fast, and came round the bend to the bottom of the three stone steps." },
    { n: "Mrs. Oka was in her garden. In a faded work kimono with an apron over it, and her gloves, of course, gardening ones this morning, heavy cotton, gray at the fingertips. There was an old oil drum by the well, under the persimmon, with holes punched round its sides and a lid propped against it, and smoke going up out of it, and beside it on the moss, in a neat stack, the lanterns." },
    { n: "The little square paper lanterns on their wooden floats. Dozens of them. A hundred. Stacked like boxes in a shop, every one dry, every one with its candle stub still in it and the name still on its paper. She was feeding them into the drum one at a time. Picking one up from the stack, turning it to the light, looking at it, the way you'd look at a letter before you put it on the fire. Then in it went, and a little gust of flame came up over the rim, and she reached for the next.", sfx: 'crack' },
    { s: 'mrsoka', f: 'happy', t: "Oh! Good morning! The two of you, up with the birds. Isn't it a lovely morning?" },
    { n: "She'd seen them before they'd stopped walking. She always did." },
    { s: 'mrsoka', f: 'happy', t: "Wasn't it a lovely Obon. Everybody came home. Every one of them. I don't think I've ever had so many in the house." },
    { n: "She picked up another lantern. Read it. Smiled at it. Put it in." },
    { s: 'jungwon', f: 'neutral', t: "Good morning, Mrs. Oka. Excuse me. Where do they go now?" },
    { n: "He asked it in his politest voice. His council voice. The voice for asking the principal for a budget line he knew he wouldn't get." },
    { s: 'mrsoka', f: 'neutral', t: "{_Up the smoke_}, dear. Where else would they go? That's the way home." },
    { s: 'mrsoka', f: 'neutral', t: "The river's a long way round. The smoke's much quicker. You'd want the quick way, wouldn't you, after such a long time away." },
    { n: "She bent to the stack again and this time held up a lantern and turned it toward them, so they could see. *Tanabe.* No first name. Very straight, very square, the characters of a careful foreign student." },
    { s: 'mrsoka', f: 'sad', t: "Such neat handwriting. He'd have liked that. He always kept the register so neatly. He was a tidy man." },
    { n: "Jungwon didn't move. His hand had closed on the diary so hard the cover bent." },
    { n: "She put it in the drum. The flame came up gold over the rim, and the smoke went up thicker for a moment, gray and straight, and somewhere in it, Solar would have sworn, for one second, there was a smell she knew from the tin with the cranes on the lid: sweet, at the back. Rice-flour sweet. The smell of a kitchen where something good was steaming." },
    { s: 'mrsoka', f: 'happy', t: "You'll both come up for breakfast. I've got rice on. Kazuha-chan's laid the table. Come up, come up, it's not proper to stand at the bottom of somebody's garden like delivery boys." },
    { s: 'jungwon', f: 'neutral', t: "Thank you, Mrs. Oka. We've eaten." },
    { n: "It was the first lie Solar had ever heard him tell to an adult without a reason he could have defended in a hearing. He said it with a perfectly straight face, and bowed, and Mrs. Oka laughed, delighted, as though he'd told her a joke she'd heard before and still liked." },
    { n: "Upstairs, a screen moved. Kazuha, in the window of the big room, in her T-shirt, with her hair down. She lifted one hand to them, very slightly, palm out, the way you'd wave to someone on the far side of a road you weren't allowed to cross. Below her, on the edge of the veranda, the saucer was face down in its ring of flour." },
    { n: "Jungwon lifted his hand back. Then he looked down." },
    { n: "On the bottom step, at Solar's feet, caught in the moss in the dip worn by a hundred years of feet, there was a scrap of paper. The wind must have brought it down out of the drum, except that there wasn't any wind. A corner of lantern paper, scorched brown at one edge. With half a character on it in a straight, square, careful hand." },
    { choose: [
      { t: "(Pick it up and give it to him.)", flag: 'eqx-bt-b5-scrap', then: [
        { n: "She bent and picked it up. It was warm. She held it out to him, and he looked at it in her fingers for a long moment before he took it, and when he did he didn't look at it again; he opened the diary at the back, where the inside of the cover had a little pocket, and put it in, and closed the diary, and held it against his chest with both arms.", sfx: 'book-close' },
        { s: 'mrsoka', f: 'neutral', t: "Oh, you don't want that, dear. That's only ash. I'll sweep." },
        { s: 'jungwon', f: 'neutral', t: "{!It's mine.!} I wrote it." },
        { n: "Mrs. Oka looked at him over the drum. Only for a second. Then she smiled, and said that of course it was, of course, and that he was a good boy to want to keep it, and went back to her stack." }
      ] },
      { t: "(Leave it. Don't touch anything of hers.)", flag: 'eqx-bt-b5-scrap-left', then: [
        { n: "She didn't touch it. She looked at it, and then at him, and he looked at it too, for a long time, and didn't bend down." },
        { s: 'jungwon', f: 'neutral', t: "...It was mine. I wrote it. {.I wanted it to go to the sea.}." },
        { n: "He turned away from the steps. Behind them, as they went back along the river path, Solar heard the soft scratch of a broom on stone, unhurried, sweeping the bottom step clean.", sfx: 'scratch' }
      ] }
    ] },
    { place: 'Iwatodai · River Street', time: 'Early Morning', bg: 'outside-daytime-neighborhood', music: 'tender', soft: true },
    { n: "They walked back up toward the dorm in the first of the cicadas, the sun up now over the bay and the heat coming with it, and at the post box at the corner he stopped and opened the diary again on the top of it and wrote, under the morning's other two lines, slowly." },
    { n: "*8/17. The lanterns are at the boarding house. She burned them by the well. She read every name. She read mine.*" },
    { n: "He looked at it for a while. Then he added a fourth line, smaller." },
    { n: "*11:00. After the four doors: walk past hers.*" },
    { s: 'jungwon', f: 'neutral', t: "I go round four doors every night at eleven. The guesthouse front, the back, the fire door, the new man's. I've done it since April." },
    { s: 'jungwon', f: 'serious', t: "I'm not adding a fifth. I'm not allowed to. It isn't mine to check. But I'm going to walk past it on the way back, every night, and look. I don't know what I'll do if it's open. I don't know what I'll do if it's shut. I just want to know which it is." },
    dating('jungwon', [
      { n: "He closed the diary. Then, on the corner, in the open, at half past five in the morning with the whole street empty, he reached out and took her hand, and held it, hard, the way you hold the rail on a train, and didn't let go until they'd reached the dorm's gate." },
      { s: 'jungwon', f: 'flustered', t: "...That wasn't in the diary. In case you were wondering." }
    ], [
      { n: "He closed the diary and put it under his arm and walked the rest of the way up the hill beside her on the river side, a step closer than he usually walked, and at the dorm's gate he bowed to her, formally, as if she'd done him a service at a ministry, and went back down the hill to the guesthouse alone, and then remembered, and stopped, and waited under the streetlight for Jay." }
    ]),
    { n: "Akihiko texted the hour at one that night. *65:13.* He didn't say anything else. Nobody in the dorm did, all that day, about the lanterns; and every time Solar walked past the kitchen window that afternoon, she could smell smoke on her own hair." }
  ] },

  /* ── 8/20 Fri · late · the long way over ── */
  { id: 'eqx-bt5-long-way', date: '8/20', slot: 'late', consumes: true, title: 'eleven minutes', place: 'Moonlight Bridge', time: 'Late Night',
    cast: { solar: 'Solar', akihiko: 'Akihiko', mitsuru: 'Mitsuru' },
    scene: [
    { bg: 'eqx-dorm-street-night', music: 'night' },
    { n: "Hanni had split his nights in half, in the end, whether he liked it or not, and given the other half to Solar." },
    { n: "That was how the rota said it, anyway, in Hanni's capitals on the corkboard by the door: *NIGHT WALK — AKIHIKO + SOLAR (½ HIS)*. What it meant was that from tonight, on Mondays, Wednesdays and Fridays, at a quarter to midnight, Solar met him at the dorm's gate in her running shoes, and they walked the town in the red together, his route, the same one he'd walked every night since April, and came home and wrote down what they'd seen in the margin under the rota, and on the other nights someone else walked it, and he lay awake and listened for the clock." }, // Dec 12 2026 (review) (the other nights and the nights in between were the same nights)
    { n: "He was at the gate when she came down. In his running clothes, with his taped hand in his pocket and the stopwatch on a cord round his neck, the way a boxing coach wears one. He didn't say anything. He nodded at her once, the nod you'd give someone you'd sparred with, and they went." },
    { place: 'Iwatodai · The Hill Road', time: 'The Red Hour', bg: 'darkhour-iwatodai-street', music: 'darkhour' },
    { dark: true },
    { n: "The red came at the bottom of the hill, just past the post box, at the corner where Akihiko said it always caught him if he left the gate at a quarter to. The streetlamps went the color of the inside of an eyelid and the hum came up out of the ground and through the soles of her shoes, and in every house along the street, behind every window, in every bed, the coffins rose.", sfx: 'glitch' },
    { n: "She'd stopped being frightened of the coffins in May. That was a thing nobody said out loud, either. They stood in the windows on their ends, black and upright and patient, one to a bed, the way they had in the green last year, and they were only people asleep, and you could walk past them." },
    { n: "Tonight she couldn't." },
    { n: "Akihiko had stopped a step ahead of her, in the middle of the road, and was looking at the house on the corner, the one with the vegetable patch, where a coffin stood in the upstairs window as it always did. It was turned. Not toward the island, the way they'd all turned in April. Not toward the river, the way Minji had filmed them turning in July. Not just past it, downstream, along the bank, the way they'd turned on the sixth." },
    { n: "Further. Its narrow end tipped a few degrees down and to the left, toward the mouth of the river, where the river opened into the bay, as if it were trying to look at something a long way off and slightly below it." },
    { s: 'akihiko', f: 'neutral', t: "...That's new." },
    { s: 'solar', f: 'neutral', t: "Since when?" },
    { s: 'akihiko', f: 'neutral', t: "Since Wednesday, I think. I wasn't sure Wednesday. I thought I was tired. I'm sure now." },
    { n: "They walked. Every window. Every coffin in every window along the river street, upstairs and down, the old houses and the flats and the little shop with the family who lived above it, all of them tipped the same way, the same angle, like the needles of a hundred compasses that had all found the same north. Toward the mouth of the river. Toward the bay.", sfx: 'steps-concrete' },
    // Dec 12 2026 (Kat): more gore
    { n: "In the little shop's upstairs window the coffin had tipped so far that one side of its base had lifted off the floor, and the gap under it was black and wet, and something had run down the inside of the glass from the sill in a long slow line and dried there, rust-brown, at exactly the angle it was leaning.", sfx: 'drip' },
    { n: "Toward the bridge." },
    { n: "Akihiko didn't say it. She didn't either. They followed the direction the coffins were looking, the way you'd follow a crowd's eyes in a stadium to see what everyone's watching, down the river street, along the bank, to the foot of Moonlight Bridge, where the road went up onto the span." },
    { place: 'Moonlight Bridge', time: 'The Red Hour', bg: 'darkhour-moonlight-bridge', music: 'darkhour' },
    { n: "There was nobody on it." },
    { n: "She'd thought there would be. She'd braced for it the whole way down: the long blue coat, the black case, the bow going the long way round. But the bridge in the red was empty from end to end, a long gray span lit the color of a coal over a bay that had stopped moving, the lamps down both sides of it burning red, the cars on it stopped in their lanes with their drivers' coffins upright behind the wheels, and at the very middle of it, where the span peaked, nothing at all." },
    { n: "And every coffin in every car on the bridge, every one behind every wheel, was turned toward that nothing." },
    { s: 'akihiko', f: 'serious', t: "...They're {!waiting for her!}." },
    { s: 'akihiko', f: 'neutral', t: "That's what it looks like. Like the crowd before the bell. Everybody turned to the ring. Nobody in it yet." },
    { n: "He took the stopwatch off his neck and looked at it, and at the bridge, and she watched him make a decision, which on Akihiko happened in the jaw." },
    { s: 'akihiko', f: 'neutral', t: "I run this every morning. Iwatodai end to the island end, and I walk it back to cool down, and I time the walk too, because I time everything. Eight minutes walking. Eight-oh-four last Tuesday. I've never been over nine in my life." }, // Dec 13 2026 (Kat's answers) (the daytime figure is a walking time, so 11:02 compares)
    { s: 'akihiko', f: 'neutral', t: "I've never walked it in the red. I want to know what it is in the red." },
    { s: 'solar', f: 'neutral', t: "We don't go on the bridge in the red. That's Mitsuru's rule." },
    { s: 'akihiko', f: 'serious', t: "I know. Call her." },
    { n: "She called her. Mitsuru picked up on the first ring, the way she always did on a walk night, already awake, already dressed, Solar could hear it in her voice.", sfx: 'beep' },
    { s: 'mitsuru', f: 'neutral', t: "Where are you?" },
    { s: 'solar', f: 'neutral', t: "The foot of the bridge. Iwatodai end. The coffins are all pointing at the middle of it. All of them. The whole town. Akihiko wants to walk it." },
    { n: "There was a silence on the line. Long enough that Solar looked at the phone to see if it had cut out. It hadn't. It was only Mitsuru thinking, which sounded, on the phone, exactly like nothing." },
    { s: 'mitsuru', f: 'neutral', t: "...Stay on the line the whole way. Walk, don't run. Hold onto each other. If you hear the music, you turn round, wherever you are, and walk back the way you came, and you don't look behind you. Do you understand?" },
    { s: 'mitsuru', f: 'serious', t: "And Akihiko. If she says turn round, you turn round. I'm not asking." },
    { s: 'akihiko', f: 'neutral', t: "...Understood." },
    { n: "He held out his taped hand. Open. Palm up. The way he'd learned to hold it out this year, to anybody, as if closing it on something were a thing he had to be given permission for." }, // Dec 13 2026 (Kat's answers) (no hedge over a festival branch she may not have played)
    dating('akihiko', [
      { n: "She put her hand in it. He closed his on it this time, slowly, carefully, as if he'd been practicing the not-closing for so long that the closing had to be learned again, and his thumb found the back of her knuckles and stayed there. He didn't look at her. He clicked the stopwatch with his other hand, and they walked out onto the bridge together like two people walking into a church.", sfx: 'click' } // Dec 13 2026 (Kat's answers) (American spelling)
    ], [
      { n: "She put her hand in it. He didn't close his on it. He let it lie in his open palm and walked, and she walked beside him, and he clicked the stopwatch with his other hand, and they went out onto the bridge in the red like two people walking into a church.", sfx: 'click' }
    ]),
    { n: "It was the longest walk of her life. She knew that while she was doing it." },
    { n: "Not because anything happened. Nothing happened. That was the worst of it. The bridge went up under their feet in the red, the deck sloping gently toward the middle, the lamps going past one by one at their shoulders, the stopped cars in the lanes beside them with their coffins turned toward the peak, and it went on going up, and on, and the middle didn't seem to come any nearer. She knew this bridge. She'd crossed it a hundred times, by train and by car and on foot in two different years. She knew the joint in the walkway that clicked under your foot two-thirds of the way to the middle, and she waited for it, and it didn't come, and didn't come, and then it came, and she realized she'd stopped breathing.", sfx: 'click' },
    { s: 'mitsuru', f: 'neutral', t: "Talk to me." },
    { s: 'solar', f: 'neutral', t: "We're nearly at the middle. I think. Nothing's here. It's very quiet." },
    { s: 'akihiko', f: 'neutral', t: "Four minutes forty. We should be over the top by now. We're not." },
    { n: "The middle, when they reached it, was just the middle. A wide flat place at the top of the span where the deck stopped sloping up and began to slope down. The rail. The lamps. The bay below, red and still, lying flat as a plate from the bridge to the island. Nothing standing there. No case. No coat." },
    { n: "But the rail at the middle was warm." },
    { n: "Solar put her free hand on it without thinking, and took it off again, fast. Not hot. Warm, in the red, where everything else was cold to touch; the way a chair is warm when someone's just got up from it. She looked at Akihiko. He put his own hand on it, the taped one, flat, and held it there, and his face didn't do anything.", sfx: 'metal' },
    { s: 'akihiko', f: 'neutral', t: "...Somebody stands here. Every night. {_Somebody's going to stand here tonight_}." },
    { n: "Every coffin on the bridge was looking at the warm place under his hand." },
    { n: "They didn't stop. Mitsuru hadn't said they could. They walked on down the far side toward the island in the red, his hand open under hers, and the island end of the bridge came up out of the dark toward them, the toll booths and the red-lit station, and he clicked the stopwatch as they stepped off the span onto the island road, and looked at it, and held it out to her so she could see.", sfx: 'click' }, // Dec 13 2026 (Kat's answers) (lamps burn red in the hour)
    { n: "*11:02.*" },
    { s: 'akihiko', f: 'neutral', t: "Walking. Same as the walk back. Fine. Call it nine, if we were slow. Call it ten, if we were scared, which we were." }, // Dec 13 2026 (Kat's answers) (walking against walking)
    { s: 'akihiko', f: 'serious', t: "It's eleven. It's three minutes longer in the red than it is by day. {!Three minutes of bridge!} that isn't there in the morning." },
    { s: 'mitsuru', f: 'neutral', t: "...Say that again." },
    { s: 'akihiko', f: 'neutral', t: "It's longer, Mitsuru. In the hour. The bridge is longer. Somebody's making it longer, and every coffin in this town is waiting for her to come and do it." },
    { n: "Mitsuru didn't say anything for a while. Then she told them to take the monorail station's stairs to the island-side platform and wait there till the lights came back, and that she'd come in the car the moment the hour was over, and that they were not to walk back over that bridge tonight under any circumstances, and that she'd like the time written down. She said *the time* as if it were a name." }, // Dec 13 2026 (Kat's answers) (no ordinary light in the hour)
    { place: 'Port Island Station · Platform', time: 'Late Night', bg: 'station-platform-night', music: 'tender', soft: true },
    { dark: false },
    { n: "They waited on the empty platform until the red went out. It went out at five past one by her phone, which had stopped and then jumped, and the station lights flickered back to white, and somewhere below them a security guard who'd been a coffin a second before said *huh* to nobody and scratched his head.", sfx: 'switch' },
    { n: "Akihiko sat on the bench with the stopwatch in his lap and his taped hand open on his knee. He'd written the time on the tape. She saw it. In biro, small, along the side of his hand where the old word was, the one nobody had ever been allowed to read: *11:02*." },
    { choose: [
      { t: "We'll time it again in the morning. By day. So we know the difference is real.", flag: 'eqx-bt-b5-timed', then: [
        { s: 'akihiko', f: 'neutral', t: "...Eight-oh-four. I know what it'll say." },
        { s: 'solar', f: 'neutral', t: "Then it'll say it, and you'll have two numbers instead of one, and you'll hate it, and you'll know." },
        { n: "He laughed. Quietly, through his nose, at the floor of the platform, which on him was a lot. He walked it at five, by day, on his own, because she'd made him promise to, and the number was on her phone from the island end before she was awake. *8:06.* At breakfast she saw it on the tape, written small under the other one, and he caught her looking, and didn't say anything at all." } // Dec 13 2026 (Kat's answers) (a walking time by day too)
      ] },
      { t: "(Sit down next to him. Lean on his shoulder until the car comes.)", flag: 'eqx-bt-b5-leaned', then: [
        { n: "She sat down next to him on the bench and leaned her head on his shoulder, and felt him go still, the whole of him, and then, slowly, not still. He didn't put his arm round her. He sat there and let her lean, very straight, like a post somebody had tied a boat to, until the headlights of Mitsuru's car came up the island road and swung across the platform's glass." },
        { s: 'akihiko', f: 'neutral', t: "...Thanks. I don't know what for. Thanks." }
      ] }
    ] },
    { n: "His text came while they were still on the bench, to her phone, from his, though he was sitting right beside her and she hadn't seen him type it. *65:31.* And under it, as if he'd typed it into the wrong box: *+3 min.*" }
  ] },

  /* ── 8/21 Sat · Daytime · the long table, laid ── */
  { id: 'eqx-bt5-forty', date: '8/21', slot: 'after', consumes: true, title: 'for later', place: 'The Oka Boarding House · The Long Table', time: 'Daytime',
    cast: { solar: 'Solar', haechan: 'Haechan', mrsoka: 'Mrs. Oka', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', yunjin: 'Yunjin', danielle: 'Danielle' },
    scene: [
    { bg: 'eqx-oka-gate', music: 'tension' },
    { n: "Somebody had to go and look at them every day. That was Hanni's rule, and on Saturdays it was Solar's box on the rota, and Haechan's, because Haechan had written his own name next to hers in pen in a box that had already been filled in pencil, and Hanni had looked at it and let it stand." },
    { n: "They went down the river street at two, in the worst of the heat, with a bag of peaches from the shop on the Strip, which was Haechan's idea, *you bring something, it's a house, you don't go to a house with your hands empty*, and a box of the expensive ice cream, which was also his idea, *and you bring something cold, because it's August and they're girls and that room upstairs is an oven*." },
    { n: "The gate was open. Mrs. Oka wasn't at it." },
    { n: "Solar stopped on the pavement. She'd never once come down this street in four months and not found Mrs. Oka at that gate. She'd stopped thinking about it as strange; it had become one of the facts of the town, like the monorail and the bay. The gate, and the landlady at it, and a tray." },
    { n: "Haechan stood beside her with the ice cream sweating through its paper bag in his hand, and looked at the empty gateway, and didn't say anything for a moment." },
    { s: 'haechan', f: 'neutral', t: "...Huh. She's busy." },
    { n: "From inside the house came a sound she'd heard before and couldn't place at first. Small. Regular. Ceramic on wood. *Tock.* A pause. *Tock.* A pause. Like someone setting down pieces on a board, one at a time, very evenly, without hurrying, a long way off and getting further.", sfx: 'set-down' },
    { place: 'The Oka Boarding House · The Long Table', time: 'Daytime', bg: 'eqx-oka-long-table-laid', music: 'eerie' },
    // BG: eqx-oka-long-table-laid (in, art batch 205, Nov 29) — the long low dining room of the old house on a hot summer afternoon, screens open to a bright garden, the very long table laid all the way down for forty with bowls, plates and cups turned upside down at every place, the head of the table left completely bare.
    { n: "The long table was being laid." },
    { n: "All the way down. The whole length of the front room and through the opened partition into the room beyond it, the long low table Mrs. Oka had put together out of three tables in June so that the whole town could sit at it, and on it, at every place, from the far end by the kitchen to within a few feet of the head, a setting. A rice bowl. A soup bowl. A small plate. Chopsticks on a rest. A cup. And every cup was upside down." },
    { n: "Mrs. Oka was halfway along it, on the garden side, with a tray. She moved down the table at a steady pace, bending at each cushion, setting down a bowl, a bowl, a plate, a rest, chopsticks, a cup, and the cup went down rim first, *tock*, and she straightened and took one step and bent again. She didn't look at the table while she did it. She was looking out at the garden through the open screens, at the persimmon, humming, and every piece went down exactly where the piece before it had gone at the place before, to the centimeter, as if the table had been marked out for her in a pattern only she could see.", sfx: 'clink' },
    { n: "The four girls were at the far end by the kitchen door, in a cluster, holding things. Eunchae had a stack of plates against her chest. Sakura had a fistful of chopstick rests. Chaewon had a cloth and was wiping cups that didn't need wiping, one after another, very fast, and Kazuha was just standing, with her hands folded in front of her, the way she stood in the shrine on her Saturday mornings." },
    { n: "Yunjin wasn't in the room at all. Solar could see her through the screens. She was in the garden, by the well, with her back to the house." },
    { s: 'mrsoka', f: 'happy', t: "Oh, there you are. My Saturday children. And peaches! Oh, and ice cream. You spoil us. Put it in the freezer, dear, the top one, before it goes." },
    { n: "She didn't stop laying. *Tock.* Step. *Tock.*" },
    { s: 'mrsoka', f: 'neutral', t: "No supper tonight, I'm afraid. Tell everyone. Not tonight, not tomorrow. Tell the old men from the pier and Mrs. Arai and all of them, I'm so sorry, I hate to turn anybody away, but not this week." },
    { s: 'mrsoka', f: 'happy', t: "I'm expecting {!family!}." },
    { n: "The word went down the long table in the hot room like something dropped." },
    { s: 'solar', f: 'neutral', t: "Whose family?" },
    { s: 'mrsoka', f: 'neutral', t: "Family, dear. Mine. Everyone's. You'll see." },
    { n: "She said it fondly, the way you'd tell a child not to peek at its presents, and bent to the next place, and set a cup on it rim down, and Solar watched Eunchae flinch at the sound.", sfx: 'set-down' },
    { place: 'The Oka Boarding House · Kitchen', time: 'Daytime', bg: 'eqx-oka-kitchen', music: 'eerie', soft: true },
    { n: "In the kitchen, with the ice cream in the freezer and the door half shut, the girls talked all at once and very low, in three languages and the private one they'd made out of the three since June." },
    { s: 'chaewon', f: 'neutral', t: "She started at nine. This morning. Nine. She's been doing it for five hours. She won't let us help. She lets us hold things. She says *hold these for me, dear*, and then she never asks for them back." },
    { s: 'eunchae', f: 'flustered', t: "I've been holding these plates since ten! My arms are dead! I'm scared to put them down! What if putting them down is, like, a thing?" },
    { s: 'sakura', f: 'neutral', t: "It isn't a thing. Put them down." },
    { s: 'eunchae', f: 'neutral', t: "You put yours down." },
    { n: "Sakura looked at the chopstick rests in her fist. She didn't put them down." },
    { s: 'kazuha', f: 'neutral', t: "...Forty. I counted. Forty places. And the head is empty. She has laid all the way to the head, and then she stops, and she leaves the head with nothing." },
    { s: 'kazuha', f: 'neutral', t: "I asked her. I said, Oka-san, you have forgotten the head of the table. She said, *oh no, dear, that end's for later. You don't set the head till you know who's sitting there.*" },
    { s: 'chaewon', f: 'serious', t: "And the cups. Why are the cups upside down. You don't turn the cups over until somebody's going to drink. My grandmother would've smacked my hand." },
    { s: 'kazuha', f: 'sad', t: "...My saucer is upside down. Every morning. Since the twenty-seventh." },
    { n: "Nobody said anything after that. Haechan, who'd been leaning on the counter by the sink with his arms folded listening, unfolded them, and took a peach out of the bag and bit it, loudly, on purpose, the way you'd make a noise in a dark room to prove the room's still there, and held the bag out to the girls, and one by one they took one." },
    { place: 'The Oka Boarding House · The Long Table', time: 'Daytime', bg: 'eqx-oka-dining-room', music: 'eerie', soft: true },
    { n: "When Solar came back out, Mrs. Oka had reached the last place before the head. She straightened up with the empty tray against her hip and looked down the whole length of the table, all forty places, every cup turned over, and her face did something that on anybody else Solar would have called love." },
    { s: 'mrsoka', f: 'happy', t: "There. Isn't that a sight. Isn't it the loveliest thing. A long table, all laid, and the house so quiet, waiting." },
    { s: 'mrsoka', f: 'neutral', t: "Solar-chan. Come and help me with the last row. My eyes aren't what they were. I want it all to be just right for them." },
    { n: "Behind Solar, in the kitchen doorway, Haechan had stopped chewing. Through the open screens, by the well, Yunjin had turned round." },
    { choose: [
      { t: "(Help her lay the last row.)", flag: 'eqx-bt-b5-laid', then: [
        { n: "She helped. She didn't know how not to; it was a woman with bad eyes asking her to put out bowls, and every part of her that had been raised by anyone in any house knew what you did when you were asked that. She took the stack of bowls Eunchae had been holding since ten, and Eunchae let go of them with a little gasp, and she went down the last row on the other side of the table from Mrs. Oka, setting them down, a bowl, a bowl, a plate.", sfx: 'plate' },
        { n: "It was easy. That was the thing. Her hands knew it. They knew where a bowl went and which side the soup went on, and she found she was setting each piece down exactly where Mrs. Oka had set the one opposite, without looking, to the centimeter, and she found she was humming, and stopped." },
        { n: "At the last place, she laid the chopsticks down crossways on their rest, tips to the left, the way she'd been taught in one kitchen and then another. Mrs. Oka reached across the table, and with one gloved finger, very gently, turned them." },
        { s: 'mrsoka', f: 'neutral', t: "The other way, dear. Points toward the head. All of them." },
        { s: 'solar', f: 'neutral', t: "Why?" },
        { s: 'mrsoka', f: 'happy', t: "So they know {!which way to look!}, of course." },
        { n: "Solar looked down the table. Forty pairs of chopsticks. Every one of them pointing the same way, at the same bare end of the table by the window, where nothing was laid yet. Like the needles on a compass. Like the coffins in the windows." },
        { n: "Her hands had stopped. She hadn't told them to. She stood with an upside-down cup in her fingers and couldn't remember what she'd been about to do with it, and Mrs. Oka took it out of her hand, kindly, and set it down for her, *tock*, and said *thank you, dear, that's lovely, that's all of it*.", sfx: 'set-down' }
      ] },
      { t: "(Say you need some air. Go out to Yunjin by the well.)", flag: 'eqx-bt-b5-well', then: [
        { n: "She said she was sorry, it was so hot, she needed some air, and Mrs. Oka said *of course, child, of course, go out and sit in the shade*, as if she'd expected it, and went on laying." },
        { place: 'The Oka Boarding House · Garden', time: 'Daytime', bg: 'eqx-oka-garden', music: 'eerie', soft: true },
        { n: "The garden was brighter than the house and no cooler. The persimmon's leaves hung straight down in the heat and its fruit, the hundred small green fists, had started, here and there, to go yellow at the shoulder. The well sat under it in its own shade, a ring of old stone with the heavy stone lid on top, flat and gray and pitted, a slab you couldn't have shifted with a crowbar." },
        { n: "Yunjin had her palm flat on it." },
        { s: 'yunjin', f: 'neutral', t: "...Feel it." },
        { n: "Solar put her hand beside Yunjin's on the stone. In the deep shade of the tree, in the afternoon, on a slab of rock that the sun hadn't touched since morning, if ever." },
        { n: "It was warm. Not sun-warm. Not the dry heat of stone in summer. Warm the way skin is, the way an animal is under your palm when it's asleep and breathing, a low steady warmth coming up from underneath, out of the dark under the lid, and Yunjin's hand beside hers had gone rigid." }, // Dec 13 2026 (Kat's answers) (vary the warm-chair image: the rail on the bridge keeps it)
        { n: "They both took their hands off at once, and neither of them wiped them, and both of them wanted to." },
        { s: 'yunjin', f: 'neutral', t: "It's always warm. I've been coming out to check. Mornings. Nights, before the hour. In the rain, in July. It's {_never once_} been cold." },
        { s: 'yunjin', f: 'serious', t: "Don't tell the girls. I mean it, Sol. They sleep in that house." }
      ] }
    ] },
    { place: 'The Oka Boarding House · Gate', time: 'Daytime', bg: 'eqx-oka-gate', music: 'tension', soft: true },
    { n: "Mrs. Oka saw them to the gate. Just inside it, on her own path, at the edge of her own ground, with her gloves folded in front of her apron. Behind her in the house the long table lay in the hot shade, all laid, all forty places, every cup turned over, waiting." },
    { s: 'mrsoka', f: 'happy', t: "Thank you for the peaches. Thank you for coming. You always come, don't you, every day, somebody. You're such good children to my girls." },
    { s: 'mrsoka', f: 'neutral', t: "I'll air the rooms on Monday. All eight. And make up the beds. I can feel it in the house. Everybody's coming home this week. A house knows." },
    { n: "Haechan bowed and said goodbye in his best Japanese, and she patted his arm, and the gate swung shut behind them with its small wooden knock.", sfx: 'latch' },
    { n: "They didn't speak till the post box. Koromaru wasn't there, but Solar stopped at it anyway, and so did he." },
    { s: 'haechan', f: 'neutral', t: "...Forty, plus the head. And she said family. And I keep counting the people in this town who have family that isn't here, Sol, and it's everybody. Every single one of us came without our family." },
    { s: 'haechan', f: 'serious', t: "So whose is she expecting. That's what I want to know. Whose family's coming to a table where nobody's got any." },
    { n: "She didn't answer. He didn't need her to. He'd said it to the street, not to her, and he put his hand on the hot red metal of the post box, flat, the way Akihiko had put his on the rail, and took it away again.", sfx: 'metal' },
    { n: "Across the river street, on the far pavement, under the lamp that wasn't lit yet, Danielle was leaning on the wall with her phone. She lifted two fingers at them. Solar crossed to her. Danielle turned the screen round without being asked: a new note, today's date, one line." },
    { n: "*8/21. No supper. First time since June. Nobody went in.*" },
    { s: 'danielle', f: 'neutral', t: "That's the scariest thing I've written all summer. And it's the only good news." },
    { n: "Akihiko texted the hour at one. *65:38.* And then, *bridge: 11:04.*" }
  ] },

  /* ── 8/28 Sat · early · the dog at her door ── */
  // Dec 29 2026 (Kat): bring nana. Nana is in Iwatodai from this morning (texts.js eq-0828-kims is that evening). He lives at the
  // dorm: across Solar's door at night, Koromaru across the front one. Scenes that can play on either side of today gate on
  // { ifAfter: '8/28' }, not on this event, so older saves get him too. Sets no flag. He is never hurt or in danger (Kat).
  { id: 'eqx-nana-door', date: '8/28', slot: 'early', consumes: true, title: 'the side that isn’t yours', place: 'Iwatodai Dorm · Second Floor', time: 'Early Morning',
    cast: { solar: 'Solar', koromaru: 'Koromaru', nana: 'Nana', ken: 'Ken', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { bg: 'eqx-iwatodaidorm-hallway', music: 'tender' },
    { n: "Saturday. She opened her door and nearly went over him.", sfx: 'door-open' },
    { n: "He was lying across the threshold, the whole length of it, on the hall side, with his back against the frame and his chin on his paws. Big. White. Soft as a rolled quilt. One ear was inside out, the way it went when he'd slept on it. He opened one eye and looked up at her from the floor with total calm, as if she were the one with some explaining to do, and his tail went once against the boards." },
    { n: "Koromaru was sitting beside him. Very upright, front paws together, like something posted at a gate. He looked as if he'd been sitting there for hours. He looked at Solar, and at the dog on the floor, and at Solar again." },
    // CG: eqx-nana-door — the dorm's upstairs hall in early light, seen from Solar's doorway looking down: a big white Samoyed asleep across her threshold with one eye open and one ear inside out, and Koromaru sitting very upright beside him, front paws together, looking up at the viewer. Solar is not in the picture.
    { cg: 'eqx-nana-door' },
    { s: 'solar', f: 'surprised', t: "...Nana?" },
    { s: 'nana', f: 'happy', t: "{^Boof.^}" },
    { n: "She didn't decide to sit down. Her knees did it. She was on the hall floor in her sleep shirt with both arms round his neck and her face in his ruff, and he smelled of the mat by the front door in Seoul, and her mother's fabric softener, and faintly of the squeegee he hated. He bore it with enormous dignity for about four seconds. Then he leaned, all twenty-seven kilos of him, until she went over sideways into the wall with a dog on top of her.", sfx: 'thud' },
    { cg: null },
    { n: "Nobody had let him in. She asked, after. She asked everyone. The front door had been locked at eleven, and Koromaru had slept across it, as he had every night since April. Nobody had seen him come. Nobody had seen her parents come, either." },
    { n: "He wasn't thin. He wasn't dirty. There was a blade of grass stuck to his chin that hadn't had time to dry. He looked like a dog who'd been alone in a house for about ten minutes, and had got up, sensibly, and gone to lie where he always lay when she was late." },
    { s: 'ken', f: 'surprised', t: "Solar-san. There are two." },
    { n: "Ken was at the top of the stairs in his pajamas with his toothbrush in his hand. Koromaru looked round at him, and shifted over a little on the boards, to make it clear which of them had found the other." },
    { s: 'ken', f: 'neutral', t: "Koromaru came and got me in the night. I thought he wanted to go out. He wanted to show me. He didn't bark once. ...Is he ours?" },
    { s: 'solar', f: 'happy', t: "He's mine. From home. Ken, this is Nana. He sleeps by my door." },
    { s: 'ken', f: 'neutral', t: "I can see that." },
    { choose: [
      { t: "(Call your parents. Don't explain. Hold the phone to him.)", then: [
        { n: "She rang the number her father had been given on Thursday and held the phone down by the dog's face. Nana breathed into it. Then he yawned, the long one, with the squeak at the end." },
        { n: "There was a silence on the line. Then her father's voice, very small and very high, said the dog's name, and something fell over, and her mother's voice in the distance said *what, what is it, what's he done*, and after that there was only running.", sfx: 'fall' },
        { n: "They came up the hill in eleven minutes, her father in the gray fleece and one slipper, her mother behind him with her handbag on her shoulder and the car keys in her fist, and Kubo thirty yards behind them both, holding his earpiece in." }
      ] },
      { t: "(Walk him down the hill to them.)", then: [
        { n: "She put her shoes on over bare feet and took him down the hill on Yukari's dressing-gown cord, with Koromaru a step ahead. At the corner by the shrine's old steps Koromaru stopped, the way he always stopped. Nana looked at him. Then he sat down in the road." },
        { n: "She pulled. She pleaded. He lay down. So she stood at the corner in her sleep shirt and shouted, and a hundred yards along the river street a man in a gray fleece dropped a watering can.", sfx: 'metal' },
        { n: "They came up the street at a run, her father in one slipper, her mother behind him with her handbag on her shoulder and the car keys in her fist, and Kubo behind them both, holding his earpiece in." }
      ] }
    ] },
    { n: "Her father got there first. He went down on both knees and said the dog's name eleven times, and the dog washed his whole face for him, glasses and all. Her mother stood over the two of them with her arms folded and her mouth pressed thin." },
    { s: 'kim-mom', f: 'serious', t: "Three days. That house has been empty three days. Look at him. He hasn't missed a meal. He hasn't missed a nap." },
    { s: 'kim-dad', f: 'happy', t: "He came to find us, yeobo. All this way." },
    { s: 'kim-mom', f: 'neutral', t: "He came to find her. Look where he was lying. He walked straight past a house with both of us in it." },
    { n: "She said it flatly. Then she crouched, in her good jacket, and took the dog's whole face in both her hands and put her forehead against his, hard, for a long moment, and said something to him too low for anyone to hear. She stood up again and brushed the white hair off her knees as if nothing had happened." },
    { s: 'kim-mom', f: 'neutral', t: "He's not sleeping on your bed. I don't care what country this is." },
    { s: 'nana', f: 'happy', t: "Boof." },
    { n: "That night Koromaru lay down across the front door at eleven, as he always did. Nana watched him do it from the foot of the stairs. Then he went up, one stair at a time, at the pace of a dog who had never been hurried in his life, and turned round twice outside her room, and lay down along her door with a sigh she felt through the wood.", sfx: 'soft' },
    { n: "Two doors. Two dogs. She lay awake for a while listening to him breathe on the other side of it. For the first night since April, she didn't get up to check the lock." }
  ] },

  /* ── 9/2 Thu · evening · the rules ── */
  { id: 'eqx-bt5-rules', date: '9/2', slot: 'evening', consumes: true, title: 'whoever you would open it for', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', akihiko: 'Akihiko', haechan: 'Haechan', junpei: 'Junpei', aigis: 'Aigis',
      'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-summer', music: 'tension' },
    { n: "It was Jaesang who asked, in the end, and he asked the way he asked for everything, which was by making it sound like the next item on an agenda that had always had it on." },
    { n: "On the walk back from the school the day before, across the courtyard, past the well, with the surname box still sitting in its locked drawer behind them full of three names that wouldn't go in, he'd fallen into step beside Mitsuru and said, pleasantly, in English, *Miss Kirijo, I think we're owed a briefing.* And Mitsuru had looked at him, a man in a loosened tie who'd sat at a long table in the red a week ago and been told since, by everyone he'd asked, a great deal about doors and twos and nothing at all about what the red was, and said, after a moment, *yes. You are.*" },
    { n: "So at eight on Thursday evening, the six of them came up the hill." },
    { n: "Ishida walked them. He stopped at the dorm gate, and stood there under the light with his hands behind his back, and didn't come in, and Mitsuru didn't ask him to. Kubo had come too and was standing beside him, pushing his earpiece back in. The parents came up the path in a line in their good clothes, as if to a parents' evening, Mrs. Kim at the front with her handbag, and stood in the lounge doorway, and looked." },
    { n: "The lounge had been tidied. Somebody, Yukari probably, had taken the game controllers and the empty cans and Junpei's socks off the couch and hidden them, and put out the good cups, and the room looked so much like a room in which nothing had ever happened that it was almost worse. Koromaru lay across the bottom stair. Ken had been sent up to bed and was sitting at the top of the stairs in his pajamas where he thought nobody could see him." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And the whiteboard had been turned round to face the wall." },
    { n: "Mitsuru stood beside it. She didn't sit. She waited until the six of them had found places, the mothers on the couch, Mr. Kim on the arm of it, Taejoon in the hard chair by the window where he could see the door, Jaesang standing, because Jaesang always stood until the other side sat, and then she put one hand on the frame of the whiteboard, and turned it round.", sfx: 'set-down' },
    { n: "{!*HUNTING.*!}" },
    { n: "In red marker. The two long columns of names, the household, everybody, every person in this town who'd come through. The boxed names under the word, small, each in its own neat square. The column headed *HOUR*, with Akihiko's numbers going down it day by day in black, sixty-four, sixty-five, sixty-six, and one in red, near the bottom, *78:12*, circled, with a date beside it that they all knew." },
    { n: "Nobody said anything. Mr. Kim, on the arm of the couch, read the board the way he'd read a menu in a restaurant where he couldn't read the language, with enormous interest and total incomprehension. Jaesang read it the way he'd read a contract. Taejoon didn't read it at all. He looked at the boxed names, only those, for a long time, and then at Mitsuru." },
    { s: 'mitsuru', f: 'neutral', t: "I'll be brief. I'll be honest. I'll tell you what I know, and I'll tell you what I don't, and the second list is longer." },
    { s: 'mitsuru', f: 'neutral', t: "Every night at midnight, for something over an hour, the town stops. Everyone in it who didn't come through, sleeps; you'll have seen them, they look like coffins. Everyone who did come through stays awake. That's all of you now. That's everyone in this room." },
    { s: 'mitsuru', f: 'neutral', t: "We call it the red hour. Last year it was green. It was shorter. It ended. It came back in April, longer, and red, and it gets longer most nights. Akihiko times it. Those are his figures." },
    { s: 'jaesang-runners', f: 'neutral', t: "And the night we came. Seventy-eight." },
    { s: 'mitsuru', f: 'neutral', t: "Full moons are worse." },
    { n: "She said it flatly, the way you'd say a road floods when it rains. Jaesang looked at her a moment longer and then nodded, once, and sat down, finally, on the end of the couch beside his wife, which Solar had never once seen him do in a meeting that wasn't over." },
    { s: 'mitsuru', f: 'neutral', t: "There are rules. There are four. Everybody in this house follows them, and everybody at the guesthouse, and the girls at your boarding house. I'd like you to follow them too. I'd like that very much." },
    { n: "She uncapped the red marker. She wrote them on the clean right-hand side of the board, one under another, in her small hard hand, numbering them, saying each one aloud as she went.", sfx: 'scratch' },
    { s: 'mitsuru', f: 'neutral', t: "One. Nobody alone. Twos, always, after dark. Three if you can." },
    { s: 'mitsuru', f: 'neutral', t: "Two. In the hour, you don't go out. Wherever you are when it starts, you stay." },
    { s: 'mitsuru', f: 'serious', t: "Three. In the hour, if someone knocks, you don't open the door. Whoever it sounds like. You don't open it." },
    { s: 'mitsuru', f: 'serious', t: "Four. In the hour, if someone calls your name, you don't answer." },
    { n: "She capped the marker. The click of it was very loud in the room.", sfx: 'click' },
    { n: "Mr. Kim had taken a small notebook out of his fleece. The betting book. Junpei's. He still had it; nobody had asked for it back. He'd turned to a clean page at the back and was writing the four rules down in Korean, slowly, with his tongue between his teeth, the way a man writes down directions he intends to follow exactly. Junpei, in the kitchen doorway with a tray of tea nobody had touched, watched his book being used for this and didn't say anything at all, which on Junpei was a speech." },
    { s: 'solji-runners', f: 'neutral', t: "...Somebody knocks. In the middle of the night. Who? Who's knocking?" },
    { s: 'mitsuru', f: 'neutral', t: "We don't know." },
    { s: 'taesang-strangers', f: 'neutral', t: "What does it want." },
    { n: "Taejoon said it from his chair by the window. Not loud. The first thing he'd said since he came in. Everyone turned." },
    { s: 'mitsuru', f: 'neutral', t: "We don't know that either." },
    { s: 'taesang-strangers', f: 'neutral', t: "Then it wants something." },
    { n: "He said it the way he'd have said it in a house on a hill, about a car that had parked at the bottom of the road three nights running. Not a guess. Something he'd learned. Haechan, on the floor by the stairs with his back against the wall, looked up at him, and away." },
    { n: "Then Miseon spoke. She hadn't moved since she sat down. Her hands were in her lap, one over the other, the ring turned round to the inside of her finger the way she wore it when she was cooking. She asked it in Korean, very quietly, and everyone in the room understood her, the way everyone here understood everything." },
    { s: 'miyeon-strangers', f: 'neutral', t: "The voice. At the door. Whose voice does it use?" },
    { n: "Mitsuru looked at her for a long moment. Solar saw her decide to answer it properly. She'd seen her make that decision before, last year, in this room, about things that had cost her more to say." },
    { s: 'mitsuru', f: 'neutral', t: "{_Whoever you'd open the door for_}." },
    { n: "The lounge went very quiet. The fridge hummed in the kitchen. Upstairs, at the top of the stairs, Ken had put his arms round his knees." },
    { n: "Solji laughed. Small and bright, the laugh she used at dinner parties to let the air back into a room." },
    { s: 'solji-runners', f: 'happy', t: "Well. That's easy, then. I never open the door at night. Never. Jaesang has a key. Anybody who matters has a key." },
    { s: 'kim-mom', f: 'neutral', t: "I'd open it {!for her!}." },
    { n: "Mrs. Kim hadn't laughed. She was sitting on the end of the couch with her handbag on her knees and both hands on the clasp, and she said it straight across the room, not to Mitsuru. To Solar." },
    { s: 'kim-mom', f: 'neutral', t: "If it was her voice. I'd open it. Every time. I wouldn't think about it. I'd be up and out of bed with the chain off before I'd heard the second word." },
    { s: 'mitsuru', f: 'serious', t: "Then don't." },
    { s: 'kim-mom', f: 'serious', t: "I'm not telling you I would because I want to. I'm telling you so you know. So somebody in this room knows. If it sounds like her, I'll open it." },
    { n: "Nobody said anything. Solji's laugh had gone out of her face. She looked at Mrs. Kim, and then at Solar, and her hand went to her own throat, to the collar of her cardigan, and held it closed, as though she'd felt a draft." },
    { n: "Miseon didn't say anything at all. She looked down at her hands in her lap, and turned the ring, once, all the way round. And Solar knew, the way you know the floor will be there in the dark, that she would too." },
    { n: "Three of them. On one couch. In a row." },
    { n: "Solar sat on the stairs below Ken with her arms round her own knees, and the thing in her chest was so big and so warm and so frightened that she couldn't tell, for a second, which one it was. Every one of them would open the door. For her. That was the most loved she had ever been in any of her lives, and she was sitting in a room with a whiteboard that said HUNTING, hearing it." },
    { choose: [
      { t: "Then I'll never knock. If you hear me at a door in the red, it isn't me. Ever.", flag: 'eqx-bt-b5-never-knock', then: [
        { n: "It came out harder than she meant. All three of them looked at her. She held their eyes, one after another, the way you'd hold a rope." },
        { s: 'solar', f: 'serious', t: "I mean it. I'll be in this dorm or I'll be with Mitsuru. I'll never be outside your door at midnight. Not once. So if I am, {!it's not me!}." },
        { s: 'kim-mom', f: 'neutral', t: "...Fine. Good. That's a rule. That's a rule I can use." },
        { n: "Mr. Kim wrote it down under the other four, in the betting book, numbered: *5. She will never knock.* He underlined it. Then he showed it to his wife, and she read it, and nodded, and he closed the book.", sfx: 'book-close' }
      ] },
      { t: "Pick a word. One only I'd know. If it's really me, I'll say it.", flag: 'eqx-bt-b5-password', then: [
        { s: 'solji-runners', f: 'surprised', t: "Like a password? Honey, like a—" },
        { s: 'solar', f: 'neutral', t: "Like a password. Something it couldn't know. Something from when I was little." },
        { n: "There was a pause. And then, because it was them, all three of them answered at once, and none of them said the same thing." },
        { s: 'solji-runners', f: 'happy', t: "Lambchop." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...The rabbit. On the moon." },
        { s: 'kim-mom', f: 'neutral', t: "Ketchup." },
        { n: "They looked at each other. Solar felt her face go hot to the ears. Lambchop, a sheep with one eye that had gone to Fifth Avenue in a suitcase. The rabbit on the moon, pounding rice, that someone had pointed out to her from a garden step in a low voice with the lights off. Ketchup, on a fried egg, every morning since she was seven." },
        { s: 'kim-dad', f: 'happy', t: "Three passwords! That's even better. That's three times as safe." },
        { n: "He wrote all three down in the betting book, in a row, with a mother's initial beside each one, and showed it round to everybody, beaming, and Mrs. Kim said *Jaeseok, the whole point of a password*, and he said *it's in Korean, nobody here can*, and stopped, and looked round the room full of people who understood every word, and closed the book very slowly and put it in his inside pocket and buttoned it.", sfx: 'book-close' }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Front Gate', time: 'Evening', bg: 'iwatodaidorm-front-night', music: 'tender', soft: true },
    { n: "They left at a quarter to eleven, because Mitsuru said they should be in the house by a quarter past, and Jaesang checked his watch against hers before he agreed." },
    { n: "Ishida was still at the gate. He'd been standing there for nearly three hours. He bowed as they came down the path, and fell in behind them, ten steps back, and Kubo fell in behind him. Mr. Kim stopped to offer Kubo a toffee from his pocket, and Kubo, who had been very firmly told, looked at Ishida, and took it." }, // Dec 12 2026 (review) (eight to a quarter to eleven)
    { n: "Haechan walked down with them as far as the bottom of the hill, on Taejoon's left, not talking, and came back up alone, which was against rule one, and stopped beside Solar at the gate, and she didn't say anything about it." },
    { s: 'haechan', f: 'neutral', t: "...She'd open it. Eomma. You know she would. She'd never say so. She'd just do it." },
    { s: 'solar', f: 'neutral', t: "I know." },
    { s: 'haechan', f: 'neutral', t: "And Appa asked what it wants. That's the only question he ever asks about anything. He asked it about every man who ever came up the hill." },
    { s: 'haechan', f: 'serious', t: "He always got an answer, in the end. He always found out. I'd rather he didn't, this time." },
    { n: "Behind them, in the lounge, Mitsuru had turned the whiteboard back to face the room. Solar could see it through the window. Under the four rules in red, in somebody else's hand, small, in the corner where nobody would see it unless they were looking, somebody had written a fifth line in pencil and then rubbed it out, so that only the dent of it was left in the white surface, catching the light." }, // Dec 12 2026 (review) (the line is in pencil)
    { n: "Akihiko texted the hour at one. *66:09.* And then, a minute later: *Mr. Kim just texted me asking for the figures every night. I said yes.*" }
  ] },

  /* ── 9/5 Sun · early · the man at the Iwatodai end ── */
  { id: 'eqx-bt5-curtain', date: '9/5', slot: 'early', consumes: true, title: 'when the nights stop', place: 'Moonlight Bridge', time: 'Early Morning',
    cast: { solar: 'Solar', akihiko: 'Akihiko', ishida: 'Ishida' },
    scene: [
    { bg: 'eqx-moonlight-bridge-dawn', music: 'tender' },
    // BG: eqx-moonlight-bridge-dawn (in, art batch 205, Nov 29) — Moonlight Bridge at first light in September, the long span empty, a row of tall lamp posts still lit and going pale, the bay flat and grey, mist on the water.
    { n: "There was a man at the Iwatodai end of the bridge at five on Sunday morning, standing at the rail in his shirtsleeves, and it took Solar until she was nearly level with him to see that it was Ishida." },
    { n: "She'd never seen him without the jacket. He looked smaller without it, and older, and more like somebody's father. His tie was off and folded into his shirt pocket, and he had a can of vending-machine coffee in one hand, unopened." },
    { n: "He was looking along the bridge toward the island the way a man looks down a road he's waiting for somebody to come along." },
    { n: "He straightened when he saw them, and bowed. Akihiko, beside her, slowed and nodded back, and looked at Solar, and she lifted her chin at the far end of the bridge, *go*." },
    { s: 'akihiko', f: 'neutral', t: "To the middle and back. I can see you the whole way." },
    { n: "He went. Not far. He'd been running this bridge with her since the end of August, and in ten days he had never once let her get further than a shout away." },
    { n: "She leaned on the rail beside Ishida. The bay below was flat and gray, the mist lying on it in long low banks, and the lamps along the bridge were still on, going pale against the sky. He spoke without her asking, in Japanese, to the water." },
    { s: 'ishida', f: 'neutral', t: "My shift ended at four. I don't sleep straight after. I never have. Thirty years of nights." },
    { s: 'ishida', f: 'neutral', t: "I walk somewhere and stand for an hour, and then I can sleep. I come here. I used to come here before." },
    { s: 'solar', f: 'neutral', t: "Before?" },
    { n: "He turned the coffee can in his hand. He didn't open it. It was something to hold." },
    { s: 'ishida', f: 'neutral', t: "Kirijo-sama will have told you what we were. The old unit. Nights. Some of us stayed awake, when it went green. I don't know why. Nobody ever knew why." },
    { s: 'ishida', f: 'neutral', t: "They found out who did and they gave us a job, and paid us very well, and asked us to say nothing, and I said nothing for ten years." },
    { s: 'ishida', f: 'neutral', t: "In the green I stood on this bridge every full moon. At the Iwatodai end. Exactly here. That was my post." },
    { s: 'ishida', f: 'neutral', t: "You'd stand and watch the town not breathe, and in the morning you'd go home and your wife would ask how the night was, and you'd say quiet." },
    { s: 'solar', f: 'neutral', t: "Was it?" },
    { n: "He thought about it. He was a man who thought about things before he answered them, she was learning; he'd been thinking about her question for a while before she asked it." },
    { s: 'ishida', f: 'neutral', t: "Yes. It was. That's what I remember. Nothing in it but us and the coffins and whatever the young ones were fighting, a long way off." },
    { s: 'ishida', f: 'sad', t: "I'd go home and say quiet and it would be true." },
    { n: "He didn't say what this one was. He'd stood his post through it every night since August, at a gate by the river, an hour and more, and she watched him leave it out, and turn the can once in his hand." },
    { n: "Akihiko passed them, coming back, at a steady pace, and lifted his taped hand without slowing, and went on toward the dorm's side and turned at the end and came back again. Counting, she knew. Under his breath. The lamps. *Twenty-nine. Thirty.* He'd count thirty, as he did every morning, and turn at the thirtieth.", sfx: 'run-concrete' },
    { n: "Ishida watched him go past. Something in his face eased, very slightly, the way an older man's face eases watching a young one do a thing well." },
    { s: 'ishida', f: 'happy', t: "I have two daughters. Did I tell you? I told your father. The younger one is sixteen." },
    { s: 'ishida', f: 'happy', t: "She wants me to stop working nights. Every year she asks. She leaves me notes in my shoes." },
    { s: 'solar', f: 'happy', t: "What do you tell her?" },
    { s: 'ishida', f: 'happy', t: "I tell her I'll stop when the nights stop." },
    { n: "It came out like an old joke between the two of them, and he smiled a little, at the water, and then didn't. He was quiet for a long time." },
    { n: "When he spoke again it was in a different voice, lower, and he didn't look at her; he looked straight ahead, along the bridge, like a man giving a report to someone standing behind him." },
    { s: 'ishida', f: 'serious', t: "The landlady. Oka-san. May I ask you something about her, Solar-san. You don't have to answer." },
    { n: "She felt it in the back of her neck before he'd said anything else. The skin there going tight." },
    { s: 'ishida', f: 'neutral', t: "She's very kind to us. Very kind. She knows how we take our tea; I've never told her. She says good night to us through the gate at three every morning." },
    { s: 'ishida', f: 'neutral', t: "She has never once come out to us to say it. She stands inside it on her path and we stand outside it on the street. It's a very polite arrangement." },
    { s: 'ishida', f: 'serious', t: "Her room is at the front. Upstairs, on the left, over the gate. I can see the window from my post." },
    { s: 'ishida', f: 'serious', t: "In the hour, when the town goes, everyone in that house who came through is awake: your mothers, the fathers, the girls. I see their lights. I hear them on the stairs, sometimes. And everyone in the street who didn't come through is a coffin in a window." },
    { s: 'ishida', f: 'serious', t: "Her window has a curtain. She draws it every night at half past eleven. And every night in the hour, someone stands behind it. {.Right behind the cloth.}. I can see the shape of the head." },
    { s: 'ishida', f: 'worried', t: "It stands there the whole hour, and it doesn't move, and {_it's facing the gate_}." },
    { s: 'ishida', f: 'worried', t: "It isn't a coffin. {|}A coffin I'd know." },
    { n: "The mist had started to lift off the water in long rags. A gull landed on the rail a few meters down and looked at them and decided against it and went." },
    { s: 'solar', f: 'serious', t: "...Does Mitsuru know?" },
    { s: 'ishida', f: 'neutral', t: "It might be nothing. An old woman who doesn't sleep, standing at her window, watching the men who've been set to stand in her street. I'd stand at my window too, in her place." },
    { s: 'ishida', f: 'neutral', t: "I don't know what it means. I haven't told Kirijo-sama. It isn't the kind of thing you can put in a report, and it isn't my place." },
    { s: 'ishida', f: 'serious', t: "I'm telling you because you're the one she always looks for. When she says good night through the gate. Every night, before she says it to us, she looks up the hill. Toward your dorm." },
    { n: "He opened the coffee, finally. The tab went with a small flat crack, the loudest thing on the bridge. He didn't drink it; he held it out to her, and she took it without thinking, and it was warm, still, from the machine.", sfx: 'can' },
    { choose: [
      { t: "Stand your post on the street side of the gate. Always. Don't let her ask you in.", flag: 'eqx-bt-b5-gate-side', then: [
        { n: "He looked at her for a long moment, a man of fifty-four being given advice about his post by a girl in her running shorts, and she watched him not smile at it, out of courtesy, and then take it seriously, because he was a man who took things seriously." },
        { s: 'ishida', f: 'serious', t: "Street side. Yes. I've been the other side of it once, the first morning, with Kirijo-sama. I don't intend to make it twice." },
        { s: 'ishida', f: 'neutral', t: "Thank you, Solar-san." },
        { n: "He bowed, and it was a real bow, from the waist, the kind you give your superior, and he held it a second longer than he needed to." },
        { n: "Then he went off along the river path, and he was a small gray figure at the bend by the time Akihiko came back the last time and stopped beside her, breathing hard." }
      ] },
      { t: "(Drink the coffee with him and don't say anything until Akihiko comes back.)", flag: 'eqx-bt-b5-coffee', then: [
        { n: "She drank half of it and gave it back to him, and he drank the rest, and they stood at the rail side by side and watched the mist come off the bay, saying nothing at all." },
        { n: "It was, she understood, the thing he'd come to the bridge for every morning of his life after a night shift, and had never had anyone to do it with." },
        { n: "When Akihiko came back the last time and slowed and stopped beside them, breathing hard, Ishida bowed to him too." },
        { s: 'ishida', f: 'happy', t: "It's very good to see young people taking care of themselves." },
        { n: "He went off along the river path with the empty can in his hand, looking for a bin, and then a bed." }
      ] }
    ] },
    { n: "Akihiko watched him go. He was still getting his breath back, his hands laced on top of his head." },
    { s: 'akihiko', f: 'neutral', t: "...Thirty. Same as always. He all right?" },
    { s: 'solar', f: 'neutral', t: "He wanted to stand somewhere for an hour." },
    { s: 'akihiko', f: 'neutral', t: "Yeah. I know that one." },
    { n: "They ran back. She didn't tell him about the curtain. She didn't know why not, except that Ishida had chosen who to tell, and it had been her, and it felt like something he'd handed her across a gate." },
    { n: "All the way up the dorm's hill she could still feel the warm can in her hand, and the feeling didn't go until the kitchen." }, // Dec 12 2026 (review) (Ishida keeps the can on the coffee choice)
    { n: "Akihiko texted the hour at one that night. *66:14.*" },
    { n: "She lay awake afterward and thought about a window at the front of a house by the river, upstairs, on the left, with the curtain drawn, and something standing very close behind the cloth, facing the gate, for the whole hour, not moving. She couldn't stop thinking about which way it would face if it ever turned round." }
  ] },

  /* ── 9/8 Wed · after school · Bookworms ── (Dec 31 2026, Kat: real dialogue with faces, not narrated speech; and Bunkichi
     knows her as the girl who does the shelves if she's worked a shift there this year: ifJob) */
  { id: 'eqx-bt5-bookworms', date: '9/8', slot: 'after', consumes: true, title: 'first time, wasn’t it', place: 'Iwatodai Strip · Bookworms', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', bunkichi: 'Bunkichi', mitsuko: 'Mitsuko' },
    scene: [
    { bg: 'iwatodai-strip-night', music: 'city' },
    { n: "Haechan walked her to the Strip after school because it was his box on the rota and because, he said, he needed a book." },
    { s: 'solar', f: 'surprised', t: "You need a book." },
    { s: 'haechan', f: 'neutral', t: "I need a book. Don't look at me like that. I read. I read in two languages. I just don't read in front of people, it's a private activity, like crying or eating cereal out of the box." },
    { n: "It was hot still, the second week of September, hotter than August somehow, and the Strip at four was full of schoolkids buying ice and salarymen buying cigarettes. They went past all of it to the end, to the little shop with the books stacked outside on a cart, and the sign with the worm on it in a mortarboard, and the bell over the door." },
    { place: 'Iwatodai Strip · Bookworms', time: 'After School', bg: 'bookworms-inside', music: 'tender' },
    { n: "Bookworms was the same. That was the first thing, and it went into her like a splinter." },
    { n: "The same narrow aisles and the same smell, paper and dust and green tea. The same radio behind the counter, turned low to a station that only played old songs. The same two people: the old man on his stool in his cardigan, and his wife beside him, pricing paperbacks with a little gun that went *chk, chk*.", sfx: 'click' },
    { n: "Last year, in the other year, he'd pulled out a stool for her and talked for twenty minutes about his son. By the winter he'd known her name, and called it out when the bell went." },
    { n: "The bell went.", sfx: 'chime' },
    { ifJob: { bookworms: 1 }, then: [
      { s: 'bunkichi', f: 'happy', t: "Ah! It's our girl. The one who does the top shelf. Is it your day, dear? Is it Wednesday?" },
      { s: 'mitsuko', f: 'neutral', t: "It is Wednesday. She's brought a boy. She's not here to work." },
      { s: 'solar', f: 'happy', t: "Just looking today. Hi. It's cooler in here." },
      { s: 'bunkichi', f: 'happy', t: "Look, look. Staff discount. Don't tell my wife." },
      { s: 'mitsuko', f: 'neutral', t: "There is no staff discount." },
      { n: "He knew her. He knew her from this year, from a ladder and a duster and a pay envelope. He'd never seen the other girl, the one who'd sat on that stool all last winter. It should have helped. It was like being waved at by somebody who's got you mixed up with your sister." }
    ], else: [
      { s: 'bunkichi', f: 'happy', t: "Welcome, welcome! Come in out of the heat." },
      { n: "He beamed at her over his glasses, the way he beamed at everyone, and didn't know her at all." },
      { n: "She'd known he wouldn't. She'd known it for five months. She let it go into her, the splinter, all the way, and then she smiled, the bright one, the one for shops." },
      { s: 'solar', f: 'happy', t: "Thank you. It's cooler in here." },
      { s: 'mitsuko', f: 'neutral', t: "It's the paper, dear. It drinks the heat. Take your time." }
    ] },
    { n: "Haechan had seen her face." },
    { s: 'haechan', f: 'neutral', t: "I'll be in foreign fiction. Being foreign." },
    { n: "He went off down the aisle with great purpose, as if he really did need a book, and left her room." },
    { s: 'mitsuko', f: 'neutral', t: "This heat. My knees don't care for it. And I had a man in on Monday wanting a book with a blue cover. What's it called, I said. Blue, he said." },
    { s: 'solar', f: 'happy', t: "Did you find it?" },
    { s: 'mitsuko', f: 'happy', t: "I sold him three." },
    { s: 'mitsuko', f: 'neutral', t: "Oh, and that nice lady from the river came by. On Saturday, with a tin. Wasn't that kind." },
    { n: "Solar's hand stopped on the spine of a book she wasn't reading." },
    { s: 'solar', f: 'neutral', t: "...Mrs. Oka? She came here?" },
    { s: 'mitsuko', f: 'neutral', t: "To the door. She wouldn't come in. She stood just there, where you came in. I said, come in, come in, it's hot. Oh, no, no, she said, I've got flour all over me. You don't see manners like that anymore." },
    { s: 'bunkichi', f: 'happy', t: "She's got a persimmon! A grand old one, in her garden by the river. She asked me how I keep mine from dropping its fruit too early." },
    { s: 'solar', f: 'neutral', t: "What did you tell her?" },
    { s: 'bunkichi', f: 'happy', t: "That you have to talk to it. She laughed. But you do." },
    { n: "His tree was at the school. His son had planted it by the Gekkoukan gate, a long time ago, and the old man waited every autumn for it to fruit. Last year, the other last year, it had." },
    { s: 'mitsuko', f: 'neutral', t: "She's asked us to supper." },
    { n: "She said it to the pricing gun." },
    { s: 'mitsuko', f: 'worried', t: "At her long table. There's a place every night, she says. It's the harvest moon on the twenty-third, and we should all be together for it. Everybody." },
    { s: 'solar', f: 'serious', t: "Are you going to go?" },
    { s: 'mitsuko', f: 'serious', t: "We don't go out at night. We never have. Not since." },
    { n: "She didn't finish it. Bunkichi, on his stool, had put his cup down.", sfx: 'clink' },
    { s: 'bunkichi', f: 'sad', t: "He loved the moon-viewing. Our boy. He'd make the dango himself, badly, too big, and we'd sit on the step out the back." },
    { s: 'bunkichi', f: 'sad', t: "He'd tell us there was a rabbit up there. I'd tell him there wasn't. And he'd say, Father, you just have to look properly." },
    { s: 'mitsuko', f: 'sad', t: "...Every year. The same argument." },
    { s: 'bunkichi', f: 'neutral', t: "She said that too, you know. Oka-san. *You just have to look properly.*" },
    { s: 'bunkichi', f: 'happy', t: "And then she said, {%*you never know who might come to the door, on a night like that.*%}" },
    { n: "The *chk, chk* had stopped. Mitsuko's knuckles were white round the gun. She was looking at her husband the way Danielle looked at the boarding house, from the far pavement, under a lamp." },
    { n: "Down the aisle, Haechan had stopped pretending to read." },
    { choose: [
      { t: "(Tell them. Gently. Don't go to the long table at night.)", flag: 'eqx-bt-b5-warned', then: [
        { n: "She went to the counter and put both hands on it." },
        { s: 'solar', f: 'serious', t: "I know her. The lady from the river. I've eaten at that table." },
        { s: 'solar', f: 'sad', t: "Some of the people who go there have got sick. I'd stay home, if I were you. On the twenty-third. And every other night." },
        { s: 'bunkichi', f: 'happy', t: "Ah, you young people. You worry. Our boy worried. It's a good quality in a teacher." },
        { s: 'solar', f: 'sad', t: "I mean it. Please." },
        { s: 'bunkichi', f: 'happy', t: "I know you do, dear. Have some tea." },
        { n: "It went past him like a car. But Mitsuko put the pricing gun down, very carefully, as if it might go off, and looked at Solar for a long time over the paperbacks. When she spoke it was so quiet that her husband didn't turn his head." },
        { s: 'mitsuko', f: 'serious', t: "{.I know, dear. I know. He doesn't.}." },
        { n: "Then she picked the gun up again. *Chk, chk.*", sfx: 'click' },
        { s: 'mitsuko', f: 'neutral', t: "Now. Did I tell you about my knees." }
      ] },
      { t: "(Buy something. Say nothing. Come back on Saturday.)", flag: 'eqx-bt-b5-book', then: [
        { s: 'solar', f: 'happy', t: "Just this one, please." },
        { n: "She hadn't looked at what it was. Mitsuko wrapped it in brown paper the way she always had, with the shop's stamp on the fold.", sfx: 'page' },
        { s: 'solar', f: 'neutral', t: "I'll come back on Saturday. Will you be here?" },
        { s: 'mitsuko', f: 'happy', t: "Where else would we be? Come back, come back." },
        { n: "It was a children's book. A thin, softened picture book of the moon rabbit, pounding rice on a round white moon. There was a price in pencil inside the cover, and under it, in Bunkichi's shaky hand, the name of whoever had owned it before. A boy's name." },
        { n: "On Saturday, when she came back as she'd said, the shop was shut, with a handwritten sign on the door: {!*Closed early. Gone to supper.*!}" }
      ] }
    ] },
    { n: "Haechan bought a book. He actually did. A detective novel in English with a gun on the cover, paid for in coins.", sfx: 'coins' },
    { s: 'bunkichi', f: 'happy', t: "English! And where are you from, young man?" },
    { s: 'haechan', f: 'neutral', t: "...Lots of places, sir. It's complicated." },
    dating('haechan', [
      { s: 'bunkichi', f: 'happy', t: "Ah. And is this your young lady?" },
      { n: "Haechan opened his mouth. Shut it. Looked at Solar. Solar looked at the radio." },
      { s: 'haechan', f: 'flustered', t: "...Yes, sir. In most of the places." },
      { s: 'mitsuko', f: 'happy', t: "Leave the poor boy alone. Look at his ears." },
      { n: "Bunkichi laughed so hard he had to take his glasses off. Mitsuko was smiling, for the first time since they came in." }
    ], [
      { s: 'bunkichi', f: 'happy', t: "Lots of places! Well. You've found a good one now. This is a good town. People stay." },
      { n: "Haechan's hand went still on his change. Then he smiled, the smile he used on teachers." },
      { s: 'haechan', f: 'neutral', t: "Yes, sir." }
    ]),
    { place: 'Iwatodai Strip · Bookworms', time: 'After School', bg: 'iwatodai-strip-night', music: 'badfeeling', soft: true },
    { n: "At the door she turned back. She always had, last year. She'd lift a hand to the old man on his stool, and he'd lift his cup." },
    { n: "He looked up. He saw her lift her hand. And he beamed, the way he beamed at everyone." },
    { s: 'bunkichi', f: 'happy', t: "Come again! {|}First time, wasn't it? Come again!" },
    { n: "She'd been in the shop for twenty-five minutes. She'd stood at his counter." },
    { ifJob: { bookworms: 1 }, then: [
      { s: 'mitsuko', f: 'worried', t: "...It's our girl, dear. She does the top shelf." },
      { s: 'bunkichi', f: 'surprised', t: "Is it? Is she? Well, isn't that nice. We could use somebody for the top shelf." },
      { n: "Mitsuko didn't look up from her pricing. Her hands had stopped." }
    ], else: [
      { n: "Mitsuko didn't look up from her pricing. Her hands had stopped." }
    ] },
    { s: 'solar', f: 'happy', t: "I will. Thank you." },
    { n: "The door shut, and the bell went over it. She stood under the awning in the heat, with Haechan beside her holding his detective novel in both hands, and didn't move for a while.", sfx: 'door-close' },
    { ifJob: { bookworms: 1 }, then: [
      { s: 'haechan', f: 'serious', t: "...You work there. He forgot you between the counter and the door." },
      { s: 'solar', f: 'neutral', t: "He forgot me in March. This is just him doing it again." }
    ], else: [
      { s: 'haechan', f: 'neutral', t: "...He forgot you. Between the counter and the door." },
      { s: 'solar', f: 'neutral', t: "He forgot me in March. This is just him doing it again." }
    ] },
    { s: 'haechan', f: 'sad', t: "Yeah. Okay. You don't have to make it sound fine, though. Not to me. It's not fine." },
    { n: "He didn't take her hand. He put the book in his bag and stood on her left, the good side, close enough that his arm touched hers, and walked her home like that, the whole length of the Strip." },
    { n: "Akihiko texted the hour at one. *66:19.*" }
  ] },

  /* ── 9/10 Fri · evening · the family photo ── */
  { id: 'eqx-bt5-portrait', date: '9/10', slot: 'evening', consumes: true, title: 'everybody look at me', place: 'The Oka Boarding House · Gate', time: 'Evening',
    cast: { solar: 'Solar', minji: 'Minji', haechan: 'Haechan', jungwon: 'Jungwon', jaehyun: 'Jaehyun', mrsoka: 'Mrs. Oka', ishida: 'Ishida', 'kubo-ryota': 'Kubo',
      'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { bg: 'eqx-oka-gate-supper', music: 'joy' },
    { n: "Minji had asked her on Tuesday, at the guesthouse, sideways, the way Minji asked for anything she wanted, by first saying she didn't want it." },
    { s: 'minji', f: 'neutral', t: "I don't do posed. You know I don't do posed. Posed is a lie with better lighting." },
    { s: 'minji', f: 'neutral', t: "...I want to do one posed. Of you. With them. All of them. Before the moon thing. While the light's still good in the evenings." },
    { s: 'minji', f: 'flustered', t: "I just want one I'm not hiding behind a bush for." },
    { s: 'solar', f: 'smirk', t: "You hide behind bushes?" },
    { s: 'minji', f: 'neutral', t: "One bush. Once. It was a good bush." },
    { n: "So on Friday at six, an hour before supper, with the sun going down gold and long over the river and the cicadas finally thinning out, Solar stood at the boarding house gate with her family." },
    { n: "Minji stood in the middle of the river street with her camera, walking backward and forward, and nobody could agree on anything." },
    { n: "It had started at six parents and her. It had not stayed that way." },
    { n: "Jaehyun had come because Solji had texted the Lee family chat a single line, *family photo at 6, the gate, Jaehyun that means you*. He'd come down the river street in a clean shirt with his hair wet, looking like a boy who'd been summoned to the principal's office and was a bit relieved to have somewhere to be." },
    { n: "Haechan had come because Taejoon, without a word, when he saw him at the end of the street, had lifted one hand, palm down, and made a small motion with it, *here*, the way you'd call a dog, or a son." },
    { n: "And Haechan had come and stood where the hand pointed, at Taejoon's left shoulder, and gone red to the ears and stayed there." },
    { s: 'haechan', f: 'flustered', t: "Don't." },
    { s: 'solar', f: 'happy', t: "I didn't say anything." },
    { s: 'haechan', f: 'flustered', t: "You were about to. I could hear you getting ready." },
    { n: "Then Mr. Kim had seen that, and looked round wildly, and found Jungwon coming along the river street on his way back from the station with a bag of oranges, and shouted *Jungwon-ah!* across the whole street in a voice that sent a cat off a wall." },
    { n: "Jungwon stopped dead. He looked at the gate, and the camera, and Solar's six parents and Haechan at Taejoon's shoulder, and Solar watched him understand that he was about to be put in it." },
    { s: 'kim-dad', f: 'happy', t: "Come here! Come here. You're in it. He's in it. He's ours. Yeobo, tell him he's in it." },
    { s: 'kim-mom', f: 'neutral', t: "You're in it, Jungwon. Put the oranges down." },
    { s: 'jungwon', f: 'flustered', t: "...I'm not— Mother, I'm really not sure I'm—" },
    { s: 'kim-mom', f: 'serious', t: "Put the oranges down." },
    { n: "He put the oranges down. On the wall, very neatly.", sfx: 'set-down' },
    { s: 'haechan', f: 'smirk', t: "He's lined them up. Look at that. By size." },
    { n: "Jungwon came, and Mr. Kim put him at his own right side, beaming, and he stood there in his pressed shirt with his hands at his sides like a man at his own swearing-in." },
    { n: "Taejoon, three people along, looked at him for a long level moment and then, very slightly, nodded, and Jungwon's whole face went still with something Solar couldn't look at." },
    { n: "Ishida held the reflector. He'd offered. It was the windshield sunshade out of the Group's car, folded silver, and he stood at the side of the street at Minji's direction holding it at an angle to throw the evening light back up into their faces, very seriously, as if it were part of his post." },
    { n: "Kubo stood behind him and gave advice nobody had asked for." },
    { s: 'kubo-ryota', f: 'neutral', t: "A little higher, Ishida-san. No. Lower. It's in the tall gentleman's eyes." },
    { s: 'ishida', f: 'neutral', t: "Kubo." },
    { s: 'kubo-ryota', f: 'neutral', t: "Yes, sir. Sorry, sir. ...A little to the left, though." },
    { s: 'minji', f: 'neutral', t: "Okay. Okay. Mothers on the wall. Sitting. Dads behind. Sol in the middle, in front, on the step. Boys at the ends. Don't— Mr. Kim, you don't have to do the peace sign." },
    { s: 'kim-dad', f: 'happy', t: "I want to do the peace sign." },
    { s: 'minji', f: 'neutral', t: "Okay. You can do the peace sign." },
    { n: "The mothers sat on the low garden wall in a row. They were all three wearing the aprons. Mrs. Oka's aprons, the white ones off the hooks by the kitchen door; they'd been helping her get supper on since four, as they did now every day, and had come out in them without thinking." },
    { n: "It was only when they sat down in a row on the wall that Mrs. Kim looked down at her own lap." },
    { s: 'kim-mom', f: 'surprised', t: "Oh, for heaven's sake." },
    { n: "She reached behind her to untie it." },
    { n: "Mrs. Oka was at the gate behind them. Of course she was. Just inside, on her own path, in her gray kimono, with her gloved hands folded, watching all of it with an expression of the purest delight." },
    { s: 'mrsoka', f: 'happy', t: "Oh, keep it on, dear. It suits you. It suits all of you. It's a family photo, you should look like you're at home." },
    { n: "Mrs. Kim's hands stopped at the knot behind her back. She looked at the apron. Something went across her face, too quick to name. Then she shrugged, and left it tied, and folded her hands on it, and Solji and Miseon, on either side of her, left theirs on too." },
    { n: "Three mothers on a wall, in three white aprons, in a row." },
    { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate-supper', music: 'joy', soft: true },
    { n: "It took forty minutes." },
    { n: "Jaesang wanted to stand on the left, because he always stood on the left in photographs. Taejoon was already on the left, and didn't move." },
    { s: 'jaesang-runners', f: 'neutral', t: "I'm usually on the left. In these. It's a habit." },
    { s: 'taesang-strangers', f: 'neutral', t: "Mm." },
    { n: "After a while Jaesang went and stood on the right instead, with the air of a man who'd conceded a point he intended to raise again in committee." },
    { s: 'solji-runners', f: 'happy', t: "Everybody say *kimchi*. On three. Come on, it's a family photo!" },
    { s: 'kim-mom', f: 'neutral', t: "Nobody has said *kimchi* in a photograph since 1994." },
    { s: 'solji-runners', f: 'happy', t: "Then we're due." },
    { n: "Miseon didn't say anything, and in every frame Minji took for the first twenty minutes she was looking at Solar, not at the camera." },
    { s: 'minji', f: 'neutral', t: "Mrs. Lee. The camera's over here." },
    { s: 'miyeon-strangers', f: 'neutral', t: "Yes." },
    { n: "She kept looking at Solar." },
    { n: "Taejoon wouldn't smile. Mr. Kim did the peace sign in every frame, and in two of them did it behind Jaesang's head, and Jaesang knew, and let him." },
    { n: "Jaehyun, on the end beside his father, stood very straight with his hands behind his back, like a boy at a team photo. Half an hour in, his father, without looking at him, reached over and pulled the back of his collar straight, and Jaehyun went so still that Minji lowered the camera." },
    { s: 'minji', f: 'neutral', t: "...Jaehyun. You okay?" },
    { s: 'jaehyun', f: 'neutral', t: "Fine. Yeah. Take it. Take it now, while he's doing that." },
    { n: "She took it. Solar heard the shutter go, and go again, three, four, a little burst, and saw Minji's face behind the camera do something she'd only ever seen it do at fireworks.", sfx: 'click' },
    // CG: eqx-everybody-look — (97L, Dec 28) the family photo
    { cg: 'eqx-everybody-look' },
    { n: "Solar sat on the step in the middle of all of it, in front of the wall, with three mothers' knees at her back and three fathers' shadows over her head and Haechan and Jungwon and her brother at the ends, everyone talking at once in three languages, the sun going down gold over the river behind Minji." },
    { n: "She felt her face doing the bright one. The photograph one. She'd been doing it since she was four. She could do it in her sleep." },
    { n: "And then, somewhere in the middle of the forty minutes, she wasn't doing it. She didn't notice when it stopped. She noticed only that her face hurt, after, the way it hurt when you'd been really laughing, not the other way, and that Mrs. Kim's hand had been on her hair for most of it, and that she hadn't asked it to move." },
    { s: 'minji', f: 'happy', t: "Okay. Okay. Last one. Everybody look at me. Everybody. Even you, Mrs. Lee. Look at me. One, two—" },
    { n: "On *two* Mrs. Oka stepped up behind the wall." },
    { n: "Just a step. Up off her path, into the gateway, so that she stood in the open gate directly behind the three mothers, a little above them, her gloved hands folded, smiling over their heads into the lens." },
    { s: 'mrsoka', f: 'happy', t: "Oh, I'll just— don't mind me. Don't mind me. {%I'll just be in the back%}." },
    { n: "Minji pressed the shutter. Nothing happened.", sfx: 'error' },
    { cg: null },
    { n: "Solar heard it. The little whirr of the lens, hunting. In, and out, and in. Minji frowned behind the camera and half-pressed and pressed again, and the lens went *whirr*, in, out, the focus ring turning by itself, back and forth, back and forth, and the shutter wouldn't fire." },
    { n: "Minji lowered the camera and looked at the screen, and looked at the gate, and lifted the camera again." },
    { s: 'minji', f: 'neutral', t: "...Hang on. It's hunting. It won't— it keeps trying to find something and it can't. Hang on." },
    { n: "Whirr. In. Out. She'd had that camera at her face all year, Solar thought, and she'd never once had to say *hang on*.", sfx: 'glitch' },
    { n: "Minji switched it to manual. Her thumb on the ring. Her mouth tight. When she spoke she didn't lower the camera, and she said it quite lightly, in the voice she used for a stranger walking into a shot on a street." },
    { s: 'minji', f: 'neutral', t: "Mrs. Oka, sorry, could you step back out of the gate? You're— the lens keeps going to you and it can't find you. It's trying to focus on the wall behind you." },
    { n: "There was a pause. The cicadas. The river. Ishida, at the side of the street, had lowered the silver sunshade an inch." },
    { s: 'mrsoka', f: 'happy', t: "Oh! Oh, of course, dear. I {_never_} come out well. I never have. Even at my wedding." },
    { n: "She stepped back. Down off the gateway, onto her own path, inside her own gate, out of the frame. The lens went in, and stopped, and found the three mothers' faces on the wall, sharp, all at once, as if it had been waiting." },
    { n: "Minji took it. One frame. Then she lowered the camera, and didn't look at the screen.", sfx: 'click' },
    { s: 'minji', f: 'happy', t: "That's it. That's the one. Thank you, everyone. Supper. Go." },
    { n: "It came out perfectly ordinary. Everyone laughed and got up off the wall and stretched and went in through the gate past Mrs. Oka, who touched each mother's shoulder as she passed, lightly, *welcome, welcome*, and the fathers, and Jaehyun, and Jungwon with his oranges." },
    { n: "Haechan didn't go in. He stood at the gate a moment, beside Solar, and looked at the camera in Minji's hands, and at the gate, and at the place on the path where Mrs. Oka had been standing." },
    { s: 'haechan', f: 'serious', t: "...Don't be long out here." },
    { s: 'solar', f: 'neutral', t: "I'm with Minji." },
    { s: 'haechan', f: 'neutral', t: "I know who you're with. I said don't be long." },
    { n: "Then he went in after Taejoon, at his left shoulder, because he'd been called." },
    { place: 'Iwatodai · River Street', time: 'Evening', bg: 'eqx-oka-gate', music: 'eerie', soft: true },
    { n: "Minji stayed in the street. Solar stayed with her. Twos." },
    { n: "She hadn't looked at the screen yet. She was holding the camera against her stomach with both hands, like something she'd been given to carry for somebody else." },
    { choose: [
      { t: "(Ask her to show you the last one.)", flag: 'eqx-bt-b5-photo-seen', then: [
        { n: "Minji looked at her. Then she turned the camera round and held the screen out between them, and they looked at it together, their heads close, in the last of the gold light." },
        // CG: eqx-camera-good (134A, Dec 31, Kat) / eqx-camera-blur (134B): the camera's screen
        { cg: 'eqx-camera-good' },
        { n: "It was beautiful. That was the first thing. It was the best photograph Solar had ever been in. Three mothers on a wall in white aprons, three fathers behind, three boys at the ends, and her on the step in the middle with her face doing nothing at all, not the bright one, not any of them, just her face." },
        { n: "Mrs. Kim's hand on her hair. And Miseon finally, finally, looking at the lens." },
        { cg: 'eqx-camera-blur' },
        { n: "Minji scrolled back one. The frame before. The one where the shutter wouldn't fire, the one the camera had taken anyway, at the end, when she'd switched to manual: soft, out of focus, the whole family a warm blur." },
        { n: "And in the gateway behind the wall, where Mrs. Oka had been standing, very sharp, perfectly in focus, the only thing in the frame that was, the garden wall behind her. The stones of it. The moss in the joins. Every crack." },
        { n: "In front of the wall, where a woman had stood smiling over three mothers' heads, a pale soft shape like breath on glass." },
        { s: 'minji', f: 'neutral', t: "...It focused {!through her!}. It went straight through her to the wall." },
        { s: 'minji', f: 'neutral', t: "I'm keeping this one. Not the good one. Well, the good one too. But this one. I'm putting it with the others." },
        { s: 'solar', f: 'serious', t: "Don't show it to my mothers." },
        { s: 'minji', f: 'neutral', t: "I wasn't going to show it to anybody's mothers." },
        { n: "She didn't say what the others were. She didn't have to. Solar had seen the folder on her laptop at the guesthouse in July, with no name on it." },
        { cg: null }
      ] },
      { t: "Print the good one. Just the good one. Give it to me.", flag: 'eqx-bt-b5-photo-ours', then: [
        { n: "Minji looked at her for a long moment. Then she nodded, and didn't look at the screen, and turned the camera off." },
        { s: 'minji', f: 'neutral', t: "...Yeah. Okay. The good one. I'll find somewhere to print it. There's a place by the station that still does film, they'll do digital if you're nice to the guy." },
        { s: 'minji', f: 'neutral', t: "I'll print two. One for you. One for them. For their wall. At home." },
        { n: "She said *at home* without thinking about it, and then heard herself, and didn't take it back. It sat between them on the river street in the evening, at home, and neither of them knew whose." }
      ] }
    ] },
    dating('minji', [
      { n: "Then she lifted the camera again, once, without warning, and took one of Solar. Just Solar, on the river street in the last of the light, startled, half-turned toward the gate.", sfx: 'click' },
      { s: 'minji', f: 'neutral', t: "That one's mine. Not going on anybody's wall. That one's not going anywhere." },
      { n: "She put the lens cap on, and took Solar's hand, quickly, and squeezed it, and let it go, and they went in to supper." }
    ], [
      { n: "Then she put the lens cap on, and put the camera in her bag, and they went in to supper." }
    ]),
    { n: "The whole house was at the long table, and three mothers in white aprons were going up and down it with the rice, and Mrs. Oka stood at the kitchen end with the rice pot against her hip, filling every bowl that emptied before anybody could ask." }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { n: "Akihiko texted the hour at one. *66:23.*" }
  ] }

);
}
