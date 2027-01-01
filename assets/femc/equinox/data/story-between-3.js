/* Persona 3: Equinox · Act V, between the beats (3): story events for the empty weeks of the run-up to the finale
   (format: assets/femc/game/scene.js; events: core.js dueEvent). Loads after story-act5.js (any order among the act files works:
   every event is dated). Act V (story-act5.js) runs 12/22 to 3/5; this file only fills weeks that had no main-story beat:
   1/3-1/9, 1/10-1/16, 1/24-1/30, 2/7-2/13 and 2/21-2/27. Nothing here decides an ending, changes who is kept on 1/20 or who
   falls on 2/18, or changes what the endings read: every choice sets only a cosmetic flag (listed below), no tally, no ask.
   Slots were picked to stay off the days and slots where Social Link ranks open (links/*.js `after` + home slot), Elizabeth's
   forced ranks (2/13, 2/27 after) and the act's own events; most of these are late, early or lunch scenes for that reason.
   Events (13):
     eqx-bt3-boards    1/3  after (Daytime)  The Oka Boarding House     the Group boards the empty house up
     eqx-bt3-step      1/4  early            The Oka Boarding House     the boards come off by morning
     eqx-bt3-third     1/8  lunch            Gekkoukan High             third term; the old man at the school gate's tree
     eqx-bt3-bookworms 1/14 after            Iwatodai Strip · Bookworms the second cup
     eqx-bt3-smiling   1/16 evening          Iwatodai Dorm              Sunday supper; the ones who smile (reads the asks)
     eqx-bt3-funeral   1/24 after            Temple · Gekkoukan gate    Bunkichi's funeral; Mitsuko and the tree
     eqx-bt3-flowers   1/30 late             The Well · Sorghum Field   flowers for the rows; grey in the gold
     eqx-bt3-facing    2/8  late             Iwatodai in the red        every coffin in town leans toward the school
     eqx-bt3-snow      2/11 after (Daytime)  Iwatodai Dorm · Front      snow on the holiday; "let go of it"
     eqx-bt3-chocolate 2/12 late             Iwatodai Dorm · Kitchen    the chocolate the 2/14 event mentions, made
     eqx-bt3-stone     2/21 early            Temple Cemetery            only if dead.junpei: his stone over empty ground
     eqx-bt3-knock     2/22 late             Solar's Room               Elizabeth's rounds reach Solar last (the doors' terms)
     eqx-bt3-lit       2/26 late             Gekkoukan · the Well       Solar and Haechan at the mouth, a week out
   Reads (never sets): dead.shinjiro, dead.aigis, dead.cherry, dead.chaewon, dead.sakura, dead.kazuha, dead.eunchae, dead.mark,
     dead.junpei, eqx-iori-dead, eqx-iori-supper, eqx-kept-iori, eqx-reached-iori; asks.<id> 'yes' for cherry, chaewon, sakura,
     kazuha, eunchae, mark, yunjin, hyein, jihoon, hanni, minji (and eqx-asked-<id> where Act V reads it) on 1/16 only, as
     colour; tally `cakes` (1/30, as 2/18 reads it); ifRomance haechan; ifRank haechan 11 (2/26).
   Flags set (all cosmetic; appended to flags.js `cosmetic`): eqx-bt-a5-apron-moved, eqx-bt-a5-apron-left, eqx-bt-a5-last-nail,
     eqx-bt-a5-gate-shut, eqx-bt-a5-gate-open, eqx-bt-a5-two-keys, eqx-bt-a5-gate-stood, eqx-bt-a5-gate-asked,
     eqx-bt-a5-gate-left, eqx-bt-a5-tree-book, eqx-bt-a5-tree-book-paid, eqx-bt-a5-second-cup, eqx-bt-a5-supper-quiet,
     eqx-bt-a5-supper-told, eqx-bt-a5-supper-sat, eqx-bt-a5-book-back, eqx-bt-a5-book-kept, eqx-bt-a5-root-stamped,
     eqx-bt-a5-tea-poured, eqx-bt-a5-flowers-tied, eqx-bt-a5-strand-touched, eqx-bt-a5-guard-held, eqx-bt-a5-dog-sat,
     eqx-bt-a5-snow-collar, eqx-bt-a5-snow-back, eqx-bt-a5-hyein-tasted, eqx-bt-a5-hyein-left, eqx-bt-a5-phones-left,
     eqx-bt-a5-door-tea, eqx-bt-a5-door-walk, eqx-bt-a5-door-hold, eqx-bt-a5-lit-said, eqx-bt-a5-lit-quiet; and, set by
     1/16's own bookkeeping (who's smiling, read only inside that scene): eqx-bt-a5-smile-chaewon, -sakura, -mark, -hyein, -hanni,
     -jihoon.
   Invented here [INVENTED — confirm]: the Kirijo crew boards the empty Oka house on 1/3 and every board is back on the step,
     stacked by size, by six the next morning (nails sorted in a teacup); the steel plate over the garden well found leaning on
     the persimmon with the apron folded on it; a second padlock key; Taejoon's rule "we know where the door is" (no more
     boarding, consistent with the people who keep going to that gate and table at six); the 3-F substitute for Mr. Edogawa's
     classes (Ms. Ichijo: the young first-year-corridor teacher who covered for him in November and set his last paper on 12/16, story-between-2.js / -6.js) and his room left as it was; Bunkichi at the Gekkoukan gate persimmon on the first
     day of term; Bookworms in mid-January: two cups poured, one for "whoever comes in", Bunkichi humming the lullaby, a free
     1971 book on fruit trees with a pressed persimmon leaf; Yunjin's red grit coming up when someone is "going somewhere she
     can't follow"; the 1/16 Sunday supper's serene, generous tells in whoever said yes (none on a save with no such yes: the
     town's smilers through the window); Bunkichi's funeral on 1/24 (the one body the field let go), Mitsuko reopening the shop
     ("somebody has to say no to everything"), a red root through the frost at the school tree that she grinds out with her
     heel; the 1/30 descent with supermarket flowers and thermos tea (the source of well.js's "flowers and cold tea" in the
     rows); grey strands first noticed in the golden rope on 1/30 (2/18 explains them); the rope warming and lighting gold and
     pale where Solar's and Haechan's hands touch it together (1/30, 2/26; a plant only, no system); on 2/8 every coffin in
     Iwatodai leaning a degree or two toward Gekkoukan's courtyard, and the school's night guard's coffin that Akihiko holds
     upright; the 2/11 snow, the snowman found turned toward the school; the 2/12 chocolate night (Hyein, Shinjiro's old
     saucepan, a magazine recipe; the red hour stops the pan; the mothers' three coffins at the dining table); Junpei's stone
     on 2/21 (and, if his father is dead too, side by side); Elizabeth knocking once, on purpose, and Solar last on her rounds
     ("forty-one doors"); Haechan's "there's a list" (wants, not asks) on 2/26.
   Fences kept: no title of any book in any line; nobody asks anyone to stay (no "Stay. Please." option anywhere); the dead are
   spoken of only where their flags say they're dead; the protected stay alive; nothing about any book's plot; no earthquake;
   Dark Hour red; Koromaru never hurt or endangered. Wanted art marked // BG: and // CG:; both backgrounds in
   (art batch 205, Nov 29). */
{
(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 1/3 · the boards ────────────────────────────────────────────────────────────────────────────────────────────────
  // Winter break (12/24-1/7): 'after' is Daytime. No link rank opens on 1/3.
  { id: 'eqx-bt3-boards', date: '1/3', slot: 'after', consumes: true, title: 'the boards', place: 'The Oka Boarding House · Gate', time: 'Daytime',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', 'taesang-strangers': 'Taejoon', 'kim-dad': 'Mr. Kim', akihiko: 'Akihiko', haechan: 'Haechan', jungwon: 'Jungwon' },
    scene: [
    { place: 'The Oka Boarding House · Gate', time: 'Daytime', bg: 'eqx-oka-gate', music: 'eerie' },
    // CG: eqx-boarding-up — (97E, Dec 28) the boards go up
    { cg: 'eqx-boarding-up' },
    { n: "The Group sent a van on the third, with a stack of plywood in the back and two men in gray overalls who had clearly been told nothing and had clearly decided, on the drive over, that they didn't want to be told anything either." },
    { n: "Mitsuru met them at the corner with a clipboard and a thermos and a face that made both of them stand up straighter." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "It had been her decision. She'd made it at the dining table on the second, between the New Year's leftovers and the mothers' tea, the way she made all her decisions now, without looking up: the house would be closed." },
    { n: "Not sold, not searched, not cleaned. Closed. Boarded, every opening, by daylight, finished before dark. Nobody had argued. Nobody had wanted to say out loud why the last part mattered." },
    { n: "So there were nine of them at one in the afternoon under a sky like dishwater, in the narrow street by the river with the wind coming off the water and finding every gap in every coat. Mitsuru. The two men from the Group." },
    { n: "Taejoon, who hadn't been asked and had come anyway, in the cardigan he wore under everything now." },
    { n: "Mr. Kim, who'd been asked, because he was the only person in the dorm who owned a drill and knew which end of it was which. Akihiko. Jungwon, who'd turned up at the corner at five to one with a pencil behind his ear, as if he'd been sent a memo." },
    { n: "Haechan, who'd followed Solar out of the dorm in his slippers and had to be sent back for shoes." }, // Dec 12 2026 (review) (count: eight listed plus Solar is nine)
    { n: "And Solar, because she'd lived in that kitchen more than anyone who was still alive, and because somebody had to know which door went where." },
    { n: "The gate was open. It had been open since the twenty-second. Its latch was on the street side, where it had always been, and the gate stood off the catch at the same small angle it had stood at for twelve days, as if the wind didn't touch it." },
    { s: 'kim-dad', f: 'neutral', t: "Right. Right, okay. Front first, I think. Or the back? You do the back first with a house, I think. So nothing's... so you're not boarding yourself in. Is that right? That sounds right." },
    { s: 'mitsuru', f: 'neutral', t: "Back first. Thank you, Mr. Kim." },
    { n: "He looked so pleased to have been right that Solar had to look at the persimmon over the wall for a moment." },
    { place: 'The Oka Boarding House · Garden', time: 'Daytime', bg: 'eqx-oka-garden', music: 'eerie', soft: true },
    { n: "The garden was the worst of it, so they did it first. Medicine before the meal. The grass had gone the color of old straw." },
    { n: "The persimmon tree stood bare over the wall with three fruit still on it, black, shriveled, hanging on past all reason the way they do in January. The stepping stones led across to the well." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The well was open. It had been open since the eclipse. The heavy stone cap that nobody had ever seen anyone lift lay where it had landed on the twenty-first, four meters off across the grass, split clean in two, the halves a little apart, like a plate somebody had dropped and not bothered to pick up." },
    { n: "The apron was still on the lip. White, folded once, laid over the stone edge like a towel over the side of a bath." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The two men from the Group looked at the hole in the ground and then at each other and then, very carefully, at nothing." },
    { n: "Up close the well breathed. Not a wind. A slow warm exhalation out of the dark, every half minute or so, that smelled faintly of steamed rice and something underneath it, sweetish, that Solar's body recognized before she did. Her stomach turned over. She'd been sick half the night after the tin. Her stomach remembered." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'akihiko', f: 'serious', t: "We're not putting that stone back. It took something bigger than all of us to move it. What's the plan?" },
    { s: 'mitsuru', f: 'neutral', t: "A plate. There's a steel plate in the van. It'll sit over the mouth and the Group will weld a frame to it on Wednesday." },
    { s: 'haechan', f: 'smirk', t: "Cool. A lid on the scariest hole in Japan. Wednesday. Love that for us." },
    { n: "It took Akihiko and Taejoon and both the men from the Group to walk the plate across the grass, short steps, the edges cold enough to burn through gloves, and lay it down over the mouth of the well with a long grinding clang that went down into the dark and didn't come back up. The breathing stopped.", sfx: 'clang' },
    { n: "Or it went on under the steel, where they couldn't feel it. Solar didn't know which was worse." },
    { n: "The apron was in the way. It lay over the lip where the plate had to sit, and Akihiko had reached for it, and stopped, his hand an inch off it." },
    { choose: [
      { t: "(Take the apron off the lip yourself.)", flag: 'eqx-bt-a5-apron-moved', then: [
        { n: "She did it before she could think about it. She picked it up by one corner. It was light, cotton, a kitchen apron, the strings neatly tucked; it weighed nothing; it was very slightly warm, as if somebody had taken it off a minute ago." },
        { n: "She folded it in half again and put it on the stepping stone behind her, and wiped her fingers on her coat, and then again, harder." },
        { n: "Taejoon looked at her for a long moment and then nodded, once, the nod he gave a thing that had been done properly." }
      ] },
      { t: "(Leave it. Let them set the plate round it.)", flag: 'eqx-bt-a5-apron-left', then: [
        { s: 'solar', f: 'serious', t: "Don't. Leave it. Put the plate on so it sits over it." },
        { n: "Akihiko took his hand back. They set the plate down with its edge on the folded cotton, and a white corner stuck out from under the steel like the end of a tongue.", sfx: 'thud' },
        { s: 'taesang-strangers', f: 'neutral', t: "...Good. It isn't ours to move." }
      ] }
    ] },
    { place: 'The Oka Boarding House · Kitchen', time: 'Daytime', bg: 'eqx-oka-kitchen', music: 'eerie', soft: true },
    { n: "Then the house. Window by window from the back, the way Mr. Kim had said, the drill whining and stopping and whining, the men from the Group holding each board up and Mr. Kim driving the screws with his tongue between his teeth and talking the whole time." },
    { s: 'kim-dad', f: 'happy', t: "There's a hardware shop in our town, you know. Two brothers. Forty years behind the same counter and they've never once agreed about anything. Screws. Wood. Baseball." },
    { s: 'kim-dad', f: 'sad', t: "...I hope they're all right." },
    { n: "He stopped. Then the drill whined, and he was talking again." },
    { n: "The kitchen window went dark first. Solar stood inside and watched the daylight go off the clean counter a board at a time, the way it goes off a stage." },
    { n: "The tin was still there. Round, lacquered, cranes. The lid had been put back on, on the twenty-second, very precisely, painted side up, and nobody had touched it since, and nobody touched it now." },
    { n: "Solar didn't look at it. She looked at the hooks with the pans on them from biggest to smallest and felt it there on the edge of her eye the whole time like a person in a doorway." },
    { n: "Jungwon had a sheet of paper. The Group had sent a floor plan; he'd asked for it, which surprised nobody. He was going through the house with it and his pencil, opening by opening, ticking each one as the boards went up. Window. Window. Door to the garden." },
    { n: "The small high window in the bath. He did it the way he did everything that frightened him, which was precisely, out loud, under his breath, in Korean." },
    { n: "In the passage behind the kitchen he stopped." },
    { s: 'jungwon', f: 'neutral', t: "...This isn't {!on the plan!}." },
    { n: "It was a door. A narrow one, painted the same cream as the wall, with a little brass knob gone dark." },
    { n: "Solar had walked past it a hundred times. She knew it. It was the pantry: shelves of jars, the rice sacks, a smell of dried fish and cedar. She'd fetched a hundred things out of it for a gloved hand." },
    { s: 'solar', f: 'neutral', t: "It's the pantry. It's always been there." },
    { s: 'jungwon', f: 'neutral', t: "I know. I've been in it. I'm saying it isn't on the plan. Every other door in the house is on the plan. The plan was drawn in nineteen sixty-four. There's no pantry. There's a wall." },
    { n: "He opened it. It was the pantry. Shelves, jars, rice sacks. The cedar smell. Nothing at all wrong with it except that it was there, and that the jars were all full, and that every one of them was the same white." },
    { n: "He shut it again. He looked at the plan. Then he wrote, small, in pencil, in the margin beside the wall that wasn't a door: *one more*." },
    { n: "And then he went and got a board from the stack in the hall and held it over the pantry door with both hands, and waited, and didn't look at anyone, until Mr. Kim came with the drill." },
    { s: 'kim-dad', f: 'neutral', t: "Inside? We're doing an inside one? Oh. Oh, okay. Yes. No, I think that's sensible. I think I'd want that one done too." },
    { place: 'The Oka Boarding House · Front Hall', time: 'Daytime', bg: 'eqx-oka-front-hall-boarded', music: 'eerie', soft: true },
    // BG: eqx-oka-front-hall-boarded (in, art batch 205, Nov 29) — (as eqx-oka-front-hall-day) the boarding house's front hall with every window boarded, thin lines of grey daylight round the plywood edges, forty pairs of slippers on the step facing the door.
    { n: "By four the house was dark inside. Thin gray lines of daylight round the edges of every board, like a house drawn in pencil. The slippers were still in their row on the step, forty pairs, every one of them facing the door. Nobody had moved those either." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Haechan had spent most of the afternoon holding boards for Taejoon. He hadn't been asked." },
    { n: "He'd just gone and stood at the other end of whatever Taejoon was lifting, and taken the weight before it was offered, and held it level without being told, like someone who'd held a hundred things for this man in another life, in a yard by the sea, in a house where nobody said thank you because nobody had to." },
    { n: "Taejoon hadn't said thank you either. He'd just started lifting things that took two." },
    { n: "Now Haechan was sitting on the genkan step with a mouthful of screws, which Mitsuru had told him twice to take out, sorting the rest into his palm by length." },
    { s: 'haechan', f: 'smirk', t: "Dno't lohk at me. Mr. Kim said it was the professional way." },
    { s: 'kim-dad', f: 'surprised', t: "I said it was a thing professionals do. I didn't say it was a good thing." },
    { n: "He spat them into his hand. He looked up at Solar, past the slippers, and for a second the grin went off his face and he let it stay off. Just tired. Just a boy on a step in a cold house." },
    { s: 'haechan', f: 'neutral', t: "In Incheon, before a typhoon, we'd do the shutters on the whole street. Old ladies' houses first. You'd get rice cakes after. Every single house, a rice cake." },
    { s: 'haechan', f: 'neutral', t: "...I'm not eating anything round, ever again. Just so you know. I've made a decision. Squares only." },
    { n: "She laughed. It came out wrong, too high, and he grinned at that, because it had come out at all." },
    { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate-winter-dusk', music: 'eerie' },
    { n: "The front door was last. The light was going. Mitsuru checked her watch and didn't say the time, and everybody heard her not say it." },
    { n: "Two boards across the door in an X. Mr. Kim's drill, whining. Then the gate: Taejoon closed it himself, lifted the latch onto its catch with one finger, and put a new padlock through the hasp, a heavy brass one the Group had sent, and turned the key, and put the key in his cardigan pocket and his hand over it.", sfx: 'latch' },
    { n: "One screw left in Mr. Kim's box. One last hole in the corner of the last board where the screw had stripped." },
    { choose: [
      { t: "(Ask for the drill. Do the last one yourself.)", flag: 'eqx-bt-a5-last-nail', then: [
        { n: "Mr. Kim gave it to her as if she'd asked to hold a baby, both hands, showing her where her thumb went. It bucked. She leaned on it." },
        { n: "The screw went in crooked and stuck and went in, and the board was tight to the doorframe, and the door of the Oka boarding house was shut, by her, for the first time since April, from the outside." },
        { n: "Her arm shook afterward. She put it in her pocket." }
      ] },
      { t: "(Let Mr. Kim finish it.)", then: [
        { n: "He did it carefully, with the last of the light, with his glasses pushed up on his forehead, and then stood back and looked at it with his head on one side, as he did at a finished crossword." },
        { s: 'kim-dad', f: 'happy', t: "There. That's done. That's properly done, that is." }
      ] }
    ] },
    { s: 'mitsuru', f: 'neutral', t: "Thank you. All of you. The Group will post a notice. Nobody needs to come here again." },
    { n: "They walked back up toward the bridge in a loose group, the van going ahead with its lights on. At the corner Solar looked back. She hadn't meant to. The street lamp by the gate had come on." },
    { n: "The house sat behind its wall with its windows boarded, two boards crossed on the door, and in the dusk it looked exactly like a face with its eyes shut. Not asleep. Shut. The way a child shuts its eyes and stays very still and waits for you to believe it." },
    { s: 'mitsuru', f: 'neutral', t: "It's a house.{|} It's only a house." },
    { s: 'haechan', f: 'neutral', t: "That's the most suspicious thing anyone's said all year, senpai. And I've lived with Junpei." },
    { n: "Mitsuru didn't answer. But she walked the rest of the way home on the side of the group nearest the river, between it and the rest of them, and she didn't put her clipboard away.", sfx: 'steps-snow' }
  ] },

  // ── 1/4 · the step ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-bt3-step', date: '1/4', slot: 'early', consumes: true, title: 'the step', place: 'The Oka Boarding House · Gate', time: 'Early Morning',
    cast: { solar: 'Solar', jungwon: 'Jungwon', 'taesang-strangers': 'Taejoon', mitsuru: 'Mitsuru' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Early Morning', bg: 'iwatodaidorm-livingroom-night-winter', music: 'eerie' },
    { n: "The dorm phone rang at ten to six. Solar was already awake.", sfx: 'beep' },
    { n: "She'd been awake since four, lying in the dark with the radiator ticking, counting the screws in her head; and she was on the stairs before the second ring, and so, she found when she got to the bottom, was Taejoon, standing at the phone in the dark lounge in his cardigan, not picking it up, waiting for her." },
    { n: "It was Jungwon. He walked over every morning at six to look at the dorm's doors; everyone knew; nobody had asked him to." },
    { s: 'jungwon', f: 'neutral', t: "I walked the long way this morning. By the river." },
    { s: 'jungwon', f: 'neutral', t: "You should come and see. Both of you. Bring a coat. I'll wait at the gate." },
    { s: 'solar', f: 'serious', t: "Is it bad?" },
    { s: 'jungwon', f: 'neutral', t: "No. That's what I don't like." },
    { place: 'The Oka Boarding House · Gate', time: 'Early Morning', bg: 'eqx-oka-gate-winter-dusk', music: 'eerie', soft: true },
    { n: "It was still dark when they got there, the black going gray at the top of the sky, the river loud and the lamps along it still on." },
    { n: "Jungwon was standing in the street with his hands in his coat pockets, very straight, a foot back from the wall, the way you'd stand back from a dog you didn't know." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The gate was open. Off the catch, at its small angle. The brass padlock was hanging by its shackle on the hasp, unlocked, neat, with a key in it." },
    { n: "Taejoon put his hand in his cardigan pocket and took out the key. He held it up beside the one in the lock. The same key. Same teeth, same little stamped number." },
    { n: "He looked at the two of them for a while, like two hands of cards that couldn't both have been dealt, and then put both of them in his pocket." },
    { flag: 'eqx-bt-a5-two-keys' },
    { n: "The boards were {!off!}." },
    { place: 'The Oka Boarding House · Front Hall', time: 'Early Morning', bg: 'eqx-oka-front-hall-day', music: 'eerie', soft: true },
    { n: "All of them. Every window. The two across the front door. They were on the genkan step, stacked, by size: the big sheets from the garden doors at the bottom, the long ones from the passage windows on top of those, the little square one from the bath on the very top, like a cake." },
    { n: "Every edge squared off. Not a splinter. On top of the stack there was a teacup, one of the good ones from the long table, and in it were the screws. All of them. Sorted. Long ones at the bottom, short ones on top." },
    { n: "The front door stood open behind them on the dark hall, the way a door stands open on a summer evening, to let the air through." },
    { n: "Solar didn't go in. None of them did. She could see from the step that the windows were all bare again, gray light coming in through every one; and that the slippers were in their row, forty pairs, facing the door, and that there were forty-one." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'jungwon', f: 'neutral', t: "...I counted twice. It's forty-one. I counted them in October. It was forty." },
    { s: 'solar', f: 'neutral', t: "Whose?" },
    { s: 'jungwon', f: 'neutral', t: "They're all the same. That's the point of slippers." },
    { n: "He said it in his student council voice, the flat careful register that meant his hands were shaking in his pockets. Then, lower, in Korean, quick and quiet, so that the street wouldn't follow:" },
    { s: 'jungwon', f: 'serious', t: "I've stood at a lot of doors this year. In two lives. I've never once stood at one that wanted so badly to be thanked for being open." },
    { place: 'The Oka Boarding House · Garden', time: 'Early Morning', bg: 'eqx-oka-garden-dawn', music: 'eerie', soft: true },
    { n: "Round the side, the garden. They went that far. The steel plate was off the well. It was leaning against the trunk of the persimmon tree, upright, carefully, like a tray left to dry against a wall, and on top of it, folded square, the apron." },
    { ifFlag: 'eqx-bt-a5-apron-moved', then: [
      { n: "She'd left it on a stepping stone. She knew she had. The stone was bare, and dry, the only dry stone in the frosted garden, a clean square of it where the cotton had lain." }
    ], else: [
      { n: "It had been under the plate. The plate was nowhere near the well now." },
      { n: "Somebody had lifted a sheet of steel it had taken four men to carry, and slid the apron out from under it without a crease, and folded it again, smaller, and put it on top, like a note left on a thing being returned." }
    ] },
    { n: "The well breathed. Slow, warm, rice. In the cold it came out of the mouth as a faint white plume and drifted across the garden and broke on the wall." },
    { n: "Taejoon stood at the edge of the grass and looked at all of it for a long time. Then he did something Solar had never seen him do in this world." },
    { n: "He took his cigarettes out of his cardigan pocket, the ones he didn't smoke here, the ones he only carried because they'd come from home, and lit one, with his back to the wind, and smoked half of it looking at the well, and put it out on the sole of his shoe and put the end in his pocket." },
    { s: 'taesang-strangers', f: 'neutral', t: "We don't board it again." },
    { n: "Jungwon looked at him. Solar looked at him." },
    { s: 'taesang-strangers', f: 'neutral', t: "If it wants the door open, then we know {_where the door is_}." },
    { n: "That was all. In Incheon he would have said it about a man; she'd heard him say it, or something very like it, at a kitchen table at two in the morning with the radio on low, and it had always meant the same thing, which was *let it think it's winning*." },
    { n: "Jungwon had heard it too. In the other life he'd sat at the same table. He didn't say so. He went a little pale, and took his pencil out from behind his ear, and wrote something in his notebook, and underlined it." },
    { n: "The gate was still open. Taejoon had both keys. The sky was going white over the river and somewhere up the street a shutter went up on a shop with a long rattle, ordinary, the first sound of a weekday.", sfx: 'rattle' },
    { choose: [
      { t: "(Close the gate anyway.)", flag: 'eqx-bt-a5-gate-shut', then: [
        { n: "She lifted the latch onto the catch with one finger, the way Taejoon had, and it sat there, closed, and she took her hand away.", sfx: 'latch' },
        { n: "They were at the corner when she heard it. Not a creak. A small soft click, the sound of a latch lifted carefully by someone who didn't want to wake the house. She didn't look back. Nobody did. They all heard the gate go back to its angle, and they walked on." }
      ] },
      { t: "(Leave it the way it is.)", flag: 'eqx-bt-a5-gate-open', then: [
        { n: "She left it. Off the catch, at its small angle, the way you leave a gate when you've gone out to fetch something and mean to be right back. It felt like agreeing to something. She told herself it wasn't." },
        { s: 'taesang-strangers', f: 'neutral', t: "Good." }
      ] }
    ] },
    { n: "On the way back Jungwon walked beside her, a half step behind, his notebook still out. She looked. He'd written the date, and the time, and *boards: 38*, and under it, *returned: 38*, and under that, underlined twice, in a smaller hand: *it put them back better than we did.*" },
    { place: 'Iwatodai Dorm · Lounge', time: 'Early Morning', bg: 'iwatodaidorm-livingroom-night-winter', music: 'tender', soft: true },
    { n: "Mitsuru was in the lounge when they came in, dressed, at half six, with the Group's notice for the gate printed and in a plastic sleeve on the table in front of her." },
    { n: "She looked at their faces and then, without asking anything at all, took the notice out of its sleeve and tore it in half and in half again and put the pieces in her pocket." },
    { s: 'mitsuru', f: 'neutral', t: "I'll call off Wednesday." },
    { s: 'taesang-strangers', f: 'neutral', t: "Yes." },
    { n: "He went into the kitchen and put the kettle on. He didn't give her the keys. He kept them, both of them, in his cardigan pocket, and Solar saw him all that week, at the table, on the stairs, touching the pocket through the wool now and then, to be sure of them." }
  ] },

  // ── 1/8 · third term ────────────────────────────────────────────────────────────────────────────────────────────────
  // Third term opens on Saturday 1/8. Lunch is free (1/8's ranks open after school and in the evening).
  { id: 'eqx-bt3-third', date: '1/8', slot: 'lunch', consumes: true, title: 'third term', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', yukari: 'Yukari', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', bunkichi: 'Bunkichi', haechan: 'Haechan', hanni: 'Hanni', ichijo: 'Ms. Ichijo' },
    scene: [
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', music: 'school' },
    { n: "School started again on a Saturday, which everyone agreed was a crime, and it started the way it always did, which was the worst part. The same bell. The same smell of floor wax and wet umbrellas and the radiator under the window burning dust off itself for the first time in two weeks.", sfx: 'bell' },
    { n: "The homeroom teacher with his glasses on a cord came in and opened the register on his arm and read it, surname by surname, and got to her, and said *and, ah,* and looked at the empty box for a second as if it might have filled in over the holidays, and moved on." },
    { n: "Nobody in 3-F talked about December, except once, at the start of homeroom, when somebody said it was sad about Mr. Edogawa and everybody agreed it was, and that was all." },
    { n: "Most of 3-F didn't know there was anything else to talk about. A boy at the back had been skiing. Two girls by the door had a new phone strap each, matching." },
    { n: "Somebody's grandmother had made too much ozōni and somebody else had eaten it for six days." },
    { n: "Solar sat at her desk by the window and listened to the whole room being nineteen, or eighteen, or whatever it was, so carelessly, so loudly, and felt it go over her like warm water she wasn't allowed to get into." },
    { n: "She'd thought she'd hate it. She didn't. That was its own sentence." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-bt-a5-gate-shut', then: [
      { n: "On the way to the station that morning she'd passed the end of the river street, and the boarding-house gate was standing at its small angle again, off the catch, the way it had been before she'd closed it on the fourth. She hadn't stopped. She'd known it would be." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-a5-gate-open', then: [
      { n: "On the way to the station that morning she'd passed the end of the river street, and the boarding-house gate was standing at its small angle, off the catch, exactly where she'd left it on the fourth. It felt like agreeing to something. It had felt like that on the fourth too." }
    ] },
    { ifFlag: 'dead.aigis', then: [
      { n: "Aigis's desk was by the door, where it had always been. The school hadn't taken it away. The school didn't know there was any reason to." },
      { n: "Somebody had used it over the break as a place to stack the class's returned worksheets, and the pile sat there all morning, square, on the empty wood, and at lunch Yukari got up and moved it, sheet by sheet, onto the teacher's desk, without saying anything, and sat back down, and didn't eat." }
    ], else: [
      { n: "Aigis sat by the door with her hands folded on the desk in exactly the place they'd been folded on the twenty-second of December, as if she'd never moved them, and answered the register in a voice so normal it made the girl beside her jump." }
    ] },
    { n: "Third period was meant to be Mr. Edogawa's. Everybody in the building knew that. The timetable on the noticeboard still had his name on it, in the old printing, and somebody had stuck a small typed label over it: *Ms. Ichijo (cover)*." },
    // BG: eqx-occult-room-winter (in, art batch 205, Nov 29: from "She did it in Mr. Edogawa's room" to lunch) — Gekkoukan's occult classroom in January daylight: a skull on a shelf, a sun-faded pentagram poster, a stack of old brown books on the windowsill with the top one face down and open; desks in rows, nobody in them.
    { bg: 'eqx-occult-room-winter', soft: true },
    { n: "Ms. Ichijo was the young teacher from the first-year corridor who'd covered for him in November and handed out his last paper in December, in a navy suit she kept straightening, and she was kind, and nobody had told her anything, and she taught them the circulatory system from the textbook for fifty minutes with real enthusiasm." },
    { s: 'ichijo', f: 'happy', t: "Out through the arteries, all the way to your fingertips, and back again by the veins. It never stops going round. Isn't that marvelous?" },
    { n: "She did it in Mr. Edogawa's room, because the timetable said so. His things were still in it. The skull on the shelf. The pentagram poster gone pale at the edges with sun." },
    { n: "The stack of brown books on the windowsill, the topmost one still open, face down, at the page he'd been reading, as if he'd gone to make tea." },
    { n: "Ms. Ichijo didn't touch any of it. Solar watched her, all lesson, walk round the edges of his things as if he were asleep in the room. She didn't know why she was doing it. Her body did." },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', music: 'school', soft: true },
    { n: "At lunch they pushed four desks together by the window, the way they'd done since April, the way they'd done in another year before that." },
    { n: "Hanni and Hyein dragged two more onto the end without asking, as they had since the middle of April, and Minji sat sideways on Hyein's chair with her knees up and her bento balanced on them, and nobody had to say whose seat was whose anymore." },
    { n: "Junpei had a convenience-store bento and a new pair of headphones round his neck that he hadn't mentioned and that Yukari had clearly bought him." },
    { n: "He was making jokes again. Smaller ones. He'd stopped for three days after the tin, the longest anybody had ever heard him go, and when he'd started again it was carefully, like someone walking on a leg they weren't sure had healed." },
    { s: 'junpei', f: 'neutral', t: "So, real talk. Third term. Final stretch. Who's crying at graduation? I'm opening a book. I've got Fuuka at two to one, Yuka-tan at evens, myself at, like, a thousand to one, because I'm a rock. I'm a rock, Yukari. Don't look at me like that." },
    { s: 'yukari', f: 'neutral', t: "You cried at the end of a dog food advert on Thursday." },
    { s: 'junpei', f: 'serious', t: "That dog was going home, Yukari. To his family. After a long journey. You don't get to use that against me." },
    { s: 'hanni', f: 'neutral', t: "Put me down at evens too. I cried at the same advert. Hyein cried at the dog's little bowl." },
    { n: "Fuuka laughed, a little, and then didn't, and Solar saw her look down at the floor. Not at her lunch. At the floor itself, the scuffed lino between the desk legs, as if there were something on it." },
    { s: 'solar', f: 'neutral', t: "Fuuka?" },
    { s: 'fuuka', f: 'neutral', t: "...Sorry. It's nothing. It's just. I can hear it from here now. In the daytime. I couldn't before." },
    { s: 'fuuka', f: 'sad', t: "Not hear it. That's the wrong word. Like when you're in a building and somebody's running a bath three floors down, and you can't hear the water, but you know. The pipes know. It's like that. Through the floor. All the time, since the holidays." },
    { n: "Nobody said *the Well*. In 3-F at lunch with the radiator ticking and the boy at the back describing his skiing in a loud voice, nobody needed to." },
    { s: 'junpei', f: 'neutral', t: "...Is it, like.{|} Running a bath for anyone in particular?" },
    { s: 'fuuka', f: 'sad', t: "I don't know. I don't know who it's for. That's what I don't like." },
    { n: "Junpei put his chopsticks down on the lid of his bento, side by side, very neatly, and looked at them, and didn't make the joke. Solar watched him not make it. You could see it go past behind his face like a train not stopping.", sfx: 'set-down' },
    { place: 'Gekkoukan High · Front Gate', time: 'Lunchtime', bg: 'gekkoukanhigh-winter', music: 'tender', soft: true },
    { n: "She went out to the gate at the end of lunch for no reason. To get air. To stand somewhere that didn't have a floor over anything." },
    { n: "There was an old man standing by the persimmon tree." },
    { n: "The tree by the school gate. It had been there as long as she'd been at Gekkoukan, in either year; she'd walked past it four hundred times without looking. In January it was nothing, a gray knot of bare branches over the railings, a few black fruit left at the very top for the birds." },
    { n: "He was standing under it with his hands behind his back in a good dark coat, the coat a man wears to a temple, looking up into the branches, smiling." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "She knew him. Round glasses. The bookshop at the bottom of the strip. Bunkichi." },
    { ifJob: { bookworms: 1 }, then: [
      { n: "She'd been up his ladder with a duster this year, and it hadn't helped. He'd sat at the corner of the long table in September, nearest the garden, and passed her the pickles, and not known her from anyone." }
    ], else: [
      { n: "He'd sat at the corner of the long table in September, nearest the garden, and passed her the pickles, and not remembered her, the way nobody in the town remembered her." }
    ] },
    { n: "And Mrs. Oka had leaned over his shoulder with the teapot and asked him, kindly, to stay one more day." },
    { n: "He turned and saw her and his face lit up with the whole of itself." },
    { s: 'bunkichi', f: 'happy', t: "Ah. The girl from the dinner. The one who helped with the plates. Isn't that funny. I was just thinking about that table." },
    { s: 'bunkichi', f: 'neutral', t: "It looks like nothing, doesn't it. This old thing. In January. You'd think it was dead. It always comes back. Every year, you'd think it, and it always comes back." },
    { choose: [
      { t: "(Stand with him a minute and look up at it.)", flag: 'eqx-bt-a5-gate-stood', then: [
        { n: "She stood with him. Two people at a school gate in the cold, looking up into a bare tree. The bell would go in a minute. She didn't care. He didn't say anything else and she didn't either, and after a while she understood he wasn't looking at the branches at all." },
        { n: "He was looking at the gaps between them, at the white sky, like a man looking up at a window in case somebody came to it." }
      ] },
      { t: "Are you waiting for someone?", flag: 'eqx-bt-a5-gate-asked', then: [
        { s: 'bunkichi', f: 'neutral', t: "Hm? Oh. Always, dear. Always. It's a habit, at my age. You'd be surprised who turns up, if you wait long enough." },
        { s: 'bunkichi', f: 'neutral', t: "My wife says I've been in a terrible good mood all week. She doesn't like it. Forty years she's had me miserable. She doesn't know what to do with me." },
        { n: "He laughed, delighted with himself, a small dry old man's laugh, and the sound of it in the cold went all down her back." }
      ] },
      { t: "(Go back in. The bell's going.)", flag: 'eqx-bt-a5-gate-left', then: [
        { n: "She bowed, a little, and he bowed back, a little, and she went in. At the door of the entrance hall she looked back." },
        { n: "He was still there, under the tree, with his hands behind his back, smiling up into the branches; and he stayed there, she found out later, until the end of the afternoon, when the caretaker asked him gently if he was all right and he said he'd never been better." }
      ] }
    ] },
    { place: 'Gekkoukan High · Stairwell', time: 'Lunchtime', bg: 'gekkoukan-stairwell', music: 'tender', soft: true },
    { n: "Haechan was on the stairs to the roof when she came back up, sitting on the top step with his lunch, the door behind him propped with his shoe. He'd seen. You could see the whole front gate from the roof." },
    { s: 'haechan', f: 'smirk', t: "Who's your boyfriend. He's very handsome. Bit old for you. Good coat." },
    { s: 'solar', f: 'neutral', t: "He's from the bookshop. On the strip." },
    { n: "Haechan's face changed. Not much. He looked past her down the stairwell, toward the windows that faced the gate." },
    { s: 'haechan', f: 'neutral', t: "...He was at the table. In September. The night we all went. He had the seat by the garden. She stood behind him the whole time with the teapot." }, // Dec 12 2026 (review) (his dinner was 9/11)
    { s: 'haechan', f: 'neutral', t: "I remember because she kept topping him up and he never drank any of it. He just kept saying thank you." },
    { n: "The bell went. He didn't move for a second. Then he got up and took his shoe out of the door and let it swing shut on the roof, and came down the stairs past her, and on the way bumped her shoulder with his, once, softly, which in his language meant about nine different things, and one of them was *I saw it too*.", sfx: 'bell' }
  ] },

  // ── 1/14 · the second cup ───────────────────────────────────────────────────────────────────────────────────────────
  // Friday after school; no rank opens in this slot on 1/14.
  { id: 'eqx-bt3-bookworms', date: '1/14', slot: 'after', consumes: true, title: 'the second cup', place: 'Iwatodai Strip · Bookworms', time: 'After School',
    cast: { solar: 'Solar', yunjin: 'Yunjin', bunkichi: 'Bunkichi', mitsuko: 'Mitsuko' },
    scene: [
    { place: 'Iwatodai Strip', time: 'After School', bg: 'shopping-street', music: 'tender' },
    { n: "Yunjin walked her home from school on Fridays now. Nobody had arranged it. Mitsuru's rule was six, always six, nobody anywhere in fewer than six, and on Fridays the rule had a hole in it between the school gate and the strip where the others peeled off to the station and the guesthouse, and Yunjin had started turning up in it." },
    { n: "Leaning on the railing by the gate in her long black coat over the uniform, with her hands in her pockets, as if her own class hadn't let out twenty minutes before Solar's and she just happened to still be there, every Friday, at exactly ten past four." },
    { n: "She kept her hands in her pockets a lot now. Since December her palms had been doing something nobody could explain: a fine red grit came up in the lines of them, like brick dust, like dried field, and she washed it off at every sink she passed and it came back. It didn't hurt, she said. It just felt like holding something." },
    { s: 'yunjin', f: 'neutral', t: "We're being waved at. Don't look. Okay, look. Old lady. Bookshop. She's waving at you like you owe her money." },
    { n: "It was Mitsuko. Standing in the open door of Bookworms in her apron and cardigan with her hair in its bun, beckoning them across the strip with one small fierce hand." },
    { ifJob: { bookworms: 1 }, then: [
      { s: 'mitsuko', f: 'neutral', t: "You. Yes, you. Our top shelf. And the tall one, from that woman's table in the summer. You carried the plates, the pair of you." }
    ], else: [
      { s: 'mitsuko', f: 'neutral', t: "You. Yes, you. You were at that woman's table in the summer. You and the tall one. You carried the plates." }
    ] },
    { s: 'mitsuko', f: 'neutral', t: "I need boxes brought down from the back. Heavy ones. He's no use this week. Come in, come in, you're letting the cold in." },
    { place: 'Iwatodai Strip · Bookworms', time: 'After School', bg: 'bookworms-inside', music: 'tender', soft: true },
    { n: "Inside, it smelled the way it always had, which hit Solar under the ribs before she was through the door. Paper and dust and old glue and the paraffin heater ticking in the corner, the smell of a hundred thousand pages nobody had turned in years." },
    { ifJob: { bookworms: 1 }, then: [
      { n: "Last year she'd come in here on wet afternoons and bought paperbacks she didn't read and listened to two old people bicker about where things went, and they'd talked about their son, and she'd been somebody they knew." },
      { n: "This year she was the girl who did the top shelf, on the days he could keep hold of that much. It wasn't the same thing. She'd got used to it, the way you get used to a tooth." }
    ], else: [
      { n: "Last year she'd come in here on wet afternoons and bought paperbacks she didn't read and listened to two old people bicker about where things went, and they'd talked about their son, and she'd been somebody they knew." },
      { n: "This year they didn't know her. Nobody in the town did. She'd got used to it, the way you get used to a tooth." }
    ] },
    { n: "Bunkichi was by the door, rearranging the shelf of cheap paperbacks in the window. Taking them out, one at a time, looking at the covers, putting them back. He was humming." },
    { n: "Yunjin stopped {~dead~} on the mat." },
    { n: "Solar heard it a second later. It wasn't any tune you'd know. It went down where you expected it to go up, and stopped in the middle as if someone had put a hand over its mouth, and started again." },
    { n: "She'd heard it in the shaft in April with her face in the dark. She'd heard it in a kitchen in May with the radio off. She'd heard it, in December, coming up through a field." },
    { n: "He was humming it over the paperbacks, softly, perfectly, like something known since childhood." },
    { s: 'bunkichi', f: 'happy', t: "Ah! The girl from the dinner. And the tall one. Well, well. Come in. There's tea. There's always tea." },
    { n: "There was. On the counter by the till, two cups on two saucers, poured. One in front of his stool, half drunk, steaming. The other across the counter from it, in front of nobody, full to the brim, a skin on it.", sfx: 'clink' },
    { n: "Gone cold a long time ago. Next to it, a second saucer with a sweet on it, untouched, a little pale square of something dusted white." },
    { n: "Solar's whole body went cold from the neck down. She made herself look at the sweet properly. Square. Yōkan. Bean paste. Not rice. She let her breath out through her nose, slowly, so nobody heard." },
    { s: 'mitsuko', f: 'neutral', t: "Every day this week. He pours two. I tip one away at night and in the morning there's two again. Don't encourage him." },
    { s: 'bunkichi', f: 'neutral', t: "She thinks I've gone soft in the head. Forty years she's been waiting for it. Now it's finally happened she doesn't care for it." },
    { n: "He beamed at his wife. She glared back at him with such ordinary married fury that Solar almost laughed, and didn't." },
    { place: 'Iwatodai Strip · Bookworms', time: 'After School', bg: 'bookworms-inside', music: 'tender', soft: true },
    { n: "The boxes were in the back room, heavy, full of old school textbooks from a library that had closed. Yunjin carried two at once and wouldn't let Solar take either." },
    { s: 'solar', f: 'neutral', t: "Give me one." },
    { s: 'yunjin', f: 'smirk', t: "And watch you drop it on your foot? Walk, Sol. Get the door." },
    { n: "They stacked them under the stairs while Mitsuko told them where, and told them again, and then, at the bottom of the stairs, with the boxes done, said in a lower voice, not looking at the shop door:" },
    { s: 'mitsuko', f: 'neutral', t: "He goes out. Every evening. At six. Puts his good coat on, the temple coat, and says he's only going round the corner. To see someone off, he says. Comes back at half seven with his hands like ice and his face like a boy's." },
    { s: 'mitsuko', f: 'neutral', t: "I followed him on Tuesday. Down to the river. To her gate. The house is empty, I know it's empty, everybody knows it's empty. He stood at the gate for an hour and a half. With his hat in his hands. Like he was waiting to be let in for supper." },
    { s: 'mitsuko', f: 'neutral', t: "I said no to that woman every time she asked me anything. Every single time. He used to say it drove him mad. I'd say it again. I'd say it to her face." },
    { n: "She looked at Solar for a long moment, a sharp old woman's look that went straight through a coat." },
    { s: 'mitsuko', f: 'neutral', t: "You know something. You young ones from the dorm. You all walk about like you know something. I'm not asking you what. I'm too old to be told things I can't do anything about." },
    { n: "Solar opened her mouth. Nothing came out of it that she could have said in a bookshop on a Friday to a woman in a cardigan. She shut it again. Mitsuko nodded, as if that were an answer, and went back through to the front." },
    { n: "Yunjin had her hands out of her pockets. She was looking at them. In the dim back room, under the bare bulb, the lines of both palms had filled up red, as if she'd been gripping a fistful of earth. She closed them. She opened them. It was still there." },
    { s: 'yunjin', f: 'neutral', t: "...They do this. When somebody's walking somewhere I can't walk with them." },
    { s: 'solar', f: 'serious', t: "Since when?" },
    { s: 'yunjin', f: 'neutral', t: "Since the tin. It's her thing, I think. Bari's. She walks the ones who are going. I just get the dirt." },
    { s: 'yunjin', f: 'sad', t: "It's never been this bad in a room with only two old people in it." },
    { place: 'Iwatodai Strip · Bookworms', time: 'After School', bg: 'bookworms-inside', music: 'tender', soft: true },
    { n: "At the front Bunkichi had a book in his hands. He held it out to Solar across the counter, over the two cups, with both hands, like something that had already been decided." },
    { n: "It was old. Clothbound, green, the spine gone soft. *Fruit Trees of the Kantō Plain*, 1971, a government printing. A slip of something stuck out of the top: a leaf, pressed flat and brown and fine as paper, a persimmon leaf, the veins standing up in it like the back of an old hand." },
    { s: 'bunkichi', f: 'neutral', t: "For you. Nobody's bought it in thirty years. It's a good book. Very thorough. You've the look of somebody who'll be planting something, one day. Somewhere. You never know." },
    { choose: [
      { t: "(Take it. Thank him.)", flag: 'eqx-bt-a5-tree-book', then: [
        { n: "She took it with both hands, the way he'd given it, and bowed over it." },
        { s: 'solar', f: 'tender', t: "Thank you. I'll take care of it." },
        { n: "He waved the thanks away like a fly. The book was heavier than it looked. The leaf in it made a tiny dry sound when it moved, a sound like somebody saying *shh*." }
      ] },
      { t: "(Pay for it anyway. Leave the coins on the counter.)", flag: ['eqx-bt-a5-tree-book', 'eqx-bt-a5-tree-book-paid'], then: [
        { n: "She put three hundred yen on the counter beside the cold cup, because the pencil on the flyleaf said three hundred and because she didn't want to be given anything this winter that she hadn't paid for.", sfx: 'coins' },
        { n: "He looked at the coins and laughed, and pushed them across to his wife, and his wife put them in the till with a snap and gave Solar a look that was almost approval." },
        { s: 'mitsuko', f: 'neutral', t: "Good. Somebody in this town with sense." }
      ] },
      { t: "Who's the other cup for?", flag: ['eqx-bt-a5-tree-book', 'eqx-bt-a5-second-cup'], then: [
        { n: "He put the book into her hands anyway. Then he looked at the cold cup across from him, as if he'd only just noticed it, and smiled at it the way you'd smile at someone you were very fond of who was late again." },
        { s: 'bunkichi', f: 'neutral', t: "Oh, that's for whoever comes in, dear. You never know who might come to the door. On a night like this." },
        { n: "It wasn't night. It was twenty to five in the afternoon. And they were her words. Solar had heard them in September across a long table, in a warm voice over a teapot, said to this man, kindly, while he said thank you and didn't drink." },
        { n: "He was saying them now as if they were his own. He didn't know he was doing it." } // Dec 12 2026 (review) (his dinner was 9/11)
      ] }
    ] },
    { place: 'Iwatodai Strip', time: 'After School', bg: 'shopping-street', music: 'eerie', soft: true },
    { n: "Outside, the strip was going blue. The shops' lights coming on one by one up the hill." },
    { n: "Yunjin had put her hands back in her pockets and was walking very close to Solar's left side, the way she always walked, the way she'd walked through three lives, with a shoulder's width between them that was somehow less than nothing." },
    { s: 'yunjin', f: 'neutral', t: "He's walking the wrong way, Sol. I don't know how else to say it. Everybody else on this street is going home. He's walking the other way, and he's happy about it." },
    { s: 'solar', f: 'neutral', t: "I know." },
    { s: 'yunjin', f: 'neutral', t: "...Yeah. You always know.{|} That's the bit I hate." },
    { n: "At the corner she looked back. Through the window of Bookworms, past the paperbacks, Bunkichi was on his stool by the till. He'd picked up his own cup. He was holding it up, a little, toward the full cold one across the counter, a toast to someone across a room. Then he drank." },
    { n: "Somewhere in the back of her throat Solar could still hear the tune. She hummed none of it, all the way home, with her mouth shut, and it went on anyway." }
  ] },

  // ── 1/16 · Sunday supper ────────────────────────────────────────────────────────────────────────────────────────────
  // Four days before The Kept. Colour only: the people whose ask was given yes (or who Solar asked) are lovely tonight, in the way
  // Bunkichi is lovely. Reads the same conditions story-act5.js 1/20 uses to decide who is kept; decides nothing itself.
  { id: 'eqx-bt3-smiling', date: '1/16', slot: 'evening', consumes: true, title: 'sunday supper', place: 'Iwatodai Dorm · Dining Room', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', minji: 'Minji', jihoon: 'Jihoon', jungwon: 'Jungwon', akihiko: 'Akihiko', junpei: 'Junpei', yukari: 'Yukari', ken: 'Ken', shinjiro: 'Shinjiro', 'miyeon-strangers': 'Miseon', 'kim-mom': 'Mrs. Kim', 'solji-runners': 'Solji', 'kim-dad': 'Mr. Kim', mark: 'Mark', cherry: 'Cherry' },
    scene: [
    { place: 'Iwatodai Dorm · Front', time: 'Evening', bg: 'iwatodaidorm-front-winter', music: 'tender' },
    { n: "On Sundays everyone came to the dorm. That had started in December too, after the tin, without anyone deciding it." },
    { n: "The guesthouse emptied up the hill at five and came down in a long straggle in borrowed coats with things in tupperware." },
    { n: "The dining table got pulled out to its full length and the lounge table got pushed up against the end of it, and two benches came up from the laundry room, and there were never quite enough chairs, and nobody minded, because the point was the number." },
    { n: "Solar was coming back from the konbini with the second bag of rice when she saw them." },
    { n: "Three people, separately, on the other side of the street, walking the other way. Down the hill. Toward the river. A woman in a flower-shop apron under her coat. A man she half knew from the bathhouse, who'd stopped coming in November. The old grandmother who sold tissues by the station." },
    { n: "They didn't know each other. They weren't together. They were walking at exactly the same pace, the unhurried pace of people who know they'll be on time, and they were all smiling the same small private smile, the smile of someone who's been told something nice and is keeping it till they get home." },
    { n: "It was {!ten to six!}." },
    { n: "She stood on the dorm step with the rice in her arms and watched them go round the corner one after another, and didn't call out, because there was nothing to call." },
    { n: "Then Koromaru pushed the door open from inside with his nose and looked at her, and at the street, and made a low sound in his chest, the thin one she'd heard from him once before, at the lounge window in December, and she went in.", sfx: 'door-open' },
    { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom-night', music: 'dorm', soft: true },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Miseon cooked on Sundays now. She'd taken it over in December without a word, the way she took over most things, and Ken was her second, standing on the step stool with his sleeves rolled." },
      { n: "Between them they made enough rice and soup and fried things for the whole house and never once looked at the place at the end of the counter where the big pot used to sit on Sundays, the one only one person had ever been allowed to stir." } // Dec 13 2026 (Kat's answers) (head count loosened)
    ], else: [
      { n: "Shinjiro cooked on Sundays. His right hand still didn't do everything he told it to, so Ken was his right hand, on the step stool with his sleeves rolled." },
      { n: "Miseon was in the corner of the kitchen doing something to a fish that nobody was allowed to ask about, and the two of them, Shinjiro and Miseon, communicated entirely by pointing, and it was the most efficient kitchen in Japan." },
      { s: 'shinjiro', f: 'neutral', t: "Sit down. All of you. Sit. You're makin' the room hot standin' in it." }
    ] },
    { n: "Forty-odd people at one long run of tables. Three languages and a dog. The fathers at one end arguing gently about baseball with Akihiko as referee." },
    { n: "The mothers at the other with their backs to the wall, Solji with the lamp turned toward her, Mrs. Kim in the middle, Miseon in the corner where she could see the door." },
    { n: "The girls from the guesthouse in a row on the bench. Junpei explaining to Mr. Kim, with chopsticks, the infield fly rule. Steam. Noise. The window running with it." },
    { s: 'junpei', f: 'neutral', t: "So the ball's up. Right? This bit of rice is the ball. And the umpire goes, infield fly, batter's out." },
    { s: 'kim-dad', f: 'serious', t: "But nobody has caught it." },
    { s: 'junpei', f: 'happy', t: "Nobody has to! That's the beauty of it!" },
    { s: 'kim-dad', f: 'neutral', t: "...That does not seem fair to the rice." },
    { n: "It should have been the best room in the world. Some nights it was. Tonight Solar sat in it with her bowl going cold and her face doing the right things and watched." },
    { n: "She didn't mean to. It was the walkers in the street. She'd seen the smile now. Once you'd seen it you couldn't stop finding it." },
    // The ones whose ask was given (or who Solar asked). Any number of these can play; none plays on a save with no such yes.
    { ifChoice: { 'asks.cherry': 'yes' }, then: [
      { n: "Cherry had brought a tray of bread from the bakery and was going round the table with it, all the way round, every single person, tearing off pieces with her fingers and putting them on people's plates without asking, humming." },
      { s: 'jihoon', f: 'smirk', t: "That's the heel. You gave me the heel on purpose." },
      { s: 'cherry', f: 'happy', t: "Did I? Here. Have the middle." },
      { n: "She tore him the middle. She didn't argue with anyone all night. Not once. He tried again, out of habit, and then stopped and looked at her and didn't try a third time." }
    ] },
    { ifChoice: { 'asks.chaewon': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-chaewon' }], else: [{ ifFlag: 'eqx-asked-chaewon', then: [{ flag: 'eqx-bt-a5-smile-chaewon' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-chaewon', then: [
      { n: "Chaewon, who counted everything, who knew to the minute when the guesthouse girls had to leave, had stopped looking at her watch. She'd taken it off." },
      { n: "It was lying on the table by her bowl, face down, and she was listening to Mrs. Kim talk about Nana with her chin in her hand, as if she had all the time in the world." }
    ] },
    { ifChoice: { 'asks.sakura': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-sakura' }], else: [{ ifFlag: 'eqx-asked-sakura', then: [{ flag: 'eqx-bt-a5-smile-sakura' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-sakura', then: [
      { n: "Sakura sat with her head a little on one side, the way she sat in a room that wasn't hers, listening to everything." },
      { n: "Except that tonight she wasn't working out what to say back. She was just listening. Smiling. Like there was a tune under the noise only she could hear, and it was a good one." }
    ] },
    { ifChoice: { 'asks.kazuha': 'yes' }, then: [
      { n: "Kazuha, who had never in her life sat without her back straight, had her elbows on the table. Her shoulders were down. She'd taken her hair out of its bun. She looked about fifteen, and about a hundred, and completely at rest, and she ate two bowls of rice, slowly, with her eyes half closed." }
    ] },
    { ifChoice: { 'asks.eunchae': 'yes' }, then: [
      { n: "Eunchae was humming. Under the talk, so quietly you'd only hear it if you were next to her. Solar was two seats away and she heard it, and her chopsticks stopped on the way to her mouth, because she knew the tune. It went down where you expected it to go up." }
    ] },
    { ifChoice: { 'asks.mark': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-mark' }], else: [{ ifFlag: 'eqx-asked-mark', then: [{ flag: 'eqx-bt-a5-smile-mark' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-mark', then: [
      { n: "Mark had his coat on. In the hottest room in the building, at the table, with steam on the windows, his coat buttoned all the way to the top." },
      { s: 'hyein', f: 'neutral', t: "Mark. Are you cold?" },
      { n: "He looked down at himself as if he hadn't noticed, and smiled at her, the easy, unworried smile he hadn't worn since Syracuse." },
      { s: 'mark', f: 'happy', t: "I like to be ready." }
    ] },
    { ifChoice: { 'asks.yunjin': 'yes' }, then: [
      { n: "Yunjin gave away her dessert. Then Ken's, which he'd given her. Then she got up and did the dishes, all of them, alone, singing under her breath in a voice like gravel in honey, and when Hanni went in to help she sent her out again with a hand on her back so gentle that Hanni came out looking as if she'd been slapped." }
    ] },
    { ifChoice: { 'asks.hyein': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-hyein' }], else: [{ ifFlag: 'eqx-asked-hyein', then: [{ flag: 'eqx-bt-a5-smile-hyein' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-hyein', then: [
      { n: "Hyein ate everything on her plate. Since the tin she hadn't eaten a single thing she hadn't watched being made, start to finish, standing at the stove with her arms folded; she'd taken the dorm's food apart with her eyes for three weeks the way she took apart a seam." },
      { n: "Tonight she ate whatever was put in front of her, easily, the way a child eats, and smiled, and held her bowl out for more without asking what was in it. It should have been the best thing at the table. Hanni stared at her across it with her own chopsticks forgotten in her fist." }
    ] },
    { ifChoice: { 'asks.hanni': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-hanni' }], else: [{ ifFlag: 'eqx-asked-hanni', then: [{ flag: 'eqx-bt-a5-smile-hanni' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-hanni', then: [
      { n: "Hanni hadn't done the rota. She'd done the rota every night since April, the midnight list on her clipboard, who was up, who was checking the doors. Tonight it said nothing. She hadn't filled it in. When Solar caught her eye down the table she smiled, wide and soft." },
      { s: 'hanni', f: 'happy', t: "I'm sleeping in tonight. All night. The whole way through. Isn't that nice?" }
    ] },
    { ifChoice: { 'asks.jihoon': 'yes' }, then: [{ flag: 'eqx-bt-a5-smile-jihoon' }], else: [{ ifFlag: 'eqx-asked-jihoon', then: [{ flag: 'eqx-bt-a5-smile-jihoon' }] }] },
    { ifFlag: 'eqx-bt-a5-smile-jihoon', then: [
      { n: "Jihoon wasn't performing. That was how she knew. He was always performing, a little, at a table: the angle of his face, the joke timed for whoever'd laugh at it." },
      { n: "Tonight he sat at the end of the bench with his head tipped back against the wall and his eyes half shut, and when Junpei said something stupid in his direction he didn't even look, just smiled at the ceiling, the smile of somebody nobody was watching." }
    ] },
    { ifChoice: { 'asks.minji': 'yes' }, then: [
      { n: "Minji's camera was on the windowsill behind her. Off. The lens cap on. She hadn't touched it all night. The whole house at one table, the best shot of the winter, steam and lamplight, and she'd let it go by, and when Solar looked at her she only smiled." },
      { s: 'minji', f: 'happy', t: "Some things don't need keeping." }
    ] },
    { ifCount: { of: ['eqx-bt-a5-smile-chaewon', 'eqx-bt-a5-smile-sakura', 'eqx-bt-a5-smile-mark', 'eqx-bt-a5-smile-hyein', 'eqx-bt-a5-smile-hanni', 'eqx-bt-a5-smile-jihoon'], min: 1 }, then: [], else: [
      { ifChoice: { 'asks.cherry': 'yes' }, else: [{ ifChoice: { 'asks.kazuha': 'yes' }, else: [{ ifChoice: { 'asks.eunchae': 'yes' }, else: [{ ifChoice: { 'asks.yunjin': 'yes' }, else: [{ ifChoice: { 'asks.minji': 'yes' }, else: [
        // Nobody at the table said yes to anything: the smile is only out there.
        { n: "She went round the whole table with her eyes, face by face, twice, counting heads on a school trip. Tired faces. Cross ones. Junpei mid-sentence. The mothers' still ones. Nobody at this table was smiling like that. Not one." },
        { n: "It should have felt like relief. It did, for about a second. Then she thought of the woman in the flower-shop apron going round the corner at ten to six, and the bathhouse man, and the grandmother with her tissues, and how many other people in the town she hadn't seen, walking the other way tonight, alone, pleased, with nobody at any table counting them." }
      ] }] }] }] }] }
    ] },
    { n: "The noise went on round her. Somebody knocked over a cup. Akihiko caught it. The fathers cheered him.", sfx: 'clink' },
    { n: "Haechan was beside her on the bench. He hadn't said anything for a while." },
    { n: "Under the table, where nobody could see, he'd put his knee against hers and left it there, and when she looked at him, finally, he was already looking at her, and then down the table, and then back, and she understood he'd been doing the same thing she had, all night, face by face, counting." },
    { s: 'haechan', f: 'neutral', t: "...Yeah. I know. Eat your soup. You're doing the face." },
    { s: 'solar', f: 'neutral', t: "What face?" },
    { s: 'haechan', f: 'neutral', t: "The one you do at parties when you've clocked something and you're deciding whether to ruin the party. Eat your soup. Decide after." },
    { choose: [
      { t: "(Eat your soup. Say nothing tonight.)", flag: 'eqx-bt-a5-supper-quiet', then: [
        { n: "She ate her soup. It had gone cold. She ate it anyway, all of it. Down the table Junpei got to the end of the infield fly rule." },
        { s: 'kim-dad', f: 'surprised', t: "So it's out?" },
        { n: "The whole end of the table groaned, and she laughed, and she kept her face right the whole rest of the night, the way she always did, the way she could do at any table in any world for as long as anyone needed. That was the trick. That had always been the trick." },
        { n: "Under the table Haechan's knee didn't move." }
      ] },
      { t: "(After supper, find Mitsuru. Tell her what you saw in the street.)", flag: 'eqx-bt-a5-supper-told', then: [
        { n: "She found her in the command room at nine, alone, with the lights off and the monitors on, the way Mitsuru sat most nights now." },
        { s: 'solar', f: 'serious', t: "Three of them. Ten to six, going down the hill toward the river. They didn't know each other. They were all smiling the same way." },
        { n: "She didn't tell her about the table. She didn't know how to say it about people sitting in the next room without it becoming true." },
        { s: 'mitsuru', f: 'neutral', t: "...The river. At six.{|} Toward her gate." },
        { s: 'mitsuru', f: 'serious', t: "I've had the Group's people count them since the twenty-second. Eleven, the first night. Thirty-four last night. They stand at the gate until half seven and then they go home and they don't remember going. Nobody's been hurt. That's what the report says. Nobody's been hurt." },
        { n: "She said it like a line off a form she didn't believe. Then she wrote the time on a sticky note and put it on the edge of the monitor, beside eleven others, and didn't take it down.", sfx: 'scratch' }
      ] },
      { t: "(Get up and squeeze in on the bench next to someone you were watching.)", flag: 'eqx-bt-a5-supper-sat', then: [
        { n: "She picked up her bowl and went and squeezed in, and they shifted up for her without a word, the way everybody shifted up on Sundays, and she sat with her shoulder against theirs for the rest of the meal, saying nothing important, eating, close enough to feel them breathe." },
        { n: "It didn't change anything. She knew it didn't. It was the only thing at the table she could do that wasn't asking for something, and she did it." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-front-night', music: 'eerie', soft: true },
    { n: "Later, after everyone had gone back up the hill in their straggle with the empty tupperware, Solar came down for water and found Koromaru in the front hall.", sfx: 'steps-wood' },
    { n: "Not across the door, where he'd slept every night since April. He'd moved. He was lying in the middle of the hall, at the foot of the stairs, with his chin on his paws and his eyes open, facing up the stairwell into the dark, where the rooms were; and when she said his name softly he didn't lift his head." },
    { n: "He just thumped his tail once on the boards, to say he'd heard her, and went on watching the stairs." }
  ] },

  // ── 1/24 · the one it gave back ─────────────────────────────────────────────────────────────────────────────────────
  // Monday after school; 1/24's rank is in the evening. Bunkichi always dies on 1/20 and is the one body carried up.
  { id: 'eqx-bt3-funeral', date: '1/24', slot: 'after', consumes: true, title: 'the one it gave back', place: 'Iwatodai · Temple', time: 'After School',
    cast: { solar: 'Solar', mitsuko: 'Mitsuko', akihiko: 'Akihiko', ken: 'Ken', mitsuru: 'Mitsuru', yunjin: 'Yunjin', haechan: 'Haechan' },
    scene: [
    { place: 'Iwatodai · Temple', time: 'After School', bg: 'eqx-funeral-hall', music: 'tender' },
    { n: "Bunkichi was the only one they'd been able to bring up, so Bunkichi was the only one with a body to burn." },
    { n: "The funeral was at the small temple behind the strip, on the Monday, at four, because Mitsuko had wanted it done before dark and the monks had not argued with her, because nobody had argued with Mitsuko in forty years and survived. Mitsuru had paid for it." },
    { n: "Mitsuko had let her, as she'd have let a stray cat sit on the step, without looking at it. She'd known who Mitsuru was. Everyone in the town knew the name. She'd said only, *you'll want a receipt, I expect*, and Mitsuru had said *no*, and that had been the whole negotiation." }, // Dec 13 2026 (Kat's answers) (at four: after school on a Monday, still before dark)
    { n: "There weren't many people. There should have been. A man who'd kept a bookshop on the same street for forty years should have filled a room." },
    { n: "But the people who'd have come were the ones who walked down to the river at six every night, and some of those weren't walking anywhere anymore, and the rest didn't remember him from one evening to the next." },
    { n: "So it was Mitsuko, and her sister from Kawasaki, and a man from the shop next door, and the dorm. Solar, Akihiko, Ken, Mitsuru." },
    { n: "Yunjin, at the back, in her black coat, with her hands in her pockets, which were clean now and which she kept looking at anyway. Haechan, who'd taken off his earring for it, which nobody but Solar noticed." },
    { ifFlag: 'eqx-kept-yunjin', then: [
      { n: "Yunjin had signed herself off the ward that morning, against the nurse's advice, in a voice the nurse hadn't argued with." },
      { ifFlag: 'eqx-reached-yunjin', then: [
        { n: "Her left arm was still in its sling under the coat, the palm bandaged, the pale lines still in it to the elbow; it would be off by the weekend, she said, whatever the nurse thought, and nobody argued with that either." }
      ], else: [
        { n: "Her left arm was still in its sling under the coat, white to the shoulder, the pale lines still in it; it would be off by the weekend, she said, whatever the nurse thought, and nobody argued with that either." }
      ] }
    ] },
    { n: "The incense. The monks' voices going on and on, low and level, like water under a floor." },
    { n: "Bunkichi's photograph on the altar: a young man in a suit, black and white, standing on a school field holding a baseball glove, grinning. It wasn't him. It was their son. Mitsuko said it was the only picture he'd have wanted." },
    { n: "Akihiko stood through all of it with his hands at his sides. He'd carried the old man up the rope on Thursday. He said Bunkichi had been very light." },
    { n: "He hadn't said anything else about it, to anyone, and he held his hands now open and a little away from his body, as if they were still holding something he'd been told not to put down." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "They hadn't closed properly since October. Solar watched the right one try, during the sutra, the fingers curling a little and stopping, and then try again." }
    ] },
    { n: "Ken had his notebook. Not for names. He'd stopped doing names in December." },
    { n: "He'd been writing the other list, the one about things people had done, and in the quiet before the incense he turned to a new page and wrote at the top, carefully, *Bunkichi-san*, and then sat with the pen on the paper for a long time and wrote *sold Junpei a manga for fifty yen when he only had fifty yen*.", sfx: 'scratch' },
    { n: "And then *argued with his wife about where the dictionaries go, every day, for forty years, and always lost*." },
    { s: 'ken', f: 'neutral', t: "Is it all right to put that he lost? Every day?" },
    { s: 'solar', f: 'tender', t: "I think that's the part she'd want kept." },
    { n: "He thought about it. He underlined *always*." },
    { place: 'Iwatodai · Temple', time: 'After School', bg: 'eqx-temple-cemetery-winter', music: 'tender', soft: true },
    { n: "Afterward Mitsuko came down the temple steps with the box in her arms and her sister on one side and nobody on the other, and stopped at the bottom, and looked at Solar.", sfx: 'steps-concrete' },
    { s: 'mitsuko', f: 'neutral', t: "You. And the big one. Walk me up to the school." },
    { n: "Her sister started to say something." },
    { s: 'mitsuko', f: 'serious', t: "Kazuko. Go home and put the kettle on." },
    { n: "She didn't turn her head. Kazuko went." },
    { place: 'Gekkoukan High · Front Gate', time: 'After School', bg: 'gekkoukanhigh-winter', music: 'tender', soft: true },
    { n: "It was a long way for an old woman in funeral shoes. She wouldn't take an arm. She wouldn't let anyone carry the box." },
    { s: 'akihiko', f: 'earnest', t: "Ma'am. It's a long hill. Let me take it." },
    { s: 'mitsuko', f: 'serious', t: "You carried him once already. That'll do. {!This one's mine!}." },
    { n: "Akihiko walked on her left and Solar on her right and Ken and Koromaru behind, and Haechan and Yunjin behind them, the six of them, the rule, without anyone mentioning the rule. Up the hill. Across the monorail road. To the gate." },
    { n: "The persimmon was where it had always been. Bare. Gray. The last three black fruit still clinging on at the top. School had finished; the yard behind the railings was empty, the last club kids gone." },
    { n: "She stopped under the tree and looked up into it with the box held against her chest, and for a long time didn't say anything at all." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'mitsuko', f: 'neutral', t: "Our boy put this in. Thirty-eight years ago. His first year teaching. The school said he couldn't, there wasn't a budget for trees. So he bought it himself, from a nursery in Saitama, and came in on a Sunday and dug the hole with the caretaker's spade." },
    { s: 'mitsuko', f: 'neutral', t: "And his father, every autumn since. Thirty years. Stood exactly where you're standing. Like it might tell him something." },
    { n: "Solar didn't move her feet. She felt the ground under them very particularly, the frozen earth, the roots." },
    { s: 'mitsuko', f: 'neutral', t: "She told him he should wait. One more day. In case. You never know who might come to the door. And he did. He waited. And she ate him for it." },
    { n: "She said *ate*. Plainly, the way she said everything. Nobody had told her that word. Solar didn't know who had. Maybe nobody had needed to." },
    { s: 'mitsuko', f: 'neutral', t: "I said no to her. Every time. Every single time she asked me anything, I said no, I've got my own kettle, thank you. I said no in that field." },
    { s: 'mitsuko', f: 'neutral', t: "I stood in that field with my husband's hand in mine and the stalks going up round me and something walking up and down the rows singing, and I said no, out loud, to its face, and it let me go." },
    { s: 'mitsuko', f: 'neutral', t: "Forty years he said I was a terrible woman for it. Well." },
    { n: "She looked at the tree a little longer. Then she shifted the box against her chest and looked down at the base of it, at the frozen ground between the roots, and her face changed." },
    { n: "There was something coming up through the frost. A thread. Thin as a bootlace, the color of raw meat, pushed up out of the ground at the foot of the trunk and lying across the frozen soil in a little curl, the way a worm lies on a path after rain." },
    { n: "It was wet. Nothing else in the yard was wet. It had come up from a long way down." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'eqx-kept-yunjin', then: [ // Dec 13 2026 (Kat's answers) (kept: her left arm is in the sling, so one hand)
      { n: "Yunjin made a sound behind them. Solar didn't look round. She knew without looking that Yunjin had her good hand out of her pocket, turned up, checking the lines of it for red the way she'd checked them every hour since December; and that it was clean, and that it didn't help." }
    ], else: [
      { n: "Yunjin made a sound behind them. Solar didn't look round. She knew without looking that Yunjin had her hands out of her pockets, turned up, checking the lines of them for red the way she'd checked them every hour since December; and that they were clean, and that it didn't help." }
    ] },
    { n: "Mitsuko looked at the root for a moment. Then she put her funeral shoe on it, the heel, and ground it into the frost, slowly, all the way, twisting, putting out a cigarette somebody had thrown on her step." },
    { flag: 'eqx-bt-a5-root-stamped' },
    { s: 'mitsuko', f: 'serious', t: "Not him.{|} Not his tree." },
    { ifFlag: 'eqx-bt-a5-tree-book', then: [
      { n: "Solar had the book in her bag. She'd carried it about for ten days without knowing why. The green cloth, the soft spine, the leaf. She took it out." },
      { choose: [
        { t: "(Give her the book back. It was his.)", flag: 'eqx-bt-a5-book-back', then: [
          { n: "Mitsuko looked at it in Solar's hands and didn't take it. She put one finger on the cover, on the faded gold of the title, and left it there." },
          { s: 'mitsuko', f: 'neutral', t: "He gave it to you. He never gave anyone anything. He'd sell you the shirt off his back for a hundred yen. That was a gift. You keep a gift." },
          { n: "So Solar kept it. She put it back in her bag. The leaf inside said *shh* as it went.", sfx: 'bag' }
        ] },
        { t: "(Keep it. Tell her he gave it to you.)", flag: 'eqx-bt-a5-book-kept', then: [
          { s: 'solar', f: 'sad', t: "He gave me this. Ten days ago. He said I'd plant something one day." }, // Dec 12 2026 (review) (1/14 to 1/24 is ten days)
          { s: 'mitsuko', f: 'neutral', t: "...Then you'd better. You'd better plant something. Somewhere it'll be let alone." },
          { n: "She said it fiercely, like an order, like a curse, and then she turned and started back down the hill on her own, with the box, and wouldn't be walked." }
        ] }
      ] }
    ] },
    { n: "They walked her home anyway, at a distance, the six of them, all the way back to the strip, where she unlocked the shop and went in and shut the door and turned the sign to CLOSED.", sfx: 'door-close' },
    { n: "On the Monday after, the sign said OPEN. Solar walked past it twice that week to check. Mitsuko was on the stool behind the till, alone, with one cup of tea in front of her. One." },
    { n: "She told the woman from the shop next door, who told the dorm's grocery girl, who told Hyein, who told everybody, that she wasn't shutting up shop for anybody, because somebody in this town had to stay put and say no to everything, and it might as well be her." }
  ] },

  // ── 1/30 · flowers for the rows ─────────────────────────────────────────────────────────────────────────────────────
  // Sunday, late (the red hour). The field never gives back what it was given (1/20); this is the night the flowers and cold tea
  // that well.js leaves in the rows' gaps were carried down. Grey strands in the golden rope are seen for the first time; what
  // they are is 2/18's to say. The rope lights where Solar and Haechan touch it together: a plant only.
  { id: 'eqx-bt3-flowers', date: '1/30', slot: 'late', consumes: true, title: 'flowers for the rows', place: 'The Well · The Sorghum Field', time: 'The Red Hour',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', haechan: 'Haechan', yunjin: 'Yunjin', akihiko: 'Akihiko', jihoon: 'Jihoon', aigis: 'Aigis', fuuka: 'Fuuka', chenle: 'Chenle', yukari: 'Yukari' },
    scene: [
    { place: 'Iwatodai · Supermarket', time: 'Evening', bg: 'iwatodai-supermarket', music: 'tender' },
    { n: "It was Mitsuru's idea, and she had it at the supermarket, which was the least Mitsuru place she could have had it." },
    { n: "Solar had gone with her on Sunday evening for the week's rice because the rule was six and four of the six had wandered off to look at a display of discount kotatsu." },
    { n: "Mitsuru had stopped in front of the buckets by the door. Supermarket flowers. Chrysanthemums, white and yellow, the kind you buy for a grave because they last." },
    { n: "Carnations. A bucket of something red that had been dyed. She stood there with the basket on her arm looking at them for so long that a staff member came and asked if she needed help, and she said yes, in a voice Solar had never heard her use, and bought all of it." },
    { s: 'solar', f: 'neutral', t: "All of them?" },
    { s: 'mitsuru', f: 'neutral', t: "All of them. I don't know how many is enough. So." },
    { s: 'mitsuru', f: 'neutral', t: "The field doesn't give them back. We can't bring them up. We can't bury them. We've tried." },
    { s: 'mitsuru', f: 'neutral', t: "But nobody said we couldn't go down." },
    { n: "So that was what they did, that night. All of them who could, in the red, with three plastic buckets of flowers and every thermos in the dorm filled with tea that would be cold by the bottom, which nobody minded, because the dead don't mind." },
    { place: 'Gekkoukan High · Courtyard', time: 'The Red Hour', bg: 'eqx-courtyard-well-night', music: 'eerie' },
    { dark: true },
    { n: "The well in the courtyard. The red sky over the school, the moon past its last quarter, thin, the color of a fingernail held up to a torch. The coffins of the night guard and the boiler man standing in the yard where they'd been when the hour came, black and upright, facing the well." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The golden rope hung down out of nothing into the mouth. It always had, since November; it came out of the red air about a story above the lip, from no beam, from no hook, and went straight down into the dark, thick as a wrist, warm to the touch, faintly lit from inside like a filament." },
    { n: "Solar had never got used to it. Nobody had. Fuuka said it hummed. Chenle said it sounded like someone holding a note for a very, very long time." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "They went down it. Hand over hand, the buckets on cords. Down past the Doorstep and the Hills and the Road and the Tree, the floors going by at their edges like the floors of a building seen from a lift, rooms lit and unlit, a kitchen, a stage, a stair. Down." },
    { place: 'The Well · The Sorghum Field', time: 'The Red Hour', bg: 'eq-well-8', music: 'eerie', soft: true },
    { n: "The field." },
    { n: "It was quieter than on the twentieth. Not silent. The crackle of growing had stopped, the sower was gone, but the sorghum still moved, all of it, slowly, though there was no wind, the heavy red heads nodding together as if they were listening to the same long piece of music." },
    { n: "Stars underfoot. The red sky overhead going on forever. And in the rows, standing where they'd stood when the light went, the ones nobody had reached." },
    { n: "Strangers, mostly. That was the first thing, and it was the thing Solar had been least ready for. She'd braced for faces she knew." },
    { n: "Most of them she'd only half known: the woman from the flower shop, in her apron, her hands folded in front of her as if waiting to be told the price of something." },
    { n: "The station grandmother, tiny, her tissues still in one fist. The bathhouse man. A boy in a convenience-store uniform she'd seen behind the till a hundred times and never once looked at properly." },
    { n: "A salaryman in his suit. Further off, more, rows and rows of them going away into the red, heads bowed with the heads of the grain. Smiling. All of them still smiling." },
    { n: "Two men stood side by side near the rope, one in a gym tracksuit with his fists still half raised, one in a guard's peaked cap sitting on nothing, as though there were a stool under him." },
    { n: "Akihiko went to the first and stood in front of him for a while with his hands open. He didn't say anything Solar could hear." },
    { n: "Somebody had to {_count_}." }, // Dec 12 2026 (review) (ungated line named Aigis, who can be dead)
    { ifFlag: 'dead.aigis', then: [], else: [
      { s: 'aigis', f: 'neutral', t: "Sixty-three in the rows I can see from here. My sensors do not reach further. There are more. I will..." },
      { s: 'aigis', f: 'neutral', t: "...No. I am going to stop counting now. I said that in December, too. I would like it to be true this time." }
    ] },
    { ifFlag: 'dead.aigis', then: [
      { n: "Yukari began to count, the way Aigis would have, out loud, row by row, and got to twenty, and stopped, and put her hand over her mouth, and didn't start again. Nobody asked her to." }
    ] },
    // CG: eqx-tea-for-the-rows — (97F, Dec 28) tea down the rows
    { cg: 'eqx-tea-for-the-rows' },
    { n: "They did it slowly. One flower, one row. A chrysanthemum tucked into a folded hand, a carnation pushed into the soil at a pair of feet, a cup of tea poured from a thermos into the lid and set down on the earth at the end of a row where somebody had stood, cold before it touched the ground, the steam going straight up and stopping, red.", sfx: 'clink' },
    { n: "Mitsuru kept a list. Of course she did. Not names. Places. *Fourth row from the rope, east: woman, apron. Flowers.* So someone could come back. So someone would know it had been done." },
    { s: 'akihiko', f: 'neutral', t: "You're writing them down." },
    { s: 'mitsuru', f: 'serious', t: "Where they stand. If I can't have their names, I'll have that." },
    { choose: [
      { t: "(Pour the tea. One cup for every row you can reach.)", flag: 'eqx-bt-a5-tea-poured', then: [
        { n: "She took a thermos and went down the nearest row and poured. Lid after lid. She didn't look at the faces after the first few. She looked at their hands, and their shoes, and the ground, and set the cups down, and the tea went red in the light and stopped steaming." },
        { n: "Her hands were shaking by the end of the thermos. She filled the lid one last time and drank it herself, standing in the row, cold and bitter, because her mouth was dry and because it seemed rude not to." }
      ] },
      { t: "(Tie the flowers. Make each one fast so the field can't shake it loose.)", flag: 'eqx-bt-a5-flowers-tied', then: [
        { n: "She tied them. Garden twine from the dorm's drawer, round a wrist, round a buttonhole, round a stalk next to someone's hand. Knot after knot.", sfx: 'cloth' },
        { n: "Mrs. Kim had taught her a knot once, in another life, for tying a ribbon on a parcel so it wouldn't come undone in the post, and she used it now, the whole way down the row, a white chrysanthemum tied at every wrist like a parcel nobody would ever be able to open." }
      ] }
    ] },
    { ifFlag: 'dead.cherry', then: [
      { n: "Jihoon had come. Nobody had expected him to. He'd come down the rope last, without a light, without saying anything, and gone straight across the field to one row and stood in it. Cherry's row. He'd brought a bun. From the bakery, the kind she made, still in its paper." },
      { n: "He put it on the ground at her feet and stood there with his hands in his pockets and smoked a cigarette that wouldn't light in the red, just held it in his mouth, unlit, and didn't move again until it was time to climb." }
    ] },
    { ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae'], min: 1 }, then: [
      { n: "Yunjin went to the girls. Solar didn't follow. She watched from the end of the row: Yunjin going from one to the next with her flowers, the long black coat, her palms clean now and her hands bare to the cold; tucking something into each hand, smoothing something on each collar, straightening, the way a mother straightens children for a photograph." },
      { n: "At the last one she stood a long time. Then she came back to the rope with her face very still and her hands in her pockets." },
      { s: 'yunjin', f: 'serious', t: "Don't." },
      { n: "Solar hadn't said anything. She didn't now." }
    ] },
    { ifFlag: 'dead.mark', then: [
      { n: "Haechan went to Mark's row alone. He stood in front of him with his hands in his pockets for a long time." },
      { n: "Then he took one hand out and reached up and did the top button of Mark's coat, which was already done, undid it and did it again, fixing the collar of somebody about to go on stage, and said something to him in English, too quiet to hear. He pressed the button flat with two fingers before he came away." }
    ] },
    { ifFlag: 'eqx-iori-dead', then: [
      { n: "Junpei hadn't come. He'd said he'd already been. Nobody knew when; nobody asked. At the end of one row, by a man in a good coat with his hair combed, there was already a can of cheap coffee standing in the soil, unopened, and a betting slip folded under it, and Solar didn't read it." }
    ] },
    { ifCount: { of: ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark', 'eqx-iori-dead'], min: 1 }, else: [
      { n: "None of the faces in the rows were theirs. Not one. On the twentieth they'd reached everyone of their own who was there to be reached. Solar had thought, coming down, that that would make tonight easier." },
      { n: "It made it worse. All these people nobody had come for. All these strangers with nobody of theirs in the rows to stand in front of, and only ten kids and a thermos to stand in front of them instead." }
    ] },
    { place: 'The Well · The Sorghum Field', time: 'The Red Hour', bg: 'eqx-well-bottom', music: 'badfeeling', soft: true },
    { n: "Then the field {~moved~}." },
    { n: "Far off. Out past the furthest rows, where the red sorghum went on to the edge of seeing. A line of it bent. Not in a wind." },
    { n: "In a line, a long curving line, the stalks bowing over one after another the way grass bows when something heavy walks through it, low, close to the ground; coming toward them, unhurried, for a long time." },
    { n: "Then it stopped. About as far off as the sea is from the end of a long pier. The stalks along the line came up again slowly, one by one, and closed over whatever was in there, and the field was still." },
    { n: "Nobody moved. Mitsuru had her hand up, flat, the way she held it up in the command room for silence." },
    { s: 'fuuka', f: 'sad', t: "...It isn't coming. It's not coming any closer. It's lying down." },
    { s: 'chenle', f: 'serious', t: "It's watching. It likes this. It likes it when we come down. It's... I'm sorry. I'm sorry, I don't know how I know that. It sounds pleased. Like a host." },
    { n: "Something breathed. They all heard it. It came across the field from the place where the line had stopped, a long slow breath out, like a bellows in a forge, and the heads of the grain all bowed away from it in a ripple and came back. Warm. Steamed rice. Sweetish, underneath." },
    { n: "Solar's body knew it. Her stomach turned over and her throat closed and her knees went soft and the whole of her, every inch of skin, wanted very badly to go and lie down in a row and close its eyes, because it would be warm there, and someone would be pleased with her." },
    { n: "She stood up straighter. She made her face do nothing. She'd done it at every table in three lives. She could do it in a field." },
    { s: 'mitsuru', f: 'serious', t: "We're finished. Everyone to the rope. {^Now, please.^} Walk." },
    { place: 'The Well · The Sorghum Field', time: 'The Red Hour', bg: 'eq-well-8', music: 'eerie', soft: true },
    { n: "At the rope, waiting for her turn to climb, Solar put her hand on it, and stopped." },
    { n: "She'd held it a hundred times. She knew it like the banister of her own house in the dark. Warm, gold, the slight living give of it under the hand, the strands braided round each other so tightly it felt like one thing." },
    { n: "Tonight, at the height of her face, her fingers found a strand that wasn't like the others. Softer. Cooler. Damp, a little, like a cloth left in a sink. She pulled her hand back and looked." },
    { n: "Gray. One strand, braided in among the gold, the length of her forearm before it twisted round the back of the rope out of sight. Dull. Not lit from inside. Like a hair gone gray in a head of black hair: you'd never have seen it if you weren't standing right there." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifTally: { cakes: 8 }, then: [
      { n: "Then she saw another. Lower down. And another, further up, out of reach, and when she leaned out and looked up the rope into the dark there were more of them, here and there all the way up, gray threads twisted through the gold like the veins in a cut of meat. A great many. She stopped looking." } // Dec 13 2026 (Kat's answers) (American spelling)
    ], else: [
      { n: "She looked up the rope and found two more, higher, out of reach. Three, then. Four, maybe, if the shadow by the knot was another. Not many. Enough to see." }
    ] },
    { choose: [
      { t: "(Touch it again. Make yourself.)", flag: 'eqx-bt-a5-strand-touched', then: [
        { n: "She put two fingers on the gray strand and held them there. It gave. Not much, but more than rope should; a slow soft yielding, the way bread gives when you press it to see if it's risen. She took her fingers away and the dent stayed." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "She wiped her fingers on her coat. It didn't feel like enough. She did it again." }
      ] },
      { t: "(Show Mitsuru.)", then: [
        { n: "Mitsuru came and looked and didn't touch it. She looked up the length of the rope for a long time with her face perfectly composed." },
        { n: "Then she took the list out of her pocket, the one with the rows on it, and turned it over, and wrote on the back of it, *gray: rope, at least* and a number, and folded it and put it away.", sfx: 'scratch' } // Dec 13 2026 (Kat's answers) (American spelling)
      ] }
    ] },
    { ifFlag: 'dead.aigis', else: [{ s: 'aigis', f: 'neutral', t: "It was not there in December. I would have noticed. I notice everything about this rope." }] },
    { ifFlag: 'dead.aigis', then: [
      { n: "Nobody said it. Nobody had Aigis's voice to say it in. Solar thought it anyway, in Aigis's voice: it wasn't there in December." }
    ] },
    { n: "Haechan was behind her. Last up, always; he'd done it since November without anyone asking, the last one on the rope so nobody would be the last one alone in the field." },
    { n: "He'd seen her face. He didn't say anything about the gray. He reached past her shoulder and put his own hand on the rope above hers, an inch above, ready to climb." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And the rope lit.", sfx: 'chime' },
    { n: "Where their two hands were, a hand's width of it, the gold went bright." },
    { n: "Not the dim warm filament-glow it always had. Bright. Daylight, a clean hard noon-colored light that came out between her fingers and made her bones show red through her skin; and just above it, under his hand, a different light, cooler, white, the color of a moon on water." },
    { n: "The two of them side by side on the one rope, sun and moon, an inch apart." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Behind her, she felt it before she saw it: Haenim, unsummoned, the warm weight of her at Solar's back like somebody standing very close behind her in a queue. And beside it something else, cold and steady and patient. Dalnim. She'd felt it fight. She'd never felt it just stand there." },
    { s: 'fuuka', f: 'surprised', t: "What... what did you just do? The whole rope... Solar-chan, the whole rope just lit up. All the way. I could see all of it, top to bottom, all at once." },
    { n: "Haechan took his hand off. The white went out. The gold under her hand dimmed back to its usual warmth, and the two shapes behind them were gone like breath off glass." },
    { s: 'haechan', f: 'neutral', t: "...Don't look at me. I didn't do anything. I was just holding on." },
    { s: 'chenle', f: 'serious', t: "Something stopped breathing. Down there. Just then. When it lit. It stopped breathing to listen." },
    { n: "Haechan looked at his own hand for a second. Then at hers on the rope. Then at her, and she saw him decide not to say anything about it, and saw it cost him something, and saw him pay it." },
    { s: 'haechan', f: 'smirk', t: "Climb, Lee. It's cold and I've got a field behind me that wants to be my landlady." },
    { n: "She climbed. Halfway up, with her arms burning, she felt the rope shift as he started up behind her; and once, a long way up, his hand closed on the rope just below her foot, and for a second, very faintly, under her sole, she felt it go warm." },
    { dark: false }
  ] },

  // ── 2/8 · facing ────────────────────────────────────────────────────────────────────────────────────────────────────
  // First Horse Day (customs.js has the shrine by day). Late: the red hour, ten nights before the full moon.
  { id: 'eqx-bt3-facing', date: '2/8', slot: 'late', consumes: true, title: 'facing', place: 'Iwatodai · Streets', time: 'The Red Hour',
    cast: { solar: 'Solar', akihiko: 'Akihiko', ken: 'Ken', haechan: 'Haechan', shinjiro: 'Shinjiro', fuuka: 'Fuuka', nightguard: 'Night guard' },
    scene: [
    { place: 'Iwatodai · Dorm Street', time: 'The Red Hour', bg: 'eqx-dorm-street-night', music: 'darkhour' },
    { dark: true },
    { n: "Akihiko still ran in the red. He'd done it all year." },
    { n: "He said it was the only hour in the day nobody could time him, which wasn't why, and everybody knew it wasn't why." },
    { n: "Since Christmas he'd stopped going alone, because of the rule, and because Ken had simply started being at the bottom of the stairs at eleven fifty-five in his trainers with Koromaru on the lead, waiting, and Akihiko had looked at him and not been able to think of a single reason to say no that wasn't cruel." },
    { n: "So that was who went, on the Tuesday. Akihiko. Ken and Koromaru. Haechan, who said he couldn't sleep, which was true. Solar, who said nothing, which was also true." },
    { ifFlag: 'dead.shinjiro', else: [
      { n: "And Shinjiro, who didn't run and wasn't running, who walked behind them in his long coat with his bad hand in his pocket." },
      { s: 'shinjiro', f: 'neutral', t: "Anybody asks, I'm here to make sure the idiot doesn't run into the sea." }
    ] },
    { n: "At midnight the town went red. It always took her the same way, after a year: a pressure in the ears, like going under in a pool; the street lamps going from white to the color of a held breath; every sound stopping at once, the river, a car three streets off, the hum of a vending machine." },
    { n: "And in every window along the street, the people inside going to coffins where they stood. Black. Upright. Still." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "They'd run eight minutes before Ken stopped." },
    { s: 'ken', f: 'serious', t: "...Akihiko-san. Look at them. Look at the way they're standing." },
    { n: "The coffins on the street. There were always a few: a man at a bus stop, a woman with a dog that had gone into its own small coffin at her feet, a couple outside the konbini who'd been arguing." },
    { n: "Last year they'd stood the way their people had been standing when the hour came. Facing each other. Facing their phones. Facing home." }, // Dec 12 2026 (review) (coffins have faced the island since April)
    { n: "Not this year. This year every one of them was turned the same way. South. Toward the water. Toward the island." }, // Dec 12 2026 (review) (coffins have faced the island since April)
    { s: 'akihiko', f: 'serious', t: "They always face the island. Since April. That's not new, Ken." },
    { s: 'ken', f: 'serious', t: "No. Look properly. They're leaning." },
    { n: "They were. Solar crouched beside the one at the bus stop and looked along its side at the line of the pavement, checking it like a picture on a wall. It wasn't straight. It leaned. A degree, two." },
    { n: "The top of it tipped forward, toward the island, toward the dark beyond the end of the street, the way a man leans when he's looking down into a hole and trying not to get too close to the edge." },
    // Dec 12 2026 (Kat): more gore
    { n: "Where its base met the pavement the lean had opened a seam, a finger's width, and out of the seam ran a thin dark line, very slowly, the same way everything else was going. South. Downhill. Toward the water. Solar didn't touch it. In the red it was warm enough to steam." },
    { place: 'Iwatodai · Moonlight Bridge', time: 'The Red Hour', bg: 'darkhour-moonlight-bridge', music: 'darkhour', soft: true },
    { n: "They went to the bridge to see. Every coffin they passed, the same. Leaning." },
    { n: "In the windows of the flats along the river, a whole building of them, every one in its bed or its kitchen or its bath tipped the same small degree toward the bay, like a field of grain in a wind that wasn't there." },
    { n: "On the bridge they stopped in the middle, where the lamps were, and looked across at Port Island." },
    { n: "It was the clearest you could ever see it: the red hour stripped every light off the island except the red, so it lay out there on the black water like something drawn in rust. You could see the shape of the school. The roofline, the clock, the gym." },
    { s: 'fuuka', f: 'sad', t: "...I've got the town. All of it. I'm sorry, I've been looking since you called. It's every one, Akihiko-senpai. All the coffins I can find. On the island too. They're not facing the island. That's what you're seeing from here, but it's not the island." },
    { s: 'fuuka', f: 'sad', t: "They're facing the school. All of them, from everywhere. The ones on the island are turned inward. Toward the middle. Toward the courtyard. It's like... it's like every single one of them is trying to look down the well." },
    { n: "Koromaru sat down on the bridge. Right down, on his haunches, in the middle of the road, facing the island, and his hackles went up all the way along his back like a brush, and he made no sound at all. Ken knelt beside him with his arm round his neck." },
    { s: 'ken', f: 'neutral', t: "It's okay. It's okay. We're not going there. We're just looking." },
    { flag: 'eqx-bt-a5-dog-sat' },
    { place: 'Gekkoukan High · Front Gate', time: 'The Red Hour', bg: 'darkhour-gekkoukan-gate', music: 'badfeeling', soft: true },
    { n: "They went anyway." },
    { s: 'akihiko', f: 'serious', t: "Not the courtyard. The gate." },
    { n: "Nobody argued. They'd stand at the railings and see." },
    { n: "Ken and Koromaru stayed on the far side of the road. Koromaru wouldn't come any closer, and Ken wouldn't leave him, and that was right, and Solar was glad of it in a way she didn't look at." },
    { n: "The school sat behind its railings in the red, every window dead, the persimmon by the gate a black scrawl over them. Inside the yard the coffins of the night shift stood where the hour had caught them: the boiler man by the side door, a cleaner with a mop." },
    { n: "They leaned more here. Five degrees. Ten. All of them, toward the corner of the building that hid the courtyard, tipped so far forward it looked impossible that they were standing at all." },
    { n: "And the {!guard!}." },
    { n: "The night guard's hut by the gate, a little box with a window and a chair. His coffin stood in it, by the chair, where he must have stood up to stretch at the stroke of twelve. It wasn't leaning. It was falling." },
    { n: "Very slowly, the way something falls in a dream, tipping forward out of the open door of the hut toward the yard, toward the courtyard, past the point any upright thing could stand, its base still on the floor and its top a hand's width from the frame of the door and still going, a hair at a time, as they watched.", sfx: 'creak' },
    { n: "Akihiko was over the railings before anyone could say his name." },
    { choose: [
      { t: "(Go over after him.)", then: [
        { n: "She went over. The iron was so cold in the red it felt wet. She landed badly and didn't care and was beside him in the door of the hut while Haechan was still swearing on the railings behind her." },
        { s: 'haechan', f: 'angry', t: "Great. Fine. Everybody over the fence. Why not." },
        { n: "He came over after her. He landed better than she had." }
      ] },
      { t: "(Stay at the railings. Watch his back.)", then: [
        { s: 'haechan', f: 'serious', t: "I'll go. You watch. Yell if anything moves that isn't him." },
        { s: 'solar', f: 'serious', t: "{^Go^}." },
        { n: "She stayed. Somebody had to see everything. She held the railings with both hands and watched the yard, every coffin, the corner of the building, the dark beyond it, while he went, and her hands went numb on the iron and she didn't let go." }
      ] }
    ] },
    { n: "He caught it. He got his shoulder under the top edge of the coffin and his arms round it, as he'd have caught a person fainting, and stopped it. It was heavy. It was a man in there." },
    { n: "It was a whole man, on his feet, tipping toward a hole in the ground, and the coffin pushed against Akihiko with a slow, steady, mindless pressure, not like a weight falling but like a weight being pulled." },
    { s: 'akihiko', f: 'serious', t: "I've got him. I've got him. I've... Haechan. The chair. Get the chair behind it." },
    { n: "Haechan got the chair. They wedged it. It held. Akihiko didn't let go. He stood in the door of the hut with his arms round a coffin and his shoulder in it and his feet set, in the red, for the rest of the hour, forty minutes." },
    { s: 'haechan', f: 'neutral', t: "You can let go now. The chair's holding." },
    { s: 'akihiko', f: 'serious', t: "I know." },
    { n: "He {_didn't_}." },
    { flag: 'eqx-bt-a5-guard-held' },
    { n: "Solar watched him. She'd watched Akihiko hold on to things her whole life in this world. A rope. A grudge. A promise to a dead sister. Her." },
    { n: "She'd never seen him hold on to something so pointlessly and so completely, and she didn't know, watching his face, whether it was the bravest thing she'd ever seen or the saddest, and she suspected he didn't either." },
    { place: 'Gekkoukan High · Front Gate', time: 'Late Night', bg: 'gekkoukanhigh-winter', music: 'tender', soft: true },
    { dark: false },
    { n: "At one the hour ended. The red went off the sky like a cloth pulled off a table." },
    { n: "The coffin in Akihiko's arms went soft and warm and was suddenly, ridiculously, a middle-aged man in a security guard's jacket, with a thermos in one hand, being held round the middle by a very large young man in a tracksuit." },
    { n: "The guard looked at Akihiko. Akihiko looked at the guard." },
    { s: 'akihiko', f: 'flustered', t: "...You fainted. You were... you fainted. I was passing. Running. I'm a runner.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
    { s: 'nightguard', f: 'neutral', t: "...Oh. Thank you. How embarrassing." },
    { s: 'akihiko', f: 'neutral', t: "You stood up too fast, sir." },
    { s: 'nightguard', f: 'neutral', t: "I've not been sleeping. That'll be it." },
    { n: "Akihiko let go of him one arm at a time. He sat down on his chair, which was in the wrong place, and looked at it, and at the thermos, and drank from it, and didn't ask anything else, because nobody ever did.", sfx: 'creak' },
    { n: "Walking home, nobody talked for a long time. Ken had Koromaru on a short lead and the dog walked pressed against his leg the whole way, and every few minutes he looked back over his shoulder, south, at the island." },
    { s: 'haechan', f: 'neutral', t: "They all want to look down. Everybody in the whole town. Even asleep." },
    { s: 'ken', f: 'serious', t: "...Do we?" },
    { n: "Nobody answered him. Akihiko was walking with his hands open at his sides, a little away from his body, and Solar saw him look down at them twice before the dorm, as if surprised to find them empty." }
  ] },

  // ── 2/11 · snow day ─────────────────────────────────────────────────────────────────────────────────────────────────
  // National Foundation Day (a holiday): 'after' is Daytime; 2/11's rank is in the evening. Snow overnight, the day itself clear.
  { id: 'eqx-bt3-snow', date: '2/11', slot: 'after', consumes: true, title: 'snow day', place: 'Iwatodai Dorm · Front', time: 'Daytime',
    cast: { solar: 'Solar', junpei: 'Junpei', akihiko: 'Akihiko', ken: 'Ken', yukari: 'Yukari', haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', mitsuru: 'Mitsuru', 'kim-dad': 'Mr. Kim', 'jaesang-runners': 'Jaesang' },
    scene: [
    { place: 'Iwatodai Dorm · Front', time: 'Daytime', bg: 'iwatodaidorm-front-winter', music: 'joy' },
    { n: "It snowed in the night, and the eleventh was a holiday, and nobody had to be anywhere, and for about four hours that was enough." },
    { n: "It wasn't much snow. Iwatodai never got much. A hand's depth on the steps and the street, wet and heavy, already going gray at the edges where the first cars had been through." },
    { n: "But the sky had cleared after it, hard and blue, the kind of sky you get once a winter, and the light off the snow came in at every window of the dorm so bright that people came downstairs squinting and holding their hands up like they'd been let out of somewhere." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Mr. Kim was out first, with a shovel he'd found in the boiler room and a face like Christmas. He'd shoveled the steps by nine. Then he'd started on the pavement. Then the neighbors' pavement." },
    { n: "Then Jaesang had come out in a coat over his pajamas to tell him to come in, and had been handed a second shovel, and had stood holding it for a moment with the expression of a man who'd negotiated mergers." },
    { n: "Then he started shoveling too, in exactly the opposite direction, so that by ten the two of them had cleared the whole street between them and were standing at either end of it, panting, pretending they hadn't been racing." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'kim-dad', f: 'happy', t: "That's a draw. I'm calling that a draw." },
    { s: 'jaesang-runners', f: 'neutral', t: "It's a draw if you didn't count the steps. I counted the steps." },
    { n: "Junpei was on the dorm roof with a camera phone, documenting this as a sports event, and Yukari was on the step below shouting the commentary up to him." },
    { s: 'yukari', f: 'happy', t: "And it's Mr. Kim on the left, strong start, questionable technique! Mr. Lee coming up on the right, in his pajamas!" },
    { s: 'junpei', f: 'happy', t: "In his {^PAJAMAS^}, folks!" },
    { n: "Jaesang threatened to come up there with the shovel. Junpei threw the first snowball, from the roof, and missed him by a meter and hit Akihiko in the back of the head." },
    { n: "That was the end of peace." },
    { place: 'Iwatodai Dorm · Front', time: 'Daytime', bg: 'iwatodaidorm-front-winter', music: 'joy', soft: true },
    // CG: eqx-snow-day — (97G, Dec 28) the snowball war
    { cg: 'eqx-snow-day' },
    { n: "It went on for an hour. It had teams and then it didn't. Hanni organized it with the seriousness of someone who'd once got the whole of a sorority house out of a fire drill in four minutes, and then abandoned her own team the moment Hyein got hit, to go and stand in front of her." },
    { s: 'hanni', f: 'angry', t: "{^Time out! She's hit!^} That's a time out!" },
    { s: 'haechan', f: 'smirk', t: "There's no time out. It's war." },
    { s: 'hanni', f: 'serious', t: "Then I've changed sides. Hyein, get behind me. We're on whichever team he isn't." },
    { n: "Ken built a wall. Koromaru ate the wall." },
    { n: "Mitsuru came out once, in a long coat, and stood on the step with a cup of coffee and watched with an expression of perfect disapproval, and was hit by Haechan." },
    { n: "She turned. She put the coffee down on the step, very carefully, and made a single snowball with her gloves and threw it at him so hard and so straight that it knocked his hat off.", sfx: 'hit' },
    { s: 'haechan', f: 'surprised', t: "...Okay. I respect that." },
    { n: "She picked her coffee up and went back in without a word, and the street cheered her for a full minute." },
    { n: "Solar laughed until her side hurt. It went through her like something being let out. She hadn't laughed like that since Setsubun, and before Setsubun, she couldn't remember." },
    { n: "And then Haechan, who had been circling her the whole time with his hat in his hand and murder in his eye, got her." },
    { choose: [
      { t: "(Let him. Pretend you didn't see him coming.)", flag: 'eqx-bt-a5-snow-collar', then: [
        { n: "She saw him coming. She let him." },
        { n: "He came up behind her with a whole handful of wet snow and put it straight down the back of her collar, all of it, and she screamed, really screamed, and he laughed so hard he had to hold onto her shoulders." },
        { s: 'solar', f: 'angry', t: "You're dead. You are actually dead." },
        { s: 'haechan', f: 'happy', t: "Worth it. Do the scream again. I want Junpei to get it on the phone." },
        { n: "She let him hold on, standing in the street with snow going down her spine and his forehead against the back of her head, both of them breathless." },
        { n: "Somebody whistled. Probably Junpei. Neither of them moved, for a second longer than they should have." } // Dec 12 2026 (review) (comma: they stayed a second too long)
      ] },
      { t: "(Turn and get him first.)", flag: 'eqx-bt-a5-snow-back', then: [
        { n: "She turned round with the snowball already in her hand and put it in his face from a foot away. Point blank." },
        { n: "He went down backward into the drift Mr. Kim had made by the gate, flat on his back, arms out, and lay there in the snow looking up at the blue sky, and laughed." },
        { s: 'haechan', f: 'happy', t: "Okay. Okay, that's fair. That's fair. I'm dead. Leave me here." },
        { n: "She stood over him. He held his hand up to be pulled up and she didn't take it, and he pulled her down anyway." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Front', time: 'Daytime', bg: 'iwatodaidorm-front-winter', music: 'tender', soft: true },
    { n: "By midday the snow was going. Gray and slushy, the drifts collapsing. People drifted in for lunch with wet socks. Solar stayed out on the step to get her breath, and so she was there, at the end, to see Junpei and Akihiko." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "They'd been building something by the gate. A snowman. A big one. Akihiko had rolled the base, because Akihiko rolled everything as if it were a training exercise, and it was enormous, and Junpei had been trying to get the second ball up onto it for ten minutes and couldn't lift it alone." },
    { n: "So Akihiko had taken it. He was holding it up on top of the base, both arms round it, steadying it, while Junpei packed snow round the join." },
    { s: 'junpei', f: 'neutral', t: "Okay. Okay, it's on. Senpai, it's on. You can let go." },
    { n: "Akihiko didn't let go." },
    { s: 'akihiko', f: 'serious', t: "It'll fall off." },
    { s: 'junpei', f: 'neutral', t: "It won't fall off. I packed it. It's on. It's fine. Let go." },
    { s: 'akihiko', f: 'serious', t: "If I let go and it falls off we have to start again." },
    { s: 'junpei', f: 'happy', t: "Then we start again! Senpai! It's a snowman! You gotta let {^GO^} of it, man, it's not a person, it's a ball of snow, it's not gonna get hurt, it's not gonna be mad at you, it's SNOW!" },
    { n: "Akihiko looked at him. Junpei looked back, grinning, his cap pushed up, wet through, ridiculous, entirely sure of himself in the way he almost never was." },
    { n: "Akihiko let go." },
    { n: "The snowman's head stayed on. It sat there on its body, lopsided, perfectly fine. Akihiko stared at it with his empty hands still held up in the air in the shape of it." },
    { s: 'akihiko', f: 'earnest', t: "...Huh." },
    { s: 'junpei', f: 'happy', t: "See? SEE? I've been telling you that all year. I'm gonna write that down. I'm putting that in the book." },
    { n: "Akihiko laughed. Short, surprised, the way he laughed when he lost a sparring round to someone he'd underestimated. He took his scarf off and wound it round the snowman's neck." },
    { n: "Junpei put his cap on its head, then took it back, then put Akihiko's training watch on a stick for an arm, and called it *Coach*, and they stood back and looked at it together, shoulder to shoulder, two people who had known each other two years and one very long winter, very pleased." },
    { n: "Solar sat on the step and watched them and didn't know why her throat had gone tight. She didn't look at it. It was a good day. She'd let it be one." },
    { place: 'Iwatodai Dorm · Front', time: 'Early Morning', bg: 'iwatodaidorm-front-winter', music: 'eerie', soft: true },
    { n: "In the morning the snowman was still there. Most of it. It had sunk in the night the way they do, slumped, gone glassy, its stick arm drooping, Akihiko's scarf heavy and dark with wet." },
    { n: "It had been facing the dorm door. They'd built it facing the door, so it would be the first thing everyone saw coming out. She was sure of that. Junpei had made a speech about it." },
    { n: "It was facing south now. Toward the water. Toward the island. Toward the school. Turned all the way round on its base in the night, the snow under it smooth and unbroken, not a footprint anywhere near it; and leaning, a little, forward, the way a man leans when he's looking down into a hole." },
    { n: "Ken knocked it down before breakfast. He didn't say why. Nobody asked him. Akihiko came out and picked his scarf up out of the slush and wrung it out and stood holding it for a minute, and then put it on, wet, and went running.", sfx: 'thud' }
  ] },

  // ── 2/12 · tempering ────────────────────────────────────────────────────────────────────────────────────────────────
  // Saturday, late. The chocolate story-act5.js 2/14 describes ("in the dorm kitchen at midnight with Hyein supervising and
  // Shinjiro's old saucepan and a recipe from a magazine"). Haechan doesn't get to taste it here (2/14 is his first).
  { id: 'eqx-bt3-chocolate', date: '2/12', slot: 'late', consumes: true, title: 'too sweet', place: 'Iwatodai Dorm · Kitchen', time: 'Late Night',
    cast: { solar: 'Solar', hyein: 'Hyein', haechan: 'Haechan', 'miyeon-strangers': 'Miseon', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night' },
    { n: "The magazine was Yukari's, from October, and the recipe was on page forty-one between an advert for lip gloss and a quiz about which kind of rain you were." },
    { n: "*Hand-made honmei chocolate: easier than you think!* It had a photograph of perfect glossy squares on a slate, and six steps, and step four, which was the step that had already gone wrong once." },
    { n: "Hyein had the magazine propped against the kettle and her arms folded and her reading glasses on, which she only wore for sewing, and she was reading the recipe the way she read a pattern, every line twice, under her breath, with her finger." },
    { s: 'hyein', f: 'serious', t: "Forty-five degrees. It says forty-five. You're at fifty-two. You're going to scorch it. Take it off. Take it off the heat." },
    { s: 'solar', f: 'neutral', t: "It's not doing anything." },
    { s: 'hyein', f: 'serious', t: "It's doing something. It's doing something bad, quietly. That's what chocolate does. Off." },
    { n: "Solar took it off. The saucepan was Shinjiro's. Everybody still called it that. A small heavy dented thing with a burn mark on the handle, the one he'd made everything in, the one Ken washed by hand and put back on its own hook." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Nobody else used it. Ken had said she could, this once. He'd taken it off the hook himself and held it out to her with both hands, like a thing handed over at a temple, and said *don't let it burn*, and gone up to bed before she could see his face." }
    ], else: [
      { n: "He'd let her borrow it, which was a sign of either great trust or great tiredness." },
      { n: "He'd held it out to her at ten o'clock and said *if it comes back black, you're dead*, and gone to bed, and she'd heard him stop on the stairs for a whole minute, deciding not to come back down and supervise." }
    ] },
    { n: "It was twenty to twelve. The rest of the dorm was asleep, or pretending." },
    { n: "Through the doorway, in the dining room, the lamp was on over the table where the three mothers sat up most nights now, the way they had since New Year: Solji at the end with the lamp turned toward her, Mrs. Kim in the armchair someone had dragged in from the lounge, Miseon in the corner with her back to the wall." },
    { n: "Tonight they had the blue notebook open between them and were writing in it, in turns, without talking, one line each." }, // Dec 12 2026 (review) (tense: had since New Year)
    { n: "The chocolate in the saucepan was the wrong color. Brown, but gray at the edges, like a sky before snow." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'hyein', f: 'neutral', t: "Okay. It's fine. It's fine. You can bring it back. Seed it. It says chop some more and stir it in to bring the temperature down. Give me the knife. No. Give me the... I'll do it." },
    { n: "She did it. She chopped the second bar into shavings so fine they curled, and tipped them in, and stirred with the back of a spoon, slow, in figures of eight, her head bent over the pan; and the gray went out of the edges, a little, and it began to shine.", sfx: 'chop' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "She hadn't eaten anything sweet since December. Solar knew it. Nobody had, really, not properly, not since the tin, not since all of them had been sick in the two bathrooms in turn until three in the morning with Mr. Kim bringing water." },
    { n: "But Hyein hadn't eaten anything sweet at all. Not a biscuit. Not the oranges on the ward. Not a single soybean on Setsubun, though she'd counted out her share into her palm with everyone else and then tipped them, quietly, into Koromaru's bowl." },
    { n: "And here she was at midnight in the kitchen, up to her wrists in it, because Solar had asked her to help, and because she couldn't bear watching anybody do anything wrong with their hands." },
    { place: 'Iwatodai Dorm · Kitchen', time: 'The Red Hour', bg: 'iwatodaidorm-kitchen-night', music: 'darkhour', soft: true },
    { dark: true },
    { n: "Then it was midnight, and it went {!red!}." },
    { n: "The fridge stopped mid-hum. The clock over the door stopped on the stroke. The light went from yellow to red, the dull dark red of a lamp seen through a hand.", sfx: 'glitch' },
    { n: "And in the saucepan, under Hyein's spoon, the chocolate stopped, not cooling, not setting, just stopped, a fold of it lifted on the back of the spoon and held there in the air, glossy, perfectly still, like a photograph of chocolate." },
    { n: "Through the doorway, at the dining table, there were three coffins. Black. Upright. One at the end with the lamp turned on it. One in the armchair." },
    { n: "One in the corner with its back to the wall. The blue notebook open on the table between them, a pen lying across it where a hand had been." },
    { n: "Hyein didn't look. She stood with her spoon in the stopped pan and didn't look through the doorway and her face did nothing. Solar knew that face. It was her own." },
    { s: 'hyein', f: 'neutral', t: "...We have to wait now. Right? It doesn't count, the hour. It just stops. We'll have to start the stirring again at one." },
    { s: 'solar', f: 'neutral', t: "Yeah. We wait." },
    { n: "So they waited. Two girls in pajamas at the counter of a red kitchen with their hands on a pan of chocolate that wouldn't move, and three coffins in the next room, and the dog asleep against the front door, and the whole town holding its breath outside the window." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'dead.aigis', then: [
      { s: 'hyein', f: 'sad', t: "She used to sit up with us. Aigis. At night. She didn't sleep, so she'd just sit in here, at the table, in the red, and when I came down for water she'd say *good evening, Hyein-san*, every time, like it was a nice surprise." },
      { s: 'hyein', f: 'sad', t: "I keep coming down for water. I don't even want water." },
      { n: "She said it to the chocolate. She didn't cry. Solar didn't touch her." },
      { n: "They stood side by side in the stopped red kitchen with their shoulders not quite touching, and after a while Hyein took one hand off the spoon and put it on Solar's arm, on the sleeve, and held on to a fistful of it, the way someone had once held on to a fistful of her coat in the water." }
    ], else: [
      { s: 'hyein', f: 'neutral', t: "Aigis comes down sometimes. In the hour. She doesn't sleep, so she sits in here at the table and when I come down for water she says *good evening, Hyein-san*, every time, like it's a nice surprise." },
      { s: 'hyein', f: 'neutral', t: "I come down for water a lot more than I need water." },
      { n: "She said it to the chocolate, almost smiling. Solar didn't say anything about the water, or the Tree, or the girl who'd gone into it after her without needing to breathe. She didn't have to. It was in the way Hyein said *good evening*, carefully, like something she'd been given to hold." }
    ] },
    { n: "At twenty to one there were feet on the stairs. Slow, bare, careful, a person who'd decided to be quiet and then forgotten about the third stair from the bottom. Haechan.", sfx: 'steps-wood' },
    { n: "In the red, in a T-shirt and a hoodie with the hood up, his hair flat on one side, coming in through the doorway past the three coffins at the table without looking at them, like furniture in his own house at night." },
    { s: 'haechan', f: 'neutral', t: "...Why does it smell like a bakery in a horror movie in here." },
    { s: 'hyein', f: 'serious', t: "{^Out^}." },
    { s: 'haechan', f: 'smirk', t: "I live here." },
    { s: 'hyein', f: 'serious', t: "Not in this room you don't. Not tonight. Not until Monday. Out." },
    { n: "He looked at the pan, and at Solar, and at the recipe propped on the kettle, page forty-one, *honmei*, the word in big pink letters, and Solar watched him read it and watched his whole face go carefully, deliberately, completely blank." },
    { s: 'haechan', f: 'neutral', t: "...I didn't see anything. I'm sleepwalking. This is a dream. I'm going back to bed and in the morning I won't know anything, and on Monday I'll be so surprised. You'll see. I'll be amazing." },
    { n: "He backed out of the kitchen with his hands up. On the stairs, in the red, she heard him stop on the third step from the bottom, and stand there for a second, and then go on up two at a time." },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
    { dark: false },
    { n: "At one the hour went. The fridge started humming again in the middle of its hum. The clock jumped. The fold of chocolate on the back of Hyein's spoon fell back into the pan as if nothing had happened, and from the dining room there was the sound of a pen being picked up.", sfx: 'tick' },
    { s: 'kim-mom', f: 'neutral', t: "...Where was I." },
    { n: "In Korean, to nobody." },
    { n: "They finished it. It came out lumpy. It had sat still for an hour at exactly the wrong temperature and it set with a faint gray bloom on it, like breath on a window." },
    { n: "They spooned it into the paper cases anyway, one by one, in a row, and the row didn't look anything like the photograph on the slate and it looked real, and Solar, looking at it, felt something in her chest unclench that had been clenched since the tin." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "There was one left over. One lumpy gray square in a paper case at the end of the row, an odd one, because the pan had run out unevenly." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { choose: [
      { t: "(Hold it out to Hyein. Don't say anything.)", flag: 'eqx-bt-a5-hyein-tasted', then: [
        { n: "She held it out. Hyein looked at it. It wasn't round. It wasn't white. It wasn't rice. She'd made it herself, she'd watched every second of it, she knew exactly what was in it. She took it out of the paper case with two fingers and looked at it for a long time." },
        { n: "Then she ate it. In one go. And chewed, slowly, with her eyes shut, and swallowed." },
        { s: 'hyein', f: 'neutral', t: "...It's too sweet. It's gritty. You let it sit, the bloom's terrible, the texture's terrible." },
        { s: 'hyein', f: 'sad', t: "It's so good. Oh my god. It's so good. I forgot. I forgot what it was like." },
        { n: "She put her face in her hands at the counter and laughed into them, or cried, and Solar couldn't tell which and didn't need to." }
      ] },
      { t: "(Put it on a saucer. Leave it for whoever wants it.)", flag: 'eqx-bt-a5-hyein-left', then: [
        { n: "She put it on a saucer by the kettle. Hyein looked at it, and at her, and didn't say anything, and went up to bed.", sfx: 'clink' },
        { n: "In the morning the saucer was empty, and there was a paper case in the bin, folded very small, the way Hyein folded pattern paper; and Hyein came down to breakfast and wouldn't meet anyone's eyes and was, for the whole of breakfast, very slightly, unmistakably, smiling." }
      ] }
    ] },
    { n: "On her way out of the kitchen Solar stopped in the dining-room doorway. The mothers were writing again. Miseon, in the corner, looked up at her. She looked at the row of paper cases on the counter behind Solar. Then she held her hand out, flat, palm up, without a word." },
    { n: "Solar brought her one. Miseon ate it slowly, looking at nothing." },
    { s: 'miyeon-strangers', f: 'neutral', t: "{.Too sweet.}." },
    { n: "In Korean. She held her hand out again." }
  ] },

  // ── 2/21 · the stone (only if Junpei fell on 2/18) ──────────────────────────────────────────────────────────────────
  // Early morning, before school. As the year's other dead taken by the field, a stone over empty ground (story-act5.js 1/21).
  { id: 'eqx-bt3-stone', date: '2/21', slot: 'early', flag: 'dead.junpei', consumes: true, title: 'the stone', place: 'Iwatodai · Temple Cemetery', time: 'Early Morning',
    cast: { solar: 'Solar', yukari: 'Yukari', akihiko: 'Akihiko', ken: 'Ken', fuuka: 'Fuuka', mitsuru: 'Mitsuru' },
    scene: [
    { place: 'Iwatodai · Temple Cemetery', time: 'Early Morning', bg: 'eqx-temple-cemetery-snow', music: 'tender' },
    { n: "They put the stone up on Monday at seven in the morning, before school, because Yukari said he'd have hated it any other way." },
    { n: "He'd have hated being the reason anybody missed first period. No. He'd have loved being the reason anybody missed first period. She'd said both, at the dining table, one after the other, and then got up and left the room.", sfx: 'creak' },
    { n: "The field had him. Like the others. There was nothing to bury. So it was a stone over empty ground in the temple cemetery behind the strip, in the newest row, by the back wall; and a monk who didn't ask; and the thin snow from the weekend still lying in the shadows between the graves, gray, crusted, crunching under their shoes." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "IORI JUNPEI. The characters cut fresh, white in the gray stone, too sharp, the way new letters always look on a grave, as if they've been written in the wrong ink." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'eqx-iori-dead', then: [
      { n: "It stood next to his father's. Side by side. Mitsuru had arranged it. Nobody had asked her to and nobody would have known how to ask. Two stones in a row, the same gray, the same white letters, one a month older than the other, empty ground under both." },
      { n: "A can of cheap coffee was still there on the step of the older one, unopened, where Junpei had left it in January. Nobody moved it. Ken put a second one down beside it." } // Dec 12 2026 (review) (1/30's can was in the field, so this is another) · Dec 13 2026 (Kat's answers) (American spelling)
    ], else: [
      { ifFlag: 'eqx-kept-iori', then: [
        { n: "His father was there first. Mr. Iori. In his good coat, shaved, his hair combed, a man who'd been in a row in January and had been pulled out of it with his son's hands. He was sitting on the cold ground with his back against the stone. Not facing it. Leaning on it." },
        { n: "The way you'd sit back to back with somebody on a long train journey. He didn't get up when they came. He didn't say anything. He had a can of coffee in his hands that he wasn't drinking, and when the monk began he closed his eyes and stayed exactly where he was." }
      ], else: [
        { n: "His father was there first. Mr. Iori, in a coat too thin for February, shaved, his hair combed, sober; standing at the stone with his hands in his pockets. He'd come on the first train. He didn't say anything." },
        { n: "When Yukari came up the path he took one hand out of his pocket and held it out to her, without looking, and she took it, and they stood like that through all of it, holding hands, not looking at each other, like two people waiting at a crossing." }
      ] }
    ] },
    { n: "His cap was still on the back of his chair at the dorm. Nobody had moved it and nobody would. So Yukari had brought the headphones instead, the ones she'd bought him for the third term and pretended she hadn't. She couldn't put them down." },
    { n: "She stood in front of the stone through the whole of the sutra with them in both hands, winding the cord round her fingers and unwinding it, and Solar watched her try three times to set them on the step and three times not do it." },
    { choose: [
      { t: "(Take the headphones from her. Put them on the stone for her.)", flag: 'eqx-bt-a5-phones-left', then: [
        { s: 'yukari', f: 'sad', t: "I can't. I keep going to and my hands won't. It's stupid. They're headphones." },
        { n: "She held out her hand. Yukari looked at it. Then she gave them to her, all at once, shoved them at her like something hot, and turned away." },
        { n: "Solar hung them over the top of the stone, the band across it and the cups down either side, the way he'd hang them round his neck when he was about to say something stupid. They sat crooked. She didn't straighten them." }
      ] },
      { t: "(Leave it with her. It's hers to put down.)", then: [
        { n: "She didn't. She stood beside Yukari, close, and let her wind and unwind the cord, and at the very end, after the monk had finished and everyone had bowed and the cold had got into everyone's feet, Yukari put them round her own neck." },
        { n: "And walked down the path in them to school, and wore them all day, in class, round her neck with nothing plugged in, and no teacher said a word to her." }
      ] }
    ] },
    { n: "Akihiko stood at the back with his hands open. They'd been open since the courtyard. Solar had folded them for him on the stairs on Saturday night and they'd stayed folded for an hour and then come open again on their own, in his sleep, he said." },
    { n: "He stood at the back of the little crowd with them open at his sides like a man showing he wasn't carrying anything, and at the end, when everybody bowed, he bowed too, lower than anyone, and stayed down." },
    { n: "Fuuka had no headset. She hadn't worn one since the eighteenth. She had her hands in her coat pockets, clenched, and her face was white and dry, and when the monk said Junpei's name in the sutra she flinched, very slightly, like somebody hearing a voice on a line they'd thought was closed." },
    { n: "Ken had his notebook. He'd got to a hundred and four. He didn't read any of it out. He tore the last page out, very carefully along the fold, and folded it into a square, and put it under the edge of the stone, at the back, where the wind wouldn't get it." },
    { n: "Solar saw the top line before it went under. *Every morning said good morning to Koromaru first, before any of us.*" },
    { n: "Mitsuru read the name aloud at the end. She'd read all of them aloud, at the funeral hall in December, every name of the year, standing very straight; she'd done it again in January. She read this one the same way." },
    { n: "Then she stopped, and stood with the paper in her hand, and Solar saw that there was nothing else on it, and that Mitsuru had brought a paper with one name on it so that she'd have something to hold.", sfx: 'page' },
    { s: 'mitsuru', f: 'sad', t: "Iori Junpei. Gekkoukan, third year, class F. He was very brave. He'd have been appalled to hear me say so." },
    { s: 'yukari', f: 'neutral', t: "...Yeah. He would. He'd make you say it again so he could record it." },
    { n: "Then she wiped her face with her sleeve, hard, once, and looked at her watch." },
    { s: 'yukari', f: 'neutral', t: "Okay. Okay. Come on. We'll be late.{|} He'd hate that." },
    { s: 'yukari', f: 'sad', t: "No he wouldn't. He'd love that. He'd be so happy right now. Come on." },
    { n: "They walked down the hill to school together in a long untidy row, the six of them, the rule. Nobody was in step.", sfx: 'steps-snow' },
    { n: "At the gate the persimmon was still bare, but at the tips of the branches, if you looked, the buds had started, small and hard and dark as knuckles. Solar looked. She didn't say anything about it." },
    { n: "She went in to first period and sat at her desk by the window and answered the register." },
    { n: "When the teacher got to *Iori*, he said it, and waited, and looked up at the empty desk by the window with a small puzzled frown, as if he'd forgotten why he'd stopped; and marked something; and moved on." },
    { n: "When he got to her he said *and, ah,* and looked at the box, and moved on, and so did she." }
  ] },

  // ── 2/22 · one knock ────────────────────────────────────────────────────────────────────────────────────────────────
  // Late. Elizabeth's rounds (links/parents-runners.js rank 10: "she'd clearly told several people already") reach Solar last:
  // the doors' terms as story-act5.js 3/1 repeats them. Her 2/27 rank is her own; nothing here touches it.
  { id: 'eqx-bt3-knock', date: '2/22', slot: 'late', consumes: true, title: 'one knock', place: "Iwatodai Dorm · Solar's Room", time: 'Late Night',
    cast: { solar: 'Solar', elizabeth: 'Elizabeth', haechan: 'Haechan' },
    scene: [
    { place: "Iwatodai Dorm · Solar's Room", time: 'Late Night', bg: 'eqx-solar-dormroom-night', music: 'night' },
    { n: "At half eleven, somebody knocked on her door. Once.", sfx: 'knock' },
    { n: "Solar was sitting on her bed with her back to the wall and her knees up, not reading. She didn't move. Her whole body went still in the way it had learned this year, the way a rabbit goes still in a field, every hair on her arms up." },
    { n: "Once. Not twice. She counted the silence after it, the way everyone in the dorm counted now without knowing they did it: one second, two, three, five. Nothing. No second knock. No voice." },
    { n: "Then, through the door, mild, a little apologetic, the voice of someone who had been doing this for several nights and was tired of it:" },
    { s: 'elizabeth', f: 'neutral', t: "Once. I know. I'm doing it on purpose. I find it saves everyone a great deal of time." },
    { n: "Solar opened the door. Elizabeth was standing in the hallway in her black coat with her book under her arm, alone, with her free hand still raised and folded into a small polite fist, as if she'd been considering whether to knock again and had decided, firmly, against it.", sfx: 'door-open' },
    { s: 'elizabeth', f: 'neutral', t: "Good evening. May I come in? I'm told it's polite to ask. I've asked forty people this week and I'm beginning to think it's a sort of game." },
    { s: 'solar', f: 'neutral', t: "...Forty?" },
    { s: 'elizabeth', f: 'neutral', t: "Forty-one doors. You're the last. I saved you. I can't decide yet whether that was kind." },
    { n: "She came in. She looked round the room the way she looked at everything outside the Velvet Room, with an attention so complete it made you see your own things freshly: the bed, the desk, the window with the town in it, the book on the desk with a pressed leaf sticking out of the top, the three of everything Solar had never quite noticed she kept." },
    { n: "Three hair ties. Three pens. Three photographs, face down." },
    { n: "Then she sat down on the end of the bed without being asked, which she'd never done, and put her book on her knees, and for a second she looked less like the attendant of anything and more like a woman who'd been walking up and down stairs for six nights in good shoes." },
    { place: "Iwatodai Dorm · Solar's Room", time: 'Late Night', bg: 'eqx-solar-dormroom-night', music: 'velvet', soft: true },
    { s: 'elizabeth', f: 'neutral', t: "The doors. After the fifth. If there is an after, which I'm told I'm not to say in that tone of voice, so I shan't." },
    { s: 'elizabeth', f: 'neutral', t: "They'll open. I'll open them. Along the edge of the field, as many as are needed. Each of them goes home to wherever it goes home to. You'll know yours when you see it. Everybody always does. It's the least mysterious thing about them, truly." },
    { s: 'elizabeth', f: 'neutral', t: "Nothing crosses that you aren't holding. That's the only rule. Whatever's in your hands when you go through, goes with you. Whatever isn't, stays. I've been advising everyone to hold very little." },
    { s: 'solar', f: 'neutral', t: "Why?" },
    { s: 'elizabeth', f: 'neutral', t: "Because people who hold a great many things at a door tend to stop at it, to see what they can put down. And then they're standing in a doorway. And I've learned, this year, rather more than I wished to about what happens to people who stand in doorways." },
    { n: "She said it pleasantly. She looked at her own gloved hands on the cover of the book." },
    { s: 'elizabeth', f: 'neutral', t: "Your father, the one with the cufflinks, emptied every pocket he had. He's got it down to a pen and a telephone. Mr. Kim asked if he might carry a dog." },
    { s: 'elizabeth', f: 'neutral', t: "I said that would depend a good deal on the dog. He said twenty-seven kilos. I said then he had better practice. I understand he has carried Nana up the dormitory stairs every evening since, and that the dog permits it." }, // Dec 13 2026 (Kat's answers) (three fathers: name which one) // Dec 29 2026 (Kat): bring nana (he is here, and goes home held)
    { s: 'elizabeth', f: 'neutral', t: "Ken asked if Koromaru could come with him. I said Koromaru was already home. Ken said he knew that. He just wanted to have asked." },
    { s: 'solar', f: 'sad', t: "...{_Which door is mine_}?" },
    { n: "Elizabeth looked at her. For a long time, the way she'd looked at her the very first night, over the table in the red room, with the book open between them at a page with four handwritings on it." },
    { s: 'elizabeth', f: 'neutral', t: "I don't know. That's rather the whole point of you, isn't it." },
    { s: 'elizabeth', f: 'neutral', t: "Everyone else I've spoken to this week has one door, or two, at a pinch. You have more doors than I have fingers. I'd tell you which, if I knew. I'd tell you which I'd choose, if I were you, if you asked me to. You won't ask me. You've stopped asking people things, this year. I've noticed." },
    { choose: [
      { t: "(Make her tea. She looks like she needs it.)", flag: 'eqx-bt-a5-door-tea', then: [
        { n: "She went down to the kitchen and made tea in the dorm's chipped pot, and brought it up on a tray with two cups, and Elizabeth looked at the tray in her lap as if she'd been handed a small animal.", sfx: 'clink' },
        { s: 'elizabeth', f: 'surprised', t: "...Oh. Thank you. Nobody's made me tea this week. Forty-one doors, and everyone so sad, and nobody thought of it. I didn't either. I make tea for a living." },
        { n: "She drank it slowly with both hands round the cup. Plain white cup, the dorm's own. She didn't say anything about the new set in the Velvet Room, and Solar didn't ask." }
      ] },
      { t: "(Walk her back down to the red door.)", flag: 'eqx-bt-a5-door-walk', then: [
        { n: "She walked her down. Through the dorm in the dark, past the third-floor stairs where the two fathers were sitting up, who nodded; past the dining room, where the mothers were; out into the cold, down the hill, to the strip, to the red door in the Paulownia passage that nobody else could see." },
        { n: "Elizabeth didn't say anything on the way. At the door she stopped and turned.", sfx: 'door-open' },
        { s: 'elizabeth', f: 'neutral', t: "Thank you. I've walked everyone else home. It was nice to be walked." }
      ] },
      { t: "What will you hold?", flag: 'eqx-bt-a5-door-hold', then: [
        { n: "Elizabeth looked surprised. Actually surprised: her eyebrows went up, and stayed up." },
        { s: 'elizabeth', f: 'surprised', t: "...Do you know, nobody's asked me that. Not one of the forty." },
        { ifFlag: 'eqx-eliz-given', then: [
          { s: 'elizabeth', f: 'neutral', t: "My book, I expect. I generally do. And a soybean, if I'm honest. You gave me one, and I've never been given anything to hold through a door before, so I haven't put it down." }
        ], else: [
          { s: 'elizabeth', f: 'neutral', t: "My book, I expect. I generally do. Very little else. I've never been given anything to hold through a door. It hasn't come up." }
        ] },
        { s: 'elizabeth', f: 'neutral', t: "Isn't that silly.{|} Don't tell Theo." },
        { n: "She heard herself say it. Solar watched her hear it. She didn't take it back. She sat very still on the end of the bed, with the book on her knees, and let it be said." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Hallway', time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night', soft: true },
    { n: "Haechan was in the hallway when she came back up. Sitting on the floor outside his own door with his back against it and his knees up, in his hoodie, exactly the way she'd been sitting on her bed. Waiting. He'd heard the one knock. Everyone in the corridor had heard the one knock." },
    { s: 'haechan', f: 'neutral', t: "...She did mine on Thursday. I just like hearing it. She does a very good *I'm told it's polite to ask*." },
    { s: 'solar', f: 'neutral', t: "What are you holding?" },
    { n: "He looked at her. He held both hands up between them, empty, palms out, fingers spread, and turned them over, and back." },
    { s: 'haechan', f: 'neutral', t: "That's the thing. I've been trying to work it out all week. I don't think it's a thing." },
    { n: "He put his hands down on his knees. He didn't say anything else, and he didn't ask her anything, and she sat down on the floor of the corridor beside him with her back against his door, and they stayed there till the red came and went, and nobody knocked on anything." }
  ] },

  // ── 2/26 · lit ──────────────────────────────────────────────────────────────────────────────────────────────────────
  // Saturday, late: a week to the finale. After 2/18 the Well has no floors, only the rope. Haechan never asks her for anything.
  { id: 'eqx-bt3-lit', date: '2/26', slot: 'late', consumes: true, title: 'lit', place: 'Gekkoukan High · Courtyard', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan', fuuka: 'Fuuka' },
    scene: [
    { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', bg: 'iwatodaidorm-stairs-night', music: 'night' },
    { n: "Haechan had said it at dinner, under his breath, to nobody. Later she found him on the stairs with his shoes already on, not going up and not going down." },
    { s: 'haechan', f: 'neutral', t: "One week." },
    { s: 'solar', f: 'neutral', t: "I know. I can count." },
    { s: 'haechan', f: 'serious', t: "...{.I want to look at it.}." },
    { s: 'solar', f: 'serious', t: "Me too." },
    { n: "That was the whole plan." },
    { place: 'Gekkoukan High · Courtyard', time: 'Late Night', bg: 'eqx-courtyard-well-evening', music: 'night' },
    { n: "They went over the school fence at twenty past eleven, which was against Mitsuru's rule twice, because there were two of them and because it was the school fence." },
    { n: "The courtyard at night. Frost on the paving, white in the light from the one lamp over the side door. The persimmon by the gate behind them a scribble against the orange sky." },
    { n: "And the well in the middle of the yard with its low stone lip and the rope hanging into it out of nothing, gold, faintly lit, the only warm-colored thing for a mile." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "They sat on the lip. Side by side, legs over the inside, over the drop, which was stupid and which neither of them mentioned. Below their feet the rope went down into the dark, straight, very straight, for a very long way." },
    { n: "There were no floors anymore. Since the eighteenth. You could feel it sitting there: no Doorstep, no Hills, no Road, no rooms lit and unlit going down. Only the rope, and the long fall, and at the bottom of the fall, the field. And in the field, something that had nearly got to the top." },
    { s: 'haechan', f: 'neutral', t: "...Chenle says it's being very polite down there now. I asked him what that means. He said, *you know when you've done something to someone and they say it's fine.*" },
    { s: 'solar', f: 'neutral', t: "That's the worst thing he's ever said." },
    { s: 'haechan', f: 'neutral', t: "Right? He's twelve percent of the reason I can't sleep." },
    { n: "He had his hands in the pocket of his hoodie. She had hers under her thighs on the cold stone. They sat. The town went on behind them, a car somewhere, the monorail's last run sliding over the bay like a lit zip." },
    { s: 'haechan', f: 'neutral', t: "You know the bit in the story I always thought was weird? When I was a kid. The sister's scared of the dark, right. Of being looked at at night. So the brother goes, fine, you take the day. And she does. And then she shines so bright nobody can look at her." },
    { s: 'haechan', f: 'neutral', t: "And I always thought, that's a weird trade. She was scared of being looked at. So now she gets looked at all day, by everybody, forever. She just makes it hurt to do it." },
    { n: "Solar didn't say anything. Her body did, before she'd decided anything: her shoulders came up, a little, and her chin went down, and her face arranged itself, all by itself, into the face she used at every table in every world, pleasant and bright and finished, the face you couldn't look straight at. She felt it happen. She felt him see it happen." },
    { s: 'haechan', f: 'neutral', t: "...Yeah. That one." },
    { s: 'haechan', f: 'neutral', t: "You don't have to put it away. I'm just saying I see it. I've always seen it. In both lives. It's not as bright as you think." },
    { place: 'Gekkoukan High · Courtyard', time: 'The Red Hour', bg: 'eqx-courtyard-well-night', music: 'darkhour', soft: true },
    { dark: true },
    { n: "At midnight it went red. The lamp over the side door went red and the frost on the paving went pink and the monorail stopped dead over the bay in a line of red windows.", sfx: 'glitch' },
    { n: "The rope didn't change. The rope was the same gold in the red as in the dark, as in the day; the one thing in the world the hour couldn't touch." },
    { n: "Haechan took one hand out of his hoodie and put it on the rope." },
    { n: "Nothing.{|} Gold. Warm. He looked at her." },
    { n: "She put her hand on it too. An inch below his." },
    { n: "It lit. The way it had in the field in January: under her hand, daylight, hard and clean, noon-colored, coming out between her fingers; and above it, under his, white, cool, a moon on water." },
    { n: "Brighter than in January. A lot brighter. It went up the rope into the red air above them and down the rope into the dark below them, both lights at once, twisted round each other the way the strands were twisted, all the way down, further than she could see." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And behind them, close, the two of them. Haenim, warm, at her back, a veil she could feel the edge of." },
    { n: "Dalnim behind him, still, patient, cold the way a clear night is cold. Not summoned. Just there. Standing behind them in the frost in the red like two people who'd been waiting outside a room a long time to be called in." },
    { s: 'fuuka', f: 'surprised', t: "...Solar-chan? Haechan-kun? What are you... are you at the well? The rope's... I can see the whole rope. Top to bottom. Like someone's turned a light on in a stairwell. What are you doing?" },
    { s: 'haechan', f: 'smirk', t: "Sitting down. Go back to bed, Fuuka. Nobody's doing anything." }, // Dec 12 2026 (review) (Fuuka is his classmate, not a senpai)
    { s: 'fuuka', f: 'sad', t: "...Okay. Okay. I'm going to pretend I didn't see. It's... it's very pretty. I'm sorry. I'm going now." },
    { n: "The line went quiet. Far below them, at the bottom of the long fall, something stopped breathing. Solar felt it through the rope, through her palm: a held breath, enormous, a whole field holding still to listen." },
    { n: "She took her hand off first. The daylight went out. Then his. The white. The two shapes behind them were gone like breath off glass, and it was just the two of them on a cold stone lip in the red with the rope gold and ordinary between them." },
    { n: "Neither of them said anything for a while." },
    { ifRank: { haechan: 11 }, then: [
      { ifRomance: 'haechan', then: [ // Dec 13 2026 (Kat's answers) (the original 'wants' callback on the romance route, where rank 11 says it)
        { s: 'haechan', f: 'neutral', t: "I told your dad I've got wants. On the stairs. He asked me my intentions like it was nineteen fifty and I said I've got wants, and he wrote it down. I think he wrote it down." }
      ], else: [
        { s: 'haechan', f: 'neutral', t: "Your dad asked me my intentions. On the stairs. Like it was nineteen fifty. And I said I didn't have any, and he wrote it down. I think he wrote it down." } // Dec 12 2026 (review) (rank 11: Solar was there, and 'wants' is only said on the romance route)
      ] }
    ] },
    { s: 'haechan', f: 'neutral', t: "...I want things. I'm not asking you for any of them. I want you to know there's a list. That's all." },
    { s: 'haechan', f: 'neutral', t: "There's a list and it's long and it's got you all over it and I'm not going to read you a single thing off it, because the minute I do it turns into asking, and I'm not doing that. Not this year. Not to you." },
    { s: 'haechan', f: 'neutral', t: "I just didn't want you to go down there next Saturday thinking there wasn't a list." },
    { choose: [
      { t: "There's a list here too.", flag: 'eqx-bt-a5-lit-said', then: [
        { n: "He looked at her. Really looked, the way he did about four times a year, when he forgot to make a face first." },
        { s: 'haechan', f: 'neutral', t: "...Yeah?" },
        { s: 'solar', f: 'neutral', t: "Yeah. I'm not reading you any of it either." },
        { n: "He laughed. Quietly, on the out-breath, a sound like something let go of. He leaned over and put his forehead against her temple, and left it there." },
        { s: 'haechan', f: 'neutral', t: "Good. God. Good. Don't. We'd be here all night." }
      ] },
      { t: "(Don't say anything. Lean on him.)", flag: 'eqx-bt-a5-lit-quiet', then: [
        { n: "She didn't say anything. She leaned. Her shoulder into his, then her head, the whole weight of it, onto him, on the lip of a well over a fall with a rope in it and something at the bottom listening." },
        { n: "He took it. He didn't move. He let out a breath she hadn't known he'd been holding since December." }
      ] }
    ] },
    { ifRomance: 'haechan', then: [
      { n: "When he kissed her it was slow, and careful, as if the stone might tip; and then not careful, his cold hand at the back of her neck under her hair and hers fisted in the front of his hoodie, the frost on the paving and the red in the sky and the whole of the field below them holding its breath, and she didn't care, she didn't care at all who was listening." },
      { n: "They climbed back over the fence at ten past one with her mouth stinging from the cold and his hoodie on her, somehow, over her coat. Neither of them could have said how.", sfx: 'metal' },
      { n: "On the walk home he kept her hand in his, inside the hoodie's front pocket, the whole way, and at the dorm door, in the dark, in the hall, at the bottom of the stairs, he didn't let go of it, and neither did she, and they went up like that, and the door of his room was the nearer one." },
      { n: "Later, much later, with the radiator ticking and the curtains not quite shut and the town gone gray outside, she lay with her ear on his chest and listened to him not saying anything off the list. It was the loudest thing she'd ever heard." } // Dec 13 2026 (Kat's answers) (American spelling)
    ], else: [
      { n: "At one the hour went. They climbed back over the fence. On the walk home he walked on her left, a shoulder's width away, his hands in his hoodie, and every now and then, on the empty streets, he bumped her shoulder with his, once, softly, the way he did, which in his language meant about nine different things, and tonight, she was fairly sure, all nine." }
    ] },
    { dark: false }
  ] }
);
}
