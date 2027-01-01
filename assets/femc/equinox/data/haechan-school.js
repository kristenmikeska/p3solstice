/* Persona 3: Equinox · Haechan at school (Nov 27 2026; Kat: "I do love the idea of Haechan going to Gekkoukan though. omg.
   can you imagine."). Kat's ruling (EQUINOX-PLAN.md "Everyone's days"): every arrival from the novels is a Kirijo exchange
   student at Gekkoukan ("the Kirijo exchange programme", a small Kirijo pin on the uniform, teachers don't ask); the 4/6
   arrivals start on the first school day after the opening week settles. Haechan is older than Solar in both his lives (in
   Gekkoukan terms Akihiko's year, long graduated); he asked Mitsuru to enroll him because Solar has gone out of his hands twice,
   and he's in 3-F with her (with Yukari, Junpei, Fuuka, Aigis, Hanni, Hyein and Minji). He's there for her, not for school.
   Format: assets/femc/game/scene.js; events: core.js dueEvent (lunch / after / morning slots, school days only). Ids `eqx-hs-*`.
   Loads after the acts and story-between-*.js (any order works: every event is dated). No operations, no act card, no tallies,
   no asks, no rank or route changes: every choice sets an `eqx-hs-*` flag at most (data/flags.js `cosmetic`, "Haechan at
   school"; nothing outside this file reads them). He never asks her to stay.
   Events (21):
     eqx-hs-first-day   4/15 Thu morning   Gekkoukan High · Front Gate → Classroom 3-F   the exchange students' first day
     eqx-hs-roof        4/20 Tue lunch     Gekkoukan High · Rooftop                      his lunch spot; why he's here
     eqx-hs-read-aloud  4/26 Mon lunch     Gekkoukan High · Classroom 3-F                called on in English; asleep in classics
     eqx-hs-gate        5/7  Fri after     Gekkoukan High · Front Gate                   he waits at the gate, every day
     eqx-hs-results     5/24 Mon lunch     Gekkoukan High · Hallway                      the midterm rankings
     eqx-hs-notes       6/8  Tue lunch     Gekkoukan High · Classroom 3-F                a note in three languages, read out
     eqx-hs-umbrella    6/22 Tue after     Gekkoukan High · Entrance Hall                one umbrella; the courtyard in the rain
     eqx-hs-heat        7/9  Fri lunch     Gekkoukan High · Classroom 3-F                summer uniform; Yunjin at the door
     eqx-hs-closing     7/20 Tue after     Gekkoukan High · Front Gate                   the closing ceremony; summer
     eqx-hs-lunchboxes  9/3  Fri lunch     Gekkoukan High · Rooftop                      two wrapped lunches from Miseon
     eqx-hs-hills       9/14 Tue lunch     Gekkoukan High · Classroom 3-F                the chalk hills on the board
     eqx-hs-after-shoes 9/30 Thu after     Gekkoukan High · Front Gate                   the week without the mothers
     eqx-hs-relay       10/13 Wed lunch    Gekkoukan High · Classroom 3-F                the PE relay
     eqx-hs-griddle     10/29 Fri lunch    Gekkoukan High · Courtyard                    the culture festival, day one: the stall
     eqx-hs-asleep      11/12 Fri lunch    Gekkoukan High · Classroom 3-F                asleep through four periods
     eqx-hs-desk        11/25 Thu after    Gekkoukan High · Classroom 3-F                after the Tree: the desks
     eqx-hs-scarf       12/17 Fri after    Gekkoukan High · Front Gate                   finals over; the cold
     eqx-hs-survey      1/12 Wed lunch     Gekkoukan High · Classroom 3-F                the career survey
     eqx-hs-rows        1/27 Thu lunch     Gekkoukan High · Classroom 3-F                after the Kept: the empty seats
     eqx-hs-rehearsal   2/9  Wed lunch     Gekkoukan High · Gymnasium → Rooftop          graduation rehearsal; his name read
     eqx-hs-last-roof   3/2  Wed lunch     Gekkoukan High · Rooftop                      the last lunch on the roof
   Timeline kept: the exchange students aren't at school 4/8-4/14 (eqx-bench: Yukari tells him where Solar went; eqx-catching-up:
   Minji out of uniform at the rail), so they start Thursday 4/15. He eats lunch on the roof "where he always was" (story-act5.js
   eqx-valentine, story-between-3.js 1/8). LE SSERAFIM at school from 6/28, Mark from 7/1, Danielle from 7/7 (other classes;
   Yunjin is the only one who speaks here). The mothers are gone 9/23-11/22; Mrs. Oka is only a kind landlady here before 12/21.
   Reads: eqx-from-runners(-haechan), eqx-from-strangers(-haechan), eqx-from-hoax, eqx-from-stay, eqx-from-true (as
   haechan-presence.js); the Haechan romance (route, or the kiss flags as story-between-6.js `datingHc`); dead.shinjiro,
   dead.aigis, dead.junpei; eqx-kept-hanni / -hyein / -minji, eqx-iori-dead (1/27).
   Sets (cosmetic): eqx-hs-pin-straight | eqx-hs-pin-crooked; eqx-hs-roof-stayed; eqx-hs-note-kept | eqx-hs-note-binned;
     eqx-hs-umbrella-held; eqx-hs-box-traded; eqx-hs-survey-here | eqx-hs-survey-blank; eqx-hs-last-roof-held.
   Invented here [INVENTED — confirm]: the four pins handed out at the gate at 7:50 by Mitsuru; his seat (behind Solar, by the
   window, after a trade with a boy called Kondo); the English teacher's red ears; the classics teacher who lets him sleep "as a
   courtesy to an elder"; his corner of the roof and the vending machine's corn soup; the note in Hangul, English and Japanese;
   the 3-F relay (Aigis anchors, he runs third); the career survey's "3-F" answer; Miseon's lunches wrapped in two cloths, one
   blue, one green; his grandmothers' (both lives') version of the tale with a little hill before the first one, "where she
   could've stayed home", and Mr. Edogawa tapping the board there on 9/14; flour in the chalk tray (an optional line, 9/14);
   Hyein's blue-ballpoint sun and moon on his hand (11/12); the chrysanthemums on Aigis's desk (dead.aigis, 11/25); the
   "3-F" career survey answer (1/12); the date chalked under the hills (1/27); his red circle round 6/24 on the dorm kitchen
   calendar (6/22, a foreshadow only: 6/24 itself is kept free for birthday.js). Fences kept: no title of any book in dialogue or narration; no earthquake; Dark Hour red; the dead are spoken
   of only where their flags say so; Koromaru not here.
   Art: gekkoukan-front-gate-morning (was outside-school), eqx-hs-blazer, eqx-hs-one-umbrella (art batch 203, Nov 28), eqx-hs-last-corner (art batch 213, Nov 30). */
{
  // Dec 11 2026 (Kat: more heat with Haechan): the pull also counts the rank-3 window kiss and a Solstice ending on his route,
  // and his friend route turns it off (as haechan-heat.js).
  const KISS_HC = ['eqx-hc-roof-kiss', 'eqx-hc-window-kiss', 'eqx-hc-stayed-night', 'eqx-from-runners-haechan', 'eqx-from-strangers-haechan'];
  const datingHc = (then, els) => ({ ifRomance: 'haechan', then, else: [{ ifFlag: 'eqx-hc-friend', then: els || [], else: [{ ifCount: { of: KISS_HC, min: 1 }, then, else: els || [] }] }] });
  const SCHOOL = 'school';

(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 4/15 · the first day ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-first-day', date: '4/15', slot: 'morning', consumes: true, title: 'exchange program', place: 'Gekkoukan High · Front Gate', time: 'Morning', // Dec 13 2026 (Kat's answers) (American spelling)
    cast: { solar: 'Solar', haechan: 'Haechan', mitsuru: 'Mitsuru', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', junpei: 'Junpei', yukari: 'Yukari', fuuka: 'Fuuka', aigis: 'Aigis' },
    scene: [
    { bg: 'gekkoukan-front-gate-morning', music: SCHOOL },
    // BG: gekkoukan-front-gate-morning — Gekkoukan's front gate at ten to eight on a spring morning, students in navy blazers streaming in under late cherry blossom, a woman in a gray suit standing to one side of the gate with a small box in her hand.
    { n: "Mitsuru was at the gate at ten to eight on Thursday with a small white box in one hand and the thick folder under her arm, the one with the tab that said *Exchange students*, and she was standing slightly to one side of the stream of students the way a lighthouse stands slightly to one side of the sea." },
    { n: "There were four of them with Solar, that first morning, and three of them were trying very hard to look as if they did this every day. Hanni had her blazer buttoned to the top and her hair tied back so tight it pulled at her temples. Hyein had already lost her tie once on the hill and found it again round her own wrist. Minji had the camera in her bag, not round her neck, which for Minji was a kind of formal dress." },
    { n: "The fourth was walking a step behind Solar on her left, where he always walked, in a Gekkoukan blazer that fit him in the shoulders and nowhere else, with his hands shoved in the pockets of trousers that had been hemmed the night before by Fuuka, and the face of a man being marched to his own wedding." },
    { n: "He was older than this. That was the thing nobody could stop seeing. He'd been through high school already, twice, in two lives, in two different years, and walked out of it both times without looking back, and now here he was in a navy blazer on a hill full of sixteen-year-olds, and the sixteen-year-olds kept glancing at him on their way past, at the jaw and the shoulders and the way he stood, the way you'd glance at a teacher who'd lost his lanyard." },
    // CG: eqx-hs-blazer — a young man clearly too old for it, in a navy Gekkoukan blazer that fits only in the shoulders, hands in pockets at a school gate under cherry blossom, glaring at a small gold pin a woman in a gray suit is holding out to him; three girls in the same uniform behind him trying not to laugh.
    { cg: 'eqx-hs-blazer' },
    { s: 'mitsuru', f: 'neutral', t: "Good morning. One each. On the left lapel, please. It tells the staff you're part of the Kirijo exchange program, and it tells them not to ask about anything else." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The pins were tiny, gold, the Group's crest. Hanni put hers on at once and checked it in the reflection of the gate. Hyein put hers on upside down and then right way up. Minji held hers up to the light and looked at it for a second too long, the way she looked at everything she meant to remember, and then put it on." },
    { n: "Haechan looked at his in Mitsuru's palm as if it might bite." },
    { s: 'haechan', f: 'neutral', t: "I'm twenty— I'm older than your *vice principal*, I think. I saw him. He's got a skateboard sticker on his car." },
    { s: 'mitsuru', f: 'neutral', t: "You asked me for this, Lee." },
    { n: "She said it pleasantly, at a perfectly ordinary volume, with the whole of the front gate going past, and Solar felt him go still beside her, the stillness of a man who has just been handed something in public that he'd meant to keep in his pocket." },
    { s: 'mitsuru', f: 'neutral', t: "Wednesday night. Five to one in the morning. Outside my door. You said you didn't care which class, which school or which uniform, as long as it was hers." },
    { s: 'mitsuru', f: 'neutral', t: "I said yes at one o'clock. I'd like that noted. It took me five minutes to stop being surprised." },
    { s: 'haechan', f: 'flustered', t: "...You said you'd *arrange* it. You didn't say you'd *narrate* it." },
    { s: 'mitsuru', f: 'neutral', t: "I'm arranging it. This is the arrangement." },
    { n: "She held out the pin. He took it. He didn't put it on; he turned it over in his fingers, and looked at the school, the white front of it and the clock over the doors and the courtyard you couldn't see from here, where a ring of stone sat in the paving with a folding sign beside it, and then he looked at Solar, which he'd been trying not to do since the bottom of the hill." },
    { cg: null },
    { s: 'solar', f: 'neutral', t: "You asked her." },
    { s: 'haechan', f: 'neutral', t: "I asked her." },
    { s: 'haechan', f: 'serious', t: "You went out of my hands {_twice_}. Once here. Once over there." },
    { ifFlag: 'eqx-from-runners-haechan', then: [
      { s: 'haechan', f: 'serious', t: "With the fireworks going. I was *holding* you. I watched them go through you." }
    ], else: [{ ifFlag: 'eqx-from-strangers-haechan', then: [
      { s: 'haechan', f: 'serious', t: "With the tide stopped and my hand on yours. Left hand. I had you and then I had the shape of you." }
    ], else: [{ ifFlag: 'eqx-from-true', then: [
      { s: 'haechan', f: 'serious', t: "In three places at once. I was in two of them. That's a lot of rooms to lose you in." }
    ], else: [{ ifFlag: 'eqx-from-stay', then: [
      { s: 'haechan', f: 'serious', t: "In this town. From this dorm. I was down the hall. Down the *hall*, Sol." }
    ], else: [
      { s: 'haechan', f: 'serious', t: "And both times I was across the room. Or across the water. Or across a whole other life." }
    ] }] }] }] },
    { s: 'haechan', f: 'neutral', t: "So I'm not doing it from across the water a third time. I'll do it from the next desk. It's a strategy." },
    { n: "Behind him, Hanni had stopped pretending she wasn't listening and was looking at the back of his head with an expression Solar had last seen on her in a hospital corridor. Hyein had her hand over her mouth. Minji had not taken the camera out, very visibly, with both hands on her bag." },
    { choose: [
      { t: "(Take the pin and put it on him.)", flag: 'eqx-hs-pin-straight', then: [
        { n: "She took it out of his fingers. He let her. She stepped in and turned his lapel over with one hand and put the pin through it with the other, carefully, straight, the way you'd do it for someone on the morning of something, and smoothed the lapel down over it, and stepped back.", sfx: 'cloth' },
        { n: "He looked down at it, and then at the gate, and then anywhere but at her. The back of his neck had gone red above the collar of a shirt that was too young for him." },
        { s: 'haechan', f: 'flustered', t: "...Okay. Great. Everybody saw that. That's fine." }
      ] },
      { t: "It's crooked already and you haven't put it on.", flag: 'eqx-hs-pin-crooked', then: [
        { s: 'haechan', f: 'smirk', t: "Watch me." },
        { n: "He put it on crooked. On purpose, she thought, or on purpose enough; a small gold slant on the navy, like a signature. Mitsuru looked at it, and opened her mouth, and closed it again." }
      ] },
      { t: "(Say nothing. Walk in beside him.)", then: [
        { n: "She didn't say anything. She just started walking, and he put the pin on as he came, without looking, at her left shoulder, where he'd been all the way up the hill, and they went in under the clock together like that, and it was very nearly ordinary." }
      ] }
    ] },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Morning', bg: 'gekkoukan-classroom-day', soft: true },
    { n: "The homeroom teacher with his glasses on a cord had been told there would be four new students and had evidently decided, somewhere between the faculty office and the door, not to have any feelings about it. He wrote four names on the board in careful katakana and stood back from them like a man who's hung a picture and isn't sure it's straight.", sfx: 'scratch' },
    { n: "*Pham Hanni. Lee Hyein. Kim Minji. Lee Donghyuck.*" },
    { s: 'junpei', f: 'happy', t: "(...Dude. Dude, that's *Haechan*. Why's he got a *real name*.)" },
    { s: 'yukari', f: 'neutral', t: "(Everybody has a real name, Junpei.)" },
    { n: "The girls bowed and said the line Mitsuru had made them practice in the dorm kitchen, *please look after me*, and 3-F, who had been told nothing and had worked out everything, looked after them at once with enormous curiosity. Hanni got a desk by Fuuka. Hyein got one by the door and Aigis turned all the way round in her seat to look at her, and Hyein went pink and waved, small, under the desk. Minji got the one in the middle where everyone could see her and looked as though she'd rather have been the window." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Haechan got a desk at the back by the lockers, which he looked at, and then he looked at the one behind Solar's by the window, where a boy called Kondo was sitting with his chin in his hand, and he went over and crouched by Kondo's desk and said something low and pleasant that Solar couldn't hear, and Kondo looked at him, at the shoulders and the jaw and the crooked or straight little pin, and picked up his bag and moved.", sfx: 'bag' },
    { n: "The teacher watched all of it over his glasses and wrote something small on the seating plan, and moved on to the register. He got to her, and said *and, ah,* and looked at the empty box, the way he did every morning. Then he got to the new name at the bottom of the page, and said it, slowly, *Lee Donghyuck*, and from directly behind her, in the voice of a man answering a roll call for the third time in his life and the first time in years, low and dry and not quite resigned, Haechan said, {|}*Here*." },
    { n: "She didn't turn round. She could feel him there, the way you can feel a radiator through the back of a chair. She hadn't known, until it was there, how much of the morning she'd spent waiting for the space behind her to stop being empty." }
  ] },

  // ── 4/20 · the roof ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-roof', date: '4/20', slot: 'lunch', consumes: true, title: 'the corner out of the wind', place: 'Gekkoukan High · Rooftop', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'rooftop-day', music: 'tender' },
    { n: "By Tuesday of the second week everyone in 3-F knew where Lee went at lunch, because Lee went there the second the bell stopped, before the teacher had finished putting the chalk down, with his bread in one hand and his blazer already half off, and nobody followed him, because there was something about the way he took the stairs two at a time that said not to.", sfx: 'bell' },
    { n: "Solar followed him." },
    { n: "The roof was bright and loud with wind, April wind, the kind that came straight off the bay and had nothing between it and you but a chain-link fence, and the benches by the door were full of second-years eating together in shrieking knots. He wasn't by the benches. He was in the far corner, behind the water tank, where the wall of the stairwell made a pocket the wind didn't reach, sitting on the concrete with his back against the warm side of the tank and his legs out, with a can of corn soup from the machine on the landing balanced on his knee." },
    { n: "From there you could see the whole front gate. And, if you turned your head, a slice of the courtyard, the corner of a ring of stone, a folding sign." },
    { s: 'haechan', f: 'neutral', t: "Took you four days. I had money on three." },
    { s: 'solar', f: 'neutral', t: "With who?" },
    { s: 'haechan', f: 'neutral', t: "Me. I lost. I owe myself a soup." },
    { n: "She sat down next to him on the concrete. It was warm from the tank, and the wind went over their heads and didn't touch them, and the noise of the benches dropped away to a sort of distant weather. He held out the soup without looking. She held it until it was just warm and gave it back, and he drank it, and that was the system, and neither of them said so.", sfx: 'can' },
    { n: "For a while he ate his bread and she ate her rice and the gulls went round the edge of the roof. He wasn't looking at her. He was looking at the gate, the way she'd seen him look at doors, at the bottoms of stairwells, at the edge of the rope in the dark." },
    { choose: [
      { t: "You're not here for school, are you.", then: [
        { s: 'haechan', f: 'neutral', t: "I did school. I did it twice. I was fine at it. I don't need to do it again." },
        { s: 'haechan', f: 'neutral', t: "I'm here for the corner. And the gate. And the desk behind yours. That's the whole curriculum." }
      ] },
      { t: "You can see the gate from here.", then: [
        { s: 'haechan', f: 'neutral', t: "And the courtyard. And the stairs down. I checked on Thursday. This is the only spot on the roof with all three." },
        { s: 'haechan', f: 'serious', t: "...Don't make it a thing. {.It's just where I sit.}." }
      ] },
      { t: "(Eat. Don't ask.)", then: [
        { n: "She didn't ask. She ate her rice and watched the gate with him. After a while he moved his foot so it was against hers, and left it there, and they watched the gate together, which was, she supposed, an answer to a question she hadn't asked." }
      ] }
    ] },
    { n: "Down in the courtyard somebody's ball got away from them and rolled, and rolled, and went toward the ring of stone, and a first-year ran after it and {|}stopped dead a yard short of the sign and stood there with his arms out, the way you'd stand at the edge of a cliff, and then walked back without it." },
    { n: "Haechan watched the ball sit by the lip of the well until the bell went. He didn't say anything about it. When they stood up he took her empty lunch box out of her hands without asking, and carried it down the stairs, which wasn't help, exactly. It was a way of making sure she came down after him.", sfx: 'steps-concrete' },
    { choose: [
      { t: "Same corner tomorrow?", flag: 'eqx-hs-roof-stayed', then: [
        { s: 'haechan', f: 'neutral', t: "It's my corner. I'm not asking you to come to my corner. I'm saying it's there." },
        { s: 'haechan', f: 'smirk', t: "There's room for one more. It's a coincidence. It's a big tank." }
      ] },
      { t: "(Go down the stairs ahead of him.)", then: [
        { n: "She went down ahead of him. He came down two steps behind, the whole way, all three floors, and at the door of 3-F he gave her the lunch box back, and went in behind her, and sat down behind her, and that was lunch." }
      ] }
    ] }
  ] },

  // ── 4/26 · read aloud ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-read-aloud', date: '4/26', slot: 'lunch', consumes: true, title: 'a native speaker', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', yukari: 'Yukari', hanni: 'Hanni', minji: 'Minji', hyein: 'Hyein' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: SCHOOL },
    { n: "It had happened in third period, and by lunch the whole floor knew." },
    { n: "The English teacher was a young woman two years out of university who wore her hair in a clip and had a habit of picking a student at random to read the passage aloud, and on Monday, flushed with the idea of the exchange program, she'd picked the exchange student at the back by the window, the tall one, the one who'd been asleep on his folded arms since the bell." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Solar had kicked his ankle under her chair. He'd lifted his head, and looked at the board, and looked at the textbook Hanni had opened to the right page and slid across the gap to him, and stood up, which nobody did for reading, and read.", sfx: 'soft' },
    { n: "Not the way anyone in 3-F read English. Not carefully, in the flat foreign syllables of a textbook. He read it the way a man reads a menu out loud to a friend across a diner table, a bit bored, a bit warm, the vowels of somewhere upstate and cold, every *r* where it lived, and when he got to a line of dialogue in the passage he did the voice, a little, without meaning to, the way you do when you've grown up reading out loud to somebody. Then he sat down and put his head back on his arms." },
    { n: "The English teacher's ears had gone red to the tips. She'd said *thank you, Lee-kun, that was very... thank you*, and for the rest of the lesson she'd called on nobody at all." },
    { s: 'junpei', f: 'surprised', t: "Dude. *Dude.* Where'd you get that accent? You sound like a *movie*. You sound like the guy in a movie who's about to get the girl and also go to war." },
    { s: 'haechan', f: 'neutral', t: "I sound like a guy who lived in a cold place for a while." },
    { s: 'hanni', f: 'neutral', t: "He sounds like a guy who skipped his eight a.m.s and got away with it because he could talk." },
    { n: "Hanni said it to her lunch box. Across the pushed-together desks, Haechan looked at her, and she looked back, and something passed between them, small and private and two lives deep, a whole snowy campus, a dining hall, a hill everybody complained about, and Junpei saw that something had passed and didn't know what, and that was the shape of every lunch now." },
    { s: 'minji', f: 'happy', t: "She called you *Lee-kun*. I've got it on tape. Not the reading. Her face. I'm keeping it forever." },
    { s: 'haechan', f: 'flustered', t: "You're not allowed to film in class." },
    { s: 'minji', f: 'neutral', t: "I'm not allowed to film in class in *two countries*. It's never stopped me." },
    { s: 'yukari', f: 'neutral', t: "And then he slept through classics. Again. The whole period. He didn't even get told off." },
    { n: "That was true, and it was the part 3-F couldn't get over. The classics teacher was a dry old man who'd once made Junpei stand in the hall for sneezing, and he'd looked at the back of the room, at Lee asleep on his arms with the afternoon sun on the back of his neck, and adjusted his own glasses, and said, to nobody, *we'll let our elder rest*, and gone on with the poem." },
    { s: 'hyein', f: 'happy', t: "{^*Elder.*^} He called you an *elder*. Oppa. He thinks you're like, a senior citizen." },
    { s: 'haechan', f: 'neutral', t: "I'm a senior citizen of this room. I've got seniority. I'm using it." },
    { choose: [
      { t: "You were up all night again.", then: [
        { n: "She said it quietly, under Junpei's laughing. He heard it. He looked at the window instead of at her." },
        { s: 'haechan', f: 'neutral', t: "The hour's on at {!midnight!}. Somebody's got to be up for it. I sleep in classics. It's a good system. The poems help." }
      ] },
      { t: "Read me something later. In the voice.", then: [
        { s: 'haechan', f: 'smirk', t: "Which voice." },
        { s: 'solar', f: 'neutral', t: "The one that made her ears go red." },
        { n: "He didn't answer that. He took a piece of egg out of her lunch box with his chopsticks, which was theft, in front of witnesses, and ate it, and said nothing, and his own ears did something." }
      ] },
      { t: "(Steal his bread in revenge for Hyein.)", then: [
        { n: "She took his bread. He watched her take it with the face of a man watching his house burn down, and didn't stop her, and Hyein applauded, and Junpei wrote something in a small blue notebook he wasn't supposed to have at school." }
      ] }
    ] },
    { n: "The bell went. Haechan stood, and stretched, and his blazer rode up at the wrists, too short in the arm, a boy's blazer on a man's arms, and every girl at the next row of desks looked and looked away, and he didn't notice any of it. He was looking at the window, at the hill, at the gate, counting, the way he did. Then at the back of her head, as she sat down in front of him. Then, finally, at the board.", sfx: 'bell' }
  ] },

  // ── 5/7 · the gate ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-gate', date: '5/7', slot: 'after', consumes: true, title: 'the gate', place: 'Gekkoukan High · Front Gate', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', aigis: 'Aigis' },
    scene: [
    { bg: 'outside-school', music: 'tender' },
    { n: "He waited at the gate. Every day. That was the new thing, since the {_knocking_}." },
    { n: "Before the full moon he'd walked out with her, at her left, a step behind, the way he did everything. After it, after the night manager at the guesthouse and the sleeve of his face and the flour on the latch, he started getting there first. He'd go down the stairs at the last bell while she was still putting her books away, and by the time she came out under the clock he'd be standing by the gatepost with his back to the wall and his bag over one shoulder, watching the hill, and he'd fall in beside her when she passed without a word, like a man joining a line." },
    { n: "It was a Friday, the first warm one, and the hill was full of students in shirtsleeves with their blazers over their arms. He had his on. He always had it on. She'd worked out, somewhere around Wednesday, that it was because the inside pocket was where he kept the receipt." },
    { n: "Aigis came out of the doors a few steps behind Solar, as she often did now, and stopped beside the gatepost and looked at Haechan for a moment with her head tilted, the way she looked at a sound she hadn't filed." },
    { s: 'aigis', f: 'neutral', t: "You are at this gate at three thirty-one every day. Plus or minus nine seconds. You arrived before me on Wednesday. I was surprised." },
    { s: 'haechan', f: 'neutral', t: "I'm fast on stairs." },
    { s: 'aigis', f: 'neutral', t: "You are watching the hill. Not the school. The way I watch the hill." },
    { s: 'haechan', f: 'neutral', t: "...Yeah. Well. Somebody taught me." },
    { n: "Aigis seemed to accept that. She stood there a moment longer with them, three people at a gatepost on a warm Friday, and then said she would walk ahead and inform the dorm they were coming, which nobody had asked her to do, and went, down the hill, very upright, the evening sun on her hair." },
    { n: "They went down after her. The cherry trees were all leaf now, green and ordinary, and the pavement under them was stained pink where the last of the petals had been trodden in. At the bottom of the hill he stopped, and she stopped, because he had." },
    { s: 'haechan', f: 'serious', t: "You checked the door on Wednesday. The dorm one. Inside handle. I saw you." },
    { s: 'solar', f: 'neutral', t: "There was flour on it." },
    { s: 'haechan', f: 'neutral', t: "Yeah. I know. I wiped it again yesterday. {|}There was more." },
    { n: "He said it the way you'd say the milk had gone off. Then he walked on, and so did she, and for a while it was just their shoes, and the traffic on the main road, and a train going over the bridge with its windows full of evening." },
    { choose: [
      { t: "You don't have to wait at the gate.", then: [
        { s: 'haechan', f: 'neutral', t: "I know I don't have to. That's what makes it waiting. If I had to it'd be a job." },
        { s: 'haechan', f: 'smirk', t: "I already had that job, in another house. This one's a hobby." }
      ] },
      { t: "(Bump his shoulder with hers.)", then: [
        { n: "She bumped his shoulder. He bumped hers back, harder, and she went sideways into the hedge, and he caught her by the strap of her bag before she was all the way in, and said *sorry, sorry*, without sounding sorry at all, and didn't let go of the strap for half a block.", sfx: 'bag' }
      ] },
      { t: "What did yours say? On the night. The door.", then: [
        { n: "He didn't answer for a long time. They passed the konbini, and the man behind the counter lifted a hand to him through the glass, and he lifted a hand back." },
        { s: 'haechan', f: 'neutral', t: "Something reasonable. {.In a voice I know.}." },
        { s: 'haechan', f: 'neutral', t: "That's all you're getting till the weather's better. Walk." }
      ] }
    ] },
    datingHc([
      { n: "At the corner of the dorm street, out of sight of the dorm windows, he took her hand. Not the way you hold hands with somebody on a date. The way you hold the rail on a train, firmly, without thinking, because the floor's moving. He let go at the gate. He always let go at the gate." }
    ]),
    { n: "At the dorm door she watched him look at the inside handle before he let her through, a quick glance, nothing, and then go in after her and shut it and turn the latch and stand there for a second with his palm flat on the wood, as if he could feel through it all the way down the street.", sfx: 'latch' }
  ] },

  // ── 5/24 · the rankings ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-results', date: '5/24', slot: 'lunch', consumes: true, title: 'the rankings', place: 'Gekkoukan High · Hallway', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', hyein: 'Hyein', hanni: 'Hanni' },
    scene: [
    { bg: 'school-hallwaysecondfloor', music: SCHOOL },
    { n: "The midterm rankings went up on the board outside the faculty office at noon, and the third-year floor emptied into the hallway the way water goes down a drain, all at once and with a noise.", sfx: 'steps-wood' },
    { n: "Aigis was first. Aigis was always first; it had stopped being news in 2-F and the third years didn't even look at the top line anymore, except to check she was still there, the way you check the clock. Fuuka was third. Somewhere in the other classes' columns there was a name near the top in an exchange student's katakana, *Yang Jungwon*, and Solar could imagine exactly the face he'd make about being second, which was no face at all." },
    { n: "Her own name was in the forties. The surname box on the list was blank, like the register's, a gap with a first name after it. Nobody near her seemed to see it. She'd stopped expecting them to." },
    { s: 'junpei', f: 'surprised', t: "{^Where's Haechan. Where is he.^} I need to know. I need to know I beat a guy who's been to *college*." },
    { s: 'hanni', f: 'neutral', t: "Junpei. Look up." },
    { n: "Junpei looked up. *Lee Donghyuck*, thirty-first, in the middle of the page, in the middle of everything, not good and not bad, exactly the place on a list where nobody looks twice. Junpei was thirty-ninth, three from the bottom. He looked at the two numbers for a while as if they might change places if he gave them time." },
    { n: "Haechan came out of the classroom behind them with his hands in his pockets and stood at the back of the crowd, taller than most of it, and read the list without any expression at all, and then read it again, and Solar saw him find her name, in the forties, with the gap in front of it, and stop on it." },
    { s: 'junpei', f: 'sad', t: "Thirty-first. *Thirty-first.* You slept through classics for a *month*." },
    { s: 'haechan', f: 'neutral', t: "I've done this before. Twice. The trick is you aim for the middle. Nobody calls your parents about the middle." },
    { s: 'fuuka', f: 'happy', t: "He studied, though. He was in the study room on Tuesday until the hour came on. I saw him with the history book. He'd put sticky notes in it in three colors." },
    { s: 'haechan', f: 'flustered', t: "That was a *different* book." },
    { s: 'hyein', f: 'happy', t: "I was sixty-fourth. Out of everyone. In a school I've been at for five weeks in a language I don't— whatever. Sixty-fourth. Oppa, I beat Junpei." },
    { s: 'junpei', f: 'sad', t: "Everybody beat Junpei. It's fine. It's my role. I'm the floor everybody stands on." },
    { s: 'aigis', f: 'neutral', t: "Junpei-san. You improved by four places since the last examination in March. You are an upward trend." },
    { s: 'junpei', f: 'happy', t: "...Aigis. Aigis, I love you, do you know that. I'm an *upward trend*." },
    { n: "The crowd turned over, the way crowds at lists do, the high-scorers leaving first and the rest lingering to compare. Haechan had come up beside her without her noticing. He was still looking at her line." },
    { choose: [
      { t: "It's just a gap. I'm used to it.", then: [
        { s: 'haechan', f: 'neutral', t: "{_I'm not_}." },
        { n: "That was all he said. He reached over the heads of two second-years and tapped the board, once, with one finger, in the empty space in front of her name, the way you'd tap a glass to say *this one*, and then put his hand back in his pocket and walked off to the stairs.", sfx: 'tap' }
      ] },
      { t: "Thirty-first. You aimed.", then: [
        { s: 'haechan', f: 'smirk', t: "Thirty-first is a good number. It's the day after the thirtieth. It's very reliable." },
        { s: 'haechan', f: 'neutral', t: "...You were forty-four. I'll be forty-three next time. So you've got somebody to stand next to." }
      ] },
      { t: "(Write a surname in the gap with your finger.)", then: [
        { n: "She put her fingertip on the paper in the empty space and drew, without letting herself think about which one, a single stroke, then another. There was no ink. There was nothing on the paper at all. When she took her hand away it was just the gap again." },
        { n: "He'd watched her do it. He didn't ask which one. He looked at the gap a moment longer and then at her and said, *lunch*, and she went." }
      ] }
    ] }
  ] },

  // ── 6/8 · the note ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-notes', date: '6/8', slot: 'lunch', consumes: true, title: 'passing notes', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', yukari: 'Yukari', minji: 'Minji', hanni: 'Hanni' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'rain' },
    { n: "It was raining by second period, the first real rain of the season, the kind that came down straight and warm and turned the windows of 3-F into running gray glass, and in fourth period, which was world history and the least interesting forty-five minutes of the week, a note landed on Solar's desk.", sfx: 'page' },
    { n: "It came over her shoulder from behind, folded small, in the precise way somebody folds a note when they've folded a lot of them in their life and been caught for most. On the outside, in small blunt capitals, it said *SOL*." },
    { n: "Inside, it said three things, one under the other, in three different alphabets." },
    { n: "In Hangul, in his quick slanting hand: something about the rain, which she could read, because one of her lives had read Hangul all her life. In English, in the careless capitals of a boy who'd taken notes in a lecture hall: *THIS MAN HAS SAID 'THE SILK ROAD' NINE TIMES. I'M COUNTING.* And in Japanese, at the bottom, slow and careful, every stroke finished like a child's practice sheet, the newest of his three hands: *Lunch. The corner. Bring nothing, I have two.*" },
    { n: "She was reading it for the second time when the teacher said, *Miss... ah,* the way they all did when they got to her, and held out his hand." },
    { n: "There was a long horrible {_second_} in which the whole of 3-F turned round. She gave it to him. He unfolded it at the front, and looked at it, and his eyebrows went up and stayed up. He turned it sideways. He turned it the other way. He looked over his glasses at the back of the room, where Lee was sitting with his chin on his hand looking at the rain with the face of a man who'd never seen a piece of paper in his life." },
    { n: "Then he read out, in a clear flat voice, the only part he could read, which was the bottom line." },
    { n: "*Lunch. The corner. Bring nothing, I have two.*" },
    { n: "3-F lost its mind." },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', soft: true },
    { s: 'junpei', f: 'happy', t: "*'I have two.'* Two {^WHAT^}, man? Two WHAT? He wouldn't give it back, that's the evidence, that's going in the book, that's like a whole page in the book—" },
    { s: 'yukari', f: 'neutral', t: "He gave it back at the end of the lesson. He was very nice about it. He said *we've all been young*, and looked at Haechan, and then said *some of us more recently than others*." },
    { s: 'minji', f: 'happy', t: "The whole class went *ooooh*. I didn't film it. I wanted to. I was *physically* holding my own hand." },
    { s: 'hanni', f: 'neutral', t: "The English was the funny part. Nobody else could read it. He counted *nine*. I counted eleven." },
    { n: "Haechan was sitting on the windowsill behind his own desk with his legs crossed at the ankle and two melon breads in a paper bag on his knee, the rain behind him, looking extremely calm, the way a cat looks calm on the far side of a broken vase." },
    { s: 'haechan', f: 'neutral', t: "In my defense it was raining. You can't take the roof when it's raining. I had to tell her the corner was canceled. Very important logistics." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'junpei', f: 'surprised', t: "The *corner*? There's a *corner*?" },
    { s: 'haechan', f: 'neutral', t: "There's no corner. I don't know what you're talking about. Eat your rice." },
    { n: "He held out one of the melon breads to her across the desk, over Junpei's head, without getting down off the sill. The note was back in her shirt pocket. She could feel the folded corner of it through the cotton, sharp, a small hard thing against her ribs." },
    { choose: [
      { t: "(Keep the note. Put it somewhere safe.)", flag: 'eqx-hs-note-kept', then: [
        { n: "Later, at home, she put it in the back of her enrollment folder, behind the form with the heavy hand on it, and looked at the two sheets together for a while, the one that had made her a place, and the one that said *I have two*, and only one of them was in a handwriting she trusted." }
      ] },
      { t: "(Fold it smaller and drop it in his shirt pocket.)", flag: 'eqx-hs-note-binned', then: [
        { n: "She took it out and folded it again, once, smaller, and reached up and dropped it into his breast pocket, in with the receipt. He felt it go in. He put his hand flat over the pocket, for a second, like a man checking his wallet, and his face did nothing, very carefully." }
      ] },
      { t: "Nine or eleven?", then: [
        { s: 'haechan', f: 'neutral', t: "Nine. Hanni counted 'silk' twice in one sentence. She's always been a generous counter." },
        { s: 'hanni', f: 'neutral', t: "I counted what he *said*." }
      ] }
    ] },
    datingHc([
      { n: "When the others went to wash their lunch boxes he slid down off the sill and stood beside her at the window, close, his arm against hers, both of them looking at the rain, and said under it, in Korean, the line in Hangul from the note, the rain one, the one nobody else could read, which wasn't about the rain at all." }
    ])
  ] },

  // ── 6/22 · one umbrella ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-umbrella', date: '6/22', slot: 'after', consumes: true, title: 'one umbrella', place: 'Gekkoukan High · Entrance Hall', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'school-entryhallway', music: 'rain' },
    { n: "It had rained for nine days. The shoe lockers in the entrance hall smelled of wet canvas and floor wax and two hundred umbrellas dripping into the stand by the door, and the stand was the one place in the school with a crime rate.", sfx: 'drip' },
    { n: "Solar's was gone. She'd known it would be. She stood looking at the gap where it had been, and then at the rain coming down past the open doors in long gray ropes, bouncing off the steps, and Haechan came up behind her with his outdoor shoes in one hand and a black umbrella in the other." },
    { s: 'solar', f: 'neutral', t: "That's mine." },
    { s: 'haechan', f: 'neutral', t: "It was yours. Then it was at the dorm. Then it was mine. Then I brought it here. It's had a big week." },
    { s: 'haechan', f: 'smirk', t: "I've been stealing your umbrellas from you so I can lend them back to you. It's a very complicated system. Don't look at it too hard." },
    { n: "He put it up in the doorway, and it was too small for two, the way every umbrella is, and they went down the steps under it with her shoulder against his arm and the rain drumming on the black cloth an inch over their heads, loud, close, private, like being in a tent.", sfx: 'cloth' },
    { n: "The quickest way to the gate was across the courtyard." },
    { place: 'Gekkoukan High · Courtyard', time: 'After School', bg: 'eqx-courtyard-well-evening', soft: true },
    // CG: eqx-hs-one-umbrella (44E): Haechan and Solar under one small black umbrella in the empty rainy courtyard, the lidded stone well beside them, his fist in the back of her shirt.
    { cg: 'eqx-hs-one-umbrella' },
    { n: "The courtyard was empty in the rain. The bench and the vending machine were gone from where they'd always been; the ring of stone sat in the middle of the paving with its folding sign, and somebody had put a plank lid over it since May, and the rope coiled on its lip was dark with wet." },
    { n: "The rain fell on everything. It fell on the paving and ran in the joins. It fell on the plank lid and drummed there. It fell on the sign and ran off it in a sheet." },
    { n: "It didn't fall on the gap. There was a gap at the edge of the lid, a hand's width, where the planks didn't meet the stone, and the rain was coming down into it as hard as it came down everywhere, she could see it go in, and there was no sound at all from inside. Not a drip. Not the hollow ringing of water hitting water at the bottom of a shaft. Just the rain going in, and in, and nothing coming back." },
    { n: "Haechan had stopped. The umbrella tilted, and the rain came in on her side, and he didn't notice." },
    { s: 'haechan', f: 'serious', t: "...{_It's not filling up_}." },
    { s: 'solar', f: 'neutral', t: "No." },
    { s: 'haechan', f: 'serious', t: "Nine days. The whole town's flooding. The drains on the strip are coming up. And that's {!not filling up!}." },
    { n: "He was holding the umbrella in his left hand. With his right, she realized, he'd taken hold of the back of her shirt, a fistful of it, between her shoulder blades, the way you'd hold a child back from a road. She didn't think he knew he'd done it." },
    { cg: null },
    { choose: [
      { t: "(Take the umbrella and walk him past it.)", flag: 'eqx-hs-umbrella-held', then: [
        { n: "She took the umbrella out of his hand, and held it over both of them, straight, and walked, and after a step he let go of her shirt and came, and they went round the well the long way, along the wall, the way the first-years did, not looking at it, and out through the side gate onto the road." }
      ] },
      { t: "Hyuck. You're holding my shirt.", then: [
        { n: "He looked down at his own hand, and let go, and flexed his fingers, and put the hand in his pocket as if it were somebody else's." },
        { s: 'haechan', f: 'neutral', t: "...Habit. Sorry. It's a bad habit from a wet country." }
      ] },
      { t: "(Stand there with him and listen to it not filling.)", then: [
        { n: "They stood there under the umbrella, the two of them, and listened to the well not fill, and it went on not filling, and the rain went on, and after a long time he said, very low, *okay*, which meant *enough*, and they went." }
      ] }
    ] },
    { place: 'Iwatodai · The Hill', time: 'After School', bg: 'iwatodai-strip-rain', soft: true },
    { n: "On the hill the gutters were running like rivers and the bus that came past threw a sheet of water up over the pavement, and he stepped between her and it without breaking stride, and took the whole of it down his left side, and swore, in two languages, at length." },
    datingHc([
      { n: "At the bottom of the hill, under the overhang of the konbini, he shook the water out of his hair like a dog and she laughed at him and he kissed her, there, with the umbrella still up over both of them and dripping down the back of her neck, quickly, the way you'd check something was still where you'd left it. Then he bought two hot cans from the machine and handed her one, and she held it till it was warm, and gave it back.", sfx: 'can' }
    ], [
      { n: "At the bottom of the hill, under the overhang of the konbini, he bought two hot cans from the machine and handed her one, and she held it till it was warm, and gave it back, and he drank it, dripping, and didn't say anything about the courtyard all the way home.", sfx: 'can' }
    ]),
    { n: "In the dorm kitchen, on the calendar by the fridge, somebody had drawn a small red circle round Thursday, two days off, and written nothing in it. It was his pen. She knew his pen. He walked past the calendar on his way up to change and didn't look at it, very carefully, the way you don't look at a present you've hidden badly." }
  ] },

  // ── 7/9 · summer uniform ────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-heat', date: '7/9', slot: 'lunch', consumes: true, title: 'summer uniform', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', yunjin: 'Yunjin', hyein: 'Hyein', fuuka: 'Fuuka', junpei: 'Junpei' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: SCHOOL },
    { n: "Finals were on Monday and it was thirty-one degrees in 3-F, and the school had been in summer uniform since the first of June, and Haechan was still taking it personally." },
    { n: "Without the blazer there was nothing to hide in. Just the short-sleeved white shirt, which every boy in the school wore and which on every boy in the school looked like a short-sleeved white shirt, and on him, with his forearms and the plasters on his palms long gone and the little gold pin moved onto the shirt pocket, looked like a substitute teacher who'd lost a bet. He'd spent a month walking down corridors with first-years bowing to him. A girl from 2-C had asked him which subject he taught. He'd said *P.E.*, flatly, and she'd believed him, and he'd let her." },
    { n: "Today he was sitting at Fuuka's desk with the history book open and three colors of sticky notes, and Fuuka was quizzing him on dates in her soft clear voice, and he was answering, mostly right, in the dull mutter of a man doing penance." },
    { s: 'fuuka', f: 'happy', t: "The Meiji Restoration." },
    { s: 'haechan', f: 'neutral', t: "Eighteen sixty-eight. Everything changed. Nobody asked the guy who was used to how it was before. Classic." },
    { s: 'fuuka', f: 'neutral', t: "...That's not on the test, the last part." },
    { s: 'haechan', f: 'neutral', t: "It's on mine." },
    { n: "Hyein was fanning herself with a clear file on the desk behind them, her bangs stuck to her forehead, and Junpei was lying with his face on the cool of the window glass and moaning softly about a world without air-conditioning, and that was when the door slid open and Yunjin put her head round it.", sfx: 'door-open' },
    { n: "Yunjin was in another class, down the hall, with the boarding-house girls since the end of June; she'd taken to the uniform like a coat she'd stolen off somebody's chair, the sleeves of her summer shirt rolled to the shoulder, her skirt the length of a dare, and the third-year floor had learned in about four days to get out of her way in the corridor. She looked round 3-F as if she were pricing it." }, // Dec 13 2026 (review) (Yunjin came through on 4/6, not with the girls on 6/26)
    { s: 'yunjin', f: 'neutral', t: "Sol. Lunch. There's a fan in our room that works. I'm stealing you." },
    { n: "Haechan didn't look up from the history book. He turned a page." },
    { s: 'haechan', f: 'neutral', t: "She's busy. She's quizzing me." },
    { s: 'yunjin', f: 'neutral', t: "Fuuka's quizzing you. I can see Fuuka. Fuuka's doing great." },
    { s: 'haechan', f: 'neutral', t: "Moral support. It's a big job." },
    { n: "Yunjin came all the way in. She leaned on Fuuka's desk with both hands, on his side, and looked down at him, and he looked up at her, and it was the look of two people who had both stood at the edge of the same well on the same night in April and had never once discussed it." },
    { s: 'yunjin', f: 'neutral', t: "You're at her desk at lunch, you're on her left all the way down the hill, you're behind her in every class. I've *seen* the seating plan. You've got her {_all day_}, Lee." },
    { s: 'haechan', f: 'neutral', t: "That's the idea." },
    { s: 'yunjin', f: 'neutral', t: "...Yeah. {|}I figured." },
    { n: "She said it without any edge in it at all, which was worse, or better; and for a second the room got very quiet, Hyein's file stopped fanning, and Solar saw the two of them understand each other perfectly and not like it." },
    { choose: [
      { t: "(Go with Yunjin. Squeeze his shoulder on the way.)", then: [
        { n: "She got up, and on her way past she put her hand on his shoulder and squeezed, once, through the thin summer cotton, and felt him lean, a quarter of an inch, into it. Yunjin saw. Yunjin hooked an arm through Solar's and steered her out, and said in the corridor, not looking at her, *he's all right*, as if it cost her a coin." }
      ] },
      { t: "Bring the fan here.", then: [
        { s: 'yunjin', f: 'neutral', t: "...Bring the fan *here*." },
        { n: "She went. She came back four minutes later carrying a pedestal fan from somebody else's classroom by its neck like a goose, trailing its plug, with an outraged boy behind her, and set it up between Fuuka's desk and the window and switched it on, and sat on Solar's desk with her back to Haechan in the stream of air, and the whole row sighed.", sfx: 'switch' },
        { s: 'haechan', f: 'neutral', t: "...Okay. That's a good fan." },
        { s: 'yunjin', f: 'neutral', t: "I know." }
      ] },
      { t: "He's got finals. I'm on his side.", then: [
        { s: 'yunjin', f: 'neutral', t: "You're always on his side. You're on his *left side*. It's a whole thing. Everybody's noticed." },
        { n: "She tipped two fingers off her brow at Solar like a salute and went, and Haechan went back to the Meiji Restoration with his ears red to the tips, and Fuuka very kindly asked him the date of something easy." }
      ] }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "Under the desks, where nobody could see, his knee found hers and stayed there the whole of fifth period, warm through two layers of summer cotton, and every time the teacher turned to the board his thumb drew one slow line along the outside of her leg just above the knee, and back, and she didn't take in a single word about the Meiji Restoration." } ]),
    { n: "After, when the fan or the corridor or the history book had been dealt with, Fuuka closed the book over her finger and said quietly, to nobody, that the strips at the shrine had all come back with the same word on them on Thursday morning, every one, and that she could still hear the bamboo rustling if she listened for it, in the red, even here. Nobody at the desk said what the word was. Haechan put a sticky note in the book over 1868, a yellow one, and wrote nothing on it." }
  ] },

  // ── 7/20 · the closing ceremony ─────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-closing', date: '7/20', slot: 'after', consumes: true, title: 'forty-two days', place: 'Gekkoukan High · Front Gate', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', hanni: 'Hanni', minji: 'Minji' },
    scene: [
    { bg: 'gekkoukanhigh-summer', music: 'joy' },
    { n: "The closing ceremony was forty minutes in the gym with every fan on and the principal talking about self-discipline in the summer months while three hundred students in white shirts sweated quietly into their folding chairs, and then it was over, and it was summer, and the whole school went down the hill at once like a cork coming out." },
    { n: "Haechan was at the gatepost, of course. He'd taken his tie off before the principal had finished the second sentence and had it round his wrist, Hyein-style, and his shirt untucked, and his bag over his shoulder with the strap twisted, and he looked like what he was: a man let out of a building he'd chosen to be locked in." },
    { s: 'junpei', f: 'happy', t: "*SUMMER.* Forty-two days! Forty-two days of no school, man, do you know what that means? Do you know what I'm going to do with forty-two days?" },
    { s: 'hanni', f: 'neutral', t: "Homework. You're going to do homework. There's a list. It's two pages." },
    { s: 'junpei', f: 'sad', t: "...Don't do that, Hanni. Don't bring the list into this." },
    { n: "Minji had the camera out, finally, legally, the gate behind them and the hill below, and was walking backward down it ahead of the rest of them, filming them coming, Junpei with his arms flung up and Hanni folding the list very small and Solar in the middle, and Haechan at her left, a step behind, as always, squinting in the sun." },
    { s: 'minji', f: 'happy', t: "Last day of term. Third years. Say something you'll be embarrassed about later." },
    { s: 'junpei', f: 'happy', t: "{^I'M GOING TO BE A BEACH GOD.^}" },
    { s: 'hanni', f: 'neutral', t: "I'm going to sleep until eleven every day and nobody's going to stop me." },
    { n: "The lens came round to Haechan. He looked at it. He'd always been better at being looked at than he pretended, Solar thought; he just did it like he resented the light." },
    { s: 'haechan', f: 'neutral', t: "Forty-two days with no gate to stand at. I don't know what to do with my hands." },
    { s: 'minji', f: 'neutral', t: "...That's not embarrassing. That's just sad. Do another one." },
    { s: 'haechan', f: 'smirk', t: "I passed history. Thirty-second. I went *down one* because Fuuka's too good a teacher and Junpei went up and I didn't want to hurt his feelings." },
    { s: 'junpei', f: 'surprised', t: "You did NOT—" },
    { choose: [
      { t: "You can stand at the dorm gate. Same thing.", then: [
        { s: 'haechan', f: 'neutral', t: "It's not the same thing. The dorm gate's got a dog." },
        { s: 'haechan', f: 'neutral', t: "...Yeah. Okay. I'll stand at the dog gate." }
      ] },
      { t: "(Take the camera and turn it on Minji.)", then: [
        { n: "She took the camera out of Minji's hands, gently, and turned it round, and Minji's face did three things in a second, alarm, then indignation, then something softer that didn't have a name, and she put both hands over the lens and laughed, and somewhere on that tape, forever, there was a frame of Minji being looked at instead of looking." }
      ] },
      { t: "(Say something embarrassing.)", then: [
        { n: "Minji pointed the lens at her. She looked straight into it, the way she'd looked into a hundred lenses in another life, and opened her mouth to do her camera smile, the one that came by itself, and then didn't." },
        { s: 'solar', f: 'neutral', t: "I'm going to miss school." },
        { n: "Junpei made a noise like a man shot. Hanni stopped walking. Haechan didn't say anything, but he came up from a step behind to beside her, and stayed there all the way to the station." }
      ] }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "In the crush at the shoe lockers, with the whole school going home round them, he pulled her round the end of the last row by two fingers hooked in her belt loop and kissed her like it was the last day of something, which it was, slow, the heat thick in the entrance hall and her back against the cool metal of the lockers, until somebody's locker banged shut one row over and they both jumped, and he laughed into her hair.", sfx: 'slam' } ]),
    { n: "At the bottom of the hill she looked back once. The school was white in the sun, and the clock said ten past twelve, and over the wall, from the courtyard where nobody went anymore, a thin cold smell came down the hill against the heat, like a cellar door left open. Haechan had looked back too. They didn't say anything. {|}It was summer." }
  ] },

  // ── 9/3 · two lunches ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-lunchboxes', date: '9/3', slot: 'lunch', consumes: true, title: 'two cloths', place: 'Gekkoukan High · Rooftop', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'rooftop-day', music: 'tender' },
    { n: "Taejoon had been at the bottom of the hill at twenty to eight, in his shirtsleeves, with his back very straight, holding two bundles wrapped in cloth and knotted at the top, the way lunches are wrapped in a house where somebody still wraps lunches. He hadn't said anything. He'd held one out to Haechan and one out to Solar, the blue to him, the green to her, and when they'd taken them he'd nodded, once, and turned round, and walked back up the river road toward the boarding house, and that had been the whole conversation." },
    { n: "Now they were in the corner behind the water tank with the bundles on their knees. September had come in hot and white, and the concrete was too warm to sit on and they sat on it anyway." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-fireworks-haechan', then: [
      { n: "He'd brought two cans of barley tea up as well, cold from the machine on the landing, and put one down by her knee without saying anything, the way he'd put one in her hand on the step in August just before the first rocket went up over the bay. Neither of them said Fifth Avenue. It sat between them anyway, like a third can.", sfx: 'can' }
    ] },
    { s: 'haechan', f: 'neutral', t: "She got up at five for this. I heard Appa say so on the phone to Mr. Kim. Mr. Kim said Mrs. Kim was jealous. Then Appa hung up on him." },
    { n: "He untied his. She untied hers. The knots were the same knot, tight and neat, a knot from a kitchen in another city. Inside: rice, shaped; the egg rolled thin and cut on the slant; spinach with sesame; three little fish fried crisp; and in the corner of each box, folded into a twist of wax paper, two pieces of something sweet.", sfx: 'cloth' },
    { n: "They were identical. Every piece. The same number of fish. The egg cut the same width. Somebody had stood at a counter at five in the morning in the Oka boarding house and made two of everything, exactly, so that neither of the two children she'd ended up with in this world could say the other one got more." },
    { s: 'haechan', f: 'neutral', t: "Two the same. So nobody can say anybody got more. That's a mother thing. That's a very specific mother thing." },
    { s: 'haechan', f: 'sad', t: "...She handed me the blue one first. {|}Did you see. Appa handed it. She'd have told him which." },
    { n: "He looked at the box for a long time without eating, the way he'd looked at a rice ball in August in front of her father, as if it weighed a great deal more than it did." },
    { choose: [
      { t: "Eat. She'll ask.", then: [
        { s: 'haechan', f: 'neutral', t: "She'll ask *you*. She'll ask you if I ate. She won't ask me. That's how she does it." },
        { s: 'solar', f: 'neutral', t: "I'll tell her you ate everything." },
        { s: 'haechan', f: 'neutral', t: "Then I have to eat everything. You can't lie to her. She can tell. It's in the eyebrows." },
        { n: "He ate everything. He ate it slowly, in order, the way you eat something you know you'll want to remember the order of later." }
      ] },
      { t: "(Trade him your egg for his. They're the same.)", flag: 'eqx-hs-box-traded', then: [
        { n: "She took a slice of egg out of her box and put it in his, and took a slice out of his and put it in hers. It was the same egg. He watched her do it, and something went across his face and stayed there." },
        { s: 'haechan', f: 'neutral', t: "...That's the stupidest thing I've ever seen anybody do." },
        { n: "He did it back. A fish. Then she did. A piece of the sweet. By the time they'd finished, every single thing in both boxes had been in the other one, and they were still exactly the same, and he was laughing, silently, with his forehead on his knees." }
      ] },
      { t: "(Fold the cloths when you're done. Take both home.)", then: [
        { n: "When they'd eaten she shook out the two cloths and folded them, the blue and the green, into small neat squares, and he watched her do it the way she'd been taught to do it in a house on a hill over the harbor, and didn't say he'd seen that fold before. He took the blue back off her." }
      ] }
    ] },
    { n: "When they stood up he folded the blue cloth into a small square and put it in his shirt pocket, with the receipt, and patted it once through the cotton, the way you check for keys." },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "In the corner out of the wind he lay back on the warm concrete with his head in her lap and his eyes shut, and she ran her fingers through his hair, and he caught her wrist without opening his eyes and kissed the inside of it, then the heel of her hand, then each fingertip, slowly, one at a time, as if he were counting them again. Ten. The bell went. He didn't get up for two more minutes.", sfx: 'bell' } ]),
    { n: "Down in the courtyard the plank lid was warm in the sun, and the third years who'd come back from the summer didn't walk round the well anymore. They didn't seem to see it at all. Haechan finished the last sweet and screwed up the wax paper and looked at the gate. It was three weeks to the {!equinox!}. Neither of them had said so." }
  ] },

  // ── 9/14 · the chalk hills ──────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-hills', date: '9/14', slot: 'lunch', consumes: true, title: 'how many hills', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', fuuka: 'Fuuka', aigis: 'Aigis' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'mystery' },
    { n: "He didn't go up to the roof. That was the first thing." },
    { n: "The bell went and the class broke for lunch and he stayed in his seat behind her with his elbows on the desk and his chin on his fists, looking past her head at the blackboard.", sfx: 'bell' },
    { n: "Mr. Edogawa had drawn hills there that morning, in Health, a row of soft humped chalk hills going away across the board from left to right, and at the far right end, a tree, and beside the tree a circle, and hadn't rubbed any of it out when he left." },
    { n: "Nobody had rubbed it out. The pair on cleaning duty had looked at it and wiped round it." },
    { s: 'haechan', f: 'neutral', t: "{_There's one missing_}." },
    { n: "Solar turned round in her chair. Fuuka, two rows over, looked up from her lunch box. Aigis, by the door, turned her head with the small precise motion she used when she'd decided something was a conversation." },
    { s: 'haechan', f: 'neutral', t: "In the version I got. My grandmother's. There's a hill before the first one. A little one. Nobody counts it, because nothing happens on it. The mother walks over it on her way *out*. In the morning. With the empty basket." },
    { s: 'haechan', f: 'neutral', t: "She'd always say, that's the one that matters. That's the one where she could've {_stayed home_}." },
    { s: 'fuuka', f: 'sad', t: "...He said that today. Mr. Edogawa. He said 'on every hill', and then he went back and tapped the board, here, before the first one, at nothing. Twice. And then he didn't say why." },
    { s: 'aigis', f: 'neutral', t: "He tapped the board at a point eleven centimeters to the left of the first hill. I noted it. I did not know what it meant." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Haechan looked at the place. There was a small smudge on the black, two chalky dots, where a fingertip had touched." },
    { n: "Solar knew the tale. She knew it in three voices, from three mothers, at three bedsides: one in English with the Korean names left in, one low with the light off, one off a picture book with the tiger's voice done so well it had made her cry." },
    { n: "She knew all the hills. She'd never once heard of a hill before the first." },
    { choose: [
      { t: "Your grandmother's version. Which side?", then: [
        { s: 'haechan', f: 'neutral', t: "...Both. That's the weird part. Both of me had a grandmother. Both of them told it with the little hill." },
        { s: 'haechan', f: 'neutral', t: "Different grandmothers. Same hill. I never put that together till right now." }
      ] },
      { t: "(Go up and draw the little hill.)", then: [
        { n: "She got up and went to the board and took a stub of chalk out of the tray, and drew it, where the smudge was: a small low hill, hardly a bump. It looked like nothing.", sfx: 'scratch' },
        { n: "Behind her the room had gone quiet enough to hear the chalk. Then she put it back and saw that her fingers had {!flour!} on them, pale and fine, and that it wasn't chalk, and that the tray was full of it." },
        { n: "She wiped her hand on her skirt. When she turned round, Haechan was standing, and had been about to come up, and stopped himself." }
      ] },
      { t: "Don't. Not at lunch.", then: [
        { n: "He looked at her. Then he nodded, once, and got up and pushed his chair in." },
        { s: 'haechan', f: 'neutral', t: "Roof. Come on. It's still summer up there." }
      ] }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    { n: "They went up eventually. On the way out of 3-F he stopped at the board, in the doorway, and looked at the row of hills one more time, and counted them under his breath, like a man counting steps in the dark." },
    { s: 'haechan', f: 'neutral', t: "{.Hana. Dul. Set.}." },
    { n: "She heard him get to the end. She heard him start again, from before the beginning." },
    datingHc([ { n: "On the roof he backed her into the corner out of the wind and kissed her hard, like he needed something to hold that wasn't chalk, both hands on her face, and she took two fistfuls of his shirt and let him, until he slowed, and breathed, and rested his forehead against hers and stayed there." } ]),
    { n: "They didn't talk about it in the corner. He ate with his back against the tank and his eyes on the gate, and every so often his lips moved." }
  ] },

  // ── 9/30 · the gate, after ──────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-after-shoes', date: '9/30', slot: 'after', consumes: true, title: 'the gate, after', place: 'Gekkoukan High · Front Gate', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', hanni: 'Hanni' },
    scene: [
    { bg: 'gekkoukanhigh-autumn', music: 'badfeeling' },
    { n: "He'd come to school the day after. Nobody had thought he would. Mitsuru had said, in the dorm kitchen at six in the morning on the twenty-fourth, with her coat still on from the bridge, that nobody in the household would be expected anywhere for a week." },
    { n: "At a quarter to eight Haechan had come down the stairs in his uniform with his tie done and his face like a closed door and walked to the gate with Solar, at her left, a step behind, and sat down behind her, and stayed." },
    { n: "Every day since. He didn't sleep in classics anymore. He didn't sleep anywhere that she could tell. He sat with his back straight and his eyes on the window and the gate and the hill." },
    { n: "When the bell went at the end of the day he was out of the room before the teacher had put the chalk down, and at the gatepost, and then not walking home with her. Walking her home. There was a difference now, and the whole class could see it.", sfx: 'bell' },
    { n: "Today Hanni came out with them. Hanni had stopped joking at lunch; she organized instead, rotas, lists, who was at the boarding house tonight with the fathers, who was bringing what, and she had a clipboard under her arm on the hill like a nurse on a ward." },
    { s: 'hanni', f: 'neutral', t: "You're on the fathers tonight, Hyuck. Seven till ten. Mr. Kim's doing the dishes again and he won't let anyone dry. Taejoon-ssi's on the stairs." },
    { s: 'haechan', f: 'neutral', t: "I know where he is. He's always on the stairs." },
    { s: 'hanni', f: 'neutral', t: "I know you know. I'm writing it down so somebody else knows." },
    { n: "She wrote it down. Then she looked at the two of them, at Solar, at him at Solar's left, and her mouth went thin, and she touched Solar's arm, once, and went ahead down the hill toward the station alone with her clipboard.", sfx: 'scratch' },
    { n: "At the corner by the konbini he stopped. The man behind the counter didn't lift his hand today." },
    { n: "He looked at Haechan through the glass, and then down, the way people did in Iwatodai now, a week after {_three pairs of shoes_} had been found on Moonlight Bridge in a neat row facing home and the Group had said it was a matter under investigation." },
    { s: 'haechan', f: 'serious', t: "She made us lunch. Four weeks ago. {.Two cloths.}." },
    { s: 'haechan', f: 'serious', t: "I keep thinking I should've walked them home. I wasn't asked. Nobody asked me. {|}I just should have." },
    { choose: [
      { t: "You were with me. You were where you said you'd be.", then: [
        { s: 'haechan', f: 'sad', t: "Yeah. I was. That's the thing. I picked the one I always pick." },
        { s: 'haechan', f: 'neutral', t: "I'd pick it again. I hate that I'd pick it again. Both are true. Walk." }
      ] },
      { t: "(Take the blue cloth out of his pocket. Hold it.)", then: [
        { n: "She knew where it was. She put two fingers in his shirt pocket, over his heart, and found it, folded square, behind the receipt, and took it out and held it in both hands in the street." },
        { n: "He didn't stop her. He looked at it in her hands for a long time, and the traffic went past, and a train went over the bridge." },
        { n: "Then he took it back, and folded it smaller, and put it away, and his hand was shaking, a little, and he put that in his pocket too." }
      ] },
      { t: "(Walk him to the boarding house first.)", then: [
        { n: "She didn't go home. She turned down the river road instead, toward the boarding house." },
        { s: 'haechan', f: 'serious', t: "Sol." },
        { n: "She kept walking. After a second he came, and they went the long way down by the water, to where a man sat on the seventh stair inside an open door with his hands on his knees." },
        { s: 'haechan', f: 'neutral', t: "...This isn't walking you home. I want that on the record. This is the opposite of walking you home." },
        { s: 'solar', f: 'neutral', t: "It's on the record." },
        { n: "She left him there, on the stair below, and walked home on her own in the last of the light, and didn't look back, which was the hardest part." }
      ] }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "At the gate he took her hand where everyone leaving could see, and didn't let go of it all the way down the hill, and at the bottom, in the shade of the wall, he pulled her in by it and kissed her once, slow, in front of half the third year, and then walked on as if nothing had happened with his ears on fire." } ]),
    { n: "That night, Hanni's rota had Haechan down for the fathers from seven till ten. In the margin, in a different pen, somebody had added *and the gate, 3:30, every day*, and drawn a box round it, and nobody ever owned up to it." }
  ] },

  // ── 10/13 · the relay ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-relay', date: '10/13', slot: 'lunch', consumes: true, title: 'third leg', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', aigis: 'Aigis', yukari: 'Yukari', hyein: 'Hyein', minji: 'Minji' },
    scene: [
    { bg: 'gekkoukanhigh-autumn', music: SCHOOL },
    { n: "The P.E. teacher had decided that what the third years needed, two days after Sports Day and with nobody having slept properly since September, was a relay." },
    { n: "Class against class, four legs, on the track behind the gym in a cold bright wind, and 3-F had picked its team in the changing rooms by the oldest method there is, which was Junpei pointing." },
    { n: "Aigis anchored. That had never been in question. Yukari ran first, all elbows and grim intent. Junpei ran second, because he'd pointed at himself." },
    { n: "And for the third leg Junpei had pointed at the back of the room, at Lee, who'd been leaning on the wall in his track suit with his arms folded looking like a coach who's been asked to play." },
    { place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime', bg: 'gekkoukan-classroom-day', soft: true },
    { s: 'junpei', f: 'happy', t: "Did you SEE him? Did you see his *face*? He took the baton off me and I swear to God his face went like— like a guy in a war movie who's been told the bridge is out—" },
    { s: 'yukari', f: 'neutral', t: "He passed two people. In fifty meters. One of them was on the track team." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'hyein', f: 'happy', t: "He was *so* serious. Oppa doesn't run serious. Oppa runs like he's late for something he doesn't want to go to. That was a different guy." },
    { n: "That was true. Solar had been at the bend, where the third leg went into the handover, and she'd seen it: the moment he'd got the baton and something in him had stopped being a boy in a P.E. class and become someone running toward something, low and fast and silent, with his eyes not on the track but on Aigis at the far end, standing ready with her hand back, as if Aigis were a door that was going to close." },
    { n: "3-F had won by a body length. The P.E. teacher had blown his whistle and then looked at the stopwatch and then at Lee and then at the stopwatch, and said nothing, and written something down." },
    { s: 'aigis', f: 'neutral', t: "Haechan-san's handover was eleven hundredths of a second faster than the class record. He did not slow down at the zone. He put the baton into my hand as though I were going to drop it." },
    { s: 'aigis', f: 'neutral', t: "I do not drop things." },
    { s: 'haechan', f: 'neutral', t: "I know you don't. I wasn't thinking about you." },
    { n: "He was sitting on his desk with his track jacket still on and a bottle of water, drinking it slowly, and he wasn't laughing with the rest of them. He'd run himself out. He looked, Solar thought, like he did after the Well. Like a man coming back up a rope." },
    { s: 'minji', f: 'neutral', t: "I filmed it. From the stands. When you came round the bend you looked at the stands, not the finish. Right at the stands. Right at—" },
    { n: "Minji stopped, and looked at Solar, and closed her mouth, and put the camera down on the desk lens-first, very gently, like a glass she'd just realized was full.", sfx: 'set-down' },
    { choose: [
      { t: "You looked at me on the bend.", then: [
        { s: 'haechan', f: 'neutral', t: "I always know where you are. It's not a choice. It's like knowing where your hand is." },
        { s: 'haechan', f: 'flustered', t: "...That's a very normal thing to say in a classroom. Everybody forget it." }
      ] },
      { t: "Who were you running at?", then: [
        { n: "He didn't answer for a while. He turned the bottle round in his hands, and when he did answer it was low, under the noise of the room." },
        { s: 'haechan', f: 'serious', t: "For about forty meters there, on the straight, it wasn't a track. Wind in my ears, gym wall going past. It was a hallway. Long. A door at the end." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'haechan', f: 'serious', t: "And I knew, like you know things in a dream, that if I didn't get there before it shut, somebody on the other side would be {_gone_}." },
        { s: 'haechan', f: 'neutral', t: "Then it was Aigis. Holding her hand out. Which was nice. It was a nice surprise." }
      ] },
      { t: "(Steal his water.)", then: [
        { n: "She took the bottle off him and drank from it. He let her. Junpei made a noise and wrote something in his notebook, and Hyein leaned over and read it and shrieked, and the room came back to noise, and Haechan, finally, laughed." }
      ] }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "Later, in the empty PE storeroom, where he'd gone to put the bibs back and she'd gone to make sure he did, he caught her round the waist and lifted her onto the vaulting box and kissed her with his hair still damp from the run and his heart still going from it. The door had no lock. Somebody's footsteps went past it twice. They didn't stop either time.", sfx: 'steps-wood' } ]),
    { n: "In ten days it would be the full moon again, and three men at the boarding house had stopped asking what it would be like and started asking {!what time!}, and nobody at lunch in 3-F said so." },
    { n: "The baton was still on Junpei's desk. He'd kept it. He'd said it was a trophy. It sat there all afternoon, a little white stick, and every so often Solar saw Haechan look at it like it was something he'd been given to hold." }
  ] },

  // ── 10/29 · the stall ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-griddle', date: '10/29', slot: 'lunch', consumes: true, title: 'more cabbage', place: 'Gekkoukan High · Courtyard', time: 'Culture Festival',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', shinjiro: 'Shinjiro', hanni: 'Hanni' },
    scene: [
    { bg: 'gekkoukan-culture-festival', music: SCHOOL },
    { n: "The first day of the culture festival, and the lunch rush at 3-F's yakisoba stall came at half past eleven and didn't stop." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Junpei was at the griddle. He'd been there since eight. He had the index card taped up beside it at eye level, the square careful handwriting dug into the card, *more cabbage than you think*, and he read it before every batch, out loud, under his breath, the way some people pray." },
      { n: "Haechan was cutting cabbage. He'd been cutting cabbage since eight too, at the folding table behind the griddle, in an apron somebody's mother had sent, with the knife from the dorm kitchen, fast and even, a pile of pale green ribbons growing at his elbow.", sfx: 'chop' },
      { n: "Every time the pile got low Junpei said *more* without looking and Haechan said *yeah* without looking and cut more." },
      { n: "They hadn't talked about it. They'd just ended up there, the two of them, at eight in the morning, one at the griddle and one at the board, doing it the way the card said." },
      { s: 'junpei', f: 'neutral', t: "Is that enough cabbage? Is that more than I think?" },
      { s: 'haechan', f: 'neutral', t: "It's more than you think. It's more than anybody thinks. Put it on." },
      { s: 'junpei', f: 'sad', t: "...He'd say it's not enough." },
      { s: 'haechan', f: 'neutral', t: "He'd say it's not enough and then he'd eat three. Put it on, Junpei." },
      { n: "Junpei put it on. It hissed. He tasted it before he served it. He'd done that every batch since eight.", sfx: 'pot' }
    ], else: [
      { n: "Shinjiro was on the folding chair behind the griddle, with his shirt buttoned over the bandages and his coat over the back of the chair, running the whole stall without getting up, the way a man runs a kitchen from a stool when he's been told not to stand." },
      { n: "Junpei was doing the standing. Haechan was cutting cabbage, at the folding table, in an apron somebody's mother had sent, and Shinjiro was watching him do it with the expression of a man watching a crime." },
      { s: 'shinjiro', f: 'neutral', t: "...You're cutting it like it owes you money. Ribbons. Not confetti." },
      { s: 'haechan', f: 'neutral', t: "These are ribbons." },
      { s: 'shinjiro', f: 'neutral', t: "Those are *threats*. Give it here." },
      { n: "He didn't get up. He held out his hand for the knife, and Haechan, after a moment, gave it to him, handle first, and Shinjiro cut three heads of cabbage on his knee on a board balanced on the chair arm, slowly, perfectly, his mouth set against whatever it cost him to lean forward, and handed the knife back.", sfx: 'chop' },
      { s: 'shinjiro', f: 'neutral', t: "Like that. More than you think." },
      { s: 'haechan', f: 'neutral', t: "...Yeah. Okay. Like that." }
    ] },
    { n: "Solar was on the money box with Hanni, at the front, taking coins and giving change and handing plates over the counter to a queue that went back past the takoyaki stall and round the corner of the gym." },
    { n: "Half of the queue was other exchange students. The guesthouse lot had come as a block, and were working their way through 3-F's yakisoba with the dedication of people who had eaten in the same kitchen every night for six months and wanted, for one lunch, something that someone their own age had made." },
    { s: 'hanni', f: 'neutral', t: "Two hundred and forty plates. That's this morning. Junpei said we'd do eighty all day." },
    { s: 'solar', f: 'neutral', t: "Eighty was a guess." },
    { s: 'hanni', f: 'neutral', t: "Eighty was a prayer. I'm sending somebody for noodles." },
    { n: "Behind her, at the board, Haechan had stopped cutting for a second. He was looking past the stall, past the queue, at the middle of the courtyard, where the plank lid sat on its ring of stone with a festival banner tied round it like a ribbon on a present." },
    { n: "Nobody in the queue was looking at it. A girl from 2-B was leaning on the lid, actually leaning on it, with her plate, eating, talking to her friend, one hip against the planks." },
    { n: "Solar watched Haechan put the knife down very carefully on the board and wipe his hands on the apron and walk out from behind the stall, through the queue, across the courtyard, and say something to the girl, politely, with his hands in his apron pocket, and the girl looked at him, at the jaw and the shoulders and the little gold pin, and moved.", sfx: 'set-down' },
    { n: "He stood there by the well for a second with his back to it, like a man at a door. Then he came back and picked up the knife." },
    { choose: [
      { t: "What did you say to her?", then: [
        { s: 'haechan', f: 'neutral', t: "I said I was a teacher. I said it was wet paint." },
        { s: 'haechan', f: 'neutral', t: "...It's not wet paint. {.I just didn't want her standing on it.}." }
      ] },
      { t: "(Pass him a plate of yakisoba.)", then: [
        { n: "She took one off the counter and passed it back to him over the cash box. He looked at it. He ate it standing, at the board, in five mouthfuls, and gave her the plate back." },
        { s: 'haechan', f: 'neutral', t: "More cabbage." },
        { n: "With his mouth full. He went back to cutting." }
      ] }
    ] },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-hs-box-traded', then: [
      { n: "When the rush finally broke, at ten to one, he made two plates off the last of the griddle and put one in front of her on the money box, and before she could pick up her chopsticks he took a strand of noodle off hers and put it on his, and a strand off his and put it on hers, very seriously, without looking at her." },
      { n: "Hanni watched him do it and didn't ask. It was the same yakisoba. That had never been the point, in September either." }
    ] },
    // Dec 11 2026 (Kat): more heat with Haechan
    datingHc([ { n: "Behind the stall, between the gas bottles and the stacked cabbage crates, he kissed her with flour on his hands and left two white prints on her waist, one each side, and she had to wear them for the rest of the festival, and Hyein saw them and said nothing about it, loudly, all afternoon." } ]),
    { n: "At one o'clock Mitsuru's man on the gate came in and took the banner off the well. By two it was {!back!}." }
  ] },

  // ── 11/12 · asleep ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-asleep', date: '11/12', slot: 'lunch', consumes: true, title: 'four periods', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', hyein: 'Hyein', minji: 'Minji', yukari: 'Yukari' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "He'd been asleep since homeroom." },
    { n: "Not dozing. Gone. Head down on his folded arms on the desk behind hers, his face turned to the window, his blazer on, the collar up round his ears like a man asleep on a night bus." },
    { n: "He'd slept through the register, through math, through the classics teacher's poem, through English, where the young teacher with the clip had looked at him for a long second with something almost tender and then picked on Junpei instead." },
    { n: "Nobody had woken him. It had become a sort of rule in 3-F that nobody did, the way nobody rubbed out the hills on the board." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Everyone knew roughly why. Nobody knew exactly. The exchange students looked like this some mornings, a whole row of them, gray under the eyes, as if they'd all been up together doing something hard, and the class had decided it was jet lag or a cult or a very serious study group and stopped asking in October." },
    { n: "Solar knew exactly. Last week the Well had opened onto a garden at low tide, and onto rooms from home with nobody in them, and he'd gone down with her two nights out of three and spent the third on the dorm stairs till five in the morning, one step below a man who didn't sleep either." }, // Dec 13 2026 (review) (the fathers live at the dorm from 10/26)
    { n: "The lunch bell went. He didn't move.", sfx: 'bell' },
    { s: 'hyein', f: 'sad', t: "...Should we wake him? He's going to miss lunch. He's going to be so mad he missed lunch." },
    { s: 'minji', f: 'neutral', t: "He's going to be mad if we wake him. Pick a mad." },
    { s: 'yukari', f: 'neutral', t: "Hyein drew on him in second period. He didn't even move." },
    { n: "Hyein had. There was a tiny sun on the back of his right hand in blue ballpoint, rays and all, and next to it, smaller, slightly worse, a crescent moon. Hyein looked at it now with the guilt of an artist." },
    { s: 'hyein', f: 'sad', t: "It was supposed to be cute. Now it looks like a— like a thing. I don't know. I didn't think about it." },
    { n: "The others went. Hyein went last, looking back from the door. The room emptied out into the noise of the corridor, and then it was only the two of them and the radiator ticking under the window and the November light lying gray across his back.", sfx: 'tick' },
    { choose: [
      { t: "(Wake him. Gently.)", then: [
        { n: "She turned round in her chair and put her hand on the back of his head, in his hair, and left it there." },
        { n: "He came up out of it slowly, as if from deep water, and the first thing he did, before his eyes were properly open, was put his hand out across the desk and close it on her wrist." },
        { n: "Then he was awake, and looking at his own hand on her wrist, and at her, and he let go, not quickly." },
        { s: 'haechan', f: 'neutral', t: "...What period is it." },
        { s: 'solar', f: 'neutral', t: "Lunch." },
        { s: 'haechan', f: 'surprised', t: "{^*Lunch?*^} Which lunch? Today's lunch?", cutin: 'surprised' } // Dec 12 2026 (Kat): cut-in
      ] },
      { t: "(Let him sleep. Eat at your desk, facing him.)", then: [
        { n: "She turned her chair round and ate her lunch at his desk, facing him, quietly, a foot from his sleeping face, and watched the November light move across the back of his blazer and the little blue sun on his hand." },
        { n: "She hadn't watched him sleep since the dryer, last year, and she found she'd forgotten how young his face went." },
        { n: "He woke with ten minutes of lunch left, all at once, and saw her there, and didn't move for a long moment." },
        { s: 'haechan', f: 'neutral', t: "...You ate in front of me." },
        { n: "Hoarse. She pushed the half of her rice she'd saved across the desk to him." }
      ] }
    ] },
    { s: 'haechan', f: 'neutral', t: "I was on the stairs till five. He doesn't talk. He just— if I go up, he looks at the step I'm on. {|}So I stay." },
    { n: "He looked at the back of his hand, and turned it over, and saw the sun and the moon, and went very still." },
    { s: 'haechan', f: 'neutral', t: "...Who did this." },
    { s: 'solar', f: 'neutral', t: "Hyein. Second period. She says it was meant to be cute." },
    { s: 'haechan', f: 'neutral', t: "It is cute. That's the problem. Now I can't wash it off." },
    datingHc([
      { n: "He didn't wash it off. Later, on the roof stairs, out of sight of the corridor, he held his hand up next to her face like he was checking a color match, the sun beside her cheek." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'haechan', f: 'smirk', t: "Close enough." },
      { n: "He kissed her, slowly, a man not entirely awake yet, with the cold coming in under the propped door and the school going on two floors below them as if nothing at all was happening in it." }
    ], [
      { n: "He didn't wash it off. It was still there at dinner, faded to a ghost on his knuckles, and Taejoon looked at it across the dorm table and said nothing, and that night, Hanni said, he'd put a plaster over it, very carefully, as if it were a cut." }
    ])
  ] },

  // ── 11/25 · the desks ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-desk', date: '11/25', slot: 'after', consumes: true, title: 'by the door', place: 'Gekkoukan High · Classroom 3-F', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', hyein: 'Hyein', hanni: 'Hanni', aigis: 'Aigis' },
    scene: [
    { bg: 'gekkoukan-classroom-evening', music: 'badfeeling' },
    { n: "Thursday. The first full school day since the Tree. The mothers had come up out of the Well three nights ago, and nobody in 3-F knew there had been mothers, or a Well, or a tree." },
    { n: "The class only knew that the exchange students had been away on Monday and Wednesday, *family matters*, and that on Thursday they'd come back looking like people who'd been pulled out of a river." },
    { n: "Hyein had come back. That was the first thing Solar had looked for at the door that morning and the thing she kept looking at all day." },
    { n: "Hyein at her desk by the door with a cough she kept swallowing, a scarf on indoors, Hanni's cardigan over her blazer; Hanni two rows over turned half round in her chair so that she could see her, all day, through every lesson, like a pot kept in sight on a stove." },
    { ifFlag: 'dead.aigis', then: [
      { n: "Aigis's desk was by the door too. Somebody had put a glass milk bottle on it with three white chrysanthemums in it. Not anyone in the dorm. Somebody in 3-F, a girl who'd sat behind her in second year, who had been told only that Aigis wouldn't be coming back, and had done the thing you do." },
      { n: "Nobody had sat at it. Nobody had stood beside it, either, where Aigis had always stood in the mornings before homeroom, as upright as a coat stand, attending. The space was {_too exactly her shape_}." },
      { n: "At the end of the day, when the room had emptied, Haechan got up from behind Solar's desk and went and stood there. By the door. Straight. Hands at his sides." },
      { n: "He stood there for about a minute, in the place where she'd stood, looking out at the hill through the window the way she had, and Solar realized he was doing the count. Hill, gate, stairs, door. Aigis's count." },
      { s: 'haechan', f: 'sad', t: "...She told me I watched the hill like she did. Back in May. At the gate. I said somebody taught me." },
      { s: 'haechan', f: 'sad', t: "I meant her. {|}I should've said it was her." },
      { choose: [
        { t: "(Stand there with him.)", then: [
          { n: "She went and stood beside him, by the bottle with the flowers in it, and they watched the hill together, and the light went, and the gate below went from gold to gray, and neither of them moved until the caretaker came round rattling his keys and looked at them, two students standing very straight by an empty desk, and went away again without saying anything.", sfx: 'rattle' }
        ] },
        { t: "She knew.", then: [
          { n: "He looked at her. Then at the flowers." },
          { s: 'haechan', f: 'sad', t: "Yeah. She'd have logged it. Down to the second." }
        ] }
      ] }
    ], else: [
      { n: "Aigis was at her desk by the door. She'd come back on Thursday with everyone else, upright, attending, the seam at her wrist hidden under a cream sweater three sizes too big with the cuffs turned twice." },
      { n: "When the homeroom teacher said her name she said *here* a fraction of a second later than she ever had, and 3-F didn't notice, and Hyein did." },
      { n: "At the end of the day Aigis didn't go." },
      { n: "She stood up and turned round and looked at Hyein's desk for a long time, while Hyein packed her bag and coughed into her scarf and pretended not to see, and then Aigis crossed the gap between their two desks, one step, and stood beside her chair, which was not where Aigis stood." },
      { s: 'aigis', f: 'neutral', t: "Your respiration is irregular. Eleven percent. It will resolve within a week. I will walk you to the gate." },
      { s: 'hyein', f: 'sad', t: "...You can just say you want to walk me to the gate." },
      { s: 'aigis', f: 'neutral', t: "I want to walk you to the gate." },
      { n: "They went. Hanni went after them, a careful few steps behind, like someone following two people who were carrying something that might spill. Haechan watched them go from behind Solar's desk with his chin on his fist." },
      { s: 'haechan', f: 'neutral', t: "She stood next to the chair. She never stands next to the chair. I've been here since April. She stands by the *door*." },
      { choose: [
        { t: "Things move.", then: [
          { s: 'haechan', f: 'neutral', t: "Yeah. Things move." },
          { s: 'haechan', f: 'neutral', t: "...I'm not moving. Just so you know. {_Same desk._}" }
        ] },
        { t: "(Get up. Hold out his bag.)", then: [
          { n: "She picked up his bag from the hook and held it out to him.", sfx: 'bag' },
          { n: "He looked at it, and at her, and took it, and stood, and they went down to the gate after the others, and on the stairs he walked on her left, a step behind, as always, and once, at the turn, put his hand flat on her back for a second as if to check she was solid." }
        ] }
      ] }
    ] },
    { n: "At the gate the sky over the bay was the color of a bruise going yellow. Down by the river, three women who had been gone two months were in a ward in Tatsumi, sewn, asleep, and three men were sitting beside them." },
    { n: "Hanni had the rota. Haechan was on it for nine o'clock. He walked Solar home first. He always walked her home first." } // Dec 13 2026 (Kat's answers) (American spelling)
  ] },

  // ── 12/17 · the scarf ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-scarf', date: '12/17', slot: 'after', consumes: true, title: 'not asking', place: 'Gekkoukan High · Front Gate', time: 'After School',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei' },
    scene: [
    { bg: 'gekkoukanhigh-winter', music: 'night' },
    { n: "The finals were over. The whole third-year floor had come out of the last one on Thursday like people coming out of a long film into daylight, blinking." },
    { n: "On Friday nobody did anything, and the teachers let them, and at half past three the hill was full of students in scarves walking slowly, in no hurry to be anywhere, because for the first time since September there was nothing they'd failed to do yet." },
    { n: "3-F had kept the chalk hills on the board. The substitute had asked, on Monday, if she should clean it. Nobody answered. She'd looked round the room at their faces and put the eraser down.", sfx: 'set-down' },
    { n: "Haechan was at the gatepost. He had a scarf on that Solar recognized: dark gray, the wool gone soft, one end longer than the other, the scarf from the hook in the dorm hall that nobody owned and everybody wore." },
    { n: "He'd taken it every day this week. She'd been trying to decide since Monday whether that was because it was the warmest one or because it was the one she'd worn most last winter." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'junpei', f: 'happy', t: "Sol! Sol, okay, so, the twenty-fourth. Christmas Eve. Big question. Huge. What are you doing. Because I need to update the book. Season Two has a holiday special." },
    { s: 'solar', f: 'neutral', t: "Junpei." },
    { s: 'junpei', f: 'neutral', t: "I'm just asking! Somebody's got to ask! Nobody in this dorm will ask anybody anything, it's like living with a bunch of— Hyuck. Back me up. You want to know." },
    { n: "Haechan looked at him, at length, the way he'd once looked at Jihoon across a breakfast table." },
    { s: 'haechan', f: 'neutral', t: "I don't ask. It's a policy." },
    { s: 'junpei', f: 'surprised', t: "...It's *Christmas*, man. That's like asking somebody to pass the salt." },
    { s: 'haechan', f: 'neutral', t: "Then I'll go without salt." },
    { n: "Junpei stared at him, then at Solar, then at the sky." },
    { s: 'junpei', f: 'neutral', t: "You two are impossible. You know that? Impossible. That's going in the book. Under 'impossible'." },
    { n: "He went off down the hill toward the station with his hands in his pockets, singing a Christmas song badly on purpose to make a point." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-hs-umbrella-held', then: [
      { n: "Crossing the courtyard on the way out he'd walked on her left, the side by the well, without seeming to decide to, the way she'd walked him round it under one umbrella in June with his fist in the back of her shirt." },
      { n: "Neither of them had mentioned June since. He'd gone the long way round by the wall every day after, and so had she, which was its own conversation." }
    ] },
    { n: "They walked. The light went early now; by four the streetlamps on the hill were on and the sky over the bay was the deep clear blue that comes before snow." },
    { n: "At the corner by the konbini he stopped and took the scarf off and put it round her neck, the long end over her shoulder, without asking, and tucked it, and stepped back.", sfx: 'cloth' },
    // CG: eqx-hs-scarf (in, art batch 206, Nov 29) (44AP): at the konbini corner on the school hill at dusk in December, Haechan putting the dorm's gray scarf round Solar's neck, the lit konbini window beside them.
    { cg: 'eqx-hs-scarf' },
    { s: 'haechan', f: 'neutral', t: "You were cold in the last exam. You did the thing with your sleeves." },
    { cg: null },
    { choose: [
      { t: "You can ask me, you know. About the twenty-fourth.", then: [
        { s: 'haechan', f: 'neutral', t: "I know I can. That's why I'm not." },
        { s: 'haechan', f: 'serious', t: "If you're somewhere, I want it to be because you went. Not because somebody stood at a gate and asked nicely. Enough things have asked you {_nicely_} this year." },
        { n: "He said it to the konbini window, not to her. In the glass, behind the reflections of the two of them, the man at the counter lifted his hand. Haechan lifted his back." }
      ] },
      { t: "(Wear the scarf. Say nothing about it.)", then: [
        { n: "She put her chin down into it. It smelled of the dorm hall and the cold and faintly, under that, of him." },
        { n: "They walked on. She kept it on all the way home and up the stairs and, later, into her room, where she put it over the back of her chair instead of back on the hook, and didn't examine why." }
      ] },
      { t: "(Give it back. Put it on him properly.)", then: [
        { n: "She took it off and put it back round his neck, properly, twice round, and knotted it the way you knot a scarf on someone you don't want to lose to the weather, and he stood still for it with his chin up like a child being dressed, and the tips of his ears went red that had nothing to do with the cold." },
        { s: 'haechan', f: 'flustered', t: "...That's not how you tie it." },
        { s: 'solar', f: 'neutral', t: "It's how I tie it." }
      ] }
    ] },
    { n: "Four days to the shortest night of the year. Fuuka had said the moon would go {!red!}. Nobody at the gate said so." }
  ] },

  // ── 1/12 · the career survey ────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-survey', date: '1/12', slot: 'lunch', consumes: true, title: 'after graduation', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', fuuka: 'Fuuka', yukari: 'Yukari', teacher: 'Homeroom Teacher' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "The career survey came round on Wednesday, the last one, the one that mattered: a single sheet with the school crest at the top and a box at the bottom that said *Plans after graduation* in neat print, and under it three lines." },
    { n: "The homeroom teacher with his glasses on a cord handed them out in homeroom and said they were due on Friday and that *undecided* was an answer, but not a good one.", sfx: 'page' },
    { n: "By lunch the sheets were lying on the pushed-together desks among the lunch boxes like a hand of cards nobody wanted to play." },
    { s: 'junpei', f: 'neutral', t: "Okay so, I put baseball. Coaching. Little league, kids, whatever. Is that a plan? Fuuka. Is that a plan or is that a wish?" },
    { s: 'fuuka', f: 'happy', t: "It's a plan if you write the name of a course under it." },
    { s: 'junpei', f: 'sad', t: "...So it's a wish." },
    { s: 'yukari', f: 'neutral', t: "I put university. Which one is between me and my mother." },
    { n: "Fuuka had written hers already, in small square characters: a course, a university, a second choice under it, in pencil, ready to be inked. She'd been writing it since second year. Solar envied her for one bright painful second and then didn't." },
    { n: "Solar's own sheet had her first name at the top and a gap where the rest of it should go, like everything. The three lines under *Plans after graduation* were very white." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-wish-home', then: [
      { n: "In July she'd written *home* on a blue strip at Naganaki and tied it so high only Akihiko could have read it, and she still didn't know which one she'd meant. The survey didn't have a line for that either." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-wish-here', then: [
      { n: "In July she'd written *everyone here* on a blue strip at Naganaki and not known if it meant stay, or go home, or both at once. Six months later, looking at three white lines, she knew exactly as much as she had then." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-wish-blank', then: [
      { n: "In July she'd tied a blank strip to the bamboo at Naganaki, and Mitsuru had tied her own blank one beside it, and the two of them had turned together on their strings. This sheet wouldn't let her do that. It wanted an answer by Friday." }
    ] },
    { n: "Behind her, Haechan had already filled his in. He'd done it in homeroom, in about four seconds, and turned it face down. Junpei, who had no shame, reached over and turned it face up." },
    { n: "On the first line, in his careful slow Japanese, every stroke finished: *3-F.*" },
    { n: "The other two lines were empty." },
    { s: 'junpei', f: 'surprised', t: "...'3-F'? That's not a plan, man, that's where you *are*. That's the opposite of a plan." },
    { s: 'haechan', f: 'neutral', t: "It's the only plan I've got {_that I've kept_}." },
    { n: "He took the sheet back and turned it face down again, without hurrying. Junpei opened his mouth, and Yukari kicked him under the desk, and he shut it.", sfx: 'thud' },
    { n: "He was older than this sheet. Solar knew it as she knew the temperature of a room. He'd filled in two of these already in two lives and both times written something real, a course, a city, a job in a house, and both times gone and done it." },
    { n: "And he'd come out the other side of all of it into a blazer in a classroom on a hill and written the name of the room. It wasn't a joke. That was the part that made her throat close. He'd meant it as an answer to the question." },
    { choose: [
      { t: "(Write it: here.)", flag: 'eqx-hs-survey-here', then: [
        { n: "She picked up her pen and wrote, on the first line, one word, *here*, and looked at it, and didn't know if it was a plan or a place or a wish, and left it.", sfx: 'scratch' },
        { n: "Behind her she heard him see it over her shoulder: the small stop in his breathing. His foot found the leg of her chair and rested there." }
      ] },
      { t: "(Leave it blank. Hand it in blank.)", flag: 'eqx-hs-survey-blank', then: [
        { n: "She left it. On Friday she handed it in with the three lines white and her first name at the top and the gap beside it, and the homeroom teacher looked at it, and at her." },
        { s: 'teacher', t: "And, ah." },
        { n: "The noise he made every morning, at the gap. Then, unexpectedly:" },
        { s: 'teacher', t: "...That's honest." },
        { n: "He put it on the pile." }
      ] },
      { t: "(Write three lines. Cross out two.)", then: [
        { n: "She wrote three things, one on each line, in three handwritings without meaning to: one round and quick, one small and pressed, one in the careful print of a girl who'd been to a good school in Seoul." },
        { n: "She looked at them. Then she drew a line through two of them, and then, after a long moment, through the third." },
        { s: 'haechan', f: 'neutral', t: "...That's still three plans. You just did them in pen." }
      ] }
    ] },
    { n: "The bell went. Fuuka inked her second choice. Out of the window the January sky was hard and white and enormous, and down in the courtyard the plank lid on the ring of stone had a skin of frost on it that hadn't melted all week, and nobody walked round it anymore, because since the solstice everybody, somehow, {_simply didn't go that way_}.", sfx: 'bell' }
  ] },

  // ── 1/27 · the rows ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-rows', date: '1/27', slot: 'lunch', consumes: true, title: 'the seats', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', yukari: 'Yukari', fuuka: 'Fuuka', junpei: 'Junpei' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'badfeeling' },
    { n: "A week since the field. School had gone on. School did that. It went on whether you were in it or not, the register read, the chalk going, the lunch bell at a quarter past twelve exactly, as if nothing had been {!growing!} in anyone." },
    { n: "Solar's hands were still taped across the palms. So were his. So were Yukari's and Fuuka's and Junpei's. Half of 3-F's exchange students and S.E.E.S. had come back on Monday with their hands taped, and the class had stopped asking about anything in October, so nobody asked about that either." },
    { ifFlag: 'eqx-kept-hyein', then: [
      { n: "Hyein's desk by the door was empty. She was in the Kirijo ward in Tatsumi with the scars still coming up red along her arms where the roots had been, and she'd be there, the doctors said, for weeks." },
      { n: "Somebody in 3-F had put a get-well card on her desk with forty signatures on it, and Haechan had signed it in three languages, and drawn a sun in blue ballpoint in the corner, badly." }
    ] },
    { ifFlag: 'eqx-kept-hanni', then: [
      { n: "Hanni's desk was empty too. Nobody had made a rota for the week, because Hanni made the rotas." },
      { n: "On Monday Haechan had found the dorm whiteboard blank and stood looking at it for a long time and then written one in himself, in Hanni's columns, in his worst handwriting, and put her name at the top of every day, crossed out, with *(when she's back)* beside it." }
    ] },
    { ifFlag: 'eqx-kept-minji', then: [
      { n: "Minji's chair was pushed in. Her camera was in Solar's bag; Minji had asked her to keep it charged. Every day at lunch Solar took it out and turned it on and pointed it at the window for a minute, at nothing, so that there'd be something on it when Minji asked.", sfx: 'beep' }
    ] },
    { ifFlag: 'eqx-iori-dead', then: [
      { n: "Junpei had come back on Tuesday. Nobody had expected him." },
      { n: "He sat at his desk with his cap in his lap instead of on his head and didn't lean on the window and didn't tell anyone anything, and at lunch he ate his bread in small bites, looking at it, and when Yukari put half her lunch in front of him he ate that too without a word, and that was the worst thing Solar had seen all week, Junpei not making a joke about free food." },
      { n: "Haechan sat next to him. Just sat, the whole of lunch, with his shoulder against Junpei's, the way he sat on a stair below someone." }
    ], else: [
      { n: "Junpei had brought the book to school. He didn't open it." },
      { n: "He kept it on his desk with his hand flat on the cover, and every so often he looked at the window, and every so often at the door, counting, the way Haechan did, and Solar realized at some point that morning that half the class did it now. Gate, stairs, door. They'd all picked it up." }
    ] },
    { n: "Haechan didn't go up to the roof. It was the second week he hadn't. It was too cold, he said, and that was a lie, because it had been colder in December and he'd gone up then." },
    { n: "He sat at his desk behind hers with his taped hands flat on the wood, and at a quarter to one, when the room was loudest, he leaned forward until his forehead was against the back of her shoulder, between her shoulder blades, and stayed there." },
    { n: "Not long. A few seconds. The weight of his head through her blazer, and his breath going out." },
    { choose: [
      { t: "(Lean back into it.)", then: [
        { n: "She leaned back, a little, so that he didn't have to hold himself there. Nobody in the room looked. Or everybody did and decided not to." },
        { s: 'haechan', f: 'sad', t: "...Sorry. Tired." },
        { s: 'solar', f: 'tender', t: "I know." },
        { n: "He sat up. Both of them knew that wasn't what it was." }
      ] },
      { t: "(Reach back and find his hand.)", then: [
        { n: "She reached back without turning round and found his hand on the desk, the tape rough under her fingers, and held it. He held on. The roots had gone in under their nails, all of them, and it hurt to hold anything, and they did it anyway, under the edge of the desk, for the rest of lunch." }
      ] },
      { t: "We got them out. The ones we could.", then: [
        { n: "He didn't lift his head." },
        { s: 'haechan', f: 'sad', t: "I know. I counted. I'm still counting. I keep getting a {_different number_}." }
      ] }
    ] },
    { n: "At the end of lunch he went to the board, where the chalk hills had stood since September, and found the stub of chalk, and under the last hill, by the tree, wrote the date, small, in the corner, like a man marking his page. Nobody rubbed it out.", sfx: 'scratch' }
  ] },

  // ── 2/9 · the rehearsal ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-rehearsal', date: '2/9', slot: 'lunch', consumes: true, title: 'the third time', place: 'Gekkoukan High · Gymnasium', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', junpei: 'Junpei', hyein: 'Hyein', hanni: 'Hanni', teacher: 'Homeroom Teacher' },
    scene: [
    { bg: 'eqx-gym-graduation', music: SCHOOL },
    { n: "Graduation rehearsal took the whole morning, which nobody minded, because the gym was the only heated room in the school that wasn't a classroom and they got to sit down for most of it." },
    { n: "The third years sat in their class rows on folding chairs while a teacher with a clipboard walked them through it: when to stand, when to bow, which foot first on the steps to the stage, how to hold the tube for the certificate (two hands, not like a baseball bat, *Iori*)." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Then the homeroom teachers read the registers out, class by class, all the way through, so that everybody could practice standing up at their name." },
    { n: "3-F's teacher read slowly. He always read slowly. He got to her." },
    { s: 'teacher', t: "And, ah." },
    { s: 'teacher', t: "...{_Solar_}." },
    { n: "Her first name, alone, into the microphone. It went out over the whole gym with nothing after it, and she stood up, and the gap where the rest of her name should be stood up with her, and sat down with her, and nobody in the gym but the people in her row seemed to hear it." },
    { ifFlag: 'dead.aigis', then: [
      { ifFlag: 'eqx-kept-hyein', then: [ // Dec 13 2026 (Kat's answers) (Hyein is still on the ward on that path)
        { n: "Near the top of the list he stopped, at a name that wasn't on the sheet anymore, and his lips moved on it anyway, and he caught himself, and went on. Yukari, two seats down, put her hand over her mouth and kept it there." }
      ], else: [
        { n: "Near the top of the list he stopped, at a name that wasn't on the sheet anymore, and his lips moved on it anyway, and he caught himself, and went on. Hyein, two seats down, put her hand over her mouth and kept it there." }
      ] }
    ] },
    { ifCount: { of: ['eqx-kept-hanni', 'eqx-kept-hyein', 'eqx-kept-minji'], min: 1 }, then: [ // Dec 13 2026 (Kat's answers) (a kept girl is still on the ward: her name goes to an empty chair)
      { n: "Then he got to the bottom of the page, the exchange students, added in a different pen in April, and read them." },
      { ifFlag: 'eqx-kept-hanni', then: [{ n: "*Pham Hanni.* Nobody stood. He waited the half-second the clipboard allowed, looking at the empty chair, and went on." }], else: [{ n: "*Pham Hanni.* Up, bow, down." }] },
      { ifFlag: 'eqx-kept-hyein', then: [{ n: "*Lee Hyein.* He read it to the empty chair at the same speed as all the others, as if that were the least he could do, and went on." }], else: [{ n: "*Lee Hyein.* Up, a little late, bow, down." }] },
      { ifFlag: 'eqx-kept-minji', then: [{ n: "*Kim Minji.* An empty chair. *Lee Donghyuck.*" }], else: [{ n: "*Kim Minji.* *Lee Donghyuck.*" }] }
    ], else: [
      { n: "Then he got to the bottom of the page, the exchange students, added in a different pen in April, and read them. *Pham Hanni.* Up, bow, down. *Lee Hyein.* Up, a little late, bow, down. *Kim Minji.* *Lee Donghyuck.*" }
    ] },
    { n: "He stood. He did it right, the bow and all, exactly the depth the teacher with the clipboard had shown them, which he'd learned in about one second because he had done this, Solar knew, twice already, in two gyms, in two other lives; and then he stood there half a beat too long, looking at the stage, at the steps up to it, and sat down." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-hs-pin-straight', then: [
      { n: "The Kirijo pin on his lapel was still straight. It had been straight since the morning in April when she'd put it through his lapel herself at the gate, and he'd never once moved it; in the summer he'd moved it to his shirt at exactly the same angle, by hand." },
      { n: "Solar had noticed that in July and never said so." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-hs-pin-crooked', then: [
      { n: "The Kirijo pin on his lapel was crooked. It had been crooked since the first morning, a small gold slant on the navy like a signature, and the teacher with the clipboard looked at it, and at the bow, and visibly decided that a man who could bow like that had earned the slant." }
    ] },
    { place: 'Gekkoukan High · Rooftop', time: 'Lunchtime', bg: 'rooftop-day-winter', music: 'tender', soft: true },
    { n: "He went up to the roof at lunch for the first time in a month. February had come in clear and bitter and the corner behind the tank was full of old snow in the shade, and he sat in it anyway, with his back against the tank." },
    { n: "She sat down next to him. The cold came up through her skirt and she didn't flinch, out of pride, exactly as she hadn't flinched the first time." },
    { s: 'haechan', f: 'neutral', t: "Third one. I'm going to have three of these. Who has three high school graduations. That's a world record. That's a— I should get a plaque." },
    { s: 'solar', f: 'neutral', t: "Were the other two like this?" },
    { s: 'haechan', f: 'neutral', t: "No. The other two I didn't look at anybody. I just wanted it over. I wanted to be somewhere else." },
    { s: 'haechan', f: 'neutral', t: "This one I'm going to look at everybody. Every single one. I'm going to be so annoying about it." },
    { n: "He had a can of corn soup from the machine on the landing. He held it out without looking. She held it until it was just warm and gave it back, and he drank it, and that was the system, and they'd been doing it since April, and there were nineteen school days left.", sfx: 'can' },
    { choose: [
      { t: "You came here for me. Not for school.", then: [
        { s: 'haechan', f: 'neutral', t: "Yeah." },
        { s: 'haechan', f: 'neutral', t: "...I liked it anyway. Don't tell Mitsuru. She'll make me do a fourth." }
      ] },
      { t: "Look at me at the real one.", then: [
        { s: 'haechan', f: 'neutral', t: "I look at you at all of them. Every class. Every lunch. It's not a special occasion, it's a condition." },
        { s: 'haechan', f: 'smirk', t: "But fine. At the real one I'll look at you on purpose. You'll be able to tell. I'll do a face." }
      ] },
      { t: "(Put your head on his shoulder.)", then: [
        { n: "She put her head on his shoulder. His blazer was cold and smelled of the gym and the soup, and after a second he put his cheek on top of her head, and they sat there in the snow like that, watching the gate, which there was no need anymore to watch, and watched it anyway." }
      ] }
    ] },
    { ifCount: { of: ['eqx-kept-hanni', 'eqx-kept-hyein'], min: 1 }, then: [ // Dec 13 2026 (Kat's answers) (a kept girl isn't on the hill)
      { n: "Down on the hill, in the cold, Junpei was walking out to the konbini on his own, doing the bow the teacher had shown them, over and over, wrongly, on purpose, for nobody, and from up here he looked like any student in February, and the only sound was the wind." }
    ], else: [
      { n: "Down on the hill, in the cold, Hanni and Hyein were walking out to the konbini arm in arm, and Junpei was behind them doing the bow the teacher had shown them, over and over, wrongly, on purpose, and from up here they looked like any three students in February, and the only sound was the wind." }
    ] }
  ] },

  // ── 3/2 · the last roof ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-hs-last-roof', date: '3/2', slot: 'lunch', consumes: true, title: 'the corner, last', place: 'Gekkoukan High · Rooftop', time: 'Lunchtime',
    cast: { solar: 'Solar', haechan: 'Haechan', yukari: 'Yukari', fuuka: 'Fuuka', junpei: 'Junpei' },
    scene: [
    { bg: 'rooftop-day-winter', music: 'tender' },
    { n: "The last Wednesday. Two days to the gym and the tubes and the bow, and the third years had stopped going to lessons in any way that counted; they drifted, room to room, clearing out lockers, signing each other's things." },
    { n: "3-F had brought their lunch up to the roof. All of them. It had been Fuuka's idea, which surprised everyone, said quietly in homeroom with her eyes on her desk: *could we eat on the roof today, all together, I'd like to remember it.*" },
    { n: "So they had, in a ring on the cold concrete by the door, out of the wind as far as they could get." },
    { ifFlag: 'dead.junpei', then: [
      { n: "Someone had brought Junpei's cap. It was on the concrete in the middle of the ring, the brim to the bay, the way he'd worn it backwards on special occasions, and they ate round it, and nobody had said who brought it, and nobody moved it." },
      { n: "Yukari wasn't eating. She had her bread in both hands and was looking at the cap. Fuuka put her shoulder against Yukari's and left it there." },
      { s: 'yukari', f: 'sad', t: "He'd have made a speech. He'd have stood on something." },
      { s: 'haechan', f: 'neutral', t: "He'd have stood on the water tank. He'd have fallen off it. He'd have made it everybody's fault." },
      { n: "Yukari laughed, wet and sudden and furious, and put her face in her hands, and Fuuka held on." }
    ], else: [
      { n: "Junpei stood up on the water tank's concrete base, the highest thing on the roof, and made a speech. It was terrible. It had a list of everyone in 3-F and one thing he'd remember about each of them, and most of the things were embarrassing, and some of them were wrong." },
      { s: 'junpei', f: 'happy', t: "Yukari. Second year. The vending machine. You know what you did." },
      { s: 'yukari', f: 'neutral', t: "I was provoked." },
      { s: 'junpei', f: 'happy', t: "Fuuka. The rice balls. I've forgiven you. My stomach is still thinking it over." },
      { n: "He went on down the list. When he got to Lee he stopped, and looked at the corner behind the tank." },
      { s: 'junpei', f: 'neutral', t: "...Lee. The guy who never asked anybody anything. And then just sat behind her for a year." },
      { n: "He got down, red to the ears, and wouldn't look at anyone." },
      { s: 'yukari', f: 'neutral', t: "...That was actually good, Junpei." },
      { s: 'junpei', f: 'flustered', t: "Don't. I'll cry. I'll cry on the *roof*." }
    ] },
    { n: "After, when the ring broke up into smaller pieces, Haechan got up and went to his corner. Solar went after him. That hadn't changed since April. Nothing about that had." },
    { n: "The corner behind the tank. The warm side, though nothing was warm in March. The whole front gate below, the hill, the courtyard's slice with the ring of stone in it and the plank lid and the frost going finally soft at its edges." },
    { s: 'haechan', f: 'neutral', t: "I worked it out. Two hundred and eight lunches. Minus the rainy ones. Minus the ones I slept through. About a hundred and forty in this corner." },
    { s: 'solar', f: 'smirk', t: "Show your work." },
    { s: 'haechan', f: 'neutral', t: "It's in my head. It's very neat in there. Don't go in." },
    { s: 'haechan', f: 'neutral', t: "That's more than I ever spent anywhere with you. In any of it. More than the rooftop. More than the stairs. {_A hundred and forty lunches_}." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-hs-roof-stayed', then: [
      { s: 'haechan', f: 'smirk', t: "You asked me. The first week. *Same corner tomorrow?* I said it was a coincidence. It's been a coincidence about a hundred and forty times. I'm calling that a long coincidence." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-hs-survey-here', then: [
      { s: 'haechan', f: 'neutral', t: "...You wrote *here*. On the survey. I saw over your shoulder. I wasn't going to say anything." },
      { s: 'haechan', f: 'neutral', t: "I'm not saying anything. I'm telling you I saw. That's different." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-hs-survey-blank', then: [
      { s: 'haechan', f: 'neutral', t: "Our homeroom teacher told Mitsuru you handed the survey in blank. He said it was the most honest one in the year. She told me. I'm not supposed to know that." }
    ] },
    // CG: eqx-hs-last-corner (44AX): the warm corner behind the rooftop water tank in early March, Haechan holding out a can of soup without looking, Solar taking it, the front gate and hill below.
    { cg: 'eqx-hs-last-corner' },
    { n: "He had a can of corn soup. The last one. The machine on the landing was being taken out over the break; there was a sign on it. He held it out without looking. She took it.", sfx: 'can' },
    { choose: [
      { t: "(Hold it till it's warm. Don't give it back.)", flag: 'eqx-hs-last-roof-held', then: [
        { n: "She held it until it was just warm, and then she didn't give it back. She held it, in both hands, against her chest." },
        { n: "He waited for it, the way he'd waited a hundred and forty times, and it didn't come, and he looked at her, and at the can, and something in his face came apart a little and was put back together by hand." },
        { s: 'haechan', f: 'neutral', t: "...That breaks the system." },
        { s: 'solar', f: 'neutral', t: "I know." },
        { s: 'haechan', f: 'neutral', t: "Okay. Keep it. It's yours. That's— okay." }
      ] },
      { t: "(Hold it till it's warm. Give it back, like always.)", then: [
        { n: "She held it till it was warm and gave it back. He drank it slowly, in small sips, making it last, the way you do the last of anything, and when it was empty he didn't throw it away. He put it in his blazer pocket, the inside one, with the receipt and the blue cloth." }
      ] },
      { t: "Thank you. For the corner.", then: [
        { s: 'haechan', f: 'neutral', t: "It's a corner. It was here before me." },
        { s: 'haechan', f: 'neutral', t: "...You're welcome. For the corner." }
      ] }
    ] },
    { cg: null },
    datingHc([
      { n: "He kissed her behind the water tank, where nobody could see from the door, with the cold on both their faces and the bell going two floors down and neither of them moving for it, and when he stopped he didn't step back, he put his forehead on hers and stayed there.", sfx: 'bell' },
      { s: 'haechan', f: 'neutral', t: "{.I'm not asking you anything.}." },
      { n: "Very low, in no particular language. It was the closest he had ever come." }
    ], [
      { n: "They didn't go down when the bell went. They sat there, shoulder to shoulder, against the tank, and he didn't ask her anything, and she noticed him not asking as she might have noticed a sound that had been going on so long she'd forgotten it was there, and felt, for the first time all year, what it had cost him.", sfx: 'bell' }
    ]),
    { n: "From here you could see the whole front gate. He looked at it one more time, the way he had a hundred and forty times, and then, for the first time since April, he {_looked away from it first_}." }
  ] }
);
}
