/* Persona 3: Equinox · Junpei Iori · I The Magician. Link data (femc-equinox-game.html). Format: link fields in
   assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1–6 (from 4/13; his home is the lounge couch on Sunday, Tuesday, Thursday and Saturday evenings). Ranks
   7–10 still to write. Shape: the stub fields from assets/femc/equinox/data/links.js (this file wins over the stub).
   Solstice's ranks are shared memory here (consommé chips, the April ball, the highlight reel, "I didn't get a later");
   nothing reads Solstice link standing. What happened to him last November stays his: he never names her.
   Flags this file sets: eqx-junpei-latch (rank 1: Solar gets him to latch his window in the red). Nothing reads it yet.
   Rank 2 (after 5/1, after his three quiet days): reads eqx-junpei-latch. Sets nothing.
   Rank 3 (after 6/6, the lounge and the dorm street at dusk; branches on eqx-last-grain, eqx-hunted, eqx-aigis-arai)
   records his ask: tally asks.junpei (+ cakes / choose). Sets nothing else.
   Written Nov 16 (ranks 4–6). Speaker without a portrait: mriori (his father; Solstice's `dad`, renamed so it can't clash).
     Rank 4 (after 7/4, 'rain delay'; the lounge in a storm, the power out): the house's card game, his ask's aftermath
       (ifChoice asks.junpei: yes = he does the grid twice a night; no = quieter; choose = a THEIRS column in other people's
       hands, Akihiko's entry reads asks.akihiko), the landline ringing in the dark (rain, nobody), the Ioris not on the grid.
       Sets eqx-junpei-dad (Solar gets his father put on the grid; two options set it).
     Rank 5 (after 8/3, 'three hundred and twenty'; the lounge, the riverside ball park, the walk home): throwing with his
       father again, who doesn't remember Solar (townspeople forget Solstice); Mrs. Oka's crane tin on the bench and her
       supper invitation. Reads eqx-junpei-dad, eqx-last-grain (always played by then). Sets one of eqx-junpei-dad-oka
       (Solar said go) / eqx-junpei-dad-dorm (invited him to the dorm instead) / eqx-junpei-dad-his (his to decide).
     Rank 6 (after 10/3, 'under the clock'; the lounge, the green line with Mr. Kim, the dorm roof in the red): the grid with
       the three mothers' empty boxes and the bridge's three names; riding with Solar's HOAX father to check a station clock
       (Act IV 10/2); his window on the Doorstep (his ask floor: flag eqx-floor-junpei, always set). Branches on eqx-1122
       (mothers back), eqx-1023 + dead.shinjiro (the ninth bowl), ifBefore 10/26 (where the fathers live). Sets
       eqx-junpei-window-mark (Solar writes the floor in his book), eqx-junpei-told-garden (she tells him what she saw in
       Mrs. Oka's garden on 10/2; only offered before eqx-1122).
   Written Nov 16 (round 3): ranks 7–8 (ranks 1–8 now written; 9–10 still to write).
     Rank 7 (after 11/4, 'bad tea'; the lounge, a side street off the Strip outside the church-basement meeting hall at
       nine, the dorm street, the lounge): the Thursday-style rounds (eleven men in September, seven now; four eat at the
       river house). dead.shinjiro: Ken cleans the stove, Junpei makes Sunday curry off Shinjiro's index card; alive:
       Shinjiro teaching Ken. Branches on rank 5's flags: eqx-junpei-dad-oka = Mr. Iori doesn't come out; he walks up from
       the river sober, rosy, fed, in a hand-knitted scarf, with a tin, humming the lullaby, and offers Junpei a room at her
       house (sets eqx-iori-supper: he has said yes to her, a likely 1/20 kept; optional eqx-iori-sunday if Solar invites
       him to the dorm); otherwise Mr. Iori comes up the stairs (dad-dorm: he's been to Sunday curry; else: he went to her
       once in August and walked out, "I know what it sounds like") and offers Junpei the blue room at his flat after
       graduation. Sets eqx-junpei-room-go / eqx-junpei-room-his (non-oka paths). Mrs. Arai's lamp off nine days (ambiguous).
     Rank 8 (after 12/11, 'one line open'; the empty couch, his room, the riverside ball park in the first snow, the lounge):
       pays off rank 6's "if the couch is just a couch". The grid's dead (dead.shinjiro, dead.aigis "ask me first" / alive,
       Edogawa ticked the morning he was found). ifChoice asks.junpei (yes = the grid three times a night; no; choose = the
       THEIRS column). The window floor: the girl looked at him and smiled, "room on the sill"; he took his foot off the
       drainpipe because Akihiko was counting on the comms, "I picked the dumb hand." The 2/18 seed: what to yell; option
       sets eqx-junpei-her-call ("IT'S HER CALL" inside the book's back cover). FINAL BET OF THE SEASON: EVERYBODY MAKES IT
       TO MARCH; Solar bets eqx-junpei-bet-all / eqx-junpei-bet-him; the house leaves its own line "IORI:" open (the §14
       3/1 betting book). His ask of Solar ("promise me the couch in March"): eqx-junpei-promise (tally cakes +1, an
       advance tick) / eqx-junpei-promise-mine (tally choose +1). ifEvent eqx-1221: he walks round the river street. He
       leaves the reel vol. 2 on her desk ("hold this for me till March").
   Speakers: ken (rank 8).
   Ranks 9–10 written (Nov 20, round 5; ranks 1–10 now written): 9 'the fetch' (after 1/8), 10 'the house plays a hand' (MAX, after 2/5, before 2/18) and two afterMax. Details in the comments above each. [INVENTED]: since 12/22, on the eqx-iori-supper path, Mr. Iori walks to the empty boarding house at six and sits at the floured long table smiling at a rice cake nobody set, by an oil lamp nobody owns; Junpei fetches him nightly and fitted a second bolt; the Iori flat over a shuttered noodle shop by the station and its blue room (painted in January, 478 days sober); reel volume three (green); the father's glove strap "He'll want it back"; Junpei's "up or down" house survey; Taejoon smiles at a ballgame tape. Sets eqx-junpei-fetch / -blue, eqx-junpei-catch / -ball-his. CG comment: eqx-house-plays; BG comment: eqx-iori-flat-blue-room. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'junpei', name: 'Junpei Iori', short: 'Junpei', arcana: 'Magician', numeral: 'I', from: 'Persona 3', kind: 'sees',
  romance: null, starts: '4/8', lodging: 'dorm',
  home: { area: 'dorm', spot: 'Lounge', slot: 'evening', days: [0, 2, 4, 6],
          hint: 'Evenings on Sunday, Tuesday, Thursday and Saturday, on the lounge couch nearest the TV.' },
  approach: "Junpei has claimed the couch nearest the TV with the full length of his body, a bag of chips balanced on his chest, a spiral notebook open on his knee and a baseball game on with the sound down, and he's yelling at it anyway.",
  cast: { mriori: 'Mr. Iori', ken: 'Ken' },
  ranks: [
    { after: '4/13', title: '1: volume two', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-spring' },
      { n: "The lounge at eight in the evening had never in its life held this many people, and by some unspoken law they had all agreed to be somewhere else for an hour: Hanni and Hyein upstairs doing something with a hair iron that smelled faintly of burning, Yunjin out walking Koromaru, Haechan in the laundry room with his recorder, Akihiko on a run he'd described as short in a voice nobody believed, Mitsuru out on Group business with a folder under each arm. It left the couch nearest the TV, and the couch nearest the TV had Junpei on it, lengthwise, in a hoodie, with a bag of chips on his chest and a spiral notebook propped on one knee." },
      { n: "The Giants were losing on the TV with the sound off. He was yelling at them anyway, in a hoarse undertone, as if the volume being down meant they could only hear him if he whispered." },
      { s: 'junpei', f: 'happy', t: "{^Sol!^} Sit. Sit, sit. You're bench guy. You're on the bench. This is a two-person bench." },
      { s: 'solar', f: 'neutral', t: "You're lying on all of it." },
      { s: 'junpei', f: 'neutral', t: "Yeah, and I'm gonna move my legs, watch. Watch this. Magic." },
      { n: "He moved his legs. She sat. He put his feet in her lap almost immediately, in socks with a hole at the big toe, and she pushed them off, and he put them back, and she let him, because it was April, and he was Junpei, and there was a year in it." },
      { n: "He held the bag out without looking. Consommé. Of course it was.", sfx: 'bag' },
      { choose: [
        { t: "(Take exactly one chip.)", notes: 3, then: [
          { n: "She took exactly one. He watched her take it out of the corner of his eye, and when she ate it his whole face did something complicated and pleased and private, and he looked very hard at the Giants." },
          { s: 'junpei', f: 'happy', t: "One chip. *Sacred.* Some things don't change, man. Some things are eternal." }
        ] },
        { t: "(Take the whole bag.)", notes: 2, then: [
          { s: 'junpei', f: 'surprised', t: "Hey! Hey. Who *are* you. Who's this. Last year you ate one chip like it was a communion wafer." },
          { s: 'solar', f: 'happy', t: "Last year I didn't know if I liked them." },
          { s: 'junpei', f: 'happy', t: "...Okay, that's fair, that's actually so fair, give it back though." }
        ] },
        { t: "Still consommé.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Still consommé. I'm a man of principle. A man of, like, two principles. This is one of them." }
        ] }
      ] },
      { n: "The notebook on his knee wasn't the betting book. The betting book lived in the kitchen drawer now under the takeout menus, where Mitsuru had confiscated it on the eighth and he'd un-confiscated it on the ninth. This one was new, ordinary, school issue, a blue cover not yet soft at the corners, and on the front in his big careless capitals it said HIGHLIGHT REEL, and under that, smaller, VOL. 2." },
      { s: 'junpei', f: 'neutral', t: "So. Real talk. Not a bit." },
      { s: 'junpei', f: 'serious', t: "The reel. Volume one. The director's cut. Where'd it go?" },
      { choose: [
        { t: "I don't know.", notes: 3, then: [
          { n: "It was the truth, and she hadn't known it was the truth until she said it. She'd had it. She remembered holding it, the soft blue cover against her chest on a cold roof. And then she remembered a lot of other things, three lives' worth, and in none of them could she find the moment she'd put it down." }
        ] },
        { t: "It's in another year. Like Akihiko's stopwatch.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "...Yeah. That's what I figured. I just wanted somebody to say it out loud so I could be sad about it like a normal person." }
        ] },
        { t: "(Shake your head.)", notes: 2, then: [
          { n: "She shook her head. He watched her do it and nodded, slowly, the way you nod at a pitch you saw coming and swung at anyway." }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "That's okay. That's cool. It did its job, right? You read it on the train or wherever. You remembered stuff." },
      { s: 'junpei', f: 'happy', t: "So. Volume two. Same rules. I'm doing the remembering. The bad takes go in too. That's the director's cut, baby." },
      { s: 'junpei', f: 'neutral', t: "You wanna hear the first one? It's short. I'm not, like, a writer. I'm a guy with a pen." },
      { n: "He didn't wait for an answer. He held the notebook up at arm's length like a man reading a proclamation from a balcony and cleared his throat." },
      { n: "*April 7. Two in the morning. Everybody in the lounge. Seventeen people and a dog. Mitsuru-senpai counted us out loud like a teacher on a field trip and her voice went weird on the last number and she pretended it didn't. Nobody said anything. Sol had Koromaru's head in her lap and she was looking at all of us like she was trying to memorize us. Same, dude. Same.*" },
      { n: "He lowered the notebook. He was red to the ears and pretending not to be." },
      { choose: [
        { t: "Junpei. That's good.", notes: 3, then: [
          { s: 'junpei', f: 'flustered', t: "It's not *good*, it's a *record*, it's for *posterity*, don't make it a thing." },
          { s: 'junpei', f: 'happy', t: "...It's kinda good, right? The 'same, dude' part. I was really proud of the 'same, dude' part." }
        ] },
        { t: "What's the second one?", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Breakfast. The egg thing. Haechan's save. I gave it a four out of ten. Jihoon gave it a ten. Jihoon was being sarcastic. I was being *accurate*." }
        ] },
        { t: "(Hold your hand out for the pen.)", notes: 2, then: [
          { s: 'junpei', f: 'surprised', t: "Whoa, whoa. No. No guest directors. That's how you lose creative control." },
          { n: "He gave her the pen anyway, a second later, and she wrote one line under his, small, and he read it upside down and went very quiet and took the pen back and didn't say anything else about guest directors.", sfx: 'scratch' }
        ] }
      ] },
      { n: "On the TV somebody hit into a double play. Junpei didn't yell. He watched the replay with the sound off, the ball skipping across the dirt in slow motion and the runner going down, and turned a page in the notebook, and Solar saw that the back half of it had been turned into something else." },
      { n: "A grid. Ruled by hand, crooked, with a ruler that had slipped. Names down the side, all of them, the whole dorm, the guesthouse, Shinjiro at the bottom in a box of his own. Dates across the top. And in every square, every morning since the eighth, a small, careful tick." },
      { s: 'junpei', f: 'flustered', t: "Okay, don't look at that part. That's not the reel. That's, uh. Admin." },
      { s: 'solar', f: 'neutral', t: "You're taking roll." },
      { s: 'junpei', f: 'serious', t: "...Every morning. At breakfast. I just look round the table and do it in my head and then I come up here and do it on paper so it's, like, official. Mitsuru-senpai does it at two a.m. I do it at seven. Between us we got the clock covered." },
      { s: 'junpei', f: 'serious', t: "I didn't get a later, last year. You know that. That's the only part I ever said. So this year I'm just gonna, like. Check. Every morning. That everybody got one." },
      { choose: [
        { t: "(Put your hand on the grid. On all the ticks.)", notes: 3, then: [
          { n: "She put her hand flat on the page, over the names and the little crooked ticks, the way you'd put your hand on a dog's side to feel it breathe. Junpei looked at her hand there for a long moment and swallowed and looked back at the Giants." },
          { s: 'junpei', f: 'sad', t: "...Yeah. Yeah. That's all of 'em. I counted this morning. They're all there." }
        ] },
        { t: "Put yourself on it.", notes: 3, then: [
          { s: 'junpei', f: 'surprised', t: "Huh?" },
          { s: 'solar', f: 'serious', t: "You're not on the list. Everyone's on it but you." },
          { n: "He looked. He hadn't noticed. She watched him not have noticed, and then notice, and the joke he reached for didn't come, and he wrote *Junpei* at the very bottom, under Shinjiro, smaller than the rest, and ticked it, hard, and didn't look at her.", sfx: 'scratch' }
        ] },
        { t: "That's a lot to carry every morning.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Nah. It's a notebook. It weighs like nothing. I carry way heavier stuff. I carry Ken's homework sometimes." }
        ] }
      ] },
      { n: "Upstairs something thumped, and Hyein shrieked and then laughed, and Hanni said something sharp about hair irons, and the house settled again. Junpei listened to all of it with his head tipped back on the arm of the couch, the way you'd listen to rain on a roof you'd fixed yourself." },
      { s: 'junpei', f: 'neutral', t: "Can I tell you a dumb thing? Not reel stuff. Like, off the record." },
      { s: 'junpei', f: 'sad', t: "Everybody came back. Right? Everybody who held on. They just, like. Came. You, and Haechan, and all your guys, and the girls, and Yunjin-san who's honestly a little scary. Through a hole in the dark. Because they held on." },
      { s: 'junpei', f: 'sad', t: "So I've been sleeping with my window unlatched." },
      { n: "He said it to the ceiling. Lightly. In his joke voice. It wasn't a joke and they both heard it not be one." },
      { s: 'junpei', f: 'sad', t: "Somebody I knew. She never used doors. Like, ever. She'd just be on the windowsill, all of a sudden, drawing. It used to scare the crap out of me." },
      { s: 'junpei', f: 'neutral', t: "And Hanni's rule is doors. Nobody opens a door in the red. It doesn't say anything about windows. I checked. I read it like four times. It's a really specific rule." },
      { s: 'junpei', f: 'sad', t: "I know it's stupid. I know she's not— I know. I just keep thinking, if people can come back. If holding on's enough. Then I held on really hard, man. I held on so hard." },
      { n: "The red would come in four hours. It came in through every window in this house like water rising in a glass, and it would come through his, unlatched, onto a floor where a boy in a hoodie lay awake with his eyes on the sill, waiting for someone to be sitting on it, drawing. Solar felt that go down her back, a single cold line, the way she'd felt the knocks." },
      { choose: [
        { t: "Latch it tonight. For me.", notes: 3, flag: 'eqx-junpei-latch', then: [
          { s: 'junpei', f: 'sad', t: "...For you." },
          { s: 'junpei', f: 'neutral', t: "Okay. Yeah. Okay. For you. That's a good loophole. If it's for you it's not, like, me giving up." },
          { n: "He went upstairs right then, in the middle of the inning, and she heard his window, the old sash catching and then the latch going over with a small hard click, and he came back down and lay on the couch again with his feet in her lap and didn't say anything for a long time, and she didn't make him.", sfx: 'latch' }
        ] },
        { t: "It's not stupid to hope.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "Yeah. I know. That's what makes it so bad. If it was stupid I could stop." },
          { n: "He didn't say he'd latch it. She didn't ask him to. Later, going up to bed, she passed his door, and it was open a crack, and the room beyond it was dark, and the window was a pale rectangle at the end of it with the curtain moving very slightly in a draft that shouldn't have been there." }
        ] },
        { t: "(Don't say anything. Stay on the bench.)", notes: 2, then: [
          { n: "She stayed on the bench. She didn't say anything. After a while he bumped her knee with his foot, once, the thank-you he still couldn't get his mouth around, and turned the sound on the TV up two notches, just enough to have something to listen to that wasn't the window." }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "And hey. While we're off the record." },
      { s: 'junpei', f: 'neutral', t: "Aki-senpai's being weird. You noticed? He keeps not saying stuff. Like, starting to say stuff and then swallowing it. He did it at breakfast like three times. He looks like a guy holding in a sneeze." },
      { s: 'junpei', f: 'happy', t: "Somebody's gonna have to say it for him one of these days. Whatever it is. Loud. I'm just putting it out there. I've got a loud voice. It's a resource." },
      { n: "On the TV the Giants came back in the ninth, with the sound up now, and Junpei sat bolt upright and yelled so loud that Mitsuru, coming in at the front door at that exact second, stopped in the hall with her keys in her hand and said *Iori* in a voice like a dropped tray, and he said sorry, senpai, sorry, but *look*, and she looked, and for once in her life she didn't tell him to turn it down." },
      { n: "Before bed he wrote something in the reel, quickly, with his arm curled round the page like a kid in an exam. Solar didn't see what. She saw him write the date. She saw him tick the grid, all the way down, every name, and close the book, and hold it shut for a second on his knee with both hands, the way you'd hold a door shut against wind.", sfx: 'scratch' }
    ] },
    { after: '5/1', title: '2: season two', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-spring' },
      { n: "He was back on the couch. That was the first thing, and for a second it was the only thing, and Solar stood in the lounge doorway and let herself have it: Junpei, lengthwise, hoodie, socks with the hole at the big toe, a bag of consommé chips on his chest, the Giants on with the sound off. As if the couch had been holding his shape for three days and had simply let him back into it." },
      { n: "He'd been in his room since the twenty-ninth. He'd come down for meals and eaten them and gone back up, and he'd said *thanks* and *night* and *yeah* and nothing else, not one joke, not one bit, for three days, and the house had gone so quiet without him that Hanni had started humming in the kitchen just to have a sound in it. Tonight the TV was on. Tonight he was yelling at it again, in the hoarse undertone, and if it was a little too loud, a little too quick, nobody in the house was going to say so." },
      { s: 'junpei', f: 'happy', t: "{^Sol!^} Bench. You're on the bench. The bench has been empty, man. The bench has been in a dark place." },
      { choose: [
        { t: "(Sit. Let him put his feet in your lap.)", notes: 3, then: [
          { n: "She sat. His feet arrived in her lap before she'd finished sitting, and she left them there, and he let out a breath through his nose that he probably thought she didn't hear, long and slow, like air going out of a tire you'd been driving on flat for days.", sfx: 'soft' }
        ] },
        { t: "Welcome back.", notes: 3, then: [
          { s: 'junpei', f: 'neutral', t: "...I didn't go anywhere. I was upstairs. I was, like, eleven meters away." },
          { s: 'junpei', f: 'sad', t: "Thanks though. Yeah. Thanks." }
        ] },
        { t: "Who's winning?", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "Nobody. That's baseball. Nobody wins, everybody suffers, and then there's another game tomorrow. It's beautiful. It's the most honest sport." }
        ] }
      ] },
      { n: "On his knee was not the blue notebook. It was the other one, the one that lived in the kitchen drawer under the takeout menus, its cover gone soft and furry at the corners, and on the front in marker, with a lot of underlining, *WHO GETS CAUGHT FIRST: SEASON TWO.*" },
      { s: 'junpei', f: 'happy', t: "So. Business. The book's back open. I'm taking bets. I'm extending a line of credit, because nobody here has any yen, because nobody here gets paid till the Group says so, because half of you showed up with nothing but the clothes you woke up in." },
      { s: 'junpei', f: 'neutral', t: "Current odds. Hanni, caught sleeping in the hallway by somebody who isn't us. Two to one. Haechan and you, caught on the roof by Mitsuru-senpai. Evens. Jihoon and Jungwon both caught standing outside the guesthouse at the same time pretending they're just getting air. That one's eight to one, but only because it's already happened twice and I'm being nice." },
      { choose: [
        { t: "Put me down for Hanni. She'll get caught by Aigis.", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "Aigis doesn't count! Aigis knows everything! You can't get caught by a lighthouse!" },
          { n: "He wrote it down anyway. *Sol, 50 yen (imaginary), Hanni by Aigis.* He drew a small lighthouse next to it.", sfx: 'scratch' }
        ] },
        { t: "Take me and Haechan off the board.", notes: 3, then: [
          { s: 'junpei', f: 'flustered', t: "Whoa. Whoa! Why? Is there something to *catch*? Is there information? Do you have insider information? That's illegal, that's insider trading—" },
          { s: 'solar', f: 'flustered', t: "Junpei." },
          { s: 'junpei', f: 'happy', t: "Evens to three to two. Odds just moved. I'm a professional, Sol. I read the market." }
        ] },
        { t: "What are your odds on you?", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Me? Who'd catch me? Doing what? I'm on a couch. The couch is very well documented." },
          { s: 'junpei', f: 'sad', t: "...I'm not on the board. I'm the house. The house doesn't bet on itself. That's like, rule one." }
        ] }
      ] },
      { n: "He turned the page. Past the odds, past three pages of stupid bets in five different people's handwriting, to the back, where the grid was. The roll call. Names down the side, dates across the top, a tick in every square.", sfx: 'page' },
      { n: "He'd moved it out of the reel and into the betting book. Solar didn't ask why. She could see why. The reel was for keeping. The betting book was for things that might come out either way." },
      { n: "At the bottom of the guesthouse names, under Cherry, in pencil, in his big careless capitals gone small and careful, somebody had added a line. *TANABE-SAN (NIGHT GUY).* There was a tick on the twenty-fifth. A tick on the twenty-sixth. The twenty-seventh. The twenty-eighth." },
      { n: "The square for the twenty-ninth was empty. So was the thirtieth. So was every square after. A row of empty squares at the end of the ticks, and the eraser marks round the edge of the first one, where somebody had tried to rub the whole line out, and stopped, and left it gray and smudged and still there." }, // Dec 13 2026 (Kat's answers) (rank 2 can play after 5/1)
      { s: 'junpei', f: 'sad', t: "He made Jihoon rice balls. Every night at eight. I was over there a bunch. He made me one too, on the twenty-fifth, 'cause I was standing there looking at Jihoon's like a dog. Salmon. It was really good." },
      { s: 'junpei', f: 'sad', t: "So I put him on. You know. I put everybody on. I figured, he's there every night, he counts." },
      { s: 'junpei', f: 'serious', t: "And I can't take him off. I tried. I can't tick him either. I just look at it every morning. Three boxes." },
      { choose: [
        { t: "(Take the pencil. Draw a small line through the boxes. Gently.)", notes: 3, then: [
          { n: "She took the pencil out of his fingers and drew a line through the three empty squares, thin, careful, not a cross-out, just a line, the way you'd mark a page in a hymn book. Junpei watched her do it. He didn't stop her.", sfx: 'scratch' },
          { s: 'junpei', f: 'sad', t: "...Yeah. Okay. That's the right thing. That's better than the eraser. You can still read his name." }
        ] },
        { t: "Leave it. You don't have to do anything with it.", notes: 3, then: [
          { s: 'junpei', f: 'sad', t: "Yeah? I can just. Leave it?" },
          { s: 'solar', f: 'happy', t: "You can just leave it." },
          { n: "He nodded, slowly, at the page. Something in his jaw let go a notch. He put his thumb over the three boxes, flat, and kept it there a moment, the way you'd put your hand on somebody's shoulder at a funeral when you didn't know them well enough for more." }
        ] },
        { t: "It's not your fault, Junpei.", notes: 2, then: [
          { s: 'junpei', f: 'serious', t: "I know. I was with Aigis at the guesthouse all night. We had the lobby. We had every door. I heard it knock on his. I heard him not answer. Then I heard him not answer some more." },
          { s: 'junpei', f: 'sad', t: "I know it's not my fault. That's the thing about knowing stuff. It doesn't, like. Help." }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "Okay. Can I show you a thing. Upstairs. It's dumb. It's gonna sound dumb." },
      { place: 'Iwatodai Dorm · Junpei\'s Room', time: 'Evening', bg: 'eqx-junpei-room-night', soft: true },
      // BG: junpei-room-night — a messy boy's dorm room at night lit by one desk lamp: baseball posters, a cap on the bedpost, clothes on a chair, a sash window at the end with its curtain pushed aside.
      { n: "His room smelled of deodorant and old socks and the chips, and it was exactly as messy as she'd have bet, clothes on the chair and a cap on the bedpost and a baseball poster coming unstuck at one corner. The desk lamp was on. The curtain at the end of the room was pushed all the way aside and tied back with what looked like a shoelace, so the window was bare." },
      { n: "He didn't turn the big light on. He went to the window and stood beside it and pointed, not at the glass, but at a place on it, about where a face would be if someone stood outside." },
      { s: 'junpei', f: 'serious', t: "The twenty-eighth. I was at the guesthouse. Mitsuru-senpai sent me. So my room was empty all night. {!Nobody in here.!}" },
      { s: 'junpei', f: 'serious', t: "I came back the next day at noon. After. And I came up here and I just wanted to lie down, and I saw it." },
      { n: "On the outside of the glass, at knuckle height, there were two marks. Small. Round. Soft-edged, the size of a fingertip, a little pale, as if someone had touched the window with a hand that wasn't quite clean. Side by side. A finger's width apart. The kind of marks you'd leave if you'd stood at a window and knocked. Twice. Politely.", sfx: 'glitch' },
      { n: "They were on the outside. The window was on the third floor. There was nothing under it but a straight drop to the yard and a drainpipe that wouldn't have held a cat." },
      { ifFlag: 'eqx-junpei-latch', then: [
        { s: 'junpei', f: 'sad', t: "I latched it. For you. Remember? I said if it was for you, it wasn't me giving up. It was latched. All night. It was latched when I got back." },
        { s: 'junpei', f: 'serious', t: "So something stood out there, three floors up, and knocked on my window. Twice. And the window was latched. And it went away." },
        { s: 'junpei', f: 'sad', t: "And I keep thinking. If it hadn't been latched. If I'd been here. If it had said a name." },
        { n: "He didn't say which name. He never did. He looked at the two marks with an expression Solar had seen on him once before, last year, at the end of November, and had hoped never to see again." } // Dec 13 2026 (review) (Solstice is last year; Nov 2009 is months ago)
      ], else: [
        { s: 'junpei', f: 'serious', t: "It was open. I left it open. I left it open every night, like I told you. It was open all night on the twenty-eighth with nobody in here." },
        { s: 'junpei', f: 'serious', t: "And something stood out there, three floors up, and knocked. On the glass. Of an open window. Twice." },
        { s: 'junpei', f: 'sad', t: "Who does that, Sol? Who knocks on a window that's open? It could've just come in. Nothing was stopping it. It stood there and knocked like it was waiting to be asked." },
        { n: "He looked at the two marks for a long moment. Then he reached past them and pulled the sash down, hard, and turned the latch over, and the small hard click of it went through the room like something breaking.", sfx: 'latch' },
        { s: 'junpei', f: 'sad', t: "...She never knocked. Ever. She'd have just been on the sill. That's how I know it wasn't her. That's the only way I know." }
      ] },
      { choose: [
        { t: "(Put your hand flat on the inside of the glass, over the marks.)", notes: 3, then: [
          { n: "She put her palm flat on the inside of the glass, over the two marks. The window was cold. Colder than the evening. Cold the way the dorm's front-door handle had been cold, and under her palm, for a second, it felt as if the glass were very slightly warmer at those two points than everywhere else, the way a seat is warm when somebody's just got up from it." },
          { n: "She took her hand away. Junpei was watching her, and he didn't ask what she'd felt, and she didn't tell him." }
        ] },
        { t: "We should clean them off.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "I know. I keep going to. I got the cloth and everything. It's on the desk." },
          { s: 'junpei', f: 'sad', t: "I just. It's like the boxes. If I clean it off, it's like it didn't happen, and then I'm the only one who knows it did. I'd rather it was on the window. At least the window knows." }
        ] },
        { t: "Show Mitsuru. Show Aigis.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Aigis already saw. She came in, looked at it for, like, one minute, wrote something in her notebook and left. Didn't say a word. That was so much worse than if she'd said something." }
        ] }
      ] },
      { n: "He sat down on the end of his bed. The springs complained. He put his elbows on his knees and looked at the floor between his socks.", sfx: 'creak' },
      { s: 'junpei', f: 'neutral', t: "Can I say a dumb thing? Off the record?" },
      { s: 'junpei', f: 'sad', t: "Every morning I do the grid. And every morning it's full. Everybody. Two buildings full of people. You. Aki-senpai and Shinji-senpai both alive, in the same town. Haechan, who I like now, which is weird. All your guys from your other lives. All here." },
      { s: 'junpei', f: 'sad', t: "And I think. Why would anybody go anywhere. Like, ever. What if nobody had to. What if the grid could just stay full." },
      { n: "He said it to the floor, softly, the way you'd say a wish you were embarrassed to have, and it went into the room and sat there between them, warm, and reasonable, and it was the most reasonable thing anyone had said all week, and the back of Solar's neck went cold anyway, the single line, nape to spine." },
      { choose: [
        { t: "It's a nice idea.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Right? It's a really nice idea. That's what I keep thinking. It's so nice." },
          { n: "He smiled at the floor. It was a real smile. That was the worst part of it, she'd think later. It was completely real." }
        ] },
        { t: "People get to go, Junpei. That's theirs.", notes: 3, then: [
          { s: 'junpei', f: 'sad', t: "...Yeah. Yeah, I know. I'm not saying lock the doors. I'm just saying I'd like a later where nobody has to take a later somewhere else." },
          { s: 'junpei', f: 'neutral', t: "That's dumb. I said it was dumb. Strike it from the record." }
        ] },
        { t: "(Don't answer. Sit down next to him.)", notes: 2, then: [
          { n: "She sat down on the bed beside him. The springs complained again. He leaned, a little, until his shoulder was against hers, and they sat there in the lamplight with the two marks on the dark window at the end of the room like a pair of eyes that had been painted on and forgotten.", sfx: 'soft' }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "Aki-senpai, though. That's my other off-the-record." },
      { s: 'junpei', f: 'serious', t: "Last night I came down for water at like one, after the red, and he was on the stairs. Just sitting. And his hand was on the banister, the taped one, and it was closed. Like, closed closed. On the rail." },
      { s: 'junpei', f: 'neutral', t: "He couldn't open it. He was just sitting there looking at it like it was somebody else's. So I sat down and did it for him. One finger at a time. He let me. Neither of us said anything." },
      { s: 'junpei', f: 'happy', t: "Then he said if I told anyone he'd put me through the wall. So. Off the record. You didn't hear it from me. You heard it from, like, {.a ghost.}." },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-spring', soft: true },
      { n: "Back downstairs the Giants had lost. He didn't yell about it. He sat on the couch with the reel on his knee and wrote in it, quickly, curled over the page, and this time he tipped the notebook so she could read it if she wanted to, which was the same as asking her to." },
      { n: "*May. Back on the couch. Sol on the bench. Odds are holding. Grid full except one. Not erasing it.*" }, // Dec 13 2026 (Kat's answers) (rank 2 can play after 5/1)
      { n: "And under that, smaller, after a pause in which she watched the pen hover and the joke not come, and come, and go again." },
      { n: "*Note to self. Windows are doors.*" },
      { n: "He closed the book. He held it shut on his knee with both hands. Then he got up and went into the kitchen and she heard the drawer open, the takeout menus, and the betting book go back underneath them, and the drawer shut, and him stand there a second in the kitchen in the dark, not moving, before he came back and turned the sound on the TV up for the post-game, loud, louder than he needed, all the way through to the red.", sfx: 'book-close' }
    ] },
    { after: '6/6', title: '3: the rounds', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-summer' },
      { n: "The lounge had gone damp the way the whole town had gone damp, the wet heat of early summer sitting in the cushions and the curtains and the pages of every magazine on the coffee table, so that they curled up at the corners in a way that made them look like they were trying to leave. The ceiling fan turned. It didn't help. It moved the warm air from one side of the room to the other and back again, very patiently, like someone stirring a pot that would never boil." },
      { n: "Junpei was on the couch. Of course he was. But he wasn't lying down, and that was the first thing she noticed; he was sitting up, hunched forward with his elbows on his knees, and the betting book was open on the coffee table in front of him, and beside it, held open with the TV remote, was a second notebook she'd never seen, cheap, green, with a cartoon frog on the cover." },
      { s: 'junpei', f: 'happy', t: "Sol. Perfect. Perfect timing. Sit. I need a witness. I need, like, an auditor." },
      { choose: [
        { t: "An auditor for what?", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "For the books, man. Plural. I've got books now. I'm a guy with books." }
        ] },
        { t: "(Sit down and put your feet in his lap for once.)", notes: 3, then: [
          { s: 'junpei', f: 'surprised', t: "Whoa. Whoa! Role reversal! Is this— are we doing a bit? Is this a bit?" },
          { n: "She left her feet where they were. He looked down at them, at her socks, which had no holes in them, and then up at her, and his whole face went soft and stupid for a second before he got it back under control." },
          { s: 'junpei', f: 'happy', t: "...Okay. Okay, this is fine. This is a fair trade. I'll allow it." }
        ] },
        { t: "Is that a frog?", notes: 2, then: [
          { s: 'junpei', f: 'flustered', t: "It was the last one at the konbini, okay? It was the frog or a notebook with a horse on it that said BELIEVE. I'm not a BELIEVE guy. I'm a frog guy, apparently." }
        ] }
      ] },
      { n: "The roll-call grid in the back of the betting book had grown. Shinjiro wasn't in a box at the bottom anymore. He'd been moved up, rewritten into the dorm names between Mitsuru and Yukari in fat capitals that had been gone over twice, and in every square since the twenty-ninth of May there was a tick, and beside the first one, small, Junpei had drawn a frying pan." },
      { s: 'junpei', f: 'happy', t: "Look at that. Look at that column. That's a full column. Every day. Shinji-senpai at the stove at six-thirty and me at the table at seven going tick, tick, tick, tick, like a— like a guy at a train station with a clicker." },
      { s: 'junpei', f: 'neutral', t: "But that's the old book. That's the house. The new book's the town." },
      { n: "He opened the frog notebook. Inside, ruled in the same slipping, crooked way, was another grid, and the names down the side of this one weren't names at all, mostly. *HAGAKURE GUY (OLD).* *KONBINI NIGHT GUY (RED HAIR).* *LADY W/ THE DOG AT THE STATION (POODLE?).* *HAYASHI-SAN (PIER) (WAVED AT ME ONCE).* *BLUE ROOF, 3RD HOUSE DOWN.*", sfx: 'book-open' },
      { n: "The squares were ticked. Not every one. Here and there one was empty, and someone had written *rained, didn't go* in the margin beside it, apologetically, as if the notebook might mind." },
      { ifEvent: 'eqx-last-grain', then: [
        { n: "The list went on for two pages now. She could see where it had started, in June, a short neat column of five, and where it had changed, all at once, on the twenty-seventh of July, into something longer and faster and less careful, names crammed in sideways up the margins, as if he'd sat down one morning and tried to write down every single face he'd ever seen in Iwatodai before he could forget one." },
        { n: "At the very bottom of the betting book's grid, under the guesthouse names, was the one she'd known would be there. *Suemitsu.* Written in pen. Crossed out in pen, one hard line. And then, beside the crossing-out, in pencil, smaller, as if he'd come back later and felt bad: *(sorry)*." },
        { s: 'junpei', f: 'sad', t: "He wasn't ours. I said that, right? At breakfast. I said it like it meant something. Like if he'd been on the list I'd have— I don't know. Noticed. Done a thing." },
        { s: 'junpei', f: 'serious', t: "So now everybody's on the list. That's the new rule. If I see you twice, you're on. I don't care if I know your name." }
      ], else: [
        { s: 'junpei', f: 'neutral', t: "It's the rounds. I do 'em on the way back from school. It takes like twenty minutes if the light at the station's nice to me." },
        { s: 'junpei', f: 'sad', t: "I just kept thinking about Tanabe-san. How he was only on the list four days. How I only put him on because he gave me a rice ball. Like, what about everybody who never gave me a rice ball? They count too. They're just not on paper." }
      ] },
      { n: "He tapped the last name on the first page with his pen. *BLUE ROOF, 3RD HOUSE DOWN.*", sfx: 'tap' },
      { s: 'junpei', f: 'neutral', t: "You wanna come? On the rounds? It's not far. It's the last one. I didn't get to it today, 'cause Ken needed help with his fractions and fractions are a nightmare, honestly, I don't know how they're legal." },
      { ifEvent: 'eqx-hunted', then: [
        { s: 'junpei', f: 'happy', t: "And we're two. Two's legal. Mitsuru-senpai can't say anything. I'll even sign the rota. Look. J plus S. That's a box." }
      ] },
      { place: 'Iwatodai · The Dorm Street', time: 'Evening', bg: 'eqx-iwatodai-dorm-street-dusk', music: 'tender', soft: true },
      // BG: iwatodai-dorm-street-dusk — a quiet residential slope at dusk, small houses with tiled roofs and potted plants, telephone wires, streetlights just coming on, one house near the bottom with a blue roof.
      { n: "The street outside was still warm from the day, the asphalt giving it back up through the soles of her shoes, and the sky over the river was the color of weak tea going dark at the edges. Somewhere a TV was on with the window open, a quiz show, a studio audience laughing at something every eleven seconds, like a tide." },
      { n: "Junpei walked the way he always walked, too loose, hands jammed in his hoodie pocket, but he looked at every house. She'd never seen him do that. He looked at every gate and every window and every bicycle chained to every drainpipe, quickly, the way you'd glance at a clock, and she understood after the third house that he was checking. That this was what the rounds were. A boy walking down a street, making sure it was still there." },
      { n: "The third house at the bottom of the hill had a blue tiled roof gone pale with years of sun, and a nameplate by the gate that said ARAI in brass worn soft at the edges, and a step crowded with potted plants, geraniums and something tall and herby and a single tomato plant tied to a chopstick with string." },
      { n: "On the step, in the middle of the plants, there was a saucer. White, with a blue rim. On the saucer there was a rice cake, round and pale and perfect, dusted with something fine and white that caught the streetlight just coming on." },
      { ifFlag: 'eqx-aigis-arai', then: [
        { n: "She'd stood at this gate before, with Aigis, in the spring, and said something to the woman behind that curtain about not leaving things on the step. The woman had listened, and nodded, and thanked her very kindly. The saucer was still here. It had been here every night since. Nobody had ever been able to tell Mrs. Arai anything she didn't already want to know." }
      ] },
      { n: "Solar stopped. Junpei didn't. He walked right up to the gate the way you'd walk up to a friend's, and leaned on it, and looked at the window to the left of the door, where a lamp was on behind a lace curtain and a small shape was moving about." },
      { s: 'junpei', f: 'neutral', t: "That's her. Arai-san. She's like a hundred. She's not, she's like seventy-something, but she moves like she's a hundred and she's not sad about it. She waters those plants twice a day. She gave me a tomato once. It was a bad tomato. I ate it in front of her and said it was the best tomato of my life." },
      { n: "The shape in the window saw them. The curtain moved aside, and a small old woman in a cardigan looked out, and saw Junpei at her gate, and lifted her hand, and waved, the way you'd wave to a grandson. Junpei waved back with his whole arm." },
      { cg: 'eqx-the-rounds' },
      { n: "Then he took the frog notebook out of his pocket and ticked the square, there on the street, against the gatepost, carefully, and only then did his shoulders come down.", sfx: 'scratch' },
      { s: 'junpei', f: 'neutral', t: "She leaves that out every night. The rice cake. For her son. She told me. He comes home late, she said. Real late. A lady by the river told her if you leave something out, they know they're expected." },
      { s: 'junpei', f: 'sad', t: "...He's not coming home, Sol. I don't think. Nobody comes to that house. I've been past at, like, every time of day. It's just her and the plants." },
      { s: 'junpei', f: 'neutral', t: "But the saucer's always empty in the morning. Every morning. Licked clean. So something's eating it. A cat, probably. Gotta be a cat." },
      { n: "He said it lightly. He said it in the joke voice. He was looking at the saucer, though, and he didn't look away from it when he said *cat*, and she watched him not believe himself, and decide to, and put the notebook back in his pocket." },
      { choose: [
        { t: "(Take the rice cake off the saucer.)", notes: 2, then: [
          { n: "She reached over the gate. Before her fingers got there Junpei caught her wrist, not hard, and held it, and shook his head, once, and his face was very serious." },
          { s: 'junpei', f: 'serious', t: "Don't. It's hers. It's for her kid. If it's gone and she didn't see a cat, she'll think he came and didn't knock." },
          { n: "He let go. She took her hand back. The rice cake sat on its saucer between the geraniums, pale, round, patient, with the streetlight on it, and neither of them looked at it again." }
        ] },
        { t: "It could be a cat.", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "Right? Right. It's a cat. There's like a thousand cats in this town. Fat ones. Probably one of them's just really into mochi." },
          { n: "They stood there a second longer than they needed to. No cat came. The quiz show audience laughed, somewhere up the hill, at nothing." }
        ] },
        { t: "You came all the way down here to see her wave.", notes: 3, then: [
          { s: 'junpei', f: 'flustered', t: "It's on the way. Kind of. If you go the long way. Which I do." },
          { s: 'junpei', f: 'neutral', t: "...Yeah. Every day. She's the last one. If she waves, I can go home and eat." }
        ] }
      ] },
      // CG: eqx-the-rounds — dusk on a quiet residential street; a boy in a hoodie leaning on a low gate, ticking a cheap green notebook against the gatepost; a small blue-rimmed saucer among potted plants on the step; a lamp behind a lace curtain.
      { cg: null },
      { n: "Halfway back up the hill Akihiko passed them going down, running, the even flat slap of his shoes on the asphalt, and raised his taped hand without breaking stride, and Junpei raised the frog notebook back at him like a salute, and then, when Akihiko had gone round the corner, ticked him too.", sfx: 'run-concrete' },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-summer', music: 'dorm', soft: true },
      { n: "The lounge was empty when they got back, which was so rare it felt staged. Somebody had left a light on in the kitchen. Somebody had left a pot soaking in the sink, and the fan was still turning, moving the warm air around for nobody." },
      { n: "Junpei sat down on the couch with both notebooks on his knees, one on top of the other, and didn't open either of them. He sat there with his hands flat on the frog, and Solar sat down next to him, and the springs complained, and he didn't make a joke about the springs." },
      { s: 'junpei', f: 'neutral', t: "Can I tell you a thing? Not a bit. For real. Put it in the book." },
      { s: 'junpei', f: 'serious', t: "Remember what I said? About the grid staying full? I said it was dumb." }, // Dec 13 2026 (review) ('strike it' was one rank-2 choice)
      { s: 'junpei', f: 'serious', t: "I don't think it's dumb anymore. I think it's a plan." },
      { n: "He said it carefully, the way he'd say something he'd practiced in the shower. He wasn't looking at her. He was looking at the TV, which was off, at his own reflection in the black glass of it, a boy on a couch with notebooks on his knees and a girl beside him, small and dark and very still." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'junpei', f: 'serious', t: "Nobody leaves. That's it. That's the whole plan. You don't go back. Haechan doesn't go back. Your guys don't go back. The girls, the new ones, they don't go back. Everybody just stays, and I've got the books, and every morning I go tick, tick, tick, tick, and every square's got a tick in it, forever. No more empty boxes. No more crossing out." },
      { s: 'junpei', f: 'sad', t: "I'm good at holding on, Sol. I'm really good at it. Ask anybody. I held on to a window for a year." },
      { s: 'junpei', f: 'neutral', t: "So just— call it for me. You've got the good eye. Everybody, every box, forever. Good bet or bad bet? If you say it's a lock, I'll stop feeling weird about it and ride it all the way." },
      { n: "The fan turned. In the black glass of the TV, the girl beside him hadn't moved. The house was so quiet she could hear the pot in the kitchen sink tick as it cooled, and the dog, somewhere down the hall, turn over in his sleep against the front door with a long sigh, and her own heart, which had started going faster at the word *forever* and hadn't asked her permission." },
      { choose: [
        { t: "It's a lock. Hold on to all of it, every box.", notes: 3, tally: { cakes: 1, 'asks.junpei': 'yes' }, then: [
          { n: "He breathed out. It went on a long time, like a tire going flat that he'd been driving on for months, and he grinned, the real one, the one that took up his whole face and made him look about twelve." }, // Dec 13 2026 (review) (couch breath was one rank-2 choice; month pin)
          { s: 'junpei', f: 'happy', t: "...Yeah? Yeah. Okay. {^Okay!^} Then that's the plan. That's official. That's in the book." },
          { n: "He opened the betting book to the grid and took his pen and drew, very carefully, along the top row past the last date, past the edge of the page, an arrow, and off the edge of the paper onto the coffee table in a faint blue line he'd get yelled at for in the morning. Then he looked at it, pleased, and put his feet in her lap, and turned the TV on, loud.", sfx: 'click' }
        ] },
        { t: "You can't hold on to everybody, Junpei.", notes: 2, tally: { 'asks.junpei': 'no' }, then: [
          { s: 'junpei', f: 'sad', t: "...Yeah. I know." },
          { s: 'junpei', f: 'neutral', t: "I'm gonna anyway, though. Just so you know. You can be right and I can do it anyway. That's allowed. That's like my whole thing." },
          { n: "He said it cheerfully. He turned the TV on. He didn't put his feet in her lap. He sat with both notebooks held shut on his knees through a whole inning, and when somebody struck out he didn't yell, and she sat beside him and couldn't think of a single thing to say that wouldn't make it worse." }
        ] },
        { t: "Who stays on it is theirs to say. Mine too. Yours too.", notes: 2, tally: { choose: 1, 'asks.junpei': 'choose' }, then: [
          { s: 'junpei', f: 'surprised', t: "...Huh?" },
          { s: 'solar', f: 'serious', t: "It's not your grid to fill. It's not mine to promise you. Everybody on it gets to decide for themselves." },
          { n: "He looked at her for a long moment. Then he looked down at the notebooks, at all the names, and she watched him try to do it, try to hold the idea in his hands, every single person on two books deciding something without him, and watched it be heavy." },
          { s: 'junpei', f: 'sad', t: "...Theirs. Yeah. That's— man. That's a lot of people deciding stuff. I don't get a vote? I'm the guy with the books." },
          { s: 'solar', f: 'happy', t: "You get one. Yours." },
          { s: 'junpei', f: 'neutral', t: "...One. Okay. One's not nothing. One's like, a tick." },
          { n: "It wasn't what he'd wanted. She could see that, all over him. He didn't put his feet in her lap. But after a while he leaned, a little, until his shoulder was against hers, and stayed there, and turned the TV on low, and didn't pick up the pen at all.", sfx: 'click' }
        ] }
      ] },
      { n: "Before bed he did what he always did. He opened the betting book on his knee and the frog notebook beside it, and went down every name on both of them in the lamp light, his lips moving, the way kids say a prayer they learned before they knew what the words meant." },
      { n: "She went up the stairs. On the landing she stopped and looked back down over the banister, the way you'd look back at a house from the end of a street, and he was still there on the couch with both books shut, holding them closed on his knee with both hands, the way you'd hold a door shut against wind.", sfx: 'steps-wood' },
      { n: "In the morning, coming down early, she passed the kitchen and saw him at the table at seven sharp with his pen, and heard it, under the clink of Shinjiro's pan: tick, tick, tick, tick. All the way down. Every name. And then a pause, a long one, in which she didn't hear the pen at all.", sfx: 'pot' },
      { n: "And then, very softly, the last one." }
    ] },
    { after: '7/4', title: '4: rain delay', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-rain' },
      { n: "The Giants were rained out. The TV said so with a long shot of a tarp over an infield, black and shining, men in raincoats standing around the edges of it with their hands in their pockets like mourners, and the announcers filling the time with the voices of men who'd been told to keep talking until somebody stopped them. Outside it was raining on Iwatodai the same way, hard, straight down, the kind of July rain that hit the street so hard it bounced, and the gutters along the dorm's front step were running like little rivers, and the whole lounge smelled of wet umbrellas and the consommé chips open on the coffee table." },
      { n: "Junpei had a deck of cards. He'd cleared the coffee table for it, magazines on the floor, remote on the arm of the couch, and he was dealing, with a flourish he'd clearly practiced in a mirror, to Ken, who was sitting cross-legged on the rug with tremendous seriousness, and to Koromaru, who was lying beside Ken with his chin on the rug and was getting dealt in out of courtesy." },
      { ifFlag: 'eqx-bd-junpei-bet', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "His shirt pocket was buttoned. It always was now. Solar knew what was in it, one coin, hers, off the counter at Hagakure on his birthday, and she'd watched him at the vending machine last week go through every other pocket he owned for change and come up ten yen short and leave that one buttoned." }
      ] },
      { s: 'junpei', f: 'happy', t: "Sol! Pull up a rug. Blackjack. Iori rules. Chips are chips. Like, the actual chips. One chip, one bet. You eat what you win." },
      { s: 'junpei', f: 'neutral', t: "Ken's up four. Koromaru's down six, but he's got heart." },
      { n: "She sat down on the rug. He dealt her in. He dealt Ken, and Koromaru, and her, and then turned up his own card and played the house, hit on sixteen, stood on seventeen, paid out in consommé chips from the bag with the flat professional calm of a man at a real table in a real city, and she watched him do it for three hands before she noticed he never once played a hand of his own." },
      { choose: [
        { t: "Deal yourself in.", notes: 3, then: [
          { s: 'junpei', f: 'neutral', t: "Can't. I'm the house." },
          { s: 'solar', f: 'neutral', t: "The house plays every hand." },
          { s: 'junpei', f: 'flustered', t: "The house plays *for* the house. That's different. The house doesn't have, like, hopes. The house just pays out." },
          { n: "He said it lightly, and shuffled, and the cards made the sound cards make in the hands of somebody who'd grown up around them, and she watched his face not do anything at all." }
        ] },
        { t: "(Bet the whole pile on one hand.)", notes: 2, then: [
          { s: 'junpei', f: 'surprised', t: "Whoa. *Whoa.* Sol. That's twenty-two chips. That's a whole economy." },
          { n: "She won. He paid out the twenty-two chips one at a time, counting them out loud onto her knee, and then sat back and looked at her with something on his face that wasn't quite admiration and wasn't quite fear.", sfx: 'coins' },
          { s: 'junpei', f: 'neutral', t: "...Don't do that again. I mean it's fine. It's chips. Just. Don't be the kind of person who does that. I've seen that guy. He's not fun at the end." }
        ] },
        { t: "(Feed Koromaru his winnings.)", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "He's down six! You can't feed a guy who's down six! That's enabling!" },
          { n: "Koromaru ate the chip. Ken looked scandalized. Junpei laughed so hard he dropped the deck, and it went everywhere, under the couch, under the coffee table, a jack of spades face up on Koromaru's back, and for a minute nobody did anything but laugh." }
        ] }
      ] },
      { ifChoice: { 'asks.junpei': 'yes' }, then: [
        { n: "He looked tired. It came and went, under the jokes, the way the TV picture came and went in the storm. There were blue shadows under his eyes she hadn't seen in April." },
        { s: 'junpei', f: 'neutral', t: "I do the grid twice now. That's all. Seven in the morning and then again after the red. Just to be sure. Mitsuru-senpai does two a.m., I do one-oh-five. Like a— like an encore." },
        { s: 'junpei', f: 'happy', t: "Sleep's overrated. You said hold on to all of it. I'm holding on to all of it. It's the plan, baby. It's in the book." },
        { n: "He grinned. The arrow he'd drawn off the edge of the betting book was still on the coffee table under the cards, faint blue, a line going nowhere, past the end of the paper. Somebody had tried to scrub it off with a wet cloth. It had only spread." } // Dec 13 2026 (review) (month pin)
      ], else: [
        { ifChoice: { 'asks.junpei': 'no' }, then: [
          { n: "He hadn't put his feet in her lap since the night of the frog notebook. She noticed it the way you notice a clock that's stopped, a while after it stopped. He sat at his end of the couch and dealt and was funny and didn't, and she didn't know how to ask for it back." }, // Dec 13 2026 (review) (month pin; rank 3 can play in July)
          { s: 'junpei', f: 'neutral', t: "You were right, by the way. About not holding on to everybody. You can't. I checked." },
          { s: 'junpei', f: 'neutral', t: "I'm doing it anyway. Quieter. I don't tick out loud anymore. That's my compromise. It's a pretty good compromise, honestly. Nobody's complained." }
        ], else: [
          { n: "The betting book was open on the arm of the couch at the back pages, and the grid had grown a new column. Down the right-hand side, past the last date, he'd ruled off a strip and written at the top of it in his big careless capitals *THEIRS*." },
          { n: "And in the column, beside every name, in every different hand, people had written something. Hanni, in tiny furious letters: *obviously not, idiot. (maybe.)* Ken: *I'd like to decide later, please.* Mitsuru, in fountain pen: *Pending.* Koromaru's line had a paw print in what she hoped was mud. Haechan had drawn a small moon. Shinjiro's box was blank, except that someone had very clearly pressed a pen into it hard enough to dent the page, and then not written anything." },
          { s: 'junpei', f: 'neutral', t: "I asked 'em. *You staying?* Like you said. Theirs to say. So I made 'em say it. In their own writing. So it's not me deciding what they meant." },
          { s: 'junpei', f: 'sad', t: "...It's so much worse, Sol. It's so much worse than ticks. Ticks you just do. This, you gotta read." },
          { n: "She found Akihiko's line." },
          { ifChoice: { 'asks.akihiko': 'choose' }, then: [
            { n: "*Mine. Thinking.* In his blunt square capitals, pressed hard." },
            { s: 'junpei', f: 'neutral', t: "That's the only one that made me feel better. Don't ask me why." }
          ], else: [
            { n: "*Wherever she is.* In his blunt square capitals, pressed so hard the pen had gone through." },
            { s: 'junpei', f: 'serious', t: "That's the only one I don't like. I don't know why. It's the nicest one. I just don't like it." }
          ] }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "Speaking of Aki-senpai. Off the record." },
      { n: "He picked a jar off the floor by the couch and held it up. A big glass jar of pickled plums from the kitchen, the lid screwed down so hard the metal had dented." },
      { s: 'junpei', f: 'happy', t: "I've been practicing. Opening stuff. Jars. Bottles. Stuck windows. Shinji-senpai thinks I've lost it. I can get this one open in four seconds now. Watch." },
      { n: "He got it open in four seconds. It made a sound like a gasp. Ken applauded. Junpei bowed from the waist, sitting down, and screwed the lid back on as tight as it would go, and set it on the floor beside the couch where it had been, for later.", sfx: 'set-down' },
      { s: 'junpei', f: 'neutral', t: "His hand's getting worse. You know that. Banister, railing, the strap on the monorail last week. One of these days it's gonna close on something big. I just wanna be, like. In shape." },
      { n: "As if he'd been called, the front door banged open and Akihiko came in out of the storm, soaked to the skin from a run nobody had been able to talk him out of, water running off his chin and pooling round his shoes on the hall tiles. He stood in the lounge doorway breathing hard with his gym bag over his shoulder, and his right hand was closed on the strap of it. Not holding it. Closed on it. The knuckles white, the tape gray and sodden.", sfx: 'door-open' },
      { s: 'akihiko', f: 'neutral', t: "Don't. I know. It's fine. It does this when it's cold." },
      { s: 'junpei', f: 'neutral', t: "It's summer, senpai." }, // Dec 13 2026 (Kat's answers) (rank 4 can play in August)
      { s: 'akihiko', f: 'serious', t: "It does this when it's summer, then." }, // Dec 13 2026 (Kat's answers) (rank 4 can play in August)
      { n: "He tried to shrug the bag off his shoulder and couldn't, because his hand wouldn't let go of the strap, and stood there in the doorway attached to his own luggage with an expression of enormous dignity, dripping on the floor. Ken looked at the ceiling. Koromaru looked at Akihiko with his head on one side." },
      { n: "Junpei got up. He didn't make a big thing of it. He went over in his socks with the hole at the big toe and took Akihiko's wrist in one hand like he was taking a pulse, and started on the little finger with the other, talking the whole time, loudly, about the Giants' bullpen, about the rain delay, about how the tarp guys deserved a raise, and the little finger came up off the strap, and then the next, and Akihiko stood and let him and stared at a point on the far wall with his jaw set, and nobody in the room said anything about it, and the bag hit the floor." },
      { s: 'akihiko', f: 'neutral', t: "...If you tell anyone I'll put you through the wall." },
      { s: 'junpei', f: 'happy', t: "You said that last time. The wall's still there, senpai. {.I'm starting to think you're all talk..}" },
      { n: "Akihiko looked at him for a long moment. Then he picked up his bag with his left hand and went upstairs to change, and on the third stair he stopped, without turning round, and said *thanks, Iori* to the banister, very quietly, and went on up." },
      { s: 'junpei', f: 'neutral', t: "Five seconds. I was going for four. The cold slows me down." },
      { n: "The lights went out.", sfx: 'switch' },
      { n: "Not the red. It was half past nine. Just the ordinary dark of a power line down somewhere in the storm: the TV snapping off in the middle of an announcer's word, the lamp, the kitchen, the hum of the fridge stopping so that you heard, for the first time, that it had always been humming. The rain got louder in the dark. Ken said *oh* in a small voice. Koromaru stood up." },
      { s: 'junpei', f: 'neutral', t: "It's fine. It's fine. It's just the storm. There's a flashlight in the— somewhere. In the drawer. Under the menus. Everything's under the menus." },
      { n: "He'd found it, and was clicking it, and it wasn't working, when the phone rang." },
      { n: "The landline. In the hall, on its little table by the stairs. The old phone with the cord, that nobody used except Mitsuru and the Group and, once in a while, somebody's mother. It rang the old way, an actual bell inside it, loud in the dark house with nothing else making a sound but the rain, and it went on ringing." },
      { n: "In the dark house with the rain coming down it sounded like something from another year. Nobody called the hall phone at half past nine. It rang again, and again, and Junpei got up." },
      { choose: [
        { t: "(Get there first. Pick it up yourself.)", notes: 2, then: [
          { n: "She got there first. She didn't know why she ran. She picked it up in the dark and put it to her ear and didn't say anything.", sfx: 'run-wood' },
          { n: "Rain. That was all. Rain, on the other end, very close, the sound of rain hitting something hollow, an umbrella or a car roof or the top of a head, and under it, behind it, somebody breathing very slowly through their nose, the way you breathe when you're standing still in the rain and trying not to be heard." },
          { n: "Junpei was behind her. He took the phone out of her hand. Gently, but he took it." },
          { s: 'junpei', f: 'serious', t: "...Hello? Iori. This is— hello?" }
        ] },
        { t: "(Let him get it.)", notes: 2, then: [
          { n: "He went into the hall with the dead flashlight in his hand and picked it up on the sixth ring. She stood in the lounge doorway with Ken's hand in hers and Koromaru pressed against her shins, very stiff, his ears flat." },
          { s: 'junpei', f: 'neutral', t: "Iwatodai dorm, Iori speaking. Hello?" }
        ] }
      ] },
      { n: "Nobody answered. She could hear it from where she stood. Rain on the line, very close, and under it a long patience, like somebody standing on a step." },
      { s: 'junpei', f: 'serious', t: "{....Dad?.}" },
      { n: "He said it so quietly. He said it like a question he hadn't meant to ask out loud, the way you'd say a name you'd been told never to say in the red, and then he heard himself, and his face in the dark of the hall went very still." },
      { n: "There was a click. The rain stopped, on the line. Then the ordinary dead hum of a phone with nobody on it." },
      { n: "Junpei put the receiver back in its cradle very carefully. Then he picked it up again and dialed, by feel, in the dark, a number his fingers knew without him, eleven digits; and she stood in the doorway and listened to it ring, very small, across town, in a room she'd never seen. It rang eleven times. Nobody picked up. He put it down.", sfx: 'beep' },
      { s: 'junpei', f: 'neutral', t: "...Probably the Group. Checking the lines. Mitsuru-senpai's always got somebody checking something." },
      { s: 'junpei', f: 'neutral', t: "He goes to meetings some nights. He wouldn't be home. That's fine. That's good, actually." }, // Dec 13 2026 (Kat's answers) (weekday pin)
      { n: "The flashlight came on in his hand. He looked at it, surprised, as if it had decided something without him." },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-rain', soft: true },
      { n: "Ken went up to bed with a candle, under protest, carrying it like a relay torch, Koromaru at his heels. Junpei and Solar sat on the couch in the dark with the flashlight standing on its end on the coffee table, pointing at the ceiling, a white circle up there with the shadows of the cards on the table thrown huge across it." },
      { n: "He had the betting book open on his knee. The grid. In the flashlight it was all shadows, every crooked line, every tick. She read the names down the side the way you'd read the names on a memorial: the dorm, the guesthouse, the girls, the town on its own page in the frog book. Tanabe-san with his line through him. Everybody." },
      { n: "There was no Iori on it." },
      { n: "She'd seen the grid a dozen times, and it was only now, in the dark, with the phone still ringing in her ears, that she saw who wasn't there. Nobody of his. Not one." }, // Dec 13 2026 (review) (his own name was one rank-1 choice)
      { s: 'solar', f: 'serious', t: "Your dad's not on it." },
      { s: 'junpei', f: 'neutral', t: "...Nah." },
      { n: "He didn't say anything for a while. The rain came down. He turned the flashlight with one finger, slowly, so the circle on the ceiling went round like a searchlight looking for something it had lost." },
      { s: 'junpei', f: 'neutral', t: "He's doing good. He's still going. To the meetings. Last fall he called me, like, out of nowhere, and we threw a ball in the park. You remember. You were on the bench." },
      { s: 'junpei', f: 'sad', t: "He doesn't, though. I went over in April. Once. After all this. And I said, hey, remember my leader, the girl on the bench, last fall? And he looked at me like I'd said something in another language. He said *what girl, Junpei.* Not mean. Just. {_What girl._}" },
      { s: 'junpei', f: 'sad', t: "Everybody in town's like that. The konbini guy. Hagakure. They know me. They don't know you. They don't know the whole year happened with you in it. It's like somebody went through it with an eraser and only did your parts." },
      { s: 'junpei', f: 'serious', t: "So I didn't put him on. 'Cause if he's on, I gotta tick him. And to tick him I gotta see him. And if I go and see him and he's— if he's had a drink. Or if he looks at me like he looked at me about you. I don't wanna have to put a line through my own dad, Sol. I just don't. So he's not on." },
      { n: "The flashlight went round. The cards on the table threw their shadows up and round and up. Somewhere a gutter overflowed with a sound like a tap left running." },
      { choose: [
        { t: "Put him on.", notes: 3, flag: 'eqx-junpei-dad', then: [
          { s: 'junpei', f: 'surprised', t: "...Huh?" },
          { s: 'solar', f: 'serious', t: "You put everybody on. That's the rule. You see someone twice, they're on. You've seen him more than twice." },
          { n: "He looked at her for a long time in the flashlight. Then he found the pen, by feel, and wrote, at the very bottom of the page, under his own name, very small, *IORI (DAD)*. He didn't tick it. He drew the box and left it empty, and then, after a second, put a tiny question mark in the corner of it, the way you'd write a note to yourself to call somebody back.", sfx: 'scratch' }
        ] },
        { t: "(Take the pen. Write *IORI* at the bottom yourself, in pencil, so it can come off.)", notes: 3, flag: 'eqx-junpei-dad', then: [
          { n: "She took the pencil out of the spiral, not the pen, and wrote it herself, at the very bottom, under his name: *IORI*. Light. So it could come off. She held the book so he could see it was pencil." },
          { n: "He looked at it for a long time. He didn't rub it out. He took the pencil out of her fingers and, under her letters, very small, in his own hand, wrote *(DAD)*." },
          { s: 'junpei', f: 'sad', t: "...Cheater. That's insider trading. You know my rules too good." }
        ] },
        { t: "That's yours to decide.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Yeah. Yeah, I know. Everything's mine to decide lately. I'm so tired of things being mine." },
          { n: "He closed the book. He didn't write anything. But he left the pen lying on top of it, uncapped, pointing at the bottom of the cover, and when she came down in the morning it was still there, and the cap was still off, and the ink had dried at the tip." }
        ] }
      ] },
      { n: "The lights came back on at a quarter to eleven, all at once, the fridge first, then the lamp, then the TV in the middle of a word, an announcer saying *—postponed until tomorrow*, the tarp, the infield, the men standing round it in the rain.", sfx: 'switch' },
      { n: "Junpei looked at the TV for a long time with the book closed on his knee." },
      { s: 'junpei', f: 'neutral', t: "Postponed till tomorrow. Rain delay. That's what they call it. You don't lose the game. You just play it some other day." },
      { s: 'junpei', f: 'happy', t: "...That's a good rule. Baseball's got good rules. I've always said that. Nobody listens." },
      { n: "Before bed he wrote in the reel. He tipped it so she could read it, which was the same as asking." },
      { n: "*Rained out. Power out. Phone rang. Nobody. Maybe somebody. Ken's up nine chips. Koromaru's down seven. Sol's on the bench.*" }, // Dec 13 2026 (Kat's answers) (rank 4 can play in August)
      { n: "And under that, after a long pause in which the pen didn't move, smaller:" },
      { n: "*Rain delay. Not a loss.*" }
    ] },
    { after: '8/3', title: '5: three hundred and twenty', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-summer' },
      { n: "It was still light at seven. That was August: the light hung on and on over the river in long sticky bands of orange, as if it didn't know how to leave either, and the heat lay in the dorm like a dog that wouldn't get off the couch, and nobody had been able to eat much since the wake. Shinjiro had made cold noodles three nights running. Ken had eaten them. Nobody else had managed more than half." },
      { n: "Junpei was in the lounge doorway with his jacket on. A thin summer jacket, in this heat, as if it were armor, and under his arm a brown leather glove gone soft and dark at the pocket, and she knew it before he said anything. She'd seen him stand in a doorway exactly like this before, in October, in another year, with that glove." },
      { ifFlag: 'eqx-bday-gift-junpei', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "The laminated pass was in her wallet behind her student card, *ONE (1) FREE PASS · THE BOOK · VALID FOR ANY ONE BET*, still unused. About once a week Junpei asked, very casually, whether she'd used it yet, and she'd started to suspect he was keeping his own list of the bets he hoped she'd cancel." }
      ] },
      { s: 'junpei', f: 'neutral', t: "Hey. You busy? You're not busy. You're on the couch. You're, like, the opposite of busy." },
      { s: 'junpei', f: 'neutral', t: "...You wanna be bench guy? Again? It's fine if you don't. It's fine. It's just. Nobody alone after dark. Mitsuru-senpai's rule. Two's legal." },
      { ifFlag: 'eqx-junpei-dad', then: [
        { s: 'junpei', f: 'sad', t: "He's on the grid now. You put him on. And every morning I go tick, tick, tick, and I get to the bottom, and there's his box with a question mark in it, and I tick it without seeing him. Every day. That's cheating. That's the one thing the grid can't be." },
        { s: 'junpei', f: 'neutral', t: "So I called him. Yesterday. From the hall. He picked up on the second ring. I said, wanna throw? And he went real quiet, and then he said, *yeah, Junpei. Yeah.*" }
      ], else: [
        { s: 'junpei', f: 'neutral', t: "He called. My old man. Yesterday. On the hall phone. A real call, with a person on it this time. He asked did I wanna throw." },
        { s: 'junpei', f: 'sad', t: "And I keep thinking about Suemitsu. How you think you got all the time in the world, and then somebody's sitting at a table, and. So I said yes. And then I panicked and came and found you." }
      ] },
      { choose: [
        { t: "I'll be on the bench.", notes: 3, then: [
          { s: 'junpei', f: 'happy', t: "Bench guy. Okay. {.Bench guy..}" },
          { n: "He said it twice more under his breath on the way out of the door, *bench guy, bench guy*, like a charm. He'd done that last year too. He didn't know he had." }
        ] },
        { t: "What if he's been drinking?", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Then we leave. You and me. That's why you're coming. I didn't wanna have to decide that by myself." },
          { n: "He'd said that last year too, word for word. He didn't know that either. She didn't tell him." }
        ] },
        { t: "(Get up and get your shoes.)", notes: 3, then: [
          { n: "She got up and got her shoes. He watched her tie them on the step with an expression like a man watching a lifeboat get lowered, and when she stood up he didn't say anything, just bumped her shoulder with his on the way out of the door, once, the thank-you he still couldn't get his mouth round.", sfx: 'cloth' }
        ] }
      ] },
      { place: 'Iwatodai · Riverside Ball Park', time: 'Evening', bg: 'eqx-riverside-ballpark', music: 'tender', soft: true },
      // BG: eqx-riverside-ballpark — a small scrubby park at the end of a river path at summer dusk: a chain-link backstop, a patch of worn dirt, one tall light on a pole just coming on with moths round it, the river and the far bank's apartment lights beyond.
      { n: "The park at the end of the river path was exactly as small and scrubby as she remembered: a backstop, a patch of worn dirt, one tall light on a pole that buzzed when it came on. It had been October last time, cold, leaves in the gutters. Now the dirt was baked pale and cracked, and the grass round it had gone to seed and stood up to her knees, and the light came on at half past seven with a sound like a held breath and a cloud of moths already waiting for it." },
      { n: "His father was under the light. Thinner. A windbreaker in August, the same one, washed even more. The same glove tucked under the same arm. He was standing exactly where he'd stood last fall, and when he saw them coming he took his hands out of his pockets the same way, like a man who'd been caught at something and didn't know where to put them, and Solar's whole body remembered it before she did: the cold bench, the bad first pitch, the buzz of this light." },
      { s: 'mriori', t: "Junpei." },
      { s: 'junpei', f: 'neutral', t: "Hey, Dad." },
      { n: "His father looked past him at her. He looked at her politely and kindly and with no recognition in his face at all, and she watched Junpei watch him do it." },
      { s: 'mriori', t: "And this is— I'm sorry. Have we met? You look like somebody." },
      { s: 'junpei', f: 'neutral', t: "...This is Solar. From the dorm. She's, uh. She's my leader." },
      { s: 'mriori', t: "Your leader. Of what?" },
      { s: 'junpei', f: 'happy', t: "Of me, basically. She's the boss of me." },
      { n: "He'd said that last year too. His father laughed this time, which he hadn't last year, a short surprised laugh, and bowed to her, a little too deep, the way people bow when they're sober and very aware of it. She bowed back. She sat on the bench by the backstop, which was warm now instead of cold, warm right through her skirt from the whole day of sun, and became furniture as hard as she could." },
      // CG: eqx-junpei-ballpark — (102E, Dec 28) rank 5, the ball park
      { ifFlag: 'dead.junpei', then: [], else: [{ cg: 'eqx-junpei-ballpark' }] },
      { n: "They threw. His father walked out to the bald patch that served as a mound and wound up, slowly, his whole body remembering something halfway, and threw, and it was a better pitch than last year's first one. Junpei caught it barehanded, out of habit, and shook his hand out and swore and grinned, and threw it back, easy, and that was something.", sfx: 'thud' },
      { ifBefore: '8/10', then: [ // Dec 13 2026 (Kat's answers) (the counts are right on 8/3 only; rank 5 can play later)
        { s: 'mriori', t: "Three hundred and twenty. Today. Days. Since I— you know." },
        { s: 'junpei', f: 'neutral', t: "...Yeah? Three twenty?" },
        { s: 'mriori', t: "The group gives you a coin at a year. I've got forty-five days to go. I've got it written on the calendar by the fridge. I cross them off with a red pen like a kid waiting for summer." }
      ], else: [
        { s: 'mriori', t: "Three hundred and twenty. Give or take. Days. Since I— you know. I lose one now and then and have to go back and find it." },
        { s: 'junpei', f: 'neutral', t: "...Yeah? Three twenty?" },
        { s: 'mriori', t: "The group gives you a coin at a year. Mid-September. I've got it written on the calendar by the fridge. I cross them off with a red pen like a kid waiting for summer." }
      ] },
      { s: 'junpei', f: 'happy', t: "That's my move. The crossing-off thing. You stole my move." },
      { s: 'mriori', t: "Who do you think you got it from?" },
      { n: "Junpei didn't answer that. He threw the ball back a little too hard, and his father caught it, a little clumsily, and they both laughed, and the light buzzed, and the moths went round." },
      { n: "On the far end of the bench, beside his father's jacket, there was a tin. Solar had sat down next to it without seeing it, and then she saw it, and couldn't stop seeing it." },
      { n: "A flat round tin. Painted cranes on the lid, white on a faded red. A dent in the side." },
      { n: "When they stopped to drink from the fountain by the gate, his father came and sat down on the bench beside it, mopping his face with a handkerchief, and saw her looking." },
      { s: 'mriori', t: "Oh, those. You want one? Go on. They're very good. I don't eat sweets much." },
      { s: 'mriori', t: "A lady brought them. To the hall where we have the meetings. Thursday. Stood at the door with them, didn't come in. Runs a boarding house by the river, she said. Does suppers. She said she'd heard there were some men in that church basement drinking bad tea every week and she thought somebody ought to feed them properly." },
      { s: 'mriori', t: "Nice woman. Gloves on, in this heat. Asked would I not rather come and sit at a proper table one of these Thursdays instead of a folding chair. Said she'd keep a place. Said one night off wouldn't hurt." },
      { n: "Junpei had come back from the fountain. He was standing behind his father with the ball in his hand. He'd gone white under the sunburn. He didn't say anything. She'd never seen him not say anything so loudly." },
      { s: 'mriori', t: "I said maybe. I said next week, maybe. I'm not much company. But she's right, you know, it's bad tea." },
      { choose: [
        { t: "You should go. She's very kind.", notes: 2, flag: 'eqx-junpei-dad-oka', then: [
          { s: 'mriori', t: "She is, isn't she? That's what I thought. Very kind. Kind's hard to come by." },
          { n: "He smiled at her. It was a nice smile, tired, Junpei's chin under it. Behind him Junpei closed his hand round the ball so hard she heard the leather creak, and looked at her, once, a look she didn't have a name for, and then looked at the ground.", sfx: 'creak' }
        ] },
        { t: "Come to the dorm instead. Shinjiro cooks on Sundays. He'd feed you till you can't move.", notes: 3, flag: 'eqx-junpei-dad-dorm', then: [
          { s: 'mriori', t: "Oh, I couldn't. A dormitory? I'd be in the way." },
          { s: 'junpei', f: 'neutral', t: "You wouldn't be in the way. Everybody's in the way. It's like thirty people and a dog. One more guy, nobody's even gonna notice." },
          { s: 'junpei', f: 'flustered', t: "...I mean, I'd notice. Shinji-senpai makes this curry. You'd— it's good. It's real good. You don't have to." },
          { n: "His father looked at him for a long moment, in the buzzing light, and something went over his face and settled there." },
          { s: 'mriori', t: "...Sunday. Maybe. If you're sure." },
          { s: 'junpei', f: 'happy', t: "I'm sure. I'm, like, so sure. I'll put it in the book." }
        ] },
        { t: "That's yours to decide, Mr. Iori.", notes: 2, flag: 'eqx-junpei-dad-his', then: [
          { s: 'mriori', t: "...Yes. I suppose it is." },
          { n: "He said it with a kind of surprise, as if it hadn't occurred to him that it was. Junpei, behind him, opened his mouth. She watched him open it, and close it, and open it again, everything in him wanting to say *don't, Dad, don't go there*, and she watched him hear her, and swallow it, the whole thing, like a stone." },
          { s: 'junpei', f: 'sad', t: "...Yeah. It's yours, Dad. Just. The tea's not that bad. I'm just saying. {|}I've had worse tea." }
        ] }
      ] },
      { n: "They threw till the light was gone from the sky and there was only the light on the pole. Then his father checked his watch, and said he had a thing, and said it plainly, like a man who'd decided a long time ago not to be ashamed of where he was going. He shook Junpei's hand. He stood there holding it, like last year, like he didn't know how to give it back. Then he pulled him in by the back of the neck for one second, hard, and let go." },
      { s: 'mriori', t: "It was nice to meet you, Solar. Look after him. He talks a lot, but he doesn't say much. His mother was the same." },
      { n: "He picked up his jacket. He left the tin. He'd forgotten it, or he'd left it for them; she couldn't tell. He walked off up the river path with his glove under his arm, and didn't look back, and Junpei watched him all the way to the bend." },
      { n: "Then Junpei picked up the tin, and held it, and didn't open it." },
      { s: 'junpei', f: 'serious', t: "...She was at the meeting hall. She found him at the *meeting hall*, Sol. That's the one place. That's the one room in this whole town where everybody's already said no to something every week." },
      { s: 'junpei', f: 'sad', t: "Suemitsu said yes to supper every night since April. Every single night. I sat behind him in class. I watched him get happier. I thought it was nice." },
      { cg: null },
      { n: "He walked to the gate with the tin. There was a public bin there, green, with a swing lid. He stood over it for a long time. Then he took the roll of electrical tape out of his jacket pocket, the one he used for the knob on his window, and taped the tin's lid down, round and round, until you couldn't see the cranes, and put it in the bin, and let the lid swing shut on it, and stood there with his hand flat on the lid of the bin, holding it closed.", sfx: 'metal' },
      { n: "Something in the long grass behind the backstop moved. Just the grass. Just a breath of air off the river, finally, after the whole hot day. It went through the seed heads in a long slow line, all the way along, as if something low had walked the length of the park and stopped at the gate." },
      { n: "Junpei didn't turn round. He took his hand off the bin and put it in his pocket." },
      { s: 'junpei', f: 'neutral', t: "Let's go home. Long way. Past Arai-san's. I didn't do the rounds today." },
      { place: 'Iwatodai · The Dorm Street', time: 'Night', bg: 'eqx-dorm-street-night', music: 'mystery', soft: true },
      // BG: iwatodai-dorm-street-night — the same quiet residential slope at night in summer, small tiled-roof houses, potted plants on steps, streetlights with moths, a blue-roofed house near the bottom with a lamp on behind a lace curtain.
      { n: "The long way home went up the river path and back along the dorm street from the bottom, past the blue roof. The street was warm and dark and smelled of somebody's mosquito coil and of the geraniums on every step, and Junpei looked at every house the way he did on the rounds, quick glances, like checking a clock, and every house was there.", sfx: 'steps-concrete' }, // Dec 13 2026 (review) (month pin; rank 3 can play in July)
      { n: "Mrs. Arai was on her step. That had never happened, Junpei said under his breath; she was always behind the curtain, at night. She was sitting on the top step in a cotton summer robe with a paper fan, among her pots, in the light from her own front door, and when she saw Junpei at the gate her whole face lit up like a girl's." },
      { n: "There was no saucer on the step. Solar looked for it. Among the geraniums, by the tomato plant tied to its chopstick. Nothing. Just a ring on the stone where it had stood every night since spring, a pale clean circle in the dust." },
      { n: "Mrs. Arai told them. She told them all at once, in a rush, holding Junpei's hand over the gate in both of hers. Her son had come home. Last week. Late, the way he always came home, late, after she'd gone up. She'd heard him in the kitchen. Heard him eat, everything, the rice cake and the rice and the pickles she'd left out, every scrap, and the chair scrape, and the tap run. She hadn't gone down. He'd never liked to be looked at when he ate, not since he was small. In the morning the plate was clean and the chair was pushed back in." },
      { n: "He'd be back, she said. He'd come every night now. The lady by the river had been right. If you leave something out, they know they're expected." },
      { n: "Junpei said that was great. He said it was the best news he'd heard all week. He said it in his biggest, warmest voice, the one for old ladies and Ken, and squeezed her hands, and she went in happy, and the lamp went off behind the lace curtain, and he stood at the gate and didn't move." },
      { s: 'junpei', f: 'serious', t: "...She didn't see him. She heard him eat. {_She didn't go down._}" },
      { s: 'junpei', f: 'sad', t: "And now there's no saucer. 'Cause he's coming. She's gonna leave the whole table out now. Every night. Supper for two." },
      { choose: [
        { t: "(Stand at the gate with him. Don't say anything.)", notes: 3, then: [
          { n: "She stood with him. The moths went round the streetlight. Somewhere up the hill a TV laughed. After a long time he took the frog notebook out of his back pocket and found the page and ticked Mrs. Arai's box, carefully, against the gatepost, and then, under her name, in pencil, very small, wrote *+ 1 (?)* and didn't tick that." }
        ] },
        { t: "We could tell her. Not to leave it out.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "I told her. First week I did this street. She thanked me real nice." }, // Dec 13 2026 (review) (the spring warning was one Aigis rank-2 choice)
          { s: 'junpei', f: 'neutral', t: "She's happy, Sol. She hasn't been happy since I started doing this street. You wanna be the one who tells her he's not her kid? 'Cause I can't. I'm not built for it." },
          { n: "He ticked her box in the frog book, against the gatepost, and under it wrote *+ 1 (?)*, and didn't tick that.", sfx: 'scratch' }
        ] }
      ] },
      { n: "They walked up the hill. At the top, by the dorm gate, he stopped and looked back down the street, all of it, every lit window and every dark one, the way you'd look back at a field from the end of a game." },
      { s: 'junpei', f: 'neutral', t: "I'm putting the meeting hall on the rounds. Thursdays. I'll go and stand outside it at like nine and see who comes out. I don't care if it's weird." },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-summer', music: 'dorm', soft: true },
      { n: "The lounge was dark except for the TV, a late game from somewhere with the sound off, a pitcher shaking off sign after sign. Junpei sat down on the couch and put his feet in her lap, and she let him, and he got the betting book out from the drawer and opened it to the grid." },
      { ifFlag: 'eqx-junpei-dad', then: [
        { n: "He found the bottom of the page. *IORI (DAD)*, and the box with the question mark in its corner. He rubbed the question mark out with the end of the pencil, carefully. Then he ticked it. A real tick, a hard one, and beside it, small, *in person*." }
      ], else: [
        { n: "He found the bottom of the page, the last name, the line under it. He sat looking at the empty space below it for a long time, the pen over it. Then he wrote, very small, *DAD — 320*, and didn't draw a box, and didn't tick anything, and left it, a number with nowhere to go.", sfx: 'scratch' } // Dec 13 2026 (review) (his own name was one rank-1 choice)
      ] },
      { ifBefore: '8/10', then: [ // Dec 13 2026 (Kat's answers) (the count is right on 8/3 only)
        { s: 'junpei', f: 'neutral', t: "Forty-five days. He gets a coin. Mid-September. I'm gonna go. I'm gonna go and sit in the folding chairs and drink the bad tea and clap. He doesn't know that yet. I'm gonna surprise him." }
      ], else: [
        { s: 'junpei', f: 'neutral', t: "He gets a coin. Mid-September. I'm gonna go. I'm gonna go and sit in the folding chairs and drink the bad tea and clap. He doesn't know that yet. I'm gonna surprise him." }
      ] },
      { s: 'junpei', f: 'sad', t: "...If he's still going. On Thursdays. To the bad-tea place. If he doesn't decide one week that one night off won't hurt." },
      { n: "He wasn't really asking her anything. He said it to the TV, where the pitcher had finally taken a sign and wound up and thrown, and the batter let it go by, and it was a strike, and nobody in the stadium seemed to care." },
      { s: 'junpei', f: 'neutral', t: "Thanks for being bench guy. That's twice now. Two years in a row. I'm gonna need you for, like. A lot more innings." },
      { s: 'junpei', f: 'flustered', t: "...That's not, like, an ask. That's a scheduling note. Don't make it a thing." },
      { n: "Before bed he wrote in the reel. *August. Threw with Dad. 320. He doesn't remember Sol. Sol was on the bench anyway. Tin's in the bin.*" },
      { n: "And then, after a while, under it, so small she had to lean in to read it in the light from the TV:" },
      { n: "*Note to self. Bins are doors too, probably.*" }
    ] },
    { after: '10/3', title: '6: under the clock', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-autumn' },
      { n: "The lounge had gone cold for the first time that week, properly cold, the kind of October evening where somebody gets up and finds a blanket and then everybody's under it, and the windows had a skin of damp on them, and outside the persimmons on the trees down the street had gone orange all at once, overnight, like lamps." },
      { n: "Junpei was at the dining table, not the couch. That was the first thing. He had the betting book open in front of him and the frog notebook beside it and a third notebook she'd never seen, a train-company timetable booklet with its pages folded back, and he was ruling a new grid into the back of it with a ruler that kept slipping, and swearing at the ruler under his breath, gently, the way you'd swear at a dog you loved." },
      { s: 'junpei', f: 'happy', t: "Sol. Sit. I need a witness. I need a— you know. You know the drill." },
      { n: "She sat down across from him and looked at the betting book, because it was open, and because she always did.", sfx: 'soft' },
      { ifEvent: 'eqx-1122', then: [
        { n: "The grid had three names near the top of the parents' rows, in his big careless capitals, gone over more than once: *SOLJI-SAN*, *EOMMA (MISEON-SAN)*, *MRS. KIM*. Under each one, a run of empty boxes from the twenty-third of September all the way through October and into November, two months of white squares he'd ruled every morning and left empty. And then, from the twenty-third of November, ticks again. Small ones. Careful. As if he were afraid of pressing too hard on anything with those names on it now." }
      ], else: [
        { n: "The grid had three new names near the top, in the parents' rows, in his big careless capitals, gone over more than once: *SOLJI-SAN*, *EOMMA (MISEON-SAN)*, *MRS. KIM*. Under each one, a run of empty boxes from the twenty-third of September to today. White squares. He'd ruled every one of them fresh each morning, she could see; the lines were new, the pencil dark. He hadn't drawn a line through any of them. He hadn't left them out either." }
      ] },
      { n: "And at the very bottom, under everybody, in pen, three more. *SAKAI.* And two names she didn't know, written carefully, the characters looked up and copied, she could tell, from somewhere official." }, // Dec 13 2026 (review) (his own and his dad's names depend on earlier choices)
      { s: 'junpei', f: 'serious', t: "I asked Mitsuru-senpai. For the other two. She didn't wanna give 'em to me. She said why. I said 'cause they were walking people home. 'Cause that's a guy who should be on somebody's list. She wrote 'em on a sticky note and gave it to me and went in her room and shut the door." },
      { s: 'junpei', f: 'sad', t: "I'm not putting a line through those. Not the mothers either. I did Tanabe-san with a line. I'm not doing lines anymore. They just stay on. Empty's not the same as gone. Empty's just— empty for now." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "Shinjiro's row was still there, between Mitsuru and Yukari, in the fat capitals Junpei had given him, the frying pan drawn by the first tick. After the twenty-third of October the boxes were empty. Not crossed. Empty. And in the margin beside the first empty one, in pencil, very small: *9 bowls. Did 9 anyway.*" } // Dec 13 2026 (review) (month pin)
      ] },
      { choose: [
        { t: "(Put your hand flat over the empty boxes.)", notes: 3, then: [
          { n: "She put her hand flat on the page, over the white squares. Junpei looked at her hand there and didn't say anything for a long time." }, // Dec 13 2026 (review) (the April hand on the ticks was one rank-1 choice)
          { s: 'junpei', f: 'sad', t: "...Yeah. Yeah. They're still on. That's all I'm saying. They're still on." }
        ] },
        { t: "Empty for now.", notes: 3, then: [
          { s: 'junpei', f: 'neutral', t: "Empty for now. Yeah. That's the rule. That's the new rule. I'm writing it at the top." },
          { n: "He wrote it at the top of the page, over the dates, small: *EMPTY ≠ GONE.* And underlined it. And then, because he was Junpei, drew a tiny baseball beside it.", sfx: 'scratch' }
        ] },
        { t: "What's the third notebook?", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "That's the new book. That's the station book. You're gonna love it. It's the worst one yet." }
        ] }
      ] },
      { ifEvent: 'eqx-1122', then: [
        { n: "The timetable booklet was Mr. Kim's. A grid of stations down the side, green line, a hundred and twelve of them in Jungwon's careful katakana with Junpei's capitals beside them, and dates across the top, and in the boxes, ticks, dozens of them, through October and into November, every evening. And then, across the whole of one page, diagonally, in red pen, in a hand that wasn't Junpei's, a single word in Korean she knew without reading it." },
        { s: 'junpei', f: 'neutral', t: "*Found.* That's what it says. Mr. Kim wrote that. The day after. He came down to breakfast and took my pen and wrote it right across the stations, and gave me the pen back, and went upstairs to sit with her." },
        { s: 'junpei', f: 'sad', t: "He wants to ride the line one more time. The green one. All the little ones. To say thanks to the clocks, he said. He says she'd want somebody to tell them. He asked me to come. He asked if you'd come." },
        { place: 'Iwatodai Station · Green Line', time: 'Evening', bg: 'train-car-inside', music: 'tender', soft: true },
        { n: "They rode it with him to the end of the line and back, in a nearly empty carriage, Mr. Kim in his fleece in the middle seat with Junpei on one side and Solar on the other, and at every little station with a clock over the exit Mr. Kim lifted his hand to the window, just a little, a wave to the clock, the way you'd wave to a neighbor from a car." },
        { s: 'kim-dad', f: 'happy', t: "She says I took too long. She says a hundred and twelve stations, yeobo, honestly. She says she was never at a station, she doesn't know why I thought a station." },
        { s: 'kim-dad', f: 'sad', t: "She doesn't remember where she was. That's all right. I know where I was. {|}I was under the clocks." },
        { n: "He took Solar's hand on the seat between them and held it the whole way back, and didn't say anything else, and on his other side Junpei ticked every station as it went by, out of habit, and then stopped ticking, and just watched them go." }
      ], else: [
        { n: "The timetable booklet was Mr. Kim's. The green line, the one that stopped at all the little stations, a hundred and twelve of them down the side of a grid Junpei had ruled himself, in Jungwon's careful katakana with Junpei's capitals beside them. Dates across the top. Ticks in the boxes. Not many yet. A long column of them still to go." },
        { s: 'junpei', f: 'neutral', t: "Jungwon does weekends. I do weeknights. After school, after dinner, before it gets dark. We ride out, we get off, he stands under the clock at the exit, we wait for one train each way, we ride back. I tick it." },
        { s: 'junpei', f: 'happy', t: "He made me make odds. On the stations. Which one she'd pick. *Study the form,* he said. Like I taught him. He's got a theory. He says she'd pick one with a bakery near the exit. So the bakery ones are short odds." },
        { n: "He said it in his joke voice. His hand on the ruler had stopped." },
        { s: 'junpei', f: 'sad', t: "...He laughs, Sol. Every station. Under every clock. He says *yeobo, you picked a big country,* and he laughs. I don't know what to do with that. I just tick the box." },
        { n: "Solar didn't say anything. She was thinking about a garden. About a washing line strung between a persimmon tree and a post, and a woman with her back to the house folding sheets against her chest, a navy vest, an apron tied in a hard double knot on a line that went straight down her back. She'd seen it on a Saturday from a low table covered in timetables, with her father's back to the garden, drawing a circle round a station that had a little clock on the map." },
        { n: "Her father. That was the thing that kept arriving, every time, as if for the first time. Mr. Kim was her father. In a life she remembered as well as she remembered this one, he'd taught her to play crane games at the old mall, and moved the car seat back for her mother, and never said anything, because that was his whole job. And Junpei, who didn't know any of what was in the garden, was riding the green line with him every night with a ruler and a frog notebook, ticking clocks." },
        { s: 'junpei', f: 'neutral', t: "He's waiting on the step. You wanna come? It's a short one tonight. Bakery station. Short odds." },
        { ifBefore: '10/26', then: [
          { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', music: 'eerie', soft: true },
          { n: "Mr. Kim was on the boarding house step in his fleece with the timetable folded in his breast pocket and the car keys in his left hand, turning them over. Behind him, down the long hall, a lamp was on in the kitchen and someone was moving about in it, humming. He didn't look round. Solar did, and then didn't, and then looked at her father's face instead, which was the safest thing in the street." }
        ], else: [
          { place: 'Iwatodai Dorm · Front Step', time: 'Evening', bg: 'iwatodaidorm-front-night', music: 'tender', soft: true },
          { n: "Mr. Kim was on the dorm's front step in his fleece with the timetable folded in his breast pocket and the car keys in his left hand, turning them over. Koromaru lay across the doorway behind him with his chin on his paws, the way he lay every night now, and lifted his head when they came out, and put it down again.", sfx: 'coins' }
        ] },
        { s: 'kim-dad', f: 'happy', t: "The funny boy with the hat! And my— sweetheart. You came. Good. Three's better odds. More eyes." },
        { s: 'kim-dad', f: 'neutral', t: "Tonight it's the one with the bakery. Junpei says short odds. I say she hates that bakery, it's a chain, she'd never. But we have to check. You check them all. That's the rule." },
        { place: 'A Station on the Green Line · Exit', time: 'Evening', bg: 'eqx-station-clock', music: 'tender', soft: true },
        // BG: eqx-station-clock — the exit of a small suburban station at dusk, a round white clock over the ticket gates, a bakery's lit window beside the exit, a few commuters, one man in a fleece standing alone under the clock looking out.
        { n: "The station was four stops down the green line, a small one, two platforms and a footbridge and one exit with a round white clock over it, and a bakery beside the exit with its lights on and its shelves nearly empty, the end of the day. A few commuters came through the gates and went past them into the dusk with their bags of bread." },
        { n: "Mr. Kim went and stood under the clock. Exactly under it. He put his hands in his fleece pockets and looked out at the street, at the bakery, at the bus stop, at the people coming and going, with an expression of polite, patient, enormous attention, the expression of a man meeting a plane." },
        { n: "Junpei stood at the gate with the timetable open on his forearm and his pen out. Solar stood beside him. A train came in behind them on the up line, and doors opened, and people came through the gates, and none of them was anybody. The doors closed. The train went." },
        { choose: [
          { t: "(Go and stand under the clock beside your father.)", notes: 3, then: [
            { n: "She went and stood beside him. He didn't look at her. He took one hand out of his pocket and found hers without looking, and held it, and went on watching the street, and his hand was warm and dry and absolutely steady, and hers wasn't." },
            { s: 'kim-dad', f: 'neutral', t: "She'd like you being here. She'd say, you see, at least *one* of you has some sense. She'd say, at least my daughter came to find me." },
            { n: "Solar said nothing. She stood under the clock with her father and held his hand and looked at the bakery, because the bakery was the safest thing in the street." }
          ] },
          { t: "(Stay at the gate with Junpei. Watch him tick.)", notes: 3, then: [
            { n: "She stayed with Junpei. He didn't tick anything yet. He stood with the pen over the box and watched Mr. Kim's back under the clock, and she watched Junpei watch him, and saw that he was doing the thing he did on the rounds, looking at every face that came out of the gates the way you'd glance at a clock: checking. For somebody he'd never met, who wasn't going to come out of any gate in this prefecture, for a man he'd only known since the end of August." }, // Dec 13 2026 (review) (month pin; day count: rank 6 can play late October)
            { s: 'junpei', f: 'neutral', t: "...He's so sure, man. Every time. He's so sure she's gonna be the next one." }
          ] },
          { t: "(Look away. Read the timetable on the wall instead.)", notes: 2, then: [
            { n: "She read the timetable on the wall. Every train. The express, the local. The minutes. She read it twice, because she always read things twice, and she didn't take in a single number, and the second train came in, on the down line, and its doors opened, and people came through the gates, and none of them was anybody." }
          ] }
        ] },
        { n: "The second train went. Mr. Kim stood a moment longer under the clock, then turned round with his face perfectly cheerful and lifted both hands, empty." },
        { s: 'kim-dad', f: 'happy', t: "{^Not this one!^} I told you. A chain bakery. She'd never." },
        { n: "Junpei ticked the box. Hard. One clean tick. Then he wrote beside it, small, the time on the clock, and *bakery: no*, the way you'd write a result in a scorebook, and closed the booklet, and held it shut for a second against his chest with both hands, the way you'd hold a door shut against wind.", sfx: 'book-close' }
      ] },
      { place: 'Iwatodai Dorm · Roof', time: 'The Red Hour', bg: 'iwatodaidorm-roof-night', music: 'night', soft: true },
      { n: "The rota had *J + S* in it for that night. He'd written it himself, in the box, in pencil, and then looked at her across the breakfast table to see if that was all right, and she'd nodded, and he'd gone over the pencil in pen." },
      { n: "They sat on the roof with their backs to the water tank and one blanket, the way the rota said, two names, and the red came at twelve. It came up over the parapet and filled the sky, the color of the inside of an eyelid, and the town went still under it, and the persimmons on the trees down the street went the color of coals." },
      { n: "He didn't make a joke when it came. He'd stopped making jokes at twelve. He sat with the betting book on his knees, shut, and his hands flat on the cover, and looked at the water tower on the next building over, and then he said it, all at once, in the voice he used for things he'd practiced in the shower." },
      { s: 'junpei', f: 'serious', t: "There's a window in {!the Well!}." },
      { s: 'junpei', f: 'serious', t: "On the Doorstep. The upside-down floors. The street on the ceiling. Way down. Past the post office, that's upside down too, there's this street, and it's this street. Ours. The dorm. Upside down, with the roof at the bottom and the front step up in the air." },
      { s: 'junpei', f: 'sad', t: "And the third floor, there's my window. On the end. The sash. I'd know it anywhere, the paint's coming off it in the exact same place. And somebody's sitting on the sill." },
      { n: "He didn't look at her. He looked at the water tower." },
      { s: 'junpei', f: 'sad', t: "Drawing. Just sitting there with her legs hanging down, upside down, toward the ceiling, which is the floor. Swinging her feet. Drawing in a book. She never looks at me. I've stood under it, like, five times now. At the end of a night, when you guys have gone up the rope. She never looks. {%She just draws.%}" },
      { s: 'junpei', f: 'serious', t: "And I know. I *know*, okay. It's the thing. It's the thing that wants the grid full. It went and found the one window. It's not her. She'd never sit still that long. She'd have looked." },
      { s: 'junpei', f: 'neutral', t: "I haven't gone up to it. I just wanted somebody to know where it is. In case." },
      { flag: 'eqx-floor-junpei' },
      { choose: [
        { t: "(Take the pen. Write the floor in his book yourself.)", notes: 3, flag: 'eqx-junpei-window-mark', then: [
          { n: "She took the pen out of his fingers and opened the betting book on his knee, to the inside of the back cover, where nothing was written, and wrote it there in the red light. *Doorstep. Our street. Third floor, the end window.* And under it, because it was his book, his rules: a small box. Empty.", sfx: 'scratch' },
          { s: 'junpei', f: 'surprised', t: "...You gave it a box." },
          { s: 'solar', f: 'neutral', t: "Empty for now." },
          { n: "He looked at it for a long time. Then he laughed, a short cracked laugh, and put his hand flat over it, the box, and kept it there." }
        ] },
        { t: "If you ever go up to it, that's yours. But I'll know where to look.", notes: 3, then: [
          { s: 'junpei', f: 'neutral', t: "Yeah. Yeah. That's— okay. That's fair." },
          { s: 'junpei', f: 'serious', t: "If I go up to it, it's 'cause I wanted to. Not 'cause it asked. Remember I said that. If you ever gotta tell anybody. Tell 'em I said that." }
        ] },
        { t: "That's not her, Junpei.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "I know. I said. I know." },
          { s: 'junpei', f: 'sad', t: "...That's what makes it so bad. If it was her I'd know what to do." }
        ] }
      ] },
      { ifEvent: 'eqx-1122', else: [
        { n: "She thought about the garden again. About telling him. About the woman with her back to the house, and a seam, and a man under a clock with his hands in his fleece pockets who laughed. Junpei, who was riding the green line every night, who'd made odds on bakeries, who didn't know." },
        { choose: [
          { t: "(Tell him what you saw in the garden.)", notes: 2, flag: 'eqx-junpei-told-garden', then: [
            { n: "She told him. Not everything. The washing line. The sheets. The apron knot on a seam. The way the woman had said something to a sheet that Solar had heard from the top of the stairs every Saturday of one of her lives." },
            { n: "He listened without moving. When she'd finished he sat for a long time with his hands flat on the betting book, and the red sky over them, and his face very still, the way it had gone still in the hall in the storm with the phone in his hand." }, // Dec 13 2026 (review) (month pin; rank 4 can play in August)
            { s: 'junpei', f: 'sad', t: "...And he's under the clocks." },
            { s: 'junpei', f: 'serious', t: "Okay. Okay. I'm still going. Tomorrow. The next one on the line. I'm still gonna tick it." },
            { s: 'junpei', f: 'sad', t: "'Cause what else is he gonna do, Sol. Sit at her table and eat? I'd rather he was under a clock. I'd rather he was under every clock in the country than at that table." }
          ] },
          { t: "(Don't. Let him keep his clocks.)", notes: 2, then: [
            { n: "She didn't. She sat with it in her chest, the garden, the washing, the knot, a stone she'd been carrying for days, and let Junpei have his station book and his bakery odds and his one clean tick a night. It was the only thing either of them could give her father. It would have to be enough." }
          ] }
        ] }
      ] },
      { n: "The red went on. Long. Longer than the summer's. He didn't have a stopwatch; that was Akihiko's. He counted on his fingers on the cover of the book, under his breath, in sets of sixty, the way you'd count pitches." },
      { s: 'junpei', f: 'neutral', t: "Hey. Speaking of Aki-senpai. On the bridge, with your dad. It took me ten minutes to get his hand off. Ten minutes. Finger by finger. And the whole time he kept saying sorry. Not to me. To your dad. *Sorry, sorry, sir, sorry, it won't, I'm sorry.*" },
      { s: 'junpei', f: 'serious', t: "Nobody's ever told that guy it's okay to let go. You know that? Like, nobody, ever, his whole life. Everybody's always told him hold on, be strong, don't drop it." },
      { s: 'junpei', f: 'neutral', t: "I'm just saying. I've got the loudest voice in this dorm. I've been practicing on jars." },
      { n: "He didn't explain it. She didn't ask him to. They sat with it under the red sky, and after a while he bumped her knee with his, once." },
      { s: 'junpei', f: 'neutral', t: "And hey. If I'm ever not on the couch. Like, one night, if you come down and the couch is just a couch." },
      { s: 'junpei', f: 'happy', t: "Check the window floor first. I'm kidding." },
      { s: 'junpei', f: 'sad', t: "...Kinda. Check it anyway." },
      { n: "The lights came back on over the town at last, street by street from the bay inward, the way they always did, and the persimmons went back to being orange, and somewhere down the street a dog barked once at nothing and stopped." },
      { n: "Junpei opened the betting book on his knee. He turned to the grid, and found the date, and ticked her name, there on the roof, under the streetlight's glow coming up over the parapet. Then his own." },
      { ifEvent: 'eqx-1122', then: [
        { n: "Then, after a pause, the three names in the parents' rows. He ticked them very lightly, each one, barely a mark, as if the pen might hurt them." }
      ], else: [
        { n: "Then, after a pause, the three empty boxes in the parents' rows: he touched each one with the tip of the pen, without making a mark. Just touched them. Like checking a pulse." }
      ] },
      { n: "Then he closed it, and held it shut on his knees with both hands.", sfx: 'book-close' }
    ] },
    { after: '11/4', title: '7: bad tea', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-autumn' },
      { n: "November had come in cold and clear, the first week of it, the sky over the river going a hard pale green at five and then dark all at once, like a lid coming down, and the persimmons on the trees down the dorm street had gone soft and split and the crows had found them. Every morning the pavement under the trees was orange and sticky and the crows sat on the wires above it with their beaks shut, full." },
      { n: "Junpei was in the lounge doorway with his jacket on and the frog notebook in his back pocket. Not on the couch. Standing, the way he'd stood the evening of the glove, as if the doorway were a dugout and he were waiting to be called." }, // Dec 13 2026 (review) (month pin; rank 5 can play in September)
      { s: 'junpei', f: 'neutral', t: "Sol. You busy? You're not busy. You're doing homework on the floor, that's, like, the definition of wanting to be interrupted." },
      { s: 'junpei', f: 'neutral', t: "Rounds. The meeting hall. There's one tonight. I go stand outside at nine and see who comes out. You wanna be bench guy? It's not a bench. It's a wall. You'd be wall guy." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "Behind him, through the kitchen door, she could see the stove. Somebody had cleaned it. Somebody cleaned it every night now, Ken, mostly, standing on the little step stool with a cloth, very thoroughly, the way you'd clean something you'd been told was yours to look after; and on the wall above it, held up with one of Junpei's strips of electrical tape, was an index card in square careful handwriting. *More cabbage than you think. Don't drown it. Taste it before you serve it, idiot.*" },
        { s: 'junpei', f: 'sad', t: "Ken's doing toast. I'm doing curry on Sundays. Off the card. It's bad. It's really bad, Sol. Everybody eats it. Nobody says anything. {|}That's how I know it's bad." }
      ], else: [
        { n: "Behind him, through the kitchen door, she could see Shinjiro at the stove with his shirt buttoned over the bandages, one-handed, stirring something, and Ken beside him on the step stool being told exactly how much cabbage, and not to drown it, and to taste it before he served it, idiot." },
        { s: 'junpei', f: 'happy', t: "He's teaching Ken. Like, properly. Knife stuff. Ken's got a little notebook. I'm not allowed in. I got banned for *seasoning with confidence*." }
      ] },
      { choose: [
        { t: "Wall guy. Get your scarf.", notes: 3, then: [
          { s: 'junpei', f: 'happy', t: "I don't own a scarf. I'm a man of the people. The people are cold." },
          { n: "He went and got a scarf. It was Akihiko's; it said SANADA down one end in somebody's careful stitching. He wound it round his neck twice and didn't explain.", sfx: 'cloth' }
        ] },
        { t: "Who comes out?", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Guys. Like eleven guys. Ten. It goes down. That's why I go. I count 'em." }
        ] },
        { t: "(Close the textbook and get up without a word.)", notes: 3, then: [
          { n: "She closed it. He watched her stand up with an expression like a man watching his number come up at a counter he'd been waiting at all day, and said nothing, which for Junpei was a speech." }
        ] }
      ] },
      { place: 'Iwatodai · Side Street', time: 'Night', bg: 'eqx-meeting-hall-night', music: 'mystery', soft: true },
      // BG: eqx-meeting-hall-night — a narrow side street in a Japanese town at night, a small church with a lit basement stairwell going down beside it, a hand-lettered sign on an easel, a vending machine glowing, folding chairs visible through a half-window at pavement level.
      { n: "The meeting hall was the basement of a small church on a side street off the Strip, which she hadn't known was there, which she thought was probably the point. A lit stairwell going down. A hand-lettered sign on an easel at the top that said only TONIGHT 7:30, ALL WELCOME, and a vending machine humming beside it with a moth going round and round its face. Through a half-window at the level of the pavement she could see the tops of folding chairs, and a table with an urn on it, and the backs of men's heads." },
      { n: "Junpei leaned on the wall across the street with his hands in his jacket pockets and the scarf up to his nose, and she leaned beside him, and they waited. It was cold enough that their breath showed. Somewhere on the Strip a karaoke bar had its door propped open and a man was singing an enka song very badly and very sincerely, the same verse over and over, as if he'd got stuck in it and was happy there." },
      { s: 'junpei', f: 'neutral', t: "September it was eleven. I counted. Every week, eleven guys, sometimes twelve if the new guy came. October, nine. Last week, seven." },
      { s: 'junpei', f: 'serious', t: "Four guys don't come anymore. I know where they go. I don't even have to follow 'em. You just walk down the river street at like eight and look in the window of that house, and there they are. Round the table. Eating. Laughing." },
      { s: 'junpei', f: 'sad', t: "They look so good, Sol. That's the thing. {.They look better than they've looked in years..}" },
      { n: "At nine the door at the bottom of the stairwell opened, and men came up. Slowly. In ones and twos, buttoning their coats, lighting cigarettes at the top of the stairs, saying goodnight to each other with the particular gruff gentleness of people who've seen each other at their worst once a week for a long time and have agreed not to mention it. Junpei counted them under his breath. Solar counted with him. Six. Seven.", sfx: 'door-open' },
      { ifFlag: 'eqx-junpei-dad-oka', then: [
        { n: "Seven. That was all. The door at the bottom of the stairs swung shut on an empty room and the light in the stairwell clicked off on its timer." },
        { n: "Junpei didn't move. He stood against the wall with his hands in his pockets and looked at the dark stairwell, and Solar knew, without being told, whose name wasn't on the seven." },
        { s: 'junpei', f: 'neutral', t: "...He stopped coming in September. After the coin. He got the coin, and then he stopped. He said he didn't need the folding chairs anymore." },
        { n: "Footsteps came up the street from the river end. Unhurried. A man in a good new scarf, a gray one, hand-knitted, and a windbreaker she knew, and under his arm a flat round tin with cranes on the lid; and he saw them against the wall, and his whole face lit up, pink with cold and something else, warm, rested, a face that had been fed.", sfx: 'steps-concrete' },
        { s: 'mriori', t: "Junpei! And— the girl from the dorm. Your leader. What are you two doing out here in the cold?" },
        { s: 'junpei', f: 'neutral', t: "...Rounds, Dad. {~I do rounds.~}" },
        { s: 'mriori', t: "Rounds! Like a doctor. You should come in somewhere warm. Come and eat. Both of you. There's always too much, she makes enough for thirty." },
        { n: "He was sober. That was the thing that went through Solar like cold water, standing there. He was completely, plainly sober. His eyes were clear and his hands were steady and he smelled of nothing but woodsmoke and soy and something sweet, and he looked at his son with a kind of easy, uncomplicated, well-fed love she had never once seen on his face last year, or under the light at the ball park." }, // Dec 13 2026 (review) (month pin)
        { s: 'mriori', t: "Not a drop, Junpei. Not one. She doesn't keep it in the house. I don't even want it. That's the funny thing. I sit at that table and I don't even want it." },
        { s: 'mriori', t: "She asked after you. She said a boy like that shouldn't be living in a dormitory with all those people. She's got a room. She says there's always a room. You could come and stay. We could both— it'd be like a home, son. A proper one. With supper." },
        { flag: 'eqx-iori-supper' },
        { n: "Junpei's hands were in his pockets. She saw them close in there, both of them, through the cloth." },
        { s: 'junpei', f: 'neutral', t: "...Nah. I'm good, Dad. I got a room. Thanks." },
        { choose: [
          { t: "Mr. Iori. Come to the dorm on Sunday. Junpei's making curry.", notes: 3, flag: 'eqx-iori-sunday', then: [
            { s: 'mriori', t: "Oh— well. Sundays she does a roast. I don't like to miss it, she goes to such trouble." },
            { s: 'junpei', f: 'flustered', t: "It's bad curry. It's really bad. But I made it. I'd like— you don't have to." },
            { n: "His father looked at him a long moment. Something went over his face, under the warmth, a long way under, like a fish under ice." },
            { s: 'mriori', t: "...Maybe. One Sunday. I'll see." }
          ] },
          { t: "Did you get your coin?", notes: 2, then: [
            { n: "He beamed. He fished in his windbreaker and brought it out, a bronze coin with a triangle on it, rubbed bright already from his thumb.", sfx: 'coins' },
            { s: 'mriori', t: "September. A year. Junpei came, didn't you, sat in the back and clapped like a lunatic. She came too. She sat at the very back with her gloves on and didn't clap. She said she was too moved." },
            { n: "Junpei didn't say anything. He looked at the coin in his father's palm, and Solar watched him look at it, the way you'd look at a ticket for a train that had already gone." }
          ] },
          { t: "(Say nothing. Stand closer to Junpei, shoulder to shoulder.)", notes: 3, then: [
            { n: "She moved along the wall until her shoulder was against his. He leaned on it. Not much. Enough that she took a little of his weight, and his father, looking at the two of them, smiled as if it were the sweetest thing he'd seen all week." }
          ] }
        ] },
        { s: 'mriori', t: "Well. You know where I am. River street, the house with the persimmon. Anybody'll tell you. Goodnight, son. Goodnight, Solar." },
        { n: "He touched Junpei's cheek with the back of his gloved— no. His hand was bare. She looked again. His hand was bare and warm-looking and steady, and he touched his son's cold cheek with the back of it for one second and went off up the street toward the river with his tin, humming.", sfx: 'glitch' },
        { n: "It was the lullaby. She knew it in the first four notes. She'd heard it in a dark room in three lives." }
      ], else: [
        { n: "Eight. Junpei breathed out. The eighth man up the stairs was his father, in the same windbreaker, with a paper cup of tea from the urn still in his hand because he'd forgotten to put it down, and he saw them across the street and stopped, and his face did something that took a long time to finish." },
        { s: 'mriori', t: "...Junpei. You came to watch me come out of a church basement?" },
        { s: 'junpei', f: 'flustered', t: "It's rounds, Dad. It's a thing I do. Don't make it weird." },
        { s: 'mriori', t: "I'm not making it weird. You're standing outside with a girl and a notebook. You made it weird before I got up the stairs." },
        { n: "He came across the street. He looked at the tea in his hand as if he'd only just noticed it and drank it, and made a face." },
        { s: 'mriori', t: "Bad tea. Every week. You'd think one of us would buy a better box." },
        { ifFlag: 'eqx-junpei-dad-dorm', then: [
          { s: 'mriori', t: "Sunday's curry was better than this. Don't tell the little one I said so, he watches me eat like a hawk." }, // Dec 13 2026 (review) (ungated Shinjiro after 10/23; Junpei only cooks on the dead.shinjiro path)
          { s: 'junpei', f: 'happy', t: "He's checking you clean the plate. It's a house rule. You cleaned it." },
          { s: 'mriori', t: "I had three plates, Junpei. Thirty people and a dog. I've never eaten at a table that loud in my life. I didn't hear myself think once. It was wonderful." }
        ], else: [
          { s: 'mriori', t: "That woman with the boarding house came by again. With her tin. She stood at the top of those stairs in her gloves. She does it most weeks." },
          { s: 'mriori', t: "I went, you know. Once. In August. Lovely table. Lovely woman. She asked me to stay for one more cup, and then one more, and then wouldn't I stay the night, it was late." },
          { s: 'mriori', t: "I've had people asking me to stay for one more my whole life, Junpei. Bars full of them. I know what it sounds like. I don't care how nice the cup is. I got my coat." },
          { n: "Junpei looked at his father as if he'd hit a home run in a game everybody had left." }
        ] },
        { n: "His father crushed the paper cup and put it in his pocket because there wasn't a bin, and stood there with his hands in his windbreaker, and Solar watched him get ready to say something the way Junpei got ready, in the shower, out loud, ten times." },
        { s: 'mriori', t: "Your school's done in March. The girl at the office told me. Graduation." },
        { s: 'mriori', t: "There's a room. At mine. The little one at the back. I painted it. It's blue. I don't know why blue. I thought, he likes the Giants, and then halfway through I remembered the Giants are orange, and I'd bought the paint." },
        { s: 'mriori', t: "If you wanted it. After. Till you're sorted. You don't have to. I just wanted to say it out loud the once, so you'd know there was one." },
        { n: "Junpei didn't say anything at all. He stood against the wall in Akihiko's scarf with his hands in his pockets and looked at his father, and his face was doing something that his face didn't have a joke for." },
        { s: 'junpei', f: 'neutral', t: "...Blue." },
        { s: 'mriori', t: "Blue. Two coats. I'll do it orange if you want." },
        { s: 'junpei', f: 'sad', t: "No. No, blue's— blue's good, Dad. Leave it blue." },
        { n: "His father nodded, and nodded again, and then did the thing from the ball park, pulled Junpei in by the back of the neck for one hard second and let go, and went off up the street toward the station with his hands in his windbreaker; and at the corner, under the streetlight, he turned round and lifted one hand, and went on." } // Dec 13 2026 (review) (month pin)
      ] },
      { place: 'Iwatodai · The Dorm Street', time: 'Night', bg: 'outside-daytime-neighborhood', music: 'tender', soft: true },
      { n: "They walked home the long way, because he always did now. Past the blue roof at the bottom of the hill, where the lamp was off behind the lace curtain and the step was swept bare, no saucer, no table left out, nothing. The lamp had been off for nine days, Junpei said. He'd knocked twice, in daylight, and nobody had come, and the geraniums in their pots had gone black with the first frost and nobody had brought them in. He ticked her box in the frog book against the gatepost anyway, lightly, with a small question mark beside it. He'd stopped asking himself why.", sfx: 'steps-concrete' }, // Dec 13 2026 (review) (the question-mark box was one rank-4 choice)
      { ifFlag: 'eqx-junpei-dad-oka', then: [
        { n: "He didn't say anything about his father until the top of the hill. Then he stopped at the dorm gate and stood with his hand on it and said it to the gate, the way he said things to the TV." }, // Dec 13 2026 (review) (month pin)
        { s: 'junpei', f: 'sad', t: "...He's sober. He's never been this sober. He's happy. He's the happiest I've ever seen him." },
        { s: 'junpei', f: 'serious', t: "And he's at her table every night, and I can't stand it, and I don't know if I can't stand it because of what Suemitsu looked like at the end or because she got him off the drink and I couldn't. Both. It's both. I hate that it's both." },
        { choose: [
          { t: "We'll get him back.", notes: 2, then: [
            { s: 'junpei', f: 'sad', t: "From what, though? From supper? He'd laugh at me. He'd say son, it's dinner, it's not a cult." },
            { s: 'junpei', f: 'neutral', t: "...I'm gonna keep asking him to Sundays. Every week. I'm gonna be so annoying about it." }
          ] },
          { t: "(Take the frog book. Write him at the top of the first page, above everybody.)", notes: 3, then: [
            { n: "She took the frog notebook out of his back pocket and opened it to the first page, the old one, HAGAKURE GUY (OLD) and KONBINI NIGHT GUY, and above all of them, squeezed in over the top line where there wasn't really room, wrote *IORI (DAD)*. And a box. And didn't tick it.", sfx: 'page' },
            { s: 'junpei', f: 'sad', t: "...Top of the list. Okay. Okay. So I gotta see him first. Every day. Before anybody." },
            { s: 'junpei', f: 'neutral', t: "That's a lot of river street. That's fine. I like the river street. Nobody likes the river street. I'll learn." }
          ] },
          { t: "It's his table, Junpei. You can't make him get up from it.", notes: 2, then: [
            { s: 'junpei', f: 'sad', t: "I know. I *know*. Everybody's thing is theirs. You said. I listened. I'm still listening." },
            { s: 'junpei', f: 'serious', t: "I just think somebody oughta be standing outside the window. In case he looks up. That's all. That's not making him. That's standing." }
          ] }
        ] }
      ], else: [
        { n: "He didn't say anything about the room until the top of the hill. Then he stopped at the dorm gate with his hand on it.", sfx: 'latch' },
        { s: 'junpei', f: 'neutral', t: "He asked me. He never asks me for anything. He always just, like, *apologizes*. That's his thing. He's never once asked." },
        { s: 'junpei', f: 'sad', t: "A blue room. For after. Like there's an after. Like after's a real place you can paint." },
        { s: 'junpei', f: 'neutral', t: "...Should I? Real talk. What do you think. You're my leader. Lead." },
        { choose: [
          { t: "Go. Take the blue room.", notes: 3, flag: 'eqx-junpei-room-go', then: [
            { s: 'junpei', f: 'surprised', t: "...Yeah?" },
            { s: 'solar', f: 'happy', t: "He painted it twice. Go and sleep in it." },
            { n: "He laughed, short and wet, and wiped his nose on Akihiko's scarf, and looked down the hill at the town, every lit window, every dark one, the whole round he walked every day.", sfx: 'cloth' },
            { s: 'junpei', f: 'happy', t: "Okay. Okay! I'll— yeah. I'll think about it really hard and then I'll do what you said. That's how leadership works." }
          ] },
          { t: "That's yours to decide. But I'd want to see you in it.", notes: 3, flag: 'eqx-junpei-room-his', then: [
            { s: 'junpei', f: 'neutral', t: "Mine. Everything's mine lately." },
            { n: "He said it tired. And then he smiled, slowly, at the gate." }, // Dec 13 2026 (review) (recalled one rank-4 choice and a month)
            { s: 'junpei', f: 'happy', t: "...It's kinda nice, though. This one. Being mine. I get to pick a room. Nobody ever let me pick a room." }
          ] },
          { t: "(Don't answer. Ask him what he'd put on the walls.)", notes: 2, then: [
            { s: 'junpei', f: 'happy', t: "Giants. Obviously. On a blue wall. It's gonna clash so bad. It's gonna look like a crime." },
            { s: 'junpei', f: 'neutral', t: "...And the reel. Volume one, if it ever turns up. I'd put it on a shelf. A real shelf. With a bracket." }
          ] }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-autumn', music: 'dorm', soft: true },
      { n: "Back in the lounge he took his shoes off and lay down on the couch, lengthwise, for the first time in a week, and put his feet in her lap when she sat, and she let him; and he got the jar of pickled plums out from under the couch where he kept it now and held it on his chest and opened it, and timed himself out loud.", sfx: 'soft' },
      { s: 'junpei', f: 'happy', t: "Two-point-eight. Two-point-eight! Sol, write that down. That's a world record. That's a jar record." },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'junpei', f: 'sad', t: "Aki-senpai's hand doesn't close anymore. You know that? Since the steps. I keep watching it at breakfast. Waiting. Like a guy on the bench with his glove on." },
        { s: 'junpei', f: 'sad', t: "I kinda miss doing it. That's messed up, right? I miss opening my senpai's hand. {|}Strike that from the record." }
      ], else: [
        { s: 'junpei', f: 'neutral', t: "Aki-senpai's hand closed on Shinji-senpai's shoulder after the steps and he just lets it. So now it's two guys walking round the dorm like a three-legged race. Shinji-senpai says it's like being followed by a crab." },
        { s: 'junpei', f: 'serious', t: "I still do the other stuff. Railings. Bag straps. Last week it was the monorail pole, at rush hour. Some old lady watched me do it the whole way to Port Island. She clapped." }
      ] },
      { n: "Before bed he wrote in the reel and tipped it so she could read it.", sfx: 'scratch' },
      { n: "*November. Rounds. Hall: 7. Wall guy: Sol. Dad: one.*" },
      { n: "And under it, after a long time, small:" },
      { ifFlag: 'eqx-junpei-dad-oka', then: [
        { n: "*Note to self. Tables are doors.*" }
      ], else: [
        { n: "*Note to self. Blue.*" }
      ] }
    ] },
    { after: '12/11', title: '8: one line open', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-winter' },
      { n: "The couch was just a couch." },
      { n: "She stood in the lounge doorway at eight in the evening on one of his nights and looked at it, the one nearest the TV, with the cushions dented in the shape of a boy lying lengthwise and nobody in them, and the TV off, and no chips on the coffee table, and the house going on around her softly the way it went on now, a kettle, the mothers' voices low in the kitchen, Mrs. Kim's TV murmuring from her armchair, Koromaru across the inside of the front door with his chin on his paws, watching the glass." },
      { n: "*If you come down and the couch is just a couch. Check the window floor first. I'm kidding. Kinda. Check it anyway.*" },
      { n: "Her body went cold before she'd finished remembering it. The single line, nape to spine. She was already on the stairs.", sfx: 'run-wood' },
      { n: "His room was empty. The bed made, badly. The window at the end latched, the curtain tied back with its shoelace, and on the outside of the glass, at knuckle height, two pale marks the size of fingertips that he'd never cleaned off. Nothing else. The betting book wasn't on the desk. The frog notebook wasn't on the desk. His jacket wasn't on the chair." },
      { n: "Ken was in the hall in his pajamas, holding a glass of water, watching her come out of Junpei's room." },
      { s: 'ken', f: 'neutral', t: "He went to the ball park. By the river. He said if anybody asked, he went to the ball park, and if anybody didn't ask, he was in the bath." },
      { s: 'ken', f: 'neutral', t: "He took the glove. I asked him who he was meeting. He said nobody. He said he just wanted to throw at something that wouldn't throw back." },
      { place: 'Iwatodai · Riverside Ball Park', time: 'Night', bg: 'iwatodai-riverside-night-snow', music: 'tender', soft: true },
      { n: "It had snowed in the afternoon, the first real snow, a thin dry inch of it that hadn't melted, and the little park at the end of the river path was white and blue and perfectly flat under the one tall light on its pole, and the light buzzed and there were no moths now, only the snow coming down slow through the cone of it, a flake at a time, like something being counted." },
      { n: "He was alone at the backstop. He had a bucket of old balls and his father's glove and he was throwing them, one at a time, against the chain-link from the bald patch that served as a mound, and the chain-link took each one with a shiver and dropped it into the snow, and he walked over and picked it up and walked back and threw it again.", sfx: 'rattle' },
      { n: "He saw her coming down the path and didn't stop. He threw one more. Then he stood with the next ball in his hand and his breath going up in the light." },
      { s: 'junpei', f: 'neutral', t: "...Ken told you. I told him to tell you. I'm not, like, sneaky. I'm just dramatic." },
      { choose: [
        { t: "You scared me.", notes: 3, then: [
          { s: 'junpei', f: 'sad', t: "Yeah. I figured. The couch thing." },
          { s: 'junpei', f: 'flustered', t: "I said I was kidding. I wasn't. I'm sorry. I just— I needed to be somewhere nobody was counting me for an hour." }
        ] },
        { t: "(Pick a ball out of the bucket. Throw it at the backstop.)", notes: 3, then: [
          { n: "She took one out of the bucket. It was cold and gritty and swollen with damp, and she threw it, badly, and it hit the chain-link a meter off where she'd aimed and dropped in the snow." },
          { s: 'junpei', f: 'happy', t: "Terrible. That was a terrible throw. Do it again. You gotta let it go sooner, you're hanging on to it." }
        ] },
        { t: "You took the glove.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "He gave it me. Dad. Last week. He said a glove's for throwing, not for keeping under your arm. He's got sayings now. He's insufferable. I love it." }
        ] }
      ] },
      { n: "They threw for a while. Into the backstop, both of them, the balls hitting the wire with a sound like a hand slapping a fence and dropping, and the snow coming down between them in the light. He didn't talk. That was how she knew. Junpei talking was weather. Junpei not talking was a storm sitting out over the water deciding.", sfx: 'rattle' },
      // CG: eqx-junpei-snow-bench — (102F, Dec 28) rank 8, the bench
      { ifFlag: 'dead.junpei', then: [], else: [{ cg: 'eqx-junpei-snow-bench' }] },
      { n: "Then he sat down on the bench, in the snow, without brushing it off, and took the betting book out of his jacket." },
      { n: "The grid had gone on through November and into December, page after page, the house and the guesthouse and the boarding house and the parents, and the town on its own pages in the frog book folded in at the back. She read the rows the way she read them now, the way you read names on a wall." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "Shinjiro's row, with its frying pan, and white boxes from the twenty-third of October on. Not crossed. *EMPTY ≠ GONE*, at the top of every page now, in Junpei's capitals." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "Aigis's row. A tick every morning from the eighth of April to the twenty-second of November, not one missed. Then white. And beside the first white box, in pencil, very small, the thing she'd said to him on the roof in April, which he'd written down that day and copied in again: *ask me first.*" }
      ], else: [
        { n: "Aigis's row, unbroken from April. Beside the twenty-second of November, small, in pencil, a note: *didn't have to be asked. wants to be.*" }
      ] },
      { n: "And a new row at the bottom of the school names. *EDOGAWA-SENSEI.* He'd been on since the summer, Junpei said, because he'd seen him twice, because that was the rule. A tick every day through the ninth of December, the morning they'd found him. Then white." }, // Dec 13 2026 (review) (month pin)
      { s: 'junpei', f: 'sad', t: "I ticked him that morning. Before. At seven. At breakfast. I didn't know yet. I ticked him and he was already in the tree." },
      { s: 'junpei', f: 'serious', t: "So I've been ticking dead guys, Sol. That's what I found out. That's what the grid is. You tick it at seven, and by eight you don't know. It doesn't count anything. It just *hopes*, with lines." },
      { ifChoice: { 'asks.junpei': 'yes' }, then: [
        { n: "He turned the page. The arrow he'd drawn off the edge of the grid that night was still there in the book, and he'd extended it, page after page, a faint blue line running along the top of every grid since, past every date, off every edge, onward. Lately the pen had pressed so hard that it had torn through in places.", sfx: 'page' }, // Dec 13 2026 (review) (month pin)
        { s: 'junpei', f: 'serious', t: "You said hold on to all of it. I'm holding on to all of it. I do the grid three times a night now. Seven, one-oh-five, and four, 'cause four's when Mrs. Kim's awake and somebody should check she's still in the chair." },
        { s: 'junpei', f: 'sad', t: "And it keeps getting holes in it. It doesn't matter how hard I hold. People keep falling out the bottom." }
      ], else: [
        { ifChoice: { 'asks.junpei': 'no' }, then: [
          { s: 'junpei', f: 'neutral', t: "You told me you can't hold on to everybody. On the couch. I said I'd do it anyway. I did it anyway." }, // Dec 13 2026 (review) (month pin)
          { s: 'junpei', f: 'sad', t: "You were right. That's all. I just wanted to tell you out here where nobody's ticking. You were right and I'm still doing it." }
        ], else: [
          { s: 'junpei', f: 'neutral', t: "I still got the THEIRS column. People keep writing in it. Your mom wrote *here* in Korean and then in English. Mrs. Kim wrote *ask my husband*. Your Incheon dad didn't write anything. He just put his thumb on it. Hard. There's a print." },
          { s: 'junpei', f: 'sad', t: "Theirs to say. You were right. It's the only bit of the book that doesn't hurt. It's the bit I don't get a say in." }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "Can I tell you a thing. On the record." },
      { s: 'junpei', f: 'serious', t: "The window. On the Doorstep. Our street upside down. I went back. Tuesday, at the end of the night, when you guys were going up the rope. I didn't go up to it. I stood under it." },
      { s: 'junpei', f: 'serious', t: "And she looked at me." },
      { n: "He said it to the snow between his shoes." },
      { s: 'junpei', f: 'sad', t: "All those times she never looked. She just drew. And Tuesday she stopped drawing and turned round on the sill, upside down, and looked right down at me. And it was her face. It was exactly her face, Sol. Everything. The— everything." },
      { s: 'junpei', f: 'sad', t: "And she smiled. And she never smiled like that. Not once. Not even at the end. That's how I knew. She'd never smile at me like she was *glad*. She'd have looked annoyed. She'd have said *you're late*." },
      { s: 'junpei', f: 'serious', t: "And she said there was room on the sill. She patted it. Like, right here. Room for two." },
      { n: "The light on its pole buzzed. The snow came down. Down the river, on the far bank, somebody's window went dark." },
      { s: 'junpei', f: 'neutral', t: "And I almost. I'm not gonna lie. On the record. I put my foot on the drainpipe." },
      { s: 'junpei', f: 'neutral', t: "And then on the comms I heard Aki-senpai. Way up the shaft. Counting. Out loud. Like he does. *Sixty-eight, sixty-nine.* And I thought, if I go up there, who's gonna get his hand open." },
      { s: 'junpei', f: 'happy', t: "So I took my foot off the drainpipe. 'Cause of Aki-senpai's dumb hand. That's the reason. That's the stupidest reason anybody ever didn't climb up to a ghost." },
      { s: 'junpei', f: 'serious', t: "It's mine, though. You get that? Nobody told me. Nobody asked. I picked it. I picked the dumb hand." },
      { choose: [
        { t: "(Sit down in the snow beside him. Shoulder to shoulder.)", notes: 3, then: [
          { n: "She sat down beside him on the snowy bench, and the cold came straight through her skirt, and she didn't care. He leaned. Not much. Then all the way, his whole shoulder, his head against hers, and they sat like that under the light with the betting book open on his knee getting snowed on.", sfx: 'soft' },
          { s: 'junpei', f: 'sad', t: "...I'm glad I didn't. I want that on the record. I'm really glad." }
        ] },
        { t: "You picked right.", notes: 3, then: [
          { s: 'junpei', f: 'neutral', t: "Yeah? It didn't feel right. It felt like taking my foot off the only drainpipe in the world." },
          { s: 'junpei', f: 'sad', t: "...But yeah. Yeah. I think so too. I think she'd say so. Annoyed. *Obviously, idiot.*" }
        ] },
        { t: "Next time, take me down with you.", notes: 2, then: [
          { s: 'junpei', f: 'surprised', t: "To the window? No. No way. That's my thing. You've got like nine things." },
          { s: 'junpei', f: 'neutral', t: "...Okay. Maybe. If I'm gonna go stand under it again, I'll tell you first. That's a deal. That's a box in the book." }
        ] }
      ] },
      { s: 'junpei', f: 'neutral', t: "So here's the thing. The real thing. The reason I'm out here throwing at a fence." },
      { s: 'junpei', f: 'serious', t: "One of these days his hand's gonna close on something that isn't a rail. Something big. And he's not gonna let go. He told me, on the roof. He said, I won't let go on my own, somebody's gonna have to make me." },
      { s: 'junpei', f: 'serious', t: "And I've got the fast hands. I've been doing jars. But you can't pry a guy's hand off something big. Not if he's holding on with his whole life. You gotta make him *want* to open it. You gotta yell the thing." },
      { s: 'junpei', f: 'sad', t: "And I don't know what the thing is, Sol. I've got the loudest voice in the dorm and I don't know what to yell. *Let go?* Nobody lets go 'cause you yell let go. I've had people yell let go at me my whole life." },
      { choose: [
        { t: "Tell him it's my call. He's been saying it all year. He'll hear it.", notes: 3, flag: 'eqx-junpei-her-call', then: [
          { n: "He looked at her. Then away, at the backstop, at the snow coming down through the light, and she watched him try it out in his mouth without saying it, the way he tried out jokes in the shower." },
          { s: 'junpei', f: 'neutral', t: "...It's her call." },
          { s: 'junpei', f: 'serious', t: "*It's her call, senpai.* Yeah. Yeah. He'd hear that. He'd hear that through a wall. That's his whole thing, that's the one thing he says that he doesn't know he says." },
          { n: "He got the pen out and wrote it on the inside of the back cover of the betting book, under the window floor and its empty box, in his biggest capitals: *IT'S HER CALL.* And underlined it twice. And then, because he was Junpei, drew a tiny megaphone.", sfx: 'scratch' }
        ] },
        { t: "Tell him you need him. Tell him to let go for you.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "For me? Nah. He'd hold on harder. That's how he works. You need him, he grips. That's the problem." },
          { s: 'junpei', f: 'neutral', t: "I'll figure it out. I got time. Right? I got till whenever." }
        ] },
        { t: "You'll know what to yell when you need to.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "That's what everybody says about clutch hitting. Then you get up there and your mouth goes dry." },
          { s: 'junpei', f: 'happy', t: "...But okay. I'll trust the process. I'm a process guy now. I've got three notebooks." }
        ] }
      ] },
      { n: "He turned to the front of the betting book. Past the old odds, past Season Two's stupid bets in five people's handwriting, to a fresh page near the back that he'd ruled off with a ruler that hadn't slipped this time." },
      { n: "*FINAL BET OF THE SEASON.* And under it: *EVERYBODY MAKES IT TO MARCH.*" },
      { s: 'junpei', f: 'neutral', t: "I've had everybody bet. Hanni bet *obviously*. Haechan bet a song. Mitsuru-senpai bet a thousand yen in actual yen, she put the note in the book, look, it's paper-clipped. Your dad bet his watch. Ken bet his whole allowance and then asked if he could bet it twice." },
      { s: 'junpei', f: 'neutral', t: "Everybody's in but you. You wanna get in?" },
      { choose: [
        { t: "(Bet on everybody.)", notes: 3, flag: 'eqx-junpei-bet-all', then: [
          { n: "She took the pen and wrote under the others. *Sol: everybody.* He read it upside down.", sfx: 'scratch' },
          { s: 'junpei', f: 'neutral', t: "No stake. You didn't put a stake." },
          { s: 'solar', f: 'serious', t: "Everybody's the stake." },
          { s: 'junpei', f: 'sad', t: "...Yeah. Okay. That's the house's line too. Same bet. I'll take it." }
        ] },
        { t: "(Bet on him. Write his name and nothing else.)", notes: 3, flag: 'eqx-junpei-bet-him', then: [
          { n: "She took the pen and wrote *Sol: Junpei.* Nothing else. He read it upside down, and his face did something under the light that he didn't have a joke ready for." },
          { s: 'junpei', f: 'flustered', t: "...That's a terrible bet. Long odds. I'm a long shot, Sol. I'm, like, a guy who got hit by a pitch on purpose to get on base." },
          { s: 'solar', f: 'happy', t: "I like long shots." },
          { s: 'junpei', f: 'sad', t: "...Okay. It's in the book. I can't take it out now. That's the rule. Once it's in the book it's in." }
        ] },
        { t: "Don't run that book, Junpei.", notes: 2, then: [
          { s: 'junpei', f: 'serious', t: "Gotta. Without odds it's just hoping. Odds are hoping with math. It's way more respectable." }
        ] }
      ] },
      { n: "At the bottom of the page, under all the bets, he'd left a line. One line, ruled, with his name at the start of it in small capitals and nothing after. *IORI:* and a long blank." },
      { s: 'junpei', f: 'neutral', t: "That's mine. I don't bet. I'm the house." },
      { s: 'junpei', f: 'happy', t: "But I left it open. In case. You never know. Maybe in March the house plays a hand." },
      { n: "He closed the book. He held it shut on his knee with both hands, the way you'd hold a door shut against wind. The snow had settled on the cover while it was open and he didn't brush it off.", sfx: 'book-close' },
      { s: 'junpei', f: 'neutral', t: "Okay. Last thing. Then we go home, 'cause your feet are wet and Mitsuru-senpai's gonna make a face." },
      { s: 'junpei', f: 'sad', t: "Promise me you'll be on the couch. In March. Bench guy. You on the bench, me on the couch, the Giants losing. That's it. That's the whole ask. Just promise me that." },
      { n: "He said it lightly. He said it in the joke voice. And he looked at her while he said it with the snow on his eyelashes and no joke anywhere in his face, the way he'd looked at her once across the black glass of a dead TV and asked her if it was all right to hold on to everything." }, // Dec 13 2026 (review) (month pin)
      { choose: [
        { t: "Bench. March. Giants losing. I promise.", notes: 3, tally: { cakes: 1 }, flag: 'eqx-junpei-promise', then: [
          { n: "His whole face went. The grin, the real one, the one that made him look twelve." },
          { s: 'junpei', f: 'happy', t: "...Yeah? Okay. {^Okay!^} That's in the book. That's a lock." },
          { n: "He wrote it in, on the grid, beside her name, past the last date, in March, in a box he ruled right then on his knee in the snow: a tick. In advance. The first tick he'd ever made for a day that hadn't come yet. He looked at it, pleased, and put the book away." }
        ] },
        { t: "I'll be wherever I choose to be in March. Tonight that's here.", notes: 3, tally: { choose: 1 }, flag: 'eqx-junpei-promise-mine', then: [
          { s: 'junpei', f: 'sad', t: "...That's not a promise. That's a Sol thing. That's a theirs thing." },
          { s: 'solar', f: 'serious', t: "It's a true thing." },
          { n: "He looked at her a long time. Then he laughed, short, through his nose, and bumped her shoulder with his." },
          { s: 'junpei', f: 'neutral', t: "Yeah. Okay. Tonight's here. I'll take tonight. I'll tick tonight." },
          { n: "He ticked it. Tonight. Not March. One clean box, in the snow, under the light." }
        ] },
        { t: "(Pick a ball out of the bucket and throw it to him instead of answering.)", notes: 2, then: [
          { n: "She threw it. Underhand, gently, across the snow. He caught it barehanded, out of habit, and swore, and shook his hand out, and grinned." },
          { s: 'junpei', f: 'happy', t: "That's a dodge. That's a total dodge. That's the most leader thing you've ever done." },
          { s: 'junpei', f: 'neutral', t: "...Okay. I'll ask again later. I'll ask in, like, February. Be ready." }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-winter', music: 'dorm', soft: true },
      { n: "They walked home along the river with the bucket between them, a handle each, and the snow stopped halfway, and the town went on being there: the bakery's shutter, the konbini's light, the blue roof dark at the bottom of the hill. He ticked them in the frog book as they passed, without stopping, one-handed, a boy on his rounds.", sfx: 'steps-snow' },
      { ifEvent: 'eqx-1221', then: [
        { n: "He didn't look toward the river street. Not since the eclipse. Nobody did. The house with the persimmon tree stood empty at the end of it with its gate open, and Junpei walked the long way round it every night now, a whole extra block, and ticked the people on the other side." }
      ] },
      { n: "In the lounge Mrs. Kim was asleep sitting up in her armchair with the TV on low and Mr. Kim on the floor at her feet, and Junpei turned the TV down another notch without being asked and put a blanket over Mr. Kim, who said *thank you, funny boy* without waking, and then lay down on the couch, lengthwise, at last, and put his wet socks in her lap." },
      { s: 'junpei', f: 'happy', t: "Gross. I know. Bench guy's gotta take the bad with the good." },
      { n: "He got the reel out and wrote in it, and tipped it so she could read." },
      { n: "*December. Snow. Couch was empty for one hour. Sorry. Threw at a fence. Final bet's in. House left a line open.*" },
      { n: "And under it, after the pause, the one where the pen hovered and the joke didn't come:" },
      { n: "*Note to self. It's her call. Yell it.*" },
      { n: "In the morning, on her desk, when she came back from brushing her teeth, there was a blue notebook with soft corners. HIGHLIGHT REEL. VOL. 2. On top of it, a strip of white tape, which he must have stolen from Akihiko's roll, and on the tape, in his big careless capitals:" },
      { n: "*HOLD THIS FOR ME TILL MARCH. NOT AN ASK. A SCHEDULING NOTE. I KEEP LOSING STUFF.*" },
      { n: "She held it. She sat on the end of her bed in her pajamas with the blue cover against her chest, the way she'd held volume one on a cold roof in another year, and listened to him downstairs at the table at seven sharp with his pen, tick, tick, tick, tick, all the way down, every name, and the long pause in the middle where the empty ones were; and then, very softly, the last one." }
    ] },
    // Rank 9 (after 1/8, Saturday; winter): the lounge, then the river street at six (oka path: the empty boarding house,
    // Mr. Iori at the floured long table every evening since 12/22; fetching him home) or the Iori flat (the blue room,
    // painted). Reads eqx-iori-supper, eqx-junpei-room-go / -his, eqx-junpei-promise / -promise-mine, dead.shinjiro, dead.aigis.
    // Nothing here changes 1/20: the kept are already decided. Sets eqx-junpei-fetch (Solar goes on the fetch) or
    // eqx-junpei-blue (she paints the blue room with them). Cosmetic.
    { after: '1/8', title: '9: the fetch', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'dorm', scene: [
      { bg: 'iwatodaidorm-livingroom-night-winter' },
      { n: "January came in hard and bright and nobody trusted it. The sky over the river was a clean cold blue all week, the kind of sky you saw on calendars, and the frost on the dorm's front step didn't melt till noon, and every afternoon at five the light went from gold to nothing in about the time it took to put the kettle on, and the household drew the curtains early, all of them, without anybody saying they should." },
      { n: "Junpei was joking again. That was the first thing anybody would have told you about January. He'd gone three days without one after the tin, three whole days of eating what was put in front of him and going up to his room, and then on the fourth day he'd come down to breakfast and said something terrible about Akihiko's hair, and the whole table had laughed much harder than the joke deserved, the way you'd laugh at a man who'd come back from a long way off and was still standing in the door with his bag." },
      { n: "He was on the couch. Lengthwise. The Giants weren't on; there was no baseball in January, he said, it was the cruellest month, and so he was watching a cooking program with the sound down and doing the grid on his knee and keeping one eye on the clock over the kitchen door, which said a quarter to six." },
      { s: 'junpei', f: 'neutral', t: "Sol. Good. You're here. You're on the bench. Don't get comfortable, though. Bench is mobile tonight." },
      { ifFlag: 'eqx-iori-supper', then: [
        { s: 'junpei', f: 'neutral', t: "I gotta go get my dad. It's six. I go get him at six." },
        { n: "He said it the way you'd say you had to go and get milk. He got up and put his jacket on and checked the pocket for the frog notebook, and the other pocket for something else, and stood in the lounge doorway with his hand on the frame, not going yet.", sfx: 'cloth' },
        { s: 'junpei', f: 'serious', t: "You can come. I'm not asking. I'm saying the bench is mobile. You can stay right here and it's still a bench." },
        { choose: [
          { t: "(Get your coat.)", notes: 3, flag: 'eqx-junpei-fetch', then: [
            { n: "She got her coat. He watched her do it and didn't say anything, and didn't make a joke, and held the front door for her, and Koromaru lifted his head off his paws as they went past and watched them go all the way down the step and along the street, the way he watched anybody go anywhere now." }
          ] },
          { t: "Where is he?", notes: 2, then: [
            { s: 'junpei', f: 'sad', t: "Where do you think. Come on. I'll show you. It's easier to show you. I've been not telling anybody for weeks and it's making my teeth hurt." }, // Dec 13 2026 (Kat's answers) (rank 9 can play well after 1/8)
            { n: "She got her coat." }
          ] }
        ] },
        { place: 'Iwatodai · River Street', time: 'Evening', bg: 'eqx-dorm-street-night', music: 'eerie', soft: true },
        { n: "They went down the hill in the dark with their hands in their pockets. He didn't take the long way round. He took the short way, straight down the river street, past the post office, past the place where Koromaru sat down now and wouldn't go on, and the street got quieter as they went, the windows fewer, the streetlamps further apart, until they were walking down the middle of it because nobody else was.", sfx: 'steps-concrete' },
        { s: 'junpei', f: 'neutral', t: "Every night since the twenty-second. Six o'clock. He puts his good coat on. He shaves. He combs his hair with water like he's going to a wedding. {_And he walks down here._}" },
        { s: 'junpei', f: 'neutral', t: "He doesn't know he does it. I asked him. I asked him on the second night, I said Dad, where'd you go, and he said nowhere, he said he went for a walk. He wasn't lying. He doesn't lie anymore. He just doesn't know." },
        { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate-night-winter', soft: true },
        { n: "The gate was open. It was always open now. Somebody kept leaving it off the catch, Junpei said, and he'd stopped closing it, because closing it didn't do anything except make the latch sound in the dark behind you, and he didn't like the latch sound." },
        { n: "The house was dark. All of it. No lamp in the front room, none upstairs, the shoji gray and blank. Only at the back, through the passage, down at the end where the long table was, there was a light. Not electric. Something lower and yellower. A candle, or a lamp somebody had found." },
        { n: "They went in in their shoes. Junpei didn't even look at the slippers on the step any more. All the pairs, still turned to face the door.", sfx: 'steps-wood' }, // Dec 13 2026 (Kat's answers) (head count loosened)
        { place: 'The Oka Boarding House · The Long Table', time: 'Evening', bg: 'eqx-oka-dining-room', soft: true },
        { n: "He was at the table." },
        { n: "Halfway down the long side, in his good coat, a gray wool one with the collar turned up, sitting very straight with his hands folded on the table in front of him the way you'd fold them in church. Shaved. His hair combed flat with water. The flour lay over everything still, the bowls and the cups and the folded napkins, the way it had lain since the day they'd opened the tin, and it lay on him too, a little, on the shoulders of the coat, on the backs of his folded hands, as if he'd been sitting there while it settled." },
        { n: "He was smiling. A small pleased patient smile, at the empty place across the table from him. The smile of a man waiting for the food to come out, in a house where the food always came out." },
        { n: "There was an oil lamp beside him. Lit. Nobody in the house had an oil lamp. Nobody knew where it came from. Junpei said it was lit every night when he got there and he blew it out every night when they left, and it was lit again the next night, and he'd stopped asking." },
        { s: 'junpei', f: 'neutral', t: "Hey, Dad. It's me. It's six-twenty. Time to go home." },
        { n: "Mr. Iori turned his head. Slowly. He looked at his son in the doorway and his face did nothing for a moment, the smile staying exactly where it was, as if it had been left there and nobody had come back for it. Then he blinked, and it was him." },
        { s: 'mriori', t: "...Junpei. What are you doing here? I was just... I came for a walk." },
        { s: 'junpei', f: 'neutral', t: "Yeah. I know. Long walk. Come on. You're getting flour on your good coat." },
        { n: "He went down the long table and stood behind his father's chair and brushed the flour off his shoulders, both sides, with the flat of his hand, the way you'd brush snow off somebody who'd come in from outside, and his father let him, and looked up at him over his shoulder with an expression Solar couldn't read, puzzled and fond and somewhere very far back, frightened." },
        { n: "In front of the empty place across the table, where Mr. Iori had been smiling, there was a plate. And on the plate, white, round, fresh, dusted with flour so fine it was almost not there, a rice cake." },
        { n: "Nobody had set it. Solar knew that the way she knew the shape of her own room in the dark. The tin had been empty since the twenty-second; she'd watched Mitsuru take it away in a sealed bag. And there it was, soft, new, on a clean plate, in the place you'd set for somebody you'd been expecting." },
        { s: 'junpei', f: 'serious', t: "Don't. Don't look at it. I don't look at it. It's there every night. It's {_never_} been touched. He never touches it. He just sits and smiles at it like it's a person." },
        { choose: [
          { t: "(Pick up the plate. Take it out to the garden. Tip it into the dark.)", notes: 3, then: [
            { n: "She picked up the plate. It was warm. She didn't think about that. She carried it down the passage and out of the back door into the garden, where the persimmon stood black and bare against a sky full of hard little stars, and the capped well sat in the frost with its sign on it, and she tipped the rice cake off the plate into the dark under the tree and heard it land, soft, on the frozen ground, like something that had been dropped from a height.", sfx: 'plate' },
            { n: "When she came back in, Junpei had his father's coat buttoned to the collar and was holding his elbow. He looked at her and at the empty plate, and nodded once, a thank-you he didn't have time for." }
          ] },
          { t: "(Blow out the lamp.)", notes: 2, then: [
            { n: "She bent and blew out the lamp. The flame went sideways and out, and the dark came down over the long table all at once, and for one second, in the dark, she heard somebody at the far end of the room, at the head of the table where nobody sat, draw a breath as if to say something, and not." },
            { n: "Then Junpei's phone came on, a square of blue light, and he was standing there with his father's arm through his, and there was nobody at the head of the table, and there never had been." }
          ] },
          { t: "Junpei. Let's go. Now.", notes: 2, then: [
            { s: 'junpei', f: 'neutral', t: "Yeah. Yeah, we're going. Dad. Up. Arm. There you go." }
          ] }
        ] },
        { place: 'Iwatodai · River Street', time: 'Night', bg: 'eqx-dorm-street-night', music: 'tender', soft: true },
        { n: "They walked him home between them. Up the river street in the dark, Junpei on one side and Solar on the other, the old man's arm through his son's, and he talked the whole way, cheerfully, about nothing: the price of cabbages, the bus timetable, a man at the employment office who wore the same tie every day and was, Mr. Iori said, a philosopher. He didn't mention the table. He didn't mention the lamp. He hummed, once, between the post office and the corner, four notes, and Junpei's arm went tight in his, and he stopped." },
        { n: "At the door of the flat, under the outside light, Junpei did the thing he did every night. He took the frog notebook out and showed his father the grid, the page with the Ioris on it, both of them, and the ticks, and pointed at today's box, and his father looked at it, and nodded seriously, and took the pen, and ticked his own box himself." },
        { s: 'mriori', t: "There. Present and correct. Your old man. Go on, go home, you'll catch cold. You and your girlfriend." },
        { s: 'junpei', f: 'flustered', t: "She's not— Dad. She's my leader. I told you. Fourteen times.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
        { s: 'mriori', t: "Leader, then. Go on, leader. Take him home." },
        { n: "The door shut. They heard the chain go on, and the bolt, and then, after a moment, the second bolt, the one Junpei had bought in December and fitted himself, crooked.", sfx: 'door-close' },
        { n: "Junpei stood on the step looking at the door for a long time." },
        { s: 'junpei', f: 'sad', t: "...He'll go again tomorrow. Six. I know he will. I can lock him in, I thought about it, I bought the bolt for that. It's on the inside. {!He's the one who opens it.!}" },
        { s: 'junpei', f: 'sad', t: "You can't bolt a guy in from the inside, Sol. That's the thing nobody tells you. It's his door." },
        { choose: [
          { t: "Then you go and get him. Every night. And I'll come when I can.", notes: 3, then: [
            { s: 'junpei', f: 'neutral', t: "...Yeah. Yeah. That's the plan. That was always the plan. I'm a fetch guy. I'm the best fetch guy in Iwatodai. Koromaru's got nothing on me." },
            { s: 'junpei', f: 'sad', t: "...Thanks. For coming. For seeing it. I needed somebody else to have seen it. So I know it's real and I'm not just a guy walking his dad home from nowhere." }
          ] },
          { t: "You can't hold him every night forever, Junpei.", notes: 2, then: [
            { s: 'junpei', f: 'serious', t: "I know. I know that. It's in the book somewhere. I wrote it down." }, // Dec 13 2026 (review) (Solar said it only on one rank-3 choice; month pin)
            { s: 'junpei', f: 'sad', t: "I can hold him tonight, though. Tonight's on the grid. Tomorrow's a different box." }
          ] },
          { t: "(Take his hand. Walk him home the way you walked his father.)", notes: 3, then: [
            { n: "She took his hand. He looked at it, and then at her, and then laughed, short, through his nose, and didn't take it back. They walked up the hill like that, the two of them, hand in hand in the cold like two kids coming home from a shrine, and he didn't say a word the whole way, which for Junpei was the same as saying a great deal." }
          ] }
        ] }
      ], else: [
        { s: 'junpei', f: 'neutral', t: "My dad's painting the blue room. Tonight. He said he'd do it after New Year and he actually did it after New Year, which is, like, the first time in my life a plan's happened on the date it said." },
        { s: 'junpei', f: 'neutral', t: "He's doing it wrong. I know he's doing it wrong. He's gonna do the ceiling last and drip on everything. You wanna come watch him do it wrong? You can tell him. He'll listen to you. He doesn't listen to me, I'm his kid." },
        { choose: [
          { t: "(Get your coat.)", notes: 3, flag: 'eqx-junpei-blue', then: [
            { n: "She got her coat. He did a small victory thing with his fist that he thought she didn't see.", sfx: 'cloth' }
          ] },
          { t: "Is it blue?", notes: 2, flag: 'eqx-junpei-blue', then: [
            { s: 'junpei', f: 'happy', t: "It's SO blue. It's a crime how blue it is. It's like being inside a swimming pool. Come on." }
          ] }
        ] },
        { place: 'Iwatodai · The Iori Flat', time: 'Evening', bg: 'eqx-iori-flat-blue-room', music: 'tender', soft: true },
        // BG: eqx-iori-flat-blue-room — a small spare room in an old Iwatodai apartment at night, newspaper on the floor, half its walls freshly painted a loud swimming-pool blue and half still a tired cream, a ladder, a paint tray, a single bare bulb, a window with frost on it.
        { n: "The flat was two rooms and a kitchen over a shuttered noodle shop by the station, up an outside stair with a rail that shook, and the second room had been, for as long as Junpei could remember, the room where things went: boxes, a broken fan, a bicycle without its front wheel, his mother's sewing machine under a sheet. It was empty now. Newspaper on the floor. A stepladder. And on two of the walls, wet, gleaming under the one bulb, a blue so loud it seemed to hum.", sfx: 'steps-concrete' },
        { n: "Mr. Iori was on the ladder in a pair of overalls that had clearly been bought that day, with the price tag still on the back, painting the ceiling. Paint was running down the roller handle into his sleeve. He looked round when they came in and beamed, a whole-face beam, the one Junpei had." },
        { s: 'mriori', t: "Ah! The leader! Junpei said he'd bring a professional. Tell me honestly. Is it too blue?" },
        { choose: [
          { t: "It's exactly blue enough.", notes: 3, then: [
            { s: 'mriori', t: "Ha! You see? Exactly blue enough. Write that down, Junpei. That's a review." },
            { s: 'junpei', f: 'flustered', t: "I'm not writing that down. I'm not writing down a paint review." },
            { n: "He wrote it down." }
          ] },
          { t: "You're supposed to do the ceiling first.", notes: 2, then: [
            { n: "Mr. Iori looked at the ceiling. Then at the two blue walls under it, which the ceiling was now dripping onto. Then at his son.", sfx: 'drip' },
            { s: 'mriori', t: "...Is that so. Is that so. Well. Now I know. A man learns something every day if he's sober long enough. Four hundred and seventy-eight days, leader. I learned about ceilings." }
          ] }
        ] },
        { n: "They painted till ten. Solar did the skirting with a brush the width of a finger, kneeling on the newspaper. Junpei did the bits round the window, badly, talking the whole time. His father did the ceiling and dripped on both of them and apologized every time, and every time Junpei said *it's fine, Dad, it's fine*, in a voice Solar had never heard him use with anybody else, patient and very gentle, like a man holding a ladder." },
        { ifFlag: 'eqx-junpei-room-go', then: [
          { s: 'junpei', f: 'neutral', t: "I'm moving in. After graduation. You told me to go. I went. Well, I'm going. He's painting it because I said yes. That's what this is." } // Dec 13 2026 (review) (month pin; rank 7 can play in December)
        ] },
        { ifFlag: 'eqx-junpei-room-his', then: [
          { s: 'junpei', f: 'neutral', t: "I haven't said if I'm moving in. You said it was mine. He's painting it anyway. He says a room should be ready whether anybody comes or not. He says that's what rooms are for." }
        ] },
        { n: "At half past nine Mr. Iori came down off the ladder and stood in the middle of the room with the roller in his hand and turned round slowly, looking at all four walls, the blue and the cream, and said, to nobody in particular, *your mother would have hated this*, and laughed, and then didn't, and Junpei went over and took the roller off him and put it in the tray and stood beside him, not touching, and looked at the walls too.", sfx: 'steps-wood' },
        { s: 'mriori', t: "...She asked me, you know. The landlady. The lady by the river. In the summer. She asked me to supper, and to stay. I nearly did. Did he tell you that, leader? I nearly did." }, // Dec 13 2026 (review) (rank 7 has him go once on one path and never on another)
        { s: 'mriori', t: "I don't know why I didn't. I was lonely. She smelled of bread. And I thought, no, Junpei's got a game on Sunday. That was all. That was the whole reason. A game on Sunday." }, // Dec 13 2026 (review) (same: holds on both rank-7 paths)
        { n: "Junpei didn't say anything. He looked at the wall. His jaw was doing something." },
        { s: 'mriori', t: "They're saying on the street she's gone away. Good riddance, I said. Somebody said that wasn't kind. I said I'm not a kind man, I'm a sober one, it's different." }
      ] },
      { place: 'Iwatodai Dorm · Lounge', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-winter', music: 'dorm', soft: true },
      { n: "Back at the dorm, at eleven, he lay on the couch lengthwise with his shoes still on and the grid open on his chest and didn't write in it. The lounge was dark but for the kitchen light. Upstairs somebody was running a bath. Mrs. Kim was asleep in her chair by the window, sitting up, with her hands folded the way his father's had been folded, and Junpei looked at her hands for a long time.", sfx: 'soft' },
      { s: 'junpei', f: 'neutral', t: "Hey. Sol. Can I ask you a thing for the record. Not an ask. A question." },
      { s: 'junpei', f: 'neutral', t: "When you're holding on to somebody. Like, really holding. How do you know if you're holding them up or holding them down?" },
      { choose: [
        { t: "You ask them.", notes: 3, then: [
          { s: 'junpei', f: 'surprised', t: "...Huh." },
          { s: 'junpei', f: 'neutral', t: "That's it? You just. Ask them. Like, out loud. Hey, am I holding you up or down." },
          { s: 'solar', f: 'neutral', t: "And then you believe what they say." },
          { s: 'junpei', f: 'sad', t: "...That's the hard part. That's always the hard part with you. The believing what they say part." }
        ] },
        { t: "You don't. You find out when you let go.", notes: 2, then: [
          { s: 'junpei', f: 'sad', t: "That's the worst answer anybody's ever given me. That's a terrible answer. That's a horror movie answer." },
          { s: 'junpei', f: 'neutral', t: "...It's true, though. Isn't it. Yeah. I hate it." }
        ] },
        { t: "You're holding him up. I saw.", notes: 2, then: [
          { s: 'junpei', f: 'neutral', t: "Yeah?" },
          { s: 'solar', f: 'neutral', t: "Yeah." },
          { s: 'junpei', f: 'sad', t: "...Okay. Okay. I'm gonna believe that tonight. On the record. Tonight only. I'll ask again tomorrow." }
        ] }
      ] },
      { ifFlag: 'eqx-junpei-promise', then: [
        { n: "He turned the grid's pages to March. The box he'd ruled in December, in the snow, with the tick already in it, beside her name. He looked at it and then shut the book on it, quickly, the way you'd shut a door on a room you weren't ready to go back into.", sfx: 'book-close' }
      ] },
      { ifFlag: 'eqx-junpei-promise-mine', then: [
        { n: "He turned the grid's pages to December. To one clean box, ticked, in the snow, under the light. *Tonight.* He looked at it for a while. Then he ruled a new one, today's, and ticked it, small, and showed her without saying anything." }
      ] },
      { n: "He got the reel out. Volume three. Green this time; he'd given the last one away before it was full. He wrote in it with the pen held over his face, lying down, the way he wrote everything now, and tipped it so she could read." }, // Dec 13 2026 (Kat's answers) (volume two went to Solar unfinished in rank 8)
      { ifFlag: 'eqx-iori-supper', then: [
        { n: "*January. Fetched Dad. Sol came. She saw the plate. Now it's real. Highlight: he ticked his own box.*" }
      ], else: [
        { n: "*January. Painted the blue room. Too blue. Exactly blue enough. Dad did the ceiling last. Highlight: a game on Sunday.*" }
      ] },
      { n: "And under it, after the pause:" },
      { n: "*Note to self. Ask them.*" }
    ] },
    // Rank 10, MAX (after 2/5, Saturday; before the 2/18 op, so it can't play after Junpei's death: deadLink stops it).
    // The riverside ball park in early February, the dorm roof at night. Reads eqx-iori-dead, eqx-reached-iori, eqx-kept-iori,
    // eqx-iori-supper, eqx-junpei-her-call, eqx-junpei-bet-all / -bet-him, asks.junpei, dead.*, eqx-rope-done (if the meter
    // only fills after 2/18 and he lived). The IORI: line stays open (Act V's 3/1 fills it). Sets eqx-junpei-catch (Solar
    // catches his last throw) or eqx-junpei-ball-his (she lets him keep it). Cosmetic. His Persona's MAX evolution is the
    // engine's (rank 10).
    { after: '2/5', title: '10: the house plays a hand', place: 'Iwatodai · Riverside Ball Park', time: 'Daytime', music: 'tender', scene: [
      { bg: 'eqx-riverside-ballpark' },
      { n: "The first week of February had a day in it that didn't belong there. Saturday. The wind dropped in the night and the sun came up over the bay with something in it that had been missing since October, a faint thin warmth like a hand held near your face, and by noon the frost had gone off the riverside ball park and left the dirt dark and soft and steaming a little in the light, and the plum tree by the backstop had three flowers on it. Three. White. Ken had counted them on the way past and reported them at lunch as if they were a sighting." },
      { n: "Junpei was on the mound. Not throwing. Standing on it with the bucket of old balls at his feet and his father's glove under his arm, looking at the backstop, the way you'd look at somebody you'd had an argument with and hadn't made up with yet." },
      { ifFlag: 'eqx-iori-dead', then: [
        { n: "He hadn't been to the ball park since January. Since the twentieth. Since he'd walked down a row in a field at the bottom of the world in the red and found his father standing in it in his good coat, shaved, combed, smiling, with the stalks up through him." },
        { n: "He'd come to the funeral, at the temple, in a borrowed black suit of Akihiko's with the sleeves too long, and stood at the front, and bowed when you were supposed to bow, and not said one word. He hadn't said one word, Yukari said, at the stone either, the first time. Then she'd found him there at midnight a week later talking his head off, the most she'd ever heard him talk, and none of it a joke." },
        { n: "He made jokes now. Some. At breakfast. They came out on time and they were funny and nobody laughed at them the way they'd laughed in January, too hard, a man back from a long way off. They laughed at them normally. He'd asked them to. He'd stood up at dinner on the first of February and said, *okay, new rule, laugh at me like I'm a regular guy, it's freaking me out*, and they had, and it had been the best dinner in weeks." },
        { s: 'junpei', f: 'neutral', t: "...Hey. You came. Ken told you, right? Ken tells everybody everything now. He's like a newspaper. He's got a column." },
        { s: 'junpei', f: 'neutral', t: "First time back. I figured. Three flowers. That's a sign. I don't believe in signs. I believe in this one." }
      ], else: [ { ifFlag: 'eqx-reached-iori', then: [
        { n: "His father had come out of the Kirijo ward on the third. Thin, with the backs of his hands scarred white in little lines, like somebody had drawn on them with a pin, where the roots had come out. He didn't remember the field. He remembered being very happy somewhere and then being very cold. He'd asked Junpei, on the ward, whether he'd been drinking, and Junpei had said no, Dad, four hundred and something days, and his father had cried with relief, which was, Junpei said, the stupidest possible thing to cry about after being planted." },
        { n: "He didn't go down the river street at six any more. There wasn't anything down there to go to. The house was just a house now, empty, cold, with its gate off the catch. Junpei still walked past it every night at six to check, and every night it was empty, and every night he ticked it." },
        { s: 'junpei', f: 'happy', t: "Sol! You came! Dad's coming at two. He says. He's got a lot of opinions about my follow-through now. He had a lot of time to think in the ward." }
      ], else: [
        { s: 'junpei', f: 'happy', t: "Sol! You came! Dad's coming at two. He's bringing the kids' team, they've got the field after us. He coaches now. Assistant coach. He's got a whistle. It's horrible. I've never been prouder." }
      ] }] },
      { ifFlag: 'eqx-rope-done', then: [
        { n: "His hands were still raw. Both palms, across the middle, where the rope had burned them on the climb on the eighteenth. Akihiko's were worse. Akihiko's were bandaged. Junpei kept looking at his own as if they belonged to somebody braver, and then putting them in his pockets." }
      ] },
      { n: "He picked a ball out of the bucket. Old, gray, swollen with a winter's damp. He turned it in his fingers." },
      { s: 'junpei', f: 'neutral', t: "Okay. So. I've been thinking about the thing. The holding thing. Since January. Since that night on the couch. *Ask them.*" }, // Dec 13 2026 (review) (Solar says ask them on one rank-9 choice; the reel note is on every path)
      { s: 'junpei', f: 'neutral', t: "So I asked them. All of them. I went round the house with the grid. I asked everybody. *Am I holding you up or holding you down.* I asked Mitsuru-senpai. I asked Ken. I asked your Incheon dad, through Yunjin, it was very awkward." },
      { choose: [
        { t: "What did they say?", notes: 3, then: [
          { s: 'junpei', f: 'happy', t: "Mitsuru-senpai said *up, Iori, now get out of my doorway*. Ken said *up* and then asked if he could do the grid with me sometimes. Yunjin translated your dad and your dad said one word and Yunjin wouldn't tell me what it was, she just laughed for like a minute." },
          { s: 'junpei', f: 'neutral', t: "Hanni said up. Hyein said both. Hyein's always honest. I like that about her. It's terrifying." }
        ] },
        { t: "You asked Taejoon?", notes: 2, then: [
          { s: 'junpei', f: 'flustered', t: "I asked {^EVERYBODY^}. That's the point of a survey. You don't skip the scary guy, then it's not science." },
          { s: 'junpei', f: 'happy', t: "He said one word. Yunjin wouldn't tell me what. She laughed for a full minute. I've decided it was *up*. That's in the book now. Scientifically." }
        ] }
      ] },
      { s: 'junpei', f: 'serious', t: "And then I asked Aki-senpai. On the stairs. And he looked at me for, like, a long time, and he said *I don't know, Junpei. I've never known that about anybody.*" },
      { s: 'junpei', f: 'serious', t: "And I thought, okay. Okay. That's the guy. That's the one who doesn't know. That's the one I gotta keep an eye on." },
      { ifFlag: 'eqx-junpei-her-call', then: [
        { n: "He took the betting book out of his jacket and opened the back cover. *IT'S HER CALL.* Underlined twice, and the tiny megaphone. Under it now, in pencil, practice: the same three words written over and over in different sizes, the way you'd practice a signature, and in the margin, *(louder)*, *(LOUDER)*, *(say SENPAI first, he likes it)*.", sfx: 'page' }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'junpei', f: 'neutral', t: "I've been practicing. In the shower. Ken thinks I've got a girlfriend called Hercall. I'm not correcting him." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] },
      { ifFlag: 'eqx-rope-done', then: [
        { ifFlag: 'eqx-her-call', then: [
          { s: 'junpei', f: 'happy', t: "And I yelled it. On the rope. I actually yelled it. The best thing I ever yelled in my life. He let go, Sol. He let go 'cause I yelled the thing. It's in the book. It's in the book in red." }
        ], else: [
          { s: 'junpei', f: 'neutral', t: "And on the rope he didn't need it. He let go on his own. He looked up at you and let go. I had the whole thing ready. I had it in my mouth. I'm so glad I didn't need it. I'm so glad." }
        ] }
      ] },
      { n: "He threw the ball. Not at the backstop. Up. Straight up into the white winter sky over the river, as high as he could, and they both tipped their heads back and watched it go, small, smaller, and hang there for a second at the top, and come down. He caught it in his father's glove without looking." },
      { s: 'junpei', f: 'neutral', t: "In April you said you'd pitch. In the other year. On the roof. Lifetime contract. You said yes, you can't take it back." },
      { s: 'junpei', f: 'neutral', t: "I'm taking it back." },
      { n: "He said it lightly. Then he looked at her, and it wasn't light." },
      { s: 'junpei', f: 'serious', t: "Not 'cause I don't want it. 'Cause I want it too much. I've been holding on to it for two years. *My pitcher.* Like it's a thing I own. Like I've got you on the grid in pen and you can't get off." },
      { s: 'junpei', f: 'sad', t: "You don't owe me a pitch. You don't owe me a couch in March. I asked you for that in the snow and you said what you said and it's in the book and I'm leaving it in the book, but it's not a contract. It's just a thing I wanted. Out loud. Once. That's all an ask is, right? A thing somebody wanted out loud." },
      { s: 'junpei', f: 'neutral', t: "So. New deal. No contract. You pitch if you want to. Right now. Today. And if you don't, you don't, and we go get hot chocolate, and I'm still buying." },
      { n: "He held the ball out to her. On his open palm, the glove under his arm, the way you'd hold out food to an animal you didn't want to frighten." },
      // CG: eqx-house-plays — the riverside ball park on a bright February day, a boy in a baseball cap with an old glove under his arm holding a single gray baseball out on his open palm to Solar, the river behind them and a plum tree by the backstop with three white flowers.
      { cg: 'eqx-house-plays' },
      { choose: [
        { t: "(Take the ball. Walk to the mound. Pitch. Because you want to.)", notes: 3, flag: 'eqx-junpei-catch', then: [
          { n: "She took the ball. It was cold and gritty and swollen and it fitted her hand the way it had in another April, wrongly, the seams in the wrong places. She walked to the bald patch that served as a mound. He went and crouched behind the plate, in the dirt, with his father's glove up, the way a catcher does, and she realized she'd never once seen him catch. He always hit. In two years he'd only ever stood at the plate.", sfx: 'steps-snow' },
          { s: 'junpei', f: 'happy', t: "I'm catching. Don't say anything. Throw it. I'm a catcher now. It's my new thing. Catchers are the ones who see the whole field." },
          { n: "She threw it. Overhand, properly, the way she'd watched his father throw, and it went straight, more or less, low and a little outside; and he went for it, sideways, all of him, the way he'd gone up the rope, the way he went for everything, and it smacked into the old glove with a sound like a door closing in another room, and he held it up from the dirt, laughing." },
          { s: 'junpei', f: 'happy', t: "{^STRIKE!^} That's a strike! That's a strike in any league! Somebody write that down!" },
          { n: "Nobody was there to write it down. He wrote it down himself, kneeling in the dirt, in the reel, with the ball still in the glove." }
        ] },
        { t: "(Close his fingers round it. Let him keep it.)", notes: 3, flag: 'eqx-junpei-ball-his', then: [
          { n: "She put her hand over his and closed his fingers round the ball, one at a time, the way you'd fold somebody's hand round something you were giving them, and left her hand there for a second, and took it away." },
          { s: 'junpei', f: 'surprised', t: "...You're giving me my own ball." },
          { s: 'solar', f: 'happy', t: "I'm giving you the pitch. Throw it whenever you want. At anybody. You don't need a pitcher." },
          { n: "He looked at the ball in his fist for a long time. Then he laughed, and it went wrong in the middle, the way a bat cracks, the way it had on a cold roof in another year; and he let it, out there on the mound in the thin sun, and she let him." },
          { s: 'junpei', f: 'sad', t: "...Okay. Okay. That's the best one anybody's ever given me. That's my ball. I'm keeping it forever. I'm gonna be buried with it. Not soon. Like, at ninety. Way after you've all got sick of me." }
        ] },
        { t: "Hot chocolate. You're buying.", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "...{^YES.^} A woman of taste. A woman who knows the value of a free drink. That's the right answer too, you know. There's no wrong answer. That's the whole new deal." },
          { n: "He put the ball in his pocket. It made a lump there, all afternoon, and he kept touching it, the way he touched the folded paper in his cap." }
        ] }
      ] },
      { cg: null },
      { ifFlag: 'eqx-iori-dead', then: [
        { n: "Afterward he sat on the bench by the backstop with the glove on his knee and turned it over and showed her the inside of the wrist strap, where something was written in faded marker in his father's careful square hand that she'd never seen before." },
        { n: "*Iori J. If found please return. He'll want it back.*" },
        { s: 'junpei', f: 'sad', t: "He wrote that when I was eight. I lost it every week. Every week somebody'd bring it back to the door. He'd say, see? He'll want it back. Every week." },
        { s: 'junpei', f: 'sad', t: "...He said yes to supper, Sol. That's all. He was lonely and some lady said come eat. I keep thinking I should have gone and got him that first night in August. I keep thinking if I'd just been a fetch guy sooner." },
        { choose: [
          { t: "You fetched him every night you could. He knew.", notes: 3, then: [
            { s: 'junpei', f: 'sad', t: "...He ticked his own box. Every night. At the door. I used to think he was humoring me." },
            { s: 'junpei', f: 'neutral', t: "He wasn't. Was he. He was holding on too. To the box. To me coming. That was his rope." }
          ] },
          { t: "(Don't say anything. Put your hand on the glove beside his.)", notes: 3, then: [
            { n: "She put her hand on the glove, on the old leather beside his, and he put his on top of hers, and they sat like that on the bench in the thin sun with the river going by, and the three flowers on the plum tree moving a little in a wind she couldn't feel." }
          ] }
        ] }
      ], else: [
        { n: "At two his father came along the river path with a straggling line of children in two hats each behind him like ducklings and a whistle round his neck, and blew it, at nothing, for the pleasure of it, and the children cheered, and Junpei put his face in his hands and said *oh no*, and was smiling into them." },
        { n: "Solar pitched to the kids for an hour, badly, with total commitment. Mr. Iori corrected Junpei's follow-through eleven times. Once, between innings, he stood beside Solar at the edge of the field and watched his son coach a seven-year-old on how to stand at the plate, crouched in the dirt, very serious, with his cap turned round, and said, quietly, not to her exactly, *he gets that from his mother. The patience. Not from me*; and Solar said *he gets some of it from you*, and the old man looked at her, and away, and blew his whistle." }
      ] },
      { place: 'Iwatodai Dorm · Rooftop', time: 'Night', bg: 'iwatodaidorm-roof-night', music: 'tender', soft: true },
      { n: "That night he took her up on the roof. It was cold again; the warm day had been a mistake, and the sky knew it, and had taken it back. The laundry line was bare and the planters were dead and the stars were small and white over the bay and much too many, the way they'd been in another year on another February night up here." },
      { n: "He'd brought the reel. Volume three, the green one. He set it down on the planter with a hand's width of bare frost beside it, like a man laying out evidence with a piece missing.", sfx: 'set-down' }, // Dec 13 2026 (review) (volume two is with Solar (rank 8); there is no red volume)
      { s: 'junpei', f: 'neutral', t: "Okay. Last thing. Then we go in, 'cause your nose is red and Mitsuru-senpai's gonna make a face." },
      { s: 'junpei', f: 'neutral', t: "You're holding volume two. Till March. I asked you to. Scheduling note." },
      { s: 'junpei', f: 'serious', t: "You can give it back now. If you want. Or keep it. I'm not gonna tell you which. I'm practicing not telling people which." },
      { choose: [
        { t: "(Keep it. Say nothing about March.)", notes: 3, then: [
          { n: "She didn't say anything. She didn't give it back. He watched her not give it back and nodded once, slowly, as if she'd said something in a language he was just learning and he'd understood most of it." },
          { s: 'junpei', f: 'neutral', t: "...Okay. Okay. You hold it. That's yours to hold. Not 'cause I asked. 'Cause you're holding it." }
        ] },
        { t: "(Give it back. Put it in his hands. It's his.)", notes: 3, then: [
          { n: "She'd brought it up with her, under her coat. She took it out and put it in his hands, the blue cover soft with handling, and closed his fingers on it." },
          { s: 'junpei', f: 'surprised', t: "...You brought it. You knew I was gonna say that." },
          { s: 'solar', f: 'happy', t: "It was always yours. I was only keeping it warm." },
          { n: "He held it against his chest with both hands. Then he put it on the planter in the gap beside the green one, a series, and looked at the two of them for a long time on the cold planter under the stars." } // Dec 13 2026 (review) (same: two volumes, not three)
        ] }
      ] },
      { n: "He opened the green one, the newest, to the first blank page, and wrote, and this time he didn't tip it so she could read. He wrote for a long time. Then he closed it, and put the reels he had back inside his jacket against his chest, and zipped it up over them, and stood." }, // Dec 13 2026 (review) (same)
      { s: 'junpei', f: 'happy', t: "Highlight reel's done. I mean, it's not done, it's never done, I'm gonna do it till I'm ninety. But that page is done. That's the last page of the first season. You'll see it. Someday. When I'm famous." },
      { s: 'junpei', f: 'neutral', t: "...Thanks, leader. For the whole season. Two seasons. For being on the bench. And for not being, when I needed the bench empty." },
      { n: "He held out his fist. She bumped it. He grinned the real grin, the one that made him look twelve, and went in ahead of her, down the stairs, two at a time, yelling for Ken to come and see something, and Ken yelling back from somewhere that he was asleep, and Junpei yelling that people who were asleep didn't yell; and the house took him back into it, the full loud winter house, the way a river takes back a stone.", sfx: 'run-wood' },
      { n: "She stayed up a minute longer. On the planter, where he'd been sitting, there was a small dent in the frost where the reels had lain. She didn't touch it. She left them for the frost to fill." } // Dec 13 2026 (review) (same)
    ] }
  ],
  // After MAX (rank 10 is before 2/18; if he dies on 2/18 the link is lost and none of these play). Shown in order, then rotated.
  afterMax: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', scene: [
      { bg: 'iwatodaidorm-livingroom-night-winter', music: 'dorm' },
      { n: "There was still no baseball in February, so Junpei had found a tape. A season highlights tape from a year none of them had been alive for, bought from the bargain bin at the electronics shop, and he was showing it to whoever sat still long enough, which tonight was Mr. Kim, who didn't understand a word of the commentary and had decided this didn't matter, and Taejoon, who sat at the far end of the couch with his arms folded and his face like a closed shop and hadn't left in forty minutes." },
      { s: 'junpei', f: 'serious', t: "Watch the infield. Watch it. You see that? Every pitch, nine guys deciding at once. It's chess. {|}It's chess with dirt." },
      { n: "Mr. Kim said something in Korean that sounded admiring. Taejoon said nothing, very loudly. When the batter on the tape hit a home run Taejoon's foot moved, once, on the carpet, and Junpei saw it, and pointed at it, and said *THAT. That right there. He's in. He's a fan now. I've converted a scary guy*, and Taejoon looked at him for a long, long moment, and then, unbelievably, very slightly, smiled." },
      { n: "Junpei moved his legs off the cushion beside him without looking, without stopping talking, the way you'd move a bag off a seat on a train for somebody you'd been expecting. She sat. He passed her a mandarin he'd been peeling." },
      { choose: [
        { t: "Who's winning?", notes: 2, then: [
          { s: 'junpei', f: 'happy', t: "Everybody. Nobody. It's from 1983. It's been over for like twenty-eight years. That's not the point. Sit down, you're blocking Mr. Kim." }
        ] },
        { t: "(Eat the mandarin. Watch the infield.)", notes: 3, then: [
          { n: "She ate the mandarin and watched the infield, nine men in old-fashioned uniforms deciding something at once on a bright green field a long time ago, and Junpei glanced at her sideways halfway through an inning, and wrote something down, and didn't show her." }
        ] }
      ] },
      { n: "At ten, without a word, Taejoon got up and went to the kitchen and came back with three cups of barley tea on a tray, one for each of the men on the couch, and then went back for a fourth, and put it down in front of Solar, and went upstairs.", sfx: 'clink' },
      { s: 'junpei', f: 'surprised', t: "...Did that just happen? Did your scary dad just make me tea? Write that down. No. I'll write it down. I've got the pen." }
    ] },
    { place: 'Iwatodai Dorm · Stairs', time: 'Night', flags: ['eqx-her-call'], scene: [
      { bg: 'iwatodaidorm-stairs-night', music: 'tender' },
      { n: "She found the two of them on the stairs at eleven. Akihiko two steps up, Junpei two steps down, both of them sitting with their knees up and their backs against the wall, the way you'd sit in a dugout in the rain. Akihiko's hands were out of the bandages. Raw pink across both palms. He kept opening and closing them, slowly, on his knees, the way you'd test a hinge." },
      { s: 'akihiko', f: 'neutral', t: "...Solar. He's been telling me what I looked like. On the rope. Apparently I looked like a cat in a tree." },
      { s: 'junpei', f: 'happy', t: "A wet cat. A wet cat in a tree who won't come down for the nice fireman. I'm the fireman. In this story." },
      { s: 'akihiko', f: 'earnest', t: "He wrote it in the book. In red. *2/18. IT'S HER CALL. He heard.* With a megaphone. A drawing of a megaphone." },
      { s: 'junpei', f: 'neutral', t: "It's a good megaphone. I practiced the megaphone." },
      { n: "Akihiko looked at his hands. Then at Junpei, two steps down, grinning, in the light from the landing. Something went across his face that he didn't try to hide. He was learning, Solar thought, to leave things on his face." },
      { s: 'akihiko', f: 'earnest', t: "...Thank you. I never said. {|}I'm saying." },
      { s: 'junpei', f: 'flustered', t: "Don't. Senpai. Don't do the thing. I'm gonna cry on the stairs and Ken's gonna count it." },
      { n: "Akihiko reached down and put one raw hand on top of Junpei's cap and pushed it down over his eyes, hard, the way you'd do it to a younger brother, and left it there a second, and took it away; and Junpei sat there with his cap over his face and didn't fix it for a long time.", sfx: 'cloth' }
    ] }
  ]
});
