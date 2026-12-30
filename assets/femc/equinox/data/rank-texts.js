/* Persona 3: Equinox · texts in the middle ranks (Nov 27 2026 sweep). Data only, through window.FEMC_GAME_LINK_EXTRAS
   (core.js indexLinks merges `afterRank` key by key into the link it names; living.js's last block holds the rank-1 texts,
   this file adds ranks 3, 5, 7 and 9 and never touches rank 1). Format: core.js "Links" header `afterRank: { n: { delay,
   slot, msgs, reply } }`, sent `delay` days (default 1) after rank n's scene, within four days, gated like any text
   (flag / noFlag / rank / events). Ids come out as ar-<link>-<n>. Load after links/*.js (and after living.js; order against
   living.js doesn't matter, both spread into afterRank).
   Who: every Equinox link with a phone except Haechan (haechan-presence.js has him). No texts for Elizabeth or the Tower
   ('unknown'): no phone (invite: null).
     akihiko, shinjiro, mitsuru, yukari, aigis, junpei, ken-koromaru, fuuka-chenle        3 / 5 / 7 / 9
     minji, hanni, hyein, jaehyun, mark, danielle, jaemin-sunoo, parents-runners ('lees')  3 / 5 / 7 / 9
     yunjin, jungwon, trio, parents-strangers ('leehouse'), jihoon, cherry, hateclub,
       parents-hoax ('kims')                                                              3 / 5 / 7 / 9
     chaewon, sakura, kazuha, eunchae, mrsoka, rio-saori                                  3 / 5 / 7 / 9
   Each text reacts to beats every branch of its rank scene shares (one text per rank); the two replies carry the feelings.
   Gates: noFlag dead.<id> on everyone who can die wherever the text day could fall after that night (aigis, junpei, the
   1/20 six on all four; shinjiro rank 9), and on texts that speak of them (dead.aigis on hyein 3 / 7, dead.kazuha on
   chaewon 3 / 7, dead.cherry on hateclub 5); noFlag eqx-kept-done (set at the end of the 1/20 night) on texts that only
   hold before it (jungwon 9, yunjin 9, cherry 9); noFlag eqx-fathers-moved (and dead.mark) on mark 3. Mothers don't write while they're
   gone (9/23 → 11/23): the parents' ranks 3 and 5 are fathers and sons only. Mitsuru 9 has delay 2 (her Thursday).
   Group and duo links write in their own link thread, as living.js does; the parents in their family threads.
   [INVENTED — confirm]: the texts' contents (small facts named in the lead's report). No new flags.
   Sent photos (Dec 1 2026, EQUINOX-ART-TODO 66P): a message's img: 'tp-equinox-<name>' (textphotos.js; art/texts/equinox/)
   makes it a photo bubble, the text its caption. Here: akihiko 3 (stopwatch), shinjiro 5 (tomatoes), yunjin 3 (gulls);
   Dec 13 2026 (wiring): parents-strangers 3 (baduk), kazuha 3 (cat). */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const ar = (id, n, t) => { const x = (X[id] ||= {}); x.afterRank = { ...(x.afterRank || {}), [n]: t }; };
  const M = (from, t) => ({ from, t });
  const R = (link, t, notes, then) => ({ t, link, notes, then });

  /* ── Fork A: the dorm (Akihiko, Shinjiro, Mitsuru, Yukari, Aigis, Junpei, Ken & Koromaru, Fuuka & Chenle) ── */

  // akihiko 3: the pier in the rain; his hand closed on her wrist; "I'm informing you of the existence of Friday"
  ar('akihiko', 3, { slot: 'evening', msgs: [{ ...M('akihiko', 'Ran it again this morning. Still raining. 67:40.'), img: 'tp-equinox-stopwatch' }, M('akihiko', "My hand's been fine all day. I keep checking. Friday still exists, for the record.")],
    reply: [R('akihiko', "i'll bring the towel. you bring the hand", 3, [M('akihiko', 'Deal. Both of them, technically.')]),
      R('akihiko', 'stop checking your hand, aki', 2, [M('akihiko', "Can't. It's a habit now. Like the stopwatch.")])] });
  // akihiko 5: the summer storm, the saucer on the bollard, Haechan with towels, the strips on his wall
  ar('akihiko', 5, { slot: 'evening', msgs: [M('akihiko', 'The storm took two strips off my wall last night. I put them back up. In order.'), M('akihiko', 'Haechan left the towels outside my door this morning. Folded. I did not know he folded things.')],
    reply: [R('akihiko', 'he folds when he’s worried', 3, [M('akihiko', "Then I'll fold them back. So he knows."), M('akihiko', "That's how it works, right.")]),
      R('akihiko', 'was the saucer still there', 2, [M('akihiko', 'Yes.'), M('akihiko', "I didn't move it. I turned at the same bollard. I'm telling you because you'd ask.")])] });
  // akihiko 7: Kanda-san's gym under the monorail, the punch lesson, two knocks on the back door at 7:45
  ar('akihiko', 7, { slot: 'evening', msgs: [M('akihiko', "Kanda-san asked who the girl with the left hook was. I said you'd be back."), M('akihiko', 'I looked at the back step this morning. Nothing on it. Nobody came round that side.')],
    reply: [R('akihiko', "i'll be back. tell him to save the pads", 3, [M('akihiko', 'He already hung them up by the ring. Your height.')]),
      R('akihiko', "don't open that door at 7:45", 3, [M('akihiko', "I won't. I'll open it at 7:46 if somebody's still knocking. That's a joke."), M('akihiko', "It's mostly a joke.")])] });
  // akihiko 9: Kanda-san waiting at the dark Oka gate at six; walking him home; the hand that wouldn't let go of his coat
  ar('akihiko', 9, { slot: 'evening', msgs: [M('akihiko', 'He was at the gate again at six. Same coat. Same smile. Nobody lit the lamp.'), M('akihiko', "I walked him home again. I'm going to do it every night until he stops going.")],
    reply: [R('akihiko', "i'll come with you tomorrow", 3, [M('akihiko', 'Six. Bring gloves. He likes to talk on the way.')]),
      R('akihiko', 'did your hand let go this time', 2, [M('akihiko', 'At his door. Took a minute. He waited.'), M('akihiko', 'He thinks I have a cramp. I let him think that.')])] });

  // shinjiro 3: the beans counted at the kitchen table, his ask about the sheet, the chair by the door left empty
  ar('shinjiro', 3, { slot: 'evening', msgs: [M('shinjiro', 'bought more beans'), M('shinjiro', "you count. i cook. thursday")],
    reply: [R('shinjiro', 'deal. i count, you cook', 3, [M('shinjiro', 'and you eat. that part’s not optional')]),
      R('shinjiro', 'can junpei count', 2, [M('shinjiro', 'junpei counts to eleven and starts betting on it. no')])] });
  // shinjiro 5: the roof garden; tomatoes he planted the week he got out; the lent hand in the red
  ar('shinjiro', 5, { slot: 'early', msgs: [{ ...M('shinjiro', 'watered the tomatoes. left hand. took twice as long'), img: 'tp-equinox-tomatoes' }, M('shinjiro', "first one's going red. don't tell junpei")],
    reply: [R('shinjiro', 'save it for me', 3, [M('shinjiro', "that's the plan. be around"), M('shinjiro', "...when it's ripe. for the tomato")]), // Dec 13 2026 (Kat's answers) (no August pin: rank 5 can play late)
      R('shinjiro', 'use the left hand. keep the other one yours', 3, [M('shinjiro', "yeah. i got it. don't make it a thing")])] });
  // shinjiro 7: the pink therapy ball, one catch in thirty, the seed glass on the sill
  ar('shinjiro', 7, { slot: 'evening', msgs: [M('shinjiro', 'two in thirty today'), M('shinjiro', "dog's sick of me. he brought it back anyway")],
    reply: [R('shinjiro', "that's double", 3, [M('shinjiro', "it's two. don't make it a thing"), M('shinjiro', 'it’s double')]),
      R('shinjiro', 'tell koromaru i owe him jerky', 2, [M('shinjiro', 'he heard you. he looked at the door')])] });
  // shinjiro 9: the first snow at ten to five; "there it is"; the hung persimmons, ready (lived path only)
  ar('shinjiro', 9, { slot: 'early', noFlag: 'dead.shinjiro', msgs: [M('shinjiro', 'snow stayed'), M('shinjiro', 'checked at six. still on the railings. went out and touched it')],
    reply: [R('shinjiro', 'you woke up for it twice', 3, [M('shinjiro', 'three times. once just to look'), M('shinjiro', "don't tell anybody")]),
      R('shinjiro', 'save me a persimmon', 2, [M('shinjiro', "already did. it's on the sill. it's got your name on it. literally. ken wrote it")])] });

  // mitsuru 3: the eight rooms on her plan, Cups (16) and Rooms (8) on the whiteboard, her renewal form
  ar('mitsuru', 3, { slot: 'evening', msgs: [M('mitsuru', 'I have bought two more cups. There are eighteen in the cupboard now.'), M('mitsuru', 'Nobody is to read anything into it.')],
    reply: [R('mitsuru', 'reading into it', 3, [M('mitsuru', "...I expected that. They're white. They match. That's all I'll say.")]),
      R('mitsuru', 'change the whiteboard then', 2, [M('mitsuru', 'I already have. In pencil. It wipes off with a thumb, if anyone asks.')])] });
  // mitsuru 5: Mr. Ishida on the terrace, the konpeito bag, who taught her to ride
  ar('mitsuru', 5, { slot: 'evening', msgs: [M('mitsuru', 'Ishida asked after you this morning.'), M('mitsuru', 'He has never asked after anyone in eleven years. I told him you were well. I hope that was accurate.')],
    reply: [R('mitsuru', 'it was. tell him thank you', 3, [M('mitsuru', 'I will. He will pretend not to hear it. He heard it.')]),
      R('mitsuru', 'are YOU well', 2, [M('mitsuru', 'I am accounted for.'), M('mitsuru', "That isn't the same thing. I know. Goodnight, Solar.")])] });
  // mitsuru 7: the noodle stall under the monorail, page two, the drawer key (taken or left)
  ar('mitsuru', 7, { slot: 'early', msgs: [M('mitsuru', 'The drawer was not opened last night.'), M('mitsuru', 'I am reporting it because you were awake to hear whether it would be.')],
    reply: [R('mitsuru', 'i heard. thank you for telling me', 3, [M('mitsuru', 'I will tell you tonight as well. And tomorrow. Until it stops being news.')]),
      R('mitsuru', 'did you sleep', 2, [M('mitsuru', 'Some.'), M('mitsuru', 'More than some. I am trying to be precise with you.')])] });
  // mitsuru 9: the eleven-page plan burned in the oil drum; "I'll let you know on Thursday whether it worked" (rank 9 is a Tuesday)
  ar('mitsuru', 9, { delay: 2, slot: 'early', msgs: [M('mitsuru', 'Thursday, as promised.'), M('mitsuru', 'I woke at 5:52. Not four. The drawer is still unlocked. I lay there knowing it, and then I slept again.')],
    reply: [R('mitsuru', 'it worked', 3, [M('mitsuru', "It worked. I'm writing it down. Not in a plan. On the back of my hand.")]),
      R('mitsuru', 'go back to sleep, mitsuru', 2, [M('mitsuru', "It's a school day."), M('mitsuru', "...Ten minutes. I'm setting a timer. That's a compromise.")])] });

  // yukari 3: the range, her mother's call through the floor; "this time I let her in"
  ar('yukari', 3, { slot: 'evening', msgs: [M('yukari', 'she called again'), M('yukari', "i didn't pick up. i'm telling you because you'd notice anyway")],
    reply: [R('yukari', "i noticed. i'm downstairs if you want", 3, [M('yukari', "i know where you are. that's the point"), M('yukari', 'thanks')]),
      R('yukari', 'next time i’ll sit with you', 2, [M('yukari', "maybe. don't wave or anything. just be there")])] });
  // yukari 5: Obon, the temple cemetery, sending her mother home
  ar('yukari', 5, { slot: 'early', msgs: [M('yukari', 'the cicadas were doing the clock thing again this morning'), M('yukari', "i thought of you. that's all. you don't have to reply to this")],
    reply: [R('yukari', 'replying anyway', 3, [M('yukari', '...ok. idiot. ok')]),
      R('yukari', '(Send a photo of the cemetery steps.)', 2, [M('yukari', "you went back?"), M('yukari', "...don't sit on the warm one without me")])] });
  // yukari 7: her ask floor: door 302 in the water, two knocks in her mother's voice; the arrow in Solar's bag
  ar('yukari', 7, { slot: 'late', msgs: [M('yukari', 'if you hear two knocks tonight, it’s me. at your door'), M('yukari', "i'm checking. i decided i'm allowed. it's not counting, it's asking")],
    reply: [R('yukari', 'knock. i’ll answer', 3, [M('yukari', 'knock knock'), M('yukari', '...ok. you answered. goodnight')]),
      R('yukari', 'just text. i don’t want knocks tonight', 3, [M('yukari', "yeah. fair. that's smarter"), M('yukari', 'here. that’s the text')])] });
  // yukari 9: Solar shoots on the range, "back, not arms"; the hill road home, both of them turning round
  ar('yukari', 9, { slot: 'evening', msgs: [M('yukari', 'your elbow was wrong. your back was right'), M('yukari', "we'll fix the elbow. monday. don't practice without me, you'll practice it wrong")],
    reply: [R('yukari', 'monday. coach', 3, [M('yukari', "don't call me coach"), M('yukari', '...monday')]),
      R('yukari', 'did you look back on the hill again', 2, [M('yukari', 'once. you were there. so it was fine')])] });

  // aigis 3: the census through the red from the roof; her ask (where she stands)
  ar('aigis', 3, { slot: 'late', noFlag: 'dead.aigis', msgs: [M('aigis', 'Census, tonight: everyone accounted for.'), M('aigis', 'You were asleep at 1:14. I did not log that as a reading. I logged it as you.')],
    reply: [R('aigis', 'goodnight, aigis', 3, [M('aigis', 'Goodnight, Solar. I am on the landing. Not counting. Standing.')]),
      R('aigis', 'did the window do anything', 2, [M('aigis', 'No. I watched the corner for forty minutes. The corner did nothing. I am not reassured by that.')])] });
  // aigis 5: floating at Seaside Park; "Twelve. No. Eleven. I am sorry. I counted myself."
  ar('aigis', 5, { slot: 'late', noFlag: 'dead.aigis', msgs: [M('aigis', 'I have reviewed last night. Twelve was not an arithmetic error.'), M('aigis', 'I would like it to remain an error. I am telling you so that you know which one it was.')],
    reply: [R('aigis', "it wasn't an error. you count", 3, [M('aigis', '...Understood. I will not correct it next time.'), M('aigis', 'I may still apologize. That part is habit.')]),
      R('aigis', 'twelve is fine with me', 3, [M('aigis', 'Then it is fine. Goodnight, Solar.')])] });
  // aigis 7: the brass leaf in her wrist, 409 days; "Solar read this. 23:59." written ahead
  ar('aigis', 7, { slot: 'late', noFlag: 'dead.aigis', msgs: [M('aigis', 'You read it at 23:59. I heard you on the landing.'), M('aigis', 'I was right about that date. I would like to be wrong about the others.')],
    reply: [R('aigis', 'then be wrong. i’ll help', 3, [M('aigis', 'I do not know how to be wrong on purpose. I will try. You may supervise.')]),
      R('aigis', 'stop writing ahead, aigis', 2, [M('aigis', 'I will write only today. Today: nothing stopped.')])] });
  // aigis 9: the roof in the snow; the tin's number; her census, kept or started again (lived path only)
  ar('aigis', 9, { slot: 'evening', noFlag: 'dead.aigis', msgs: [M('aigis', 'Your prints are still in the snow on the roof. Both directions.'), M('aigis', 'I have asked everyone not to walk there. Someone asked why. I said they are being kept.')], // Dec 13 2026 (review) (rank 9 can play after 2/18: no Junpei by name)
    reply: [R('aigis', 'keep them as long as it snows', 3, [M('aigis', 'The forecast says four days. I will keep them four days. Then I will remember them.')]),
      R('aigis', 'go inside, aigis. it’s cold', 2, [M('aigis', 'I am inside. I am at the window. You can see the roof from here. That is the same thing, nearly.')])] });

  // junpei 3: the lounge, the dorm street at dusk, the grid ticked at seven sharp
  ar('junpei', 3, { slot: 'early', noFlag: 'dead.junpei', msgs: [M('junpei', 'morning tick: everybody'), M('junpei', 'you were a tick. a good tick. dont let it go to your head')],
    reply: [R('junpei', 'what makes a good tick', 3, [M('junpei', 'confidence. a little flourish. you had it'), M('junpei', 'ok i might be the one doing the flourish')]),
      R('junpei', 'tick yourself too', 3, [M('junpei', '...'), M('junpei', 'fine. ticked. happy?? it looks weird. i never put myself on it')])] });
  // junpei 5: throwing with his father at the riverside ball park, 320; "thanks for being bench guy"
  ar('junpei', 5, { slot: 'evening', noFlag: 'dead.junpei', msgs: [M('junpei', 'dad texted'), M('junpei', 'he asked if the girl on the bench wants to come next time. he doesnt remember you. he remembers the bench tho')],
    reply: [R('junpei', "tell him the bench is coming", 3, [M('junpei', 'BENCH GUY RETURNS. season two. i\'m telling him'), M('junpei', 'he sent a thumbs up. he doesnt know how to do the other ones')]),
      R('junpei', 'are you ok junpei', 2, [M('junpei', 'yeah'), M('junpei', 'like. 320 yeah. dont make it a thing')])] });
  // junpei 7: the rounds outside the church-basement hall at nine (eleven men in September, seven now)
  ar('junpei', 7, { slot: 'late', noFlag: 'dead.junpei', msgs: [M('junpei', 'seven again tonight. counted from the vending machine'), M('junpei', 'counting is my whole thing now apparently. who knew')],
    reply: [R('junpei', "i'll come stand at the machine with you", 3, [M('junpei', "it's a good machine. it has the bad tea"), M('junpei', 'thursday. wall guy')]),
      R('junpei', 'seven is still seven', 2, [M('junpei', 'yeah. seven is seven. i keep saying it like that helps. it helps a little')])] });
  // junpei 9: the fetch home, or the blue room painted (branch-neutral: his father)
  ar('junpei', 9, { slot: 'evening', noFlag: 'dead.junpei', msgs: [M('junpei', 'dad sent another thumbs up'), M('junpei', 'that\'s two this week. he\'s on a streak. i wrote it in the reel')],
    reply: [R('junpei', "highlight of the season", 3, [M('junpei', 'top ten. maybe top five'), M('junpei', 'note to self: dads are doors too. good ones')]),
      R('junpei', 'are you sleeping', 2, [M('junpei', 'some. sol. i\'m fine. ask me in march')])] });

  // ken-koromaru 3: the playground, the lady at the gate who knew his name; Koromaru's ears turned to the river all hour
  ar('ken-koromaru', 3, { slot: 'early', msgs: [M('ken', 'Koromaru slept along the front door again. His ears were turned to the river the whole hour. I checked at twelve and at one.'), M('ken', 'I am not going to think about the lady at the gate today. I have decided. I will think about it tomorrow.')],
    reply: [R('ken-koromaru', 'good plan. tell me what you think tomorrow', 3, [M('ken', 'I will. I will write it down first so it comes out in order.')]),
      R('ken-koromaru', 'give koromaru a treat from me', 2, [M('ken', 'I gave him two. One was from me. He did not ask which.')])] });
  // ken-koromaru 5: the beach below Seaside Park; Koromaru at the water's edge, guarding; the number for the night
  ar('ken-koromaru', 5, { slot: 'evening', msgs: [M('ken', 'Koromaru sat at the edge of the water again this morning. Facing out.'), M('ken', 'I think he is still guarding me from the sea. I let him. It seems important to him.')],
    reply: [R('ken-koromaru', 'it is. let him', 3, [M('ken', 'I am. I brought the bucket anyway. In case the sea tries something.')]),
      R('ken-koromaru', 'what was the number last night', 2, [M('ken', 'I will tell you in person. Numbers look worse in texts.')])] });
  // ken-koromaru 7: Taejoon throwing the ball in the playground; "Jal-haet-da."; Ken's list
  ar('ken-koromaru', 7, { slot: 'evening', msgs: [M('ken', 'Taejoon-san came to the playground again. He threw the ball eleven times. Koromaru brought it back eleven times.'), M('ken', 'I said jal-haet-da to Koromaru. Taejoon-san laughed through his nose. Was it right?'),
      { from: 'ken', t: 'Nana did not bring anything back. He watched all eleven. I have been told that is also a job.', img: 'tp-equinox-nana-watching' }], // Dec 29 2026 (Kat): bring nana (photo: Nana at the foot of the bench, the ball in the air over him)
    reply: [R('ken-koromaru', 'perfect. he means you were right', 3, [M('ken', 'I am writing it down. Phonetically. With a star.')]),
      R('ken-koromaru', 'say it to yourself too', 3, [M('ken', '...I did. Quietly. Koromaru heard. He wagged.')])] });
  // ken-koromaru 9: THINGS WE DID, the rocket notebook on the kitchen table; the four lines in the doorframe
  ar('ken-koromaru', 9, { slot: 'evening', msgs: [{ from: 'ken', t: 'Line 111: Nana lay on his back in the frost for twenty minutes. Koromaru supervised.', img: 'tp-equinox-nana-frost' }, // Dec 29 2026 (Kat): bring nana (photo: Nana upside down in the frost, Koromaru watching)
    M('ken', 'Line 112: Solar-san sat on the cold step with me for a long time and did not say it was cold.'), M('ken', 'Line 113: Koromaru sat on everybody\'s feet. Again. Mitsuru-san made me write "again".')],
    reply: [R('ken-koromaru', 'write 114. ken kept the book', 3, [M('ken', 'That is about me. I am not allowed to write things about me. That is the rule.'), M('ken', '...I wrote it in pencil.')]), // Dec 13 2026 (review) (rank 9 can play after 2/18: no Junpei by name)
      R('ken-koromaru', 'it was cold', 2, [M('ken', 'I know. That is why it is line 112.')])] });

  // fuuka-chenle 3: two chairs in the command room in October rain; Fuuka asleep sitting up; the madeleines
  ar('fuuka-chenle', 3, { slot: 'evening', msgs: [M('fuuka', 'I woke up in the chair again. Somebody put a blanket on me.'), M('chenle', "wasn't me"), M('chenle', '(it was me)')],
    reply: [R('fuuka-chenle', 'keep doing that chenle', 3, [M('chenle', 'noted. blanket duty. callout: BLANKET'), M('fuuka', 'Thank you. Both of you. Sorry.')]),
      R('fuuka-chenle', 'fuuka sleep in your bed tonight', 2, [M('fuuka', "I'll try. The bed's very far from the headset."), M('chenle', "it's one floor. i timed it")])] });
  // fuuka-chenle 5: Chenle goes down the Well in person; the SU lab's corner chair; "Then I'll get up. So you don't lose count."
  ar('fuuka-chenle', 5, { slot: 'late', msgs: [M('chenle', 'glasses are on my face. checked four times today'), M('fuuka', "Four is a normal number. I asked Mitsuru-senpai."), M('fuuka', 'Thank you for going down with him, Solar-chan.')],
    reply: [R('fuuka-chenle', 'he got up. that was all him', 3, [M('chenle', 'it was a little bit you'), M('chenle', 'and the counting. mostly the counting')]),
      R('fuuka-chenle', 'chenle no more corners', 2, [M('chenle', 'no more corners. i have a chair up here. it squeaks. it\'s mine')])] });
  // fuuka-chenle 7: Coming of Age Day; the field Fuuka hears since December; the stolen madeleine
  ar('fuuka-chenle', 7, { slot: 'evening', msgs: [M('chenle', 'madeleine count down one. fuuka has started hiding them. i know where. not telling'), M('fuuka', 'I heard that.'), M('fuuka', 'The rows were quiet last night. I\'m telling you because quiet isn\'t the same as nothing.')],
    reply: [R('fuuka-chenle', 'tell me every night. quiet or not', 3, [M('fuuka', "I will. Chenle's writing it down. Both columns.")]),
      R('fuuka-chenle', 'the cupboard over the kettle', 2, [M('fuuka', 'Solar-chan!!'), M('chenle', 'she knew. i didn\'t even tell her. respect')])] });
  // fuuka-chenle 9: friend chocolate (53, C for Chenle), the speech drafts, the ask on the roof; something testing the rope
  ar('fuuka-chenle', 9, { slot: 'evening', msgs: [M('chenle', 'told mitsuru-senpai. she wrote CONFIRMED in red and underlined it twice'), M('fuuka', 'He ate the C one already. It was supposed to be Monday.'), M('chenle', 'it was a callout. CHOCOLATE, eaten, one')],
    reply: [R('fuuka-chenle', 'how was the rope last night', 3, [M('fuuka', 'Still. It was still all night. I listened till six.'), M('chenle', 'she listened till six. i made her stop at six')]),
      R('fuuka-chenle', 'save me number 53', 2, [M('fuuka', "Fifty-three's the grandmother at the station. I'll make you fifty-four."), M('chenle', 'there\'s always a fifty-four with her')])] });

  /* ── Fork B: Minji, Hanni, Hyein, Jaehyun, Mark, Danielle, Jaemin & Sunoo, Jaesang & Solji ── */

  // minji 3: the guesthouse roof, the kiss, Jaehyun leaving two cups of tea on the step
  ar('minji', 3, { slot: 'evening', msgs: [M('minji', 'jaehyun knocked on my door this morning to ask if i wanted tea'), M('minji', 'he has never once asked. he just brings it. he ASKED'), M('minji', 'i think he’s being polite at me')],
    reply: [R('minji', 'he brought two cups last night', 3, [M('minji', 'i know. i keep thinking about the second cup'), M('minji', 'he knew before i did. that’s so annoying')]),
      R('minji', 'say yes to the tea', 2, [M('minji', 'i did. it was very good tea. we didn’t talk. it was the loudest tea of my life')])] });
  // minji 5: the night at hers under "twos", waking up together, the sill camera
  ar('minji', 5, { slot: 'late', msgs: [M('minji', 'my room still smells like your shampoo'), M('minji', 'i opened the window. it didn’t help. i closed it again because it’s after dark')],
    reply: [R('minji', 'good. keep it closed', 3, [M('minji', 'closed. latched. camera on the sill. it’s pointed at the street'), M('minji', 'you’re not on the street. i checked')]),
      R('minji', 'i’ll bring you a bottle of it', 2, [M('minji', 'no. then it’s just shampoo')])] });
  // minji 7: filming the boarding house for Jaesang, the three made futons, the gloves at the edge of every cut
  ar('minji', 7, { slot: 'late', msgs: [M('minji', 'i keep counting the pillows'), M('minji', 'three. made. warm. i counted them on the tape nine times'), M('minji', 'sorry. it’s 1am. i’ll stop')],
    reply: [R('minji', 'count me instead. i’m one', 3, [M('minji', 'one'), M('minji', 'ok. that helped. that’s embarrassing how much that helped')]),
      R('minji', 'put the card in a drawer and come up to the dorm', 2, [M('minji', 'it’s in the drawer. the drawer’s shut. i’m still looking at the drawer')])] });
  // minji 9: the edges of the year's footage, Mrs. Oka in 312 frames, the one clean frame kept on paper in her wallet
  ar('minji', 9, { slot: 'evening', msgs: [M('minji', 'i looked at the one in my wallet at lunch'), M('minji', 'the lobby. april. nobody in the door'), M('minji', 'still nobody. i’ll check again tomorrow. i know that’s not how paper works')],
    reply: [R('minji', 'check as often as you need', 3, [M('minji', 'thank you for not saying it’s paper')]),
      R('minji', 'it’s paper, minji. it stays', 2, [M('minji', 'i know'), M('minji', 'say it again tomorrow')])] });

  // hanni 3: the café and the roof, Solar asking when she last slept, her ask
  ar('hanni', 3, { slot: 'evening', msgs: [M('hanni', 'i redid the rota'), M('hanni', 'look. friday. there’s a blank square'), M('hanni', 'it’s for me. it’s me not being on')],
    reply: [R('hanni', 'proud of you. sleep in it', 3, [M('hanni', 'i will!!! i’ll sleep in it so hard'), M('hanni', 'hyein says if i rub it out she’s telling mitsuru')]),
      R('hanni', 'who’s floating friday', 2, [M('hanni', 'jungwon. he said it is never a pizza. i said ok. that’s a yes')])] });
  // hanni 5: the photo booth strip, "one more", the strip as her lock screen
  ar('hanni', 5, { slot: 'evening', msgs: [M('hanni', 'checked my phone 40 times today'), M('hanni', 'had to look at me first. every single time. rude'), M('hanni', 'thank u')],
    reply: [R('hanni', 'you look good on it', 3, [M('hanni', 'i look like i’m about to sneeze in 3 of them'), M('hanni', 'the 4th one is good. the 4th one is mine')]),
      R('hanni', 'one more next week?', 2, [M('hanni', 'mō ichimai!!! yes. i’ll bring coins')])] });
  // hanni 7: the lounge at eleven, the Hanlim dream in her margins, her door, asleep in the Red Hour calling Solar sunbae
  ar('hanni', 7, { slot: 'evening', msgs: [M('hanni', 'weird question'), M('hanni', 'did i say something last night. when i was asleep. hyein says i talk')],
    reply: [R('hanni', 'nothing worth writing down', 2, [M('hanni', 'ok'), M('hanni', 'i wrote it down anyway. in case. i don’t know what i wrote')]),
      R('hanni', 'you called me sunbae', 3, [M('hanni', '...why would i call u that'), M('hanni', 'i mean i know what it means. i don’t know why i know')])] });
  // hanni 9: New Year week, the lemon tea, the dream worse (she forgot her RA's name), "you can't braid two"
  ar('hanni', 9, { slot: 'late', msgs: [M('hanni', 'i remembered her name'), M('hanni', 'my RA. it came back at 3am. i wrote it on my hand so it can’t leave again')],
    reply: [R('hanni', 'write it on the rota too', 3, [M('hanni', 'top corner. in pen. nobody rub it out')]),
      R('hanni', 'tell me it. i’ll keep a copy', 3, [M('hanni', 'ok. now two people have it'), M('hanni', 'that’s a rope. a little one')])] });

  // hyein 3: the shop windows, the phone that rings, and Aigis at breakfast in Hyein's white ribbon
  ar('hyein', 3, { slot: 'evening', noFlag: 'dead.aigis', msgs: [M('hyein', 'aigis is still wearing my ribbon'), M('hyein', 'she asked me if it was straight. four times. it was perfectly straight all four times')],
    reply: [R('hyein', 'tell her it suits her', 3, [M('hyein', 'i did. she said "thank you, I will maintain it." i’m going to cry about that later')]),
      R('hyein', 'do you want it back', 2, [M('hyein', 'no. she can have it. i have like nine')])] });
  // hyein 5: the noon call from Mom, the sleepover, her phone going warm at 12:01 (only Solar felt it)
  ar('hyein', 5, { slot: 'evening', msgs: [M('hyein', 'slept 8 hours. in your room. best night of my life'), M('hyein', 'my phone was warm when i woke up. under the pillow. probably just my face')],
    reply: [R('hyein', 'probably', 2, [M('hyein', 'probably. ok. moving it to the desk tonight anyway')]),
      R('hyein', 'come back tonight', 3, [M('hyein', 'say less. bringing hanni')])] });
  // hyein 7: the persimmon-lined winter coat, Aigis sewing the tiny A between the shoulders, the latch done four times
  ar('hyein', 7, { slot: 'evening', noFlag: 'dead.aigis', msgs: [M('hyein', 'wore the coat to the konbini'), M('hyein', 'a man held the door for me. i think it was the coat'), M('hyein', 'aigis says the A is on the inside so it doesn’t count as a signature. it counts')],
    reply: [R('hyein', 'it counts', 3, [M('hyein', 'thank you. i’m telling her you agree. she’ll put it in a file')]),
      R('hyein', 'you made a coat, hyein', 2, [M('hyein', 'i made a coat. i keep checking it’s still a coat')])] });
  // hyein 9: the three seamless blouses left on the mothers' beds, the mothers wearing them at dinner
  ar('hyein', 9, { slot: 'evening', msgs: [M('hyein', 'mrs kim wore hers again. to the konbini. under her coat'), M('hyein', 'she said it doesn’t pull. it doesn’t PULL')],
    reply: [R('hyein', 'you made that', 3, [M('hyein', 'i made that'), M('hyein', 'i’m drawing the blue one again. third time')]),
      R('hyein', 'my mom leaned back in hers', 3, [M('hyein', 'i saw. i had to leave the table. i said i dropped a fork')])] });

  // jaehyun 3: the shrine steps in the rain, the watch off, his ask, the look back at the corner
  ar('jaehyun', 3, { slot: 'evening', msgs: [M('jaehyun', 'Ran the steps in the rain again.'), M('jaehyun', 'Nobody timed it. I didn\'t either.')],
    reply: [R('jaehyun', 'how did it feel', 3, [M('jaehyun', 'Wet.'), M('jaehyun', '...Fine. It felt fine. I don\'t have a number for it.')]),
      R('jaehyun', 'the offer stands, jae', 2, [M('jaehyun', 'That\'s my line.'), M('jaehyun', 'Noted.')])] });
  // jaehyun 5: Dad watching from the foot of the steps without a pen, the 7:15 call in the evening
  ar('jaehyun', 5, { slot: 'evening', msgs: [M('jaehyun', 'He asked me at breakfast what my splits were.'), M('jaehyun', 'Then he said never mind.'), M('jaehyun', 'He has never said never mind in his life.')],
    reply: [R('jaehyun', 'he’s learning', 3, [M('jaehyun', '...He\'s learning.'), M('jaehyun', 'Slowly. He\'d want me to time it.')]),
      R('jaehyun', 'did you tell him anyway', 2, [M('jaehyun', 'No. I told him the eggs were good. They were.')])] });
  // jaehyun 7: his hand closed on air on 10/23, his father's dead watch syncing a run he didn't do at 4:50 PM
  ar('jaehyun', 7, { slot: 'evening', msgs: [M('jaehyun', 'Nothing at 4:50 today.'), M('jaehyun', 'I checked at 4:51. And 4:52.'), M('jaehyun', 'Telling you so somebody knows I checked.')],
    reply: [R('jaehyun', 'keep telling me. every day', 3, [M('jaehyun', 'Every day. Same time.'), M('jaehyun', 'You\'ll get very bored.')]),
      R('jaehyun', 'go eat something, jae', 2, [M('jaehyun', 'Mitsuru said the same thing. In a memo.')])] });
  // jaehyun 9: Dad running the frosted steps with him at dawn in Akihiko's shoes, no splits; Mom on the step, "Out together. Back together."
  ar('jaehyun', 9, { slot: 'evening', msgs: [M('jaehyun', 'He wants to come again tomorrow.'), M('jaehyun', 'He asked what time. He didn\'t tell me the time. He asked.')],
    reply: [R('jaehyun', 'what did you say', 3, [M('jaehyun', 'Six. Then I said whenever.'), M('jaehyun', 'He wrote down whenever.')]),
      R('jaehyun', 'make him buy his own shoes', 3, [M('jaehyun', 'Akihiko says he can keep them. Akihiko says "they\'re broken in now." They were new.')])] });

  // mark 3: Mrs. Oka's three fathers in her front room every night, the little room with the round window, "I'll think about it"
  ar('mark', 3, { slot: 'late', noFlag: ['eqx-fathers-moved', 'dead.mark'], msgs: [M('mark', 'played for them again tonight'), M('mark', 'she asked about the room again. the round window one'), M('mark', 'still thinking. that’s new for me. thinking')],
    reply: [R('mark', 'think as long as you want', 3, [M('mark', 'ok. i’m gonna think really slow then')]),
      R('mark', 'you can say no to her, you know', 2, [M('mark', 'i know. i’m practicing'), M('mark', 'in the mirror. it’s going badly. the mirror keeps saying yes')])] });
  // mark 5: Haechan fixing his lazy left hand at the station piano, the two picks left on the music stand, the couch song
  ar('mark', 5, { slot: 'late', noFlag: 'dead.mark', msgs: [M('mark', 'both picks are still on the stand'), M('mark', 'nobody’s moved them. the station guy dusts around them'), M('mark', 'i’m choosing to think that’s nice')],
    reply: [R('mark', 'it’s nice', 3, [M('mark', 'ok good. two votes')]),
      R('mark', 'is your left hand still lazy', 2, [M('mark', 'he says less lazy. he says it like it’s a war crime')])] });
  // mark 7: the empty Oka house, the floured keys, "for Mark, who stays", the one held wrong note from the dark house
  ar('mark', 7, { slot: 'late', noFlag: 'dead.mark', msgs: [M('mark', 'can’t stop hearing that note'), M('mark', 'the one from the house. it’s wrong by half a step'), M('mark', 'like mine. she learned mine')],
    reply: [R('mark', 'play the real one. loud', 3, [M('mark', 'played it on the radiator. it’s not a piano. it helped a bit')]),
      R('mark', 'come to the station tomorrow. i’ll listen', 3, [M('mark', 'ok. tomorrow. i’m writing it on my hand')])] }); // Dec 13 2026 (review) (the rank has no fixed weekday)
  // mark 9: the station piano with Haechan on the floor, Haechan singing the real fifth, Mark letting someone else finish it
  ar('mark', 9, { slot: 'evening', noFlag: 'dead.mark', msgs: [M('mark', 'haechan sang the fifth on the platform again'), M('mark', 'people stared. he bowed'), M('mark', 'i let him finish it. that’s new. letting people finish')],
    reply: [R('mark', 'proud of you', 3, [M('mark', 'don’t. i’ll get weird'), M('mark', 'ok i’m weird now. thanks sol')]),
      R('mark', 'he bows at everything', 2, [M('mark', 'he bowed at a vending machine yesterday. it gave him two cans. so')])] });

  // danielle 3: the overpass floor, the bridge video from 9/23, her ask, the tab at ¥700
  ar('danielle', 3, { slot: 'evening', msgs: [M('danielle', 'tab’s at ¥700'), M('danielle', 'i’ve started charging interest. emotionally')],
    reply: [R('danielle', 'i’ll be up thursday', 3, [M('danielle', 'I know. I wrote it down before you did')]),
      R('danielle', 'what’s the rate', 2, [M('danielle', 'depends how often you look at me like that')])] });
  // danielle 5: the red umbrella opened indoors, the visor grandmother going in at Mrs. Oka's gate, the arrow list
  ar('danielle', 5, { slot: 'evening', msgs: [M('danielle', 'umbrella’s drying in the stairwell. open. indoors'), M('danielle', 'i’m told that’s bad luck. i’m told a lot of things'), M('danielle', 'the grandmother waved from that house this morning. i didn’t wave back')],
    reply: [R('danielle', 'wave next time', 2, [M('danielle', 'no'), M('danielle', '...maybe. if she’s still there')]),
      R('danielle', 'you tried. i saw you try', 3, [M('danielle', 'don’t make it a thing. it cost nothing')])] });
  // danielle 7: her ask floor (the endless red overpass, every face, her mother in the front row), Mr. Kim's coat
  ar('danielle', 7, { slot: 'late', msgs: [M('danielle', 'still have mr. kim’s coat'), M('danielle', 'it smells like instant ramen and somebody’s dad. keeping it till further notice')],
    reply: [R('danielle', 'he won’t ask for it back', 3, [M('danielle', 'I know. That’s the worst thing about him')]),
      R('danielle', 'are you okay', 2, [M('danielle', 'define okay'), M('danielle', 'I turned my back on a crowd. I’m told that’s growth')])] });
  // danielle 9: the bulb cut down, two copper ends, she can't sit on the rail; four o'clock on 1/20
  ar('danielle', 9, { slot: 'evening', msgs: [M('danielle', 'rail’s still cold where the seat was'), M('danielle', 'i’m on the stairs now. like a tourist')],
    reply: [R('danielle', 'i’ll sit on the stairs with you', 3, [M('danielle', 'bring coffee. it’s going on the tab')]),
      R('danielle', 'it’s still the best seat', 2, [M('danielle', 'no. but it’s mine. that’ll do')])] });

  // jaemin-sunoo 3: the booth, the napkin chart, *stay* pressed under the table, each singing a song he chose for himself
  ar('jaemin-sunoo', 3, { slot: 'late', msgs: [M('jaemin', 'he has sung his song six times since last night'), M('sunoo', 'seven. he’s not counting the shower')],
    reply: [R('jaemin-sunoo', 'what about yours, jaemin', 3, [M('jaemin', 'mine’s a one-time event'), M('sunoo', 'he did it in the corridor at 2am. i heard him')]),
      R('jaemin-sunoo', 'eight tonight then', 2, [M('sunoo', 'see!! she gets it'), M('jaemin', 'i’m bringing earplugs to my own booth')])] });
  // jaemin-sunoo 5: the guesthouse kitchen at 4:45, two knocks at the back door, Mrs. Oka asking to be let in for a cup
  ar('jaemin-sunoo', 5, { slot: 'evening', msgs: [M('sunoo', 'locked the back door twice this morning'), M('jaemin', 'i checked it a third time'), M('sunoo', 'we’re a very secure kitchen now')],
    reply: [R('jaemin-sunoo', 'good. keep it that way', 3, [M('sunoo', 'closed till it’s light!! it’s on the sign now')]),
      R('jaemin-sunoo', 'are you okay, sunoo', 3, [M('sunoo', 'i’m okay. jaemin sat on the counter the whole time. he says he wasn’t guarding'), M('jaemin', 'i was guarding')])] });
  // jaemin-sunoo 7: the bill, the room's plate, NO UNTITLED SONGS off the remote, their own song started
  ar('jaemin-sunoo', 7, { slot: 'late', msgs: [M('sunoo', 'we have a second line'), M('jaemin', 'it’s not ready'), M('sunoo', 'he won’t let me send it. you have to hear it in the booth')],
    reply: [R('jaemin-sunoo', 'saving my seat', 3, [M('jaemin', 'it’s always your seat'), M('sunoo', 'it’s the good one. by the tambourine')]),
      R('jaemin-sunoo', 'send it anyway', 2, [M('jaemin', 'absolutely not. it needs the disco ball'), M('sunoo', 'he means it needs you')])] });
  // jaemin-sunoo 9: friend chocolate, the song's title, singing it a cappella with nothing walking in the wall
  ar('jaemin-sunoo', 9, { slot: 'evening', msgs: [M('jaemin', 'the title’s on the remote now'), M('sunoo', 'i wrote it on tape. in marker. permanent'), M('jaemin', 'we’re committed. legally')],
    reply: [R('jaemin-sunoo', 'best title', 3, [M('sunoo', 'BEST TITLE. she said it'), M('jaemin', 'framing the text')]),
      R('jaemin-sunoo', 'sing it again saturday', 2, [M('jaemin', 'every saturday. that’s the contract')])] });

  // parents-runners 3: Dad walking Mom's loop at her pace, asking for the bedtime story he was never home for, the chrysanthemum
  ar('parents-runners', 3, { slot: 'evening', thread: 'lees', msgs: [M('jaesang-runners', 'Walked it again tonight. Three laps. Her order.'), M('jaehyun', 'He walks the corridor at her pace now too. It takes him four minutes.')],
    reply: [R('parents-runners', 'keep her pace, dad', 3, [M('jaesang-runners', 'I intend to.'), M('jaesang-runners', 'Eat something.')]),
      R('parents-runners', 'i’ll tell you the story again. any night', 3, [M('jaesang-runners', 'I\'ve written it down.'), M('jaehyun', 'He has. It\'s on page one.')])] });
  // parents-runners 5: the new graph-paper notebook, "1. Find your mother." crossed out, "2. Take her home. Before it sets."
  ar('parents-runners', 5, { slot: 'evening', thread: 'lees', msgs: [M('jaehyun', 'He\'s labeled the new notebook.'), M('jaehyun', 'It says PLAN on the front. He crossed it out and wrote PLAN again.'), M('jaesang-runners', 'It was the wrong pen.')], // Dec 13 2026 (Kat's answers) (American spelling)
    reply: [R('parents-runners', 'it’s a good plan, dad', 3, [M('jaesang-runners', 'It\'s two lines.'), M('jaesang-runners', 'Thank you.')]),
      R('parents-runners', 'jae make him sleep', 2, [M('jaehyun', 'We\'re taking turns. Nobody\'s sleeping. It\'s fine.')])] });
  // parents-runners 7: the camping lantern on Mom's sill "from the hardware store", the light that dies at twelve
  ar('parents-runners', 7, { slot: 'evening', thread: 'lees', msgs: [M('solji-runners', 'somebody left a lantern on my sill ♡'), M('solji-runners', 'your father says it’s from the hardware store. he’s a terrible liar'), M('jaesang-runners', 'It is from the hardware store.')],
    reply: [R('parents-runners', 'keep it on, mom', 3, [M('solji-runners', 'all night. every night ♡'), M('jaesang-runners', 'I\'ve bought spare batteries.')]),
      R('parents-runners', 'dad you’re a terrible liar', 2, [M('jaesang-runners', 'I\'ve been told.'), M('solji-runners', 'he goes pink. on a phone. you can hear it')])] });
  // parents-runners 9: Dad handing Mom the original plan and not taking it back; Mom waiting and not asking once
  ar('parents-runners', 9, { slot: 'late', thread: 'lees', msgs: [M('jaesang-runners', 'Made the copy. It took an hour. My handwriting has got worse.'), M('solji-runners', 'i’m not asking anything. i’m just saying goodnight ♡'), M('jaehyun', 'That\'s the first one all year without a question mark.')],
    reply: [R('parents-runners', 'goodnight mom. goodnight dad', 3, [M('solji-runners', '♡'), M('jaesang-runners', 'Goodnight.')]),
      R('parents-runners', 'the original’s in my desk. dry', 3, [M('jaesang-runners', 'Good. Keep it somewhere you\'ll find it.')])] });

  /* ── fork C: Yunjin, Jungwon, the Trio, Appa & Eomma, Jihoon, Cherry, the Hate Club, Mom & Dad Kim ── */

  // yunjin 3: the two tide tables, the two times on her hand; works with any answer to her ask
  ar('yunjin', 3, { slot: 'early', msgs: [M('yunjin', 'up'), M('yunjin', "it's low there now. i worked it out. all mud, boats on their sides"), { ...M('yunjin', "here's high. gulls are back on the rail. they're mad at me"), img: 'tp-equinox-gulls' }],
    reply: [R('yunjin', 'what time is it here', 2, [M('yunjin', "don't. i'm guessing. i'm guessing 6:10"), M('yunjin', "...it's 5:52. ugh. close")]),
      R('yunjin', 'save me a can of the bad coffee', 3, [M('yunjin', 'two cans. always two. one opened, one not'), M('yunjin', 'you know the rules')])] });
  // yunjin 5: the end of the pier, the fisherman's upside-down saucer, the sea in the daytime (any ticket choice)
  ar('yunjin', 5, { slot: 'early', msgs: [M('yunjin', 'up'), M('yunjin', 'went back to the end of the pier at six. the saucer is still there. still upside down'), M('yunjin', "i didn't touch it. i said good morning to it. i've gone soft")], // Dec 13 2026 (review) (rank 5 can play after 1/20: no Kazuha by name)
    reply: [R('yunjin', 'did it turn this morning', 3, [M('yunjin', "it always turns. in the daytime. that's the rule"), M('yunjin', "i'm starting to believe the rule")]),
      R('yunjin', "next time i'm going in first", 2, [M('yunjin', "you won't. you'll wait for me. you always wait"), M('yunjin', "it's one of your worst qualities. i like it")])] });
  // yunjin 7: facing the town, Haechan's jacket, Bari counts (the tally on her wrist)
  ar('yunjin', 7, { slot: 'evening', msgs: [M('yunjin', 'facing the town again today. a man walked past with a dog that looked like a mop'), M('yunjin', "every light's on. hanni gave up turning the ceiling one off"), M('yunjin', "jacket still smells like him. he hasn't asked for it back")],
    reply: [R('yunjin', "keep it. he won't ask", 3, [M('yunjin', "i know. that's why it's a good jacket")]),
      R('yunjin', "how's your wrist", 2, [M('yunjin', "same as yesterday. bari's very strict about it"), M('yunjin', "don't worry about my wrist. worry about the mop dog. he was so happy")])] });
  // yunjin 9: walking the townspeople home from the floured table at six (only while the town still goes; before 1/20)
  ar('yunjin', 9, { slot: 'late', noFlag: 'eqx-kept-done', msgs: [M('yunjin', 'walked three home again tonight. the station lady said thank you like it was the first time'), M('yunjin', "it's always the first time for them"), M('yunjin', "she'll be at the table tomorrow. smiling. i'll go and get her")],
    reply: [R('yunjin', "i'll walk on your left tomorrow", 3, [M('yunjin', 'six. bring gloves. the flour gets in everything'), M('yunjin', 'thank you. i mean it. shut up')]),
      R('yunjin', 'did you sleep at all', 2, [M('yunjin', 'light on. door open a crack. some'), M('yunjin', 'some is a lot, this month')])] });

  // jungwon 3: the form with one line, Mr. Ueda at the gate with the lunch box from the lady by the river
  ar('jungwon', 3, { slot: 'evening', msgs: [M('jungwon', 'Mr. Ueda had the lunch box again today. The cloth with the cranes on it.'), M('jungwon', 'I took him tea at half past four. He asked me to say good evening to the young lady with the umbrella.'), M('jungwon', "You didn't have an umbrella. I'm passing it on anyway.")],
    reply: [R('jungwon', 'tell him good evening back', 3, [M('jungwon', "I will. Half past four. It's on the agenda.")]),
      R('jungwon', 'did he eat all of it', 2, [M('jungwon', 'All of it. He said she never forgets the pickles.'), M('jungwon', "I didn't know what to say to that either.")])] });
  // jungwon 5: Room 4, the two lists on the floor, the nightly test
  ar('jungwon', 5, { slot: 'late', msgs: [M('jungwon', "Tonight's lists are done. Both of them. Nothing new missing."), M('jungwon', 'I wrote one line at the bottom of the Hanlim list by mistake. The vending machine on the guesthouse third floor.'), M('jungwon', "It doesn't belong there. I've left it.")],
    reply: [R('jungwon', 'leave it there', 3, [M('jungwon', "It's in pen. It isn't going anywhere."), M('jungwon', "That's the first thing from here on either list. I'd like that minuted.")]),
      R('jungwon', 'test me tomorrow. i know both too', 2, [M('jungwon', 'Room 4. After lunch. Mind the floor.')])] });
  // jungwon 7: the 1 in the diary, Mr. Ueda asleep in her garden, the key to Room Six (held, refused or on his ring)
  ar('jungwon', 7, { slot: 'evening', msgs: [M('jungwon', 'I walked past her gate on the way to school. Mr. Ueda was on the bench already. At eight in the morning.'), M('jungwon', "He waved. He didn't get up. I'm writing it down because nobody else will.")],
    reply: [R('jungwon', 'write it down. all of it', 3, [M('jungwon', 'Date, time, weather. He was smiling. I wrote that too.')]),
      R('jungwon', 'do you still have the key', 2, [M('jungwon', 'Room Six. In my blazer. It weighs more than a key should.'), M('jungwon', "It doesn't. I've weighed it.")])] });
  // jungwon 9: one folder, YANG JUNGWON, both lists kept; tea for Mr. Ueda at the dark gate at six (before 1/20: he dies that night)
  ar('jungwon', 9, { slot: 'late', noFlag: 'eqx-kept-done', msgs: [M('jungwon', 'Item one: the folder is in my bag. One name on it. I keep checking it is still there.'), M('jungwon', "Item two: Ueda-san drank two cups tonight. He asked me to stay. I said not tonight, like always. He said she's never late."), M('jungwon', "Item three: she was late.")],
    reply: [R('jungwon', "you're doing something for him. not just for you", 2, [M('jungwon', "I'd like that on the record. I'm not sure it's true.")]),
      R('jungwon', "six tomorrow. i'll come with you", 3, [M('jungwon', "I'll bring the thermos. You bring your coat. It's very cold at that gate."), M('jungwon', 'Thank you. Carried.')])] });

  // trio 3: Niki's phone rang for the first time and he ran to Mrs. Oka's gate; Sunghoon kept the night (any phone outcome)
  ar('trio', 3, { slot: 'early', msgs: [M('jay', 'niki slept. first time since it rang'), M('sunghoon', 'Sunghoon kept the night. Eleven to six. Nothing.'), M('niki', 'noona. if it rings again im not running. im calling you')],
    reply: [R('trio', 'call me. any hour', 3, [M('niki', 'ok. any hour. you said it'), M('jay', 'screenshotted. its binding')]),
      R('trio', 'nobody runs to that gate. ever', 3, [M('jay', 'copy'), M('sunghoon', 'Sunghoon agrees. Loudly.')])] });
  // trio 5: the kind woman's voice on the river road calling "Riki-ya"; Monday at Hagakure (either Shinjiro branch)
  ar('trio', 5, { slot: 'evening', msgs: [M('sunghoon', 'Sunghoon walked the river road this morning. Nobody called anybody anything.'), M('niki', 'im taking the hill way now. forever'), M('jay', 'the hill way adds 9 minutes. worth it')],
    reply: [R('trio', 'good. the hill way', 3, [M('niki', 'its steeper. my legs hate you'), M('jay', 'his legs are fine. he took the stairs two at a time')]),
      R('trio', 'save me a stool monday', 2, [M('jay', "monday's always your stool"), M('sunghoon', 'Sunghoon put his bag on it already. Pre-emptively.')])] });
  // trio 7: the tare, the old cook's shop, the Christmas Day noon invite (ramen with strawberries)
  ar('trio', 7, { slot: 'evening', msgs: [M('niki', 'christmas. noon. ramen with strawberries. youre coming'), M('jay', "it's not WITH strawberries. it's ramen. and then strawberries"), M('sunghoon', 'Sunghoon has seen the strawberries. They are on.')],
    reply: [R('trio', "noon. i'll be there", 3, [M('niki', '11:58 then'), M('sunghoon', 'He means early. Sunghoon will be earlier.')]),
      R('trio', 'jay did you decide about the shop', 2, [M('jay', "not yet. i keep tasting it"), M('jay', "forty-one years in one pot. you don't decide that over one bowl")])] }); // Dec 13 2026 (Kat's answers) (no weekday pin)
  // trio 9: eggs at six, all four at dawn; Sunghoon says "I" now
  ar('trio', 9, { slot: 'late', msgs: [M('jay', 'eggs at six. you in'), M('niki', 'i did the shells tonight. no shell in anything. checked every one'), M('sunghoon', "I'm saving you the stool by the window.")],
    reply: [R('trio', "six. i'll be there", 3, [M('sunghoon', "I know. I'll be there first.")]),
      R('trio', 'sunghoon you said i', 3, [M('sunghoon', "I did. I'm practicing."), M('jay', "he's been practicing on the rice cooker. it's going really well")])] });

  // parents-strangers 3: two eyes (baduk with Mr. Goto); Miseon is taken or just home, so only Taejoon and Haechan write
  ar('parents-strangers', 3, { thread: 'leehouse', slot: 'evening', msgs: [{ ...M('taesang-strangers', 'Two eyes.'), img: 'tp-equinox-baduk' }, M('haechan', "he's been saying that at the table all night. two eyes. to the rice"), M('haechan', "i think it's for you")], // Dec 13 2026 (wiring)
    reply: [R('parents-strangers', 'two eyes live. tell him i remember', 3, [M('taesang-strangers', 'Good.')]),
      R('parents-strangers', '.', 2, [M('taesang-strangers', '.'), M('haechan', "they're doing it again")])] });
  // parents-strangers 5: the long pin; Taejoon asked the pharmacist himself; "Thursday" at Goto's door (not the river suppers)
  ar('parents-strangers', 5, { thread: 'leehouse', slot: 'evening', msgs: [M('taesang-strangers', 'Mr. Goto asked after you.'), M('taesang-strangers', 'I said Thursday.'), M('haechan', "he means he's going to the bath with goto on thursdays. instead of the river. he's very proud of it")],
    reply: [R('parents-strangers', 'good. every thursday', 3, [M('taesang-strangers', 'Every Thursday.')]),
      R('parents-strangers', 'appa. thank you for asking him', 2, [M('taesang-strangers', '.'), M('haechan', "that's a you're welcome. a big one")])] });
  // parents-strangers 7: the year-end scrub, the drain trap packed with flour, four buckets (Miseon is home now)
  ar('parents-strangers', 7, { thread: 'leehouse', slot: 'evening', msgs: [M('miyeon-strangers', 'Your father came home smelling of bleach.'), M('miyeon-strangers', "He scrubbed his hands at the sink for twenty minutes. He won't say why."), M('haechan', 'four buckets. he told me four buckets. of what he won\'t say')],
    reply: [R('parents-strangers', "it's okay eomma. it's clean now", 3, [M('miyeon-strangers', 'Then eat something. Both of you.')]),
      R('parents-strangers', "let him scrub. he's finishing something", 2, [M('taesang-strangers', '.'), M('miyeon-strangers', 'He says yes.')])] });
  // parents-strangers 9: Miseon's hair down, walking home up the Strip, pins in the purple cloth
  ar('parents-strangers', 9, { thread: 'leehouse', slot: 'late', msgs: [M('miyeon-strangers', 'My hair is still down.'), M('miyeon-strangers', 'Your father keeps looking at it. Like a man reading a sign he can\'t read.'), M('haechan', 'eomma came to dinner with her hair DOWN. appa missed his mouth with the spoon')],
    reply: [R('parents-strangers', 'it suits you, eomma', 3, [M('miyeon-strangers', "It's only hair."), M('miyeon-strangers', '...Thank you.')]),
      R('parents-strangers', 'keep it down tomorrow too', 2, [M('miyeon-strangers', "We'll see."), M('taesang-strangers', '.')])] });

  // jihoon 3: the pharmacy, honey-lemon cough drops, the worst thing he's ever done (any answer to his ask)
  ar('jihoon', 3, { slot: 'evening', msgs: [M('jihoon', 'throat update: better. the honey-lemon ones work'), M('jihoon', "jaehyun ate four of them. he doesn't even have a throat thing"), M('jihoon', "i'm counting that as the parade")], // Dec 13 2026 (review) (rank 3 can play from 6/1; Junkyu arrives 7/22)
    reply: [R('jihoon', 'proud of you. pharmacy guy', 3, [M('jihoon', "don't call me that"), M('jihoon', 'ok call me that once')]),
      R('jihoon', "i'll read the boxes next time too", 3, [M('jihoon', "obviously. you're the box reader now. it's a lifetime position")])] });
  // jihoon 5: the gloved man in the service alley ("Park Jihoon-ssi?"), the warm paper fold on the bin
  ar('jihoon', 5, { slot: 'late', msgs: [M('jihoon', 'you know the bin by the alley. i walked past it today'), M('jihoon', "nothing on it. i checked twice. i'm not being weird"), M('jihoon', "i'm being a little weird")],
    reply: [R('jihoon', 'go the front way. with the guys', 3, [M('jihoon', "yeah. junkyu's walking me. he thinks it's for snacks"), M('jihoon', 'it is a little for snacks')]),
      R('jihoon', "weird is allowed. text me when you're home", 2, [M('jihoon', "home. door locked. jungwon's light is on across the hall"), M('jihoon', "it's always on. i'm starting to think it's for me")])] });
  // jihoon 7: the offering shelf, the crane restocked with white plush facing out; he gave notice ("right lighting")
  ar('jihoon', 7, { slot: 'evening', msgs: [M('jihoon', "the crane's still unplugged. all of them still facing out"), M('jihoon', 'i turned one round to face the wall. when i came back it was facing out again'), M('jihoon', "i didn't turn it back. i'm learning")],
    reply: [R('jihoon', "don't go in there alone", 3, [M('jihoon', "wasn't alone. junkyu had a coin. he always has a coin")]),
      R('jihoon', 'you said next time. right lighting', 3, [M('jihoon', "i did. i'm scouting locations. it's a whole process"), M('jihoon', "don't rush the process")])] });
  // jihoon 9: 1 a.m. in the dorm kitchen, Mrs. Kim teaching him juk ("I do. Go to bed.")
  ar('jihoon', 9, { slot: 'late', msgs: [M('jihoon', 'mrs kim says the juk was too thin'), M('jihoon', 'she ate two bowls of it'), M('jihoon', "she said go to bed. so i'm texting you from bed. technically")],
    reply: [R('jihoon', 'two bowls is a review', 3, [M('jihoon', "five stars. from her that's a medal")]),
      R('jihoon', 'go to sleep, jihoon', 2, [M('jihoon', 'i do. going.'), M('jihoon', '...that was her line. i stole it. she can have it back tomorrow')])] });

  // cherry 3: the bread girl at the station bakery, Mr. Bakery's rough flour, the wrist at two digits
  ar('cherry', 3, { slot: 'evening', noFlag: 'dead.cherry', msgs: [M('cherry', 'mr bakery let me do the melon breads ALONE'), M('cherry', "seven came out looking like melons. two look like jihoon's haircut"), M('cherry', 'irasshaimase. still the only word')],
    reply: [R('cherry', 'save me a jihoon one', 2, [M('cherry', "already bagged. it's in the back. labeled")]), // Dec 13 2026 (Kat's answers) (American spelling)
      R('cherry', 'you sound happy', 3, [M('cherry', "don't SAY it!! you'll jinx it"), M('cherry', '...i am tho')])] });
  // cherry 5: the roof party door, twelve in the glass, a gloved woman on the empty end of the bench
  ar('cherry', 5, { slot: 'early', noFlag: 'dead.cherry', msgs: [M('cherry', 'post-party headcount: everyone got home'), M('cherry', "i checked the roof at 2. bench was empty. i'm just saying it was empty"), M('cherry', 'eleven plus me. twelve. i remembered to count me')],
    reply: [R('cherry', 'good. you counted you', 3, [M('cherry', "first time since eighth grade. don't make it a thing")]),
      R('cherry', "next party i'm on the door, you dance", 2, [M('cherry', 'you set fire to a waffle iron. no'), M('cherry', 'ok maybe. one song')])] });
  // cherry 7: bread at six, Jihoon first customer, the glove smear on the outside of the back-door glass
  ar('cherry', 7, { slot: 'early', noFlag: 'dead.cherry', msgs: [M('cherry', '6am. first customer was jihoon. again. wrist was good'), M('cherry', "there's a smudge on the back door glass. outside. like somebody put their hand flat on it"), M('cherry', "i wiped it at five. i'm not looking at it again")],
    reply: [R('cherry', "lock the back. i'll come at four", 3, [M('cherry', "ok. bring a coat. the ovens aren't on yet")]),
      R('cherry', 'did you eat the first bun', 2, [M('cherry', '...i ate half'), M('cherry', 'jihoon ate the other half. he is a vulture')])] });
  // cherry 9: New Year lucky bags, brown Osaka flour only, nothing white; "if I'm not here at six" (before 1/20)
  ar('cherry', 9, { slot: 'evening', noFlag: ['dead.cherry', 'eqx-kept-done'], msgs: [M('cherry', 'sold out of lucky bags by nine. the old ladies are RUTHLESS'), M('cherry', 'brown flour only now. nothing white in this shop. not one thing'), M('cherry', "if i'm ever not here at six. you'll know what to do")],
    reply: [R('cherry', "you'll be there. you're always there", 2, [M('cherry', 'yeah. obviously. forget i said it')]),
      R('cherry', "i'll find you first", 3, [M('cherry', "...ok. good. that's the right answer")])] });

  // hateclub 3: the crane OUT OF ORDER and doing it anyway; the gloved grandma at the bakery; the four go in twos
  ar('hateclub', 3, { slot: 'evening', msgs: [M('hyunsuk', 'update: the crane is still OUT OF ORDER'), M('junkyu', 'it gave asahi a plush anyway. nobody put a coin in'), M('asahi', "I'm not keeping it.")],
    reply: [R('hateclub', 'put it in the bin outside', 3, [M('jaehyuk', 'Done. Outside. The far bin.'), M('asahi', 'Thank you.')]),
      R('hateclub', "don't go to the bakery alone", 3, [M('junkyu', "twos. we do twos now. it's a rule"), M('hyunsuk', "it's a club rule. there's a document")])] });
  // hateclub 5: THE CLUB envelope, 11,440 yen for Cherry's strawberries (a secret till she gets it)
  ar('hateclub', 5, { slot: 'evening', noFlag: 'dead.cherry', msgs: [M('hyunsuk', 'reindeer headband status: retired'), M('jaehyuk', 'The envelope is in my coat. Inside pocket. Nobody tell Cherry.'), M('junkyu', '11,440. i counted it nine times')],
    reply: [R('hateclub', "your secret's safe", 3, [M('junkyu', "thank you. i'm counting that one")]),
      R('hateclub', 'hyunsuk send me the reindeer photo', 2, [M('hyunsuk', "never. it's in the club archive"), M('asahi', 'I have it.')])] });
  // hateclub 7: the New Year resolutions (Hyunsuk's fifth: every meeting till March), Solar's sixth
  ar('hateclub', 7, { slot: 'evening', msgs: [M('hyunsuk', 'resolutions are laminated now'), M('junkyu', 'jaehyuk laminated them at the cram school. illegally'), M('jaehyuk', 'Allegedly.')],
    reply: [R('hateclub', 'put mine on the fridge', 2, [M('hyunsuk', "it's on the arcade cabinet. that's our fridge")]),
      R('hateclub', "every meeting till march. i'm holding you to it", 3, [M('hyunsuk', "sun tue fri sat. it's in writing"), M('junkyu', 'thank you')])] });
  // hateclub 9: Setsubun (Jaehyuk the demon), the roof motion that the club goes home, tabled to the last meeting
  ar('hateclub', 9, { slot: 'evening', msgs: [M('jaehyuk', 'Minutes: the motion is tabled until the last meeting.'), M('hyunsuk', 'jaehyuk is taking minutes now. jungwon gave him a template'), M('junkyu', 'nana would want me to vote. i voted')],
    reply: [R('hateclub', "whatever you decide, i'm there", 3, [M('jaehyuk', 'Noted. In the minutes.')]),
      R('hateclub', 'the demon was very good, jaehyuk', 2, [M('jaehyuk', "Thank you. I've been asked not to wear it to breakfast.")])] });

  // parents-hoax 3: Dad reads every sign aloud now; her ema on the rack (she's taken, or just home if played late)
  ar('parents-hoax', 3, { thread: 'kims', slot: 'evening', msgs: [M('kim-dad', 'I went back up to the shrine at lunch. Read all the signs again. Out loud. A man asked me to stop.'), M('kim-dad', "I didn't stop."), M('kim-dad', 'There is rice in the cooker. I made it. Come and eat it.')], // Dec 13 2026 (review) (rank 3 can play before the fathers move to the dorm on 10/26)
    reply: [R('parents-hoax', 'coming. save me a bowl', 3, [M('kim-dad', "I saved you two. You're too thin. Your mother would say so.")]),
      R('parents-hoax', "dad you don't have to read all of them", 2, [M('kim-dad', 'I do. She reads every one. Someone in this family has to.')])] });
  // parents-hoax 5: the pink slippers sewn up (or worn), fortune 27, great blessing, again
  ar('parents-hoax', 5, { thread: 'kims', slot: 'evening', msgs: [M('kim-dad', 'I have learned to sew. Big stitches. A finger apart.'), M('kim-dad', 'Twenty-seven again. Great blessing. I am not drawing any more. It is getting suspicious.')],
    reply: [R('parents-hoax', 'great blessing. keep it', 3, [M('kim-dad', "I tied it on the rack with the others. It's getting crowded.")]),
      R('parents-hoax', 'show me your finger', 2, [M('kim-dad', 'It is a small hole. Your mother will say I am an idiot.'), M('kim-dad', 'I am looking forward to it.')])] });
  // parents-hoax 7: water that tastes of flour; Mom asking with her hand on the sleeve instead of out loud (both home)
  ar('parents-hoax', 7, { thread: 'kims', slot: 'evening', msgs: [M('kim-mom', 'Did you drink water today.'), M('kim-dad', 'She is asking everybody that now. She asked Ken.'), M('kim-mom', 'Ken said yes. Ken is a good boy. Did you.')],
    reply: [R('parents-hoax', 'yes mom. two glasses', 3, [M('kim-mom', 'Good.'), M('kim-dad', 'I had one. A small one. It tasted like water.')]),
      R('parents-hoax', 'did dad?', 2, [M('kim-dad', 'Half a ladle. At the shrine. It counts.'), M('kim-mom', 'It counts.')])] });
  // parents-hoax 9: Dad deletes THE DRIVE HOME; Mom lets go of the sleeve and keeps the keys ("I'll know when")
  ar('parents-hoax', 9, { thread: 'kims', slot: 'late', msgs: [M('kim-dad', 'I deleted a list from my phone today. A very long list. I feel lighter. I feel nervous.'), M('kim-mom', "The keys are on my dresser. They're yours. Don't take them yet.")],
    reply: [R('parents-hoax', 'what was on the list, dad', 2, [M('kim-dad', "Directions. Home. I don't need them. She knows the way.")]),
      R('parents-hoax', "i'll know when, mom", 3, [M('kim-mom', 'Good. So will I.')])] });

  /* ── fork D: Chaewon, Sakura, Kazuha, Eunchae (all gated noFlag dead.<self>: a rank can be reached late), Mrs. Oka,
     Rio & Saori. Elizabeth skipped (no phone, invite: null; she writes on red cards). Every text is branch-neutral: it reacts
     to beats that play whichever choice Solar made. [INVENTED — confirm]: the texts' contents. ── */

  // chaewon 3: the empty club at six (zero), the first ten counted in together, "you're one I always get right"
  ar('chaewon', 3, { slot: 'early', noFlag: ['dead.chaewon', 'dead.kazuha'], msgs: [M('chaewon', 'went in at six again. zero. still the best number'), M('chaewon', 'you got all ten right last night. sill not step. i checked behind you')],
    reply: [R('chaewon', "you're one i always get right too", 3, [M('chaewon', "that's not how it works. i'm the one who counts"), M('chaewon', 'ok. it works a little')]),
      R('chaewon', 'did you sleep', 2, [M('chaewon', "sixty-ish percent. don't tell kazu. she'll make tea at me")])] });
  // chaewon 5: the cloakroom, the gray raincoat on hook 1, gone in the red and back dry at one
  ar('chaewon', 5, { slot: 'after', noFlag: 'dead.chaewon', msgs: [M('chaewon', 'did the rail before opening. every hook'), M('chaewon', "hook 1's dry. it's rained all week and it's dry")],
    reply: [R('chaewon', "don't do the rail alone tonight", 3, [M('chaewon', "i'm never alone in there. that's the problem"), M('chaewon', "...ok. the doorman's doing the far end with me")]),
      R('chaewon', 'throw it out chaewon', 1, [M('chaewon', 'no. everybody goes out with what they came in with'), M('chaewon', 'even that one. especially that one')])] });
  // chaewon 7: the coach at the rest stop, thirty-nine for thirty-eight, the one over named; the two new rules
  ar('chaewon', 7, { slot: 'evening', noFlag: ['dead.chaewon', 'dead.kazuha'], msgs: [M('chaewon', 'i wrote them in. both. in pen'), M('chaewon', "don't get on for everybody. count the one at the front."), M('chaewon', 'i read them out at breakfast. kazu said they sound like you')],
    reply: [R('chaewon', 'they sound like you', 3, [M('chaewon', "they sound like both. that's why they're in pen")]),
      R('chaewon', 'how are your hands', 2, [M('chaewon', 'still doing the bus a bit. i counted the breakfast table twice'), M('chaewon', 'right both times')])] });
  // chaewon 9: "one short"; she asked what number to stop at, and Solar answered
  ar('chaewon', 9, { slot: 'evening', noFlag: 'dead.chaewon', msgs: [M('chaewon', 'i wrote down what you said. about when it stops'), M('chaewon', "first thing in the whole notebook that isn't a number")],
    reply: [R('chaewon', 'proud of you chaewon', 3, [M('chaewon', "don't. i'll cry at the door and the doorman will think it's the weather")]),
      R('chaewon', "how's the count today", 2, [M('chaewon', "everyone who should be. i checked twice. that's allowed now")])] });

  // sakura 3: on the record; past closing at Game Panic, the toy microphone, walked home, the two-finger sign-off
  ar('sakura', 3, { slot: 'evening', noFlag: 'dead.sakura', msgs: [M('sakura', 'post-match notes. solar lee: stayed till the shutter. walked me home. good tape'), M('sakura', 'keep it coming')],
    reply: [R('sakura', "i'll stand behind the cabinet thursday", 3, [M('sakura', "I'll call you. better than anyone. I already said that. still true")]),
      R('sakura', 'what did i get wrong', 2, [M('sakura', 'nothing. that was the weird part. noted it anyway')])] });
  // sakura 5: co-casting the monthly tournament (Kouta jumps), then Solar called her home over the bridge
  ar('sakura', 5, { slot: 'evening', noFlag: 'dead.sakura', msgs: [M('sakura', "kouta's mother says he jumped in his sleep last night. that's on you"), M('sakura', 'also you missed the whole left side. thursday. again')],
    reply: [R('sakura', "i'll call the left side first", 3, [M('sakura', 'rookie adjustment. noted. good')]),
      R('sakura', 'did you sleep', 2, [M('sakura', 'six hours. got called home by a co-caster. best six all month')])] });
  // sakura 7: the booth on the First Hill; she called the empty house into her dictaphone, "My record. Not yours"
  ar('sakura', 7, { slot: 'evening', noFlag: 'dead.sakura', msgs: [M('sakura', "played it back this morning. 'my record. not yours.'"), M('sakura', 'I sound like me on it. first time since the bridge'), M('sakura', "your line's still the only one under your name")],
    reply: [R('sakura', 'never takes the mic. i heard', 2, [M('sakura', "it's not an insult. I'm still working out what it is")]),
      R('sakura', 'you called all of it. you were so good', 3, [M('sakura', "and that's a wrap"), M('sakura', '...habit. thank you for coming up the stairs')])] });
  // sakura 9: what was I listening to; the sentence gains a word, "and that's the one who came—"
  ar('sakura', 9, { slot: 'late', noFlag: 'dead.sakura', msgs: [M('sakura', 'came.'), M('sakura', 'still just came. went through the verbs again. I like it best of all of them'), M('sakura', "don't tell me the rest. I'll get there")],
    reply: [R('sakura', "it's a good verb", 3, [M('sakura', "it's a great verb. it's got somewhere in it")]),
      R('sakura', 'go to sleep sakura', 2, [M('sakura', "going. and she's at the stairs. and she's up. goodnight, co-caster")])] });

  // kazuha 3: cutting susuki on the flat stones in the first cool; "Come again on Thursday. The cat likes you."
  ar('kazuha', 3, { slot: 'evening', noFlag: 'dead.kazuha', msgs: [M('kazuha', 'The grass is in a vase by the door now. It is taller than the vase. It is almost taller than me.'), { ...M('kazuha', 'The cat sat on your stone after you left. I told him Thursday.'), img: 'tp-equinox-cat' }], // Dec 13 2026 (wiring)
    reply: [R('kazuha', 'tell him to save it for me', 3, [M('kazuha', 'He will sit on it. That is how cats save things, Solar-senpai.')]),
      R('kazuha', 'did you get all of it cut', 2, [M('kazuha', 'All of it. My hands smell green. The others say I smell like a field.')])] }); // Dec 13 2026 (review) (rank 3 can play after 1/20: no Chaewon by name)
  // kazuha 5: the sprung stage in the gym, "you walk like her now", walking loud on purpose, counted out to the gate
  ar('kazuha', 5, { slot: 'early', noFlag: ['dead.kazuha', 'dead.chaewon'], msgs: [M('kazuha', 'I walked loud all the way down the stairs this morning. On purpose.'), M('kazuha', 'Chaewon heard me from the hall and said good. She has never said good about my feet before.')],
    reply: [R('kazuha', 'keep walking loud', 3, // Dec 13 2026 (Kat's answers) (rank 5 names Chaewon: not after she's gone)
      [M('kazuha', 'Every step. They are mine. I keep telling them.')]),
      R('kazuha', "i'll get us into the gym again", 2, [M('kazuha', 'After the rain. You count. I will dance.')])] });
  // kazuha 7: her ask floor on the Second Hill; she turned her back on the mirrors and danced her own eight; three on one stone
  ar('kazuha', 7, { slot: 'evening', noFlag: 'dead.kazuha', msgs: [M('kazuha', 'My legs stopped shaking at about four this morning.'), M('kazuha', 'Yunjin slept on my floor. She says it is the rule. You do not go alone.'), M('kazuha', 'There is a little bit of floor in my knee. I keep it very still in class.')],
    reply: [R('kazuha', 'you were so brave', 3, [M('kazuha', 'For about four counts. Then you were both there and it was easier. That is not brave. That is company.')]),
      R('kazuha', "how's the knee", 2, [M('kazuha', 'Warm. Like honey wood. That is not a medical word. It is the right one.')])] });
  // kazuha 9: flat feet; the maple's bud; one cherry tree, eight steps, Solar holding her sleeve
  ar('kazuha', 9, { slot: 'evening', noFlag: 'dead.kazuha', msgs: [M('kazuha', 'The maple has another bud. Two. I told it about the tree.'), M('kazuha', 'One tree, eight steps. Tomorrow maybe two trees. You will still have to hold my sleeve.')],
    reply: [R('kazuha', "i'll hold it for every tree", 3, [M('kazuha', 'Iwatodai is full of trees, Solar-ssi. Good.')]),
      R('kazuha', 'one at a time', 2, [M('kazuha', 'One at a time. My grandmother said that. Somewhere she did.')])] });

  // eunchae 3: the seat; no pictures since the bridge, then the one she took of Solar on the way out, "the first one of after"
  ar('eunchae', 3, { slot: 'evening', noFlag: 'dead.eunchae', msgs: [M('eunchae', "i didn't show you yesterday. the first one of after"), M('eunchae', "still not showing you!! but it's good. it's not sad. i checked")],
    reply: [R('eunchae', "when you're ready", 3, [M('eunchae', 'soon!! it has to sit in the roll a bit. pictures need to settle')]),
      R('eunchae', 'is it of me', 2, [M('eunchae', '...maybe. eunchae has no comment')])] });
  // eunchae 5: the drained pool, five seconds of echo, singing into the deep end
  ar('eunchae', 5, { slot: 'after', noFlag: 'dead.eunchae', msgs: [M('eunchae', 'went back to the pool at lunch and clapped once'), M('eunchae', 'one two three four five. still five. it kept us!!')],
    reply: [R('eunchae', 'it kept you too', 3, [M('eunchae', "both of us. five each. that's ten!!")]),
      R('eunchae', "don't go down in the deep end alone", 2, [M('eunchae', "i won't!! i stay on the edge. i'm a feet-over-the-edge person")])] });
  // eunchae 7: nobody at the stove; the albums, and her flash at the platform to check Solar's eyes came back red
  ar('eunchae', 7, { slot: 'evening', noFlag: 'dead.eunchae', msgs: [M('eunchae', '[photo: Solar on the monorail platform, much too close, both eyes red from the flash]'), M('eunchae', 'still red!! i checked again this morning'), M('eunchae', 'your album has a first page now. no peeking')],
    reply: [R('eunchae', 'check me every time', 3, [M('eunchae', 'every time!! even if you blink')]),
      R('eunchae', 'check yourself too', 2, [M('eunchae', 'did it in the bathroom mirror. red. everybody red')])] });
  // eunchae 9: whose song; the departures board from underneath, both red; she's going home
  ar('eunchae', 9, { slot: 'evening', noFlag: 'dead.eunchae', msgs: [M('eunchae', '[photo: the departures board from underneath, and in the corner two sets of eyes, red]'), M('eunchae', 'the first one since. and it came out'), M('eunchae', "i'm going home. i said it to you out loud so now it's true")],
    reply: [R('eunchae', "it's true", 3, [M('eunchae', "it's true!! two of us heard it")]),
      R('eunchae', 'send me that one again', 2, [M('eunchae', 'sent!! twice!! in case')])] });

  // // Dec 13 2026 (Kat's answers) (mrsoka 3 / 5 / 7 stop after 12/21, like 9)
  // mrsoka 3: tin day; the first one Solar made, closed all the way; the room upstairs aired for her
  ar('mrsoka', 3, { noEvents: ['eqx-1221'], slot: 'evening', msgs: [M('mrsoka', 'Good evening, child. The tin is on the step tonight, and yours is in it. I knew it straight away.'), M('mrsoka', 'The room upstairs is aired. It always is.')],
    reply: [R('mrsoka', 'how did you know which one', 1, [M('mrsoka', 'Closed all the way. Nothing in, nothing out. You have careful hands. I could pick them out of a hundred.')]),
      { t: '(Leave it.)', silent: true }] });
  // mrsoka 5: drying the plums in the garden; "you'll stay till the persimmons"
  ar('mrsoka', 5, { noEvents: ['eqx-1221'], slot: 'early', msgs: [M('mrsoka', 'The plums took the sun beautifully, child. Three days and three nights, the way my mother did them.'), M('mrsoka', "The persimmon by the gate has set its fruit. Isn't it early. I'll tell you when they're ready.")],
    reply: [R('mrsoka', "i'll come and turn them", 2, [M('mrsoka', "Good girl. Come while the dew's still on. Dew is good for a thing that's kept.")]),
      { t: '(Leave it.)', silent: true }] });
  // mrsoka 7: new paper on every screen; the four holes from inside the end room gone under it
  ar('mrsoka', 7, { noEvents: ['eqx-1221'], slot: 'evening', msgs: [M('mrsoka', "The new paper is up in every room, child. You'd never know there had been holes."), M('mrsoka', "It's very quiet in the end room now. A room likes to be finished.")],
    reply: [R('mrsoka', 'it looks clean', 1, [M('mrsoka', 'Clean as a new year. Thank you for your hands. They always help.')]),
      { t: '(Leave it.)', silent: true }] });
  // mrsoka 9: the mallet; the kagami mochi for the dorm, for the breaking on the eleventh (Koromaru growled at it)
  ar('mrsoka', 9, { noEvents: ['eqx-1221'], slot: 'evening', msgs: [M('mrsoka', 'Has the mirror been put somewhere high, child? Somewhere the whole house passes.'), M('mrsoka', "Keep it cold so it doesn't crack before the eleventh. And tell the little white dog it's only rice.")],
    reply: [R('mrsoka', "it's where haechan put it", 1, [M('mrsoka', "Then it's where it ought to be. That boy has a good eye for a door.")]),
      { t: '(Leave it.)', silent: true }] });

  // rio-saori 3: next year (if); the list, Saori's nine hours since she stopped going to the drawer, Rio walking her to the bus
  ar('rio-saori', 3, { slot: 'evening', msgs: [M('rio', 'senpai. saori wants me to tell you the list is in a plastic sleeve now'), M('saori', "So it doesn't get rained on. Sorry. It rains here.")], // Dec 13 2026 (Kat's answers) (no June pin)
    reply: [R('rio-saori', 'good. june is wet', 2, [M('saori', 'It is. Thank you. Sorry.')]),
      R('rio-saori', 'did she sleep?', 3, [M('rio', "nine hours again. i checked. i'm the checker"), M('saori', 'She phoned at seven to check. I was asleep. That was the point. Sorry.')])] });
  // rio-saori 5: Rio's last tournament; the rice cake binned through the fence, the warning, 7-5 in the third; "retired"
  ar('rio-saori', 5, { slot: 'after', msgs: [M('rio', 'day one of retirement. 200 serves against the wall at 6am'), M('saori', "That isn't retirement. Sorry. I looked it up."), M('rio', 'retired from TOURNAMENTS. not from the wall')],
    reply: [R('rio-saori', 'you played the whole thing. i saw every point', 3, [M('rio', '...saori has them all written down. you two are the worst. thanks')]),
      R('rio-saori', "i'd have binned it too", 2, [M('rio', 'see. senpai gets it'), M('saori', "I've kept the warning in the scorebook. It's my favorite point. Sorry.")])] });
  // rio-saori 7: the cold beach; Saori's gate dream in Solar's voice, Rio sleeping on her floor, Sapporo's second letter
  ar('rio-saori', 7, { slot: 'late', msgs: [M('rio', 'staying at saoris again. she says hi'), M('saori', 'Hi. Sorry. She checked the latch twice.'), M('rio', 'three times')],
    reply: [R('rio-saori', "if it sounds like me and it's at a window, it isn't me", 3, [M('saori', "I know. I've written it on the list. In pen. Sorry."), M('rio', "she's never used pen on the list. that's how serious")]),
      R('rio-saori', 'what are you writing to sapporo', 2, [M('rio', 'nothing yet. saori counted the days. do not ask her how many'), M('saori', "Sorry. I'm not saying.")])] });
  // rio-saori 9: (posted?); the letter's answer, the last line on the list, the library date stamp staying put since 12/22
  ar('rio-saori', 9, { slot: 'evening', msgs: [M('saori', 'The stamp stayed on the right date again today. Sorry. I keep checking it like a clock.'), M('rio', 'she checks it at lunch AND after school'), M('saori', 'The list is in my bag. I read the last line on the bus.')],
    reply: [R('rio-saori', 'read it to me tomorrow. on the bench', 3, [M('saori', "Out loud. Sorry. I'll be very quiet about it."), M('rio', "she won't. she'll cry. i'm bringing tissues")]),
      R('rio-saori', "good. the date's right", 2, [M('rio', 'finally something in this town stays where you put it')])] });

})();
