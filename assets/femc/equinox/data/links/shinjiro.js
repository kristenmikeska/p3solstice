/* Persona 3: Equinox · Shinjiro Aragaki · XVIII The Moon. Link data (femc-equinox-game.html). Format: link fields in
   assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1–15 (all; MAX = 15). Ranks 7–8 fit before 10/23: story-act4.js reads ifRank shinjiro 8; deadLink (core.js
   linkStatus 'dead') blocks every rank after a death, so 9–15 and afterMax only ever play on eqx-shinji-lived. Nothing in
   ranks 11–15 needs its own death gate; other people's deaths (dead.junpei, dead.aigis) are read where they're mentioned.
   Rank 1 from 4/13, rank 2 from 4/18, both Tatsumi Memorial Hospital after school; rank 2 branches on eqx-knock and Mrs.
   Oka's rank. Rank 3 (from 6/2, outpatient therapy at the hospital, then the dorm kitchen; branches on eqx-second-hill,
   eqx-last-grain, eqx-shinji-egg) records his ask: tally asks.shinjiro (+ cakes / choose), flags eqx-shinji-pan,
   eqx-shinji-sink-kiss. Rank 2 flag (nothing reads it yet): eqx-shinji-egg.
   Home: the hospital ward until 5/29, then `homes` → the dorm kitchen, evenings (Nov 16).
   Rank 4 (from 6/16, '4: nineteen'): dorm kitchen → the supermarket on the strip → an ironmonger's window → a bakery
     awning in the rain → the dorm kitchen (curry for nineteen) → Solar's room, 1 a.m. Branches on asks.shinjiro (ifChoice),
     eqx-second-hill, eqx-shinji-sink-kiss, eqx-last-grain, its own eqx-shinji-iron-pan. Speaker kuroda (Mr. Kuroda, the
     old man from the ward corridor in rank 2, no portrait) now eats at the boarding house every night [INVENTED].
     Flags: eqx-shinji-kuroda-warned (Solar told him to eat at home), eqx-shinji-iron-pan (she bought him the cast pan),
     eqx-shinji-awning-kiss (kiss flag).
   Rank 5 (from 7/14, '5: what grows'): the dorm roof garden (tomato, shiso, onions he planted the week he got out), the
     red hour on the roof (his right hand works perfectly in the red and goes back at one: "lent" [INVENTED]; a low light
     at the river bend in the red), then dawn on the roof if she stays. Branches on eqx-tanabata, eqx-last-grain.
     Flag: eqx-shinji-roof-dawn (they fall asleep on the roof; Akihiko finds them at 5:30; romance beat, no kiss flag).
   Rank 6 (from 8/17, '6: by summer'): the dorm kitchen at night: he reads the first goal sheet (*hold a pan*) and holds a
     full pan ten seconds with the right hand while Solar counts (the iron pan if eqx-shinji-iron-pan), cooks the "something
     real" he promised on the prologue phone, then names what the hour asks of him: not *stay* but *want nothing, let
     somebody else want it for you* (his ask, landed). Sets eqx-floor-shinjiro (his ask floor, plan §8). Branches on
     ifBefore 9/1 (still summer / late), eqx-equinox (the mothers gone; his pot to the fathers comes back full),
     eqx-shinji-iron-pan, eqx-shinji-roof-dawn, eqx-lanterns, asks.shinjiro (yes: he's living off her sheet; no / choose).
     Flag: eqx-shinji-stayed-night (a night in his room, cut away; Junpei's betting-book page under the door). The first
     sheet now lives in his left pocket; the winter sheet (choose path) is still unread: ranks 7–8 can spend it.
   Rank 7 (from 9/12, '7: one in thirty'): dorm kitchen → the roof garden at dusk (the last tomatoes) → kitchen, night.
     The therapist signed him off to monthly and gave him a pink rubber ball (catch it ten times running with the right before
     winter); he catches one in thirty, with Koromaru fetching (never hurt). In the red the night before he caught thirty of
     thirty with the lent hand and a mother's voice by the stairs said "You could keep it, child" [INVENTED]. He saves seed
     from the best tomato in a glass on the sill: *DON'T TOUCH. SEED.* / *next year*. Branches on eqx-equinox (before: parents
     in town, Mr. Hata; after: the bridge, Ken's head in his coat), asks.shinjiro yes (homework for her plan: the wrong note).
     Flags: eqx-shinji-lent-no / eqx-shinji-lent-his / eqx-shinji-slow-hand (Solar's answer about the lent hand),
     eqx-shinji-seed-kiss (kiss flag). Text at one: "stayed in bed".
   Rank 8 (from 10/2, '8: be awake for it'): the pot comes back washed with one floured rice cake on a napkin ("thank you for
     the stew, dear"); he bins it with tongs and stops sending the pot to her step [INVENTED]. Greengrocer persimmons (from up
     north, not her tree) peeled and hung in the kitchen window, twelve on two strings, ready "first snow, give or take".
     His right hand catches a falling persimmon: the first thing it ever caught in the light (plants the 10/23 catch of
     Jaesang's collar). The winter sheet read at last: choose = his June sheet, no = a new one he wrote himself; both say
     *be awake for it* (he slept through last winter) and he asks, for himself: "First snow. Wake me up for it." yes = he
     reads her *Be here next summer* again and can't write his own (dread; the death still follows the yes). THE ROUTE TURN:
     `{ route }` romance ("I'm in love with you…": his room, cut away, morning; he checks the window for snow every day now)
     / friend ("You're family…": he claims New Year soba from scratch). Reads eqx-shinji-lent-*, eqx-shinji-slow-hand,
     eqx-shinji-stayed-night. Flag: eqx-shinji-first-snow (Solar promised / wrote FIRST SNOW: WAKE SHINJI in the dorm
     calendar's first December box). Calendar's first snow is 12/19 (calendar.js): Act IV / rank 9 may pay it off.
   Romance: the route is set at rank 8 (route: 'romance' | 'friend'); ranks 1–7 set none. Kiss flags: eqx-shinji-sink-kiss (rank 3), eqx-shinji-awning-kiss (rank 4),
     eqx-shinji-stayed-night (rank 6), eqx-shinji-seed-kiss (rank 7). story-act3.js KISS only lists eqx-shinji-sink-kiss;
     story-act4.js KISS lists ranks 3, 4, 6 (not eqx-shinji-seed-kiss).
   Shape: the stub fields from assets/femc/equinox/data/links.js (this file wins over the stub, core.js indexLinks).
   Picks up the 4/11 visiting-hours event (story-opening.js eqx-shinjiro). Speakers without portraits: nurse, therapist, kuroda.
   Solstice's ranks are shared memory (he woke on 2/27; the year before that is what he remembers, and the coma isn't).
   Ranks 9–10 written (Nov 20, round 5; only on the lived path): 9 'there it is' (after 12/19, the first snow), 10 'by summer' (MAX, after 1/9) and two afterMax (until ranks 11–15 exist). [INVENTED]: Miseon mended his coat after 11/22; the twelve persimmons became hoshigaki with sugar bloom (Fukushima farm, checked); three healed lines across his chest ache in the cold; Jaesang sits with his hand next to Shinjiro's; curry made for the house on Christmas Day when he isn't the 12/24 partner; his own discharged-patient goal sheet (never shown); tomato seed in an egg carton, DON'T TOUCH. SUMMER.; two chairs on the roof in August; he teaches Akihiko rolled omelet. Sets eqx-shinji-snow-up, eqx-shinji-sheet-his, eqx-shinji-seed-hers / -his. CG comment: eqx-there-it-is.
   Ranks 11–15 written (Nov 26, only on the lived path; details in the comment above each rank). Dates: 11 '11: two keys'
     after 1/28 (Kanda-san's gym under the monorail, then the kitchen in the red); 12 '12: in his hand' after 2/4 (Ken's
     lesson, the kitchen); 13 '13: the slow one' after 2/10 (the dorm roof in the red); 14 '14: held' after 2/19 (the
     kitchen after the rope); 15 '15: a low flame' after 2/24 (the kitchen, then two chairs on the roof at dusk). All evening
     ranks in his home slot; none lands on a forced evening the save can't move past (2/3, 2/18 and 2/19 just push a night).
     Threads continued: the plums and the key, the seedlings (they lean toward the red under the hall door: covered every
     night 12–1), Ken's RECIPES book (Solstice's index card named; "stop poking it"), the lent hand given back on the roof
     (rank 6's ask answered in his own mouth, no tally), the rope on 2/18 held with his own right hand, Valentine's "Saturday.
     Kitchen." (tempering), Thursday 3/3's supper planned (story-act5.js eqx-last-supper), the two chairs from rank 10, "a pot
     on a low flame" (endings.js true coda; never breakfast for two, which the Stay ending keeps). Rank 15 reads the 12/21
     answer (ifChoice red) for where he'll be and decides nothing about the year's end. Before 2/18, rank 12 has an unmarked
     nudge to sit with Junpei / run with Akihiko when either is under rank 8.
     Flags set (nothing outside this file reads them): eqx-shinji-gym (rank 11, always; afterMax marker), eqx-shinji-key-kept /
     -key-posted, eqx-shinji-box-hers / -coat-over, eqx-shinji-ken-burned, eqx-shinji-red-hand, eqx-shinji-gave-back (always),
     eqx-shinji-dating (rank 14's reader: romance route or a kiss flag, as story-act5.js dating()), eqx-shinji-flame (rank 15,
     always; afterMax marker), eqx-shinji-pot-hers / -pot-sill / -pot-leaf. No tallies, no kiss-list changes.
     [INVENTED]: Kanda-san let Shinjiro sleep two winters on the gym bench at sixteen and gave him a key; Kanda-san's 2009
     plums; the seedlings turning to the red under the hall door; the rice-cake recipe on the last page of Ken's book "for the
     boy who stays" (burned); the voice at the roof door is the one he heard behind the Strip two years before P3 (never named;
     Ken is never told); a frost handprint on the warm side of the stairwell door; the rope burn; the tempering lesson; the
     list for Thursday; the folding chairs from the command room; the tomato in a peach tin, PUSHY (hers).
     CG comments: eqx-toward-the-light, eqx-the-slow-one, eqx-tempered, eqx-shinjiro-two-chairs. BG comment: eqx-gym-door-night
     (stand-in portisland-station-night). New bg used: eqx-shinjiro-room (his room; was green-bedroom in ranks 8–9).
     afterMax: five entries now, gated by flags / noFlags (see the comment above them). */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'shinjiro', name: 'Shinjiro Aragaki', short: 'Shinjiro', arcana: 'Moon', numeral: 'XVIII', from: 'Persona 3', kind: 'sees',
  romance: 'canon', maxRank: 15, starts: '4/11', lodging: 'dorm',
  cast: { nurse: 'Nurse', therapist: 'Therapist', kuroda: 'Mr. Kuroda' },
  home: { area: 'hospital', spot: 'Ward', slot: 'after', days: [0, 1, 2, 3, 4, 5, 6],
          hint: 'Afternoons at Tatsumi Memorial Hospital, on the ward. For now.' },
  // Out of hospital on 5/29 (story-act2.js eqx-discharge): the dorm kitchen, evenings. Rank 3 (outpatient therapy) and every
  // rank after it are met here; their scenes move where they need to.
  homes: [{ from: '5/29', home: { area: 'dorm', spot: 'Kitchen', slot: 'evening', days: [0, 1, 2, 3, 4, 5, 6],
          hint: 'Evenings in the dorm kitchen, at the stove or in the chair by the door. Late on hot nights, the roof.' } }],
  ranks: [
    { after: '4/13', title: '1: the next bed', place: 'Tatsumi Memorial Hospital · Ward', time: 'After School', music: 'tender', scene: [
      { bg: 'hospital-room' },
      { n: "The ward smelled the way it had smelled all last winter, when she'd come here after school with Akihiko and sat in the chair and talked to a boy who couldn't hear her: disinfectant and warm plastic and the rice the trolley brought round at five, and under it the flat, patient smell of a room where people lay still for a long time. She'd thought she'd forgotten it. Her body hadn't. It walked her to the last bed by the window without asking her.", sfx: 'steps-wood' },
      { n: "He was sitting up. That was still the thing that stopped her every time, for a whole second, in the doorway. Sitting up, in a gray hospital shirt with the sleeves pushed past the elbow, his hair falling in his face, a tray table across his lap, and on the tray table a lump of pale green therapy putty that he was squeezing in his right hand, slowly, his whole forearm working, with the expression of a man strangling something he'd been told was his friend." },
      { n: "The bed next to his was made up. Fresh sheets, tight corners, a folded blanket at the foot, the pillow plumped and square. Nobody in it. Nobody's things on the locker. It had been made up like that on Sunday, when she'd come with Akihiko, and it was made up like that now, as if the ward were keeping it for someone, or as if nobody wanted to be the one to put a person in it." },
      { choose: [
        { t: "You eat yet?", notes: 3, then: [
          { n: "She said it before he could. He looked up from the putty with an expression of profound personal betrayal, as if she'd walked into his kitchen and used his good pot." },
          { s: 'shinjiro', f: 'neutral', t: "...That's mine." },
          { s: 'solar', f: 'happy', t: "I know. Did you?" },
          { s: 'shinjiro', f: 'neutral', t: "Fish. Rice. Something they said was spinach. It was green and it'd given up. ...Ate all of it. Don't make a thing of it." }
        ] },
        { t: "(Sit in the chair. Akihiko's chair.)", notes: 2, then: [
          { n: "She sat in the chair by the bed. It was Akihiko's chair, the way the corner booth at Hagakure had been Junpei's, by right of having been sat in every day of a winter. Shinjiro watched her sit in it and didn't say anything about it, and that was its own sentence." },
          { s: 'shinjiro', f: 'neutral', t: "...You eat yet?" },
          { s: 'solar', f: 'neutral', t: "Lunch." },
          { s: 'shinjiro', f: 'neutral', t: "What lunch." },
          { s: 'solar', f: 'neutral', t: "Hyein's lunch. She made two. She didn't know which one I'd be." },
          { s: 'shinjiro', f: 'neutral', t: "...Tch. Good kid. Wrong kid to be feeding you, but." }
        ] },
        { t: "(Hold your hand out for the putty.)", notes: 2, then: [
          { n: "She held her hand out. He looked at it, and at the putty, and then put the putty in her palm with the air of a man handing over evidence of his own crime. It was warm, and there were deep marks in it from his fingers, four of them, and a shallow one from the thumb that hadn't been able to press as hard." },
          { s: 'shinjiro', f: 'neutral', t: "Don't. It's disgusting. I've been at it since lunch. ...You eat?" }
        ] }
      ] },
      { n: "The physical therapist came at half past three, a tall cheerful woman with a clipboard and a lanyard covered in cartoon cats, and Shinjiro's whole face shut like a shop at closing time." },
      { s: 'therapist', t: "Aragaki-kun! And you've brought someone. Wonderful. She can help. Hold your arm out for him, would you? Wrist up. Just there." },
      { n: "Solar held her arm out over the tray table, wrist up, the way she was told. The therapist took Shinjiro's right hand in both of hers and put it round Solar's wrist and folded his fingers down." },
      { s: 'therapist', t: "Now squeeze. As hard as you can. Don't be polite about it. She's tougher than she looks, aren't you?" },
      { n: "He didn't want to. She could see it in his jaw. Then the therapist said *come on* in the bright voice that meant she'd say it until he did, and he looked at Solar's face, once, quick, as if checking for permission, and closed his hand." },
      { n: "It was a bad hand. It shook. The fingers didn't close all at once but one by one, the first two strong and the others lagging, trembling with the effort of it, his whole arm in on the job, the tendons standing out in his wrist. And it closed. All the way. Round her wrist on the white tray table, tight, warm, the thumb pressing into the soft place where the pulse is." },
      { ifFlag: 'eqx-from-stay-shinjiro', then: [
        { n: "She'd felt that hand before. Not here. In another hour, at the very end of another year, on a hospital blanket: a hand that couldn't hold a spoon closing on her wrist anyway, and not opening, while she went out of it like water." }
      ], else: [
        { n: "She'd held this hand all winter, in this ward, while it couldn't hold anything back. She'd talked to it. She'd told it about exams and the weather and what Koromaru had eaten off the counter. It had never once closed. It was closing now." }
      ] },
      { s: 'therapist', t: "{^Look at that!^} Look at that grip. That's a real improvement. Hold it. Five more seconds. Four." },
      { choose: [
        { t: "(Don't flinch. Hold still for him.)", notes: 3, then: [
          { n: "She held still. It hurt a little, the way a good grip does, and she didn't let her face say so. He was watching her face. He'd have let go the instant it did. She knew that the way she knew where the stove was in the dorm kitchen, in the dark, by heart." }
        ] },
        { t: "Good grip. For a bad hand.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...It's not bad. It's slow. There's a difference." },
          { s: 'solar', f: 'neutral', t: "It's holding on fine." },
          { n: "He didn't answer that. His hand didn't loosen either. The therapist said *three* and then *two* and then *one* and he didn't let go on one, he let go on a count of his own, a good second after, slowly, like he'd decided to." }
        ] },
        { t: "(Put your other hand over his.)", notes: 3, then: [
          { n: "She put her free hand over his, over the shaking knuckles, and held it there. His fingers jumped once under her palm and then steadied, the whole hand, as if it had been waiting for something to brace against." },
          { s: 'therapist', t: "Oh, *that* helped. Did you feel that? Aragaki-kun, your hand stopped shaking." },
          { s: 'shinjiro', f: 'neutral', t: "...Didn't feel anything." },
          { n: "His ears had gone red. The therapist looked at his ears, and at Solar, and wrote something on her clipboard with a little smile that Solar decided she'd rather not know about.", sfx: 'scratch' }
        ] }
      ] },
      { n: "When he let go there were four marks on the inside of her wrist, pink, fading, and a fainter one from the thumb. He looked at them. He looked away out of the window. His jaw did something complicated." },
      { s: 'therapist', t: "Now. Goal sheet. I asked you on Friday, and you said you'd think about it, which is what everybody says when they mean no." },
      { n: "She unclipped a sheet from her clipboard and put it on the tray table. A printed form, the hospital's crest at the top. Most of it filled in by the therapist in neat blue biro: name, date, the right side, grip, gait, fine motor. And at the bottom, a box, with a question printed over it in big friendly type." },
      { n: "*What do you want to be able to do by summer?*" },
      { n: "The box was empty." },
      { s: 'therapist', t: "Anything. It doesn't have to be big. Walk to the shop. Do up a button. Most people write *go home*. It helps to have something to aim at, Aragaki-kun. I've done this a long time. The ones who write something get further." },
      { s: 'shinjiro', f: 'neutral', t: "...I'll think about it." },
      { s: 'therapist', t: "That's what you said on Friday." },
      { s: 'shinjiro', f: 'neutral', t: "And I thought about it." },
      { n: "She left the sheet anyway, and a pen on top of it, and went off down the ward to torment somebody else, and he didn't look at the sheet once after she'd gone, the way you don't look at a dog that's been told to stay in case it takes that as permission." },
      { choose: [
        { t: "Write something. Anything.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Like what." },
          { s: 'solar', f: 'neutral', t: "Like *go home*." },
          { s: 'shinjiro', f: 'neutral', t: "...Which home. The dorm? The alley? This bed? I've been in this bed longer than I was anywhere." },
          { s: 'shinjiro', f: 'sad', t: "Don't. I know. I'm not being sad. I'm counting." }
        ] },
        { t: "You never think past next week. You never did.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "No. Didn't have to. Didn't figure I'd get a next week. I was right for a while." },
          { s: 'shinjiro', f: 'neutral', t: "...Now I got a whole year somebody handed me. Like a bowl you didn't order. You don't know if you're supposed to eat it or send it back." }
        ] },
        { t: "(Leave the pen where it is. Say nothing.)", notes: 3, then: [
          { n: "She didn't say anything. She looked at the empty box and then out of the window, where he was looking, at the sky over the bay, and let the sheet sit there between them on the tray table with the pen on it, not pushing, the way he'd once left a bowl in front of her and gone to wash a pan so she wouldn't have to eat it with him watching." },
          { s: 'shinjiro', f: 'neutral', t: "...You learned that from me." },
          { s: 'solar', f: 'happy', t: "I learned a lot from you." }
        ] }
      ] },
      { n: "For a while they sat. The ward did its afternoon things around them. A trolley. Someone's radio, low. The old woman in the bed by the door telling the nurse the same thing about her son twice. Shinjiro's eyes kept going to the bed beside his, the made-up one, and away again, the way your tongue goes to a missing tooth." },
      { s: 'shinjiro', f: 'neutral', t: "I told Aki the coffin turned. That's not all of it." },
      { s: 'shinjiro', f: 'neutral', t: "...Somebody came to the door. {!In the red.!} Saturday night. I was awake. I'm always awake in it now." },
      { s: 'shinjiro', f: 'neutral', t: "Didn't see anybody. Heard 'em. At the ward door, there, where the light switch is. A woman. Talking soft. Like you'd talk to a kid who was sleeping. She said a name. Not his name. Something he must've got called once. Something nobody'd called him in years." },
      { s: 'shinjiro', f: 'neutral', t: "And the coffin next to me turned over on the bed. Toward the door. Slow. Like a guy rolling over 'cause he heard his wife." },
      { n: "He said it all to the window. He didn't look at the bed. His right hand had closed on the blanket while he talked, slowly, all the way, and she didn't think he knew.", sfx: 'cloth' },
      { s: 'shinjiro', f: 'sad', t: "I didn't look. That's the thing. I lay there and I didn't look at the door. I could've said something. I could've thrown my water jug at it. I lay there with my eyes shut like a kid and I listened to it be nice to him." },
      { s: 'shinjiro', f: 'neutral', t: "In the morning he was in his bed. Buttoned up in his pajamas. They pulled the curtain round quick, but I saw his face. It was..." },
      { n: "He stopped. He looked for the word and didn't like any of the ones he found." },
      { s: 'shinjiro', f: 'neutral', t: "...Like somebody'd taken him off. Like a glove." },
      { choose: [
        { t: "You couldn't have done anything. You can barely stand.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Yeah. Doc says that too. Same doc says I climbed six floors of stairs in the dark on the first night." }, // Dec 12 2026 (review) (the hospital believes he climbed: 4/11 visit)
          { s: 'shinjiro', f: 'neutral', t: "...I could've done something. I just didn't want to see who was at the door. That's different. Don't let me off for it." }
        ] },
        { t: "(Put your hand over his on the blanket.)", notes: 3, then: [
          { n: "She put her hand over his fist on the blanket. He looked down at it, and then, slowly, the fist came open under her palm, finger by finger, the slow ones last, as if it had only been waiting for someone to tell it the thing it was holding wasn't there anymore." },
          { s: 'shinjiro', f: 'neutral', t: "...Tch. Don't." },
          { n: "He didn't move his hand." }
        ] },
        { t: "Don't sleep in it. Text me. At twelve, and at one.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "And say what." },
          { s: 'solar', f: 'neutral', t: "A dot. Anything. So I know you're up." },
          { s: 'shinjiro', f: 'neutral', t: "...Hanni already put me on her rota. By phone. I'm in a box on a whiteboard I can't even see. Aki checks." },
          { s: 'shinjiro', f: 'neutral', t: "Fine. A dot. Twelve and one. You don't answer it. It's not a conversation. It's a dot." }
        ] }
      ] },
      { place: 'Tatsumi Memorial Hospital · Hallway', time: 'After School', bg: 'hospital-hallway-day', soft: true },
      { n: "At five the nurse came round to say visiting hours were over, the small brisk one with her hair in a net, and Solar went out to the desk to sign herself out, because the ward had a book for it, a fat blue ledger by the nurses' station with a pen on a chain, the kind of book nobody reads." },
      { n: "It lay open. She signed under her own name from when she'd come in. And her eye went up the page the way your eye goes up any list, without meaning to, through the afternoon's names, and over onto the facing page, which was Saturday, the tenth." },
      { n: "Visitors. Times in, times out. A daughter. A son. The man who came every day for the old lady by the door. And at the bottom of Saturday, after the last line, below where visiting hours ended, one more entry." },
      { n: "No time in. No time out. In the column for the patient, *Hata*. And beside it, in the column for the visitor's name, one short word, written so hard the pen had gone through the paper in two places and dented the pages under it, so deep she could see the ghost of it on the next three sheets." },
      { n: "She knew that hand. She'd seen it on a cream enrollment form, in a register, on a line for a date of birth: heavy, pressed, a hand that wrote like it was carving. She leaned to read the name. She got the first letter. A round one, an O, pressed so deep it was a little pit in the paper." },
      { s: 'nurse', t: "That's not for visitors, dear." },
      { n: "The nurse closed the book. Not unkindly. She put her hand flat on the cover and left it there, and smiled, and the smile didn't go up to her eyes, and Solar saw that her hand on the blue cloth wasn't quite steady.", sfx: 'book-close' },
      { s: 'nurse', t: "Somebody signed in to see Mr. Hata on Saturday night. After we'd locked the ward. Nobody let them in. Nobody saw them. The book was in the drawer, and in the morning it was out on the desk, open at that page." },
      { s: 'nurse', t: "He didn't have anyone, you know. No family. Nobody'd been to see him in the eight months he was here. And then somebody came." },
      { n: "She said it the way people say things they've already said to the police and to the doctor and to their own husband in the kitchen at night, the edges worn off from saying. Then she remembered who she was saying it to, a schoolgirl at the desk, and straightened up, and smiled properly." },
      { s: 'nurse', t: "Get home safe. Before dark. They say that on the radio now, don't they? It's good advice." },
      { place: 'Tatsumi Memorial Hospital · Ward', time: 'After School', bg: 'hospital-room', soft: true },
      { n: "She went back to the doorway of the ward before she left. She didn't know why. To say goodbye properly, she told herself, which was a thing she'd failed to do in this building once and had been paying for since." },
      { n: "He hadn't seen her come back. He was sitting with the tray table pulled close and the goal sheet on it and the pen in his right hand, the bad one, held wrong, in a fist, the way a little kid holds a crayon, and he was writing in the box. Slowly. One stroke at a time, his whole arm in it, his tongue at the corner of his mouth." },
      { n: "She couldn't see what. It was one word, maybe two. Short." },
      { n: "He finished. He looked at it for a long moment. Then he turned the sheet face down on the tray table and put his hand flat on top of it, the way the nurse had put her hand on the book, and looked out of the window at the bay with his jaw set, as if daring anyone to ask." },
      { choose: [
        { t: "(Leave without letting him know you saw.)", notes: 3, then: [
          { n: "She left. Quietly, backward out of the doorway, the way you leave a room where somebody is praying. Whatever was on the sheet was his. He'd show her when he could hold it up, or he wouldn't, and either way he'd written it, and that was the part that mattered, and she wasn't going to take it off him by having seen." }
        ] },
        { t: "See you tomorrow.", notes: 2, then: [
          { n: "He jumped. Actually jumped, a whole-body flinch, and his hand pressed down flat on the sheet as if it might blow away." },
          { s: 'shinjiro', f: 'surprised', t: "...How long you been there.", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
          { s: 'solar', f: 'neutral', t: "Just now." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Tomorrow. Bring something real. Not Hyein's. Hyein puts sugar in things that don't want it." }
        ] }
      ] },
      { n: "At midnight, in her room at the dorm, with the red coming up through the window like something rising through water, her phone buzzed once on her chest.", sfx: 'beep' },
      { n: "A dot." },
      { n: "At one, when the lights came back, it buzzed again. Another dot. And then, a minute later, a third message, which wasn't a dot, which he'd had to type with the slow hand, one letter at a time, she could tell from the minute it took." },
      { phone: [
        { from: 'shinjiro', t: "nobody at the door" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "She looked at it for a long time in the dark. Then she put the phone face down on her chest, and her hand flat on top of it, and lay awake until it was light." }
    ] },
    { after: '4/18', title: '2: one egg', place: 'Tatsumi Memorial Hospital · Ward', time: 'After School', music: 'tender', scene: [
      { bg: 'hospital-room' },
      { n: "He was out of bed. That was the first thing, and it went through her like a bell before she'd even got her shoes off at the ward door: the bed by the window empty, the blanket thrown back, and for one second her whole body knew exactly what an empty bed on this ward meant now, and then she saw him." },
      { n: "He was standing at the window in the gap between his bed and the next one, the made-up one, Mr. Hata's, with one hand on the sill and the other, the bad one, held out in front of him at the height of his chest, palm up, and in the palm of it, wobbling, a plastic cup of water filled to the brim." },
      { n: "He wasn't drinking it. He was holding it. His whole arm was shaking with it, from the shoulder down, a long fine tremor like a wire in wind, and his jaw was set, and the water was going over the lip in a slow drip onto the floor, and he was watching it go over with an expression of absolute hatred." },
      { s: 'shinjiro', f: 'neutral', t: "...Don't say anything. Forty seconds. She wants forty." },
      { choose: [
        { t: "(Count it out loud for him.)", notes: 3, then: [
          { n: "She counted. Out loud, not fast, from where he'd got to, which she guessed was about twenty-two, and he didn't tell her she was wrong, so she wasn't. On thirty the cup tipped and he caught it with the other hand without looking. On thirty-six he put it back in the bad one. On forty he set it down on the sill so hard half of what was left jumped out, and stood with both hands flat on the sill and his head down, breathing like he'd carried something up a hill." },
          { s: 'shinjiro', f: 'neutral', t: "...Forty. Nobody tell her I cheated at thirty." }
        ] },
        { t: "(Stay at the door. Let him do it without an audience.)", notes: 2, then: [
          { n: "She stayed where she was, half behind the curtain, and looked at the floor, and listened to the drip of the water and his breathing and nothing else, until she heard the cup go down on the sill.", sfx: 'drip' },
          { s: 'shinjiro', f: 'neutral', t: "...You can come in. I know you're there. You breathe like you're trying not to." }
        ] }
      ] },
      { n: "The therapist came by at the end of it, the woman with the cat lanyard, and wrote something on her clipboard, and looked at the wet floor and then at him and then at Solar, and said he'd held it for forty and it had been forty-one with the catch, and she'd count the catch, this once, because he had a visitor." },
      { s: 'therapist', t: "Next week it's a bowl. Week after, something with a handle. You set the goal. I'm just the one with the clipboard." },
      { s: 'therapist', t: "And I'll want that sheet turned over by Friday. I don't need to read it. You need to have said it." },
      { n: "When she'd gone he sat down on the edge of his bed with his good hand round the wrist of his bad one, the way you'd hold the collar of a dog that wanted to go somewhere, and didn't look at the tray table, where the goal sheet was still lying face down under his water jug, exactly where it had been the week before, with a ring of water dried on the back of it." },
      { choose: [
        { t: "You haven't turned it over.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "It's turned over. It's just turned over {_the wrong way_}." },
          { s: 'shinjiro', f: 'sad', t: "...I wrote it. That was the deal. Nobody said I had to look at it after." }
        ] },
        { t: "(Don't look at the sheet. Look at his hand.)", notes: 3, then: [
          { n: "She didn't look at the sheet. She sat down on the chair by the bed and looked at his hand instead, the one he was holding, and he saw her not looking at the sheet, and something in his shoulders unlocked about a quarter of an inch." },
          { s: 'shinjiro', f: 'neutral', t: "...It's better. It doesn't look better. It's better. Last week I couldn't do twenty." }
        ] },
        { t: "Did you eat today?", notes: 3, then: [
          { n: "He looked up at her so fast she thought he'd hurt his neck. Then something went across his face that she'd never seen on it, not in a whole year of him, and it took her a second to place it: he'd been about to ask her the same thing, and she'd got there first." },
          { s: 'shinjiro', f: 'surprised', t: "...That's my line." },
          { s: 'solar', f: 'neutral', t: "Did you?" },
          { s: 'shinjiro', f: 'neutral', t: "Half the rice. All the soup. The fish here's a crime. Did *you*." }
        ] }
      ] },
      { n: "The made-up bed was between them and the window. She couldn't not look at it. White sheet, tight corners, the pillow plumped, the call button looped neatly over the rail. Nobody in it. The nurses had told her last week it would go to whoever came next. Nobody had come next." },
      { s: 'shinjiro', f: 'neutral', t: "They tried. Tuesday. Old guy with a hip. They wheeled him in, he looked at the bed, he said he wanted the corridor. Sat in the corridor for six hours in a wheelchair till they found him somewhere else." },
      { s: 'shinjiro', f: 'neutral', t: "He didn't say why. He didn't have to. Nobody on this ward sleeps before it anymore. You can feel them, at half eleven, lying there with their eyes open, waiting for twelve. Then they're coffins, all of them, and it's just me." },
      { n: "He reached over with the good hand and took hold of the corner of the made-up bed's blanket, and folded it back, and she saw what he wanted her to see." },
      { n: "Under the pillow, tucked in under the edge of it where the nurses wouldn't have looked when they made it up, there was a small tray. A hospital tray, the plastic kind. And on the tray a hospital teacup, the thick white kind with the green line round it, upside down. Waiting." },
      { s: 'shinjiro', f: 'neutral', t: "Wasn't there Friday. Was there Saturday morning. I asked. The nurses didn't do it. Night staff didn't do it. Nobody came on the ward after ten." },
      { s: 'shinjiro', f: 'neutral', t: "I left it. Felt like if I moved it, it'd be like moving a plate somebody set for a guest." },
      { ifRank: { mrsoka: 1 }, then: [
        { n: "Something in the back of Solar's neck went tight and stayed tight. A cup upside down on a tray by a pillow. She'd seen eight of them, in a row, in a house with no dust, in a corridor of beds made up for people nobody had named yet. She didn't say so. She didn't know how she'd have said it. She looked at the cup, and the cup sat there being a cup." }
      ], else: [
        { n: "Something in the back of Solar's neck went tight and stayed tight. It was only a cup. It was a cup on a tray, the way you'd leave one for someone who'd want tea when they woke up. It sat there being a cup, and she didn't want to touch it, and didn't, and couldn't have told anyone why." }
      ] },
      { choose: [
        { t: "(Put the blanket back over it.)", notes: 2, then: [
          { n: "She folded the blanket back over it, carefully, the corner tucked in the way it had been, so the bed looked made and empty again. He watched her do it and nodded, once, as if that were the right answer.", sfx: 'cloth' }
        ] },
        { t: "Tell Mitsuru.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Told Aki. Aki'll tell Mitsuru. Mitsuru'll write it on that board of hers in red and nobody'll know what it means. Same as everything else." }
        ] }
      ] },
      { ifEvent: 'eqx-knock', then: [
        { s: 'shinjiro', f: 'neutral', t: "On the full moon. Here too. Every door on this floor. One after another down the corridor, like somebody doing rounds." },
        { s: 'shinjiro', f: 'sad', t: "Mine said Shinji." },
        { n: "He said it to his hand. Nobody on the ward called him that. Nobody but one person in the world called him that, and that person had been across town on the floor of a dorm with his eyes red at the rims saying a dead girl's name back at a door." },
        { s: 'shinjiro', f: 'neutral', t: "Wasn't him. I knew it wasn't him. It was a good impression, though. Right down to the way he says it like he's about to tell me off." },
        { s: 'shinjiro', f: 'neutral', t: "...Didn't tell him. Don't you tell him either." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "I stay up for it. The red. Every night. Sit up in the bed with the light off and {_watch the door_}." },
        { s: 'shinjiro', f: 'neutral', t: "Don't look at me like that. Somebody on this ward should be awake when it comes. Last time nobody was, except me with my eyes shut. I'm not doing that twice." }
      ] },

      { place: 'Tatsumi Memorial Hospital · Roof', time: 'After School', bg: 'hospital-rooftop', soft: true },
      { n: "He took her up to the roof after. He wasn't supposed to. He walked the corridor to the fire stairs with his good hand on the rail and his bad one in his pocket, slow, not leaning on her, and she didn't offer, and he was glad she didn't, she could tell. The door at the top had a padlock on it and a sign about authorized personnel. The padlock was open. He said it had been open since the sixth. He said nobody had noticed. He said he'd been up here every afternoon since he could do the stairs.", sfx: 'steps-concrete' },
      { n: "It was windy on the roof. The bay laid out below them, gray-blue and wrinkled, and the monorail going over it, and far off, on its island, the school. The wind got into her uniform and his hospital shirt and flattened his hair back off his face, which he hated; she watched him push it out of his eyes with the bad hand and not quite manage." },
      { s: 'shinjiro', f: 'neutral', t: "Woke up there. At the rail. Six floors. Didn't climb. Didn't walk. Just there, on my feet, in the red, with my hand shut, and it was hot, like a stove. Like I'd been holding something that burned." }, // Dec 12 2026 (review) (prologue: he woke standing at the railing)
      { s: 'shinjiro', f: 'neutral', t: "Told her I'd come get her. That's the last thing I said, before. At home. In the other place." },
      { s: 'shinjiro', f: 'sad', t: "...And then you came up out of a hole on the other side of the bay and two other guys had you by the wrists. I was up here. Couldn't even get down the stairs." },
      { choose: [
        { t: "You got here. That's the coming to get me.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "That's a stretch." },
          { s: 'solar', f: 'happy', t: "You held on. You came through on it. Nobody else came all the way up the outside of a building." },
          { n: "He looked at her for a long moment with the wind in his face. Then he snorted, quietly, and looked away at the bay, and his ears had gone red, which could have been the wind." }
        ] },
        { t: "(Take his bad hand out of his pocket and hold it.)", notes: 3, then: [
          { n: "She took his hand out of his pocket. He let her, after a second in which she felt him decide to. It was warm, warmer than it should have been out here, and it didn't close on hers the way it would have last year; it lay in her palm with the fingers half curled, trying, and she felt them try, all four, a small stubborn pressure that came and went like a pulse." },
          { s: 'shinjiro', f: 'neutral', t: "...That's all it's got. That's the whole grip." },
          { s: 'solar', f: 'neutral', t: "It's enough." },
          { s: 'shinjiro', f: 'sad', t: "It's not. But thanks." }
        ] },
        { t: "Next time I'm pulled, you can be first in line.", notes: 1, then: [
          { s: 'shinjiro', f: 'neutral', t: "Don't get pulled." },
          { n: "He said it flat and fast, like slamming a drawer, and then didn't add anything, and didn't look at her, and she understood that it was the closest he was going to get to asking her for anything today." }
        ] }
      ] },
      { n: "They stood by the rail and didn't say anything for a while. The wind went round them. Down on the street someone's radio was playing something old, and a bus pulled in at the stop, and pulled out, and the whole ordinary afternoon went on under them as if nothing had ever knocked on anything." },
      { n: "Then he said, without looking at her, to the bay," },
      { s: 'shinjiro', f: 'neutral', t: "The kitchen downstairs. The staff one. There's a gas ring. The cook on lates is from Osaka, she lets me sit in there. Says I look like a man who's been away from a stove." },
      { s: 'shinjiro', f: 'neutral', t: "...Bring an egg. Next time. One egg." },
      { n: "He said it like it cost him money. Like it was the first thing he'd asked anybody for since February, and maybe since a long time before February, and she understood, standing on the roof in the wind, that it was. Not *come back*. Not *stay*. Not anything about her at all. One egg, for him, so he could find out what his hand could do with it." },
      { choose: [
        { t: "One egg. I'll bring it.", notes: 3, flag: 'eqx-shinji-egg', then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Good. Brown, if they've got it. Don't tell Aki. He'll bring a dozen and stand there watching." },
          { n: "The corner of his mouth went, very slightly, the way it went about four times a year, and he turned and went back to the stairs before she could see it finish." }
        ] },
        { t: "Two eggs. One for you, one for when you drop the first.", notes: 3, flag: 'eqx-shinji-egg', then: [
          { s: 'shinjiro', f: 'happy', t: "...Hah." },
          { n: "It was barely a sound. It was the first time she'd heard him laugh since he woke, and it came out of him short and rusty and surprised, like a door nobody had used in a long time, and he looked as if it had surprised him too." },
          { s: 'shinjiro', f: 'neutral', t: "Fine. Two. If I drop the first one you don't say anything." }
        ] }
      ] },

      { place: 'Iwatodai Dorm', time: 'Late Night', bg: 'solar-dormroom-night', soft: true },
      { n: "At twelve her phone buzzed on her chest. A dot. She lay in the dark with the red coming up through the window and her hand flat on the phone and waited for the hour to be over, the way she waited every night now.", sfx: 'beep' },
      { n: "At one it buzzed again. Not a dot." },
      { phone: [
        { from: 'shinjiro', t: "you eat" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "No question mark. He'd never in his life used one. She typed back *yes* and then, after a second, *did you*, and lay there with the phone on her chest until it buzzed again, a whole minute later, the slow hand." },
      { phone: [
        { from: 'shinjiro', t: "cup's still there" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "She didn't ask which cup. She didn't need to. She lay awake until the window went gray, thinking about a tray under a pillow on a bed nobody would sleep in, and somebody who'd come onto a locked ward in the night just to make it up nicely, and leave a cup turned down by the pillow, the way you'd leave one for a guest you were sure was coming." }
    ] },
    { after: '6/2', title: '3: by winter', place: 'Tatsumi Memorial Hospital · Treatment Room', time: 'After School', music: 'tender', scene: [
      { bg: 'hospital-treatment-room' },
      // BG: hospital-treatment-room stands in for the outpatient therapy room (parallel bars, a window onto the car park in rain).
      { n: "They'd let him out, but they hadn't let him go. Twice a week he went back up the hill to Tatsumi Memorial for what the leaflet called outpatient therapy and he called *the putty*, and twice a week somebody from the dorm went with him, which he said was ridiculous, and which he had stopped saying after the second week, when it had turned out the walk back down the hill was harder than the walk up." },
      { n: "Today it was her. Akihiko had asked, at the sink again, with his back to her again, and she'd said yes before he finished, and he'd looked so relieved she'd pretended not to see it." },
      { n: "The therapy room was on the ground floor at the back, a long bright room that smelled of rubber mats and the lemon stuff they cleaned them with, with parallel bars down the middle and a window onto the car park, where the rain was coming down on the cars in a fine steady sheet. The therapist with the cat lanyard had him at a table by the window with a bowl of dried beans and a pair of chopsticks." },
      { n: "Beans from the bowl to the cup. One at a time. With the right hand." },
      { s: 'shinjiro', f: 'neutral', t: "Don't say anything. This is the worst thing that's ever been done to me, and I've been in a coma." },
      { choose: [
        { t: "(Sit across from him. Count the beans going in.)", notes: 3, then: [
          { n: "She sat down across the table and counted. Not out loud this time. Just with her eyes, every bean that made it, and he could see her doing it, and every time one dropped and skittered off across the table his jaw went tight and his eyes flicked up at her and down again, and she didn't move her face at all, which was, she understood, the only kind of help he'd take." }
        ] },
        { t: "You're holding them like a pen.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "I'm holding them like a man who's got three fingers that listen and one that's on strike. You want to try?" },
          { s: 'solar', f: 'neutral', t: "No." },
          { s: 'shinjiro', f: 'happy', t: "...Smart." }
        ] }
      ] },
      { n: "Eleven beans in five minutes. The therapist wrote it down and said it was three more than last week, and he said it was three beans, and she said three beans was three beans, in the tone of a woman who'd had this exact conversation with a great many large angry men and had never once lost it.", sfx: 'scratch' },
      { n: "Then she took a sheet out of her folder and put it on the table in front of him, face up, with a pen on top." },
      { s: 'therapist', t: "New one. Summer's nearly done as far as your hand's concerned, so we look further. Same as before. You set the goal. I'm just the one with the clipboard." },
      { n: "*What do you want to be able to do by winter?*" },
      { s: 'therapist', t: "Friday. I don't need to read it. You need to have said it. Same deal as the first one." },
      { n: "She went to see to an old woman on the parallel bars. Shinjiro looked at the sheet. He didn't touch it. He looked at it the way he'd looked at Mrs. Oka's rice cakes on the counter in the dorm kitchen, close, and still, as if it might be made of something it shouldn't be." },
      { s: 'solar', f: 'neutral', t: "Did you ever turn the first one over?" },
      { s: 'shinjiro', f: 'neutral', t: "It's in my coat. I know what it says. I wrote it." },
      { s: 'shinjiro', f: 'neutral', t: "...Doesn't mean I've read it." },
      { n: "He folded the new one in half without writing anything on it and put it in the other pocket. Not the one with the first one in it. The other one. As if they shouldn't be kept together. As if they might talk." },

      { place: 'Tatsumi Memorial Hospital · Hill Road', time: 'Afternoon', bg: 'hospital-outside', soft: true },
      { n: "The walk down the hill was the hard part. The rain had eased to a drizzle and the pavement was slick with it, and he went down it the way he'd gone down the stairs on the day he left, carefully, all his weight on the left, his right hand in his coat pocket closed round the folded sheet as if it might try to get out.", sfx: 'cloth' },
      { n: "She didn't take his arm. She'd done that once in the first week and he'd gone so still and so polite that she'd let go at once and never tried again. She walked on his right side instead, close, and slow, and every so often their shoulders touched, and he didn't move away, and she understood that that was the arm." },
      { ifEvent: 'eqx-second-hill', then: [
        { s: 'shinjiro', f: 'neutral', t: "My hand went twice. On the rope. On the full moon." },
        { s: 'shinjiro', f: 'neutral', t: "First time I didn't say anything and nearly took the kid under me down with me. Second time I said it. *Hand's going.* Out loud. Like a radio." },
        { s: 'shinjiro', f: 'sad', t: "...Never said that kind of thing before. Never had to. Turns out it's not hard. It's just embarrassing. And it works." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "Mitsuru wants me on the rope by the full moon. Aki wants me on the rope yesterday. The doctor wants me on the rope next year." },
        { s: 'shinjiro', f: 'neutral', t: "Nobody's asked the hand." }
      ] },
      { choose: [
        { t: "What does the hand want?", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...To be left alone, mostly. And a pan." },
          { n: "He said it before he could stop himself, and heard it, and looked at the rain with the expression of a man who'd just let something out of a box he'd sat on for two months." }
        ] },
        { t: "(Walk a little closer on his right side.)", notes: 3, then: [
          { n: "She walked a little closer. Their shoulders stayed touching now, all the way down, through his coat and her sleeve, and he didn't say anything about it, and at the bottom of the hill, at the crossing, when the light was red, he leaned on her, just slightly, just for the length of the light, and then stood up straight again as it went green, as if it hadn't happened." }
        ] }
      ] },
      { ifFlag: 'eqx-shinji-egg', then: [
        { n: "In April she'd brought the egg to the staff kitchen, brown, as ordered, and the first one had gone on the floor, as she'd promised it would, and she'd said nothing, as she'd promised she wouldn't. The second had gone in the pan. It had taken him eleven minutes to crack it. He'd eaten it standing up, out of the pan, with the late cook from Osaka watching from the door with her arms folded and her eyes wet, and nobody had said anything about that either." }
      ] },

      { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen', soft: true },
      { n: "He went straight to the kitchen. He always went straight to the kitchen now, before his room, before his coat was off; it was where he took his coat off, over the back of the chair by the door, the one nearest the hall, which had become his chair the way chairs became people's in a house without anybody deciding." },
      { n: "Ken was at the table doing homework. He looked up when they came in and his whole face lit, and then he looked at Shinjiro's hand in his coat pocket and at the rain on his shoulders and the light in his face went careful, the way a child's does when it has learned too early to read a room.", sfx: 'drip' },
      { s: 'ken', f: 'happy', t: "How many beans?" },
      { s: 'shinjiro', f: 'neutral', t: "Eleven." },
      { s: 'ken', f: 'happy', t: "{^That's three more than last week!^}" },
      { s: 'shinjiro', f: 'neutral', t: "...Why does everybody know about the beans." },
      { ifEvent: 'eqx-last-grain', then: [
        { n: "There was a plate at Ken's elbow with two slices of toast on it, burnt black at the edges, cut into triangles. Ken hadn't eaten anything soft since the river street. Not rice, not bread unless it had been made hard first, not the omelet Fuuka tried on the second morning, which he'd pushed away so politely it had made her cry. Shinjiro burnt him toast. Every afternoon, every morning, on purpose, black at the edges, and put it down beside him without saying anything, and Ken ate all of it, every time, crusts and all, and that was all either of them had ever said about it." }
      ] },
      { n: "The tin was on the counter by the rice cooker. Cranes. The dent. Shinjiro took the lid off it without looking at it, the way you'd check a smoke alarm, and counted, and put the lid back on." },
      { s: 'shinjiro', f: 'neutral', t: "Twelve. Was fourteen Monday." },
      { s: 'solar', f: 'surprised', t: "You count them?" },
      { s: 'shinjiro', f: 'neutral', t: "Somebody should." },
      { n: "He got the eggs out. Three, brown. The square pan, the one for rolled omelets, which nobody but him had ever known what to do with. The bowl, the chopsticks, the little bottle of mirin from the back of the cupboard where he'd hidden it from Junpei last year and found it again, exactly where he'd left it, a year and a world and a coma later." },
      { s: 'shinjiro', f: 'neutral', t: "Sit. You're eating. Don't argue, you didn't have lunch, I watched you not have it." },
      { choose: [
        { t: "(Sit. Let him cook.)", notes: 2, then: [
          { n: "She sat at the table by Ken and let him cook, and watched him do it, which was its own kind of meal: the slow left hand and the stubborn right, the eggs cracked one-handed on the edge of the bowl with a click and a twist he'd never lost, the chopsticks going round, the hiss of the pan, the long patient business of rolling, folding, pouring again, rolling. The right hand dropped the chopsticks twice. He picked them up twice without looking round.", sfx: 'crack' }
        ] },
        { t: "(Get up. Hold the pan handle steady for him.)", notes: 3, flag: 'eqx-shinji-pan', then: [
          { n: "She got up and stood beside him at the stove and put her hand on the pan handle, just over his, where his right hand was holding it with three fingers and the fourth on strike, and he stiffened, and didn't take his hand away, and didn't tell her to sit down." },
          { n: "They rolled it together. His hand under hers on the handle, hers steadying it, his left doing the chopsticks, and the pan tilted when he needed it tilted, because she could feel in the back of his hand when he needed it before he did, and he could feel her feel it, and neither of them looked at the other for the whole length of the omelet." },
          { s: 'shinjiro', f: 'neutral', t: "...You're not bad at this." },
          { s: 'solar', f: 'happy', t: "You taught me." },
          { s: 'shinjiro', f: 'sad', t: "I taught you to cut onions. {.This I never showed anybody.}." }
        ] }
      ] },
      { n: "He put it in front of her on a plate, cut into thick yellow slices, steaming, sweet with the mirin, the edges just brown. He put the second plate in front of Ken. He didn't make one for himself. He leaned on the counter with his arms folded and watched her eat, and she ate all of it, because she knew she was being watched for exactly that, and when the plate was empty something in his shoulders let go." },
      { s: 'shinjiro', f: 'neutral', t: "Good." },
      { n: "Ken took his plate to the sink and went upstairs with his homework, very loudly, on purpose, closing two doors on the way, which was the most tactful thing Solar had ever seen a child do, and the kitchen was quiet except for the rain on the window and the tick of the gas ring cooling." },
      { n: "Shinjiro took the folded sheet out of his coat pocket. The new one, not the old one. He opened it out flat on the counter between them with his bad hand and smoothed it with the side of his fist and put the pen on it." },
      { n: "*What do you want to be able to do by winter?*" },
      { s: 'shinjiro', f: 'neutral', t: "...You do it." },
      { s: 'solar', f: 'neutral', t: "Do what?" },
      { s: 'shinjiro', f: 'neutral', t: "Fill it in. Write something. Whatever you want. She said I don't have to look at it. I'll hand it in. I'll do whatever it says." },
      { n: "He said it to the sheet. He said it fast and flat, the way he'd said *bring an egg* on the roof in April, as if it were costing him money, and she understood that it was the second thing he'd asked anybody for in a very long time, and that it wasn't for him. It was the opposite. He was asking her to want something for him so he wouldn't have to." },
      { s: 'shinjiro', f: 'sad', t: "I'm no good at that question. I never was. Nobody ever asked it and I never thought there'd be a winter to ask it about. You're good at it. You want things for people all the time. Just do one for me." },
      { n: "The pen lay on the paper between them. The gas ring ticked. Outside, the rain had picked up again and was running down the window in long bent lines, and the lamp over the counter made a warm circle with the two of them inside it and the sheet in the middle, white, empty, waiting, like a plate set for somebody who hadn't come yet.", sfx: 'tick' },
      // CG: eqx-by-winter — a dorm kitchen at evening in the rain, a tall young man in a long coat leaning on a counter, a blank form and a pen lying between him and a girl under a single warm lamp, an empty omelet pan on the stove behind them.
      { cg: 'eqx-by-winter' },
      { choose: [
        { t: "(Write it for him. *Be here next summer.*)", notes: 3, tally: { cakes: 1, 'asks.shinjiro': 'yes' }, then: [
          { n: "She picked up the pen and wrote it, in the neat print she used for forms, so the therapist could read it. *Be here next summer.* She turned the sheet round so it faced him." },
          { n: "He looked at it for a long time. He didn't say anything. Then he folded it once, carefully, along the line it already had, and put it back in his pocket, the other pocket, not the one with the first sheet, and kept his hand on it." },
          { s: 'shinjiro', f: 'neutral', t: "...Fine. That's what I'm doing, then." },
          { s: 'shinjiro', f: 'happy', t: "Easy. Somebody else decides. I should've tried that years ago." },
          { n: "He said it lightly. It was the lightest she'd ever heard him sound. He turned round to the sink and ran the water over the pan and stood there with his back to her and his shoulders down, easy, a man with one less thing to carry, and she sat at the table and watched him and felt, for no reason she could name, as if she'd just signed something for somebody who couldn't read." }
        ] },
        { t: "No. I'm not doing your homework.", notes: 2, tally: { 'asks.shinjiro': 'no' }, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Right." },
          { n: "He folded the sheet up again, blank, and put it back in his pocket, and turned to the sink, and ran the water hard over the pan, harder than it needed, and she watched the back of his neck go red." },
          { s: 'shinjiro', f: 'neutral', t: "Forget it. Stupid thing to ask. I'll put *hold a cup*. She'll like that. It's measurable." },
          { n: "He didn't look round for a long time. When he did, he'd put it away, whatever it had been, the way he put everything away, and he asked her if she wanted tea in a perfectly ordinary voice, and it was worse than if he'd shouted." }
        ] },
        { t: "It's yours. Whatever you put, it's yours. I'll stand here while you write it.", notes: 2, tally: { choose: 1, 'asks.shinjiro': 'choose' }, then: [
          { s: 'shinjiro', f: 'neutral', t: "...That's not what I asked." },
          { s: 'solar', f: 'neutral', t: "I know." },
          { n: "He stared at her. For a second she thought he'd walk out. His jaw went, and his good hand closed on the edge of the counter, and he looked at the sheet as if it had insulted him personally, and then, with an enormous slow bad-tempered sigh that seemed to come up from his boots, he picked up the pen. With the right hand.", sfx: 'scratch' },
          { n: "It took him twenty minutes. He held the pen in his fist like a child and his arm shook from the shoulder and he swore under his breath at every letter and twice threw the pen down and twice picked it up, and she stood at the counter beside him the whole time and didn't help and didn't look, and the omelet pan went cold on the stove, and the rain went on, and Ken came down once and saw them and went back up without a sound." },
          { n: "When he'd finished he turned the sheet face down on the counter without letting her see it, and sat down hard in his chair by the door, and put his face in his good hand." },
          { s: 'shinjiro', f: 'sad', t: "...That was worse than the beans." },
          { s: 'shinjiro', f: 'neutral', t: "Don't look at it. I'm not ready for anybody to have looked at it. Including me." }
        ] }
      ] },
      { cg: null },
      { n: "She stayed till Junpei came in, loudly, wanting dinner, and Shinjiro got up and started making it without a word, left-handed, and she set the table for him, all the way round, a place for everyone, and he watched her do it and said nothing, and when she put the last plate down at the chair by the door, his chair, he reached over and moved it one place in, away from the hall, toward hers." }, // Dec 13 2026 (Kat's answers) (head count loosened)
      { choose: [
        { t: "(Stop him by the sink. Kiss him, quickly, before Junpei turns round.)", notes: 3, flag: 'eqx-shinji-sink-kiss', then: [
          { n: "She caught his coat sleeve by the sink with Junpei's back to them, rummaging in the fridge and narrating it, and pulled him down the four inches it took and kissed him, quick, at the corner of his mouth, and let go." },
          { n: "He stood there with a ladle in his good hand and looked at her as if she'd done something to his stove. Then his ears went, and his neck, and he turned back to the pot, and stirred it much harder than it needed, and the corner of his mouth went, the way it went about four times a year, and didn't come back down for the whole of dinner." },
          { s: 'shinjiro', f: 'neutral', t: "...You eat. Then go away. Before I burn this." }
        ] },
        { t: "(Sit in the chair beside his. Leave the one by the door empty.)", notes: 2, then: [
          { n: "She sat in the chair beside his, and the one by the door stayed empty all through dinner, and every time somebody went to sit in it he looked up, and they changed their minds, and nobody knew why, and nobody asked." }
        ] }
      ] },
      { n: "At one, after the red had come and gone, her phone buzzed on her chest.", sfx: 'beep' },
      { phone: [
        { from: 'shinjiro', t: "you ate" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "No question mark. For once it wasn't a question at all. She'd eaten. He'd watched her do it. He was just telling her, at one in the morning, in case she'd forgotten, the way you'd tell someone the door was locked." }
    ] },
    { after: '6/16', title: '4: nineteen', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen' },
      { n: "The rain had been coming down for nine days. Not hard. Just steadily, the way it did in June, a gray fine rain that didn't so much fall as hang, so that the kitchen window was never quite wet and never quite dry and the whole dorm smelled of towels that wouldn't finish drying on the radiators. Somebody's sneakers were stuffed with newspaper by the back door. The rice cooker had fogged up its own lid." },
      { n: "He was at the table by the door, in his chair, with a pencil in his right hand and the back of a takeout menu flat under his left, writing a list. Slowly. She could see the letters from the doorway, big and leaning and gone over twice where the pencil had skidded, a column of them running down the white side of the menu and turning the corner onto the printed side, over the photographs of the set lunches." },
      { s: 'shinjiro', f: 'neutral', t: "Nineteen people. Twenty-one on a Sunday, the guesthouse lot come up. Every one of 'em eats like they've been locked in a cupboard." },
      { s: 'shinjiro', f: 'neutral', t: "...Supermarket closes at ten. Need hands. Two of 'em. Working ones." },
      { n: "He didn't look up when he said it. He said it to the list, the way he'd said *bring an egg* to the bay, and pressed so hard on the last word that the pencil lead snapped, and he looked at the broken end with the expression of a man who'd been personally insulted by graphite." },
      { choose: [
        { t: "I've got two. Let's go.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Get a coat. The good umbrella's Aki's. Take it, he won't notice till Thursday." }
        ] },
        { t: "You asked. Out loud. I want that noted.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Don't. You sound like Aki." },
          { s: 'shinjiro', f: 'neutral', t: "...It's groceries. It's not asking. It's logistics." }
        ] },
        { t: "(Sharpen the pencil for him while he gets his coat.)", notes: 3, then: [
          { n: "She took the pencil out of his hand and sharpened it over the bin with the little plastic sharpener from the drawer, which had been Fuuka's last year and was everybody's now, and gave it back with a point on it you could have stitched with. He looked at the point. He looked at her." },
          { s: 'shinjiro', f: 'neutral', t: "...You do that for everybody?" },
          { s: 'solar', f: 'happy', t: "Just people with lists." }
        ] }
      ] },
      { ifChoice: { 'asks.shinjiro': 'yes' }, then: [
        { n: "He got up. On the way past the counter he patted the pocket of his coat, the right one, where the winter sheet lived, folded in four with her handwriting on the inside of it, and he did it without looking, the way you'd pat for your keys." },
        { s: 'shinjiro', f: 'happy', t: "Sheet says I'm here next summer. So I gotta feed you lot till then. Easy." },
        { n: "He said it lightly. He'd said everything lightly since that night. He'd gone up and down the stairs lightly and carried Ken's schoolbag lightly and stood at the stove at six in the morning lightly, and Solar watched him go out into the hall to get his boots on, and thought that she'd never once seen him move like a man with nothing in his pockets, and that she didn't like it as much as she'd have guessed." } // Dec 12 2026 (review) (she has known him a year, not two)
      ] },
      { ifChoice: { 'asks.shinjiro': 'no' }, then: [
        { n: "He got up. On the way past the counter he picked up a mug from the drying rack with his right hand, a full one, somebody's cold tea, and held it out level in front of him for three seconds without spilling, and put it down again, and didn't look at her while he did it.", sfx: 'clink' },
        { s: 'shinjiro', f: 'neutral', t: "*Hold a cup.* Handed it in Friday. She gave me a gold star. An actual sticker. I'm nineteen." },
        { n: "He said it flat, like a weather report. It had been a week. Neither of them had said anything about the kitchen since, and the mug sat on the counter between them being a mug, and he went out to find his boots." }
      ] },
      { ifChoice: { 'asks.shinjiro': 'choose' }, then: [
        { n: "He got up. On the way past the counter his hand went to the right pocket of his coat, the one with the winter sheet in it, folded small, still face in, the twenty minutes of it, and stopped there for a second, flat, the way you'd put a hand over somebody's mouth who was about to say something in company." },
        { n: "He didn't say anything about it. He hadn't since. She didn't know what was on it, and he didn't know she didn't mind, and they went out to the hall to find their shoes like two people carrying something between them they'd agreed not to look down at." }
      ] },

      { place: 'Iwatodai · Supermarket', time: 'Evening', bg: 'iwatodai-supermarket', soft: true },
      { n: "The supermarket on the strip at eight at night in the rain was a box of white light with the windows steamed, and the doors sighed open for them and let out a breath of cold air and frying oil from the deli counter, and the music overhead was the same song it had been playing last year, a cheerful jingle about tofu that nobody had ever heard all the way through." },
      { n: "He knew it the way he knew a kitchen. He went round it without a basket, she carried the basket, and he took things off the shelves without seeming to look at them and put them in it without asking: onions, a whole net, potatoes, carrots, the cheap pork, the good soy sauce and not the other one. He turned tomatoes over in his bad hand, testing them with the three fingers that listened, and put two back, and she didn't know what he'd felt in them that she couldn't see, and didn't ask." },
      { n: "At the rice he stopped. Ten-kilo sacks, stacked on a pallet. He looked at them the way Akihiko looked at a heavy bag on a day the doctor had said no." },
      { s: 'shinjiro', f: 'neutral', t: "...Used to carry two of those. One each shoulder. From here to the dorm without putting 'em down. Mitsuru timed me once. Don't remember why." },
      { choose: [
        { t: "(Take one off the stack before he can try.)", notes: 2, then: [
          { n: "She hauled one off the top and dropped it into the cart with a thud that made the whole cart roll a foot, and he watched it go, and his jaw did the thing it did, and then he let out a breath through his nose that might, in a better light, have been a laugh.", sfx: 'thud' },
          { s: 'shinjiro', f: 'neutral', t: "...Left shoulder on the way back. I'm not having you carry rice up the hill. Ken'll never let me hear the end of it." }
        ] },
        { t: "Try the left. Just the left.", notes: 3, then: [
          { n: "He looked at her. Then he bent and got his left arm under a sack and stood up with it in one movement, onto his shoulder, easy, and held it there, and for one second he was the boy from the alley last year again, big and sure and leaning on nothing, and she saw him feel it, and saw him not let his face say so." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. That one still works." }
        ] }
      ] },

      { n: "At the end of the tea aisle there was an old man with a cane." },
      { n: "She didn't know him. Shinjiro did; she felt him know him, a hitch in his stride beside her. A small man in a cardigan buttoned wrong, a hospital bracelet still on his wrist that nobody had cut off, a basket on his arm with a single box of green tea in it. The old man with the hip, from the ward in April, who'd sat in a wheelchair in the corridor for six hours sooner than sleep in the bed by the window. He was standing up now. He looked well. He looked, if anything, a little too well, pink in the cheeks, his cardigan tight over a stomach that she didn't remember." },
      { s: 'shinjiro', f: 'neutral', t: "...Kuroda-san." },
      { n: "The old man looked at him for a moment as if he couldn't place him, and then could, and smiled, wide, the smile of a man who'd been somewhere nice." },
      { s: 'kuroda', t: "The big lad from the window bed! {^On your feet.^} Look at that. They said you'd never." },
      { s: 'kuroda', t: "I'm only in for tea. Don't need much else these days. There's a widow on the river side does supper for anybody who turns up, you'll have heard. Lovely house. Old. She took one look at me in the rain on Tuesday and said, *stay till the rain stops, grandfather*. And it's June, isn't it. It hasn't stopped." },
      { n: "He laughed. It was a good laugh, a warm one, the laugh of a man who'd been fed. Shinjiro didn't laugh. He'd gone still beside her, the cart handle in his left hand, the way he'd gone still in the kitchen on the day of the discharge with a rice cake between two fingers." },
      { s: 'kuroda', t: "I've been every night since. Wouldn't miss it. She keeps a cup for me. You know the way they do, for a guest. Upside down by the plate, so the dust won't get in." },
      // CG: eqx-tea-aisle — a brightly lit Japanese supermarket aisle at night in the rain, a small old man in a wrongly buttoned cardigan smiling with a single box of tea in his basket, a tall young man in a long coat gone very still behind a cart with a rice sack in it.
      { cg: 'eqx-tea-aisle' },
      { choose: [
        { t: "Kuroda-san. Eat at home tonight.", notes: 3, flag: 'eqx-shinji-kuroda-warned', then: [
          { s: 'kuroda', t: "Home? Ha. It's not a home, love, it's a room. A room with a kettle in it and a picture of my wife. She doesn't cook." },
          { s: 'kuroda', t: "...You're a kind girl. Both of you are kind. Don't look like that. I'm only having my supper." },
          { n: "He patted her arm, twice, and went off toward the tills with his tea, leaning on the cane, not hurrying. At the door he stopped and looked out at the rain and smiled at it, as if it were doing him a favor." }
        ] },
        { t: "Is the food good?", notes: 1, then: [
          { s: 'kuroda', t: "Good? It's the best I've had in my life. And I was married forty years to a woman who could cook." },
          { s: 'kuroda', t: "...Funny. I can't say what any of it was. I go home and I couldn't tell you. Just that it was good, and there was more." },
          { n: "He went off toward the tills with his tea, leaning on the cane, humming something under his breath, a slow tune, three notes going down and two coming back, that Solar knew from somewhere and couldn't place, and didn't want to." }
        ] },
        { t: "(Look at Shinjiro.)", notes: 2, then: [
          { n: "She looked at him. He wasn't looking at the old man. He was looking at the box of tea in the basket, at the bracelet on the thin wrist, at the cardigan buttoned wrong, the way he'd looked at the made-up bed on the ward for seven weeks, and he said, very quietly, not to her," },
          { s: 'shinjiro', f: 'neutral', t: "...Eat at home, old man." },
          { s: 'kuroda', t: "Eh? Speak up, lad, I'm deaf on that side." },
          { s: 'shinjiro', f: 'neutral', t: "Nothing. Mind the step out. It's wet." }
        ] }
      ] },
      { cg: null },
      { n: "When he'd gone Shinjiro stood in the aisle for a long moment with the cart. Then he took a second box of the same tea off the shelf, the same brand, and looked at it, and put it back, very precisely, so the label faced front like the others." },
      { s: 'shinjiro', f: 'neutral', t: "...He wouldn't take the bed. In April. Sat in a corridor six hours sooner than lie down by that window. Smartest man on the ward." },
      { s: 'shinjiro', f: 'sad', t: "And now he's walking to her house every night in the rain. Because she asked nice." },

      { place: 'Iwatodai Strip · Ironmonger', time: 'Evening', bg: 'iwatodai-strip-rain', soft: true },
      { n: "They came out with four bags and the rice. The strip was all wet light, the neon from the ramen place and the pharmacy lying in long smeared colors on the pavement, umbrellas going past at the height of her eyes. Three doors down from the supermarket there was an ironmonger's she'd never once been into, a narrow shop with a shutter half down and the window still lit, pots and kettles and garden shears and a single cast-iron frying pan on a stand at the front, black, heavy, with a wooden handle gone dark from somebody's hand before it was ever on sale." },
      { n: "He stopped in front of it. He had the rice on his left shoulder and two of the bags in his left hand, and the right in his coat pocket, and he stood in the rain in front of the lit window and looked at the pan the way she'd seen people look at a boat, or a car, or a house on a hill, not like they wanted it, exactly. Like they were checking it was still there." },
      { s: 'shinjiro', f: 'neutral', t: "...That's a good pan. Cast. Old stock. You season one of those right, it'll outlive you." },
      { n: "He didn't go in. He didn't move. The price was on a little card at its foot in a careful hand, and it was a lot, more than a week of his clinic money, and the pan was heavier than anything his right hand had lifted since February, and he knew both of those things, and stood there anyway, with the rain running off the edge of the awning onto his shoulder." },
      { choose: [
        { t: "(Go in and buy it. Don't ask.)", notes: 3, flag: 'eqx-shinji-iron-pan', then: [
          { n: "She put her bags down at his feet, in the dry, and went in under the shutter before he could say anything, and he said something anyway, her name, sharp, and she pretended she was deaf on that side. The old woman behind the counter wrapped the pan in newspaper and string with the slowness of somebody who'd been wrapping pans in that shop since before the war, and Solar paid, and came out, and held it out to him in both hands, wrapped, like a baby somebody was handing over at a door." },
          { s: 'shinjiro', f: 'neutral', t: "...That's money. That's a lot of money. That's not yours to spend on—" },
          { s: 'solar', f: 'serious', t: "It's mine. I spent it." },
          { n: "He looked at the pan for a long time, in its newspaper. He didn't take it. He couldn't have, with the rice and the bags; he had no hand free but the bad one. So she put it in the crook of his left arm on top of the bags, where it lay heavy against his chest, and he stood there holding all of it, and the corner of his mouth went, and came back, and went." },
          { s: 'shinjiro', f: 'neutral', t: "...Can't lift it. You know that. Can't lift it with the right." },
          { s: 'solar', f: 'serious', t: "Not yet." },
          { n: "He didn't answer that. He just stood with it against his chest in the rain, as if something might try to take it off him." } // Dec 12 2026 (review) (Ken's head in his coat is 9/23; rank 4 plays from 6/16)
        ] },
        { t: "You want it.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Wanting's not the same as anything. You can want a lot of stuff. Doesn't mean you get to have it." },
          { s: 'solar', f: 'serious', t: "That's not what I said. I said you want it." },
          { n: "He looked at her sideways, under the wet edge of his hair. For a second she thought he'd tell her to drop it. Then he looked back at the pan." },
          { s: 'shinjiro', f: 'sad', t: "...Yeah. Okay. {_I want it._} There. Happy." },
          { s: 'shinjiro', f: 'neutral', t: "Felt stupid saying it. Felt stupid all the way down. Don't know how you lot do it every day." }
        ] },
        { t: "(Pretend you didn't see him stop.)", notes: 1, then: [
          { n: "She walked on a few steps, slowly, looking at the rain, and let him stand there, and after a minute she heard his boots behind her on the wet pavement, and he caught her up, and didn't look back at the shop, and didn't say anything about it, and neither did she, and the pan stayed in the window, black and heavy and lit, all the way down the strip behind them." }
        ] }
      ] },

      { place: 'Iwatodai Strip · Under an Awning', time: 'Evening', bg: 'iwatodai-strip-rain', soft: true },
      { n: "Halfway back the rain stopped hanging and came down properly, all at once, the way it did in June when it got bored of being polite, and they ran the last twenty meters to the awning of a shuttered bakery and stood under it with the bags at their feet, the water coming off the edge of the canvas in a sheet a hand's width from their faces, loud as applause.", sfx: 'run-concrete' },
      { n: "She knew it before she'd thought it. Not this awning; another one. A year ago, near enough, the back alley behind the station, a man in a long coat who'd stood under an awning in the rain with her and not said anything for most of an hour, because he didn't know how to say the thing he'd come out to say, which was, it turned out, *thanks*. She looked at him. He was looking at the rain coming off the edge of the canvas, and she watched him find it too, the same afternoon, from the other side." }, // Dec 12 2026 (review) (last year's awning was late June)
      { s: 'shinjiro', f: 'neutral', t: "...Always rains on us. You notice that?" },
      { ifEvent: 'eqx-second-hill', then: [
        { n: "He shifted the rice on his shoulder. His right hand had come out of his pocket and was holding the strap of one of the bags at his feet, and opening, and closing round it, the way he did when he was thinking about something he'd rather not." },
        { s: 'shinjiro', f: 'neutral', t: "On the rope. The full moon. Went twice. I told you. I said it out loud." },
        { s: 'shinjiro', f: 'serious', t: "...What I didn't tell you is what I was thinking, the second time. Hanging there by the left, with the kid under me. I was thinking, *if it goes again I'll let go first*. So I don't take him down with me. Worked it all out. Which way to fall. How to kick off the wall so I'd miss him." },
        { s: 'shinjiro', f: 'neutral', t: "Like it was nothing. Like doing the sums for a recipe." }
      ], else: [
        { n: "He shifted the rice on his shoulder. His right hand had come out of his pocket and was holding the strap of one of the bags at his feet, and opening, and closing round it, the way he did when he was thinking about something he'd rather not." },
        { s: 'shinjiro', f: 'neutral', t: "Mitsuru's got me on the rope next full moon. I practice. Nights. Putty in the dark, two hundred squeezes, then the bed rail, hanging off it by the bad hand till it gives." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'shinjiro', f: 'serious', t: "...Worked out which way I'd fall. If it went. Which wall to kick off so I'd miss whoever's under me. Did the sums in my head lying there. Like it was nothing. Like a recipe." }
      ] },
      { choose: [
        { t: "Don't do the sums for letting go. Do the sums for holding on.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Those don't add up the same." },
          { s: 'solar', f: 'serious', t: "Then do them till they do." },
          { n: "He looked at her for a long moment in the noise of the rain. Then he looked down at his right hand on the bag strap, and closed it, and kept it closed, the knuckles going pale, as if trying out the shape of something." }
        ] },
        { t: "(Take his right hand off the strap and hold it.)", notes: 3, then: [
          { n: "She took it. The fingers were cold from the bag and the rain, and they didn't close on hers at once; they lay there, and then, one by one, the slow ones last, they did, the whole hand, round hers, and held on. Not hard. Steady. Steadier than on the roof in April. She could feel the difference in her own bones." },
          { s: 'shinjiro', f: 'neutral', t: "...Better, right? It's better." },
          { s: 'solar', f: 'happy', t: "It's a lot better." },
          { s: 'shinjiro', f: 'sad', t: "Still not enough to hold a person. Not a whole person. Not yet." }
        ] },
        { t: "You'd have let go to save him. That's the problem. You'd do it without thinking.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Yeah. Done it before." },
          { n: "He said it simply, the way you'd say you'd been to a place. She knew which place. So did he. Neither of them said the name of the night, or the street, or what he'd stepped in front of, a year and a world ago, with his coat open." },
          { s: 'shinjiro', f: 'neutral', t: "...Didn't think about it then either. Turned out all right. For the kid." }
        ] }
      ] },
      { ifFlag: 'eqx-shinji-sink-kiss', then: [
        { n: "The rain came down. A man ran past with a newspaper over his head and didn't look at them. Shinjiro turned his head and looked at her, close, under the awning, the way he'd looked at her by the sink with the ladle in his hand, as if she'd done something to his stove, and she saw him remember it, and saw his ears start to go." }
      ] },
      { choose: [
        { t: "(Kiss him. Properly this time.)", notes: 3, flag: 'eqx-shinji-awning-kiss', then: [
          { n: "She went up on her toes and kissed him, and it wasn't the corner of his mouth this time, and it wasn't quick. He went absolutely still. Then the rice sack slid off his shoulder and landed on the bags with a thump that must have flattened the bread, and he didn't look down at it, and his left hand came up and held the back of her head, carefully, the way he'd hold an egg, and his right came up too, slower, and found her waist through her wet uniform, and held on there with all four fingers and the thumb, and didn't shake.", sfx: 'thud' },
          { n: "It went on for a while. The rain didn't care. When he pulled back his forehead stayed against hers, and he breathed out, long, as if he'd been underwater, and his hair was dripping onto her face." },
          { s: 'shinjiro', f: 'flustered', t: "...Flattened the bread." },
          { s: 'solar', f: 'happy', t: "I'll buy more bread." },
          { s: 'shinjiro', f: 'neutral', t: "Don't spend money on me. I mean it. Don't." },
          { n: "He didn't let go of her waist while he said it. She noticed. He noticed her noticing, and went redder, and bent and picked up the rice with his left arm, and looked out at the rain with the expression of a man who'd lost an argument with himself and wasn't sorry." }
        ] },
        { t: "(Lean on his good side and wait out the rain.)", notes: 2, then: [
          { n: "She leaned on his left side, her shoulder against his arm, and he let her, and after a while he shifted the rice to the other shoulder, the bad one, so she could lean properly, and held it there with his jaw set the whole time, and she knew it hurt, and he didn't let her move, and they stood like that till the rain went back to hanging." }
        ] },
        { t: "(Hold the bag handles up so his bad hand can grip something.)", notes: 2, then: [
          { n: "She picked up the bag he'd been holding and held the handles out to him, and he looked at them, and at her, and took them in his right hand, and they stood there in the noise with him holding the shopping and her holding the other side of the same handles, like two people carrying a stretcher, and neither of them let go of it till the rain eased." }
        ] }
      ] },

      { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', soft: true },
      { n: "He made curry. For nineteen, in the big pot, the one that took two people to lift full, and he let her do the onions, which was the job he'd taught her last year, and stood at her shoulder while she did them, close, not touching, watching her hands." },
      { s: 'shinjiro', f: 'neutral', t: "Thinner. Thinner than that. Long. Let 'em go gold, not brown. Brown's bitter. You want the sweet out of 'em, you have to wait for it. That's the whole trick. Nobody waits." },
      { n: "He told her everything. That was the strange thing. He'd never told anybody anything about how he cooked, he'd stood at a stove for two years with his back to the room like the room had no business knowing. Now he told her when to put the meat in and why, and how much water by the second knuckle, and the apple, grated, a whole one, and the square of dark chocolate at the end that nobody would ever guess, and the spoon of instant coffee, and how long to leave it off the heat before anyone was allowed near it." },
      { s: 'shinjiro', f: 'neutral', t: "Write it down. The chocolate and the coffee. You'll forget the coffee." },
      { s: 'solar', f: 'neutral', t: "Why do I need it written down? You make it." },
      { s: 'shinjiro', f: 'neutral', t: "...{.If I'm not around.}. Somebody should know how it goes. Nineteen people. Somebody's got to." },
      { n: "He said it to the pot. He said it the way he'd said *I'm not being sad, I'm counting*, in April, on the ward, and stirred, and didn't look up, and the curry went round and round in the big pot, dark and slow." },
      { choose: [
        { t: "You'll be around.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Sure. Write it down anyway." },
          { n: "She wrote it down. On the back of his list, under the onions and the pork and the tea he hadn't bought, in her neat print, *coffee*, underlined. He watched her underline it. He didn't say anything else.", sfx: 'scratch' }
        ] },
        { t: "(Write it down. Then write *ask Shinjiro* under it.)", notes: 3, then: [
          { n: "She wrote it on the back of his list, the whole thing, in her neat print, and at the bottom, under *one spoon instant coffee*, she wrote *if in doubt, ask Shinjiro*, and turned it round so he could read it." },
          { n: "He read it. He read it again. Then he took the pencil out of her hand, the one she'd sharpened, and with his right hand, slowly, leaning, he crossed out *if in doubt* and left the rest." },
          { s: 'shinjiro', f: 'neutral', t: "...There. Ask either way." }
        ] },
        { t: "Then teach me slower. So it takes years.", notes: 3, then: [
          { n: "He stopped stirring. For a second the spoon just stood in the pot. Then the corner of his mouth went, and stayed, and he started stirring again, slower, much slower, so slow it was nearly a joke." },
          { s: 'shinjiro', f: 'happy', t: "...Smart. You're getting smart. I don't like it." }
        ] }
      ] },
      { ifEvent: 'eqx-last-grain', then: [
        { n: "Ken came down at the smell, the way everyone did. He looked in the pot, carefully, and Shinjiro, without turning round, said *it's got chunks, it's not soft, you can have it*, and Ken let out a breath and sat at the table, and Shinjiro put a plate of black toast beside his curry anyway, in case, and Ken ate both, and nobody said anything about that either." }
      ], else: [
        { n: "Ken came down at the smell, the way everyone did, and stood at Shinjiro's elbow looking into the pot with such naked longing that Shinjiro gave him the spoon to taste without being asked, and Ken burned his tongue and said it was the best thing he'd ever had, and Shinjiro said he said that every time, and Ken said it was true every time." }
      ] },
      { n: "The tin was on the counter by the rice cooker. Cranes, the dent in the lid. He took the lid off without looking, the way you'd check the gas, and counted, and put it back." },
      { s: 'shinjiro', f: 'neutral', t: "Nine. Was twelve Friday. Somebody likes 'em." },
      { n: "He didn't say who. He didn't say anything about the old man in the tea aisle, or the cup upside down by the plate. He stood with his hand flat on the lid of the tin a second longer than he needed to, and then took his hand off it and wiped it on his apron, and called up the stairs that it was ready, and the whole house came down at once like water." }, // Dec 13 2026 (Kat's answers) (head count loosened)
      { place: 'Iwatodai Dorm', time: 'Late Night', bg: 'solar-dormroom-night', soft: true },
      { n: "At twelve, a dot. At one, after the red, with the rain still going on the window, which it had done all hour without touching the glass, hanging there in the air like beads on threads, the phone buzzed again on her chest.", sfx: 'beep' },
      { ifFlag: 'eqx-shinji-iron-pan', then: [
        { phone: [
          { from: 'shinjiro', t: "seasoned it" },
          { from: 'shinjiro', t: "three coats. oil and the oven. dont touch it for a week" },
          { from: 'shinjiro', t: "its heavy" }
        ], contact: 'Shinjiro Aragaki' },
        { n: "She lay in the dark and read it four times. *It's heavy.* No question mark, no anything. Just a fact, sent at one in the morning by a man who'd been standing in a dark kitchen with an oven on, holding something he couldn't lift yet, to find out exactly how far off he was." }
      ], else: [
        { phone: [
          { from: 'shinjiro', t: "you ate" },
          { from: 'shinjiro', t: "old man wasnt at the window bed. he was at hers" }
        ], contact: 'Shinjiro Aragaki' },
        { n: "She read it four times in the dark. She didn't answer. She didn't know what you'd answer to that. She put the phone face down on her chest and lay listening to the rain hang outside the glass, not falling, and thought about a cup by a plate, turned down, so the dust wouldn't get in." }
      ] }
    ] },
    { after: '7/14', title: '5: what grows', place: 'Iwatodai Dorm · Rooftop', time: 'Night', music: 'night', scene: [
      { bg: 'iwatodaidorm-roof-planters' },
      { n: "July came in like someone opening an oven. The rain stopped all at once one Tuesday, as if it had been switched off at the wall, and the next morning the cicadas started up in the trees along the dorm's street at five, every one of them at once, and the heat came up off the pavement before breakfast, and by the middle of the month the dorm had stopped pretending it had air-conditioning on any floor but Mitsuru's." },
      { n: "She found him on the roof. Hanni's rota said ROOF in the box beside his initial, every night that week, in Hanni's small fast hand, and under it, in Akihiko's square capitals, *HE SLEEPS UP THERE NOW. DON'T ASK. — A.*" },
      { n: "The roof garden had been hers, last year, mostly. The long wooden planters along the parapet, the watering can with the cracked rose, the pots someone had abandoned and someone else had filled. She hadn't been up since April. She stopped at the top of the stairs with her hand on the door." },
      { n: "There were things growing in them. In the long planter on the left, a row of something low and frilled and dark purple-green, shiso, she thought, from the smell, which came up warm off the leaves in the evening heat like something being cooked. Spring onions in a pot, gone tall and hollow. And in the corner, staked to a broom handle with strips of what had once been a dish towel, a tomato plant as tall as her shoulder, its stems furred, its leaves curling in the heat, and on it, low down, hanging, three tomatoes the size of walnuts, hard and green." },
      { n: "He was kneeling in front of it with the watering can held in his left hand and his right hand underneath the spout, not holding it, just under it, in case, and he was watering the base of the plant very slowly, the way you'd give water to someone too weak to lift their head, and he hadn't heard the door." },
      { choose: [
        { t: "(Watch him for a minute before you say anything.)", notes: 3, then: [
          { n: "She watched. He finished the tomato and moved on to the shiso, shuffling along the planter on his knees, and pinched off a leaf that had gone yellow with two fingers of the bad hand, carefully, and looked at it, and put it in his pocket instead of over the parapet, as if even that were worth keeping. The sun was going down behind the city in a long red smear. He was talking. Not to her. Under his breath, to the plants, the way Koromaru got talked to, low, gruff, *come on, drink it, don't be stupid*." },
          { n: "When he saw her he stopped talking so fast he nearly bit his tongue." }
        ] },
        { t: "You grew tomatoes.", notes: 2, then: [
          { n: "He jumped. Not much. Enough to slop water over his boot." },
          { s: 'shinjiro', f: 'flustered', t: "...They're not grown. They're growing. There's a difference. Don't jinx it." }
        ] },
        { t: "(Go and kneel beside him in the dirt.)", notes: 3, then: [
          { n: "She went and knelt down beside him on the warm concrete, close, in her school skirt, and didn't say anything, and he looked at her knees in the dust and opened his mouth to tell her she'd ruin them and then didn't, and handed her the can, and moved her hand on it so the water went to the root and not the leaves." },
          { s: 'shinjiro', f: 'neutral', t: "Root. Always the root. Wet leaves in this sun, they burn." }
        ] }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Put 'em in the week I got out. Seeds from the hundred-yen shop. Tomato, shiso, the onions. Didn't think about it. Had dirt under my nails before I'd thought about it." },
      { s: 'shinjiro', f: 'neutral', t: "...Tomato takes eight weeks. Little over. From seed. I read the packet after." },
      { n: "He looked at the three green walnuts hanging low on the plant. He looked at them the way he'd looked at the pan in the ironmonger's window, in the rain, like he was checking they were still there." },
      { s: 'shinjiro', f: 'sad', t: "Eight weeks. I never planned anything for eight weeks in my life. Never planned anything for next week. And I put these in without thinking, and now every night I come up here and look at 'em and think, *you'd better be around in August, idiot. You started something.*" },
      { choose: [
        { t: "So be around in August.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Simple, when you say it." },
          { s: 'shinjiro', f: 'neutral', t: "Everything's simple when you say it. That's your trick. Don't think I haven't noticed." }
        ] },
        { t: "You planted something that takes longer than a week. That's the most hopeful thing I've ever seen you do.", notes: 3, then: [
          { n: "He went red. Not his ears. All of him, up from the collar, in the last of the sun." },
          { s: 'shinjiro', f: 'flustered', t: "...It's a tomato." },
          { s: 'solar', f: 'neutral', t: "It's a tomato in August." },
          { s: 'shinjiro', f: 'neutral', t: "Stop. I mean it. I'll throw it off the roof." },
          { n: "He didn't throw it off the roof. He moved the watering can a little further from the edge, in case, and she saw him do it." }
        ] },
        { t: "(Touch one of the green ones. Gently.)", notes: 3, then: [
          { n: "She put one finger under the lowest tomato and felt its weight, hard and warm from the sun, more than it looked. He watched her finger the way he'd watched the surgeon's hands, the one time, through the glass." },
          { s: 'shinjiro', f: 'neutral', t: "Careful. Stem's weak there. Everything's weak there till it isn't." }
        ] }
      ] },
      { ifEvent: 'eqx-tanabata', then: [
        { n: "There was a strip of paper tied to the broom handle, among the dish-towel strips. Green paper, the kind they'd handed out at Naganaki on the seventh, faded now, curling. She knew what was on the back before she turned it over, because every strip in town had had the same thing on the back the morning after; but she turned it over anyway." },
        { n: "The front was blank. He'd hung a blank one. And on the back, in the heavy pressed hand that wasn't his, that wasn't anybody's, one word." },
        { s: 'shinjiro', f: 'neutral', t: "...Didn't write anything. Couldn't think what. Hung it anyway, so the kid would stop looking at me." },
        { s: 'shinjiro', f: 'serious', t: "Didn't matter. It wrote on mine too. Didn't even need me to want something first. Just wrote what it wanted, on the back of nothing." },
        { n: "He'd tied it to the tomato's stake. She didn't ask why. She thought she knew, and didn't like knowing: so he'd see it, every night, while he watered, and remember that something in this town didn't need his permission to write on him." }
      ] },
      { ifEvent: 'eqx-last-grain', then: [
        { n: "He sat back on his heels and wiped his face with the back of his wrist. Below them, through the open window of the kitchen, they could hear Ken at the sink, washing up on his own, the plate and the knife and the toast rack, which he did every night now without being asked, carefully, the way you do a thing so you won't have to think about another one.", sfx: 'plate' },
        { s: 'shinjiro', f: 'neutral', t: "Kid's eating burnt toast. Since the river street. I keep burning it. Can't get it black enough for him some mornings." },
        { s: 'shinjiro', f: 'sad', t: "...He found him. You know that. Nobody says it. He was out with the dog at half five and he found him at her table, and he came back up the street with his face like a sheet of paper and asked Aki not to bring Junpei. Eleven. Twelve. Whatever he is. Thinking about Junpei." }
      ] },

      { n: "The light went. The sky over the bay turned that deep thin blue it only turned in July, and then indigo, and the city came on below them window by window, and he unrolled a thin futon from the corner by the water tank, where it had been rolled with his coat and a pillow with no case on it, and sat down on it with his back against the warm concrete of the tank housing, and after a moment, without asking, she sat down beside him." },
      { s: 'shinjiro', f: 'neutral', t: "Too hot inside. And I don't sleep in it. The red. Not since the ward. Up here, at least, if something comes, it comes up the stairs. One door. I can see the one door." },
      { s: 'shinjiro', f: 'neutral', t: "Don't tell Aki I said that. He thinks it's the heat." },
      { s: 'solar', f: 'neutral', t: "Akihiko wrote *don't ask* on the rota." },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah. He knows. He's polite. It's disgusting." },
      { n: "She stayed. Midnight came the way it came now, and she'd come to know the feel of it the way you know a step on a stair in the dark." },
      { dark: true },
      { music: 'darkhour' },
      { n: "It came from the river. The city's lights went out in a wave from the water inland, street by street, block by block, and where they'd been the red came up, slowly, through everything, the way dye comes up through cloth: the sky first, then the roofs, then the dark mass of the trees along the street, until the whole of Iwatodai lay under them the color of the inside of a closed eyelid in the sun. The cicadas stopped mid-note. The wind stopped. The heat didn't; that was the thing she'd never get used to. The red hour in summer was a held breath in a hot room." },
      { n: "Below them, on the street, the bicycle that had been going past was standing up by itself with nobody on it. And in the windows across the way, in the beds, there were coffins." },
      { n: "He didn't look at the city. He was looking at his right hand. He'd held it up in front of his face, in the red, and was opening and closing it, slowly. All five. All at once. The way a hand opens and closes when there's nothing wrong with it." },
      { s: 'shinjiro', f: 'serious', t: "...{|}Watch." },
      { n: "He picked up the watering can, the full one, with his right hand, and held it out straight at arm's length, level, and it didn't shake. Not at all. Not the long fine tremor she'd watched in the ward with the cup, not the drop at thirty seconds. Nothing. It hung there in the red at the end of his arm as steady as the bicycle in the street." },
      { s: 'shinjiro', f: 'serious', t: "Every night. In here. It works. Like it {_never happened_}." },
      { s: 'shinjiro', f: 'neutral', t: "...And then one o'clock comes and it goes back. Like somebody lending you something and taking it back at the door." },
      // CG: eqx-steady-hand — a rooftop garden in the red hour, everything lit blood red and black, a tomato plant staked with dish-towel strips, a tall young man sitting on a thin futon holding a full watering can perfectly level at arm's length with his right hand, staring at it, a girl beside him watching his face.
      { cg: 'eqx-steady-hand' },
      { choose: [
        { t: "That's a good thing. Isn't it?", notes: 1, then: [
          { s: 'shinjiro', f: 'neutral', t: "That's what {%it wants me to think%}." },
          { n: "He put the can down. Carefully. As if it might go off.", sfx: 'set-down' },
          { s: 'shinjiro', f: 'serious', t: "Nothing in here gives you anything for free. I know what free looks like. I took pills for two years that gave me everything I wanted for free. This feels like that. Like the first one. *Here. Look what you can do. You could stay like this.*" }
        ] },
        { t: "(Put your hand on his arm. Feel it not shake.)", notes: 3, then: [
          { n: "She put her hand on his forearm, below the rolled sleeve, where the tendons were. Under her palm it was still. Dead still. Warm, and still, and it was the stillness that frightened her, not the red, because she'd watched that arm in the rain under the awning, on the bag strap, trying, every muscle in it trying, and there was no trying in it now at all. It wasn't his. It was lent." }, // Dec 13 2026 (review) (rank 4's awning: she held it on one choice only; rank 5 can play weeks later)
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. You feel it. Wrong, right? Too good. Like the rice cakes." }
        ] },
        { t: "Don't use it. Not for anything.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "Don't. I tried once. First week. Cooked an egg up here on the camping stove at quarter past twelve. Perfect. Rolled it in one go. Like I was fifteen." },
          { s: 'shinjiro', f: 'serious', t: "...Couldn't eat it. Threw it off the roof. Something about it. Like eating at somebody's house you don't know." }
        ] }
      ] },
      { cg: null },
      { n: "They sat. Down on the river, a long way off, where the river bent round behind the old houses, there was a light. Small and low and yellow, by the water, where nothing should have been lit, because nothing was lit in the red, nothing, not a streetlamp, not a phone, not a match. It sat there at the bend like a lamp left on in a window for somebody coming home late." },
      { n: "She looked at it for a long time. It could have been the moon on the water. The moon was the wrong color for that. She didn't say anything, and he didn't, and she knew he'd seen it, because his right hand, the lent one, had closed on the edge of the futon and was holding on." },
      { s: 'shinjiro', f: 'neutral', t: "...Every night. Same place. Don't look at it too long." },
      { dark: false },
      { music: 'night' },
      { n: "The hour went on longer than an hour. It always did now. Akihiko had a number for it, on a roll of tape. And then it was over, all at once, the cicadas starting again mid-note as if they'd never stopped, the wind coming back hot off the bay, the bicycle down in the street finishing its turn at the corner with its rider on it, whistling, and the city's lights coming back in a wave toward the river." },
      { n: "He held his right hand up in front of his face. It was shaking. A long fine tremor, like a wire in wind. He looked at it for a long time, and then let out a breath she hadn't known he was holding, and let the hand drop into his lap, and she understood that he was glad. That he'd rather have it back, shaking, his." },
      { s: 'shinjiro', f: 'neutral', t: "...There it is. Useless thing." },
      { n: "He said it the way you'd say it to a dog that had come home." },
      { choose: [
        { t: "(Don't go down. Sit with him till it's light.)", notes: 3, flag: 'eqx-shinji-roof-dawn', then: [
          { n: "She didn't go down. He didn't tell her to. He didn't tell her anything; he just moved over on the thin futon, a few inches, and held the edge of his coat up off the concrete so she could get under the side of it, though it was much too hot for a coat, and she got under the side of it, and lay with her head on the pillow with no case and her back against his side, and looked at the sky going from black to a kind of bruised navy, and listened to his breathing, which was trying to be even and wasn't." },
          { n: "At some point his right hand came and lay on her hip, over the coat. Shaking. She could feel it shake through the cloth, all the small trying muscles of it. She put her hand over it. It stopped shaking, the way it had stopped in April on the tray table under her palm, and stayed stopped, and was his." },
          { n: "She didn't remember falling asleep. She remembered the cicadas, and his breath on the back of her neck going slow, and the smell of shiso coming warm off the planter, and then light." },
          { place: 'Iwatodai Dorm · Rooftop', time: 'Early Morning', bg: 'iwatodaidorm-roof-planters', soft: true },
          { n: "Dawn. Pink and hot already, the bay flat as a plate. She woke with his coat over her to the chin and his arm under her head where the pillow had been, and his face in her hair, and her own hand still over his on her hip, and for one second she didn't know which life she was in, and then she did, and didn't move." },
          { n: "The roof door opened. Akihiko stood in it, in his running clothes, with a towel round his neck and a bottle of water in his hand, at half past five. He looked at the futon. He looked at the tomato plant. He looked at the futon again.", sfx: 'door-open' },
          { s: 'akihiko', f: 'neutral', t: "...Morning." },
          { n: "He set the bottle of water down on the top step, very precisely, the way you'd leave something on a doorstep, and closed the door again, quietly, and they heard him go down the stairs two at a time, and then, from the floor below, a long way off, Junpei's voice, sleepy and outraged, *who's running at FIVE THIRTY*, and Akihiko's, flat, *nobody, go back to sleep*.", sfx: 'door-close' },
          { n: "Shinjiro hadn't opened his eyes. He'd been awake, she knew, the whole time. His arm under her head had gone stiff as a plank." },
          { s: 'shinjiro', f: 'flustered', t: "...He's gonna say something. Not today. In about a month. When I'm not expecting it. He'll just say it over breakfast. *The tomatoes looked good.*" },
          { s: 'solar', f: 'happy', t: "They do look good." },
          { s: 'shinjiro', f: 'flustered', t: "Don't. Go to bed. Your own bed. Before Junpei's up and puts it in the book." },
          { n: "He didn't take his arm out from under her head. She lay there a while longer, and so did he, and the sun came up over the bay and found the three green tomatoes on the plant in the corner, and they looked, she thought, a very little bit less green." }
        ] },
        { t: "(Go down to bed. Leave him the door to watch.)", notes: 2, then: [
          { n: "She got up. He nodded at her, once, from the futon, his back against the tank, his right hand in his lap, shaking, his. At the door she looked back. He'd turned to face it. To face her, in it, and past her, the stairs going down into the dark building; the one door. He'd watch it till it was light. She knew that the way she knew where he kept the mirin." },
          { s: 'shinjiro', f: 'neutral', t: "...Go on. Sleep. You ate?" },
          { s: 'solar', f: 'neutral', t: "Curry. Yours." },
          { s: 'shinjiro', f: 'neutral', t: "Good." },
          { n: "She went down. On the landing below, in the dark, she stopped and listened, and heard, very faint, through the roof door, his voice, low, gruff, talking to the tomatoes again. She couldn't hear what. It sounded like a promise. It sounded like he didn't know how to make one and was practicing on something that couldn't answer back." }
        ] }
      ] }
    ] },
    { after: '8/17', title: '6: by summer', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { ifBefore: '9/1', then: [
        { n: "The end of August came down on Iwatodai like a lid on a pot. The cicadas had changed key: the big loud ones of July had gone and the thin high ones of late summer had come, the ones that sounded like somebody sharpening a knife a long way off, all evening, without stopping. The kitchen window was open as far as it went. Nothing came in through it but heat and the smell of somebody's mosquito coil." }
      ], else: [
        { n: "Summer had gone without anybody seeing it go. The cicadas had stopped one night and not started again, and the heat had stayed on anyway, stubborn, sitting in the kitchen in the evenings like a guest who hadn't noticed the others leaving. The kitchen window was open as far as it went. What came in through it smelled of the river, and of leaves just starting to turn, and of nothing else." }
      ] },
      { ifEvent: 'eqx-equinox', then: [
        { n: "The dorm was quieter than it had ever been. The three fathers ate at the boarding house still, most nights, because they wouldn't leave it, because it was where their wives had last been; and the dorm ate early and quickly and went upstairs, and nobody talked about the empty places at the other table, down by the river. Shinjiro sent a pot down the river road every evening anyway, wrapped in a towel, with Ken or Akihiko, for the three men who wouldn't come up the hill. Every morning it came back. Full. Still warm, somehow, though it had sat all night on Mrs. Oka's step. He scraped it into the bin without a word and washed the pot and filled it again." }
      ] },
      { n: "He was at the stove. Not cooking. Standing in front of it with his hands at his sides, looking at it the way he'd looked at the rope the night before his first operation back, and on the counter beside the stove, unfolded, flattened, weighted at the corners with the salt and the soy sauce and two of the eggs, was a sheet of paper with a hospital's crest at the top." },
      { n: "She knew it before she could read it. The first one. *What do you want to be able to do by summer?* Creased into sixteen squares from months in a coat pocket, soft as cloth at the folds, a ring on it from a water jug in April. The box at the bottom faced up. He'd turned it face up." }, // Dec 13 2026 (Kat's answers) (rank 6 can play in September or later)
      { n: "Two words, in the box. Huge and leaning, gone over and over, the pencil pressed so hard that it had torn through at the corner of one letter. A child's crayon hand. His." },
      { n: "*hold a pan*" },
      { s: 'shinjiro', f: 'neutral', t: "...Don't say anything yet." },
      { s: 'shinjiro', f: 'neutral', t: "Read it this morning. First time. Took it out on the roof at six and opened it before I could think about it. Like pulling a tooth." },
      { s: 'shinjiro', f: 'sad', t: "Felt stupid. Months, carrying it round like it was something. And it's two words. I knew what they were. I wrote 'em." }, // Dec 13 2026 (Kat's answers) (rank 6 can play in September or later)
      { choose: [
        { t: "It's not stupid.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "It's a bit stupid." },
          { s: 'solar', f: 'happy', t: "It's the least stupid thing anybody's ever written on a hospital form." }
        ] },
        { t: "You said it to someone. The first night. On the phone.", notes: 3, then: [
          { n: "He looked at her. For a second he didn't know what she meant; then he did, and something went across his face that she'd only seen on it twice." },
          { s: 'shinjiro', f: 'neutral', t: "...On the roof. Six floors up. In the red. Somebody put a phone to my ear and I could hear the lounge, all of you, and I said the first thing I could think of. Didn't even know who I was saying it to." },
          { s: 'shinjiro', f: 'neutral', t: "Then the therapist put a sheet in front of me a week later, and it was the only thing in my head." }
        ] },
        { t: "(Read it twice. Don't say anything.)", notes: 3, then: [
          { n: "She read it twice and didn't say anything, and he watched her not say anything, and something in his shoulders went down about an inch, the way it had in April when she hadn't looked at the sheet on the tray table." }
        ] }
      ] },
      { ifBefore: '9/1', then: [
        { s: 'shinjiro', f: 'neutral', t: "*By summer.* Summer's got till the end of the month. I counted on the calendar in the lounge. Got a few days. Thought I'd better do it before I lost my nerve." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "*By summer.* Missed it. Summer went while I wasn't looking. Doesn't matter. I'm doing it anyway. Late counts. Late's all I've ever been." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "...Need somebody to count. Somebody who won't cheat at thirty." },
      { n: "He'd asked. She heard it go past. She didn't say so. She came and stood beside him at the stove." },
      { ifFlag: 'eqx-shinji-iron-pan', then: [
        { n: "The pan was on the back burner. The cast one, from the ironmonger's in the rain, black now, properly black, seasoned to a shine like a beetle's back from two months of oil and oven and him standing over it at one in the morning. He'd filled it. Rice, cooked, packed in hard, and on top of the rice, so it wouldn't be cheating, the big stone mortar from the bottom cupboard. It must have weighed as much as a baby.", sfx: 'pot' },
        { s: 'shinjiro', f: 'neutral', t: "It's yours. You bought it. So you count." }
      ], else: [
        { n: "The dorm's big pan was on the back burner, the steel one with the long handle that took two hands on a good day, and he'd filled it. Rice, cooked, packed in hard, and on top of the rice, so it wouldn't be cheating, the big stone mortar from the bottom cupboard. It must have weighed as much as a baby." }
      ] },
      { n: "He wiped his right hand on his apron. Twice. Looked at it. Wiped it again. Then he put it on the handle of the pan, and closed it, one finger at a time, the slow ones last, until all four were round the wood and the thumb was over them, and she watched the tendons come up in his wrist one by one, like strings being tightened on an instrument." },
      { s: 'shinjiro', f: 'serious', t: "...Go." },
      { n: "He lifted it." },
      { n: "It came up off the burner an inch, and tipped, and he caught the tip with his wrist, his whole forearm in it, and held it level, and lifted it another inch, and another, until it was clear of the stove and hanging in the air in front of him at the height of his belt, full, with the mortar sitting on the rice in it like a stone in a nest." },
      { n: "His arm began to shake at once. Not the fine tremor. The big one, from the shoulder, the whole limb going like a branch in wind." },
      // CG: eqx-hold-a-pan — a dorm kitchen at night, a tall young man in an apron holding a heavy black frying pan full of rice with a stone mortar on top level at his waist with his right hand, his whole arm shaking, jaw set, a girl beside him counting on her fingers, a creased hospital form weighted flat on the counter.
      { cg: 'eqx-hold-a-pan' },
      { choose: [
        { t: "(Count out loud. Slowly. Don't cheat.)", notes: 3, then: [
          { n: "She counted. *One.* Out loud, and not fast, and not slow either, the honest speed, the speed the therapist used. *Two.* The pan dipped and came back. *Three. Four.* Sweat had come out on his temple and was running down his jaw and he didn't wipe it. *Five.* His lips had gone white. *Six. Seven.* The rice shifted and the mortar slid an inch toward the rim and he tilted his wrist without looking and it slid back. *Eight.* His breath was coming through his teeth. *Nine.*" },
          { n: "*Ten.*" },
          { n: "He didn't put it down on ten. He held it a breath past, two, a count of his own, the way he'd let go of her wrist on the tray table in April, a good second after, on purpose, because he'd decided to. Then he set it back on the burner, slowly, with a clank, and let go of the handle, and stood with both hands flat on the edge of the stove, his head down, breathing like he'd carried it up the hill." }
        ] },
        { t: "(Count, and hold your hand under the pan. Not touching. Just there.)", notes: 3, then: [
          { n: "She put her hand flat under the pan, a finger's width below it, not touching, so the heat of it came down onto her palm, and counted. He saw her do it. His jaw went. He didn't tell her to move. *One. Two. Three.* The pan dipped toward her hand and stopped a hair from it and came back up. *Four. Five. Six.* She didn't move her hand. He didn't let the pan touch it. *Seven. Eight. Nine.* It was the hardest thing she'd ever watched anybody do. *Ten.*" },
          { n: "He held it past ten. A breath. Two. Then he set it down, with a clank, and stood with both hands on the stove and his head down, breathing hard, and said, to the burner," },
          { s: 'shinjiro', f: 'sad', t: "...Didn't need your hand. Knew it was there. Didn't need it." },
          { s: 'shinjiro', f: 'neutral', t: "...Leave it there next time anyway." }
        ] }
      ] },
      { cg: null },
      { n: "For a long moment neither of them said anything. The thin cicadas went on outside, sharpening their knives. Somewhere upstairs Junpei was laughing at something on the television. Shinjiro straightened up, slowly, and looked at his right hand, which was shaking so hard now he couldn't have held a pencil, and turned it over, and looked at the palm, where the handle had pressed a long red line." },
      { s: 'shinjiro', f: 'neutral', t: "...Done." },
      { s: 'shinjiro', f: 'neutral', t: "That's the first time I ever did a thing I said I'd do by a date. Ever. In my life." },
      { n: "He picked up the sheet off the counter, the salt and the soy sauce and the eggs going over, and folded it, carefully, along the old soft creases, into sixteen, and put it back in his coat on the back of the chair. Not the right pocket. The left. The pocket that was his, without anything in it from anybody else." },
      { s: 'shinjiro', f: 'neutral', t: "Now sit down. I said I'd make you something real when I could hold a pan. So." },

      { n: "He made ginger pork. In the pan, once he'd tipped the rice out of it into the big bowl for tomorrow's breakfast, the thin slices hissing as they went in, the ginger grated so fine it was nearly water, the sauce going dark and sticky at the edges. Rice. Miso, with tofu cut in cubes so small and so square she didn't know how he'd done it with that hand. Pickles he'd made himself, in a jar at the back of the fridge, cucumbers from the roof.", sfx: 'pot' },
      { ifFlag: 'eqx-shinji-roof-dawn', then: [
        { n: "And on a small saucer at the edge of her tray, on its own, cut in four, a tomato. Red. Properly red, all the way through, the skin split a little at the top from too much sun. He put it down without a word." },
        { s: 'shinjiro', f: 'neutral', t: "First one. Don't make a thing of it." }
      ], else: [
        { n: "And on a small saucer at the edge of her tray, on its own, cut in four, a tomato. Red. Properly red, the skin split a little at the top from too much sun. He put it down without a word, and she knew where it was from, and that it was the first, and that he'd waited for her to eat it." }
      ] },
      { n: "He watched her eat. He leaned on the counter with his arms folded and his bad hand tucked under his good arm, still shaking, and watched her eat all of it, and when she ate the tomato he looked away at the window, and his jaw did the complicated thing, and when the tray was empty he let out a breath through his nose and said *good*, very quietly, the way he said it to an empty plate." }, // Dec 13 2026 (review) (the fireworks with him were one story-act3 choice)
      { choose: [
        { t: "It's the best thing you've ever made me.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "It's ginger pork. I made it better last year. Pork was cheaper." },
          { s: 'solar', f: 'happy', t: "Last year you could hold a pan." },
          { s: 'shinjiro', f: 'happy', t: "...Hah. Yeah. Fine. It's the best thing I ever made you. Write it on a form." }
        ] },
        { t: "(Get up and wash the pan for him.)", notes: 3, then: [
          { n: "She got up and took the pan to the sink before he could, and he started forward to stop her and then didn't, and stood at her shoulder while she washed it, and told her not to use soap on it, and she'd known that, and let him tell her anyway. His hand came and rested on the counter by hers while she dried it, not touching. Then touching. The side of his little finger against the side of hers, on the wet counter, shaking, and then not." }
        ] }
      ] },

      { n: "He sat down across from her at last, in his chair, the one by the door that he'd moved a place in, toward hers, in June, and put his elbows on the table and looked at her across it, and it took him a long time to say the next thing. She could see it take him. She didn't help." },
      { s: 'shinjiro', f: 'serious', t: "...You know what I figured out. Up on the roof. In the red, with the hand working." },
      { s: 'shinjiro', f: 'serious', t: "It doesn't want me to stay. Not like the old guy. It doesn't care if I eat at her table. It's not after that." },
      { s: 'shinjiro', f: 'serious', t: "It wants me {!not to want anything!}. That's all. Let somebody else want it for me. Hold the pan in the red, where it doesn't cost. Write whatever on the sheet, doesn't matter, somebody'll fill it in. Never ask for a thing. Then nothing can get taken, 'cause you never had it." },
      { s: 'shinjiro', f: 'sad', t: "...And that's me. That's just me. That's how I've lived since I was fifteen. It doesn't even have to ask me for anything. I already said yes to that years ago." },
      { n: "He said it to the table. He said it the way he'd said *like a glove*, in April, looking for the word and not liking any of them. And she understood, sitting across from him with the empty tray between them, that she knew now what it was asking him, the thing in the hour, the thing at the bend in the river: not *stay*. It had never needed to ask him to stay. It was asking him to keep wanting nothing, quietly, the way he always had, until there was nothing left of him to hold on with." },
      { flag: 'eqx-floor-shinjiro' },
      { ifChoice: { 'asks.shinjiro': 'yes' }, then: [
        { n: "His hand went to his coat on the back of the chair. The right pocket. The winter sheet, in her print. *Be here next summer.* He patted it, the way he'd been patting it since June, the way you'd pat for keys, and stopped, and left his hand there." },
        { s: 'shinjiro', f: 'neutral', t: "...That one's yours, though. You wrote it. I'm just doing what it says. Easiest thing I ever did. Somebody else wanted it. I just have to show up." },
        { n: "He said it lightly. He meant it as a kindness. He meant it as thanks. And she sat across from him and felt the kitchen go cold around her in the August heat, because he'd just told her what the thing in the hour wanted, and then, in the same breath, without seeing it, told her that she'd already given it to him." }
      ] },
      { ifChoice: { 'asks.shinjiro': 'no' }, then: [
        { s: 'shinjiro', f: 'neutral', t: "...That's why I was mad. In June. When you wouldn't write it. You were right. Didn't want you to be. It would've been so easy, you writing it." },
        { s: 'shinjiro', f: 'neutral', t: "*Hold a cup* was a cop-out. I know. I'll write a real one. For winter. Myself. Some time." }
      ] },
      { ifChoice: { 'asks.shinjiro': 'choose' }, then: [
        { n: "His hand went to his coat on the back of the chair. The right pocket. The winter sheet, the twenty minutes, still face in. He didn't take it out. He put his hand flat over the pocket, outside the cloth.", sfx: 'cloth' },
        { s: 'shinjiro', f: 'neutral', t: "...That one's mine. I wrote it. Not reading it to you. Not yet. Not 'cause I don't want to." },
        { s: 'shinjiro', f: 'sad', t: "'Cause if I say it out loud and then I don't get there. That's all. That's the whole reason. Stupid." }
      ] },
      { choose: [
        { t: "You asked me to count tonight. You wanted it, and you asked. That's not nothing.", notes: 3, then: [
          { n: "He looked up. He hadn't noticed. She watched him go back over the evening and find it, *need somebody to count*, and turn it over, the way he'd turned the tomatoes in the supermarket with the three fingers that listened." },
          { s: 'shinjiro', f: 'flustered', t: "...Huh." },
          { s: 'shinjiro', f: 'neutral', t: "Didn't even feel it go. That's worse. That's way worse. Now I'll be thinking about it." }
        ] },
        { t: "Then want something. Right now. Anything. Out loud.", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "...That's you asking me something." },
          { s: 'solar', f: 'neutral', t: "No. I'm just sitting here. You can say it or not." },
          { n: "He was quiet for a long time. The cicadas sharpened their knives. Then he said, to the table, low, rough, as if it were being pulled out of him on a string," },
          { s: 'shinjiro', f: 'sad', t: "...Next summer. The tomatoes. I want to see 'em come up again. From seed. On that roof." },
          { s: 'shinjiro', f: 'neutral', t: "There. That's mine. Don't touch it." }
        ] },
        { t: "(Reach across the table and put your hand over his right one.)", notes: 3, then: [
          { n: "She reached across and put her hand over his. The right one, on the table, still shaking from the pan, a long tremor running up from the wrist. It didn't stop shaking under her palm this time. It went on, small and stubborn, every muscle in it trying, and she held it while it tried, and he let her, and looked at their two hands on the table for a long time." },
          { s: 'shinjiro', f: 'neutral', t: "...Doesn't stop for you anymore. You notice?" },
          { s: 'solar', f: 'neutral', t: "I noticed." },
          { s: 'shinjiro', f: 'neutral', t: "Good. It shouldn't have to. Should be able to shake. It's mine." }
        ] }
      ] },

      { n: "It was late. The thin cicadas had stopped. Upstairs the television had gone off and Junpei's door had banged and the dorm had gone to the sounds of a dorm going to bed, a tap, a toilet, Yukari telling somebody to turn off the hall light. The red was an hour off. He got up and turned off the kitchen lamp, and they stood in the dark kitchen with the window open and the street light coming in orange across the floor.", sfx: 'slam' },
      { ifEvent: 'eqx-lanterns', then: [
        { s: 'shinjiro', f: 'neutral', t: "...Sent Hata home. On the river. Wrote his name with this hand. Took me an hour." },
        { s: 'shinjiro', f: 'serious', t: "And she took him out of the water. Like picking up a fork somebody dropped. Blew him out." },
        { n: "He didn't say anything else about it. He didn't need to. He stood in the dark by the window, looking down the street toward the river, the way he'd looked at the one door from the futon on the roof." }
      ] },
      { choose: [
        { t: "(Go up with him. Not to your room.)", notes: 3, flag: 'eqx-shinji-stayed-night', then: [
          { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', soft: true },
          // BG: eqx-shinjiro-room — a sparse dorm bedroom at night, a futon on the floor, a long coat on a hook, a cast-iron pan on the desk instead of books, a jar of seed packets on the windowsill, streetlight through the blind.
          { n: "His room was the barest room in the dorm. She'd never been in it. A futon on the floor, made, square, the corners tight as a hospital bed. His coat on the hook. A desk with no books on it, only a jar of seed packets from the hundred-yen shop, a sharpened pencil, and, folded small on its own in the middle of the desk, a paper napkin with a grease stain on it from a rice ball, kept." },
          { n: "He stood just inside the door with his back against it, the way he'd stood with his back to the tank on the roof, facing the one door, except that he was the door now, and she was on the inside." },
          { s: 'shinjiro', f: 'flustered', t: "...You sure. I'm not asking. I'm just. You sure." },
          { n: "She didn't answer. She crossed the room and kissed him against the door, and he made a sound into her mouth she'd never heard him make, low, half a laugh and half nothing like a laugh, and his hands came up, both of them, the steady one and the trying one, and took her face, and held on." },
          { n: "He kissed like he cooked. Slowly. Like he'd read the packet after and decided to do it properly anyway. His right hand shook against her jaw and then against her neck and then at the small of her back, under her shirt, flat, warm, every finger trying, and she felt him notice it shaking and decide not to care, and that was the thing that undid her, more than his mouth, more than the door at her back when he turned them round. That he let it shake." },
          { n: "{!The red!} came at midnight. Neither of them got up to look at it." },
          { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Early Morning', bg: 'green-bedroom', soft: true },
          { n: "She woke on the square futon with the light coming gray through the blind, and the sheet tangled round her knees, and his arm over her, heavy, the right one, lying across her waist with the hand open and still, asleep, the first time she'd ever seen it still that wasn't the red and wasn't her palm. Just asleep. Just a hand.", sfx: 'cloth' },
          { n: "He was awake. Of course he was. He was lying on his side watching her, his hair all over his face, with an expression she'd have given a great deal to have a word for, and when he saw her see it he didn't put it away." },
          { s: 'shinjiro', f: 'neutral', t: "...You eat yet?" },
          { s: 'solar', f: 'happy', t: "It's five in the morning." },
          { s: 'shinjiro', f: 'neutral', t: "That's not a no." },
          { n: "Somebody walked past in the hall. Stopped. Walked on, very quietly, and then, after a moment, came back, and something slid under the door: a single sheet torn from a small notebook. Shinjiro looked at it from the futon with total dread." },
          { n: "She got up in his shirt and picked it up. It was a page from Junpei's book. It said, in Junpei's big round hand, *WHO GETS CAUGHT FIRST: SEASON TWO*, and under that a column of names with odds, crossed out, rewritten, crossed out again, and at the very bottom, newly added, underlined three times, in pen: *Shinjiro-senpai. NO BET. I'M NOT STUPID. (congrats tho)*" },
          { s: 'shinjiro', f: 'flustered', t: "...I'm gonna kill him.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
          { s: 'solar', f: 'happy', t: "You're going to make him breakfast." },
          { s: 'shinjiro', f: 'flustered', t: "I'm gonna make him breakfast and *then* {^I'm gonna kill him^}." },
          { n: "He didn't get up. He lay back on the futon with his arm over his eyes and the right hand, his, lying open on the sheet beside him, and after a while it moved, and found her ankle where she stood, and held on to it, loosely, the way you'd hold a rope at the top of a well just to know it was there." }
        ] },
        { t: "(Kiss him at the foot of the stairs and go up alone.)", notes: 2, then: [
          { n: "She kissed him at the foot of the stairs, in the orange street light from the kitchen door, his back against the banister and his good hand on the rail, and he kissed her back like a man who'd decided something, and then he let go first. That was the thing she took up the stairs with her. That he let go first, gently, on purpose, and stood at the bottom and watched her go up." },
          { s: 'shinjiro', f: 'neutral', t: "...Night. Text you at twelve." },
          { n: "At twelve, a dot. At one, after the red, the phone buzzed on her chest.", sfx: 'beep' },
          { phone: [
            { from: 'shinjiro', t: "held it ten" },
            { from: 'shinjiro', t: "twelve. i counted the extra" }
          ], contact: 'Shinjiro Aragaki' },
          { n: "She lay in the dark with the phone on her chest and her hand over it and didn't sleep for a long time, thinking about the left pocket of a coat on the back of a chair downstairs, with one folded sheet in it, and nothing in it from anybody else." }
        ] }
      ] }
    ] },
    { after: '9/12', title: '7: one in thirty', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { ifEvent: 'eqx-equinox', then: [
        { n: "The dorm had learned to be quiet in the evenings without anybody teaching it. Doors shut softly now. The television in the lounge was on with the sound down, for the light, and nobody watched it." },
        { n: "Down the hill by the river, three men sat at a long table in a house that wasn't theirs, waiting for three women to come back up the road, and every night a pot went down to them wrapped in a towel and every morning it came back, and the dorm ate early and went upstairs as if eating late might be the thing that was noticed." },
        { n: "Shinjiro wasn't at the stove. That was what she saw first, coming down for water, and it stopped her in the doorway the way an empty bed used to stop her on the ward." }
      ], else: [
        { n: "September had come in hot and stayed hot, and then, the second week, the wind had turned round and started coming off the bay in long wet shoves that rattled the kitchen window in its frame and smelled of somewhere far out at sea; typhoon weather, the radio said, nothing to worry about yet." },
        { n: "Down the hill the boarding house was full of parents, and the dorm was full of the noise of people being visited, Junpei's voice on the stairs doing an impression of somebody's father, Yukari telling him not to, laughing while she said it." },
        { n: "Shinjiro wasn't at the stove. That was what she saw first, coming down for water, and it stopped her in the doorway for a second, out of habit, before she saw the rest." }
      ] },
      { n: "He was at the table, in his chair by the door, with his long legs out under it and his back against the wall, and he was throwing a ball at the fridge." },
      { n: "A rubber ball, the cheap kind from a hundred-yen shop, bright pink, the size of a plum. He threw it with his left hand, underarm, not hard, so it hit the fridge door just below the magnets and bounced back to him in a short low arc across the kitchen." },
      { n: "As it came back he put up his right hand for it, open, and the ball went into his palm and straight back out of it as if his palm were a wall, and hit the floor, and rolled under the table, and he bent down for it with the patience of a man who'd been doing this for an hour." },
      { ifFlag: 'eqx-bd-shinji-taste', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "On the stove behind him a pot sat on the lowest flame with a spoon laid across the rim, and Solar knew, the way she knew where everything lived in this kitchen now, that he'd already tasted it." },
        { n: "He did, since August. First, before anyone, standing there with the spoon in his mouth a second longer than he needed to. He'd never said so. She'd caught him twice." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "...Homework. Don't." },
      { s: 'shinjiro', f: 'neutral', t: "Last appointment Friday. She signed me off. Monthly now. Said the hand's done all the getting better it's going to do on its own and the rest is up to me. Gave me this. Said catch it ten times running with the right before winter and she'd buy me lunch." },
      { s: 'shinjiro', f: 'neutral', t: "Haven't caught it once." },
      { n: "He threw it again. It bounced. His right hand came up and opened and the ball hit the heel of it and went sideways into the cupboard under the sink with a hollow knock, and he looked at the cupboard as if it had said something about his mother.", sfx: 'thud' },
      { choose: [
        { t: "(Sit down across from him. Watch.)", notes: 2, then: [
          { n: "She took her water to the table and sat across from him and watched, and he threw it four more times and dropped it four more times, and every time it went under the table she moved her feet out of the way for him without being asked, and on the fifth time he caught her doing it and the corner of his mouth went." }
        ] },
        { t: "You're catching it like it's going to bite you.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "It might. Everything bites this hand. Doorknobs. Chopsticks. That ball's got it in for me, I can tell." },
          { s: 'solar', f: 'neutral', t: "You close too late. You wait till it's in." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. 'Cause if I close early I close on nothing and then I look stupid." },
          { s: 'solar', f: 'happy', t: "You already look stupid. You've been throwing a pink ball at a fridge for an hour." },
          { s: 'shinjiro', f: 'happy', t: "...Hah. Fair." }
        ] },
        { t: "(Hold your hands out. Let him throw it to you instead.)", notes: 3, then: [
          { n: "She put her water down and held her hands out, open, across the table. He looked at them." },
          { n: "Then he tossed the ball to her, left-handed, gently, as if to a child, and she caught it and threw it back at his right hand, not gently at all, and he flinched and dropped it and swore and was, she could see, very slightly delighted." }
        ] }
      ] },
      { n: "It was too small, the kitchen. The ball kept going under things." },
      { n: "After the third time it went behind the fridge and he had to lie on the floor with a broom handle to get it out, he stood up and put his coat on without a word and jerked his head at the ceiling, and she followed him up.", sfx: 'cloth' },

      { place: 'Iwatodai Dorm · Rooftop', time: 'Evening', bg: 'iwatodaidorm-roof-evening', soft: true },
      { n: "The roof garden was finishing. She hadn't been up since the summer, and it had gone on without her the way gardens did: the shiso gone to seed in tall purple spikes, the onions fallen over in their row like soldiers who'd been told they could lie down now." },
      { n: "And the tomatoes, his tomatoes, the ones he'd planted the week he got out, grown up past their canes and over them and down the other side in a great sprawl of yellowing leaves, with the last fruit hanging in it small and split and dark, more than anybody could eat, the smell of them green and sharp in the wind." },
      { ifEvent: 'eqx-equinox', then: [
        { n: "From up here you could see down the hill to the river, and the old houses along it, and one roof among them with a light under it, and a garden behind it with a tree. Shinjiro didn't look at it. She watched him not look at it." },
        { n: "He'd stood on the bridge with Ken's face pressed into his coat and his hand over the back of the boy's head, holding it there so he wouldn't see, and she didn't think he'd looked straight at anything since." }
      ], else: [
        { n: "From up here you could see down the hill to the river, and the old houses along it, and the boarding house among them with every window lit, full of parents. The wind brought up a scrap of somebody laughing down there, a woman, and lost it again." }
      ] },
      { n: "There was a water tank at the far end, a big square concrete one on legs, and he went and stood ten paces off it, and she understood the plan: the tank was a wall that didn't care where the ball went, and the roof had a chain-link fence round it high enough that nothing went over." },
      { n: "He threw. It came back. He dropped it." },
      { n: "He threw. It came back. He dropped it." },
      { n: "On the fifth throw the stairwell door banged open behind them and Koromaru came out onto the roof at a dead run, ears flat, tongue out, having heard a ball from three floors down the way he always heard a ball, and after that it was a different game.", sfx: 'door-open' },
      { n: "Shinjiro threw; the tank sent it back; his right hand dropped it; and Koromaru had it before it had finished bouncing and brought it back, not to Shinjiro, to her, and dropped it at her feet, wet, and sat, and looked at her with total faith." },
      { s: 'shinjiro', f: 'neutral', t: "...Traitor." },
      { n: "So she threw it. Underarm, not hard, at his right hand. And he dropped it. And Koromaru brought it back." },
      { n: "She lost count somewhere in the teens and then found it again, because he was counting, under his breath, the number of the throw and then *no* after it, every time, as if he were keeping a ledger." },
      { choose: [
        { t: "(Keep throwing. Same speed. Same place. Every time.)", notes: 3, then: [
          { n: "She threw it the same every time. The same arc, the same height, to the same place a hand's width in front of his chest, so that the only thing that changed was him; and she saw him notice that she was doing it, about the twentieth throw, and saw it go into him, and he stopped saying *no* after the drops and just said the numbers." }
        ] },
        { t: "(Throw one wild. Make him reach.)", notes: 2, then: [
          { n: "On the twentieth she threw it wide, high, to his right, and he went for it, and his whole right side went for it without asking him, the shoulder and the arm and the long reach, and his fingers closed on the air a hand's length behind the ball, and he stood there with his arm out looking at his empty fist in amazement." },
          { s: 'shinjiro', f: 'surprised', t: "...It closed. On its own. Didn't even tell it to." },
          { s: 'solar', f: 'neutral', t: "It closed on nothing." },
          { s: 'shinjiro', f: 'neutral', t: "Yeah. But fast. You see how fast? Do that again." }
        ] }
      ] },
      { n: "The light was going. The sky over the bay went the color of the inside of a shell and then the color of weak tea, and the tank turned gray, and the pink ball turned gray with it, so that it came at him out of the dusk like a little ghost; and on the thirtieth throw his hand came up, and opened, and the ball went into it, and the fingers closed." },
      { n: "Slowly. One at a time, the slow ones last. Round it. And held." },
      { n: "He didn't move. Koromaru, who'd been crouched to spring, sat down, confused." },
      { s: 'shinjiro', f: 'neutral', t: "...Thirty." },
      { s: 'shinjiro', f: 'neutral', t: "One in thirty." },
      { n: "He opened his hand and looked at the ball in it as if it had been put there by somebody else." },
      { n: "Then he tossed it, left-handed, out over the garden for Koromaru, who went after it through the tomatoes in a crash of leaves, and he sat down on the edge of the big planter with his elbows on his knees and his right hand hanging between them, open, shaking from the wrist, the way it always shook after." },
      { ifChoice: { 'asks.shinjiro': 'yes' }, then: [
        { s: 'shinjiro', f: 'neutral', t: "She'll like that. The therapist. One's a start. Your sheet says be here next summer, so I figure I'd better have a hand that works by then. Somebody else's plan. I'm just doing the reps." },
        { n: "He said it easily. It was the easy that was wrong, and she couldn't have told anyone why: a man doing his homework for a teacher, cheerfully, because it was set." }
      ] },
      { n: "She sat down beside him on the planter. The concrete was still warm from the day. The tomato leaves smelled green and bitter on her hands where she'd brushed them. He was quiet for a long time. The wind went over the roof, and the fence sang a little in it, one high wire note." },
      { s: 'shinjiro', f: 'serious', t: "...I came up here last night. {!In the red.!}" },
      { s: 'shinjiro', f: 'serious', t: "Don't. I know. Hanni's rule. I know. I couldn't sleep, and I had the ball, and I thought. I just thought I'd see." },
      { s: 'shinjiro', f: 'serious', t: "Thirty out of thirty." },
      { n: "She'd known it was coming from the way he'd sat down. She still felt it go into her stomach like cold water." },
      { s: 'shinjiro', f: 'neutral', t: "Every one. Didn't even have to look. It's not my hand up here in the red, it's a hand. Somebody's good hand. Comes on at twelve like the street lights and goes off at one." },
      { s: 'shinjiro', f: 'neutral', t: "I stood there by that tank and caught it thirty times like a pro and I felt like a kid at a fair who won the big bear." },
      { s: 'shinjiro', f: 'serious', t: "...And then somebody said, from over by the stairs, you could keep it." },
      { s: 'shinjiro', f: 'serious', t: "Not loud. Nice. Like somebody's mother in the next room. {%*You could keep it, child. Just stay up here in it a while. Nobody'll mind.*%}" },
      { n: "He'd turned the ball over in his left hand while he said it. He put it down on the planter beside him now, very carefully, as if it might go off.", sfx: 'set-down' },
      { ifEvent: 'eqx-equinox', then: [
        { s: 'shinjiro', f: 'sad', t: "And I wanted it. That's what I came up to tell you. I stood on that bridge. Three of 'em." },
        { s: 'shinjiro', f: 'sad', t: "I had the kid's head in my coat so he wouldn't look, and I had one hand to do it with, and the other one was hanging off me like a bag of sand. If I'd had a hand. If I'd had two." },
        { s: 'shinjiro', f: 'sad', t: "...So when the nice voice said keep it, I wanted it so bad I could taste it. First thing I've wanted that bad since I woke up. And it's the one thing on the menu I can't have." }
      ], else: [
        { s: 'shinjiro', f: 'sad', t: "And I wanted it. That's what I came up to tell you. Old guy in the next bed. Somebody at the door in the night being nice to him. I had a water jug right there and a hand that couldn't throw it. If I'd had a hand." },
        { s: 'shinjiro', f: 'sad', t: "...So when the nice voice said keep it, I wanted it so bad I could taste it. First thing I've wanted that bad since I woke up. And it's the one thing on the menu I can't have." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "It's lent. I know it's lent. I'm not stupid. Nothing nice comes up out of that hour for free. I know what it'd cost. I just don't know what it'd cost yet." },
      // CG: eqx-one-in-thirty — a dorm rooftop garden at dusk, overgrown tomato plants on their canes, a tall young man in a long coat sitting on the edge of a planter with his right hand hanging open between his knees, a pink rubber ball on the concrete beside him, a girl sitting close at his side, a white dog crashing through the leaves behind them.
      { cg: 'eqx-one-in-thirty' },
      { choose: [
        { t: "Then don't take it. It's lent. Let it go back.", notes: 3, flag: 'eqx-shinji-lent-no', then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah." },
          { s: 'shinjiro', f: 'neutral', t: "Yeah. That's what I'd tell the kid. That's what I'd tell anybody. Just needed it said by somebody who's not me, so I'd know it wasn't just me being scared of a nice voice." },
          { n: "He picked the ball up again, with the right hand, slowly, the fingers closing on it one by one, and held it, his own bad grip, the one that dropped twenty-nine in thirty." },
          { s: 'shinjiro', f: 'neutral', t: "This one's mine. It's crap. It's mine." }
        ] },
        { t: "It's your hand. Whatever you decide about it, I'll be right here.", notes: 3, flag: 'eqx-shinji-lent-his', then: [
          { n: "He looked at her sideways, a long look, the look he gave a pan he didn't trust, and she didn't add anything to it and didn't take anything back." },
          { s: 'shinjiro', f: 'neutral', t: "...Not gonna tell me." },
          { s: 'solar', f: 'neutral', t: "No." },
          { s: 'shinjiro', f: 'sad', t: "Hate that. You know I hate that." },
          { n: "He was quiet. The fence sang its one note. Then he picked the ball up again, with the right hand, slowly, and closed his own bad fingers on it, and held it up between them in the dusk, as if showing it to somebody who'd asked." },
          { s: 'shinjiro', f: 'neutral', t: "...This one. I decide this one. It's crap and it drops things and {_it's mine_}." }
        ] },
        { t: "(Don't say anything. Take his right hand. The slow one. Hold it.)", notes: 3, flag: 'eqx-shinji-slow-hand', then: [
          { n: "She took his right hand where it hung between his knees and held it. It was cold from the evening and shaking, and it lay in hers the way it had on the hospital roof in April, fingers half curled, trying; and then, slowly, the slow ones last, it closed." },
          { n: "On her hand. Not hard. All four fingers and the thumb. The grip that couldn't hold a ball." },
          { s: 'shinjiro', f: 'neutral', t: "...Huh." },
          { s: 'shinjiro', f: 'neutral', t: "That one I can catch." },
          { n: "He didn't say anything about the other hand, the lent one, the good one that came on at midnight. He sat on the planter holding on with the bad one, and didn't let go, and she understood that that was the answer, and that he'd given it to himself." }
        ] }
      ] },
      { cg: null },
      { n: "Koromaru came back out of the tomatoes with the ball in his mouth and leaves in his ears and a split tomato squashed red down one side of his white coat, delighted with himself, and dropped the ball at Shinjiro's feet this time, not hers, and sat, and waited.", sfx: 'soft' },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah, yeah. You're a good dog. Nobody else up here can catch worth a damn." },
      { n: "He threw it for him, left-handed, out over the garden. Then he got up and went to the tomatoes and began picking the last of them, the small split dark ones, with his right hand, slowly, dropping one in four, and put them in the front of his coat, held up like an apron." },
      { s: 'shinjiro', f: 'neutral', t: "Going over. The plants. Last week of 'em. Gonna save seed off the best one." },
      { s: 'solar', f: 'neutral', t: "For next year." },
      { s: 'shinjiro', f: 'neutral', t: "...Don't make it a thing." },
      { n: "He picked the best one last, the biggest, a deep lopsided red, and didn't put it in his coat with the others. He held it in his right hand all the way down the stairs." },

      { place: 'Iwatodai Dorm · Kitchen', time: 'Night', bg: 'iwatodaidorm-kitchen-night', soft: true },
      { n: "In the kitchen he cut it open on the board and scraped the seeds out with the back of a teaspoon, into a glass of water." },
      { s: 'shinjiro', f: 'neutral', t: "My grandmother did it like this. Only thing anybody in my family ever taught me that I kept." },
      { s: 'shinjiro', f: 'neutral', t: "They sit in the water three days. Go off. Stink. The good ones sink. Then you dry 'em." },
      { n: "He set the glass on the windowsill over the sink, behind the dish soap, where nobody would knock it, and tore a strip off the edge of a newspaper and wrote on it with the pencil from the shopping list and propped it against the glass.", sfx: 'page' },
      { n: "*DON'T TOUCH. SEED.*" },
      { n: "And under it, smaller, after a second, as if it had got out of him before he could stop it." },
      { n: "*next year*" },
      { choose: [
        { t: "(Kiss him by the sink, with the seed glass on the sill behind him.)", notes: 3, flag: 'eqx-shinji-seed-kiss', then: [
          { n: "She kissed him by the sink, with the window black behind him and the seed glass on the sill at his shoulder, and he made a small surprised sound and then didn't make any sound at all." },
          { n: "His good hand went flat on the counter behind her, and the bad one came up to her face, slowly, and she felt it shake against her cheek and then find where it wanted to be and stay." },
          { n: "He tasted of tomato. His coat still smelled of the roof, of leaves and wind and the bitter green of the plants, and she held on to the front of it with both hands as if it might blow away." },
          { s: 'shinjiro', f: 'flustered', t: "...Your hands smell like the plants." },
          { s: 'solar', f: 'happy', t: "So do yours." },
          { s: 'shinjiro', f: 'flustered', t: "Yeah. Well. Don't knock the glass over." }
        ] },
        { t: "(Wash the knife and the board for him. Stand close.)", notes: 2, then: [
          { n: "She washed the knife and the board, and he dried them, standing close enough that his elbow touched hers every time he reached for the next thing, and neither of them moved away, and the tap ran, and the seed glass sat on the sill with its strip of newspaper, and that was all, and it was a great deal." }
        ] }
      ] },
      { n: "At midnight her phone buzzed on her chest. A dot. The red came up through the window, and she lay in it and listened to the dorm, and didn't hear the stairwell door to the roof, and didn't hear it, and didn't hear it, all hour.", sfx: 'beep' },
      { n: "At one, the lights came back, and the phone buzzed again." },
      { phone: [
        { from: 'shinjiro', t: "stayed in bed" },
        { from: 'shinjiro', t: "ball's on the sill. by the seed" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "She held the phone on her chest for a long time." },
      { n: "Then she typed *one in thirty*, and deleted it, and typed *good*, which was his word, and sent that, and lay awake till the window went gray, thinking about a glass of water behind the dish soap with a lopsided summer's worth of seed sinking slowly to the bottom of it, waiting for a year that nobody in the house could promise anybody." }
    ] },
    { after: '10/2', title: '8: be awake for it', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { n: "The cold had come in overnight, the way it sometimes did, as if somebody had opened a door at the far end of the year." }, // Dec 13 2026 (Kat's answers) (rank 8 plays 10/2 to 10/22: it has to be reached before 10/23)
      { n: "The first morning of it there was condensation on the inside of the dorm's windows, and Ken drew a face in it, and then wiped it off with his sleeve before anybody could see, because Ken drew faces in things now and then wiped them off." },
      { n: "The hour was getting longer. Nobody said so at breakfast. Fuuka said so at night, in the command room, with Chenle beside her and a stopwatch on the console between them like a third person: a minute more than last week, then three, then six." },
      { n: "The clock in the lounge stopped at twelve and started again at one, the way it always had, but one came later now; you could feel it in your body, the hour stretched out like a held breath that had gone on a little longer than a breath should." },
      { n: "Shinjiro was at the table. Not the stove. On the table in front of him there was the pot." },
      { n: "His pot. The big one with the dented lid, the one that went down the river road every evening wrapped in a towel for the three men at the long table, and came back every morning, full, still warm, untouched, and was scraped into the bin." },
      { n: "It had come back this morning. It wasn't full. It had been washed. Dried. Polished, nearly. And in the bottom of it, on a folded paper napkin, set out as if for a guest, there was one rice cake." },
      { n: "White. Round. Dusted with flour so fine it lay on the napkin like the first breath of frost on a window." },
      { s: 'shinjiro', f: 'neutral', t: "...Ken brought it up. Said it was on the step like this. Said the lady said *thank you for the stew, dear, tell him he's very kind.*" },
      { s: 'shinjiro', f: 'serious', t: "Haven't touched it. Didn't let Ken touch it. Been sitting here an hour trying to figure out how to throw it out without touching it." },
      { choose: [
        { t: "(Get the tongs.)", notes: 3, then: [
          { n: "She got the tongs out of the drawer, the long steel ones he used for tempura, and handed them to him, and he looked at them, and at her, and something in his face eased by about the width of a grain of rice." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. That's it. That's the answer. An hour I've been sitting here." },
          { n: "He took it out with the tongs, napkin and all, at arm's length, and dropped it in a plastic bag, and knotted the bag, and put the bag in another bag, and knotted that, and took it out to the bins himself and was gone a long time." }
        ] },
        { t: "It's a rice cake. It's just a rice cake.", notes: 1, then: [
          { s: 'shinjiro', f: 'neutral', t: "Yeah? Then you eat it." },
          { n: "She didn't move. He watched her not move, and nodded, as if she'd said something." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. That's what I thought." },
          { n: "He took it out with the tongs, at arm's length, and knotted it in two bags, and took it out to the bins himself and was gone a long time." }
        ] }
      ] },
      { n: "When he came back he washed the pot. Twice.", sfx: 'pot' },
      { n: "Then he filled the sink with hot water and soaked it and went at it a third time with the steel wool, hard, like something that had had something dead in it, and dried it, and put it away at the back of the cupboard, not at the front where it lived." },
      { n: "He didn't fill it again. She noticed, and let it go." },
      { s: 'shinjiro', f: 'neutral', t: "...Not sending it down there anymore. Not to her step. If the dads want stew they can come up the hill and get it. I'll tell 'em. I'll tell 'em myself." },
      { s: 'shinjiro', f: 'neutral', t: "Taejoon'll come. The quiet one. He came up Wednesday and ate two bowls standing up in the lounge and went back down without saying anything. Your other dad, the American one, he won't. He's waiting by the door in case she comes up the road and nobody's there." },
      { s: 'solar', f: 'tender', t: "Two bowls is him talking." },
      { s: 'shinjiro', f: 'neutral', t: "...Figured. He rinsed the bowl after. Dried it. Put it back in the wrong place." },
      { s: 'solar', f: 'smirk', t: "Did you move it?" },
      { s: 'shinjiro', f: 'neutral', t: "No. It's his place now." },

      { n: "There was a box on the counter by the rice cooker. A cardboard box from the greengrocer on the strip, and in it, packed in shredded paper, persimmons. Big ones, the long pointed kind, orange as traffic cones, so hard you could have knocked on them." },
      { n: "She looked at them and her body did a thing before she did. She didn't want to look at persimmons. She knew a tree. She knew whose garden it stood in." },
      { s: 'shinjiro', f: 'neutral', t: "Greengrocer's. Not hers. I asked where they were grown. He showed me the box. Some place up north. Don't look at 'em like that." },
      { s: 'shinjiro', f: 'neutral', t: "They're the bitter kind. Can't eat 'em now, they'd turn your whole mouth inside out. You peel 'em and hang 'em up on strings in a window where the air moves and leave 'em. Six weeks. Seven. They go dark and soft and sweet all on their own. Sugar comes up out of 'em like frost." },
      { s: 'shinjiro', f: 'neutral', t: "...Ready about December. First snow, give or take." },
      { n: "He didn't say what that meant. A man who didn't think past next week had gone to the greengrocer's and bought a box of fruit that wouldn't be any good for two months." },
      { n: "He picked one up in his left hand and the peeler in his right, and began." },
      { n: "It was slow. The right hand held the peeler wrong and the persimmon was hard and slippery, and he took the skin off in short ragged strips instead of one long curl, and swore at every third one, and twice the peeler skidded off and he stopped and looked at his thumb to make sure it was still there." },
      { n: "She took the second persimmon and a knife and sat across from him. They peeled. The kitchen filled up with the smell of them, a cold sweet green smell like the inside of an autumn morning." },
      { s: 'shinjiro', f: 'neutral', t: "Thinner. You're taking half the fruit off with it." },
      { s: 'solar', f: 'smirk', t: "You swore at yours." },
      { s: 'shinjiro', f: 'neutral', t: "Mine started it." },
      { n: "On the fourth one it got away from him." },
      { n: "Wet, peeled, slick as soap, it shot out of his left hand and off the edge of the table, and his right hand, which had been holding the peeler a second before, wasn't holding the peeler anymore; it had let go of it, she never saw it let go, and gone down, fast, and caught the persimmon a foot above the floor." },
      { n: "Caught it. Closed on it. All four fingers and the thumb, round the cold wet fruit, and held." },
      { n: "He didn't move. Neither did she. The peeler, which had dropped, finished rolling across the table and fell off the other side with a small clatter.", sfx: 'fall' },
      { s: 'shinjiro', f: 'surprised', t: "..." },
      { s: 'shinjiro', f: 'surprised', t: "...That's the first thing it ever caught. In the light. The first thing it ever caught that it wasn't trying to." },
      { ifFlag: 'eqx-shinji-lent-no', then: [
        { s: 'shinjiro', f: 'neutral', t: "Haven't been up on the roof in the red. Not since that night. Didn't need to. Look. Didn't need it." }
      ] },
      { ifFlag: 'eqx-shinji-lent-his', then: [
        { s: 'shinjiro', f: 'neutral', t: "Haven't been up on the roof {!in the red!}. Not since that night. Decided. Didn't tell you. Didn't have to tell you. It was mine." }
      ] },
      { ifFlag: 'eqx-shinji-slow-hand', then: [
        { s: 'shinjiro', f: 'neutral', t: "Thought about you. That night on the roof. Caught your hand. Figured if it could do that it could do a ball. Didn't figure it'd do a persimmon." }
      ] },
      { choose: [
        { t: "(Don't say anything. Hold your hand out for the persimmon, the way you held it out for the putty in April.)", notes: 3, then: [
          { n: "She held her hand out across the table. He looked at it, and at the persimmon in his fist, and then put it in her palm, cold and wet and slick, with five dents in its flesh where his fingers had closed, four deep, one shallower, from the thumb." }, // Dec 13 2026 (Kat's answers) (rank 8 plays 10/2 to 10/22: it has to be reached before 10/23)
          { n: "The same marks. The same hand. April's putty, in the autumn, in a piece of fruit." },
          { s: 'shinjiro', f: 'neutral', t: "...Don't. It's disgusting. You can see where I grabbed it." },
          { s: 'solar', f: 'happy', t: "I'm hanging this one in the middle." }
        ] },
        { t: "Again.", notes: 3, then: [
          { n: "He looked at her as if she were insane." },
          { n: "Then he picked up a fresh one, a hard unpeeled one, and tossed it straight up off his left hand, not high, and it came down, and his right hand went for it, and it hit his fingertips and bounced off them onto the table and rolled into the box." },
          { s: 'shinjiro', f: 'happy', t: "...Hah. No. Once. Once is what I got. Once is plenty. I'm not greedy." }
        ] }
      ] },

      { n: "They peeled the rest. Twelve. He tied each one by its stalk to a length of kitchen string with a knot she didn't know, right hand and left together, and when they were done he stood on a chair and hung the strings across the kitchen window, from the curtain hook on one side to the hook on the other, two rows of six, bright orange against the black glass, turning very slowly in the draft from the gap under the sash." },
      { n: "They looked like lanterns. She didn't say that. They'd both had enough of lanterns." },
      { n: "He got down off the chair and stood back and looked at them, with his arms folded, the way he looked at a pan he'd just seasoned, and she saw his hand go to his coat, on the back of the chair by the door. To a pocket." },
      { ifChoice: { 'asks.shinjiro': 'choose' }, then: [
        { n: "The right pocket. The winter sheet. The one he'd written in June with his fist round the pen and his arm shaking from the shoulder, twenty minutes, face down on the counter, that she'd never seen." },
        { n: "He took it out. He didn't unfold it straight away. He stood there with it in his hand, folded, and looked at the persimmons, and not at her." },
        { s: 'shinjiro', f: 'neutral', t: "...Said I'd read it when I knew I'd get there. Don't know that. Nobody knows that. Figured I'd read it anyway. While there's still time to be wrong." },
        { n: "He unfolded it. The hospital's crest. *What do you want to be able to do by winter?* And in the box, in a hand that leaned and lurched and had gone over every line twice, the pencil dug into the paper so deep she could have read it from the back:" },
        { n: "*be awake for it*" }
      ] },
      { ifChoice: { 'asks.shinjiro': 'no' }, then: [
        { n: "The left pocket. The one that was his. He took out a sheet she hadn't seen, crisp, folded only once, with the hospital's crest at the top." },
        { s: 'shinjiro', f: 'neutral', t: "Asked her for a new one. At the last appointment. She looked at me like I'd asked her out. Wrote it there. In the waiting room. Nine minutes. Getting faster." },
        { s: 'shinjiro', f: 'neutral', t: "...Said I'd write a real one. Myself. So." },
        { n: "He unfolded it. *What do you want to be able to do by winter?* And in the box, in a hand that leaned and lurched and had gone over every line twice:" },
        { n: "*be awake for it*" }
      ] },
      { ifChoice: { 'asks.shinjiro': 'yes' }, then: [
        { n: "The right pocket. Her sheet. He took it out and unfolded it and looked at it, her neat print, the print she used for forms, *Be here next summer*, and smiled at it, a little, like a man whose bus timetable had turned out to be right." },
        { s: 'shinjiro', f: 'neutral', t: "...Still doing what it says. Easiest thing I ever did. Somebody else wanted it." },
        { choose: [
          { t: "Write your own. Please. Under it. Anything.", notes: 3, then: [
            { n: "He looked at the space under her line. He picked up the pencil from the shopping list.", sfx: 'scratch' },
            { n: "He held it over the paper in his fist, the way he'd held it in April, and his arm shook, and nothing came out of the end of it, not a letter, not a mark; he held it there so long the tip touched down and left one small gray dot, and he looked at the dot, and put the pencil down." },
            { s: 'shinjiro', f: 'sad', t: "...Can't think of anything. Isn't that funny. Had a whole thing. Now I go to look and there's nothing in there. Like a cupboard somebody cleaned out." },
            { s: 'shinjiro', f: 'neutral', t: "Yours is fine. Yours is good. Later. I'll do one later." }
          ] },
          { t: "(Say nothing. Watch him fold it up again.)", notes: 2, then: [
            { n: "He folded it along its soft creases and put it back in the right pocket and patted it, as if for keys, and went back to looking at the persimmons, easy, a man with a plan somebody else had made him, and she sat at the table and felt the cold come in under the sash and go all the way through her." }
          ] }
        ] },
        { n: "He didn't say anything else about it, and neither did she, and the twelve persimmons turned in the window in the draft." }
      ] },
      { ifChoice: { 'asks.shinjiro': 'yes' }, then: [], else: [
        { s: 'shinjiro', f: 'sad', t: "...Slept through the last one. All of it. December, January, the snow, New Year. Lay in that bed by the window with my eyes shut while it snowed on the bay, and you came every day and sat in the chair and told me about it, and I didn't hear a word." },
        { s: 'shinjiro', f: 'neutral', t: "Want to see it. That's all. Want to be up for it. Want to be standing in a kitchen when it starts, with something in the oven, and look out the window, and go, huh, there it is." },
        { n: "He folded the sheet and put it in the left pocket. Then he looked at her, straight at her, for the first time since he'd taken it out, and she watched it take him, the whole length of him, a man who had never once in his life asked anybody for anything he could have done without." },
        { s: 'shinjiro', f: 'serious', t: "...First snow. When it comes. {_Wake me up for it._} Bang on the door. I don't care what time it is." },
        { s: 'shinjiro', f: 'serious', t: "That's me asking. For me. Not for anybody else. Don't make it a thing." },
        { choose: [
          { t: "I'll wake you up. Whatever time it is.", notes: 3, flag: 'eqx-shinji-first-snow', then: [
            { s: 'shinjiro', f: 'neutral', t: "...Good." },
            { n: "He said it the way he said it over an empty plate. Like something had been eaten that he'd been worried about." }
          ] },
          { t: "(Get up. Write it on the calendar by the fridge. FIRST SNOW: WAKE SHINJI.)", notes: 3, flag: 'eqx-shinji-first-snow', then: [
            { n: "She got up and took the pen off its string and wrote it on the dorm's calendar, the big one by the fridge with Mitsuru's operations in red and Fuuka's library returns in green, in the first box of December, because nobody knew which day it would be: *FIRST SNOW: WAKE SHINJI.*" },
            { n: "He watched her do it with his arms folded." },
            { s: 'shinjiro', f: 'flustered', t: "...Everybody's gonna see that." },
            { s: 'solar', f: 'neutral', t: "Yes." },
            { s: 'shinjiro', f: 'flustered', t: "Aki's gonna see that." },
            { s: 'solar', f: 'happy', t: "Then he'll wake you up too." }
          ] }
        ] }
      ] },

      { n: "It was late. The persimmons turned in the window. Upstairs a door banged, and Junpei called down the stairs to ask if anyone had seen his charger, and nobody answered, and he went away again. The red was two hours off and getting nearer every night.", sfx: 'slam' },
      { n: "Shinjiro sat down in his chair by the door. The chair he'd moved a place in, in June, toward hers." },
      { n: "He put his elbows on the table and looked at her across it, and his right hand lay on the wood between them, open, still, the hand that had caught one ball in thirty and one persimmon in twelve." },
      { s: 'shinjiro', f: 'neutral', t: "...Everybody in this house wants something off you. You notice? You walk in a room and they all turn round. Your three dads. Aki. The girls. The lady down the hill, God knows." },
      { s: 'shinjiro', f: 'neutral', t: "I don't. Never did. Thought that was the one good thing about me." },
      { s: 'shinjiro', f: 'serious', t: "...So I'm just gonna ask what I am to you. Once. And then whatever it is, it's fine. I mean that. I'll still burn Ken his toast. I'll still text you at twelve." },
      // CG: eqx-be-awake — a dorm kitchen at night, two strings of peeled orange persimmons hanging across a black window, a tall young man in a long coat sitting at the table with his right hand open on the wood, looking up at a girl across from him, a calendar by the fridge with something written in its December box.
      { cg: 'eqx-be-awake' },
      { route: [
        { t: "I'm in love with you. I have been since a kitchen at one in the morning.", route: 'romance', notes: 3, then: [
          { n: "For a moment he only sat there. His hand on the table closed, slowly, the slow ones last, on nothing, and opened again, as if checking it still worked." },
          { s: 'shinjiro', f: 'flustered', t: "...Which kitchen. There's been a lot of kitchens." },
          { s: 'solar', f: 'flustered', t: "All of them." },
          { n: "He got up. He came round the table, not fast, the way he did everything now, his weight on the left; and she stood up to meet him, and he stopped in front of her with the persimmons turning behind him in the black window, and looked at her as if he were reading a recipe he'd been told was too hard for him." },
          { s: 'shinjiro', f: 'flustered', t: "...Don't say that kind of thing to a guy who can't feel half his hand. He's gonna drop something." },
          { n: "Then he kissed her. Not slowly, this time. Not like he'd read the packet. Like something he'd held at the back of a cupboard for a long time, behind the good pot, and had finally decided to take down and use, and to hell with saving it." },
          { n: "His good hand in her hair and the other at her waist, shaking, holding on, pulling her in against him until the edge of the counter was at her back and the whole cold kitchen had gone warm." },
          { n: "She heard the persimmon strings creak on their hooks. She heard her own breath, and his, and a sound he made against her throat that she was going to keep for the rest of her life, whichever life that was.", sfx: 'creak' },
          { ifFlag: 'eqx-shinji-stayed-night', then: [
            { s: 'shinjiro', f: 'flustered', t: "...Upstairs. Before Junpei finds his charger." },
            { n: "They went up the back stairs in the dark with her hand in his, his right one, his own, the grip that dropped twenty-nine in thirty and didn't drop her once, and the last thing she saw before his door shut behind them was the strip of light under it from the hall, and his coat, falling off the hook." }
          ], else: [
            { s: 'shinjiro', f: 'flustered', t: "...Not here. Junpei's looking for his charger. He'll come down. He'll write it in the book." },
            { s: 'solar', f: 'happy', t: "So take me somewhere he won't." },
            { n: "He looked at her for a long second, his hair in his eyes, breathing as if he'd carried something up a hill." },
            { n: "Then he took her hand, the right one, his own, the grip that dropped twenty-nine in thirty and didn't drop her once, and took her up the back stairs in the dark, and the last thing she saw before his door shut behind them was his coat, falling off the hook." }
          ] },
          { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Early Morning', bg: 'green-bedroom', soft: true },
          { n: "She woke because it was cold. The window was open a crack, the way he kept it, and the autumn air had come in over them in the night and found every place the blanket didn't, and she lay with her nose in his shoulder and her feet against his shins and didn't want to move ever again." }, // Dec 13 2026 (Kat's answers) (rank 8 plays 10/2 to 10/22: it has to be reached before 10/23)
          { n: "He was awake. He'd been watching the window. The sky in it was going from black to the dark blue that comes before anything else, and he was looking at it with an expression she hadn't seen on him before, careful, patient, like a man watching a pot he'd been told not to lift the lid off." },
          { s: 'shinjiro', f: 'neutral', t: "...Not yet. Too warm. Checked." },
          { s: 'solar', f: 'neutral', t: "Checked what?" },
          { s: 'shinjiro', f: 'neutral', t: "{.Snow.}." },
          { s: 'shinjiro', f: 'happy', t: "...It's nowhere near. I know. I just looked. Gonna look every morning now. You did that. Don't make it a thing." } // Dec 13 2026 (Kat's answers) (rank 8 plays 10/2 to 10/22: it has to be reached before 10/23)
        ] },
        { t: "You're family. You were family before any of this. You're stuck with it.", route: 'friend', notes: 3, then: [
          { n: "He looked at her for a long moment. And then something in his shoulders went down, not the inch she'd seen before but further, all the way, the way a man's shoulders go when he takes off a bag he's carried so long he'd stopped knowing it was there; and something else went across his face behind it, quick, and was put away, carefully, at the back of the cupboard." },
          { n: "She saw it go. She let him put it there. It was his." },
          { s: 'shinjiro', f: 'neutral', t: "...Family." },
          { s: 'shinjiro', f: 'happy', t: "Hah. Never had one I'd pick. Yeah. Okay. Stuck with it." },
          { s: 'shinjiro', f: 'neutral', t: "Then New Year's mine. Soba. For the whole house. The dads too. Nobody else touches the pot. I'll make it from scratch. The noodles. With this hand." },
          { s: 'solar', f: 'neutral', t: "That's four hours of noodles." },
          { s: 'shinjiro', f: 'neutral', t: "Yeah. So you're cutting. Family cuts." },
          { s: 'solar', f: 'smirk', t: "You've seen me with an onion." },
          { s: 'shinjiro', f: 'neutral', t: "Yeah. That's why you start now. Carrots first. Carrots forgive you." },
          { n: "He reached across the table and put his right hand over hers, briefly, like a man tapping a counter to say *done*, and took it back. It was shaking. It didn't stop for her. Nobody had asked it to.", sfx: 'tap' },
          { n: "He told her how thin the dough had to go, twice, and showed her on the edge of the table with his thumb, and she didn't remind him he'd said it already. It was more than he'd ever said to her about a day that far off." }
        ] }
      ] },
      { cg: null },
      { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', soft: true },
      { n: "Later, she went down for water. She didn't know why she went down; she wasn't thirsty. The kitchen was dark." },
      { n: "The red was coming in at the window round the edges of the persimmons, turning their orange to something darker, the color of the inside of a mouth, and they turned slowly on their strings, twelve of them, and she stood in the doorway and counted them twice." },
      { n: "His coat was on the back of his chair by the door. Somebody had hung it there." },
      { n: "The long one, the only one he had, the one he'd worn on the hospital roof and on the bridge and down the Well every time; its hem was frayed where he caught it on the rope, and its pockets were full of folded paper, and she'd seen it a thousand times." },
      { n: "She looked at it now as if she'd been told to remember it." },
      { n: "At one, upstairs, her phone buzzed." },
      { phone: [
        { from: 'shinjiro', t: "you eat" },
        { from: 'shinjiro', t: "dont answer that. i watched you" },
        { from: 'shinjiro', t: "theyre turning. the persimmons. 7 weeks" }
      ], contact: 'Shinjiro Aragaki' },
      { n: "Seven weeks. She lay in the dark and counted forward on her fingers, under the blanket, toward the snow, and got to the cold end of the year, and stopped there, with her hand closed on the number, and didn't count any further, and didn't know why." } // Dec 13 2026 (Kat's answers) (rank 8 plays 10/2 to 10/22: it has to be reached before 10/23)
    ] },
    // Rank 9 (after 12/19, the first snow in calendar.js): only ever plays on the path where he lived through 10/23 (deadLink).
    // Opens on the snow at ten to five that morning (Solar wakes him, rank 8's eqx-shinji-first-snow, always set on the path
    // where he lives), then the kitchen in the evening: the twelve persimmons from October are ready (hoshigaki), and his
    // chest (three healed lines from 10/23; the long coat mended by Miseon after 11/22 [INVENTED]). Branches on ifRoute
    // romance / friend, ifEvent eqx-1221 (if the meter only fills after the eclipse: he checked the box's label again),
    // eqx-shinji-lent-no / -his, eqx-shinji-slow-hand. Sets eqx-shinji-snow-up (cosmetic). Romance: his room, cut away.
    { after: '12/19', title: '9: there it is', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { place: 'Iwatodai Dorm · Hallway', time: 'Early Morning', bg: 'iwatodaidorm-hallway', music: 'tender' },
      { ifBefore: '12/20', then: [ // Dec 13 2026 (Kat's answers) (rank 9 can play after 12/19)
        { n: "It started at ten to five in the morning on the nineteenth of December, a Sunday, in the dark, with nobody awake to see it but her." }
      ], else: [
        { n: "It started at ten to five in the morning, in the dark, with nobody awake to see it but her." }
      ] },
      { n: "She hadn't set an alarm. She hadn't needed to." },
      { n: "She'd been waking at four for two weeks, every morning, and going to her window, and looking at the sky over the bay for anything in the dark that moved differently from rain; and every morning there'd been nothing, and she'd got back into bed with her feet cold and lain there till seven." }, // Dec 13 2026 (Kat's answers) (rank 9 can play after 12/19)
      { n: "This morning she went to the window and something went past it. Slowly. One. Then another. Big, soft, lit from below by the streetlamp, coming down out of the dark the way paper comes down out of a high window, turning." },
      { n: "She didn't put shoes on. She went down the hall in her socks and didn't knock. She'd been told not to. *Bang on the door,* he'd said. She banged on the door.", sfx: 'steps-carpet' },
      { n: "He opened it before her hand had come down the second time. He was dressed. Coat and all. The long one, mended now down the front where it had come apart in three ribbons on the steps in October." },
      { n: "Miseon had taken it off the back of his chair in November without a word to anyone and given it back three days later with the seams so small you'd have had to look for them, and he'd stood in the kitchen holding it and not said thank you, and worn it every day since." },
      { s: 'shinjiro', f: 'neutral', t: "...Been up since three. Didn't want to miss it. Figured if I was up you couldn't wake me, and then it wouldn't count. So I sat on the bed. In the dark. Like an idiot. Waiting for you to bang." },
      { s: 'solar', f: 'smirk', t: "You didn't let me finish. I had a whole second one coming." },
      { s: 'shinjiro', f: 'neutral', t: "You got one in. One counts." },
      { s: 'shinjiro', f: 'neutral', t: "Is it." },
      { s: 'solar', f: 'neutral', t: "It is." },
      { n: "He went past her down the hall to the window at the end, the big one over the stairs, and stood at it with his hands at his sides, and looked out." },
      { n: "It was coming down properly now. Over the dorm street, over the roofs, over the bay where it went into the black water and vanished, and onto the street under the lamp where it was already beginning, very faintly, to stay; the first white on the dark asphalt like breath on a mirror." },
      { n: "He watched it for a long time. She stood beside him and watched him watch it." },
      // CG: eqx-there-it-is — the dark top-floor hallway of a dormitory before dawn, Shinjiro Aragaki in a long mended coat standing at a big window with his right hand flat on the cold glass, Solar beside him in pajamas and socks, both watching the first snow come down past the streetlamp over the roofs and the black bay.
      { cg: 'eqx-there-it-is' },
      { s: 'shinjiro', f: 'neutral', t: "...Huh. There it is." },
      { n: "That was all he said. He said it exactly the way he'd said in October that he wanted to; *look out the window, and go, huh, there it is*." },
      { n: "He said it to the glass, very quietly, and then his right hand came up, the bad one, and lay flat on the cold window, fingers spread, as if on the side of something alive, to feel it breathing." },
      { flag: 'eqx-shinji-snow-up' },
      { cg: null },
      { ifRoute: 'romance', then: [
        { n: "After a while he took his hand off the glass and put his arm round her instead, without looking away from the window, and pulled her in against his side under the open coat, into the warm of him, and she put her cold feet on top of his boots, and he let her." },
        { s: 'shinjiro', f: 'neutral', t: "...Your feet are freezing. You came down the hall in your socks. You're an idiot." },
        { s: 'solar', f: 'neutral', t: "You said bang on the door." },
        { s: 'shinjiro', f: 'happy', t: "...Yeah. I did. Hah. I did say that." }
      ], else: [
        { n: "After a while he took his hand off the glass and looked at her sideways, and then down at her feet, in her socks, on the cold boards." },
        { s: 'shinjiro', f: 'neutral', t: "...You came down the hall in your socks." },
        { s: 'solar', f: 'happy', t: "You said bang on the door." },
        { s: 'shinjiro', f: 'happy', t: "...Yeah. Yeah, I did. Go put shoes on. Then come down. I'm making something hot. You're family. Family gets something hot when they bang on a door at five." }
      ] },

      { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender', soft: true },
      { n: "By evening the snow had stopped and the street was white and the bay was black and the whole dorm smelled of the stew he'd been making since two. He was at the table, not the stove, when she came in. On the table, on a plate, twelve persimmons." },
      { n: "The ones from October. Off their strings in the window, where they'd hung for eleven weeks in the moving air. They didn't look like persimmons any more." },
      { n: "They'd gone dark, the deep brown-orange of old amber, shrunk to half their size, soft, wrinkled, and dusted all over with a fine pale bloom, white, like frost, like sugar, that had come up out of them by itself." },
      { n: "She looked at the white bloom on them and her body did the thing it did now, before she could stop it. Cold in the hands. A step back. She knew a white dust that lay on things." },
      { s: 'shinjiro', f: 'neutral', t: "...It's sugar. It comes out of 'em. That's how you know they're done. It's the fruit's own sugar coming out the skin." },
      { s: 'shinjiro', f: 'neutral', t: "Not flour. I know what you're thinking. Checked. Licked my finger. It's sugar. It's just what happens when you leave something alone long enough in the right air." },
      { s: 'solar', f: 'neutral', t: "You licked it. To find out." },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah. Heard it when I said it. Somebody had to. Wasn't gonna be you." },
      { ifEvent: 'eqx-1221', then: [
        { s: 'shinjiro', f: 'serious', t: "And I checked the box again. After the twenty-first. Went to the greengrocer. Made him show me the label. Some farm in Fukushima. I rang 'em. Asked the old guy what color his tree was. He thought I was insane. Said it was a tree-colored tree." },
        { s: 'shinjiro', f: 'neutral', t: "Not hers. I'd have thrown 'em off the bridge. I'd have thrown the strings off the bridge." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Sit down. You get the first one. The middle one. The one with the dents in it." },
      { n: "He'd hung it in the middle, in October; she'd made him. The one he'd caught." },
      { n: "It was still there among the others on the plate, and you could see them still, faintly, four deep and one shallower, the shape of a hand that had closed on it once without being told to, sunk into the dark sweet flesh and kept." },
      { choose: [
        { t: "(Eat it. All of it. Slowly.)", notes: 3, then: [
          { n: "She ate it. It was soft and dense and chewy at the skin, and inside, at the heart, almost like jelly, and so sweet it was nearly something else, honey or dates or the smell of a sunny room, and it tasted of October and of a window and of eleven weeks of nobody touching it." },
          { n: "He watched her eat it with his arms folded, braced, the way he watched people eat everything, as if waiting for a verdict on something bigger than the food." },
          { s: 'solar', f: 'sad', t: "It tastes like waiting." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. That's the recipe. That's the whole recipe. Hang it up and don't touch it and be there when it's done." }
        ] },
        { t: "(Tear it in half. Give him the half with the dents.)", notes: 3, then: [
          { n: "She tore it in half. It came apart soft and dark and sticky, with a jelly heart, and she held out the half with the four deep dents and the shallow one in it, across the table, to him." },
          { n: "He looked at it. At his own hand, sunk into the fruit, kept. Then he took it and ate it in one bite, looking at her the whole time, and chewed for a long while, and swallowed, and looked at the table." },
          { s: 'shinjiro', f: 'neutral', t: "...Good. That's good. That's real good. Don't tell Ken I said that, he'll want to do one." }
        ] }
      ] },
      { n: "He unbuttoned the top of his shirt. Not for her. Out of habit, the way he did it in the evenings now when the kitchen was warm, because the scar pulled." },
      { n: "Three lines across his chest from the left shoulder down toward the right side, pale now, pink at the edges, healed straight and clean the way Yukari's hands had told them to." },
      { s: 'shinjiro', f: 'neutral', t: "Aches in the cold. Yukari says it'll go. Your American mom says hers doesn't. They compare. In the kitchen. Like old guys comparing knees." },
      { s: 'solar', f: 'smirk', t: "Who wins?" },
      { s: 'shinjiro', f: 'neutral', t: "She does. Every time. Don't ask me how you win at that." },
      { s: 'shinjiro', f: 'neutral', t: "...Your dad came down last week. The American one. Sat where you're sitting. Ate a bowl. Didn't say anything. Then he put his hand on the table. Like that. Next to mine. Not on it. Next to it. Sat there with his hand next to mine for ten minutes. Then went to bed." },
      { s: 'shinjiro', f: 'flustered', t: "Weirdest thing that ever happened to me. And I've been dead. {|}Basically." },
      { choose: [
        { t: "He doesn't know how to say thank you. Neither do you.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Nope. Neither of us. Good. Then we're square. He sits there, I sit here. Nobody has to say anything." },
          { s: 'shinjiro', f: 'neutral', t: "Gonna make him curry Thursday. He holds his chopsticks wrong. I told him. In October. He's been practicing. I can tell. He's still doing it wrong." }
        ] },
        { t: "(Put your hand on the table next to his.)", notes: 3, then: [
          { n: "She put her hand on the table, flat, next to his. Not on it. Next to it. The way her father had. He looked down at the two hands on the wood, side by side, his right one, the bad one, still a little curled, and hers." },
          { s: 'shinjiro', f: 'neutral', t: "...Runs in the family, then." },
          { n: "He didn't move his hand. Neither did she. After a while his little finger moved, a centimeter, on its own, and touched the side of hers, and stayed." }
        ] }
      ] },
      { ifRoute: 'romance', then: [
        { n: "Later, with the stew pot soaking and the kitchen dark but for the light over the stove, she found him at the window again, looking at the snow lying white in the street under the lamp, his coat on the chair, his shirt still open at the top." },
        { s: 'shinjiro', f: 'neutral', t: "...I'm gonna say a thing and you're gonna not make it a thing." },
        { s: 'shinjiro', f: 'serious', t: "I thought about the steps. In October. A lot. I think about 'em every night. I got my hand on your dad's collar and I pulled and I thought, that's it, that's the trade, I go down instead, fine. That's what I was built for. I didn't think about anything else." },
        { s: 'shinjiro', f: 'sad', t: "And then it caught me across the front and I sat down on the steps and I was still there. And I didn't know what to do. Nobody ever told me what you do after you didn't die." },
        { s: 'shinjiro', f: 'neutral', t: "...This, I guess. Persimmons. Snow. Banging on doors. {.You.}." },
        { n: "She went to him. She put her hands flat on his chest, inside the open shirt, on the three pale lines, very lightly, the way he'd put his hand on the cold glass that morning, to feel it breathing." },
        { n: "He went still under them. Then he breathed out, long and rough through his nose, and put his own hand over both of hers and held them there." },
        { n: "He kissed her by the window with the snow behind him, slow, the way you'd eat something you'd waited eleven weeks for; and then not slow; and the stew pot ticked in the sink as it cooled, and somewhere upstairs somebody was laughing at something on the television, and Shinjiro said against her mouth *upstairs*, and then, *now*, and then, *I'm not asking, I'm telling you where I'm going*, which he'd stolen from Mitsuru, and she laughed, and he took her hand, his right, his own, and went.", sfx: 'tick' },
        { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'green-bedroom', soft: true },
        { n: "She woke at three because the window was open a crack, the way he kept it, and the snow-cold had come in over them and found every place the blanket didn't. He was awake. Of course he was." },
        { n: "He was lying on his back with her head on the three lines on his chest, rising and falling, and his right hand in her hair, and he was looking at the window, where it had started again, softly, in the dark." },
        { s: 'shinjiro', f: 'neutral', t: "...Again. Look. Second one." },
        { s: 'solar', f: 'neutral', t: "Do you want me to bang on the door?" },
        { s: 'shinjiro', f: 'happy', t: "...Nah. Saw it myself. Woke up for it. All by myself." },
        { s: 'solar', f: 'smirk', t: "Then shut the window. All by yourself." },
        { s: 'shinjiro', f: 'neutral', t: "No." },
        { n: "He pulled the blanket up over her shoulder instead, with the bad hand, and got it there on the second try." }
      ], else: [
        { ifFlag: 'dead.junpei', then: [
          { n: "Later, the whole house came through the kitchen one by one, the way it did on nights he'd made stew, bowl in hand, Ken and the girls and the fathers, and he served every one of them himself and didn't let anybody else touch the ladle.", sfx: 'pot' }
        ], else: [
          { n: "Later, the whole house came through the kitchen one by one, the way it did on nights he'd made stew, bowl in hand, Junpei and Ken and the girls and the fathers, and he served every one of them himself and didn't let anybody else touch the ladle." }
        ] },
        { n: "Each of them he gave one of the eleven persimmons left on the plate, cut in quarters, on the side of the bowl, without saying what it was." },
        { n: "Mrs. Kim ate hers and burst into tears, and said something long in Korean into her napkin." },
        { s: 'yunjin', f: 'tender', t: "She says her mother used to make these. Hung them on the veranda every winter. She says she'd forgotten until right now." },
        { n: "Shinjiro stood at the stove with the ladle and went red to the ears." },
        { s: 'shinjiro', f: 'flustered', t: "...It's just fruit." },
        { n: "He said it to the pot, and gave her another quarter." },
        { s: 'shinjiro', f: 'neutral', t: "...Family dinner. First one I ever made on purpose. Don't make it a thing." },
        { s: 'solar', f: 'happy', t: "It's a thing." },
        { s: 'shinjiro', f: 'flustered', t: "...Eat your quarter." }
      ] }
    ] },
    // Rank 10, MAX (after 1/9, Sunday: the kitchen windowsill in January, then the roof garden under snow). His own goal sheet,
    // written by himself for the first time: "by summer". The tomato seed saved in rank 7 (*DON'T TOUCH. SEED.* / *next year*)
    // is started in an egg carton on the sill over the sink. He asks for a future for himself; Solar's answer never becomes an
    // ask of her (no tally). Reads ifRoute romance / friend, xmas-shinjiro (the curry at Christmas), eqx-shinji-snow-up,
    // eqx-shinji-iron-pan, eqx-shinji-lent-*, ifEvent eqx-0120 (if the meter only fills after the Kept), dead.aigis. Sets
    // eqx-shinji-sheet-his (always: his own sheet) and eqx-shinji-seed-hers (Solar plants one cell) or eqx-shinji-seed-his
    // (he plants them all). Cosmetic. Ranks 11-15 (February) follow.
    { after: '1/9', title: '10: by summer', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { n: "In January he cleared the windowsill. The one over the sink, where the persimmons had hung, where the jar with the seed in it had sat since the autumn, dried now, with its strip of newspaper taped to the side, *DON'T TOUCH. SEED.* and under it, smaller, *next year*." },
      { n: "Nobody had touched it. Ken had dusted round it. Koromaru had once sniffed it and been told, quietly, that he'd be eating kibble till he was dead." },
      { n: "Now the jar was on the table. Beside it, an egg carton. Twelve cells. A bag of compost from the hardware shop on the Strip. A spoon. And a sheet of paper, face down.", sfx: 'bag' },
      { ifFlag: 'xmas-shinjiro', then: [
        { n: "He'd made the curry on Christmas Eve. For her. It had tasted of nothing but food. She'd said so." },
        { n: "He'd turned round to the sink and stood with his hands on the edge of it for a while, and she'd put her forehead between his shoulder blades. She thought about that every time she came into the kitchen now; she thought he did too." }
      ], else: [
        { n: "He'd made the curry on Christmas Day. For the whole house. A bowl for everyone." },
        { n: "He'd said *by Christmas*, in the summer, and it was Christmas, and he'd made it, and stood at the stove with the ladle while the whole house ate it, and nobody said anything for a long time because they were eating, and that, he'd said afterward, was the only review he'd ever wanted." } // Dec 13 2026 (Kat's answers) (head count loosened)
      ] },
      { ifEvent: 'eqx-0120', then: [
        { n: "His hands had been raw for a week after the twentieth. He'd pulled people out of the rows with them, both of them, in the red, in the field, the right one as well, and the right one had held." },
        { n: "He didn't talk about the field. He'd come up the rope at dawn and gone straight to the kitchen and made rice for everyone who came up after him, and stood at the stove until the last of them had eaten, and then sat down on the kitchen floor with his back to the cupboards and slept there for four hours. Ken had put a blanket on him." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Sit. Don't touch the jar. I'm gonna do a thing and I want somebody watching so I can't back out." },
      { s: 'solar', f: 'smirk', t: "Do I get to know what the thing is?" },
      { s: 'shinjiro', f: 'neutral', t: "No. You get to watch." },
      { n: "He turned the sheet of paper over." },
      { n: "The hospital's crest at the top. The therapist's form, the same as the others, one more, from the last appointment in December when she'd signed him off for good. *What do you want to be able to do by summer?* And the box, under it, empty." }, // Dec 13 2026 (review) (how many forms he got depends on asks.shinjiro)
      { s: 'shinjiro', f: 'neutral', t: "Asked her for one more. At the last appointment. She looked at me funny. Said I didn't need it, I was discharged. I said I know. I said I want one anyway. To keep." },
      { s: 'shinjiro', f: 'neutral', t: "First one, *hold a pan*, I wrote with my fist like a kid with a crayon. Then couldn't look at it for four months." }, // Dec 13 2026 (review) (he wrote the first sheet himself in rank 1; the winter sheet differs on each asks.shinjiro path)
      { s: 'shinjiro', f: 'serious', t: "This one I'm writing in front of somebody. With the hand. And then it's mine. And I'm not gonna show it to anybody till summer. Not even you." },
      { s: 'solar', f: 'smirk', t: "And if I guess?" },
      { s: 'shinjiro', f: 'neutral', t: "You'll guess. Keep it to yourself." },
      { n: "He picked up the pencil. In his right hand. Not in his fist. In his fingers, as a pencil is meant to be held, the thumb and the first two, and it shook, a little, and he waited for it to stop, and it mostly did." },
      { n: "He wrote. She didn't look. She looked at his face instead, while he did it, and that was worse, and better: the concentration, the jaw set, the tongue just at the corner of his mouth like Ken's, the hair in his eyes he didn't push back, a man doing a hard thing slowly and on purpose and not for anybody else.", sfx: 'scratch' },
      { n: "It took a minute and a half. She counted, without meaning to." },
      { n: "He put the pencil down and folded the sheet in half, and in half again, and put it in his left pocket, the one that was his, and patted it, as if for keys." },
      { flag: 'eqx-shinji-sheet-his' },
      { s: 'shinjiro', f: 'neutral', t: "...There. Done. A minute and a half. Getting faster." },
      { s: 'shinjiro', f: 'neutral', t: "It's not for anybody. It's not *be here for her*. It's not *don't let 'em down*. It's not even *be awake*. It's mine. {_A thing I want._} By summer. For me." },
      { s: 'shinjiro', f: 'flustered', t: "...Took me twenty years to want a thing for me. And a minute and a half to write it down. Don't make it a thing." },
      { choose: [
        { t: "I'm not making it a thing. I'm just proud of you.", notes: 3, then: [
          { s: 'shinjiro', f: 'flustered', t: "...That's a thing. That's exactly what making it a thing is." },
          { n: "He looked at the table. Then he looked at her, quickly, like checking a pan, and away. His ears had gone red. He didn't tell her to take it back." }
        ] },
        { t: "(Say nothing. Pick up the jar of seed and hand it to him.)", notes: 3, then: [
          { n: "She picked up the jar, *DON'T TOUCH*, and he made a noise at her touching it, and she held it out to him across the table anyway, and he took it, and they both looked at it in his hand: a little drift of pale flat seeds at the bottom, dried, from the best tomato of the summer, from a roof, from an autumn evening before anything." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Okay. You're allowed to touch it. You and me. Nobody else." }
        ] }
      ] },
      { n: "He showed her how. A spoon of compost in each cell, pressed down, not hard; a finger poked in, one knuckle deep; one seed, two at most, in the bottom of the hole; then compost over, and a little water from his cupped hand, not the jug, so it wouldn't wash them out. Twelve cells." },
      { s: 'solar', f: 'neutral', t: "Why two? In case one doesn't come up?" },
      { s: 'shinjiro', f: 'neutral', t: "In case one doesn't. You don't say that in front of 'em." },
      { s: 'shinjiro', f: 'neutral', t: "It's too early. Way too early. Everybody'll say so. They'll come up leggy and stupid in a window in January and want to be outside in March, and it'll be too cold." },
      { s: 'shinjiro', f: 'neutral', t: "Doing it anyway. Kitchen's warm. Stove's on all day. They'll be all right if somebody keeps an eye on 'em. Turn 'em to the light so they don't lean." },
      { s: 'shinjiro', f: 'neutral', t: "...That's me. I'm somebody. I'm gonna keep an eye on 'em." },
      { choose: [
        { t: "(Plant one. Just one cell. With your own finger.)", notes: 3, flag: 'eqx-shinji-seed-hers', then: [
          { n: "She held out her hand. He looked at it, and at the carton, and then tipped two seeds into her palm, pale, flat, light as nothing, and pointed at a cell, the corner one, without a word." },
          { n: "She poked the hole one knuckle deep, and dropped them in, and covered them, and pressed, not hard, and he cupped water in his right hand and let it run over the cell from between his fingers, and it didn't spill." },
          { s: 'shinjiro', f: 'neutral', t: "...That's yours. Corner one. I'll know which. I'll turn it to the light with the rest." },
          { s: 'shinjiro', f: 'serious', t: "Doesn't mean anything. You don't have to be here to eat it. It's a tomato. It'll grow whether you're here or not. That's the good thing about 'em." }
        ] },
        { t: "(Watch him do all twelve. Hand him the spoon each time.)", notes: 3, flag: 'eqx-shinji-seed-his', then: [
          { n: "She handed him the spoon, every cell, and he did every one himself, slowly, twelve, the right hand doing the fine part, the poking and the dropping, the left doing the rest, and he didn't drop a single seed, and at the end he cupped the water in his right palm and let it run over the whole carton from between his fingers, row by row, and it didn't spill." },
          { s: 'shinjiro', f: 'neutral', t: "...All twelve. Didn't drop one. You see that? Didn't drop one." }
        ] }
      ] },
      { n: "He put the carton on the sill over the sink, where the persimmons had hung, and turned it a quarter turn toward the window, and stood back and looked at it with his arms folded, the way he looked at a pan he'd just seasoned." },
      { n: "Then he wrote a new strip of tape and stuck it on the front of the carton, and she read it upside down.", sfx: 'scratch' },
      { n: "*DON'T TOUCH. SUMMER.*" },
      { s: 'solar', f: 'smirk', t: "How long before I'm allowed to look?" },
      { s: 'shinjiro', f: 'neutral', t: "Look all you want. Looking's free. Seven days, the lady at the hardware shop said. If it's warm. She said a lot of things. Sold me the big bag." },

      { place: 'Iwatodai Dorm · Rooftop', time: 'Night', bg: 'iwatodaidorm-roof-night-snow', music: 'night', soft: true },
      { n: "Afterward he wanted to go up on the roof. He didn't say why." },
      { n: "They went up the back stairs in their coats and out onto the roof, and it was white, all of it, the snow from the week before lying unmelted on the gravel and the edges of the planters and the laundry line, and the planters themselves were long white shapes with nothing in them, the tomato stakes sticking up out of the snow like the masts of little sunk boats." },
      { n: "He stood in the middle of it with his hands in his coat pockets and looked at the planters." },
      { s: 'shinjiro', f: 'neutral', t: "Tomatoes there. Shiso there, it comes back by itself if you're lucky. Onions. And I'm gonna try eggplant. Ken wants eggplant. Ken doesn't like eggplant. Ken wants to see if he likes it if he grew it." },
      { s: 'solar', f: 'smirk', t: "And if he doesn't?" },
      { s: 'shinjiro', f: 'neutral', t: "Then he eats it anyway. He grew it. That's the rule." },
      { s: 'shinjiro', f: 'neutral', t: "And a chair. Up here. Gonna bring a chair up. Sit in it in the evening in August and do nothing. Never done that. Never sat in a chair in August and done nothing in my life." },
      { s: 'solar', f: 'happy', t: "What kind of chair?" },
      { s: 'shinjiro', f: 'neutral', t: "...Hadn't got that far. One with arms." },
      { s: 'shinjiro', f: 'sad', t: "...That's what's on the sheet. Sort of. Don't ask." },
      { ifRoute: 'romance', then: [
        { s: 'shinjiro', f: 'serious', t: "I'm gonna ask you one thing. Then I'm never asking it again. Not 'cause I'm scared to. 'Cause I want you to know I only needed to ask it once." },
        { s: 'shinjiro', f: 'serious', t: "Not *stay*. I'm never asking that. You know {_I'm never asking that_}. Aki asks that with his whole body every day and I'm not gonna be another guy doing it." },
        { s: 'shinjiro', f: 'neutral', t: "Just: wherever you are. In August. Whatever world. Sit in a chair. One evening. Do nothing. And think, there's a guy on a roof somewhere doing the same thing, 'cause he wanted to." },
        { s: 'shinjiro', f: 'neutral', t: "That's it. That's the ask. Two chairs. Don't have to be the same roof." },
        { choose: [
          { t: "Every August. Wherever I am. I'll sit down.", notes: 3, then: [
            { n: "He looked at her. Then he laughed. A real one, out loud, the one that came up out of him maybe twice a year and surprised everybody, him most; and it went out over the white roof and the black bay, and he stopped it halfway, embarrassed, and didn't take it back." },
            { s: 'shinjiro', f: 'laughing', t: "...Good. That's good. Gonna hold you to it. Gonna sit up here and know." },
            { s: 'solar', f: 'smirk', t: "You laughed." },
            { s: 'shinjiro', f: 'flustered', t: "...Roof did that. Wasn't me." }
          ] },
          { t: "(Kiss him. In the snow. Let that be the answer.)", notes: 3, then: [
            { n: "She kissed him. In the middle of the white roof, between the buried planters, with the snow up to her ankles and his coat open and the cold coming off the bay.", sfx: 'steps-snow' },
            { n: "He made a sound against her mouth that was half a laugh, and put both arms round her, the bad one and the good one, and they both held, and he didn't let go for a long time; and then he did, on his own, first, which he'd never once done." },
            { s: 'shinjiro', f: 'neutral', t: "...That's a yes. I'm counting that as a yes. Two chairs." }
          ] }
        ] }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "And there's gonna be a second chair. For whoever. Family. Ken'll sit in it and talk the whole time. Aki'll sit in it for thirty seconds and then go running. Doesn't matter." },
        { s: 'shinjiro', f: 'neutral', t: "...If you're here, it's yours. If you're not, it's still yours. I'll put it out anyway. Every evening. That's not asking. That's furniture." },
        { choose: [
          { t: "Put two out. I'll sit in one wherever I am.", notes: 3, then: [
            { s: 'shinjiro', f: 'happy', t: "...Hah. Okay. Two chairs. One here, one wherever. Good. That's a good deal. That's a family deal." },
            { s: 'solar', f: 'smirk', t: "Mine has arms too." },
            { s: 'shinjiro', f: 'neutral', t: "...Yours gets the cushion. Don't tell Ken." }
          ] },
          { t: "(Brush the snow off the planter's edge. Sit down on it. Right now.)", notes: 3, then: [
            { n: "She brushed the snow off the end of the long planter with her sleeve and sat down on it, in January, on the cold concrete, in her coat, and looked at the bay, and did nothing, on purpose." },
            { n: "He looked at her. Then he brushed the snow off the other end, and sat down too, his weight on the left, and the two of them sat on a roof in the snow in the dark with the planters empty under them and looked at the black bay doing nothing at all, for a whole minute, two minutes, and it was the most ridiculous thing either of them had done all year, and neither of them got up." },
            { s: 'shinjiro', f: 'happy', t: "...Practice. For August. This counts." }
          ] }
        ] }
      ] },
      { n: "When they went down the kitchen was dark and warm and the stove ticked and the egg carton sat on the sill turned a quarter toward the window, toward the dark, toward where the light would be in the morning." },
      { n: "He stopped in the doorway and looked at it, and then went across in the dark without turning the light on, and turned it another quarter, and stood there with his hand on it." },
      { n: "At one, upstairs, her phone buzzed.", sfx: 'beep' },
      { phone: [
        { from: 'shinjiro', t: "you eat" },
        { from: 'shinjiro', t: "dont answer. i know you did. i made it" },
        { from: 'shinjiro', t: "turned em to the light. nothing yet. 7 days the hardware lady said. ill check tomorrow" }
      ], contact: 'Shinjiro Aragaki' }
    ] },

    // Rank 11 (after 1/28): Kanda-san's gym under the monorail (he died standing in the rows on 1/20; akihiko.js rank 10), let
    // in with Shinjiro's own old key [INVENTED: Kanda-san gave it to him at sixteen, when he slept two winters on the bench];
    // he empties the dead man's fridge so nobody else has to; the key choice. Then the kitchen: the seedlings lean toward the
    // hall door every morning, and at midnight the red comes in under it and they turn to it like light. Reads ifRank akihiko 10
    // (Aki's key on the mat), eqx-shinji-seed-hers, eqx-shinji-lent-*, ifRoute. Sets eqx-shinji-gym (always: the afterMax
    // marker), eqx-shinji-key-kept / eqx-shinji-key-posted, eqx-shinji-box-hers / eqx-shinji-coat-over. Nothing else reads them.
    { after: '1/28', title: '11: two keys', place: 'Port Island · Boxing Gym', time: 'Evening', music: 'tender', scene: [
      { flag: 'eqx-shinji-gym' },
      // BG: eqx-gym-door-night — the underside of a monorail line behind an island station at night: concrete pillars, platform light falling in stripes, a short flight of wet concrete steps down to an old steel door with a letterbox and a faded hand-painted sign above it reading KAN BOX in red, the rest of the letters gone. (In since art batch 200, Nov 28; the stand-in was portisland-station-night.)
      { place: 'Port Island · Boxing Gym', time: 'Evening', bg: 'eqx-gym-door-night', music: 'tender' },
      { n: "He didn't say where they were going. He said *coat*, at the kitchen door at six, with a cloth bag folded over his shoulder and his own coat already on, buttoned to the throat over the mended seams, and she got her coat, because that was how it went with him; you got the one word, and the rest of the sentence was the walk." },
      { n: "The walk was the monorail, and the island, and the long concrete underneath of the tracks behind the station where the light from the platforms came down in stripes and the wind off the bay went through everything you had on. The trains went over every four minutes. You felt them in your teeth before you heard them." },
      { n: "At the bottom of a short flight of steps, under the third pillar, there was a door with a letterbox and a hand-painted sign above it that had once said KANDA BOXING in red and now said KAN BOX and a smear." },
      { s: 'solar', f: 'neutral', t: "Kan Box." },
      { s: 'shinjiro', f: 'neutral', t: "...Been like that since I was sixteen. He said it saved paint." },
      { ifRank: { akihiko: 10 }, then: [
        { n: "He crouched at the letterbox and pushed the flap up with two fingers and looked through it for a long time. She crouched beside him. In the dark inside, on the mat, in the stripe of streetlight from the slot, a key. Brass. Worn smooth. Lying where it had landed." },
        { s: 'shinjiro', f: 'neutral', t: "...That's Aki's. He told me. Didn't tell me. Came in one night last week and put his hands on the table and I could see where the tape had been." }
      ], else: [
        { n: "He stood at the bottom of the steps and looked at the door the way you'd look at the face of somebody asleep in a hospital bed, deciding whether to wake them." },
        { s: 'shinjiro', f: 'neutral', t: "...Aki's stopped coming down here. Hasn't said why. Hasn't had to." }
      ] },
      { n: "Then he took a key out of his own coat. Not the dorm key. An older one, on a loop of string gone gray and furred with handling, the brass worn down at the shoulder the way a step wears down in the middle." },
      { s: 'shinjiro', f: 'neutral', t: "Old man gave me this. I was sixteen. Never gave it back. He never asked for it." },
      { place: 'Port Island · Boxing Gym', time: 'Evening', bg: 'eqx-station-boxing-gym', soft: true },
      { n: "It went in stiff and turned twice. Inside it was colder than the street, the specific cold of a room where nobody had breathed in days, and it smelled the way it must have smelled for forty years, of leather and old sweat and liniment and the radiator dust that burns when somebody finally turns it on." },
      { n: "He found the switch without looking. The one long tube buzzed and stuttered and came on, and the bags hung still on their chains in a row, and the ring sagged in the middle like a bed, and on the bench by the ropes the cushion had a dent in it, deep, long, a shape somebody tall had worn into it lying on his side.", sfx: 'switch' },
      { s: 'shinjiro', f: 'neutral', t: "...That's mine. The dent." },
      { s: 'shinjiro', f: 'neutral', t: "Two winters. After I left the dorm. Before. I'd let myself in at two, three in the morning, and lie down on that, and he'd come in at seven and I'd still be on it with my coat over my head, and he'd put the kettle on in the back, and put a cup down by my head, on the floor, and go and do his skipping." },
      { s: 'shinjiro', f: 'neutral', t: "Two winters. Never asked me once what I was doing there. Not once. Not where I slept the nights I didn't. Not why my hands looked like that. Just put the cup down." },
      { s: 'shinjiro', f: 'sad', t: "...Guy never asked anybody for anything. Seventy-three years. And then somebody finally asked him something. Supper. Six o'clock. Stay as long as you like. And he said yes, 'cause nobody'd asked him anything since his wife." },
      { s: 'shinjiro', f: 'serious', t: "That's how it gets you. Not the asking. Being the guy nobody asks. You go so long, the first one that does, you'd follow it anywhere." },
      { choose: [
        { t: "You were the guy nobody asked, too.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. I know. Why do you think I'm standing here." },
          { n: "He didn't look at her. He looked at the dent in the bench, the shape of a boy lying on his side with a coat over his head, and his jaw did something, and was put away." }
        ] },
        { t: "(Sit down on the bench. In the dent.)", notes: 3, then: [
          { n: "She sat down on the bench, in the dent, which was too long for her and too deep, and it was like sitting in the outline of somebody, the cushion cold through her skirt and shaped round a person who wasn't there. He watched her do it and didn't tell her to get up." },
          { s: 'shinjiro', f: 'neutral', t: "...Too big for you. Always was. You'd have fallen off it every night." }
        ] },
        { t: "(Put your hand on his back. Between the shoulders. Leave it there.)", notes: 3, then: [
          { n: "She put her hand flat on his back, between the shoulder blades, over the coat, and left it there. He went still under it." },
          { n: "He didn't lean back into it and he didn't move away from it, and after a while she felt him breathe, once, all the way down, like somebody who'd been holding a door shut with his back." }
        ] }
      ] },
      { n: "What he'd come for was in the back. A narrow room behind a curtain with a hot plate on a shelf and a sink and a kettle and two cups upside down on a tea towel, and a small fridge, the old kind, humming, with a calendar from a rice shop stuck to the front of it still on January." },
      { s: 'shinjiro', f: 'serious', t: "Nobody should open a dead guy's fridge. Not the nephew. Not the landlord. Somebody opens it in March, it's been six weeks, he's standing there with his hand on the door. Nobody should have to." },
      { n: "So he opened it, for them, whoever they'd be, kneeling on the cold lino with his weight on the left, and took everything out one thing at a time with his right hand and looked at each properly before it went in the bag.", sfx: 'bag' },
      { n: "Half a carton of milk, gone. Two eggs. A tube of mustard rolled up from the bottom with great care, by somebody who didn't waste. And at the back, a jar, with a hand-lettered label." },
      { n: "*Plums. 2009. K.*" },
      { s: 'shinjiro', f: 'neutral', t: "...He made these. Every June. Brought 'em in in a jar and made me eat one with my rice and watched me do it. Told me they were too salty. They were too salty. I told him. He looked so happy." },
      { s: 'shinjiro', f: 'neutral', t: "I'm taking these. Somebody's gonna eat 'em. Me. One a day. With rice. Till they're gone." },
      { s: 'solar', f: 'tender', t: "Do I get one?" },
      { s: 'shinjiro', f: 'neutral', t: "...One. You'll hate it. Say so. He liked that." },
      { n: "He unplugged the fridge and propped its door open an inch with the folded rice-shop calendar so it wouldn't go bad inside, without thinking, the way he did everything in a kitchen, and came back out under the long buzzing tube and stood by the bench with the key in his hand." },
      { s: 'shinjiro', f: 'neutral', t: "Lease is up in March. It won't open anything after that. It'll just be a key." },
      { choose: [
        { t: "Keep it. It's yours. He gave it to you.", notes: 3, flag: 'eqx-shinji-key-kept', then: [
          { s: 'shinjiro', f: 'neutral', t: "...He gave it to me so I'd stop kicking the door at two in the morning." },
          { n: "He looked at it in his palm, the gray string, the worn shoulder of the brass. Then he closed his hand on it, slowly, the slow fingers last, all the way." },
          { s: 'shinjiro', f: 'neutral', t: "Yeah. Okay. Keeping it. It won't open anything. Doesn't have to. First thing I ever kept 'cause I wanted to and not 'cause I forgot to throw it out." }
        ] },
        { t: "(Don't say anything. It's his to decide.)", notes: 3, flag: 'eqx-shinji-key-kept', then: [
          { n: "She didn't say anything. He waited for her to, she could see him wait, a man who'd got used to somebody else knowing what he wanted, and she looked at the bags on their chains instead, and let the tube buzz." },
          { n: "He put the key in his coat. The left pocket. The one that was his." },
          { s: 'shinjiro', f: 'neutral', t: "...Didn't ask you. You notice that? Didn't ask you what to do with it. Just did it." },
          { s: 'solar', f: 'happy', t: "I noticed." },
          { s: 'shinjiro', f: 'flustered', t: "Don't make it a thing." }
        ] },
        { t: "Post it. With Akihiko's. It was his door.", notes: 2, flag: 'eqx-shinji-key-posted', then: [
          { n: "He looked at her, and then at the key, for a long moment. Then he nodded, once, down and up, the nod Ken had learned off him." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. His door. Shut at six for supper. His call, even if it was the wrong one." },
          { n: "He turned the light off and they went out and he locked it, two turns, and crouched, and pushed the key through the letterbox, and she heard it land on the mat inside. Brass on rubber. He stayed crouched there a second longer than he needed to, with his hand flat on the cold door." }
        ] }
      ] },

      { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
      { n: "The jar went on the shelf over the rice cooker, label out. The egg carton was on the sill over the sink where he'd left it in January, where the persimmons had hung, turned a quarter toward the window." },
      { n: "They'd grown. Not much. In the cold of the kitchen at night and the warm of the stove all day they'd come up thin and pale and leggy, the way he'd said they would, stupid little things a finger and a half tall with their first true leaves, the jagged ones, the ones that smelled like tomato when you touched them, which you weren't allowed to." },
      { n: "Ten up out of twelve. Two cells nothing, smooth, dark, patted down, never come. He didn't dig them up to look. He'd said you didn't." },
      { ifFlag: 'eqx-shinji-seed-hers', then: [
        { n: "The corner one was hers. It was the tallest. It had been the tallest since the eighth day and he complained about it every morning, about how pushy it was, and turned it to the light first." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "...Look at 'em. Go on. Tell me what's wrong." },
      { n: "She looked. It took her a second. They were all leaning. Every one. Not toward the window, where the light would be in the morning, the way a plant leans; the other way." },
      { n: "Back across the kitchen, all ten of them at the same slant, like a row of people at a crossing turning their heads at the same sound. Toward the door to the hall." },
      { s: 'shinjiro', f: 'serious', t: "Every morning. Week now. I turn 'em to the window at night, a quarter turn, like you do. Come down at six, they're like that. All of 'em. Toward the door." },
      { s: 'shinjiro', f: 'serious', t: "Plants go to the light. That's all they know. That's all they've got in 'em, go to the light. So I want to know what's out there in the hall at night that's brighter than a window." },
      { n: "The hall door faced the front of the house. Past it, the hall, and the front door, and the step, and the road down the hill. And at the bottom of the road the river, and along the river, behind a bare tree, a house with every window dark." },
      { n: "Neither of them said it. He put the kettle on, and they sat down, and waited.", sfx: 'pot' },
      { dark: true },
      { music: 'darkhour' },
      { n: "At twelve the fridge stopped mid-hum. That was always how it began in the kitchen; you didn't see it, you heard the quiet arrive. Then the light over the stove went, and the clock, and the red came up." },
      { n: "It came the way it always came, from the river, up through the house like dye through cloth. But in the kitchen it didn't come in through the window. It came in under the hall door." },
      { n: "A line of it on the floorboards first, thin and bright, the color of the inside of a mouth, the way light lies under a door when somebody's left a lamp on in the next room." },
      { n: "Then brighter. Then brighter than that, brighter than anything else in the dark kitchen, as if the lamp in the hall were being carried closer." },
      { n: "On the sill, in the egg carton, {%the seedlings moved%}." },
      { n: "Slowly. You could watch it, if you'd waited up to watch, which nobody should." },
      { n: "The way a sunflower goes round in a field over a whole day, only done in a minute, ten pale stalks bending in their cells on the windowsill all together, their first jagged leaves opening toward the hall door, turning their small faces to the red coming in under it, the way anything that grows turns to whatever feeds it." },
      // CG: eqx-toward-the-light — a dorm kitchen in the red hour, everything blood red and black: an egg carton of pale tomato seedlings on a windowsill all bending the same way, away from the black window, toward a closed hall door with bright red light pouring out from under it across the floorboards; a tall young man in a long coat sitting very still at the table beside it, and a girl across from him, both watching the seedlings.
      { cg: 'eqx-toward-the-light' },
      { n: "He'd put his right hand flat on the table. In the red it had stopped shaking. She could see that it had. The lent hand, steady as a stone, the hand that could have turned every cell of the carton back to the window in one perfect movement without spilling a grain of compost." },
      { ifFlag: 'eqx-shinji-lent-no', then: [
        { n: "He didn't lift it. He'd said he wouldn't use it, in the autumn, because she'd asked him not to, and he'd kept it the way he kept everything he'd decided, without mentioning it again. It lay on the table like something he was minding for somebody else." }
      ] },
      { ifFlag: 'eqx-shinji-lent-his', then: [
        { n: "He didn't lift it. He'd decided, in the autumn, on his own, and it had been his to decide, and he'd never told her what. She saw what now. It lay on the table like something he was minding for somebody else." }
      ] },
      { ifFlag: 'eqx-shinji-slow-hand', then: [
        { n: "He didn't lift it. He looked at it, steady on the table in the red, and then at her, and she knew he was thinking about the roof in the autumn, and her hand, and a slow catch, and he put the steady hand in his lap under the table where neither of them would have to look at it." }
      ] },
      { s: 'shinjiro', f: 'serious', t: "...Don't touch 'em. I mean it. Don't put your hand near 'em. {!Not in this.!}" },
      { choose: [
        { t: "(Get the cardboard box from under the sink. Put it over them.)", notes: 3, flag: 'eqx-shinji-box-hers', then: [
          { n: "She got up. She didn't go near the hall door." },
          { n: "She went to the sink and crouched and found the box under it, the one the persimmons had come in, the greengrocer's name on the side, and brought it back and put it over the egg carton on the sill, upside down, the whole thing, like a cloth over a birdcage at night, so the bird stops singing." },
          { n: "Under it, nothing to turn to. In the dark, a plant doesn't know which way anything is." },
          { s: 'shinjiro', f: 'neutral', t: "...Huh. Yeah. That's it. That's the answer. Box." },
          { s: 'shinjiro', f: 'neutral', t: "Two hours I've been thinking about this. Every night for a week. You walk over and put a box on it." }
        ] },
        { t: "It's yours. Your call what to do.", notes: 3, flag: 'eqx-shinji-coat-over', then: [
          { n: "He looked at her across the table for a long time, in the red, with his steady hand in his lap." },
          { n: "Then he stood up, his weight on the left, and took his coat off the back of the chair by the door, the long one, the only one, Miseon's seams in it, and went to the sill, and laid it over the egg carton, all of it, carefully, and tucked the hem in round the edges as if round somebody small.", sfx: 'cloth' },
          { n: "Under it, {_nothing to turn to_}." },
          { s: 'shinjiro', f: 'neutral', t: "...Warmer, too. They like warm." }
        ] },
        { t: "(Turn them back to the window. Yourself. One cell at a time.)", notes: 1, then: [
          { n: "She reached past his arm before he could stop her and turned the carton on the sill, a half turn, back toward the black window, and the ten stalks in it came round with it, leaning the wrong way now, toward the glass; and then, while she watched, with her hand still on the cardboard, they bent back." },
          { n: "Slowly. All together. Past upright, and over, and back toward the door, toward the red, the first jagged leaves opening to it again." },
          { n: "She took her hand off. She didn't know why her hand was cold. He stood up and got the box from under the sink and put it over them, without a word, and sat back down." }
        ] }
      ] },
      { cg: null },
      { n: "The red under the door stayed bright for an hour. Then, toward the end, it did a thing she'd never seen it do. It dimmed, as if the lamp in the hall were being carried away again, down the hall, past the front door, and out, and down the hill. She heard nothing, and knew anyway." },
      { dark: false },
      { music: 'night' },
      { n: "At one the fridge started again, mid-hum, as if it had only paused to think. He lifted the cover off the sill. Ten seedlings, standing up straight in their cells, ordinary, pale, a little leggy, leaning very slightly toward the window, toward where the light would be in the morning, the way a plant does." },
      { s: 'shinjiro', f: 'neutral', t: "...There. Like nothing happened." },
      { s: 'shinjiro', f: 'serious', t: "Every night, then. Twelve to one. I cover 'em. Ken can do it if I'm down there. He'll like that, having a job. Don't tell him why. Tell him they're shy." },
      { s: 'solar', f: 'smirk', t: "He'll write that in the notebook." },
      { s: 'shinjiro', f: 'neutral', t: "Let him. Shy's close enough." },
      { ifRoute: 'romance', then: [
        { n: "She didn't go up. He washed the two cups they hadn't drunk from and she dried them, and when he turned round from the sink she was right there, and he stopped, with the tea towel over his shoulder and his wet hands held out away from her, the way he held them when he'd been handling raw meat." },
        { s: 'shinjiro', f: 'flustered', t: "...Hands are wet." },
        { s: 'solar', f: 'neutral', t: "I know." },
        { n: "She took them anyway, cold and wet from the tap, and put them on her waist under her sweater, on her skin, and he made a noise like he'd been hit and she laughed into his mouth, and he kissed her back against the counter by the sink with the egg carton at her elbow and his cold hands going warm on her, slowly, the slow fingers last, until she couldn't tell anymore which of them was shaking." },
        { s: 'shinjiro', f: 'flustered', t: "...Not tonight. Gotta be up at six. Check on 'em." },
        { s: 'solar', f: 'happy', t: "Okay." },
        { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', soft: true },
        { n: "At two she went down the hall in her socks and opened his door without knocking, and he was lying on his back in the dark with his eyes open, and he looked at her in the doorway and didn't say anything at all, and lifted the edge of the blanket.", sfx: 'steps-carpet' },
        { n: "At six he was gone. She heard him on the back stairs, going down, slow, his weight on the left, to lift the cover off ten seedlings and look at them and turn them a quarter to the light; and then she heard him coming back up, and the door, and the cold of him getting back in beside her, and his voice against the back of her neck, rough with not having slept." },
        { ifFlag: 'eqx-shinji-seed-hers', then: [
          { s: 'shinjiro', f: 'neutral', t: "...Straight. All of 'em. Yours is pushy. Go back to sleep." }
        ], else: [
          { s: 'shinjiro', f: 'neutral', t: "...Straight. All of 'em. Go back to sleep." }
        ] },
        { s: 'solar', f: 'smirk', t: "Your feet are ice." },
        { s: 'shinjiro', f: 'neutral', t: "Kitchen floor. You came down the hall on your own. Deal with it." }
      ], else: [
        { n: "They didn't go up. They sat on the kitchen floor with their backs to the cupboards and their legs out, the way he'd slept there after the twentieth with Ken's blanket over him, and drank the tea after all, and watched the sill." },
        { s: 'solar', f: 'neutral', t: "This is cold." },
        { s: 'shinjiro', f: 'neutral', t: "It's tea. It was hot before twelve. You had your chance." },
        { s: 'solar', f: 'smirk', t: "The floor's worse." },
        { s: 'shinjiro', f: 'neutral', t: "Floor's fine. Floor never let anybody down." },
        { n: "At some point she fell asleep against his shoulder and woke at five with his coat over her and him still awake beside her, watching the window go from black to blue." }
      ] },
      { n: "At one, before any of that, her phone had buzzed on the kitchen table, face down. He'd sent it from three feet away.", sfx: 'beep' },
      { ifFlag: 'eqx-shinji-coat-over', then: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. youre right there" },
          { from: 'shinjiro', t: "theyre straight. coat stays on em" }
        ], contact: 'Shinjiro Aragaki' }
      ], else: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. youre right there" },
          { from: 'shinjiro', t: "theyre straight. box stays" }
        ], contact: 'Shinjiro Aragaki' }
      ] }
    ] },

    // Rank 12 (after 2/4): Ken's cooking lesson in the dorm kitchen (ken-koromaru.js: eqx-ken-asks-shinji; the lessons exist on
    // the lived path either way). The curry recipe written into Ken's exercise book; Solstice's index card ("So you can make
    // it. If I'm not around.") is shared memory and Shinjiro names it. On the last page of the book, a recipe for rice cakes in
    // the pressed hand from rank 1's ledger, "for the boy who stays", burned with Shinjiro's matches [INVENTED]. Before 2/18
    // only, an unmarked line if Junpei or Akihiko is under rank 8 (go and sit with them). Reads ifRoute, ifBefore 2/18, ifRank
    // junpei / akihiko 8, eqx-shinji-box-hers / eqx-shinji-coat-over. Sets eqx-shinji-ken-burned (Ken strikes the match).
    { after: '2/4', title: '12: in his hand', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { n: "Ken's lesson was at six. Ken was at the counter at a quarter to, in an apron that went down past his knees, with his sleeves rolled to the elbow and an exercise book open in front of him and a pencil behind his ear and a second pencil, sharpened, beside the first, in case." },
      { n: "Koromaru was under the counter with his chin on Ken's slipper, where the carrot ends fell." },
      { n: "The exercise book was new. A blue one from the stationer's on the Strip, with a rocket on the cover that Ken had clearly not chosen and was clearly not going to mention." },
      { n: "Written on the front, in his careful capitals, *RECIPES*, and under it, smaller, *(Shinjiro-san's)*, and under that, smaller still, crossed out and written again, *(and mine)*." },
      { ifFlag: 'eqx-shinji-box-hers', then: [
        { n: "On the sill, the greengrocer's box sat folded flat beside the egg carton, ready. Ken had been covering the seedlings at a minute to twelve every night for a week, in his pajamas, with a torch, very seriously, because they were shy." }
      ] },
      { ifFlag: 'eqx-shinji-coat-over', then: [
        { n: "On the sill, a hand towel lay folded beside the egg carton, ready. Shinjiro had needed his coat back. Ken covered the seedlings at a minute to twelve every night now, in his pajamas, with a torch, very seriously, because they were shy." }
      ] },
      { ifFlag: 'eqx-shinji-box-hers', then: [], else: [
        { ifFlag: 'eqx-shinji-coat-over', then: [], else: [
          { n: "On the sill, the greengrocer's box sat folded flat beside the egg carton, ready. Ken covered the seedlings at a minute to twelve every night now, in his pajamas, with a torch, very seriously, because they were shy. Nobody turned the carton but Shinjiro." }
        ] }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Okay. Tonight's the curry." },
      { n: "Ken's pencil stopped. He looked up. Under the counter Koromaru lifted his head, because Ken had stopped breathing for a second and the dog had noticed." },
      { ifFlag: 'xmas-shinjiro', then: [ // Dec 13 2026 (Kat's answers) (on xmas-shinjiro the Christmas curry was Christmas Eve for Solar alone)
        { s: 'ken', f: 'serious', t: "...The curry. *The* curry. The one you made for Solar-san at Christmas. I only got the smell. On the stairs." }
      ], else: [
        { s: 'ken', f: 'serious', t: "...The curry. *The* curry. The Christmas one." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "There's only one. The others are just curry." },
      { n: "He didn't start, though. He stood at the stove with the big pot on the back ring, the dented lid, and his hand on the handle, and looked at the book on the counter, at Ken's pencil, at the clean page waiting with its faint blue lines, and something went across his face that Solar had seen on it once before, in another year, in this kitchen, over a plain white card slid across the steel under two fingers.", sfx: 'pot' },
      { n: "*So you can make it. If I'm not around.*" },
      { n: "She'd kept it in the inside pocket of her blazer, flat, where it wouldn't bend. All autumn. All winter, beside a bed by a window. She didn't know where it was now. Wherever she'd been when the last door took her; a pocket in another life." },
      { s: 'shinjiro', f: 'neutral', t: "...Last time I wrote one of these down for somebody, I figured I wasn't gonna be around to make it. Gave it to her. A card. Both sides. Told her that's why." },
      { n: "Ken looked at Solar. Then back at Shinjiro, with his whole face very still, the way it went when he was doing a sum he didn't like the answer to." },
      { s: 'ken', f: 'neutral', t: "That's not why I asked." },
      { s: 'shinjiro', f: 'neutral', t: "I know." },
      { s: 'ken', f: 'serious', t: "I asked so I could make it while you're standing right there. And you can tell me I'm doing it wrong. And then one day I'll do it right and you'll eat it and not say anything and I'll know." },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah. I know. That's why I'm doing it. Different reason. Same pot." },
      { s: 'shinjiro', f: 'neutral', t: "Write this down. Onions. Four. No. Five. Big ones. You cut 'em thin, thinner than you think, and then you cook 'em till you're bored, and then you cook 'em till you're angry, and then that's about halfway." },
      { n: "Ken wrote it down. All of it. *Till you're bored. Till you're angry. Then halfway.*", sfx: 'scratch' },
      { s: 'shinjiro', f: 'neutral', t: "You. Peel. No talking. He's writing." },
      { s: 'solar', f: 'smirk', t: "I didn't say anything." },
      { s: 'shinjiro', f: 'neutral', t: "That's talking." },
      { s: 'ken', f: 'serious', t: "Solar-san. Please. I've lost my place." },
      { n: "Solar peeled, and didn't talk, and the kitchen filled with onion until all three of them were crying and pretending they weren't, and Koromaru got two carrot ends and a lecture." },
      { n: "It took two hours. It went into the book in Ken's capitals and Shinjiro's corrections, which Ken made him do himself, in the margin, with the right hand: *less* by the salt, *NO* by the sugar, underlined, and by the part about the lid, in a lurching hand gone over twice, *stop poking it*." },
      { n: "She saw it go onto the page and her throat shut. It was the same. The same three words." },
      { n: "He'd written them on a card for her once, in another life, so hard the pen nearly went through. He wrote them now in pencil, slowly, for a boy, and didn't look at her while he did it, and she knew he knew she'd seen." },
      { choose: [
        { t: "That's what you wrote on mine.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. You poked it. You always poked it." },
          { s: 'shinjiro', f: 'neutral', t: "Kid doesn't poke. Kid's patient. Kid's gonna be better at it than you." },
          { s: 'ken', f: 'happy', t: "I'm going to be better at it than you." },
          { s: 'shinjiro', f: 'neutral', t: "Don't push it." }
        ] },
        { t: "(Say nothing. Peel the next onion.)", notes: 3, then: [
          { n: "She picked up the next onion and peeled it, and her eyes were running, and that was the onion, and he let it be the onion, and Ken, who missed nothing, wrote something very small in the margin of his own page that she didn't try to read." }
        ] }
      ] },
      { s: 'ken', f: 'neutral', t: "Can you write your name at the top. Please. So it says whose it is." },
      { n: "Shinjiro looked at him for a long moment. Then he took the pencil, in his right hand, in his fingers, not his fist, and wrote it at the top of the page above *CURRY*, slowly, the strokes leaning and lurching and gone over twice: *ARAGAKI*. A minute, nearly. Ken watched every stroke.", sfx: 'scratch' },
      { n: "He turned to the back of the book to start the index. Ken liked an index. And stopped." },
      { n: "The last page wasn't empty." },
      { n: "There was writing on it. Not Ken's. Not Shinjiro's." },
      { n: "A heavy hand, pressed, a hand that wrote like it was carving, so deep the pencil had gone through the paper in two places and dented the pages under it, so that when Ken had been writing *onions* an hour ago at the front of the book, his pencil must have been riding over the ghost of it all the way through, and none of them had felt it." },
      { n: "*Rice cakes.*" },
      { n: "*Flour. Water. A little sugar, at the back.*" },
      { n: "*For the boy who stays to eat them.*" },
      { n: "Ken didn't move. Under the counter Koromaru stood up, all at once, and pressed himself against the backs of Ken's legs, and didn't growl, and didn't look at the book; he looked at the hall door." },
      { s: 'ken', f: 'neutral', t: "...I didn't write that." },
      { s: 'ken', f: 'neutral', t: "I bought it on Saturday. It's been in my room. On my desk. Under my math. I didn't write that. I don't know how to make those. I've never..." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "His voice stayed perfectly level. His pencil hand had gone white at the knuckles. He was twelve, and he'd already lost more than anybody had a right to hand a boy to carry, and he was holding very still now the way you hold still when something's in the room." },
      { s: 'shinjiro', f: 'neutral', t: "Hey. Look at me. Not the book. Me." },
      { n: "Ken looked at him. Shinjiro put his left hand on the boy's head, heavy, the whole palm, the way Taejoon did it, and held it there, and with his right he took the corner of the last page and tore it out of the book, slowly, along the staples, so it came away clean and didn't take anything of Ken's with it." },
      { s: 'shinjiro', f: 'serious', t: "Nobody stays 'cause of food. Got that? You eat 'cause you're hungry. Then you wash your bowl and you go do your homework. That's it. That's the whole deal. Nobody gets to put anything else on a plate." },
      { s: 'ken', f: 'neutral', t: "...Okay." },
      { n: "He took the box of matches down off the shelf over the stove. His matches. The long kitchen ones he lit the back ring with when the spark went." },
      { choose: [
        { t: "(Hand Ken the matches. Let him be the one.)", notes: 3, flag: 'eqx-shinji-ken-burned', then: [
          { n: "She took the box out of Shinjiro's hand and held it out to Ken instead. Shinjiro let her." },
          { n: "Ken looked at the matches, and at her, and then took one out and struck it on the side of the box, first go, and held it, and his hand was steady, and Shinjiro held the page over the sink by one corner and Ken put the flame to the other.", sfx: 'scratch' },
          { n: "It went up fast. Flour-dry. It burned blue at the edges for a second, a wrong color, and then yellow, and then it was black and curling and falling apart into the sink in flakes, and Ken ran the tap on it until there was nothing in the sink but water." },
          { s: 'ken', f: 'neutral', t: "...I'm going to write that in the book. That I burned it. On the inside of the cover. So it's in there." }
        ] },
        { t: "(Stand between Ken and the sink while he does it.)", notes: 3, then: [
          { n: "She moved, without deciding to, so that she was standing between Ken and the sink, with her back to it, and her hand on Ken's shoulder, and Koromaru against his legs on the other side." },
          { n: "Behind her she heard the match strike, and the small breath of the paper catching, and then the tap running for a long time." },
          { n: "When she turned round there was nothing in the sink but water. Shinjiro was drying his hands on the tea towel, slowly, finger by finger, as if he'd been handling raw meat." }
        ] }
      ] },
      { n: "The curry was done by eight. They ate it at the counter standing up, the three of them, out of the bowls with the chips in the rims, and nobody said anything about the book, which was shut, on the shelf, under the jar of plums." },
      { n: "Ken had two bowls. He ate them slowly, with his whole attention, the way he did a test." },
      { ifFlag: 'xmas-shinjiro', then: [ // Dec 13 2026 (Kat's answers) (on xmas-shinjiro Ken only smelled it)
        { s: 'ken', f: 'neutral', t: "...It's very good. It's better than the smell." }
      ], else: [
        { s: 'ken', f: 'neutral', t: "...It's very good. It's better than Christmas." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "It's the same as Christmas. You're just hungrier. Bowl in the sink. Homework." },
      { n: "Ken took his bowl to the sink. On the way past the hall door he stopped, and opened it, and looked down the dark hall to the front door for a long moment, and then shut it again, firmly, and went up the back stairs instead to do his homework, with the dog at his left knee.", sfx: 'plate' },
      { ifBefore: '2/18', then: [
        { ifRank: { junpei: 8 }, then: [], else: [
          { s: 'shinjiro', f: 'neutral', t: "...Iori's doing the jokes too loud. You notice? Since the field. Every joke, he does it like he's shouting it down a stairwell. Go sit with him. Before the next full moon. Don't say why. Just sit." }
        ] },
        { ifRank: { akihiko: 8 }, then: [], else: [
          { s: 'shinjiro', f: 'neutral', t: "And Aki. He's got his hand round the rail on the stairs every time he goes up. Like it owes him money. Go run with him. He won't ask. He never asks for that." }
        ] }
      ] },
      { ifRoute: 'romance', then: [
        { n: "She stayed to wash the pot. He let her, which was a first, and stood at her shoulder and told her not to use soap on it, which she'd known since another life, and she let him tell her." },
        { n: "And then his hands came round her from behind and rested on the edge of the sink either side of hers, in the hot water, not holding her, just there, and his chin came down on the top of her head, and stayed." },
        { s: 'shinjiro', f: 'neutral', t: "...{~Scared the hell out of me.~} That page. Don't tell the kid." },
        { s: 'solar', f: 'neutral', t: "I won't." },
        { s: 'shinjiro', f: 'neutral', t: "Wanted to put my fist through the window. Didn't. Stood there and tore it out slow so it wouldn't take his onions with it. Got the onions. Whole page." },
        { s: 'solar', f: 'tender', t: "You saved the onions." },
        { s: 'shinjiro', f: 'neutral', t: "...Kid worked hard on those onions." },
        { n: "She turned round in his arms with her wet hands and put them flat on his chest, and he looked down at her with the steam off the sink in his hair and the kitchen smelling of onion and burnt paper and curry, and kissed her, slowly, as if there were nothing at all on the other side of the hall door, and then less slowly, as if there were and he'd decided it could wait." },
        { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Night', bg: 'eqx-shinjiro-room', music: 'romance', soft: true },
        { n: "His room was cold, the window open its crack. He didn't turn the light on." },
        { n: "He undid his shirt himself, which he never let anyone see him do, because the buttons were slow, and she stood in front of him and watched, all of them, one at a time, the bad hand working, and didn't help, and he knew exactly why she didn't and it undid him worse than if she had." },
        { n: "The three pale lines across his chest were cold under her mouth." },
        { n: "He said her name against her hair the way he'd written *ARAGAKI* on the page, slowly, every stroke gone over twice, and after that he didn't say anything, and neither did she, and somewhere very late Ken's torch went past the bottom of the door on its way down to cover the seedlings, a minute to twelve, very seriously, and they lay there in the dark holding their breath like children until it had gone back up." }
      ], else: [
        { n: "She stayed to wash the pot. He let her, which was a first, and dried, and they didn't talk until it was done and on its hook.", sfx: 'pot' },
        { s: 'shinjiro', f: 'neutral', t: "...{~Scared the hell out of me.~} That page. Don't tell the kid." },
        { s: 'solar', f: 'neutral', t: "I won't." },
        { s: 'shinjiro', f: 'neutral', t: "Thing is, he'd have eaten 'em. If they'd turned up. On a plate. With his name on. He's twelve. He'd have eaten 'em to be polite." },
        { s: 'shinjiro', f: 'serious', t: "So I'm cooking for him every night till March. Real food. So he's never hungry enough to be polite to anybody." },
        { s: 'solar', f: 'tender', t: "Every night." },
        { s: 'shinjiro', f: 'neutral', t: "Every night. You're peeling." },
        { s: 'solar', f: 'smirk', t: "Without talking." },
        { s: 'shinjiro', f: 'neutral', t: "Now you're getting it." }
      ] },
      { n: "At one, her phone." },
      { ifFlag: 'eqx-shinji-ken-burned', then: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. 2 bowls. i counted" },
          { from: 'shinjiro', t: "kid wrote BURNED IT on the inside cover. and the date. underlined twice" }
        ], contact: 'Shinjiro Aragaki' }
      ], else: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. 2 bowls. i counted" },
          { from: 'shinjiro', t: "kid wrote BURNED on the inside cover. and the date. underlined twice" }
        ], contact: 'Shinjiro Aragaki' }
      ] }
    ] },

    // Rank 13 (after 2/10): the dorm roof in the red, the first time he's gone up in it since the autumn (rank 8). His right hand
    // is lent again, and the voice at the stairwell door ("You could keep it, child") is one he heard once, two years before P3,
    // behind the Strip, calling for her son [INVENTED: never named; Ken is never told]. He answers it out loud with what he
    // wants for himself (his own slow hand; August in a chair) and the red takes the loan back: his hand shakes in the red for
    // the first time. A palm of frost on the warm side of the stairwell door. His ask (rank 6, "want nothing") answered from
    // his own mouth; no tally. Reads eqx-shinji-lent-no / -lent-his / -slow-hand, ifBefore 2/18, ifRoute. Sets
    // eqx-shinji-gave-back (always). Solar's choice sets eqx-shinji-red-hand (she holds the lent hand) or nothing.
    { after: '2/10', title: '13: the slow one', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { n: "He'd been wrong all evening. Not bad. Wrong, the way a clock is wrong by a minute: he burned the rice, which he never did, and stood looking at the black at the bottom of the pot as if it had insulted his mother." },
      { n: "He put salt in Ken's tea." },
      { s: 'ken', f: 'neutral', t: "Shinjiro-san. There's salt in this." },
      { s: 'shinjiro', f: 'neutral', t: "...No there isn't." },
      { s: 'ken', f: 'serious', t: "There is. I checked twice. I didn't want to say after the first time." },
      { s: 'solar', f: 'smirk', t: "He burned the rice, too." },
      { s: 'shinjiro', f: 'neutral', t: "Nobody asked you." },
      { n: "He answered Mr. Kim in Japanese, slowly and politely, a question Mr. Kim had asked in Korean about the weather, and Mr. Kim, who hadn't understood a word, agreed with him at length." },
      { n: "At eleven he was sitting in his chair by the door with his coat on, indoors, and his hands in his pockets, looking at the ceiling." },
      { s: 'shinjiro', f: 'neutral', t: "...Going up on the roof tonight. In it." },
      { ifFlag: 'eqx-shinji-lent-no', then: [
        { s: 'shinjiro', f: 'neutral', t: "First time since the autumn. You told me not to use it. Didn't. Not once. Not on the seedlings, not on anything. Kept it the whole time like it was in a drawer." }
      ] },
      { ifFlag: 'eqx-shinji-lent-his', then: [
        { s: 'shinjiro', f: 'neutral', t: "First time since the autumn. Decided back then. Never told you what. Not gonna now, either. Just going up." }
      ] },
      { ifFlag: 'eqx-shinji-slow-hand', then: [
        { s: 'shinjiro', f: 'neutral', t: "First time since the autumn. Since you caught my hand up there. Haven't wanted to. Wanted to keep that one the last one." }
      ] },
      { s: 'shinjiro', f: 'serious', t: "Got something I gotta give back. And I want somebody there so I can't chicken out. Don't have to be you. Could be the dog." },
      { choose: [
        { t: "It's going to be me.", notes: 3, then: [
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. Figured. Get your coat. The thick one. Not the school one." },
          { s: 'solar', f: 'smirk', t: "The dog would've said yes faster." },
          { s: 'shinjiro', f: 'neutral', t: "Dog doesn't need telling about coats." }
        ] },
        { t: "(Get your coat. The thick one.)", notes: 3, then: [
          { n: "She got up and went and got her coat, the thick one, not the school one, and came back with it on and stood in the kitchen door, and he looked at her, and got up.", sfx: 'cloth' }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Rooftop', time: 'Night', bg: 'iwatodaidorm-roof-night', music: 'night', soft: true },
      { n: "February on the roof was a different country, the wind straight off the bay with nothing to stop it, the gravel crunching with frost, the planters bare troughs of frozen dirt with the stakes still in them, leaning, the laundry line singing." },
      { n: "Below them the town lay lit and small, and on the river street behind its bare tree the one house with every window dark." },
      { n: "He didn't go to the parapet. He went to the middle of the roof and stood with his back to the stairwell door, the one way up, the one door, and his face to the town, and took his right hand out of his pocket and held it at his side, open." },
      { ifBefore: '2/18', then: [
        { s: 'shinjiro', f: 'neutral', t: "Fuuka says it's climbing. Down there. Says the whole rope groans at night like a ship. Thing's got hold of the bottom and it's pulling itself up to have a look at us." },
        { s: 'shinjiro', f: 'serious', t: "Closer it gets, the more it offers. That's how it works. Like the pills. First one's free, last one's everything." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "Fuuka says it's at the bottom now. Since the rope. Angry. Says it sounds like somebody who's gonna be very polite at you." },
        { s: 'shinjiro', f: 'serious', t: "Doesn't matter where it is. It still keeps up its end. That's how it works. Like the pills. You can quit the guy. You can't quit what he gave you till you give it back." }
      ] },
      { dark: true },
      { music: 'darkhour' },
      { n: "It came from the river. The lights went out in a wave from the water inland, block by block, and the red came up through everything after them, the sky first and then the roofs and then the frost on the gravel, every crystal of it lit like a cut." },
      { n: "The laundry line stopped singing. The wind stopped. Not dropped. Stopped, in the middle of a gust, so that her hair, which had been blowing across her face, hung where it was." },
      { n: "His right hand came up in front of his face." },
      { n: "It opened and closed. All five. All at once. Not a tremor in it. The hand of a boy of fifteen who could roll an omelet in one go, who could hold a full pan at arm's length for as long as anybody liked, who could catch thirty in thirty with his eyes shut." },
      { n: "He looked at it as if at a photograph of somebody who'd died." },
      { s: 'shinjiro', f: 'neutral', t: "...There it is. Every night. {!Twelve to one.!} Never missed once." },
      { n: "Behind them the stairwell door was shut. She'd shut it herself, she'd heard the latch go. And from the other side of it, from the top of the stairs, close, so close it was like somebody with their mouth to the crack, a woman's voice.", sfx: 'latch' },
      { n: "{%*You could keep it, child.*%}" },
      { n: "*You've kept so little. Keep this one. Nobody would mind.*" },
      { n: "Solar's whole body went cold from the back of the neck down, in a line, the way it went cold in the field at the sound of the lullaby. She didn't turn round." },
      { n: "Every part of her that had been eaten at by a voice at a door, this year, in three lives, told her not to turn round. She looked at his face instead." },
      { n: "He'd gone white. Not frightened. She'd seen him frightened, in April, on a ward. This was something else. This was a man hearing a sound he'd been hearing in his sleep for three years, and finding out it had been real." }, // Dec 13 2026 (review) (Ken's mother died three years before this winter; ken-koromaru.js 10/4 says three)
      { s: 'shinjiro', f: 'sad', t: "...I know that voice." },
      { s: 'shinjiro', f: 'sad', t: "Heard it once. Three years back. Behind the Strip. That night. She was on the stairs of a building that isn't there anymore, calling up for her kid. Saying his name. She didn't sound scared. That's the thing. She just sounded like somebody calling a kid in for dinner." }, // Dec 13 2026 (review) (three years, as ken-koromaru.js has it)
      { s: 'shinjiro', f: 'serious', t: "And then I didn't hear it anymore. 'Cause of me." },
      { n: "He didn't say whose." },
      { ifRank: { 'ken-koromaru': 6 }, then: [
        { n: "She'd stood at a chain-link fence behind the Strip with a boy and a dog and a bunch of white flowers. She knew exactly which building wasn't there anymore." }
      ], else: [
        { n: "Everybody in the dorm knew the shape of it. Three years ago, a building behind the Strip, a boy, and a Persona that got away from the one holding it. Nobody said it in front of Ken. Nobody had to." } // Dec 13 2026 (review) (three years, as ken-koromaru.js has it)
      ] },
      { n: "*Keep it,* the voice behind the door went on, gently, in no hurry at all. *You took everything else.*" },
      { choose: [
        { t: "(Take his right hand. The lent one. Hold it.)", notes: 3, flag: 'eqx-shinji-red-hand', then: [
          { n: "She took his right hand. It was warm and dry and perfectly steady and it closed on hers at once, exactly, perfectly, with no slow fingers and no lag and no tremor, the grip of a hand that had nothing wrong with it; and she'd never in her life been held by anything that frightened her so much." },
          { n: "It wasn't his. She could feel it wasn't his. It held her like a glove holds a hand." },
          { n: "She didn't let go. She held on to it anyway, in both of hers, the lent hand, the wrong one, so he'd have something to hold that he knew was real." }
        ] },
        { t: "(Step between him and the stairwell door.)", notes: 3, then: [
          { n: "She stepped round him, so she was standing between him and the door, with her back to it. She felt the cold come off the wood behind her through her thick coat, the wrong cold, cold the way a cellar is cold. She didn't turn round. She looked up at him and didn't move." },
          { n: "He looked at her standing there with her back to it, and something in his face broke and was mended in the same second." }
        ] },
        { t: "(Stay where you are. It's his to answer. Let it be his.)", notes: 3, then: [
          { n: "She stayed where she was, at his left side, close enough that her sleeve touched his, and didn't touch him, and didn't speak, and didn't move, as people stand beside someone at a graveside: there, and not in the way." }
        ] }
      ] },
      // CG: eqx-the-slow-one — a dormitory rooftop in the red hour, everything blood red and black, frost on the gravel lit like broken glass, bare planters with leaning stakes; a tall young man in a long coat standing in the middle of the roof with his right hand raised in front of him, shaking, staring at it, a girl close at his side; behind them a shut stairwell door with a pale handprint of frost on it at the height of a small woman's hand.
      { cg: 'eqx-the-slow-one' },
      { n: "He turned round. To the door. He didn't go any nearer it. He stood with his feet apart on the frost and his right hand held up in front of him, open, steady, in the red, like something handed to him in a shop that he wasn't going to buy." },
      { s: 'shinjiro', f: 'serious', t: "...No." },
      { n: "The voice behind the door stopped. Not as if it had been interrupted. As if it were listening." },
      { s: 'shinjiro', f: 'serious', t: "You want me to want nothing. That's your whole thing. Want nothing, take what's handed you, say thanks. I did that for years. I was good at it. Best there was." },
      { s: 'shinjiro', f: 'serious', t: "So here's me wanting something. Out loud. Listen good, 'cause I don't do it twice." },
      { s: 'shinjiro', f: 'serious', t: "I want mine back. The slow one. The one that drops stuff. I want to drop twenty-nine in thirty and catch the thirtieth myself and know I did it." },
      { s: 'shinjiro', f: 'serious', t: "I want to take a minute and a half to write my name. I want to be sitting on this roof in August in a chair with a bad hand, doing nothing, 'cause I wanted to." },
      { s: 'shinjiro', f: 'serious', t: "That's mine. That's all mine. You can't have it, 'cause nobody gave it to you. I'm not giving it to you. {^I'm keeping it.^}" },
      { s: 'shinjiro', f: 'serious', t: "...And this is yours. Take it back. I don't want it. I never wanted it." },
      { n: "For a long moment nothing happened. The red lay on everything. The air didn't move. Her hair hung in front of her face where the wind had left it." },
      { n: "Then his hand shook." },
      { n: "In the red. For the first time. The long fine tremor she'd watched all year on a ward and in a kitchen and on a pier, the slow fingers lagging, the thumb a beat behind, the whole forearm in on the job just to keep it up there." },
      { n: "It came back into his hand in the middle of the hour as if somebody had let go of the other end of it, and he stood there on the frosted roof with his bad hand shaking in front of his face, in the red, where it had never once shaken before, and laughed." },
      { s: 'shinjiro', f: 'happy', t: "...Hah. There it is. There's mine. Look at it. Look at that. Useless." },
      { s: 'solar', f: 'laughing', t: "Drop something." },
      { s: 'shinjiro', f: 'happy', t: "Give it a minute. It'll get there." },
      { cg: null },
      { n: "Behind the door, something let out a breath. A long one, through the crack, the way a person breathes out when they've been told no by a child and have decided, for now, to be patient about it. Then footsteps. Going down the stairs. Slow. Light." },
      { n: "A woman's, in house slippers, one step at a time, all the way down, past the third floor, the second, the first, and the front door, which didn't open, and then nothing." },
      { n: "When the red went off at one, the wind came back mid-gust and hit them both in the face, and the laundry line sang, and the town's lights came on again in a wave from the river inland.", sfx: 'switch' },
      { dark: false },
      { music: 'night' },
      { n: "He went to the stairwell door before she could. On the inside of it, the warm side, the side that faced the stairs, there was frost. Not on the outside, where the cold was. Inside." },
      { n: "One patch of it, the size and shape of a hand, a small one, a woman's, fingers spread, at about the height you'd lay your palm on a door to listen through it." },
      { n: "He looked at it for a long time. Then he wiped it off with his coat sleeve, slowly, with his right arm, the bad one, shaking, three long strokes, until it was only wet wood." },
      { flag: 'eqx-shinji-gave-back' },
      { s: 'shinjiro', f: 'neutral', t: "...Don't tell the kid. Whose it was. Not ever. Not in any world." },
      { s: 'solar', f: 'neutral', t: "I won't." },
      { s: 'shinjiro', f: 'neutral', t: "He's got her right. The real one. In his head. Calling him in. I'm not gonna be the guy who tells him something's been wearing it." },
      { ifRank: { 'ken-koromaru': 10 }, then: [
        { n: "He went down first. Outside Ken's door he stopped and stood in the dark hall with his bad hand flat on the wood, not knocking, listening, the way the thing on the stairs had listened; only it wasn't the same, it wasn't anything like the same, and she watched him stand there until he'd heard the boy breathe." },
        { n: "Then he went down to the last landing and looked over the banister into the front hall, where a white dog lay across the inside of the door with his nose to the gap and his eyes open, and the dog looked up at him and thumped his tail twice on the boards." }
      ], else: [
        { n: "He went down first, all the way, to the last landing, and stopped there, and looked over the banister into the front hall.", sfx: 'steps-wood' },
        { n: "Ken was asleep on his futon by the shoe shelf, where he'd slept since April, one arm flung out; and across the inside of the front door, between the boy and the gap, a white dog lay with his nose to the crack and his eyes open." },
        { n: "Shinjiro stood on the landing with his bad hand on the rail until he'd heard the boy breathe, and the dog looked up at him and thumped his tail twice on the boards." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah. You heard her go. Good boy. Good. Stay there." },
      { ifRoute: 'romance', then: [
        { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', music: 'tender', soft: true },
        { n: "In his room he sat down on the edge of the bed with his coat still on and held his right hand in his left, on his knee, and looked at it shaking." },
        { n: "She knelt in front of him on the cold floor and took it from him and held it against her face, like a cup in winter, and felt it shake there, against her cheek, the slow fingers last." },
        { s: 'shinjiro', f: 'flustered', t: "...That's disgusting. It's shaking all over you." },
        { s: 'solar', f: 'happy', t: "It's yours." },
        { s: 'shinjiro', f: 'neutral', t: "...Yeah. It's mine." },
        { n: "He pulled her up onto the bed by her coat, both hands, the good one and the bad one, clumsy, impatient, the bad one losing its grip on the wool twice and finding it again, and she laughed, and he said *don't* and kissed her to stop her, and it didn't stop her, and he didn't really want it to.", sfx: 'cloth' },
        { n: "He made love to her that night with a hand that shook the whole time and didn't once pretend it wasn't, and every time it lost its hold on her it found her again, slower, on its own, and every time it did he made a sound like a man who couldn't believe his luck." },
        { n: "She woke at five because he was talking in his sleep. Not words. A name, she thought, very quiet, and then *sorry*, and then nothing. She put her hand over his right one on the blanket. In his sleep, slowly, one finger at a time, it closed." }
      ], else: [
        { n: "They sat on the stairs, between the second floor and the first, where you could see the dog. He held his right hand in his left on his knee and looked at it shaking." },
        { s: 'shinjiro', f: 'neutral', t: "...Felt it go. Like somebody took a glove off me. Didn't know I'd been wearing it every night till it went." },
        { s: 'shinjiro', f: 'neutral', t: "Thought I'd mind. Don't. Feel lighter. Like getting out of a coat that isn't yours." },
        { s: 'solar', f: 'tender', t: "And the one you've got?" },
        { s: 'shinjiro', f: 'neutral', t: "Lousy. Couldn't hold a cup right now." },
        { s: 'shinjiro', f: 'happy', t: "...Good lousy." },
        { n: "She put her hand out, palm up, on the stair between them. He looked at it for a while. Then he put his right one in it, shaking, and she closed her fingers on it, and they sat there until the dog fell asleep, which was a long time, because the dog was making a point." }
      ] },
      { phone: [
        { from: 'shinjiro', t: "you eat" },
        { from: 'shinjiro', t: "dont answer" },
        { from: 'shinjiro', t: "dropped my phone twice typing this. good" }
      ], contact: 'Shinjiro Aragaki' }
    ] },

    // Rank 14 (after 2/19, after the rope on 2/18): his right hand held on the rope all the way up (rope burn across the palm).
    // dead.junpei: the house after; he makes rice balls small enough to eat off an open palm for Akihiko, whose hands won't
    // close (story-act5.js eqx-one-line; akihiko.js 13), and sets Junpei's place at breakfast once and takes it away; no
    // chocolate. Otherwise: the tempering lesson Valentine's promised ("Saturday. Kitchen." in eqx-valentine's dating branch,
    // mirrored here by eqx-shinji-dating: romance route or a Shinjiro kiss flag); branches on eqx-her-call / eqx-aki-let-go.
    // Reads ifRoute, dead.junpei, ifEvent eqx-0218, eqx-shinji-red-hand, eqx-shinji-ken-burned. Sets eqx-shinji-dating
    // (a reader flag for this scene only).
    { after: '2/19', title: '14: held', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { ifRoute: 'romance', then: [{ flag: 'eqx-shinji-dating' }], else: [
        { ifCount: { of: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss'], min: 1 }, then: [{ flag: 'eqx-shinji-dating' }], else: [] }
      ] },
      { n: "His right hand was on the table, palm up, when she came in. He'd left it there for her to see." },
      { n: "Across the palm, from the heel of the thumb to the base of the little finger, a rope burn, raw, weeping a little, shiny with the ointment Yukari had put on it on the frozen paving, the dawn they came up, and across the fingers, the slow ones, the same, the skin taken off in a stripe where the gold had run through them." },
      { n: "The left was worse. The left was bandaged to the wrist. The left had done most of the work. But it was the right one he'd put on the table." },
      { s: 'shinjiro', f: 'neutral', t: "...Held. All the way up. Didn't slip once. Didn't think about it. Just went. Hand over hand, the whole Well coming down round my ears, and the bad one held every time I put it on the rope." },
      { s: 'shinjiro', f: 'neutral', t: "First thing I ever climbed with it. In the dark, too. In the red. With mine. {_Not the loan. Mine._}" },
      { ifFlag: 'eqx-shinji-red-hand', then: [
        { s: 'shinjiro', f: 'neutral', t: "Thought about you holding the other one. On the roof. That's what I was thinking, halfway up. That you held the wrong one so I'd know which was the right one." }
      ] },
      { ifFlag: 'dead.junpei', then: [
        { n: "She didn't say anything about the hand. Neither of them could. The house was too quiet for it." },
        { n: "It had been quiet since the courtyard, the specific quiet of a house where somebody's missing who made most of the noise, and the television in the lounge was on with the sound down because Yukari had turned it on and nobody could bear to turn it off." },
        { n: "He was making rice balls. Small ones. Smaller than she'd ever seen him make, the size of a walnut, a whole tray of them, salted, with a single shred of Kanda-san's plum in each, and he was shaping each one in his bandaged left palm with the fingers of his raw right, slowly, painfully, very carefully, and laying them in rows." }, // Dec 13 2026 (review) (the left is the bandaged hand, two lines up)
        { s: 'shinjiro', f: 'neutral', t: "...For Aki. He can't hold chopsticks. Can't hold a spoon. Hands won't shut. Doctor says there's nothing wrong with 'em." },
        { s: 'shinjiro', f: 'sad', t: "So you make 'em small. Small enough to sit on an open hand. He can tip 'em in. Doesn't have to close anything. Did it all morning. He ate eleven. Said he wasn't hungry. Ate eleven." },
        { s: 'shinjiro', f: 'sad', t: "...Spent the spring feeding me, he did. Spoon by spoon, in that ward, while I couldn't. Told me so, after. Like it was nothing. Now I'm the one doing it. Backwards. Same guy." }, // Dec 13 2026 (Kat's answers) (last winter he was in a coma; Akihiko fed him on the ward this spring, and it's Akihiko he's feeding now)
        { n: "He set the last one in its row. Then he looked at the end of the table, by the lounge door. At the left end of the bench there, where somebody had always sat with his feet up on the next chair and his cap on backwards, talking with his mouth full." },
        { s: 'shinjiro', f: 'sad', t: "Put a bowl out. This morning. At breakfast. Didn't think. Hand did it. Every bowl, and then I stood there holding one more." }, // Dec 13 2026 (Kat's answers) (head count loosened; it varies by path)
        { s: 'shinjiro', f: 'sad', t: "Took it away again before anybody came down. Ken saw. Didn't say anything. Kid's been not saying anything to me all year. Best thing anybody ever did for me." },
        { choose: [
          { t: "(Sit down at the end of the bench. In his place. Stay there.)", notes: 3, then: [
            { n: "She sat down at the left end of the bench, where Junpei had sat, and put her feet up on the next chair the way he did, which she'd never done in her life, and the chair scraped, and the sound of it was so exactly his that Shinjiro turned away to the sink for a while." },
            { n: "When he turned back he put one of the walnut rice balls in front of her on a saucer, and stood there with his arms folded, braced, until she'd eaten it.", sfx: 'plate' }
          ] },
          { t: "He'd have bet on you. The whole climb. Odds on the bad hand.", notes: 3, then: [
            { s: 'shinjiro', f: 'neutral', t: "...Yeah. He would. He had me in that book all year. Odds on everything I did." },
            { s: 'shinjiro', f: 'sad', t: "Bet he had odds on himself, too. Somewhere in that book. Bet he had 'em long." }
          ] },
          { t: "(Shape one with him. Hold your hand open under his.)", notes: 3, then: [
            { n: "She held her hand open under his, palm up, and he looked at it and then put a pinch of warm rice into it, and she shaped it the way he shaped them, with her fingers, small, salted, a shred of plum in the middle, badly, and laid it in the row with the others." },
            { n: "It was lopsided. It was the size of a walnut." },
            { s: 'shinjiro', f: 'neutral', t: "...That one's his. Aki's. He'll know. He'll eat it last." }
          ] }
        ] },
        { ifRoute: 'romance', then: [
          { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', music: 'tender', soft: true },
          { n: "She slept in his room that night and they didn't do anything but sleep." },
          { n: "He lay on his back with his bandaged hand on his chest and his right arm round her and his rope-burned palm open on her shoulder, because it hurt to close, and every time she woke, which was often, he was awake, looking at the ceiling, and every time he felt her wake his hand moved on her shoulder, a little, to say *go back to sleep, I've got it*." }
        ], else: [
          { n: "Later Akihiko came down and sat at the table with his hands open on his knees, and Shinjiro put the tray in front of him without a word and went back to the sink, and Akihiko looked at the rows of tiny rice balls for a long time, and then put his open right hand flat on the table beside the tray, palm up, and Shinjiro, without turning round from the sink, reached back and put one in it." }
        ] }
      ], else: [
        { ifFlag: 'eqx-her-call', then: [
          { n: "Upstairs, somebody was shouting IT'S HER CALL again, and somebody else, Akihiko, was shouting at him to shut up, and both of them were laughing so hard it came down through the ceiling like weather. They'd been doing it since they came up. Junpei had done it in the bath." },
          { s: 'shinjiro', f: 'neutral', t: "...He's gonna do that till March. Iori. You know that. Every hour on the hour. I'm gonna put him in the curry." }
        ] },
        { ifFlag: 'eqx-aki-let-go', then: [
          { n: "Upstairs, Akihiko was laughing at something on the television, out loud, at nothing, the way she hadn't heard him laugh since another year. He'd come up the rope with his hands open. He'd opened them himself." },
          { n: "Shinjiro had been below him on the rope and seen it happen and hadn't said a word about it since, to anyone, which meant it was the biggest thing he'd ever seen." },
          { s: 'shinjiro', f: 'neutral', t: "...Watched him let go. On his own. Grabbed the next one like it was nothing. Fourteen years I've known him. Never seen him put anything down." }
        ] },
        { n: "On the counter by the stove there was a slab of something white and smooth that she realized, after a second, was the marble pastry board from the back of the cupboard that nobody ever used, and a bag of chopped dark chocolate, and a glass bowl, and a thermometer, the long thin kind, in a cup of water, like a fever." },
        { ifFlag: 'eqx-shinji-dating', then: [
          { s: 'shinjiro', f: 'neutral', t: "Said Saturday. Saturday got eaten. By a rope. So it's now. You still don't know what tempering is." },
          { s: 'solar', f: 'flustered', t: "I still don't know what tempering is." },
          { s: 'shinjiro', f: 'neutral', t: "...Course you don't. Coat off. Wash your hands. Your chocolate was gray. Chocolate's not supposed to be gray. It's supposed to snap." } // Dec 13 2026 (Kat's answers) (American spelling)
        ], else: [
          { s: 'shinjiro', f: 'neutral', t: "Hyein told me. About Valentine's. Said you made chocolate at midnight in my saucepan and it came out gray and lumpy and you gave it to everybody anyway. Said it tasted fine. She's a liar. She's a good liar." },
          { s: 'solar', f: 'flustered', t: "It did taste fine." },
          { s: 'shinjiro', f: 'neutral', t: "It looked like a sidewalk." }, // Dec 13 2026 (Kat's answers) (American spelling)
          { s: 'shinjiro', f: 'neutral', t: "...So you're learning. Coat off. Wash your hands. Chocolate's not supposed to be gray. It's supposed to snap." } // Dec 13 2026 (Kat's answers) (American spelling)
        ] },
        { n: "He showed her. He did it the slow way, the way he did everything now, with his bandaged left holding the bowl and his raw right doing the fine work: melt two thirds of it over water that wasn't allowed to boil, till the thermometer said forty-five, no more." },
        { n: "Off the heat; the last third in, stirring, stirring, till it came down, and down, and the gloss went dull and thick." },
        { s: 'solar', f: 'neutral', t: "How do you know when?" },
        { s: 'shinjiro', f: 'neutral', t: "It tells you. ...There." },
        { n: "The thermometer said twenty-eight." },
        { s: 'solar', f: 'smirk', t: "It didn't tell you anything. You looked." },
        { s: 'shinjiro', f: 'neutral', t: "Told me first. You weren't listening." },
        { n: "Then back over the water for ten seconds, five, and off again, and up to thirty-one, and not a degree past." },
        { s: 'shinjiro', f: 'neutral', t: "That's all it is. Heat it up, let it cool, bring it back. Not too much either way. You rush it, it goes gray. It's got a memory. It remembers if you were careless with it." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "He dipped the back of a spoon in it and laid the spoon on the cold marble and they both stood and looked at it for two minutes, which was a very long time to look at a spoon, until the chocolate on it set, glossy and dark, and he picked it up and broke the shell off it, and it snapped. Clean. A small bright sound in the kitchen.", sfx: 'crack' },
        { s: 'shinjiro', f: 'happy', t: "...Hear that? That's the whole thing. That snap." },
        // CG: eqx-tempered — a dorm kitchen at night, warm light over the stove, a white marble pastry board with a glossy pool of dark chocolate on it and a thermometer in a cup; a tall young man with a bandaged left hand and a rope-burned right holding a broken shell of chocolate up to the light, half smiling, and a girl beside him with chocolate on her fingers, laughing.
        { cg: 'eqx-tempered' },
        { choose: [
          { t: "Again. Let me do it.", notes: 3, then: [
            { n: "She did it. She rushed it. It went gray." },
            { n: "He scraped it back in the bowl and put it over the water and handed her the spoon again, and stood at her shoulder, and on the third try, at thirty-one, not a degree past, with his raw hand over hers on the spoon not steering, just resting there, it snapped." }, // Dec 13 2026 (Kat's answers) (American spelling)
            { s: 'shinjiro', f: 'neutral', t: "...There. You heard it. {_That's yours._} Nobody did that for you." }
          ] },
          { t: "(Dip your finger in it. Taste it.)", notes: 3, then: [
            { n: "She dipped her finger in the bowl, at thirty-one, and he made a sound of real pain, as if she'd licked the good knife, and she put it in her mouth, and it was dark and smooth and bitter at the back and not gray at all." }, // Dec 13 2026 (Kat's answers) (American spelling)
            { s: 'shinjiro', f: 'flustered', t: "...You don't put your finger in it. You don't. That's... that's thirty-one degrees of work, that is. That's twenty minutes." },
            { s: 'solar', f: 'happy', t: "It's good." },
            { s: 'shinjiro', f: 'flustered', t: "...Yeah. Course it's good. I made it." }
          ] }
        ] },
        { cg: null },
        { n: "They made a tray of them. Small, glossy, uneven, set on the marble in rows, and when they'd set he broke one in half to check and gave her the half, and it snapped, and they ate them standing at the counter." },
        { n: "By the time the tray went through to the lounge it had eleven on it, and by the time it came back it had none, and Koromaru, who was never given chocolate, never ever, was given a dog biscuit from the jar instead so as not to feel left out, and took it to the front door to eat facing the street." },
        { ifRoute: 'romance', then: [
          { n: "Later, with the kitchen dark and the marble washed and the bowl soaking, there was still chocolate on the back of his wrist, a streak of it, set, above the bandage, and she took his wrist and put her mouth on it and he stopped breathing." },
          { s: 'shinjiro', f: 'flustered', t: "...Hands are wrecked. Both of 'em. I can't do anything with 'em. {~I can't even...~}" },
          { s: 'solar', f: 'neutral', t: "Then don't." },
          { n: "He looked at her in the dark for a long moment, his hair in his eyes, and then he laughed, low, rough, and backed against the counter, and let her. He let her do everything." },
          { n: "He held his ruined hands out to either side of him on the edge of the counter like a man on a rope who's just been told it's all right to let go, and let her undo his shirt and put her mouth on the three pale lines on his chest one at a time, and tip her head back for him, and take him up the back stairs by his wrist, not his hand, so as not to hurt it.", sfx: 'steps-wood' },
          { n: "And in his room she didn't let him use them at all, and he said into her neck, somewhere very late, that it was the worst thing anybody had ever done to him and could she please do it again." },
          { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Early Morning', bg: 'eqx-shinjiro-room', soft: true },
          { n: "In the morning there was chocolate on his pillow, a fingerprint of it, hers, and he looked at it for a long time with an expression she'd only seen on him at the window in December, and didn't let her wash the pillowcase." }
        ], else: [
          { n: "Later, washing the marble, he talked to the sink." },
          { s: 'shinjiro', f: 'neutral', t: "Thing about tempering is, you can do it again. It goes gray, you don't throw it out." }, // Dec 13 2026 (Kat's answers) (American spelling)
          { s: 'shinjiro', f: 'neutral', t: "You melt it down. Bring it back up slow. It remembers how to snap." },
          { s: 'solar', f: 'tender', t: "Is this still about chocolate?" },
          { s: 'shinjiro', f: 'flustered', t: "...It's about chocolate. Dry the board." }
        ] }
      ] },
      { n: "At one, her phone." },
      { ifFlag: 'dead.junpei', then: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. aki cleared the tray. ugly ones last" },
          { from: 'shinjiro', t: "hand held. all the way up. still cant believe it" }
        ], contact: 'Shinjiro Aragaki' }
      ], else: [
        { phone: [
          { from: 'shinjiro', t: "you eat" },
          { from: 'shinjiro', t: "dont answer. 31 degrees. not one past" },
          { from: 'shinjiro', t: "hand held. all the way up. still cant believe it" }
        ], contact: 'Shinjiro Aragaki' }
      ] }
    ] },

    // Rank 15, MAX (after 2/24; written for the last days of February, the dated lines have ifBefore 3/1 / 3/3 late versions): the seedlings potted up into tins on the sill; Thursday's supper (3/3)
    // planned on the back of a shopping list (story-act5.js eqx-last-supper: he cooks everything); two folding chairs carried
    // up to the roof at dusk, a month early, "practice"; his forecast read off the 12/21 answer (ifChoice red R / S / H / stay /
    // equinox / bad: where he'll be, never an ask; the year's ending is never decided here); a low flame (the true ending's
    // "a pot on a low flame"; never breakfast for two, which the Stay ending keeps). He gives her a seedling in a tin: Elizabeth's
    // rule, anything held like you mean it comes through. Reads eqx-shinji-seed-hers, eqx-shinji-key-kept, eqx-shinji-sheet-his,
    // dead.junpei / dead.aigis, ifTaken, ifRoute. Sets eqx-shinji-flame (always: afterMax marker) and eqx-shinji-pot-hers /
    // eqx-shinji-pot-sill / eqx-shinji-pot-leaf. Nothing else reads them.
    { after: '2/24', title: '15: a low flame', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
      { bg: 'iwatodaidorm-kitchen-night' },
      { flag: 'eqx-shinji-flame' },
      { n: "The egg carton was gone. In its place, along the whole length of the sill over the sink, a row of tins." },
      { n: "Tomato tins, mostly, and two that had been peaches, and one that had been Ken's cocoa, washed, labels soaked off, holes punched in the bottoms with a nail and a hammer at eleven o'clock the night before so that Mitsuru had come down in her dressing gown to find out who was building something." },
      { n: "In each tin, one plant. Ten of them, a hand tall now, stems gone purple at the base and furred, the true leaves out, jagged, the smell coming off them when the stove was on like the inside of a summer." },
      { ifFlag: 'eqx-shinji-seed-hers', then: [
        { n: "Hers was in the peach tin at the end. The pushy one. Still the tallest. He'd put a strip of tape on the tin that said *PUSHY*, and under it, smaller, because Ken had objected, *(hers)*." }
      ] },
      { ifFlag: 'eqx-shinji-key-kept', then: [
        { n: "On a nail by the fridge, beside next year's calendar, the one he'd bought in January, a brass key on a gray string. It opened nothing now. It hung there anyway, where he could see it from the stove." }
      ] },
      { ifBefore: '3/3', then: [
        { n: "He was at the table, not the stove, with a pencil and the back of an old shopping list and his tongue at the corner of his mouth, writing, slowly, in his own hand, a list that went all the way down one side and had started up the other." },
        { s: 'shinjiro', f: 'neutral', t: "Thursday. I'm cooking. Everything. Don't tell anybody. They'll try to help." },
        { s: 'solar', f: 'neutral', t: "What's everything?" },
        { s: 'shinjiro', f: 'neutral', t: "Everything. Curry in the middle. The real one. Kid's chopping. Nobody else in the kitchen. I'm gonna need the lounge table. Don't tell Mitsuru that either." }
      ], else: [
        { n: "He was at the table, not the stove, with the back of an old shopping list in front of him, written all the way down one side and up the other in his own hand, and a pencil tick beside every line." },
        { s: 'shinjiro', f: 'neutral', t: "Thursday's list. Cooked every line of it. Can't throw it out. Tried." },
        { s: 'solar', f: 'neutral', t: "Every line?" },
        { s: 'shinjiro', f: 'neutral', t: "Every line. Curry in the middle. The real one. Kid chopped. Took the lounge table as well and it still didn't fit. Mitsuru hasn't said a word about the table. Don't remind her." }
      ] },
      { n: "She looked at the list upside down. It was long." },
      { n: "It had every name in the house on it, the guesthouse, the girls, the parents, beside dishes, in his leaning pencil; somebody's mother's soup beside a mother, somebody's favorite beside a boy; things he must have been noticing all year, at the stove, with his back to the room, who ate what first and what they left and what they went back for." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "He'd been keeping it the whole time. A list of what everybody wanted, that none of them had ever asked him for." },
      { s: 'solar', f: 'smirk', t: "I'm on there." },
      { s: 'shinjiro', f: 'flustered', t: "Everybody's on there. Don't read a guy's list." },
      { ifFlag: 'dead.junpei', then: [
        { n: "Halfway down the first side there was a line through a name. Not crossed out. One straight line, pressed, the way Ken's book did it. Beside it, he'd still written the dish. *Yakisoba. Too much mayo.* He hadn't been able to not write it." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "There was a name near the bottom with nothing beside it at all. There never had been. She'd never eaten. He'd laid her a place anyway, every night of last year, and she'd sat at it very straight. He'd left the line blank, and left the name." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Come on. Roof. Bring that. The other one." },
      { n: "*That* was a folding chair. Two of them, the old metal ones from the command room that nobody had sat in since Ikutsuki, leaning by the back door. He took one under his left arm, and she took the other, and they went up the back stairs with them banging on every step.", sfx: 'steps-wood' },

      { place: 'Iwatodai Dorm · Rooftop', time: 'Evening', bg: 'iwatodaidorm-roof-evening', music: 'tender', soft: true },
      { ifBefore: '3/1', then: [
        { n: "The last week of February had come in almost warm, the first evenings all year you could stand on the roof without the wind going through you, and the sky over the bay was doing a long slow orange thing behind the island, and the planters were dark wet dirt with nothing in them yet, and the stakes leaning." }
      ], else: [
        { n: "The cold had let go at last, the first evenings all year you could stand on the roof without the wind going through you, and the sky over the bay was doing a long slow orange thing behind the island, and the planters were dark wet dirt with nothing in them yet, and the stakes leaning." }
      ] },
      { n: "He set his chair down in the middle of the gravel, facing the bay. He set hers next to it. Not close. Not far. An arm's length. A plate's width." },
      { ifBefore: '3/1', then: [
        { s: 'shinjiro', f: 'neutral', t: "...Too early. I know. It's February. You're supposed to do this in August." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "...Too early. I know. You're supposed to do this in August." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Practice." },
      { n: "He sat down. His weight on the left, then the rest of him. He put his hands on his knees, and then in his coat pockets, and then on his knees again, a man who didn't know what you did with your hands when you weren't doing anything." },
      { n: "She sat down in the other one. The metal was cold through her skirt. The bay went on doing the orange thing." },
      { n: "They did nothing. For a long time. It was the hardest thing she'd seen him do all year, harder than the pan, harder than the pencil, and he did it, sitting in a cold folding chair on a roof with his jaw set, doing nothing on purpose, the way he'd once held a full pan out at arm's length in the light and counted to ten." },
      // CG: eqx-shinjiro-two-chairs — a dormitory rooftop at dusk in late winter, an orange sky over a bay and an island skyline, bare planters of wet dirt with leaning stakes; two old metal folding chairs set an arm's length apart facing the water, a tall young man in a long mended coat sitting stiffly in one with his hands on his knees, a girl in the other, both doing nothing at all.
      { cg: 'eqx-shinjiro-two-chairs' },
      { s: 'shinjiro', f: 'neutral', t: "...This is terrible. How do people do this." },
      { s: 'solar', f: 'happy', t: "You're doing it." },
      { s: 'shinjiro', f: 'neutral', t: "I'm sitting here thinking about rice. That's not doing nothing. That's doing rice in my head." },
      { s: 'solar', f: 'smirk', t: "How's the rice?" },
      { s: 'shinjiro', f: 'neutral', t: "...Needs another minute. Quiet. I'm doing nothing." },
      { cg: null },
      { n: "Below them on the river street the house behind its bare tree was dark. It had been dark since December. Neither of them looked at it, and both of them knew to the inch where it was, like a step in the dark." },
      { ifBefore: '3/3', then: [
        { s: 'shinjiro', f: 'neutral', t: "Gonna tell you where I'll be. On Saturday. After. That's all. Not asking anything. I don't do that. You know I don't do that." }
      ], else: [
        { s: 'shinjiro', f: 'neutral', t: "Gonna tell you where I'll be. After. That's all. Not asking anything. I don't do that. You know I don't do that." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Just so you've got it. So you're not wondering about a guy in a kitchen when you've got enough to wonder about." },
      { ifChoice: { red: ['R', 'S', 'H'] }, then: [
        { s: 'shinjiro', f: 'neutral', t: "You said a door. Down there, {!in the red!}, in the field. Your home. One of 'em. I heard you say it." },
        { s: 'shinjiro', f: 'neutral', t: "Good. Go home. Eat something. Somebody there's gonna cook for you and you're gonna let 'em, and you're not gonna poke it." },
        { s: 'shinjiro', f: 'neutral', t: "And I'll be here. In that kitchen. I'm gonna keep a pot on. Low. Every night. Not 'cause you're coming back. 'Cause that's how a kitchen's supposed to be. Somebody comes in out of the cold, there's something on." }
      ] },
      { ifChoice: { red: 'stay' }, then: [
        { s: 'shinjiro', f: 'neutral', t: "You said you're staying. Down there. 'Cause you want to. I heard it. The whole field heard it and didn't have anything to say back." },
        { s: 'shinjiro', f: 'serious', t: "I'm not gonna tell you I'm glad. 'Cause then it's weight. Then it's on you. I'm not putting a single thing on you." },
        { s: 'shinjiro', f: 'flustered', t: "...I'm glad. {|}Hah. There. Said it. That's mine, though. That's not yours to carry. I'm holding that one myself." },
        { s: 'shinjiro', f: 'neutral', t: "I'll be in the kitchen. Pot on. Low. Every night. Same as I would anyway." }
      ] },
      { ifChoice: { red: 'equinox' }, then: [
        { s: 'shinjiro', f: 'neutral', t: "You held your hand out. Down there. Didn't take hers. Everybody saw. Nobody knows what that is. Elizabeth goes quiet. Fuuka says it sounds like three places at once." },
        { s: 'shinjiro', f: 'neutral', t: "So I don't know where you'll be. Fine. Doesn't change where I'll be. Kitchen. Pot on. Low. Every night. Wherever you are, there's gonna be a pot on somewhere with your bowl next to it, and you don't ever have to come and eat it." }
      ] },
      { ifChoice: { red: 'bad' }, then: [
        { s: 'shinjiro', f: 'neutral', t: "I heard what you said down there. In the field. I'm not gonna tell you what I think about it. You know what I think. I'm not holding it against you. I'm not holding anything." },
        { s: 'shinjiro', f: 'neutral', t: "I'll be in the kitchen. Pot on. Low. Every night. That's not about anything down there. That's about you." }
      ] },
      { ifChoice: { red: ['R', 'S', 'H', 'stay', 'equinox', 'bad'] }, then: [], else: [
        { s: 'shinjiro', f: 'neutral', t: "I'll be in the kitchen. That's it. That's the whole forecast. Pot on. Low. Every night." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "...And in August. Up here. In this chair. That's on the sheet. Sort of. Still not showing you. Summer, I said." },
      { ifTaken: 'shinjiro', then: [
        { s: 'shinjiro', f: 'neutral', t: "And whoever else you've got. I know. Whole house knows. Doesn't take anything off this. I'm not keeping score. That's Iori's job." },
        { ifFlag: 'dead.junpei', then: [
          { n: "He heard himself say it. She saw him hear it. He looked at the bay for a long time, and didn't take it back." },
          { s: 'shinjiro', f: 'sad', t: "...Was Iori's job." }
        ] }
      ] },
      { n: "He got up. He went down the stairs without a word and was gone long enough for the orange to go out of the sky, and came back up with something in his good hand, held against his chest the way he'd carried the jar of plums across the bridge.", sfx: 'steps-wood' },
      { n: "A tin. A peach tin, with holes in the bottom, and dirt in it, and one plant, a hand tall, the stem gone purple at the base, the jagged leaves out." },
      { ifFlag: 'eqx-shinji-seed-hers', then: [
        { n: "*PUSHY,* said the tape. *(hers).*" }
      ], else: [
        { n: "The tallest one. The one that had come up first, in the corner, on the eighth day. He'd planted it himself, all twelve, every one. He'd picked this one for her anyway." }
      ] },
      { s: 'shinjiro', f: 'neutral', t: "Elizabeth says you can carry stuff through. Wherever you go. If you hold it like you mean it." },
      { s: 'shinjiro', f: 'neutral', t: "Doesn't mean anything. I'm not giving you a thing to remember me by, that's stupid, I'm not dead. It's a tomato. It needs a window and somebody to turn it. It'll grow whether you're there or not. Whether I am or not. That's the good thing about 'em." },
      { choose: [
        { t: "I'll hold it. Like I mean it.", notes: 3, flag: 'eqx-shinji-pot-hers', then: [
          { n: "She took it in both hands. It was cold from the stairwell, and heavier than it looked, the wet dirt, and it smelled when her thumb brushed a leaf, green and sharp, like August on a roof." },
          { s: 'shinjiro', f: 'neutral', t: "...Turn it to the light. Quarter turn. Every night. Don't overwater it. You'll overwater it." },
          { s: 'solar', f: 'happy', t: "I'll overwater it." },
          { s: 'shinjiro', f: 'happy', t: "...Yeah. You will. It'll live. They're tougher than you'd think." }
        ] },
        { t: "Keep it on the sill. With the others. It's still mine there.", notes: 3, flag: 'eqx-shinji-pot-sill', then: [
          { s: 'shinjiro', f: 'neutral', t: "...On the sill. End of the row. Yeah. Okay." },
          { s: 'shinjiro', f: 'neutral', t: "I'll turn it with the rest. Every night. That's not waiting. That's watering. Anybody'd do that." },
          { s: 'solar', f: 'tender', t: "Don't overwater it." },
          { s: 'shinjiro', f: 'happy', t: "...Hah. That's my line." }
        ] },
        { t: "(Pinch off one leaf. Put it in your inside pocket. Give him back the plant.)", notes: 3, flag: 'eqx-shinji-pot-leaf', then: [
          { n: "She pinched off one leaf, a small one, low on the stem, the way she'd seen him do it in July with the yellow ones, and put it in the inside pocket of her coat, flat, where it wouldn't bend, over her heart; and gave him the tin back.", sfx: 'cloth' },
          { n: "The smell of it was on her fingers. Green and sharp." },
          { n: "He looked at the pocket. He'd seen her put a card in a pocket like that once, in another year. His face did a thing she'd never seen it do, very quickly, and then he looked at the tomato instead." },
          { s: 'shinjiro', f: 'neutral', t: "...It'll go brown. In a day. A leaf." },
          { s: 'solar', f: 'neutral', t: "It'll still smell like this." },
          { s: 'shinjiro', f: 'neutral', t: "...Yeah. It will. Weeks. They do that." }
        ] }
      ] },
      { ifRoute: 'romance', then: [
        { n: "It was dark by then. The town's lights were on below them, ordinary, gold, and the bay was black, and he sat back down in his folding chair and then didn't stay in it." },
        { n: "He reached across the arm's length between the two chairs, the plate's width, and took her by the front of her coat in his bad hand, slowly, the slow fingers last, and pulled, and she came, out of her chair and into his lap in a clatter of cold metal, and he kissed her there on a folding chair on a roof in February like it was August and he had all the time in the world and wasn't going to hurry any of it." },
        { s: 'shinjiro', f: 'flustered', t: "...This is a terrible chair. This is the worst chair. Who sits in these." },
        { s: 'solar', f: 'happy', t: "You're doing nothing in it." },
        { s: 'shinjiro', f: 'happy', t: "...Hah. Yeah. This is doing nothing. {.Best nothing I ever did.}." },
        { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', music: 'romance', soft: true },
        { n: "In his room he let her in first and shut the door and stood with his back to it, the way he'd stood on the roof with his back to the stairwell, the one door, and looked at her in the dark, all of her, the way he'd looked at the first snow, for a long time, as if there might be a second one.", sfx: 'door-close' },
        { n: "It was slow. He wanted it slow, and didn't say so, and she knew; his hands shaking on her and not hiding it, the bad one losing her and finding her and the good one never letting her go, the three pale lines on his chest warm under her palms, and his breath going rough against her throat the way it went over a pot he'd been told not to lift the lid off." },
        { n: "He didn't say anything that sounded like a goodbye, and neither did she, and somewhere in it she understood that they weren't going to, that it wasn't the kind of thing either of them knew how to say and they'd both decided, without saying, to be bad at it together." },
        { n: "She woke at six. He was at the window, in his shirt, with the curtain held back an inch in his right hand, looking out." },
        { s: 'solar', f: 'neutral', t: "Snow?" },
        { s: 'shinjiro', f: 'neutral', t: "...Nah. Checked. Too warm. Plum's out at the shrine, Ken says. Spring, then." },
        { s: 'shinjiro', f: 'neutral', t: "Still gonna look. Every morning. Habit. You did that. Don't make it a thing." }
      ], else: [
        { n: "It was dark by then. The town's lights came on below them, ordinary, gold, and the bay went black, and they sat in the two cold chairs an arm's length apart and did nothing, on purpose, together, for a long time, until she looked over and he'd fallen asleep. Sitting up." },
        { n: "His chin on his chest and his hands on his knees and his hair in his eyes, on a roof, in the cold, in a folding chair, doing nothing so well that he'd gone to sleep in the middle of it." },
        { n: "She took his coat off the back of his chair, where he'd hung it, and put it over him, the long one, Miseon's seams, the hem frayed where it caught on the rope.", sfx: 'cloth' },
        { ifFlag: 'eqx-shinji-coat-over', then: [
          { n: "She tucked it in round his shoulders the way he'd tucked it round ten seedlings in a carton in the red. He didn't wake. He said something, low, asleep." }
        ], else: [
          { n: "She tucked it in round his shoulders. He didn't wake. He said something, low, asleep." }
        ] },
        { s: 'shinjiro', f: 'neutral', t: "...Family cuts." },
        { n: "She sat back down in the other chair. She didn't go in for a long time." }
      ] },
      { n: "At one, her phone." },
      { phone: [
        { from: 'shinjiro', t: "you eat" },
        { from: 'shinjiro', t: "dont answer" },
        { from: 'shinjiro', t: "pots on. low. go to sleep" }
      ], contact: 'Shinjiro Aragaki' }
    ] }
  ],
  // After MAX: they only exist on the path where he lived (deadLink stops the link otherwise). The first two play between
  // rank 10 and rank 11 (the seedlings' first morning is skipped once rank 11 has played, eqx-shinji-gym; the omelet lesson
  // once Junpei has died, since Akihiko's hands won't close then); the third fills the gaps between ranks 11 and 15; the last
  // two rotate after MAX (rank 15, eqx-shinji-flame). Akihiko's lesson is still fine after 15 on the paths where it plays.
  afterMax: [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', noFlags: ['eqx-shinji-gym'], scene: [
      { bg: 'iwatodaidorm-kitchen-night', music: 'tender' },
      { n: "Something had come up in the egg carton. Two somethings. In the corner cell and the one next to it: two pale crooked stalks no longer than a fingernail, bent over at the top like somebody bowing, with the split seed case still stuck on one of them like a hat." },
      { n: "He was sitting at the table looking at them. Not doing anything. Just looking, with his chin on his fist, the way he'd looked at the first snow." },
      { s: 'shinjiro', f: 'neutral', t: "...Two. This morning. Day eight. Hardware lady said seven. Late. Like me." },
      { s: 'solar', f: 'smirk', t: "One's still got its hat on." },
      { s: 'shinjiro', f: 'neutral', t: "Leave it. Comes off when it's ready. You pull it, the head comes with it." },
      { choose: [
        { t: "(Sit down. Look at them with him.)", notes: 3, then: [
          { n: "She sat down beside him and put her chin on her fist too and looked at them, two crooked green things in a cardboard egg carton on a windowsill in the middle of winter, and he didn't say anything, and nor did she, and after a while Ken came in for water and stopped in the doorway and looked at the two of them looking at an egg carton, and backed out without a word, and they heard him on the stairs telling somebody, in a hushed voice, that something important was happening in the kitchen." } // Dec 13 2026 (review) (afterMax can play after 2/18; Junpei can be gone) // Dec 13 2026 (Kat's answers) (it can be February)
        ] },
        { t: "The corner one's mine.", notes: 2, then: [
          { ifFlag: 'eqx-shinji-seed-hers', then: [
            { s: 'shinjiro', f: 'neutral', t: "...Yeah. Came up first. Course it did. Pushy." }
          ], else: [
            { s: 'shinjiro', f: 'neutral', t: "...Since when. I planted that." },
            { s: 'shinjiro', f: 'neutral', t: "...Fine. Yours. Came up first. Course it did. Pushy." }
          ] },
          { s: 'shinjiro', f: 'happy', t: "Don't touch it. I'm serious. Don't touch it. You'll breathe on it wrong." }
        ] }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', noFlags: ['dead.junpei'], scene: [
      { bg: 'iwatodaidorm-kitchen-night', music: 'night' },
      { n: "He was teaching Akihiko to cook. This was, Akihiko said, a terrible idea, and he'd agreed to it at once. One dish. Rolled omelet." },
      { n: "Shinjiro stood at his shoulder with his arms folded and watched Akihiko break the fourth egg into the bowl with a fist that was built to break other things, and said nothing, and said nothing.", sfx: 'crack' },
      { s: 'shinjiro', f: 'neutral', t: "...Gentler." },
      { n: "Once, very quietly, as if to a dog." },
      { s: 'akihiko', f: 'earnest', t: "I AM being gentle. This is me being gentle. This is the gentlest I've ever been with anything." },
      { s: 'shinjiro', f: 'neutral', t: "...Yeah. I know. That's what's so sad about it." },
      { n: "The omelet came out in three pieces and slightly gray. Akihiko looked at it on the plate as if it had betrayed him personally. Shinjiro took a fork and ate a piece of it standing at the counter, slowly, all of it, all three pieces, and put the fork down." },
      { s: 'shinjiro', f: 'neutral', t: "Good." },
      { n: "Akihiko stared at him, and then at Solar in the doorway, and then put his hand over his face." },
      { s: 'akihiko', f: 'flustered', t: "...He's never said good about anything I've made. In fourteen years. It's gray, Shinji. {^It's GRAY.^}", cutin: 'flustered' },
      { s: 'solar', f: 'laughing', t: "It's very gray." },
      { s: 'akihiko', f: 'earnest', t: "Thank you. Somebody in this kitchen is honest." }, // Dec 12 2026 (Kat): cut-in
      { s: 'shinjiro', f: 'neutral', t: "You made it. You're here. It's good. Shut up and make another one." }
    ] },
    // Between ranks 11 and 15: the seedlings covered at a minute to twelve (rank 11).
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', flags: ['eqx-shinji-gym'], noFlags: ['eqx-shinji-flame'], scene: [
      { bg: 'iwatodaidorm-kitchen-night', music: 'night' },
      { n: "At a minute to twelve Ken came down the back stairs in his pajamas with a torch, very seriously, and went to the sill without turning the light on, and covered the seedlings, and stood there a moment with his hand flat on top of the cover, like a lid on a pot that wanted to boil over." },
      { n: "Shinjiro watched him from his chair by the door with his arms folded. He didn't get up. He didn't tell him he'd done it right. Ken knew he had; he'd done it right every night." },
      { s: 'ken', f: 'neutral', t: "...They're shy. I know. You don't have to say it again." },
      { s: 'shinjiro', f: 'neutral', t: "Didn't say anything." },
      { s: 'ken', f: 'neutral', t: "You were going to." },
      { s: 'solar', f: 'smirk', t: "He was going to." },
      { s: 'shinjiro', f: 'neutral', t: "Whose side are you on." },
      { s: 'solar', f: 'happy', t: "The tomatoes'." },
      { choose: [
        { t: "(Wait up with them. Till one.)", notes: 3, then: [
          { n: "She sat down at the table. Ken sat down at the table." },
          { n: "Shinjiro put the kettle on and didn't ask either of them if they wanted tea, and at twelve the fridge stopped mid-hum and the red came up under the hall door like a lamp in the next room, and nobody looked at it, and under the cover on the sill nothing had anything to turn to, and at one the fridge started again, and Ken lifted the cover and said *straight*, and went to bed.", sfx: 'pot' }
        ] },
        { t: "Goodnight, Ken.", notes: 2, then: [
          { s: 'ken', f: 'happy', t: "Goodnight, Solar-san. Goodnight, Shinjiro-san. Goodnight, tomatoes." },
          { s: 'shinjiro', f: 'neutral', t: "...Don't name 'em. You'll name 'em and then you'll want 'em in your room." }
        ] }
      ] }
    ] },
    // After rank 15 (MAX): the tins on the sill.
    { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', flags: ['eqx-shinji-flame'], scene: [
      { bg: 'iwatodaidorm-kitchen-night', music: 'tender' },
      { n: "He was turning the tins. A quarter turn each, toward the window, along the whole sill, with his right hand, slowly, one at a time, and he didn't stop when she came in, and didn't look round." },
      { n: "There was a pot on the back ring, on a low flame, with the lid on. There was always a pot on the back ring now." },
      { s: 'shinjiro', f: 'neutral', t: "...Third one's put a sixth leaf out. Look. Overnight. Stupid thing thinks it's May." },
      { choose: [
        { t: "(Look. Don't touch.)", notes: 3, then: [
          { n: "She looked. A new leaf no bigger than a fingernail, still folded on itself, jagged at the edges, on a plant that had been a seed in a jar with *DON'T TOUCH* on the side. She didn't touch. He watched her not touch, and nodded, once, down and up." }
        ] },
        { t: "What's in the pot?", notes: 2, then: [
          { s: 'shinjiro', f: 'neutral', t: "Stock. Bones and onion and nothing. It's just on. It's a kitchen. Somebody comes in out of the cold, there's something on." },
          { s: 'shinjiro', f: 'neutral', t: "...You came in out of the cold. Sit down. Bowl's on the side." },
          { s: 'solar', f: 'smirk', t: "Bones and onion and nothing." },
          { s: 'shinjiro', f: 'neutral', t: "And salt. I'm not an animal." }
        ] }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Rooftop', time: 'Evening', flags: ['eqx-shinji-flame'], scene: [
      { bg: 'iwatodaidorm-roof-evening', music: 'tender' },
      { n: "The two folding chairs were still up there. He'd left them out, an arm's length apart, facing the bay, and somebody, Ken probably, had put a brick on the seat of each so they wouldn't blow away, and somebody else, not Ken, had put a cushion under each brick." },
      { n: "He was sitting in one when she came up. Doing nothing. Badly. His knee going." },
      { s: 'shinjiro', f: 'neutral', t: "...Practice. Don't talk. You'll ruin it." },
      { n: "She took the brick off the other chair and sat down in it, and didn't talk, and the bay did its slow orange thing behind the island, and after a while his knee stopped going." }
    ] }
  ]
});
