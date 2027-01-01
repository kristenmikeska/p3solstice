/* Persona 3: Equinox · Seen together (Nov 29 2026; Kat's pick of demo 26, mockups/equinox-ideas/bond-seen.html: "Let's try it
   and I'll see how it plays"). Solar seeing more than one person in town: places have regulars, so a date can be seen.
   Loads on femc-equinox-game.html after core.js and scene.js (anywhere after them; it patches FemcScene.play in place, which
   game/ui.js reads through the same object). No engine file changed. `?noseen=1` turns it off.

   Kat's rulings (Nov 29):
     1. Both ways, A rare. B "word gets around" is the usual one: a friend sees, the photo goes round the group chats, the
        texts come the next morning. A "the run-in": the other romance walks into the date on screen and Solar picks.
     2. Haechan never cracks. He knows about the others, he's secure; he gets sarcastic, jokey, and talks TO the other person.
     3. "Out in the open" is a separate talk with each romance. After it, being seen reads as teasing for that person.
     4. A crack costs cold texts for a few days, then a thaw. Mood only: NO rank, ♪, route, flag-others-read or ending effect.

   Who counts: the six romances (haechan, akihiko, shinjiro, jungwon, jihoon, minji) once their route is 'romance' (each
   link's rank 8 sets it, 10/2 Shinjiro … 12/6 Haechan), met, not reversed, not lost (dead.<id>). So in practice from
   October / December to the end of the year. A date = a scene with that link whose label starts with their name
   (rank, hangout, after-MAX time), played live.
   Public places: matched on the scene's place line (PLACES below); the dorm, the guesthouse, the boarding house, the
   hospital and the Well are never public. Each place has regulars (who might walk in: A) and a witness (who sees: B).

   B · word gets around: after a date at a public place, 30% (rolled per day / slot / link, seeded by the run), at least 5
     days since the last B and 3 since the last A, only if a witness for that place is met and alive and at least one other
     romance is dating Solar, never in the week after a night someone was lost (10/23, 11/22, 1/20, 2/18 with that dead.*).
     Same day: the witness's post in a group chat Solar is in (dorm or the sisters' chat), a forward into Hanni's rota
     (dorm and guesthouse), then from the next morning one 1:1 text from every other romance dating her. Each has replies
     (no ♪). Someone not "out in the open" cracks; someone who is teases; Haechan is always Haechan.
   A · the run-in: at the end of a hangout (not a rank scene) at a public place, 8%, at least 21 days since the last A and 3
     since the last B, when a regular of that place (another romance dating Solar) is around; never on a hangout whose
     scene changes background or shows a CG (it might cut to a room). Four choices: Sit with us (speaks) / (Wave, keep
     going) / (Let go of the date's hand) / (Hold on tighter). Not out in the open: the walker-in cracks (sit, wave, hold);
     letting go cracks the date. Haechan, either side, never cracks.
   The talk ("out in the open"): offered at the end of a hangout with a romance at rank 8+ on their romance route, while
     Solar is dating someone else too, until she's had it with them; "(Not tonight.)" puts it off 5 days. Sets
     seen.talk-<id> (read only here).
   A crack: cold for 3 days (their hangouts open on a cooler line; their morning text is short), then a thaw text on day 4.
     A second crack while cold starts the 3 days again. Nothing else.
   Texts: built at the moment and saved in S.eqxSeen.texts; kept in window.FEMC_GAME_TEXTS.texts (ids 'seen-*') for the
     save that made them (resynced on every save and load), so core.js delivers and answers them like any dated text.
   Save: S.eqxSeen = { lastA, lastB, open: { id: day }, cold: { id: { from, until } }, asked: { id: day }, texts: [], n, log }.
   Flags (end of flags.js `cosmetic`): seen.a-sit / seen.a-wave / seen.a-letgo / seen.a-hold (a run-in's pick, cleared once
     read), seen.talk-<id> (the talk happened).
   Debug: window.__eqxSeen
     .state()                 the save's S.eqxSeen and who counts as dating today
     .pretend(['akihiko', …]) treat these as dating (memory only, nothing saved; [] clears)
     .b(id)                   word gets around now, as if a date with <id> at their public home just ended
     .a()                     the next hangout at a public place (any place, with pretend) plays the run-in
     .talk(id)                the next hangout with <id> offers the talk
     .reset()                 clears S.eqxSeen (and the seen.* flags)
   Art (art batch 213, Nov 30; EQUINOX-ART-TODO 48): the run-in shows Kat's CG of the one who walks in,
     cg/eqx-seen-caught-<id>.webp (`CAUGHT`), from the arrival line until the four choices, only when the run-in happens at
     the place that picture is drawn in (each shows one place: Haechan the mall, Akihiko the pier, Shinjiro the strip,
     Jungwon school, Jihoon Game Panic in the mall, Minji seaside park); anywhere else it stays words. The witness's post
     carries the place's photo, tp-equinox-seen-<place> (art/texts/equinox/, tools/femc-text-photos.py): all eight are in
     (the pier, seaside park, the gym, the station and the mall in batch 213; the strip, school and the shrine in batch 214).
   Writing: no novel titles, places only; plain choice = Solar speaks, (parentheses) = she acts; cut away before anything.
   [INVENTED — confirm]: who's a regular where and who witnesses (PLACES); the witnesses' chat lines and the forward into
   the rota; the red in the glass in the photo (one B in three); every line here. */
