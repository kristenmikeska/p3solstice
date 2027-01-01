/* Persona 3: Equinox · late-rank hangouts for the romances (Nov 27 2026 sweep; Kat: "use your best judgment and continue").
   Data only, through window.FEMC_GAME_LINK_EXTRAS (core.js indexLinks concatenates each array onto the link it names, after
   the link's own and after haechan-presence.js's). Loads after living.js (same extras object, same merge), before core.js.
   What it adds: `stretchHangouts` (core.js "Links" header) for the six canon romances that run to rank 15: Haechan, Akihiko,
   Shinjiro, Jungwon, Jihoon, Minji. Three each. They play instead of `hangouts` at rank 10+, whenever a rank scene (11–15)
   left the meter short (linkScene: p.ready === rank), so in practice from that link's rank-11 date (1/28 Shinjiro, 1/31
   Jihoon, 2/1 Jungwon / Minji, 2/2 Akihiko, 2/5 Haechan) to the end of term. Haechan already had three (haechan-presence.js);
   these three join them in the rotation.
   Shape: each is one scene at the link's home spot and slot (the laundry room late, the pier, the kitchen in the evening, the
   council room, Game Panic, Seaside Park): a shared opener, then { ifRoute: 'romance' } (heat, always cut away before
   anything explicit, sometimes with a soft scene break to a room) / else the friend version. Every branch has its own choice.
   Gates and rules:
     - Shinjiro only plays at all on eqx-shinji-lived (core.js deadLink blocks a dead link), so his own scenes need no gate.
     - Nobody who can die (dead.<id>: aigis, junpei, shinjiro, cherry, mark, chaewon, sakura, kazuha, eunchae) is named
       after their possible death outside a guard (Junpei is named before 2/18 and, after it, only behind dead.junpei /
       ifAfter; Shinjiro never outside his own scenes; Aigis, Cherry, Mark and the girls never). The guarded reads: dead.junpei after 2/19 (Akihiko's hands, the empty chair at
       Shinjiro's counter), eqx-kept-jihoon / eqx-kept-minji (the roots' marks since 1/21).
     - The rope (2/18) is only mentioned behind { ifAfter: '2/19' }. Nothing names the 1/20 dead (Kanda-san, Mr. Ueda) by name.
     - Mitsuru's rule (nobody goes anywhere in less than six since 12/21): the outdoor spots keep company in sight (Jaesang on
       the pier bench, the guesthouse boys a block ahead, the arcade attendant, Jaehyun on the sea wall) or walk home together.
     - Taejoon's 11 p.m. walk of the third floor (haechan.js round 5) and Mrs. Kim's ten o'clock (jihoon.js rank 10) are kept.
     - No novel titles; places only. Choices: plain = Solar speaks, (parentheses) = she acts.
   Flags: none set. Reads: dead.junpei, eqx-kept-jihoon, eqx-kept-minji; dates ifBefore 2/28 (Akihiko's saucer), ifAfter 2/19.
   Backgrounds: existing names only (home bgs; romance breaks use haechan-bedroom, akihiko-bedroom, eqx-shinjiro-room,
   eqx-guesthouse-room-winter, eqx-guesthouse-minji-room, eqx-arcade-closed).
   [INVENTED — confirm]: Solar trimming Haechan's hair in the laundry room; Taejoon's torch at the door; the odd-sock rule;
   Jaesang's bench and "facing the gate"; the fishermen's green umbrella opened in sleet; the sit-up questions; the onigiri
   lesson; Shinjiro waiting up with the seedlings; the pink ball's ten in a row in February; Mrs. Kim's unfinished crossword
   left for Jungwon; folding the graduation programmes; Jungwon sewing her blazer button; the dance-machine duel; Jihoon's
   curfew texts to Mrs. Kim; the jar of one token a day; Minji's one frame a day; the silver camera turned round on her;
   loading a dead roll blind. */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const add = (id, key, list) => { const x = (X[id] ||= {}); x[key] = [...(x[key] || []), ...list]; };
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, notes, then) => ({ t, notes, then: then || [] });
  const R = (romance, friend) => ({ ifRoute: 'romance', then: romance, else: friend });
  const AFTER_ROPE = (then, els) => ({ ifAfter: '2/19', then, else: els || [] });

  /* ── Haechan · the laundry room, late ── */
  add('haechan', 'stretchHangouts', [
    // 1 · the haircut
    [ { bg: 'iwatodaidorm-laundryroom-night' },
      N("He was sitting on an upturned laundry basket in the middle of the floor with a towel round his shoulders and the kitchen scissors in his lap, the big orange ones nobody was supposed to take out of the kitchen, and he held them up at her when she came in, handles first, like a man surrendering a weapon he had no business owning."),
      T('haechan', 'neutral', "Okay. Before you say anything. I tried. I did the front myself in the bathroom mirror and the mirror lied to me. Mirrors in this town lie. You know that. Fix it."),
      N("The front was, in fairness, a crime. She took the scissors."),
      AFTER_ROPE([
        N("Near the crown, when she lifted the hair to find the line, there it was: the one gray strand, since the rope, coarse and bright against the black like a pulled thread. Her scissors stopped over it on their own."), // Dec 13 2026 (Kat's answers) (American spelling)
        T('haechan', 'neutral', "Leave it. I know where it is. {.I like knowing where it is..}")
      ]),
      R([
        N("She cut slowly, because she wanted to, and he let her, his eyes shut, his head tipping a little further back into her hands every time her fingers went into his hair to lift it, until he wasn't sitting up so much as leaning his whole weight against her stomach, and his breathing had gone somewhere very low and very even that wasn't sleep."),
        T('haechan', 'smirk', "You're taking forever. You're doing it on purpose."),
        C(O("(Keep doing it on purpose.)", 3, [
            N("She ran her fingers back through the whole of it, from his forehead to his nape, with no pretense of a haircut at all, and he made a sound in his throat she was going to think about in class for a week, and then he reached up without opening his eyes and took the scissors out of her hand and put them on the dryer, very carefully, by feel."), // Dec 13 2026 (Kat's answers) (American spelling)
            T('haechan', 'neutral', "Safety first. I'm being very responsible right now. Remember that later."),
            { n: "He stood, and the towel fell, and hair went everywhere, and he didn't care, and neither did she. He walked her backwards to the door with his hands at her waist and his forehead against hers, and turned the light off with his elbow on the way past.", sfx: 'switch' },
            { place: 'Iwatodai Dorm · Haechan’s Room', time: 'Late Night', bg: 'haechan-bedroom', music: 'tender', soft: true },
            N("There was still hair down the back of her shirt. He found every piece. It took him a very long time, and he was very thorough, and somewhere in it she stopped keeping track of what he was looking for."),
            N("In the morning there was a single receipt on his desk, dated, in his hand. *haircut. she didn't finish.*")
          ]),
          O("Hold still or you're getting a fringe.", 2, [
            T('haechan', 'flustered', "That's a threat. That's a real threat. Okay. I'm still. Look at me. I'm a statue. I'm a statue that's very into this."),
            { n: "He held still for exactly as long as it took her to finish, and then he caught her wrist and pulled her down into his lap on the laundry basket, which was not built for two people and said so, and kissed her with hair on his face and hers, laughing into it, until the basket gave up and they both went over onto the warm floor.", sfx: 'fall' }
          ]))
      ], [
        N("She cut. He talked the whole time, because he couldn't not, about the barber on the corner in Incheon who'd cut his hair since he was six and called him *little general*, and the place on the hill above the campus in Syracuse where a guy did it for ten dollars on his porch with a dog asleep on his feet, and how both of them had made exactly the same face at the back of his head."),
        T('haechan', 'neutral', "That face. The one you're doing right now. I can feel it. Two countries and three of you and it's the same face."),
        C(O("(Turn him toward the dark window so he can see.)", 3, [
            N("She turned the basket round. In the black glass of the little back window there were two of them, her with the scissors and him in the towel, faint and gold and a little doubled where the glass was old, and he looked at himself for a long moment, and tilted his head, and his reflection {%took a beat longer than it should have%}, and then caught up."),
            { n: "Neither of them mentioned that. He just reached up and pulled the cord, and the window went dark, and the room was only the room.", sfx: 'click' },
            T('haechan', 'happy', "...Yeah. Okay. That's good. That's a good haircut for both of me.")
          ]),
          O("Do you want it like the porch guy or the general?", 2, [
            T('haechan', 'serious', "...Neither.{|} Like you. Whatever you do. That's the one I want to go home with."),
            N("He said it to the floor, quickly, and then made a joke about the fringe, and she let him, like she always did, and cut it the way she liked it best, and he didn't check it in any mirror at all.")
          ]))
      ]) ],

    // 2 · Taejoon's eleven o'clock
    [ { bg: 'iwatodaidorm-laundryroom-night' },
      { n: "It was ten to eleven and the dryer was doing her socks, and Haechan was on top of it with his knees up and a can of barley tea going warm in his hands, and above them the third floor creaked once, and then again, slow and even, the way it did every night now at this hour.", sfx: 'creak' },
      T('haechan', 'neutral', "There he goes. Your dad. The other one. The Incheon one. He walks the whole floor at eleven like he's checking the doors on a submarine."),
      T('haechan', 'neutral', "He's coming down here next. He always comes down here. He just stands in the door and looks at me and says the time. That's it. The time. Like I don't own a phone."),
      R([
        N("He put the can down. He hooked one finger in the front pocket of her hoodie and reeled her in between his knees, very slowly, watching the door over her shoulder the whole time with an expression of perfect innocence."),
        T('haechan', 'smirk', "We've got about four minutes. I've timed him. He's very consistent. I respect it."),
        C(O("(Use the four minutes.)", 3, [
            { n: "They used them. The dryer was hot against the backs of her legs and he tasted of barley tea and his hands were cold from the can and then they weren't, under the hem of her hoodie, at the small of her back, and she forgot about the stairs entirely, and he clearly didn't, because at three minutes and fifty seconds he went still against her mouth and whispered {.*step*.}.", sfx: 'steps-wood' },
            N("A torch beam came across the doorway and stopped on the floor, exactly on the line of the threshold, and stayed there. Nobody came in. A voice in the hall said *Eleven*, flatly, once, and the beam went away up the stairs again."),
            N("Haechan put his face in her shoulder and laughed so hard he shook, without making a single sound."),
            T('haechan', 'flustered', "He didn't even look. He didn't even look. That's worse. He knows. He's known since December. He's just telling me the time."),
            N("He walked her up at five past, to her door, with his hands in his pockets and a very correct gap between them, like a boy on a first date in a film, and at her door he looked both ways down the hall before he kissed her, which was the only thing he'd done carefully all night.")
          ]),
          O("You could just go upstairs before he gets here.", 2, [
            T('haechan', 'neutral', "And miss it? No. It's my favorite part of the day. A grown man comes all the way downstairs to tell me he's got his eye on me. Nobody's ever bothered before."), // Dec 13 2026 (Kat's answers) (American spelling)
            N("When the torch came, he held up his can to the doorway like a toast. The beam held on him a second, then dipped, very slightly, the way a head nods. *Eleven.* Then it went. Haechan finished his tea in a very good mood and kissed her once, short, on the temple, and sent her to bed.")
          ]))
      ], [
        { n: "When the torch came, it didn't go away up the stairs. It clicked off. Taejoon stood in the doorway a moment in the dark, in his cardigan and his house slippers, and then came in and sat down on the bench along the wall, slowly, with the particular grunt of a man whose knees had opinions, and didn't say the time.", sfx: 'click' },
        N("Haechan looked at Solar. Solar looked at Haechan. The dryer went round."),
        C(O("(Hand Taejoon your can.)", 3, [
            N("She held it out. He looked at it a long moment, and then took it, and drank, and handed it back, and nobody said a word for the whole of the rest of the cycle, the three of them in the warm dark listening to her socks go round, and it was, she thought, the most anybody in that room had said to each other in weeks."),
            { n: "When the buzzer went he stood up, and put his hand on the top of Haechan's head on his way to the door, once, heavily, like a man checking a post was still in the ground.", sfx: 'beep' },
            T('haechan', 'sad', "...Okay. Okay. That's.{|} I'm fine. Get your socks.")
          ]),
          O("Do you want us to go up?", 2, [
            N("Taejoon shook his head. He leaned his back against the warm wall and shut his eyes. *It's quiet in here,* he said, in Korean, to nobody, and that was all, and they let him have it."),
            T('haechan', 'neutral', "...He likes the dryer. I knew it. Everybody likes the dryer. It's the best room in the house.")
          ]))
      ]) ],

    // 3 · the odd sock
    [ { bg: 'iwatodaidorm-laundryroom-night' },
      { n: "For once there was actual laundry happening in the laundry room. Both of theirs, in one load, because he'd said it was more efficient and she'd said it was an excuse and he'd said *yes, and?*, and now the whole lot was out on the folding table in a warm heap that smelled of the cheap lavender detergent from the konbini, and he was folding her shirts into shapes no shirt had ever been folded into.", sfx: 'cloth' },
      T('haechan', 'neutral', "This is a technique. I learned it. From a video. Don't look at it like that, it has a name."),
      R([
        N("He was wearing her hoodie. The gray one. He'd been wearing it since about Tuesday, and every time she asked for it back he looked deeply confused, as if she'd asked for one of his lungs."), // Dec 13 2026 (Kat's answers) (American spelling)
        C(O("That's mine, you know.", 2, [
            T('haechan', 'smirk', "Is it? It smells like me. Possession is nine tenths. Come and get it, then."),
            N("She came and got it. It went about as well as he'd planned, which was to say she ended up sitting on the folding table with the warm laundry sliding off it onto the floor and her hands fisted in the front of her own hoodie and him standing between her knees, kissing her neck, slow, with no intention whatsoever of giving anything back."),
            { n: "The dryer buzzer went off behind him for the second load. Neither of them moved.", sfx: 'beep' },
            T('haechan', 'neutral', "...It'll keep. {.Everything in here keeps..}"),
            N("The light went off. The laundry stayed on the floor until morning, and in the morning it was folded, all of it, badly, in his technique, with the gray hoodie on the top of her pile, and a receipt tucked in the hood: *returned. temporarily.*") // Dec 13 2026 (Kat's answers) (American spelling)
          ]),
          O("(Steal it back while he's busy folding.)", 3, [
            N("She got her hands under the hem and he caught them, both, and held them flat against his stomach under the hoodie, warm skin and his heart going much faster than his face was letting on."),
            T('haechan', 'neutral', "...Oh, that's cheating. Okay. You win. You can have it. You have to take it off me, though. Those are the rules. I don't make them."),
            { n: "She did. It took a while. Somewhere in it he backed her into the dryer, still warm, still turning, and laughed into her mouth at the thump of it against her spine, and reached behind her without looking and switched it off.", sfx: 'thud' }
          ]))
      ], [
        N("At the end there was one sock left over. There was always one sock left over. It was black, and it wasn't hers, and he held it up and looked at it the way he'd look at a word in a language he'd half learned."),
        T('haechan', 'neutral', "Every time. Every single load since April. One. No partner. I've stopped looking for them. I think the dryer's keeping them. I think it's got a whole drawer somewhere."),
        C(O("Maybe it's from the other life.", 3, [
            T('haechan', 'serious', "...Yeah. Maybe.{|} One here, one there. That's very me, actually. That's a very me sock."),
            N("He didn't throw it out. He folded it, by itself, carefully, into a little square, and put it on top of his pile, and patted it, once, like you'd pat a dog that had waited a long time for somebody to come back.")
          ]),
          O("(Take it and put it in your pile.)", 2, [
            T('haechan', 'surprised', "That's mine. That's not yours. What are you going to do with one sock."),
            T('solar', 'happy', "Keep it till the other one turns up."),
            N("He looked at her a long moment, with an expression she'd only ever seen on him in two places in two lives, both of them at night, and then went back to folding, and didn't argue, and his ears were red the rest of the load.")
          ]))
      ]) ]
  ]);

  /* ── Akihiko · the pier, after school ── */
  add('akihiko', 'stretchHangouts', [
    // 1 · Jaesang's watch
    [ { bg: 'port-island-pier' },
      { n: "Her father was on the bench by the pier gate with his coat buttoned to the neck and his own father's old Seiko held up in front of his face, and Akihiko was a small gray shape at the far end of the pier turning at the rail, and the second hand went round, and her father's lips moved with it, counting under his breath, the way he must have counted things for her once, a long time ago, in Syracuse, before either of them knew what a year could cost.", sfx: 'tick' }, // Dec 13 2026 (Kat's answers) (American spelling)
      N("He'd done this every day since December. Nobody had asked him to. Nobody had needed to."),
      { ifBefore: '2/28', then: [N("On the bollard nearest the gate, the next-to-last one, something small and white sat on the flat iron top where nothing had been on Monday. She didn't look at it. She'd learned how not to, this winter. You looked at the runner instead.")] },
      T('akihiko', 'happy', "{^Time!^}"),
      N("Her father told him. Akihiko swore, happily, bent double with his hands on his knees, and her father looked at Solar over the top of the watch with an expression she couldn't read at all, and stood, and held the Seiko out to her."),
      R([
        N("*I'll be at the gate,* he said. *Facing the gate.* And he went, and stood at the gate, with his back to them, very upright, like a man waiting for a bus he knew wasn't coming."),
        T('akihiko', 'flustered', "...Did your father just. Is he. Is that permission or a warning."),
        C(O("(Pull him down onto the bench by his collar.)", 3, [
            N("He came down without any resistance at all. He was hot through his shirt from the run and the cold came off his coat in a cloud and his mouth was salt, and he kissed her the way he ran, all at once and then trying very hard to pace himself and failing, his hand coming up to the back of her neck and then stopping, and staying open there, deliberately, fingers spread, not holding, just there."),
            T('akihiko', 'serious', "...He's going to turn round."),
            T('solar', 'happy', "He's not. He said."),
            N("He laughed against her mouth. Up at the gate her father coughed, once, loudly, at the sea. Akihiko stood up so fast he nearly went over the bench."),
            N("He walked her home with her father three steps ahead the whole way, and held her hand behind his back where her father definitely couldn't see it, and her father definitely could.")
          ]),
          O("I think it's both.", 2, [
            T('akihiko', 'neutral', "Both. Right. Fair. That's fair. I'd do both."),
            N("He sat beside her and took the watch out of her hands and put it in her coat pocket, and put his hand in after it, and left it there, warm, around hers, while they watched her father not watch them.")
          ]))
      ], [
        N("*Two more,* her father said. *I'm cold. She's got young eyes.* And he went and stood at the gate and blew on his hands and pretended to be very interested in the monorail."),
        T('akihiko', 'competitive', "Two more. Right. Watch the second hand, not me. Everyone watches me. That's how you lose a tenth."),
        C(O("(Time him honestly, to the tenth.)", 3, [
            N("She timed him honestly. He was two tenths slower than her father had said, and she told him, and he stared at her, and then at the gate, where her father had very suddenly become fascinated by the monorail again."),
            T('akihiko', 'surprised', "...He's been rounding me down. Since December. He's been giving me tenths."),
            T('akihiko', 'earnest', "That's. I don't know what to do with that. Don't tell him I know. I'm going to earn them back. Every one.")
          ]),
          O("(Round him down a tenth.)", 2, [
            N("She rounded him down a tenth, and said the number out loud, and he punched the air, and up at the gate her father turned round, and looked at her, and at the watch, and at her, and nodded, very slightly, like a man welcoming someone into a conspiracy."),
            T('akihiko', 'happy', "{^Personal best!^} Write it down! Somebody write it down!")
          ]))
      ]) ],

    // 2 · the green umbrella
    [ { bg: 'port-island-pier' },
      { n: "The sleet came in sideways off the bay at about half past four, needles of it, and the pier went from gray to darker gray and the gulls gave up and left, and Akihiko, who had been halfway through a length, came back at a dead sprint and ducked under the fishermen's old green umbrella, the one they'd lashed to the end bollard in the autumn and never come back for, and wrenched it open, and pulled her in under it by the sleeve.", sfx: 'cloth' }, // Dec 13 2026 (Kat's answers) (American spelling)
      T('akihiko', 'happy', "Ha! It works. I've been wanting to do that since October. It's been sitting there furled up like it was waiting for something."),
      AFTER_ROPE([{ ifFlag: 'dead.junpei', then: [
        N("He held the pole in the crook of his elbow, not his hand. He did most things that way now, since the rope. His hands stayed open at his sides, palms a little forward, as if he were always about to be handed something, and he never once, all afternoon, made a fist."),
      ] }]),
      R([
        N("It was a small umbrella. It had been built for one old man and a folding stool. He was very large and very wet and the sleet was coming in under the edge on her side, and he noticed, and moved, and then there was no room under the umbrella that wasn't him."),
        C(O("(Stay exactly where you are.)", 3, [
            N("She stayed. He looked down at her, very close, with sleet melting in his eyelashes and his breath going up between them, and she watched him decide, the way she'd watched him decide at a hundred starting lines, the weight shift before the go."),
            T('akihiko', 'serious', "...I'm not good at being still. You know that. But this.{|} I could stand here."),
            N("He kissed her under the green umbrella with the sleet roaring on the canvas over their heads like applause, and the pole knocked against her shoulder and neither of them cared, and when he stopped he didn't step back. He put his forehead down on hers."),
            T('akihiko', 'flustered', "My room has a radiator. And towels. I mean that. That's what I mean. ...Mostly that's what I mean."),
            { place: 'Iwatodai Dorm · Akihiko’s Room', time: 'Evening', bg: 'akihiko-bedroom', music: 'tender', soft: true },
            { n: "The towels were real. He was very sincere about the towels for about four minutes. Then the radiator ticked, and the window steamed, and the towel he'd put round her shoulders ended up on the floor with his shirt, and the strip of white tape he'd pulled off his knuckles on the way up the stairs lay on the desk by the stopwatch, and the stopwatch, for once, wasn't running.", sfx: 'tick' }
          ]),
          O("You're dripping on me.", 2, [
            T('akihiko', 'happy', "I'm sheltering you. It's a very generous act. Some dripping is involved."),
            N("He shook his head like a dog, deliberately, all over her, and she shrieked, and he caught her round the waist before she could get out from under it and held her there, laughing, both of them soaked, the umbrella tipping over their heads like it had seen this before.")
          ]))
      ], [
        N("They stood under it shoulder to shoulder and watched the sleet come down on the water, and he kept bouncing on his toes, very slightly, the way a horse shifts in a stall."),
        T('akihiko', 'competitive', "...Is it training if it's sleet? I think it's more training. I think it's double."),
        C(O("It's not training. It's pneumonia.", 2, [
            T('akihiko', 'neutral', "Mitsuru says that. You sound like Mitsuru. That's a compliment and a warning."),
            N("He stayed under the umbrella. It cost him visibly. He stood there with his hands in his armpits and his jaw set, enduring safety, for twenty whole minutes, and when the sleet thinned he looked at her as though he'd just run a marathon for her personally.")
          ]),
          O("(Hand him the umbrella and run out into it yourself.)", 3, [
            { n: "She ran. The sleet hit her face like a slap and she screamed, and kept running, and behind her she heard him laugh, the big surprised one, and then his feet on the boards, gaining, and then he was beside her with the green umbrella held over her head at a full sprint, useless, ridiculous, keeping exactly none of the sleet off either of them.", sfx: 'run-wood' },
            T('akihiko', 'happy', "{^You're insane!^} That's my thing! You can't just take my thing!"),
            N("They ran the whole pier like that, under the umbrella, and back, and he called the time from memory, which was a lie, and they both knew it, and it was the best one he'd ever run.")
          ]))
      ]) ],

    // 3 · twenty questions, one per sit-up
    [ { bg: 'port-island-pier' },
      N("He was flat on his back on the boards at the end of the pier with his knees up and his hands behind his head, and he looked at her upside down when she came along, and said *feet*, and she knelt on his feet, because that was apparently the arrangement now."),
      T('akihiko', 'neutral', "Fifty. One question every sit-up. You ask, I answer on the way up. It keeps my mind off it. Junpei invented it. It's the only good idea he's ever had. Don't tell him I said that."),
      AFTER_ROPE([{ ifFlag: 'dead.junpei', then: [
        N("He heard himself say it. He stopped, halfway up, and stayed there, his stomach shaking with the hold, and looked at the sea a long time. Then he lay back down."),
        T('akihiko', 'sad', "{....Ask me anyway..} He'd want somebody to use it.")
      ] }]),
      R([
        N("The questions started stupid. Favorite food (beef bowl, extra), worst subject (any of them, before her), whether he'd ever lost an arm wrestle (twice, both Mitsuru, neither of which he'd discuss). Then somewhere around thirty they stopped being stupid. He came up every time a little closer to her face, which was not how sit-ups worked, and stayed up a little longer."), // Dec 13 2026 (Kat's answers) (American spelling)
        C(O("What are you thinking about right now?", 3, [
            T('akihiko', 'flustered', "...You. Kneeling on me. It's very distracting. That's my answer. Next."),
            N("On the next one he didn't go back down. He stayed up, his face an inch from hers, breathing hard from thirty-six of them, and asked his own question, which was against the rules, and which was *can I*, and she said *that's not how this works*, and he said *thirty-seven*, and kissed her, and fell back on the boards, and pulled her down after him by the front of her coat."),
            N("They didn't finish the fifty. The fishermen's gulls stood on the bollards in a row and watched them, and the light went, and somebody down at the gate (her brother; it was always her brother, this winter, or her father) whistled twice through his fingers to say it was getting dark and walking home was a group activity now, and Akihiko lay on his back on the cold pier and laughed at the sky.")
          ]),
          O("When did you know?", 2, [
            T('akihiko', 'serious', "Know what. ...Oh. That."),
            N("He came up. He stayed up. He held it, shaking, a long time, longer than any of the others."),
            T('akihiko', 'serious', "The shuttle run. Last year. You were on the line beside me and you didn't look at me once, you were looking at the wall. I thought, she's going to win. Nobody's ever looked at the wall like that but me."),
            N("He went back down. He did the last fourteen without a single question, very fast, red to the ears, and she let him.")
          ]))
      ], [
        N("The questions started stupid and stayed mostly stupid, which was the point. Favorite food (beef bowl, extra), worst subject (all of them), fastest he'd ever run (from Mitsuru, once, in the snow, a story he refused to finish). Around forty he slowed down. Around forty-five he stopped."), // Dec 13 2026 (Kat's answers) (American spelling)
        T('akihiko', 'serious', "...Ask me what I'm scared of. Go on. I'm at the top. I have to answer."),
        C(O("What are you scared of?", 3, [
            T('akihiko', 'serious', "March. Not the fight. I've had fights. After it. When nobody needs a time. When I just.{|} Run. And there's nobody at the gate with a watch."),
            { n: "He lay back down. He looked at the sky. She didn't say anything for a while, and then she reached over and took the stopwatch off his wrist, and held it up where he could see it, and clicked it once, and it started.", sfx: 'click' },
            T('solar', 'serious', "I'll need a time. Somebody'll always need a time."),
            T('akihiko', 'neutral', "...Yeah. Okay. Okay. Feet. Five more.")
          ]),
          O("You don't have to tell me.", 2, [
            T('akihiko', 'neutral', "I know. That's why I asked you to ask. I'll tell you on the fiftieth. Count me in."),
            N("On the fiftieth he came up and said *being the one who's left at the gate*, very fast, and went back down, and lay there breathing, and she lay down on the boards beside him, head to head, and neither of them said anything else until the cold drove them home.")
          ]))
      ]) ]
  ]);

  /* ── Shinjiro · the dorm kitchen, evenings (only reachable on eqx-shinji-lived) ── */
  add('shinjiro', 'stretchHangouts', [
    // 1 · onigiri
    [ { bg: 'iwatodaidorm-kitchen-night' },
      N("There was a bowl of salted water on the counter and a mountain of rice steaming in the big wooden tub and a plate already half full of rice balls, perfect, triangular, identical, like something off a conveyor, and a second plate with three on it that looked like they'd been through a war, and Shinjiro was standing between the two plates with his arms folded, looking at the second one."),
      T('shinjiro', 'neutral', "Ken's. He's got small hands. He's got opinions. Don't say anything to him about them, he'll cry and then he'll deny it."),
      T('shinjiro', 'neutral', "Wash your hands. Wet 'em in that. Salt. Not too much. Your hands are gonna be too warm, everybody's are, first time. Rice doesn't like warm hands. It likes cold ones. Mine."),
      AFTER_ROPE([N("When he lifted his own right hand out of the salt water she saw the burn across the palm, from the rope, healing pink and shiny in a stripe from the heel to the base of the fingers. He saw her see it. *Salt's good for it,* he lied, and went on.")]),
      R([
        N("Her first one fell apart. Her second one fell apart more. On the third he came round behind her, close, and put his hands over hers in the rice, cold and wet and very sure, and pressed, three times, turning, the way you'd shape something that mattered, and she stopped being able to tell whose hands were doing it."),
        C(O("(Lean back against him.)", 3, [
            N("She leaned. He didn't move. The rice ball sat finished in their four hands and neither of them put it down, and his breath was on her neck, and then his mouth was, just below her ear, once, as if he were checking the seasoning."),
            T('shinjiro', 'neutral', "{....Too much salt. Told you..}"),
            { n: "She turned round in his arms with rice on her hands and he let her, and backed her into the counter, and kissed her slow, the way he did everything that he cared about, like he had all the time in the world and wasn't going to waste any of it hurrying. Somewhere behind them the rice cooker clicked over to warm.", sfx: 'click' },
            N("He reached past her without looking and turned off the ring under the kettle. That was all the kitchen got. The rice balls went under a cloth for the morning, and the light went off, and on the plate in the fridge the next day there was one more, lopsided, with a strip of tape on the wrap that said, in his heavy capitals, *HERS. DON'T.*")
          ]),
          O("You're doing it all, not me.", 2, [
            T('shinjiro', 'neutral', "Yeah. That's how you learn. Somebody does it with you till your hands know. Then they let go."),
            N("He didn't let go, though. Not on that one, or the next, or the one after, and she didn't say anything about it, and the plate filled up, one perfect triangle at a time, between their four hands.")
          ]))
      ], [
        N("Her first one fell apart. Her second one fell apart more. Her third one held, sort of, in the shape of a small country nobody had heard of, and he took it off her and looked at it from three sides, and put it on the second plate beside Ken's."),
        T('shinjiro', 'neutral', "There. Now he's not the worst one. He'll be happy. That's your job tonight. Making Ken not the worst one."),
        C(O("(Make a whole plate of terrible ones.)", 3, [
            N("She made eleven. Each one worse. By the end the second plate was a monument and Ken came down for water and stood in the doorway in his pajamas looking at it, and at his own three, now in the middle of it, the best of the bunch, and his whole face did something it was too old to let it do."),
            { n: "Shinjiro wrapped every one in film and wrote a name on each in marker. Hers. Ken's. Koromaru's, which was a plain one with no salt. One for each of the house, on the right plate, in his heavy hand.", sfx: 'scratch' },
            AFTER_ROPE([{ ifFlag: 'dead.junpei', then: [
              N("He wrote one more, at the end, and stood with the marker over it a long time, and then didn't write the name, and put it in the fridge anyway, at the back, where nobody would have to look at it.")
            ] }]),
            T('shinjiro', 'neutral', "...Good. Lunch is handled. Go to bed.")
          ]),
          O("Teach me properly.", 2, [
            T('shinjiro', 'neutral', "That's what I'm doing. You're just bad at it. That's step one. Everybody does step one."),
            N("He showed her again. Three presses. Turn. Three presses. His hands, the right one slow and careful, the left one steadying, and her hands copying, and on the ninth try it held, and he didn't say anything, which meant everything, and put it on the good plate.")
          ]))
      ]) ],

    // 2 · waiting up with the seedlings
    [ { bg: 'iwatodaidorm-kitchen-night' },
      N("It was getting on for midnight and the kitchen light was off and Shinjiro was sitting on the floor with his back against the cupboard under the window, in his coat, with the egg carton of seedlings on the tiles beside him and a folded tea towel in his lap, ready, waiting."),
      N("Every night they leaned. They leaned toward the hall door, toward the crack at the bottom of it where the red came under at twelve, a little further every night, the way a plant goes toward a window. He'd turned the carton round a dozen times. They found it anyway."),
      T('shinjiro', 'neutral', "Sit if you're sitting. I cover 'em at a minute to. Not before. They need the dark first or they sulk."),
      R([
        C(O("(Sit between his knees with your back to his chest.)", 3, [
            N("She sat. He opened his coat and put it round both of them without a word and the wool was warm from him and smelled of the stove and the cold outside, and his chin came down on top of her head, heavy, and his arms went round her, both of them, easily, the right as easily as the left, which it couldn't have done in April."),
            { n: "At a minute to twelve he reached past her and laid the towel over the carton, gently, like tucking in a kid. Then the clock in the lounge stopped. {!The red came!} under the door in a long thin line across the tiles, and the hum of the fridge cut out, and the kitchen went the color of the inside of a closed eye.", sfx: 'glitch' }, // Dec 13 2026 (Kat's answers) (American spelling)
            N("He didn't look at the door. He turned her face up with two fingers under her chin and kissed her in the red, slow, unhurried, as if the hour belonged to them and not to anything else in the house, and when she pulled him down onto the cold floor by his collar he went, and his coat went over both of them, and the seedlings slept under their towel two feet away, not leaning at all."),
            { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Late Night', bg: 'eqx-shinjiro-room', music: 'tender', soft: true },
            N("At one the fridge came back on, a floor down, and neither of them heard it.") // Dec 13 2026 (Kat's answers) (his room is on the second floor, over the kitchen)
          ]),
          O("Why do you sit up for them?", 2, [
            T('shinjiro', 'neutral', "Because I slept through last winter. Whole of it. Somebody sat up for me, I'm told. Figure I owe it to something."),
            N("She leaned her head on his shoulder. He let it stay there. At a minute to he covered the carton, and in the red that came under the door his hand found hers on the tiles and held on, the whole hour, hard, and didn't let go until the fridge came back.")
          ]))
      ], [
        C(O("(Sit beside him and keep watch.)", 3, [
            { n: "She sat. They didn't talk. At a minute to twelve he laid the towel over the carton and folded the corners under, very precisely, and then the red came under the door, and the kitchen went still and dark and crimson, and something out in the hall {%breathed against the other side of the wood%}, once, a long slow breath like a dog settling, and didn't do anything else.", sfx: 'glitch' },
            N("Shinjiro didn't look at the door. He looked at the towel. She looked at him looking at it, and found she was holding his sleeve, and didn't let go."),
            T('shinjiro', 'neutral', "...They'll be fine. {.Things that get covered up get through..} Learned that the hard way."),
            N("At one the fridge hummed back on. He lifted a corner of the towel and checked, and the seedlings were upright, every one, green and stubborn and leaning nowhere, and he let out a breath she hadn't known he'd been holding.")
          ]),
          O("I'll do it some nights. So you can sleep.", 2, [
            T('shinjiro', 'neutral', "...Ken already asked. Now you. This house." ),
            N("He handed her the tea towel. He watched her fold it, and corrected the corners, and then nodded, like a man passing a job down. *Thursdays,* he said. *Ken gets Mondays. I get the rest.* And at a minute to, she covered them, and he sat beside her in the red and didn't check her work once.")
          ]))
      ]) ],

    // 3 · the pink ball
    [ { bg: 'iwatodaidorm-kitchen-night' },
      N("The pink rubber ball from the therapist was on the counter by the kettle where it always was, a little grayer than in September, a little chewed on one side where Koromaru had been allowed exactly once, and Shinjiro saw her look at it and picked it up and tossed it from his left hand to his right and back, idly, without looking."), // Dec 13 2026 (Kat's answers) (American spelling)
      T('shinjiro', 'neutral', "Ten in a row, she said. Right hand. Before winter. Well. Winter's nearly done. Throw."),
      AFTER_ROPE([N("He held the hand up, open, the rope burn across it pink and shiny under the strip light. He didn't hide it. He'd stopped hiding the hand some time in the last year, without anyone noticing when.")]),
      { n: "She threw. He caught. One. Two. On four it slapped his palm and he winced and didn't drop it. Five, six, seven, eight, nine, and he was grinning by then, not with his mouth, with everything else.", sfx: 'soft' },
      R([
        C(O("(Throw the tenth. Then don't let go of his wrist.)", 3, [
            { n: "Ten. He caught it, and she was already across the kitchen, and her hand closed on his wrist above the ball, and he looked down at it, and up at her, and dropped the ball, which bounced twice across the tiles and away under the table where Koromaru found it and took it into the lounge with enormous satisfaction.", sfx: 'thud' },
            T('shinjiro', 'neutral', "...That's eleven. You caught that one. Doesn't count for me."),
            N("He turned his hand in hers so his fingers closed round her wrist instead, the right hand, strong now, careful, and pulled, and she came, and he kissed her against the fridge with the magnets digging into her back and the shopping list sliding off its clip onto the floor, and she didn't care what was on it, and neither did he."),
            { place: 'Iwatodai Dorm · Shinjiro’s Room', time: 'Night', bg: 'eqx-shinjiro-room', music: 'tender', soft: true },
            N("Later, in the dark, he held up the hand above them both and opened and closed it, slowly, all five fingers, against the faint light from the window. *Ten,* he said, to the ceiling, like he still didn't quite believe it, and she took the hand and pulled it back down where it belonged.")
          ]),
          O("Ten. You did it.", 2, [
            T('shinjiro', 'neutral', "...Yeah. Huh.{|} Don't make a thing of it."),
            N("She made a thing of it. She put her arms round his neck and he made a show of putting up with it, and his right hand came up to the back of her head and held it there, against his shoulder, firmly, for longer than a man putting up with something does.")
          ]))
      ], [
        C(O("(Throw the tenth one high. Make him work for it.)", 3, [
            N("She threw it high. It nearly hit the light. He took one step back and put his right hand up without looking at it at all and the ball came down into it like it had been aimed there by somebody else, and stuck."),
            { n: "Ten. He stood looking at his own hand a long moment with the ball in it. Then he lobbed it gently out into the hall, and Koromaru went after it with his claws skating on the floorboards and came trotting back with it, delighted, and dropped it at Shinjiro's feet, wet.", sfx: 'run-wood' },
            T('shinjiro', 'neutral', "...Okay. Tell her. The therapist. When you see her. Tell her I did it in February. Tell her I was late. She'll like that, she thinks I'm always late.")
          ]),
          O("Do you want me to tell anyone?", 2, [
            T('shinjiro', 'neutral', "No. ...Aki. Tell Aki. Tell him I did it first try, and when he asks you, lie."),
            N("He put the ball back by the kettle. He didn't put it in a drawer. He left it out, where he'd see it, and went back to the stove, and she caught him, twice that night, looking at it, the way you'd look at a photo of somewhere you used to live.")
          ]))
      ]) ]
  ]);

  /* ── Jungwon · the student council room, weekdays after school ── */
  add('jungwon', 'stretchHangouts', [
    // 1 · Mrs. Kim's crossword
    [ { bg: 'gekkoukan-student-council' },
      N("The newspaper on the long table was folded to the puzzle page, and the puzzle was in two hands: the clear upright capitals that were Mrs. Kim's, and in a few squares, very small, very straight, Jungwon's, and there were four clues left, and he was sitting in front of it with the pen capped, not filling them in."),
      T('jungwon', 'neutral', "She left it on the dorm table this morning. With the pen on it. She never leaves them unfinished. I think it's a test. I think I fail if I finish it and I fail if I don't."),
      R([
        N("He read her the clues. She knew two. He knew the third and pretended not to, which she could tell, because his ears went red. The fourth was seven letters and he went quiet over it and wrote it in very fast and put his hand flat over the squares."),
        C(O("(Lift his hand off it.)", 3, [
            { n: "She lifted it. He let her, finger by finger, without looking at her, and under it in his small straight hand were seven letters that weren't the answer to anything on the page, and she read them, and he took the paper and folded it in half and put it in his blazer pocket, inside, over his heart, as if she couldn't see where he'd put it.", sfx: 'page' },
            T('jungwon', 'flustered', "{....That one's not for the paper..} That one's not for her. Don't."),
            N("She didn't. She took his tie instead, by the knot, and he came, across the corner of the long table, half standing, and kissed her with his eyes shut and the pen still in his other hand, and then the pen was on the floor and his hand was in her hair."),
            { n: "At some point he got up and locked the council room door, which he had never once done in all the months she'd known him in either life, and wrote on the sign-out sheet hanging on it, in his small exact hand, *Closed. Council business.* And then nothing in the room was on the record for some time.", sfx: 'latch' }
          ]),
          O("What's the answer?", 2, [
            T('jungwon', 'serious', "...It's not the answer. It's the thing I wrote. It doesn't fit the clue. It fits something else."),
            { n: "He showed her, after a while. Seven letters. He didn't say them out loud, and she didn't either, and he folded the newspaper so the squares were inside, and laced his fingers through hers under the table, and kept them there until the radiator clanked.", sfx: 'clang' }
          ]))
      ], [
        N("He read her the clues. She knew two. He knew the other two and wrote one in. He left the last one blank, all six squares of it, and capped the pen, and put it back on the paper exactly as he'd found it, at exactly the same angle."),
        C(O("Why leave one?", 3, [
            T('jungwon', 'neutral', "Because she likes being the one who finishes. She pretends she doesn't. She always does the last one standing up, in her coat, with the pen in her teeth, like she's late for something."),
            T('jungwon', 'neutral', "...{.Somebody used to do that. In the other house..} I didn't know I remembered until I saw her do it."),
            N("He didn't say which other house, and Solar didn't ask. She sat with him while the light went and the radiator ticked, and when they walked back to the dorm with the guesthouse boys a block ahead in a loud knot he carried the newspaper inside his coat like something that might get rained on.")
          ]),
          O("(Fill in the last one when he isn't looking.)", 2, [
            N("She did it when he went to the window. He came back and saw it and stared at it, and at her, with a look of profound betrayal."),
            T('jungwon', 'surprised', "...You've ruined it. She's going to know it wasn't me. She's going to know it was you. She's going to be delighted. I'm never going to hear the end of this."),
            N("He wrote, very small, under the puzzle, *(not me)*, and then, after a moment, *(sorry)*, and then, after another, crossed out *sorry*.")
          ]))
      ]) ],

    // 2 · folding the programmes
    [ { bg: 'gekkoukan-student-council' },
      N("There were three hundred and forty graduation programs in four towers on the long table, printed and unfolded, and the council was supposed to be folding them, and the council was Jungwon, because everyone else had gone home at four with a cheerful wave and the confidence of people who knew he'd stay."), // Dec 13 2026 (Kat's answers) (American spelling)
      T('jungwon', 'neutral', "Acting president. Acting. I keep saying that word and nobody hears it. Fold them in thirds. Crease with your nail. Not the ruler, the ruler leaves a shine."),
      R([
        N("She folded. He folded faster. On the sixtieth she got a paper cut, right on the pad of her finger, the stupid deep kind, and he had her hand in his before she'd finished swearing, pressing his thumb on it, frowning at it as if it had insulted the council personally."),
        C(O("(Sit on the table, in the middle of the programs.)", 3, [ // Dec 13 2026 (Kat's answers) (American spelling)
            { n: "She hitched herself up onto the long table and two towers went over, and he made a small sound of pain on their behalf and then didn't care, because she'd pulled him in by her hand, the cut one, still in his, and he was standing between her knees with the programs sliding off the table around them like a slow white avalanche.", sfx: 'page' }, // Dec 13 2026 (Kat's answers) (American spelling)
            T('jungwon', 'flustered', "...Nobody comes in here after five.{|} I've checked. For. For council reasons."),
            N("He kissed her the way he wrote, carefully at first, very exact, and then less exact, and then not careful at all, his hands flat on the table either side of her and then not flat, and the last tower went over, and three hundred and forty programs lay on the council room floor in the February dusk, unfolded, and stayed there a long while."), // Dec 13 2026 (Kat's answers) (American spelling)
            N("He folded every one of them himself the next morning before class, and wouldn't let anyone help.")
          ]),
          O("It's fine. It's a paper cut.", 2, [
            T('jungwon', 'neutral', "It's bleeding on the program. On the order of service. Right on the school song."), // Dec 13 2026 (Kat's answers) (American spelling)
            N("He didn't let go of her hand. He kept folding with his other one, slow and clumsy and one-handed, and wouldn't explain why, and at the door when they left he kissed the cut, quickly, the way you'd seal an envelope, and looked very hard at the light switch.")
          ]))
      ], [
        { n: "They folded in silence for a while, and then he slid one across to her, open, and tapped the inside page, the list of the graduating class in two columns, and said *read it to me*. She looked at him. *Out loud. All of them. I want to hear if it's right.*", sfx: 'tap' },
        C(O("(Read him every name.)", 3, [
            N("She read every name. It took a long time. Somewhere in the second column her own name went past, and Yukari's, and Fuuka's, and he didn't stop her, and near the end she reached a gap, a place in the alphabet where she'd have expected someone and there wasn't anyone, just the next name, and her voice caught on it and went on."),
            T('jungwon', 'sad', "...Yes. I know. I checked it with the office. It's right. {_It's just right in a way I don't like._}"),
            { n: "He took the program back. He folded it in thirds, creased it with his nail, and put it on the top of his own pile, not the box. *I'll keep that one,* he said, which was what he said, she'd noticed, about every list in this town that had gaps in it.", sfx: 'page' } // Dec 13 2026 (Kat's answers) (American spelling)
          ]),
          O("Do you want me to check it instead?", 2, [
            T('jungwon', 'neutral', "No. I've checked it six times. I wanted somebody else's voice on it. Mine's started to sound like it's reading minutes."),
            N("So she read the first column, and he read the second, and they met in the middle, and he said *that's everyone*, and for a second it sounded true.")
          ]))
      ]) ],

    // 3 · the button
    [ { bg: 'gekkoukan-student-council' },
      { n: "Her blazer button came off in her hand at the council room door, the middle one, the thread just giving up the way thread did in February when it had been wound round itself all winter, and before she could put it in her pocket and forget it forever Jungwon had held out his palm, and she'd put it in, and he'd taken a tin out of the desk drawer. A sewing kit. Of course there was a sewing kit.", sfx: 'rattle' },
      T('jungwon', 'neutral', "Don't take it off. It's quicker if you're in it. Stand there. Hold still. I won't stab you. I've done this a hundred times. For other people."),
      R([
        N("He threaded the needle on the first try, which was obscene, and stepped in close, very close, the top of his head under her chin, and started. She could feel every pass of the needle through the cloth over her stomach, and his knuckles brushing the shirt under it, and his breath, very even, and then, about the fourth pass, very much less even."),
        C(O("(Stay perfectly still. Make him finish.)", 3, [
            N("She stayed still. He finished. It took him a lot longer than a hundred other people, and his ears were scarlet, and at the end he bent his head and bit the thread off right at the button, his mouth an inch from her, and didn't straighten up."),
            T('jungwon', 'neutral', "{....There. Done..} Good as new."),
            N("He undid the button he'd just sewn on. Slowly. Looking up at her through his hair as he did it, as if asking a question he already knew the answer to, and she put her hand on the back of his neck and that was the answer."),
            { place: 'Kirijo Guesthouse · Room 4', time: 'Night', bg: 'eqx-guesthouse-room-winter', music: 'tender', soft: true },
            { n: "They missed the last train back to the dorm side on purpose. Room 4's heater rattled. Her blazer ended up over the back of his desk chair with every button done up, all three, very neatly, because he'd got up in the middle of the night specially to do it.", sfx: 'rattle' }
          ]),
          O("You're shaking.", 2, [
            T('jungwon', 'flustered', "I'm not. It's cold. It's February. Everyone's shaking."),
            N("He tied it off, and bit the thread, and stood up, and didn't step back. He fixed the button through its hole, and then held on to the front of her blazer by it, lightly, the way you'd hold someone's sleeve in a crowd, and kissed her, once, very properly, like signing something.")
          ]))
      ], [
        N("He sewed it on in about forty seconds, quick and neat, with his head bent, and while he did it he talked, because she'd learned that Jungwon only ever talked about real things when his hands were busy."),
        T('jungwon', 'neutral', "Hanlim's council room had a sewing kit too. Same tin. In Incheon there wasn't a council room. There wasn't a tin. You didn't fix anything there, you just. Kept going."),
        C(O("Which one do you like best?", 3, [
            T('jungwon', 'neutral', "This one. ...This one's the only room I've ever been in where I wasn't waiting for something to go wrong. It still might. Everything here still might. {_But I'm not waiting for it in here._}"),
            N("He bit the thread off. He did up the button. He patted it, once, flat, like you'd tap a stamp onto a letter to make sure it'd stuck."),
            T('jungwon', 'happy', "Good as new. Better. I double-knotted it. You'll have to cut it off you.")
          ]),
          O("You keep fixing everyone's things.", 2, [
            T('jungwon', 'neutral', "It's easier than fixing anything else. Buttons stay where you put them."),
            N("He put the tin back in the drawer and kept his hand on it a moment. Then he took one of the spare buttons out, a plain black one, and put it in her blazer pocket. *In case,* he said. *I won't always be in the room.* And then, because he heard it, *That's not. I just mean. Keep a spare.*")
          ]))
      ]) ]
  ]);

  /* ── Jihoon · Game Panic, after school ── */
  add('jihoon', 'stretchHangouts', [
    // 1 · the dance machine
    [ { bg: 'gamepanic-inside' },
      { n: "The dance machine at the back of Game Panic was flashing its attract screen at nobody, a pink and yellow strobe and a song so fast it sounded like it was falling downstairs, and Jihoon was standing in front of it with his blazer off and his sleeves pushed up and a hundred-yen coin balanced on his thumb, waiting for her like a duellist at dawn.", sfx: 'coins' },
      T('jihoon', 'serious', "Best of three. Loser buys the drinks. Winner gets to choose the photo pose. That's the stakes. I've been practicing. I've been practicing since Tuesday. I'm a different man."), // Dec 13 2026 (Kat's answers) (American spelling)
      { ifFlag: 'eqx-kept-jihoon', then: [N("He was a little careful on the arrows still. Since the ward, his feet came down flat and a fraction late, like a man testing ice, and the faint pink lines the roots had left at his ankles showed above his socks when he jumped. He saw her see them and jumped higher, on purpose, showing off.")] },
      R([
        N("He lost the first one, badly. He lost the second one worse. She was fairly sure, by the end of the second song, watching him miss an arrow he'd hit three times running a minute before, that he was doing it on purpose."),
        C(O("You're losing on purpose.", 2, [
            T('jihoon', 'happy', "Accusations. Wild accusations. I'm just bad. I'm bad and I'm beautiful. Go and choose a pose."),
            { n: "She chose. The photo booth stood in the crane's old spot, its curtain half drawn, and he followed her in and pulled the curtain shut behind them, all the way, with his fist, and the machine said *FACE OK!* in its little cartoon voice, and then she forgot what pose she'd chosen, because he hadn't waited for the countdown.", sfx: 'cloth' },
            N("The booth flashed four times. When the strip came out of the slot, none of the four frames had a single face in it; only the back of his head, her hand in his hair, the curtain, his shoulder. He held it up to the light and grinned like he'd won something."),
            T('jihoon', 'happy', "Perfect. Unusable. That one's for the inside of my wallet. I'm not taping that up anywhere.")
          ]),
          O("(Beat him properly on the third song so he can't pretend.)", 3, [
            N("She beat him properly. He stood on the pad panting with his hands on his hips and looked at the score, and at her, and his whole face went soft in a way he'd have denied at gunpoint."),
            T('jihoon', 'neutral', "...Okay. Yeah. You win. You always win. Since we were four. I've got a drink to buy you, and then I'm walking you out, and then I'm going to kiss you at the escalator where everyone can see, and that's not a pose, that's just a fact."),
            N("He did. At the top of the escalator, in front of a group of middle schoolers and an old man with a bag of oranges, with the drink still cold in her hand, slow and deliberate and absolutely unbothered, until one of the middle schoolers whistled and he bowed to her without letting go.")
          ]))
      ], [
        { n: "He was genuinely good. That was the outrage. He'd been practicing since Tuesday, and it showed, and he won the first one and lost the second one and the third one came down to the last arrow, and he hit it, and fell off the pad backwards onto his back on the arcade carpet with his arms spread like a man who'd been shot in a film.", sfx: 'fall' }, // Dec 13 2026 (Kat's answers) (American spelling)
        T('jihoon', 'happy', "{^I'm the champion.^} I'm the champion of Paulownia Mall. Write it on my stone. No. Don't. Don't write anything on any stone. Buy me a drink."),
        C(O("(Buy him the drink. And one for the attendant.)", 3, [
            { n: "She bought three. The attendant at the counter, who'd been watching all three songs with his chin on his fist, took his can with a nod and said, in careful English, *you are very bad at losing*, and Jihoon said *I know, I've had years of practice*, and they toasted with cans across the counter like old men in a bar.", sfx: 'can' },
            T('jihoon', 'neutral', "...He lets me close up on Fridays. Did I tell you? He gives me the tokens to count. I like counting them. I like knowing exactly how many of something there are.")
          ]),
          O("You were always better at this one.", 2, [
            T('jihoon', 'neutral', "I know. It's the only one. Let me have it. You've got all the others."),
            N("He lay on the carpet a while longer looking at the ceiling lights, and then held his hand up without looking, and she took it and hauled him to his feet, and he didn't let go for a second longer than he needed, and then he did, and went to buy his own drink, and bought her one anyway.")
          ]))
      ]) ],

    // 2 · ten o'clock
    [ { bg: 'gamepanic-inside' },
      N("He checked his phone eleven times in twenty minutes. She counted. He wasn't hiding it; he'd glance at the screen between plays on the shooting game with the plastic gun still up at his shoulder, and put it away, and check it again, the way people checked a pot."),
      T('jihoon', 'neutral', "It's not a curfew. She says it's not a curfew. She says it's goodnight at ten, and if I'm not there for goodnight then she'll say goodnight to the door, and I'll know. It's worse than a curfew. A curfew you can break."),
      N("He showed her the thread. Mrs. Kim's last message was from half past four. *Where are you.* Under it, his: *game panic. with solar. ate.* Under that, hers: *What did you eat.*"),
      R([
        T('jihoon', 'flustered', "I haven't actually eaten. I lied to your mother. In writing. She's going to know. She knows everything. She's going to look at me at ten and know I had a fizzy drink and you for dinner."),
        C(O("(Take his phone and type: also kissed your daughter.)", 3, [
            T('jihoon', 'surprised', "Don't. {^DON'T.^} Give it, give it, what did you, did you send it?"),
            { n: "She had. They stood in the middle of Game Panic staring at the screen with the shooting game going {^*RELOAD! RELOAD!*^} beside them, and the dots came up, and went away, and came up again, and then Mrs. Kim's reply arrived, one word, and Jihoon made a sound like he'd been stepped on.", sfx: 'beep' },
            N("*Ten.*"),
            T('jihoon', 'neutral', "...That's. Is that a yes? Is that a threat? That's both. That's so both."),
            { n: "He put the phone face down on the top of the machine and kissed her against the side of it, hard and laughing, with the plastic gun still in one hand, until the machine timed out and played its little losing song over them. At five to ten he walked her to the dorm gate at a near run and they made it with ninety seconds to spare, and Mrs. Kim was at the kitchen window, and looked at the two of them, and at the clock, and drew the curtain, which was the most approval Solar had ever seen her give anything.", sfx: 'set-down' }
          ]),
          O("Let's go and actually eat.", 2, [
            T('jihoon', 'neutral', "Real food. You keep saying that. Fine. Food appointment. Then home. Then goodnight. Then I'm going to stand at the end of your hall like a creep for five minutes, just so you know."),
            N("They ate. Hagakure, two bowls, with half the guesthouse at the next table. At ten to ten he walked her back with his hand in hers in his coat pocket, and at the gate Mrs. Kim looked at the clock, and at him, and held the door, and he went so red Solar could see it in the dark.")
          ]))
      ], [
        T('jihoon', 'neutral', "I don't mind. That's the stupid thing. I thought I'd mind. I keep checking because I like it. Somebody's asking. Somebody's going to be at a window at ten."),
        C(O("(Walk him home so he's early.)", 3, [
            N("They left at quarter to nine, absurdly early, with half the guesthouse boys a block ahead in a loud knot and the two of them behind, because nobody went anywhere in less than six these days, and he talked the whole way about the shooting game's rigged sights, and at the dorm gate he stopped, and looked up at the kitchen window, and the light was on."),
            T('jihoon', 'serious', "{....She's there already..} It's ten to nine. She's just. There."),
            { n: "He went in. Solar heard it through the door: *You're early.* And his voice, small, *I know*, and a chair being pulled out for him, and the kettle.", sfx: 'creak' }
          ]),
          O("Text her back something real.", 2, [
            T('jihoon', 'neutral', "Like what. *I had a sandwich. I miss my mom. I'm on my way.*"),
            N("He typed it. All three. He looked at it a long time with his thumb over the button, and deleted the middle one, and sent it. Then he typed it again, by itself, and sent that too, and put the phone away very fast, and asked her if she wanted to lose at air hockey, and she said yes.")
          ]))
      ]) ],

    // 3 · one token a day
    [ { bg: 'gamepanic-inside' },
      N("He had a jam jar. An actual jam jar, the label soaked off, with a lid, and it was nearly full of Game Panic tokens, the brass ones with the little rocket on, and he was sitting on the step of the photo booth with it in his lap writing on the newest one with a fine marker, a number, very small, round the rim."),
      T('jihoon', 'neutral', "One a day. Since April. I wrote the day on every one. Three hundred and something. Don't count them, I've counted them, it's right."),
      T('jihoon', 'neutral', "When I'm home I'm going to tip them out on a table. All of them. So I can prove it happened. So I can hold it."),
      { ifFlag: 'eqx-kept-jihoon', then: [N("His fingers were slow with the marker. The nails had grown out pink at the beds since January, where the roots had gone in, and he couldn't quite pinch the smallest tokens any more, and he didn't try. He tipped them into his palm instead and picked them out flat.")] },
      R([
        { n: "The attendant came by jangling his keys and said *closing* and Jihoon said *I've got it*, and the attendant looked at Solar, and at Jihoon, and sighed, and handed him the keys on his way out, and pulled the shutter three quarters down behind him.", sfx: 'rattle' },
        { place: 'Paulownia Mall · Game Panic', time: 'Night', bg: 'eqx-arcade-closed', music: 'tender', soft: true },
        { n: "The big lights went off on their timer. The machines stayed on, all of them, their attract screens running in the dark, every color at once, and the music from twenty different games running together into one long humming chord, and the arcade turned into somewhere else.", sfx: 'switch' }, // Dec 13 2026 (Kat's answers) (American spelling)
        C(O("(Pull him up off the step.)", 3, [
            N("She pulled him up and he came, with the jar under one arm, and put it down on top of the air hockey table without looking, and somewhere the dance machine started its demo song, a slow one, the only slow one it had, and he took her by the waist like a boy at a middle school dance, stiff and correct, and then not stiff at all."),
            { n: "They didn't really dance. They turned, slowly, in the colored dark, and he kissed her, and kept kissing her, and backed her into the photo booth's curtain, and it gave, and they went in, and the booth said *FACE OK!* to nobody, and the curtain fell shut.", sfx: 'cloth' }, // Dec 13 2026 (Kat's answers) (American spelling)
            N("Later, at the gate, at two minutes to ten, he pressed a token into her hand. *Today's,* he said. *Don't spend it. That's the day I'm keeping for you.* The number round the rim was the right one.")
          ]),
          O("Which one's the day I picked?", 2, [
            T('jihoon', 'happy', "{....You don't get to ask that..} Everyone gets to ask that but you."),
            { n: "He tipped the jar, slowly, and fished, and found it without looking at the numbers at all, by feel, the way you'd find a key in a coat. He held it up in the machines' light. Then he put it in his breast pocket, not the jar, and kissed her in the dark arcade like the machines were the only witnesses he'd ever wanted.", sfx: 'coins' }
          ]))
      ], [
        C(O("(Help him finish today's.)", 3, [
            { n: "He let her hold the marker steady while he wrote. When it was done he dropped it in the jar with the others, *clink*, and screwed the lid on, and held the jar up to the arcade lights, and every token inside it caught at once, like a jar of little suns.", sfx: 'clink' },
            T('jihoon', 'neutral', "{~...I'm scared~} I'll get home and they won't be there. That I'll open my bag and it'll be a jar of nothing. That's how it works, isn't it. You bring things back and they don't come."),
            T('solar', 'serious', "Then I'll tell you how many there were."),
            T('jihoon', 'sad', "...Yeah. You'd know. You'd remember. Okay. Okay. That's my backup. You're my backup jar.")
          ]),
          O("Give me one.", 2, [
            T('jihoon', 'surprised', "What? No. They're mine. They're my days. ...Which one."),
            N("She picked one out without looking. He took it off her and read the rim and laughed, short and startled. *June,* he said. *That's a cough-drop day. You've got terrible taste.* He gave it back to her anyway, and closed her hand on it with both of his, and kept them there.")
          ]))
      ]) ]
  ]);

  /* ── Minji · Seaside Park, after school ── */
  add('minji', 'stretchHangouts', [
    // 1 · one frame today
    [ { bg: 'port-island-seaside-park' },
      N("Minji was walking the sea wall slowly, the heavy black film camera held against her chest in both hands like something that might wake up, and she'd been walking it, by the look of her cold red nose, for an hour, and she hadn't taken a single picture."),
      T('minji', 'neutral', "One today. I'm allowed one. I've done the math, it's one a day and a bit, and the bit's for emergencies. So I've got to find it. It's here somewhere. It's always somewhere."), // Dec 13 2026 (Kat's answers) (American spelling)
      N("Down on the path Jaehyun was sitting on a bench with his hands in his coat, pretending to read his phone, close enough to see them and far enough not to hear, which was apparently the arrangement for walking anywhere this winter."),
      { ifFlag: 'eqx-kept-minji', then: [N("Her thumb kept going to the wind-on lever and stopping, the way it did since the ward; the knuckles of that hand were still a little straight, a little pink under the fingerless gloves, and she wound everything slowly now, which she said was the point anyway.")] },
      R([
        C(O("(Stand in front of her lens on purpose.)", 3, [
            N("She stepped into it. Minji lowered the camera an inch and looked at her over the top with the sea behind her, gray and silver, and for a long moment she had it up, her eye to the little window, Solar in it, the frame, the one for today, and Solar could see her finger on the button, and see her decide."),
            N("She didn't press it. She let the camera hang on its strap and stepped in and kissed her instead, cold-nosed, on the sea wall, with the wind coming off the water and her hands coming up inside Solar's open coat because they were freezing and Solar's sides weren't."),
            T('minji', 'neutral', "{....That's today's..} That one. I'm not wasting film on it. Film would ruin it."),
            N("Down on the bench Jaehyun very loudly put his phone away and stood up and said it was getting dark, and Minji called him a coward, and they walked back to the guesthouse with him a polite half block ahead and her hand in Solar's pocket."),
            { place: 'Kirijo Guesthouse · Minji’s Room', time: 'Evening', bg: 'eqx-guesthouse-minji-room', music: 'tender', soft: true },
            { n: "In her room she put the film camera on the windowsill, facing the wall. *It doesn't get to see this either,* she said, and pulled Solar down onto the bed by both hands, and turned the lamp off.", sfx: 'switch' }
          ]),
          O("Take it. Take me. It's fine.", 2, [
            T('minji', 'serious', "...No. Not today. You're not an emergency. You're the opposite of an emergency."),
            { n: "She kissed Solar's cold cheek instead, quickly, then her mouth, slower, and then put the camera back up and turned on the spot and took a picture of a gull standing on one leg on a bollard, because it was there, and laughed, and said *there, that's February, a gull and you just out of frame*.", sfx: 'click' }
          ]))
      ], [
        N("At the end of the wall an old man was feeding the gulls from a paper bag, one crust at a time, very fairly, making them take turns, and Minji stopped dead and put the camera up."),
        T('minji', 'serious', "That's it. That's today. Solar. Look at him. Look at him while I take it. Don't look at me, look at him. Really look."),
        C(O("(Look at the old man, properly, the whole time.)", 3, [
            { n: "She looked. She looked at the old man's hands and the crust and the gull's yellow eye and the way he said something to the gulls under his breath, and kept looking, and heard the shutter go behind her, once, a heavy mechanical *clunk*, and the lever being wound.", sfx: 'click' },
            T('minji', 'neutral', "...Okay. Good. He'll come out. You looked at him, so he'll come out. People come out faint if nobody's looking at them. I found that out. It's in the prints."),
            T('minji', 'sad', "I don't want anybody coming out faint. Not even people I don't know. {_Not this year._}"),
            N("The old man waved at them as they passed, with the empty bag, and they both waved back, and Solar kept looking at him till the path turned, just in case.")
          ]),
          O("Why do I have to look?", 2, [
            T('minji', 'neutral', "Because I'm looking through a hole. That doesn't count, it turns out. Somebody has to be looking with their whole face."),
            N("Solar looked. The shutter went. Minji lowered the camera and smiled, the real one, the April one, and said *thanks, partner*, and they walked the rest of the wall with her arm through Solar's and the camera on its strap, done for the day, light.")
          ]))
      ]) ],

    // 2 · the silver camera, turned round
    [ { bg: 'port-island-seaside-park' },
      N("She'd brought the old silver video camera, the one from the whole of last year, the one that had seen everything, and she held it out to Solar strap first on the bench by the fountain with an expression of somebody handing over a kidney."),
      T('minji', 'neutral', "You film me. Today. I've been behind it since I was twelve and I don't know what I look like from the front. I think I look like a person holding a camera. Find out for me."),
      R([
        N("So Solar filmed her. Minji on the bench, Minji on the wall with the sea behind her, Minji trying very hard to be normal and failing, laughing at herself, putting her hands over her face. And then, at some point, she stopped laughing and looked straight into the lens, and kept looking."),
        T('minji', 'serious', "...I can say things to this I can't say to you. That's the trick. That's always been the trick. {.Are you recording?.}"),
        C(O("(Keep it rolling.)", 3, [
            { n: "Solar kept it rolling. Minji said them. Quietly, straight down the lens, in that flat careful voice she used for things that mattered, one after another, and none of it was anything Solar was ever going to repeat, and by the end Solar's hands weren't steady and the picture was shaking and Minji reached out and pressed stop herself.", sfx: 'click' },
            T('minji', 'neutral', "There. Now it's on there. {_Now it happened._} Now you've got it in writing. Sort of."),
            { n: "She took the camera, and put it in her bag, and zipped the bag, and then took Solar's face in both cold hands and kissed her like it was the end of a scene she'd written a long time ago and only just had the nerve to shoot.", sfx: 'bag' },
            { place: 'Kirijo Guesthouse · Minji’s Room', time: 'Evening', bg: 'eqx-guesthouse-minji-room', music: 'tender', soft: true },
            N("The bag stayed zipped on the chair all night. Twice she got up in the dark, and stood by it, and didn't open it, and came back to bed colder each time, and Solar warmed her up again each time, and the second time neither of them went back to sleep for a long while.")
          ]),
          O("(Turn it off. Make her say it to you.)", 2, [
            { n: "Solar pressed stop and put the camera down on the bench between them, screen down. Minji looked at it, and at her, a long time, with her mouth open on the next word.", sfx: 'set-down' },
            T('minji', 'flustered', "...That's so unfair. That's so. Okay. Okay. One. I'll say one. To your face. With no camera. And then you have to kiss me so I don't have to see what my face is doing."),
            N("She said one. Solar kissed her. It was, Minji said afterwards, red to the ears, the best unfilmed take of her career.")
          ]))
      ], [
        N("Solar filmed her. Badly, Minji said, at length, with notes: the horizon was crooked, the zoom was a war crime, nobody holds a shot on a seagull for forty seconds. Then she took over directing from in front of the lens, which nobody had ever done before, walking backwards along the path doing a nature documentary voice about the Port Island pigeon, and Solar laughed so hard the picture went sideways."),
        C(O("(Play it back to her on the little screen.)", 3, [
            N("They watched it on the bench, heads together over the screen the size of a playing card. Minji watched herself with her hand over her mouth. She watched the whole six minutes and at the end she rewound to a frame of herself laughing, caught by surprise, mid-word, nothing performed in it at all."),
            T('minji', 'surprised', "...Huh. That's what I look like. I look like Jaehyun when he thinks nobody's looking. Don't tell him."),
            N("She checked, before she gave the camera back, that her shadow on the path in every frame was the right length and pointed the right way. Every frame. She did it fast, like you'd check your pockets for your keys, and didn't say what she was checking for, and it was, every time, fine.")
          ]),
          O("You look like you.", 2, [
            T('minji', 'neutral', "...That's the worst review I've ever got. It's also the best one. Give me that back before I cry on the lens."),
            N("She took the camera back and immediately turned it on Solar, out of habit, and then stopped, and lowered it, and just looked at her instead, for a full minute, with her whole face, like she was practicing.") // Dec 13 2026 (Kat's answers) (American spelling)
          ]))
      ]) ],

    // 3 · loading blind
    [ { bg: 'port-island-seaside-park' },
      N("She had an empty roll in her pocket, a dead one, its film long since shot and developed and gone, just the little cartridge and the paper tongue of the leader, and she put it in Solar's hand on the sea wall and then took the film camera off her neck and put that in her hands too."),
      T('minji', 'neutral', "Practice roll. Load it. Eyes shut. Real film, you'd do it in the dark, so you learn it in the dark. I did it in a linen cupboard for a week. You get the sea."),
      R([
        C(O("(Shut your eyes and let her guide your hands.)", 3, [
            { n: "Solar shut her eyes. Minji's hands came over hers, cold, sure, and moved them: the back opening with a click, the cartridge into its little chamber, the tongue of the leader drawn across, the sprockets catching, her fingertips over Solar's fingertips the whole way, and her breath right by Solar's ear saying *there, and there, and feel that, that's it catching*.", sfx: 'click' },
            T('minji', 'neutral', "{....Keep them shut..} You're not done. Keep them shut."),
            N("She wasn't done. Minji closed the back of the camera with Solar's hands under hers, very gently, and then took the camera away, and Solar's hands were empty and her eyes were shut and Minji kissed her, slow, on the sea wall, in the dark behind her own eyelids, where nothing could be seen or kept or played back, and it was the most private either of them had been all year."),
            T('minji', 'neutral', "Okay. You can look now. Or don't. I'd understand."),
            N("Solar didn't, for a while. Down the path somebody's dog barked, and Jaehyun, on his bench, coughed, pointedly, and Minji laughed against her mouth and said *we're a terrible influence on him*.")
          ]),
          O("I'll mess it up.", 2, [
            T('minji', 'happy', "It's dead. You can't kill it more. Go on. I'm right here."),
            N("She messed it up three times. On the fourth Minji gave up on teaching entirely and just stood behind her with her arms round her and her chin on her shoulder and did it with Solar's hands, like a pianist teaching a child by holding their fingers on the keys, and didn't let go when it was loaded.")
          ]))
      ], [
        C(O("(Shut your eyes and do it yourself.)", 3, [
            N("She shut her eyes. The camera was cold and heavy and full of little edges, and she found the catch, and opened the back, and got the cartridge in upside down, and then the right way up, and fed the leader across by feel, and missed the sprocket, and missed it again, and the sea went on and on in front of her, the gulls, the wind, the brittle February sun on her eyelids, and Minji said nothing at all, which was its own kind of help."),
            { n: "On the fifth try it caught. She felt it catch. She opened her eyes and Minji was looking at her with an expression she'd only ever pointed at things through a viewfinder.", sfx: 'click' },
            T('minji', 'happy', "...Yeah. You've got it. That's in your hands now. That doesn't go anywhere. Even if the camera does."),
            T('minji', 'sad', "If I don't.{|} If I'm not around to load it. Somebody has to know how."),
            N("She didn't finish the sentence. She put the strap back round her own neck, and took Solar's arm, and they walked along the wall toward the bench where Jaehyun sat waiting with his collar up, and neither of them said what the somebody was for.")
          ]),
          O("Why do you want me to learn?", 2, [
            T('minji', 'neutral', "Because there's always one roll left over. At the end. Of anything. And somebody's got to load it."),
            N("She showed Solar once, eyes open, slowly. Then made her do it again, eyes shut. Then again. Until Solar could do it without thinking, which, Minji said, was the only way anything survived a dark room.")
          ]))
      ]) ]
  ]);
  /* ── Nov 28 2026 (sweep 2): a third `hangouts` scene for the four romances who have only living.js's two (Akihiko, Jungwon,
     Jihoon, Minji) and for Mitsuru and Hanni, the year-long links a player sees most between ranks. Same rules as living.js's:
     any date the link can be met (nothing seasonal), nobody who can die named, Haechan named freely, a small ifRoute romance
     line (cut away), every choice in Kat's format. [INVENTED — confirm]: the pad work on the pier; the lost-property box and
     the single navy glove; the kid at the fighting cabinet; Minji's no-lens minute; Mitsuru's first new order in three years;
     Hanni's quiz of Solar's likes. ── */
  add('akihiko', 'hangouts', [
    [ N("He had pads. Two of them, old red focus mitts gone soft and dark at the palms, on his hands already when she came down the pier, and he held them up at her like a man holding up two plates he wanted her to break."),
      T('akihiko', 'happy', "Good. You're here. Hit these. Not hard. Properly. There's a difference and you're going to learn it before the light goes."),
      N("He set her feet with the side of his shoe, one and then the other, and squared her shoulders with two fingers, and told her where to put her thumb, twice, because she put it wrong the first time, and then stood back and lifted the left pad to the height of her chin and waited, the way he waited for everything, with his whole body."),
      C(O("(Hit it. Properly.)", 3, [
          { n: "She hit it. It made a flat, dead sound that wasn't the sound he made when he did it, and he said *again*, and she did it again, and on the eleventh one, without thinking, she turned her hip into it and the pad cracked like a door slamming and his hand went back an inch.", sfx: 'punch' },
          T('akihiko', 'surprised', "...There.{|} That. Did you feel where that came from? It's not your arm. It's never your arm."),
          R([ N("He came round behind her to show her again, his hands over her wrists, his chest against her back, turning her hip with his, slowly, and the lesson went on for some time after it had obviously stopped being one, and neither of them mentioned it, and the gulls on the rail watched the whole thing and said nothing either.") ],
            [ T('akihiko', 'happy', "Again tomorrow. Same time. Bring water. I'll bring the pads.") ])
        ]),
        O("What if I just hit you instead?", 2, [
          T('akihiko', 'neutral', "You'd miss. And then I'd have to tell Mitsuru you broke your hand on the pier, and she'd put it on a form."),
          N("She threw one at his shoulder anyway, half speed, and he caught it in the pad without looking, and laughed, and held the pad up again where it belonged.")
        ])) ]
  ]);

  add('jungwon', 'hangouts', [
    [ N("The lost-property box was on the long table with its lid off, and Jungwon was taking things out of it one at a time and writing each of them down in a ledger before he set it on the table in a row: a recorder, a single indoor shoe, a pencil case shaped like a fish, three umbrellas, a library book eleven months overdue."),
      T('jungwon', 'neutral', "It's the council's job. Nobody's done it since September. Last September. There's a pear in the bottom. I'm not writing the pear down. The pear's beyond the council's jurisdiction."),
      N("He held up the next thing. A glove. Navy wool, a girl's, the left one, darned at the thumb in thread that didn't quite match, and he looked at the glove and then at her and then back at the glove, and his face did nothing at all."),
      T('jungwon', 'neutral', "{_I've seen this before._} I don't know where. That's not a sentence I'm used to saying."),
      C(O("(Help him finish the list. Every item.)", 3, [
          N("They did the whole box. She read out each thing and he wrote it, in the small upright hand, item and date and condition, and when they got to the bottom he wrote *one pear (disposed of)* after all, because it turned out he couldn't leave it off, and she laughed at him until he put the pen down and laughed too, quietly, into his sleeve."),
          R([ N("At the end he put the glove on the table between them and didn't write it down. He just left it there, by her hand, and when she picked it up he watched her do it the way you'd watch someone open a letter you'd written, and said, very evenly, that if it was nobody's, it could be hers.") ],
            [ T('jungwon', 'neutral', "Thank you. It goes faster with a second reader. That's in the procedure. I've just added it.") ])
        ]),
        O("Maybe it's mine. From some other winter.", 2, [
          T('jungwon', 'neutral', "...Maybe."),
          N("He didn't laugh. He put the glove to one side, by itself, not in the row with the others, and wrote nothing next to it in the ledger, and went on to the next thing.")
        ])) ]
  ]);

  add('jihoon', 'hangouts', [
    [ N("There was a kid on the fighting cabinet. Ten, maybe, in a school cap turned backward, standing on the footrest to reach the stick, and Jihoon was behind him with his hands in his hoodie pocket, not helping, very loudly not helping, and talking him through every move like a coach on the side of a pitch."),
      T('jihoon', 'neutral', "Down, down-forward, forward, punch. No. Punch. The *punch*. That's a kick. That's a kick, Daichi, I can see your hand, I'm not blind."),
      T('jihoon', 'happy', "Oh, hey. This is Daichi. Daichi's going to beat the guy who's been on this machine since four. I'm not involved. I'm just standing here."),
      C(O("(Stand on the kid's other side. Coach too.)", 3, [
          { n: "She took the other side. She knew nothing about fighting games and said so, and coached anyway, mostly by shouting *now* at random, and on the third round Daichi did the thing, the actual thing, the move Jihoon had been shouting about for ten minutes, and the guy on the other side swore and stood up, and Daichi turned round on the footrest with his whole face open, and Jihoon high-fived him so hard the cap came off.", sfx: 'hit' },
          T('jihoon', 'happy', "{^That's MY guy.^} Did you see that? I'm a genius. I'm a born teacher. I was wasted on the arcade."),
          R([ N("After Daichi had gone home he stayed close to her at the cabinet, closer than the machine needed, his arm along the back of it behind her, and told her she was the worst coach he'd ever seen in a voice that didn't mean it, and kept saying it until she shut him up.") ],
            [ N("He bought Daichi a can from the machine on the way out, and one for her, and none for himself, and only noticed at the door.") ])
        ]),
        O("You're good with kids. Admit it.", 2, [
          T('jihoon', 'flustered', "I'm good with *Daichi*. Daichi's an exception. Daichi has talent."),
          N("Daichi, on the footrest, without turning round, said that Jihoon came every day at four to see if he was there. Jihoon said that was a lie. It was not a lie.")
        ])) ]
  ]);

  add('minji', 'hangouts', [
    [ N("She had the lens cap on. Solar saw it from the path and slowed down, because she'd never once seen Minji at Seaside Park with the cap on, and Minji was sitting on the sea wall with the silver camera in her lap and both hands over it, looking at the water with nothing between her and it."),
      T('minji', 'neutral', "One minute a day. With my eyes. No lens. Hyein says I've filmed this sea a hundred times and I've never once seen it. She's wrong. She's a bit right."),
      T('minji', 'neutral', "Sit. You have to do it too. You're not allowed to look at me. You have to look at it."),
      C(O("(Sit. Look at the sea. Only the sea.)", 3, [
          N("She looked at the sea. It was harder than it should have been. It moved, and the light moved on it, and a gull came down and went up again, and her eyes kept wanting to go somewhere smaller, a boat, a buoy, Minji's hands, and she kept bringing them back, and the minute was very long and then it was over."),
          T('minji', 'happy', "...Okay. That was a good one. I'm not going to remember it exactly. That's the bit I'm practicing."), // Dec 13 2026 (Kat's answers) (American spelling)
          R([ N("Then she took the cap off the lens, and turned the camera round, and didn't point it at the sea at all, and Solar said she wasn't allowed, that was the rule, and Minji said rules were for the sea, and kept filming, and leaned in over the camera until it was the only thing between them and then wasn't.") ],
            [ N("Then she took the cap off and filmed the same sea for one second, exactly one, and put the cap back on, and said that was so she'd know which day it was.") ])
        ]),
        O("(Look at her instead.)", 2, [
          T('minji', 'flustered', "That's cheating. I said. Look at it, not me."),
          N("She didn't take the cap off. But she didn't look away from the water either, and the corner of her mouth stayed where it had gone for the rest of the minute.")
        ])) ]
  ]);

  add('mitsuru', 'hangouts', [
    [ N("The waiter on the café terrace had brought Mitsuru's usual before she'd sat down, the way he had every evening for three years, and she was looking at it as if it had said something rude."),
      T('mitsuru', 'neutral', "I have ordered the same thing at this table since I was sixteen. I realized it today in a meeting. I'd like to order something else, and I find I don't know how."), // Dec 13 2026 (Kat's answers) (American spelling)
      T('mitsuru', 'neutral', "You're going to tell me what to have. Don't make it a joke. I'll know."),
      C(O("(Read her the whole menu. Let her choose.)", 3, [
          N("She read it all, top to bottom, the drinks and the cakes and the one sandwich nobody ordered, and Mitsuru listened with her chin on her hand as if it were a briefing, and stopped her twice to ask what things were, and in the end chose a hot chocolate with cream, which she said was a child's drink, and which she ordered anyway, from the waiter, out loud, with her face perfectly composed."),
          { n: "When it came she drank it slowly with both hands round the cup, and there was a small line of cream on her lip she didn't know about, and Solar didn't tell her for a full minute, which was the best minute of the week.", sfx: 'clink' },
          T('mitsuru', 'happy', "...This is excellent. This is unacceptable. I'm going to have to have it again.")
        ]),
        O("Have mine. I'll have yours.", 2, [
          N("They swapped. Solar's was too sweet for Mitsuru and Mitsuru's was too bitter for Solar, and they both drank them anyway, to the bottom, out of principle, and Mitsuru said it was the worst decision she'd made all year, and then, after a moment, that it hadn't been a very good year for decisions, and that this was one of the better ones.")
        ])) ]
  ]);

  add('hanni', 'hangouts', [
    [ N("Hanni had the planner open to a fresh page and the pink pen uncapped, and at the top of the page she'd written *SOL* and underlined it twice, and under it there was nothing yet."),
      T('hanni', 'neutral', "Quiz. I know everybody's order. I know everybody's shoe size, don't ask why. I realized on the stairs this morning I don't know your favorite anything. Not *here*. I knew it there. I want to know it here."), // Dec 13 2026 (Kat's answers) (American spelling)
      T('hanni', 'happy', "Favorite food. Go. Don't think. If you think I'll know."), // Dec 13 2026 (Kat's answers) (American spelling)
      C(O("(Answer every question. Honestly. Fast.)", 3, [
          N("She answered. Favorite food, color, time of day, the song she'd never admit to, the smell she liked best, which was rain on hot pavement, which made Hanni stop writing and look up. Hanni wrote it all in a fast round hand, and at the bottom, without asking, she wrote *Haechan* next to *favorite person to annoy*, and Solar didn't correct her, and Hanni drew a little star next to it and didn't say anything, which was worse."), // Dec 13 2026 (Kat's answers) (American spelling)
          T('hanni', 'happy', "Okay. You're on file. Now you have to do me. Fair's fair. I'll make it easy, the answer to everything's *cheesecake*.")
        ]),
        O("Do you even have a page for yourself in there?", 2, [
          T('hanni', 'surprised', "...What?{|} No. Why would I. I know me."),
          { n: "She looked at the planner. She flipped through it, all of it, page after page of other people's orders and other people's nights, and Solar watched her get to the end and not find herself anywhere in it, and close it, and sit there with her hand flat on the cover.", sfx: 'page' },
          T('hanni', 'neutral', "Okay. Point taken. Rude. Thank you. I'll start one tomorrow. Remind me. You'll be on the first line, though. I'm not changing that.")
        ])) ]
  ]);
})();
