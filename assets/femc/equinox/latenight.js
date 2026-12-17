/* Persona 3: Equinox · One a.m., Late Night as a place (Nov 30 2026; Kat's yes to demo 19, mockups/equinox-ideas/bond-latenight.html,
   her pick A, the cut-away; art batch 212, equinox/art/latenight/ + index.js EQX_LATENIGHT).
   On a plain late night the bedtime screen (game/ui.js lateNight: "Late Night · Solar's Room", Sleep ▸) gets a second button,
   Stay up ▸. It opens the dorm at 1 a.m. as Kat's cut-away: the dark picture, and every room where someone's still up shows its
   lit twin clipped to that room's box. Knock on a door, sit a while, go down to the lounge, the kitchen or the laundry room, up
   to the roof, or walk over to the Kirijo guesthouse. Each visit costs half an hour; at 3:00 she goes to bed (Sleep runs as
   before). (Not yet.) / Esc closes it and the bedtime screen is still there, Stay up keeps the night where she left it.
   Loads on femc-equinox-game.html after game/ui.js and equinox/art/latenight/index.js. No engine file changed: it watches #g-main
   for the bedtime segment, like equinox/ui.js watches the screens it decorates. Solstice never loads it, and it returns at once
   unless FEMC_GAME_CONFIG.id === 'equinox' and EQX_LATENIGHT is there. `?nolatenight=1` turns it off.

   When Stay up shows (else the bedtime screen is exactly as before):
     the plain bedtime screen only (not a link's late night, a crush moment, a routine, a trip, the epilogue); not after the Well
     or a rest night (S.tonight 'battled' / 'rest'); not on a full moon or an operation night; not on a day a dated story event
     played; not before 4/12; not the week after someone was lost (10/23, 11/22, 1/20, 2/18 with that dead.*); not 9/23-9/29 or
     12/21-12/27 (bathwall.js's quiet weeks, same dates).
   Who lives where (EQUINOX-PLAN housing, as bathwall.js): the dorm, girls' floor (3F, Solar's room top left): Yukari, Fuuka,
     Aigis, Mitsuru, Hanni, Hyein, Yunjin; boys' floor (2F): Junpei, Akihiko, Shinjiro (from 5/30, out of hospital), Ken, Haechan.
     The guesthouse: Jungwon, Jihoon, Minji, Cherry, Jaehyun (from 4/8), Mark (7/1), Danielle (7/7), Jaemin and Chenle (7/14).
     The cut-away is a slice: it has two doors beside Solar's and three on the floor below (six in the guesthouse), so each night
     shows the doors of the people most worth showing: Haechan always (dorm) and Jungwon always (guesthouse) when they're around,
     then romances, then whoever's up, then the rest (seeded per night). Anyone off the slice can still turn up in a shared room.
     Each person: met (S.E.E.S. always), not dead.<id> (or the link's), not kept (eqx-kept-<id>, 1/20-2/14), arrived, not away
     (Hyein 11/22-12/6 when dead.aigis). The parents, Koromaru (always on the front door, never hurt) and the boarding house
     aren't visitable.
   Who's up: one seeded roll per person per night (dry / wet chance; +10% on their romance route, +10% in exams). Each shared room
     (roof, lounge or common room, kitchen, laundry) has a 45% chance (roof 25% Dec-Feb) to hold one of the building's people
     who are up; their own room then shows "lamp on · out". Rain or a storm chains the roof door. Rare eerie beats from 4/28 (about
     1 in 10 per shared room, and a knock answered from an empty room), never gory, no plot.
   Time: 1:00 → 3:00. (Sit a while.) / (Stay a while.) and the walk to or from the guesthouse cost 30 minutes; knocking is free.
     The walk: before 12/21 only (Mitsuru's rule of six after that), not in a storm, with 60 minutes left, and someone met lives
     there. Tired (Kat, Nov 30: "just a few lines the next day"): a night that ran to 2:00 or later leaves two lines on the
     next day's first plain screen (a body line + someone noticing, `TIRED`); nothing else changes.
   Stay the night (Kat, Nov 30: "yes yes yes", while Solar is romancing them): after (Sit a while.) in a romance's own room
     (dating(): route romance, not reversed; the six with `STAY` lines) they ask her to stay; (Stay.) ends the night there,
     cutting away before anything explicit (the end card), sets the engine's morning-after glow (core.js setGlow { who: link,
     kind: 'night' }; nothing in Equinox reads it yet) and leaves that romance's morning on the next day's first plain screen,
     plus Haechan's needle when it wasn't him (sarcastic, secure, never cracks). Goodnight. leaves as before.
   ♪: sitting with someone gives their link ♪ +1 (core.js bond: met, not reversed, not MAX), at most once per link per 7 days.
     No flags, no ranks, no routes; the only glow is a stayed night's.
   Writing: plain lines (no wrapping quotes); Solar's actions as (parentheses); no novel titles, places only (Syracuse, Incheon,
     Seoul). A room is private, so people who crossed talk about the other lives openly. Haechan steady: up most nights, on the
     slice, answers a knock on a dark door, and passes through a shared room when Solar's with another romance (sarcastic,
     secure, never cracks). [INVENTED — confirm]: every line here; who's on which floor; who sits up how often.
   Save: S.eqxLate = { n (nights stayed up), last: { link: day of the last ♪ }, seen: { id: visits }, log: [{ d, b, who }],
     night: { d, mins, b, done: { cell: 1 }, knocked: { cell: 1 }, ask, stay }, stays: { id: nights },
     after: { d, tired, stay, b, shown } (the next day's lines) }.
   Debug: window.__eqxLateNight
     .open({ awake: 'all' | [ids], wx: 'rain' | 'snow' | …, b: 'dorm' | 'guest', eerie: true })  open now over any screen
                                     (♪ apply; Sleep only closes it unless the bedtime screen is under it)
     .force(o) / .force(null)        the same overrides for the next Stay up
     .plan()                         tonight's slice, who's up, who's where (no roll saved)
     .can()                          would Stay up show now, and why not
     .state() / .reset()             S.eqxLate / clear it
     .after({ tired } | { stay: id })  pretend last night was that and show the next-day lines now */
