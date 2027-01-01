/* Persona 3: Equinox · imported-ending echoes (Nov 27 2026; Kat: the Solstice ending you loaded should keep surfacing, "not
   just the opening", in the people who were there and in what Solar remembers). Data only. Loads after haechan-presence.js,
   before core.js (femc-equinox-game.html). It adds, never replaces:
     1. Texts from the people who were in that epilogue (their 1:1 threads, `sisters`, `girls`, the parents' threads), a
        steady trickle from mid-April to the last weeks, thicker in April and May.
     2. Everyday-life moments (window.FEMC_GAME_DAILY_LIFE; core.js dailyFits): Solar alone, or with one of them, a memory
        or a habit from that world surfacing. `label: 'A memory'`. Each has a window (after / until) and plays once.
   Gating: the import flags as prologue.js reads them (title.js / config.js set them once, on a new game):
     eqx-from-<world> (runners, strangers, hoax, stay, true) for anything that fits every route of that world, and
     eqx-from-<world>-<route> (runners haechan / minji / cover; strangers haechan / jungwon / family; hoax jungwon / jihoon /
     council; stay akihiko / shinjiro / sees) for the route's own. A fresh start (eqx-from-none, or no flag) gets none of
     the world sections; since Dec 23 2026 it has its own at the end ("A fresh start"). Haechan is left alone (his own nods are in haechan-presence.js).
   Rules kept: private register only (in front of people who weren't there, it shows as habit); nothing changes a plot, an ask,
   a route, a tally or who lives; nothing decides how the year ends. Who can die never writes, or is spoken of as here, after
   their night (Shinjiro 10/23, Aigis 11/22, Cherry / Chaewon / Sakura / Kazuha / Eunchae / Mark 1/20, Junpei 2/18): those
   items are dated before it or carry noFlag / noFlags 'dead.<id>'. The mothers are gone 9/23 → 11/23: no mother speaks or is
   spoken of as at home in that window. People arrive when their links do (girls 6/27, Mark 7/1, the parents 8/26).
   Dark Hour red; no earthquake; choice options: plain text = Solar speaks, (parentheses) = she acts.
   True to the epilogues: Runners (Syracuse in December: the Alpha Phi house and Hanni and Hyein's room, Studio 4B, the
   eSports lab and Regionals 12/6-7, the first snow, the Language Arts rooftop on 12/20, Archbold Gym's last final; then the
   Lee apartment in Manhattan, the roof terrace, the kitchen's second shelf, Marco in the lobby, New Year's Eve; Dad's two-
   minute call, Mom's Sunday at ten); strangers (Incheon, February-March 2013: the Lee house kitchen "ten people and a bucket
   of fish", the seventh stair, the garden step, Daeboreum's nuts, the studio girls in Songdo, karaoke room six, the yellow
   dust masks, the tide on the mudflats); HOAX (Hanlim in winter: home and Nana, Yeobo, the party 12/29, tteokguk on 1/1, the
   library, the council room, the hearing and the gym at midnight); Stay (this dorm, 3/24 → 4/6: the rooms, hanami at Seaside
   Park, the Sunday rota, Chagall, Hagakure, the platform, the roof); true (Syracuse, Incheon and Hanlim, one day each, and
   none of them).
   [INVENTED — confirm]: Hyein's sketchbook page of the holiday-party dress; Minji's frame count kept on a sticky note; Hanni's
   "emergency vacation" joke still running; Jaehyun's gym-tape habit; Marco's holiday card; the girls cracking nuts on a
   Wednesday out of season; Yunjin's karaoke score from room six; Jungwon's brush and the one sheet of 近 he keeps in a book;
   Jihoon's leftover party wristband; the council's ledger habit in Jungwon's notebook; Mitsuru's copy of the Sunday rota;
   Junpei's room-keeping chart; Ken's hanami photo; Akihiko keeping the roof railing's paint chip; Shinjiro's spoon drills;
   Aigis's thirty-day gap (true) as a page she keeps blank on purpose. */