(function () {
  'use strict';
  if (/[?&]noseen=1/.test((window.location && window.location.search) || '')) return;
  const G = () => window.FemcGame;
  const ROM = ['haechan', 'akihiko', 'shinjiro', 'jungwon', 'jihoon', 'minji'];
  const ODDS = { b: 0.3, a: 0.08 };
  const COOL = { b: 5, a: 21, cross: 3, retry: 5, cold: 3 };
  const TALK_RANK = 8;
  // Nights someone can be lost, and the flags that say they were: no gossip in the week after.
  const MOURN = [['10/23', ['dead.shinjiro']], ['11/22', ['dead.aigis']],
    ['1/20', ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark']], ['2/18', ['dead.junpei']]];

  /* ── Places: the scene's place line → regulars (romances who might walk in) and witnesses (link id, speaker, chat). ── */
  const W = { yukari: ['yukari', 'yukari', 'dorm'], yunjin: ['yunjin', 'yunjin', 'dorm'], hanni: ['hanni', 'hanni', 'sisters'],
    hyein: ['hyein', 'hyein', 'sisters'], junpei: ['junpei', 'junpei', 'dorm'], fuuka: ['fuuka-chenle', 'fuuka', 'dorm'] };
  const PLACES = [
    { key: 'pier', re: /^Port Island · (Pier|Bay Road)/, spot: 'the pier', photo: 'pier', regs: ['akihiko', 'minji'], wit: ['yukari', 'yunjin'],
      arrive: 'when someone came down the boards behind them at a runner’s pace and stopped' },
    { key: 'seaside', re: /^Port Island · Seaside Park/, spot: 'seaside park', photo: 'seaside', regs: ['minji', 'akihiko', 'haechan'], wit: ['hanni', 'hyein'],
      arrive: 'when someone came along the sea wall and stopped short' },
    { key: 'gym', re: /^Port Island · Boxing Gym/, spot: 'the boxing gym', photo: 'gym', regs: ['akihiko', 'shinjiro'], wit: ['yunjin', 'yukari'],
      arrive: 'when the door to the street banged and someone stopped on the mat' },
    { key: 'portstation', re: /^Port Island( Station| · Station)/, spot: 'port island station', photo: 'station', regs: ['jungwon', 'jihoon'], wit: ['yunjin', 'yukari'],
      arrive: 'when someone came off the escalator and stopped dead in the crowd' },
    { key: 'mall', re: /^Paulownia Mall/, spot: 'the mall', photo: 'mall', regs: ['jihoon', 'haechan', 'minji'], wit: ['hyein', 'yunjin'],
      arrive: 'when the door went and someone stopped just inside it' },
    { key: 'strip', re: /^Iwatodai( · (The Strip|River Street)| Station)/, spot: 'the strip', photo: 'strip', regs: ['shinjiro', 'jungwon', 'jihoon', 'haechan'], wit: ['junpei', 'yukari'],
      arrive: 'when someone turned the corner under the streetlight and stopped' },
    { key: 'school', re: /^Gekkoukan High · (?!Student Council Room)/, spot: 'school', photo: 'school', regs: ['haechan', 'jungwon'], wit: ['yukari', 'hanni'],
      arrive: 'when someone came round the corner of the building and stopped' },
    { key: 'shrine', re: /^Naganaki Shrine/, spot: 'the shrine', photo: 'shrine', regs: ['jungwon', 'shinjiro'], wit: ['fuuka', 'yukari'],
      arrive: 'when someone came up the last of the stone steps and stopped' }
  ];
  const placeOf = p => PLACES.find(x => x.re.test(String(p || ''))) || null;
  // Kat's "walking in" CGs: who → the PLACES key their picture is drawn at (see the header).
  const CAUGHT = { haechan: 'mall', akihiko: 'pier', shinjiro: 'strip', jungwon: 'school', jihoon: 'mall', minji: 'seaside' };

  /* ── The six: names, pronouns and every line they say here. {d} = the date's name. ── */
  const P = { haechan: 'he', akihiko: 'he', shinjiro: 'he', jungwon: 'he', jihoon: 'he', minji: 'she' };
  const obj = id => (P[id] === 'she' ? 'her' : 'him');
  const NAME = { haechan: 'Haechan', akihiko: 'Akihiko', shinjiro: 'Shinjiro', jungwon: 'Jungwon', jihoon: 'Jihoon', minji: 'Minji' };
  const low = id => NAME[id].toLowerCase();
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });

  const L = {
    haechan: {
      walk: d => [N(`Haechan arrived the way he arrived everywhere, like he’d been sent for, and saw them, and his eyebrows went up by exactly the amount they went up for a good joke.`),
        d === 'akihiko' ? T('haechan', 'smirk', 'Sanada. Of course it’s you.') : T('haechan', 'smirk', `Oh, this is nice. Don’t get up, ${NAME[d]}. I’m not staying. I’m just looking.`)],
      sit: (d, open) => [N(`He sat down with them before anyone had finished the sentence, knees up, elbows on them, the most at home anyone had ever been at somebody else’s date.`),
        T('haechan', 'smirk', `${NAME[d]}. She walks on the left. Always. You’re on her left. Fix it. ${open ? 'I’m a gift.' : 'Write it down.'}`)],
      wave: d => [N(`He waved back with two fingers, the full bored salute, and mouthed something at her that was definitely *you owe me dessert*, and then, to ${NAME[d]}, a thumbs up so sincere it was an insult.`)],
      hold: d => [N(`Haechan looked at their hands and then, slowly, at ${NAME[d]}, and smiled the smile he kept for referees.`),
        T('haechan', 'smirk', 'Good grip. Don’t stop now, you’ll lose your nerve.')],
      letgo: other => [{ n: `He looked at his empty hand, then at her, then picked her hand back up like something she’d dropped and put it back where it had been.`, sfx: 'soft' },
        T('haechan', 'smirk', `${NAME[other]}, she does this. Don’t take it personally. I don’t.`)],
      toOther: other => (other === 'akihiko' ? T('haechan', 'smirk', 'Sanada. Pull up a chair. Close your mouth first.') : T('haechan', 'smirk', `${NAME[other]}! Sit. I’ll tell you how she takes her coffee. It’s a whole thing.`)),
      text: d => ({
        akihiko: ['saw the picture', 'tell sanada the road side thing only counts if he commits. he keeps drifting'],
        shinjiro: ['saw the picture', 'tell shinjiro i want the recipe. he knows which one'],
        jungwon: ['saw the picture', 'jungwon sits like he’s being graded. tell him he passed. barely'],
        jihoon: ['saw the picture', 'jihoon’s doing his good side. he doesn’t have one. tell him i said'],
        minji: ['saw the picture', 'minji took a better one of you last week. tell her i’m keeping score on her behalf']
      }[d] || ['saw the picture', 'cute. i’ve seen cuter. i was in it']),
      replies: () => [{ t: 'you’re impossible', then: [{ from: 'haechan', t: 'i’m consistent' }] },
        { t: '(Send him the picture back.)', silent: true, then: [{ from: 'haechan', t: 'framing it. above the dryer. next to mine, which is better' }] }],
      talk: () => [{ n: `He didn’t stop folding. He had one of her shirts in his hands, which wasn’t his, and he folded it in three the way she did and not the way he did, and he let her get all the way to the end of it before he looked up.`, sfx: 'cloth' },
        T('haechan', 'neutral', '{.Sol. I know..}'),
        N(`He said it the way he’d say the sky was out, and then, because she was still standing there with her face doing whatever it was doing, he put the shirt down.`),
        T('haechan', 'smirk', 'I’ve known in four cities. I’m not keeping score. I’d win, but I’m not keeping it.'),
        T('haechan', 'neutral', 'You come home. That’s the bit I care about. {_You always come home._}'),
        N(`She’d had a speech. Somewhere around the second sentence it had stopped being necessary, and he’d let her finish it anyway, which was its own sentence.`)]
    },
    akihiko: {
      walk: d => [{ n: `Akihiko had his hood up and one earbud in and a carton of milk in his hand, mid-run, and he stopped dead like he’d hit the end of a lap.`, sfx: 'run-concrete' },
        d === 'haechan' ? T('akihiko', 'competitive', 'Haechan. Round two, then.') : T('akihiko', 'surprised', 'Huh. Didn’t know you liked this place.')],
      sit: (d, open) => (open ? [T('akihiko', 'competitive', 'Mind if I sit? Kidding. Mostly.'), N(`He sat. He shook ${NAME[d]}’s hand like it was the bell for round one and grinned the whole time, all teeth.`)]
        : [T('akihiko', 'serious', 'Mind if I sit. I’ll be good.'), N(`He shook ${NAME[d]}’s hand like it was the bell for round one, and sat, and drank his milk, and didn’t look at Solar once, which for Akihiko took training.`)]), // Dec 13 2026 (review) (he lives or trains with every date; not a stranger's greeting)
      wave: (d, open) => (open ? [T('akihiko', 'competitive', 'Rematch for your time this weekend. Fair’s fair.')]
        : [{ n: `He lifted the carton an inch, which was a wave, and went back out into the evening at a pace that was not his warm-down pace.`, sfx: 'steps-concrete' }]),
      hold: (d, open) => (open ? [N(`Akihiko clocked their hands and grinned, the grin he wore at the start of a spar.`), T('akihiko', 'competitive', 'Noted. I train harder than him.')]
        : [N(`He nodded, once, like he’d been told the score. He hated losing. He hated more that nobody had told him there was a match.`)]),
      letgo: () => [N(`He let her hand go when she pulled, easy, the way he’d let go of a rope he didn’t need, and then he put both hands in his jacket pockets and looked at something a long way off.`)],
      cold: ['Saw the photo.', 'Gym at six tomorrow. If you want.'],
      warm: ['Saw the photo. You owe me a weekend.', 'Fair’s fair.'],
      sorry: [{ from: 'akihiko', t: 'Not now. Six. If you want.' }], read: [],
      tease: [{ from: 'akihiko', t: 'I don’t get jealous. I get faster.' }],
      opener: `Akihiko said hello the way he said it to first-years, polite and finished, and ran the first lap of the conversation alone.`,
      thaw: ['Ran past the place today. It’s a good place.', 'Bench by the window’s better. Next time.'],
      thawReply: [{ t: 'next time then', then: [{ from: 'akihiko', t: 'Next time.' }] }, { t: '(Send him a thumbs up.)', silent: true, then: [{ from: 'akihiko', t: '.' }] }],
      talk: () => [N(`He listened the way he listened to Mitsuru’s briefings, both hands still, the whole of him pointed at her, and when she finished he breathed out through his nose.`),
        T('akihiko', 'serious', 'Okay. So it’s a match.'),
        T('akihiko', 'earnest', 'I don’t mind a fair fight. I mind not knowing there was one. Now I know.'),
        N(`Then, because he was Akihiko and couldn’t help it, he rolled his shoulders like a man getting ready for a bell nobody else could hear.`)]
    },
    shinjiro: {
      walk: () => [{ n: `Shinjiro had a paper bag of something for the dorm under his arm, his coat collar up, his change from it still in his hand, and he saw her, and saw who she was with, and the change went into his pocket very slowly.`, sfx: 'bag' },
        T('shinjiro', 'serious', '{.…Tch..}')],
      sit: (d, open) => (open ? [T('shinjiro', 'neutral', '…Get the large. It’s better.'), N(`He didn’t sit. He did tell ${NAME[d]} to make sure she ate something, which from him was a seat at the table.`)]
        : [T('shinjiro', 'serious', '…Hey. I’m not sitting. I’ve got stuff getting cold.')]),
      wave: (d, open) => (open ? [N(`He jerked his chin at her, which was a whole conversation, and at ${NAME[d]}’s plate, which was another: *eat that properly*.`)]
        : [T('shinjiro', 'serious', '…Enjoy your food.')]),
      hold: (d, open) => (open ? [T('shinjiro', 'neutral', '…Don’t let go on my account. I’ve seen worse.')]
        : [N(`He looked at their hands for exactly as long as it took to look away, and went, without whatever he’d come for.`)]),
      letgo: () => [N(`He just looked at his hand for a second. Then he put it in his coat pocket and kept it there the rest of the evening, which was worse.`)],
      cold: ['saw.', 'eat breakfast'],
      warm: ['saw. looked like a good place', 'did they do it right'],
      sorry: [{ from: 'shinjiro', t: 'later. eat first' }], read: [],
      tease: [{ from: 'shinjiro', t: 'whatever. bring me one next time' }],
      opener: `Shinjiro fed her, the way he always did, and said almost nothing while he did it, which was not the way he always did it.`,
      thaw: ['made too much', 'it’s in the fridge. yours is the one with the lid'],
      thawReply: [{ t: 'thank you shinji', then: [{ from: 'shinjiro', t: 'it’s just food' }] }, { t: '(Go down and eat it.)', silent: true, then: [{ from: 'shinjiro', t: 'hot. i said hot' }] }],
      talk: () => [{ n: `He didn’t stop stirring. The pot went round twice, three times, and the steam came up between them like something that would have to be got through.`, sfx: 'pot' },
        T('shinjiro', 'serious', '…You think I don’t watch who you come home with? {_I watch the door._} That’s the whole job.'),
        T('shinjiro', 'neutral', 'Long as somebody’s feeding you.'),
        { n: `He tasted the spoon. He added salt it didn’t need. He handed her a bowl, and that was it, that was the conversation, and her chest unknotted by about a thread.`, sfx: 'plate' }]
    },
    jungwon: {
      walk: () => [N(`Jungwon had a stack of council folders against his chest and was walking fast, the way he walked when he’d stayed too late, and he stopped so neatly that the girl behind him nearly walked into his back.`),
        T('jungwon', 'surprised', 'Oh. Hi.')],
      sit: (d, open) => (open ? [T('jungwon', 'happy', 'Hi. Have fun. Tell me about it later? With details. I’m making a list.')]
        : [T('jungwon', 'neutral', 'Hello. I’ll only stay a minute.'), N(`He sat down on the very edge of the seat like he’d been called to the principal’s office, folders on his knees, and asked ${NAME[d]} three polite questions in a row.`)]), // Dec 13 2026 (review) (he has known every date for years; not a stranger's greeting)
      wave: (d, open) => (open ? [{ n: `He waved back with the folders, which was a mistake, and caught two of them, and laughed at himself, and went.`, sfx: 'page' }]
        : [T('jungwon', 'neutral', 'No, it’s fine. I was just leaving. I was always just leaving.')]),
      hold: (d, open) => (open ? [T('jungwon', 'happy', 'That’s fine. I’m noting it. For the minutes.')]
        : [N(`He saw. He did the thing he did with a paper he’d already marked wrong in his head: folded it away, neat, to deal with later, and said goodnight to both of them by name.`)]),
      letgo: () => [T('jungwon', 'neutral', '…Okay.'), N(`He put his hand in his pocket like he’d meant to all along.`)],
      cold: ['I’m not upset.', 'I just wanted to say that I’m not upset.'],
      warm: ['The photo is blurry. Was it fun?', 'You can tell me. I’d like to know.'],
      sorry: [{ from: 'jungwon', t: 'You don’t have to. I said I’m not upset.' }], read: [],
      tease: [{ from: 'jungwon', t: 'Good. Then I’m allowed to be a little jealous. It’s in the minutes.' }],
      opener: `Jungwon was kind to her, which he always was, and careful, which he only was with people he didn’t know yet.`,
      thaw: ['The council printer jammed today and I thought of you, because you would have kicked it.', 'That’s a compliment. I’m saying it now so it doesn’t wait.'],
      thawReply: [{ t: 'i would have kicked it twice', then: [{ from: 'jungwon', t: 'I know. That’s why I thought of you.' }] }, { t: '(Send him a heart.)', silent: true, then: [{ from: 'jungwon', t: 'Received.' }] }],
      talk: () => [{ n: `Jungwon took it the way he took everything she gave him, carefully, with both hands, and set it down on the table between them as if it might be marked later.`, sfx: 'set-down' },
        T('jungwon', 'serious', 'Thank you for telling me. Before somebody else did.'),
        T('jungwon', 'neutral', 'I’d rather know. I’d always rather know. {~It’s the not knowing that—~}'),
        N(`He stopped. He straightened a folder that was already straight.`),
        T('jungwon', 'happy', 'It’s still chosen, though. You choosing. That part is still true.'),
        N(`It wasn’t a question, the way he said it, but he waited for her to answer it anyway.`)]
    },
    jihoon: {
      walk: () => [N(`Jihoon came along already talking to someone over his shoulder, laughing, and turned and saw her, and the laugh stayed on his face a full second after it had left everywhere else.`),
        T('jihoon', 'surprised', 'Well. Look at you.')],
      sit: (d, open) => (open ? [T('jihoon', 'happy', `Oh, a double date? I’m in. I’m paying. I’m paying for ${NAME[d]} too, look at ${obj(d)}, ${P[d]} needs it.`)]
        : [T('jihoon', 'neutral', 'Charmed. Truly. Don’t mind me.')]),
      wave: (d, open) => (open ? [T('jihoon', 'happy', 'Next time invite me, coward.')]
        : [T('jihoon', 'neutral', 'Don’t mind me. I’m only memorizing this.')]), // Dec 13 2026 (Kat's answers) (American spelling)
      hold: (d, open) => (open ? [{ n: `He looked at their hands and put one of his own over his heart like he’d been shot, beautifully, and staggered off.`, sfx: 'thud' }]
        : [N(`He laughed it off. His jaw did something, though, and he found something on the far wall to look at very hard.`)]),
      letgo: () => [N(`He laughed it off. His jaw did something, though.`)],
      cold: ['nice photo', 'busy tomorrow'],
      warm: ['bold of you', 'i respect it. i hate it but i respect it'],
      sorry: [{ from: 'jihoon', t: 'it’s fine. i’m a typing and deleting guy. this is me not deleting' }], read: [],
      tease: [{ from: 'jihoon', t: 'next time invite me coward' }],
      opener: `Jihoon was charming, start to finish, every line landing, and none of it was for her, and she could tell.`,
      thaw: ['lost to the crane game for forty minutes today', 'it had a pink bear. i’m telling you so you know i thought about you'],
      thawReply: [{ t: 'did you win the bear', then: [{ from: 'jihoon', t: 'no. i’m going back tomorrow. come watch me lose' }] }, { t: '(Send him a bear sticker.)', silent: true, then: [{ from: 'jihoon', t: 'ok. ok that worked' }] }],
      talk: () => [N(`He made it a joke for about four seconds. She watched him reach for it and get it and hold it up, and then watched it not be enough, and watched him put it down.`),
        T('jihoon', 'serious', '{_So I’m one of the ones._}'),
        T('jihoon', 'neutral', '…I can work with one of the ones. I’m very good at being looked at. I’ll be better at it than whoever else it is.'),
        N(`Then, quieter, the voice under the voice he did for rooms, the one he only used when the light was bad enough that nobody could see his face.`),
        T('jihoon', 'flustered', 'Thanks for saying it to me. Out loud. {.Nobody ever says things to me out loud..}')]
    },
    minji: {
      walk: () => [{ n: `Minji had her camera up before she’d seen them, filming the light on the glass the way she filmed everything, and then the frame had Solar in it, and Solar’s hand, and whose hand that was, and the camera came down.`, sfx: 'beep' },
        T('minji', 'surprised', 'Solar! And— oh. Hi.')],
      sit: (d, open) => (open ? [T('minji', 'happy', 'Hi hi! Okay, I’ll go, I’ll go! One picture first. Both of you. Squeeze in.')]
        : [T('minji', 'neutral', 'Wow. Hi. No, I’ll— okay. Hi.'), N(`She sat. She held her camera in her lap with both hands like something that might go off.`)]),
      wave: (d, open) => (open ? [N(`Minji waved with the camera, then turned it on them and took the picture anyway, and gave a thumbs up that meant she’d send it, and went.`)]
        : [T('minji', 'neutral', 'No, yeah, totally, I’ll— yeah. Bye!')]),
      hold: (d, open) => (open ? [T('minji', 'happy', 'Oh, that’s a good one. Hold still. Don’t blink this time.')]
        : [N(`{.“Oh.” Small..} Then she was smiling again, too fast, and she lifted the camera and didn’t take anything.`)]),
      letgo: () => [N(`“Oh.” Small. Then she was smiling again, too fast.`)],
      cold: ['saw the picture', 'nice light'],
      warm: ['THE PHOTO', 'i’m saving it. you blinked. classic'],
      sorry: [{ from: 'minji', t: 'it’s ok!! it’s fine. i’m filming the sea. bye' }], read: [],
      tease: [{ from: 'minji', t: 'jealous of my own photographer. i didn’t even take it' }],
      opener: `Minji filmed the whole afternoon and never once turned the camera on her, which Solar didn’t notice until the end, and then couldn’t stop noticing.`,
      thaw: ['i filmed the sea for an hour today and it was boring without you in it', 'that’s the nicest thing i’ve said all week. don’t make it weird'],
      thawReply: [{ t: 'too late. it’s weird', then: [{ from: 'minji', t: 'ok GOOD' }] }, { t: '(Send her a picture of the sea.)', silent: true, then: [{ from: 'minji', t: 'wrong. there’s no you in it. try again' }] }],
      talk: () => [{ n: `Minji turned the camera off. Not down; off, the little red light going out, which in all the time Solar had known her she had never once seen her do on purpose.`, sfx: 'click' }, // Dec 13 2026 (review) (Solar has known Minji for years, in Syracuse)
        T('minji', 'serious', 'Okay. So when I film you, I’m filming all of it.'),
        T('minji', 'neutral', '…I’d rather have all of it. {.Even the bits I’m not in..}'),
        N(`Then she turned it back on and pointed it at Solar’s face, very close, and said *say that again for the record*, and Solar laughed, which was what it was for.`)]
    }
  };
  // The witnesses' group posts (chat they're in, then the forward into the rota). sp = where, d = the date's name.
  const POSTS = {
    yukari: (sp, d) => [{ from: 'yukari', t: `um. is that sol at ${sp}` }, { from: 'yukari', t: `with ${d}??` }],
    yunjin: (sp, d) => [{ from: 'yunjin', t: `not to be nosy but. ${sp}. ${d}` }, { from: 'yukari', t: 'yunjin delete that' }],
    hanni: (sp, d) => [{ from: 'hanni', t: `SOL. is that u at ${sp}` }, { from: 'hyein', t: `that's her coat. that's definitely her coat. and that's ${d}` }],
    hyein: (sp, d) => [{ from: 'hyein', t: `i'm not saying anything. i'm just sending this. ${sp}, ${d}` }, { from: 'hanni', t: 'HYEIN' }],
    junpei: (sp, d) => [{ from: 'junpei', t: `breaking news from ${sp}. sol and ${d}. developing story` }, { from: 'yukari', t: 'junpei.' }],
    fuuka: (sp, d) => [{ from: 'fuuka', t: `I took this by accident at ${sp}. I was photographing the lanterns. That’s ${d}, isn’t it` }, { from: 'fuuka', t: 'I’ll delete it. I can’t find the delete.' }]
  };
  const RED = [{ from: 'hyein', t: 'zoom in on the glass behind you. who’s that' }, { from: 'hanni', t: 'nobody. it’s the light. it went red for a second, that’s all' }];
  const FWD = w => (w === 'hanni' ? [{ from: 'hanni', t: 'oops. wrong chat. that was for the sisters' }, { from: 'hanni', t: 'can u unsend on these. how do u unsend' }]
    : [{ from: 'hanni', t: 'who sent this to the rota. the rota is for SLEEP SHIFTS' }, { from: 'hanni', t: '…it’s a nice picture though' }]);

  /* ── State ── */
  const mem = { pretend: null, forceA: false, forceTalk: null };
  function st() {
    const S = G().S, x = (S.eqxSeen ||= {});
    x.lastA ??= -99; x.lastB ??= -99; x.open ||= {}; x.cold ||= {}; x.asked ||= {}; x.texts ||= []; x.n ||= 0; x.log ||= [];
    return x;
  }
  const day = () => G().S.day;
  const roll = key => { const s = `${G().S.runId || ''}|${day()}|${G().S.slot}|${key}`; let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; const v = Math.sin(h) * 10000; return v - Math.floor(v); };
  const alive = id => G().isMet(id) && !G().deadLink(id);
  function dating(id) {
    if (mem.pretend) return mem.pretend.includes(id) && !G().deadLink(id);
    const p = G().progress(id);
    return alive(id) && p.route === 'romance' && !p.reversed;
  }
  const othersDating = id => ROM.filter(x => x !== id && dating(x));
  const isOpen = id => !!st().open[id];
  const coldNow = id => { const c = st().cold[id]; return !!c && day() <= c.until; };
  function mourning() {
    const g = G(), f = g.S.flags || {};
    return MOURN.some(([md, flags]) => { const d0 = g.dayOf(md); return flags.some(k => f[k]) && day() >= d0 && day() <= d0 + 6; });
  }
  function witness(pl) {
    for (const w of pl.wit) { const [lid, sp] = W[w]; if (G().isMet(lid) && !G().deadLink(sp)) return w; }
    return null;
  }

  /* ── Texts: built now, saved in S.eqxSeen.texts, mirrored into FEMC_GAME_TEXTS.texts for this save only. ── */
  let synced = '';
  function sync() {
    const g = G(), T0 = window.FEMC_GAME_TEXTS;
    if (!g || !g.S || !T0 || !Array.isArray(T0.texts)) return;
    const mine = (g.S.eqxSeen && g.S.eqxSeen.texts) || [];
    const sig = `${g.S.runId}|${mine.length}|${mine.length ? mine[mine.length - 1].id : ''}`;
    if (sig === synced) return;
    synced = sig;
    const want = new Set(mine.map(t => t.id));
    for (let i = T0.texts.length - 1; i >= 0; i--) if (/^seen-/.test(T0.texts[i].id || '') && !want.has(T0.texts[i].id)) T0.texts.splice(i, 1);
    const have = new Set(T0.texts.map(t => t.id));
    mine.forEach(t => { if (!have.has(t.id)) T0.texts.push(t); });
  }
  function queue(thread, offset, slot, msgs, reply) {
    const x = st(), d = day() + offset;
    const t = { id: `seen-${day()}-${++x.n}`, thread, date: G().mdOf(d), msgs };
    if (slot) t.slot = slot;
    if (reply) t.reply = reply;
    x.texts = x.texts.filter(o => G().dayOf(o.date) >= day() - 8);
    x.texts.push(t);
    sync();
  }
  const msgsOf = (id, lines) => lines.map(t => ({ from: id, t }));

  function crack(id) {
    if (id === 'haechan' || isOpen(id)) return false;
    const x = st();
    x.cold[id] = { from: day(), until: day() + COOL.cold - 1 };
    const l = L[id];
    queue(id, COOL.cold, null, msgsOf(id, l.thaw), l.thawReply);
    return true;
  }

  /* ── B · word gets around ── */
  function wordGetsAround(dateId, pl, force) {
    const x = st(), d = day();
    const heard = othersDating(dateId);
    if (!heard.length) return false;
    if (!force && (d - x.lastB < COOL.b || d - x.lastA < COOL.cross || mourning() || roll(`b-${dateId}`) >= ODDS.b)) return false;
    const w = witness(pl);
    if (!w) return false;
    x.lastB = d;
    const dn = low(dateId), chat = W[w][2];
    const post = [{ ...POSTS[w](pl.spot, dn)[0], img: `tp-equinox-seen-${pl.photo}` }, ...POSTS[w](pl.spot, dn).slice(1)];
    if (x.log.filter(e => e.k === 'b').length % 3 === 2 && chat === 'sisters') post.push(...RED);
    queue(chat, 0, null, post, [{ t: 'i can see this chat you know', then: [{ from: w === 'hanni' ? 'hyein' : 'hanni', t: 'we know. hi. was it fun' }] }, { t: '(Close the phone.)', silent: true }]);
    queue('rota', 0, 'late', FWD(w));
    heard.forEach((id, i) => {
      const slot = i === 0 ? 'early' : null;
      if (id === 'haechan') return queue('haechan', 1, slot, msgsOf('haechan', L.haechan.text(dateId)), L.haechan.replies());
      const l = L[id];
      if (isOpen(id)) return queue(id, 1, slot, msgsOf(id, l.warm), [{ t: 'jealous?', then: l.tease }, { t: '(Send a heart.)', silent: true, then: [] }]);
      crack(id);
      queue(id, 1, slot, msgsOf(id, l.cold), [{ t: 'can i explain', then: l.sorry }, { t: '(Leave it on read.)', silent: true, then: l.read }]);
    });
    x.log.push({ k: 'b', d, date: dateId, at: pl.key, w, heard });
    G().save();
    return true;
  }

  /* ── A · the run-in (lines appended to a hangout) ── */
  function runIn(dateId, other, pl) {
    const o = L[other], open = isOpen(other), dn = NAME[dateId];
    const cg = pl && CAUGHT[other] === pl.key ? `eqx-seen-caught-${other}` : null;
    const lines = [N(`The evening had gone the color it goes before the hour that isn’t on any clock, {!red at the edges of the glass!}, and ${dn} was halfway through a sentence ${pl ? pl.arrive : 'when someone stopped in the doorway'}.`), // Dec 13 2026 (Kat's answers) (American spelling)
      ...(cg ? [{ cg }] : []), ...o.walk(dateId)];
    if (dateId === 'haechan') lines.push(L.haechan.toOther(other));
    if (cg) lines.push({ cg: null });
    const sitT = `${NAME[other]}. Hi. Sit with us.`;
    lines.push({ choose: [
      { t: sitT, flag: 'seen.a-sit', then: other === 'haechan' ? L.haechan.sit(dateId, open) : o.sit(dateId, open) },
      { t: '(Wave, and keep going.)', flag: 'seen.a-wave', then: other === 'haechan' ? L.haechan.wave(dateId) : o.wave(dateId, open) },
      { t: `(Let go of ${dn}’s hand.)`, flag: 'seen.a-letgo', then: dateId === 'haechan' ? L.haechan.letgo(other) : L[dateId].letgo() },
      { t: '(Hold on tighter.)', flag: 'seen.a-hold', then: other === 'haechan' ? L.haechan.hold(dateId) : o.hold(dateId, open) }
    ] });
    lines.push(N(`The evening ended the way evenings did, the light going and the town getting on with it. Some of it came home with her anyway.`));
    return lines;
  }
  function afterRunIn(dateId, other) {
    const g = G(), f = g.S.flags, x = st();
    const pick = ['sit', 'wave', 'letgo', 'hold'].find(k => f[`seen.a-${k}`]) || 'wave';
    ['sit', 'wave', 'letgo', 'hold'].forEach(k => { delete f[`seen.a-${k}`]; });
    x.lastA = day();
    if (pick === 'letgo') crack(dateId); else crack(other);
    x.log.push({ k: 'a', d: day(), date: dateId, other, pick });
    g.save();
  }

  /* ── The talk ── */
  function talkLines(id) {
    return [N(`Before it got late, before the hour, Solar found she had something in her mouth that had been sitting there for days.`),
      { choose: [
        { t: `There’s something you should know. I’m seeing other people. Not only you.`, flag: `seen.talk-${id}`, then: L[id].talk() },
        { t: '(Not tonight.)', then: [N(`She swallowed it again, like she always did, and it went down the way it always went down, which was badly.`)] }
      ] }];
  }

  /* ── The hook: FemcScene.play ── */
  const hasCut = scene => { let cut = false; const walk = (xs, top) => (xs || []).forEach((ln, i) => { if (!ln || typeof ln !== 'object') return; if (ln.cg || (ln.bg && !(top && i === 0))) cut = true; walk(ln.then); walk(ln.else); (ln.choose || []).forEach(c => walk(c.then)); }); walk(scene, true); return cut; };
  const SETUP = ['bg', 'music', 'cg', 'dark', 'faces', 'place'];
  function withOpener(scene, line) {
    let i = 0;
    while (i < scene.length && scene[i] && typeof scene[i] === 'object' && Object.keys(scene[i]).length && Object.keys(scene[i]).every(k => SETUP.includes(k))) i += 1;
    return [...scene.slice(0, i), N(line), ...scene.slice(i)];
  }
  function shape(opts) {
    const g = G();
    if (!g || !opts || opts.replay || !ROM.includes(opts.link) || !g.S || g.S.phase !== 'play') return opts;
    const id = opts.link, l = g.LINKS[id];
    if (!l || !String(opts.label || '').startsWith(l.short) || !dating(id)) return opts;
    sync();
    const x = st(), d = day(), hangout = opts.label === l.short, pl = placeOf(opts.place);
    let scene = Array.isArray(opts.scene) ? opts.scene : [], plan = null;
    if (hangout && coldNow(id) && L[id].opener) scene = withOpener(scene, L[id].opener);
    if (hangout && !hasCut(scene)) {
      const regs = pl ? pl.regs.filter(o => o !== id && dating(o)) : [];
      const anyone = othersDating(id);
      if (mem.forceA && (regs.length || anyone.length)) plan = { k: 'a', other: (regs[0] || anyone[0]) };
      else if (pl && regs.length && d - x.lastA >= COOL.a && d - x.lastB >= COOL.cross && roll(`a-${id}`) < ODDS.a) plan = { k: 'a', other: regs[Math.floor(roll(`ao-${id}`) * regs.length)] };
    }
    if (plan) { mem.forceA = false; scene = [...scene, ...runIn(id, plan.other, pl)]; }
    else if (hangout && !isOpen(id) && othersDating(id).length && (mem.forceTalk === id || (g.progress(id).rank >= TALK_RANK && d - (x.asked[id] ?? -99) >= COOL.retry))) {
      if (mem.forceTalk === id) mem.forceTalk = null;
      x.asked[id] = d; plan = { k: 'talk' }; scene = [...scene, ...talkLines(id)];
    }
    const done = opts.onDone;
    return { ...opts, scene, onDone: (...a) => {
      try {
        if (plan && plan.k === 'a') afterRunIn(id, plan.other);
        else {
          if (plan && plan.k === 'talk' && g.S.flags[`seen.talk-${id}`]) { x.open[id] = d; delete x.cold[id]; x.log.push({ k: 'talk', d, id }); g.save(); }
          if (pl) wordGetsAround(id, pl, false);
        }
      } catch (e) { console.error('seen.js', e); }
      return done ? done(...a) : undefined;
    } };
  }
  function install() {
    const SC = window.FemcScene, g = G();
    if (!SC || !g || SC.play.__seen) return !!(SC && SC.play.__seen);
    const orig = SC.play;
    const play = function (opts) { let o = opts; try { o = shape(opts); } catch (e) { console.error('seen.js', e); } return orig.call(this, o); };
    play.__seen = true;
    SC.play = play;
    if (g.onChange) g.onChange(() => { try { sync(); } catch (e) {} });
    sync();
    return true;
  }
  if (!install() && typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', install);

  /* ── Debug ── */
  window.__eqxSeen = {
    state: () => ({ seen: JSON.parse(JSON.stringify(st())), dating: ROM.filter(dating), pretend: mem.pretend }),
    pretend: ids => { mem.pretend = ids && ids.length ? [].concat(ids) : null; return ROM.filter(dating); },
    b: id => { const l = G().LINKS[id]; const pl = placeOf(G().linkPlace(l)) || PLACES[0]; return wordGetsAround(id, pl, true); },
    a: () => { mem.forceA = true; return 'the next hangout with someone dating Solar plays the run-in'; },
    talk: id => { mem.forceTalk = id; return `the next hangout with ${id} offers the talk`; },
    reset: () => { const S = G().S; delete S.eqxSeen; Object.keys(S.flags || {}).forEach(k => { if (/^seen\./.test(k)) delete S.flags[k]; }); synced = ''; sync(); G().save(); return 'cleared'; }
  };
})();