(function () {
  'use strict';
  if (/[?&]nolatenight=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame;
  const ART = () => W.EQX_LATENIGHT || null;

  const MOURN = [['10/23', ['dead.shinjiro']], ['11/22', ['dead.aigis']],
    ['1/20', ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark']], ['2/18', ['dead.junpei']]];
  const QUIET = [['9/23', '9/29'], ['12/21', '12/27']];

  /* ── People. Lines: a string, or { t, from, to, m (months), wx, rank, rom (their romance route), dread (from 4/28) }.
     say = at the door; sit = the half hour; rom = { say, sit } on their romance route; up = [dry, wet] chance to be awake. ── */
  const PEOPLE = {
    yukari: { n: 'Yukari', link: 'yukari', home: 'dorm', floor: 'g', open: true, up: [0.55, 0.45],
      say: ['Face mask. Don’t laugh. Okay, laugh, then get in here and close the door.',
        'I’m not up, I’m resting with my eyes open. It counts.',
        'Solar? Thank god. I’ve been staring at the ceiling so long it started staring back.',
        { t: 'Did you knock just now? Before this? …Okay. Never mind. Come in.', dread: true }],
      sit: ['She ended up doing Yukari’s nails while Yukari talked about nothing at all, the archery club, the shop by the station, a girl in 3-F with opinions about her bangs, and Solar let her, because the nothing was the point.',
        'They watched a cooking show with the sound off and made up what the chef was saying, and Yukari’s version got meaner and funnier every minute until she had to put her face in the pillow.',
        { t: 'Yukari asked, not looking at her, if she ever got the feeling she was being counted, and then said forget it, and painted Solar’s thumbnail red before she could answer.', dread: true }] },
    fuuka: { n: 'Fuuka', link: 'fuuka-chenle', home: 'dorm', floor: 'g', open: true, up: [0.5, 0.65],
      say: ['I can’t sleep either. Want to listen to the static with me? That sounded weirder than I meant.',
        'Oh! Solar-chan. Come in. I was just… not sleeping. Professionally.',
        'I can hear the whole building breathing. You’re the only one walking.'],
      sit: ['Fuuka was learning to knit from a library book and had made one long scarf with no clear end, and Solar held the wool while she counted stitches under her breath, and the counting put them both halfway to sleep.',
        'They talked about the summer and what they’d do if it ever came, until Fuuka yawned in the middle of a sentence and apologised to it.',
        { t: 'The radio hissed between stations and neither of them turned it off, and once, for a second, the hiss had a shape in it like someone saying a name, and Fuuka turned the dial very fast and asked if Solar wanted tea.', dread: true }] },
    aigis: { n: 'Aigis', link: 'aigis', home: 'dorm', floor: 'g', open: true, up: [0.95, 0.95],
      say: ['I do not sleep. I keep watch. You may keep watch with me.',
        'Solar-san. It is one-oh-four. You should be asleep. I am glad you are not.',
        'The street has been empty for forty-one minutes. You are the most interesting thing that has happened.'],
      sit: ['Aigis reported the number of passing cars, three, the colour of each, and the moon’s position relative to the telephone pole, and it was oddly soothing, like being read the minutes of a meeting the night had held without her.',
        'They sat at the window with the light off. Aigis asked what dreaming felt like, and Solar tried, and Aigis listened like it was a set of instructions she meant to follow later.',
        { t: 'Halfway through a sentence Aigis stopped and turned toward the door, and stayed turned toward it a long time, and then said it was nothing, which she had never once said about anything.', dread: true }] },
    mitsuru: { n: 'Mitsuru', link: 'mitsuru', home: 'dorm', floor: 'g', open: true, up: [0.5, 0.5],
      say: ['Solar. It’s late. …Sit. I have tea and nobody to waste it on.',
        'I’m reviewing paperwork. It’s very boring. You may watch me be bored.',
        { t: 'Six to a group, even inside this building, if I could enforce it. Sit where I can see you.', from: '12/21' }],
      sit: ['Mitsuru poured tea into cups that didn’t match and told her, very seriously, about a horse she’d had when she was nine, and Solar understood it was the most personal thing anyone had ever said in that room.',
        'Mitsuru read and Solar read, and every so often Mitsuru turned a page with a small sound of disagreement at the author, the specific quiet of two people being stubborn under the same lamp.',
        'Mitsuru asked how she was sleeping, and Solar lied, and Mitsuru let her, and refilled her cup without asking, which was its own answer.'] },
    hanni: { n: 'Hanni', link: 'hanni', home: 'dorm', floor: 'g', up: [0.65, 0.5],
      say: ['Shh, Hyein’s asleep. Kidding. She’s on the phone. Come in.',
        'You’re on the rota for breakfast. I’m telling you now so you can’t say I didn’t. Also hi.',
        'Sol! Perfect. I’m redoing the whiteboard key and I need a second opinion on purple.',
        'Do you ever wake up and think you’re in Syracuse? For like one second? Yeah. Me too. Sit.'],
      sit: ['Hanni made her colour-code the next month of the rota with four highlighters and a ruler, and by the end Solar had the bathroom twice and couldn’t remember agreeing to either.',
        'They lay on Hanni’s floor with their feet up on the bed and talked about Syracuse, the snow, the dining hall’s terrible waffles, until Hanni went quiet and said, quickly, okay, enough, tell me something about here.',
        'Hanni braided Solar’s hair into something complicated and undid it because it wasn’t right, and did it again, and the doing was clearly the point.'] },
    hyein: { n: 'Hyein', link: 'hyein', home: 'dorm', floor: 'g', up: [0.6, 0.7],
      away: c => c.flags['dead.aigis'] && c.d >= c.day('11/22') && c.d <= c.day('12/6'),
      say: ['Oh good, a witness. Tell me this outfit works.',
        'Sol. I’m making a mood board for a life I don’t have yet. Help.',
        { t: 'I can’t sleep. Every door sounds like someone’s at it. Come in. Close it. Lock it. Thanks.', dread: true }],
      sit: ['Seven outfits later the first one won, and Hyein hung it on the back of her chair like it had earned something.',
        'Hyein did Solar’s eyeliner, then her own, took one look at both and wiped them off, and they did it again with the lamp moved, laughing quietly enough that it was almost worse than laughing out loud.',
        'Hyein talked about Syracuse in the present tense and didn’t notice, and Solar didn’t correct her, and the room smelled like her perfume and the half hour went by like it had somewhere better to be.'] },
    yunjin: { n: 'Yunjin', link: 'yunjin', home: 'dorm', floor: 'g', up: [0.6, 0.55],
      say: ['Can’t sleep. The sea’s too far. Sit.',
        'You walk like someone trying not to wake a house. Badly. Come in.',
        'One a.m. My favourite hour. Nobody wants anything from you.'],
      sit: ['Yunjin gave her one earbud and kept the other, a song with the sea in the back of it, real waves, and when Solar asked where she’d found it Yunjin said Incheon, low tide, and didn’t say anything else.',
        'They sat on the windowsill with the window cracked and the cold coming in, and Yunjin hummed something gravel-low and stopped every time she noticed she was doing it.',
        'Yunjin taught her a card game whose rules changed whenever Yunjin was losing, which was often, and neither of them minded.'] },
    junpei: { n: 'Junpei', link: 'junpei', home: 'dorm', floor: 'b', open: true, up: [0.75, 0.8],
      say: ['Dude. Shh. Level forty. Grab the other controller.',
        'Sol! Don’t tell Mitsuru-senpai. Whatever you see in here, it’s research.',
        'You’re up? Sweet. I’m up. We’re both up. That’s like a club.'],
      sit: ['She lost four times in a row, and he was so happy about it he made her a trophy out of an empty can and a sock.',
        'Junpei explained the betting book’s new season, the odds, the categories, with the slightly frantic energy of someone who needed the room to be loud, and she let it be loud.',
        { t: 'They ate instant noodles out of the pot on his floor and he admitted, between mouthfuls, that he hadn’t really slept since the spring, and then made a joke about it, fast, before she could do anything with it.', dread: true }] },
    akihiko: { n: 'Akihiko', link: 'akihiko', home: 'dorm', floor: 'b', open: true, up: [0.55, 0.6],
      say: ['Solar. Couldn’t sleep? Me neither. I was about to go for a run.',
        'It’s one in the morning, why are you— fine. Come in. Don’t look at the protein.'],
      sit: ['He showed her his stretches and corrected her form with a seriousness that should have been ridiculous at this hour, and somehow wasn’t.',
        'He talked about the boxing club’s first-years and how none of them kept their guard up, and showed her with his hands how to keep hers.',
        'They split a carton of milk from his mini-fridge, which he insisted was the only correct drink after midnight, and he timed how fast she finished it.'],
      rom: { say: ['I hoped it was you. I wasn’t going to say that. Come here.',
        'You’re freezing. Get in here before you catch something and I have to be insufferable about it.'],
      sit: ['He sat beside her on the edge of the bed with the light off and his shoulder against hers, and when she leaned he didn’t say anything, which for him was a whole speech, and the half hour went somewhere neither of them was keeping track of.',
        'He held her wrists to show her the guard again and didn’t let go when the lesson was over, and she didn’t ask him to.'] } },
    shinjiro: { n: 'Shinjiro', link: 'shinjiro', home: 'dorm', floor: 'b', open: true, from: '5/30', up: [0.45, 0.6],
      say: ['…Hungry? Sit. Don’t touch anything.',
        'It’s late. You look like crap. Sit down.',
        'Quiet. Dog’s asleep downstairs. You’ll wake him.'],
      sit: ['Something simmered on the hotplate he wasn’t supposed to have. He didn’t say much. He didn’t have to.',
        'He was mending a coat button with fingers that didn’t quite want to, and he let her thread the needle without making a thing of it, and said thanks so quietly she almost missed it.',
        'He told her about the ward at night, how the machines sounded, that it was better here, louder, and then told her to forget he’d said it.'],
      rom: { say: ['…Figured it was you. Nobody else knocks that quiet.'],
      sit: ['He gave her the only chair and then the only blanket, and when she pulled him down to share both he complained the whole way, and stopped complaining after.'] } },
    ken: { n: 'Ken', link: 'ken-koromaru', home: 'dorm', floor: 'b', open: true, up: [0.2, 0.25],
      say: ['Solar-san! I wasn’t— I was reading. I’ll sleep soon. Really.',
        'Koromaru’s on the door again. I can’t sleep when he’s not in here. Is that stupid?'],
      sit: ['Ken read her a chapter of his library book with the voices done properly, and fell asleep at the end of it sitting up, and she put the book on his desk with the bookmark in and turned off his lamp.',
        'He asked her what she wanted to be when she grew up, and when she laughed he said no, really, and she thought about it longer than she had in years.'] },
    haechan: { n: 'Haechan', link: 'haechan', home: 'dorm', floor: 'b', up: [0.75, 0.85], always: true,
      say: ['It’s one in the morning, Sol. I’m not even going to ask. Get in.',
        'If you’re here for a charger, it’s the white one. If you’re here for me, also the white one, sit on it.',
        'You knocked like you were apologising. Nobody apologises at my door. Come in.',
        'Door’s open. Has been since about midnight, if anyone asks, which they won’t.',
        'Ever notice it’s the same moon? Syracuse, Incheon, here. Same stupid moon. Come look.',
        { t: 'Couldn’t sleep either? Weird. I was just thinking about how I wasn’t thinking about you.', rank: 5 }],
      sit: ['He played her half a song he hadn’t finished on a guitar with one string a little flat, and when she asked how it ended he said he’d tell her when he knew, and played the half again.',
        'They split a convenience-store pudding with one spoon because he’d lost the other one in a move he refused to describe, and he narrated every bite she took like a sports commentator until she laughed too loud and somebody banged on the wall.',
        'He did homework, technically, a textbook open on his knee and a pen he kept clicking while he told her what Incheon smelled like at this hour, salt and diesel and somebody’s late dinner, and asked for Syracuse back, as if they were trading.',
        'Nobody said much. He lay on the floor with his feet up on the bed and she lay the other way, and the radiator ticked, and that was the whole half hour, and it was the best one she’d had all week.'],
      rom: { say: ['Took you long enough. I left the light on at twelve.',
        'Your hair’s doing the thing. The left side. Don’t touch it, it’s the best part of my night.'],
      sit: ['He pulled the blanket off his bed and dropped it over her like a net, then got under the edge of it himself, and talked about nothing until she stopped answering and just listened to his voice, close, and the rest of the half hour went where it went.',
        'He kissed her once at the door, which wasn’t on the way out, and then again, which was, and somewhere in between the lamp went off and the clock on his desk ticked past the half hour without either of them looking at it.'] } },
    // ── the guesthouse
    jungwon: { n: 'Jungwon', link: 'jungwon', home: 'guest', up: [0.65, 0.65], always: true,
      say: ['I’m studying. You can be quiet here. Or not. I don’t mind.',
        'Solar. You walked here? At one? …Sit. I’ll make tea, and then I’ll be upset about it.',
        'Some nights I keep my watch on Seoul time. Then Incheon. It doesn’t help either way.'],
      sit: ['He handed her a highlighter like it was a serious job. It was, now.',
        'He made tea properly, cups warmed first, and asked about her day in order, morning first, like he was filing it somewhere safe.',
        'They didn’t talk much. He wrote and she read over his shoulder, and every so often he tilted the page toward her without being asked.'],
      rom: { say: ['I was hoping. I didn’t text, because then I’d be asking, and I didn’t want to ask.'],
      sit: ['He held her hand on the desk under his notes the way you’d hold your place in a book, and kept writing with the other one, badly, and by the end of the half hour he’d stopped pretending to write at all.'] } },
    jihoon: { n: 'Jihoon', link: 'jihoon', home: 'guest', up: [0.55, 0.35],
      say: ['Knock louder next time. I like the drama.',
        'You came all the way over here at one in the morning? Iconic. Get in before somebody sees and it’s a rumour I didn’t start.',
        'Seoul never slept either, you know. This place pretends. Sit.'],
      sit: ['He told her three rumours about the guesthouse. At least one was true. He wouldn’t say which.',
        'He made her rank everyone in the guesthouse by how they’d do in a horror film, and was offended to come fourth.',
        'He showed her his claw-machine haul, lined up on the shelf by size, and named each one, and the names were stupid and she remembered every one.'],
      rom: { say: ['There she is. Took you long enough. I’d started narrating to myself.'],
      sit: ['He talked fast and then didn’t, and the not-talking lasted, and the guesthouse creaked around them like it was pretending not to listen.'] } },
    minji: { n: 'Minji', link: 'minji', home: 'guest', up: [0.5, 0.6], room: 'eqx-guesthouse-minji-room',
      say: ['Are you sneaking? Come in, close it, close it!',
        'Sol! I just got the best shot of the moon. Come look, it’s terrifying.',
        'Remember the Syracuse dorm at this hour? Somebody was always microwaving something. I miss the smell. That’s insane.'],
      sit: ['They shared one blanket and a bag of chips, and Minji fell asleep mid-sentence.',
        'Minji went through her camera roll and told the story of every picture, and some of the pictures were of nothing, a doorway, a hall, and she skipped those quickly.',
        'They watched the street from her window, and Minji named everyone who walked past at this hour as if they were characters, and gave all of them happy endings.'],
      rom: { say: ['Hi. Hi. Okay, I’m being normal. Come in.'],
      sit: ['Minji put her cold feet on Solar’s shins on purpose, said sorry, and didn’t move them, and the lamp stayed on, and the half hour was gone before either of them noticed it leaving.'] } },
    cherry: { n: 'Cherry', link: 'cherry', home: 'guest', up: [0.55, 0.5],
      say: ['I’m not up, I’m being mysterious. Different thing.',
        'Oh, it’s you. Good. Tell me my wings are even.'],
      sit: ['Cherry did Solar’s eyeliner with a precision that was frankly frightening at this hour, and declared it the best left wing of the week.',
        'They split a can of something too sweet and Cherry told her about every boy in the guesthouse, ranked, with footnotes.'] },
    jaehyun: { n: 'Jaehyun', link: 'jaehyun', home: 'guest', up: [0.45, 0.5],
      say: ['Can’t sleep? Me neither. Pull up a chair.',
        'Nights like this in Incheon I’d walk to the water. Here the water’s the wrong way. Sit.'],
      sit: ['He was ironing a shirt for the morning, sleeves first, and let her do the collar, and corrected her twice, and thanked her both times.',
        'He talked about nothing in particular in a voice he kept very careful, and asked twice if she was warm enough.'] },
    mark: { n: 'Mark', link: 'mark', home: 'guest', from: '7/1', up: [0.6, 0.6],
      say: ['Oh, hey. I’m— yeah, I’m up. I’m always up. Come in.',
        'Is it one? Huh. I had a plan to be asleep by eleven. It’s on a sticky note.'],
      sit: ['He played her the same eight bars on a keyboard with the volume all the way down, over and over, asking if this version was better, and every version was the same.',
        'They talked about home without saying much about it, and he laughed at the right moments and looked at the window at the wrong ones.'] },
    danielle: { n: 'Danielle', link: 'danielle', home: 'guest', from: '7/7', up: [0.5, 0.55],
      say: ['Solar! Perfect timing. Tell me if this drawing is a cat or a crime.',
        'Come in, come in. I made tea and then forgot why.'],
      sit: ['Danielle drew her, quickly, on the back of a receipt, and the drawing was kinder than any mirror Solar had looked in that week.',
        'They talked about everyone’s handwriting, of all things, and Danielle could do an impression of each one.'] },
    jaemin: { n: 'Jaemin', link: 'jaemin-sunoo', home: 'guest', from: '7/14', up: [0.55, 0.55],
      say: ['Solar! You’re up. Of course you’re up. Sit, sit, I’ve got snacks for an army.'],
      sit: ['Jaemin fed her an absurd amount of snacks and asked about her day like it was the most important thing in the guesthouse, and by the end she half believed it.'] },
    chenle: { n: 'Chenle', link: 'fuuka-chenle', home: 'guest', from: '7/14', up: [0.7, 0.7],
      say: ['One a.m.! Great hour. Nobody else is using the internet.'],
      sit: ['Chenle beat her at a phone game four times and then let her win once so obviously that they both laughed until somebody down the hall told them to shut up.'] }
  };
  // Haechan passing through a shared room while Solar's with another romance (the dorm only; he never cracks).
  const PASSER = ['Don’t mind me. Getting water. Hydration’s very important, Sanada would tell you. At length.',
    'Oh, it’s a whole thing in here. Cute. Sol, your sock’s inside out. Goodnight.',
    'She steals the blanket. Thought you should know. Fair warning.',
    'Carry on. I’m a ghost. The dorm ghost. Woo.'];
  const PASSER_AKI = 'Sanada. It’s one in the morning. Even your protein’s asleep.';

  /* ── Buildings: the cut-away (EQX_LATENIGHT key), the picture behind it, the shared rooms (bottom row, left to right) ── */
  const B = {
    dorm: { n: 'Iwatodai Dorm', art: 'dorm', out: 'eqx-iwatodaidorm-front-night',
      roof: { k: 'roof', n: 'Roof', bg: 'eqx-iwatodaidorm-roof-night', snow: 'eqx-iwatodaidorm-roof-night-snow' },
      shared: [{ k: 'lounge', n: 'Lounge', bg: 'eqx-iwatodaidorm-livingroom-night' }, { k: 'kitchen', n: 'Kitchen', bg: 'eqx-iwatodaidorm-kitchen-night' },
        { k: 'laundry', n: 'Laundry', bg: 'eqx-iwatodaidorm-laundryroom-night' }] },
    guest: { n: 'Kirijo Guesthouse', art: 'guesthouse', out: 'eqx-kirijo-guesthouse-night',
      roof: { k: 'roof', n: 'Roof', bg: 'eqx-kirijo-guesthouse-roof-night', snow: 'eqx-guesthouse-roof-winter' },
      shared: [{ k: 'common', n: 'Common room', bg: 'eqx-kirijo-guesthouse-lobby' }, { k: 'kitchen', n: 'Kitchen', bg: 'eqx-guesthouse-kitchen-night' },
        { k: 'laundry', n: 'Laundry', bg: 'eqx-guesthouse-laundry-night' }] }
  };
  const ROOMS = {
    lounge: { here: [{ t: 'The TV was on with the sound off, and someone had left half a cup of tea going cold on the arm of the sofa. By the front door, Koromaru lifted his head, looked at her, and put it down again across the threshold, the way he did every night.' },
        'The lamps were off and the streetlight came through the curtains orange, and Koromaru’s tail thumped twice against the front door without him opening his eyes.'],
      eerie: 'The TV was on and showing nothing, a red snow of static, and when she turned it off the room stayed red a second longer than the screen did. Koromaru was standing at the front door, awake, looking at it.',
      with: '{n} was on the other end of the sofa, and they watched the muted TV and made up what everyone was saying, and {n}’s version was better.',
      alone: ['She sat on the sofa with her knees up and listened to the dorm tick and creak, and Koromaru came over and leaned his whole weight against her shins, and it was enough.'] },
    common: { here: ['The heater ticked. A board game was set up mid-turn and abandoned, the dice still out.', 'Somebody had fallen asleep here earlier and left the blanket in the shape of them.'],
      eerie: 'The board game was set up mid-turn, and every piece on the board had been moved onto the same square.',
      with: 'She and {n} finished the abandoned board game for whoever had started it, argued about the rules, and both lost.',
      alone: ['She sat in the biggest armchair and read the guesthouse notices by the lamp, the bin days and the quiet hours, as if they were news.'] },
    kitchen: { here: ['The fridge hummed. A note on it said DON’T in three different handwritings.', 'Somebody had washed exactly one cup and left the rest, which was its own kind of statement.'],
      eerie: 'Two cups on the table, both still warm, both full. Nobody in either chair. The fridge hummed like it had been talking and stopped.',
      with: '{n} made two of whatever was being made without asking, and they ate it standing at the counter in the light from the open fridge.',
      alone: ['She made toast nobody needed and ate it standing up, and the kitchen was warm, and nobody came, and it was nice anyway.'] },
    laundry: { here: ['A dryer was still turning. Someone’s hoodie was in it, warm.', 'It smelled like hot cotton and cheap detergent, and the folding table was covered in socks nobody had claimed.'],
      eerie: 'A dryer was turning with nothing in it, and every turn the drum knocked, twice, and then once, slower.',
      with: 'She and {n} sat on the folding table and talked until the dryer buzzed, and then a little longer.',
      alone: ['She sat on top of the warm dryer with her feet hanging and let it shake her half to sleep.'] },
    roof: { here: [{ t: 'The city was quiet. The wind smelled like the sea.' },
        { t: 'Cold enough up here to make her eyes water, and the stars were sharper for it.', m: [12, 1, 2] },
        { t: 'The roof was still warm from the day, and somewhere below a cicada hadn’t been told it was night.', m: [6, 7, 8] },
        { t: 'Snow on the rail, unbroken, and her footprints the only ones.', wx: ['snow'] }],
      eerie: 'The moon was too big for an ordinary night, and too low, and red at the edge, and then she blinked and it was only the moon.',
      with: 'She and {n} leaned on the rail and didn’t say much, and the wind did most of the talking.',
      alone: ['Nobody came up. She counted the lit windows across town until there were only three, and then two.'] }
  };
  const SOLAR_ROOM = ['Still awake. The building creaked. Somebody’s light was on down the hall.',
    'Her room was cold at the edges and warm in the middle, where she’d been lying. The hall outside was dark except for a line under one door.'];
  const KNOCK = { snore: ['A snore. Fair enough.', 'Nothing. Then the bed creaked, someone turning over.', 'Silence, the asleep kind.'],
    back: 'A pause. Then two knocks back from inside, soft: goodnight.',
    haechan: 'A pause, then his voice through the door, thick with sleep: Go to bed, Sol. …Goodnight.',
    empty: 'Two knocks came back from inside, slow. Then a third. She stood there a while before she remembered {n} was {where}.' };
  const WALK = { there: 'She pulled a coat over her pyjamas and went out past Koromaru, who watched her go and didn’t put his head down until the door shut. The guesthouse by the station had its porch light on, the way it always did.',
    thereWet: 'Rain on her umbrella the whole way, loud enough to keep her company, and the guesthouse porch light blurred red through it.',
    home: 'The walk back was ten minutes and felt longer; the streets were empty in the particular way they only were after the hour, as if everybody had just stepped out of them.' };
  const END = { dorm: 'She went back to her room and lay down in the dark, and listened to the building settle around everyone still in it, and didn’t remember falling asleep.',
    guest: 'She walked home at three with her hands in her sleeves, let herself in past Koromaru, and didn’t remember falling asleep.' };

  /* ── Stay the night (romance only). ask = their line after the half hour; stay = the end card (cuts away); morning = the
        next day; needle = Haechan at the dorm the morning after (not on his own). [INVENTED — confirm] all of it. ── */
  const STAY = {
    haechan: { ask: ['Three flights back to your room. In the dark. Alone. Honestly a terrible idea. Stay.',
        'You could go. Door’s right there. I’m just saying the bed’s already warm and I’m very good company. …Stay, Sol.'],
      stay: ['She stayed. He made a show of giving her the side by the wall like it was a great sacrifice, and turned the lamp off, and the last thing she heard before the night went where it went was him laughing, low, at something she hadn’t even said yet.',
        'She kicked her slippers off and he caught one and kept it hostage, and then the lamp went out, and the dorm went quiet around the two of them, and the rest of the night was theirs.'],
      morning: ['She woke up with his arm across her and his alarm going off on the far side of the room, where he’d put it so he’d have to get up, and he didn’t, and she was late to breakfast, and Yukari looked at her over her toast and said nothing in a very loud way.',
        'He walked her up to her floor at seven in his hoodie, his hair a disaster, said Morning, Takeba, to Yukari on the stairs like a man with absolutely nothing to hide, and went back to bed.'] },
    akihiko: { ask: ['You could stay. If you wanted. I’d get up for my run and you could keep sleeping. I’d be quiet. Mostly.'],
      stay: ['She stayed. He set his alarm for the run, and then, after a while, quietly turned it off again, and she pretended not to see, and the lamp went out.'],
      morning: ['Akihiko went for his run anyway, an hour late, and came back with two cartons of milk from the convenience store and set one on the pillow beside her like a trophy.'],
      needle: ['Haechan slid the salt across the breakfast table without looking up from his phone. Sanada was out the door at eight, he said. Late. Very unlike him. Must’ve been the protein.'] },
    shinjiro: { ask: ['…Hall’s freezing. Just stay. Don’t make it a thing.'],
      stay: ['She stayed. He complained about the size of the bed and the blanket and her feet, and pulled her closer every time he did, and then the lamp went out and he stopped complaining.'],
      morning: ['She woke to the smell of something on the hotplate and Shinjiro at the desk with his back to her, cooking eggs he wasn’t allowed to cook, and he handed her a plate without turning round. Eat, he said. You’re late.'],
      needle: ['Haechan met her on the stairs, took one look at her and sniffed the air. Eggs? Aragaki’s doing breakfast for people now? Tell him I want mine over easy.'] },
    jungwon: { ask: ['It’s late to walk back. There’s room. I’ll set an alarm so you’re home before anyone’s up. …If you want.'],
      stay: ['She stayed. He set two alarms and checked both of them, and then lay down very carefully on his side of the bed as if there were rules, and there weren’t, and the lamp went out.'],
      morning: ['He walked her back to the dorm at six in the blue cold, both alarms having done their job, holding her hand inside his coat pocket and letting go a block early, just in case, and then taking it again.'],
      needle: ['Haechan was in the dorm kitchen when she let herself in, already up or never down, and held out a mug without being asked. Morning. Tell the student council his curfew paperwork is very convincing. I’m sure he wrote it himself.'] },
    jihoon: { ask: ['You know what would be iconic? You staying. Nobody would believe it. Stay.'],
      stay: ['She stayed. He narrated it under his breath like a rumour he was starting, until she put her hand over his mouth, and he laughed into her palm, and the lamp went out.'],
      morning: ['Jihoon walked her to the corner at six in yesterday’s jacket and swore he’d tell nobody, and looked so pleased with himself about it that she knew he’d been composing the rumour the whole way.'],
      needle: ['Haechan was on the dorm step with a coffee when she came up the path at half six, and for two whole seconds he said nothing, which for him was a record. Park Jihoon. Bold. Does he narrate in his sleep too, or only awake?'] },
    minji: { ask: ['Sol. It’s cold out. Stay? I have two pillows. Okay, one and a half. Stay.'],
      stay: ['She stayed. Minji gave her the good pillow and kept the half one, and talked until her voice went slow, and then the lamp went out and it was only the two of them and the guesthouse creaking around them.'],
      morning: ['Minji woke her by taking a picture of her asleep, deleted it while Solar watched, took another, and walked her home at six with both their hands in one shared pocket.'],
      needle: ['Haechan held the dorm door for her at six like a doorman, coffee in his other hand. Kim Minji. Good taste. I’ve always said so. You look like you slept about nine minutes.'] }
  };
  // Tired after a night past 2:00: one body line + someone noticing (each { id } only if they're around that morning).
  const TIRED = { body: ['Her eyes felt full of sand all morning, and she brushed her teeth with them closed and nearly put her blazer on inside out.',
      'The light was too bright and everybody was too loud, and she promised herself she’d go to bed early tonight, the way she always did.',
      'She yawned so hard at breakfast that her jaw clicked, and the coffee did nothing, and then a little something, and then nothing again.'],
    who: [{ id: 'junpei', t: 'Junpei told her she looked like a raccoon. She didn’t argue. He wasn’t wrong.' },
      { id: 'mitsuru', t: 'Mitsuru set a cup of coffee in front of her without a word, which was somehow worse than a word.' },
      { id: 'haechan', t: 'Haechan put a can of coffee by her hand, still cold from the machine. One a.m. club, he said. Membership has its costs.' },
      { id: 'yukari', t: 'Yukari looked at her once and passed her the concealer without being asked.' },
      { id: 'fuuka', t: 'Fuuka asked, very gently, if she’d slept at all, and then let her not answer.' }] };

  /* ── State and rolls ── */
  let force = null;
  function st() {
    const S = G().S;
    const x = S.eqxLate || (S.eqxLate = {});
    x.n ||= 0; x.last ||= {}; x.seen ||= {}; x.log ||= [];
    return x;
  }
  const roll = key => { const S = G().S, s = `${S.runId || ''}|${S.day}|ln|${key}`; let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; const v = Math.sin(h) * 10000; return v - Math.floor(v); };
  function ctxNow(o = {}) {
    const g = G(), S = g.S, d = S.day, info = g.dayInfo(d), dayOf = md => g.dayOf(md);
    const month = +String(info.md).split('/')[0];
    const wx = o.wx || info.weather;
    return { g, S, d, info, md: info.md, month, wx, wet: ['rain', 'storm'].includes(wx), flags: S.flags || {}, day: dayOf,
      dread: d >= dayOf('4/28') && d <= dayOf('3/4'), exam: info.type === 'exam', o };
  }
  function quiet(c) {
    if (c.info.type === 'trip' || c.info.type === 'prologue' || c.d < c.day('4/12')) return true;
    if (MOURN.some(([md, fl]) => { const d0 = c.day(md); return fl.some(k => c.flags[k]) && c.d >= d0 && c.d <= d0 + 6; })) return true;
    return QUIET.some(([a, b]) => c.d >= c.day(a) && c.d <= c.day(b));
  }
  function around(id, c) {
    const w = PEOPLE[id], g = c.g;
    if (!w) return false;
    if (!w.open && !g.isMet(w.link)) return false;
    if (c.flags[`dead.${id}`] || g.deadLink(w.link)) return false;
    if (c.flags[`eqx-kept-${id}`] && c.d >= c.day('1/20') && c.d <= c.day('2/14')) return false;
    if (w.from && c.d < c.day(w.from)) return false;
    if (w.away && w.away(c)) return false;
    return true;
  }
  const prog = (id, c) => c.g.progress(PEOPLE[id].link) || {};
  const dating = (id, c) => { const p = prog(id, c); return p.route === 'romance' && !p.reversed; };
  function lineOk(l, c, id) {
    if (typeof l === 'string') return true;
    if (l.from && c.d < c.day(l.from)) return false;
    if (l.to && c.d > c.day(l.to)) return false;
    if (l.m && !l.m.includes(c.month)) return false;
    if (l.wx && !l.wx.includes(c.wx)) return false;
    if (l.dread && !c.dread) return false;
    if (l.rank && (prog(id, c).rank || 0) < l.rank) return false;
    return true;
  }
  const txt = l => (typeof l === 'string' ? l : l.t);
  function pickLine(list, c, id, key) {
    const ok = (list || []).filter(l => lineOk(l, c, id));
    if (!ok.length) return '';
    const n = (st().seen[id] || 0) + Math.floor(roll(key) * ok.length);
    return txt(ok[n % ok.length]);
  }
  function lineFor(id, kind, c) { // kind 'say' | 'sit'; a romance's own lines win most nights
    const w = PEOPLE[id], rom = w.rom && dating(id, c) ? w.rom[kind] : null;
    if (rom && rom.length && roll(`rom-${kind}-${id}`) < 0.65) return pickLine(rom, c, id, `rl-${kind}-${id}`);
    return pickLine(w[kind], c, id, `l-${kind}-${id}`);
  }

  /* ── Tonight: who's up, the slice of doors, who's in which shared room ── */
  function plan(bk, o = {}) {
    const c = ctxNow(o), bd = B[bk], F = o.awake;
    const res = Object.keys(PEOPLE).filter(id => PEOPLE[id].home === bk && around(id, c));
    const up = {};
    res.forEach(id => {
      const w = PEOPLE[id], p = w.up[c.wet ? 1 : 0] + (dating(id, c) ? 0.1 : 0) + (c.exam ? 0.1 : 0);
      up[id] = F === 'all' ? true : Array.isArray(F) ? F.includes(id) : roll(`up-${id}`) < p;
    });
    const pri = id => (PEOPLE[id].always ? -10 : 0) + (dating(id, c) ? -5 : 0) + (up[id] ? -2 : 0) + roll(`o-${id}`);
    const sorted = list => list.slice().sort((a, b) => pri(a) - pri(b));
    let doors;
    if (bk === 'dorm') {
      const gs = sorted(res.filter(id => PEOPLE[id].floor === 'g')), bs = sorted(res.filter(id => PEOPLE[id].floor === 'b'));
      doors = [['me', gs[0] || null, gs[1] || null], [bs[0] || null, bs[1] || null, bs[2] || null]];
    } else {
      const all = sorted(res);
      doors = [[all[0] || null, all[1] || null, all[2] || null], [all[3] || null, all[4] || null, all[5] || null]];
    }
    // Shared rooms take one of the people who are up (each in one place only).
    const pool = res.filter(id => up[id]), where = {}, vis = {};
    [bd.roof].concat(bd.shared).forEach((r, i) => {
      if (r.k === 'roof' && c.wet) return;
      const chance = r.k === 'roof' && [12, 1, 2].includes(c.month) ? 0.25 : 0.45;
      if (!pool.length || roll(`sh-${bk}-${r.k}`) >= chance) return;
      const j = Math.floor(roll(`shw-${bk}-${r.k}`) * pool.length) % pool.length, who = pool.splice(j, 1)[0];
      vis[r.k] = who; where[who] = r;
    });
    const eerie = {};
    [bd.roof].concat(bd.shared).forEach(r => { eerie[r.k] = !vis[r.k] && (o.eerie || (c.dread && roll(`ee-${bk}-${r.k}`) < 0.1)); });
    return { bk, c, res, up, doors, vis, where, eerie };
  }

  /* ── When Stay up shows ── */
  function why(o = {}) {
    const g = G();
    if (!g || !ART()) return 'no art index';
    const S = g.S;
    if (S.phase !== 'play' || S.epi) return 'not in the year';
    if (S.slot !== 'late') return 'not the late slot';
    const c = ctxNow(o);
    if (quiet(c)) return 'a quiet week';
    if (S.tonight === 'battled' || S.tonight === 'rest') return 'after the Well / a rest night';
    if (c.info.moon && c.info.moon.full) return 'full moon';
    if ((c.info.ops || []).length) return 'an operation night';
    if ((g.D.events || []).some(e => (g.onDay ? g.onDay(e.date, c.d) : e.date === c.md) && (S.events || []).includes(e.id))) return 'a story day'; // Dec 16 2026: year-aware (core.js onDay)
    const n = (S.eqxLate || {}).night; // read only: the save gets S.eqxLate the first night she stays up
    if (n && n.d === S.day && (n.mins >= 120 || n.stay)) return n.stay ? 'stayed the night' : 'already up till three';
    return '';
  }
  function canWalk(p, c, n) {
    if (c.d >= c.day('12/21') || c.wx === 'storm' || n.mins > 60) return false;
    const other = n.b === 'dorm' ? 'guest' : 'dorm';
    if (other === 'dorm') return true;
    return Object.keys(PEOPLE).some(id => PEOPLE[id].home === 'guest' && around(id, c));
  }
  function bondOnce(id) {
    const w = PEOPLE[id], x = st(), d = G().S.day;
    if (!w || d - (x.last[w.link] ?? -99) < 7) return 0;
    const got = G().bond(w.link, 1);
    if (got) x.last[w.link] = d;
    return got;
  }

  /* ── The screen ── */
  let cssDone = false;
  function css() {
    if (cssDone) return; cssDone = true;
    const s = document.createElement('style'); s.id = 'eqx-latenight-css';
    s.textContent = `
.eln{--ink:#0a0304;--deep:#120406;--blood:#2a0509;--clot:#4a0a12;--crim:#8f0b1f;--red:#d7102c;--red2:#ff5a5f;--bone:#f6efe9;--ash:#9a7f7c;
 position:fixed;inset:0;z-index:3000;container-type:size;overflow:hidden;background:#050102;color:var(--bone);font-family:inherit}
.eln *{box-sizing:border-box}
.eln .out{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) sepia(1) hue-rotate(-50deg) saturate(2.4) brightness(.3)}
.eln .rain{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(104deg,transparent 0 14px,rgba(246,239,233,.08) 14px 15px);background-size:200% 200%}
.eln.wet .rain{opacity:1;animation:eln-rain .5s linear infinite}@keyframes eln-rain{to{background-position:-30px 120px}}
.eln .cut{position:absolute;z-index:3;left:3cqw;top:10cqh;width:min(60cqw,152cqh);aspect-ratio:16/9}
.eln .cut .cutd{position:absolute;inset:0;width:100%;height:100%;display:block}
.eln .rm{position:absolute;overflow:hidden;background:transparent;border:0;padding:0;margin:0;cursor:pointer;font:inherit;color:inherit;text-align:left}
.eln .rm .litp{position:absolute;max-width:none;height:auto;opacity:0;transition:opacity .5s;pointer-events:none}
.eln .rm.lit .litp{opacity:1}
.eln .rm .who{position:absolute;right:4%;bottom:0;height:74%;opacity:0;transition:opacity .4s;filter:drop-shadow(0 0 1cqh rgba(0,0,0,.6));pointer-events:none}
.eln .rm.lit .who{opacity:1}
.eln .rm .lab{position:absolute;left:0;top:0;padding:.5cqh .7cqw .4cqh;background:rgba(10,3,4,.85);font-style:italic;font-weight:800;font-size:1.6cqh;line-height:1;letter-spacing:.1em;text-transform:uppercase}
.eln .rm .zz{position:absolute;left:.7cqw;bottom:.6cqh;font-style:italic;font-weight:700;font-size:1.4cqh;letter-spacing:.2em;color:var(--ash);text-shadow:0 .2cqh .4cqh #000}
.eln .rm.lit .zz{color:var(--red2)}
.eln .rm.me .lab{background:var(--red);color:var(--ink)}
.eln .rm.sel{outline:.4cqh solid var(--bone);outline-offset:-.4cqh;z-index:2}
.eln .rm.shut{opacity:.6}
.eln .rm:hover .lab,.eln .rm:focus-visible .lab{background:var(--bone);color:var(--ink)}
.eln .rm:focus{outline:0}.eln .rm:focus-visible{outline:.4cqh solid var(--red2);outline-offset:-.4cqh}
.eln .clk{position:absolute;z-index:6;right:3cqw;top:3cqh;text-align:right}
.eln .clk b{display:block;font-style:italic;font-weight:900;font-size:8cqh;line-height:.9;text-shadow:.5cqh .5cqh 0 var(--crim)}
.eln .clk span{font-weight:600;font-size:1.6cqh;letter-spacing:.22em;text-transform:uppercase;color:var(--ash)}
.eln .top{position:absolute;z-index:6;left:3cqw;top:3cqh;display:flex;gap:.8cqw;align-items:center}
.eln .top .k{font-style:italic;font-weight:900;font-size:2.4cqh;letter-spacing:.3em;text-transform:uppercase;color:var(--red2)}
.eln button.tb{font:inherit;border:1px solid var(--clot);background:var(--deep);color:var(--bone);padding:.7cqh 1cqw;font-style:italic;font-weight:800;font-size:1.6cqh;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.eln button.tb:hover,.eln button.tb:focus-visible{background:var(--bone);color:var(--ink);outline:0}
.eln .pan{position:absolute;z-index:5;right:3cqw;top:17cqh;bottom:4cqh;width:31cqw;display:flex;flex-direction:column;background:rgba(10,3,4,.94);border-left:.6cqw solid var(--red);padding:2.2cqh 1.8cqw;clip-path:polygon(0 0,100% 2%,100% 100%,0 98%);overflow:hidden}
.eln .pan .k{font-style:italic;font-weight:800;font-size:1.7cqh;letter-spacing:.3em;text-transform:uppercase;color:var(--red2)}
.eln .pan h3{margin:.6cqh 0 0;font-style:italic;font-weight:900;font-size:4.4cqh;line-height:.95;text-transform:uppercase}
.eln .pan .pic{position:relative;margin-top:1.4cqh;overflow:hidden;background:#000;flex:none;max-height:24cqh}
.eln .pan .pic .crop{position:relative;width:100%;overflow:hidden;max-height:24cqh}
.eln .pan .pic .crop img{position:absolute;max-width:none;height:auto}
.eln .pan .pic img.b{display:block;width:100%;height:22cqh;object-fit:cover;filter:brightness(.7)}
.eln .pan .pic img.f{position:absolute;right:4%;bottom:0;height:100%;width:auto}
.eln .pan .txt{flex:1;min-height:0;overflow:auto;margin-top:.4cqh}
.eln .pan p{margin:1.2cqh 0 0;font-weight:500;font-size:2.1cqh;line-height:1.42;color:#eadcd6}
.eln .pan p.say b{display:block;font-style:italic;font-weight:900;font-size:1.6cqh;letter-spacing:.16em;text-transform:uppercase;color:var(--red2);margin-bottom:.3cqh}
.eln .pan p.wrong{color:#ffc9cd;font-style:italic}
.eln .pan .acts{display:flex;flex-wrap:wrap;gap:.8cqw;padding-top:1.4cqh}
.eln .pan .acts button{font:inherit;border:0;cursor:pointer;color:var(--bone);padding:1cqh 1.3cqw .8cqh;font-style:italic;font-weight:800;font-size:1.9cqh;background:var(--crim);clip-path:polygon(0 0,100% 0,95% 100%,0 100%)}
.eln .pan .acts button small{font-weight:600;font-size:1.4cqh;opacity:.75;margin-left:.6cqw;letter-spacing:.08em}
.eln .pan .acts button:hover,.eln .pan .acts button:focus-visible{background:var(--red);color:var(--ink);outline:0}
.eln .pan .acts button.alt{background:#1e0d0a}
.eln .toast{position:absolute;z-index:8;left:34cqw;top:46cqh;transform:translate(-50%,-50%) rotate(-3deg);padding:1.2cqh 2.2cqw;background:var(--bone);color:var(--ink);font-style:italic;font-weight:900;font-size:3cqh;letter-spacing:.1em;text-transform:uppercase;opacity:0;pointer-events:none}
.eln .toast.on{animation:eln-toast 1.6s cubic-bezier(.3,1.9,.45,1) both}
@keyframes eln-toast{15%,75%{opacity:1;transform:translate(-50%,-50%) rotate(-3deg) scale(1)}0%{opacity:0;transform:translate(-50%,-50%) scale(1.4)}100%{opacity:0}}
.eln .end{position:absolute;inset:0;z-index:9;display:none;place-items:center;text-align:center;background:rgba(5,1,2,.96);padding:0 8cqw}
.eln.done .end{display:grid}
.eln .end b{display:block;font-style:italic;font-weight:900;font-size:10cqh;line-height:1;color:var(--red)}
.eln .end p{font-weight:500;font-style:italic;font-size:2.4cqh;line-height:1.5;color:var(--bone);margin:1cqh auto 2.4cqh;max-width:60cqw}
.eln .end button{font:inherit;border:0;cursor:pointer;padding:1cqh 2cqw;background:var(--bone);color:var(--ink);font-style:italic;font-weight:900;font-size:2.2cqh;letter-spacing:.1em}
.eln .end button:focus-visible{outline:.3cqh solid var(--red2);outline-offset:.4cqh}
.eln .vig{position:absolute;inset:0;z-index:7;pointer-events:none;background:radial-gradient(ellipse at 40% 50%,transparent 55%,rgba(0,0,0,.6))}
@media (max-width:720px){.eln .cut{left:2cqw;top:9cqh;width:96cqw}.eln .pan{left:2cqw;right:2cqw;width:auto;top:55cqh;bottom:2cqh;padding:1.2cqh 3cqw}
 .eln .pan h3{font-size:2.8cqh}.eln .pan .pic{display:none}.eln .pan p{font-size:1.8cqh}.eln .pan .acts button{font-size:1.6cqh}
 .eln .clk b{font-size:4.6cqh}.eln .clk{top:1.2cqh}.eln .top{top:1.4cqh}.eln .top .k{display:none}.eln .rm .lab{font-size:1.1cqh}.eln .rm .zz{font-size:1cqh}.eln .toast{left:50%;top:40cqh}
 .eln .end p{max-width:none;font-size:2cqh}}
.eln.still .rain{animation:none}.eln.still .rm .litp,.eln.still .rm .who{transition:none}.eln.still .toast.on{animation:none;opacity:1}`;
    document.head.appendChild(s);
  }
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  let open = null; // the screen while it's up
  function show(o = {}) {
    if (open) return;
    css();
    const g = G(), S = g.S, x = st(), A = ART(), base = g.base || '';
    const bgU = n => `${base}assets/femc/bg/${n}.webp`, artU = f => `${base}assets/femc/equinox/art/latenight/${f}`;
    let n = x.night;
    if (!n || n.d !== S.day) { n = x.night = { d: S.day, mins: 0, b: o.b || 'dorm', done: {}, knocked: {} }; x.n += 1; x.log.push({ d: S.day, b: n.b, who: [] }); if (x.log.length > 60) x.log = x.log.slice(-60); }
    else if (o.b) n.b = o.b;
    g.save();
    const still = (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');
    const el = document.createElement('div');
    el.className = 'eln' + (still ? ' still' : '');
    el.dataset.padnav = '';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'One a.m.');
    el.innerHTML = `<img class="out" alt=""><i class="rain"></i><div class="cut"></div>
      <div class="top"><span class="k">One a.m.</span><button type="button" class="tb" data-t="close">(Not yet.)</button><button type="button" class="tb" data-t="walk" hidden></button></div>
      <div class="clk"><b></b><span></span></div><div class="pan" aria-live="polite"></div><div class="toast"></div><i class="vig"></i>
      <div class="end"><div><b>3:00</b><p></p><button type="button">(Sleep.)</button></div></div>`;
    document.body.appendChild(el);
    const $ = s => el.querySelector(s);
    let P = null, sel = [1, 0], note = null;
    const opts = Object.assign({}, force || {}, o);
    const replan = () => { P = plan(n.b, opts); };
    replan();
    const bd = () => B[n.b], art = () => A[bd().art];
    const clock = () => { const h = 1 + Math.floor(n.mins / 60), m = n.mins % 60; return `${h}:${m ? '30' : '00'}`; };
    function cellAt(r, ci) { // rows: 0 roof, 1 top floor, 2 middle floor, 3 shared
      if (r === 0) return { k: 'roof', room: bd().roof };
      if (r === 3) return { k: bd().shared[ci].k, room: bd().shared[ci] };
      const id = P.doors[r - 1][ci];
      return { k: `d${r}${ci}`, id, me: id === 'me' };
    }
    const box = (r, ci) => (r === 0 ? art().roof : art().floors[r - 1][ci]);
    function lit(r, ci) {
      const c = cellAt(r, ci);
      if (c.room) return !(c.k === 'roof' && P.c.wet) && (!!P.vis[c.k] || c.k !== 'roof');
      if (c.me) return true;
      return !!(c.id && P.up[c.id]);
    }
    const litImg = bx => `<img class="litp" alt="" src="${artU(art().lit)}" style="width:${10000 / bx[2]}%;left:${-bx[0] / bx[2] * 100}%;top:${-bx[1] / bx[3] * 100}%">`;
    function paint() {
      el.classList.toggle('wet', P.c.wet);
      $('.out').src = bgU(bd().out);
      $('.clk b').textContent = clock();
      $('.clk span').textContent = bd().n + (P.c.wet ? ' · rain' : P.c.wx === 'snow' ? ' · snow' : '');
      const wb = $('[data-t=walk]'); const can = canWalk(P, P.c, n);
      wb.hidden = !can; wb.innerHTML = n.b === 'dorm' ? '(Walk to the guesthouse.) · 30 min' : '(Walk home.) · 30 min';
      let h = `<img class="cutd" alt="" src="${artU(art().dark)}">`;
      for (let r = 0; r < 4; r++) for (let ci = 0; ci < (r === 0 ? 1 : 3); ci++) {
        const c = cellAt(r, ci), bx = box(r, ci), L = lit(r, ci), isSel = sel[0] === r && sel[1] === ci;
        let lab, zz, who = '';
        if (c.room) {
          const shut = c.k === 'roof' && P.c.wet, v = shut ? null : P.vis[c.k];
          lab = c.room.n; zz = shut ? 'chained' : v ? `${PEOPLE[v].n} is here` : 'empty';
          if (v) who = `<img class="who" alt="" src="${g.portrait(v, 'neutral') || ''}">`;
        } else if (c.me) { lab = 'Solar'; zz = 'you'; }
        else if (!c.id) { lab = 'Spare room'; zz = ''; }
        else {
          lab = PEOPLE[c.id].n;
          if (P.where[c.id]) zz = 'lamp on · out';
          else { zz = P.up[c.id] ? 'up' : 'z z z'; if (P.up[c.id]) who = `<img class="who" alt="" src="${g.portrait(c.id, 'neutral') || ''}">`; }
        }
        h += `<button type="button" class="rm${L ? ' lit' : ''}${c.me ? ' me' : ''}${isSel ? ' sel' : ''}${c.k === 'roof' && P.c.wet ? ' shut' : ''}" data-r="${r}" data-c="${ci}" style="left:${bx[0]}%;top:${bx[1]}%;width:${bx[2]}%;height:${bx[3]}%" aria-label="${esc(lab)}${zz ? `, ${esc(zz)}` : ''}">${litImg(bx)}${who}<span class="lab">${esc(lab)}</span><span class="zz">${esc(zz)}</span></button>`;
      }
      $('.cut').innerHTML = h;
      panel();
    }
    function pic(r, ci, face, bgSlug) {
      if (bgSlug) return `<div class="pic"><img class="b" alt="" src="${bgU(bgSlug)}">${face ? `<img class="f" alt="" src="${face}">` : ''}</div>`;
      // A bedroom: the lit cut-away cropped to that room's box (the same picture the room shows), the face over it.
      const bx = box(r, ci), ratio = (bx[3] * art().h) / (bx[2] * art().w) * 100;
      const img = `<img alt="" src="${artU(art().lit)}" style="width:${10000 / bx[2]}%;left:${-bx[0] / bx[2] * 100}%;top:${-bx[1] / bx[3] * 100}%">`;
      return `<div class="pic"><div class="crop" style="padding-top:${ratio}%">${img}</div>${face ? `<img class="f" alt="" src="${face}">` : ''}</div>`;
    }
    function panel() {
      const [r, ci] = sel, c = cellAt(r, ci), key = c.k, done = n.done[key], el2 = $('.pan');
      let k = '', name = '', body = '', acts = '', picH = '';
      const act = (a, label, t, alt) => `<button type="button" data-a="${a}"${alt ? ' class="alt"' : ''}>${esc(label)}${t ? `<small>${esc(t)}</small>` : ''}</button>`;
      const say = (id, t) => `<p class="say"><b>${esc(PEOPLE[id].n)}</b>${esc(t)}</p>`;
      if (c.me) {
        k = n.b === 'dorm' ? 'Your room' : 'Across town'; name = 'Solar';
        picH = pic(r, ci, g.portrait('solar', 'neutral'));
        body = `<p>${esc(note || pickLine(SOLAR_ROOM, P.c, 'solar-room', 'sr'))}</p>`;
        acts = act('sleep', '(Go to sleep.)', '', true);
      } else if (c.room) {
        const shut = c.k === 'roof' && P.c.wet, v = shut ? null : P.vis[c.k], R = ROOMS[c.k];
        k = shut ? 'Chained in the rain' : 'Down the hall'; name = c.room.n;
        const slug = c.k === 'roof' && P.c.wx === 'snow' ? c.room.snow : c.room.bg;
        picH = pic(r, ci, v ? g.portrait(v, done ? 'happy' : 'neutral') : '', slug);
        if (note) body = note;
        else if (shut) body = '<p>The roof door was chained when it rained. Water ran under it and pooled on the top step.</p>';
        else if (P.eerie[c.k]) body = `<p class="wrong">${esc(R.eerie)}</p>`;
        else body = `<p>${esc(pickLine(R.here, P.c, `room-${c.k}`, `rh-${n.b}-${c.k}`))}</p>${v ? say(v, lineFor(v, 'say', P.c)) : ''}`;
        if (!shut && !done) acts += act('sit', v ? `(Stay with ${PEOPLE[v].n}.)` : '(Stay a while.)', '30 min');
        acts += act('back', '(Back.)', '', true);
      } else if (!c.id) {
        k = 'Down the hall'; name = 'Spare room';
        body = `<p>${esc(note || 'Boxes, a folded futon, the radiator ticking to itself. Nobody’s room this year.')}</p>`;
        acts = act('back', '(Back.)', '', true);
      } else {
        const id = c.id, w = PEOPLE[id];
        name = w.n;
        if (P.where[id]) {
          k = 'Light under the door';
          body = `<p>${esc(note || `The lamp was on, but nobody answered. The door gave a little: empty. ${w.n} had to be in the ${P.where[id].n.toLowerCase()}.`)}</p>`;
          acts = act('back', '(Back.)', '', true);
        } else if (P.up[id]) {
          k = done ? 'You were just here' : 'Light under the door';
          picH = pic(r, ci, g.portrait(id, done ? 'happy' : 'neutral'), w.room);
          body = note || say(id, lineFor(id, 'say', P.c));
          if (!done) acts += act('sit', '(Sit a while.)', '30 min');
          else if (n.ask === id && STAY[id] && dating(id, P.c)) acts += act('stay', '(Stay.)', 'the night');
          acts += act('bye', 'Goodnight.', '', true);
        } else {
          k = 'Dark under the door';
          body = `<p>${esc(note || 'Asleep. Knock anyway?')}</p>`;
          if (!n.knocked[key]) acts += act('knock', '(Knock softly.)');
          acts += act('back', '(Let them sleep.)', '', true);
        }
      }
      el2.innerHTML = `<span class="k">${esc(k)}</span><h3>${esc(name)}</h3>${picH}<div class="txt">${body}</div><div class="acts">${acts}</div>`;
      note = null;
    }
    function toast(t) { const tt = $('.toast'); tt.textContent = t; tt.classList.remove('on'); void tt.offsetWidth; tt.classList.add('on'); }
    function spend() {
      n.mins += 30; g.save();
      if (n.mins >= 120 && !n.ask) later(finish, still ? 0 : 900);
    }
    const timers = new Set();
    const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (open) fn(); }, ms); timers.add(id); };
    function finish() {
      $('.clk b').textContent = n.stay ? clock() : '3:00';
      $('.end b').textContent = n.stay ? 'Goodnight' : '3:00';
      $('.end p').textContent = n.stay ? pickLine(STAY[n.stay].stay, P.c, n.stay, `st-${n.stay}`) : (END[n.b] || END.dorm);
      el.classList.add('done');
      setTimeout(() => $('.end button').focus({ preventScroll: true }), 60);
    }
    function logWho(id) { const l = st().log[st().log.length - 1]; if (l && l.d === S.day && id && !l.who.includes(id)) l.who.push(id); }
    function act(a) {
      const [r, ci] = sel, c = cellAt(r, ci);
      if (a === 'sleep') return finish();
      if (a === 'back' || a === 'bye') { if (n.ask) { n.ask = null; g.save(); if (n.mins >= 120) return finish(); } sel = [1, 0]; return paint(); }
      if (a === 'stay') {
        const id = n.ask, w = PEOPLE[id];
        if (!id || !STAY[id]) return paint();
        n.stay = id; n.ask = null;
        const x2 = st(); x2.stays ||= {}; x2.stays[id] = (x2.stays[id] || 0) + 1; logWho(id);
        g.setGlow && g.setGlow({ who: w.link, kind: 'night' });
        g.save();
        return finish();
      }
      if (n.mins >= 120) return finish();
      if (a === 'knock') {
        n.knocked[c.k] = 1; g.save();
        const id = c.id;
        if (id === 'haechan') note = `<p>${esc(KNOCK.haechan)}</p>`;
        else if (roll(`kn-${id}`) < 0.3) { note = `<p>${esc(KNOCK.back)}</p>`; toast('knock knock'); }
        else note = `<p>${esc(pickLine(KNOCK.snore, P.c, `kn-${id}`, `kns-${id}`))}</p>`;
        return paint();
      }
      if (a === 'sit') {
        n.done[c.k] = 1;
        let out = '', who = null;
        if (c.room) {
          const v = P.vis[c.k], R = ROOMS[c.k];
          who = v;
          out = v ? `<p>${esc(R.with.replace(/\{n\}/g, PEOPLE[v].n))}</p>` : `<p>${esc(pickLine(R.alone, P.c, `alone-${c.k}`, `ra-${c.k}`))}</p>`;
          // Haechan wanders through when she's with another romance (the dorm; he's up and not somewhere else).
          if (v && v !== 'haechan' && n.b === 'dorm' && dating(v, P.c) && P.up.haechan && !P.where.haechan && roll(`pass-${c.k}`) < 0.35) {
            const t = v === 'akihiko' && roll('pass-aki') < 0.5 ? PASSER_AKI : PASSER[Math.floor(roll('pass-l') * PASSER.length) % PASSER.length];
            out += `<p class="say"><b>Haechan</b>${esc(t)}</p>`;
          }
        } else {
          who = c.id; out = `<p>${esc(lineFor(c.id, 'sit', P.c))}</p>`;
          // A romance asks her to stay (their own room; Kat, Nov 30).
          if (STAY[c.id] && dating(c.id, P.c) && !n.stay) { n.ask = c.id; out += `<p class="say"><b>${esc(PEOPLE[c.id].n)}</b>${esc(pickLine(STAY[c.id].ask, P.c, c.id, `sa-${c.id}`))}</p>`; }
        }
        if (who) {
          const x2 = st(); x2.seen[who] = (x2.seen[who] || 0) + 1; logWho(who);
          const got = bondOnce(who);
          if (got) { toast(`${PEOPLE[who].n} ♪`); g.sfx && g.sfx('femc-rankup'); }
        }
        note = out;
        spend();
        return paint();
      }
    }
    function walk() {
      const c = P.c, there = n.b === 'dorm';
      n.b = there ? 'guest' : 'dorm'; n.done = {}; n.knocked = {};
      replan(); sel = [1, 0];
      spend();
      paint();
      $('.pan').innerHTML = `<span class="k">${there ? 'Out the front door' : 'The walk home'}</span><h3>${esc(bd().n)}</h3><div class="txt"><p>${esc(there ? (c.wet ? WALK.thereWet : WALK.there) : WALK.home)}</p></div><div class="acts"><button type="button" data-a="back">(Go in.)</button></div>`;
    }
    function close(sleep) {
      if (!open) return;
      timers.forEach(clearTimeout); timers.clear();
      W.removeEventListener('keydown', key, true);
      el.remove(); open = null;
      if (sleep) {
        const x3 = st(); x3.after = { d: S.day, tired: n.mins >= 60, stay: n.stay || null, b: n.b };
        if (!x3.after.tired && !x3.after.stay) delete x3.after;
        G().save();
        const b = document.querySelector('#g-main [data-next]');
        if (b && !b.disabled && G().S.slot === 'late') b.click();
      } else { refreshButton(); const b = document.querySelector('#g-main .eqx-ln-go'); b && b.focus({ preventScroll: true }); }
    }
    el.addEventListener('click', e => {
      const t = e.target.closest('[data-t]'), a = e.target.closest('[data-a]'), rm = e.target.closest('.rm');
      if (el.classList.contains('done')) { if (e.target.closest('.end button')) close(true); return; }
      if (t) { if (t.dataset.t === 'close') close(false); else if (t.dataset.t === 'walk') walk(); return; }
      if (a) return act(a.dataset.a);
      if (rm) { sel = [+rm.dataset.r, +rm.dataset.c]; paint(); const f = $('.pan [data-a]'); f && f.focus({ preventScroll: true }); }
    });
    function key(e) {
      if (!document.body.contains(el)) return;
      if (el.classList.contains('done')) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); } else e.stopPropagation(); return; }
      let [r, ci] = sel;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault(); e.stopPropagation();
        if (e.key === 'ArrowUp') r = Math.max(0, r - 1); else if (e.key === 'ArrowDown') r = Math.min(3, r + 1);
        else if (e.key === 'ArrowLeft') ci = Math.max(0, ci - 1); else ci = Math.min(2, ci + 1);
        if (r === 0) ci = 0; else if (sel[0] === 0 && (e.key === 'ArrowDown')) ci = 1;
        sel = [r, ci]; paint();
        const b = el.querySelector('.rm.sel'); b && b.focus({ preventScroll: true });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.stopPropagation();
        const ae = document.activeElement;
        if (ae && el.contains(ae) && ae.tagName === 'BUTTON' && !ae.classList.contains('rm')) return; // the button handles it
        e.preventDefault(); const f = $('.pan [data-a]'); f && f.click();
      } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(false); }
      else e.stopPropagation();
    }
    W.addEventListener('keydown', key, true);
    open = { el, close };
    paint();
    if (n.mins >= 120 || n.stay) finish();
    else { const b = el.querySelector('.rm.sel'); b && b.focus({ preventScroll: true }); }
  }

  /* ── The hook: Stay up beside Sleep on the plain bedtime screen ── */
  function isBedtime(main) {
    const g = G();
    if (!g || !main || !main.classList.contains('is-seg') || g.S.slot !== 'late' || g.S.epi) return false;
    const b = main.querySelector('.g-seg-next [data-next]'), k = main.querySelector('.g-kicker');
    return !!(b && /^Sleep/.test(b.textContent.trim()) && k && /Solar.s Room/.test(k.textContent));
  }
  function refreshButton() {
    const main = document.getElementById('g-main');
    if (!main) return;
    const have = main.querySelector('.eqx-ln-go');
    const ok = isBedtime(main) && !why(force || {});
    if (!ok) { if (have) have.remove(); return; }
    if (have) return;
    const sleep = main.querySelector('.g-seg-next [data-next]');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'g-btn eqx-ln-go'; b.textContent = 'Stay up ▸';
    b.addEventListener('click', () => { if (!sleep.disabled) show(force || {}); });
    sleep.parentNode.insertBefore(b, sleep);
  }
  /* ── The next day: a few lines on its first plain screen (Kat, Nov 30) ── */
  function afterLines(a, c) {
    const pick = (list, key) => { const ok = list.filter(l => !l.id || around(l.id, c)); return ok.length ? txt(ok[Math.floor(roll(key) * ok.length) % ok.length]) : ''; };
    if (a.stay && STAY[a.stay]) {
      const s = STAY[a.stay], out = [pick(s.morning, `am-${a.stay}`)];
      if (s.needle && a.stay !== 'haechan' && around('haechan', c)) out.push(pick(s.needle, `nd-${a.stay}`));
      return out.filter(Boolean);
    }
    if (a.tired) return [pick(TIRED.body, 'tb'), pick(TIRED.who, 'tw')].filter(Boolean);
    return [];
  }
  function morning() {
    const g = G(), S = g && g.S, x = S && S.eqxLate, a = x && x.after;
    if (!a || a.shown || S.phase !== 'play') return;
    if (S.day > a.d + 1) { delete x.after; return; }
    if (S.day !== a.d + 1) return;
    const main = document.getElementById('g-main'), box = main && main.classList.contains('is-seg') && main.querySelector('.g-seg-box');
    if (!box || box.querySelector('.eqx-ln-after')) return;
    const lines = afterLines(a, ctxNow());
    a.shown = 1; g.save();
    if (!lines.length) return;
    if (!document.getElementById('eqx-ln-after-css')) {
      const s = document.createElement('style'); s.id = 'eqx-ln-after-css';
      s.textContent = '.eqx-ln-after{margin:0 0 .8em;padding:.1em 0 .1em .8em;border-left:2px solid #8f0b1f;font-style:italic;opacity:.92}.eqx-ln-after span{display:block;font-size:.72em;letter-spacing:.14em;text-transform:uppercase;font-style:normal;color:#ff5a5f;margin-bottom:.3em}.eqx-ln-after p{margin:.25em 0}';
      document.head.appendChild(s);
    }
    box.insertAdjacentHTML('afterbegin', `<div class="eqx-ln-after"><span>${a.stay ? 'The morning after' : 'Last night'}</span>${lines.map(t => `<p>${esc(t)}</p>`).join('')}</div>`);
  }
  function watch() {
    const main = document.getElementById('g-main');
    if (!main) return setTimeout(watch, 300);
    let q = false;
    new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; try { refreshButton(); } catch (e) {} try { morning(); } catch (e) {} }, 30); }).observe(main, { childList: true });
    try { refreshButton(); } catch (e) {} try { morning(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();

  W.FemcEqxLateNight = { show, plan, why, PEOPLE };
  W.__eqxLateNight = {
    open: (o = {}) => show(o),
    force: o => { force = o || null; try { refreshButton(); } catch (e) {} return force; },
    plan: (b = 'dorm', o = {}) => { const p = plan(b, Object.assign({}, force || {}, o)); return { doors: p.doors, up: Object.keys(p.up).filter(k => p.up[k]), asleep: Object.keys(p.up).filter(k => !p.up[k]), shared: p.vis, eerie: Object.keys(p.eerie).filter(k => p.eerie[k]), wx: p.c.wx }; },
    can: () => why(force || {}) || 'yes',
    state: () => G().S.eqxLate,
    after: (o = { tired: true }) => { const x = st(); x.after = Object.assign({ d: G().S.day - 1 }, o); G().save(); morning(); return x.after; },
    reset: () => { delete G().S.eqxLate; G().save(); }
  };
})();