(function () {
  'use strict';
  const TX = window.FEMC_GAME_TEXTS;
  const DL = (window.FEMC_GAME_DAILY_LIFE ||= []);
  if (!TX) return;

  const LATER = ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark'];
  // a message: [from, text]; a reply: [what Solar writes, link | null, notes, [[from, text], ...]]
  const msgs = list => list.map(([from, t]) => ({ from, t }));
  const rep = list => list.map(([t, link, notes, then]) => {
    if (t === null) return { t: '(Leave it on read.)', silent: true };
    const r = { t, then: msgs(then || []) };
    if (link) { r.link = link; r.notes = notes; }
    return r;
  });
  const text = (id, thread, date, flag, m, r, more) => TX.texts.push({ id, thread, date, flag, msgs: msgs(m), reply: rep(r), ...more });
  // A memory: an everyday-life moment (plays once, in its window, before that slot's own screen).
  const memory = (id, flag, after, until, slot, place, bg, scene, more) => DL.push({ id, slot, after, until, flags: [].concat(flag),
    label: 'A memory', place, time: slot === 'early' ? 'Morning' : slot === 'late' ? 'Late' : 'Evening', bg, music: 'tender', scene, ...more });
  const ROOM_D = 'solar-dormroom-day', ROOM_N = 'solar-dormroom-night', LOUNGE = 'iwatodaidorm-livingroom', ROOF = 'iwatodaidorm-roof-night',
    STREET = 'eqx-iwatodai-dorm-street-dusk', HALL = 'iwatodaidorm-hallway';

  /* ══ Runners (every route) ══ */
  const RUN = 'eqx-from-runners';
  text('eqie-r-0418', 'sisters', '4/18', RUN,
    [['hanni', 'house meeting'], ['hanni', "agenda item one. sol has been back for TEN DAYS and nobody has done the welcome-back thing"], ['hyein', 'we did the welcome-back thing in december'], ['hanni', "that was the old house. this is a new house. new house new welcome"]],
    [["you don't have to", 'hanni', 2, [['hanni', "i know i don't have to. that's what makes it a welcome"]]],
     ['is there cake', 'hanni', 2, [['hyein', 'there is ALWAYS cake'], ['hanni', "there's going to be cake"]]]]);
  memory('eqie-r-snow', RUN, '5/8', '5/25', 'early', 'Iwatodai Dorm · Her Room', ROOM_D, [
    { n: "She woke up cold, and for one whole second she was sure of it: the radiator in her room at the Alpha Phi house had died again, the way it did every third night, and in a minute Hyein was going to knock with two mugs and say the word *boiler* like it was a person who'd wronged her." },
    { n: "Then the window. Iwatodai, in May, the sky pale and warm, a bird on the wire arguing with another bird. No snow anywhere, and nobody coming up the stairs with mugs." },
    { n: "She lay there and let the house she'd woken up in go, room by room, the way you let a dream go, the stairs and the landing and the girls' door with the light under it. It took a while.{|} It didn't all go." }
  ]);
  text('eqie-r-0606', 'hyein', '6/6', RUN,
    [['hyein', "i found the sketch"], ['hyein', 'the holiday party one. the dress. i drew it the night before and then you wore it and then you were gone and i never finished the page'], ['hyein', "i'm finishing the page"]],
    [['send it when it’s done', 'hyein', 3, [['hyein', "you'll be the first. you're always the first. it's your dress"]]],
     ['you can make me a new one', 'hyein', 2, [['hyein', "a NEW one. for THIS world. oh no. oh i'm going to be up all night"]]]]);
  text('eqie-r-0713', 'minji', '7/13', RUN,
    [['minji', 'someone in the computer club here plays'], ['minji', "i watched one round over his shoulder. support main. he's fine. he's not you"], ['minji', "i didn't tell him you went to regionals. i wanted to. i kept the clip to myself"]],
    [['which clip', 'minji', 2, [['minji', 'day two. the last round. you know the one']]],
     ['we should play', 'minji', 3, [['minji', "here? on what. a school computer from before smartphones"], ['minji', "...yes. obviously yes"]]]]);
  text('eqie-r-0830', 'jaehyun', '8/30', RUN,
    [['jaehyun', "Dad called you for two minutes. I timed it."], ['jaehyun', "Same as December. He doesn't know how to make it longer. I'm working on it."]],
    [['two minutes is a lot for him', 'jaehyun', 3, [['jaehyun', "I know. I'm still working on it."]]],
     ['you timed it?', 'jaehyun', 2, [['jaehyun', 'I time everything. You know that. Film room habit.']]]]);
  memory('eqie-r-marshall', RUN, '10/4', '10/22', 'evening', 'Iwatodai · The Dorm Street', STREET, [
    { n: "A café on the strip had started doing something with cinnamon, and the smell came out onto the street at five o'clock, and Solar stopped dead on the pavement with her bag on her shoulder." },
    { n: "Marshall Street. December. The café with the steamed-up window and the table by the radiator, a Sunday, somebody across from her stealing the foam off her cup with a spoon. It came up whole, the way smells do, before she'd decided whether to let it." },
    { n: "She went in. It was the wrong café, in the wrong country, in the wrong year, and the cinnamon was nearly right. She sat by the window anyway and drank it slowly, and let it be nearly right." }
  ]);
  text('eqie-r-1201', 'sisters', '12/1', RUN,
    [['hanni', 'do you know what today is'], ['hanni', "a year ago today you walked back into the house. we made you sit in our room and nobody let you leave"], ['hyein', 'i cried. i want that on record. i cried and then i ate all the chips']],
    [['i remember. you were both on the floor', 'hanni', 3, [['hanni', 'we were on the floor because YOU were on the bed. it was strategy'], ['hyein', 'it was not strategy']]],
     ['come over. same rules', 'hanni', 3, [['hanni', 'nobody leaves'], ['hyein', 'nobody leaves']]]]);
  memory('eqie-r-twelve', RUN, '12/14', '12/24', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "At midnight, lying awake, she caught herself counting. {_One, two, three._} The bells of a clock that wasn't in the room, the twelve strokes she'd counted on a rooftop in the snow in December.", sfx: 'bong' },
    { n: "She got to seven and made herself stop. It didn't help. The rest of the count went on by itself in her chest, eight, nine, ten, slower and slower, and at twelve nothing happened at all, and she was still here, in a dorm in Iwatodai with the heating ticking." },
    { n: "She said it out loud, very quietly, to the ceiling, because nobody was there to hear it. {.*Still here.*.} It sounded smaller than she'd meant." }
  ]);
  text('eqie-r-0130', 'minji', '1/30', RUN,
    [['minji', "i still keep the count on a sticky note. on my mirror"], ['minji', "fourteen thousand two hundred and six. i don't know why. it's not a sad number anymore. it's just the number"]],
    [['what changed', 'minji', 3, [['minji', "you're in more frames now. i stopped counting those"]]],
     ['keep it up', 'minji', 2, [['minji', "i was going to. i just wanted permission"]]]]);
  text('eqie-r-0222', 'hyein', '2/22', RUN,
    [['hyein', 'remember the porch. the day we all left for break. the car'], ['hyein', "everybody saying see you in january like it was a normal thing to say"], ['hyein', "nobody's saying it now. i keep waiting for someone to say a month"]],
    [['see you in a month', 'hyein', 3, [['hyein', "...okay. okay. i'm holding you to that. i'm holding you to things now"]]],
     ['i know', 'hyein', 2, [['hyein', "i know you know. that's the worst part"]]]]);

  /* ── Runners · Haechan (the others who watched him hold on) ── */
  const RH = 'eqx-from-runners-haechan';
  text('eqie-rh-0425', 'hyein', '4/25', RH,
    [['hyein', 'i was still saying no'], ['hyein', "on new year's. at midnight. i had my arms up, i was CHEERING, and then somebody saw and i just started saying no"], ['hyein', "i think i'm still saying it. like it's stuck"]],
    [["you can stop now. i'm here", 'hyein', 3, [['hyein', "i'll stop when i'm sure. give me till summer"]]],
     ['you made the dumplings first', 'hyein', 2, [['hyein', 'they were SO ugly. haechan folded his like he was mad at them']]]]);
  memory('eqie-rh-terrace', RH, '6/14', '6/30', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "The roof, at night, in the warm. She'd come up for the air and found that her body had chosen the corner on its own: the corner where the railing met the water tank, out of the wind, the way the roof terrace on the Lee building had a corner out of the wind." },
    { n: "The only room she'd liked, in that apartment. The planters and the heaters and the glass rail, the park lying dark underneath, the sound of the city coming up like the sea. And the last place she'd stood in that world, with the sky going off in every direction and his hands round hers." },
    { n: "Here there was no city sound, only the bay and a train a long way off, and nobody beside her. She stayed in the corner anyway. You keep the corners. It's how you know where you've been." }
  ]);
  text('eqie-rh-1014', 'hanni', '10/14', RH,
    [['hanni', "can i say something and you don't make it weird"], ['hanni', 'on the terrace. at the end. i saw his face. i have never seen anybody hold on like that. not to anything'], ['hanni', "that's all. i just think about it sometimes. when i see you two in the kitchen"]],
    [["i think about it too", 'hanni', 3, [['hanni', "good. okay. that's enough feelings for a thursday"]]], // Dec 13 2026 (review) (10/14/2010 is a Thursday)
     ["it's not weird", 'hanni', 2, [['hanni', "it's a LITTLE weird. it's fine"]]]]);
  memory('eqie-rh-fireworks', RH, '12/27', '12/30', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "The week between Christmas and New Year had the same light as last year's, low and gold and brief, and her hands kept finding things to hold. A mug. The edge of the desk. The hem of her sleeve." },
    { n: "Last year, at the end of this week, she had watched fireworks through her own hands. Gold and green, coming apart over Fifth Avenue, and her fingers going thin as paper in front of them, and his hands closed round hers so hard it hurt, and him saying *every universe* like a man swearing on something." },
    { n: "She held her hand up to the lamp now. {_Solid._} The light didn't come through. She held it there until her arm got tired, which was a stupid thing to do, and she did it anyway." }
  ]);

  /* ── Runners · Minji (the camera, the cut, the thread) ── */
  const RM = 'eqx-from-runners-minji';
  text('eqie-rm-0419', 'minji', '4/19', RM,
    [['minji', 'i brought the footage'], ['minji', "i know. i know. but i couldn't leave it in a drawer in a world i might not get back to"], ['minji', "i'm not going to show you. i just want you to know it's here. in my bag. with me"]],
    [["i don't need to see it", 'minji', 3, [['minji', "good. i don't need to show you. we're both very mature"]]],
     ['show me someday', 'minji', 3, [['minji', 'someday. when the last frame has you in it']]]]);
  memory('eqie-rm-redlight', RM, '5/14', '5/31', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "The charger on her desk had a little red light on it, and she lay with her cheek on the pillow and watched it." },
    { n: "It wasn't a camera. She knew that. It didn't stop her. The last thing she'd seen in that world was a little red light just like it, steady, on the front of Minji's camera, still running when everybody else had looked away, because filming was the only way Minji knew how to hold on." },
    { n: "She turned onto her back. The light stayed on in the corner of her eye, patient, recording nothing. She found she didn't want to turn it off." }
  ]);
  text('eqie-rm-0709', 'minji', '7/9', RM,
    [['minji', 'i looked at the thread again. the gold one. after the cut'], ['minji', "it goes up out of the top of every frame. i thought i was seeing things. i'm a film person. i don't see things, i check things"], ['minji', "it's real. i checked. i don't know what to do with that"]],
    [["you don't have to do anything with it", 'minji', 3, [['minji', 'i know. i want to, though. i want to frame it']]],
     ['it got me here', 'minji', 3, [['minji', '...okay. then i love it. weird gold thread. thank you']]]]);
  text('eqie-rm-1105', 'minji', '11/8', RM, // Dec 13 2026 (Kat's answers) (11/5 is the Kyoto trip; id kept for saves)
    [['minji', "i shot the dorm window tonight. the light in your room"], ['minji', "same angle as the alpha phi stairs. the window at the top. i didn't plan it"], ['minji', "i think my hands have a shot list i don't know about"]],
    [['send it', 'minji', 2, [['minji', "no. it's mine. you can have the next one"]]],
     ["i'll wave next time", 'minji', 3, [['minji', 'please do. i want one where you know']]]]);
  memory('eqie-rm-frames', RM, '2/6', '2/20', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "Minji was on the lounge floor with her laptop, cutting something, and she'd turned the screen so it faced the wall, which was how Solar knew it was something of hers." },
    { s: 'minji', f: 'neutral', t: "It's not the footage. Don't look like that. It's this year. I've been shooting this year." },
    { n: "Solar sat down on the floor beside her, on the other side of the screen, and didn't look. They listened to the scrub of the timeline going back and forth." },
    { s: 'minji', f: 'neutral', t: "Last time, the last frame was you not being there. This time I want the last frame to be you deciding something. I don't care what. {_Just you, deciding._}" },
    { s: 'minji', f: 'sad', t: "...That's the whole note. I'll let you know when I've cut it." }
  ]);

  /* ── Runners · the cover (Hanni and Hyein had her first) ── */
  const RC = 'eqx-from-runners-cover';
  text('eqie-rc-0415', 'sisters', '4/15', RC,
    [['hanni', 'we held on'], ['hanni', "i keep saying it in my head. we held on. we did the thing. we held on so hard"], ['hyein', 'nobody said holding on would take us WITH you'], ['hyein', "not complaining. just. noting it. for the minutes"]],
    [['you were the first ones', 'hanni', 3, [['hanni', "i KNOW. i was first by like a second. hyein was second"], ['hyein', 'i was ALSO first']]],
     ['(Send three hearts.)', 'hyein', 2, [['hyein', "three. one for each of us. that's correct"]]]]);
  memory('eqie-rc-vacation', RC, '5/10', '5/27', 'evening', 'Iwatodai Dorm · Hallway', HALL, [
    { n: "Hanni passed her in the hallway with an armful of towels and said, without stopping, *Emergency vacation,* and Hyein, from inside the bathroom, called back, *Again?*, and both of them laughed, and Solar stood there holding the wall." },
    { n: "The emergency vacation. The cover story Hanni had handed the house in December, at the Alpha Phi kitchen island, to Danielle and her spreadsheet and anybody else who asked where Solar had been for five days. Hyein had kept it going in the other ear. Two voices, finishing each other's lies." },
    { n: "It was a joke now. A thing you said in a hallway. She went and stood outside the bathroom door until Hyein came out, and hugged her, and Hyein, with toothpaste on her chin, let her, and didn't ask what it was for." }
  ]);
  text('eqie-rc-0810', 'hanni', '8/10', RC,
    [['hanni', "real question. are you still on vacation"], ['hanni', "like. emotionally. from us. because we're right here and you're doing the thing where you're nice to everyone and tired"]],
    [["i'm back. i'm tired", 'hanni', 3, [['hanni', "okay. tired we can do. come lie on our floor"]]],
     ["you'd know", 'hanni', 2, [['hanni', "i WOULD know. i'm the one who wrote the cover"]]]]);
  text('eqie-rc-1118', 'hyein', '11/18', RC,
    [['hyein', "i keep thinking about your hand. at the end. hanni had one and i had the other"], ['hyein', 'and then we had nothing and we were still holding it. like the shape of it'], ['hyein', 'i made a glove pattern from it. is that insane. it fits you'], ['hyein', "don't answer that"]],
    [['(Send a picture of your hand.)', 'hyein', 3, [['hyein', 'SEE. it fits. i knew it would']]],
     ["it's not insane", 'hyein', 2, [['hyein', "it's a little insane. i'm making two"]]]]);
  memory('eqie-rc-floor', RC, '2/1', '2/16', 'late', "Iwatodai Dorm · Hanni and Hyein's Room", 'iwatodaidorm-hallway', [
    { n: "Somewhere past midnight she found herself outside the sisters' door with her pillow, the way she'd stood outside it at the Alpha Phi house, and before she could knock the door opened, and Hanni was already moving over.", sfx: 'door-open' },
    { s: 'hanni', f: 'neutral', t: "Floor's free. Hyein kicks. You know the rules." },
    { n: "She lay down between them on the rug with a blanket somebody had already pulled off a bed for her. Nobody said anything. After a while Hyein's hand came across in the dark and found hers and held it, not hard, and a minute later Hanni's found the other.", sfx: 'cloth' },
    { n: "They'd done this before, in another house, in another world, when it hadn't been enough. She lay with both her hands taken and listened to them fall asleep one at a time, and thought: it was something, though. {.It was the first thing..}" }
  ]);

  /* ══ strangers (every route) ══ */
  const STR = 'eqx-from-strangers';
  text('eqie-s-0417', 'jungwon', '4/17', STR,
    [['jungwon', 'The guesthouse kitchen does not have a bucket.'], ['jungwon', "I asked. I don't know why I asked. I wanted to know if ten people could fit round a table here."], ['jungwon', 'They could. The fish would be a problem.']],
    [['you remember the fish', 'jungwon', 3, [['jungwon', 'I remember everyone pretending not to look at me while they gutted it.']]],
     ['we could buy a bucket', 'jungwon', 2, [['jungwon', "...I'll find out where."]]]]);
  memory('eqie-s-dust', STR, '4/22', '5/9', 'early', 'Iwatodai Dorm · Her Room', ROOM_D, [
    { n: "The morning came in yellow. A haze over the bay, the sun a pale coin through it, the weather girl on the lounge television saying *kōsa*, yellow sand, from the mainland, and to close the windows." },
    { n: "Incheon, in March. The yellow dust coming over the water, and the Lee house handing out masks at the kitchen door like they were handing out lunch, and Eomma tying hers for her at the back because she'd done it wrong." },
    { n: "There were masks in the dorm's first-aid box. She took one, and tied it herself, properly, the way she'd been shown, and stood at the kitchen counter for a second with her hands still at the back of her head, as if somebody might be about to check.", sfx: 'cloth' }
  ]);
  text('eqie-s-0520', 'yunjin', '5/20', STR,
    [['yunjin', "do you still have the score"], ['yunjin', 'room six. you got a ninety-eight on a trot song and everybody screamed'], ['yunjin', "i want a rematch. this world has karaoke. i checked. it's on the strip"]],
    [['ninety-eight stands', 'yunjin', 2, [['yunjin', 'records are made to be humbled']]],
     ['saturday', 'yunjin', 3, [['yunjin', "saturday. bring the girls when they get here. i'll warm up the room"]]]]);
  memory('eqie-s-stair', STR, '6/16', '7/4', 'late', 'Iwatodai Dorm · Stairs', HALL, [
    { n: "Halfway up the dorm stairs, in the dark, her foot went down carefully on the seventh step, the way you put your foot down on a step that creaks so that nobody upstairs knows you've come in late.", sfx: 'steps-concrete' },
    { n: "{_It didn't creak._} It was concrete. The dorm stairs had never creaked in their life." },
    { n: "But in the house in Incheon the seventh stair creaked, and everyone who lived there knew it, and stepped over it or onto its edge, and the light at the top was always left on for whoever was still out. Her body hadn't caught up. Her body was still coming home to that house, a stair at a time." }
  ]);
  text('eqie-s-0705', 'girls', '7/5', STR,
    [['chaewon', 'it is a monday and kazuha has found nuts'], ['kazuha', "they're walnuts. you crack one with your teeth and say it, the thing, and the year can't hurt you"], ['sakura', "that's daeboreum. it's july"], ['kazuha', "the year doesn't know what month it is. we're in a well"]], // Dec 13 2026 (review) (7/5/2010 is a Monday)
    [['crack one for me', null, 0, [['kazuha', 'done. you are protected until february'], ['eunchae', 'she did it with her BACK teeth. legend']]],
     ["i'm selling you my heat", null, 0, [['chaewon', 'NO. you have to say it before anyone says your name'], ['sakura', 'solar'], ['chaewon', "too late. it's mine now. i'm so hot"]]]],
    { noFlag: LATER });
  text('eqie-s-0916', 'jungwon', '9/16', STR,
    [['jungwon', "I've been sleeping with the window open."], ['jungwon', 'In that house the harbor came in at night. You could hear the tide turn. I keep waiting to hear it turn here.'], ['jungwon', "It doesn't. The bay here only goes in and out. It doesn't turn."]],
    [["it'll turn", 'jungwon', 3, [['jungwon', '...You say that like you know.'], ['jungwon', "I'll leave the window open."]]],
     ['come sit on the roof', 'jungwon', 2, [['jungwon', 'Five minutes.']]]]);
  memory('eqie-s-kitchen', STR, '11/1', '11/20', 'evening', 'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen', [
    { n: "Somebody had left a pot on the stove with the lid rattling, and she turned it down without thinking, and then stood there with her hand on the knob.", sfx: 'pot' },
    { n: "In the Lee house kitchen there had always been a pot on the stove with the lid rattling. Mrs. Bang's, or her mother's, or somebody's soup that somebody was supposed to be watching. Ten people and a bucket of fish. Everybody talking over everybody, and a seat at the end of the table that was hers before she'd even sat in it." },
    { n: "The dorm kitchen was quiet. The pot ticked as it settled. She found a bowl, and filled it, and left it on the counter with a note, *eat this*, for whoever had forgotten it, the way it was done in that house." }
  ]);
  text('eqie-s-0115', 'yunjin', '1/15', STR,
    [['yunjin', "the songdo café. the one with the bad chairs"], ['yunjin', "i keep almost texting the group a time to meet there. like we'd all just go"], ['yunjin', "i'm telling you instead. you're the only one who'd know which chairs"]],
    [['the ones that wobble', 'yunjin', 3, [['yunjin', 'THE ONES THAT WOBBLE. thank you. i was starting to think i made them up']]],
     ['we can find bad chairs here', 'yunjin', 2, [['yunjin', "a quest. i'm in"]]]]);
  memory('eqie-s-tide', STR, '2/10', '2/24', 'early', 'Port Island · Seaside Park', 'port-island-seaside-park-sunset', [
    { n: "On the way to school the bay was out, a long way out, further than she'd seen it go, the mud shining between the posts of the pier." },
    { n: "The mudflats at Incheon. The tide going out so far it looked like the sea had changed its mind, and coming back in over the flats faster than a person could walk, and everybody who'd grown up there knowing exactly how long you had." },
    { n: "She stood at the railing longer than she had. The water here came back slowly, politely, the way water does in a bay. She waited to see it turn. She was late for homeroom." }
  ]);

  /* ── strangers · Haechan (Jungwon's right hand still aches) ── */
  const SH = 'eqx-from-strangers-haechan';
  text('eqie-sh-0421', 'jungwon', '4/21', SH,
    [['jungwon', 'My right hand still aches.'], ['jungwon', "Not badly. In the mornings. The doctor here says there's nothing wrong with it."], ['jungwon', "I didn't tell her what I'd been holding."]],
    [["you held on too", 'jungwon', 3, [['jungwon', '...Yes. The wrong side of the rope. I know.'], ['jungwon', "I'd do it again. That's the part that aches."]]],
     ['let me see it', 'jungwon', 3, [['jungwon', "After class. It's only a hand."]]]]);
  memory('eqie-sh-left', SH, '6/1', '6/20', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "She fell asleep with her left hand curled, and woke an hour later still holding it shut, and couldn't think why until she was half awake." },
    { n: "The tide had stopped. That was the last thing, on the mudflats. The whole gray harbor holding its breath with the water halfway up, and his left hand, the one he'd kept for her all those weeks, closed on hers." },
    { n: "She opened her hand on the pillow and looked at it in the dark. {.Nothing in it..} She closed it again anyway and went back to sleep like that." }
  ]);
  text('eqie-sh-1102', 'jungwon', '11/2', SH,
    [['jungwon', "I watched you two cross the courtyard today."], ['jungwon', 'He walks on your left. He did that in Incheon too. I used to think it was so he could keep his right free.'], ['jungwon', "I don't think that anymore."]],
    [['what do you think', 'jungwon', 3, [['jungwon', 'That the left one was always yours.'], ['jungwon', "Good night, Solar."]]],
     ['(Send a moon.)', 'jungwon', 2, [['jungwon', '...Good night.']]]]);

  /* ── strangers · Jungwon (near) ── */
  const SJ = 'eqx-from-strangers-jungwon';
  text('eqie-sj-0416', 'jungwon', '4/16', SJ,
    [['jungwon', 'I found a brush shop on the strip.'], ['jungwon', "I bought one. I haven't written anything with it yet. I keep thinking I'll write the same character and it won't be true here."], ['jungwon', "It's still true here. I'm going to write it anyway."]],
    [['write it', 'jungwon', 3, [['jungwon', '近.'], ['jungwon', "There. I'll keep the sheet in a book."]]],
     ['which character', 'jungwon', 3, [['jungwon', 'You know which one.']]]]);
  memory('eqie-sj-watch', SJ, '5/16', '6/2', 'evening', 'Iwatodai · The Dorm Street', STREET, [
    { n: "Jungwon walked her as far as the gate and checked his watch at it, the way he always did, and she heard it ticking from where she stood.", sfx: 'tick' },
    { n: "It had stopped, at the end. In Incheon. His watch had stopped the second she'd started to go, and that was the last thing she'd known of him there: {.*near*.}, written in his careful hand, and his time standing still." },
    { n: "It ticked now. He looked up and caught her listening to it and, after a second, held his wrist out to her, so she could hear it better. He didn't say anything. He didn't have to." }
  ]);
  text('eqie-sj-0907', 'jungwon', '9/7', SJ,
    [['jungwon', "My father's people would say I've wasted a year."], ['jungwon', 'I keep the character in a book by my bed. Near. I read it before I sleep like a schoolboy.'], ['jungwon', "I don't think it's been wasted."]],
    [["it hasn't", 'jungwon', 3, [['jungwon', 'Thank you. I needed someone else to say it.']]],
     ["you're allowed to be a schoolboy", 'jungwon', 2, [['jungwon', 'I am a schoolboy. That is the problem.']]]]);
  text('eqie-sj-0125', 'jungwon', '1/25', SJ,
    [['jungwon', 'In Incheon I said near and meant across the water.'], ['jungwon', "Here I mean down the river street and up the hill. Ten minutes. It's much harder. I can almost hear you."]], // Dec 13 2026 (Kat's answers) (he lives at the guesthouse, not next door: distance, not a wall)
    [['what can you hear', 'jungwon', 3, [['jungwon', "Nothing. That's the hard part. I listen anyway, at two, for you turning over."], ['jungwon', "The guesthouse is very quiet. I've decided it's the hill's fault."]]],
     ["near's good", 'jungwon', 2, [['jungwon', 'Near is very good.']]]]);

  /* ── strangers · family (the light left on, the seventh stair) ── */
  const SF = 'eqx-from-strangers-family';
  memory('eqie-sf-light', SF, '4/14', '4/30', 'late', 'Iwatodai Dorm · Hallway', HALL, [
    { n: "She came up late from the lounge and found she'd left the hall light on for nobody. She'd done it on purpose. She hadn't known she was doing it.", sfx: 'switch' },
    { n: "In the Lee house the light at the top of the stairs was always left on, so that whoever came home last would know somebody had waited. Her father's light. He'd never said so. He'd just never once turned it off." },
    { n: "Mitsuru came up five minutes after, and paused at the switch, and looked down the hall at Solar's door, and left it on. Solar heard her not turn it off. It was enough to sleep on." }
  ]);
  text('eqie-sf-0612', 'yunjin', '6/12', SF,
    [['yunjin', "your mom's hwatu cards. the ones with the bent crane"], ['yunjin', "i found a deck at the station kiosk. the crane's not bent. it's wrong. i bought it anyway"], ['yunjin', 'thursdays?']],
    [['thursdays', 'yunjin', 3, [['yunjin', "thursdays. i'll bend the crane myself"]]],
     ['she cheated, you know', 'yunjin', 2, [['yunjin', 'EVERYONE knows. it was part of the game']]]]);
  text('eqie-sf-0828', 'leehouse', '8/28', SF,
    [['taesang-strangers', '.'], ['taesang-strangers', 'Is the light on.']],
    [['it’s on, appa', 'parents-strangers', 3, [['taesang-strangers', 'Good.'], ['miyeon-strangers', 'He has asked me four times. He wanted to ask you.']]],
     ['(Send a photo of the hall light.)', 'parents-strangers', 3, [['taesang-strangers', '.'], ['miyeon-strangers', 'That one was a happy one.']]]]);
  memory('eqie-sf-baduk', SF, '12/1', '12/18', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "There was a go board in the lounge cupboard, behind the games nobody played, and she took it out and set the stones in their bowls and sat looking at the empty grid.", sfx: 'tap' },
    { n: "Her father had taught her on a board like this, in Incheon, in the evenings, without speaking, moving her hand to the right point and taking it away again. She had been terrible. He had never once let her win, and never once looked like he minded that she lost." },
    { n: "She put a black stone on the star point, where he always started. Then she sat with her hands in her lap the way he did, and waited for the other side to answer; and the lounge door opened, and Taejoon came in in his slippers, and looked at the board, and sat down opposite her without a word, and put a white stone down exactly where it would hurt most. She was still terrible. He still didn't let her win, and still didn't look like he minded that she lost.", sfx: 'door-open' } // Dec 13 2026 (Kat's answers) (he lives in the dorm from 10/26: he sits down opposite)
  ]);
  text('eqie-sf-0219', 'leehouse', '2/19', SF,
    [['miyeon-strangers', 'Your father found the seventh stair here.'], ['miyeon-strangers', "There isn't one. The dorm is concrete. He has decided it's the one by the vending machine and steps over it."], ['taesang-strangers', '.']],
    [["that's the one", 'parents-strangers', 3, [['taesang-strangers', 'Yes.'], ['miyeon-strangers', 'Do not encourage him.']]],
     ['i step over it too', 'parents-strangers', 3, [['miyeon-strangers', '...Of course you do. You are his daughter.']]]]);

  /* ══ HOAX (every route) ══ */
  const HOX = 'eqx-from-hoax';
  text('eqie-h-0420', 'jihoon', '4/20', HOX,
    [['jihoon', "yeobo's would never survive this town"], ['jihoon', "there's no café here that lets you sit for six hours with one drink and a fight about a forum"], ['jihoon', 'i checked three. they all brought the bill']],
    [['we were the worst customers', 'jihoon', 2, [['jihoon', 'we were the BEST customers. we were their entire personality']]],
     ['find a fourth', 'jihoon', 3, [['jihoon', 'on it. if it has the right chairs i am moving in']]]]);
  memory('eqie-h-nana', HOX, '5/5', '5/24', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "Koromaru came and lay across her feet while she did her homework, heavy and warm, and sighed the sigh of a dog who has made his decision about where he lives now." },
    { n: "Nana used to do that. At home, in Hanlim, in the winter. The big soft weight of him on her feet under the desk, and the way he'd lie on the side of the bed that wasn't hers and look at her like it was obviously his side, and the antlers somebody had put on him for Christmas that he'd worn with total dignity." },
    { n: "She put her hand down and found Koromaru's ear. He leaned into it. *Good boy,* she said, and wasn't sure, for a second, which one of them she'd said it to." }
  ]);
  text('eqie-h-0627', 'jungwon', '6/27', HOX,
    [['jungwon', 'The council room here is a storage cupboard.'], ['jungwon', "There's no council. Nobody's elected anybody. There are no motions."], ['jungwon', "I don't know what to do with my afternoons. I've started a ledger of the guesthouse's tea."]],
    [['a ledger', 'jungwon', 2, [['jungwon', "It's very thorough. We're low on barley."]]],
     ['run for something', 'jungwon', 3, [['jungwon', "There's nothing to run for."], ['jungwon', "...I'll find something."]]]]);
  text('eqie-h-0912', 'kims', '9/12', HOX,
    [['kim-dad', 'At home, Nana slept by your door. He has found the same door here.'], ['kim-dad', "Every night. On the side that isn't yours."], ['kim-mom', 'He has never once in his life been told which side is whose. He just knows.']], // Dec 29 2026 (Kat): bring nana (he is at the dorm from 8/28, across her door)
    [['he always knew', 'parents-hoax', 3, [['kim-dad', 'Yes.']]],
     ['(Send a photo of him and Koromaru.)', 'parents-hoax', 2, [['kim-mom', 'Oh, he has a friend.'], ['kim-dad', 'Nana is pretending not to like him. Good. It builds character.']]]]);
  memory('eqie-h-tteokguk', HOX, '1/1', '1/8', 'early', // Dec 13 2026 (Kat's answers) (not before the new year)
    'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen', [
    { n: "In the first week of the new year she stood in the dorm kitchen trying to remember how many slices of rice cake went into a bowl, and couldn't, and realized she'd never had to." }, // Dec 13 2026 (Kat's answers) (American spelling) · (the first week: the window opens 1/1)
    { n: "Tteokguk at home in Hanlim. Her mother's, on New Year's morning, the soup clear and the rice cakes cut on the diagonal like coins, and her mother telling her, every year, that you weren't a year older until you'd finished the bowl. She'd eaten it slowly on purpose." },
    { n: "She made it anyway, badly, too many slices. She ate the whole bowl. It didn't taste right. She was a year older,{|} and it counted." }
  ]);
  text('eqie-h-0112', 'jihoon', '1/12', HOX,
    [['jihoon', 'one year ago tonight i was in a gym at midnight'], ['jihoon', "don't ask which version. all of them. i was in the gym in all of them"], ['jihoon', 'there was a lot of folding chairs and feelings']],
    [['you put the chairs away', 'jihoon', 3, [['jihoon', "I PUT THE CHAIRS AWAY. nobody remembers that. i stacked forty chairs while everyone cried"]]],
     ['i remember the lights', 'jihoon', 3, [['jihoon', 'yeah. me too']]]]);

  /* ── HOAX · Jungwon (he came) ── */
  const HJ = 'eqx-from-hoax-jungwon';
  text('eqie-hj-0423', 'jungwon', '4/23', HJ,
    [['jungwon', "At the end I said your name through it. The bleed. I didn't know if you'd hear it."], ['jungwon', 'You looked up. I saw you look up.'], ['jungwon', "I haven't asked you if you heard it. I'm asking now."]],
    [['i heard it', 'jungwon', 3, [['jungwon', '...Thank you.'], ['jungwon', "I've been saying it to myself every night like it was a test I'd failed."]]],
     ['say it again', 'jungwon', 3, [['jungwon', 'Solar.'], ['jungwon', 'There. Now you can stop wondering too.']]]]);
  memory('eqie-hj-door', HJ, '6/22', '7/10', 'evening', 'Iwatodai Dorm · Front Door', 'iwatodaidorm-livingroom', [
    { n: "The dorm doorbell went, once, and she was at the door before anyone else could move, and it was Jungwon, with a bag of oranges from the guesthouse, standing a polite step back from the threshold.", sfx: 'chime' },
    { n: "At home in Hanlim, on New Year's Day, he'd stood exactly like that on her front step. A polite step back. Hands full. As if he'd only come by, as if he hadn't walked there in the snow on purpose." },
    { s: 'jungwon', f: 'neutral', t: "...They had too many. I said I'd bring some over." },
    { n: "He'd walked twenty minutes with them. She took the bag and took his wrist with it and pulled him over the step, and he let her, and nobody said anything about New Year's at all." }
  ]);
  text('eqie-hj-1022', 'jungwon', '10/22', HJ,
    [['jungwon', "He came. In the red. I knew he'd go down after you before anyone told me."], ['jungwon', "I've been angry about it for half a year, and grateful about it for half a year, and today they finally met in the middle."], ['jungwon', "I don't know what it's called. I wanted you to know I'm here."]],
    [["it's called growing up", 'jungwon', 2, [['jungwon', 'Disgusting.']]],
     ['i know you are', 'jungwon', 3, [['jungwon', 'Good. Always.']]]]);

  /* ── HOAX · Jihoon (two people holding on) ── */
  const HH = 'eqx-from-hoax-jihoon';
  text('eqie-hh-0414', 'jihoon', '4/14', HH,
    [['jihoon', "i was the first one to see you out of the well. just so it's on the record"], ['jihoon', 'not jungwon. me. first'], ['jihoon', '...also i was holding the other end. at the end. you know that right. he had one side and i had the other']],
    [['i know. both of you', 'jihoon', 3, [['jihoon', "BOTH of us. i'll allow both"], ['jihoon', 'i would have pulled harder. for the record']]],
     ['you were first', 'jihoon', 3, [['jihoon', 'thank you. finally. justice']]]]);
  memory('eqie-hh-porch', HH, '5/12', '5/30', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "Jihoon was on the roof when she came up, sitting on the cold step by the door with his hood up, and he moved over without looking at her, the way he'd moved over on his porch in Hanlim on a January night when nobody was supposed to know she was there." },
    { s: 'jihoon', f: 'neutral', t: "Don't. I know what you're thinking. It's not the porch. The porch had a light that buzzed." },
    { n: "She sat. The roof light buzzed, faintly, as if it had heard him. He looked up at it with real betrayal." },
    { s: 'jihoon', f: 'happy', t: "...Okay. It's a little bit the porch." }
  ]);
  text('eqie-hh-0919', 'jihoon', '9/19', HH,
    [['jihoon', "we had a secret in hanlim. you and me. behind everybody's back"], ['jihoon', "here everybody knows everything about everybody. there's no back to be behind"], ['jihoon', "i'm not complaining. i'm just saying i miss having a back"]],
    [['we can find one', 'jihoon', 3, [['jihoon', "...don't say things like that. i'm weak"]]],
     ['you miss sneaking around', 'jihoon', 2, [['jihoon', 'i miss YOU sneaking around. you were so bad at it']]]]);
  text('eqie-hh-1229', 'jihoon', '12/29', HH,
    [['jihoon', "i still have the wristband from the party. the december one"], ['jihoon', "it's disgusting. it's gone gray. i can't throw it out"], ['jihoon', "that's all. that's the text"]], // Dec 13 2026 (Kat's answers) (American spelling)
    [["don't throw it out", 'jihoon', 3, [['jihoon', "i wasn't going to. i was asking permission to be gross"]]],
     ['i kept mine too', 'jihoon', 3, [['jihoon', 'YOU DID NOT'], ['jihoon', '...you did. okay. okay']]]]);

  /* ── HOAX · the council (the gym lights) ── */
  const HC = 'eqx-from-hoax-council';
  text('eqie-hc-0417', 'jungwon', '4/17', HC,
    [['jungwon', "Somebody left the lights on in the gym last night. Here. At Gekkoukan."], ['jungwon', "I went to switch them off and couldn't."], ['jungwon', 'I left a note for the caretaker asking him to leave them.']],
    [['the gym at midnight', 'jungwon', 3, [['jungwon', 'Yes. I know you know.']]],
     ['thank you', 'jungwon', 2, [['jungwon', "You don't need to thank me for a light switch."], ['jungwon', 'You can, though.']]]]);
  memory('eqie-hc-ledger', HC, '6/7', '6/25', 'evening', 'Kirijo Guesthouse · Common Room', 'kirijo-guesthouse-night', [
    { n: "Jungwon had a notebook open on the guesthouse table, ruled into columns, and she knew the columns before she knew she knew them: motion, seconded, for, against, carried.", sfx: 'page' },
    { s: 'jungwon', f: 'neutral', t: "It's the house meeting. Jihoon wanted minutes. I said I'd keep them." }, // Dec 13 2026 (Kat's answers) (Hanni lives at the dorm)
    { n: "In Hanlim, in the council room, the ledger had been the only thing that kept them honest the week of the hearing. Every vote in his handwriting. {!Sixty-one!}, at the end, in ink, underlined twice." },
    { s: 'jungwon', f: 'neutral', t: "...Motion to buy more barley tea. You can second it." },
    { n: "She seconded it. He wrote it down. *Carried.*" }
  ]);
  text('eqie-hc-1110', 'jihoon', '11/10', HC,
    [['jihoon', "i miss the hearing. is that crazy"], ['jihoon', "not the hearing. the bit before. all of us in the council room with the bad coffee knowing exactly what we had to do"], ['jihoon', 'nobody here knows what they have to do. including me']],
    [["you knew then", 'jihoon', 3, [['jihoon', "i knew because you knew. that's the secret. don't tell jungwon"]]],
     ['we can make bad coffee', 'jihoon', 2, [['jihoon', "i'll bring the worst coffee you've ever had. it's a tradition"]]]]);
  memory('eqie-hc-gym', HC, '1/22', '2/8', 'late', 'Gekkoukan High · Gym', 'gekkoukan-gym', [
    { n: "She came back for a forgotten bag and found the gym lights on, all of them, humming over the empty floor, and stood in the doorway in her coat." },
    { n: "Hanlim. The gym at midnight. The lights left on because nobody had been able to bring themselves to switch them off, and everyone she'd fought beside all winter standing on the court holding on, and her going anyway." },
    { n: "Somebody had left them on here too. Jungwon's note was still taped by the switch, a little curled now: {.*Please leave these.*.} She didn't touch the switch. She found her bag, and left the lights the way they were." }
  ]);

  /* ══ Stay (every route): she was in this dorm a month ago ══ */
  const STY = 'eqx-from-stay';
  text('eqie-st-0413', 'mitsuru', '4/13', STY,
    [['mitsuru', 'I still have the rota. The Sunday one. From last week.'], ['mitsuru', "Your name is on it. I couldn't bring myself to take it off."], ['mitsuru', 'You are on dishes this Sunday.']],
    [['i was on dishes last time', 'mitsuru', 2, [['mitsuru', 'Yes. You were also excellent at avoiding them.']]],
     ['keep it', 'mitsuru', 3, [['mitsuru', 'I intend to.']]]]);
  memory('eqie-st-hanami', STY, '4/14', '4/28', 'after', 'Port Island · Seaside Park', 'port-island-seaside-park-sunset', [
    { n: "The last of the cherry blossom was coming down at Seaside Park, a little drift of it along the path, and Ken stopped by the bench where they'd all sat at hanami three weeks before and looked at it seriously." },
    { s: 'ken', f: 'neutral', t: "I have the photo. From that day. Everyone's eyes are shut in it except yours and Koromaru's." },
    { n: "Three weeks ago, in another world that was this world. The sheet on the grass and the bento nobody had made enough of and Junpei falling asleep under the tree. She'd been here for it, and then she hadn't, and then she was again." },
    { s: 'ken', f: 'neutral', t: "...I'd like to take another one. Next year. With everyone's eyes open." }
  ]);
  text('eqie-st-0531', 'junpei', '5/31', STY,
    [['junpei', 'okay honest question. how long was it for you'], ['junpei', 'for us it was one minute. ONE. you were there and then the clock went 12:02 and you were gone'], ['junpei', "and then you came back and you'd been somewhere for weeks and i don't know how to do the math on that"]],
    [["it felt longer than a minute", 'junpei', 3, [['junpei', "yeah. yeah it felt longer for us too. that's the weird part"]]],
     ["don't do the math", 'junpei', 2, [['junpei', 'too late. the math is done. the math is bad']]]],
    { noFlag: ['dead.junpei'] });
  memory('eqie-st-chagall', STY, '7/12', '7/28', 'evening', 'Paulownia Mall · Chagall Café', 'chagall-cafe-inside', [
    { n: "Chagall had a new menu card, and she sat at the window table with it in her hands and didn't read it." },
    { n: "In March this had been the café where they'd come looking for her, all of them, when she'd started to go. {~*Where is she.*~} The waitress who'd remembered her face and then, a minute later, hadn't. Her friends standing at this window, not sure who they were looking for." },
    { n: "The waitress came. She was the same waitress. She smiled the smile of someone who serves a hundred people a day, and said, {%*The usual?*%}, and Solar, who had no usual here, said yes, and found she was holding the menu very tight." }
  ]);
  text('eqie-st-0920', 'yukari', '9/20', STY,
    [['yukari', 'you know what i keep thinking about'], ['yukari', 'the last evening. the dining room. everybody cooked one thing and nothing matched'], ['yukari', 'i want to do it again. no reason. just because we can']],
    [["i'll make the bad tamagoyaki", 'yukari', 3, [['yukari', "you have to. it's canon now"]]],
     ['everyone?', 'yukari', 2, [['yukari', "everyone. even the new ones. they need to see how bad we are"]]]]);
  memory('eqie-st-platform', STY, '12/3', '12/19', 'early', 'Iwatodai Station', 'iwatodai-station', [
    { n: "On the station platform, waiting for the train, she found she'd stopped exactly on the yellow line where she'd stood in April, waiting for the doors to open, while the seconds went." },
    { n: "One second. That was the scene's name in her head, though scenes didn't have names. The one second where she'd been on this platform and also already going." },
    { n: "The train came in. The doors opened. She got on, and the doors closed behind her, and she was still on the train, and she sat down and put both hands flat on her knees and stayed there all the way to Port Island.", sfx: 'door-close' }
  ]);

  /* ── Stay · Akihiko (his arms; stay) ── */
  const SA = 'eqx-from-stay-akihiko';
  text('eqie-sa-0415', 'akihiko', '4/15', SA,
    [['akihiko', "I didn't let go."], ['akihiko', "I need to say that once to you and not to the whole roof. I didn't let go. You went anyway."], ['akihiko', "That's all. I'm going running."]],
    [['i know you didn\'t', 'akihiko', 3, [['akihiko', 'Good. Then I can stop saying it.']]],
     ['run past the dorm', 'akihiko', 3, [['akihiko', "I always run past the dorm. That's the route."]]]]);
  memory('eqie-sa-railing', SA, '6/2', '6/20', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "On the roof the paint on the railing had a chip out of it at the corner, the size of a fingernail, and she put her thumb in it without meaning to.", sfx: 'scratch' },
    { n: "He'd held the railing there. The last night. Both hands on it at first, and then his arms round her instead, from behind, his chin over her shoulder, and the one word he'd held back all year, said into her ear like he was afraid of it. {.*Stay.*.}" },
    { s: 'akihiko', f: 'neutral', t: "...That was me. The chip. I held on too hard. Mitsuru wanted it painted over." },
    { n: "He'd come up behind her, quiet for once. He didn't touch her. He put his thumb in the chip beside hers, and neither of them said the word." }
  ]);
  text('eqie-sa-0905', 'akihiko', '9/5', SA,
    [['akihiko', "I've stopped saying it."], ['akihiko', "Stay. I've stopped. I used to think it every time you left a room."], ['akihiko', "Now I just think 'see you'. It's taken five months. I wanted you to know I'm trying."]],
    [["see you, then", 'akihiko', 3, [['akihiko', 'See you.']]],
     ["you can still think it", 'akihiko', 3, [['akihiko', "...I know. I'm not going to say it. That's the difference."]]]]);
  text('eqie-sa-0201', 'akihiko', '2/1', SA,
    [['akihiko', "A year ago this week I didn't know your name."], ['akihiko', 'Two months ago I couldn\'t picture this building without you in it.'], ['akihiko', "I'm not going to say anything with that. I just did the count."]],
    [['the count is good', 'akihiko', 3, [['akihiko', 'The count is very good.']]],
     ['(Send a boxing glove.)', 'akihiko', 2, [['akihiko', '...Where did you even find that.']]]]);

  /* ── Stay · Shinjiro (the hand on the blanket) ── */
  const SS = 'eqx-from-stay-shinjiro';
  text('eqie-ss-0418', 'shinjiro', '4/18', SS,
    [['shinjiro', 'did the spoon thing today'], ['shinjiro', "the right hand. same as before you went. it's better. it's not good"], ['shinjiro', "you're the only one who'd know the difference so i'm telling you"]],
    [['better is good', 'shinjiro', 3, [['shinjiro', "don't make it a thing. it's a spoon"]]],
     ['it held me', 'shinjiro', 3, [['shinjiro', '...yeah. it did. for a bad hand']]]]);
  memory('eqie-ss-blanket', SS, '5/18', '6/5', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "She woke in the night with the feeling of a hand closing on her wrist, and lay very still until she knew it was her own hand, holding her other wrist under the blanket." },
    { n: "The last thing, in that world. A hospital blanket and a hand on her wrist. A bad hand, the right one, that had taken him a year to make hold a spoon again, and it had closed on her anyway, and it hadn't opened, not even when she started to go." },
    { n: "She let go of her own wrist. The mark stayed a minute, pale, then faded. She lay there and thought about the long way he'd come to be able to do that, and the one thing he'd used it for." }
  ], { noFlags: ['dead.shinjiro'] });
  text('eqie-ss-0815', 'shinjiro', '8/15', SS,
    [['shinjiro', 'made the thing with the miso. the one from the hospital'], ['shinjiro', "nurse used to sneak it to me. you said it tasted like cardboard. you ate all of it"], ['shinjiro', "there's a bowl in the fridge. it still tastes like cardboard"]],
    [['on my way', 'shinjiro', 3, [['shinjiro', "don't run. it's soup. it's not going anywhere"]]],
     ['i liked the cardboard', 'shinjiro', 3, [['shinjiro', "you're a liar. eat it anyway"]]]],
    { noFlag: ['dead.shinjiro'] });

  /* ── Stay · S.E.E.S. (the whole dorm on the roof) ── */
  const SE = 'eqx-from-stay-sees';
  text('eqie-se-0414', 'junpei', '4/14', SE,
    [['junpei', 'did they tell you'], ['junpei', 'WE KEPT THE ROOM. i made a chart. who vacuums which week'], ['junpei', "i'm just saying it's been vacuumed. a lot. by me. mostly"]],
    [['i noticed. thank you', 'junpei', 3, [['junpei', 'YOU NOTICED. mitsuru-senpai SHE NOTICED']]],
     ['send me the chart', 'junpei', 2, [['junpei', "it's laminated. you'll have to come see it"]]]]);
  memory('eqie-se-roof', SE, '5/20', '6/8', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "On the roof, after a night in the Well, Mitsuru took her arm on the way to the door. Just took it, above the elbow, the way you'd take the arm of somebody on ice, and Junpei, without looking, took the other." },
    { n: "Like the roof. That night. The two of them on their knees on either side of her, pulling against nothing, and the dog barking and barking, and everybody she'd lived with for a year saying her name at once." },
    { s: 'junpei', f: 'neutral', t: "...Habit. Sorry. Senpai, are you doing the arm thing too?" },
    { s: 'mitsuru', f: 'neutral', t: "I am. I don't intend to stop." },
    { n: "Neither of them let go until the stairs.{|} She let them." }
  ], { noFlags: ['dead.junpei'] });
  text('eqie-se-1003', 'junpei', '10/6', SE, // Dec 13 2026 (Kat's answers) (six months from the 4/6 holding-on; id kept for saves)
    [['junpei', 'six months today since everyone held on at once'], ['junpei', "yes it's in my calendar. yes i'm sentimental. yuka-tan already roasted me"], ['junpei', 'i also have the date the room was first vacuumed. no further questions']],
    [["i'm glad you're sentimental", 'junpei', 2, [['junpei', 'SEE. somebody gets it']]],
     [null]],
    { noFlag: ['dead.junpei'] });
  text('eqie-se-0122', 'mitsuru', '1/22', SE,
    [['mitsuru', 'On the roof I had your arm. Junpei had the other.'], ['mitsuru', "I have thought a great deal this year about what it means that we didn't let go and you went anyway."], ['mitsuru', 'I think it means the holding was never the point. I think it means you were worth holding.']],
    [['you were right to hold on', 'mitsuru', 3, [['mitsuru', 'Thank you. I needed to hear it from you, not from myself.']]],
     ['i know', 'mitsuru', 2, [['mitsuru', 'Good.']]]]);

  /* ══ true (three ceilings; S.E.E.S. had forgotten her) ══ */
  const TRU = 'eqx-from-true';
  memory('eqie-t-ceilings', TRU, '4/14', '4/29', 'early', 'Iwatodai Dorm · Her Room', ROOM_D, [
    { n: "She woke and looked at the ceiling and didn't know, for a second, which one it was." },
    { n: "Three ceilings, at the end. A crack in the plaster over her bed at the Alpha Phi house, the stain shaped like a country over her bed in Incheon, the glow-in-the-dark stars over her bed in Hanlim. One after the other. A ship's horn. Snow. A dog barking at nothing in a yard. {_And then none of them._}" },
    { n: "This one was the dorm's: white, a little water mark by the light, nothing on it. She counted the corners until she was sure. Four. One ceiling. Hers." }
  ]);
  text('eqie-t-0427', 'aigis', '4/27', TRU,
    [['aigis', 'I have reviewed my log for the thirty days in which we did not know you.'], ['aigis', 'There is a space in it. I did not leave the space. I have checked who did.'], ['aigis', 'I have decided to keep the page blank. It is the only honest thing to do with it.']],
    [["it wasn't your fault", 'aigis', 3, [['aigis', 'I know. It is still my page.']]],
     ['write me in it now', 'aigis', 3, [['aigis', 'That is a better idea. I am writing: "Present."']]]]);
  text('eqie-t-0602', 'yukari', '6/2', TRU,
    [['yukari', "can i ask something awful"], ['yukari', 'for a month we forgot you. akihiko-senpai found a pink ribbon in his glove and none of us knew whose it was'], ['yukari', "does it hurt that we forgot. you can say yes. i'd rather you said yes"]],
    [['yes. a little', 'yukari', 3, [['yukari', 'okay. thank you. i can work with a little']]],
     ["you remembered. that's what counts", 'yukari', 3, [['yukari', "...you're too nice to us. it's a problem"]]]]);
  memory('eqie-t-dog', TRU, '8/2', '8/20', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "Somewhere down the street a dog barked at nothing, three times, and stopped." },
    { n: "Her whole body went still. A dog barking at nothing in a yard: the last of the three worlds, {_the last sound before the none-of-them_}. She'd heard it go quiet. She'd thought, then, that it was the last sound she'd ever hear." },
    { n: "Koromaru, down the hall, barked once back. A proper bark, with someone in it. The street dog didn't answer. She lay there smiling at the ceiling in the dark like an idiot until she fell asleep." }
  ]);
  text('eqie-t-1012', 'akihiko', '10/12', TRU,
    [['akihiko', "I still have the ribbon. The pink one. From the glove."], ['akihiko', "I've thought about giving it back to you. I don't think I'm going to."], ['akihiko', "It's what reminded me. I'd like to keep the thing that reminded me."]],
    [['keep it', 'akihiko', 3, [['akihiko', 'Thank you.']]],
     ['it was mine first', 'akihiko', 2, [['akihiko', "I know. That's why it worked."]]]]);
  memory('eqie-t-horn', TRU, '12/10', '12/28', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "A ship's horn came across the bay, long and low, and she was on the roof before she'd decided to go up." },
    { n: "Snow on a rooftop in Syracuse, and then the bottom of the tide in Incheon with a horn like that coming over the water, and then a gym's lights in Hanlim. One world a day, three days, and her saying goodbye to each of them so fast she'd barely finished saying hello." },
    { n: "The horn came again, farther out. Nobody was taking her anywhere. She stood at the railing and listened to it go, and when it had gone she went back down to bed, the long way, past everybody's door.", sfx: 'steps-wood' }
  ]);
  text('eqie-t-0210', 'junpei', '2/10', TRU,
    [['junpei', "real talk. the room. before we remembered"], ['junpei', "i called it the guest room once and then i couldn't eat dinner and i didn't know why"], ['junpei', "i know why now. i'm sorry i called it the guest room"]],
    [["you didn't know", 'junpei', 3, [['junpei', 'my stomach knew. my stomach is smarter than me']]],
     ["it's my room", 'junpei', 3, [['junpei', "it's YOUR room. i'm putting a sign on it"]]]],
    { noFlag: ['dead.junpei'] });
  /* ══ More, to keep each import roughly monthly (the gaps after the first pass) ══ */
  // Runners
  text('eqie-r-0915', 'mark', '9/15', RUN,
    [['mark', 'found a window seat. at the café by the station'], ['mark', "it's not marshall street. the coffee's worse. i sit there anyway"], ['mark', "don't make it a thing. i just thought you'd know which seat i mean"]],
    [['the one by the radiator', 'mark', 3, [['mark', '...yeah. that one']]],
     ["i won't make it a thing", 'mark', 2, [['mark', 'appreciate it']]]]);
  text('eqie-r-1109', 'jaehyun', '11/9', RUN,
    [['jaehyun', "It's game week at home. I keep waking up at five for film."], ['jaehyun', "There's no film here. I watch the ceiling instead. It has no tendencies."]],
    [['come run with akihiko', 'jaehyun', 2, [['jaehyun', "I did. He doesn't stop. I respect it."]]],
     ['you miss it', 'jaehyun', 3, [['jaehyun', 'I miss knowing what Saturday is for.'], ['jaehyun', "Don't tell Dad I said that."]]]]);
  // strangers
  text('eqie-s-0820', 'girls', '8/20', STR,
    [['sakura', 'the songdo café had a cake called the black forest that was neither'], ['eunchae', 'neither black nor forest. a lie'], ['chaewon', "there's a bakery on the strip with the same cake. same lie. i'm emotional about it"]],
    [['buy it', null, 0, [['chaewon', 'already did'], ['kazuha', 'she bought two. one is for "the record"']]],
     ['(Send a picture of a sad cake.)', null, 0, [['eunchae', "THE LIE. it's here too"]]]],
    { noFlag: LATER });
  text('eqie-s-0302', 'yunjin', '3/2', STR,
    [['yunjin', 'a year ago this week. room six'], ['yunjin', 'i keep thinking if we just went to karaoke the year would reset and we could do it again'], ['yunjin', "that's not how anything works. i'm going to karaoke anyway"]],
    [["i'm coming", 'yunjin', 3, [['yunjin', 'trot. you owe me a rematch']]],
     ['sing one for me', 'yunjin', 2, [['yunjin', "i'll sing YOURS. badly. on purpose"]]]]);
  // HOAX
  text('eqie-h-0802', 'girls', '8/2', HOX,
    [['kazuha', 'the hate club wants to do the board again'], ['kazuha', 'the planchette. two fingers. a practice round first, like last time'], ['eunchae', 'last time it spelled something none of us could read and then we all screamed']],
    [["i'm not touching it", null, 0, [['kazuha', 'you said that last time. then you touched it']]],
     ['practice round only', null, 0, [['kazuha', 'practice round only. two fingers. promise']]]],
    { noFlag: LATER });
  memory('eqie-h-rink', HOX, '11/4', '11/22', 'evening', 'Iwatodai · The Dorm Street', STREET, [
    { n: "The first properly cold evening, her breath going up white under the streetlight, and her feet went careful on the pavement as if it might be ice.", sfx: 'steps-concrete' },
    { n: "The rink in Hanlim, in the winter. The rented skates that never fit, the music too loud, the cold coming up through the blades into her shins, and holding on to whoever was nearest every time the ice did what ice does." },
    { n: "There was no ice. Only a dry street in Iwatodai, and the dorm's lights coming on one window at a time ahead of her. She walked the rest of the way like she was skating anyway, short and careful, and nobody saw." }
  ]);
  text('eqie-h-0215', 'kims', '2/15', HOX,
    [['kim-mom', 'It snowed a little here. Your father went to the window and Nana was already digging.'], ['kim-dad', 'The hole you dug last winter. The same shape. He has a very good memory for holes.']], // Dec 29 2026 (Kat): bring nana (he is here, digging)
    [['tell him good boy', 'parents-hoax', 3, [['kim-mom', 'I told him. He agreed.']]], // Dec 29 2026 (Kat): bring nana
     ["that was jihoon's hole", 'parents-hoax', 2, [['kim-dad', "It was everyone's hole. Nobody will admit to it."]]]]);
  // Stay
  text('eqie-st-0811', 'junpei', '8/14', STY, // Dec 13 2026 (Kat's answers) (8/11 is the Incheon trip; id kept for saves)
    [['junpei', "remember april fool's. the salt in the sugar bowl"], ['junpei', "i had a whole speech. i still have the speech. i never got to the end"], ['junpei', 'can i finish the speech. like. at dinner. for closure']],
    [['finish the speech', 'junpei', 3, [['junpei', "THANK you. it's eleven minutes. i've added material"]]],
     ['no salt this time', 'junpei', 2, [['junpei', "no promises. the salt is part of the speech"]]]],
    { noFlag: ['dead.junpei'] });
  memory('eqie-st-phone', STY, '11/3', '11/21', 'late', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "Coming down for water at four in the morning she stopped at the foot of the stairs and looked at the lounge phone. The beige one on the table, that nobody used." },
    { n: "In March it had rung at four in the morning, in this lounge, the night of the full moon when nothing had happened, and she'd answered it, and she still didn't like to think about {.the quiet on the other end.}." },
    { n: "It sat there. It didn't ring. She stood in the dark until she was sure it wasn't going to, and then went and got her water, and on the way back up she put her hand flat on the receiver for a second, the way you'd put a hand on a sleeping dog, to keep it asleep.", sfx: 'soft' }
  ]);
  text('eqie-st-0208', 'ken', '2/8', STY,
    [['ken', "Hagakure has the special again. The one from the day before you went."], ['ken', 'I would like to order it and not have it mean anything. I think that is possible now.']],
    [['let’s go order it', 'ken-koromaru', 3, [['ken', 'Thank you. Koromaru will wait outside. He also remembers.']]],
     ['it can mean something', 'ken-koromaru', 3, [['ken', '...Yes. Something good this time.']]]]);
  // Stay · Shinjiro
  text('eqie-ss-1002', 'shinjiro', '10/2', SS,
    [['shinjiro', "right hand held a full pot today. two hands but still"], ['shinjiro', "you'd have stood there like you were watching a race"], ['shinjiro', "don't say anything. i'm telling you because you'd want to know"]],
    [['(Send a pot.)', 'shinjiro', 3, [['shinjiro', "that's not a pot. that's a kettle"], ['shinjiro', '...thanks']]],
     ["i'd have cheered", 'shinjiro', 3, [['shinjiro', 'yeah. that\'s why i didn\'t invite you']]]],
    { noFlag: ['dead.shinjiro'] });
  // true
  text('eqie-t-0712', 'mitsuru', '7/12', TRU,
    [['mitsuru', 'I found the instruction on file. The one that told the cleaners to dust your room while we did not remember you.'], ['mitsuru', 'It was in my handwriting.'], ['mitsuru', 'I have no memory of writing it. I am choosing to find that comforting.']],
    [['some part of you knew', 'mitsuru', 3, [['mitsuru', 'Yes. I would like to have a word with the rest of me.']]],
     ['thank you for the dusting', 'mitsuru', 2, [['mitsuru', 'You are very welcome. Thursdays.']]]]);
  text('eqie-t-1116', 'ken', '11/16', TRU,
    [['ken', 'Koromaru slept outside your door for a month before we remembered you.'], ['ken', "Nobody told him to. Nobody knew why he did it. I told him to stop and he looked at me like I was the one who'd forgotten something."], ['ken', 'He was right.']],
    [['good boy', 'ken-koromaru', 3, [['ken', 'I will pass it on. He will pretend not to care.']]],
     ["you weren't to know", 'ken-koromaru', 2, [['ken', 'He knew. I am still a little jealous.']]]]);
  memory('eqie-t-kitchen', TRU, '1/8', '1/26', 'early', 'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen', [
    { n: "Breakfast in the dorm kitchen, everybody at once, Junpei burning toast, Fuuka apologizing to the kettle, and for a moment the noise was another kitchen's noise." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The Lee house kitchen in Incheon, one morning of the three days at the end. One day in each world, a whole morning with everybody in it, every one of them talking over every other one. She'd known, standing in that doorway, that it was goodbye, and they hadn't, and she'd let them not know." },
    { n: "Somebody handed her a plate. She took it, and sat down, and stayed in this kitchen on purpose, the whole breakfast, all of it, until the last person had gone to class.", sfx: 'plate' }
  ]);
  /* ══ Dec 23 2026 (Kat): the three thin routes brought up to the others (ten more each, spread over the year) ══
     Same rules as above. Dates keep off the full moons, the trips (7/22, 8/9-8/12, 11/4-11/6, 1/4-1/6) and the mothers'
     absence where a mother would be named (none is). After 12/21 every memory is indoors or in company (Mitsuru's rule).
     True to the epilogues: the cover (the chapter meeting and Hyein's hand on her ankle, "we smile now", the memorized
     story, the floor that is for crises, the lamp nobody turned off, the roof in the first snow, "look at me");
     the council (BORING WINS inside the ledger's cover, the count that matches to the won, Niki's banned accounts,
     Sunoo's posters, the ladder, the motion that failed on 1/11); S.E.E.S. (the puzzle's sky, Koromaru choosing her feet,
     thirsty in the kitchen at one, the lounge as a lifeboat, the dishes and the clean pot, the bucket on the roof, Fuuka
     reaching, the wrist held under the counter at Hagakure).
     [INVENTED — confirm]: Hyein's count of the lamp nights; Hanni's dorm binder tab; Jungwon's grocery-kitty count "to
     the yen"; Sunoo's chore poster; Jungwon's clock habit on 1/11; Ken's tally of Koromaru's choices; Yukari's standing
     "nobody moves" rule; the bucket still on the roof; Fuuka's nightly check. */

  /* ── Runners · the cover, continued ── */
  text('eqie-rc-0502', 'hyein', '5/2', RC,
    [['hyein', 'i still know the whole story'], ['hyein', "the cover one. word for word. the cabin, the dates, who drove. hanni quizzed me in the car that one time and i never forgot it"], ['hyein', "it's so stupid. i can't remember my locker combination here but i can tell you who brought the pie to a trip that never happened"]],
    [['who brought the pie', 'hyein', 3, [['hyein', 'YOU did. store bought. you felt bad about it. see? word for word']]],
     ["you don't need it anymore", 'hyein', 2, [['hyein', "i know. i'm keeping it anyway. it's the only thing i've ever memorized on purpose"]]]]);
  memory('eqie-rc-ankle', RC, '6/8', '6/24', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "A house meeting, the whole lounge, Mitsuru at the whiteboard with the marker uncapped, and somebody asked Solar a direct question in front of everyone. An easy one. Which nights she wanted on the rota." },
    { n: "Before she'd opened her mouth there was a hand round her ankle. Hyein, on the floor by the couch, not looking up from her sketchbook, holding on the way she'd held on under the folding chairs in the Alpha Phi living room, with forty girls turned round and a treasurer's folder open in the front row." },
    { n: "It wasn't that kind of room. Nobody here was waiting to write her answer down. Solar said *Tuesdays* and Mitsuru wrote *Tuesdays*, and the hand stayed where it was until the meeting ended, in case.", sfx: 'scratch' },
    { s: 'hyein', f: 'neutral', t: "...What. You looked like you were about to get asked something." }
  ]);
  text('eqie-rc-0708', 'sisters', '7/8', RC,
    [['hyein', 'danielle is HERE'], ['hyein', "she's been here two days and she already asked me what floor everybody sleeps on. for what. FOR WHAT"], ['hanni', "nobody answer anything. we smile. we've done this before"], ['hanni', 'different house. same job']],
    [['we smile now', 'hanni', 3, [['hyein', "my face remembers how. it's horrible"], ['hanni', "that's the job"]]],
     ["there's nothing to cover this time", 'hanni', 2, [['hanni', "i know. i'm covering anyway. it's a reflex. let me have it"]]]]);
  memory('eqie-rc-lamp', RC, '7/14', '7/30', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "She woke in the small hours and the lamp was on. {!She hadn't left it on.!}" },
    { n: "There was a shape on her floor, in a sleeping bag talked out of somebody down the hall, with one arm out of it and a sketchbook open under the hand. And against the foot of the bed, sitting up, asleep with her chin on her chest and her phone still lit in her lap, the other one." },
    { n: "The night after the roof in Syracuse the three of them had slept in her room with the lamp on, and nobody had turned it off, and nobody had said they'd left it. She'd thought that was one night. It turned out it was a policy." },
    { n: "She lay back down. She didn't turn it off either." }
  ]);
  text('eqie-rc-0909', 'hanni', '9/9', RC,
    [['hanni', 'i made a binder'], ['hanni', "for the dorm. don't laugh. who's an exchange student from where, what we say when a teacher asks, who covers who. it has tabs"], ['hanni', "there's a tab that's just you. it says SOL: WE SAW HER FIRST. that's the whole page"]],
    [["that's not a cover story", 'hanni', 3, [['hanni', "no. that one's just true. i wanted one true page in there"]]],
     ['social chair forever', 'hanni', 2, [['hanni', "it's practically in the bylaws"]]]]);
  memory('eqie-rc-ladder', RC, '10/6', '10/21', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "They came up after her. She heard them on the stairs before the door opened: Hanni swearing quietly at the dark, and behind her Hyein, in a coat she'd made herself and still couldn't climb in.", sfx: 'door-open' },
    { s: 'hyein', f: 'neutral', t: "There's stairs here. Actual stairs. With a door. I just want it noted that this roof is so much easier than your last roof." },
    { s: 'hanni', f: 'neutral', t: "{.Don't say last roof..}" },
    { n: "The three of them stood at the railing and looked at the town. No snow. No ladder, no parapet, nobody by a vent stack with white on his shoulders. Hanni's hand found her left one and Hyein's found her right, exactly as they had, and nothing went through anything." },
    { s: 'hyein', f: 'happy', t: "...Okay. Solid. I'm checking that off." }
  ]);
  text('eqie-rc-1205', 'hyein', '12/5', RC,
    [['hyein', 'every time the sky looks like snow i check where you are'], ['hyein', "not in a big way. i just look. you're always in a normal place. the kitchen. the stairs"], ['hyein', "i'm going to keep doing it. i'm telling you so it's not creepy"]],
    [["i'm in the kitchen", 'hyein', 3, [['hyein', 'i know. i can see you. wave'], ['hyein', 'ok good']]],
     ["it's a little creepy", 'hyein', 2, [['hyein', "it's a LITTLE creepy. i can live with a little"]]]]);
  memory('eqie-rc-look', RC, '1/9', '1/18', 'evening', 'Iwatodai Dorm · Hallway', HALL, [
    { n: "She'd stopped on the landing without knowing she'd stopped, one hand on the rail, looking at nothing. It happened, some evenings. A year's worth of rooms went through her head at once and she had to stand still until they'd passed." },
    { s: 'hanni', f: 'serious', t: "Sol. {.Look at me..}" },
    { n: "The same three words, the same voice. *Look at me, look at me, Sol, I've got you.* On the roof in the snow it had been the last thing Hanni said before her hands closed on light. Here it was just Hanni on the stairs below her in her house slippers with a basket of laundry on her hip." },
    { s: 'hanni', f: 'neutral', t: "There you are. You went somewhere. Carry this. It's heavy and it's mostly yours." }
  ]);
  text('eqie-rc-0127', 'sisters', '1/27', RC,
    [['hanni', "floor's open tonight"], ['hanni', "no talking. nobody has to be okay. the floor is for crises and this counts"], ['hyein', "i'm already on it. i brought the good blanket. there's a you-shaped space"]],
    [['coming', 'hanni', 3, [['hanni', "door's open a crack. like always"]]],
     ['(Send three hearts.)', 'hyein', 2, [['hyein', "three. still correct"]]]]);
  text('eqie-rc-0301', 'hanni', '3/1', RC,
    [['hanni', "i'm not going to ask what you're doing after graduation"], ['hanni', "everybody's asking everybody. i'm not. hyein isn't. we talked about it"], ['hanni', "whatever it is, we were first. that doesn't get voted on and it doesn't run out"]],
    [['you were first', 'hanni', 3, [['hanni', "by a second. hyein was ALSO first. it's a whole thing"]]],
     ['thank you for not asking', 'hanni', 3, [['hanni', "it's killing me. you're welcome"]]]]);

  /* ── HOAX · the council, continued ── */
  text('eqie-hc-0506', 'jungwon', '5/6', HC,
    [['jungwon', 'I wrote something inside the cover of my notebook for class here.'], ['jungwon', 'BORING WINS. Block capitals. Underlined twice.'], ['jungwon', "Heeseung isn't here to do it. Somebody has to keep the front page."]],
    [['boring wins', 'jungwon', 3, [['jungwon', 'It did. It will again.']]],
     ['did you initial it', 'jungwon', 2, [['jungwon', 'Once. I am not Sunoo.']]]]);
  memory('eqie-hc-hands', HC, '5/15', '5/31', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "The lounge couldn't agree on a channel. It had been going for ten minutes, three remotes' worth of opinions, and Solar heard her own voice come out over the top of it, flat and pleasant, a voice with a clipboard in it." },
    { s: 'solar', f: 'neutral', t: "All in favor of the cooking show." },
    { n: "Hands went up. She counted them before she knew she was counting. The Vice President of the Hanlim student council had counted hands in a cold gym under three-week-old balloons, the night before a hearing, eight of them, and one boy holding up both of his and one of his neighbor's." },
    { n: "Nobody here knew that was where the voice came from. Six for the cooking show. *Carried,* she said, and Junpei said *since when do we carry things,* and handed over the remote anyway." }
  ]);
  text('eqie-hc-0721', 'jihoon', '7/21', HC,
    [['jihoon', 'niki has been in this universe for four days'], ['jihoon', "he's already made an account on the gekkoukan board. guess the name"], ['jihoon', "it's his name with 'real' on it. heeseung isn't even here to ban him. it's lawless"]],
    [['somebody has to ban the ninth one', 'jihoon', 3, [['jihoon', "i nominated jungwon. he said he'd need it in writing. so i put it in writing"]]],
     ['let him have this', 'jihoon', 2, [['jihoon', "that's what the council said the first eight times"]]]]);
  text('eqie-hc-0805', 'jungwon', '8/5', HC,
    [['jungwon', 'I counted the guesthouse grocery money tonight. The jar on the shelf.'], ['jungwon', 'Nobody asked me to. It matches the receipts. To the yen.'], ['jungwon', 'I counted it twice. You know why I count things twice.']],
    [['the night we came back', 'jungwon', 3, [['jungwon', 'Yes. I had a tin and nothing else that made sense. So I counted the tin.']]],
     ['is the tin fine', 'jungwon', 3, [['jungwon', 'The tin is fine.'], ['jungwon', 'Please do not tell Sunoo I said it like that.']]]]);
  memory('eqie-hc-poster', HC, '9/1', '9/18', 'evening', 'Kirijo Guesthouse · Common Room', 'kirijo-guesthouse-night', [
    { n: "There was a new chore chart on the guesthouse wall. Pink. Laminated. Hand-lettered, with a row of small round people along the bottom, each holding a small round broom, and under the title, in smaller letters and brackets, *(it will be very nice!!)*" },
    { n: "She knew the hand. She'd held a ladder under forty of those, in a gym, the night before the whole school voted on whether to keep them. A smiling tin with little arms. A temple on a mountain. The only lie its maker had ever learned, told in bubble letters to anyone who asked." },
    { s: 'jungwon', f: 'neutral', t: "He asked me whether to lose the parenthetical. I said to keep it." },
    { s: 'jungwon', f: 'happy', t: "...Heeseung would have made him take it out. I find I don't want to be Heeseung about everything." }
  ]);
  text('eqie-hc-1001', 'cherry', '10/1', HC,
    [['cherry', 'sunghoon told a girl at school he was on the student council'], ['cherry', 'she asked which one. he said "the acquitted one"'], ['cherry', "i hate that it worked. she's carrying his bag"]],
    [['we WERE acquitted', 'cherry', 3, [['cherry', "don't. he'll hear u. he can hear that word through walls"]]],
     ['does he know you know', 'cherry', 2, [['cherry', 'cherry knows everything sunghoon does. ask him. he says it himself']]]]);
  memory('eqie-hc-chair', HC, '12/12', '12/20', 'evening', 'Kirijo Guesthouse · Common Room', 'kirijo-guesthouse-night', [
    { n: "Somebody had decided the guesthouse was having lights this year, whatever else the year had done, and Jungwon was standing on a chair with one end of the string and a mouthful of tacks. Solar held the chair. It didn't need holding.", sfx: 'creak' },
    { n: "Last winter it had been the tall ladder in the Hanlim gym, and half the string lights dead, and the council decorating for its own hearing because somebody had moved that they should and eight hands had gone up. She'd held the ladder then too. She'd been told her form was beautiful." },
    { s: 'jungwon', f: 'neutral', t: "You're holding a chair that has four legs on a flat floor." },
    { s: 'solar', f: 'happy', t: "I'm on the committee." },
    { n: "He took a tack out of his mouth and pressed it in, and the lights came on along the whole wall at once, every one of them, and he looked at them for a second longer than a boy who'd only been checking the wiring.", sfx: 'click' }
  ]);
  text('eqie-hc-1228', 'jungwon', '12/28', HC,
    [['jungwon', 'A year ago this week the motion had two hundred and six signatures.'], ['jungwon', 'I lost sleep over signatures. I told my mother I was buying printer ink.'], ['jungwon', 'I would give a great deal to be that worried about that little again.']],
    [['we got through that', 'jungwon', 3, [['jungwon', 'We did. In order. One item at a time.'], ['jungwon', "I'm trying to remember that we can."]]],
     ["i'd take the forum back too", 'jungwon', 2, [['jungwon', 'Even the alts.']]]]);
  text('eqie-hc-0111', 'jungwon', '1/11', HC,
    [['jungwon', 'The motion failed a year ago today.'], ['jungwon', 'I looked at the clock at the same minute. I did not plan to. My head keeps the minutes whether I ask it to or not.'], ['jungwon', 'You stood up in front of the whole school. I remember exactly how straight.']],
    [['you counted it out loud', 'jungwon', 3, [['jungwon', 'I did. I have never enjoyed arithmetic more.']]],
     ['happy acquittal day', 'jungwon', 2, [['jungwon', 'That is not a holiday.'], ['jungwon', "...I've written it in anyway."]]]]);
  text('eqie-hc-0224', 'jihoon', '2/24', HC,
    [['jihoon', "if there's a vote about who stays and who goes i'm abstaining"], ['jihoon', "telling you first so it's in the minutes. i'm not doing a hearing about it. i did one hearing. i was great. i'm retired"], ['jihoon', 'you get your own vote. nobody seconds it. nobody counts it out loud']],
    [['noted in the minutes', 'jihoon', 3, [['jihoon', "thank you madam vice president. that's the last time i'm calling you that"], ['jihoon', "it's not"]]],
     ["there's no vote", 'jihoon', 2, [['jihoon', "there's always a vote. i'm just not coming"]]]]);

  /* ── Stay · S.E.E.S., continued ── */
  text('eqie-se-0424', 'mitsuru', '4/24', SE,
    [['mitsuru', 'I am in the kitchen. It is nearly one.'], ['mitsuru', 'I find I am very thirsty. I thought you should know that someone is, in case you are as well.'], ['mitsuru', 'You need not come down.']],
    [["i'm thirsty too", 'mitsuru', 3, [['mitsuru', 'Then there is a second cup on the table. It has been there for ten minutes.']]],
     ['go to bed, senpai', 'mitsuru', 2, [['mitsuru', 'Shortly.'], ['mitsuru', 'Thank you for answering.']]]]);
  memory('eqie-se-sky', SE, '6/20', '7/6', 'evening', 'Iwatodai Dorm · Lounge', LOUNGE, [
    { n: "Ken had a puzzle out on the lounge floor again. A different one; the box said two thousand pieces and a lighthouse. He'd done the lighthouse. He'd done the rocks. What was left was all one color." },
    { s: 'ken', f: 'neutral', t: "Solar-san. It's the sky again. You were good at sky." },
    { n: "She sat down on the floor next to him. She'd sat down on this floor in March, the night she could have gone up to anyone's door and had stayed down here with all of them instead, and found him an edge piece, and somebody had brought tea that nobody needed." },
    { n: "Nobody was good at sky. It was just blue. She found him a piece anyway, and then another, and by the time she looked up the lounge had filled in around them the way it had that night, one at a time, nobody saying why." }
  ]);
  text('eqie-se-0715', 'ken', '7/15', SE,
    [['ken', 'I have been keeping count again. Koromaru chose your feet eleven times this week. Mine, four.'], ['ken', 'In the spring he chose you more as well. I thought it was because you were leaving.'], ['ken', 'You are not leaving and he still chooses you. So it was not that. I wanted to correct the record.']],
    [['tell him i said thank you', 'ken-koromaru', 3, [['ken', 'He is on your feet now. You can tell him.']]],
     ['four is still good', 'ken-koromaru', 2, [['ken', 'Four is respectable. I am not upset. I counted twice.']]]]);
  memory('eqie-se-pot', SE, '8/16', '8/30', 'evening', 'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen-night', [
    { n: "Dishes. Junpei washing, Solar drying, the noise of everybody else still at the table coming through the doorway behind them. He had his hands in the water and his cap on backward and he'd been scrubbing the same pot for a while.", sfx: 'pot' },
    { n: "It was clean. It had been clean the last time, too. The last evening, this sink, when she'd put a plate in the rack and kept her hand on it and told the room behind her where she wanted to be at midnight, and he'd said *I'm coming, you can't make me not* to the dishwater." },
    { s: 'junpei', f: 'neutral', t: "...What. It's got a thing on it." },
    { s: 'solar', f: 'happy', t: "It doesn't have a thing on it." },
    { s: 'junpei', f: 'sad', t: "Yeah, well. I like to be sure. Dry your plate." }
  ], { noFlags: ['dead.junpei'] });
  text('eqie-se-0902', 'yukari', '9/2', SE,
    [['yukari', "reminder that the rule's still on"], ['yukari', "the lounge one. if anybody goes upstairs looking weird i assume they're doing something sad and i follow them"], ['yukari', 'i made it up in like two seconds that morning and now i can\'t stop. so. heads up']],
    [['i went up for a sweater', 'yukari', 2, [['yukari', "i know. i watched you come back down with it. that's the rule working"]]],
     ['follow me whenever', 'yukari', 3, [['yukari', "...ok don't make it nice. it's supposed to be a threat"]]]]);
  memory('eqie-se-bucket', SE, '10/28', '11/14', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "The bucket was still on the roof. Upturned, by the door, where Junpei had sat on it with his cap pulled down, waiting for midnight. Nobody had taken it back to the laundry room. Seven months of weather had gone over it." },
    { n: "Koromaru had come up the stairs behind her. He went past the bucket and across the roof to a place by the railing that looked like every other place by the railing, and turned round once, and lay down on it with his chin on his paws." },
    { n: "She knew the spot. She'd been standing on it. Everybody else had been downstairs because she'd asked, and then on the stairs, and then all at once not downstairs at all." },
    { n: "She sat down on the bucket. The dog looked at her, and thumped his tail on the concrete, once, and they kept the spot together for a while, in the cold, with nothing pulling on it.", sfx: 'soft' }
  ]);
  text('eqie-se-1202', 'fuuka', '12/2', SE,
    [['fuuka', "I check for you every night. Before I sleep. I don't think I ever told you."], ['fuuka', 'That night on the roof I reached as far as I could and you weren\'t anywhere. I said so out loud. I wish I hadn\'t said it out loud.'], ['fuuka', "So now I look. You're always somewhere. Tonight you're two floors down, by the kettle."]],
    [["i'm by the kettle", 'fuuka-chenle', 3, [['fuuka', "I know. It's a nice thing to know. Goodnight, Solar-chan."]]],
     ['you found me in the end', 'fuuka-chenle', 3, [['fuuka', 'We did. All of us. I still like to check.']]]]);
  text('eqie-se-1230', 'junpei', '12/30', SE,
    [['junpei', "new year's resolution"], ['junpei', "same as april. not letting go. that's it that's the list"], ['junpei', "mitsuru-senpai says a resolution should be 'measurable'. i said i'll measure it in ARMS"]],
    [['both arms', 'junpei', 3, [['junpei', "she's got the left. i've got the right. it's a system. it's been a system all year"]]],
     ['one item is a good list', 'junpei', 2, [['junpei', "SEE. short lists get done"]]]],
    { noFlag: ['dead.junpei'] });
  memory('eqie-se-steam', SE, '2/1', '2/16', 'evening', 'Iwatodai · Hagakure Ramen', 'hagakure-ramen', [
    { n: "Hagakure, six of them along the counter because nobody went anywhere in fewer now, steam going up off the bowls and fogging the glass. Solar reached for the chopsticks and somebody's hand closed round her wrist." },
    { s: 'junpei', f: 'surprised', t: "...Whoa. Sorry. {^Sorry!^} I don't know why I did that." },
    { n: "She knew why. This counter, last spring, the same stools: her hand going to light over a bowl in front of twenty-three people, and his hand shutting on her wrist before he'd thought about it, and keeping it, under the counter, the whole walk home." },
    { s: 'mitsuru', f: 'neutral', t: "The steam in here is extraordinary. It always has been." },
    { n: "Nobody had gone anywhere. Her hand was a hand. He didn't let go straight away, all the same, and she didn't ask him to, and Mitsuru paid for everyone's dinner without being asked, which was how the rest of the counter knew something had happened." }
  ], { noFlags: ['dead.junpei'] });
  text('eqie-se-0227', 'mitsuru', '2/27', SE,
    [['mitsuru', 'Whatever the first week of March asks of you, I intend to be within reach of it.'], ['mitsuru', 'Last time you asked for everyone downstairs. I gave you the most I could and told you it was not a negotiation.'], ['mitsuru', 'It is still not a negotiation. I thought it kinder to say so in advance.']],
    [["i won't ask you to go downstairs", 'mitsuru', 3, [['mitsuru', 'Thank you. I would not have gone.']]],
     ['i know, senpai', 'mitsuru', 2, [['mitsuru', 'Good.']]]]);

  /* ══ A fresh start (Dec 23 2026; Kat: the no-import year should feel chosen, not empty) ══
     For a year begun without a Solstice save: no world flag is set (config.js sets eqx-from-none), so these read "none of
     the five worlds", the way haechan-presence.js's `none` does; an old save without eqx-from-none still gets them.
     What a fresh start is, on the page: the well gave everything back but the last night. She has the hands (prologue.js:
     "a lot of hands"), and not whose were last. Nobody else can settle it either. So nobody holds a claim on her ending,
     and she decides to count from here. Nothing names an epilogue's place, date or route. Haechan is left to his own file.
     Nothing here decides a route, an ask or the year's end. [INVENTED — confirm]: Junpei's bracket; Minji's "first frames"
     series; Jungwon's first-thing-each-day; Mitsuru's unreconstructed page; Fuuka's new reading. */
  const FRESH = { noFlag: [RUN, STR, HOX, STY, TRU] }, FRESH_M = { noFlags: [RUN, STR, HOX, STY, TRU] };
  memory('eqie-n-first', [], '4/12', '4/26', 'early', 'Iwatodai Dorm · Her Room', ROOM_D, [
    { n: "She lay awake before the alarm and went looking for it. The last night. She had everything else: three lives, a year in this building, every face, the order things had happened in. She went to the end of it the way you run your tongue to the place a tooth was." },
    { n: "Hands. A lot of hands, all at once, all holding as hard as they knew how. That was all the well had given back of it. She could have put names to some of them. Not to the last ones. Not where she'd been standing, or which of them had been the last to feel her go." },
    { n: "She waited for that to frighten her, and it didn't, quite. If nobody had been last, nobody was owed. No one in this house got to look at her across the breakfast table and know they'd been the one. She could walk downstairs and it would be a morning, and it would be the first one." },
    { n: "{.*Start here, then,*.} she thought, and got up, and did." }
  ], FRESH_M);
  text('eqie-n-0416', 'sisters', '4/16', undefined,
    [['hanni', 'ok settle something'], ['hanni', "who had you last. at the end. because hyein says her and i KNOW it was me"], ['hyein', 'it was me'], ['hanni', "it was not"]],
    [["i don't know. i really don't", 'hanni', 2, [['hanni', '...oh'], ['hyein', "ok. then it's a tie. everybody's tied. i can live with a tie"]]],
     ["nobody. i'm starting from zero", 'hanni', 3, [['hanni', "zero's good"], ['hanni', "zero means nobody's behind"]]]], FRESH);
  text('eqie-n-0426', 'junpei', '4/26', undefined,
    [['junpei', "ok so NOBODY in this house can agree who was holding on last"], ['junpei', "i made a bracket. sixteen names. akihiko-senpai says it's him and won't elaborate"], ['junpei', 'who do you have']],
    [['burn the bracket', 'junpei', 3, [['junpei', "...yeah ok. that's fair"], ['junpei', "i'm keeping the one for who gets caught first though"]]],
     ['put me down for everyone', 'junpei', 2, [['junpei', "that's not how brackets work"], ['junpei', "i'm writing it in anyway"]]]], FRESH);
  memory('eqie-n-street', [], '5/9', '5/26', 'evening', 'Iwatodai · The Dorm Street', STREET, [
    { n: "Walking home at dusk she braced for it, out of habit. The others all had it: a street laid over this street, a kitchen over this kitchen, somewhere they'd been standing when she went. She saw it cross their faces at corners." },
    { n: "Nothing came. The dorm street was the dorm street. A bicycle against a wall, somebody's dinner through a window, the first light on over a door. There was no last evening underneath it." },
    { n: "It should have felt like a hole. It felt like a clean page somebody had left on her desk without a note. She walked the rest of the way slowly, on purpose, so that the next time she braced on this street there'd be something to remember, and it would be this." }
  ], FRESH_M);
  text('eqie-n-0522', 'jungwon', '5/22', undefined,
    [['jungwon', "I've been trying to recall the last thing I said to you. Before."], ['jungwon', "I can't. I've gone over it carefully. It isn't there for me either."], ['jungwon', "I've decided the first thing I say to you each day will have to do instead. I intend to be more careful with those."]],
    [['what was today\'s', 'jungwon', 3, [['jungwon', '"You have your shoes on the wrong feet."'], ['jungwon', "I'll do better tomorrow."]]],
     ["i can't find it either", 'jungwon', 2, [['jungwon', "Then neither of us is behind. That's something."]]]], FRESH);
  text('eqie-n-0615', 'minji', '6/15', undefined,
    [['minji', "i don't have a last frame of you"], ['minji', "i went through every card i own. there's nothing. it's like i put the camera down for the one thing"], ['minji', "so i'm shooting first frames instead. you walking into rooms. it's a series now. you've been in six"]],
    [['which room is the best one', 'minji', 3, [['minji', 'the kitchen. you always look like you forgot why you came in']]],
     ['no last frame is fine', 'minji', 3, [['minji', "yeah. i think i'd rather not have one. means it's not cut yet"]]]], FRESH);
  memory('eqie-n-calendar', [], '6/28', '7/14', 'late', 'Iwatodai Dorm · Roof', ROOF, [
    { n: "Everybody in the house had a date they went quiet on. She'd learned to see them coming: a morning somebody didn't finish their rice, an evening somebody stood too long at a window. The day she went, for each of them, wherever each of them had been." },
    { n: "She didn't have one. She sat on the roof in the warm dark and turned the year over and there wasn't a square on it that hurt to look at yet. Twelve months with no anniversaries in them." },
    { n: "Far down, under the town, under everything, the thing that had taken that night from her presumably {!still had it!}. It could keep it. She found she didn't want it back as much as she wanted the empty squares." },
    { n: "She'd put the dates in herself this time. She'd choose what they were for." }
  ], FRESH_M);
  text('eqie-n-0803', 'akihiko', '8/3', undefined,
    [['akihiko', "There's no record of the last time. I've checked with everyone. Nobody has a clean account of it."], ['akihiko', "So there's no time to beat. I've never trained without one."], ['akihiko', "I think I like it. Pier, tomorrow, six. We'll set a first one."]],
    [['six. i\'ll be there', 'akihiko', 3, [['akihiko', "Good. I'm not starting the watch until you are."]]],
     ['no stopwatch tomorrow', 'akihiko', 2, [['akihiko', '...One day. I can do one day.'], ['akihiko', "I'm bringing it. I just won't look."]]]], FRESH);
  text('eqie-n-0910', 'yunjin', '9/10', undefined,
    [['yunjin', "everyone here has a 'last time i saw her' story"], ['yunjin', "i don't. i tried to have one so i'd fit in. i've got nothing"], ['yunjin', "i've got this morning. you had rice on your sleeve. that's my whole file on you and i like it"]],
    [['it was a good morning', 'yunjin', 3, [['yunjin', "it was fine. it was a normal morning. that's the point"]]],
     ['you could have told me about the rice', 'yunjin', 2, [['yunjin', 'and lose my only material? no']]]], FRESH);
  memory('eqie-n-table', [], '10/2', '10/20', 'evening', 'Iwatodai Dorm · Kitchen', 'iwatodaidorm-kitchen-night', [
    { n: "She set the table that night because nobody else had, one bowl after another down both sides, and somewhere around the ninth bowl she noticed she was counting them the way you count something you mean to keep.", sfx: 'plate' },
    { n: "There ought to have been a last supper somewhere behind her. A table she could set this one against. People said *the last time we all ate together* in this house, lately, and each of them meant a different table, and she didn't have one to mean." },
    { n: "So she looked at this one. Properly. Who sat where, whose chair was pulled out crooked, which bowl had the chip. If she ever needed a table to remember, it wasn't going to be one the dark had picked for her. It was going to be this one, and she was going to have picked it." }
  ], FRESH_M);
  text('eqie-n-1114', 'mitsuru', '11/14', undefined,
    [['mitsuru', 'I keep records of everything. You know this.'], ['mitsuru', 'I have no record of the last night. I have a page with the date on it and nothing under the date.'], ['mitsuru', 'I had meant to reconstruct it from the others. I have decided not to. Some pages are better begun than recovered.']],
    [['what goes on it instead', 'mitsuru', 3, [['mitsuru', 'Today, I think. You came down to breakfast. It is a start.']]],
     ['leave it blank, senpai', 'mitsuru', 2, [['mitsuru', 'I shall. With the date. So that we know it was left on purpose.']]]], FRESH);
  memory('eqie-n-kept', [], '12/26', '1/6', 'late', 'Iwatodai Dorm · Her Room', ROOM_N, [
    { n: "The end of the year, and the house too quiet, and she lay in the dark and did the thing she hadn't done since April. She went looking for the last night." },
    { n: "It still wasn't there. Hands, and then the cold stone. She understood a little more now about what lived at the bottom of that cold, and what it liked to keep, and she thought: it has that. Whose grip was last, who was crying, what she'd said. It was down there with everything else that had been taken, folded up small." },
    { n: "It was the one thing of hers it had ever really managed to hold on to. And she had built a whole year on top of the gap without it." },
    { n: "{!*Keep it,*!} she thought, at the floor, at whatever listened under floors. *I made my own.* It was a small thing to be savage about. She was savage about it anyway, and slept." }
  ], FRESH_M);
  text('eqie-n-0129', 'hyein', '1/29', undefined,
    [['hyein', "i can't remember my last look at you"], ['hyein', "i know i had one. it's just gone. like somebody took the one page. so now every time you leave a room i look. properly. in case"], ['hyein', "sorry if it's weird. i'm not going to stop"]],
    [["look all you want", 'hyein', 3, [['hyein', "i will. you're very easy to look at. it's annoying"]]],
     ["none of them are going to be it", 'hyein', 3, [['hyein', "you don't know that"], ['hyein', "...say it again though"]]]], FRESH);
  text('eqie-n-0226', 'fuuka', '2/26', undefined,
    [['fuuka', "I don't have a reading from the last night. I've looked for it in myself all year. It isn't kept anywhere."], ['fuuka', "I used to think that meant I'd failed at something."], ['fuuka', "I'd like to take a new one instead. Could you stand still for a moment? There. That's the one I'm keeping."]],
    [['what does it say', 'fuuka-chenle', 3, [['fuuka', "That you're here. And that you knew I was looking, and stayed still for it."]]],
     ['take another tomorrow', 'fuuka-chenle', 3, [['fuuka', "I will. I'd like a lot of them."]]]], FRESH);
  memory('eqie-n-chosen', [], '3/1', '3/4', 'early', 'Iwatodai Dorm · Her Room', ROOM_D, [
    { n: "The first week of March, and for once she woke before the house did. The uniform was on the back of the door. The light on the ceiling was the light she'd counted from, eleven months ago, when she'd decided to." },
    { n: "She'd come into this year without a last night. No one grip, no one face, nothing she owed an ending to. She had been afraid, at first, that it made her lighter than the rest of them. Easier to lift." },
    { n: "It hadn't. It had made every single thing in the year hers: who she'd sat beside, what she'd answered, which doors. She could have named all of it, in order, and none of it had been handed to her." },
    { n: "Whatever this week turned out to be, there would be a last night in it, and this time she would be there for it, awake, and {_she would know whose hands_}." }
  ], FRESH_M);
})();
