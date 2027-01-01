/* Persona 3: Equinox · Jungwon's winter (Dec 23 2026; Kat: "romance is one of the most valuable aspects of Equinox so it
   needs to be present for the players respective love interests"; the Dec 23 audit found him thin from December to March).
   Data only. Loads after texts.js and voicemails.js, before core.js (femc-equinox-game.html). It adds, never replaces:
     1. Eleven dated story events (FEMC_GAME_EVENTS, ids eqx-jwp-*). Six play for everyone (each with an { ifRomance } beat):
          12/1  early   eleven doors        the dorm's doors at six (story-between-3.js 1/4 says he does this every morning)
          12/10 lunch   the neatest hand    the council's card, the day after the persimmon tree
          1/18  lunch   present             the list of names from his 1/10 text, two days before the moon
          2/5   lunch   two envelopes       Setsubun's beans, counted by two ages
          2/16  lunch   forty centimeters   the courtyard well from the council room window, two days before the moon
          3/3   early   all shut            the last ordinary morning's round
        Five play only on his romance route (unlock: flag eqx-jw-chosen, links/jungwon.js rank 8; none spends a free slot):
          12/15 late    the 23:52           finals week, the dorm kitchen, Mr. Kim asleep in the lounge
          1/29  evening adjourned           nine days after the field; he hasn't slept
          2/27  evening one item            Room 4, the guesthouse empty for Sunday supper
          3/1   late    the twelfth         her light doesn't come on
          (12/15 and 1/29 wait up to a day or two for a free slot; `until` drops them after that.)
     2. Thirteen texts in his 1:1 thread from 12/5 to 3/4 (three romance-only), ids eqjw-*; each reply gives him notes.
     3. Three voicemails (phone.js reads FEMC_EQX_VOICEMAIL.list), ids vm-jw-4..6.
   Slots: every date and slot here was free of story events, trips and customs when written (see EQUINOX-TECH).
   Rules kept: heat on the romance route only, sensual and cut away; nobody who can die is named after their date (no
   Shinjiro, Aigis, Cherry, Mark, Junpei, no LE SSERAFIM girl but Yunjin; Mr. Ueda and Kanda-san only before 1/20);
   nothing says which door Solar chose on 12/21 or who goes home; no flags set or read but eqx-jw-chosen and dead.junpei.
   The house's "nothing sweet" rule holds after 12/22. No banmal. American spelling.
   [INVENTED — confirm]: he began the six o'clock round on 11/24, the morning after the mothers came back (a hundred
   mornings by 3/3, five of them Sunghoon's); the round is eleven doors; the kitchen door's handle with no frost on it
   until 12/22; the council's card for Mr. Edogawa and the form he finds he has for it; his essay mark ("more feeling");
   Mr. Kim's Wednesday timetables and "the 23:52"; the list read aloud at six; the two envelopes of beans; the thawed
   circle on the courtyard well's lid, measured at 12:40; Jay's lunch box; the guesthouse emptying for Sunday supper. */
