/* Persona 3: Equinox · the part-time jobs' own stories, part 1 of 2 (Nov 29 2026; Kat: "The current jobs get new stories,
   events, that are creepy and scary to fit the themes. Mysterious things happen to some of the people."). Data only:
   window.EQX_JOBS_EERIE[jobId] = { cast, shifts, beats, quiet } in the job-scenes-more format (core.js "Scene packs").
   jobs-eerie-b.js holds the other five jobs and the hook that hands all ten to the engine on this page only
   (femc-equinox-game.html; Solstice's page never loads either file, so Solstice's jobs stay exactly as they are).
   Shape per job: Solstice's ordinary full shifts and quiet moments stay; Solstice's story beats are swapped for Equinox's own
   arc (beats, in order, prev-chained); two short full shifts with one wrong detail each (months-gated, so they play in their
   season ahead of the ungated ordinary ones); three quiet moments for late in the year. Flags: jb.* (flags.js cosmetic; only
   these two files read them). Nothing here happens to the main cast or a link character; nobody dies; the Well, the red
   hour and the wrong days are texture, never explained. Stand-in backgrounds: each job's own place (// BG: / // CG: where new
   art would help; EQUINOX-ART-TODO.md section "The jobs after dark"). */
window.EQX_JOBS_EERIE = window.EQX_JOBS_EERIE || {};
Object.assign(window.EQX_JOBS_EERIE, {

  /* ── Bookworms. The 11:59. Mr. Hirata, the retired conductor who reads timetables by the window, reads out a train that
     isn't on the board; the back room is longer than the building; he goes missing for two weeks and comes back after
     "one night" with a ticket for a date that hasn't happened. Resolves (he's home), stays open (the timetable). ── */
  bookworms: {
    cast: {},
    shifts: [
      { id: 'jb-bw-s-dust', months: [5, 6], scene: [
        { place: 'Iwatodai Strip · Bookworms' },
        { n: "It was an ordinary afternoon in every way she could have written down, Mitsuko at the ledger, Bunkichi asleep upright behind the counter with a book open on his chest like a tent, Daifuku a white loaf in the window, and the dust doing its slow underwater turning in the stripe of light across the floorboards, the way it always did." },
        { n: "She was most of the way along the bottom shelf in poetry before she noticed that the dust in the light wasn't falling. {_It hung._} Every mote of it, exactly where it was, like a photograph of dust, while the clock over the door went on ticking and Bunkichi went on snoring and the bus went by outside.", sfx: 'tick' },
        { choose: [
          { t: "(Wave a hand through it.)", stat: { courage: 1 }, then: [
            { n: "She put her hand into the light and the dust parted around her fingers and closed behind them and went on not falling, and she took her hand back and wiped it on her skirt for reasons she couldn't have explained, and when she looked again it was drifting down again, slow and gold and perfectly normal." }
          ] },
          { t: "(Look away and keep shelving.)", stat: { proficiency: 1 }, then: [
            { n: "She went back to the shelf and slid a Bashō in where it belonged and didn't look up again until she'd finished the row, which was a coping strategy, and which worked, because when she did look up the dust was falling the way dust is supposed to, minding its manners, all the way down." }
          ] }
        ] }
      ] },
      { id: 'jb-bw-s-bell', months: [9, 10], scene: [
        { place: 'Iwatodai Strip · Bookworms' },
        { n: "The bell over the door rang at a quarter past five, the bright little double note it made when somebody came in, and Solar looked up from the returns cart with her shop smile already on,{|} and nobody was there. The door was shut. Outside the strip was getting on with its evening, schoolkids and bicycles and the smell of the ramen shop drifting across.", sfx: 'chime' },
        { s: 'mitsuko', t: "The draft, dear. It's an old door." },
        { n: "It rang again an hour later, the same double note, and Mitsuko didn't look up at all that time, which bothered Solar more than the bell did, because Mitsuko looked up for everything, a moth, a bus, a cough three shops down." }
      ] }
    ],
    beats: [
      { id: 'jb-bw-1', at: 2, after: '4/20', scene: [
        { place: 'Iwatodai Strip · Bookworms' },
        { n: "Mr. Hirata had his chair by the front window the way some people had a pew, and he spent his afternoons in it with a stack of old railway timetables in his lap, the thick yellow ones they used to sell at station kiosks, reading them the way other men read novels, lips moving a little at the good parts." },
        { s: 'hirata', t: "Iwatodai, {!eleven fifty-nine!}. Platform two. Stopping at Port Island, Tatsumi, then all stations." },
        { n: "He said it to nobody, pleasantly, the way a conductor would, and turned the page. Solar, who took the same line to school every day of her life and could have drawn the departures board from memory with her eyes shut, stopped with an armful of paperbacks against her chest." },
        { choose: [
          { t: "There isn't an eleven fifty-nine. The last one's eleven forty.", stat: { knowledge: 1 }, then: [
            { s: 'hirata', t: "Is it? Hm. They've moved it, then. They do that." },
            { n: "He wrote something in the margin of the timetable in very small pencil and didn't show her, and went on reading, and the paperbacks were heavier than they'd been a second ago." }
          ] },
          { t: "(Let him read.)", stat: { kindness: 1 }, then: [
            { n: "She let him read, and shelved, and listened to him go down the line station by station in that warm, unhurried announcer's voice, and somewhere past the fourth stop she realized she didn't recognize any of the names, and that he was reading them off a page that, from where she stood, looked blank." } // Dec 13 2026 (Kat's answers) (American spelling)
          ] }
        ] },
        { n: "At closing he folded the timetable into his coat pocket, bowed to Mitsuko, tipped an invisible cap to Solar, and went out into the blue evening, and the bell over the door rang behind him, once, like it was counting.", sfx: 'chime' }
      ] },
      { id: 'jb-bw-2', at: 5, after: '6/15', prev: 'jb-bw-1', scene: [
        { place: 'Iwatodai Strip · Bookworms · The Back Room', bg: 'eqx-bookworms-backroom' }, // art 55A (art batch 214)
        { n: "Bunkichi sent her into the back room for a box of house-clearance books Mr. Tsukada had dropped off, *on the left, dear, by the mop, you can't miss it*, and she had been in the back room a hundred times and knew exactly what it looked like, which was a closet, essentially, a closet with ambitions, a mop and a sink and four shelves of overflow and a calendar from 1998." },
        { n: "{_It was longer than that._} Not much. A shelf's length, maybe two. She stood in the doorway with the light switch under her thumb and the bulb swinging a little on its cord and counted the shelves, four, five, six, and past six the bulb didn't reach, and the shelves went on into the dark the way a corridor does, the books on them dark too, spines without titles.", sfx: 'switch' },
        { n: "The air back there was cold and damp in a way the shop never was, a cellar cold, a stone cold, and it smelled faintly of old water. Somewhere further in, not close, {.a page turned.}." },
        { choose: [
          { t: "(Get the box and get out.)", stat: { proficiency: 1 }, then: [
            { n: "The box was on the left by the mop. She got it. She did not look up the corridor while she got it, and she did not run, exactly, she just walked very efficiently, and she shut the door behind her with her hip.", sfx: 'door-close' }
          ] },
          { t: "Hello?", stat: { courage: 1 }, then: [
            { n: "Nothing answered. That was the correct thing for it to do. She stood there anyway long enough for the cold to get into her fingers, and then the page turned again, nearer, and she took the box and shut the door behind her with her hip and leaned on it.", sfx: 'door-close' }
          ] }
        ] },
        { s: 'bunkichi', t: "Found it? Good girl. Tsukada says they're from a house up by the shrine. Nobody'd lived in it for years. Funny thing. All the bookmarks were at the same page." },
        { n: "When she went back for the mop at closing, the back room was a closet again, mop, sink, four shelves, 1998, and she stood in the doorway and felt the wall at the end of it with the flat of her hand, and it was plaster, and it was warm." }
      ] },
      { id: 'jb-bw-3', at: 8, after: '8/25', prev: 'jb-bw-2', scene: [
        { place: 'Iwatodai Strip · Bookworms', music: 'mystery' },
        { n: "Mr. Hirata's chair by the window was empty, which wasn't news the first afternoon, or the second, because people had lives, presumably, even retired conductors, but by the second week Mitsuko had started setting his tea out at three o'clock anyway, on the windowsill by the chair, and taking it away at five, cold, and pouring it down the sink without a word." },
        { s: 'mitsuko', t: "He hasn't missed a day in nine years, you know. Not New Year. Not the typhoon. He came in the typhoon with a plastic bag on his head and read the Tōkaidō line out loud to keep us cheerful." },
        { s: 'bunkichi', t: "His sister rang. He went out on the Tuesday night for a walk and didn't come back. The police say men his age do that sometimes. They say it like it's a hobby." },
        { n: "The timetable he'd been reading was still on the chair, the thick yellow one, open face-down to keep his place, and when Solar picked it up to dust under it the page it had been open at was the line out of Iwatodai, every departure in neat old print, and at the bottom of the column, in his small careful pencil, *23:59*, and beside it, pressed so hard the lead had torn the paper, {~*it does stop. it does.*~}", sfx: 'page' },
        { n: "She put it back exactly the way it had been, face-down, open, his place kept, and Mitsuko watched her do it and nodded, once, like that was the right thing, like they'd agreed on something." }
      ] },
      { id: 'jb-bw-4', at: 11, after: '10/20', prev: 'jb-bw-3', scene: [
        { place: 'Iwatodai Strip · Bookworms · The Back Room', bg: 'eqx-bookworms-backroom-red' }, // art 55B (art batch 214)
        { n: "The back room was long again. She knew it before she opened the door, because the cold was coming under it, a thin cellar draft across her ankles that smelled of old water, and because from the other side of it, down at the far end where the bulb didn't reach, a voice was reading station names, pleasantly, to nobody." },
        { s: 'hirata', t: "...then all stations. Mind the gap. {%Mind the gap, please.%}" },
        { n: "She stood with her hand on the knob. Bunkichi was at the front with a customer. Mitsuko had gone to the post office. The bulb on its cord was very still, and the dark past the sixth shelf had a faint warm color in it now, deep down, the color the sky went at midnight that the rest of the town slept through, and she had a very good idea what the far end of that corridor would be like, and how far down it would go.", sfx: 'handle' }, // Dec 13 2026 (review) (the whole household sees the red hour, not only Solar)
        { choose: [
          { t: "(Go in, as far as the light reaches, and call his name.)", flag: 'jb.bw-called', stat: { courage: 1 }, then: [
            { n: "She went as far as the sixth shelf and not one step past it and said his name into the dark, *Hirata-san*, in the voice she'd use to wake a sleeping passenger, polite and firm, *this is your stop*, and the reading stopped, mid-station, and there was a long quiet that had something listening in it." },
            { s: 'solar', f: 'serious', t: "Hirata-san. It's Bookworms. Your tea's getting cold." },
            { n: "Far off, someone laughed, an old man's surprised little laugh, and then the bulb flickered and she was standing in a closet with her nose eight inches from a calendar from 1998.", sfx: 'glitch' }
          ] },
          { t: "(Shut the door, and lock it.)", flag: 'jb.bw-shut', stat: { proficiency: 1 }, then: [
            { n: "She shut it, and turned the little brass key that nobody ever turned, and stood with her back against it while the voice went on behind the wood, station after station, getting fainter the way a train does, and she told herself that locking a door was a reasonable thing to do with a door, and her hands didn't believe her.", sfx: 'latch' }
          ] }
        ] }
      ] },
      { id: 'jb-bw-5', at: 14, after: '12/1', prev: 'jb-bw-4', scene: [
        { place: 'Iwatodai Strip · Bookworms' },
        { n: "Mr. Hirata was in his chair by the window when she came in, as if he'd never left it, coat buttoned, timetable in his lap, and Mitsuko was standing over him with the teapot like she didn't trust it to stay full if she put it down." },
        { s: 'hirata', t: "One night, they tell me I was gone. {_One night._} I'd only gone for a walk. I sat down on a bench at the station and a train came in, and I got on, and I rode it to the end of the line and back, and I was home before breakfast." },
        { s: 'mitsuko', t: "Weeks, Hirata-san. {_Weeks._}" }, // Dec 13 2026 (review) (he was gone from late summer at the earliest; not seventeen days)
        { s: 'hirata', t: "So they keep saying." },
        { ifFlag: 'jb.bw-called', then: [
          { n: "He looked up at Solar over his glasses, a long mild look, the look of a conductor checking a face against a ticket." },
          { s: 'hirata', t: "Somebody told me my tea was getting cold. Halfway down. A young lady. Very polite. I thought, well. I'd better go back for it, then." }
        ], else: [
          { n: "He looked up at Solar over his glasses, a long mild look, and smiled, and it didn't quite arrive in his eyes, the way a train doesn't quite stop at a station it's only passing through." },
          { s: 'hirata', t: "Somebody shut a door, down there. I heard it go. I had to find another way up. It took a while." }
        ] },
        { n: "He held out his ticket to show her, a little stiff card, the old kind with the punched hole, stamped with the date in faded purple ink, and she bent to read it and {!the date was wrong!}, a month that had already gone by and a year that hadn't come yet, the two halves of it not fitting together, and then he put it back in his breast pocket and patted it there like a man keeping a photograph." },
        { n: "He read the Tōkaidō line out loud for the rest of the afternoon, every stop in order, and he never once read the eleven fifty-nine again, and Solar listened for it the whole shift, and it didn't come, and that should have felt better than it did." }
      ] }
    ],
    quiet: [
      { id: 'jb-bw-q-closet', after: '12/1', scene: [
        { n: "She opened the back room for the mop and it was a closet. She checked every time now. Mitsuko had seen her do it twice and said nothing, and on the third time had quietly hung a little bell on the inside of the door, the kind you'd put on a cat, so that if it ever opened by itself, they'd hear." }
      ] },
      { id: 'jb-bw-q-timetable', after: '12/1', scene: [
        { n: "Mr. Hirata had bought a new timetable, this year's, crisp and yellow, and he read it with great attention, and when he got to the bottom of the Iwatodai column he always paused, just for a breath, the way you pause at the top of the stairs in the dark for a step that isn't there." }
      ] },
      { id: 'jb-bw-q-bookmarks', after: '9/1', scene: [
        { n: "The house-clearance books from up by the shrine had finally sold, all but one, and in the last one the bookmark was still at the same page as the others had been, page ninety-one, and she moved it to the front so the next owner could start fresh, and the next time she took it down it was {!back at ninety-one!}." }
      ] }
    ]
  },

  /* ── Tutoring. The lady in the mirror. Hana (eight, from next door) says the lady in the Sakamotos' hall mirror is slow;
     Solar sees her own reflection blink late; Mrs. Sakamoto is found asleep standing in the genkan at 9:41, keys in hand,
     sure it's still 9:41. Kenta is only ever a witness. Half resolves (the mirror goes), half open (Hana's last line). ── */
  tutor: {
    cast: {},
    shifts: [
      { id: 'jb-tu-s-eraser', months: [5, 6], scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "Kenta was doing quadratics at the low table with the furious concentration of a boy who had decided math was a personal enemy, tongue between his teeth, and the rain on the balcony doors was the steady June kind that sounded like a radio left on in another room." },
        { n: "He rubbed out a wrong answer and wrote the right one, and she watched him do it, and then she watched the eraser crumbs on the page {%drift, very slowly, together%}, into a neat little line along the margin, the way iron filings go for a magnet, while his hand was nowhere near them." },
        { s: 'kenta', t: "What? Is it wrong again?" },
        { choose: [
          { t: "No. It's right. Keep going.", stat: { kindness: 1 }, then: [
            { n: "He kept going. She brushed the crumbs off the table into her palm and they were just crumbs, gray and soft, and she put them in the bin and wiped her hand on her skirt and checked his next answer with more care than it needed." }
          ] },
          { t: "(Blow the crumbs away.)", stat: { courage: 1 }, then: [
            { n: "She leaned over and blew, the way you'd blow out a birthday candle, and the crumbs scattered across the table and onto the floor like ordinary crumbs, and Kenta looked at her like she'd gone mad, which, honestly, fair." }
          ] }
        ] }
      ] },
      { id: 'jb-tu-s-clock', months: [9, 10], scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "The kitchen clock said 9:41 when she got there. It said 9:41 when Kenta finished his English worksheet, and it said 9:41 when she checked it again after his history, and her phone said twenty past eight, and then nine, and then ten." },
        { s: 'kenta', t: "It does that. Mom says it needs a battery. It's needed a battery since summer." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "She took it down off the hook before she left to look at it, and the battery compartment was empty, nothing in it at all, and the second hand was going round anyway, round and round, and {_never getting anywhere_}.", sfx: 'tick' }
      ] }
    ],
    beats: [
      { id: 'jb-tu-1', at: 2, after: '4/21', scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "Hana from next door was sent over on Wednesdays while her parents worked late, and she did her own homework at the corner of the table with a set of twenty-four colored pencils she was not to touch unless she'd finished, and tonight she hadn't finished, because she kept getting up to go and stand in the hallway in front of the mirror." },
        { n: "It was an ordinary hall mirror, oblong, a bit spotted at the edges, hung where you'd check your face before going out, and Hana stood in front of it with her hands behind her back, very still, and then lifted one hand, and waited, and nodded to herself, like a scientist." },
        { s: 'hana', t: "{_She's slow today._}" },
        { s: 'kenta', t: "Don't start." },
        { s: 'hana', t: "The lady in the mirror. She's slow on Wednesdays. I wave and she waves after. Like on the telly when it's from far away." },
        { choose: [
          { t: "That's just old glass. It does funny things.", stat: { knowledge: 1 }, then: [
            { s: 'hana', t: "It's not the glass. The glass is fast. It's {!*her*!}." },
            { n: "She said it with total patience, the patience of someone explaining something obvious to an adult, and went back to her homework, and Solar found she didn't want to look down the hallway, and so didn't." }
          ] },
          { t: "(Go and wave at the mirror with her.)", stat: { charm: 1 }, then: [
            { n: "She went and stood beside Hana and waved, a big silly wave, and her reflection waved back, and Hana looked up at her with an expression of tremendous satisfaction, and Solar laughed and went back to Kenta's fractions, and it was only later, on the train home, that she found herself replaying it, the wave, and the tiny catch in it, like a skipped frame." }
          ] }
        ] }
      ] },
      { id: 'jb-tu-2', at: 5, after: '6/20', prev: 'jb-tu-1', scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "She caught it herself, in the end. Not looking for it, which was the worst part. She'd stopped in the hall on her way to the bathroom to fix her hair, the ordinary half-second you give a mirror, and her reflection pushed its hair back {_a beat after she did_}. Just a beat. Long enough for her hand to be down by her side while the girl in the glass still had hers up at her temple, looking at her." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { n: "Then it put its hand down. Then it was just her, in a spotted hall mirror, in the Sakamotos' hallway, with the rice cooker clicking off in the kitchen and Kenta groaning at a word problem and the smell of somebody's fish dinner coming in from the corridor outside.", sfx: 'click' },
        { choose: [
          { t: "(Hang a towel over the mirror.)", flag: 'jb.tu-towel', stat: { courage: 1 }, then: [
            { n: "She took a hand towel from the bathroom, a yellow one with ducks on it, and hung it over the mirror by the corners, and stood there feeling completely ridiculous and also much better, and when Kenta came out to see what she was doing she said it was a study technique, fewer distractions, and he believed her, because he was thirteen and she was a third-year and that was how the world worked.", sfx: 'cloth' }
          ] },
          { t: "(Look it in the eye until it blinks first.)", flag: 'jb.tu-stared', stat: { charm: 1 }, then: [
            { n: "She stood there and looked at herself, which was a thing she was very practiced at, the face she kept for the world, the smile ready, and the girl in the mirror looked back with the exact same face, and it held, and it held, and {%then the girl in the mirror blinked%}, and Solar hadn't, and she walked back into the living room very calmly and didn't use the bathroom after all." } // Dec 13 2026 (Kat's answers) (American spelling)
          ] }
        ] }
      ] },
      { id: 'jb-tu-3', at: 8, after: '9/1', prev: 'jb-tu-2', scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening', music: 'mystery' },
        { n: "Mrs. Sakamoto came home from her evening job at 9:41 every night, which you could set a clock by if the kitchen clock had been any use for setting things, and tonight at 9:41 Solar heard the key in the lock and the door open and the little sigh she always made, *tadaima*, and then{|} nothing.", sfx: 'door-open' },
        { n: "No shoes coming off. No bag going down on the step. No *Kenta, have you eaten*. She waited a minute, and then another, and then she went out into the hall, and Mrs. Sakamoto was standing in the genkan with her key still held out in front of her as though the door was still in front of it, one shoe half off, her eyes open, {_perfectly still_}, breathing slow and deep the way a person breathes in their sleep." },
        { ifFlag: 'jb.tu-towel', then: [
          { n: "The duck towel was on the floor under the mirror. Nobody had touched it. It had just come down, the way towels do, she told herself, and the mirror was uncovered, and in it Mrs. Sakamoto was standing in the genkan with her key held out, still, and her reflection was turned the other way, {%looking down the hall, at Solar%}." }
        ], else: [
          { n: "In the mirror beside her, Mrs. Sakamoto was standing in the genkan with her key held out, still, exactly the same, except that in the mirror she had already taken both shoes off, and set her bag down, and was {%looking down the hall, at Solar%}." }
        ] },
        { choose: [
          { t: "(Take her hand, gently, and say her name.)", stat: { kindness: 1 }, then: [
            { n: "Her hand was cold, cold all the way through like she'd been out in winter, and Solar said her name, *Sakamoto-san*, and then again, and on the third time her eyes moved and she looked at Solar, and at the key, and laughed a small embarrassed laugh." }
          ] },
          { t: "(Get Kenta out of the living room first.)", stat: { courage: 1 }, then: [
            { n: "She went back and told Kenta to go and get his mother a glass of water from the kitchen, which kept him on the far side of the apartment, and when she came back to the genkan Mrs. Sakamoto was blinking at the key in her hand, and laughed a small embarrassed laugh." }
          ] }
        ] },
        { s: 'sakamoto', t: "Goodness. I must have dozed off on the train. Is it nine forty already? I only just got in." },
        { n: "It was a quarter to eleven. Solar had missed the train she always caught. She didn't say so, and Mrs. Sakamoto didn't look at the mirror once while she took her shoes off, and Solar didn't either." }
      ] },
      { id: 'jb-tu-4', at: 11, after: '10/25', prev: 'jb-tu-3', scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "The mirror was gone. There was a pale oblong on the wallpaper where it had hung, and a nail, and Kenta said his mother had taken it down on Sunday without saying anything and wrapped it in newspaper and carried it down to the bins herself, and come back up and washed her hands for a long time." },
        { s: 'kenta', t: "She's been weird. Not bad weird. She just stops sometimes. In the middle of things. Like she's listening." },
        { s: 'kenta', t: "...You don't think she's sick, do you." },
        { choose: [
          { t: "I think she's tired. Make her tea when she gets in.", stat: { kindness: 1 }, then: [
            { n: "He nodded, slowly, and wrote *TEA* in the margin of his worksheet in capital letters, as if it were a formula, and underlined it twice, and she had to look at the balcony doors for a second.", sfx: 'scratch' }
          ] },
          { t: "I think you should tell me if it happens again.", stat: { courage: 1 }, then: [
            { n: "He looked at her for a long moment, a thirteen-year-old deciding whether to be thirteen about it, and then he nodded and wrote her number on the inside of his pencil case in permanent marker, and she didn't tell him she was afraid of what she'd do with the call.", sfx: 'scratch' }
          ] }
        ] },
        { n: "Hana came in at half past seven, and walked straight past the empty place on the wall without looking at it, and sat down, and opened her colored pencils, and said, to the pencils, quite cheerfully, that it was all right, {.the lady didn't live there anymore.}." }
      ] },
      { id: 'jb-tu-5', at: 14, after: '1/15', prev: 'jb-tu-4', scene: [
        { place: 'Tutor · The Sakamoto Apartment', time: 'Evening' },
        { n: "After New Year Mrs. Sakamoto came home at 9:38, and then at 9:45, and then on a Friday not until ten past ten, because the trains were late with snow, and Kenta looked up every time the key went in the lock with an expression Solar recognized, because she had worn it herself a hundred times, the face of somebody counting.", sfx: 'latch' }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'sakamoto', t: "Tadaima. Kenta, have you eaten? Solar-chan, you'll miss your train, go on, go." },
        { n: "Shoes off. Bag down. Every sound in the right order. Solar put her coat on in the genkan and checked her reflection in the dark balcony glass out of habit, and it was perfectly on time, and she was so relieved she almost laughed." },
        { s: 'hana', t: "She lives at my house now. In the bathroom one. She's not slow there." },
        { s: 'hana', t: "{%She's early.%}" },
        { n: "She said it in the doorway, one shoe on, while her father waited in the corridor with her school bag, and then she went home, and the door of the flat next door shut behind her with an ordinary click, and Solar stood in the corridor with her coat half-buttoned and the snow coming down past the walkway lights, and didn't know what she'd say to anybody about it, and so said nothing, like she always did.", sfx: 'door-close' }
      ] }
    ],
    quiet: [
      { id: 'jb-tu-q-wall', after: '11/1', scene: [
        { n: "The pale oblong on the hallway wallpaper was still there where the mirror had been. Kenta had started pinning his test results over it, one at a time, the good ones, a seventy-eight and an eighty-one and a ninety, until the space was almost covered, and nobody said that was what he was doing, and nobody had to." }
      ] },
      { id: 'jb-tu-q-tea', after: '11/1', scene: [
        { n: "At 9:41 the key went in the lock and Kenta was already up with the kettle, and Mrs. Sakamoto said *tadaima* and took her shoes off and set her bag down and said *oh, tea*, in a surprised, pleased voice, and Kenta said *it's a formula*, and she didn't know what he meant, and Solar did." }
      ] },
      { id: 'jb-tu-q-balcony', after: '12/1', scene: [
        { n: "Kenta did his English with the balcony curtains drawn now, all the way across. He said it was the cold. It wasn't that cold. Solar didn't open them, and she didn't ask, and when she left she checked the glass of the lift doors on the way down, the way you check a lock you know you've already turned.", sfx: 'cloth' }
      ] }
    ]
  },

  /* ── Flower stall. The order for Tomoe. A woman in a gray coat orders a bouquet for Tomoe to collect on Saturday and pays
     in notes from before the war; nobody collects; the flowers don't wilt for weeks; a girl named Tomoe comes looking for
     flowers "my mother ordered" with the gray-coat woman's face, young. Mr. Doi from the shoe shop is found asleep standing
     in his own window among the display. Resolves (the bouquet is collected), leaves a card nobody remembers writing. ── */
  flowers: {
    cast: { jbGray: 'Woman in a Gray Coat', jbTomoe: 'Tomoe' },
    shifts: [
      { id: 'jb-fl-s-water', months: [5, 6], scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "She changed the water in the buckets every afternoon, which was the heaviest and wettest and least romantic part of a job that people imagined was all ribbons, and on Thursday she tipped out the lilies' bucket into the drain by the fountain and the water came out red.", sfx: 'drip' },
        { n: "Not pink. Not rust. {!Red, a deep clear red!} like the light through a red bottle, red as the sky at midnight, and it ran across the tiles and into the drain and was gone, and the next bucket was clear, and the lilies were white, and Mrs. Okada was haggling with a man over carnations and hadn't seen." },
        { choose: [
          { t: "(Rinse the bucket out twice and say nothing.)", stat: { proficiency: 1 }, then: [
            { n: "She rinsed it twice. The second rinse was clear. She stood the bucket upside down to dry and didn't look at the drain again for the rest of the afternoon, and went home with her hands smelling of lily stems, green and sweet and very slightly wrong." }
          ] },
          { t: "Okada-san, did you put dye in the lilies?", stat: { courage: 1 }, then: [
            { s: 'okada', t: "Dye? In my lilies? What kind of stall do you think this is?" },
            { n: "She was so offended on the lilies' behalf that it took the whole rest of the shift to make it up to her, and that was easier, honestly, than thinking about the drain." }
          ] }
        ] }
      ] },
      { id: 'jb-fl-s-thursday', months: [9, 10], scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "Mr. Kume came on Thursday for his single stem, the way he had every Thursday since before Solar had worked there, and chose it with his usual long care, a dahlia this time, deep orange, and paid, and held it, and then stood at the stall not leaving." },
        { s: 'okada', t: "Something the matter, Kume-san?" },
        { n: "He was smiling, the faint distracted smile of a man who has walked into a room and forgotten why, and he looked down at the dahlia in his hand as though somebody had just put it there." },
        { n: "It took him almost a minute to remember who it was for. They watched him find it, his face going from blank to puzzled to suddenly, enormously relieved, and he laughed and said *Hisako, of course, Hisako*, as if it were the punchline of a joke, and went off across the mall with the flower held upright in front of him like a candle, and Mrs. Okada didn't say anything for a long time." }
      ] }
    ],
    beats: [
      { id: 'jb-fl-1', at: 2, after: '4/22', scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "The woman came at closing, when the fountain had been switched off and the mall had that hollow, end-of-day echo, and she wore a long gray coat buttoned to the throat in April, and gloves, and her hair was done in a way Solar had only seen in old photographs, set and pinned and perfectly still." },
        { s: 'jbGray', t: "A bouquet, please. White. Something that keeps. It's for Tomoe. She'll collect it on Saturday." },
        { n: "Mrs. Okada made it up herself, white roses and baby's breath and a little white stock, and the woman paid with notes she took out of a small cloth purse, and Mrs. Okada counted them out on the counter and then went very quiet, because they were notes Solar had never seen, brown and soft and enormous, with a man's face on them nobody had used on money in seventy years." },
        { choose: [
          { t: "I'm sorry, we can't take these.", stat: { courage: 1 }, then: [
            { s: 'jbGray', t: "Can't you? Oh. That's all I have." },
            { n: "She said it with no distress at all, mildly, like someone remarking on the weather, and Mrs. Okada looked at the notes and at the woman and at the white flowers, and said, gruffly, that it was fine, it was fine, she'd sort it out, and put the notes in the cash tin under everything else.", sfx: 'metal' }
          ] },
          { t: "(Look at Mrs. Okada and let her decide.)", stat: { kindness: 1 }, then: [
            { n: "Mrs. Okada looked at the notes for a long moment, and then put them in the cash tin under everything else, quite deliberately, without a word, and wrote *Tomoe, Sat.* on a tag in her square capitals and tied it to the ribbon.", sfx: 'metal' }
          ] }
        ] },
        { n: "The woman thanked them and walked off across the dark mall toward the escalators, and her heels made {_no sound at all_} on the tile, and Solar only noticed that afterwards, sweeping up, in the silence where the sound should have been." }
      ] },
      { id: 'jb-fl-2', at: 5, after: '6/10', prev: 'jb-fl-1', scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "Nobody collected the bouquet. Not that Saturday, or the next, or the one after, and it sat in its own bucket in the back corner of the stall with its tag hanging off the ribbon, *Tomoe, Sat.*, and {!it didn't wilt!}." },
        { n: "Weeks. Roses dropped their heads in four days in summer heat, everybody knew that, it was the one thing the stall fought every summer, and these roses stood up white and tight in their bucket like they'd been cut that morning, and the baby's breath didn't brown, and the water in their bucket never needed changing and never went cloudy, and it smelled, when you leaned close, of nothing at all." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { s: 'okada', t: "I'm not throwing them out. Don't ask me to throw them out. She paid." },
        { n: "The old notes were still in the cash tin, at the bottom, under everything. Solar had checked. Twice. She'd half expected them to be leaves." }
      ] },
      { id: 'jb-fl-3', at: 8, after: '8/20', prev: 'jb-fl-2', scene: [
        { place: 'Paulownia Mall · Flower Stall', music: 'mystery' },
        { n: "Mr. Doi from the shoe shop next door hadn't opened his shutter by ten, which had never happened in thirty-one years by Mrs. Okada's count, and she said so loudly to the whole mall, the way you'd complain about a rival, except that she said it four times, and the fourth time she went and knocked on the glass.", sfx: 'knock' },
        { n: "He was in the window. Standing among the display, between a pair of men's brogues on a little stand and a sign that said *AUTUMN COLLECTION*, upright, hands at his sides, {_eyes open_}, the way the mannequin had stood there before he'd got rid of it in the spring. The lights in the shop were off. It must have been all night." },
        { choose: [
          { t: "(Knock on the glass right in front of him.)", stat: { courage: 1 }, then: [
            { n: "She knocked, hard, three times, right in front of his face, and he didn't move, and she knocked again, and on the fifth knock his eyes moved, slowly, and found her through the glass, and he looked very, very surprised to see her, and to see himself, in his own shop window, in yesterday's shirt.", sfx: 'knock' }
          ] },
          { t: "(Go round to the back door with Mrs. Okada.)", stat: { kindness: 1 }, then: [
            { n: "The back door was unlocked. They went in through the stockroom, past the boxes and the smell of leather and polish, and Mrs. Okada went up into the window herself and took him by both arms, and said his name like a scolding, *Doi*, and he woke up the way a man wakes in a train when it stops, all at once, and looked at his own hands.", sfx: 'door-open' }
          ] }
        ] },
        { s: 'doi', t: "I was putting out the brogues. I only just. {~I was only just putting out the brogues.~}" },
        { n: "Mrs. Okada made him sit on a stool and drink a can of hot coffee from the machine and called him an idiot for an hour, fondly, the whole mall listening, and when Solar went back to the stall the white bouquet in the back corner had turned in its bucket, all the roses together, the way flowers turn to follow a light, toward the shoe shop.", sfx: 'can' }
      ] },
      { id: 'jb-fl-4', at: 11, after: '10/15', prev: 'jb-fl-3', scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "The girl was perhaps twenty, in a university cardigan with her hair loose and a canvas bag over her shoulder, ordinary as anything, and she came to the stall on a Saturday afternoon looking a little embarrassed, the way people do when they're collecting something they're not sure exists." },
        { s: 'jbTomoe', t: "Sorry. This is going to sound odd. My mother says she ordered flowers here. For me. I'm Tomoe." },
        { s: 'jbTomoe', t: "She's not, um. She doesn't really go out. She hasn't been to the mall in years. But she was very sure." },
        { n: "She had the gray-coat woman's face. Not like a daughter's face. {!The face itself!}, the same brow, the same mouth, forty years younger, under hair that hadn't been set and pinned, and Mrs. Okada saw it too, Solar watched her see it, watched her hand go flat on the counter as if the counter had moved." },
        { choose: [
          { t: "(Bring out the white bouquet and give it to her.)", flag: 'jb.fl-gave', stat: { kindness: 1 }, then: [
            { n: "Solar went and lifted the bouquet out of its bucket, still cold, still perfect after half a year, and gave it to her, and the girl's face did something complicated and then just went soft, and she held it the way you'd hold a baby someone had handed you in a hurry." },
            { s: 'jbTomoe', t: "Oh. Oh, it's lovely. She was right. She's never right about anything anymore and she was right." }
          ] },
          { t: "What does your mother look like?", flag: 'jb.fl-asked', stat: { courage: 1 }, then: [
            { s: 'jbTomoe', t: "Like me, I suppose. Everyone says. Older. She's in bed most days. Why?" },
            { n: "Solar didn't have an answer that would fit in a flower stall on a Saturday, so she went and got the bouquet, still cold, still perfect, and gave it to her, and the girl held it against her chest and looked at it, puzzled and pleased, like a letter in handwriting she half knew." }
          ] }
        ] },
        { n: "When she'd gone, Mrs. Okada opened the cash tin and turned over everything in it, every note and coin, all the way to the bottom, and the old brown notes weren't there, and she closed the tin and put both hands on the lid and said, quite calmly, that she was going to have a cigarette, and she had given up in 1989.", sfx: 'metal' }
      ] },
      { id: 'jb-fl-5', at: 14, after: '1/12', prev: 'jb-fl-4', scene: [
        { place: 'Paulownia Mall · Flower Stall' },
        { n: "A card came to the stall in January, in the post, addressed to *the flower stall by the fountain*, and inside was a photograph of an old woman in a hospital bed by a window with a vase of white roses beside her, and the roses were still tight and white, and the old woman was smiling with her eyes shut, and on the back, in a young hand, *She says thank you. She says she can rest now. — T.*", sfx: 'page' },
        { ifFlag: 'jb.fl-asked', then: [
          { n: "Underneath, in the same young hand, smaller, *You asked what she looked like. I found this in her drawer, I thought you'd want it*, and a second photograph slid out of the envelope, a woman in a long gray coat standing by a fountain that wasn't this one, decades ago, her hair set and pinned, looking straight at the camera as if she'd been waiting for somebody to come and pick something up." }
        ], else: [
          { n: "Mrs. Okada read it twice and put it in the cash tin, at the bottom, under everything, where the old notes had been." }
        ] },
        { s: 'okada', t: "Well. Somebody tell Doi. He'll want to know he wasn't the strangest thing that happened this year." },
        { n: "The tag that had hung off the ribbon all those months was still pinned to the corkboard at the back of the stall, *Tomoe, Sat.*, in Mrs. Okada's square capitals, and the next time Solar looked at it closely there was {!a second line under the first!}, in the same square capitals, that hadn't been there before, and that Mrs. Okada swore she hadn't written, and wouldn't read out, and took down." }
      ] }
    ],
    quiet: [
      { id: 'jb-fl-q-doi', after: '9/1', scene: [
        { n: "Mr. Doi had put a new mannequin in his window, a cheap white plastic one with no face, and stood it exactly where he'd been found. He said it was for the autumn collection. He didn't look at it when he opened up, and he locked his shop from the inside now when he was there alone, and he said good morning to Mrs. Okada every single day, which he had never done in thirty-one years, and she said good morning back, every single day, as though it cost her." }
      ] },
      { id: 'jb-fl-q-bucket', after: '11/1', scene: [
        { n: "The back-corner bucket stood empty now, scrubbed, upside down, and Mrs. Okada wouldn't use it for stock. She said it was cracked. It wasn't. Solar put it on the top shelf where it wouldn't get in anybody's way, and it stayed there, and once or twice when she reached past it she could have sworn it was cold." }
      ] },
      { id: 'jb-fl-q-kume', after: '11/1', scene: [
        { n: "Mr. Kume had started writing his wife's name on a little card in his breast pocket. He showed Solar once, a bit sheepish, *Hisako*, in careful ballpoint, *in case*, he said, and laughed, and chose a single white chrysanthemum, and then put it back, and chose yellow instead." }
      ] }
    ]
  },

  /* ── Convenience store. The 9:13. Mr. Arima, a salaryman, buys a tuna-mayo onigiri and a hot can of coffee at exactly
     9:13 every night; the receipt printer starts stamping 0:00 on his receipts; the door chimes at 9:13 with nobody there;
     he's gone a week; he comes back buying for two and says his wife asked him to, and the clerk knows he lives alone.
     Stays open (he's a minute early now, and thanks them for waiting). ── */
  konbini: {
    cast: { jbArima: 'Mr. Arima' },
    shifts: [
      { id: 'jb-kb-s-freezer', months: [5, 6], scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "She was restocking the ice cream freezer at the back when the hum of it changed, the low steady fridge hum that you stopped hearing after the first ten minutes of any shift, dropping half a note, and then another, the way a voice drops when it's about to say something it shouldn't." },
        { n: "The glass lid had fogged from the inside, which happened, and in the fog, {%from the inside, somebody%} had drawn a line with one finger, a slow curved line from one corner to the other, like the first stroke of a letter, and the freezer was full to the lid with ice cream, packed tight, and there was no room in there for a finger." },
        { choose: [
          { t: "(Wipe the lid clean with your sleeve.)", stat: { courage: 1 }, then: [
            { n: "She wiped it, outside, with her sleeve, and the line was still there, because it was on the inside, and she stood looking at it while the hum climbed back up to its ordinary note, and then the fog cleared off the glass all at once, the way breath does, and took the line with it." }
          ] },
          { t: "(Go and tell the clerk the freezer's acting up.)", stat: { proficiency: 1 }, then: [
            { s: 'clerk', t: "Acting up how." },
            { n: "She found she didn't have a sentence for it. *The freezer's making a noise* was what she settled on, and the clerk went and kicked it, expertly, at the base, and the hum steadied, and he said *there*, and she nodded, and neither of them went back there again until closing.", sfx: 'thud' }
          ] }
        ] }
      ] },
      { id: 'jb-kb-s-mirror', months: [9, 10], scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "The big round security mirror up in the corner by the drinks fridge showed the whole shop bent into a bubble, aisles curving away like the inside of a fish's eye, the counter, the door, the clerk at the till, Solar at the magazines, and {!a third figure!}, standing very still at the end of the instant noodle aisle with its back to the mirror." },
        { n: "She looked down the noodle aisle. Nobody. She looked back up at the mirror. Nobody, now, just the curved empty aisle and the curved bright fridges and her own small curved face looking up." },
        { s: 'clerk', t: "Don't. I know. Just don't. I've been here four years. {.Don't look at the mirror after nine..}" }
      ] }
    ],
    beats: [
      { id: 'jb-kb-1', at: 2, after: '4/27', scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "The clerk had a theory that every night shift had a clock in it that wasn't on the wall, and the clock at this store was a man in a navy suit and a loosened tie, mid-forties, briefcase, who came in at 9:13 every night and bought a tuna-mayo onigiri and a hot can of coffee from the warmer and paid with exact change and said *thank you for your work* and left." },
        { s: 'clerk', t: "Nine thirteen. Not twelve. Not fourteen. Mika put money on it once. Three weeks she watched. She lost a thousand yen to me for saying he'd be late on a Friday." },
        { s: 'clerk', t: "Arima. Works in insurance, over by the monorail. Lives in the blue building on the corner, on his own. He told me all that the first year, one sentence a night. He doesn't say anything anymore. Doesn't need to." },
        { n: "At 9:12 Solar found she'd stopped stocking gum and was watching the door, and at 9:13 it chimed and he came in, navy suit, loosened tie, and walked straight to the onigiri without looking, and to the warmer, and to the counter, and put down exact change, and she rang it up and he said *thank you for your work* and smiled a tired, real smile and left.", sfx: 'chime' },
        { choose: [
          { t: "Have a good night, Arima-san.", stat: { charm: 1 }, then: [
            { n: "He stopped in the doorway, surprised to be named, and gave her a little half bow, briefcase and all, and said *you too*, and the door closed behind him, and the clerk raised his eyebrows at her as if she'd done something daring." }
          ] },
          { t: "(Check the clock as he goes.)", stat: { knowledge: 1 }, then: [
            { n: "The wall clock said 9:14 as the door shut behind him. One minute, door to door. She'd been on shifts where a single customer took fifteen. The clerk saw her looking and nodded, slowly, like that was the whole point.", sfx: 'tick' }
          ] }
        ] }
      ] },
      { id: 'jb-kb-2', at: 5, after: '6/25', prev: 'jb-kb-1', scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "The receipt printer had started doing something. Only on his receipts. Everybody else's came out with the date and the time, small and blue and correct, and Mr. Arima's came out with the date and *00:00*, and she'd thought it was a glitch the first time and torn it off and printed it again, and it said *00:00* again, and he'd taken it and folded it into his wallet without looking, the way he always did.", sfx: 'beep' },
        { s: 'clerk', t: "Third time this week. I called the company. They said it's not possible. I said I know it's not possible, I'm holding it." },
        { n: "He showed her the drawer under the till where he'd been keeping the reprints, a little stack of them, seven, eight, curled and soft, and every one said the same thing, {!midnight!}, the hour that wasn't on any clock in this town for anyone but her and hers, and she looked at them for longer than the clerk did, and he noticed that, and didn't ask." }, // Dec 13 2026 (review) (the whole household sees the red hour, not only Solar)
        { choose: [
          { t: "Can I keep one?", stat: { courage: 1 }, then: [
            { s: 'clerk', t: "Keep all of them. I don't want them in my drawer." },
            { n: "She took one, only one, and put it in the inside pocket of her bag, and on the way home she took it out under a streetlight to look at it, and the time on it said *21:13*, small and blue and perfectly correct, and she put it away again and walked the rest of the way faster." }
          ] },
          { t: "(Put them back in the drawer and shut it.)", stat: { proficiency: 1 }, then: [
            { n: "She shut the drawer. The clerk shut the drawer after her as well, harder, as if her shutting it hadn't counted, and they both went back to work and talked about nothing for the rest of the shift, the weather, the Giants, his landlord, with the steady determined cheer of people walking past a dog they don't trust.", sfx: 'thud' }
          ] }
        ] }
      ] },
      { id: 'jb-kb-3', at: 8, after: '8/25', prev: 'jb-kb-2', scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening', music: 'mystery' },
        { n: "At 9:13 on a Tuesday night the door chimed, the bright two-tone that meant somebody had walked through the sensor, and the door slid open on the warm wet night and the smell of the sea and the monorail humming over, {_and nobody came in_}.", sfx: 'chime' }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { n: "The door stood open for exactly as long as it took a man to walk to the onigiri and the warmer and the counter, Solar counted, and then it slid shut, and in the warmer one can of hot coffee had rolled forward to the front of its rack by itself, the way they did when somebody took the one in front." },
        { s: 'clerk', t: "{....He's not been in since Friday..}" },
        { n: "He said it to the till. The next night the door chimed at 9:13 and opened and shut and nobody came in, and the night after, and by the Saturday the clerk had stopped looking up, and Mika had started taking her break at nine to be out of the shop for it, and the blue building on the corner had one window that stayed dark all week, and Solar knew which one, because she'd started looking." }
      ] },
      { id: 'jb-kb-4', at: 11, after: '10/20', prev: 'jb-kb-3', scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "He came back on a Thursday, weeks later, at 9:13, as if he'd never been gone, navy suit, loosened tie, briefcase, and the clerk dropped a whole sleeve of paper cups, and Mr. Arima walked to the onigiri without looking and took a tuna-mayo, and then stood there, and took a second one, salmon, and went to the warmer and took two cans.", sfx: 'soft' }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { n: "He put them down on the counter. Exact change, twice. He looked well. That was the strangest part. He looked rested, pink-cheeked, a man back from a holiday, and he smiled at her the same tired real smile, and there was a thin line of something dark and damp along the bottom of his trouser cuffs, like he'd been standing in water, and {!it smelled of stone!}." },
        { s: 'jbArima', t: "One for my wife. She asked me to. She doesn't like tuna." },
        { n: "Behind her, she felt the clerk go perfectly still." },
        { choose: [
          { t: "Is she waiting outside? I could bring it out to her.", flag: 'jb.kb-asked', stat: { courage: 1 }, then: [
            { s: 'jbArima', t: "Outside? No, no. {%She's waiting downstairs.%}" },
            { n: "He said it kindly, as you'd correct a child, and picked up the bag, and the blue building on the corner had no downstairs, it was built on the reclaimed land, there wasn't a basement on the whole of Port Island, everybody knew that, and he went out into the night with two onigiri and two coffees and the door chimed behind him.", sfx: 'chime' }
          ] },
          { t: "(Ring it up, and say thank you for your work.)", stat: { kindness: 1 }, then: [
            { n: "She rang it up. Exact change. She said *thank you for your work*, his own line back to him, and he looked so pleased at that, so touched, that she had to hold the edge of the counter, and he took his bag and said *you too*, and went." }
          ] }
        ] },
        { s: 'clerk', t: "He lives alone. He told me. The first year. One sentence a night. He doesn't have a wife. {_He never had a wife._}" },
        { n: "The receipt was still in the printer's mouth where he hadn't taken it. Solar tore it off. *00:00*, it said, and under the total, where the store's little slogan usually went, {!*for two*!}.", sfx: 'page' }
      ] },
      { id: 'jb-kb-5', at: 14, after: '1/10', prev: 'jb-kb-4', scene: [
        { place: 'Port Island · Convenience Store', time: 'Evening' },
        { n: "He came at 9:12 now. One minute early, every night, all through December and into January, two onigiri and two coffees, and the receipts came out with the right time on them again, small and blue, and the clerk kept them anyway, in the drawer, in a rubber band, as if they were evidence of something he'd be asked about." },
        { ifFlag: 'jb.kb-asked', then: [
          { s: 'jbArima', t: "You asked after her. That time. She was so pleased. Nobody asks." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
          { s: 'jbArima', t: "She says you have a kind face. She says {%she'll see you, one of these nights%}." },
          { n: "He smiled the tired real smile and went, and Solar stood with her hand flat on the counter for a while, and the clerk very quietly moved her onto restocking the back for the rest of the shift, and didn't put her on the till at nine again all winter." }
        ], else: [
          { s: 'jbArima', t: "Thank you for waiting. Every night. It's a long time to wait." },
          { n: "He said it to the clerk, not to her, and the clerk said *it's no trouble* in a voice like a dry stick, and Mr. Arima nodded and went, and the door chimed behind him, and then, a beat after, chimed again, softer, for the second person, the one who never came in.", sfx: 'chime' }
        ] },
        { n: "His window in the blue building was lit every night now. Two shapes moved behind the curtain sometimes. Solar didn't look, mostly. Mostly she didn't." }
      ] }
    ],
    quiet: [
      { id: 'jb-kb-q-band', after: '11/1', scene: [
        { n: "The rubber-banded stack of receipts lived in the drawer under the till now, thick as a deck of cards. The clerk never took it out. Once, counting the float, Solar's fingers touched it by accident and it was cold as a can from the fridge, and the clerk saw her pull her hand back, and said *yeah*, and that was all." }
      ] },
      { id: 'jb-kb-q-mika', after: '11/1', scene: [
        { n: "Mika had a new bet going, and nobody would take it, so she'd made it with herself, out loud, every night at nine: that tonight he'd be on time, 9:13 like the old days. She lost every night. She seemed, in some way Solar didn't quite want to look at, relieved." }
      ] },
      { id: 'jb-kb-q-warmer', after: '12/1', scene: [
        { n: "The can at the front of the coffee warmer rolled forward on its own at 9:13 sometimes, still, even on the nights he came at 9:12. The clerk had stopped restocking it from the front. He filled it from the back now, so the first can was always one that had been there the longest, and he didn't explain, and she didn't ask." }
      ] }
    ]
  },

  /* ── Chagall Café. The other last week. Yuu, the barista, remembers a Thursday Solar didn't have (closing together,
     watching a red sky from the roof); he makes a drink the café has never served and regulars order it; Ms. Kagami's
     notebook has a regular in it nobody remembers (table four); Yuu loses a day and comes in thinking it's yesterday.
     Resolves (his memory settles), one thread left (Solar finds the receipt from the Thursday she wasn't there). ── */
  chagall: {
    cast: {},
    shifts: [
      { id: 'jb-ch-s-foam', months: [5, 6], scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { n: "The afternoon rush was the ordinary roar of it, milk steaming and cups clacking and Ms. Kagami calling orders in her clipped voice, and Solar set a latte down in front of a schoolgirl at the window and stepped back, and the foam heart on top of it, the one Yuu had poured, {%slowly turned, all by itself%}, until it was upside down, pointing at the door.", sfx: 'set-down' },
        { n: "The schoolgirl didn't notice. She was on her phone. She drank it. Solar went back behind the counter and stood next to the espresso machine where it was loud and hot and told herself foam settled, foam did all sorts of things, she'd read about it, probably, somewhere." }
      ] },
      { id: 'jb-ch-s-table', months: [9, 10], scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { n: "Table four by the window was the one nobody ever sat at. She'd never noticed that until September, and once she had, she couldn't stop noticing, how the rush filled every other seat and lapped right up to the edge of it and stopped, how people with trays looked straight at the empty chair and went and stood by the door instead." },
        { choose: [
          { t: "(Sit there on your break.)", stat: { courage: 1 }, then: [
            { n: "She sat there on her break with a glass of water, and the chair was colder than it should have been, and the window beside it looked out on the fountain and the mall the way every window did, and after a minute and a half she noticed she'd been holding her breath, and got up, and the whole café seemed, very faintly, to relax." }
          ] },
          { t: "(Wipe it down and leave it.)", stat: { kindness: 1 }, then: [
            { n: "She wiped it down, and set the chair square to the table, and found she'd done it the careful way you'd tidy a place for somebody coming back, and she didn't know who for, and when she turned around Ms. Kagami was watching her, and nodded, once, as if Solar had passed something." }
          ] }
        ] }
      ] }
    ],
    beats: [
      { id: 'jb-ch-1', at: 2, after: '4/26', scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { n: "Yuu leaned on the counter during the lull with his chin in his hand, the way he did when he was about to be annoying, and said that Thursday had been fun, hadn't it, and Solar said what Thursday, and he laughed like she was doing a bit." },
        { s: 'chYuu', t: "Last Thursday. We closed up. You said you'd never been on the roof, so I took you up the fire stairs, and we sat on the air-con unit and watched the sky go {!all red!}." },
        { s: 'chYuu', t: "You said it was the prettiest thing you'd ever seen. You said it was usually your least favorite color." },
        { n: "She hadn't worked last Thursday. She'd been at the dorm, she could have listed every hour of it, and she had never told Yuu anything about red, or her least favorite anything, and the sky over Iwatodai didn't go red for anybody who'd tell you about it afterward, and he was smiling at her, completely open, waiting for her to laugh too." },
        { choose: [
          { t: "I wasn't here Thursday, Yuu.", stat: { courage: 1 }, then: [
            { s: 'chYuu', t: "...Okay. Sure. Weird bit, but okay." },
            { n: "He went back to wiping the steam wand, and he wasn't hurt, exactly, just puzzled, like someone who'd reached for a step on the stairs and found the floor a bit early, and he kept glancing at her for the rest of the shift as though she was the one who'd misplaced something." }
          ] },
          { t: "(Laugh, and change the subject.)", stat: { charm: 1 }, then: [
            { n: "She laughed, because that was what you did, and asked him about his band, and he was off, and she nodded in the right places, and the whole time under the counter her thumb was pressing into the edge of a saucer hard enough to leave a mark." }
          ] }
        ] }
      ] },
      { id: 'jb-ch-2', at: 5, after: '6/18', prev: 'jb-ch-1', scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { n: "A regular ordered the Midnight. Mr. Okuda, the man with the crossword, who'd ordered the same black coffee every day for as long as anyone could remember, looked up from seven across and said {!*a Midnight, please*!}, and Solar opened her mouth to say they didn't have that, and Yuu was already making it." },
        { n: "She watched him do it, quick and sure, without thinking, like a thing his hands had done a thousand times. Espresso, something dark from a bottle she'd never seen on the shelf and couldn't find there afterward, hot milk, and on top, in the foam, a thin red line poured from the tip of the jug, like a crack." },
        { s: 'chOkuda', t: "Ah. That's the one. Thank you." },
        { n: "By the end of the week four people had ordered it. None of them could tell her where they'd heard of it. Ms. Kagami wrote it on the chalkboard menu on Saturday morning, *Midnight, 480 yen*, in her neat hand, and when Solar asked her when they'd added it, she looked at the board for a long moment and said, in a voice with no expression at all, {_*it's always been there*_}.", sfx: 'scratch' }
      ] },
      { id: 'jb-ch-3', at: 8, after: '8/22', prev: 'jb-ch-2', scene: [
        { place: 'Paulownia Mall · Chagall Café', music: 'mystery' },
        { n: "Ms. Kagami kept a notebook of the regulars, which was the real secret of the job, she said, more than the coffee, every name and every order and which pastry went with which mood, and she lent it to Solar to learn from, a fat black book soft at the corners, and Solar sat with it on her break and read it like a novel.", sfx: 'book-open' },
        { n: "*Okuda: black, no sugar; Midnight on Fridays.* *Girl with the ribbon: hot chocolate, cream, extra if crying.* And on every single page, all the way back, years back, in every color of ink, the same entry repeated at the bottom like a signature: *Table four: café au lait, no sugar, every day. Do not seat anyone at table four.*" },
        { choose: [
          { t: "Kagami-san, who sits at table four?", stat: { courage: 1 }, then: [
            { s: 'chKagami', t: "Nobody sits at table four." },
            { s: 'chKagami', t: "I make a café au lait every morning at opening and put it there, and at closing I pour it away, and I have done that for eleven years, {_and I do not know why_}, and I would like you not to ask me again." },
            { n: "She took the notebook back, gently, and put it under the counter, and went to do the milk order, and her hands were perfectly steady, and she didn't look at table four once." }
          ] },
          { t: "(Close the notebook and put it back.)", stat: { kindness: 1 }, then: [
            { n: "She closed it and put it back under the counter where it lived, and at closing she watched Ms. Kagami go to table four with a full café au lait gone cold and carry it to the sink and pour it away, slowly, the way you'd pour something out at a grave, and rinse the cup, and put it back on the shelf, and turn out the light.", sfx: 'switch' }
          ] }
        ] }
      ] },
      { id: 'jb-ch-4', at: 11, after: '10/22', prev: 'jb-ch-3', scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { dateGlitch: true },
        { n: "Yuu missed his Wednesday shift without calling, which he'd never done, and came in on Thursday at the start of the rush in his apron, cheerful, tying his hair back, and said good morning, and said had she done the milk order yet, it was Wednesday, the milk came Wednesdays." }, // Dec 13 2026 (review) (Solar’s Chagall days are Mon/Tue/Thu/Sat, never Wednesday)
        { s: 'chYuu', t: "What? Why's everyone looking at me. It's Wednesday. I literally just woke up. It's Wednesday." }, // Dec 13 2026 (review) (one day later, as above)
        { n: "His phone said Thursday. The newspaper on the counter said Thursday. He looked at both, and then he looked at his own hands, turning them over as if they might say otherwise, and he went a strange gray color under the café lights, and the date on the chalkboard behind him, where Ms. Kagami wrote it every morning, flickered as Solar looked at it, {%the chalk numbers shuffling%}, a date from somewhere else, and then nothing, and then Thursday again.", sfx: 'glitch' }, // Dec 13 2026 (review) (one day later, as above)
        { dateGlitch: false },
        { choose: [
          { t: "Yuu. It's Thursday. You lost a day. Sit down.", flag: 'jb.ch-told', stat: { courage: 1 }, then: [ // Dec 13 2026 (review) (one day later, as above)
            { n: "She said it plainly, the way you'd tell someone their shoelace was undone, and pushed a chair out for him, and he sat down in it hard, and stared at the floor, and after a while he said *okay*, very quietly, and then *okay*, again, and she brought him water, and he drank all of it.", sfx: 'creak' }
          ] },
          { t: "(Let him think it's Wednesday. Do the milk order with him.)", flag: 'jb.ch-played', stat: { kindness: 1 }, then: [ // Dec 13 2026 (review) (one day later, as above)
            { n: "She said she hadn't done it yet, and they did the milk order together, checking the crates that had come yesterday, and he got calmer as they went, counting cartons, and by the end of it his color had come back, and he'd stopped looking at his phone, and he never asked, and she never told him, and it sat in her chest all afternoon like a swallowed stone." }
          ] }
        ] }
      ] },
      { id: 'jb-ch-5', at: 14, after: '1/8', prev: 'jb-ch-4', scene: [
        { place: 'Paulownia Mall · Chagall Café' },
        { n: "Yuu was fine by January. Better than fine, maybe, a bit quieter, a bit more careful, he wrote his shifts on his hand now in ballpoint, and the Midnight was off the chalkboard, and nobody ordered it, and when she mentioned it once he looked at her blankly and asked if it was a new one." },
        { ifFlag: 'jb.ch-told', then: [
          { s: 'chYuu', t: "Hey. Thanks for that. Back then. Telling me. Everyone else just sort of. Went along. I'd rather know." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
          { s: 'chYuu', t: "...I still remember the roof, you know. I know it didn't happen. {.I remember it anyway..}" }
        ], else: [
          { s: 'chYuu', t: "Weird year. I keep losing track of what day it is. You ever get that? Like you're a page behind?" },
          { n: "She said yes, sometimes, and meant it more than he knew." }
        ] },
        { cg: 'eqx-chagall-receipt' }, // art 55F · Dec 13 2026 (wiring)
        { n: "That night, clearing out her school bag, she found a Chagall receipt at the bottom of it, crumpled, two drinks, *Midnight × 2*, rung up at closing on a Thursday months ago, the Thursday she had not worked, the Thursday she had been at the dorm all evening, and it was signed on the back in Yuu's handwriting, *the prettiest thing you ever saw, you said*, and she held it for a long time, and then she put it in the drawer with the other things she didn't have a place for.", sfx: 'page' }, // (was CG: the receipt on her desk under the lamp, Midnight × 2, Yuu's handwriting on the back · Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late))
        { cg: null } // Dec 13 2026 (wiring)
      ] }
    ],
    quiet: [
      { id: 'jb-ch-q-cup', after: '11/1', scene: [
        { n: "Ms. Kagami still made the café au lait for table four every morning, and poured it away every night. But in November she started making it with sugar, one spoon, and when Solar noticed, Ms. Kagami said, very quietly, that she'd had a feeling, and didn't say what feeling, and didn't need to." }
      ] },
      { id: 'jb-ch-q-hand', after: '11/1', scene: [
        { n: "Yuu's hand said *WED* in ballpoint today, and *milk Wed*, and, smaller, in the crease of his palm where he probably thought nobody would see, *you were here*. She didn't ask. He caught her looking, and closed his hand, and grinned like it was nothing, and steamed the milk." } // Dec 13 2026 (review) (the milk day moved with jb-ch-4)
      ] },
      { id: 'jb-ch-q-roof', after: '12/1', scene: [
        { n: "At closing she found the fire door to the roof stairs propped open with a folded coaster. Nobody admitted to it. She took the coaster out and let the door swing shut, and it latched, and she stood there with her hand on the bar for a moment, cold metal, and didn't push.", sfx: 'latch' }
      ] }
    ]
  }
});
