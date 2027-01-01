/* Persona 3: Equinox · Over the wall (Nov 29 2026; Kat's yes to demo 43, mockups/equinox-ideas/life-sento.html, drawn for
   Solstice, built for Equinox only). The bathhouse's two baths share one tall wall that stops short of the ceiling, so
   whoever's in talks over it while a heat gauge climbs. Get out in the dashed zone: the bath's usual rest plus a small ♪ for
   everyone who answered. Too long: she gets dizzy.
   Loads on femc-equinox-game.html after core.js and scene.js (anywhere after them; like seen.js it patches FemcScene.play in
   place, and FemcGame.doActivity, which game/ui.js reads through the same objects). No engine file changed. Solstice never
   loads it (and it checks FEMC_GAME_CONFIG.id === 'equinox'). `?nobathwall=1` turns it off.

   Kat's rulings (Nov 29):
     1. A (a dorm night: the girls on her side, the boys over the wall), B (just the two of them: a romance on the other side,
        only voices) and C (too long: what happens at 100) are all in, as random chances that depend on who's around and the day.
     2. The far side asks Solar things she has to answer (pick-one). As much variety as possible.
     3. A bottle of coffee milk afterwards, every time, as a little ritual with a line.

   The hook. ui.js doActivity: G.doActivity(bathhouse) (pays, Charm +2, cures Tired, counts S.done.bathhouse) and then
   SC.play({ scene: [{ n }], place: 'Iwatodai Strip · Bathhouse · Baths' }). When that scene comes through with no link, no
   label (a run-in adds one) and today's slot spent on act:bathhouse, plan() rolls. Nothing rolled: the scene plays as it was.
   Something rolled: the scene becomes an opening line, { minigame: 'bathwall', flags: 'bw.mg' } (scene.js minigame line;
   window.FemcBathwall is already defined, so nothing is fetched), then the after-lines for each outcome (ifFlag bw.zone /
   bw.quick / bw.dizzy / bw.red) and the coffee milk. The electric bath is untouched.

   How it triggers (one roll per soak, seeded by the run, the day and the slot, so reloading doesn't reroll):
     Nothing at all: the week after a night someone was lost (10/23, 11/22, 1/20, 2/18 with that dead.*), 9/23-9/29 and
       12/21-12/27 (every route), the trip, and before 4/12 (the first days).
     B first (just the two of them), 15% base: +10% rain / snow / storm (an empty bathhouse), +8% Mon-Thu, +5% if B hasn't
       happened in 3 weeks; never within 5 days of the last B, never on the first soak, never from 12/21 on (Mitsuru's rule:
       nobody goes anywhere in less than six). Cap 40%. Who: a romance who's around (below) and either on their romance route
       (S.links route 'romance', not reversed, not dead) or Haechan at rank 5+ (canon; his romance-only lines need the route).
       Several: weighted by rank, Haechan ×1.5. Minji is on Solar's side, in the steam's far corner [INVENTED — confirm].
     A (a dorm night), needs at least one person on each side: 38% base: +15% Sunday / holiday / break / exams, +10% snow,
       -10% rain or storm, +5% per soak to the 4th (people come along once she's a regular), +20% on the first soak with
       company, +5% with five or more around. Cap 75%. From 12/21: only with six or more (the rule).
     A "hot night" (start 40, faster gauge): 25% in July-August, 12% otherwise, 6% in December-February.
     C is what happens at 100 in either. Mostly comic (dizzy on the changing-room bench, someone fanning her, cold milk on her
       forehead; in B he waits outside with two bottles). The red one, uneasy, from 4/28 (The Knock) to 3/4, never the first
       time she's dizzy: 15% base, 35% within two days of a full moon or on an operation night, ×1.5 in rain. The steam goes
       Dark-Hour red, a loved voice says "stay a little longer, it's only me", and the person it sounded like didn't say it
       (A), or two knocks come from her own side of the wall and he says that wasn't him (B). Never gory.
   Who's around (each also needs met where noted, not dead.<id>, not kept on 1/20 and in hospital (eqx-kept-<id>, 1/20-2/14)):
     her side   Yukari, Fuuka, Aigis, Hanni, Hyein (away 11/22-12/6 when dead.aigis), Yunjin (the dorm, always); Mitsuru
                (the dorm, 50%: the Group keeps her); Minji, Cherry (the guesthouse, 30% each); Chaewon, Sakura, Kazuha,
                Eunchae (the boarding house, from 6/27, 25% for the four together: rehearsal ran late); Eomma (Miseon, Tue / Fri,
                8/26-9/22, parents-strangers met; the bath is hers).
     over the wall  Junpei, Ken, Haechan (the dorm, always); Akihiko (70%: university); Shinjiro (from 5/30, out of hospital);
                Jungwon, Jihoon (the guesthouse, 30% each); Appa (Taejoon, with Eomma). Koromaru is never at the bathhouse.
     A shows up to three a side, dorm people first. Bond ♪ go to each person's link (Fuuka → fuuka-chenle, Ken → ken-koromaru,
     Eomma / Appa → parents-strangers once), only once met.
   The screen (FemcBathwall.play): drawn wall, steam, water, the heat gauge, round name tags (portraits as tags only; nobody is
   ever shown). Topics (Solar throws them over: plain = she says it, (parentheses) = she does it), answers from both sides,
   banter the sides start on their own, and asks: someone asks Solar something and she has to pick an answer (no getting out
   until she does). Heat: 20 at the start (40 on a hot night), +0.8 a second (+1.1 hot), a topic +6, each answer +2.5, an ask
   +4, (Stay a little longer.) +7. Zone 60-80. Arrows / D-pad move, Enter / ✕ picks, Esc gets out (not during an ask).
   Outcomes (the bath's own Charm +2 and Tired cure always came first, from places.js): zone (60-80, grade S): ♪ +1 for each
   who answered (+2 for the one in B), Charm +1 more. Over (81-99, grade A): the ♪, no extra Charm. Quick (<60, grade B): the
   bath's rest, nothing more. Dizzy (100, grade C): no bonus, and if the bath had cured Tired she walks out tired anyway; the
   one who looks after her gets ♪ +1. scene.js also sets bw.mg-played / -won / -lost / -grade-S|A|B|C / -good.
   Pools: see the counts in window.__eqxBathwall.pools(). Topics, asks and banter are filtered by who's there, rank, romance,
   month, weather, exams, soaks, before / after dates; a topic used in the last 80 picks is rarely offered again.
   Save: S.eqxBathwall = { n (talks), b (Bs), lastB, dizzy (times), used: [topic ids], log: [{ d, k, who, out }] }.
   Flags (end of flags.js `cosmetic`, read only here): bw.zone, bw.over, bw.quick, bw.dizzy, bw.red (the last soak's outcome,
   cleared before each), bw.mg-played, bw.mg-won, bw.mg-lost, bw.mg-grade-S / -A / -B / -C, bw.mg-good (scene.js).
   Debug: window.__eqxBathwall
     .force('A' | 'A-hot' | 'B' | 'B:<id>' | 'C' | 'C-red' | 'C-B' | 'C-B:<id>' | 'C-B-red' | null)
                                    the next soak at the bathhouse plays that, skipping the odds (C = starts at 88 so it tips
                                    over; -red makes 100 the red one; -B = B). With nobody around, A borrows Yukari, Fuuka,
                                    Junpei and Akihiko; B takes the first romance who'd qualify, else Haechan.
     .plan()                        what would happen if she soaked now (no roll saved)
     .state() / .reset()            S.eqxBathwall and the bw.* flags / clear them
     .play('A' | 'B' | 'C' | …)     open the screen right now over whatever is up (test; ♪ and flags apply)
     .pools()                       pool sizes
   Writing: no novel titles, places only (Syracuse, Incheon, Seoul). Anyone who crossed remembers: in A (a group) only habits
   show; B is private, so Haechan, Jungwon, Jihoon and Minji talk about the other lives openly.
   [INVENTED — confirm]: Minji's B on Solar's side; who comes along from the guesthouse and the boarding house and how often;
   the "hot night"; the red C (the voice and the knocks); Hyein away 11/22-12/6; the old woman at the counter knowing Solar's
   name; Akihiko's bath stopwatch; Junpei's rubber duck; Mitsuru's first bathhouse; Aigis rated for immersion; Hanni's bath day
   on the rota; every line here. */
