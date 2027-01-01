/* Persona 3: Equinox · Haechan heat pass (Dec 11 2026; Kat: "more spice between Solar and Haechan, depending on if the
   player chose to romance him ... that magnetic pull towards each other"). Data only. Loads after haechan-presence.js and
   before core.js (femc-equinox-game.html). It adds, never replaces.

   The pull: his romance route isn't chosen until rank 8 (12/6), so from April to December the heat runs on what Solar has
   already done with him. PULL_SRC: the rank-2 roof kiss, the rank-3 window kiss or the night she stayed, or a Solstice ending
   on his route (Runners / strangers). Any one of them is enough. The friend route at rank 8 (eqx-hc-friend) turns it off; the
   romance route keeps it on.
     - HOT(hot, cool): ifRomance, else not friend and any PULL_SRC -> hot; otherwise cool.
     - eqx-hc-pull: set silently at the start of every rank scene and hangout when any PULL_SRC is set (texts can only read
       plain flags, so the texts below read it, with noFlags eqx-hc-friend).
   What it adds: six laundry-room hangouts, appended (hangouts cycle by p.hung, so they join the rotation), each a hot
   version and a cool one; six texts from July to November, pull only.
   Rules kept: he never asks her to stay (she does the asking); heat stays sensual and fades out before anything explicit;
   nobody who can die is named; no story event is touched or spent. */
