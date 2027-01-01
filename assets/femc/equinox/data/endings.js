/* Persona 3: Equinox · the endings (3/6, the last minutes of the last Dark Hour). Loads after story-act5.js.
   One event, 'eqx-ending' (calendar `end`, 3/6, late; the 3/5 finale's { end } or 12/24's jumps here), branching on the
   eqx-end-* flag the finale (or Christmas Eve) set:
     eqx-end-bad → it's only me          eqx-end-equinox → sun and moon       eqx-end-R → the long way round
     eqx-end-S → before the tide         eqx-end-H → a life nobody arranged    eqx-end-stay (or none) → here, again
   Variants: the Christmas Eve partner (xmas-<id>, or eqx-xmas-grave), and who died this year (dead.<id>, eqx-iori-dead).
   Every ending names its dead (`roll`); the home endings see each cut-rope dead of that world once more, at home, alive and
   not knowing her (`home`). data/flags.js endingName() gives the clears list the same names. Home endings are undated and
   decide nothing in any book. Each closes on an "ENDING · …" card. */
(() => {
  const card = t => ({ n: 'ENDING · ' + t });
  // The year's dead, in the order they died. `lead` opens the roll; the last line is the same on every ending.
  // // Dec 13 2026 (Kat's answers) (`early`: the bad ending leaves on 12/24, before January's dead and the rows)
  const roll = (lead, early) => [
    { n: lead },
    { n: "Mr. Hata, in the bed by the window. Mr. Tanabe, at his little table. Nozomi, at the long one. Three men on a bridge, whose names Mitsuru said out loud in December so that somebody had: Ishida, Kubo, Sakai." }, // Dec 12 2026 (review) (order of death: Edogawa (12/9) moved after Shinjiro and Aigis)
    { ifFlag: 'dead.shinjiro', then: [{ n: "Shinjiro, on the steps, in October, with his coat open, asking whether she'd eaten." }] },
    { ifFlag: 'dead.aigis', then: [{ n: "Aigis, in the water, in November, with her hand still closed on someone else's coat." }] },
    { n: "Mr. Edogawa, in the persimmon tree. Theodore, on the velvet, who held a door." }, // Dec 12 2026 (review) (order of death: Edogawa 12/9, then Theodore 12/21)
    ...(early ? [] : [{ n: "Bunkichi, in his temple coat, in January, waiting for a boy to come home." }]), // Dec 13 2026 (Kat's answers) (not on the 12/24 bad ending)
    { ifFlag: 'eqx-iori-dead', then: [{ n: "Mr. Iori, shaved, his hair combed, three hundred and twenty days sober." }] },
    { ifFlag: 'dead.cherry', then: [{ n: "Cherry, in her apron, with one hand still shaped round a sleeve." }] },
    { ifFlag: 'dead.chaewon', then: [{ n: "Chaewon, counting." }] },
    { ifFlag: 'dead.sakura', then: [{ n: "Sakura, listening." }] },
    { ifFlag: 'dead.kazuha', then: [{ n: "Kazuha, on the tips of her toes." }] },
    { ifFlag: 'dead.eunchae', then: [{ n: "Eunchae, on a note." }] },
    { ifFlag: 'dead.mark', then: [{ n: "Mark, with his hands over keys, and a letter nobody opened." }] },
    { ifFlag: 'dead.junpei', then: [{ n: "Junpei, in February, who opened somebody's hand one finger at a time and fell with the piece of rope still in his." }] },
    early ? { n: "And the ones whose names nobody learned. The woman from the flower shop. The station grandmother. Everyone who'd said yes to supper. Every rice cake." } // Dec 13 2026 (Kat's answers) (no rows yet on 12/24)
      : { n: "And the ones in the rows whose names nobody learned. The woman from the flower shop. The station grandmother. Everyone who'd said yes to supper. Every rice cake." }
  ];
  // Hanne, on every route but the true one: held, crippled, through a door of her own.
  const hanneHome = [
    { n: "Hanne went through a door at the end of the last row. Elizabeth opened it for her herself. She had the viola case in her good hand and four fingers that worked, and Solar held her other hand all the way to the threshold, and let go there, because Hanne asked her to. *Somebody held me,* she said, on the step. *I'd like to go home and see if it lasts.*" }
  ];
  // Elizabeth, on every route but the true one.
  const elizabethRoom = [
    { n: "Elizabeth closed the doors behind them, one by one, as each of them went through. When the last of them was through, she went back to the Velvet Room, and stood in front of the last door, the one with the red line under it, and held it for exactly as long as it took to shut. Not a second longer. She'd decided that, she said, in February. She'd been practicing.", sfx: 'door-close' } // Dec 13 2026 (Kat's answers) (American spelling)
  ];
  // The bottom of the Well at the end of the hour (every ending but the bad one).
  const lastHour = [
    { place: 'The Well · The Bottom', time: 'The Red Hour', bg: 'eq-well-8', music: 'tender' },
    { n: "They came out of the field at the last minutes of the last Dark Hour, the living, with the doors standing open along its edge in a long line under the stars, each one a different shape, each one with a light under it of a different color, gold and green and white, and one, at the very end, red." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Nobody talked much. People found their own doors. They knew them by the light, and the smell, and the sound coming through: a radiator banging, a ship's horn, a dog barking at nothing." },
    { dark: true }
  ];

  // ── Runners · the long way round ──
  const runners = [
    ...lastHour,
    ...roll("She went last. She stood at the edge of the field before her door and said their names, all of them, out loud, the way Mitsuru had in December, because somebody had to before she left."),
    { ifFlag: 'eqx-yunjin-staying', then: [ // Dec 13 2026 (Kat's answers) (Yunjin isn't first through the salt door when she's staying)
      { n: "Then the others went. The Incheon people through a door that smelled of salt, Haechan's other half of himself first, and the trio, and the Lees, Taejoon with one hand on Miseon's back below the seam, very lightly, the way she let him now. The Seoul people through a door with gym lights under it; Jungwon held it, and then Jihoon held it for him, which made Jungwon laugh. The Kims last of theirs, Mr. Kim with twenty-seven kilos of white dog in both arms and refusing all help, Mrs. Kim turning on the threshold to look at her with both hands over her mouth." } // Dec 29 2026 (Kat): bring nana
    ], else: [
      { n: "Then the others went. The Incheon people through a door that smelled of salt, Yunjin first, then Haechan's other half of himself, and the trio, and the Lees, Taejoon with one hand on Miseon's back below the seam, very lightly, the way she let him now. The Seoul people through a door with gym lights under it; Jungwon held it, and then Jihoon held it for him, which made Jungwon laugh. The Kims last of theirs, Mr. Kim with twenty-seven kilos of white dog in both arms and refusing all help, Mrs. Kim turning on the threshold to look at her with both hands over her mouth." } // Dec 29 2026 (Kat): bring nana
    ] },
    { ifFlag: 'eqx-yunjin-staying', then: [
      { n: "Not Yunjin. Yunjin stood back from the salt door and let it close, and went up the rope with S.E.E.S. instead, to the dorm, to the room at the end of the hall that somebody had to keep made up. She'd said yes in the summer to *stay where nobody dies*. She'd meant it. She held Solar's face in both hands at the foot of the rope and didn't say goodbye, and Solar didn't either, and it was the saddest thing that happened that night." }
    ] },
    ...hanneHome,
    { n: "S.E.E.S. went back up the rope. They were already home. That was the thing about them; they'd always been home. Akihiko last, and he looked back from halfway up, once, and lifted one hand off the rope, open, and then took hold again and climbed." },
    ...elizabethRoom,
    { dark: false },
    { music: 'world-runners' },
    // CG: eqx-runners-sill — snow banked on the sill of a narrow dorm-room window in grey morning light, pink curtains, a bell tower white with frost outside, a phone on the desk lit with messages.
    { cg: 'eqx-runners-sill' },
    { n: "Snow on the sill." },
    { n: "That was the first thing. Snow on the sill of a narrow window, and pink curtains, and a radiator banging, and through the wall a hairdryer going and Hyein swearing at it in a voice that cracked on the second word, and Hanni's laugh. A bell tower out the window, white with frost. Syracuse. Or Manhattan, a room on the Upper East Side with the same snow on its sill; she was never afterward sure which she'd woken in first, and it didn't matter, because the snow was the same." },
    { n: "Her phone on the desk, lit. The girls' chat. Nobody had asked where she'd been. Her mother's thread, at the top: *call me when you wake up. love you*.", sfx: 'beep' },
    { n: "She called." },
    { cg: null },
    { ifFlag: 'xmas-haechan', then: [
      { n: "In the afternoon, when the snow had stopped, she walked across the quad without deciding to, and he was there on the steps of the music building, of course he was, with his hands in his jacket pockets and his headphones round his neck, not looking at the door, looking at the street.", sfx: 'steps-snow' },
      { n: "He looked at her. Flat. Then not. He'd come the long way round, too; she didn't ask how. He had two lives and he'd brought both of them, and he held out one earbud to her, and the song in it was hers, and it had an ending now." },
      { s: 'haechan', f: 'neutral', t: "...Every world. Told you.{|} This one counts." }
    ] },
    { ifFlag: 'xmas-minji', then: [
      { n: "Under the lamppost outside the honors dorm, the flickering one, Minji with her camera, the lens cap on. She took it off when she saw Solar coming. She didn't lift the camera. She just stood there under the lamp with it hanging from her wrist, looking, with nothing between them; and the lamp held steady, for once, the whole time." }
    ] },
    { ifFlag: 'dead.mark', then: [
      { n: "On the way back across the quad she heard a piano through an open window in the music building. Four notes, and then the fifth, the one she'd always known. She stopped under the window. Mark came to it to shut it against the cold, and saw a girl on the path looking up, and smiled at her, politely, the way you smile at a stranger, and shut it." }
    ] },
    { ifFlag: 'dead.sakura', then: [{ n: "That night on a stream on her laptop a caster with a quick bright voice called a Kiriko play in a match Solar wasn't in, and laughed at her own joke, and didn't know her name." }] },
    { ifFlag: 'dead.eunchae', then: [{ n: "On the steps of the student center, a girl on a campus tour turned at the sound of someone singing in the stairwell, and listened, and moved on with her group, and never once looked back." }] },
    { n: "In the spring, on a poster on the wall of the student center, five girls in matching clothes on a stage in Seoul. She stopped in front of it. She didn't know why. She stood there long enough that Hyein came back for her, and looked at the poster, and then at her, and said *what*, and Solar said *nothing*, and they went to get coffee." },
    { n: "Somewhere very far away, in a dormitory by a bay, a room at the end of the girls' hall was kept made up. Its light came on at midnight, sometimes. Nobody had the heart to take the name off the door." },
    { n: "She knew how to be who they needed. She could do it perfectly. Some mornings, now, she didn't." },
    card('the long way round')
  ];

  // ── strangers · before the tide ──
  const strangers = [
    ...lastHour,
    ...roll("Before the door, she said their names. All of them. Yunjin said them with her, under her breath, a half-beat behind, in her gravel voice."),
    { n: "Then the others went. The Syracuse people through a door with a radiator banging behind it, Hanni and Hyein holding hands, Jaehyun with his parents, Solji's hand in Jaesang's and both of them turning back on the step, together, and not saying anything, and going. The Seoul people through a door with gym lights under it. S.E.E.S. back up the rope. Akihiko looked back once from halfway up, and lifted one hand off the rope, open." },
    ...hanneHome,
    ...elizabethRoom,
    { n: "And the salt door, last. The whole house of them went through together. Taejoon first, the way he went first through every door, and then Miseon, and then Yunjin, and the trio, and Jungwon, and Haechan; and her." },
    { dark: false },
    { music: 'world-strangers' },
    // CG: eqx-before-light — a staircase in a quiet Korean house before dawn, one lamp left on at the top, a girl's bare feet on the seventh stair, blue light at the window.
    { cg: 'eqx-before-light' },
    { n: "Before light. The house in Incheon, quiet, cold, the floor heating not yet on. A lamp left on at the top of the stairs. She was sitting on the seventh one." },
    { n: "She didn't remember sitting down. She sat there with her hands in her lap and listened to the house: the sea, far off; the clock in the hall; a door, somewhere below, very softly, and her father's step on the stair under her, stopping.", sfx: 'tick' },
    { n: "He didn't ask. He sat down on the stair below hers, a big silent man in a cardigan, and looked at the lamp." },
    { n: "Her mother's voice from the kitchen, low. *Your father hasn't slept.*" },
    { n: "Nobody said what was coming, or when, or what the date on the kitchen calendar meant. There was a date. There was a tide. The house was waiting for both, the way it always had. She'd come home before either." },
    { cg: null },
    { ifFlag: 'xmas-haechan', then: [
      { n: "In the yard, when the light came, Haechan was by the gate with his hands in his pockets and his breath smoking, looking at the street. Two lives, both of them here this morning. He looked at her through the window. His left hand came up out of his pocket, and he showed it to her, palm out, flat, through the glass. Still got it." }
    ] },
    { ifFlag: 'xmas-jungwon', then: [
      { n: "Later, at the breakfast table, Jungwon across from her, very upright, eating, two lives in one careful face. Under the table, without looking up from his rice, he put his hand flat on the floor between their feet. Near. That was all. Near." }
    ] },
    { ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae'], min: 4 }, then: [ // Dec 13 2026 (Kat's answers) (all four gone: none of them knows her; fewer: the ones who crossed remember)
      { n: "In Songdo, that afternoon, Yunjin went to the dance studio, the way she did on Thursdays. Her friends were warming up at the barre. They said *unnie, you're late*. They didn't know where she'd been. They didn't know where they'd been. They laughed at something on a phone, and Yunjin stood in the doorway and watched them laugh, alive, at a barre, not knowing, and then went and took her place at the end of the line." }
    ], else: [{ ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae'], min: 1 }, then: [
      { n: "In Songdo, that afternoon, Yunjin went to the dance studio, the way she did on Thursdays. Her friends were warming up at the barre. They said *unnie, you're late*. Not all of them had been where she'd been; the ones who had looked up and held her eyes in the mirror a second too long, and said nothing. The ones who hadn't didn't know where they'd been. They laughed at something on a phone, and Yunjin stood in the doorway and watched them laugh, alive, at a barre, not knowing, and then went and took her place at the end of the line." }
    ] }] },
    { n: "Somewhere very far away, in a dormitory by a bay, a room at the end of the girls' hall was kept made up. Its light came on at midnight, sometimes." },
    { n: "She knew how to be who they needed. She could do it perfectly. Some mornings, now, she sat on the seventh stair until the light came, and didn't." },
    card('before the tide')
  ];

  // ── HOAX · a life nobody arranged ──
  const hoax = [
    ...lastHour,
    ...roll("She said their names before she went. Jungwon held her hand while she did, and when her voice went, he said the next one for her, and then gave it back."),
    { ifFlag: 'eqx-yunjin-staying', then: [ // Dec 13 2026 (Kat's answers) (Yunjin said yes to staying: she goes up the rope)
      { n: "Then the others went. The Syracuse people through the radiator door. The Incheon people through the salt door; not Yunjin, who stood back from it with her hand held out flat to the space on her left, and let it close, and went up the rope with S.E.E.S., to the room at the end of the hall that somebody had to keep made up." }
    ], else: [
      { n: "Then the others went. The Syracuse people through the radiator door. The Incheon people through the salt door, Yunjin last, turning on the threshold with her hand held out flat to the space on her left." }
    ] },
    { n: "Haechan stood at the salt door with his hands in his pockets. He'd said, in the spring, that he wouldn't come looking. That had been the deal. He'd broken it once, coming down a rope in April. He looked at her now across the line of doors, and she saw him decide to keep it again; and this time she knew, absolutely, that he could have broken it, that he could come through any door he liked, now, two lives and all, and wasn't going to. Not because he couldn't. Because it was hers." },
    { s: 'haechan', f: 'neutral', t: "...Go on.{|} Go be vice president of something." },
    { n: "He went through. He didn't look back. He'd never once looked back; it was the most him thing in any world." },
    ...hanneHome,
    { n: "S.E.E.S. went back up the rope. Akihiko looked back once from halfway, and lifted one hand off the rope, open." },
    ...elizabethRoom,
    { dark: false },
    { music: 'world-hoax' },
    // CG: eqx-hoax-keys — a girl's hand holding a set of car keys under a winter street lamp outside a house in Seoul, a small dog's nose pressed to the glass of the front door behind her.
    { cg: 'eqx-hoax-keys' },
    { n: "The Kims' front step, at night, in the cold, the porch light on. She was standing on it with something in her hand. Car keys. The little silver car's. She didn't know how she had them." },
    { n: "Behind the door, a dog. Nana, nose to the glass, going absolutely out of his mind." },
    { cg: null },
    { n: "Her mother opened the door before she knocked. Of course she did. She didn't buy cover stories. She looked at her daughter on the step for a long moment and said *rice in the cooker*, and then her face went, and she pulled Solar in by the coat.", sfx: 'door-open' },
    { n: "On the hall table, her phone. The council chat, two hundred messages. Jungwon's thread, at the top. *Home?* Just that. Her boyfriend, here, at home, the way he'd been before any of it." },
    { ifFlag: 'xmas-jihoon', then: [
      { n: "And under it, Jihoon's. *u made it?* and then, a minute later, *not that it matters*. And then, a minute after that: *come outside*." },
      { n: "His car was at the end of the street with the engine running and the lights off. She stood in the hall with her coat still on and both threads open in her hand, the two of them, the scandal and the boy, and nobody had broken up with anybody, and nobody was going to, and it was the most honest she'd ever been in her life." }
    ] },
    { ifFlag: 'xmas-jungwon', then: [
      { n: "She went out to the gate in her socks. He was there. He lived a block away. He'd been standing at the gate for an hour, his watch running, a list in his pocket he wasn't going to read. He didn't ask where she'd been. He'd been there." }
    ] },
    { ifFlag: 'dead.cherry', then: [{ n: "At school on Monday, Cherry came down the hall with her bag over one shoulder, laughing at something on her phone with Jihoon's crew. She passed Solar at the lockers and said *hey, VP* the way she always had at home, the way she'd said it before any of it, and kept walking." }] },
    { ifCount: { of: ['dead.kazuha', 'dead.eunchae'], min: 2 }, then: [{ n: "In the music room at lunch, two girls from the year below were practicing, and stopped when the vice president came in, and bowed, and waited politely for her to go." }], else: [{ ifCount: { of: ['dead.kazuha', 'dead.eunchae'], min: 1 }, then: [{ n: "In the music room at lunch, a girl from the year below was practicing, and stopped when the vice president came in, and bowed, and waited politely for her to go." }] }] }, // Dec 13 2026 (Kat's answers) (two girls only if both died: the one who lived remembers)
    { n: "Somewhere very far away, in a dormitory by a bay, a room at the end of the girls' hall was kept made up." },
    { n: "Nobody had arranged any of it. She drove, the next week, for the first time, with her mother in the passenger seat gripping the door, nowhere in particular. Nowhere anybody needed her to be." },
    card('a life nobody arranged')
  ];

  // ── Stay · here, again ──
  const stay = [
    ...lastHour,
    ...roll("She said their names in the field. Everyone who was going stood and listened."),
    { n: "Then the doors. She went to every one of them. That was what staying meant this time: you stood at the door, and said goodbye, and the door was the one that closed." },
    { n: "The radiator door. Hanni and Hyein, who wouldn't let go of her until Jaehyun physically separated them, gently, a hand on each. Solji, who held her face in both hands at the threshold and didn't say *come home*. She'd stopped saying it. She said *eat*, and *sleep*, and *I'm so proud of you I can't see*, and then Jaesang took her through." },
    { n: "The salt door. Taejoon, who looked at her for a long time and said nothing very loudly. Miseon, who let her hair down, there, on the step, the long pin out, and put it in Solar's hand." }, // Dec 13 2026 (Kat's answers) (Yunjin at the salt door only if she's going)
    { ifFlag: 'eqx-yunjin-staying', then: [
      { n: "Not Yunjin. Yunjin stood beside her at the salt door and watched it close, with her hand held out flat to the space on her left, and Solar put hers in it." }
    ], else: [
      { n: "{_Yunjin_}." }
    ] },
    { n: "The door with gym lights. Mrs. Kim, who gave her a car key. Mr. Kim, crying. The council. The crew." },
    { n: "Her parents. Three pairs of them. At three doors. She said goodbye to every one of them, at the door, with her own mouth, which she had never once in any life done before." },
    ...hanneHome,
    ...elizabethRoom,
    { n: "And then the field was empty but for the dead in their rows and the ones who were staying. And the rope." },
    { dark: false },
    { music: 'tender' },
    // CG: eqx-stay-morning — the Iwatodai dorm lounge in early spring morning light, a girl alone at the window in a borrowed sweater, the room behind her quiet, a dog asleep across the doorway.
    { cg: 'eqx-stay-morning' },
    { n: "Morning. The dorm. Spring, nearly. The lounge was very quiet." },
    { n: "The bridge had closed behind them. She'd felt it go. A long sigh through the whole town, like a house settling after a party. Three worlds had lost her again, and this time she'd said goodbye at the door." },
    { cg: null },
    { ifFlag: 'eqx-xmas-grave', then: [
      { n: "She went to the cemetery in the afternoon. His stone, near the back wall. Somebody had left a bowl on the step with a plate over it. She stayed here alone. That was the shape of it now. Here, and alone, and choosing it every morning." }
    ] },
    { ifFlag: 'xmas-akihiko', then: [
      { n: "Akihiko came down at six from his run with his hair wet and stood in the lounge doorway, looking at her at the window. He didn't say anything. He'd learned not to. He came and stood beside her, not touching, his hands open at his sides; and she took one, and closed it round hers herself, and he let her." }
    ] },
    { ifFlag: 'xmas-shinjiro', then: [
      { n: "Shinjiro was already in the kitchen. He'd made breakfast for two. He'd never made breakfast for two in his life. He put the bowl down in front of her and stood there with his arms folded, braced, and said *...so you're staying*, and she said *I'm staying*, and he turned round to the sink for a while.", sfx: 'set-down' }
    ] },
    { ifFlag: 'xmas-haechan', then: [
      { n: "Haechan was asleep on the lounge sofa with his headphones on. He'd stayed. Two lives, two worlds, and he'd let the doors to both of them close and stayed in a third, because he wanted to, and he'd told her so in the field in so many words: *I'm not staying for you. I'm staying because I want to be where you are. That's different. Write it down.* She'd written it down." }
    ] },
    { ifFlag: 'xmas-jungwon', then: [
      { n: "Jungwon was at the dining table with a list, a new one, headed *Here*, and nothing under it yet. He looked up when she came in and turned it round to show her. *I thought we could fill it in,* he said. *Both of us. As we go.*" }
    ] },
    { ifFlag: 'xmas-jihoon', then: [
      { n: "Jihoon was on the front step smoking, which he'd promised not to, and he put it out when he saw her, which was new. *Nobody's watching,* he said. *Here. Nobody's watching at all.* He said it like it frightened him. He held out his hand anyway." }
    ] },
    { ifFlag: 'xmas-minji', then: [
      { n: "Minji was at the window with her camera. She'd stayed. She turned it round and gave it to Solar and said *you do it, this time, you keep the record*, and Solar filmed her, in the spring light, and the lens cap went in the bin." }
    ] },
    { n: "Somewhere very far away, three rooms in three houses were kept made up." },
    { n: "Here, the room at the end of the second-floor hall had its light on. Hers. Nobody needed her to be anybody. She sat in it in the mornings and found out who that was." },
    card('here, again')
  ];

  // ── Equinox (true) · sun and moon ──
  const equinox = [
    ...lastHour,
    ...roll("They said the names together, all of them, at the foot of the rope. Nobody's name was missing from among the living. That was the only reason they could climb it."),
    { n: "And Hanne. In the field, among the rows, where she'd fallen. They found her viola on the stalks above her, unbroken, four strings and a gap. She was lying on her back with her eyes open and her hands open, both of them, all ten fingers. Whole. Nobody could say how." },
    { n: "Nobody had asked her. That was the last thing she'd been given: that." },
    { dark: false },
    { music: 'hopeful' },
    // CG: eqx-sun-moon-sky — a sky divided exactly in half, day on one side and night on the other, a sun and a moon level with each other on either side of a golden rope that hangs down between them to a city below.
    { cg: 'eqx-sun-moon-sky' },
    { n: "Up the rope. All of them, the last time. And at the top, where the Well came up into the courtyard, there was no courtyard. There was sky. All of it, at once, day on one side and night on the other, exactly halved, the line between them running straight down the golden rope." },
    { n: "Haenim went on up. Solar felt her go. Out of her, gently, the way a held breath goes; up the rope, unveiled, into the day half of the sky, and stayed there. And Dalnim beside her, out of Haechan, into the night half, pale, level with her." },
    { n: "The sun and the moon. In one sky. Neither of them chasing the other." },
    { cg: null },
    { n: "Solar didn't have a Persona anymore. Neither did Haechan. She looked at her hands. Nothing. No veil, no gold, no light. Ordinary hands. He looked at his and laughed, once, out loud, like he'd put something heavy down." },
    { n: "Everyone else kept theirs. S.E.E.S. had a world to go on looking after. But the Dark Hour went out of Iwatodai that night and never came back, red or green. Mitsuru stood in the courtyard at 12:01 and watched the town not change color, and sat down on the edge of the well with her hand over her eyes." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "At the very bottom of the rope, when they looked down for the last time, there was something tied to it. A ribbon. Pink. Small. Knotted to the last strand by someone with no time to do it properly. Nobody had seen it on the way down. Solar didn't untie it." },
    { n: "Elizabeth stood at the top of the rope with the book closed under her arm. She'd left the Velvet Room. She said so as if it were a small thing. She'd asked herself whether to stay there, she said, and she'd found that nobody was asking her anything, and she'd decided she would rather keep this door." },
    { s: 'elizabeth', f: 'happy', t: "It opens twice a year. On the equinoxes. One night each. I'll be here. Somebody has to keep it, and I find I'm rather good with doors, now. I've had the practice." },
    { s: 'elizabeth', f: 'neutral', t: "And on those nights, if you listen at the bottom, I'm told you can hear a viola. Steady. Not wide." },
    { n: "Then everyone went home. All of them. To all three worlds at once, the way she had once before; and this time, every one of them free to come back. Some chose to stay a while longer, here, freely, for nothing; it cost nothing now. Nobody was asked." },
    // CG: eqx-everyone-looks — a girl standing in ordinary spring light in a crowd of people of all ages who are all, at once, looking at her; she is looking back.
    { cg: 'eqx-everyone-looks' },
    { n: "She woke in three places. A room with snow on the sill. A house by the sea before light. A front step in Seoul with a dog at the glass. She didn't choose. She'd never have to again." },
    { ifFlag: 'xmas-haechan', then: [{ n: "And in all three, sooner or later, him. Two lives and no moon, ordinary, hands in his pockets, not asking her anything. He'd never have to either." }] },
    { ifFlag: 'xmas-akihiko', then: [{ n: "And on the first night of spring, at the top of a rope in a courtyard by the sea, a boy with his hands open at his sides, waiting, not holding on." }] },
    { ifFlag: 'xmas-jungwon', then: [{ n: "And Jungwon, in two of them, near. In the third, a list in his pocket, with her name at the top, waiting for spring." }] },
    { ifFlag: 'xmas-jihoon', then: [{ n: "And Jihoon, at the end of a street with the engine running and the lights off, not watching, waiting." }] },
    { ifFlag: 'xmas-minji', then: [{ n: "And Minji, under a lamp that held steady, with the lens cap off and the camera at her side." }] },
    { ifFlag: 'xmas-shinjiro', then: [{ n: "And on the first night of spring, in a dorm kitchen by the sea, a pot on a low flame, and a bowl laid for her." }] },
    { n: "She couldn't stay anywhere for good. She never had to. She'd lost the light that let her shine so bright nobody could look at her." },
    { n: "On the last page, everybody did. All of them, at once, in every world, looking. And she let them." },
    card('sun and moon'),
    // Act VI tell / the handoff (Dec 16 2026; EQUINOX-TECH.md "Act VI groundwork"): on a save the 3/5 gate opened, three lines
    // follow the card, then eqx-s6-begun (the calendar's extension: END() moves to its own last night) and { end: null }
    // (the run is no longer ending), so the game sleeps on instead of the end screen. Every other save: the card ends it.
    { ifFlag: 'eqx-spring-open', then: [
      { n: "The card stayed up a long time. Long enough to notice the light on it hadn't changed." },
      { n: "She woke {!a fourth time!}." },
      { n: "In a room at the end of a second-floor hall, with the curtains open, and the sun exactly where it had been." },
      { flag: 'eqx-s6-begun' },
      { end: null }
    ] }
  ];

  // ── Bad · it's only me ──
  const bad = [
    { place: 'The Oka Boarding House · The Long Table', time: 'Dusk', bg: 'eqx-oka-dining-room-redhour', music: 'eerie' },
    ...roll("Before the door, there had been a roll. Names, said aloud, the way you say them at the end of a year. Nobody said them anymore. Nobody needed to.", true), // Dec 13 2026 (Kat's answers) (the bad ending's roll stops at 12/24)
    // CG: eqx-every-place — a long dining table in a wooden house at an endless dusk, every place set, people of all ages sitting along it smiling with their eyes half closed, a woman in a white apron at the head with her gloved hands folded.
    { cg: 'eqx-every-place' },
    { n: "It was always dusk at the boarding house. That was the first thing she stopped noticing. The light lay long and gold through the shoji, an equinox light, day and night exactly the same length and neither of them ever ending, and the table was always set." },
    { n: "Everyone was there. Everyone who'd come through the door on Christmas Eve behind her. They sat down the long table in the gold, eating, laughing, passing the pickles. Nobody ever had to go home. Nobody was ever the one nobody stopped for. Mrs. Oka went up and down behind the chairs with the teapot, and remembered everyone's tea." },
    { n: "And every evening, after supper, she touched someone on the shoulder, gently, and said *come and help me in the kitchen, child*, and they got up, smiling, and went.", sfx: 'creak' },
    { cg: null },
    { n: "From the next room, after, a sound. Humming. A lullaby. Something wet, and patient, and slow. Everyone at the table heard it. Everyone went on smiling. They'd said yes." },
    { n: "In the morning, which was dusk, there was one chair fewer. Nobody moved the table. It simply fit." },
    { n: "Some of them, she never took to the kitchen. Haechan. Jungwon. Yunjin. Hanni and Hyein. Jihoon. Minji. Jaehyun. Akihiko. Yukari. The six parents, side by side, the mothers' seams aching in the gold. She didn't eat them. She kept them. They sat at the table in their places, asleep with their eyes open, smiling, and she laid their places every night, and cleared them, and laid them again." },
    { n: "Koromaru lay across the front door. He didn't sleep. He never once came to the table. She never once went near him, and he never once stopped watching her." },
    { n: "Nana lay across the door of the room where Solar slept, on the side that wasn't hers. Mrs. Oka stepped over him every night with the tea, and he let her, and he never once wagged his tail." }, // Dec 29 2026 (Kat): bring nana
    { n: "Years. It was impossible to tell how many. The table got shorter and shorter in the gold. And then one evening it was only Solar, and the kept." },
    { n: "Haechan in the chair beside her. Asleep. Smiling. His hand on the table near hers, not touching, open, the way he'd held it out in a field once." },
    { n: "Then there was a knock at the door.", sfx: 'knock' },
    { n: "Two knocks. Soft. Polite." },
    { n: "{%*Sol. Open the door. It's only me.*%}" },
    { n: "Haechan's voice. Through the door. Exactly. The way he said her name in the laundry room on the first night of another life, flat, and then not." },
    { n: "She looked at him. Beside her. Asleep, smiling, his hand open on the table." },
    { n: "She got up. She went to the door." },
    { n: "She {_opened it_}." },
    { dark: true },
    { n: "The latch.", sfx: 'latch' },
    card("it's only me")
  ];

  // For data/endings-act6.js (Act VI's endings, built from these): the card, the roll and the "sun and moon" lines.
  // (`equinox` without its last line, the handoff.)
  window.FEMC_EQX_ENDINGS = { card, roll, equinox: equinox.slice(0, -1) };

  (window.FEMC_GAME_EVENTS ||= []).push(
    { id: 'eqx-ending', date: '3/6', slot: 'late', title: 'the last minutes', place: 'The Well · The Bottom', time: 'The Red Hour',
      cast: { solar: 'Solar', haechan: 'Haechan', elizabeth: 'Elizabeth' },
      scene: [
        { ifFlag: 'eqx-end-bad', then: bad, else: [
          { ifFlag: 'eqx-end-equinox', then: equinox, else: [
            { ifFlag: 'eqx-end-R', then: runners, else: [
              { ifFlag: 'eqx-end-S', then: strangers, else: [
                { ifFlag: 'eqx-end-H', then: hoax, else: stay }
              ] }
            ] }
          ] }
        ] }
      ] }
  );
})();
