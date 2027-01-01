/* Persona 3: Equinox · Cherry Kim · Chariot. Link data (femc-equinox-game.html). Format: link fields in
   assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1–6 (from 4/13; her home is Wild-Duck Burger on Sunday, Monday, Wednesday, Friday and Saturday
   afternoons, so 4/14 at the earliest). Ranks 9–10 still to write. Written: ranks 1–8.
   Rank 7 (after 10/27, '7: bread at six': the bakery after school, Junkyu and Asahi on the day shift → the bakery at 4 a.m.
   → 6 a.m. opening): the wall list (five sheets) branches dead.shinjiro (his boxes empty after 10/22; Solar draws a line /
   re-ticks the 22nd / leaves them) else a star on 10/26 (he brought his coat cut in three; Cherry told Hyein). Reads
   eqx-seams (the mothers ticked 11/23, else dashes), ifChoice asks.cherry. The crane sacks stopped 10/27, the morning after
   the fathers left. Mr. Bakery's postcard from Osaka ("BREAD"). A white glove-smear on the outside of the back-door glass
   since 10/28. Sleeve beat (the wind at the back door). Jihoon first customer every day; she checks his wrist at the counter.
   Sets eqx-cherry-first-bun (Solar makes Cherry eat the first bun herself), eqx-cherry-shift (Solar on the rota, Wednesdays
   at four: a keep-alive for 1/20).
   Rank 8 (after 11/28, '8: strawberries': the bakery → the station plaza): practice cake eleven, white with strawberries
   (the real one is 12/21's, day 259; THE CLUB's envelope paid for the strawberries). A second postcard: Mr. Bakery's
   daughter writes he's staying in Osaka "until spring" (the shop is Cherry's till then); stay/go: who opens at six. Reads ifChoice asks.cherry,
   eqx-girls-left (four new rows + Yunjin (sometimes); Kazuha counts with her; she once sold Edogawa a melon bread), eqx-seams (bread to the dorm
   at 6:30; Mrs. Kim remembers the mint chocolate in the lent coat), dead.aigis (a ribbon drawn over the empty boxes; Hyein's
   melon breads) else Aigis's "baseline". Her own ask, not the town's: "count me". Sets eqx-cherry-counted (Solar counts her
   fingers / promises to start at the door): fair, unmarked 1/20 groundwork.
   Rank 4 (after 7/3, '4: sponge': Wild-Duck → the bakery after closing → the station plaza): reads ifChoice asks.cherry,
   ifBefore 7/15. Practice sponges for Jihoon's hundred; a crane-printed sack of warm, too-fine flour on the bakery step
   ("For the bread girl. From the house by the river… Stay sweet."); Mr. Bakery tips it in the drain (it floats) and burns
   the sack. The cake stays a practice cake (the real one is 12/21's, story-act4). Her name on the rota. Sleeve beat: she
   takes Solar's cuff. Sets eqx-cherry-flour-tasted (optional).
   Rank 5 (after 8/20, '5: headcount': Wild-Duck → the guesthouse roof party): reads ifChoice asks.cherry, eqx-equinox /
   eqx-three-breakfasts. She works the door; eighth-grade origin of the job; the roof door's glass shows twelve: a gloved
   woman on the empty end of a bench. Sets eqx-cherry-headcount (they count again together).
   Rank 6 (after 10/1, '6: the key': the bakery, Mr. Bakery gone to Osaka "until I come back"): reads ifChoice asks.cherry.
   Her wall list of the household ticked daily since 9/24, the three mothers with a dash. Her ask lands: not "stop counting"
   but "get off the door". A crane sack on the step every morning; she bins it. Sets eqx-floor-cherry (always; her ask
   floor), eqx-cherry-key (Solar keeps the spare bakery key: a keep-alive object for 1/20). Shape: the stub fields from assets/femc/equinox/data/links.js.
   Solstice's Cherry link is shared memory ("who's really in first", the knockoff, the corner booth, "left wing lower", the
   pinned message, "i'd run"); nothing reads Solstice link standing. HOAX fences hold: the triangle stays open, Jihoon's
   drugs are named only as "clean" / "counting", nothing past the manuscript. Cursing sparing, in her voice.
   Flags this file sets: eqx-cherry-mirror (rank 1: Solar looks back at the restroom mirror). Nothing reads it yet.
   Rank 2 (after 4/23): reads eqx-cherry-mirror and ifAfter 4/29. Sets nothing.
   Rank 3 (after 6/12, Wild-Duck, the station bakery, the canal, the guesthouse kitchen door; branches ifBefore 7/15,
   eqx-hate-club, eqx-last-grain) records her ask: tally asks.cherry (+ cakes / choose). Sets nothing else.
   Round 5 (Nov 20): ranks 9-10. Rank 9 (after 1/2, '9: lucky bags'): New Year bags; nothing white in the shop since the tin, brown
   Osaka flour only, no gloves ever; Theodore gets a row on her wall (a drawn door); the 12/21 cake verdict: eqx-cherry-best |
   eqx-cherry-nearly; "if I'm not here at six": eqx-cherry-find-first | eqx-cherry-open-first. Rank 10 (MAX, after 1/25, '10: off the
   door'; only if alive after 1/20): Solar and Junkyu open at six while she sleeps on purpose; she comes in as a customer; reads
   eqx-reached-cherry (she was kept and pulled out: strapped wrists, "I wasn't counting"), eqx-kept-jihoon, the LE SSERAFIM / Mark dead
   flags; she chooses the door at home for herself; Solar writes CHERRY on the list. afterMax: doing nothing at Wild-Duck. Cast junkyu,
   asahi. [INVENTED] the lucky bags, the rota with Junkyu, Mr. Bakery back in spring. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'cherry', name: 'Cherry', short: 'Cherry', arcana: 'Chariot', numeral: '', from: 'Hoax', kind: 'searcher',
  world: 'H', romance: null, starts: '4/8', lodging: 'guesthouse',
  home: { area: 'strip', spot: 'Wild-Duck Burger', slot: 'after', days: [0, 1, 3, 5, 6],
          hint: 'Afternoons at Wild-Duck Burger on the Strip, in the corner booth, eating other people’s fries.' },
  approach: "Cherry is in the corner booth at Wild-Duck Burger with her arms folded so tightly it looks structural, glaring at a menu like it owes her money, and when she sees you through the window she doesn't wave. She points at the seat across from her.", // Dec 13 2026 (Kat's answers) (approach hint names people Solar already knows)
  cast: { junkyu: 'Junkyu', asahi: 'Asahi' },
  ranks: [
    { after: '4/13', title: '1: off duty', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', music: 'city', scene: [
      { bg: 'wilduckburger' },
      { n: "Wild-Duck Burger at four in the afternoon smelled of fryer oil and wet mop and the sweet chemical vanilla of the soft-serve machine, which was broken, which had a handwritten sign on it that said *sorry!* with a drawing of a crying duck, which had been there, as far as Solar could tell, since last spring. The corner booth had a crack in the red vinyl that pinched the back of your thigh if you sat on the left. Cherry was sitting on the right." },
      { n: "She had her arms folded so tightly it looked load-bearing. There was a tray in front of her with one burger on it, untouched, and an empty carton of fries that had not been hers, because the boy who'd owned them, a second-year from the soccer club, was at the next table looking at the carton with an expression of quiet grief and not saying anything." },
      { n: "She saw Solar through the window. She didn't wave. She pointed at the seat across from her, once, with one finger, like a judge." },
      { s: 'cherry', f: 'neutral', t: "Sit. You're late. I ate his fries while I waited. That's on you." },
      { choose: [
        { t: "(Sit on the left. On the crack.)", notes: 3, then: [
          { n: "She sat on the left, on the crack, and it pinched the back of her thigh exactly as it always had, and she winced, and Cherry watched her wince with deep, quiet satisfaction." },
          { s: 'cherry', f: 'happy', t: "Still there. The crack. Good. I was worried they'd fixed it. Nothing gets fixed in this town, it's the best thing about it." }
        ] },
        { t: "(Buy the soccer kid new fries.)", notes: 2, then: [
          { n: "She went to the counter and bought a large fries and put it down on the soccer kid's table without a word, and he looked up at her like she'd come down from heaven on a cloud, and Cherry, behind her, said *traitor* very clearly, and stole three of them on the way back.", sfx: 'set-down' }
        ] },
        { t: "Who's really in first?", notes: 3, then: [
          { s: 'cherry', f: 'serious', t: "...Don't do that the second you walk in. Sit down. You don't get to open with the good line." },
          { s: 'cherry', f: 'happy-2', t: "Me. Obviously. Sit." }
        ] }
      ] },
      { n: "Up close she looked tired in a way she'd have killed anyone for mentioning. Her eyeliner was perfect. It was always perfect. But she'd done it heavy, and there was a little gray under the outer corners that it didn't quite cover, the gray of somebody who'd been lying awake listening for something, and her nails, which were always done, had been bitten on two fingers of the left hand, down to the quick, and then painted over anyway, very neatly, to hide it." },
      { s: 'cherry', f: 'neutral', t: "So. Jihoon." },
      { s: 'cherry', f: 'serious', t: "He's clean. Since the red. Every day. He thinks I'm not counting. I'm counting. I'm counting so hard. I count in the shower." },
      { s: 'cherry', f: 'neutral', t: "He's going to Game Panic every afternoon to lose money to a crane. That's it. That's his whole vice now. A claw machine. I want to frame it." },
      { choose: [
        { t: "He told me. He's counting too.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "He *told* you? He told you about the counting?" },
          { s: 'cherry', f: 'sad', t: "...He didn't tell me. I found out by watching him do math on his fingers at breakfast like a kid. Of course he told you. Of course he did." },
          { n: "She didn't sound angry. She sounded like somebody who'd been carrying something heavy across a long room on her own and had just found out somebody else had the other end." }
        ] },
        { t: "That's good, Cherry.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "I know it's good. I'm not an idiot. I know exactly how good it is." },
          { s: 'cherry', f: 'serious', t: "That's what scares me. Good things don't happen to us for no reason. Not to him. Not to me." }
        ] },
        { t: "And you? How are you?", notes: 3, then: [
          { s: 'cherry', f: 'serious', t: "Don't." },
          { s: 'cherry', f: 'neutral', t: "...Fine. I'm fine. I'm a great big pile of fine. Ask me again in May." }
        ] }
      ] },
      { s: 'cherry', f: 'neutral', t: "And here's the thing." },
      { n: "She unfolded her arms, finally, and put her hands flat on the table on either side of the tray, and looked at them, at the two bitten nails painted over.", sfx: 'soft' },
      { s: 'cherry', f: 'neutral', t: "At home I've got a job. You know I've got a job. I promised someone. I'm not saying who. I said I'd keep an eye on things. Keep certain people out of certain rooms. Keep you away from certain stupid situations. And I'm good at it. I'm really, really good at it. I'm a fucking bouncer." },
      { s: 'cherry', f: 'serious', t: "Here, nobody's using. Nobody's running for anything. Nobody's posting about anybody. Nobody needs a bouncer. I woke up on the seventh and I went to do my job and there wasn't one." },
      { s: 'cherry', f: 'sad', t: "I'm off duty. For the first time since, like, middle school. I could just sit in a booth. I could eat a burger. I could be some girl." },
      { s: 'cherry', f: 'sad', t: "It's horrible. I love it. Don't tell anyone." },
      { ifAfter: '4/29', then: [
        { s: 'cherry', f: 'serious', t: "...Except the lobby. At the guesthouse. I don't go through the lobby anymore. I go out the kitchen door and round. Everybody does. Nobody's said we're doing it. We're all just doing it." }
      ] },
      { choose: [
        { t: "Then eat the burger, Cherry.", notes: 3, then: [
          { n: "Cherry looked at the burger as if it had been introduced to her for the first time. Then she picked it up and bit into it, enormously, defiantly, holding Solar's eyes the whole time like it was a dare, and chewed, and swallowed, and set it down." },
          { s: 'cherry', f: 'happy', t: "...It's so bad. It's so bad. It's the best thing I've ever eaten." }
        ] },
        { t: "You're allowed to be some girl.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "Am I? Says who? You? You've never been *some girl* in your life. You walked into class on your first day and three people fell in love with you and one of them was the projector." }
        ] },
        { t: "I'm still going to get into stupid situations.", notes: 2, then: [
          { s: 'cherry', f: 'happy-2', t: "Oh, I know. I'm counting on it. You're my retirement plan. I'll be your bouncer on a freelance basis. My rates have gone up." }
        ] }
      ] },
      { n: "She went quiet then. She picked at the burger wrapper, folding it into smaller and smaller triangles, and the soft-serve machine clunked behind the counter like it was trying to get up and couldn't, and outside the window the Strip did its four o'clock: a delivery bike, a man with a sandwich board, a mother pulling a kid past the arcade by the wrist.", sfx: 'thud' },
      { s: 'cherry', f: 'serious', t: "Can I tell you something weird." },
      { s: 'cherry', f: 'serious', t: "The first night. When we woke up. I was under the arcade sign with Jihoon. In the red. Everything stopped. Everybody else a coffin. He was holding my sleeve, I was holding his, we were both like, what the fuck, what the fuck, and I looked at the window of Game Panic to see if my face was as bad as I thought." },
      { s: 'cherry', f: 'serious', t: "And {%my reflection was late.%}" },
      { s: 'solar', f: 'serious', t: "Late?" },
      { s: 'cherry', f: 'serious', t: "Like a video on bad wifi. I turned my head and it turned its head after. Half a second. Less. Like it had to think about it first. Like it was copying me and it wasn't very good at it yet." },
      { n: "She said it flatly, the way she said everything, her whole face deadpan, and only her hands gave her away: the wrapper in them folded down to a hard white wedge the size of a tooth, pressed and pressed between her finger and her thumb." },
      { s: 'cherry', f: 'neutral', t: "Jihoon didn't see it. I didn't tell him. He'd make a joke, and then he'd look, and then he'd never stop looking, and he's got enough to look at." },
      { s: 'cherry', f: 'neutral', t: "So now I check. Every mirror. Every window. Every time. I did my makeup this morning for forty minutes. Not because of the makeup. Because I was watching." },
      { choose: [
        { t: "Was it late again?", notes: 3, then: [
          { s: 'cherry', f: 'neutral', t: "No. Never. Not once. It's been perfect. Right on time. Every single mirror in this whole stupid town." },
          { s: 'cherry', f: 'serious', t: "I don't know which is worse. I keep wanting it to do it again so I know I'm not crazy." }
        ] },
        { t: "Show me. The next mirror.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You believe me." },
          { s: 'solar', f: 'happy', t: "You don't make things up. You don't have the patience." },
          { s: 'cherry', f: 'happy', t: "That's the nicest thing anyone's ever said about me. That's going on my headstone. *She didn't have the patience.*" }
        ] },
        { t: "It was the red. Everything's wrong in the red.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "Yeah. That's what I keep telling myself. Everything's wrong in the red. Coffins, the moon, the stupid humming." },
          { s: 'cherry', f: 'serious', t: "I just never thought *I'd* be {_one of the things that was wrong_}." }
        ] }
      ] },
      { s: 'cherry', f: 'neutral', t: "Okay. Get up. Your liner's a disaster. Your left wing's lower than your right. It's been lower since you walked in and I've been sitting here suffering." },
      { place: 'Wild-Duck Burger · Restroom', time: 'After School', bg: 'eqx-wilduck-restroom', soft: true },
      // BG: wilduck-restroom — a small cramped fast-food restroom with a long mirror over two sinks, harsh fluorescent light, a hand dryer, a sticker-covered paper towel dispenser, a scuffed red door.
      { n: "The restroom at Wild-Duck had one long mirror over two sinks and a fluorescent tube that buzzed like a fly in a jar, and Cherry stood Solar in front of the mirror by the shoulders, the way she'd stood her in front of a bedroom mirror before homecoming with enough hairspray to hold up a building, and took a liner out of her bag and uncapped it with her teeth.", sfx: 'bag' },
      { s: 'cherry', f: 'neutral', t: "Look up. Don't blink. If you blink I'll stab you. With love." },
      { n: "She worked. Fast and close, her breath on Solar's cheek, her free hand flat on Solar's jaw to hold her still. And Solar, looking up, not blinking, could see both of them in the mirror, side by side under the buzzing light: Cherry's face very close and very focused, and her own, tipped back, eyes up, waiting." },
      { n: "Cherry's eyes kept going to the mirror. Not to Solar's face in it. To her own. Every few seconds. A flick, and back. A flick, and back. Checking. The way you check a lock." },
      { s: 'cherry', f: 'neutral', t: "...There. Even. You're not a knockoff anymore. You're a premium knockoff." },
      { n: "She capped the liner. They both looked at the mirror at the same time, the way you do, for the finished thing. Two girls under a bad light. Everything in its place. Cherry turned her head one way and then the other, slowly, deliberately, watching, and the girl in the glass turned with her, exactly, perfectly, at the same time, and Cherry let out a breath Solar hadn't known she was holding." },
      { s: 'cherry', f: 'neutral', t: "Okay. Okay. Right on time. Come on." },
      { n: "She went out. Solar dried her hands. The dryer roared and stopped. And in the sudden quiet, reaching for the door, she glanced back at the mirror the way you'd glance at a room you were leaving." },
      { choose: [
        { t: "(Look. Really look.)", notes: 2, flag: 'eqx-cherry-mirror', then: [
          { n: "She looked. The restroom. The two sinks. The buzzing light. Herself at the door with her hand on the handle, looking back." },
          { n: "Her reflection's hand {%was still on the edge of the sink%}.", sfx: 'glitch' },
          { n: "{_Then it wasn't._} It was on the handle, where hers was. It had always been on the handle. She stood with her heart going hard in her throat and looked at the mirror for a long time, and the mirror looked back at her, perfectly on time, and nothing happened at all." }
        ] },
        { t: "(Don't look. Go after Cherry.)", notes: 2, then: [
          { n: "She didn't look. She didn't know why she didn't. She went out after Cherry with her new eyeliner and the back of her neck prickling as if someone were standing a little too close behind her, and didn't turn round until the door had swung shut.", sfx: 'door-close' }
        ] }
      ] },
      { place: 'Iwatodai Strip', time: 'Evening', bg: 'iwatodai-strip-night', soft: true },
      { n: "Outside the light was going. Jihoon was leaning on the window of Wild-Duck with his hands in his pockets, which neither of them had arranged, which he would say was a coincidence, which it wasn't. He looked at Solar's eyeliner and whistled. He looked at Cherry's face and stopped whistling." },
      { s: 'cherry', f: 'neutral', t: "Don't. Walk." },
      { n: "They walked. Down the Strip, the three of them, toward the station and the guesthouse, the arcade sign coming on above them pink and blue. At the crossing, waiting for the light, Cherry reached out without looking and took hold of Jihoon's sleeve. Just the cuff. Between her finger and thumb. The way you'd hold a little kid's sleeve at a crossing so he wouldn't run out in front of a car.", sfx: 'steps-concrete' },
      { s: 'cherry', f: 'serious', t: "What. Don't look at me. It's a habit. It's a crossing." },
      { n: "Jihoon didn't say anything clever about it. He looked down at her hand on his sleeve, and then at the road, and he let her hold it all the way across, and on the other side she didn't let go, and he didn't make her, and they walked like that, the two of them, half a block, her fingers closed on his cuff and his arm held very still so she wouldn't have to." },
      // CG: eqx-cherry-sleeve — two teenagers seen from behind at a lit city crossing at dusk, a girl in a short jacket holding just the cuff of a boy's sleeve between her finger and thumb, an arcade sign glowing pink and blue above them.
      { cg: 'eqx-cherry-sleeve' },
      { choose: [
        { t: "(Walk on her other side.)", notes: 3, then: [
          { n: "She walked on Cherry's other side. Cherry noticed. She didn't say anything. But her shoulder found Solar's, once, and knocked against it, and stayed, so that the three of them went down the Strip in a row, linked, like a paper chain somebody had cut out of something bigger." }
        ] },
        { t: "You're still on duty, Cherry.", notes: 2, then: [
          { s: 'cherry', f: 'sad', t: "...Shut up." },
          { s: 'cherry', f: 'neutral', t: "Yeah. Okay. Freelance. I said freelance." }
        ] },
        { t: "(Say nothing. Let her have it.)", notes: 3, then: [
          { n: "She said nothing. Some things you only had once, and you didn't have them if somebody pointed at them. She looked at the arcade sign instead, and the evening, and let Cherry have the half block." }
        ] }
      ] },
      { cg: null },
      { n: "At the guesthouse corner they split. Cherry let go of Jihoon's sleeve at last, as if she'd only just noticed she had it, and turned to Solar, and pointed at her eyeliner, once, like a judge." },
      { s: 'cherry', f: 'neutral', t: "Don't touch it. Don't cry it off. Don't let any boys look at it, they don't deserve it." },
      { s: 'cherry', f: 'neutral', t: "Wild-Duck. Same booth. I'll be there. I'm off duty. I've got nothing but time." },
      { n: "She went in. Jihoon lingered a second at the guesthouse door, looking after her, and then at Solar, and something passed over his face, quick, a question he didn't ask, and he went in too." },
      { n: "Walking home alone, Solar passed a shop window, dark, closed, the glass holding the whole Strip behind her in long smeared lights. She didn't look at it. She walked past it at an even pace, eyes front, and only when she was well past did she realize she'd been holding her breath the whole length of the glass, and that she hadn't, not once, wanted to know.", sfx: 'steps-concrete' }
    ] },
    { after: '4/23', title: '2: some girl', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', music: 'city', scene: [
      { bg: 'wilduckburger' },
      { n: "The soft-serve machine was still broken. The sign with the crying duck was still on it. Somebody had added a second duck, crying harder, in a different pen, and a speech bubble that said *same*. Cherry was in the corner booth on the right-hand side of the crack, and she didn't point at the seat this time. She was looking out of the window at the Strip with her chin in her hand, and she didn't see Solar until Solar was sitting down, which had never once happened before." },
      { ifAfter: '4/29', then: [
        { n: "She had a cup of coffee in front of her and nothing else. No tray. No stolen fries. Her nails were done, all ten, a dark red that hadn't been there on Monday, and Solar looked at them and understood the red was there to hide what was under it, because there were three bitten now instead of two." },
        { s: 'cherry', f: 'neutral', t: "Don't look at my nails. I know. I know what they look like." },
        { s: 'cherry', f: 'serious', t: "I cleaned the carpet. At the guesthouse. On the stairs, where Minji was sick. Somebody had to, and Jihoon was sitting there with a cold rice ball in his hands like a little kid, and Jungwon was on the phone, and Jaehyun had Minji. So I got a bucket." },
        { s: 'cherry', f: 'serious', t: "I'm good at cleaning up after. It's literally my whole job. I just walked back into it. Like a coat." },
        { s: 'cherry', f: 'sad', t: "...He still has the rice ball. In his hoodie pocket. It's gone hard as a rock. I can feel it when I hug him. I can't make him throw it away and I can't make myself ask." }
      ], else: [
        { n: "She had a tray. On the tray was a burger she'd eaten all of, the wrapper folded into a perfect small square, and beside it a coffee, and beside that a strawberry milkshake she was clearly drinking on purpose, defiantly, through a striped straw, like a girl in an advertisement." },
        { s: 'cherry', f: 'happy', t: "Look at me. Off duty. I ate a whole burger. I'm drinking a pink drink. I'm some girl." },
        { s: 'cherry', f: 'neutral', t: "Jihoon's past day sixteen. I'm not counting. I'm counting. I'm off duty and I'm counting. Both. Ken says you're allowed both." } // Dec 13 2026 (review) (4/23 is day 17; rank 2 plays from then)
      ] },
      { choose: [
        { t: "(Steal her coffee.)", notes: 3, then: [
          { n: "She took Cherry's coffee and drank some. Cherry watched her do it with an expression of slow, deep betrayal, and then, almost against her will, a small pleased one under it.", sfx: 'clink' },
          { s: 'cherry', f: 'happy-2', t: "...Oh, so it's like that. So that's who we are now. Fine. I'll steal yours forever." }
        ] },
        { t: "Cherry. You okay?", notes: 3, then: [
          { s: 'cherry', f: 'serious', t: "Ask me next month." }, // Dec 13 2026 (review) (rank 2 can play in May or later)
          { s: 'cherry', f: 'neutral', t: "...No. Ugh. Ask me the month after." } // Dec 13 2026 (review) (rank 2 can play in May or later)
        ] },
        { t: "Who drew the second duck?", notes: 2, then: [
          { s: 'cherry', f: 'happy', t: "Me. Yesterday. With a pen I stole off the counter. That duck's been alone for a year. Nobody should be alone with a broken machine for a year." }
        ] }
      ] },
      { s: 'cherry', f: 'neutral', t: "Okay. Get up. We're going shopping. I'm buying something I'd never wear at home." },
      { s: 'solar', f: 'neutral', t: "Why?" },
      { s: 'cherry', f: 'serious', t: "Because I can. Because nobody here's going to see it and think anything. Because I've been wearing black since middle school so nobody notices when I'm standing in a doorway. Come on. You're my witness." },
      { place: 'Paulownia Mall · Clothing Store', time: 'After School', bg: 'clothing-store', soft: true },
      { n: "The clothes shop on Paulownia's second floor played the same four pop songs on a loop and smelled of new cotton and the vanilla candle burning by the till, and Cherry went through the racks like a customs officer, fast, flicking hangers along the rail with two fingers, rejecting everything with a small sound in her throat, until she stopped.", sfx: 'rattle' },
      { n: "It was a sundress. Yellow. Not pale yellow, not tasteful yellow, a loud happy egg-yolk yellow, with thin straps and a skirt that would swing. The kind of dress a girl in a magazine wore on a bicycle with a basket of flowers. Cherry held it up by the hanger at arm's length and looked at it the way you'd look at a dog you'd found in the street, already knowing you were taking it home." },
      { s: 'cherry', f: 'serious', t: "This. This is the stupidest thing in this whole mall." },
      { s: 'cherry', f: 'happy', t: "I'm trying it on. Don't say anything. Don't say a single word. If you laugh I'll put you through a rack." },
      { choose: [
        { t: "It's perfect.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You're not even being sarcastic. Oh my God. That's worse. That's so much worse." }
        ] },
        { t: "You'd look like a lemon.", notes: 2, then: [
          { s: 'cherry', f: 'happy-2', t: "I'd look like a *gorgeous* lemon. The best lemon in Japan. Sit down outside the curtain and wait to be stunned." }
        ] },
        { t: "(Find her a hat to go with it.)", notes: 3, then: [
          { n: "She found a hat. A straw one, wide, with a yellow ribbon, absurd. She held it out. Cherry looked at it, and at her, and her mouth twitched, and she took it without a word and went into the changing room with the dress over one arm and the hat on her head." }
        ] }
      ] },
      { n: "The changing rooms were at the back, three cubicles with curtains, and at the end of the row a three-way mirror, the tall kind with two hinged side panels angled in, so that when you stood in front of it you saw yourself from three sides at once and also, in the angle between the panels, yourself reflected in yourself, again and again, smaller and greener and further off, a long corridor of girls going back into the glass forever." },
      { n: "Cherry came out in the dress. She came out barefoot, scowling, the yellow so bright against her skin it seemed to hum, and stood in front of the three-way mirror with her arms folded, and looked.", sfx: 'cloth' },
      { n: "It was perfect. It was so completely, stupidly perfect that for a second she forgot to scowl, and Solar saw her face do something it never did, open, like a window somebody had pushed up for air. A girl in a yellow dress. Not a bouncer. Not anyone's anything. Some girl." },
      { s: 'cherry', f: 'sad', t: "...Oh. Huh." },
      { s: 'cherry', f: 'sad', t: "If I never went back. Like, hypothetically. Nobody'd need a bouncer. They'd figure it out. Jihoon would figure it out. Everybody's fine without me for like a day at a time. Maybe they'd be fine for longer." },
      { n: "She said it to the mirror. Lightly. Turning a little to make the skirt swing. And it was such a reasonable thing to say, in a yellow dress, in a shop with the same four songs, that Solar almost didn't hear the shape of it, until she did, and felt it go down her back, cold." },
      { choose: [
        { t: "They wouldn't be fine. They'd miss you.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "Missing's not the same as needing. I know the difference. I've been needed since I was twelve. Missed sounds nice. Missed sounds like a vacation." }
        ] },
        { t: "You get to be some girl anywhere. Not only here.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...Anywhere?" },
          { s: 'cherry', f: 'neutral', t: "Say that again at home. Say that to me on a Tuesday at home when somebody's texting me at two in the morning that he's at a guy's place. Say it then." },
          { s: 'cherry', f: 'sad', t: "...No, keep saying it. I like hearing it. I just don't believe it yet." }
        ] },
        { t: "(Don't answer. Fix the strap on her shoulder.)", notes: 2, then: [
          { n: "She didn't answer. She stepped up behind her and straightened the strap on her left shoulder, which had twisted, and smoothed it flat, the way Cherry had held her jaw for eyeliner. In the mirror, three Cherries watched her do it." }
        ] }
      ] },
      { n: "Then Cherry did the thing she'd said she did. Every mirror. Every window. She turned her head, slowly, left, and right, and watched the reflections turn with her. The front one. The two side panels. And then she leaned in, a little, and looked down the corridor in the angle between them, the long green tunnel of girls in yellow going back and back, and started counting them under her breath, the way she'd count in the shower." },
      { s: 'cherry', f: 'serious', t: "{_One. Two. Three. Four. Five. Six—_}" },
      { n: "{_She stopped._}" },
      { n: "Solar looked where she was looking. Far down the glass corridor, eight or nine reflections deep, where the girls were small and green and blurred at the edges, one of them was facing the wrong way." },
      { n: "All the others faced out. Toward the shop. Toward them. Cherry's face, again and again, smaller and smaller, scowling at herself. And one, far back, small, in the yellow dress, had its back to them. As if it were facing further in. As if something was further in, down there in the green, and it had turned round to look.", sfx: 'glitch' },
      // CG: eqx-three-way-mirror — a girl in a bright yellow sundress and a straw hat standing barefoot before a shop's three-way mirror, the reflections running back in a long green corridor; far down the corridor, one small reflection of her has its back turned.
      { cg: 'eqx-three-way-mirror' },
      { n: "{_Then it hadn't._} Then it was facing out like the others, small and green and scowling, and the corridor went back into the glass, perfectly in order, and the shop's speakers played the second of the four songs." },
      { ifFlag: 'eqx-cherry-mirror', then: [
        { s: 'solar', f: 'serious', t: "I saw it. And at Wild-Duck. In the restroom. Mine. The hand on the sink." },
        { s: 'cherry', f: 'surprised', t: "...You saw yours? You saw yours and you didn't tell me?" },
        { s: 'cherry', f: 'serious', t: "I've been walking round for weeks thinking it was just me. Thinking I was the only broken one. You let me." }, // Dec 13 2026 (review) (rank 2 can play well into May)
        { s: 'cherry', f: 'sad', t: "...No. Okay. I wouldn't have told me either. I'd have wanted it to be nothing. Okay. Okay. So it's both of us. That's. Okay." }
      ], else: [
        { s: 'cherry', f: 'serious', t: "You saw it. Tell me you saw it. Don't be nice. Don't be careful. Just say it." },
        { s: 'solar', f: 'serious', t: "I saw it." },
        { s: 'cherry', f: 'sad', t: "...Thank you. God. Thank you. I'm not crazy. {!I'm just haunted.!} That's so much better." }
      ] },
      { cg: null },
      { choose: [
        { t: "(Fold the side panels shut.)", notes: 3, then: [
          { n: "She took hold of the two hinged panels and folded them in, flat, against the middle mirror, so there was only one Cherry, front-on, in yellow, with her arms folded. The corridor was gone. Cherry looked at the single reflection for a long moment and let her breath out.", sfx: 'glass' },
          { s: 'cherry', f: 'neutral', t: "...Good. One. One of me's plenty." }
        ] },
        { t: "Count them again. With me.", notes: 2, then: [
          { n: "They counted together. Out loud, both of them, leaning in, all the way down the green, as far as you could see. Every one faced out. Every one, Cherry's scowl, smaller and smaller, perfectly on time. They got to fourteen and couldn't see any further." },
          { s: 'cherry', f: 'serious', t: "...Fourteen. All right. All right. Fourteen good ones. I'll take fourteen." }
        ] },
        { t: "It's the angle. Mirrors do that.", notes: 1, then: [
          { s: 'cherry', f: 'neutral', t: "Yeah. Sure. The angle. Mirrors turn round sometimes. Famous mirror fact." },
          { s: 'cherry', f: 'serious', t: "You don't have to do that with me. I'm not Jihoon. I don't need it made into a joke so I can carry it." }
        ] }
      ] },
      { n: "She bought the dress. She bought it out of spite, Solar thought, out of pure spite at the mirror, at the whole town, at whatever was down there in the green with its back turned. She paid at the till with her arms still folded and the bag over her wrist like a weapon, and the hat on her head, and didn't take the hat off.", sfx: 'bag' },
      { s: 'cherry', f: 'neutral', t: "I'm wearing it somewhere stupid. A festival. A shrine thing. Somewhere with lanterns, where I can stand around with a candy apple like a girl in a drama." },
      { s: 'cherry', f: 'serious', t: "And if anything turns round in a window while I'm doing it I'm going to turn round right back." },
      { place: 'Iwatodai Strip', time: 'Evening', bg: 'iwatodai-strip-night', soft: true },
      { n: "They walked back down the Strip as the lights came on, Cherry with the bag over her wrist and the absurd hat on, and at the crossing, waiting for the light, her hand went out to her left without looking, the way it always did, the finger and thumb already shaped for a cuff.", sfx: 'steps-concrete' },
      { n: "There was nobody on her left. Jihoon wasn't there. Her fingers closed on the air beside her and held it a second, holding nothing, and then she noticed, and looked down at her own hand, and laughed, short, embarrassed." },
      { s: 'cherry', f: 'neutral', t: "Habit. It's a crossing. My hand doesn't know he's at the arcade." },
      { choose: [
        { t: "(Give her your sleeve.)", notes: 3, then: [
          { n: "She stepped round to Cherry's left and put her own cuff where Cherry's hand had been. Cherry looked at it. Then she took it, between finger and thumb, and held on, and they crossed like that, and on the far side she didn't let go for half a block, and then she did, and didn't say anything, and her ears had gone pink under the straw." }
        ] },
        { t: "You can stop holding on, you know. Sometimes.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "I know. I know I can. I just don't know what my hands are for if they're not holding somebody's sleeve." },
          { s: 'cherry', f: 'neutral', t: "...Holding a candy apple, I guess. I'll practice." }
        ] },
        { t: "(Don't say anything.)", notes: 2, then: [
          { n: "She didn't say anything. The light changed. Cherry put her hand in the pocket of her jacket, firmly, as if to keep it there, and they crossed side by side, not touching, and Solar could see her fingers moving in the pocket the whole way, rubbing finger and thumb together over nothing." }
        ] }
      ] },
      { n: "At the guesthouse they went round to the kitchen door. Cherry always did. Cherry stopped with her hand on it and looked at the small square of glass in the top half of the door, where the kitchen light behind made a mirror of it, the two of them in it, her yellow hat and Solar's face." }, // Dec 13 2026 (Kat's answers) (rank 2 can play before 4/29, when the kitchen-door habit starts)
      { n: "She looked for a long time. Then she turned her head, slowly, and watched the girl in the glass turn with her, and nodded, once, short, the way you'd nod to someone who'd done their job." },
      { s: 'cherry', f: 'neutral', t: "On time. Good girl." },
      { n: "She went in. Through the glass, before the door swung shut, Solar saw Jihoon at the kitchen table look up and see the hat, and his whole face crack open, and Cherry point at him, once, like a judge, before he could say a single word. Then the door closed, and the glass was just glass, with Solar in it, alone, under the yard light.", sfx: 'door-close' },
      { n: "She didn't look at it. She'd learned that much. She turned and went up the hill toward the dorm with her hands in her pockets, and only at the corner did she realize her own fingers were rubbing together in her pocket, finger and thumb, over nothing, the way Cherry's had." }
    ] },
    { after: '6/12', title: '3: the bread girl', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', music: 'city', scene: [
      { bg: 'wilduckburger' },
      { n: "Cherry wasn't in the corner booth. That was the first wrong thing, and Solar stood inside the door of Wild-Duck Burger in the smell of fryer oil and wet umbrellas for a full five seconds with her stomach dropping, scanning the room the way she'd learned to scan rooms this year, before the girl at the counter waved a paper bag at her and said, in English, very carefully, *for you, from the yellow-hat girl*.", sfx: 'bag' },
      { n: "In the bag was a cream bun. Soft, glossy, a little squashed on one side, still faintly warm. Taped to the bag was a napkin with a message in eyeliner pencil, in handwriting that leaned so hard to the right it looked like it was running for a bus." },
      { n: "*Station. The bakery. Come at 5. Don't be late, I'm on the clock. — C.*" },
      { choose: [
        { t: "(Eat the bun on the way.)", notes: 3, then: [
          { n: "She ate it on the way, walking fast down the Strip in the drizzle. The cream inside was cold and sweet and real, the bread pulling apart in soft strings, and it tasted like every bakery in every life she'd had, which was to say, it tasted like a Saturday morning when somebody else had got up first." }
        ] },
        { t: "(Save it for later. Put it in your bag.)", notes: 2, then: [
          { n: "She put it in her bag, carefully, on top of her books. It would be squashed by the time she got there. Cherry would notice. Cherry noticed everything, and would make a face about it, and the face was half the point." }
        ] }
      ] },
      { place: 'Iwatodai Station · The Bakery', time: 'Evening', bg: 'eqx-bakery-inside', soft: true },
      // BG: iwatodai-bakery-inside — a tiny old bakery by a train station at closing: a glass counter with cream buns and melon bread on paper doilies, wooden trays on racks, a flour-dusted back counter, warm yellow light, rain on the window.
      { n: "The bakery by the station was the size of a large closet, warm as an oven because it more or less was one, and smelled so strongly of butter and burnt sugar that it hit you in the doorway like a hand on the chest. Wooden trays on racks, mostly empty at this hour. A glass counter with the last of the day laid out on paper doilies: three melon breads, a curry bun, a row of cream buns like a row of sleeping cats.", sfx: 'chime' },
      { n: "Behind the counter, in a white apron and a white paper cap pinned to the top of her head at an angle that was either deliberate or a crime, was Cherry." },
      { s: 'cherry', f: 'happy', t: "Irasshaimase. That's the only word I know. I say it to everybody. I said it to a pigeon." },
      { n: "There was flour on her forearms to the elbow. There was flour on her cheek, a long pale streak where she'd pushed her hair back, and flour in the creases of her knuckles, and her nails, the bitten ones painted over, had flour packed under them in little white crescents. She held up both hands to show Solar, palms out, like a surgeon." },
      { s: 'cherry', f: 'happy-2', t: "Look at this. Look. I'm the bread girl. I did it. I walked in last week and pointed at the sign in the window and the old man looked at me for like a full minute and then gave me an apron. He doesn't speak English. I don't speak anything. We communicate through bread." }, // Dec 13 2026 (Kat's answers) (rank 3 has no fixed weekday)
      { choose: [
        { t: "You look happy.", notes: 3, then: [
          { s: 'cherry', f: 'serious', t: "Don't say that out loud. You'll jinx it. Somebody'll hear and take it." },
          { s: 'cherry', f: 'happy', t: "...I am, though. I'm so happy it's stupid. I've been happy since the apron. I keep waiting for it to stop." } // Dec 13 2026 (Kat's answers) (rank 3 has no fixed weekday)
        ] },
        { t: "The cap's crooked.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "It's a choice. It's a look. You don't come into my bakery and comment on my look." },
          { n: "She straightened it anyway, with a floury hand, and left a fingerprint on the paper, and didn't notice, and Solar didn't tell her." }
        ] },
        { t: "(Take the squashed bun out and show her.)", notes: 2, then: [
          { s: 'cherry', f: 'surprised', t: "You didn't eat it? I sent you a bun and you didn't— it's ruined. You ruined my bun. That was a gift. That was my first ever bun." },
          { n: "She took it off her, ate half of it in one bite, glared, and gave her the other half back." }
        ] }
      ] },
      { n: "The old man came out from the back with a tray of something, small and bent and silent, in an apron so old it had gone the color of weak tea, and nodded at Solar the way you'd nod at a known quantity, and put the tray on the rack and went back through the bead curtain without a word. Cherry watched him go with the face of somebody watching a war hero.", sfx: 'set-down' },
      { s: 'cherry', f: 'neutral', t: "That's Mr. Bakery. I don't know his name. He's never said it. He gets in at four in the morning. He's got a radio in the back that only plays enka and he sings along with all of it, every word, really badly. It's the best thing I've ever heard." },
      { n: "She took a pinch of flour from a bin under the counter and rubbed it between her finger and thumb, and held it out for Solar to feel. It was coarse. Gritty, almost, a little gray, catching on the skin, the way flour was supposed to feel, the way it felt in every kitchen Solar had ever stood in." },
      { s: 'cherry', f: 'neutral', t: "That's real flour. Feel that. It's rough. You can feel the bits. I didn't know flour had bits. I thought it was all like powder." },
      { n: "She brushed her fingers off on her apron, and didn't say where she'd got the idea that flour was all like powder, and Solar didn't ask, and they both looked at the cream buns for a moment instead." },
      { s: 'cherry', f: 'neutral', t: "Okay. I'm off in four minutes. Act like a customer. Buy something. He's watching through the curtain, he does that, it's like working for a ghost." },
      { place: 'Iwatodai · Station Plaza', time: 'Evening', bg: 'station-concourse-evening', music: 'tender', soft: true },
      { n: "Jihoon was waiting outside under the station awning, with his hood up and his hands in his pockets and the white dog plush sticking out of one of them, head first, as if it too had come to pick her up. He saw Cherry come out in her own clothes with her apron rolled under her arm, and his whole face did the thing it did, cracked right open, and Cherry pointed at him once like a judge before he could say anything." },
      { s: 'cherry', f: 'neutral', t: "Wrist." },
      { n: "He pushed his sleeve back without arguing. On the inside of his wrist, in blue ballpoint, slightly smudged, a number. She took his wrist in both hands, floury, and looked at it the way she'd look at a ticket at a door, and nodded, and let go." },
      { ifBefore: '7/15', then: [
        { s: 'cherry', f: 'neutral', t: "Good. Two digits. Soon it's three. Then I'm buying you a cake. A real one. From Mr. Bakery." } // Dec 13 2026 (review) (rank 3 can play in early July)
      ], else: [
        { s: 'cherry', f: 'happy', t: "Three digits. Three. You know what that is? That's a cake. I already told Mr. Bakery. I drew him a picture. He understood." }
      ] },
      { s: 'jihoon', f: 'neutral', t: "She checks it every morning at breakfast too. Like a customs officer. I could write anything on there. I could write a thousand." },
      { s: 'cherry', f: 'serious', t: "You wouldn't, though. That's the thing. You wouldn't lie on your own arm. I'd know." },
      { ifEvent: 'eqx-hate-club', then: [
        { n: "Jihoon said he had to go, the boys were at Game Panic, and Cherry's face changed, very slightly, at *the boys*, and didn't change back. He saw it. He touched the top of her paper-capped head on his way past, lightly, the way you'd touch a doorframe, and went off across the plaza toward the Strip, and Cherry watched him all the way to the corner." },
        { s: 'cherry', f: 'serious', t: "Hyunsuk's cousin knows a guy. That's what they said, the night they came. It was a joke. It's always a joke. It's a really old joke." },
        { s: 'cherry', f: 'neutral', t: "There's no guy here. I checked. I'm not proud of how I checked. There's no guy. I just keep checking anyway." }
      ], else: [
        { n: "Jihoon said he had to go, Jungwon had a thing, there was a form, there was always a form. He touched the top of her paper-capped head on his way past, lightly, the way you'd touch a doorframe, and went off across the plaza, and Cherry watched him all the way to the corner." }
      ] },
      { n: "They walked. The rain had stopped and the plaza was shining, the lights from the station and the shops laid out across the wet paving in long gold stripes, and people stepped over the stripes and through them without noticing, going home. At the crossing, waiting for the light, Cherry's hand came up out of her jacket pocket, quick, the way it always did, and reached for Jihoon's cuff, and found nothing there, because he'd gone, and closed on air.", sfx: 'steps-concrete' },
      { n: "She looked at her hand. She put it back in her pocket. The light changed." },
      { s: 'cherry', f: 'sad', t: "...Habit. I told you. My hand doesn't know where he is. My hand thinks it's still middle school." },
      { choose: [
        { t: "(Hook your arm through hers instead.)", notes: 3, then: [
          { n: "She hooked her arm through Cherry's, the way girls did in the hallways at Hanlim, elbow to elbow. Cherry stiffened, the way she always did at anything she hadn't seen coming, and then didn't, and pulled Solar's arm in tighter against her side, and they crossed like that, out of step, Cherry's apron bundled between them." }
        ] },
        { t: "He's at the arcade. He's fine.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "I know he's fine. I'm not talking about him. I'm talking about my hand. My hand's a separate issue. My hand needs therapy." }
        ] },
        { t: "(Don't say anything. Walk on her left, where he'd be.)", notes: 2, then: [
          { n: "She stepped round to Cherry's left, where Jihoon would have been. Cherry noticed. Cherry noticed everything. She didn't say anything about it; she just let her hand come out of her pocket again, halfway, and swing loose, and they crossed like that, and her hand didn't reach for anything at all." }
        ] }
      ] },
      { place: 'Paulownia Mall · The Canal', time: 'Evening', bg: 'paulownia-canal', soft: true },
      { n: "They sat on the low wall by the canal with the two halves of a melon bread Cherry had bought with her staff discount and wouldn't share, then shared. The water went by fast after the rain, brown and full, carrying leaves and a single sandal and the reflections of the lamps, broken up and put back, broken up and put back." },
      { ifEvent: 'eqx-last-grain', then: [
        { s: 'cherry', f: 'sad', t: "I used to go to the boarding house. For supper. I don't now. Not since him. Not since the dough." },
        { s: 'cherry', f: 'serious', t: "I cleaned the carpet at the guesthouse. After Tanabe-san. I'm good at after. But I couldn't have cleaned that. I keep thinking about who did. Somebody wiped his plate, Sol." },
        { s: 'cherry', f: 'neutral', t: "Mr. Bakery's flour is rough. Hers was so fine. That's all I'm saying. That's all I'm going to say about it." }
      ] },
      { s: 'cherry', f: 'neutral', t: "Can I tell you something. Not weird this time. Just a thing." },
      { s: 'cherry', f: 'serious', t: "At home I count. You know I do. His days. In the shower, so nobody hears. I count his days and I check his arm and I stand at the door at two in the morning at parties so nobody gets in who shouldn't. That's my job. It's been my job since I was fourteen. Nobody gave it to me. I just took it and nobody ever told me to put it down." },
      { s: 'cherry', f: 'serious', t: "And the thing is, I'm really good at it. I'm the best there is. Nobody gets past me." },
      { s: 'cherry', f: 'sad', t: "...And this week I've been the bread girl. And for, like, four hours a day, I don't count anything. I count buns. I count change. I don't think about his arm once. Not once. It's the first time in four years my head's been quiet." },
      { n: "She turned the half of the melon bread over in her floury hands, the sugar crust cracking, and didn't eat it.", sfx: 'crack' },
      { s: 'cherry', f: 'serious', t: "If I stayed. If I just— didn't go back. Nobody'd need a bouncer. I could stop counting. Forever. I could hand in the job. I could just be some girl in a paper hat who sings enka badly." },
      { s: 'cherry', f: 'neutral', t: "{.So clock me out..} That's all. You've met both of me, the one on the door and the one with the buns. Nobody else has. Say I'm off shift from the counting, and I'm off. Forever. I'll leave it right here on this wall with the crusts. You can be my manager. One time. Clock me out." },
      // CG: eqx-bread-girl — a low wall by a fast canal at dusk after rain; a girl with flour on her forearms and a rolled bakery apron in her lap holding half a melon bread, a friend beside her, lamps doubled in the water.
      { cg: 'eqx-bread-girl' },
      { n: "She didn't look at Solar while she said it. She looked at her hand on the wall between them, flat, floury, the nails with the white crescents under them, and Solar realized she'd put it there palm down on purpose, the way you'd put down something you'd been carrying a long way, not quite letting go of it yet, just resting it." },
      { choose: [
        { t: "Whether you count is yours. Whether you stay is yours. I'm not your shift manager.", notes: 2, tally: { choose: 1, 'asks.cherry': 'choose' }, then: [
          { s: 'cherry', f: 'surprised', t: "...Wow." },
          { s: 'cherry', f: 'serious', t: "Wow. Okay. I hand you the job and you hand me back the job and a hat. That's— okay." },
          { n: "She looked at the water for a long time. A leaf went by. Another one. She pulled her hand back off the wall and put it in her lap with the other one and held them both there, together, as if they might go somewhere if she didn't." },
          { s: 'cherry', f: 'neutral', t: "...Fine. Mine. Then I'll decide on my own clock. Some days I'll count and some days I'll count buns. That's allowed, I guess. Nobody ever told me that was allowed." },
          { s: 'cherry', f: 'sad', t: "I wanted you to just say it. You know I did." },
          { s: 'solar', f: 'sad', t: "I know. You'd have hated me for it in a month." } // Dec 13 2026 (review) (rank 3 can play in July or August)
        ] },
        { t: "You're off shift. For good. Go be the bread girl.", notes: 3, tally: { cakes: 1, 'asks.cherry': 'yes' }, then: [
          { n: "Cherry closed her eyes. Then she laughed, short and surprised, the laugh of somebody who's been holding a door shut against wind for a very long time and has just been told she can take her shoulder off it." },
          { s: 'cherry', f: 'happy', t: "...Okay. {^Okay!^} You said it. That's it. I'm retired. I'm retiring. Tell everybody. Put it in the paper." },
          { s: 'cherry', f: 'happy-2', t: "...I'll probably still count in the shower. Like, out of habit. My mouth does it on its own. But that's not duty. That's just a song stuck in my head." },
          { n: "She took the rolled apron out of her lap and shook it out and put it on, there on the canal wall, over her jacket, and tied it in a big floppy bow at the back, and sat there in it, grinning at the water, with flour on her face, and finished the melon bread in three bites, and didn't look at her hand once.", sfx: 'cloth' }
        ] },
        { t: "Not yet. Your shift's not over, Cherry.", notes: 2, tally: { 'asks.cherry': 'no' }, then: [
          { n: "She didn't argue. That was how Solar knew it had landed. Cherry argued with everything; Cherry had argued with a pigeon. She just nodded at the water, once, short, the way you'd nod to someone who'd done their job." },
          { s: 'cherry', f: 'neutral', t: "...Yeah. Yeah. On duty. Got it." },
          { s: 'cherry', f: 'sad', t: "You're right. Door doesn't watch itself. It's just always me on it. Do you know that? It's always, always me." },
          { n: "She picked her hand up off the wall and put it back in her pocket, and Solar could see her fingers moving in there, finger and thumb, rubbing together over nothing, counting something, all the way back to the guesthouse." }
        ] }
      ] },
      { cg: null },
      { place: 'Kirijo Guesthouse · Kitchen Door', time: 'Night', bg: 'kirijo-guesthouse-night', soft: true },
      { n: "At the guesthouse they went round to the kitchen door. Cherry stopped with her hand on it, the way she always did now, and looked at the small square of glass in the top half, where the kitchen light behind made a mirror of it." },
      { n: "She didn't look long this time. She'd stuck something over it. A paper doily, from the bakery, taped at the corners, white lace over the glass, so that the light came through it in little flowers and there was nothing to see in it at all." },
      { s: 'cherry', f: 'neutral', t: "Nobody's asked me to take it down. Jungwon looked at it like it was a crime scene and then just went in. That's how you know you live with smart people." },
      { n: "She went in. Through the door, before it swung shut, Solar heard Jihoon's voice from the kitchen table, *you're late*, and Cherry's, *I'm a working woman*, and a chair scrape, and then the door closed, and there was only the lace and the light coming through it in little flowers onto the step.", sfx: 'door-close' },
      { n: "Walking home Solar put her hand in her pocket and found flour on her own fingers, from the wall, from the counter, from Cherry's hands. Rough. Gritty. Real. She rubbed it between her finger and thumb all the way up the hill, and at the top she realized she was doing it the way Cherry did, over and over, and that she'd been counting while she did it, and didn't know what." }
    ] },
    { after: '7/3', title: '4: sponge', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', music: 'city', scene: [
      { bg: 'wilduckburger' },
      { n: "There was a cake box on the table in the corner booth. White cardboard, a little crushed at one corner, tied with the bakery's red-and-white string, and Cherry was sitting behind it on the right-hand side of the crack with her arms folded, looking at it the way you'd look at a dog that had been sick on the rug: with love, and with no idea what to do next." },
      { ifFlag: 'eqx-bd-cherry-first', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "Taped to the wall over the booth, under the laminated menu, was a paper napkin with *1st* on it in ballpoint, circled three times. It had been there since the twenty-fourth of May. Nobody at Wild-Duck had taken it down, because Cherry had told the manager it was a medal, and the manager had looked at her face and believed her." }
      ] },
      { s: 'cherry', f: 'neutral', t: "Sit. Don't open it. Okay, open it. I need a witness. I need someone to tell me I'm not crazy." },
      { n: "Solar opened it. Inside, on a paper doily, sat a round of sponge cake the size of a dinner plate and the height of a coaster. It was golden on top and perfectly even and as flat as a floor tile. She pressed it with one finger. It didn't give. It sat there in its box like something from a museum of failure." },
      { s: 'cherry', f: 'serious', t: "Number four. Number four, Sol. I've made four. They all come out like that. Mr. Bakery looks at them and says nothing. He doesn't need to. The cake says it for him." },
      { ifBefore: '7/15', then: [
        { s: 'cherry', f: 'neutral', t: "It's for the fifteenth. A hundred days. I said I'd make him a cake at three digits and I'm going to make him a cake at three digits if it kills me. It's going to kill me. It's going to be a very flat death." }
      ], else: [
        { s: 'cherry', f: 'neutral', t: "A hundred was the fifteenth. I missed it. I gave him a cream bun with a candle in it and he cried anyway, the idiot. But I said a cake at three digits. He's still at three digits. I've got till a thousand. It's going to kill me. It's going to be a very flat death." }
      ] },
      { ifChoice: { 'asks.cherry': 'yes' }, then: [
        { n: "She had the apron on under her jacket. She had it on all the time now, Jihoon had said; she wore it to Wild-Duck, she wore it to the konbini, she'd have worn it in the bath. Off duty. Retired. She'd said so on the canal wall, and she'd meant it, and Solar could see that she'd meant it in the way she sat: slumped, comfortable, one foot up on the booth, a girl with nothing on her mind but a flat cake." },
        { n: "Except that her phone was face up on the table by the box, and every minute or so, without seeming to know she was doing it, she touched the screen to wake it, and looked, and let it go dark again." },
        { s: 'cherry', f: 'neutral', t: "...Don't. I know. It's not counting. It's checking the time. People check the time. It's a normal human thing that normal retired humans do." }
      ] },
      { ifChoice: { 'asks.cherry': 'choose' }, then: [
        { s: 'cherry', f: 'neutral', t: "Today's a buns day. By the way. In case you were wondering. I decided at four this morning. I haven't checked his arm once. I checked the sponge thirty times instead. It's very healthy. It's like quitting smoking by eating a whole bag of mints." }
      ] },
      { ifChoice: { 'asks.cherry': 'no' }, then: [
        { n: "Her phone was on the table face up beside the cake box, and every minute or so her eyes went to it and came back. Jihoon was at Game Panic. Solar knew it because she knew where Jihoon always was, and she knew Cherry knew it too, and that Cherry had his location on the screen and wasn't going to put it away." },
        { s: 'cherry', f: 'neutral', t: "On duty. You said. So I'm on duty. And I'm baking. I'm doing both. I'm a professional." }
      ] },
      { choose: [
        { t: "(Taste it. With great seriousness.)", notes: 3, then: [
          { n: "She broke off a corner, which took more effort than a corner should, and ate it slowly, like a judge on a television show, with her eyes shut. Cherry watched her with her whole body. It tasted of egg and sugar and a little of the oven. It tasted, honestly, fine. It just had the texture of a beach sandal.", sfx: 'crack' },
          { s: 'solar', f: 'neutral', t: "...The flavor's good." },
          { s: 'cherry', f: 'serious', t: "*The flavor's good.* That's what you say about a baby that isn't cute. Oh my God. Oh my God, it's that bad." }
        ] },
        { t: "Buy one, Cherry. He'll never know.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "*I'll* know. That's the problem with me. I always know. I'm the one person who always knows." }
        ] },
        { t: "I'll help. Teach me.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You can't bake. You set fire to a waffle iron. I was there." },
          { s: 'cherry', f: 'happy', t: "Okay. Okay, fine. Two idiots. Two idiots have a better chance than one. That's just maths." }
        ] }
      ] },
      { s: 'cherry', f: 'neutral', t: "Come to the bakery. He closes at six. He lets me use the oven after, if I clean it after. It's the best deal anybody ever gave me." },
      { place: 'Iwatodai Station · The Bakery', time: 'Evening', bg: 'eqx-bakery-inside', music: 'tender', soft: true },
      // BG: iwatodai-bakery-inside — a tiny old bakery by a train station at closing: a glass counter with cream buns and melon bread on paper doilies, wooden trays on racks, a flour-dusted back counter, warm yellow light, rain on the window.
      { n: "The bakery after closing was a different place. The shutter was half down over the front so the station's light came in under it in a long low bar across the floor, and the racks were empty, and the glass counter was wiped clean and smelled of vinegar, and the whole room was warm still from the day's ovens, warm as the inside of a coat, and dim, except for one bulb over the back counter where Mr. Bakery had left out a bowl, a whisk, a sieve, a bag of flour, and a dozen eggs in a row in their carton like a class photograph." },
      { n: "The radio in the back was playing enka, very softly. A woman singing about a harbor. Mr. Bakery was nowhere; Cherry said he went up the stairs at the back at six every evening and came down again at four in the morning and in between, as far as she could tell, did not exist." },
      { n: "Except that he did. Halfway through the first bowl of eggs, when Cherry was whisking with her whole arm and her tongue between her teeth and Solar was holding the bowl steady against her stomach, the bead curtain moved, and he was there, small, silent, in his tea-colored apron. He looked at the bowl. He took the whisk out of Cherry's hand without a word and turned her wrist over, gently, in his own old floury fingers, so the whisk went round the other way, slower, from the bottom, folding, the way you'd turn a sleeping child. Then he gave it back and went away through the beads.", sfx: 'clink' },
      { s: 'cherry', f: 'surprised', t: "...Did you see that. Did you *see* that. Four cakes. Four. And he waits till you're here to tell me I've been doing it backwards." },
      { s: 'cherry', f: 'happy', t: "He likes you. He's never come down in the evening before. He's never touched my wrist before. I'm jealous. I'm so jealous. I've worked here for weeks." }, // Dec 13 2026 (review) (rank 3 / rank 4 gap isn't fixed)
      { n: "They folded. The batter went pale and thick and full of air, the way it was supposed to, the way it hadn't the four times before, and Cherry looked down at it in the bowl like someone looking into a well and seeing her own face for the first time in a while." },
      { n: "She went to the back door for more flour." },
      { n: "She stopped there. With her hand on the bolt. The back door of the bakery opened onto a tiny yard behind the station where Mr. Bakery kept his bins and his bicycle and a row of geraniums in pots, and through the door's little window Solar could see the yard in the last of the light, wet, and on the step, on the outside, a paper sack." },
      { s: 'cherry', f: 'neutral', t: "...That's been there since this morning. He came in at four and it was on the step. He wouldn't bring it in. He wouldn't touch it. He stood there in the dark at four in the morning looking at it for like a whole minute and then he just stepped over it." },
      { n: "Cherry opened the door. The yard smelled of wet geraniums and the station's diesel. The sack sat on the step, neat, folded over at the top twice, the size of a big bag of rice. Plain brown paper, and printed on it in faded red ink, small and repeated, a pattern of cranes in flight.", sfx: 'door-open' },
      { n: "There was a card tucked into the fold. A little card, cream, in a soft looping hand that Solar had seen once before, on a text at six in the morning at Golden Week that the whole dorm had read out loud, *when the rain comes, bring them all to me*, and once on a recipe card in the boarding-house kitchen." },
      { n: "*For the bread girl. From the house by the river. The best flour for the best cake. Stay sweet.*" },
      { s: 'cherry', f: 'neutral', t: "...She heard about the cake. Everybody heard about the cake. I told the whole long table about the cake." }, // Dec 13 2026 (review) (rank 3 can play in July)
      { s: 'cherry', f: 'neutral', t: "It's free flour, Sol. It's free, nice flour, for my stupid flat cake." },
      { n: "She crouched and opened the top of the sack. She put her hand in. Solar saw her face change. Not much. Just something going out of it, and something else coming in under, the way the tide comes in under a boat." },
      { s: 'cherry', f: 'serious', t: "...{~It's warm.~}" },
      { n: "It was. Solar crouched and put two fingers in beside Cherry's hand and it was warm, all the way down, the way a bed is warm when someone's just got up out of it. Fine. So fine it was hardly there, finer than the powder at the bottom of a box of chalk, nothing like the flour in Mr. Bakery's bin, nothing like flour at all. It slid off her fingers like water. It smelled sweet. Sweet at the very back, the way a room smells sweet when you come in from the cold and somebody's been sleeping in it." },
      // CG: eqx-crane-sack — dusk in a tiny wet back yard behind a bakery, geraniums in pots, a brown paper flour sack printed with faded red cranes sitting on a step, and two girls crouched over it, one with her hand buried to the wrist in flour so fine it looks like smoke.
      { cg: 'eqx-crane-sack' },
      { choose: [
        { t: "Cherry. Take your hand out.", notes: 3, then: [
          { n: "Cherry looked at her. Then at her own hand, buried to the wrist in the warm white. She took it out. It came out clean, which was wrong, which Solar noticed and Cherry didn't, or did and wouldn't say: flour sticks, flour always sticks, and her hand came out of the sack with nothing on it at all, as if the sack had let go of her rather than the other way round." }
        ] },
        { t: "(Taste a pinch.)", notes: 2, flag: 'eqx-cherry-flour-tasted', then: [
          { n: "She took a pinch and put it on her tongue before she'd thought about it, the way you'd taste sugar to check it wasn't salt. It melted. It didn't taste of flour. It tasted of nothing for a second and then, very faintly, of something warm and salty and familiar that she couldn't name, that was gone before she could name it, like the back of somebody's neck when you hug them." },
          { n: "She didn't like it. {_She wanted more._} She stood up very fast." }
        ] },
        { t: "(Fold the top of the sack shut again.)", notes: 3, then: [
          { n: "She folded the top over, twice, the way it had been, so the cranes lined up, and pressed it flat with both hands, and kept her hands on it. Cherry watched her do it. Cherry's own hand was still white to the wrist, and she held it a little away from her body, the way you'd hold a hand you'd burned.", sfx: 'bag' }
        ] }
      ] },
      { cg: null },
      { n: "Mr. Bakery came out through the beads." },
      { n: "He didn't look at either of them. He went past them into the yard in his slippers and picked the sack up, with the card still in it, by the very top, at arm's length, the way you'd pick up something dead, and carried it across the yard to the drain by the bins and tipped it." },
      { n: "It poured out of the sack in a long soft white rope and went into the drain and didn't go down. It sat on the water in the grate. It lay on the rain in the yard in a skin, white, and floated, and didn't sink, and didn't dissolve, and Mr. Bakery stood over it with the empty sack and watched it float for a long time, and then he folded the sack small and opened the little iron door in the back wall where he burned the trays' paper, and put it in, card and all, and shut the door.", sfx: 'door-close' },
      { n: "He came back. He took Cherry's hand in his old floury one and wiped it with the corner of his tea-colored apron, finger by finger, carefully, the way you'd clean a child's face at a bus stop. He said one word, in Japanese, quietly, that neither of them knew." },
      { n: "Then he went back up the stairs." },
      { s: 'cherry', f: 'neutral', t: "...What did he say. What was that. Was that *no*?" },
      { s: 'solar', f: 'neutral', t: "I don't know. It sounded like *no*." },
      { s: 'cherry', f: 'serious', t: "It sounded like *no*. Okay. Okay. Mr. Bakery says no. I'll listen to Mr. Bakery. He's never been wrong about anything. He was right about the whisk." },
      { n: "They used his flour. The coarse gray-white flour from the bin under the counter, with the bits in it you could feel. Cherry sieved it twice, very slowly, and folded it in the right way round, from the bottom, and they poured it into the tin and put it in the oven and sat on the floor in front of the oven door with their backs against the counter and watched it through the glass, in the dark of the closed shop, with the enka playing." },
      { n: "It rose. Not much. Enough. It came up golden over the rim of the tin in a soft dome and Cherry made a noise like a balloon going down and put her face in her knees." },
      { s: 'cherry', f: 'happy', t: "...{^It rose.^} It rose. Look at it. It's so fat. It's the fattest thing I ever saw." },
      { s: 'cherry', f: 'neutral', t: "It's not good enough. Don't say anything. It's not. It's lopsided. It's a practice one. The real one's got to be perfect. The real one's got to be the best cake anybody ever made for anybody." },
      { choose: [
        { t: "It's perfect. Give it to him.", notes: 2, then: [
          { s: 'cherry', f: 'sad', t: "...No. No, it's not ready. I'm not ready." },
          { s: 'cherry', f: 'serious', t: "If I give it to him it's done. You know? Then it's a hundred, and there was a cake, and it was nice, and then it's a hundred and one and nobody makes a cake for a hundred and one. Then it's just numbers. Then it's just me in the shower counting." }
        ] },
        { t: "Then keep practicing. I'll come and eat the practice ones.", notes: 3, then: [
          { s: 'cherry', f: 'happy', t: "...Yeah? Every one? Even the flat ones?" },
          { s: 'solar', f: 'happy', t: "Especially the flat ones." },
          { s: 'cherry', f: 'neutral', t: "Okay. Deal. Practice cakes. Till it's perfect. You're my official taster. That's a job. I'm giving you a job. That's how much I like you." }
        ] }
      ] },
      { n: "They ate half of it warm, on the floor, with their fingers. Cherry wrapped the other half in a clean cloth for Jihoon and wrote on a napkin *PRACTICE — NOT THE REAL ONE — DON'T GET EXCITED* and tucked it in the knot.", sfx: 'scratch' },
      { n: "On the wall by the till, under the clock, there was a little rota for the week in Mr. Bakery's careful old hand. Six days, two rows. The top row was his name, every day. The bottom row, every day but Sunday, in katakana, was a word Solar sounded out on the way past and understood on the third syllable. *Che-ri-i.*" },
      { s: 'cherry', f: 'neutral', t: "...Yeah. He wrote me on the wall. First time my name's been on a wall for a good reason." },
      { place: 'Iwatodai · Station Plaza', time: 'Night', bg: 'station-concourse-evening', soft: true },
      { n: "Outside it had stopped raining. The plaza was shining. At the crossing, waiting for the light, Cherry's hand came up out of her pocket, quick, the way it always did, toward her left side, where Jihoon wasn't, and Solar was." },
      { n: "It closed on Solar's cuff. Between finger and thumb. Then Cherry noticed what she'd done, and didn't let go, and looked very hard at the traffic light, the cake bundle in her other arm." },
      { s: 'cherry', f: 'neutral', t: "...Shut up. It's a crossing." },
      { n: "Solar didn't say anything. She let Cherry hold her sleeve across, and on the far side Cherry let go, and they walked to the guesthouse corner, and Cherry went in by the kitchen door under her lace doily with the practice cake held in both arms like something alive, and didn't look back, because Cherry never looked back, because Cherry was always the last one in and the one who shut the door." },
      { n: "Solar stood on the corner a while. Down at the end of the street, past the station, she could see the river, black, and the lamps along it, and on the black water in the lamplight, very faint, she could have sworn there was a pale skin, floating, going nowhere, the shape of a drain." }
    ] },
    { after: '8/20', title: '5: headcount', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', music: 'city', scene: [
      { bg: 'wilduckburger' },
      { n: "Wild-Duck at the end of summer was a hot box with a fryer in it. The air conditioning had given up in the first week of August and been replaced by a standing fan that swung its head back and forth across the room like a slow, disappointed parent, and the soft-serve machine was still broken, and somebody had added a third duck to the sign, this one wearing sunglasses, with a speech bubble that said *still?*" }, // Dec 13 2026 (Kat's answers) (rank 5 can play in September)
      { ifFlag: 'eqx-bday-gift-seoul', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "She'd done the left wing that morning in the bathroom mirror with the liner from her birthday, lower, the way the note said, *it's always been lower*, and got it right for the first time in any life, and nobody had noticed yet, which was fine. Cherry would." } // Dec 13 2026 (review) (Solar has three lives)
      ] },
      { n: "Cherry was in the corner booth with a clipboard." },
      { n: "An actual clipboard. From the konbini, pink, with a pen on a string. She was writing on it with her tongue between her teeth and a cold burger untouched at her elbow and she didn't look up when Solar sat down; she held up one finger, like a doctor finishing a note, and then turned the clipboard round.", sfx: 'scratch' },
      { s: 'cherry', f: 'neutral', t: "Guest list. Tonight. The guesthouse roof. The boys are throwing a party for day a hundred and something, which is not a number, which is a stupid number to throw a party for, but they're throwing it, because they're idiots, because they love him." }, // Dec 13 2026 (review) (day 141 from 8/25; rank 5 can play late)
      { s: 'cherry', f: 'serious', t: "{!So I'm on the door.!}" },
      { n: "She said it flatly. The way she'd say *I'm on the night shift*. And she looked up at Solar for the first time and her eyes were bright and tired at once, the way they'd been in April, and the bitten nails were painted over in a summer color, coral, very neat." },
      { ifChoice: { 'asks.cherry': 'yes' }, then: [
        { s: 'cherry', f: 'neutral', t: "I know. I know. I'm retired. You retired me. On a wall. With a melon bread." },
        { s: 'cherry', f: 'sad', t: "It's one night. It's not duty. It's a party. Every party grows a door and the door grows a person. It's like a law of physics." }
      ] },
      { ifChoice: { 'asks.cherry': 'choose' }, then: [
        { s: 'cherry', f: 'neutral', t: "Tonight's a counting night. I decided. I'm allowed. You said. Some days buns, some days doors. Today's a door." }
      ] },
      { ifChoice: { 'asks.cherry': 'no' }, then: [
        { s: 'cherry', f: 'neutral', t: "Somebody's still got to count. You said. So I'm counting. Don't look at me like that. You're the one who said it." }
      ] },
      { ifEvent: 'eqx-equinox', else: [
        { ifEvent: 'eqx-three-breakfasts', then: [
          { s: 'cherry', f: 'neutral', t: "And your mom's here now, so. Somebody at that table's finally watching him the right way. The way she said his name at breakfast. Like a parking ticket. I liked her immediately. I hate that I liked her." }
        ] }
      ] },
      { choose: [
        { t: "I'll do the door with you.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You'll be terrible at it. You'll let everybody in. You'd let in a guy wearing a sign that said BAD NEWS." },
          { s: 'cherry', f: 'happy', t: "Okay. You're hired. Unpaid. Bring snacks." }
        ] },
        { t: "Who's on the list?", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "Everyone from Seoul. The boys. The trio. Sunoo. You. Jungwon, who'll stand in a corner holding a cup like it's a document." }, // Dec 13 2026 (review) (the count is eleven (Seoul people only); Jungwon isn't her boyfriend on every route)
          { s: 'cherry', f: 'serious', t: "Nobody else. Nobody comes up those stairs who isn't on this list. I've got a pen on a string. I'm very serious." }
        ] },
        { t: "(Take the pen. Write her on the list.)", notes: 3, then: [
          { n: "She took the pen on its string and wrote, at the bottom of the list, in her neatest hand, *Cherry (guest)*. Cherry looked at it for a long time. She didn't cross it out. She didn't say anything about it at all. She just turned the clipboard back round and kept it face down on the table, with her hand on it.", sfx: 'scratch' }
        ] }
      ] },
      { place: 'Kirijo Guesthouse · Roof', time: 'Night', bg: 'kirijo-guesthouse-roof-night', music: 'night', soft: true },
      { n: "The guesthouse roof had a water tank, a washing line, two benches somebody had carried up the stairs in May and never carried back down, and, tonight, three strings of fairy lights the Hate Club had bought at the hundred-yen shop and hung from the tank to the railing in a loose sagging triangle, so that the whole roof was lit pink and gold and blue, and the city round it was lit orange, and the sky over the bay was the deep wet blue of a summer night that hadn't cooled down and wasn't going to." }, // Dec 13 2026 (Kat's answers) (rank 5 can play in September)
      { n: "There was no alcohol. Cherry had made that rule in a voice nobody had argued with. There was soda in a cool box and chips in bowls and a speaker playing something the boys kept fighting over, and Jihoon in the middle of all of it in a black T-shirt with a paper crown on that Junkyu had cut out of a cereal box, laughing, being spun round by Hyunsuk, being the center, and every few minutes, Solar saw, looking over at the roof door." },
      { n: "Cherry was on the roof door. On an upturned crate beside it, with the clipboard on her knee, sitting the way you'd sit on a stool at the end of a bar, straight-backed, legs crossed, her eyes going round the roof, and round, and round." },
      { s: 'cherry', f: 'neutral', t: "Eleven. Eleven people. I count every ten minutes. It's a habit. It's not a problem. It's a skill." },
      { n: "Solar sat on the roof beside the crate with her back against the warm wall and a can of grape soda, and watched the party, and watched Cherry watch it. The trio on one bench, Jay explaining something with his hands, Niki not listening, Sunghoon listening too hard. The Hate Club in the middle round Jihoon. Sunoo by the cool box, in charge of ice, taking it very seriously. Jungwon by the railing, holding a cup exactly as predicted, talking to nobody, looking at the bay. Every so often his eyes came across the roof to Solar and stayed a second and went back to the water.", sfx: 'can' },
      { s: 'cherry', f: 'neutral', t: "Eighth grade. That was the first one. Somebody's older brother's friends, somebody's apartment with the parents away. I didn't even want to be there. I went because he was going, and I stood by the door because I didn't know anybody and I didn't know where else to stand." },
      { s: 'cherry', f: 'serious', t: "And somebody came up the stairs who shouldn't have, and I said *no*, just like that, *no*, to a guy twice my size, because I was fourteen and stupid. And he went back down. And everybody looked at me. And that was it. That was the job. Nobody gave it to me. It just turned out I could do it." },
      { s: 'cherry', f: 'sad', t: "And then I couldn't stop. Every party, every door. Four years. Do you know I've never once danced at a party? Not once. Not in my life. I don't know what my face does when I'm not counting." },
      { choose: [
        { t: "I'll count. Go dance.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You can't count. You set fire to a waffle iron." },
          { s: 'solar', f: 'serious', t: "Eleven. Every ten minutes. Nobody up the stairs who isn't on the list." },
          { n: "Cherry looked at her. Then at the dancing. Then at her. She held out the clipboard, slowly, the way you'd hand over a baby, and Solar took it, and Cherry stood up off the crate, and didn't move. Stood there by the door in the pink light with her hands at her sides, and Solar watched her try to walk away from it, and not be able to, and then do it anyway, one step, two, out into the lights, stiff, like somebody walking into cold water." },
          { n: "Jihoon saw her coming. He stopped dancing. Then he held out both hands, and she took them, and she didn't dance, exactly. She stood there holding his hands while he swayed, and she swayed a little because he did, and she looked back at the door over his shoulder every few seconds, and every time she looked Solar held up the clipboard and mouthed *eleven*, and every time Cherry's face did something it had never done in any life Solar had known it in." }
        ] },
        { t: "What does it do? Your face?", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "I don't know. That's what I'm saying. I've never seen it. There's never been a mirror at a door." },
          { n: "She said *mirror* and her eyes went to the roof door beside her, and its little window, and came away fast." }
        ] },
        { t: "(Put your head on her knee. Stay.)", notes: 2, then: [
          { n: "Solar shifted along the wall and leaned her head against Cherry's knee, the one without the clipboard on it, and stayed there. Cherry went stiff. Then she didn't. After a while Solar felt a hand on her hair, light, distracted, the way you'd stroke a cat while reading, and the counting under Cherry's breath went on above her, *nine, ten, eleven*, like a lullaby somebody was singing to themselves." }
        ] }
      ] },
      { n: "At eleven-thirty Cherry counted again, out loud, under her breath, the way she did. Her eyes went round the roof. Then, from habit, to the little window in the roof door beside her, where the lights of the party were held in the dark glass with the stairwell black behind them, like a photograph of the roof laid over a hole." },
      { n: "She counted that too. Solar heard her do it. The same voice, the same speed." },
      { s: 'cherry', f: 'neutral', t: "...nine, ten, eleven, {%twelve.%}" },
      { n: "She stopped." },
      { n: "Solar looked. In the glass, the roof, the lights, the people: the trio on their bench, the boys, Jihoon in his cereal-box crown, Jungwon at the rail, and on the second bench, the one by the water tank, Asahi at one end with his can, and at the other end, where there was nobody, a woman.", sfx: 'glitch' },
      { n: "Sitting. Very upright, the way women sat in old photographs. Her hands folded in her lap, one over the other. White. Her face turned toward the party, toward Jihoon in the middle of it, the way you'd watch a child in a school play, fondly, without blinking. Her lips were moving. Counting. In time with Cherry." },
      { n: "Cherry turned her head and looked at the real bench. Solar did. Asahi at one end with his can. At the other end, where his free hand rested on the slats, nobody. Nothing. A paper plate with a few chips on it." },
      { n: "They looked back at the glass." },
      // CG: eqx-twelve — the dark little window of a roof door holding the reflection of a rooftop party under fairy lights; on a bench by a water tank, one boy with a can at one end and, at the other end, only in the glass, a very upright woman with white-gloved hands folded in her lap, watching the dancing.
      { cg: 'eqx-twelve' },
      { choose: [
        { t: "(Count with her. Out loud. Again.)", notes: 3, flag: 'eqx-cherry-headcount', then: [
          { n: "They counted again, together, out loud, quietly, Solar's shoulder against Cherry's knee. Real roof first. *One, two, three*, the trio, the boys, Jihoon, Sunoo, Jungwon, Solar herself, *eleven*. Then the glass. *One, two, three.* Slowly. Pointing with their eyes, the way you'd count sheep across a gate." },
          { n: "*Nine. Ten. Eleven.*" },
          { n: "Eleven. The end of the bench in the glass was empty. A paper plate. A few chips. Asahi at the other end lifting his can to his mouth, perfectly on time." },
          { s: 'cherry', f: 'neutral', t: "...Eleven. Eleven. Good. That's the right number. That's everybody." },
          { n: "Her voice didn't shake. {~Her hand on the clipboard did.~}" }
        ] },
        { t: "(Put your hand flat over the glass.)", notes: 2, then: [
          { n: "Solar reached up and put her hand flat over the little window. The glass was warm. It shouldn't have been; the stairwell behind it was concrete and dark. It was warm as a cheek. She held her hand there and felt, she would have sworn, she would swear it to herself for weeks, something on the other side of the glass lean very slightly toward her palm, the way a cat leans into a hand.", sfx: 'glass' },
          { s: 'cherry', f: 'serious', t: "...Leave it there. Leave your hand there. Don't take it off till we go down." },
          { n: "She didn't. She kept it there for twenty minutes with her arm going numb, and Cherry sat beside her and counted the real roof every ten minutes out loud and never once looked at the door again." }
        ] },
        { t: "(Get up. Walk over. Sit down on the empty end of the bench.)", notes: 2, then: [
          { n: "She got up. She walked across the roof, through the party, past Jihoon, who reached for her and missed, and sat down on the empty end of the bench by the water tank, beside Asahi, in the place where the glass said a woman was sitting, and put her hands on her knees, and looked straight at the roof door." },
          { n: "{!The seat was warm.!} Warmer than the night. As if somebody had just got up from it." },
          { n: "Asahi looked at her sideways, and at the space she was in, and said, very quietly, in Japanese, something she didn't catch, and then in English, slowly, as if it cost him: *it was cold, before. That end. I put my plate there because it was cold.*" },
          { n: "Across the roof, by the door, Cherry was looking at the little window. Solar watched her count. Watched her lips. Watched her get to eleven and stop, and close her eyes, and nod, once, short, the way you'd nod to somebody who'd done their job." }
        ] }
      ] },
      { cg: null },
      { n: "At eleven-fifty Cherry stood up off the crate and clapped her hands twice, hard, like a teacher." },
      { s: 'cherry', f: 'serious', t: "Okay! {^Off the roof.^} Everybody. Nobody's on a roof when it goes red, that's my rule, that's Mitsuru's rule, that's everybody's rule. Downstairs. Now. Bring your trash." },
      { n: "They went. Grumbling, laughing, carrying bowls. Cherry stood at the roof door with the clipboard and counted them past her one at a time, a touch on each shoulder as they went, the way you'd count children off a bus. Jungwon. The trio. The boys. Jihoon, last but one, still in his crown, who stopped in the doorway and looked at her face." },
      { s: 'jihoon', f: 'neutral', t: "...You okay?" },
      { s: 'cherry', f: 'neutral', t: "Fine. Move. You're holding up the line." },
      { n: "He didn't move. He looked at her a second longer. Then he took the paper crown off his own head and put it on hers, crooked, over the hair she'd done for forty minutes, and went on down the stairs. Cherry stood there in the doorway in a cardboard crown with the clipboard against her chest, and Solar watched her mouth go tight and then go soft, and then go tight again." },
      { n: "Then Cherry counted Solar past her. *Eleven.* And came in herself, and shut the door behind her, and turned the key, and stood on the top step in the dark of the stairwell for a moment with her back against it.", sfx: 'door-close' },
      { s: 'cherry', f: 'neutral', t: "...Twelve. With me. Twelve. I always forget to count me." },
      { n: "She went down. Solar stood on the step below the door. She didn't look at the little window above her head. She didn't need to. She could feel the warm coming off the glass on the back of her neck the whole way down the stairs, like somebody watching a child in a school play, fondly, without blinking." }
    ] },
    { after: '10/1', title: '6: the key', place: 'Iwatodai Station · The Bakery', time: 'After School', music: 'tender', scene: [
      { bg: 'eqx-bakery-inside' },
      // BG: iwatodai-bakery-inside — a tiny old bakery by a train station at closing: a glass counter with cream buns and melon bread on paper doilies, wooden trays on racks, a flour-dusted back counter, warm yellow light, rain on the window.
      { n: "The shutter on the bakery was half down at four in the afternoon, which it never was. Solar ducked under it into the smell of butter and the warm, and it took her a moment, the way it takes a moment to understand what's missing from a room, to hear what was wrong." },
      { n: "The radio was off. No enka. No harbor, no rain, no woman singing about a man who'd gone to sea. Just the oven ticking as it cooled, and the station announcements through the wall, and Cherry.", sfx: 'tick' },
      { n: "She was behind the counter, alone, in Mr. Bakery's tea-colored apron, which was too big for her and tied twice round, with flour to her elbows and a tray of cream buns in front of her, counting them. Out loud. Under her breath. She got to twenty-four and started again." },
      { s: 'cherry', f: 'neutral', t: "...Irasshaimase. We're closed. We're open. I don't know. Come in. Sit on the step. Don't touch the trays, they're counted." },
      { n: "There was a note taped to the till. An old man's careful handwriting in Japanese, a few lines, and under it in pencil, in the konbini night clerk's rounded English, a translation Cherry had clearly paid for in bread." },
      { n: "*The shop is yours until I come back. Bread at six. Take nothing from the house by the river. Do not open the back door after dark. Thank you, Cherry-chan.*" },
      { s: 'cherry', f: 'neutral', t: "He went to his daughter's. In Osaka. The morning after the bridge. First train. Five-oh-two. He left this and the keys on the counter and a whole sack of his flour, and he went." },
      { s: 'cherry', f: 'serious', t: "He's coming back. He said until I come back. That's a sentence with an *until* in it. That's a promise. People don't put *until* in a sentence if they're not coming back." },
      { choose: [
        { t: "He'll be back.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "I know he will. I just said that. Don't say it back to me like it's a question." }
        ] },
        { t: "He left it to you. Out of everyone.", notes: 3, then: [
          { s: 'cherry', f: 'sad', t: "...Yeah. He did. He's known me three months and he gave me his oven. Nobody ever gave me anything to keep. They give me things to guard." },
          { s: 'cherry', f: 'neutral', t: "That's different. Isn't it? Keeping and guarding. I'm trying to work out if it's different." }
        ] },
        { t: "(Get behind the counter. Pick up a tray.)", notes: 3, then: [
          { n: "She lifted the counter flap and came round and picked up the next tray, melon bread, and started laying them out in the glass the way she'd seen the old man do it, three rows of four, on the paper doilies, and Cherry watched her do it with her mouth open, and then shut it, and pushed a second apron across the counter at her without a word." }
        ] }
      ] },
      { n: "Up on the wall by the till, under the clock, the rota was still there in Mr. Bakery's careful old hand. His row. Cherry's row, *Che-ri-i*. And under it, taped to the wall, three sheets of lined paper from a notebook, in Cherry's leaning, running-for-a-bus handwriting." },
      { ifCount: { of: ['dead.shinjiro', 'dead.aigis'], min: 1 }, then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after a death: a row can't be ticked every day)
        { n: "Names. A list of names down the left side, thirty-something, and a grid of little boxes beside them, one column for each day since the twenty-fourth, and every box ticked. Akihiko. Mitsuru. Junpei, Yukari, Fuuka, Ken, Koromaru, Aigis, Shinjiro. Haechan, Hanni, Hyein, Yunjin. Jungwon, Jihoon, Minji, Jaehyun, Mark, Danielle. The trio. The boys. The girls at the boarding house. The fathers. Solar. Every one ticked, every day, until a row stopped; and where a row stopped it went on in a straight pencil line, gone over and over, and she didn't explain those." } // Dec 13 2026 (Kat's answers) (death variant)
      ], else: [
        { n: "Names. A list of names down the left side, thirty-something, and a grid of little boxes beside them, one column for each day since the twenty-fourth, and every box ticked. Akihiko. Mitsuru. Junpei, Yukari, Fuuka, Ken, Koromaru, Aigis, Shinjiro. Haechan, Hanni, Hyein, Yunjin. Jungwon, Jihoon, Minji, Jaehyun, Mark, Danielle. The trio. The boys. The girls at the boarding house. The fathers. Solar. Every one, every day, ticked." }
      ] },
      { ifBefore: '11/22', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after the mothers come home on 11/22)
        { n: "At the top of the first sheet, above everybody, three names on their own, in a little group, without boxes beside them. Just a dash after each one." }
      ], else: [
        { n: "At the top of the first sheet, above everybody, three names on their own, in a little group, without boxes beside them. Just a dash after each one, for weeks of days; and then, from the twenty-second of November, a tick in every box, pressed so hard the pencil had gone through the paper." } // Dec 13 2026 (Kat's answers) (after-11/22 variant)
      ] },
      { n: "*Solji. Miseon. Mrs. Kim (Sol's mom).*" },
      { s: 'cherry', f: 'neutral', t: "...Everybody comes in for bread. Sooner or later. Or they text. Or somebody tells me they saw them. Then I tick them. That's how I know." },
      { ifBefore: '11/22', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after the mothers come home on 11/22)
        { s: 'cherry', f: 'serious', t: "I don't know what to put next to them. Mitsuru doesn't either. I saw her board. She's got them up with nothing next to them too. So I put a dash. A dash is the honest thing. A dash is what you put when you don't know yet." }
      ], else: [
        { s: 'cherry', f: 'serious', t: "I didn't know what to put next to them. For two months. Mitsuru didn't either; I saw her board. So I put a dash. A dash is the honest thing. A dash is what you put when you don't know yet. And then they came home, and I ticked so hard I broke the lead." } // Dec 13 2026 (Kat's answers) (after-11/22 variant)
      ] },
      { n: "She looked at the dash after *Mrs. Kim*. Solar watched her look at it. Cherry had known her mother since they were kids, in the other life, in the building on the hill; she'd eaten at that kitchen table, been told off in that hallway, been lent a coat by that woman once on a cold night and told to bring it back washed. Solar remembered the coat. Cherry had brought it back washed and ironed, with a chocolate in the pocket, and never once mentioned it." },
      { ifChoice: { 'asks.cherry': 'yes' }, then: [
        { s: 'cherry', f: 'sad', t: "You told me I could stop. On the canal wall. And I did. I stopped. For weeks I counted buns. I was so happy. I wore the dress. I wore a paper crown on a roof." }, // Dec 13 2026 (review) (the dance was one rank-5 choice)
        { s: 'cherry', f: 'serious', t: "And on the twenty-third I was eating dango in the park. I wasn't counting. I was off duty. I was some girl at a moon party with a stick of dango, and they walked home over the bridge at the back with three men, and I wasn't counting, and I don't know how many there were when they got to the middle." },
        { s: 'cherry', f: 'sad', t: "I'm not blaming you. I asked you to say it. I'm just— I put it down, and then I couldn't find it again when I needed it." }
      ] },
      { ifChoice: { 'asks.cherry': 'choose' }, then: [
        { s: 'cherry', f: 'serious', t: "You gave it back to me. Some days buns, some days doors. You remember? I liked that. I decided every morning. I felt like a grown-up." },
        { s: 'cherry', f: 'sad', t: "The twenty-third was a buns day. I decided. At four in the morning. I thought, it's a party, it's the moon, it's a holiday, it's a buns day. And that was mine. That's the thing about mine. It's yours when it goes wrong, too." }
      ] },
      { ifChoice: { 'asks.cherry': 'no' }, then: [
        { s: 'cherry', f: 'serious', t: "You said somebody's got to count. So I was counting. On the bridge. I was counting the whole way. I counted them from the back of the group. Three moms, three men, *six*, *six*, *six*, I was saying it in my head like a song." },
        { s: 'cherry', f: 'sad', t: "I counted them while they went. That's all counting does, Sol. {_It doesn't stop anything._} It just means you know the exact number of what you lost." }
      ] },
      { n: "She picked up a cream bun off the tray and turned it in her floury fingers and didn't eat it. The oven ticked. A train went over the bridge outside and the glass in the counter hummed.", sfx: 'tick' },
      { s: 'cherry', f: 'neutral', t: "I worked something out. I'm up at four every day now. You work a lot of things out at four." },
      { s: 'cherry', f: 'serious', t: "All year this town's been going, sit down. Sit in a booth. Eat a burger. Wear a yellow dress. You're off duty, you're some girl, nobody needs a bouncer here. And I loved it. I loved it so much. It felt like somebody had finally seen me and gone, oh, she's tired, let her sit." },
      { s: 'cherry', f: 'serious', t: "It wasn't asking me to stop counting. Counting's nothing. Counting's a song in my head. It was asking me to get off the door." },
      { n: "Solar understood it the way she'd understood things all year in this town, a beat too late, standing in a warm room that suddenly had a draft in it. Not *stop*. *Sit down*. Here, where nobody needs you at the door. Sit somewhere soft and warm, child, and let somebody else watch the stairs. It was the kindest offer anybody had ever made Cherry. That was how you could tell." },
      { flag: 'eqx-floor-cherry' },
      { choose: [
        { t: "Then stand at the door. If that's yours.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...You're not going to tell me to sit down?" },
          { s: 'solar', f: 'happy', t: "You've never once sat down. Why would I start telling you to now." },
          { n: "Cherry laughed. It came out of her short and cracked, like the crust on a melon bread, and she put the cream bun down on the tray in its exact place, in its row, and looked at it there." },
          { s: 'cherry', f: 'neutral', t: "...Okay. Okay. Door. Mine. Not because anybody asked. Because I'm good at it and I like it and I'm the best there is." }
        ] },
        { t: "You're allowed to be scared, Cherry.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "I'm not scared. {^I'm *angry*.^} There's a difference. Scared sits down. Angry stands at the door with a pen on a string." },
          { s: 'cherry', f: 'sad', t: "...{.I'm a little scared..} Don't put it on the wall." }
        ] },
        { t: "(Take a pencil. Write her name on the list. Tick it.)", notes: 3, then: [
          { n: "She took the pencil off the counter and went to the three sheets on the wall and found the bottom, under the boarding-house girls, under the fathers, and wrote *Cherry*, and drew a row of boxes beside it, one for each day since the twenty-fourth, and ticked every one.", sfx: 'scratch' },
          { n: "Cherry watched her do it with her arms folded so tightly it looked structural. She didn't say anything. She didn't take it down, either. When Solar turned round she was looking at the tray of buns very hard, counting them again, *one, two, three*, out loud, too fast to mean it." }
        ] }
      ] },
      { n: "Cherry went to the hook by the back door. There were two keys on it, old brass ones, on a loop of the bakery's red-and-white string. She took one off and came back and held it out across the counter on the flat of her palm." },
      { s: 'cherry', f: 'neutral', t: "Spare. For the front. In case I oversleep. In case. Somebody should have a key who isn't me." },
      { s: 'cherry', f: 'serious', t: "Don't make a face. It's not a thing. It's a key. It's a practical, boring key. I'm a practical, boring person." },
      { choose: [
        { t: "(Take it. Put it on a string round your neck.)", notes: 3, flag: 'eqx-cherry-key', then: [
          { n: "She took it. It was warm from Cherry's hand and heavy for its size, the old-fashioned kind, with a round bow and teeth like a little castle. She took the string off a cake box on the counter and threaded the key on it and tied it round her own neck and tucked it inside her shirt, where it lay cold against her breastbone and then, after a minute, didn't." },
          { s: 'cherry', f: 'neutral', t: "...You didn't have to do the neck thing. That's dramatic. That's a drama move." },
          { n: "But she was looking at the place on Solar's shirt where the key was, under the cloth, the way you'd look at a ticked box, and her shoulders had come down, an inch." }
        ] },
        { t: "You won't oversleep. You don't sleep.", notes: 2, flag: 'eqx-cherry-key', then: [
          { s: 'cherry', f: 'serious', t: "Take the key, Solar." },
          { n: "She took the key. Cherry closed Solar's fingers over it with her own floury ones, one at a time, firmly, the way you'd close a child's hand round a coin for the bus, and held them shut a second longer than she needed to." }
        ] },
        { t: "Give it to Jihoon.", notes: 1, then: [
          { s: 'cherry', f: 'sad', t: "...He's got enough in his pockets. He's got a rice ball and a pharmacy bag and half a photo. He'd lose it. He'd put it on the windowsill with the others like a little shrine." },
          { n: "She hung the key back on its hook by the back door. She didn't say anything else about it. But on the way out she straightened it on the hook, so it hung exactly in line with the other, and touched it, once, the way she touched Jihoon's wrist at breakfast." }
        ] }
      ] },
      { n: "She closed up at five. Solar helped. Counted the till twice, because Cherry wanted it counted twice; wiped the glass; turned the oven down. At the back door Cherry checked the bolt, and checked it again, and put her hand flat on the door the way you'd hold a door shut against wind.", sfx: ['coins', 'latch'] },
      { n: "Through the little window Solar saw the step outside, in the dusk. There was a sack on it. Brown paper. Folded over twice at the top. Faded red cranes, in flight, small and repeated." },
      { s: 'cherry', f: 'neutral', t: "Every morning. Since the twenty-fourth. I put it in the bin without opening it. I don't read the card. Mr. Bakery said take nothing from the house by the river. So I don't. I put it in the bin, and the next morning there's another one." },
      { s: 'cherry', f: 'serious', t: "I'm going to keep putting it in the bin. Every morning. Till he comes back. I'm the best there is at saying no to things on a step." },
      { place: 'Iwatodai · Station Plaza', time: 'Evening', bg: 'station-concourse-evening', music: 'badfeeling', soft: true },
      { n: "The cold was coming in off the bay. The plaza was full of people going home in their first coats, and the light went early now, and the lamps along the river had come on, and at the crossing Cherry stood with her hands deep in her jacket pockets, both of them, pushed down hard, the way you'd hold a dog's lead short." }, // Dec 13 2026 (Kat's answers) (rank 7 plays from late October on)
      { n: "The light changed. They crossed. Her hands stayed in her pockets the whole way, and Solar walked on her left, where Jihoon would have been, where nobody had asked her to walk, and on the far side Cherry took one hand out and, without looking, just for a second, touched Solar's sleeve, between finger and thumb, and let it go, as if checking she was still where she'd left her.", sfx: 'steps-concrete' },
      { s: 'cherry', f: 'neutral', t: "...Bread at six. Tomorrow. Come if you want. The first bun of the day's for whoever's there. That's a rule. I just made it." },
      { n: "She went off toward the guesthouse. She didn't look back. Cherry never looked back. Solar stood on the corner and watched her go, the whole length of the street, a small straight figure in a too-big apron under a coat, walking like somebody on her way to a door, until she'd gone round the corner, and then a while after, counting, without meaning to, without knowing what." }
    ] },
    { after: '10/27', title: '7: bread at six', place: 'Iwatodai Station · The Bakery', time: 'After School', music: 'tender', scene: [
      { bg: 'iwatodai-station' },
      { n: "The shutter was half down again, and under it, behind the glass counter, in tea-colored aprons tied twice round, were Junkyu and Asahi. Junkyu was selling a single melon bread to a salaryman with the grave, slow courtesy of a man handing over a diploma. Asahi was at the till counting change into the salaryman's palm one coin at a time, so precisely it was almost an insult." },
      { n: "Cherry was asleep. On an upturned crate in the doorway to the back, sitting up, her head against the frame and her mouth a little open, flour to the elbows, her phone face up on her knee with the screen gone dark. She looked about twelve. She'd have killed anyone who said so." },
      { s: 'junkyu', f: 'neutral', t: "Shh. She's been up since three. We're the day shift. Tuesdays and Thursdays it's us. Mondays it's Hyunsuk and Jaehyuk and the bread comes out weird, nobody knows why, it's the same oven." },
      { s: 'asahi', f: 'neutral', t: "Don't wake her. When she wakes up she counts us. It takes a while." },
      { n: "She woke anyway. The bell over the door did it when the salaryman left; her eyes came open all at once, the way a guard dog's do, and went to the counter, and she was counting before she was awake, under her breath, finger moving.", sfx: 'bell' },
      { s: 'cherry', f: 'neutral', t: "...One. Two. Three. Hi. You're three. Good. Don't touch the trays." },
      { n: "On the wall by the till, under the clock, the three sheets of lined paper had become five. Names down the side, little boxes across, one column a day all the way from the twenty-fourth of September to today, every box ticked, in pencil, in Cherry's leaning running-for-a-bus hand." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "{_Every row but one._}" },
        { n: "*Shinjiro.* His boxes were ticked up to the twenty-second of October. After that, nothing. Not a dash. Not a line. Days of empty squares going across the paper like a row of windows with nobody behind them." },
        { s: 'cherry', f: 'neutral', t: "He came in on the twenty-second. For flour. Mr. Bakery's, the rough one, by the kilo. He asked for it by name. He's the only person in this whole town who ever asked for the rough one. He said the fine stuff's for people who don't want to taste what they're eating." },
        { s: 'cherry', f: 'sad', t: "A dash is for when you don't know. I know. {_I don't know what you put when you know._}" },
        { choose: [
          { t: "(Take the pencil. Draw one straight line through the empty boxes.)", notes: 3, then: [
            { n: "She took the pencil off the counter and drew one line through the empty squares, straight, not fast, from the twenty-third to the edge of the paper, the way you'd draw a line under a sum. Cherry watched her do it with her arms folded tight.", sfx: 'scratch' },
            { s: 'cherry', f: 'sad', t: "...Okay. That's honest. A straight line. He'd like a straight line. He didn't like fuss." }
          ] },
          { t: "(Tick the twenty-second again, harder. Leave the rest.)", notes: 3, then: [
            { n: "She went over the last tick, the twenty-second, pressing so hard the pencil nearly went through, until it was the darkest mark on the sheet. She left the rest empty." },
            { s: 'cherry', f: 'neutral', t: "The last day he came in. That's the one that counts. Yeah. Yeah. That's what I'll look at." }
          ] },
          { t: "(Leave them empty. Say nothing.)", notes: 2, then: [
            { s: 'cherry', f: 'sad', t: "...Yeah. Empty. Like the chair. Jihoon told me about the chair. Ken puts a plate on it." },
            { n: "She didn't write anything. She stood beside Solar and looked at the row of empty squares with her thumb against her mouth, biting the side of the nail she'd painted over in April, and didn't notice she was doing it." }
          ] }
        ] }
      ], else: [
        { n: "Every row, every day, near enough. *Shinjiro* had a tick on the twenty-sixth of October with a tiny star drawn beside it, very small, as if she'd hoped nobody would see." }, // Dec 13 2026 (Kat's answers) (Aigis's row can stop after 11/22)
        { s: 'cherry', f: 'happy', t: "He came in on the twenty-sixth with his coat in a carrier bag. Yukari said he was supposed to be lying down. Cut. In three. Like ribbons. He bought two kilos of the rough flour, Mr. Bakery's, he's the only one who ever asks for the rough one, and he asked me if I knew anybody who could sew." },
        { s: 'cherry', f: 'neutral', t: "I said Hyein. He said, she's busy. I said, she'll make time. He said, don't tell her I asked. So I told her. Obviously." },
        { choose: [
          { t: "You gave him a star.", notes: 2, then: [
            { s: 'cherry', f: 'flustered', t: "I don't give stars. That's not a star. That's a smudge. Pencils smudge. Don't tell him." }
          ] },
          { t: "(Take the pencil. Draw a star next to Jihoon's tick for today too.)", notes: 3, then: [
            { n: "She found Jihoon's row and today's box and drew a tiny star beside his tick. Cherry looked at it for a long second and didn't rub it out.", sfx: 'scratch' },
            { s: 'cherry', f: 'neutral', t: "...He's going to see that and make it his whole personality. You've ruined him. Thanks." }
          ] }
        ] }
      ] },
      { ifEvent: 'eqx-seams', then: [
        { n: "At the top of the first sheet, the three names in their little group had ticks after them now. Three. Small, and pressed hard, all on the same day, the twenty-third of November." }
      ], else: [
        { n: "At the top of the first sheet, the three names in their little group still had a dash after each of them. Nothing else." }
      ] },
      { s: 'cherry', f: 'serious', t: "The sacks stopped. Did I tell you? The morning after the dads left the house by the river. I came in at four on the twenty-seventh and the step was empty. It's been empty every morning since." },
      { s: 'cherry', f: 'neutral', t: "That's worse. Isn't it. Tell me that's not worse." },
      { choose: [
        { t: "It's worse.", notes: 3, then: [
          { s: 'cherry', f: 'neutral', t: "...Yeah. I knew it was. I just needed one other person to say it so I'm not the only one walking round with it." }
        ] },
        { t: "Maybe it got tired of the bin.", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "Nothing that leaves a sack on a step every morning for a month gets tired. That's not tired. That's somebody who's made up their mind about something." }
        ] }
      ] },
      { n: "Pinned to the corkboard by the till, beside Mr. Bakery's note, there was a postcard. Osaka Castle against a too-blue sky. Cherry unpinned it and turned it over and held it out. On the back, in the old man's careful hand, three lines of katakana, and at the bottom, in English, in capitals that had clearly been copied letter by letter from somewhere, one word." },
      { n: "*Che-ri-i. Bread at six. BREAD. — B.*" },
      { s: 'cherry', f: 'happy', t: "He wrote in English. He doesn't know English. He found the word and copied it out for me. One word." },
      { s: 'cherry', f: 'sad', t: "...It's the right one. Of all the words. It's exactly the right one." },
      { s: 'cherry', f: 'neutral', t: "Come at four. Tomorrow. Not six, four. I'll show you the real thing. Not cake. Bread. The bit nobody sees." },

      { place: 'Iwatodai Station · The Bakery', time: 'Early Morning', bg: 'eqx-bakery-predawn', music: 'night', soft: true },
      // BG: iwatodai-bakery-predawn — the same tiny bakery at four in the morning: the shutter down, one bulb over a floured back counter, dough rising under cloths on wooden trays, the oven's door glowing, the small window in the back door black, frost at its edges.
      { n: "At four in the morning the station was a black shape with no trains in it, and the plaza was frost and one vending machine humming to itself, and under the half-down shutter of the bakery there was a bar of yellow light on the paving, and inside it was warm. Warm the way a coat is warm that somebody else has just taken off. The oven ticked. Dough was rising under damp cloths on the wooden trays, a whole row of them, breathing very slowly, like animals asleep." },
      { n: "Cherry had Mr. Bakery's radio on. It was between stations. She'd turned it on out of habit, Solar thought, and couldn't find the enka, and had left it on the static anyway, very low, and was humming over the top of it, badly, a song about a harbor.", sfx: 'glitch' },
      { s: 'cherry', f: 'neutral', t: "Hands. Flour on. Not like that. Like you mean it. You're not dusting a shelf, you're greeting a dog." },
      { n: "She put her own hands over Solar's on the dough. Floured, small, hard at the palms now, a baker's palms. She turned Solar's wrists over the way the old man had turned hers over the sponge, so the push went from the heel of the hand, down and away, and the fold came back over from the far side." }, // Dec 13 2026 (review) (rank 4 can play in August; the job is older than six weeks)
      { s: 'cherry', f: 'neutral', t: "From the bottom. Like you're turning someone over in their sleep. Gently. So they don't wake up and so they don't fall off the bed." },
      { ifChoice: { 'asks.cherry': 'yes' }, then: [
        { s: 'cherry', f: 'happy', t: "See, this isn't duty. Bakers aren't on duty. Bakers are on shift. That's a completely different word. You retired me and I took a shift. Totally allowed." },
        { n: "Her phone was face up on the flour bin beside the dough. Every few minutes the screen woke on its own, or she touched it with a floury knuckle without looking, and checked, and let it go dark." }
      ] },
      { ifChoice: { 'asks.cherry': 'choose' }, then: [
        { s: 'cherry', f: 'neutral', t: "Today's a bread day and a door day. I decided at three. You said I'd decide on my own clock. My clock says both. My clock's very greedy." }
      ] },
      { ifChoice: { 'asks.cherry': 'no' }, then: [
        { s: 'cherry', f: 'neutral', t: "On duty. Always. The oven's on duty too. It's the only other thing in this town awake at four that isn't something it shouldn't be." }
      ] },
      { n: "The back door was behind them. Solar had felt it there since she came in, the way you feel a window at your back in a train at night. Bolted, twice. The little square of glass in its top half black with the dark outside, the frost feathering in at the corners." },
      { n: "On the glass, on the outside, at about the height of a hand, there was a mark. White. A long soft smear going sideways, the way a cloth leaves a mark when you wipe a window in one stroke and don't go back over it. {%The way a glove would.%}" },
      { s: 'cherry', f: 'neutral', t: "It was there on the twenty-eighth. I cleaned it. It was there on the twenty-ninth. I stopped cleaning it." },
      { s: 'cherry', f: 'serious', t: "Mr. Bakery said don't open the back door after dark. Nobody said anything about cleaning the window. I'm not going outside in the dark with a cloth to argue with a smear. I'm not stupid." },
      { n: "The wind came off the bay and pushed at the back door, once, so the bolts rattled in their brackets, and Cherry's hand, floury, without looking, came off the dough and found Solar's sleeve and took it between finger and thumb, and held.", sfx: 'rattle' },
      { s: 'cherry', f: 'neutral', t: "...Shut up. It's a door." },
      { choose: [
        { t: "(Turn the radio up. Find her the enka.)", notes: 3, then: [
          { n: "She reached over with her free hand and turned the dial slowly through the static until a woman's voice came up out of it, thin and far off, singing about a harbor, the same song, or one so like it nobody could have told, and turned it up. Cherry laughed through her nose. Her hand stayed on Solar's sleeve through the whole song. The bolts didn't rattle again, or if they did, nobody heard." }
        ] },
        { t: "(Keep kneading. Stand between her and the door.)", notes: 3, then: [
          { n: "She shifted half a step so she was between Cherry and the back door, her shoulder to the glass, and kept kneading, from the bottom, the way she'd been shown, and Cherry looked at where she was standing and didn't say anything and kept hold of the sleeve." }
        ] },
        { t: "(Count out loud with her. The trays.)", notes: 2, then: [
          { n: "They counted the trays out loud together, the dough under the cloths, *one, two, three*, to sixteen, which was right, and then again, and on the second sixteen Cherry let go of the sleeve and wiped her hand on her apron as if she'd never been holding it." }
        ] }
      ] },
      { n: "The bread went in at five. They sat on the floor in front of the oven with their backs to the counter and watched it through the glass, the way they had with the cake, and it rose, and went gold, and the whole shop filled with a smell so ordinary and so good that Solar's eyes stung.", sfx: 'metal' }, // Dec 13 2026 (review) (rank 4 can play in August)

      { place: 'Iwatodai Station · The Bakery', time: 'Morning', bg: 'iwatodai-station', music: 'tender', soft: true },
      { n: "At six Cherry pushed the shutter up, and the cold came in with the gray light, and the first trains were running, and on the paving outside, in his coat, hair wet from a shower he'd clearly taken in a hurry, with Nana Two's head out of his zip, was Jihoon.", sfx: 'rattle' },
      { s: 'jihoon', f: 'happy', t: "First customer. Every day. It's a streak. Don't break my streak." },
      { s: 'cherry', f: 'neutral', t: "Wrist." },
      { n: "He held it out across the counter, inside up, the way you'd show a ticket at a gate. Cherry took it in her floury hand and looked, and let go, and that was all, and Solar understood she'd been doing it every morning since September at this counter, the two of them, a breakfast-table thing moved to a shop." },
      { s: 'cherry', f: 'neutral', t: "The first bun of the day's for whoever's there. That's the rule. He's always there. That's not the rule working. That's him cheating." },
      { s: 'jihoon', f: 'neutral', t: "It's called loyalty. Look it up." },
      { s: 'cherry', f: 'serious', t: "...Today there's two of you there. I don't have a rule for two." },
      { n: "She held the first bun out over the counter between them, on a square of paper, still too hot to hold properly, and looked at Solar, the way she looked at anybody she'd decided could make a decision." },
      { choose: [
        { t: "(Give it to Jihoon. Don't break his streak.)", notes: 2, then: [
          { n: "She nodded at Jihoon. He took it, and burned his fingers, and ate it anyway in three bites standing on the paving, and said *perfect* with his mouth full, and Cherry rolled her eyes so hard it looked painful and was smiling the whole time." }
        ] },
        { t: "(Put it in Cherry's hand. Close her fingers round it.)", notes: 3, flag: 'eqx-cherry-first-bun', then: [
          { n: "She took the bun off its paper and put it in Cherry's hand and closed Cherry's floury fingers round it, one at a time, the way Cherry had closed hers round the key." },
          { s: 'cherry', f: 'surprised', t: "...The first one's for whoever's there." },
          { s: 'solar', f: 'happy', t: "{.You're there..}" },
          { n: "Cherry stood behind the counter holding the bun. She looked at it. She looked at Jihoon, who had gone very quiet on the paving, and at Solar, and her mouth went tight and then went soft and then went tight again, and she ate it. Standing at the till. Looking furious. Her eyes red at the rims from the oven, she'd have said, from the oven. Jihoon clapped. Slowly. On his own, on the cold paving, like the end of a film." }
        ] },
        { t: "(Break it in three.)", notes: 3, then: [
          { n: "She broke it in three, unevenly, and handed the pieces out, and they ate it in a row, one behind the counter and two on the step, steam coming off the bread in the cold, nobody saying anything, three people eating the first of something." }
        ] }
      ] },
      { s: 'cherry', f: 'neutral', t: "Wednesdays. Four. If you want. You don't have to. It's cold and it's dark and I sing." },
      { choose: [
        { t: "Every Wednesday. Put me on the wall.", notes: 3, flag: 'eqx-cherry-shift', then: [
          { n: "Cherry took the pencil and went to the old man's rota under the clock and, under her own row, *Che-ri-i*, in small careful letters, wrote a third row with one day filled in.", sfx: 'scratch' },
          { n: "*Sol (Wed. 4).*" },
          { s: 'cherry', f: 'neutral', t: "...There. You're on a wall. It's binding. If you don't come I'll know. I'll come and get you." },
          { n: "She said it like a threat. Solar heard what it was under the threat, and kept it." }
        ] },
        { t: "I'll try. I can't promise every week.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "Try's fine. Try's honest. I'll leave the light on. Wednesdays. If there's a bar of yellow under the shutter, that's me, and you can come in or you can walk past." },
          { s: 'cherry', f: 'sad', t: "...Don't walk past too many times. That's all." }
        ] }
      ] },
      { n: "At seven she walked Solar to the crossing in the gray light with her apron still on under her coat. The lights changed. They crossed. On the far side Cherry stopped and turned back toward the shop, toward the shutter and the bar of light and the door, the way she always turned back toward a door." },
      { s: 'cherry', f: 'neutral', t: "Go to school. You smell like bread. Everybody's going to be so jealous. That's my gift to you." },
      { n: "All through first period Solar found flour under her nails, gray, rough, real, and pressed her thumbnail into it, and counted something under the desk, the trays, sixteen, and then started again." }
    ] },
    { after: '11/28', title: '8: strawberries', place: 'Iwatodai Station · The Bakery', time: 'After School', music: 'tender', scene: [
      { bg: 'iwatodai-station' },
      { n: "There was a cake on the counter under a glass dome borrowed from the cream-bun tray, and it was white. Properly white, cream piped round the top in a ring of little peaks, and on each peak, a strawberry, cut in half, shining, and in the middle of the ring, nothing yet, a smooth white circle like a field after snow." },
      { n: "Cherry was behind it with her arms folded so tightly it looked structural, glaring at it." },
      { s: 'cherry', f: 'serious', t: "Eleven. Practice cake number eleven. Don't touch the dome. Don't breathe on the dome. Junkyu breathed on the dome on Tuesday and I banned him for a day." },
      { n: "Beside the till there was an envelope. Plain, white, thick with coins and folded notes, and on the front in big confident capitals, THE CLUB, and under that, smaller, in a neater hand, a calculation: the price of a box of nine December strawberries from the supermarket, multiplied by four, plus tax, divided by four boys, rounded up." },
      { s: 'cherry', f: 'neutral', t: "Strawberries in December cost more than rent. Jaehyuk did the maths. They put in. I didn't ask. Hyunsuk wrote THE CLUB on it. No *Hate*. He's dropped the Hate. I didn't ask about that either." },
      { s: 'cherry', f: 'neutral', t: "Junpei's having a party. Before Christmas. The twenty-first, he says, the longest night, so it's the longest party. There's going to be a banner. I've seen the banner. It's very red." },
      { s: 'cherry', f: 'serious', t: "That's when. Two hundred and fifty-nine. I said three digits. I didn't say which three. I get to pick. I picked." }, // Dec 13 2026 (review) (the cake promise is first made in rank 3 (June/July))
      { ifChoice: { 'asks.cherry': 'yes' }, then: [
        { s: 'cherry', f: 'neutral', t: "And don't say I'm on duty. A cake isn't duty. A cake's the opposite of a door. You can't guard anything with a cake. I checked." }
      ] },
      { ifChoice: { 'asks.cherry': 'choose' }, then: [
        { s: 'cherry', f: 'neutral', t: "Mine. My clock, my cake, my date. I decided it at four in the morning with my hands in a bowl. That's the best way to decide anything, it turns out." }
      ] },
      { ifChoice: { 'asks.cherry': 'no' }, then: [
        { s: 'cherry', f: 'neutral', t: "Somebody's still got to count. I know. So I'm counting to two hundred and fifty-nine and then I'm putting a cake on it. That's still counting. It's just counting with cream." }
      ] },
      { s: 'cherry', f: 'neutral', t: "You're the taster. I decided. Taste." }, // Dec 13 2026 (review) ('official taster' was one rank-4 choice)
      { n: "She lifted the dome like a waiter and cut a sliver from the side with a knife held very straight, sponge and cream and half a strawberry, and put it on a square of paper, and slid it across the counter, and didn't breathe.", sfx: 'knife' },
      { choose: [
        { t: "(Taste it. Seriously. Eyes shut.)", notes: 3, then: [
          { n: "She ate it with her eyes shut, like a judge on television. The sponge gave. It was light, and damp in the right way, and the cream wasn't too sweet, and the strawberry was sharp against it. It tasted like a birthday somebody had planned for months. She opened her eyes and Cherry was leaning over the counter with her whole body." }, // Dec 13 2026 (review) (tasting the flat one was one rank-4 choice)
          { s: 'solar', f: 'happy', t: "...It's good, Cherry. It's really good." },
          { s: 'cherry', f: 'serious', t: "*Good* is what you say about a baby. Is it *good*, or is it the best cake anybody ever made for anybody." },
          { s: 'solar', f: 'happy', t: "It's nearly the best cake anybody ever made for anybody." },
          { s: 'cherry', f: 'neutral', t: "...Nearly. Okay. Nearly I can work with. Nearly's till the twenty-first." } // Dec 13 2026 (Kat's answers) (rank 8 can play later than three weeks out)
        ] },
        { t: "The middle's empty.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "The middle's for the number. On the day. In chocolate. I've been practicing the two and the five on baking paper. The nine keeps coming out like a six with ambitions." },
          { n: "She showed Solar the baking paper. Twenty-five nines, all in a row, getting better, and in the corner, very small, one that was just a heart, which she put her thumb over." }
        ] },
        { t: "(Taste it. Then eat the rest of the slice before she can stop you.)", notes: 3, then: [
          { n: "She tasted it, and then ate the rest of it, fast, all of it, and licked the cream off her thumb, and Cherry watched her do it with her mouth open." },
          { s: 'cherry', f: 'happy', t: "...That's the review. That's the best review. Nobody eats the whole practice slice. Junkyu ate one bite and said *structurally sound*." }
        ] }
      ] },
      { n: "Pinned under the Osaka Castle postcard there was a second one now. A temple in the snow. Cherry didn't unpin it; she just tapped it with a floury finger, the way you'd tap a barometer." },
      { s: 'cherry', f: 'neutral', t: "His daughter wrote that one. In English. Proper English, she's a nurse, she does it at work. She says his knees are bad in the cold and he's staying with her till spring. *Until spring.* There's another *until*. She says he talks about the shop every night at supper. She says he calls it *Cherry-chan's shop* now, like it's a joke, and then he doesn't laugh." },
      { s: 'cherry', f: 'serious', t: "So it's mine till spring. And spring's when everybody thinks there's going to be a door. Jungwon's got a whole folder about it. Mitsuru's got a board." },
      { s: 'cherry', f: 'sad', t: "...And I lie there at three in the morning before I get up and I think, if there's a door and I go through it, who opens at six. Who does Jihoon's wrist at the counter. Who bins the sack. It's such a stupid thing to think. It's a bakery. It's not mine. It's an old man's bakery by a station in a town that isn't even on a map at home." },
      { s: 'cherry', f: 'serious', t: "At home I've got a door too. You know I have. Every party. Every Friday. The whole school knows my face from the top of a stairwell. If I'm not there, who's there." },
      { n: "She said it fast, without looking up, piping a line of cream onto a scrap of baking paper to have something to do with her hands. Solar watched the line go wobbly at the end." },
      { choose: [
        { t: "Somebody else, maybe. For once.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...Somebody else. On my door." },
          { s: 'cherry', f: 'neutral', t: "That's insane. That's the most insane thing you've ever said and you once told me you were from three places." },
          { n: "But she put the piping bag down, and looked at the line of cream on the paper for a while, and didn't say no.", sfx: 'set-down' }
        ] },
        { t: "You don't have to know yet.", notes: 3, then: [
          { s: 'cherry', f: 'neutral', t: "I always know. That's my whole thing. I know the number." },
          { s: 'cherry', f: 'sad', t: "...I don't know this one. I hate it. It's like a stair that isn't there in the dark." }
        ] },
        { t: "(Take the piping bag. Pipe a two, a five, a nine. Badly.)", notes: 2, then: [
          { n: "She took the bag and piped *259* on the paper, and the nine came out like a six with ambitions, the way Cherry had said hers did, and Cherry looked at it and laughed, the real one, short, surprised, and took the bag back and fixed the nine with one flick of her wrist without even thinking about it." },
          { s: 'cherry', f: 'neutral', t: "...See. Hopeless. You need me. Everybody needs me. That's the problem." }
        ] }
      ] },
      { n: "On the wall by the till the five sheets were six now. Solar saw the new one before Cherry pointed at it." },
      { ifFlag: 'eqx-girls-left', then: [
        { n: "Four new rows at the bottom. *Chaewon. Sakura. Kazuha. Eunchae.* Ticked every day since the ninth. And under them, in pencil, *Yunjin (sometimes)*." },
        { s: 'cherry', f: 'neutral', t: "The girls are at the guesthouse now. Since the teacher. Since the tree. Four more on the door. Five when Yunjin stays late. I count them twice a night. Kazuha counts with me, she doesn't sleep either. She counts in Japanese. We meet in the middle." },
        { s: 'cherry', f: 'sad', t: "I sold him a melon bread once. The teacher. He paid in ten-yen coins and said it was for luck. I didn't know his name till the assembly." }
      ] },
      { ifEvent: 'eqx-seams', then: [
        { n: "At the top, the three names had their ticks, small and hard, all on the twenty-third." },
        { s: 'cherry', f: 'neutral', t: "I take bread up to the dorm now. Six-thirty. After Jihoon's bun. Your mom's in the armchair. She's always in the armchair. I don't think she's lain down since they carried her up." },
        { s: 'cherry', f: 'sad', t: "I ticked them on the twenty-third. Then I stood there with the pencil for like an hour. A tick's for when somebody comes in for bread. They didn't come in. They were carried." },
        { s: 'cherry', f: 'neutral', t: "And on Monday your mom looked at me over the bag and said, *you left a chocolate in it.* In the coat. In ninth grade. The one she lent me that night. *Mint. I hate mint. I ate it anyway.*" },
        { n: "Cherry's voice went. Just for a second, on *anyway*, the way a radio goes between stations. She picked up a cloth and wiped the clean counter." },
        { s: 'cherry', f: 'sad', t: "I cried in your kitchen. Into a dish towel. Miseon-ssi handed me a second dish towel without looking up from her tea. That's the whole story. Don't tell anybody that's the whole story." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "Halfway down the third sheet, *Aigis*. Ticked to the twenty-second of November. Then the squares were empty, and over the empty squares, very light, so light you'd only see it if you were looking, Cherry had drawn a ribbon. A little looping line, like a ribbon lying on paper." },
        { s: 'cherry', f: 'sad', t: "Hyein came in every morning for a week and bought one melon bread for her and left it on the counter. Didn't say anything. Paid for it and left it there and went." },
        { s: 'cherry', f: 'sad', t: "I didn't put them back in the case. I couldn't sell them. I ate them. At closing, every night, standing up. Somebody had to. It's a waste otherwise. That's all it was. It was a waste thing." }
      ], else: [
        { s: 'cherry', f: 'happy', t: "Aigis came in last week and bought one of everything. One of everything. She said she was *establishing a baseline*. She ate them in order, left to right, at the bench outside, and wrote something after each one. I've never been so scared of a review in my life." }
      ] },
      { n: "She closed at five. Solar helped. Wiped the glass, counted the till twice, because Cherry wanted it counted twice; covered the cake under its dome with a clean cloth, and Cherry tucked a napkin into the fold. *PRACTICE — NOT THE REAL ONE — STILL DON'T GET EXCITED.*" },
      { n: "At the back door Cherry checked the bolts. Both. Then again. Then she stood with her hand flat on the door, the way she always did now, and didn't take it away, and didn't look at the little window with the white smear on its outside, gone gray and stiff with frost, like a cast.", sfx: 'latch' },
      { s: 'cherry', f: 'neutral', t: "Can I ask you something. Not the town kind. Mine. I'm only going to ask once and then I'm going to pretend I didn't." },
      { s: 'cherry', f: 'serious', t: "I count everybody. Every door, every party, every night. I know how many are under the guesthouse roof tonight to the person. I've got six sheets on a wall. I always know the number." }, // Dec 13 2026 (Kat's answers) (looser head count: the number changes on 12/9 and with deaths)
      { s: 'cherry', f: 'sad', t: "And {.I always forget to count me..} Every time. Twelve on the roof at the party and I got to eleven and stopped, and I had to stand on the step in the dark and go, oh. Twelve. With me." }, // Dec 13 2026 (review) (rank 5 can play in September)
      { s: 'cherry', f: 'serious', t: "So if there's ever a night I'm not on the door. If it's ever me that's not there when somebody counts. You count me. You notice. You come and find me. Because nobody else is going to think to. I'm the one who counts. Who counts the one who counts." },
      { n: "She didn't look at Solar while she said it. She looked at her own hand flat on the bolted door, floury, the nails with the white crescents under them, the one she'd bitten in April painted over now in dark red, very neat." },
      // CG: eqx-count-me — the back room of a tiny bakery at dusk, a girl in an oversized apron with her floury hand flat on a bolted back door, its small window frosted and smeared white on the outside, a friend beside her; a white strawberry cake under a cloth on the counter behind them.
      { cg: 'eqx-count-me' },
      { choose: [
        { t: "(Take her hand off the door. Count her fingers. Out loud. Ten.)", notes: 3, flag: 'eqx-cherry-counted', then: [
          { n: "She took Cherry's hand off the door. It came easily, which surprised them both. She turned it palm up in the bulb light, flour in all the creases, and counted the fingers out loud, touching each one, slowly, the way you'd count for a child who'd just learned how." },
          { n: "*One. Two. Three. Four. Five.* Then the other hand, which Cherry gave her without being asked. *Six. Seven. Eight. Nine. Ten.*" },
          { s: 'solar', f: 'serious', t: "All of you. Every time. I'll come and find you." },
          { s: 'cherry', f: 'sad', t: "...Okay. Okay. That's the right number. That's all of me." },
          { n: "She didn't take her hands back for a while. When she did, she wiped them on her apron and looked very hard at the oven.", sfx: 'cloth' }
        ] },
        { t: "I'll count you. Every time. First, before anybody.", notes: 3, flag: 'eqx-cherry-counted', then: [
          { s: 'cherry', f: 'surprised', t: "...First? I'm not first. I'm never first. I'm the last one in and the one who shuts the door." },
          { s: 'solar', f: 'happy', t: "Then I'll start at the door." },
          { n: "Cherry looked at her. Then she laughed, short and cracked like the crust on a melon bread, and took her hand off the bolt, and put it on Solar's sleeve, between finger and thumb, on purpose this time, and held it, and didn't call it a habit." }
        ] },
        { t: "You won't go missing, Cherry.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "Everybody says that. Everybody says that about everybody. That's what people say right up until the night they're wrong." },
          { s: 'cherry', f: 'sad', t: "...{.Just count me..} You don't have to promise. Just do it." }
        ] }
      ] },
      { cg: null },
      { place: 'Iwatodai · Station Plaza', time: 'Evening', bg: 'station-concourse-evening', music: 'tender', soft: true },
      { n: "The plaza was strung with Christmas lights now, white ones, in the bare trees, and the station played a carol through a speaker that crackled on the high notes, and everybody going home had their collars up and their breath going ahead of them in the cold." },
      { n: "At the crossing Cherry stood with her hands in her pockets and the cake's empty dome under one arm, borrowed back for the morning. The light changed. They crossed. On the far side she stopped, and turned, the way she always did, back toward the shop, the shutter, the bar of yellow, the door." },
      { s: 'cherry', f: 'neutral', t: "Not long now. I'm counting. Then it's the real one. Then you can tell me if it's the best one or just nearly." }, // Dec 13 2026 (review) (rank 8 plays from 11/28 (23 days))
      { s: 'cherry', f: 'serious', t: "And Sol. I counted you. Just now. Crossing. I always count you. I'm just telling you so you know it's mutual." },
      { n: "She went. She didn't look back; Cherry never looked back. Solar stood under the white lights in the trees with the carol crackling and watched her the whole length of the street, a small straight figure in a coat over an apron, and counted her, one, out loud, under her breath, all the way to the corner, and then a while after." }
    ] },
    { after: '1/2', title: '9: lucky bags', place: 'Iwatodai Station · The Bakery', time: 'Daytime', music: 'tender', scene: [
      { bg: 'iwatodai-station' },
      { n: "In the first days of January every shop in Iwatodai opened its shutters at once, as if somebody had blown a whistle, and put a table out on the pavement piled with paper bags, sealed, stapled, with a price on the front and no way of knowing what was inside. Lucky bags. The station plaza was full of people carrying them, comparing them, tearing them open on benches in the cold and holding things up and groaning or shrieking.", sfx: 'rattle' }, // Dec 13 2026 (Kat's answers) (rank 9 can play after 1/2)
      { n: "The bakery had a table too. A small one, Mr. Bakery's old pasting table with a cloth over it, and on it, in a pyramid, brown paper bags stapled shut, each with *¥500* on the front in black marker and, under that, in red, in capitals, NO REFUNDS. NO QUESTIONS. GOOD LUCK." },
      { n: "Cherry was behind it in a coat over her apron and a knitted hat pulled down to her eyebrows, with her arms folded so tightly it looked structural, glaring at the plaza like it owed her money." },
      { s: 'cherry', f: 'serious', t: "Forty bags. I've sold thirty-one. Junkyu bought four, he thinks if he buys enough one of them'll have the strawberry thing in it. There is no strawberry thing. I told him. He doesn't believe in me." },
      { s: 'cherry', f: 'neutral', t: "Happy New Year. Buy one. You get a discount, you're staff. It's still five hundred. The discount's emotional." },
      { choose: [
        { t: "(Buy one. Open it right there.)", notes: 3, then: [
          { n: "She paid and tore the staples out on the spot. Inside: a curry bun, a sweet potato roll, a melon bread with the cookie crust gone dark and crackled in a way that meant cocoa in it, a bag of rusks, and, at the bottom, in a twist of wax paper, a single chocolate coin with the foil already a little dented, as if it had been held in someone's hand for a while before it went in.", sfx: 'bag' },
          { s: 'cherry', f: 'neutral', t: "...You got the coin. There's one coin in forty bags. That's the strawberry thing. Don't tell Junkyu." }
        ] },
        { t: "What's in them?", notes: 1, then: [
          { s: 'cherry', f: 'serious', t: "It says no questions. It's on the bag. In red. I did it in red so people would stop asking questions." },
          { s: 'cherry', f: 'neutral', t: "...Bread. It's bread. What do you think's in a bag from a bakery. Buy one." },
          { n: "She bought one. Cherry put it in her hands and then, when she thought Solar wasn't looking, slipped something small into the coat pocket on top of it. Solar found it on the walk home. A chocolate coin, its foil a little dented." }
        ] }
      ] },
      { n: "Everything in the bags was brown. Solar saw it when she looked at the shelves behind the glass. Everything in the shop was brown. Whole wheat, rye, buckwheat, the melon breads dark with cocoa, the rolls glazed till they shone like chestnuts. Not one white loaf. Not one cream bun. The shelf where the milk bread used to go was empty, wiped clean, with a card on it in Cherry's hand: *NOT TODAY.*" },
      { n: "Cherry saw her see it." },
      { s: 'cherry', f: 'neutral', t: "...Not today. Not for a while. I threw out every sack in the back. The day after. The twenty-second. Every sack in the shop, the good ones, Mr. Bakery's, the ones I'd checked myself, all of them. Asahi helped. We carried them to the bins at the back of the station at midnight and Asahi didn't ask one question." },
      { s: 'cherry', f: 'sad', t: "Then I stood at the counter for the whole of the twenty-third and didn't open. First day I didn't open since September. I couldn't touch it. Any of it. I'd put my hands in a bowl of it every morning since June and I couldn't put them near the bag." }, // Dec 13 2026 (review) (she started baking in June; the door was fourteen)
      { s: 'cherry', f: 'neutral', t: "Mr. Bakery's daughter got me sacks from a mill in Osaka. Brown ones. Rough. Whole grain, the stuff with bits in. You can see what's in it. You can see every bit. That's the only flour I'm touching. I can check it." },
      { s: 'cherry', f: 'serious', t: "And no gloves. I'm never wearing gloves in here. Bare hands. So everybody can see them the whole time. I don't care about hygiene. I wash them forty times a day. Look." },
      { n: "She held them up over the bags. Red. Raw at the knuckles from the washing and the cold, the skin cracked across the backs, flour in the cracks, brown flour, with bits in it." },
      { choose: [
        { t: "(Take her hands. Look at them properly. Both sides.)", notes: 3, then: [
          { n: "She took them across the table and turned them over, palms, backs, between the fingers, the way you'd check a child's hands before dinner, and Cherry stood and let her and stared over her head at the plaza with her jaw set very hard." }, // Dec 13 2026 (review) (taking her hand off the door was one rank-8 choice)
          { s: 'solar', f: 'sad', t: "They're yours. All ten." },
          { s: 'cherry', f: 'sad', t: "...I know. I count them in the morning. Isn't that stupid. I count my own fingers." }
        ] },
        { t: "You need hand cream.", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "I need a lot of things. Hand cream's not top." },
          { n: "The next day, there was a tube of hand cream on the counter by the till, the cheap kind from the drugstore by the station, in a pharmacy bag folded small. She didn't say who'd brought it. Solar knew the fold.", sfx: 'bag' }
        ] }
      ] },
      { place: 'Iwatodai Station · The Bakery', time: 'Daytime', bg: 'eqx-bakery-inside', soft: true },
      { n: "Inside, behind the counter, the wall list. Seven sheets now. Row after row ticked across the last week of December, small and hard, in pencil; every day since the twenty-second; she'd gone up the hill every morning at half six with a bag of brown rolls and ticked them off at the dorm door, one by one, as they came down the stairs sick and gray and apologizing." }, // Dec 13 2026 (review) (rows of the dead aren't ticked) // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "At the bottom of the seventh sheet there was a row with no name. Just a pencil line where a name would go, and empty boxes after it all the way across." },
      { s: 'cherry', f: 'neutral', t: "...That's for the blue one's brother. I didn't know his name. Nobody ever told me. He never came in for bread. I don't think he could." },
      { s: 'cherry', f: 'sad', t: "He held a door all night. Mitsuru said, at the wake. And I thought, that's my job. That's my exact job. And nobody counted him. Not once. Not ever. So I made him a row." },
      { n: "Solar told her. *Theodore.* Cherry wrote it in, at the start of the row, carefully, in her small hard hand. Then she stood with the pencil over the first box for a long time and didn't tick it and didn't dash it, and in the end she drew a very small door in it. A rectangle with a dot for the handle.", sfx: 'scratch' },
      { s: 'cherry', f: 'neutral', t: "The cake, though." },
      { s: 'cherry', f: 'serious', t: "Two hundred and fifty-nine. On the twenty-first. You ate two slices. I counted. You said you'd tell me. On the day. Best cake anybody ever made for anybody, or nearly." },
      { s: 'cherry', f: 'sad', t: "...And then the moon came up and nobody told me anything ever again. So I'm asking. I'm asking now. I need to know one thing about that day that isn't the other thing." },
      { choose: [
        { t: "The best. Not nearly. The best one anybody ever made for anybody.", notes: 3, flag: 'eqx-cherry-best', then: [
          { n: "Cherry looked at her. Then at the plaza. Then at the pyramid of bags, and straightened one that didn't need it." },
          { s: 'cherry', f: 'neutral', t: "...Okay." },
          { s: 'cherry', f: 'sad', t: "Okay. Good. Because I put everything in it. Everything I had. And everybody ate it, every single person, the whole room, before the door. I watched them eat it. I counted every plate. And I've been standing here for twelve days thinking, was that the last good thing. Was that it." },
          { s: 'cherry', f: 'neutral', t: "...The best one. Okay. I'll take the best one. I'll put it on the list." }
        ] },
        { t: "Nearly. You can do better. You'll have to make another one.", notes: 3, flag: 'eqx-cherry-nearly', then: [
          { s: 'cherry', f: 'surprised', t: "...{_Nearly._}" },
          { s: 'cherry', f: 'neutral', t: "*Nearly.* You're telling me nearly. After everything. After the strawberries cost more than rent." },
          { n: "And then she laughed. The real one, short, cracked like a crust, surprised out of her, so loud the people at the noodle stall's table turned round." },
          { s: 'cherry', f: 'happy', t: "Okay. Okay. Nearly. Then I've got to do another one. That's— okay. That's a reason. You just gave me a reason to make a cake. That's so sneaky. That's the sneakiest thing anybody's ever done to me." }
        ] },
        { t: "It was the last thing I tasted before. I keep coming back to it. That's what it was.", notes: 2, then: [
          { s: 'cherry', f: 'sad', t: "...Yeah. Me too. Me too. Strawberries. I keep tasting strawberries at night. Over the other taste. The one from the tin." },
          { s: 'cherry', f: 'neutral', t: "I'm glad it was mine. If something had to be the last thing, I'm glad it was mine and it was good. That's all. That's all I wanted to know." }
        ] }
      ] },
      { n: "They sold the rest of the bags by two o'clock. Junkyu came back for a fifth and was refused on principle. When the table was empty Cherry folded the cloth into a small hard square and put it under her arm and stood with her back to the shutter, looking at the plaza, at all the people going home with their lucky bags, and said, without turning round:" }, // Dec 13 2026 (review) (Solar's bag leaves eight)
      { s: 'cherry', f: 'neutral', t: "If I'm ever not here at six. One day. If you come down and the shutter's down and nobody's in the back." },
      { ifFlag: 'eqx-cherry-key', then: [ // Dec 13 2026 (Kat's answers) (the spare key was optional at rank 6 (eqx-cherry-key))
        { s: 'cherry', f: 'serious', t: "Open first. You've got the key. Open, get the rolls in, do Jihoon's wrist at the counter. Then come and find me. Because people need bread at six whether I'm here or not, and that's the job, and the job's the thing that doesn't stop." }
      ], else: [
        { s: 'cherry', f: 'serious', t: "Open first. I'll leave the shutter off the latch. Open, get the rolls in, do Jihoon's wrist at the counter. Then come and find me. Because people need bread at six whether I'm here or not, and that's the job, and the job's the thing that doesn't stop." } // Dec 13 2026 (Kat's answers) (no-key variant)
      ] },
      { choose: [
        { t: "No. I come and find you first. The bread can wait.", notes: 3, flag: 'eqx-cherry-find-first', then: [
          { s: 'cherry', f: 'surprised', t: "...The bread can't wait. Bread's the one thing that can't wait. It goes hard." },
          { s: 'solar', f: 'serious', t: "Then it goes hard. I'll count you first. Before anybody. Before the bread." }, // Dec 13 2026 (review) ('first, before anybody' was one rank-8 choice)
          { n: "Cherry didn't say anything for a while. She looked at the plaza. Then she put the folded cloth on top of her head, flat, like a mortarboard, for no reason at all, and left it there, and Solar understood it was so she'd have something to do with her face." },
          { s: 'cherry', f: 'sad', t: "...That's so stupid. That's so stupid of you. Okay." }
        ] },
        { t: "Okay. I'll open first. Then I'll come.", notes: 2, flag: 'eqx-cherry-open-first', then: [
          { s: 'cherry', f: 'neutral', t: "Good. That's the right order. That's professional." },
          { s: 'cherry', f: 'sad', t: "...Don't take too long over the rolls, though. You're slow with the rolls. Just so you know. I've timed you." }
        ] }
      ] },
      { n: "She went in. Solar heard the bolts on the back door, both, and then again, and then the radio, and then, after a moment, Cherry singing along to it under her breath, badly, in Korean, a song from home about a girl on a bicycle; and Solar stood on the plaza with a lucky bag in her arms and a chocolate coin in her pocket, and the sun going down orange behind the station, and didn't go home for a long time.", sfx: 'latch' }
    ] },
    { after: '1/25', title: '10: off the door', place: 'Iwatodai Station · The Bakery', time: 'Early Morning', music: 'tender', scene: [
      { bg: 'eqx-bakery-predawn' },
      { n: "The text came at nine the night before, from Cherry's number, in Cherry's capitals, and nothing else." },
      { ifFlag: 'eqx-cherry-key', then: [ // Dec 13 2026 (Kat's answers) (the spare key was optional at rank 6 (eqx-cherry-key))
        { phone: [{ from: 'cherry', t: "TOMORROW. 5:30. BAKERY. BRING THE KEY. DON'T BE LATE. I MEAN IT. THIS IS A WORK THING." }], contact: 'cherry' }
      ], else: [
        { phone: [{ from: 'cherry', t: "TOMORROW. 5:30. BAKERY. SHUTTER'S OFF THE LATCH. DON'T BE LATE. I MEAN IT. THIS IS A WORK THING." }], contact: 'cherry' } // Dec 13 2026 (Kat's answers) (no-key variant)
      ] },
      { ifFlag: 'eqx-cherry-key', then: [ // Dec 13 2026 (Kat's answers) (the spare key was optional at rank 6 (eqx-cherry-key))
        { n: "So she was there at five-thirty, in the dark, in the cold, with her breath going up white under the one streetlamp on the station side, and the key in her fist, warm, the one she'd carried since October. The shutter was down. The bakery was dark. Nobody in the back." }
      ], else: [
        { n: "So she was there at five-thirty, in the dark, in the cold, with her breath going up white under the one streetlamp on the station side and her hands in her pockets. The shutter was down. The bakery was dark. Nobody in the back." } // Dec 13 2026 (Kat's answers) (no-key variant)
      ] },
      { n: "For one second, standing in front of it, she couldn't move. Then she saw the note. Taped to the shutter at eye level, in capitals." },
      { n: "*OPEN UP. I'M FINE. I'M ASLEEP. I'M ASLEEP ON PURPOSE. THE ROTA'S ON THE WALL. JUNKYU'S COMING AT 5:45. DON'T LET HIM NEAR THE OVEN. — C.*" },
      { n: "And under it, smaller, in a different pen, as if it had been added afterwards, at the last minute, by somebody standing in the cold with the tape still in her teeth: *you counted me. this is me being counted. it's weird. bear with me.*" },
      { ifFlag: 'eqx-cherry-key', then: [ // Dec 13 2026 (Kat's answers) (the spare key was optional at rank 6 (eqx-cherry-key))
        { n: "Solar stood on the pavement and read it three times. Then she unlocked the shutter.", sfx: 'click' }
      ], else: [
        { n: "Solar stood on the pavement and read it three times. Then she put her hands under the shutter and lifted, and it came up, off the latch, the way Cherry had said it would be.", sfx: 'rattle' } // Dec 13 2026 (Kat's answers) (no-key variant)
      ] },
      { place: 'Iwatodai Station · The Bakery', time: 'Early Morning', bg: 'eqx-bakery-inside', soft: true },
      { n: "The rota was on the wall by the till, under the clock, under the Osaka postcards. A new sheet. Written out in Cherry's small hard hand, with a ruler: the days of the week across the top, and the hours down the side, five a.m. to seven p.m., and names in the boxes. JUNKYU. ASAHI. HYUNSUK + JAEHYUK (SUPERVISED). JIHOON (FRIDAYS, CUSTOMERS ONLY, DON'T LET HIM BAKE). SOLAR." },
      { n: "And in the box for today, five a.m. to nine, the box that had said CHERRY every single day since the twenty-fourth of September, in pencil, gone over so many times it had worn a shine in the paper; in that box, today, it said SOLAR + JUNKYU. And beside it, in the margin, very small: *C. off. (Asleep.)*" },
      { n: "Junkyu came in at five forty-four with his hair flat on one side and two coffees, and stood in the doorway in the dark looking at the rota on the wall as if it were a ransom note." },
      { s: 'junkyu', f: 'neutral', t: "...She's actually asleep. I went past the guesthouse. Her light's off. Her light's never off. I stood there like a stalker for a minute. Asahi thinks she's dead. She's not dead. She's snoring. Jihoon put his ear to the door." },
      { ifFlag: 'eqx-reached-cherry', then: [
        { n: "He didn't say the other thing. Neither of them did. That on the twentieth she'd gone out of the guesthouse at half past four in the afternoon to *do the morning dough early*, smiling, and her phone ringing on the bed behind her; and that the bakery had been dark the next morning, with nobody in the back, and nobody had opened it at six, because everybody who would have opened it was in a field." }, // Dec 13 2026 (review) (rank 10 can play after 1/25) // Dec 13 2026 (Kat's answers) (the kept walked out at four in the afternoon (one time across files))
        { n: "That she'd come out of the ward on Saturday with her wrists and her ankles strapped where the roots had come out, and walked straight past the guesthouse to the bakery and been physically carried home by Jihoon, over his shoulder, swearing, at ten past four in the afternoon, past half the station." }
      ] },
      { n: "They baked. Badly. Solar knew the rolls, more or less, from the morning Cherry had shown her at four; Junkyu knew where everything was and nothing about what to do with it. They got the first trays in late and the second tray in crooked and the melon breads came out with the cocoa crust cracked like the bed of a dry river, and at six exactly, by the clock, while the shop filled up with the smell of them, she put her hand on the shutter's chain and didn't pull it." }, // Dec 13 2026 (Kat's answers) (the Wednesday shift was one rank-7 choice)
      { n: "Six o'clock. Who opens at six. Cherry, at three in the morning, lying awake: *if there's a door and I go through it, who opens at six.*" }, // Dec 13 2026 (review) (rank 8 can play in December)
      { choose: [
        { t: "(Pull the chain. Open.)", notes: 3, then: [
          { n: "She pulled it. The shutter went up with its long tin rattle, into the dark of the station plaza, the lamp, the frost, the first salaryman already standing there in his coat with his breath going up, looking at his watch, looking at her, not surprised. Someone had opened at six. Someone always would.", sfx: 'rattle' }
        ] },
        { t: "(Let Junkyu do it.)", notes: 2, then: [
          { s: 'junkyu', f: 'flustered', t: "Me? I'm not— I'm day shift. I'm a Tuesdays-and-Thursdays man." },
          { n: "He pulled it anyway. The shutter went up with its long tin rattle, and he stood in the opening with both arms out, in his tea-colored apron tied twice round, facing the dark plaza and the one salaryman in it like a man facing a stadium, and said, in his gravest voice, *good morning, welcome*, and the salaryman said *one melon bread*, and Junkyu looked as if he'd been knighted.", sfx: 'rattle' }
        ] }
      ] },
      { n: "Jihoon was the first. He always was. He came across the plaza at four minutes past with his hands in his coat and his collar up, and stopped dead at the counter when he saw who was behind it." },
      { ifFlag: 'eqx-kept-jihoon', then: [
        { n: "His eyes were still red at the rims. Not crying. The roots. He'd worn sunglasses all week, at night, indoors, and nobody had made a single joke about it, which he'd said was the worst part. He took them off now, at the counter, so she could see his face, and squinted against the light of the cases." }
      ] },
      { s: 'jihoon', f: 'surprised', t: "...{!Where is she.!}" },
      { s: 'solar', f: 'neutral', t: "Asleep. On purpose." },
      { n: "Jihoon looked at her for a long moment. Then at the rota on the wall. Then he did a thing she'd never seen him do in all the time she'd known him: he laughed with his whole face, quietly, with his eyes shut, and leaned his forehead on the glass of the case for a second, and stayed there." }, // Dec 13 2026 (review) (Solar has three lives)
      { s: 'jihoon', f: 'neutral', t: "Okay. Okay. Do my wrist, then. She'll kill you if you don't. She'll check." },
      { n: "He pushed his sleeve up and laid his arm on the counter, palm up, the way he did every morning for her. The number in blue on the inside of the wrist. Solar read it out. He nodded, very seriously, as if she'd passed something." },
      { n: "At nine, Cherry came in." },
      { n: "Through the front. Not the back. Through the front door, with the bell, like a customer, in her coat and her knitted hat, with her hair still flat on one side from the pillow and a pillow-crease down her cheek, and she stood in the middle of the shop with her hands in her pockets and looked at everything. The trays. The crooked rolls. The cracked melon breads. Junkyu wiping the glass. Solar behind the counter in Cherry's own apron, tied twice round.", sfx: 'bell' },
      { ifFlag: 'eqx-reached-cherry', then: [
        { n: "Her wrists, where her sleeves rode up, were bandaged. Thin white strips. Under them, Solar knew, the marks went round like bracelets, the shape of the roots that had held her in the row. She didn't hide them. She'd stopped hiding her hands in January." }
      ] },
      { cg: 'eqx-off-the-door' },
      { s: 'cherry', f: 'neutral', t: "...One melon bread. Please." },
      { n: "Solar gave her one. In a paper bag. The best of the cracked ones, the least cracked, and Cherry paid for it, exactly, in coins, counting them out onto the counter one by one, and took the bag, and held it in both hands.", sfx: 'coins' },
      { s: 'cherry', f: 'sad', t: "Nobody's ever served me in here. Not once since June. I've never once been on this side." }, // Dec 13 2026 (review) (she started at the bakery in June)
      { s: 'cherry', f: 'neutral', t: "...The crust's cracked. You overproofed. It's fine. It's good. It's nearly." },
      { cg: null },
      // CG: eqx-off-the-door — morning light in a tiny station bakery, Cherry in a coat and knitted hat with a pillow crease on her cheek standing on the customer side of the glass counter holding a paper bag in both hands, Solar behind the counter in an oversized tea-colored apron tied twice round, Junkyu wiping the glass beside her, trays of cracked brown melon breads in the cases.
      { ifFlag: 'eqx-reached-cherry', then: [
        { n: "She sat on the crate in the doorway to the back, the customer's crate now, with the bag on her knee, and didn't open it. She looked at the plaza through the glass." },
        { s: 'cherry', f: 'sad', t: "I wasn't counting. In the row. Did you know that? I was standing in the field with roots in me and I wasn't counting anybody. Not one person. For the first time since eighth grade." },
        { s: 'cherry', f: 'sad', t: "It was the best I've ever felt. That's what I can't get past. It was so quiet. Nobody was mine to count. And I was so happy." },
        { s: 'cherry', f: 'neutral', t: "And then Jihoon was shouting in my ear, calling me an idiot, and my whole body was on fire, and I was counting again before I'd even opened my eyes. Him. You. Akihiko. The rope. I counted my way up the rope." },
        { choose: [
          { t: "We came and found you. That's what counting's for. Not the door. That.", notes: 3, then: [
            { s: 'cherry', f: 'neutral', t: "...{.You came and found me..}" },
            { s: 'cherry', f: 'sad', t: "I asked you to. At the back door, with my hand on the bolt. I didn't think you would. I thought it a bit. I thought it enough to ask." }, // Dec 13 2026 (review) ('I'll start at the door' was one rank-8 choice)
            { s: 'cherry', f: 'neutral', t: "Okay. So it's for that. Not the door. The finding. Okay. I can do that one. That's a better job." }
          ] },
          { t: "You can stop. Not because something takes it off you. Because you choose to.", notes: 3, then: [
            { s: 'cherry', f: 'neutral', t: "...Yeah. That's the difference, isn't it. In the row it was taken off me. Today I took it off. That's why the bed was so weird. I lay there at five and I could feel it, the not-going. And I made myself stay. On purpose. It was the hardest shift I ever did." }
          ] }
        ] }
      ], else: [
        { n: "She sat on the crate in the doorway to the back, the customer's crate now, with the bag on her knee, and didn't open it. She looked at the plaza through the glass." },
        { s: 'cherry', f: 'sad', t: "On the twentieth. I was on the door. At the guesthouse. I always am. I counted them out at four in the afternoon. I didn't know I was doing it. I'd been up since three, I was half asleep on the stairs and I heard the front door, and I counted, out of habit, one, two, and went back to sleep." }, // Dec 13 2026 (Kat's answers) (the kept walked out at four in the afternoon (one time across files))
        { ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark'], min: 1 }, then: [
          { s: 'cherry', f: 'sad', t: "Some of the people I counted out that night didn't come back in. I've got their rows on the wall. I don't know what to put in their boxes. I've put a line. A straight one. I keep going over it." } // Dec 13 2026 (review) (assumed dead.shinjiro and one rank-7 choice)
        ], else: [
          { s: 'cherry', f: 'neutral', t: "Everybody I counted out came back in. All of them. I ticked every one. I've never been so glad of a tick in my life." }
        ] },
        { s: 'cherry', f: 'neutral', t: "So I lay there this morning at five. And I didn't get up. On purpose. I lay there with my eyes open and I thought, who's on the door. And I thought, Solar is. And Junkyu, God help us. And I let them be." },
        { s: 'cherry', f: 'sad', t: "It was the hardest shift I ever did. Lying down. I nearly came down at six. I had my shoes on." }
      ] },
      { s: 'cherry', f: 'neutral', t: "Mr. Bakery's coming back. His daughter wrote. Spring. When his knees let him. And spring's when everybody thinks there's a door." },
      { s: 'cherry', f: 'serious', t: "I've decided. If there's a door, I'm going through it. I'm going home. And I'm going to be on the door, at home, at every party, every Friday, top of the stairwell, counting." },
      { s: 'cherry', f: 'neutral', t: "Not because nobody else will. Because I like it. Because I'm good at it, and it's mine. I picked it. I picked it lying in bed this morning, not counting anyone, with the ceiling and everything. It's a totally different job when you pick it. I can't explain it. It's the same stairwell." },
      { choose: [
        { t: "Then I'll see you at the top of it. Hey, VP.", notes: 3, then: [
          { s: 'cherry', f: 'surprised', t: "...*Hey, VP.* You can't— that's my line. That's what I say to you. You can't say it to me." },
          { s: 'solar', f: 'happy', t: "Somebody's got to count you in." },
          { n: "Cherry looked at her, and her mouth went, at one corner, and she looked very hard at the oven, which wasn't on, and said *overproofed* again, to the oven, for no reason, and wiped her eyes on her coat sleeve with the paper bag still in her hand." }
        ] },
        { t: "And the bakery?", notes: 2, then: [
          { s: 'cherry', f: 'neutral', t: "Junkyu. I'm leaving it to Junkyu. Until Mr. Bakery's back. Don't laugh. He opened the shutter today like it was a wedding. He's got the heart for it. He's just got no hands." },
          { s: 'junkyu', f: 'surprised', t: "...I'm right here." },
          { s: 'cherry', f: 'neutral', t: "I know. I counted you." }
        ] }
      ] },
      { n: "She got up. She went to the wall, to the list, the seven sheets of it, the whole household, every day since September; and from the till she took the pencil, and held it out." }, // Dec 13 2026 (review) (rows of the dead aren't ticked)
      { s: 'cherry', f: 'serious', t: "You do it. You've got the neat hand. Bottom of the last sheet. There's room." },
      { n: "Solar took the pencil. At the bottom of the seventh sheet, under Theodore's row with its small drawn door, she wrote one more name, in capitals, as neat as she could make them.", sfx: 'scratch' },
      { n: "{!*CHERRY.*!}" },
      { n: "And in the box for today, a tick. Small. Hard. The way Cherry made them." },
      { s: 'cherry', f: 'sad', t: "...There. That's all of me. That's the right number." },
      { n: "Something settled in Solar as she said it, low, steady, a weight that went all the way down and sat, like a key turning in a back door, both bolts, and then again. She knew what it was. The Chariot. All the way round. It felt exactly like being counted." },
      { n: "Cherry ate the melon bread standing up at the window, in her coat, as a customer, the whole thing, every crumb, while the plaza filled up with people going to work, and Junkyu sold them bread badly and beamed, and the shutter stayed up, and nobody was on the door; and when she'd finished she folded the paper bag into a small hard square and put it in her pocket, and said, to the window, *it was good, actually*, and went home to sleep until noon." }
    ] }
  ],
  // After MAX (February): off duty. Plays at her home, rotating.
  afterMax: [
    { place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', scene: [
      { bg: 'wilduckburger' },
      { n: "She was in the corner booth at Wild-Duck Burger with her feet up on the opposite seat and a tray of fries in front of her and nothing else, no notebook, no list, no phone face up; just fries. She was eating them one at a time, slowly, looking out of the window at the Strip, at nothing." },
      { s: 'cherry', f: 'neutral', t: "Don't. I know. I'm doing nothing. It's a new thing. Hyein says I have to practice. She gave me a schedule for it. It says *2-4 p.m.: nothing.* It's highlighted." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'cherry', f: 'neutral', t: "...Sit. You can do nothing too. There's room. I'm not counting the booth." },
      { choose: [
        { t: "(Sit. Steal a fry.)", notes: 3, then: [
          { n: "She sat and took a fry. Cherry watched her take it with narrowed eyes, as a matter of form, and then pushed the tray an inch toward her across the table, which in Cherry was a speech." }
        ] },
        { t: "How's nothing going?", notes: 2, then: [
          { s: 'cherry', f: 'serious', t: "Terribly. I've counted the ketchup bottles. Eleven. I've counted the people in the queue. Six. I counted the fries. I'm doing it in my head now so nobody can see." },
          { s: 'cherry', f: 'happy', t: "...I didn't count you, though. When you came in. I just looked up and went, oh, Solar. That's progress. Hyein's going to give me a sticker." }
        ] }
      ] },
      { n: "They did nothing until four. The fries ran out. Cherry ordered more and didn't eat them. At four exactly she looked at the clock above the counter, and Solar watched her not get up, and not get up, and not get up; and then she put her feet back on the opposite seat, crossed at the ankle, and folded her arms, and stayed." }
    ] },
    // Nov 28 2026 (sweep 2): a second afterMax (MAX 1/25 → the end had one entry). [INVENTED — confirm] "be second at something".
    { place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', scene: [
      { bg: 'wilduckburger' },
      { n: "Cherry was in the queue. Not the booth; the queue, at the counter, third from the front, with her arms folded and her jaw set and a crumpled bit of Hyein's schedule in one fist, and she looked round when the door went and saw Solar and closed her eyes like someone on a ride she hadn't wanted to get on.", sfx: 'door-open' },
      { s: 'cherry', f: 'serious', t: "Don't. It says *3 p.m.: be second at something*. It's three. I'm third. Third's more than second. Third's extra credit." },
      { s: 'cherry', f: 'neutral', t: "...Get in front of me. Go on. It doesn't count if I pick who. Hyein said. You have to just happen to me." },
      { choose: [
        { t: "(Get in the queue in front of her. Order slowly.)", notes: 3, then: [
          { n: "Solar got in front of her. She ordered slowly, a burger and fries and then, after real thought, a change to the fries, and then a drink, and then a change to the drink, and behind her she could hear Cherry breathing through her nose like a kettle, and when Solar finally stepped aside Cherry stepped up to the counter and ordered in one breath, without looking at the menu, the way she'd ordered every day of her life." },
          { s: 'cherry', f: 'happy', t: "{^I *hated* that.^} That was the worst minute of my whole year, and I have had a *year*. Do it again tomorrow." }
        ] },
        { t: "(Wave the man behind you ahead of both of you.)", notes: 2, then: [
          { n: "The man behind them was a salaryman with his tie loose who'd only wanted a coffee, and when Solar waved him past he looked at both of them, and at Cherry's face, and went past very carefully, the way you'd step round a dog you weren't sure of." },
          { s: 'cherry', f: 'neutral', t: "...Fourth. I'm fourth. You made me fourth." },
          { n: "Then she started laughing, in the queue, helplessly, bent over with her hands on her knees, and by the time she got to the counter she couldn't order at all and Solar had to do it for her, and she let her, which was the strangest thing of all." }
        ] }
      ] }
    ] }
  ]
});
