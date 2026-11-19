/* Persona 3: Equinox · Kim Chaewon · VII The Chariot. Link data (femc-equinox-game.html). Format: link fields in
   assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1–6. Rank 1 (after 6/27: she came through on 6/26 in the red, story-act2 'eqx-stage'; her home is Club
   Escapade on Wednesday, Friday and Saturday evenings, so 6/30 at the earliest). Rank 2 'closing time' (after 8/7, summer
   break: Club Escapade from ten, the DJ booth through the red hour (the coffins counted: one fewer than went in), the 2 a.m.
   count out, the konbini step by Port Island Station till the first train, the boarding house gate at five; reads
   eqx-chaewon-count for its opening and the leave-fast beat). Rank 3 'zero' (after 10/1, always after the equinox: the empty
   club at six before opening, the three, the four footsteps in the kitchen, the sixth-place tape, her ask, the first ten
   counted in, Hanni at the escalator; reads dead.shinjiro, eqx-persimmon (past tense: the girls have left the house),
   eqx-fathers-moved, eqx-culture-stage). Ranks 7–10 still to write. Shape: the stub fields from
   assets/femc/equinox/data/links.js (this file wins over the stub).
   Shared memory: the strangers epilogue (Yunjin's Songdo studio friends, the Daeboreum committee, "for margin"); the 6/26
   atrium and the boarding house at five in the morning. She carries all three of her lives at once; the link never says what
   she is at home in the Runners or HOAX worlds beyond "a stranger to the others" (keep it that way).
   The hook: she's the one who counts. Here all five of them are under one roof for the first time in any life.
   Reads: ifEvent eqx-hunted (7/27 night: the girls moved into one room with the light on) for one line.
   Flags this file sets: eqx-chaewon-count (rank 1: Solar counts the room with her; read by rank 2).
   Rank 2: eqx-chaewon-rule-wait | eqx-chaewon-rule-twos | eqx-chaewon-rule-counted (the rule Solar writes in RULES; cosmetic).
   Rank 3 records her ask ("stay together", her version: rule one at the top of RULES): tally asks.chaewon yes / no / choose
   (+ cakes / choose / asked), flag eqx-asked-chaewon (hidden "Stay. Please.", asked +1). Nothing reads the new ones yet.
   For later ranks: the one always still inside (rank 2: one fewer in the red than went in, every night); the rest-stop day
   at nine, the same in all three lives; RULES and rule one (yes: written; choose: the top left empty, pencil behind her ear);
   the bag she packs and unpacks; the four footsteps; "you're one I always get right" (the keep-her-alive hint).
   Rank 4 '4: roll call' (after 10/22, Fri; plays almost always after the Fathers' Hill): Club Escapade in the first cold (her
   new KIM C. · DOOR lanyard), the drained fountain at 11:50 (her nightly *here?* roll call of the whole household, copied off
   Mitsuru's board: the mothers' boxes hold circles, "not yet"), the Red Hour (a blank-sender *here* stamped 6/26: one over),
   the walk home (guesthouse if eqx-girls-left, else the gate; reads eqx-fathers-moved), her 1:15 text to Solar alone, "1".
   Reads eqx-1023 + dead.shinjiro (she counted them up the hill; his row ruled off), asks.chaewon (yes: sleeping, forgot to
   count all of Saturday; no: counting on nothing; else choose: *here* and *home* rubbed through), eqx-asked-chaewon.
   Rank 5 '5: ticket one' (after 11/12, Fri, November rain): she works the cloakroom on Wednesdays (the cloakroom girl went
   home to Hiroshima); her packed bag on hook 41 ("I don't want to decide in that house"; yes: Kazu's things, in case; no: a
   bag for three homes; choose: only hers); the gray raincoat on hook 1, there since spring (a still-soft rice cake in its
   pocket); the end of the rest stop ("But you're fine. You were always fine." from three mothers); the Red Hour in the
   cloakroom: hook 1 empty, a wet patch where someone stood; at one the coat back, dry (RULES: *Now I know what it wears.*);
   she gives Solar the bag's ticket; at the escalator she presses the counter twice. Reads asks.chaewon (yes: only the round
   hand left in the notebook, "quieter in my head"), eqx-1122 (she counted the three ward beds; dead.aigis: the dark window),
   eqx-culture-stage (the sixth-place tape now inside her notebook cover).
   Rank 6 '6: and chaewon' (after 12/3, Fri, December, the club at six): Solar sees she never counts herself (zero with her
   standing in it); she presses one for herself; the guesthouse (eqx-girls-left: not one sock; she cried in the van; the heater
   clanks three times an hour) or still the house (the kitchen footsteps went back to one the night of the tree); the mothers
   at the dorm (three heads, from the wall); her own name on the roll call (yes: in a hand that isn't the round one); Chenle
   texts her ask floor at midnight (the Road Home: a motorway rest stop, a bus with its door open, a woman counting
   "and chaewon. everybody's here. we're all together."); her 1:15 text, "2". Reads eqx-chaewon-ticket (keep it till March).
   Rank 4 flags: eqx-chaewon-roll (Solar is on her roll call; set every time), eqx-chaewon-over-not-ours | -over-down |
   -over-noted (what Solar does with the one over). Rank 5: eqx-chaewon-coat-pockets | -coat-left | -coat-why; eqx-chaewon-ticket
   (Solar holds ticket 41) | -ticket-hers | -ticket-number. Rank 6: eqx-chaewon-self-pressed | -self-counted | -self-held (how
   she's counted in), eqx-floor-chaewon (hook: her ask floor in the Well, §8). No new tallies. Nothing reads the new ones yet
   (rank 6 reads eqx-chaewon-ticket).
   For ranks 7+: the counter left on one; ticket 41 (with Solar till March, if she took it); the one over and the gray coat on
   hook 1 (what it wears); her own name on the roll call; the rest stop floor ("everybody's here") wants her in the party. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'chaewon', name: 'Kim Chaewon', short: 'Chaewon', arcana: 'Chariot', numeral: 'VII', from: 'Runners · strangers · Hoax', kind: 'arrival',
  world: 'RSH', romance: null, arrives: '6/26', starts: '6/27', lodging: 'boarding',
  home: { area: 'mall', spot: 'Club Escapade', slot: 'evening', days: [3, 5, 6],
          hint: 'Wednesday, Friday and Saturday evenings, at Club Escapade, counting everybody in.' },
  approach: "At the velvet rope outside Club Escapade a girl in a borrowed staff lanyard is standing very straight with a metal hand counter in her fist, clicking once for every person who goes in, her lips moving, and she doesn't look up until the number comes out right.",
  ranks: [
    { after: '6/27', title: '1: headcount', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-clubescapade-door-summer' },
      // BG: clubescapade-door-summer — the side entrance of a nightclub inside a shopping mall on a humid summer evening, a velvet rope on brass posts, a bored doorman on a stool, purple light spilling from the doorway onto tiled floor.
      { n: "Club Escapade didn't open its doors until eight, and even then it opened them the way a cat opens its eyes, slowly, without interest, a slice of purple light and a bass line you felt in your back teeth before you heard it. By half past, on a Friday in summer, the line ran past the shuttered flower shop and round the corner toward the fountain, office workers with their ties in their pockets and girls from the university with their heels in their hands, all of them sticky with the kind of heat that came off the bay at night and sat on the mall like a lid." },
      { n: "At the rope, beside the doorman, there was a girl Solar had last seen sitting in a pile on the atrium floor in the red." },
      { n: "Chaewon had a staff lanyard round her neck that said TEMP in marker and a metal hand counter in her right fist, the old kind, chrome, with a little wheel of numbers in a window, and every time somebody stepped past the rope she pressed it, *click*, and her lips moved, and her eyes went to the doorway and back as if she were checking the person had really gone through it. The doorman, a huge man with a tiny ponytail, was eating a rice ball and letting her do it. He looked like he'd tried to stop her once and decided against it." },
      { s: 'chaewon', f: 'neutral', t: "Three hundred and twelve. Hi. Hold on. Three thirteen." },
      { s: 'chaewon', f: 'neutral', t: "...Okay. Hi. Solar. Solar-ssi? Solar. I don't know what I call you. In one of them I call you *unnie* and you're younger than me. It's a whole thing." },
      { choose: [
        { t: "Solar's fine. In all of them.", notes: 3, then: [
          { s: 'chaewon', f: 'happy', t: "Solar. Good. One rule for all three. I like a rule that works three times." }
        ] },
        { t: "You got a job already.", notes: 2, then: [
          { s: 'chaewon', f: 'flustered', t: "I didn't get a job. I asked on Sunday if I could stand here. They said no. I stood here anyway. On Monday he gave me the lanyard." },
          { n: "The doorman, hearing the word *Monday* in the middle of Korean, lifted his rice ball at Solar in a small, defeated salute." }
        ] },
        { t: "(Watch her count the next three.)", notes: 3, then: [
          { n: "Three more. A man in a linen shirt. Two girls holding hands. *Click. Click, click.* Each time her eyes followed them all the way into the purple, past the cloakroom, to the corner where the light swallowed them, and only then came back. It wasn't a job. It was something she needed to see done properly." }
        ] }
      ] },
      { n: "She explained it between clicks, the way someone explains a thing they've already explained to themselves many times in the dark." },
      { s: 'chaewon', f: 'neutral', t: "It's the in and out. I like knowing how many people are in a room. Exactly. Not about. You know when you get to a place and you don't know who's already inside? I hate that. I can't breathe right until I know." },
      { s: 'chaewon', f: 'neutral', t: "In the studio in Songdo I take the register even though nobody asked me to. I write everybody's name on the whiteboard when they come in and rub it off when they go. Yunjin draws faces on hers." },
      { s: 'chaewon', f: 'neutral', t: "And in the other two... I count other things. Chairs. Bus stops. People at a table. I didn't know it was the same habit until the night we came. Until I had all three at once and they were all doing it." },
      { n: "She held up her other hand. In it, folded back on itself, there was a small notebook with a pencil shoved through its spiral, and she opened it to show Solar the night's tally: neat columns of strokes in fives, the time at the top of every column." },
      { n: "The first column was in a round, careful hand, the kind you'd learn copying out characters for a teacher. The second leaned forward in a hurry and looped its sevens. The third was small and square and pressed hard enough to dent the page underneath. All three were hers. You could see it in the way every one of them crossed its fives, the same little hook at the end of the stroke." },
      { s: 'chaewon', f: 'neutral', t: "I don't pick. I just write, and whichever one of me is holding the pencil, that's the hand. It changes in the middle of a number sometimes." },
      // CG: eqx-headcount — a young woman in a temporary staff lanyard at a nightclub's velvet rope at night, a chrome hand counter in one fist and a small open notebook in the other, its page ruled with tally marks in three visibly different handwritings, purple light from the doorway behind her.
      { cg: 'eqx-headcount' },
      { choose: [
        { t: "Mine does that too. Since April.", notes: 3, then: [
          { n: "Chaewon looked up from the page. For a second she didn't say anything at all, and the counter hung still in her fist, and somebody stepped past the rope without being counted." },
          { s: 'chaewon', f: 'sad', t: "...Oh. Good. Not good. Good that it's not only us." },
          { n: "Then she noticed the person she'd missed, and her whole face changed, and she leaned through the doorway and counted them from behind, *click*, as they went into the purple, and let out a breath." }
        ] },
        { t: "Does it scare you?", notes: 2, then: [
          { s: 'chaewon', f: 'serious', t: "No. Yes. It scares me that it doesn't scare me. It feels normal. It feels like I always had three and somebody only just turned the light on." }
        ] },
        { t: "(Take the pencil. Write a five, the way you write it.)", notes: 3, then: [
          { n: "Solar took the pencil and made a gate of five strokes at the bottom of the third column, without thinking, the way she'd made them in three different classrooms in three different years. Her fifth stroke had a hook at the end. They both looked at it. Chaewon didn't say anything. She shut the notebook very gently, as if it might wake up." }
        ] }
      ] },
      { cg: null },
      { place: 'Paulownia Mall · Fountain', time: 'Night', bg: 'paulownia-mall-night', music: 'tender', soft: true },
      { n: "At ten the doorman took over and Chaewon gave him back the counter, reluctantly, the way you hand over a baby, and the two of them walked down to the fountain and sat on its rim with two cans of peach soda from the vending machine. The water had been turned off for the night. It sat in the basin flat and black and full of coins." },
      { s: 'chaewon', f: 'neutral', t: "Five. That's the number I like." },
      { s: 'chaewon', f: 'neutral', t: "Kazuha, Sakura, Eunchae, me. And Yunjin. Five. In the boarding house, at breakfast, there are five of us at the end of the table. Every morning. I count it every morning and it's five every time." },
      { s: 'chaewon', f: 'happy', t: "Do you know how many times in my whole life that's happened? Counting all three? It's happened since we came. That's it. That's all the times." },
      { n: "She said it brightly. She was holding the can in both hands, her thumbs running round and round its rim, and Solar knew that brightness, knew it from the inside, the face you put on over a thing so heavy that if you let it show on your face you'd have to sit down." },
      { s: 'chaewon', f: 'neutral', t: "At home, in two of them, I walk past Sakura and don't know her. In one I've never seen Kazuha at all. In one, Eunchae's a girl from a different school. It's only in Songdo we're all in a room. And Songdo isn't..." },
      { n: "She stopped. She didn't finish it. She didn't have to; Solar had been in Songdo, in the winter, and knew what was on the other side of the studio's window at night, and what Yunjin carried home from it, and that Chaewon, as far as anyone in that city ever let her know, knew nothing about any of it at all." },
      { s: 'chaewon', f: 'neutral', t: "Here we're all in one house. All five. No missing. I can count to five without anybody missing." },
      { choose: [
        { t: "It's a good number.", notes: 2, then: [
          { s: 'chaewon', f: 'happy', t: "It's the best number. I'm going to put it on a T-shirt." }
        ] },
        { t: "Even here, people go missing, Chaewon.", notes: 3, then: [
          { n: "She looked at Solar. It wasn't a hurt look. It was a captain's look, the look of someone being told the weather by the only person on deck who could read it." },
          { s: 'chaewon', f: 'serious', t: "...I know. Mitsuru-ssi told us. Doors. The red. Don't open for voices. I wrote it on the inside of all five doors in the house. In marker. Mrs. Oka said she didn't mind." }
        ] },
        { t: "(Clink your can against hers.)", notes: 3, then: [
          { n: "Solar clinked her can against Chaewon's. Chaewon looked surprised, and then clinked back, harder, and then made her clink it again so they'd done it an odd number of times, which she said was better luck, and which she'd clearly just made up." }
        ] }
      ] },
      { n: "They sat. The mall emptied round them. A cleaner went by with a floor machine, humming, and nodded to them, and Chaewon counted him without seeming to know she was doing it, a small movement of her thumb against the side of the can, *one*." },
      { s: 'chaewon', f: 'neutral', t: "Can I tell you a stupid thing? It's stupid. I haven't told the others." },
      { s: 'chaewon', f: 'neutral', t: "At the club. When it closes. At two. Everybody goes out the front and I count them out, backward, from whatever it was, down to nothing, the way you're supposed to. Zero. Everyone's gone. Then the doorman locks up." },
      { s: 'chaewon', f: 'serious', t: "It's never zero. Every night since Monday, I get down to the end and the counter says one. One person still inside." },
      { s: 'chaewon', f: 'neutral', t: "So I go back in. I've gone back in three times. The lights are up, the floor's sticky, it's just a room. The toilets, the cloakroom, the little office. Nobody. One time the cloakroom girl had left a coat on a hanger and I stood and looked at it for a long time because it was the only thing in there and it was something." },
      { s: 'chaewon', f: 'neutral', t: "The doorman thinks I miscount. I don't miscount. I've never miscounted in my life. In any of them." },
      { n: "The water in the fountain lay flat and black. Nothing moved in it. The coins at the bottom lay where they'd been thrown, hundreds of them, the small change of everybody's wishes, and for a moment Solar had the absurd feeling that if she counted them they'd come out one wrong too." },
      { choose: [
        { t: "Next time, I'll come at two. We'll count it together.", notes: 3, flag: 'eqx-chaewon-count', then: [
          { s: 'chaewon', f: 'surprised', t: "...You'd come at two? In the morning?" },
          { s: 'solar', f: 'neutral', t: "Two counters. If we both get one, it's not you." },
          { s: 'chaewon', f: 'happy', t: "And if we both get one?" },
          { s: 'solar', f: 'neutral', t: "Then we leave. Fast. Together." },
          { n: "Chaewon laughed, a short startled laugh, and then stopped laughing and nodded, seriously, as if Solar had told her the procedure for a fire, which was more or less what she'd done." }
        ] },
        { t: "Maybe the counter's broken.", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "I swapped it. He's got two. The other one does it too." },
          { s: 'chaewon', f: 'neutral', t: "...That's not better, is it. I wanted you to say it was broken. You said it. Thank you. It's not broken." }
        ] },
        { t: "Don't go back in. Next time, just leave it at one.", notes: 2, then: [
          { s: 'chaewon', f: 'sad', t: "Leave somebody in a room? Even if there's nobody?" },
          { s: 'solar', f: 'neutral', t: "Especially if there's nobody." },
          { n: "Chaewon thought about it for a long time, frowning, and then wrote it in her notebook, on the back page, under a heading that just said RULES, in the square hard hand. Solar couldn't read the rules above it. There were a lot of them." }
        ] }
      ] },
      { place: 'Iwatodai · River Street', time: 'Night', bg: 'eqx-oka-gate', music: 'eerie' },
      { n: "She walked Chaewon home, because the rule was twos after dark, and because Chaewon, without asking, had already started walking in step with her. Down off the island, over the bridge with every lamp lit, through the quiet streets of Iwatodai where the summer insects were going in the hedges like something being wound up, and down the river street to the boarding house gate." },
      { n: "The lamp in the hall was lit. It was always lit. A tin of rice cakes sat on the step inside the door with its lid off, the way Mrs. Oka left it for anyone coming in late, and the kitchen window was a square of warm yellow with the shape of the landlady moving behind the glass, back and forth, back and forth, in no hurry, as if she'd been doing it for hours." },
      { n: "Chaewon stopped at the gate with her hand on the latch. She looked up at the house. At the four upstairs windows. Solar watched her count them, her lips moving, and then the one at the end where the light was on." },
      { ifEvent: 'eqx-hunted', then: [
        { n: "One window, now. Since the twenty-seventh they slept in one room, all four, futons edge to edge, with the light on and a chair under the door handle, and Yunjin came down from the dorm some nights to make five on the floor. Chaewon looked at the one lit window for a long time. Her thumb moved against her fist, where the counter wasn't." },
        { s: 'chaewon', f: 'neutral', t: "...Four in. Four's the right number. For tonight. I checked." }
      ], else: [
        { s: 'chaewon', f: 'happy', t: "Three in. Plus me. Four. Plus Yunjin up the hill. Five." },
        { s: 'chaewon', f: 'neutral', t: "...She left the gate open again. She always leaves it open for us. Isn't that nice. Like we're always expected." }
      ] },
      { n: "She went in. She shut the gate behind her and dropped the latch, which Mrs. Oka never did, and stood on the far side of it for a second with her hand flat on the wood." },
      { n: "Then the kitchen door opened, and the landlady's voice came out into the hall, warm, glad, calling her *child*, asking had she eaten, and Chaewon called back *yes, Oka-san, I'm home*, the way you'd answer your own mother, and went up the path toward the light, and Solar, standing in the dark on the other side of the gate, heard the spare hand counter in her pocket, the second one, the one she'd forgotten to give back, go *click*, once, all on its own." }
    ] },
    { after: '8/7', title: '2: closing time', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
      { bg: 'clubescapade-outside' },
      { ifFlag: 'eqx-chaewon-count', then: [
        { n: "She'd said two, so she came at ten, because you didn't turn up at the end of somebody's count without having seen the start of it, and because Hanni had needed four hours of warning and a signed note on the rota before she'd let *S* go out after dark with nobody's initial beside it but a girl from the boarding house." },
        { n: "Chaewon was at the rope. She saw Solar coming up from the fountain and her thumb stopped on the counter, and her whole face went very still and very bright, the face of somebody who'd been told a thing would happen and hadn't let herself write it down in case it didn't." },
        { s: 'chaewon', f: 'happy', t: "You came. You said two and you came at ten. That's— okay. That's eight hundred percent more than I asked." }
      ], else: [
        { phone: [
          { from: 'chaewon', t: "this is chaewon. i got your number off hanni-ssi's rota. sorry. it's on the corkboard. that's practically public" },
          { from: 'chaewon', t: "you don't have to. it's stupid. but if you're up at two any night this week i'm still getting one" },
          { from: 'chaewon', t: "every night. one. i wrote it down every night. it's still one" }
        ], contact: 'chaewon' },
        { n: "So she came at ten, because you didn't turn up at the end of somebody's count without having seen the start of it, and because Hanni had needed four hours of warning and a signed note on the rota before she'd let *S* go out after dark with nobody's initial beside it but a girl from the boarding house." },
        { s: 'chaewon', f: 'surprised', t: "...You came. I said it was stupid. I said it twice." }
      ] },
      { n: "A night in August, and the heat hadn't gone down with the sun. It lay on the mall like a wet towel. The line ran past the fountain tonight, and everybody in it was fanning themselves with whatever they had, flyers, tickets, a paper menu from the ramen place, and the purple light from the doorway came out over all of them and made their skin look like something seen through water." },
      { n: "The doorman with the tiny ponytail looked at Solar, and then at Chaewon, and then reached into the pocket of his black jacket without a word and took out the second counter and held it out, the way you'd hand a kid a flashlight on a camping trip, already resigned to the batteries." },
      { s: 'chaewon', f: 'serious', t: "Okay. Rules. You click on the sill, not on the step. The step's a lie. People stop on the step and go back for their friend. The sill is when they're in." },
      { s: 'chaewon', f: 'neutral', t: "Groups, you click as they go, not after. Don't try and count a group from behind. You'll get the tall one twice. Couples who hold hands are two. Obviously. People always want to count them as one. They're two." },
      { choose: [
        { t: "(Click on the sill. Exactly on the sill.)", notes: 3, then: [
          { n: "She clicked on the sill. A boy in a soaked T-shirt, then his friend, then a girl with a paper fan. *Click. Click. Click.* The metal was warm from the doorman's pocket and the little wheel turned over under her thumb with a feeling like a lock giving. Chaewon watched her do three and then stopped watching, which Solar understood, after a second, was the highest thing she had to give." }
        ] },
        { t: "Couples who hold hands are two. Got it.", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "Say it like you mean it. Everybody says *got it*. Then a couple comes and they count it as one because it's cute." },
          { n: "A couple came. They were holding hands. They were, honestly, very cute. Solar clicked twice, carefully, and Chaewon nodded once without looking round, like a coach on a sideline." }
        ] },
        { t: "Who taught you all this?", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "Nobody. I made it up. Three times. And they all came out the same." }
        ] }
      ] },
      { n: "They counted the whole line in. It took until half past eleven. Two hundred and six by Solar's counter. Two hundred and six by Chaewon's. Chaewon held hers up next to Solar's in the purple light so the little windows were side by side, the same number in both, and let out a breath that seemed to come up from her shoes, and wrote it in the notebook in the round careful hand, *206*, and boxed it." },
      { s: 'chaewon', f: 'happy', t: "Same number. You see? You see what that's like? Two people. Same number. I've never had that." },
      { n: "Then she looked at her watch, and the brightness went out of her the way a tide goes out, not all at once, but so you notice it's already gone." },
      { s: 'chaewon', f: 'neutral', t: "...Okay. It's twenty to. Come inside. I'm going to show you the part I didn't tell you." },

      { place: 'Paulownia Mall · Club Escapade', time: 'The Red Hour', bg: 'eqx-club-red', music: 'eerie' },
      // BG: clubescapade-red — the inside of a small nightclub frozen in the Dark Hour, the dance floor full of upright black coffins all turned the same way, a DJ booth above it, every light dead and the room lit only by a deep red glow through the high windows.
      { n: "The DJ booth was up a short iron ladder at the back, a box of black-painted plywood with stickers all over the front of it and a little window onto the floor. The DJ had gone for a cigarette and left a long track playing. Chaewon climbed up like she owned it and sat on an upturned crate in the corner with her knees up and her notebook on them, and Solar climbed up after her and sat on the floor, and below them two hundred and six people danced in a fog of dry ice and sweat to a song with no words in it, and the bass came up through the plywood into the bones of Solar's legs." },
      { s: 'chaewon', f: 'neutral', t: "I do this every night. I come up here at quarter to. He lets me. He thinks I'm checking the fire exits." },
      { n: "At twelve the music stopped." },
      { dark: true },
      { n: "Not faded. Stopped. In the middle of a bar, with the bass halfway down, and the lights went at the same time, every one, the strobes and the purple and the little green exit signs over the doors, and for one second there was nothing at all, no sound, no light, only the heat and the smell of two hundred people; and then the red came up through the high windows along the back wall like something filling a glass." },
      { n: "On the dance floor there were no people." },
      { n: "There were coffins. Tall and black and close-packed, standing on their ends where the dancers had stood, two hundred of them and more, packed shoulder to shoulder the way the bodies had been, filling the floor from the bar to the stage. Not one of them moved. And every one of them, Solar saw, after a second, with the hair lifting on her arms, was turned the same way. Not toward the stage. Not toward the doors. Toward the back wall of the club, a few degrees off true, the way a crowd turns toward a sound none of the rest of the room has heard yet. Downstream." },
      { s: 'chaewon', f: 'neutral', t: "Don't talk yet. I lose my place." },
      { n: "She was counting. Her lips moving, her pencil moving, little gates of five going down the page, her eyes going row by row across the red floor, steady, unhurried, the way you'd count sheep in a field if the sheep had been made out of the dark. Solar counted too. She didn't decide to. Her eyes just went where Chaewon's went, and the number came up in her, row by row, one, two, three, the way her body had known Yunjin's bridge part." },
      { n: "It took a long time. It took so long the red seemed to get thicker. When Chaewon finally put the pencil down, the page was full." },
      { s: 'chaewon', f: 'neutral', t: "...Two hundred and five." },
      { s: 'solar', f: 'neutral', t: "Two hundred and five." },
      { n: "Two hundred and six had gone in. Two hundred and five were standing on the floor, in their coffins, facing the wall. Solar looked at the counter in her own hand, dead now, its little window black in the red. She didn't need it. She knew what it said." },
      // CG: eqx-coffin-count — two girls in a cramped sticker-covered DJ booth looking down through its small window at a nightclub floor packed with upright black coffins all turned the same way, a notebook full of tally marks on one girl's knees, the whole room lit deep red.
      { cg: 'eqx-coffin-count' },
      { s: 'chaewon', f: 'neutral', t: "Every night. One less in the red than went in. And then at two, when they all go out, one less than that. Always the same one missing. I think it's the same one. I don't know how I'd know." },
      { s: 'chaewon', f: 'serious', t: "Somebody goes in, and doesn't turn into one of those, and doesn't come out." },
      { cg: null },
      { choose: [
        { t: "People like us don't turn into those.", notes: 3, then: [
          { n: "Chaewon looked at her. She'd thought of it, Solar could see; she'd thought of it a long time ago, in the first week, and put it away somewhere and not taken it out again, the way you don't take out a letter you already know says the wrong thing." },
          { s: 'chaewon', f: 'sad', t: "...I know. I looked. Every night. I look at the floor in the red for somebody standing up. Somebody like us. There's nobody standing up." },
          { s: 'chaewon', f: 'neutral', t: "Just them. Facing that way." }
        ] },
        { t: "Maybe someone leaves by the back before twelve.", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "The back's chained. Fire code says it shouldn't be. It is. He's got the key on his belt and he never opens it. I asked." },
          { s: 'chaewon', f: 'neutral', t: "I asked a lot of things. I'm very annoying. You can tell everybody." }
        ] },
        { t: "(Put your hand on hers, on the notebook.)", notes: 3, then: [
          { n: "Solar put her hand on top of Chaewon's, on the page, over the full columns. Chaewon's hand was ice cold. In the heat. In August. She didn't move it, and she didn't turn it over, but she stopped counting under her breath, which Solar hadn't realised she was still doing until it stopped." },
          { s: 'chaewon', f: 'sad', t: "...You're warm. Okay. One warm thing. Count that." }
        ] }
      ] },
      { n: "They sat in the red for more than an hour. Neither of them looked at the floor more than they had to. Chaewon told her about the studio in Songdo instead, quietly, in a voice for a library, the radiator that knocked, the sticker over the pipe that said DO NOT TOUCH in three languages and had been touched by everyone, Yunjin lying on her back in the middle of the floor after class with her arms out saying *I'm dead, leave me here, tell my mother*. She talked like somebody keeping a fire going with whatever was to hand." },
      { n: "A few minutes past one, the red went." },
      { dark: false },
      { n: "It went the way it came, all at once, and the music came back in the exact middle of the bar it had stopped in, the bass finishing its fall, the lights slamming on, and two hundred and five people went on dancing as if nothing had happened, because for them nothing had, and the DJ came back up the ladder with his cigarette behind his ear and looked at the two girls on his floor and decided, visibly, not to ask." },

      { place: 'Paulownia Mall · Club Escapade', time: 'Late Night', bg: 'clubescapade-outside', music: 'tension', soft: true },
      { n: "At two the lights came up, ugly and white, and the floor was suddenly a floor, sticky and scattered with cups, and the crowd went out past the rope blinking like people coming up out of a cinema in the afternoon." },
      { n: "They counted them out. Backward. Chaewon on one side of the door, Solar on the other, two counters going down together, *click*, *click*, the numbers falling in the little windows in step, a hundred, fifty, twenty, the last stragglers, a girl carrying her shoes, a man looking for his phone, the bartender with a bin bag, ten, three, the DJ, the cloakroom girl. One." },
      { n: "Both windows said one." },
      { n: "The doorman, coming up behind them with the shutter key, leaned over Chaewon's shoulder and looked at her counter, and then at Solar's, and then made a small noise through his nose that wasn't quite a laugh." },
      { s: 'chaewon', f: 'neutral', t: "He says we're both wrong the same way. He says it's very impressive." },
      { n: "Solar looked through the door into the bright empty club. The tables. The stage. The ladder up to the DJ booth. The little office with its door half open and its light on. Nothing moved anywhere. It was a room. It was just a room with the lights on." },
      { ifFlag: 'eqx-chaewon-count', then: [
        { s: 'chaewon', f: 'serious', t: "...Both of us. Both one. You said. If we both get one, then we—" },
        { s: 'solar', f: 'neutral', t: "We leave. Fast. Together." }
      ], else: [
        { s: 'chaewon', f: 'serious', t: "...It's not me. It's not me. You got one too." },
        { s: 'solar', f: 'neutral', t: "Then we leave. Now. Together." }
      ] },
      { n: "They didn't go back in. That was the thing Chaewon would say later, more than once, as if it were the surprising part: that for the first time since she'd come, she didn't go back in. She gave the doorman his counter, and Solar gave him hers, and the shutter came down with a long iron rattle between them and the empty room, and the doorman turned the key, and Chaewon took Solar's wrist and walked, fast, the way you walk in a dream when you're not allowed to run, all the way down the mall and out of the doors and into the hot night, and only at the bottom of the steps did she stop, and breathe, and let go." },

      { place: 'Port Island Station · Konbini', time: 'Late Night', bg: 'port-island-konbini-night', music: 'tender' },
      { n: "There were no trains until five, so they bought two cartons of strawberry milk and a bag of rice crackers from the all-night konbini by the station and sat on the step outside under the buzzing white sign, with the moths going round it and the moon low and yellow over the bay." },
      { n: "Chaewon drank her milk in one go, like medicine, and crushed the carton flat and set it on the step beside her very neatly." },
      { s: 'chaewon', f: 'neutral', t: "Can I tell you the reason? For all of it? I never told anyone the reason. In any of them." },
      { s: 'chaewon', f: 'neutral', t: "When I was nine, there was a school trip. A bus. We stopped at a rest stop on the motorway so everybody could pee. I went to the toilet and there was a queue and I was the last one, and when I came out, the bus was going. Pulling out. I saw the back of it. I saw my friend's head in the back window." },
      { s: 'chaewon', f: 'neutral', t: "The teacher counted. She stood at the front and counted us. She got the right number. She'd counted the driver. Or a bag. Or she counted somebody twice. She got the right number, and I wasn't on the bus." },
      { s: 'chaewon', f: 'sad', t: "I waited two hours. On a bench outside a rest stop, by the vending machines. Nobody noticed I was gone until they counted again at the hotel. Two hours. I didn't cry. I sat very straight so I'd look like somebody who was meant to be there." },
      { n: "She turned the crushed carton round on the step with one finger, a quarter turn, another quarter." },
      { s: 'chaewon', f: 'neutral', t: "And here's the thing. Here's the thing that made me sit down on the floor in the atrium, in June, the night we came." },
      { s: 'chaewon', f: 'serious', t: "It happened in all three. Everything else is different. Different schools, different cities, different mothers, practically. But that day is the same in all three of me. The same rest stop. The same bench. The same can of grape soda I bought with the coins in my pocket and didn't drink. It's the one day I've got three of, and they're exactly the same." },
      { s: 'chaewon', f: 'neutral', t: "...Isn't that a weird day to get to keep. Out of all of them." },
      { choose: [
        { t: "Somebody should have counted again.", notes: 3, then: [
          { s: 'chaewon', f: 'neutral', t: "Yeah." },
          { n: "She said it very simply. Then she put her face down on her knees, just for a second, not crying, just resting it there, the way you'd lean your head against a cool window." },
          { s: 'chaewon', f: 'neutral', t: "...Somebody should've. So now I do. For everybody. Forever. That's fair, right? That's a fair trade." }
        ] },
        { t: "You sat very straight. You still do.", notes: 3, then: [
          { n: "Chaewon looked down at herself, sitting on a konbini step at three in the morning with her back as straight as a ruler, her knees together, her hands folded on them. She laughed, startled, and didn't uncurl." },
          { s: 'chaewon', f: 'flustered', t: "...Oh my God. I do. I'm doing it now. I've done it my whole life. Nobody ever said." }
        ] },
        { t: "(Don't say anything. Open the rice crackers and give her the first one.)", notes: 2, then: [
          { n: "Solar tore the bag open and held it out. Chaewon took one, and ate it, and took another, and they sat crunching in the buzzing light for a long time, which seemed to be what she'd wanted, someone who heard it and didn't make it into anything." }
        ] }
      ] },
      { n: "After a while she took the notebook out of her back pocket and turned it over, to the back page, to the heading in the small hard hand. RULES. There were a lot of them now. Solar could read some, upside down. *Don't open for voices.* *Twos.* *Light on.* *Count the stairs going down as well as up.* *If Kazu's saucer is upside down don't touch it, let her.*" },
      { s: 'chaewon', f: 'neutral', t: "You write one. You've been here longer than us. You know things. Write one rule." },
      { choose: [
        { t: "(Write: *If somebody's missing, wait for them. However long.*)", notes: 3, flag: 'eqx-chaewon-rule-wait', then: [
          { n: "Solar wrote it, in a hand that came out leaning forward in a hurry, looping its *g*, and gave the pencil back. Chaewon read it, and read it again, and didn't say anything for so long that Solar thought she'd got it wrong." },
          { s: 'chaewon', f: 'sad', t: "...However long. Okay. Okay. That's the one I needed at the rest stop." },
          { n: "She drew a box round it. Then a second box round the first." }
        ] },
        { t: "(Write: *Never count alone.*)", notes: 3, flag: 'eqx-chaewon-rule-twos', then: [
          { n: "Solar wrote it, and underlined *alone*, and gave the pencil back. Chaewon looked at it and nodded, the way you nod at a doctor's instructions you know you'll follow." },
          { s: 'chaewon', f: 'neutral', t: "Never count alone. Okay. Then you'll have to come back. That's how rules work. You wrote it. You're in it now." }
        ] },
        { t: "(Write: *Somebody counts Chaewon.* Then underneath, small, your initial.)", notes: 3, flag: 'eqx-chaewon-rule-counted', then: [
          { n: "Chaewon read it upside down while Solar was still writing it, which was cheating, and by the time Solar got to the *S* her hand had come up over her own mouth." },
          { s: 'chaewon', f: 'flustered', t: "That's not— that's not a rule. That's a— you can't— that's not how the rules page works." },
          { n: "She didn't cross it out. She tucked the notebook back in her pocket very quickly and sat on it, and looked at the moon, and her ears were red all the way to the top." }
        ] }
      ] },

      { place: 'Iwatodai · River Street', time: 'Early Morning', bg: 'eqx-oka-gate', music: 'mystery' },
      { n: "They took the first train over the bridge at five, the only two people in the carriage, the bay going from black to gray to a long flat silver under the window, and walked the river street in the first light with the cicadas already starting in the trees, one, then a dozen, then all of them, the whole street suddenly screaming as if somebody had flipped a switch." },
      { n: "Mrs. Oka was at the gate." },
      { n: "Of course she was. In her gray summer kimono with the sleeves tied back and her white cotton gloves already on, at five in the morning, with the gate standing open behind her and the smell of rice and miso coming out of the house past her like a held door." },
      { s: 'mrsoka', f: 'happy', t: "There she is. There's my girl. Out all night, and with a friend, too. I knew you'd be back about now. I had a feeling. Come in, come in, both of you, I'll do you eggs." },
      { n: "Chaewon stopped on the step. Not the sill. The step, the one that was a lie. Solar watched her look at the open gate, at the landlady in it, at the lit kitchen window behind, and her lips moved, very slightly, and Solar knew she was counting the house. The upstairs windows. The doors. The one woman in the gate, in her gloves, smiling." },
      { s: 'chaewon', f: 'neutral', t: "...She doesn't sleep, I think. I've never once come in and found her asleep. I count her too. Every time. She's always one." },
      { s: 'chaewon', f: 'neutral', t: "Go home in the light, Solar. It's light now. That's the rule." },
      { n: "She stepped over the sill. Into the garden, past Mrs. Oka, who touched her hair as she went by with one gloved hand, lightly, the way you'd straighten a picture; and Chaewon, on the path, without turning round, held up one finger over her shoulder at Solar in the gate, the way the doorman had lifted his rice ball. One in." },
      { n: "Mrs. Oka smiled at Solar across the threshold. She didn't ask her in again. She only stood there with the open gate beside her and the steam coming out past her, warm and kind and patient, as if she had all the mornings in the world to wait, and after a moment she knocked, lightly, twice, on the gatepost, the way you'd tell a child supper was on the table." }
    ] },
    { after: '10/1', title: '3: zero', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'tender', scene: [
      { bg: 'clubescapade' },
      { n: "At six o'clock, before it opened, Club Escapade was the saddest room on Port Island, and Chaewon loved it." },
      { n: "The doorman let her in at a quarter to with the shutter halfway up, so you had to duck under it, and then pulled it down again behind you, and inside there was only the work light, one bare bulb in a cage hanging over the bar, and everything else was gray: the floor mopped and drying in long swirls, the chairs upside down on the tables with their legs in the air like dead beetles, the stage with nothing on it but a coil of cable and a broom. It smelled of bleach and old beer and the cold breath of the air conditioning, which they ran for an hour before the doors to get the room down from the heat of the day. October had turned, but the afternoons hadn't heard." },
      { n: "Chaewon stood in the middle of the empty floor with the counter in her hand and pressed the little reset button on its side with her thumb, and the numbers in the window rolled back, *click-click-click-click*, all the way down." },
      { s: 'chaewon', f: 'neutral', t: "Zero." },
      { n: "She held it up so Solar could see it in the work light. Four zeros in a row, white on black." },
      { s: 'chaewon', f: 'neutral', t: "I've started coming at six. He thinks I'm keen. It's the only time it's right. Before anyone comes in, it's zero, and it's zero, and I look round and there's nobody, and it's true. It's the only number I get every day that I know is true." },
      { s: 'chaewon', f: 'sad', t: "...After that it's never true again till tomorrow." },
      { n: "She looked different. Solar had seen her at the culture-festival rehearsals, at the boarding house gate, across the dorm lounge on the nights the girls came up to eat, and hadn't seen it until now, in the gray light with nobody else in the room: the way her shoulders sat a little higher than they had in August, as if the straight back she'd learned on a bench at nine years old had started taking more work. There were two lines in the corners of her mouth that hadn't been there. She'd cut her nails very short." },
      { choose: [
        { t: "Show me how you count an empty room.", notes: 3, then: [
          { n: "Chaewon looked at her as if nobody had ever asked her a better question. Then she turned slowly on the spot in the middle of the floor, the counter held out in front of her, her eyes going to every corner, the bar, the stage, the ladder, the office, the black mouth of the cloakroom, and her thumb didn't move once." },
          { s: 'chaewon', f: 'neutral', t: "Like that. You look everywhere and you don't press it. It's harder than it sounds. Your thumb wants to." }
        ] },
        { t: "You look tired, Chaewon.", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "I'm fine. I'm a hundred percent. I'm— okay. I'm ninety. I'm sixty-ish." },
          { s: 'chaewon', f: 'neutral', t: "Don't tell the others. They'll make me tea. Kazu makes tea like it's an apology." }
        ] },
        { t: "(Take the second counter off the bar and reset it too.)", notes: 3, then: [
          { n: "The second counter was on the bar where the doorman had left it. Solar picked it up and pressed the button on its side and watched its numbers roll down to nothing too, and held it up beside Chaewon's in the work light. Two zeros. Chaewon made a sound that was nearly a laugh and didn't quite get there." },
          { s: 'chaewon', f: 'happy', t: "...Same number. Look at that. Two people, same number." }
        ] }
      ] },
      { n: "They set the chairs down together, because there was nothing else to do until eight and because Chaewon couldn't stand still in a room for long anymore. Every chair came down off a table with a little wooden knock, and she counted them under her breath as they landed, and Solar let her." },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'chaewon', f: 'sad', t: "At the funeral I counted. I didn't want to. I stood at the back with the girls and I counted everyone in the hall, and then I counted again, and I kept getting one less than the chairs." },
        { s: 'chaewon', f: 'sad', t: "...That one was right, though. That's the worst one I ever got right." }
      ] },
      { s: 'chaewon', f: 'neutral', t: "I counted the shoes. On the bridge. In the morning. Did you know that? I didn't mean to. I just did. Three pairs. And then I counted the men, the night before, the men who— I counted three. And then on the way home I counted the mothers who weren't walking with us, and it was three." },
      { s: 'chaewon', f: 'serious', t: "I keep getting three. Ever since. I count the stairs at the house and there's a three in it that wasn't there. That's not a thing. I know that's not a thing. I know." },
      { ifEvent: 'eqx-persimmon', then: [
        { s: 'chaewon', f: 'neutral', t: "And the kitchen. At the house. Before we left it. I never told anyone, not even the girls." },
        { s: 'chaewon', f: 'neutral', t: "We slept upstairs, right over it. All of September, all of October. And at night, after the red, you could hear her down there. Walking. Back and forth, back and forth, the way she does, the counter to the sink. And I lay on the futon and counted the steps. You can count steps through a floor. You can tell how many people." },
        { s: 'chaewon', f: 'serious', t: "Some nights there were four. Four people walking in that kitchen. Four of them, going back and forth. And in the morning I'd go down and there'd only ever be her." }
      ], else: [
        { s: 'chaewon', f: 'neutral', t: "And the kitchen. At the house. I haven't told anyone, not even the girls." },
        { s: 'chaewon', f: 'neutral', t: "We sleep upstairs, right over it. And at night, after the red, you can hear her down there. Walking. Back and forth, back and forth, the way she does, the counter to the sink. And I lie on the futon and count the steps. You can count steps through a floor. You can tell how many people." },
        { s: 'chaewon', f: 'serious', t: "Some nights there are four. Four people walking in that kitchen. Four of them, going back and forth. And in the morning I go down and there's only ever her." },
        { ifEvent: 'eqx-fathers-moved', then: [
          { s: 'chaewon', f: 'neutral', t: "It's just us and her now, since the fathers went. The house is so quiet you can hear the persimmons fall. You can hear everything." }
        ], else: [
          { s: 'chaewon', f: 'neutral', t: "The fathers sleep through it. Their rooms are at the front. Mr. Kim snores. I count his snores too, sometimes, just to have a number that's only one man." }
        ] }
      ] },
      { n: "She'd set down the last chair. She stood with both hands on its back, looking at the empty floor, at the gray swirls of the mop drying on it, and Solar watched her hold the thought and not let it go anywhere, the way you hold a glass of something too hot to put down and too hot to drink." },
      { choose: [
        { t: "Chaewon. Why are you still in that house?", notes: 3, then: [
          { s: 'chaewon', f: 'neutral', t: "I don't know." },
          { s: 'chaewon', f: 'sad', t: "That's the truth. I don't know. I packed a bag. Twice. Kazu's things and mine, in the big one. And both times I sat on the futon with it zipped up and then I unpacked it again and put everything back in the drawers. Folded. Very neatly. I don't know why." },
          { s: 'chaewon', f: 'neutral', t: "She asked us to stay together. In July. And we said we will. And I think every time I zip the bag, I hear us saying it." }
        ] },
        { t: "Four people. You're sure?", notes: 2, then: [
          { s: 'chaewon', f: 'serious', t: "I've never miscounted in my life. In any of them. You know that. You wrote it in my rules." },
          { s: 'chaewon', f: 'neutral', t: "...I'm sure. I'm so sure I wish I wasn't. That's how sure." }
        ] },
        { t: "(Stand beside her. Count the empty floor with her, out loud.)", notes: 3, then: [
          { n: "Solar came and stood at the next chair and put her hands on its back too, and looked out at the empty floor, and said it out loud, the way you'd say it for a child afraid of the dark. *Nobody. Nobody. Nobody.* Bar, stage, office. Chaewon said it with her on the third. Then on the fourth. Then the room was counted, and it was zero, and it was true, and Chaewon let go of the chair." }
        ] }
      ] },
      { n: "She took a roll of white tape out of the pocket of her jacket. Stage tape, the kind they used on the gym floor for marks. She turned it over in her hands." },
      { ifEvent: 'eqx-culture-stage', then: [
        { s: 'chaewon', f: 'flustered', t: "You saw it. At the festival. The tape. On the stage, at the end of the line. I know you saw it. You looked at it on the way out. I counted you looking." },
        { s: 'chaewon', f: 'neutral', t: "It's for a sixth place. I don't know whose. Yunjin's left, or you, or— I don't know. I just needed it to be there. I needed there to be a place for one more, in case." }
      ], else: [
        { s: 'chaewon', f: 'neutral', t: "For the festival. Jungwon-ssi got us the gym. I'm going to put a mark on the stage, at the end of the line, past Yunjin. A sixth place." },
        { s: 'chaewon', f: 'flustered', t: "I don't know whose. Yunjin's left, or you, or— I don't know. Don't ask. I just need it to be there. I need there to be a place for one more, in case." }
      ] },

      { place: 'Paulownia Mall · Club Escapade', time: 'Evening', bg: 'clubescapade', music: 'eerie', soft: true },
      { n: "They sat on the edge of the stage with their legs hanging over, in the cold air, in the one light. Seven o'clock. Out beyond the shutter the mall was filling up for the evening; you could hear it faintly, a muffled sea of voices and the music from the shoe shop, as if the whole world were happening in another room." },
      { n: "Chaewon had the notebook open on her knees to the back page. RULES. It had gone onto a second page. Solar could see her own handwriting near the top of the first one, in among all of Chaewon's, leaning forward, looping." },
      { s: 'chaewon', f: 'neutral', t: "In two of them I go home and walk past Sakura in the street and don't know her. I've seen it. I remember it. I remember not saying hello. In one I've never once seen Kazuha's face. It's only in Songdo we're all in a room, and Songdo's... Songdo's one out of three. That's not good odds. I know odds." },
      { s: 'chaewon', f: 'sad', t: "Here's the only place I can count to five. I said that to you. In June. On the fountain. I said it like it was a joke." },
      { s: 'chaewon', f: 'neutral', t: "It's not a joke. It's the only thing I've got that's true every morning. Five at the end of the table. Five of us at breakfast, and I count it, and it's five." },
      { n: "She turned to look at Solar. Her face in the work light was very young and very tired and set, the face of a girl on a bench at a rest stop with her back straight and her hands folded, waiting to look like someone who was meant to be there." },
      { s: 'chaewon', f: 'serious', t: "So say it. Please. Tell me we stay together. The five of us. Here, where I can count us. You're the one who knows how this place works. If you say it, I'll write it at the top. Above everything. Rule one. And I'll stop unpacking the bag and I'll stop lying awake. I'll just. Stop counting. For once." },
      { choose: [
        { t: "You stay together. Here. All five of you. Write it at the top.", notes: 3, tally: { cakes: 1, 'asks.chaewon': 'yes' }, then: [
          { n: "She said it. It was easy. It was what Chaewon had asked for, word for word, and she watched it go in: Chaewon's shoulders came down, both of them, all the way, for the first time all evening, and she bent over the notebook and wrote it at the top of the first page, above everything, in the round careful hand, and boxed it, twice." },
          { s: 'chaewon', f: 'happy', t: "...Rule one. Okay. Okay. Five. We stay." },
          { n: "She shut the notebook. She put the counter down on the stage beside her, and took her thumb off it, and left it there, and leaned back on her hands and looked up at the dark ceiling like somebody lying on a beach. And Solar, beside her, felt something settle in her own chest, warm and heavy and sweet, like the last bite of something you hadn't been hungry for, and didn't know what it was, and didn't like how much she liked it." }
        ] },
        { t: "Stay. Please. All of you. I need to know where you are.", notes: 3, tally: { asked: 1, cakes: 1, 'asks.chaewon': 'yes' }, flag: 'eqx-asked-chaewon', then: [
          { n: "It came out of her before she'd decided anything. It wasn't what Chaewon had asked for. It was bigger than that. It was Solar's own, and Chaewon heard that it was, and stared at her." },
          { s: 'chaewon', f: 'surprised', t: "...You need to know? You?" },
          { s: 'chaewon', f: 'happy', t: "Okay. Then that's— okay. Then we're staying because you need it. That's a better rule than mine. That's rule one." },
          { n: "She wrote it at the top and boxed it twice and laughed while she did it, a little wet, and then took Solar's hand without looking and held it on the stage between them, hard, the way you'd hold the rail on a bus; and Solar felt the grip close, and something small and warm go out of her into it, out of her chest and down her arm and into Chaewon's cold fingers, and not come back." }
        ] },
        { t: "We all go home, Chaewon. That's the only way anyone's ever counted right.", notes: 2, tally: { 'asks.chaewon': 'no' }, then: [
          { n: "Chaewon looked at her for a long moment. Then she nodded, once, the way she'd nodded at the procedure for a fire." },
          { s: 'chaewon', f: 'sad', t: "...Home. Two out of three where I don't know anyone. Okay. I know. I know that's the answer. I knew it before I asked." },
          { s: 'chaewon', f: 'neutral', t: "I just wanted to hear what it sounded like if somebody said the other one." },
          { n: "She didn't write anything. She closed the notebook and put her thumb back on the counter and kept it there, and didn't take it off again all night." }
        ] },
        { t: "That rule's yours to write. Not mine. You get to say where you stay.", notes: 2, tally: { choose: 1, 'asks.chaewon': 'choose' }, then: [
          { n: "Chaewon didn't say anything. She looked at the notebook, at the empty space at the top of the page above all the other rules, and held the pencil over it, and Solar watched her not write in it, the way you watch someone not step off a ledge." },
          { s: 'chaewon', f: 'neutral', t: "...That's so much worse. You know that? That's so much harder than if you'd just told me." },
          { s: 'chaewon', f: 'sad', t: "I've never written one of those. Where I stay. I write what everybody else does. Who's in, who's out. I've never once written down where I go." },
          { s: 'solar', f: 'neutral', t: "I know." },
          { n: "She left the top of the page empty. But she didn't put the pencil away either. She put it behind her ear, the way you'd keep a thing for later, and sat with it there, and once, near eight, Solar saw her reach up and touch it, the way you'd touch a key in your pocket to check it's still there." }
        ] }
      ] },

      { place: 'Paulownia Mall · Club Escapade', time: 'Evening', bg: 'clubescapade-outside', music: 'city', soft: true },
      { n: "At eight the shutter went up and the purple came on and the bass came up through the floor, and the doorman took his place on his stool with his rice ball, and the line was already there, out past the shuttered flower shop, fanning itself with flyers in the last of the warm weather." },
      { n: "Solar counted the first ten in with her. *Click.* On the sill, not the step. Couples were two. Chaewon didn't watch her doing it this time, only stood beside her with her own counter going, and once, between people, without looking round, leaned over very slightly so their shoulders touched, and leaned back." },
      { s: 'chaewon', f: 'neutral', t: "You're one I always get right. Did you know that? Every time you come, I count you in and I count you out and it's right. Every single time." },
      { s: 'chaewon', f: 'neutral', t: "So come. That's all. Just come. I like having one I get right." },
      { n: "Hanni was at the bottom of the escalator at nine, as the rota said, with her arms folded and a cardigan over them, waving from the shoulder. Solar went down to her. Halfway down, on the moving steps, she looked back." },
      { n: "Chaewon was at the rope, small under the purple light, in her lanyard, between the doorman and the line. She was looking at Solar. She held the counter up where Solar could see it, and pressed it, once, with her thumb, very deliberately, the way you'd sign your name." },
      { n: "One out." },
      { n: "Then she turned back to the door and went on counting people in, and the escalator carried Solar down into the bright crowded mall, and she didn't see her again until the bottom, where she couldn't see her at all." }
    ] },
    { after: '10/22', title: '4: roll call', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
      { bg: 'clubescapade-outside' },
      { n: "The cold came all at once that week, the way it did on the island, no autumn to speak of and then one morning the wind off the bay with an edge on it that found the gap at the back of your collar, and by evening the line outside Club Escapade was a line of people in jackets they'd dug out of closets that morning, still creased from the fold, stamping their feet on the tiles and blowing into their hands and swearing, cheerfully, at the doorman, who sat on his stool in a black parka with his rice ball and didn't care." },
      { n: "Chaewon had a new lanyard. A real one, blue, with a laminated card in a plastic sleeve, and on the card, typed, *KIM C. · DOOR*. The doorman had had it made at the print shop by the station. He'd given it to her on Saturday without saying anything, she told Solar, just held it out on one finger the way he'd held out the second counter in August, and she'd put it on and he'd gone back to his rice ball, and that had been the ceremony." },
      { s: 'chaewon', f: 'happy', t: "Look. It's got my name on it. It's spelled right. Nobody spells it right. He asked me how to spell it, in the summer, and wrote it on his hand, and I thought he'd forgotten." },
      { s: 'chaewon', f: 'neutral', t: "Hi. Hold on. Ninety-four. Hi." },
      { ifEvent: 'eqx-1023', then: [
        { n: "She'd been at the dorm gate at six in the morning on Sunday. Solar had seen her there, coming up the hill from the school with the others in the red-gray dawn: a small straight figure at the gatepost in a borrowed coat with the counter in her fist, who hadn't been told anything and had come anyway, and who had pressed it, once, for every person who came up the road." },
        { ifFlag: 'dead.shinjiro', then: [
          { s: 'chaewon', f: 'sad', t: "I knew before anybody said. On Sunday. I counted you all up the hill and I got one less than I counted down on Saturday night, and I stood there and I counted again, and I counted again, and Ken-kun came past me last with his hand in Koromaru's fur and looked at the counter in my hand and I put it in my pocket." },
          { s: 'chaewon', f: 'sad', t: "...I'm sorry. I'm sorry I counted. Somebody should've been looking at your faces and I was looking at a number." }
        ], else: [
          { s: 'chaewon', f: 'neutral', t: "I counted you up the hill. On Sunday. Everybody I counted down on Saturday came back up. Bandaged. Somebody carrying somebody. But the same number. I stood at the gate and said it out loud to nobody, *same number*, and Mitsuru-ssi heard me and put her hand on my head going past. She didn't say anything. She's never touched me before." }
        ] }
      ] },
      { ifChoice: { 'asks.chaewon': 'yes' }, then: [
        { n: "She looked rested. That was the thing Solar saw first, under the purple light, and the thing she kept looking at. The lines at the corners of her mouth had gone. Her shoulders sat where shoulders went. She was standing at the rope with her weight on one hip, which Solar had never once seen her do, the counter loose in her hand like a set of keys." },
        { ifFlag: 'eqx-asked-chaewon', then: [
          { s: 'chaewon', f: 'happy', t: "Rule one. *Because Solar needs to know where we are.* I read it every night before I go to sleep. Then I just go to sleep. Like a light switch. Kazu says I don't even turn over." }
        ], else: [
          { s: 'chaewon', f: 'happy', t: "Rule one. *We stay together.* I read it every night before I go to sleep, and then I just go to sleep. Like a light switch. Kazu says I don't even turn over." }
        ] },
        { s: 'chaewon', f: 'neutral', t: "...Saturday was funny, though. Funny weird. I stood here all night and let them in and talked to him and talked to the line, and at two I went to count them out, and I looked down at the counter and it said zero." },
        { s: 'chaewon', f: 'neutral', t: "I hadn't pressed it. Not once. All night. Three hundred people and I didn't press it once, and I didn't notice. I didn't *notice*, Solar. I've never not noticed in my whole life." },
        { n: "She laughed, telling it. The light laugh, the easy one, and she shook her head at herself, and the doorman laughed too, round his rice ball, at the idea of her not counting, as if it were a joke about a dog that had stopped barking. Solar laughed because it was expected, and something low in her stomach went very cold and very still, the way your stomach goes when a step you'd counted on isn't there." }
      ], else: [
        { ifChoice: { 'asks.chaewon': 'no' }, then: [
          { n: "She didn't look rested. She looked like somebody who'd been holding something heavy at arm's length for three weeks and couldn't find anywhere to put it down: the straight back straighter, the knuckles of her counting hand white, a little blue under both eyes that the purple light made worse. She was pressing the counter even between people. Solar watched her do it twice, *click*, on nothing, and catch herself, and wind it back with her thumbnail." },
          { s: 'chaewon', f: 'neutral', t: "You said home. In the club. That's the answer. I wrote it down, you know. Not at the top. Further down. *Home is the answer.* I believe it. I do." },
          { s: 'chaewon', f: 'serious', t: "So until home I need to know where everybody is. All the time. Every minute. Because if we're going, we're going all together, on the same day, and nobody gets left on a bench." }
        ], else: [
          { n: "She had the pencil behind her ear. Still. Three weeks on, worn down shorter, the end of it chewed flat, and she kept touching it between people the way she'd touched it on the stage in the work light, as if checking a key." },
          { s: 'chaewon', f: 'neutral', t: "I've tried. Writing it. Where I go. I wrote *here* at the top and rubbed it out. I wrote *home* and rubbed it out. I wrote *with them* and that's not a place, so I rubbed that out too. You can see where. The paper's gone thin. I'm going to go through to rule two." },
          { s: 'chaewon', f: 'flustered', t: "It's so annoying. You're so annoying. I've never been this annoyed at somebody for being right." }
        ] }
      ] },
      { n: "At ten the doorman took the rope and she took Solar by the sleeve, the way she did, without asking, and towed her down the length of the mall to the fountain." },

      { place: 'Paulownia Mall · Fountain', time: 'Night', bg: 'paulownia-mall-night', music: 'tender', soft: true },
      { n: "The fountain had been drained for the winter. The basin was dry, gray, stained in rings where the water had stood all summer, and somebody had swept the coins into a heap at the middle and left them there, a little hill of small change in the lamplight, all those wishes in a pile like leaves. They sat on the rim with their coats pulled round them. Chaewon took out the notebook. Not the back page. A new section, at the front, that hadn't been there in October." },
      { n: "Names. Down the left of every page, in the round careful hand, a column of names, and beside each one a phone number, and beside the number a row of small boxes, one for every night, ruled in pencil with a ruler. The boxes went on across two pages. Most of them had a tick in them." },
      { s: 'chaewon', f: 'neutral', t: "Roll call. Since the equinox. Every night at ten to twelve I text everybody. Everybody in the house, everybody at the dorm, everybody at the guesthouse. Mitsuru-ssi gave me the board. The whiteboard. I copied it." },
      { s: 'chaewon', f: 'neutral', t: "I send one word. *Here?* With a question mark. And they send one back. *Here.* And I tick them. And when they're all ticked, I can go to sleep." },
      { s: 'chaewon', f: 'neutral', t: "Mitsuru-ssi said it was a good system. She said it was better than hers. She said it in a voice like it hurt her to say it." },
      { n: "Solar ran her eye down the column. Akihiko. Mitsuru. Junpei, with a little star beside him that Chaewon said meant *answers in more than one word, count the first one only*. Hanni, Hyein, Yunjin. Haechan. Jungwon. Jihoon, with a note in tiny writing, *late but always*. Cherry. The fathers. Ken, with *goes to bed at ten, answers anyway, tell him off*." },
      { n: "And three names together near the bottom, written larger than the rest, more carefully, as if she'd gone over each letter twice. Solji-ssi. Miseon-ssi. Mrs. Kim. The boxes beside them went back to September, and every one since the twenty-third was empty, and in every empty box, small and neat, she'd drawn a circle." },
      { s: 'chaewon', f: 'neutral', t: "I still send. Every night. To their numbers. Nobody answers. I don't know where the phones are." },
      { s: 'chaewon', f: 'neutral', t: "A cross means gone. A circle means not yet. I only use circles for them. I'm not going to use the other one. I've decided." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "Further up, between Ken and Akihiko, one name with no boxes after the end of October. Nothing in them. Not a cross, not a circle. Just a line ruled under the name, very straight, with the ruler, and the boxes beyond it left white." },
        { s: 'chaewon', f: 'sad', t: "I didn't have a mark for that. I never needed one. I sent to him the first night after, by accident. My thumb did it. And nobody answered, and it was the right number, it was the only number that was right." }
      ] },
      { n: "She turned to the next page and held out the pencil. Solar's own name wasn't anywhere in the column." },
      { s: 'chaewon', f: 'flustered', t: "I didn't put you on. I didn't know if I was allowed. You're the one who goes down there. You've got enough people knowing where you are." },
      { s: 'chaewon', f: 'neutral', t: "...Can I put you on? You don't have to say yes. You can say no. I'll still count you in my head. I'll just be quieter about it." },
      { choose: [
        { t: "Put me on. Near the top.", notes: 3, then: [
          { n: "Chaewon wrote her in. Not near the top. At the top, above Akihiko, above everybody, in the round careful hand, and ruled her row of boxes with the ruler from the back of the notebook, going so slowly and so carefully that the line came out perfect, and then sat back and looked at it the way you look at a picture you've just hung." },
          { s: 'chaewon', f: 'happy', t: "First. You're first now. That means you go first in the morning too. I'm not taking questions." }
        ] },
        { t: "What do I send back?", notes: 2, then: [
          { s: 'chaewon', f: 'serious', t: "*Here.* Lowercase. No full stop. No emoji. Emoji are hard to count. Junpei-ssi sends a little dancing man and I don't know if that's a yes or a cry for help." },
          { s: 'chaewon', f: 'neutral', t: "...And if you can't, if you're down there, then nothing. Nothing is all right. Nothing means *in the well*. I'll draw a W. I made a W for you specially. You're the only W." }
        ] },
        { t: "(Take her phone. Put your number in under S.)", notes: 3, then: [
          { n: "Solar took the phone out of her hand and put the number in herself, under *S*, the way you'd write your name on the cast of somebody's broken arm. Chaewon watched her thumbs. When the phone came back she looked at the contact for a long time, and then she changed the name, with her own thumbs, very quickly, so Solar couldn't see it, and put the phone away." },
          { s: 'chaewon', f: 'flustered', t: "It's not a weird name. It's a normal name. Don't look at me." }
        ] }
      ] },
      { flag: 'eqx-chaewon-roll' },

      { place: 'Paulownia Mall · Fountain', time: 'Night', bg: 'paulownia-mall-night', music: 'mystery', soft: true },
      { n: "At ten to twelve she sent it." },
      { n: "She did it with the notebook open on her knee and the phone in her right hand and her lips moving, the way she did everything, sending each one by hand, name by name, one word each, because a group message, she said, didn't count, you couldn't tell who'd seen it. Solar's own phone buzzed in her pocket halfway down. *here?* She sent back *here*, lowercase, no full stop, with Chaewon right beside her, and watched her put the first tick of the night in the top box of the column in the round careful hand." },
      { n: "Then they came. Back down the island in the cold, one after another, little lights on the screen. Hanni in four seconds, *here*, the way she'd answer a fire alarm. Mitsuru, *Present.*, with a capital and a full stop, every night, Chaewon said, she couldn't help herself. Akihiko, *Here. 11k today*. Junpei and his dancing man. Haechan, *here. go to bed*. Sakura, *present and accounted for, and that's*, and nothing after it, and Chaewon looked at that one a little longer than the rest before she ticked it. Kazuha, the same word in two languages. Eunchae, a photograph of the ceiling of the big room, with the light on." },
      { n: "Chaewon ticked. Her lips moved. The column filled from the top down. The circles at the bottom stayed circles. And at four minutes to, she put the pencil down on the notebook and let out a breath that seemed to come up from her shoes, the way it had in August with two counters side by side in the purple light." },
      { s: 'chaewon', f: 'neutral', t: "All in. All of them. That's every one there is." },
      { n: "At twelve the town went red." },
      { dark: true },
      { n: "It came the way it always came, all at once, the lamps along the mall dying in one breath and the hum of the vending machines stopping dead, and the dry fountain basin filling up with the color like a dish being filled from below; and on the far side of the mall, by the shuttered shoe shop, a coffin stood upright where a night cleaner had been pushing his machine, turned a few degrees off true, toward the water." },
      { n: "Chaewon's phone lit up on the notebook." },
      { n: "It shouldn't have. Nothing lit up in the red; you learned that the first week. The screen came on anyway, the color of the hour, dim and wrong, the way a screen looks from under water. One new message. No name above it. No number. A blank line where the sender should have been, as if whoever it was had come in without being counted at the door." },
      { n: "*here*" },
      { n: "Lowercase. No full stop. The way she'd asked for. And under it, where the time should have been, a date. *6/26*." },
      { n: "Chaewon didn't move. Solar watched her not move, the pencil an inch from the page, her lips not moving now, and knew she was counting the column again, top to bottom, in her head, very fast, the way you'd check your pockets for your keys, and getting the same number, and getting it again." },
      { s: 'chaewon', f: 'serious', t: "...That's one over." },
      { s: 'chaewon', f: 'serious', t: "One under, somebody's missing. I know what to do about one under. You go back in. You look. You wait on the bench." },
      { s: 'chaewon', f: 'sad', t: "One over is somebody here who shouldn't be. I don't have a rule for one over. I never needed one. Nobody ever came in without being counted." },
      { s: 'chaewon', f: 'sad', t: "...The twenty-sixth. That's us. That's the night we came through." },
      // CG: eqx-one-over — two young women on the rim of a drained mall fountain in the red hour, a pile of coins in the dry basin, an open notebook of ruled boxes and ticks on one girl's knee and a phone glowing on it with a single word from no sender, the whole scene in deep red light.
      { choose: [
        { t: "It's not ours. Don't count it.", notes: 3, flag: 'eqx-chaewon-over-not-ours', then: [
          { n: "Chaewon looked at her. Then she turned the notebook over, to the back, to RULES, and wrote it under the last one in the square hard hand, pressing so hard the pencil squeaked: *Over is not ours.*" },
          { s: 'chaewon', f: 'neutral', t: "Okay. Not ours. It doesn't get a box. It doesn't get a tick. It doesn't get a circle." },
          { s: 'chaewon', f: 'neutral', t: "...It doesn't get anything. That's the worst thing I can do to somebody. Leave them off. I know exactly how bad that is." }
        ] },
        { t: "(Turn her phone face down on the stone.)", notes: 3, flag: 'eqx-chaewon-over-down', then: [
          { n: "Solar reached over and turned the phone face down on the fountain's rim, gently, the way you'd turn a photograph to the wall. The red went on glowing round the edges of it for a second on the stone. Then it didn't." },
          { s: 'chaewon', f: 'neutral', t: "...It's still there. It's still there under it." },
          { s: 'solar', f: 'neutral', t: "It doesn't have to be looked at." },
          { n: "Chaewon put her hand flat on top of the phone, as if it might get up, and kept it there, and didn't take it off for the rest of the hour." }
        ] },
        { t: "(Write it down. One box, at the very bottom. Put nothing in it.)", notes: 2, flag: 'eqx-chaewon-over-noted', then: [
          { n: "Solar took the pencil and ruled one more row at the very bottom of the page, under the circles, and left the name blank, and drew one box, and put nothing in it. Not a tick. Not a circle. An empty square on the page, so the count would know where it was." },
          { s: 'chaewon', f: 'neutral', t: "...So it's written. So it can't hide in the number." },
          { s: 'chaewon', f: 'serious', t: "Okay. Okay. I'll watch the box. If anything ever goes in the box, I'll tell you first." }
        ] }
      ] },
      { n: "They sat out the hour. Neither of them went near the coffin by the shoe shop, and neither of them looked at it more than they had to. Chaewon talked about the studio again, the way she had in the DJ booth, low, keeping a fire going: the radiator, the sticker, the corner by the mirror where the floor dipped and you learned to turn early or fall. Solar listened and watched the dry basin and the small red hill of coins at the middle of it." },
      { dark: false },
      { n: "At one the lamps came back along the mall, yellow and ordinary, and the cleaner was a cleaner, pushing his machine, humming. Chaewon turned her phone over. The message was gone. The thread went *here?* and *here* and *here*, forty-odd times, and stopped at the last true one, and that was all." },
      { n: "The notebook hadn't lost anything. Whatever was written in it was still written." },
      { s: 'chaewon', f: 'neutral', t: "The book doesn't lose things. That's why it's a book." },

      { ifFlag: 'eqx-girls-left', then: [
        { place: 'Kirijo Guesthouse', time: 'Late Night', bg: 'kirijo-guesthouse-night', music: 'tender' },
        { n: "She walked Chaewon back to the guesthouse, because it was twos after dark, and because the guesthouse was on the way to nowhere and Solar didn't care. Up the station road with the wind in their faces, the two of them in step, past the shuttered bakery and the bins, to the glass doors and the night manager's empty desk and the stairs." },
        { n: "Chaewon stopped on the second step and counted the windows of the second floor from the inside, with her eyes on the ceiling, the way you'd count rooms you knew by heart." },
        { s: 'chaewon', f: 'neutral', t: "Three in. Plus me. Four. Nobody in the kitchen downstairs. I listen. Every night. Nobody. You've no idea how good a nobody sounds." }
      ], else: [
        { place: 'Iwatodai · River Street', time: 'Late Night', bg: 'eqx-oka-gate', music: 'eerie' },
        { n: "She walked Chaewon home, because it was twos after dark, down off the island and over the bridge with every lamp lit and the wind coming up the river hard enough to make their eyes run, down the river street to the boarding house gate." },
        { n: "The persimmon tree hung over the wall with its fruit gone orange and soft. The lamp in the hall was lit. It was always lit. In the kitchen window the shape of the landlady moved behind the glass, back and forth, back and forth, at one in the morning, in no hurry at all." },
        { ifFlag: 'eqx-fathers-moved', then: [
          { s: 'chaewon', f: 'neutral', t: "Four of us, and her. Since the fathers went. It's a big house for five. You hear everything. You hear the tap drip. You hear her stop at the bottom of the stairs, sometimes, and stand there." }
        ], else: [
          { s: 'chaewon', f: 'neutral', t: "Four of us, three fathers, and her. Eight. I count eight every night. I count it twice. Mr. Kim snores. That one's easy." }
        ] },
        { n: "She went in. She shut the gate behind her and dropped the latch, which Mrs. Oka never did, and stood with her hand flat on the wood." }
      ] },
      { n: "Solar was halfway up the hill to the dorm, in the dark, with her hands in her pockets and the wind at her back, when her phone buzzed." },
      { phone: [
        { from: 'chaewon', t: "here?" }
      ], contact: 'chaewon' },
      { n: "She stopped under a streetlamp and sent it back. *here*. Lowercase. No full stop." },
      { phone: [
        { from: 'chaewon', t: "just you. checking" },
        { from: 'chaewon', t: "1" }
      ], contact: 'chaewon' },
      { n: "She stood under the lamp and looked at the number for a while. Then she put the phone away and went on up the hill, and the whole way up she could feel it in her pocket, warm against her hip through the cloth, the way you can feel somebody's hand after they've let go of it." }
    ] },
    { after: '11/12', title: '5: ticket one', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
      { bg: 'clubescapade' },
      // BG: clubescapade-cloakroom — the cloakroom of a small nightclub, a half-door counter with a bell and a roll of numbered paper tickets, rows of winter coats on hangers on a long rail behind it, a single caged bulb, purple light leaking in from the dance floor beyond.
      { n: "In November it rained. Not the summer rain that came down hot and was gone in an hour, but a gray cold drizzle that set in on the Monday and didn't lift, that got into the mall through the automatic doors every time they opened and lay on the tiles in long wet footprints that the cleaners couldn't keep up with, and it meant coats. Everybody who came into Club Escapade that week came in wet, in a coat, and the coats had to go somewhere." },
      { n: "The cloakroom girl had quit at the end of October. Nobody knew why. She'd simply not come in one Wednesday, and not answered her phone, and on the Friday her brother had come for her last pay packet and said she'd gone home to Hiroshima, and that she'd said to say sorry. So on Wednesdays now, before the door got busy, Chaewon did the cloakroom too." },
      { n: "She stood behind the half-door in her blue lanyard with a roll of numbered paper tickets, tearing them off in pairs, one pinned to the coat and one into the owner's hand, and hanging every coat on the long rail behind her in order, number by number, with a care that made the man in front of Solar in the line say, in a low voice to his girlfriend, *she's going to iron it*." },
      { s: 'chaewon', f: 'happy', t: "It's the best job. It's the best job in the building. Every coat is a person. You can see them all at once, on the rail, in a row. You know exactly who's in. And they have to come back to you to get out." },
      { s: 'chaewon', f: 'neutral', t: "Hi. Hold on. Hanger. Seventy-two. Don't lose it. Everyone loses it and then they describe their coat to me like it's a dog that ran away." },
      { ifChoice: { 'asks.chaewon': 'yes' }, then: [
        { n: "She was still sleeping. You could see it on her face, and in the color in it, and Solar was glad, and kept being glad, and kept noticing that she had to keep deciding to be." },
        { n: "The notebook was on the counter by the bell. It lay open at the roll call, and Solar, waiting her turn, looked down at it without meaning to, and saw it. Down the column, night after night, the ticks. All of them in the round careful hand. There was no other hand anywhere on the page. Not the one that leaned forward and looped its sevens. Not the small square one that dented the page underneath. Since October, only the one." },
        { s: 'chaewon', f: 'neutral', t: "...Oh, that. I noticed. It's just easier. I don't have to think about which one of me is holding the pencil anymore. It's always her. She's very neat." },
        { s: 'chaewon', f: 'happy', t: "Isn't that nice? It's quieter. It's so much quieter in my head." }
      ], else: [
        { ifChoice: { 'asks.chaewon': 'no' }, then: [
          { n: "She looked worse than in October and better than she'd look if she stopped, which Solar supposed was the only way anyone in this town looked by November. She'd had her hair cut short, to the jaw. *Faster to dry. I don't have the time for hair.* She tore the tickets very exactly along the perforations, never a ragged edge, as if a ragged edge would be the thing that finally did it." }
        ], else: [
          { n: "The pencil was gone from behind her ear. Solar noticed it before anything else, and Chaewon saw her notice it, and touched the place where it had been, and took her hand away." },
          { s: 'chaewon', f: 'neutral', t: "I wore it down. To nothing. It's a stub in my pocket now. I keep it. I'm not using a new one for that. That one's the one I'll write it with. If I write it. When. If." }
        ] }
      ] },
      { n: "Solar gave her own coat in. Chaewon tore her a ticket, *eighty*, and pinned the other half to the collar, and hung it on the rail, and then, instead of handing the ticket over, she leaned across the half-door and tucked it into the pocket of Solar's shirt herself, and patted it flat, the way you'd tuck a note into a child's lunchbox." },
      { s: 'chaewon', f: 'neutral', t: "Come round. Through the flap. You can help me. You're allowed back here, I'm saying you are." },

      { place: 'Paulownia Mall · Club Escapade', time: 'Night', bg: 'clubescapade', music: 'tender', soft: true },
      { n: "The cloakroom was a narrow room behind the counter that smelled of wet wool and other people's perfume, with a single caged bulb in the ceiling and one long chrome rail down the length of it, and the coats hanging in their numbered rows, dark and damp and heavy, shoulder to shoulder, so that when you walked down the middle of the room you walked between them, and they moved a little as you passed, as if they'd turned to look." },
      { n: "Chaewon had a stool at the back, between the end of the rail and the wall. On the floor beside it was a hook, low down, with a black sports bag hanging on it. Big. Zipped. With a ticket pinned to the strap, like a coat." },
      { s: 'chaewon', f: 'neutral', t: "Forty-one. It's mine. I packed it again. The third time." },
      { s: 'chaewon', f: 'neutral', t: "I brought it here so it wouldn't be in the house when I decide. That's all. I don't want to decide in that house. I want to decide somewhere with a ticket on it." },
      { ifChoice: { 'asks.chaewon': 'yes' }, then: [
        { s: 'chaewon', f: 'flustered', t: "I know. I know. Rule one. I know what I wrote. It's not for going. It's for in case. It's mostly Kazu's things anyway. Her ballet shoes and her grandmother's comb and the little bell. I just— I needed to know they were somewhere that wasn't there." },
        { s: 'chaewon', f: 'sad', t: "...I don't know why I did it. I sleep so well. Why would somebody who sleeps that well pack a bag." }
      ], else: [
        { ifChoice: { 'asks.chaewon': 'no' }, then: [
          { s: 'chaewon', f: 'neutral', t: "It's for home. You said home. So it's packed for home. All four of ours, the important things, the things you'd go back for if there was a fire. I know there's no door yet. I just want to be the one who's ready when there is one." },
          { s: 'chaewon', f: 'sad', t: "...The trouble is I don't know which home I packed it for. I put in a scarf I wear in one and a phone charger from another and a hair tie that's from— I don't even know. It's a bag for three places. It won't fit through any one door." }
        ], else: [
          { s: 'chaewon', f: 'neutral', t: "And this time it's only mine. That's the thing. I didn't pack Kazu's. I didn't pack anybody's. My things. Only my things." },
          { s: 'chaewon', f: 'flustered', t: "I've never done that. I've packed for school trips and for the studio and for my mother when she went to my aunt's, and every time I packed for everybody. This is the first bag I ever packed that's just for me. I stood and looked at it for an hour. It's so small." }
        ] }
      ] },
      { n: "She looked past the bag. Down to the far end of the rail, to the very first hook, where the numbers began." },
      { n: "There was a coat on it. A man's raincoat, gray, belted, the kind every office worker on the island wore from October to March, with the collar turned up as if somebody had just taken it off against the rain. The ticket pinned to its collar was yellowed. The ink had run. You could still read it." },
      { n: "*1*." },
      { s: 'chaewon', f: 'neutral', t: "It was here in June. On my first night. The cloakroom girl said it was here when she started, in the spring. Nobody's ever come for it. The manager says throw it out. I said I'd do it. I haven't." },
      { s: 'chaewon', f: 'neutral', t: "Ticket one. The first one. Before anybody. I count it every night when I do the rail and it's always there, and it's always one, and I think, that's one. That's one still inside." },
      { choose: [
        { t: "(Go and check the pockets.)", notes: 2, flag: 'eqx-chaewon-coat-pockets', then: [
          { n: "Solar went down the rail between the wet coats to the first hook and put her hand in the right-hand pocket of the gray raincoat. It was cold. Not damp. Cold, the way a stone is cold, all the way through the cloth. There was something in the bottom." },
          { n: "A rice cake. White, round, in a twist of wax paper. She took it out and held it on her palm under the caged bulb. Five months on a hook, at least. It should have been hard as a tooth. She pressed it with her thumb and it gave, soft and fresh and yielding, the way they were on the plate on the table at the boarding house, still faintly warm, as if somebody had made it that afternoon." },
          { n: "She put it back in the pocket. She didn't know why. It seemed important that it be back where it had been. Chaewon, on her stool at the other end of the rail, had watched the whole thing, and didn't ask what it was, which meant she knew." }
        ] },
        { t: "Leave it on its hook. It's not ours.", notes: 3, flag: 'eqx-chaewon-coat-left', then: [
          { s: 'chaewon', f: 'neutral', t: "...Not ours. Like the one over." },
          { s: 'chaewon', f: 'neutral', t: "Okay. It can stay. It can stay there till spring. I'll count around it. I'm good at counting around things." },
          { n: "She didn't look at it again. Solar did, once, going past. The collar was turned up. As if against weather. As if somebody had only just taken it off and stepped out of it into the room, and was somewhere in the room now, without it." }
        ] },
        { t: "Why do you keep it, Chaewon?", notes: 3, flag: 'eqx-chaewon-coat-why', then: [
          { s: 'chaewon', f: 'neutral', t: "Because if I throw it out and somebody comes for it, I'll have to say it's gone. To their face. *Sorry, we got rid of it, you took too long.*" },
          { s: 'chaewon', f: 'sad', t: "Somebody said that to me once. Not those words. At the hotel. The teacher. *Oh, there you are, we thought you'd gone with the other bus.* We thought. Like it was my fault for being where they'd left me." },
          { s: 'chaewon', f: 'neutral', t: "...So it can stay. Everybody who comes in gets to go out with what they came in with. Even ticket one." }
        ] }
      ] },
      { n: "Out on the floor the DJ had started. The bass came through the wall and through the coats, so that the whole rail hummed with it, the hangers ticking very faintly against the chrome." },
      { n: "Chaewon sat on her stool with her knees together and her hands folded on them. Straight back. Solar sat on the floor against the wall beside the bag, the way she'd sat on the floor of the DJ booth in August." },
      { s: 'chaewon', f: 'neutral', t: "Can I tell you the end? Of the rest-stop thing. I never told you the end." },
      { s: 'chaewon', f: 'neutral', t: "The teacher's husband came and got me. In his car. He drove me to the hotel. He gave me a whole packet of mints in the car and said I was very brave, and I ate all of them, and was sick in the car park." },
      { s: 'chaewon', f: 'neutral', t: "And my mother found out at the end of the trip. When I got home. In all three, she found out at the end. And in all three— it's three different women, Solar, they don't look alike, they don't cook alike, one of them doesn't even like me very much— in all three of them, she said the same thing." },
      { s: 'chaewon', f: 'sad', t: "*But you're fine. Look at you. You were always fine.*" },
      { n: "The coats hummed on the rail. Somebody laughed out on the floor, high, too loud, and the bass rolled over it." },
      { s: 'chaewon', f: 'neutral', t: "And I was. Look at me. I'm always fine. I'm so good at fine. I'm the best at it of anybody I know, except maybe you." },
      { ifEvent: 'eqx-1122', then: [
        { s: 'chaewon', f: 'neutral', t: "I went to the ward. Your mothers. After the tree. I didn't go in. I stood at the end of the corridor where the nurses couldn't see me and I counted the beds through the door. Three." },
        { s: 'chaewon', f: 'sad', t: "I've been drawing circles since September and it came out three. I sat down on the floor in the corridor. A nurse gave me a cup of water. I couldn't tell her why." },
        { ifFlag: 'dead.aigis', then: [
          { s: 'chaewon', f: 'sad', t: "And Aigis-ssi's room at the dorm. I counted it from the street on the way back. The light's off. It's the only one that's off. I don't— I've got no circle for her. I didn't know what she was, in the count. I counted her anyway. Every night. I'll keep the box." }
        ] }
      ], else: [
        { s: 'chaewon', f: 'neutral', t: "Your mothers. I keep thinking about them. Not like that. I keep thinking, who's counting them. Wherever they are. Somebody should be. Somebody should be standing at a door with a counter going, *one, two, three*, so it's written down that they were all three there." },
        { s: 'chaewon', f: 'sad', t: "...That's stupid. Nobody's counting them. That's why I send. Every night. Somebody has to keep their box." }
      ] },
      { ifEvent: 'eqx-culture-stage', then: [
        { n: "She took the notebook out of her back pocket and opened the front cover. Stuck inside it, curled at the corners, a strip of white stage tape. The sixth place. She'd peeled it off the gym stage after the festival, she said, when everyone had gone, so the caretaker wouldn't scrape it off and throw it away." },
        { s: 'chaewon', f: 'neutral', t: "It's in here now. It goes where I go. In case." }
      ] },

      { place: 'Paulownia Mall · Club Escapade', time: 'The Red Hour', bg: 'clubescapade', music: 'eerie' },
      { n: "They didn't leave before twelve. Neither of them suggested it. The red came while they were sitting there, between one bass note and the next: the bulb in its cage went out, and the hum in the wall stopped, and the coats stopped ticking on the rail, and the color came in under the cloakroom door like water under a door in a flood, and filled the room from the floor up." },
      { dark: true },
      { n: "In the red the coats were only coats. Wet wool, in rows, hanging very still. Chaewon got up off her stool without a word and walked down the rail between them with her lips moving, counting, the way she counted the floor from the booth, and Solar got up and went after her, because she'd written *never count alone* or *wait however long* or *somebody counts Chaewon* on the back page of a notebook in August and whatever she'd written she'd meant." },
      { n: "Eighty. Seventy-two. Forty-one, the bag. Down the numbers, down the rail, to the far end, to the first hook." },
      { n: "The first hook was empty." },
      { n: "No gray coat. No yellowed ticket. A bare chrome hook in the red light with nothing on it, and on the floor under it, on the boards, a small damp patch the shape of somebody standing, as if a person had stood there for a long time in a wet raincoat, dripping, and had only just now walked away." },
      { s: 'chaewon', f: 'neutral', t: "...Don't go and look." },
      { s: 'chaewon', f: 'serious', t: "That's a rule. That's always been a rule. You don't go looking for the one that's still inside. You sit and you wait for the lights." },
      { n: "They sat and waited for the lights. On the floor, at the far end, by the bag, with their backs to the wall and their shoulders touching and the empty hook in front of them where they could see it the whole time. Chaewon held the counter in both hands in her lap. She didn't press it. Out on the dance floor, beyond the wall, two hundred and something coffins stood facing the water, and somewhere among them, or not among them, something in a gray raincoat walked about in the red with its collar turned up, and Solar listened for it the whole hour, and never once heard it, and that was worse." },
      { dark: false },
      { n: "At one the bulb came back on. The bass came back mid-bar. The coats ticked against the rail." },
      { n: "On the first hook, the gray raincoat hung where it had always hung, collar up, ticket one pinned to it, perfectly dry." },
      { n: "Chaewon looked at it. She didn't say anything for a long time. Then she took the pencil stub out of her pocket and opened the notebook to the back page and wrote, very small, in the square hard hand, under all the others: *Now I know what it wears.*" },

      { place: 'Paulownia Mall · Club Escapade', time: 'Late Night', bg: 'clubescapade-outside', music: 'tender', soft: true },
      { n: "At two she gave the coats back. Every one, to every ticket, in the ugly white light, and every person who came to the half-door went out into the rain with what they'd come in with, and she counted them out on the counter, backward, and at the end there was one, and they both knew which one, and neither of them said it." },
      { n: "She unhooked the bag. Forty-one. She held it a second, by the strap, the weight of it hanging from her hand. Then she hung it back up. And tore its ticket off the strap, and held the ticket out to Solar across the half-door." },
      { s: 'chaewon', f: 'neutral', t: "Will you keep this? The ticket. You don't have to do anything. You just have to have it. So somebody who isn't me knows where my bag is." },
      { s: 'chaewon', f: 'flustered', t: "That's not asking you anything. I want that to be very clear. It's a piece of paper. It's just a piece of paper with a number on." },
      { choose: [
        { t: "(Take it. Put it in your phone case, behind the phone.)", notes: 3, flag: 'eqx-chaewon-ticket', then: [
          { n: "Solar took it and slid it into the back of her phone case, behind the phone, where she kept the things she didn't want to lose, and showed her: the yellow edge of it, *41*, just visible through the clear plastic." },
          { s: 'chaewon', f: 'happy', t: "...Okay. Okay. Now it's somewhere. Now it's somewhere I can count." }
        ] },
        { t: "Keep it yourself. It's your bag. You'll know when.", notes: 3, flag: 'eqx-chaewon-ticket-hers', then: [
          { n: "Chaewon looked at the ticket in her own hand for a long time. Then she put it in the notebook, inside the front cover, beside the strip of tape, and closed it." },
          { s: 'chaewon', f: 'neutral', t: "...Mine. Okay. That's a lot heavier than paper should be." }
        ] },
        { t: "I don't need the ticket. Forty-one. I'll remember.", notes: 2, flag: 'eqx-chaewon-ticket-number', then: [
          { s: 'chaewon', f: 'neutral', t: "Say it again." },
          { s: 'solar', f: 'neutral', t: "Forty-one." },
          { s: 'chaewon', f: 'happy', t: "...Okay. Two people, same number. That's better than paper. Paper gets wet." }
        ] }
      ] },
      { n: "She walked out with Solar to the top of the escalator, where the rota said Hanni would be waiting at the bottom with an umbrella, and was, arms folded, waving from the shoulder. Chaewon stopped at the top. She held the counter up where Solar could see it, the way she had in October, and pressed it, once, deliberately. One out." },
      { n: "And then, after a second, as if she'd thought better of it, or worse, she pressed it again." },
      { n: "Two. Solar looked back at her from halfway down the moving steps. Chaewon was looking at the counter in her own hand, at the number in its little window, frowning at it, as if she didn't know who the second one was, and didn't know why her thumb had done it, and wasn't sure, yet, whether to wind it back." }
    ] },
    { after: '12/3', title: '6: and chaewon', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'tender', scene: [
      { bg: 'clubescapade' },
      { n: "December came in clear and hard, the rain gone and the sky over the bay scraped clean and blue all day and black and full of stars all night, and so cold the fountain's dry basin had a skin of frost on it in the mornings that the cleaners swept out with the coins. The mall had put its Christmas up. Lights round every pillar, a tree in the atrium three stories tall, and a song about bells playing on a loop from the speakers over the shoe shop, which had been playing since the first of the month and would play, the doorman said, until he died." },
      { n: "At six o'clock, before it opened, the club was as cold inside as out. The heating hadn't come on. Chaewon stood in the middle of the gray floor in her coat with the work light over the bar and the chairs upside down on the tables, and pressed the reset on the counter, and the numbers rolled down, *click-click-click-click*, to nothing." },
      { s: 'chaewon', f: 'neutral', t: "Zero." },
      { n: "She held it up. Four zeros in the window. And looked round the room, slowly, the bar, the stage, the ladder, the office, the black mouth of the cloakroom where the first hook was, and her thumb didn't move, and the number didn't change, and she let her breath out in a little cloud." },
      { s: 'chaewon', f: 'happy', t: "True. It's true. Nobody here." },
      { n: "Solar had seen her do it in October, and had thought it was the saddest and sweetest thing in the building. She looked at the counter. Zero. She looked at Chaewon, standing in the room, in her coat, holding it, her breath going up white in the work light." },
      { n: "And the thing that had been sitting at the back of her head since the cloakroom, since the second click at the top of the escalator, turned round and showed her its face." },
      { s: 'solar', f: 'neutral', t: "...Chaewon. You're in the room." },
      { s: 'chaewon', f: 'neutral', t: "What?" },
      { s: 'solar', f: 'neutral', t: "It says zero. You're standing in it." },
      { n: "Chaewon looked down at the counter. Then at the room. Then at her own feet, on the gray floor, in the middle of the swirls of the dried mop, as if she'd been asked to find something in a drawer she'd thought was empty." },
      { s: 'chaewon', f: 'neutral', t: "...That's not— no. That's not how it works. The counter's not for me. I'm the one holding it. You don't count the one holding it." },
      { s: 'solar', f: 'neutral', t: "Who says?" },
      { n: "Chaewon opened her mouth to say who said. Nothing came out. She stood there with her mouth open in the cold, and Solar watched it go through her, slowly, the way cold goes through you when you step out of a warm room: the club at two every night, counting everyone out, and the number at the end that was always one, and never once, in five months, the number that would have been two if she'd counted herself out too. The bench at the rest stop. The teacher at the front of the bus. The right number, and her not on it." },
      { s: 'chaewon', f: 'sad', t: "...I don't. I never do. Rooms, buses, the table. I count everybody else and I don't— I'm not in it. I'm never in it." },
      { s: 'chaewon', f: 'sad', t: "I didn't know. Solar, I didn't *know*. I thought I counted everything." },
      { choose: [
        { t: "(Take her hand, the one with the counter in it. Put her thumb on the button. Press.)", notes: 3, flag: 'eqx-chaewon-self-pressed', then: [
          { n: "Solar took her hand. It was cold, the way it had been cold in August in the booth, and it didn't resist. She put Chaewon's own thumb on the little chrome button, and put her own thumb over it, and pressed." },
          { n: "*Click.*" },
          { n: "The window rolled over. 0001. Chaewon looked at it with her face very still." }
        ] },
        { t: "Count the room again. Properly. Everyone in it.", notes: 3, flag: 'eqx-chaewon-self-counted', then: [
          { n: "Chaewon turned. Slowly, on the spot, the way she'd shown Solar in October, the counter held out in front of her. Bar. Stage. Ladder. Office. Cloakroom. Her eyes went round the whole cold room and came to Solar, by the bar, and her thumb went, *click*, and came on round, and came back to the middle of the floor where she was standing, and stopped." },
          { n: "She looked down at herself for a long time. Her thumb was shaking. Then it moved." },
          { n: "*Click.*" }
        ] },
        { t: "(Reset the second counter. Press it once, for her. Hold it up.)", notes: 3, flag: 'eqx-chaewon-self-held', then: [
          { n: "The second counter was on the bar where the doorman always left it. Solar picked it up and reset it to nothing and pressed it once, looking straight at Chaewon while she did it, and held it up in the work light so she could read the window. 0001." },
          { s: 'solar', f: 'neutral', t: "That's you. I counted you. You're in." },
          { n: "Chaewon stared at it. Then, slowly, as if somebody had told her the procedure for a fire, she lifted her own counter and pressed it too. Two windows. Both one. She'd said it in August: same number." }
        ] }
      ] },
      { s: 'chaewon', f: 'neutral', t: "...One." },
      { s: 'chaewon', f: 'sad', t: "That's me. That's— oh. Oh, that's so weird. That's so weird, I'm a number." },
      { n: "She laughed. It wasn't a light laugh or an easy one. It came out of her wet and startled and too loud for the empty room, and she put the back of her wrist against her mouth to stop it, and it didn't stop, and she sat down on the edge of the nearest upside-down table with the chair legs sticking up round her like a fence and laughed into her wrist until it turned, the way laughing does when it's gone on long enough, into the other thing. Solar sat down next to her on the table and didn't say anything. The counter sat in Chaewon's lap with its one in the window." },
      { n: "*You're one I always get right*, she'd said, at the rope, in October. Solar thought about it, sitting there. About all the nights she'd been counted in and counted out, and all the nights Chaewon had been the one at the door, and never in the number." },

      { place: 'Paulownia Mall · Club Escapade', time: 'Evening', bg: 'clubescapade', music: 'tender', soft: true },
      { n: "They set the chairs down. Chaewon counted them under her breath. When they were done she turned the counter round in her fingers and didn't reset it. It still said one. She left it like that and put it in her pocket." },
      { ifFlag: 'eqx-girls-left', then: [
        { s: 'chaewon', f: 'neutral', t: "We're at the guesthouse now. Since the tree. You know. Everybody knows." },
        { s: 'chaewon', f: 'neutral', t: "I didn't leave one sock. I made sure. I went round every room after the others were in the van with a bin bag and I took everything, hair ties, the soap, the sticker off the inside of the door, the marker writing I couldn't take so I scrubbed it till it went. I said *don't open for voices* to that door every night for five months and it heard me say it. I didn't want it to keep that." },
        { s: 'chaewon', f: 'sad', t: "...And I cried in the van. Yunjin probably told you. I wasn't sad. I didn't want to go. I didn't *want* to go, Solar, there was a man in the tree and I didn't want to go. It was like being pulled out of a bath that's gone cold and you didn't notice it had gone cold." },
        { s: 'chaewon', f: 'neutral', t: "The guesthouse has a heater that clanks. Every hour, on the hour, three clanks. I count them. It's very relaxing. It's the only thing in my life that's never once been one over." }
      ], else: [
        { s: 'chaewon', f: 'neutral', t: "We're still there. In the house. Mitsuru-ssi's said twice we can move. I keep saying soon. Kazu won't leave the saucer. Eunchae won't leave without Kazu. Sakura won't say. And I keep counting, and it keeps coming out four, and four's right, so." },
        { s: 'chaewon', f: 'sad', t: "...The footsteps went back to one. In the kitchen. The night of the tree. Just her, back and forth, back and forth. I thought one would sound better than four." },
        { s: 'chaewon', f: 'sad', t: "It doesn't. One sounds like somebody waiting." }
      ] },
      { s: 'chaewon', f: 'neutral', t: "Your mothers are at the dorm. I went up the hill yesterday and stood at the gate and counted the kitchen window. You can see three heads at the table from the gate, if you stand on the wall. Three. I stood on the wall. A man walking his dog asked if I was all right." },
      { ifFlag: 'eqx-chaewon-ticket', then: [
        { s: 'chaewon', f: 'neutral', t: "Have you still got my ticket?" },
        { n: "Solar turned her phone over. The yellow edge, behind the plastic. *41*. Chaewon looked at it the way you look at a light in a window you've walked a long way toward." },
        { s: 'chaewon', f: 'happy', t: "Keep it. Till March. Don't give it back till March, even if I ask. Especially if I ask." }
      ] },
      { ifChoice: { 'asks.chaewon': 'yes' }, then: [
        { n: "When she opened the notebook to the roll call, the round careful hand was the only hand on the page, as it had been in November. But at the bottom of tonight's column, under all the others, written in pencil from the counter's one, there was a new name, and it wasn't in the careful hand. It leaned forward. It looped. It pressed so hard it dented the page." },
        { n: "*Chaewon.* And a tick." }
      ], else: [
        { n: "When she opened the notebook to the roll call, there was a new row at the bottom of tonight's column. She wrote it while Solar watched, and the hand changed in the middle of the word, the way she'd said it did, from the round careful one to the one that leaned and looped and back again to the small square one that pressed hard enough to dent the page underneath, three of her, one name." },
        { n: "*Chaewon.* And a tick." }
      ] },

      { ifFlag: 'eqx-girls-left', then: [
        { place: 'Kirijo Guesthouse', time: 'Late Night', bg: 'kirijo-guesthouse-night', music: 'tender' },
        { n: "She walked her back to the guesthouse before twelve, through the Christmas lights, past the bakery with its shutter down and the bell above its door still and the street empty and white with frost under the lamps, to the glass doors and the stairs." },
        { s: 'chaewon', f: 'neutral', t: "Roll call's in ten minutes. Go home. Answer it from your bed. I want to see you tick from a bed for once." }
      ], else: [
        { place: 'Iwatodai · River Street', time: 'Late Night', bg: 'eqx-oka-gate', music: 'eerie' },
        { n: "She walked her down the river street before twelve, under the lamps, with the persimmon tree bare over the wall now, every leaf gone, a few last fruit on it black against the stars. The kitchen light was on. There was a shape in it. Chaewon didn't look at the kitchen. She looked at the upstairs window, the big room, where the light was on and three heads were bent together over something, and counted them, and nodded." },
        { s: 'chaewon', f: 'neutral', t: "Roll call's in ten minutes. Go home. Answer it from your bed." }
      ] },

      { place: 'Iwatodai Dorm · Solar\'s Room', time: 'The Red Hour', bg: 'solar-dormroom-night', music: 'mystery' },
      { n: "Solar answered it from her bed. *here*. Lowercase, no full stop. She lay in the dark with the phone on her chest and waited, the way you wait for a kettle." },
      { n: "At twelve the room went red, and the phone, which should have gone dark with everything else, buzzed once against her breastbone instead." },
      { dark: true },
      { n: "Not Chaewon. Chenle, from the command room, where he sat with Fuuka every night with his hand-drawn map of the Well spread out on the desk and the comms headset round his neck." },
      { phone: [
        { from: 'chenle', t: "sol r u up" },
        { from: 'chenle', t: "road home. way down. a new floor off the side of the road. its a rest stop. like a motorway one. vending machines lit up. a bench" },
        { from: 'chenle', t: "theres a bus parked there with the door open and the engine running. and a woman at the front with a clipboard counting kids on" },
        { from: 'chenle', t: "she gets to the end and she goes 'and chaewon. everybody's here. we're all together.' and then the doors dont shut and she starts again" },
        { from: 'chenle', t: "she gets it right every time sol. every single time. thats whats creepy" },
        { from: 'chenle', t: "fuuka says its chaewons floor. says its asking her something. dont tell her yet" }
      ], contact: 'chenle' },
      { flag: 'eqx-floor-chaewon' },
      { n: "Solar lay in the red and read it twice. A bench. Vending machines. A bus with its door open, and somebody at the front who had finally, after all these years, in all three lives, counted Chaewon on." },
      { n: "*Everybody's here.* Of course that was what it would say. It was the one thing it could say to her that she'd get on for." },
      { n: "She thought about the counter in Chaewon's pocket, still saying one. About how she'd have to go down there, and how she'd want Chaewon beside her when she did, not behind, not at the door with a clicker, but in the number, counted, for once in her life on the right side of the window. She'd tell her. She'd find a way to say it that wasn't asking. Tomorrow." },
      { dark: false },
      { n: "At a quarter past one the light came back, and the phone buzzed again." },
      { phone: [
        { from: 'chaewon', t: "here?" }
      ], contact: 'chaewon' },
      { n: "*here*." },
      { phone: [
        { from: 'chaewon', t: "you and me. checking" },
        { from: 'chaewon', t: "2" }
      ], contact: 'chaewon' },
      { n: "Solar looked at the number on the screen for a long time in the dark. Then she turned onto her side with the phone held against her chest, the screen against her, so the light couldn't get out, and lay like that until she slept." }
    ] }
  ]
});