(function () {
  'use strict';
  const EV = (window.FEMC_GAME_EVENTS ||= []);
  const TX = window.FEMC_GAME_TEXTS;
  const VM = window.FEMC_EQX_VOICEMAIL;

  const N = n => ({ n });
  const J = (f, t) => ({ s: 'jungwon', f, t });
  const S = (f, t) => ({ s: 'solar', f, t });
  const BOND = { bond: { jungwon: 1 } };
  const ROM = until => ({ flags: ['eqx-jw-chosen'], until });
  const CAST = { solar: 'Solar', jungwon: 'Jungwon' };

  /* ── 1. Story events ── */
  EV.push(

    // ── 12/1 · the dorm's doors at six ──
    { id: 'eqx-jwp-doors', date: '12/1', slot: 'early', consumes: true, title: 'eleven doors', place: 'Iwatodai Dorm · Front', time: 'Early Morning',
      cast: CAST,
      scene: [
      { bg: 'iwatodaidorm-front-winter', music: 'eerie' },
      N("December came in overnight like something that had been waiting at the end of the street. She woke at ten to six with her breath showing in her own room and the radiator ticking as if it were counting, and went to the landing window in her socks to see whether the frost had stayed, and it had; and there was somebody inside the gate."),
      { n: "A straight dark coat and a scarf. A school bag set down squarely on the path. A gloved hand on the handle of the front door, pressing it down once, slowly, and letting it up. Then the figure wrote something in a small book, and picked up the bag, and went round the side of the house toward the kitchen.", sfx: 'handle' },
      N("She knew the way he set a bag down. She had her coat on over her pajamas and was out on the step before she'd decided to be. Behind her, in the hall, Koromaru lifted his head off the mat, looked through the glass at the corner where the coat had gone, and put his head down again."),
      J('neutral', "Good morning. You weren't supposed to see this. It isn't on any agenda."),
      S('neutral', "What is it?"),
      J('neutral', "Doors. There are eleven, if you count the roof and the hatch by the bins, and I do. I try each one from the outside. Once. Then I write it down and go to school."),
      S('neutral', "Since when?"),
      J('neutral', "The twenty-fourth of November. The morning after your mothers came back. They went through a door and they were returned through one, and I found I couldn't stop thinking that a door is only ever a thing somebody decides about. So I've been coming to see what's been decided."),
      N("He showed her the book. A column of dates in the small hand, and beside each one the same four words. *Doors: 11. All shut.* Seven mornings. Today's line was still wet."),
      J('neutral', "Koromaru-san has cleared me. It took him six days. I respect that. I'd have taken longer."),
      N("They went round together. On the kitchen side the frost was on everything, the bins, the hose reel, the step, every blade of the dead grass; and on the handle of the kitchen door {!there wasn't any!}. The brass was dull and dry and clean, in a white world, the exact shape of a hand."),
      J('serious', "That's the fourth morning. I haven't told Mitsuru-sunbae. I don't yet know what I'd be telling her. {.*A handle is warm.*.} That's not a report. That's a sentence."),
      { n: "He didn't touch it with his bare hand. He pressed it down with one gloved finger, once, and it held, and he let it up, and wrote. He held the book against his chest to write, she noticed, the way you'd hold a thing so that nobody could see whether it shook.", sfx: 'handle' },
      { choose: [
        { t: "(Walk the rest of the round with him.)", then: [
          N("She walked it with him in her coat and her socks, eight, nine, ten, the cold coming up through the soles of her feet like a second pulse. He let her try the last one. It held."),
          J('neutral', "Seconded."),
          N("He said it to the door, very quietly, and wrote."),
          BOND
        ] },
        { t: "Who asked you to do this?", then: [
          J('neutral', "Nobody. That's why I can do it properly. If somebody had asked, I'd be doing it for them. This way I'm only doing it because it's true that I'd rather know."),
          BOND
        ] }
      ] },
      { ifRomance: 'jungwon', then: [
        N("At the front again he capped the pen, and then didn't pick up his bag. He took her hands instead, both of them, bare and stiff with cold, and put them into his own coat pockets with his, and stood there on the path with her arms round him by a technicality."),
        J('flustered', "There's a twelfth. It isn't a door, so it isn't in the book. {.Second floor, third from the left..} I count it from the street before I start and again when I finish. It's the only thing on the round I check twice."),
        S('happy', "You told me you never do anything twice."),
        J('flustered', "I told you I don't knock twice. I'd like the distinction minuted."),
        { n: "He kissed her on the step with the frost creaking under both of them, a cold mouth going warm, unhurried, as if the house weren't about to wake up behind her, his gloved thumb at the hinge of her jaw; and when a light came on upstairs he didn't jump. He finished. Then he stepped back, and bowed, the short precise one, and picked up his bag, and went down the hill to school with his ears scarlet above the scarf.", sfx: 'creak' }
      ], else: [
        N("At the front again he capped the pen and picked up his bag, and looked at her properly for the first time, at the coat over the pajamas and the socks on the frozen step."),
        J('neutral', "Go in, please. Your feet. There's a twelfth item, and it's that you're standing on ice in your socks."),
        N("He bowed, the short precise one, and went down the hill to school. At the gate he stopped and looked back up at the house, at the windows, left to right, the way you'd run a finger down a list. Then he went on.")
      ] },
      { n: "She shut the front door behind her and tried it. Then, because nobody was looking, she tried it again.", sfx: 'door-close' }
    ] },

    // ── 12/10 · the council's card ──
    { id: 'eqx-jwp-card', date: '12/10', slot: 'lunch', consumes: true, title: 'the neatest hand', place: 'Gekkoukan High · Student Council Room', time: 'Lunchtime',
      cast: CAST,
      scene: [
      { bg: 'gekkoukan-student-council', music: 'badfeeling' },
      N("Nobody at Gekkoukan ate lunch on Friday. They sat in front of it. What the school had been told about Mr. Edogawa was one sentence long, and it had gone back to its classrooms carrying the sentence carefully, like a full bowl, and by noon the corridors had the hush of a building where everybody is listening for the next one."),
      N("Jungwon was in the council room with the door open, which he never did. On the long table in front of him: a white card with a black border, a fountain pen, uncapped, and a sheet of paper folded once."),
      J('neutral', "Come in. Leave it open, please. I'd like to be interrupted today, and nobody will."),
      J('neutral', "The president has asked me to write the council's card. For tomorrow. My handwriting's the neatest. That's the third time this year that my handwriting has been the neatest."),
      N("He unfolded the sheet and turned it round to her. It was a draft. *The Student Council of Gekkoukan High School wishes to express* and then a gap, ruled, the width of a name, and then the rest, every line of it, with small pencil marks where the breath should go."),
      J('serious', "I found it in my folder. I don't remember making it. I must have made it in July, for Suemitsu-sunbae, and kept it, the way you keep anything that's taken you an hour. I'm a schoolboy, and I have a form for this. With a space."),
      J('neutral', "Mr. Edogawa gave me sixty-one for an essay on protective charms and wrote *more feeling* in the margin. I was furious for a week. I'd like to give him more feeling. I've looked at the card. I can't find where it goes."),
      { choose: [
        { t: "Tear up the form.", then: [
          { n: "He looked at it for a long moment. Then he tore it, once, squarely, down the fold, and put both halves in his blazer pocket.", sfx: 'page' },
          J('neutral', "Not the bin. Somebody would find it and think it was a good idea."),
          BOND
        ] },
        { t: "(Bring your chair round to his side. Write it with him.)", then: [
          { n: "She carried her chair round the end of the long table and set it down beside his, close, on the side the pen was on.", sfx: 'set-down' },
          J('neutral', "Two hands on a condolence card. That's irregular."),
          J('neutral', "...Good."),
          BOND
        ] }
      ] },
      N("They wrote it badly on purpose. That was the method they arrived at: not one phrase that could have gone on anybody else's. It said he'd made the occult a subject with homework. It said that the council room window looked down on the door of the nurse's office, and that the light had been on in there later than in any other room in the school, all year, and that somebody had noticed. Jungwon copied it out fair in eleven minutes and didn't blot it."),
      J('sad', "He said it in the corridor last month, to nobody. {.*On every hill.*.} I wrote it down, because he seemed to want somebody to."),
      J('serious', "I don't do that anymore. Write a thing down because it seems to want writing. Not without asking who's reading. That's new, this year."),
      { ifRomance: 'jungwon', then: [
        N("The pen was still in his hand. She put hers over it. Not to stop it; it had already stopped. He turned his hand under hers, palm up, so that the pen lay across both, and looked at the open door, and for the first time in her memory of him, in either school, did not get up to shut it."),
        J('neutral', "I'd like one thing I do with this hand today to be {_for somebody alive_}."),
        N("He lifted her wrist, and turned it, and put his mouth to the inside of it, where the pulse was, and stayed there for the length of three beats. She felt him count them. His lips were warm and the rim of his glasses was cold against the heel of her hand. Out in the corridor somebody's indoor shoes squeaked past and didn't stop."),
        J('flustered', "Present. ...Minuted.")
      ], else: [
        { n: "She capped the pen for him, because he'd forgotten to, and he watched her hand do it as if it were a kindness of a size he hadn't budgeted for.", sfx: 'click' },
        J('neutral', "Thank you. Sit with me till the bell. You needn't say anything. I'd only like the minutes to show that the room had two people in it.")
      ] },
      { n: "When the bell went he signed it. Not *The Student Council*, the one line the form allowed. He wrote the council out, all nine, one name under another in his neatest hand, so that there'd be people on it. Then, after a moment, in the corner, very small, the date. He'd started dating everything. She'd noticed that in October. She hadn't asked him what he thought he'd need the dates for.", sfx: 'scratch' }
    ] },

    // ── 12/15 · finals week (romance) ──
    { id: 'eqx-jwp-2352', date: '12/15', slot: 'late', consumes: false, unlock: ROM('12/16'), title: 'the 23:52', place: 'Iwatodai Dorm · Lounge', time: 'Late Night',
      cast: { solar: 'Solar', jungwon: 'Jungwon', 'kim-dad': 'Mr. Kim' },
      scene: [
      { bg: 'iwatodaidorm-livingroom-night-winter', music: 'night' },
      { n: "One in the morning, in the middle of finals, and the house was asleep in the particular way of a house with exams in it: lamps left on under doors, a pencil rolling off a desk somewhere overhead and nobody getting up for it. She came down for water and found the lounge lamp on.", sfx: 'tap' },
      N("Mr. Kim was asleep in the armchair with a railway timetable open on his chest and his reading glasses pushed up on his forehead. Across the low table from him, sitting perfectly upright with his chin on his fist and his eyes shut, was Jungwon. He'd come at eight to do the express lines with her father, as he had since October. Nobody had sent him home. In front of him was tomorrow's sheet for her, half ruled, the fountain pen still in his fingers, and a thin blue line running off the edge of the paper and four centimeters across the table, where he'd gone to sleep in the middle of a word."),
      N("She took the pen out of his hand. He woke the way he did everything, all at once and in order: eyes, spine, the hand going to his tie."),
      J('surprised', "What time is it. No. Don't tell me. If you tell me, I'll know whether I've missed the last train."),
      S('neutral', "There's no train between here and the guesthouse. It's ten minutes on foot."),
      J('flustered', "I'm aware. I'd like to have missed it anyway."),
      N("She held out her hand. He looked at it, and at Mr. Kim, and at the sheet. He capped the pen. He squared the sheet to the edge of the table. Then he took her hand and let himself be led, in his socks, past the armchair, through the dark dining room and into the kitchen, where nobody had put a light on, and she didn't either."),
      { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'romance', soft: true },
      N("The fridge hummed. The window over the sink was white at the corners. He stood where she'd stopped him, against the counter, with his hands at his sides like a boy waiting to be told the rules of a game, and she undid the knot of his tie, which was a thing she'd wanted to do since about the middle of October."),
      J('flustered', "Point of order. Your father is eleven meters away."),
      S('happy', "Overruled. He's asleep."),
      J('flustered', "He's— yes. All right. Overruled. I'd only like it known that I raised it."),
      N("Then he stopped raising things. He got his hands under her and lifted her onto the counter as if he'd worked out beforehand exactly what she weighed, and stood between her knees, and kissed her like the answer to a question he'd been made to wait through three days of papers to give: thoroughly, and then not carefully at all. His glasses went on the draining board. Her fingers went into the back of his collar, where the skin was hot. He said her name into her throat, low, and his thumb found the top button of her pajama shirt and stayed on it, asking, and she said yes against his ear, and he made a sound she was going to think about through the whole of the English paper."),
      { n: "In the lounge the armchair creaked.", sfx: 'creak' },
      N("They both went still.{|} His forehead was against her collarbone. She could feel his heart going against the inside of her knee."),
      { s: 'kim-dad', f: 'neutral', t: "{....The 23:52 is the last one, Jungwon-ah..}" },
      { n: "Mr. Kim's voice, thick with sleep, perfectly mild, from the other side of two rooms. A page turned.", sfx: 'page' },
      { s: 'kim-dad', f: 'happy', t: "You've missed it. Terrible. There's a blanket in the hall cupboard. The couch is long enough. I've slept on it. Ask my wife why." },
      { n: "The stairs took his weight one at a time, going up. A door. Quiet.", sfx: 'steps-wood' },
      J('flustered', "...He knows the timetable. I taught him the timetable."),
      N("He was laughing, soundlessly, into her shoulder, shaking with it, and so was she, and it was a long while before either of them was fit for anything else. Then he lifted his head, and looked at her in the dark without his glasses, and was fit."),
      N("He slept on the couch. That went in the minutes. What time he got to the couch did not, and neither did the small blue thumbprint of fountain-pen ink she found under her collar at nine the next morning, in the examination hall, halfway down the first page, and sat the whole paper with, warm, like a hand that hadn't quite let go.")
    ] },

    // ── 1/18 · the list of names ──
    { id: 'eqx-jwp-roll', date: '1/18', slot: 'lunch', consumes: true, title: 'present', place: 'Gekkoukan High · Student Council Room', time: 'Lunchtime',
      cast: CAST,
      scene: [
      { bg: 'gekkoukan-student-council', music: 'tender' },
      { n: "The kerosene heater ticked. The windows of the council room ran. Down in the courtyard somebody had cleared the snow off the bench, and nobody had sat on it.", sfx: 'tick' },
      N("He had a single sheet in front of him, written on both sides in the small hand. He turned it over when she came in, from habit, and then turned it back, deliberately, the way you'd lay down a card you'd decided to play."),
      J('neutral', "This is the list. The one I told you about. Everyone who is here."),
      N("Names. One to a line, no headings, no categories, which from him was nearly indecent. The dorm. The guesthouse. Three mothers and three fathers, and a dog. And lower down, in a different ink, added later: the woman at the bakery by the station. The guesthouse's night porter. *Ueda-san. Kanda-san.*"),
      J('serious', "I've started adding people who aren't ours. {~That's how I know I'm frightened.~} I'm telling you so that it's been said aloud by one of us."),
      J('neutral', "I read it at six. Before the doors. Out loud, but quietly. Niki thinks I'm praying. I've let him think it."),
      S('neutral', "Is anybody supposed to answer?"),
      J('neutral', "No. They're asleep. That's the point of it. I only need to have said them. A name that's been said that morning is harder to take quietly. I've no evidence for that. I've decided not to need any."),
      N("Her own name was the first line. His was the last, a finger's width below the rest, and it was the only thing on the page {_in pencil_}."),
      { choose: [
        { t: "Read it to me.", then: [
          J('neutral', "All of it? It's four minutes. I've timed it."),
          N("He read it. All of it, in the minutes voice, level, a breath between each, the way a register is read on the first morning of a term; and she found she was sitting very straight, like a child waiting for her turn. He got to the end. He looked up."),
          J('neutral', "{....Solar..}"),
          S('neutral', "Present."),
          N("Something went across his face and was put away before she could name it. He made a small tick beside her name. It was the only tick on the page."),
          BOND
        ] },
        { t: "(Take the pen. Go over his name in ink.)", then: [
          { n: "She took the fountain pen from beside the diary, and uncapped it, and wrote over the pencil, slowly, staying inside his letters. *Yang Jungwon.* It dried darker than the rest.", sfx: 'scratch' },
          J('surprised', "That's a council document."),
          S('neutral', "It was in pencil."),
          J('flustered', "It was in pencil in case. ...Thank you. I hadn't finished the sentence, even to myself. In case of what."),
          BOND
        ] }
      ] },
      { ifRomance: 'jungwon', then: [
        N("Before he put it away he took the pen back, and turned the sheet, and on the first line, beside her name, in the same ink, wrote his own a second time. Close. No comma."),
        J('flustered', "Clerical. So that whoever reads it knows to look for both."),
        N("She leaned across the long table and kissed him over the diary and the pen and the page of names, and he kept one hand flat on the list the whole time, holding it down, as if a draft might take it, and the other at the back of her neck, holding that too.")
      ] },
      { n: "He folded the list in three and put it inside his blazer, on the left. {!On Thursday the moon would be full.!} Neither of them said so. He buttoned the blazer over the list, and checked the button, and when the bell went for fifth period he held the door.", sfx: 'bell' }
    ] },

    // ── 1/29 · nine days after the field (romance) ──
    { id: 'eqx-jwp-adjourned', date: '1/29', slot: 'evening', consumes: false, unlock: ROM('1/31'), title: 'adjourned', place: 'Iwatodai Dorm · Kitchen Door', time: 'Evening',
      cast: { solar: 'Solar', jungwon: 'Jungwon', yukari: 'Yukari', 'kim-dad': 'Mr. Kim' },
      scene: [
      { bg: 'iwatodaidorm-front-night', music: 'eerie' },
      N("He'd started doing the doors twice. Six in the morning and six at night, since the twentieth. Everybody knew that too, now, and nobody said anything about it, the way nobody said anything about Koromaru sleeping against the front door."),
      { n: "She went out to the bins at ten past six and found him at the kitchen door. He had his glove on the handle. He pressed it down, and let it up, and wrote; and pressed it down, and let it up, and wrote; and then stood looking at the book in the light from the window, and she watched him press the handle {~a third time~}.", sfx: 'handle' },
      J('neutral', "...I've counted this one three times. I can see that I have. It's in my own handwriting. {%I don't remember the first two.%}"),
      N("He said it with interest, like a fault in somebody else's accounts. Up close, the skin under his eyes was the color of the inside of a shell. There was soil under one thumbnail, still, nine days on, in the crease where a brush didn't reach."),
      S('serious', "When did you last sleep? All the way through."),
      J('neutral', "The nineteenth. I close my eyes and I'm counting rows. I get to the end and there's another one. It's very orderly. I'd have designed it that way myself."),
      N("She took the book out of his hand, and the pen, and put them in her own coat pocket. He let her. That frightened her more than the handle had."),
      S('neutral', "Meeting adjourned. Come upstairs."),
      J('flustered', "I'm not permitted on the second floor after nine. There's a rule. Mitsuru-sunbae had it laminated."),
      S('neutral', "It's ten past six."),
      J('neutral', "...So it is."),
      { place: "Iwatodai Dorm · Solar's Room", time: 'Evening', bg: 'eqx-solar-dormroom-night', music: 'romance', soft: true },
      { n: "He took his shoes off at her door and paired them, toes out, and then stood in the middle of her room with his coat on, looking at the bed as if it were a form with a question he hadn't prepared. She unbuttoned the coat. She unwound the scarf. She took his glasses off his face and folded them and put them on the desk, and he stood for all of it with his eyes on hers, swaying very slightly, like a tall thing in a small wind.", sfx: 'set-down' },
      N("Then she put her cold hands under his blazer, flat against his ribs through the shirt, and he woke up."),
      J('flustered', "I'm awake. I'd like that noted. I'm— extremely awake."),
      N("He kissed her with nine days in it. He got her back against the edge of the desk, and thought better of the desk, and took her down onto the bed with him instead, carefully, and then not: his mouth under her jaw, at the hollow of her throat, lower; the top two buttons of her cardigan undone by a boy who usually asked the chair's permission to open a window. She pulled his shirt out of his waistband. He drew a breath in through his teeth when her hands found skin. He said her name, and then *wait*, and then *no, don't wait, I withdraw that*, and she laughed into his hair."),
      N("It was in the middle of that, somewhere between one breath and the next, with his face in the curve of her neck and his fist closed in the wool at her hip, that he went."),
      N("All of him, at once. The whole length of him going heavy against her like a coat slid off a hook. She lay under it and listened. {_In. Out. Slow as the river._}"),
      { choose: [
        { t: "(Stay exactly where you are.)", then: [
          N("She stayed. Her arm went dead at about eight and she let it. At some point a voice came up the stairs, asking whether anyone had seen Jungwon."),
          { s: 'yukari', f: 'neutral', t: "His shoes aren't by the front door. He always does the shoes." },
          { s: 'kim-dad', f: 'happy', t: "He went home. Hours ago. I saw him go. Lovely manners, that boy. Who wants tea?" },
          N("Mr. Kim said it so comfortably that nobody asked again."),
          BOND
        ] },
        { t: "(Count his breathing for him. Out loud. Quietly.)", then: [
          N("She counted them into his hair. One. Two. She got to four hundred and something before she lost her place, and started again from one, and nobody came to tell her that another row had been added."),
          BOND
        ] }
      ] },
      N("He slept eleven hours. He didn't move his hand once."),
      { n: "In the gray of the morning, before he woke, she took the book out of her coat pocket and found the day's page and wrote under his three lines, in her own hand, which was nothing like his: *Doors: 11. All shut. J: asleep.* She thought about it. She underlined *asleep*. Once. Twice would have been a lot.", sfx: 'scratch' }
    ] },

    // ── 2/5 · Setsubun's beans ──
    { id: 'eqx-jwp-beans', date: '2/5', slot: 'lunch', consumes: true, title: 'two envelopes', place: 'Gekkoukan High · Student Council Room', time: 'Lunchtime',
      cast: CAST,
      scene: [
      { bg: 'gekkoukan-student-council', music: 'tender' },
      N("Saturday, half a day, and the school smelled of roasted soybeans. It had since Thursday. They were in the gutters of the corridors and the hinges of the shoe lockers and the hoods of people's coats, and the first-years were still finding them and throwing them at each other in a spirit that had stopped being religious around Friday lunchtime."),
      N("Jungwon had two envelopes on the council table, sealed, each labeled on the flap in the small hand. She read them upside down. *Korean reckoning. Kirijo exchange form.*"),
      J('neutral', "You eat one for every year of your age. For luck. I've read three sources. I missed it on Thursday; the guesthouse held its own, and Niki threw his at Jay, and it stopped being a ceremony."),
      J('neutral', "The difficulty is the number. At home I'm a year older than I am here. Both homes. It's the one thing they've ever agreed about. Here I filled in a form, and the form made me younger, and nobody consulted me."),
      J('serious', "So I counted them out twice. I didn't want to eat the wrong luck."),
      S('neutral', "Which one's right?"),
      J('neutral', "That was the question I was going to put to the chair. I've noticed that I keep asking *which*. All year. It's a habit. I think somebody taught it to me."),
      { choose: [
        { t: "Eat both.", then: [
          J('surprised', "Both. That's a great many beans."),
          { n: "He opened both envelopes and poured them into one pile on the blotter, and they didn't look like two of anything anymore. He ate them in order anyway, one at a time, counting under his breath, in Korean and then in Japanese and then in Korean again, and lost his place, and didn't go back.", sfx: 'rattle' },
          J('happy', "I don't know how old I am. I'd like that minuted. It's the best I've felt about a number all year."),
          BOND
        ] },
        { t: "(Open them. Take one from each. Eat them.)", then: [
          { n: "She slit both flaps with her thumbnail, took one bean from each, and ate them, looking at him.", sfx: 'page' },
          J('flustered', "Those were counted."),
          S('happy', "Now they're both wrong."),
          J('happy', "...Now they're both wrong. Yes. Thank you. That's a great deal easier. I can't choose between two wrong numbers. There's no procedure."),
          N("He ate the rest out of both envelopes without looking at which."),
          BOND
        ] }
      ] },
      N("There was one bean left on the blotter when he'd finished. There always is. It's {_the one over, for the year you haven't had yet_}."),
      { ifRomance: 'jungwon', then: [
        N("He picked it up and looked at it, and then at her, and held it out between finger and thumb. Not to her hand."),
        J('flustered', "It's meant to be eaten by the person whose year it is. Three sources. None of them says that person has to be the one holding it."),
        N("She took it from his fingers with her teeth. His fingers stayed where they were a moment too long, against her lower lip, and his ears went red, and then the rest of him made a decision the ears hadn't been consulted on. He came round the corner of the table and kissed her, tasting of roasted soy and the tea he'd let go cold at nine, with his hand spread at the small of her back, drawing her up off the chair and in against him until there was nothing between them but a blazer and a cardigan and a year that neither of them had had yet."),
        J('flustered', "{....Next year's luck..} We've split it. I don't know whether that halves it or doubles it."),
        S('happy', "Doubles."),
        J('happy', "Carried.")
      ], else: [
        { n: "He broke it in half with his thumbnail, neatly, along the seam, and put one half in front of her.", sfx: 'crack' },
        J('neutral', "Next year's. Wherever it is. I'd rather not have all of it to myself."),
        N("They ate it. It tasted of nothing much. It was the best thing she'd eaten that week.")
      ] },
      N("On Wednesday he'd be a year older by one reckoning and no older at all by the other. He'd already made up the new envelopes; she could see the corners of them in his blazer pocket. He caught her looking, and for once didn't explain.")
    ] },

    // ── 2/16 · the courtyard well, from the window ──
    { id: 'eqx-jwp-ruler', date: '2/16', slot: 'lunch', consumes: true, title: 'forty centimeters', place: 'Gekkoukan High · Student Council Room', time: 'Lunchtime',
      cast: CAST,
      scene: [
      { bg: 'gekkoukan-student-council', music: 'eerie' },
      N("He was at the window with a ruler. Not measuring anything in the room. Holding it up at arm's length with one eye shut, like a painter, against the courtyard two floors down."),
      N("It had snowed on the tenth and the cold had kept it. The courtyard was white from wall to wall: the bench, the roots of the cherry trees, the roof of the bicycle shed. And the well. The well had its lid on, the same as every day, and the lid was white. Except in the middle. In the middle there was a round place where the wood showed dark and wet, and steamed, very faintly, like the spot on a pond where something underneath has kept the ice from closing."),
      J('neutral', "Forty centimeters on the first of February. I didn't measure before that. I wasn't being sensible. Sixty on the eighth. It was a meter this morning."),
      J('neutral', "Twelve forty, every school day. Same window, same ruler, the fourth slat of the bench for scale. It's a good method. It's a very good method. {_I'd give a great deal to be bad at this._}"),
      N("The diary was open on the sill. A column of dates. A column of numbers. No words at all; and on a page of his, that was the worst thing about it."),
      S('serious', "The moon's on Friday."),
      J('serious', "Yes. {!I think it knows the calendar.!} I think it's keeping the same one I am. Two of us in this town with a diary."),
      { choose: [
        { t: "Shut the diary. It's lunch.", then: [
          J('neutral', "...It is lunch. I've stood here through it for eleven school days."),
          { n: "He shut it. He kept his hand flat on the cover for a moment, the way he had in April. Then he took it away.", sfx: 'book-close' },
          BOND
        ] },
        { t: "(Take the ruler. Hold it up. Look for yourself.)", then: [
          N("She held it at arm's length and shut one eye. The dark place fitted between two of the little black lines, exactly; and while she was looking, the edge of it moved. Not much. A finger's width of white going gray and then dark, all the way round, quietly, {%like a breath taken in%}."),
          J('neutral', "A meter and two. Thank you. I'd wanted a second reading. I'd rather it had disagreed with me."),
          BOND
        ] }
      ] },
      { n: "He drew the blind. He'd never drawn it before; the cord was stiff, and stuck halfway, and he left it there, a room with one eye half shut. Then he went to his bag and took out a lunch box wrapped in a cloth, and set it on the long table, and untied the cloth, and squared it.", sfx: 'rattle' },
      J('neutral', "Jay made it. I supervised. I'm told the supervision was the difficult part. On Friday I'm going down that with you, and I've decided I'd like to have had an ordinary lunch first. One. With rice in it. Sit, please."),
      { ifRomance: 'jungwon', then: [
        N("He'd brought one pair of chopsticks. She looked at them, and at him, and he looked at the blind."),
        J('flustered', "An oversight. ...It was not an oversight. I'd like the record to be accurate."),
        N("He fed her the first piece of rolled egg himself, across the corner of the table, with a steadiness of hand that didn't match his ears, and she fed him the second, and under the table his ankle came to rest against hers and stayed, warm through two socks. When the box was empty he reached over and took a grain of rice off the corner of her mouth with his thumb, and then, after looking at it for a moment as if it were an item with no precedent, ate it."),
        J('flustered', "Any other business."),
        N("There was. It took what was left of the hour, with the blind half down and the door shut: her on the edge of the long table with her hands in his hair, his mouth learning the line of her neck as if it would be on the examination, his glasses somewhere among the budget folders. Neither of them looked at the window once.")
      ], else: [
        N("He'd brought two pairs of chopsticks. Of course he had. He gave her the better pair."),
        N("They ate Jay's rolled egg, which had no sugar in it at all, by a rule nobody had needed to write down, and Jay's rice, which was perfect, with the blind half down, and talked about nothing: the president's handwriting, whether Sunghoon would ever return a library book. Neither of them looked at the window once. It was harder than the well.")
      ] },
      { n: "At one o'clock he washed the box at the little sink and wrapped it in its cloth. The bell went. In the corridor he stopped, and went back, and she heard the blind cord rattle. He'd pulled it the rest of the way down.", sfx: 'rattle' }
    ] },

    // ── 2/27 · Room 4, Sunday (romance) ──
    { id: 'eqx-jwp-one-item', date: '2/27', slot: 'evening', consumes: false, unlock: ROM('2/28'), title: 'one item', place: 'Kirijo Guesthouse · Room 4', time: 'Evening',
      cast: { solar: 'Solar', jungwon: 'Jungwon', niki: 'Niki', 'kim-mom': 'Mrs. Kim' },
      scene: [
      { bg: 'eqx-guesthouse-room-winter', music: 'romance' },
      { n: "On Sundays the guesthouse emptied. It had been the arrangement since January: supper at the dorm, all of them, the long table and the three mothers and whoever was cooking shouting for bowls; and at half past five the corridor outside Room 4 went quiet one door at a time, Niki last, late, hopping into a shoe.", sfx: 'door-close' },
      N("Jungwon had told them he'd follow. He'd said he had minutes to finish."),
      { s: 'niki', f: 'happy', t: "Sure. *Minutes.*" },
      N("Sunghoon walked him to the stairs by the back of his collar."),
      { n: "So the building was theirs. Twelve doors and a ticking pipe, and the river going by behind the window with its crack of cold air, and the heater lit; he'd remembered. He was sitting on the edge of the bed in his shirtsleeves with a sheet of paper on his knee.", sfx: 'tick' },
      J('flustered', "I tried to write an agenda. For the hour. I'm aware of how that sounds."),
      S('happy', "Read it."),
      J('flustered', "It has one item."),
      N("He turned it round. The date, in the small hand. Under it a numeral 1, and beside the 1, her name. And after her name, lightly, as if the pen had barely been allowed to touch the paper: {.*slowly.*.}"),
      { choose: [
        { t: "Seconded.", then: [
          J('happy', "...Carried."),
          BOND
        ] },
        { t: "(Take the pen. Add a second item: his name.)", then: [
          { n: "She wrote it under the first, in her own leaning hand. *2. Jungwon. The same.*", sfx: 'scratch' },
          J('surprised', "I've— I've never been an item."),
          S('happy', "You're an item."),
          J('flustered', "I'm going to need a moment with that."),
          BOND
        ] }
      ] },
      N("He'd been undone by her before in this room, in the dark, in a hurry, with the window whistling. He had never once been the one who was looked at. She stood him up. She took his glasses first and set them on the sill. Then the top button of his shirt, the one that in two lives and two uniforms she had never seen open; then the next. He kept his hands at his sides because she told him to. It cost him something. She could see the cost in his throat."),
      N("Under the shirt he was warm, and narrower than the blazer made him, and he shivered when she put her mouth where the collar had been, and said *Solar* in a voice with no minutes in it at all."),
      J('flustered', "I wrote *slowly*. I'd like to move an amendment."),
      S('happy', "Out of order."),
      { n: "He laughed, helplessly, and then her hands went lower and he stopped laughing. The bed was narrow and complained, as it always had. And he was thorough. She'd known he would be. It was a different thing to have it turned on her inch by inch, that level, patient attention that had run two councils and kept two lists for a year, with nothing left in the world for it to attend to but her. The heater ticked. The paper slid off the blanket and under the bed, where the box was, and stayed there.", sfx: 'creak' },
      N("Afterward the window had steamed all the way to the top, and the crack of cold air drew one clear line down through it, and in the line there was a lamp on the far bank. He lay with his head on her stomach and her fingers in his hair and watched it."),
      J('neutral', "Any other business."),
      S('neutral', "Yes."),
      J('neutral', "...Go ahead."),
      S('happy', "{.Again..}"),
      { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom-night', music: 'dorm', soft: true },
      N("They were an hour and ten minutes late for supper. Nobody at the long table said a word. Mrs. Kim looked at his collar, where the top button was done up one hole wrong, for exactly as long as it took her to lift a spoonful of soup."),
      { s: 'kim-mom', f: 'neutral', t: "Sit. Not there. There. Eat. You're gray. You're both gray. Somebody pass that boy the rice." }
    ] },

    // ── 3/1 · her light doesn't come on (romance) ──
    { id: 'eqx-jwp-twelfth', date: '3/1', slot: 'late', consumes: false, unlock: ROM('3/1'), title: 'the twelfth', place: 'Iwatodai Dorm · Kitchen Door', time: 'Late Night',
      cast: CAST,
      scene: [
      { bg: 'iwatodaidorm-front-night', music: 'night' },
      N("{!Her light didn't come on.!}"),
      N("She stood in her dark room with her coat still on and watched him from behind the curtain: under the lamp at the gate, hands in his pockets, face turned up, going along the windows left to right. He got to hers and waited. He was good at waiting. He'd done it under that lamp every night he'd walked her home, until the square went yellow and he could go."),
      N("Tonight it stayed black. {_She counted to sixty._} He didn't move. At ninety he took one hand out of his pocket and looked at his watch, and put it back, and went on standing there, and she understood that he'd stand there till morning before he'd knock."),
      N("She went down the back stairs in her socks and opened the kitchen door."),
      { n: "From the inside. It was the one door on his round that he'd never seen open. The bolt was stiff and loud. By the time she had it he'd come round the side of the house at something very nearly a run, and stopped dead on the path, a meter off, with his breath going up white.", sfx: 'latch' },
      J('surprised', "{~Your light didn't—~}"),
      S('neutral', "No."),
      J('neutral', "...That's the kitchen door."),
      S('happy', "Item one. It opens."),
      { n: "He looked at the door, and the handle, and her hand on it, bare; and something went out of his shoulders that had been in them since the frost. He stepped up over the sill like a man crossing a border with the right papers for once. She shut it behind him. He reached past her and tried it, once, from the inside, out of a hundred mornings' habit, and it held, and he laughed at himself under his breath.", sfx: 'door-close' },
      { place: "Iwatodai Dorm · Solar's Room", time: 'Late Night', bg: 'eqx-solar-dormroom-night', music: 'romance', soft: true },
      { n: "He counted the back stairs going up. She heard him, a murmur behind her in the dark, four, five; it was what he did with stairs, in any house. At nine she turned round on the step above him and kissed him, and he lost the count, and didn't go back for it.", sfx: 'steps-wood' },
      N("In her room he sat her on the edge of the bed and knelt and took her socks off, one and then the other, and folded them together. Then he stayed on his knees with his hands round her ankles and his forehead against her knee, not moving, for so long that she put her hand in his hair."),
      J('serious', "I've nothing prepared. No list. I looked for one on the way over, and there wasn't anything on it. {.I only wanted to be where your light is when it's off..}"),
      { choose: [
        { t: "Then stay where it's off.", then: [
          J('neutral', "...Carried."),
          BOND
        ] },
        { t: "(Pull him up by his tie. Don't say anything.)", then: [
          N("He came up off the floor after it like a man following an argument he'd already lost and was glad to."),
          BOND
        ] }
      ] },
      N("He undressed her the way he'd once done up her coat, from the top, properly, and was undressed in return with no ceremony at all, and the narrow dormitory bed took the two of them as if it had been issued for the purpose. He was not quiet. That surprised them both. She put her palm over his mouth and felt him smile under it, and then felt him stop smiling, and his eyes close, and her own name go into her hand, warm, twice."),
      N("Twice. She'd tell him in the morning. He'd want it minuted."),
      N("Much later he lay on his back with her head on his chest and his arm round her and looked at the ceiling, where the lamp at the gate put a long pale bar through the gap in the curtains."),
      J('neutral', "From out there it's a yellow square. I've looked at it a great many times. I never once thought about what the lamp looks like from in here."),
      J('happy', "It's the same lamp. I don't know why that's what I've got. It's the same lamp."),
      N("She didn't turn her light on at all that night. In the morning hers was the only dark window on the second floor, and anybody counting from the street would have had to take it on trust.")
    ] },

    // ── 3/3 · the last ordinary morning ──
    { id: 'eqx-jwp-all-shut', date: '3/3', slot: 'early', consumes: true, title: 'all shut', place: 'Iwatodai Dorm · Front', time: 'Early Morning',
      cast: CAST,
      scene: [
      { bg: 'iwatodaidorm-front-winter', music: 'tender' },
      N("The third of March, and the last ordinary morning. Tomorrow there'd be a ceremony. Today there was only a Thursday, ten to six, the sky over the bay going from black to the gray of a slate that's been wiped, and no frost. The first morning of the year without it."),
      { n: "She was on the step before he got there. She had two cans from the machine on the corner, hot, one in each coat pocket, and when the gate clicked she held one out, and he took it without breaking step.", sfx: 'click' },
      J('neutral', "Good morning. You're early. You're earlier than I am. I'll have to revise my opinion of several things."),
      { n: "He did the round with the can in his left hand. She walked it with him. Front. Kitchen: the handle had frosted over like all the others, every morning since the twenty-second of December, and he still looked at it first. Hatch, side door, the rest. Eleven. He let each handle up as gently as he'd pressed it down.", sfx: 'handle' },
      N("At the front again he opened the book and turned it to her. A column of dates down every page, the same four words beside each one, over and over, like lines set as a punishment. *Doors: 11. All shut.*"),
      J('neutral', "A hundred mornings. Less five in the mountains, when Sunghoon did them and reported by telephone, at length. I checked his work when I got back. It was adequate."),
      J('serious', "Nothing came through a door I'd tried. Not one. I know what came. {!I know where it came in instead.!} Somebody could say that's because it never wanted these. I've decided on the other reason."),
      J('neutral', "I don't know what these doors will be after this week. I know what they were. It's in writing."),
      N("He held out the pen."),
      J('neutral', "Today's is yours. I'd like one line in here that isn't in my hand."),
      { choose: [
        { t: "(Write: Doors, 11. All shut.)", then: [
          N("She wrote it as nearly in his hand as she could manage, which wasn't near. He looked at it for some time."),
          J('happy', "Your ones lean. I've always thought so. I'm glad to have it in evidence."),
          BOND
        ] },
        { t: "(Write: Thank you.)", then: [
          J('flustered', "That isn't what the column's for."),
          N("He didn't cross it out. He blew on it, lightly, until it dried."),
          BOND
        ] },
        { t: "(Write: One open. Mine.)", ifFlag: 'eqx-jw-chosen', then: [
          J('surprised', "..."),
          J('flustered', "That's not a secure entry."),
          S('happy', "It's accurate."),
          { n: "He read it again. Then he capped the pen and put the book in his coat, and for the first time in a hundred mornings didn't pick up his bag and go down the hill. She held the front door for him, the way he held every door. He went in under her arm.", sfx: 'click' },
          N("In the dark of the hall, with the house asleep over them and the dog watching from the mat, he turned her against the coat rack and kissed her good morning properly, cold hands, hot coffee, his glasses fogging; and then again, less properly, with her back in somebody's parka and his hand inside her coat, until a floorboard spoke overhead and he took one step back, breathing, and straightened her collar with enormous care."),
          J('flustered', "Breakfast. I've been told there's breakfast."),
          BOND
        ] }
      ] },
      N("Upstairs a window went yellow, and then another. The last ordinary morning had started, and it had been counted.")
    ] }
  );

  /* ── 2. Texts (his 1:1 thread) ── */
  if (TX && Array.isArray(TX.texts)) {
    const M = t => ({ from: 'jungwon', t });
    const R = (t, notes, ...then) => ({ t, link: 'jungwon', notes, then: then.map(M) });
    const text = (id, date, msgs, reply, more) => ({ id, thread: 'jungwon', date, msgs: msgs.map(M), reply, ...more });
    const ROMANCE = { route: { jungwon: 'romance' } };
    TX.texts.push(
      text('eqjw-1205', '12/5', ["I'm told my scarf was on in the council room for the whole of Friday's meeting.", "Nobody mentioned it for forty minutes. I've lost control of the council."],
        [R('you looked warm', 2, "I was warm. That isn't the point. The point is forty minutes."), R('i told them not to say', 3, "...You were in on it.", "I'm minuting that. Under your name.")], { rank: { jungwon: 3 } }),
      text('eqjw-1218', '12/18', ["The results are up.", "I looked for yours before mine. I'd like it noted that I've never done that at either school."],
        [R('and?', 2, "And I'm not telling you by text. Come and stand at the board with me. I'll look at it properly while you look."), R('what did YOU get', 3, "I haven't looked yet.", "I'm still standing in front of yours.")], { slot: 'early', rank: { jungwon: 5 } }),
      text('eqjw-1222', '12/22', ["Mitsuru-sunbae has telephoned the guesthouse. I'm told the dorm is unwell.", "I'm outside. I've brought barley tea, crackers, and the rice Sunghoon made, which is very plain.", "I'm not coming in unless I'm asked. I'm on the step."],
        [R('come in', 3, "Coming in. I've brought a second bucket. Don't ask how I knew to."), R("leave it on the step. don't look at me", 2, "I'm not looking. I'm leaving it.", "I'm also leaving myself. On the step. For a while.")], { slot: 'late', events: ['eqx-tin'] }),
      text('eqjw-1227', '12/27', ["I've amended the sign on my door. One line. Small.", "I'm not telling you what it says. It's a notice. Notices are read in person."],
        [R('is it about me', 3, "It's about knocking. You're implicated."), R('on my way', 3, "The heater's on. I remembered.", "That's two amendments in one day.")], ROMANCE),
      text('eqjw-0102', '1/2', ["First entry of the year in the good book.", "It says: everyone accounted for. I wrote it before I'd checked. I've never done that.", "Then I checked. It was true."],
        [R("that's called hope", 3, "It's called poor procedure.", "I'm going to keep doing it."), R('happy new year jungwon', 2, "Happy new year. Both calendars. I've decided to keep the lunar one as well. Twice the paperwork.")]),
      // Dec 23 2026 (trip spacing): was 1/15 (him at the school window), but the ski weekend now leaves that morning and he may be on the bus.
      text('eqjw-0115', '1/14', ["The school shuts tomorrow for the entrance tests. Next year's first-years will be sitting in our rooms.", "One of them gets my desk in the council room. I've cleared it. I've left him a pencil. He'll press too hard. They all do."],
        [R('leave him a note', 3, "I have. Under the desk lid.", "It says: the third drawer sticks. Lift, then pull."), R('were you ever that small', 2, "I was never that small. I was born with a clipboard. Ask your mother.")], { slot: 'evening' }),
      text('eqjw-0117', '1/17', ["I've found one of your hair ties in Room 4. Under the heater.", "I've logged it as lost property. The claimant must appear in person. Those are the rules. I didn't write them.", "(I wrote them.)"],
        [R("what's the fee", 3, "There's a fee now. Thank you. I hadn't thought of a fee."), R('keep it', 3, "...I was hoping you'd say that.", "It's on my wrist. It's been on my wrist since Tuesday.")], { ...ROMANCE, rank: { jungwon: 9 } }),
      text('eqjw-0123', '1/23', ["I did the doors twice today. Six and six.", "I don't think it's for the doors anymore."],
        [R("what's it for", 3, "Walking past your window twice. I've stopped pretending about that. It's been a long week."), R('come in next time', 2, "Ask me again when I've slept. I'd say yes to anything tonight.", "It wouldn't be fair.")], { slot: 'late', events: ['eqx-0120'] }),
      text('eqjw-0207', '2/7', ["Your mother has sent me home with Thursday's crossword. Unfinished. On trust.", "Nine across is *sweetheart*. Five letters. She's left it blank on purpose. She watched me see it."],
        [R('so fill it in', 3, "In pen. In her crossword.", "I've been holding the pen over it for twenty minutes. Jay has left the room."), R("what's five letters", 3, "I know what's five letters. I've known since Hanlim.", "I'm not writing it in your mother's newspaper. I'll say it to you. Tomorrow. In person. It's short.")], { ...ROMANCE, rank: { jungwon: 11 } }),
      text('eqjw-0213', '2/13', ["Sunghoon is tempering something in the guesthouse kitchen. For whom, he won't say.", "He's asked me to watch the temperature. I'm holding a thermometer. I've been holding it for an hour. I've become equipment."],
        [R("what's it reading", 2, "Thirty-one. He says that's correct. He's looked at it nine times.", "I think he's in love."), R('are YOU making any', 3, "I'm holding the thermometer. One job at a time. I've been advised.")]),
      text('eqjw-0220', '2/20', ["It's snowing on the guesthouse roof. Nobody's booked it.", "I've put our names on the sheet for four o'clock anyway. If you don't come I'll stand there for the hour. I'll count it as attendance."],
        [R("i'm coming. bring the flask", 3, "It's filled. I filled it before I texted.", "I'd like you to know how sure I was."), R('stand there. i want to watch from the street', 2, "...You'd watch. For an hour.", "Fine. I'll stand very well.")], { noFlag: 'dead.junpei', rank: { jungwon: 8 } }),
      text('eqjw-0228', '2/28', ["There are four school days left on the calendar in the council room.", "I've been asked to take it down on Friday. I've said I'll do it. I haven't said I'll do it quickly."],
        [R('leave it up', 2, "I might. Under any other business."), R("i'll help you take it down", 3, "Then it'll take all afternoon.", "Good.")]),
      text('eqjw-0304', '3/4', ["Good morning. Doors: eleven. All shut.", "Your ribbon will be crooked. It's always crooked on a day that matters. I'll be at the gate at eight with a pin."],
        [R("it's not crooked", 2, "It will be by eight."), R('fix it yourself then', 3, "I intend to.", "Stand still for once.")], { slot: 'early' })
    );
  }

  /* ── 3. Voicemails ── */
  if (VM && Array.isArray(VM.list)) {
    const V = x => ({ from: 'jungwon', name: 'Jungwon', link: 'jungwon', ...x });
    VM.list.push(
      V({ id: 'vm-jw-4', d: '12/29', slot: 'evening', at: '18:02', until: '1/19', rank: 6, events: ['eqx-1221'], t: "It's Jungwon. It's two minutes past six. I'm on the river street. ...Ueda-san says to tell the young lady good evening. I've told him you're well. Be well, please, so that it's accurate." }),
      V({ id: 'vm-jw-5', d: '2/2', slot: 'evening', at: '22:15', romance: true, t: "It's Jungwon. I rang to say goodnight and you didn't pick up, so this is the goodnight. ...I said it four times to the mirror first, in case you did. This was the worst one. Goodnight." }),
      V({ id: 'vm-jw-6', d: '2/26', slot: 'after', at: '16:10', rank: 8, t: "It's Jungwon. I'm in the council room. I've nothing to do. I've finished everything. ...I didn't know that could happen. Come and sit here while I get used to it." })
    );
  }
})();
