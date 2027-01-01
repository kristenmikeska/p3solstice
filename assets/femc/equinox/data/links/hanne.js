/* Persona 3: Equinox · the Tower link (XVI). Link data for femc-equinox-game.html; replaces the stub in ../links.js. The id
   stays 'unknown' (the stub's), because story-act4.js and story-act5.js read it by that id; `name` / `short` are set here.
   Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1-10, hangouts (3 + 6, Dec 23 2026), afterMax (2 + 4, Dec 23 2026) and seven everyday-life moments (the
   block after the link, Dec 23 2026). No asks, no tallies, no romance. Notes are technical on purpose.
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
   (rank 7), dead.aigis (rank 8), dead.junpei and eqx-hanne-tied (rank 10); ifEvent eqx-lanterns (rank 4), eqx-glove (ranks 1-5, hangouts use
   eqx-pencil), eqx-held-door (rank 9). Rank 10's speakers are all on the never-die list or off the death table.
   Sets (cosmetic; only eqx-hanne-tied is read, by rank 10): eqx-hanne-found (the secret's flag), eqx-hanne-bars (rank 1), eqx-hanne-tea (2),
   eqx-hanne-hummed (3), eqx-hanne-confessed (4), eqx-hanne-ten (5), eqx-hanne-taped (6), eqx-hanne-name-said (7),
   eqx-hanne-tied | eqx-hanne-tied-self (8), eqx-hanne-door-told (8), eqx-hanne-knock-heard (9), eqx-hanne-held (10).
   Speakers: she has no portrait, on purpose. Until the café (eqx-pencil, 9/27) she never speaks: she writes on music
   paper, and her notes stay in narration (italics), as written things do. From rank 6 on (rank 6 up, the
   `ifRank: { unknown: 6 }` branches of the hangouts, afterMax) she speaks by name plate only (`s: 'hanne'`, the link's `cast`, no face), as in
   the acts. Solar knows her name from the first scene, so the plate is never early. Others: yukari (the secret scene),
   akihiko, mitsuru, elizabeth, hanni, haechan (rank 10; Haechan also in rank 5, at the vending machine; all alive on every route until Act VI), and two passers-by
   named through the cast (afterMax).
   Art: `// BG:` / `// CG:` comments mark pictures that would help (eqx-station-steps-night is Act V's request too); stand-in
   backgrounds are used until then. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'unknown', name: 'Hanne', short: 'Hanne', arcana: 'Tower', numeral: 'XVI', from: 'Iwatodai', kind: 'native',
  romance: null, starts: '7/8',
  cast: { hanne: 'Hanne', 'steps-girl': 'A little girl', 'steps-mother': 'Her mother' },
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
      { n: "Nobody else looked up. She put the magazine down and went to the door and put her shoes on.", sfx: 'set-down' },
      { s: 'yukari', f: 'neutral', t: "Where are you going?" },
      { n: "She didn't take her eyes off the screen." },
      { s: 'solar', f: 'neutral', t: "Konbini." },
      { n: "It was the answer everybody gave, and nobody had ever once checked." },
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
          { n: "She said it to the street. To the vending machine on the corner and the man feeding it coins. Not loud. The way you'd say something to a cat under a car.", sfx: 'coins' },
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
      { n: "It stopped. And a piece of paper came down over her shoulder. Folded once. Held between two long fingers, pale, the nails cut very short, a callus on the side of the first one, there just long enough for her to take it, and gone.", sfx: 'page' },
      { n: "Music paper. The five lines, ruled across in faded gray, and a few bars of something in pencil at the top, and under them, in a hand she'd never seen, small and slanting, a hand that had written in the corners of a great many sheets of music:" },
      { n: "*Please don't turn round.*" },
      { cg: null },
      { n: "She held it on her knee and read it twice. Behind her, the case latches went: one, two. Footsteps, light, going up the steps, into the station. She didn't turn round.", sfx: 'latch' },
      { n: "When the lamp stopped buzzing at nine, she looked. There was nobody on the top step, and nothing on it but a dry patch the shape of a case, and caught on the metal edge of the step, one long blue thread." },
      { n: "She took the thread home in the music paper, and put both in the drawer of her desk, and didn't tell anybody. She didn't decide not to. She just didn't." }
    ]
  },
  hangouts: [
    [
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne was on the top step, playing. One note at a time now, held and let go. Solar sat on the step below with her back against the edge of Hanne's and listened, and sometimes Hanne's shoe moved against her through her coat, keeping time." }
      ], else: [
        { n: "The viola was already going when she got there." },
        { s: 'solar', f: 'neutral', t: "Hanne." },
        { n: "She said it to the street, as she always did now, and sat on the step below, and the next note went up instead of down, which meant hello. She'd worked that out on her own." }
      ] },
      { choose: [
        { t: "(Just listen.)", notes: 2, then: [
          { n: "She listened. The trains came and went under them, and each one came up through the stone into the backs of her legs. Along the strip a shutter rattled down. Nobody asked anybody anything.", sfx: 'rattle' }
        ] },
        { t: "(Tell her about your day.)", notes: 3, then: [ // Dec 13 2026 (review) (repeatable all year; Junpei can be gone)
          { s: 'solar', f: 'neutral', t: "Nothing happened today. I had a bad lunch. And somebody at the dorm has a new theory about the vending machine on the second floor." },
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "What's the theory." },
            { s: 'solar', f: 'smirk', t: "That it's haunted. It gave out two drinks for one coin." },
            { s: 'hanne', f: 'neutral', t: "That isn't haunted. That's generous. Leave it alone." }
          ], else: [
            { n: "She told her the theory. Small things. The music went on under it, and in the right places it laughed." }
          ] }
        ] },
        { t: "(Hum along, badly.)", notes: 1, then: [
          { n: "She hummed. She was flat." },
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "You're under it." },
            { s: 'solar', f: 'flustered', t: "I know I'm under it." },
            { s: 'hanne', f: 'neutral', t: "No. {_Stay there._} I'll come to you." }
          ] },
          { n: "The viola stopped, and started again a semitone down, to meet her." }
        ] }
      ] }
    ],
    [
      { n: "A slow evening. Rain earlier, the steps still dark with it. The lamp buzzed. Somebody's umbrella had been left at the bottom of the rail, and stayed there all evening, and nobody came back for it." },
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne talked a little, between notes. Never much." },
        { s: 'hanne', f: 'neutral', t: "The damp gets into my hands. In the places they've set wrong." },
        { s: 'hanne', f: 'neutral', t: "I don't mind. {.The ache is where I can find them..}" },
        { n: "Another note, held to the end of the bow." },
        { s: 'hanne', f: 'neutral', t: "What did you eat today." }
      ], else: [
        { n: "A paper came over her shoulder. *What did you eat today.* No question mark. Hanne's notes never had them; Solar thought she couldn't make herself write one.", sfx: 'page' }
      ] },
      { choose: [
        { t: "(Answer honestly.)", notes: 2, then: [
          { s: 'solar', f: 'neutral', t: "Toast. A rice ball at lunch. Whatever was in the pot at the dorm, standing up at the counter." },
          { n: "Hanne listened as if a list of lunches were the most interesting thing anyone had said to her all year." },
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "Standing up." },
            { s: 'solar', f: 'smirk', t: "It's a busy kitchen." },
            { s: 'hanne', f: 'neutral', t: "Sit down for the next one. Then come and tell me what that was like." }
          ], else: [
            { n: "The pencil, after a while. *Standing up.* And under it: *Sit down for the next one.*", sfx: 'scratch' }
          ] }
        ] },
        { t: "(Ask what she ate.)", notes: 3, then: [
          { s: 'solar', f: 'neutral', t: "What did you eat today?" },
          { n: "A long pause. Then the music started again, which was not an answer." },
          { n: "Solar left a rice ball on the top step when she went, and in the morning it was gone." }
        ] }
      ] }
    ],
    [
      { n: "The last trains. The platform announcement coming down the stairwell, tinny and polite, the same three tones before every one. Solar sat on the step below and counted trains instead of minutes.", sfx: 'chime' },
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne stopped playing at the third set of tones and sat with the viola in her lap, and leaned, very slightly, until her knee was against Solar's shoulder. They stayed like that through two more trains." }
      ], else: [
        { n: "At the third set of tones the music stopped, and something touched the back of Solar's collar, very lightly, and went away. A finger, or the tip of a bow. She didn't turn round." }
      ] },
      { choose: [
        { t: "(Stay till the last train.)", notes: 3, then: [
          { n: "She stayed till the last one. It came in nearly empty and went out emptier." },
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "That's the last one." },
            { s: 'solar', f: 'neutral', t: "I know." },
            { s: 'hanne', f: 'neutral', t: "You stayed for all of them.{|} I counted." }
          ] },
          { n: "The station lights went off in rows behind them, and it was very dark, and she wasn't afraid of it." }
        ] },
        { t: "(Say goodnight and go.)", notes: 1, then: [
          { s: 'solar', f: 'neutral', t: "Goodnight, Hanne." },
          { n: "She said it to the street. Behind her, one note, low, held: goodnight." }
        ] }
      ] }
    ],
    // Dec 23 2026 (Kat: deepen the thinnest links): six more hangouts. Each holds on either side of eqx-pencil, as the first three do.
    [
      { n: "The lamp over the top step buzzed as it always buzzed. Tonight the viola was arguing with it: one long note laid right alongside the buzz, a hair above, so that the two of them beat against each other like a slow pulse." },
      { ifRank: { unknown: 6 }, then: [
        { s: 'hanne', f: 'neutral', t: "It's a B flat. A little under." },
        { n: "She said it without stopping." },
        { s: 'hanne', f: 'neutral', t: "I've been trying to bring it up to pitch since six. It won't come. It's a very stubborn lamp." }
      ], else: [
        { n: "A paper over her shoulder. *It's a B flat. A little under. I've been arguing with it since six. It doesn't listen. I like that about it.*", sfx: 'page' }
      ] },
      { choose: [
        { t: "(Hum the lamp's note. Take its side.)", notes: 3, then: [
          { n: "She hummed with the lamp, flat and steady. Behind her the viola stopped." },
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "Traitor." }
          ] },
          { n: "There was a sound that might have been a laugh, and then the viola came down that last hair and joined them. Three of them on one note, under the one light." }
        ] },
        { t: "Somebody should report it.", notes: 2, then: [
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "Don't. They'd send a man with a ladder, and then I'd have nothing to tune to." }
          ], else: [
            { n: "The note wavered. A paper, quick: *Don't. They'd fix it.*" }
          ] },
          { n: "Nobody had reported that lamp in all the years it had buzzed. Solar thought about that on the way home: a thing could be wrong on a station's top step for years, in plain sight, and stay wrong because everybody had somewhere to be." }
        ] },
        { t: "(Listen to them argue.)", notes: 2, then: [{ n: "She listened. Neither of them won. At nine the lamp gave up first, as it always did, and the note went on alone for a moment in the quiet, and sounded surprised." }] }
      ] }
    ],
    [
      { n: "She'd stopped at the bakery by the ramp on the way. One melon bread, still warm in its paper. She sat on her step and held it up over her shoulder, as she did with the cans, and waited." },
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne took it, and then for a while there was only the paper crackling. It went on too long. A thumb and one finger on each hand, and a fold of waxed paper that wanted three.", sfx: 'page' },
        { s: 'hanne', f: 'neutral', t: "Don't." },
        { n: "Solar hadn't moved yet. Another minute of paper." },
        { s: 'hanne', f: 'neutral', t: "...All right. Do." },
        { n: "She reached back without turning and found the fold by feel, and opened it, and put it into two fingers and a thumb that were waiting exactly where she'd left them." },
        { n: "It tore. Half came back down over her shoulder, ragged, the bigger half." },
        { s: 'hanne', f: 'neutral', t: "I don't like to eat with someone not eating." }
      ], else: [
        { n: "It was taken. The paper crackled. Then half of it came back over her shoulder, torn very evenly, exactly down the middle, the way you'd divide something for two children who would check." },
        { n: "A note came with it. *Half. You have the other. I don't like to eat with someone watching, but I don't like to eat with someone not eating either.*" }
      ] },
      { choose: [
        { t: "(Eat your half. Don't look.)", notes: 3, then: [{ n: "They ate. It was the first meal she'd had with her, she thought afterward, if two halves of a melon bread on a station step counted. She decided it counted." }] },
        { t: "The bakery does a red bean one too.", notes: 2, then: [
          { ifRank: { unknown: 6 }, then: [
            { n: "A pause, and the sound of somebody chewing and making up her mind." },
            { s: 'hanne', f: 'neutral', t: "Bring that one." }
          ], else: [
            { n: "A pause. Then a paper, two words on it: *Bring that one.*" }
          ] },
          { n: "It was the first time Hanne had ever told her what she liked. Solar wrote it on her hand so she wouldn't forget.", sfx: 'scratch' }
        ] }
      ] }
    ],
    [
      { n: "Rain. Not the kind that cleared the steps; the fine kind that only made them shine. The evening crowd went by under umbrellas, and from her step Solar could see nothing of anyone above the knee." },
      { ifRank: { unknown: 6 }, then: [
        { n: "They sat under the overhang at the side, the case between them standing on its end. Hanne had her bad hands tucked up inside her opposite sleeves." },
        { s: 'hanne', f: 'neutral', t: "It can't get wet. The glue lets go." },
        { s: 'solar', f: 'neutral', t: "And you?" },
        { s: 'hanne', f: 'neutral', t: "I've been wet. {_I dried._}" },
        { n: "After a while she leaned, and the case leaned with her, and Solar had a shoulder and a viola case against her arm, and didn't move it." }
      ], else: [
        { n: "She had her umbrella. She opened it, and then, instead of holding it over herself, she tilted it back: over her own shoulder, over the top step, without turning her head. Her knees got wet. Behind her the rain stopped falling on something, and a bow that had been silent started up." }
      ] },
      { choose: [
        { t: "(Stay until it stops.)", notes: 3, then: [{ n: "It didn't stop. She stayed anyway, until the last train's tones, and walked home with rain down the back of her collar and one dry shoulder." }] },
        { t: "(Leave her the umbrella.)", notes: 3, then: [
          { n: "She left it propped open on the top step. The next evening it was hanging from the rail by its handle, rolled, with every fold of it pressed flat and the strap done up. She had never once in her life rolled an umbrella that neatly." },
          { ifRank: { unknown: 6 }, then: [
            { n: "Two fingers and two thumbs. It must have taken her half the night." }
          ] }
        ] }
      ] }
    ],
    [
      { n: "She had homework. She did it on the step, with the book on her knees and the lamp for light, because the dorm was loud and the step wasn't, and the music went on above her and kept to itself.", sfx: 'book-open' },
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne read over her shoulder. Openly now, bent forward, her hair coming out of its pins." },
        { s: 'hanne', f: 'neutral', t: "That's wrong." },
        { n: "She put the tip of the bow on the third line, very gently, like somebody pointing with a wand." }
      ], else: [
        { n: "A paper slid down past her ear and settled on the open page. *Line three. The second word. Look at it again.* Solar looked at it again. It was wrong. She hadn't known anybody behind her could read." }
      ] },
      { choose: [
        { t: "(Fix it.) Were you good at school?", notes: 3, then: [
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "I was good at one thing. They let me off the rest." },
            { s: 'hanne', f: 'neutral', t: "It's a bad way to bring a person up. Do your line." }
          ], else: [
            { n: "The pencil. *I was good at one thing. They let me off the rest. It's a bad way to bring a person up. Do your line.*", sfx: 'scratch' }
          ] }
        ] },
        { t: "(Fix it. Hold the page up so she can see.)", notes: 2, then: [{ n: "She fixed it and held the book up over her head, open, like a girl showing a teacher at the back of a room. A long pause. Then two notes, one up and one down. She was getting to know that one. It meant *yes, good.*" }] }
      ] }
    ],
    [
      { s: 'solar', f: 'neutral', t: "What are they called? The strings. I've been listening to them long enough that it's rude not to know." },
      { ifRank: { unknown: 6 }, then: [
        { n: "Hanne turned the viola round on her knee and touched them with her thumb, one at a time, low to high." },
        { s: 'hanne', f: 'neutral', t: "C. G. D. A." },
        { n: "She let Solar touch the lowest one. It was as thick as a bootlace and it hummed against her fingertip long after she'd taken her hand away." },
        { s: 'hanne', f: 'neutral', t: "That's the one I'd keep. If I could only keep one." }
      ], else: [
        { n: "Four notes, one after another, low to high, each one left to ring. Then a paper: four letters down the margin, C, G, D, A, and beside the lowest one, small, *this is the one I'd keep, if I could only keep one.*", sfx: 'pluck' }
      ] },
      { choose: [
        { t: "Why that one?", notes: 3, then: [
          { ifRank: { unknown: 6 }, then: [
            { s: 'hanne', f: 'neutral', t: "Because nobody writes the tune for it. The tune's always up at the top, on somebody else's instrument." },
            { s: 'hanne', f: 'neutral', t: "The low one just holds the floor, so the tune has something to stand on." },
            { n: "A breath." },
            { s: 'hanne', f: 'neutral', t: "You can hear when it's {!missing!}. Nobody can ever say what's missing. But they hear it." }
          ], else: [
            { n: "The pencil went on for a long time. *Because nobody writes the tune for it. The tune's always up at the top, on somebody else's instrument. The low one just holds the floor so the tune has something to stand on.*" },
            { n: "And under it, after a gap: *You can hear when it's missing. Nobody can ever say what's missing. But they hear it.*" }
          ] }
        ] },
        { t: "(Say them back, low to high.)", notes: 2, then: [
          { s: 'solar', f: 'neutral', t: "C. G. D. A." },
          { n: "She got them right. The low string sounded once, by itself, pleased." }
        ] }
      ] }
    ],
    [
      { n: "A slow crowd tonight, loud, shopping bags and pushchairs. Solar sat on her step and for once she counted: the people who came up out of the stairwell and went round the top step as if there were a puddle on it." },
      { ifRank: { unknown: 6 }, then: [
        { n: "The train emptied. The stairwell went quiet." },
        { s: 'hanne', f: 'neutral', t: "How many?" },
        { s: 'solar', f: 'neutral', t: "Sixty-one. One of them looked." },
        { n: "Hanne sat up." },
        { s: 'hanne', f: 'neutral', t: "Which one? What did they look like?" },
        { s: 'solar', f: 'happy', t: "A boy. Six, about. He walked backward so he could go on looking, until his mother turned him round by the hood." },
        { n: "Hanne thought about that for the whole of the next train." }
      ], else: [
        { n: "Sixty-one, off one train. One of them looked: a boy of about six, walking backward so he could go on looking, until his mother turned him round by the hood." },
        { s: 'solar', f: 'neutral', t: "Sixty-one. One of them looked at you." },
        { n: "The music stopped dead. A paper, the pencil pressed hard: *What did he look like. Tell me everything.*", sfx: 'scratch' }
      ] },
      { choose: [
        { t: "(Tell her everything. The hood, the shoes, the backward walk.)", notes: 3, then: [
          { s: 'solar', f: 'happy', t: "Yellow hood. Shoes with lights in the heels. And right at the end he waved. That small flat wave, when they're not sure it's allowed." },
          { n: "She told it twice, because she was asked to." }
        ] },
        { t: "I look. That's two.", notes: 3, then: [{ n: "Nothing, for a moment. Then the note went up instead of down, and stayed up there, held, for as long as the bow lasted." }] }
      ] }
    ]
  ],
  ranks: [
    { after: '7/8', title: '1: the step below', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-glove', then: [
        { n: "It was raining a little, and the case was on the top step again, closed this time, standing on its end against the wall under the overhang, where the rain didn't reach." },
        { n: "Somebody sat beside it with her back to the street. A blue coat. Her head down. Solar saw the white of a splint on one hand before she looked away, quickly, at the vending machine, as if she hadn't." },
        { n: "She sat down on the step below. With her back to her. It was the only rule she'd been given, and she'd kept it once, and she found she wanted to keep it again, now, more than ever; as if the not looking were the only polite thing left that anyone could do for her." }
      ], else: [
        { n: "She went back the next evening she could, and the one after that, and on the third the case was there again, open on the top step, and the music was going, and it didn't stop when she came up the steps from the street." },
        { n: "It didn't stop. That was new. She came up the steps from the street with her eyes on her own shoes and the music went on right in front of her, getting louder, the long slow bow, and she knew exactly where on the top step the player was standing from the sound, and she didn't look up once." },
        { n: "She turned round on the second step from the top, with her back to all of it, and sat." }
      ] },
      { n: "Her mouth said it before she'd decided to." },
      { s: 'solar', f: 'surprised', t: "{.Hanne..}" },
      { n: "The note that was going went up instead of down. Just that. A note that had been about to fall, lifting, at the last moment, the way a face lifts when somebody calls it from across a room." },
      { n: "Then a paper over her shoulder. The same music paper, a fresh sheet. The same small slanting hand, pressed hard enough this time that she could feel the letters through the back with her thumb.", sfx: 'page' },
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
          { n: "A long pause. Pencil. A scratching-out. More pencil. The paper came over her shoulder.", sfx: 'scratch' },
          { n: "*I don't know how to say that yet.*" },
          { n: "And under it, smaller: {.*I will. I'll learn how.*.}" }
        ] },
        { t: "Why can't I turn round?", notes: 2, then: [
          { n: "The pencil, for a long time. The paper." },
          { n: "*If you look at me I'll want you to stay. And then I'll ask you. And I don't want to ask you for anything. You've never wanted anything from me, not once, and I've never wanted anything from you, and I'd like to keep it that way. I'd like one thing that's that way.*" }
        ] }
      ] },
      { n: "She sat. The street went from blue to dark." },
      { n: "A man in a suit came up the steps two at a time with his phone to his ear and stopped dead three steps below her, looking up past her at the top step, and his mouth opened, and then he went round them both, very wide, on the far side of the rail, and up into the station, and didn't look back.", sfx: 'run-concrete' },
      { n: "Solar thought: Junpei's cousin's friend's sister. The lady at the konbini by the ramp. Ken's sixth grade. *If you look at her face you have to go with her.* That was how a story got started. Somebody looked." },
      { ifEvent: 'eqx-glove', then: [
        { n: "Another paper. The writing was different now. Big and careful and uneven, the letters made one at a time, by somebody holding the pencil the wrong way, in the wrong hand." },
        { n: "*You walked past me twice. Here. Last June. Do you remember.*" }
      ], else: [
        { n: "Another paper. Quicker this time, the pencil running." },
        { n: "*You walked past me twice. Here. Last June. Do you remember.*" }
      ] },
      { choose: [
        { t: "I remember. I'm sorry.", notes: 3, then: [
          { n: "Pencil. Fast. Then slower." },
          { n: "*Don't be. Everyone did. You had somewhere to be. Everyone always has somewhere to be.*" },
          { n: "{_*Nobody else ever came back.*_}" }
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
      { n: "At nine the lamp stopped buzzing, the way it did; and in the quiet she heard the case latches go, one, two, and the light feet going up into the station.", sfx: 'latch' },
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
      { n: "The music went on to the end of the phrase. Then it stopped. A pause. And then, behind her, small and ordinary and so surprising that she nearly turned round after all, the crack and hiss of a ring-pull.", sfx: 'can' },
      { flag: 'eqx-hanne-tea' },
      { ifEvent: 'eqx-glove', then: [
        { n: "It took a long time. She heard the can scrape on the stone, put down, picked up again; heard a breath let out through the teeth. Somebody doing a two-handed thing with one hand. She didn't offer to help. She thought that if she offered, Hanne would stop coming." }
      ], else: [
        { n: "She heard her drink. Two long swallows and then a third, small, the way you'd drink something you were trying to make last. Solar thought, suddenly and with no reason, that nobody had bought this woman a drink in a very long time." }
      ] },
      { n: "A paper over her shoulder. *Thank you. I didn't have money for the machine. I don't have money for anything. Isn't that funny.*", sfx: 'page' },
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
      { n: "The street went blue. Down at the bottom a salaryman stopped at the vending machine, looked up the steps at Solar, past her, and put his coins back in his pocket and walked on without buying anything.", sfx: 'coins' },
      { n: "She asked about home. She didn't plan to. It came out of her the way it would have come out to anyone she'd sat next to on a train for long enough." },
      { s: 'solar', f: 'neutral', t: "What was it like? When you went back. {!Through the door.!}" },
      { n: "For a long time the paper didn't come. The bow touched the string once, very lightly, a sound like somebody about to speak, and lifted away again. Then the pencil, slow. A whole sheet. It came over her shoulder written to the very edge." },
      { n: "*The season ended. They let me go, like they said they would. There was a little party for the people who were leaving, with a cake, and they read the names out, and they read mine last, and somebody had spelled it wrong on the card. I took the card home.*" },
      { n: "*My flat was the same. It was always the same. One cup. One chair by the window. My mother died when I was small, so there was nobody to ring. I sat in the chair with the card and the case and I waited to feel like I'd come home, and I didn't, and I didn't, and I didn't.*" },
      { n: "*I'd been so sure it would be different, because somebody had said my name. As if that were a thing you could take home in your coat.*" },
      { choose: [
        { t: "It is. It's a thing you can take home.", notes: 3, then: [
          { n: "A long pause. The pencil, once, a single word, pressed hard.", sfx: 'scratch' },
          { n: "*Show me.*" },
          { s: 'solar', f: 'tender', t: "{.Hanne..}" },
          { n: "To the street, again. And the note behind her went up instead of down, and held, and held, until she thought the string would give." }
        ] },
        { t: "I know that chair. I've sat in it. In three different houses.", notes: 3, then: [
          { n: "*Three.*" },
          { n: "She told her. Not everything. Enough: three houses and three mothers and three bedrooms she'd come home to and sat on the edge of the bed in her coat, waiting to feel it. The pencil stayed still the whole time. When she'd finished it moved." },
          { n: "*That's a lot of people to be. Isn't it lovely here, though. Everyone in one place. You don't have to choose.*" },
          { n: "Solar read it twice. She didn't know, afterward, why the second time had made her cold." }
        ] },
        { t: "(Don't say anything. Lean back against the step.)", notes: 2, then: [
          { n: "She leaned back until her shoulders were against the edge of the top step, and the stone was warm from the day, and something behind her moved, a coat settling, and was still. Close. Not touching. Close." }
        ] }
      ] },
      { n: "At nine the lamp stopped buzzing. Latches, one, two. Footsteps going up into the station.", sfx: 'latch' },
      { n: "The can was on the top step, empty, rinsed out at the station tap and stood upright with the ring-pull bent carefully back into place, the way a child gives you back something it's borrowed." }
    ] },

    { after: '8/6', title: '3: a year ago', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
      { bg: 'iwatodai-station-overpass' },
      { n: "There was no music when she got there. That had never happened. The case was on the top step, closed, and the steps were empty, and the lamp buzzed over nothing, and for one bad second Solar thought: she's gone, she's gone home again, I missed it." },
      { n: "Then she saw the shape at the top of the stairwell, inside, on the landing where the steps turned up to the overpass. A blue coat, sitting against the wall. Head down. Facing away." },
      { n: "She went up as far as the step below the landing and sat, and the coat didn't move." },
      { s: 'solar', f: 'neutral', t: "Hanne." },
      { n: "No note. No music. A paper, after a long time, pushed along the landing until its corner touched her hand.", sfx: 'page' },
      { n: "*Do you know what happened in August. Last year. Not here. There.*" }, // Dec 13 2026 (review) (rank 3 can play in September or later)
      { n: "She knew. Everyone in the dorm who'd been there knew. The Last Train. The night of the sixth, her first summer here, when the trains had kept running in the green and taken the people nobody held, one carriage at a time." }, // Dec 12 2026 (review) (the Last Train was 8/6 of the Solstice year: last year) // Dec 13 2026 (Kat's answers) (rank 3 can play in the new year, when 'last summer' would point at this one)
      { n: "*I was on the platform for the eight-fourteen. It came at midnight instead. I got on because it was the train I always got on. Nobody said wait. There wasn't anybody there to say it.*" },
      { n: "*I've thought about it every day for a year. Not the train. The platform. All the people standing on it not saying wait.*" },
      { choose: [
        { t: "I'm sorry nobody held you.", notes: 3, then: [
          { n: "Nothing. Then, very quietly, from the landing, not on paper: a sound. A breath going in with a catch in it, the start of something, a word maybe, that didn't come." },
          { n: "The paper instead: *You did. In the end. On the last night. You said it and I woke up. That counts. Doesn't it count.*" },
          { s: 'solar', f: 'sad', t: "{_It counts._}" },
          { n: "She didn't know if it was true. She said it again anyway, because the first time it hadn't sounded like enough." },
          { s: 'solar', f: 'serious', t: "{!It counts!}, Hanne." }
        ] },
        { t: "I'd say wait now. If you were on a platform.", notes: 3, then: [
          { n: "*Would you.*" },
          { n: "*Would you really. Even if you had somewhere to be.*" },
          { s: 'solar', f: 'serious', t: "{.Even then..}" },
          { n: "The paper lay on the step for a long time. Then a hand came round the corner of the landing and took it back, and Solar heard it being folded, small, smaller, and put somewhere inside the coat." }
        ] },
        { t: "(Move up one step. Not round. Just closer.)", notes: 2, then: [
          { n: "She moved up one step. Her back was against the corner of the wall now, a hand's width from the blue coat. She could hear her breathing. It was too quick, and then, slowly, it wasn't." }
        ] }
      ] },
      { n: "The viola came out of its case on the landing; she heard the latches and the soft knock of the instrument against the velvet. Then a few notes, tried and abandoned. Then a tune.", sfx: 'latch' },
      { n: "Three up. Two down. A long one." },
      { n: "Solar's hands went cold on her knees." },
      { n: "She knew it. She didn't know from where, and then she did, all at once, the way you remember a dream at lunchtime: the bottom of the Well, the first night, the stone under her back and the dark and a woman's voice coming up through the rock, humming." },
      { n: "A few notes up and a few down and one held. The tune everybody's mother hums at the side of a bed." },
      { s: 'solar', f: 'surprised', t: "...Where did you learn that?" },
      { n: "The tune broke off. The pencil." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*My mother.*" },
        { n: "That was all. The pencil had gone through the paper on the full stop, and stayed there.", sfx: 'scratch' }
      ], else: [
        { n: "*My mother. Everyone's mother, I think. Somebody hums it to me again now, in the evenings. I'd forgotten the end. She knew the end.*" },
        { n: "The paper had a mark on it. Low in the corner, where a thumb had held it. White. A fine pale dust worked into the grain of the paper in the shape of a fingertip." },
        { n: "Rosin, Solar thought; you rubbed it on a bow, it came off on everything. Except that rosin smelled of pine, and this smelled of nothing at all; or, when she lifted the paper close, very faintly, of somebody's kitchen." }
      ] },
      { flag: 'eqx-hanne-hummed' },
      { choose: [
        { t: "Play the end. If you know it now.", notes: 2, then: [
          { n: "A pause. The bow went down on the string. Three up, two down, a long one; and then on, into a phrase Solar didn't know, that went down and down and settled, the way you'd settle a blanket over somebody already asleep." },
          { n: "It was beautiful. She didn't know why it made her want to stand up and run home." }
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
      { n: "When the lamp went off at nine she was still sitting on the step below the landing, and the landing was empty, and the case was gone, and on the step by her hand there was a second can of barley tea, unopened, cold, that she hadn't bought.", sfx: 'switch' }
    ] },

    { after: '8/17', title: '4: in the light', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-lanterns', then: [
        { n: "The night after the lanterns she'd lain awake seeing it: the bridge in the ordinary blue dusk, the traffic going over in two bright lines, the long coat at the rail. In daylight. Akihiko saying *she's never been there in daylight.* The shape, just before the traffic hid her, turning its head upriver." }
      ] },
      { n: "She came up the steps and the music was going, and something in it was different. It kept stopping. A phrase, and a breath, and another phrase, as if whoever was playing kept looking over their shoulder.", sfx: 'steps-concrete' },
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
            { n: "The pencil stopped against the paper so hard Solar heard the lead snap. A long time. Then, in the big uneven letters: *Don't. Please. Don't ask me who. It listens when I start the name.*", sfx: 'tap' }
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
            { s: 'solar', f: 'sad', t: "I told them your name. Mitsuru. Akihiko. I said I knew you, last year, and you went home. I'm sorry. {.It's on a whiteboard now..}" },
            { n: "The pencil, slowly.", sfx: 'scratch' },
            { n: "*Good,* it said. *Somebody should write it down somewhere. Is it spelled right.*" },
            { s: 'solar', f: 'neutral', t: "...She asked me how.{|} Mitsuru. She wrote it very carefully." },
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
      { n: "The paper came back fast.", sfx: 'page' },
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
          { n: "The pencil started. Scratched out. Started. Scratched out.", sfx: 'scratch' },
          { n: "What came over her shoulder in the end was a sheet with three lines on it, every one crossed through so hard the paper had torn, and under them, untouched, one small word: *Oh.*" }
        ] },
        { t: "(Say nothing. Let her keep playing.)", notes: 1, then: [
          { n: "She said nothing. The viola went on, and every phrase went up toward the top and turned away, and Solar sat on the step and listened to the long way round and didn't know how to say what she wanted to say about it." }
        ] }
      ] },
      { flag: 'eqx-hanne-confessed' },
      { n: "When the lamp went off she was alone with a sheet of music on the step. No words this time.", sfx: 'switch' },
      { n: "The same four bars as the first night, copied out again, very neat; and the little arc over the last note, hold it as long as you like, had been rubbed out and drawn in again so many times that the paper had gone thin there, and gray, and soft." }
    ] },

    { after: '9/6', title: '5: ten', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'eerie', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifEvent: 'eqx-glove', then: [ // Dec 13 2026 (Kat's answers) (a late finder plays rank 5 in October or November)
        { n: "The heat went at last, and the evenings got shorter, the way they do whether the weather agrees or not. By six the steps were in shadow. By seven the lamp was the only light on them." }
      ], else: [
        { n: "September came in hot and stayed hot, and the evenings got shorter anyway, the way they do whether the weather agrees or not. By seven the steps were in shadow. By eight the lamp was the only light on them, and the moths had found it." }
      ] },
      { n: "Haechan was leaning on the vending machine at the bottom of the steps when she got there, hood up, like somebody waiting on a train." },
      { s: 'solar', f: 'surprised', t: "...Did you follow me?" },
      { s: 'haechan', f: 'smirk', t: "I got here first. That's the opposite of following." },
      { s: 'haechan', f: 'neutral', t: "Nobody walks alone after dark. So I walked. Separately. Twenty meters behind. It still counts." },
      { s: 'solar', f: 'serious', t: "You can't come up." },
      { s: 'haechan', f: 'neutral', t: "I know. I'm not asking who's up there. I'm buying a drink I don't want, and if Mitsuru asks, you were with me the whole time and I was very boring." },
      { n: "He fed the machine a coin and didn't look up the steps once. He was there most nights after that, or somebody was, at the bottom, facing the other way.", sfx: 'coins' },
      { n: "She bought two cans at the machine, out of habit, and came up with her eyes on her shoes, past the music, and turned, and sat, and set the second can back over her shoulder onto the top step." },
      { s: 'solar', f: 'neutral', t: "Hanne." },
      { n: "The note went up. And the paper came, and it was already long; she'd been writing it before Solar came. Solar could tell, because the pencil was blunt at the end and sharp at the beginning." },
      { ifEvent: 'eqx-glove', then: [
        { n: "*I have to tell you about the twenty-third. I should have told you before. I'm sorry I didn't. You know about it now. You were there. I can't make it not have happened.*" },
        { n: "*I play it steady now. Every night. With what I've got. It's all I can do. It's not enough.*" },
        { n: "The letters were big and careful, made one at a time by the wrong hand. It must have taken her the whole afternoon." }
      ], else: [
        { n: "*On the twenty-third the night and the day are the same length. Every door is open as wide as it goes. Every single one. After that, nobody will ever have to go home to an empty flat again. Not me. Not you either.*" },
        { n: "*You'll never have to choose again. You can be all of them. Here. With everyone.*" },
        { n: "*I wanted you to know it's nearly ready. I wanted you to know it was for you first.*" },
        { n: "*For you first.* She stopped there, with the paper held up to the lamp and the can sweating a ring into her skirt. It was the kindest thing anybody had offered her all year, and the back of her neck had gone cold reading it.", sfx: 'page' }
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
            { n: "*Then they should be let. I know that now. I'll hold the door. I'll hold it however long it takes.*" },
            { n: "Solar folded it once and kept it in her fist. It was the first of Hanne's papers she'd wanted to keep for what it said." }
          ], else: [
            { n: "{!*Nobody wants to go home to an empty house.*!}" },
            { n: "Then, underneath, after a long time, smaller: *Do they.*" },
            { n: "Solar didn't answer. She didn't think the question was for her." }
          ] }
        ] },
        { t: "(Reach back. Don't turn round. Just hold your hand out behind you.)", notes: 3, then: [
          { n: "She put her hand back over her own shoulder, open, palm up, as if to a dog she didn't know. And waited. And kept her eyes on the street." }
        ] }
      ] },
      { n: "A hand on her shoulder.", sfx: 'cloth' },
      { n: "It was the first time. Months of the step, and the paper, and the tea, and it had never once happened; and now there it was, from behind, settling on her shoulder with no weight in it at all, the way a leaf settles." },
      { ifEvent: 'eqx-glove', then: [
        { n: "Not a hand. The edge of something metal. A splint, the cold flat strip of it lying against the side of her neck, and above it, just touching her collar, a thumb and one finger. That was all that came out of it. Two. The rest were bound in." },
        { n: "Solar put her own hand up over it. Very lightly, round the metal, with no grip in it at all." },
        { n: "Up close the blue coat smelled of rain and cold iron and nothing else." }
      ], else: [
        { n: "Cold. Long. The thumb against her collarbone, and four fingers over the top of her shoulder, curved, the tips of them hard with calluses. A violist's hand. And then, a moment later, the other one, on the other shoulder, the same." },
        { n: "Solar counted them without meaning to, the way you count stairs in the dark. Ten. Long and thin and very still, and cold even through the cotton, as if they'd been out all night. Ten." },
        { n: "She'd think about that, later. That she'd counted. That she'd known, without knowing why, that it was a thing worth counting." },
        { n: "Up close the blue coat smelled of rosin and old wool, and under both, very faintly, of somebody's kitchen." }
      ] },
      { flag: 'eqx-hanne-ten' },
      // CG: eqx-ten — from behind and above, at night under a single station lamp with moths: Solar sitting on a step facing the empty street, and two long pale hands resting on her shoulders from someone on the step above, the edge of a blue coat sleeve at each wrist; Hanne's face is not in the picture.
      { cg: 'eqx-ten' },
      { choose: [
        { t: "(Don't move.)", notes: 2, then: [{ n: "She didn't move. She hardly breathed. It seemed the only thing to do with something that might fly off." }] },
        { t: "(Lay your cheek against the back of her hand.)", notes: 3, then: [
          { ifEvent: 'eqx-glove', then: [
            { n: "She tipped her head until her cheek was against the splint, the cold strip of it and the two fingers above. Behind her, a breath went in and stayed in." }
          ], else: [
            { n: "She tipped her head until her cheek was against the hand on her shoulder. Behind her, a breath went in and stayed in." }
          ] }
        ] }
      ] },
      { ifEvent: 'eqx-glove', then: [
        { n: "They stayed like that. A train came in and went out underneath them, and the steps hummed with it, and nothing on her shoulder moved.", sfx: 'rattle' }
      ], else: [
        { n: "They stayed like that. The moths went round the lamp. A train came in and went out underneath them, and the steps hummed with it, and the hands didn't move.", sfx: 'rattle' }
      ] },
      { cg: null },
      { ifEvent: 'eqx-glove', then: [
        { n: "Then she heard the pencil, close, right behind her ear, slow, in the wrong hand; and the paper came round in front of her face, held, so she could read it without turning." }
      ], else: [
        { n: "Then one of them lifted, and she heard the pencil, close, right behind her ear; and the paper came round in front of her face, held, so she could read it without turning." }
      ] },
      { n: "*Will you*" },
      { n: "That was all. Two words and a gap. The pencil had stopped on the *u* and stayed there, a little gray dot where the lead had rested." },
      { n: "Then the paper was gone, crumpled, small, she heard it, and put away somewhere inside the blue coat, and the cold on her shoulder was gone, and the step behind her was empty. Not footsteps. Just empty.", sfx: 'glitch' },
      { s: 'solar', f: 'sad', t: "...{_Will I what?_}" },
      { n: "The lamp buzzed. Nothing went up instead of down." },
      { n: "She'd been going to ask. Solar sat on the step under the lamp and knew it: a door had been tried, and let go of. Hanne had been going to ask her something, and had stopped, and taken the asking away with her where Solar couldn't answer it." },
      { ifEvent: 'eqx-glove', then: [], else: [
        { n: "On the top step, where the case had been, there was a last note, folded very small, tucked under the empty can from the machine so the wind wouldn't take it." },
        { n: "*Don't come to the bridge on the twenty-third. Please.*" }
      ] }
    ] },

    { after: '9/28', title: '6: turning round', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'rain', scene: [
      { bg: 'eqx-station-steps-overhang' },
      { n: "It rained most of that week, and on the evening it stopped she went to the steps without deciding to, and Hanne was under the overhang at the side, where she'd been the day of the café." }, // Dec 13 2026 (review) (rank 6 can play weeks after Monday 9/27)
      { n: "Against the wall, out of the wet. The case standing beside her. Her knees up. Both hands in her lap, held together, like something she'd been asked to carry and wasn't sure she was allowed to put down." },
      { n: "Solar came up the steps and stopped on the second from the top, and her body began, out of habit, to turn round." },
      { s: 'hanne', f: 'neutral', t: "{~Don't.~}" },
      { n: "Out loud. Hoarse, and low, and very tired." },
      { s: 'hanne', f: 'neutral', t: "Don't. There's no point now. You've seen my face. In the café. Sit in front of me." },
      { n: "So she sat on the top step, facing her. Under the lamp. For the first time." },
      // BG: eqx-station-steps-overhang — the side of Iwatodai station's steps at dusk after rain, a dry corner under a concrete overhang by the wall, a black instrument case standing upright in it, wet steps shining beside it under one lamp.
      { n: "She'd been right in the café. Younger than she remembered, or older; a face that had stopped saying which. Long, with a sharp chin and gray eyes gone pink at the rims, and dark hair coming out of its pins in long wet strands." },
      { n: "The blue coat was buttoned to the throat. It had been buttoned to the throat every time; Solar wondered, now, whether it had ever been unbuttoned at all." },
      { n: "And the hands. The right in its splint, the two metal strips, the fingers bound together and dark. The left in the strapping Hanne had done herself, badly, in some station toilet: three fingers taped to sticks from the konbini, coffee stirrers, the tape already lifting at the ends." },
      { n: "The thumb and the first finger free. Two and two." },
      { s: 'solar', f: 'sad', t: "...Can I see?" },
      { n: "Hanne looked at her for a long time. Then she held the left one out, flat, palm down, on the step between them, like a child showing a teacher her nails." },
      { choose: [
        { t: "(Redo the tape. Properly.)", notes: 3, then: [
          { n: "She had a roll of white tape in her bag. She'd started carrying one in the summer, after Akihiko had looked at her knuckles one night on the roof and sighed and given her his. She'd never used it on herself." },
          { n: "She used it now. Slowly. Peeling off the old strapping a strip at a time while Hanne breathed through her nose and didn't make a sound; the coffee stirrers dropping onto the wet step one, two, three.", sfx: 'tap' },
          { n: "Then each finger, straight as it would go, which wasn't very, taped to the one beside it the way Akihiko had taught her, firm, not tight, so the blood still came." },
          { s: 'hanne', f: 'neutral', t: "You've done this before." },
          { s: 'solar', f: 'neutral', t: "Not like this." },
          { s: 'hanne', f: 'neutral', t: "Then I'm the first." },
          { n: "She looked at her hand, the three white fingers, as near to straight as they'd been since the café." },
          { s: 'hanne', f: 'neutral', t: "I'm the first at something." },
          { flag: 'eqx-hanne-taped' }
        ] },
        { t: "Does it hurt?", notes: 2, then: [
          { s: 'hanne', f: 'neutral', t: "All the time." },
          { n: "She turned the hand over on the step, and back, as if checking it was still on the end of her arm." },
          { s: 'hanne', f: 'neutral', t: "That's all right. When it hurts I know where they are. When it stops hurting I'll have to look." }
        ] },
        { t: "(Just hold it. Don't fix anything.)", notes: 2, then: [
          { n: "She put her own hand over it. Not round the broken fingers. Over the back, where the bones were whole." },
          { n: "Hanne's hand was as cold as the fingers on her shoulder had been, and it didn't move, and after a while the cold went out of it into Solar's." }
        ] }
      ] },
      { ifFlag: 'eqx-hanne-promised', then: [
        { s: 'hanne', f: 'neutral', t: "{.You kept it..} Your promise." },
        { s: 'hanne', f: 'neutral', t: "Nobody came looking. I sat here every night watching for the red hair and the board, {_and nobody came._}" }, // Dec 13 2026 (review) (rank 6 can play weeks after the café)
        { s: 'solar', f: 'neutral', t: "I told Mitsuru I didn't know where you were. She knew I was lying. She let me." },
        { s: 'hanne', f: 'neutral', t: "That's kind of her." },
        { n: "Hanne thought about it." },
        { s: 'hanne', f: 'neutral', t: "That's very kind of her. I'll remember that." }
      ], else: [
        { ifFlag: 'eqx-hanne-reported', then: [
          { s: 'hanne', f: 'neutral', t: "You told her I'm alive. The one with the board." },
          { ifFlag: 'eqx-hanne-told', then: [ // Dec 13 2026 (Kat's answers) (her name is on the board only if Solar gave it in August)
            { s: 'solar', f: 'happy', t: "Just that. She didn't ask where. She drew a line under your name. Not through it. Under it." }
          ], else: [
            { s: 'solar', f: 'happy', t: "Just that. She didn't ask where. She wrote *the violist* on the board and drew a line under it. Not through it. Under it." }
          ] },
          { n: "Hanne was quiet a moment." },
          { s: 'hanne', f: 'neutral', t: "Under. Like it's the answer to a sum." }
        ] }
      ] },
      { n: "She talked, a little. Never much at once, and never near anything Solar wanted to ask. Solar learned the shape of the edge quickly: there was a place in every sentence where Hanne's eyes went to her left hand and her mouth went careful, and turned the sentence round, and went the long way." },
      { s: 'solar', f: 'sad', t: "Where are you sleeping?" },
      { s: 'hanne', f: 'neutral', t: "Trains. The last one out goes to the depot at Tatsumi, and nobody checks the end car." },
      { s: 'hanne', f: 'neutral', t: "You lie down on the seats with the case under your head, and the cleaners wake you at five. They don't mind." },
      { s: 'solar', f: 'neutral', t: "And eating?" },
      { s: 'hanne', f: 'neutral', t: "What you bring." },
      { n: "She said it as a plain fact, like a platform number." },
      { s: 'hanne', f: 'neutral', t: "I practice here. Every evening. The steps have the right sound. The wall at your back, the open street in front, nothing to swallow the note." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Then she took the viola out, and showed her." },
      { n: "She couldn't hold the bow. Not properly. She held it with the thumb and the first finger of the splinted hand, pinched, like a pencil, and the bow wobbled, and the note skidded." },
      { n: "She stopped the string with the thumb of her left hand, and then the first finger. That was all the notes she had: what one finger could make, sliding." },
      { s: 'hanne', f: 'neutral', t: "Steady." },
      { n: "She said it to the viola." },
      { s: 'hanne', f: 'neutral', t: "Not wide. Steady." },
      { n: "One note. Held. It shook, and she held it anyway, until it stopped shaking; and it was ugly, and thin, and it didn't go up toward anything, and it didn't turn away." },
      { choose: [
        { t: "That's better than the bridge.", notes: 3, then: [
          { n: "Hanne laughed. A real one, short, astonished, out of her nose." },
          { s: 'hanne', f: 'neutral', t: "It's the worst thing I've ever played. I'd have been sent out of the room for it at nine." },
          { s: 'solar', f: 'happy', t: "It's still better." },
          { n: "Hanne looked at the bow in her two fingers." },
          { s: 'hanne', f: 'neutral', t: "Yes. It is, isn't it." }
        ] },
        { t: "Teach me what you're doing. So I know what to listen for.", notes: 3, then: [
          { s: 'hanne', f: 'neutral', t: "A note that goes up is opening a door. A note that goes down is closing one." },
          { s: 'hanne', f: 'neutral', t: "And a note that stays where it is, held, is holding a door still. So it doesn't swing either way." },
          { s: 'solar', f: 'neutral', t: "That one sounds like the easy one." },
          { s: 'hanne', f: 'neutral', t: "That's the hardest one. Everyone always wants to go somewhere." }
        ] }
      ] },
      { n: "When the last train's tones came down the stairwell Hanne put the viola away, and stood up with the case, and stopped on the step.", sfx: 'chime' },
      { s: 'hanne', f: 'neutral', t: "You turned round. Just now, when you came. Before I said." },
      { s: 'hanne', f: 'neutral', t: "You'd have done it. You still wouldn't have looked." },
      { s: 'solar', f: 'neutral', t: "I thought you'd want someone to." },
      { n: "Hanne looked at her for a long moment, under the lamp, with the rain starting again on the steps below. Then she went down them, not up into the station; down into the street, toward the river." },
      { n: "Solar sat and watched her go the whole way, all the way to the corner, which she'd never once been allowed to do." }
    ] },

    { after: '10/25', title: '7: twice', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Autumn now. Really autumn. The vending machine had changed over to hot drinks, red buttons instead of blue, and Solar bought two cans of milk tea that burned her palms through her sleeves, and Hanne held hers between her two good fingers and her two good thumbs and her face against the steam.", sfx: 'can' },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'hanne', f: 'neutral', t: "{!Someone fell at the full moon.!} Off the rope." }, // Dec 13 2026 (review) (rank 7 can play weeks after Saturday 10/23)
        { n: "She said it quietly, before anything else." },
        { s: 'hanne', f: 'neutral', t: "I felt it go. Like a string you've been tuning going slack under your thumb, all at once." },
        { s: 'hanne', f: 'neutral', t: "I'm sorry. I don't know who. I only know that one of them was holding on to you, {_and now he isn't._}" },
        { n: "Solar didn't say who. She found she couldn't. Hanne didn't ask. She put her can down on the step, and moved, awkwardly, the case knocking, until her shoulder was against Solar's.", sfx: 'set-down' },
        { n: "They sat like that, the two of them, and watched the steam go up off the tea, and neither of them drank it." }
      ], else: [
        { s: 'hanne', f: 'neutral', t: "At the full moon the rope went tight. All at once. Like a string coming up to pitch." }, // Dec 13 2026 (review) (rank 7 can play weeks after Saturday 10/23)
        { s: 'hanne', f: 'neutral', t: "Somebody held on to somebody. I felt it from the bridge. I nearly dropped my bow." },
        { n: "Solar thought of the steps at the bottom of the Road Home, and one of her fathers falling behind, and a hand in a coat sleeve closing on the back of his collar. She didn't say who. Hanne didn't ask. She only smiled, a little, at the steam." }
      ] },
      { s: 'hanne', f: 'neutral', t: "I've wondered what I looked like. Before. From the outside." },
      { s: 'hanne', f: 'neutral', t: "You're the only one who'd know." },
      { n: "So Solar told her." },
      { s: 'solar', f: 'neutral', t: "June, last year, in the rains. I came up these steps every morning at seven-forty, because I was always late for the eight-fourteen." }, // Dec 12 2026 (review) (the Solstice year is last year) // Dec 13 2026 (Kat's answers) (both sightings were last June, as story-act2 has it)
      { s: 'solar', f: 'neutral', t: "There was a woman on the top step, at the side, against the wall. A long black case. A blue coat." },
      { n: "A face like a held breath. She kept that part to herself." },
      { s: 'solar', f: 'sad', t: "I thought, she's waiting for somebody. And I went past." },
      { s: 'solar', f: 'sad', t: "A week or two on, the same woman, the same step, a little thinner. And I thought, whoever she's waiting for isn't coming. And I went past." },
      { s: 'hanne', f: 'neutral', t: "Yes. That's me." },
      { n: "She drank some of her tea. Then she told her own half of it." },
      { s: 'hanne', f: 'neutral', t: "The orchestra was on the far side of Port Island. Rehearsals at nine. So, the eight-fourteen." },
      { s: 'hanne', f: 'neutral', t: "I sat at the side because of the wall. With a wall at your back, nobody can come up behind you." },
      { s: 'hanne', f: 'neutral', t: "Every morning and every evening for a year. I used to count. How many people went past. To see if one would stop." },
      { s: 'hanne', f: 'neutral', t: "I got to forty thousand, about. I stopped counting in the summer. Then the train came." },
      { choose: [
        { t: "I'm sorry I was two of them.", notes: 3, then: [
          { s: 'hanne', f: 'neutral', t: "You were two of forty thousand. And then you were the one who came back. That's not the same as being two." },
          { n: "She looked at her." },
          { s: 'hanne', f: 'neutral', t: "Most people don't get to come back to a step. You came back to this one again and again. I counted those too." }, // Dec 13 2026 (review) (she can be found as late as 9/22; visits vary)
          { s: 'solar', f: 'neutral', t: "How many?" },
          { s: 'hanne', f: 'neutral', t: "Enough. Enough to stop counting." }
        ] },
        { t: "Who were you waiting for? On the step.", notes: 3, then: [
          { n: "Hanne thought about it for a long time. Long enough that the tea stopped steaming." },
          { s: 'hanne', f: 'neutral', t: "{.Somebody to say wait..}" },
          { s: 'hanne', f: 'neutral', t: "I didn't know that till now. I thought I was waiting for the train." }
        ] },
        { t: "(Take her good hand. Don't say anything.)", notes: 2, then: [
          { n: "She took it. Thumb and first finger; the other three in their tape, stiff. Hanne let her." },
          { n: "They sat with their hands on the step between them like two people on a bench in a park in a picture, the kind of picture where you can't tell what they're thinking." }
        ] }
      ] },
      { n: "A train came in under them. People came up out of the stairwell, a lot of them, the evening crowd, coats and bags and umbrellas, and parted round the two of them on the top step the way water parts round a stone. Not one looked down. Not one.", sfx: 'rattle' },
      { s: 'hanne', f: 'neutral', t: "Forty thousand and two." },
      { n: "She watched them go, and laughed, and then stopped laughing." },
      { s: 'hanne', f: 'neutral', t: "Say it. Would you. Like you do." },
      { n: "It was the first time she'd ever asked for anything just because she wanted it. Solar heard it. So, a moment later, did Hanne." },
      { n: "Her face went very still, and white, and she looked down at her left hand on the step, quickly, the way you'd look at a pan you'd just remembered was on the stove. Nothing happened. Her fingers lay where they were." },
      { s: 'hanne', f: 'neutral', t: "Oh. Sorry. I didn't mean to ask. You don't have to." },
      { choose: [
        { t: "Hanne.", notes: 3, then: [
          { n: "She said it as she said it every time, plainly, to the street; and then she turned and said it again, to her face, because she could now." },
          { s: 'solar', f: 'happy', t: "Hanne." },
          { n: "Hanne shut her eyes. Her mouth wasn't steady." },
          { s: 'hanne', f: 'neutral', t: "There. That's all right, then. That's two." },
          { flag: 'eqx-hanne-name-said' }
        ] },
        { t: "It's not the kind of asking that costs anything. I'd say it anyway.", notes: 3, then: [
          { s: 'hanne', f: 'neutral', t: "How do you know. How can you tell the difference." },
          { s: 'solar', f: 'happy', t: "Because I want to. Hanne." },
          { n: "Hanne looked at her, and something in her shoulders, under the blue coat, came down an inch, for the first time since Solar had known her." },
          { flag: 'eqx-hanne-name-said' }
        ] }
      ] },
      { n: "She played afterward. One note, held, a long time. Then another, a step below it. Then the first again. It wasn't a tune. But Solar knew what she meant by it now. A door held still, so it didn't swing either way." }
    ] },

    { after: '11/28', title: '8: tied at the wrist', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "It was cold enough now that the lamp over the top step had a ring round it, and Hanne was sitting in the ring, against the wall, with the case open and the viola in her lap and her right hand held up close to her face, working at something with her teeth." },
      { n: "A strip of blue cloth. The coat's lining, Solar saw: she'd cut a long strip out of the inside of the hem. She was trying to tie the bow to her wrist with it.", sfx: 'cloth' },
      { n: "The frog of the bow against the heel of her hand, the cloth round both, and the knot that wouldn't come, because you can't tie a knot with a thumb and one finger and your teeth. She'd been at it a while. The cloth was wet at one end." },
      { n: "She looked up. She didn't stop." },
      { s: 'hanne', f: 'neutral', t: "I keep dropping it." },
      { n: "It came out round the cloth." },
      { s: 'hanne', f: 'neutral', t: "At the tree I nearly dropped it. If I drop it, it goes wide again. All at once." },
      { s: 'hanne', f: 'neutral', t: "I can't hold the bow, so the bow will have to hold me." },
      { ifFlag: 'dead.aigis', then: [
        { n: "She took the cloth out of her mouth." },
        { s: 'hanne', f: 'neutral', t: "I held the tree. I couldn't hold the water too. I tried." },
        { s: 'hanne', f: 'neutral', t: "I heard her go. I'm sorry. I'm so sorry. {.I only had one note..}" },
        { n: "Solar sat down beside her. She didn't say it wasn't her fault. Everyone had been saying that to everyone since the tree, and it didn't help anybody, and Hanne would have known it for what it was." } // Dec 13 2026 (review) (rank 8 can play in December)
      ], else: [
        { s: 'hanne', f: 'neutral', t: "You came back up. All of you. I counted you through the water. I held the note till I'd counted everyone." },
        { s: 'solar', f: 'tender', t: "Every face on that tree went quiet when you started. I never got to say so." },
        { n: "She sat down beside her, close, out of the wind." }
      ] },
      { choose: [
        { t: "(Tie it for her.)", notes: 3, then: [
          { n: "She took the cloth. She put the bow where Hanne showed her, the frog snug in the heel of the splinted hand, and wound the blue strip round the wrist and the wood together, twice, three times, not tight." },
          { n: "She tied it in a knot Akihiko had shown her for hand wraps, the kind that holds when you pull and comes away when you mean it to." },
          { n: "Hanne turned her wrist. The bow turned with it. She lifted her arm, and the bow lifted, and didn't fall." },
          { s: 'hanne', f: 'neutral', t: "Oh." },
          { s: 'hanne', f: 'neutral', t: "Oh. That's it. That's exactly it." },
          { flag: 'eqx-hanne-tied' }
        ] },
        { t: "(Hold the bow still while she does it herself.)", notes: 2, then: [
          { n: "She held the bow. Just held it, still, where Hanne wanted it, while Hanne wound the cloth with her two fingers and pulled the knot with her teeth, and it took four tries, and on the fourth it held.", sfx: 'cloth' },
          { s: 'hanne', f: 'neutral', t: "I did it." },
          { n: "She sounded as if somebody else had told her so." },
          { s: 'hanne', f: 'neutral', t: "You held it and I did it." },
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
          { s: 'solar', f: 'serious', t: "The door you went home through. On the sixth of March. Somebody held it open for you. Her name's Elizabeth." }, // Dec 13 2026 (review) (3/6 last year to now is under a year)
          { s: 'solar', f: 'serious', t: "She never let go of it. Nobody had ever told her how. It's been open a finger's width ever since." },
          { s: 'solar', f: 'sad', t: "That's what it came through." },
          { n: "Hanne listened without stopping the note. When it ran out of bow she drew another." },
          { s: 'hanne', f: 'neutral', t: "I know." },
          { s: 'hanne', f: 'neutral', t: "I've always known it was my door. I could feel it at my back, every night, open, like a window open behind you in a cold room. I just didn't know {!whose hand!} was on the other side." },
          { s: 'hanne', f: 'neutral', t: "She held it for me. Nobody's ever held anything for me. And look what it let in." },
          { s: 'solar', f: 'serious', t: "It let you go home. {_It let you go home, Hanne._} That was what she was holding it for." },
          { n: "Hanne's bow stopped. She looked at Solar under the ringed lamp for a long time, with her breath smoking." },
          { s: 'hanne', f: 'neutral', t: "Then I'll hold it now. From this side. She can let go of her end. I'll hold mine." },
          { flag: 'eqx-hanne-door-told' }
        ] },
        { t: "(Keep it. Not tonight.)", notes: 1, then: [
          { n: "She kept it. Hanne had enough on this step tonight, and the knot round her wrist was new, and she was smiling at it. There'd be another night. Solar would make sure there was another night." }
        ] }
      ] },
      { n: "When the last train went, Hanne didn't untie the bow. She put the viola in its case and closed it with her left hand and stood up with the bow still hanging from her wrist by its blue strip, swinging a little, like a charm on a bracelet." },
      { s: 'hanne', f: 'neutral', t: "I'll sleep with it on. So I don't forget how it feels to be held on to." },
      { n: "She went down the steps into the cold, and at the bottom she turned round, which she'd never done, and lifted her right hand, with the bow tied to it, and waved it once. Like a conductor at the end of something: *that's it, that's the end of the piece, you can breathe now.*", sfx: 'steps-concrete' }
    ] },

    { after: '1/8', title: '9: the knock', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-winter' },
      // BG: eqx-station-steps-winter — the steps of Iwatodai station on a winter night, a thin crust of old snow along the edges, the lamp over the top step haloed in the cold, an empty vending machine glowing at the bottom.
      { n: "The new year had come in with three mothers tying fortunes to one branch, and the holidays had gone quiet and gray, and there was snow along the edges of the station steps, old snow, gone hard and dirty where nobody swept." }, // Dec 13 2026 (review) (rank 9 can play in February)
      { n: "Hanne was on the top step. She hadn't been there all through the holidays; Solar had gone up every night and found the step empty and the lamp buzzing over nothing. Now she was back, in the blue coat, with the case, not playing. Just sitting." },
      { ifEvent: 'eqx-held-door', then: [
        { s: 'hanne', f: 'neutral', t: "I heard." },
        { n: "Solar hadn't even sat down yet." },
        { s: 'hanne', f: 'neutral', t: "About the brother. Theodore. The one who minded things." },
        { n: "Her voice was very flat." },
        { s: 'hanne', f: 'neutral', t: "It was my door, Solar. He was holding it. It came through my door and he was standing in front of it, because that's what they're for." },
        { s: 'hanne', f: 'neutral', t: "He said that to you, didn't he. She told me he said that. And it came through." },
        { s: 'hanne', f: 'neutral', t: "I sat on a train for nine days. Up and down the line. I didn't get off." },
        { s: 'hanne', f: 'neutral', t: "I thought if I got off I'd have to go somewhere, and everywhere I could go is somewhere I let it into." }
      ] },
      { n: "Solar sat down on the step beside her. Not below. Beside. She'd stopped sitting below in the autumn.", sfx: 'soft' }, // Dec 13 2026 (review) (rank 6 can play in late September)
      { choose: [
        { t: "It wasn't you who came through the door.", notes: 3, then: [
          { s: 'hanne', f: 'neutral', t: "No. I only opened it." },
          { s: 'hanne', f: 'neutral', t: "That's what I want to tell you. I've never told anybody. I want to tell you how I opened it." },
          { s: 'hanne', f: 'neutral', t: "Then you'll know, and you can decide. About me." }
        ] },
        { t: "(Put your arm round her.)", notes: 3, then: [
          { n: "She put her arm round her. The coat was cold right through, and under it Hanne was shaking, small and fast, the shaking of somebody who's been cold for so long she's stopped noticing." },
          { n: "She didn't lean in. She didn't pull away either. After a while the shaking slowed." },
          { s: 'hanne', f: 'neutral', t: "I want to tell you how I opened it." },
          { n: "She said it into the collar of the coat." },
          { s: 'hanne', f: 'neutral', t: "Then you'll know. Then you can decide about me." }
        ] },
        { t: "Where have you been sleeping? It's been below zero.", notes: 2, then: [
          { s: 'hanne', f: 'neutral', t: "Trains. The heaters run all night in the end car. It's warmer than my flat ever was." },
          { n: "She looked at her hands." },
          { s: 'hanne', f: 'neutral', t: "Listen. I want to tell you something. Then you can decide about me." }
        ] }
      ] },
      { n: "She told it slowly. Carefully. Solar watched her left hand the whole time, lying on her knee, the thumb and the first finger; and every time the story came near a certain place, Hanne's eyes went to the hand too, and she went round. She'd got good at going round." },
      { s: 'hanne', f: 'neutral', t: "The season ended. I told you that. The party and the card." },
      { s: 'hanne', f: 'neutral', t: "I went home with the card and sat in the chair by the window, every night, for weeks. I stopped practicing." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'hanne', f: 'neutral', t: "I'd never stopped practicing in my life. Not for a day, not since I was six. I just sat." },
      { s: 'hanne', f: 'neutral', t: "And one night there was a knock. Twice. Late." },
      { s: 'hanne', f: 'neutral', t: "Nobody had knocked on my door in two years. {.There was nobody to knock..}" },
      { n: "A train went through under them without stopping. She waited for it.", sfx: 'rattle' },
      { s: 'hanne', f: 'neutral', t: "And through the door, a voice said, {%*open the door, it's only me.*%}" },
      { s: 'hanne', f: 'neutral', t: "It was my mother's voice. I hadn't heard it since I was five. I'd forgotten it completely; I'd have told you I didn't remember it at all." },
      { s: 'hanne', f: 'neutral', t: "And I heard it through the door, and I knew it like my own hand." },
      { s: 'hanne', f: 'neutral', t: "I knew she was dead. I want you to understand that. I wasn't confused." },
      { s: 'hanne', f: 'neutral', t: "{~I knew she was dead~} and I knew it couldn't be her, and I got up out of the chair anyway and went to the door. Because it was the first time in my whole life anyone had come to my door asking to be let in." },
      { s: 'hanne', f: 'neutral', t: "I didn't even ask to see her hand. In the story, the children ask. I didn't ask. I just opened it." },
      { flag: 'eqx-hanne-knock-heard' },
      { n: "She stopped. The lamp buzzed. Down at the bottom of the steps the vending machine clicked over, as they do in the cold, for no reason." },
      { s: 'hanne', f: 'neutral', t: "So. Now you know." },
      { s: 'hanne', f: 'neutral', t: "Everything that's happened this year came in because I was lonely enough to open a door to a dead woman. {!Decide.!}" },
      { choose: [
        { t: "Anybody would have opened it.", notes: 2, then: [
          { s: 'hanne', f: 'neutral', t: "No. Not anybody. Somebody who'd been held wouldn't have. They'd have known what it sounds like, really. They'd have known the difference." },
          { s: 'solar', f: 'serious', t: "Then the fault's with everybody who walked past you. Not with you." },
          { n: "Hanne looked at her for a long time." },
          { s: 'hanne', f: 'neutral', t: "Forty thousand and two. That's a lot of fault to go round." }
        ] },
        { t: "I've decided. Same step, same time. I'm going to keep coming.", notes: 3, then: [
          { n: "Hanne didn't answer. Her face did a slow, difficult thing, like ice on a pond in the morning, a crack running across it." },
          { s: 'hanne', f: 'neutral', t: "You didn't take any time. You didn't even think about it." },
          { s: 'solar', f: 'neutral', t: "I thought about it in the autumn. On the step. When you said I'd have turned round." } // Dec 13 2026 (review) (rank 6 can play in late September)
        ] },
        { t: "Your mother sang it. The song. It was hers first.", notes: 3, then: [
          { n: "Hanne turned and stared at her." },
          { s: 'solar', f: 'serious', t: "Three up, two down, a long one. You said she sang it. Before. So it's not its song. It just used it. Same as the voice. It's still hers." },
          { n: "Hanne didn't answer. But after a long time she opened the case with her left hand, and lifted the viola out, and tucked it under her chin; and played it. The lullaby. Badly, with four fingers." },
          { n: "Not wide, not steady even. Just slow, and plain, and once all the way through to the end, with the end she'd said she'd forgotten." },
          { n: "When she lowered the bow her face was wet and she didn't wipe it." }
        ] }
      ] },
      { n: "They sat until the last train. When it came, Hanne stood, and stopped; and then, instead of going down into the street, she reached into the coat and took out a folded paper, very small, worn soft at the folds, and put it into Solar's hand.", sfx: 'chime' },
      { n: "Solar knew it before she unfolded it. The music paper. *Will you* and a gap, and the little gray dot where the pencil had stopped on the *u*." }, // Dec 13 2026 (review) (rank 5 can play in October on a late find)
      { s: 'hanne', f: 'neutral', t: "I kept it. I never finished it. I never will." },
      { s: 'hanne', f: 'neutral', t: "I wanted you to have the part where I didn't." }
    ] },

    { after: '2/19', title: '10: held', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { ifFlag: 'dead.junpei', then: [
        { n: "Since the rope, everything had been too loud and too quiet at once. The dorm had a cap on the back of a chair that nobody would touch. Solar couldn't be in it." }, // Dec 13 2026 (Kat's answers) (rank 10 can play any evening after 2/19)
        { n: "She went to the steps at seven because there was nowhere else in Iwatodai that didn't have somebody's absence in it, and she wanted, very badly, to sit next to someone who'd been nobody's for a long time and had lived." }
      ], else: [
        { n: "The day after the rope, the whole household had slept until noon and woken up hungry and stupid and alive, and Junpei had made eggs for everybody badly and everyone had eaten them." }, // Dec 13 2026 (review) (head count varies by route; she can be found as late as 9/22) // Dec 13 2026 (Kat's answers) (rank 10 can play any evening after 2/19)
        { n: "Solar went to the steps the first evening she could, because she'd been going to the steps since the summer, and because she wanted to tell somebody who'd understand what it was to hold a strand and feel it go soft, and not let go." }
      ] },
      { n: "Hanne wasn't alone." },
      { n: "Solar stopped at the bottom of the steps with the two cans of milk tea in her hands and stood there in the cold and stared.", sfx: 'can' },
      { n: "Akihiko was on the third step down, in his running jacket, with his stopwatch round his neck on its cord, sitting with his elbows on his knees the way he sat on the pier. Mitsuru was two steps above him, in her good coat, very upright, with her gloves in her lap." },
      { n: "Elizabeth stood by the rail with her hands folded, in her black coat, buttoned to the throat the same as Hanne's. Hanni was sitting right up beside Hanne on the top step with a blanket round both of their shoulders, the dorm's, the green one from the lounge couch, talking." },
      { n: "Haechan was at the very bottom, on the last step, with his hood up, and he looked up at Solar as she came and lifted one hand off his knee." },
      { n: "She hadn't told any of them where to find her. Not in September, not since." }, // Dec 13 2026 (review) (on eqx-hanne-reported she told Mitsuru, and never promised)
      { s: 'akihiko', f: 'neutral', t: "I run past here. I've been running past here since the summer. You think I didn't see you on that step every week?" },
      { s: 'akihiko', f: 'earnest', t: "I never came up. It wasn't mine. Tonight I wanted to. So I did." },
      { s: 'mitsuru', f: 'neutral', t: "Akihiko told me in October where you went. I told him I didn't want to know." },
      { s: 'mitsuru', f: 'neutral', t: "That was a lie; I wanted very much to know. But you'd been asked not to bring us, and you didn't, and that was yours to keep." },
      { ifFlag: 'eqx-hanne-told', then: [ // Dec 13 2026 (Kat's answers) (her name is on the board only if Solar gave it in August)
        { s: 'mitsuru', f: 'neutral', t: "I came because I took a name off a whiteboard this morning. It was under a word I'd written in July. I wanted to tell her myself that it isn't under that word anymore." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "I came because there's a word on a whiteboard I wrote in July, and for half a year I've wondered whether the woman on the bridge belonged under it. I wanted to tell her myself that she doesn't." }
      ] },
      { n: "Hanne was looking at Mitsuru with an expression Solar had never seen on her face. Not afraid. Not grateful exactly. The way you'd look at a door you'd always thought was a wall." },
      { s: 'elizabeth', f: 'neutral', t: "And I came because I've let go of my end. Slowly. The way I was taught. It took me since November." },
      { s: 'elizabeth', f: 'sad', t: "I wanted to see who'd been holding the other end. I hadn't ever looked at her properly. Not until this winter. I only ever held her door. One should look at the people whose doors one holds." },
      { s: 'hanni', f: 'happy', t: "And I came because Akihiko-senpai said *there's someone on the station steps who's been cold since the summer* at breakfast, and then looked at his eggs like he hadn't said it." },
      { s: 'hanni', f: 'happy', t: "I'm not an idiot. I brought the blanket. I'm not taking it back." },
      { n: "Haechan, at the bottom, hadn't offered one. He moved up a step to make room, and Solar sat down beside him, and he put his shoulder against hers and left it there.", sfx: 'soft' },
      { s: 'solar', f: 'neutral', t: "And you?" },
      { s: 'haechan', f: 'neutral', t: "Hanni left the dorm with a blanket and a face. I followed the blanket." },
      { s: 'solar', f: 'smirk', t: "That's your whole reason." },
      { s: 'haechan', f: 'smirk', t: "It was a very purposeful blanket." },
      { n: "Nobody had asked any of them. Solar understood that slowly, sitting there, as a dark room comes clear once the eyes adjust. Nobody had asked anybody. They'd come because they wanted to. Every single one." },
      { choose: [
        { t: "(Go up and give her the tea.)", notes: 3, then: [
          { n: "She went up the steps between them, past Akihiko's knees and Mitsuru's gloves, and put the can into Hanne's hand, and Hanne closed her two fingers round it and held it against her chest under the blanket." },
          { s: 'hanne', f: 'neutral', t: "There are so many people on my step. {.I don't know what to do..}" },
          { s: 'solar', f: 'happy', t: "You don't have to do anything. That's the whole thing." }
        ] },
        { t: "(Stay where you are. Let it be theirs.)", notes: 3, then: [
          { n: "She stayed on the step by Haechan. It wasn't hers, tonight. It had been hers since the summer, and tonight it wasn't, and that was exactly right." }, // Dec 13 2026 (review) (she can be found as late as 9/22)
          { n: "Up at the top, under the green blanket, Hanne looked down past all of them and found her; and Solar lifted her can of tea, a little, like a glass. Hanne laughed. Out loud, on the steps, in front of everybody." }
        ] },
        { t: "Hanne. Look how many.", notes: 3, then: [
          { n: "Hanne looked. Down the steps. Akihiko, Mitsuru, Elizabeth by the rail, Hanni against her shoulder, Haechan, Solar. She counted them. Solar watched her lips move." },
          { s: 'hanne', f: 'neutral', t: "Six. Forty thousand and two, and then six." },
          { s: 'hanne', f: 'neutral', t: "That's not many." },
          { n: "Her voice went." },
          { s: 'hanne', f: 'neutral', t: "That's not many at all. {_Why does it feel like so many._}" }
        ] }
      ] },
      { n: "Nobody made a speech. Nobody said anything about the year or the rope or the field." }, // Dec 13 2026 (review) (the rope was Friday; rank 10 can play later)
      { s: 'mitsuru', f: 'neutral', t: "May I ask what it's made of?" },
      { s: 'hanne', f: 'neutral', t: "Spruce on the top. Maple for the back and the sides. It's older than this station." },
      { s: 'hanne', f: 'neutral', t: "There's a maker's label inside. You can just read it through the f-hole, if you bring a light." },
      { s: 'mitsuru', f: 'happy', t: "Then I'll bring a light." },
      { s: 'akihiko', f: 'neutral', t: "Is four fingers enough? To keep the bow up." },
      { n: "Hanne lifted her right wrist and showed him the blue strip. He bent and looked at the knot." },
      { ifFlag: 'eqx-hanne-tied', then: [
        { s: 'akihiko', f: 'surprised', t: "...That's a hand-wrap knot." },
        { n: "He looked at Solar. Solar looked at the street." }
      ], else: [
        { s: 'akihiko', f: 'neutral', t: "Who tied that?" },
        { s: 'hanne', f: 'neutral', t: "I did. With my teeth. She held it still." },
        { s: 'akihiko', f: 'happy', t: "Huh. It's a terrible knot. It's holding, though." }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "Might I hear something? Anything at all." },
      { s: 'hanne', f: 'neutral', t: "I only really play one note now." },
      { s: 'elizabeth', f: 'happy', t: "Then one note will do beautifully." },
      { n: "So Hanne took the viola out. Hanni held the case. And Hanne showed them the strings first, one by one, because Elizabeth had never seen one up close and wanted to know their names; low to high, and the last one, the highest, the thin bright one that caught the lamp." },
      { s: 'hanne', f: 'neutral', t: "That one cuts." },
      { n: "She ran her thumb along it, lightly, not pressing." },
      { s: 'hanne', f: 'neutral', t: "When you're learning. It's the one that cuts your fingers. You get calluses for it first." },
      { n: "Then she played. One note. Long. Low. Held. Steady." },
      // CG: eqx-held — the steps of Iwatodai station on a cold February night under one haloed lamp: Hanne on the top step in her blue coat with a green blanket round her shoulders, a viola under her chin and the bow tied to her wrist with a strip of blue cloth; Hanni beside her under the same blanket; below them on the steps Mitsuru, Akihiko, Solar and Haechan, sitting close together; Elizabeth standing at the rail; nobody looking at the camera.
      { cg: 'eqx-held' },
      { n: "Six people on the station steps in the cold listened to it, and the evening crowd came up out of the stairwell and parted round them, as it always had; and then, one by one, some of them didn't." }, // Dec 13 2026 (review) (Elizabeth stands at the rail)
      { n: "A woman with shopping stopped at the bottom and stood for the length of the note. A boy in a Gekkoukan blazer. The man from the konbini by the ramp, in his apron, with his arms folded. Nobody had asked them either." },
      { n: "When the note ended Hanne lowered the bow on its blue strip and looked at all of them; at the step full of people, and the people at the bottom of it, and the lamp, and the street." },
      { s: 'hanne', f: 'neutral', t: "{.So this is what it's like..}" },
      { n: "She didn't say what. Hanni's arm was round her under the blanket, and Mitsuru had put one gloved hand flat on the step beside her shoe, and Akihiko's shoulder was against her knee." },
      { n: "Elizabeth at the rail had taken off one glove, finger by finger, and laid her bare hand very lightly on the top of Hanne's head, the way you'd bless someone, or check them for a fever." },
      { n: "Every one of them was holding on to some part of her. Nobody had planned it. Nobody had asked." },
      { flag: 'eqx-hanne-held' },
      { cg: null },
      { n: "Later the others went home in twos, as they still did out of habit, all but Haechan, who got as far as the vending machine at the bottom and found a great deal to read on it. Solar stayed." },
      { n: "She sat on the step below the top one, facing the street, the way she had the first night, and Hanne sat on the top step behind her with the blanket round her and her free foot against Solar's back through her coat." }, // Dec 13 2026 (review) (she can be found as late as 9/22)
      { s: 'hanne', f: 'neutral', t: "I'm glad you walked past me twice. Otherwise you wouldn't have known which step to come back to." },
      { choose: [
        { t: "Hanne.", notes: 3, then: [{ n: "The foot against her back pressed, once. Then the note: up, and held, and held." }] },
        { t: "(Lean back against her knees.)", notes: 2, then: [{ n: "She leaned back. Hanne's knees took her weight, and the blanket came down round both of them, and neither of them said anything else till the last train." }] }
      ] }
    ] }
  ],
  afterMax: [
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Hanne on the top step, playing her one note, held, steady. The green blanket still round her shoulders; Hanni had meant it about not taking it back." },
      { n: "Solar sat on the step below and leaned against her shins and started on the day, small things, and stopped, because it seemed rude to talk over somebody working." },
      { s: 'hanne', f: 'neutral', t: "Go on. I can listen and hold a note. They're the only two things I can do at once." },
      { n: "So she went on, and the note held under all of it like a floor." },
      { choose: [
        { t: "(Stay till the last train.)", then: [{ n: "She stayed till the last train. When the tones came down the stairwell, Hanne stopped, and they listened to the train come and go together, and neither of them got on it." }] },
        { t: "Hanne.", then: [
          { n: "The note went up, a little, at the end. It still did that." },
          { s: 'hanne', f: 'neutral', t: "I'm never going to stop it doing that. {.You should know..}" }
        ] }
      ] }
    ] },
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "Somebody had been to the steps before her. There was a can of hot milk tea on the top step, unopened, and another one beside Hanne, half drunk, and a third by the rail." },
      { s: 'solar', f: 'surprised', t: "Who's been here?" },
      { s: 'hanne', f: 'neutral', t: "I don't know. It happens most evenings now. People I don't know. Nobody says anything. They leave a can and go on." },
      { s: 'hanne', f: 'neutral', t: "I've started counting again. Not the people who go past.{|} The cans." },
      { choose: [
        { t: "How many?", then: [
          { s: 'hanne', f: 'neutral', t: "Enough. Enough to stop counting." },
          { s: 'hanne', f: 'neutral', t: "I keep starting again anyway. I like the numbers now." }
        ] },
        { t: "(Leave one too, on your way out.)", then: [{ n: "She left one by the rail on her way down. When she looked back from the corner Hanne was holding it up to the lamp, reading the label, as if it might say who it was from." }] }
      ] }
    ] },
    // Dec 23 2026 (Kat: deepen the thinnest links): four more evenings after MAX. All play after 2/19; nobody who can die is named.
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "The case was open on the top step with the viola still in it, and Hanne was going through the pocket in the lid, the long flat one for spare strings. She'd never opened it in front of anyone. Solar could tell by how carefully she didn't look up." },
      { n: "A cake of rosin worn down to a sliver. Two strings in paper envelopes. A pencil, three inches long. And a card, the kind that stands on a table at a party, cream, with a gold edge gone brown." },
      { n: "It had a name on it in somebody's round careful handwriting. It said *Hanna.*" },
      { s: 'hanne', f: 'neutral', t: "They read the names out. The ones who were leaving. Mine was last." },
      { s: 'hanne', f: 'neutral', t: "I told you they spelled it wrong. I didn't tell you I kept it for the mistake." },
      { s: 'hanne', f: 'neutral', t: "I thought, at least it's a card. At least somebody had to sit down and write a card." },
      { choose: [
        { t: "(Take the pencil. Fix the last letter.)", then: [
          { n: "She took the three inches of pencil and turned the *a* into an *e*. It took one stroke. Hanne watched her do it like somebody watching a splinter come out of her own hand.", sfx: 'scratch' },
          { s: 'hanne', f: 'neutral', t: "Oh." },
          { s: 'hanne', f: 'neutral', t: "{_It was that small._} All this time it was only that small." },
          { n: "She held the card up to the lamp. Then she stood it on the top step, facing the street, where a place card goes.", sfx: 'set-down' }
        ] },
        { t: "(Leave it. Write a new one.)", then: [
          { n: "Solar tore a page out of her notebook and folded it so it would stand, and wrote the name on it, properly, and under it, because a place card ought to say where: *top step.*" },
          { n: "Hanne put the two cards side by side in the lid of the case. The wrong one and the right one." },
          { s: 'hanne', f: 'neutral', t: "I'll keep both. One for what it was like. One for what it's like." }
        ] }
      ] }
    ] },
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { s: 'hanne', f: 'neutral', t: "Sit up. Straight. No, like you're proud of something. There." },
      { n: "The viola came down over Solar's left shoulder from behind and settled under her chin. It was lighter than she'd thought and warmer, the wood still holding the heat of somebody's neck. It smelled of pine and old velvet." },
      { n: "Then the bow: Hanne's right arm along hers, the splint cold against her wrist, the blue strip between them, two hands on one stick of wood because neither of them could have held it properly alone." },
      // CG: eqx-one-note — on the steps of Iwatodai station at night under one lamp: Solar sitting on the second step in her winter uniform and coat with a viola under her chin, and Hanne behind her on the top step in the blue coat and a green blanket, reaching round to guide the bow, her splinted hand over Solar's on the bow and a strip of blue cloth round her wrist; Hanne's face is hidden behind Solar's head and her own falling hair (EQUINOX-ART-TODO 108A).
      { cg: 'eqx-one-note' },
      { s: 'hanne', f: 'neutral', t: "Don't press. Let it be heavy by itself. Now pull." },
      { n: "The sound was terrible. It came out of the instrument and straight into her jawbone, a long raw scrape with a note somewhere inside it, the way there's a voice somewhere inside a shout." },
      { choose: [
        { t: "(Hold it anyway. As long as the bow lasts.)", then: [
          { n: "She held it. It shook and she held it, and somewhere past the middle of the bow the scrape went out of it and there was only the note, low, level, not going anywhere." },
          { s: 'hanne', f: 'neutral', t: "{.There..}" },
          { n: "Very quietly, against the back of her head." },
          { s: 'hanne', f: 'neutral', t: "That's a door, held still. You're holding one. Can you feel how much it wants to swing?" }
        ] },
        { t: "That's the worst thing I've ever heard.", then: [
          { s: 'hanne', f: 'neutral', t: "It's the second worst. I played the worst one in the autumn, on this step, with you watching." },
          { n: "Her arm didn't move away." },
          { s: 'hanne', f: 'neutral', t: "Again. From the heel. Everybody's first one sounds like a gate." }
        ] }
      ] },
      { cg: null },
      { n: "Afterward there was a red line on the pad of Solar's first finger, where the thin string had been. Hanne looked at it under the lamp and didn't say sorry. She looked, if anything, a little proud." }
    ] },
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'night', scene: [
      { bg: 'eqx-station-steps-night' },
      { s: 'hanne', f: 'neutral', t: "I took the eight-fourteen this morning." },
      { n: "She said it to her can of tea. She'd been waiting to say it, Solar thought, since before the lamp came on." },
      { s: 'hanne', f: 'neutral', t: "As a passenger. I paid. Somebody left coins by the rail and I counted them out and I bought a ticket from the machine like a person." },
      { s: 'hanne', f: 'neutral', t: "I rode it to the far side of the island and I walked to the hall. They rehearse at nine. They still rehearse at nine." },
      { s: 'solar', f: 'surprised', t: "Did you go in?" },
      { s: 'hanne', f: 'neutral', t: "No. I stood in the lane at the side, where the fire door is, and I listened through the wall. They were doing the slow movement." },
      { s: 'hanne', f: 'neutral', t: "There's somebody new in my chair. She comes in late on the second entry, every time, exactly where I used to." },
      { choose: [
        { t: "How did it sound? Without you.", then: [
          { s: 'hanne', f: 'neutral', t: "Fine. It sounded fine. That's what I went to find out." },
          { n: "She turned the can round in her two good fingers." },
          { s: 'hanne', f: 'neutral', t: "I thought it would hurt more that it was fine. It was a relief." },
          { s: 'hanne', f: 'neutral', t: "If it had fallen apart without me I'd have had to believe I'd mattered there, and I never did. I mattered on a step. I'd rather know which." }
        ] },
        { t: "(Don't ask. Move up beside her.)", then: [
          { n: "Solar moved up onto the top step. Hanne made room, and shared the blanket without being asked, which was new, and went on.", sfx: 'cloth' },
          { s: 'hanne', f: 'neutral', t: "I came back on the nine-forty. I got off here. {.I knew which stop was mine..} I didn't have to think about it." }
        ] }
      ] },
      { n: "She played the late entry afterward. One note, a beat behind where it should have come. Then she played it on time, and looked at the bow as if it had done that on its own." }
    ] },
    { place: 'Iwatodai Station · Steps', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-station-steps-night' },
      { n: "There was a child on the steps. Four or five, in a puffed coat, standing two steps below the top one with her head tipped right back, staring at the viola with her mouth open. Her mother was at the bottom with a pushchair and a phone, saying *come on* to nobody in particular." },
      { n: "Hanne had stopped playing. She was holding very still, as she'd once asked Solar to hold still. Her eyes kept going to the mother, to see when she'd look up, and what her face would do." },
      { s: 'steps-girl', t: "What is it?" },
      { s: 'hanne', f: 'neutral', t: "A viola." },
      { n: "Her voice came out hoarse." },
      { s: 'hanne', f: 'neutral', t: "It's like a violin that's caught a cold." },
      { n: "The mother looked up. Solar watched it happen: the eyes finding the top step, the blue coat, the splint. The beat where a story about a bridge could have crossed her face. It didn't. She looked at Hanne as a mother looks at anyone her child is bothering." },
      { s: 'steps-mother', t: "Sorry! She asks everybody everything." },
      { choose: [
        { t: "Play her something.", then: [
          { n: "Hanne played the lullaby. Three up, two down, a long one, and on, down to the end that settled. The child listened with her whole body." },
          { s: 'steps-girl', t: "Again." },
          { n: "Her mother laughed and came up and got her, right up, to the top step." },
          { s: 'steps-mother', t: "Thank you." },
          { n: "She said it to Hanne's face, and took the child down by the hand. Hanne watched them all the way to the corner." },
          { s: 'hanne', f: 'neutral', t: "She said thank you.{|} To me." },
          { s: 'hanne', f: 'neutral', t: "She had to come up five steps to get her, and she came up all five." }
        ] },
        { t: "(Say nothing. Let Hanne do it.)", then: [
          { s: 'hanne', f: 'neutral', t: "Do you want to touch it?" },
          { n: "She held the viola out, low, on her knee. The child put one finger on the thick string and pushed, and it hummed, and she snatched the finger back and looked at it, amazed, as if it had been the finger." },
          { n: "Her mother came up for her. All five steps." },
          { s: 'steps-mother', t: "Say thank you to the lady." },
          { n: "The child did, and they went. Hanne sat for a long time with the string still faintly going under her thumb." }
        ] }
      ] },
      { s: 'hanne', f: 'neutral', t: "Forty thousand and two. And then six. And then one who was four." },
      { n: "She didn't finish the sum. She didn't seem to need to." }
    ] }
  ]
});

/* Dec 23 2026 (Kat: deepen the thinnest links): the step, away from the step. Seven everyday-life moments (FEMC_GAME_DAILY_LIFE;
   core.js dailyFits; each once, in its window), for a save that found her. She has no phone, so these stand where another
   link's texts would. Gates: eqx-hanne-found plus the rank flag or event each needs; the pre-September ones end before 9/23;
   the winter ones keep company in sight (Mitsuru's rule from 12/21). No one who can die is named after their date.
   [INVENTED — confirm]: the four bars hummed from memory; the rinsed can left on the step in the mornings; the second rice
   ball; the level note heard from the dorm in December; the hot can left on the empty step over the holidays; Hanni's
   replacement blanket. Speakers: hanni (never dies); shinjiro in the rice-ball moment (10/1-10/20, before 10/23: alive on
   every route). */