(function () {
  'use strict';
  if (/[?&]nobathwall=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const G = () => window.FemcGame;
  const PLACE = 'Iwatodai Strip · Bathhouse · Baths';
  const ZONE = [60, 80];
  const MOURN = [['10/23', ['dead.shinjiro']], ['11/22', ['dead.aigis']],
    ['1/20', ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark']], ['2/18', ['dead.junpei']]];
  const QUIET = [['9/23', '9/29'], ['12/21', '12/27']];

  /* ── Who: side, link (bond; met gate unless open), tag, where they live, chance, dates. ── */
  const WHO = {
    yukari: { side: 'near', link: 'yukari', tag: 'Yukari', home: 'dorm', open: true },
    fuuka: { side: 'near', link: 'fuuka-chenle', tag: 'Fuuka', home: 'dorm', open: true },
    aigis: { side: 'near', link: 'aigis', tag: 'Aigis', home: 'dorm', open: true },
    mitsuru: { side: 'near', link: 'mitsuru', tag: 'Mitsuru', home: 'dorm', open: true, p: 0.5 },
    hanni: { side: 'near', link: 'hanni', tag: 'Hanni', home: 'dorm' },
    hyein: { side: 'near', link: 'hyein', tag: 'Hyein', home: 'dorm', away: c => c.flags['dead.aigis'] && c.d >= c.day('11/22') && c.d <= c.day('12/6') },
    yunjin: { side: 'near', link: 'yunjin', tag: 'Yunjin', home: 'dorm' },
    minji: { side: 'near', link: 'minji', tag: 'Minji', home: 'guest', p: 0.3 },
    cherry: { side: 'near', link: 'cherry', tag: 'Cherry', home: 'guest', p: 0.3 },
    chaewon: { side: 'near', link: 'chaewon', tag: 'Chaewon', home: 'lsf', from: '6/27' },
    sakura: { side: 'near', link: 'sakura', tag: 'Sakura', home: 'lsf', from: '6/27' },
    kazuha: { side: 'near', link: 'kazuha', tag: 'Kazuha', home: 'lsf', from: '6/27' },
    eunchae: { side: 'near', link: 'eunchae', tag: 'Eunchae', home: 'lsf', from: '6/27' },
    eomma: { side: 'near', link: 'parents-strangers', tag: 'Eomma', face: 'miyeon-strangers', home: 'parents', from: '8/26', until: '9/22' },
    junpei: { side: 'far', link: 'junpei', tag: 'Junpei', home: 'dorm', open: true },
    ken: { side: 'far', link: 'ken-koromaru', tag: 'Ken', home: 'dorm', open: true },
    haechan: { side: 'far', link: 'haechan', tag: 'Haechan', home: 'dorm' },
    akihiko: { side: 'far', link: 'akihiko', tag: 'Akihiko', home: 'dorm', open: true, p: 0.7 },
    shinjiro: { side: 'far', link: 'shinjiro', tag: 'Shinjiro', home: 'dorm', from: '5/30' },
    jungwon: { side: 'far', link: 'jungwon', tag: 'Jungwon', home: 'guest', p: 0.3 },
    jihoon: { side: 'far', link: 'jihoon', tag: 'Jihoon', home: 'guest', p: 0.3 },
    appa: { side: 'far', link: 'parents-strangers', tag: 'Appa', face: 'taesang-strangers', home: 'parents', from: '8/26', until: '9/22' }
  };
  const ROM = ['haechan', 'akihiko', 'shinjiro', 'jungwon', 'jihoon', 'minji'];

  /* ── Writing. R = a reply [who, text]. Topic: { id, t, r, ...gates }. Gates: m (months), wx (weathers), rank { id: n },
     rom (that link's romance route), after / before (M/D), soaks (min), exam, off, late (from 12/21), dread (4/28-12/20),
     B (B with that id only; topics without B are A only). Speakers in r must all be around. ── */
  const R = (s, t) => [s, t];
  const TOPICS = [
    // ── A: the dorm, any time
    { id: 'hotter', t: 'Ours is hotter, actually.', r: [R('akihiko', 'Ours is forty-four. I checked.'), R('yukari', 'Who brings a thermometer to a bath?'), R('akihiko', '…Everyone should.')] },
    { id: 'hotter2', t: 'Our side is definitely hotter.', r: [R('junpei', 'Prove it.'), R('aigis', 'Forty-two point six on this side.'), R('junpei', 'Ha! Ours is—how hot is ours? Senpai?')] },
    { id: 'singing', t: 'Junpei, are you singing in there?', r: [R('junpei', 'No.'), R('fuuka', 'It was nice! It was… a song, I think!')] },
    { id: 'weekend', t: 'What’s everyone doing this weekend?', r: [R('akihiko', 'Roadwork. Then more roadwork.'), R('junpei', 'Sleeping. Gaming. Sleeping again.'), R('yukari', 'Shopping. Solar’s coming. Right?')] },
    { id: 'duck', t: '(Throw the rubber duck over.)', r: [R('junpei', 'OW. Wait. Is this a duck?'), R('junpei', 'I’m keeping the duck. The duck lives here now.')] },
    { id: 'duck2', t: '(Throw the rubber duck over. Again.)', soaks: 4, r: [R('haechan', 'It hit me. Junpei, it’s your duck, it hit me.'), R('junpei', 'It’s OUR duck.'), R('haechan', 'It’s in the bin.')] },
    { id: 'book', t: 'Junpei. Is the book open again?', r: [R('junpei', 'Season Two, baby. Who Gets Caught First. You’re on the board, Sol.'), R('yukari', 'He’s got me at four to one. I’m insulted it’s that low.'), R('junpei', '…For what? I’m not telling you what for.')] },
    { id: 'milk-in-bath', t: 'Akihiko, did you bring milk into the bath?', r: [R('akihiko', 'It’s a carton. It’s sealed.'), R('junpei', 'It’s his second carton.'), R('akihiko', 'Hydration isn’t a number you get to skip.')] },
    { id: 'stopwatch', t: 'Akihiko, are you timing how long you can stay in?', r: [R('akihiko', 'Eleven forty. My best is fourteen.'), R('yukari', 'That’s not a sport.'), R('akihiko', 'Everything’s a sport if you write it down.')] },
    { id: 'lecture', t: 'Akihiko, don’t you have a lecture tomorrow?', r: [R('akihiko', 'Nine. I’ll run there.'), R('mitsuru', 'He will. He’ll arrive damp and correct.')] },
    { id: 'ken-ok', t: 'Ken, are you okay over there? It’s very hot.', r: [R('ken', 'I’m fine! I’m on the step. The step is a reasonable temperature.'), R('junpei', 'He’s been on the step twenty minutes. He’s a step guy.')] },
    { id: 'ken-dog', t: 'Is Koromaru waiting outside?', r: [R('ken', 'He’s at the dorm. On the door. He’s always on the door.'), R('ken', '…He’d hate this. Too much water. He’d judge all of us.')] },
    { id: 'ken-homework', t: 'Ken, did you finish your homework before this?', r: [R('ken', 'Yes. Mostly. The last question was a trick, I think.'), R('junpei', 'They’re ALL tricks, little man.'), R('ken', 'That isn’t true, Junpei-san.')] },
    { id: 'mitsuru-first', t: 'Mitsuru, is this your first time at a bathhouse?', r: [R('mitsuru', 'The house in Kyoto had a bath very much like this one.'), R('mitsuru', '…Without the other people. Or the mural. Or the woman at the counter calling me sweetheart.'), R('yukari', 'She called you sweetheart?'), R('mitsuru', 'Twice. I’ve decided to allow it.')] },
    { id: 'mitsuru-board', t: 'Mitsuru, are you thinking about work again?', r: [R('mitsuru', 'I am thinking about nothing at all. It’s very difficult.'), R('yukari', 'Her eyebrows are doing the meeting face.'), R('mitsuru', 'Yukari.')] },
    { id: 'fuuka-hear', t: 'Fuuka, can you hear what they’re saying over there?', r: [R('fuuka', 'I’m not using it for that!'), R('fuuka', '…Junpei-kun is losing an argument with a tap.'), R('junpei', 'HOW.')] },
    { id: 'fuuka-smile', t: 'Fuuka, what are you smiling about?', r: [R('fuuka', 'Nothing! It’s only… everyone’s here. All at once. It’s nice.'), R('junpei', '…Yeah. It is.')] },
    { id: 'aigis-water', t: 'Aigis, are you allowed in the water?', r: [R('aigis', 'I am rated for immersion to forty meters.'), R('aigis', 'The sign by the door says no tattoos. It says nothing about me. I have checked twice.'), R('yukari', 'She’s been sitting very still for an hour. I think she’s happy.')] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { id: 'aigis-temp', t: 'Aigis, what’s the temperature on our side?', r: [R('aigis', 'Forty-two point six.'), R('akihiko', 'Ha. Forty-four.'), R('aigis', 'Akihiko-san is reading the tap, not the water.')] },
    { id: 'aigis-relax', t: 'Aigis, you can close your eyes, you know.', r: [R('aigis', 'If I close my eyes I will still be watching the door.'), R('aigis', '…I will close one.')] },
    { id: 'rota', t: 'Hanni, did you put the bath on the rota?', r: [R('hanni', 'Tuesday is a bath day now. It’s on the board. In the RED marker, Sol.'), R('hyein', 'Red means mandatory. She made a key.'), R('hanni', 'Everyone needs a key.')] },
    { id: 'rota2', t: 'Hanni, who’s on bathroom duty tomorrow?', r: [R('hanni', 'Junpei.'), R('junpei', 'I did it LAST week.'), R('hanni', 'And you did it so well.')] },
    { id: 'mask', t: 'Hyein, what is that on your face?', r: [R('hyein', 'A sheet mask. Don’t look at me, I look like a ghost.'), R('hyein', '…Okay, you can look. Tell me I look like a ghost.')] },
    { id: 'stool', t: 'Are you two fighting over the stool?', r: [R('hyein', 'She TOOK it.'), R('hanni', 'I was there first. In spirit.'), R('hyein', 'Spirits don’t get stools.')] },
    { id: 'yunjin-quiet', t: 'Yunjin, you’ve gone very quiet.', r: [R('yunjin', 'Thinking about the sea.'), R('yunjin', 'This is the sea with the good parts taken out. Too warm. No fish. Six out of ten.')] },
    { id: 'yunjin-sing', t: 'Yunjin, sing something. The echo in here is perfect.', r: [R('yunjin', 'No.'), R('yunjin', '…One line. Then nobody talks about it.'), R('junpei', 'WAS THAT YUNJIN?'), R('yunjin', 'Nobody talks about it, Junpei.')] },
    { id: 'dryer', t: 'Haechan, did you leave the dryer on?', r: [R('haechan', 'The dryer’s on a timer. I’m on a timer. Everyone’s on a timer.'), R('junpei', 'He set a timer for the bath.'), R('haechan', 'Twenty-five minutes. Then I get out and fold your socks, Junpei, so be nice to me.')] },
    { id: 'hc-laugh', t: 'Haechan, I can hear you laughing at something.', r: [R('haechan', 'Junpei just tried to sit on the cold tap.'), R('junpei', 'IT LOOKED LIKE A BENCH.')] },
    { id: 'hc-fell', t: 'Junpei, why is Haechan laughing?', r: [R('junpei', 'He’s NOT, he’s—I didn’t fall in, I DESCENDED.'), R('haechan', 'He fell in.')] },
    { id: 'hc-frog', t: 'Haechan, are you drawing on the steam?', r: [R('haechan', 'It’s a frog. Same frog as the rota. Hyein still hasn’t noticed.'), R('hyein', 'I noticed.'), R('haechan', 'You did not.')] },
    { id: 'shinji-in', t: 'Shinjiro, are you actually in the water?', r: [R('shinjiro', 'Feet.'), R('shinjiro', '…Knee. That’s as far as I go.'), R('akihiko', 'He’s been on the edge since we got here. Guarding it.')] },
    { id: 'shinji-dinner', t: 'What’s for dinner tomorrow, Shinjiro?', r: [R('shinjiro', 'Who says I’m cooking.'), R('shinjiro', '…Nikujaga. Don’t tell Iori, he’ll ask for extra.'), R('junpei', 'EXTRA.')] },
    { id: 'shinji-loud', t: 'Shinjiro, is it too loud for you?', r: [R('shinjiro', 'It’s always too loud.'), R('shinjiro', '…It’s fine. Better than a ward. Don’t make it a thing.')] },
    { id: 'jw-homework', t: 'Jungwon, are you doing homework in there?', r: [R('jungwon', 'No.'), R('jungwon', 'I’m thinking about homework. It’s different. It doesn’t get wet.'), R('haechan', 'He’s doing it in his head with his eyes shut. It’s very upsetting to watch.')] },
    { id: 'jw-polite', t: 'Jungwon, you can be loud, it’s a bathhouse.', r: [R('jungwon', 'I am being loud.'), R('junpei', 'That’s his loud? Dude.'), R('jungwon', 'Good evening, everyone. That was louder. I’m sorry.')] },
    { id: 'jihoon-review', t: 'Jihoon, are you complaining about the water?', r: [R('jihoon', 'I’m not complaining. I’m reviewing.'), R('jihoon', 'Two stars. The mural’s nice. The old man next to me keeps telling me his blood pressure.')] },
    { id: 'jihoon-claw', t: 'Jihoon, how much did the claw machine take today?', r: [R('jihoon', 'We don’t talk about the machine in front of people.'), R('cherry', 'Three thousand.'), R('jihoon', 'CHERRY.')] },
    { id: 'minji-cam', t: 'Minji, where’s your camera?', r: [R('minji', 'Locker nine. I keep thinking about it.'), R('minji', 'This would be such a good shot. The steam. The light. I have to remember it with my eyes like an animal.')] },
    { id: 'cherry-corner', t: 'Cherry, why are you hiding in the corner?', r: [R('cherry', 'I’m not hiding. I’m being mysterious.'), R('cherry', '…My eyeliner’s still on. I’m protecting it. It’s a good day for the left wing.')] },
    { id: 'chaewon-count', t: 'Is that Chaewon counting?', r: [R('chaewon', 'Eight in, eight out. It’s for the voice.'), R('kazuha', 'It’s for her nerves.'), R('chaewon', 'It’s for the VOICE.')] },
    { id: 'kazuha-pose', t: 'Kazuha, are you stretching in the bath?', r: [R('kazuha', 'Shoulders down, Solar-senpai. You’re up by your ears.'), R('kazuha', '…Better. Now you look like you’re resting instead of hiding.')] },
    { id: 'eunchae-pink', t: 'Eunchae, you’re very pink.', r: [R('eunchae', 'Everyone’s pink! It’s a pink room! We match!'), R('sakura', 'She’s been saying that since the door.')] },
    { id: 'sakura-asleep', t: 'Sakura, are you asleep?', r: [R('sakura', 'Yes.'), R('sakura', 'I’m asleep and I can still hear you. It’s a skill.')] },
    { id: 'rehearsal', t: 'How was rehearsal?', r: [R('chaewon', 'Long. We did the bridge eleven times.'), R('eunchae', 'Twelve. I counted the one where Sakura sat down.'), R('sakura', 'That was a choice.')] },
    { id: 'eomma-back', t: 'Eomma, do you want me to do your back?', r: [R('eomma', 'Later. Sit. You haven’t soaked long enough to be any use yet.'), R('eomma', 'Your father’s over there losing at baduk in his head.')] },
    { id: 'appa-there', t: 'Appa? Are you over there?', r: [R('appa', 'Yes.'), R('junpei', 'Your dad’s here? Uh. Good evening, sir. I’m very respectful.'), R('appa', 'Hm.')] },
    { id: 'appa-goto', t: 'Appa, did you beat Mr. Goto today?', r: [R('appa', 'Today he was very lucky.'), R('eomma', 'Today he lost by twenty points and said thank you.')] },
    { id: 'yukari-range', t: 'Yukari, how was practice?', r: [R('yukari', 'Seven in the gold. The other three were the wind’s fault.'), R('junpei', 'There was wind? Indoors?'), R('yukari', 'Junpei, I own a bow.')] },
    { id: 'hc-junpei-socks', t: 'Is someone throwing water over there?', r: [R('junpei', 'Haechan started it!'), R('haechan', 'I flicked. A flick isn’t a start. Check the rules.'), R('akihiko', 'There aren’t rules.'), R('haechan', 'There are now.')] },
    { id: 'dread-steam', t: 'Does the steam look strange to anyone?', dread: true, r: [R('fuuka', '…Please don’t.'), R('junpei', 'It’s steam, Sol. It’s water that went to college.'), R('yukari', 'Junpei.')] },
    { id: 'dread-door', t: 'Did someone knock on the door just now?', dread: true, r: [R('hyein', 'No. Nobody knocked. Nobody.'), R('hanni', 'It was the drain. It’s an old building. Hyein, it was the drain.')] },
    { id: 'counter', t: 'The woman at the counter knows my name now.', soaks: 8, r: [R('junpei', 'She calls me the loud one.'), R('yukari', 'It’s a fair name.')] },
    { id: 'regular', t: 'I think I’m a regular here.', soaks: 12, r: [R('haechan', 'You’re here more than the tiles.'), R('hanni', 'She’s got a favorite stool. I’ve seen her defend it.')] }, // Dec 13 2026 (Kat's answers) (American spelling)
    // ── A: the time of year, the weather, the day
    { id: 'sakura-trees', t: 'The cherry trees by the station are going.', m: [4], r: [R('yukari', 'Already? We only just got here.'), R('akihiko', 'Two weeks. Then it’s green.'), R('fuuka', 'We should go before it rains.')] },
    { id: 'gw-rain', t: 'Golden Week, and it poured on our beach day.', m: [5], after: '5/5', r: [R('junpei', 'Best beach day of my life. Right up to three-twenty.'), R('hanni', 'Then nine hours of cards. I won seven.'), R('hyein', 'She cheated at four.')] }, // Dec 13 2026 (review) (the 5/3 beach day was sunny until the downpour)
    { id: 'tsuyu', t: 'Is it ever going to stop raining?', m: [6], r: [R('yunjin', 'July.'), R('yukari', 'Rainy season. Everything smells like umbrellas.')] },
    { id: 'too-hot', t: 'It’s too hot outside to be in hot water.', m: [7, 8], r: [R('junpei', 'That’s what I SAID.'), R('akihiko', 'That’s the point. You come out and the night feels cold.'), R('haechan', 'That’s not what cold means, Sanada.')] },
    { id: 'festival', t: 'Who’s going to the summer festival?', m: [8], before: '8/14', r: [R('hanni', 'Everyone. Yukata. It’s on the board.'), R('junpei', 'I’m winning a goldfish. I’ve trained.')] },
    { id: 'crickets', t: 'The nights are getting cooler.', m: [9], r: [R('fuuka', 'The crickets started. Did you hear them on the walk?'), R('ken', 'There’s one under the dorm steps. Koromaru is very worried about it.')] },
    { id: 'culture', t: 'Has anyone decided anything for the culture festival?', m: [10], r: [R('hanni', 'I’ve decided several things. Nobody listens.'), R('junpei', 'We listen! We just don’t do them.')] },
    { id: 'hands', t: 'My hands have only just warmed up.', m: [11], r: [R('yukari', 'November’s mean like that.'), R('aigis', 'Your hands were nine degrees on the walk here. I was holding them.')] },
    { id: 'xmas', t: 'Christmas is nearly here.', // Dec 13 2026 (review) (plays 12/1-12/20)
      m: [12], before: '12/21', r: [R('junpei', 'And who’s got plans? Huh? HUH? Season Two, people.'), R('yukari', 'Junpei, it’s a bath.')] },
    { id: 'newyear', t: 'Happy New Year, everyone.', m: [1], before: '1/16', r: [R('akihiko', 'Did you write your goals down? I wrote mine down.'), R('junpei', 'Mine says sleep more. I’m crushing it.')] },
    { id: 'feb-exams', t: 'Exams in a week.', m: [12], after: '12/5', before: '12/13', r: [R('aigis', 'Seven days, four hours.'), R('junpei', 'Why would you SAY it.')] }, // Dec 13 2026 (Kat's answers) (no February exams: aimed at the year's last finals, 12/13-16; id kept for saves)
    { id: 'march', t: 'It’s almost March.', m: [2, 3], after: '2/20', r: [R('fuuka', '…Don’t. Not yet.'), R('yukari', 'Let’s just sit, okay? Let’s just sit for a bit.')] },
    { id: 'six', t: 'Are we all walking back together?', late: true, r: [R('mitsuru', 'Six of us. Nobody walks alone. That isn’t a suggestion.'), R('junpei', 'Yes, ma’am.')] },
    { id: 'six2', t: 'Who’s counting heads on the way home?', late: true, r: [R('hanni', 'Me. Six or nobody. It’s on the board.'), R('haechan', 'She counts twice. I’ve watched her.')] },
    { id: 'rain-roof', t: 'Listen to the rain on the roof.', wx: ['rain', 'storm'], r: [R('fuuka', 'It’s like being inside a drum.'), R('shinjiro', 'Means a cold walk home. Don’t dawdle.')] },
    { id: 'rain-roof2', t: 'Listen to the rain on the roof.', wx: ['rain', 'storm'], r: [R('yunjin', 'Good. More sea.'), R('hyein', 'That’s not how the sea works.')] },
    { id: 'snow-window', t: 'It’s snowing. Look at the high window.', wx: ['snow'], r: [R('hyein', 'It’s melting before it hits the steam. That’s so pretty I’m mad.'), R('junpei', 'SNOWBALL FIGHT AFTER.'), R('akihiko', 'You’ll lose.')] },
    { id: 'storm', t: 'That wind’s going to take the curtains off the door.', wx: ['storm'], r: [R('yukari', 'Then we live here now.'), R('junpei', 'I call the mountain side.')] },
    { id: 'exam-day', t: 'How did everyone do today?', exam: true, r: [R('junpei', 'Don’t.'), R('aigis', 'I answered every question. Some of them correctly.')] },
    { id: 'day-off', t: 'Nobody has to be anywhere tomorrow.', off: true, r: [R('hanni', 'Breakfast at nine. That’s somewhere.'), R('junpei', 'Nine is the middle of the night.')] },

    // ── B · Haechan (rank 5+; rom = his romance route)
    { id: 'hc-know', B: 'haechan', t: 'How did you know it was me?', r: [R('haechan', 'You hum when the water’s too hot. The same four notes. Every time.')] },
    { id: 'hc-think', B: 'haechan', t: 'What are you thinking about?', r: [R('haechan', 'Nothing.'), R('haechan', '…The walk home. Wait for me outside?')] },
    { id: 'hc-quiet', B: 'haechan', t: 'It’s so quiet tonight.', r: [R('haechan', 'Yeah.'), R('haechan', '(A long pause. Then a knock on the wall, twice, soft. She knocks back.)')] },
    { id: 'hc-asleep', B: 'haechan', t: 'Don’t fall asleep in there.', r: [R('haechan', 'Too late. I live here now. Bring me snacks.')] },
    { id: 'hc-before', B: 'haechan', t: 'Tell me something from before.', r: [R('haechan', 'Syracuse. February. You went outside with wet hair and it froze. Little icicles. You were so proud.'), R('haechan', '…You told everyone you did it on purpose.')] },
    { id: 'hc-incheon', B: 'haechan', t: 'Do you miss the bathhouse in Incheon?', r: [R('haechan', 'The one by the market? Green tiles. Your mother made you scrub until you were the color of a radish.'), R('haechan', '…This one’s quieter. I like the quiet better.')] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { id: 'hc-tiles', B: 'haechan', t: 'Count the tiles with me.', r: [R('haechan', 'Already did. Two hundred and eleven on my side. One cracked. I named it.'), R('haechan', 'Junpei.')] },
    { id: 'hc-listen', B: 'haechan', t: 'You’re very quiet over there.', r: [R('haechan', 'I’m listening to you be quiet. You do it in a specific key.')] },
    { id: 'hc-heist', B: 'haechan', t: 'Do you think they can hear us at the counter?', r: [R('haechan', 'She’s ninety and the radio’s on. We could plan a heist.'), R('haechan', '…Do you want to plan a heist? I’ve got time.')] },
    { id: 'hc-glad', B: 'haechan', t: 'I’m glad you’re here.', rank: { haechan: 8 }, r: [R('haechan', '…Yeah.'), R('haechan', 'I’m here every night. That isn’t news. Say it again anyway.')] },
    { id: 'hc-rain', B: 'haechan', t: 'Listen to the rain.', wx: ['rain', 'storm'], r: [R('haechan', 'I am. Sounds like the gutters on the house. The old one.'), R('haechan', '…Both old ones, actually. They had the same bad gutters. That’s the joke.')] },
    { id: 'hc-snow', B: 'haechan', t: 'It’s snowing.', wx: ['snow'], r: [R('haechan', 'I know. I heard you see it. Don’t ask me how. It’s a wall thing.')] },
    { id: 'hc-regular', B: 'haechan', t: 'I think I come here too much.', soaks: 10, r: [R('haechan', 'You come here more than the tiles do.'), R('haechan', 'Good. Somebody in this town should have a habit that isn’t worrying.')] },
    { id: 'hc-red', B: 'haechan', t: 'Do you ever think about the red?', after: '4/28', r: [R('haechan', 'Not in here. In here it’s hot water and an old mural of a mountain.'), R('haechan', 'Ask me on the walk. I’ll have an answer by the corner.')] },
    { id: 'hc-dryer2', B: 'haechan', t: 'Did you leave your laundry in the machine?', r: [R('haechan', 'It’s in the dryer. Your blue thing is in with it. Don’t ask why I know which is your blue thing.')] },
    { id: 'hc-wall', B: 'haechan', t: 'Come closer to the wall.', rom: 'haechan', r: [R('haechan', 'I’m at the wall. I’m basically wallpaper.'), R('haechan', '…Here. About here. If I put my hand on it. Do you feel stupid? I feel stupid.')] },
    { id: 'hc-nice', B: 'haechan', t: 'Say something nice.', rom: 'haechan', r: [R('haechan', 'Your hair’s going to be a disaster when you get out and I’m going to say nothing about it the whole walk home. That’s the nicest thing I’ve got.'), R('haechan', '…And the other thing. You know the other thing.')] },
    { id: 'hc-wait', B: 'haechan', t: 'Will you wait for me outside?', rom: 'haechan', r: [R('haechan', 'I always wait for you outside. That isn’t a question, that’s my whole job.')] },
    { id: 'hc-nowall', B: 'haechan', t: 'I wish this wall wasn’t here.', rom: 'haechan', rank: { haechan: 12 }, r: [R('haechan', '…Okay.'), R('haechan', 'Don’t say that in a building with an old man in the next tub. He’ll have a heart attack and it’ll be your fault.'), R('haechan', '(Then, low, so only she hears it over the water.) Me too.')] },
    // ── B · Akihiko
    { id: 'ak-time', B: 'akihiko', t: 'Are you timing yourself again?', r: [R('akihiko', 'Fourteen minutes. I’m going for fifteen tonight.'), R('akihiko', '…If you’re over there I’ll go for sixteen. Don’t tell anyone that’s why.')] },
    { id: 'ak-lecture', B: 'akihiko', t: 'How was the lecture?', r: [R('akihiko', 'Long. I did push-ups at the back of the hall. In my head.')] },
    { id: 'ak-tape', B: 'akihiko', t: 'Do you still count the Dark Hours?', r: [R('akihiko', 'Every one. White tape on the wall. The date and how long.'), R('akihiko', '…Not tonight. Tonight I’m counting something else.')] },
    { id: 'ak-still', B: 'akihiko', t: 'Do you ever just sit still?', r: [R('akihiko', 'This is me sitting still.'), R('akihiko', 'It’s hard. You’re over there. That’s not sitting-still information.')] },
    { id: 'ak-easy', B: 'akihiko', t: 'Go easy on yourself tomorrow.', r: [R('akihiko', 'I don’t know how.'), R('akihiko', '…Show me. Tomorrow. Six.')] },
    { id: 'ak-last', B: 'akihiko', t: 'Do you remember last year?', r: [R('akihiko', 'All of it. You came out of nowhere and I timed you on the stairs.'), R('akihiko', 'You were slow. I liked you anyway. That should’ve told me something.')] },
    // ── B · Shinjiro
    { id: 'sh-hot', B: 'shinjiro', t: 'Is your side as hot as mine?', r: [R('shinjiro', 'Hotter. I’m on the edge. Feet in. Don’t start.')] },
    { id: 'sh-hands', B: 'shinjiro', t: 'How are your hands?', r: [R('shinjiro', 'Fine. Better in the water.'), R('shinjiro', 'Don’t make it a thing.')] },
    { id: 'sh-cook', B: 'shinjiro', t: 'What are you cooking this week?', r: [R('shinjiro', 'Something with ginger. You looked cold yesterday.'), R('shinjiro', '…Don’t look at the wall like that. I can feel it.')] },
    { id: 'sh-sleep', B: 'shinjiro', t: 'Do you sleep okay now?', r: [R('shinjiro', '…It’s the waking up.'), R('shinjiro', 'Better when it’s loud. The dorm’s loud. I’m getting used to it.')] },
    { id: 'sh-wait', B: 'shinjiro', t: 'Thanks for waiting for me.', r: [R('shinjiro', 'Didn’t.'), R('shinjiro', '…I did. Shut up. Drink your milk after.')] },
    // ── B · Jungwon
    { id: 'jw-watch', B: 'jungwon', t: 'Did you bring your watch?', r: [R('jungwon', 'It’s in the locker. Running. I check it’s running when I come out. Every time.'), R('jungwon', 'It’s always running. I don’t know why I check.')] },
    { id: 'jw-guest', B: 'jungwon', t: 'What’s the guesthouse like tonight?', r: [R('jungwon', 'Quiet. Jihoon is practicing a speech for the claw machine.')] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { id: 'jw-both', B: 'jungwon', t: 'Is it strange, both lives in one town?', r: [R('jungwon', 'Seoul at breakfast. Incheon at dinner. And you in both.'), R('jungwon', '…Strange is the wrong word. Full.')] },
    { id: 'jw-tired', B: 'jungwon', t: 'You sound tired.', r: [R('jungwon', 'I’m always tired. I’m usually better at not sounding like it.'), R('jungwon', 'You make it hard to do the voice.')] },
    { id: 'jw-japanese', B: 'jungwon', t: 'Teach me a word in Japanese.', r: [R('jungwon', 'Atsui. Hot.'), R('jungwon', '…And nobose. When you’ve stayed in too long. Please don’t learn that one tonight.')] },
    // ── B · Jihoon
    { id: 'jh-pose', B: 'jihoon', t: 'Are you posing on the other side of a wall?', r: [R('jihoon', 'I’m always posing. It’s a lifestyle. The steam is my best angle.')] },
    { id: 'jh-claw', B: 'jihoon', t: 'What did the claw machine take from you today?', r: [R('jihoon', 'Two thousand yen and my dignity. The dignity came back. The yen didn’t.')] },
    { id: 'jh-seoul', B: 'jihoon', t: 'Do you miss Seoul?', r: [R('jihoon', 'I miss the noise. This town’s too polite. Even the trains say sorry.'), R('jihoon', '…I don’t miss going home after, though.')] },
    { id: 'jh-real', B: 'jihoon', t: 'Say something real.', r: [R('jihoon', '…I like that you can’t see my face right now. It’s easier.'), R('jihoon', 'Okay. That was real. Never again.')] },
    // ── B · Minji (her side, the far corner of the steam)
    { id: 'mj-cam', B: 'minji', t: 'Do you miss your camera?', r: [R('minji', 'Every second. I’m framing shots with my hands under the water. It isn’t working.')] },
    { id: 'mj-lens', B: 'minji', t: 'Is it weird, being here with no lens?', r: [R('minji', '…Yeah. Good weird. I have to actually look at things.'), R('minji', 'I’m looking at the mural. Mostly.')] },
    { id: 'mj-snow', B: 'minji', t: 'Tell me about Syracuse in winter.', r: [R('minji', 'Snow up to the porch. You in that ugly hat. I filmed you falling down the steps four times.'), R('minji', 'I kept all four.')] }
  ];

  /* Asks: someone asks, Solar answers (one of two or three). { id, by, q, a: [{ t, r }], ...gates }. */
  const A2 = (t, ...r) => ({ t, r });
  const ASKS = [
    { id: 'pizza', by: 'junpei', q: 'Sol, settle something. Pineapple on pizza. Go.', a: [A2('Yes, obviously.', R('junpei', 'TRAITOR. Yukari, she’s yours now.')), A2('Absolutely not.', R('junpei', 'THANK you. Somebody in this dorm has values.')), A2('(Stay out of it.)', R('junpei', 'Coward! A beautiful coward.'))] },
    { id: 'run', by: 'akihiko', q: 'Solar. A run tomorrow morning. Six. You in?', a: [A2('I’m in.', R('akihiko', 'Good. I’ll knock.')), A2('Six isn’t a time.', R('akihiko', 'Six is the only time.')), A2('(Pretend she didn’t hear.)', R('akihiko', 'I heard you not hear me.'))] },
    { id: 'rota-much', by: 'hanni', q: 'Sol, be honest. Is my rota too much?', a: [A2('It’s perfect.', R('hanni', 'I KNEW it. I’m putting a star by your name.')), A2('It’s a little much.', R('hanni', '…A little much is my favorite amount.')), A2('(Laugh.)', R('hanni', 'That’s a yes. That’s a yes in a laugh.'))] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { id: 'hyein-mad', by: 'hyein', q: 'Sol. Do you think Hanni’s mad at me? About the stool?', a: [A2('She’s never mad at you.', R('hyein', '…She’s a little mad.')), A2('Probably. Say sorry.', R('hyein', 'For WHAT.')), A2('(Look at Hanni.)', R('hanni', 'I’m not mad. I’m disappointed. It’s worse.'))] },
    { id: 'dinner', by: 'yukari', q: 'Solar, dinner after? Hagakure or Wild-Duck?', a: [A2('Hagakure.', R('yukari', 'Good. I’m starving and I’m going to be weird about it.')), A2('Wild-Duck.', R('yukari', 'Ugh. Fine. I’m getting the mystery one and I’m blaming you.'))] },
    { id: 'hum', by: 'fuuka', q: 'Solar, do you hum when the water’s too hot? I think I heard it.', a: [A2('I do not.', R('fuuka', 'You do. Four notes. I like it.')), A2('Only when it’s very hot.', R('fuuka', 'Then it’s very hot. You should get out soon.'))] },
    { id: 'rate-junpei', by: 'haechan', q: 'Sol. Rate Junpei’s singing out of ten. Be fair.', a: [A2('Ten.', R('junpei', 'I LOVE you.'), R('haechan', 'She’s being nice. She does that.')), A2('Three.', R('junpei', 'THREE?'), R('haechan', 'Generous. She’s in a good mood.')), A2('(Say nothing, loudly.)', R('haechan', 'That’s a two.'))] },
    { id: 'rude', by: 'ken', q: 'Solar-san, is it rude to get out first?', a: [A2('Not at all.', R('ken', 'Okay. Then I’m staying anyway. Just so I know.')), A2('Only if you don’t say goodbye.', R('ken', 'Goodbye! Not yet. That was practice.'))] },
    { id: 'towel', by: 'mitsuru', q: 'Solar. What does one do with the little towel?', a: [A2('You put it on your head.', R('mitsuru', '…On the head. Of course. I knew that.')), A2('You fold it and pretend you know.', R('mitsuru', 'That is exactly what I have been doing. I’m glad it’s correct.'))] },
    { id: 'relax', by: 'aigis', q: 'Solar. Is this what people mean by relaxing?', a: [A2('Yes. Exactly this.', R('aigis', 'Then I am relaxing. I will continue.')), A2('You’re doing it very well.', R('aigis', 'Thank you. I have been practicing since the door.'))] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { id: 'sea-bath', by: 'yunjin', q: 'Sol. Sea or bath. One, forever.', a: [A2('The sea.', R('yunjin', 'Correct. You can stay.')), A2('The bath.', R('yunjin', '…Get out of my sight. Lovingly.'))] },
    { id: 'eaten', by: 'shinjiro', q: 'Hey. You eaten?', a: [A2('Not yet.', R('shinjiro', 'Then don’t stay in long. Empty stomach, hot water. I’m not carrying you.')), A2('I had a melon bread.', R('shinjiro', 'That isn’t food. I’ll make something.'))] },
    { id: 'jw-time', by: 'jungwon', q: 'Solar, do you know what time it is? I left my watch in the locker.', a: [A2('Almost eight.', R('jungwon', 'Thank you. I’ll pretend I didn’t ask. I’m trying not to know what time it is.')), A2('No idea.', R('jungwon', '…Good. Neither do I. I think that’s the point.'))] },
    { id: 'jh-echo', by: 'jihoon', q: 'Solar. Truth. Do I sound good with the echo?', a: [A2('You sound amazing.', R('jihoon', 'I know. I just like hearing it.')), A2('You sound like a seal.', R('jihoon', 'A SEAL? A handsome seal?'))] },
    { id: 'mj-sneak', by: 'minji', q: 'Sol, if I sneak the camera in for one shot of the steam—', a: [A2('Absolutely not.', R('minji', 'Fine. Fine. I’m going to look at it really hard instead.')), A2('(Splash her.)', R('minji', 'Okay! Okay! Message received!'))] },
    { id: 'cherry-wing', by: 'cherry', q: 'Sol. Honest. Is the left wing lower?', a: [A2('They’re perfect.', R('cherry', 'Liar. I love you. It’s lower.')), A2('A little lower.', R('cherry', 'I KNEW it. It’s always been lower. Fix it after?'))] },
    { id: 'kazuha-posture', by: 'kazuha', q: 'Solar-senpai, can I fix your shoulders after? Two minutes.', a: [A2('Please.', R('kazuha', 'Good. You carry everything up here. I can see it from here.')), A2('My shoulders are fine.', R('kazuha', 'They’re up by your ears. I’m fixing them anyway.'))] },
    { id: 'eunchae-photo', by: 'eunchae', q: 'Solar! After, by the milk case, one photo? Just one?', a: [A2('Just one.', R('eunchae', 'One. And a candid. Candids don’t count.')), A2('My hair’s a mess.', R('eunchae', 'That’s the good one, though!'))] },
    { id: 'eomma-scrub', by: 'eomma', q: 'Solar. When did you last scrub your back properly?', a: [A2('Last week.', R('eomma', 'Liar.')), A2('I’m not sure.', R('eomma', 'Then nobody has. Turn round later. I brought the green one.'))] },
    { id: 'appa-win', by: 'appa', q: 'Your mother is on your side?', a: [A2('She’s right here.', R('appa', 'Good. Tell her I am winning.'), R('eomma', 'He isn’t.')), A2('(Let Eomma answer.)', R('eomma', 'I’m here. You lost. Drink some water.'))] },
    // B asks
    { id: 'hc-milk', by: 'haechan', B: true, q: 'Coffee milk or strawberry after?', a: [A2('Coffee milk. Always.', R('haechan', 'Correct. I already bought two. They’re sweating on the bench.')), A2('Strawberry.', R('haechan', '…I bought coffee. I’ll go back. I’m not happy about it.')), A2('(Make him guess.)', R('haechan', 'Coffee. You did the little pause. The pause is coffee.'))] },
    { id: 'hc-tomorrow', by: 'haechan', B: true, q: 'What do you want to do tomorrow? Not the plan. What you want.', a: [A2('Nothing. With you.', R('haechan', 'Done. I’ll clear my schedule. It was empty, it was easy.')), A2('Sleep until noon.', R('haechan', 'Mitsuru’s going to kill you. I’ll bring the body breakfast.')), A2('(Think about it for a long time.)', R('haechan', 'Take your time. I’m not going anywhere. The water is, a bit. Down the drain.'))] },
    { id: 'hc-which', by: 'haechan', B: true, q: 'Which one of me do you like better. The one with the English or the one with the Korean.', a: [A2('Both.', R('haechan', 'Cheater. Correct, but cheater.')), A2('The one on the other side of this wall.', R('haechan', '…Smooth. That was smooth. Who taught you that.')), A2('Neither. You talk too much in both.', R('haechan', 'Rude. In two languages.'))] },
    { id: 'hc-first', by: 'haechan', B: true, q: 'Who gets out first, you or me?', a: [A2('You. Wait for me.', R('haechan', 'Always do.')), A2('Me. I’m boiling.', R('haechan', 'Go. Don’t faint on the step. I’ll catch you, but I’ll talk about it forever.'))] },
    { id: 'hc-ok', by: 'haechan', B: true, q: 'Sol. Are you okay? Actually. Not the bath voice.', a: [A2('I’m okay. Actually.', R('haechan', 'Okay. I believe you. I’ll believe you right up to the corner and then check again.')), A2('Not really.', R('haechan', 'Okay. That’s allowed. We’ll walk the long way.')), A2('(Knock on the wall twice.)', R('haechan', '(Two knocks back. Soft.)'), R('haechan', '…Yeah. Me too.'))] },
    { id: 'hc-world', by: 'haechan', B: true, q: 'Where would you be right now, if you could pick. Don’t think.', a: [A2('Here.', R('haechan', '…Yeah. Me too. Tonight.')), A2('Syracuse, in the snow.', R('haechan', 'Wet hair. Icicles. I’ll hold your coat.')), A2('Incheon. The kitchen at four in the morning.', R('haechan', '…Okay. I’ll make the coffee. Bad coffee. On purpose.'))] },
    { id: 'ak-morning', by: 'akihiko', B: true, q: 'Run with me in the morning?', a: [A2('Yes.', R('akihiko', 'Six. I’ll knock once. Twice if you don’t answer.')), A2('Walk with me instead.', R('akihiko', '…Walk. Okay. I can walk. I’ll be terrible at it.')), A2('(Laugh at him.)', R('akihiko', 'That’s a yes. I’m writing it down.'))] },
    { id: 'ak-fast', by: 'akihiko', B: true, q: 'What’s the fastest you’ve ever run from something?', a: [A2('From you, the first week.', R('akihiko', '…Fair. I came on strong. I’d do it again.')), A2('I don’t run from things anymore.', R('akihiko', 'Good. Then I’ll stop running ahead of you.'))] },
    { id: 'sh-after', by: 'shinjiro', B: true, q: 'You want something after? I’ll make it.', a: [A2('Something hot.', R('shinjiro', 'Soup. Don’t be late back.')), A2('Your curry.', R('shinjiro', '…Curry’s a whole day. Fine. Saturday.')), A2('(Let him decide.)', R('shinjiro', 'Rice. Egg on top. You’ll like it. You always do and pretend you don’t.'))] },
    { id: 'sh-quiet', by: 'shinjiro', B: true, q: 'Hey. You okay over there? You’ve gone quiet.', a: [A2('Just thinking.', R('shinjiro', 'Don’t think too hard in the heat. That’s how you end up on the floor.')), A2('About you.', R('shinjiro', '…Don’t say that in a bathhouse.'), R('shinjiro', 'Say it on the walk.'))] },
    { id: 'jw-walk', by: 'jungwon', B: true, q: 'Will you walk back with me? The guesthouse is on your way. Nearly.', a: [A2('It’s not on my way at all.', R('jungwon', 'No. It isn’t. Will you anyway?')), A2('Of course.', R('jungwon', 'Thank you. I’ll pretend I didn’t plan the route.')), A2('(Knock on the wall.)', R('jungwon', '…I’ll take that as a yes. I’m very good at reading walls.'))] },
    { id: 'jw-one', by: 'jungwon', B: true, q: 'Solar. Am I one boy or two? To you.', a: [A2('One. Just you.', R('jungwon', '…Okay. I’m going to think about that for a while.')), A2('Two, and I like both.', R('jungwon', 'Greedy. Okay.')), A2('(Think about it.)', R('jungwon', 'You don’t have to answer. That was a bath question. They don’t count.'))] },
    { id: 'jh-best', by: 'jihoon', B: true, q: 'Solar. Honest. Am I the best one on this side of the wall?', a: [A2('You’re the only one on that side.', R('jihoon', 'Then I’m winning by a landslide.')), A2('Ask me after.', R('jihoon', 'That’s a yes in a coat.')), A2('(Splash the wall.)', R('jihoon', 'Violence. In a bathhouse. I’m telling the counter lady.'))] },
    { id: 'mj-film', by: 'minji', B: true, q: 'If I could film one thing tonight, what should it be?', a: [A2('The steam in the lights.', R('minji', 'That’s the one. I’ll remember it the long way.')), A2('You.', R('minji', '…Stop. I’m already pink. It isn’t the water.')), A2('Nothing. Just be here.', R('minji', 'Okay. Okay, I can do that. I think.'))] }
  ];

  /* Banter: the sides start on their own (A). */
  const BANTER = [
    { id: 'mural', r: [R('junpei', 'Our side’s got a mural of a mountain. What do you guys have?'), R('yukari', 'The same mountain, Junpei. It’s one wall.'), R('junpei', '…Whoa.')] },
    { id: 'winning', r: [R('akihiko', 'Who’s winning over there?'), R('hanni', 'Winning WHAT?'), R('akihiko', 'Anything.')] },
    { id: 'ken-hi', r: [R('junpei', 'Hey. Ken says hi.'), R('ken', 'I didn’t—hi.')] },
    { id: 'marker', r: [R('haechan', 'Hanni, you’re on bathroom duty tomorrow.'), R('hanni', 'Am NOT.'), R('haechan', 'I moved you. I have the marker.')] },
    { id: 'old-man', r: [R('shinjiro', 'Keep it down. The old man next to me’s asleep.'), R('junpei', 'Is he asleep or—'), R('shinjiro', 'Asleep. Snoring. Iori.')] },
    { id: 'jazz', r: [R('yunjin', 'Somebody over there is humming off-key.'), R('junpei', 'It’s JAZZ.')] },
    { id: 'clock', r: [R('aigis', 'The clock on the wall is four minutes fast.'), R('akihiko', 'Then we’ve got four extra minutes.'), R('aigis', 'That is not how time works, Akihiko-san.')] },
    { id: 'cold-tap', r: [R('jihoon', 'Is anyone else’s tap just cold? Mine only does cold.'), R('haechan', 'That’s the cold tap, Jihoon.')] },
    { id: 'street', r: [R('mitsuru', 'Junpei. Lower your voice. The whole street can hear you.'), R('junpei', 'Sorry, senpai.')] },
    { id: 'top', r: [R('hyein', 'Can you boys even SEE the mural from there?'), R('junpei', 'We can see the top of the mountain!'), R('hyein', 'Of course you get the top.')] },
    { id: 'footage', r: [R('minji', 'If I’d brought the camera this would be the best footage of my life.'), R('jihoon', 'Don’t you dare.')] },
    { id: 'appa-junpei', r: [R('junpei', 'Sir, do you, uh. Come here a lot?'), R('appa', 'Tuesdays.'), R('junpei', 'Cool. Cool cool cool.')] },
    { id: 'eomma-hanni', r: [R('eomma', 'Hanni. Your shoulders. Sit down properly.'), R('hanni', 'Yes, Mrs.—yes. Sitting.')] },
    { id: 'lsf-count', r: [R('chaewon', 'Five, six, seven, eight—'), R('junpei', 'Are you guys DANCING in there?'), R('kazuha', 'We are sitting. In time.')] },
    { id: 'hum-pipes', dread: true, r: [R('fuuka', '…Does anyone else hear humming? Not Junpei. Under the water.'), R('junpei', 'That’s the pipes.'), R('fuuka', '…Okay.')] },
    { id: 'flour', dread: true, r: [R('hyein', 'Why does it smell like rice cakes in here?'), R('yukari', 'Someone’s cooking next door. It’s the Strip, Hyein.'), R('hyein', 'There isn’t a next door. That’s the wall.')] }
  ];

  const OPENERS = [
    R('junpei', 'HEY. Is that you guys? Our side’s way hotter.'),
    R('junpei', 'Attention, ladies’ side. This is Iori. Do not be alarmed.'),
    R('akihiko', 'Forty-four degrees over here. What’s yours?'),
    R('haechan', 'I can hear Hanni counting something. Hanni. Stop counting.'),
    R('ken', 'Um. Good evening! It’s Ken. Junpei-san told me to say that very loudly.'),
    R('yukari', 'Junpei, we can hear you breathing.'),
    R('hanni', 'Okay. Roll call. Boys’ side. Sound off.'),
    R('shinjiro', '…It’s loud in here. Who brought the loud.'),
    R('jihoon', 'Is this the right side? I can’t see. There’s steam in my everything.'),
    R('jungwon', 'Good evening. Ah. Sorry. That was too loud. Good evening.'),
    R('appa', '(A cough over the wall. One, deliberate. Her father, letting her know he’s there, and that it’s all he’ll say.)'),
    R('aigis', 'The men’s side is occupied by three. Hello, men’s side.') // Dec 13 2026 (review) (this opener needs exactly three over the wall)
  ];
  const B_OPEN = {
    haechan: ['…Sol? I’d know that sigh anywhere.', 'Is that you? Nobody else in this town sits down in water like they’re mad at it.', 'Hey. It’s me. The old man left. It’s just us and the mural.'],
    akihiko: ['Solar? It’s me. I came for the cold plunge and got talked into the hot one.', 'That you? I heard the stool. You always pull it in twice.'],
    shinjiro: ['…You’re here late.', 'Hey. It’s me. Don’t shout, the counter lady’s asleep.'],
    jungwon: ['Solar? It’s Jungwon. Good evening. That’s a strange thing to say to a wall.', 'I thought it might be you. You put the bucket down very carefully.'],
    jihoon: ['Solar. It’s me. Don’t tell anyone I’m here, I’m meant to be brooding at the arcade.', 'Is that you? Say something. If it’s a grandmother I’m apologizing in advance.'], // Dec 13 2026 (Kat's answers) (American spelling)
    minji: ['Sol? Over here. In the corner. The steam’s so thick I can’t see my own knees.']
  };
  // Heat hints at 85 / 94 (anyone around who'll say it; B: the one).
  const HINTS = {
    near: ['Sol, you’re all red. Get out before you melt.', 'Your face is the color of the mural sun. Out.', 'You’ve stopped talking. That’s how it starts. Get out.'], // Dec 13 2026 (Kat's answers) (American spelling)
    far: ['You’ve gone quiet over there. You alive?', 'Whoever’s humming. Stop humming and get out.'],
    haechan: ['You’re doing the four notes. Out. I’ll meet you on the bench.', 'Sol. Up. I’m not asking. I’m telling you the water’s forty-four and you can decide.'],
    akihiko: ['That’s fifteen minutes for you. Out. Trust the number.'], shinjiro: ['Out. Now. I mean it.'],
    jungwon: ['Solar, that word I taught you. Nobose. Please get out.'], jihoon: ['If you faint I’m telling everyone it was my voice.'], minji: ['Sol, you’re swaying. Out, out.']
  };
  const INTRO = {
    A: ['It was a dorm night, which meant the whole lot of them had come down the Strip in a straggling line with towels round their necks and split at the two blue curtains like a school at a fork, and the tall tiled wall between the baths stopped a good meter short of the ceiling, which nobody in the history of the building had ever been able to resist.', // Dec 13 2026 (Kat's answers) (American spelling)
      'The bathhouse was busy for a weeknight, and most of the busy was them. Her side had the mural’s sea; the other side, by universal agreement, had the better half of the mountain, and the wall between stopped short of the ceiling, so the steam went over it, and so did everything else.',
      'Somebody had decided it was a bath night and nobody had argued, so here they were, on the low stools at the taps in a row like birds on a wire, and then in the water to the chin, and through the wall, from the men’s side, the unmistakable sound of Junpei being Junpei at volume.'],
    Arain: ['Rain on the bathhouse roof, the whole Strip running with it, and inside it was so warm the windows wept, and the dorm had come down in a herd under three umbrellas and filled both sides of the wall like they owned the building.'],
    Asnow: ['Snow coming down past the high window and melting before it reached the steam, and the water so hot after the cold walk that half of them laughed out loud getting in, on both sides of the wall, and then started talking over it before anyone was properly sitting down.'],
    Alate: ['Six of them, at least, because that was the rule now, and nobody had needed telling twice. They’d walked down the Strip in a knot with the streetlights coming on, and inside, with the steam and the old mountain on the tiles, it was almost possible to forget why they counted.'],
    Ahot: ['The boiler was having one of its nights. The woman at the counter said so as she took their coins, with the air of somebody announcing weather, and by the time Solar was in to her shoulders she understood: tonight the water had opinions.'],
    B: ['It was late enough that the bathhouse was nearly empty: one grandmother asleep sitting up in the far corner, the radio at the counter turned low, and from over the wall one splash, then nothing, and then a voice she would have known through tile and steam and anything else.',
      'A quiet night. The old men had gone home and the regulars’ stools stood empty in a row, and Solar had the women’s side and the sea on the mural to herself, or nearly. On the other side of the wall, somebody sat down in the water very slowly, the way only one person she knew did it.'],
    Brain: ['Rain had emptied the Strip, and the bathhouse with it. Just the drum of it on the roof, the radio at the counter, the steam, and on the other side of the wall, as if he’d known, one voice.'],
    Bminji: ['Late, and nearly empty, and the steam so thick in the far corner of the women’s side that it took Solar a second to see there was someone in it at all, and another to know who.']
  };

  /* ── State ── */
  const mem = { force: null, pending: null, pre: null, sess: {} };
  function st() {
    const S = G().S, x = (S.eqxBathwall ||= {});
    x.n ||= 0; x.b ||= 0; x.lastB ??= -99; x.dizzy ||= 0; x.used ||= []; x.log ||= [];
    return x;
  }
  const day = () => G().S.day;
  const roll = key => { const s = `${G().S.runId || ''}|${day()}|${G().S.slot}|bw|${key}`; let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; const v = Math.sin(h) * 10000; return v - Math.floor(v); };
  const pick = (list, key) => list[Math.floor(roll(key) * list.length) % list.length];
  const rnd = list => list[Math.floor(Math.random() * list.length)];
  function ctxNow() {
    const g = G(), S = g.S, d = S.day, info = g.dayInfo(d), dayOf = md => g.dayOf(md);
    const month = +String(info.md).split('/')[0];
    const fulls = (g.D.cal.fullMoons || []).map(dayOf);
    const moonNear = fulls.some(f => Math.abs(f - d) <= 2) || (info.ops || []).length > 0;
    return { g, S, d, info, md: info.md, month, dow: info.dow, wx: info.weather, flags: S.flags || {}, day: dayOf, moonNear,
      soaks: (S.done && S.done.bathhouse) || 0, late: d >= dayOf('12/21'),
      off: info.type === 'off', exam: info.type === 'exam' };
  }
  function quiet(c) {
    if (c.info.type === 'trip' || c.info.type === 'prologue' || c.d < c.day('4/12')) return true;
    if (MOURN.some(([md, fl]) => { const d0 = c.day(md); return fl.some(k => c.flags[k]) && c.d >= d0 && c.d <= d0 + 6; })) return true;
    return QUIET.some(([a, b]) => c.d >= c.day(a) && c.d <= c.day(b));
  }
  function around(id, c) {
    const w = WHO[id], g = c.g;
    if (!w) return false;
    if (!w.open && !g.isMet(w.link)) return false;
    if (c.flags[`dead.${id}`] || (w.link && w.link !== 'parents-strangers' && g.deadLink(w.link))) return false;
    if (c.flags[`eqx-kept-${id}`] && c.d >= c.day('1/20') && c.d <= c.day('2/14')) return false;
    if (w.from && c.d < c.day(w.from)) return false;
    if (w.until && c.d > c.day(w.until)) return false;
    if (w.away && w.away(c)) return false;
    if (id === 'eomma' || id === 'appa') { if (![2, 5].includes(c.dow) || roll('parents') >= 0.8) return false; }
    if (w.home === 'lsf' && roll('lsf') >= 0.25) return false;
    if (w.p && roll(`p-${id}`) >= w.p) return false;
    return true;
  }
  const dating = (id, c) => { const p = c.g.progress(WHO[id].link); return p && p.route === 'romance' && !p.reversed; };
  const rankOf = (id, c) => (c.g.progress(WHO[id].link) || {}).rank || 0;
  function bOk(id, c) {
    if (!around(id, c)) return false;
    if (id === 'haechan') return rankOf('haechan', c) >= 5;
    return dating(id, c);
  }

  /* ── The plan ── */
  function cast(c) {
    const ids = Object.keys(WHO).filter(id => around(id, c));
    const order = id => ({ parents: -1, dorm: 0, guest: 2, lsf: 3 }[WHO[id].home]); // the parents' night is theirs
    const side = s => ids.filter(id => WHO[id].side === s).sort((a, b) => order(a) - order(b) || roll(`o-${a}`) - roll(`o-${b}`));
    return { all: ids, near: side('near'), far: side('far') };
  }
  const trim = (list, n) => list.slice(0, n); // cast() already orders them: the parents, the dorm (shuffled), then visitors
  function plan(c, opts = {}) {
    const x = st(), F = opts.force;
    if (!F && quiet(c)) return null;
    const cs = cast(c);
    let kind = null, who = null;
    // force: 'A' | 'B' | 'B:<id>' | 'C' (A at 88) | 'C-B' / 'C-B:<id>' | 'C-red' / 'C-B-red' | 'A-hot'
    const forceB = F && /B/.test(F) ? (F.split(':')[1] || '') : null;
    if (forceB !== null) kind = 'B';
    else if (F) kind = 'A';
    if (!kind) {
      const rom = ROM.filter(id => bOk(id, c));
      if (rom.length && !c.late && c.soaks > 1 && c.d - x.lastB >= 5) {
        let pB = 0.15 + (['rain', 'snow', 'storm'].includes(c.wx) ? 0.1 : 0) + ([1, 2, 3, 4].includes(c.dow) ? 0.08 : 0) + (c.d - x.lastB > 21 ? 0.05 : 0);
        if (roll('b') < Math.min(0.4, pB)) {
          const wt = rom.map(id => Math.max(1, rankOf(id, c)) * (id === 'haechan' ? 1.5 : 1)), tot = wt.reduce((a, b) => a + b, 0);
          let r = roll('bwho') * tot; who = rom.find((id, i) => (r -= wt[i]) < 0) || rom[0]; kind = 'B';
        }
      }
      if (!kind && cs.near.length && cs.far.length && (!c.late || cs.all.length >= 6)) {
        let pA = 0.38 + (c.off || c.exam || c.info.holiday || c.info.brk ? 0.15 : 0) + (c.wx === 'snow' ? 0.1 : 0) - (['rain', 'storm'].includes(c.wx) ? 0.1 : 0)
          + Math.min(4, c.soaks) * 0.05 + (x.n === 0 ? 0.2 : 0) + (cs.all.length >= 5 ? 0.05 : 0);
        if (roll('a') < Math.min(0.75, pA)) kind = 'A';
      }
    }
    if (!kind) return null;
    let near, far;
    if (kind === 'B') {
      who = who || (forceB && WHO[forceB] ? forceB : ROM.find(id => bOk(id, c)) || 'haechan');
      near = WHO[who].side === 'near' ? [who] : []; far = WHO[who].side === 'far' ? [who] : [];
    } else {
      near = trim(cs.near, 3); far = trim(cs.far, 3);
      if (F && (!near.length || !far.length)) { near = near.length ? near : ['yukari', 'fuuka']; far = far.length ? far : ['junpei', 'akihiko']; }
    }
    const hotP = [7, 8].includes(c.month) ? 0.25 : [12, 1, 2].includes(c.month) ? 0.06 : 0.12;
    const hot = (F && /hot/.test(F)) || (!F && roll('hot') < hotP);
    const redOK = c.d >= c.day('4/28') && c.d <= c.day('3/4');
    const pRed = (c.moonNear ? 0.35 : 0.15) * (['rain', 'storm'].includes(c.wx) ? 1.5 : 1);
    const red = (F && /red/.test(F)) || (!F && redOK && x.dizzy > 0 && roll('red') < pRed);
    const start = F && /^C/.test(F) ? 88 : hot ? 40 : 20;
    const helper = kind === 'B' ? who : (near.find(id => id !== 'eomma') || near[0] || far[0]); // who looks after her at 100
    return { kind, who, near, far, hot, red, start, rate: hot ? 1.1 : 0.8, helper, c };
  }

  /* ── Pools for a session ── */
  function gateOk(o, P) {
    const c = P.c, here = P.near.concat(P.far);
    if (P.kind === 'B' ? o.B !== P.who : !!o.B) return false;
    if (o.m && !o.m.includes(c.month)) return false;
    if (o.wx && !o.wx.includes(c.wx)) return false;
    if (o.exam && !c.exam) return false;
    if (o.off && !c.off) return false;
    if (o.late && !c.late) return false;
    if (o.soaks && c.soaks < o.soaks) return false;
    if (o.after && c.d < c.day(o.after)) return false;
    if (o.before && c.d >= c.day(o.before)) return false;
    if (o.dread && !(c.d >= c.day('4/28') && c.d < c.day('12/21'))) return false;
    if (o.rank && !Object.entries(o.rank).every(([id, n]) => rankOf(id, c) >= n)) return false;
    if (o.rom && !dating(o.rom, c)) return false;
    if (o.r && !o.r.every(([s]) => here.includes(s))) return false;
    if (o.by && !here.includes(o.by)) return false;
    if (o.a && !o.a.every(a => a.r.every(([s]) => here.includes(s)))) return false;
    return true;
  }
  function session(P) {
    const used = new Set(st().used.slice(-80));
    const weigh = list => list.map(o => ({ o, w: (used.has(o.id) ? 0.15 : 1) * Math.random() })).sort((a, b) => b.w - a.w).map(x => x.o);
    const topics = weigh(TOPICS.filter(o => gateOk(o, P)));
    const asks = weigh(ASKS.filter(o => (P.kind === 'B' ? !!o.B : !o.B) && gateOk({ ...o, B: undefined }, { ...P, kind: 'A' })));
    const banter = P.kind === 'A' ? weigh(BANTER.filter(o => gateOk(o, P))) : [];
    let open;
    if (P.kind === 'B') open = [P.who, rnd(B_OPEN[P.who])];
    else {
      const here = P.near.concat(P.far), ok = OPENERS.filter(([s, t]) => here.includes(s) && (s !== 'yukari' || here.includes('junpei')) && (s !== 'haechan' || here.includes('hanni')) && (s !== 'ken' || here.includes('junpei')) && (s !== 'aigis' || P.far.length >= 3));
      open = ok.length ? rnd(ok) : [P.far[0], 'Hey. Is that you lot over there?'];
    }
    return { topics, asks, banter, open };
  }

  /* ── The scene around the screen ── */
  const N = n => ({ n });
  const tag = id => (WHO[id] ? WHO[id].tag : G().name(id));
  const list = ids => { const t = ids.map(tag); return t.length < 3 ? t.join(' and ') : `${t.slice(0, -1).join(', ')}, and ${t[t.length - 1]}`; };
  function introLine(P) {
    const c = P.c;
    if (P.kind === 'B') return rnd(P.who === 'minji' ? INTRO.Bminji : ['rain', 'storm'].includes(c.wx) ? INTRO.Brain : INTRO.B);
    if (P.hot) return rnd(INTRO.Ahot);
    if (c.late) return rnd(INTRO.Alate);
    if (c.wx === 'snow') return rnd(INTRO.Asnow);
    if (['rain', 'storm'].includes(c.wx)) return rnd(INTRO.Arain);
    let t = rnd(INTRO.A);
    if (!P.far.includes('junpei')) t = t.replace(', and through the wall, from the men’s side, the unmistakable sound of Junpei being Junpei at volume', ', and through the wall, from the men’s side, voices she knew');
    return t;
  }
  function milk(P, how) {
    const c = P.c, g = c.g, appa = g.isMet('parents-strangers') && c.d >= c.day('8/26');
    const A = [
      'She bought a bottle of coffee milk from the cold case by the counter and drank it the proper way, standing, hand on hip, head back, the way the old men did, and the woman at the counter nodded at her as if she’d passed something.',
      'Coffee milk from the case by the door, the glass so cold it hurt, the paper cap popped with her thumb; hand on hip, head back, all of it in one go. A bath didn’t count without it. She’d decided that her first week and it had held.',
      `Out in the lobby they drank coffee milk in a row, hands on hips, heads back, ${P.far.includes('junpei') ? 'Junpei narrating it like a sport' : 'nobody saying anything for once'}, and it was the stupidest thing she had ever been part of, and she would have done it every night.`
    ];
    if (appa) A.push('Coffee milk, hand on hip, head back, the way her father drank his on the bathhouse step, and she didn’t think about why it mattered that she knew that, or that she’d started doing it in his exact posture without deciding to.');
    if (P.kind === 'B') {
      if (P.who === 'minji') return 'Outside, Minji bought two bottles of coffee milk and handed her one and held hers up to the streetlight first, squinting through the glass, framing it, before she drank. Then she did the hand on the hip. Then she made Solar do it too.';
      const nm = tag(P.who);
      return how === 'quick'
        ? `${nm} came out a minute after her with his hair wet and two bottles of coffee milk, one already open, and handed her the other so she could do the cap herself, and they drank them on the step, hands on hips, not saying much, which was the point.`
        : `${nm} was already on the bench outside with two bottles of coffee milk, one open, one not, and he handed her the unopened one so she could do the cap herself, which was a whole thing with her, and which he knew. Hand on hip. Head back. The Strip went on around them.`;
    }
    return how === 'quick' ? 'In and out. Warm enough, but she hadn’t really stayed. She drank her coffee milk on the step anyway, hand on hip, because a bath without one didn’t count.' : rnd(A);
  }
  /* Kat's art (EQUINOX-ART-TODO 50, art batch 209). The changing-room bench (eqx-sento-bench) is the backdrop of every A
     after-line and of Minji's dizzy B (all set inside); the two CGs are { cg } pairs: the dorm's coffee milk in a row
     (eqx-sento-milk-row: Junpei, Yukari, Solar, Akihiko, Fuuka, Hanni) on the "in a row" milk line when at least three of
     the five drawn with her are there, and Haechan with two bottles (eqx-sento-two-bottles) on his B zone / over line and
     his dizzy B (not the quick one, not the red one: the picture is him teasing). scene.js drops a CG whose file is gone. */
  const BENCH = { bg: 'eqx-sento-bench' };
  const ROW = ['junpei', 'yukari', 'akihiko', 'fuuka', 'hanni'];
  function milkL(P, how) {
    const t = milk(P, how);
    if (P.kind === 'A' && /in a row/.test(t) && ROW.filter(id => P.near.includes(id) || P.far.includes(id)).length >= 3) return [{ cg: 'eqx-sento-milk-row' }, { n: t, sfx: 'clink' }, { cg: null }];
    if (P.kind === 'B' && P.who === 'haechan' && how !== 'quick') return [{ cg: 'eqx-sento-two-bottles' }, { n: t, sfx: 'clink' }, { cg: null }];
    return [{ n: t, sfx: 'clink' }];
  }
  function after(P) {
    const A = P.kind === 'A';
    const zone = [N('She got out while it was just right: pink to the ears and loose in every joint, the day come off her like a coat.'), ...milkL(P, 'zone')];
    const quickL = milkL(P, 'quick');
    const overL = [N('She got out a minute later than she should have, and the floor of the changing room did one slow polite tilt and then thought better of it.'), ...milkL(P, 'zone')];
    const h = tag(P.helper), farOne = P.far.find(id => id !== P.helper) || P.far[0];
    const dizzyA = [{ n: `She came round on the changing-room bench with ${h} fanning her with a towel and a cold bottle of coffee milk pressed to her forehead${farOne && P.kind === 'A' ? `, and from somewhere beyond the curtain ${tag(farOne)}’s voice asking whether she was dead, and if not, whether she was going to finish that` : ''}.`, sfx: 'cloth' },
      N('She finished it. Lying down. Hand on hip anyway, on principle, which made somebody laugh so hard they had to sit on the floor.')];
    const dizzyB = P.who === 'minji'
      ? [N('Minji got her out by the elbow and sat her on the bench and held a cold bottle of coffee milk to the back of her neck and said nothing at all for a full minute, which for Minji was a speech.'), N('Then: "I’m not filming this. I want you to know {_I’m being so strong right now._}"')]
      : [...(P.who === 'haechan' ? [{ cg: 'eqx-sento-two-bottles' }] : []), N(`He couldn’t come round. He knew he couldn’t. So when she got herself out to the step, slow, the Strip swimming, ${tag(P.who)} was already there under the awning with two bottles of coffee milk, his hair still dripping, the cold one held out before she reached him.`),
        { n: '"Forty-four degrees," he said. "I did tell you." She drank it sitting down. He let her do the cap.', sfx: 'click' }, ...(P.who === 'haechan' ? [{ cg: null }] : [])];
    const redA = [N(`When she opened her eyes the changing room was the ordinary yellow it always was, and ${h} was fanning her with a towel and saying she’d only been out {_a second, a second_}, that was all.`),
      N('Nobody had said anything about staying. Nobody had said anything at all. There was {!a white dust!} on the rim of the wooden bucket by her feet, fine as rice flour, and when she looked again it was soap.'),
      N('She drank the coffee milk they gave her. Hand on hip. It tasted the way it always did, and she was more grateful for that than she could have said.')];
    const redB = P.who === 'minji'
      ? [N('Minji had her by both wrists on the bench outside, and was very pale under the pink, and was not, for once, holding anything that recorded.'), N('"It came from behind you," she said. "Not the wall. Behind you. {!On our side.!}" Then she bought two coffee milks and they drank them standing, hands on hips, close, with their backs to the door.')]
      : [N(`${tag(P.who)} was waiting under the awning with two bottles of coffee milk and no joke on his face at all, and when she came out he didn’t say anything, only looked at her, all of her, quickly, the way you count something you were afraid you’d dropped.`),
        N('{."That wasn’t me,".} he said again, out there, in the ordinary streetlight. He walked on the street side of her the whole way home and didn’t let go of her sleeve, and she let him.')];
    const lines = [{ ifFlag: 'bw.dizzy', then: [{ ifFlag: 'bw.red', then: P.kind === 'B' ? redB : redA, else: P.kind === 'B' ? (P.who === 'minji' ? [BENCH, ...dizzyB] : dizzyB) : dizzyA }],
      else: [{ ifFlag: 'bw.quick', then: quickL, else: [{ ifFlag: 'bw.over', then: overL, else: zone }] }] }];
    return A ? [BENCH, ...lines] : lines;
  }

  /* ── The screen ── */
  let cssDone = false;
  function css() {
    if (cssDone || typeof document === 'undefined') return; cssDone = true;
    const s = document.createElement('style'); s.id = 'eqx-bathwall-css';
    s.textContent = `
.bw{--ink:#14070f;--deep:#2a0f22;--blood:#4a1838;--clot:#6a2450;--crim:#b2437f;--red:#ff4f9e;--red2:#ff8fbf;--bone:#fff4f9;--dh:#c4122b;
 position:fixed;inset:0;z-index:3000;container-type:size;overflow:hidden;background:#14070f;color:var(--bone);font-family:inherit}
.bw *{box-sizing:border-box}
.bw .room{position:absolute;inset:-2%;background:var(--bw-bg) center/cover,#2a0f22;filter:brightness(.6) saturate(.8) blur(.3cqh);transition:filter .6s}
.bw.art .room{filter:brightness(.66) saturate(.95) blur(.15cqh)}
.bw.art .wall,.bw.art .water{display:none}
.bw .rr{position:absolute;inset:-2%;z-index:1;background:var(--bw-red) center/cover;opacity:0;transition:opacity 1.6s;filter:brightness(.8) blur(.15cqh);pointer-events:none}
.bw.red .rr{opacity:1}.bw.dizzy .rr{animation:bw-dz 2.4s ease-in-out infinite}
.bw.red.art-red .steam{animation-play-state:paused}
.bw.hot .room{filter:brightness(.72) saturate(1.2) blur(.8cqh) hue-rotate(-10deg)}
.bw.dizzy .room{animation:bw-dz 2.4s ease-in-out infinite}
@keyframes bw-dz{50%{transform:rotate(1.2deg) scale(1.03);filter:brightness(.9) blur(1.4cqh)}}
.bw .wall{position:absolute;z-index:2;left:50%;top:22cqh;bottom:0;width:4cqw;margin-left:-2cqw;background:linear-gradient(90deg,#c9b8a8,#efe4d8 40%,#b8a696);box-shadow:0 0 3cqh rgba(0,0,0,.4)}
.bw .wall::before{content:"";position:absolute;left:-1cqw;right:-1cqw;top:-1.4cqh;height:1.4cqh;background:#8d7a6c}
.bw.solo .wall{opacity:.0}
.bw .side{position:absolute;z-index:3;top:3cqh;font-style:italic;font-weight:900;font-size:2.2cqh;letter-spacing:.3em;text-transform:uppercase;color:var(--bone);text-shadow:0 .3cqh .8cqh #000}
.bw .side.l{left:3cqw}.bw .side.r{right:3cqw;text-align:right}
.bw .steam{position:absolute;z-index:4;bottom:-10cqh;width:30cqw;height:50cqh;border-radius:50%;background:radial-gradient(ellipse,rgba(255,244,249,.28),transparent 65%);filter:blur(2cqh);animation:bw-rise 9s linear infinite;pointer-events:none}
@keyframes bw-rise{0%{transform:translateY(0) scale(.8);opacity:0}20%{opacity:1}100%{transform:translateY(-80cqh) scale(1.4);opacity:0}}
.bw.hot .steam{background:radial-gradient(ellipse,rgba(255,220,236,.45),transparent 65%)}
.bw.red .room{filter:brightness(.55) saturate(2) sepia(1) hue-rotate(-50deg) blur(1cqh)}
.bw.red .steam{background:radial-gradient(ellipse,rgba(196,18,43,.55),transparent 65%)}
.bw.red .water{background:linear-gradient(rgba(196,18,43,.25),rgba(90,0,12,.5))}
.bw .water{position:absolute;z-index:3;left:0;right:0;bottom:0;height:22cqh;background:linear-gradient(rgba(255,200,225,.12),rgba(255,140,190,.25));border-top:.3cqh solid rgba(255,244,249,.35);transition:background .8s}
.bw .bubbles{position:absolute;inset:0;z-index:8;pointer-events:none}
.bw .b{position:absolute;max-width:36cqw;display:flex;gap:.8cqw;align-items:flex-start;opacity:0;transform:translateY(2cqh) scale(.96);transition:opacity .3s,transform .4s cubic-bezier(.3,1.4,.5,1),top .35s}
.bw .b.on{opacity:1;transform:none}
.bw .b.l{left:3cqw}.bw .b.r{right:3cqw;flex-direction:row-reverse;text-align:right}
.bw .b .f{width:7cqh;height:7cqh;flex:none;border-radius:50%;background:50% 18%/170% no-repeat var(--deep);border:.3cqh solid var(--red)}
.bw .b .t{padding:1cqh 1.2cqw;background:rgba(255,244,249,.94);color:var(--ink);border-radius:1.6cqh;font-weight:600;font-size:2.1cqh;line-height:1.35}
.bw .b .t b{display:block;font-style:italic;font-weight:900;font-size:1.6cqh;letter-spacing:.2em;text-transform:uppercase;color:var(--crim);margin-bottom:.3cqh}
.bw .b.r .t{background:rgba(42,15,34,.94);color:var(--bone)}.bw .b.r .t b{color:var(--red2)}
.bw .b.r .t{font-style:italic}
.bw .b.wrong .t{background:rgba(70,0,10,.95);color:#ffd9de;font-style:italic}.bw .b.wrong .t b{color:#ff6070}.bw .b.wrong .f{border-color:var(--dh);filter:saturate(0) brightness(.6) sepia(1) hue-rotate(-40deg)}
.bw .b.n{left:50%;transform:translateX(-50%) translateY(2cqh);max-width:40cqw;text-align:center}.bw .b.n.on{transform:translateX(-50%)}
.bw .b.n .t{background:rgba(20,7,15,.85);color:var(--bone);font-style:italic}.bw .b.n.wrong .t{background:rgba(70,0,10,.95);color:#ffd9de}
.bw .b.act .t{font-style:italic;background:rgba(20,7,15,.82);color:var(--bone)}
.bw .heat{position:absolute;z-index:9;left:50%;top:4cqh;width:30cqw;margin-left:-15cqw;text-align:center}
.bw .heat b{display:block;font-style:italic;font-weight:900;font-size:2cqh;letter-spacing:.3em;text-transform:uppercase;margin-bottom:.6cqh;text-shadow:0 .3cqh .8cqh #000}
.bw .heat .m{position:relative;height:2.2cqh;background:rgba(20,7,15,.8);border:.2cqh solid var(--clot)}
.bw .heat .m i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd2e6,var(--red) 70%,#ff2a5a);transition:width .4s}
.bw .heat .m .z{position:absolute;top:-.6cqh;bottom:-.6cqh;left:60%;width:20%;border:.2cqh dashed var(--bone)}
.bw .heat small{display:block;margin-top:.6cqh;font-weight:600;font-size:1.5cqh;letter-spacing:.1em;text-shadow:0 .2cqh .5cqh #000}
.bw .ch{position:absolute;z-index:10;left:3cqw;bottom:3cqh;width:46cqw;display:flex;flex-direction:column;gap:.8cqh}
.bw .ch button{font:inherit;color:var(--bone);border:0;padding:1.1cqh 1.2cqw 1cqh;background:rgba(20,7,15,.9);border-left:.5cqw solid var(--clot);font-weight:600;font-size:2.1cqh;line-height:1.2;text-align:left;cursor:pointer;transition:background .15s,transform .2s}
.bw .ch button:hover,.bw .ch button:focus-visible,.bw .ch button:focus{outline:0;background:var(--red);color:var(--ink);transform:translateX(.6cqw)}
.bw .ch button.out{border-left-color:var(--red);font-weight:700}
.bw .ch button.ask{border-left-color:var(--red2)}
.bw .ch .q{font-style:italic;font-weight:900;font-size:1.6cqh;letter-spacing:.2em;text-transform:uppercase;color:var(--red2);text-shadow:0 .2cqh .5cqh #000}
.bw .end{position:absolute;z-index:20;left:50%;top:50%;width:48cqw;transform:translate(-50%,-46%);padding:3cqh 2.4cqw;background:rgba(20,7,15,.96);border-top:.6cqh solid var(--red);clip-path:polygon(0 0,100% 2%,98% 100%,2% 97%);opacity:0;pointer-events:none;transition:opacity .3s,transform .45s cubic-bezier(.3,1.4,.5,1)}
.bw .end.on{opacity:1;pointer-events:auto;transform:translate(-50%,-50%)}
.bw.red .end{border-top-color:var(--dh)}
.bw .end h3{margin:0 0 1.2cqh;font-style:italic;font-weight:900;font-size:5.4cqh;line-height:.9;text-transform:uppercase}.bw .end h3 span{color:var(--red)}
.bw .end p{margin:0 0 1.2cqh;font-weight:500;font-size:2.2cqh;line-height:1.45;color:#f0dde7}
.bw .end ul{margin:0 0 1.6cqh;padding:0;list-style:none}.bw .end li{display:flex;justify-content:space-between;padding:.6cqh 0;border-bottom:.15cqh solid var(--blood);font-size:2cqh}.bw .end li b{color:var(--red2);font-style:italic;font-weight:900}
.bw .end .milk{position:absolute;right:2.2cqw;top:2.4cqh;height:17cqh;width:auto;transform:rotate(7deg);filter:drop-shadow(0 .6cqh 1cqh rgba(0,0,0,.6));pointer-events:none}
.bw .end.has-milk h3,.bw .end.has-milk p{padding-right:13cqh}
.bw .end button{font:inherit;border:0;cursor:pointer;padding:1.2cqh 2cqw 1cqh;background:var(--red);color:var(--ink);font-style:italic;font-weight:900;font-size:2.4cqh;letter-spacing:.14em;text-transform:uppercase;clip-path:polygon(4% 0,100% 0,96% 100%,0 100%)}
.bw .end button:focus-visible{outline:.3cqh solid var(--bone);outline-offset:.4cqh}
.bw .flash{position:absolute;inset:0;z-index:15;background:var(--dh);opacity:0;pointer-events:none;mix-blend-mode:multiply;transition:opacity 1.2s}
.bw.red .flash{opacity:.45}
@media (max-width:720px){.bw .heat{width:70cqw;margin-left:-35cqw;top:6cqh}.bw .side{font-size:1.4cqh;top:1.4cqh}.bw .b{max-width:62cqw}.bw .b .t{font-size:1.7cqh}.bw .b .f{width:5cqh;height:5cqh}
 .bw .ch{left:3cqw;right:3cqw;width:auto}.bw .ch button{font-size:1.7cqh;padding:.8cqh 2cqw}.bw .end{width:90cqw}.bw .end h3{font-size:3.6cqh}.bw .end p,.bw .end li{font-size:1.7cqh}}
@media (prefers-reduced-motion:reduce){.bw .steam{animation:none;opacity:.6}.bw.dizzy .room,.bw.dizzy .rr{animation:none}.bw .b{transition:opacity .2s}}
.bw.still .steam{animation:none;opacity:.6}.bw.still.dizzy .room,.bw.still.dizzy .rr{animation:none}`;
    document.head.appendChild(s);
  }
  const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function play(o = {}) {
    css();
    const g = G();
    const P = (o.bw && mem.sess[o.bw]) || mem.pending || plan(ctxNow(), { force: o.force || 'A' });
    if (o.bw) delete mem.sess[o.bw];
    const pools = session(P);
    return new Promise(done => {
      const still = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (g.settings && g.settings().reduceMotion);
      const el = document.createElement('div');
      el.className = 'bw' + (P.kind === 'B' && P.who === 'minji' ? ' solo' : '') + (still ? ' still' : '');
      el.dataset.padnav = '';
      el.setAttribute('role', 'application'); el.setAttribute('aria-label', 'Over the wall');
      const base = g.base || '';
      // Kat's bath hall from her side (eqx-sento-wall, art batch 209) over the old backdrops; once it has loaded, the drawn
      // wall and water step aside (.art). The red hall (eqx-sento-red) fades in over it for the red C (.rr; the steam stops
      // with it, .art-red); without it the old red filter on the room does the job.
      const bgU = n => `${base}assets/femc/bg/${n}.webp`;
      el.style.setProperty('--bw-bg', `url("${bgU('eqx-sento-wall')}"), url("${bgU('eqx-iwatodai-bathhouse')}"), url("${bgU('iwatodai-bathhouse')}")`);
      el.style.setProperty('--bw-red', `url("${bgU('eqx-sento-red')}")`);
      [['eqx-sento-wall', 'art'], ['eqx-sento-red', 'art-red']].forEach(([n, c]) => { const im = new Image(); im.onload = () => el.classList.add(c); im.src = bgU(n); });
      const sides = P.kind === 'B' && P.who === 'minji' ? ['Her side', 'The far corner'] : ['Her side', 'Over the wall'];
      el.innerHTML = `<i class="room"></i><i class="rr"></i><i class="steam" style="left:6cqw;animation-delay:-1s"></i><i class="steam" style="left:36cqw;animation-delay:-4s"></i><i class="steam" style="left:64cqw;animation-delay:-7s"></i>
        <i class="wall"></i><i class="water"></i><span class="side l">${sides[0]}</span><span class="side r">${sides[1]}</span>
        <div class="heat"><b>Heat</b><div class="m"><i></i><span class="z"></span></div><small aria-live="polite">Get out in the dashed zone</small></div>
        <div class="bubbles" aria-live="polite"></div><div class="ch"></div><i class="flash"></i>
        <div class="end" role="dialog" aria-modal="true"><img class="milk" alt="" src="${base}assets/femc/equinox/art/sento/milk.webp"><h3></h3><p></p><ul></ul><button type="button">Get dressed</button></div>`;
      document.body.appendChild(el);
      { const m = el.querySelector('.end .milk'); m.addEventListener('error', () => m.remove(), { once: true }); m.addEventListener('load', () => m.parentNode && m.parentNode.classList.add('has-milk'), { once: true }); if (m.complete && m.naturalWidth) m.parentNode.classList.add('has-milk'); }
      const $ = s => el.querySelector(s), box = $('.bubbles'), ch = $('.ch');
      let heat = P.start, ready = false, over = false, busy = false, inAsk = false, hinted = 0, k = 0, asked = 0, sinceAsk = 0, stayed = 0;
      const said = new Set(), timers = new Set(), used = [];
      const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (!over) fn(); }, ms); timers.add(id); };
      const clear = () => { timers.forEach(clearTimeout); timers.clear(); };
      const sideOf = id => (id === 'solar' ? 'l' : P.near.includes(id) ? 'l' : 'r');
      function bubble(id, text, cls = '') {
        if (!id) { // narration: no face, no name, in the middle
          const n = document.createElement('div'); n.className = `b n ${cls}`; n.innerHTML = `<div class="t">${esc(text)}</div>`;
          box.appendChild(n); requestAnimationFrame(() => n.classList.add('on')); return restack();
        }
        const face = id === 'solar' ? g.portrait('solar', 'neutral') : g.portrait((WHO[id] && WHO[id].face) || id, 'neutral');
        const b = document.createElement('div');
        const act = /^\(.*\)$/.test(text);
        b.className = `b ${sideOf(id)} ${cls}${act ? ' act' : ''}`;
        b.innerHTML = `<i class="f" style="${face ? `background-image:url('${face}')` : ''}"></i><div class="t"><b>${esc(id === 'solar' ? 'Solar' : tag(id))}</b>${esc(text)}</div>`;
        box.appendChild(b);
        requestAnimationFrame(() => b.classList.add('on'));
        if (id !== 'solar' && !cls.includes('wrong')) said.add(id);
        restack();
      }
      function restack() {
        const all = [...box.querySelectorAll('.b')];
        if (all.length > 5) all[0].remove();
        [...box.querySelectorAll('.b')].forEach((x, i, arr) => { x.style.top = `${14 + (5 - arr.length + i) * 11.5}cqh`; });
      }
      function hud() {
        $('.heat .m i').style.width = `${Math.min(100, heat)}%`;
        el.classList.toggle('hot', heat >= 80); el.classList.toggle('dizzy', heat >= 100);
        $('.heat small').textContent = heat < ZONE[0] ? `Warming up · ${Math.round(heat)}` : heat <= ZONE[1] ? 'Just right · get out now for the full rest' : heat < 100 ? 'Too hot · her head is swimming' : 'Dizzy';
        if (!over && ready && heat >= 85 && hinted < 1) { hinted = 1; hint(); }
        if (!over && ready && heat >= 94 && hinted < 2) { hinted = 2; hint(); }
      }
      function hint() {
        if (P.kind === 'B') return bubble(P.who, rnd(HINTS[P.who] || HINTS.far));
        const n = P.near.filter(id => id !== 'eomma'), id = n.length && Math.random() < 0.6 ? rnd(n) : rnd(P.far);
        bubble(id, rnd(P.near.includes(id) ? HINTS.near : HINTS.far));
      }
      function add(n) { heat += n; hud(); if (heat >= 100 && !over) { over = true; clear(); finish('dizzy'); } }
      const getOut = () => { if (over || inAsk) return; over = true; clear(); finish(heat < ZONE[0] ? 'quick' : heat <= ZONE[1] ? 'zone' : 'over'); };
      // While people talk, only (Get out.) is up: she can always leave, except in the middle of answering someone.
      const outOnly = () => { ch.innerHTML = '<button type="button" class="out">(Get out.)</button>'; const b = ch.querySelector('button'); b.addEventListener('click', getOut); if (el.contains(document.activeElement) || document.activeElement === document.body) b.focus({ preventScroll: true }); };
      function lines(rs, then) {
        busy = true; outOnly();
        rs.forEach(([s, t], i) => later(() => { bubble(s, t); add(2.5); if (i === rs.length - 1) { busy = false; then(); } }, 900 + i * 1150));
        if (!rs.length) { busy = false; then(); }
      }
      function buttons(opts, q) {
        ch.innerHTML = (q ? `<span class="q">${esc(q)}</span>` : '') + opts.map((x, i) => `<button type="button" data-i="${i}" class="${x.cls || ''}">${esc(x.t)}</button>`).join('');
        ch.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { if ((busy && !b.classList.contains('out')) || over) return; opts[+b.dataset.i].go(); }));
        const f = ch.querySelector('button'); if (f) f.focus({ preventScroll: true });
      }
      function menu() {
        if (over) return;
        sinceAsk += 1;
        // Sometimes someone asks her something first (she has to answer), or the sides start up on their own.
        // (never once she's past 72: nobody traps her in the water with a question at the end)
        if (pools.asks.length && sinceAsk >= 2 && heat < 72 && Math.random() < (P.kind === 'B' ? 0.45 : 0.35) && asked < 3) return ask(pools.asks.shift());
        if (pools.banter.length && k > 0 && heat < 75 && Math.random() < 0.28) { const bt = pools.banter.shift(); used.push(bt.id); return lines(bt.r, menu); }
        const offer = pools.topics.slice(0, 3);
        const opts = offer.map(tp => ({ t: tp.t, go: () => { pools.topics.splice(pools.topics.indexOf(tp), 1); used.push(tp.id); k += 1; bubble('solar', tp.t); add(6); lines(tp.r, menu); } }));
        if (!offer.length || heat >= 70) opts.push({ t: '(Stay a little longer.)', go: () => { stayed += 1; add(7); busy = true; outOnly(); later(() => { busy = false; menu(); }, 1200); } });
        opts.push({ t: '(Get out.)', cls: 'out', go: getOut });
        buttons(opts);
      }
      function ask(a) {
        asked += 1; sinceAsk = 0; used.push(a.id);
        busy = true; inAsk = true; ch.innerHTML = '';
        later(() => {
          bubble(a.by, a.q); add(2.5); busy = false;
          buttons(a.a.map(ans => ({ t: ans.t, cls: 'ask', go: () => { inAsk = false; bubble('solar', ans.t); add(4); lines(ans.r, menu); } })), `${tag(a.by)} asks`);
        }, 700);
      }
      function tick() { later(() => { if (document.hidden) return tick(); add(P.rate); if (!over) tick(); }, 1000); }
      function finish(out) {
        ch.innerHTML = '';
        const go = () => card(out);
        if (out !== 'dizzy') return later2(go, 300);
        if (P.red) {
          el.classList.add('red');
          const voice = P.kind === 'B' ? null : rnd(P.near.concat(P.far).filter(id => id !== 'eomma' && id !== 'appa'));
          if (P.kind === 'B') {
            later2(() => bubble(null, 'Two knocks. Soft. Behind her, on her own side of the wall.', 'wrong'), 900);
            later2(() => bubble(P.who, P.who === 'minji' ? '…Sol. That wasn’t me. I’m over here.' : '…That wasn’t me.'), 3000);
          } else {
            later2(() => bubble(voice, 'Stay a little longer. It’s only me.', 'wrong'), 900);
            later2(() => bubble(voice, '…Sol? I didn’t say anything.'), 3200);
          }
          return later2(go, 5200);
        }
        el.classList.add('dizzy');
        later2(() => bubble(P.kind === 'B' ? P.who : P.helper, P.kind === 'B' ? (P.who === 'minji' ? 'Sol? Sol. Okay. I’ve got you.' : 'Solar? …Solar. I’m right here. Get to the step.') : 'Solar? Solar, your face—somebody get the milk.'), 700);
        later2(go, 2600);
      }
      function later2(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); }
      function card(out) {
        // Effects: ♪ for whoever answered (zone), the helper (dizzy); Charm +1 (zone); Tired kept (dizzy, if the bath cured it).
        const rows = [], S = g.S;
        const links = new Map();
        const give = (id, n) => { const w = WHO[id]; if (!w || !g.isMet(w.link) || g.deadLink(w.link)) return; links.set(w.link, Math.max(links.get(w.link) || 0, n)); };
        if (out === 'zone' || out === 'over') said.forEach(id => give(id, P.kind === 'B' ? 2 : 1));
        if (out === 'dizzy' && P.helper) give(P.helper, 1);
        links.forEach((n, l) => { const got = g.bond(l, n); const nm = l === 'parents-strangers' ? 'Eomma & Appa' : l === 'fuuka-chenle' ? 'Fuuka' : l === 'ken-koromaru' ? 'Ken' : tag(l); rows.push([nm, got ? `♪ +${got}` : '♪ —']); });
        if (out === 'zone') { g.addStats({ charm: 1 }); rows.unshift(['Charm', '+1']); }
        let rest = out === 'dizzy' ? 'None' : 'Full';
        if (out === 'dizzy' && mem.pre === 'tired' && S.condition === 'good') { S.condition = 'tired'; rest = 'None · still Tired'; }
        rows.unshift(['Rest', rest]);
        const f = S.flags || (S.flags = {});
        f['bw.zone'] = out === 'zone'; f['bw.over'] = out === 'over'; f['bw.quick'] = out === 'quick'; f['bw.dizzy'] = out === 'dizzy'; f['bw.red'] = out === 'dizzy' && !!P.red;
        Object.keys(f).forEach(key => { if (/^bw\./.test(key) && !f[key]) delete f[key]; });
        const x = st();
        x.n += 1; if (P.kind === 'B') { x.b += 1; x.lastB = S.day; } if (out === 'dizzy') x.dizzy += 1;
        x.used = x.used.concat(used).slice(-120);
        x.log.push({ d: S.day, k: P.kind, who: P.kind === 'B' ? P.who : P.near.concat(P.far), out, red: out === 'dizzy' && !!P.red, hot: !!P.hot });
        if (x.log.length > 60) x.log = x.log.slice(-60);
        g.save();
        const H = { zone: 'Just <span>right</span>', over: 'A little <span>long</span>', quick: 'A quick <span>soak</span>', dizzy: 'Too <span>long</span>' };
        const T = { zone: 'Pink to the ears and loose in every joint.', over: 'Woozy on the step for a minute. Worth it.', quick: 'Warm enough. She didn’t really stay.', dizzy: P.red ? 'The steam went the wrong color, and then it didn’t.' : 'She stood up too fast and the mural tipped.' }; // Dec 13 2026 (Kat's answers) (American spelling)
        $('.end h3').innerHTML = H[out]; $('.end p').textContent = T[out];
        $('.end ul').innerHTML = rows.map(([a, b]) => `<li>${esc(a)} <b>${esc(b)}</b></li>`).join('');
        $('.end').classList.add('on');
        const btn = $('.end button');
        setTimeout(() => btn.focus({ preventScroll: true }), 60);
        btn.addEventListener('click', () => close({ won: out !== 'dizzy', grade: out === 'zone' ? 'S' : out === 'over' ? 'A' : out === 'quick' ? 'B' : 'C', out, heat: Math.round(heat), said: [...said], kind: P.kind, red: !!P.red }), { once: true });
      }
      function close(r) { over = true; clear(); window.removeEventListener('keydown', key, true); el.remove(); mem.pending = null; done(r); }
      function key(e) {
        if (!document.body.contains(el)) return;
        const btns = [...el.querySelectorAll($('.end.on') ? '.end button' : '.ch button')];
        if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault(); e.stopPropagation();
          if (!btns.length) return;
          const i = btns.indexOf(document.activeElement), dn = e.key === 'ArrowDown' || e.key === 'ArrowRight';
          btns[(i < 0 ? 0 : (i + (dn ? 1 : -1) + btns.length) % btns.length)].focus({ preventScroll: true });
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
          if (!el.contains(document.activeElement) && btns[0]) { e.preventDefault(); btns[0].click(); }
        } else if (e.key === 'Escape') {
          e.preventDefault(); e.stopPropagation();
          getOut();
        } else e.stopPropagation();
      }
      window.addEventListener('keydown', key, true);
      hud();
      later(() => { bubble(pools.open[0], pools.open[1]); ready = true; menu(); }, 600);
      tick();
    });
  }
  window.FemcBathwall = { play };

  /* ── The hooks ── */
  function shape(opts) {
    const g = G();
    if (!g || !opts || opts.replay || opts.link || opts.label || opts.place !== PLACE || !g.S || g.S.phase !== 'play') return opts;
    if (g.S.spent[`${g.S.day}-${g.S.slot}`] !== 'act:bathhouse' || !Array.isArray(opts.scene) || opts.scene.length !== 1) return opts;
    const c = ctxNow(), F = mem.force;
    const P = plan(c, { force: F });
    mem.force = null;
    if (!P) return opts;
    const f = g.S.flags || (g.S.flags = {});
    Object.keys(f).forEach(k => { if (/^bw\./.test(k)) delete f[k]; });
    const sid = `bw${Date.now()}`;
    mem.sess[sid] = P; mem.pending = P;
    const scene = [N(introLine(P)), { minigame: 'bathwall', flags: 'bw.mg', opts: { bw: sid } }, ...after(P)];
    return { ...opts, scene };
  }
  function install() {
    const SC = window.FemcScene, g = G();
    if (!SC || !g || SC.play.__bathwall) return !!(SC && SC.play.__bathwall);
    const orig = SC.play;
    const playW = function (opts) { let o = opts; try { o = shape(opts); } catch (e) { console.error('bathwall.js', e); } return orig.call(this, o); };
    Object.keys(orig).forEach(k => { playW[k] = orig[k]; });
    playW.__bathwall = true;
    SC.play = playW;
    const PL = window.FEMC_GAME_PLACES; // narrow-screen crops of the two CGs (art batch 209)
    if (PL) PL.cgFocus = Object.assign(PL.cgFocus || {}, { 'eqx-sento-milk-row': '50% 40%', 'eqx-sento-two-bottles': '36% 45%' });
    const da = g.doActivity;
    if (da && !da.__bathwall) {
      const daW = function (a) { if (a && a.id === 'bathhouse') mem.pre = g.S.condition; return da.apply(this, arguments); };
      daW.__bathwall = true; g.doActivity = daW;
    }
    return true;
  }
  if (!install() && typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', install);

  /* ── Debug ── */
  window.__eqxBathwall = {
    force: k => { mem.force = k || null; return k ? `the next soak at the bathhouse plays ${k}` : 'cleared'; },
    plan: () => { const P = plan(ctxNow(), {}); return P ? { kind: P.kind, who: P.who, near: P.near, far: P.far, hot: P.hot, red: P.red, start: P.start } : null; },
    state: () => ({ save: JSON.parse(JSON.stringify(st())), flags: Object.keys(G().S.flags || {}).filter(k => /^bw\./.test(k)) }),
    reset: () => { const S = G().S; delete S.eqxBathwall; Object.keys(S.flags || {}).forEach(k => { if (/^bw\./.test(k)) delete S.flags[k]; }); G().save(); return 'cleared'; },
    play: k => { mem.pending = plan(ctxNow(), { force: k || 'A' }); return play({}); },
    pools: () => ({ topicsA: TOPICS.filter(t => !t.B).length, topicsB: TOPICS.filter(t => t.B).length, asksA: ASKS.filter(a => !a.B).length, asksB: ASKS.filter(a => a.B).length, banter: BANTER.length, openers: OPENERS.length,
      bOpeners: Object.values(B_OPEN).reduce((n, l) => n + l.length, 0), cast: Object.keys(WHO).length })
  };
})();
