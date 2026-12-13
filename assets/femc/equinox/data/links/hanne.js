/* Persona 3: Equinox · the Tower link (XVI). Link data for femc-equinox-game.html; replaces the stub in ../links.js. The id
   stays 'unknown' (the stub's), because story-act4.js and story-act5.js read it by that id; `name` / `short` are set here.
   Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1-10, hangouts (3), afterMax (2). No asks, no tallies, no romance. Notes are technical on purpose.
   How it's found: a `secret` (core.js secretsDue): a quiet extra option in the dorm's evening menu, every day 7/8 → 9/22.
   7/8 is the day after the third telling of the bridge story (story-act2.js eqx-ghost-junpei 6/3, eqx-ghost-minji 6/19,
   eqx-ghost-ken 7/7; all three always play, so the date stands in for the count; secretsDue has no flag gate). Found by
   9/22 or never (her scenes before 9/23 depend on it). The stub's `hidden: true` is gone (it blocked the link for good).
   Home: Iwatodai Station · Steps, evenings, every day.
   Rank dates: 1 7/8 · 2 7/22 · 3 8/6 · 4 8/17 · 5 9/6 · 6 9/28 · 7 10/25 · 8 11/28 · 9 1/8 · 10 2/19. A rank plays and ranks up
   in one visit with the warmest answers (need = 0.8 × the rank's best ♪), so a player who finds her in July and goes most
   weeks has rank 8 by mid-December and rank 10 by late February.
   Read elsewhere: story-act4.js 12/21 (`{ ifRank: { unknown: 8 } }` → eqx-red-open-E); story-act5.js 3/5 (`{ ifRank: { unknown: 10 } }`
   for eqx-end-equinox) and its strands (rank 7 → eqx-strand-unknown).
   Ranks 1-5 are written to play on either side of 9/23 (a late finder): they branch on ifEvent 'eqx-glove' (9/23 late), and
   their hand lines hold after eqx-pencil (9/27). Rank 6 waits for 9/28 (after eqx-pencil).
   Reads: flags eqx-bridge-name (6/19), eqx-hanne-told (8/16), eqx-hanne-promised / eqx-hanne-reported (9/27), dead.shinjiro
   (rank 7), dead.aigis (rank 8), dead.junpei (rank 10); ifEvent eqx-lanterns (rank 4), eqx-glove (ranks 1-5, hangouts use
   eqx-pencil), eqx-held-door (rank 9). Rank 10's speakers are all on the never-die list or off the death table.
   Sets (cosmetic; nothing reads them yet): eqx-hanne-found (the secret's flag), eqx-hanne-bars (rank 1), eqx-hanne-tea (2),
   eqx-hanne-hummed (3), eqx-hanne-confessed (4), eqx-hanne-ten (5), eqx-hanne-taped (6), eqx-hanne-name-said (7),
   eqx-hanne-tied | eqx-hanne-tied-self (8), eqx-hanne-door-told (8), eqx-hanne-knock-heard (9), eqx-hanne-held (10).
   Speakers: she has no portrait; she speaks in narration (italics), as she does in the acts. Others: akihiko, mitsuru,
   elizabeth, hanni, haechan (rank 10; all alive on every route).
   Art: `// BG:` / `// CG:` comments mark pictures that would help (eqx-station-steps-night is Act V's request too); stand-in
   backgrounds are used until then. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'unknown', name: 'Hanne', short: 'Hanne', arcana: 'Tower', numeral: 'XVI', from: 'Iwatodai', kind: 'native',
  romance: null, starts: '7/8',
  home: { area: 'station', spot: 'Steps', slot: 'evening', days: [0, 1, 2, 3, 4, 5, 6],
          hint: 'Evenings on the station steps. Sit on the step below the top one.' },
  approach: "At the top of the station steps, under the one lamp that buzzes, somebody is playing with their back to the street.",
  secret: {
    flag: 'eqx-hanne-found', after: '7/8', until: '9/22',
    label: 'You can’t settle',
    sub: 'Somewhere far off, something goes up toward the top of a tune, and turns away.',
    place: 'Iwatodai Station · Steps', time: 'Evening',
    scene: [
      { bg: 'iwatodaidorm-livingroom-night-summer', music: 'night' },
      { n: "The lounge was loud in the ordinary way. Junpei losing at something on the television and blaming the controller. Koromaru asleep across the bottom stair so that everybody who went up had to step over him and apologize. Somebody's rice cooker clicking over to warm in the kitchen. Solar sat on the arm of the couch with a magazine open on her knee that she hadn't read a word of, and under all of it, so far down she'd have said it was the pipes, she heard it." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Up toward the top of a tune. And turning away." },
      { n: "Nobody else looked up. She put the magazine down and went to the door and put her shoes on, and Yukari said *where are you going* without taking her eyes off the screen, and Solar said *konbini*, which was the answer everybody gave, and nobody had ever once checked." },
      { place: 'Iwatodai Station · Steps', time: 'Evening', bg: 'eqx-station-steps-night', music: 'mystery' },
      // BG: eqx-station-steps-night — the steps up to Iwatodai station at night, wet, under one buzzing lamp, a woman's black instrument case open on the top step (Act V asks for it too).
      { n: "The evening rush was nearly over. People came down the station steps in twos and threes with their jackets over their arms and their ties pulled loose, and went off along the street toward the strip and the river and their own front doors, and none of them looked back up the steps, and none of them looked at the top one." },
      { n: "There was a case on the top step. Black. Long, with a curved shoulder and a narrow waist, the shape of something sleeping on its side. Open. The lining inside it was blue velvet worn shiny in two places, and there was nothing in it, only the hollow where something had lain, and a little white dust in the corners, and the lamp over the top step buzzing and buzzing the way it always had, because nobody in Iwatodai had ever reported it." },
      { n: "She'd walked past this. Twice. Last year, in June, on these exact steps. A case and a coat and a face like a held breath, and she'd gone by, because she had somewhere to be, and because that was the whole point of that woman: everyone went by." }, // Dec 13 2026 (Kat's answers) (the sightings were last June: Solar arrived 4/6/2009)
      { n: "The music started again. Above her. Not on the steps. Up, behind, inside the station, where the stairwell went up past the ticket machines to the overpass. Low and slow. The long way round a song." },
      { n: "She climbed. Past the case. Up the stairwell, two at a time, the music getting louder and then, at the top, on the overpass, with the tracks below and the bay a dark line beyond them, stopping. Nobody. A long empty walkway under strip lights. The smell of hot metal and someone's cigarette." },
      { n: "And then the music again, behind her. Down. Back where she'd come from." },
      { n: "She stood on the overpass and understood the game, the way you understand a game a child is playing with you before the child knows you've understood it. Every time she turned round, there'd be nobody. Every time she turned back, it would be behind her." },
      { n: "She went back down to the steps. The case was still there. She didn't look at it. She sat down on the step below the top one, with her back to it, and her bag on her knees, and the whole street in front of her going blue." },
      { choose: [
        { t: "I won't look. I promise. I just want to sit here.", notes: 3, then: [
          { n: "She said it to the street. To the vending machine on the corner and the man feeding it coins. Not loud. The way you'd say something to a cat under a car." },
          { n: "For a long moment there was nothing. The lamp. The last of the rush. Her own heart, which was going much too fast for somebody sitting on a step." },
          { n: "Then, right behind her, at the top of the steps, close enough that she felt the first note in her back before she heard it, the viola." }
        ] },
        { t: "(Sit with your back to the case. Don't say anything.)", notes: 2, then: [
          { n: "She didn't say anything. She sat and waited and watched the street, and after a while a woman with a pushchair came down the steps beside her, and looked at her, and looked up at the top step behind her, and went a little faster." },
          { n: "When the pushchair had gone round the corner, the viola started. Right behind her. Close enough that she felt the first note in her back before she heard it." }
        ] },
        { t: "...Hanne?", notes: 3, then: [
          { n: "She said it very quietly. Not to the steps. Into her own knees." },
          { n: "Nothing, for long enough that she started to feel stupid. Then a sound behind her: not music. A breath let out. Somebody who'd been holding one for a long time." },
          { n: "Then, right behind her, at the top of the steps, close enough that she felt the first note in her back before she heard it, the viola." }
        ] }
      ] },
      // CG: eqx-step-below — dusk on the steps of Iwatodai station under one buzzing lamp: Solar, in her summer school uniform, sitting on the second step from the top facing the street with her bag on her knees, and on the top step behind her, back to back with her, Hanne in a long blue coat buttoned to the throat playing a viola, her face turned away out of frame; an open black instrument case beside them.
      { cg: 'eqx-step-below' },
      { n: "She didn't turn round. It was the hardest thing she'd done in weeks, and she'd been down a well." },
      { n: "It wasn't a song. It was the long way round one, the way it had been on the bridge, going up and turning back before the top, going up again. But it wasn't the bridge. There was no red and nothing getting longer. It was an ordinary July evening at an ordinary station, and the air smelled of exhaust and someone's dinner, and the music was just music, played by a person, on the step behind her, for nobody." },
      { n: "For her. She knew it the way you know someone's looking at the back of your neck." },
      { n: "It stopped. And a piece of paper came down over her shoulder. Folded once. Held between two long fingers, pale, the nails cut very short, a callus on the side of the first one, there just long enough for her to take it, and gone." },
      { n: "Music paper. The five lines, ruled across in faded gray, and a few bars of something in pencil at the top, and under them, in a hand she'd never seen, small and slanting, a hand that had written in the corners of a great many sheets of music:" },
      { n: "*Please don't turn round.*" },
      { cg: null },
      { n: "She held it on her knee and read it twice. Behind her, the case latches went: one, two. Footsteps, light, going up the steps, into the station. She didn't turn round." },
      { n: "When the lamp stopped buzzing at nine, she looked. There was nobody on the top step, and nothing on it but a dry patch the shape of a case, and caught on the metal edge of the step, one long blue thread." },
      { n: "She took the thread home in the music paper, and put both in the drawer of her desk, and didn't tell anybody. She didn't decide not to. She just didn't." }
    ]
  },
  hangouts: [
    [
      { ifEvent: 'eqx-pencil', then: [
        { n: "Hanne was on the top step, playing. One note at a time, the way she played now, held and let go. Solar sat on the step below with her back against the edge of Hanne's and listened, and sometimes Hanne's shoe moved against her through her coat, keeping time." }
      ], else: [
        { n: "The viola was already going when she got there. She said *Hanne* to the street, the way she always did now, and sat on the step below, and the next note went up instead of down, which meant hello. She'd worked that out on her own." }
      ] },
      { choose: [
        { t: "(Just listen.)", notes: 2, then: [{ n: "She listened. The trains came and went under them. Nobody asked anybody anything." }] },
        { t: "(Tell her about your day.)", notes: 3, then: [{ n: "She told her about her day. Small things. A test, a bad lunch, the newest theory going round the dorm. The music went on under it, and in the right places it laughed." }] }, // Dec 13 2026 (review) (repeatable all year; Junpei can be gone)
        { t: "(Hum along, badly.)", notes: 1, then: [{ n: "She hummed. She was flat. The viola stopped, and started again a semitone down, to meet her." }] }
      ] }
    ],
    [
      { n: "A slow evening. Rain earlier, the steps still dark with it. The lamp buzzed. Somebody's umbrella had been left at the bottom of the rail, and stayed there all evening, and nobody came back for it." },
      { ifEvent: 'eqx-pencil', then: [
        { n: "Hanne talked a little, between notes. Never much. She said the cold made her hands ache in the places they'd healed wrong, and then she said she didn't mind, because the ache was where she could find them." }
      ], else: [
        { n: "A paper came over her shoulder. *What did you eat today.* No question mark. Hanne's notes never had them; Solar thought she couldn't make herself write one." }
      ] },
      { choose: [
        { t: "(Answer honestly.)", notes: 2, then: [{ n: "She told her. Hanne listened as if a list of lunches were the most interesting thing anyone had said to her all year." }] },
        { t: "(Ask what she ate.)", notes: 3, then: [{ n: "A long pause. Then the music started again, which was not an answer, and Solar left a rice ball on the step behind her when she went, and in the morning it was gone." }] }
      ] }
    ],
    [
      { n: "The last trains. The platform announcement coming down the stairwell, tinny and polite, the same three tones before every one. Solar sat on the step below and counted trains instead of minutes." },
      { ifEvent: 'eqx-pencil', then: [
        { n: "Hanne stopped playing at the third set of tones and sat with the viola in her lap, and leaned, very slightly, until her knee was against Solar's shoulder. They stayed like that through two more trains." }
      ], else: [
        { n: "At the third set of tones the music stopped, and something touched the back of Solar's collar, very lightly, and went away. A finger, or the tip of a bow. She didn't turn round." }
      ] },
      { choose: [
        { t: "(Stay till the last train.)", notes: 3, then: [{ n: "She stayed till the last one. The station lights went off in rows behind them, and it was very dark, and she wasn't afraid of it." }] },
        { t: "(Say goodnight and go.)", notes: 1, then: [{ n: "She said goodnight to the street. Behind her, one note, low, held: goodnight." }] }
      ] }
    ]
  ],
  ranks: [
    { after: '7/8', title: '1: the step below', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-glove', then: [
        { n: "It was raining a little, and the case was on the top step again, closed this time, standing on its end against the wall under the overhang, where the rain didn't reach. Somebody sat beside it with her back to the street. A blue coat. Her head down. Solar saw the white of a splint on one hand before she looked away, quickly, at the vending machine, as if she hadn't." },
        { n: "She sat down on the step below. With her back to her. It was the only rule she'd been given, and she'd kept it once, and she found she wanted to keep it again, now, more than ever; as if the not looking were the only polite thing left that anyone could do for her." }
      ], else: [
        { n: "She went back the next evening she could, and the one after that, and on the third the case was there again, open on the top step, and the music was going, and it didn't stop when she came up the steps from the street." },
        { n: "It didn't stop. That was new. She came up the steps from the street with her eyes on her own shoes and the music went on right in front of her, getting louder, the long slow bow, and she knew exactly where on the top step the player was standing from the sound, and she didn't look up once. She turned round on the second step from the top, with her back to all of it, and sat." }
      ] },
      { n: "Her mouth said it before she'd decided to." },
      { s: 'solar', f: 'surprised', t: "Hanne." },
      { n: "The note that was going went up instead of down. Just that. A note that had been about to fall, lifting, at the last moment, the way a face lifts when somebody calls it from across a room." },
      { n: "Then a paper over her shoulder. The same music paper, a fresh sheet. The same small slanting hand, pressed hard enough this time that she could feel the letters through the back with her thumb." },
      { ifFlag: 'eqx-bridge-name', then: [
        { n: "*You said it on the bridge too. In June. In the red. I heard it through my back.*" },
        { n: "*Nobody's said it since March. Last March. Yours. On the platform.*" }
      ], else: [
        { n: "*You stopped. On the bridge, in June, in the red. I felt it through my back. Nobody stops.*" },
        { n: "*You said it on the platform last March. Nobody's said it since.*" }
      ] },
      { n: "Solar read it twice. She held it so the lamp was on it, so that whoever was behind her could see she was reading it, and could see her reading it twice." },
      { choose: [
        { t: "Then I'll say it every time I come.", notes: 3, then: [
          { n: "She heard the bow go down onto the strings and not move. The way you'd put your hand on the table to steady yourself." },
          { n: "Then the note. One, held, a long time. It didn't go anywhere. It didn't need to." }
        ] },
        { t: "How are you here?", notes: 2, then: [
          { n: "A long pause. Pencil. A scratching-out. More pencil. The paper came over her shoulder." },
          { n: "*I don't know how to say that yet.*" },
          { n: "And under it, smaller: *I will. I'll learn how.*" }
        ] },
        { t: "Why can't I turn round?", notes: 2, then: [
          { n: "The pencil, for a long time. The paper." },
          { n: "*If you look at me I'll want you to stay. And then I'll ask you. And I don't want to ask you for anything. You've never wanted anything from me, not once, and I've never wanted anything from you, and I'd like to keep it that way. I'd like one thing that's that way.*" }
        ] }
      ] },
      { n: "She sat. The street went from blue to dark. A man in a suit came up the steps two at a time with his phone to his ear and stopped dead three steps below her, looking up past her at the top step, and his mouth opened, and then he went round them both, very wide, on the far side of the rail, and up into the station, and didn't look back." },
      { n: "Solar thought: Junpei's cousin's friend's sister. The lady at the konbini by the ramp. Ken's sixth grade. *If you look at her face you have to go with her.* That was how a story got started. Somebody looked." },
      { ifEvent: 'eqx-glove', then: [
        { n: "Another paper. The writing was different now. Big and careful and uneven, the letters made one at a time, by somebody holding the pencil the wrong way, in the wrong hand." },
        { n: "*You walked past me twice. Here. Two springs ago. Do you remember.*" }
      ], else: [
        { n: "Another paper. Quicker this time, the pencil running." },
        { n: "*You walked past me twice. Here. Two springs ago. Do you remember.*" }
      ] },
      { choose: [
        { t: "I remember. I'm sorry.", notes: 3, then: [
          { n: "Pencil. Fast. Then slower." },
          { n: "*Don't be. Everyone did. You had somewhere to be. Everyone always has somewhere to be.*" },
          { n: "*Nobody else ever came back.*" }
        ] },
        { t: "Last June. Twice. You had your case on that step.", notes: 3, then: [ // Dec 13 2026 (Kat's answers) (the sightings were last June)
          { n: "A sound behind her. Not the viola. A laugh, she thought, almost. A breath with a crack down the middle." },
          { n: "*That step. Yes. The orchestra was on the eight-fourteen. I sat there every morning and every evening for a year and nobody knew where I sat.*" },
          { n: "*You knew.*" }
        ] },
        { t: "(Nod. Don't say anything.)", notes: 1, then: [
          { n: "She nodded. She didn't know if it could be seen from behind. After a moment the viola played two notes, one up and one down, very soft, like somebody nodding back." }
        ] }
      ] },
      { n: "At nine the lamp stopped buzzing, the way it did; and in the quiet she heard the case latches go, one, two, and the light feet going up into the station." },
      { n: "The last sheet was on the step beside her. No words on it. Only music: four bars in pencil, very neat, with a little arc over the last note that meant hold it as long as you like." },
      { n: "She couldn't read music. She kept it anyway, flat, inside the cover of her math book, where it would be safe." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { flag: 'eqx-hanne-bars' }
    ] },

    { after: '7/22', title: '2: an empty flat', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-glove', then: [ // Dec 13 2026 (Kat's answers) (a late finder plays rank 2 in the autumn)
        { n: "The heat had gone out of the town at last. Even at seven the steps were cold through her skirt. The vending machine at the bottom hummed louder than the lamp, and the cans came out of it cold enough to hurt her fingers." }
      ], else: [
        { n: "The whole town had gone soft and slow with heat. Even at seven the steps were warm through her skirt. The vending machine at the bottom hummed louder than the lamp, and the cans came out of it sweating." }
      ] },
      { n: "She bought two. Cold barley tea. She came up the steps with her eyes on her shoes, past the music, turned, sat; and then, without looking, she reached back over her own shoulder and set the second can on the top step, beside where the sound was coming from, the way you'd put a saucer of milk out for something that didn't like to be watched eating." },
      { s: 'solar', f: 'happy', t: "Hanne. That one's yours." },
      { n: "The music went on to the end of the phrase. Then it stopped. A pause. And then, behind her, small and ordinary and so surprising that she nearly turned round after all, the crack and hiss of a ring-pull." },
      { flag: 'eqx-hanne-tea' },
      { ifEvent: 'eqx-glove', then: [
        { n: "It took a long time. She heard the can scrape on the stone, put down, picked up again; heard a breath let out through the teeth. Somebody doing a two-handed thing with one hand. She didn't offer to help. She thought that if she offered, Hanne would stop coming." }
      ], else: [
        { n: "She heard her drink. Two long swallows and then a third, small, the way you'd drink something you were trying to make last. Solar thought, suddenly and with no reason, that nobody had bought this woman a drink in a very long time." }
      ] },
      { n: "A paper over her shoulder. *Thank you. I didn't have money for the machine. I don't have money for anything. Isn't that funny.*" },
      { choose: [
        { t: "Where are you staying? Have you eaten?", notes: 3, then: [
          { ifEvent: 'eqx-glove', then: [
            { n: "The pencil started, and stopped, and started. When the paper came over it said only: *Nowhere, now. It's all right. I've slept on worse than trains.*" }
          ], else: [
            { n: "The pencil, quick and light." },
            { n: "*Someone has been kind to me. I didn't expect that, here. She feeds me. She says I play beautifully. Nobody's said that since the conservatory.*" },
            { n: "And then, in the corner, smaller, as if it had come out by itself: *She says I can stay as long as I like.*" }
          ] }
        ] },
        { t: "You don't have to thank me for tea.", notes: 2, then: [
          { n: "*Yes I do. I have to thank people for everything. Otherwise how will they know I noticed.*" }
        ] },
        { t: "(Buy two more next time without saying anything.)", notes: 2, then: [
          { n: "She didn't say anything. She'd just do it. That was the kind of thing you didn't announce; you just turned up with it, every time, until it was the way things were." }
        ] }
      ] },
      { n: "The street went blue. Down at the bottom a salaryman stopped at the vending machine, looked up the steps at Solar, past her, and put his coins back in his pocket and walked on without buying anything." },
      { n: "She asked about home. She didn't plan to. It came out of her the way it would have come out to anyone she'd sat next to on a train for long enough." },
      { s: 'solar', f: 'neutral', t: "What was it like? When you went back. Through the door." },
      { n: "For a long time the paper didn't come. The bow touched the string once, very lightly, a sound like somebody about to speak, and lifted away again. Then the pencil, slow. A whole sheet. It came over her shoulder written to the very edge." },
      { n: "*The season ended. They let me go, like they said they would. There was a little party for the people who were leaving, with a cake, and they read the names out, and they read mine last, and somebody had spelled it wrong on the card. I took the card home.*" },
      { n: "*My flat was the same. It was always the same. One cup. One chair by the window. My mother died when I was small, so there was nobody to ring. I sat in the chair with the card and the case and I waited to feel like I'd come home, and I didn't, and I didn't, and I didn't.*" },
      { n: "*I'd been so sure it would be different, because somebody had said my name. As if that were a thing you could take home in your coat.*" },
      { choose: [
        { t: "It is. It's a thing you can take home.", notes: 3, then: [
          { n: "A long pause. The pencil, once, a single word, pressed hard." },
          { n: "*Show me.*" },
          { n: "So she said it again. *Hanne.* To the street. And the note behind her went up instead of down, and held, and held, until she thought the string would give." }
        ] },
        { t: "I know that chair. I've sat in it. In three different houses.", notes: 3, then: [
          { n: "*Three?*" },
          { n: "She told her. Not everything. Enough: three houses and three mothers and three bedrooms she'd come home to and sat on the edge of the bed in her coat, waiting to feel it. The pencil stayed still the whole time. When she'd finished it moved." },
          { n: "*That's a lot of people to be. Isn't it lovely here, though. Everyone in one place. You don't have to choose.*" },
          { n: "Solar read it twice. She didn't know, afterward, why the second time had made her cold." }
        ] },
        { t: "(Don't say anything. Lean back against the step.)", notes: 2, then: [
          { n: "She leaned back until her shoulders were against the edge of the top step, and the stone was warm from the day, and something behind her moved, a coat settling, and was still. Close. Not touching. Close." }
        ] }
      ] },
      { n: "At nine the lamp stopped buzzing. Latches, one, two. Footsteps going up into the station." },
      { n: "The can was on the top step, empty, rinsed out at the station tap and stood upright with the ring-pull bent carefully back into place, the way a child gives you back something it's borrowed." }
    ] },

    { after: '8/6', title: '3: a year ago', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
      { bg: 'iwatodai-station-overpass' },
      { n: "There was no music when she got there. That had never happened. The case was on the top step, closed, and the steps were empty, and the lamp buzzed over nothing, and for one bad second Solar thought: she's gone, she's gone home again, I missed it." },
      { n: "Then she saw the shape at the top of the stairwell, inside, on the landing where the steps turned up to the overpass. A blue coat, sitting against the wall. Head down. Facing away." },
      { n: "She went up as far as the step below the landing and sat, and the coat didn't move." },
      { s: 'solar', f: 'neutral', t: "Hanne." },
      { n: "No note. No music. A paper, after a long time, pushed along the landing until its corner touched her hand." },
      { n: "*Do you know what happened in August. Last year. Not here. There.*" }, // Dec 13 2026 (review) (rank 3 can play in September or later)
      { n: "She knew. Everyone in the dorm who'd been there knew. The Last Train. The night of the sixth, her first summer here, when the trains had kept running in the green and taken the people nobody held, one carriage at a time." }, // Dec 12 2026 (review) (the Last Train was 8/6 of the Solstice year: last year) // Dec 13 2026 (Kat's answers) (rank 3 can play in the new year, when 'last summer' would point at this one)
      { n: "*I was on the platform for the eight-fourteen. It came at midnight instead. I got on because it was the train I always got on. Nobody said wait. There wasn't anybody there to say it.*" },
      { n: "*I've thought about it every day for a year. Not the train. The platform. All the people standing on it not saying wait.*" },
      { choose: [
        { t: "I'm sorry nobody held you.", notes: 3, then: [
          { n: "Nothing. Then, very quietly, from the landing, not on paper: a sound. A breath going in with a catch in it, the start of something, a word maybe, that didn't come." },
          { n: "The paper instead: *You did. In the end. On the last night. You said it and I woke up. That counts. Doesn't it count.*" },
          { n: "She said it counted. She didn't know if it was true. She said it anyway, twice, because the first time it hadn't sounded like enough." }
        ] },
        { t: "I'd say wait now. If you were on a platform.", notes: 3, then: [
          { n: "*Would you.*" },
          { n: "*Would you really. Even if you had somewhere to be.*" },
          { s: 'solar', f: 'serious', t: "Even then." },
          { n: "The paper lay on the step for a long time. Then a hand came round the corner of the landing and took it back, and Solar heard it being folded, small, smaller, and put somewhere inside the coat." }
        ] },
        { t: "(Move up one step. Not round. Just closer.)", notes: 2, then: [
          { n: "She moved up one step. Her back was against the corner of the wall now, a hand's width from the blue coat. She could hear her breathing. It was too quick, and then, slowly, it wasn't." }
        ] }
      ] },
      { n: "The viola came out of its case on the landing; she heard the latches and the soft knock of the instrument against the velvet. Then a few notes, tried and abandoned. Then a tune." },
      { n: "Three up. Two down. A long one." },
      { n: "Solar's hands went cold on her knees." },
      { n: "She knew it. She didn't know from where, and then she did, all at once, the way you remember a dream at lunchtime: the bottom of the Well, the first night, the stone under her back and the dark and a woman's voice coming up through the rock, humming. A few notes up and a few down and one held. The tune everybody's mother hums at the side of a bed." },
      { s: 'solar', f: 'surprised', t: "...Where did you learn that?" },
      { n: "The tune broke off. The pencil." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*My mother.*" },
        { n: "That was all. The pencil had gone through the paper on the full stop, and stayed there." }
      ], else: [
        { n: "*My mother. Everyone's mother, I think. Somebody hums it to me again now, in the evenings. I'd forgotten the end. She knew the end.*" },
        { n: "The paper had a mark on it. Low in the corner, where a thumb had held it. White. A fine pale dust worked into the grain of the paper in the shape of a fingertip. Rosin, Solar thought; you rubbed it on a bow, it came off on everything. Except that rosin smelled of pine, and this smelled of nothing at all; or, when she lifted the paper close, very faintly, of somebody's kitchen." }
      ] },
      { flag: 'eqx-hanne-hummed' },
      { choose: [
        { t: "Play the end. If you know it now.", notes: 2, then: [
          { n: "A pause. The bow went down on the string. Three up, two down, a long one; and then on, into a phrase Solar didn't know, that went down and down and settled, the way you'd settle a blanket over somebody already asleep. It was beautiful. She didn't know why it made her want to stand up and run home." }
        ] },
        { t: "Someone hummed it in the Well. The night I came.", notes: 3, then: [
          { n: "The pencil didn't move for a long time." },
          { ifEvent: 'eqx-glove', then: [
            { n: "*I know,* it said at last. *I'm sorry. I'm so sorry. I didn't know who was humming.*" }
          ], else: [
            { n: "*Then it was meant for you. It's a song for bringing someone home. Isn't it nice that someone was singing you home.*" }
          ] }
        ] },
        { t: "(Hum it back.)", notes: 2, then: [
          { n: "She hummed it. Three up, two down. She couldn't hold the long one; her voice went. Behind her the viola picked it up exactly where she'd dropped it and held it for her, and held it, and let it go." }
        ] }
      ] },
      { n: "When the lamp went off at nine she was still sitting on the step below the landing, and the landing was empty, and the case was gone, and on the step by her hand there was a second can of barley tea, unopened, cold, that she hadn't bought." }
    ] },

    { after: '8/17', title: '4: in the light', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-lanterns', then: [
        { n: "The night after the lanterns she'd lain awake seeing it: the bridge in the ordinary blue dusk, the traffic going over in two bright lines, the long coat at the rail. In daylight. Akihiko saying *she's never been there in daylight.* The shape, just before the traffic hid her, turning its head upriver." }
      ] },
      { n: "She came up the steps and the music was going, and something in it was different. It kept stopping. A phrase, and a breath, and another phrase, as if whoever was playing kept looking over their shoulder." },
      { s: 'solar', f: 'neutral', t: "Hanne." },
      { n: "The note went up. Then the paper, at once, already written, as if it had been waiting in her lap all evening." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*You saw me on the bridge. In the evening. I was supposed to stay in until it was dark. I didn't, that once. I wanted to see the lanterns.*" }
      ], else: [
        { n: "*You saw me. On the sixteenth, in the evening, on the bridge. I'm not supposed to be out in the light. I'm meant to rest in the day, for the nights. But I wanted to see the lanterns go home. Everyone's going home but me, and I wanted to watch.*" }
      ] },
      { choose: [
        { t: "Who says you're not supposed to?", notes: 2, then: [
          { ifEvent: 'eqx-glove', then: [
            { n: "The pencil stopped against the paper so hard Solar heard the lead snap. A long time. Then, in the big uneven letters: *Don't. Please. Don't ask me who. It listens when I start the name.*" }
          ], else: [
            { n: "*Nobody says. I was asked, very nicely. It's only sensible. I play so late.*" },
            { n: "*Everyone here is so kind about asking.*" }
          ] }
        ] },
        { t: "You looked upriver. Before the traffic.", notes: 3, then: [
          { n: "No paper. The music stopped dead, mid-bow. Solar heard her breathe in." },
          { ifEvent: 'eqx-glove', then: [
            { n: "*Yes,* the paper said, much later. *I always look that way. I can't help it. That's where the kitchen is.*" }
          ], else: [
            { n: "*Did I. I suppose I was looking for the way home. It's that way, where I'm staying. You can see the light from the bend.*" }
          ] }
        ] },
        { t: "(Tell her what you did, after.)", notes: 3, then: [
          { ifFlag: 'eqx-hanne-told', then: [
            { s: 'solar', f: 'sad', t: "I told them your name. Mitsuru. Akihiko. I said I knew you, last year, and you went home. I'm sorry. It's on a whiteboard now." },
            { n: "The pencil, slowly." },
            { n: "*Good,* it said. *Somebody should write it down somewhere. Is it spelled right.*" },
            { s: 'solar', f: 'neutral', t: "...She asked me how. Mitsuru. She wrote it very carefully." },
            { n: "Behind her, very faintly, a sound she'd only heard once before through a crack in a breath. It might have been a laugh." }
          ], else: [
            { s: 'solar', f: 'neutral', t: "Akihiko asked me your name. On the path, after. I didn't tell him. I didn't tell anybody." },
            { n: "*Why not.*" },
            { s: 'solar', f: 'serious', t: "Because it's yours. And they'd have put it on a board under a word I didn't like." },
            { n: "The pencil, a long time. *Thank you. Though I wouldn't have minded, I think. Being on a board. Being on something.*" }
          ] }
        ] }
      ] },
      { n: "She asked it then. She'd been carrying it since June, since a stopwatch on the island end of a bridge and a strip of white tape stuck inside a jacket." },
      { s: 'solar', f: 'serious', t: "When you play on the bridge, the hour gets longer. Akihiko times it. Every night it's longer. Do you know that?" },
      { n: "The paper came back fast." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*Yes. I knew. I knew all of it. I thought it was for a table. A long one. So nobody would be left on the platform.*" },
        { n: "*I play it steady now. Or I try. It's not getting longer any more, is it. Tell him to look. Tell him.*" }
      ], else: [
        { n: "*Yes! Isn't it lovely. More of it. More hour, more night, more room. I'm making room. For a table. A long one, with everyone at it, so nobody is ever left on the platform again.*" },
        { n: "*Don't you want that. You of all people.*" }
      ] },
      { choose: [
        { t: "It frightens people, Hanne. It frightens me.", notes: 3, then: [
          { n: "Silence behind her. Not even breathing. Then the bow, very softly, a long note that didn't go up or down. Solar didn't know what it meant. She thought, later, that it might have been the sound of somebody trying, for the first time, to hear their own playing from the outside." }
        ] },
        { t: "I want everybody to get to choose. Whether they stay.", notes: 3, then: [
          { n: "The pencil started. Scratched out. Started. Scratched out." },
          { n: "What came over her shoulder in the end was a sheet with three lines on it, every one crossed through so hard the paper had torn, and under them, untouched, one small word: *Oh.*" }
        ] },
        { t: "(Say nothing. Let her keep playing.)", notes: 1, then: [
          { n: "She said nothing. The viola went on, and every phrase went up toward the top and turned away, and Solar sat on the step and listened to the long way round and didn't know how to say what she wanted to say about it." }
        ] }
      ] },
      { flag: 'eqx-hanne-confessed' },
      { n: "When the lamp went off she was alone with a sheet of music on the step. No words this time. The same four bars as the first night, copied out again, very neat; and the little arc over the last note, hold it as long as you like, had been rubbed out and drawn in again so many times that the paper had gone thin there, and gray, and soft." }
    ] },

    { after: '9/6', title: '5: ten', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'eerie', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-glove', then: [ // Dec 13 2026 (Kat's answers) (a late finder plays rank 5 in October or November)
        { n: "The heat went at last, and the evenings got shorter, the way they do whether the weather agrees or not. By six the steps were in shadow. By seven the lamp was the only light on them." }
      ], else: [
        { n: "September came in hot and stayed hot, and the evenings got shorter anyway, the way they do whether the weather agrees or not. By seven the steps were in shadow. By eight the lamp was the only light on them, and the moths had found it." }
      ] },
      { s: 'solar', f: 'neutral', t: "Hanne." },
      { n: "The note went up. And the paper came, and it was already long; she'd been writing it before Solar came. Solar could tell, because the pencil was blunt at the end and sharp at the beginning." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*I have to tell you about the twenty-third. I should have told you before. I'm sorry I didn't. You know about it now. You were there. I can't make it not have happened.*" },
        { n: "*I play it steady now. Every night. With what I've got. It's all I can do. It's not enough.*" }
      ], else: [
        { n: "*On the twenty-third the night and the day are the same length. Every door is open as wide as it goes. Every single one. After that, nobody will ever have to go home to an empty flat again. Not me. Not you either.*" },
        { n: "*You'll never have to choose again. You can be all of them. Here. With everyone.*" },
        { n: "*I wanted you to know it's nearly ready. I wanted you to know it was for you first.*" }
      ] },
      { choose: [
        { t: "I'd like to choose. Even if it's hard.", notes: 3, then: [
          { n: "Nothing. A long nothing. Then the pencil, very slow, the letters coming one at a time as if each one cost something." },
          { n: "*Would you. Even if choosing meant you went somewhere I couldn't.*" },
          { s: 'solar', f: 'serious', t: "Even then. And I'd still come back and sit on this step." },
          { n: "The paper didn't come back. Something else did." }
        ] },
        { t: "What if somebody wants to go home?", notes: 3, then: [
          { ifEvent: 'eqx-glove', then: [
            { n: "*Then they should be let. I know that now. I'll hold the door. I'll hold it however long it takes.*" }
          ], else: [
            { n: "*Nobody wants to go home to an empty house.*" },
            { n: "Then, underneath, after a long time, smaller: *Do they.*" }
          ] },
          { n: "Solar didn't answer. She didn't think the question was for her." }
        ] },
        { t: "(Reach back. Don't turn round. Just hold your hand out behind you.)", notes: 3, then: [
          { n: "She put her hand back over her own shoulder, open, palm up, the way you'd hold it out to a dog you didn't know. And waited. And kept her eyes on the street." }
        ] }
      ] },
      { n: "A hand on her shoulder." },
      { n: "It was the first time. Months of the step, and the paper, and the tea, and it had never once happened; and now there it was, from behind, settling on her shoulder through her blouse with no weight in it at all, the way a leaf settles." },
      { ifEvent: 'eqx-glove', then: [
        { n: "Not a hand. The edge of something metal. A splint, the cold flat strip of it lying against the side of her neck, and above it, just touching her collar, a thumb and one finger. That was all that came out of it. Two. The rest were bound in." },
        { n: "Solar put her own hand up over it. Very lightly. Round the metal. The way you'd hold a bird." }
      ], else: [
        { n: "Cold. Long. The thumb against her collarbone, and four fingers over the top of her shoulder, curved, the tips of them hard with calluses. A violist's hand. And then, a moment later, the other one, on the other shoulder, the same." },
        { n: "Solar counted them without meaning to, the way you count stairs in the dark. Ten. Long and thin and very still, and cold even through the cotton, as if they'd been out all night. Ten." },
        { n: "She'd think about that, later. That she'd counted. That she'd known, without knowing why, that it was a thing worth counting." }
      ] },
      { flag: 'eqx-hanne-ten' },
      // CG: eqx-ten — from behind and above, at night under a single station lamp with moths: Solar sitting on a step facing the empty street, and two long pale hands resting on her shoulders from someone on the step above, the edge of a blue coat sleeve at each wrist; Hanne's face is not in the picture.
      { cg: 'eqx-ten' },
      { choose: [
        { t: "(Don't move.)", notes: 2, then: [{ n: "She didn't move. She hardly breathed. It seemed the only thing to do with something that might fly off." }] },
        { t: "(Lay your cheek against the back of her hand.)", notes: 3, then: [{ n: "She tipped her head until her cheek was against the hand on her shoulder. Behind her, a breath went in and stayed in." }] }
      ] },
      { n: "They stayed like that. The moths went round the lamp. A train came in and went out underneath them, and the steps hummed with it, and the hands didn't move." },
      { cg: null },
      { n: "Then one of them lifted, and she heard the pencil, close, right behind her ear; and the paper came round in front of her face, held, so she could read it without turning." },
      { n: "*Will you*" },
      { n: "That was all. Two words and a gap. The pencil had stopped on the *u* and stayed there, a little gray dot where the lead had rested." },
      { n: "Then the paper was gone, crumpled, small, she heard it, and put away somewhere inside the blue coat, and the hand on her shoulder was gone, and the step behind her was empty. Not footsteps. Just empty." },
      { n: "She'd been going to ask. Solar sat on the step under the lamp and knew it the way you know a door has been tried and let go of. Hanne had been going to ask her something, and had stopped, and taken the asking away with her where Solar couldn't answer it." },
      { ifEvent: 'eqx-glove', then: [], else: [
        { n: "On the top step, where the case had been, there was a last note, folded very small, tucked under the empty can from the machine so the wind wouldn't take it." },
        { n: "*Don't come to the bridge on the twenty-third. Please.*" }
      ] }
    ] },

    { after: '9/28', title: '6: turning round', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'rain', scene: [
      { bg: 'eqx-station-steps-overhang' },
      { n: "It rained most of that week, and on the evening it stopped she went to the steps without deciding to, and Hanne was under the overhang at the side, where she'd been the day of the café. Against the wall, out of the wet. The case standing beside her. Her knees up. Both hands in her lap, held together, the way you'd hold something you'd been asked to carry and weren't sure you were allowed to put down." }, // Dec 13 2026 (review) (rank 6 can play weeks after Monday 9/27)
      { n: "Solar came up the steps and stopped on the second from the top, and her body began, out of habit, to turn round." },
      { n: "*Don't,* Hanne said. Out loud. Hoarse, and low, and very tired. *Don't. There's no point now. You've seen my face. In the café. Sit in front of me.*" },
      { n: "So she sat on the top step, facing her. Under the lamp. For the first time." },
      // BG: eqx-station-steps-overhang — the side of Iwatodai station's steps at dusk after rain, a dry corner under a concrete overhang by the wall, a black instrument case standing upright in it, wet steps shining beside it under one lamp.
      { n: "She'd been right in the café. Younger than she remembered, or older; a face that had stopped saying which. Long, with a sharp chin and gray eyes gone pink at the rims, and dark hair coming out of its pins in long wet strands. The blue coat was buttoned to the throat. It had been buttoned to the throat every time; Solar wondered, now, whether it had ever been unbuttoned at all." },
      { n: "And the hands. The right in its splint, the two metal strips, the fingers bound together and dark. The left in the strapping Hanne had done herself, badly, in some station toilet: three fingers taped to sticks from the konbini, coffee stirrers, the tape already lifting at the ends. The thumb and the first finger free. Two and two." },
      { s: 'solar', f: 'sad', t: "...Can I see?" },
      { n: "Hanne looked at her for a long time. Then she held the left one out, flat, palm down, on the step between them, the way you'd show a teacher your nails." },
      { choose: [
        { t: "(Redo the tape. Properly.)", notes: 3, then: [
          { n: "She had a roll of white tape in her bag. She'd started carrying one in July, after Akihiko had looked at her knuckles on the pier and sighed and given her his. She'd never used it on herself." },
          { n: "She used it now. Slowly. Peeling off the old strapping a strip at a time while Hanne breathed through her nose and didn't make a sound; the coffee stirrers dropping onto the wet step one, two, three; and then each finger, straight as it would go, which wasn't very, taped to the one beside it the way Akihiko had taught her, firm, not tight, so the blood still came." },
          { n: "*You've done this before,* Hanne said." },
          { s: 'solar', f: 'neutral', t: "Not on anyone else." },
          { n: "*Then I'm the first.* She looked at her hand. *I'm the first at something.*" },
          { flag: 'eqx-hanne-taped' }
        ] },
        { t: "Does it hurt?", notes: 2, then: [
          { n: "*All the time,* Hanne said. *That's all right. When it hurts I know where they are. When it stops hurting I'll have to look.*" }
        ] },
        { t: "(Just hold it. Don't fix anything.)", notes: 2, then: [
          { n: "She put her own hand over it. Not round the broken fingers. Over the back, where the bones were whole. Hanne's hand was as cold as it had been on her shoulder, and it didn't move, and after a while the cold went out of it into Solar's." }
        ] }
      ] },
      { ifFlag: 'eqx-hanne-promised', then: [
        { n: "*You kept it,* Hanne said. *Your promise. Nobody came looking. I sat here every night watching for the red hair and the board, and nobody came.*" }, // Dec 13 2026 (review) (rank 6 can play weeks after the café)
        { s: 'solar', f: 'neutral', t: "I told Mitsuru I didn't know where you were. She knew I was lying. She let me." },
        { n: "*That's kind of her.* Hanne thought about it. *That's very kind of her. I'll remember that.*" }
      ], else: [
        { ifFlag: 'eqx-hanne-reported', then: [
          { n: "*You told her I'm alive,* Hanne said. *The one with the board.*" },
          { ifFlag: 'eqx-hanne-told', then: [ // Dec 13 2026 (Kat's answers) (her name is on the board only if Solar gave it in August)
            { s: 'solar', f: 'happy', t: "Just that. She didn't ask where. She drew a line under your name. Not through it. Under it." }
          ], else: [
            { s: 'solar', f: 'happy', t: "Just that. She didn't ask where. She wrote *the violist* on the board and drew a line under it. Not through it. Under it." }
          ] },
          { n: "Hanne was quiet a moment. *Under,* she said. *Like it's the answer to a sum.*" }
        ] }
      ] },
      { n: "She talked, a little. Never much at once, and never near anything Solar wanted to ask. Solar learned the shape of the edge quickly: there was a place in every sentence where Hanne's eyes went to her left hand and her mouth went careful, and turned the sentence round, and went the long way." },
      { n: "She slept on the trains, she said. The last one out went to the depot at Tatsumi and nobody checked the end car; you lay down on the seats with the case under your head and the cleaners woke you at five and didn't mind. She ate what Solar brought. She practiced every evening, here, because the steps had the right sound: the wall at your back, the open street in front, nothing to swallow the note." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Then she took the viola out, and showed her." },
      { n: "She couldn't hold the bow. Not properly. She held it with the thumb and the first finger of the splinted hand, pinched, like a pencil, and the bow wobbled, and the note skidded. She stopped the string with the thumb of her left hand, and then the first finger. That was all the notes she had: what one finger could make, sliding." },
      { n: "*Steady,* she said, to the viola. *Not wide. Steady.*" },
      { n: "One note. Held. It shook, and she held it anyway, until it stopped shaking; and it was ugly, and thin, and it didn't go up toward anything, and it didn't turn away." },
      { choose: [
        { t: "That's better than the bridge.", notes: 3, then: [
          { n: "Hanne laughed. A real one, short, astonished, out of her nose. *It's the worst thing I've ever played,* she said. *I'd have been sent out of the room for it at nine.*" },
          { s: 'solar', f: 'happy', t: "It's still better." },
          { n: "*Yes,* Hanne said, and looked at the bow in her two fingers. *It is, isn't it.*" }
        ] },
        { t: "Teach me what you're doing. So I know what to listen for.", notes: 3, then: [
          { n: "So she did. A note that goes up is opening a door. A note that goes down is closing one. A note that stays where it is, held, is holding a door still so it doesn't swing either way. *That's the hardest one,* Hanne said. *Everyone always wants to go somewhere.*" }
        ] }
      ] },
      { n: "When the last train's tones came down the stairwell Hanne put the viola away, and stood up with the case, and stopped on the step." },
      { n: "*You turned round,* she said. *Just now, when you came. Before I said. You'd have done it. You'd have looked.*" },
      { s: 'solar', f: 'neutral', t: "I thought you'd want someone to." },
      { n: "Hanne looked at her for a long moment, under the lamp, with the rain starting again on the steps below. Then she went down them, not up into the station; down into the street, toward the river; and Solar sat and watched her go the whole way, all the way to the corner, which she'd never once been allowed to do." }
    ] },

    { after: '10/25', title: '7: twice', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Autumn now. Really autumn. The vending machine had changed over to hot drinks, red buttons instead of blue, and Solar bought two cans of milk tea that burned her palms through her sleeves, and Hanne held hers between her two good fingers and her two good thumbs and her face against the steam." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "*Someone fell at the full moon,* Hanne said. Quietly, before anything else. *Off the rope. I felt it go. Like a string you've been tuning going slack under your thumb all at once.*" }, // Dec 13 2026 (review) (rank 7 can play weeks after Saturday 10/23)
        { n: "*I'm sorry. I don't know who. I only know that one of them was holding on to you, and now he isn't.*" },
        { n: "Solar didn't say who. She found she couldn't. Hanne didn't ask. She put her can down on the step, and moved, awkwardly, the case knocking, until her shoulder was against Solar's; and they sat like that, the two of them, and watched the steam go up off the tea, and neither of them drank it." }
      ], else: [
        { n: "*At the full moon the rope went tight,* Hanne said, before anything else. *All at once. Like a string coming up to pitch. Somebody held on to somebody. I felt it from here. I nearly dropped my bow.*" }, // Dec 13 2026 (review) (rank 7 can play weeks after Saturday 10/23)
        { n: "Solar thought of the steps at the bottom of the Road Home, and her father falling behind, and a hand in a coat sleeve closing on the back of his collar. She didn't say who. Hanne didn't ask. She only smiled, a little, at the steam." }
      ] },
      { n: "Then Hanne said, *Will you tell me what you remember? Of me. From before. I'd like to know what I looked like from the outside.*" },
      { n: "So Solar told her." },
      { n: "June, last year, in the rains. The station steps every morning at seven-forty because she was always late for the eight-fourteen. A woman on the top step, at the side, against the wall, with a long black case. A blue coat. A face like a held breath. She'd thought: she's waiting for somebody. And gone past. And a week or two on, the same woman, the same step, a little thinner, and she'd thought: whoever she's waiting for isn't coming. And gone past." }, // Dec 12 2026 (review) (the Solstice year is last year) // Dec 13 2026 (Kat's answers) (both sightings were last June, as story-act2 has it)
      { n: "*Yes,* Hanne said. *That's me.*" },
      { n: "And then she told her own half of it. The orchestra on the far side of Port Island, rehearsals at nine. The eight-fourteen. The step at the side, because the wall at your back meant nobody could come up behind you. Every morning and every evening for a year. *I used to count,* she said. *How many people went past. To see if one would stop. I got to forty thousand, about. I stopped counting in the summer. Then the train came.*" },
      { choose: [
        { t: "I'm sorry I was two of them.", notes: 3, then: [
          { n: "*You were two of forty thousand,* Hanne said. *And then you were the one who came back. That's not the same as being two.*" },
          { n: "*Besides.* She looked at her. *You came back. Most people don't get to come back to a step. You came back to this one again and again. I counted those too.*" }, // Dec 13 2026 (review) (she can be found as late as 9/22; visits vary)
          { s: 'solar', f: 'neutral', t: "How many?" },
          { n: "*Enough,* Hanne said. *Enough to stop counting.*" }
        ] },
        { t: "Who were you waiting for? On the step.", notes: 3, then: [
          { n: "Hanne thought about it for a long time. Long enough that the tea stopped steaming." },
          { n: "*Somebody to say wait,* she said. *I didn't know that till now. I thought I was waiting for the train.*" }
        ] },
        { t: "(Take her good hand. Don't say anything.)", notes: 2, then: [
          { n: "She took it. Thumb and first finger; the other three in their tape, stiff. Hanne let her. They sat with their hands on the step between them like two people on a bench in a park in a picture, in the kind of picture where you can't tell what they're thinking." }
        ] }
      ] },
      { n: "A train came in under them. People came up out of the stairwell, a lot of them, the evening crowd, coats and bags and umbrellas, and parted round the two of them on the top step the way water parts round a stone. Not one looked down. Not one." },
      { n: "*Forty thousand and two,* Hanne said, watching them, and then laughed, and then stopped laughing." },
      { n: "*Say it,* she said. *Would you. Like you do.*" },
      { n: "It was the first time she'd ever asked for anything. Solar heard it. So, a moment later, did Hanne: her face went very still, and white, and she looked down at her left hand on the step, quickly, the way you'd look at a pan you'd just remembered was on the stove. Nothing happened. Her fingers lay where they were." },
      { n: "*Oh,* she said. *Sorry. I didn't mean to ask. You don't have to.*" },
      { choose: [
        { t: "Hanne.", notes: 3, then: [
          { n: "She said it the way she said it every time, plainly, to the street; and then she turned and said it again, to her face, because she could now." },
          { s: 'solar', f: 'happy', t: "Hanne." },
          { n: "Hanne shut her eyes. Her mouth did something. *There,* she said. *That's all right, then. That's two.*" },
          { flag: 'eqx-hanne-name-said' }
        ] },
        { t: "It's not the kind of asking that costs anything. I'd say it anyway.", notes: 3, then: [
          { n: "*How do you know,* Hanne said. *How can you tell the difference.*" },
          { s: 'solar', f: 'happy', t: "Because I want to. Hanne." },
          { n: "Hanne opened her eyes and looked at her, and something in her shoulders, under the blue coat, came down an inch, for the first time since Solar had known her." },
          { flag: 'eqx-hanne-name-said' }
        ] }
      ] },
      { n: "She played afterward. One note, held, a long time. Then another, a step below it. Then the first again. It wasn't a tune. But Solar knew what she meant by it now. A door held still, so it didn't swing either way." }
    ] },

    { after: '11/28', title: '8: tied at the wrist', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "It was cold enough now that the lamp over the top step had a ring round it, and Hanne was sitting in the ring, against the wall, with the case open and the viola in her lap and her right hand held up close to her face, working at something with her teeth." },
      { n: "A strip of blue cloth. The coat's lining, Solar saw: she'd cut a long strip out of the inside of the hem. She was trying to tie the bow to her wrist with it. The frog of the bow against the heel of her hand, the cloth round both, and the knot that wouldn't come, because you can't tie a knot with a thumb and one finger and your teeth. She'd been at it a while. The cloth was wet at one end." },
      { n: "She looked up. She didn't stop." },
      { n: "*I keep dropping it,* she said, round the cloth. *At the tree I nearly dropped it. If I drop it, it goes wide again. All at once. I can't hold the bow, so the bow will have to hold me.*" },
      { ifFlag: 'dead.aigis', then: [
        { n: "She took the cloth out of her mouth. *I held the tree,* she said. *I couldn't hold the water too. I tried. I heard her go. I'm sorry. I'm so sorry. I only had one note.*" },
        { n: "Solar sat down beside her. She didn't say it wasn't her fault. Everyone had been saying that to everyone since the tree, and it didn't help anybody, and Hanne would have known it for what it was." } // Dec 13 2026 (review) (rank 8 can play in December)
      ], else: [
        { n: "*You came back up,* she said. *All of you. I counted you through the water. I held the note till I'd counted everyone.*" }
      ] },
      { choose: [
        { t: "(Tie it for her.)", notes: 3, then: [
          { n: "She took the cloth. She put the bow where Hanne showed her, the frog snug in the heel of the splinted hand, and wound the blue strip round the wrist and the wood together, twice, three times, not tight, and tied it in a knot Akihiko had shown her for hand wraps, the kind that holds when you pull and comes away when you mean it to." },
          { n: "Hanne turned her wrist. The bow turned with it. She lifted her arm, and the bow lifted, and didn't fall." },
          { n: "*Oh,* she said. *Oh. That's it. That's exactly it.*" },
          { flag: 'eqx-hanne-tied' }
        ] },
        { t: "(Hold the bow still while she does it herself.)", notes: 2, then: [
          { n: "She held the bow. Just held it, still, where Hanne wanted it, while Hanne wound the cloth with her two fingers and pulled the knot with her teeth, and it took four tries, and on the fourth it held." },
          { n: "*I did it,* Hanne said, surprised. *You held it and I did it.*" },
          { flag: 'eqx-hanne-tied-self' }
        ] }
      ] },
      // CG: eqx-bow-tied — close on two pairs of hands under a station lamp on a cold night: Solar's hands tying a strip of blue cloth round Hanne's right wrist and the frog of a viola bow, Hanne's hand in a metal splint with only the thumb and first finger free; the hem of a blue coat and the curve of a viola in the background.
      { cg: 'eqx-bow-tied' },
      { n: "She played. The bow went where her arm went now, and her arm was steady, even if her fingers weren't, and the note came out cleaner than any note Solar had heard her make since September. Long. Level. Held." },
      { n: "Solar had something to say. She'd carried it up the steps from the Velvet Room, where Elizabeth had stood with her back to a door and a line of gold under it and said *hers, the violist's, Hanne's*, and *that's how it got its paw in.*" },
      { cg: null },
      { choose: [
        { t: "(Tell her about the door.)", notes: 3, then: [
          { n: "She told her. The door Elizabeth had held on the sixth of March so Hanne could go home; held, and never let go of, because nobody had ever told her how; the finger's width it had stayed open, ever since. And what had come through." }, // Dec 13 2026 (review) (3/6 last year to now is under a year)
          { n: "Hanne listened without stopping the note. When it ran out of bow she drew another." },
          { n: "*I know,* she said at last. *I've always known it was my door. I could feel it at my back, every night, open, the way you feel a window open behind you in a cold room. I just didn't know whose hand was on the other side.*" },
          { n: "*She held it for me. Nobody's ever held anything for me. And look what it let in.*" },
          { s: 'solar', f: 'serious', t: "It let you go home. It let you go home, Hanne. That was what she was holding it for." },
          { n: "Hanne's bow stopped. She looked at Solar under the ringed lamp for a long time, with her breath smoking." },
          { n: "*Then I'll hold it now,* she said. *From this side. She can let go of her end. I'll hold mine.*" },
          { flag: 'eqx-hanne-door-told' }
        ] },
        { t: "(Keep it. Not tonight.)", notes: 1, then: [
          { n: "She kept it. Hanne had enough on this step tonight, and the knot round her wrist was new, and she was smiling at it. There'd be another night. Solar would make sure there was another night." }
        ] }
      ] },
      { n: "When the last train went, Hanne didn't untie the bow. She put the viola in its case and closed it with her left hand and stood up with the bow still hanging from her wrist by its blue strip, swinging a little, like a charm on a bracelet." },
      { n: "*I'll sleep with it on,* she said. *So I don't forget how it feels to be held on to.*" },
      { n: "She went down the steps into the cold, and at the bottom she turned round, which she'd never done, and lifted her right hand, with the bow tied to it, and waved it once. Like a conductor at the end of something. Like somebody saying, *that's it, that's the end of the piece, you can breathe now.*" }
    ] },

    { after: '1/8', title: '9: the knock', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-winter' },
      // BG: eqx-station-steps-winter — the steps of Iwatodai station on a winter night, a thin crust of old snow along the edges, the lamp over the top step haloed in the cold, an empty vending machine glowing at the bottom.
      { n: "The new year had come in with three mothers tying fortunes to one branch, and the holidays had gone quiet and gray, and there was snow along the edges of the station steps, old snow, gone hard and dirty where nobody swept." }, // Dec 13 2026 (review) (rank 9 can play in February)
      { n: "Hanne was on the top step. She hadn't been there all through the holidays; Solar had gone up every night and found the step empty and the lamp buzzing over nothing. Now she was back, in the blue coat, with the case, not playing. Just sitting." },
      { ifEvent: 'eqx-held-door', then: [
        { n: "*I heard,* she said, before Solar could sit. *About the brother. Theodore. The one who minded things.*" },
        { n: "Her voice was very flat. *It was my door, Solar. He was holding it. It came through my door and he was standing in front of it, because that's what they're for, he said that to you, didn't he, she told me he said that. And it came through.*" },
        { n: "*I sat on a train for nine days. Up and down the line. I didn't get off. I thought if I got off I'd have to go somewhere, and everywhere I could go is somewhere I let it into.*" }
      ] },
      { n: "Solar sat down on the step beside her. Not below. Beside. She'd stopped sitting below in the autumn." }, // Dec 13 2026 (review) (rank 6 can play in late September)
      { choose: [
        { t: "It wasn't you who came through the door.", notes: 3, then: [
          { n: "*No,* Hanne said. *I only opened it.*" },
          { n: "*That's what I want to tell you. I've never told anybody. I want to tell you how I opened it. Then you'll know, and you can decide. About me.*" }
        ] },
        { t: "(Put your arm round her.)", notes: 3, then: [
          { n: "She put her arm round her. The coat was cold right through, and under it Hanne was shaking, small and fast, the way you shake when you've been cold for so long you've stopped noticing. She didn't lean in. She didn't pull away either. After a while the shaking slowed." },
          { n: "*I want to tell you how I opened it,* she said, into the collar of the coat. *Then you'll know. Then you can decide about me.*" }
        ] },
        { t: "Where have you been sleeping? It's been below zero.", notes: 2, then: [
          { n: "*Trains,* Hanne said. *The heaters run all night in the end car. It's warmer than my flat ever was.* She looked at her hands. *Listen. I want to tell you something. Then you can decide about me.*" }
        ] }
      ] },
      { n: "She told it slowly. Carefully. Solar watched her left hand the whole time, lying on her knee, the thumb and the first finger; and every time the story came near a certain place, Hanne's eyes went to the hand too, and she went round. She'd got good at going round." },
      { n: "*The season ended. I told you that. The party and the card. And I went home with the card and sat in the chair by the window, every night, for weeks. I stopped practicing. I'd never stopped practicing in my life, not for a day, not since I was six. I just sat.*" }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "*And one night there was a knock. Twice. Late. Nobody had knocked on my door in two years; there was nobody to knock. And through the door, a voice said, open the door, it's only me.*" },
      { n: "*It was my mother's voice. I hadn't heard it since I was five. I'd forgotten it completely; I'd have told you I didn't remember it at all. And I heard it through the door and I knew it the way you know your own hand.*" },
      { n: "*I knew she was dead. I want you to understand that. I wasn't confused. I knew she was dead and I knew it couldn't be her and I got up out of the chair anyway and went to the door, because it was the first time in my whole life anyone had come to my door asking to be let in.*" },
      { n: "*I didn't even ask to see her hand. In the story, the children ask. I didn't ask. I just opened it.*" },
      { flag: 'eqx-hanne-knock-heard' },
      { n: "She stopped. The lamp buzzed. Down at the bottom of the steps the vending machine clicked over, the way they do in the cold, for no reason." },
      { n: "*So,* Hanne said. *Now you know. Everything that's happened this year came in because I was lonely enough to open a door to a dead woman. Decide.*" },
      { choose: [
        { t: "Anybody would have opened it.", notes: 2, then: [
          { n: "*No,* Hanne said. *Not anybody. Somebody who'd been held wouldn't have. They'd have known what it sounds like, really. They'd have known the difference.*" },
          { s: 'solar', f: 'serious', t: "Then the fault's with everybody who walked past you. Not with you." },
          { n: "Hanne looked at her for a long time. *Forty thousand and two,* she said, very quietly. *That's a lot of fault to go round.*" }
        ] },
        { t: "I've decided. Same step, same time. I'm going to keep coming.", notes: 3, then: [
          { n: "Hanne didn't say anything. Her face did a slow, difficult thing, like ice on a pond in the morning, a crack running across it." },
          { n: "*You didn't take any time,* she said. *You didn't even think about it.*" },
          { s: 'solar', f: 'neutral', t: "I thought about it in the autumn. On the step. When you said I'd have turned round." } // Dec 13 2026 (review) (rank 6 can play in late September)
        ] },
        { t: "Your mother sang it. The song. It was hers first.", notes: 3, then: [
          { n: "Hanne turned and stared at her." },
          { s: 'solar', f: 'serious', t: "Three up, two down, a long one. You said she sang it. Before. So it's not its song. It just used it. Same as the voice. It's still hers." },
          { n: "Hanne didn't answer. But after a long time she opened the case with her left hand, and lifted the viola out, and tucked it under her chin; and played it. The lullaby. Badly, with four fingers. Not wide, not steady even. Just slow, and plain, and once all the way through to the end, with the end she'd said she'd forgotten." },
          { n: "When she lowered the bow her face was wet and she didn't wipe it." }
        ] }
      ] },
      { n: "They sat until the last train. When it came, Hanne stood, and stopped; and then, instead of going down into the street, she reached into the coat and took out a folded paper, very small, worn soft at the folds, and put it into Solar's hand." },
      { n: "Solar knew it before she unfolded it. The music paper. *Will you* and a gap, and the little gray dot where the pencil had stopped on the *u*." }, // Dec 13 2026 (review) (rank 5 can play in October on a late find)
      { n: "*I kept it,* Hanne said. *I never finished it. I never will. I wanted you to have the part where I didn't.*" }
    ] },

    { after: '2/19', title: '10: held', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifFlag: 'dead.junpei', then: [
        { n: "Since the rope, everything had been too loud and too quiet at once. The dorm had a cap on the back of a chair that nobody would touch. Solar couldn't be in it. She went to the steps at seven because there was nowhere else in Iwatodai that didn't have somebody's absence in it, and she wanted, very badly, to sit next to someone who'd been nobody's for a long time and had lived." } // Dec 13 2026 (Kat's answers) (rank 10 can play any evening after 2/19)
      ], else: [
        { n: "The day after the rope, the whole household had slept until noon and woken up hungry and stupid and alive, and Junpei had made eggs for everybody badly and everyone had eaten them. Solar went to the steps in the evening, because she'd been going to the steps since the summer, and because she wanted to tell somebody who'd understand what it was to hold a strand and feel it go soft, and not let go." } // Dec 13 2026 (review) (head count varies by route; she can be found as late as 9/22) // Dec 13 2026 (Kat's answers) (rank 10 can play any evening after 2/19)
      ] },
      { n: "Hanne wasn't alone." },
      { n: "Solar stopped at the bottom of the steps with the two cans of milk tea in her hands and stood there in the cold and stared." },
      { n: "Akihiko was on the third step down, in his running jacket, with his stopwatch round his neck on its cord, sitting with his elbows on his knees the way he sat on the pier. Mitsuru was two steps above him, in her good coat, very upright, with her gloves in her lap. Elizabeth stood by the rail with her hands folded, in her black coat, buttoned to the throat the same as Hanne's. Hanni was sitting right up beside Hanne on the top step with a blanket from the dorm round both of their shoulders, the dorm's, the green one from the lounge couch, talking. Haechan was at the very bottom, on the last step, with his hood up, and he looked up at Solar as she came and lifted one hand off his knee and didn't say anything." },
      { n: "She hadn't told any of them where to find her. Not in September, not since." }, // Dec 13 2026 (review) (on eqx-hanne-reported she told Mitsuru, and never promised)
      { s: 'akihiko', f: 'neutral', t: "I run past here. I've been running past here since August. You think I didn't see you on that step every week?" },
      { s: 'akihiko', f: 'earnest', t: "I never came up. It wasn't mine. Tonight I wanted to. So I did." },
      { s: 'mitsuru', f: 'neutral', t: "Akihiko told me in October where you went. I told him I didn't want to know. That was a lie; I wanted very much to know. But you'd been asked not to bring us, and you didn't, and that was yours to keep." },
      { ifFlag: 'eqx-hanne-told', then: [ // Dec 13 2026 (Kat's answers) (her name is on the board only if Solar gave it in August)
        { s: 'mitsuru', f: 'neutral', t: "I came because I took a name off a whiteboard this morning. It was under a word I'd written in July. I wanted to tell her myself that it isn't under that word anymore." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "I came because there's a word on a whiteboard I wrote in July, and for half a year I've wondered whether the woman on the bridge belonged under it. I wanted to tell her myself that she doesn't." }
      ] },
      { n: "Hanne was looking at Mitsuru with an expression Solar had never seen on her face. Not afraid. Not grateful exactly. The way you'd look at a door you'd always thought was a wall." },
      { s: 'elizabeth', f: 'neutral', t: "And I came because I've let go of my end. Slowly. The way I was taught. It took me since November." },
      { s: 'elizabeth', f: 'sad', t: "I wanted to see who'd been holding the other end. I hadn't ever looked at her properly. I only ever held her door. One should look at the people whose doors one holds." },
      { s: 'hanni', f: 'happy', t: "And I came because Akihiko-senpai said *there's someone on the station steps who's been cold since August* at breakfast and then looked at his eggs like he hadn't said it, and I'm not an idiot. I brought the blanket. I'm not taking it back." },
      { n: "Haechan, at the bottom, said nothing at all. He'd come and sat down and that was what he'd come to do. He moved up a step to make room, and Solar sat down beside him, and he put his shoulder against hers and left it there." },
      { n: "Nobody had asked any of them. Solar understood that slowly, sitting there, the way you understand the shape of a room when your eyes adjust to the dark. Nobody had asked anybody. They'd come because they wanted to. Every single one." },
      { choose: [
        { t: "(Go up and give her the tea.)", notes: 3, then: [
          { n: "She went up the steps between them, past Akihiko's knees and Mitsuru's gloves, and put the can into Hanne's good hand, and Hanne closed her two fingers round it and held it against her chest under the blanket." },
          { n: "*There are so many people on my step,* she said. *I don't know what to do.*" },
          { s: 'solar', f: 'happy', t: "You don't have to do anything. That's the whole thing." }
        ] },
        { t: "(Stay where you are. Let it be theirs.)", notes: 3, then: [
          { n: "She stayed on the step by Haechan. It wasn't hers, tonight. It had been hers since the summer, and tonight it wasn't, and that was exactly right." }, // Dec 13 2026 (review) (she can be found as late as 9/22)
          { n: "Up at the top, under the green blanket, Hanne looked down past all of them and found her; and Solar lifted her can of tea, a little, the way you'd lift a glass. Hanne laughed. Out loud, on the steps, in front of everybody." }
        ] },
        { t: "Hanne. Look how many.", notes: 3, then: [
          { n: "Hanne looked. Down the steps. Akihiko, Mitsuru, Elizabeth by the rail, Hanni against her shoulder, Haechan, Solar. She counted them. Solar watched her lips move." },
          { n: "*Six,* she said. *Forty thousand and two, and then six.*" },
          { n: "*That's not many,* she said, and her voice went. *That's not many at all. Why does it feel like so many.*" }
        ] }
      ] },
      { n: "Nobody made a speech. Nobody said anything about the year or the rope or the field. Mitsuru asked about the viola, and Hanne told her what it was made of, the woods, the age, the maker's label inside the f-hole that you could just read with a torch. Akihiko asked whether four fingers was enough to keep the bow up, and Hanne lifted her right wrist and showed him the blue strip, and he looked at the knot and said *that's a hand-wrap knot*, and looked at Solar, and Solar looked at the street." }, // Dec 13 2026 (review) (the rope was Friday; rank 10 can play later)
      { n: "Elizabeth asked, very formally, if she might hear something. Anything. Hanne said she only really played one note now. Elizabeth said that one note would do beautifully." },
      { n: "So Hanne took the viola out. Hanni held the case. And Hanne showed them the strings first, one by one, because Elizabeth had never seen one up close and wanted to know their names; low to high, and the last one, the highest, the thin bright one that caught the lamp." },
      { n: "*That one cuts,* she said, and ran her good thumb along it, lightly, not pressing. *When you're learning. It's the one that cuts your fingers. You get calluses for it first.*" },
      { n: "Then she played. One note. Long. Low. Held. Steady." },
      // CG: eqx-held — the steps of Iwatodai station on a cold February night under one haloed lamp: Hanne on the top step in her blue coat with a green blanket round her shoulders, a viola under her chin and the bow tied to her wrist with a strip of blue cloth; Hanni beside her under the same blanket; below them on the steps Mitsuru, Akihiko, Solar and Haechan, sitting close together; Elizabeth standing at the rail; nobody looking at the camera.
      { cg: 'eqx-held' },
      { n: "Six people on the station steps in the cold listened to it, and the evening crowd came up out of the stairwell and parted round them, the way it always had; and then, one by one, some of them didn't. A woman with shopping stopped at the bottom and stood for the length of the note. A boy in a Gekkoukan blazer. The man from the konbini by the ramp, in his apron, with his arms folded. Nobody had asked them either." }, // Dec 13 2026 (review) (Elizabeth stands at the rail)
      { n: "When the note ended Hanne lowered the bow on its blue strip and looked at all of them; at the step full of people, and the people at the bottom of it, and the lamp, and the street." },
      { n: "*So this is what it's like,* she said." },
      { n: "She didn't say what. She didn't need to. Hanni's arm was round her under the blanket, and Mitsuru had put one gloved hand flat on the step beside her shoe, and Akihiko's shoulder was against her knee, and Elizabeth at the rail had taken off one glove, the first time Solar had ever seen her hand bare, and laid it very lightly on the top of Hanne's head, the way you'd bless someone, or check them for a fever." },
      { n: "Every one of them was holding on to some part of her. Nobody had planned it. Nobody had asked." },
      { flag: 'eqx-hanne-held' },
      { cg: null },
      { n: "Later, when the others had gone home in twos, the way they still did out of habit, Solar stayed. She sat on the step below the top one, facing the street, the way she had the first night, and Hanne sat on the top step behind her with the blanket round her and her free foot against Solar's back through her coat." }, // Dec 13 2026 (review) (she can be found as late as 9/22)
      { n: "*I'm glad you walked past me twice,* Hanne said. *Otherwise you wouldn't have known which step to come back to.*" },
      { choose: [
        { t: "Hanne.", notes: 3, then: [{ n: "The foot against her back pressed, once. Then the note: up, and held, and held." }] },
        { t: "(Lean back against her knees.)", notes: 2, then: [{ n: "She leaned back. Hanne's knees took her weight, and the blanket came down round both of them, and neither of them said anything else till the last train." }] }
      ] }
    ] }
  ],
  afterMax: [
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Hanne on the top step, playing her one note, held, steady. The green blanket still round her shoulders; Hanni had meant it about not taking it back. Solar sat on the step below and leaned against her shins and told her about the day, small things, and the note held under all of it like a floor." },
      { choose: [
        { t: "(Stay till the last train.)", then: [{ n: "She stayed till the last train. When the tones came down the stairwell, Hanne stopped, and they listened to the train come and go together, and neither of them got on it." }] },
        { t: "Hanne.", then: [{ n: "The note went up, a little, at the end. It still did that. She'd said she'd never stop it doing that." }] }
      ] }
    ] },
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Somebody had been to the steps before her. There was a can of hot milk tea on the top step, unopened, and another one beside Hanne, half drunk, and a third by the rail. Hanne didn't know who'd left them. She said it happened most evenings now. People she didn't know. Nobody said anything; they just left a can and went on." },
      { n: "*I've started counting again,* she said. *Not the people who go past. The cans.*" },
      { choose: [
        { t: "How many?", then: [{ n: "*Enough,* Hanne said. *Enough to stop counting. I keep starting again anyway. I like the numbers now.*" }] },
        { t: "(Leave one too, on your way out.)", then: [{ n: "She left one by the rail on her way down. When she looked back from the corner Hanne was holding it up to the lamp, reading the label, as if it might say who it was from." }] }
      ] }
    ] }
  ]
});
