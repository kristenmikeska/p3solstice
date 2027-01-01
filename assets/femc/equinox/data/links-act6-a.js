/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI link ranks · PACKET A (nine ranks; bible §13, DO-NOT-OPEN-equinox-act6-bible.md).
   Written Dec 16 2026. Data only, through window.FEMC_GAME_LINK_EXTRAS: each entry's `ranks` carry their own `rank: n`, so
   core.js indexLinks puts them at that place (files can load in any order). Ranks past a link's old top need no points
   while the calendar's extension is on (core.js extRank): each is ready from its `after` date, at the link's usual spot,
   slot and days, and closes after Fri 4/8/2011 (calendar.js rankUntil). Loaded by femc-equinox-game.html.

   RANKS (9):
     chaewon   11 'the count comes out'  from Wed 3/16/2011  Club Escapade, evening      reads ifEvent eqx-s6-mutatsu
     sakura    11 'off the record'       from Sat 3/19/2011  Game Panic, evening
     kazuha    11 'the sixth stone'      from Tue 3/15/2011  the flat stones, daytime
     eunchae   11 'thirty seconds'       from Wed 3/16/2011  the concourse, daytime
     yunjin    11 'on my left'           from Wed 3/16/2011  the harbor, daytime          strangers fences hold ("since winter", no names)
     unknown   11 'asked for'            from Tue 3/15/2011  the station steps, evening   Hanne: narration only, no speaker lines
     haechan   16 'counting'             from Tue 3/15/2011  the laundry room, evening    romance / friend (ifRoute)
     akihiko   16 'open hand'            from Sun 3/13/2011  the pier                     romance / friend (ifRoute)
     shinjiro  16 'seconds'              from Mon 3/14/2011  the dorm kitchen, evening    romance / friend (ifRoute); reads eqx-s6-awake-kitchen
   Flags set: none. No tallies. Choice notes are kept for the meter's look only (these ranks need no points).

   RULES KEPT: Akihiko's and Shinjiro's ranks open before the 3/14 scene, so neither says anything the six learn there
   (no six, no dance, nothing remembered); the five girls', Yunjin's and Hanne's open after it. Haechan knows nothing: his
   tally is of things he's noticed about himself, and he asks nothing. The place has no name. Gifts are Personaverse wounds
   only. Hanne speaks in italic narration. Romance beats are warm and cut away; the heat scenes are his ranks 17 and 18.
   Akihiko's hands open once here, with her, and shut again: the story scenes after 3/13 still find them shut.

   [INVENTED — confirm]: Chaewon's lists (a school trip sheet and a kit list written out from memory, a formation sheet
     from last summer, each with five names and a ruled blank place; forty-one in the box) and her new rule; Sakura's
     cabinets calling matches in her voice once the room is quiet; Kazuha's level is a glass marble; the sixth stone is
     river granite like the old five and dry underneath, and they reset it by hand; Eunchae's concourse count (about one in
     three sharp); Yunjin at six on the number 12 bus with her bag on the seat to her left; Hanne's ten fingers playing a
     caprice she never learned, and the blue strip tied back on; Haechan's tally items (the fourth stair, the light
     switch, the shade, waking at 4:12); Akihiko's account of the grip (asked for at twelve, at a fire, and again each
     time his hand stuck this year; a 46-second run with his fists shut); Shinjiro's rice that won't catch and the pot he
     ruins on purpose. */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  // extMax: the link's top while the calendar's extension is on (core.js maxOf; the highest across packets A/B/C wins).
  const add = (id, rank) => { const x = (X[id] ||= {}); x.ranks = [...(x.ranks || []), rank]; x.extMax = Math.max(+x.extMax || 0, rank.rank); };
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, notes, then) => ({ t, notes, then: then || [] });
  const R = (romance, friend) => ({ ifRoute: 'romance', then: romance, else: friend });

  /* ── Chaewon · 11 · the count comes out ── */
  add('chaewon', { rank: 11, after: '3/16/2011', title: '11: the count comes out', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'city', scene: [
    { bg: 'clubescapade' },
    N("She was in the cloakroom booth, on the stool behind the half door, with the hatch down and a shoebox open on the counter. It wasn't her shift. She'd come in on her night off to sit in the one dark room in Iwatodai and go through her own paperwork."),
    T('chaewon', 'neutral', "Come round. Mind the hangers. I've got something to show you and I need the counter space."),
    N("The shoebox was full of paper. Lists. Solar saw that at once; she'd have known Chaewon's lists across a street. Ruled by hand, numbered down the margin, in three different handwritings that were all hers: the round careful one, the leaning one with the looping sevens, the small square one that pressed hard enough to emboss."),
    T('chaewon', 'neutral', "I keep them. Everybody throws lists away. I've always thought that was like throwing away the receipt."),
    T('chaewon', 'neutral', "The top ones are this year's. The ones under them I wrote out last night, from memory. I can do that. I couldn't give you my mother's phone number, but I can give you a ruled page from when I was eleven, line for line."),
    T('chaewon', 'neutral', "My hand goes back when I do it. Look. That's a school trip, Seoul, I was room monitor. Round. That's a kit list from a dance camp, I'd have been fourteen. It leans. And that's a formation sheet from the tatami room, last summer. That one's the real paper."),
    N("She laid them out side by side on the cloakroom counter and squared the edges. Solar read them. A room list: five names, in a column, and a number beside each. A kit list: five names across the top, ticks down the side. A formation, drawn from above, with five names at five crosses."),
    N("Each had a {!sixth line!}."),
    N("She didn't see it at first, because there was nothing on it. On the room list it was a row at the bottom, ruled, numbered *6* in the margin, and empty. On the kit list it was a sixth column, headed with a dash, with the ticks filled in all the way down: somebody had a towel, somebody had indoor shoes, somebody had been counted for lunch. On the formation sheet it was a cross. The middle one, a step upstage. A neat X with nobody's name under it, and the other five written in around it."),
    T('chaewon', 'sad', "I never noticed. That's what I can't get over. I ruled these. I'd rule six lines and write five names and number the sixth and move on. I never once looked at it and thought, who's that for."),
    T('chaewon', 'neutral', "There are forty-one in the box. I went through all of them last night. Forty-one lists. Not one of them has five lines."),
    T('chaewon', 'sad', "The dance camp one, I ticked you for lunch. For two weeks. I was fourteen and I'd never met you and I told a kitchen there'd be six."),
    N("She picked that one up. The sixth column. Fourteen days of ticks under a dash, in the leaning hand, each one made with the same small confident flick."),
    C(O("Did they bring six lunches?", 3, [
        T('chaewon', 'neutral', "...They did. I remember now. There was always one left on the trolley. We used to split it. We thought the kitchen couldn't count."),
        T('chaewon', 'happy', "The kitchen could count. The kitchen was the only one who could."),
        N("She laughed, a short dry one, and put the back of her wrist to her eye.")
      ]),
      O("(Write your name on the blank line.)", 3, [
        { n: "There was a pen on a string by the ticket book. Solar took it. She put her name in the sixth row of the room list, small, in her own hand, next to the number six. The page was a day old. The list on it was eight years older than that.", sfx: 'scratch' },
        N("Chaewon watched her do it. She didn't breathe until the pen came up."),
        T('chaewon', 'sad', "...That's it. That's the handwriting that goes there. I'd have known it. If you'd shown me that when I was eleven I'd have said, oh, her.")
      ]),
      O("You left the line. That's the part that matters.", 2, [
        T('chaewon', 'neutral', "I left it without knowing. That's not a virtue, that's a tic."),
        T('chaewon', 'neutral', "...But I left it every time. Forty-one out of forty-one. I suppose that's a kind of knowing. The hand knew.")
      ])),
    N("Through the hatch the club went on, blue and low. The doorman put his head in, saw the two of them over a shoebox, and took it out again. On the counter by the ticket book sat both counters, the chrome one with the cracked glass and the big old one he'd given her. Neither was in her hand. Solar couldn't remember seeing her without one."),
    T('chaewon', 'neutral', "I've stopped arguing with it. That's the other thing I wanted to tell you. The window says six and I write six. I don't reset it and do it again. I don't have Kazuha check."),
    T('chaewon', 'neutral', "Do you know how much of my day that gives me back? I did the sum. It's about forty minutes."),
    T('chaewon', 'serious', "I'm using it to count the town. Somebody has to. Moving and not."),
    { ifEvent: 'eqx-s6-mutatsu', then: [
      N("She didn't look toward the bar. The stool at the end of it had a black robe on it, and a glass that hadn't come down. She'd clicked him once, and written the time, and that was in a different notebook, a new one, that she kept in her other pocket.")
    ] },
    T('chaewon', 'neutral', "A new rule.{|} I wrote it this morning."),
    N("She turned the notebook round. RULES, in the square hand, underlined twice. Solar knew the page. Under the last one, the one about finding each other, in fresh ink:"),
    N("*She's on the list. Stop leaving the line blank.*"),
    T('chaewon', 'happy', "It's a bit pointed. I was cross with myself. I'll reword it when I've calmed down."),
    { n: "She put the lists back in the shoebox in order, oldest at the bottom. The room list with Solar's name on it went on top. Then she picked up the chrome counter, out of habit, and clicked it twice. One for each of them, in a cloakroom.", sfx: 'click' },
    N("She looked at the window. She didn't tell Solar what it said. She smiled at it, slightly, the way you smile at a colleague who's turned out to be right.")
  ] });

  /* ── Sakura · 11 · off the record ── */
  add('sakura', { rank: 11, after: '3/19/2011', title: '11: off the record', place: 'Paulownia Mall · Game Panic', time: 'Evening', music: 'city', scene: [
    { bg: 'gamepanic-inside' },
    N("She'd had her birthday. Everybody had come. It had not, Sakura said, been a good party, and she wasn't going to review it."),
    N("She was on the stool at the old fighting cabinet by the stairs, the one whose left button had stuck for a year and didn't now, with her elbows on the control panel and the toy microphone lying beside the coin slot. She wasn't playing. The attract mode was running, two fighters circling, and she was watching it with her chin in her hands like someone waiting for a kettle."),
    T('sakura', 'neutral', "Sit on my right. Co-caster's side. Don't say anything for a second. Just listen to the machine."),
    N("Solar sat. The cabinet's speaker was tinny and loud. A round started on the screen, nobody at the sticks, the demo playing itself. And over the punches a voice came out of it, calling the match."),
    N("*—and she's baited the jump, oh, that's clean, that's the read of the night. He wanted the corner and she gave him the floor instead.*"),
    N("It was Sakura. Her caster's voice. Quick, warm, a hair low. She'd never recorded for this machine; it was older than she was."),
    T('sakura', 'neutral', "It started on Tuesday. The day after the stage. I thought, fine, I said no up there, that's that, it'll leave me alone."),
    T('sakura', 'neutral', "It waits till it's quiet. Six of us yelling in here, not a word out of it. Very polite. The second it's just me and the carpet, that."),
    T('sakura', 'sad', "It doesn't take no. It's not that it argues. It just keeps offering. I come in here and every cabinet's got me on it, calling matches I haven't seen, and I'm *good*. Listen to that. *She gave him the floor instead.* I'd have taken a week to find that."),
    N("The demo round ended. *And that,* said the cabinet, in her voice, with exactly the breath she'd have left, *is why you never—*"),
    N("Sakura put her palm flat over the speaker grille. The voice went on under her hand, muffled, finishing the line. She waited it out."),
    T('sakura', 'neutral', "It does it to me in the street. I start a sentence and I can hear where it's going to land, like there's a better me a half second ahead. All I'd have to do is stop steering."),
    T('sakura', 'sad', "And it would be easier on everyone. That's what I keep coming back to. I talk too much. I know I do. I fill every gap because I can't stand the gap. If I just let that do it, I'd be this lovely, fluent, finished person and nobody would ever have to watch me hunt for a word again."),
    C(O("I like watching you hunt for it.", 3, [
        T('sakura', 'surprised', "...Do you?"),
        T('sakura', 'neutral', "People say that. I never know if they mean it or if it's like telling someone you like their cooking."),
        N("She looked at Solar sideways. Solar let her look. After a moment Sakura's ears went red, which wasn't a thing the voice in the cabinet could have done.")
      ]),
      O("What does it get wrong?", 3, [
        T('sakura', 'neutral', "Nothing. That's the—"),
        N("She stopped.{|} She frowned at the screen."),
        T('sakura', 'neutral', "No. Hang on. It never gets excited too early. I always call the win a second before it's a win and then it isn't, and I have to walk it back on air. It never does that. It's never been wrong about what it hoped."),
        T('sakura', 'serious', "That's not casting. That's reading the results.")
      ]),
      O("(Unplug the cabinet.)", 2, [
        N("She leaned down past Sakura's knees and found the cord and pulled. The screen went to a white dot and then nothing. In the dark glass there were two girls on two stools."),
        N("From the next cabinet along, cheerfully, Sakura's voice began calling a racing game."),
        T('sakura', 'happy', "Yeah. I tried that. There's forty of them. Thank you, though. That was very you.")
      ])),
    T('sakura', 'neutral', "Okay. Off the record. {.Properly off.}. No tape."),
    { n: "She took the dictaphone out of her jacket and popped the cassette and put it in Solar's hand, so there'd be no doubt.", sfx: 'click' },
    T('sakura', 'sad', "I'm scared I'm going to say yes. Not on a stage with everybody watching. That was easy, everybody was being brave, you just join in. I mean on some Wednesday. When I'm tired, and I've said the wrong thing to someone, and it's right there with the right one."),
    T('sakura', 'sad', "I narrate because if I'm telling it then I'm not in it. I worked that out this year. And now there's a thing that'll narrate *for* me, and then I wouldn't be in it at all. I'd be so far out of it I'd be white."),
    T('sakura', 'neutral', "I don't want comforting. I want a witness. I want somebody to have heard me say I'm tempted, so that if I start sounding really polished you'll know to throw something."),
    N("Solar closed her hand on the cassette. It was still warm from the machine."),
    T('solar', 'neutral', "What do I throw?"),
    T('sakura', 'happy', "The microphone. It's plastic. Aim for the head."),
    N("She picked it up off the control panel and held it out, handle first, solemnly, like a relay baton. Solar took it. Then Sakura turned back to the dead screen and cleared her throat, and called a match that wasn't happening, out loud, in her own voice, to an empty arcade. She said *um* twice. She got a name wrong and went back for it. She was a second early on a win that didn't come."),
    N("Every cabinet in the room talked over her, beautifully. She kept going. It was the worst cast Solar had ever heard her give, and she sat on the co-caster's side and listened to all of it.")
  ] });

  /* ── Kazuha · 11 · the sixth stone ── */
  add('kazuha', { rank: 11, after: '3/15/2011', title: '11: the sixth stone', place: 'Naganaki Shrine · Flat Stones', time: 'Daytime', music: 'tender', scene: [
    { bg: 'eqx-naganaki-flat-stones' },
    N("Kazuha was kneeling at the end of the row with a glass marble in her fingers."),
    N("The flat stones ran along the back of the shrine under the trees, where the ground sloped to the river. Five of them, old river granite, each the size of a floor cushion, sunk in the earth a pace apart and worn hollow by nobody knew whose feet. Past the fifth, where the young maple stood, there had always been a square of bare ground the same size. Kazuha raked it. She kept the moss off it. She'd never said what it was for."),
    N("There was a {!stone!} on it."),
    T('kazuha', 'neutral', "Solar-ssi. Good. Come and look, and tell me if I'm being rude to it."),
    N("It was the same granite. The same gray, with the same pale seam. It sat in the square of raked earth as though it had been there for years; the soil had closed round its edges, and there was moss already in the join."),
    T('kazuha', 'neutral', "It was here yesterday morning. Before the stage. I came to sweep and there were six. I thought I'd miscounted, and then I thought of Chaewon, and I went home."),
    T('kazuha', 'neutral', "Nobody set it. I asked the priest. I asked the woman who sells the fortunes, who sees everything. She said, *it's always been six, dear.*"),
    { n: "She put the marble down in the middle of the new stone and took her fingers away.", sfx: 'set-down' },
    N("It didn't roll. It sat exactly where she'd placed it, a small green eye, without a tremor. She nudged it with one nail. It moved a finger's width and stopped dead, as if the stone were felt."),
    T('kazuha', 'neutral', "Perfectly level. In every direction. I've tried it in nine places."),
    N("She picked the marble up and carried it, on her knees, to the fifth stone, the one she stretched on, by the maple, and set it down. It rolled at once. Slowly, with a little wander, toward the corner nearest the river, and dropped off the edge into the leaves."),
    T('kazuha', 'happy', "They all do that. Every one of the old ones runs a little to the river. Whoever set them couldn't get them true. My grandmother said a stone that's perfectly level has been set by somebody who never had to stand on it."),
    T('kazuha', 'sad', "I wanted a sixth. I've wanted it since the first day I stood on these. I didn't know whose it was, I only knew the row wasn't done. I'd look at that bare earth and my hands would ache."),
    T('kazuha', 'sad', "And now it's done. And I didn't do it."),
    C(O("Then let's take it up and set it ourselves.", 3, [
        T('kazuha', 'surprised', "...It's a {_hundred kilos_}, Solar-senpai."),
        T('kazuha', 'happy', "I have a crowbar in the shed. I was hoping you'd say that. I didn't want to be the one to say it. It seemed ungrateful.")
      ]),
      O("Is it rude? To check a gift?", 2, [
        T('kazuha', 'neutral', "My grandmother would say so. You don't turn a present over to look for the price."),
        T('kazuha', 'serious', "But she'd also say you don't sit on a chair a stranger carried into your house until you know who the stranger was. I'm going to get the crowbar.")
      ]),
      O("(Stand on it.)", 3, [
        { n: "She stepped up onto the new stone. It didn't shift. It was like standing on a pavement. There was nothing in it at all: no give, no tilt to lean against, none of the small correction your ankles make on a thing a person laid. Her body didn't have to do any work to be there.", sfx: 'steps-grass' },
        N("She stepped across to the fifth. It tipped a hair toward the river under her heel, and she caught it, without thinking, and stood."),
        T('kazuha', 'neutral', "Yes. That. You felt it. The old ones ask you to hold yourself up. I'm going to get the crowbar.")
      ])),
    N("It took the two of them most of an hour. The crowbar, a plank, a length of pipe to roll it on. The stone came up out of the earth with a suck, and the underside was dry. Bone dry, and clean, without a worm or a root on it, the soil beneath pressed as smooth as the inside of a mold. Kazuha looked at that for a while and then raked it rough with her fingers."),
    { n: "They put down sand. She showed Solar how, the way her grandmother had bedded a garden step: a handful, tamped with the heel of the hand, and another, building the bed a little high on the river side because the slope would take it back. They walked the stone in on the pipe. They dropped it, and it landed crooked, and they levered it, and it landed crooked a different way.", sfx: 'thud' },
    T('kazuha', 'happy', "Leave it. No, leave it. That's how the others must have gone in. You get it nearly, and then it rains, and then it's yours."),
    N("She put the marble on it. It rolled. Not toward the river. Toward the fifth stone, toward the row, with a slow wobble, and came to rest against the lip nearest the maple."),
    N("Kazuha sat back on her heels with sand to the elbows and her hair coming down."),
    T('kazuha', 'neutral', "It leans toward the row. I didn't plan that."),
    T('kazuha', 'neutral', "You're not at the end, you know. I understand that now. I always thought the bare earth was at the end because that's where I stand. But you'd lay these in a ring, if you had the room. And then the one that was missing would be in the middle."),
    T('kazuha', 'happy', "I haven't got the room. So it's at the end, next to where I stand. I hope that's all right. I'll keep it swept."),
    N("She had the saucer of rice in her bag, the one she'd put out somewhere every night since the summer, and she set it on the sixth stone. It sat a little crooked. A grain slid to the rim, and stayed.")
  ] });

  /* ── Eunchae · 11 · thirty seconds ── */
  add('eunchae', { rank: 11, after: '3/16/2011', title: '11: thirty seconds', place: 'Port Island Station · Central Concourse', time: 'Daytime', music: 'city', scene: [
    { bg: 'station-concourse-busy' },
    N("Eunchae had the albums out on the concourse floor. All of them, open, in a fan, at the foot of the big clock, with commuters stepping round her. She was on her stomach with her chin on her fists and the camera beside her on its little hand tripod."),
    T('eunchae', 'happy', "Solar-unnie! Shoes off, you can't walk on the pictures. Sit there. No, there, that's February."),
    N("Solar sat down in a gap between two months. The pictures were the long ones. Thirty seconds each, the shutter held open on a count: Eunchae's whole year in this station, in this spot. She'd explained it in the autumn. Only what stays still stays. A person who stood for the half minute came out solid; a person who walked through was a smear, a ghost, a stroke of color; a crowd was fog with shoes."),
    N("The old ones were fog. The clock, the pillars, the departures board, sharp as an etching, and through them a river of blur. Here and there a figure half caught where somebody had waited for a friend. She'd once shown Solar a whole page of the landlady from the river street, in the garden, in the kitchen, at the gate, and in every one the woman had been a soft gray shape, though she'd stood perfectly still. Eunchae hadn't known what to make of that in July."),
    T('eunchae', 'neutral', "Okay so that's before. Now look at these. These are since the sixth."),
    N("She slid the newest album across. Solar looked, and the back of her neck went cold."),
    N("The concourse. The clock. And people. Not fog. People, standing in the river of blur like rocks in a stream, every one of them pin sharp: a man with a briefcase, a woman with a child by the hand, a schoolgirl, a porter. You could count their eyelashes. You could read the time on the man's watch."),
    T('eunchae', 'neutral', "They weren't standing still. I was watching. They were walking. He went all the way across to platform two while I was counting. But he didn't *go* across, he was just here and then he was there. The camera only got the here."),
    T('eunchae', 'sad', "There were four on the sixth. I thought I'd got lucky. On the ninth there were thirty. I counted yesterday off the clock stairs and it's about one in three."),
    { n: "She turned the pages. Day after day of the same wide shot. It was like watching frost come up a window. A few sharp figures; then a scatter; then so many that the blur between them was the thinner thing, a little smoke running among statues.", sfx: 'page' },
    T('eunchae', 'neutral', "And the white ones don't show at all different. That's the scary bit. See her? She's white now, I saw her this morning by the kiosk. But in the picture from last week she's still got color and she's just as sharp. They go sharp first. Ages first. Before you could ever tell by looking."),
    T('eunchae', 'serious', "So I can tell. Me. With this. I can tell a week early."),
    C(O("Have you shown Mitsuru?", 2, [
        T('eunchae', 'neutral', "Chaewon-unnie took a set. They're on the board. Mitsuru-san looked at them for a really long time and then asked me how much film costs."),
        T('eunchae', 'happy', "{^She's buying me film!^} A whole case! I've never had a whole case!")
      ]),
      O("Who's in here that we know?", 3, [
        N("Eunchae's face changed. She pulled one album closer with a finger, and then pushed it over."),
        N("The concourse again. And by the ticket gates, sharp among the smears, three women with shopping bags, laughing. One had her head back. One had her sleeves pushed up. Solar knew the way each of them stood."),
        T('eunchae', 'sad', "I wasn't going to show you that one. They came through on Thursday. Your moms. I waved and they waved."),
        T('eunchae', 'sad', "I took four. They're sharp in all four.")
      ]),
      O("Take one of the two of us.", 3, [
        T('eunchae', 'surprised', "Now? Here? Okay! Okay, don't pose, posing's cheating.")
      ])),
    N("She set the camera up anyway, in the end, on the floor between them, pointing back at the two of them and the clock. She did the count out loud. She always did. *One. Two.* It took effort for Solar to sit there for thirty seconds with a lens on her; she'd spent eight days coming out of cameras as a white hole."),
    N("*Twenty-nine. Thirty.* And Eunchae's lips went on moving. One more. A sixth of a minute's worth of habit, the extra second she'd always listened into after a count, for a voice she couldn't place."),
    T('eunchae', 'happy', "Oh! I don't have to do that anymore. I know who it was. I'm still going to. It's nice. It's like leaving the door on the latch."),
    N("She looked at the back of the camera. She made the sound she made over puppies."),
    N("Two girls on a station floor among open albums. Neither was sharp. Eunchae was a pink smear with a grin in it; she'd been bouncing. And Solar was there. Not burned out. Not a hole. A soft shape, the color of her own shirt, with the line of an arm where she'd pushed her hair back and a darker blur at her feet where a shadow had shifted with her."),
    T('eunchae', 'happy', "{^You're so blurry!^} Look at you! You breathed the whole time! You scratched your nose, that's this bit, that's your elbow going up!"),
    T('eunchae', 'neutral', "I'm putting it in the book. Not the last page. The last page is saved. The one before."),
    N("She peeled the backing off a corner mount with her teeth. Behind her, under the big clock, a man with a briefcase stood on the concourse, and then stood six feet further on, and then stood at the gates, and the minute hand over his head went round as it always had.")
  ] });

  /* ── Yunjin · 11 · on my left ── */
  add('yunjin', { rank: 11, after: '3/16/2011', title: '11: on my left', place: 'Port Island · Harbor', time: 'Daytime', music: 'tender', scene: [
    { bg: 'eqx-harbor' },
    N("Two cans on the seawall. She'd bought two for a year, and drunk one, and carried the other home in her pocket to go cold on a shelf. Today she'd opened both."),
    T('yunjin', 'neutral', "Sit. Other side. No. Left. You know which side by now."),
    N("Solar sat on her left. The concrete was warm. The water lay flat and white and a foot too low, with a dry tide line above it, and Yunjin's shoulder came over against hers at once, the full weight of it, like a door finding its frame."),
    T('yunjin', 'neutral', "You're going to ask how long. I could see you working up to it on the roof. So. Six."),
    T('yunjin', 'neutral', "I was six. I was on the number twelve bus with my mother, going to my aunt's. It was full. And I had my bag on the seat next to me, on the left, and a lady asked me to move it so she could sit, and I wouldn't."),
    T('yunjin', 'neutral', "I wasn't a rude kid. I was a suck-up, honestly. But I said, *somebody's sitting there*. And my mother smacked my hand, and the lady sat down, and I cried for eleven stops. I thought she'd sat on a person."),
    N("She drank some coffee. She made the face."),
    T('yunjin', 'neutral', "That's the first one I've got. After that it was just how I was. I'd lay an extra spoon. I'd hold a door a second too long. I walked on the right of every pavement. My mother told people I had an imaginary friend, and then I was twelve and she stopped telling people."),
    T('yunjin', 'sad', "I never saw her. The friend. I want that clear, I didn't have a little glowing girl following me round. I had a gap. It was just a draft on one side."),
    C(O("And then I walked in.", 3, [
        T('yunjin', 'neutral', "And then you walked in. Last winter, in Incheon, into somebody else's front room, in a coat that wasn't yours, looking like you were pricing the exits."),
        T('yunjin', 'sad', "And the draft stopped. Like somebody'd shut a window. I had to go and stand in the garden. I told Kazuha I'd had bad shrimp.")
      ]),
      O("Why didn't you tell me? In Incheon. Here. You had all this time.", 3, [
        T('yunjin', 'neutral', "Tell you what? I didn't have the stage. I didn't have six. I had *I've been keeping a seat for you on a bus since I was six*. You'd have been so kind about it. You'd have got that look."),
        T('yunjin', 'neutral', "So I called you wifey and bought you bad coffee. It was the nearest I could get without frightening the horses.")
      ]),
      O("(Lean back against her. Let her talk.)", 2, [
        N("She pushed back. Yunjin grunted, and settled, and they sat propped on each other like two cards."),
        T('yunjin', 'neutral', "...Then you walked into a front room in Incheon, last winter, and the draft stopped. I went and stood in the garden. I told Kazuha I'd had bad shrimp.")
      ])),
    T('yunjin', 'neutral', "Here's the thing I worked out, though. Sitting on this wall all year with a spare can. Why I couldn't say it even after I knew you. Even here, with two years of you on this wall."),
    T('yunjin', 'serious', "It's that if I tell you, you've got it because I gave it to you. And then it's mine in your mouth. You'd carry it round to be nice. You'd be the girl Yunjin's been waiting for. You'd be so good at it."),
    N("Solar's breath caught on that. Yunjin felt it; they were close enough."),
    T('yunjin', 'neutral', "Yeah. I know what you do, Sol. I've watched you do it at a dinner table, for a whole house, with a smile on. Somebody shows you the shape they need and you pour yourself in. I wasn't going to be one more person holding out a mold."),
    T('yunjin', 'neutral', "So you had to find it. With your own feet. And if you never did, then I had a friend I bought coffee for, which, frankly, was already more than I thought I was getting."),
    T('yunjin', 'serious', "That thing up there doesn't get that. It thinks if you want something the kind thing is to hand it over. It handed me you. On a mark. Never leaving. It was exactly what I'd asked for on a bus when I was six."),
    T('yunjin', 'sad', "And it was a wall.{|} It was just a better wall."),
    N("A gull that had been sitting on the flat water for ten days sat on it still. Yunjin finished her can. She reached across, and took Solar's, and shook it, and found it half full, and looked at her."),
    T('yunjin', 'happy', "You hate these."),
    T('solar', 'neutral', "They're {_terrible_}."),
    T('yunjin', 'happy', "They're so bad. I've been buying you a thing you hate for two years and you never said. That's the nicest thing I ever heard. Don't finish it. On purpose."),
    { n: "She tipped the rest of it over the wall, into the white water, in a brown thread. It was the first thing to go into that harbor in ten days that hadn't been asked for. The gull turned its head.", sfx: 'drip' },
    T('yunjin', 'neutral', "Tomorrow I'm getting you the peach one. You're going to hate that too. I want to watch.")
  ] });

  /* ── Hanne (link id 'unknown') · 11 · asked for ── she has no speaker lines; what she says is narration ── */
  add('unknown', { rank: 11, after: '3/15/2011', title: '11: asked for', place: 'Iwatodai Station · Steps', time: 'Evening', music: 'mystery', scene: [
    { bg: 'eqx-station-steps-day' },
    N("*Night,* Hanne had said. There wasn't one. Solar came at eight, in the white, and found the steps empty of listeners for once and the viola in its case with the lid shut."),
    N("She was sitting where she always sat, halfway up, in the blue coat. Her hands were in her lap. She was looking at them the way you'd look at two parcels left on your doorstep with no card."),
    N("Solar sat on the step below. The stone was warm. Hanne's shoe came over against her hip and pressed."),
    N("*Ten,* Hanne said. She held them up and spread them. *I have counted. I count every hour. I think perhaps one will have gone again and I am always wrong.*"),
    N("They were long hands. A string player's. On the left one, the four fingers that had come back were paler than the thumb, and unmarked: no callus on the tips, no groove from the string, the nails a little soft. Baby's fingers, on a grown wrist."),
    N("*They play,* she said. *You heard. I put them on the string and they know where to go. They know scales I never learned. This morning they played a caprice. I do not know the caprice. I stood here with my own arm doing it and I wanted to be sick.*"),
    N("*My mother wished me to play like that. She had a teacher come. The teacher said I had a small talent and a large stubbornness, and my mother said, then we will work on the first. We never found any more of the first.* Her mouth moved, not quite a smile. *The stubbornness was mine. I played badly, and it was me who was doing it.*"),
    C(O("You don't want them.", 3, [
        N("*I want fingers,* Hanne said. *I am not a saint. I missed buttons. I missed holding a cup in the hand I chose.* She turned the left one over. *I do not want these. These are someone's idea of what I lost. I lost four bad fingers that had done a bad thing and were sorry. I got back four that have never done anything.*")
      ]),
      O("(Take her left hand. Look at it properly.)", 3, [
        N("She took it. Hanne let her; her whole arm went rigid, and then didn't. The new fingers were warm and smooth and very slightly too even, each the same width, as if drawn with a rule. Solar turned the hand over and found, at the wrist, the paler band where a strip of blue cloth had been tied all winter."),
        N("*Yes,* Hanne said. *That is mine. That mark. I earned that. Hold that part.*")
      ])),
    N("She was quiet for a while. A train came in overhead and stood. No one got off it."),
    N("*I will tell you what I think of it,* she said. *I said I would.*"),
    N("*I chose one thing in my life. One. I opened a door when I was lonely and I spent a year being sorry, and then I climbed a rope that was rotten, and I cut a thing loose, and I fell. I knew I would fall. I tied my wrist to it so that I would not change my mind.* She said it flatly, looking at the white street. *It was the first thing I ever did that nobody asked me for. It was all mine. I had it for a second and a half, going down, and I thought, there. That is who I was.*"),
    N("*And then I am on these steps with a coat on. And somebody has asked for me back.*"),
    N("Her voice hadn't risen. It had gone lower, and very even. Solar had heard Miseon use that voice once, to a man who'd tracked mud into her hall."),
    N("*I did not hear them ask. Nobody came to me and said, Hanne, would you like. Somebody wanted, somewhere, and a thing reached into the field and picked me up out of my row like a coin off a table. I was put down. I had been put down by my own hand, and they have undone it. They have taken my one thing and said, there, there, you did not mean it.*"),
    N("{.*I meant it.*.}"),
    C(O("It might have been me. I wanted you back.", 3, [
        N("Hanne turned and looked at her. It was the gray glance, the quick one, but it didn't go away again. It stayed, and went over her face piece by piece."),
        N("*No,* she said. *You wanted. That is not the same as taking. You are not white. You carried my feet up a well and you put me down where I asked and you cried, I am told, like a child with a cut knee. That is what a person does who is letting someone have her own death.*"),
        N("*It was somebody kinder than you. Somebody who never met me. Somebody on these steps with a shopping bag who thought, that poor girl, I wish.* She breathed out through her nose. *I am the answer to a stranger's good heart. I could spit.*")
      ]),
      O("Who?", 2, [
        N("*I do not know. That is the insult of it.* She gestured with the wrong hand, the whole new one, down the white steps. *Six, seven of them stood here every night to listen. Any of them. All of them. Somebody with a shopping bag who thought, that poor girl, I wish. I am the answer to a stranger's good heart.*"),
        N("*It was not you. I would know your asking. Yours has teeth in it.*")
      ]),
      O("I'm sorry.", 2, [
        N("*Do not be sorry. You did not do it. You are the only one in this town who looks at me as if I am an accident.* The shoe pressed harder against her hip. *Everyone else smiles. The baker gave me a bun. He said, so glad to see you up and about.*")
      ])),
    N("She reached down for the case. She undid the catches, and took the viola out, and laid it across her knees without lifting the bow. Then she felt in her coat pocket and drew out a strip of blue cloth, frayed at both ends, gray with handling."),
    { n: "She tied it round her right wrist. She used the new fingers to do it, and they did it deftly, in one motion, and she pulled the knot apart and did it again, slowly, clumsily, with her teeth, the way she'd had to all winter. It came out lopsided. She tied the other end to the frog of the bow.", sfx: 'cloth' },
    N("*There,* she said. *I do not need it. I am keeping it. If I am to be given things I will at least be badly dressed.*"),
    N("She put the bow on the string. She played the long slow thing, the one she'd played here every night since the autumn. Her fingers found every note in the middle of itself, and she let them. Then, at the end of the phrase, where for six months there'd been a gap the width of a missing finger, she lifted her hand off the neck altogether, and left the gap."),
    N("One bar of nothing. The open string, ringing on by itself, going sour."),
    N("*That is me,* Hanne said, into it. *That part. If you hear it you will know I am still in here and I am still angry.*"),
    N("She played on. Solar sat on the warm step with a shoe against her hip, and at the end of every phrase she listened for the hole, and each time, on purpose, it was there.")
  ] });

  /* ── Haechan · 16 · counting ── he knows nothing; the tally is of things he's noticed about himself ── */
  add('haechan', { rank: 16, after: '3/15/2011', title: '16: counting', place: 'Iwatodai Dorm · Laundry Room', time: 'Evening', music: 'night', scene: [
    { bg: 'eqx-iwatodaidorm-laundryroom' },
    N("He'd taped a towel over the little back window. It glowed. A square of white terry cloth lit from behind like a lampshade, with the brand name showing through backward. The room was the color of the inside of an eggshell."),
    N("He was on the warm dryer with his knees up. No recorder on them. No laptop. He had nothing in his hands, and he'd clearly been finding that out for some time: there was a deck of cards on the machine beside him, and a rubber band, and a spoon."),
    T('haechan', 'neutral', "Hey. Welcome to day ten of having no job. I've learned to hang a spoon off my nose. You want to see? It's all in the breath."),
    N("She got up on the cold one. He looked at the spoon and didn't pick it up."),
    T('haechan', 'neutral', "It's weird, right? Having nothing to call. I didn't think I used him that much. I only had him a year and a bit. But I keep going to, like, lean on him. You know when a table's been moved and you put your hand down?"),
    T('haechan', 'smirk', "So I've got a hobby. You're gonna love this. I'm a list guy now."),
    N("The receipts came out. There were four of them, taped end to end into a strip, folded like a map. He smoothed it on his knee."),
    T('haechan', 'neutral', "This is stuff I know that I've got no business knowing. Not big stuff. I'm not predicting earthquakes. Dumb stuff. I only started writing it down 'cause of the bike shed, and then I couldn't stop seeing it."),
    { n: "He read them out, tapping each with a finger.", sfx: 'tap' },
    T('haechan', 'neutral', "*Bike shed, 11:50, didn't decide to.* You know that one."),
    T('haechan', 'neutral', "*Fourth stair.* I've been stepping over the fourth stair at the school. The one up to the roof. Every time. I noticed yesterday. There's nothing wrong with the fourth stair. I went back and stood on it. It's a great stair."),
    T('haechan', 'neutral', "*Light switch.* I reach for one when I come in here. On the left, about shoulder height. There isn't one, it's a pull cord, it's always been a pull cord. I've hit that wall with my hand like thirty times this week."),
    T('haechan', 'neutral', "*Shade.* I move out of the light. All day. I don't choose to. I'll be standing in the yard and I look down and I've walked into the one bit of shadow like a cat. Minji's got me doing it on tape."),
    T('haechan', 'neutral', "*4:12.* I wake up at 4:12. On the dot. I sit up, wide awake, like somebody called me for a shift. Nothing's happening. It's noon. I go back to sleep."),
    N("He held the strip out so she could see the last line. It was the one he hadn't shown her in the courtyard. Small, lowercase, pressed hard."),
    N("*the tune. 4th bar. i know how it ends and i can't hear it.*"),
    T('haechan', 'neutral', "And that. That one's the worst, 'cause it's my whole thing. I'm the guy whose song ends. It's on my laptop, it's got an ending, it's got a name."),
    T('haechan', 'serious', "And there's some other song with a hole in the same place and I'm back to not being able to get there."),
    C(O("Does it scare you?", 3, [
        T('haechan', 'neutral', "Nah."),
        N("He thought about it properly. He always did, when she asked him straight; it was why she asked so rarely."),
        T('haechan', 'neutral', "No. It bugs me. That's different. It's like finding out I sleepwalk. I'm not scared of the guy, he's me, he's just doing stuff while I'm not looking. I want to know where he goes."),
        T('haechan', 'smirk', "I bet it's somewhere stupid. I bet I get up at 4:12 and reorganize the fridge.")
      ]),
      O("None of those came from outside. Nobody handed you those.", 3, [
        T('haechan', 'neutral', "Yeah. I thought about that. I checked. I was like, is this a present? Did I wish for sight lines?"),
        T('haechan', 'neutral', "It doesn't feel like the chocolates. The chocolates were better than me. This is exactly as good as me. It's just me doing stuff I don't remember learning."),
        T('haechan', 'smirk', "Which, honestly, describes most of high school.")
      ]),
      O("(Step over to his dryer. Look at the list with him.)", 2, [
        N("She crossed the gap and sat beside him, on the warm one, which wasn't built for two. He moved his knee to make room without looking up. Their shoulders were touching. She read the strip from the top, all four receipts of it, konbini coffee and a rice ball and bandages and coffee."),
        T('haechan', 'neutral', "Yeah. That's the whole file. One guy, four receipts, no leads.")
      ])),
    T('haechan', 'neutral', "I'm not asking you, by the way. I can see you getting the look. You don't know what it is either. You've got your own thing going on, with the tape and the girls, and it's good, I like it on you. This isn't that."),
    T('haechan', 'neutral', "I'm just telling you 'cause if I start walking into walls you should know it's a pattern."),
    R([
      N("He folded the strip along its creases and put it in her hand instead of his pocket. He closed her fingers on it. Then he kept his hand there, round hers, and looked at the glowing towel."),
      T('haechan', 'neutral', "Here's one that's not on the list, 'cause I've always known it and it never needed writing down."),
      T('haechan', 'serious', "I know where you are. In a room. I don't have to look. I could find you in this building with a bag on my head. That's not new. That's since Syracuse, that's since a hallway in Incheon, that's both of me."),
      T('haechan', 'smirk', "I used to think that was just being into you. Now I'm a list guy and I'm like, huh. Maybe file that."),
      C(O("(Kiss him. Bag or no bag.)", 3, [
          N("She turned his face with two fingers on his jaw and kissed him. He made a pleased, surprised noise, as if he hadn't been angling for exactly that for five minutes, and his hand came off hers and up the back of her neck into her hair."),
          N("It was slow. The dryer hummed under them, warm through her jeans. He kissed the corner of her mouth, and under her ear, and the place where her collar had slid; and then he stopped, with his forehead on her shoulder, and breathed, and she felt him grin against her shirt."),
          T('haechan', 'smirk', "I can see everything. This is the worst lighting I've ever made out in. You've got a freckle there. I've known you two lives and I didn't know about that freckle."),
          T('haechan', 'neutral', "Putting it on the list. Under *stuff I had every right to know and didn't*.")
        ]),
        O("Prove it. Shut your eyes. I'll move.", 3, [
          T('haechan', 'smirk', "Oh, it's like that. Okay. Okay. Go."),
          { n: "He shut them. She slid off the dryer, quietly, in her socks, and crossed to the far corner by the ironing board, and stood. She didn't breathe.", sfx: 'steps-carpet' },
          N("He got down. He walked straight to her, in the white glow, with his eyes shut and his hands in his pockets, round the basket in the middle of the floor without touching it, and stopped an inch off, and tipped forward until his mouth was on her forehead."),
          T('haechan', 'neutral', "{.Found you.}."),
          N("He didn't open his eyes for what came after, either. She kept hers open. Somebody had to keep watch on the door.")
        ])),
      { n: "Later he walked her up. On the third-floor landing Taejoon was on his step with a newspaper, at eleven, in broad noon, exactly as he'd been every night since February. He turned a page.", sfx: 'page' },
      T('haechan', 'neutral', "Evening, sir. Still not dark. I checked.")
    ], [
      N("He folded the strip along its creases. He held it a second, and then he put it on top of the cold dryer, beside her, where the box of receipts had sat all year."),
      T('haechan', 'neutral', "You hold on to that one. I've got the originals up here. I want a second copy somewhere that isn't my pocket, in case I, I don't know. Wash these jeans."),
      C(O("I'll keep it safe.", 3, [
          N("She folded it once more along his creases and put it in the inside pocket of her coat, the one that buttoned, and buttoned it."),
          T('haechan', 'happy', "...Okay.{|} Cool. Buttoned and everything. That's a good file.")
        ]),
        O("What happens when it gets to ten?", 2, [
          T('haechan', 'neutral', "Then it's a list, and I bring it to the smartest person I know, and she looks at it and goes *huh*."),
          T('haechan', 'smirk', "And then we get noodles. That's as far as I've planned. It's a two-step plan and one of them's noodles.")
        ])),
      T('haechan', 'neutral', "You want to see the spoon thing now? I've been holding it back. It's really good.")
    ]),
    N("He did the spoon. It stayed on for nine seconds. He counted them out loud, cross-eyed, and when it fell he caught it left-handed, without looking, an inch off the floor."),
    N("He looked at the spoon in his hand. He looked at her."),
    T('haechan', 'neutral', "...No. That one's just reflexes. Not everything's a clue.")
  ] });

  /* ── Akihiko · 16 · open hand ── opens before 3/14: nothing the six learn is said here ── */
  add('akihiko', { rank: 16, after: '3/13/2011', title: '16: open hand', place: 'Port Island · Pier', time: 'After School', music: 'tender', scene: [
    { bg: 'port-island-pier' },
    N("He wasn't running. He was at the gate end of the pier in his training jacket, standing at the rail with his forearms on it, and the bay in front of him lay as white and flat as a floor."),
    N("There were no saucers. He'd let the last of those go into the water on the final day of February, with his hand open, and the bollards had stood bare ever since. She'd been there. She had his stopwatch in her drawer."),
    N("His hands hung over the rail. Both of them were fists."),
    T('akihiko', 'neutral', "I ran this morning. Don't look like that, I can still run. You can run with them shut. It's what everybody does. It's how I ran for six years."),
    T('akihiko', 'sad', "Forty-six seconds. A personal best. I didn't want it."),
    N("She came and stood at the rail beside him. The iron was warm. Out past the last bollard a fishing float sat on the water without bobbing."),
    T('akihiko', 'neutral', "I want to tell you when I asked for this. I've been working it out. It wasn't one time."),
    T('akihiko', 'sad', "The first was when I was twelve. There was a fire. You know about the fire. I had her wrist, and then I had her sleeve, and then somebody had me round the waist, and I didn't have anything. I remember looking at my hand afterward. I thought, if it had just been stronger. If it could have just held."),
    T('akihiko', 'neutral', "That's the whole reason I ever put on a glove. I wasn't trying to hit anybody. I was trying to build a hand that didn't let go."),
    T('akihiko', 'sad', "And then this year. Every time it stuck. On a rail. On an old man's sleeve. I couldn't get it open, and I hated it, and under the hating there was this small voice going, *good. Good. Hold.*"),
    N("He lifted the right one off the rail and looked at it. It was a beautiful fist. Thumb outside, wrist straight, the knuckles in a line. Kanda-san had spent four years trying to get him to make exactly that and then loosen it."),
    T('akihiko', 'serious', "So something heard a twelve-year-old. That's what I think. It went all the way back and found the first time I wanted it and gave me that. A hand that holds. No effort. I could hang off this rail by two fingers till April."),
    T('akihiko', 'sad', "I spent a year learning the other thing. Out here. With you. I got it down to forty-nine seconds with my hands open and I let thirteen saucers fall in the bay and it was the best thing I ever did. I want those. The ones that didn't close. I want the hands that learned something."),
    C(O("Give me the right one.", 3, [
        N("He held it out. She took it in both of hers. It was hot, and hard as a knot in a hawser. In the gaps between the fingers she could see the edge of something white, a curved piece, that he'd been carrying for a day and a night.")
      ]),
      O("What's it like? When you try?", 2, [
        T('akihiko', 'neutral', "Like pushing on a door that opens the other way. Everything I've got goes into it and it's the wrong direction. The harder I try, the tighter it gets."),
        T('akihiko', 'serious', "Shinji got them open with a spoon handle. For an hour. I'd rather it wasn't a spoon."),
        N("He held the right one out to her. She took it in both of hers. It was hot, and hard as a knot in a hawser, and in the gaps between the fingers she could see the edge of something white.")
      ])),
    N("She didn't pull. She'd watched Shinjiro try that. She turned his fist over, so the knuckles were in her palm, and found the little finger, and put her thumb under the tip of it."),
    T('solar', 'neutral', "{.Don't open it.}. Just let me have this one. You hold the rest."),
    N("He frowned. Then she felt him do it: felt the effort go out of his arm, not into the hand but away from it, back up into his shoulder, like a man setting down the end of something. He stopped trying to open the fist. He only stopped holding the one finger."),
    N("It came up. A quarter inch. She kept her thumb under it. Then the next one, the ring finger, when he'd looked away at the water and taken two breaths. It was like getting a child to let go of a railing. You couldn't do it by strength, and you couldn't do it at all if they were watching you."),
    R([
      N("She talked to him while she did it. Low, about nothing. About how he ate rice, corner first. About the morning he'd woken with her hair in his mouth and lain there for ten minutes rather than move. His ears went red. The middle finger came up on its own."),
      T('akihiko', 'blushing', "...You're doing that on purpose."),
      T('solar', 'neutral', "Is it working?"),
      T('akihiko', 'blushing', "I'm not going to dignify that."),
      N("The forefinger. The thumb, last, sliding off the others. His hand lay open in hers, palm up, shaking, with the white piece in the middle of it: a curve of plaster the size of a mussel shell, with the weave of an overcoat pressed into one side."),
      C(O("(Kiss his palm. Beside it, not on it.)", 3, [
          N("She bent and put her mouth to the heel of his hand, by the wrist, where the pulse was going like a runner's. He made a sound, and his other arm came round her, fist and all, and held her against his chest so hard she felt the zip of his jacket print itself on her cheek."),
          T('akihiko', 'sad', "I can't open this one to hold you properly. I'm sorry. This is the best I've got today."),
          N("It was a great deal. She stayed in it. Over his shoulder a float sat on a white bay, and his heart went at her ear, fast and uneven and entirely his.")
        ]),
        O("There. That's the hand I know.", 3, [
          T('akihiko', 'sad', "Yeah. That's the one. Look at it shake. It never shook when it was shut."),
          N("He turned it and laced his fingers through hers, clumsily, carefully, as if he'd been lent it. Then he leaned down and kissed her, once, lightly, like someone checking that a thing still worked."),
          T('akihiko', 'neutral', "Okay. That still works.")
        ]))
    ], [
      N("She talked to him while she did it. Low, about nothing. About Junpei on the gatepost with the stopwatch. About the scarecrow he'd threatened to run like. The corner of his mouth went. The middle finger came up on its own."),
      T('akihiko', 'neutral', "...Is this a technique? Did you get this off somebody?"),
      T('solar', 'neutral', "I got it off you. You did it for a year. I was watching."),
      N("The forefinger. The thumb, last, sliding off the others. His hand lay open in hers, palm up, shaking, with the white piece in the middle of it: a curve of plaster the size of a mussel shell, with the weave of an overcoat pressed into one side."),
      C(O("(Put your own hand open beside it. An inch.)", 3, [
          N("She let go, slowly, and held her own hand out flat beside his. Not touching. An inch. Two open hands over a rail. He looked at the gap."),
          T('akihiko', 'neutral', "...An inch.{|} Your dad's trick."),
          T('akihiko', 'happy', "I'm rusty. Give me a minute. I used to be the best in the world at this.")
        ]),
        O("There. Best friend's privilege.", 3, [
          T('akihiko', 'happy', "In every year. You said that on a roof."),
          T('akihiko', 'sad', "Look at it shake. It never shook when it was shut. I'd take the shaking.")
        ]))
    ]),
    N("He looked at the piece in his palm for a long time. He didn't close his hand on it. That took everything he had; she could see the fingers wanting to."),
    T('akihiko', 'neutral', "He's in a kit bag on my desk. The rest of him. I'm going to put this back with it. And then I'm going to ask Mitsuru what you do with a man who's salt. I think you take him to the sea. I don't know. He hated the sea, he said it was bad for the knees."),
    T('akihiko', 'serious', "It'll shut again. Tonight. In my sleep. I can feel it wanting to."),
    T('akihiko', 'neutral', "But that's all right. Now I know how it opens. From the little finger, with somebody there, and not looking."),
    N("He set the white piece on top of the nearest bollard, in the center, where the first saucer had once sat. He stood back from it with his right hand open at his side and his left still shut, lopsided, like a man half out of a coat."),
    T('akihiko', 'happy', "One down. I'll take it. That's a round.")
  ] });

  /* ── Shinjiro · 16 · seconds ── opens before the 3/14 scene: nothing the six learn is said here ── */
  add('shinjiro', { rank: 16, after: '3/14/2011', title: '16: seconds', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', music: 'tender', scene: [
    { bg: 'iwatodaidorm-kitchen' },
    N("Every pan in the kitchen was out. They stood on the counters in a row, lids off, like an identity parade: the curry, a clear soup, braised daikon, an omelet rolled so even it looked machined, a pot of rice. Shinjiro stood in front of them with a tasting spoon and the expression of a man reading his own obituary."),
    T('shinjiro', 'neutral', "Taste that. Don't say anything. Just taste it."),
    N("She took the spoon. The curry. It was extraordinary. Deep and round, with the heat coming in late, each piece of carrot the same size and cooked to the same give. It was the curry on the box. It was the idea of curry."),
    T('shinjiro', 'neutral', "Now that one."),
    N("The soup. Clear as a window. The daikon, soft to the middle and holding its edge. She went down the line. There wasn't a fault in any of it, and by the fourth pan the spoon had started to feel heavy."),
    T('shinjiro', 'serious', "I haven't measured anything since Monday. I've been throwing stuff in blind. I put in salt with my eyes shut. I left the daikon on and went and had a smoke I don't even want anymore. I came back and it was that."),
    T('shinjiro', 'neutral', "I can't screw it up. I've been trying for a week. I dropped an egg on the floor yesterday on purpose and the damn thing didn't break."),
    { n: "He threw the spoon in the sink. It landed in the rack, handle up, neatly.", sfx: 'metal' },
    T('shinjiro', 'sad', "You know why I cook? Not 'cause I'm good. I'm all right. I cook 'cause you can't do it without paying attention. You look away for a minute and it's ruined, and then some kid's got nothing to eat. It kept me in the room. All last year, it was the one thing that kept me in the room."),
    T('shinjiro', 'sad', "And now it doesn't need me. I could walk out and it'd make itself. I'm standing in my own kitchen like a guy waiting for a bus."),
    { ifFlag: 'eqx-s6-awake-kitchen', then: [
      T('shinjiro', 'neutral', "I burned the kid's toast with my fingers. You saw. That worked. But I'm not holding every damn thing I make in a gas flame.")
    ] },
    C(O("When did you ask for it?", 3, [
        T('shinjiro', 'neutral', "...Wasn't one time. Every morning since August, I guess. Six o'clock, burning that kid's toast so he'd eat something. I'd stand here thinking, I just want to feed 'em right. One time. Without it costing anything."),
        T('shinjiro', 'serious', "That's the part I got wrong. It's supposed to cost something. That's what makes it a meal and not a delivery.")
      ]),
      O("It's really good, though.", 2, [
        T('shinjiro', 'neutral', "Yeah. I know it's good. That's not a compliment, that's a weather report."),
        T('shinjiro', 'serious', "Tell me it's too salty. Tell me the carrots are hard. Nobody's told me I did something wrong in eight days and I'm losing my damn mind.")
      ]),
      O("(Pick up the rice pot. Look inside.)", 3, [
        N("She lifted the lid. Every grain stood. It shone. There was no crust on the bottom, no stuck layer, none of the gold scorched skin he always scraped out afterward and ate himself, standing at the sink, when he thought nobody was looking."),
        T('shinjiro', 'neutral', "Yeah. No bottom on it. That's the best part of the pot and it's just gone. It won't catch. I've left it on high for an hour.")
      ])),
    N("He stood with his hands on the edge of the counter and his head down. She could see him thinking. It went on for some time. Then he reached over the stove and took down the oldest pot in the kitchen. The dented aluminum one with the loose handle, that had been in this dorm since before either of them, that nobody used because everything stuck to it."),
    T('shinjiro', 'neutral', "Rice. Two cups. Wash it. Don't wash it well."),
    N("She washed it badly. He ran the water himself and didn't measure it; he stuck a finger in, to the first knuckle, the way somebody's grandmother does, and frowned, and added a splash. He put it on the flame. He set a lid on it that didn't fit."),
    T('shinjiro', 'serious', "Now we're gonna stand here and ruin it. On purpose. And I want you to watch it with me, 'cause if I look away it'll come out perfect just to spite me."),
    { n: "They stood. The pot ticked. Steam came out from under the bad lid on one side. He didn't turn it down. He folded his arms. After ten minutes there was a smell, faint at first, then not: toast, and then past toast, the brown bitter edge of rice going over.", sfx: 'pot' },
    N("He let it go a minute longer than she could bear. His jaw was set. He was watching that pot as she'd seen him watch a boy at a table with a bowl of soft porridge."),
    R([
      N("She leaned back against him while it burned. He didn't unfold his arms at first. Then he did, and put them round her from behind, loose, with his chin on the top of her head, and they watched a pot together like it was television."),
      T('shinjiro', 'neutral', "This is a stupid date."),
      T('solar', 'neutral', "It's the best one this week."),
      T('shinjiro', 'neutral', "...Low bar. Whole town's a postcard."),
      N("His thumb had found the edge of her shirt, at the hip, and was going back and forth on the bare skin there, slowly, not as if he'd decided to. The kitchen smelled of scorching. She turned her head and he kissed her, sideways, awkward, tasting of the cigarette he hadn't wanted; and it went on long enough that it was the smoke alarm in the hall that stopped it."),
      T('shinjiro', 'neutral', "{^Shit^}. Okay. That's done.")
    ], [
      N("She stood at his elbow and watched it with him. Neither of them said anything. It was the easiest quiet she'd had all week: two people at a stove, letting something go wrong on purpose."),
      T('shinjiro', 'neutral', "You're the only one who'd stand here for this. Aki'd have turned it down by now. Can't help himself."),
      N("The smoke alarm in the hall went off. He let it shriek for a full three seconds, almost fondly, before he reached over and killed the gas."),
      T('shinjiro', 'neutral', "Okay. That's done.")
    ]),
    N("He took the lid off. The rice on top was gray and gluey and half raw. He dug the paddle down through it to the bottom, and it scraped, and he turned it over."),
    N("Black. A crust as thick as a coin, welded to the aluminum, with a rim of dark gold where it met the rest. He broke a piece off with his fingers. He ate it. She watched his whole face come down off wherever it had been for eight days."),
    T('shinjiro', 'happy', "...That's terrible. That's the worst rice I've made since I was nine."),
    T('shinjiro', 'neutral', "Here. Eat the burnt bit. It's the only part that's got anything in it."),
    C(O("(Eat it.)", 3, [
        N("It was bitter, and hard, and it stuck in her teeth. It tasted of a pan. It tasted of someone standing over it. She ate the whole piece and held her hand out."),
        T('shinjiro', 'happy', "Seconds. Yeah. Thought so.")
      ]),
      O("It's awful. Give me more.", 3, [
        T('shinjiro', 'happy', "There she is.{|} First honest review I've had all month."),
        N("He broke the crust in two and gave her the bigger half.")
      ])),
    { n: "They ate it standing, out of the pot, with their fingers, with five perfect dishes going cold on the counter behind them. He scraped the last of the black off the bottom with a spoon and set the pot in the sink to soak. It would take a day to get clean, and he looked at it in the water with real satisfaction.", sfx: 'pot' },
    T('shinjiro', 'neutral', "I'm using that one from now on. For everything. It fights back.")
  ] });
})();