(() => {
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  const moment = (id, after, until, slot, place, bg, music, scene, more) => DL.push({ id, slot, after, until, flags: ['eqx-hanne-found'],
    label: 'The step', place, time: slot === 'early' ? 'Morning' : slot === 'late' ? 'Late' : 'Evening', bg, music, scene, ...more });
  moment('eqx-hanne-m-drawer', '7/12', '8/10', 'late', 'Iwatodai Dorm · Her Room', 'solar-dormroom-night', 'night', [
    { n: "She took the sheet out from inside the cover of her math book and looked at it under the desk lamp. Four bars in pencil. Five lines, a scatter of dots with tails, an arc over the last one. It might as well have been a map of somewhere with no names on it.", sfx: 'book-open' },
    { n: "She couldn't read it. But she'd heard it, or something that went the same way, from one step behind her, and she found that if she put her finger on the first dot and didn't think, her mouth knew roughly where to go. Up. Up a little more. A turn. Then the last one, under the arc." },
    { n: "Hold it as long as you like. She held it until her breath ran out, very quietly, so nobody in the hall would hear, and then sat with the paper flat under her hand, oddly out of breath, as if she'd carried something up a flight of stairs for somebody." }
  ], { flags: ['eqx-hanne-found', 'eqx-hanne-bars'] });
  moment('eqx-hanne-m-longer', '8/18', '9/6', 'late', 'Iwatodai Dorm · Roof', 'iwatodaidorm-roof-night', 'mystery', [
    { n: "*More hour, more night, more room. A long table, with everyone at it. Don't you want that. You of all people.*" },
    { n: "She'd read it on a station step and she was still reading it on the roof at eleven, with the town laid out under her and the bridge a thin string of lights across the dark water." },
    { n: "The trouble was that she did want it. She had three of everything and one of herself." },
    { n: "A table long enough for all of them, with nobody left on any platform, was the exact shape of the thing she lay awake for. Somebody had found that out about her and written it on music paper in a small kind slanting hand." },
    { n: "It was the kindness that frightened her. Hanne hadn't thought of that table on her own. Somebody had described it to her first, gently, over supper, and watched her face while they did." }
  ], { flags: ['eqx-hanne-found', 'eqx-hanne-confessed'], noFlags: ['eqx-hanne-ten'] });
  moment('eqx-hanne-m-morning', '9/1', '9/20', 'early', 'Iwatodai Station · Steps', 'iwatodai-station', 'city', [
    { n: "In the morning the steps belonged to everyone else. Blazers and briefcases, the eight-fourteen crowd going up, and Solar going up with them, late, with toast in her hand." },
    { n: "She looked, the way she always looked now. The top step, at the side, against the wall. Nobody. A dry patch the shape of a case that the street cleaner's hose had gone carefully round. And standing in the middle of it, upright, an empty can of barley tea, rinsed, with the ring-pull bent back into place." },
    { n: "People stepped round it. Nobody picked it up. A station attendant with a litter grabber came along the top step, took a wrapper from one side of it and a cigarette end from the other, and left the can where it was, as if it had been put there by somebody with the authority to put things." },
    { n: "She left it too. It was the only proof she'd ever seen, by daylight, that the evenings happened." }
  ], { flags: ['eqx-hanne-found', 'eqx-hanne-tea'], schoolOnly: true });
  moment('eqx-hanne-m-riceball', '10/1', '10/20', 'evening', 'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen-night', 'tender', [
    { n: "She made two. Salmon, because there was salmon. She pressed them the way she'd been shown, wet hands, three turns, and wrapped the second one in film and then in a clean cloth, and put it in her coat pocket where it would stay warm against her side.", sfx: 'cloth' },
    { s: 'shinjiro', f: 'neutral', t: "Salt goes on your hands. Not in the rice." },
    { n: "He said it from the stove without turning round, and slid the dish of salt down the counter with two fingers, and went back to his pot." },
    { n: "He didn't ask who the second one was for. Nobody in the kitchen did. In a house this full, an extra of anything explained itself." },
    { n: "She'd made it small. Small enough to hold in a thumb and one finger. She hadn't decided to do that; her hands had done it, and she stood at the counter for a moment looking at them, thinking that this was how you found out you'd started to keep somebody." },
    { n: "Not in anything you said. In the size you made the rice." }
  ], { events: ['eqx-pencil'] });
  moment('eqx-hanne-m-level', '12/1', '12/19', 'late', 'Iwatodai Dorm · Her Room', 'solar-dormroom-night', 'night', [
    { n: "It came in through the gap at the top of the window, from the direction of the station. One note. Low, and long, and level, drawn out until it ought to have run out of bow and then, after a breath, drawn again." },
    { n: "She lay and listened. In the summer that sound had gone up toward the top of a tune and turned away, and every night it had turned away the night had been a little longer for it. This one went nowhere. It sat on the dark like a hand laid flat on a table." },
    { n: "Four fingers, a strip of coat lining and a knot. That was all there was between the town and something very wide. It was not much. It was a woman nobody had looked at for a year, sitting on a station step in December, refusing to play a tune." },
    { n: "Solar pulled the blanket up and slept under the note as if it were a roof.", sfx: 'cloth' }
  ], { ranks: { unknown: 8 } });
  moment('eqx-hanne-m-empty', '12/26', '1/7', 'evening', 'Iwatodai Station · Steps', 'eqx-station-steps-winter', 'night', [
    { n: "The step was empty again. It had been empty for a week. The lamp buzzed over a crust of old snow and nothing, and the vending machine at the bottom glowed for nobody, and Solar stood on the second step from the top with a hot can going cold in each hand." },
    { n: "Across the road a runner went past in a gray jacket, not fast, and didn't look over, in the careful way of somebody who had been asked a long time ago not to look over. He slowed at the corner. He was still at the corner when she turned round." },
    { n: "She put one can on the top step, at the side, against the wall, where the dry patch would have been if there'd been anyone to keep it dry.", sfx: 'set-down' },
    { s: 'solar', f: 'sad', t: "Hanne." },
    { n: "She said it to the street. Nothing went up instead of down." },
    { n: "In the morning the can was gone. That could have been anyone. She decided who it had been, and went on deciding it every evening until the step had someone on it again." }
  ], { ranks: { unknown: 8 }, ranksBelow: { unknown: 9 } });
  moment('eqx-hanne-m-blanket', '2/21', '3/3', 'evening', 'Iwatodai Dorm · Lounge', 'iwatodaidorm-livingroom-night-winter', 'tender', [
    { n: "There was a new blanket on the back of the lounge couch. Orange. A truly unfortunate orange, with a fringe." },
    { s: 'hanni', f: 'neutral', t: "Don't. I know. It was the only one left and I bought it with my own money." },
    { s: 'hanni', f: 'happy', t: "The green one lives at the station now. I said I wasn't taking it back and I'm not. She had it over her head yesterday like a tent. I'm not walking up to a person in a tent and asking for a blanket." },
    { n: "Solar sat down under the orange one. It was scratchy and it smelled of the shop. Half a town away, on a top step, the green one was round somebody's shoulders with eleven months of this lounge in it: the television, the dog, everybody's dinners." },
    { s: 'hanni', f: 'neutral', t: "...Does she like it? You'd know. Tell me she likes it. I'll buy her an orange one too if she doesn't. As a threat." },
    { s: 'solar', f: 'happy', t: "She folds it every night. Corners together, like it's a flag. Then she puts it straight back on." },
    { s: 'hanni', f: 'happy', t: "...Okay. Yeah. That's a yes. She can't have the orange one, then. The orange one's mine now. I've decided I like it." }
  ], { ranks: { unknown: 10 } });
})();