(function () {
  'use strict';
  const hc = (window.FEMC_GAME_LINKS || []).filter(l => l.id === 'haechan' && l.status !== 'stub').pop();
  const TX = window.FEMC_GAME_TEXTS;
  if (!hc) return;

  const PULL_SRC = ['eqx-hc-roof-kiss', 'eqx-hc-window-kiss', 'eqx-hc-stayed-night', 'eqx-from-runners-haechan', 'eqx-from-strangers-haechan'];
  const SET = { ifCount: { of: PULL_SRC, min: 1 }, then: [{ flag: 'eqx-hc-pull' }] };
  const HOT = (hot, cool) => ({ ifRomance: 'haechan', then: hot, else: [{ ifFlag: 'eqx-hc-friend', then: cool, else: [{ ifCount: { of: PULL_SRC, min: 1 }, then: hot, else: cool }] }] });
  const N = n => ({ n });
  const T = (f, t) => ({ s: 'haechan', f, t });
  const S = (f, t) => ({ s: 'solar', f, t });
  const O = (t, notes, then) => ({ t, notes, then });
  const LR = { bg: 'iwatodaidorm-laundryroom-night' };

  (hc.ranks || []).forEach(r => { if (Array.isArray(r.scene)) r.scene.unshift(SET); });

  const hangouts = [
    // 14 · the lock
    [LR,
      { n: "He was sitting on the folding table instead of the dryer, laptop on his knees, and when she came in he didn't look up. He reached out without looking, pushed the door shut behind her with two fingers, turned the little lock, and went on typing.", sfx: 'door-close' },
      T('neutral', "It sticks. You don't lock it, it swings open. It's a ventilation thing."),
      HOT([
        { choose: [
          O("(Leave the lock. Tell him to come here.)", 3, [
            N("He shut the laptop very slowly, the way you'd set down something that might go off, and slid off the table, and came, and stopped close enough that she had to tip her head back to keep looking at him, and didn't touch her. He just stood there being close, on purpose, letting her feel exactly how close, the warmth coming off him and the soap smell of the room and his breathing, which wasn't as even as his face."),
            T('smirk', "{.Say it again. Slower..} I'm sampling."),
            { cg: 'eqx-hc-heat-lock' },
            N("She didn't say it again. She took a fistful of the front of his hoodie and pulled, and he came the rest of the way laughing into her mouth, and the laugh went out of him somewhere in the middle and turned into something else. He backed her against the door they'd just locked, one hand flat on the wood beside her head, the other at her waist, his thumb finding the strip of skin above her waistband and staying there, slow, moving a quarter-inch at a time like he was learning a fretboard."),
            { n: "Footsteps went over their heads, somebody in the hall upstairs on the way to the bathroom, and they both froze, his forehead on hers, his breath coming hot and uneven against her mouth, his heart going so hard she could feel it through two layers of cotton.", sfx: 'steps-wood' },
            T('blushing', "...Ventilation."),
            N("She had to bite his shoulder to keep from laughing. That was a mistake. He made a sound low in his throat that she felt all the way down, and the footsteps went back the other way, and he didn't let her go for a long time after they'd gone.")
          ]),
          O("(Reach back and unlock it. Watch his face.)", 2, [
            { n: "She reached behind her and turned it. He watched her do it with no expression at all, which on him was the loudest expression there was.", sfx: 'latch' },
            T('smirk', "Cruel. Noted. That's going in the file."),
            N("When she left an hour later he caught her wrist at the door, not hard, just held it, his thumb on the inside where the pulse was, and kept it there for exactly as long as it took her to forget why she was leaving. Then he let go and went back to his laptop like nothing had happened, and she stood in the hall with her wrist burning and called him a word in Korean he'd taught her himself.")
          ])
        ] }
      ], [
        { n: "It turned out he meant it. Halfway through the evening the latch clicked loose on its own and the door drifted open on the dark hall like somebody had changed their mind about coming in, and he pointed at it without looking up.", sfx: 'latch' },
        T('neutral', "Ventilation. I don't make things up. Not about doors.")
      ])
    ],
    // 15 · the split lip
    [LR,
      { n: "She came down from the roof with a split lip. Nothing; the Well had swung something at her and she'd been half a step slow. He looked at it from the dryer for one second and then got down and went to the shelf where the first-aid kit lived behind the bleach, and pointed at the dryer, and she sat on it.", sfx: 'hit' },
      T('serious', "Chin up. Don't talk. You're going to talk anyway, but try."),
      HOT([
        N("He stood between her knees to do it, which was the only practical way, he said, and cleaned it with the little wipe that stung, his other hand under her jaw holding her face still and tilted to the light, his thumb resting on the hinge of it. He was very careful. His face was a few inches from hers and completely serious and she watched him not look at her mouth as anything but a cut, and fail, and look anyway."),
        T('neutral', "{....Does that hurt..}"),
        S('neutral', "No."),
        T('smirk', "{~Liar.~}"),
        N("He kissed the corner of it. Barely. Testing, the way you'd touch a stove. She didn't flinch, so he did it again, less barely, and then her hands were in his hair and his were on the dryer either side of her hips and the cut opened again a little and neither of them cared; she tasted copper and the bad can he'd been drinking and him, and he pulled her to the edge of the machine until there was no space left between them at all, and the dryer's warmth came up through the metal into her back while his came into the front of her, and she lost track of which was which."),
        N("When he finally leaned back he had a smear of her blood on his lower lip. He licked it off without thinking, and saw her see it, and went red to the ears for the first time all year."),
        T('blushing', "...Don't. I know. Don't say anything. Hold still, it's bleeding again, that's on me.")
      ], [
        { n: "He cleaned it, and taped nothing because there was nothing to tape, and lectured her the whole time about footwork in a voice like a weather report, and at the end he gave her the cold can from his own hand to hold against it.", sfx: 'can' },
        T('neutral', "Half a step. Next time you take the half a step. I'll be counting.")
      ])
    ],
    // 16 · his hoodie
    [LR,
      N("The hoodie had come out of the wash in her basket. Gray, too long in the sleeves, a burn mark on the cuff from a soldering iron. She'd put it on to come down because the laundry room was cold. She'd had about forty seconds of not thinking about whose it was."),
      { n: "He was on the dryer. He looked at her. He looked at the hoodie. He took his headphones off.", sfx: 'click' },
      T('neutral', "{_...Interesting._}"),
      HOT([
        { choose: [
          O("Is it? Come and get it, then.", 3, [ // Dec 13 2026 (review) (spoken option: plain text, no parentheses or quotes)
            { n: "He got down. He took his time. He came across the little room and took the two drawstrings at her collar, one in each hand, and pulled them, very gently, so she had to come forward a step, and then another, until she was standing right up against him with the hood drawn half shut round her face.", sfx: 'cloth' },
            T('smirk', "{.That's mine..}"),
            S('flustered', "Prove it."),
            { cg: 'eqx-hc-heat-hoodie' },
            N("He let go of the strings and put his hands under the hem of it instead, flat on her bare back, cold for one second and then not, and she gasped and he kissed the gasp, and walked her backwards until her shoulders found the wall; and he didn't take it off her. He seemed to have decided, somewhere in the middle, that he liked it exactly where it was, his hands moving underneath it, slow, up the line of her spine and down again, her name against her neck, the soldering burn on the cuff rubbing her wrist where her arms had gone round him."),
            { n: "The hoodie stayed on, mostly. She took it back upstairs with her. He didn't ask for it back. Two days later she found the other one, the black one, folded on top of her basket, with a receipt in the pocket: *Set.*", sfx: 'page' }
          ]),
          O("(Pretend you have no idea what he's talking about.)", 2, [
            T('neutral', "Mm. Must be a different gray hoodie. With my soldering burn. In my size. That smells like my room."),
            { n: "He put his headphones back on, very calmly, and then lifted one side again.", sfx: 'click' },
            T('smirk', "Keep it. It looks better on the person who isn't me. I'll be thinking about that, by the way. All night. Just so you know what you did.")
          ])
        ] }
      ], [
        T('happy', "Keep it. Honestly. It looks better on someone who isn't me. And you're always cold. It's a public service."),
        N("He went back to his laptop. A while later, without looking up, he rolled the too-long sleeve back off her hand for her so she could hold her can, and went on typing.")
      ])
    ],
    // 17 · the dead light
    [LR,
      { n: "The tube over the machines had been dying for a week, the starter clicking, the light stuttering blue-white and back. Tonight, ten minutes after she sat down, it gave one last long flicker and went out, and the laundry room went black except for the green standby dot on the dryer and the gray square of the back window.", sfx: 'switch' },
      N("{!Not the red.!} She checked; her phone still said the time. Just dark. Just a broken light."),
      T('neutral', "{....Don't move..} I know where everything is. I've been sitting in this room since April."),
      HOT([
        N("She heard him get down. She heard him cross the floor, not fast, finding his way, and then his hand found her knee in the dark, and her hip, and her face, the side of it, his palm cupped there, his thumb at the corner of her mouth."),
        T('neutral', "Checking. I can't see you. {.I have to do it by hand..}"),
        { cg: 'eqx-hc-heat-dark' },
            N("He did it by hand. Her jaw, her throat, the dip at the base of it where her pulse was going, which he found and stayed on, two fingertips, light, and she heard him breathe out when he felt how fast it was. Her collarbone. Her shoulder under the strap of her top. He did it like he was reading something in the dark that he'd wanted to read for a long time, and she sat very still and let him, and then she couldn't sit still, and found his face with both hands and kissed him blind."),
        { n: "In the dark everything was louder. The rustle of cotton. The dryer ticking as it cooled. Her own breath. His, catching every time her hands moved under his shirt. The way he said her name, only once, rough, right against her ear, as if it had got out of him without permission." },
        { n: "When Akihiko came down the stairs with a torch at midnight to see why the breaker had tripped, he found the laundry room door shut, and stood in front of it for a moment, and then, very audibly, went back upstairs and decided to deal with the breaker in the morning.", sfx: 'steps-wood' }
      ], [
        N("They sat in the dark. After a while he started telling her a story, in a low voice, about a recording studio in another life where the power had gone out in the middle of a session and the singer had kept going a cappella in the dark for four minutes, and how it had been the best take of the year, and they'd never been able to use it because there was a dog barking in the background the whole time."),
        T('happy', "Best things always have a dog in them. It's a law."),
        { n: "The light came back on at midnight, when Akihiko found the breaker. They were both still sitting where they'd been. She was surprised at how much she'd liked the dark.", sfx: 'switch' }
      ])
    ],
    // 18 · one track
    [LR,
      { n: "He held out his headphones without a word. The big ones, the good ones, still warm from his head. She put them on.", sfx: 'soft' },
      N("It was the laundry room. The dryer's thump, the hum, the rain or the not-rain. The two of them breathing, recorded some other night. She knew the room's sound now as well as he did."),
      HOT([
        N("Then, under it, so low in the mix she thought she'd imagined it, his voice. {.Talking..} Not to the microphone; to the room, alone, late, some night she hadn't been there. Saying what he'd do if she walked in right then. Slowly, in detail, in Korean first and then, as if he'd decided she might be listening one day, in English. Her hands. Her mouth. The dryer. What it would sound like, after."),
        { n: "She took the headphones off. He was right there, on the dryer beside her, watching her face with the expression of a man who'd done something on purpose and was waiting to find out if it was going to kill him.", sfx: 'set-down' },
        T('blushing', "...That's the B-side. Don't put it on the album."),
        S('flustered', "{~You recorded that.~}"),
        T('neutral', "I record everything. You know that. I just never played anyone that one."),
        { n: "She put the headphones down on the dryer, very carefully, and turned on the warm metal, and climbed into his lap, one knee either side of him, and put her mouth by his ear the way his voice had been by hers.", sfx: 'metal' },
        S('neutral', "Show me which part you'd start with."),
        N("He showed her. He was, it turned out, a man of his word, in the order he'd said it, and the dryer ran under them warm on its turn, and the light stayed on, and the headphones slid off the edge of the machine and hit the floor and played the rest of the B-side to nobody at all.")
      ], [
        { n: "Under it, very low, three soft taps on a dryer lid. Then four. Hers, from another night, looped and built into something with a bass line under it now, and a melody over it that was his.", sfx: 'tap' },
        T('neutral', "You're on it. Rhythm section. Uncredited. Unless you want a credit."),
        { n: "She did want a credit. He wrote it on a receipt in pen and pinned it to the corkboard: *drums: her.*", sfx: 'scratch' }
      ])
    ],
    // 19 · the fourth stair
    [LR,
      { n: "At two he walked her up. He always did; he never said why. Three flights, the hall light on its timer, the fourth stair on the second flight that creaked, that he swore didn't, that they both stepped over without a word.", sfx: 'creak' },
      N("Her door. He stopped a step back from it with his hands in his pockets, the way he always stopped, a very correct distance away, like a boy on a first date in a film."),
      HOT([
        T('neutral', "Night, agasshi."),
        { n: "He didn't go. Neither did she. They stood in the hall with the timer light ticking down above them and looked at each other, and she watched him do the thing he did, the not-asking, the jaw set, the whole of him leaning toward her and staying exactly where it was.", sfx: 'tick' },
        { choose: [
          O("(Take him by the collar and pull him in.)", 3, [
            { cg: 'eqx-hc-heat-door' },
            { n: "She took his collar in her fist and pulled, and he came off the wall like he'd been waiting all year for someone to give him permission, and the hall light clicked off above them on its timer and left them in the dark. He kissed her against her own door. Then her door was open and they were through it and he kicked it shut behind him with his heel without letting her go, and her back met the inside of it, and his hands were in her hair and then lower, and then lower, and she pulled his shirt over his head and he got caught in it and swore into the cotton and she laughed into his chest.", sfx: 'click' },
            N("He stayed. She asked him to. Out loud, with her mouth against his throat. He'd never once asked; he didn't have to. The rest of the night was theirs, and she didn't count anything, and neither, for once, did he.")
          ]),
          O("(Kiss him once, slow, and send him back down.)", 3, [
            N("She kissed him once. Slowly, properly, her hands flat on his chest, long enough that the timer ran out and the light went off and they finished it in the dark; and then she stepped back, and opened her door, and went in, and looked at him through the gap."),
            S('happy', "Fourth stair. Step over it."),
            T('blushing', "...You're going to kill me. I want that on the record. Cause of death: her."),
            { n: "She heard him go down. She heard the fourth stair creak, loudly, all the way up through the floor. She lay in bed grinning at the ceiling for a long time.", sfx: 'creak' }
          ])
        ] }
      ], [
        T('neutral', "Night. Lock it. I'll hear if you don't. I won't, but I'll know."),
        { n: "She locked it. Through the door she heard him stand there a second longer, listening for the click, and then go; and the fourth stair, which he stepped over, out of habit, even on his own.", sfx: 'click' }
      ])
    ]
  ];
  hangouts.forEach(h => h.splice(1, 0, SET));
  (hc.hangouts || []).forEach(h => { if (Array.isArray(h) && h[1] !== SET) h.splice(1, 0, SET); });
  hc.hangouts = [...(hc.hangouts || []), ...hangouts];

  /* ── texts (pull only) ── */
  if (TX && Array.isArray(TX.texts)) {
    const H = t => ({ from: 'haechan', t });
    const R = (t, notes, then) => ({ t, link: 'haechan', notes, then: (then || []).map(H) });
    const text = (id, date, msgs, reply) => ({ id, thread: 'haechan', date, msgs: msgs.map(H), reply, flags: ['eqx-hc-pull'], noFlags: ['eqx-hc-friend'] });
    TX.texts.push(
      text('eqhh-0707', '7/7', ['tanabata. somebody put bamboo in the lobby and everyone has to write a wish on a strip of paper', "i wrote mine in korean so nobody can read it", 'you can read it'],
        [R('what did you write', 3, ['come down and read it', "laundry room. bring the strip. i'm not having it translated by committee"]),
         R('i already read it', 2, ["no you didn't", '...did you', "okay. well. it's not a wish if you're reading it at me. it's a plan"])]),
      text('eqhh-0812', '8/12', ["it's 2am and it's still 30 degrees", "i'm on the roof. it's 29 up here. come be hot somewhere slightly less hot"],
        [R('on my way', 3, ['bring two cans', 'cold ones. not for drinking'])],
      ),
      text('eqhh-0904', '9/4', ['you left your hair tie on my wrist', "not giving it back. it's evidence"],
        [R('evidence of what', 3, ['you know what', "i've been looking at it all day. bad for my grades"]),
         R('keep it', 3, ['i was always going to'])]),
      text('eqhh-0924', '9/14', [ // Dec 13 2026 (Kat's answers) (moved before the 9/23 bridge night; id kept for saves)
        "can't sleep", 'not the bad kind', 'the kind where i keep thinking about the laundry room door'],
        [R('what about it', 3, ['the lock', 'specifically your hand on it']),
         R('me neither', 3, ['good', 'i mean. bad. for you. good for me'])]),
      text('eqhh-1022', '10/22', ["dorm's cold now", "i'm told body heat is the most efficient", 'i read that. in a book. a science one'],
        [R('which book', 2, ["the one where i'm warm. it's short. good ending"]),
         R('come up then', 3, ['fourth stair', "don't say it like that unless you mean it", '...you mean it', 'on my way'])]),
      text('eqhh-1114', '11/14', ['you did the thing with your lip in class today', "when you're thinking", 'i missed a whole page of notes. you owe me a page'],
        [R('how do i pay', 3, ['in person', 'slowly']),
         R('stop watching my mouth', 2, ['no'])])
    );
  }
})();
