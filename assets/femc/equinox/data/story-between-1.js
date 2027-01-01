/* Persona 3: Equinox · between the beats 1 (Nov 27 2026): story events for three weeks no act gave a beat to.
   Format: assets/femc/game/scene.js; events: core.js dueEvent. Loads after story-act1.js … story-act5.js (any order among the
   story files; nothing here is read by them). Ten dated events:
     Act I, 5/10-5/16:  eqx-bt1-step 5/11 evening · eqx-bt1-new-boy 5/13 evening · eqx-bt1-sento 5/16 after (Daytime)
     Act I, 5/17-5/23 (midterms 5/17-5/20): eqx-bt1-cram 5/18 late · eqx-bt1-karaoke 5/20 evening · eqx-bt1-depth 5/23 after (Daytime)
     Act III, 9/13-9/19: eqx-bt1-lamps 9/13 early · eqx-bt1-night-shift 9/15 evening · eqx-bt1-three-mirrors 9/18 after ·
       eqx-bt1-moon-roof 9/19 late
   Slots avoid every dated event and the 5/10 Kōshin evening (customs.js). No full moon, exam day slot or op is touched.
   No counters or `asks.*` are tallied here (the year's ask balance is untouched); the choices only set the cosmetic flags below.
   Flags set (all listed in flags.js `cosmetic`; nothing reads them): eqx-bt-step-binned, eqx-bt-step-kept, eqx-bt-tin-took,
     eqx-bt-tin-shared, eqx-bt-size-hanni, eqx-bt-listened, eqx-bt-duet-haechan, eqx-bt-duet-girls, eqx-bt-hair-kept,
     eqx-bt-lamps-told, eqx-bt-bowl-taken, eqx-bt-moon-solji, eqx-bt-moon-miseon, eqx-bt-moon-kim, eqx-bt-moon-all, eqx-bt-roof-stayed.
   Flags read: the romance route or the act's kiss flags (`dating()`, as story-act3.js) for Jungwon (5/13) and Haechan (5/20, 9/19).
   Hour figures follow the acts: 60:33 (4/29) creeping to 61:04 (5/27), a little over a second a night (60:46 5/11, 60:48 5/13, 60:53 5/18, 60:56 5/20); 66:31 (9/11) to 67:12 (9/22).
   Speakers: the parents by their couple-link member ids (as story-act3.js); the bathhouse attendant and the new night manager
   speak in narration only. In September the three Kirijo men speak in dialogue lines: Ishida (`ishida`, his own faces), Sakai
   (`sakai`, name only) and Kubo (`kubo-ryota`, name only: the portrait folder `kubo` is the shrine's Mrs. Kubo, not him).
   Art: `// BG:` / `// CG:` comments mark what's wanted; art batch 205 (Nov 29) brought in every one but eqx-three-mirrors (in, art batch 224, Dec 4). */
{
  // Nov 27 (continuity pass): romance lines play on the romance route OR once she has kissed him this year (the same
  // kiss flags story-act3.js reads), since the links' route choices come months after these dates.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
(window.FEMC_GAME_EVENTS ||= []).push(

  /* ── 5/11 Tue · evening · two on the step ── */
  { id: 'eqx-bt1-step', date: '5/11', slot: 'evening', consumes: true, title: 'two on the step', place: 'Iwatodai Dorm · Kitchen', time: 'Evening',
    cast: { solar: 'Solar', haechan: 'Haechan', akihiko: 'Akihiko', ken: 'Ken', junpei: 'Junpei', hanni: 'Hanni' },
    scene: [
    { bg: 'iwatodaidorm-kitchen-night', music: 'dorm' },
    { n: "Haechan cooked when he couldn't sleep, which this month was most nights, and he cooked the way he did everything that mattered to him, which was badly on purpose for the first ten minutes so nobody would expect anything, and then very, very well." },
    { n: "Tonight it was kimchi fried rice in the dorm's one decent pan, at nine on a Tuesday, with the kitchen light off and only the hood light on over the stove, so the room was a small yellow cave and everything outside it was the blue of a school night. Solar sat on the counter beside the sink with her knees up, which Hanni had banned in writing, and watched him crack an egg one-handed and miss the pan with half of it.", sfx: 'crack' },
    { s: 'haechan', f: 'neutral', t: "That was intentional." },
    { s: 'solar', f: 'neutral', t: "Sure." },
    { s: 'haechan', f: 'happy', t: "It was a sacrifice. To the pan. You have to give the pan something or it doesn't love you back." },
    { n: "He said it in English and then, under his breath, in Korean, the same sentence again but with a word in it she'd only ever heard in one kitchen, a long time ago and also last winter, a word you said to rice that was sticking. He didn't seem to notice he'd done it. That happened more and more. Two sets of hands in him, she thought, and both of them knew where the salt was." },
    { n: "She'd watched him cook in two other kitchens. In one of them, the Greek letters on the cabinet and somebody's bong on the windowsill and a girl who wasn't her yelling about the smoke alarm. In the other, a steel counter in a house by the sea, at four in the morning, when it was only the two of them and the cook had gone to bed and he'd made her eat standing up because sitting down in that house meant somebody would come in. This one had a rota on the fridge in Hanni's capitals and a feeding note for a dog in her own handwriting, and it was the only one of the three where nobody was going to come in and ruin it." },
    { s: 'solar', f: 'neutral', t: "Which one taught you that. The egg thing." },
    { s: 'haechan', f: 'neutral', t: "Neither. I taught me. I'm self-made." },
    { s: 'haechan', f: 'happy', t: "...The house did. The second one. The cook used to do it to show off at me and I practiced on the back step for a week until I could do it worse than her." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "He tipped the rice in. The sound filled the room the way rain fills a car, all at once and from every side, and the smell came up hot and sour and red, and for a moment she was so hungry she forgot she'd eaten dinner. She'd been eating standing up all week. Somebody had told her so. She pushed the thought away like a cat off a table.", sfx: 'pot' },
    { n: "Junpei came in at the smell, the way they all did eventually, in his socks, with a highlighter behind his ear and a history workbook he'd been carrying around the dorm since Sunday like a hostage." },
    { s: 'junpei', f: 'happy', t: "Is that for the house? Tell me that's for the house. I've been reading about the Meiji Restoration for four hours. I need a reason to live." },
    { s: 'haechan', f: 'neutral', t: "It's for her. You can have what she leaves." },
    { s: 'junpei', f: 'surprised', t: "She doesn't leave anything! Dude. You've seen her. She eats like somebody's timing her." }, // Dec 12 2026 (review) ('hostage' repeated from three lines up)
    { s: 'solar', f: 'flustered', t: "I do not." },
    { s: 'haechan', f: 'neutral', t: "You kind of do." },
    { n: "Akihiko came in behind Junpei, already in his running clothes for the morning, which meant he'd go to bed in them, which he'd been doing since April. He took one look at the pan and got out four bowls without being asked and put them on the counter in a row, and then, after a second, a fifth, and then put the fifth one back." },
    { n: "Nobody said anything about the fifth bowl. It was Shinjiro's. Shinjiro was in a ward across the river with his bad hand on a blanket, texting a dot at midnight, and the bowl had come out of Akihiko's hands on its own the way his hand still closed at night on nothing." },
    { place: 'Iwatodai Dorm · Front Hall', time: 'Evening', bg: 'iwatodaidorm-hallway', soft: true },
    { n: "The knock came at nine twenty-two.", sfx: 'knock-2' },
    { n: "Two. Polite. Not loud. The front door, at the end of the hall, the way you'd knock on the door of a house where you knew someone was sleeping." },
    { n: "It wasn't the red hour. That was the first thing Solar's body knew, before her head did; the kitchen clock was ticking, the fridge was humming, the hood light was yellow and ordinary, and outside the window the street lamp at the bottom of the hill was lit and a moth was going round it. Nine twenty-two on a Tuesday, two hours and thirty-eight minutes before anything was allowed to be wrong." },
    { n: "Down the hall, on the bottom stair, where he'd been doing his fractions because the stairs were nearer the dog, Ken looked up. Koromaru was already standing. He didn't bark. He hadn't barked at a door since the night of the knocks. He stood with his nose two inches from the wood and his whole body gone low and long and still, and a sound came out of him that wasn't a growl so much as the idea of one, very far down." },
    { s: 'ken', f: 'surprised', t: "...{.Somebody's at the door.}." },
    { s: 'akihiko', f: 'serious', t: "Don't." },
    { n: "Ken hadn't touched the door. He'd been about to. He was half up off the stair already, one sock on the step and one on the floor, and his hand was halfway to the latch, the way any boy's hand goes to a door when somebody knocks on it at nine o'clock, because nine o'clock is the time for delivery men and neighbors and people who've forgotten their key. He looked at it, his own hand, out there in the air, and took it back and put it in his lap." }, // Dec 12 2026 (review) (he had moved: half up, hand out, then back in his lap) · Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Akihiko went down the hall in four strides and stood in front of the door, between it and the boy, with his back to it. Haechan had turned off the stove. Solar hadn't heard him do it. She'd heard the knock and then she'd been in the hall and the pan was quiet behind her and Haechan was at her shoulder, close, not touching, the way he stood when he didn't want her to know he was standing guard.", sfx: 'steps-wood' },
    { n: "Junpei, still in the kitchen doorway with his workbook against his chest, said what everyone was thinking, at a reasonable volume, which for Junpei was a kind of heroism." },
    { s: 'junpei', f: 'neutral', t: "...It's nine-twenty. It's not even— that's not allowed. That's not in the rules. Somebody tell me it's the pizza guy." },
    { s: 'solar', f: 'neutral', t: "Nobody ordered pizza." },
    { s: 'junpei', f: 'sad', t: "I know. I know nobody ordered pizza. I was asking you to lie to me." },
    { n: "They waited. A minute. Two. There was no second knock. There was no voice, which was worse, because Solar had braced for a voice, every muscle in her had braced for one of three, and when none came her body didn't know where to put all that bracing and it stayed in her shoulders, stiff and humming." },
    { n: "Hanni came down the stairs at minute three in her pajamas with her hair in a towel and took the whole hall in with one look, the way she took in a room before a rota, and walked straight past all of them to the little window beside the door and lifted the corner of the curtain with one finger.", sfx: 'steps-wood' },
    { s: 'hanni', f: 'serious', t: "...There's nobody." },
    { s: 'hanni', f: 'neutral', t: "There's {!something!} on the step." },
    { place: 'Iwatodai Dorm · Front Steps', time: 'Evening', bg: 'iwatodaidorm-front-night', soft: true },
    { n: "Akihiko opened it in the end, because it was nine twenty-six and the street was lit and a man walking a shiba was passing at the bottom of the hill under the lamp, whistling, and if they couldn't open their own front door at nine twenty-six in the evening they'd have to admit something about the year that nobody had said out loud yet.", sfx: 'door-open' },
    { n: "On the top step, square in the middle, where you'd put a newspaper, there was a white paper napkin folded in half, and on it two rice cakes." },
    // CG: eqx-two-on-the-step (in, art batch 205, Nov 29) — the dorm's front step under the porch light at night, a folded white paper napkin with two soft white rice cakes on it, a fine dust of flour on the stone around it, a dog's nose just in frame at the edge of the doorway.
    { cg: 'eqx-two-on-the-step' },
    { n: "Soft and white and round, the size of a child's fist, dusted so fine they looked out of focus. The napkin was folded with its edges exactly square. There was flour on the stone around it in a faint pale ring, as if whoever had set it down had set it down very gently, and then stood there for a while." },
    { n: "Koromaru wouldn't cross the threshold. He stood just inside with his forelegs braced and looked at the rice cakes, and then up at Solar, and then at the rice cakes, and his ears went flat." },
    { s: 'ken', f: 'neutral', t: "...Is it a present?" },
    { s: 'haechan', f: 'neutral', t: "It's {_two_}." },
    { n: "He said it flatly, to the step, and nobody asked what he meant, because they all knew. Two knocks, every night in the red. Two rice cakes on a napkin. And one more that only Solar had, that she'd never told anyone: a low table by a window at the house by the river, in April, laid for two. There was a whole grammar of two in this town that none of them had agreed to learn." },
    { s: 'akihiko', f: 'serious', t: "Nobody eats those." },
    { s: 'junpei', f: 'surprised', t: "Nobody was *going* to, senpai, Jesus." },
    { s: 'hanni', f: 'serious', t: "Somebody walked up our steps at nine o'clock and nobody heard them come or go. Ken was *right there*." },
    { s: 'ken', f: 'sad', t: "I didn't hear anything. Before the knock. I wasn't asleep. I was doing fractions." },
    { n: "Solar crouched on the step. The cold came up through her socks. Close up the rice cakes smelled the way the kitchen by the river smelled, rice and sugar and something underneath them, warm, close, like a pillow somebody has only just got up from, and her mouth watered, and she hated it, and she stayed crouched there with her hands on her knees looking at them for longer than she meant to." },
    { cg: null },
    { choose: [
      { t: "(Pick the napkin up by its corners and put the whole thing in the outside bin.)", flag: 'eqx-bt-step-binned', then: [
        { n: "She picked it up by two corners, the way you'd lift something a cat had brought in, and carried it round the side of the dorm to the bins with the rice cakes rocking in the fold, and dropped it in and shut the lid, and stood with her hand flat on the lid for a second.", sfx: 'metal' },
        { n: "When she came back round Haechan was on the step with his arms folded, watching the street, and he didn't say anything, but he moved over so she could sit in the place where the napkin had been, and she did, and the stone there was warm." }
      ] },
      { t: "Akihiko-senpai. Bag it.", flag: 'eqx-bt-step-kept', then: [
        { n: "He nodded once, the way he nodded at a coach, and went in and came back with a freezer bag from the kitchen drawer and the roll of white tape that lived in his jacket pocket now, and lifted the napkin into the bag with two pens like chopsticks, and sealed it, and wrote on the tape in his square capitals and pressed it down with his thumb.", sfx: 'bag' },
        { n: "*5/11. 21:22. Front step. Two. Don't eat. —A.S.*" },
        { s: 'akihiko', f: 'neutral', t: "I'll give it to Mitsuru. She'll want it on a list." },
        { s: 'solar', f: 'neutral', t: "She'll want a list of the lists." },
        { s: 'akihiko', f: 'happy', t: "She's already got one." }
      ] },
      { t: "(Leave it where it is and shut the door.)", then: [
        { n: "She stood up and stepped back and Akihiko shut the door, and locked it, and put the chain on, though the chain had never once in the history of the dorm been put on before eleven.", sfx: ['door-close', 'latch'] },
        { n: "In the morning, when Akihiko went out at five to run, the napkin was still there, folded square on the top step, and there was nothing on it at all. Not a crumb. Just the flour, in its faint pale ring, and in the middle of the ring, where the rice cakes had sat, two small round marks, clean, as if something had lifted them away very carefully, one and then the other." }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', soft: true },
    { n: "Haechan turned the stove back on and finished the rice, because there was nothing else to do with his hands, and served it into the four bowls and got down one more for Ken, and nobody ate much. Junpei ate his and then most of Ken's, and Ken let him, sitting on the counter beside Solar with Koromaru's head on his foot." }, // Dec 13 2026 (Kat's answers) (four bowls were set before Ken came in)
    { s: 'ken', f: 'neutral', t: "...Solar-san. If she'd knocked at midnight I'd have known not to. Because of the rules. But it wasn't midnight." },
    { s: 'ken', f: 'sad', t: "I nearly opened it. I didn't even think. {.I nearly just opened it.}." },
    { s: 'solar', f: 'sad', t: "So did I, Ken. At your age I'd have opened it and said thank you." },
    { n: "She didn't say *she*. Neither of them had said who. Ken looked at his bowl for a long time, and then said, very quietly, that he'd put it in his notebook under *filed it wrong*, and that he'd ask Mitsuru-san tomorrow if the rules could be for all day now, and Haechan, at the stove with his back to them, scraping the pan, laughed once without anything funny in it.", sfx: 'pot' },
    { s: 'haechan', f: 'neutral', t: "All day. Yeah. Put me down for all day." },
    { n: "Akihiko texted the hour at one. *60:46.* And then, a minute later, which he never did: *ken's asleep. dog isn't.*" }
  ] },

  /* ── 5/13 Thu · evening · the new boy ── */
  { id: 'eqx-bt1-new-boy', date: '5/13', slot: 'evening', consumes: true, title: 'the new boy', place: 'Kirijo Guesthouse · Kitchen', time: 'Evening',
    cast: { solar: 'Solar', jungwon: 'Jungwon', jihoon: 'Jihoon', minji: 'Minji', jaehyun: 'Jaehyun', cherry: 'Cherry', haechan: 'Haechan' },
    scene: [
    { bg: 'eqx-guesthouse-kitchen-night', music: 'city' },
    // BG: eqx-guesthouse-kitchen-night (in, art batch 205, Nov 29) — a small institutional kitchen in a Western-style guesthouse at night, a long table covered in textbooks and highlighters and convenience-store snacks, a glass-paned door to the lobby with a lace doily taped over the glass.
    { n: "The midterms were on Monday and the guesthouse had decided, collectively and without a vote, to study in the kitchen, because nobody went into the lobby anymore unless they had to." },
    { n: "Nobody said that was why. Cherry said the kitchen had the good table. Jaehyun said the kitchen had the outlet that worked. Jihoon didn't say anything, he just came down at seven with his books under his arm and walked the long way round from the back stairs, past the laundry and the boiler cupboard, so he wouldn't have to cross the lobby carpet, and Solar, who'd come over with Haechan at six because Jungwon had texted *classical japanese. help. not for me. for them.* with four full stops, watched him do it and said nothing either." }, // Dec 12 2026 (review) (the text has four full stops)
    { n: "They took up the whole long table. Jungwon at the end, with the rest of them arranged down both sides like a council he hadn't asked to chair and was chairing anyway: a stack of photocopies in front of him squared to the table edge, a pencil, a second pencil in case the first one failed him, and a timer." },
    { s: 'jungwon', f: 'neutral', t: "Again. *Haru wa akebono.* What's the verb." },
    { s: 'jihoon', f: 'neutral', t: "There isn't one. That's the whole joke. She just says spring, dawn, and walks off. She's like the worst kind of girl at a party." },
    { s: 'jungwon', f: 'neutral', t: "...That's correct. That's annoyingly correct." },
    { s: 'jihoon', f: 'happy', t: "I listen. People think I don't listen. I listen so hard, Yang. It's a curse." },
    { n: "Jungwon wrote something on the photocopy in tiny careful letters and didn't look up. He'd been doing this for three weeks, Solar knew, every night in this kitchen: he'd learned the Gekkoukan syllabus the way he'd learned every syllabus in two lives, which was faster than the teachers and with a slight air of apology about it, and then he'd started teaching it, because he couldn't be in a room where somebody was going to fail at something and not stand in front of it." },
    { n: "She'd seen him do it at a long table in a council room in Seoul, a hundred times. She'd seen him do something like it at a dinner table in another city, where the thing he was standing in front of was much worse than a test. He caught her watching now, over the top of the photocopies, and held her eyes for a second, and then the corner of his mouth went in, very slightly, which in him was a grin." },
    { s: 'jungwon', f: 'neutral', t: "You're not studying." },
    { s: 'solar', f: 'neutral', t: "I'm supervising." },
    { s: 'jungwon', f: 'neutral', t: "That's my job." },
    { s: 'haechan', f: 'neutral', t: "It's always your job. Somebody give the man a different job." },
    { n: "Haechan was at the far end with Minji, ostensibly doing English, which both of them spoke better than the textbook and neither of them would admit was a waste of an evening. Minji had her laptop open and wasn't typing. Jaehyun was doing math with his jaw set, the way he'd done math at a dining table at home when their father was within earshot, a habit he didn't seem to know he still had in a country where their father wasn't. Cherry was doing nothing at all, with great commitment, painting her bitten nails black on a sheet of newspaper and reading Jihoon's history notes upside down so she could tell him when he was wrong." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "It was warm. It was nice. That was the thing Solar kept catching herself on, the way you catch your sleeve on a nail: how nice it was. Seven people at one table doing their homework in a kitchen, arguing about Sei Shōnagon, Haechan stealing Minji's shrimp crackers, Cherry blowing on her nails. Last year she'd have given almost anything for exactly this." },
    { place: 'Kirijo Guesthouse · Kitchen', time: 'Evening', bg: 'kirijo-guesthouse-night', soft: true },
    { n: "The new night manager came in at nine to make his tea." },
    { n: "He was young, younger than Jaehyun, with a lanyard and a cardigan and the hesitant overpolite manner of somebody on their third week at a job they'd got through an agency and didn't fully understand. He bowed to the table, all of them at once, and said good evening in careful English and then in Japanese, and went to the kettle, and the table went quiet the way it did whenever he came in, not unfriendly, only careful, like a family going quiet when a guest walks into the room in the middle of an argument." },
    { n: "He didn't know about the twenty-ninth. Not really. He knew there'd been a man before him, and that the man had died in his sleep, peacefully, of a heart attack; the agency had told him that, and Mitsuru's people had told him that, and he'd told them on his first night, in the same careful English, how sorry he was. He didn't know why nobody came down to the lobby at eight. He didn't know where the spare towels were. He'd asked Jihoon, once, and Jihoon had looked at him for a long time and then gone and found them himself, and come back, and handed him the whole stack, and gone up to his room without his dinner." },
    { n: "He had a tin with him tonight." },
    { n: "He put it on the counter beside the kettle while he waited for it to boil, a round flat tin painted with cranes, and Solar's whole body knew it before her eyes did; her back went straight and her hands went still on the table and across from her Jihoon, who had been in the middle of a sentence about the Tokugawa, stopped in the middle of it.", sfx: 'set-down' },
    { n: "The new man saw them looking, and smiled, shyly, and took the lid off, the way you'd show a photo of your girlfriend." },
    { n: "*Ah, yes,* he said. *A lady from the river brought it. On my first night. For the new boy, she said, so he won't be lonely on nights. Very kind. She brings more every few days. I don't even know how she knows when it's empty.*" },
    { n: "Six rice cakes left, in a ring, on a paper doily, dusted white. Room for twelve." },
    { n: "Jihoon put his pen down.", sfx: 'tap' },
    { s: 'jihoon', f: 'neutral', t: "{.Don't eat those.}." },
    { n: "He said it in English, quiet and flat, and the new man didn't understand, or understood the words and not the tone, and smiled at him the way you smile at a foreign student who's said something you didn't quite catch, and said *pardon?*, and Jihoon looked at the tin, and then at the man's face, and something went across his own that Solar had only seen on it once, at six in the morning in April, at the foot of a staircase, with a cold rice ball in his hoodie pocket." },
    { s: 'jihoon', f: 'sad', t: "...The guy before you made me a rice ball. Every night. At eight. You know that? Nobody told you that. Warm. With the little salted plum in it." },
    { s: 'jihoon', f: 'neutral', t: "I don't— look. Just don't eat stuff people leave you. That's all. That's a thing I know about. Trust me. I'm an expert in stuff people leave you." },
    { n: "The new man looked at him, and at the tin, and at the rest of the table, and his polite smile wobbled and didn't quite know what to do. Jungwon stood up. He did it the way he did everything, without hurry, pushing his chair in behind him, and went round the table to the counter and bowed to the new man, properly, the deep formal bow, and spoke to him in Japanese that was better than anyone's at the table, low and kind.", sfx: 'creak' },
    { s: 'jungwon', f: 'neutral', t: "He means it kindly. We've had a bad spring here. Some of us are careful about food that comes from outside. It's a superstition. Please humor us." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "*Ah,* the man said. *Ah. Of course. I'm sorry. I didn't know.* And then, uncertainly, with the lid in his hand, *but she's such a nice lady.*" },
    { s: 'jungwon', f: 'neutral', t: "Yes. {|}Everybody says that." },
    { choose: [
      { t: "(Take the tin. Say you'll give it back to her yourself.)", flag: 'eqx-bt-tin-took', then: [
        { n: "She got up and took it out of his hands before she'd decided to, gently, with both of hers, the way you take a baby from someone who's been holding it too long, and said in her best Japanese that she knew the lady, that she was going that way tomorrow, that she'd return the tin with everyone's thanks." },
        { n: "He let her. He looked relieved, almost, the way people do when somebody else takes a decision off them. The tin was heavier than six rice cakes. It was warm on the bottom, as if it had been sitting on a stove, though it had been on the counter by the cold kettle for ten minutes. She put it in her bag, and zipped the bag, and felt it there against her hip the rest of the night like a second heartbeat.", sfx: 'bag' }
      ] },
      { t: "Put them out for everybody. Then nobody's eating them alone.", flag: 'eqx-bt-tin-shared', then: [
        { n: "It came out of her sideways, a Solar Lee party answer, the kind you give across a room to get everyone laughing and the moment moving again; and it worked, a little; the new man laughed, relieved, and put the tin in the middle of the long table among the highlighters, open, and went back to his tea." },
        { n: "Nobody touched it. That was the thing. It sat in the middle of the table between seven people for two hours with the lid off and nobody took one, not Haechan, who ate everything, not Cherry, who hadn't had dinner, and the new man, coming back at eleven to rinse his cup, looked at the six untouched rice cakes and then at all of them, slowly, the way you look at a table where you've been the only one who didn't know what everybody was talking about, and put the lid back on, and took the tin back to the lobby, and that, Solar thought later, was worse.", sfx: 'metal' }
      ] },
      { t: "(Say nothing. Watch his hands.)", then: [
        { n: "She said nothing. She watched the new man put the lid back on the tin, and pick it up, and hold it against his cardigan with both hands, the way you'd hold a hot-water bottle, without seeming to know he was doing it. His fingers moved on the painted cranes, round and round. His face was perfectly ordinary.", sfx: 'metal' },
        { n: "He took it back to the lobby with his tea. Through the doily Cherry had taped over the glass of the kitchen door, Solar saw him sit at the little desk under the lamp, at the place where Mr. Tanabe had done his crossword in pencil, and put the tin by his elbow, and not open it, and not open it, and then open it." }
      ] }
    ] },
    { place: 'Kirijo Guesthouse · Lobby', time: 'Late Night', bg: 'kirijo-guesthouse-lobby', music: 'night' }, // Dec 13 2026 (Kat's answers) (the scene is the lobby)
    { n: "At eleven Jungwon went to check the chain." },
    { n: "She went with him. He hadn't asked her to. He'd stood up at ten fifty-eight and put his pencils side by side, and she'd stood up too, and Haechan, at the far end of the table, had looked at the two of them and then gone back to Minji's crackers without a word, which was its own kind of permission." },
    { n: "The lobby was dim, one lamp on at the desk. The new man had gone to the night office behind it to watch a baseball game on a small TV with the volume down. The front door had a brass chain, old, heavy, and it was off, hanging against the frame." },
    { s: 'jungwon', f: 'neutral', t: "He takes it off. Every night. I put it back on at eleven. He takes it off again at one so he doesn't have to get up if a guest comes in late." },
    { s: 'jungwon', f: 'neutral', t: "There are no late guests. There's us. We don't go out after eleven. He knows that." },
    { n: "He slid the chain into the track. It went in with a small brass sound that seemed too loud in the lobby, and he stood with his fingertips on it, and didn't take them away.", sfx: 'latch' },
    { s: 'solar', f: 'neutral', t: "You could tell Mitsuru. Have him moved." },
    { s: 'jungwon', f: 'neutral', t: "To where. Somewhere nobody checks his door." },
    { n: "He said it in Korean. Not the formal Korean of the message to his mother, the one that had come back *Read*. The other one. The one from a hallway outside a council room in Seoul, late, after everyone else had gone home and it was just the two of them and a vending machine, and he could say what he actually thought because nobody was writing it down." },
    { s: 'jungwon', f: 'sad', t: "At home I'd have filed a report. I'd have gone to the board. There'd be a procedure. I'd know what the procedure was because I'd have written it." },
    { s: 'jungwon', f: 'neutral', t: "Here I put a chain on a door at eleven o'clock and I go upstairs and I lie awake until I hear it come off. Then I come down and put it back. That's my procedure. That's all I've got." },
    { s: 'solar', f: 'sad', t: "...The night Tanabe-san—" },
    { s: 'jungwon', f: 'neutral', t: "I was in the lobby. All night. Twenty feet from his door, counting heads every half hour, and I didn't count his, because his door was shut and his chain was on and I'd checked. Everything in the building was knocking. I didn't hear his chain come off. {_I didn't hear anything._}" },
    { n: "He took his hand off the chain. He looked at his own fingers, the way Ken had looked at his on Tuesday night, out in the air, as if they'd been doing something without asking." },
    { s: 'jungwon', f: 'neutral', t: "So now I listen for every chain in the building. That's all. That's the new procedure." },
    { n: "She didn't tell him he couldn't do that every night. He knew. She didn't tell him it wasn't his fault, either, because he'd have heard it as the kind of thing you say, and he'd have been right. She stood next to him in the dim lobby with her shoulder an inch from his and looked at the chain in its track, and after a while his hand came down from the door and found the edge of her sleeve, and held it, between finger and thumb, the way you'd hold the corner of a page to keep your place." },
    dating('jungwon', [
      { n: "Then not her sleeve. Her hand. His was cold from the brass, and he didn't let go of it the whole way back down the corridor to the kitchen, and only let go at the doily, at the glass, where the others could see, and the space where his fingers had been stayed cold for a long time." }
    ]),
    { ifFlag: 'eqx-bt-tin-took', then: [ // Dec 13 2026 (Kat's answers) (the tin is in Solar's bag on that path)
      { n: "Through the night office's half-open door, the small TV threw blue light on the new man's face. He was watching the game with his hands empty on his knee, turning them over now and then as if he'd put something down and couldn't think where, and as they passed, without looking away from the screen, smiling at something, he licked the flour off his thumb, slowly, and closed his eyes." }
    ], else: [
      { n: "Through the night office's half-open door, the small TV threw blue light on the new man's face. He was watching the game with the tin open on his knee, and as they passed, without looking away from the screen, smiling at something, he put one rice cake into his mouth whole, and chewed, slowly, and closed his eyes." }
    ] },
    { n: "Akihiko's text came at one. *60:48.* Jungwon's came at one-oh-four, to her alone, one word, in Korean. *Off.*" }
  ] },

  /* ── 5/16 Sun · daytime · the bathhouse ── */
  { id: 'eqx-bt1-sento', date: '5/16', slot: 'after', consumes: true, title: 'your size', place: 'Iwatodai Strip · Bathhouse', time: 'Daytime',
    cast: { solar: 'Solar', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', cherry: 'Cherry', minji: 'Minji' },
    scene: [
    { bg: 'iwatodai-bathhouse', music: 'tender' },
    // BG: eqx-sento-women (exists; used below for the bath itself).
    { n: "It was Hanni's idea, which meant it had a timetable." },
    { n: "Sunday, two o'clock, the old bathhouse on the Strip that still had a painting of Mount Fuji over the big bath and a woman of about ninety at the counter who took your coins without looking up from her newspaper. *Before exams,* Hanni had written on the whiteboard under the rota, *we are getting CLEAN. Mentally. And physically. This is not optional. —H.* and then, underneath, in smaller letters, *(cherry and minji too i already asked them)*.", sfx: 'coins' },
    { n: "So there were six of them, in the end, in the women's side on a Sunday afternoon in May, with the sun coming down through the high frosted windows in long pale bars and the steam going up through it, and the old ladies who came every day at two lined up on their little stools along the taps like birds on a wire, scrubbing, gossiping, glancing over at the six foreign girls with frank undisguised interest." },
    { place: 'Iwatodai Strip · Bathhouse · Women’s Bath', time: 'Daytime', bg: 'eqx-sento-women', soft: true },
    { n: "Solar sank into the hot water up to her chin and felt her body forget, for one long stupid moment, everything it had been holding since April. Her shoulders went first. Then the back of her neck. Then something low in her stomach that had been clenched for so long she'd stopped noticing it was a muscle, and it let go, and she nearly cried, and didn't, and put her face in the water instead." },
    { s: 'cherry', f: 'neutral', t: "Oh my God. Oh my God, this is so hot. Is this legal? This feels illegal." },
    { s: 'hanni', f: 'happy', t: "It's forty-two degrees. I asked. You get used to it." },
    { s: 'cherry', f: 'serious', t: "I'm a *bouncer*, Hanni, I don't get *used* to things, I *survive* them." },
    { n: "Cherry got used to it in about four minutes and then wouldn't get out. Minji sat on the edge with her feet in and her towel on her head, pink to the knees and pale above, and watched everyone, the way she watched everything, with her hands empty for once, no camera, nothing to hide behind; she kept looking down at them, Solar noticed, her own empty hands, as if she'd put something down somewhere and couldn't think where." },
    { n: "Yunjin floated. She lay back in the big bath with her ears under and her eyes shut and her arms out and let the water hold her, and the old ladies tutted at her for it, and she didn't hear them, and Solar watched her face go smooth the way it never went smooth on land." },
    { n: "And Hyein washed. She sat on a little wooden stool at the taps beside an old woman of eighty and scrubbed herself pink with a cloth the old woman had lent her and showed her how to use, the two of them with no language in common talking the whole time in some mix of hands and laughing, and Hyein's face in the mirror over the tap was doing a thing Solar hadn't seen it do since Syracuse. Since before. Since a dorm room with two beds and a string of fairy lights, in the snow.", sfx: 'drip' },
    { s: 'hyein', f: 'happy', t: "She says I have nice skin but I'm too thin. She says it like it's my fault. I *love* her." },
    { s: 'hanni', f: 'neutral', t: "She's right." },
    { s: 'hyein', f: 'neutral', t: "About the skin or the thin." },
    { s: 'hanni', f: 'neutral', t: "Yes." },
    { n: "Later, when they were all in the big bath together in a row, red as lobsters, with their backs to the tiles and Mount Fuji over their heads, Hyein said it. Not to anyone. To the water." },
    { s: 'hyein', f: 'neutral', t: "...I stopped playing it." },
    { n: "Nobody had to ask what. Hanni went still beside her." },
    { s: 'hyein', f: 'neutral', t: "Since before the phones came back. I keep thinking I should. I pick it up and I hold it and then I just. Don't. It's still there. I could. I just don't need it to sleep anymore." },
    { s: 'hyein', f: 'sad', t: "And that's worse. Isn't that so dumb? It's so much worse. Because before, if I played it every night, she was sort of still— doing something. Saying it. And now it's just sitting there. Like a— {.like a coat on a hook.}." },
    { n: "Hanni didn't say anything. She put her arm along the edge of the bath behind Hyein's shoulders, not touching, the way you put your arm along the back of a cinema seat, and left it there, and Hyein leaned back against it, a little, and closed her eyes." },
    { n: "Yunjin, floating, said without opening hers," },
    { s: 'yunjin', f: 'neutral', t: "...You're allowed to need it less. That's not you leaving her. That's just you." },
    { s: 'hyein', f: 'neutral', t: "How do you know?" },
    { s: 'yunjin', f: 'neutral', t: "I don't. I'm floating. I'm a philosopher when I'm floating." },
    { place: 'Iwatodai Strip · Bathhouse', time: 'Daytime', bg: 'iwatodai-bathhouse', soft: true },
    { n: "It was in the changing room afterward, with their hair wet and their faces steaming and Cherry buying everyone milk in glass bottles from the old fridge by the door, that the woman at the counter looked up from her newspaper for the first time all afternoon, and looked at Solar.", sfx: 'clink' },
    { n: "Not at the others. At her. Over her reading glasses, with the frank, unhurried interest of a very old woman who has decided she's allowed to look at whatever she likes." },
    { n: "*You're the one,* she said in Japanese. *The one who came back.*" },
    { n: "Solar's hand stopped with the milk bottle halfway to her mouth. The old woman didn't remember her. Nobody in the town remembered her; she'd learned that in April, on the first day, the shopkeepers and the teachers and the boy at the ramen place all looking at her with polite blankness. *Came back* could mean anything. Came back to the bath. Came back from the taps. She made her face do the friendly nothing it did for strangers, like she always did, and said, *Sorry?*" },
    { n: "*A lady asked about you,* the old woman said. *Last week. Tuesday, after closing; I was doing the tiles. She knocked on the glass.* She tapped her own reading glasses with one finger, twice. *Very polite. Gloves on, in this weather. From the house by the river, she said. She said there's a girl at the big school who came back, and wouldn't I know her, because everybody comes to the bath in the end. And I said, which girl, there's a lot of girls. And she told me.*", sfx: 'glass' },
    { n: "Her eyes went up and down Solar, in the changing room, in her damp T-shirt with her hair dripping on the floor, measuring, the way a tailor's do." },
    { n: "*She asked me your size,* she said. *For a yukata. A present. She said she wanted to have it ready. For when you stayed over.*" },
    { n: "Behind her, Solar heard Cherry stop laughing at something. She didn't turn round. She was looking at the old woman, and the old woman was looking at her, kindly, the way you look at a girl who's going to be given a lovely present and doesn't know it yet." },
    { n: "*I said I couldn't tell her, I'd never seen you. She said that was all right. She said she'd guess. She said she was very good at guessing what people needed.* The old woman went back to her newspaper. *I see you now. She guessed right.*" },
    { choose: [
      { t: "(Thank her, like it's nothing, and go and tell Hanni outside.)", flag: 'eqx-bt-size-hanni', then: [
        { n: "She thanked her. She heard herself do it, bright and grateful, a nice girl being told a nice thing, and finished her milk, and put the bottle in the crate by the door, and walked out into the street with her wet hair, and stood under the bathhouse awning in the sun until Hanni came out, and told her, word for word, in English, quietly.", sfx: 'clink' },
        { n: "Hanni listened to all of it with her face doing nothing. Then she took out her phone and opened the dorm's shared notes and typed, under a list Solar hadn't known existed, headed *THINGS (dont delete) —H*, in capitals: *5/16. SHE ASKED THE BATH LADY SOL'S SIZE. FOR A YUKATA. 'FOR WHEN SHE STAYS OVER.'* And then, underneath, smaller: *she is not staying over.*" },
        { s: 'hanni', f: 'serious', t: "Say it." },
        { s: 'solar', f: 'neutral', t: "...{_I'm not staying over._}" },
        { s: 'hanni', f: 'neutral', t: "Good. Again on Tuesday. I'll ask." }
      ] },
      { t: "What else did she say?", then: [
        { n: "The old woman turned a page. *That it was a shame,* she said, *about the night man at the guesthouse. That some people just aren't made for being alone at night.*", sfx: 'page' },
        { n: "She licked her finger and turned another page. *And that the girl who came back has a room at her house any time she wants it. She said to tell you. Any time. The end one. She said you'd know.*" },
        { n: "Solar didn't know. That was the thing that went down her back, cold, under the wet T-shirt, in the hot changing room. She'd hardly seen the upstairs at the boarding house, one long corridor of shut doors. She didn't know which of them was the end room. She found out later that there was, and that its light had come on behind its paper screen one April night when Mitsuru rode past at nine, and that nobody slept in it, and that nobody ever had." }
      ] },
      { t: "(Laugh. Say she's got the wrong girl.)", then: [
        { n: "She laughed, the party laugh, the one that made a room relax, and said in Japanese that she was sorry, but she thought the lady must have the wrong girl, she'd never stayed anywhere, she was a very boring girl who lived at the big dorm on the hill and went to bed at ten." },
        { n: "The old woman smiled at her newspaper, as if Solar had said something sweet." },
        { n: "*That's what they all say,* she said. {_*Before.*_}" }
      ] }
    ] },
    { n: "They walked home along the Strip in a row, six girls with wet hair, eating ice lollies Cherry had bought because she'd decided the milk wasn't enough. Nobody talked about the bath lady. Minji walked at the end, a little behind, with her hands in her pockets, and once Solar looked back and saw her holding one hand up in front of her face in the sun with the thumb and finger made into a little frame, the way she'd hold a camera, framing the five of them walking ahead of her, and then let it drop.", sfx: 'steps-concrete' },
    { s: 'minji', f: 'neutral', t: "...I keep doing that. I don't even notice. I keep framing things." },
    { s: 'solar', f: 'neutral', t: "It's in the drawer. You can get it out any time." },
    { s: 'minji', f: 'sad', t: "I know. That's the problem. The last thing I put in it was {.a man's back.}." },
    { n: "She put her hands back in her pockets. At the corner of the dorm's street, where the river road went off to the left, all six of them, without anybody saying anything, went right." }
  ] },

  /* ── 5/18 Tue · late · midterm night, the red hour in the study room ── */
  { id: 'eqx-bt1-cram', date: '5/18', slot: 'late', consumes: true, title: 'breathing in time', place: 'Iwatodai Dorm · Study Room', time: 'Late Night',
    cast: { solar: 'Solar', fuuka: 'Fuuka', yukari: 'Yukari', haechan: 'Haechan' },
    scene: [
    { bg: 'eqx-dorm-study-room-night', music: 'night' },
    // BG: eqx-dorm-study-room-night (in, art batch 205, Nov 29) — the dorm's small second-floor study room late at night, a desk lamp over open textbooks and three mugs, a window onto the dark street, a wall clock.
    { n: "The third day of midterms was English and math, and the dorm's study room at a quarter to twelve the night before was three third-years who should have been in bed and weren't, because the alternative was lying in the dark waiting for the clock." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Yukari had her math spread over half the desk in a fan, color-coded, with sticky notes on the sticky notes. Fuuka had nothing out at all; she'd finished at nine and was only here, she said, to be useful, which meant she was making tea every forty minutes and then forgetting to drink it, so there was a little row of three cold mugs at her elbow going cloudy. Solar had English, which she could have taken in her sleep in any of her lives, and was pretending to read it so she'd have somewhere to put her eyes." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'yukari', f: 'neutral', t: "You're not reading that." },
    { s: 'solar', f: 'neutral', t: "I'm reading it." },
    { s: 'yukari', f: 'neutral', t: "You've been on the same page since eleven. It's a page about a boy going to a zoo. Nobody needs forty minutes on the zoo." },
    { s: 'solar', f: 'happy', t: "It's a very moving zoo." },
    { n: "Yukari threw a highlighter at her. It was such an ordinary thing to do, such an exact thing, the same lazy overarm toss across a desk in a room in this dorm a year ago, that both of them stopped and looked at the highlighter on the floor for a second, and then Yukari laughed, short and a bit wet, and turned back to her math and wiped her eye with her knuckle as if she had something in it.", sfx: 'tap' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'yukari', f: 'neutral', t: "...A few months ago I'd have killed for this. Somebody to throw things at at midnight. Do you know how quiet this room was in March?" }, // Dec 12 2026 (review) (Solar was here in second year; the quiet was March)
    { s: 'solar', f: 'sad', t: "I'm sorry." },
    { s: 'yukari', f: 'neutral', t: "Don't. I'm just saying. It's loud now. I like it loud." },
    { n: "The clock said eleven fifty-nine.", sfx: 'tick' },
    { n: "Fuuka put her hand flat on the desk, the way Hanni did every night downstairs, and Solar did it too, and after a second, still looking at her math, so did Yukari; three hands on the wood among the papers, and the second hand went round to the top, and stopped." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { place: 'Iwatodai Dorm · Study Room', time: 'The Dark Hour', bg: 'gekkoukan-study-group', music: 'eerie' },
    { dark: true },
    { n: "Red. The lamp went out and the room went the color of the inside of an eyelid, and the cold mugs were dark in it, and through the window the street lamps were dead and the moon over the roofs was not yet half and the color of rust. The house went quiet in the way only this house went quiet, every pipe and fridge and breath stopping at once, and on the far side of the wall, in their rooms and across Hyein's doorway, everyone in the house who'd never held an Evoker slept on through it, the way the household slept now, red on their faces, and three girls in the study room sat with their hands on a desk and listened to them." }, // Dec 12 2026 (review) (5/18 is ten days before the 5/28 full moon) · Dec 13 2026 (Kat's answers) (American spelling) · (only the ones without an Evoker sleep through the red)
    { n: "Fuuka closed her eyes." },
    { n: "She did it every night now. Solar knew because she'd come down for water at five past twelve one night in April and found her sitting on the bottom stair in the red, eyes shut, both hands open on her knees, listening; and she'd sat down beside her, and Fuuka hadn't opened her eyes, and had said, very softly, *the well,* and nothing else, and they'd sat there till the hour ran out." },
    { s: 'fuuka', f: 'neutral', t: "...It's {_breathing_}." },
    { s: 'yukari', f: 'surprised', t: "What is?" },
    { s: 'fuuka', f: 'neutral', t: "The bottom. I told you, there's something big at the bottom. Below the rope. Below the floors I can reach. I can't feel what it is. I can only feel it breathe. In, and out. Very slow." },
    { s: 'fuuka', f: 'sad', t: "I've been counting it. Since April. It's like a clock. It's the only thing down there that's like a clock." },
    { n: "She opened her eyes and looked at Solar across the red desk. Her face was very calm, the way it was calm in the command room with the headset on, the calm of somebody who has decided to be calm because the alternative is screaming." },
    { s: 'fuuka', f: 'neutral', t: "I can let you hear it. If you want. Juno can carry it, if you're close. I didn't want to ask before. I don't know if it's the kind of thing you should hear." },
    { s: 'yukari', f: 'serious', t: "Fuuka." },
    { s: 'fuuka', f: 'neutral', t: "I know. But she was down there. At the very bottom. Before Haechan found her. She's the only one of us who's been where it is." },
    { choose: [
      { t: "(Give her your hand.)", flag: 'eqx-bt-listened', then: [
        { n: "She put her hand in Fuuka's across the desk. Fuuka's was cold and steady. Something came up between them, light and blue and faint as breath on glass, the way the light came off Juno in the command room, and the room went away." },
        { n: "Down. That was what it felt like. Being lowered down a long dark shaft on a rope, not her body, only her hearing, past the wet stone and the turning walls and the floors Fuuka knew, the doorsteps and the upside-down town and the snow-smelling cold she'd come to know as a door; down past all of it, into a dark so big her ears couldn't find its edges." },
        { n: "And at the bottom of the dark, {|}something breathed." },
        { n: "In. A long, long breath, a breath that went on longer than any lungs she knew of, like wind going into a cave. A pause. And out, warm, slow, smelling, she would have sworn, though it was only a sound, of rice and sugar and something underneath them." },
        { n: "And then she understood what Fuuka had been counting, and why Fuuka's face had been so calm." },
        { n: "Down the hall, on the floor across Hyein's doorway, Hanni was breathing. Solar could hear her; Juno could hear all of them, every sleeper in the house, faint and many, in and out. And the thing at the bottom of the dark was breathing with them. Not at its own pace. At theirs. In when the house breathed in. Out when the house breathed out. Slow, patient, exactly in time, the way a mother lies down beside a child who won't sleep and breathes slower and slower until the child is breathing with her." },
        { n: "She let go. The blue went out. She was in the study room with her hand flat on the desk and her heart going so hard she could feel it in her teeth, and Fuuka was looking at her." },
        { s: 'solar', f: 'surprised', t: "...It's breathing {!with us!}.", cutin: 'surprised' },
        { s: 'fuuka', f: 'sad', t: "Since the twenty-ninth of April. Before that it was only breathing. I didn't want to be the only one who knew." }
      ] },
      { t: "Not tonight. Tell me what it sounds like instead.", then: [
        { n: "Fuuka nodded as if that was the answer she'd hoped for, and didn't take her hand back off the desk." },
        { s: 'fuuka', f: 'neutral', t: "Like wind going into a cave. A long, long breath, longer than lungs. Then a pause. Then out." },
        { s: 'fuuka', f: 'sad', t: "It used to keep its own time. Since the twenty-ninth of April it keeps ours. The house's. It breathes in when we breathe in. All of us, together, everybody asleep. It {_breathes with us_}, like— like when you're little and someone lies down with you and breathes slow until you fall asleep." },
        { n: "Yukari had gone very white in the red. She didn't say anything. She took her hand off the desk and put it in her lap, and then took it out of her lap and put it back, flat on the wood, next to Solar's, so their little fingers touched." }
      ] }
    ] },
    { n: "Nobody did any more studying. They sat out the hour with their hands on the desk, and when the lamp came back on with a tick and the fridge downstairs shuddered into life and the whole house turned over in its sleep at once, a creak of beds through the walls, Fuuka looked at her watch and wrote on the back of Yukari's math, in her small neat hand, *60:53*, and drew a box round it." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "There was a soft knock at the study-room door. Not two. A quick bored drum of fingertips, four, five, six, the way you knock when you've been standing outside a door long enough to get tired of it. Solar's whole body went tight before her head caught up, and then let go. Nothing that wanted anything knocked like that.", sfx: 'knock' },
    { s: 'haechan', f: 'neutral', t: "...You three are supposed to be asleep. We've got math in eight hours. I can hear you not being asleep from the stairs." }, // Dec 12 2026 (review) (Haechan is in 3-F too) · Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'yukari', f: 'neutral', t: "You're not asleep either." },
    { s: 'haechan', f: 'neutral', t: "I'm not passing math either way. I'm taking a girl to bed. Not like that. Like a dad. Come on." }, // Dec 12 2026 (review) (Haechan is in 3-F: he sits the same exam) · Dec 13 2026 (Kat's answers) (American spelling)
    { n: "He stood in the doorway in his hoodie with his hair flat on one side, and looked at Solar's face, and stopped joking, and didn't ask. He just held the door. She went past him into the hall, and his hand found the small of her back for one step, warm through her T-shirt, and went away again, and he walked her the whole twelve steps to her own door and stood there till she'd closed it.", sfx: 'steps-wood' },
    { n: "She lay in the dark and listened to herself breathe, and tried to breathe out of time with something she couldn't hear, and couldn't, and fell asleep at two and did the zoo page in the exam in four minutes and couldn't remember a word of it after." }
  ] },

  /* ── 5/20 Thu · evening · exams over, karaoke ── */
  { id: 'eqx-bt1-karaoke', date: '5/20', slot: 'evening', consumes: true, title: 'room seven', place: 'Paulownia Mall · Karaoke', time: 'Evening',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', jihoon: 'Jihoon', cherry: 'Cherry', jungwon: 'Jungwon', minji: 'Minji', jaehyun: 'Jaehyun', yunjin: 'Yunjin' },
    scene: [
    { bg: 'paulownia-karaoke', music: 'city' },
    { n: "Exams finished at twelve-forty on Thursday and Junpei had the karaoke booked by twelve forty-five, the big room, number seven, three hours, all-you-can-drink melon soda, which he announced to the whole of 3-F from the top of a desk with his arms out like a man who'd just been released from prison." },
    { s: 'junpei', f: 'happy', t: "{^FREEDOM.^} Freedom, ladies and gentlemen. Freedom and the Meiji Restoration are DEAD TO ME." },
    { s: 'yukari', f: 'neutral', t: "The Meiji Restoration is on the final too." },
    { s: 'junpei', f: 'sad', t: "Yuka-tan, I'm begging you. Let a man have one evening." },
    { n: "Twelve of them, in the end, in a room meant for ten, with the guesthouse lot coming over from the station in a pack and Yunjin at the back in somebody's cap because she said she didn't do karaoke and had then come anyway. The room had a sticky table and a disco ball that turned too slowly and two microphones wrapped in plastic, and a screen on the wall that played videos of couples walking on beaches while the lyrics went past, and it was the best room Solar had been in all year." },
    { n: "Junpei sang first, because there was no universe in which Junpei didn't sing first, a nineties anime theme with his eyes shut and both fists on the microphone and every note somewhere it had never been meant to go. Cherry sang second, unexpectedly, a power ballad, and was unexpectedly good, low and rough, and finished to a silence so stunned that she turned red to the ears and said *what* in a voice that dared anyone to say something." },
    { s: 'jihoon', f: 'surprised', t: "...Babe. What was that." },
    { s: 'cherry', f: 'flustered', t: "Choir. Seventh grade. Shut up." },
    { s: 'jihoon', f: 'happy', t: "You had *range* in seventh grade and you never told me?" },
    { n: "Jungwon sang a Korean ballad, perfectly, standing up, as if someone were marking it. Jaehyun refused for an hour and then did one song in English in a flat deep monotone with no expression at all and brought the house down, because it was a love song, and he did the whole thing looking at a spot on the wall above Minji's head, and Minji filmed it on her phone, the first thing she'd filmed in weeks, laughing so hard the picture shook." },
    { s: 'minji', f: 'happy', t: "I'm keeping this. I'm keeping this forever. I'm putting this in my will." },
    { s: 'jaehyun', f: 'neutral', t: "Delete it." },
    { s: 'minji', f: 'happy', t: "Never. Never, Jaehyun. You'll have to take my phone out of my cold dead—" },
    { n: "She stopped. Not because anybody had said anything. She'd heard the end of her own sentence coming and taken her foot off it, the way you take your foot off a stair that isn't there, and the room hitched, very slightly, and went on, because Hanni had grabbed the other microphone and was shouting for the next song." },
    { n: "Hanni and Hyein did one together, a girl-group song with all the dance moves, on the sticky carpet between the sofas, and Yunjin, who didn't do karaoke, sat at the back with her cap pulled down and her mouth moving on every word." },
    { n: "Then Haechan pushed the song book across the table at Solar with one finger, and raised his eyebrows, and didn't say anything, and she knew exactly what he meant, because he'd done exactly that across a booth in a bar on Marshall Street with a song book exactly like it, in another winter, in another life, with snow coming down outside the window." },
    { choose: [
      { t: "(Take the other microphone. Sing with him.)", flag: 'eqx-bt-duet-haechan', then: [
        { n: "She took it. He'd picked something stupid, on purpose, an old duet nobody under forty knew, so it would be funny and not anything else, and for the first verse it was funny, the two of them hamming it up, him doing the man's part an octave too low, her doing the woman's with her hand on her heart, the whole room screaming." },
        { n: "Then the second verse, and he stopped hamming. She didn't notice him stop until she'd stopped too. His voice came down into its own place, the real one, the one she knew from a studio and a rooftop and the inside of a car, and she heard herself follow it there, and the room went quiet around them the way rooms do when they realize they're watching something they shouldn't, and the disco ball went round, and round, and on the screen a couple walked on a beach in slow motion, and he was looking at her over his microphone and not at the lyrics." },
        dating('haechan', [
          { n: "At the last line he reached across the space between them without looking away from her and hooked one finger through hers, on the hand that held the microphone, and held it, and that was the version of the song that was on Minji's phone when she showed them the next morning, and Solar watched it four times and then made her delete it and then asked her, later, alone, if it was really gone." }
        ], [
          { n: "At the last line he looked away first, at the screen, at the beach, and said *nailed it* into the microphone in his own voice, and the room screamed again, and it was funny again, almost entirely." }
        ])
      ] },
      { t: "(Pass the book to Hanni and Hyein. Sing with the girls.)", flag: 'eqx-bt-duet-girls', then: [
        { n: "She passed it down the sofa to Hanni with a look, and Hanni understood instantly, and the three of them did the song they'd done at a party in the snow with their arms round each other's necks, the one they always did, Hyein in the middle, Hanni too loud, Solar on the harmony nobody had asked for." },
        { n: "Haechan watched with his chin on his fist and an expression of deep personal injury that lasted exactly one chorus before he was singing the boy's part from the sofa without a microphone, loud, and Yunjin was singing too, from the back, under her cap, and for three and a half minutes it was a dorm room in Syracuse and a karaoke booth in Iwatodai at once, and nobody minded which." }
      ] },
      { t: "Not me. I'm the audience tonight.", then: [
        { n: "He looked at her for a second, the eyebrows still up, and then dropped them and nodded and took the book back without a word, the way he'd learned to take her no's this year, as if they were real things she'd handed him and he wanted to be careful where he put them." },
        { n: "He sang alone instead, something slow in Korean that she didn't know, and she sat on the sticky sofa with her melon soda and her knees up and watched him and was, as promised, the audience, and he only looked at her once, at the end, and that once was enough." }
      ] }
    ] },
    { place: 'Paulownia Mall · Karaoke · Room 7', time: 'Evening', bg: 'paulownia-karaoke', music: 'eerie', soft: true },
    { n: "The phone on the wall rang at ten to ten.", sfx: 'beep' },
    { n: "The little beige one by the door that you used to order more drinks or say you wanted another half hour. Jungwon answered it, because he was nearest, and because he answered phones the way he did everything, promptly and as if he might be asked to sign for it afterward." },
    { s: 'jungwon', f: 'neutral', t: "...The front desk says our other guest is here." },
    { n: "The room went quiet. Not all at once; in a ripple, from the door to the screen, as people heard him and turned. Junpei, with the microphone halfway to his face. Cherry, with her hand on Jihoon's sleeve." },
    { s: 'hanni', f: 'serious', t: "We don't have another guest. We're all here. Count." },
    { n: "Jungwon was already counting. Solar watched him do it, his eyes going round the room, twelve, the way Mitsuru counted heads in the lounge at two in the morning. Twelve. He spoke into the phone in Japanese, politely, very clearly." },
    { s: 'jungwon', f: 'neutral', t: "There must be a mistake. Our party is complete. Please don't send anyone to this room." },
    { n: "He listened. His face didn't change. He said *thank you* and hung up, carefully, and kept his hand on the phone in its cradle.", sfx: 'click' },
    { s: 'jungwon', f: 'neutral', t: "She says it's a lady. She says the lady says she'll wait. In the lobby. She doesn't mind how long. She says, the lady says, {%*they're having such a nice time, I don't want to spoil it*%}." },
    { n: "Nobody moved." },
    { n: "On the screen, the song had ended and gone to the queue, the list of what was coming next, and Solar, who hadn't been looking at it, was suddenly looking at nothing else. Junpei's anime theme again, because he'd queued it twice. Cherry's second ballad. Hyein's. And at the bottom of the list, the last one, the one nobody had put on, with no artist and no year, just a title in plain small letters, the kind of entry the machine used for songs so old they were in the public domain." },
    // CG: eqx-room-seven (in, art batch 205, Nov 29) — a karaoke room's screen showing a queue of songs, the last entry a plain line with no artist, the room's twelve faces lit by it in the dark, a disco ball turning slowly above.
    { cg: 'eqx-room-seven' },
    { n: "{!*Komoriuta.*!} A lullaby." },
    { cg: null },
    { n: "Haechan saw her see it. He reached over her, without a word, and took the remote off the table, and pressed delete on the last line, and it went. Then he pressed it on Junpei's second anime theme too, and Junpei didn't even complain.", sfx: 'click' },
    { s: 'jihoon', f: 'neutral', t: "...Okay. Back way. There's a back way, right? There's always a back way. Fire stairs. I'm an expert in back ways." },
    { s: 'jaehyun', f: 'neutral', t: "There's a fire door at the end of the corridor. I saw it when we came in." },
    { s: 'yukari', f: 'neutral', t: "Of course you did." },
    { s: 'jaehyun', f: 'neutral', t: "I always look." },
    { n: "They went out the fire door into the alley behind the mall in a line, twelve of them, in the warm May night with the smell of frying and drains, and nobody said why, and nobody looked back at the glass of the lobby on the other side of the building, and at the end of the alley Junpei started singing his anime theme again, at full volume, flat, off-key, all the way up the street to the station, until the rest of them joined in just so he'd stop, and he didn't stop, and they didn't either.", sfx: 'door-open' },
    { n: "Minji, at the back of the line, had her phone up. She was filming the twelve of them singing in the street. She didn't turn it toward the mall once." },
    { n: "Akihiko, who hadn't come because somebody had to keep the dorm, texted at one. *60:56. You're all home? Count yourselves.* And then, because Hanni had told him: *you deleted it. good.*" }
  ] },

  /* ── 5/23 Sun · daytime · the depth of the well ── */
  { id: 'eqx-bt1-depth', date: '5/23', slot: 'after', consumes: true, title: 'how deep', place: 'Gekkoukan High · Courtyard', time: 'Daytime',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', akihiko: 'Akihiko', haechan: 'Haechan', fuuka: 'Fuuka', aigis: 'Aigis' },
    scene: [
    { bg: 'eqx-courtyard-well-day', music: 'mystery' },
    { n: "Mitsuru drove over from the university on Sunday with a coil of surveyor's line in the boot of the car and a twenty-liter bucket of sand, and a permission slip from the principal for the use of the school courtyard on a weekend for *an inspection of historical masonry*, which she'd written herself and which he'd signed without reading because it was on Kirijo paper." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "It was hot. The first properly hot day of the year, the courtyard paving white in the sun and the cicadas not yet started, so the heat had a silence in it, and the well sat in the middle of the empty school like something somebody had put down and forgotten. Moss on the ring. The old plank lid with its gap, the gap Rio's tennis ball had gone through in April and come back out of dry. In daylight it looked like what Mitsuru's slip said it was: historical masonry. A low ring of old stone that nobody could remember being there." },
    { n: "Nobody could. That was what Mitsuru had found out. She'd asked the school's oldest caretaker, and the groundsman before him, and the 1971 plans in the city archive, and a man at the Group who'd poured the foundations of the building behind it. *There's never been a well in that courtyard,* every one of them had said, standing over it, looking at it, *there's never been a well there in my lifetime*, and had seemed to see nothing strange about saying it with their shoes on its moss." },
    { s: 'mitsuru', f: 'neutral', t: "Fuuka says the full moon is Friday and the breathing at the bottom is closer than it was in April. I'd like to know how far down it is before I send anyone into it." },
    { s: 'akihiko', f: 'neutral', t: "We've been down it." },
    { s: 'mitsuru', f: 'serious', t: "You've been down it at night, in the red, holding a rope that isn't attached to anything, with Fuuka in your ear. I'd like one number that comes from a tape measure." },
    { n: "Akihiko didn't argue. He took the coil from her and started paying it out through his hands, a weighted plumb line on the end of it, a lead bob the size of a plum, and lowered it through the gap in the lid while Mitsuru held a clipboard and Aigis stood at the rim with her head slightly tilted, listening to something none of the rest of them could hear. Haechan sat on the edge of the courtyard planter in the shade with his elbows on his knees, watching the line go down." },
    { n: "He didn't like the well in daylight. Solar knew that because he'd said so, once, in April: *at night it's honest. In the daytime it's pretending.* He'd climbed down it alone with no light. He'd climbed up it with her wrist in his hand. He watched Akihiko's hands feed the line into the gap the way you'd watch someone lower a bucket into a well in a story where you already know what's going to come up in the bucket." },
    { s: 'akihiko', f: 'neutral', t: "Fifty meters." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The marks went through his fingers. Red tape every ten meters. Fuuka, on the bench in the shade with her eyes closed, said nothing. Mitsuru wrote." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'akihiko', f: 'neutral', t: "...A hundred." },
    { s: 'akihiko', f: 'serious', t: "A hundred and fifty. It's still going. It's not hitting anything. It's not hitting the sides." },
    { s: 'aigis', f: 'neutral', t: "The line is hanging perfectly straight. There is no draft on it. There is no water. There is {!no bottom!} in range of anything I have." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The coil ran out at two hundred. Akihiko held the end of it, two hundred meters of surveyor's line hanging down into a hole in a school courtyard that every grown-up in the town had looked at and said wasn't there, and it was taut in his hands with the weight of a lead plum on the end of it, and nothing else." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'mitsuru', f: 'neutral', t: "Bring it up." },
    { n: "He brought it up. It took a long time; Haechan came over without being asked and took the coil end from him and wound as Akihiko pulled, the two of them in the sun in silence with the line coming up wet over the stone. It was wet. That was the first thing. It had gone down dry and it came up wet, dripping, and cold, colder than anything in the hot courtyard had a right to be, and the cold came up the line into their hands.", sfx: 'drip' },
    { n: "And the last thirty meters were white." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Frost. Real frost, the soft crystal fur of it, furring the line from the bob up, and when the lead plum came up through the gap in the lid into the hot May sun it was white all over, and smoking, and it smelled of nothing at all, which was worse; frost in May ought to smell of something. Solar's hands knew the cold of it before she did. A cold she'd walked home through, once, late, somewhere, with her breath going up in front of her, though she couldn't have said yet where." },
    // CG: eqx-plumb-frost (in, art batch 205, Nov 29) — a lead plumb bob on a surveyor's line coming up through the gap in an old well's wooden lid into bright summer sun, the last stretch of line and the bob furred white with frost and smoking, two pairs of hands winding the line.
    { cg: 'eqx-plumb-frost' },
    { n: "Haechan let go of the line. He did it quite slowly, finger by finger, and wiped his hand on his jeans, and stepped back from the rim." },
    { s: 'haechan', f: 'serious', t: "...{_That's not well cold._}" },
    { n: "He said it to her, low, in English, so only she would hear. Not a guess; a thing his hands had told him. She'd known it before he said it. She'd known it in hers." },
    { s: 'solar', f: 'neutral', t: "I know." },
    { cg: null },
    { s: 'haechan', f: 'serious', t: "I know you know. I'm saying it so it's not just you." },
    { n: "Mitsuru had come round the rim. She looked at the frosted bob in the sun for a long time with her clipboard against her chest, and then, without a word, took off her driving glove and touched it with one bare fingertip, the way you'd test an iron, and took her finger away, and looked at it, and put the glove back on." },
    { s: 'mitsuru', f: 'neutral', t: "Fuuka." },
    { s: 'fuuka', f: 'sad', t: "...Something's further down than it was. Something new. I can't hear what it is yet. The line got close to it. Not into it. Close." },
    { s: 'mitsuru', f: 'neutral', t: "And on Friday?" },
    { s: 'fuuka', f: 'neutral', t: "On Friday everything's open. That's what full moons are, now." },
    { n: "Mitsuru wrote it down. Solar watched her write the number. *> 200 m.* Underneath, after a pause, *frost (last 30 m).* And then she stopped, and her pen hovered, and she didn't write the other thing, the thing Solar could see in her face she'd thought and decided was not a number." },
    { s: 'mitsuru', f: 'neutral', t: "Four on Friday. Solar. Haechan, because I can't stop him and I'm not going to waste the breath. And two more, and I'd like one of them to be someone who knows whatever's down there, and I won't know who that is until Fuuka can tell me what it is." },
    { s: 'akihiko', f: 'neutral', t: "Me. I want to meet whatever's making my tape longer." },
    { s: 'mitsuru', f: 'neutral', t: "...Fine. That leaves one." },
    { n: "She looked at Solar as if Solar might already know who, and Solar didn't, and found that she was glad not to." },
    { choose: [
      { t: "Whoever it is, let them choose. Don't send them.", then: [
        { s: 'mitsuru', f: 'neutral', t: "I wasn't going to send anyone. Fuuka will say what she hears at breakfast on Friday, and whoever hears it can decide what they do with it." },
        { s: 'fuuka', f: 'neutral', t: "I'll just say it. Whatever it is. That's all I'll do." },
        { s: 'mitsuru', f: 'neutral', t: "That's all anyone should do." }
      ] },
      { t: "(Look at the frost going to water.)", then: [
        { n: "She looked at the bob in the sand instead. The frost was going to water in the heat, bead by bead, and she watched it go and didn't answer, and Mitsuru, who knew a no-answer when she was handed one, wrote something small in the margin of the clipboard that Solar couldn't read, and capped her pen.", sfx: 'drip' }
      ] }
    ] },
    { n: "Akihiko coiled the line in the sun. He did it neatly, elbow to hand, the way he'd been taught to coil a rope in a gym a long time ago, and the wet end soaked his sleeve to the shoulder, and he didn't seem to notice. The frost was gone off the bob. It sat in the bucket of sand, dull and gray and dripping.", sfx: 'soft' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Aigis had not moved from the rim. She was still looking down through the gap in the lid, into the dark, with her head on one side." },
    { s: 'aigis', f: 'neutral', t: "Solar-san. When the line came up. Something let go of it." },
    { s: 'solar', f: 'surprised', t: "...Let go." },
    { s: 'aigis', f: 'neutral', t: "At two hundred meters there was a weight on it that was not the lead. A small one. Perhaps four hundred grams. It was there for eleven seconds. Then it was not. I don't think it was caught on anything. {.I think it was holding on.}." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'aigis', f: 'neutral', t: "I think it let go because we pulled. Gently. The way you let go of someone's hand when they've decided to leave." },
    { n: "Nobody said anything. Haechan, on the planter again, put his head in his hands for a second and then took it out and looked at the sky, at the white hot May sky with nothing in it, as if checking it was still the right way up." },
    { n: "Mitsuru wrote it down. *4 0 0 g. 11 s.* And put the clipboard in the car, and drove them all home with the air conditioning on high and the radio off, and at the dorm she stood by the car in the heat for a moment before she went in, and wiped her bare fingertip on her skirt, slowly, three times, though there was nothing on it." }
  ] },

  /* ── 9/13 Mon · early · the lamps on the bridge ── */
  { id: 'eqx-bt1-lamps', date: '9/13', slot: 'early', consumes: true, title: 'one more lamp', place: 'Moonlight Bridge', time: 'Early Morning',
    cast: { solar: 'Solar', akihiko: 'Akihiko', haechan: 'Haechan' },
    scene: [
    { bg: 'eqx-moonlight-bridge-dawn', music: 'mystery' },
    // BG: eqx-moonlight-bridge-dawn (in, art batch 205, Nov 29) — Moonlight Bridge at first light in September, the long span empty, a row of tall lamp posts still lit and going pale, the bay flat and grey, mist on the water.
    { n: "Akihiko ran the bridge at five every morning, there and back, and had since April, and since the twenty-seventh of August he'd been running it with Solar." },
    { n: "On the twenty-sixth her father, the one from New York, had looked at her across a breakfast table and said, mildly, in the voice he used for things that were not mild, that she looked like she wasn't getting enough exercise, and she'd been out of the door at four fifty the next day before she could think about why." }, // Dec 12 2026 (review) (she first ran the day after the 8/26 breakfast)
    { n: "Haechan came on Mondays. He said it was because Monday was the only day he could stand it." },
    { n: "He ran like somebody who'd learned to run in order to get away from things and had never once in his life run toward one, all elbows, swearing in two languages by the halfway lamp, and Akihiko, who could have lapped him twice, slowed down every Monday without comment and ran at his shoulder.", sfx: 'run-concrete' },
    { s: 'haechan', f: 'serious', t: "I'm dying. I'm actually dying. Tell my mother— no, don't tell my mother anything. Tell Hanni I want my rota slots to go to someone who deserves them." },
    { s: 'akihiko', f: 'neutral', t: "We're not at the middle yet." },
    { s: 'haechan', f: 'serious', t: "We're at *my* middle. Everyone's got their own middle." },
    { n: "The bridge at dawn in September was the emptiest place in the town. A long gray span over gray water, the mist lying flat on the bay, the first monorail not running yet." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And the lamps still on, the tall pale lamps down both sides of the deck going paler and paler as the sky came up behind them until you couldn't tell if they were lit or only white." },
    { n: "Their feet on the walkway. Their breath. A gull. That was all.", sfx: 'steps-concrete' },
    { n: "Akihiko was counting. He always counted; he counted strides and lamps and seconds and the red hour on his tape, the way some people bite their nails. But this morning, at the middle of the bridge, where the span peaked, he stopped. Not slowed. Stopped, as he'd stop in a ring when the bell went, all at once, his hands still up." },
    { s: 'akihiko', f: 'serious', t: "...{!Thirty-one.!}" },
    { s: 'solar', f: 'neutral', t: "What?" },
    { s: 'akihiko', f: 'serious', t: "Lamps. From the Iwatodai end to the middle. It's thirty. It's been thirty since I started running this bridge. I count them every morning." },
    { s: 'akihiko', f: 'neutral', t: "It was thirty on Friday. It was thirty on Saturday. Yesterday I got thirty-one and I thought I'd counted wrong. I've never counted wrong." },
    { n: "Haechan had his hands on his knees, getting his breath back, and looked up at that, and didn't make a joke." },
    { n: "They went back to the Iwatodai end and did it again, walking. Akihiko walked it the way he'd walk a ring before a fight, slow, touching each lamp post as he passed with his open hand. Solar counted with him, under her breath. Haechan walked behind them on the rail side, quiet.", sfx: 'metal' },
    { n: "Twenty-nine. Thirty." },
    { n: "Thirty-one." },
    { n: "It was the same as the others. That was what made her stomach drop. If it had been different she could have thought, somebody's put a new one in; the city, the Group, a contractor at night." },
    { n: "But it was the same tall gray post with the same rust at the base and the same small dented plate with a number stamped on it, and the number on the plate was thirty. And the one before it, which she'd just touched, was thirty too." },
    { n: "Two thirties, one after the other, the second one a little newer-looking, as if it had been copied from the first by someone who'd only seen it once." }, // Dec 13 2026 (Kat's answers) (American spelling)
    // CG: eqx-one-more-lamp (in, art batch 205, Nov 29) — Akihiko's open hand flat on a grey lamp post on Moonlight Bridge at dawn, a small stamped number plate under it, the same number visible on the post behind, mist on the bay, Solar and Haechan watching.
    { cg: 'eqx-one-more-lamp' },
    { n: "And it wasn't lit. Every other lamp on the bridge was burning pale in the dawn. This one was dark, and cold to touch, and when she looked up at the glass at the top of it, there was nothing in it at all, not even a bulb. Just glass, and the gray sky through it.", sfx: 'glitch' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'haechan', f: 'neutral', t: "...It's {_getting longer_}." },
    { s: 'akihiko', f: 'serious', t: "One lamp. That's ten meters." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { cg: null },
    { s: 'haechan', f: 'serious', t: "Not the lamp. The bridge. It's getting longer and somebody's filling in the gap so we don't notice. Badly. Like when you copy someone's homework and change one word." },
    { n: "Solar crouched by the base of it, because something had caught her eye, and found it in the gap between the post and the rail, snagged on a rough patch of the paint: a single hair. Long. Pale, almost white, coarse and very straight, much too long to be anyone's." },
    { n: "It moved in the wind off the bay. When she drew it out between two fingers it was more than half a meter, and it didn't curl or kink at all, and it smelled, faintly, of something resinous and sweet, like pine sap." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Bow hair. She knew it as you know something you've only seen once, from close up, in a very bad moment. Horsehair, from a bow, one strand of it come loose and caught here, at the end of something played hard." },
    { s: 'akihiko', f: 'neutral', t: "...{.She was here.}. The violinist. Last night." },
    { s: 'solar', f: 'neutral', t: "Viola." },
    { s: 'akihiko', f: 'neutral', t: "What's the difference." },
    { s: 'solar', f: 'sad', t: "It's bigger. It's lower. Nobody ever remembers it's there." },
    { n: "He looked at her for a moment, and then away, at the bay, where the mist was coming apart on the water. Haechan had come round to her side." },
    { n: "He looked at the hair in her fingers and then at her face, and she saw him decide not to ask how she knew about violas, or whose, because she'd told him once, in the red, on the seventh stair, about a woman in a blue coat on a platform in another March, in a dark that was green then, and he'd remembered every word." },
    { choose: [
      { t: "(Wind the hair round your finger and keep it.)", flag: 'eqx-bt-hair-kept', then: [
        { n: "She wound it round her finger, round and round, until it was a pale ring, and slipped the ring off into the coin pocket of her running shorts. It was a stupid thing to keep. She kept it." },
        { n: "She didn't know what she wanted it for, except that somebody had been on this bridge last night, at the very middle of it, playing so hard a hair came off her bow, and nobody had been here to hear her, and somebody should have something of it." },
        { s: 'haechan', f: 'neutral', t: "...You're gonna put that in a book. Like a flower." },
        { s: 'solar', f: 'neutral', t: "Maybe." },
        { s: 'haechan', f: 'sad', t: "Okay. Okay. Just checking it's the kind of thing you keep and not the kind of thing you follow." }
      ] },
      { t: "(Let it go off the rail.)", then: [
        { n: "She held it up over the rail and opened her fingers, and the wind off the bay took it, and it went out over the water, white, turning, a long way, much further than a hair should go, as if something were drawing it, and she lost it in the mist." },
        { n: "Haechan watched it go. He put his hand on the rail beside hers, not on it, beside it, an inch away, and they stood there until Akihiko said it was ten to six and they'd be late." } // Dec 12 2026 (review) (they set out at five; the run and two counts take longer than ten minutes)
      ] }
    ] },
    { n: "Akihiko took out his phone and photographed the plate on the extra lamp, and the plate on the one before it, and then, after a second, the whole bridge, end to end, from the middle, as if he could pin it down that way.", sfx: 'click' },
    { s: 'akihiko', f: 'neutral', t: "I'll count again tomorrow. If it's thirty-two, I'll—" },
    { n: "He didn't finish. He didn't know what he'd do. Solar watched him not know, which on Akihiko was a thing that happened in the shoulders." },
    { choose: [
      { t: "Tell Mitsuru. Today. Put it on her board.", flag: 'eqx-bt-lamps-told', then: [
        { s: 'akihiko', f: 'neutral', t: "...Yeah. Yeah. She'll want the plates. She'll want to know what the numbers say." },
        { n: "He sent it from the middle of the bridge, the two photos and one line, and by the time they were back at the dorm there was a reply waiting, three words, the way Mitsuru answered things she'd already thought about and didn't like: *Count it daily.*" },
        { n: "At breakfast the whiteboard in the lounge had a new column, in red marker, under *HOUR*, headed *BRIDGE (lamps, Iwatodai end → middle)*, with two numbers in it: *30 (9/11)*, *31 (9/12, 9/13)*." }
      ] },
      { t: "Count it with me tomorrow. Then we'll know it's not just you.", then: [
        { s: 'akihiko', f: 'happy', t: "...You're up at four fifty anyway." },
        { s: 'solar', f: 'neutral', t: "I'm up at four fifty anyway." },
        { s: 'haechan', f: 'serious', t: "I'm not. For the record. Mondays. That's my whole contribution to science." },
        { n: "She counted it with him on Tuesday. Thirty-one. On Wednesday, thirty-two, and the new one was darker than the last, and its number plate was blank." }
      ] }
    ] },
    { n: "They ran back toward the Iwatodai end with the sun up, Haechan swearing, Akihiko at his shoulder, Solar behind, and she didn't look back at the dark lamp, and her finger, or the place on her finger where the hair had been, felt cold the whole way to school.", sfx: 'run-concrete' } // Dec 12 2026 (review) (the dorm is at the Iwatodai end)
  ] },

  /* ── 9/15 Wed · evening · the night shift at the gate ── */
  { id: 'eqx-bt1-night-shift', date: '9/15', slot: 'evening', consumes: true, title: 'three men at the gate', place: 'The Oka Boarding House · Gate', time: 'Evening',
    cast: { solar: 'Solar', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim', 'solji-runners': 'Solji', 'miyeon-strangers': 'Miseon', mrsoka: 'Mrs. Oka', hanni: 'Hanni', ishida: 'Ishida', 'kubo-ryota': 'Kubo', sakai: 'Sakai' },
    scene: [
    { bg: 'eqx-oka-gate', music: 'tender' },
    { n: "The three men from the Group stood their shifts at the boarding-house gate in turn, but on Wednesdays, for some reason nobody had planned, all three of them were there at nine, because Ishida's came on and Sakai's didn't end and Kubo had nowhere better to be." },
    { n: "Solar walked down on Wednesday evening with a thermos because Hanni had put *GUARDS — TEA — WEDS* on the rota in August in a fit of something Solar didn't quite understand and hadn't asked about." },
    { n: "And because her mothers were in that house, all three, and walking down there at nine to see the light in the upstairs window where they slept was a thing her body did now whether she decided to or not." },
    { n: "Koromaru walked her down. The rule was twos after dark, and Hanni had looked at the rule, and at the dog, and ruled that he counted. He lay down on the far side of the street with his chin on his paws, facing the gate, and wouldn't come any nearer to it." },
    { n: "The river street was warm and close and smelled of cut grass and the water. The persimmons on the tree over the wall had gone from green to the first faint orange, small and hard, and the cicadas had nearly stopped." },
    { n: "The three men were standing under the lamp at the gate in their dark suits with their jackets off, because Ishida had decided at eight that it was too hot for jackets and that he'd answer for it." },
    { n: "Ishida was fifty-four and had two daughters, which Solar knew because he'd said so the first morning, in August, when Mr. Kim had asked him in English and hand gestures how many children he had. He'd held up two fingers and then, after a moment, a photo on his phone, two girls in school uniform squinting into the sun." },
    { n: "Mr. Kim had looked at it for a long time and then put his hand on his shoulder and said, in Korean, *good. good. daughters,* in the tone of a man saying *my condolences*." },
    { n: "Kubo was twenty-six and round-faced and had an earpiece that never stayed in, and a mother in Okayama he phoned every Sunday whom he described, in detail, to anyone who'd stand still. Sakai was thirty-eight and tall and had said, by Solar's count, eleven words since August, four of them *good evening*." },
    { s: 'kubo-ryota', f: 'happy', t: "Ah. The tea girl." },
    { n: "He said it in English, proudly; Mr. Kim had been teaching him. He bowed, and the earpiece fell out, and he caught it, and Ishida sighed." },
    { s: 'solar', f: 'happy', t: "Good evening, Kubo-san. Ishida-san. Sakai-san." },
    { s: 'ishida', f: 'neutral', t: "Solar-san. You don't have to do this every week." },
    { s: 'solar', f: 'neutral', t: "It's on the rota. I don't argue with the rota." },
    { n: "She poured. Ishida took his black. Kubo took his with three sugars from a paper twist he kept in his breast pocket for exactly this purpose.", sfx: 'clink' },
    { n: "Sakai took his and held it and didn't drink it, as he always did, and at the end of the night, as he always did, he would give it back to her full, and cold, and bow. She'd stopped asking why." },
    { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', soft: true },
    { n: "Mr. Kim came out at nine fifteen in his fleece, with a plate of toast.", sfx: 'plate' },
    { n: "Nobody had ever been able to stop Mr. Kim feeding people. He'd fed Kubo toast on the first morning against orders and he'd been feeding him toast every evening since, cut in triangles, with butter and sugar on it the way, he said, he'd done it for Solar when she was small and wouldn't eat anything else." },
    { n: "Kubo had given up refusing after the third day and now just held out his hands." },
    { s: 'kim-dad', f: 'happy', t: "Kubo-ssi. Eat. You're too thin. Your mother in Okayama, she sees you like this, she cries." },
    { n: "Kubo understood about one word in four and all of the tone. He took the toast with both hands and bowed over it and answered in very careful Korean, the one phrase Mr. Kim had taught him." },
    { s: 'kubo-ryota', f: 'happy', t: "I will eat well." },
    { n: "Mr. Kim beamed at him like he'd won something." },
    { s: 'kim-dad', f: 'neutral', t: "Solar-ya. Tell him. Tell him his mother called me." },
    { s: 'solar', f: 'surprised', t: "...She didn't call you, Appa." },
    { s: 'kim-dad', f: 'neutral', t: "She called me in my heart. Every mother calls every father in his heart. She said, feed him. Tell him." },
    { s: 'solar', f: 'happy', t: "Kubo-san. He says your mother called him. In his heart. She says you're to eat." },
    { n: "It was the Japanese for it, more or less. Kubo laughed so hard he had to put the toast down on the wall." },
    { n: "Then the mothers came out, all three, the way they came out of anywhere now: one, and the other two following within a minute as if pulled on the same string." },
    { n: "Miseon first, in her house cardigan, carrying a cup of barley tea for Ishida. She'd decided in August that Ishida was hers to give tea to and had done it every night since in silence, both hands, a slight bow, and Ishida, who was older than her, took it each time with an expression that was almost unbearable to look at." },
    { n: "Then Solji, in the cream cardigan, reading glasses on her head, with a sweater over her arm." },
    { s: 'solji-runners', f: 'neutral', t: "It's getting cold at night. He's going to get sick standing out here in his shirt. Tell him, honey. I don't know the word for *idiot* in Japanese." },
    { s: 'solar', f: 'neutral', t: "You don't need it. It's all in your face, Mom." },
    { n: "Solji held the sweater out to Sakai. Not Kubo; Sakai, the silent one, who was tallest and whom nobody ever offered anything because he so obviously didn't want it. He looked at the sweater. He looked at Solji." },
    { n: "And then, very slowly, he set his cold untouched tea on the wall, and took the sweater, and put it round his shoulders, sleeves hanging, like a schoolboy, and stood there in it.", sfx: 'set-down' },
    { s: 'sakai', f: 'neutral', t: "...Thank you." },
    { n: "It was the most he'd said in a week." },
    { n: "Mrs. Kim came last, as she always came last, with her handbag, though she was only going as far as the gate, because Mrs. Kim did not go to a gate without a handbag. She looked at all of it, the toast and the tea and the sweater and her husband beaming." },
    { s: 'kim-mom', f: 'neutral', t: "They're going to adopt all three. You know that. I'll come home and there'll be three Japanese men at my table." },
    { s: 'solar', f: 'happy', t: "You'd feed them." },
    { s: 'kim-mom', f: 'neutral', t: "Of course I'd feed them. I'm not an animal." },
    { n: "For a minute, under the lamp, it was the nicest thing in the world. A gate on a warm night, three languages, a plate of sugar toast." },
    { n: "Solar stood in the middle of it with the thermos and felt the warmth go into her through her ribs and sit there, and let it, which she didn't let herself do very often, and that was when Mrs. Oka came down the path." },
    { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', music: 'eerie', soft: true },
    { n: "She came with a tray. She always came with a tray. Three bowls on it, lidded, steaming, and three pairs of chopsticks, and her gloves white in the lamplight with the flour on the cuffs.", sfx: 'clink' },
    { s: 'mrsoka', f: 'happy', t: "There you are. All three of my gentlemen, out here in the night, keeping us all safe. You must be starving. I've made you a little something. Just rice and egg. Just a bowl." },
    { n: "She stopped at the gate. Not outside it. Just inside, on her own path, at the edge of her own ground, with the tray held out across the line of the gate as if across a counter." },
    { n: "Ishida bowed. He said it properly, as he'd been told to say it." },
    { s: 'ishida', f: 'serious', t: "We're very grateful, Oka-san. We've been instructed not to accept food on duty." },
    { s: 'mrsoka', f: 'neutral', t: "Instructed. Oh, I know. I know. Kirijo-sama's very careful with you all. She's quite right." },
    { s: 'mrsoka', f: 'neutral', t: "But it's only a bowl. And you're standing out here for my family. Won't you stay for a bowl, Kubo-kun? Just one. {!Your mother!} would want you to eat something hot." },
    { n: "She hadn't been told about the mother in Okayama. Solar knew she hadn't, because Kubo told everyone about his mother and he'd never once been past the gate; he stood out here; she stood in there." },
    { n: "Kubo didn't notice. Kubo was twenty-six and had been standing outside in the night since August eating toast off a stranger's father's plate, and a woman who looked like every kind woman he'd ever known was holding out a hot bowl to him and saying *your mother*." },
    { n: "Solar saw it go into him. Under the ribs. The way it had gone into her in a kitchen in April." },
    { choose: [
      { t: "(Step in front of him and take the bowl off the tray yourself.)", flag: 'eqx-bt-bowl-taken', then: [
        { n: "She stepped in before he could move, smiling, the party smile, and lifted the bowl off the tray with both hands." },
        { s: 'solar', f: 'happy', t: "I'll carry it for him. He's got his hands full of toast." },
        { n: "She held it, and didn't give it to him." },
        { n: "Mrs. Oka looked at her over the tray. Only for a second. Nothing in her face moved. Then she laughed, warm, easy." },
        { s: 'mrsoka', f: 'happy', t: "What a good girl you are. Always looking after everyone." },
        { n: "She turned and went back up the path with the other two bowls still on the tray, humming." },
        { n: "Later, on the way home, Solar poured the egg and rice into the gutter at the end of the street, all of it, and left the bowl on the curb. It was the only thing she could think of." },
        { n: "And at eleven, from the bend in the river street, looking back as she always did, she saw Kubo through the gate in the lamplight, on the wrong side of it, sitting on the boarding-house step with a bowl in his lap and chopsticks in his hand, eating, and Mrs. Oka standing behind him on the step with one gloved hand resting lightly on his head." } // Dec 12 2026 (review) (the bowl can't go in the gutter and stay on the kerb) · Dec 13 2026 (Kat's answers) (American spelling)
      ] },
      { t: "Kubo-san. You were told no.", then: [
        { n: "She said it quietly, in Japanese, and he looked at her, startled, a boy caught reaching for something; and for a second she thought it would be enough." },
        { s: 'mrsoka', f: 'neutral', t: "Oh, but it's {_only a bowl_}." },
        { n: "Very gently. Kubo looked back at her, and at the bowl, and at Ishida, who was looking at the ground, and at Sakai in Solji's sweater, who was looking at Solar, and he smiled, apologetic, the smile you give a friend who's being sweet but a bit much." },
        { s: 'kubo-ryota', f: 'happy', t: "Just one. Yes. Thank you. Just one. I'll stay for one." },
        { n: "He took the bowl across the gate. Mrs. Oka let go of it a moment after he had it, so that for a second they were both holding it, and then she let go." },
        { s: 'ishida', f: 'sad', t: "...Out here, Kubo. You eat it out here, where I can see you." },
        { s: 'kubo-ryota', f: 'neutral', t: "Yes, sir. Of course, sir." }
      ] },
      { t: "(Do nothing. Watch.)", then: [
        { n: "She did nothing. She watched Kubo take the bowl across the gate and lift the lid and breathe in the steam and close his eyes." },
        { s: 'kubo-ryota', f: 'happy', t: "Yes. Thank you. I'll stay for one." },
        { n: "He ate the way a boy eats at his mother's table after a long time away, fast, bent over it, and Mrs. Oka watched him do it across the gate with her hands folded on her apron and an expression of the most complete and tender satisfaction Solar had ever seen on a human face." },
        { s: 'mrsoka', f: 'happy', t: "And you, Ishida-san? Sakai-san? It'll only go cold." },
        { s: 'ishida', f: 'serious', t: "No. Thank you, Oka-san." },
        { n: "Sakai didn't answer at all. He looked at the tray until she took it away, back up the path with the two full bowls on it, humming, and the gate swung shut behind her with its small wooden knock.", sfx: 'creak' }
      ] }
    ] },
    { n: "Nobody at the gate said anything about it after. Mr. Kim took his plate in. The mothers went in after him, Solji last, with her hand on the gatepost, looking back once at Sakai in her sweater with the sleeves hanging." },
    { s: 'solji-runners', f: 'happy', t: "You keep that. It's cold at night. I've got a hundred." },
    { n: "Sakai bowed, very low, lower than he'd bowed to Mitsuru, and stayed down until the door had shut.", sfx: 'door-close' },
    { n: "When Solar collected the cups at the end of the night, his was on the wall, full and cold, as always. He gave it back to her with both hands. Then, for the first time, he spoke to her in English, slowly, as if he'd been practicing." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'sakai', f: 'neutral', t: "The old hour was green. {.It did not hum.}." },
    { n: "She waited. He looked at the cup in her hands, and then at the dark over the water, and went back to Japanese." },
    { s: 'sakai', f: 'neutral', t: "Good night, Solar-san." },
    { n: "That was more than he'd said to anyone since August, and he turned back to the dark of the river with Solji's sweater round his shoulders." },
    { n: "Koromaru got up when she crossed the street, and walked on the river side of her the whole way back. Hanni was waiting at the top of the hill under the dorm's porch light, which she hadn't been asked to do.", sfx: 'steps-concrete' },
    { s: 'hanni', f: 'neutral', t: "How were they." },
    { s: 'solar', f: 'neutral', t: "Kubo's mother called my dad in his heart." },
    { s: 'hanni', f: 'sad', t: "...Okay. I'm putting the tea on the rota for every night." },
    { n: "Akihiko's text came at one. *66:48.* Then, a minute later, *32 lamps.*" }
  ] },

  /* ── 9/18 Sat · after school · three mothers, three mirrors ── */
  { id: 'eqx-bt1-three-mirrors', date: '9/18', slot: 'after', consumes: true, title: 'three mirrors', place: 'Paulownia Mall · Boutique', time: 'After School',
    cast: { solar: 'Solar', 'solji-runners': 'Solji', 'miyeon-strangers': 'Miseon', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { bg: 'paulownia-mall', music: 'tender' },
    { n: "Her mothers had decided she needed something to wear to the moon." },
    { n: "Not decided together; they never decided anything together, they didn't need to. Solji had said it at breakfast on Thursday, looking at Solar's school blouse over her rice with the expression she used to use on her closet at home, *honey, you can't sit under the harvest moon in that*." },
    { n: "Miseon had said nothing, and that night had left a folded paper bag outside Solar's door at the dorm with a hair ribbon in it, plain, dark green, silk." },
    { n: "And Mrs. Kim had simply phoned the dorm on Friday and said, in the tone of a woman booking a dentist, *tomorrow, one o'clock, the mall, all four of us, don't be late,* and hung up before Solar could say anything at all." },
    { n: "So on Saturday after school she stood at the fountain in Paulownia Mall in her uniform at five to one, and they came across the atrium toward her, all three, at exactly the same time from three different directions, as if they'd arranged it, which they hadn't." }, // Dec 12 2026 (review) (not in a row if from three directions)
    { n: "They stopped in front of her, and looked at each other, and then at her, and she felt so loved she wanted to sit down on the edge of the fountain." },
    { s: 'kim-mom', f: 'neutral', t: "You're early. Good." },
    { s: 'solji-runners', f: 'happy', t: "She's always early. She gets it from me." },
    { n: "Mrs. Kim looked at her, at Solji, for a second, in a way that said *she gets it from me*, and decided not to say it out loud. Miseon, standing a little apart in her good gray jacket with her handbag held in front of her in both hands, smiled very slightly at the floor, which was Miseon laughing." },
    { place: 'Paulownia Mall · Boutique', time: 'After School', bg: 'eqx-boutique-fitting-room', soft: true },
    // BG: exists (eqx-boutique-fitting-room); a small boutique's fitting area with a tall three-panel mirror.
    { n: "The shop was on the second floor, small, expensive, the kind of shop Mrs. Kim had obviously found by walking past every shop in the mall once and choosing on sight." },
    { n: "A girl at the counter who bowed too much, rails of good cotton and linen, a little fitting room at the back with a curtain and a tall mirror in three panels so you could see yourself from three sides at once." },
    { n: "Each of them went to a different rail. Solar watched them do it. She watched three women who had raised her, in three houses, in three languages, three different girls, cross a small shop in Iwatodai without a word and go each to a different wall, and come back each with one thing over her arm, and hold it out." },
    { n: "Solji's was a dress. Pale blue, a sundress with a little cardigan, very pretty, the kind of thing she'd have bought for Solar for a garden party back home, a dress that said *we are a nice family and we are at a nice party and everyone is looking at us and that's fine*." },
    { n: "Miseon's was a yukata. Dark, nearly black, with a pattern of tiny white rabbits so small you had to be close to see they were rabbits, and a plain green obi. She held it out without saying anything." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...For the moon. There's a rabbit in the moon." },
    { n: "She said it in Korean, very low, and looked away, as if she'd said too much." },
    { n: "Mrs. Kim's was jeans. A good dark pair, and a soft gray sweater with a high neck, and a jacket, and she held them out like a warrant." },
    { s: 'kim-mom', f: 'neutral', t: "It's going to be cold by the sea after dark. Nobody thinks about that. Everybody wants to be pretty at a moon-viewing and then they freeze and get sick and I have to come and get them." },
    { s: 'solji-runners', f: 'neutral', t: "She can be pretty and warm." },
    { s: 'kim-mom', f: 'neutral', t: "She can be *warm*. Pretty is her own business." },
    { n: "Solar tried them all on. She had to; there was no world in which she didn't. She went into the little fitting room behind the curtain three times and came out three times and stood in front of the three-panel mirror, and three mothers sat on the little velvet bench behind her in a row and looked at her.", sfx: 'cloth' },
    { n: "In the mirror she could see all of them at once, herself from three sides and them behind her, three faces in three panels, one in each." },
    // CG: eqx-three-mirrors (in, art batch 224, Dec 4; on through the yukata, off before the jeans) — Solar in a dark rabbit-print yukata in front of a tall three-panel fitting-room mirror, three women seated on a velvet bench behind her reflected one in each panel, each looking at her differently.
    { cg: 'eqx-three-mirrors' },
    { n: "In the blue dress Solji's face did something soft and pleased and a bit sad, the face of a woman seeing a photo she'd always meant to take." },
    { s: 'solji-runners', f: 'happy', t: "Oh. Oh, look at you. Turn around, honey. Let me see the back." },
    { n: "In the yukata, Miseon stood up from the bench without meaning to, and came behind her, and retied the obi, which was perfectly tied already, with small quick hands, not looking at Solar's face in the mirror at all, only at the knot." },
    { n: "Her knuckles were cold through the cotton. She smelled of barley tea and the boarding house's soap. When the knot was done she rested two fingers on it a moment, as if it might come undone if she let go, and then went back to the bench." },
    { cg: null },
    { n: "And in the jeans and the gray sweater, Mrs. Kim looked at her for a long time with her mouth pressed flat." },
    { s: 'kim-mom', f: 'sad', t: "...There she is." },
    { n: "She said it roughly, and looked at her handbag." },
    { n: "Solar stood in the jeans in front of the mirror with all three of them in it, one in each panel behind her, and for one breath she was so happy it hurt, low in her stomach, like hunger." },
    { n: "Then it went wrong, very slightly, the way things here did." },
    { n: "It was only a second. Less. She was looking at the three of them in the glass, and they were looking at her, and then, in the mirror, {|}all three of them weren't." },
    { n: "All three, at once, had turned their heads, very slightly, toward the shop's door, the way you turn when someone says your name across a room. In the mirror. Only in the mirror.", sfx: 'glitch' },
    { n: "She turned round. On the bench, all three of them were looking at her, exactly as they had been, Solji smiling, Miseon with her hands in her lap, Mrs. Kim with her handbag. Nobody had turned anywhere." },
    { n: "She looked back at the glass. Three mothers, looking at her. Nothing at the door. The girl at the counter folding a scarf." },
    { s: 'solji-runners', f: 'neutral', t: "...Honey? What is it?" },
    { s: 'solar', f: 'neutral', t: "Nothing. I thought somebody came in." },
    { place: 'Paulownia Mall · Fountain', time: 'After School', bg: 'paulownia-atrium', soft: true },
    { n: "They had cake after, at a café by the fountain, four of them at a table for two with a fifth chair pulled up for the bags, and they were happy, they were easy, the three of them talking across her and round her in Korean and English and the Korean that was Solji's, the careful American Korean with the wrong endings." },
    { n: "Mrs. Kim corrected it, and Solji laughed, and Miseon translated Mrs. Kim's corrections back into Solji's English, which none of them had asked her to do and which made all three of them laugh at once." },
    { n: "It was Solji who said it. Over the cake. Lightly, as she said things she'd been thinking about for days and didn't want anyone to know she'd been thinking about." },
    { s: 'solji-runners', f: 'neutral', t: "I keep having this dream. Isn't that silly? Every night since we got here, nearly. You're little. Five, maybe." },
    { s: 'solji-runners', f: 'neutral', t: "You're outside a door. My bedroom door, at home, the old house, before the move. And you're knocking. And you say {.*Mommy, let me in*.}." },
    { s: 'solji-runners', f: 'sad', t: "And I'm so tired. I'm so tired in the dream. And I say, *in a minute, sweetheart*. And I wake up." },
    { n: "She laughed, and put a bit of cake in her mouth. Mrs. Kim had put her fork down.", sfx: 'clink' },
    { s: 'kim-mom', f: 'neutral', t: "...The bathroom door." },
    { s: 'solji-runners', f: 'surprised', t: "What?" },
    { s: 'kim-mom', f: 'neutral', t: "In mine she's at the bathroom door. The old apartment. I'm in the bath. She's five, she's got the hiccups, she says *Mom, let me in*. And I say *wait*. I always say wait. I never open it." },
    { n: "She said it in Korean, flatly, looking at her cake. Solji didn't need it put into English; nobody at this table needed anything put into anything, not since August. Her face changed, slowly, from the eyes down." },
    { n: "They both looked at Miseon." },
    { n: "Miseon was holding her cup in both hands. She didn't say anything for a while. When she did it was so low Solar had to lean in to hear her over the fountain." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...The kitchen door. At night. With the light on behind her. She says {_*eomma*_}." },
    { s: 'miyeon-strangers', f: 'sad', t: "I'm doing something with my hands and I say *just a minute*. Every night I say just a minute." },
    { n: "Nobody said anything. The fountain ran. A child went past their table with a balloon, shrieking, and a mother after it." },
    { s: 'solji-runners', f: 'neutral', t: "...Well. That's— that's a mom dream, isn't it. That's a very normal mom dream. We all have that one. We all felt like we said *in a minute* too much." },
    { s: 'kim-mom', f: 'neutral', t: "I didn't say it too much. I said it the right amount." },
    { s: 'kim-mom', f: 'sad', t: "...It's a stupid dream. I want to open it. In the dream. Every night I want to open it and I don't know why I don't." },
    { n: "Solar sat between them with her fork in her hand and the cake going dry in her mouth and didn't say: *I've never once in any of my lives knocked on a door and said let me in.* She didn't say it because it wasn't true, quite. She'd been five three times. She couldn't remember." },
    { n: "And under the table her knee had started to shake, and she put her hand flat on it, and held it still, like she always did." },
    { choose: [
      { t: "(Take Miseon's hand on the table, then Solji's, then Mrs. Kim's.)", then: [
        { n: "She put her hand on Miseon's on the table first, because Miseon's was nearest and because Miseon would never in a hundred years have reached for hers, and Miseon looked down at it as if a bird had landed there. Then Solji's, with her other hand." },
        { n: "And Mrs. Kim looked at the two of them, and huffed, and put her own hand on top of all of it, heavy and warm, the hand of a woman holding a stack of papers down in a wind." },
        { s: 'kim-mom', f: 'neutral', t: "There. Now nobody's at any door. Eat your cake." }
      ] },
      { t: "If I ever knock, open it. Even if you're tired. I'll be worth it.", then: [
        { n: "She said it lightly, a joke, the brightest thing she could find, and it came out wrong, too big, and all three of them looked at her." },
        { ifFlag: 'eqx-bt-b5-never-knock', then: [{ n: "Two weeks ago she'd told her mothers the opposite, in the dorm lounge, in front of everybody: *if you hear me at a door in the red, it isn't me.* Mrs. Kim's eyes said she remembered. Nobody said so." }] },
        { n: "Then Solji laughed, wet-eyed." },
        { s: 'solji-runners', f: 'sad', t: "You were always worth it, honey. That's the problem. You were always worth it and I was always tired." },
        { s: 'kim-mom', f: 'serious', t: "I'll open it. I'll open every door. Don't be stupid." },
        { n: "Miseon said nothing. Later, at the escalator, she took Solar's sleeve." },
        { s: 'miyeon-strangers', f: 'serious', t: "I'll open it. {|}Next time. I promise." },
        { n: "Solar didn't know why the promise made her so cold. It was the warmest thing anyone had said to her all week." }
      ] }
    ] },
    { n: "They'd bought everything, in the end. All three outfits. Mrs. Kim had paid for all of it before anybody could stop her, with a card that had no business working in this town, and the girl at the counter had folded the three outfits into three bags with tissue.", sfx: 'bag' }, // Dec 12 2026 (review) (they are already at the cafe with the bags: past perfect)
    { n: "At the fountain, handing them to her, each mother gave her one bag and held on to it a second longer than she needed to." },
    { choose: [
      { t: "(For the moon, the blue dress. Solji's.)", flag: 'eqx-bt-moon-solji', then: [
        { s: 'solji-runners', f: 'happy', t: "With the little cardigan. You have to wear the little cardigan, honey, or it's just a dress." },
        { s: 'kim-mom', f: 'neutral', t: "She'll freeze." },
        { s: 'solji-runners', f: 'happy', t: "Then I'll lend her one of mine. Over the top." },
        { s: 'kim-mom', f: 'neutral', t: "That's worse. That's two cardigans." },
        { n: "They argued about it all the way down the escalator, happily." }
      ] },
      { t: "(For the moon, the rabbit yukata. Miseon's.)", flag: 'eqx-bt-moon-miseon', then: [
        { n: "Miseon didn't say anything. She took the green ribbon out of her own handbag, the one she'd left outside Solar's door in a paper bag, which Solar had left in her room, and which Miseon had evidently gone and got." },
        { n: "She put it in the yukata bag on top of the tissue, and folded the top of the bag over twice.", sfx: 'bag' }
      ] },
      { t: "(For the moon, the jeans and the gray sweater. Mrs. Kim's.)", flag: 'eqx-bt-moon-kim', then: [
        { s: 'kim-mom', f: 'neutral', t: "Good. Sensible. You'll be the only warm person at the whole thing and you'll thank me." },
        { n: "She didn't smile. She looked at the bag for a long time, though, on the escalator, and then at the back of Solar's head, and once, at the bottom, Solar caught her in the glass of the shop window doing it." }
      ] },
      { t: "(For the moon, a bit of all three.)", flag: 'eqx-bt-moon-all', then: [
        { s: 'solar', f: 'happy', t: "The jeans. And the green ribbon in my hair. And the little blue cardigan over the sweater." },
        { n: "All three of them looked at her as if she'd lost her mind, and then at each other, and then all three, at once, gave up." },
        { s: 'solji-runners', f: 'happy', t: "She'll look ridiculous." },
        { s: 'kim-mom', f: 'neutral', t: "She'll look like us." }
      ] }
    ] },
    { n: "On the way out, Solar passed the shop window on the second floor, the one with the dark glass that showed the atrium behind her like a mirror, and looked, because she couldn't not." },
    { n: "Four of them on the escalator. Her, and three mothers behind her on the steps, carrying bags. In the glass, all four of them looking forward. She watched until they'd gone down past the edge of it. Nobody turned toward any door." },
    { n: "Akihiko texted the hour at one. *67:01.* And, underneath, the bridge: *33.*" }
  ] },

  /* ── 9/19 Sun · late · the roof, four nights from the moon ── */
  { id: 'eqx-bt1-moon-roof', date: '9/19', slot: 'late', consumes: true, title: 'four nights out', place: 'Iwatodai Dorm · Roof', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'iwatodaidorm-roof-night', music: 'night' },
    { n: "The moon was four nights from full and so big already over the bay that it looked fake, a stage moon, hung too low on a wire, yellow-white and pocked and close enough that she felt she could see the rabbit Miseon had talked about, pounding rice." },
    { n: "Haechan was already on the roof when she came up at eleven. She'd known he would be. He was lying on his back on the warm concrete between the laundry lines with his hands under his head, in a T-shirt in the September night, looking up." },
    { n: "When the door scraped he didn't look round. He just moved one hand from under his head and put it flat on the concrete beside him, palm down, a place.", sfx: 'creak' },
    { n: "She lay down in it. The concrete held the day's heat, faintly, through her shirt. The sheets on the line moved over them both in the small wind off the bay, white, very slow, the way sheets move in a dream." },
    { s: 'haechan', f: 'neutral', t: "Your mom texted me." },
    { s: 'solar', f: 'surprised', t: "...Which one." },
    { s: 'haechan', f: 'happy', t: "Ha. That's never gonna stop being funny." },
    { s: 'haechan', f: 'neutral', t: "The New York one. She sent me a photo of you in a blue dress in a shop. No caption. Just the photo." },
    { s: 'haechan', f: 'neutral', t: "I think she wanted me to know what she'd put you in on Thursday, if it was up to her. Which it isn't. So I'd— I don't know. Dress to match. Be good. Stand up straight." },
    { s: 'solar', f: 'flustered', t: "That wasn't even the only one I tried on." }, // Dec 12 2026 (review) (she may have picked the blue dress on 9/18)
    { s: 'haechan', f: 'neutral', t: "I know. Your other mom sent me a photo of you in a yukata with rabbits on it. Also no caption. And Mrs. Kim sent me a photo of a weather forecast." },
    { n: "She laughed. She couldn't help it. She laughed on her back on the roof with her hand over her face, and he laughed too, and the sheets moved, and for a minute that was all, the two of them laughing at the moon about three women who had, separately and without discussing it, decided to keep him informed." },
    { n: "Then he stopped laughing, and she heard him stop, and took her hand off her face." },
    { s: 'haechan', f: 'neutral', t: "...Your appa does a walk-through. Did you know that? The one from the house by the sea. Every night at ten, all the way through the boarding house, every floor, every door." },
    { s: 'haechan', f: 'neutral', t: "Then he does this dorm too. He walks up the hill. He doesn't come in. He walks round the outside and looks at every window and goes home." },
    { s: 'solar', f: 'neutral', t: "...I knew about the locks. I didn't know about the windows." },
    { s: 'haechan', f: 'neutral', t: "He did it at the house. Over there. I used to see him from my room. I'd be up, I was always up, and I'd hear him on the stairs, every night, and I'd think, that's a man checking his walls." },
    { s: 'haechan', f: 'neutral', t: "He was checking for me too. He'd never have said. He'd stop at my door. One second. Then go on." },
    { s: 'haechan', f: 'sad', t: "He calls me son here. He didn't over there. He thought it, I think. Here he just says it. Like there's nobody to hear." },
    { n: "She turned her head on the concrete. He was looking up, not at her, his face silver and yellow in the moon, and his jaw was tight, and she knew that face." },
    { n: "She'd seen it on a back step in Incheon at four in the morning and on a fire escape in Syracuse in the snow, two different boys with the same face, the face of somebody being given something he wanted so badly he didn't trust his hands with it." },
    { s: 'solar', f: 'neutral', t: "What do you say back." },
    { s: 'haechan', f: 'neutral', t: "Abeonim. Like a good boy. And then I go up to my room and I lie on my bed and I feel like I'm gonna be sick." },
    { s: 'haechan', f: 'sad', t: "Not a bad sick. A full sick. Like when you eat too fast. Like your body doesn't know what to do with it so it just wants to get it out." },
    { n: "Over the bay, far off, the monorail went over the water in a line of light, the last one, and was gone." },
    { s: 'haechan', f: 'neutral', t: "...Everybody's so happy. Have you noticed? Since August. Everybody's so happy. The dads with their betting book. Your moms in the kitchen." },
    { s: 'haechan', f: 'neutral', t: "Jaehyun's dad at the table not asking for his splits. Jungwon calling Mr. Kim *Father*. Everybody's got somebody here they didn't have at home." },
    { s: 'haechan', f: 'serious', t: "I don't trust it. I don't trust it at all. And I don't know if that's because there's something wrong with it or because there's something wrong with me." },
    { choose: [
      { t: "It's both. Something's wrong with it, and you've never been allowed to have anything.", then: [
        { n: "He was quiet for a long time. Then he laughed, once, through his nose, not happily." },
        { s: 'haechan', f: 'neutral', t: "Wow. Okay. Two for two." },
        { s: 'solar', f: 'sad', t: "Sorry." },
        { s: 'haechan', f: 'neutral', t: "No. Don't. You're the only one who says it like that. Like it's a fact about the weather. Everybody else says it like I'm a puppy somebody kicked." }
      ] },
      { t: "(Don't answer. Find his hand on the concrete.)", then: [
        { n: "She didn't answer. She moved her hand over the warm concrete until it found his, the one by his side, and put hers on top of it, and he turned his over under hers without looking, so they were palm to palm, and held on." },
        { n: "He didn't say anything else for a long time. His thumb moved on the side of her hand, back and forth, like a stone he was worrying in his pocket." }
      ] }
    ] },
    { s: 'haechan', f: 'neutral', t: "Thursday. At the moon thing. I'm standing right next to you. I texted you that. I'm saying it out loud too so it counts." },
    { s: 'solar', f: 'neutral', t: "You're always standing next to me." },
    { s: 'haechan', f: 'serious', t: "I know. I'm saying it louder. {!Something's coming!} on Thursday. Fuuka keeps looking at the sea. Akihiko's counting lamps." },
    { s: 'haechan', f: 'serious', t: "You've got a bow hair in your pocket, or you had one, or you didn't and you thought about it." },
    { s: 'haechan', f: 'neutral', t: "I'm not asking you anything. I don't do that. I'm just telling you where I'll be." },
    dating('haechan', [
      { n: "He rolled onto his side then, on the concrete, toward her, and propped his head on his hand, and looked at her for long enough that she felt it in the back of her neck." },
      { n: "Then he leaned down and kissed her, slow, as if they had all night, as if there weren't a clock downstairs ticking toward midnight, and his hand was in her hair and the sheet on the line went over them both, white, and back." },
      { n: "He tasted of the barley tea from the kitchen, and the concrete was warm under her shoulder blades, and she got a fistful of his T-shirt without deciding to and kept it." },
      { n: "When he pulled back his forehead stayed against hers." },
      { s: 'haechan', f: 'neutral', t: "...That's also where I'll be. For the record." },
      { s: 'solar', f: 'flustered', t: "Noted." },
      { s: 'haechan', f: 'smirk', t: "You can let go of the shirt. Or don't. I've got others." }
    ], [
      { n: "He rolled his head on the concrete and looked at her, finally, for long enough that she felt it in the back of her neck, and whatever he'd been going to say, he didn't." },
      { n: "He only reached over and tucked a bit of her hair back that the wind had put across her face, carefully, with one finger, as if it were the most important job anyone had ever given him, and lay back down." }
    ]),
    { n: "The clock went down toward twelve. Neither of them moved to go in." },
    { choose: [
      { t: "(Stay up here with him through the red.)", flag: 'eqx-bt-roof-stayed', then: [
        { place: 'Iwatodai Dorm · Roof', time: 'The Dark Hour', bg: 'iwatodaidorm-roof-night', music: 'eerie' },
        { dark: true },
        { n: "At twelve the moon went {!red!}.", sfx: 'glitch' },
        { n: "It was bigger in the red. That was the thing nobody had warned her about. In the green last year the moon had only ever been the moon, too big and too yellow, a lamp. In the red it was a wound, swollen, the color of the inside of a cheek, and it sat over the bay like something that had come close to look at them." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "The sheets on the line had stopped mid-move, held out in the air in their last shape like flags in a photograph. Below them the town was coffins." },
        { n: "Across the bay, at the very edge of hearing, so far and so faint she'd have thought she was imagining it if Haechan's hand hadn't tightened on hers at the same second, something was playing. Low. A long line, bowed, going up, and up, and not coming down." },
        { s: 'haechan', f: 'serious', t: "...It's longer tonight. The song. It {_used to stop_}." },
        { n: "They lay on their backs on the roof in the red with their hands together and listened to a woman on a bridge across the bay play something that didn't end, and the moon listened with them." },
        { n: "The hour went on, and on, and Solar counted it on her own pulse because she couldn't stand not to, and lost count somewhere past three thousand." },
        { n: "When it ended it ended all at once, the moon going back to yellow and the sheets dropping and flapping on the line, and she sat up into a sound of laundry and wind and the first car on the coast road, and Haechan was asleep.", sfx: 'cloth' },
        { n: "Properly asleep, on his back on the concrete, with his mouth open and his hand still in hers. She didn't wake him. She sat there till it was cold." }
      ] },
      { t: "(Go in before twelve. Make him come too.)", then: [
        { n: "She stood up at eleven fifty and held her hand down to him, and he looked at it, and then let her pull him up, which he never did, which he always made a show of not needing." },
        { n: "They went in through the roof door together and down the stairs, and on the landing he stopped at her door with her like he had in May, and stood there till she'd closed it.", sfx: 'door-close' },
        { n: "At twelve, through the window, the moon went red. She lay in bed and watched it. Far off, across the bay, if she held her breath, she could hear something playing." }
      ] }
    ] },
    { n: "Akihiko's text came at one. *67:04.* Then, after a minute, *Did anyone else hear that.*" }
  ] }

);
}
