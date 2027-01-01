/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI link ranks · PACKET B (ten ranks; bible §13, DO-NOT-OPEN-equinox-act6-bible.md).
   Written Dec 16 2026. Data only, through window.FEMC_GAME_LINK_EXTRAS, in the same shape as links-act6-a.js: each rank
   carries its own `rank: n` (core.js indexLinks places it; files can load in any order), needs no points, is ready from
   its `after` date at the link's usual spot, slot and days, and closes after Fri 4/8/2011. `extMax` is raised to 12
   (17 for Haechan, 11 for the three parents' links). Loaded by femc-equinox-game.html.

   RANKS (10):
     chaewon            12 'roll call'          from Wed 3/23/2011  Club Escapade, evening      reads ifEvent eqx-s6-mutatsu
     sakura             12 'dead air'           from Thu 3/24/2011  Game Panic, evening
     kazuha             12 'turnout'            from Thu 3/24/2011  the flat stones, daytime    reads eqx-kazuha-barre
     eunchae            12 'contact sheet'      from Wed 3/23/2011  the concourse, daytime
     yunjin             12 'the long way down'  from Mon 3/28/2011  the harbor, daytime         reads the ten eqx-bari-* flags (ifCount)
     unknown (Hanne)    12 'one more'           from Thu 3/31/2011  the station steps, evening  narration only, no speaker lines
     haechan            17 'the long dark'      from Thu 3/24/2011  the laundry room, evening   romance / friend (ifRoute); friend reads ifTaken
     parents-runners    11 'autumn'             from Thu 3/31/2011  the mall fountain, evening
     parents-strangers  11 'autumn'             from Thu 3/31/2011  the bathhouse, evening
     parents-hoax       11 'autumn'             from Thu 3/31/2011  the shrine grounds, evening
   Flags set: none. No tallies. Choice notes are kept for the meter's look only (these ranks need no points).

   RULES KEPT: six, never five. The place has no name. Haechan has remembered since 3/20 and talks exactly as before: no
   speech, no awe, a little smug about the dark; he never says what he is. His romance version is warm and close and cuts
   away. Hanne speaks in italic narration. The parents know nothing and never will: a strange spring, a daughter who was
   quiet. Nobody asks her to stay. Solji and Jaesang, Taejoon and Miseon, the Kims: Personaverse habits only, nothing from
   a book. Mitsuru is not mentioned in this file (she may be gone after 3/27).
   The dark: from 3/20 the night comes at 19:42 and is a little longer each night (2:10 on 3/23, 2:40 on 3/24, 5:40 on
   3/31), so the evening ranks from 3/24 on are in real dark; the daytime ranks are in the held noon.

   // NEEDS: nothing new. Every background here has a file (Hanne's rank uses eqx-station-steps-night).
   [INVENTED — confirm]: Chaewon's chalk rings and her two notebooks (the count of those who answer, the names of those
     who don't) and the rule she writes; the cabinets going silent when the dark comes and Sakura's four-minute tape of
     nothing; Kazuha's unearned turnout and how she hands it on (a barre learned back from Solar's bad pliés, or begun
     again at first position); Eunchae's contact sheets (thirty-six frames a roll, Solar blurred in every one) and the
     grease pencil; Yunjin's right arm going gray-cold a little further with each one she walks down ("the fare"); Hanne's
     set list of one; Haechan's crossed-off list and the nightly figures; Jaesang's two-column page with one line each;
     Miseon's jar set aside; Mrs. Kim's planner left blank from April to October, the fortune gone blank in her purse, and
     Mr. Kim's number sixty-one (half blessing). */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const add = (id, rank) => { const x = (X[id] ||= {}); x.ranks = [...(x.ranks || []), rank]; x.extMax = Math.max(+x.extMax || 0, rank.rank); };
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, notes, then) => ({ t, notes, then: then || [] });
  const R = (romance, friend) => ({ ifRoute: 'romance', then: romance, else: friend });
  const WALKS = ['hata', 'tanabe', 'nozomi', 'ishida', 'kubo', 'sakai', 'edogawa', 'ueda', 'kanda', 'bunkichi'].map(w => 'eqx-bari-' + w);

  /* ── Chaewon · 12 · roll call ── */
  add('chaewon', { rank: 12, after: '3/23/2011', title: '12: roll call', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
    { bg: 'clubescapade' },
    N("She had chalk on her skirt. White, in a handprint on the hip, where she'd wiped her fingers. She was in the cloakroom booth with the hatch down and a map of Iwatodai pinned flat under four coat-check tokens, and she didn't look up when Solar came round the half door."),
    T('chaewon', 'neutral', "Nineteen. Then seventeen. Then twenty-two. Then, and I want you to appreciate this, nineteen again, but a different nineteen."),
    N("The map was covered in pencil. Small rings, each with a number, down the shopping street and along the station front and out toward the bridge. Some had been rubbed out and redrawn a street over. Some had a second number written above the first, and a third above that."),
    T('chaewon', 'neutral', "I went out at noon to count the ones who've stopped. Properly. Street by street, like a census. I thought, somebody should have the number. I'm the one with the counter."),
    T('chaewon', 'sad', "It won't stay. I do the strip mall and get seven, and I do the station and get six, and I come back along the strip mall and it's nine. Two more went while I was at the station. Or two of mine have walked off. Some of the white ones still walk, did you know? They walk till they get where they were going, and then they stop."),
    T('chaewon', 'sad', "So which do I count? The ones standing? The ones who are white and haven't stood yet? Eunchae says a third of the town comes out sharp on her film. Is that my number? Is it a third?"),
    N("She put the chrome counter on the map. Its little window said *0022*. She turned it face down."),
    T('chaewon', 'neutral', "I've never had a count I couldn't close. I was counting them like coats. So many in, so many out, and a ticket for each."),
    { ifEvent: 'eqx-s6-mutatsu', then: [
      N("Out past the hatch, at the end of the bar, the black robe sat on its stool with the glass still raised. Somebody had drawn a ring round the legs of the stool, in white chalk, and written in it. *MUTATSU. 3/17.* It was her square hand, the one that pressed hard.")
    ] },
    N("She took a stub of chalk out of her cardigan pocket and rolled it between her fingers."),
    T('chaewon', 'neutral', "I started doing this yesterday. Somebody told us not to move them. Fine. But the street sweeper goes round them, and the pigeons sit on them, and by Friday nobody will remember that one was the man from the key shop. So I draw a ring. And I ask whoever's near, and I write the name."),
    T('chaewon', 'neutral', "That part stays. You'll notice. A name doesn't change when I walk back past it."),
    C(O("Then don't count them. Name them.", 3, [
        T('chaewon', 'neutral', "...Yes. I'd got there. I wanted to hear whether it sounded cold, said out loud."),
        T('chaewon', 'happy', "It doesn't. It sounds like the opposite of a coat check.")
      ]),
      O("What do you want the number for?", 3, [
        T('chaewon', 'neutral', "So that it's finite. So I can say, it's twenty-two, and twenty-two is a thing six people can do something about."),
        T('chaewon', 'sad', "It isn't twenty-two. It's a town. I wanted it small enough to hold in one hand. That's all a counter is."),
        N("She turned the chrome one face up again and looked at it without any fondness.")
      ]),
      O("(Take the chalk. Ask her where the next one is.)", 2, [
        N("She held her palm out. Chaewon looked at it, and then put the chalk in it, and folded Solar's fingers over, as she'd have handed over a float at the end of a shift."),
        T('chaewon', 'neutral', "Outside the pharmacy. A woman with a pushchair. The baby's all right, the baby's furious, his aunt has him. I haven't got her name yet.")
      ])),
    N("She had two notebooks on the counter. Solar hadn't seen them side by side before. The old one, with RULES in it, soft at the corners. And the new one from her other pocket, with a black cover. She opened the new one. Names, down the page, one to a line, each with a street and a date. There was no number in the margin. She had ruled the margin and left it empty."),
    T('chaewon', 'neutral', "This is the one I don't count. It's just who. I'll keep it till somebody can tell me what it was for."),
    N("She opened the old one to a fresh page, and squared it."),
    T('chaewon', 'neutral', "And this is the one I do. I worked it out on the walk back. You can only count what answers. That's what a roll is. It's not me looking at you and making a tick. It's me asking, and you saying."),
    T('chaewon', 'serious', "The thing up there counts us without asking. That's the whole difference. It looked down and went, six, lovely, hold still."),
    N("She wrote the date at the top. Then a column of six short lines, and, well over to the right, by itself, the wide one. She didn't write any names. She held the pen over the first line and looked at Solar."),
    T('chaewon', 'neutral', "I'm going to ask you every night. You're going to find it tiresome. Here?"),
    T('solar', 'neutral', "{.Here.}."),
    N("A tick. It was small, with a flick on it. It was the tick from a dance camp, down a column headed with a dash."),
    T('chaewon', 'happy', "One.{|} See, that I can close."),
    { n: "She picked the chrome counter up and thumbed it back to nothing, and clicked it once, and set it in front of Solar with the window showing. *0001.* Out in the club the music went on, low and blue, round a man in a chalk ring. She had five more to ask before she slept. She'd get an answer from each, and the same number at the end as the night before. She put the lid on her pen as if it were the best thing that had happened to her all week.", sfx: 'click' }
  ] });

  /* ── Sakura · 12 · dead air ── */
  add('sakura', { rank: 12, after: '3/24/2011', title: '12: dead air', place: 'Paulownia Mall · Game Panic', time: 'Evening', music: 'city', scene: [
    { bg: 'gamepanic-inside' },
    N("There was a kitchen timer on the control panel of the old fighting cabinet. A white plastic one, shaped like an egg. Sakura sat in front of it with her hands flat on her knees and her lips pressed shut, and every machine in the room was talking in her voice."),
    N("*—oh, and that's the punish, she's been waiting all round for that—* *—coming up on the hairpin, watch the inside line—* *—two credits left and a dream—*"),
    N("She saw Solar. Her eyes went wide. She pointed at the egg, and held up her whole hand, and then two fingers. The timer said seven seconds."),
    N("At eleven she broke."),
    T('sakura', 'neutral', "Eleven! Did you see? That's a personal best. Sit, sit, co-caster's side. I've been here since five. My first go was four seconds and I said *okay so* before I knew I'd opened my mouth."),
    T('sakura', 'neutral', "I'm practising not narrating. It's a drill. You wind the egg, you sit, you don't call anything. Not out loud and not in your head. The head's the hard part. In my head I've got a lower third and a replay."),
    T('sakura', 'sad', "Do you know I've never done it? I worked it back. I talked in my cot. My mother says I used to commentate my own bath."),
    N("The cabinet in front of her called a combo, fondly, in her voice, and found a word for it that she'd have liked."),
    T('sakura', 'neutral', "And that's why I have to learn. Because that's never going to shut up. It'll fill every gap I leave, for ever, better than I would. So the only thing I've got that it hasn't is the gap. I can leave one. It can't."),
    T('sakura', 'neutral', "Wind it. Thirty seconds. Don't help."),
    C(O("(Wind it. Sit in it with her.)", 3, [
        N("She wound the egg. It ticked. Sakura shut her mouth and looked straight ahead at the dark glass, and Solar looked at it too, at two girls on two stools, and didn't say anything."),
        N("At nine seconds Sakura's knee began to go. At fourteen her mouth opened and she shut it with her fingers. At nineteen she made a small high noise through her nose."),
        T('sakura', 'happy', "{^Nineteen!^} That's with a witness! That counts double!")
      ]),
      O("What are you scared is in the gap?", 3, [
        T('sakura', 'neutral', "Me. Obviously. Just me, sitting there, without the voice-over. I've never met her. What if she's boring?"),
        T('sakura', 'sad', "What if I stop telling it and it turns out nothing was happening? That's the actual one. That I've been making my whole life sound like a final.")
      ]),
      O("(Put your hand over her mouth.)", 2, [
        N("She reached across and laid her palm over Sakura's mouth. Sakura's eyebrows went up to her fringe. She said something long and indignant into the hand, and then stopped, and breathed through her nose, and her shoulders came down an inch."),
        N("Solar counted twenty and took the hand away."),
        T('sakura', 'neutral', "That's cheating. Do it again later.")
      ])),
    N("The clock over the change counter said nineteen forty. Sakura glanced up at it, and wound the egg all the way round, to the hour, and set it down."),
    T('sakura', 'neutral', "Okay. Watch this. This is the bit I actually brought you for."),
    N("Nineteen forty-one. The cabinets talked. Up on the mezzanine something won a jackpot and her voice congratulated it."),
    N("{_Nineteen forty-two_}."),
    N("It was like a hand closing on a throat. Every speaker in the room stopped in the middle of a word. The screens stayed lit, and the demo fights went on, small and bright, with their own tinny punches; and over them there was nobody. Up the stairs and out through the mall doors, the white was gone from the glass."),
    N("Sakura had her mouth open.{|} She shut it."),
    { n: "The egg ticked. A coin dropped somewhere in a machine. A long way off, in the atrium, a shutter came down. Solar could hear her own sleeve when she moved. She could hear Sakura swallow.", sfx: 'tick' },
    N("It went on. One minute. Two. Sakura sat rigid, then less so. Her hands turned over on her knees. At some point she looked sideways, and Solar was looking back, and neither of them had a thing to say about it, and for once that was all it was. Sakura's ears went slowly red."),
    N("She reached into her jacket without a word. The dictaphone. She set it on the panel between them, and pressed the red key, and the little wheels began to turn."),
    N("They sat in it till the tape clicked off."),
    T('sakura', 'neutral', "Four minutes."),
    N("Her voice had come out hoarse, and unready, and a size too small for the room."),
    T('sakura', 'neutral', "He does that. The other one. Every night at nineteen forty-two he takes the mic off it. I don't think he knows he's doing me a favor. Don't tell him, he's unbearable enough."),
    T('sakura', 'happy', "That's the best tape I've ever made. There's nothing on it. I'm going to label it."),
    { n: "She popped the cassette and wrote on the paper strip with the pen from behind her ear. She showed it. *3/24. SAKURA AND SOLAR. DEAD AIR. (4:00)* Then she put it in Solar's hand and closed her fingers on it, as she had with the other one.", sfx: 'click' },
    T('sakura', 'neutral', "Keep it with the first one. If I ever sound finished, play me that. That's what I sound like when I'm in it.")
  ] });

  /* ── Kazuha · 12 · turnout ── */
  add('kazuha', { rank: 12, after: '3/24/2011', title: '12: turnout', place: 'Naganaki Shrine · Flat Stones', time: 'Daytime', music: 'tender', scene: [
    { bg: 'eqx-naganaki-flat-stones' },
    N("Kazuha was on the fifth stone with her leg in the air."),
    N("It wasn't a stretch. She was standing on one foot, quite still, with the other leg lifted behind her and above her head, and her arms out, and her spine in one long line from her heel to her fingers. She held it. A pigeon walked round the stone. The stone ran a little to the river, as it always had, and her standing ankle wasn't correcting for it at all."),
    T('kazuha', 'neutral', "Solar-senpai. Count for me, please. How long can you bear to watch?"),
    N("Solar counted to forty. The leg didn't shake. The fingers didn't tremble. Kazuha brought it down in one slow piece, as if it were being lowered by someone else, and closed her feet. Heels together. The toes pointed east and west."),
    T('kazuha', 'neutral', "I woke on Monday and my hips were open. I got out of bed and my feet were like that on the floor."),
    T('kazuha', 'neutral', "You know what I lost here. It went a little at a time, all summer. In August I couldn't find fifth position with a map. In November I fell off this stone doing something a child can do. I made my peace. My grandmother says the body is older than the weather report."),
    T('kazuha', 'sad', "And now I have turnout I never had. Not at twelve, not at fourteen, not on the best day of my life. My teacher in Osaka used to push my knees apart with her foot and say, *more, Nakamura, you're a door half shut.* I'm wide open. It doesn't hurt. It should hurt. It hurt everybody I ever knew who had it."),
    N("She looked down at her own feet with a troubled, polite expression, as at a gift of the wrong size from an aunt."),
    T('kazuha', 'neutral', "I haven't done one barre for this. Not one morning. Someone has reached in while I slept and turned my legs in their sockets, like the legs of a doll."),
    C(O("Does it feel like yours?", 3, [
        T('kazuha', 'neutral', "It feels like wearing somebody's shoes who has better feet. They fit. That's what frightens me. They fit so well I'll forget."),
        T('kazuha', 'serious', "In a month I'd be telling people I worked for it. I would believe it. That is how it takes you, I think. Not by force. By being comfortable.")
      ]),
      O("It's beautiful, though.", 2, [
        T('kazuha', 'happy', "It's very beautiful. Thank you. I looked in the shrine office window for ten minutes this morning and I was ashamed of how long."),
        T('kazuha', 'neutral', "That's why I can't keep it. If it were ugly I could keep it for a joke.")
      ]),
      O("Can you give it back?", 3, [
        T('kazuha', 'neutral', "I asked. I stood here on Tuesday and said, very clearly, no thank you. Nothing happened. It doesn't take returns."),
        T('kazuha', 'neutral', "So I'll have to give it the other way. The way you give back a favor you never asked for. You pay for it anyway.")
      ])),
    { ifFlag: 'eqx-kazuha-barre', then: [
      T('kazuha', 'neutral', "You still have mine. Don't you? From August. At the stone lantern. I gave you the barre to hold because it was leaving me, and you've held it eight months."),
      T('kazuha', 'happy', "You were so bad at it. I've never said. Your pliés went out over your toes and you stuck your chin forward like a hen."),
      { n: "She stepped down off the fifth stone and went to the lantern, and put one hand on it, and turned round.", sfx: 'steps-grass' },
      T('kazuha', 'neutral', "Teach it to me. Yours. The way you've kept it. I want to learn it off you from the beginning, with the hen in it."),
      N("So Solar did. She stood at the lantern and showed what her legs remembered. Heels together, as far as they'd go, which wasn't far. Down, with her knees wandering. Up, with a lurch. Kazuha watched very gravely. Then she closed her perfect feet in to a small, mean angle, a beginner's angle, and held them there by force, with the muscle standing in her thigh, and copied it."),
      N("It cost her. Solar could see that it cost her. It took more strength to hold those hips half shut than it would have to let them fall open. A flush came up her neck. At the bottom of the fourth plié her knee shook."),
      T('kazuha', 'happy', "There. Did you see? That's mine. That shake. I've missed it since Monday.")
    ], else: [
      T('kazuha', 'neutral', "I'm going to start again. From the first day. As if I had none of it."),
      N("She stepped down off the fifth stone and went to the stone lantern, and put one hand on it. She closed her perfect feet in to a small, mean angle, the angle of a child of six on her first morning, and held them there by force, with the muscle standing in her thigh."),
      T('kazuha', 'neutral', "Count me in, please. Slowly. A teacher's count. And say *again* when it's poor."),
      N("Solar counted. Kazuha went down, with her knees held narrow, and up. It cost her. It took more strength to hold those hips half shut than it would have to let them fall open. A flush came up her neck. At the bottom of the fourth her knee shook."),
      T('solar', 'neutral', "{_Again_}."),
      T('kazuha', 'happy', "Yes. Thank you. That's mine. That shake. I've missed it since Monday.")
    ] },
    T('kazuha', 'neutral', "An hour every morning. Here, in the white, where it can watch. I'll earn it backwards. I'll put in every day I didn't pay for it, and when I've paid I'll see what I'm owed, and I expect it will be much less than this."),
    T('kazuha', 'neutral', "I'd sooner have the less. I'll know where each inch came from."),
    N("She did twenty more. Her hair came down. The saucer of rice sat on the sixth stone, a little crooked, and the sixth stone leaned toward the row. When she'd finished she stood with her hands on her knees, breathing like a runner, and looked up, and smiled with her whole face."),
    T('kazuha', 'happy', "Tomorrow my legs will ache. I haven't been so pleased in weeks. Will you come and say *again*?")
  ] });

  /* ── Eunchae · 12 · contact sheet ── */
  add('eunchae', { rank: 12, after: '3/23/2011', title: '12: contact sheet', place: 'Port Island Station · Central Concourse', time: 'Daytime', music: 'city', scene: [
    { bg: 'station-concourse-busy' },
    N("The floor of the concourse was papered. From the foot of the big clock nearly to the ticket gates, in rows, edge to edge, lay sheets of glossy paper the size of a school folder, each one ruled into small dark squares. Eunchae was crawling along a row on her hands and knees with a magnifier in one eye and a red grease pencil behind her ear."),
    N("Nobody stepped on them. A third of the people crossing that floor were where they were going without having gone, and the rest had learned to walk round a girl."),
    T('eunchae', 'happy', "Solar-unnie! Shoes! No, keep your socks, socks are fine. Come in at June, it's by the pillar."),
    T('eunchae', 'neutral', "They're contact sheets. You lay the whole roll on the paper and print it the size it is. Thirty-six on a sheet. It's every single frame, even the ones where I had the cap on. I've never printed them all before. The man at the lab gave me a look."),
    T('eunchae', 'neutral', "This is the year. All of it. Not the long ones, the ordinary ones. Everything I shot from the day we got here."),
    N("Solar got down on her knees at the end of June. The squares were the size of postage stamps. She had to bend close. A front gate under a tree. A long table. Five girls on a veranda, pulling faces. A dog. A boy asleep on a train with his mouth open."),
    N("She knew all of it. She'd been in the room for most of it. She went along the row on her knees, July, August, the typhoon week, looking for herself the way anybody does."),
    T('eunchae', 'neutral', "Take your time. I want to see if you see it. I only saw it last night, and I took them."),
    N("She was in a great many. Once she'd found the first she found them all. And in every one she was the thing that hadn't held still."),
    N("Here was the long table, and five faces turned to the lens, sharp, mid-laugh; and at the end of it a smear in Solar's colors, leaning out of frame to pass somebody a dish. Here was the school roof, three people posed against the fence, and a blur at the edge that was her arm, reaching to pull a fourth in. Here was a festival. Here was a hospital corridor. A birthday. In frame after frame there was a streak of dark hair where she had turned to look at someone, the back of a head, or a hand going out, or half a face gone soft with speed. She was already on her way to whoever was beside her."),
    N("There were more than a thousand squares on that floor. She was not looking at the camera in one."),
    T('eunchae', 'happy', "{^You see it!^} You went quiet! That's the face I did!"),
    T('eunchae', 'neutral', "I used to think I was just bad at you. I'd get the sheet back and go, ugh, Solar moved again. I've got a whole year of *Solar moved again* in my handwriting on the backs."),
    T('eunchae', 'neutral', "And then last night I had them all out on the floor of our room and Kazuha-unnie stepped over them to get to the window and said, *she's always going toward someone*. Like it was nothing. And went and did her stretches."),
    C(O("I ruined a year of your pictures.", 2, [
        T('eunchae', 'surprised', "No! No, no. Unnie. {!You're the only bit that's alive!}!"),
        T('eunchae', 'neutral', "Everybody else is doing their camera face. Even me, when I set the timer. You never once stopped what you were doing to be in my photo. You were too busy being in the room.")
      ]),
      O("Which one's the worst?", 3, [
        N("Eunchae went straight to it, on her knees, and put a finger on a square in October."),
        N("It was the front hall of the dorm. Somebody stood in the doorway in a wet coat, sharp, startled, just arrived. And across the whole left half of the frame ran a long pale smear, like a thumb drawn through paint. It was Solar, crossing the hall at a run to get to them."),
        T('eunchae', 'happy', "You're not even a person in that one. You're just a direction. It's my favorite thing I've ever taken.")
      ]),
      O("(Find the first one she ever took of you.)", 3, [
        N("She went back to the pillar, to the first sheet of all, and bent over it. Frame one was a thumb. Frame two was a ceiling. Frame three was a long table, and strangers at it, and four girls squinting into a new lens with their bags still by the door."),
        N("At the right-hand edge of frame three there was a blur with an arm out. A bowl was going down the table in it, toward somebody who hadn't asked yet."),
        T('eunchae', 'neutral', "I'd been in the house nine minutes. I didn't know your name. You're in it before I'd even worked out the focus.")
      ])),
    N("She took the grease pencil from behind her ear. All over the floor, Solar saw now, small red rings had been drawn on the sheets, one to a frame, sometimes three to a roll. She had ringed every blur."),
    T('eunchae', 'neutral', "That's how you mark the ones to print big. You circle the keepers. I've circled you two hundred and eleven times and I'm only up to November."),
    T('eunchae', 'serious', "The one on the stage, that it made. The one who wasn't leaving. She'd have come out so sharp, unnie. You could have counted her eyelashes. I'd have had a perfect picture of you every single time, and it would have been of nobody, because the you bit is the bit that won't wait for the shutter."),
    T('eunchae', 'happy', "So it's the best thing about you. I've decided. I'm the photographer, I get to say."),
    N("She held out the grease pencil. Solar took it. Eunchae pointed, with her chin, at a square near her knee: the two of them on this floor last week among the albums, a pink smear with a grin in it and a soft shape the color of a shirt."),
    N("Solar drew the ring herself. It came out lopsided. Eunchae made the sound she made over puppies, and lay down flat on her stomach beside the newest sheet, and began to count her circles again from the beginning, aloud, losing her place whenever anyone she knew went by.")
  ] });

  /* ── Yunjin · 12 · the long way down ── */
  add('yunjin', { rank: 12, after: '3/28/2011', title: '12: the long way down', place: 'Port Island · Harbor', time: 'Daytime', music: 'tender', scene: [
    { bg: 'eqx-harbor' },
    N("Two cans on the seawall again. The peach one was Solar's. She had hated it the first time and she hated it now, and Yunjin watched her take the first mouthful with open enjoyment."),
    N("Yunjin's can was by her left knee. She opened it left-handed, with her teeth holding the rim. Her right hand was in the pocket of the gravel-colored jacket. It had been in that pocket when she came along the wall, and when she sat. She'd bought the drinks with the other one."),
    T('yunjin', 'neutral', "You've clocked it. Good. Saves me the wind-up."),
    T('yunjin', 'neutral', "Left's yours. I told you that. I never said what the right was for, because I didn't know. I thought it was just the side I carried the shopping."),
    { ifCount: { of: WALKS, min: 1 }, then: [
      N("She took the hand out and laid it on her knee, palm up, in the white light."),
      { ifCount: { of: WALKS, min: 5 }, then: [
        N("It was gray to the elbow. She'd pushed the sleeve up to show. It wasn't the white of the people in the chalk rings: that was smooth, and this had every line in it still, the creases of the palm, a scar on one knuckle, the small hairs on the forearm. It was only that the color had gone out, as it goes out of a hand held in cold water. Above the elbow it shaded back, through the gray of a pigeon, into her own arm.")
      ], else: [
        N("It was gray to the wrist, like a glove. It wasn't the white of the people in the chalk rings: that was smooth, and this had every line in it still, the creases of the palm, a scar on one knuckle. It was only that the color had gone out, as it goes out of a hand held in cold water. At the wrist bone it shaded back into her own.")
      ] },
      T('yunjin', 'neutral', "It doesn't hurt. Don't make the face. It's cold, that's all, and it's a bit slow. I dropped a spoon this morning."),
      T('yunjin', 'neutral', "It's the rope hand. I go down first and I hold it steady at the bottom, and each of them comes down it past me. Every one that goes by takes a little of the warm. I can feel them do it. It's like standing in a doorway when somebody carries a block of ice through."),
      T('yunjin', 'neutral', "A knuckle for the first one. I thought I'd slept on it.")
    ], else: [
      N("She took the hand out and laid it on her knee, palm up, in the white light. It was her hand. It was brown and square with a scar on one knuckle. Only the tips of the fingers were wrong: gray, to the first joint, as if she'd dipped them in ash."),
      T('yunjin', 'neutral', "That's from Saturday. From taking that one flower off you for half a minute, to get it inside my coat. Half a minute, and it's not come back."),
      T('yunjin', 'neutral', "So that's what it's going to be. I hold the rope at the bottom and they come down past me, and each one takes a little of the warm with them on the way by. I haven't walked one yet. I've only stood near the door. I wanted you to see the price before we start, and not after.")
    ] },
    C(O("(Take it in both of yours.)", 3, [
        N("She took the gray hand in both of hers. It was as cold as a railing. Yunjin let out a breath through her teeth, and her fingers closed, slowly, a half second after she'd told them to."),
        N("Where Solar's palms were, the gray warmed. It didn't go. A faint flush came up under it, like a coal under ash, and stayed for as long as she held on."),
        T('yunjin', 'happy', "Oh, that's unfair. That's a hot water bottle. Don't let go for a minute. I'm not proud.")
      ]),
      O("Then stop. We'll find another way down.", 2, [
        T('yunjin', 'neutral', "There isn't one. I looked. I'm the one it opens for. It's my name on the job, Sol, it was on it before I had a name."),
        T('yunjin', 'serious', "And don't you dare do the thing where you take it off me to be kind. That's its trick. It'd have this arm pink by teatime if I asked, and every one of them would stay standing in the street.")
      ]),
      O("What's it buying?", 3, [
        T('yunjin', 'neutral', "A row. A place with their name on it, and somebody who walked them to it and said goodnight."),
        T('yunjin', 'neutral', "As against stood in a street till the light changes and then dying over again, however they did it the first time, with nobody there. I've seen how some of them did it the first time. I'd pay more than an arm.")
      ])),
    T('yunjin', 'neutral', "It's a fare. That's how I think of it. You don't get across for nothing, nobody ever did. Somebody has to pay, and it shouldn't be them. They've paid."),
    T('yunjin', 'neutral', "The old women where I grew up had a story about a girl who went down to fetch something for people who'd thrown her out. She did nine years of laundry for it. Carried water. Cut wood. Nobody in the story ever says *that's not fair*. I used to hate that story. I thought she was a mug."),
    T('yunjin', 'happy', "She's not a mug. She's the only one in it who gets to walk both ways. That's the wage. You pay on the way down and they let you back up."),
    { n: "She picked the can up, with the gray hand, on purpose. It took her two tries to close on it. She drank, and made the face, and set it down, and looked at the fingers as you'd look at a new dog.", sfx: 'set-down' },
    T('yunjin', 'neutral', "I'll tell you the part I mind.{|} It's not the cold."),
    T('yunjin', 'sad', "It's that it's this side. The outside one. I've had a draft on my left my whole life, and you shut it, and now there's one on the right, and that one's not going to shut. It's not meant to. That's the door I hold."),
    N("She shifted on the wall. Her left shoulder came over against Solar's, the full weight of it, as it always did. On her other side there was only the flat white water, and the gull."),
    T('yunjin', 'neutral', "So you stay where you are. Left. That's all I'm asking you today. I can do the right if I've got the left."),
    T('solar', 'neutral', "{.I'm here.}."),
    T('yunjin', 'happy', "I know you are. I can tell without looking. I just like hearing you say it. Finish your peach."),
    T('solar', 'neutral', "It's disgusting."),
    T('yunjin', 'happy', "Isn't it? Tomorrow's grape.")
  ] });

  /* ── Hanne (link id 'unknown') · 12 · one more ── she has no speaker lines; what she says is narration ── */
  add('unknown', { rank: 12, after: '3/31/2011', title: '12: one more', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
    { bg: 'eqx-station-steps-night' },
    N("It was dark on the steps. Properly dark, with the lamps on and moths at them, and the stone cold through her jeans. The night had come at nineteen forty-two and would last until gone one. Hanne had waited for it. She had said *night* in the autumn and she had meant this."),
    N("She sat halfway up in the blue coat. The viola was out, across her knees. The strip of blue cloth ran from her right wrist to the frog of the bow, lopsided, tied with her teeth. Below her on the steps stood the six or seven who always came, with their shopping; and two of them were white, and stood in rings of chalk with their names beside their shoes."),
    N("Her foot came out when Solar sat, and pressed against her hip."),
    N("*You have my flower,* Hanne said. *Not you. The tall one with the cold hand. She carries it here.* She touched her own chest, inside the coat. *I feel it in the dark. It pulls like a tooth.*"),
    N("*She has not asked me. I see her on the other side of the street some nights with her hands in her pockets, and she does not cross. She is waiting until I want to be asked. That is good manners. I did not expect manners.*"),
    N("She turned a peg. She did it with the new fingers, and frowned at how easily it went."),
    N("*I will tell you what I have been doing. I have been making a list. I am told that your small one makes lists.* The corner of her mouth moved. *Mine has one line.*"),
    { n: "She drew a paper from her sleeve. It was music paper, a strip torn from the foot of a page, and on it, in a hand Solar couldn't read, a single line of writing and nothing else.", sfx: 'page' },
    N("*It says: one more. That is the whole program.*"),
    C(O("One more what?", 3, [
        N("*One more evening that I choose,* Hanne said. *I chose one thing, I told you. They took it and they said, there, there. So I will choose another, and this time I will do it slowly and in front of people, so that nobody can say that she did not mean it.*")
      ]),
      O("You want to go back.", 3, [
        N("*To my row. Yes. Do not look like that. It is my row. I lay down in it and it was the first bed I ever made myself.* The shoe pressed. *But not tonight. I am not finished. I have found that I am owed one evening, and I am going to collect.*")
      ]),
      O("(Wait. Let her get to it.)", 2, [
        N("Solar waited. Hanne looked at her sidelong, the quick gray glance, and something in it eased."),
        N("*You have learned not to help,* she said. *Good. It took you long enough. Listen, then.*")
      ])),
    N("*I played on these steps half a year,* she said. *For whoever stopped. A baker. A woman with a dog. They are kind and they do not know what they are hearing. I played them one tune with a hole in it and they clapped the hole.*"),
    N("{.*I have never played for anyone who knew me.*.}"),
    N("She said it to the scroll of the viola. Her voice was level."),
    N("*My mother listened for mistakes. My teacher listened for my mother. I have been alive twice now, and nobody has ever sat down in front of me and wanted to hear what I would do.*"),
    N("*There are six of you. I have counted too. I do not know what you are to each other and I do not wish to be told. I know that when one of you sits down the other five look to see where.*"),
    N("*You are the only six in this town who look at me as if I were an accident. Everyone else thinks that I am a kindness.*"),
    N("The bow lay across her knee. She picked at the blue knot."),
    N("*So. One evening. Before the tall one asks. I want the six of you on these steps, sitting. Not standing with shopping. Sitting, with nothing to do. And I will play you what I have. Not the caprice. The fingers may keep the caprice. I will play the slow one, with my hole in it, and one other that I have been making since I came back and that these hands do not know yet.*"),
    N("*It will be bad in places. I want that understood. I am practicing it badly on purpose so that it stays mine.*"),
    N("*And then I will put this in its case, and I will stand up, and I will go across the street to her and say: now. Ask me now.*"),
    C(O("We'll come. All six.", 3, [
        N("Hanne nodded, once, like a woman closing a purse."),
        N("*Bring the other one, too, if he likes,* she said. *The dark one. He may stand at the back. He will anyway. It is his evening that I am borrowing.*")
      ]),
      O("What if we want to keep you?", 3, [
        N("*You will,* Hanne said. *I am counting on it. I would be insulted otherwise.* She looked at Solar fully, for a long time for her. *Want it. Want it with your teeth. And then sit on your hands and let me go down that rope on my own feet. That is the whole of what I am asking. It is what nobody did.*"),
        N("*You did it once already. You cried, I am told. You may cry again. I will not mind.*")
      ]),
      O("Play me the new one now.", 2, [
        N("*No.* It came very fast, and then she breathed out through her nose. It was almost a laugh. *No. You are greedy. It is not ready, and you are one, and I asked for six. You will wait like everyone.*"),
        N("*But I will tell you how it begins. It begins on the open string. The sour one.*")
      ])),
    N("She folded the strip of music paper and held it out. Solar took it. The one line of writing meant nothing to her eye. She knew it anyway, as she had known the tag on a flower."),
    N("*Give it to the small one who counts,* Hanne said. *She will want it in a book. Tell her that it is not a list of who. It is a list of when.*"),
    { n: "Then she lifted the viola to her shoulder, and set the bow, and played for the people on the steps, as on any night. The long slow thing. The baker stood with his bag. The woman with the dog stood. The two in their chalk rings stood and smiled. At the end of the phrase she lifted her hand from the neck, and left the gap, and the open string rang on in the cold and went sour.", sfx: 'pluck' },
    N("Across the street, under the awning of the shut bakery, somebody tall leaned on the wall with her collar up and one hand deep in her pocket. She didn't cross. Hanne didn't look. The shoe stayed against Solar's hip, and pressed, once, in time.")
  ] });

  /* ── Haechan · 17 · the long dark ── he has remembered since 3/20 and reports it like a parking ticket ── */
  add('haechan', { rank: 17, after: '3/24/2011', title: '17: the long dark', place: 'Iwatodai Dorm · Laundry Room', time: 'Evening', music: 'night', scene: [
    { bg: 'eqx-iwatodaidorm-laundryroom-night' },
    N("The towel was off the window. He'd folded it and put it on the shelf with the detergent, with some ceremony, and the little square of glass over the sink was black. A real black, with a streetlamp in it."),
    { n: "He was on the warm dryer with his knees up. The pull cord hung by his ear and he hadn't pulled it. The only light in the laundry room was the streetlamp, and the red eye of the machine, and her. She saw him see that as she came in. The white came through the door ahead of her like somebody carrying a candle.", sfx: 'door-open' },
    T('haechan', 'smirk', "Two hours forty. I want that noted. That's thirty minutes up on yesterday. Yesterday was twenty-five up on Tuesday. I'm on a curve."),
    T('haechan', 'neutral', "Sakura's got a chart going. She does the handover every night like it's a title fight. *And at nineteen forty-two, he's done it again.* I don't do anything. I stand in the yard. It just gets dark near me."),
    N("He was pleased. He was so pleased that he could hardly sit on it. The flat black disc leaned against the side of the dryer by his foot, where another boy might have left a skateboard."),
    N("She got up on the cold machine. He watched her do it. Then he took the strip of receipts out of his back pocket and unfolded it along its creases."),
    T('haechan', 'neutral', "Update on the file. You remember the file. One guy, four receipts, no leads."),
    T('haechan', 'neutral', "Got some leads."),
    N("Every line on it had been crossed through. Not scribbled out; he'd ruled each one with a single stroke, so that it could still be read, and written something small beside it."),
    T('haechan', 'neutral', "*Light switch.* Left wall, shoulder height. Turns out I wasn't reaching for a switch in here. I was just reaching for the lights. Somebody's got to get the lights. Apparently that's me. I've been trying to clock in for a month."),
    T('haechan', 'neutral', "*Shade.* Same thing. I wasn't walking into the shade. I was dragging it round with me and it hadn't come out of the box yet."),
    T('haechan', 'neutral', "*4:12.* Shift change. Don't ask me which shift. I've got it down as on and as off, and they're both right."),
    T('haechan', 'neutral', "*Fourth stair.* There's a stair I used to skip, some place, 'cause it creaked and somebody was asleep. I don't know whose house. I've got three houses now and it's not in any of them. Still skipping it."),
    { n: "He tapped the last line. *the tune. 4th bar.* The stroke through that one was lighter than the others.", sfx: 'tap' },
    T('haechan', 'neutral', "And that. I can hear it now. It's not a tune. It's feet. It's somebody coming up a path at the end of the day, and I'd know the walk anywhere, and I've been trying to put chords under it since I was fifteen."),
    T('haechan', 'smirk', "So that's embarrassing. That's my whole catalogue. It's all one person getting home."),
    N("He said it as he'd have said that he had found his keys. He folded the strip. He didn't look at her to see how it had gone over. He'd never needed to."),
    C(O("How long have you known?", 3, [
        T('haechan', 'neutral', "Since Sunday. Up there, on the water. It all came in at once, like when your ears pop."),
        T('haechan', 'neutral', "And then I came down and had noodles. I want that on record too. I remembered the whole deal, the entire arrangement, and my first thought was I hadn't eaten.")
      ]),
      O("You don't seem different.", 3, [
        T('haechan', 'neutral', "I'm not. That's the thing nobody tells you. I thought if I ever worked out what the list was, I'd have to grow a beard and start talking slowly."),
        T('haechan', 'smirk', "It's just more me. There was more of me in the back and they've brought it out. Same guy. Bigger stockroom.")
      ]),
      O("Does it change anything? With us.", 3, [
        T('haechan', 'neutral', "No."),
        N("He didn't think about that one. It was the only question of hers all year that he had answered without thinking."),
        T('haechan', 'neutral', "It tells me why I always knew where you were. That's all. I liked not knowing why. I like this too. It's the same fact with the label on.")
      ])),
    T('haechan', 'neutral', "Here's the only part that's new. You want to see something stupid?"),
    N("He got down off the dryer and came and stood in front of her. Close; his hip against her knee. He lifted one hand, and held it flat, a little way off her cheek."),
    N("The shadow of it fell on her. That was all. But she felt it fall. It was cool, and it had weight, like a cloth wrung out in well water, and where it lay her own light dimmed until it was only skin. The rest of her went on glowing round the edge of his hand, faintly, like the rim of that coin he'd left in the sky."),
    T('haechan', 'neutral', "See, everybody else, you light up. Me, you light up and I get to turn you down. It's the only dimmer in the building. I checked. Junpei tried with a baking tray."),
    R([
      N("He didn't take the hand away. He turned it, and laid the backs of his fingers on her cheek, inside the shadow he was making. They were cool. Everything about him was a little cool since Sunday, as a pillow is when you turn it over."),
      T('haechan', 'neutral', "You've been bright since the fourteenth. I've watched you try to sleep in it. You put a sweater over your own head that first week. I was in the doorway. I didn't say anything, 'cause I didn't have anything to do about it yet."),
      T('haechan', 'serious', "Now I do. Two hours forty. You can stop squinting. Nobody's looking at you but me, and I can't see a thing."),
      C(O("(Pull him in by his collar.)", 3, [
          N("There was silver thread at his collar now, where there'd never been any. She got her fingers in it and pulled. He came easily. He'd been leaning that way for some time."),
          N("He kissed her like someone with the whole evening. Slowly, and then not; his cool mouth, and her own heat coming up to meet it, so that she felt the difference everywhere they touched. Her knees opened to let him closer and his hands went to the small of her back, under her shirt, and spread there. She heard herself make a sound. It wasn't a sound she'd have made in the light.")
        ]),
        O("Then turn me all the way down.", 3, [
          T('haechan', 'smirk', "Yeah? You sure? There's a lot of you."),
          N("He bent, and picked the black disc up off the floor, and reached past her shoulder, and leaned it against the little window. The streetlamp went out. The red eye of the dryer went under his jacket, which he hung on it. Then there was nothing in the room to see by but her, and he stepped in against her, between her knees, and put both arms round her; and the dark closed over them both like water over a dropped coin."),
          N("She had not been in real dark for ten days. She hadn't known how tired her eyes were. She kissed him blind, and found his jaw with her mouth, and the place under his ear; his hands were under her shirt, cool on her ribs, and every place he touched, he put the light out and it came back hotter.")
        ])),
      N("The dryer was warm under her. At some point he lifted her off the one machine and onto the other, without asking, because it was nearer the wall; at some point her shirt was on the ironing board. He was not in a hurry. He had two hours and forty minutes, and he seemed to mean to use every one of them. He said her name into her collarbone, once, in the voice he saved up, and she got her hand in his hair and held on."),
      N("At twenty-two twenty-two the window went white."),
      N("It came on like a switch. Noon, through a foot of glass, straight into both their faces. He swore. She laughed, with her arm over her eyes. Her shirt was buttoned one hole wrong. His was on inside out. The disc had slid down the wall and lay on the floor like a dropped tray."),
      T('haechan', 'smirk', "Two forty. That's not enough. I'm going to management."),
      T('haechan', 'neutral', "It's three-oh-five tomorrow. I'm just saying. In case you've got laundry."),
      { n: "He walked her up. On the third-floor landing the step was empty. A newspaper lay folded on it, square to the edge, where a big man had left it.", sfx: 'steps-wood' },
      T('haechan', 'neutral', "Evening, sir. It got {!dark!}. I told you it would."),
      N("He said it to the newspaper, politely, and went on up.")
    ], [
      N("He took the hand away. Her cheek lit again. He looked at his own palm, front and back, like a man checking it for paint."),
      T('haechan', 'neutral', "It's a good trick. I've only got the one. You got a whole lady the size of a building. I got a tray."),
      T('haechan', 'neutral', "You've been bright since the fourteenth, though. I've watched you try to sleep in it. You put a sweater over your own head that first week. So, you know. Two hours forty. If you ever want to sit somewhere and not be a lamp."),
      { ifTaken: 'haechan', then: [
        T('haechan', 'smirk', "And tell whoever's walking you home these days to bring a hat. It's noon again at twenty-two twenty-two. I've seen him squint. He's not built for it.")
      ] },
      C(O("Do it now. I'm tired.", 3, [
          N("He bent, and picked the black disc up off the floor, and held it over her head, at arm's length, as you'd hold a newspaper over somebody in the rain."),
          N("The dark came down round her like a tent. She hadn't known how tired her eyes were. She let them shut. He stood there with his arm up, and talked about nothing, about a bass line and a vending machine that had eaten his coins, and didn't once say that his shoulder hurt. When she opened her eyes again the clock over the sink had gone forty minutes on."),
          T('haechan', 'neutral', "You snore.{|} Tiny bit. I'm putting it on the list.")
        ]),
        O("What do you get out of it?", 3, [
          T('haechan', 'neutral', "I get to be the guy who does the lights. Have you met a band? Nobody thanks the guy who does the lights. He's got the best seat in the house."),
          T('haechan', 'smirk', "And I get the night shift. I always wanted the night shift. You should see me at four in the morning. I'm incredible. Nobody's ever been awake to notice.")
        ])),
      T('haechan', 'neutral', "It's three-oh-five tomorrow. I'm just saying. In case you've got laundry.")
    ]),
    N("On the cold dryer, where a shoebox of receipts had sat all year, lay the folded strip. He had left it there again. Under the last crossed line he'd added one more, small, lowercase, pressed hard, and this one wasn't crossed."),
    N("*she glows. known issue. working on it.*")
  ] });

  /* ── Parents (Runners) · 11 · autumn ── Solji and Jaesang at the fountain, the night after the fourth chair ── */
  add('parents-runners', { rank: 11, after: '3/31/2011', title: '11: autumn', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
    { bg: 'paulownia-mall-night' },
    N("It was night in the atrium, and the fountain was lit from underneath. Her mother was walking her loops round it. One hand trailed along the rim as she went. She'd done it all year when she was thinking; in the white weeks she had only sat. Her father had the bench, and the graph-paper notebook, and his pen out of his pocket."),
    N("He'd been flexing his left hand at dinner. He was still at it, between lines: opening it, closing it, looking at it."),
    T('jaesang-runners', 'neutral', "Sol. Sit. Your mother's on her fourth lap. I've been told not to speak until the sixth."),
    T('solji-runners', 'neutral', "I can hear you both. I'm walking, I'm not deaf."),
    N("She came round. She held her back very straight again, and a little away from everything, like a woman in a crowded train, and when a boy ran past with a balloon she turned so that he wouldn't brush her."),
    T('solji-runners', 'neutral', "I owe you something. I've been composing it since last night. You ate four bowls at that table and I thought, when did I last see her eat? And I couldn't find it. I went back through the whole month and there wasn't a meal in it."),
    T('solji-runners', 'sad', "There was you saying you were home. And me saying that's all I wanted to know. Every night, like a password. I don't know what was wrong with me. I've never in my life been satisfied with one sentence from you."),
    T('jaesang-runners', 'neutral', "We weren't ourselves. I've looked at my notes for March. They're not my notes. There's a page with one word on it."),
    N("He turned the notebook round on his knee, not to that page. To a new one. He had ruled it down the middle, as he ruled every page, and headed the columns in his small exact capitals. *IF SHE STAYS.* *IF SHE GOES.*"),
    N("Under each heading there was one line. It was the same line."),
    N("{_*Ask in autumn.*_}"),
    T('jaesang-runners', 'neutral', "I had eleven under each. I had flights. I had a column for the cost of a second apartment. Your mother read it over my shoulder this morning and took the pen out of my hand."),
    T('solji-runners', 'neutral', "I crossed out twenty-two lines. It was the most satisfying thing I've done since we got here."),
    N("She sat down, finally, on Solar's other side. She didn't lean back against the bench. She sat forward with her elbows on her knees and looked at the water."),
    T('solji-runners', 'neutral', "Here's what I worked out, on my loops. All year we've asked you the one thing. Every Sunday at ten. I've dressed it up. I've asked about your coat and your sleep and whether there's a decent doctor. It was always the one thing."),
    T('solji-runners', 'neutral', "And then for three weeks I stopped asking, and it was the happiest I've been since you were small, and you looked like a ghost at your own table."),
    T('solji-runners', 'serious', "So I'm not going to ask it. I want you to hear me not ask it. I'm going to leave it alone the way you leave a cake alone in the oven."),
    C(O("You can ask.", 2, [
        T('solji-runners', 'neutral', "I know I can. You'd answer, too. You'd find the answer that hurt me least and you'd hand it over with both hands. You've done that since you were four."),
        T('solji-runners', 'sad', "I don't want the one that hurts me least. I want the true one, and it isn't cooked yet.")
      ]),
      O("Thank you.", 3, [
        N("Her mother's breath went out. She nodded at the fountain, several times, quickly."),
        T('solji-runners', 'neutral', "Don't thank me. I'll lose my nerve. I've got about a week of this in me before I'm back to asking about your coat.")
      ]),
      O("What happens in autumn?", 3, [
        T('jaesang-runners', 'neutral', "In autumn your mother calls on a Sunday at ten, and she asks how you are."),
        T('solji-runners', 'neutral', "And you tell me. Not *fine*. How you are. Where you're sleeping and who's feeding you and whether you've laughed that week. And I'll listen to all of it and I won't say come home at the end."),
        T('solji-runners', 'neutral', "That's the whole plan. It fits on one line. Your father's furious.")
      ])),
    T('jaesang-runners', 'neutral', "I'm not furious.{|} I'm underemployed."),
    { n: "He capped the pen. He looked at it, and then he held it out to her, across the notebook, clip first. It was the black one with the brass band. He'd had it in his breast pocket for every day of her life.", sfx: 'click' },
    T('jaesang-runners', 'neutral', "There's a second line free under each. I left room. They're not mine to fill in."),
    N("She took the pen. It was warm from his hand; the hand that had gone to sleep on him at the top of a staircase last night, and that he kept looking at. She didn't write anything. She held it. He seemed to think that was correct."),
    T('solji-runners', 'neutral', "I had a dream this month that you never left. I keep getting bits of it back. You were so easy. You never frowned at me once. You never turned a question round."),
    T('solji-runners', 'happy', "I'd take the frown. Don't tell anyone I said so. I'd take you at the far end of a bad phone line, being difficult, over that."),
    N("Her mother stood. She couldn't sit long. She went back to the fountain and put her hand on the rim and began to walk. On the second loop, coming past the bench, she let her fingers trail off the stone and across the top of Solar's head, lightly, without stopping. It was the only kind of touch she could manage this year. She gave it as she went by."),
    N("Her father watched her go round. He opened his left hand and closed it."),
    T('jaesang-runners', 'neutral', "Six laps. Then she'll want tea. You have until then to sit here and not be asked anything. I'd use it.")
  ] });

  /* ── Parents (strangers) · 11 · autumn ── Miseon and Taejoon at the bathhouse; the strangers fences hold ── */
  add('parents-strangers', { rank: 11, after: '3/31/2011', title: '11: autumn', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
    { bg: 'iwatodai-bathhouse' },
    { n: "The bathhouse had its lamp lit over the door, and the dark beyond the strip was real. Her father was on the bench in front with two bottles of coffee milk from the cooler. He'd set them down side by side, with the labels turned the same way. He was looking at the second one.", sfx: 'clink' },
    T('taesang-strangers', 'neutral', "{.Sol-ah.}."),
    N("He moved the bottle a hand's width toward the empty end of the bench. That was the invitation. She sat, and he took the paper cap off hers with his thumbnail and squared the cap on the wood between them."),
    N("He didn't say anything else for a while. He'd used up a good many words the night before. She drank. It was cold, and too sweet, and it had been her drink on this bench all year."),
    T('taesang-strangers', 'neutral', "I slept."),
    T('taesang-strangers', 'neutral', "This month. Every night. In a chair. Your mother says I snored."),
    N("He frowned at the street. A cat went along the gutter. He watched it the whole way to the corner, as he watched everything that moved after dark."),
    T('taesang-strangers', 'serious', "I didn't like it. I don't sleep. I sit up. That's what I'm for. A month, and I don't know who came down that street."),
    T('taesang-strangers', 'neutral', "Last night I sat up. Three o'clock, four. I heard the paper come. I felt better."),
    { n: "The door slid behind them. Her mother came out in her coat with her hair wet at the neck, pinned up. All seven pins were in. The long one was a little off true, as she always set it herself. She had a small towel folded over her arm, and she flicked Solar's ear with a corner of it, not gently.", sfx: 'door-close' },
    T('miyeon-strangers', 'neutral', "You're thin. I said so last night and nobody listened. Move over."),
    N("She sat on Solar's other side. She sat close, hip to hip, which she did with nobody else alive. She took Solar's wrist and turned it over and looked at the inside of it under the lamp, front and back, as if she were buying fish."),
    T('miyeon-strangers', 'neutral', "A whole month I didn't look at you. I can't account for it. You'd come in and say you were home and I'd say good, and I'd go back to what I was doing. Me. I check you for fever when you sneeze."),
    T('miyeon-strangers', 'sad', "I let you do my hair. Did I dream that? I've never let anyone. I sat like a queen and I didn't once turn round to see if you were all right."),
    C(O("I'm all right.", 2, [
        T('miyeon-strangers', 'neutral', "You're not. Don't tell me that with your father sitting there. You're thin and you've got shadows and you held your chopsticks last night like you'd forgotten how."),
        T('miyeon-strangers', 'neutral', "But you ate. So you're not all right, and you're eating. I can work with that.")
      ]),
      O("I'm not all right. I'm eating.", 3, [
        N("Her mother's grip on her wrist tightened. Then she nodded, shortly, like a woman given the correct change."),
        T('miyeon-strangers', 'neutral', "Good. That's a report. That I can use. Your father, did you hear? She said a true thing."),
        T('taesang-strangers', 'neutral', "I heard.")
      ]),
      O("(Fix the long pin for her.)", 3, [
        N("She reached up, and took hold of the worn head of the long one, and eased it straight. Her mother went still. It went in crooked the other way."),
        T('miyeon-strangers', 'happy', "Ya. Worse. You've made it worse."),
        N("She didn't put it right. She left it as her daughter had set it, and turned her head a little from side to side under the lamp to feel the pull of it.")
      ])),
    N("Her mother let the wrist go. She folded the towel in four on her knee, and then in eight."),
    T('miyeon-strangers', 'neutral', "I'm going to tell you something, and then we're not going to talk about it, because I can't stand talk."),
    T('miyeon-strangers', 'neutral', "All year I've wanted to ask you one thing. You know what. I've had it in my mouth every time I've passed you a dish. I've put more rice in your bowl instead."),
    T('miyeon-strangers', 'serious', "I'm not going to ask it. I had a month of what the answer feels like, and I didn't know my own child. So. No."),
    T('miyeon-strangers', 'neutral', "In autumn I make the kimchi. You know when. The cabbages come and I do forty heads and my hands are red for a week. I'm putting a jar aside. A big one. I'll write your name on the lid."),
    T('miyeon-strangers', 'neutral', "If you're there, you carry the salt. If you're not, the jar keeps. It keeps a year. Longer, in the cold."),
    T('miyeon-strangers', 'neutral', "And in autumn I'll ask how you are. Not the other thing. Only that. And you'll tell me the way you did just now, short, like a telegram, and I'll believe it."),
    N("Her father had finished his coffee milk. He stood the bottle beside hers, and looked at the two of them, and for once did not turn the labels to match."),
    T('taesang-strangers', 'neutral', "{_Autumn_}."),
    N("It was all he said. He said it as he would have said the name of a street he meant to be standing on at a certain hour. He would be there. He'd be early, with his hands at his sides."),
    T('miyeon-strangers', 'neutral', "Now get up, the pair of you. I'm cold and there's soup. Sol-ah, walk in front where I can see you."),
    N("They went back along the strip like that. Solar in front, under the lamps, throwing her faint light on the shutters; her mother a pace behind with the towel; her father last, on the street side, looking into each doorway as they passed it. Nobody held anybody's hand. It was the closest the three of them had walked all year.")
  ] });

  /* ── Parents (HOAX) · 11 · autumn ── the Kims at the shrine; three knots, gray ── */
  add('parents-hoax', { rank: 11, after: '3/31/2011', title: '11: autumn', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
    { bg: 'naganaki-shrine-night' },
    { n: "The shrine had its lanterns lit for the first time in three weeks, and somebody had forgotten how many there were; two were dark. Her father stood under the eaves of the fortune stall with a hundred-yen coin held up between finger and thumb, showing it to the old woman at the gingko pan as if she might want to inspect it.", sfx: 'coins' },
    T('kim-dad', 'happy', "Solar-ya! You're in time. I'm drawing. Your mother says I'm not to read it aloud till she's finished at the rack."),
    N("Her mother was at the rack by the offering hall, on her toes, with her planner under her arm and her keys in her fist. She was counting. She counted the branch every week."),
    T('kim-mom', 'neutral', "Three."),
    N("Three knots. They were gray, weathered soft, and so close they touched. Past them the twig ran on, bare, to its end."),
    T('kim-mom', 'neutral', "I've had it in my head there were four. I'd have sworn to it in a court. I stood here in January and said *still four* like a fool. Three. As many as we tied."),
    N("She came down off her toes. She unclipped her purse, frowning, and went through it with two fingers, past the coin pocket and the bank book, and drew out a folded slip of white paper."),
    T('kim-mom', 'neutral', "And then there's this. I found it this morning. I don't keep rubbish in my purse. I had an idea it was a good one. That I'd brought a good one home."),
    { n: "She unfolded it under the lantern. It was blank. Plain white paper, both sides, with a crease in it where it had once been knotted.", sfx: 'page' },
    T('kim-mom', 'neutral', "Nothing. Not a number. I must have picked up a spare from the box."),
    T('kim-dad', 'happy', "Cheap ink!"),
    T('kim-mom', 'neutral', "Not everything is cheap, Jaeseok."),
    N("She held the slip a moment longer. Her thumb went over the crease. Then she held it out to Solar, between two fingers, briskly, as she'd have handed over a bus fare."),
    T('kim-mom', 'neutral', "You have it. A blank one's no use to me. I've got a planner."),
    C(O("What do I do with it?", 3, [
        T('kim-mom', 'neutral', "Write on it. Or don't. It's a fortune with nothing decided. I'd have thought that was your sort of thing."),
        N("She said it drily. She was looking at Solar's collar as she said it, and she reached out and turned it down where it had folded under.")
      ]),
      O("(Put it in your pocket. The one that buttons.)", 3, [
        N("Solar put it in the inside pocket of her jacket and did up the button. Her mother watched her do it, and gave one short nod, as she would at a door properly locked.")
      ]),
      O("(Tie it on the branch, past the three.)", 2, [
        N("She reached up. Her mother's hand came down over hers before it got to the twig. The keys were in it; they were cold against her knuckles."),
        T('kim-mom', 'neutral', "No. You leave the bad ones on the tree. That's not a bad one. That's not anything yet. Take it with you.")
      ])),
    T('kim-dad', 'happy', "Now? Can I read it now? Yeobo, I'm aging."),
    N("He'd shaken the box while they weren't looking. The stick was in his hand. He turned it to the lantern, and pushed his glasses up into his hair, and brought it close."),
    T('kim-dad', 'surprised', "Sixty-one."),
    N("He said it as a man might say that there was a stranger in his kitchen."),
    T('kim-dad', 'neutral', "It's sixty-one. I've never had sixty-one. I've had twenty-seven since September. I've had twenty-seven so many times the old lady stopped giving me the paper, she'd just nod."),
    N("The old woman at the gingko pan reached behind her without looking, and took a slip from a drawer he had never seen opened, and held it out. He read it aloud. He read everything aloud."),
    T('kim-dad', 'neutral', "*Half blessing. Health: mind the knees. Travel: a delay. Lost things: look again where you looked first. The person you are waiting for: comes late. Do not wait at the door.*"),
    T('kim-dad', 'happy', "{^Half! Yeobo! I've been demoted!^} *Mind the knees!*"),
    N("He was delighted. He read it again, to the old woman, who had heard it. He folded it in four and put it in his shirt pocket, behind his pens, and patted the pocket."),
    T('kim-dad', 'neutral', "That's a real one. You can tell. The good ones all sound the same. A real one's got knees in it."),
    { n: "Her mother had opened her planner on the lid of the offering box. She did it wherever she stood; she'd have opened it on a moving bus. Solar looked, because she was meant to. The week was full, in three colors of ink. So was the next. Then her mother turned the pages forward, and there was April, ruled and empty. May. The whole of the summer, white. She turned until she came to the first week of October.", sfx: 'page' },
    N("There was one entry in it, in pencil."),
    N("{_*Ask Solar how she is.*_}"),
    T('kim-mom', 'neutral', "I don't leave months blank. Ask your father. I've had my Tuesdays filled in since nineteen eighty-eight."),
    T('kim-mom', 'neutral', "I spent this March standing in a doorway being pleased. I don't remember one thing I did. It's all in here, in my writing, and I couldn't tell you what any of it was for. So I'm leaving these. I want to see what goes in them if I'm not the one who puts it."),
    T('kim-mom', 'serious', "I'm not going to ask you the other thing. I've asked it every way there is, all year, with every note under the salt. You've read them. That's enough asking for one mother."),
    T('kim-mom', 'neutral', "In autumn, the one in pencil. And you'll tell me, and it had better be more than *fine*."),
    T('kim-dad', 'neutral', "And if you're late, we won't be at the door. It says so. We'll be inside. With the light on."),
    { n: "He tapped his shirt pocket. Her mother shut the planner on its ribbon. She looked at the keys in her fist, and then she put them in her coat pocket and kept her hand in there with them. For her that was a good deal.", sfx: 'tap' },
    T('kim-mom', 'neutral', "Rice in the cooker."),
    N("She didn't say the second half. Solar waited for it, and it didn't come. Her mother looked up at the branch, with its three gray knots and its bare end, and then walked on toward the steps. Her father followed. He was reading his fortune to himself again, with his lips moving, and at *knees* he laughed.")
  ] });

})();
